# Catalyst Data Store Schema - KSP NETRA Platform

**IMPORTANT:** Create all tables with all columns first. Do not set up Foreign Key relationships or Search Index / PII-ePHI flags yet — that's a separate later pass.

**Order:** Create reference/lookup tables FIRST (States through CasteMaster below), then core case tables (CaseMaster through ChargesheetDetails).

---

## Table: State
**Console steps:** Data Store → Create a new Table → name exactly "State"

**Columns to add (Column Name | Data Type | Notes):**
- StateID | Number | Primary Key
- StateName | Var Char (100) |
- NationalityID | Number |
- Active | Boolean |

---

## Table: District
**Console steps:** Data Store → Create a new Table → name exactly "District"

**Columns to add (Column Name | Data Type | Notes):**
- DistrictID | Number | Primary Key
- DistrictName | Var Char (100) |
- StateID | Number | FK to State
- Active | Boolean |

---

## Table: UnitType
**Console steps:** Data Store → Create a new Table → name exactly "UnitType"

**Columns to add (Column Name | Data Type | Notes):**
- UnitTypeID | Number | Primary Key
- UnitTypeName | Var Char (100) |
- CityDistState | Var Char (50) |
- Hierarchy | Number |
- Active | Boolean |

---

## Table: Unit
**Console steps:** Data Store → Create a new Table → name exactly "Unit"

**Columns to add (Column Name | Data Type | Notes):**
- UnitID | Number | Primary Key
- UnitName | Var Char (150) |
- TypeID | Number | FK to UnitType
- ParentUnit | Number | Nullable, FK to Unit (self-reference)
- StateID | Number | FK to State
- DistrictID | Number | FK to District
- Active | Boolean |

---

## Table: Rank
**Console steps:** Data Store → Create a new Table → name exactly "Rank"

**Columns to add (Column Name | Data Type | Notes):**
- RankID | Number | Primary Key
- RankName | Var Char (100) |
- Hierarchy | Number |
- Active | Boolean |

---

## Table: Designation
**Console steps:** Data Store → Create a new Table → name exactly "Designation"

**Columns to add (Column Name | Data Type | Notes):**
- DesignationID | Number | Primary Key
- DesignationName | Var Char (150) |
- SortOrder | Number |
- Active | Boolean |

---

## Table: Employee
**Console steps:** Data Store → Create a new Table → name exactly "Employee"

**Columns to add (Column Name | Data Type | Notes):**
- EmployeeID | Number | Primary Key
- DistrictID | Number | FK to District
- UnitID | Number | FK to Unit
- RankID | Number | FK to Rank
- DesignationID | Number | FK to Designation
- KGID | Var Char (50) | Karnataka Government ID
- FirstName | Var Char (100) |
- EmployeeDOB | Date |
- GenderID | Number | 1=Male, 2=Female, 3=Other
- BloodGroupID | Number |
- PhysicallyChallenged | Boolean |
- AppointmentDate | Date |

---

## Table: Court
**Console steps:** Data Store → Create a new Table → name exactly "Court"

**Columns to add (Column Name | Data Type | Notes):**
- CourtID | Number | Primary Key
- CourtName | Var Char (200) |
- DistrictID | Number | FK to District
- StateID | Number | FK to State
- Active | Boolean |

---

## Table: Act
**Console steps:** Data Store → Create a new Table → name exactly "Act"

**Columns to add (Column Name | Data Type | Notes):**
- ActCode | Var Char (30) | Primary Key (e.g. "IPC", "NDPS")
- ActDescription | Var Char (200) |
- ShortName | Var Char (50) |
- Active | Boolean |

---

## Table: Section
**Console steps:** Data Store → Create a new Table → name exactly "Section"

**Columns to add (Column Name | Data Type | Notes):**
- ActCode | Var Char (30) | FK to Act
- SectionCode | Var Char (30) | e.g. "302", "307"
- SectionDescription | Var Char (300) |
- Active | Boolean |

---

## Table: CrimeHead
**Console steps:** Data Store → Create a new Table → name exactly "CrimeHead"

**Columns to add (Column Name | Data Type | Notes):**
- CrimeHeadID | Number | Primary Key
- CrimeGroupName | Var Char (150) |
- Active | Boolean |

---

## Table: CrimeSubHead
**Console steps:** Data Store → Create a new Table → name exactly "CrimeSubHead"

