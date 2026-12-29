// Fjärde påfyllningen: sällskapsspelens ord, uppgifter, påståenden och filmer.
const l=(s:string)=>s.trim().split('\n').map(x=>x.trim()).filter(Boolean),k=(s:string)=>s.split(',').map(x=>x.trim()).filter(Boolean),p=(s:string)=>s.split('|');
const F=(q:string,b:string,d:string)=>({q,board:b.split('|').map(x=>{const m=x.match(/^(.*) (\d+)$/)!;return{t:m[1],p:+m[2]}}),dec:d.split('|')});
export const WHO6=l(`Vem skulle klara sig längst på en öde ö?
Vem skulle bli rånad av en mås?
Vem skulle svara på en gåta med en ny gåta?
Vem köper mest onödigt på nätet?
Vem skulle bli kompis med chauffören på tre minuter?
Vem skulle somna under en skräckfilm?
Vem skulle råka gå med i en sekt?
Vem har flest flikar öppna i webbläsaren?
Vem skulle prata sig ur böter?
Vem skulle vinna en ätartävling?
Vem skulle skratta på fel ställe på ett bröllop?
Vem skulle bli statsminister av misstag?
Vem har konstigast sökhistorik?
Vem skulle ta med egen kudde på en festival?
Vem skulle skriva en arg lapp i tvättstugan?
Vem skulle ge sin bil ett namn?
Vem skulle låtsas förstå vin?
Vem skulle hoppa fallskärm utan att tveka?
Vem skulle ringa sin mamma från dejten?
Vem skulle bli bäst vän med sitt ex?
Vem har flest olästa mejl?
Vem skulle packa kvällen innan resan, klockan två på natten?
Vem skulle förlora sin mobil i kylskåpet?
Vem skulle hålla längst tal på ett bröllop?
Vem skulle bli viral av misstag?
Vem skulle vinna Robinson?
Vem skulle åka ut först i Robinson?
Vem skulle klara Melodifestivalens final?
Vem skulle börja dansa först på en fest?
Vem skulle lämna festen utan att säga hejdå?
Vem skulle fråga efter chefen?
Vem skulle ge upp sitt säte på bussen?
Vem skulle ta sista pizzabiten utan att fråga?
Vem skulle klappa en främmande hund mitt i ett samtal?
Vem skulle kunna leva utan mobil i en månad?
Vem skulle bli bäst detektiv?
Vem skulle bli sämst spion?
Vem skulle starta en podd ingen lyssnar på?
Vem skulle vinna på lotto och tappa lappen?
Vem skulle bygga en Ikea-möbel utan instruktioner?
Vem skulle få en växt att dö på en vecka?
Vem skulle ta en selfie med en älg?
Vem skulle komma för tidigt till sin egen begravning?
Vem har mest saker i väskan?
Vem skulle bli kung på karaoke?
Vem skulle försöka pruta på Ica?
Vem skulle svimma av att träffa sin idol?
Vem skulle gifta sig i Las Vegas?
Vem skulle överleva en zombieattack?
Vem skulle bli biten först i en zombiefilm?
Vem äter pizza med kniv och gaffel?
Vem skulle bada på nyårsdagen?
Vem skulle hitta på ett eget ord och vägra ge sig?
Vem är mest hemlig om sin kändiscrush?
Vem skulle vara roligast som programledare?
Vem skulle låna en tröja och aldrig lämna tillbaka den?
Vem skulle googla sina symtom och tro det värsta?
Vem skulle vinna en stirrtävling?`);
export const LIKE6=l(`Ett ljud man hatar på morgonen
Något man alltid har för få av
En superkraft
Något som är grönt
En sak man tar med till en öde ö
Ett djur på savannen
Ett djur i skogen
Något man säger till en bebis
En känd svensk idrottare
En låt alla kan refrängen till
En maträtt med ost
En ursäkt för att komma för sent
Något i ett badrumsskåp
Ett land i Afrika
En sak som finns i en skolväska
Ett yrke där man bär uniform
Något man gör innan man somnar
Ett svenskt pojknamn
Ett svenskt flicknamn
En pizza-topping
Ett skäl att ringa polisen
En film med en haj eller annat farligt djur
En Disneyfigur
Något man hittar på en strand
Något man glömmer på bussen
En dryck på en varm dag
En frukt som är röd
Ett ord som rimmar på hus
Ett ord som rimmar på katt
Något man gör när det regnar
En sport på vintern
En sak som går sönder jämt
En app man öppnar först på morgonen
Ett tv-program alla har sett
En känd bro
Ett fordon
Något man inte ska säga på en första dejt
En present till en tioåring
Något som kostar mer än man tror
En sång på julen
En leksak från barndomen
Något man gör i smyg
Ett instrument
Något som flyger
Något man klagar på i kollektivtrafiken
Ett godis i en påse Gott och blandat-typ
Något man säger när man slår i tån
En maträtt på skolbespisningen
Något vitt`);
export const SPY6=k(`Tandläkare,Frisörsalong,Bilverkstad,Sushirestaurang,Pizzeria,Korvkiosk,Bibliotek,Badhus,Bastu,Gym,Fotbollsarena,Ishall,Bowlinghall,Biosalong,Sjukhus,Akutmottagning,Skola,Förskola,Universitet,Kontor,Bank,Polisstation,Fängelse,Rymdstation,Ubåt,Kryssningsfartyg,Flygplan,Flygplats,Tunnelbana,Busshållplats,Taxi,Campingplats,Strand,Skidbacke,Djurpark,Akvarium,Museum,Konstgalleri,Kyrka,Bröllop,Begravning,Barnkalas,Nattklubb,Festival,Kasino,Hotell,Spa,Bondgård,Fiskebåt,Slott,Spökhus,Ikea,Matbutik,Apotek,Systembolaget,Tivoli,Riksdagen,Tv-inspelning,Soptipp,Tvättstuga`);
export const MIME6=k(`byta blöja på en arg bebis,fastna i ett spindelnät,gå uppför en rulltrappa som går neråt,få hjärnfrys,dansa balett,köra elsparkcykel,bli jagad av en gås,packa upp en för stor present,sätta upp ett tält i blåst,ta på en våtdräkt,plocka svamp,trycka på fel våning i hissen,bli fotograferad till passet,öppna en champagneflaska,laga taco,smaka på något för starkt,putsa ett fönster,bära en brödkavel som ett vapen,tappa kontaktlinsen,gå med för stora skor,ringa på en dörr och springa,rida på en kamel,klippa ett får,fånga en fisk,bli stoppad i tullen,jonglera,balansera på lina,leta efter nycklarna,sova på bussen,vakna upp på fel hållplats,försöka ta en selfie med kungen,klättra i berg,trampa i hundbajs,gå på catwalken,laga en bil,rulla en snöboll,byta däck,spela schack mot sig själv,skjuta en straff,rädda en straff,gå på stan med för många kassar,stå i duschen när vattnet blir kallt,träffa en gammal kompis man inte minns namnet på,hoppa hopprep,simma ryggsim,blåsa upp en luftmadrass,bli stucken av en geting,gömma sig bakom en gardin,ta blodprov,steka pannkakor och vända i luften,vinna på lotto`);
export const SELFIE6=l(`Din min när någon spoilar serien
Så ser du ut i passkontrollen
Din bästa modellblick
Du som skurk i en Bondfilm
Du när maten äntligen kommer
Du när räkningen kommer
Så ser du ut klockan fem på morgonen
Du när chefen säger ett snabbt möte
Din min när du inte minns någons namn
Du som staty på ett museum
Du som fångad fisk
Så ser du ut när du ljuger
Du när du vinner hela kvällen
Du när du kommer sist
Din bästa imitation av en emoji
Du som omslag på en deckare
Du när wifi försvinner
Du som arg granne
Du som någon som just sett ett spöke
Du när du hittar en tjugolapp
Så ser du ut i en reklam för tandkräm
Du som rockstjärna på scen
Du när någon sjunger falskt
Du som bebis
Du som hundra år gammal
Du när du smakar surströmming
Så ser du ut när någon tar din sista chips
Du som superhjälte utan superkraft
Du när du låtsas lyssna
Din min i en berg-och-dalbana`);
export const WORDS6=k(`skateboard,trumset,såg,spik,hammare,brandsläckare,telefonkiosk,gatlykta,övergångsställe,trafikljus,rondell,bensinpump,husvagn,segelbåt,ankare,fyr,krokodil,flodhäst,noshörning,känguru,koala,panda,pingvin,delfin,bläckfisk,sjöhäst,krabba,mask,geting,spindelnät,fjäril,larv,svamp,kaktus,solros,ros,tulpan,palm,ek,gran,tårta,muffins,hamburgare,varmkorv,sushi,taco,pannkaka,våffla,glasstrut,klubba,banan,ananas,vattenmelon,druvor,morot,majs,paprika,ägg,ost,mjölkpaket,kaffekopp,tekanna,vinglas,ölburk,sugrör,bestick,gryta,stekpanna,kylskåp,ugn,mikrovågsugn,tvättmaskin,dammsugare,strykjärn,symaskin,sax,lim,penna,suddgummi,linjal,bok,dator,mus,tangentbord,hörlurar,högtalare,mikrofon,kamera,projektor,klocka,väckarklocka,glödlampa,ljusstake,fönster,dörr,trappa,skorsten,brevlåda,staket,gräsklippare,vattenspridare,krukväxt,hängmatta,studsmatta,gungbräda,rutschkana,karusell,pariserhjul,cirkustält,clown,trollkarl,häxa,vampyr,mumie,zombie,spöke,drake,enhörning,sjöjungfru,riddare,kung,drottning,krona,svärd,sköld,katapult,slottstorn,pyramid,sfinx,igloo,totempåle,raket,måne,planet,ufo,utomjording,robot,kikare,teleskop,förstoringsglas,mikroskop,provrör,skelett,hjärta,tand,öga,öra,näsa,fot,hand,mustasch,skägg,glasögon,hatt,keps,halsband,ring,klänning,byxor,strumpa,känga,ryggsäck,paraply,plånbok,nyckel,hänglås,kedja,rep,stege,hink,kvast,spade,kratta`);
export const BOXES6:[string,number][]=[['Limpa surdegsbröd från i förrgår',5],['Signerad fotbollströja',1600],['Låda med udda strumpor',0],['Vintage-moped',2400],['Trasigt paraply',0],['Diamantörhängen',2800],['Obetalda parkeringsböter',-900],['Helgresa till Åre',1500],['Mormors äkta silverbestick',1300],['En levande tupp',150],['Hyllningsdikt till vinnaren',20],['Reservnyckel till okänd dörr',10],['Fiskespö i proffsklass',850],['Lumpsäck full av kvitton',-100],['Ny kaffemaskin',900],['Handskriven brevsamling',400],['Elräkning från januari',-750],['Guldtacka i miniformat',2500],['Sällskapsspel där en bit saknas',30],['Skrotfärdig husvagn',-400],['Bröllopstårta i tre våningar',500],['Pokal för andra plats',60],['Akustisk gitarr',1100],['Burk med hundra år gammalt smör',-50],['Presentkort på restaurang',1000],['Rostig cykel',90],['Tavla som kanske är äkta',2000],['Tavla som säkert är falsk',40],['Ett par nya sneakers',800],['Tio kilo potatis',110],['Dyr klocka utan visare',700],['En kopp ljummet kaffe',1],['Hemlig skattkarta',1700],['Mammas gamla mobil',70]];
export const RATHER6=l(`Aldrig behöva sova|Aldrig behöva äta
Kunna prata med djur|Kunna alla språk
Alltid vara tio minuter för sen|Alltid vara två timmar för tidig
Bo i en fyr|Bo i en trädkoja
Ha fingrar långa som ben|Ha ben korta som fingrar
Möta dig själv som barn|Möta dig själv som gammal
Få alla dina sms lästa högt|Få din sökhistorik visad på tv
Bara kunna viska|Bara kunna ropa
Vara osynlig en dag|Kunna flyga en dag
Äta samma middag varje dag|Aldrig äta samma sak två gånger
Jobba natt resten av livet|Börja jobbet klockan fyra varje morgon
Slåss mot en ko-stor anka|Slåss mot tio anka-stora kor
Sjunga allt du säger|Rimma allt du säger
Alltid förlora i sten, sax, påse|Alltid hamna i den långsamma kön
Ha semester i regn hela livet|Ha en enda solig vecka vart femte år
Vinna en miljon nu|Vinna tusen kronor om dagen i fem år
Veta när du ska dö|Veta hur du ska dö
Ha en apa som husdjur|Ha en pingvin som husdjur
Alltid behöva ha badkläder|Alltid behöva ha skidkläder
Vara bäst på något ingen bryr sig om|Vara medelmåttig på något alla älskar
Ge upp kaffe|Ge upp alkohol
Ha perfekt minne|Kunna glömma vad du vill
Vara känd i hela världen|Vara rik men okänd
Bo utan värme på vintern|Bo utan kylskåp på sommaren
Bara kunna gå baklänges|Bara kunna hoppa
Alltid ha hicka vid viktiga möten|Alltid nysa när du skrattar
Gå på bröllop i pyjamas|Gå på gym i bröllopskläder
Få en överraskningsfest varje månad|Aldrig få en fest igen
Ha en hund som kan prata men ljuger|Ha en katt som kan prata men är elak
Bli jagad av gäss varje morgon|Bli väckt av en tupp varje natt
Alltid lukta vitlök|Alltid lukta fisk men inte känna det själv
Ha gratis resor livet ut|Ha gratis mat livet ut
Leva utan spegel|Leva utan musik i hörlurar
Bo med dina föräldrar till 40|Bo med tio främlingar till 40
Kunna spola tillbaka tiden tio sekunder|Kunna stoppa tiden tio sekunder
Ha tre armar|Ha tre ögon
Hitta en skatt du inte får berätta om|Berätta om en skatt ingen tror på
Alltid veta när någon ljuger|Alltid komma undan med lögner
Köra bil överallt men långsamt|Cykla överallt men snabbt
Åka till månen|Åka till havets botten
Aldrig mer använda sociala medier|Aldrig mer se på film och serier
Ha hår som växer en decimeter om dagen|Ha naglar som växer en centimeter om dagen
Vara chef för alla dina vänner|Ha en av dina vänner som chef
Dela tandborste med din bästa vän|Dela mobil med din mamma
Ha konfetti som kommer när du nyser|Ha fanfarer när du går in i ett rum`).map(p);
export const FEUD6=[
F('Vad gör man på en kräftskiva?','Sjunger snapsvisor 31|Äter kräftor 27|Har fåniga hattar 18|Spiller på duken 11|Fryser utomhus 8|Går hem tidigt 5','Åker skidor|Klär granen'),
F('Vad säger man till hunden?','Sitt 29|Vem är duktig? 25|Nej 18|Kom hit 14|Vill du gå ut? 9|Släpp 5','Betala notan|Ring mig'),
F('Vad har man alltid för lite av?','Pengar 32|Tid 28|Sömn 19|Laddare 10|Förvaring 7|Tålamod 4','Räkningar|Damm'),
F('Vad gör man på en bröllopsfest?','Dansar 28|Gråter lite 21|Håller tal 19|Äter tårta 15|Klingar i glas 10|Letar efter sin bordsplats 7','Tvättar bilen|Handlar mat'),
F('Vad är värst på en flygresa?','Barn som skriker 27|Trångt om benen 24|Någon tar armstödet 17|Köer 14|Turbulens 11|Maten 7','Utsikten|Att komma fram'),
F('Vad gömmer man innan gästerna kommer?','Smutstvätten 33|Disken 25|Posten 14|Godiset 12|Skorna i hallen 10|Dammsugaren 6','Soffan|Kylskåpet'),
F('Vad gör man i tvättstugan?','Tvättar 30|Skriver arga lappar 24|Letar efter strumpor 18|Rensar filtret 13|Smygkollar grannens tvätt 9|Väntar 6','Solar|Spelar kort'),
F('Vad tar man med på en festival?','Tält 29|Gummistövlar 23|Våtservetter 17|Öl 16|Öronproppar 9|Powerbank 6','Strykbräda|Stationär dator'),
F('Vad säger man när man fått en ful present?','Åh, tack 34|Vad fint 24|Det skulle du inte 16|Precis vad jag behövde 14|Var har du köpt den? 7|Finns kvittot kvar? 5','Släng den|Nej tack'),
F('Vad gör barn i baksätet?','Frågar om vi är framme 36|Bråkar 24|Sover 15|Spelar på platta 12|Äter godis 8|Kissnödigt snack 5','Kör bilen|Deklarerar'),
F('Vad finns i en svensk hall?','Skor 32|Jackor 24|Nycklar 16|Spegel 12|Reklam 10|Paraply 6','Badkar|Spis'),
F('Varför ligger man vaken på natten?','Tankar på jobbet 30|Mobilen 24|Snarkningar 17|Värme 13|Koffein 10|Kissnödig 6','Solen skiner|Lunchrast'),
F('Vad gör man på en strandpromenad?','Går hand i hand 25|Köper glass 24|Tar bilder 19|Tittar på folk 16|Springer 9|Letar snäckor 7','Klipper gräset|Åker hiss'),
F('Vad är typiskt svenskt?','Köa 26|Fika 25|Prata om vädret 18|Ta av skorna 15|Vara i tid 10|Undvika grannen 6','Dansa samba|Äta tapas klockan tio'),
F('Vad gör man i ett väntrum?','Kollar mobilen 38|Läser gamla tidningar 21|Undviker blickar 17|Suckar 11|Tittar på klockan 9|Lyssnar på andra 4','Badar|Steker ägg'),
F('Vad kan man inte vara utan på Ikea?','Köttbullar 31|Värmeljus 23|Blå kassen 16|Tålamod 14|Penna och papper 9|Karta 7','Flyttbil med chaufför|Simglasögon'),
F('Vad gör man när man missar bussen?','Svär 32|Springer efter 24|Tar fram mobilen 16|Går i stället 12|Ringer och ursäktar sig 10|Låtsas som ingenting 6','Köper en buss|Ställer in julen'),
F('Vad köper man till taco-fredagen?','Köttfärs 29|Tortillabröd 23|Gräddfil 16|Riven ost 13|Majs 11|Nachochips 8','Lutfisk|Mannagryn'),
F('Vad gör farmor bäst?','Bullar 30|Ger pengar i smyg 22|Köttbullar 18|Stickar 13|Berättar historier 11|Pratar i telefon 6','Breakdance|Programmerar'),
F('Vad gör man på en dålig dejt?','Kollar mobilen 27|Hittar på en ursäkt 25|Går på toa länge 17|Dricker snabbt 14|Skickar sms till en vän 11|Går hem 6','Friar|Bokar bröllopsresa'),
F('Vad bråkar syskon om?','Vem som sitter fram 28|Fjärrkontrollen 23|Sista biten 18|Vem som började 15|Kläder 10|Badrummet 6','Räntan|Vädret i Paris'),
F('Vad gör man med gamla mobiler?','Lägger dem i en låda 41|Ger dem till barnen 18|Säljer dem 16|Återvinner dem 12|Tappar bort dem 8|Sparar för säkerhets skull 5','Planterar dem|Äter dem'),
F('Vad hoppas man på av tomten?','Pengar 25|Något till mobilen 21|Kläder 17|Resa 15|Spel 13|Fred på jorden 9','Räkningar|Kol'),
F('Vad skyller man på när man är sen?','Bussen 33|Köer 24|Klockan 15|Barnen 12|Parkeringen 10|Vädret 6','Att man inte ville|Rymdvarelser'),
F('Vad säger man när man spiller rödvin?','Oj 30|Ta fram saltet 22|Förlåt 19|Det gör inget 13|Den var ändå gammal 9|Det var inte jag 7','Grattis|Godnatt'),
F('Vad gör man i en bastu?','Svettas 32|Häller på vatten 24|Pratar strunt 17|Hoppar i sjön 14|Är tyst 8|Dricker öl 5','Fryser|Skottar snö'),
F('Vad gör folk på balkongen?','Dricker kaffe 26|Solar 23|Grillar olagligt 17|Odlar tomater 14|Spanar på grannen 12|Röker 8','Åker skridskor|Parkerar'),
F('Vad gör man när man tappat bort nycklarna?','Letar i alla fickor 31|Tömmer väskan 23|Skyller på någon 16|Ringer värden 13|Går tillbaka samma väg 11|Klättrar in 6','Köper nytt hus|Lägger sig och sover'),
F('Vad finns alltid på ett svenskt julbord?','Sill 27|Köttbullar 23|Prinskorv 18|Skinka 16|Janssons frestelse 10|Rödkål 6','Sushi|Vattenmelon'),
F('Vad är värst med att campa?','Mygg 29|Regn 26|Hårt underlag 18|Toaletten 13|Grannarna i tältet bredvid 9|Att packa ihop 5','Stjärnhimlen|Lugnet')];
export const TRUE6=l(`I Japan finns en ö full av kaniner|Okunoshima kallas Kaninön.
I Schweiz får man inte ha bara ett marsvin|Marsvin räknas som sociala djur och ska ha sällskap.
En katt ställde upp i borgmästarvalet i Halifax i Kanada|Tuxedo Stan kampanjade 2012 för stadens hemlösa katter.
I Finland finns ett VM i att kasta stövel|Stövelkastning är en riktig sport med egna mästerskap.
Den brittiska postlådan under vattnet utanför Vanuatu går att använda|Man postar vattentåliga vykort tre meter under ytan.
Frankrike har en lag om att skolor inte får bjuda på obegränsad ketchup|Sedan 2011 är ketchup begränsat i skolmatsalar.
En småstad i USA har haft flera hundar som borgmästare|Rabbit Hash i Kentucky har valt hund sedan 1990-talet.
Islands polis letade en hel natt efter en kvinna som själv deltog i letandet|Det hände 2012 vid Eldgjá. Hon hade bytt kläder och kände inte igen beskrivningen.
En man i USA sålde ett rostat bröd för 28 000 dollar|Det såldes på nätet 2004 och sades likna jungfru Maria.
I Danmark finns en strand där man kan gå barfota i två hav|Vid Grenen i Skagen möts Skagerrak och Kattegatt.
Världens största snögubbe var över 37 meter hög|Den byggdes i Bethel i USA 2008 och kallades Olympia.
Nya Zeeland har haft en officiell trollkarl|Ian Brackenbury Channell hade avtal med staden Christchurch till 2021.
En pingvin är hög officer i den norska kungens garde|Kungspingvinen Nils Olav bor på djurparken i Edinburgh.
Det finns en norsk ort där man inte får begravas i kista|I Longyearbyen på Svalbard är marken frusen året om.`).map(p).map(([t,n])=>({t,n}));
export const FAKE6=l(`Malmö inför sänkt hastighet för duvor på trottoarer
Svensk skola låter elever betygsätta lunchen med applåder
Sundsvall bygger Skandinaviens första inomhussjö för ankor
Regeringen utreder namnsdag för hundar
Borås får en egen tidszon under julhandeln
Lunds universitet startar kurs i att vänta på bussen
Polisen i Örebro byter sirenen mot en visselmelodi
Gävle söker vikarie åt julbocken
Danskt företag säljer burkad tystnad till svenska kontor
Forskare: måndagar känns längst i Skövde
Västerås inför parkeringsböter för elsparkcyklar som ligger ner och sover
Stockholms tunnelbana testar vagn där man bara får viska
Gotland ansöker om att få flytta tio meter söderut
Kommun lottar ut grannfejder på sin hemsida
Svensk get blir årets lokförare
Ny lag: köttbullar måste vara runda
Uppsala döper om vintern till försäsong
Kalmar slott öppnar drop in för vålnader
Halland satsar på laddstolpar för gräsklippare
Norrköping får rulltrappa på allmän strand
Rättvik firar 100 år utan en enda felparkerad cykel
Postnord testar leverans med brevduva i Dalarna
Riksbanken funderar på en mynt med hål i för att spara metall
Karlstad bygger regnskydd över hela staden
Falun vill måla månen röd
Jönköpings bibliotek hyr ut tysta kompisar
Skåne får egen översättningsapp till rikssvenska
Trollhättan inför obligatorisk siesta på fredagar
Isländsk vulkan säljer namnrättigheter till glassföretag
Luleå flyttar midsommar till mars för att få bättre skidföre
Luftballonger får egen fil över Arlanda`);
export const LINES6=l(`Du har något mellan tänderna.
Jag tror att vi har åkt fel.
Kan du sänka lite?
Det är bara du och jag kvar nu.
Vem har ätit upp min yoghurt?
Jag har en sak att berätta.
Nu har vi bara en chans.
Det var inte så här det såg ut på bilden.
Ge mig nycklarna.
Kom ihåg att sortera plasten.
Han står bakom dig.
Jag har väntat på det här hela mitt liv.
Bussen kommer om två minuter.
Du skulle ha ringt först.
Det finns ingen ost kvar.
Var hittade du den där?
Vi måste prata om diskmaskinen.
Jag tar det sista kexet.
Tyst, jag hörde något.
Välkommen hem, det var länge sen.
Den kostade faktiskt på rea.
Jag litade på dig.
Kan alla lyssna en stund?
Det blir soppa i dag igen.`);
export const MOODS6=['Pilot i högtalaren','Barn som ljuger','Fotbollsdomare','Domedagsprofet','Trött lärare på fredag','Superhjälte','Spöke','Hovmästare på fin restaurang','Någon som håller andan','Överlycklig lottovinnare','Militär officer','Någon med hicka'];
export const ONE6=l(`En pojke ser döda människor.|Sjätte sinnet
Ett gäng barn hittar en skattkarta och en pirat.|Goonies
En man vaknar i en värld där bara han minns Beatles.|Yesterday
Två killar i en telefonkiosk räddar sin historieläxa.|Bill och Ted
En städare på universitetet löser världens svåraste mattetal.|Will Hunting
Tre män, en tiger och en försvunnen brudgum.|Baksmällan
En blyg assistent får världens elakaste chef på ett modemagasin.|Djävulen bär Prada
En rik man klär ut sig till fladdermus om natten.|Batman
Ett tåg som aldrig får stanna kör genom en frusen värld.|Snowpiercer
En robot från framtiden vill ha dina kläder, skor och motorcykel.|Terminator
En barnflicka flyger in med paraply.|Mary Poppins
En kvinna låtsas vara man för att få slåss mot hunnerna.|Mulan
Leksakerna lever när ingen ser på.|Toy Story
En familj åker på semester och råkar glömma en son.|Ensam hemma
Ungdomar slåss till döden i direktsänd tv.|Hunger Games
En ung häxa startar budfirma med sin katt.|Kikis expressbud
Fyra unga kvinnor i New York äter brunch och pratar om kärlek.|Sex and the City
Sex vänner sitter för ofta på samma kafé.|Vänner
En pappa berättar i nio säsonger hur han träffade mamman.|How I Met Your Mother
En läkare med käpp är otrevlig mot alla och har alltid rätt.|House
Nörden, nörden, nörden och grannen Penny.|The Big Bang Theory
Fyra pojkar i en liten bergsstad svär oavbrutet.|South Park
En vetenskapsman som rapar tar med sitt barnbarn till andra dimensioner.|Rick and Morty
Rika människor på Manhattan får sina hemligheter avslöjade av en blogg.|Gossip Girl
Fyra desperata kvinnor på en fin villagata.|Desperate Housewives
Ett flygplan kraschar på en ö där ingenting är som det ska.|Lost
En man tatuerar in en karta och låser in sig med sin bror.|Prison Break
Unga läkare blir kära på jobbet i över tjugo säsonger.|Grey's Anatomy
En seriemördare som bara mördar andra mördare jobbar hos polisen.|Dexter
En skicklig schackspelare blir vuxen i en värld av män.|The Queen's Gambit
En drottning åldras och byter skådespelare varannan säsong.|The Crown
En tonåring blir biten av en spindel och får klättra på väggar.|Spider-Man
En miljardär bygger en dräkt i en grotta.|Iron Man
Ett lejonbarn tror att han dödat sin pappa.|Lejonkungen
En flicka sover hundra år på grund av en slända.|Törnrosa
Ett träsk, en åsna och en prinsessa som inte är vad hon verkar.|Shrek
En grottfamilj letar efter ett nytt hem när världen spricker.|Croods
En mammut, en sengångare och en sabeltandad tiger går på promenad.|Ice Age
En gravid polis i snö och träflis.|Fargo
En man sitter på en bänk med en chokladask och berättar sitt liv.|Forrest Gump
En svensk gubbe klättrar ut genom fönstret på sin födelsedag.|Hundraåringen
En detektiv med dålig sömn löser mord i Ystad.|Wallander
Familjen Andersson åker på husvagnssemester och pappa är snål.|Sunes sommar
En rosaklädd tjej kommer in på Harvard för att vinna tillbaka sitt ex.|Legally Blonde
Fyra ungdomar och en stor hund åker skåpbil och löser mysterier.|Scooby-Doo`).map(p).map(([q,a])=>({q,a}));
export const ENDS6=l(`Kung Fu Panda|Po besegrar Tai Lung med ett fingergrepp|Po ger upp och kokar nudlar|Shifu blir drakkrigaren|Tai Lung blir lärare
Aladdin|Aladdin önskar anden fri|Aladdin blir ande|Jafar gifter sig med Jasmine|Mattan bestämmer allt
Mulan|Hon räddar Kina och hedras av kejsaren|Hon blir kejsare|Hon flyttar till hunnerna|Ingen får veta att hon är kvinna
Skönheten och odjuret|Odjuret blir människa igen|Belle blir ett odjur|Gaston blir kung|Slottet brinner ner
Törnrosa|En kyss väcker henne|Hon vaknar av en väckarklocka|Prinsen somnar också|Trollpackan ångrar sig
Den lilla sjöjungfrun från Disney|Ariel blir människa och gifter sig|Ariel blir havsskum|Ursula blir drottning|Eric blir en fisk
Harry Potter, sista filmen|Voldemort faller sönder i luften|Harry blir trollkarlsminister|Hogwarts läggs ner för alltid|Snape räddar alla och överlever
Legally Blonde|Elle vinner målet och tar examen|Elle gifter sig med Warner|Elle hoppar av Harvard|Elle blir domare direkt
Djävulen bär Prada|Andy slänger mobilen och slutar|Andy blir chefredaktör|Miranda får sparken|Emily tar över tidningen
High School Musical|Troy och Gabriella vinner rollerna|Sharpay får huvudrollen|Laget förlorar finalen|Skolan stänger teatern
Mean Girls|Cady bryter sönder tiaran och delar med sig|Regina blir drottning igen|Cady flyttar tillbaka till Afrika|Alla byter skola
Jurassic Park|Tyrannosaurien räddar dem från velociraptorerna|Parken öppnar dagen efter|Alla åker hem med en egen dinosaurie|Vulkanen får utbrott
The Martian|Mark räddas ute i rymden|Mark stannar på Mars|Han blir hämtad av en robot|Han bygger en egen raket till jorden
Interstellar|Cooper får träffa sin dotter som gammal|Jorden blir grön igen|Hela familjen dör i en storm|Han stannar i en svart stjärna för evigt
The Social Network|Mark sitter ensam och uppdaterar en vänförfrågan|Facebook läggs ner|Eduardo köper hela bolaget|Mark går tillbaka till Harvard
Ice Age|Barnet lämnas tillbaka till sin pappa|Sid blir ledare för människorna|Mammuten hittar en varm ö|Isen smälter helt
Monsters, Inc.|Skratt visar sig ge mer kraft än skrik|Fabriken sprängs|Boo blir ett monster|Mike blir förbjuden att prata
Zootropolis|Fåret Bellwether visar sig vara skurken|Räven Nick är skurken|Judy flyttar hem för alltid|Lejonet blir vegetarian
Hundraåringen som klev ut genom fönstret|Sällskapet hamnar på Bali|Allan flyttar tillbaka till hemmet|Allan blir president|Elefanten säljs till cirkus
Wall-E|Människorna kommer tillbaka till jorden|Wall-E blir kapten|Alla stannar på rymdskeppet|Eve förlorar minnet för gott
Coco|Miguel får gammelmormor att minnas sin pappa|Miguel stannar i de dödas rike|Musik förblir förbjudet|Ernesto blir förlåten
Lilla sjöjungfrun i H.C. Andersens saga|Hon blir till skum på havet|Hon gifter sig med prinsen|Hon blir havets drottning|Prinsen blir en fisk
Rödluvan|Jägaren räddar henne och mormor|Vargen och Rödluvan blir vänner|Mormor var vargen hela tiden|Rödluvan gömmer sig i korgen
Hans och Greta|Häxan knuffas in i ugnen|Häxan adopterar dem|De bygger ett eget pepparkakshus|Pappan blir trollkarl
De tre små grisarna|Tegelhuset står kvar|Halmhuset står kvar|Vargen flyttar in|Grisarna rymmer till havs`).map(s=>{const[t,a,...w]=s.split('|');return{t,a,w}});
export const EMOJI6=l(`🧞‍♂️🪔🐒|Aladdin|Mulan|Tusen och en natt|Ali Baba
🐘🎪👂|Dumbo|Djungelboken|Babar|Madagaskar
🦁🦓🦒🦛🚢|Madagaskar|Lejonkungen|Djungelboken|Noah
🐻🐆👦🌴|Djungelboken|Tarzan|Björnbröder|Lejonkungen
🐿️🌰🧊🦣|Ice Age|Björnbröder|Frost|Bolt
👠👗😈📰|Djävulen bär Prada|Legally Blonde|Mean Girls|Sex and the City
👱‍♀️💖⚖️🐕|Legally Blonde|Barbie|Clueless|Mean Girls
🎢💃🕺🌊🎶🇬🇷|Mamma Mia!|Grease|Dirty Dancing|High School Musical
🏀🎤❤️🏫|High School Musical|Glee|Camp Rock|Space Jam
🏀🐰👽|Space Jam|Looney Tunes|High School Musical|E.T.
♟️👩💊|The Queen's Gambit|Mad Men|The Crown|Black Mirror
🔎🐕🚐👻|Scooby-Doo|Ghostbusters|Beck|Lassie
💉🧛‍♀️🏫🩸|The Vampire Diaries|Twilight|True Blood|Buffy
✈️🏝️💨🐻‍❄️|Lost|Cast Away|Robinson|Sex dagar, sju nätter
🔪🩸🧪👮‍♂️|Dexter|CSI|Hannibal|Criminal Minds
⛓️🗺️👬🏃|Prison Break|Lost|The Great Escape|La casa de papel
👑🗡️🐉❄️|Game of Thrones|The Witcher|Vikings|Sagan om ringen
🧟‍♂️🍄👨‍👧|The Last of Us|The Walking Dead|World War Z|Resident Evil
💄📱🗽💋|Gossip Girl|Sex and the City|Emily in Paris|Riverdale
🚗⚡🕰️👨‍🔬|Tillbaka till framtiden|Cars|The Time Machine|Doctor Who
🐷🕸️🕷️|Fantastiska Wilbur|Babe|Spider-Man|Djurfarmen
🐑🐷🏆|Babe|Fåret Shaun|Fantastiska Wilbur|Djurfarmen
👸😴🌹🧵|Törnrosa|Snövit|Askungen|Trassel
👧🐺🧺|Rödluvan|Hans och Greta|Vargbröder|Den lilla flickan med svavelstickorna
👫🍬🏠🧙‍♀️|Hans och Greta|Rödluvan|Kalle och chokladfabriken|Häxorna
🐷🐷🐷🐺🏠|De tre små grisarna|Rödluvan|Vargen kommer|Bröderna Grimm
🦆😢🦢|Den fula ankungen|Nalle Puh|Svansjön|Kalle Anka
👧🪄🐸💋|Prinsessan och grodan|Grodprinsen på Broadway|Shrek|Trollflöjten
🦈🌪️|Sharknado|Hajen|Twister|The Meg
🌪️🏠👠🐕|Trollkarlen från Oz|Twister|Askungen|Up
🦸‍♂️🦸‍♀️👶👨‍👩‍👧‍👦|Superhjältarna|X-Men|Fantastic Four|Baby-bossen
👶💼🍼|Baby-bossen|Superhjältarna|Tre män och en baby|Rugrats
🐼🥋🍜|Kung Fu Panda|Karate Kid|Björnbröder|Ninjago
🥋👦👴🚗|Karate Kid|Kung Fu Panda|Rocky|Cobra Kommando
🏝️👨‍🦲🗿🌺🐔|Vaiana|Lilo och Stitch|Lost|Rio
👽🌺👧🎸|Lilo och Stitch|Vaiana|E.T.|Rio
🐜🔬👦|Älskling, jag krympte barnen|Ett småkryps liv|Ant-Man|Arthur och minimojerna
🎅🔔🚂|Polarexpressen|Snowpiercer|Grinchen|Nightmare Before Christmas
🎃💀🎄|Nightmare Before Christmas|Corpse Bride|Halloween|Grinchen
💍🌋🧝‍♂️🧔|Sagan om ringen|Hobbit|Harry Potter|Narnia
🦁🚪❄️🧙‍♀️|Narnia|Frost|Lejonkungen|Trollkarlen från Oz
🚢🧊💔🎻|Titanic|Poseidon|Frost|Pearl Harbor
🏹👧🔥🍞|Hunger Games|Modig|Robin Hood|Divergent
🎹👨‍❤️‍👩🌆💃|La La Land|Whiplash|Moulin Rouge|Chicago
🍔🧽🌊|Svampbob Fyrkant|Hitta Nemo|Bob's Burgers|Aquaman`).map(s=>{const[e,a,...w]=s.split('|');return{emoji:e,a,w}});
export const ERAS6=l(`1970|Beatles splittras|Fotbolls-VM spelas i Mexiko|Sverige får färg-tv på riktigt
1973|Carl XVI Gustaf blir kung|Oljekrisen slår till|Första McDonald's öppnar i Sverige
1974|ABBA vinner Eurovision|Rubiks kub uppfinns|President Nixon avgår
1980|John Lennon mördas|Pac-Man släpps|Björn Borg vinner sitt femte Wimbledon
1982|E.T. har premiär|Michael Jackson släpper Thriller|Cd-skivan börjar säljas
1984|Herreys vinner Eurovision|Tetris skapas|Första Macintosh-datorn släpps
1985|Tillbaka till framtiden har premiär|Live Aid hålls|Super Mario Bros. släpps
1986|Olof Palme mördas|Tjernobyl exploderar|Maradona gör mål med handen i VM
1987|Dirty Dancing har premiär|Simpsons syns för första gången i korta inslag|Michael Jackson släpper Bad
1994|Forrest Gump har premiär|Estonia förliser|Friends börjar sändas i USA
1997|Harry Potter ges ut för första gången|Prinsessan Diana dör|Robinson börjar i Sverige
2001|Wikipedia startar|Första Harry Potter-filmen har premiär|iPod släpps
2004|Facebook startas av en student|Tsunamin i Indiska oceanen|Sista avsnittet av Vänner
2006|Tre Kronor tar OS-guld i Turin|Twitter startar|Pluto slutar vara planet
2007|Första iPhonen släpps|Sista Harry Potter-boken ges ut|The Ark vinner Melodifestivalen
2009|Michael Jackson dör|Avatar har premiär|Minecraft visas för första gången
2010|Kronprinsessan Victoria gifter sig|Instagram startar|Askmolnet stoppar flyget
2012|Loreen vinner med Euphoria|Gangnam Style blir störst på nätet|Zlatans cykelspark mot England
2013|Frost har premiär|Prinsessan Madeleine gifter sig|GTA V släpps
2015|Måns Zelmerlöw vinner Eurovision|Prins Carl Philip gifter sig|Star Wars kommer tillbaka på bio
2016|Pokémon Go släpps|Britterna röstar för Brexit|Stranger Things börjar
2018|Greta Thunberg börjar skolstrejka|Sverige når kvartsfinal i fotbolls-VM|Avicii dör
2019|Game of Thrones tar slut|Notre-Dame brinner|Avengers: Endgame har premiär
2020|Pandemin stänger ner världen|Among Us blir jättestort|Tiger King ses av alla på Netflix
2021|Squid Game släpps|Ett fartyg fastnar i Suezkanalen|Eurovision vinns av Måneskin
2022|Drottning Elizabeth II dör|ChatGPT släpps|Argentina vinner fotbolls-VM
2023|Barbie och Oppenheimer går upp samma dag|Loreen vinner Eurovision igen|Finland går med i Nato
2024|Eurovision hålls i Malmö|Sverige går med i Nato|OS hålls i Paris`).map(s=>{const[y,...h]=s.split('|');return{y:+y,h}}).concat([{y:1977,h:['Första Star Wars-filmen har premiär','Elvis Presley dör','Saturday Night Fever har premiär']}]);
export const PHRASES6=l(`Någon har parkerat på min plats
Jag vill ha extra bea på pizzan
Kan vi ta en fika snart
Tomten bor i Rovaniemi
Det är min tur att välja film
Vem har tagit min laddare
Grattis på födelsedagen gamle vän
Jag hittar inte mina glasögon
Vi ses vid hissen klockan åtta
Potatisen är inte klar än
Det regnar alltid på min semester
Kom och hjälp mig bära soffan
Jag såg en älg i trädgården
Har du sett mina nycklar
Det här är världens bästa fest
Räkningen är på mig i kväll
Stäng dörren det drar
Kalle Anka börjar klockan tre
Mitt i maten ringde det på dörren
Jag är inte trött jag vilar ögonen`);
export const QUOTES6=l(`Houston, we have a problem.|Apollo 13
Wax on, wax off.|Karate Kid
Life moves pretty fast.|Fira med Ferris Bueller
You're gonna need a bigger boat.|Hajen
On Wednesdays we wear pink.|Mean Girls
I'll have what she's having.|När Harry mötte Sally
Here's looking at you, kid.|Casablanca
You talkin' to me?|Taxi Driver
Bend and snap!|Legally Blonde
What? Like it's hard?|Legally Blonde
As if!|Clueless
That'll do, pig.|Babe
Legend... wait for it... dary!|How I Met Your Mother
Yabba dabba doo!|Familjen Flinta
Live long and prosper.|Star Trek
Beam me up, Scotty.|Star Trek
The truth is out there.|Arkiv X
Clear eyes, full hearts, can't lose.|Friday Night Lights
Cool cool cool cool cool.|Brooklyn Nine-Nine
Say hello to my little friend!|Scarface
Winter is coming.|Game of Thrones
Hakuna matata.|Lejonkungen
Ogres are like onions.|Shrek
Just keep swimming.|Hitta Nemo
Wakanda forever!|Black Panther
Bond. James Bond.|James Bond
Why so serious?|The Dark Knight
I am Groot.|Guardians of the Galaxy
E.T. phone home.|E.T.
You can't handle the truth!|A Few Good Men
Show me the money!|Jerry Maguire`).map(p).map(([q,a])=>({q,a}));
const f=(c:string,s:string)=>s.split('|').map(t=>({c,t}));
export const FRASER6=[
...f('Ordspråk','Bränt barn skyr elden|Bättre en fågel i handen|Delad glädje är dubbel glädje|Många kockar gör sämre soppa|Som man ropar får man svar|Den som ler sist ler bäst|Ju fler desto bättre|En olycka kommer sällan ensam|Gammal kärlek rostar aldrig|Kärt barn har många namn'),
...f('Uttryck','Lägga alla ägg i samma korg|Dra sitt strå till stacken|Tappa sugen|Ha is i magen|Bryta isen|Tala om trollen|Få kalla fötter|Gå på pumpen|Sitta på nålar|Ha många järn i elden|Måla fan på väggen|Lägga benen på ryggen|Falla mellan stolarna|Kasta sten i glashus'),
...f('Film eller serie','Vem vet mest|Mästarnas mästare|Fångarna på fortet|Djävulen bär Prada|Den lilla sjöjungfrun|Det stora blå|Hem till gården|Allt för Sverige|Gladiatorerna|Sunes sommar'),
...f('Mat','Köttbullar med lingonsylt|Falukorv i ugn|Raggmunk med fläsk|Toast Skagen|Våfflor med sylt och grädde|Pasta Carbonara|Kebabtallrik med stark sås|Kladdkaka med grädde|Laxpudding|Tacos på fredag'),
...f('Svenskt vardagsliv','Leta parkering|Skala räkor på balkongen|Hämta på förskolan|Byta till vinterdäck|Ta ut soporna|Kolla vädret en gång till|Deklarera i sista stund|Klippa gräset på lördag|Grilla i regnet|Vänta på hantverkaren|Prata om vädret|Swisha för fikat'),
...f('Barndom på 00-talet','Lördagsgodis i påse|Ladda ner en ringsignal|Klä ut sig till Spindelmannen|Skriva dagbok med hänglås|Tejpa affischer på väggen|Spela Snake på mammas mobil|Köpa kola i kiosken|Titta på Idol med familjen|Mata sin Tamagotchi|Byta klistermärken'),
...f('Resa','Flygplats klockan fyra|Vykort till mormor|Hyra moped i Grekland|Bastu i fjällstugan|Bränna sig första dagen|Snorkla bland fiskar|Kö till Eiffeltornet|Nattåg till Kiruna|Glass i Rom|Tappa bort väskan|Färja till Gotland'),
...f('Fest','Fira till solen går upp|Limbo i vardagsrummet|Karaoke hela kvällen|Chips och dipp|Någon somnar i soffan|Hemlig present|Grannen ringer på|Dans på bordet|Pizza klockan tre')];
export const PR6=l(`🍩|Kanelbulle på kafé|38
🧃|En liter apelsinjuice|28
🍦|Mjukglass i strut|35
🥐|Croissant på bageri|32
🍎|Ett kilo äpplen|30
🥑|En avokado|15
🍓|En liter svenska jordgubbar|60
🐟|Ett kilo laxfilé|250
🥩|Ett kilo blandfärs|110
🧈|Lätta smörgåsmargarin 600 g|40
🍳|Teflonpanna av bra märke|500
🔪|Kockkniv av bra märke|900
🎲|Monopol, sällskapsspelet|350
🧩|Pussel med 1 000 bitar|180
🎮|Nytt stort konsolspel|800
🎧|Trådlösa hörlurar i mellanklass|1200
⌚|Smartklocka i mellanklass|3500
📱|Skärmbyte på mobil|2000
🪥|Eltandborste|700
🧴|Solkräm på apoteket|180
💊|Alvedon på apoteket|45
👓|Glasögon med styrka|2500
👖|Par Levi's-jeans|1200
🧥|Regnjacka av bra märke|1500
👟|Löparskor av bra märke|1700
🎿|Dagskort på liften i Åre|650
🏌️|Greenfee på vanlig golfbana|500
🎢|Entré till Liseberg med åkpass|600
🐾|Hundförsäkring per månad|400
🏋️|Timme med personlig tränare|800
🧽|Hemstädning i tre timmar med rutavdrag|700
🚲|Begagnad damcykel|1200
⛺|Tält för fyra|1800
🔥|Kolgrill, klotgrill från känt märke|2000
🛏️|Säng 160 cm i mellanklass|12000
🪑|Kontorsstol i mellanklass|2500
🧊|Kylskåp i mellanklass|8000
🧺|Tvättmaskin i mellanklass|7000
🎸|Akustisk nybörjargitarr|1500
🎹|Digitalpiano|7000`).map(s=>{const[e,n,v]=s.split('|');return{e,n,p:+v}});
export const KOD6=k(`Ask,Axel,Bad,Balk,Band,Bar,Bas,Blad,Block,Bomb,Brott,Bröd,Bärare,Cell,Chip,Dam,Damm,Deg,Drag,Dörr,Eld,Fack,Fall,Fan,Fil,Fjäril,Flygel,Form,Fält,Får,Galler,Gift,Grad,Gran,Grund,Hjälm,Häl,Hål,Kant,Karta,Kedja,Klocka,Knapp,Kort,Kran,Kurs,Lager,Lag,Led,Lod,Lås,Mask,Mus,Mål,Mönster,Nål,Nät,Orm,Panna,Pass,Pil,Plan,Plåster,Post,Ram,Ring,Rot,Rulle,Ruta,Sax,Skal,Skepp,Skiva,Skål,Slag,Slott,Spets,Stam,Stock,Stol,Strand,Ström,Stång,Såg,Tak,Tand,Tråd,Tunna,Tyg,Udde,Vakt,Vals,Vinge,Våg,Öga,Öra`);
export const SPECTRA6=l(`Lätt att förlåta|Omöjligt att förlåta
Något för barn|Något för pensionärer
Kort film|Lång film
Dålig present|Bra present
Trygg|Skrämmande
Onödig uppfinning|Livsviktig uppfinning
Sämsta godiset|Bästa godiset
Svår att stava|Lätt att stava
Luktar gott|Luktar illa
Dålig superkraft|Bra superkraft
Ful frisyr|Snygg frisyr
Okänd person|Världskänd person
Tråkigt husdjur|Roligt husdjur
Billig dejt|Dyr dejt
Omodernt|Trendigt
Mjuk mat|Knaprig mat
Tyst djur|Högljutt djur
Äkta|Falskt
Dåligt partyspel|Bra partyspel
Pinsamt|Imponerande
Något man gör ensam|Något man gör i grupp
Sommarkänsla|Vinterkänsla
Snabb mat|Långsam mat
Behöver bruksanvisning|Självklart
Går sönder lätt|Håller för evigt
Morgonmat|Kvällsmat
Dålig kändis som granne|Bra kändis som granne
Lätt att gömma|Svår att gömma
Dålig ursäkt|Bra ursäkt
Lugn låt|Dansant låt`).map(p);
export const VISK6=l(`En sengångare som kör taxi
Farfar vinner Eurovision
En kyckling flyr från grillen
Kungen fastnar i en rutschkana
En haj på semester i Mallorca
Två snögubbar bastar
En giraff i en hiss
En kaktus på dejt med en ballong
En tandläkare hos krokodilen
En ko som spelar trummor
En groda beställer flugsoppa
En robot dammsuger stranden
En mus rånar en ostbutik
Hunden kör, matte sitter bak
En vampyr hos solariet
Tre ankor stjäl en picknick
En astronaut tappar sin glass
En björn i sovsäck
Mormor vinner i armbrytning
En fisk som är rädd för vatten
En elefant gömmer sig bakom en blomma
En spindel stickar en tröja
En gubbe fiskar i badkaret
En detektiv letar efter sina glasögon
En ost springer maraton
En katt håller tal
En drake som inte kan spruta eld
En sjöjungfru på skateboard
Tomten fastnar i tullen
En pizza som flyr från bordet`);
export const TRE6=k(`Rihanna,Lady Gaga,Kim Kardashian,Oprah Winfrey,Barack Obama,Kung Charles,Drottning Silvia,Kronprinsessan Victoria,Gustav Vasa,Karl XII,Alfred Nobel,Carl von Linné,Robyn,Avicii,Lasse Berghagen,Loreen,Måns Zelmerlöw,Carola,Peter Forsberg,Sarah Sjöström,Charlotte Kalla,Roger Federer,Michael Jordan,Lewis Hamilton,Marilyn Monroe,Charlie Chaplin,Leonardo DiCaprio,Brad Pitt,Tom Hanks,Julia Roberts,Jennifer Aniston,Will Smith,Dwayne Johnson,Arnold Schwarzenegger,Darth Vader,Yoda,Hulken,Captain America,Joker,Catwoman,Peter Pan,Aladdin,Mulan,Ariel,Belle,Askungen,Snövit,Pinocchio,Olaf,Svampbob Fyrkant,Homer Simpson,Bart Simpson,Scooby-Doo,Bamse,Emil i Lönneberga,Ronja Rövardotter,Karlsson på taket,Alfons Åberg,Mumintrollet,Lilla My,Sherlock Holmes,James Bond,Dracula,Frankensteins monster,Robin Hood,Kung Arthur,Leonardo da Vinci,Vincent van Gogh,Shakespeare,Mozart,Columbus,Neil Armstrong,Tutankhamun,Sonic,Lara Croft,Luigi,Grinchen,Rudolf med röda mulen`);
export const ALIAS6=k(`Rulltrappa,Trafikljus,Brandvarnare,Tandtråd,Tepåse,Popcorn,Spagetti,Köttbulle,Smörgåstårta,Prinsesstårta,Julgran,Adventsljusstake,Påskägg,Semester,Flygbiljett,Resväska,Solkräm,Badboll,Simglasögon,Snorkel,Sovsäck,Lägereld,Kompass,Ryggsäck,Vandring,Skidlift,Pulka,Snögubbe,Termos,Vantar,Mössa,Halsduk,Regnjacka,Gummistövlar,Vattenpöl,Åska,Tornado,Vulkan,Jordbävning,Öken,Regnskog,Vattenfall,Glaciär,Fyr,Hamn,Kanot,Livbåt,Pirat,Skattkarta,Riddare,Slott,Drake,Trollkarl,Häxa,Spöke,Vampyr,Skelett,Pumpa,Maskerad,Födelsedag,Presentpapper,Bröllop,Brudklänning,Förlovningsring,Smekmånad,Svärmor,Tvillingar,Barnvagn,Napp,Dagis,Läxa,Betyg,Rektor,Skolavslutning,Studenten,Universitet,Jobbintervju,Lön,Chef,Fika,Kaffemaskin,Skrivare,Lösenord,Hackare,Batteri,Laddare,Hörlurar,Selfie,Filter,Följare,Podd,Influencer,Nyhetsuppläsare,Väderprognos,Reklam,Fjärrkontroll,Soffpotatis,Maraton,Gym,Hantlar,Yoga,Straffspark,Domare,Rött kort,Guldmedalj,Pokal,Världsrekord,Schack,Kortlek,Tärning,Pussel,Sudoku,Korsord,Bibliotek,Deckare,Dagbok,Frimärke,Brevlåda,Postkodlotteri,Bankrån,Fängelse,Detektiv,Fingeravtryck,Rättegång,Advokat,Domstol,Riksdag,Drottning,Prinsessa,Nationaldag,Flagga`);
export const LIAR6:Record<string,string[]>={Mat:k('Köttbulle,Popcorn,Spagetti,Ostmacka,Majskolv,Ägg,Morot,Kaka,Druvor,Citron,Päron,Hot dog'),Djur:k('Igelkott,Pingvin,Sköldpadda,Uggla,Orm,Kanin,Gris,Känguru,Krabba,Manet,Kamel,Val'),Yrken:k('Trollkarl,Målare,Pilot,Fotograf,Bonde,Kung,Sjökapten,Dirigent,Städare,Dykare,Gruvarbetare,Boxare'),Saker:k('Glödlampa,Nyckel,Klocka,Kaffekopp,Hammare,Paket,Ljus,Glasögon,Drake,Dammsugare,Fotboll,Trumma'),Platser:k('Fyr,Slott,Öken,Ö,Bro,Vulkan,Pyramid,Rymden,Kyrkogård,Bondgård,Skidbacke,Tågstation'),Fritid:k('Fiske,Segling,Skidor,Dans,Schack,Camping,Bowling,Golf,Dykning,Surfing,Trädgård,Trumspel'),Film:k('Titanic,Hajen,Frost,Spider-Man,Shrek,Harry Potter,Star Wars,Jurassic Park'),Väder:k('Solsken,Snöstorm,Dimma,Hagel,Vind,Molnigt,Tornado,Måne')};
export const PANN6:Record<string,string[]>={
 '🌟 Kändisar':k('Robyn,Rihanna,Kim Kardashian,Tom Cruise,Will Smith,Jennifer Aniston,Loreen,Carola,Peter Forsberg,Charlotte Kalla,Kung Charles,Lewis Hamilton,Billie Eilish,Harry Styles,Avicii,Jennifer Lopez,Shakira,Gordon Ramsay,David Beckham,Arnold Schwarzenegger'),
 '🎬 Film och serier':k('Grease,Avatar,Gladiator,Hajen,Terminator,Mean Girls,Legally Blonde,Prison Break,Lost,Dexter,Gossip Girl,The Crown,Bridgerton,Peaky Blinders,Narnia,Madagaskar,Ice Age,Aladdin,Mulan,Karate Kid'),
 '🐾 Djur':k('Myrslok,Surikat,Lama,Alpacka,Näbbdjur,Tvättbjörn,Iller,Bäver,Utter,Säl,Sjöstjärna,Svärdfisk,Pelikan,Tukan,Kolibri,Kakadua,Ödla,Salamander,Gräshoppa,Skalbagge'),
 '🍔 Mat och dryck':k('Lasagne,Falafel,Guacamole,Nachos,Risotto,Räkmacka,Kladdkaka,Prinsesstårta,Milkshake,Smoothie,Glögg,Julmust,Surströmming,Raggmunk,Fiskpinnar,Pyttipanna,Tiramisu,Cheesecake,Ketchup,Senap'),
 '👷 Yrken':k('Rörmokare,Elektriker,Veterinär,Barnmorska,Apotekare,Mäklare,Bibliotekarie,Vaktmästare,Lokförare,Kapten,Livräddare,Skådespelare,Regissör,Journalist,Översättare,Arkeolog,Florist,Skräddare,Urmakare,Trädgårdsmästare'),
 '📍 Svenska platser':k('Gröna Lund,Skansen,Kolmården,Ullared,Marstrand,Smögen,Öland,Fårö,Siljan,Åre,Kebnekaise,Abisko,Haparanda,Vimmerby,Gränna,Arlanda,Ölandsbron,Avicii Arena,Vasamuseet,Kiruna'),
 '📼 Uppväxten på 2000-talet':k('Limewire,Tamagotchi,Bratz,Beyblade,Yu-Gi-Oh,SingStar,Guitar Hero,Habbo Hotel,Club Penguin,Lunarstorm,MSN,Bilddagboken,Nokia 3310,iPod,Crocs,Hannah Montana,High School Musical,Wild Kids,Idol,Bolibompa'),
 '🏠 Saker hemma':k('Osthyvel,Brödrost,Durkslag,Vitlökspress,Vattenkokare,Strykbräda,Dörrmatta,Fjärrkontroll,Element,Persienn,Duschdraperi,Toaborste,Tvättkorg,Klädgalje,Skohorn,Tändstickor,Sladd,Ficklampa,Termometer,Kylskåpsmagnet'),
 '⚽ Sport och spel':k('Curling,Bågskytte,Stavhopp,Rodd,Polo,Rugby,Cricket,Biljard,Dart,Minigolf,Paddel,Squash,Triathlon,Backhoppning,Bob,Brottning,Fäktning,Monopol,Yatzy,Jenga'),
 '🎉 Fest och högtid':k('Kräftskiva,Midsommarstång,Luciatåg,Julklapp,Tomtebloss,Påskkärring,Valborgsbål,Studentflak,Möhippa,Svensexa,Barnkalas,Fiskdamm,Ballong,Partyhatt,Konfetti,Karaoke,Discokula,Snapsvisa,Champagne,Bröllopstårta')};
