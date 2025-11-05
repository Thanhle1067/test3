
import { state } from '../_shared/state';
export const onRequestGet = async () => {
  return new Response(JSON.stringify({ ok:true, ...state }), {
    headers: { 'content-type': 'application/json' },
  });
};
