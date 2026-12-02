const fs = require('fs');
const path = require('path');

// Read links from the Obsidian note (copied into data/links.md by publish.sh)
const { parseLinks } = require('./notes');
const links = parseLinks(fs.readFileSync('./data/links.md', 'utf8'));

// Posters: each quote as a poster, showing the ==highlighted== excerpt
const { generatePostersPage } = require('./posters');
fs.mkdirSync('./posters', { recursive: true });
fs.writeFileSync('./posters/index.html', generatePostersPage(links));
console.log('✓ Built posters/index.html from ' + links.length + ' links');

// Ideas: Wikipedia pages as white posters with drawings, from the "Wikipedia ideas" note
if (fs.existsSync('./data/ideas.md')) {
  const { generateIdeasPage } = require('./ideas');
  const ideas = parseLinks(fs.readFileSync('./data/ideas.md', 'utf8'));
  fs.writeFileSync('./ideas/index.html', generateIdeasPage(ideas));
  console.log('✓ Built ideas/index.html from ' + ideas.length + ' ideas');
}
