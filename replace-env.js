const fs = require('fs');
const path = require('path');

const htmlPath = path.join(__dirname, 'index.html');
let html = fs.readFileSync(htmlPath, 'utf8');

html = html.replace(/\{\{ SUPABASE_URL \}\}/g, process.env.SUPABASE_URL || '');
html = html.replace(/\{\{ SUPABASE_ANON_KEY \}\}/g, process.env.SUPABASE_ANON_KEY || '');

fs.writeFileSync(htmlPath, html);
console.log('✅ Placeholders reemplazados con variables de entorno');