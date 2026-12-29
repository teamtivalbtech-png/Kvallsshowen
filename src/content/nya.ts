// Innehåll till de tio nya spelen från december 2026.
const l=(s:string)=>s.trim().split('\n').map(x=>x.trim()).filter(Boolean);
const c=(s:string)=>s.trim().split(',').map(x=>x.trim()).filter(Boolean);

// — Heads Up —
export const PANN:Record<string,string[]>={
 '🌟 Kändisar':c(`Zlatan Ibrahimović,Zara Larsson,Greta Thunberg,Kungen,Drottning Silvia,Loreen,Avicii,Taylor Swift,Beyoncé,Justin Bieber,Kim Kardashian,Leif GW Persson,Gordon Ramsay,Elon Musk,Donald Trump,Barack Obama,Lionel Messi,Cristiano Ronaldo,Usain Bolt,Rihanna,Harry Styles,Billie Eilish,Astrid Lindgren,Ernst Kirchsteiger,Henrik Lundqvist,Sarah Sjöström,Charlie Chaplin,Michael Jackson,Albert Einstein,Petter Stordalen`),
 '🎬 Film och serier':c(`Titanic,Shrek,Harry Potter,Star Wars,Frost,Barbie,Hitta Nemo,Vänner,Stranger Things,Paradise Hotel,Bonde söker fru,På spåret,Solsidan,Tillbaka till framtiden,Lejonkungen,Spider-Man,Batman,Jurassic Park,James Bond,Pippi Långstrump,Emil i Lönneberga,Squid Game,Robinson,Melodifestivalen,Mamma Mia,Toy Story,Ensam hemma,Game of Thrones,Breaking Bad,Beck`),
 '🐾 Djur':c(`Giraff,Pingvin,Älg,Krokodil,Bläckfisk,Känguru,Igelkott,Flamingo,Koala,Haj,Sengångare,Papegoja,Noshörning,Grävling,Snigel,Fladdermus,Mygga,Struts,Kameleont,Ekorre,Val,Skunk,Kamel,Humla,Sköldpadda,Lodjur,Tupp,Gorilla,Manet,Padda`),
 '🍔 Mat och dryck':c(`Falukorv,Surströmming,Kebabpizza,Smörgåstårta,Prinsesstårta,Semla,Köttbullar,Sushi,Tacos,Kräftor,Janssons frestelse,Pannkakor,Snus,Lakrits,Champagne,Energidryck,Glögg,Kanelbulle,Ostbågar,Blodpudding,Havregrynsgröt,Glasstrut,Popcorn,Chili,Banan,Vitlöksbröd,Espresso Martini,Lussekatt,Korv med bröd,Kalles kaviar`),
 '👷 Yrken':c(`Tandläkare,Brandman,Influencer,Rörmokare,Domare,Astronaut,Barnmorska,Dörrvakt,Präst,Trollkarl,Hårfrisör,Parkeringsvakt,Statsminister,Bagare,Veterinär,Pilot,Bonde,Livvakt,Mäklare,Dansare,Dykare,Lärare,Polis,Servitör,Målare,Clown,Lokförare,Kirurg,Fotomodell,Kock`),
 '📍 Svenska platser':c(`Ullared,Gröna Lund,Liseberg,Ishotellet,Vasamuseet,Öresundsbron,Globen,Kiruna,Gotland,Turning Torso,Skansen,Sälen,Stureplan,Vättern,Kebnekaise,Arlanda,Ikea i Älmhult,Göteborg,Norrland,Gamla stan,Åre,Kolmården,Öland,Slottet,Dalarna,Ale stenar,Systembolaget,Friends Arena,Uppsala domkyrka,Tunnelbanan`),
 '📼 Uppväxten på 2000-talet':c(`MSN,Club Penguin,Bilddagboken,Nintendo DS,Tamagotchi,Pokémonkort,Bolibompa,Hannah Montana,High School Musical,Crazy Frog,Habbo Hotel,Bionicle,Bratz,Sims,Guitar Hero,Lunarstorm,Diabolo,Heelys,Razr-telefonen,Limewire,Julkalendern,Singstar,Lattjo Lajban,Barbapapa,iPod,Beyblade,Furby,Runescape,Fångarna på fortet,Björnes magasin`),
 '🏠 Saker hemma':c(`Toalettborste,Mikrovågsugn,Osthyvel,Fjärrkontroll,Dammsugare,Hårfön,Paraply,Tvättmaskin,Spegel,Gosedjur,Strykjärn,Brandvarnare,Tandborste,Kylskåp,Soffa,Ficklampa,Duschdraperi,Brödrost,Nagelklippare,Trappstege,Väckarklocka,Diskborste,Vattenkokare,Hängmatta,Stövlar,Termos,Konservöppnare,Galge,Skokräm,Krukväxt`),
};

