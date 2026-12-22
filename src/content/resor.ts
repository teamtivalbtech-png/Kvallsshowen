// Resorna i På spåret. Varje resa har en egen riktig video, egna ledtrådar och en egen följdfråga.
// v = filmbitar: 'id' eller 'id@från' eller 'id@från-till' i sekunder. Varje bit är granskad: ingen text i bild som avslöjar resmålet.
// Allt måste ligga inom filmens första minut, för mer än så lämnar YouTube inte alltid ut.
import {RESMAL,Mal} from './show';import {FOLJD} from './extra3';
type F=[string,string,string,string,string];export interface Resa extends Mal{v:string[];f:F}
/** Klipp till de resmål som redan fanns. */
const KLIPP:Record<string,string>={
'Paris':'8mf5prrubCM@24 FBjjYw-xcdg@15',
'London':'y1OCipyZefA@12 H7BsXfTJSWo',
'New York':'7HaJArMDKgI',
'Rom':'zStHx-JnC78 ytiM1nMv_xU@23',
'Stockholm':'RqJot54Vt1A@34 yzyvVGAG9K8@14',
'Göteborg':'ShvIOvicpzU JQXaHfHEdKk@34 qZww6qCUoCA',
'Malmö':'ub-wY0Ub5cg@14 zEbrjRHG2Bo@34',
'Visby':'_DzKo6QP9l8@5-38',
'Köpenhamn':'z9PYe3URvQM H97KKuNiCuQ@34',
'Berlin':'HyCjlqzQ3oc',
'Barcelona':'5LZfUPrha34@13 2x66bFZJfrM@12',
'Venedig':'Kij-amwkJns@24 cA1YiQU8WQk@24',
'Reykjavik':'cJ7ZGTL2ZtA eiED5cK5BPA',
'Sydney':'q21Kj-pxJW4@25 EvQSAc-bZ8U',
'Kairo':'9KdkBeJ_Fjg ZPJi_MOQICk',
'Rio de Janeiro':'_hWCN1yV9TY@12',
'Las Vegas':'WWIX44e-mJ4@18 LQVK1O0XDBo@12',
'Amsterdam':'Xuo4uCZxNrE iRS0QIXA4oA',
'Dubai':'hgaPH-AXya4@33 i9hsP_dLIaM@34',
'Aten':'1VAtLYqE3Sg',
'Los Angeles':'2zxYLKE8hnY@18',
'Åre':'TGcB5bEr0r0 1snuAFOxKl8',
'Istanbul':'XXba-D7DKWs RKIPWCWldzE@27',
'Pisa':'77YnKc_K81M@8',
'Oslo':'qxKol0SMEQs ibDQdhmETdQ@12',
'Uppsala':'u6nK415uca4@34 M8NhQboDw0c@26',
'Prag':'WiTXFbiuGI4@12 or44dKS6td4@15 0nh7zkq9JZ4@33',
'Tokyo':'8RMAtcN2atE@24 4A3CjPJaP78@18',
'Kiruna':'3kxVyAmfgWs gsUgdLKl2kk',
'Helsingfors':'iD24MmGgJmw aeYkb1QeTGI'};
const gamla:Resa[]=RESMAL.filter(m=>KLIPP[m.n]&&FOLJD[m.n]).map(m=>({...m,v:KLIPP[m.n].split(' '),f:FOLJD[m.n]}));
const alt=(n:string)=>{const m=RESMAL.find(x=>x.n===n)!;return{n,alt:m.alt,e:m.e}};
const R=(m:{n:string;alt?:string[];e:string},v:string,l:string,f:string):Resa=>({...m,v:v.split(' '),l:l.split('|') as any,f:f.split('|') as any});
const SF={n:'San Francisco',alt:['Frisco'],e:'🌁'},WI={n:'Wien',alt:['Vienna'],e:'🎻'},BU={n:'Budapest',e:'♨️'};
const nya:Resa[]=[
R({n:'Miami',e:'🌴'},'drt8bDQ49b4@21 xxQhPF2yquc@8','En affärskvinna, Julia Tuttle, räknas som stadens grundare.|Strax utanför börjar ett träsk fullt av alligatorer.|Hit flyttade Messi efter Paris.|Tv-spelet Vice City utspelar sig i en kopia av staden.|Storstaden i Florida med stranden South Beach.','Vad heter träsket utanför Miami?|Everglades|Okavango|Yosemite|Mojave'),
R(SF,'Uw2d52XQ1L8@25','En jordbävning förstörde det mesta av staden 1906.|På en ö i bukten låg ett fängelse som ingen skulle kunna rymma från.|Här dras spårvagnar uppför backarna med vajer.|Sommaren 1967 flockades hippies hit.|Staden med bron Golden Gate.','Vad heter fängelseön utanför San Francisco?|Alcatraz|Rikers Island|Robben Island|Ellis Island'),
R({n:'Chicago',e:'🌬️'},'kOMWAnxKq58@8 3ma3yXXc3V8@35','Stora delar av staden brann ner 1871.|Världens första skyskrapa sägs ha byggts här på 1880-talet.|Al Capone styrde den undre världen här.|Michael Jordan spelade för stadens Bulls.|Storstaden vid Michigansjön.','Vilket smeknamn har Chicago?|The Windy City|The Big Apple|Sin City|The Golden City'),
R({n:'Hongkong',alt:['Hong Kong'],e:'🐉'},'arbVnYJfZLU@20 9OF3EDixuG0','Namnet betyder ungefär doftande hamn.|Staden var brittisk i över 150 år.|Bruce Lee växte upp här.|Få städer i världen har så många skyskrapor.|Storstaden vid Kinas sydkust.','Vilket år lämnade britterna tillbaka Hongkong?|1997|1987|2007|1967'),
R({n:'Bangkok',e:'🛺'},'4BmxX6Ipxpo@32 tw2C-XBM69M','Stadens fullständiga namn är över 160 bokstäver långt.|Ryggsäcksresenärer samlas på Khao San Road.|I Baksmällan 2 vaknar gänget upp här.|En jättelik gyllene Buddha ligger ner i ett av templen.|Huvudstaden i Thailand.','Vad heter Thailands mest kända nudelrätt?|Pad thai|Ramen|Pho|Laksa'),
R(WI,'h2I_sThc5g4@34 gtZSt4dp5TU','Sigmund Freud hade sin mottagning här.|Ett pariserhjul från 1897 snurrar fortfarande.|Hotell Sacher är känt för sin chokladtårta.|Både Mozart och Beethoven bodde här.|Huvudstaden i Österrike.','Vad heter det stora slottet i Wien?|Schönbrunn|Versailles|Sanssouci|Neuschwanstein'),
R(BU,'bgJA1LWV9yI@8','Kuben som man vrider på uppfanns här på 70-talet.|Fram till 1873 var det två olika städer.|Här spelar man schack i varma bad utomhus.|Parlamentet vid floden är ett av världens största.|Huvudstaden i Ungern.','Vilken flod rinner genom Budapest?|Donau|Moldau|Elbe|Rhen'),
R({n:'Dublin',e:'🍀'},'hAf9fOnKK80 r5GSFhW3q40@22 yh5qgp_l2pw','Namnet betyder ungefär svart tjärn.|Vikingar slog sig ner här på 800-talet.|Sångaren Bono kommer härifrån.|Här har man bryggt Guinness sedan 1759.|Huvudstaden i Irland.','När firar man St Patricks dag i Dublin?|17 mars|1 april|4 juli|31 oktober'),
R({n:'Madrid',e:'💃'},'Msf7weaGrZE C911U_Fo-QU@24','Det är en av Europas högst belägna huvudstäder.|Stadens symbol är en björn vid ett träd.|Picassos Guernica hänger på ett museum här.|Real spelar på Bernabéu.|Huvudstaden i Spanien.','Vad heter det kända konstmuseet i Madrid?|Prado|Louvren|Uffizierna|Rijksmuseum'),
// Andra resan till samma stad: ny video, nya ledtrådar.
R(alt('Paris'),'AdqE7mFQ7Y4@32 nqWtGWymV6c@32 f5tp8tqM5UM@30','Folket stormade ett fängelse här den 14 juli 1789.|Vid OS här år 1900 fick kvinnor tävla för första gången.|Ringaren Quasimodo bodde i stadens katedral.|Disneyland ligger en kort tågresa härifrån.|Kärlekens stad vid floden Seine.','Vad heter den stora paradgatan i Paris?|Champs-Élysées|Via Veneto|La Rambla|Regent Street'),
R(alt('London'),'9gmsUF3wpGM@23 WCysdh-O8qw','En man försökte spränga parlamentet 1605, och det firas än.|En berömd detektiv bodde på Baker Street.|Ett stort pariserhjul står vid floden sedan år 2000.|Här slår Big Ben.|Huvudstaden vid Themsen.','Vad heter det stora pariserhjulet i London?|London Eye|Big Wheel|Thames Ring|Sky Circle'),
R(alt('New York'),'_K23dlJAE4w@30 dDr2Jr2SHOo@20-40','Börsen kraschade här 1929.|King Kong klättrade på en skyskrapa här.|På nyårsafton sänks en lysande kula över folkmassan.|Här ligger Brooklyn, Bronx och Queens.|Staden som kallas Det stora äpplet.','Vad heter New Yorks kända teatergata?|Broadway|The Strip|Sunset Boulevard|Abbey Road'),
R(alt('Rom'),'ebxiasWyeBw@20','Julius Caesar mördades här.|Audrey Hepburn åkte vespa genom staden på film.|Man hittar Spanska trappan här, fast det inte är Spanien.|Gladiatorerna slogs på Colosseum.|Huvudstaden i Italien.','Vad heter det lilla landet inne i Rom?|Vatikanstaten|San Marino|Monaco|Andorra'),
R(alt('Stockholm'),'2PXikgBStlU@14','Sommar-OS hölls här 1912.|ABBA har ett eget museum i staden.|Den byggdes på fjorton öar.|Gröna Lund och Skansen ligger på samma ö.|Sveriges huvudstad.','Vilken ö ligger Skansen på?|Djurgården|Södermalm|Lidingö|Kungsholmen'),
R(alt('Göteborg'),'QdDEkJ5dyRE _BfLBEHD5zU@23 BsuIhoK-7x4@18','Gustav den andre Adolf grundade staden 1621.|Volvo har sitt huvudkontor här.|Håkan Hellström sjunger gärna om staden.|Way Out West hålls här varje sommar.|Staden där Göta älv når havet.','Vad heter Göteborgs stora utomhusarena?|Ullevi|Friends Arena|Globen|Eleda Stadion'),
R(alt('Malmö'),'jhj0TUYOoy8 a_EgsazPA2Y@13','Eurovision hölls här både 2013 och 2024.|Västra hamnen var en gång ett stort varv.|Falafel räknas nästan som stadens egen rätt.|Fotbollslaget spelar i himmelsblått.|Den största staden i Skåne.','Vad heter vattnet mellan Malmö och Köpenhamn?|Öresund|Kalmarsund|Stora Bält|Skagerrak'),
R(alt('Uppsala'),'aVh_jTIP2cE@10 Ar8PGSreEbA','Tre stora gravhögar från järnåldern ligger strax norr om staden.|Anders Celsius var professor här.|Gustav Vasa ligger begravd i domkyrkan.|Valborg börjar redan till frukost.|Studentstaden vid Fyrisån.','Vad är Anders Celsius känd för?|En temperaturskala|Dynamiten|Blixtlåset|Skiftnyckeln'),
R(alt('Visby'),'wRACOli4UBc@15 eiF3_oknMII@6','Tv-serien om Pippi Långstrump spelades delvis in här.|Ruiner av medeltida kyrkor står mitt i stan.|Varje augusti fylls gatorna av riddare.|Färjan hit går från Nynäshamn.|Den största staden på Gotland.','Vad kallas de höga stenarna på Gotlands stränder?|Raukar|Bautastenar|Kummel|Stalaktiter'),
R(alt('Oslo'),'m99dw-oTlF8@7','Vinter-OS hölls här 1952.|Bandet bakom Take On Me kommer härifrån.|I en park står över 200 statyer, och en är en arg unge.|Stadens skidbacke för hopp syns på långt håll.|Norges största stad.','Vad heter hoppbacken i Oslo?|Holmenkollen|Lugnet|Vikersund|Granåsen'),
R(alt('Reykjavik'),'QDDkZI4jfvA EmpZH4a9WAs@24','1986 möttes Reagan och Gorbatjov här.|Ett berömt VM i schack spelades här 1972.|Kyrkan mitt i staden liknar stelnad lava.|Härifrån åker många ut för att se gejsrar.|Huvudstaden på Island.','Vilket språk talar man i Reykjavik?|Isländska|Norska|Danska|Färöiska'),
R(alt('Berlin'),'1wy3j0FG4So@6 CYPdQd12048','David Bowie bodde här på 70-talet.|Parlamentet har en stor kupol av glas.|Ett tv-torn från DDR-tiden syns från nästan hela stan.|Fyra hästar i koppar står ovanpå stadens mest kända port.|Tysklands största stad.','Vilket år föll muren i Berlin?|1989|1979|1991|1968'),
R(alt('Barcelona'),'jDvJoOgH3Zk@26 2x66bFZJfrM@12','Freddie Mercury sjöng en duett med stadens namn.|I Park Güell sitter man på en lång bänk av mosaik.|Romanen Vindens skugga utspelar sig här.|Lamine Yamal slog igenom i stadens lag.|Staden med kyrkan Sagrada Família.','Vad heter den stora fotbollsarenan i Barcelona?|Camp Nou|Bernabéu|Mestalla|San Siro'),
R(alt('Amsterdam'),'ZKRCHF9CJC4@10 bUuxOVfcyqM R4LNKsY6Wjk@15','Rembrandts Nattvakten hänger här.|Många av husen är smala och lutar framåt.|Varje oktober fylls stan av diskjockeyer från hela världen.|Kanalerna ligger i halvcirklar.|Den största staden i Nederländerna.','Vilken blomma är Nederländerna mest kända för?|Tulpanen|Rosen|Solrosen|Orkidén'),
R(alt('Venedig'),'cA1YiQU8WQk@14 RukPxi7iWnE@22','Marco Polo kom härifrån.|Filmfestivalen här delar ut Guldlejonet.|Vissa dagar får dagsturister betala inträde till staden.|Suckarnas bro leder till det gamla fängelset.|Den bilfria staden, byggd på över hundra öar.','Vad heter Venedigs stora kanal?|Canal Grande|Suezkanalen|Göta kanal|Canal du Midi'),
R(alt('Pisa'),'AM4fy6uVXNU@18','På 1000-talet var staden en stormakt till havs.|Universitetet här är från 1343.|Floden Arno rinner genom staden.|Det stora torget kallas Miraklernas torg.|Staden med det lutande tornet.','Vilken region ligger Pisa i?|Toscana|Sicilien|Piemonte|Veneto'),
R(alt('Sydney'),'wMu6Va5PhGY@42 u084OpLn2Ps@38','Nemo hamnar i ett akvarium hos en tandläkare här.|Sommar-OS hölls här år 2000.|En dansk arkitekt ritade stadens mest kända byggnad.|Surfarna samlas på Bondi Beach.|Den mest kända staden i Australien.','Vilket djur finns på Australiens riksvapen?|Kängurun|Koalan|Krokodilen|Vombaten'),
R(alt('Kairo'),'75eBxuKTcaU@41 9KdkBeJ_Fjg@30','2021 kördes mumier i parad genom staden.|Ett av världens äldsta universitet, al-Azhar, ligger här.|Det är den största staden i arabvärlden.|Tutankhamuns guldmask finns att se här.|Huvudstaden i Egypten.','Vilken flod rinner genom Kairo?|Nilen|Eufrat|Kongo|Tigris'),
R(alt('Rio de Janeiro'),'l8geG89VAMY@22 FQV_HOr5rik@15','I början av 1800-talet styrdes hela Portugal härifrån.|Sommar-OS hölls här 2016.|Fotbollsarenan heter Maracanã.|Stranden Copacabana är fyra kilometer lång.|Staden med den stora Kristusstatyn.','Vilket språk talar man i Rio de Janeiro?|Portugisiska|Spanska|Franska|Italienska'),
R(alt('Las Vegas'),'bHRoIbxHAoU@31 5g38GNcerTw@39','På 50-talet kunde turister se atombombsprov härifrån.|Ett jättelikt klot av skärmar öppnade här 2023.|Här finns kopior av både Eiffeltornet och en pyramid.|Fontänerna framför Bellagio dansar till musik.|Den största staden i Nevada.','Vad heter det stora klotet av skärmar i Las Vegas?|Sphere|Globe|The Orb|Planet'),
R(alt('Los Angeles'),'2zxYLKE8hnY@18 9m0bC07LA64@39','Sommar-OS hålls här 2028.|Basketlaget Lakers spelar här.|La La Land utspelar sig i staden.|Beverly Hills ligger alldeles intill.|Filmstaden i Kalifornien.','Vad kallas trottoaren med kändisarnas stjärnor?|Walk of Fame|Star Street|Hall of Fame|Broadway'),
R(alt('Aten'),'q9LaKRF2Azg','OS kom tillbaka hit 2004.|Platon startade sin skola här.|Staden är uppkallad efter vishetens gudinna.|Från hamnen Pireus går färjorna ut till öarna.|Huvudstaden i Grekland.','Vilken gudinna är Aten uppkallad efter?|Athena|Afrodite|Hera|Artemis'),
R(alt('Åre'),'1nbNp4zLd4s KIEUQgrtvN0@36','En bergbana från 1910 rullar fortfarande här.|På sommaren springer folk maraton på fjället.|Byn ligger vid en sjö som heter nästan samma sak.|Hit åker många på sportlovet för att åka skidor.|Jämtlands största skidort.','Vad kallas festen efter skidåkningen?|After ski|Före ski|Ski in|Snöfest'),
R(SF,'PGMu_Z89Ao8','Levi Strauss sålde sina byxor här på 1800-talet.|Regnbågsflaggan visades för första gången här 1978.|Dimman är så vanlig att den fått ett namn, Karl.|Lombard Street kallas världens krokigaste gata.|Storstaden norr om Silicon Valley.','Vilken färg har bron Golden Gate?|Orangeröd|Grön|Blå|Svart'),
R(WI,'gtZSt4dp5TU','Nyårskonserten härifrån sänds i tv över hela världen.|Här dansar vita hästar i Spanska ridskolan.|Målningen Kyssen av Klimt hänger här.|En panerad kalvrätt har fått namn efter staden.|Valsens stad vid Donau.','Vem skrev valsen An der schönen blauen Donau?|Johann Strauss|Mozart|Beethoven|Bach'),
R(BU,'Uxa2RKq1IMw@34 o-pxbmKCRwA@12','Formel 1 körs strax utanför staden.|Festivalen Sziget hålls på en ö i floden.|Här finns en av Europas äldsta tunnelbanor.|Fyra lejon av sten vaktar Kedjebron.|Huvudstaden där man äter gulasch.','Vilket språk talar man i Budapest?|Ungerska|Rumänska|Tjeckiska|Slovakiska'),
];
export const RESOR:Resa[]=[...gamla,...nya];