**Columns to add (Column Name | Data Type | Notes):**
- CrimeSubHeadID | Number | Primary Key
- CrimeHeadID | Number | FK to CrimeHead
- CrimeHeadName | Var Char (150) |
- SeqID | Number |

---

## Table: CrimeHeadActSection
**Console steps:** Data Store → Create a new Table → name exactly "CrimeHeadActSection"

**Columns to add (Column Name | Data Type | Notes):**
- CrimeHeadID | Number | FK to CrimeHead
- ActCode | Var Char (30) | FK to Act
- SectionCode | Var Char (30) | FK to Section

---

## Table: CaseCategory
**Console steps:** Data Store → Create a new Table → name exactly "CaseCategory"

**Columns to add (Column Name | Data Type | Notes):**
- CaseCategoryID | Number | Primary Key
- LookupValue | Var Char (50) | FIR, UDR, PAR, Zero FIR

---

## Table: GravityOffence
**Console steps:** Data Store → Create a new Table → name exactly "GravityOffence"

**Columns to add (Column Name | Data Type | Notes):**
- GravityOffenceID | Number | Primary Key
- LookupValue | Var Char (50) | Heinous, Non-Heinous

---

## Table: CaseStatusMaster
**Console steps:** Data Store → Create a new Table → name exactly "CaseStatusMaster"

**Columns to add (Column Name | Data Type | Notes):**
- CaseStatusID | Number | Primary Key
- CaseStatusName | Var Char (100) |

---

## Table: OccupationMaster
**Console steps:** Data Store → Create a new Table → name exactly "OccupationMaster"

**Columns to add (Column Name | Data Type | Notes):**
- OccupationID | Number | Primary Key
- OccupationName | Var Char (100) |

---

## Table: ReligionMaster
**Console steps:** Data Store → Create a new Table → name exactly "ReligionMaster"

**Columns to add (Column Name | Data Type | Notes):**
- ReligionID | Number | Primary Key
- ReligionName | Var Char (50) |

**⚠️ SENSITIVE DATA - Mark as PII in later pass**

---

## Table: CasteMaster
**Console steps:** Data Store → Create a new Table → name exactly "CasteMaster"

**Columns to add (Column Name | Data Type | Notes):**
- caste_master_id | Number | Primary Key
- caste_master_name | Var Char (50) |

**⚠️ SENSITIVE DATA - Mark as PII in later pass**

---

## Table: CaseMaster
**Console steps:** Data Store → Create a new Table → name exactly "CaseMaster"

**Columns to add (Column Name | Data Type | Notes):**
- CaseMasterID | Number | Primary Key
- CrimeNo | Var Char (30) | Composite identifier
- CaseNo | Var Char (20) |
- CrimeRegisteredDate | Date |
- PolicePersonID | Number | FK to Employee
- PoliceStationID | Number | FK to Unit
- CaseCategoryID | Number | FK to CaseCategory
- GravityOffenceID | Number | FK to GravityOffence
- CrimeMajorHeadID | Number | FK to CrimeHead
- CrimeMinorHeadID | Number | FK to CrimeSubHead
- CaseStatusID | Number | FK to CaseStatusMaster
- CourtID | Number | FK to Court
- IncidentFromDate | DateTime |
- IncidentToDate | DateTime |
- InfoReceivedPSDate | DateTime |
- latitude | Decimal |
- longitude | Decimal |
- BriefFacts | Text | Long description field

---

## Table: ComplainantDetails
**Console steps:** Data Store → Create a new Table → name exactly "ComplainantDetails"

**Columns to add (Column Name | Data Type | Notes):**
- ComplainantID | Number | Primary Key
- CaseMasterID | Number | FK to CaseMaster
- ComplainantName | Var Char (150) |
- AgeYear | Number |
- OccupationID | Number | FK to OccupationMaster
- ReligionID | Number | FK to ReligionMaster (SENSITIVE)
- CasteID | Number | FK to CasteMaster (SENSITIVE)
- GenderID | Number | 1=Male, 2=Female, 3=Other

---

## Table: Victim
**Console steps:** Data Store → Create a new Table → name exactly "Victim"

**Columns to add (Column Name | Data Type | Notes):**
- VictimMasterID | Number | Primary Key
- CaseMasterID | Number | FK to CaseMaster
- VictimName | Var Char (150) |
- AgeYear | Number |
- GenderID | Var Char (1) | M/F/T
- VictimPolice | Var Char (1) | "0" or "1" (string in mockData)

---

## Table: Accused
**Console steps:** Data Store → Create a new Table → name exactly "Accused"

