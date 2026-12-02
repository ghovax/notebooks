let e;self.onmessage=async t=>{let{id:n,command:r,data:i,base:a}=t.data;try{e??=import(
/* @vite-ignore */
`${a}/pgauss/pgauss.mjs`).then(e=>e.default);let t=[],o=[],s=await(await e)({print:e=>t.push(e),printErr:e=>o.push(e)});s.FS.writeFile(`/file`,new Uint8Array(i));let c=s.callMain([r,`/file`]);if(c||!t.length)throw Error(o.join(` `)||`pgauss returned ${c}`);self.postMessage({id:n,json:JSON.parse(t.join(`
`))})}catch(e){self.postMessage({id:n,error:e.message})}};