// — Emojitolken: kategori, och så många sanna titlar att de kan användas som varandras felalternativ —
export const EMOJIT:Record<string,string[]>={
 'Situation':l(`Missa sista bussen hem
Bakis på jobbet
Första dejten går åt skogen
Flytta ihop med sitt ex
Midsommar i regn
Köpa möbler på Ikea och bråka
Tappa mobilen i toaletten
Bli kär på semestern
Låsa sig ute i bara kalsonger
Vakna på fel tågstation
Julafton med hela släkten
Fastna i hissen
Skicka sms till fel person
Bröllopstalet som spårade ur
Somna på stranden
Bli jagad av en gås
Festen där grannen ringde polisen
Första dagen på gymmet
Köra vilse i skogen
Mormor upptäcker TikTok
Tappa tårtan på kalaset
Träffa svärföräldrarna första gången
Bränna maten och beställa pizza
Vinna på lotto och förlora lotten`),
 'Film eller serie':l(`Titanic
Jurassic Park
Hajen
Harry Potter
Lejonkungen
Hitta Nemo
Frost
Spider-Man
Ensam hemma
Barbie
Råttatouille
Pirates of the Caribbean
Squid Game
Bonde söker fru
Paradise Hotel
Stjärnornas krig
King Kong
Den lilla sjöjungfrun
Trollkarlen från Oz
Ghostbusters
Rocky
Avatar
Kung Fu Panda
Breaking Bad`),
 'Uttryck':l(`Att gå som katten kring het gröt
Ana ugglor i mossen
Ingen ko på isen
Många bäckar små gör en stor å
Borta bra men hemma bäst
Köpa grisen i säcken
Göra en höna av en fjäder
Kasta sten i glashus
Tala är silver, tiga är guld
Tomten bor på Nordpolen
Sova som en stock
Hoppa i galen tunna
Man ska inte väcka den björn som sover
När katten är borta dansar råttorna på bordet
Lägga alla ägg i samma korg
Det regnar katter och hundar
Ha is i magen
Dra alla över en kam`),
 'Svenskt':l(`Kräftskiva
Lucia
Melodifestivalen
Fredagsmys
Vasaloppet
Studenten
Valborg
Fika på jobbet
Bastu och bada i isvak
Semester i husvagn
Surströmmingsskiva
Dansa runt midsommarstången
Ta kölapp på apoteket
Plocka svamp
Lördagsgodis
Afterski i Åre
Kalles kaviar på ägg
Färjan till Finland`),
};
export const PALETT:{n:string,e:string[]}[]=[
 {n:'🙂',e:'😀 😂 😍 😘 😎 🤓 😭 😡 😱 🤢 😴 🥶 🥵 🤯 🥳 😇 😈 🤡 👻 💀 👽 🤖 🙈 💩 👶 👦 👧 👨 👩 👴 👵 👮 🕵️ 👷 🤴 👸 🎅 🧙 🧜‍♀️ 🧛 🧟 💃 🕺 👯 🏃 🚶 🧍 🛌 👫 👪 👍 👎 👊 ✌️ 🙏 👏 💪 👀 👂 👃 👄 🦶 🧠 ❤️ 💔'.split(' ')},
 {n:'🐶',e:'🐶 🐱 🐭 🐰 🦊 🐻 🐼 🐨 🐯 🦁 🐮 🐷 🐸 🐵 🐔 🐧 🐦 🐤 🦆 🦉 🦇 🐺 🐴 🦄 🐝 🐛 🦋 🐌 🐞 🐜 🕷️ 🐢 🐍 🦖 🐙 🦀 🐠 🐟 🐬 🐳 🦈 🐊 🐘 🐪 🐑 🐐 🦌 🐓 🌲 🌴 🌵 🌷 🌹 🌻 🍄 🍁 🌍 🌙 ⭐ ☀️ ⛅ 🌧️ ⛈️ ❄️ 🔥 💧 🌊 🌈 ⚡ 🌪️'.split(' ')},
 {n:'🍕',e:'🍎 🍌 🍓 🍇 🍉 🍋 🥔 🥕 🌽 🍅 🥚 🧀 🥖 🥐 🍞 🥓 🍖 🍗 🍔 🍟 🍕 🌭 🌮 🍝 🍜 🍣 🍤 🍚 🍲 🥣 🍦 🍩 🍪 🎂 🍰 🍫 🍬 🍭 🍯 ☕ 🍵 🥛 🍼 🍺 🍻 🍷 🍸 🍹 🥂 🍾 🍴 🔪'.split(' ')},
 {n:'🚗',e:'🚗 🚕 🚌 🚓 🚑 🚒 🚜 🏍️ 🚲 🛴 🚂 🚇 ✈️ 🚀 🛸 🚁 ⛵ 🚢 ⚓ 🏠 🏢 🏥 🏫 🏰 ⛪ 🏨 🏝️ 🏔️ 🌋 🏕️ 🎡 🎢 🎪 🚽 🚿 🛁 🛏️ 🛋️ 🚪 🪑 🌃 🌉 🇸🇪 🇫🇮 🇺🇸 🇫🇷 🇬🇧 🇪🇸'.split(' ')},
 {n:'⚽',e:'⚽ 🏀 🏈 🎾 🏒 🎿 🏂 ⛸️ 🥊 🏋️ 🏊 🏄 🎣 🏆 🥇 🎮 🎲 🎯 🎳 🎤 🎧 🎸 🎹 🥁 🎬 🎨 🎁 🎈 🎉 📱 💻 📺 📷 💡 📚 ✉️ 📦 💰 💳 💎 💍 👑 👗 👠 👖 👙 🎩 👓 🧳 ☂️ 🔑 🔒 🔨 💣 💊 💉 🧹 🧻 🪓 ⏰ ⌛ 📅 🔔 🎵 💤 💬 ❓ ❗ ❌ ✅ ➡️ ⬅️ ⬆️ ⬇️ 🔄 ➕ 🚫 0️⃣ 1️⃣ 2️⃣ 3️⃣'.split(' ')},
];

