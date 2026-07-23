# Catalyst Function Implementation Templates

## Quick Start Commands

```bash
# Navigate to functions directory
cd functions

# Create each function
catalyst functions:create retrieval_sql --type basic-io
catalyst functions:create retrieval_vector --type basic-io
catalyst functions:create retrieval_graph --type basic-io
catalyst functions:create entity_search --type advanced-io
catalyst functions:create graph_intel --type advanced-io
catalyst functions:create analytics_service --type advanced-io
catalyst functions:create risk_scoring --type advanced-io
catalyst functions:create financial_link --type advanced-io
catalyst functions:create audit_service --type advanced-io
catalyst functions:create ingestion_event --type event
catalyst functions:create forecast_cron --type cron
```

---

## F2: `retrieval_sql` - SQL Query Service

**File**: `functions/retrieval_sql/index.js`

```javascript
'use strict';

const catalyst = require('zcatalyst-sdk-node');

module.exports = async (req, res) => {
  try {
    const app = catalyst.initialize(req);
    const datastore = app.datastore();
    
    const { caseId, queryType, filters } = req.body;
    
    let result;
    
    switch (queryType) {
      case 'GET_CASE_DETAILS':
        result = await getCaseDetails(datastore, caseId);
        break;
      
      case 'GET_ACCUSED_LIST':
        result = await getAccusedList(datastore, caseId);
        break;
      
      case 'GET_VICTIMS':
        result = await getVictims(datastore, caseId);
        break;
      
      case 'SEARCH_CASES':
        result = await searchCases(datastore, filters);
        break;
      
      case 'GET_TIMELINE':
        result = await getCaseTimeline(datastore, caseId);
        break;
      
      default:
        throw new Error('Invalid query type');
    }
    
    res.status(200).json({ success: true, data: result });
    
  } catch (err) {
    console.error('SQL Retrieval Error:', err);
    res.status(500).json({ success: false, error: err.message });
  }
};

async function getCaseDetails(datastore, caseId) {
  const caseMasterTable = datastore.table('CaseMaster');
  const caseRecord = await caseMasterTable.getRow(caseId);
  
  // Join with related tables
  const actSectionTable = datastore.table('ActSectionAssociation');
  const actSections = await actSectionTable.getAllRows({
    where: { CaseMasterID: caseId }
  });
  
  return {
    ...caseRecord,
    actSections
  };
}

async function getAccusedList(datastore, caseId) {
  const accusedTable = datastore.table('Accused');
  const accused = await accusedTable.getAllRows({
    where: { CaseMasterID: caseId }
  });
  
  return accused;
}

async function getVictims(datastore, caseId) {
  const victimTable = datastore.table('Victim');
  const victims = await victimTable.getAllRows({
    where: { CaseMasterID: caseId }
  });
  
  return victims;
}

async function searchCases(datastore, filters) {
  const caseMasterTable = datastore.table('CaseMaster');
  
  let query = {};
  
  if (filters.districtId) {
    query.PoliceStationID = filters.districtId;
  }
  
  if (filters.dateFrom) {
    query.CrimeRegisteredDate = { $gte: filters.dateFrom };
  }
  
  if (filters.crimeHeadId) {
    query.CrimeMajorHeadID = filters.crimeHeadId;
  }
  
  const cases = await caseMasterTable.getAllRows({
    where: query,
    limit: 100
  });
  
  return cases;
}

async function getCaseTimeline(datastore, caseId) {
  // Aggregate timeline events from multiple tables
  const arrestTable = datastore.table('ArrestSurrender');
  const chargesheetTable = datastore.table('ChargesheetDetails');
  
  const arrests = await arrestTable.getAllRows({
    where: { CaseMasterID: caseId }
  });
  
  const chargesheets = await chargesheetTable.getAllRows({
    where: { CaseMasterID: caseId }
  });
  
  // Merge and sort by date
  const timeline = [
    ...arrests.map(a => ({ type: 'arrest', date: a.ArrestSurrenderDate, data: a })),
    ...chargesheets.map(c => ({ type: 'chargesheet', date: c.csdate, data: c }))
  ].sort((a, b) => new Date(b.date) - new Date(a.date));
  
  return timeline;
}
```

---

## F3: `retrieval_vector` - RAG Vector Search

**File**: `functions/retrieval_vector/index.js`

