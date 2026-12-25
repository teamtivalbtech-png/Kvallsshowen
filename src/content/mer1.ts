// Fler frågor och fakta till alla frågespel. Rad: fråga|rätt|fel|fel|fel, under sin kategori.
const R:Record<string,string>={
'Sverige':`Vilken sjö ligger Östersund vid?|Storsjön|Siljan|Mälaren|Hjälmaren
Vilket landskap ligger Falun i?|Dalarna|Gästrikland|Värmland|Närke
I vilken stad ligger Astrid Lindgrens Värld?|Vimmerby|Eksjö|Kalmar|Nässjö
Vilken ö når man via en bro från Kalmar?|Öland|Gotland|Orust|Ven
Vilket djurs huvud finns på Skånes vapen?|Grip|Älg|Lejon|Björn
Vilken stad är känd för sina polkagrisar?|Gränna|Vadstena|Ystad|Mora
I vilket landskap ligger Glasriket?|Småland|Skåne|Värmland|Dalarna
Vilken sjö ligger Mora vid?|Siljan|Vänern|Storsjön|Runn
Vilket är Sveriges minsta landskap till ytan?|Öland|Blekinge|Närke|Gotland
Vad heter Sveriges sydligaste udde?|Smygehuk|Falsterbo|Kullaberg|Sandhammaren
Vilken stad ligger Kolmårdens djurpark närmast?|Norrköping|Nyköping|Örebro|Västerås
Vad heter slottet där kungen och drottningen bor?|Drottningholm|Gripsholm|Kalmar slott|Solliden
Vilken färg har den klassiska dalahästen?|Röd|Blå|Grön|Svart
Vilken stad har en domkyrka med ett känt astronomiskt ur?|Lund|Karlstad|Luleå|Växjö`,
'Mat & dryck':`Vad är huvudingrediensen i tzatziki?|Yoghurt|Majonnäs|Ricotta|Kokosmjölk
Vilket land kommer nudelsoppan pho från?|Vietnam|Thailand|Kina|Japan
Vilka nötter används i klassisk pesto?|Pinjenötter|Cashewnötter|Valnötter|Jordnötter
Vad kallas skivad rå fisk utan ris i Japan?|Sashimi|Nigiri|Maki|Tempura
Vilken krydda är dyrast i världen?|Saffran|Vanilj|Kardemumma|Kanel
Vilken frukt blir russin när den torkas?|Vindruva|Plommon|Fikon|Dadel
Vilken dryck gör en Negroni röd?|Campari|Grenadin|Tranbärsjuice|Rödvin
Vilken sprit finns i en Espresso Martini?|Vodka|Rom|Gin|Tequila
Vilken ost används i tiramisu?|Mascarpone|Ricotta|Mozzarella|Feta
Vilken ost hör till en grekisk sallad?|Feta|Halloumi|Brie|Parmesan
Vad heter den koreanska rätten med jäst kål?|Kimchi|Bibimbap|Bulgogi|Tteokbokki
Vilket indiskt bröd bakas i tandoorugn?|Naan|Pita|Focaccia|Tortilla
Vilken pasta ser ut som små fjärilar?|Farfalle|Penne|Fusilli|Rigatoni
Vilken spansk stad förknippas mest med paella?|Valencia|Madrid|Bilbao|Granada
Vilken sprit finns i en Piña Colada?|Rom|Vodka|Gin|Tequila
Vilken grönsak får ögonen att tåras när man hackar den?|Lök|Gurka|Morot|Paprika`,
'Sport':`Hur många poäng ger en touchdown i amerikansk fotboll?|6|3|5|10
Hur många set måste en herre vinna i en match i Wimbledon?|3|2|4|5
Vilken sport tävlar man i under Tour de Ski?|Längdskidor|Alpint|Backhoppning|Skidskytte
Vilken sport tävlar systrarna Hanna och Elvira Öberg i?|Skidskytte|Längdskidor|Alpint|Simning
I vilken sport gör man en slam dunk?|Basket|Volleyboll|Handboll|Vattenpolo
Vad kallas det när man fäller alla käglor med första klotet?|Strike|Split|Spare|Hattrick
Vilket underlag spelas Franska öppna i tennis på?|Grus|Gräs|Parkett|Konstgräs
Vilket lag har Camp Nou som hemmaplan?|Barcelona|Real Madrid|Valencia|Sevilla
Vem har världsrekordet på 100 meter för herrar?|Usain Bolt|Carl Lewis|Tyson Gay|Noah Lyles
Hur mycket väger herrarnas kula i kulstötning?|7,26 kg|4 kg|5,5 kg|9,5 kg
Vad heter Sveriges högsta hockeyliga för herrar?|SHL|NHL|KHL|DEL
I vilket land uppstod sumobrottning?|Japan|Kina|Mongoliet|Sydkorea
Vilken färg har ledartröjan i Tour de France?|Gul|Grön|Röd|Vit
I vilken sport tävlar man i kategorierna värja, florett och sabel?|Fäktning|Judo|Ridsport|Bågskytte`,
'Vetenskap':`Vad kallas läran om svampar?|Mykologi|Entomologi|Zoologi|Geologi
Vad kallas det när en vätska blir gas?|Avdunstning|Kondensation|Stelning|Smältning
Vid hur många grader Fahrenheit fryser vatten?|32|0|100|12
Vilken kraft håller oss kvar på jorden?|Gravitation|Magnetism|Friktion|Elektricitet
I vilken enhet mäter man elektrisk spänning?|Volt|Watt|Ampere|Ohm
I vilken enhet mäter man kraft?|Newton|Joule|Pascal|Kelvin
Vad står bokstaven O för i kemin?|Syre|Guld|Osmium|Väte
Vad kallas ett djur som bara äter växter?|Herbivor|Karnivor|Omnivor|Parasit
Vem skrev boken Om arternas uppkomst?|Charles Darwin|Isaac Newton|Gregor Mendel|Carl von Linné
Vem upptäckte radium tillsammans med sin man?|Marie Curie|Ada Lovelace|Rosalind Franklin|Jane Goodall
Vilken stor galax ligger närmast Vintergatan?|Andromeda|Orion|Sirius|Sombrerogalaxen
Vad kallas jordens yttersta skal?|Jordskorpan|Manteln|Kärnan|Magman
Hur lång tid tar solens ljus att nå jorden?|Cirka 8 minuter|Cirka 1 sekund|Cirka 1 timme|Cirka 1 dygn
Vilket rymdteleskop sköts upp på juldagen 2021?|James Webb|Hubble|Kepler|Spitzer`,
'00-talsbarn':`Vilken färg har Teletubbien Po?|Röd|Gul|Grön|Lila
Vad hette musikspelaren som Apple släppte 2001?|iPod|Walkman|Zune|iPad
Vilken är Ash Ketchums trogna Pokémon?|Pikachu|Charizard|Eevee|Mew
På vilken ögrupp utspelar sig Lilo & Stitch?|Hawaii|Fiji|Bahamas|Kanarieöarna
Vad heter gubben som bor med katten Findus?|Pettson|Alfons|Karlsson|Gustavsson
Vad heter Harry Potters rödhåriga bästa vän?|Ron Weasley|Neville Longbottom|Draco Malfoy|Cedric Diggory
Vad är en horrokrux i Harry Potter?|Ett föremål med en bit av en själ|En flygande kvast|En trolldryck|Ett skolämne
Vad heter sporten man spelar på kvast i Harry Potter?|Quidditch|Krocket|Trollboll|Snapp
Vad heter smurfarnas fiende?|Gargamel|Jafar|Kapten Krok|Doktor Eggman
Vilket spel tränade hjärnan på Nintendo DS?|Brain Training|Nintendogs|Mario Kart DS|Cooking Mama`,
'Internet & memes':`Vad betyder "GOAT" på nätet?|Den bästa genom tiderna|En envis person|En dålig spelare|Någon som är rädd
Vad betyder "TL;DR"?|För långt, läste inte|Prata senare|Ta det lugnt|Skriv till mig
Vad betyder "IRL"?|I verkliga livet|Jag är ledsen|I rätt läge|Internet är långsamt
Vad betyder "AFK"?|Inte vid datorn just nu|Alla får komma|Arg för kvällen|Appen funkar knappt
Vad betyder "brb"?|Strax tillbaka|Bra, riktigt bra|Bara roligt|Bröder för livet
Vad betyder "no cap"?|Jag ljuger inte|Ingen mössa inomhus|Jag är pank|Det är gratis
Vad är en "NPC" i ett spel?|En figur som datorn styr|En fuskare|En ny spelare|Ett hemligt vapen
Vilket företag äger YouTube?|Google|Meta|Amazon|Microsoft
Vilket företag äger Instagram?|Meta|Google|Apple|ByteDance
Vilken färg har Snapchats logga?|Gul|Blå|Rosa|Grön
Vad betyder "DM"?|Direktmeddelande|Dagens meme|Dubbelt mejl|Dold mapp
Vad är phishing?|Att lura av folk uppgifter|Att ladda ner film|Att spela online|Att radera kommentarer
Vad kallas trådarna på Reddit?|Subreddits|Hashtags|Kanaler|Servrar`,
'Reality & kändis':`I vilket program lever deltagarna som på en gammal bondgård?|Farmen|Robinson|Big Brother|Paradise Hotel
I vilket program tävlar amatörer i bakning i ett tält?|Hela Sverige bakar|Sveriges mästerkock|Halv åtta hos mig|Kockarnas kamp
I vilket program bjuder främlingar varandra på middag?|Halv åtta hos mig|Hela Sverige bakar|Kockarnas kamp|Bytt är bytt
I vilket program söker entreprenörer pengar hos rika investerare?|Draknästet|Lyxfällan|Idol|Uppdrag granskning
I vilket program tolkar artister varandras låtar på Gotland?|Så mycket bättre|Allsång på Skansen|Idol|Talang
I vilket program sjunger kändisar gömda i stora dräkter?|Masked Singer|Talang|Let's Dance|Körslaget
Vad släcks när någon röstas ut i Robinson?|En fackla|En lykta|En strålkastare|Ett ljus i en ring
Vem i familjen Kardashian var gift med Kanye West?|Kim|Khloé|Kourtney|Kris
Vad heter sångaren i Coldplay?|Chris Martin|Adam Levine|Bono|Thom Yorke
Vem är Beyoncé gift med?|Jay-Z|Drake|Usher|Pharrell Williams
Vem är pappa till Miley Cyrus?|Billy Ray Cyrus|Garth Brooks|Kenny Rogers|Tim McGraw
Vilket program hjälper folk som har tappat kollen på ekonomin?|Lyxfällan|Draknästet|Arga snickaren|Hem till gården`,
'Gaming':`Vad heter den gröna dinosaurien i Mario-spelen?|Yoshi|Bowser|Toad|Wario
Vad heter apan som kastar tunnor på Mario?|Donkey Kong|Diddy Kong|King Kong|Bobo
I vilket spel jagas man av spökena Blinky, Pinky och Inky?|Pac-Man|Space Invaders|Tetris|Luigi's Mansion
Vad bygger man portalen till Nether av i Minecraft?|Obsidian|Diamant|Guld|Sten
I vilket spel spelar man en gås som retas med en hel by?|Untitled Goose Game|Goat Simulator|Duck Hunt|Stray
Vilket företag gör PlayStation?|Sony|Nintendo|Microsoft|Sega
Vilken studio ligger bakom GTA-spelen?|Rockstar Games|Ubisoft|Valve|Naughty Dog
Vilket företag driver spelbutiken Steam?|Valve|Epic Games|Sony|Activision
I vilket spel lånar man pengar av Tom Nook?|Animal Crossing|Stardew Valley|The Sims|Harvest Moon
I vilket spel driver man en gård i Pelican Town?|Stardew Valley|Animal Crossing|FarmVille|Minecraft
Vilket svenskt företag gör Crusader Kings?|Paradox|DICE|King|Mojang
Vilket vikingaspel från Skövde blev en succé 2021?|Valheim|God of War|Skyrim|Rust
Vilken svensk studio gjorde It Takes Two?|Hazelight|DICE|Mojang|Paradox
Vad samlar Sonic på?|Ringar|Mynt|Stjärnor|Bananer`,
'Film & serier 2.0':`Vad heter skolan i serien Wednesday?|Nevermore|Hogwarts|Hillerska|Westerberg High
I vilken stad utspelar sig Peaky Blinders?|Birmingham|Manchester|London|Liverpool
Vad heter familjen i serien Succession?|Roy|Soprano|Shelby|Carrington
Vem spelar Deadpool?|Ryan Reynolds|Chris Evans|Hugh Jackman|Tom Holland
Vad heter stambaren i How I Met Your Mother?|MacLaren's|Central Perk|Moe's|Cheers
Vad heter de små gula figurerna i Dumma mej?|Minioner|Smurfar|Teletubbies|Gremlins
Vem regisserade Triangle of Sadness?|Ruben Östlund|Lukas Moodysson|Roy Andersson|Tomas Alfredson
Vilken svensk film handlar om en pojke och en vampyr i Blackeberg?|Låt den rätte komma in|Gräns|Fucking Åmål|Midsommar
Vad heter den stora dockan i Squid Game?|Young-hee|Gi-hun|Sae-byeok|Ji-yeong
Vad jobbar Emily med i Emily in Paris?|Marknadsföring|Matlagning|Balett|Juridik`,
'Film & TV':`Vem regisserade Inception?|Christopher Nolan|Ridley Scott|David Fincher|Tim Burton
Vad heter Homer Simpsons stambar?|Moe's|Central Perk|MacLaren's|Cheers
Vad heter den grå trollkarlen i Sagan om ringen?|Gandalf|Saruman|Dumbledore|Elrond
Vilket djur är Paddington?|Björn|Katt|Räv|Grävling
Vem spelar Harry Potter i filmerna?|Daniel Radcliffe|Rupert Grint|Elijah Wood|Tom Felton
Vem spelar Hermione i Harry Potter?|Emma Watson|Emma Stone|Emma Roberts|Keira Knightley
Vem gör Åsnans röst i Shrek på engelska?|Eddie Murphy|Will Smith|Chris Rock|Jim Carrey
Vilken film fick elva Oscars 2004?|Sagan om konungens återkomst|Gladiator|Chicago|The Aviator
Vem regisserade Fucking Åmål?|Lukas Moodysson|Colin Nutley|Lasse Hallström|Kay Pollak
Vem spelar Captain Jack Sparrow?|Johnny Depp|Orlando Bloom|Brad Pitt|Geoffrey Rush
Vad heter den onda dockan i skräckfilmerna från 1988 och framåt?|Chucky|Annabelle|Pinocchio|Jigsaw
Vilken färg har E.T:s lysande finger?|Röd|Blå|Grön|Vit`,
'Fest & vuxenliv':`Hur gammal måste man vara för att köpa folköl i butik?|18|16|20|21
Vilken tid måste Systembolaget senast stänga på lördagar?|Klockan 15|Klockan 13|Klockan 17|Klockan 18
Vad kallas en alkoholfri drink?|Mocktail|Shot|Spritzer|Highball
Vad säger man i Tyskland när man skålar?|Prost|Salud|Cheers|Santé
Vad säger man i Spanien när man skålar?|Salud|Prost|Cin cin|Kippis
Vad är en Irish coffee?|Kaffe med whiskey och grädde|Kaffe med gin|Te med rom|Kaffe med Guinness
Hur lång uppsägningstid har man normalt på en hyresrätt?|3 månader|1 månad|6 månader|2 veckor
Vad är ett lånelöfte?|Besked om hur mycket banken lånar ut|En räkning|Ett kontrakt med grannen|Ett löfte att inte låna
Vad betyder det att amortera?|Betala av på ett lån|Ta ett nytt lån|Spara i fonder|Höja räntan
Vad kallas det att gå mellan många krogar samma kväll?|Krogrunda|Maraton|Nattvandring|Stafett`,
'Världen':`Vad heter Portugals huvudstad?|Lissabon|Porto|Madrid|Faro
Vad heter Ungerns huvudstad?|Budapest|Bukarest|Bratislava|Belgrad
Vad heter Irlands huvudstad?|Dublin|Belfast|Cork|Edinburgh
Vad heter Kenyas huvudstad?|Nairobi|Mombasa|Kampala|Lagos
Vad heter Argentinas huvudstad?|Buenos Aires|Santiago|Montevideo|Lima
Vad heter Nya Zeelands huvudstad?|Wellington|Auckland|Christchurch|Sydney
Vad heter Marockos huvudstad?|Rabat|Marrakech|Casablanca|Tunis
Vad heter Vietnams huvudstad?|Hanoi|Ho Chi Minh-staden|Bangkok|Manila
Vilken flod rinner genom Kairo?|Nilen|Eufrat|Kongofloden|Niger
Vilken flod rinner genom Wien och Budapest?|Donau|Rhen|Elbe|Volga
Vilken kanal förbinder Medelhavet med Röda havet?|Suezkanalen|Panamakanalen|Kielkanalen|Göta kanal
Vilket land har ett lönnlöv på flaggan?|Kanada|USA|Libanon|Nya Zeeland
I vilket land ligger Marrakech?|Marocko|Egypten|Tunisien|Turkiet
Vilket land tillhör Madeira?|Portugal|Spanien|Italien|Frankrike
I vilket land ligger ön Phuket?|Thailand|Indonesien|Filippinerna|Vietnam
Vilket språk talar man i Argentina?|Spanska|Portugisiska|Italienska|Argentinska`,
'Historia':`Vem var den första människan i rymden?|Jurij Gagarin|Neil Armstrong|Buzz Aldrin|Laika
Vilken kvinna flög först ensam över Atlanten?|Amelia Earhart|Marie Curie|Sally Ride|Elsa Andersson
Vilket folk byggde Machu Picchu?|Inkafolket|Aztekerna|Mayafolket|Vikingarna
Vad kallas pesten som nådde Sverige på 1300-talet?|Digerdöden|Spanska sjukan|Koleran|Smittkoppor
Vem ledde Sovjetunionen under andra världskriget?|Josef Stalin|Vladimir Lenin|Nikita Chrusjtjov|Michail Gorbatjov
Vem ledde Storbritannien under större delen av andra världskriget?|Winston Churchill|Margaret Thatcher|Tony Blair|Clement Attlee
Vilken drottning låg bakom Kalmarunionen?|Margareta|Kristina|Silvia|Lovisa Ulrika
Vem blev president i Sydafrika 1994?|Nelson Mandela|Desmond Tutu|Kofi Annan|F.W. de Klerk
Vem höll talet "I have a dream"?|Martin Luther King|Malcolm X|Barack Obama|John F. Kennedy
Vilken fransk drottning avrättades under revolutionen?|Marie-Antoinette|Jeanne d'Arc|Joséphine|Katarina av Medici
Vilket land gav Frihetsgudinnan till USA?|Frankrike|Storbritannien|Italien|Spanien
Vad kallas vikingarnas skrivtecken?|Runor|Hieroglyfer|Kilskrift|Streckkoder
Vilken vulkan begravde Pompeji?|Vesuvius|Etna|Stromboli|Hekla
På vilken ö i Mälaren låg vikingastaden Birka?|Björkö|Lovö|Ven|Selaön`,
'Djur & natur':`Vilken är världens största fisk?|Valhaj|Vithaj|Tonfisk|Svärdfisk
Vad kallas en rävunge?|Valp|Kid|Kalv|Killing
Vad kallas en hanget?|Bock|Galt|Hingst|Bagge
Vilken fågel kan flyga baklänges?|Kolibri|Svala|Örn|Mås
Vilken svamp kallas skogens guld?|Kantarell|Karljohan|Murkla|Champinjon
Vilket träd har vit stam med svarta fläckar?|Björk|Gran|Ek|Al
Vilken är Smålands landskapsblomma?|Linnea|Blåklint|Prästkrage|Liljekonvalj
Vilket djur bygger bo av vax?|Bi|Myra|Spindel|Geting
Vilket är världens högsta djur?|Giraff|Elefant|Struts|Kamel
Vad heter larven som blir en groda?|Grodyngel|Puppa|Nymf|Padda
Vilken fågel lägger sina ägg i andras bon?|Gök|Skata|Uggla|Svan`,
'Svenskt vardagsliv':`Hur många föräldradagar får man ut per barn?|480|240|365|600
Vilket datum är alla hjärtans dag?|14 februari|14 mars|1 februari|24 februari
Vad firar man den 30 april?|Valborg|Första maj|Nationaldagen|Mors dag
Vad kan man få rutavdrag för?|Städning i hemmet|Ny bil|Restaurangbesök|Flygresor
Vilken app använder de flesta för att legitimera sig?|BankID|Swish|Kivra|Snapchat
Vart går man med små barn för vaccination och vägning?|BVC|CSN|Komvux|Transportstyrelsen
Vad heter söndagen då man tänder fjärde ljuset?|Fjärde advent|Trettondagen|Annandagen|Påskdagen
Vad dansar man runt på julgransplundringen?|Granen|Bordet|Midsommarstången|Tomten
Vad heter tjänsten för digital post som många svenskar har?|Kivra|Klarna|Vinted|Tradera
Vilken månad brukar studenten springa ut?|Juni|Augusti|April|September`,
'Musik':`Vad hette sångaren i Queen?|Freddie Mercury|Brian May|Mick Jagger|David Bowie
Vilken artist släppte albumet 1989?|Taylor Swift|Adele|Katy Perry|Lady Gaga
Vilket land kommer Björk från?|Island|Norge|Finland|Färöarna
Vilket land kommer AC/DC från?|Australien|USA|Storbritannien|Kanada
Vem sjunger Rolling in the Deep?|Adele|Amy Winehouse|Duffy|Dua Lipa
Vem sjunger Shape of You?|Ed Sheeran|Justin Bieber|Shawn Mendes|Sam Smith
Vilket land kommer Daft Punk från?|Frankrike|Tyskland|Belgien|Schweiz
Vilken svensk har skrivit hits som ...Baby One More Time?|Max Martin|Avicii|RedOne|Björn Ulvaeus
Vad kallas delen som upprepas i en låt?|Refräng|Vers|Stick|Intro
Vilket instrument spelar man med stråke?|Fiol|Flöjt|Trumpet|Dragspel
Vilken grupp hade medlemmar med smeknamnen Scary och Posh?|Spice Girls|Destiny's Child|Pussycat Dolls|Little Mix
Vem kallas The King?|Elvis Presley|Frank Sinatra|Johnny Cash|Prince`,
'Musikhistoria':`Vem skrev De fyra årstiderna?|Vivaldi|Mozart|Bach|Chopin
Vem skrev operan Trollflöjten?|Mozart|Verdi|Wagner|Beethoven
Vilket band släppte The Dark Side of the Moon?|Pink Floyd|Led Zeppelin|The Doors|Genesis
Vem sjöng Purple Rain?|Prince|David Bowie|Stevie Wonder|Lionel Richie
Vilket band spelade Stairway to Heaven?|Led Zeppelin|Deep Purple|Black Sabbath|The Who
Vilken stil är Bob Marley känd för?|Reggae|Jazz|Disco|Country`,
'Företag & internet':`Vilket företag grundade Ruben Rausing?|Tetra Pak|Ericsson|Volvo|Electrolux
Vilket land kommer Adidas från?|Tyskland|USA|Italien|Frankrike
Vilket svenskt märke gör ryggsäcken Kånken?|Fjällräven|Haglöfs|Thule|Didriksons
Från vilket land kommer företaget som äger Volvo Cars?|Kina|Tyskland|USA|Indien
Vad sålde Amazon när företaget startade?|Böcker|Kläder|Datorer|Leksaker`,
'Spel':`Hur många pjäser har varje spelare i schack från start?|16|12|20|8
Vilken schackpjäs får hoppa över andra?|Springaren|Tornet|Löparen|Damen
Vilken gata är dyrast i svenska Monopol?|Norrmalmstorg|Centrum|Stureplan|Hamngatan
Hur många spader finns i en kortlek?|13|10|12|14
Vilken är den högsta handen i poker?|Royal straight flush|Fyrtal|Kåk|Färg
I vilket spel byter man får, tegel och malm?|Catan|Risk|Monopol|Cluedo
I vilket spel ska man lista ut vem som är mördaren?|Cluedo|Risk|Yatzy|Fia`,
'Blandat':`Vilket stjärntecken har den som är född 1 augusti?|Lejonet|Kräftan|Jungfrun|Vågen
Hur många år har man varit gift vid guldbröllop?|50|25|40|60
Vad kallas rädsla för trånga utrymmen?|Klaustrofobi|Agorafobi|Akrofobi|Araknofobi
Hur många karat är rent guld?|24|18|14|12
Vad gör Stålmannen svag?|Kryptonit|Silver|Eld|Vitlök
Vad kallas rädsla för spindlar?|Araknofobi|Klaustrofobi|Hydrofobi|Akrofobi
Hur många ögon har en vanlig tärning sammanlagt?|21|18|24|36
Vad kallas den som samlar på frimärken?|Filatelist|Numismatiker|Ornitolog|Arkeolog
Vilket ämne består en blyertspennas stift av?|Grafit|Bly|Kol och järn|Zink
Vad studerar en ornitolog?|Fåglar|Öron|Insekter|Fossil`,
'Geografi':`Vilken är världens största ö?|Grönland|Madagaskar|Island|Borneo
Vilket land har flest pyramider i världen?|Sudan|Egypten|Mexiko|Peru
Vilket hav ligger mellan Europa och Amerika?|Atlanten|Stilla havet|Indiska oceanen|Medelhavet
I vilken bergskedja ligger Mont Blanc?|Alperna|Pyrenéerna|Karpaterna|Anderna
Vilket land gränsar till Sverige, Norge och Ryssland?|Finland|Danmark|Estland|Lettland`,
'Språk & ord':`Vad betyder ordet eloge?|Beröm|Avsked|Klagomål|Böter
Vad betyder ordet pragmatisk?|Praktiskt inriktad|Väldigt trött|Överdrivet artig|Rik
Vad betyder ordet eufori?|Stark lyckokänsla|Djup sömn|Plötslig ilska|Hemlängtan
Vad heter hund på spanska?|Perro|Gato|Caballo|Pájaro
Vad betyder déjà vu ordagrant?|Redan sett|Vi ses snart|Gammal vän|En gång till
Vad betyder c'est la vie?|Sådant är livet|Var är vinet|Jag är vacker|Det är dyrt
Vad betyder hakuna matata?|Inga bekymmer|God morgon|Mitt lejon|Spring fort`,
'Bilar & teknik':`Vilket bilmärke har en stegrande häst som symbol?|Ferrari|Porsche|Lamborghini|Ford
Vilket bilmärke har fyra ringar som symbol?|Audi|BMW|Opel|Mercedes
Vilket märke gör bilmodellen Golf?|Volkswagen|Opel|Skoda|Toyota
Vilket märke gör sportbilen 911?|Porsche|Ferrari|Audi|BMW
Vilket land kommer Toyota från?|Japan|Sydkorea|Kina|Tyskland
Vilket djur finns på Lamborghinis märke?|Tjur|Häst|Lejon|Orm`,
'Konst & böcker':`Vem skrev Ondskan?|Jan Guillou|Henning Mankell|Leif GW Persson|Håkan Nesser
Vem skrev böckerna om Sherlock Holmes?|Arthur Conan Doyle|Agatha Christie|Charles Dickens|Edgar Allan Poe
Vem skrev Mordet på Orientexpressen?|Agatha Christie|Stephen King|Maria Lang|Dan Brown
Vem skrev boken 1984?|George Orwell|Aldous Huxley|Ernest Hemingway|Ray Bradbury
Vem målade Flicka med pärlörhänge?|Johannes Vermeer|Rembrandt|Claude Monet|Frida Kahlo
Vem skrev Frankenstein?|Mary Shelley|Bram Stoker|Jane Austen|Emily Brontë
Vem skrev skräckromanen Det?|Stephen King|Dean Koontz|John Ajvide Lindqvist|Dan Brown`,
'Kroppen & hälsa':`Vilket organ tillverkar insulin?|Bukspottkörteln|Levern|Njurarna|Magsäcken
Ungefär hur varm är en frisk kropp?|37 grader|35 grader|39 grader|41 grader
Vad arbetar en ortoped mest med?|Skelett och leder|Ögon|Tänder|Hjärnan
Vilken är kroppens tjockaste nerv?|Ischiasnerven|Synnerven|Hörselnerven|Armbågsnerven
Vad heter muskeln du andas med?|Diafragman|Biceps|Triceps|Vadmuskeln
Var i kroppen sitter hornhinnan?|I ögat|I örat|I foten|I näsan`,
'Mytologi & religion':`Vem är dödsrikets gud i grekisk mytologi?|Hades|Ares|Apollon|Hermes
Vem är romarnas krigsgud?|Mars|Jupiter|Neptunus|Merkurius
Hur många ben har Odens häst Sleipner?|8|4|6|3
Vem byggde arken i Bibeln?|Noa|Moses|Abraham|David
Vad heter fastemånaden i islam?|Ramadan|Hajj|Eid|Sabbat
Vad heter den judiska ljushögtiden i december?|Chanukka|Pesach|Purim|Sabbat
Vad har Medusa i stället för hår?|Ormar|Eld|Tång|Fjädrar
Vad heter ljusfesten inom hinduismen?|Diwali|Holi|Vesak|Ramadan
Vem är den listiga bråkstaken bland de nordiska gudarna?|Loke|Balder|Heimdall|Tyr`,
'Pengar & jobb':`Vem finns på den svenska 100-kronorssedeln?|Greta Garbo|Astrid Lindgren|Selma Lagerlöf|Jenny Lind
Vem finns på den svenska 50-kronorssedeln?|Evert Taube|Ingmar Bergman|Carl von Linné|Cornelis Vreeswijk
Vem finns på den svenska 500-kronorssedeln?|Birgit Nilsson|Greta Garbo|Kristina|Karin Boye
Vem finns på den svenska 1 000-kronorssedeln?|Dag Hammarskjöld|Gustav Vasa|Olof Palme|Alfred Nobel
Vad är en aktie?|En andel i ett företag|Ett lån till staten|En sorts skatt|Ett bankkonto
Vad kallas pengar man får ut på sina aktier varje år?|Utdelning|Amortering|Moms|Bidrag
Vad heter Polens valuta?|Zloty|Euro|Krona|Forint
Vad heter Indiens valuta?|Rupie|Yen|Baht|Yuan`
};
const q=(c:string,s:string)=>s.split('\n').map(l=>{const[q,a,...w]=l.split('|');return{cat:c,q,a,w}});
export const QUIZ5=Object.entries(R).flatMap(([c,s])=>q(c,s));
export const HARD5=q('Svårt',`Vilket år upplöstes unionen mellan Sverige och Norge?|1905|1814|1809|1918
Vilket år slöts westfaliska freden?|1648|1632|1618|1718
Vad heter huvudstaden i Kazakstan?|Astana|Almaty|Tasjkent|Bisjkek
Vad heter huvudstaden i Senegal?|Dakar|Abidjan|Accra|Bamako
Vilket grundämne har beteckningen Pb?|Bly|Platina|Fosfor|Palladium
Vilket grundämne har beteckningen Hg?|Kvicksilver|Silver|Helium|Hafnium
Vilket grundämne har beteckningen K?|Kalium|Krypton|Kalcium|Kol
Vilket grundämne har beteckningen Sn?|Tenn|Zink|Svavel|Antimon
Vem skrev Brott och straff?|Fjodor Dostojevskij|Lev Tolstoj|Anton Tjechov|Nikolaj Gogol
Vem skrev Hundra år av ensamhet?|Gabriel García Márquez|Pablo Neruda|Isabel Allende|Jorge Luis Borges
Vem komponerade operan Carmen?|Georges Bizet|Giuseppe Verdi|Giacomo Puccini|Richard Wagner
Vem komponerade Svansjön?|Pjotr Tjajkovskij|Igor Stravinskij|Frédéric Chopin|Sergej Prokofjev
Vem skrev Så talade Zarathustra?|Friedrich Nietzsche|Immanuel Kant|Sigmund Freud|Arthur Schopenhauer
Vad heter sundet mellan Asien och Nordamerika?|Berings sund|Magellans sund|Bosporen|Davis sund
Vilket är världens näst högsta berg?|K2|Kangchenjunga|Lhotse|Annapurna
Vilken är Europas längsta flod?|Volga|Donau|Rhen|Dnepr
Vilken svensk fick Nobels fredspris efter sin död?|Dag Hammarskjöld|Hjalmar Branting|Folke Bernadotte|Raoul Wallenberg
Vilket år infördes personnummer i Sverige?|1947|1921|1960|1975
Vad är SI-enheten för temperatur?|Kelvin|Celsius|Fahrenheit|Joule
Vilken är Medelhavets största ö?|Sicilien|Sardinien|Cypern|Kreta
Vilken är världens djupaste sjö?|Bajkalsjön|Tanganyikasjön|Kaspiska havet|Lake Superior
Vem målade Nattvakten?|Rembrandt|Johannes Vermeer|Peter Paul Rubens|Jan Steen
Vilket år kröntes Napoleon till kejsare?|1804|1789|1815|1799
Vilket ben heter tibia på latin?|Skenbenet|Lårbenet|Nyckelbenet|Bröstbenet
Vad heter C-vitamin på kemispråk?|Askorbinsyra|Citronsyra|Folsyra|Mjölksyra
Hur många sidor har en dodekaeder?|12|10|20|8
Vad är roten ur 144?|12|14|16|11
Vilket hav ligger mellan Italien och Kroatien?|Adriatiska havet|Egeiska havet|Joniska havet|Svarta havet
Vilken planet har månen Europa?|Jupiter|Saturnus|Neptunus|Mars
Vad heter Hamlets hemland?|Danmark|Norge|England|Skottland
Vem uppfann separatorn i Sverige på 1800-talet?|Gustaf de Laval|John Ericsson|L.M. Ericsson|Alfred Nobel
Vilket land hette Ceylon till 1972?|Sri Lanka|Myanmar|Bangladesh|Malaysia`);
export const NOS5=`Vad heter Hannah Montanas bästa väninna?|Lilly|Sharpay|Gabriella|Carly
Vilken tjej faller Troy för i High School Musical?|Gabriella|Sharpay|Taylor|Kelsi
Vad heter Sharpays bror i High School Musical?|Ryan|Chad|Troy|Zeke
Vad heter Carlys bästa vän i iCarly?|Sam|Lilly|Megan|Mandy
Vem fick alla som första vän på Myspace?|Tom|Mark|Bill|Steve
På vilken sajt "pokade" man varandra?|Facebook|Twitter|Myspace|YouTube
I vilken app flaxade en fågel mellan gröna rör?|Flappy Bird|Angry Birds|Doodle Jump|Temple Run
Vilken app hade en katt som härmade allt du sa?|Talking Tom|Nyan Cat|Pou|Hay Day
I vilken app hackade man frukt med fingret?|Fruit Ninja|Candy Crush|Cut the Rope|Bejeweled
I vilken app gav man godis till ett grönt monster?|Cut the Rope|Pou|Angry Birds|Fruit Ninja
Vad hette appen med filmer på sex sekunder?|Vine|Periscope|Musical.ly|Snapchat
Vilken app blev TikTok 2018?|Musical.ly|Vine|Dubsmash|Triller
På vilken sajt fick man anonyma frågor?|Ask.fm|Bilddagboken|Tumblr|Lunarstorm
Vad heter Eragons drake?|Saphira|Smaug|Norbert|Toothless
Vilket elevhem tillhör Draco Malfoy?|Slytherin|Ravenclaw|Gryffindor|Hufflepuff
Vad hette Disneytimmen på fredagarna i SVT?|Disneydags|Lilla Aktuellt|Hjärnkontoret|Bolibompa
Vad samlade lagen på i Fångarna på fortet för att öppna skattkammaren?|Nycklar|Flaggor|Kort|Medaljer
Vad var en Furby?|En pratande leksak|Ett godis|En mobil|En tv-kanal
Vilket företag gjorde Bionicle?|Lego|Mattel|Hasbro|Playmobil
Vad heter dockorna med stora läppar och extra stora huvuden?|Bratz|Barbie|Polly Pocket|My Scene
Vilka små djur med stora huvuden samlade man på?|Littlest Pet Shop|Furby|Bionicle|Beyblade
Vilket tuggummi rullade man ut som en tejp?|Hubba Bubba|Stimorol|V6|Extra
Vilket godis kommer ut ur en figurs hals?|Pez|Tic Tac|Dumle|Mentos
Vilket armband skulle ge bättre balans?|Power Balance|Livestrong|Silly Bandz|Loom Bands
Vad hette armbanden man gjorde av små gummisnoddar?|Loom Bands|Silly Bandz|Power Balance|Pandora
Vad heter skorna i skumplast med hål i?|Crocs|Heelys|Uggs|Converse
Vilken spelkonsol hade två skärmar?|Nintendo DS|PSP|Game Boy|Wii
Vad hette Sonys första bärbara spelkonsol?|PSP|Game Gear|Nintendo DS|N-Gage
Vilken svensk låt blev en dans med animefigurer på nätet?|Caramelldansen|Boten Anna|Popular|Cara Mia
Vilka vann Melodifestivalen 2007?|The Ark|Alcazar|BWO|E.M.D.
Vem vann Melodifestivalen 2009?|Malena Ernman|Sarah Dawn Finer|Agnes|Måns Zelmerlöw
Vem vann Melodifestivalen 2006?|Carola|Andreas Johnson|BWO|Linda Bengtzing
Vem vann Melodifestivalen 2005?|Martin Stenmarck|Nanne Grönvall|Shirley Clamp|Jimmy Jansson
Vem vann Idol 2009?|Erik Grönwall|Calle Kristiansson|Kevin Borg|Darin
Vilket spel följde med till Nintendo Wii?|Wii Sports|Mario Kart Wii|Just Dance|Wii Fit
Vad heter Nemos pappa på svenska?|Marvin|Marlon|Nils|Gill
Vad heter den glömska fisken i Hitta Nemo?|Doris|Nemo|Blåsa|Pärla
Vad heter mammuten i Ice Age?|Manny|Sid|Diego|Scrat
Vad heter sengångaren i Ice Age?|Sid|Manny|Diego|Buck
Vad heter lejonet i Madagaskar?|Alex|Marty|Melman|Julien
Vad heter Barbapapas fru?|Barbamamma|Barbafin|Barbaskön|Barbalala
Vilken julkalender gick på SVT 2003?|Håkan Bråkan|Mysteriet på Greveholm|Dieselråttor och sjömansmöss|En riktig jul
Vilken hund letar ledtrådar med Shaggy och Fred?|Scooby-Doo|Pluto|Snobben|Courage
Vilken färg har Pokémonen Bulbasaurs kropp mest?|Blågrön|Röd|Gul|Lila`;
export const TF5=`Flamingor blir rosa av det de äter|1
Honungsbin kan känna igen mänskliga ansikten|1
Ljus rör sig långsammare i vatten än i luft|1
Paris är huvudstad i Belgien|0
Vombatens bajs är kubformat|1
Ett år på Merkurius är kortare än ett år på jorden|1
Månen lyser med eget ljus|0
Ryssland och USA ligger mindre än en mil från varandra som närmast|1
Nintendo startade som ett företag som gjorde spelkort|1
Lego betyder "lek gott" på danska|1
Oxford University är äldre än aztekernas huvudstad|1
Kleopatra levde närmare månlandningen än bygget av Cheopspyramiden|1
En hink vatten släcker bäst en brand i frityrolja|0
Sverige har haft en kung som hette Karl XVII|0
Den svenska flaggan är blå med ett gult kors|1
Åland tillhör Sverige|0
Malmö har fler invånare än Göteborg|0
Mälaren är större än Vättern|0
Sverige har vunnit herrarnas fotbolls-VM en gång|0
Zlatan har spelat i Barcelona|1
En fotbollsmatch har tre perioder|0
En ishockeymatch har tre perioder|1
Curling har varit en gren på vinter-OS|1
Dragkamp har varit en OS-gren|1
Usain Bolt kommer från Jamaica|1
Vasaloppet går mellan Sälen och Mora|1
En golfboll har gropar för att flyga längre|1
Bruno Mars heter egentligen Bruno Mars|0
Lady Gaga har tagit sitt namn från en låt av Queen|1
Beatles kom från Manchester|0
ABBA:s namn kommer från medlemmarnas förnamn|1
Roxette kommer från Halmstad|1
Ace of Base är en norsk grupp|0
Eurovision har hållits i Malmö tre gånger|1
Titanic sjönk på sin andra resa|0
Den första Shrek-filmen fick en Oscar|1
Darth Vader säger "Luke, I am your father" ordagrant i filmen|0
Hogwarts Express går från King's Cross|1
Walt Disney ligger nedfryst i Kalifornien|0
Simpsons har sänts sedan 1989|1
Batman har superkrafter|0
Pumba i Lejonkungen är ett vårtsvin|1
Spindlar är insekter|0
En bläckfisk med åtta armar har ett skelett av ben|0
Pandor äter mest bambu|1
Isbjörnar bor på Sydpolen|0
Pingviner finns vilda på Nordpolen|0
Katter sover ofta mer än tolv timmar per dygn|1
Alla ormar är giftiga|0
Kaniner och harar är samma art|0
Humlor kan sticka|1
Jordgubben är botaniskt sett inget bär|1
Vitlök är släkt med lök|1
Vit choklad innehåller kakaomassa|0
Croissant betyder halvmåne på franska|1
Wasabi på sushirestauranger är ofta färgad pepparrot|1
Ketchup såldes en gång som medicin|1
Fanta uppfanns i Tyskland|1
Sushi betyder rå fisk|0
Guinness är en öl från Skottland|0
Glass kan göras med flytande kväve|1
Svenska kronan är knuten till euron med fast kurs|0
Swish ägs av svenska banker|1
Google hette från början BackRub|1
Emojin uppfanns i Japan|1
Den första iPhonen hade en appbutik från start|0
Bluetooth är uppkallat efter en dansk vikingakung|1
Wi-Fi uppfanns av Bill Gates|0
QR-koden kommer från Japan|1
En vuxen människas hjärna väger ungefär 1,4 kilo|1
Naglar fortsätter att växa efter döden|0
Öronen fortsätter att bli större hela livet|1
Bebisar har fler ben i kroppen än vuxna|1
Kinas flagga är röd med gula stjärnor|1
Vatikanstaten är världens minsta land|1
Antarktis räknas som världens största öken|1
Island har ingen egen armé|1
Finland har över två miljoner bastur|1
Sydney är Australiens huvudstad|0
Alaska köptes från Ryssland|1`;
export const TL5=`Digerdöden når Sverige|1350
Svenska Akademien grundas|1786
Systembolaget bildas|1955
Regelbundna tv-sändningar börjar i Sverige|1956
Robinson har premiär i Sverige|1997
Gröna Lund öppnar|1883
Skansen öppnar|1891
Liseberg öppnar|1923
Vasaskeppet bärgas|1961
Globen invigs|1989
Turning Torso invigs|2005
Eiffeltornet invigs|1889
Panamakanalen öppnar|1914
Empire State Building invigs|1931
Operahuset i Sydney invigs|1973
Rymdteleskopet Hubble skjuts upp|1990
Första människan i rymden|1961
Första hjärttransplantationen|1967
Fåret Dolly föds|1996
Telefonen patenteras|1876
Alfred Nobel får patent på dynamiten|1867
Coca-Cola säljs för första gången|1886
Första McDonald's öppnar i Sverige|1973
Barbie visas upp för första gången|1959
Rubiks kub uppfinns|1974
Super Mario Bros. släpps|1985
De första Pokémon-spelen släpps|1996
Första PlayStation släpps i Japan|1994
The Sims släpps|2000
World of Warcraft släpps|2004
Candy Crush Saga släpps till mobilen|2012
Första iPaden släpps|2010
Första iPoden släpps|2001
Netflix grundas|1997
Vänner har premiär|1994
Sista avsnittet av Vänner sänds|2004
Breaking Bad har premiär|2008
Thriller av Michael Jackson släpps|1982
...Baby One More Time släpps|1998
The Beatles splittras|1970
Zlatan gör cykelsparken mot England|2012
Sverige tar brons i fotbolls-VM för herrar|1994
Tre Kronor vinner OS-guld i Turin|2006
Nelson Mandela blir president|1994
Sovjetunionen upplöses|1991
Berlinmuren börjar byggas|1961
Carl XVI Gustaf blir kung|1973
Kungen och Silvia gifter sig|1976
Rökförbud på krogen i Sverige|2005
Samkönade par får gifta sig i Sverige|2009
Sommar-OS hålls i Stockholm|1912
Disneyland öppnar i Kalifornien|1955
Disneys Snövit har premiär|1937
Första James Bond-filmen har premiär|1962
Första King Kong-filmen har premiär|1933
Vesuvius begraver Pompeji|79
Dagens Nyheter grundas|1864
Unionen mellan Sverige och Norge upplöses|1905
Dödsstraffet i fredstid avskaffas i Sverige|1921
Svensk allmän folkpension beslutas|1913`;
export const CL5=`Hur många avsnitt har Game of Thrones?|73|avsnitt
Hur många avsnitt har Breaking Bad?|62|avsnitt
Hur många avsnitt har amerikanska The Office?|201|avsnitt
Hur många Bondfilmer finns till och med No Time to Die?|25|filmer
Hur många minuter lång är filmen Titanic ungefär?|194|minuter
Hur många meter hög är Globen?|85|m
Hur högt är det lutande tornet i Pisa ungefär?|56|m
Hur många trappsteg har Eiffeltornet hela vägen upp?|1665|trappsteg
Hur lång är Golden Gate-bron ungefär?|2737|m
Hur lång är Ölandsbron?|6072|m
Hur lång är Höga kusten-bron?|1867|m
Hur långt är Sverige från norr till söder?|1572|km
Hur långt var Vasaskeppet ungefär?|69|m
Hur många dagar tar det för Mars att gå runt solen?|687|dagar
Hur många dagar tar det för månen att gå runt jorden ungefär?|27|dagar
Hur många år blev Vincent van Gogh?|37|år
Hur fort sprang Usain Bolt som snabbast ungefär?|45|km/h
Vad är herrarnas världsrekord i längdhopp?|895|cm
Vad är herrarnas världsrekord i höjdhopp?|245|cm
Hur många stjärnor har EU:s flagga?|12|stjärnor
Hur många ränder har USA:s flagga?|13|ränder
Hur många tecken får plats i ett klassiskt sms?|160|tecken
Hur många prickar har en vanlig tärning sammanlagt?|21|prickar
Hur många brickor har ett vanligt dominospel?|28|brickor
Hur många rutor har ett sudoku?|81|rutor
Hur många liter blod har en vuxen ungefär?|5|liter
Hur många stationer har Stockholms tunnelbana?|100|stationer
Hur varm är solens yta ungefär?|5500|grader
Hur många minusgrader är det svenska köldrekordet ungefär?|53|grader
Hur många plusgrader är det svenska värmerekordet?|38|grader
Hur många strängar har en stor konsertharpa?|47|strängar
Vilket år föddes Astrid Lindgren?|1907|
Vilket år föddes Greta Garbo?|1905|
Vilket år föddes Taylor Swift?|1989|
Vilket år föddes kungen?|1946|
Hur många kronor är värdet på alla svenska sedelsorter ihop?|1870|kr
Hur många minuter är en ishockeymatch utan förlängning?|60|minuter
Hur många sekunder går det på ett dygn?|86400|sekunder
Hur många ben har en hummer om man räknar klorna?|10|ben`;
export const FIB5=`Vilken form har vombatens bajs?|Kuber
Vad såldes ketchup som på 1830-talet?|Medicin
Vilken färg hade många av de första odlade morötterna?|Lila
Vilken bokstav saknas i alla USA:s delstatsnamn?|Q
Vad kastar man på varandra i spanska Buñol i augusti?|Tomater
Vad bär man på i finska VM i Sonkajärvi?|Sin fru
Vad har man kastat i finska VM i Nyslott?|Mobiltelefoner
Vad jagar man nerför en brant backe i Gloucestershire?|En ost
Vad har varit förbjudet att sälja i Singapore sedan 1992?|Tuggummi
Vad kallas en grupp lemurer på engelska?|A conspiracy
Vad kallas en grupp igelkottar på engelska?|A prickle
Vad kallas en grupp noshörningar på engelska?|A crash
Vad kallas en grupp pandor på engelska?|An embarrassment
Vad tillverkade Nintendo när företaget startade 1889?|Spelkort
Vad tillverkade Nokia bland annat före mobilerna?|Gummistövlar
Vad sålde Samsung när företaget startade?|Torkad fisk och nudlar
Vilket djur har gett Kanarieöarna deras namn?|Hundar
Vad betyder ordet vodka?|Litet vatten
Vad betyder ordet karaoke?|Tom orkester
Vad kallas den vita halvmånen på nageln?|Lunula
Vad kallas tecknet & på svenska?|Et-tecken
Vilket djur tros sjömän ha misstagit för sjöjungfrur?|Sjökor
Vad smakar en fjäril med?|Fötterna
Vad heter Barbie i efternamn?|Roberts
Vad heter gubben på Pringles-burken?|Julius
Vad heter Michelingubben?|Bibendum
Vad heter Hello Kitty i efternamn?|White
Vad heter det orange spöket i Pac-Man?|Clyde
Vad blev Albert Einstein erbjuden 1952?|Att bli Israels president
Vad kallas pricken över bokstaven i på engelska?|Tittle
Vilken stad kallas Krung Thep av dem som bor där?|Bangkok
Vad kallas rädsla för fredagen den trettonde?|Paraskevidekatriafobi
Vad har Schweiz så många av att alla invånare ska få plats?|Skyddsrum
Vad kallas ljudet som får folk att slappna av i videor på nätet?|ASMR
Vad heter lustgas på kemispråk?|Dikväveoxid
Vad samlar en arktofil på?|Teddybjörnar
Vad gör hanen hos sjöhästar som är ovanligt bland djur?|Föder ungarna`;
