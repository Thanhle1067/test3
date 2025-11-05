
// Simple in-memory state for Pages Functions (non-persistent, per-isolate)
export const state = {
  seconds: 0,
  lastEventId: 0,
  lastDelta: 0,
  lastType: 'normal' as 'normal'|'reset'|'add'|'start'|'stop',
  active: false,
};

let ticking = false;
function ensureTicker(){
  if (ticking) return;
  ticking = true;
  setInterval(()=>{
    if (state.active) {
      state.seconds = Math.max(0, state.seconds - 1);
      if (state.seconds === 0) state.active = false;
    }
  }, 1000);
}
ensureTicker();
