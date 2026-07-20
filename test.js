const fs = require('fs');
const data = fs.readFileSync('update-log.yaml', 'utf8');

function parseUpdateLog(yamlText) {
  const lines = yamlText.split('\n');
  const versions = [];
  let currentVersion = null;
  let currentCategory = null;
  for (let i = 0; i < lines.length; i++) {
    let line = lines[i];
    const trimmed = line.trim();
    if (!trimmed) continue;
    if (trimmed.startsWith('New Version ')) {
      if (currentVersion) { versions.push(currentVersion); }
      const versionMatch = trimmed.match(/^New Version\s+(.+?)\s+(\d+\.\d+\.\d+[a-zA-Z]*)(?:\s+(.+))?$/);
      if (versionMatch) {
        currentVersion = { name: versionMatch[1].trim(), version: versionMatch[2].trim(), type: versionMatch[3] ? versionMatch[3].trim() : '', sections: {} };
      } else {
        const parts = trimmed.split(' ');
        currentVersion = { name: parts.length>2?parts[2]:'Unknown', version: parts.length>3?parts[3]:'0.0.0', type: parts.length>4?parts.slice(4).join(' '):'', sections: {} };
      }
      currentCategory = null;
      continue;
    }
    const categoryMatch = trimmed.match(/^\[([+\-=!@?~])\]\s*(.*)$/);
    if (categoryMatch && currentVersion) {
      const symbol = categoryMatch[1];
      const content = categoryMatch[2].trim();
      const symbolMap = {'+':'added','=':'changed','!':'fixed','-':'removed','?':'note','@':'optimization','~':'buff'};
      const categoryName = symbolMap[symbol];
      if (categoryName) {
        if (!currentVersion.sections[categoryName]) { currentVersion.sections[categoryName] = []; }
        if (content) { currentVersion.sections[categoryName].push(content); }
        currentCategory = categoryName;
        continue;
      }
    }
    if (currentVersion && !trimmed.startsWith('[') && !trimmed.startsWith('New Version')) {
      if (line.startsWith(' ') || line.startsWith('\t')) {
        if (currentCategory && currentVersion.sections[currentCategory]) {
          const content = line.trim();
          if (content.startsWith('+ ') || content.startsWith('- ')) {
            currentVersion.sections[currentCategory].push(content);
          } else {
            currentVersion.sections[currentCategory].push(content);
          }
        }
      } else if ((trimmed.startsWith('+ ') || trimmed.startsWith('- ')) && currentCategory) {
        currentVersion.sections[currentCategory].push(trimmed);
      } else if (currentCategory && line.match(/^\s+/)) {
        currentVersion.sections[currentCategory].push(trimmed);
      }
    }
  }
  if (currentVersion) { versions.push(currentVersion); }
  return versions;
}

const versions = parseUpdateLog(data);
console.log('Number of versions:', versions.length);
if (versions.length > 0) {
  console.log('First version:', JSON.stringify(versions[0], null, 2));
}
// Let's also print each version's sections keys
versions.forEach((v, idx) => {
  console.log(`Version ${v.name} ${v.version}:`, Object.keys(v.sections));
});
