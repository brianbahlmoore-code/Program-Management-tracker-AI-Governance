// ════════════════════════════════════════════════════
//  AI-ENABLED IT GOVERNANCE TRACKER — APP LOGIC
// ════════════════════════════════════════════════════

let activeView = 'dashboard';
let activeTaskModal = null;

// ─── NAVIGATION ──────────────────────────────────────
function navigate(viewId) {
    document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    const v = document.getElementById('view-' + viewId);
    if (v) v.classList.add('active');
    const n = document.getElementById('nav-' + viewId);
    if (n) n.classList.add('active');
    activeView = viewId;
    if (viewId === 'board') renderBoard();
    if (viewId === 'gantt') renderGantt();
    if (viewId === 'wbs') renderWBS();
    if (viewId === 'risks') renderRisks();
    if (viewId === 'automation') renderAutomation();
}

// ─── STATUS CLASS HELPER ──────────────────────────────
function statusClass(s) {
    const map = {
        'Backlog': 'backlog', 'Defined': 'defined', 'Approved': 'approved',
        'In Development': 'development', 'In Review': 'review',
        'Governance Approval': 'governance', 'Ready for Production': 'ready',
        'Deployed': 'deployed', 'Monitoring': 'monitoring', 'Closed': 'closed'
    };
    return 'status-' + (map[s] || 'backlog');
}

function priorityClass(p) {
    return 'priority-' + p.toLowerCase();
}

function ragClass(r) { return 'rag-' + r; }

function wsClass(ws) { return 'ws-' + ws; }

function wsName(ws) {
    const names = ['Program Gov.', 'WS1: PSI', 'WS2: CCA', 'WS3: VCA'];
    return names[ws] || 'Unknown';
}

// ─── TICKER ──────────────────────────────────────────
function buildTicker() {
    const items = [
        { label: 'RSK-001', text: 'High-risk: AI confidence below threshold on 3 projects' },
        { label: 'PSI-021', text: 'Risk prompt review pending — 2 reviewers assigned' },
        { label: 'WS3', text: 'Vendor analysis delayed +3 weeks (legal bandwidth)' },
        { label: 'BUDGET', text: 'Forecast variance +5.6% — steering committee notified' },
        { label: 'MS-04', text: 'WS1 Data Ingestion milestone at risk — 55% complete' },
        { label: 'AUTO', text: 'n8n sent 23 risk alerts this week — 18 actioned' },
        { label: 'KPI', text: 'AI accuracy trending up: 74% → 79% this sprint' }
    ];
    const doubled = [...items, ...items];
    return '<div class="ticker-inner">' +
        doubled.map(i => `<span class="ticker-item"><span>${i.label}</span>${i.text}</span>`).join('') +
        '</div>';
}

