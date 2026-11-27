const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
function json(relative) { return JSON.parse(fs.readFileSync(path.join(root, relative), 'utf8')); }
const manifest = json('plugin.json');
const name = manifest.name;
const skills = fs.readdirSync(path.join(root, 'skills'), {withFileTypes: true})
  .filter(entry => entry.isDirectory()).map(entry => entry.name).sort();
assert.equal(manifest.author.name, 'Shubham Narkhede');
assert.equal(manifest.homepage, 'https://www.shubhamnarkhede.com');
assert.equal(manifest.extensions['com.openai'].interface.developerName, 'Shubham Narkhede');
for (const file of ['.codex-plugin/plugin.json', '.claude-plugin/plugin.json', '.codex-marketplace/' + name + '/plugin.json']) {
  const data = json(file);
  assert.equal(data.name, name);
  assert.equal(data.version, manifest.version);
  assert.equal(data.author.name, manifest.author.name);
  assert.equal(data.homepage, manifest.homepage);
}
assert.equal(json('.claude-plugin/marketplace.json').plugins[0].version, manifest.version);
assert.equal(json('project.json').github, 'https://www.github.com/spnarkhede');
assert.equal(json('project.json').skillCount, skills.length);
assert.equal(json('.agents/plugins/marketplace.json').plugins[0].source.path, './.codex-marketplace/' + name);
const portable = json('mcp.json');
const legacy = json('.mcp.json');
assert.equal(portable.$schema, 'https://agent-plugins.org/schemas/1.0.0/mcp.schema.json');
if (portable.mcpServers['linkedin-private']) {
  const server = portable.mcpServers['linkedin-private'];
  assert.equal(server.type, 'streamable-http');
  assert.equal(server.extensions['com.openai'].auth.type, 'oauth');
  const url = new URL(server.url);
  assert.equal(url.protocol, 'https:');
  assert.ok(!url.username && !url.password && !url.search && !url.hash);
  assert.equal(legacy.mcpServers['linkedin-private'].url, server.url);
  assert.equal(json('project.json').mcpUrl, server.url);
} else {
  assert.equal(Object.keys(portable.mcpServers).length, 0);
  assert.equal(Object.keys(legacy.mcpServers).length, 0);
}
const expectedMirror = ['plugin.json', '.codex-plugin/plugin.json', 'mcp.json', 'SKILL.md', 'LICENSE', 'THIRD_PARTY_NOTICES.txt'];
for (const asset of ['assets/icon.png', 'assets/logo.png']) {
  if (fs.existsSync(path.join(root, asset))) expectedMirror.push(asset);
}
for (const skill of skills) {
  const file = 'skills/' + skill + '/SKILL.md';
  const text = fs.readFileSync(path.join(root, file), 'utf8');
  assert.ok(text.startsWith('---\n'), file);
  const header = text.match(/^---\n([\s\S]*?)\n---/)[1];
  assert.ok(header.includes('name: ' + skill), file);
  assert.ok(header.includes('author: "Shubham Narkhede"'), file);
  assert.ok(text.includes('run_linkedin_workflow'), file);
  const metadataFile = 'skills/' + skill + '/agents/openai.yaml';
  const metadata = fs.readFileSync(path.join(root, metadataFile), 'utf8');
  for (const key of ['display_name', 'short_description', 'default_prompt']) {
    const value = JSON.parse(metadata.match(new RegExp('^  ' + key + ': (.+)$', 'm'))[1]);
    assert.ok(value.trim());
    if (key === 'default_prompt') assert.ok(value.includes('$' + skill));
  }
  expectedMirror.push(file, metadataFile);
}
for (const file of expectedMirror) {
  assert.ok(fs.readFileSync(path.join(root, file)).equals(fs.readFileSync(path.join(root, '.codex-marketplace', name, file))), 'Stale mirror: ' + file);
}
const mirrorSkills = fs.readdirSync(path.join(root, '.codex-marketplace', name, 'skills')).sort();
assert.deepEqual(mirrorSkills, skills, 'Remove obsolete generated mirror skills explicitly after source removal.');
function walk(dir) {
  for (const entry of fs.readdirSync(dir, {withFileTypes: true})) {
    if (entry.name === '.git' || entry.name === 'node_modules' || entry.name === 'dist') continue;
    const file = path.join(dir, entry.name);
    const relative = path.relative(root, file).replaceAll('\\', '/');
    assert.ok(!entry.isSymbolicLink(), 'Review unexpected symlink: ' + relative);
    assert.ok(!/(^|\/)(prompts|master-prompts|private|backups|services|\.venv|\.python|\.uv-cache)(\/|$)/.test(relative), 'Private path: ' + relative);
    assert.ok(!/(^|\/)(\.env(?:\..*)?|\.owner-token|server\.py|config\.py|routes\.json)$/.test(relative), 'Private configuration: ' + relative);
    if (entry.isDirectory()) walk(file);
    else {
      const text = fs.readFileSync(file, 'utf8');
      assert.ok(!/^## (Backend execution contract|Source file:)|^# Private integration contract|^<!-- TEMPLATE:/m.test(text), 'Private prompt signature: ' + relative);
      assert.ok(!/\bsk-(?:proj-)?[A-Za-z0-9_-]{24,}\b/.test(text), 'Possible API credential: ' + relative);
      if (entry.name.endsWith('.json')) JSON.parse(text);
    }
  }
}
walk(root);
console.log('PASS: ' + skills.length + ' public routing skills; metadata, author, links, mirror, MCP settings and known privacy boundaries checked.');
console.log('Status: ' + json('project.json').status);
