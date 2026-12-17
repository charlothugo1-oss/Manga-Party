// Vérifie que la force des équipes des Enchères reste logique : chaque versus doit être gagné par la première équipe.
// Lancer : node outils/versus.js  (Playwright requis). À relancer après chaque mise à jour des classements.
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),os=require('os');
const VS=[
// [anime, équipe gagnante, équipe perdante, raison]
['op','Im','Akainu,Aokiji,Kizaru,Fujitora,Ryokugyu','Im écrase les 5 amiraux'],
['op','Im','Boa Hancock,Crocodile,Jinbe,Rob Lucci,Enel','dieu vs 5 B'],
['op','Im','Luffy','Im > Luffy'],
['op','Rocks D. Xebec','Gol D. Roger','Xebec > Roger seul'],
['op','Rocks D. Xebec','Garp','Xebec > Garp seul'],
['op','Gol D. Roger,Garp','Rocks D. Xebec','Roger+Garp battent Xebec de justesse'],
['op','Rocks D. Xebec,Harald','Gol D. Roger,Barbe Blanche','duo Xebec/Harald > Roger/BB'],
['op','Harald','Gol D. Roger','Harald > Roger'],
['op','Gol D. Roger','Akainu,Aokiji,Kizaru','Roger > 3 amiraux'],
['op','Shanks','Katakuri,Marco,King','Empereur > 3 commandants'],
['op','Shanks','Akainu,Kizaru','Shanks fait reculer la Marine'],
['op','Kaido','Zoro,Trafalgar Law,Eustass Kid,Killer,Sanji','Kaido > les Supernovas sans Luffy'],
['op','Kaido','Big Mom','Kaido ≥ Big Mom'],
['op','Barbe Noire','Luffy','Barbe Noire > Luffy'],
['op','Garp','Sengoku','Garp un peu au-dessus de Sengoku'],
['op','Gunko','King','Chevalier divin immortel > King'],
['op','Sommers','Marco','Chevalier divin > commandant sans haki des rois'],
['op','Luffy','Kizaru','Luffy Gear 5 > Kizaru'],
['op','Luffy','Rob Lucci,Kaku,Jabra,Kalifa,Spandam','Luffy > CP9'],
['op','Dragon','Boa Hancock,Crocodile,Jinbe,Rob Lucci,Enel','pire S > 5 B'],
['op','Dragon','Shamrock','pire S > meilleur A'],
['op','Marco','Usopp,Chopper,Nami,Brook,Franky','un A moyen > 5 faibles'],
['op','Boa Hancock','Usopp,Chopper,Nami,Arlong,Buggy','un B > 5 C'],
['op','Usopp','Alvida,Morgan,Spandam,Kaya,Makino','un C > 5 D'],
['op','Im','Boa Hancock,Crocodile,Jinbe,Rob Lucci,Enel,Smoker,Jozu,Vista,Perospero,Cracker','dieu > 10 B'],
['op','Akainu,Aokiji,Kizaru,Fujitora,Ryokugyu','Dragon','5 amiraux > pire S'],
['na','Madara','Onoki,A (Raikage),Tsunade,Gaara,Mei Terumi','Madara > les 5 Kage'],
['na','Kaguya','Madara','Kaguya > Madara'],
['na','Naruto,Sasuke','Kaguya','Naruto+Sasuke scellent Kaguya'],
['na','Pain','Kakashi,Choji,Shizune,Kurenai,Ino','Pain rase Konoha'],
['db','Beerus','Goku','Beerus > Goku'],
['db','Goku','Freezer,Cell,Boo,Cooler,Janemba','Goku > anciens méchants'],
['db','Jiren','Toppo,Dyspo','Jiren > Toppo+Dyspo'],
['db','Goku,Vegeta,Gohan,C-17,Freezer','Jiren','Équipe univers 7 > Jiren'],
['jjk','Sukuna','Gojo','Sukuna > Gojo'],
['jjk','Gojo','Jogo,Hanami,Mahito,Dagon','Gojo > tous les fléaux'],
['jjk','Sukuna','Maki,Hakari,Todo,Higuruma,Choso','Sukuna > 5 A'],
['ds','Gyomei,Sanemi,Muichiro,Genya','Kokushibo','les piliers battent Kokushibo'],
['ds','Muzan','Akaza,Doma','Muzan > ses lunes'],
['ds','Akaza','Tanjiro,Inosuke,Zenitsu','Akaza > le trio'],
['mha','All Might','Stain,Toga,Twice,Kurogiri,Muscular','All Might > vilains moyens'],
['mha','Deku','Bakugo,Todoroki','Deku final > Bakugo+Todoroki'],
['hxh','Meruem','Shaiapouf,Youpi,Neferpitou','Roi > gardes'],
['bl','Aizen','Byakuya,Toshiro,Soi Fon,Komamura,Shinji','Aizen > 5 capitaines'],
['bl','Yhwach','Aizen','Yhwach > Aizen'],
['snk','Eren','Reiner,Annie,Pieck,Porco','Eren titan originel > guerriers'],
['opm','Saitama','Garou','Saitama > Garou'],
['opm','Tatsumaki','Bang,Atomic Samurai,Metal Bat,Child Emperor,Zombieman','Tatsumaki > 5 classe S (discutable)'],
['ft','Acnologia','Erza,Grey,Luxus,Gajil,Mirajane','Acnologia > Fairy Tail'],
];
(async()=>{let s=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');const i=s.lastIndexOf('</script>'),j=s.lastIndexOf('}',i);
 s=s.slice(0,j)+'window.__t={teamDet};\n'+s.slice(j);const f=path.join(os.tmpdir(),'mp-versus.html');fs.writeFileSync(f,s);
 const b=await chromium.launch(),p=await b.newPage();await p.goto('file://'+f);await p.waitForTimeout(400);
 const r=await p.evaluate(VS=>VS.map(([a,w,l,why])=>{const T=x=>__t.teamDet(x.split(',').map(n=>[n.trim(),0,a])).tot;return [why,w,T(w),l,T(l)]}),VS);
 let ok=0;for(const x of r){const g=x[2]>x[4];if(g)ok++;console.log((g?'✓':'✗')+' '+x[0]+' : '+x[1]+' '+x[2]+' contre '+x[3]+' '+x[4])}
 console.log(ok+'/'+r.length+' versus logiques');await b.close()})();
