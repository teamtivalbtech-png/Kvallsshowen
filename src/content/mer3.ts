// Tredje stora påfyllningen: kunskapsfrågor, påståenden, årtal och siffror.
const q=(cat:string,s:string)=>s.trim().split('\n').map(l=>{const[q,a,...w]=l.split('|');return{cat,q,a,w}});
const R:Record<string,string>={
'Sverige':`Vilken sjö är Sveriges tredje största?|Mälaren|Hjälmaren|Siljan|Storsjön
Vad heter Sveriges längsta bro på svensk mark, till en ö?|Ölandsbron|Höga kusten-bron|Uddevallabron|Tjörnbron
I vilket landskap ligger Icehotel?|Lappland|Jämtland|Dalarna|Värmland
Vad heter kungens slott utanför Stockholm där han bor?|Drottningholm|Gripsholm|Kalmar slott|Läckö
I vilken stad tillverkades polkagrisen först?|Gränna|Vimmerby|Borås|Sala
Vad heter Sveriges sydligaste udde?|Smygehuk|Falsterbo|Kullaberg|Sandhammaren
Vilken färg har den klassiska svenska stugan?|Faluröd|Mintgrön|Ljusblå|Kanariegul
I vilket landskap ligger Mora?|Dalarna|Värmland|Hälsingland|Jämtland
Vilken blomma är Sveriges nationalblomma?|Liten blåklocka|Linnea|Prästkrage|Blåsippa
Vad heter fästningen i Marstrand?|Carlsten|Vaxholm|Bohus|Varberg
Vilken stad ligger längst norrut?|Kiruna|Luleå|Umeå|Östersund
Vad heter havet mellan Sverige och Finland i norr?|Bottniska viken|Kattegatt|Skagerrak|Vita havet
Under vilket årtionde började Systembolaget med självbetjäning?|1990-talet|1960-talet|1970-talet|2010-talet
I vilken stad finns Sveriges största hamn?|Göteborg|Stockholm|Trelleborg|Gävle
Vilken stad har en jättebock av halm varje jul?|Gävle|Falun|Sundsvall|Kalmar
Vilket djur finns på Skånes vapen?|En grip|Ett lejon|En älg|En björn
Vid vilken sjö samlas tiotusentals tranor varje vår?|Hornborgasjön|Tåkern|Vänern|Siljan
Vilken svensk stad har smeknamnet Eken?|Stockholm|Göteborg|Malmö|Norrköping
I vilket landskap ligger High Chaparral?|Småland|Skåne|Halland|Blekinge
Vilket är Sveriges minsta landskap till ytan?|Öland|Blekinge|Närke|Gotland`,
'Mat & dryck':`Vad är huvudingrediensen i hummus?|Kikärtor|Linser|Vita bönor|Majs
Vilket land kommer feta från?|Grekland|Italien|Turkiet|Spanien
Vad heter den italienska potatispastan?|Gnocchi|Ravioli|Farfalle|Orzo
Vad görs tofu av?|Sojabönor|Ris|Majs|Vete
Vilken krydda är dyrast i världen?|Saffran|Vanilj|Kardemumma|Kanel
Vad är tzatziki gjort på?|Yoghurt och gurka|Majonnäs och dill|Avokado och lime|Grädde och lök
Vilken ost ligger klassiskt på en pizza Margherita?|Mozzarella|Cheddar|Brie|Gorgonzola
Vad kallas japansk soppa med nudlar?|Ramen|Pho|Laksa|Borsjtj
Vad är kimchi?|Fermenterad kål|Friterad fisk|Grillat kött|Söt risboll
Vad heter den spanska kalla tomatsoppan?|Gazpacho|Paella|Minestrone|Bouillabaisse
Vilken sorts vin är Chardonnay?|Vitt|Rött|Rosé|Starkvin
Vilken blå ost kommer från Italien?|Gorgonzola|Roquefort|Stilton|Kvibille
Vad kallas små spanska smårätter?|Tapas|Meze|Dim sum|Antipasti
Vilken nöt används i marsipan?|Mandel|Hasselnöt|Valnöt|Cashewnöt
Vad heter den franska löksoppans topping?|Bröd och ost|Ägg och bacon|Räkor|Vispgrädde
Vad är Baba ganoush gjort på?|Aubergine|Zucchini|Paprika|Morot
Vilket land uppfann croissantens föregångare kipferl?|Österrike|Frankrike|Belgien|Italien
Vad är wasabi släkt med?|Pepparrot|Vitlök|Avokado|Chili
Vilken dag äter man traditionellt ärtsoppa och pannkakor?|Torsdag|Måndag|Fredag|Söndag
Vad betyder al dente?|Med tuggmotstånd|Väl genomkokt|Med tomat|Utan salt
Vad är det i en klassisk Carbonara?|Ägg, ost och griskind|Grädde och skinka|Tomat och basilika|Räkor och vitlök
Vilken frukt torkas till katrinplommon?|Plommon|Dadel|Vindruva|Körsbär
Vad kallas kaffe med lika delar varmt vatten och espresso ungefär?|Americano|Cortado|Macchiato|Ristretto`,
'Sport':`Hur många spelare har ett volleybollag på planen?|6|5|7|8
I vilken sport gör man en ace?|Tennis|Handboll|Curling|Simning
I vilken sport tävlar man om Stanley Cup?|Ishockey|Basket|Baseball|Amerikansk fotboll
Vad heter finalen i NFL?|Super Bowl|World Series|Final Four|Grey Cup
I vilken sport använder man en puck?|Ishockey|Bandy|Innebandy|Landhockey
Vilket land vann herrarnas fotbolls-VM 2018?|Frankrike|Kroatien|Tyskland|Brasilien
Vilket land vann herrarnas fotbolls-VM 2022?|Argentina|Frankrike|Marocko|Brasilien
Var hölls sommar-OS 2016?|Rio de Janeiro|London|Tokyo|Peking
Var hölls sommar-OS 2024?|Paris|Los Angeles|Tokyo|Brisbane
Vad kallas tre mål av samma spelare i en match?|Hattrick|Trippeldutt|Hole in one|Grand slam
Vilken sport förknippas med Anja Pärson?|Alpin skidåkning|Längdskidor|Skidskytte|Konståkning
Vad heter Real Madrids hemmaarena?|Santiago Bernabéu|Camp Nou|San Siro|Anfield
Vilket lag spelar på Anfield?|Liverpool|Everton|Manchester City|Chelsea
Vad kallas noll poäng i tennis?|Love|Zero|Blank|Nil
I vilken stad ligger Boston Marathons mållinje?|Boston|New York|Philadelphia|Washington
Vilket land kommer judo från?|Japan|Kina|Sydkorea|Thailand
Vilket land kommer taekwondo från?|Sydkorea|Japan|Kina|Vietnam
Hur många minuter är en period i ishockey?|20|15|30|12
Vad heter den svenska herrligan i fotboll?|Allsvenskan|Superettan|Elitserien|Svenska ligan
Vilken idrottare kallas The Greatest?|Muhammad Ali|Mike Tyson|Michael Jordan|Usain Bolt
I vilken sport finns termen birdie?|Golf|Badminton|Bågskytte|Cricket`,
'Vetenskap':`Vad är den kemiska beteckningen för guld?|Au|Ag|Gu|Go
Vad är den kemiska beteckningen för järn?|Fe|Ir|Jn|In
Vad är den kemiska beteckningen för silver?|Ag|Si|Sv|Au
Vad är den kemiska formeln för koksalt?|NaCl|H2O|CO2|HCl
Vilken planet kallas den röda planeten?|Mars|Venus|Jupiter|Merkurius
Vad mäter man med en barometer?|Lufttryck|Temperatur|Vindstyrka|Luftfuktighet
Hur många ben har en spindel?|8|6|10|12
Vem beskrev evolution genom naturligt urval?|Charles Darwin|Carl von Linné|Gregor Mendel|Louis Pasteur
Vilket är det lättaste grundämnet?|Väte|Helium|Syre|Litium
Vad är en diamant gjord av?|Kol|Kisel|Kvarts|Salt
Vid hur många grader Celsius fryser vatten?|0|32|-10|4
Vad kallas läran om väder?|Meteorologi|Geologi|Astrologi|Ekologi
Vad heter vår galax?|Vintergatan|Andromeda|Karlavagnen|Orion
Vad heter vår närmaste stjärna?|Solen|Sirius|Polstjärnan|Betelgeuse
Vad kallas ett djur som äter både växter och kött?|Allätare|Rovdjur|Växtätare|Asätare
Hur många kromosomer har en människa normalt?|46|23|48|64`,
'Världen':`Vad är Kanadas huvudstad?|Ottawa|Toronto|Vancouver|Montréal
Vad är Australiens huvudstad?|Canberra|Sydney|Melbourne|Perth
Vad är Turkiets huvudstad?|Ankara|Istanbul|Izmir|Antalya
Vad är Schweiz huvudstad?|Bern|Zürich|Genève|Basel
Vad är Polens huvudstad?|Warszawa|Kraków|Gdańsk|Prag
Vad är Rumäniens huvudstad?|Bukarest|Budapest|Sofia|Belgrad
Vad är Sydkoreas huvudstad?|Seoul|Busan|Pyongyang|Tokyo
Vad är Estlands huvudstad?|Tallinn|Riga|Vilnius|Tartu
Vad är Lettlands huvudstad?|Riga|Tallinn|Vilnius|Minsk
Vad är Litauens huvudstad?|Vilnius|Riga|Tallinn|Kaunas
Vilket land har flest invånare i Afrika?|Nigeria|Egypten|Etiopien|Sydafrika
Vilket land är störst till ytan?|Ryssland|Kanada|Kina|USA
Vilket är världens minsta land?|Vatikanstaten|Monaco|San Marino|Malta
Vad heter Sveriges valuta?|Krona|Euro|Riksdaler|Mark
Vilken valuta har Schweiz?|Franc|Euro|Krona|Pund
Vilket hav ligger mellan Europa och Amerika?|Atlanten|Stilla havet|Indiska oceanen|Medelhavet
Vilken flod rinner genom London?|Themsen|Seine|Donau|Rhen
Vilken flod rinner genom Paris?|Seine|Themsen|Loire|Tibern
Vilket land har en flagga med en röd sol på vit botten?|Japan|Sydkorea|Bangladesh|Turkiet
I vilket land ligger Machu Picchu?|Peru|Bolivia|Mexiko|Chile
I vilket land ligger Taj Mahal?|Indien|Pakistan|Iran|Nepal
I vilket land ligger Angkor Wat?|Kambodja|Thailand|Vietnam|Laos
I vilket land ligger Petra?|Jordanien|Egypten|Israel|Libanon
Vilken stad kallas Den eviga staden?|Rom|Aten|Jerusalem|Paris`,
'Historia':`Vilken kung lät bygga Vasaskeppet?|Gustav II Adolf|Karl XII|Gustav Vasa|Gustav III
Vad hette skeppet som Columbus seglade med?|Santa María|Mayflower|Victoria|Vasa
Vilket folk byggde Machu Picchu?|Inkafolket|Aztekerna|Mayafolket|Romarna
Vem var den första människan på månen?|Neil Armstrong|Buzz Aldrin|Jurij Gagarin|Michael Collins
Vem var den första människan i rymden?|Jurij Gagarin|Neil Armstrong|John Glenn|Valentina Teresjkova
Vilket land gav Frihetsgudinnan till USA?|Frankrike|Storbritannien|Spanien|Italien
Vilken president avskaffade slaveriet i USA?|Abraham Lincoln|George Washington|Theodore Roosevelt|John F. Kennedy
Vad hette muren som delade en tysk stad?|Berlinmuren|Kinesiska muren|Hadrianus mur|Klagomuren
Vilken drottning lämnade tronen och flyttade till Rom?|Drottning Kristina|Drottning Silvia|Drottning Viktoria|Drottning Margareta
Vilken stad begravdes av Vesuvius?|Pompeji|Rom|Aten|Troja
Vad hette de egyptiska kungarna?|Faraoner|Sultaner|Kejsare|Tsarer
Vilket imperium byggde Colosseum?|Romerska riket|Osmanska riket|Grekiska riket|Persiska riket
Vad kallades nordbor som seglade på plundringståg för tusen år sedan?|Vikingar|Karoliner|Korsfarare|Samurajer
Vilket fartyg seglade pilgrimerna till Amerika 1620?|Mayflower|Titanic|Santa María|Endeavour`,
'Djur & natur':`Vilket landdjur springer snabbast?|Geparden|Lejonet|Antilopen|Hästen
Vad heter hondjuret hos rådjur?|Get|Hind|Ko|Märr
Vad kallas en hanko?|Tjur|Hingst|Galt|Bagge
Vad kallas en hangris?|Galt|Bagge|Tjur|Hingst
Vad kallas ett hanfår?|Bagge|Bock|Tjur|Galt
Vilket djur bygger dammar?|Bäver|Utter|Bisam|Grävling
Vilken fågel kan flyga baklänges?|Kolibri|Svala|Örn|Mås
Vilket djur har randigt skinn även under pälsen?|Tiger|Zebra|Panda|Tvättbjörn
Hur många hjärtan har en bläckfisk?|3|1|2|8
Vilket träd får man lönnsirap från?|Lönn|Björk|Ek|Tall
Vilket träd har ekollon?|Ek|Bok|Lönn|Ask
Vad äter en koala nästan bara?|Eukalyptusblad|Bambu|Bananer|Gräs
Vilken svensk orm är giftig?|Huggorm|Snok|Hasselsnok|Kopparorm
Vilket djur är symbol för WWF?|Panda|Tiger|Elefant|Isbjörn
Vad heter Sveriges största rovdjur?|Björn|Varg|Järv|Lodjur
Vilken fågel är störst i världen?|Struts|Emu|Kondor|Albatross
Vad kallas hanarna hos bin?|Drönare|Arbetare|Vakter|Humlor
Vad kallas en flock vargar?|Flock|Stim|Svärm|Koloni
Vad kallas en grupp fiskar som simmar ihop?|Stim|Flock|Svärm|Kull
Vilket djur sover hängande upp och ner?|Fladdermus|Sengångare|Flygekorre|Uggla
Var bor pingviner i det vilda?|På södra halvklotet|På Nordpolen|I Sverige|På Grönland`,
'Gaming':`Vad heter Marios bror?|Luigi|Wario|Toad|Yoshi
Vad heter prinsessan som Mario räddar?|Peach|Zelda|Daisy|Rosalina
Vad heter hjälten i The Legend of Zelda?|Link|Zelda|Ganon|Epona
Vilken färg har Pac-Man?|Gul|Röd|Blå|Grön
Vilket företag gör Xbox?|Microsoft|Sony|Nintendo|Apple
Vad heter den blå igelkotten hos Sega?|Sonic|Tails|Knuckles|Crash
I vilket spel fångar man Pikachu?|Pokémon|Digimon|Minecraft|Zelda
Vad gör man i Among Us?|Hittar bedragaren|Bygger en stad|Kör rally|Odlar grönsaker
Vad heter staden i GTA V?|Los Santos|Liberty City|Vice City|San Fierro
Vilket spel handlar om fallande klossar?|Tetris|Snake|Pong|Bubble Bobble
I vilket spel sköter man en familj i ett hus?|The Sims|SimCity|Farmville|Roblox
Vilket spel gör svenska Dice?|Battlefield|Call of Duty|Halo|Doom
Vad heter hjältinnan i Tomb Raider?|Lara Croft|Samus Aran|Jill Valentine|Aloy
Vad heter hjälten i Halo?|Master Chief|Marcus Fenix|Gordon Freeman|Kratos
Vilken konsol har delbara handkontroller som heter Joy-Con?|Nintendo Switch|Wii|Playstation 5|Xbox One
Vad samlar Sonic på?|Ringar|Mynt|Stjärnor|Diamanter
Vad samlar Mario på?|Mynt|Ringar|Blommor|Nycklar`,
'Film & serier 2.0':`Vad heter Harry Potters bästa vänner?|Ron och Hermione|Draco och Luna|Fred och George|Neville och Ginny
Vad heter skolan i Harry Potter?|Hogwarts|Durmstrang|Narnia|Nevermore
Vad heter internatskolan i Young Royals?|Hillerska|Nevermore|Lundsberg|Sigtuna
Vilket nummer har Elevens syster i Stranger Things, Kali?|008|010|001|012
Vad heter snögubben i Frost?|Olaf|Sven|Kristoff|Hans
Vad heter renen i Frost?|Sven|Olaf|Rudolf|Kristoff
Vem spelar Captain Jack Sparrow?|Johnny Depp|Orlando Bloom|Brad Pitt|Tom Cruise
Vem spelar huvudrollen i Mission: Impossible?|Tom Cruise|Matt Damon|Daniel Craig|Jason Statham
Vem regisserade Pulp Fiction?|Quentin Tarantino|Martin Scorsese|Guy Ritchie|Steven Spielberg
Vem regisserade Inception?|Christopher Nolan|James Cameron|Ridley Scott|David Fincher
Vad arbetar Dunder Mifflin med i The Office?|Papper|Försäkringar|Mattor|Kaffe
Vad heter drakarnas moder i Game of Thrones?|Daenerys|Cersei|Arya|Sansa
Vilken färg har overallerna i La casa de papel?|Röd|Svart|Blå|Gul
Vilken färg har spelarnas träningsoveraller i Squid Game?|Grön|Röd|Blå|Rosa
Vad heter Shreks åsneliknande följeslagare?|Åsnan|Hästen|Mulan|Katten
Vilket djur är Kung Fu Pandas mästare Shifu?|Röd panda|Sköldpadda|Tiger|Trana
Vad heter cowboyen i Toy Story?|Woody|Buzz|Rex|Jessie`,
'Musik':`Vilket land kommer U2 från?|Irland|England|Skottland|USA
Vilket land kommer AC/DC från?|Australien|England|USA|Kanada
Vilket band sjunger Bohemian Rhapsody?|Queen|Beatles|Led Zeppelin|Pink Floyd
Vilken svensk skrev och producerade många av Britney Spears hits?|Max Martin|Avicii|Benny Andersson|Robyn
Vad hette Avicii egentligen?|Tim Bergling|Axwell Hedfors|Sebastian Ingrosso|Alesso Lindblad
Vilken artist har gjort albumen 19, 21 och 25?|Adele|Taylor Swift|Rihanna|Amy Winehouse
Vem kallas Queen B?|Beyoncé|Britney Spears|Billie Eilish|Bebe Rexha
Vem kallas King of Pop?|Michael Jackson|Elvis Presley|Prince|Justin Timberlake
Vilken grupp var Justin Timberlake med i?|NSYNC|Backstreet Boys|Westlife|Take That
Vilken grupp var Harry Styles med i?|One Direction|The Vamps|JLS|Westlife
Vilken grupp var Beyoncé med i?|Destiny's Child|TLC|Spice Girls|Pussycat Dolls
Vilket svenskt band gjorde The Look?|Roxette|Ace of Base|Europe|ABBA
Vilket svenskt band gjorde All That She Wants?|Ace of Base|Roxette|The Cardigans|A-Teens
Vilket svenskt band gjorde Lovefool?|The Cardigans|Kent|Roxette|Ace of Base
Hur många strängar har en vanlig gitarr?|6|4|5|8
Hur många strängar har en fiol?|4|5|6|3
Vilket instrument spelar man med stråke?|Cello|Flöjt|Harpa|Trumpet
Vad kallas en grupp på fyra musiker?|Kvartett|Trio|Kvintett|Duett
Vem sjöng Dancing Queen?|ABBA|Boney M|Bee Gees|Donna Summer
Vem sjunger Bad Guy?|Billie Eilish|Olivia Rodrigo|Dua Lipa|Ariana Grande`,
'Fest & vuxenliv':`Vad står BYOB för på en festinbjudan?|Ta med egen dryck|Kom i badkläder|Ta med en vän|Barn är välkomna
Vad gör man på en After Work?|Går ut efter jobbet|Jobbar över|Tränar|Städar kontoret
Vilken dryck serveras traditionellt på nyårsafton klockan tolv?|Champagne|Glögg|Snaps|Must
Vad heter sällskapsleken där man gömmer sig och en letar?|Kurragömma|Tafatt|Charader|Kubb
Vad kallas festen man har innan man går ut?|Förfest|Efterfest|Avspark|Kräftskiva
Vilket kortspel handlar om att komma så nära 21 som möjligt?|Blackjack|Poker|Bridge|Vändtia
Vilken hand är bäst i poker?|Royal flush|Fyrtal|Kåk|Färg
Vad betyder RSVP på en inbjudan?|Svara tack|Ta med present|Kom i tid|Klä dig fint
Vad är meningen med ölspelet Beer pong?|Kasta bollar i muggar|Stapla burkar|Gissa ölsort|Hålla andan
Vad dansar man runt på midsommar?|En stång|En eld|En gran|Ett bord
Vad ropar man när man fått en hel rad i ett känt lotterispel?|Bingo|Lotto|Yatzy|Keno`,
'Svenskt vardagsliv':`Vad kallas ledigheten mellan en röd dag och helgen?|Klämdag|Semesterdag|Halvdag|Bonusdag
Vad betyder VAB?|Vård av barn|Vila av behov|Valfri arbetsdag|Vecka av bus
Vilken myndighet betalar ut studiemedel?|CSN|Skatteverket|Skolverket|Kronofogden
Vilket telefonnummer ringer man vid akut fara?|112|114 14|1177|90 000
Vad är BankID?|En digital id-handling|En sparform|En bankbutik|Ett kreditkort
Vad är en bostadsrättsförening?|De som äger huset ihop|Hyresvärdens firma|En mäklarbyrå|Kommunens bolag
Vad får man inte göra i en svensk tvättstuga?|Ta någon annans tid|Använda tvättmedel|Tvätta på dagen|Stänga dörren
Vad betyder lagom?|Precis så mycket som behövs|Väldigt mycket|Ingenting alls|Lite för sent
Vad är fredagsmys?|En hemmakväll med snacks|En sorts bastu|En arbetsdag hemma|En tävling
När är det lördagsgodis?|På lördagar|På måndagar|På lov|På födelsedagar
Vad är pant?|Pengar tillbaka för flaskor|En skatt på bilar|En sorts böter|Ett lån
Vad använder svenskar för att skicka pengar till en vän?|Swish|Checkar|Klarna-kort|Postgiro
Vad är allemansrätten?|Rätten att vara i naturen|Rätten att parkera|Rätten att rösta|Rätten till fri vård
Hur firar man Fettisdagen i Sverige?|Man äter semla|Man äter tårta|Man fastar|Man dansar
När firas våffeldagen?|25 mars|14 februari|6 juni|13 december`,
'Internet & memes':`Vad betyder LOL?|Skrattar högt|Massor av kärlek|Lev och lär|Långt och ledigt
Vad betyder GOAT i sportsnack?|Bäst genom tiderna|En envis spelare|Ett självmål|En ny talang
Vad betyder TBT på Instagram?|Tillbakablick på torsdag|Tack bästa teamet|Tomt bakom texten|Tisdagens bästa tips
Vad kallas det när någon plötsligt slutar svara?|Ghosting|Trolling|Phishing|Spoiling
Vad kallas falska mejl som försöker lura av dig lösenord?|Phishing|Ghosting|Streaming|Podding
Vad är en meme?|Ett skämt som sprids på nätet|Ett lösenord|En sorts app|Ett datavirus
Vad hette TikTok innan det slogs ihop i väst?|Musical.ly|Vine|Snapchat|Bebo
Hur långa var klippen på Vine?|6 sekunder|15 sekunder|30 sekunder|60 sekunder
Vad kallas den röda pricken på en app?|Notis|Pixel|Cookie|Bokmärke
Vad är en cookie på en webbsida?|En liten fil som minns dig|Ett virus|En reklamfilm|En knapp
Vilken dans tog över världen 2017 med snabba armar runt höfterna?|Floss|Macarena|Twist|Dab
Vilken fågel var Twitters logga?|En blå fågel|En röd fågel|En uggla|En pingvin
Vilket djur var det i Doge-memet?|En Shiba Inu|En pudel|En katt|En mops
Vad gör en influencer?|Gör innehåll för följare|Lagar datorer|Skriver lagar|Säljer aktier
Vad är en podd?|Ett program att lyssna på|En sorts högtalare|Ett filmklipp|En chatt`,
'Reality & kändis':`Vad kallas det när Robinson-deltagare röstar ut någon?|Örådet|Rosceremonin|Paradisceremonin|Lägerbålet
Vad får man i Bachelor när man går vidare?|En ros|Ett halsband|En nyckel|En fackla
Vad tävlar man i på Hela Sverige bakar?|Bakning|Matlagning|Grillning|Dukning
Vad gör man i Let's Dance?|Dansar pardans|Sjunger|Åker skridskor|Mimar
Vad handlar tv-programmet Husdrömmar om?|Att bygga och renovera hus|Att byta barn|Att sälja bilar|Att köpa djur
Vad letar man efter i Gift vid första ögonkastet?|Kärlek|Pengar|En skatt|Ett hus
Vad döljer deltagarna i Masked Singer?|Vilka de är|Sin ålder|Sin lön|Sin hemort
Vad heter Kim Kardashians mamma?|Kris Jenner|Kylie Jenner|Caitlyn Jenner|Khloé Kardashian
Vad heter prins Williams bror?|Harry|George|Edward|Andrew
Vad heter prins Harrys fru?|Meghan|Kate|Diana|Camilla
Vad heter prins Williams fru?|Catherine|Meghan|Camilla|Beatrice
Vad heter prins Carl Philips fru?|Sofia|Madeleine|Silvia|Estelle
Vad heter kronprinsessan Victorias dotter?|Estelle|Leonore|Adrienne|Ines
Vilken tv-kock är känd för att skälla på folk?|Gordon Ramsay|Jamie Oliver|Leif Mannerström|Per Morberg
Vilken svensk youtuber blev störst i världen?|PewDiePie|Jocke och Jonna|Clara Henry|Keyyo`,
'00-talsbarn':`Vad heter hunden i Scooby-Doo?|Scooby-Doo|Snobben|Pluto|Courage
Vad heter Phineas och Ferbs näbbdjur?|Perry|Terry|Barry|Jerry
Vad heter Svampbobs snigel?|Gary|Patrik|Plankton|Larry
Vad jobbar Svampbob med?|Steker krabbisar|Kör buss|Fiskar|Säljer glass
Vad heter Bamses bästa vänner?|Lille Skutt och Skalman|Reinard och Krösus|Vargen och Husmusen|Nalle-Maja och Brum
Vad blir Bamse stark av?|Dunderhonung|Spenat|Mirakelmjölk|Trolldryck
Vad heter hackspetten i en gammal tecknad serie?|Hacke Hackspett|Kalle Anka|Snobben|Pelle
Vad kunde man göra med en Nintendo DS-penna?|Trycka på skärmen|Skriva på papper|Ringa|Fotografera
Vad heter kortspelet med monster som Blue-Eyes White Dragon?|Yu-Gi-Oh!|Pokémon|Magic|Digimon
Vad var Bratz-dockorna kända för?|Stora huvuden och mycket smink|Långa svansar|Vingar|Superkrafter
Vad var Silly Bandz?|Gummiband i olika former|Klistermärken|Godisarmband|Pennor
Vad fanns i ett Kinderägg?|En leksak|Ett mynt|Ett kort|Godis
Vad heter katten i Tom och Jerry?|Tom|Jerry|Spike|Butch
Vad hette det digitala husdjuret man matade i ett ägg?|Tamagotchi|Furby|Gameboy|Nintendog
Vad var fidget spinner?|En snurrande leksak|En dans|Ett mobilspel|En godis`,
'Språk & ord':`Vad betyder det italienska ordet ciao?|Hej eller hejdå|Tack|Skål|Snälla
Vad betyder det tyska ordet Danke?|Tack|Varsågod|Snabb|Dansa
Vad heter glass på engelska?|Ice cream|Glass|Ice lolly bar|Frost
Vad betyder det engelska ordet eventually?|Till slut|Eventuellt|Ibland|Kanske
Vad betyder det danska ordet frokost?|Lunch|Frukost|Middag|Frost
Vad betyder det danska ordet rolig?|Lugn|Skojig|Arg|Rödhårig
Vilken bokstav är vanligast i svenska språket?|E|A|S|N
Hur många bokstäver har det svenska alfabetet?|29|26|28|32
Vad är en palindrom?|Ord som är lika baklänges|Ett rim|Ett påhittat ord|En kort dikt
Vilket ord är en palindrom?|Kajak|Kanot|Paddel|Segel
Vad är motsatsen till vertikal?|Horisontell|Diagonal|Parallell|Rund
Vad betyder det gamla ordet gosse?|Pojke|Flicka|Hund|Präst
Vad betyder hygge på danska?|Mysigt|Buller|Hygien|Kalhygge
Vad betyder arigato på japanska?|Tack|Hej|Mat|Fred`,
'Mytologi & religion':`Vad heter Tors hammare?|Mjölner|Gungner|Draupner|Excalibur
Hur många ben har Odens häst Sleipner?|8|6|4|10
Vad heter Odens häst?|Sleipner|Pegasus|Grane|Fenrir
Vad heter guden som är listig och ställer till det?|Loke|Tor|Frej|Tyr
Vart kommer fallna krigare i nordisk mytologi?|Valhall|Hades|Olympen|Nirvana
Vem är havets gud i grekisk mytologi?|Poseidon|Zeus|Hades|Apollon
Vem hade ormar i stället för hår?|Medusa|Athena|Helena|Pandora
Vad heter den bevingade hästen?|Pegasus|Sleipner|Kerberos|Minotauros
Vad var Minotauros?|Halv människa, halv tjur|Halv häst, halv man|Ett lejon med vingar|En trehövdad hund
Hur många huvuden har hunden Kerberos?|3|2|5|7
Vad heter judendomens vilodag?|Sabbat|Ramadan|Diwali|Pingst
Vad heter ljusfesten inom hinduismen?|Diwali|Holi|Chanukka|Vesak
Vad kallas buddhismens mål om fullkomlig frid?|Nirvana|Valhall|Olympen|Karma`,
'Kroppen & hälsa':`Vilket är kroppens största organ?|Huden|Levern|Lungorna|Hjärnan
Hur många revben har de flesta människor?|24|12|20|30
Vad heter benet i låret?|Lårbenet|Skenbenet|Vadbenet|Nyckelbenet
Hur många sinnen brukar man säga att vi har?|5|4|7|10
Vilket vitamin finns det mycket av i apelsin?|C|D|B12|E
Vad pumpar hjärtat runt?|Blod|Luft|Vatten|Galla
Var i kroppen finns städet, hammaren och stigbygeln?|I örat|I handen|I foten|I ögat
Vad heter det färgade i ögat?|Iris|Pupill|Näthinna|Hornhinna
Vad är normal kroppstemperatur ungefär?|37 grader|35 grader|39 grader|33 grader
Hur många mjölktänder får ett barn?|20|28|32|16
Vad kallas rädsla för trånga utrymmen?|Klaustrofobi|Araknofobi|Akrofobi|Hydrofobi
Vad kallas rädsla för spindlar?|Araknofobi|Klaustrofobi|Agorafobi|Ofidiofobi`,
'Bilar & teknik':`Vilket land kommer Ferrari från?|Italien|Tyskland|Frankrike|Spanien
Vilket land kommer Toyota från?|Japan|Sydkorea|Kina|USA
Vilket land kommer Hyundai från?|Sydkorea|Japan|Kina|Taiwan
Vilket svenskt bilmärke gick i konkurs 2011?|Saab|Volvo|Koenigsegg|Polestar
Vilket djur finns på Ferraris märke?|En häst|En tjur|Ett lejon|En jaguar
Vilket djur finns på Lamborghinis märke?|En tjur|En häst|En björn|En örn
Vilket djur finns på Peugeots märke?|Ett lejon|En tjur|En häst|En varg
Vad står USB:s U för?|Universal|United|Ultra|Unique
Vad står Wi-Fi mest för idag?|Trådlöst nät|En sorts kabel|Ett tv-märke|En mobilmodell
Vilket företag gör Android?|Google|Apple|Samsung|Microsoft
Vilket företag gör iPhone?|Apple|Samsung|Google|Nokia
Vilket företag grundade Elon Musk för rymdraketer?|SpaceX|Blue Origin|Nasa|Virgin Galactic
Vad heter svenska supersportbilen från Ängelholm?|Koenigsegg|Pagani|Bugatti|McLaren`,
'Konst & böcker':`Vem målade Mona Lisa?|Leonardo da Vinci|Michelangelo|Rembrandt|Rafael
Vem målade Skriet?|Edvard Munch|Vincent van Gogh|Anders Zorn|Carl Larsson
Vem skrev Romeo och Julia?|William Shakespeare|Charles Dickens|Jane Austen|Oscar Wilde
Vem skrev Sagan om ringen?|J.R.R. Tolkien|C.S. Lewis|J.K. Rowling|George R.R. Martin
Vem skrev böckerna om Alfons Åberg?|Gunilla Bergström|Tove Jansson|Sven Nordqvist|Barbro Lindgren
Vem skrev böckerna om Pettson och Findus?|Sven Nordqvist|Jan Lööf|Gunilla Bergström|Lennart Hellsing
Vem skrev böckerna om Kurt Wallander?|Henning Mankell|Stieg Larsson|Leif G.W. Persson|Håkan Nesser
Vem skrev Nils Holgerssons underbara resa?|Selma Lagerlöf|August Strindberg|Astrid Lindgren|Elsa Beskow
Vem skrev Hemsöborna?|August Strindberg|Selma Lagerlöf|Vilhelm Moberg|Hjalmar Söderberg
Vem skrev Utvandrarna?|Vilhelm Moberg|August Strindberg|Per Anders Fogelström|Jan Guillou
Vem skrev om detektiven Hercule Poirot?|Agatha Christie|Arthur Conan Doyle|Maria Lang|P.D. James`,
'Pengar & jobb':`Vad är en faktura?|En räkning|Ett kvitto|Ett kontrakt|En lönebesked
Vad betyder brutto på lönen?|Före skatt|Efter skatt|Utan semester|Per timme
Vad betyder netto på lönen?|Efter skatt|Före skatt|Med bonus|Per år
Vad kallas pengarna man sätter in när man köper bostad med egna medel?|Kontantinsats|Amortering|Ränta|Depå
Vad är amortering?|Att betala av ett lån|Att höja lönen|Att spara i fonder|Att byta bank
Vad är en aktie?|En liten del av ett företag|Ett sparkonto|En försäkring|Ett lån
Vad kallas det när priserna i samhället stiger?|Inflation|Deflation|Recession|Konjunktur
Vad heter Sveriges centralbank?|Riksbanken|Swedbank|Skatteverket|Riksgälden
Vad betyder provanställning?|Man testar jobbet en tid|Man jobbar gratis|Man jobbar natt|Man är chef
Vad är CV?|En lista med erfarenheter|Ett lönebesked|En anställning|Ett betyg i svenska`,
'Företag & internet':`Vilket företag äger Instagram?|Meta|Google|Amazon|Snap
Vilket företag äger YouTube?|Google|Meta|Microsoft|Apple
Vilket företag äger WhatsApp?|Meta|Google|Apple|Amazon
Vem grundade Amazon?|Jeff Bezos|Bill Gates|Steve Jobs|Mark Zuckerberg
Vem grundade H&M?|Erling Persson|Ingvar Kamprad|Jan Stenbeck|Daniel Ek
Vem var med och grundade Spotify?|Daniel Ek|Niklas Zennström|Markus Persson|Sebastian Siemiatkowski
Vem grundade betalföretaget Klarna tillsammans med två andra?|Sebastian Siemiatkowski|Daniel Ek|Ingvar Kamprad|Percy Barnevik
Vad har Starbucks på sin logga?|En sjöjungfru|En kaffeböna|En drake|En drottning
Vad betyder Lego ungefär?|Lek bra|Bygg högt|Små bitar|Hela dagen
Från vilket land kommer Red Bull?|Österrike|USA|Tyskland|Schweiz
Från vilket land kommer Rolex?|Schweiz|Italien|Frankrike|Tyskland
Från vilket land kommer Zara?|Spanien|Italien|Portugal|Sverige
Vilken frukt har Apple som logga?|Äpple|Päron|Körsbär|Apelsin`,
'Geografi':`Vilken är Europas längsta flod?|Volga|Donau|Rhen|Themsen
Vilken är världens största ö?|Grönland|Madagaskar|Borneo|Island
Hur många världsdelar brukar man räkna med?|7|5|6|8
Vilket land gränsar till både Sverige och Finland?|Norge|Danmark|Ryssland|Estland
Vilken bergskedja ligger mellan Spanien och Frankrike?|Pyrenéerna|Alperna|Karpaterna|Apenninerna
Vilken bergskedja ligger Mount Everest i?|Himalaya|Anderna|Alperna|Klippiga bergen
Vilket land tillhör Mallorca?|Spanien|Italien|Grekland|Portugal
Vilket land tillhör Kreta?|Grekland|Italien|Turkiet|Cypern
Vilket land tillhör Sicilien?|Italien|Grekland|Malta|Spanien
Vilket land tillhör Bali?|Indonesien|Thailand|Malaysia|Filippinerna`};
export const QUIZ6=Object.entries(R).flatMap(([c,s])=>q(c,s));
export const HARD6=q('Svårt',`Vilket är världens djupaste sjö?|Bajkalsjön|Kaspiska havet|Tanganyikasjön|Övre sjön
Vilket grundämne har atomnummer 79?|Guld|Silver|Platina|Kvicksilver
Vad heter huvudstaden i Kazakstan?|Astana|Almaty|Tasjkent|Bisjkek
Vad heter huvudstaden i Burkina Faso?|Ouagadougou|Bamako|Niamey|Lomé
Vad heter huvudstaden i Mongoliet?|Ulaanbaatar|Astana|Thimphu|Ulan-Ude
Vem komponerade De fyra årstiderna?|Antonio Vivaldi|Johann Sebastian Bach|Wolfgang Amadeus Mozart|Frédéric Chopin
Vem komponerade Svansjön?|Pjotr Tjajkovskij|Igor Stravinskij|Edvard Grieg|Richard Wagner
Vilket år slöts westfaliska freden?|1648|1618|1658|1709
Vilket år stod slaget vid Poltava?|1709|1718|1700|1632
Vilket år dog Gustav II Adolf vid Lützen?|1632|1648|1618|1611
I vilket land ligger ruinstaden Persepolis?|Iran|Irak|Turkiet|Syrien
Vad heter den största månen runt Saturnus?|Titan|Europa|Ganymedes|Triton
Vad heter den största månen i solsystemet?|Ganymedes|Titan|Månen|Callisto
Vem skrev Brott och straff?|Fjodor Dostojevskij|Lev Tolstoj|Anton Tjechov|Nikolaj Gogol
Vem skrev Krig och fred?|Lev Tolstoj|Fjodor Dostojevskij|Aleksandr Pusjkin|Ivan Turgenjev
Vem skrev Hundra år av ensamhet?|Gabriel García Márquez|Isabel Allende|Pablo Neruda|Jorge Luis Borges
Vem målade Guernica?|Pablo Picasso|Salvador Dalí|Francisco Goya|Joan Miró
Vem målade Flicka med pärlörhänge?|Johannes Vermeer|Rembrandt|Frans Hals|Jan van Eyck
Vilken enhet mäter man radioaktiv strålningsdos för människor i?|Sievert|Newton|Pascal|Kelvin
Vid ungefär hur många grader Celsius ligger absoluta nollpunkten?|-273|-100|-459|-196
Vilket land har flest tidszoner om man räknar utomeuropeiska områden?|Frankrike|Ryssland|USA|Storbritannien
Vad heter världens nordligaste huvudstad?|Reykjavik|Helsingfors|Oslo|Tallinn
Vad heter sundet mellan Asien och Nordamerika?|Berings sund|Gibraltar sund|Magellans sund|Öresund
Vem var Sveriges första statsminister?|Louis De Geer|Hjalmar Branting|Arvid Posse|Per Albin Hansson
Vem var Sveriges första kvinnliga statsminister?|Magdalena Andersson|Mona Sahlin|Annie Lööf|Margot Wallström
Vad heter Shakespeares prins av Danmark?|Hamlet|Macbeth|Othello|Kung Lear
Hur många symfonier fullbordade Beethoven?|9|5|7|12
Vad kallas läran om svampar?|Mykologi|Ornitologi|Entomologi|Botanik
Vad kallas läran om insekter?|Entomologi|Etymologi|Mykologi|Ornitologi
Vad kallas läran om fåglar?|Ornitologi|Entomologi|Zoologi|Herpetologi
Vilket är kroppens största inre organ?|Levern|Hjärnan|Lungan|Magsäcken
Vilket land hade tidigare namnet Persien?|Iran|Irak|Syrien|Turkiet
Vilket land hette tidigare Ceylon?|Sri Lanka|Myanmar|Bangladesh|Madagaskar
Vilket land hette tidigare Siam?|Thailand|Kambodja|Vietnam|Laos
Vad är huvudstaden i Bhutan?|Thimphu|Katmandu|Dhaka|Malé
Vem upptäckte penicillinet?|Alexander Fleming|Louis Pasteur|Marie Curie|Robert Koch
Vilken svensk kemist gav namn åt en temperaturskala?|Anders Celsius|Carl Wilhelm Scheele|Jöns Jacob Berzelius|Svante Arrhenius`);
export const NOS6=`Vad hette Nintendos konsol där man viftade med kontrollen?|Wii|Gamecube|Switch|DS
Vad hette mobilen med uppfällbart tangentbord som var känd för BBM?|Blackberry|Nokia 3310|Iphone|Sony Walkman
Vilket mobilmärke var känt för spelet Snake?|Nokia|Sony|Samsung|Motorola
Vad hette den superplatta vikmobilen från Motorola?|Razr|Pebble|Curve|Walkman
Vad skickade man bilder med innan alla hade internet i mobilen?|MMS|Swish|Snap|Teams
Vad gjorde man på Facebook för att retas med vänner?|Petade dem|Swishade dem|Blinkade|Nös
Vilket program använde många för att ladda ner musik på 00-talet?|LimeWire|Spotify|Word|Skype
Vad brände man egna blandband på under 00-talet?|CD-skivor|Kassettband|Disketter|USB-kort
Vad hette Disneys film om en skola där alla sjunger, från 2006?|High School Musical|Camp Rock|Glee|Fame
Vem spelade Troy i High School Musical?|Zac Efron|Joe Jonas|Corbin Bleu|Justin Bieber
Vad hette filmen med Demi Lovato och Jonas Brothers?|Camp Rock|High School Musical|Hannah Montana|Lemonade Mouth
Vad heter tvillingarna på hotellet i Disney Channels serie?|Zack och Cody|Phineas och Ferb|Drake och Josh|Kim och Ron
Vad heter flickan som räddar världen med Ron Stoppable?|Kim Possible|Hannah Montana|Lizzie McGuire|Raven
Vad hette serien om en flicka som såg in i framtiden?|That's So Raven|Lizzie McGuire|Kim Possible|Hannah Montana
Vad hette tävlingen där barn bodde i lag i vildmarken på SVT?|Wild Kids|Barda|Vi i femman|Amigo
Vad hette frågesporten för mellanstadieklasser?|Vi i femman|På spåret|Kontrapunkt|Jeopardy
Vad heter gåsen i Nils Holgersson?|Mårten|Akka av Kebnekaise|Gorgo|Bataki
Vad heter Sunes lillebror?|Håkan Bråkan|Andreas|Anton|Berts Åke
Vem är kär i Sophie i svenska barnböcker?|Sune|Bert|Håkan|Alfons
Vad heter killen som skriver dagbok om sina hemliga tankar i svenska böcker?|Bert|Sune|Alfons|Emil
Vad var Pogs?|Runda pappskivor|Små dockor|Kulor av glas|Kort med monster
Vad kallas smyckena man sätter i hålen på Crocs?|Jibbitz|Pins|Studs|Beads
Vad hette de små figurerna man byggde byar av med stora huvuden från Littlest?|Pet Shop|Polly Pocket|Bratz|Zhu Zhu
Vad var Livestrong?|Ett gult gummiarmband|Ett träningsprogram|En dryck|En sko
Vilket mode hade många killar runt 2008?|Slitna låga jeans|Zoot suit|Kostymväst med fluga|Tröja med kråskrage
Vad gjorde man med ett Guitar Hero-instrument?|Tryckte på färgade knappar|Spelade på riktiga strängar|Blåste i det|Trummade på det
Vad hette spelserien där man sjöng i mikrofon på Playstation?|SingStar|Just Dance|Rock Band|Guitar Hero
Vad hette den svenska sajten där unga hade gästbok och presenterade sig?|Lunarstorm|Facebook|Blocket|Hemnet
Vad kallades medlemskapet man betalade för på Lunarstorm?|Pro|Vip|Guld|Max`;
export const TF6=`Kebnekaise är Sveriges högsta berg|1
Danmark har fler invånare än Sverige|0
Oslo ligger längre norrut än Stockholm|1
New York ligger längre norrut än Rom|0
Kina har bara en officiell tidszon|1
Lego är ett danskt företag|1
Haribo är ett tyskt godismärke|1
De små prickarna på en jordgubbe är egentligen själva frukterna|1
En banan är botaniskt sett ett bär|1
Jordnötter växer på träd|0
Cashewnötter växer längst ner på en frukt|1
Ananas växer på träd|0
Vit choklad innehåller kakaosmör|1
Fortune cookies uppfanns i Kina|0
Coca-Cola var grön från början|0
Fanta uppfanns i Tyskland under andra världskriget|1
Ketchup såldes en gång som medicin i USA|1
Honung kan hålla i tusentals år|1
Pingviner finns på Nordpolen|0
Isbjörnar har svart hud under pälsen|1
En struts kan springa fortare än en människa|1
Guldfiskar har ett minne på tre sekunder|0
Delfiner är fiskar|0
Hajar har funnits längre än träd|1
Koalor är björnar|0
En snigel kan sova i flera år|1
Kon har en mage med fyra avdelningar|1
En grupp flamingor blir rosa av maten|1
En bläckfisk har blått blod|1
En giraff har lika många halskotor som en människa|1
Kameler lagrar vatten i pucklarna|0
Katter kan smaka sött|0
En flugas livslängd är bara 24 timmar|0
Regnmaskar blir två maskar om man delar dem|0
Tomater är botaniskt sett en frukt|1
Bambu är ett gräs|1
Venus är den varmaste planeten i solsystemet|1
Ljud färdas fortare än ljus|0
Blixten är varmare än solens yta|1
Diamanter kan brinna|1
Glas är gjort av sand|1
Varmluft är tyngre än kall luft|0
Vatten leder ström bättre när det är helt rent|0
En vuxen har lika många ben i kroppen som ett nyfött barn|0
Naglarna fortsätter växa efter döden|0
Hjärtat sitter helt på höger sida|0
Vi använder bara tio procent av hjärnan|0
Man kan nysa med öppna ögon|1
Fingeravtryck är olika även hos enäggstvillingar|1
Vikingarna hade horn på hjälmarna|0
Einstein fick underkänt i matte i skolan|0
Kleopatra levde närmare månlandningen än bygget av den stora pyramiden|1
Oxford University är äldre än Aztekriket|1
Kinesiska muren syns lätt med blotta ögat från månen|0
Vasaskeppet sjönk på sin första resa|1
Karl XII dog av en kula|1
Drottning Silvia är född i Tyskland|1
Kungen av Sverige har rätt att stifta lagar|0
Sveriges nationalsång nämner ordet Sverige i första versen|0
Gotland är Sveriges största ö|1
Öland är Sveriges näst största ö|1
Vättern är större än Vänern|0
Det finns en ort i Norge som heter Hell|1
ABBA bildades i Göteborg|0
Roxette bestod av Per Gessle och Marie Fredriksson|1
Zlatan är född i Malmö|1
Björn Borg vann Wimbledon fem gånger i rad|1
Sverige har vunnit herrarnas fotbolls-VM|0
En fotbollsplan måste alltid vara exakt 100 meter lång|0
En maraton är 42 195 meter|1
Basket uppfanns med en persikokorg som mål|1
Det fält på darttavlan som ger mest är värt 60 poäng|1
Nintendo började med att göra spelkort|1
Mario hette från början Jumpman|1
Pac-Man är inspirerad av en pizza där en bit saknas, enligt skaparen|1
Playstation görs av Nintendo|0
Den första iPhonen hade 5G|0
Bluetooth är döpt efter en dansk kung|1
QR-koden uppfanns i Japan|1
Spotify startade i Sverige|1
Youtubes första klipp spelades in på en djurpark|1
Emoji är ett japanskt ord|1
Harry Potter bor i skrubben under trappan i början|1
Darth Vader säger repliken "Luke, I am your father" exakt så|0
Toy Story var den första långfilmen helt gjord i dator|1
Namnet Shrek liknar ett ord som betyder skräck på jiddisch|1
Titanic var den första filmen som vann en Oscar|0
Simpsons har gul hud|1
Tom Cruise är över två meter lång|0
Mona Lisa saknar tydliga ögonbryn|1
Van Gogh skar av en del av sitt öra|1
Eiffeltornet kan bli högre på sommaren|1
Big Ben är egentligen namnet på klockan inuti tornet|1
Frihetsgudinnan var kopparfärgad från början|1
Las Vegas ligger i Kalifornien|0
Hawaii är en delstat i USA|1
Det är mindre än tio mil mellan Alaska och Ryssland|1
Afrika är ett land|0
Island har inga skogar alls|0
Vatikanstaten ligger inuti Rom|1
Monaco är större än Gotland|0
`;
export const TL6=`Slaget vid Hastings|1066
Magna Carta undertecknas|1215
Marco Polo reser mot Kina|1271
Gutenberg trycker sin bibel|1455
Karl XII skjuts i Norge|1718
Gustav III skjuts på maskeradbalen|1792
Slaget vid Waterloo|1815
Göta kanal invigs|1832
Första järnvägen för allmän trafik i Sverige|1856
Suezkanalen öppnar|1869
Glödlampan får sitt genombrott med Edison|1879
Första bilen från Benz patenteras|1886
Bröderna Wright flyger|1903
T-Forden börjar säljas|1908
Första världskriget börjar|1914
Första världskriget tar slut|1918
Tutankhamuns grav hittas|1922
Penicillinet upptäcks|1928
Börskraschen på Wall Street|1929
Golden Gate-bron öppnar|1937
Andra världskriget börjar|1939
FN bildas|1945
Indien blir självständigt|1947
Mount Everest bestigs första gången|1953
Elizabeth II kröns|1953
Tunnelbanan i Stockholm öppnar|1950
Dna-strukturen beskrivs|1953
Sputnik skjuts upp|1957
Sverige spelar VM-final i fotboll hemma|1958
Martin Luther King håller sitt drömtal|1963
Beatles släpper Abbey Road|1969
Björn Borg vinner sitt första Wimbledon|1976
Star Wars: Rymdimperiet slår tillbaka har premiär|1980
Mtv startar|1981
CD-skivan börjar säljas|1982
Världens första sms skickas|1992
Tunneln under Engelska kanalen öppnar|1994
Sverige röstar nej till euron|2003
Stormen Gudrun drar in över Sverige|2005
Pluto slutar räknas som planet|2006
Askmolnet från Island stoppar flygen|2010
Kronprinsessan Estelle föds|2012
Curiosity landar på Mars|2012
Notre-Dame i Paris brinner|2019
Fartyget Ever Given fastnar i Suezkanalen|2021
Sverige vinner Eurovision med Loreen andra gången|2023
Kung Charles III kröns|2023
Måns Zelmerlöw vinner Eurovision|2015
Carola vinner Eurovision med Fångad av en stormvind|1991
Herreys vinner Eurovision|1984
Charlotte Perrelli vinner Eurovision|1999
Tamagotchin släpps i Japan|1996
Furbyn släpps|1998
Nintendo DS släpps|2004
Playstation 2 släpps|2000
Guitar Hero släpps|2005
Among Us släpps|2018
Red Dead Redemption 2 släpps|2018
Disneys Askungen har premiär|1950
Djungelboken från Disney har premiär|1967
Grease har premiär på bio|1978
Alien har premiär|1979
Dirty Dancing har premiär|1987
Pretty Woman har premiär|1990
Jurassic Park har premiär|1993
Forrest Gump har premiär|1994
The Matrix har premiär|1999
Första Sagan om ringen-filmen har premiär|2001
Hitta Nemo har premiär|2003
The Dark Knight har premiär|2008
Inception har premiär|2010
Frost 2 har premiär|2019
Oppenheimer har premiär|2023
Simpsons börjar sändas som egen serie|1989
Sopranos har premiär|1999
Game of Thrones har premiär|2011
House of Cards har premiär på Netflix|2013
Solsidan har premiär|2010
Idol har premiär i Sverige|2004
Let's Dance har premiär i Sverige|2006
Spice Girls släpper Wannabe|1996
Queen släpper Bohemian Rhapsody|1975
Nirvana släpper Nevermind|1991
Lady Gaga släpper Poker Face|2008
Adele släpper Rolling in the Deep|2010
Despacito släpps|2017
Avicii släpper Wake Me Up|2013
Robyn släpper Dancing On My Own|2010
Swedish House Mafia släpper Don't You Worry Child|2012`;
export const CL6=`Hur många trappsteg har Empire State Building till våning 86 ungefär?|1576|steg
Hur högt är Empire State Building med antenn ungefär?|443|meter
Hur hög är Big Bens torn ungefär?|96|meter
Hur högt är Colosseum i Rom ungefär?|48|meter
Hur hög är Cheopspyramiden idag ungefär?|139|meter
Hur lång är Kinesiska muren enligt den stora mätningen 2012 ungefär?|21196|km
Hur lång är Nilen ungefär?|6650|km
Hur lång är Donau ungefär?|2850|km
Hur långt är det i luftlinje mellan Stockholm och Malmö ungefär?|510|km
Hur långt är det i luftlinje mellan Stockholm och London ungefär?|1430|km
Hur långt är det i luftlinje mellan Stockholm och New York ungefär?|6300|km
Hur lång är Sveriges kust på fastlandet ungefär?|3218|km
Hur stor är Gotland till ytan ungefär?|3140|kvadratkilometer
Hur djup är Östersjön som djupast?|459|meter
Hur högt över havet ligger Åreskutans topp?|1420|meter
Hur högt över havet ligger Vänern ungefär?|44|meter
Hur hög är Mont Blanc ungefär?|4806|meter
Hur hög är Kilimanjaro?|5895|meter
Hur hög är Galdhøpiggen, Norges högsta berg?|2469|meter
Hur många månader tar en elefants graviditet ungefär?|22|månader
Hur många dagar är en katt dräktig ungefär?|65|dagar
Hur lång tid tar det för ett hönsägg att kläckas?|21|dagar
Hur tung är en fullvuxen blåval ungefär?|150|ton
Hur lång kan en blåval bli ungefär?|30|meter
Hur lång blir en giraff ungefär?|5|meter
Hur fort springer en gepard som mest ungefär?|110|km/h
Hur fort kan en pilgrimsfalk dyka ungefär?|320|km/h
Hur många tänder har en vuxen hund?|42|tänder
Hur många tänder har en vuxen katt?|30|tänder
Hur många slag slår hjärtat per dygn ungefär?|100000|slag
Hur många muskler har människokroppen ungefär?|640|muskler
Hur mycket väger en vuxen människas hjärna ungefär?|1400|gram
Hur många hårstrån har man på huvudet ungefär?|100000|hårstrån
Hur lång är tunntarmen ungefär?|6|meter
Hur många kalorier har en Big Mac ungefär?|500|kalorier
Hur många kalorier har en banan ungefär?|100|kalorier
Hur många gram väger ett vanligt ägg ungefär?|60|gram
Hur många bönor går det åt till en kopp kaffe ungefär?|70|bönor
Hur många tangenter har en vanlig oktav på ett piano, svarta och vita?|12|tangenter
Hur många brickor finns i svenska Scrabble?|100|brickor
Hur många rutor har spelplanen i Monopol?|40|rutor
Hur många ansikten har Rubiks kub i små färgade fält totalt?|54|fält
Hur många prickar har ett domino med dubbelsexa?|12|prickar
Hur många kägler står det i bowling?|10|käglor
Vad är den högsta poängen i bowling?|300|poäng
Vad är högsta möjliga utgång i dart?|170|poäng
Hur många sömmar har en baseboll?|108|sömmar
Hur många paneler har en klassisk svartvit fotboll?|32|paneler
Hur högt sitter basketkorgen?|305|cm
Hur bred är ett fotbollsmål?|732|cm
Hur högt är ett fotbollsmål?|244|cm
Hur långt är en straff i fotboll från mållinjen?|11|meter
Vilket år föddes Pippi som bok?|1945|
Vilket år föddes Björn Borg?|1956|
Vilket år föddes kronprinsessan Victoria?|1977|
Vilket år föddes Zara Larsson?|1997|
Vilket år föddes Greta Thunberg?|2003|
Vilket år föddes Leonardo DiCaprio?|1974|
Vilket år föddes Beyoncé?|1981|
Vilket år föddes Cristiano Ronaldo?|1985|
Vilket år föddes Lionel Messi?|1987|
Vilket år föddes William Shakespeare?|1564|
Vilket år föddes Mozart?|1756|
Hur gammal blev Mozart?|35|år
Hur gammal blev Marilyn Monroe?|36|år
Hur gammal blev Elvis Presley?|42|år
Hur gammal blev Albert Einstein?|76|år
Hur gammal blev drottning Elizabeth II?|96|år
Hur många år satt drottning Elizabeth II på tronen?|70|år
Hur många album spelade Beatles in i studion, officiellt i England?|12|album
Hur många färger har regnbågen brukar man säga?|7|färger
Hur många minuter tar ljuset från solen till jorden ungefär?|8|minuter
`;
export const FIB6=`Vad är förbjudet att göra med duvor på Markusplatsen i Venedig?|Mata dem
Vilken färg har en isbjörns hud?|Svart
Vad används som valuta i vissa amerikanska fängelser i stället för cigaretter?|Snabbnudlar
Vad hette Googles första namn?|BackRub
Vad kan en kräfta göra om den tappar en klo?|Låta en ny växa ut
Vilken grönsak såldes som medicin i USA på 1830-talet?|Tomat
Vilken stinkande frukt är förbjuden på Singapores tunnelbana?|Durian
Vad är det officiella djuret i Skottland?|En enhörning
Vilket djur tog gruvarbetare med sig för att upptäcka giftgas?|Kanariefågeln
Vad är Lachanofobi rädsla för?|Grönsaker
Vad är Koulrofobi rädsla för?|Clowner
Vad kallas rädslan för långa ord på skämt?|Hippopotomonstrosesquippedaliofobi
Vad bygger en hane av lövsalsfågel för att imponera?|Ett dekorerat bo
Vad ger en pingvinhane till honan han gillar?|En fin sten
Vad håller uttrar varandra i när de sover?|Tassarna
Vad kan en kolibri inte göra med sina ben?|Gå
Vad kastar folk på varandra under La Tomatina i Spanien?|Tomater
Vad kastar man i VM i Finland varje sommar?|Mobiltelefoner
Vad bär man på ryggen i en finsk tävling från Sonkajärvi?|Sin fru
Vad rullar engelsmän nerför en brant backe varje vår?|En ost
Vad tävlar man om att göra i Air Guitar-VM?|Spela luftgitarr
Vad badar japanska makaker i?|Varma källor
Vad fick kosmonauter länge med sig för att skydda sig vid landning i Sibirien?|En pistol
Vad skickade Nasa ut i rymden på en guldskiva 1977?|Ljud från jorden
Vad spelade astronauten Alan Shepard på månen?|Golf
Vad utbröt i Strasbourg 1518 och gick inte att stoppa?|Dansande
Vad översvämmade Boston 1919 och dödade 21 personer?|Melass
Vilken fågel förlorade Australiens armé ett så kallat krig mot 1932?|Emun
Vad hade Tycho Brahe ett löst exemplar av i metall?|Näsa
Vad använde romarna som munskölj?|Urin
Vad är Sveriges vanligaste efternamn?|Andersson
Vad heter Sveriges kortaste ortnamn?|Å
Vilket litet djur i trädgården kan ha tusentals tänder?|Snigeln
Vad har en räka hjärtat i?|Huvudet
Vad smakar fjärilar med?|Fötterna
Vad gör en sengångare bara en gång i veckan?|Går på toaletten
Vilken färg har flodhästens skyddande svett?|Röd`;
