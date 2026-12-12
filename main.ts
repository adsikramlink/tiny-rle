const fs = require('fs');
const s = fs.globSync('/input/*')[0];
const t = '' + fs.readFileSync(s);
const p = t.replace(/.*\n/, '');
const r = p.replace(/(.)\1*/g, m => m.length + m[0]);
fs.writeFileSync(s.replace(/in/g, 'out'), r);
