// 테스트 데이터(학번 000000001)를 화면에서 먼저 신청한 뒤 실행. 운영 데이터에는 쓰지 말 것.
// SUPABASE_URL=... ANON_KEY=... node attack.mjs
const { SUPABASE_URL: url, ANON_KEY: key } = process.env;
if (!url || !key) throw new Error('SUPABASE_URL, ANON_KEY 필요');
const call = (method, q = '', body) => fetch(`${url}/rest/v1/applications${q}`, {
  method, body: body && JSON.stringify(body),
  headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', Prefer: 'count=exact' },
});
const touched = r => r.ok && !/\/0$/.test(r.headers.get('content-range') ?? '');
const report = (id, pass, r) => console.log(id, pass ? 'PASS' : 'FAIL', `(HTTP ${r.status})`);
const target = '?student_id=eq.000000001';

let r = await call('GET', '?select=*');
const rows = r.ok ? await r.json() : [];
report('B1 조회', rows.length === 0, r);
r = await call('PATCH', target, { name: 'hacked' });
report('B2 수정', !touched(r), r);
r = await call('POST', '', { student_id: 'abc', name: '', choice1: 1, choice2: 1, choice3: 99 });
report('B3 잘못된 값', !r.ok, r);
r = await call('DELETE', target);
report('B2 삭제', !touched(r), r);
