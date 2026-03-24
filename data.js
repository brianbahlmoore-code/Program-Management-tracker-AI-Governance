// ════════════════════════════════════════════════════
//  AI-ENABLED IT GOVERNANCE AUTOMATION PROGRAM — DATA
// ════════════════════════════════════════════════════

const PROGRAM = {
  name: "AI-Enabled IT Governance Automation Program",
  id: "AIGOV-2025",
  start: "2025-01-06",
  end: "2025-07-04",
  sponsor: "CIO / CISO",
  manager: "Brian A.",
  phase: "Build",
  health: "amber",
  budget: { baseline: 485000, forecast: 512000, actual: 198400 },
  completionPct: 41
};

const WORKSTREAMS = [
  { id:"WS0", code:"PG",  name:"Program Governance & Foundations", color:"#f59e0b", icon:"🏛️",  tasks:24, complete:18, rag:"green"  },
  { id:"WS1", code:"PSI", name:"Project Status Intelligence",        color:"#3b82f6", icon:"🧠",  tasks:20, complete:9,  rag:"amber"  },
  { id:"WS2", code:"CCA", name:"Compliance Completeness Auto-Scoring",color:"#8b5cf6",icon:"✅",  tasks:20, complete:7,  rag:"amber"  },
  { id:"WS3", code:"VCA", name:"Vendor Contract & SLA Risk Analysis", color:"#10b981",icon:"📄",  tasks:20, complete:5,  rag:"red"    }
];

const STATUSES = ["Backlog","Defined","Approved","In Development","In Review","Governance Approval","Ready for Production","Deployed","Monitoring","Closed"];

