import {
  CaseMaster, ComplainantDetails, Victim, Accused, ArrestSurrender,
  ActSectionAssociation, ChargesheetDetails, Act, Section, CrimeHead,
  CrimeSubHead, State, District, Court, UnitType, Unit, Rank, Designation,
  Employee, CaseCategory, GravityOffence, CaseStatusMaster, OccupationMaster,
  ReligionMaster, CasteMaster, AuditLog, CDRRecord, VehicleAlert
} from '../types';

export const ROLES = [
  'Investigator', 'Analyst', 'SHO', 'SP', 'DGP',
  'Intelligence Officer', 'Policy Maker', 'Admin'
];

// ─── STATES ──────────────────────────────────────────────────────────────────
export const MOCK_STATES: State[] = [
  { StateID: 10, StateName: 'Karnataka',    NationalityID: 1, Active: true },
  { StateID: 11, StateName: 'Maharashtra',  NationalityID: 1, Active: true },
  { StateID: 12, StateName: 'Tamil Nadu',   NationalityID: 1, Active: true }
];

// ─── DISTRICTS ────────────────────────────────────────────────────────────────
export const MOCK_DISTRICTS: District[] = [
  { DistrictID: 4401, DistrictName: 'Bengaluru City',   StateID: 10, Active: true },
  { DistrictID: 4402, DistrictName: 'Bengaluru Rural',  StateID: 10, Active: true },
  { DistrictID: 4403, DistrictName: 'Mysuru',           StateID: 10, Active: true },
  { DistrictID: 4404, DistrictName: 'Belagavi',         StateID: 10, Active: true },
  { DistrictID: 4405, DistrictName: 'Mangaluru City',   StateID: 10, Active: true },
  { DistrictID: 4406, DistrictName: 'Hubballi-Dharwad', StateID: 10, Active: true },
  { DistrictID: 4407, DistrictName: 'Shivamogga',       StateID: 10, Active: true },
  { DistrictID: 4408, DistrictName: 'Udupi',            StateID: 10, Active: true }
];

// ─── UNIT TYPES ───────────────────────────────────────────────────────────────
export const MOCK_UNIT_TYPES: UnitType[] = [
  { UnitTypeID: 1, UnitTypeName: 'Police Station',        CityDistState: 'District', Hierarchy: 3, Active: true },
  { UnitTypeID: 2, UnitTypeName: 'Circle Office',         CityDistState: 'District', Hierarchy: 2, Active: true },
  { UnitTypeID: 3, UnitTypeName: 'District Headquarters', CityDistState: 'State',    Hierarchy: 1, Active: true },
  { UnitTypeID: 4, UnitTypeName: 'Special Unit',          CityDistState: 'State',    Hierarchy: 2, Active: true }
];

// ─── UNITS (POLICE STATIONS) ──────────────────────────────────────────────────
// UnitID encodes as 3 + 3-digit sequence for readability
export const MOCK_UNITS: Unit[] = [
  { UnitID: 3001, UnitName: 'Koramangala PS',     TypeID: 1, ParentUnit: null, StateID: 10, DistrictID: 4401, Active: true },
  { UnitID: 3002, UnitName: 'Indiranagar PS',      TypeID: 1, ParentUnit: null, StateID: 10, DistrictID: 4401, Active: true },
  { UnitID: 3003, UnitName: 'Vidyaranyapuram PS',  TypeID: 1, ParentUnit: null, StateID: 10, DistrictID: 4403, Active: true },
  { UnitID: 3004, UnitName: 'Belagavi Town PS',    TypeID: 1, ParentUnit: null, StateID: 10, DistrictID: 4404, Active: true },
  { UnitID: 3005, UnitName: 'Mangaluru East PS',   TypeID: 1, ParentUnit: null, StateID: 10, DistrictID: 4405, Active: true },
  { UnitID: 3006, UnitName: 'Hubballi Town PS',    TypeID: 1, ParentUnit: null, StateID: 10, DistrictID: 4406, Active: true },
  { UnitID: 3007, UnitName: 'Shivamogga Town PS',  TypeID: 1, ParentUnit: null, StateID: 10, DistrictID: 4407, Active: true },
  { UnitID: 3008, UnitName: 'Cyber Crime PS',      TypeID: 4, ParentUnit: null, StateID: 10, DistrictID: 4401, Active: true },
  { UnitID: 3009, UnitName: 'Whitefield PS',       TypeID: 1, ParentUnit: null, StateID: 10, DistrictID: 4401, Active: true },
  { UnitID: 3010, UnitName: 'Devaraja PS',         TypeID: 1, ParentUnit: null, StateID: 10, DistrictID: 4403, Active: true },
  { UnitID: 3011, UnitName: 'Majestic PS',         TypeID: 1, ParentUnit: null, StateID: 10, DistrictID: 4401, Active: true },
  { UnitID: 3012, UnitName: 'Hebbal PS',           TypeID: 1, ParentUnit: null, StateID: 10, DistrictID: 4401, Active: true },
  { UnitID: 3013, UnitName: 'Udupi Town PS',       TypeID: 1, ParentUnit: null, StateID: 10, DistrictID: 4408, Active: true },
  { UnitID: 3014, UnitName: 'Ramanagara PS',       TypeID: 1, ParentUnit: null, StateID: 10, DistrictID: 4402, Active: true }
];

// ─── RANKS ────────────────────────────────────────────────────────────────────
export const MOCK_RANKS: Rank[] = [
  { RankID: 1, RankName: 'DGP',           Hierarchy: 1, Active: true },
  { RankID: 2, RankName: 'SP',            Hierarchy: 2, Active: true },
  { RankID: 3, RankName: 'DSP',           Hierarchy: 3, Active: true },
  { RankID: 4, RankName: 'Inspector',     Hierarchy: 4, Active: true },
  { RankID: 5, RankName: 'Sub-Inspector', Hierarchy: 5, Active: true },
  { RankID: 6, RankName: 'Constable',     Hierarchy: 6, Active: true }
];

// ─── DESIGNATIONS ─────────────────────────────────────────────────────────────
export const MOCK_DESIGNATIONS: Designation[] = [
  { DesignationID: 10, DesignationName: 'Director General of Police',    SortOrder: 1, Active: true },
  { DesignationID: 11, DesignationName: 'Superintendent of Police',      SortOrder: 2, Active: true },
  { DesignationID: 12, DesignationName: 'Deputy Superintendent of Police', SortOrder: 3, Active: true },
  { DesignationID: 13, DesignationName: 'Circle Inspector',              SortOrder: 4, Active: true },
  { DesignationID: 14, DesignationName: 'Station House Officer (SHO)',   SortOrder: 5, Active: true },
  { DesignationID: 15, DesignationName: 'Investigating Officer (IO)',     SortOrder: 6, Active: true },
  { DesignationID: 16, DesignationName: 'Constable Investigator',        SortOrder: 7, Active: true }
];

// ─── EMPLOYEES (15 officers, distinct KGIDs, spread across ranks) ─────────────
export const MOCK_EMPLOYEES: Employee[] = [
  { EmployeeID: 501, DistrictID: 4401, UnitID: 3008, RankID: 1, DesignationID: 10, KGID: 'KGID-BLR-881204', FirstName: 'Alok Mohan',       EmployeeDOB: '1970-08-14', GenderID: 1, BloodGroupID: 2, PhysicallyChallenged: false, AppointmentDate: '1995-02-10' },
  { EmployeeID: 502, DistrictID: 4401, UnitID: 3001, RankID: 2, DesignationID: 11, KGID: 'KGID-BLR-220491', FirstName: 'K. Murthy',        EmployeeDOB: '1978-04-12', GenderID: 1, BloodGroupID: 1, PhysicallyChallenged: false, AppointmentDate: '2002-06-20' },
  { EmployeeID: 503, DistrictID: 4401, UnitID: 3001, RankID: 4, DesignationID: 14, KGID: 'KGID-BLR-901121', FirstName: 'Praveen Kumar',    EmployeeDOB: '1982-11-23', GenderID: 1, BloodGroupID: 4, PhysicallyChallenged: false, AppointmentDate: '2008-01-15' },
  { EmployeeID: 504, DistrictID: 4401, UnitID: 3002, RankID: 5, DesignationID: 15, KGID: 'KGID-BLR-344012', FirstName: 'Sandesh R.',       EmployeeDOB: '1989-05-18', GenderID: 1, BloodGroupID: 3, PhysicallyChallenged: false, AppointmentDate: '2014-08-11' },
  { EmployeeID: 505, DistrictID: 4403, UnitID: 3010, RankID: 4, DesignationID: 14, KGID: 'KGID-MYS-774512', FirstName: 'Shivashankar S.', EmployeeDOB: '1980-03-30', GenderID: 1, BloodGroupID: 2, PhysicallyChallenged: false, AppointmentDate: '2006-12-01' },
  { EmployeeID: 506, DistrictID: 4401, UnitID: 3011, RankID: 4, DesignationID: 14, KGID: 'KGID-BLR-221980', FirstName: 'Manjunath B.',    EmployeeDOB: '1981-06-12', GenderID: 1, BloodGroupID: 1, PhysicallyChallenged: false, AppointmentDate: '2007-09-15' },
  { EmployeeID: 507, DistrictID: 4407, UnitID: 3007, RankID: 5, DesignationID: 15, KGID: 'KGID-SMG-441209', FirstName: 'Shivakumar S.',   EmployeeDOB: '1987-12-05', GenderID: 1, BloodGroupID: 2, PhysicallyChallenged: false, AppointmentDate: '2012-03-24' },
  { EmployeeID: 508, DistrictID: 4401, UnitID: 3009, RankID: 5, DesignationID: 15, KGID: 'KGID-BLR-091122', FirstName: 'Anjali Shenoy',   EmployeeDOB: '1991-09-15', GenderID: 2, BloodGroupID: 1, PhysicallyChallenged: false, AppointmentDate: '2016-11-01' },
  { EmployeeID: 509, DistrictID: 4403, UnitID: 3003, RankID: 5, DesignationID: 15, KGID: 'KGID-MYS-120114', FirstName: 'Harish Gowda',    EmployeeDOB: '1990-01-14', GenderID: 1, BloodGroupID: 3, PhysicallyChallenged: false, AppointmentDate: '2015-05-15' },
  { EmployeeID: 510, DistrictID: 4404, UnitID: 3004, RankID: 4, DesignationID: 13, KGID: 'KGID-BLG-554109', FirstName: 'Raghavendra Rao', EmployeeDOB: '1979-07-22', GenderID: 1, BloodGroupID: 2, PhysicallyChallenged: false, AppointmentDate: '2004-10-10' },
  { EmployeeID: 511, DistrictID: 4405, UnitID: 3005, RankID: 5, DesignationID: 15, KGID: 'KGID-MNG-661298', FirstName: 'Rajesh Patil',    EmployeeDOB: '1988-02-18', GenderID: 1, BloodGroupID: 4, PhysicallyChallenged: false, AppointmentDate: '2013-02-18' },
  { EmployeeID: 512, DistrictID: 4406, UnitID: 3006, RankID: 4, DesignationID: 14, KGID: 'KGID-HBL-110294', FirstName: 'S. G. Kulkarni',  EmployeeDOB: '1983-10-04', GenderID: 1, BloodGroupID: 3, PhysicallyChallenged: false, AppointmentDate: '2009-08-01' },
  { EmployeeID: 513, DistrictID: 4401, UnitID: 3001, RankID: 6, DesignationID: 16, KGID: 'KGID-BLR-771201', FirstName: 'Nagesh Appaiah',  EmployeeDOB: '1995-04-05', GenderID: 1, BloodGroupID: 1, PhysicallyChallenged: false, AppointmentDate: '2020-01-10' },
  { EmployeeID: 514, DistrictID: 4403, UnitID: 3010, RankID: 6, DesignationID: 16, KGID: 'KGID-MYS-880123', FirstName: 'Basavaraju M.',   EmployeeDOB: '1994-08-16', GenderID: 1, BloodGroupID: 2, PhysicallyChallenged: false, AppointmentDate: '2019-05-20' },
  { EmployeeID: 515, DistrictID: 4401, UnitID: 3002, RankID: 6, DesignationID: 16, KGID: 'KGID-BLR-450912', FirstName: 'Vinay Kumar',     EmployeeDOB: '1996-03-12', GenderID: 1, BloodGroupID: 4, PhysicallyChallenged: false, AppointmentDate: '2021-06-15' },
  { EmployeeID: 516, DistrictID: 4408, UnitID: 3013, RankID: 5, DesignationID: 15, KGID: 'KGID-UDP-330812', FirstName: 'Deepak Kamath',   EmployeeDOB: '1992-07-09', GenderID: 1, BloodGroupID: 2, PhysicallyChallenged: false, AppointmentDate: '2017-04-22' },
  { EmployeeID: 517, DistrictID: 4402, UnitID: 3014, RankID: 4, DesignationID: 14, KGID: 'KGID-RMN-229011', FirstName: 'Suresh Babu',     EmployeeDOB: '1984-11-30', GenderID: 1, BloodGroupID: 3, PhysicallyChallenged: false, AppointmentDate: '2010-07-01' },
  { EmployeeID: 518, DistrictID: 4401, UnitID: 3012, RankID: 3, DesignationID: 12, KGID: 'KGID-BLR-660421', FirstName: 'Priya Nair',      EmployeeDOB: '1985-02-14', GenderID: 2, BloodGroupID: 1, PhysicallyChallenged: false, AppointmentDate: '2011-03-15' }
];

