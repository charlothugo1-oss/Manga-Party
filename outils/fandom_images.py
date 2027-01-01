#!/usr/bin/env python3
"""Troisième source d'images : les wikis Fandom de chaque animé, pour les persos qu'AniList n'a pas (fusions, persos secondaires).
Usage : python3 outils/fandom_images.py   -> écrit outils/images-fandom.json, que anilist_match.js utilise en dernier recours.
On garde seulement l'adresse de l'image (hébergée par Fandom), rien n'est copié."""
import json, os, time, urllib.parse, urllib.request
WIKI = {'op':'onepiece','na':'naruto','bo':'naruto','db':'dragonball','ds':'kimetsu-no-yaiba','jjk':'jujutsu-kaisen','snk':'attackontitan','hxh':'hunterxhunter',
        'dn':'deathnote','ft':'fairytail','csm':'chainsaw-man','opm':'onepunchman'}
# nom dans l'appli -> titre de la page sur le wiki (en anglais)
PAGES = {
 'csm': {'Démon de la Vieillesse':'Aging Devil','Démon de la Chute':'Falling Devil'},
 'jjk': {'Dabura':'Dabura Karaba','Maru':'Marulu Val Vol Yelvori','Yuka Okkotsu':'Yuka Okkotsu','Tsurugi Okkotsu':'Tsurugi Okkotsu'},
 'bo': {'Jura':'Jura','Hidari':'Hidari','Mamushi':'Mamushi','Ryu':'Ryū','Matsuri':'Matsuri (God Tree)'},
 'op': {'S-Snake':'S-Snake','S-Bear':'S-Bear','S-Hawk':'S-Hawk','S-Shark':'S-Shark','S-Flamingo':'S-Flamingo','S-Croc':'S-Wani', 'Edward Weevil':'Edward Weevil','Atmos':'Atmos','Compote':'Charlotte Compote','Kozuki Hiyori':'Kozuki Hiyori','Denjiro':'Denjiro','Ashura Doji':'Ashura Doji',
        'Elizabello':'Elizabello II','Little Oars Jr.':'Little Oars Jr.','Decalvan Brothers':'Decalvan Brothers','A.O':'A O','Lao G':'Lao G','Ikkaku':'Ikkaku','Elmy':'Elmy','Binz':'Binz'},
 'na': {'Jûbi':'Ten-Tails','Zetsu Noir':'Black Zetsu','Le chat Tora':'Tora'},
 'db': {'Gotenks':'Gotenks','Vegetto':'Vegito','Gogeta':'Gogeta','Kefla':'Kefla','Zamasu fusionné':'Fused Zamasu','Super C-13':'Android 13','Cargot':'Cargo','Moori':'Moori',
        'Gas':'Gas','Baby':'Baby','Super C-17':'Super 17','Super Boo':'Super Buu','Kid Boo':'Kid Buu','Boo maléfique':'Evil Buu','Bee le chien':'Bee','Grand-père Gohan':'Grandpa Gohan'},
 'ds': {'Démon des mains':'Hand Demon','Kanzaburo le corbeau':'Kasugai Crow'},
 'snk': {'Erd':'Eld Gin'},
 'hxh': {'Tserriednich':'Tserriednich Hui Guo Rou','Benjamin':'Benjamin Hui Guo Rou','Camilla':'Camilla Hui Guo Rou','Halkenburg':'Halkenburg Hui Guo Rou','Morena':'Morena Prudo','Beyond Netero':'Beyond Netero', 'Tsubone':'Tsubone'},
 'dn': {'Armonia Justin Beyondormason':'Armonia Justin Beyondormason','Deridovely':'Deridovely','Roi des Shinigami':'Shinigami King','Beyond Birthday':'Beyond Birthday','Kurou Otoharada':'Kurou Otoharada'},
 'ft': {'Ignia':'Ignia','Selene':'Selene','Viernes':'Viernes','Aldoron':'Aldoron','Mercphobia':'Mercphobia','Dogramag':'Dogramag','Elefseria':'Elefseria', 'Hot Eye':'Richard Buchanan'},
 'opm': {'Dieu':'God','Empty Void':'Empty Void', 'Bushidrill':'Bushidrill'},
}
out = {}
for a, m in PAGES.items():
    for n, t in m.items():
        u = f'https://{WIKI[a]}.fandom.com/api.php?' + urllib.parse.urlencode({'action':'query','titles':t,'prop':'pageimages','pithumbsize':320,'format':'json','redirects':1})
        try:
            d = json.load(urllib.request.urlopen(urllib.request.Request(u, headers={'User-Agent':'Mozilla/5.0 (manga-party image list)'}), timeout=30))
            pg = next(iter(d['query']['pages'].values()))
            src = pg.get('thumbnail', {}).get('source')
        except Exception as e:
            src = None
        print(a, n, '->', src and src[:90]); time.sleep(0.4)
        if src: out.setdefault(a, {})[n] = src
json.dump(out, open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'images-fandom.json'), 'w'), ensure_ascii=False, indent=0)