const TASKS = [
  // WS0 – Governance
  {id:"PG-001",ws:0,epic:"Program Initiation",name:"Define Program Charter",status:"Closed",priority:"Critical",rag:"green",owner:"Brian A.",dept:"PMO",govStage:"Initiation",budgetFC:8000,slaImpact:false,compImpact:true,autoComplexity:"Low",aiScore:null,approvalReq:true,execVis:true,deps:[],month:1,duration:2,progress:100},
  {id:"PG-002",ws:0,epic:"Program Initiation",name:"Define Success Metrics & KPIs",status:"Closed",priority:"Critical",rag:"green",owner:"Sarah K.",dept:"PMO",govStage:"Initiation",budgetFC:4000,slaImpact:false,compImpact:true,autoComplexity:"Low",aiScore:null,approvalReq:false,execVis:true,deps:["PG-001"],month:1,duration:2,progress:100},
  {id:"PG-003",ws:0,epic:"Program Initiation",name:"Identify Stakeholders & RACI",status:"Closed",priority:"High",rag:"green",owner:"Brian A.",dept:"PMO",govStage:"Initiation",budgetFC:3000,slaImpact:false,compImpact:false,autoComplexity:"Low",aiScore:null,approvalReq:false,execVis:false,deps:["PG-001"],month:1,duration:1,progress:100},
  {id:"PG-004",ws:0,epic:"Program Initiation",name:"Establish Steering Committee Cadence",status:"Closed",priority:"High",rag:"green",owner:"CIO Office",dept:"Executive",govStage:"Initiation",budgetFC:2000,slaImpact:false,compImpact:false,autoComplexity:"Low",aiScore:null,approvalReq:true,execVis:true,deps:["PG-003"],month:1,duration:1,progress:100},
  {id:"PG-005",ws:0,epic:"Program Initiation",name:"Define Risk Appetite & Escalation Model",status:"Closed",priority:"Critical",rag:"green",owner:"Risk Team",dept:"Risk",govStage:"Initiation",budgetFC:5000,slaImpact:true,compImpact:true,autoComplexity:"Low",aiScore:null,approvalReq:true,execVis:true,deps:["PG-003"],month:1,duration:2,progress:100},
  {id:"PG-011",ws:0,epic:"Governance Framework",name:"Define AI Governance Policy",status:"Closed",priority:"Critical",rag:"green",owner:"Compliance",dept:"Compliance",govStage:"Design",budgetFC:9000,slaImpact:false,compImpact:true,autoComplexity:"Low",aiScore:null,approvalReq:true,execVis:true,deps:["PG-005"],month:2,duration:3,progress:100},
  {id:"PG-012",ws:0,epic:"Governance Framework",name:"Define Data Classification & Handling Rules",status:"Closed",priority:"Critical",rag:"green",owner:"CISO",dept:"Security",govStage:"Design",budgetFC:6000,slaImpact:false,compImpact:true,autoComplexity:"Low",aiScore:null,approvalReq:true,execVis:false,deps:["PG-011"],month:2,duration:2,progress:100},
  {id:"PG-013",ws:0,epic:"Governance Framework",name:"Define Human-in-the-Loop Approval Criteria",status:"Closed",priority:"High",rag:"green",owner:"Compliance",dept:"Compliance",govStage:"Design",budgetFC:4000,slaImpact:false,compImpact:true,autoComplexity:"Medium",aiScore:null,approvalReq:true,execVis:false,deps:["PG-011"],month:2,duration:2,progress:100},
  {id:"PG-014",ws:0,epic:"Governance Framework",name:"Define Model Validation Standards",status:"Approved",priority:"High",rag:"amber",owner:"AI Team",dept:"IT",govStage:"Design",budgetFC:5000,slaImpact:false,compImpact:true,autoComplexity:"High",aiScore:null,approvalReq:true,execVis:true,deps:["PG-011"],month:2,duration:3,progress:60},
  {id:"PG-015",ws:0,epic:"Governance Framework",name:"Define Prompt Version Control Process",status:"In Development",priority:"Medium",rag:"green",owner:"AI Team",dept:"IT",govStage:"Design",budgetFC:3000,slaImpact:false,compImpact:false,autoComplexity:"Medium",aiScore:null,approvalReq:false,execVis:false,deps:["PG-014"],month:3,duration:2,progress:40},
  {id:"PG-021",ws:0,epic:"Tech Environment",name:"n8n Environment Setup (Dev/Test/Prod)",status:"Closed",priority:"Critical",rag:"green",owner:"DevOps",dept:"IT",govStage:"Build",budgetFC:15000,slaImpact:true,compImpact:false,autoComplexity:"High",aiScore:null,approvalReq:false,execVis:false,deps:["PG-012"],month:1,duration:3,progress:100},
  {id:"PG-022",ws:0,epic:"Tech Environment",name:"Secrets & Credential Management",status:"Closed",priority:"Critical",rag:"green",owner:"CISO",dept:"Security",govStage:"Build",budgetFC:7000,slaImpact:true,compImpact:true,autoComplexity:"Medium",aiScore:null,approvalReq:true,execVis:false,deps:["PG-021"],month:2,duration:2,progress:100},
  {id:"PG-023",ws:0,epic:"Tech Environment",name:"Logging & Audit Trail Framework",status:"Closed",priority:"High",rag:"green",owner:"DevOps",dept:"IT",govStage:"Build",budgetFC:8000,slaImpact:false,compImpact:true,autoComplexity:"Medium",aiScore:null,approvalReq:false,execVis:false,deps:["PG-021"],month:2,duration:2,progress:100},
  {id:"PG-024",ws:0,epic:"Tech Environment",name:"API Integration Standards",status:"In Development",priority:"High",rag:"amber",owner:"DevOps",dept:"IT",govStage:"Build",budgetFC:6000,slaImpact:true,compImpact:false,autoComplexity:"Medium",aiScore:null,approvalReq:false,execVis:false,deps:["PG-022"],month:2,duration:3,progress:70},
  {id:"PG-025",ws:0,epic:"Tech Environment",name:"OpenAI Model Configuration",status:"In Development",priority:"High",rag:"green",owner:"AI Team",dept:"IT",govStage:"Build",budgetFC:12000,slaImpact:false,compImpact:false,autoComplexity:"High",aiScore:null,approvalReq:true,execVis:true,deps:["PG-022"],month:2,duration:3,progress:65},
  // WS1 – Project Status Intelligence
  {id:"PSI-001",ws:1,epic:"Requirements & Design",name:"Identify Status Report Sources",status:"Closed",priority:"High",rag:"green",owner:"Mark T.",dept:"PMO",govStage:"Design",budgetFC:5000,slaImpact:false,compImpact:false,autoComplexity:"Low",aiScore:92,approvalReq:false,execVis:false,deps:["PG-024"],month:2,duration:2,progress:100},
  {id:"PSI-002",ws:1,epic:"Requirements & Design",name:"Define Risk Indicators (Schedule/Budget/Deps)",status:"Closed",priority:"Critical",rag:"green",owner:"Risk Team",dept:"Risk",govStage:"Design",budgetFC:6000,slaImpact:true,compImpact:false,autoComplexity:"Medium",aiScore:88,approvalReq:true,execVis:true,deps:["PSI-001"],month:2,duration:2,progress:100},
  {id:"PSI-003",ws:1,epic:"Requirements & Design",name:"Define Risk Scoring Methodology (RAG)",status:"Closed",priority:"Critical",rag:"green",owner:"Risk Team",dept:"Risk",govStage:"Design",budgetFC:7000,slaImpact:true,compImpact:false,autoComplexity:"High",aiScore:85,approvalReq:true,execVis:true,deps:["PSI-002"],month:2,duration:2,progress:100},
  {id:"PSI-011",ws:1,epic:"Data Integration",name:"Build n8n Data Ingestion Workflows",status:"In Development",priority:"Critical",rag:"amber",owner:"Dev Team",dept:"IT",govStage:"Build",budgetFC:18000,slaImpact:true,compImpact:false,autoComplexity:"High",aiScore:null,approvalReq:false,execVis:false,deps:["PG-024","PSI-003"],month:3,duration:4,progress:55},
  {id:"PSI-012",ws:1,epic:"Data Integration",name:"Normalize Status Report Inputs",status:"In Development",priority:"High",rag:"amber",owner:"Dev Team",dept:"IT",govStage:"Build",budgetFC:10000,slaImpact:false,compImpact:false,autoComplexity:"High",aiScore:null,approvalReq:false,execVis:false,deps:["PSI-011"],month:3,duration:3,progress:30},
  {id:"PSI-013",ws:1,epic:"Data Integration",name:"Implement Data Cleaning & Validation",status:"Defined",priority:"Medium",rag:"green",owner:"Dev Team",dept:"IT",govStage:"Build",budgetFC:8000,slaImpact:false,compImpact:true,autoComplexity:"Medium",aiScore:null,approvalReq:false,execVis:false,deps:["PSI-012"],month:4,duration:2,progress:0},
  {id:"PSI-021",ws:1,epic:"AI Risk Analysis Engine",name:"Develop Prompt for Risk Extraction",status:"In Review",priority:"Critical",rag:"amber",owner:"AI Team",dept:"IT",govStage:"Build",budgetFC:14000,slaImpact:true,compImpact:true,autoComplexity:"High",aiScore:79,approvalReq:true,execVis:true,deps:["PSI-012"],month:3,duration:3,progress:80},
  {id:"PSI-022",ws:1,epic:"AI Risk Analysis Engine",name:"Develop Structured JSON Risk Output Schema",status:"In Development",priority:"High",rag:"green",owner:"AI Team",dept:"IT",govStage:"Build",budgetFC:8000,slaImpact:false,compImpact:false,autoComplexity:"High",aiScore:82,approvalReq:false,execVis:false,deps:["PSI-021"],month:3,duration:2,progress:60},
  {id:"PSI-023",ws:1,epic:"AI Risk Analysis Engine",name:"Implement Risk Scoring Logic",status:"Defined",priority:"Critical",rag:"green",owner:"Dev Team",dept:"IT",govStage:"Build",budgetFC:12000,slaImpact:true,compImpact:true,autoComplexity:"High",aiScore:null,approvalReq:true,execVis:true,deps:["PSI-022"],month:4,duration:3,progress:0},
  {id:"PSI-024",ws:1,epic:"AI Risk Analysis Engine",name:"Validate Risk Accuracy (Sampling Tests)",status:"Backlog",priority:"High",rag:"green",owner:"QA",dept:"IT",govStage:"Test",budgetFC:9000,slaImpact:false,compImpact:true,autoComplexity:"Medium",aiScore:null,approvalReq:true,execVis:false,deps:["PSI-023"],month:5,duration:2,progress:0},
  {id:"PSI-031",ws:1,epic:"Automation & Escalation",name:"Configure Auto-Notifications for High Risk",status:"Backlog",priority:"High",rag:"green",owner:"Dev Team",dept:"IT",govStage:"Build",budgetFC:7000,slaImpact:true,compImpact:false,autoComplexity:"Medium",aiScore:null,approvalReq:false,execVis:false,deps:["PSI-023"],month:5,duration:2,progress:0},
  {id:"PSI-041",ws:1,epic:"Testing & Deployment",name:"UAT with Project Managers",status:"Backlog",priority:"Critical",rag:"green",owner:"PMO",dept:"PMO",govStage:"Test",budgetFC:8000,slaImpact:true,compImpact:true,autoComplexity:"Low",aiScore:null,approvalReq:true,execVis:true,deps:["PSI-024"],month:5,duration:3,progress:0},
  {id:"PSI-042",ws:1,epic:"Testing & Deployment",name:"Deploy to Production",status:"Backlog",priority:"Critical",rag:"green",owner:"DevOps",dept:"IT",govStage:"Deploy",budgetFC:5000,slaImpact:true,compImpact:true,autoComplexity:"Low",aiScore:null,approvalReq:true,execVis:true,deps:["PSI-041"],month:6,duration:1,progress:0},
  // WS2 – Compliance Completeness
  {id:"CCA-001",ws:2,epic:"Control Framework Definition",name:"Define Applicable Control Framework",status:"Closed",priority:"Critical",rag:"green",owner:"Compliance",dept:"Compliance",govStage:"Design",budgetFC:8000,slaImpact:false,compImpact:true,autoComplexity:"Low",aiScore:null,approvalReq:true,execVis:true,deps:["PG-011"],month:2,duration:2,progress:100},
  {id:"CCA-002",ws:2,epic:"Control Framework Definition",name:"Map Controls to Evidence Requirements",status:"Closed",priority:"Critical",rag:"green",owner:"Compliance",dept:"Compliance",govStage:"Design",budgetFC:10000,slaImpact:false,compImpact:true,autoComplexity:"Medium",aiScore:null,approvalReq:true,execVis:false,deps:["CCA-001"],month:2,duration:3,progress:100},
  {id:"CCA-003",ws:2,epic:"Control Framework Definition",name:"Define Scoring Scale (0–100)",status:"Closed",priority:"High",rag:"green",owner:"Compliance",dept:"Compliance",govStage:"Design",budgetFC:4000,slaImpact:false,compImpact:true,autoComplexity:"Low",aiScore:null,approvalReq:false,execVis:false,deps:["CCA-002"],month:2,duration:1,progress:100},
  {id:"CCA-011",ws:2,epic:"Evidence Collection",name:"Build n8n Evidence Ingestion Workflow",status:"In Development",priority:"Critical",rag:"amber",owner:"Dev Team",dept:"IT",govStage:"Build",budgetFC:16000,slaImpact:true,compImpact:true,autoComplexity:"High",aiScore:null,approvalReq:false,execVis:false,deps:["PG-024","CCA-002"],month:3,duration:4,progress:40},
  {id:"CCA-012",ws:2,epic:"Evidence Collection",name:"Implement File Parsing & Text Extraction",status:"Defined",priority:"High",rag:"amber",owner:"Dev Team",dept:"IT",govStage:"Build",budgetFC:12000,slaImpact:false,compImpact:true,autoComplexity:"High",aiScore:null,approvalReq:false,execVis:false,deps:["CCA-011"],month:4,duration:3,progress:0},
  {id:"CCA-021",ws:2,epic:"AI Compliance Scoring Engine",name:"Develop Evidence Classification Prompt",status:"In Development",priority:"Critical",rag:"amber",owner:"AI Team",dept:"IT",govStage:"Build",budgetFC:13000,slaImpact:false,compImpact:true,autoComplexity:"High",aiScore:74,approvalReq:true,execVis:true,deps:["CCA-012"],month:4,duration:3,progress:25},
  {id:"CCA-022",ws:2,epic:"AI Compliance Scoring Engine",name:"Develop Gap Detection Prompt",status:"Backlog",priority:"High",rag:"amber",owner:"AI Team",dept:"IT",govStage:"Build",budgetFC:10000,slaImpact:false,compImpact:true,autoComplexity:"High",aiScore:null,approvalReq:true,execVis:true,deps:["CCA-021"],month:4,duration:3,progress:0},
  {id:"CCA-031",ws:2,epic:"Remediation Workflow",name:"Auto-Create Remediation Tasks",status:"Backlog",priority:"High",rag:"green",owner:"Dev Team",dept:"IT",govStage:"Build",budgetFC:9000,slaImpact:true,compImpact:true,autoComplexity:"Medium",aiScore:null,approvalReq:false,execVis:false,deps:["CCA-022"],month:5,duration:2,progress:0},
  {id:"CCA-041",ws:2,epic:"Validation & Hardening",name:"Perform Sampling vs Manual Audit Baseline",status:"Backlog",priority:"Critical",rag:"green",owner:"Audit",dept:"Compliance",govStage:"Test",budgetFC:11000,slaImpact:false,compImpact:true,autoComplexity:"Medium",aiScore:null,approvalReq:true,execVis:true,deps:["CCA-031"],month:5,duration:3,progress:0},
  {id:"CCA-042",ws:2,epic:"Validation & Hardening",name:"Deploy Compliance Scoring to Production",status:"Backlog",priority:"Critical",rag:"green",owner:"DevOps",dept:"IT",govStage:"Deploy",budgetFC:5000,slaImpact:true,compImpact:true,autoComplexity:"Low",aiScore:null,approvalReq:true,execVis:true,deps:["CCA-041"],month:6,duration:1,progress:0},
  // WS3 – Vendor Contract & SLA
  {id:"VCA-001",ws:3,epic:"Contract Framework",name:"Define Risk Categories (Financial/SLA/Security/Legal)",status:"Closed",priority:"Critical",rag:"green",owner:"Legal",dept:"Legal",govStage:"Design",budgetFC:7000,slaImpact:true,compImpact:true,autoComplexity:"Low",aiScore:null,approvalReq:true,execVis:true,deps:["PG-011"],month:2,duration:2,progress:100},
  {id:"VCA-002",ws:3,epic:"Contract Framework",name:"Define Clause Classification Model",status:"Closed",priority:"High",rag:"green",owner:"Legal",dept:"Legal",govStage:"Design",budgetFC:8000,slaImpact:false,compImpact:false,autoComplexity:"High",aiScore:null,approvalReq:false,execVis:false,deps:["VCA-001"],month:2,duration:3,progress:100},
  {id:"VCA-003",ws:3,epic:"Contract Framework",name:"Define Vendor Risk Scoring Matrix",status:"In Development",priority:"Critical",rag:"red",owner:"Risk Team",dept:"Risk",govStage:"Design",budgetFC:6000,slaImpact:true,compImpact:true,autoComplexity:"High",aiScore:null,approvalReq:true,execVis:true,deps:["VCA-002"],month:3,duration:3,progress:35},
  {id:"VCA-011",ws:3,epic:"Contract Data Integration",name:"Build Contract Upload Portal",status:"In Development",priority:"High",rag:"red",owner:"Dev Team",dept:"IT",govStage:"Build",budgetFC:15000,slaImpact:true,compImpact:false,autoComplexity:"High",aiScore:null,approvalReq:false,execVis:false,deps:["PG-024","VCA-002"],month:3,duration:4,progress:20},
  {id:"VCA-012",ws:3,epic:"Contract Data Integration",name:"Implement Text Extraction Workflow",status:"Defined",priority:"High",rag:"red",owner:"Dev Team",dept:"IT",govStage:"Build",budgetFC:12000,slaImpact:false,compImpact:false,autoComplexity:"High",aiScore:null,approvalReq:false,execVis:false,deps:["VCA-011"],month:4,duration:3,progress:0},
  {id:"VCA-021",ws:3,epic:"AI Clause Analysis Engine",name:"Develop Clause Classification Prompt",status:"Backlog",priority:"Critical",rag:"amber",owner:"AI Team",dept:"IT",govStage:"Build",budgetFC:14000,slaImpact:true,compImpact:true,autoComplexity:"High",aiScore:null,approvalReq:true,execVis:true,deps:["VCA-012"],month:4,duration:3,progress:0},
  {id:"VCA-022",ws:3,epic:"AI Clause Analysis Engine",name:"Develop SLA Obligation Extraction Logic",status:"Backlog",priority:"High",rag:"amber",owner:"AI Team",dept:"IT",govStage:"Build",budgetFC:11000,slaImpact:true,compImpact:false,autoComplexity:"High",aiScore:null,approvalReq:false,execVis:false,deps:["VCA-021"],month:5,duration:3,progress:0},
  {id:"VCA-031",ws:3,epic:"Vendor Governance Automation",name:"Create Vendor Risk Dashboard",status:"Backlog",priority:"High",rag:"amber",owner:"Dev Team",dept:"IT",govStage:"Build",budgetFC:9000,slaImpact:true,compImpact:true,autoComplexity:"Medium",aiScore:null,approvalReq:false,execVis:true,deps:["VCA-022"],month:5,duration:2,progress:0},
  {id:"VCA-041",ws:3,epic:"Validation & Production",name:"Legal Review of AI Analysis",status:"Backlog",priority:"Critical",rag:"amber",owner:"Legal",dept:"Legal",govStage:"Test",budgetFC:12000,slaImpact:true,compImpact:true,autoComplexity:"Low",aiScore:null,approvalReq:true,execVis:true,deps:["VCA-031"],month:5,duration:3,progress:0},
  {id:"VCA-042",ws:3,epic:"Validation & Production",name:"Deploy Vendor Analysis to Production",status:"Backlog",priority:"Critical",rag:"amber",owner:"DevOps",dept:"IT",govStage:"Deploy",budgetFC:5000,slaImpact:true,compImpact:true,autoComplexity:"Low",aiScore:null,approvalReq:true,execVis:true,deps:["VCA-041"],month:6,duration:1,progress:0}
];

