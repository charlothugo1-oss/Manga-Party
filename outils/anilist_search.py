#!/usr/bin/env python3
"""Deuxième passe : cherche sur AniList, nom par nom, les persos restés sans image (persos du manga seulement, films…).
Usage : python3 outils/anilist_search.py dossier_cache   (après anilist_fetch.py et un premier anilist_match.js)
Écrit dossier_cache/<animé>-search.json, que anilist_match.js lit ensuite comme les autres."""
import json, os, re, sys, time, urllib.request
TITLE = {'op':'one piece','na':'naruto|boruto','db':'dragon ball','ds':'kimetsu|demon slayer','jjk':'jujutsu','mha':'boku no hero|my hero','snk':'shingeki|attack on titan',
 'hxh':'hunter','bl':'bleach','dn':'death note','fma':'hagane|fullmetal','ft':'fairy tail','csm':'chainsaw','hq':'haikyu','opm':'one punch|onepunch|one-punch','bo':'boruto'}
Q = 'query($s:String){Page(perPage:15){characters(search:$s){id favourites name{full alternative} image{large} media(perPage:15){nodes{title{romaji english}}}}}}'
d = sys.argv[1]; here = os.path.dirname(os.path.abspath(__file__))
alias = json.loads(re.sub(r'^.*?module\.exports=', '', open(os.path.join(here, 'alias-persos.js')).read(), flags=re.S).rstrip().rstrip(';'))
miss = [l.split('\t')[:2] for l in open(os.path.join(here, 'rapport-images.txt')) if '???' in l]
def call(s):
    for k in range(6):
        try:
            req = urllib.request.Request('https://graphql.anilist.co', json.dumps({'query': Q, 'variables': {'s': s}}).encode(),
                {'Content-Type': 'application/json', 'Accept': 'application/json', 'User-Agent': 'Mozilla/5.0 (manga-party image list)'})
            with urllib.request.urlopen(req, timeout=40) as r: return json.load(r)['data']['Page']['characters']
        except urllib.error.HTTPError as e:
            if e.code == 429: time.sleep(int(e.headers.get('Retry-After') or 30)); continue
            time.sleep(5)
        except Exception: time.sleep(5)
    return []
res = {}
for a, n in miss:
    term = alias.get(a, {}).get(n) or re.sub(r'\s*\(.*?\)', '', n)
    for c in call(term):
        if any(x.get('_q') == n for x in res.get(a, [])): break
        titles = ' '.join((t['title']['romaji'] or '') + ' ' + (t['title']['english'] or '') for t in c['media']['nodes']).lower()
        if c['image']['large'] and re.search(TITLE[a], titles):
            res.setdefault(a, []).append({'r': 'SEARCH', 'id': c['id'], 'f': c['favourites'] or 0, 'n': c['name']['full'] or '', 'alt': (c['name']['alternative'] or []) + [n], 'img': c['image']['large'], '_q': n})
    time.sleep(2.2)
    print(a, n, len(res.get(a, [])), flush=True)
for a, l in res.items(): json.dump({'title': 'search', 'chars': l}, open(os.path.join(d, a + '-search.json'), 'w'), ensure_ascii=False)
