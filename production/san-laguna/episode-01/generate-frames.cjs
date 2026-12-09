// Deterministic SVG frames from the approved HTML; no browser or paid service needed.
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const html = fs.readFileSync(path.join(__dirname,'episode.html'),'utf8');
const src = html.split('<script>')[1].split('window.frame=frame;')[0];
const frame = vm.runInNewContext(src+'\nframe');
const dir=process.argv[2];
if(!dir) throw Error('output directory required');
fs.mkdirSync(dir,{recursive:true});
for(let i=0;i<3600;i++){
 const svg=frame(i/30);
 if(!svg.startsWith('<svg')||!svg.includes('width="1080" height="1920"'))throw Error('Invalid frame '+i);
 fs.writeFileSync(path.join(dir,i+'.svg'),svg);
}
console.log('3600 SVG frames generated');
