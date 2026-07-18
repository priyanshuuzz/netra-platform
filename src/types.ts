export type Language = 'en' | 'kn';

export type NodeType = 'person' | 'phone' | 'vehicle' | 'bank_account' | 'location' | 'officer';

export interface InvestigativeNode {
  id: string;
  label: string;
  type: NodeType;
  riskScore: number; // 0 to 100
  details: Record<string, string>;
  isHotlisted?: boolean;
}

export interface NodeLink {
  source: string;
  target: string;
  relationship: string;
  confidence: 'high' | 'medium' | 'low';
}

export interface Transaction {
  id: string;
  sourceAccount: string;
  sourceName: string;
  targetAccount: string;
  targetName: string;
  amount: number;
  date: string;
  riskRating: 'high' | 'medium' | 'low';
  flagReason?: string;
}

export interface Alert {
  id: string;
  timestamp: string;
  level: 'critical' | 'warning' | 'info';
  messageEn: string;
  messageKn: string;
  category: 'financial' | 'anpr' | 'comms' | 'general';
}

export interface CDRRecord {
  id: string;
  caller: string;
  receiver: string;
  timestamp: string;
  duration: number; // in seconds
  cellTowerId: string;
  isSuspicious?: boolean;
}

export interface VehicleAlert {
  plateNumber: string;
  ownerName: string;
  timestamp: string;
  cameraLocation: string;
  status: 'flagged' | 'cleared';
}

export interface AuditLog {
  timestamp: string;
  user: string;
  role: string;
  queryType: string;
  recordsTouched: number;
  status: 'SUCCESS' | 'WARNING' | 'DENIED';
}

// ==========================================
// OFFICIAL KARNATAKA STATE POLICE SCHEMA
// ==========================================

export interface CaseMaster {
  CaseMasterID: number;            // PK
  CrimeNo: string;                 // composite: 1-digit CaseCategory code + 4-digit DistrictID + 4-digit PoliceStationID (UnitID) + 4-digit Year + 5-digit serial. FIR starts with 1, UDR with 3, Zero FIR with 8, PAR with 4. e.g. "104430006202600001" = FIR
  CaseNo: string;                  // YYYY + 5-digit serial (last 9 digits of CrimeNo)
  CrimeRegisteredDate: string;     // DATE
  PolicePersonID: number;          // FK -> Employee.EmployeeID (registering officer)
  PoliceStationID: number;         // FK -> Unit.UnitID
  CaseCategoryID: number;          // FK -> CaseCategory.CaseCategoryID
  GravityOffenceID: number;        // FK -> GravityOffence.GravityOffenceID
  CrimeMajorHeadID: number;        // FK -> CrimeHead.CrimeHeadID
  CrimeMinorHeadID: number;        // FK -> CrimeSubHead.CrimeSubHeadID
  CaseStatusID: number;            // FK -> CaseStatusMaster.CaseStatusID
  CourtID: number;                 // FK -> Court.CourtID
  IncidentFromDate: string;        // DATETIME
  IncidentToDate: string;          // DATETIME
  InfoReceivedPSDate: string;      // DATETIME
  latitude: number;
  longitude: number;
  BriefFacts: string;              // long text summary
}

export interface ComplainantDetails {
  ComplainantID: number;           // PK
  CaseMasterID: number;            // FK -> CaseMaster
  ComplainantName: string;
  AgeYear: number;
  OccupationID: number;            // FK -> OccupationMaster
  ReligionID: number;              // FK -> ReligionMaster  [SENSITIVE - DO NOT RENDER ON INDIVIDUAL VIEWS]
  CasteID: number;                 // FK -> CasteMaster     [SENSITIVE - DO NOT RENDER ON INDIVIDUAL VIEWS]
  GenderID: number;                // 1=Male, 2=Female, 3=Other
}

export interface Victim {
  VictimMasterID: number;          // PK
  CaseMasterID: number;            // FK -> CaseMaster
  VictimName: string;
  AgeYear: number;
  GenderID: string;                // M/F/T
  VictimPolice: "0" | "1";         // 1 if the victim is themselves a police officer
}