// ─── LOOKUP TABLES ────────────────────────────────────────────────────────────
export const MOCK_CASE_CATEGORIES: CaseCategory[] = [
  { CaseCategoryID: 1, LookupValue: 'FIR' },
  { CaseCategoryID: 3, LookupValue: 'UDR' },
  { CaseCategoryID: 4, LookupValue: 'PAR' },
  { CaseCategoryID: 8, LookupValue: 'Zero FIR' }
];

export const MOCK_GRAVITY_OFFENCES: GravityOffence[] = [
  { GravityOffenceID: 1, LookupValue: 'Heinous' },
  { GravityOffenceID: 2, LookupValue: 'Non-Heinous' }
];

export const MOCK_CASE_STATUS_MASTERS: CaseStatusMaster[] = [
  { CaseStatusID: 1, CaseStatusName: 'Under Investigation' },
  { CaseStatusID: 2, CaseStatusName: 'Charge Sheeted' },
  { CaseStatusID: 3, CaseStatusName: 'Closed' }
];

export const MOCK_OCCUPATION_MASTERS: OccupationMaster[] = [
  { OccupationID: 1, OccupationName: 'Unemployed' },
  { OccupationID: 2, OccupationName: 'Business Owner' },
  { OccupationID: 3, OccupationName: 'Software Engineer' },
  { OccupationID: 4, OccupationName: 'Daily Wage Labourer' },
  { OccupationID: 5, OccupationName: 'Private Employee' },
  { OccupationID: 6, OccupationName: 'Farmer' },
  { OccupationID: 7, OccupationName: 'Government Employee' },
  { OccupationID: 8, OccupationName: 'Student' }
];

// SENSITIVE — only used for aggregated sociological charts, never individual display
export const MOCK_RELIGION_MASTERS: ReligionMaster[] = [
  { ReligionID: 1, ReligionName: 'Hindu' },
  { ReligionID: 2, ReligionName: 'Muslim' },
  { ReligionID: 3, ReligionName: 'Christian' },
  { ReligionID: 4, ReligionName: 'Sikh' },
  { ReligionID: 5, ReligionName: 'Other' }
];

// SENSITIVE — only used for aggregated sociological charts, never individual display
export const MOCK_CASTE_MASTERS: CasteMaster[] = [
  { caste_master_id: 1, caste_master_name: 'General' },
  { caste_master_id: 2, caste_master_name: 'OBC' },
  { caste_master_id: 3, caste_master_name: 'SC' },
  { caste_master_id: 4, caste_master_name: 'ST' }
];

// ─── COURTS ───────────────────────────────────────────────────────────────────
export const MOCK_COURTS: Court[] = [
  { CourtID: 801, CourtName: 'Chief Metropolitan Magistrate Court Bengaluru', DistrictID: 4401, StateID: 10, Active: true },
  { CourtID: 802, CourtName: 'District and Sessions Court Mysuru',            DistrictID: 4403, StateID: 10, Active: true },
  { CourtID: 803, CourtName: 'Fast Track Special Court Belagavi',             DistrictID: 4404, StateID: 10, Active: true },
  { CourtID: 804, CourtName: 'NDPS Special Court Bengaluru',                  DistrictID: 4401, StateID: 10, Active: true },
  { CourtID: 805, CourtName: 'Judicial Magistrate First Class Mangaluru',     DistrictID: 4405, StateID: 10, Active: true },
  { CourtID: 806, CourtName: 'Sessions Court Hubballi',                       DistrictID: 4406, StateID: 10, Active: true },
  { CourtID: 807, CourtName: 'JMFC Udupi',                                    DistrictID: 4408, StateID: 10, Active: true }
];

// ─── LEGAL REFERENCE ─────────────────────────────────────────────────────────
export const MOCK_ACTS: Act[] = [
  { ActCode: 'IPC',       ActDescription: 'Indian Penal Code',                               ShortName: 'IPC',     Active: true },
  { ActCode: 'BNS',       ActDescription: 'Bharatiya Nyaya Sanhita 2023',                    ShortName: 'BNS',     Active: true },
  { ActCode: 'NDPS',      ActDescription: 'Narcotic Drugs and Psychotropic Substances Act',  ShortName: 'NDPS',    Active: true },
  { ActCode: 'IT_ACT',    ActDescription: 'Information Technology Act 2000',                 ShortName: 'IT Act',  Active: true },
  { ActCode: 'CRPC',      ActDescription: 'Code of Criminal Procedure',                      ShortName: 'CrPC',    Active: true },
  { ActCode: 'POCSO',     ActDescription: 'Protection of Children from Sexual Offences Act', ShortName: 'POCSO',   Active: true },
  { ActCode: 'WILD_LIFE', ActDescription: 'Wild Life (Protection) Act',                      ShortName: 'WPA',     Active: true },
  { ActCode: 'ARMS',      ActDescription: 'Arms Act 1959',                                   ShortName: 'Arms',    Active: true }
];

export const MOCK_SECTIONS: Section[] = [
  // IPC
  { ActCode: 'IPC', SectionCode: '302',   SectionDescription: 'Punishment for murder',                                     Active: true },
  { ActCode: 'IPC', SectionCode: '307',   SectionDescription: 'Attempt to murder',                                         Active: true },
  { ActCode: 'IPC', SectionCode: '376',   SectionDescription: 'Punishment for rape',                                       Active: true },
  { ActCode: 'IPC', SectionCode: '395',   SectionDescription: 'Punishment for dacoity',                                    Active: true },
  { ActCode: 'IPC', SectionCode: '397',   SectionDescription: 'Robbery or dacoity with attempt to cause death or hurt',    Active: true },
  { ActCode: 'IPC', SectionCode: '420',   SectionDescription: 'Cheating and dishonestly inducing delivery of property',    Active: true },
  { ActCode: 'IPC', SectionCode: '468',   SectionDescription: 'Forgery for purpose of cheating',                           Active: true },
  { ActCode: 'IPC', SectionCode: '353',   SectionDescription: 'Assault on public servant to deter from duty',              Active: true },
  { ActCode: 'IPC', SectionCode: '384',   SectionDescription: 'Punishment for extortion',                                  Active: true },
  { ActCode: 'IPC', SectionCode: '379',   SectionDescription: 'Punishment for theft',                                      Active: true },
  { ActCode: 'IPC', SectionCode: '411',   SectionDescription: 'Dishonestly receiving stolen property',                     Active: true },
  { ActCode: 'IPC', SectionCode: '120B',  SectionDescription: 'Punishment for criminal conspiracy',                        Active: true },
  // BNS
  { ActCode: 'BNS', SectionCode: '103',   SectionDescription: 'Punishment for murder (BNS equivalent of IPC 302)',         Active: true },
  { ActCode: 'BNS', SectionCode: '61_2',  SectionDescription: 'Criminal conspiracy (BNS equivalent of IPC 120B)',          Active: true },
  { ActCode: 'BNS', SectionCode: '318',   SectionDescription: 'Cheating (BNS equivalent of IPC 420)',                      Active: true },
  // NDPS
  { ActCode: 'NDPS', SectionCode: '20_b', SectionDescription: 'Contravention re cannabis plant and cannabis',              Active: true },
  { ActCode: 'NDPS', SectionCode: '21',   SectionDescription: 'Punishment for contravention re manufactured drugs',        Active: true },
  { ActCode: 'NDPS', SectionCode: '29',   SectionDescription: 'Abetment and criminal conspiracy',                          Active: true },
  // IT Act
  { ActCode: 'IT_ACT', SectionCode: '66_D', SectionDescription: 'Cheating by personation using computer resource',        Active: true },
  { ActCode: 'IT_ACT', SectionCode: '66_F', SectionDescription: 'Punishment for cyber terrorism',                         Active: true },
  { ActCode: 'IT_ACT', SectionCode: '66_C', SectionDescription: 'Identity theft',                                         Active: true },
  // CrPC
  { ActCode: 'CRPC', SectionCode: '174',  SectionDescription: 'Police inquiry into unnatural death',                       Active: true },
  // POCSO
  { ActCode: 'POCSO', SectionCode: '4',   SectionDescription: 'Punishment for penetrative sexual assault on child',        Active: true },
  { ActCode: 'POCSO', SectionCode: '8',   SectionDescription: 'Punishment for sexual assault on child',                    Active: true },
  // Arms
  { ActCode: 'ARMS', SectionCode: '25_1B', SectionDescription: 'Acquisition / possession of prohibited arms',             Active: true },
  // Wildlife
  { ActCode: 'WILD_LIFE', SectionCode: '51', SectionDescription: 'Penalties for poaching and forest offences',            Active: true }
];

// ─── CRIME HEADS & SUB-HEADS ──────────────────────────────────────────────────
export const MOCK_CRIME_HEADS: CrimeHead[] = [
  { CrimeHeadID: 10, CrimeGroupName: 'Cyber Crimes',             Active: true },
  { CrimeHeadID: 11, CrimeGroupName: 'Crimes Against Body',      Active: true },
  { CrimeHeadID: 12, CrimeGroupName: 'Crimes Against Property',  Active: true },
  { CrimeHeadID: 13, CrimeGroupName: 'Narcotic Offences',        Active: true },
  { CrimeHeadID: 14, CrimeGroupName: 'Public Disorder / Assault',Active: true },
  { CrimeHeadID: 15, CrimeGroupName: 'Unnatural Death',          Active: true },
  { CrimeHeadID: 16, CrimeGroupName: 'Crimes Against Women',     Active: true },
  { CrimeHeadID: 17, CrimeGroupName: 'Arms & Explosives',        Active: true },
  { CrimeHeadID: 18, CrimeGroupName: 'Wildlife / Forest Crimes', Active: true }
];

export const MOCK_CRIME_SUB_HEADS: CrimeSubHead[] = [
  { CrimeSubHeadID: 201, CrimeHeadID: 10, CrimeHeadName: 'Cyber Extortion / Ransomware', SeqID: 1 },
  { CrimeSubHeadID: 202, CrimeHeadID: 10, CrimeHeadName: 'Online Fraud / Phishing',       SeqID: 2 },
  { CrimeSubHeadID: 203, CrimeHeadID: 11, CrimeHeadName: 'Murder',                        SeqID: 1 },
  { CrimeSubHeadID: 204, CrimeHeadID: 11, CrimeHeadName: 'Attempt to Murder',             SeqID: 2 },
  { CrimeSubHeadID: 205, CrimeHeadID: 11, CrimeHeadName: 'Grievous Hurt',                 SeqID: 3 },
  { CrimeSubHeadID: 206, CrimeHeadID: 12, CrimeHeadName: 'Robbery / Dacoity',             SeqID: 1 },
  { CrimeSubHeadID: 207, CrimeHeadID: 12, CrimeHeadName: 'Theft / Burglary',              SeqID: 2 },
  { CrimeSubHeadID: 208, CrimeHeadID: 12, CrimeHeadName: 'Cheating / Forgery',            SeqID: 3 },
  { CrimeSubHeadID: 209, CrimeHeadID: 13, CrimeHeadName: 'NDPS Contraband Trafficking',   SeqID: 1 },
  { CrimeSubHeadID: 210, CrimeHeadID: 14, CrimeHeadName: 'Riot / Assault on Public Servant', SeqID: 1 },
  { CrimeSubHeadID: 211, CrimeHeadID: 15, CrimeHeadName: 'Unnatural Death (CrPC 174)',    SeqID: 1 },
  { CrimeSubHeadID: 212, CrimeHeadID: 16, CrimeHeadName: 'Rape / Sexual Assault',         SeqID: 1 },
  { CrimeSubHeadID: 213, CrimeHeadID: 16, CrimeHeadName: 'POCSO Offences',                SeqID: 2 },
  { CrimeSubHeadID: 214, CrimeHeadID: 17, CrimeHeadName: 'Illegal Arms Possession',       SeqID: 1 },
  { CrimeSubHeadID: 215, CrimeHeadID: 18, CrimeHeadName: 'Wildlife / Poaching',           SeqID: 1 }
];

