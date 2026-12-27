import{readdirSync as r,readFileSync as d,writeFileSync as w}from'node:fs';
for(let f of r(i=process.env.MAKEFUN_INPUT_DIR||'/input'))if(f.endsWith('.in')){let b=d(i+'/'+f);for(let k=0;k<b.length;k++)b[k]=b[k]>96&&b[k]<123?b[k]-32:b[k]>64&&b[k]<91?b[k]+32:b[k];w((process.env.MAKEFUN_OUTPUT_DIR||'/output')+'/'+f.replace('.in','.out'),b)}
