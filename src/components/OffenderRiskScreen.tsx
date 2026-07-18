import React, { useState, useMemo } from 'react';
import { Language } from '../types';

interface OffenderRiskScreenProps {
  language: Language;
  onTriggerToast: (msg: string, type?: 'success' | 'warning' | 'error' | 'info') => void;
  onNavigate?: (tab: string) => void;
  selectedOffenderId?: string;
  onSelectOffender?: (id: string) => void;
}

interface Associate {
  name: string;
  relationEn: string;
  relationKn: string;
  initials: string;
}

interface Citation {
  fir: string;
  date: string;
  descEn: string;
  descKn: string;
}

interface TimelineEvent {
  titleEn: string;
  titleKn: string;
  date: string;
  descEn: string;
  descKn: string;
  type: 'critical' | 'warning' | 'normal';
}

interface OffenderProfile {
  id: string;
  name: string;
  aliasEn: string;
  aliasKn: string;
  idNo: string;
  dob: string;
  riskScore: number; // e.g. 8.4
  badges: {
    type: 'red' | 'dark-red' | 'slate';
    icon: string;
    textEn: string;
    textKn: string;
  }[];
  mugshotUrl: string;
  vectors: {
    recency: { score: number; labelEn: string; labelKn: string };
    centrality: { score: number; labelEn: string; labelKn: string };
    violence: { score: number; labelEn: string; labelKn: string };
  };
  briefingEn: string;
  briefingKn: string;
  citations: Citation[];
  associates: Associate[];
  chronology: TimelineEvent[];
}

