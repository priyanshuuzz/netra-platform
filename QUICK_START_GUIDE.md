# NETRA Platform - Quick Start Guide
## Get Your Catalyst Architecture Running in 30 Minutes

---

## ⚡ Prerequisites Check

```bash
# 1. Check Node.js (required: v14+)
node --version

# 2. Check npm
npm --version

# 3. Install Catalyst CLI globally
npm install -g zcatalyst-cli

# 4. Verify Catalyst CLI
catalyst --version

# 5. Login to Catalyst
catalyst login
```

---

## 🚀 30-Minute Setup Path

### **Step 1: Initialize Catalyst Project** (5 minutes)

```bash
# If not already initialized
cd "c:\KSP DATATHON\netra-platform"

# Initialize Catalyst (if .catalystrc doesn't exist)
catalyst init

# Follow prompts:
# - Project Name: netra-ksp
# - Project Domain: netra-ksp
# - Select: Node.js
```

**Verify**:
```bash
# Check if .catalystrc exists
dir .catalystrc
```

---

### **Step 2: Create First 3 Critical Tables** (10 minutes)

#### **Manual Steps in Catalyst Console:**

1. **Open Catalyst Console**: https://console.catalyst.zoho.com
2. **Navigate to**: Data Store → Create Table
3. **Create these 3 tables** (in order):

**Table 1: State**
```
Table Name: State
Columns:
- StateID (Number, Primary Key)
- StateName (Varchar 100)
- NationalityID (Number)
- Active (Boolean)
```

**Table 2: District**
```
Table Name: District
Columns:
- DistrictID (Number, Primary Key)
- DistrictName (Varchar 100)
- StateID (Number)
- Active (Boolean)
```

**Table 3: CaseMaster**
```
Table Name: CaseMaster
Columns:
- CaseMasterID (Number, Primary Key)
- CrimeNo (Varchar 30)
- CaseNo (Varchar 20)
- CrimeRegisteredDate (Date)
- PolicePersonID (Number)
- PoliceStationID (Number)
- CaseCategoryID (Number)
- GravityOffenceID (Number)
- CrimeMajorHeadID (Number)
- CrimeMinorHeadID (Number)
- CaseStatusID (Number)
- latitude (Decimal)
- longitude (Decimal)
- BriefFacts (Text)
```

---

### **Step 3: Import Sample Data** (3 minutes)

```bash
# Import State data
catalyst ds:import csv-exports/State.csv --table State

# Import District data
catalyst ds:import csv-exports/District.csv --table District

# Import CaseMaster data
catalyst ds:import csv-exports/CaseMaster.csv --table CaseMaster
```

**Verify**:
```bash
# Check data was imported
catalyst ds:query "SELECT COUNT(*) FROM State"
catalyst ds:query "SELECT COUNT(*) FROM District"
catalyst ds:query "SELECT COUNT(*) FROM CaseMaster"
```

---

### **Step 4: Create Your First Catalyst Function** (7 minutes)

```bash
# Create retrieval_sql function
cd functions
catalyst functions:create retrieval_sql --type basic-io
```

**Edit**: `functions/retrieval_sql/index.js`

```javascript
'use strict';

const catalyst = require('zcatalyst-sdk-node');

module.exports = async (req, res) => {
  try {
    const app = catalyst.initialize(req);
    const datastore = app.datastore();
    
    const { caseId } = req.body;
    
    // Query CaseMaster table
    const caseMasterTable = datastore.table('CaseMaster');
    const caseData = await caseMasterTable.getRow(caseId);
    
    res.status(200).json({ 
      success: true, 
      data: caseData 
    });
    
  } catch (err) {
    console.error('Error:', err);
    res.status(500).json({ 
      success: false, 
      error: err.message 
    });
  }
};
```

**Test Locally**:
```bash
# Start local Catalyst server
catalyst local:start

# In another terminal, test the function
curl -X POST http://localhost:3000/server/retrieval_sql \
  -H "Content-Type: application/json" \
  -d "{\"caseId\": \"1\"}"
```

**Deploy**:
```bash
cd retrieval_sql
catalyst deploy
```

---

### **Step 5: Connect React Frontend to Catalyst** (5 minutes)

**Create**: `src/config/api.ts`

```typescript
// API configuration for Catalyst
export const API_CONFIG = {
  MODE: import.meta.env.VITE_API_MODE || 'local', // 'local' | 'catalyst'
  CATALYST_BASE_URL: 'https://netra-ksp-<YOUR_PROJECT_ID>.catalyst.zoho.com',
  LOCAL_BASE_URL: 'http://localhost:3000'
};

export function getApiUrl(endpoint: string): string {
  const baseUrl = API_CONFIG.MODE === 'catalyst' 
    ? API_CONFIG.CATALYST_BASE_URL 
    : API_CONFIG.LOCAL_BASE_URL;
    
  return `${baseUrl}${endpoint}`;
}

// Usage example:
// fetch(getApiUrl('/server/retrieval_sql'), { ... })
```

**Update**: `src/components/CaseDetailsScreen.tsx` (example)

