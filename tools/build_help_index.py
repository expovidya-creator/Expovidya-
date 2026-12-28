# Run from anywhere: python3 tools/build_help_index.py <repo folder>  (needs pdftotext and pdfinfo)
"""Build content/help/index.json for the Help > Academic questions answer finder.
Every passage comes from ExpoVidya's own notes and lessons, with its source and PDF page."""
import re, json, html, subprocess, sys, os
from html.parser import HTMLParser

REPO = sys.argv[1]
os.chdir(REPO)

SCI_NAMES = {}
idx = open('index.html', encoding='utf-8').read()
m = re.search(r"const SCI=\{ids:\{.*?\},pdf:\{(.*?)\}", idx)
for k, v in re.findall(r"(ch\d+):'([^']+)'", m.group(1)):
    SCI_NAMES[k] = v  # e.g. Ch05-Life-processes
part1 = re.search(r"part1:\[(.*?)\]", idx)
P1 = re.findall(r"'(ch\d+)'", part1.group(1)) if part1 else ['ch1', 'ch2', 'ch5', 'ch6', 'ch11', 'ch12']


class Blocks(HTMLParser):
    """Turns a notes/lesson fragment into blocks: headings, Q&A pairs and paragraphs/list items."""
    BLOCK = {'p', 'li', 'tr'}

    def __init__(self):
        super().__init__()
        self.out = []          # (kind, heading2, heading3, text, extra)
        self.h2 = ''; self.h3 = ''
        self.buf = None; self.tag = None; self.depth = 0
        self.qa = None         # {'q':..,'a':..}
        self.in_q = self.in_a = False
        self.a_depth = 0
        self.cls_stack = []
        self.skip = 0

    def handle_starttag(self, tag, attrs):
        a = dict(attrs); cls = a.get('class', '') or ''
        if tag in ('svg', 'style', 'script'):
            self.skip += 1
        if self.skip:
            return
        if tag in ('h2', 'h3', 'h4'):
            self.buf = []; self.tag = tag; return
        if tag == 'div' and cls == 'qa':
            self.qa = {'q': '', 'a': []}
        if self.qa is not None and 'q' in cls.split() and tag == 'p':
            self.in_q = True; self.buf = []; return
        if self.qa is not None and 'a' in cls.split():
            self.in_a = True; self.a_tag = tag; self.a_depth = 1; self.buf = []; return
        if self.in_a:
            if tag == self.a_tag: self.a_depth += 1
            if tag in ('li', 'p', 'br', 'tr'): self.buf.append(' • ' if tag == 'li' else ' ')
            return
        if tag == 'div' and ('trick' in cls or 'dnote' in cls or 'key' in cls):
            self.buf = []; self.tag = 'div'; self.depth = 1; return
        if self.tag == 'div' and tag == 'div':
            self.depth += 1
        if self.tag is None and tag in self.BLOCK:
            self.buf = []; self.tag = tag
        elif self.buf is not None and tag in ('td', 'th', 'br'):
            self.buf.append(' | ' if tag in ('td', 'th') else ' ')

    def handle_endtag(self, tag):
        if tag in ('svg', 'style', 'script'):
            self.skip = max(0, self.skip - 1); return
        if self.skip:
            return
        txt = lambda: re.sub(r'\s+', ' ', ''.join(self.buf or [])).strip(' |•')
        if self.tag in ('h2', 'h3', 'h4') and tag == self.tag:
            t = txt()
            if tag == 'h2': self.h2, self.h3 = t, ''
            else: self.h3 = t
            self.buf = None; self.tag = None; return
        if self.in_q and tag == 'p':
            self.qa['q'] = txt(); self.in_q = False; self.buf = None; return
        if self.in_a:
            if tag == self.a_tag:
                self.a_depth -= 1
                if self.a_depth == 0:
                    self.out.append(('qa', self.h2, self.h3, self.qa['q'], txt()))
                    self.in_a = False; self.buf = None; self.qa = None
            return
        if self.tag == 'div' and tag == 'div':
            self.depth -= 1
            if self.depth == 0:
                t = txt()
                if len(t) > 25: self.out.append(('p', self.h2, self.h3, t, ''))
                self.buf = None; self.tag = None
            return
        if self.tag == tag and tag in self.BLOCK:
            t = txt()
            if len(t) > 25: self.out.append(('p', self.h2, self.h3, t, ''))
            self.buf = None; self.tag = None

    def handle_data(self, d):
        if self.skip: return
        if self.buf is not None: self.buf.append(d)

    def handle_entityref(self, n):
        self.handle_data(html.unescape('&%s;' % n))


