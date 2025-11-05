
import { state } from '../_shared/state';
export const onRequest = async ({ request }: any) => {
  const url = new URL(request.url);
  const s = url.searchParams.get('s') || '0';
  const add = parseInt(s, 10) || 0;
  const before = state.seconds;
  if (add > 0) state.seconds += add;
  state.active = true;
  state.lastDelta = state.seconds - before;
  state.lastType = 'start';
  state.lastEventId++;
  return new Response(JSON.stringify({ ok:true, method: request.method, ...state }), {
    headers: { 'content-type': 'application/json' },
  });
};