// ─── CASE MASTERS (22 cases) ──────────────────────────────────────────────────
// CrimeNo format: [cat_digit][4-digit DistrictID][4-digit UnitID][4-digit Year][5-digit serial]
// FIR=1, UDR=3, PAR=4, ZeroFIR=8
export const MOCK_CASE_MASTERS: CaseMaster[] = [
  {
    CaseMasterID: 1,
    CrimeNo: '1440130012026' + '00001', // FIR, Bengaluru City, Koramangala PS
    CaseNo: '202600001',
    CrimeRegisteredDate: '2026-05-12',
    PolicePersonID: 503,
    PoliceStationID: 3001,
    CaseCategoryID: 1, GravityOffenceID: 1,
    CrimeMajorHeadID: 10, CrimeMinorHeadID: 201,
    CaseStatusID: 1, CourtID: 801,
    IncidentFromDate: '2026-05-11 22:00:00', IncidentToDate: '2026-05-12 04:30:00',
    InfoReceivedPSDate: '2026-05-12 09:00:00',
    latitude: 12.9352, longitude: 77.6244,
    BriefFacts: 'Cyber extortion syndicate routing stolen bank assets via fraudulent shell structures across state borders. Rs 45 lakh outbound wire detected.'
  },
  {
    CaseMasterID: 2,
    CrimeNo: '1440130022026' + '00012', // FIR, Bengaluru City, Indiranagar PS
    CaseNo: '202600012',
    CrimeRegisteredDate: '2026-06-01',
    PolicePersonID: 504, PoliceStationID: 3002,
    CaseCategoryID: 1, GravityOffenceID: 1,
    CrimeMajorHeadID: 11, CrimeMinorHeadID: 204,
    CaseStatusID: 1, CourtID: 801,
    IncidentFromDate: '2026-05-31 23:30:00', IncidentToDate: '2026-06-01 01:00:00',
    InfoReceivedPSDate: '2026-06-01 03:30:00',
    latitude: 12.9784, longitude: 77.6408,
    BriefFacts: 'Robbery and grievous assault on tech executive by organised gang using dark grey sedan near Indiranagar metro exit.'
  },
  {
    CaseMasterID: 3,
    CrimeNo: '3440330102026' + '00045', // UDR, Mysuru, Devaraja PS
    CaseNo: '202600045',
    CrimeRegisteredDate: '2026-06-15',
    PolicePersonID: 505, PoliceStationID: 3010,
    CaseCategoryID: 3, GravityOffenceID: 2,
    CrimeMajorHeadID: 15, CrimeMinorHeadID: 211,
    CaseStatusID: 3, CourtID: 802,
    IncidentFromDate: '2026-06-14 18:00:00', IncidentToDate: '2026-06-14 22:00:00',
    InfoReceivedPSDate: '2026-06-15 07:15:00',
    latitude: 12.3086, longitude: 76.6548,
    BriefFacts: 'Unnatural death registered following discovery of remains near Chamundi Hill foothills. Autopsy confirmed no foul play.'
  },
  {
    CaseMasterID: 4,
    CrimeNo: '8440130112026' + '00004', // Zero FIR, Bengaluru City, Majestic PS
    CaseNo: '202600004',
    CrimeRegisteredDate: '2026-06-20',
    PolicePersonID: 506, PoliceStationID: 3011,
    CaseCategoryID: 8, GravityOffenceID: 1,
    CrimeMajorHeadID: 13, CrimeMinorHeadID: 209,
    CaseStatusID: 2, CourtID: 804,
    IncidentFromDate: '2026-06-20 19:00:00', IncidentToDate: '2026-06-20 22:30:00',
    InfoReceivedPSDate: '2026-06-20 23:10:00',
    latitude: 12.9772, longitude: 77.5708,
    BriefFacts: 'Interstate narcotic smuggling ring using KSRTC passenger buses. 12 kg ganja and 800g methamphetamine seized at Majestic terminal.'
  },
  {
    CaseMasterID: 5,
    CrimeNo: '1440730072026' + '00022', // FIR, Shivamogga
    CaseNo: '202600022',
    CrimeRegisteredDate: '2026-06-25',
    PolicePersonID: 507, PoliceStationID: 3007,
    CaseCategoryID: 1, GravityOffenceID: 1,
    CrimeMajorHeadID: 11, CrimeMinorHeadID: 203,
    CaseStatusID: 1, CourtID: 803,
    IncidentFromDate: '2026-06-24 21:00:00', IncidentToDate: '2026-06-25 02:00:00',
    InfoReceivedPSDate: '2026-06-25 08:30:00',
    latitude: 13.9298, longitude: 75.5681,
    BriefFacts: 'Fatal altercation at regional trade fair involving improvised iron weapons. Head constable Manjunath among injured. One accused absconding.'
  },
  {
    CaseMasterID: 6,
    CrimeNo: '4440130082026' + '00006', // PAR, Bengaluru City, Cyber Crime PS
    CaseNo: '202600006',
    CrimeRegisteredDate: '2026-07-01',
    PolicePersonID: 501, PoliceStationID: 3008,
    CaseCategoryID: 4, GravityOffenceID: 1,
    CrimeMajorHeadID: 10, CrimeMinorHeadID: 201,
    CaseStatusID: 1, CourtID: 801,
    IncidentFromDate: '2026-06-30 09:00:00', IncidentToDate: '2026-07-01 18:00:00',
    InfoReceivedPSDate: '2026-07-01 19:45:00',
    latitude: 12.9812, longitude: 77.5952,
    BriefFacts: 'State power-grid SCADA ransomware attack demanding Rs 2 crore in cryptocurrency. KPTCL backup systems activated. Attribution traced to foreign IP cluster.'
  },
  {
    CaseMasterID: 7,
    CrimeNo: '1440130092026' + '00007', // FIR, Bengaluru City, Whitefield PS
    CaseNo: '202600007',
    CrimeRegisteredDate: '2026-07-03',
    PolicePersonID: 508, PoliceStationID: 3009,
    CaseCategoryID: 1, GravityOffenceID: 2,
    CrimeMajorHeadID: 12, CrimeMinorHeadID: 208,
    CaseStatusID: 2, CourtID: 801,
    IncidentFromDate: '2026-07-02 11:00:00', IncidentToDate: '2026-07-02 15:30:00',
    InfoReceivedPSDate: '2026-07-03 10:00:00',
    latitude: 12.9698, longitude: 77.7498,
    BriefFacts: 'Job-visa fraud ring collecting security deposits for forged German work permits. 14 victims; Rs 8.4 lakh collected.'
  },
  {
    CaseMasterID: 8,
    CrimeNo: '1440330032026' + '00008', // FIR, Mysuru, Vidyaranyapuram PS
    CaseNo: '202600008',
    CrimeRegisteredDate: '2026-07-05',
    PolicePersonID: 509, PoliceStationID: 3003,
    CaseCategoryID: 1, GravityOffenceID: 2,
    CrimeMajorHeadID: 12, CrimeMinorHeadID: 207,
    CaseStatusID: 1, CourtID: 802,
    IncidentFromDate: '2026-07-04 14:00:00', IncidentToDate: '2026-07-04 16:00:00',
    InfoReceivedPSDate: '2026-07-05 11:30:00',
    latitude: 12.2852, longitude: 76.6512,
    BriefFacts: 'Gold-plated copper jewellery sold as 22-karat gold to regional pawnbrokers. Loss estimated at Rs 3.2 lakh across five victims.'
  },
  {
    CaseMasterID: 9,
    CrimeNo: '1440430042026' + '00015', // FIR, Belagavi
    CaseNo: '202600015',
    CrimeRegisteredDate: '2026-07-08',
    PolicePersonID: 510, PoliceStationID: 3004,
    CaseCategoryID: 1, GravityOffenceID: 1,
    CrimeMajorHeadID: 11, CrimeMinorHeadID: 204,
    CaseStatusID: 2, CourtID: 803,
    IncidentFromDate: '2026-07-07 20:00:00', IncidentToDate: '2026-07-07 22:00:00',
    InfoReceivedPSDate: '2026-07-08 06:00:00',
    latitude: 15.8520, longitude: 74.5042,
    BriefFacts: 'Three persons shot near border checkpoint in attempt murder linked to interstate gang rivalry. Two accused arrested same night.'
  },
  {
    CaseMasterID: 10,
    CrimeNo: '1440530052026' + '00003', // FIR, Mangaluru
    CaseNo: '202600003',
    CrimeRegisteredDate: '2026-07-10',
    PolicePersonID: 511, PoliceStationID: 3005,
    CaseCategoryID: 1, GravityOffenceID: 1,
    CrimeMajorHeadID: 10, CrimeMinorHeadID: 202,
    CaseStatusID: 1, CourtID: 805,
    IncidentFromDate: '2026-07-09 10:00:00', IncidentToDate: '2026-07-09 14:00:00',
    InfoReceivedPSDate: '2026-07-10 09:15:00',
    latitude: 12.8714, longitude: 74.8560,
    BriefFacts: 'Phishing campaign targeting port logistics workers. 22 SIM cards seized; Rs 12 lakh laundered through mule accounts linked to Mangaluru port area.'
  }
];