def blocks(htmltext):
    p = Blocks(); p.feed(htmltext); return p.out


WORD = re.compile(r'[a-z0-9]{3,}')
def words(t): return WORD.findall(t.lower())
def grams(t, n=3):
    w = words(t); return {' '.join(w[i:i + n]) for i in range(len(w) - n + 1)}


def pdf_pages(path):
    n = int(re.search(r'Pages:\s+(\d+)', subprocess.run(['pdfinfo', path], capture_output=True, text=True).stdout).group(1))
    out = []
    for i in range(1, n + 1):
        t = subprocess.run(['pdftotext', '-f', str(i), '-l', str(i), path, '-'], capture_output=True, text=True).stdout
        out.append(grams(t))
    return out


def find_page(pages, text):
    g = grams(text)
    if not g: return None
    best, bi = 0, None
    for i, pg in enumerate(pages):
        c = len(g & pg)
        if c > best: best, bi = c, i
    return bi + 1 if bi is not None and best >= max(2, len(g) * 0.25) else None


entries = []
def add(subject, ch, chname, kind, tab, sec, q, a, href, pdfs):
    if kind == 'p' and 'important questions' in (sec or '').lower():
        if '→' not in a: return            # exam question with no answer in the notes: skip
        q, a = a.split('→', 1); kind = 'qa'
        q = re.sub(r'^\d+M\s+', '', q.strip()); a = a.strip()
    e = {'s': subject, 'ch': ch, 'cn': chname, 'k': kind, 'tab': tab, 'sec': sec, 'q': q, 'a': a, 'h': href}
    probe = (q + ' ' + a) if kind == 'qa' else a
    pg = []
    for label, pages in pdfs:
        n = find_page(pages, probe)
        if n: pg.append([label, n])
    if pg: e['pg'] = pg
    entries.append(e)


# ---- Science: all 13 chapters, Notes (Q&A) + Chapters (lesson)
full1 = pdf_pages('downloads/science/ExpoVidya-Science-Part1-Full-Notes.pdf')
full2 = pdf_pages('downloads/science/ExpoVidya-Science-Part2-Full-Notes.pdf')
for cid in sorted(SCI_NAMES, key=lambda x: (not x.startswith('ch'), int(re.sub(r'\D', '', x) or 0))):
    if not re.fullmatch(r'ch\d+', cid): continue
    stem = SCI_NAMES[cid]; num = int(cid[2:])
    name = stem.split('-', 1)[1].replace('-', ' ')
    name = name[0].upper() + name[1:]
    chpdf = pdf_pages(f'downloads/science/ExpoVidya-Science-{stem}.pdf')
    pdfs = [(f'Chapter {num} PDF', chpdf), ('Part 1 full notes' if cid in P1 else 'Part 2 full notes', full1 if cid in P1 else full2)]
    for kind, h2, h3, a, b in blocks(open(f'content/science/{cid}-notes.html', encoding='utf-8').read()):
        if kind == 'qa': add('science', num, name, 'qa', 'Notes', h2, a, b, 'science-notes', pdfs)
        else: add('science', num, name, 'p', 'Notes', h3 or h2, '', a, 'science-notes', pdfs)
    for kind, h2, h3, a, b in blocks(open(f'content/science/{cid}-chapter.html', encoding='utf-8').read()):
        if kind == 'qa': add('science', num, name, 'qa', 'Chapters', h3 or h2, a, b, 'science-summary', pdfs)
        else: add('science', num, name, 'p', 'Chapters', h3 or h2, '', a, 'science-summary', pdfs)

# ---- Social Science: all 33 chapters, Notes + Lesson
def js_eval(code):
    return json.loads(subprocess.run(['node', '-e', code], capture_output=True, text=True, check=True).stdout)