```javascript
'use strict';

const catalyst = require('zcatalyst-sdk-node');

module.exports = async (req, res) => {
  try {
    const app = catalyst.initialize(req);
    const quickml = app.ml();
    
    const { query, language = 'en', topK = 5, caseId } = req.body;
    
    // Access QuickML Knowledge Base
    const kb = quickml.knowledgeBase('ksp-case-repository');
    
    // Perform semantic search
    const searchResults = await kb.search({
      query: query,
      top_k: topK,
      filters: caseId ? { caseId } : {}
    });
    
    // Enrich results with metadata
    const enrichedResults = searchResults.map(result => ({
      text: result.text,
      score: result.score,
      metadata: result.metadata,
      relevance: result.score > 0.8 ? 'high' : result.score > 0.5 ? 'medium' : 'low'
    }));
    
    res.status(200).json({ 
      success: true, 
      results: enrichedResults,
      query: query,
      language: language
    });
    
  } catch (err) {
    console.error('Vector Retrieval Error:', err);
    res.status(500).json({ success: false, error: err.message });
  }
};
```

---

## F4: `retrieval_graph` - Graph Traversal

**File**: `functions/retrieval_graph/index.js`

```javascript
'use strict';

const catalyst = require('zcatalyst-sdk-node');

module.exports = async (req, res) => {
  try {
    const app = catalyst.initialize(req);
    const datastore = app.datastore();
    
    const { entityId, entityType, depth = 2 } = req.body;
    
    const graph = await buildEntityGraph(datastore, entityId, entityType, depth);
    
    res.status(200).json({ 
      success: true, 
      graph 
    });
    
  } catch (err) {
    console.error('Graph Retrieval Error:', err);
    res.status(500).json({ success: false, error: err.message });
  }
};

async function buildEntityGraph(datastore, rootId, rootType, maxDepth) {
  const nodes = new Map();
  const links = [];
  const visited = new Set();
  
  async function traverse(entityId, entityType, currentDepth) {
    if (currentDepth > maxDepth || visited.has(`${entityType}:${entityId}`)) {
      return;
    }
    
    visited.add(`${entityType}:${entityId}`);
    
    switch (entityType) {
      case 'case':
        await traverseCase(entityId, currentDepth);
        break;
      case 'accused':
        await traverseAccused(entityId, currentDepth);
        break;
      case 'vehicle':
        await traverseVehicle(entityId, currentDepth);
        break;
      case 'bank_account':
        await traverseBankAccount(entityId, currentDepth);
        break;
    }
  }
  
  async function traverseCase(caseId, depth) {
    const caseTable = datastore.table('CaseMaster');
    const caseData = await caseTable.getRow(caseId);
    
    nodes.set(`case:${caseId}`, {
      id: `case:${caseId}`,
      type: 'case',
      label: caseData.CrimeNo,
      data: caseData
    });
    
    // Get related accused
    const accusedTable = datastore.table('Accused');
    const accusedList = await accusedTable.getAllRows({
      where: { CaseMasterID: caseId }
    });
    
    for (const accused of accusedList) {
      nodes.set(`accused:${accused.AccusedMasterID}`, {
        id: `accused:${accused.AccusedMasterID}`,
        type: 'person',
        label: accused.AccusedName,
        data: accused
      });
      
      links.push({
        source: `case:${caseId}`,
        target: `accused:${accused.AccusedMasterID}`,
        relationship: 'ACCUSED_IN'
      });
      
      await traverse(accused.AccusedMasterID, 'accused', depth + 1);
    }
  }
  
  async function traverseAccused(accusedId, depth) {
    // Find related vehicles, phones, bank accounts
    // This would query extension tables (Vehicle, Phone, BankAccount)
    // For now, simplified placeholder
  }
  
  async function traverseVehicle(vehicleId, depth) {
    // Query Vehicle table and find related cases/persons
  }
  
  async function traverseBankAccount(accountId, depth) {
    // Query BankAccount and Transaction tables
  }
  
  await traverse(rootId, rootType, 0);
  
  return {
    nodes: Array.from(nodes.values()),
    links: links
  };
}
```

---

## F5: `entity_search` - Multi-Entity Search

**File**: `functions/entity_search/index.js`

