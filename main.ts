const fs=require('fs');
let s=fs.readFileSync(process.argv[2],'utf8');
s=s.replace(/[ \t]+/g,' ').replace(/^ | $/gm,'');
process.stdout.write(s);
