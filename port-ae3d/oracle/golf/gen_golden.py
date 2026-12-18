import json, subprocess, sys
shots = []
base = [(0.0,1.0,0.0),(0.1,0.5,0.7),(-0.1,0.75,1.9),(0.25,0.9,3.1),(-0.25,0.35,0.3),(0.04,0.62,1.2)]
for h in range(1,26):
    for a,p,w in base: shots.append([h,a,p,w])
shots.append([1,0.05,0.6,0.0])
out = json.loads(subprocess.check_output(['node','oracle.mjs',json.dumps(shots)]))
def f(v):
    s = repr(round(v,5))
    if 'e' in s: s = '%.5f' % v
    if '.' not in s: s += '.0'
    return s
L = []
for r in out:
    L.append('        shot(%d, %s, %s, %s, "%s", %d, %s, %s, %s) {' % (r['hole'], f(r['angle']), f(r['power']), f(r['wait']), r['end'], r['steps'], f(r['at'][0]), f(r['at'][1]), f(r['at'][2])))
    for st,x,y,z in r['pts']:
        if st % 120 == 0: L.append('            at(%d, %s, %s, %s)' % (st, f(x), f(y), f(z)))
    for c in r['crackers']: L.append('            boulder(%s)' % f(c))
    L.append('        }')
print('\n'.join(L))
import collections
print(collections.Counter(r['end'] for r in out), file=sys.stderr)