// — Rättegången: "X är åtalad för att ha …" —
export const BROTT=l(`ätit upp den sista pizzabiten utan att fråga
spolat i duschen i fyrtio minuter
skickat ett röstmeddelande på sju minuter
låtsats sova när det var dags att diska
lagt ananas på allas tacos
stulit grannens wifi i tre år
sjungit fel text med full övertygelse
gått från notan på en kebabkiosk
startat en karaokekväll utan tillstånd
svarat ”på väg” från sängen
sagt spoilers om en serie alla väntat på
ätit surströmming i ett öppet kontorslandskap
glömt en födelsedag och skyllt på Facebook
satt tillbaka en tom mjölkförpackning i kylen
klappat händerna när planet landade
smugglat in egen korv på Liseberg
parkerat på två platser med flit
använt någon annans tandborste och erkänt det först nu
läst någons sms över axeln på bussen
dansat på bordet på en begravning
lånat en tröja 2019 och aldrig lämnat tillbaka den
kommit en timme för tidigt till en fest
lagt upp en ful gruppbild utan att fråga
beställt dyrast när notan skulle delas lika
övat på sitt Oscarstal i spegeln
gråtit till en reklamfilm för kattmat
krossat en piñata på ett barnkalas
ställt en tävlingsanka på Skansens damm
sagt ”vi måste ses snart” utan att mena det
kört rullstol i slalombacken
spelat julmusik i augusti
tagit den bästa sängen i fjällstugan
hånat någons sista desperata bud på Blocket
druckit ur kaffekannan
vunnit i Monopol genom att fuska med banken
lämnat ett möte med ”min katt ringer”`);
export const BEVIS=l(`Ett suddigt foto från en övervakningskamera
Ett kvitto från Ica klockan 03.12
En keps med den åtalades namn
Ett vittnesmål från en mycket upprörd gås
Fingeravtryck på en osthyvel
En dagbok med hjärtan i marginalen
Ett inspelat röstmeddelande på sju minuter
Den åtalades sökhistorik
Ett hårstrå i en semla
En Snapchat som inte hann försvinna
Ett parkeringskvitto från Ullared
Ett brev från den åtalades mamma
Spår av tacokrydda på skorna
En karta ritad på en servett
En löpklocka som visar 0 steg
Ett förkläde med texten ”Skyldig”
En trasig karaokemikrofon
En film från grannens dörrklocka
Fem likadana solglasögon
En kattklo inslagen i folie
Ett medlemskort i en hemlig klubb
En halväten korv i en plastpåse
Ett sms med bara emojin 😈
En ordbok där ordet ”förlåt” är utrivet`);
export const FORSVAR=l(`Jag var hos frisören, fråga min lugg
Jag har en elak tvilling
Jag gick i sömnen
Det var faktiskt min hunds idé
Jag trodde att det var en övning
Mitt horoskop sa åt mig
Jag gjorde det för kärleken
Jag är allergisk mot brott
Jag hade solglasögon och såg inget
Det räknas inte på en tisdag
Jag har ett intyg från min mormor
Jag övade inför Melodifestivalen
Jag var under inflytande av tacos
Alla andra gjorde det först
Jag har aldrig ens ägt en gås
Telefonen gjorde det själv
Jag satt fast i en hiss hela dagen
Jag blev provocerad av en parkeringsvakt
Jag är för snygg för fängelse
Det var konst
Jag tappade minnet när jag fyllde år
Jag kan bevisa det med en dans
Jag hade skorna på fel fot
Jag trodde att kameran var avstängd`);
export const STRAFF=l(`diska åt alla i en vecka
hålla ett tal om sin egen storhet
ge alla i rummet en komplimang
hämta snacks åt hela juryn
prata med operaröst i två minuter
buga för åklagaren
kalla alla för ”ers nåd” resten av spelet
visa sin sista selfie för rummet
be soffan om ursäkt
klappa takten till nästa låt
skåla för rättvisan
stå på ett ben tills nästa rättegång`);
export const FRIAD=l(`lämnar salen med huvudet högt
får en fiktiv fruktkorg av staten
kräver skadestånd i godis
går fri, men juryn håller ögonen öppna
bjuds in till Nyhetsmorgon
kramar sin försvarsadvokat, som är en krukväxt`);
import {PANN5,EMOJIT5,BROTT5,BEVIS5,FORSVAR5,STRAFF5,FRIAD5} from './mer2';import {PANN6,EMOJIT6,BROTT6,BEVIS6,FORSVAR6} from './mer4';import {PANN7} from './ord';
for(const k in PANN5)PANN[k]=[...new Set([...(PANN[k]||[]),...PANN5[k]])];for(const k in EMOJIT5)EMOJIT[k]=[...new Set([...(EMOJIT[k]||[]),...EMOJIT5[k]])];
BROTT.push(...BROTT5);BEVIS.push(...BEVIS5);FORSVAR.push(...FORSVAR5);STRAFF.push(...STRAFF5);FRIAD.push(...FRIAD5);
for(const k in PANN6)PANN[k]=[...new Set([...(PANN[k]||[]),...PANN6[k]])];for(const k in EMOJIT6)EMOJIT[k]=[...new Set([...(EMOJIT[k]||[]),...EMOJIT6[k]])];
BROTT.push(...BROTT6);BEVIS.push(...BEVIS6);FORSVAR.push(...FORSVAR6);
for(const k in PANN7)PANN[k]=[...(PANN[k]||[]),...PANN7[k]];
// Samma ord ska bara finnas en gång i varje kategori. Blandat tar från alla.
for(const k in PANN){const h=new Set<string>();PANN[k]=PANN[k].filter(x=>{const n=x.toLowerCase();return !h.has(n)&&h.add(n)})}
PANN['🎲 Blandat']=[...new Set(Object.values(PANN).flat())];
