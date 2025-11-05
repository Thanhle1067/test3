
import { state } from '../_shared/state';
export const onRequest = async ({ request }: any) => {
  state.active = false;
  state.lastType = 'stop';
  state.lastEventId++;
  return new Response(JSON.stringify({ ok:true, method: request.method, ...state }), {
    headers: { 'content-type': 'application/json' },
  });
};
