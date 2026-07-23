# NETRA Platform - Architecture Implementation Guide

## 🎯 Architecture Alignment Status

### ✅ **Implemented Components**
- Client Layer (React + Slate)
- Basic Gemini AI integration
- Mock data structures (29 tables defined)
- UI screens for all major features
- Voice interface foundations
- PDF export capability

### 🔧 **Components Requiring Implementation**

---

## 1️⃣ API Gateway Layer (Catalyst Functions)

### **Required Catalyst Functions** (Based on Architecture Diagram)

#### **F1: `chat_service` (Advanced I/O)**
- **Status**: ✅ Partially implemented as `/api/gemini/chat`
- **Migration Path**: Convert to Catalyst Advanced I/O function
```bash
cd functions
catalyst functions:create chat_service --type advanced-io
```

#### **F2: `retrieval_sql` (Basic I/O)**
- **Status**: ❌ Not implemented
- **Purpose**: SQL queries against Data Store (CaseMaster, Accused, Victim, etc.)
```bash
catalyst functions:create retrieval_sql --type basic-io
```

#### **F3: `retrieval_vector` (Basic I/O)**
- **Status**: ❌ Not implemented  
- **Purpose**: RAG retrieval from QuickML Knowledge Base
- **Dependencies**: QuickML vector index setup required
```bash
catalyst functions:create retrieval_vector --type basic-io
```

#### **F4: `retrieval_graph` (Basic I/O)**
- **Status**: ❌ Not implemented
- **Purpose**: Graph traversal queries (suspect networks, linkages)
```bash
catalyst functions:create retrieval_graph --type basic-io
```

#### **F5: `entity_search` (Advanced I/O)**
- **Status**: ❌ Not implemented
- **Purpose**: Multi-entity search (Phone, Vehicle, Bank Account, Person)
```bash
catalyst functions:create entity_search --type advanced-io
```

#### **F6: `graph_intel` (Advanced I/O)**
- **Status**: ❌ Not implemented
- **Purpose**: Network analysis & Cytoscape.js data generation
```bash
catalyst functions:create graph_intel --type advanced-io
```

#### **F7: `analytics_service` (Advanced I/O)**
- **Status**: ❌ Not implemented
- **Purpose**: Crime hotspot mapping, trend analysis, forecasting
```bash
catalyst functions:create analytics_service --type advanced-io
```

#### **F8: `risk_scoring` (Advanced I/O)**
- **Status**: ❌ Not implemented
- **Purpose**: ML-based offender risk assessment
```bash
catalyst functions:create risk_scoring --type advanced-io
```

#### **F9: `financial_link` (Advanced I/O)**
- **Status**: ❌ Not implemented
- **Purpose**: Transaction pattern analysis, AML screening
```bash
catalyst functions:create financial_link --type advanced-io
```

#### **F10: `audit_service` (Advanced I/O)**
- **Status**: ❌ Not implemented
- **Purpose**: PII/ePHI access logging to AuditLog table
```bash
catalyst functions:create audit_service --type advanced-io
```

#### **F11: `ingestion_event` (Event Function)**
- **Status**: ❌ Not implemented
- **Purpose**: Trigger on new CaseMaster/Accused inserts
```bash
catalyst functions:create ingestion_event --type event
```

#### **F12: `forecast_cron` (Cron Function)**
- **Status**: ❌ Not implemented
- **Purpose**: Scheduled crime forecasting & analytics updates
```bash
catalyst functions:create forecast_cron --type cron
```

---

## 2️⃣ Authentication & Authorization (Catalyst Auth)

### **Required Implementation**

```javascript
// In each Catalyst function
const catalyst = require('zcatalyst-sdk-node');
const app = catalyst.initialize(req);

// Role-based access control
const userRole = req.headers['x-zc-role']; // Investigator, Analyst, Supervisor, Policymaker

// Sensitivity flag check (POCSO, Juvenile, Financial)
async function checkSensitivityAccess(caseId, userRole) {
  const datastore = app.datastore();
  const sensitivityTable = datastore.table('SensitivityFlag');
  
  const flag = await sensitivityTable.getRow(caseId);
  
  if (flag.isPOCSO && !['Supervisor', 'SP'].includes(userRole)) {
    throw new Error('POCSO case access restricted');
  }
  
  // Log audit trail
  await logAudit(userRole, 'CASE_ACCESS', caseId);
}
```