// Cases 11-22 ──────────────────────────────────────────────────────────────────
const MOCK_CASE_MASTERS_EXTENDED: CaseMaster[] = [
  {
    CaseMasterID: 11,
    CrimeNo: '1440630062026' + '00009', // FIR, Hubballi-Dharwad
    CaseNo: '202600009',
    CrimeRegisteredDate: '2026-07-11',
    PolicePersonID: 512, PoliceStationID: 3006,
    CaseCategoryID: 1, GravityOffenceID: 2,
    CrimeMajorHeadID: 12, CrimeMinorHeadID: 206,
    CaseStatusID: 2, CourtID: 806,
    IncidentFromDate: '2026-07-10 22:00:00', IncidentToDate: '2026-07-10 23:30:00',
    InfoReceivedPSDate: '2026-07-11 01:00:00',
    latitude: 15.3647, longitude: 75.1240,
    BriefFacts: 'Armed robbery at textile warehouse — two masked men with country-made pistols. Rs 1.8 lakh cash and merchandise seized from suspects.'
  },
  {
    CaseMasterID: 12,
    CrimeNo: '3440830132026' + '00061', // UDR, Udupi
    CaseNo: '202600061',
    CrimeRegisteredDate: '2026-07-12',
    PolicePersonID: 516, PoliceStationID: 3013,
    CaseCategoryID: 3, GravityOffenceID: 2,
    CrimeMajorHeadID: 15, CrimeMinorHeadID: 211,
    CaseStatusID: 3, CourtID: 807,
    IncidentFromDate: '2026-07-11 16:00:00', IncidentToDate: '2026-07-11 18:00:00',
    InfoReceivedPSDate: '2026-07-12 08:30:00',
    latitude: 13.3409, longitude: 74.7421,
    BriefFacts: 'UDR for drowning in Swarna river. Post-mortem confirmed accidental death. Case closed after inquest.'
  },
  {
    CaseMasterID: 13,
    CrimeNo: '1440130012026' + '00033', // FIR, Koramangala PS — linked to case 1
    CaseNo: '202600033',
    CrimeRegisteredDate: '2026-07-13',
    PolicePersonID: 503, PoliceStationID: 3001,
    CaseCategoryID: 1, GravityOffenceID: 1,
    CrimeMajorHeadID: 10, CrimeMinorHeadID: 201,
    CaseStatusID: 1, CourtID: 801,
    IncidentFromDate: '2026-07-12 18:00:00', IncidentToDate: '2026-07-13 04:00:00',
    InfoReceivedPSDate: '2026-07-13 07:00:00',
    latitude: 12.9340, longitude: 77.6150,
    BriefFacts: 'Second wave of extortion by same syndicate (case 1). New shell firm "TechBridge Pvt Ltd" used as conduit. Rs 18 lakh new outflow detected.'
  },
  {
    CaseMasterID: 14,
    CrimeNo: '4440230142026' + '00002', // PAR, Bengaluru Rural, Ramanagara PS
    CaseNo: '202600002',
    CrimeRegisteredDate: '2026-07-14',
    PolicePersonID: 517, PoliceStationID: 3014,
    CaseCategoryID: 4, GravityOffenceID: 2,
    CrimeMajorHeadID: 12, CrimeMinorHeadID: 207,
    CaseStatusID: 1, CourtID: 801,
    IncidentFromDate: '2026-07-13 09:00:00', IncidentToDate: '2026-07-13 11:00:00',
    InfoReceivedPSDate: '2026-07-14 10:00:00',
    latitude: 12.7209, longitude: 77.2823,
    BriefFacts: 'Theft of agricultural equipment from storage shed. Accused identified on CCTV; KA-02-AX-4499 spotted near location.'
  },
  {
    CaseMasterID: 15,
    CrimeNo: '1440130122026' + '00018', // FIR, Bengaluru City, Hebbal PS
    CaseNo: '202600018',
    CrimeRegisteredDate: '2026-07-14',
    PolicePersonID: 518, PoliceStationID: 3012,
    CaseCategoryID: 1, GravityOffenceID: 1,
    CrimeMajorHeadID: 16, CrimeMinorHeadID: 212,
    CaseStatusID: 1, CourtID: 801,
    IncidentFromDate: '2026-07-13 21:00:00', IncidentToDate: '2026-07-13 22:30:00',
    InfoReceivedPSDate: '2026-07-14 02:00:00',
    latitude: 13.0380, longitude: 77.5890,
    BriefFacts: 'Sexual assault reported by victim near Hebbal flyover. Survivor received medical care at Victoria Hospital. Accused identified via call records.'
  },
  {
    CaseMasterID: 16,
    CrimeNo: '1440330102026' + '00028', // FIR, Mysuru, Devaraja PS
    CaseNo: '202600028',
    CrimeRegisteredDate: '2026-07-15',
    PolicePersonID: 505, PoliceStationID: 3010,
    CaseCategoryID: 1, GravityOffenceID: 1,
    CrimeMajorHeadID: 11, CrimeMinorHeadID: 205,
    CaseStatusID: 2, CourtID: 802,
    IncidentFromDate: '2026-07-14 17:00:00', IncidentToDate: '2026-07-14 18:30:00',
    InfoReceivedPSDate: '2026-07-15 08:00:00',
    latitude: 12.3110, longitude: 76.6500,
    BriefFacts: 'Grievous hurt during land dispute. Three members of rival family attacked with sickles. Chargesheet filed within 60 days.'
  },
  {
    CaseMasterID: 17,
    CrimeNo: '1440130082026' + '00011', // FIR, Bengaluru City, Cyber Crime PS
    CaseNo: '202600011',
    CrimeRegisteredDate: '2026-07-15',
    PolicePersonID: 501, PoliceStationID: 3008,
    CaseCategoryID: 1, GravityOffenceID: 1,
    CrimeMajorHeadID: 10, CrimeMinorHeadID: 202,
    CaseStatusID: 1, CourtID: 801,
    IncidentFromDate: '2026-07-14 10:00:00', IncidentToDate: '2026-07-15 10:00:00',
    InfoReceivedPSDate: '2026-07-15 11:00:00',
    latitude: 12.9760, longitude: 77.5945,
    BriefFacts: 'Mass SIM-swap identity theft targeting 47 bank customers across three districts. Rs 31 lakh stolen over 12 hours via UPI fraud cascade.'
  },
  {
    CaseMasterID: 18,
    CrimeNo: '8440130022026' + '00019', // Zero FIR, Bengaluru City, Indiranagar PS
    CaseNo: '202600019',
    CrimeRegisteredDate: '2026-07-15',
    PolicePersonID: 504, PoliceStationID: 3002,
    CaseCategoryID: 8, GravityOffenceID: 1,
    CrimeMajorHeadID: 17, CrimeMinorHeadID: 214,
    CaseStatusID: 2, CourtID: 801,
    IncidentFromDate: '2026-07-14 23:00:00', IncidentToDate: '2026-07-14 23:45:00',
    InfoReceivedPSDate: '2026-07-15 00:30:00',
    latitude: 12.9720, longitude: 77.6480,
    BriefFacts: 'Zero FIR filed at Indiranagar PS for illegal arms possession. Two .32 revolvers and 18 cartridges seized during vehicle check. Transferred to Whitefield PS jurisdiction.'
  },
  {
    CaseMasterID: 19,
    CrimeNo: '1440530052026' + '00021', // FIR, Mangaluru, linked to case 10
    CaseNo: '202600021',
    CrimeRegisteredDate: '2026-07-16',
    PolicePersonID: 511, PoliceStationID: 3005,
    CaseCategoryID: 1, GravityOffenceID: 2,
    CrimeMajorHeadID: 18, CrimeMinorHeadID: 215,
    CaseStatusID: 3, CourtID: 805,
    IncidentFromDate: '2026-07-15 05:00:00', IncidentToDate: '2026-07-15 07:00:00',
    InfoReceivedPSDate: '2026-07-16 09:00:00',
    latitude: 12.9050, longitude: 74.8600,
    BriefFacts: 'Forest department joint-operation found illegal red-sanders log cache near Mangaluru port. Two interstate poachers arrested, 42 logs seized.'
  },
  {
    CaseMasterID: 20,
    CrimeNo: '1440130092026' + '00025', // FIR, Bengaluru City, Whitefield PS
    CaseNo: '202600025',
    CrimeRegisteredDate: '2026-07-16',
    PolicePersonID: 508, PoliceStationID: 3009,
    CaseCategoryID: 1, GravityOffenceID: 2,
    CrimeMajorHeadID: 12, CrimeMinorHeadID: 208,
    CaseStatusID: 1, CourtID: 801,
    IncidentFromDate: '2026-07-15 11:00:00', IncidentToDate: '2026-07-15 13:00:00',
    InfoReceivedPSDate: '2026-07-16 10:30:00',
    latitude: 12.9750, longitude: 77.7460,
    BriefFacts: 'Investment fraud via fake trading app "ProfitZone". 31 IT employees lost Rs 22 lakh in simulated stock returns. Accused operating from Whitefield coworking hub.'
  },
  {
    CaseMasterID: 21,
    CrimeNo: '3440730072026' + '00077', // UDR, Shivamogga
    CaseNo: '202600077',
    CrimeRegisteredDate: '2026-07-16',
    PolicePersonID: 507, PoliceStationID: 3007,
    CaseCategoryID: 3, GravityOffenceID: 2,
    CrimeMajorHeadID: 15, CrimeMinorHeadID: 211,
    CaseStatusID: 1, CourtID: 803,
    IncidentFromDate: '2026-07-15 14:00:00', IncidentToDate: '2026-07-15 16:00:00',
    InfoReceivedPSDate: '2026-07-16 06:00:00',
    latitude: 13.9240, longitude: 75.5600,
    BriefFacts: 'Farmer found deceased on agricultural field. Suspected pesticide poisoning; viscera sent for chemical analysis. Inquest under CrPC 174 ongoing.'
  },
  {
    CaseMasterID: 22,
    CrimeNo: '1440130022026' + '00040', // FIR, Bengaluru City, Indiranagar PS
    CaseNo: '202600040',
    CrimeRegisteredDate: '2026-07-17',
    PolicePersonID: 504, PoliceStationID: 3002,
    CaseCategoryID: 1, GravityOffenceID: 1,
    CrimeMajorHeadID: 11, CrimeMinorHeadID: 203,
    CaseStatusID: 1, CourtID: 801,
    IncidentFromDate: '2026-07-16 23:00:00', IncidentToDate: '2026-07-17 00:30:00',
    InfoReceivedPSDate: '2026-07-17 02:00:00',
    latitude: 12.9784, longitude: 77.6390,
    BriefFacts: 'Chain-snatching and murder near Indiranagar metro station. Victim Priya Shankar (32) succumbed to stab wounds. Suspects fled on KA-01-EK-2244.'
  }
];

// Merge cases 11-22 into the exported array (const allows mutation of contents)
MOCK_CASE_MASTERS_EXTENDED.forEach(c => MOCK_CASE_MASTERS.push(c));

// ─── COMPLAINANTS (SENSITIVE: ReligionID + CasteID present but NEVER rendered individually) ─
export const MOCK_COMPLAINANTS: ComplainantDetails[] = [
  { ComplainantID: 1001, CaseMasterID: 1,  ComplainantName: 'Siddharth Murthy',     AgeYear: 62, OccupationID: 2, ReligionID: 1, CasteID: 1, GenderID: 1 },
  { ComplainantID: 1002, CaseMasterID: 2,  ComplainantName: 'Megha Rao',            AgeYear: 28, OccupationID: 3, ReligionID: 1, CasteID: 2, GenderID: 2 },
  { ComplainantID: 1003, CaseMasterID: 3,  ComplainantName: 'Sunita Kumar',         AgeYear: 42, OccupationID: 5, ReligionID: 1, CasteID: 1, GenderID: 2 },
  { ComplainantID: 1004, CaseMasterID: 4,  ComplainantName: 'Inspector Nayak (KSP)',AgeYear: 45, OccupationID: 7, ReligionID: 1, CasteID: 1, GenderID: 1 },
  { ComplainantID: 1005, CaseMasterID: 5,  ComplainantName: 'Ramesh Adiga',         AgeYear: 51, OccupationID: 2, ReligionID: 1, CasteID: 3, GenderID: 1 },
  { ComplainantID: 1006, CaseMasterID: 6,  ComplainantName: 'KPTCL Security Cell',  AgeYear: 40, OccupationID: 7, ReligionID: 5, CasteID: 1, GenderID: 1 },
  { ComplainantID: 1007, CaseMasterID: 7,  ComplainantName: 'Arjun Swamy',          AgeYear: 26, OccupationID: 3, ReligionID: 1, CasteID: 2, GenderID: 1 },
  { ComplainantID: 1008, CaseMasterID: 8,  ComplainantName: 'Anantha Jewellers Mgr',AgeYear: 39, OccupationID: 2, ReligionID: 1, CasteID: 1, GenderID: 1 },
  { ComplainantID: 1009, CaseMasterID: 9,  ComplainantName: 'Sudhir Naik',          AgeYear: 34, OccupationID: 4, ReligionID: 2, CasteID: 2, GenderID: 1 },
  { ComplainantID: 1010, CaseMasterID: 10, ComplainantName: 'Dawood Fernandes',     AgeYear: 55, OccupationID: 2, ReligionID: 3, CasteID: 1, GenderID: 1 },
  { ComplainantID: 1011, CaseMasterID: 11, ComplainantName: 'Rukmini Textiles Owner',AgeYear:47, OccupationID: 2, ReligionID: 1, CasteID: 1, GenderID: 2 },
  { ComplainantID: 1012, CaseMasterID: 12, ComplainantName: 'Roopa Kamath',         AgeYear: 38, OccupationID: 5, ReligionID: 1, CasteID: 2, GenderID: 2 },
  { ComplainantID: 1013, CaseMasterID: 13, ComplainantName: 'Siddharth Murthy',     AgeYear: 62, OccupationID: 2, ReligionID: 1, CasteID: 1, GenderID: 1 },
  { ComplainantID: 1014, CaseMasterID: 14, ComplainantName: 'Krishnappa H.',        AgeYear: 58, OccupationID: 6, ReligionID: 1, CasteID: 4, GenderID: 1 },
  { ComplainantID: 1015, CaseMasterID: 15, ComplainantName: '[Survivor — Identity Protected]', AgeYear: 24, OccupationID: 8, ReligionID: 1, CasteID: 2, GenderID: 2 },
  { ComplainantID: 1016, CaseMasterID: 16, ComplainantName: 'Venkataramaiah G.',    AgeYear: 60, OccupationID: 6, ReligionID: 1, CasteID: 3, GenderID: 1 },
  { ComplainantID: 1017, CaseMasterID: 17, ComplainantName: 'Axis Bank Fraud Cell', AgeYear: 35, OccupationID: 7, ReligionID: 5, CasteID: 1, GenderID: 1 },
  { ComplainantID: 1018, CaseMasterID: 18, ComplainantName: 'Checkpoint Officer Suresh', AgeYear: 38, OccupationID: 7, ReligionID: 1, CasteID: 2, GenderID: 1 },
  { ComplainantID: 1019, CaseMasterID: 19, ComplainantName: 'Forest Range Officer Bhat', AgeYear: 43, OccupationID: 7, ReligionID: 1, CasteID: 1, GenderID: 1 },
  { ComplainantID: 1020, CaseMasterID: 20, ComplainantName: 'Vikram S.',            AgeYear: 29, OccupationID: 3, ReligionID: 1, CasteID: 2, GenderID: 1 },
  { ComplainantID: 1021, CaseMasterID: 21, ComplainantName: 'Leelavathi (Wife)',     AgeYear: 50, OccupationID: 6, ReligionID: 1, CasteID: 3, GenderID: 2 },
  { ComplainantID: 1022, CaseMasterID: 22, ComplainantName: 'Ganesh Shankar (Father)', AgeYear:58, OccupationID: 2, ReligionID: 1, CasteID: 1, GenderID: 1 }
];

