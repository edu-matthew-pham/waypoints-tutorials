import { Simulator } from '../src/simulator.js';
import { USBCDC } from '../src/usb/cdc.js';
import { ConsoleLogger, LogLevel } from '../src/utils/logging.js';
import { bootromB1 } from './bootrom.js';
const post = (m:any)=> (self as any).postMessage(m);
self.onmessage = async (e:any) => {
  const m = e.data;
  if (m.type==='start') {
    const sim = new Simulator(); const mcu = sim.rp2040; (self as any).mcu=mcu; (self as any).sim=sim;
    mcu.loadBootrom(bootromB1); mcu.logger = new ConsoleLogger(LogLevel.Error);
    const uf2 = new Uint8Array(m.uf2);
    for (let o=0;o+512<=uf2.length;o+=512){ const v=new DataView(uf2.buffer,o,512);
      if (v.getUint32(0,true)!==0x0a324655) continue; const addr=v.getUint32(12,true), size=v.getUint32(16,true);
      mcu.flash.set(uf2.subarray(o+32,o+32+size), addr-0x10000000); }
    mcu.flash.set(new Uint8Array(m.fat), 0x100000);
    const cdc = new USBCDC(mcu.usbCtrl);
    cdc.onSerialData = (v)=>post({type:'serial', text:new TextDecoder().decode(v)});
    const orig = mcu.usbCtrl.onEndpointWrite!;
    mcu.usbCtrl.onEndpointWrite=(ep,buf)=>{ orig(ep,buf); if(ep===5) post({type:'midi', bytes:Array.from(buf), sim:sim.clock.nanos/1e6}); };
    // inputs: lever + keypad same model as Node test
    const ROWS=[2,3,4,5], COLS=[6,7,8,9], LEVER=16; const pressed=new Set<string>(); let lever=false;
    const pin=(i:number)=>mcu.gpio[i]; const pulled=(i:number)=>pin(i).pulldownEnabled&&!pin(i).pullupEnabled?false:true;
    const settle=()=>{ for(const i of [...ROWS,...COLS]){ if(pin(i).outputEnable) continue; let v=pulled(i);
      for(const k of pressed){const [r,c]=k.split(',').map(Number);const a=ROWS[r],b=COLS[c];const o=i===a?b:i===b?a:-1;if(o<0)continue;if(pin(o).outputEnable) v=v&&pin(o).outputValue;}
      if(pin(i).rawInputValue!==v) pin(i).setInputValue(v);} const lv=lever?false:pulled(LEVER); if(pin(LEVER).rawInputValue!==lv) pin(LEVER).setInputValue(lv); };
    for(const i of [...ROWS,...COLS,LEVER]) pin(i).addListener(settle); setInterval(settle,5);
    mcu.adc.channelValues[0]=2048; mcu.adc.channelValues[1]=2048;
    (self as any).input=(k:any)=>{ if(k.key){ k.down?pressed.add(k.key):pressed.delete(k.key);} if(k.adc) mcu.adc.channelValues[k.adc[0]]=k.adc[1]; settle(); };
    const t0=performance.now(); setInterval(()=>post({type:'speed', wall:performance.now()-t0, sim:sim.clock.nanos/1e6}),2000);
    mcu.core.PC=0x10000000; sim.execute();
  } else if (m.type==='input') (self as any).input(m);
};
