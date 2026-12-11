import { Simulator } from '../src/simulator.js';
/** Run the Pico no faster than real time: idle time (WFI) advances only up to the wall clock. */
export function runPaced(sim: Simulator) {
  const { rp2040, clock } = sim; const cycleNanos = 8;
  const t0 = performance.now(), s0 = clock.nanos; let stopped = false;
  (sim as any).paced = { busyNs: 0, idleNs: 0 };
  const slice = () => {
    if (stopped) return;
    const target = s0 + (performance.now() - t0) * 1e6;
    const end = performance.now() + 20;
    while (clock.nanos < target && performance.now() < end) {
      for (let i = 0; i < 20000 && clock.nanos < target; i++) {
        if (rp2040.core.waiting) {
          const dt = Math.min(clock.nanosToNextAlarm, target - clock.nanos);
          clock.tick(dt); (sim as any).paced.idleNs += dt;
          if (dt <= 0) break;
        } else { const c = rp2040.core.executeInstruction(); clock.tick(c * cycleNanos); (sim as any).paced.busyNs += c * cycleNanos; }
      }
    }
    setTimeout(slice, clock.nanos >= target ? 4 : 0);
  };
  slice();
  return () => { stopped = true; };
}