```typescript
// Add this import
import { getApiUrl } from '../config/api';

// Replace hardcoded fetch calls
const response = await fetch(getApiUrl('/server/retrieval_sql'), {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ caseId: selectedCaseId })
});

const result = await response.json();
console.log('Case data from Catalyst:', result.data);
```

---

## 🎯 Quick Wins (What You Just Accomplished)

✅ Catalyst project initialized  
✅ First 3 database tables created  
✅ Sample data imported  
✅ First serverless function deployed  
✅ React frontend connected to Catalyst backend  

---

## 📋 Next Steps (Choose Your Path)

### **Path A: Complete Data Layer** (Recommended)
Continue creating remaining 26 tables and importing data.

**Follow**: `DATASTORE_SCHEMA_CHECKLIST.md`

### **Path B: Build More Functions**
Implement remaining functions for full architecture.

**Follow**: `CATALYST_FUNCTION_TEMPLATES.md`

### **Path C: Deploy to Production**
Deploy client and functions to live Catalyst environment.

**Follow**: `MIGRATION_ROADMAP.md` (Phase 4)

---

## 🔍 Testing Your Setup

### **Test 1: Data Store Access**
```bash
catalyst ds:query "SELECT * FROM CaseMaster LIMIT 5"
```

**Expected**: List of 5 cases

### **Test 2: Function Invocation**
```bash
# Via Catalyst CLI
catalyst function:invoke retrieval_sql --data '{"caseId": "1"}'
```

**Expected**: JSON response with case details

### **Test 3: Client-to-Function Connection**
```bash
# Start React dev server
npm run dev

# Open browser: http://localhost:3000
# Navigate to Case Details screen
# Verify data loads from Catalyst (not mock data)
```

---

## 🐛 Troubleshooting

### **Error**: "catalyst: command not found"
**Fix**:
```bash
npm install -g zcatalyst-cli
catalyst --version
```

### **Error**: "Table does not exist"
**Fix**: Create the table manually in Catalyst Console first.

### **Error**: "Authentication failed"
**Fix**:
```bash
catalyst logout
catalyst login
```

### **Error**: "CSV import failed"
**Fix**: Check CSV column names match table column names exactly (case-sensitive).

### **Error**: "CORS error in browser"
**Fix**: Add CORS configuration in function:
```javascript
res.setHeader('Access-Control-Allow-Origin', '*');
res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

if (req.method === 'OPTIONS') {
  return res.status(200).end();
}
```

---

## 📱 Mobile Testing (Bonus)

Access your deployed app on mobile:
```
https://netra-ksp-<project-id>.catalyst.zoho.com
```

---

## 🎓 Learning Resources

### **Catalyst Fundamentals**
- [Catalyst Quick Start](https://docs.catalyst.zoho.com/en/serverless/help/getting-started/)
- [Data Store Tutorial](https://docs.catalyst.zoho.com/en/serverless/help/data-store/)
- [Functions Tutorial](https://docs.catalyst.zoho.com/en/serverless/help/functions/)

### **NETRA-Specific Guides**
- `ARCHITECTURE_IMPLEMENTATION_GUIDE.md` - Full architecture explanation
- `CATALYST_FUNCTION_TEMPLATES.md` - Ready-to-use function code
- `MIGRATION_ROADMAP.md` - 4-week implementation plan
- `DATASTORE_SCHEMA_CHECKLIST.md` - All 29 table definitions

---

## 💡 Pro Tips

1. **Use Catalyst CLI autocomplete**:
   ```bash
   catalyst completion bash >> ~/.bashrc
   source ~/.bashrc
   ```

2. **Set up aliases** for common commands:
   ```bash
   alias cds="catalyst ds:query"
   alias cdep="catalyst deploy"
   alias clog="catalyst logs"
   ```

3. **Monitor function logs** in real-time:
   ```bash
   catalyst logs --function retrieval_sql --follow
   ```

4. **Use Catalyst Console** for visual debugging:
   - Data Store browser
   - Function execution logs
   - Real-time monitoring dashboard

---

## 🎉 Success Checklist

- [ ] Catalyst CLI installed and logged in
- [ ] Project initialized with .catalystrc
- [ ] At least 3 tables created (State, District, CaseMaster)
- [ ] Sample data imported successfully
- [ ] retrieval_sql function deployed and tested
- [ ] React app can fetch data from Catalyst function
- [ ] Can view data in Catalyst Console Data Store browser

**If all checked: You're ready to scale up! 🚀**

---

## 📞 Get Help

- **Catalyst Support**: https://catalyst.zoho.com/help
- **Community Forum**: https://help.zoho.com/portal/en/community/catalyst
- **Project Documentation**: See other MD files in this directory

---

**Time to completion**: ~30 minutes  
**Next milestone**: Complete all 29 tables (follow DATASTORE_SCHEMA_CHECKLIST.md)

---

**Pro Tip**: Open multiple terminals:
- Terminal 1: `npm run dev` (React dev server)
- Terminal 2: `catalyst local:start` (Catalyst local server)
- Terminal 3: Run CLI commands and tests

Happy building! 🎯
