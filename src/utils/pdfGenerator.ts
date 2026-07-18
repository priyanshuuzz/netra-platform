import { jsPDF } from 'jspdf';
import { Language, InvestigativeNode, NodeLink, Transaction, Alert } from '../types';
import { MOCK_CASES, MOCK_AUDIT_LOGS, MOCK_CDR_RECORDS, MOCK_VEHICLE_ALERTS } from '../data/mockData';

export function generatePDFReport({
  tab,
  language,
  nodes,
  links,
  transactions,
  alerts,
  selectedCaseId,
  userRole
}: {
  tab: string;
  language: Language;
  nodes: InvestigativeNode[];
  links: NodeLink[];
  transactions: Transaction[];
  alerts: Alert[];
  selectedCaseId: string;
  userRole: string;
}) {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  const pageHeight = 297;
  const pageWidth = 210;
  let y = 35; // y coordinate pointer

  // Colors
  const darkBlue = [15, 23, 42]; // Slate-900
  const accentTeal = [20, 184, 166]; // Teal-500

  // Draw Page border
  const drawPageBackground = () => {
    doc.setDrawColor(203, 213, 225); // Slate-300
    doc.setLineWidth(0.3);
    doc.rect(10, 10, pageWidth - 20, pageHeight - 20);
  };

  const checkPageOverflow = (neededHeight: number) => {
    if (y + neededHeight > pageHeight - 25) {
      doc.addPage();
      drawPageBackground();
      drawHeader();
      y = 35;
    }
  };

  const drawHeader = () => {
    // Top colored banner
    doc.setFillColor(15, 23, 42);
    doc.rect(10, 10, pageWidth - 20, 18, 'F');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(255, 255, 255);
    doc.text('NETRA COMMAND & OPERATIONS CENTER | EVIDENCE PORTAL', 15, 17);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(204, 251, 241); // pale teal
    doc.text(`CONFIDENTIAL // OFFICIAL RECORD // COMPILED BY: ${userRole.toUpperCase()}`, 15, 23);

    const nowStr = new Date().toISOString().replace('T', ' ').substring(0, 19) + ' UTC';
    doc.setTextColor(148, 163, 184); // light slate
    doc.text(`PRINTED: ${nowStr}`, pageWidth - 72, 20);
  };

  const drawFooter = () => {
    const totalPages = doc.getNumberOfPages();
    for (let i = 1; i <= totalPages; i++) {
      doc.setPage(i);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.5);
      doc.setTextColor(148, 163, 184);
      doc.text('MEMBER SECURE COMMAND PORTAL CERTIFIED. UNAUTHORIZED SHARING PROHIBITED.', 15, pageHeight - 13);
      doc.text(`PAGE ${i} OF ${totalPages}`, pageWidth - 30, pageHeight - 13);
    }
  };

  const addTitleBlock = (title: string, subtitle: string) => {
    checkPageOverflow(24);
    doc.setFillColor(248, 250, 252); // Soft gray card background
    doc.rect(12, y, pageWidth - 24, 18, 'F');
    doc.setDrawColor(226, 232, 240);
    doc.rect(12, y, pageWidth - 24, 18, 'D');

    // Left teal border bar
    doc.setFillColor(20, 184, 166);
    doc.rect(12, y, 1.5, 18, 'F');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(15, 23, 42);
    doc.text(title, 16, y + 7);

    doc.setFont('helvetica', 'italic');
    doc.setFontSize(8);
    doc.setTextColor(100, 116, 139);
    doc.text(subtitle, 16, y + 13);

    y += 24;
  };

  const addSectionHeader = (title: string) => {
    checkPageOverflow(14);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(15, 23, 42);
    doc.text(title, 12, y);
    
    // Draw thin line below header
    doc.setDrawColor(20, 184, 166); // Teal accent line
    doc.setLineWidth(0.4);
    doc.line(12, y + 2, pageWidth - 12, y + 2);
    y += 8;
  };

  const addKeyValueRow = (key: string, val: string, keyWidth = 50) => {
    checkPageOverflow(8);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(71, 85, 105);
    doc.text(key, 14, y);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(15, 23, 42);
    
    const splitVal = doc.splitTextToSize(val, pageWidth - 18 - keyWidth);
    doc.text(splitVal, 14 + keyWidth, y);
    
    y += (splitVal.length * 4) + 2;
  };

  const addBulletPoint = (bulletText: string) => {
    checkPageOverflow(8);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(15, 23, 42);
    doc.text('•', 14, y);
    
    const splitText = doc.splitTextToSize(bulletText, pageWidth - 24);
    doc.text(splitText, 18, y);
    y += (splitText.length * 4) + 2;
  };

  const addTextBlock = (text: string) => {
    checkPageOverflow(10);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(51, 65, 85);
    const splitText = doc.splitTextToSize(text, pageWidth - 24);
    doc.text(splitText, 14, y);
    y += (splitText.length * 4) + 3;
  };

  // Initialize first page
  drawPageBackground();
  drawHeader();

  // Route depending on current tab
  switch (tab) {
    case 'dashboard': {
      addTitleBlock(
        'COMMAND COCKPIT SYSTEM OVERVIEW',
        'State Intelligence Telemetry, Target Registries and Threat Monitoring Metrics.'
      );

      addSectionHeader('SUMMARY OF TACTICAL DATA ASSETS');
      addKeyValueRow('Assigned Suspect Dossier Nodes:', `${nodes.length} Active entities tracked`);
      addKeyValueRow('Operational Connections Plotted:', `${links.length} Network associations mapped`);
      addKeyValueRow('Flagged Ledger Transactions:', `${transactions.length} Wire transfers archived`);
      addKeyValueRow('Live System Alarms Register:', `${alerts.length} Real-time claxons recorded`);
      
      addSectionHeader('HIGH-RISK TRACKED TARGET NODES');
      nodes.filter(n => n.riskScore >= 75).forEach(node => {
        addBulletPoint(`[RISK ${node.riskScore}%] ${node.label} (${node.type.toUpperCase()}) - ${node.details.dossier || node.details.bank || 'Flagged under surveillance'}`);
      });

      addSectionHeader('RECENT HIGH-PRIORITY ALERTS FEED');
      alerts.slice(0, 5).forEach(alt => {
        addBulletPoint(`[${alt.level.toUpperCase()}] ${alt.timestamp} - ${language === 'en' ? alt.messageEn : alt.messageKn}`);
      });
      break;
    }

    case 'stateCommand': {
      addTitleBlock(
        'STATEWIDE DGP SUPERVISORY DIRECTIVES',
        'Command parameters, statewide operational mandates and district-level crime clearances.'
      );

      addSectionHeader('STATEWIDE MANDATES DIRECTIVES');
      addBulletPoint('Initiate statewide audit on shell cargo logistics companies with offshore routing.');
      addBulletPoint('Deploy immediate thermal hotspots cameras at entry checkpoints near Outer Ring Road.');
      addBulletPoint('Audit foreign capital inflow ledgers registered under logistic sectors.');

      addSectionHeader('DISTRICT CLEARANCE PERFORMANCE INDEX');
      const districtPerformanceData = [
        { name: 'Bengaluru City Grid', SolvedRatio: '88%', ActiveCases: '42' },
        { name: 'Mysuru Division', SolvedRatio: '92%', ActiveCases: '15' },
        { name: 'Hubballi Sector', SolvedRatio: '84%', ActiveCases: '21' },
        { name: 'Mangaluru Coast Range', SolvedRatio: '90%', ActiveCases: '11' }
      ];

      districtPerformanceData.forEach(d => {
        addKeyValueRow(`${d.name}:`, `Solved ratio: ${d.SolvedRatio} • Active incident cases: ${d.ActiveCases}`);
      });
      break;
    }

    case 'crimeAnalytics': {
      addTitleBlock(
        'DIVISIONAL CRIME ANALYTICS & GRAVITY REPORTS',
        'Statistical breakdowns, crime classifications and chronological offense frequencies.'
      );

      addSectionHeader('OFFENSE GRAVITY SUMMARY');
      addKeyValueRow('Heinous Grade Offenses:', '18 Cases registered under priority surveillance');
      addKeyValueRow('Non-Heinous Grade Offenses:', '45 Standard cases logged across Karnataka ranges');
      addKeyValueRow('Aggregated Case Volume:', '63 Cases active under judicial inquiry status');

      addSectionHeader('CRIME PATTERN DENSITY BY RANGE');
      addBulletPoint('Bengaluru East District Range: High volume financial cyber-wire intrusions flagged.');
      addBulletPoint('Coastal Range: Smuggling logistics & offshore maritime shell companies registered.');
      addBulletPoint('Hubballi Range: High recidivism rates among organized repeat offenders.');
      break;
    }

    case 'mapHotspot': {
      addTitleBlock(
        'GEOSPATIAL HOTSPOT ANALYSIS REGISTER',
        'Spatial coordinates, high-density crime coordinates and perimeter surveillance radii.'
      );

      addSectionHeader('IDENTIFIED SURVEILLANCE RADII COORDINATES');
      addKeyValueRow('Sector 4 Checkpoint Cluster:', 'Lat: 12.9341, Lng: 77.6189 - CCTV Watchpoint ANPR');
      addKeyValueRow('Central Warehouse District:', 'Lat: 12.9122, Lng: 77.6241 - Thermal Drone Surveillance');
      addKeyValueRow('Sony World Sony Loop Junction:', 'Lat: 12.9242, Lng: 77.6322 - Active Tactical Patrol Radius');

      addSectionHeader('COORDINATED RESPONSE PARAMETERS');
      addBulletPoint('Perimeter surveillance cameras synchronizing with statewide hotlist databases.');
      addBulletPoint('Drone dispatch parameters set at 200m altitude within high-density zones.');
      break;
    }

    case 'sociological': {
      addTitleBlock(
        'SOCIOLOGICAL RADAR PROFILE SUMMARY',
        'Multifaceted social impact data, community alignment indices and trust correlations.'
      );

      addSectionHeader('SOCIOLOGICAL HEALTH INDICATORS');
      addKeyValueRow('State Community Trust Metric:', '78.2% (Standardized survey index)');
      addKeyValueRow('Average Poverty-Crime Correlation:', 'Strongly mapped in high-migration sectors');
      addKeyValueRow('Educational Infrastructure Density:', 'Optimal across urban districts, sparse in periphery');

      addSectionHeader('STRATEGIC INTERVENTIONS');
      addBulletPoint('Community policing integration initiatives launched in Hubballi and Belagavi.');
      addBulletPoint('Juvenile diversion counseling protocols mapped for local border hotspots.');
      break;
    }

    case 'aiChat': {
      addTitleBlock(
        'SECURE COGNITIVE DOSSIER ANALYSIS REPORT',
        'Natural Language extraction models, target entity suggestions and metadata findings.'
      );

      addSectionHeader('AI EXTRACTED INSIGHT SUMMARY');
      addBulletPoint('Identified offshore logistic shell networks registered under Tariq Mansoor associates.');
      addBulletPoint('Cross-referenced burner call detail records (CDRs) showing high-velocity overlaps.');
      addBulletPoint('Flagged suspicious Swiss bank asset structuring schemas mapped to Bangalore addresses.');
      
      addSectionHeader('COGNITIVE CO-PILOT AUDIT PARAMS');
      addKeyValueRow('Model Used:', 'Gemini 3.5 Flash via Secure AI Gateway');
      addKeyValueRow('Confidence Score:', '94% Aggregate accuracy certified');
      break;
    }

    case 'networkGraph': {
      addTitleBlock(
        'INVESTIGATIVE ASSOCIATIONS NETWORK GRAPH',
        'Cryptographic suspect nodes, communication linkages, and target confidence vectors.'
      );

      addSectionHeader('PLOTTED SYSTEM ENTITIES');
      nodes.forEach(node => {
        addKeyValueRow(`Node [${node.id.toUpperCase()}]:`, `${node.label} (${node.type.toUpperCase()}) • Risk: ${node.riskScore}%`);
      });

      addSectionHeader('MAPPED COMMUNICATION & PHYSICAL LINKS');
      links.forEach(link => {
        const srcNode = nodes.find(n => n.id === link.source)?.label || link.source;
        const tgtNode = nodes.find(n => n.id === link.target)?.label || link.target;
        addBulletPoint(`Link: ${srcNode} ➔ ${tgtNode} [Confidence: ${link.confidence.toUpperCase()}] - ${link.relationship}`);
      });
      break;
    }

    case 'financialTrail': {
      addTitleBlock(
        'FORENSIC FINANCIAL TRAIL LEDGER',
        'Suspicious transaction wires, money laundering routes and capital flight tracking.'
      );

      addSectionHeader('AGGREGATE WIRE AUDIT');
      const totalVolume = transactions.reduce((acc, tx) => acc + tx.amount, 0);
      addKeyValueRow('Total Flagged Capital Flight:', `₹${totalVolume.toLocaleString()} INR`);
      addKeyValueRow('High-Risk Jurisdictions Traversed:', 'Switzerland, Cayman Islands, Dubai Gulf Zone');

      addSectionHeader('SUSPICIOUS TRANSACTION DETAILS');
      transactions.forEach(tx => {
        addKeyValueRow(`Tx ID [${tx.id.toUpperCase()}]:`, `₹${tx.amount.toLocaleString()} INR • Rating: ${tx.riskRating.toUpperCase()}`);
        addTextBlock(`From: ${tx.sourceName} (${tx.sourceAccount}) ➔ To: ${tx.targetName} (${tx.targetAccount})\nReason: ${tx.flagReason || 'None declared'}`);
      });
      break;
    }

    case 'offenderRisk': {
      addTitleBlock(
        'HIGH-RISK REPEAT OFFENDERS ANALYSIS',
        'Recidivism indexes, behavioural profiles, active monitoring orders, and suspect dossiers.'
      );

      addSectionHeader('REPLAY/REPEAT OFFENDERS INDEX');
      addKeyValueRow('Ramesh Gowda:', 'Risk Score: 94% • Recidivism Category: Heinous Offense Syndicates');
      addKeyValueRow('Vikram Patil:', 'Risk Score: 87% • Category: High-Velocity Financial Fraudsters');
      addKeyValueRow('Tariq Mansoor:', 'Risk Score: 88% • Category: Cross-Border Logistics Shelters');

      addSectionHeader('MONITORING DIRECTIVES');
      addBulletPoint('Weekly physical verification of residence mandated under Sec 110 CrPC.');
      addBulletPoint('Active ANPR watchpoint alerts bound to all known associated family vehicle plates.');
      break;
    }

    case 'timeline': {
      addTitleBlock(
        'INVESTIGATION TIMELINE & CHRONOLOGY RECORD',
        'Standard chronological milestones, incident filings, and judicial warrants executed.'
      );

      addSectionHeader('CHRONOLOGICAL MILESTONES');
      addKeyValueRow('2026-07-15 10:00:', 'Incident registered and FIR generated in Bengaluru East Station.');
      addKeyValueRow('2026-07-15 14:15:', 'ANPR hit on Black Mercedes plate KA-01-MJ-9812 near check range.');
      addKeyValueRow('2026-07-16 09:30:', 'Section 91 CrPC notice served to State Bank of India manager.');
      addKeyValueRow('2026-07-16 11:24:', 'Financial wire transfer of ₹45,00,000 flagged in suspect ledger account.');
      addKeyValueRow('2026-07-16 16:00:', 'Dossier synthesis and SHA-256 block ledger validation completed.');
      break;
    }

    case 'caseDetails': {
      const activeCase = MOCK_CASES.find(c => c.caseMasterID === selectedCaseId) || MOCK_CASES[0];
      addTitleBlock(
        `OFFICIAL INCIDENT REPORT: CASE ${activeCase.caseMasterID}`,
        `Standardized Case File registered under state laws. Current Status: ${activeCase.caseStatus.toUpperCase()}`
      );

      addSectionHeader('PRIMARY FIR INDEX CARD');
      addKeyValueRow('FIR Registration Number:', activeCase.crimeNo);
      addKeyValueRow('Case Classification:', activeCase.caseCategory);
      addKeyValueRow('Date Registered:', activeCase.crimeRegisteredDate);
      addKeyValueRow('Commanding Station:', activeCase.policeStation);
      addKeyValueRow('District / Range:', activeCase.district);
      addKeyValueRow('Gravity Code:', activeCase.gravityOffence);
      addKeyValueRow('State Act Sections:', activeCase.actSection);

      addSectionHeader('BRIEF FACTS OF THE CASE');
      addTextBlock(activeCase.briefFacts);

      addSectionHeader('LIST OF RECORDED SUSPECTS (ACCUSED)');
      activeCase.accusedList.forEach(acc => {
        addBulletPoint(`Accused ID: ${acc.personID} • Name: ${acc.accusedName} • Age: ${acc.ageYear} • Gender: ${acc.genderID}`);
      });

      addSectionHeader('LIST OF RECORDED VICTIMS');
      activeCase.victimList.forEach(vic => {
        addBulletPoint(`Name: ${vic.victimName} • Age: ${vic.ageYear} • Gender: ${vic.genderID}`);
      });

      addSectionHeader('CCTV CAMERA REGISTRIES');
      activeCase.cctvMetadata.forEach(cam => {
        addBulletPoint(`CCTV ID: ${cam.cameraID} • Sector Location: ${cam.location}`);
      });

      addSectionHeader('OFFICERS WORK DIARY ENTRIES');
      activeCase.diaryEntries.forEach(entry => {
        addKeyValueRow(`[${entry.timestamp}] Entered by ${entry.enteredBy}:`, entry.narrative);
      });
      break;
    }

    case 'decisionSupport': {
      addTitleBlock(
        'JUDICIAL DECISION SUPPORT MATRIX',
        'Legal action recommendations, risk thresholds, and compliance evaluations.'
      );

      addSectionHeader('LEGAL RECOMMENDATIONS');
      addBulletPoint('Issue lookout notice immediately for all primary syndicate accused.');
      addBulletPoint('Draft freezing mandate under Sec 102 CrPC for suspected Swiss outflows.');
      addBulletPoint('Apply for physical warehouse search warrant in Sector 4 logistics range.');

      addSectionHeader('COMPLIANCE AUDIT RATINGS');
      addKeyValueRow('Proportionality Score:', '96% (Actions are proportional to the gravity)');
      addKeyValueRow('Privacy Impact Rating:', 'LOW (Strictly targets public ANPR and judicial bank feeds)');
      break;
    }

    case 'voiceInteraction': {
      addTitleBlock(
        'VOICE INTERCEPTION ANALYSIS SHEET',
        'Interception recording logs, speaker identification, and phoneme keyword hits.'
      );

      addSectionHeader('SPEAKER COGNITIVE PROFILE');
      addKeyValueRow('Primary Match Suspect:', 'Ramesh Gowda (Speaker ID #S-9102)');
      addKeyValueRow('Biometric Voice Confidence:', '91.4% (Confirmed matching voiceprints database)');
      addKeyValueRow('Intercept Source:', 'HSR Tower Cellular Tap #901A');

      addSectionHeader('SPEECH-TO-TEXT KEYWORD TRANSCRIPT');
      addTextBlock('"Instruct Ramesh to expedite the wire transfer to Zurich before Friday midnight... clean up the warehouse files at Sector 4."');
      break;
    }

    case 'alertsCenter': {
      addTitleBlock(
        'REAL-TIME SYSTEM ALARMS JOURNAL',
        'Automatic plate scans, wire transfers flaged, and active physical squads dispatched.'
      );

      addSectionHeader('ACTIVE SYSTEM COERCIVE THREATS');
      addKeyValueRow('ANPR Watchpoint Hit:', 'KA-01-MJ-9812 Toyota Innova spotted at Koramangala');
      addKeyValueRow('Outbound offshore Wire:', '₹45,00,000 flagged transfer to Al-Sarab');
      addKeyValueRow('Cellular Handshake:', 'Burner IMSI connection at HSR tower #92');

      addSectionHeader('TACTICAL DISPATCH RESPONSE');
      addBulletPoint('Squad Team Charlie dispatched to Koramangala Sony World Junction cam radius.');
      addBulletPoint('Compliance notice served to SBI Ledger supervisor to halt ledger withdrawals.');
      break;
    }

    case 'governanceAudit': {
      addTitleBlock(
        'GOVERNANCE SECURITY AUDIT LEDGER',
        'Tamper-proof search trails, block validations, and blockchain checksum validations.'
      );

      addSectionHeader('TAMPER-PROOF DATA VALIDATION STATUS');
      addKeyValueRow('SHA-256 Ledger Matrix:', 'SECURE • COMPLETE INTEGRITY CONFIRMED (100% VERIFIED)');
      addKeyValueRow('Database Cluster Secure Node:', 'Karnataka Central Server GCP Node #098');

      addSectionHeader('OPERATIONAL SEARCH TRAIL LOGS');
      MOCK_AUDIT_LOGS.slice(0, 10).forEach(log => {
        addBulletPoint(`[${log.timestamp}] User: ${log.user} (${log.role}) ➔ Query: ${log.queryType} • Touched: ${log.recordsTouched} records • Status: ${log.status}`);
      });
      break;
    }

    case 'reportsMis': {
      addTitleBlock(
        'MANAGEMENT INFORMATION SYSTEM REPORT',
        'Aggregated crime summaries, telemetries, and strategic field actions.'
      );

      addSectionHeader('AGGREGATE TELEMETRIES BRIEF');
      addKeyValueRow('Active Hotspot Sectors:', '12 Locations registered');
      addKeyValueRow('Syndicate Suspect Nodes Plotted:', '4 Active entities');
      addKeyValueRow('Outbound Intercepted Wire Wires:', '₹45,00,000 INR');
      addKeyValueRow('Active Watchpoint Cameras:', '3 ANPR Units');

      addSectionHeader('RECOMMENDED FIELD PATHWAYS');
      addBulletPoint('Deploy direct surveillance officers near Sony World Junction checkpoints.');
      addBulletPoint('Audit logistical offshore routing records linked to Al-Sarab holdings.');
      addBulletPoint('Serve Section 91 notices regarding shell business registrations.');
      break;
    }

    default: {
      addTitleBlock(
        'STANDARDIZED INVESTIGATIVE PORTAL EVIDENCE SUMMARY',
        'System logs and evidence parameters generated under police command regulations.'
      );

      addSectionHeader('SYSTEM SUMMARY DATA');
      addKeyValueRow('Operational Role:', userRole);
      addKeyValueRow('Current Active Panel:', tab.toUpperCase());
      addKeyValueRow('Interface Locale Set:', language.toUpperCase());
      break;
    }
  }

  // Finalize document page numbers and metadata
  drawFooter();

  // Save PDF to browser file system
  const formattedTab = tab.replace(/([A-Z])/g, '_$1').toLowerCase();
  doc.save(`KSP_NETRA_${formattedTab}_report_${selectedCaseId}.pdf`);
}