// ─── DASHBOARD ───────────────────────────────────────
function renderDashboard() {
    const comp = getProgramCompletion();
    const bv = getBudgetVariance();
    const openRisks = getOpenRisks().length;

    document.getElementById('ticker-zone').innerHTML = buildTicker();

    // Timeline strip
    const months = ['Jan 2025', 'Feb 2025', 'Mar 2025', 'Apr 2025', 'May 2025', 'Jun 2025'];
    const mTasks = [24, 18, 15, 12, 9, 6];
    const mMs = [2, 2, 1, 2, 2, 2];
    document.getElementById('timeline-strip').innerHTML = months.map((m, i) => {
        const isCurrent = i === 2;
        return `<div style="flex:1;padding:12px 8px;text-align:center;font-size:11px;border-right:1px solid var(--border);cursor:pointer;${isCurrent ? 'background:rgba(59,130,246,0.12)' : ''}">
      <div style="font-weight:700;color:${isCurrent ? 'var(--accent-blue)' : 'var(--text-primary)'}">${m}</div>
      <div style="color:var(--text-muted);margin-top:4px">${mTasks[i]} tasks</div>
      <div style="color:var(--accent-amber);font-size:10px;margin-top:2px">${mMs[i]} milestones</div>
      ${isCurrent ? '<div style="font-size:9px;color:var(--accent-red);margin-top:3px;font-weight:700">◀ TODAY</div>' : ''}
    </div>`;
    }).join('');

    // Milestone table
    document.getElementById('milestone-table-body').innerHTML = MILESTONES.map(m => `<tr>
    <td class="cell-mono">${m.id}</td>
    <td class="cell-name">◆ ${m.name}</td>
    <td style="color:var(--accent-amber)">Month ${m.month}</td>
    <td><span class="chip">${m.ws}</span></td>
    <td><span class="status ${statusClass(m.status)}">${m.status}</span></td>
  </tr>`).join('');

    // Workflow states strip
    document.getElementById('workflow-states-strip').innerHTML = STATUSES.map(s =>
        `<span class="status ${statusClass(s)}">${s}</span>`).join('');

    // Exec stats
    document.getElementById('kpi-completion').textContent = comp + '%';
    document.getElementById('kpi-budget-var').textContent = (bv > 0 ? '+' : '') + bv + '%';
    document.getElementById('kpi-open-risks').textContent = openRisks;
    document.getElementById('kpi-ai-accuracy').textContent = '79%';
    document.getElementById('kpi-compliance-ready').textContent = '42%';
    document.getElementById('kpi-vendors-done').textContent = '12';

    // Workstream progress
    const wsProgressEl = document.getElementById('ws-progress');
    wsProgressEl.innerHTML = WORKSTREAMS.map(ws => {
        const pct = Math.round(ws.complete / ws.tasks * 100);
        const colors = ['amber', 'blue', 'violet', 'green'];
        return `
      <div class="progress-wrap">
        <div class="progress-label">
          <span>${ws.icon} ${ws.name}</span>
          <span style="display:flex;gap:8px;align-items:center">
            <span class="rag ${ragClass(ws.rag)}">${ws.rag.toUpperCase()}</span>
            <b>${pct}%</b>
          </span>
        </div>
        <div class="progress-track"><div class="progress-fill ${colors[ws.id.replace('WS', '')]}" style="width:${pct}%"></div></div>
      </div>`;
    }).join('');

    // Budget
    const { baseline, forecast, actual } = PROGRAM.budget;
    document.getElementById('budget-details').innerHTML = `
    <div class="budget-row">
      <span class="budget-name">Baseline Budget</span>
      <div class="budget-track"><div class="budget-baseline" style="width:100%"></div><div class="budget-actual" style="width:100%;background:rgba(255,255,255,0.1)"></div></div>
      <span class="budget-numbers">$${(baseline / 1000).toFixed(0)}K</span>
    </div>
    <div class="budget-row">
      <span class="budget-name">Forecast Cost</span>
      <div class="budget-track"><div class="budget-actual" style="width:${Math.round(forecast / baseline * 100)}%;background:linear-gradient(90deg,#f59e0b,#ef4444)"></div></div>
      <span class="budget-numbers" style="color:#fbbf24">$${(forecast / 1000).toFixed(0)}K</span>
    </div>
    <div class="budget-row">
      <span class="budget-name">Actual Spent</span>
      <div class="budget-track"><div class="budget-actual" style="width:${Math.round(actual / baseline * 100)}%;background:linear-gradient(90deg,#3b82f6,#06b6d4)"></div></div>
      <span class="budget-numbers" style="color:#60a5fa">$${(actual / 1000).toFixed(0)}K</span>
    </div>
    <div class="budget-row">
      <span class="budget-name">Variance</span>
      <div class="budget-track"><div class="budget-actual" style="width:${Math.abs(bv)}%;background:linear-gradient(90deg,#ef4444,#ec4899)"></div></div>
      <span class="budget-numbers" style="color:#f87171">+${bv}% (+$${((forecast - baseline) / 1000).toFixed(0)}K)</span>
    </div>`;

    // Top risks summary
    const topRisks = RISKS.filter(r => r.rag === 'red').slice(0, 4);
    document.getElementById('top-risks').innerHTML = topRisks.map(r => `
    <div class="log-entry">
      <div class="log-dot" style="background:var(--rag-red)"></div>
      <div class="log-content">
        <div class="log-title">${r.id} — ${r.title}</div>
        <div class="log-desc">${r.mitigation}</div>
        <div class="log-tags"><span class="log-tag">${r.category}</span><span class="log-tag">${r.owner}</span></div>
      </div>
    </div>`).join('');

    // KPI table
    document.getElementById('kpi-table-body').innerHTML = KPIS.map(k => {
        const pct = Math.min(Math.round(k.current / k.target * 100), 100);
        const color = pct >= 85 ? 'green' : pct >= 60 ? 'amber' : 'red';
        const trendIco = k.trend === 'up' ? '↑' : k.trend === 'down' ? '↓' : '→';
        const trendColor = k.trend === 'up' ? 'var(--accent-green)' : k.trend === 'down' ? 'var(--accent-red)' : 'var(--text-muted)';
        return `<tr>
      <td class="cell-name">${k.name}</td>
      <td style="color:var(--accent-cyan);font-family:var(--font-mono)">${k.current}${k.unit}</td>
      <td style="color:var(--text-muted)">${k.target}${k.unit}</td>
      <td>${k.ws}</td>
      <td><div class="progress-track" style="width:100px"><div class="progress-fill ${color}" style="width:${pct}%"></div></div></td>
      <td style="color:${trendColor};font-weight:700">${trendIco}</td>
    </tr>`;
    }).join('');

    // Decision log
    document.getElementById('decision-log').innerHTML = DECISIONS.map(d => `
    <div class="log-entry">
      <span class="log-date">${d.date.slice(5)}</span>
      <div class="log-dot" style="background:${d.dot}"></div>
      <div class="log-content">
        <div class="log-title">${d.title}</div>
        <div class="log-desc">${d.desc}</div>
        <div class="log-tags">${d.tags.map(t => `<span class="log-tag">${t}</span>`).join('')}<span class="chip" style="margin-left:auto">${d.impact} Impact</span></div>
      </div>
    </div>`).join('');
}

// ─── KANBAN BOARD ─────────────────────────────────────
function renderBoard() {
    const board = document.getElementById('kanban-board');
    const wsFilter = document.getElementById('board-ws-filter').value;
    const filteredTasks = wsFilter === 'all' ? TASKS : TASKS.filter(t => t.ws === parseInt(wsFilter));

    board.innerHTML = STATUSES.map(status => {
        const cards = filteredTasks.filter(t => t.status === status);
        return `
      <div class="kanban-col">
        <div class="kanban-col-header">
          <span class="kanban-col-title">${status}</span>
          <span class="kanban-count">${cards.length}</span>
        </div>
        ${cards.map(t => `
          <div class="kanban-card" onclick="openTaskModal('${t.id}')">
            <div class="kanban-card-id">${t.id}</div>
            <div class="kanban-card-title">${t.name}</div>
            <div class="kanban-card-meta">
              <span class="kanban-card-ws ${wsClass(t.ws)}">${wsName(t.ws)}</span>
              <span class="priority ${priorityClass(t.priority)}">${t.priority}</span>
              <span class="rag ${ragClass(t.rag)}" style="margin-left:auto">${t.rag.toUpperCase()}</span>
            </div>
          </div>`).join('')}
      </div>`;
    }).join('');
}

