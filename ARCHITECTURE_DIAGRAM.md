# NETRA Platform - Visual Architecture Diagram

## 🏗️ Full System Architecture (Mermaid)

```mermaid
flowchart TB
    subgraph USERS["👥 Users"]
        U1[Investigator]
        U2[Analyst]
        U3[Supervisor]
        U4[Policymaker]
    end

    subgraph CLIENT["🖥️ Client Layer - React App on Catalyst Client Hosting"]
        C1[Chat Interface<br/>Text + Voice EN/Kannada]
        C2[Analytics Dashboard<br/>Cytoscape.js network graphs]
        C3[Crime Map View<br/>Leaflet hotspot mapping]
        C4[Case Timeline & Summary]
        C5[PDF Export Button]
    end

    subgraph GATEWAY["🚪 API Gateway - Catalyst Functions"]
        G1[REST Endpoints<br/>per Function]
    end

    subgraph AUTHZ["🔐 Auth & Governance"]
        A1[Catalyst Authentication<br/>Role-Based Access Control]
        A2[SensitivityFlag Check<br/>POCSO / Juvenile / Financial]
        A3[Audit Logs<br/>PII/ePHI access trail]
    end

    subgraph ORCH["⚙️ Orchestration"]
        O1[Circuits<br/>Workflow Orchestration]
        O2[Signals<br/>Event Bus]
        O3[Job Scheduling<br/>Cron / Job Pools]
    end

    subgraph FUNCS["🧩 Catalyst Functions"]
        F1[chat_service<br/>Advanced I/O<br/>Main orchestrator]
        F2[retrieval_sql<br/>Basic I/O<br/>SQL queries]
        F3[retrieval_vector<br/>Basic I/O<br/>RAG search]
        F4[retrieval_graph<br/>Basic I/O<br/>Graph traversal]
        F5[entity_search<br/>Advanced I/O<br/>Multi-entity search]
        F6[graph_intel<br/>Advanced I/O<br/>Network analysis]
        F7[analytics_service<br/>Advanced I/O<br/>Crime forecasting]
        F8[risk_scoring<br/>Advanced I/O<br/>ML risk models]
        F9[financial_link<br/>Advanced I/O<br/>Transaction analysis]
        F10[audit_service<br/>Advanced I/O<br/>Compliance logging]
        F11[ingestion_event<br/>Event Function<br/>Trigger on insert]
        F12[forecast_cron<br/>Cron Function<br/>Scheduled analytics]
    end

    subgraph AI["🧠 AI / NLP Services"]
        AI1[Claude API<br/>Synthesis + Citation]
        AI2[Zia OCR<br/>FIR / Case Diary Scans]
        AI3[Zia Voice<br/>STT / TTS]
        AI4[Zia Text Analytics<br/>NER, Sentiment]
        AI5[QuickML Knowledge Base<br/>Vector Index / RAG retrieval]
    end

    subgraph DATA["🗄️ Data Layer"]
        D1[(Data Store<br/>CaseMaster, Accused, Victim,<br/>ComplainantDetails,<br/>ArrestSurrender,<br/>ChargesheetDetails,<br/>Act, Section, Lookups)]
        D2[(Extension Tables<br/>Vehicle, Phone, BankAccount,<br/>Transaction, DigitalEvidence,<br/>CCTVMetadata, CallRecord,<br/>CaseDiaryEntry, SensitivityFlag)]
        D3[(Cache<br/>Hot data, analytics results)]
        D4[(Stratus Object Storage<br/>Evidence files, scanned FIRs)]
    end

    subgraph DOCGEN["📄 Document Generation"]
        SB[SmartBrowz<br/>Conversation → PDF export]
    end

    %% User flows
    U1 & U2 & U3 & U4 --> C1
    C1 & C2 & C3 & C4 --> G1
    C5 --> SB

    %% Gateway to Auth
    G1 --> A1
    A1 -->|role verified| F1

    %% Orchestration flows
    F1 --> O1
    O1 --> F2 & F3 & F4

    %% Data access with sensitivity check
    F2 --> D1 & D2
    F3 --> AI5
    F4 --> D1 & D2
    F2 & F3 & F4 --> A2
    A2 --> AI1
    AI1 --> F1
    F1 --> C1
    F1 --> A3

    %% Component-specific flows
    C2 --> F6
    C3 --> F7
    F5 --> D1 & D2
    F6 --> D1 & D2
    F7 --> D1 & D2 & D3
    F8 --> D1 & D2
    F9 --> D1 & D2

    %% Event-driven flows
    F11 -->|on new record insert| O2
    O2 --> F12
    F12 -->|scheduled| D1
    F12 --> F7

    %% Voice and OCR integrations
    C1 -.voice.-> AI3
    C1 -.OCR upload.-> AI2
    AI2 --> D4
    AI4 --> F5

    %% Audit trail
    A3 --> D2

    %% Styling
    style AI1 fill:#d4a5ff,stroke:#6a1b9a
    style A2 fill:#ffcc80,stroke:#e65100
    style A3 fill:#ffcc80,stroke:#e65100
    style D1 fill:#90caf9,stroke:#0d47a1
    style D2 fill:#90caf9,stroke:#0d47a1
    style F1 fill:#a5d6a7,stroke:#2e7d32
    style F2 fill:#fff9c4,stroke:#f57f17
    style F3 fill:#fff9c4,stroke:#f57f17
    style F4 fill:#fff9c4,stroke:#f57f17
```

