// Refresh public compatibility metadata and the nested Codex package only.
const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'plugin.json'), 'utf8'));
const projectPath = path.join(root, 'project.json');
const project = JSON.parse(fs.readFileSync(projectPath, 'utf8'));
const skills = fs.readdirSync(path.join(root, 'skills'), {withFileTypes: true})
  .filter(entry => entry.isDirectory()).map(entry => entry.name).sort();
function write(relative, text) {
  const target = path.join(root, relative);
  fs.mkdirSync(path.dirname(target), {recursive: true});
  fs.writeFileSync(target, text);
}
function json(relative, data) { write(relative, JSON.stringify(data, null, 2) + '\n'); }
const identity = {name: manifest.name, version: manifest.version, description: manifest.description,
  author: manifest.author, homepage: manifest.homepage, license: manifest.license};
json('.codex-plugin/plugin.json', {...identity, skills: './skills/', interface: manifest.extensions['com.openai'].interface});
json('.claude-plugin/plugin.json', identity);
const claudeMarket = JSON.parse(fs.readFileSync(path.join(root, '.claude-plugin/marketplace.json'), 'utf8'));
claudeMarket.name = manifest.name;
claudeMarket.owner = manifest.author;
claudeMarket.metadata = {description: manifest.description};
claudeMarket.plugins = [{...identity, source: './', category: 'productivity'}];
json('.claude-plugin/marketplace.json', claudeMarket);
const codexMarket = JSON.parse(fs.readFileSync(path.join(root, '.agents/plugins/marketplace.json'), 'utf8'));
codexMarket.name = manifest.name;
codexMarket.plugins[0].name = manifest.name;
codexMarket.plugins[0].source.path = './.codex-marketplace/' + manifest.name;
json('.agents/plugins/marketplace.json', codexMarket);
json('project.json', {...project, name: manifest.name, version: manifest.version,
  author: manifest.author, website: manifest.homepage, skillCount: skills.length});
const packageRoot = '.codex-marketplace/' + manifest.name + '/';
const files = ['plugin.json', '.codex-plugin/plugin.json', 'mcp.json', 'SKILL.md', 'LICENSE', 'THIRD_PARTY_NOTICES.txt'];
for (const asset of ['assets/icon.png', 'assets/logo.png']) {
  if (fs.existsSync(path.join(root, asset))) files.push(asset);
}
for (const skill of skills) files.push('skills/' + skill + '/SKILL.md', 'skills/' + skill + '/agents/openai.yaml');
for (const file of files) write(packageRoot + file, fs.readFileSync(path.join(root, file)));
console.log('Synchronized ' + skills.length + ' public skills and compatibility metadata. No private directories accessed.');
