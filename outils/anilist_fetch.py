#!/usr/bin/env python3
"""Télécharge la liste des persos (nom, surnoms, image) de chaque animé depuis l'API publique AniList.
Usage : python3 outils/anilist_fetch.py dossier_cache
Les fichiers JSON vont dans dossier_cache (un par saison). Ensuite : node outils/anilist_match.js dossier_cache"""
import json, os, sys, time, urllib.request
IDS = {'op':[21],'na':[20,1735,34566],'db':[223,813,30694,36946],'ds':[38000,47778,51019,55701],'jjk':[40748,51009,48561],
 'mha':[31964,33486,36456,38408,41587,49918,54789],'snk':[16498,25777,35760,38524,40028,48583,51535],'hxh':[11061],'bl':[269,41467],
 'dn':[1535],'fma':[5114],'ft':[6702,22043,35972,49785],'csm':[44511],'hq':[20583,28891,32935,38883],'opm':[30276,34134],'bo':[34566]}
Q = 'query($m:Int,$p:Int){Media(idMal:$m,type:ANIME){title{romaji} characters(page:$p,perPage:25,sort:[ROLE,FAVOURITES_DESC]){pageInfo{hasNextPage} edges{role node{id favourites name{full native alternative} image{large}}}}}}'
out = sys.argv[1]; os.makedirs(out, exist_ok=True)
def call(m, p):
    for k in range(6):
        try:
            req = urllib.request.Request('https://graphql.anilist.co', json.dumps({'query': Q, 'variables': {'m': m, 'p': p}}).encode(),
                                         {'Content-Type': 'application/json', 'Accept': 'application/json', 'User-Agent': 'Mozilla/5.0 (manga-party image list)'})
            with urllib.request.urlopen(req, timeout=40) as r: return json.load(r)
        except urllib.error.HTTPError as e:
            if e.code == 429: time.sleep(int(e.headers.get('Retry-After') or 30)); continue
            if e.code == 404: return None
            time.sleep(5)
        except Exception: time.sleep(5)
    return None
for a, ids in IDS.items():
    for m in ids:
        f = os.path.join(out, f'{a}-{m}.json')
        if os.path.exists(f): continue
        chars, p, title = [], 1, ''
        while True:
            j = call(m, p); time.sleep(2.2)
            med = j and j.get('data', {}).get('Media')
            if not med: break
            title = med['title']['romaji']; c = med['characters']
            for e in c['edges']:
                n = e['node']; chars.append({'r': e['role'], 'id': n['id'], 'f': n['favourites'] or 0, 'n': n['name']['full'] or '', 'alt': n['name']['alternative'] or [], 'img': n['image']['large'] or ''})
            if not c['pageInfo']['hasNextPage']: break
            p += 1
        json.dump({'title': title, 'chars': chars}, open(f, 'w'), ensure_ascii=False)
        print(a, m, title, len(chars), flush=True)
