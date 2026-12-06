let e=[],t=[],n,r=``;function i(i){return n&&r===i||(r=i,n=import(
/* @vite-ignore */
`${i}/pgauss/pgauss.mjs`).then(n=>n.default({print:t=>e.push(t),printErr:e=>t.push(e)}))),n}self.onmessage=async r=>{let{id:a,command:o,data:s,base:c}=r.data;try{let n=await i(c);e=[],t=[],n.FS.writeFile(`/file`,new Uint8Array(s));let r=n.callMain([o,`/file`]);try{n.FS.unlink(`/file`)}catch{}if(r||!e.length)throw Error(t.join(` `)||`pgauss returned ${r}`);self.postMessage({id:a,json:JSON.parse(e.join(`
`))})}catch(e){n=void 0,self.postMessage({id:a,error:e.message})}};