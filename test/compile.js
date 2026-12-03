const solc = require('solc'); const fs = require('fs'); const path = require('path');
const src = fs.readFileSync('contracts/MADT.sol','utf8');
const input = { language:'Solidity', sources:{'MADT.sol':{content:src}},
  settings:{ optimizer:{enabled:true,runs:200}, evmVersion:'paris', outputSelection:{'*':{'*':['abi','evm.bytecode.object']}} } };
function findImports(p){ try { return {contents: fs.readFileSync(path.join('node_modules',p),'utf8')}; } catch(e){ return {error:'not found '+p}; } }
const out = JSON.parse(solc.compile(JSON.stringify(input),{import:findImports}));
(out.errors||[]).forEach(e=>console.log(e.severity, e.formattedMessage));
if ((out.errors||[]).some(e=>e.severity==='error')) process.exit(1);
const c = out.contracts['MADT.sol'].MADT;
fs.writeFileSync(path.join(__dirname,'MADT.json'), JSON.stringify({abi:c.abi, bytecode:'0x'+c.evm.bytecode.object}));
console.log('compiled, bytecode bytes:', c.evm.bytecode.object.length/2);