```javascript
'use strict';

const catalyst = require('zcatalyst-sdk-node');

module.exports = async (req, res) => {
  try {
    const app = catalyst.initialize(req);
    const datastore = app.datastore();
    
    const { searchTerm, entityTypes = ['person', 'vehicle', 'phone', 'bank_account'] } = req.body;
    
    const results = {
      persons: [],
      vehicles: [],
      phones: [],
      bankAccounts: [],
      cases: []
    };
    
    if (entityTypes.includes('person')) {
      const accusedTable = datastore.table('Accused');
      results.persons = await accusedTable.getAllRows({
        where: { AccusedName: { $contains: searchTerm } },
        limit: 20
      });
    }
    
    if (entityTypes.includes('case')) {
      const caseTable = datastore.table('CaseMaster');
      results.cases = await caseTable.getAllRows({
        where: { CrimeNo: { $contains: searchTerm } },
        limit: 20
      });
    }
    
    // Add searches for Vehicle, Phone, BankAccount extension tables
    // (requires those tables to be created first)
    
    res.status(200).json({ 
      success: true, 
      results,
      searchTerm 
    });
    
  } catch (err) {
    console.error('Entity Search Error:', err);
    res.status(500).json({ success: false, error: err.message });
  }
};
```

---

## F8: `risk_scoring` - Offender Risk Assessment

**File**: `functions/risk_scoring/index.js`

```javascript
'use strict';

const catalyst = require('zcatalyst-sdk-node');

module.exports = async (req, res) => {
  try {
    const app = catalyst.initialize(req);
    const datastore = app.datastore();
    
    const { accusedId } = req.body;
    
    // Fetch accused history
    const accusedTable = datastore.table('Accused');
    const accused = await accusedTable.getRow(accusedId);
    
    // Count total cases
    const allCases = await accusedTable.getAllRows({
      where: { AccusedName: accused.AccusedName }
    });
    
    // Calculate risk score components
    const riskFactors = {
      caseCount: allCases.length,
      violentCrimes: 0,
      recentActivity: 0,
      failureToAppear: 0,
      ageAtFirstOffense: accused.AgeYear || 30
    };
    
    // Weighted scoring algorithm
    const riskScore = calculateRiskScore(riskFactors);
    
    const riskLevel = riskScore > 75 ? 'HIGH' : riskScore > 50 ? 'MEDIUM' : 'LOW';
    
    res.status(200).json({ 
      success: true,
      accusedId,
      riskScore,
      riskLevel,
      factors: riskFactors
    });
    
  } catch (err) {
    console.error('Risk Scoring Error:', err);
    res.status(500).json({ success: false, error: err.message });
  }
};

function calculateRiskScore(factors) {
  let score = 0;
  
  // Case count (max 30 points)
  score += Math.min(factors.caseCount * 5, 30);
  
  // Violent crimes (max 40 points)
  score += Math.min(factors.violentCrimes * 10, 40);
  
  // Recent activity (max 20 points)
  score += factors.recentActivity;
  
  // Age at first offense (younger = higher risk)
  if (factors.ageAtFirstOffense < 18) {
    score += 10;
  } else if (factors.ageAtFirstOffense < 25) {
    score += 5;
  }
  
  return Math.min(score, 100);
}
```

---

## F10: `audit_service` - PII/ePHI Access Logging

**File**: `functions/audit_service/index.js`

```javascript
'use strict';

const catalyst = require('zcatalyst-sdk-node');

module.exports = async (req, res) => {
  try {
    const app = catalyst.initialize(req);
    const datastore = app.datastore();
    
    const { 
      userId, 
      userRole, 
      action, 
      resourceType, 
      resourceId,
      sensitivityLevel,
      ipAddress
    } = req.body;
    
    const auditTable = datastore.table('AuditLog');
    
    const auditEntry = await auditTable.insertRow({
      timestamp: new Date().toISOString(),
      user: userId,
      role: userRole,
      queryType: action,
      resourceType: resourceType,
      resourceId: resourceId,
      recordsTouched: 1,
      status: 'SUCCESS',
      sensitivityLevel: sensitivityLevel || 'NORMAL',
      ipAddress: ipAddress
    });
    
    res.status(200).json({ 
      success: true, 
      auditId: auditEntry.ROWID 
    });
    
  } catch (err) {
    console.error('Audit Logging Error:', err);
    res.status(500).json({ success: false, error: err.message });
  }
};
```

---

## F11: `ingestion_event` - Event Trigger

**File**: `functions/ingestion_event/index.js`

