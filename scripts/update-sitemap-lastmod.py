#!/usr/bin/env python3
"""
update-sitemap-lastmod.py  (Dec 20, 2026)

Moves <lastmod> dates in public/sitemap.xml forward to the last commit that
changed a page's WORDING. Run from the repo root with full git history:

    python3 scripts/update-sitemap-lastmod.py          # dry run, lists changes
    python3 scripts/update-sitemap-lastmod.py --write  # edits public/sitemap.xml

Rules:
  - Only static routes in src/App.tsx whose element is a page component.
  - A commit counts only if the set of prose strings in that page file changed
    (colour, spacing and class-name sweeps do not move the date).
  - Dates only ever move forward; the hand-curated file stays the source.
  - DSHS directory pages are dated by the data pull, not by this script.
"""
import re, subprocess, sys, os, json
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'))
app=open('src/App.tsx').read()
imports={}
for m in re.finditer(r'(?:const\s+(\w+)\s*=\s*lazy\(\(\)\s*=>\s*import\("([^"]+)"\)\)|import\s+(\w+)\s+from\s+"(\./[^"]+)")',app):
    n=m.group(1) or m.group(3); p=m.group(2) or m.group(4); imports[n]=p
routes={}
for m in re.finditer(r'<Route\s+path="([^"]+)"\s+element=\{(.*?)\}\s*/>',app,re.S):
    path,el=m.groups()
    if ':' in path or '*' in path: continue
    names=[n for n in re.findall(r'<([A-Z]\w*)',el) if n not in('LanguageRoute','Navigate','Suspense')]
    if not names or names[0] not in imports: continue
    rel=imports[names[0]].replace('./','src/',1)
    f=None
    for ext in('.tsx','.ts','/index.tsx'):
        if os.path.exists(rel+ext): f=rel+ext;break
    if f: routes[path]=f
def show(rev,f):
    r=subprocess.run(['git','show',f'{rev}:{f}'],capture_output=True,text=True)
    return r.stdout if r.returncode==0 else ''
CSSY=re.compile(r'(px|rem|#[0-9a-fA-F]{3,6}|rgba?\(|var\(--|\b(flex|grid|solid|bold|center|absolute|relative|inherit|uppercase)\b)')
def prose(src):
    out=set()
    for m in re.finditer(r'"((?:[^"\\\n]|\\.){12,})"|`([^`]{12,})`|>\s*([^<>{}\n]{12,}?)\s*<|\'((?:[^\'\\\n]|\\.){12,})\'',src):
        t=next(g for g in m.groups() if g)
        t=' '.join(t.split())
        if len(t.split())<3 or CSSY.search(t) and len(t.split())<8: continue
        if re.fullmatch(r'[\w\-\s/.:]+',t) and ' ' in t and all(w.islower() or '-' in w for w in t.split()) and len(t.split())<6: continue  # class lists
        out.add(t)
    return out
import sys
dates={};cache={}
for path,f in routes.items():
    if f in cache: dates[path]=cache[f];continue
    log=subprocess.run(['git','log','--format=%H %P %cs','--',f],capture_output=True,text=True).stdout.split('\n')
    d=None
    for l in log:
        if not l: continue
        parts=l.split(); h=parts[0]; ds=parts[-1]; par=parts[1] if len(parts)>2 else None
        if not par: d=ds;break
        if prose(show(h,f))!=prose(show(par,f)): d=ds;break
    cache[f]=d;dates[path]=d
ORIGIN='https://realpropertyplanning.com'
p='public/sitemap.xml'
s=open(p).read()
changed=[]
def fix(m):
    block=m.group(0)
    loc=re.search(r'<loc>([^<]+)</loc>',block).group(1)
    path=loc[len(ORIGIN):] or '/'
    nd=dates.get(path)
    lm=re.search(r'<lastmod>([^<]+)</lastmod>',block)
    if not nd or not lm: return block
    if nd>lm.group(1):
        changed.append((path,lm.group(1),nd))
        return block.replace(lm.group(0),f'<lastmod>{nd}</lastmod>',1)
    return block
s=re.sub(r'<url>.*?</url>',fix,s,flags=re.S)
if '--write' in sys.argv: open(p,'w').write(s)
print(len(changed),'dates moved forward')
for c in sorted(changed,key=lambda x:x[0]): print(*c)
