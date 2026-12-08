# One-off (9 Dec 2026, Matthew: "split into steps works if doing it in order is expected"): split an App Builder build
# step whose clip builds an object on the Design tab and then an event, into two steps at the move to Events.
# The second step starts from a new app.json region: the first step's result (its solution, without the new events).
import json, re, sys

def regions(text):
    out = {}
    for m in re.finditer(r'// region: (\S+)\n(.*?)\n// endregion', text, re.S):
        out[m.group(1)] = m.group(2)
    return out

def add_region(app_path, name, after_region, start_region):
    text = open(app_path).read()
    regs = regions(text)
    assert name not in regs, name
    sol, start = json.loads(regs[after_region]), json.loads(regs[start_region])
    # the first half builds objects only, so its result is the solution with the start's events (and functions)
    starts = {sc['id']: sc for sc in start['screens']}
    for sc in sol['screens']:
        sc['events'] = json.loads(json.dumps(starts[sc['id']].get('events', []))) if sc['id'] in starts else []
    for k in ('functions', 'allEvents'):
        if k in start: sol[k] = json.loads(json.dumps(start[k]))
        elif k in sol: sol.pop(k)
    block = f'// region: {name}\n{json.dumps(sol, ensure_ascii=False)}\n// endregion'
    m = re.search(r'// region: ' + re.escape(after_region) + r'\n.*?\n// endregion', text, re.S)
    text = text[:m.end()] + '\n\n' + block + text[m.end():]
    open(app_path, 'w').write(text)

def walk(evs):
    for e in evs:
        yield e
        yield from walk(e.get('children', []))

def prune(evs, keep):
    return [dict(e, children=prune(e.get('children', []), keep)) for e in evs if e['id'] in keep]

def split(lesson_path, heading, a, b):
    """a, b: dicts with title, caption, insight, check (YAML text), text (Markdown), and b['starter'] (region)."""
    s = open(lesson_path).read()
    i = s.index(heading + '\n')
    j = s.index('\n## ', i + 1)
    sec = s[i:j]
    m = re.search(r'```step\n(.*?)\n```\n', sec, re.S)
    yml = m.group(1)
    lines = yml.split('\n')
    c0 = lines.index('clip:')
    c1 = next(k for k in range(c0 + 1, len(lines)) if not lines[k].startswith('  '))
    clip = lines[c0 + 1:c1]
    ev = next(k for k, l in enumerate(clip) if "tab:events" in l)
    cap = max(k for k in range(ev) if '- caption:' in clip[k])
    clip_a, clip_b = clip[:cap] + ['  - wait: 800'], clip[cap:]
    head, tail = lines[:c0], lines[c1:]
    def keyline(ls, key):
        return next((l for l in ls if l.startswith(key + ':')), None)
    query = keyline(head, 'query'); tryl = keyline(tail, 'try'); guide = keyline(tail, 'guide')
    stage = keyline(head, 'stage'); app = keyline(head, 'app')
    qa = query
    qb = re.sub(r'code: "@app\.json#[^"]+"', f'code: "@app.json#{b["starter"]}"', query).replace(' }', '', 1)
    qb = re.sub(r'id: ([\w-]+)', r'id: \1-b', qb) + (' }' if not qb.endswith('}') else '')
    tb = re.sub(r'starter: "app\.json#[^"]+"', f'starter: "app.json#{b["starter"]}"', tryl)
    def block(title, q, caption, clipl, insight, tr, check, text):
        y = [stage, app, q, f'caption: {json.dumps(caption)}', 'clip:'] + clipl + [f'insight: {json.dumps(insight)}', tr, guide, 'check:'] + ['  ' + l for l in check.strip().split('\n')]
        return f'## {title}\n\n```step\n' + '\n'.join(y) + '\n```\n\n' + text.strip() + '\n'
    new = block(a['title'], qa, a['caption'], clip_a, a['insight'], tryl, a['check'], a['text']) + '\n' + block(b['title'], qb, b['caption'], clip_b, b['insight'], tb, b['check'], b['text'])
    s = s[:i] + new + s[j:]
    open(lesson_path, 'w').write(s)

if __name__ == '__main__':
    print('import and call split() / add_region()')

def renumber(folder, p):
    """After splitting page step p: regions and references sol-step-k (k >= p) become sol-step-(k+1); solution keys
    step-k (k > p) in teacher.yml become step-(k+1)."""
    import glob, os
    files = [f for f in glob.glob(folder + '/*') if os.path.isfile(f) and f.endswith(('.md', '.yml', '.json', '.txt'))]
    for f in files:
        t = open(f).read()
        t2 = re.sub(r'sol-step-(\d+)\b', lambda m: f'sol-step-{int(m.group(1)) + 1}' if int(m.group(1)) >= p else m.group(0), t)
        if f.endswith('teacher.yml'):
            t2 = re.sub(r'^(  )step-(\d+)', lambda m: f'{m.group(1)}step-{int(m.group(2)) + 1}' if int(m.group(2)) > p else m.group(0), t2, flags=re.M)
        if t2 != t: open(f, 'w').write(t2)
