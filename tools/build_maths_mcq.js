// Builds content/maths/mcq.json (Tests tab) from the mcq banks in maths/ch/ch1.js … ch14.js.
// Each question: [question, [correct, wrong, wrong, wrong], explanation]. Run: node tools/build_maths_mcq.js
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..'),out={};
for(let n=1;n<=14;n++){const f=path.join(root,'maths/ch/ch'+n+'.js');if(!fs.existsSync(f))continue;
 const window={};new Function('window',fs.readFileSync(f,'utf8'))(window);
 const bank=window.CH.mcq||[];bank.forEach((q,i)=>{if(q.length!==3||q[1].length!==4)throw new Error('ch'+n+' q'+(i+1)+' is malformed')});
 out['ch'+n]=bank;console.log('ch'+n,bank.length,'questions')}
fs.mkdirSync(path.join(root,'content/maths'),{recursive:true});
fs.writeFileSync(path.join(root,'content/maths/mcq.json'),JSON.stringify(out));
