// Påfyllning till spel där innehållet tog slut för snabbt.
/** Följdfråga till varje resmål i På spåret. Första svaret är rätt. */
export const FOLJD:Record<string,[string,string,string,string,string]>={
'Paris':['Vilket museum i Paris har en glaspyramid som entré?','Louvren','Orsay','Pompidou','Rodinmuseet'],
'London':['Vad heter Londons tunnelbana i folkmun?','The Tube','The Pipe','The Metro','The Worm'],
'New York':['Vilken stor park ligger mitt på Manhattan?','Central Park','Hyde Park','Golden Gate Park','Prospect Park'],
'Rom':['Vilken fontän i Rom kastar turister mynt i?','Fontana di Trevi','Fontana del Moro','Neptunfontänen','Triton-fontänen'],
'Stockholm':['Vad heter skeppet som sjönk i Stockholm 1628?','Vasa','Kronan','Mars','Äpplet'],
'Göteborg':['Vad heter Göteborgs paradgata?','Avenyn','Drottninggatan','Strandvägen','Storgatan'],
'Malmö':['Vad heter Malmös vridna höghus?','Turning Torso','Kronprinsen','Kista Tower','Karlatornet'],
'Kiruna':['Vilket landskap ligger Kiruna i?','Lappland','Västerbotten','Jämtland','Ångermanland'],
'Visby':['Vilken blomma förknippas Visby mest med?','Rosen','Tulpanen','Liljan','Vallmon'],
'Köpenhamn':['Vad heter fristaden i Köpenhamn?','Christiania','Nyhavn','Nørrebro','Tivoli'],
'Berlin':['Vad kallades den mest kända gränsövergången i Berlin?','Checkpoint Charlie','Checkpoint Bravo','Gate One','Kontrollpunkt Ost'],
'Barcelona':['Vad heter gågatan genom Barcelonas centrum?','La Rambla','Gran Vía','Via Laietana','Paseo del Prado'],
'Venedig':['Vad heter Venedigs mest kända torg?','Markusplatsen','Spanska trappan','Piazza Navona','Petersplatsen'],
'Reykjavik':['Vad heter det blå badet utanför Reykjavik?','Blå lagunen','Geysir','Gullfoss','Silfra'],
'Tokyo':['Vad heter det berömda övergångsstället i Tokyo?','Shibuya','Ginza','Akihabara','Harajuku'],
'Sydney':['Vilken stad är egentligen Australiens huvudstad?','Canberra','Melbourne','Perth','Brisbane'],
'Kairo':['Vilken varelse med lejonkropp vaktar pyramiderna?','Sfinxen','Gripen','Minotauren','Fågel Fenix'],
'Rio de Janeiro':['Vad heter berget där Kristusstatyn står?','Corcovado','Sockertoppen','Ipanema','Tijuca'],
'Las Vegas':['Vad kallas kasinogatan i Las Vegas?','The Strip','The Mile','Broadway','Sunset Boulevard'],
'Amsterdam':['Vad heter flickan som skrev dagbok i Amsterdam?','Anne Frank','Sophie Scholl','Astrid Lindgren','Miep Gies'],
'Dubai':['Vad heter världens högsta byggnad?','Burj Khalifa','Burj Al Arab','Shanghai Tower','Taipei 101'],
'Aten':['Vad heter templet på Akropolis?','Parthenon','Pantheon','Colosseum','Delfi'],
'Los Angeles':['Vad heter stranden med muskelgymmet i Los Angeles?','Venice Beach','Bondi Beach','South Beach','Waikiki'],
'Åre':['Vad heter berget i Åre?','Åreskutan','Kebnekaise','Helags','Städjan'],
'Istanbul':['Vad heter sundet genom Istanbul?','Bosporen','Öresund','Gibraltar sund','Dardanellerna'],
'Pisa':['Vad är det lutande tornet i Pisa för sorts torn?','Ett klocktorn','Ett vattentorn','Ett fyrtorn','Ett vakttorn'],
'Oslo':['Vem målade Skriet?','Edvard Munch','Carl Larsson','Vincent van Gogh','Anders Zorn'],
'Uppsala':['Vad heter ån som rinner genom Uppsala?','Fyrisån','Svartån','Motala ström','Nissan'],
'Helsingfors':['Vad heter Helsingfors på finska?','Helsinki','Turku','Tampere','Espoo'],
'Prag':['Vad heter floden genom Prag?','Moldau','Donau','Rhen','Seine'],
};
const q=(s:string)=>s.trim().split('\n').map(l=>{const[Q,a,...w]=l.split('|');return{cat:'Svårt',q:Q,a,w}});
export const HARD3=q(`Vilket djur har tre hjärtan?|Bläckfisken|Hajen|Krokodilen|Strutsen
Hur många ben har en hummer?|10|8|6|12
Vad heter huvudstaden i Australien?|Canberra|Sydney|Melbourne|Perth
Vilket är det enda däggdjuret som kan flyga aktivt?|Fladdermusen|Flygekorren|Flygpungråttan|Flyglemuren
Vad heter huvudstaden i Kanada?|Ottawa|Toronto|Vancouver|Montreal
Vilket grundämne har beteckningen Fe?|Järn|Fluor|Fosfor|Bly
Hur många tangenter har ett vanligt piano?|88|76|92|64
Vem skrev pjäsen Fröken Julie?|August Strindberg|Henrik Ibsen|Hjalmar Bergman|Selma Lagerlöf
Vilket är världens till ytan största land?|Ryssland|Kanada|Kina|USA
Vad heter valutan i Japan?|Yen|Yuan|Won|Baht
Vilken planet är störst i vårt solsystem?|Jupiter|Saturnus|Neptunus|Uranus
Vilket år sjönk Titanic?|1912|1905|1918|1923
Hur många ben finns det i en vuxen människas skelett?|206|156|306|256
Vad heter Sveriges högsta berg?|Kebnekaise|Sarektjåkkå|Åreskutan|Helags
Vilken är Sveriges största sjö?|Vänern|Vättern|Mälaren|Hjälmaren
Vem komponerade Månskenssonaten?|Beethoven|Mozart|Bach|Chopin
Vilket land har formen av en stövel?|Italien|Grekland|Portugal|Kroatien
Vad mäter man med en barometer?|Lufttryck|Vindstyrka|Luftfuktighet|Temperatur
Vilken blodgrupp kan ges till nästan alla?|0 negativ|AB positiv|A positiv|B negativ
Vad kallas läran om jordbävningar?|Seismologi|Geologi|Meteorologi|Vulkanologi
Vilket hav ligger mellan Sverige och Finland i norr?|Bottniska viken|Skagerrak|Kattegatt|Barents hav
Vad heter det längsta benet i kroppen?|Lårbenet|Skenbenet|Överarmsbenet|Ryggraden
Vem uppfann dynamiten?|Alfred Nobel|Gustaf Dalén|Lars Magnus Ericsson|Christopher Polhem
Vilken stad var huvudstad i Västtyskland?|Bonn|Berlin|Frankfurt|München
Hur många strängar har en vanlig fiol?|4|5|6|3
Vilket land gav Frihetsgudinnan till USA?|Frankrike|Storbritannien|Spanien|Nederländerna
Vad är huvudingrediensen i hummus?|Kikärtor|Linser|Bönor|Aubergine
Vilket är det hårdaste naturliga materialet?|Diamant|Granit|Kvarts|Titan
Vilken konstnär skar av sig en del av örat?|Vincent van Gogh|Pablo Picasso|Claude Monet|Salvador Dalí
Vad heter huvudstaden i Turkiet?|Ankara|Istanbul|Izmir|Antalya
Vilket år blev Sverige medlem i Nato?|2024|2022|2023|2025
Vilken fågel lägger de största äggen?|Strutsen|Emun|Kondoren|Svanen
Hur många spelare har ett volleybollag på planen?|6|5|7|8
Vad kallas en grupp lejon?|Flock|Svärm|Stim|Koppel
Vilken gas andas växter in?|Koldioxid|Syre|Kväve|Helium
Vem var Sveriges statsminister när landet gick med i EU 1995?|Ingvar Carlsson|Carl Bildt|Göran Persson|Olof Palme`);
export const KOD3='Anka,Apa,Ask,Bagge,Bana,Barn,Ben,Berg,Biljett,Blad,Blixt,Block,Bomb,Bord,Brand,Brev,Brud,Byxa,Cirkus,Citron,Cykel,Damm,Dörr,Eld,Fack,Fall,Fallskärm,Familj,Fara,Flaska,Form,Frukt,Gaffel,Galge,Gata,Get,Gift,Glass,Gran,Grav,Groda,Gräs,Haj,Hals,Hand,Harpa,Helikopter,Hiss,Hjälm,Honung,Horn,Hotell,Häxa,Jordgubbe,Kaktus,Kanon,Karta,Kedja,Klippa,Klocka,Knapp,Kock,Korg,Korn,Kran,Krona,Krokodil,Kula,Källare,Kök,Lager,Linje,Läkare,Magnet,Mark,Mur,Månad,Mössa,Nät,Näsa,Orm,Pall,Panna,Park,Paraply,Pil,Pingvin,Platta,Potatis,Propp,Pump,Raket,Rock,Rot,Rygg,Räv,Segel,Sked,Skepp,Skott,Skruv,Slang,Spion,Spår,Stege,Stjärt,Strumpa,Ström,Svamp,Soffa,Tangent,Teater,Tidning,Torn,Trumma,Tråd,Trappa,Tunnel,Val,Varg,Vulkan,Vinge,Ägg,Älg,Ånga'.split(',');
export const SPEKTRA3=['Onödig uppfinning|Livsviktig uppfinning','Dålig present|Perfekt present','Pinsamt|Imponerande','Barnsligt|Vuxet','Ful bil|Snygg bil','Tyst|Högljutt','Farligt djur|Ofarligt djur','Skräpmat|Lyxmat','Värsta semestern|Bästa semestern','Lätt att laga|Svårt att laga','Töntigt|Coolt','Gör man ensam|Gör man i grupp','Dålig superkraft|Bra superkraft','Lukta illa|Lukta gott','Kort film|Alldeles för lång film','Vinter|Sommar','Mjukt|Hårt','Dålig ursäkt|Trovärdig ursäkt','Morgon|Natt','Underskattat|Överskattat','Avkopplande|Stressigt','Romantiskt|Oromantiskt','Säger man till chefen|Säger man bara till vänner','Dålig låt på fest|Bra låt på fest','Lagligt men fel|Olagligt men okej','Vardag|Högtid','Billig hobby|Dyr hobby','Lätt att glömma|Omöjligt att glömma','Tråkigt jobb|Drömjobb','Litet problem|Katastrof','Stockholm|Norrland','Hippt|Helt ute','Kan man leva utan|Kan man inte leva utan','Naturligt|Konstgjort','Behöver man öva på|Kan man direkt','Dålig förstadejt|Perfekt förstadejt','Snäll skurk|Ond skurk','Lite kladdigt|Extremt kladdigt'].map(x=>x.split('|') as [string,string]);
export const LIAR3:Record<string,string[]>={Mat:['Tårta','Ägg','Ananas','Kebab','Popcorn','Ostmacka','Spagetti','Morot'],Djur:['Sköldpadda','Pingvin','Kamel','Mask','Uggla','Krabba','Igelkott','Känguru'],Yrken:['Frisör','Pilot','Bonde','Målare','Trollkarl','Dykare','Sjuksköterska','Spion'],Saker:['Hammare','Glasögon','Ljus','Trumma','Klocka','Soffa','Nyckel','Ryggsäck'],Platser:['Skog','Zoo','Kök','Rymden','Vulkan','Öken','Bondgård','Biograf'],Fritid:['Fotboll','Camping','Surfing','Schack','Tennis','Ridning','Fallskärmshoppning','Trädgårdsarbete'],Film:['Titanic','Frost','Harry Potter','Spindelmannen','King Kong','Hajen','Lejonkungen','Star Wars'],Väder:['Snöstorm','Regnbåge','Åska','Solsken','Tornado','Dimma','Hagel','Norrsken']};
export const VISK3='En präst på hoverboard|Kebabrullen som blev president|Två pensionärer rånar en glassbil|En katt som håller föredrag|Tandläkaren tappar bettet|Brudparet fastnar i hissen|En ko som åker tunnelbana|Jultomten tar semester på Kanarieöarna|En trollkarl trollar bort sina egna byxor|Farfar vinner i Fortnite|En isbjörn beställer glass|Läraren somnar i soporna|En räv som säljer försäkringar|Vikingar på spa|Spöket är rädd för mörkret|En kock som slåss mot en hummer|Flygplanet landar på en kyrka|En krokodil hos frisören|Månen är gjord av ost och någon äter den|Bebisen kör buss'.split('|');
export const FIB3B=`Vad kallas en flock flamingor på engelska?|Flamboyance
Vad kunde man förr betala med på Jap-öarna i Stilla havet?|Enorma stenar
Vilket djur bajsar kuber?|Vombaten
Vad är Kanadas nationalsport på sommaren?|Lacrosse
Vad gjorde man ketchup av från början i Asien?|Fisk
Vad är det enda en koala äter nästan jämt?|Eukalyptusblad
Vilken färg har en isbjörns hud under pälsen?|Svart
Vad heter rädslan för långa ord, på skämt?|Hippopotomonstrosesquippedaliofobi
Vad brukar uttrar göra när de sover i vattnet?|Hålla varandra i tassarna
Vilket ämne gör bananer väldigt svagt radioaktiva?|Kalium
Vad använde man urin till i antikens Rom?|Tvättade kläder
Vad har en riktig skotte under kilten, enligt traditionen?|Ingenting`.split('\n').map(l=>{const[q,a]=l.split('|');return{q,a}});
export const RATHER3='Alltid ha blöta strumpor|Alltid ha en sten i skon;Kunna prata med djur|Kunna alla språk i världen;Bo i en husvagn|Bo i en etta med tre kompisar;Få tio miljoner i dag|Få en miljon om året resten av livet;Aldrig mer duscha varmt|Aldrig mer äta varm mat;Vara jättekänd|Vara jätterik men helt okänd;Kunna flyga men bara i gångfart|Vara osynlig men bara när ingen tittar;Ge upp ost|Ge upp choklad;Leva utan musik|Leva utan film och serier;Alltid säga exakt vad du tänker|Aldrig mer få säga vad du tycker;Resa hundra år bakåt|Resa hundra år framåt;Jobba natt|Börja jobbet klockan fyra på morgonen;Ha en rumpa i pannan|Ha tår i stället för fingrar;Bara få viska|Bara få skrika;Gå på dejt med ditt ex|Gå på dejt med din chef;Få sms uppläst högt på jobbet|Få sökhistoriken uppläst på släktmiddagen;Alltid ha låten Crazy Frog i huvudet|Alltid ha snor i näsan;Vara bäst i ett dåligt lag|Vara sämst i ett bra lag;Bo där det alltid är vinter|Bo där det alltid är över trettio grader;Glömma alla namn|Glömma alla ansikten;Fira jul varje månad|Aldrig mer fira jul;Ge upp mobilen i ett år|Ge upp alkohol i tio år;Springa ett maraton i morgon|Hålla tal i Globen i morgon;Möta en ankstor häst|Möta hundra häststora ankor;Bara dricka vatten|Bara äta gröt;Sova på golvet i ett år|Äta middag stående i ett år;Alltid komma i kostym|Alltid komma i pyjamas;Kunna stoppa tiden|Kunna läsa tankar;Bli uppringd av okänt nummer varje dag|Få femtio mejl från jobbet varje kväll;Ha en egen butler|Ha en egen chaufför'.split(';').map(x=>x.split('|') as [string,string]);
const F=(q:string,b:string,d:string)=>({q,board:b.split('|').map(x=>{const i=x.lastIndexOf(' ');return{t:x.slice(0,i),p:+x.slice(i+1)}}),dec:d.split('|')});
export const FEUD3=[
F('Vad glömmer man oftast hemma?','Nycklarna 30|Laddaren 24|Plånboken 18|Matlådan 13|Paraplyet 9|Passet 6','Strumporna|Barnen'),
F('Vad gör man medan man väntar på bussen?','Tittar på mobilen 41|Lyssnar på musik 21|Kollar tidtabellen igen 15|Fryser 11|Röker eller snusar 7|Pratar med någon 5','Dansar|Läser en karta'),
F('Vad säger man till en granne i trapphuset?','Hej 38|Inget alls 22|Något om vädret 17|Något om tvättstugan 11|Trevlig helg 7|Har du fått ett paket? 5','Vad tjänar du?|Får jag låna bilen?'),
F('Vad köper man på Ikea fast man inte skulle?','Värmeljus 31|Korv 24|En växt 16|Servetter 13|Kuddar 10|Plastlådor 6','En säng|Ett helt kök'),
F('Vad är värst med att flytta?','Bära tungt 29|Packa 23|Flyttstäda 21|Inget internet 12|Hitta parkering 9|Be vänner om hjälp 6','Ny utsikt|Nya grannar'),
F('Vad gör man först på morgonen?','Kollar mobilen 35|Går på toa 26|Snoozar 17|Dricker kaffe 12|Duschar 6|Borstar tänderna 4','Bäddar sängen|Tränar'),
F('Vad har alla i sin kökslåda?','Gummiband 25|Batterier 22|Tejp 18|Gamla menyer 14|Sugrör 12|Okända nycklar 9','Pengar|Skruvdragare'),
F('Vad ångrar man dagen efter festen?','Sista ölen 30|Sms till exet 24|Att man dansade 15|Taxinotan 13|Kebaben 11|Något man sa 7','Skorna|Att man gick hem'),
F('Vad pratar man om på lunchen på jobbet?','Helgen 29|Maten 23|Vädret 18|Serier 13|Barnen 10|Chefen 7','Löner|Drömmar'),
F('Vad är viktigast på en första dejt?','Att man skrattar 32|Att man luktar gott 21|Att den andra ställer frågor 18|Att komma i tid 13|Bra mat 9|Att lägga undan mobilen 7','Rätt bil|Dyra kläder'),
F('Vad gör man när man inte kan sova?','Tittar på mobilen 37|Tänker på jobbet 20|Byter sida på kudden 16|Går upp och äter 12|Räknar timmar 9|Lyssnar på podd 6','Städar|Ringer mamma'),
F('Vad har man alltid med sig till stranden?','Handduk 34|Solkräm 24|Glass eller fika 14|Högtalare 11|Bok som inte läses 10|Kubb 7','Paraply|Dator'),
F('Vad blir man arg på i trafiken?','De som inte blinkar 30|De som kör för sakta 24|Köer 18|Rödljus 12|Elsparkcyklar 10|Vägarbeten 6','Fina bilar|Gröna ljus'),
F('Vad ljuger folk om på dejtingappar?','Längden 33|Åldern 23|Bilderna 19|Jobbet 11|Att de gillar att vandra 9|Att de är singlar 5','Namnet på hunden|Favoritfärgen'),
F('Vilken ursäkt används för att slippa träna?','Ont någonstans 28|Ingen tid 25|Trött 20|Glömde kläderna 12|Vädret 9|Det är måndag 6','Gymmet brann|Jag är för stark'),
];
export const LINES3='Vem har ätit min yoghurt?|Jag tror att bilen är borta.|Det var inte så här det såg ut på bilden.|Din mamma ringde igen.|Vi har fått slut på toapapper.|Jag har något jag måste berätta.|Kom hit, det finns gratis korv.|Jag sa ju att vi skulle ha svängt vänster.|Var det du som skickade bilden?|Det är bara en liten fläck.|Nu börjar det regna också.|Tre kronor för en påse?'.split('|');
export const FRASER3='Har du sett min andra strumpa|Jag tror vi har gått vilse|Det luktar bränt i köket|Kan någon öppna fönstret|Jag ville ju ha jordgubb|Vi ses utanför pizzerian|Var är fjärrkontrollen|Han ser ut som en potatis|Jag kommer om fem minuter|Min katt heter Göran|Hunden åt upp läxan|Sluta sjunga i duschen|Vem beställde ananas på pizzan|Det är fredag hela veckan|Jag klippte luggen själv|Kungen gillar korv med bröd'.split('|');
export const FEJK3='Norsk man byter namn till Wifi för att få bättre täckning|Forskare i Lund: måndagar är faktiskt längre|Kiruna inför siesta under polarnatten|Halmstad öppnar landets första rulltrappa för hundar|Ny lag: kaffe måste serveras innan möten får börja|Skåne ansöker om att få en egen tidszon|Museum i Falun visar tusen borttappade vantar i åtta våningar|Danska Tivoli inför karusell som bara går bakåt i tiden|Svensk kommun byter ut alla trafikljus mot vinkande pensionärer|Tåg till Göteborg kom fram en dag för tidigt|Gotlands får får egna id-kort|Finländsk by förbjuder småprat på torget'.split('|');

export const TRE3='Taylor Swift,Avicii,Robyn,Måns Zelmerlöw,Loreen,Gunde Svan,Mona Sahlin,Skalman,Bamse,Shrek,Homer Simpson,Mario,Pikachu,Barbie,Elvis Presley,Michael Jackson,Beyoncé,Leonardo DiCaprio,Mr Bean,James Bond,Sherlock Holmes,Dracula,Robin Hood,Napoleon,Einstein,Kleopatra,Gustav Vasa,Emil i Lönneberga,Karlsson på taket,Alfons Åberg,Ingvar Kamprad,Elon Musk,Carl von Linné,Stefan Löfven,Sarah Sjöström,Peter Forsberg,Charlotte Kalla,Björn Ulvaeus,Darth Vader,Gollum'.split(',');