```javascript
'use strict';

const catalyst = require('zcatalyst-sdk-node');

module.exports = async (context) => {
  try {
    const app = catalyst.initialize(context);
    
    const event = context.request.body;
    const tableName = event.table_name;
    const operation = event.operation; // INSERT, UPDATE, DELETE
    const rowData = event.row_data;
    
    console.log(`Event triggered: ${operation} on ${tableName}`);
    
    if (tableName === 'CaseMaster' && operation === 'INSERT') {
      const caseId = rowData.CaseMasterID;
      
      // Trigger risk scoring
      await app.functions().invoke('risk_scoring', {
        caseId: caseId
      });
      
      // Trigger graph intelligence
      await app.functions().invoke('graph_intel', {
        caseId: caseId
      });
      
      // Send notification to assigned officer
      console.log(`New case ${caseId} processing initiated`);
    }
    
    context.closeWithSuccess({ processed: true });
    
  } catch (err) {
    console.error('Event Processing Error:', err);
    context.closeWithFailure({ error: err.message });
  }
};
```

---

## F12: `forecast_cron` - Scheduled Analytics

**File**: `functions/forecast_cron/index.js`

```javascript
'use strict';

const catalyst = require('zcatalyst-sdk-node');

module.exports = async (cronDetails, context) => {
  try {
    const app = catalyst.initialize(context);
    const datastore = app.datastore();
    
    console.log('Running scheduled crime forecasting...');
    
    // Analyze last 30 days of crime data
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);
    
    const caseTable = datastore.table('CaseMaster');
    const recentCases = await caseTable.getAllRows({
      where: {
        CrimeRegisteredDate: { $gte: thirtyDaysAgo.toISOString() }
      }
    });
    
    // Crime trend analysis
    const trends = analyzeTrends(recentCases);
    
    // Hotspot detection
    const hotspots = detectHotspots(recentCases);
    
    // Store analytics results in Cache for fast retrieval
    const cache = app.cache();
    await cache.put('crime_trends', trends, { ttl: 86400 }); // 24 hours
    await cache.put('crime_hotspots', hotspots, { ttl: 86400 });
    
    console.log(`Forecasting complete: ${trends.length} trends, ${hotspots.length} hotspots detected`);
    
    context.closeWithSuccess({ 
      trendsDetected: trends.length,
      hotspotsDetected: hotspots.length
    });
    
  } catch (err) {
    console.error('Forecast Cron Error:', err);
    context.closeWithFailure({ error: err.message });
  }
};

function analyzeTrends(cases) {
  // Group by crime type
  const trendMap = new Map();
  
  cases.forEach(c => {
    const key = c.CrimeMajorHeadID;
    if (!trendMap.has(key)) {
      trendMap.set(key, { crimeHeadId: key, count: 0 });
    }
    trendMap.get(key).count++;
  });
  
  return Array.from(trendMap.values())
    .sort((a, b) => b.count - a.count)
    .slice(0, 10);
}

function detectHotspots(cases) {
  // Group by location (lat/lon clustering)
  const hotspots = [];
  
  // Simplified: group by police station
  const stationMap = new Map();
  
  cases.forEach(c => {
    const key = c.PoliceStationID;
    if (!stationMap.has(key)) {
      stationMap.set(key, { stationId: key, caseCount: 0, latitude: c.latitude, longitude: c.longitude });
    }
    stationMap.get(key).caseCount++;
  });
  
  return Array.from(stationMap.values())
    .filter(h => h.caseCount > 5)
    .sort((a, b) => b.caseCount - a.caseCount);
}
```

---

## Deployment Commands

```bash
# Deploy all functions
cd functions

# Deploy individual function
cd retrieval_sql
catalyst deploy

# Deploy all at once
catalyst deploy --all

# Test function locally
catalyst local:start
```

---

## Environment Configuration

**File**: `.catalystrc` (at project root)

```json
{
  "defaults": {
    "project": {
      "id": "YOUR_PROJECT_ID",
      "domain": "netra-ksp"
    }
  }
}
```

**Environment Variables** (set via CLI):
```bash
catalyst config:set GEMINI_API_KEY=<your-gemini-key>
catalyst config:set CLAUDE_API_KEY=<your-claude-key>
```

---

## Next Steps

1. **Create Data Store tables** first (following `DATASTORE_SCHEMA_CHECKLIST.md`)
2. **Import CSV data** into tables
3. **Implement functions** one by one (start with retrieval_sql)
4. **Test locally** with `catalyst local:start`
5. **Deploy to production** with `catalyst deploy`

**Questions? Refer to**: [Catalyst Documentation](https://docs.catalyst.zoho.com)