// ─── GANTT ────────────────────────────────────────────
function renderGantt() {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
    const weeks = [1, 2, 3, 4];
    const cols = months.flatMap(m => weeks.map(w => `${m} W${w}`));

    // Gantt structured rows
    const ganttRows = [
        { level: 'l1', label: '0. PROGRAM GOVERNANCE & FOUNDATIONS', id: 'PG', start: 0, end: 7, color: '#f59e0b44' },
        { level: 'l2', label: '1.1 Program Initiation', id: 'PG1', start: 0, end: 1, color: '#f59e0b' },
        { level: 'l3', label: '1.1.1 Define Program Charter', id: 'PG-001', start: 0, end: 1, color: '#f59e0b90' },
        { level: 'l3', label: '1.1.2 Success Metrics & KPIs', id: 'PG-002', start: 0, end: 1, color: '#f59e0b90' },
        { level: 'l2', label: '1.2 Governance Framework', id: 'PG2', start: 2, end: 6, color: '#f59e0b' },
        { level: 'l3', label: '1.2.1 Define AI Governance Policy', id: 'PG-011', start: 2, end: 4, color: '#f59e0b90' },
        { level: 'l3', label: '1.2.3 Human-in-the-Loop Criteria', id: 'PG-013', start: 4, end: 6, color: '#f59e0b90' },
        { level: 'l2', label: '1.3 Tech Environment Setup', id: 'PG3', start: 0, end: 8, color: '#f59e0b' },
        { level: 'l3', label: '1.3.1 n8n Env Setup', id: 'PG-021', start: 0, end: 3, color: '#f59e0b90' },
        { level: 'l3', label: '1.3.3 Logging & Audit Trail', id: 'PG-023', start: 4, end: 6, color: '#f59e0b90' },
        { level: 'milestone', label: 'MS-01 Program Kick-off', ms: 0 },
        { level: 'milestone', label: 'MS-02 Governance Approved', ms: 5 },
        { level: 'milestone', label: 'MS-03 n8n Infra Live', ms: 9 },
        { level: 'l1', label: '2. WORKSTREAM 1 — PROJECT STATUS INTELLIGENCE', id: 'WS1', start: 4, end: 21, color: '#3b82f644' },
        { level: 'l2', label: '2.1 Requirements & Design', id: 'PSI1', start: 4, end: 8, color: '#3b82f6' },
        { level: 'l3', label: '2.1.2 Define Risk Indicators', id: 'PSI-002', start: 4, end: 5, color: '#3b82f690' },
        { level: 'l3', label: '2.1.3 Define RAG Scoring Method', id: 'PSI-003', start: 5, end: 7, color: '#3b82f690' },
        { level: 'l2', label: '2.2 Data Integration', id: 'PSI2', start: 7, end: 14, color: '#3b82f6' },
        { level: 'l3', label: '2.2.1 n8n Data Ingestion Workflows', id: 'PSI-011', start: 7, end: 11, color: '#3b82f690' },
        { level: 'l3', label: '2.2.2 Normalize Status Inputs', id: 'PSI-012', start: 9, end: 12, color: '#3b82f690' },
        { level: 'l2', label: '2.3 AI Risk Analysis Engine', id: 'PSI3', start: 10, end: 17, color: '#3b82f6' },
        { level: 'l3', label: '2.3.1 Risk Extraction Prompt', id: 'PSI-021', start: 10, end: 13, color: '#3b82f690' },
        { level: 'l3', label: '2.3.3 Implement Risk Scoring Logic', id: 'PSI-023', start: 13, end: 16, color: '#3b82f690' },
        { level: 'l2', label: '2.5 Testing & Deployment', id: 'PSI5', start: 16, end: 22, color: '#3b82f6' },
        { level: 'l3', label: '2.5.1 UAT with Project Managers', id: 'PSI-041', start: 16, end: 19, color: '#3b82f690' },
        { level: 'l3', label: '2.5.3 Deploy to Production', id: 'PSI-042', start: 21, end: 22, color: '#3b82f690' },
        { level: 'milestone', label: 'MS-04 WS1 Data Ingestion Ready', ms: 11 },
        { level: 'milestone', label: 'MS-08 WS1 AI Engine to Production', ms: 21 },
        { level: 'l1', label: '3. WORKSTREAM 2 — COMPLIANCE AUTO-SCORING', id: 'WS2', start: 4, end: 23, color: '#8b5cf644' },
        { level: 'l2', label: '3.1 Control Framework Definition', id: 'CCA1', start: 4, end: 8, color: '#8b5cf6' },
        { level: 'l3', label: '3.1.1 Define Control Framework', id: 'CCA-001', start: 4, end: 6, color: '#8b5cf690' },
        { level: 'l3', label: '3.1.2 Map Controls to Evidence', id: 'CCA-002', start: 5, end: 8, color: '#8b5cf690' },
        { level: 'l2', label: '3.2 Evidence Collection', id: 'CCA2', start: 8, end: 16, color: '#8b5cf6' },
        { level: 'l3', label: '3.2.2 Evidence Ingestion Workflow', id: 'CCA-011', start: 8, end: 12, color: '#8b5cf690' },
        { level: 'l3', label: '3.2.3 File Parsing & Extraction', id: 'CCA-012', start: 12, end: 15, color: '#8b5cf690' },
        { level: 'l2', label: '3.3 AI Compliance Scoring Engine', id: 'CCA3', start: 13, end: 19, color: '#8b5cf6' },
        { level: 'l3', label: '3.3.1 Evidence Classification Prompt', id: 'CCA-021', start: 13, end: 16, color: '#8b5cf690' },
        { level: 'l3', label: '3.3.2 Gap Detection Prompt', id: 'CCA-022', start: 15, end: 18, color: '#8b5cf690' },
        { level: 'l2', label: '3.5 Validation & Hardening', id: 'CCA5', start: 18, end: 24, color: '#8b5cf6' },
        { level: 'l3', label: '3.5.1 Sampling vs Manual Baseline', id: 'CCA-041', start: 18, end: 21, color: '#8b5cf690' },
        { level: 'l3', label: '3.5.4 Deploy to Production', id: 'CCA-042', start: 22, end: 23, color: '#8b5cf690' },
        { level: 'milestone', label: 'MS-09 Compliance Scoring Live', ms: 22 },
        { level: 'l1', label: '4. WORKSTREAM 3 — VENDOR CONTRACT ANALYSIS', id: 'WS3', start: 4, end: 24, color: '#10b98144' },
        { level: 'l2', label: '4.1 Contract Framework Design', id: 'VCA1', start: 4, end: 10, color: '#10b981' },
        { level: 'l3', label: '4.1.1 Define Risk Categories', id: 'VCA-001', start: 4, end: 6, color: '#10b98190' },
        { level: 'l3', label: '4.1.3 Vendor Risk Scoring Matrix', id: 'VCA-003', start: 7, end: 10, color: '#10b98190' },
        { level: 'l2', label: '4.2 Contract Data Integration', id: 'VCA2', start: 8, end: 16, color: '#10b981' },
        { level: 'l3', label: '4.2.1 Contract Upload Portal', id: 'VCA-011', start: 8, end: 13, color: '#10b98190' },
        { level: 'l3', label: '4.2.2 Text Extraction Workflow', id: 'VCA-012', start: 12, end: 15, color: '#10b98190' },
        { level: 'l2', label: '4.3 AI Clause Analysis Engine', id: 'VCA3', start: 14, end: 21, color: '#10b981' },
        { level: 'l3', label: '4.3.1 Clause Classification Prompt', id: 'VCA-021', start: 14, end: 17, color: '#10b98190' },
        { level: 'l3', label: '4.3.3 SLA Obligation Extraction', id: 'VCA-022', start: 17, end: 20, color: '#10b98190' },
        { level: 'l2', label: '4.5 Validation & Rollout', id: 'VCA5', start: 18, end: 24, color: '#10b981' },
        { level: 'l3', label: '4.5.1 Legal Review of AI Analysis', id: 'VCA-041', start: 18, end: 21, color: '#10b98190' },
        { level: 'l3', label: '4.5.4 Deploy to Production', id: 'VCA-042', start: 22, end: 23, color: '#10b98190' },
        { level: 'milestone', label: 'MS-07 Stage Gate Review 1', ms: 15 },
        { level: 'milestone', label: 'MS-10 Vendor Risk Analysis Live', ms: 22 },
        { level: 'milestone', label: 'MS-11 Program Completion', ms: 23 }
    ];

    const TODAY_COL = 8; // approx "Mar W1" = col 8 (0-indexed)

    let html = `<div class="gantt-wrap"><table class="gantt-table">
    <thead><tr>
      <th class="gantt-label-cell" style="border-right:2px solid rgba(255,255,255,0.12)">Work Item</th>
      ${cols.map((c, i) => `<th style="min-width:38px;text-align:center;${i === TODAY_COL ? 'color:var(--accent-red)' : ''}">${c}</th>`).join('')}
    </tr></thead>
    <tbody>`;

    ganttRows.forEach(row => {
        if (row.level === 'milestone') {
            html += `<tr>
        <td class="gantt-label-cell l3" style="color:var(--accent-amber);font-weight:700">◆ ${row.label}</td>
        ${cols.map((_, i) => {
                if (i === row.ms) return `<td class="gantt-bar-cell" style="text-align:center"><div class="gantt-ms"></div></td>`;
                if (i === TODAY_COL) return `<td class="gantt-bar-cell" style="background:rgba(239,68,68,0.06)"></td>`;
                return `<td class="gantt-bar-cell"></td>`;
            }).join('')}
      </tr>`;
        } else {
            html += `<tr>
        <td class="gantt-label-cell ${row.level}" title="${row.label}">${row.label}</td>
        ${cols.map((_, i) => {
                const isTodayCol = i === TODAY_COL;
                const inRange = i >= row.start && i < row.end;
                const isStart = i === row.start;
                const isEnd = i === row.end - 1;
                const bg = isTodayCol ? 'rgba(239,68,68,0.04)' : 'var(--bg-card)';
                if (inRange) {
                    const rStart = isStart ? 'border-radius:7px 0 0 7px;left:4px;' : 'left:0;';
                    const rEnd = isEnd ? 'border-radius:0 7px 7px 0;right:4px;' : 'right:0;';
                    const both = (isStart && isEnd) ? 'border-radius:7px !important;left:4px;right:4px;' : '';
                    return `<td class="gantt-bar-cell" style="background:${bg}"><div class="gantt-bar" style="${rStart}${rEnd}${both}background:${row.color}"></div></td>`;
                }
                return `<td class="gantt-bar-cell" style="background:${bg}"></td>`;
            }).join('')}
      </tr>`;
        }
    });

    html += `</tbody></table></div>`;
    document.getElementById('gantt-content').innerHTML = html;

    // Critical Path nodes
    const cpNodes = [
        'PG-011: Governance Framework', 'PG-024: API Standards',
        'PSI-011: Data Ingestion', 'PSI-021: Risk Prompt',
        'PSI-023: Risk Scoring', 'PSI-041: UAT',
        'PSI-042: Production Deploy', 'MS-08: WS1 Live'
    ];
    const cpEl = document.getElementById('critical-path-nodes');
    if (cpEl) {
        cpEl.innerHTML = cpNodes.map((s, i) =>
            `<span style="background:rgba(239,68,68,0.12);border:1px solid rgba(239,68,68,0.3);border-radius:6px;padding:5px 10px;font-size:11px;color:var(--rag-red);font-weight:600;white-space:nowrap">${s}</span>${i < cpNodes.length - 1 ? '<span style="color:var(--accent-red);font-size:18px">→</span>' : ''}`
        ).join('');
    }
}

