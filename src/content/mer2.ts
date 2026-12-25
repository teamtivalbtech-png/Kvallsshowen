// Fler uppgifter, ord och påståenden till sällskapsspelen.
const l=(s:string)=>s.trim().split('\n').map(x=>x.trim()).filter(Boolean),k=(s:string)=>s.split(',').map(x=>x.trim()).filter(Boolean),p=(s:string)=>s.split('|');
export const WHO5=l(`Vem skulle glömma sitt eget bröllop?
Vem skulle råka anmäla sig till ett maratonlopp?
Vem skulle bli bäst vän med taxichauffören?
Vem skulle prata sig ur en parkeringsbot?
Vem skulle gå vilse på Ikea?
Vem skulle bli hedersgäst på en pensionärskryssning?
Vem skulle ta med egen kudde till en fest?
Vem har flest skärmbilder i mobilen?
Vem skulle svara på frågan innan den är ställd?
Vem skulle vinna en tävling i att sova?
Vem skulle adoptera tio katter?
Vem skulle köpa en båt utan att kunna segla?
Vem skulle börja prata med en främling på tåget?
Vem skulle klara sig bäst ensam i skogen?
Vem skulle klara sig sämst ensam i skogen?
Vem skulle bli bäst på att dansa bugg?
Vem har mest åsikter om hur man lastar diskmaskinen?
Vem skulle gråta till en reklamfilm?
Vem tar längst tid på sig att beställa mat?
Vem äter alltid från andras tallrikar?
Vem skulle starta allsång på bussen?
Vem skulle bli utslängd från ett bibliotek?
Vem läser instruktionerna innan de bygger?
Vem skulle få tävlingspanik i Fia med knuff?
Vem skulle vinna På spåret?
Vem hittar alltid bästa platsen i solen?
Vem har koll på allas födelsedagar?
Vem skulle bli kändis utomlands av misstag?
Vem skulle ringa kundtjänst bara för att prata?
Vem skulle bli bäst på att spana som detektiv?
Vem skulle överreagera mest på ett getingbesök?
Vem har alltid ett plåster eller en tablett i väskan?
Vem skulle fastna längst i en souvenirbutik?
Vem skriver sms med perfekt grammatik?
Vem skickar flest röstmeddelanden?
Vem skulle bli rektor på Hogwarts?
Vem skulle hamna i nyheterna för en god gärning?
Vem skulle ta jobb som jultomte?
Vem är mest morgontrött?
Vem skulle ha städat innan städhjälpen kommer?
Vem skulle gömma godis för sin egen familj?
Vem låtsas ha sett filmer den aldrig sett?
Vem skulle skratta vid helt fel tillfälle?
Vem packar mest för en enda natt?
Vem är bäst på att härma andra?
Vem skulle klara en hel dag utan att prata?
Vem skulle bli först att testa en ny maträtt?
Vem skulle flytta till landet och skaffa höns?
Vem skulle köpa ett hus på en auktion av misstag?
Vem skulle bli en bra spion?`);
export const LIKE5=l(`En pizza alla kan namnet på
Något man tar på sig när det regnar
En sak man hittar på en bondgård
Något som smälter
Ett djur på en bondgård
Något man gör på nyårsafton
En sak man blåser i
En sport på vinter-OS
Något i en första hjälpen-låda
En kändis som heter Anna
En frukt i en fruktsallad
Något man klagar på som svensk
En huvudstad i Europa
Något man gör före ett flyg
En svensk stad som börjar på U
Något som finns på ett hotellrum
En sak man pantar
En superhjälte
Något som är gult
Något som är runt
En sak man ropar på en fotbollsmatch
Ett verktyg alla har hemma
En anledning att ringa mamma
En glassmak
En sak som finns på ett kontor
Något man gör i en hiss
Ett ord som rimmar på hatt
Något man äter med händerna
En sak man lånar av grannen
Något man säger till en hund
En julsång alla kan
Något på julbordet
En grönsak barn inte gillar
Ett yrke med uniform
Något man gör på en strand
En sak som låter mycket
Ett bakverk
En sak man tappar ofta
En svensk författare
Ett instrument i ett rockband
Något man köper på apoteket
Något som är kallt
En drink med paraply i
En sak som har hjul
Något man gör på bussen
En bok alla läste i skolan
Ett ämne i skolan
Något man glömmer när man handlar
En blomma man ger bort
En sak man inte får ta med på flyget`);
export const SPY5=k(`Bageri,Glassbar,Blomsteraffär,Loppis,Auktion,Domstol,Brandstation,Fyr,Slott,Vikingaskepp,Zeppelinare,Cirkus,Teater,Tv-studio,Nyhetsredaktion,Skådespelarskola,Radiostation,Escape room,Paintballbana,Trampolinpark,Curlinghall,Ridskola,Hundkurs,Veterinär,Zoobutik,Bondgård,Växthus,Fabrik,Kolgruva,Oljeplattform,Station på Antarktis,Djungelexpedition,Safari,Skidlift,Husvagn,Tågkupé,Turistbuss,Taxi,Hiss som fastnat,Föräldramöte,Barnkalas,Skolfoto,Studentbal,Nyårsfest,Halloweenfest,Julmarknad,Luciatåg,Dop,Klassåterträff,Jobbintervju,Bankvalv,Museum på natten,Spökhus,Slalombacke,Badhus,Äventyrsbad,Tivoli,Surfskola,Vingård,Bryggeri`);
export const MIME5=k(`öppna en envis syltburk,trä en tråd i en nål,gå på hal is,bära en för tung soffa,cykla i motvind,klappa en igelkott,äta en smält glass,hålla ett paraply i storm,smyga förbi en sovande bebis,köra traktor,bli kittlad,spela harpa,väva,måla ett tak,limma fast fingrarna,laga en punktering,vänta på bussen,fastna i en dörr,gå i en för trång korridor,bada badkar,raka skägget,klippa sitt eget hår,måla naglarna,ta på linser,poppa popcorn,flippa en pannkaka,skala lök,äta med pinnar,skära en alldeles för hård limpa,göra en pizza,mata duvor,klia sig på ryggen,leta efter glasögonen som sitter på näsan,sova på ett flygplan,bära in alla matkassar på en gång,trycka på en knapp som inte fungerar,betala med kort som nekas,fånga en fisk med händerna,klättra i ett rep,göra en volt,kasta diskus,spela curling,åka skridskor för första gången,paddla kanot,ro en båt,åka berg-och-dalbana,köra radiobil,vinna en pokal,få en medalj,sjunga nationalsången,vara vaktmästare,vara trafikpolis,vara kirurg,vara servitör med tung bricka,vara astronaut,vara staty,vara domare i fotboll,vara trollkarl,vara pingvin,vara kamel,vara brandslang,vara tvättmaskin,vara popcorn,vara vindruta med torkare,tända en lägereld,sätta upp ett tält,bli biten av myggor,öppna en julklapp,klä granen,åka spark`);
export const SELFIE5=l(`Din min när bussen kör precis innan du hinner fram
Se ut som en stolt fiskare med en alldeles för liten fisk
Din min när någon säger spoilern
Se ut som en detektiv som just löst fallet
Din blick när mamma hittar skärmtiden
Se ut som en operasångare på högsta tonen
Din min när kortet nekas
Se ut som en hund som hör ordet promenad
Din min när du fått tillbaka nycklarna
Se ut som en sur domare i en baktävling
Din bästa min för ett frimärke
Se ut som en katt som vältat ett glas
Din min när grannen borrar klockan sju
Se ut som någon på omslaget till en deckare
Din min när du inser att mikrofonen var på
Se ut som en vampyr på semester
Din min när alla sjunger för dig på födelsedagen
Se ut som en staty på ett museum
Din min när du biter i en citron
Se ut som en väderpresentatör i storm
Din min när du får en ful tröja i julklapp
Se ut som en superhjälte med höjdskräck
Din min när du hittar en chipspåse du glömt
Se ut som en brevbärare som jagas av en gås
Din min när Bluetooth kopplas till fel högtalare
Se ut som en kock som precis smakat sin egen soppa
Din min när någon kommer in utan att knacka
Se ut som en överraskad emoji
Din min när du vinner sten, sax, påse
Se ut som en lärare som väntar på tystnad`);
export const WORDS5=k(`trädgårdstomte,badanka,popcorn,pizzakartong,sandslott,luftballong,tågstation,rymdraket,vulkan,skattkista,karta,kompass,lägereld,marshmallow,sovande katt,hundvalp,papegoja,flamingo,sköldpadda,kameleont,sengångare,elefant,lejon,kamel,struts,fladdermus,snigel,nyckelpiga,trollslända,valross,isbjörn,iglo,skidbacke,pulka,skridsko,snöflinga,istapp,vantar,halsduk,gummistövlar,regnbåge,blixt,tornado,parasoll,surfbräda,dykare,sjöstjärna,ankare,flaskpost,palm,kokosnöt,ananas,vattenmelon,banan,jordgubbe,majskolv,svamp,morot,pumpa,ostmacka,spaghetti,glasstrut,födelsedagstårta,muffin,tekanna,stekpanna,gaffel,tändsticka,ljusstake,discokula,mikrofon,trumset,saxofon,dragspel,piano,förstoringsglas,mikroskop,sax,häftapparat,gem,väckarklocka,armbandsur,ficklampa,batteri,glödlampa,stege,hammare,borrmaskin,skottkärra,vattenkanna,fågelskrämma,väderkvarn,traktor,ko,gris,tupp,får,brunn,slott,vindbrygga,krona,svärd,pilbåge,tron,kanon,sjörövarflagga,trappa,skorsten,dörrmatta,nyckelhål,hängmatta,gungstol,bokhylla,garderob,spegel,badkar,duschslang,hårborste,tandkräm,läppstift,parfym,ryggsäck,resväska,pass,vägskylt,trafikljus,rondell,bro,tunnel,husvagn,skateboardramp,basketkorg,målvakt,visselpipa,medalj,pokal,schackpjäs,tärning,pussel,spelkort,docka,nalle,jojo,drakflygare,trädrot,kastanj,kotte,löv,bikupa,spindel,larv,fjäril`);
export const MISSIONS5=l(`Få någon att berätta om sin första mobil
Säg ordet "pannkaka" utan att någon reagerar
Få någon att nynna på en låt
Fråga någon om det är fullmåne i kväll
Få någon att visa hur man dansar bugg
Låtsas glömma vad du skulle säga två gånger
Få någon att säga ordet "sommar"
Byt plats i rummet tre gånger utan förklaring
Säg "det påminner mig om en resa" och berätta inget mer
Få någon att gissa hur många steg den gått i dag
Få någon att säga emot dig om något oviktigt
Ställ samma fråga till två olika personer
Klappa händerna en gång när ingen väntar sig det
Få någon att beskriva sin drömpizza
Säg "intressant" fem gånger under spelet
Få någon att visa en bild i mobilen
Använd ett ordspråk vid helt fel tillfälle
Få någon att räkna till tre högt
Prata om en påhittad kusin
Få någon att säga ordet "ost"
Beröm någons strumpor
Få någon att titta upp i taket
Säg att du hör ett konstigt ljud
Få två personer att skåla med varandra
Avsluta tre meningar med "som man brukar säga"`);
export const BOXES5:[string,number][]=[['Signerad gitarr från ett rockband',1900],['Påse med gamla knappar',30],['Kanadensisk kanot',850],['Tavla av grannens femåring',5],['Komplett samling Kalle Anka-pocket',700],['Trasig dammsugare',-50],['Jukebox från 1950-talet',2300],['Kylskåp fullt med tacosås',120],['Obetald restaurangnota',-600],['Schackspel i marmor',900],['Vandringspokal från korpen',80],['Helikoptertur för två',1600],['En enda skridsko',5],['Bröllopsklänning från 1920-talet',1200],['Lavalampa',150],['Vattenskada på vinden',-900],['Veteranmoped i originalskick',1400],['Hemlig släktring med rubin',2600],['Uppstoppad bäver',250],['Fortkörningsböter',-500]];
export const RATHER5=l(`Alltid behöva sjunga i stället för att prata|Alltid behöva dansa i stället för att gå
Ha händer som fötter|Ha fötter som händer
Bara få äta med pinnar|Bara få äta med händerna
Kunna andas under vatten|Kunna springa lika fort som en bil
Få sin barndomsfrisyr tillbaka|Få sina barndomskläder tillbaka
Bo i ett trädhus|Bo på en husbåt
Alltid ha en låt på hjärnan|Alltid ha en nysning på gång
Vara med i Robinson|Vara med i Let's Dance
Bara få åka spark på vintern|Bara få cykla året om
Kunna spola tillbaka livet tio sekunder|Kunna pausa livet i tio minuter
Äta frukost till middag för alltid|Äta middag till frukost för alltid
Få svar på en fråga om framtiden|Få ändra en sak i det förflutna
Ha en elefant liten som en katt|Ha en katt stor som en elefant
Tappa bort mobilen en gång i veckan|Tappa bort nycklarna varje dag
Alltid få sista pizzabiten|Alltid slippa betala notan
Vara bäst på att laga mat|Vara bäst på att dansa
Bo i en stad utan träd|Bo i en skog utan grannar
Få sin favoritserie omgjord|Aldrig få se slutet på den
Bara ha svarta kläder|Bara ha neonfärgade kläder
Träffa sig själv som barn|Träffa sig själv som gammal
Äta surströmming varje fredag|Aldrig mer äta fredagsmys
Ha en personlig tränare|Ha en personlig sömncoach
Alltid stå i den långsammaste kön|Alltid få rött ljus
Kunna prata med spöken|Kunna prata med växter
Åka till rymden i en vecka|Åka till havets botten i en dag
Få gratis flygresor för alltid|Få gratis mat för alltid
Bli barn i en dag|Bli pensionär i en dag
Aldrig mer frysa|Aldrig mer svettas
Vara osminkad på alla bilder|Blunda på alla bilder
Ha gäster som aldrig går hem|Ha gäster som aldrig kommer
Skriva allt för hand i ett år|Prata in allt i ett år
Ha jul i juli|Ha midsommar i december
Bara titta på dokumentärer|Bara titta på tecknat
Spela i ett känt band|Spela i en känd film
Hitta en skatt på havets botten|Hitta en ny planet
Bada i en iskall sjö|Bada i en alldeles för varm bastu
Ha papegoja som avslöjar dina hemligheter|Ha hund som aldrig slutar skälla
Alltid ha på sig cykelhjälm|Alltid ha på sig simfötter
Få ett rum fullt av glass|Få ett rum fullt av böcker
Kunna spela alla instrument|Kunna alla danser
Ha världens minsta mobil|Ha världens tyngsta mobil
Vakna i en annan stad varje dag|Aldrig lämna din stad
Alltid prata på rim|Alltid prata i tredje person
Laga mat åt hundra personer|Diska efter hundra personer
Få applåder varje gång du kommer in|Få en röd matta varje morgon
Aldrig mer stå i kö|Aldrig mer sitta i möte
Bo i sin favoritfilm|Bo i sitt favoritspel
Ha ett skrattanfall på en begravning|Somna på ditt eget bröllop
Vara bäst på minigolf i Sverige|Vara femtionde bäst i världen på tennis
Ha en robot som lagar mat|Ha en robot som städar`).map(p);
const F=(q:string,b:string,d:string)=>({q,board:b.split('|').map(x=>{const i=x.lastIndexOf(' ');return{t:x.slice(0,i),p:+x.slice(i+1)}}),dec:d.split('|')});
export const FEUD5=[
F('Vad gör man för att hålla sig vaken?','Dricker kaffe 38|Går ut i luften 19|Sköljer ansiktet 15|Spelar hög musik 12|Äter något 9|Pratar med någon 7','Målar om|Räknar får'),
F('Vad finns i en svensk sommarstuga?','Brädspel 27|Myggor 22|Utedass 18|Gammal soffa 14|Vedspis 11|Flaggstång 8','Rulltrappa|Tunnelbana'),
F('Vad är jobbigast med vintern?','Mörkret 37|Kylan 24|Halkan 16|Skotta snö 11|Alla kläder 7|Förkylningar 5','Glassen|Semlorna'),
F('Vad gör man på en lång bilresa?','Lyssnar på musik 32|Äter godis 21|Sover 17|Leker gissningslekar 13|Bråkar om vägen 10|Stannar för att kissa 7','Tvättar bilen|Sorterar post'),
F('Vad säger föräldrar alltid?','Ta på dig en jacka 28|Har du ätit? 23|Städa ditt rum 19|Kör försiktigt 14|Lägg undan mobilen 10|Vi får se 6','Gå inte i skolan|Ät mer godis'),
F('Vad dricker man på julen?','Julmust 40|Glögg 27|Öl 13|Snaps 9|Kaffe 7|Mumma 4','Smoothie|Kokosvatten'),
F('Vad tar man med till en inflyttningsfest?','Vin 30|Blomma 25|Bröd och salt 18|Choklad 12|Ljus 9|Handduk 6','Katt|Släpvagn'),
F('Varför ringer grannen på dörren?','För hög musik 34|Vill låna något 22|Har tagit emot paket 17|Vattenläcka 12|Säljer lotter 9|Har låst sig ute 6','Vill byta mobil|Behöver ett skägg'),
F('Vad gör man på en flygplats?','Väntar 31|Handlar parfym 20|Äter för dyr mat 18|Dricker en öl 14|Kollar tavlan 10|Laddar mobilen 7','Badar|Klipper sig'),
F('Vad är det första man gör på ett hotellrum?','Testar sängen 33|Tittar på utsikten 21|Kollar badrummet 18|Letar wifi 12|Tar en bild 9|Öppnar minibaren 7','Putsar fönstret|Flyttar möblerna'),
F('Vad har man på en hamburgare?','Ost 30|Dressing 22|Lök 17|Sallad 13|Tomat 10|Bacon 8','Sylt|Makaroner'),
F('Vad är barn rädda för?','Mörkret 32|Spöken 23|Spindlar 17|Åska 12|Tandläkaren 9|Clowner 7','Glass|Kuddar'),
F('Vad gör man när strömmen går?','Tänder ljus 36|Letar ficklampa 24|Kollar proppskåpet 17|Tittar om grannen har ljus 11|Går och lägger sig 7|Spelar kort 5','Bakar bröd|Dammsuger'),
F('Vad säger man till någon som fyller år?','Grattis 45|Hurra 18|Hur känns det? 13|Ha en fin dag 11|Vad önskar du dig? 8|Du ser inte en dag äldre ut 5','Beklagar|Stick härifrån'),
F('Vad finns på varje barnkalas?','Tårta 29|Ballonger 24|Fiskdamm 19|Presenter 14|Saft 9|Någon som gråter 5','Bokslut|Rökmaskin'),
F('Vad sparar folk till?','Resa 31|Bostad 28|Pension 14|Bil 12|Barnen 9|Ny mobil 6','Gem|Tepåsar'),
F('Vad köper man på en loppis?','Porslin 27|Böcker 21|Lampa 17|Leksaker 14|Kläder 12|Tavlor 9','Färsk fisk|Flygbiljett'),
F('Vad gör man på ett gym utom att träna?','Tar selfie 30|Kollar mobilen 24|Pratar 17|Bastar 13|Letar efter vikter 9|Går hem igen 7','Lagar mat|Deklarerar'),
F('Vad gör man när man är kär?','Ler hela tiden 27|Skriver sms jämt 24|Pratar bara om personen 19|Slutar äta 12|Köper blommor 10|Lyssnar på kärlekslåtar 8','Byter däck|Klipper häcken'),
F('Vad är bäst med att vara barn?','Slippa jobba 32|Sommarlovet 24|Leka 18|Inga räkningar 13|Någon annan lagar mat 8|Lördagsgodis 5','Läxor|Lägga sig tidigt'),
F('Vad händer alltid på en firmafest?','Någon dansar för mycket 26|Chefen håller tal 23|Någon säger för mycket 19|Maten tar slut 13|Karaoke 11|Någon somnar 8','Alla jobbar över|Brandövning'),
F('Vad lägger man i en matsäck?','Smörgås 34|Frukt 20|Kaffe 16|Kaka 13|Korv 10|Kexchoklad 7','Fryspizza|Soppa på tallrik')];
export const TRUE5=l(`Ett tyskt fotbollslag har en levande get som maskot|FC Köln. Geten heter alltid Hennes.
En finsk stad har haft VM i att bära sin fru|Sonkajärvi, varje sommar sedan 1990-talet.
Det går att ringa med mobil från Mount Everest|Ett 3G-nät byggdes vid berget 2010.
Singapore har förbjudit försäljning av tuggummi|Lagen kom 1992. Medicinskt tuggummi är tillåtet.
En spansk by kastar hundra ton tomater på varandra|La Tomatina i Buñol, i augusti.
Norges kungliga garde har en pingvin med hög rang|Sir Nils Olav bor på zoo i Edinburgh.
En brittisk omröstning ville döpa ett fartyg till Boaty McBoatface|2016. En liten ubåt fick namnet i stället.
En man sålde sitt liv på nätauktion|Ian Usher i Australien, 2008.
Schweiz har plats i skyddsrum för hela befolkningen|Regeln om skyddsrum kom på 1960-talet.
Ett japanskt tåg har en egen katt som stationschef|Katten Tama på Kishi station fick jobbet 2007.
En italiensk by säljer hus för en euro|Köparen måste lova att renovera.
En storm spred tusentals badankor över världshaven|Container tappades i Stilla havet 1992.
Kanada och Danmark bråkade om en ö med hjälp av sprit|Hans ö. De delade på ön 2022.
Island ändrade ett vägbygge för att inte störa alver|Vägen till Álftanes, på 2010-talet.
En norsk ort tar inte emot nya kistor på kyrkogården|Longyearbyen. Permafrosten är orsaken.
Storbritanniens regering har en katt med egen titel|Larry är musjägare på Downing Street.
En finländare fick över en miljon kronor i fortkörningsböter|2023 på Åland. Böterna följer inkomsten.
En italiensk stad spelar schack med levande människor|Marostica, vartannat år på torget.
Australien har ett över 5 000 kilometer långt stängsel mot vildhundar|Dingostängslet är världens längsta.`).map(p).map(([t,n])=>({t,n}));
export const FAKE5=l(`Kommun i Värmland inför högerregel för gående i centrum
Svensk skola byter ut läxor mot tupplurar
Linköping får Sveriges första hiss som bara går nedåt
Forskare i Umeå: snögubbar smälter snabbare på måndagar
Borås bygger spa för pensionerade brevduvor
Hotell i Åre erbjuder gästerna en egen snöstorm
Bibliotek i Örebro inför böter för den som viskar för högt
Norsk ö säljer frisk luft på burk till Stockholm
Eskilstuna utser rondell till årets medborgare
Dansk uppfinnare lanserar cykel som bara kan svänga vänster
Karlstad ställer in solen i två dagar efter klagomål
Simhall i Gävle inför fartgräns i bubbelpoolen
Kalmar slott hyr ut spöken till barnkalas
Finskt bageri bakar världens tystaste knäckebröd
Trafikverket testar vägar som luktar kanelbulle
Skövde får eget väder i ny app
Ny utbildning: bli diplomerad kölappsvakt
Lund bygger bro för igelkottar med egen belysning
Fjällby i Jämtland byter ut kyrkklockan mot en ko
Museum i Växjö ställer ut hundra års hittade strumpor
Turist krävde pengarna tillbaka för att midnattssolen var för ljus
Pizzeria i Sundsvall förbjuder gaffel på tisdagar
Göteborgare vill att alla spårvagnar ska ha ordvits på sidan
Svensk stad röstar om att måla alla hus randiga
Ny regel: elsparkcyklar måste plinga artigt
Isländsk får kör egen podcast
Bankkund fick en gris i ränta
Halmstad inför siffror på alla sandkorn på stranden
Flygplats i Skåne inför särskild kö för folk med dålig humor
Brevbärare i Falun delar ut post på styltor`);
export const LINES5=l(`Det brinner i brödrosten.
Vem har flyttat på min stol?
Jag har köpt en get.
Hissen går bara till tredje våningen.
Tåget är inställt.
Kan jag få salta gurkor till det?
Det sitter en fågel på din hatt.
Vi behöver mer tejp.
Jag trodde att det var i morgon.
Du har fått ett paket.
Någon har ätit upp hela tårtan.
Glöm inte att vattna blommorna.
Jag hör musik från källaren.
Batteriet är nästan slut.
Det där är inte min hund.
Nu är soppan klar.
Kan du hålla min glass?
Jag har bara två frågor.
Lampan blinkar igen.
Det är någon vid dörren.
Vi har kört fel.
Den där tröjan är min.
Grannen har börjat spela trumma.
Jag hittade en nyckel.
Får jag sitta här?
Det snöar inomhus.
Ingen rör sig förrän jag hittat min lins.
Vem vill ha sista bullen?
Klockan är redan tolv.
Jag ångrar ingenting.`);
export const MOODS5=['Gammal sjökapten','Stolt mormor','Göteborgare på glatt humör','Domare i en rättegång','Naturfilmsberättare','Nyvaken','Mystisk spåkvinna','Yogalärare','Auktionsförrättare','Någon som fryser','Hockeytränare i paus','Sagoberättare'];
export const ONE5=l(`En man bygger en ark, och djuren kommer två och två.|Noah
En barnflicka kommer flygande med paraply.|Mary Poppins
En pojke av trä får längre näsa när han ljuger.|Pinocchio
En föräldralös flicka tappar skon på en bal.|Askungen
En tjej förälskar sig i en vampyr som glittrar i solen.|Twilight
En björn från Peru flyttar in hos en familj i London.|Paddington
En gammal man fäster ballonger på huset och flyger iväg.|Upp
En panda som älskar mat ska bli stor krigare.|Kung Fu Panda
En robot blir kvar ensam på jorden för att städa.|Wall-E
Känslorna i en flickas huvud bråkar om vem som styr.|Insidan ut
En pojke hamnar i de dödas rike och vill bara spela gitarr.|Coco
Fyra kompisar jagar spöken i New York med dammsugare på ryggen.|Ghostbusters
En arkeolog med piska och hatt hatar ormar.|Indiana Jones
En väldigt stor apa klättrar upp på en skyskrapa.|King Kong
En servitris och en musiker blir kära i Los Angeles och dansar bland stjärnor.|La La Land
En grupp tjuvar stjäl hemligheter ur folks drömmar.|Inception
En pappa åker genom ett maskhål för att rädda mänskligheten.|Interstellar
En nunna som sjunger blir barnflicka hos en sträng kapten.|Sound of Music
En kvinna låtsas vara prinsessa av Genovien, och så är hon det på riktigt.|En prinsessas dagbok
En åldring klättrar ut genom fönstret på sin födelsedag.|Hundraåringen
En pojke får en guldbiljett till en märklig fabrik.|Kalle och chokladfabriken
En lärare i rockmusik fuskar sig in på en fin skola.|School of Rock
En dirigent kommer hem till Norrland och tar över kyrkokören.|Så som i himmelen
En journalist och en hackare letar efter en kvinna som försvann för länge sedan.|Män som hatar kvinnor
En rik grupp på lyxkryssning blir sjösjuk och strandar.|Triangle of Sadness
En tjej på internatskola löser mord och har en avhuggen hand som vän.|Wednesday
En prins på internatskola blir kär i en kille från orten.|Young Royals
En professor och hans gäng i röda overaller rånar myntverket.|La casa de papel
En svamp steker hamburgare på havets botten.|Svampbob Fyrkant
En kvinna i gul dräkt hämnas på alla på sin lista, en efter en.|Kill Bill
En änkling bråkar med alla i området som parkerar fel.|En man som heter Ove
En gul pojke är tio år gammal i över trettio år.|Simpsons
En ung amerikan flyttar till Paris och bär för höga klackar.|Emily in Paris`).map(p).map(([q,a])=>({q,a}));
export const ENDS5=l(`Toy Story 3|Andy ger sina leksaker till Bonnie|Leksakerna slängs|Woody blir kvar hos Andy för alltid|Buzz flyger till rymden
Up|Huset hamnar vid Paradisfallen|Huset landar i havet|Carl säljer huset|Huset exploderar
Hitta Nemo|Nemo hittas och de andra rymmer ut i hamnen i påsar|Nemo stannar i akvariet|Doris blir kvar hos tandläkaren|Marvin ger upp
E.T.|E.T. åker hem till sin planet|E.T. flyttar in hos Elliott|E.T. blir fången|E.T. blir polis
King Kong|Kong faller från Empire State Building|Kong åker hem till ön|Kong blir cirkusdjur|Kong gifter sig
The Truman Show|Truman går ut genom dörren i himlen|Truman stannar i sin stad|Allt var en dröm|Truman blir regissör
Mamma Mia!|Donna och Sam gifter sig i stället|Sophie gifter sig med Sky direkt|Ingen kommer till bröllopet|Donna säljer hotellet och flyr
Grease|Bilen lyfter och flyger iväg|Danny flyttar till Australien|Sandy blir ihop med Kenickie|Skolan brinner ner
Dirty Dancing|De gör lyftet i sista dansen|Baby ramlar av scenen|Johnny kommer aldrig tillbaka|Baby blir danslärare i Paris
La La Land|Mia är gift med en annan och ler mot Sebastian|De gifter sig|Mia blir jazzpianist|Sebastian flyttar till Paris
Parasit|Pappan gömmer sig i källaren under huset|Familjen köper huset direkt|Alla blir vänner|Pappan flyr utomlands
The Shining|Jack fryser ihjäl i labyrinten|Jack kommer undan|Hotellet exploderar|Familjen stannar kvar
Barbie|Barbie blir människa och går till gynekologen|Barbie gifter sig med Ken|Barbie blir president|Barbieland försvinner
Så som i himmelen|Daniel dör medan kören sjunger|Daniel blir präst|Kören splittras|Daniel åker tillbaka till sin karriär
En man som heter Ove|Ove dör av sitt hjärta en vinter|Ove flyttar till Spanien|Ove gifter om sig|Ove blir polis
Snövit|Prinsen kysser henne och hon vaknar|Dvärgarna väcker henne med sång|Hon gifter sig med jägaren|Hon stannar hos dvärgarna
Pinocchio|Han blir en riktig pojke|Han blir kvar som docka|Valen äter upp honom|Han blir snickare
Trollkarlen från Oz|Dorothy klackar ihop skorna och kommer hem|Dorothy stannar i Oz|Dorothy blir häxa|Trollkarlen följer med hem`).map(p).map(([t,a,...w])=>({t,a,w}));
export const EMOJI5=l(`👩‍🍳🐀🇫🇷|Råttatouille|Shrek|Aristocats|Paddington
🧹🐈‍⬛👧|Kikis expressbud|Häxan Surtant|Sabrina|Matilda
🏚️👻👨‍👩‍👧|Beetlejuice|Casper|Poltergeist|Ghostbusters
🧔🏝️🏐|Cast Away|Lost|Robinson|Blå lagunen
🐋👦🌊|Free Willy|Moby Dick|Hitta Doris|Hajen
🤖🌱🚀|Wall-E|Interstellar|Terminator|Star Wars
😀😢😡🧠|Insidan ut|Trolls|Emoji-filmen|Minioner
💀🎸🌮|Coco|Hercules|Encanto|Vaiana
🍌👓💛|Minioner|Svampbob Fyrkant|Simpsons|Trolls
🐼🥋🍜|Kung Fu Panda|Mulan|Karate Kid|Bamse
🦇🚗🌃|Batman|Superman|Spider-Man|Dracula
🐜🧑🔬|Ant-Man|Spider-Man|Hulken|Bee Movie
🐆👑🌍|Black Panther|Lejonkungen|Tarzan|Djungelboken
👨‍🦳🚗💥🏎️|Fast & Furious|Transformers|Taxi|Bilar
🕵️‍♂️🍸🔫|James Bond|Sherlock Holmes|Mission: Impossible|Johnny English
🔍🎻🧥|Sherlock Holmes|James Bond|Beck|Tintin
🐕🚀📰|Tintin|Scooby-Doo|101 dalmatiner|Asterix
🐶🐶⚫⚪|101 dalmatiner|Lassie|Beethoven|Lady och Lufsen
🍝🐕❤️|Lady och Lufsen|101 dalmatiner|Råttatouille|Aristocats
👨‍🌾💍❤️|Bonde söker fru|Farmen|Gift vid första ögonkastet|Lyxfällan
🏝️🔥🗳️|Robinson|Love Island|Farmen|Lost
💃🕺⭐|Let's Dance|Idol|Talang|Melodifestivalen
🎤🎭🤫|Masked Singer|Idol|Så mycket bättre|Körslaget
🚂❓🧳|På spåret|Beck|Vem vet mest|Jakten på en mördare
👧🖤✋|Wednesday|Stranger Things|Matilda|Coraline
🩸🐺🌕|Teen Wolf|Twilight|Dracula|Underworld
💉👨‍⚕️🧠|Grey's Anatomy|House|Scrubs|Cityakuten
👨‍🏫⚗️💰|Breaking Bad|Ozark|Narcos|The Wire
🏠💵🎭🟥|La casa de papel|Squid Game|Ozark|Ocean's Eleven
🗼👒🥐|Emily in Paris|Amélie|Råttatouille|Midnatt i Paris
🧑‍🚀🥔🔴|The Martian|Interstellar|Gravity|Apollo 13
🎩🐇☕|Alice i Underlandet|Trollkarlen från Oz|Peter Pan|Mary Poppins
☂️👩🎶🏠|Mary Poppins|Sound of Music|Matilda|Nanny McPhee
🧚⏰🐊|Peter Pan|Pinocchio|Trollkarlen från Oz|Hook
🪵👃👦|Pinocchio|Emil i Lönneberga|Peter Pan|Toy Story
🐻🎒🇬🇧|Paddington|Nalle Puh|Bamse|Björnbröder
🦌🔴❄️|Rudolf med röda mulen|Bambi|Frost|Polarexpressen
🥕🐰🕵️|Zootropolis|Pelle Kanin|Bambi|Snurre Sprätt
🧜‍♀️🦀🎶|Den lilla sjöjungfrun|Vaiana|Hitta Nemo|Splash
🌹👹📚|Skönheten och odjuret|Shrek|Askungen|Törnrosa`).map(p).map(([emoji,a,...w])=>({emoji,a,w}));
export const ERAS5=l(`1989|Berlinmuren faller|Game Boy släpps|Globen i Stockholm invigs
1990|Tyskland blir ett land igen|Nelson Mandela släpps ur fängelset|Ensam hemma har premiär
1991|Sovjetunionen upplöses|Nirvana släpper Nevermind|Carola vinner Eurovision
1992|Sommar-OS hålls i Barcelona|Fotbolls-EM spelas i Sverige|Danmark vinner fotbolls-EM
1993|Jurassic Park har premiär|Ace of Base slår igenom i USA|Whitney Houston toppar listorna i hela världen
1994|Sverige tar brons i fotbolls-VM|Lejonkungen har premiär|Estonia förliser
2025|Kiruna kyrka flyttas|KPop Demon Hunters blir en jättehit|Eurovision hålls i Basel`).map(p).map(([y,...h])=>({y:+y,h}));
export const QUOTES5=l(`I'm the king of the world!|Titanic
Hasta la vista, baby.|Terminator 2
I see dead people.|Sjätte sinnet
There's no place like home.|Trollkarlen från Oz
Elementary, my dear Watson.|Sherlock Holmes
To infinity and beyond!|Toy Story
You're gonna need a bigger boat.|Hajen
Phone home.|E.T.
Roads? Where we're going, we don't need roads.|Tillbaka till framtiden
Yippee-ki-yay!|Die Hard
Life finds a way.|Jurassic Park
Why so serious?|The Dark Knight
My precious.|Sagan om ringen
I volunteer as tribute!|Hunger Games
Here's Johnny!|The Shining
You can't handle the truth!|A Few Good Men
What are you doing in my swamp?|Shrek
Say hello to my little friend!|Scarface
Yo, Adrian!|Rocky
Bond. James Bond.|James Bond
I am Groot.|Guardians of the Galaxy
Legen... wait for it... dary!|How I Met Your Mother`).map(p).map(([q,a])=>({q,a}));
export const PHRASES5=l(`Grannen har köpt en trumpet
Jag vill ha en bulle till
Vem tog mitt paraply
Nu åker vi till Gotland
Det finns en fluga i soppan
Kan du sänka musiken lite
Jag har tappat min vante
Morfar kör moped i pyjamas
Det regnar på min tårta
Vi glömde köpa mjölk
Ingen vet var bilen står
Kaffet är alldeles för varmt
Min hund kan nästan prata
Tomten kom en dag för sent
Var är mina glasögon
Jag har simmat till Danmark
Ge mig all choklad
Det spökar i tvättstugan
Månen ser ut som en ost
Vi ses vid korvkiosken
Jag tog fel väska på tåget
Någon har ätit upp min matlåda
Köp en get och bli glad
Mössan är för liten
Nu är det dags att sova`);
export const KOD5=k(`Ankare,Ballong,Bagare,Balkong,Bandage,Bastu,Batteri,Bi,Bild,Blomma,Blod,Brunn,Brygga,Bälte,Choklad,Cirkel,Diamant,Dimma,Domare,Dusch,Duva,Dvärg,Dykare,Ek,Ekorre,Finger,Flöjt,Fjäll,Foto,Fyr,Fält,Förkläde,Garn,Geting,Glasögon,Golv,Gruva,Gräns,Grotta,Gunga,Hagel,Handske,Hink,Humla,Hylla,Häck,Höna,Igelkott,Jätte,Kamel,Kam,Kanot,Kastanj,Kaviar,Kikare,Kille,Klänning,Knut,Ko,Kompass,Korsning,Kort,Korv,Krabba,Kudde,Kyckling,Lapp,Lim,Lök,Löv,Majs,Match,Medalj,Meny,Mygga,Nalle,Natt,Nudel,Ordbok,Paket,Palm,Peppar,Piano,Plånbok,Pokal,Präst,Päls,Ridå,Riddare,Ro,Ros,Rulle,Saft,Sallad,Salt,Scen,Skatt,Skida,Skelett,Skylt,Sköld,Snigel,Socker,Spade,Spik,Spöke,Staket,Sten,Säck,Tallrik,Tejp,Tält,Tärning,Uggla,Vagn,Vante,Vas,Vykort,Väska,Åra,Åska,Åsna,Öken,Öra`);
export const SPECTRA5=l(`Långsamt|Snabbt
Lätt att gömma|Svårt att gömma
Dålig frukost|Perfekt frukost
Känns i dag|Känns i en vecka
Något för katter|Något för hundar
Dålig karaokelåt|Perfekt karaokelåt
Får man ha på jobbet|Får man bara ha hemma
Lite läskigt|Skräckfilm
Behövs i öknen|Behövs på Nordpolen
Dålig pizzatopping|Perfekt pizzatopping
Litet djur|Stort djur
Hör till barn|Hör till pensionärer
Går sönder lätt|Går aldrig sönder
Dålig lagkamrat|Drömlagkamrat
Fult ord|Vackert ord
Dålig film att gråta till|Bästa filmen att gråta till
Något man skryter om|Något man döljer
Bra i solsken|Bra i regn
Lätt att stava|Svår att stava
Tar en minut|Tar ett helt liv
Dålig karaktär|Älskad karaktär
Onödig app|Nödvändig app
Dåligt boende|Drömboende
Säger ingen|Säger alla
Tråkig sport att se|Spännande sport att se
Något man äter|Något man absolut inte äter
Lugn plats|Kaotisk plats
Dåligt partytrick|Bra partytrick
Väger ingenting|Väger ett ton
Dålig julklapp|Perfekt julklapp`).map(p);
export const VISK5=l(`En pingvin som är målvakt
Två spöken på dejt
En banan på löpbandet
Farmor surfar på en våg
En katt kör traktor
En giraff i en telefonkiosk
Påskharen rymmer från polisen
En vampyr hos tandläkaren
En björn på Systembolaget
Tre får spelar kort
En brandman räddar en guldfisk
En kaktus vill ha en kram
Drottningen spelar trummor
En sengångare vinner ett lopp
En haj på cykel
En utomjording köper korv
En elefant på en skateboard
Kocken jagas av sin egen pizza
En ko på månen
En ninja som handlar på Ica
En riddare i rulltrappan
Fem ankor i en badtunna
En dykare hittar en soffa
En trollkarl i tunnelbanan
En snigel med raket på ryggen
Ett troll som är frisör
En flodhäst som dansar balett
Tomten fastnar i skorstenen
En älg som åker hiss
En detektiv letar efter en strumpa`);
export const TRE5=k(`Adele,Ariana Grande,Ed Sheeran,Billie Eilish,Bruno Mars,Dolly Parton,Freddie Mercury,Eminem,Snoop Dogg,Britney Spears,Justin Bieber,Zara Larsson,Tomas Ledin,Håkan Hellström,Veronica Maggio,Molly Sandén,Per Gessle,Henrik Larsson,Henrik Lundqvist,Serena Williams,Usain Bolt,Tiger Woods,Armand Duplantis,Stålmannen,Wonder Woman,Iron Man,Thor,Jack Sparrow,Gandalf,Hermione,Dumbledore,Indiana Jones,Lara Croft,Sonic,Pac-Man,Svampbob,Bart Simpson,Scooby-Doo,Snövit,Askungen,Pinocchio,Peter Pan,Tarzan,Nalle Puh,Paddington,Mumintrollet,Barbapapa,Pettson,Findus,Madicken,Oprah Winfrey,Barack Obama,Drottning Silvia,Prins Daniel,Alfred Nobel,Karl XII,Drottning Kristina,Leonardo da Vinci,Picasso,Mozart,Beethoven,Shakespeare,Charlie Chaplin,Marilyn Monroe,Arnold Schwarzenegger,Will Smith,Tom Cruise,Emma Watson,Steve Jobs,Bill Gates,Robert Gustafsson,David Batra,Babben Larsson`);
export const ALIAS5=k(`Akvarium,Almanacka,Ambulans,Ananas,Ankare,Apa,Badkar,Bagare,Bakverk,Balkong,Basket,Batteri,Bikini,Blixt,Blomma,Brandbil,Brev,Brunn,Bälte,Choklad,Cirkus,Detektiv,Diamant,Diskmaskin,Domare,Drake,Dusch,Ekorre,Elsparkcykel,Fallskärm,Flaggstång,Fladdermus,Flamingo,Flaska,Flygplats,Frimärke,Fyrverkeri,Fängelse,Glass,Glasögonorm,Golf,Gräsklippare,Grotta,Gunga,Gurka,Haj,Handduk,Handske,Hjälm,Honung,Hotell,Huvudvärk,Hängmatta,Igelkott,Jordglob,Kaktus,Kamel,Karta,Karusell,Kikare,Klocka,Klänning,Kokosnöt,Kompass,Korsord,Krabba,Krokodil,Kräfta,Kung,Känguru,Körkort,Ljus,Luftballong,Lussekatt,Magnet,Mask,Medalj,Morot,Myra,Mössa,Nalle,Näsduk,Orkester,Pannkaka,Papegoja,Parkering,Pepparkaka,Pirat,Plånbok,Popcorn,Pussel,Radio,Raggsocka,Regnjacka,Restaurang,Ring,Robot,Rulltrappa,Räv,Sallad,Semla,Simhall,Skattkarta,Skelett,Skrivbord,Sköldpadda,Skål,Slips,Smörgås,Snigel,Solglasögon,Sommarlov,Sparris,Spöke,Staket,Strumpa,Surdeg,Svamp,Såpbubbla,Tandkräm,Tangentbord,Tatuering,Termometer,Tidsmaskin,Tivoli,Trafikljus,Trollkarl,Trädgård,Tunnel,Tvilling,Tvål,Tärning,Uggla,Utomjording,Vantar,Vas,Vattenkokare,Vulkan,Vykort,Väckarklocka,Våffla,Zebra,Åsna,Älva,Ögonbryn,Örhänge`);
export const LIAR5:Record<string,string[]>={Mat:k('Våffla,Hallon,Vattenmelon,Kräfta,Semla,Soppa,Gurka,Munk,Croissant,Melon'),Djur:k('Flamingo,Sengångare,Ekorre,Val,Ko,Tupp,Fjäril,Älg,Zebra,Papegoja'),Yrken:k('Brevbärare,Läkare,Lärare,Fiskare,Cowboy,Riddare,Snickare,Ballerina,Detektiv,Bagare'),Saker:k('Resväska,Kikare,Ballong,Tandborste,Gungstol,Brödrost,Sax,Vattenkanna,Lampa,Fallskärm'),Platser:k('Tivoli,Hamn,Simhall,Fyr,Gruva,Grotta,Tunnel,Fotbollsplan,Museum,Campingplats'),Fritid:k('Fågelskådning,Pussel,Skridskor,Klättring,Segling,Bakning,Stickning,Cykling,Dykning,Gitarrspel'),Film:k('Shrek,Hitta Nemo,Batman,Jurassic Park,Pippi Långstrump,E.T.,Barbie,Toy Story'),Väder:k('Snöfall,Ösregn,Storm,Molnigt,Blixt,Fullmåne,Soluppgång,Istappar')};
export const PANN5:Record<string,string[]>={
 '🌟 Kändisar':k(`Adele,Eminem,Madonna,Britney Spears,Ed Sheeran,Lady Gaga,David Beckham,Serena Williams,Björn Borg,Armand Duplantis,Per Gessle,Carola,Robert Gustafsson,Babben Larsson,Filip Hammar,Leonardo DiCaprio,Johnny Depp,Emma Watson,Oprah Winfrey,Bill Gates,Marilyn Monroe,Elvis Presley,Freddie Mercury,Drottning Kristina,Alfred Nobel`),
 '🎬 Film och serier':k(`Indiana Jones,Paddington,Wednesday,Avatar,Hajen,King Kong,Pinocchio,Snövit,Askungen,Rocky,Gladiator,Twilight,Hunger Games,Let's Dance,Farmen,Idol,Svampbob,Simpsons,Kung Fu Panda,Minioner,Trollkarlen från Oz,Alice i Underlandet,Peaky Blinders,Bröderna Lejonhjärta,Karlsson på taket`),
 '🐾 Djur':k(`Elefant,Lejon,Zebra,Panda,Apa,Ko,Gris,Häst,Får,Get,Anka,Uggla,Örn,Delfin,Säl,Isbjörn,Räv,Varg,Mullvad,Råtta,Orm,Ödla,Myra,Fjäril,Spindel`),
 '🍔 Mat och dryck':k(`Pizza,Hamburgare,Spaghetti,Våfflor,Gurka,Ananas,Jordgubbe,Chokladkaka,Ostbricka,Pepparkaka,Risgrynsgröt,Tomatsoppa,Pommes frites,Milkshake,Oliver,Räkmacka,Knäckebröd,Julmust,Sockervadd,Wienerbröd,Croissant,Vattenmelon,Senap,Pannacotta,Sparris`),
 '👷 Yrken':k(`Brevbärare,Snickare,Elektriker,Detektiv,Journalist,Programmerare,Fotograf,Tatuerare,Florist,Slaktare,Busschaufför,Flygvärdinna,Skådespelare,Författare,Arkitekt,Psykolog,Sjuksköterska,Städare,Bibliotekarie,Fiskare,Skräddare,Dj,Personlig tränare,Vaktmästare,Jultomte`),
 '📍 Svenska platser':k(`Malmö,Stockholm,Visby,Kalmar slott,Drottningholm,Sergels torg,Avenyn,Vänern,Siljan,Smögen,Marstrand,Österlen,Ystad,Falu gruva,Mora,Gränna,Junibacken,Skara sommarland,Riksdagshuset,Centralstationen,Feskekörka,Treriksröset,Abisko,Göta kanal,Kaknästornet`),
 '📼 Uppväxten på 2000-talet':k(`Angry Birds,Flappy Bird,Vine,Minecraft,Wii,PSP,Loom bands,Fidget spinner,Kim Possible,Phineas och Ferb,Teletubbies,Boten Anna,Hubba Bubba,Spice Girls,Littlest Pet Shop,Webbkamera,Dvd-spelare,Twilight,Skateboard,Emo-lugg,Idol,Disneydags`),
 '🏠 Saker hemma':k(`Diskmaskin,Vas,Bokhylla,Gardin,Dörrmatta,Kudde,Stekpanna,Durkslag,Visp,Sax,Häftapparat,Tvål,Handduk,Badkar,Hammare,Tejp,Batteri,Termometer,Tavla,Ljusstake,Lampa,Matta,Korkskruv,Pennvässare,Städhink`),
 '⚽ Sport och spel':k(`Fotboll,Ishockey,Basket,Golf,Tennis,Bowling,Curling,Simning,Boxning,Höjdhopp,Stavhopp,Skidskytte,Slalom,Backhoppning,Ridning,Fäktning,Brottning,Surfing,Dart,Schack,Monopol,Kubb,Minigolf,Trampolin,Pilbåge,Innebandy,Pingis,Dragkamp,Yatzy,Fia med knuff,Sumobrottning,Rodd,Kula,Hopprep,Twister`),
 '🎉 Fest och högtid':k(`Midsommar,Julafton,Påsk,Lucia,Nyårsafton,Halloween,Kräftskiva,Bröllop,Dop,Studenten,Möhippa,Svensexa,Födelsedag,Valborg,Alla hjärtans dag,Maskerad,Karaoke,Julbord,Ballong,Fyrverkeri,Tårta,Snapsvisa,Dansgolv,Bordsdam,Brudbukett,Fiskdamm,Adventskalender,Påskris,Majbrasa,Glögg`)};