---

## 📊 Component Interaction Diagram

```mermaid
sequenceDiagram
    participant User
    participant React as React Client
    participant Gateway as API Gateway
    participant Auth as Auth Service
    participant Chat as chat_service
    participant SQL as retrieval_sql
    participant Vector as retrieval_vector
    participant Graph as retrieval_graph
    participant Claude as Claude API
    participant Audit as audit_service
    participant DB as Data Store

    User->>React: Ask investigative question
    React->>Gateway: POST /server/chat_service
    Gateway->>Auth: Verify user role & permissions
    Auth-->>Gateway: Token validated
    
    Gateway->>Chat: Execute chat_service
    
    par Parallel Retrieval
        Chat->>SQL: Fetch case details
        SQL->>DB: Query CaseMaster, Accused
        DB-->>SQL: Return structured data
        SQL-->>Chat: SQL results
    and
        Chat->>Vector: Semantic search
        Vector->>QuickML: Query embeddings
        QuickML-->>Vector: Similar cases
        Vector-->>Chat: Vector results
    and
        Chat->>Graph: Get entity network
        Graph->>DB: Traverse relationships
        DB-->>Graph: Network graph
        Graph-->>Chat: Graph data
    end
    
    Chat->>Claude: Generate response with context
    Claude-->>Chat: Synthesized answer
    
    Chat->>Audit: Log AI interaction
    Audit->>DB: Insert audit record
    
    Chat-->>React: Return response
    React-->>User: Display answer
```

---

## 🗺️ Data Flow Architecture

```mermaid
flowchart LR
    subgraph INPUT["📥 Input Sources"]
        FIR[FIR Documents]
        Voice[Voice Commands]
        Manual[Manual Case Entry]
        CCTV[CCTV Footage]
        CDR[Call Detail Records]
    end

    subgraph INGESTION["⚡ Ingestion Layer"]
        OCR[Zia OCR]
        STT[Zia Speech-to-Text]
        Parser[Data Parser]
        Validator[Schema Validator]
    end

    subgraph STORAGE["💾 Storage Layer"]
        DS[Data Store<br/>29+ Tables]
        FS[File Store<br/>Evidence Files]
        Cache[Cache Layer<br/>Hot Data]
        KB[QuickML KB<br/>Vector Embeddings]
    end

    subgraph PROCESSING["🔄 Processing Layer"]
        NER[Named Entity Recognition]
        Risk[Risk Scoring ML]
        Network[Network Analysis]
        Financial[Financial Pattern Detection]
    end

    subgraph INTELLIGENCE["🧠 Intelligence Layer"]
        RAG[RAG Retrieval]
        Synthesis[AI Synthesis]
        Prediction[Crime Forecasting]
    end

    subgraph OUTPUT["📤 Output Interfaces"]
        Dashboard[Analytics Dashboard]
        ChatUI[AI Chat Interface]
        Map[Crime Hotspot Map]
        Reports[PDF Reports]
        Alerts[Real-time Alerts]
    end

    FIR --> OCR
    Voice --> STT
    Manual --> Parser
    CCTV & CDR --> Parser
    
    OCR & STT & Parser --> Validator
    Validator --> DS
    Validator --> FS
    OCR --> KB
    
    DS --> NER
    DS --> Risk
    DS --> Network
    DS --> Financial
    
    NER --> DS
    Risk --> Cache
    Network --> Cache
    Financial --> Cache
    
    DS --> RAG
    KB --> RAG
    Cache --> RAG
    RAG --> Synthesis
    DS --> Prediction
    
    Synthesis --> ChatUI
    Prediction --> Dashboard
    Cache --> Dashboard
    DS --> Map
    Synthesis --> Reports
    Risk --> Alerts
    Financial --> Alerts
```

---

## 🔐 Security & Compliance Architecture