// ─── WBS TREE ─────────────────────────────────────────
function renderWBS() {
    const wbsData = [
        {
            id: '0', name: 'AI-Enabled IT Governance Automation Program', level: 0, children: [
                {
                    id: '1', name: 'Program Governance & Foundations', level: 1, ws: 0, children: [
                        {
                            id: '1.1', name: 'Program Initiation', level: 2, children: [
                                { id: '1.1.1', name: 'Define Program Charter', level: 3, taskId: 'PG-001' },
                                { id: '1.1.2', name: 'Define Success Metrics & KPIs', level: 3, taskId: 'PG-002' },
                                { id: '1.1.3', name: 'Identify Stakeholders & RACI', level: 3, taskId: 'PG-003' },
                                { id: '1.1.4', name: 'Establish Steering Committee Cadence', level: 3, taskId: 'PG-004' },
                                { id: '1.1.5', name: 'Define Risk Appetite & Escalation Model', level: 3, taskId: 'PG-005' }
                            ]
                        },
                        {
                            id: '1.2', name: 'Governance Framework', level: 2, children: [
                                { id: '1.2.1', name: 'Define AI Governance Policy', level: 3, taskId: 'PG-011' },
                                { id: '1.2.2', name: 'Data Classification & Handling Rules', level: 3, taskId: 'PG-012' },
                                { id: '1.2.3', name: 'Human-in-the-Loop Approval Criteria', level: 3, taskId: 'PG-013' },
                                { id: '1.2.4', name: 'Define Model Validation Standards', level: 3, taskId: 'PG-014' },
                                { id: '1.2.5', name: 'Define Prompt Version Control Process', level: 3, taskId: 'PG-015' }
                            ]
                        },
                        {
                            id: '1.3', name: 'Technical Environment Setup', level: 2, children: [
                                { id: '1.3.1', name: 'n8n Environment Setup (Dev/Test/Prod)', level: 3, taskId: 'PG-021' },
                                { id: '1.3.2', name: 'Secrets & Credential Management', level: 3, taskId: 'PG-022' },
                                { id: '1.3.3', name: 'Logging & Audit Trail Framework', level: 3, taskId: 'PG-023' },
                                { id: '1.3.4', name: 'API Integration Standards', level: 3, taskId: 'PG-024' },
                                { id: '1.3.5', name: 'OpenAI Model Configuration', level: 3, taskId: 'PG-025' }
                            ]
                        }
                    ]
                },
                {
                    id: '2', name: 'Workstream 1 — Project Status Intelligence', level: 1, ws: 1, children: [
                        {
                            id: '2.1', name: 'Requirements & Design', level: 2, children: [
                                { id: '2.1.1', name: 'Identify Status Report Sources', level: 3, taskId: 'PSI-001' },
                                { id: '2.1.2', name: 'Define Risk Indicators', level: 3, taskId: 'PSI-002' },
                                { id: '2.1.3', name: 'Define Risk Scoring Methodology (RAG)', level: 3, taskId: 'PSI-003' }
                            ]
                        },
                        {
                            id: '2.2', name: 'Data Integration', level: 2, children: [
                                { id: '2.2.1', name: 'Build n8n Data Ingestion Workflows', level: 3, taskId: 'PSI-011' },
                                { id: '2.2.2', name: 'Normalize Status Report Inputs', level: 3, taskId: 'PSI-012' },
                                { id: '2.2.3', name: 'Implement Data Cleaning & Validation', level: 3, taskId: 'PSI-013' }
                            ]
                        },
                        {
                            id: '2.3', name: 'AI Risk Analysis Engine', level: 2, children: [
                                { id: '2.3.1', name: 'Develop Prompt for Risk Extraction', level: 3, taskId: 'PSI-021' },
                                { id: '2.3.2', name: 'Develop Structured JSON Risk Output Schema', level: 3, taskId: 'PSI-022' },
                                { id: '2.3.3', name: 'Implement Risk Scoring Logic', level: 3, taskId: 'PSI-023' },
                                { id: '2.3.4', name: 'Validate Risk Accuracy (Sampling Tests)', level: 3, taskId: 'PSI-024' }
                            ]
                        },
                        {
                            id: '2.4', name: 'Automation & Escalation', level: 2, children: [
                                { id: '2.4.1', name: 'Configure Auto-Notifications for High Risk', level: 3, taskId: 'PSI-031' }
                            ]
                        },
                        {
                            id: '2.5', name: 'Testing & Deployment', level: 2, children: [
                                { id: '2.5.1', name: 'UAT with Project Managers', level: 3, taskId: 'PSI-041' },
                                { id: '2.5.3', name: 'Deploy to Production', level: 3, taskId: 'PSI-042' }
                            ]
                        }
                    ]
                },
                {
                    id: '3', name: 'Workstream 2 — Compliance Completeness Auto-Scoring', level: 1, ws: 2, children: [
                        {
                            id: '3.1', name: 'Control Framework Definition', level: 2, children: [
                                { id: '3.1.1', name: 'Define Applicable Control Framework', level: 3, taskId: 'CCA-001' },
                                { id: '3.1.2', name: 'Map Controls to Evidence Requirements', level: 3, taskId: 'CCA-002' },
                                { id: '3.1.3', name: 'Define Scoring Scale (0–100)', level: 3, taskId: 'CCA-003' }
                            ]
                        },
                        {
                            id: '3.2', name: 'Evidence Collection & Integration', level: 2, children: [
                                { id: '3.2.2', name: 'Build n8n Evidence Ingestion Workflow', level: 3, taskId: 'CCA-011' },
                                { id: '3.2.3', name: 'Implement File Parsing & Text Extraction', level: 3, taskId: 'CCA-012' }
                            ]
                        },
                        {
                            id: '3.3', name: 'AI Compliance Scoring Engine', level: 2, children: [
                                { id: '3.3.1', name: 'Develop Evidence Classification Prompt', level: 3, taskId: 'CCA-021' },
                                { id: '3.3.2', name: 'Develop Gap Detection Prompt', level: 3, taskId: 'CCA-022' }
                            ]
                        },
                        {
                            id: '3.4', name: 'Remediation Workflow', level: 2, children: [
                                { id: '3.4.1', name: 'Auto-Create Remediation Tasks', level: 3, taskId: 'CCA-031' }
                            ]
                        },
                        {
                            id: '3.5', name: 'Validation & Hardening', level: 2, children: [
                                { id: '3.5.1', name: 'Perform Sampling vs Manual Audit Baseline', level: 3, taskId: 'CCA-041' },
                                { id: '3.5.4', name: 'Deploy to Production', level: 3, taskId: 'CCA-042' }
                            ]
                        }
                    ]
                },
                {
                    id: '4', name: 'Workstream 3 — Vendor Contract & SLA Risk Analysis', level: 1, ws: 3, children: [
                        {
                            id: '4.1', name: 'Contract Framework Design', level: 2, children: [
                                { id: '4.1.1', name: 'Define Risk Categories', level: 3, taskId: 'VCA-001' },
                                { id: '4.1.2', name: 'Define Clause Classification Model', level: 3, taskId: 'VCA-002' },
                                { id: '4.1.3', name: 'Define Vendor Risk Scoring Matrix', level: 3, taskId: 'VCA-003' }
                            ]
                        },
                        {
                            id: '4.2', name: 'Contract Data Integration', level: 2, children: [
                                { id: '4.2.1', name: 'Build Contract Upload Portal', level: 3, taskId: 'VCA-011' },
                                { id: '4.2.2', name: 'Implement Text Extraction Workflow', level: 3, taskId: 'VCA-012' }
                            ]
                        },
                        {
                            id: '4.3', name: 'AI Clause Analysis Engine', level: 2, children: [
                                { id: '4.3.1', name: 'Develop Clause Classification Prompt', level: 3, taskId: 'VCA-021' },
                                { id: '4.3.3', name: 'Develop SLA Obligation Extraction Logic', level: 3, taskId: 'VCA-022' }
                            ]
                        },
                        {
                            id: '4.4', name: 'Vendor Governance Automation', level: 2, children: [
                                { id: '4.4.1', name: 'Create Vendor Risk Dashboard', level: 3, taskId: 'VCA-031' }
                            ]
                        },
                        {
                            id: '4.5', name: 'Validation & Production Rollout', level: 2, children: [
                                { id: '4.5.1', name: 'Legal Review of AI Analysis', level: 3, taskId: 'VCA-041' },
                                { id: '4.5.4', name: 'Deploy to Production', level: 3, taskId: 'VCA-042' }
                            ]
                        }
                    ]
                }
            ]
        }
    ];

    function renderNode(node, isOpen) {
        const task = node.taskId ? TASKS.find(t => t.id === node.taskId) : null;
        const hasChildren = node.children && node.children.length > 0;
        const opened = node.level <= 1 ? 'open' : '';

        return `<div class="wbs-item wbs-level-${node.level}" id="wbs-${node.id.replace(/\./g, '-')}">
      <div class="wbs-row" onclick="toggleWBS('wbs-${node.id.replace(/\./g, '-')}')">
        <span class="wbs-toggle ${hasChildren ? (opened ? 'open' : '') : ''}">${hasChildren ? '▶' : ''}</span>
        <span class="wbs-id" style="display:${node.level === 0 ? 'none' : ''}">${node.id}</span>
        <span class="wbs-name">${node.name}</span>
        ${task ? `
          <span class="status ${statusClass(task.status)}" style="margin-left:8px">${task.status}</span>
          <span class="rag ${ragClass(task.rag)}" style="margin-left:6px">${task.rag.toUpperCase()}</span>
          <span class="priority ${priorityClass(task.priority)}" style="margin-left:6px">${task.priority}</span>
          <span style="font-size:11px;color:var(--text-muted);margin-left:8px;min-width:30px">${task.progress}%</span>` : ''}
        ${node.ws !== undefined ? `<span class="kanban-card-ws ${wsClass(node.ws)}" style="margin-left:8px">${WORKSTREAMS[node.ws].name}</span>` : ''}
      </div>
      ${hasChildren ? `<div class="wbs-children ${opened}" id="wbs-ch-${node.id.replace(/\./g, '-')}">
        ${node.children.map(c => renderNode(c)).join('')}
      </div>` : ''}
    </div>`;
    }

    document.getElementById('wbs-tree').innerHTML = wbsData.map(n => renderNode(n)).join('');
}

