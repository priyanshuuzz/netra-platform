const fs = require('fs');
const path = require('path');

// Import mock data (using require since this is a .js file)
const mockDataPath = path.join(__dirname, '../src/data/mockData.ts');
const mockDataContent = fs.readFileSync(mockDataPath, 'utf8');

// Helper to convert array of objects to CSV
function arrayToCSV(data, headers) {
  if (!data || data.length === 0) return '';
  
  const csvRows = [];
  
  // Add header row
  csvRows.push(headers.join(','));
  
  // Add data rows
  for (const row of data) {
    const values = headers.map(header => {
      const value = row[header];
      if (value === null || value === undefined) return '';
      if (typeof value === 'string' && (value.includes(',') || value.includes('"') || value.includes('\n'))) {
        return `"${value.replace(/"/g, '""')}"`;
      }
      return value;
    });
    csvRows.push(values.join(','));
  }
  
  return csvRows.join('\n');
}

// Parse the TypeScript file to extract MOCK_ arrays
// This is a simple extraction - for production, use proper TS parsing
function extractMockData(content, arrayName) {
  const regex = new RegExp(`export const ${arrayName}:\\s*\\w+\\[\\]\\s*=\\s*(\\[[\\s\\S]*?\\]);`, 'm');
  const match = content.match(regex);
  if (!match) {
    console.warn(`Could not find ${arrayName}`);
    return null;
  }
  
  try {
    // Evaluate the array (UNSAFE in production! Only for trusted local data)
    const arrayContent = match[1];
    return eval(arrayContent);
  } catch (error) {
    console.error(`Error parsing ${arrayName}:`, error.message);
    return null;
  }
}

// Define export mappings: CSV filename -> { mockArrayName, columns }
const exportMappings = {
  'State.csv': { 
    arrayName: 'MOCK_STATES',
    columns: ['StateID', 'StateName', 'NationalityID', 'Active']
  },
  'District.csv': { 
    arrayName: 'MOCK_DISTRICTS',
    columns: ['DistrictID', 'DistrictName', 'StateID', 'Active']
  },
  'UnitType.csv': { 
    arrayName: 'MOCK_UNIT_TYPES',
    columns: ['UnitTypeID', 'UnitTypeName', 'CityDistState', 'Hierarchy', 'Active']
  },
  'Unit.csv': { 
    arrayName: 'MOCK_UNITS',
    columns: ['UnitID', 'UnitName', 'TypeID', 'ParentUnit', 'StateID', 'DistrictID', 'Active']
  },
  'Rank.csv': { 
    arrayName: 'MOCK_RANKS',
    columns: ['RankID', 'RankName', 'Hierarchy', 'Active']
  },
  'Designation.csv': { 
    arrayName: 'MOCK_DESIGNATIONS',
    columns: ['DesignationID', 'DesignationName', 'SortOrder', 'Active']
  },
  'Employee.csv': { 
    arrayName: 'MOCK_EMPLOYEES',
    columns: ['EmployeeID', 'DistrictID', 'UnitID', 'RankID', 'DesignationID', 'KGID', 'FirstName', 'EmployeeDOB', 'GenderID', 'BloodGroupID', 'PhysicallyChallenged', 'AppointmentDate']
  },
  'Court.csv': { 
    arrayName: 'MOCK_COURTS',
    columns: ['CourtID', 'CourtName', 'DistrictID', 'StateID', 'Active']
  },
  'Act.csv': { 
    arrayName: 'MOCK_ACTS',
    columns: ['ActCode', 'ActDescription', 'ShortName', 'Active']
  },
  'Section.csv': { 
    arrayName: 'MOCK_SECTIONS',
    columns: ['ActCode', 'SectionCode', 'SectionDescription', 'Active']
  },
  'CrimeHead.csv': { 
    arrayName: 'MOCK_CRIME_HEADS',
    columns: ['CrimeHeadID', 'CrimeGroupName', 'Active']
  },
  'CrimeSubHead.csv': { 
    arrayName: 'MOCK_CRIME_SUB_HEADS',
    columns: ['CrimeSubHeadID', 'CrimeHeadID', 'CrimeHeadName', 'SeqID']
  },
  'CaseCategory.csv': { 
    arrayName: 'MOCK_CASE_CATEGORIES',
    columns: ['CaseCategoryID', 'LookupValue']
  },
  'GravityOffence.csv': { 
    arrayName: 'MOCK_GRAVITY_OFFENCES',
    columns: ['GravityOffenceID', 'LookupValue']
  },
  'CaseStatusMaster.csv': { 
    arrayName: 'MOCK_CASE_STATUS_MASTERS',
    columns: ['CaseStatusID', 'CaseStatusName']
  },
  'OccupationMaster.csv': { 
    arrayName: 'MOCK_OCCUPATION_MASTERS',
    columns: ['OccupationID', 'OccupationName']
  },
  'ReligionMaster.csv': { 
    arrayName: 'MOCK_RELIGION_MASTERS',
    columns: ['ReligionID', 'ReligionName']
  },
  'CasteMaster.csv': { 
    arrayName: 'MOCK_CASTE_MASTERS',
    columns: ['caste_master_id', 'caste_master_name']
  },
  'CaseMaster.csv': { 
    arrayName: 'MOCK_CASE_MASTERS',
    columns: ['CaseMasterID', 'CrimeNo', 'CaseNo', 'CrimeRegisteredDate', 'PolicePersonID', 'PoliceStationID', 'CaseCategoryID', 'GravityOffenceID', 'CrimeMajorHeadID', 'CrimeMinorHeadID', 'CaseStatusID', 'CourtID', 'IncidentFromDate', 'IncidentToDate', 'InfoReceivedPSDate', 'latitude', 'longitude', 'BriefFacts']
  }
};

// Export directory
const exportDir = path.join(__dirname, '../csv-exports');
if (!fs.existsSync(exportDir)) {
  fs.mkdirSync(exportDir, { recursive: true });
}

console.log('Starting CSV export...\n');

// Process each export
for (const [filename, config] of Object.entries(exportMappings)) {
  const data = extractMockData(mockDataContent, config.arrayName);
  
  if (data && data.length > 0) {
    const csv = arrayToCSV(data, config.columns);
    const filepath = path.join(exportDir, filename);
    fs.writeFileSync(filepath, csv, 'utf8');
    console.log(`✓ Exported ${filename} (${data.length} rows)`);
  } else {
    console.log(`✗ Skipped ${filename} (no data found)`);
  }
}

console.log(`\nExport complete! Files saved to: ${exportDir}`);