export interface Accused {
  AccusedMasterID: number;         // PK
  CaseMasterID: number;            // FK -> CaseMaster
  AccusedName: string;
  AgeYear: number;
  GenderID: string;                // M/F/T
  PersonID: string;                // A1, A2, A3... per-case accused numbering
}

export interface ArrestSurrender {
  ArrestSurrenderID: number;       // PK
  CaseMasterID: number;            // FK -> CaseMaster
  ArrestSurrenderTypeID: number;   // lookup: Arrest / Voluntary Surrender
  ArrestSurrenderDate: string;     // DATE
  ArrestSurrenderStateId: number;  // FK -> State
  ArrestSurrenderDistrictId: number; // FK -> District
  PoliceStationID: number;         // FK -> Unit
  IOID: number;                    // FK -> Employee (Investigating Officer)
  CourtID: number;                 // FK -> Court
  AccusedMasterID: number;         // FK -> Accused (also linked via an inv_arrestsurrenderaccused junction table for the true many-to-many case)
  IsAccused: boolean;
  IsComplainantAccused: boolean;
}

export interface ActSectionAssociation {
  CaseMasterID: number;            // FK -> CaseMaster
  ActID: string;                   // FK -> Act.ActCode
  SectionID: string;               // FK -> Section.SectionCode
  ActOrderID: number;
  SectionOrderID: number;
}

export interface ChargesheetDetails {
  CSID: number;                    // PK
  CaseMasterID: number;            // FK -> CaseMaster
  csdate: string;                  // DATETIME
  cstype: "A" | "B" | "C";         // A=Chargesheet, B=False Case, C=Undetected
  PolicePersonID: number;          // FK -> Employee
}

// Legal reference tables
export interface Act {
  ActCode: string;                 // PK, e.g. "IPC", "NDPS"
  ActDescription: string;
  ShortName: string;
  Active: boolean;
}

export interface Section {
  ActCode: string;                 // FK -> Act
  SectionCode: string;             // e.g. "302", "307"
  SectionDescription: string;
  Active: boolean;
}

export interface CrimeHead {
  CrimeHeadID: number;             // PK
  CrimeGroupName: string;          // e.g. "Crimes Against Body"
  Active: boolean;
}

export interface CrimeSubHead {
  CrimeSubHeadID: number;          // PK
  CrimeHeadID: number;             // FK -> CrimeHead
  CrimeHeadName: string;           // e.g. "Murder", "Robbery"
  SeqID: number;
}

export interface CrimeHeadActSection {
  CrimeHeadID: number;             // FK -> CrimeHead
  ActCode: string;                 // FK -> Act
  SectionCode: string;             // FK -> Section
}

// Org / geography / people reference tables
export interface State { StateID: number; StateName: string; NationalityID: number; Active: boolean; }
export interface District { DistrictID: number; DistrictName: string; StateID: number; Active: boolean; }
export interface Court { CourtID: number; CourtName: string; DistrictID: number; StateID: number; Active: boolean; }
export interface UnitType { UnitTypeID: number; UnitTypeName: string; CityDistState: string; Hierarchy: number; Active: boolean; }
export interface Unit {
  UnitID: number; UnitName: string; TypeID: number; ParentUnit: number | null;
  StateID: number; DistrictID: number; Active: boolean;
}
export interface Rank { RankID: number; RankName: string; Hierarchy: number; Active: boolean; }
export interface Designation { DesignationID: number; DesignationName: string; Active: boolean; SortOrder: number; }
export interface Employee {
  EmployeeID: number; DistrictID: number; UnitID: number; RankID: number;
  DesignationID: number; KGID: string; FirstName: string; EmployeeDOB: string;
  GenderID: number; BloodGroupID: number; PhysicallyChallenged: boolean;
  AppointmentDate: string;
}