// ─── VICTIMS ──────────────────────────────────────────────────────────────────
export const MOCK_VICTIMS: Victim[] = [
  { VictimMasterID: 2001, CaseMasterID: 1,  VictimName: 'Siddharth Murthy',   AgeYear: 62, GenderID: 'M', VictimPolice: '0' },
  { VictimMasterID: 2002, CaseMasterID: 2,  VictimName: 'Megha Rao',          AgeYear: 28, GenderID: 'F', VictimPolice: '0' },
  { VictimMasterID: 2003, CaseMasterID: 3,  VictimName: 'Mahesh Kumar K.',    AgeYear: 45, GenderID: 'M', VictimPolice: '0' },
  { VictimMasterID: 2004, CaseMasterID: 5,  VictimName: 'HC Manjunath #882',  AgeYear: 42, GenderID: 'M', VictimPolice: '1' },
  { VictimMasterID: 2005, CaseMasterID: 7,  VictimName: 'Arjun Swamy',        AgeYear: 26, GenderID: 'M', VictimPolice: '0' },
  { VictimMasterID: 2006, CaseMasterID: 9,  VictimName: 'Ravi Naik',          AgeYear: 29, GenderID: 'M', VictimPolice: '0' },
  { VictimMasterID: 2007, CaseMasterID: 9,  VictimName: 'Subhash D.',         AgeYear: 34, GenderID: 'M', VictimPolice: '0' },
  { VictimMasterID: 2008, CaseMasterID: 10, VictimName: 'HDFC Bank Customer 1', AgeYear: 41, GenderID: 'M', VictimPolice: '0' },
  { VictimMasterID: 2009, CaseMasterID: 11, VictimName: 'Rukmini Textiles',   AgeYear: 47, GenderID: 'F', VictimPolice: '0' },
  { VictimMasterID: 2010, CaseMasterID: 15, VictimName: '[Identity Protected]', AgeYear: 24, GenderID: 'F', VictimPolice: '0' },
  { VictimMasterID: 2011, CaseMasterID: 16, VictimName: 'Basappa G.',         AgeYear: 55, GenderID: 'M', VictimPolice: '0' },
  { VictimMasterID: 2012, CaseMasterID: 16, VictimName: 'Shivanna G.',        AgeYear: 28, GenderID: 'M', VictimPolice: '0' },
  { VictimMasterID: 2013, CaseMasterID: 17, VictimName: 'Axis Bank Customer Pool', AgeYear: 35, GenderID: 'M', VictimPolice: '0' },
  { VictimMasterID: 2014, CaseMasterID: 22, VictimName: 'Priya Shankar',      AgeYear: 32, GenderID: 'F', VictimPolice: '0' }
];

// ─── ACCUSED (PersonID resets A1/A2/A3 per case) ─────────────────────────────
export const MOCK_ACCUSED: Accused[] = [
  // Case 1
  { AccusedMasterID: 3001, CaseMasterID: 1,  AccusedName: 'Ramesh Gowda',         AgeYear: 38, GenderID: 'M', PersonID: 'A1' },
  { AccusedMasterID: 3002, CaseMasterID: 1,  AccusedName: 'Anand Kumar',           AgeYear: 29, GenderID: 'M', PersonID: 'A2' },
  // Case 2
  { AccusedMasterID: 3003, CaseMasterID: 2,  AccusedName: 'Karthik "Vicky" Naik', AgeYear: 26, GenderID: 'M', PersonID: 'A1' },
  { AccusedMasterID: 3004, CaseMasterID: 2,  AccusedName: 'Suresh Patil',          AgeYear: 31, GenderID: 'M', PersonID: 'A2' },
  // Case 4
  { AccusedMasterID: 3005, CaseMasterID: 4,  AccusedName: 'Shekhar Reddy',         AgeYear: 42, GenderID: 'M', PersonID: 'A1' },
  { AccusedMasterID: 3006, CaseMasterID: 4,  AccusedName: 'Zahir Ahmad',            AgeYear: 35, GenderID: 'M', PersonID: 'A2' },
  { AccusedMasterID: 3007, CaseMasterID: 4,  AccusedName: 'Lakshmi D.',             AgeYear: 28, GenderID: 'F', PersonID: 'A3' },
  // Case 5
  { AccusedMasterID: 3008, CaseMasterID: 5,  AccusedName: 'Manju Hegde',            AgeYear: 28, GenderID: 'M', PersonID: 'A1' },
  { AccusedMasterID: 3009, CaseMasterID: 5,  AccusedName: 'Santosh K.',             AgeYear: 30, GenderID: 'M', PersonID: 'A2' },
  // Case 6
  { AccusedMasterID: 3010, CaseMasterID: 6,  AccusedName: 'Ramesh Gowda',          AgeYear: 38, GenderID: 'M', PersonID: 'A1' },
  // Case 7
  { AccusedMasterID: 3011, CaseMasterID: 7,  AccusedName: 'Vikram Grover',          AgeYear: 41, GenderID: 'M', PersonID: 'A1' },
  { AccusedMasterID: 3012, CaseMasterID: 7,  AccusedName: 'Neha Chawla',            AgeYear: 35, GenderID: 'F', PersonID: 'A2' },
  // Case 8
  { AccusedMasterID: 3013, CaseMasterID: 8,  AccusedName: 'Lokesh Gowda',           AgeYear: 32, GenderID: 'M', PersonID: 'A1' },
  // Case 9
  { AccusedMasterID: 3014, CaseMasterID: 9,  AccusedName: 'Imran Patel',            AgeYear: 27, GenderID: 'M', PersonID: 'A1' },
  { AccusedMasterID: 3015, CaseMasterID: 9,  AccusedName: 'Raju Kamble',            AgeYear: 23, GenderID: 'M', PersonID: 'A2' },
  // Case 10
  { AccusedMasterID: 3016, CaseMasterID: 10, AccusedName: 'Asif Merchant',          AgeYear: 31, GenderID: 'M', PersonID: 'A1' },
  // Case 11
  { AccusedMasterID: 3017, CaseMasterID: 11, AccusedName: 'Prakash Teli',           AgeYear: 36, GenderID: 'M', PersonID: 'A1' },
  { AccusedMasterID: 3018, CaseMasterID: 11, AccusedName: 'Chandru M.',             AgeYear: 24, GenderID: 'M', PersonID: 'A2' },
  // Case 13 (linked to case 1)
  { AccusedMasterID: 3019, CaseMasterID: 13, AccusedName: 'Ramesh Gowda',          AgeYear: 38, GenderID: 'M', PersonID: 'A1' },
  { AccusedMasterID: 3020, CaseMasterID: 13, AccusedName: 'Venkatesh Murali',       AgeYear: 44, GenderID: 'M', PersonID: 'A2' },
  // Case 15
  { AccusedMasterID: 3021, CaseMasterID: 15, AccusedName: 'Rohit D.',               AgeYear: 26, GenderID: 'M', PersonID: 'A1' },
  // Case 16
  { AccusedMasterID: 3022, CaseMasterID: 16, AccusedName: 'Srinivasa G.',           AgeYear: 45, GenderID: 'M', PersonID: 'A1' },
  { AccusedMasterID: 3023, CaseMasterID: 16, AccusedName: 'Manjappa G.',            AgeYear: 38, GenderID: 'M', PersonID: 'A2' },
  // Case 17
  { AccusedMasterID: 3024, CaseMasterID: 17, AccusedName: 'Tanveer Shaikh',         AgeYear: 29, GenderID: 'M', PersonID: 'A1' },
  { AccusedMasterID: 3025, CaseMasterID: 17, AccusedName: 'Pradeep R.',             AgeYear: 33, GenderID: 'M', PersonID: 'A2' },
  // Case 18
  { AccusedMasterID: 3026, CaseMasterID: 18, AccusedName: 'Sunil Khatri',           AgeYear: 37, GenderID: 'M', PersonID: 'A1' },
  // Case 19
  { AccusedMasterID: 3027, CaseMasterID: 19, AccusedName: 'Thomas Vaz',             AgeYear: 40, GenderID: 'M', PersonID: 'A1' },
  { AccusedMasterID: 3028, CaseMasterID: 19, AccusedName: 'Ramu Poojary',           AgeYear: 33, GenderID: 'M', PersonID: 'A2' },
  // Case 20
  { AccusedMasterID: 3029, CaseMasterID: 20, AccusedName: 'Gaurav Mehta',           AgeYear: 32, GenderID: 'M', PersonID: 'A1' },
  // Case 22
  { AccusedMasterID: 3030, CaseMasterID: 22, AccusedName: 'Manoj S.',               AgeYear: 23, GenderID: 'M', PersonID: 'A1' },
  { AccusedMasterID: 3031, CaseMasterID: 22, AccusedName: 'Deepak R.',              AgeYear: 25, GenderID: 'M', PersonID: 'A2' }
];

// ─── ACT-SECTION ASSOCIATIONS ─────────────────────────────────────────────────
export const MOCK_ACT_SECTIONS: ActSectionAssociation[] = [
  // Case 1 – Cyber extortion
  { CaseMasterID: 1,  ActID: 'IPC',    SectionID: '420',    ActOrderID: 1, SectionOrderID: 1 },
  { CaseMasterID: 1,  ActID: 'IT_ACT', SectionID: '66_D',   ActOrderID: 2, SectionOrderID: 1 },
  { CaseMasterID: 1,  ActID: 'IPC',    SectionID: '120B',   ActOrderID: 1, SectionOrderID: 2 },
  // Case 2 – Robbery/assault
  { CaseMasterID: 2,  ActID: 'IPC',    SectionID: '307',    ActOrderID: 1, SectionOrderID: 1 },
  { CaseMasterID: 2,  ActID: 'IPC',    SectionID: '395',    ActOrderID: 1, SectionOrderID: 2 },
  // Case 3 – UDR
  { CaseMasterID: 3,  ActID: 'CRPC',   SectionID: '174',    ActOrderID: 1, SectionOrderID: 1 },
  // Case 4 – NDPS
  { CaseMasterID: 4,  ActID: 'NDPS',   SectionID: '20_b',   ActOrderID: 1, SectionOrderID: 1 },
  { CaseMasterID: 4,  ActID: 'NDPS',   SectionID: '29',     ActOrderID: 1, SectionOrderID: 2 },
  // Case 5 – Murder
  { CaseMasterID: 5,  ActID: 'IPC',    SectionID: '302',    ActOrderID: 1, SectionOrderID: 1 },
  { CaseMasterID: 5,  ActID: 'IPC',    SectionID: '353',    ActOrderID: 1, SectionOrderID: 2 },
  // Case 6 – Ransomware PAR
  { CaseMasterID: 6,  ActID: 'IT_ACT', SectionID: '66_F',   ActOrderID: 1, SectionOrderID: 1 },
  { CaseMasterID: 6,  ActID: 'IPC',    SectionID: '384',    ActOrderID: 2, SectionOrderID: 1 },
  // Case 7 – Visa fraud
  { CaseMasterID: 7,  ActID: 'IPC',    SectionID: '420',    ActOrderID: 1, SectionOrderID: 1 },
  { CaseMasterID: 7,  ActID: 'IPC',    SectionID: '468',    ActOrderID: 1, SectionOrderID: 2 },
  // Case 8 – Gold fraud
  { CaseMasterID: 8,  ActID: 'IPC',    SectionID: '420',    ActOrderID: 1, SectionOrderID: 1 },
  // Case 9 – Attempt murder
  { CaseMasterID: 9,  ActID: 'IPC',    SectionID: '307',    ActOrderID: 1, SectionOrderID: 1 },
  { CaseMasterID: 9,  ActID: 'BNS',    SectionID: '61_2',   ActOrderID: 2, SectionOrderID: 1 },
  // Case 10 – Phishing
  { CaseMasterID: 10, ActID: 'IT_ACT', SectionID: '66_D',   ActOrderID: 1, SectionOrderID: 1 },
  { CaseMasterID: 10, ActID: 'IT_ACT', SectionID: '66_C',   ActOrderID: 1, SectionOrderID: 2 },
  // Case 11 – Robbery with arms
  { CaseMasterID: 11, ActID: 'IPC',    SectionID: '395',    ActOrderID: 1, SectionOrderID: 1 },
  { CaseMasterID: 11, ActID: 'ARMS',   SectionID: '25_1B',  ActOrderID: 2, SectionOrderID: 1 },
  // Case 12 – UDR drowning
  { CaseMasterID: 12, ActID: 'CRPC',   SectionID: '174',    ActOrderID: 1, SectionOrderID: 1 },
  // Case 13 – Cyber extortion wave 2
  { CaseMasterID: 13, ActID: 'IPC',    SectionID: '420',    ActOrderID: 1, SectionOrderID: 1 },
  { CaseMasterID: 13, ActID: 'IT_ACT', SectionID: '66_D',   ActOrderID: 2, SectionOrderID: 1 },
  // Case 14 – Theft PAR
  { CaseMasterID: 14, ActID: 'IPC',    SectionID: '379',    ActOrderID: 1, SectionOrderID: 1 },
  // Case 15 – Rape/SA
  { CaseMasterID: 15, ActID: 'IPC',    SectionID: '376',    ActOrderID: 1, SectionOrderID: 1 },
  // Case 16 – Grievous hurt
  { CaseMasterID: 16, ActID: 'BNS',    SectionID: '103',    ActOrderID: 1, SectionOrderID: 1 },
  { CaseMasterID: 16, ActID: 'IPC',    SectionID: '307',    ActOrderID: 1, SectionOrderID: 2 },
  // Case 17 – SIM-swap fraud
  { CaseMasterID: 17, ActID: 'IT_ACT', SectionID: '66_C',   ActOrderID: 1, SectionOrderID: 1 },
  { CaseMasterID: 17, ActID: 'IT_ACT', SectionID: '66_D',   ActOrderID: 1, SectionOrderID: 2 },
  { CaseMasterID: 17, ActID: 'IPC',    SectionID: '420',    ActOrderID: 2, SectionOrderID: 1 },
  // Case 18 – Arms Zero FIR
  { CaseMasterID: 18, ActID: 'ARMS',   SectionID: '25_1B',  ActOrderID: 1, SectionOrderID: 1 },
  // Case 19 – Wildlife
  { CaseMasterID: 19, ActID: 'WILD_LIFE', SectionID: '51', ActOrderID: 1, SectionOrderID: 1 },
  // Case 20 – Investment fraud
  { CaseMasterID: 20, ActID: 'IPC',    SectionID: '420',    ActOrderID: 1, SectionOrderID: 1 },
  { CaseMasterID: 20, ActID: 'IT_ACT', SectionID: '66_D',   ActOrderID: 2, SectionOrderID: 1 },
  // Case 21 – UDR
  { CaseMasterID: 21, ActID: 'CRPC',   SectionID: '174',    ActOrderID: 1, SectionOrderID: 1 },
  // Case 22 – Murder chain-snatching
  { CaseMasterID: 22, ActID: 'IPC',    SectionID: '302',    ActOrderID: 1, SectionOrderID: 1 },
  { CaseMasterID: 22, ActID: 'IPC',    SectionID: '397',    ActOrderID: 1, SectionOrderID: 2 }
];