**Columns to add (Column Name | Data Type | Notes):**
- AccusedMasterID | Number | Primary Key
- CaseMasterID | Number | FK to CaseMaster
- AccusedName | Var Char (150) |
- AgeYear | Number |
- GenderID | Var Char (1) | M/F/T
- PersonID | Var Char (10) | A1, A2, A3...

---

## Table: ArrestSurrender
**Console steps:** Data Store → Create a new Table → name exactly "ArrestSurrender"

**Columns to add (Column Name | Data Type | Notes):**
- ArrestSurrenderID | Number | Primary Key
- CaseMasterID | Number | FK to CaseMaster
- ArrestSurrenderTypeID | Number | Lookup value
- ArrestSurrenderDate | Date |
- ArrestSurrenderStateId | Number | FK to State
- ArrestSurrenderDistrictId | Number | FK to District
- PoliceStationID | Number | FK to Unit
- IOID | Number | FK to Employee (Investigating Officer)
- CourtID | Number | FK to Court
- AccusedMasterID | Number | FK to Accused
- IsAccused | Boolean |
- IsComplainantAccused | Boolean |

---

## Table: ActSectionAssociation
**Console steps:** Data Store → Create a new Table → name exactly "ActSectionAssociation"

**Columns to add (Column Name | Data Type | Notes):**
- CaseMasterID | Number | FK to CaseMaster
- ActID | Var Char (30) | FK to Act.ActCode
- SectionID | Var Char (30) | FK to Section.SectionCode
- ActOrderID | Number |
- SectionOrderID | Number |

---

## Table: ChargesheetDetails
**Console steps:** Data Store → Create a new Table → name exactly "ChargesheetDetails"

**Columns to add (Column Name | Data Type | Notes):**
- CSID | Number | Primary Key
- CaseMasterID | Number | FK to CaseMaster
- csdate | DateTime |
- cstype | Var Char (1) | A/B/C (A=Chargesheet, B=False Case, C=Undetected)
- PolicePersonID | Number | FK to Employee

---

## Table: AuditLog
**Console steps:** Data Store → Create a new Table → name exactly "AuditLog"

**Columns to add (Column Name | Data Type | Notes):**
- timestamp | DateTime |
- user | Var Char (100) |
- role | Var Char (50) |
- queryType | Var Char (100) |
- recordsTouched | Number |
- status | Var Char (20) | SUCCESS/WARNING/DENIED

---

## Table: CDRRecord
**Console steps:** Data Store → Create a new Table → name exactly "CDRRecord"

**Columns to add (Column Name | Data Type | Notes):**
- id | Var Char (50) | Primary Key
- caller | Var Char (20) |
- receiver | Var Char (20) |
- timestamp | DateTime |
- duration | Number | In seconds
- cellTowerId | Var Char (50) |
- isSuspicious | Boolean |

---

## Table: VehicleAlert
**Console steps:** Data Store → Create a new Table → name exactly "VehicleAlert"

**Columns to add (Column Name | Data Type | Notes):**
- plateNumber | Var Char (20) | Primary Key
- ownerName | Var Char (150) |
- timestamp | DateTime |
- cameraLocation | Var Char (200) |
- status | Var Char (20) | flagged/cleared

---

## Summary

**Total Tables:** 29
**Total Columns (approximate):** 180+

**Reference Tables (create first):** 20
**Core Case Tables:** 7
**Extension Tables:** 2


---

## Step 3 — Import data (after tables exist in console)

**Command syntax:**
```bash
catalyst ds:import <csv-file-path> --table <table-name>
```

**Example:**
```bash
catalyst ds:import csv-exports/State.csv --table State
catalyst ds:import csv-exports/District.csv --table District
catalyst ds:import csv-exports/Employee.csv --table Employee
```

**Import order (follow FK dependencies):**
1. State, UnitType, CaseCategory, GravityOffence, CaseStatusMaster, OccupationMaster, ReligionMaster, CasteMaster
2. District, Court, Rank, Designation, Act, CrimeHead
3. Unit, Section, CrimeSubHead
4. Employee, CrimeHeadActSection
5. CaseMaster
6. ComplainantDetails, Victim, Accused, ActSectionAssociation, ChargesheetDetails, ArrestSurrender
7. AuditLog, CDRRecord, VehicleAlert (if needed)

**Note:** Import will fail if you try to import before creating the table, or if Foreign Key constraints are enforced and parent records don't exist yet.
