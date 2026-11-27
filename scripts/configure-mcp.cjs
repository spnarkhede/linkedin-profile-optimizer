const fs = require('node:fs');
const path = require('node:path');
const {execFileSync} = require('node:child_process');
const root = path.resolve(__dirname, '..');
const input = process.argv[2];
if (!input) throw new Error('Usage: node scripts/configure-mcp.cjs https://YOUR-REAL-HOST/mcp');
const url = new URL(input);
if (url.protocol !== 'https:' || url.username || url.password || url.search || url.hash
    || !url.hostname || url.hostname.endsWith('.invalid')) {
  throw new Error('Use the actual HTTPS MCP endpoint without credentials, query or fragment.');
}
const portable = {$schema: 'https://agent-plugins.org/schemas/1.0.0/mcp.schema.json', mcpServers: {
  'linkedin-private': {type: 'streamable-http', url: url.href,
    extensions: {'com.openai': {auth: {type: 'oauth'}}}}}};
fs.writeFileSync(path.join(root, 'mcp.json'), JSON.stringify(portable, null, 2) + '\n');
fs.writeFileSync(path.join(root, '.mcp.json'), JSON.stringify({mcpServers: {
  'linkedin-private': {type: 'http', url: url.href}}}, null, 2) + '\n');
const projectPath = path.join(root, 'project.json');
const project = JSON.parse(fs.readFileSync(projectPath, 'utf8'));
project.mcpUrl = url.href;
project.status = 'Endpoint configured; deployment, OAuth and live generation require verification';
fs.writeFileSync(projectPath, JSON.stringify(project, null, 2) + '\n');
execFileSync(process.execPath, [path.join(__dirname, 'sync-package.cjs')], {stdio: 'inherit'});
console.log('Configured public endpoint metadata only. No authentication or reachability check performed.');
