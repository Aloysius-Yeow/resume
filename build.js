/* CLI: node build.js — generates index.html from content.json + template.html */
const fs = require('fs');
const path = require('path');
const { buildSite } = require('./site-builder.js');

const root = __dirname;
const content = JSON.parse(fs.readFileSync(path.join(root, 'content.json'), 'utf8'));
const template = fs.readFileSync(path.join(root, 'template.html'), 'utf8');
fs.writeFileSync(path.join(root, 'index.html'), buildSite(content, template));
console.log('Built index.html from content.json');
