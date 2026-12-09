"""Builds src/content/bookPages.json: card question -> page in the matching book. Run: python3 scripts/book-pages.py"""
import re, json, subprocess, glob
norm = lambda s: re.sub(r'[^a-z0-9]+', ' ', s.lower()).strip()
out, stats = {}, {}
for book in ['dotnet', 'angular', 'react', 'azure']:
    txt = subprocess.run(['pdftotext', '-layout', '-f', '2', '-l', '14', f'public/books/{book}.pdf', '-'], capture_output=True, text=True).stdout
    txt = re.sub(r'\n\s*\n', '\n', txt)
    toc = {}
    pending = ''
    for line in txt.split('\n'):
        m = re.match(r'\s*(\d+)\.\s+(.*?)\s*(?:\. ){3,}\.?\s*(\d+)\s*$', pending + ' ' + line if pending else line)
        if not m:
            m = re.match(r'\s*(\d+)\.\s+(.*?)\s*(?:\. ){3,}\.?\s*(\d+)\s*$', line)
        if m:
            toc[norm(m.group(2))] = int(m.group(3)); pending = ''
        elif re.match(r'\s*\d+\.\s', line): pending = line.strip()
        else: pending = ''
    hit = tot = 0
    for f in glob.glob(f'src/cards/*.md'):
        s = open(f).read()
        if not re.search(r'^track:\s*' + ('dotnet' if book == 'dotnet' else book), s, re.M): continue
        for q in re.findall(r'^(?!\s)(.+?) :: ', s, re.M):
            tot += 1
            p = toc.get(norm(q))
            if p: out[f'{book}|{norm(q)}'] = p; hit += 1
    stats[book] = (len(toc), hit, tot)
json.dump(out, open('src/content/bookPages.json', 'w'), indent=0)
print(stats)
