import fs from'node:fs';const k=fs.readdirSync('/input')[0],b=fs.readFileSync('/input/'+k,'utf8').trimEnd().split('\n'),t=+b[0];fs.writeFileSync('/output/'+k.slice(0,-2)+'out',b.slice(1,t+1).map(s=>s.replace(/(.)\1*/g,m=>m.length+m[0])).join('\n')+'\n');
//rle
