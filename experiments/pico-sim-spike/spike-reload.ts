import fs from 'fs';
import { Simulator } from '../src/simulator.js';
import { USBCDC } from '../src/usb/cdc.js';
import { ConsoleLogger, LogLevel } from '../src/utils/logging.js';
import { bootromB1 } from './bootrom.js';
import { loadUF2, loadCircuitpythonFlashImage } from './load-flash.js';
const sim = new Simulator(); const mcu = sim.rp2040;
mcu.loadBootrom(bootromB1); { const r = mcu.sio.readUint32.bind(mcu.sio); mcu.sio.readUint32 = (o: number) => o === 8 ? (r(o) | 2) : r(o); } mcu.logger = new ConsoleLogger(LogLevel.Error);
loadUF2('cp7.uf2', mcu); loadCircuitpythonFlashImage('fat-a.img', mcu);
const t0=Date.now(); const ms=()=>`wall=${Date.now()-t0} sim=${(sim.clock.nanos/1e6).toFixed(0)}`;
const cdc = new USBCDC(mcu.usbCtrl); let buf=''; let swapped=false; let tSwap=0;
cdc.onDeviceConnected=()=>console.log(`[usb ${ms()}]`);
cdc.onSerialData=(v)=>{ const s=Buffer.from(v).toString(); buf+=s;
  if (s.includes('MARK-A')) { console.log(`[${s.trim()} ${ms()}]`); if(!swapped){ swapped=true;
     setTimeout(()=>{ tSwap=Date.now(); console.log('[ctrl-C, swap flash, ctrl-D]'); cdc.sendSerialByte(3);
       setTimeout(()=>{ mcu.flash.set(fs.readFileSync('fat-b.img'), 0x100000); cdc.sendSerialByte(4); }, 300); }, 500); } }
  if (s.includes('MARK-B')) { console.log(`[MARK-B ${ms()} — ${Date.now()-tSwap}ms after swap]`); process.exit(0); } };
setTimeout(()=>{console.log('timeout; tail:', JSON.stringify(buf.slice(-300))); process.exit(1)}, 60000);
mcu.core.PC=0x10000000; sim.execute();
