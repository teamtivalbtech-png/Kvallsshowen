// Skrivna svar: stavfel och böjningar räknas, men inte andra ord. Kör: npx esbuild src/ratt.ts --bundle --format=esm --external:react --outfile=/tmp/ratt.mjs && node tests/ratt.mjs
const {rattOrd,rattFras,samma}=await import('/tmp/ratt.mjs');let fel=0;const T=(f,a,b,v)=>{if(f(a,b)!==v){fel++;console.log('FEL',a,'/',b,'ska vara',v)}};
for(const[a,b]of [['badankan','badanka'],['en badanka','badanka'],['toapapper','toalettpapper'],['fönen','hårfön'],['solglasögonen','solglasögon'],['Ikea besök','Ikea-besök'],['bergochdalbana','berg-och-dalbana'],['girafff','giraff'],['katt','sovande katt'],['elefanter','elefant'],['hajen','haj'],['snögubben','snögubbe'],['sjörövare','pirat'],['utomjording','alien']])T(rattOrd,a,b,true);
for(const[a,b]of [['kanon','kanot'],['bock','kock'],['varg','val'],['häst','häxa'],['bil','bi'],['sol','sko'],['tupp','tur'],['älg','älv'],['','ko'],['korv','kork'],['tåg','tår'],['gris','gren']])T(rattOrd,a,b,false);
for(const[a,b]of [['borta bra men hema bäst','Borta bra men hemma bäst'],['Ingen ko på issen','Ingen ko på isen'],['tala är silver, tiga är guld','Tala är silver tiga är guld']])T(rattFras,a,b,true);
for(const[a,b]of [['borta bra','Borta bra men hemma bäst'],['Lagom är sämst','Lagom är bäst'],['Hitta Nemo','Hitta Doris']])T(rattFras,a,b,false);
for(const[a,b,v]of [['Blommor','blomma',true],['En hund','hundar',true],['Öl','Vin',false],['Volvo','Saab',false],['julmust','Julmusten',true],['Lisa','Lina',false]])T(samma,a,b,v);
console.log('antal fel',fel);process.exit(fel?1:0);
