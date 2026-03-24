# AI-Enabled IT Governance Automation Program — Tracker

An interactive Program Management Tracker for a 6-month AI governance initiative, combining features inspired by **ClickUp**, **Jira**, and **Microsoft Project**.

## Features

| View | Description |
|------|-------------|
| **Dashboard** | Executive KPIs, workstream RAG bars, budget tracking, risk summary, decision log |
| **Gantt / Timeline** | 55-row × 24-week chart with milestones and critical path |
| **Board (Kanban)** | 10 Jira-style workflow columns with 52 task cards |
| **WBS Hierarchy** | 5-level collapsible tree with 15 custom fields per task |
| **Risk Register** | 12 risks, 5×5 heatmap, filterable by workstream and RAG |
| **Automation Layer** | 3 n8n + OpenAI pipeline visualizers and integration rules |

## Quick Start

1. Clone the repository.
2. Open `tracker.html` in any modern browser — no build step or server required.

## Tech Stack

- **HTML / CSS / JavaScript** — zero external dependencies
- **Google Fonts** (Inter, JetBrains Mono)
- Dark mode with glassmorphism design system

## Files

| File | Purpose |
|------|---------|
| `tracker.html` | Application shell and all view layouts |
| `tracker.css` | Full design system (dark mode, components, animations) |
| `data.js` | Program data model (52 tasks, 12 risks, 11 milestones, 8 KPIs) |
| `app.js` | View rendering, navigation, filtering, modals, search |
| `Program Management Plan.md` | Notion-style program plan |
| `Program_Management_Plan_Formal.md` | Word-style formal program plan |

## License

This project is for internal governance use.
