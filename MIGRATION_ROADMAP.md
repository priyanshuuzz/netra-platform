# NETRA Platform Migration Roadmap
## From Express Server → Full Catalyst Architecture

---

## 🎯 Current vs Target Architecture

### **Current State (Development)**
```
React Client (Vite Dev)
         ↓
Express Server (server.ts)
         ↓
    Gemini API
         ↓
   Mock Data (constants)
```

### **Target State (Production on Catalyst)**
```
React Client (Catalyst Client Hosting)
         ↓
API Gateway (Catalyst Functions)
    ├── retrieval_sql → Data Store (29 tables)
    ├── retrieval_vector → QuickML KB
    ├── retrieval_graph → Data Store
    ├── entity_search → Multi-table queries
    ├── chat_service → Claude/Gemini + RAG
    ├── graph_intel → Network analysis
    ├── analytics_service → Crime forecasting
    ├── risk_scoring → ML models
    ├── financial_link → Transaction analysis
    └── audit_service → Audit logs
         ↓
Circuits (Workflow Orchestration)
         ↓
Data Layer
    ├── Data Store (SQL tables)
    ├── Cache (Hot data)
    ├── QuickML (Vector embeddings)
    └── File Store (Evidence files)
```

---

## 📋 Migration Phases

### **Phase 0: Prerequisites** ✅
- [x] Catalyst CLI installed
- [x] Project initialized
- [x] Schema defined (29 tables)
- [x] CSV export data ready

### **Phase 1: Data Layer Setup** (Priority: CRITICAL)

#### **Week 1 - Days 1-3: Create Data Store Tables**

**Task 1.1**: Create all 29 tables in Catalyst Console
```bash
# Manual steps in Catalyst Console:
# 1. Go to Data Store section
# 2. Create each table following DATASTORE_SCHEMA_CHECKLIST.md
# 3. DO NOT set Foreign Keys yet (just create tables with columns)
```

**Verification**:
```bash
catalyst datastore:list
# Should show all 29 tables
```

**Task 1.2**: Import CSV data
```bash
# Import reference tables first (in order)
catalyst ds:import csv-exports/State.csv --table State
catalyst ds:import csv-exports/District.csv --table District
catalyst ds:import csv-exports/UnitType.csv --table UnitType
catalyst ds:import csv-exports/Unit.csv --table Unit
catalyst ds:import csv-exports/Rank.csv --table Rank
catalyst ds:import csv-exports/Designation.csv --table Designation
catalyst ds:import csv-exports/Employee.csv --table Employee
catalyst ds:import csv-exports/Court.csv --table Court
catalyst ds:import csv-exports/Act.csv --table Act
catalyst ds:import csv-exports/Section.csv --table Section
catalyst ds:import csv-exports/CrimeHead.csv --table CrimeHead
catalyst ds:import csv-exports/CrimeSubHead.csv --table CrimeSubHead
catalyst ds:import csv-exports/CaseCategory.csv --table CaseCategory
catalyst ds:import csv-exports/GravityOffence.csv --table GravityOffence
catalyst ds:import csv-exports/CaseStatusMaster.csv --table CaseStatusMaster
catalyst ds:import csv-exports/OccupationMaster.csv --table OccupationMaster
catalyst ds:import csv-exports/ReligionMaster.csv --table ReligionMaster
catalyst ds:import csv-exports/CasteMaster.csv --table CasteMaster

# Import core case tables
catalyst ds:import csv-exports/CaseMaster.csv --table CaseMaster
catalyst ds:import csv-exports/ComplainantDetails.csv --table ComplainantDetails
catalyst ds:import csv-exports/Victim.csv --table Victim
catalyst ds:import csv-exports/Accused.csv --table Accused
catalyst ds:import csv-exports/ArrestSurrender.csv --table ArrestSurrender
catalyst ds:import csv-exports/ChargesheetDetails.csv --table ChargesheetDetails
```

**Task 1.3**: Create extension tables for network intelligence
```bash
# Create these tables manually in Console (not in CSV exports yet):
# - Vehicle (id, plateNumber, ownerName, caseId, make, model)
# - Phone (id, number, ownerId, caseId, provider, isBurner)
# - BankAccount (id, accountNumber, ownerName, caseId, bank, balance)
# - Transaction (id, sourceAccountId, targetAccountId, amount, date, riskLevel)
# - DigitalEvidence (id, caseId, fileId, evidenceType, uploadDate)
# - CCTVMetadata (id, cameraId, location, timestamp, videoFileId)
# - CallRecord (id, callerId, receiverId, timestamp, duration, cellTowerId)
# - CaseDiaryEntry (id, caseId, entryDate, officerId, description)
# - SensitivityFlag (id, caseId, isPOCSO, isJuvenile, isFinancialCrime)
```

#### **Week 1 - Days 4-5: Implement `retrieval_sql` Function**

