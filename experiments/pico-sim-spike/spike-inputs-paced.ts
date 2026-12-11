import { Simulator } from '../src/simulator.js';
import { USBCDC } from '../src/usb/cdc.js';
import { ConsoleLogger, LogLevel } from '../src/utils/logging.js';
import { GPIOPinState } from '../src/gpio-pin.js';
import { bootromB1 } from './bootrom.js';
import { runPaced } from './paced.js';
import { loadUF2, loadCircuitpythonFlashImage } from './load-flash.js';
const [img, fat] = process.argv.slice(2);
const sim = new Simulator(); const mcu = sim.rp2040;
mcu.loadBootrom(bootromB1); { const r = mcu.sio.readUint32.bind(mcu.sio); mcu.sio.readUint32 = (o: number) => o === 8 ? (r(o) | 2) : r(o); } mcu.logger = new ConsoleLogger(LogLevel.Error);
loadUF2(img, mcu); loadCircuitpythonFlashImage(fat, mcu);
const t0 = Date.now(); const simMs = () => sim.clock.nanos/1e6;
const ms = () => `wall=${Date.now()-t0} sim=${simMs().toFixed(0)}`;
const cdc = new USBCDC(mcu.usbCtrl);
cdc.onSerialData = (v) => process.stdout.write(Buffer.from(v).toString());

// --- pretend hardware: keypad 4x4 (rows GP2-5, cols GP6-9), lever GP16 to GND, stick on ADC0/1
const ROWS=[2,3,4,5], COLS=[6,7,8,9], LEVER=16;
const pressed = new Set<string>(); let leverDown=false;
const pin = (i:number)=>mcu.gpio[i];
const driven = (i:number):boolean|null => pin(i).outputEnable ? pin(i).outputValue : null;
const pulled = (i:number):boolean => pin(i).pullupEnabled ? true : pin(i).pulldownEnabled ? false : true;
function settle(){
  for (const i of [...ROWS,...COLS]) {
    if (pin(i).outputEnable) continue;
    let v = pulled(i);
    for (const k of pressed){ const [r,c]=k.split(',').map(Number); const a=ROWS[r], b=COLS[c];
      const other = i===a? b : i===b? a : -1; if(other<0) continue; const d=driven(other); if(d!==null) v = v && d; }
    if (pin(i).rawInputValue!==v) pin(i).setInputValue(v);
  }
  const lv = leverDown ? false : pulled(LEVER);
  if (pin(LEVER).rawInputValue!==lv) pin(LEVER).setInputValue(lv);
}
for (const i of [...ROWS,...COLS,LEVER]) pin(i).addListener(()=>settle());
// pulls change without a value change of outputs; settle periodically too (cheap)
setInterval(settle, 5);
mcu.adc.channelValues[0]=2048; mcu.adc.channelValues[1]=2048;

let tPress=0;
const orig = mcu.usbCtrl.onEndpointWrite!;
const names:any={0x8:'NoteOff',0x9:'NoteOn',0xb:'CC',0xe:'PitchBend'};
mcu.usbCtrl.onEndpointWrite = (ep, buf) => { orig(ep, buf);
  if (ep===5) for (let i=0;i+3<buf.length;i+=4){ const cin=buf[i]&0xf; console.log(`[MIDI ${ms()} +${Date.now()-tPress}ms since action] ${names[cin]??cin} ${buf[i+2]} ${buf[i+3]}`);} };
const act=(label:string,f:()=>void)=>{ console.log(`\n>> ${label} (${ms()})`); tPress=Date.now(); f(); settle(); };
const seq:[number,string,()=>void][] = [
 [16000,'press key row0 col0 (expect NoteOn 60)',()=>pressed.add('0,0')],
 [18000,'release it',()=>pressed.delete('0,0')],
 [20000,'press row1 col2 (k=6, expect 71)',()=>pressed.add('1,2')],
 [22000,'release',()=>pressed.delete('1,2')],
 [24000,'hold lever, press row0 col1 (expect 62+1=63)',()=>{leverDown=true;pressed.add('0,1');}],
 [26000,'release both',()=>{pressed.delete('0,1');leverDown=false;}],
 [28000,'stick X full right (expect PitchBend up)',()=>{mcu.adc.channelValues[0]=4095;}],
 [30000,'stick Y full down (expect CC1 127)',()=>{mcu.adc.channelValues[1]=0;}],
 [32000,'stick back to middle',()=>{mcu.adc.channelValues[0]=2048;mcu.adc.channelValues[1]=2048;}],
];
for (const [t,l,f] of seq) setTimeout(()=>act(l,f), t);
setTimeout(()=>process.exit(0), 36000);
mcu.core.PC = 0x10000000; runPaced(sim);