export default function OffenderRiskScreen({
  language,
  onTriggerToast,
  onNavigate,
  selectedOffenderId: propSelectedOffenderId,
  onSelectOffender: propOnSelectOffender
}: OffenderRiskScreenProps) {
  
  // High-fidelity mock offender data matching DESIGN I perfectly
  const offenders: OffenderProfile[] = useMemo(() => [
    {
      id: 'CCTNS-KA-847291',
      name: 'Suresh M.',
      aliasEn: 'Gooli',
      aliasKn: 'ಗೂಳಿ',
      idNo: 'CCTNS-KA-847291',
      dob: '12-May-1988',
      riskScore: 8.4,
      mugshotUrl: '/src/assets/images/suspect_mugshot_suresh_1784281943082.jpg',
      badges: [
        { type: 'red', icon: 'shield', textEn: 'Habitual Offender', textKn: 'ಖಾಯಂ ಅಪರಾಧಿ' },
        { type: 'dark-red', icon: 'gavel', textEn: 'Active Warrant (Non-Bailable)', textKn: 'ಸಕ್ರಿಯ ಜಾಮೀನು ರಹಿತ ವಾರಂಟ್' },
        { type: 'slate', icon: 'location_on', textEn: 'HSR Layout Cluster', textKn: 'ಎಚ್ಎಸ್ಆರ್ ಲೇಔಟ್ ಕ್ಲಸ್ಟರ್' }
      ],
      vectors: {
        recency: { score: 92, labelEn: 'Escalating pattern over last 18 months.', labelKn: 'ಕಳೆದ 18 ತಿಂಗಳುಗಳಲ್ಲಿ ಹೆಚ್ಚುತ್ತಿರುವ ಮಾದರಿ.' },
        centrality: { score: 78, labelEn: 'Key node linking two local syndicates.', labelKn: 'ಎರಡು ಸ್ಥಳೀಯ ಸಿಂಡಿಕೇಟ್‌ಗಳನ್ನು ಸಂಪರ್ಕಿಸುವ ಪ್ರಮುಖ ನೋಡ್.' },
        violence: { score: 34, labelEn: 'Historically non-violent entry methods.', labelKn: 'ಐತಿಹಾಸಿಕವಾಗಿ ಅಹಿಂಸಾತ್ಮಕ ಪ್ರವೇಶ ವಿಧಾನಗಳು.' }
      },
      briefingEn: 'Subject primarily engages in coordinated property offenses targeting newly established commercial zones. Modus Operandi consistently involves night-time operations [REC:MO-04] and bypass of standard perimeter security without forced entry, suggesting specialized tooling or insider cooperation. Recent activity shows a geographic shift from Koramangala towards the IT Corridor [REC:GEO-88].',
      briefingKn: 'ಸದರಿ ಆರೋಪಿಯು ಹೊಸದಾಗಿ ಸ್ಥಾಪಿಸಲಾದ ವಾಣಿಜ್ಯ ವಲಯಗಳನ್ನು ಗುರಿಯಾಗಿಸಿಕೊಂಡು ಸಂಘಟಿತ ಆಸ್ತಿ ಅಪರಾಧಗಳಲ್ಲಿ ಪ್ರಮುಖವಾಗಿ ತೊಡಗಿಸಿಕೊಂಡಿದ್ದಾನೆ. ಕಾರ್ಯಾಚರಣೆಯ ವಿಧಾನವು (MO) ರಾತ್ರಿಯ ಕಾರ್ಯಾಚರಣೆಗಳನ್ನು ಒಳಗೊಂಡಿರುತ್ತದೆ [REC:MO-04] ಮತ್ತು ಯಾವುದೇ ಬಲವಂತದ ಪ್ರವೇಶವಿಲ್ಲದೆ ಪ್ರಮಾಣಿತ ಭದ್ರತೆಯನ್ನು ಬೈಪಾಸ್ ಮಾಡುತ್ತದೆ, ಇದು ವಿಶೇಷ ಪರಿಕರಗಳು ಅಥವಾ ಆಂತರಿಕ ಸಹಕಾರವನ್ನು ಸೂಚಿಸುತ್ತದೆ. ಇತ್ತೀಚಿನ ಚಟುವಟಿಕೆಯು ಕೋರಮಂಗಲದಿಂದ ಐಟಿ ಕಾರಿಡಾರ್ ಕಡೆಗೆ ಭೌಗೋಳಿಕ ಬದಲಾವಣೆಯನ್ನು ತೋರಿಸುತ್ತದೆ [REC:GEO-88].',
      citations: [
        {
          fir: 'FIR: 2023/104/HSR',
          date: '12-Aug-2023',
          descEn: 'Commercial breaking and entering at Tech Park block C. 45 laptops recovered.',
          descKn: 'ಟೆಕ್ ಪಾರ್ಕ್ ಬ್ಲಾಕ್ C ನಲ್ಲಿ ವಾಣಿಜ್ಯ ಕನ್ನ ಮತ್ತು ಪ್ರವೇಶ. 45 ಲ್ಯಾಪ್‌ಟಾಪ್‌ಗಳನ್ನು ವಶಪಡಿಸಿಕೊಳ್ಳಲಾಗಿದೆ.'
        },
        {
          fir: 'FIR: 2021/045/KRM',
          date: '04-Mar-2021',
          descEn: 'Electronic goods theft from warehouse. Subject identified via CCTV gait analysis.',
          descKn: 'ಗೋದಾಮಿನಿಂದ ಎಲೆಕ್ಟ್ರಾನಿಕ್ ವಸ್ತುಗಳ ಕಳ್ಳತನ. ಸಿಸಿಟಿವಿ ಗೇಟ್ ವಿಶ್ಲೇಷಣೆಯ ಮೂಲಕ ಆರೋಪಿಯನ್ನು ಗುರುತಿಸಲಾಗಿದೆ.'
        }
      ],
      associates: [
        { name: 'Vikram K.', relationEn: 'High Tie', relationKn: 'ನಿಕಟ ಸಂಪರ್ಕ', initials: 'VK' },
        { name: 'Ramesh A.', relationEn: 'Fencing', relationKn: 'ಮಾಲು ಸ್ವೀಕೃತಿದಾರ', initials: 'RA' }
      ],
      chronology: [
        {
          titleEn: 'Arrest - Remand',
          titleKn: 'ಬಂಧನ - ನ್ಯಾಯಾಂಗ ಬಂಧನ',
          date: '14-Sep-2023',
          descEn: 'Apprehended at checkpoint. Found in possession of tools matching MO-04. Currently under judicial custody.',
          descKn: 'ಚೆಕ್‌ಪಾಯಿಂಟ್‌ನಲ್ಲಿ ಬಂಧಿಸಲಾಗಿದೆ. MO-04 ಗೆ ಹೊಂದಿಕೆಯಾಗುವ ಪರಿಕರಗಳನ್ನು ಹೊಂದಿರುವುದು ಕಂಡುಬಂದಿದೆ. ಪ್ರಸ್ತುತ ನ್ಯಾಯಾಂಗ ಬಂಧನದಲ್ಲಿದ್ದಾನೆ.',
          type: 'critical'
        },
        {
          titleEn: 'FIR Filed (Property Damage)',
          titleKn: 'ಎಫ್ಐಆರ್ ದಾಖಲು (ಆಸ್ತಿ ಹಾನಿ)',
          date: '12-Aug-2023',
          descEn: 'Linked via CCTV gait analysis to Tech Park C incident. Charge sheet pending.',
          descKn: 'ಟೆಕ್ ಪಾರ್ಕ್ ಸಿ ಘಟನೆಗೆ ಸಿಸಿಟಿವಿ ಗೇಟ್ ವಿಶ್ಲೇಷಣೆಯ ಮೂಲಕ ಸಂಪರ್ಕ ಹೊಂದಿದ್ದಾನೆ. ಚಾರ್ಜ್ ಶೀಟ್ ಬಾಕಿ ಇದೆ.',
          type: 'warning'
        },
        {
          titleEn: 'Release on Bail',
          titleKn: 'ಜಾಮೀನಿನ ಮೇಲೆ ಬಿಡುಗಡೆ',
          date: '18-Jan-2022',
          descEn: 'Released pending trial for 2021 warehouse theft.',
          descKn: '2021ರ ಗೋದಾಮು ಕಳ್ಳತನದ ವಿಚಾರಣೆ ಬಾಕಿ ಇರುವ ಹಿನ್ನೆಲೆಯಲ್ಲಿ ಬಿಡುಗಡೆ ಮಾಡಲಾಗಿದೆ.',
          type: 'normal'
        }
      ]
    },
    {
      id: 'CCTNS-KA-991204',
      name: 'Ramesh Gowda',
      aliasEn: 'Gowda',
      aliasKn: 'ಗೌಡ',
      idNo: 'CCTNS-KA-991204',
      dob: '04-Oct-1992',
      riskScore: 9.2,
      mugshotUrl: 'https://picsum.photos/seed/ramesh/300/300',
      badges: [
        { type: 'red', icon: 'gavel', textEn: 'Syndicate Leader', textKn: 'ಸಿಂಡಿಕೇಟ್ ಮುಖ್ಯಸ್ಥ' },
        { type: 'dark-red', icon: 'error', textEn: 'Red Corner Notice', textKn: 'ರೆಡ್ ಕಾರ್ನರ್ ನೋಟಿಸ್' },
        { type: 'slate', icon: 'location_on', textEn: 'Koramangala Cluster', textKn: 'ಕೋರಮಂಗಲ ಕ್ಲಸ್ಟರ್' }
      ],
      vectors: {
        recency: { score: 95, labelEn: 'Escalating pattern over last 12 months.', labelKn: 'ಕಳೆದ 12 ತಿಂಗಳುಗಳಲ್ಲಿ ತೀವ್ರವಾಗಿ ಹೆಚ್ಚುತ್ತಿರುವ ಮಾದರಿ.' },
        centrality: { score: 89, labelEn: 'High-density hub linking international brokers.', labelKn: 'ಅಂತರರಾಷ್ಟ್ರೀಯ ದಲ್ಲಾಳಿಗಳನ್ನು ಸಂಪರ್ಕಿಸುವ ಅತ್ಯುನ್ನತ ಹಬ್.' },
        violence: { score: 68, labelEn: 'Increasing usage of physical threat proxies.', labelKn: 'ದೈಹಿಕ ಬೆದರಿಕೆ ಪ್ರಾಕ್ಸಿಗಳ ಬಳಕೆ ಹೆಚ್ಚುತ್ತಿದೆ.' }
      },
      briefingEn: 'Subject acts as the primary orchestrator for syndicate level financial fraud and digital extortions. Commands a complex network of bank mules and shell firms across multiple tier-2 cities. High flight risk registered via proxy communications. Active communication channels link to local power brokers.',
      briefingKn: 'ಆರೋಪಿಯು ಸಿಂಡಿಕೇಟ್ ಮಟ್ಟದ ಹಣಕಾಸು ವಂಚನೆ ಮತ್ತು ಡಿಜಿಟಲ್ ಸುಲಿಗೆಗೆ ಪ್ರಾಥಮಿಕ ಸಂಘಟಕರಾಗಿ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತಾನೆ. ದೇಶಾದ್ಯಂತ ಬ್ಯಾಂಕ್ ಮ್ಯೂಲ್ಸ್ ಮತ್ತು ನಕಲಿ ಕಂಪನಿಗಳ ಸಂಕೀರ್ಣ ಜಾಲವನ್ನು ನಿಯಂತ್ರಿಸುತ್ತಾನೆ. ಪ್ರಾಕ್ಸಿ ಸಂವಹನಗಳ ಮೂಲಕ ಹೆಚ್ಚಿನ ಪಲಾಯನ ಅಪಾಯ ದಾಖಲಾಗಿದೆ.',
      citations: [
        {
          fir: 'FIR: 2024/012/KRM',
          date: '02-Jan-2024',
          descEn: 'Corporate wire transfer extortion of 1.2 Crore rupees under duress.',
          descKn: 'ಬೆದರಿಕೆಯಡಿಯಲ್ಲಿ ಕಾರ್ಪೊರೇಟ್ ವೈರ್ ವರ್ಗಾವಣೆ ಮೂಲಕ 1.2 ಕೋಟಿ ರೂ. ಸುಲಿಗೆ.'
        },
        {
          fir: 'FIR: 2022/198/BLR',
          date: '15-Dec-2022',
          descEn: 'Multi-account money laundering shell scheme discovered with forged IDs.',
          descKn: 'ನಕಲಿ ಗುರುತಿನ ಚೀಟಿಗಳೊಂದಿಗೆ ಪತ್ತೆಯಾದ ಬಹು-ಖಾತೆ ಅಕ್ರಮ ಹಣ ವರ್ಗಾವಣೆ ಜಾಲ.'
        }
      ],
      associates: [
        { name: 'Anand Gowda', relationEn: 'High Tie', relationKn: 'ನಿಕಟ ಸಂಪರ್ಕ', initials: 'AG' },
        { name: 'Vikram K.', relationEn: 'Under Investigation', relationKn: 'ತನಿಖೆಯಲ್ಲಿದೆ', initials: 'VK' }
      ],
      chronology: [
        {
          titleEn: 'Asset Seizure Order',
          titleKn: 'ಆಸ್ತಿ ಮುಟ್ಟುಗೋಲು ಆದೇಶ',
          date: '04-Feb-2024',
          descEn: 'Enforcement authorities freeze 12 bank accounts linked to shell entities.',
          descKn: 'ನಕಲಿ ಕಂಪನಿಗಳಿಗೆ ಲಿಂಕ್ ಮಾಡಲಾದ 12 ಬ್ಯಾಂಕ್ ಖಾತೆಗಳನ್ನು ಜಾರಿ ಅಧಿಕಾರಿಗಳು ಜಪ್ತಿ ಮಾಡಿದ್ದಾರೆ.',
          type: 'critical'
        },
        {
          titleEn: 'FIR Filed (Extortion)',
          titleKn: 'ಎಫ್ಐಆರ್ ದಾಖಲು (ಸುಲಿಗೆ)',
          date: '02-Jan-2024',
          descEn: 'Charge sheet successfully filed under Section 384 of Bharatiya Nyaya Sanhita.',
          descKn: 'ಭಾರತೀಯ ನ್ಯಾಯ ಸಂಹಿತೆಯ ಸೆಕ್ಷನ್ 384 ರ ಅಡಿಯಲ್ಲಿ ಯಶಸ್ವಿಯಾಗಿ ಚಾರ್ಜ್ ಶೀಟ್ ಸಲ್ಲಿಸಲಾಗಿದೆ.',
          type: 'warning'
        },
        {
          titleEn: 'Transit Remand Approved',
          titleKn: 'ಟ್ರಾನ್ಸಿಟ್ ರಿಮಾಂಡ್ ಮಂಜೂರು',
          date: '22-Jun-2023',
          descEn: 'Apprehended at international airport exit and remanded to judicial custody.',
          descKn: 'ಅಂತರಾಷ್ಟ್ರೀಯ ವಿಮಾನ ನಿಲ್ದಾಣದ ನಿರ್ಗಮನ ದ್ವಾರದಲ್ಲಿ ಬಂಧಿಸಿ ನ್ಯಾಯಾಂಗ ಬಂಧನಕ್ಕೆ ಒಪ್ಪಿಸಲಾಗಿದೆ.',
          type: 'normal'
        }
      ]
    },
    {
      id: 'CCTNS-KA-776102',
      name: 'Anand Gowda',
      aliasEn: 'Anu',
      aliasKn: 'ಅನು',
      idNo: 'CCTNS-KA-776102',
      dob: '22-Nov-1997',
      riskScore: 7.8,
      mugshotUrl: 'https://picsum.photos/seed/anand/300/300',
      badges: [
        { type: 'red', icon: 'shield', textEn: 'Mule Handler', textKn: 'ಮ್ಯೂಲ್ ಹ್ಯಾಂಡ್ಲರ್' },
        { type: 'dark-red', icon: 'gavel', textEn: 'Active Trial', textKn: 'ಸಕ್ರಿಯ ವಿಚಾರಣೆ' },
        { type: 'slate', icon: 'location_on', textEn: 'Indiranagar Cluster', textKn: 'ಇಂದಿರಾನಗರ ಕ್ಲಸ್ಟರ್' }
      ],
      vectors: {
        recency: { score: 82, labelEn: 'Steady flow of digital financial cyber extortions.', labelKn: 'ಡಿಜಿಟಲ್ ಆರ್ಥಿಕ ಸೈಬರ್ ಸುಲಿಗೆಗಳ ನಿರಂತರ ಹರಿವು.' },
        centrality: { score: 64, labelEn: 'Intermediary linking senior masterminds to runners.', labelKn: 'ಮುಖ್ಯ ಸಂಘಟಕರನ್ನು ರನ್ನರ್‌ಗಳಿಗೆ ಲಿಂಕ್ ಮಾಡುವ ಮಧ್ಯವರ್ತಿ.' },
        violence: { score: 12, labelEn: 'Negligible history of physical threat elements.', labelKn: 'ದೈಹಿಕ ಬೆದರಿಕೆ ಅಂಶಗಳ ನಗಣ್ಯ ಇತಿಹಾಸ.' }
      },
      briefingEn: 'Subject specializes in managing dynamic bank mules and routing illicit proceeds through digital mixers. Primarily operates via burner phones and encrypted communication platforms. Associated directly with Ramesh Gowda\'s main syndicate as a financial proxy.',
      briefingKn: 'ಆರೋಪಿಯು ಬ್ಯಾಂಕ್ ಮ್ಯೂಲ್‌ಗಳನ್ನು ನಿರ್ವಹಿಸುವಲ್ಲಿ ಮತ್ತು ಡಿಜಿಟಲ್ ಮಿಕ್ಸರ್‌ಗಳ ಮೂಲಕ ಅಕ್ರಮ ಹಣವನ್ನು ವರ್ಗಾಯಿಸುವಲ್ಲಿ ಪರಿಣತಿ ಹೊಂದಿದ್ದಾನೆ. ಪ್ರಾಥಮಿಕವಾಗಿ ಬರ್ನರ್ ಫೋನ್‌ಗಳು ಮತ್ತು ಎನ್‌ಕ್ರಿಪ್ಟ್ ಮಾಡಲಾದ ಸಂವಹನ ವೇದಿಕೆಗಳ ಮೂಲಕ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತಾನೆ.',
      citations: [
        {
          fir: 'FIR: 2023/502/IND',
          date: '20-May-2023',
          descEn: 'Cyber extortion and distribution of phishing kits targeting banking customers.',
          descKn: 'ಬ್ಯಾಂಕಿಂಗ್ ಗ್ರಾಹಕರನ್ನು ಗುರಿಯಾಗಿಸಿಕೊಂಡು ಸೈಬರ್ ಸುಲಿಗೆ ಮತ್ತು ಫಿಶಿಂಗ್ ಕಿಟ್‌ಗಳ ವಿತರಣೆ.'
        },
        {
          fir: 'FIR: 2021/110/KRM',
          date: '11-Nov-2021',
          descEn: 'Possession of forged identity cards and bulk SIM registration bypass.',
          descKn: 'ನಕಲಿ ಗುರುತಿನ ಚೀಟಿಗಳ ತಯಾರಿಕೆ ಮತ್ತು ಬೃಹತ್ ಪ್ರಮಾಣದಲ್ಲಿ ಸಿಮ್ ಕಾರ್ಡ್ ಅಕ್ರಮ ನೋಂದಣಿ.'
        }
      ],
      associates: [
        { name: 'Ramesh Gowda', relationEn: 'High Tie', relationKn: 'ನಿಕಟ ಸಂಪರ್ಕ', initials: 'RG' },
        { name: 'Vikram K.', relationEn: 'Associate', relationKn: 'ಸಹಚರ', initials: 'VK' }
      ],
      chronology: [
        {
          titleEn: 'Bail Hearing Rejected',
          titleKn: 'ಜಾಮೀನು ಅರ್ಜಿ ವಜಾ',
          date: '10-May-2024',
          descEn: 'Bail application rejected by Session Court due to high risk of witness tampering.',
          descKn: 'ಸಾಕ್ಷಿ ನಾಶಪಡಿಸುವ ಹೆಚ್ಚಿನ ಅಪಾಯದ ಹಿನ್ನೆಲೆಯಲ್ಲಿ ಸೆಷನ್ಸ್ ಕೋರ್ಟ್ ಜಾಮೀನು ಅರ್ಜಿಯನ್ನು ತಿರಸ್ಕರಿಸಿದೆ.',
          type: 'critical'
        },
        {
          titleEn: 'FIR Filed (Phishing)',
          titleKn: 'ಎಫ್‌ಐಆರ್ ದಾಖಲು (ಫಿಶಿಂಗ್‌)',
          date: '20-May-2023',
          descEn: 'Admitted cyber breach. Technical forensics recovered 12 burner SIMs.',
          descKn: 'ಸೈಬರ್ ಉಲ್ಲಂಘನೆ ಒಪ್ಪಿಕೊಂಡಿದ್ದಾನೆ. ತಾಂತ್ರಿಕ ವಿಧಿವಿಜ್ಞಾನ ತಂಡವು 12 ಬರ್ನರ್ ಸಿಮ್‌ಗಳನ್ನು ಪತ್ತೆ ಮಾಡಿದೆ.',
          type: 'warning'
        },
        {
          titleEn: 'Release on Personal Bond',
          titleKn: 'ವೈಯಕ್ತಿಕ ಬಾಂಡ್ ಮೇಲೆ ಬಿಡುಗಡೆ',
          date: '05-Jan-2022',
          descEn: 'Released under conditional weekly reporting terms at local police station.',
          descKn: 'ಸ್ಥಳೀಯ ಪೊಲೀಸ್ ಠಾಣೆಯಲ್ಲಿ ವಾರಕ್ಕೊಮ್ಮೆ ವರದಿ ಮಾಡುವ ಷರತ್ತಿನ ಮೇಲೆ ಬಿಡುಗಡೆ ಮಾಡಲಾಗಿದೆ.',
          type: 'normal'
        }
      ]
    }
  ], []);

  const [localOffenderId, setLocalOffenderId] = useState<string>('CCTNS-KA-847291');
  const selectedOffenderId = propSelectedOffenderId || localOffenderId;
  const setSelectedOffenderId = propOnSelectOffender || setLocalOffenderId;

  const activeOffender = useMemo(() => {
    return offenders.find(o => o.id === selectedOffenderId) || offenders[0];
  }, [offenders, selectedOffenderId]);

  return (
    <div className="space-y-6 animate-fadeIn text-slate-100 pb-12">
      
      {/* 1. Header Bar: Breadcrumbs & Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        {/* Left Side: Back Arrow and Breadcrumbs */}
        <div className="flex items-center gap-3">
          <button 
            onClick={() => {
              if (onNavigate) {
                onNavigate('dashboard');
              } else {
                onTriggerToast('Navigating back to Main Dashboard Overview', 'info');
              }
            }}
            className="p-1.5 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-all border border-slate-800/80 flex items-center justify-center cursor-pointer bg-slate-950/40"
            title={language === 'en' ? 'Back to Dashboard' : 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಹಿಂತಿರುಗಿ'}
          >
            <span className="material-symbols-outlined text-[16px]">arrow_back</span>
          </button>
          <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
            <span>{language === 'en' ? 'Database' : 'ದತ್ತಸಂಚಯ'}</span>
            <span className="text-slate-600">›</span>
            <span>{language === 'en' ? 'Subject Search' : 'ಆರೋಪಿ ಶೋಧನೆ'}</span>
            <span className="text-slate-600">›</span>
            <span className="text-teal-400 font-bold">
              {language === 'en' ? `Profile: ${activeOffender.name}` : `ವಿವರ: ${activeOffender.name}`}
            </span>
          </div>
        </div>

        {/* Right Side: Offender Selection Dropdown and Actions */}
        <div className="flex items-center gap-3 flex-wrap">
          <div className="flex items-center gap-1.5 bg-slate-950 border border-slate-800 rounded px-2.5 py-1 text-xs">
            <span className="text-[10px] font-mono text-slate-500 uppercase">
              {language === 'en' ? 'SUBJECT:' : 'ಆರೋಪಿ:'}
            </span>
            <select
              value={selectedOffenderId}
              onChange={(e) => {
                setSelectedOffenderId(e.target.value);
                onTriggerToast(
                  language === 'en' 
                    ? `Loading complete profile dossier for ${e.target.value}` 
                    : `${e.target.value} ರವರ ಸಂಪೂರ್ಣ ಅಪರಾಧ ವಿವರ ಲೋಡ್ ಮಾಡಲಾಗುತ್ತಿದೆ`, 
                  'info'
                );
              }}
              className="bg-transparent text-[11px] font-bold text-teal-400 outline-none cursor-pointer font-sans"
            >
              {offenders.map(o => <option key={o.id} value={o.id} className="bg-slate-950 text-white">{o.name}</option>)}
            </select>
          </div>

          <button 
            onClick={() => onTriggerToast(language === 'en' ? 'Exporting dossier PDF to local storage...' : 'ಅಪರಾಧ ವಿವರ ಪಿಡಿಎಫ್ ರಫ್ತು ಮಾಡಲಾಗುತ್ತಿದೆ...', 'info')}
            className="px-3 py-1.5 bg-slate-950 hover:bg-slate-900 border border-slate-800 rounded text-[11px] font-mono text-slate-300 flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            <span className="material-symbols-outlined text-sm">print</span>
            {language === 'en' ? 'Export Dossier' : 'ದಾಖಲೆ ರಫ್ತು'}
          </button>

          <button 
            onClick={() => onTriggerToast(
              language === 'en' 
                ? 'Subject successfully flagged for high-alert real-time command monitoring.' 
                : 'ಆರೋಪಿಯನ್ನು ಹೈ-ಅಲರ್ಟ್ ನೈಜ-ಸಮಯದ ಕಣ್ಗಾವಲಿಗೆ ಸೇರಿಸಲಾಗಿದೆ.', 
              'success'
            )}
            className="px-3 py-1.5 bg-[#2f4cb5] hover:bg-[#3c5cd9] rounded text-[11px] font-sans font-bold text-white flex items-center gap-1.5 cursor-pointer transition-all shadow-md shadow-blue-950/40"
          >
            <span className="material-symbols-outlined text-sm">notifications_active</span>
            {language === 'en' ? 'Monitor Subject' : 'ಆರೋಪಿ ಕಣ್ಗಾವಲು'}
          </button>
        </div>
      </div>

      {/* 2. Main Profile Card: Photo, Info, and Threat Gauge */}
      <div className="bg-slate-950/40 border border-slate-800/80 rounded-2xl p-6 relative overflow-hidden shadow-lg">
        {/* Subtle grid pattern background simulation */}
        <div className="absolute inset-0 opacity-5 pointer-events-none bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:16px_16px]"></div>

        <div className="relative flex flex-col lg:flex-row items-center lg:items-start justify-between gap-6 z-10">
          
          {/* Photo & ID Section */}
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 w-full lg:w-auto">
            {/* Gritty Profile Photo Container */}
            <div className="relative w-32 h-32 rounded-lg border-2 border-slate-700 bg-slate-900 flex-shrink-0 group overflow-hidden shadow-md">
              <img 
                src={activeOffender.mugshotUrl} 
                alt={activeOffender.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover grayscale brightness-90 group-hover:grayscale-0 transition-all duration-500"
                onError={(e) => {
                  // Fallback if image doesn't load or path issue
                  e.currentTarget.src = `https://picsum.photos/seed/${activeOffender.name}/128/128`;
                }}
              />
              {/* Overlaid red finger-print symbol at bottom-right of photo container */}
              <div className="absolute bottom-1.5 right-1.5 w-6 h-6 rounded bg-red-600/90 flex items-center justify-center border border-red-500 shadow shadow-red-950/50">
                <span className="material-symbols-outlined text-[15px] text-white">fingerprint</span>
              </div>
            </div>

            {/* Core Identification text */}
            <div className="space-y-3 text-center sm:text-left flex-1">
              <div>
                <h2 className="text-3xl font-sans font-bold text-white tracking-tight flex items-center justify-center sm:justify-start gap-3">
                  {activeOffender.name}
                  <span className="text-xs font-mono font-normal text-slate-400 bg-slate-900 border border-slate-800 px-2 py-0.5 rounded uppercase">
                    {language === 'en' ? 'Alias:' : 'ಅಡ್ಡಹೆಸರು:'} {language === 'en' ? activeOffender.aliasEn : activeOffender.aliasKn}
                  </span>
                </h2>
                <div className="mt-1.5 flex flex-wrap justify-center sm:justify-start items-center gap-x-4 gap-y-1 text-xs text-slate-400 font-mono">
                  <span>ID: {activeOffender.idNo}</span>
                  <span className="text-slate-700">•</span>
                  <span>DOB: {activeOffender.dob}</span>
                </div>
              </div>

              {/* Red/Dark Badges */}
              <div className="flex flex-wrap justify-center sm:justify-start gap-2 pt-1">
                {activeOffender.badges.map((badge, idx) => {
                  const styles = {
                    'red': 'bg-red-500/10 text-red-400 border-red-500/20 hover:bg-red-500/20',
                    'dark-red': 'bg-red-950/40 text-red-400 border-red-900/40 hover:bg-red-900/30',
                    'slate': 'bg-slate-800/40 text-slate-300 border-slate-700/50 hover:bg-slate-700/30'
                  }[badge.type];

                  return (
                    <div 
                      key={idx} 
                      className={`px-3 py-1 rounded-lg border flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-wider transition-colors ${styles}`}
                    >
                      <span className="material-symbols-outlined text-[12px]">{badge.icon}</span>
                      <span>{language === 'en' ? badge.textEn : badge.textKn}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Critical Risk Score Index */}
          <div className="bg-slate-900/30 border border-slate-800/50 p-5 rounded-xl text-center min-w-[160px] lg:self-stretch flex flex-col justify-center items-center shadow-inner">
            <span className="text-[10px] font-mono font-bold text-red-500 tracking-wider uppercase flex items-center gap-1">
              <span className="material-symbols-outlined text-[12px] animate-pulse">warning</span>
              {language === 'en' ? 'CRITICAL RISK' : 'ಗಂಭೀರ ಅಪಾಯ ಸೂಚ್ಯಂಕ'}
            </span>
            <div className="mt-1 flex items-baseline justify-center">
              <span className="text-5xl font-mono font-bold text-red-500 tracking-tighter">
                {activeOffender.riskScore.toFixed(1)}
              </span>
              <span className="text-slate-500 text-sm font-mono ml-0.5">/10</span>
            </div>
            <div className="mt-2 text-[8px] font-mono text-slate-500 uppercase tracking-widest">
              {language === 'en' ? 'RECIDIVISM THREAT' : 'ಮತ್ತೆ ಅಪರಾಧ ಎಸಗುವ ಭೀತಿ'}
            </div>
          </div>

        </div>
      </div>

      {/* 3. Detailed Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* ================= LEFT COLUMN ================= */}
        <div className="space-y-6">
          
          {/* Vector Analysis */}
          <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-5 space-y-5">
            <div className="border-b border-slate-800 pb-3 flex items-center gap-2">
              <span className="material-symbols-outlined text-teal-400 text-lg">insights</span>
              <h3 className="font-sans font-bold text-white text-xs uppercase tracking-wide">
                {language === 'en' ? 'Vector Analysis' : 'ವೆಕ್ಟರ್ ವಿಶ್ಲೇಷಣೆ'}
              </h3>
            </div>

            <div className="space-y-5">
              {/* Vector 1 */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-xs font-mono">
                  <span className="text-slate-300">{language === 'en' ? 'Recency & Frequency' : 'ಇತ್ತೀಚಿನ ಘಟನೆಗಳು ಮತ್ತು ಆವರ್ತನ'}</span>
                  <span className="text-red-400 font-bold">{activeOffender.vectors.recency.score}%</span>
                </div>
                <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-800">
                  <div 
                    className="bg-red-500 h-full rounded-full transition-all duration-1000" 
                    style={{ width: `${activeOffender.vectors.recency.score}%` }}
                  ></div>
                </div>
                <p className="text-[10px] text-slate-400 font-sans leading-relaxed">
                  {language === 'en' ? activeOffender.vectors.recency.labelEn : activeOffender.vectors.recency.labelKn}
                </p>
              </div>

              {/* Vector 2 */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-xs font-mono">
                  <span className="text-slate-300">{language === 'en' ? 'Network Centrality' : 'ನೆಟ್‌ವರ್ಕ್ ಪ್ರಮುಖತೆ'}</span>
                  <span className="text-amber-400 font-bold">{activeOffender.vectors.centrality.score}%</span>
                </div>
                <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-800">
                  <div 
                    className="bg-amber-500 h-full rounded-full transition-all duration-1000" 
                    style={{ width: `${activeOffender.vectors.centrality.score}%` }}
                  ></div>
                </div>
                <p className="text-[10px] text-slate-400 font-sans leading-relaxed">
                  {language === 'en' ? activeOffender.vectors.centrality.labelEn : activeOffender.vectors.centrality.labelKn}
                </p>
              </div>

              {/* Vector 3 */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center text-xs font-mono">
                  <span className="text-slate-300">{language === 'en' ? 'Violence Escalation' : 'ಹಿಂಸಾಚಾರದ ತೀವ್ರತೆ'}</span>
                  <span className="text-emerald-400 font-bold">{activeOffender.vectors.violence.score}%</span>
                </div>
                <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-800">
                  <div 
                    className="bg-emerald-500 h-full rounded-full transition-all duration-1000" 
                    style={{ width: `${activeOffender.vectors.violence.score}%` }}
                  ></div>
                </div>
                <p className="text-[10px] text-slate-400 font-sans leading-relaxed">
                  {language === 'en' ? activeOffender.vectors.violence.labelEn : activeOffender.vectors.violence.labelKn}
                </p>
              </div>
            </div>
          </div>

          {/* Known Associates */}
          <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-5 space-y-4">
            <div className="border-b border-slate-800 pb-3 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-teal-400 text-lg">group</span>
                <h3 className="font-sans font-bold text-white text-xs uppercase tracking-wide">
                  {language === 'en' ? 'Known Associates' : 'ಪರಿಚಿತ ಸಹಚರರು'}
                </h3>
              </div>
              <button 
                onClick={() => {
                  if (onNavigate) {
                    onNavigate('networkGraph');
                    onTriggerToast('Opening interactive syndicate syndicate chart...', 'info');
                  } else {
                    onTriggerToast('Syndicate chart feature requested.', 'info');
                  }
                }}
                className="text-[10px] font-mono text-teal-400 hover:underline cursor-pointer flex items-center gap-0.5"
              >
                {language === 'en' ? 'View Graph' : 'ನೆಟ್‌ವರ್ಕ್ ನೋಡಿ'}
                <span className="material-symbols-outlined text-[10px]">open_in_new</span>
              </button>
            </div>

            <div className="space-y-2.5">
              {activeOffender.associates.map((assoc, idx) => (
                <div 
                  key={idx} 
                  className="flex items-center justify-between p-3 bg-slate-950/40 border border-slate-900 hover:border-slate-800 rounded-lg transition-colors group cursor-pointer"
                  onClick={() => onTriggerToast(`Inspecting associate dossier: ${assoc.name}`, 'info')}
                >
                  <div className="flex items-center gap-3">
                    {/* Circle icon with initials */}
                    <div className="w-8 h-8 rounded bg-slate-800 border border-slate-700 flex items-center justify-center font-mono text-[11px] text-slate-300 font-bold group-hover:border-teal-500 transition-colors">
                      {assoc.initials}
                    </div>
                    <div>
                      <span className="text-xs font-bold text-white block group-hover:text-teal-400 transition-colors">{assoc.name}</span>
                      <p className="text-[10px] text-slate-500 font-mono mt-0.5">
                        {language === 'en' ? assoc.relationEn : assoc.relationKn}
                      </p>
                    </div>
                  </div>
                  <span className="material-symbols-outlined text-slate-600 group-hover:text-teal-400 text-xs transition-colors">
                    open_in_new
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* ================= RIGHT 2 COLS: NETRA AI BRIEFING & CHRONOLOGY ================= */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Netra AI Briefing */}
          <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-6 space-y-5">
            <div className="border-b border-slate-800 pb-3 flex items-center gap-2">
              <span className="material-symbols-outlined text-teal-400 text-xl animate-pulse">psychology</span>
              <h3 className="font-sans font-bold text-white text-xs uppercase tracking-wide">
                {language === 'en' ? 'Netra AI Briefing' : 'ನೇತ್ರಾ AI ಸಾರಾಂಶ ವಿವರಣೆ'}
              </h3>
            </div>

            {/* AI Generated Content Body */}
            <p className="text-xs text-slate-300 leading-relaxed font-sans bg-slate-950/30 border border-slate-900/50 p-4 rounded-xl">
              {language === 'en' ? activeOffender.briefingEn : activeOffender.briefingKn}
            </p>

            {/* Significant Citations Sub-Section */}
            <div className="space-y-3.5">
              <h4 className="text-[10px] font-mono text-slate-400 uppercase tracking-widest font-bold">
                {language === 'en' ? 'SIGNIFICANT CITATIONS' : 'ಪ್ರಮುಖ ಕಾನೂನು ಉಲ್ಲೇಖಗಳು'}
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {activeOffender.citations.map((cite, idx) => (
                  <div 
                    key={idx} 
                    className="p-4 bg-slate-950/40 border border-slate-900 rounded-lg relative overflow-hidden flex flex-col justify-between hover:border-slate-800 transition-colors"
                  >
                    {/* Left border highlight yellow */}
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-amber-500"></div>

                    <div className="pl-2.5">
                      <div className="flex items-center justify-between gap-2 text-[10px] font-mono mb-2">
                        <span className="text-amber-400 font-bold">{cite.fir}</span>
                        <span className="text-slate-500">{cite.date}</span>
                      </div>
                      <p className="text-xs text-slate-300 font-sans leading-relaxed">
                        {language === 'en' ? cite.descEn : cite.descKn}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Chronology Timeline */}
          <div className="bg-slate-900/40 border border-slate-800 rounded-xl p-6 space-y-5">
            <div className="border-b border-slate-800 pb-3 flex items-center gap-2">
              <span className="material-symbols-outlined text-teal-400 text-xl">history</span>
              <h3 className="font-sans font-bold text-white text-xs uppercase tracking-wide">
                {language === 'en' ? 'Chronology' : 'ಕಾಲಾನುಕ್ರಮ ಘಟನಾವಳಿ'}
              </h3>
            </div>

            {/* Scrollable vertical timeline body */}
            <div className="relative max-h-72 overflow-y-auto pr-1 custom-scrollbar">
              {/* Thread line */}
              <div className="absolute left-[13px] top-2.5 bottom-2.5 w-0.5 bg-slate-800"></div>

              <div className="space-y-5 relative">
                {activeOffender.chronology.map((chrono, idx) => {
                  const bulletColor = {
                    'critical': 'border-red-500 bg-red-500 text-red-500',
                    'warning': 'border-amber-500 bg-amber-500 text-amber-500',
                    'normal': 'border-slate-500 bg-slate-500 text-slate-500'
                  }[chrono.type];

                  const badgeStyle = {
                    'critical': 'bg-red-500/10 text-red-400 border border-red-500/20',
                    'warning': 'bg-amber-500/10 text-amber-400 border border-amber-500/20',
                    'normal': 'bg-slate-800 text-slate-400 border border-slate-700'
                  }[chrono.type];

                  return (
                    <div key={idx} className="flex gap-4 items-start pl-1">
                      {/* Timeline dot */}
                      <div className={`relative z-10 w-2.5 h-2.5 rounded-full border-2 bg-slate-950 mt-1.5 flex-shrink-0 ${bulletColor}`}></div>

                      {/* Content block */}
                      <div className="flex-1 space-y-1.5 bg-slate-950/20 border border-slate-900/50 rounded-xl p-4 hover:border-slate-800/80 transition-all">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider ${badgeStyle}`}>
                            {language === 'en' ? chrono.titleEn : chrono.titleKn}
                          </span>
                          <span className="text-[10px] text-slate-500 font-mono flex items-center gap-1">
                            <span className="material-symbols-outlined text-[11px]">schedule</span>
                            {chrono.date}
                          </span>
                        </div>
                        <p className="text-xs text-slate-300 leading-relaxed font-sans">
                          {language === 'en' ? chrono.descEn : chrono.descKn}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
