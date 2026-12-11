import { Simulator } from '../src/simulator.js';
import { USBCDC } from '../src/usb/cdc.js';
import { ConsoleLogger, LogLevel } from '../src/utils/logging.js';
import { bootromB1 } from './bootrom.js';
import { runPaced } from './paced.js';
import { loadUF2, loadCircuitpythonFlashImage } from './load-flash.js';
const [img, fat, secs='25'] = process.argv.slice(2);
const sim = new Simulator(); const mcu = sim.rp2040;
mcu.loadBootrom(bootromB1); { const r = mcu.sio.readUint32.bind(mcu.sio); mcu.sio.readUint32 = (o: number) => o === 8 ? (r(o) | 2) : r(o); } mcu.logger = new ConsoleLogger(LogLevel.Error);
loadUF2(img, mcu); loadCircuitpythonFlashImage(fat, mcu);
const t0 = Date.now(); const ms = () => `wall=${Date.now()-t0} sim=${(sim.clock.nanos/1e6).toFixed(0)}`;
const cdc = new USBCDC(mcu.usbCtrl);
cdc.onSerialData = (v) => process.stdout.write(Buffer.from(v).toString());
const orig = mcu.usbCtrl.onEndpointWrite!;
mcu.usbCtrl.onEndpointWrite = (ep, buf) => {
  orig(ep, buf);
  const cdcIn = (cdc as any).inEndpoint;
  if (ep !== 0 && ep !== cdcIn) console.log(`[EP${ep} ${ms()}] ${Array.from(buf).map(b=>b.toString(16).padStart(2,'0')).join(' ')}`);
};
setTimeout(() => { const d=(cdc as any).descriptors; console.log('\n[descriptors bytes]', d.length);
  // list interfaces
  let i=0; while(i<d.length){const l=d[i],t=d[i+1]; if(t===4) console.log(` iface ${d[i+2]} class ${d[i+5]} sub ${d[i+6]} eps ${d[i+4]}`); if(t===5) console.log(`   ep 0x${d[i+2].toString(16)} attr ${d[i+3]}`); i+=l||1;}
  process.exit(0); }, +secs*1000);
mcu.core.PC = 0x10000000; runPaced(sim);