export const EMOJIT5:Record<string,string[]>={
 'Situation':l(`Glömma lösenordet för tionde gången
Hunden äter upp läxan
Missa flyget till solen
Grannen borrar klockan sju på söndagen
Få fel mat på restaurangen
Åka i diket i snöstorm
Bada fast vattnet är iskallt
Sjunga karaoke inför chefen
Hitta en spindel i duschen
Bli stoppad i tullen
Tappa nycklarna i en brunn
Få jordens finaste present
Sova över till fel dag
Fika med mormor
Tälta i åskväder
Baka bröd som inte jäser
Lära sig köra bil med pappa
Mobilen dör mitt på kartan`),
 'Film eller serie':l(`Toy Story
Shrek
Batman
E.T.
Pinocchio
Peter Pan
Snövit
Askungen
Indiana Jones
James Bond
Sagan om ringen
Kalle och chokladfabriken
Paddington
Wednesday
Game of Thrones
Let's Dance
Robinson
Svampbob Fyrkant`),
 'Uttryck':l(`Glida in på en räkmacka
Ha en räv bakom örat
Kasta in handduken
Stå där med skägget i brevlådan
Få kalla fötter
Ha fjärilar i magen
Leva som man lär
Vara ute på hal is
Slå två flugor i en smäll
Vara uppe i det blå
Gråta över spilld mjölk
Ta tjuren vid hornen
Bita i det sura äpplet
Lägga lök på laxen`),
 'Svenskt':l(`Pepparkaksbak
Stå i kö på Systembolaget
Älgjakt i skogen
Äta korv på Ikea
Sill och nypotatis
Skotta snö på uppfarten
Åka på Finlandsbåt
Loppis på landet
Grilla i regn
Titta på hockey-VM
Boka tvättid
Segla i skärgården
Dalahäst
Vasaskeppet
Påskkärringar
Semla på fettisdagen`)};
export const BROTT5=l(`ringt på dörren i stället för att skicka sms
ätit en semla i juli
vattnat en plastblomma i två år
låtit telefonen ringa på högsta ljud i biosalongen
satt sig bredvid någon på en helt tom buss
tagit den sista kakan och lämnat smulorna
kallat pasta för nudlar inför en italienare
vinkat tillbaka till någon som vinkade åt en annan
gått på rulltrappans vänstra sida och stannat
fuskat i minigolf på semestern
tejpat ihop en trasig vas och hållit tyst
bytt kanal mitt i finalen
sagt upp kontakten med sin egen väckarklocka
köpt en tuba och övat efter midnatt
druckit kall choklad ur en vas
parkerat en kundvagn i en annans trädgård
klappat en hund utan att hälsa på ägaren
visat fyrahundra semesterbilder på raken
lagt pussel och gömt sista biten
satt på vinterdäck i juni
påstått att jorden är formad som en munk
låst in jultomten i förrådet
skrivit "lol" utan att skratta
gett bort en present som hen själv fått`);
export const BEVIS5=l(`Ett vått paraply utan ägare
Ett vykort från Mallorca utan avsändare
En röst på en gammal kassett
En skonummerlista från bowlinghallen
Ett kvitto på fyrtio gurkor
En selfie med fel datum
En papegoja som upprepar ett enda ord
Glitter på den åtalades armbåge
En sönderriven inköpslista
Tre olika strumpor
En pizzakartong med ett telefonnummer
Ett tomt akvarium
En ritning gjord med krita
En tidning med utklippta bokstäver
Ett kaffefläckat alibi
En tandborste som inte är torr`);
export const FORSVAR5=l(`Jag läste fel i kalendern
Min GPS sa åt mig att göra det
Jag var upptagen med att vattna en kaktus
Det var mörkt och jag hade strumpor på händerna
Jag har bara följt instruktionerna från Ikea
En fågel lurade mig
Jag var hungrig och tänkte inte klart
Jag trodde att det var min födelsedag
Jag kan inte ens stava till brott
Det var min stuntperson
Jag har en lapp från mamma
Jag var på väg att lämna tillbaka det
Min horoskopapp hade slut på batteri
Jag stod i telefonkö hela veckan
Jag gjorde det i sömnen, två gånger
Vittnet är min katt, och hon ljuger`);
export const STRAFF5=l(`prata som en sagoberättare i två minuter
rita ett porträtt av åklagaren
bära en kudde på huvudet till nästa runda
säga tre snälla saker om sitt offer
sjunga vad klockan är
presentera alla i rummet som kungligheter
låtsas vara staty i trettio sekunder
applådera varje gång någon säger ja
berätta en vits som ingen skrattar åt
gå baklänges till köket nästa gång
tacka alla i juryn med handslag
hitta på ett nytt namn åt sig själv`);
export const FRIAD5=l(`får be om ursäkt av hela juryn
skriver en bok om händelsen
lovar att aldrig mer låna en gås
blir hedersmedlem i juryn
firar med tårta på trappan
går hem och sover i tre dagar`);
const f=(c:string,s:string)=>s.split('|').map(t=>({c,t}));
export const FRASER5=[
...f('Ordspråk','Övning ger färdighet|Allt är inte guld som glimmar|Lagom är bäst|Man ska smida medan järnet är varmt|Ärlighet varar längst|När katten är borta dansar råttorna|Äpplet faller inte långt från trädet|Rom byggdes inte på en dag|Som man bäddar får man ligga|Den som gräver en grop åt andra|Liten tuva stjälper ofta stort lass|En fågel i handen'),
...f('Uttryck','Ha tomtar på loftet|Få blodad tand|Slå huvudet på spiken|Kasta pengarna i sjön|Ta tjuren vid hornen|Sitta i samma båt|Trilla av pinnen|Vara i sjunde himlen|Ha en räv bakom örat|Slå två flugor i en smäll|Bita i det sura äpplet|Gå som på nålar|Hålla låda|Som ett brev på posten'),
...f('Film eller serie','Bröderna Lejonhjärta|Så mycket bättre|Hela Sverige bakar|Alice i Underlandet|Trollkarlen från Oz|Skönheten och odjuret|Bonde söker fru|En man som heter Ove|Tillbaka till framtiden|Låt den rätte komma in|Kung Fu Panda|Indiana Jones|Peaky Blinders|Karlsson på taket'),
...f('Mat','Janssons frestelse|Ärtsoppa och pannkakor|Ris a la Malta|Rostad macka med ost|Glass med chokladsås|Varm korv med mos|Kanelbulle och kaffe|Spaghetti och köttfärssås|Fisk med kokt potatis|Popcorn med smör|Hemgjord pizza|Bacon och ägg'),
...f('Svenskt vardagsliv','Skotta snö före jobbet|Hämta paket på Ica|Panta flaskor|Stå i kö till Liseberg|Fika på jobbet|Elda på Valborg|Plocka blåbär i skogen|Tälta i regn|Städa inför gäster|Missa sista bussen|Köpa för mycket på rea'),
...f('Barndom på 00-talet','Byta samlarkort på rasten|Se Bolibompa|Spela Nintendo hos kompisen|Ringa hem till en kompis|Bränna skivor|Limma glitter på allt|Hoppa studsmatta hela dagen|Titta på Disneydags|Byta bakgrund på MSN|Samla på suddgummin'),
...f('Resa','Weekend i Paris|Tågluffa genom Europa|Solstol vid poolen|Glömma passet hemma|Charter till Mallorca|Bada i Medelhavet|Husbil genom Norge|Frukost på hotellet|Skidresa till Alperna'),
...f('Fest','Dansa hela natten|Skåla för värden|Ballonger i taket|Tårta med tomtebloss|Tolvslaget på nyårsafton|Sjunga snapsvisor|Kräftskiva på balkongen|Maskerad på jobbet')];
export const DEATHS5=l(`{v} hittades i {r} med en halväten kaka i handen.
{v} hann aldrig lämna {r}. Klockan på väggen hade stannat.
I {r} låg {v}, och en stol var vält.
Dörren till {r} stod på glänt. Där inne låg {v}.
{v} hade lovat att bara vara borta en minut. Det blev för alltid, i {r}.
Någon hade släckt lampan i {r}. När den tändes låg {v} där.`);
export const NIGHTS5=l(`En dörr knarrar någonstans. Ingen säger något.
Klockan slår tolv. Någon smyger i mörkret.
Regnet slår mot taket. Alla låtsas sova.
Hissen startar av sig själv. Natten har börjat.
Någon har stängt av musiken. Nu hörs bara steg.`);
