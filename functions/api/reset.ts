
import { state } from '../_shared/state';
export const onRequest = async ({ request }: any) => {
  const before = state.seconds;
  state.seconds = 0;
  state.active = false;
  state.lastDelta = state.seconds - before;
  state.lastType = 'reset';
  state.lastEventId++;
  return new Response(JSON.stringify({ ok:true, method: request.method, ...state }), {
    headers: { 'content-type': 'application/json' },
  });
};