const RISKS = [
  {id:"RSK-001",category:"AI Accuracy",title:"Low RAG model confidence on complex projects",likelihood:4,impact:5,rag:"red",ws:1,mitigation:"Implement human review loop for scores <70%",owner:"AI Team",status:"Open",date:"2025-02-10"},
  {id:"RSK-002",category:"Data Quality",title:"Incomplete status report inputs from PMs",likelihood:4,impact:4,rag:"red",ws:1,mitigation:"Define mandatory fields; automated validation",owner:"PMO",status:"Open",date:"2025-02-15"},
  {id:"RSK-003",category:"Compliance",title:"Evidence mapping incomplete for ISO 27001 controls",likelihood:3,impact:5,rag:"red",ws:2,mitigation:"Engage external compliance advisor",owner:"Compliance",status:"Open",date:"2025-02-20"},
  {id:"RSK-004",category:"Legal",title:"AI contract analysis not legally validated",likelihood:4,impact:5,rag:"red",ws:3,mitigation:"Legal sign-off gate before production",owner:"Legal",status:"Open",date:"2025-02-22"},
  {id:"RSK-005",category:"Technical",title:"n8n workflow instability in production",likelihood:2,impact:4,rag:"amber",ws:0,mitigation:"Implement retry logic & monitoring alerts",owner:"DevOps",status:"Open",date:"2025-02-05"},
  {id:"RSK-006",category:"Budget",title:"OpenAI API costs exceeding forecast",likelihood:3,impact:3,rag:"amber",ws:1,mitigation:"Implement token budgeting; batch processing",owner:"AI Team",status:"Monitoring",date:"2025-01-28"},
  {id:"RSK-007",category:"Resource",title:"Key AI engineer departure risk",likelihood:2,impact:5,rag:"amber",ws:0,mitigation:"Cross-train 2 backup engineers; document prompts",owner:"HR",status:"Monitoring",date:"2025-02-01"},
  {id:"RSK-008",category:"Vendor",title:"Critical SLAs not captured in existing contracts",likelihood:3,impact:4,rag:"amber",ws:3,mitigation:"Manual contract review for top 20 vendors",owner:"Legal",status:"Open",date:"2025-02-25"},
  {id:"RSK-009",category:"Schedule",title:"WS3 delayed by 3 weeks due to legal review bandwidth",likelihood:4,impact:3,rag:"amber",ws:3,mitigation:"Add secondary legal resource; prioritize critical vendors",owner:"Legal",status:"Open",date:"2025-02-28"},
  {id:"RSK-010",category:"Integration",title:"API rate limits impacting data ingestion throughput",likelihood:2,impact:3,rag:"green",ws:1,mitigation:"Implement exponential backoff; off-peak scheduling",owner:"DevOps",status:"Monitoring",date:"2025-01-20"},
  {id:"RSK-011",category:"Compliance",title:"GDPR data handling for vendor contract text",likelihood:2,impact:4,rag:"green",ws:3,mitigation:"Data anonymization layer before AI processing",owner:"CISO",status:"Mitigated",date:"2025-01-25"},
  {id:"RSK-012",category:"Governance",title:"Steering committee quorum issues",likelihood:1,impact:3,rag:"green",ws:0,mitigation:"Delegate approval authority to deputies",owner:"PMO",status:"Mitigated",date:"2025-01-15"}
];