```mermaid
flowchart TD
    subgraph REQUEST["Incoming Request"]
        R1[User Request<br/>+ Auth Token]
    end

    subgraph AUTH["Authentication Layer"]
        A1{Valid Token?}
        A2[Extract User Role<br/>Investigator/Analyst/Supervisor/Policymaker]
    end

    subgraph RBAC["Role-Based Access Control"]
        B1{Check User Station<br/>Match?}
        B2{Check Sensitivity<br/>Flag}
        B3{POCSO Case?}
        B4{Juvenile Case?}
        B5{Financial Crime?}
    end

    subgraph AUDIT["Audit Trail"]
        C1[Log Access Attempt]
        C2[Log Query Details]
        C3[Log PII/ePHI Access]
        C4[Store in AuditLog Table]
    end

    subgraph DATAACCESS["Data Access Layer"]
        D1[Query Data Store]
        D2[Apply Row-Level<br/>Security]
        D3[Redact Sensitive<br/>Fields if needed]
    end

    subgraph RESPONSE["Response"]
        E1[Return Authorized Data]
        E2[Return Access Denied]
    end

    R1 --> A1
    A1 -->|Yes| A2
    A1 -->|No| E2
    
    A2 --> B1
    B1 -->|Station Match| B2
    B1 -->|Station Mismatch<br/>& Not Supervisor| E2
    
    B2 -->|Has Flag| B3
    B2 -->|No Flag| C1
    
    B3 -->|Yes & Role < Supervisor| E2
    B3 -->|Yes & Role >= Supervisor| B4
    B3 -->|No| B4
    
    B4 -->|Yes & Role < Inspector| E2
    B4 -->|Authorized| B5
    
    B5 -->|Yes & Role < ACP| E2
    B5 -->|Authorized| C1
    
    C1 --> C2
    C2 --> C3
    C3 --> C4
    C4 --> D1
    
    D1 --> D2
    D2 --> D3
    D3 --> E1
    
    style E2 fill:#ffcdd2,stroke:#c62828
    style E1 fill:#c8e6c9,stroke:#2e7d32
    style C4 fill:#fff9c4,stroke:#f57f17
```

---

## 🎯 Implementation Status Map

```mermaid
graph TD
    subgraph PHASE1["Phase 1: Data Layer ✅"]
        P1A[Create 29 Tables<br/>Status: READY]
        P1B[Import CSV Data<br/>Status: READY]
        P1C[Configure FKs<br/>Status: PENDING]
    end

    subgraph PHASE2["Phase 2: Core Functions 🔄"]
        P2A[retrieval_sql<br/>Status: TEMPLATE READY]
        P2B[chat_service<br/>Status: PARTIAL EXPRESS]
        P2C[entity_search<br/>Status: NOT STARTED]
        P2D[retrieval_vector<br/>Status: NOT STARTED]
        P2E[retrieval_graph<br/>Status: NOT STARTED]
    end

    subgraph PHASE3["Phase 3: Intelligence ⏳"]
        P3A[graph_intel<br/>Status: NOT STARTED]
        P3B[analytics_service<br/>Status: NOT STARTED]
        P3C[risk_scoring<br/>Status: NOT STARTED]
        P3D[financial_link<br/>Status: NOT STARTED]
    end

    subgraph PHASE4["Phase 4: Compliance ⏳"]
        P4A[audit_service<br/>Status: NOT STARTED]
        P4B[PII/ePHI Config<br/>Status: NOT STARTED]
        P4C[RBAC Rules<br/>Status: NOT STARTED]
    end

    subgraph PHASE5["Phase 5: Deployment 🎯"]
        P5A[Client Deploy<br/>Status: LOCAL ONLY]
        P5B[Function Deploy<br/>Status: NOT STARTED]
        P5C[Monitoring Setup<br/>Status: NOT STARTED]
    end

    PHASE1 --> PHASE2
    PHASE2 --> PHASE3
    PHASE3 --> PHASE4
    PHASE4 --> PHASE5

    style PHASE1 fill:#c8e6c9,stroke:#2e7d32
    style PHASE2 fill:#fff9c4,stroke:#f57f17
    style PHASE3 fill:#ffcdd2,stroke:#c62828
    style PHASE4 fill:#ffcdd2,stroke:#c62828
    style PHASE5 fill:#ffcdd2,stroke:#c62828
```

---

## 📦 Technology Stack Mapping

```mermaid
mindmap
  root((NETRA Platform))
    Frontend
      React 19
      TypeScript
      Tailwind CSS
      Vite
      Cytoscape.js
      Leaflet
      Recharts
      Motion
    Backend
      Catalyst Functions
      Node.js
      Express during dev
      Catalyst SDK
    AI Services
      Claude API
      Gemini API
      Zia OCR
      Zia Voice
      Zia NER
      QuickML
    Data Layer
      Catalyst Data Store
      29+ SQL Tables
      Catalyst Cache
      Stratus File Store
      QuickML Vector DB
    DevOps
      Catalyst CLI
      Git
      npm/bun
      SmartBrowz PDF
    Security
      Catalyst Auth
      RBAC
      PII/ePHI Flags
      Audit Logs
```