// ─── ARREST/SURRENDER RECORDS ────────────────────────────────────────────────
export const MOCK_ARREST_SURRENDERS: ArrestSurrender[] = [
  { ArrestSurrenderID: 4001, CaseMasterID: 1,  ArrestSurrenderTypeID: 1, ArrestSurrenderDate: '2026-05-14', ArrestSurrenderStateId: 10, ArrestSurrenderDistrictId: 4401, PoliceStationID: 3001, IOID: 503, CourtID: 801, AccusedMasterID: 3001, IsAccused: true,  IsComplainantAccused: false },
  { ArrestSurrenderID: 4002, CaseMasterID: 4,  ArrestSurrenderTypeID: 1, ArrestSurrenderDate: '2026-06-21', ArrestSurrenderStateId: 10, ArrestSurrenderDistrictId: 4401, PoliceStationID: 3011, IOID: 506, CourtID: 804, AccusedMasterID: 3005, IsAccused: true,  IsComplainantAccused: false },
  { ArrestSurrenderID: 4003, CaseMasterID: 4,  ArrestSurrenderTypeID: 1, ArrestSurrenderDate: '2026-06-22', ArrestSurrenderStateId: 10, ArrestSurrenderDistrictId: 4401, PoliceStationID: 3011, IOID: 506, CourtID: 804, AccusedMasterID: 3006, IsAccused: true,  IsComplainantAccused: false },
  { ArrestSurrenderID: 4004, CaseMasterID: 7,  ArrestSurrenderTypeID: 1, ArrestSurrenderDate: '2026-07-05', ArrestSurrenderStateId: 10, ArrestSurrenderDistrictId: 4401, PoliceStationID: 3009, IOID: 508, CourtID: 801, AccusedMasterID: 3011, IsAccused: true,  IsComplainantAccused: false },
  { ArrestSurrenderID: 4005, CaseMasterID: 9,  ArrestSurrenderTypeID: 1, ArrestSurrenderDate: '2026-07-09', ArrestSurrenderStateId: 10, ArrestSurrenderDistrictId: 4404, PoliceStationID: 3004, IOID: 510, CourtID: 803, AccusedMasterID: 3014, IsAccused: true,  IsComplainantAccused: false },
  { ArrestSurrenderID: 4006, CaseMasterID: 9,  ArrestSurrenderTypeID: 1, ArrestSurrenderDate: '2026-07-09', ArrestSurrenderStateId: 10, ArrestSurrenderDistrictId: 4404, PoliceStationID: 3004, IOID: 510, CourtID: 803, AccusedMasterID: 3015, IsAccused: true,  IsComplainantAccused: false },
  { ArrestSurrenderID: 4007, CaseMasterID: 11, ArrestSurrenderTypeID: 1, ArrestSurrenderDate: '2026-07-12', ArrestSurrenderStateId: 10, ArrestSurrenderDistrictId: 4406, PoliceStationID: 3006, IOID: 512, CourtID: 806, AccusedMasterID: 3017, IsAccused: true,  IsComplainantAccused: false },
  { ArrestSurrenderID: 4008, CaseMasterID: 11, ArrestSurrenderTypeID: 1, ArrestSurrenderDate: '2026-07-12', ArrestSurrenderStateId: 10, ArrestSurrenderDistrictId: 4406, PoliceStationID: 3006, IOID: 512, CourtID: 806, AccusedMasterID: 3018, IsAccused: true,  IsComplainantAccused: false },
  { ArrestSurrenderID: 4009, CaseMasterID: 16, ArrestSurrenderTypeID: 1, ArrestSurrenderDate: '2026-07-16', ArrestSurrenderStateId: 10, ArrestSurrenderDistrictId: 4403, PoliceStationID: 3010, IOID: 505, CourtID: 802, AccusedMasterID: 3022, IsAccused: true,  IsComplainantAccused: false },
  { ArrestSurrenderID: 4010, CaseMasterID: 18, ArrestSurrenderTypeID: 1, ArrestSurrenderDate: '2026-07-15', ArrestSurrenderStateId: 10, ArrestSurrenderDistrictId: 4401, PoliceStationID: 3002, IOID: 504, CourtID: 801, AccusedMasterID: 3026, IsAccused: true,  IsComplainantAccused: false },
  { ArrestSurrenderID: 4011, CaseMasterID: 19, ArrestSurrenderTypeID: 1, ArrestSurrenderDate: '2026-07-16', ArrestSurrenderStateId: 10, ArrestSurrenderDistrictId: 4405, PoliceStationID: 3005, IOID: 511, CourtID: 805, AccusedMasterID: 3027, IsAccused: true,  IsComplainantAccused: false },
  { ArrestSurrenderID: 4012, CaseMasterID: 19, ArrestSurrenderTypeID: 1, ArrestSurrenderDate: '2026-07-16', ArrestSurrenderStateId: 10, ArrestSurrenderDistrictId: 4405, PoliceStationID: 3005, IOID: 511, CourtID: 805, AccusedMasterID: 3028, IsAccused: true,  IsComplainantAccused: false },
  // Voluntary surrender
  { ArrestSurrenderID: 4013, CaseMasterID: 8,  ArrestSurrenderTypeID: 2, ArrestSurrenderDate: '2026-07-08', ArrestSurrenderStateId: 10, ArrestSurrenderDistrictId: 4403, PoliceStationID: 3003, IOID: 509, CourtID: 802, AccusedMasterID: 3013, IsAccused: true,  IsComplainantAccused: false }
];

// ─── CHARGESHEET DETAILS — realistic mix of A, B, C types ─────────────────────
export const MOCK_CHARGESHEETS: ChargesheetDetails[] = [
  { CSID: 5001, CaseMasterID: 4,  csdate: '2026-07-05 16:30:00', cstype: 'A', PolicePersonID: 506 },  // Chargesheet filed
  { CSID: 5002, CaseMasterID: 7,  csdate: '2026-07-18 12:00:00', cstype: 'A', PolicePersonID: 508 },  // Chargesheet filed
  { CSID: 5003, CaseMasterID: 9,  csdate: '2026-08-10 11:00:00', cstype: 'A', PolicePersonID: 510 },  // Chargesheet filed
  { CSID: 5004, CaseMasterID: 11, csdate: '2026-08-15 14:00:00', cstype: 'A', PolicePersonID: 512 },  // Chargesheet filed
  { CSID: 5005, CaseMasterID: 16, csdate: '2026-09-01 10:00:00', cstype: 'A', PolicePersonID: 505 },  // Chargesheet filed
  { CSID: 5006, CaseMasterID: 18, csdate: '2026-08-01 09:30:00', cstype: 'A', PolicePersonID: 504 },  // Chargesheet filed
  { CSID: 5007, CaseMasterID: 3,  csdate: '2026-07-20 15:00:00', cstype: 'B', PolicePersonID: 505 },  // False Case — no evidence
  { CSID: 5008, CaseMasterID: 8,  csdate: '2026-08-25 12:30:00', cstype: 'C', PolicePersonID: 509 },  // Undetected — accused not traced
  { CSID: 5009, CaseMasterID: 19, csdate: '2026-08-20 10:00:00', cstype: 'A', PolicePersonID: 511 },  // Chargesheet filed
  { CSID: 5010, CaseMasterID: 12, csdate: '2026-08-01 09:00:00', cstype: 'B', PolicePersonID: 516 }   // UDR closed as natural death
];

// ─── AUDIT LOGS — reference real KGIDs, ranks, designations ──────────────────
export const MOCK_AUDIT_LOGS: AuditLog[] = [
  { timestamp: '2026-07-17 22:12:15', user: 'SP K. Murthy [KGID-BLR-220491]',       role: 'SP',          queryType: 'Dossier Access — CaseMaster 1',          recordsTouched: 4,   status: 'SUCCESS' },
  { timestamp: '2026-07-17 21:45:00', user: 'DGP Alok Mohan [KGID-BLR-881204]',     role: 'DGP',         queryType: 'State-wide Hotspot Map — all 22 records',  recordsTouched: 22,  status: 'SUCCESS' },
  { timestamp: '2026-07-17 21:02:40', user: 'Insp. Praveen Kumar [KGID-BLR-901121]',role: 'Investigator', queryType: 'Entity Linkage Query CrimeNo 1440130012026', recordsTouched: 7,  status: 'SUCCESS' },
  { timestamp: '2026-07-17 20:30:11', user: 'SI Sandesh R. [KGID-BLR-344012]',      role: 'Investigator', queryType: 'CDR VoIP Trace Read — Case 2',             recordsTouched: 48,  status: 'WARNING' },
  { timestamp: '2026-07-17 19:15:33', user: 'SI Shivakumar S. [KGID-SMG-441209]',   role: 'Investigator', queryType: 'Restricted Intelligence File Decryption',   recordsTouched: 0,   status: 'DENIED'  },
  { timestamp: '2026-07-17 18:40:02', user: 'SI Harish Gowda [KGID-MYS-120114]',    role: 'Investigator', queryType: 'District Heatmap Aggregation — Mysuru',     recordsTouched: 125, status: 'SUCCESS' },
  { timestamp: '2026-07-17 17:10:55', user: 'DSP Priya Nair [KGID-BLR-660421]',     role: 'Analyst',      queryType: 'Chargesheet Status Audit — all',            recordsTouched: 10,  status: 'SUCCESS' },
  { timestamp: '2026-07-17 16:05:22', user: 'Insp. Raghavendra Rao [KGID-BLG-554109]', role: 'SHO',      queryType: 'FIR Summary Export — Belagavi District',    recordsTouched: 3,   status: 'SUCCESS' },
  { timestamp: '2026-07-17 14:32:09', user: 'SI Anjali Shenoy [KGID-BLR-091122]',   role: 'Investigator', queryType: 'ANPR Plate Query — KA-01-MJ-9812',          recordsTouched: 2,   status: 'SUCCESS' },
  { timestamp: '2026-07-17 13:00:00', user: 'SI Deepak Kamath [KGID-UDP-330812]',    role: 'Investigator', queryType: 'Victim Record Access — Case 12 (UDR)',      recordsTouched: 1,   status: 'WARNING' }
];

// ─── CDR RECORDS ──────────────────────────────────────────────────────────────
export const MOCK_CDR_RECORDS: CDRRecord[] = [
  { id: 'cdr-1',  caller: '+91-98450-11290', receiver: '+91-88612-90112', timestamp: '2026-07-16 11:24', duration: 120, cellTowerId: 'TWR-KOR-S4',  isSuspicious: true  },
  { id: 'cdr-2',  caller: '+91-98450-11290', receiver: '+91-99001-44332', timestamp: '2026-07-16 12:02', duration: 14,  cellTowerId: 'TWR-KOR-S4',  isSuspicious: true  },
  { id: 'cdr-3',  caller: '+91-88612-90112', receiver: '+91-97401-22998', timestamp: '2026-07-16 14:15', duration: 450, cellTowerId: 'TWR-IND-G1',  isSuspicious: false },
  { id: 'cdr-4',  caller: '+91-99801-44321', receiver: '+91-98450-11290', timestamp: '2026-07-16 15:30', duration: 2,   cellTowerId: 'TWR-KOR-S4',  isSuspicious: true  },
  { id: 'cdr-5',  caller: '+91-97220-33410', receiver: '+91-88612-90112', timestamp: '2026-07-15 09:10', duration: 88,  cellTowerId: 'TWR-WFD-E2',  isSuspicious: true  },
  { id: 'cdr-6',  caller: '+91-94480-11221', receiver: '+91-97401-22998', timestamp: '2026-07-14 22:55', duration: 310, cellTowerId: 'TWR-MNG-P1',  isSuspicious: false },
  { id: 'cdr-7',  caller: '+91-91411-22901', receiver: '+91-99801-44321', timestamp: '2026-07-13 08:30', duration: 55,  cellTowerId: 'TWR-MYS-D3',  isSuspicious: false }
];