const DECISIONS = [
  {date:"2025-02-28",title:"Approve RAG Scoring Methodology v1.2",desc:"Steering committee approved 3-tier RAG model with 0.7 confidence threshold for high-risk escalations.",tags:["PSI","Governance","AI"],dot:"#3b82f6",impact:"High"},
  {date:"2025-02-21",title:"Legal AI Review Gate Added",desc:"Legal mandated full review of WS3 AI outputs before any production deployment. Gate added to workflow.",tags:["VCA","Legal","Governance"],dot:"#ec4899",impact:"High"},
  {date:"2025-02-14",title:"OpenAI GPT-4o Selected as Primary Model",desc:"Evaluated GPT-4o vs Claude 3.5; selected GPT-4o for structured JSON output reliability.",tags:["AI","Technical"],dot:"#8b5cf6",impact:"Medium"},
  {date:"2025-02-07",title:"ISO 27001 Selected as Primary Control Framework",desc:"Compliance team selected ISO 27001 + ITGC as baseline for WS2 compliance scoring.",tags:["CCA","Compliance"],dot:"#10b981",impact:"High"},
  {date:"2025-01-31",title:"n8n Self-Hosted Deployment Approved",desc:"Cloud-hosted n8n rejected due to data classification requirements. Self-hosted approved on internal infra.",tags:["Technical","Security"],dot:"#f59e0b",impact:"Medium"},
  {date:"2025-01-17",title:"Program Charter Signed",desc:"Charter signed by CIO, CISO, and CFO. Program officially initiated with $485K baseline budget.",tags:["Governance","Executive"],dot:"#06b6d4",impact:"High"}
];