---

## 3️⃣ Orchestration Layer (Circuits + Signals)

### **Catalyst Circuits Implementation**

**Circuit Flow**: `chat_service` → `retrieval_sql` + `retrieval_vector` + `retrieval_graph` → Claude synthesis

```javascript
// circuits/investigation_workflow.js
module.exports = async (context) => {
  const { query, caseId, language } = context.input;
  
  // Parallel retrieval
  const [sqlResults, vectorResults, graphResults] = await Promise.all([
    context.invokeFunction('retrieval_sql', { caseId }),
    context.invokeFunction('retrieval_vector', { query }),
    context.invokeFunction('retrieval_graph', { caseId })
  ]);
  
  // Synthesize with Claude
  const analysis = await context.invokeFunction('chat_service', {
    context: { sqlResults, vectorResults, graphResults },
    query,
    language
  });
  
  return analysis;
};
```

### **Catalyst Signals (Event Bus)**

```javascript
// Listen for new case ingestion
catalyst.signal.on('NEW_CASE_INSERTED', async (event) => {
  const caseId = event.data.CaseMasterID;
  
  // Trigger risk scoring
  await catalyst.functions.invoke('risk_scoring', { caseId });
  
  // Trigger network graph generation
  await catalyst.functions.invoke('graph_intel', { caseId });
});
```

---

## 4️⃣ AI Services Integration

### **Claude API** (Already Configured)
- ✅ Used in `gemini-analyze` function
- Migration: Replace with Claude API calls in production

### **Zia Services** (Zoho's Native AI)

#### **Zia OCR** (FIR Scanning)
```javascript
const zia = app.zia();
const ocrResult = await zia.extractText({
  file_id: uploadedFileId,
  language: 'kannada'
});
```

#### **Zia Voice** (STT/TTS)
```javascript
// Speech-to-Text
const transcript = await zia.speechToText({
  audio_url: recordingUrl,
  language: 'kn-IN' // Kannada
});

// Text-to-Speech
const audioUrl = await zia.textToSpeech({
  text: 'ಪ್ರಕರಣ ಸಂಖ್ಯೆ 144013001202600001 ನೋಂದಾಯಿಸಲಾಗಿದೆ',
  language: 'kn-IN',
  voice: 'female'
});
```

#### **Zia NER (Named Entity Recognition)**
```javascript
const entities = await zia.extractEntities({
  text: complainantStatement,
  entity_types: ['PERSON', 'LOCATION', 'PHONE', 'VEHICLE', 'BANK_ACCOUNT']
});
```

### **QuickML Knowledge Base** (Vector RAG)
```javascript
const quickml = app.ml();
const kb = quickml.knowledgeBase('ksp-case-repository');

// Index case documents
await kb.addDocuments([
  { id: 'FIR-001', text: firText, metadata: { caseId: 'C-001' } }
]);

// Semantic search
const results = await kb.search({
  query: 'cyber extortion cases in Koramangala',
  top_k: 5
});
```

---

## 5️⃣ Data Layer Implementation

### **Data Store Tables** (Already Defined ✅)

**Migration Steps:**
1. Create all 29 tables via Catalyst Console
2. Import CSV data using CLI:
```bash
catalyst ds:import csv-exports/State.csv --table State
catalyst ds:import csv-exports/CaseMaster.csv --table CaseMaster
# ... repeat for all tables
```

3. Configure Foreign Keys (second pass)
4. Set PII/ePHI flags on sensitive columns:
   - `ReligionMaster.ReligionName` → PII
   - `CasteMaster.caste_master_name` → PII
   - `ComplainantDetails.ReligionID` → PII

### **Cache Layer** (Catalyst Cache)
```javascript
const cache = app.cache();

// Cache hot case data (5 min TTL)
await cache.put('case:C-001', caseData, { ttl: 300 });

// Retrieve
const cachedCase = await cache.get('case:C-001');
```

