# N8N Automation Setup Guide

## Prerequisites

1. **N8N instance** — [n8n.io](https://n8n.io) cloud ($20/mo) or self-hosted
2. **API Keys**:
   - Anthropic Claude API key ($50/mo budget)
   - Ahrefs API key ($99/mo plan)
   - GitHub Personal Access Token (repo scope)
3. **Webhook URL** — Slack, Discord, or email webhook for notifications

## Credentials to Configure in N8N

After importing workflows, create these credentials in N8N Settings > Credentials:

| Credential Name | Type | Required Fields |
|----------------|------|-----------------|
| `anthropicApi` | Header Auth | `apiKey` — your Anthropic API key |
| `ahrefsApi` | Header Auth | `apiKey` — your Ahrefs API key |
| `githubApi` | Header Auth | `accessToken` — GitHub PAT with repo scope |

## Workflows

### 1. Weekly Data Refresh (`weekly-data-refresh.json`)
- **Schedule**: Every Monday at 9:00 AM UTC
- **What it does**: Scrapes pricing pages for all 10 tools, uses Claude to detect pricing changes, pushes updates to GitHub
- **Import**: N8N > Workflows > Import from File
- **Configure**:
  - Update `OWNER/REPO` in the GitHub API node to your repo
  - Set your webhook notification URL in the Send Notification node
  - Assign the `anthropicApi` and `githubApi` credentials to the relevant nodes

### 2. Auto Article Generation (`auto-article-generation.json`)
- **Schedule**: Monday, Wednesday, Friday at 10:00 AM UTC
- **What it does**: Finds low-competition keywords via Ahrefs, generates full EN+ES articles with Claude, pushes new pages to GitHub
- **Import**: N8N > Workflows > Import from File
- **Configure**:
  - Update `OWNER/REPO` in both GitHub API nodes
  - Set your webhook notification URL
  - Assign all three credentials (anthropicApi, ahrefsApi, githubApi)
  - Update the existing pages list in the Filter Keywords node as you add more content

### 3. Competitor Monitoring (`competitor-monitoring.json`)
- **Schedule**: Every Wednesday at 8:00 AM UTC
- **What it does**: Monitors pricing and features pages for all 10 tools, uses Claude to detect changes, alerts on significant updates
- **Import**: N8N > Workflows > Import from File
- **Configure**:
  - Update `OWNER/REPO` in the GitHub API node
  - Set your webhook notification URL
  - Assign the `anthropicApi` and `githubApi` credentials

## Prompt Templates

The `templates/` directory contains the Claude API prompts used by the workflows:

| Template | Used By | Purpose |
|----------|---------|---------|
| `pricing-analysis.md` | Weekly Data Refresh | Extract structured pricing data from scraped HTML |
| `vs-article.md` | Auto Article Generation | Generate VS comparison articles |
| `best-for-article.md` | Auto Article Generation | Generate "best for" ranking articles |
| `alternatives-article.md` | Auto Article Generation | Generate alternatives articles |
| `competitor-analysis.md` | Competitor Monitoring | Detect changes in tool features/pricing |

## Post-Import Checklist

- [ ] Import all 3 workflow JSON files
- [ ] Create and assign all credentials
- [ ] Update `OWNER/REPO` placeholders in GitHub API nodes
- [ ] Update webhook URLs in notification nodes
- [ ] Test each workflow manually (click "Execute Workflow")
- [ ] Activate workflows (toggle to active)
- [ ] Verify first scheduled run completes successfully

## Estimated Monthly Costs

| Service | Usage | Cost |
|---------|-------|------|
| Claude API | ~50 calls/week (pricing + articles + monitoring) | ~$50/mo |
| Ahrefs API | 3 keyword lookups/week | Included in $99/mo plan |
| N8N | 3 active workflows | $20/mo |
| GitHub API | ~10 pushes/week | Free |
| **Total** | | **~$70/mo** (excluding Ahrefs subscription) |