SUBCH = re.search(r"^ social:\{.*?chapters:(\[.*?\]),\n", idx, re.S | re.M).group(1)
SOC_NAMES = js_eval('process.stdout.write(JSON.stringify(' + SUBCH + '))')
SOC_PDF = dict(re.findall(r"(ch\d+):'([^']+)'", re.search(r"const SOC=.*?pdf:\{(.*?)\}", idx, re.S).group(1)))
sfull = [pdf_pages(f'downloads/social/ExpoVidya-Social-Part{i}-Full-Notes.pdf') for i in (1, 2)]
for num, name in enumerate(SOC_NAMES, 1):
    part = 1 if num <= 16 else 2
    pdfs = [(f'Chapter {num} PDF', pdf_pages(f"downloads/social/ExpoVidya-Social-{SOC_PDF['ch%d' % num]}.pdf")), (f'Part {part} full notes', sfull[part - 1])]
    for f, tab, href in [('notes', 'Notes', 'social-notes'), ('chapter', 'Lesson', 'social-summary')]:
        for kind, h2, h3, a, b in blocks(open(f'content/social/ch{num}-{f}.html', encoding='utf-8').read()):
            sec = h3 or h2
            if kind == 'qa': add('social', num, name, 'qa', tab, h2, re.sub(r'^\d+\.\s*', '', a), b, href, pdfs)
            else: add('social', num, name, 'p', tab, sec, '', a, href, pdfs)

# ---- English: 20 lessons from english/data.js and part1.js (story in short, questions with answers)
ENG_IDS = json.loads(re.search(r'const ENG=\{ids:(\[.*?\])', idx).group(1))
ENG = js_eval("""const fs=require('fs'),vm=require('vm');const s=['data.js','part1.js'].map(f=>fs.readFileSync('english/'+f,'utf8')).join('\\n')+';globalThis.O={LES,PAPERS}';
const c=vm.createContext({window:{}});vm.runInContext(s,c);process.stdout.write(JSON.stringify(c.O))""")
for num, lid in enumerate(ENG_IDS, 1):
    L = ENG['LES'][lid]
    for t in L['sum']: add('english', num, L['t'], 'p', 'Lessons', 'Story in short' if L['k'] != 'Poem' else 'Poem in short', '', t, 'english-notes', [])
    for yr, m, q, a in L['qs']: add('english', num, L['t'], 'qa', 'Lessons', 'Questions and answers', q, a, 'english-notes', [])

# ---- Maths: all 14 chapters from maths/ch/chN.js (notes, memory tricks, worked examples, every exercise solution)
def strip(t): return re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', ' ', t)).strip()
for n in range(1, 15):
    f = f'maths/ch/ch{n}.js'
    if not os.path.exists(f): continue
    C = json.loads(subprocess.run(['node', '-e', f"global.window={{}};require('./{f}');process.stdout.write(JSON.stringify(window.CH))"], capture_output=True, text=True, check=True).stdout)
    name = C['title']
    for b in C['notes'] + C['tricks']:
        add('maths', n, name, 'p', 'Lessons', strip(b['h']), '', strip(b['b']), 'maths-notes', [])
    for ex, qs in C['ex'].items():
        for q in qs:
            steps = ' '.join(strip(x[0]) for x in q['s'] if '<table' not in x[0])
            add('maths', n, name, 'qa', 'Solutions', f"Exercise {ex} {q['n']}", strip(q['q']), (steps + ' Answer: ' + strip(q['a'])).strip(), 'maths-summary', [])

# clean html entities
for e in entries:
    for k in ('q', 'a', 'sec'):
        e[k] = html.unescape(e[k]).replace(' ', ' ')
os.makedirs('content/help', exist_ok=True)
# ---- Important questions (EXO): the marked exam questions in our notes, and English questions with the papers they came in
imp = []
clean = lambda t: html.unescape(re.sub(r'\s+', ' ', re.sub(r'<[^>]+>', '', t))).strip()
for subj, n in (('science', 13), ('social', 33)):
    for c in range(1, n + 1):
        for m, body in re.findall(r'<p><span class="m">(\d+)M</span>(.*?)</p>', open(f'content/{subj}/ch{c}-notes.html', encoding='utf-8').read(), re.S):
            q, _, a = clean(body).partition('→')
            imp.append({'s': subj, 'ch': c, 'm': int(m), 'q': q.strip(), 'a': a.strip()})
for num, lid in enumerate(ENG_IDS, 1):
    for yr, m, q, a in ENG['LES'][lid]['qs']:
        imp.append({'s': 'english', 'ch': num, 'm': m, 'q': q, 'a': a, 'y': [ENG['PAPERS'][x] for x in (yr or '') if x in ENG['PAPERS']]})
json.dump({'v': 1, 'items': imp}, open('content/help/important.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print(len(imp), 'important questions')
json.dump({'v': 1, 'items': entries}, open('content/help/index.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
from collections import Counter
print(len(entries), Counter((e['s'], e['k']) for e in entries), sum(1 for e in entries if e.get('pg')), 'with pages')