function toggleWBS(id) {
    const item = document.getElementById(id);
    if (!item) return;
    const children = item.querySelector('.wbs-children');
    const toggle = item.querySelector(':scope > .wbs-row .wbs-toggle');
    if (!children) return;
    const isOpen = children.classList.toggle('open');
    if (toggle) toggle.classList.toggle('open', isOpen);
}

// ─── RISKS VIEW ───────────────────────────────────────
function renderRisks() {
    const wsFilter = document.getElementById('risk-ws-filter').value;
    const ragFilter = document.getElementById('risk-rag-filter').value;
    let risks = RISKS;
    if (wsFilter !== 'all') risks = risks.filter(r => r.ws === parseInt(wsFilter));
    if (ragFilter !== 'all') risks = risks.filter(r => r.rag === ragFilter);

    document.getElementById('risk-table-body').innerHTML = risks.map(r => `<tr onclick="openRiskModal('${r.id}')">
    <td class="cell-mono">${r.id}</td>
    <td class="cell-name">${r.title}</td>
    <td>${r.category}</td>
    <td>${wsName(r.ws)}</td>
    <td><span class="rag ${ragClass(r.rag)}">${r.rag.toUpperCase()}</span></td>
    <td><span style="color:var(--text-secondary)">${r.likelihood}/5</span></td>
    <td><span style="color:var(--text-secondary)">${r.impact}/5</span></td>
    <td><span style="font-weight:700;color:${r.likelihood * r.impact >= 15 ? 'var(--rag-red)' : r.likelihood * r.impact >= 8 ? 'var(--rag-amber)' : 'var(--rag-green)'}">${r.likelihood * r.impact}</span></td>
    <td>${r.owner}</td>
    <td><span class="status ${statusClass(r.status)}">${r.status}</span></td>
  </tr>`).join('');

    // Heatmap
    const heatmap = document.getElementById('risk-heatmap');
    const cells = [];
    for (let imp = 5; imp >= 1; imp--) {
        for (let lik = 1; lik <= 5; lik++) {
            const score = lik * imp;
            const count = RISKS.filter(r => r.likelihood === lik && r.impact === imp).length;
            let cls = 'heat-empty';
            if (score >= 15) cls = 'heat-critical';
            else if (score >= 10) cls = 'heat-high';
            else if (score >= 6) cls = 'heat-medium';
            else if (score >= 1) cls = 'heat-low';
            cells.push(`<div class="heat-cell ${cls}" title="L${lik}×I${imp}=${score}">${count || ''}</div>`);
        }
    }
    heatmap.innerHTML = cells.join('');
}