// ─── VEHICLE ALERTS ───────────────────────────────────────────────────────────
export const MOCK_VEHICLE_ALERTS: VehicleAlert[] = [
  { plateNumber: 'KA-01-MJ-9812', ownerName: 'Ramesh Gowda',  timestamp: '2026-07-16 14:10:22', cameraLocation: 'Sony World Junction Koramangala',  status: 'flagged'  },
  { plateNumber: 'KA-04-NB-1102', ownerName: 'Karthik Naik',  timestamp: '2026-07-16 15:45:11', cameraLocation: '100ft Road Indiranagar',            status: 'flagged'  },
  { plateNumber: 'KA-09-EQ-1234', ownerName: 'Mahesh Kumar',  timestamp: '2026-07-16 16:12:05', cameraLocation: 'Chamundi Hill Gate, Mysuru',        status: 'cleared'  },
  { plateNumber: 'KA-01-EK-2244', ownerName: 'Unregistered',  timestamp: '2026-07-17 00:35:44', cameraLocation: 'Indiranagar Metro Exit Cam 2',      status: 'flagged'  },
  { plateNumber: 'KA-02-AX-4499', ownerName: 'Suresh Babu',   timestamp: '2026-07-14 10:08:00', cameraLocation: 'Ramanagara NH48 Checkpoint',        status: 'flagged'  },
  { plateNumber: 'KA-51-MM-8801', ownerName: 'Shekhar Reddy', timestamp: '2026-06-21 18:40:00', cameraLocation: 'Kempegowda Bus Station Platform 4', status: 'cleared'  }
];

// ─── DISTRICTS export alias for screens that use it ──────────────────────────
export const DISTRICTS = MOCK_DISTRICTS.map(d => d.DistrictName);

// ─── JOINED CASE INTERFACE (denormalised view consumed by all screens) ────────
export interface JoinedKSPCase {
  caseMasterID: string;           // "C-001" display ID
  crimeNo: string;                // official composite CrimeNo e.g. "1440130012026​00001"
  caseCategory: string;           // FIR / UDR / Zero FIR / PAR
  crimeRegisteredDate: string;
  policeStation: string;
  district: string;
  gravityOffence: string;         // Heinous / Non-Heinous
  caseStatus: string;             // Under Investigation / Charge Sheeted / Closed
  caseStatusID: number;
  latitude: number;
  longitude: number;
  briefFacts: string;
  actSection: string;             // human-readable "IPC Sec 302, IPC Sec 397"
  crimeMajorHead: string;         // e.g. "Crimes Against Body"
  crimeMinorHead: string;         // e.g. "Murder"
  accusedList: { personID: string; accusedName: string; ageYear: number; genderID: string }[];
  victimList: { victimName: string; ageYear: number; genderID: string; victimPolice: string }[];
  complainantList: { complainantName: string; ageYear: number; occupationName: string; genderID: number }[];  // NO religion/caste
  arrestList: { officerName: string; officerKGID: string; arrestDate: string; courtName: string }[];
  chargesheetInfo: { cstype: string; csdate: string; officerName: string } | null;
  linkedVehicles: string[];
  linkedPhones: string[];
  linkedAccounts: string[];
  cctvMetadata: { cameraID: string; location: string }[];
  diaryEntries: { timestamp: string; enteredBy: string; narrative: string }[];
  incidentFromDate: string;
  incidentToDate: string;
  infoReceivedPSDate: string;
}

// ─── STATIC EVIDENCE LINKAGE MAP (CCTV / phones / accounts / diary per case) ──
// Kept separate so getJoinedCases() stays pure and this is easy to extend
const CASE_EVIDENCE: Record<number, {
  vehicles: string[];
  phones: string[];
  accounts: string[];
  cctv: { cameraID: string; location: string }[];
  diary: { timestamp: string; enteredBy: string; narrative: string }[];
}> = {
  1: {
    vehicles: ['KA-01-MJ-9812', 'KA-03-HA-4412'],
    phones:   ['+91-98450-11290', '+91-88612-90112'],
    accounts: ['SBI-908122-3', 'HDFC-440122-9'],
    cctv: [
      { cameraID: 'CAM-KOR-01', location: 'Sony World Junction Koramangala' },
      { cameraID: 'CAM-KOR-02', location: 'Wipro Park Crossing' }
    ],
    diary: [
      { timestamp: '2026-05-13 10:00', enteredBy: 'Insp. Praveen Kumar [KGID-BLR-901121]', narrative: 'FIR registered. SBI account SBI-908122-3 flagged for outbound wire transfer of Rs 45 lakh. Accused Ramesh Gowda identified via cell-tower data on TWR-KOR-S4.' },
      { timestamp: '2026-05-15 14:30', enteredBy: 'Insp. Praveen Kumar [KGID-BLR-901121]', narrative: 'Bank transaction logs confirm offshore routing through Swiss Safe-Haven entity. Co-accused Anand Kumar traced to Whitefield tech corridor.' }
    ]
  },
  2: {
    vehicles: ['KA-04-NB-1102'],
    phones:   ['+91-99801-44321', '+91-98845-88122'],
    accounts: ['ICICI-110291-5'],
    cctv: [
      { cameraID: 'CAM-IND-09', location: '100ft Road Indiranagar Junction' },
      { cameraID: 'CAM-IND-10', location: 'Metro Station Exit Gate 2' }
    ],
    diary: [
      { timestamp: '2026-06-02 09:15', enteredBy: 'SI Sandesh R. [KGID-BLR-344012]', narrative: 'ANPR triggered on KA-04-NB-1102 escaping toward Outer Ring Road at 01:12 hrs. Vehicle belongs to co-accused Suresh Patil.' },
      { timestamp: '2026-06-04 18:00', enteredBy: 'SI Sandesh R. [KGID-BLR-344012]', narrative: 'Accused Karthik Vicky spotted on CCTV CAM-IND-10 at 23:54 hrs the previous night. Local lookout notice issued.' }
    ]
  },
  3: {
    vehicles: ['KA-09-EQ-1234'], phones: ['+91-91411-22901'], accounts: [],
    cctv: [{ cameraID: 'CAM-CHH-04', location: 'Chamundi Hill Archway' }],
    diary: [
      { timestamp: '2026-06-16 08:00', enteredBy: 'Insp. Shivashankar S. [KGID-MYS-774512]', narrative: 'Autopsy confirms respiratory failure. No signs of struggle or foul play observed at scene. Inquest closed.' }
    ]
  },
  4: {
    vehicles: ['KA-51-MM-8801'],
    phones:   ['+91-97401-22998', '+91-94480-11221'],
    accounts: ['AXIS-991201-1', 'SBI-009821-2'],
    cctv: [
      { cameraID: 'CAM-KSRTC-01', location: 'Kempegowda Bus Station Platform 4' },
      { cameraID: 'CAM-MAJ-05', location: 'Sangam Theatre Junction' }
    ],
    diary: [
      { timestamp: '2026-06-21 23:45', enteredBy: 'Insp. Manjunath B. [KGID-BLR-221980]', narrative: 'Raid at Majestic terminal yielded 12 kg ganja + 800g methamphetamine from Shekhar Reddy (A1). Accused Zahir Ahmad (A2) and Lakshmi D. (A3) apprehended at depot exit.' },
      { timestamp: '2026-06-28 16:30', enteredBy: 'Insp. Manjunath B. [KGID-BLR-221980]', narrative: 'Chargesheet type A filed in NDPS Special Court. Lab reports from FSL Bengaluru attached as Exhibit C.' }
    ]
  },
  5: {
    vehicles: [], phones: ['+91-94480-11221'], accounts: [],
    cctv: [{ cameraID: 'CAM-SMG-03', location: 'Shivamogga Trade Fair Gate' }],
    diary: [
      { timestamp: '2026-06-26 08:00', enteredBy: 'SI Shivakumar S. [KGID-SMG-441209]', narrative: 'Head Constable Manjunath #882 admitted to District Hospital with multiple head injuries. Accused Manju Hegde (A1) absconding; lookout notice issued to all border checkpoints.' }
    ]
  },
  6: {
    vehicles: [], phones: [], accounts: [],
    cctv: [{ cameraID: 'CAM-KPTCL-01', location: 'KPTCL Central Grid Control Room' }],
    diary: [
      { timestamp: '2026-07-02 10:00', enteredBy: 'DGP Alok Mohan [KGID-BLR-881204]', narrative: 'SCADA log analysis confirms intrusion via phishing email sent to KPTCL junior engineer. Ransom demand of Rs 2 crore in USDT. Cyber Cell Bengaluru + CERT-In notified.' }
    ]
  },
  7: {
    vehicles: [], phones: ['+91-97220-33410'], accounts: ['HDFC-229011-7'],
    cctv: [{ cameraID: 'CAM-WFD-01', location: 'Whitefield Forum Value Mall CCTV' }],
    diary: [
      { timestamp: '2026-07-04 11:00', enteredBy: 'SI Anjali Shenoy [KGID-BLR-091122]', narrative: 'Accused Vikram Grover (A1) identified via KYC trail from fraudulent visa agency website registered at Whitefield co-working space. HDFC account HDFC-229011-7 frozen under CrPC Sec 102.' }
    ]
  },
  8: {
    vehicles: [], phones: ['+91-91411-22901'], accounts: [],
    cctv: [],
    diary: [
      { timestamp: '2026-07-06 09:00', enteredBy: 'SI Harish Gowda [KGID-MYS-120114]', narrative: 'Accused Lokesh Gowda surrendered voluntarily. Five pawnbrokers identified as receivers. Case chargesheet outcome: C (Undetected) as primary fence not traced.' }
    ]
  },
  9: {
    vehicles: ['KA-22-GH-3311'], phones: ['+91-98330-11209'], accounts: [],
    cctv: [{ cameraID: 'CAM-BLG-02', location: 'Belagavi NH4 Checkpoint Cam' }],
    diary: [
      { timestamp: '2026-07-09 08:00', enteredBy: 'Insp. Raghavendra Rao [KGID-BLG-554109]', narrative: 'Imran Patel (A1) and Raju Kamble (A2) arrested at scene. Medical examination of victims Ravi Naik and Subhash D. completed. Firearms sent to FSL for ballistics.' }
    ]
  },
  10: {
    vehicles: [], phones: ['+91-88612-90112', '+91-99001-44332'], accounts: ['SBI-330411-2', 'PNB-881122-6'],
    cctv: [{ cameraID: 'CAM-MNG-P2', location: 'Mangaluru Port Logistics Gate 2' }],
    diary: [
      { timestamp: '2026-07-11 09:15', enteredBy: 'SI Rajesh Patil [KGID-MNG-661298]', narrative: '22 burner SIMs seized from Asif Merchant (A1). CDR analysis links TWR-MNG-P1 sector to victim UPI transaction pattern. Rs 12 lakh traced across SBI-330411-2 and PNB-881122-6.' }
    ]
  },
  11: {
    vehicles: ['KA-29-KK-9901'], phones: ['+91-94480-11221'], accounts: [],
    cctv: [{ cameraID: 'CAM-HBL-04', location: 'Hubballi APMC Road CCTV' }],
    diary: [
      { timestamp: '2026-07-12 06:00', enteredBy: 'Insp. S. G. Kulkarni [KGID-HBL-110294]', narrative: 'Both accused Prakash Teli (A1) and Chandru M. (A2) arrested within 6 hours. Pistols identified as country-made; no registered serial. Chargesheet filed including Arms Act Sec 25.' }
    ]
  },
  13: {
    vehicles: ['KA-01-MJ-9812'], phones: ['+91-98450-11290'], accounts: ['SBI-908122-3', 'ICICI-771209-4'],
    cctv: [{ cameraID: 'CAM-KOR-03', location: 'Koramangala 5th Block Intersection' }],
    diary: [
      { timestamp: '2026-07-14 08:00', enteredBy: 'Insp. Praveen Kumar [KGID-BLR-901121]', narrative: 'Second extortion wave confirmed as continuation of CrimeNo 1440130012026​00001. Shell firm TechBridge Pvt Ltd registered 4 days before incident; directors match known aliases of accused Ramesh Gowda.' }
    ]
  },
  17: {
    vehicles: [], phones: ['+91-99801-44321', '+91-88612-90112'], accounts: ['AXIS-991201-1', 'HDFC-440122-9'],
    cctv: [],
    diary: [
      { timestamp: '2026-07-15 14:00', enteredBy: 'DGP Alok Mohan [KGID-BLR-881204]', narrative: 'SIM-swap confirmed via Airtel backend logs. 47 victims across Bengaluru, Mysuru, Hubli. Tanveer Shaikh (A1) identified from IMEI cluster. CBI coordination requested.' }
    ]
  },
  22: {
    vehicles: ['KA-01-EK-2244'], phones: ['+91-97220-33410'], accounts: [],
    cctv: [
      { cameraID: 'CAM-IND-11', location: 'Indiranagar Metro Exit Cam 2' },
      { cameraID: 'CAM-IND-12', location: '100ft Road & CMH Road Junction' }
    ],
    diary: [
      { timestamp: '2026-07-17 03:00', enteredBy: 'SI Sandesh R. [KGID-BLR-344012]', narrative: 'Victim Priya Shankar identified at Victoria Hospital. KA-01-EK-2244 flagged on ANPR at 00:35 hrs. Two suspects on motorcycle; partial face capture from CAM-IND-11.' }
    ]
  }
};

