import json
d = json.load(open('out.json'))
lines = []
for n, s in enumerate(d):
    lines.append('        scenario(%d, "%s") {' % (n + 1, s['name']))
    for step, cars in s['out']:
        for i, c in enumerate(cars):
            lines.append('            at(%d, %d, %r, %r, %r, %r, %d)' % (step, i, float(c[0]), float(c[1]), float(c[2]), float(c[3]), c[6]))
    for i, step in s['downs']:
        lines.append('            down(%d, %d)' % (i, step))
    lines.append('        }')
open('goldens.txt', 'w').write('\n'.join(lines) + '\n')
print(len(lines))