const MILESTONES = [
  {id:"MS-01",name:"Program Kick-off",month:1,week:1,ws:"All",status:"Closed"},
  {id:"MS-02",name:"Governance Framework Approved",month:2,week:2,ws:"WS0",status:"Closed"},
  {id:"MS-03",name:"n8n Infra Live",month:2,week:3,ws:"WS0",status:"Closed"},
  {id:"MS-04",name:"WS1 Data Ingestion Ready",month:3,week:4,ws:"WS1",status:"In Development"},
  {id:"MS-05",name:"WS2 Evidence Ingestion Ready",month:4,week:2,ws:"WS2",status:"Backlog"},
  {id:"MS-06",name:"WS3 Contract Portal Live",month:4,week:3,ws:"WS3",status:"In Development"},
  {id:"MS-07",name:"Stage Gate Review 1 (Mid-Point)",month:4,week:4,ws:"All",status:"Backlog"},
  {id:"MS-08",name:"WS1 AI Engine to Production",month:5,week:4,ws:"WS1",status:"Backlog"},
  {id:"MS-09",name:"WS2 Compliance Scoring Live",month:6,week:2,ws:"WS2",status:"Backlog"},
  {id:"MS-10",name:"WS3 Vendor Risk Analysis Live",month:6,week:3,ws:"WS3",status:"Backlog"},
  {id:"MS-11",name:"Program Completion & ROI Report",month:6,week:4,ws:"All",status:"Backlog"}
];

