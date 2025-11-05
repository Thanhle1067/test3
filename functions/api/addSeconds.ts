
import { state } from '../_shared/state';
export const onRequest = async ({ request }: any) => {
  const url = new URL(request.url);
  const s = url.searchParams.get('s') || url.searchParams.get('seconds') || '0';
  const add = parseInt(s, 10) || 0;
  const before = state.seconds;
  state.seconds += add;
  if (state.seconds < 0) state.seconds = 0;
  state.lastDelta = state.seconds - before;
  state.lastType = 'add';
  state.lastEventId++;
  return new Response(JSON.stringify({ ok:true, method: request.method, ...state }), {
    headers: { 'content-type': 'application/json' },
  });
};