export const EMOJIT6:Record<string,string[]>={
 'Situation':l(`Tappa mobilen i toaletten
Brinna sig på solen
Vänta på pizzan
Springa efter bussen
Somna på jobbet
Fastna i hissen
Glömma en födelsedag
Laga mat som brinner
Åka på fel tåg
Få en katt i julklapp
Bli blöt av en bil
Bygga en möbel fel
Träffa svärföräldrarna
Vakna av en mygga
Köpa för små skor`),
 'Film eller serie':l(`Ice Age
Madagaskar
Djävulen bär Prada
Karate Kid
Prison Break
Lost
Scooby-Doo
Space Jam
Djungelboken
Aladdin
Törnrosa
Rödluvan
Narnia
The Last of Us
High School Musical`),
 'Uttryck':l(`Köpa grisen i säcken
Bryta isen
Få kalla fötter
Kasta sten i glashus
Hålla tummarna
Ha is i magen
Glida in på en räkmacka
Ha fjärilar i magen
Gråta krokodiltårar
Vara ute och cykla`),
 'Svenskt':l(`Kräftskiva
Fredagsmys
Tvättstugan
Köttbullar med mos
Första snön
Systembolaget på fredag
Husvagn på Öland
Julbord
Valborg
Ishockey-VM
Plocka svamp
Bastu och bad`)};
export const BROTT6=l(`ätit sista kexet och lagt tillbaka den tomma lådan
nynnat fel melodi en hel bilresa
sagt "vi ses snart" till någon och menat om ett år
lagt en blöt handduk i sängen
applåderat när planet landade, två gånger
parkerat en kundvagn på tvären
sparat en plats på stranden i åtta timmar med en handduk
öppnat chipspåsen upp och ner
svarat "tack detsamma" till servitören som sa smaklig måltid
gett en växt i present och krävt tillbaka den
druckit direkt ur mjölkpaketet
tagit rulltrappan och stått till vänster
spoilat en film från 1997
sagt att soppa är en dryck
låtsats prata i telefon för att slippa hälsa
använt någon annans laddare utan att fråga
bett om ketchup på en fin restaurang
haft julgranen kvar till påsk
kallat en padda för groda inför en expert
skrivit "ok" som svar på ett långt sms
gått på toa precis när notan kom
sjungit andra stämman när ingen bad om det
tagit den största biten och sagt "oj"`);
export const BEVIS6=l(`En halväten banan med initialer
Ett kvitto från klockan 03.14
En suddig bild på en armbåge
En strumpa med ost på
Ett röstmeddelande med bara andning
En servett med ett telefonnummer till tomten
En sten som ser skyldig ut
Ett par glasögon utan glas
En lista med ordet "förlåt" överstruket
En ballong som långsamt pyser
En gaffel böjd i ilska
Ett paket mjölk från 2009
En karta över soffan
Ett foto där den åtalade blinkar
En hatt som luktar vitlök
Ett recept på ursäkter`);
export const FORSVAR6=l(`Jag trodde det var tisdag
Min hund sa att det var okej
Jag gjorde det för vetenskapen
Alla andra gjorde det först
Jag var hungrig och det säger allt
Jag hade på mig någon annans skor
Det var mörkt och jag är rädd för paprika
Jag lydde bara horoskopet
Min tvilling är lika lång som jag
Jag övade inför en teater
Det var så vi gjorde i Norrland
Vinden tog tag i mig
Jag missförstod ordet "nej"
Jag har vittnen, men de är blyga
Jag trodde det var ett kalas
Jag skulle precis lägga tillbaka den`);
export const MISSIONS6=l(`Få någon att säga ordet "potatis"
Få någon att berätta om sin värsta frisyr
Säg "det påminner mig om en resa" tre gånger
Få två personer att byta plats
Få någon att beskriva sin perfekta macka
Få någon att gäspa
Säg "intressant" efter allt någon säger i två minuter
Få någon att visa en bild i sin mobil
Få någon att räkna till tio högt
Få någon att prata skånska
Låtsas leta efter något i en hel minut
Få någon att hålla något åt dig utan att fråga varför
Få någon att säga ett land i Afrika
Få någon att klappa händerna
Ställ en fråga om paragliding
Få någon att nynna en Disneylåt
Få någon att hälla upp vatten åt dig
Säg någons namn fem gånger på en minut
Få någon att imitera ett djur
Få någon att säga vad de åt till lunch
Få tre personer att skratta samtidigt
Byt samtalsämne till ost
Få någon att ta en selfie med dig
Få någon att berätta en hemlighet om sin skoltid`);