// ─── AUTOMATION VIEW ──────────────────────────────────
function renderAutomation() {
    const el = document.getElementById('automation-pipelines');
    el.innerHTML = AUTOMATION_PIPELINES.map(ap => `
    <div class="card section-gap">
      <div class="card-title">🔗 ${ap.name} <span class="chip" style="margin-left:8px">${ap.ws}</span></div>
      <div class="pipeline">
        ${ap.steps.map((s, i) => `
          <div class="pipeline-step">
            <div class="pipeline-icon">${s.icon}</div>
            <div class="pipeline-label">${s.label}</div>
            <div class="pipeline-sublabel">${s.sub}</div>
          </div>
          ${i < ap.steps.length - 1 ? '<div style="color:var(--accent-blue);font-size:20px;opacity:0.6;padding:0 4px;margin-top:-14px">→</div>' : ''}
        `).join('')}
      </div>
    </div>`).join('');
}

// ─── TASK MODAL ───────────────────────────────────────
function openTaskModal(taskId) {
    const task = TASKS.find(t => t.id === taskId);
    if (!task) return;
    const ws = WORKSTREAMS[task.ws];
    document.getElementById('modal-task-id').textContent = task.id;
    document.getElementById('modal-task-name').textContent = task.name;
    document.getElementById('modal-fields').innerHTML = `
    <div class="field-grid">
      <div class="field-item"><span class="field-label">Status</span><span class="field-value"><span class="status ${statusClass(task.status)}">${task.status}</span></span></div>
      <div class="field-item"><span class="field-label">Priority</span><span class="field-value"><span class="priority ${priorityClass(task.priority)}">${task.priority}</span></span></div>
      <div class="field-item"><span class="field-label">RAG</span><span class="field-value"><span class="rag ${ragClass(task.rag)}">${task.rag.toUpperCase()}</span></span></div>
      <div class="field-item"><span class="field-label">Workstream</span><span class="field-value">${ws.icon} ${ws.name}</span></div>
      <div class="field-item"><span class="field-label">Epic</span><span class="field-value">${task.epic}</span></div>
      <div class="field-item"><span class="field-label">Owner</span><span class="field-value">${task.owner}</span></div>
      <div class="field-item"><span class="field-label">Department</span><span class="field-value">${task.dept}</span></div>
      <div class="field-item"><span class="field-label">Gov Stage</span><span class="field-value">${task.govStage}</span></div>
      <div class="field-item"><span class="field-label">Budget Forecast</span><span class="field-value" style="font-family:var(--font-mono);color:var(--accent-cyan)">$${task.budgetFC.toLocaleString()}</span></div>
      <div class="field-item"><span class="field-label">Automation Complexity</span><span class="field-value">${task.autoComplexity}</span></div>
      ${task.aiScore !== null ? `<div class="field-item"><span class="field-label">AI Confidence</span><span class="field-value" style="color:${task.aiScore >= 80 ? 'var(--rag-green)' : task.aiScore >= 70 ? 'var(--rag-amber)' : 'var(--rag-red)'}">${task.aiScore}%</span></div>` : ''}
      <div class="field-item"><span class="field-label">SLA Impact</span><span class="field-value">${task.slaImpact ? '⚠️ Yes' : '✓ No'}</span></div>
      <div class="field-item"><span class="field-label">Compliance Impact</span><span class="field-value">${task.compImpact ? '⚠️ Yes' : '✓ No'}</span></div>
      <div class="field-item"><span class="field-label">Approval Required</span><span class="field-value">${task.approvalReq ? '✅ Yes' : 'No'}</span></div>
      <div class="field-item"><span class="field-label">Executive Visibility</span><span class="field-value">${task.execVis ? '👁️ Yes' : 'No'}</span></div>
      ${task.deps.length ? `<div class="field-item" style="grid-column:span 2"><span class="field-label">Dependencies</span><span class="field-value" style="font-family:var(--font-mono);font-size:11px">${task.deps.join(' → ')}</span></div>` : ''}
    </div>
    <div style="margin-top:16px">
      <div class="field-label" style="margin-bottom:8px">Progress</div>
      <div class="progress-track"><div class="progress-fill blue" style="width:${task.progress}%"></div></div>
      <div style="font-size:11px;color:var(--text-muted);margin-top:4px">${task.progress}% complete</div>
    </div>`;
    document.getElementById('task-modal-overlay').classList.add('open');
}

