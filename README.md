# LinkedIn Profile Optimizer

**Author:** [Shubham Narkhede](https://www.shubhamnarkhede.com)  
**Website:** https://www.shubhamnarkhede.com  
**GitHub:** https://www.github.com/spnarkhede

A bundle of **32 public routing skills**, packaged for Claude Code, Codex and portable plugin clients. It connects to a separately hosted private MCP server. This repository does not include master prompts, model credentials or the private server implementation.

## What this is

A skill bundle distributed as plugins, with optional remote MCP connection metadata. It is not a standalone MCP server. Installing it does not supply a model, deployment or access to a paid AI subscription. The public wrappers are readable; the private workflow instructions stay on the owner-controlled server. Generated output can still leak instructions, so no absolute prompt secrecy guarantee is possible.

## First-time setup

The endpoint is intentionally unconfigured. After deploying your private MCP and its OAuth provider, run:

```shell
node scripts/configure-mcp.cjs https://YOUR-VERIFIED-HOST/mcp
node scripts/check-public.cjs
```

This writes a portable `mcp.json` and Claude-compatible `.mcp.json`, then refreshes the Codex package. It embeds no credentials. Users authenticate using their client's supported OAuth flow. Your backend must actually implement that flow and a working inference service.

Claude Code: add this local folder through `/plugin marketplace add ./`, then install `linkedin-profile-optimizer@linkedin-profile-optimizer` through the plugin menu. For Codex, register the local marketplace in `.agents/plugins/marketplace.json` using your client's supported plugin settings. Client compatibility and login must be tested in the target app.

ChatGPT: connect the deployed HTTPS `/mcp` endpoint through its custom MCP/plugin connection flow. A GitHub repository alone does not install a chat connection. The server exposes workflow discovery and execution; the packaged skills add client orchestration. Claude web, Claude Code and other AI clients have separate installation and remote MCP capabilities; do not assume one installation configures them all.

## Available skills

- [`attention-grabbing-headline`](skills/attention-grabbing-headline/SKILL.md)
- [`brutal-reality-check`](skills/brutal-reality-check/SKILL.md)
- [`content-marketing`](skills/content-marketing/SKILL.md)
- [`corporate-headshot-woman`](skills/corporate-headshot-woman/SKILL.md)
- [`founder-portrait-woman`](skills/founder-portrait-woman/SKILL.md)
- [`impact-experience-section`](skills/impact-experience-section/SKILL.md)
- [`linkedin-about-four-paragraphs`](skills/linkedin-about-four-paragraphs/SKILL.md)
- [`linkedin-authority`](skills/linkedin-authority/SKILL.md)
- [`linkedin-banner`](skills/linkedin-banner/SKILL.md)
- [`linkedin-banner-style-2`](skills/linkedin-banner-style-2/SKILL.md)
- [`linkedin-comment-drafter`](skills/linkedin-comment-drafter/SKILL.md)
- [`linkedin-content-planner`](skills/linkedin-content-planner/SKILL.md)
- [`linkedin-employee-advocacy`](skills/linkedin-employee-advocacy/SKILL.md)
- [`linkedin-engager-analytics`](skills/linkedin-engager-analytics/SKILL.md)
- [`linkedin-hook-extractor`](skills/linkedin-hook-extractor/SKILL.md)
- [`linkedin-humanizer`](skills/linkedin-humanizer/SKILL.md)
- [`linkedin-interviewer`](skills/linkedin-interviewer/SKILL.md)
- [`linkedin-photo-woman`](skills/linkedin-photo-woman/SKILL.md)
- [`linkedin-post-writer`](skills/linkedin-post-writer/SKILL.md)
- [`linkedin-profile-optimizer`](skills/linkedin-profile-optimizer/SKILL.md)
- [`linkedin-reply-handler`](skills/linkedin-reply-handler/SKILL.md)
- [`linkedin-repurposer`](skills/linkedin-repurposer/SKILL.md)
- [`linkedin-thread-monitor`](skills/linkedin-thread-monitor/SKILL.md)
- [`magnetic-about-section`](skills/magnetic-about-section/SKILL.md)
- [`modern-workspace-woman`](skills/modern-workspace-woman/SKILL.md)
- [`one-page-ats-resume`](skills/one-page-ats-resume/SKILL.md)
- [`personal-branding`](skills/personal-branding/SKILL.md)
- [`professional-profile-photo`](skills/professional-profile-photo/SKILL.md)
- [`resume-linkedin-post-generator`](skills/resume-linkedin-post-generator/SKILL.md)
- [`sales-lead-generation`](skills/sales-lead-generation/SKILL.md)
- [`skills-that-get-you-found`](skills/skills-that-get-you-found/SKILL.md)

## Publish to your GitHub repository

Create an empty repository in your GitHub account, then run these commands **inside this exported folder**, replacing the remote with the real repository URL:

```shell
git init
git add .
git diff --cached --stat
git commit -m "Initial public plugin package"
git remote add origin YOUR_REAL_REPOSITORY_URL
git branch -M main
git push -u origin main
```

Run the validator before staging. Upload only this folder, never the parent workspace, backend, backups or original repository history. No remote repository URL is fabricated in these manifests. Keep the private backend in a different private repository with Vercel root set to the MCP application folder.

## Maintenance

Edit public wrappers in `skills/`. Run `node scripts/sync-package.cjs` after changing source metadata or skills. Keep all package identities and versions aligned. Run `node scripts/check-public.cjs` before pushing; GitHub Actions repeats that check. See [SECURITY.md](SECURITY.md) for the privacy boundary. Source attribution is retained in [THIRD_PARTY_NOTICES.txt](THIRD_PARTY_NOTICES.txt).