### **Object Storage** (Stratus File Store)
```javascript
const fileStore = app.filestore();
const folder = fileStore.folder('evidence-files');

// Upload FIR scan
const file = await folder.uploadFile({
  code: 'fir_scan_001.pdf',
  name: 'FIR Scan - Case C-001'
});

// Generate secure download link (1 hour expiry)
const downloadUrl = await file.getDownloadUrl({ expiresIn: 3600 });
```

---

## 6️⃣ Document Generation (SmartBrowz)

### **PDF Export Enhancement**
```javascript
// Replace jsPDF with SmartBrowz HTML-to-PDF
const smartbrowz = app.smartbrowz();

const pdfBuffer = await smartbrowz.convertToPDF({
  html: conversationHTML,
  header: '<div>NETRA Intelligence Report - Confidential</div>',
  footer: '<div>Karnataka State Police | Page {pageNumber}</div>',
  margins: { top: 20, bottom: 20 }
});

// Save to File Store
await fileStore.uploadBuffer(pdfBuffer, 'report.pdf');
```

---

## 7️⃣ Deployment Architecture

### **Current Setup** (Development)
```bash
npm run dev  # Runs Express server with Vite middleware
```

### **Production Deployment to Catalyst**

#### **Step 1: Build Client**
```bash
npm run build
# Outputs to: dist/ folder
```

#### **Step 2: Deploy Client to Catalyst Client**
```bash
catalyst client:deploy
```

#### **Step 3: Deploy Functions**
```bash
cd functions/chat_service
catalyst deploy
```

#### **Step 4: Configure Environment Variables**
```bash
catalyst config:set GEMINI_API_KEY=<your-key>
catalyst config:set CLAUDE_API_KEY=<your-key>
```

---

## 8️⃣ Security Compliance

### **PII/ePHI Protection**
1. Mark sensitive columns in Data Store:
   - Religion, Caste, Medical records
2. Implement audit logging in `audit_service`
3. Encrypt data at rest (Catalyst handles this automatically)
4. Add row-level security rules:

```javascript
// Data Store Security Rule
{
  "table": "CaseMaster",
  "conditions": [
    {
      "column": "PoliceStationID",
      "operator": "equals",
      "value": "${user.unit_id}"
    }
  ]
}
```

---

## 9️⃣ Testing Strategy

### **Function Testing**
```bash
# Local testing with catalyst-local
catalyst local:start

# Test individual function
curl -X POST http://localhost:3000/server/retrieval_sql \
  -H "Content-Type: application/json" \
  -d '{"caseId": "C-001"}'
```

### **Integration Testing**
- Test Circuit workflows end-to-end
- Validate audit log entries
- Test sensitivity flag enforcement

---

## 🚀 Implementation Priority

### **Phase 1: Core Data Layer** (Week 1)
1. Create all Data Store tables
2. Import CSV data
3. Implement `retrieval_sql` function
4. Connect existing UI to real data

### **Phase 2: AI Orchestration** (Week 2)
1. Implement `chat_service` with Circuit orchestration
2. Set up QuickML Knowledge Base
3. Add Zia OCR integration
4. Implement `entity_search`

### **Phase 3: Analytics & Intelligence** (Week 3)
1. Implement `graph_intel` for network visualization
2. Implement `analytics_service` for crime mapping
3. Implement `risk_scoring` ML model
4. Implement `financial_link` AML analysis

### **Phase 4: Compliance & Production** (Week 4)
1. Implement `audit_service`
2. Configure PII/ePHI flags
3. Set up role-based access control
4. Production deployment & load testing

---

## 📚 References

- [Catalyst Data Store Documentation](https://docs.catalyst.zoho.com/en/serverless/help/data-store/)
- [Catalyst Functions Guide](https://docs.catalyst.zoho.com/en/serverless/help/functions/)
- [Zia AI Services](https://docs.catalyst.zoho.com/en/serverless/help/zia/)
- [QuickML Knowledge Base](https://docs.catalyst.zoho.com/en/serverless/help/quickml/)
- [Catalyst Circuits](https://docs.catalyst.zoho.com/en/serverless/help/circuits/)

---

## 🆘 Need Help?

Contact Catalyst support or refer to the [KSP NETRA Platform Documentation](./README.md).