// Lookup tables
export interface CaseCategory { CaseCategoryID: number; LookupValue: string; }   // FIR, UDR, Zero FIR, PAR
export interface GravityOffence { GravityOffenceID: number; LookupValue: string; } // Heinous, Non-Heinous
export interface CaseStatusMaster { CaseStatusID: number; CaseStatusName: string; } // Under Investigation, Charge Sheeted, Closed
export interface OccupationMaster { OccupationID: number; OccupationName: string; }
export interface ReligionMaster { ReligionID: number; ReligionName: string; }
export interface CasteMaster { caste_master_id: number; caste_master_name: string; }

// ─── DENORMALIZED VIEW FOR UI CONSUMPTION ─────────────────────────────────────
// JoinedKSPCase provides a flattened, UI-friendly view of a case with all lookups resolved
export interface JoinedKSPCase {
  // Core identifiers
  caseMasterID: number;            // from CaseMaster.CaseMasterID
  crimeNo: string;                 // from CaseMaster.CrimeNo
  caseNo: string;                  // from CaseMaster.CaseNo
  
  // Dates
  crimeRegisteredDate: string;     // from CaseMaster.CrimeRegisteredDate
  incidentFromDate: string;        // from CaseMaster.IncidentFromDate
  incidentToDate: string;          // from CaseMaster.IncidentToDate
  infoReceivedPSDate: string;      // from CaseMaster.InfoReceivedPSDate
  
  // Location
  latitude: number;                // from CaseMaster
  longitude: number;               // from CaseMaster
  policeStation: string;           // JOINED from Unit.UnitName
  policeStationID: number;         // from CaseMaster.PoliceStationID
  district: string;                // JOINED from District.DistrictName
  districtID: number;              // JOINED from Unit.DistrictID
  
  // Classification (resolved lookup values)
  caseCategory: string;            // JOINED from CaseCategory.LookupValue
  gravityOffence: string;          // JOINED from GravityOffence.LookupValue
  caseStatus: string;              // JOINED from CaseStatusMaster.CaseStatusName
  crimeMajorHead: string;          // JOINED from CrimeHead.CrimeGroupName
  crimeMinorHead: string;          // JOINED from CrimeSubHead.CrimeHeadName
  
  // Case details
  briefFacts: string;              // from CaseMaster.BriefFacts
  courtName: string;               // JOINED from Court.CourtName
  
  // Legal sections (comma-separated string)
  actSection: string;              // COMPUTED from ActSectionAssociation (e.g., "IPC 302, IPC 307")
  
  // Registering officer
  registeringOfficer: string;      // JOINED from Employee.FirstName
  registeringOfficerKGID: string;  // JOINED from Employee.KGID
  
  // Related entities (arrays)
  accusedList: Array<{
    accusedMasterID: number;
    personID: string;              // A1, A2, A3, etc.
    name: string;
    age: number;
    gender: string;
  }>;
  
  victimList: Array<{
    victimMasterID: number;
    name: string;
    age: number;
    gender: string;
    isPoliceVictim: boolean;
  }>;
  
  complainantList: Array<{
    complainantID: number;
    name: string;
    age: number;
    gender: number;
    occupation: string;            // JOINED from OccupationMaster
    // Note: ReligionID and CasteID are NOT included here (sensitive data)
  }>;
  
  arrestList: Array<{
    arrestSurrenderID: number;
    type: string;                  // "Arrest" or "Voluntary Surrender"
    date: string;
    accusedName: string;
    ioName: string;                // JOINED from Employee
    ioKGID: string;                // JOINED from Employee
  }>;
  
  chargesheetInfo?: {
    csID: number;
    date: string;
    type: "A" | "B" | "C";         // A=Chargesheet, B=False Case, C=Undetected
    filedBy: string;               // JOINED from Employee
    filedByKGID: string;           // JOINED from Employee
  };
  
  // Evidence and linked entities (for network graph & detailed screens)
  linkedPhones: string[];          // from CASE_EVIDENCE map
  linkedVehicles: string[];        // from CASE_EVIDENCE map
  linkedAccounts: string[];        // from CASE_EVIDENCE map
  cctvFootage: string[];           // from CASE_EVIDENCE map
  diaryEntries: Array<{
    id: string;
    timestamp: string;
    enteredBy: string;             // officer name
    enteredByKGID: string;         // officer KGID
    narrative: string;
  }>;
}