function openRiskModal(riskId) {
    const risk = RISKS.find(r => r.id === riskId);
    if (!risk) return;
    document.getElementById('modal-task-id').textContent = risk.id;
    document.getElementById('modal-task-name').textContent = risk.title;
    document.getElementById('modal-fields').innerHTML = `
    <div class="field-grid">
      <div class="field-item"><span class="field-label">Category</span><span class="field-value">${risk.category}</span></div>
      <div class="field-item"><span class="field-label">Workstream</span><span class="field-value">${wsName(risk.ws)}</span></div>
      <div class="field-item"><span class="field-label">RAG</span><span class="field-value"><span class="rag ${ragClass(risk.rag)}">${risk.rag.toUpperCase()}</span></span></div>
      <div class="field-item"><span class="field-label">Status</span><span class="field-value"><span class="status ${statusClass(risk.status)}">${risk.status}</span></span></div>
      <div class="field-item"><span class="field-label">Likelihood</span><span class="field-value" style="font-family:var(--font-mono)">${risk.likelihood}/5</span></div>
      <div class="field-item"><span class="field-label">Impact</span><span class="field-value" style="font-family:var(--font-mono)">${risk.impact}/5</span></div>
      <div class="field-item"><span class="field-label">Risk Score</span><span class="field-value" style="font-size:20px;font-weight:800;color:${risk.likelihood * risk.impact >= 15 ? 'var(--rag-red)' : risk.likelihood * risk.impact >= 8 ? 'var(--rag-amber)' : 'var(--rag-green)'}">${risk.likelihood * risk.impact}</span></div>
      <div class="field-item"><span class="field-label">Owner</span><span class="field-value">${risk.owner}</span></div>
      <div class="field-item" style="grid-column:span 2"><span class="field-label">Mitigation</span><span class="field-value">${risk.mitigation}</span></div>
    </div>`;
    document.getElementById('task-modal-overlay').classList.add('open');
}

function closeModal() {
    document.getElementById('task-modal-overlay').classList.remove('open');
}

// ─── BOARD FILTER ─────────────────────────────────────
function filterBoard() { renderBoard(); }
function filterRisks() { renderRisks(); }

// ─── SEARCH ───────────────────────────────────────────
function handleSearch(e) {
    const q = e.target.value.toLowerCase();
    if (!q) return;
    const match = TASKS.find(t => t.id.toLowerCase().includes(q) || t.name.toLowerCase().includes(q));
    if (match) openTaskModal(match.id);
}

// ─── INIT ─────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
    renderDashboard();
    navigate('dashboard');

    document.getElementById('search-input').addEventListener('keydown', (e) => {
        if (e.key === 'Enter') handleSearch(e);
    });

    // Animate stats on load
    document.querySelectorAll('.progress-fill').forEach(el => {
        const w = el.style.width;
        el.style.width = '0';
        setTimeout(() => { el.style.width = w; }, 100);
    });
});