**Task 1.4**: Create and deploy retrieval_sql
```bash
cd functions
catalyst functions:create retrieval_sql --type basic-io
```

**File**: `functions/retrieval_sql/index.js` (copy from CATALYST_FUNCTION_TEMPLATES.md)

**Test locally**:
```bash
catalyst local:start

# Test endpoint
curl -X POST http://localhost:3000/server/retrieval_sql \
  -H "Content-Type: application/json" \
  -d '{"queryType": "GET_CASE_DETAILS", "caseId": "1"}'
```

**Deploy**:
```bash
cd retrieval_sql
catalyst deploy
```

---

### **Phase 2: Core Functions** (Priority: HIGH)

#### **Week 2 - Days 1-2: Implement `chat_service`**

**Task 2.1**: Migrate Express `/api/gemini/chat` to Catalyst function
```bash
catalyst functions:create chat_service --type advanced-io
```

**Key changes**:
1. Replace Express middleware with Catalyst SDK initialization
2. Add Circuit orchestration (call retrieval_sql + retrieval_vector)
3. Add audit logging

**File**: `functions/chat_service/index.js`
```javascript
'use strict';

const catalyst = require('zcatalyst-sdk-node');
const { GoogleGenAI } = require('@google/genai');

module.exports = async (req, res) => {
  try {
    const app = catalyst.initialize(req);
    const { messages, language, caseId } = req.body;
    
    // Log audit trail
    await app.functions().invoke('audit_service', {
      userId: req.headers['x-zc-user-id'],
      userRole: req.headers['x-zc-role'],
      action: 'AI_CHAT_QUERY',
      resourceType: 'case',
      resourceId: caseId
    });
    
    // Retrieve context via SQL
    const sqlContext = await app.functions().invoke('retrieval_sql', {
      queryType: 'GET_CASE_DETAILS',
      caseId: caseId
    });
    
    // Retrieve context via vector search
    const lastUserMessage = messages[messages.length - 1]?.content;
    const vectorContext = await app.functions().invoke('retrieval_vector', {
      query: lastUserMessage,
      topK: 3,
      caseId: caseId
    });
    
    // Build enhanced prompt with context
    const systemPrompt = `You are NETRA AI Co-Pilot for Karnataka State Police.
    
Current Case Context:
${JSON.stringify(sqlContext.data, null, 2)}

Relevant Historical Cases:
${vectorContext.results.map(r => r.text).join('\n\n')}

Respond in ${language === 'kn' ? 'Kannada' : 'English'}.`;
    
    // Call Gemini with enriched context
    const geminiApiKey = process.env.GEMINI_API_KEY;
    const ai = new GoogleGenAI({ apiKey: geminiApiKey });
    
    const chatMessages = messages.map(m => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content }]
    }));
    
    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash',
      contents: chatMessages,
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.2
      }
    });
    
    res.status(200).json({ 
      reply: response.text,
      context: {
        sqlResults: sqlContext.data,
        vectorResults: vectorContext.results.length
      }
    });
    
  } catch (err) {
    console.error('Chat Service Error:', err);
    res.status(500).json({ error: err.message });
  }
};
```

#### **Week 2 - Days 3-4: Implement `entity_search` & `retrieval_graph`**

Follow templates in `CATALYST_FUNCTION_TEMPLATES.md`.

#### **Week 2 - Day 5: Connect React Client to Catalyst Functions**

**Task 2.2**: Update React API calls

**Before** (in `src/components/AIChatScreen.tsx`):
```typescript
const response = await fetch('/api/gemini/chat', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ messages, language })
});
```

**After** (connect to Catalyst):
```typescript
const CATALYST_BASE_URL = 'https://netra-ksp-<project-id>.catalyst.zoho.com';

const response = await fetch(`${CATALYST_BASE_URL}/server/chat_service`, {
  method: 'POST',
  headers: { 
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${catalystAuthToken}` // Add Catalyst auth
  },
  body: JSON.stringify({ messages, language, caseId: selectedCaseId })
});
```

---

### **Phase 3: Advanced Intelligence** (Priority: MEDIUM)

#### **Week 3 - Days 1-2: Implement `graph_intel`**
- Network visualization data generation
- Cytoscape.js graph formatting
- Risk scoring integration

#### **Week 3 - Days 3-4: Implement `analytics_service`**
- Crime hotspot mapping (Leaflet integration)
- Trend analysis
- Forecasting models

#### **Week 3 - Day 5: Implement `risk_scoring`**
- ML-based offender risk assessment
- Historical pattern analysis

---

### **Phase 4: Compliance & Security** (Priority: HIGH)

#### **Week 4 - Days 1-2: Implement `audit_service`**
- PII/ePHI access logging
- Audit trail dashboard

#### **Week 4 - Days 3-4: Configure Security**
1. **Role-Based Access Control**:
```javascript
// In each function
const userRole = req.headers['x-zc-role'];