---

## 🔄 Event-Driven Workflows

```mermaid
stateDiagram-v2
    [*] --> NewCaseRegistered
    
    NewCaseRegistered --> DataValidation
    DataValidation --> DataStoreInsert
    
    DataStoreInsert --> TriggerIngestionEvent
    TriggerIngestionEvent --> ParallelProcessing
    
    state ParallelProcessing {
        [*] --> EntityExtraction
        [*] --> RiskScoring
        [*] --> NetworkGraphGen
        [*] --> VectorEmbedding
        
        EntityExtraction --> ProcessingComplete
        RiskScoring --> ProcessingComplete
        NetworkGraphGen --> ProcessingComplete
        VectorEmbedding --> ProcessingComplete
    }
    
    ProcessingComplete --> CacheUpdate
    CacheUpdate --> SendAlerts
    SendAlerts --> AuditLog
    AuditLog --> [*]
    
    state SendAlerts {
        [*] --> CheckThresholds
        CheckThresholds --> HighRiskAlert: Risk > 75
        CheckThresholds --> NoAlert: Risk <= 75
        HighRiskAlert --> NotifySupervisor
        NotifySupervisor --> [*]
        NoAlert --> [*]
    }
```

---

## 📚 Documentation Map

```mermaid
graph LR
    START[👋 Start Here]
    
    START --> QUICK[QUICK_START_GUIDE.md<br/>30-min setup]
    START --> ARCH[ARCHITECTURE_DIAGRAM.md<br/>This document]
    
    QUICK --> SCHEMA[DATASTORE_SCHEMA<br/>_CHECKLIST.md<br/>29 tables]
    QUICK --> TEMPLATES[CATALYST_FUNCTION<br/>_TEMPLATES.md<br/>Code samples]
    
    ARCH --> IMPL[ARCHITECTURE<br/>_IMPLEMENTATION_GUIDE.md<br/>Detailed specs]
    
    IMPL --> ROADMAP[MIGRATION_ROADMAP.md<br/>4-week plan]
    
    SCHEMA --> DEPLOY[Deploy Tables]
    TEMPLATES --> DEPLOY_FUNCS[Deploy Functions]
    
    DEPLOY --> TEST[Test & Iterate]
    DEPLOY_FUNCS --> TEST
    
    TEST --> PROD[Production Release]
    
    style START fill:#4caf50,stroke:#2e7d32,color:#fff
    style QUICK fill:#ff9800,stroke:#e65100,color:#fff
    style PROD fill:#2196f3,stroke:#0d47a1,color:#fff
```

---

## 🎓 Learning Path

**For Backend Developers**:
1. Read `QUICK_START_GUIDE.md` (30 min)
2. Create first 3 tables following guide
3. Implement `retrieval_sql` from `CATALYST_FUNCTION_TEMPLATES.md`
4. Study `ARCHITECTURE_IMPLEMENTATION_GUIDE.md` for Circuits & Signals
5. Build remaining functions incrementally

**For Frontend Developers**:
1. Understand React component structure in `src/components/`
2. Study `src/App.tsx` for state management
3. Create `src/config/api.ts` following `QUICK_START_GUIDE.md`
4. Migrate API calls component by component
5. Test with Catalyst local server

**For Data Engineers**:
1. Review `DATASTORE_SCHEMA_CHECKLIST.md` thoroughly
2. Create all 29 tables in Catalyst Console
3. Import CSV data following dependency order
4. Configure Foreign Keys (second pass)
5. Set up PII/ePHI flags

**For DevOps Engineers**:
1. Set up Catalyst CLI and authentication
2. Configure CI/CD pipeline with `catalyst deploy`
3. Set up monitoring and alerting
4. Configure environment variables
5. Plan production rollout strategy

---

## 🆘 Quick Reference

### **Key Commands**
```bash
# Data Store
catalyst ds:import <csv> --table <name>
catalyst ds:query "SELECT * FROM CaseMaster LIMIT 5"

# Functions
catalyst functions:create <name> --type <type>
catalyst deploy
catalyst function:invoke <name> --data '{}'

# Local Development
catalyst local:start
catalyst logs --function <name> --follow

# Project Management
catalyst init
catalyst login
catalyst status
```

### **Key Files**
- `.catalystrc` - Project configuration
- `catalyst.json` - Deployment manifest
- `functions/*/catalyst-config.json` - Function settings
- `src/config/api.ts` - API configuration (create this)

### **Key URLs**
- Catalyst Console: https://console.catalyst.zoho.com
- Deployed App: https://netra-ksp-<project-id>.catalyst.zoho.com
- Documentation: https://docs.catalyst.zoho.com

---

**Version**: 1.0  
**Last Updated**: 2026-07-22  
**Maintainer**: KSP NETRA Team