// ─── getJoinedCases() — single source of truth for all screen data ─────────────
export function getJoinedCases(): JoinedKSPCase[] {
  return MOCK_CASE_MASTERS.map(master => {
    const unit     = MOCK_UNITS.find(u => u.UnitID === master.PoliceStationID);
    const district = MOCK_DISTRICTS.find(d => d.DistrictID === (unit?.DistrictID ?? master.PoliceStationID));
    const cat      = MOCK_CASE_CATEGORIES.find(c => c.CaseCategoryID === master.CaseCategoryID);
    const grav     = MOCK_GRAVITY_OFFENCES.find(g => g.GravityOffenceID === master.GravityOffenceID);
    const status   = MOCK_CASE_STATUS_MASTERS.find(s => s.CaseStatusID === master.CaseStatusID);
    const majHead  = MOCK_CRIME_HEADS.find(h => h.CrimeHeadID === master.CrimeMajorHeadID);
    const minHead  = MOCK_CRIME_SUB_HEADS.find(h => h.CrimeSubHeadID === master.CrimeMinorHeadID);

    // Act-section string  e.g. "IPC Sec 302, IPC Sec 397"
    const actRows  = MOCK_ACT_SECTIONS.filter(a => a.CaseMasterID === master.CaseMasterID);
    const actSecStr = actRows.map(a => {
      const act = MOCK_ACTS.find(x => x.ActCode === a.ActID);
      return `${act?.ShortName ?? a.ActID} Sec ${a.SectionID.replace(/_/g, ' ')}`;
    }).join(', ') || 'IPC';

    // Accused list
    const accusedList = MOCK_ACCUSED
      .filter(a => a.CaseMasterID === master.CaseMasterID)
      .map(a => ({
        personID: a.PersonID,
        accusedName: a.AccusedName,
        ageYear: a.AgeYear,
        genderID: a.GenderID === 'M' ? 'Male' : a.GenderID === 'F' ? 'Female' : 'Other'
      }));

    // Victim list
    const victimList = MOCK_VICTIMS
      .filter(v => v.CaseMasterID === master.CaseMasterID)
      .map(v => ({
        victimName: v.VictimName,
        ageYear: v.AgeYear,
        genderID: v.GenderID === 'M' ? 'Male' : v.GenderID === 'F' ? 'Female' : 'Other',
        victimPolice: v.VictimPolice
      }));

    // Complainant list — NEVER expose ReligionID / CasteID
    const complainantList = MOCK_COMPLAINANTS
      .filter(c => c.CaseMasterID === master.CaseMasterID)
      .map(c => {
        const occ = MOCK_OCCUPATION_MASTERS.find(o => o.OccupationID === c.OccupationID);
        return {
          complainantName: c.ComplainantName,
          ageYear: c.AgeYear,
          occupationName: occ?.OccupationName ?? 'Unknown',
          genderID: c.GenderID
          // ReligionID and CasteID intentionally OMITTED
        };
      });

    // Arrest list
    const arrestList = MOCK_ARREST_SURRENDERS
      .filter(a => a.CaseMasterID === master.CaseMasterID)
      .map(a => {
        const officer = MOCK_EMPLOYEES.find(e => e.EmployeeID === a.IOID);
        const rank    = MOCK_RANKS.find(r => r.RankID === (officer?.RankID ?? 0));
        const court   = MOCK_COURTS.find(c => c.CourtID === a.CourtID);
        return {
          officerName: officer ? `${rank?.RankName ?? ''} ${officer.FirstName}` : 'Unknown Officer',
          officerKGID: officer?.KGID ?? '',
          arrestDate:  a.ArrestSurrenderDate,
          courtName:   court?.CourtName ?? 'Court'
        };
      });

    // Chargesheet
    const cs = MOCK_CHARGESHEETS.find(c => c.CaseMasterID === master.CaseMasterID);
    let chargesheetInfo = null;
    if (cs) {
      const csOfficer = MOCK_EMPLOYEES.find(e => e.EmployeeID === cs.PolicePersonID);
      const csRank    = MOCK_RANKS.find(r => r.RankID === (csOfficer?.RankID ?? 0));
      const label     = cs.cstype === 'A' ? 'Chargesheet Filed' : cs.cstype === 'B' ? 'False Case' : 'Undetected';
      chargesheetInfo = {
        cstype: label,
        csdate: cs.csdate,
        officerName: csOfficer ? `${csRank?.RankName ?? ''} ${csOfficer.FirstName}` : 'Unknown'
      };
    }

    // Evidence linkage
    const ev = CASE_EVIDENCE[master.CaseMasterID] ?? { vehicles: [], phones: [], accounts: [], cctv: [], diary: [] };

    const displayID = `C-${String(master.CaseMasterID).padStart(3, '0')}`;

    return {
      caseMasterID:      displayID,
      crimeNo:           master.CrimeNo,
      caseCategory:      cat?.LookupValue ?? 'FIR',
      crimeRegisteredDate: master.CrimeRegisteredDate,
      policeStation:     unit?.UnitName ?? 'KSP Station',
      district:          district?.DistrictName ?? 'Bengaluru City',
      gravityOffence:    grav?.LookupValue ?? 'Non-Heinous',
      caseStatus:        status?.CaseStatusName ?? 'Under Investigation',
      caseStatusID:      master.CaseStatusID,
      latitude:          master.latitude,
      longitude:         master.longitude,
      briefFacts:        master.BriefFacts,
      actSection:        actSecStr,
      crimeMajorHead:    majHead?.CrimeGroupName ?? '',
      crimeMinorHead:    minHead?.CrimeHeadName ?? '',
      accusedList,
      victimList,
      complainantList,
      arrestList,
      chargesheetInfo,
      linkedVehicles:    ev.vehicles,
      linkedPhones:      ev.phones,
      linkedAccounts:    ev.accounts,
      cctvMetadata:      ev.cctv,
      diaryEntries:      ev.diary,
      incidentFromDate:  master.IncidentFromDate,
      incidentToDate:    master.IncidentToDate,
      infoReceivedPSDate: master.InfoReceivedPSDate
    };
  });
}

// Main export consumed by every screen
export const MOCK_CASES: JoinedKSPCase[] = getJoinedCases();

// ─── NETWORK GRAPH HELPERS — nodes from Accused/Victim/Complainant/Employee ───
export function getInitialNodes(): any[] {
  const list: any[] = [];

  MOCK_ACCUSED.forEach(a => {
    const cm = MOCK_CASE_MASTERS.find(c => c.CaseMasterID === a.CaseMasterID);
    list.push({
      id: `accused_${a.AccusedMasterID}`,
      label: a.AccusedName,
      type: 'person',
      riskScore: cm?.GravityOffenceID === 1 ? 85 : 45,
      isHotlisted: cm?.GravityOffenceID === 1,
      details: {
        role:        `Accused (${a.PersonID})`,
        age:         `${a.AgeYear} yrs`,
        gender:      a.GenderID === 'M' ? 'Male' : a.GenderID === 'F' ? 'Female' : 'Other',
        crimeNo:     cm?.CrimeNo ?? '',
        caseBrief:   cm?.BriefFacts?.slice(0, 80) ?? ''
      }
    });
  });

  MOCK_VICTIMS.forEach(v => {
    const cm = MOCK_CASE_MASTERS.find(c => c.CaseMasterID === v.CaseMasterID);
    list.push({
      id: `victim_${v.VictimMasterID}`,
      label: v.VictimName,
      type: 'person',
      riskScore: v.VictimPolice === '1' ? 5 : 12,
      details: {
        role:    v.VictimPolice === '1' ? 'Victim (Police Officer)' : 'Victim',
        age:     `${v.AgeYear} yrs`,
        crimeNo: cm?.CrimeNo ?? ''
      }
    });
  });

  MOCK_COMPLAINANTS.forEach(c => {
    const cm  = MOCK_CASE_MASTERS.find(co => co.CaseMasterID === c.CaseMasterID);
    const occ = MOCK_OCCUPATION_MASTERS.find(o => o.OccupationID === c.OccupationID);
    list.push({
      id: `complainant_${c.ComplainantID}`,
      label: c.ComplainantName,
      type: 'person',
      riskScore: 15,
      details: {
        role:       'Complainant',
        age:        `${c.AgeYear} yrs`,
        occupation: occ?.OccupationName ?? 'Unknown',
        crimeNo:    cm?.CrimeNo ?? ''
      }
    });
  });

  MOCK_EMPLOYEES.forEach(e => {
    const rank = MOCK_RANKS.find(r => r.RankID === e.RankID);
    const des  = MOCK_DESIGNATIONS.find(d => d.DesignationID === e.DesignationID);
    list.push({
      id: `employee_${e.EmployeeID}`,
      label: `${rank?.RankName ?? 'Officer'} ${e.FirstName}`,
      type: 'officer',
      riskScore: 5,
      details: {
        role:        'KSP Officer',
        kgid:        e.KGID,
        designation: des?.DesignationName ?? 'IO',
        dob:         e.EmployeeDOB,
        joined:      e.AppointmentDate
      }
    });
  });

  return list;
}

export function getInitialLinks(): any[] {
  const list: any[] = [];

  // Group accused/victims/complainants by CaseMasterID
  const groups: Record<number, { accused: string[]; victims: string[]; complainants: string[] }> = {};
  MOCK_CASE_MASTERS.forEach(cm => {
    groups[cm.CaseMasterID] = { accused: [], victims: [], complainants: [] };
  });
  MOCK_ACCUSED.forEach(a => { groups[a.CaseMasterID]?.accused.push(`accused_${a.AccusedMasterID}`); });
  MOCK_VICTIMS.forEach(v => { groups[v.CaseMasterID]?.victims.push(`victim_${v.VictimMasterID}`); });
  MOCK_COMPLAINANTS.forEach(c => { groups[c.CaseMasterID]?.complainants.push(`complainant_${c.ComplainantID}`); });

  Object.entries(groups).forEach(([caseIdStr, g]) => {
    const caseId = Number(caseIdStr);
    const cm = MOCK_CASE_MASTERS.find(c => c.CaseMasterID === caseId);
    const crimeNo = cm?.CrimeNo ?? '';

    // Co-accused
    for (let i = 0; i < g.accused.length; i++) {
      for (let j = i + 1; j < g.accused.length; j++) {
        list.push({ source: g.accused[i], target: g.accused[j], relationship: `Co-accused (${crimeNo})`, confidence: 'high' });
      }
    }
    // Accused → Victim
    g.accused.forEach(acc => g.victims.forEach(vic => {
      list.push({ source: acc, target: vic, relationship: `Suspect-to-Victim (${crimeNo})`, confidence: 'high' });
    }));
    // Complainant → Accused
    g.complainants.forEach(comp => g.accused.forEach(acc => {
      list.push({ source: comp, target: acc, relationship: `Complainant filed against (${crimeNo})`, confidence: 'high' });
    }));
  });

  // Arrest → IO link
  MOCK_ARREST_SURRENDERS.forEach(a => {
    list.push({
      source: `accused_${a.AccusedMasterID}`,
      target: `employee_${a.IOID}`,
      relationship: `Arrested by (${a.ArrestSurrenderDate})`,
      confidence: 'high'
    });
  });

  // Registering officer → accused
  MOCK_CASE_MASTERS.forEach(cm => {
    MOCK_ACCUSED.filter(a => a.CaseMasterID === cm.CaseMasterID).forEach(a => {
      list.push({
        source: `accused_${a.AccusedMasterID}`,
        target: `employee_${cm.PolicePersonID}`,
        relationship: `Investigated by (${cm.CrimeNo})`,
        confidence: 'medium'
      });
    });
  });

  return list;
}