const KPIS = [
  {name:"AI Model Accuracy",unit:"%",target:85,current:79,ws:"WS1",trend:"up"},
  {name:"Compliance Score Completeness",unit:"%",target:90,current:42,ws:"WS2",trend:"up"},
  {name:"Vendor Contracts Analyzed",unit:"",target:150,current:12,ws:"WS3",trend:"up"},
  {name:"Risk Escalations Auto-Detected",unit:"",target:50,current:23,ws:"WS1",trend:"up"},
  {name:"Automation Uptime",unit:"%",target:99,current:97.2,ws:"All",trend:"stable"},
  {name:"FTE Hours Saved (Monthly)",unit:"hrs",target:200,current:67,ws:"All",trend:"up"},
  {name:"Avg Remediation SLA (days)",unit:"d",target:5,current:8.4,ws:"WS2",trend:"down"},
  {name:"Budget Burn Rate",unit:"%",target:45,current:41,ws:"All",trend:"stable"}
];

const AUTOMATION_PIPELINES = [
  {
    id:"AP-1", name:"Risk Detection Pipeline", ws:"WS1",
    steps:[
      {icon:"📊",label:"Data Source",sub:"Jira / MS Project / Email"},
      {icon:"⚙️",label:"n8n Trigger",sub:"Scheduled / Webhook"},
      {icon:"🔀",label:"Transform",sub:"Normalize & Clean"},
      {icon:"🤖",label:"OpenAI GPT-4o",sub:"Risk Extraction Prompt"},
      {icon:"📋",label:"JSON Schema",sub:"Structured Output"},
      {icon:"🔴",label:"Risk Score",sub:"RAG Classification"},
      {icon:"📢",label:"Alert / Escalation",sub:"Teams / Email"},
      {icon:"📈",label:"Dashboard",sub:"Live Update"}
    ]
  },
  {
    id:"AP-2", name:"Compliance Scoring Pipeline", ws:"WS2",
    steps:[
      {icon:"📁",label:"Evidence Source",sub:"SharePoint / Jira / Logs"},
      {icon:"⚙️",label:"n8n Trigger",sub:"Scheduled"},
      {icon:"📝",label:"Parse & Extract",sub:"Text / File"},
      {icon:"🤖",label:"OpenAI GPT-4o",sub:"Classification Prompt"},
      {icon:"📊",label:"Score Engine",sub:"0–100 Completeness"},
      {icon:"⚠️",label:"Gap Detection",sub:"Auto-Flag"},
      {icon:"✅",label:"Remediation Task",sub:"Auto-Created"},
      {icon:"📈",label:"Dashboard",sub:"Compliance Readiness"}
    ]
  },
  {
    id:"AP-3", name:"Contract Analysis Pipeline", ws:"WS3",
    steps:[
      {icon:"📄",label:"Contract Upload",sub:"Portal / API"},
      {icon:"⚙️",label:"n8n Trigger",sub:"On Upload"},
      {icon:"🔍",label:"Text Extraction",sub:"PDF / DOCX"},
      {icon:"🤖",label:"OpenAI GPT-4o",sub:"Clause Analysis Prompt"},
      {icon:"⚖️",label:"Risk Matrix",sub:"SLA / Legal / Financial"},
      {icon:"🚨",label:"High-Risk Flag",sub:"Auto-Escalate"},
      {icon:"📊",label:"Vendor Dashboard",sub:"Risk Score Update"},
      {icon:"📋",label:"Quarterly Report",sub:"Auto-Generated"}
    ]
  }
];

function getTasksByStatus(status){ return TASKS.filter(t=>t.status===status); }
function getTasksByWS(ws){ return TASKS.filter(t=>t.ws===ws); }
function getOpenRisks(){ return RISKS.filter(r=>r.status==="Open"); }
function getProgramCompletion(){ const done=TASKS.filter(t=>["Closed","Deployed","Monitoring"].includes(t.status)).length; return Math.round(done/TASKS.length*100); }
function getBudgetVariance(){ const {baseline,forecast}=PROGRAM.budget; return Math.round((forecast-baseline)/baseline*100); }