if (userRole !== 'Supervisor' && caseData.isPOCSO) {
  throw new Error('Access denied: POCSO case restricted');
}
```

2. **Mark PII columns** in Data Store console:
   - `ReligionMaster.ReligionName` → PII
   - `CasteMaster.caste_master_name` → PII
   - All phone numbers → PII
   - Bank account numbers → ePHI

3. **Data Store Security Rules**:
```json
{
  "table": "CaseMaster",
  "rules": [
    {
      "role": "Investigator",
      "conditions": {
        "PoliceStationID": "${user.station_id}"
      }
    }
  ]
}
```

#### **Week 4 - Day 5: Production Deployment**

**Task 4.1**: Build and deploy client
```bash
npm run build
catalyst client:deploy
```

**Task 4.2**: Deploy all functions
```bash
catalyst deploy --all
```

**Task 4.3**: Configure environment variables
```bash
catalyst config:set GEMINI_API_KEY=<your-key>
catalyst config:set CLAUDE_API_KEY=<your-key>
```

**Task 4.4**: Set up monitoring
- Enable Catalyst Logs
- Configure alert thresholds
- Set up error notifications

---

## 🔄 Incremental Migration Strategy

### **Option 1: Parallel Run** (Recommended)
Keep Express server for development, gradually switch React components to Catalyst endpoints.

**Benefits**:
- Zero downtime
- Easy rollback
- Component-by-component migration

**Implementation**:
```typescript
// src/config/api.ts
const API_MODE = process.env.VITE_API_MODE || 'express'; // 'express' | 'catalyst'

export const API_BASE_URL = API_MODE === 'catalyst' 
  ? 'https://netra-ksp-<project-id>.catalyst.zoho.com'
  : 'http://localhost:3000';
```

### **Option 2: Big Bang** (Faster but riskier)
Migrate everything at once after all functions are implemented.

---

## 📊 Progress Tracker

```markdown
## Data Layer
- [ ] Create 29 Data Store tables
- [ ] Import CSV data (reference tables)
- [ ] Import CSV data (case tables)
- [ ] Create extension tables
- [ ] Configure Foreign Keys

## Core Functions
- [ ] retrieval_sql
- [ ] retrieval_vector
- [ ] retrieval_graph
- [ ] entity_search
- [ ] chat_service

## Advanced Functions
- [ ] graph_intel
- [ ] analytics_service
- [ ] risk_scoring
- [ ] financial_link

## Compliance
- [ ] audit_service
- [ ] Mark PII/ePHI columns
- [ ] Configure RBAC rules
- [ ] Set up sensitivity flags

## Deployment
- [ ] Deploy client to Catalyst
- [ ] Deploy all functions
- [ ] Configure environment variables
- [ ] Set up monitoring
- [ ] Production testing
```

---

## 🆘 Troubleshooting

### **Issue**: "Table not found"
**Solution**: Ensure table is created in Data Store console first.

### **Issue**: "Foreign Key constraint violation"
**Solution**: Import parent tables before child tables.

### **Issue**: "Unauthorized access"
**Solution**: Check Catalyst authentication headers in API calls.

### **Issue**: "Function timeout"
**Solution**: Increase function timeout in catalyst-config.json or optimize query.

---

## 📚 Key Resources

- [Catalyst Quick Start](https://docs.catalyst.zoho.com/en/serverless/help/getting-started/)
- [Data Store Guide](https://docs.catalyst.zoho.com/en/serverless/help/data-store/)
- [Functions Documentation](https://docs.catalyst.zoho.com/en/serverless/help/functions/)
- [Zia AI Services](https://docs.catalyst.zoho.com/en/serverless/help/zia/)
- [Client Hosting](https://docs.catalyst.zoho.com/en/serverless/help/client/)

---

## 🎉 Success Criteria

- [ ] All 29 tables populated with data
- [ ] All 12 Catalyst functions deployed and tested
- [ ] React client successfully calls Catalyst APIs
- [ ] Audit logs capturing all sensitive data access
- [ ] RBAC enforced for all endpoints
- [ ] Production deployment accessible via public URL
- [ ] PDF export working with SmartBrowz
- [ ] Voice interface functional (Zia STT/TTS)
- [ ] Network graph rendering from real data
- [ ] Crime analytics dashboard showing live trends

**Target Go-Live Date**: [Set your date]

---

## 👥 Team Assignment (Suggested)

- **Backend Engineer**: Implement Catalyst functions (F1-F12)
- **Frontend Engineer**: Migrate React API calls, UI refinement
- **Data Engineer**: Data Store setup, CSV imports, schema validation
- **ML Engineer**: Risk scoring model, forecasting algorithms
- **Security Engineer**: RBAC, PII/ePHI compliance, audit logging
- **DevOps Engineer**: Deployment automation, monitoring setup

---

**Last Updated**: 2026-07-22  
**Version**: 1.0
