import csv, sys
F = dict(zip([f"F{i}" for i in range(1,9)], [15,10,10,15,15,10,10,15]))
B = dict(zip([f"B{i}" for i in range(1,9)], [20,15,15,15,15,5,10,5]))
rows = {r["id"]: r for r in csv.DictReader(open(sys.argv[1], encoding="utf-8-sig"))}
missing = (F.keys() | B.keys()) - rows.keys()
if missing: sys.exit(f"누락 항목: {sorted(missing)}")
for v in ("X", "Y"):
    f, b = (sum(w * int(rows[k][v]) for k, w in s.items()) for s in (F, B))
    bad = [k for k in ("B1","B2","B5") if rows[k][v] != "1"]
    print(f"{v}: 프론트 {f} / 백엔드 {b} | 프론트 중심 {0.7*f+0.3*b:.1f} | 백엔드 중심 {0.3*f+0.7*b:.1f} | 배포 불가: {bad or '없음'}")
