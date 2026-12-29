/* English, German and IPA for the A1 and A2 words, verbs and phrases:
   "fr|ipa|en|de". The Ukrainian side lives in data.js, data-mots.js and data-verbs.js. */
const BASIC_TR = new Map(`
l'Algérie (f.)|lalʒeʁi|Algeria|Algerien
l'Allemagne (f.)|lalmaɲ|Germany|Deutschland
l'Argentine (f.)|laʁʒɑ̃tin|Argentina|Argentinien
la Belgique|la bɛlʒik|Belgium|Belgien
le Brésil|lə bʁezil|Brazil|Brasilien
le Cameroun|lə kamʁun|Cameroon|Kamerun
le Canada|lə kanada|Canada|Kanada
la Chine|la ʃin|China|China
la Colombie|la kolɔ̃bi|Colombia|Kolumbien
le Congo|lə kɔ̃ɡo|Congo|der Kongo
la Corée|la koʁe|Korea|Korea
l'Espagne (f.)|lɛspaɲ|Spain|Spanien
les États-Unis (m. pl.)|lez etazyni|the United States|die Vereinigten Staaten
la France|la fʁɑ̃s|France|Frankreich
l'Inde (f.)|lɛ̃d|India|Indien
l'Italie (f.)|litali|Italy|Italien
le Japon|lə ʒapɔ̃|Japan|Japan
le Maroc|lə maʁɔk|Morocco|Marokko
le Mexique|lə mɛksik|Mexico|Mexiko
les Pays-Bas (m. pl.)|le pɛiba|the Netherlands|die Niederlande
la Pologne|la polɔɲ|Poland|Polen
la République tchèque|la ʁepyblik tʃɛk|the Czech Republic|Tschechien
la Russie|la ʁysi|Russia|Russland
le Sénégal|lə seneɡal|Senegal|der Senegal
la Suisse|la sɥis|Switzerland|die Schweiz
la Tunisie|la tynizi|Tunisia|Tunesien
l'Ukraine (f.)|lykʁɛn|Ukraine|die Ukraine
le Vietnam|lə vjɛtnam|Vietnam|Vietnam
algérien(ne)|alʒeʁjɛ̃, alʒeʁjɛn|Algerian|algerisch; der Algerier, die Algerierin
allemand(e)|almɑ̃, almɑ̃d|German|deutsch; der/die Deutsche
américain(e)|ameʁikɛ̃, ameʁikɛn|American|amerikanisch; der Amerikaner, die Amerikanerin
argentin(e)|aʁʒɑ̃tɛ̃, aʁʒɑ̃tin|Argentinian|argentinisch; der Argentinier, die Argentinierin
belge|bɛlʒ|Belgian|belgisch; der Belgier, die Belgierin
brésilien(ne)|bʁeziljɛ̃, bʁeziljɛn|Brazilian|brasilianisch; der Brasilianer, die Brasilianerin
camerounais(e)|kamʁunɛ, kamʁunɛz|Cameroonian|kamerunisch; der Kameruner, die Kamerunerin
canadien(ne)|kanadjɛ̃, kanadjɛn|Canadian|kanadisch; der Kanadier, die Kanadierin
chinois(e)|ʃinwa, ʃinwaz|Chinese|chinesisch; der Chinese, die Chinesin
colombien(ne)|kolɔ̃bjɛ̃, kolɔ̃bjɛn|Colombian|kolumbianisch; der Kolumbianer, die Kolumbianerin
congolais(e)|kɔ̃ɡolɛ, kɔ̃ɡolɛz|Congolese|kongolesisch; der Kongolese, die Kongolesin
coréen(ne)|koʁeɛ̃, koʁeɛn|Korean|koreanisch; der Koreaner, die Koreanerin
espagnol(e)|ɛspaɲɔl|Spanish|spanisch; der Spanier, die Spanierin
français(e)|fʁɑ̃sɛ, fʁɑ̃sɛz|French|französisch; der Franzose, die Französin
hollandais(e)|ɔlɑ̃dɛ, ɔlɑ̃dɛz|Dutch|holländisch; der Holländer, die Holländerin
indien(ne)|ɛ̃djɛ̃, ɛ̃djɛn|Indian|indisch; der Inder, die Inderin
italien(ne)|italjɛ̃, italjɛn|Italian|italienisch; der Italiener, die Italienerin
japonais(e)|ʒaponɛ, ʒaponɛz|Japanese|japanisch; der Japaner, die Japanerin
marocain(e)|maʁokɛ̃, maʁokɛn|Moroccan|marokkanisch; der Marokkaner, die Marokkanerin
mexicain(e)|mɛksikɛ̃, mɛksikɛn|Mexican|mexikanisch; der Mexikaner, die Mexikanerin
polonais(e)|polonɛ, polonɛz|Polish|polnisch; der Pole, die Polin
russe|ʁys|Russian|russisch; der Russe, die Russin
sénégalais(e)|seneɡalɛ, seneɡalɛz|Senegalese|senegalesisch; der Senegalese, die Senegalesin
suisse|sɥis|Swiss|schweizerisch; der Schweizer, die Schweizerin
tchèque|tʃɛk|Czech|tschechisch; der Tscheche, die Tschechin
tunisien(ne)|tynizjɛ̃, tynizjɛn|Tunisian|tunesisch; der Tunesier, die Tunesierin
ukrainien(ne)|ykʁɛnjɛ̃, ykʁɛnjɛn|Ukrainian|ukrainisch; der Ukrainer, die Ukrainerin
vietnamien(ne)|vjɛtnamjɛ̃, vjɛtnamjɛn|Vietnamese|vietnamesisch; der Vietnamese, die Vietnamesin
le nom|lə nɔ̃|surname|der Nachname
le prénom|lə pʁenɔ̃|first name|der Vorname
la date de naissance|la dat də nɛsɑ̃s|date of birth|das Geburtsdatum
le lieu de naissance|lə ljø də nɛsɑ̃s|place of birth|der Geburtsort
le pays|lə pɛi|country|das Land
la ville|la vil|town, city|die Stadt
l'adresse mail (f.)|ladʁɛs mɛl|email address|die E-Mail-Adresse
le mail|lə mɛl|email|die E-Mail
le compte Facebook|lə kɔ̃t fɛjsbuk|Facebook account|das Facebook-Konto
le numéro de téléphone|lə nymeʁo də telefɔn|phone number|die Telefonnummer
l'art (m.)|laʁ|art|die Kunst
le cinéma|lə sinema|cinema|das Kino
la langue|la lɑ̃ɡ|language|die Sprache
la musique|la myzik|music|die Musik
le sport|lə spɔʁ|sport|der Sport
trente-deux|tʁɑ̃tdø|thirty-two|zweiunddreißig
trente-trois|tʁɑ̃ttʁwa|thirty-three|dreiunddreißig
trente-neuf|tʁɑ̃tnœf|thirty-nine|neununddreißig
quarante|kaʁɑ̃t|forty|vierzig
quarante et un|kaʁɑ̃t e œ̃|forty-one|einundvierzig
quarante-deux|kaʁɑ̃tdø|forty-two|zweiundvierzig
cinquante|sɛ̃kɑ̃t|fifty|fünfzig
cinquante et un|sɛ̃kɑ̃t e œ̃|fifty-one|einundfünfzig
soixante|swasɑ̃t|sixty|sechzig
soixante et un|swasɑ̃t e œ̃|sixty-one|einundsechzig
soixante-neuf|swasɑ̃tnœf|sixty-nine|neunundsechzig
soixante-dix|swasɑ̃tdis|seventy|siebzig
soixante et onze|swasɑ̃t e ɔ̃z|seventy-one|einundsiebzig
soixante-douze|swasɑ̃tduz|seventy-two|zweiundsiebzig
soixante-dix-neuf|swasɑ̃tdiznœf|seventy-nine|neunundsiebzig
quatre-vingts|katʁvɛ̃|eighty|achtzig
quatre-vingt-un|katʁvɛ̃œ̃|eighty-one|einundachtzig
quatre-vingt-dix|katʁvɛ̃dis|ninety|neunzig
quatre-vingt-onze|katʁvɛ̃tɔ̃z|ninety-one|einundneunzig
quatre-vingt-dix-neuf|katʁvɛ̃diznœf|ninety-nine|neunundneunzig
cent|sɑ̃|one hundred|hundert
septante (Suisse, Belgique)|sɛptɑ̃t|seventy (Switzerland, Belgium)|siebzig (Schweiz, Belgien)
huitante (Suisse)|ɥitɑ̃t|eighty (Switzerland)|achtzig (Schweiz)
nonante (Suisse, Belgique)|nonɑ̃t|ninety (Switzerland, Belgium)|neunzig (Schweiz, Belgien)
l'appartement|lapaʁtəmɑ̃|flat, apartment|die Wohnung
la mer|la mɛʁ|sea|das Meer
la plage|la plaʒ|beach|der Strand
le quartier|lə kaʁtje|neighbourhood|das Viertel
la rue|la ʁy|street|die Straße
l'université (f.)|lynivɛʁsite|university|die Universität
l'instrument de musique (m.)|lɛ̃stʁymɑ̃ də myzik|musical instrument|das Musikinstrument
la guitare|la ɡitaʁ|guitar|die Gitarre
le piano|lə pjano|piano|das Klavier
le festival|lə fɛstival|festival|das Festival
le film|lə film|film|der Film
la place de cinéma|la plas də sinema|cinema ticket|die Kinokarte
la danse|la dɑ̃s|dance, dancing|der Tanz, das Tanzen
danser|dɑ̃se|to dance|tanzen
la marche|la maʁʃ|walking|das Gehen, das Wandern
marcher|maʁʃe|to walk|zu Fuß gehen
la natation|la natasjɔ̃|swimming|das Schwimmen
nager|naʒe|to swim|schwimmen
le ski|lə ski|skiing; ski|das Skifahren; der Ski
skier|skje|to ski|Ski fahren
les grands-parents (m.)|le ɡʁɑ̃paʁɑ̃|grandparents|die Großeltern
la grand-mère|la ɡʁɑ̃mɛʁ|grandmother|die Großmutter
le grand-père|lə ɡʁɑ̃pɛʁ|grandfather|der Großvater
les parents|le paʁɑ̃|parents|die Eltern
la mère|la mɛʁ|mother|die Mutter
maman|mamɑ̃|mum|Mama
le père|lə pɛʁ|father|der Vater
papa|papa|dad|Papa
les enfants|lez ɑ̃fɑ̃|children|die Kinder
le fils|lə fis|son|der Sohn
la fille|la fij|daughter; girl|die Tochter; das Mädchen
la fille unique|la fij ynik|only daughter|die einzige Tochter, das Einzelkind
le frère|lə fʁɛʁ|brother|der Bruder
la sœur|la sœʁ|sister|die Schwester
les petits-enfants (m.)|le pətizɑ̃fɑ̃|grandchildren|die Enkelkinder
le petit-fils|lə pətifis|grandson|der Enkel
la petite-fille|la pətitfij|granddaughter|die Enkelin
l'oncle|lɔ̃kl|uncle|der Onkel
la tante|la tɑ̃t|aunt|die Tante
le/la cousin(e)|lə kuzɛ̃, la kuzin|cousin|der Cousin / die Cousine
le neveu|lə nəvø|nephew|der Neffe
la nièce|la njɛs|niece|die Nichte
célibataire|selibatɛʁ|single, unmarried|ledig
le mariage|lə maʁjaʒ|marriage, wedding|die Ehe, die Hochzeit
le mari|lə maʁi|husband|der Ehemann
la femme|la fam|wife; woman|die Ehefrau; die Frau
marié(e)|maʁje|married|verheiratet
le petit ami / la petite amie|lə pətit ami, la pətit ami|boyfriend / girlfriend|der Freund / die Freundin
l'acteur / l'actrice|laktœʁ, laktʁis|actor / actress|der Schauspieler / die Schauspielerin
le coiffeur / la coiffeuse|lə kwafœʁ, la kwaføz|hairdresser|der Friseur / die Friseurin
l'étudiant(e)|letydjɑ̃, letydjɑ̃t|student|der Student / die Studentin
le/la fleuriste|lə fløʁist, la fløʁist|florist|der Florist / die Floristin
l'infirmier / l'infirmière|lɛ̃fiʁmje, lɛ̃fiʁmjɛʁ|nurse|der Krankenpfleger / die Krankenschwester
l'informaticien(ne)|lɛ̃fɔʁmatisjɛ̃, lɛ̃fɔʁmatisjɛn|computer scientist|der Informatiker / die Informatikerin
le/la professeur(e)|lə pʁofɛsœʁ, la pʁofɛsœʁ|teacher; professor|der Lehrer / die Lehrerin; der Professor / die Professorin
la boucherie|la buʃʁi|butcher's shop|die Metzgerei
le boucher / la bouchère|lə buʃe, la buʃɛʁ|butcher|der Metzger / die Metzgerin
la boulangerie|la bulɑ̃ʒʁi|bakery|die Bäckerei
le boulanger / la boulangère|lə bulɑ̃ʒe, la bulɑ̃ʒɛʁ|baker|der Bäcker / die Bäckerin
l'épicerie (f.)|lepisʁi|grocery shop|das Lebensmittelgeschäft
l'épicier / l'épicière|lepisje, lepisjɛʁ|grocer|der Lebensmittelhändler / die Lebensmittelhändlerin
la fromagerie|la fʁomaʒʁi|cheese shop|das Käsegeschäft
le fromager / la fromagère|lə fʁomaʒe, la fʁomaʒɛʁ|cheese seller|der Käsehändler / die Käsehändlerin
la poissonnerie|la pwasɔnʁi|fishmonger's|das Fischgeschäft
le poissonnier / la poissonnière|lə pwasɔnje, la pwasɔnjɛʁ|fishmonger|der Fischhändler / die Fischhändlerin
le marché|lə maʁʃe|market|der Markt
le supermarché|lə sypɛʁmaʁʃe|supermarket|der Supermarkt
la carte bancaire|la kaʁt bɑ̃kɛʁ|bank card|die Bankkarte
les espèces (f.)|lez ɛspɛs|cash|das Bargeld
les fruits (m.)|le fʁɥi|fruit|das Obst
l'abricot (m.)|labʁiko|apricot|die Aprikose
la cerise|la səʁiz|cherry|die Kirsche
la fraise|la fʁɛz|strawberry|die Erdbeere
la pêche|la pɛʃ|peach|der Pfirsich
la pomme|la pɔm|apple|der Apfel
la tomate|la tomat|tomato|die Tomate
les légumes (m.)|le leɡym|vegetables|das Gemüse
la courgette|la kuʁʒɛt|courgette, zucchini|die Zucchini
les haricots verts (m.)|le aʁiko vɛʁ|green beans|die grünen Bohnen
le poivron|lə pwavʁɔ̃|pepper (vegetable)|die Paprika
la pomme de terre|la pɔm də tɛʁ|potato|die Kartoffel
la salade|la salad|salad; lettuce|der Salat
le pain|lə pɛ̃|bread|das Brot
les viennoiseries (f.)|le vjɛnwazəʁi|breakfast pastries|das Frühstücksgebäck
la baguette|la baɡɛt|baguette|das Baguette
le croissant|lə kʁwasɑ̃|croissant|das Croissant
l'huile d'olive (f.)|lɥil doliv|olive oil|das Olivenöl
les produits laitiers (m.)|le pʁodɥi lɛtje|dairy products|die Milchprodukte
le beurre|lə bœʁ|butter|die Butter
la crème|la kʁɛm|cream|die Sahne
le fromage|lə fʁomaʒ|cheese|der Käse
le fromage de chèvre|lə fʁomaʒ də ʃɛvʁ|goat's cheese|der Ziegenkäse
le yaourt|lə jauʁt|yoghurt|der Joghurt
les céréales (f.)|le seʁeal|cereals|das Getreide, die Frühstücksflocken
la farine|la faʁin|flour|das Mehl
les pâtes|le pat|pasta|die Nudeln
le riz|lə ʁi|rice|der Reis
l'œuf|lœf|egg|das Ei
le poisson|lə pwasɔ̃|fish|der Fisch
le poulet|lə pulɛ|chicken|das Hähnchen
la viande|la vjɑ̃d|meat|das Fleisch
une boîte de|yn bwat də|a box / tin of|eine Schachtel / Dose
une bouteille de|yn butɛj də|a bottle of|eine Flasche
un kilo de|œ̃ kilo də|a kilo of|ein Kilo
un panier de|œ̃ panje də|a basket of|ein Korb
un paquet de|œ̃ pakɛ də|a packet of|eine Packung
un pot de|œ̃ po də|a jar / pot of|ein Glas / Becher
l'addition|ladisjɔ̃|the bill|die Rechnung
la carte|la kaʁt|menu (list of dishes)|die Speisekarte
le menu|lə məny|set menu|das Menü
le/la chef(fe)|lə ʃɛf, la ʃɛf|chef|der Koch / die Köchin, der Küchenchef / die Küchenchefin
commander|kɔmɑ̃de|to order|bestellen
l'entrée (f.)|lɑ̃tʁe|starter|die Vorspeise
le plat|lə pla|dish; main course|das Gericht
le dessert|lə dɛsɛʁ|dessert|der Nachtisch
la formule|la fɔʁmyl|set meal deal|das Tagesmenü (Kombination)
le plat du jour|lə pla dy ʒuʁ|dish of the day|das Tagesgericht
le sel|lə sɛl|salt|das Salz
le poivre|lə pwavʁ|pepper (spice)|der Pfeffer
le sucre|lə sykʁ|sugar|der Zucker
le café|lə kafe|coffee|der Kaffee
le café crème|lə kafe kʁɛm|coffee with cream|der Kaffee mit Sahne
l'eau|lo|water|das Wasser
le jus de fruits|lə ʒy də fʁɥi|fruit juice|der Fruchtsaft
le soda|lə soda|fizzy drink|die Limonade
le thé|lə te|tea|der Tee
la blanquette de veau|la blɑ̃kɛt də vo|veal stew in white sauce|das Kalbsragout in weißer Soße
le croque-monsieur|lə kʁokməsjø|toasted ham and cheese sandwich|der Schinken-Käse-Toast
l'omelette (f.)|lomlɛt|omelette|das Omelett
le steak-frites|lə stɛkfʁit|steak and chips|das Steak mit Pommes
le magret de canard|lə maɡʁɛ də kanaʁ|duck breast|die Entenbrust
la quiche|la kiʃ|quiche|die Quiche
le gâteau|lə ɡato|cake|der Kuchen
la mousse au chocolat|la mus o ʃokola|chocolate mousse|die Mousse au Chocolat
la glace|la ɡlas|ice cream|das Eis
le riz au lait|lə ʁi o lɛ|rice pudding|der Milchreis
la tarte aux pommes|la taʁt o pɔm|apple tart|der Apfelkuchen
l'assiette (f.)|lasjɛt|plate|der Teller
la carafe|la kaʁaf|carafe, jug|die Karaffe
le couteau|lə kuto|knife|das Messer
la cuillère|la kɥijɛʁ|spoon|der Löffel
la fourchette|la fuʁʃɛt|fork|die Gabel
le verre|lə vɛʁ|glass|das Glas
l'avenue (f.)|lavny|avenue|die Allee
le boulevard|lə bulvaʁ|boulevard|der Boulevard
le fleuve|lə fløv|(major) river|der Strom, der Fluss
la place|la plas|square|der Platz
le pont|lə pɔ̃|bridge|die Brücke
le quai|lə ke|quay; platform|das Ufer, der Kai; der Bahnsteig
la banlieue|la bɑ̃ljø|suburb, outskirts|der Vorort
le centre-ville|lə sɑ̃tʁvil|town centre|das Stadtzentrum
la banque|la bɑ̃k|bank|die Bank
le bâtiment|lə batimɑ̃|building|das Gebäude
la bibliothèque|la bibliotɛk|library|die Bibliothek
le commissariat|lə kɔmisaʁja|police station|das Polizeirevier
l'école (f.)|lekɔl|school|die Schule
l'église (f.)|leɡliz|church|die Kirche
la fontaine|la fɔ̃tɛn|fountain|der Brunnen
la gare|la ɡaʁ|railway station|der Bahnhof
le jardin|lə ʒaʁdɛ̃|garden|der Garten
la mairie|la mɛʁi|town hall|das Rathaus
le musée|lə myze|museum|das Museum
le parc|lə paʁk|park|der Park
la poste|la pɔst|post office|die Post
le théâtre|lə teatʁ|theatre|das Theater
les habitants (m.)|lez abitɑ̃|inhabitants|die Einwohner
les touristes (m./f.)|le tuʁist|tourists|die Touristen
à pied|a pje|on foot|zu Fuß
à trottinette|a tʁɔtinɛt|by scooter|mit dem Roller
à vélo|a velo|by bike|mit dem Fahrrad
en bus|ɑ̃ bys|by bus|mit dem Bus
en métro|ɑ̃ metʁo|by underground|mit der U-Bahn
en train|ɑ̃ tʁɛ̃|by train|mit dem Zug
en tramway|ɑ̃ tʁamwɛ|by tram|mit der Straßenbahn
en voiture|ɑ̃ vwatyʁ|by car|mit dem Auto
le covoiturage|lə kovwatyʁaʒ|car sharing (shared ride)|die Mitfahrgelegenheit
les transports en commun (m.)|le tʁɑ̃spɔʁz ɑ̃ kɔmœ̃|public transport|die öffentlichen Verkehrsmittel
l'arrêt (m.)|laʁɛ|stop|die Haltestelle
la carte de transport|la kaʁt də tʁɑ̃spɔʁ|travel card|die Fahrkarte (Abo)
l'itinéraire|litineʁɛʁ|route|die Route, der Weg
la ligne|la liɲ|line|die Linie
la station|la stasjɔ̃|station|die Station
le ticket|lə tikɛ|ticket|das Ticket, der Fahrschein
deux cents|dø sɑ̃|two hundred|zweihundert
trois cent cinquante-deux|tʁwa sɑ̃ sɛ̃kɑ̃tdø|three hundred and fifty-two|dreihundertzweiundfünfzig
mille|mil|one thousand|tausend
deux mille|dø mil|two thousand|zweitausend
dix mille|di mil|ten thousand|zehntausend
un million|œ̃ miljɔ̃|one million|eine Million
deux millions|dø miljɔ̃|two million|zwei Millionen
un milliard|œ̃ miljaʁ|one billion|eine Milliarde
deux milliards|dø miljaʁ|two billion|zwei Milliarden
la chemise|la ʃəmiz|shirt|das Hemd
le costume|lə kɔstym|man's suit|der Anzug
le tailleur|lə tajœʁ|woman's suit|das Kostüm
le gilet|lə ʒilɛ|cardigan; waistcoat|die Strickjacke; die Weste
l'imperméable (m.)|lɛ̃pɛʁmeabl|raincoat|der Regenmantel
la jupe|la ʒyp|skirt|der Rock
le manteau|lə mɑ̃to|coat|der Mantel
le blouson|lə bluzɔ̃|short jacket|die Jacke, der Blouson
le pantalon|lə pɑ̃talɔ̃|trousers|die Hose
le jean|lə dʒin|jeans|die Jeans
le pull|lə pyl|jumper, sweater|der Pullover
la robe|la ʁɔb|dress|das Kleid
le short|lə ʃɔʁt|shorts|die kurze Hose
le tee-shirt|lə tiʃœʁt|T-shirt|das T-Shirt
la veste|la vɛst|jacket|das Sakko, die Jacke
porter|pɔʁte|to carry / to wear|tragen
le bijou, les bijoux|lə biʒu, le biʒu|piece of jewellery, jewellery|das Schmuckstück, der Schmuck
la ceinture|la sɛ̃tyʁ|belt|der Gürtel
le chapeau|lə ʃapo|hat|der Hut
les chaussures|le ʃosyʁ|shoes|die Schuhe
les baskets (f.)|le baskɛt|trainers, sneakers|die Turnschuhe
les bottes (f.)|le bɔt|boots|die Stiefel
la cravate|la kʁavat|tie|die Krawatte
les lunettes de soleil (f.)|le lynɛt də solɛj|sunglasses|die Sonnenbrille
le parapluie|lə paʁaplɥi|umbrella|der Regenschirm
le sac à main|lə sak a mɛ̃|handbag|die Handtasche
blanc / blanche|blɑ̃, blɑ̃ʃ|white|weiß
bleu(e)|blø|blue|blau
gris(e)|ɡʁi, ɡʁiz|grey|grau
jaune|ʒon|yellow|gelb
marron|maʁɔ̃|brown|braun
noir(e)|nwaʁ|black|schwarz
rose|ʁɔz|pink|rosa
rouge|ʁuʒ|red|rot
vert(e)|vɛʁ, vɛʁt|green|grün
en coton|ɑ̃ kotɔ̃|(made of) cotton|aus Baumwolle
en cuir|ɑ̃ kɥiʁ|(made of) leather|aus Leder
en jean|ɑ̃ dʒin|(made of) denim|aus Jeansstoff
en laine|ɑ̃ lɛn|(made of) wool|aus Wolle
les degrés (m.)|le dəɡʁe|degrees|die Grad
la neige|la nɛʒ|snow|der Schnee
le nuage|lə nyaʒ|cloud|die Wolke
l'orage|loʁaʒ|thunderstorm|das Gewitter
la pluie|la plɥi|rain|der Regen
le soleil|lə solɛj|sun|die Sonne
le vent|lə vɑ̃|wind|der Wind
naturellement|natyʁɛlmɑ̃|naturally, of course|natürlich
la batterie (externe)|la batʁi ɛkstɛʁn|battery (power bank)|der Akku (die Powerbank)
les écouteurs (m.)|lez ekutœʁ|earphones|die Kopfhörer
les écouteurs sans fil (m.)|lez ekutœʁ sɑ̃ fil|wireless earphones|die kabellosen Kopfhörer
l'enceinte Bluetooth (f.)|lɑ̃sɛ̃t blutus|Bluetooth speaker|der Bluetooth-Lautsprecher
la montre connectée|la mɔ̃tʁ kɔnɛkte|smartwatch|die Smartwatch
l'ordinateur (m.)|lɔʁdinatœʁ|computer|der Computer
l'ordinateur portable (m.)|lɔʁdinatœʁ pɔʁtabl|laptop|der Laptop
la tablette|la tablɛt|tablet|das Tablet
le téléphone portable|lə telefɔn pɔʁtabl|mobile phone|das Handy
le smartphone|lə smaʁtfɔn|smartphone|das Smartphone
le cadre photo|lə kadʁ foto|photo frame|der Bilderrahmen
le porte-clés|lə pɔʁtkle|key ring|der Schlüsselanhänger
le portefeuille|lə pɔʁtəfœj|wallet|die Brieftasche
le porte-monnaie|lə pɔʁtmɔnɛ|purse|das Portemonnaie
le sac à dos|lə sak a do|backpack|der Rucksack
le sac de sport|lə sak də spɔʁ|sports bag|die Sporttasche
la valise|la valiz|suitcase|der Koffer
la forme|la fɔʁm|shape|die Form
carré(e)|kaʁe|square|quadratisch
rond(e)|ʁɔ̃, ʁɔ̃d|round|rund
rectangulaire|ʁɛktɑ̃ɡylɛʁ|rectangular|rechteckig
le poids|lə pwa|weight|das Gewicht
léger / légère|leʒe, leʒɛʁ|light|leicht
lourd(e)|luʁ, luʁd|heavy|schwer
la taille|la taj|size|die Größe
petit(e)|pəti, pətit|small|klein
grand(e)|ɡʁɑ̃, ɡʁɑ̃d|big, tall|groß
déménager|demenaʒe|to move (house)|umziehen
l'étage (m.)|letaʒ|floor, storey|das Stockwerk
la fenêtre|la fənɛtʁ|window|das Fenster
la maison|la mɛzɔ̃|house|das Haus
la pièce|la pjɛs|room|das Zimmer
le rez-de-chaussée|lə ʁedəʃose|ground floor|das Erdgeschoss
la surface|la syʁfas|surface area|die Fläche
la terrasse|la tɛʁas|terrace|die Terrasse
la chambre|la ʃɑ̃bʁ|bedroom|das Schlafzimmer
la cuisine|la kɥizin|kitchen|die Küche
la salle à manger|la sal a mɑ̃ʒe|dining room|das Esszimmer
la salle de bains|la sal də bɛ̃|bathroom|das Badezimmer
le salon|lə salɔ̃|living room|das Wohnzimmer
les toilettes (f.)|le twalɛt|toilet|die Toilette
l'armoire (f.)|laʁmwaʁ|wardrobe, cupboard|der Schrank
le bureau|lə byʁo|desk; office|der Schreibtisch; das Büro
le canapé|lə kanape|sofa|das Sofa
la chaise|la ʃɛz|chair|der Stuhl
le fauteuil|lə fotœj|armchair|der Sessel
le lit|lə li|bed|das Bett
la table|la tabl|table|der Tisch
la table basse|la tabl bas|coffee table|der Couchtisch
la cuisinière|la kɥizinjɛʁ|cooker, stove|der Herd
le four|lə fuʁ|oven|der Backofen
le four à micro-ondes|lə fuʁ a mikʁoɔ̃d|microwave|die Mikrowelle
le lave-linge = la machine à laver|lə lavlɛ̃ʒ, la maʃin a lave|washing machine|die Waschmaschine
le réfrigérateur = le frigo|lə ʁefʁiʒeʁatœʁ, lə fʁiɡo|fridge|der Kühlschrank
l'aquarium (m.)|lakwaʁjɔm|aquarium|das Aquarium
décorer|dekoʁe|to decorate|dekorieren, schmücken
la lampe|la lɑ̃p|lamp|die Lampe
la plante|la plɑ̃t|plant|die Pflanze
le tableau|lə tablo|painting|das Bild, das Gemälde
le tapis|lə tapi|carpet, rug|der Teppich
la télévision|la televizjɔ̃|television|der Fernseher, das Fernsehen
l'ascenseur (m.)|lasɑ̃sœʁ|lift, elevator|der Aufzug
le balcon|lə balkɔ̃|balcony|der Balkon
le couloir|lə kulwaʁ|corridor|der Flur
l'escalier (m.)|lɛskalje|stairs|die Treppe
le hall|lə ol|hall, lobby|die Eingangshalle
le local à poubelles|lə lokal a pubɛl|bin room|der Müllraum
le local à vélos|lə lokal a velo|bike storage room|der Fahrradraum
la pelouse|la pəluz|lawn|der Rasen
la porte d'entrée|la pɔʁt dɑ̃tʁe|front door|die Eingangstür
la résidence|la ʁezidɑ̃s|residential complex|die Wohnanlage
le/la voisin(e)|lə vwazɛ̃, la vwazin|neighbour|der Nachbar / die Nachbarin
la fuite d'eau|la fɥit do|water leak|das Wasserleck
fonctionner|fɔ̃ksjɔne|to work (of a device)|funktionieren
réparer|ʁepaʁe|to repair|reparieren
la panne|la pan|breakdown|die Panne, der Defekt
la solution|la solysjɔ̃|solution|die Lösung
l'électricien (m.)|lelɛktʁisjɛ̃|electrician|der Elektriker
le peintre|lə pɛ̃tʁ|painter|der Maler
le plombier|lə plɔ̃bje|plumber|der Klempner
le serrurier|lə sɛʁyʁje|locksmith|der Schlosser
l'activité physique (f.)|laktivite fizik|physical activity|die körperliche Aktivität
l'appareil de sport (m.)|lapaʁɛj də spɔʁ|sports equipment, exercise machine|das Sportgerät
le certificat médical|lə sɛʁtifika medikal|medical certificate|das ärztliche Attest
le coach|lə kotʃ|coach, trainer|der Trainer
la douche|la duʃ|shower|die Dusche
le maillot de bain|lə majo də bɛ̃|swimsuit, swimming trunks|der Badeanzug, die Badehose
le sauna|lə sona|sauna|die Sauna
la serviette de bain|la sɛʁvjɛt də bɛ̃|bath towel|das Badetuch
le vestiaire|lə vɛstjɛʁ|changing room|die Umkleidekabine
l'alimentation saine (f.)|lalimɑ̃tasjɔ̃ sɛn|healthy eating|die gesunde Ernährung
la calorie|la kaloʁi|calorie|die Kalorie
le produit|lə pʁodɥi|product|das Produkt
gras / grasse|ɡʁa, ɡʁas|fatty, greasy|fettig
salé(e)|sale|salty|salzig
sucré(e)|sykʁe|sweet|süß
la corde à sauter|la kɔʁd a sote|skipping rope|das Springseil
la course à pied|la kuʁs a pje|running|das Laufen
la gymnastique|la ʒimnastik|gymnastics|die Gymnastik, das Turnen
le judo|lə ʒydo|judo|das Judo
la marche rapide|la maʁʃ ʁapid|brisk walking|das schnelle Gehen, das Walking
la musculation|la myskylasjɔ̃|weight training|das Krafttraining
le rugby|lə ʁyɡbi|rugby|das Rugby
le tennis|lə tenis|tennis|das Tennis
le volley-ball|lə vɔlɛbol|volleyball|der Volleyball
le yoga|lə joɡa|yoga|das Yoga
le lard|lə laʁ|bacon fat, lard|der Speck
le sarrasin|lə saʁazɛ̃|buckwheat|der Buchweizen
le bras|lə bʁa|arm|der Arm
le dos|lə do|back|der Rücken
le genou|lə ʒənu|knee|das Knie
la gorge|la ɡɔʁʒ|throat|der Hals, die Kehle
la jambe|la ʒɑ̃b|leg|das Bein
la main|la mɛ̃|hand|die Hand
le pied|lə pje|foot|der Fuß
la tête|la tɛt|head|der Kopf
le ventre|lə vɑ̃tʁ|belly, stomach|der Bauch
la bouche|la buʃ|mouth|der Mund
la dent|la dɑ̃|tooth|der Zahn
le nez|lə ne|nose|die Nase
l'œil (m.), les yeux|lœj, lez jø|eye, eyes|das Auge, die Augen
l'oreille|loʁɛj|ear|das Ohr
mesurer|məzyʁe|to measure; to be … tall|messen; … groß sein
peser|pəze|to weigh|wiegen
le mètre|lə mɛtʁ|metre|der Meter
le kilo|lə kilo|kilo|das Kilo
la fièvre|la fjɛvʁ|fever|das Fieber
la grippe|la ɡʁip|flu|die Grippe
malade|malad|ill, sick|krank
le rhume|lə ʁym|cold|der Schnupfen
tousser|tuse|to cough|husten
la toux|la tu|cough|der Husten
l'hôpital|lopital|hospital|das Krankenhaus
la pharmacie|la faʁmasi|pharmacy|die Apotheke
le paracétamol|lə paʁasetamɔl|paracetamol|das Paracetamol
la radio|la ʁadjo|X-ray; radio|die Röntgenaufnahme; das Radio
le sirop|lə siʁo|syrup|der Sirup, der Hustensaft
la visite à domicile|la vizit a domisil|home visit|der Hausbesuch
la vitamine|la vitamin|vitamin|das Vitamin
le/la dentiste|lə dɑ̃tist, la dɑ̃tist|dentist|der Zahnarzt / die Zahnärztin
le médecin|lə medəsɛ̃|doctor|der Arzt / die Ärztin
le/la docteur(e)|lə dɔktœʁ, la dɔktœʁ|doctor|der Doktor / die Doktorin
le pharmacien / la pharmacienne|lə faʁmasjɛ̃, la faʁmasjɛn|pharmacist|der Apotheker / die Apothekerin
content(e)|kɔ̃tɑ̃, kɔ̃tɑ̃t|pleased, happy|zufrieden, froh
fatigué(e)|fatiɡe|tired|müde
heureux / heureuse|øʁø, øʁøz|happy|glücklich
malheureux / malheureuse|maløʁø, maløʁøz|unhappy|unglücklich
inquiet / inquiète|ɛ̃kjɛ, ɛ̃kjɛt|worried|besorgt, beunruhigt
stressé(e)|stʁɛse|stressed|gestresst
triste|tʁist|sad|traurig
joyeux / joyeuse|ʒwajø, ʒwajøz|cheerful|fröhlich
le champ|lə ʃɑ̃|field|das Feld
le chemin|lə ʃəmɛ̃|path, way|der Weg
la forêt|la foʁɛ|forest|der Wald
le lac|lə lak|lake|der See
la rivière|la ʁivjɛʁ|river|der Fluss
l'arbre (m.)|laʁbʁ|tree|der Baum
la fleur|la flœʁ|flower|die Blume
l'herbe (f.)|lɛʁb|grass|das Gras
le canard|lə kanaʁ|duck|die Ente
le chat|lə ʃa|cat|die Katze
le cheval, les chevaux|lə ʃəval, le ʃəvo|horse, horses|das Pferd, die Pferde
le chien|lə ʃjɛ̃|dog|der Hund
le lapin|lə lapɛ̃|rabbit|das Kaninchen
l'oiseau|lwazo|bird|der Vogel
la poule|la pul|hen|das Huhn, die Henne
la vache|la vaʃ|cow|die Kuh
faire du bateau|fɛʁ dy bato|to go boating|Boot fahren
faire de la plongée|fɛʁ də la plɔ̃ʒe|to go diving|tauchen
pique-niquer|piknike|to have a picnic|picknicken
le contrat|lə kɔ̃tʁa|contract|der Vertrag
les horaires (m.)|lez oʁɛʁ|working hours, timetable|die Arbeitszeiten, der Zeitplan
la machine à café|la maʃin a kafe|coffee machine|die Kaffeemaschine
la pause-déjeuner|la pozdeʒøne|lunch break|die Mittagspause
le poste|lə pɔst|position, post|die Stelle
le restaurant d'entreprise|lə ʁɛstoʁɑ̃ dɑ̃tʁəpʁiz|staff canteen|die Betriebskantine
le salaire|lə salɛʁ|salary|das Gehalt
le télétravail|lə teletʁavaj|remote work|die Telearbeit
faire du télétravail|fɛʁ dy teletʁavaj|to work from home|im Homeoffice arbeiten
l'agriculteur / l'agricultrice|laɡʁikyltœʁ, laɡʁikyltʁis|farmer|der Landwirt / die Landwirtin
l'artiste (m./f.)|laʁtist|artist|der Künstler / die Künstlerin
le chauffeur|lə ʃofœʁ|driver|der Fahrer
le comédien / la comédienne|lə komedjɛ̃, la komedjɛn|(stage) actor / actress|der Schauspieler / die Schauspielerin
le danseur / la danseuse|lə dɑ̃sœʁ, la dɑ̃søz|dancer|der Tänzer / die Tänzerin
le/la journaliste|lə ʒuʁnalist, la ʒuʁnalist|journalist|der Journalist / die Journalistin
le/la libraire|lə libʁɛʁ, la libʁɛʁ|bookseller|der Buchhändler / die Buchhändlerin
le/la photographe|lə fotoɡʁaf, la fotoɡʁaf|photographer|der Fotograf / die Fotografin
le policier / la policière|lə polisje, la polisjɛʁ|police officer|der Polizist / die Polizistin
communiquer|kɔmynike|to communicate|kommunizieren
écrire un mail|ekʁiʁ œ̃ mɛl|to write an email|eine E-Mail schreiben
lire un rapport|liʁ œ̃ ʁapɔʁ|to read a report|einen Bericht lesen
s'organiser|sɔʁɡanize|to get organised|sich organisieren
préparer une réunion|pʁepaʁe yn ʁeynjɔ̃|to prepare a meeting|eine Besprechung vorbereiten
travailler sur un dossier|tʁavaje syʁ œ̃ dɔsje|to work on a project, a file|an einem Projekt, einer Akte arbeiten
le courriel|lə kuʁjɛl|email|die E-Mail
la visioconférence|la vizjokɔ̃feʁɑ̃s|video conference|die Videokonferenz
le/la collègue|lə kɔlɛɡ, la kɔlɛɡ|colleague|der Kollege, die Kollegin
le directeur / la directrice|lə diʁɛktœʁ, la diʁɛktʁis|director, manager|der Direktor / die Direktorin
l'équipe (f.)|lekip|team|die Mannschaft
le/la responsable|lə ʁɛspɔ̃sabl, la ʁɛspɔ̃sabl|person in charge, manager|der/die Verantwortliche, der Leiter / die Leiterin
la grande surface|la ɡʁɑ̃d syʁfas|large supermarket|der große Supermarkt
le client / la cliente|lə kliɑ̃, la kliɑ̃t|customer|der Kunde / die Kundin
le chariot|lə ʃaʁjo|trolley|der Einkaufswagen
le panier|lə panje|basket|der Korb
le rayon|lə ʁɛjɔ̃|department, aisle|die Abteilung, das Regal
faire ses achats|fɛʁ sez aʃa|to do one's shopping|einkaufen
la caisse|la kɛs|checkout, till|die Kasse
la livraison à domicile|la livʁɛzɔ̃ a domisil|home delivery|die Lieferung nach Hause
livrer|livʁe|to deliver|liefern
les produits frais (m.)|le pʁodɥi fʁɛ|fresh produce|die frischen Produkte
le marchand de fruits et légumes|lə maʁʃɑ̃ də fʁɥiz e leɡym|greengrocer|der Obst- und Gemüsehändler
un peu plus|œ̃ pø plys|a little more|ein bisschen mehr
faire la cuisine|fɛʁ la kɥizin|to cook|kochen
le cuisinier / la cuisinière|lə kɥizinje, la kɥizinjɛʁ|cook|der Koch / die Köchin
préparer un plat|pʁepaʁe œ̃ pla|to prepare a dish|ein Gericht zubereiten
la recette|la ʁəsɛt|recipe|das Rezept
le livre de cuisine|lə livʁ də kɥizin|cookbook|das Kochbuch
la moutarde|la mutaʁd|mustard|der Senf
hier soir|jɛʁ swaʁ|last night, yesterday evening|gestern Abend
la casserole|la kasʁɔl|saucepan|der Kochtopf
la poêle|la pwal|frying pan|die Pfanne
le moule à tarte|lə mul a taʁt|tart tin|die Tarteform
le moule à gâteau|lə mul a ɡato|cake tin|die Kuchenform
la cocotte|la kokɔt|casserole dish|der Schmortopf
le couvercle|lə kuvɛʁkl|lid|der Deckel
le saladier|lə saladje|salad bowl|die Salatschüssel
mettre la table|mɛtʁ la tabl|to set the table|den Tisch decken
le bouchon|lə buʃɔ̃|cork; stopper|der Korken; der Verschluss
la bouteille|la butɛj|bottle|die Flasche
la carafe d'eau|la kaʁaf do|jug of water|die Karaffe Wasser
le cendrier|lə sɑ̃dʁie|ashtray|der Aschenbecher
la serviette|la sɛʁvjɛt|napkin; towel|die Serviette; das Handtuch
le tire-bouchon|lə tiʁbuʃɔ̃|corkscrew|der Korkenzieher
la nappe|la nap|tablecloth|die Tischdecke
le petit déjeuner|lə pəti deʒøne|breakfast|das Frühstück
le bol|lə bɔl|bowl|die Schale
la tasse|la tas|cup|die Tasse
la confiture|la kɔ̃fityʁ|jam|die Marmelade
la cafetière|la kaftjɛʁ|coffee pot, coffee maker|die Kaffeekanne, die Kaffeemaschine
la tartine|la taʁtin|slice of bread with spread|das bestrichene Brot
la théière|la tejɛʁ|teapot|die Teekanne
la passoire à thé|la paswaʁ a te|tea strainer|das Teesieb
parler|paʁle|to speak|sprechen
aimer|ɛme|to love, to like|lieben, mögen
manger|mɑ̃ʒe|to eat|essen
chanter|ʃɑ̃te|to sing|singen
regarder|ʁəɡaʁde|to look at, to watch|ansehen, schauen
écouter|ekute|to listen|hören, zuhören
travailler|tʁavaje|to work|arbeiten
jouer|ʒwe|to play|spielen
habiter|abite|to live|wohnen
étudier|etydje|to study|lernen, studieren
demander|dəmɑ̃de|to ask|fragen, bitten
arriver|aʁive|to arrive|ankommen
commencer|kɔmɑ̃se|to begin|anfangen
fermer|fɛʁme|to close|schließen
donner|dɔne|to give|geben
penser|pɑ̃se|to think|denken
visiter|vizite|to visit (a place)|besichtigen
apporter|apɔʁte|to bring|(mit)bringen
acheter|aʃte|to buy|kaufen
adorer|adoʁe|to love, to adore|sehr mögen, lieben
chercher|ʃɛʁʃe|to look for|suchen
détester|detɛste|to hate|hassen, verabscheuen
entrer|ɑ̃tʁe|to enter|eintreten
tomber|tɔ̃be|to fall|fallen
rêver|ʁɛve|to dream|träumen
garder|ɡaʁde|to keep|behalten, aufbewahren
cuisiner|kɥizine|to cook|kochen
gagner|ɡaɲe|to win|gewinnen
montrer|mɔ̃tʁe|to show|zeigen
raconter|ʁakɔ̃te|to tell|erzählen
répéter|ʁepete|to repeat|wiederholen
trouver|tʁuve|to find|finden
quitter|kite|to leave|verlassen
apprécier|apʁesje|to appreciate|schätzen
utiliser|ytilize|to use|benutzen
bonjour|bɔ̃ʒuʁ|hello, good morning|guten Tag
bonsoir|bɔ̃swaʁ|good evening|guten Abend
salut|saly|hi; bye|hallo; tschüss
au revoir|o ʁəvwaʁ|goodbye|auf Wiedersehen
merci|mɛʁsi|thank you|danke
merci beaucoup|mɛʁsi boku|thank you very much|vielen Dank
s'il vous plaît|sil vu plɛ|please (formal)|bitte (Sie)
s'il te plaît|sil tə plɛ|please (informal)|bitte (du)
excusez-moi|ɛkskyzemwa|excuse me|entschuldigen Sie
pardon|paʁdɔ̃|sorry|Verzeihung
oui|wi|yes|ja
non|nɔ̃|no|nein
ça va ?|sa va|how are you?|wie geht's?
je m'appelle…|ʒə mapɛl|my name is…|ich heiße…
enchanté(e)|ɑ̃ʃɑ̃te|pleased to meet you|freut mich
bonne nuit|bɔn nɥi|good night|gute Nacht
à bientôt|a bjɛ̃to|see you soon|bis bald
à demain|a dəmɛ̃|see you tomorrow|bis morgen
bienvenue|bjɛ̃vny|welcome|willkommen
comment allez-vous ?|kɔmɑ̃ alevu|how are you? (formal)|wie geht es Ihnen?
un|œ̃|one|eins
deux|dø|two|zwei
trois|tʁwa|three|drei
quatre|katʁ|four|vier
cinq|sɛ̃k|five|fünf
six|sis|six|sechs
sept|sɛt|seven|sieben
huit|ɥit|eight|acht
neuf|nœf|nine|neun
dix|dis|ten|zehn
onze|ɔ̃z|eleven|elf
douze|duz|twelve|zwölf
vingt|vɛ̃|twenty|zwanzig
trente|tʁɑ̃t|thirty|dreißig
orange|oʁɑ̃ʒ|orange|orange
violet(te)|vjolɛ, vjolɛt|purple|violett
doré(e)|doʁe|golden|golden
argenté(e)|aʁʒɑ̃te|silver|silbern
le cousin|lə kuzɛ̃|(male) cousin|der Cousin
la cousine|la kuzin|(female) cousin|die Cousine
le bébé|lə bebe|baby|das Baby
le lait|lə lɛ|milk|die Milch
le jus|lə ʒy|juice|der Saft
le chocolat|lə ʃokola|chocolate|die Schokolade
la soupe|la sup|soup|die Suppe
le vin|lə vɛ̃|wine|der Wein
les chaussettes|le ʃosɛt|socks|die Socken
l'écharpe|leʃaʁp|scarf|der Schal
les lunettes|le lynɛt|glasses|die Brille
le sac|lə sak|bag|die Tasche
les gants|le ɡɑ̃|gloves|die Handschuhe
le bus|lə bys|bus|der Bus
le métro|lə metʁo|underground, metro|die U-Bahn
le train|lə tʁɛ̃|train|der Zug
l'avion|lavjɔ̃|plane|das Flugzeug
la voiture|la vwatyʁ|car|das Auto
le taxi|lə taksi|taxi|das Taxi
le vélo|lə velo|bike|das Fahrrad
le bateau|lə bato|boat|das Boot, das Schiff
la salle de bain|la sal də bɛ̃|bathroom|das Badezimmer
la porte|la pɔʁt|door|die Tür
le mur|lə myʁ|wall|die Wand, die Mauer
les yeux|lez jø|eyes|die Augen
le cœur|lə kœʁ|heart|das Herz
bon(ne)|bɔ̃, bɔn|good|gut
mauvais(e)|movɛ, movɛz|bad|schlecht
beau / belle|bo, bɛl|beautiful|schön
nouveau|nuvo|new|neu
vieux|vjø|old|alt
chaud(e)|ʃo, ʃod|hot, warm|heiß, warm
froid(e)|fʁwa, fʁwad|cold|kalt
facile|fasil|easy|einfach, leicht
difficile|difisil|difficult|schwierig
aujourd'hui|oʒuʁdɥi|today|heute
hier|jɛʁ|yesterday|gestern
demain|dəmɛ̃|tomorrow|morgen
maintenant|mɛ̃tnɑ̃|now|jetzt
tôt|to|early|früh
tard|taʁ|late|spät
souvent|suvɑ̃|often|oft
toujours|tuʒuʁ|always|immer
jamais|ʒamɛ|never|nie
ici|isi|here|hier
là-bas|laba|over there|dort
à droite|a dʁwat|on the right|rechts
à gauche|a ɡoʃ|on the left|links
en face|ɑ̃ fas|opposite|gegenüber
devant|dəvɑ̃|in front of|vor
derrière|dɛʁjɛʁ|behind|hinter
entre|ɑ̃tʁ|between|zwischen
sur|syʁ|on|auf
sous|su|under|unter
dans|dɑ̃|in|in
treize|tʁɛz|thirteen|dreizehn
quatorze|katɔʁz|fourteen|vierzehn
quinze|kɛ̃z|fifteen|fünfzehn
seize|sɛz|sixteen|sechzehn
la bière|la bjɛʁ|beer|das Bier
l'arrêt de bus (m.)|laʁɛ də bys|bus stop|die Bushaltestelle
la station de métro|la stasjɔ̃ də metʁo|underground station|die U-Bahn-Station
le permis de conduire|lə pɛʁmi də kɔ̃dɥiʁ|driving licence|der Führerschein
le sol|lə sɔl|floor, ground|der Boden
le toit|lə twa|roof|das Dach
la clé|la kle|key|der Schlüssel
le livre|lə livʁ|book|das Buch
le cahier|lə kaje|exercise book|das Heft
le stylo|lə stilo|pen|der Kugelschreiber, der Stift
le crayon|lə kʁɛjɔ̃|pencil|der Bleistift
la gomme|la ɡɔm|rubber, eraser|der Radiergummi
la classe|la klas|class|die Klasse
le devoir|lə dəvwaʁ|homework|die Hausaufgabe
la règle|la ʁɛɡl|ruler|das Lineal
la récréation|la ʁekʁeasjɔ̃|break (at school)|die Pause
le doigt|lə dwa|finger|der Finger
être|ɛtʁ|to be|sein
avoir|avwaʁ|to have|haben
faire|fɛʁ|to do, to make|machen, tun
aller|ale|to go|gehen
venir|vəniʁ|to come|kommen
boire|bwaʁ|to drink|trinken
dormir|dɔʁmiʁ|to sleep|schlafen
lire|liʁ|to read|lesen
écrire|ekʁiʁ|to write|schreiben
comprendre|kɔ̃pʁɑ̃dʁ|to understand|verstehen
préférer|pʁefeʁe|to prefer|bevorzugen, lieber mögen
vouloir|vulwaʁ|to want|wollen
pouvoir|puvwaʁ|can, to be able to|können
savoir|savwaʁ|to know (how to)|wissen; können
rapide|ʁapid|fast|schnell
lent(e)|lɑ̃, lɑ̃t|slow|langsam
la journée|la ʒuʁne|day (its whole length)|der Tag (als Zeitraum)
le matin|lə matɛ̃|morning|der Morgen
l'après-midi (m.)|lapʁɛmidi|afternoon|der Nachmittag
le soir|lə swaʁ|evening|der Abend
la nuit|la nɥi|night|die Nacht
parfois|paʁfwa|sometimes|manchmal
tout droit|tu dʁwa|straight ahead|geradeaus
avoir un coup de foudre|avwaʁ œ̃ ku də fudʁ|to fall in love at first sight|sich auf den ersten Blick verlieben
avoir un enfant|avwaʁ œ̃n ɑ̃fɑ̃|to have a child|ein Kind bekommen, haben
être célibataire|ɛtʁ selibatɛʁ|to be single|ledig sein
être en couple|ɛtʁ ɑ̃ kupl|to be in a relationship|in einer Beziehung sein
faire connaissance|fɛʁ kɔnɛsɑ̃s|to get acquainted|sich kennenlernen
grandir|ɡʁɑ̃diʁ|to grow up|aufwachsen
naître|nɛtʁ|to be born|geboren werden
rencontrer quelqu'un|ʁɑ̃kɔ̃tʁe kɛlkœ̃|to meet someone|jemanden treffen, kennenlernen
se rencontrer|sə ʁɑ̃kɔ̃tʁe|to meet (each other)|sich treffen, sich kennenlernen
se faire des ami(e)s|sə fɛʁ dez ami|to make friends|Freunde finden
se marier (avec quelqu'un)|sə maʁje avɛk kɛlkœ̃|to get married (to someone)|(jemanden) heiraten
se séparer (de quelqu'un)|sə sepaʁe də kɛlkœ̃|to separate (from someone)|sich (von jemandem) trennen
s'installer|sɛ̃stale|to settle in|sich niederlassen, einziehen
tomber amoureux / amoureuse (de quelqu'un)|tɔ̃be amuʁø, amuʁøz də kɛlkœ̃|to fall in love (with someone)|sich (in jemanden) verlieben
le/la célibataire|lə selibatɛʁ, la selibatɛʁ|single person|der/die Alleinstehende, der Single
le conjoint / la conjointe|lə kɔ̃ʒwɛ̃, la kɔ̃ʒwɛ̃t|spouse|der Ehepartner / die Ehepartnerin
le couple|lə kupl|couple|das Paar
l'enfant (m./f.)|lɑ̃fɑ̃|child|das Kind
le/la meilleur(e) ami(e)|lə mɛjœʁ ami, la mɛjœʁ ami|best friend|der beste Freund / die beste Freundin
la rencontre|la ʁɑ̃kɔ̃tʁ|meeting, encounter|die Begegnung, das Treffen
la vie de famille|la vi də famij|family life|das Familienleben
chercher du travail|ʃɛʁʃe dy tʁavaj|to look for work|Arbeit suchen
devenir écrivain(e)|dəvniʁ ekʁivɛ̃, dəvniʁ ekʁivɛn|to become a writer|Schriftsteller(in) werden
faire ses études|fɛʁ sez etyd|to study (at university)|studieren
finir ses études|finiʁ sez etyd|to finish one's studies|das Studium abschließen
partir en Erasmus|paʁtiʁ ɑ̃n eʁasmys|to go abroad on Erasmus|ein Erasmus-Semester machen
faire un stage|fɛʁ œ̃ staʒ|to do an internship|ein Praktikum machen
obtenir un diplôme|ɔbtniʁ œ̃ diplom|to get a degree|einen Abschluss machen
travailler dans une entreprise|tʁavaje dɑ̃z yn ɑ̃tʁəpʁiz|to work in a company|in einem Unternehmen arbeiten
le chanteur / la chanteuse|lə ʃɑ̃tœʁ, la ʃɑ̃tøz|singer|der Sänger / die Sängerin
le compositeur / la compositrice|lə kɔ̃pozitœʁ, la kɔ̃pozitʁis|composer|der Komponist / die Komponistin
l'écrivain(e)|lekʁivɛ̃, lekʁivɛn|writer|der Schriftsteller / die Schriftstellerin
l'interprète (m./f.)|lɛ̃tɛʁpʁɛt|performer; interpreter|der Interpret / die Interpretin; der Dolmetscher / die Dolmetscherin
le/la musicien(ne)|lə myzisjɛ̃, la myzisjɛn|musician|der Musiker / die Musikerin
le/la scénariste|lə senaʁist, la senaʁist|scriptwriter|der Drehbuchautor / die Drehbuchautorin
l'humoriste (m./f.)|lymoʁist|comedian|der Komiker / die Komikerin
le château|lə ʃato|castle|das Schloss
le cirque|lə siʁk|circus|der Zirkus
le monument|lə monymɑ̃|monument|das Denkmal, die Sehenswürdigkeit
aller au cirque|ale o siʁk|to go to the circus|in den Zirkus gehen
aller à un concert|ale a œ̃ kɔ̃sɛʁ|to go to a concert|auf ein Konzert gehen
aller à un festival|ale a œ̃ fɛstival|to go to a festival|auf ein Festival gehen
faire une balade = une promenade|fɛʁ yn balad, yn pʁomnad|to go for a walk|einen Spaziergang machen
faire une visite (guidée)|fɛʁ yn vizit ɡide|to go on a (guided) tour|eine Führung machen
visiter une exposition|vizite yn ɛkspozisjɔ̃|to visit an exhibition|eine Ausstellung besuchen
voir une pièce de théâtre|vwaʁ yn pjɛs də teatʁ|to see a play|ein Theaterstück ansehen
voir un spectacle|vwaʁ œ̃ spɛktakl|to see a show|eine Vorstellung ansehen
l'accrobranche (m.)|lakʁɔbʁɑ̃ʃ|treetop adventure course|der Kletterwald, der Hochseilgarten
le canoë (kayak)|lə kanɔe kajak|canoeing, kayaking|das Kanu, das Kajak
l'escalade|lɛskalad|climbing|das Klettern
le foot(ball)|lə futbol|football|der Fußball
le jardinage|lə ʒaʁdinaʒ|gardening|die Gartenarbeit
le (stand-up) paddle|lə stɑ̃dœp padœl|stand-up paddling|das Stand-up-Paddling
la randonnée|la ʁɑ̃dɔne|hike, hiking|die Wanderung, das Wandern
les sports aquatiques / nautiques|le spɔʁz akwatik, notik|water sports|der Wassersport
la via ferrata|la vja fɛʁata|via ferrata (secured climbing route)|der Klettersteig
le bricolage|lə bʁikolaʒ|DIY|das Heimwerken
les jeux de société|le ʒø də sosjete|board games|die Gesellschaftsspiele
les jeux vidéo|le ʒø video|video games|die Videospiele
la peinture|la pɛ̃tyʁ|painting|die Malerei
bricoler|bʁikole|to do DIY|basteln, heimwerken
être amateur / amatrice|ɛtʁ amatœʁ, amatʁis|to be an amateur|Amateur(in) sein
professionnel(le)|pʁofɛsjɔnɛl|professional|professionell, der Profi
faire du vélo|fɛʁ dy velo|to cycle|Fahrrad fahren
faire de l'escalade|fɛʁ də lɛskalad|to go climbing|klettern
faire une compétition|fɛʁ yn kɔ̃petisjɔ̃|to take part in a competition|an einem Wettkampf teilnehmen
faire une randonnée|fɛʁ yn ʁɑ̃dɔne|to go on a hike|eine Wanderung machen
jardiner|ʒaʁdine|to garden|im Garten arbeiten
jouer au foot = faire du foot|ʒwe o fut, fɛʁ dy fut|to play football|Fußball spielen
jouer aux jeux vidéo|ʒwe o ʒø video|to play video games|Videospiele spielen
peindre = faire un tableau|pɛ̃dʁ, fɛʁ œ̃ tablo|to paint (a picture)|(ein Bild) malen
regarder une série|ʁəɡaʁde yn seʁi|to watch a series|eine Serie schauen
regarder un match|ʁəɡaʁde œ̃ matʃ|to watch a match|ein Spiel schauen
l'album photos (m.)|lalbɔm foto|photo album|das Fotoalbum
oublier|ublie|to forget|vergessen
raconter un souvenir|ʁakɔ̃te œ̃ suvniʁ|to share a memory|eine Erinnerung erzählen
replonger dans son enfance|ʁəplɔ̃ʒe dɑ̃ sɔ̃n ɑ̃fɑ̃s|to go back to one's childhood|in seine Kindheit eintauchen
se rappeler (quelque chose)|sə ʁaple kɛlkə ʃɔz|to remember (something)|sich (an etwas) erinnern
se souvenir (de quelque chose)|sə suvniʁ də kɛlkə ʃɔz|to remember (something)|sich (an etwas) erinnern
le bruit|lə bʁɥi|noise|der Lärm
le chant des oiseaux|lə ʃɑ̃ dez wazo|birdsong|der Vogelgesang
le goût|lə ɡu|taste|der Geschmack
goûter|ɡute|to taste|kosten, probieren
l'odeur|lodœʁ|smell|der Geruch
le parfum|lə paʁfœ̃|perfume; scent|das Parfüm; der Duft
la saveur|la savœʁ|flavour|der Geschmack, das Aroma
sentir bon ≠ sentir mauvais|sɑ̃tiʁ bɔ̃, sɑ̃tiʁ movɛ|to smell good ≠ to smell bad|gut riechen ≠ schlecht riechen
tenir la main|təniʁ la mɛ̃|to hold hands|die Hand halten
voir|vwaʁ|to see|sehen
la vue|la vy|sight; view|das Sehen; die Aussicht
l'odorat (m.)|lodoʁa|sense of smell|der Geruchssinn
le toucher|lə tuʃe|touch|der Tastsinn
l'ouïe (f.)|lwi|hearing|das Gehör
les souvenirs d'adolescence|le suvniʁ dadolɛsɑ̃s|memories of teenage years|die Erinnerungen an die Jugendzeit
les souvenirs d'école|le suvniʁ dekɔl|school memories|die Schulerinnerungen
les souvenirs d'enfance|le suvniʁ dɑ̃fɑ̃s|childhood memories|die Kindheitserinnerungen
les souvenirs de famille|le suvniʁ də famij|family memories|die Familienerinnerungen
les souvenirs de jeunesse|le suvniʁ də ʒønɛs|memories of youth|die Jugenderinnerungen
les souvenirs de vacances|le suvniʁ də vakɑ̃s|holiday memories|die Urlaubserinnerungen
agréable|aɡʁeabl|pleasant|angenehm
inoubliable|inubliabl|unforgettable|unvergesslich
à marée basse|a maʁe bas|at low tide|bei Ebbe
à marée haute|a maʁe ot|at high tide|bei Flut
la barrière de corail|la baʁjɛʁ də koʁaj|coral reef|das Korallenriff
la côte|la kot|coast|die Küste
la dune|la dyn|dune|die Düne
l'île (f.)|lil|island|die Insel
la mouette|la mwɛt|seagull|die Möwe
le port|lə pɔʁ|port, harbour|der Hafen
le sable|lə sabl|sand|der Sand
la ferme|la fɛʁm|farm|der Bauernhof
la prairie|la pʁɛʁi|meadow|die Wiese
le chalet|lə ʃalɛ|chalet|das Chalet, die Berghütte
le sommet|lə sɔmɛ|summit|der Gipfel
la canicule|la kanikyl|heatwave|die Hitzewelle
la chaleur|la ʃalœʁ|heat, warmth|die Hitze, die Wärme
la fraîcheur|la fʁɛʃœʁ|coolness|die Frische, die Kühle
le ciel|lə sjɛl|sky|der Himmel
le climat|lə klima|climate|das Klima
la température|la tɑ̃peʁatyʁ|temperature|die Temperatur
le temps|lə tɑ̃|weather; time|das Wetter; die Zeit
un temps humide|œ̃ tɑ̃ ymid|humid weather|feuchtes Wetter
un temps sec|œ̃ tɑ̃ sɛk|dry weather|trockenes Wetter
un temps gris|œ̃ tɑ̃ ɡʁi|grey weather|trübes Wetter
le foyer|lə fwaje|hostel, hall of residence|das Wohnheim
la résidence (universitaire)|la ʁezidɑ̃s ynivɛʁsitɛʁ|student hall of residence|das Studentenwohnheim
l'immeuble (m.)|limøbl|block of flats|das Mehrfamilienhaus
le studio|lə stydjo|studio flat|das Einzimmerapartment
le T1 / le F1|lə te œ̃, lə ɛf œ̃|one-room flat, studio|die Einzimmerwohnung
le T2 / le F2|lə te dø, lə ɛf dø|one-bedroom flat|die Zweizimmerwohnung
la buanderie|la byɑ̃dʁi|laundry room|die Waschküche
la salle d'eau|la sal do|shower room|das Duschbad
le salon = le séjour|lə salɔ̃, lə seʒuʁ|living room|das Wohnzimmer
la véranda|la veʁɑ̃da|veranda, conservatory|die Veranda, der Wintergarten
la cave|la kav|cellar|der Keller
le sous-sol|lə susɔl|basement|das Untergeschoss
le garage|lə ɡaʁaʒ|garage|die Garage
le grenier|lə ɡʁənje|attic|der Dachboden
ancien(ne) ≠ neuf / neuve|ɑ̃sjɛ̃, ɑ̃sjɛn, nœf, nøv|old ≠ new|alt ≠ neu
calme ≠ bruyant(e)|kalm, bʁɥijɑ̃, bʁɥijɑ̃t|quiet ≠ noisy|ruhig ≠ laut
clair(e) ≠ sombre|klɛʁ, sɔ̃bʁ|bright ≠ dark|hell ≠ dunkel
confortable|kɔ̃fɔʁtabl|comfortable|bequem, komfortabel
disponible|disponibl|available|verfügbar, frei
équipé(e)|ekipe|equipped|ausgestattet
le mètre carré|lə mɛtʁ kaʁe|square metre|der Quadratmeter
meublé(e)|møble|furnished|möbliert
rénové(e)|ʁenove|renovated|renoviert
la superficie|la sypɛʁfisi|surface area|die Fläche
l'abonnement à Internet (m.)|labɔnmɑ̃ a ɛ̃tɛʁnɛt|internet subscription|der Internetanschluss, das Internet-Abo
l'assurance (f.)|lasyʁɑ̃s|insurance|die Versicherung
les charges (f.)|le ʃaʁʒ|service charges|die Nebenkosten
le chauffage|lə ʃofaʒ|heating|die Heizung
l'électricité (f.)|lelɛktʁisite|electricity|der Strom
le gaz|lə ɡaz|gas|das Gas
le loyer|lə lwaje|rent|die Miete
le ménage|lə menaʒ|housework, cleaning|der Haushalt, das Putzen
la cohabitation|la koabitasjɔ̃|living together|das Zusammenleben
le/la colocataire|lə kolokatɛʁ, la kolokatɛʁ|flatmate|der Mitbewohner / die Mitbewohnerin
la colocation|la kolokasjɔ̃|flat share|die Wohngemeinschaft (WG)
le/la locataire|lə lokatɛʁ, la lokatɛʁ|tenant|der Mieter / die Mieterin
le/la propriétaire|lə pʁɔpʁietɛʁ, la pʁɔpʁietɛʁ|owner, landlord / landlady|der Eigentümer / die Eigentümerin
vivre seul(e)|vivʁ sœl|to live alone|allein leben
vivre en couple|vivʁ ɑ̃ kupl|to live as a couple|als Paar zusammenleben
vivre en colocation|vivʁ ɑ̃ kolokasjɔ̃|to share a flat|in einer WG wohnen
le canapé = le sofa = le divan|lə kanape, lə sofa, lə divɑ̃|sofa|das Sofa
le canapé-lit|lə kanapeli|sofa bed|das Schlafsofa
l'étagère|letaʒɛʁ|shelf|das Regal
le lit (une place / deux places)|lə li yn plas, dø plas|(single / double) bed|das (Einzel- / Doppel-)Bett
le placard|lə plakaʁ|built-in cupboard|der Einbauschrank
les rangements (m.)|le ʁɑ̃ʒmɑ̃|storage space|der Stauraum
la table de chevet|la tabl də ʃəvɛ|bedside table|der Nachttisch
le tabouret|lə tabuʁɛ|stool|der Hocker
le téléviseur = la télé|lə televizœʁ, la tele|television set|der Fernseher
le cadre (photo)|lə kadʁ foto|(photo) frame|der (Bilder-)Rahmen
le coussin|lə kusɛ̃|cushion|das Kissen
l'horloge (f.)|lɔʁlɔʒ|clock|die Uhr
le rideau|lə ʁido|curtain|der Vorhang
les appareils électroménagers (m.)|lez apaʁɛjz elɛktʁomenaʒe|household appliances|die Haushaltsgeräte
la couette|la kwɛt|duvet|die Bettdecke
l'évier (m.)|levje|kitchen sink|die Spüle
le lavabo|lə lavabo|washbasin|das Waschbecken
le lave-vaisselle|lə lavvɛsɛl|dishwasher|die Spülmaschine
les bureaux (m.)|le byʁo|offices|die Büros
les espaces verts (m.)|lez ɛspas vɛʁ|green spaces|die Grünflächen
le magasin|lə maɡazɛ̃|shop|das Geschäft, der Laden
animé(e)|anime|lively|belebt, lebhaft
chic|ʃik|smart, elegant|schick
commerçant(e)|kɔmɛʁsɑ̃, kɔmɛʁsɑ̃t|(street) with many shops|(Straße) mit vielen Geschäften
historique|istoʁik|historic|historisch
populaire|popylɛʁ|popular; working-class|beliebt; volkstümlich
tranquille|tʁɑ̃kil|quiet, peaceful|ruhig
vivant(e)|vivɑ̃, vivɑ̃t|lively, living|lebendig
barbu|baʁby|bearded|bärtig
chauve|ʃov|bald|glatzköpfig, kahl
dégarni|deɡaʁni|with thinning hair|mit lichtem Haar
les cheveux (m.)|le ʃəvø|hair|die Haare
les cheveux longs ≠ courts|le ʃəvø lɔ̃, kuʁ|long ≠ short hair|lange ≠ kurze Haare
la fossette|la fɔsɛt|dimple|das Grübchen
le menton|lə mɑ̃tɔ̃|chin|das Kinn
le sourire|lə suʁiʁ|smile|das Lächeln
âgé(e)|aʒe|elderly, aged|alt, betagt
jeune|ʒøn|young|jung
vieux / vieille|vjø, vjɛj|old|alt
corpulent(e)|kɔʁpylɑ̃, kɔʁpylɑ̃t|stout|korpulent, beleibt
costaud(e)|kɔsto, kɔstod|stocky, sturdy|stämmig, kräftig
être de grande / petite taille|ɛtʁ də ɡʁɑ̃d, pətit taj|to be tall / short|groß / klein sein
faire une taille 44 = faire du 44|fɛʁ yn taj kaʁɑ̃tkatʁ, fɛʁ dy kaʁɑ̃tkatʁ|to wear a size 44|Größe 44 tragen
fort(e)|fɔʁ, fɔʁt|strong; stout|stark; kräftig
mesurer 1,60 m|məzyʁe œ̃ mɛtʁ swasɑ̃t|to be 1.60 m tall|1,60 m groß sein
musclé(e)|myskle|muscular|muskulös
sec / sèche|sɛk, sɛʃ|lean; dry|hager; trocken
avoir bonne mine ≠ mauvaise mine|avwaʁ bɔn min, movɛz min|to look well ≠ unwell|gut ≠ schlecht aussehen
avoir un corps (im)parfait|avwaʁ œ̃ kɔʁ ɛ̃paʁfɛ|to have an (im)perfect body|einen (nicht) perfekten Körper haben
les canons de beauté (m.)|le kanɔ̃ də bote|standards of beauty|die Schönheitsideale
les critères de beauté (m.)|le kʁitɛʁ də bote|beauty criteria|die Schönheitskriterien
être bien dans sa peau|ɛtʁ bjɛ̃ dɑ̃ sa po|to feel good about oneself|sich in seiner Haut wohlfühlen
rendre beau / belle|ʁɑ̃dʁ bo, bɛl|to make beautiful|schön machen
avoir la tête de l'emploi|avwaʁ la tɛt də lɑ̃plwa|to look the part|für die Rolle wie geschaffen aussehen
être le sosie de|ɛtʁ lə sozi də|to be the double of|der Doppelgänger sein von
ressembler à|ʁəsɑ̃ble a|to look like|ähneln, aussehen wie
le créateur / la créatrice|lə kʁeatœʁ, la kʁeatʁis|designer|der Designer / die Designerin
défiler|defile|to walk the runway|über den Laufsteg gehen
le/la mannequin|lə manəkɛ̃, la manəkɛ̃|model|das Model
porter des vêtements|pɔʁte de vɛtmɑ̃|to wear clothes|Kleidung tragen
poser|poze|to pose|posieren
chaleureux / chaleureuse|ʃaløʁø, ʃaløʁøz|warm, friendly|herzlich
curieux / curieuse|kyʁjø, kyʁjøz|curious|neugierig
discret / discrète|diskʁɛ, diskʁɛt|discreet, reserved|zurückhaltend, diskret
doux / douce|du, dus|gentle, soft|sanft
extraverti(e)|ɛkstʁavɛʁti|extroverted|extrovertiert
fidèle|fidɛl|faithful, loyal|treu
honnête|ɔnɛt|honest|ehrlich
indépendant(e)|ɛ̃depɑ̃dɑ̃, ɛ̃depɑ̃dɑ̃t|independent|unabhängig
optimiste|ɔptimist|optimistic|optimistisch
ordonné(e)|ɔʁdɔne|tidy, organised|ordentlich
prudent(e)|pʁydɑ̃, pʁydɑ̃t|careful, cautious|vorsichtig
réfléchi(e)|ʁefleʃi|thoughtful, level-headed|besonnen, überlegt
spontané(e)|spɔ̃tane|spontaneous|spontan
travailleur / travailleuse|tʁavajœʁ, tʁavajøz|hard-working|fleißig
modeste|modɛst|modest|bescheiden
autoritaire|otoʁitɛʁ|authoritarian, bossy|autoritär, herrisch
bruyant(e)|bʁɥijɑ̃, bʁɥijɑ̃t|noisy|laut
cruel(le)|kʁyɛl|cruel|grausam
envieux / envieuse|ɑ̃vjø, ɑ̃vjøz|envious|neidisch
maniaque|manjak|obsessively tidy, fussy|pingelig, übertrieben ordentlich
menteur / menteuse|mɑ̃tœʁ, mɑ̃tøz|lying; liar|verlogen; der Lügner / die Lügnerin
paresseux / paresseuse|paʁɛsø, paʁɛsøz|lazy|faul
pessimiste|pɛsimist|pessimistic|pessimistisch
peureux / peureuse|pøʁø, pøʁøz|fearful|ängstlich
prétentieux / prétentieuse|pʁetɑ̃sjø, pʁetɑ̃sjøz|pretentious|eingebildet, überheblich
sans gêne|sɑ̃ ʒɛn|shameless, cheeky|unverschämt
stupide|stypid|stupid|dumm
superficiel(le)|sypɛʁfisjɛl|superficial|oberflächlich
têtu(e)|tɛty|stubborn|stur
avoir des yeux de lynx|avwaʁ dez jø də lɛ̃ks|to have eagle eyes|Adleraugen haben
avoir une mémoire d'éléphant|avwaʁ yn memwaʁ delefɑ̃|to have the memory of an elephant|ein Elefantengedächtnis haben
être têtu(e) comme une mule|ɛtʁ tɛty kɔm yn myl|to be as stubborn as a mule|stur wie ein Esel sein
le chercheur / la chercheuse|lə ʃɛʁʃœʁ, la ʃɛʁʃøz|researcher|der Forscher / die Forscherin
la découverte|la dekuvɛʁt|discovery|die Entdeckung
l'énergie solaire (f.)|lenɛʁʒi solɛʁ|solar energy|die Sonnenenergie
l'évolution (f.)|levolysjɔ̃|evolution, development|die Entwicklung
fabriquer|fabʁike|to make, to manufacture|herstellen
l'innovation (f.)|linovasjɔ̃|innovation|die Innovation
inventer|ɛ̃vɑ̃te|to invent|erfinden
l'inventeur / l'inventrice|lɛ̃vɑ̃tœʁ, lɛ̃vɑ̃tʁis|inventor|der Erfinder / die Erfinderin
l'invention (f.)|lɛ̃vɑ̃sjɔ̃|invention|die Erfindung
la nouveauté|la nuvote|novelty, new product|die Neuheit
la technologie|la tɛknoloʒi|technology|die Technologie
l'appareil (m.)|lapaʁɛj|device|das Gerät
le moteur|lə motœʁ|engine|der Motor
la navette (spatiale)|la navɛt spasjal|(space) shuttle|die Raumfähre
le robot|lə ʁobo|robot|der Roboter
être en panne|ɛtʁ ɑ̃ pan|to be out of order|kaputt sein, eine Panne haben
tomber en panne|tɔ̃be ɑ̃ pan|to break down|kaputtgehen, ausfallen
fonctionner = marcher|fɔ̃ksjɔne, maʁʃe|to work (of a machine)|funktionieren
automatique|otomatik|automatic|automatisch
autonome|otonɔm|autonomous|autonom
électrique|elɛktʁik|electric|elektrisch
futuriste|fytyʁist|futuristic|futuristisch
indispensable|ɛ̃dispɑ̃sabl|essential|unentbehrlich
pratique|pʁatik|practical, handy|praktisch
robotisé(e)|ʁobotize|robotic, automated|robotergesteuert
utile ≠ inutile|ytil, inytil|useful ≠ useless|nützlich ≠ nutzlos
le GPS|lə ʒepeɛs|satnav, GPS|das Navi, das GPS
l'hologramme (m.)|lolɔɡʁam|hologram|das Hologramm
l'imprimante 3D (f.)|lɛ̃pʁimɑ̃t tʁwa de|3D printer|der 3D-Drucker
l'intelligence artificielle|lɛ̃tɛliʒɑ̃s aʁtifisjɛl|artificial intelligence|die künstliche Intelligenz
le logiciel|lə loʒisjɛl|software|die Software
la reconnaissance faciale|la ʁəkɔnɛsɑ̃s fasjal|facial recognition|die Gesichtserkennung
la soucoupe volante|la sukup volɑ̃t|flying saucer|die fliegende Untertasse
la téléportation|la telepɔʁtasjɔ̃|teleportation|die Teleportation
l'appel (m.)|lapɛl|call|der Anruf
la batterie|la batʁi|battery|der Akku
le selfie|lə sɛlfi|selfie|das Selfie
le SMS = le texto|lə ɛsɛmɛs, lə tɛksto|text message|die SMS
le téléphone fixe|lə telefɔn fiks|landline phone|das Festnetztelefon
contacter quelqu'un|kɔ̃takte kɛlkœ̃|to contact someone|jemanden kontaktieren
décrocher ≠ raccrocher|dekʁoʃe, ʁakʁoʃe|to pick up ≠ to hang up|abheben ≠ auflegen
éteindre ≠ allumer|etɛ̃dʁ, alyme|to switch off ≠ to switch on|ausschalten ≠ einschalten
être joignable|ɛtʁ ʒwaɲabl|to be reachable|erreichbar sein
répondre au téléphone|ʁepɔ̃dʁ o telefɔn|to answer the phone|ans Telefon gehen
téléphoner à quelqu'un = appeler quelqu'un|telefone a kɛlkœ̃, aple kɛlkœ̃|to phone someone|jemanden anrufen
le clavier|lə klavje|keyboard|die Tastatur
la clé USB|la kle yɛsbe|USB stick|der USB-Stick
l'écran|lekʁɑ̃|screen|der Bildschirm
l'imprimante (f.)|lɛ̃pʁimɑ̃t|printer|der Drucker
imprimer|ɛ̃pʁime|to print|drucken
le PC = l'ordinateur|lə pese, lɔʁdinatœʁ|computer|der Computer
la souris|la suʁi|mouse|die Maus
l'application (f.) = l'appli|laplikasjɔ̃, lapli|app|die App
se connecter|sə kɔnɛkte|to log on, to connect|sich einloggen, sich verbinden
se désabonner|sə dezabɔne|to unsubscribe|sich abmelden, abbestellen
en ligne|ɑ̃ liɲ|online|online
envoyer un courriel|ɑ̃vwaje œ̃ kuʁjɛl|to send an email|eine E-Mail senden
faire une visio(conférence)|fɛʁ yn vizjokɔ̃feʁɑ̃s|to have a video call|eine Videokonferenz machen
le mail = le courriel|lə mɛl, lə kuʁjɛl|email|die E-Mail
le réseau social|lə ʁezo sosjal|social network|das soziale Netzwerk
le site Internet|lə sit ɛ̃tɛʁnɛt|website|die Website
télécharger un document|teleʃaʁʒe œ̃ dokymɑ̃|to download a document|ein Dokument herunterladen
le bistrot = la brasserie|lə bistʁo, la bʁasʁi|bistro, brasserie|das Bistro, die Brasserie
le fast-food|lə fastfud|fast-food restaurant|das Fast-Food-Restaurant
le restaurant étoilé|lə ʁɛstoʁɑ̃ etwale|starred restaurant|das Sternerestaurant
le restaurant gastronomique|lə ʁɛstoʁɑ̃ ɡastʁonomik|gourmet restaurant|das Feinschmeckerrestaurant
le restaurant végan|lə ʁɛstoʁɑ̃ veɡɑ̃|vegan restaurant|das vegane Restaurant
le restaurant végétarien|lə ʁɛstoʁɑ̃ veʒetaʁjɛ̃|vegetarian restaurant|das vegetarische Restaurant
le traiteur|lə tʁɛtœʁ|caterer; delicatessen|der Partyservice; der Feinkostladen
à emporter ≠ sur place|a ɑ̃pɔʁte, syʁ plas|to take away ≠ to eat in|zum Mitnehmen ≠ zum Hieressen
l'ambiance (f.)|lɑ̃bjɑ̃s|atmosphere|die Atmosphäre, die Stimmung
commander des plats|kɔmɑ̃de de pla|to order dishes|Gerichte bestellen
fait maison|fɛ mɛzɔ̃|home-made|hausgemacht
le pourboire|lə puʁbwaʁ|tip|das Trinkgeld
les produits de qualité (m.)|le pʁodɥi də kalite|quality products|die Qualitätsprodukte
le serveur / la serveuse|lə sɛʁvœʁ, la sɛʁvøz|waiter / waitress|der Kellner / die Kellnerin
le service|lə sɛʁvis|service|die Bedienung, der Service
le tablier|lə tablie|apron|die Schürze
le bœuf bourguignon|lə bœf buʁɡiɲɔ̃|beef stewed in red wine|das Rindfleisch auf Burgunder Art
le bouillon|lə bujɔ̃|broth, stock|die Brühe
la choucroute|la ʃukʁut|sauerkraut (with meat)|das Sauerkraut (mit Fleisch)
le clafoutis|lə klafuti|clafoutis (baked cherry dessert)|der Clafoutis (Kirschauflauf)
le confit|lə kɔ̃fi|confit (meat cooked in its fat)|das Confit (im eigenen Fett gegartes Fleisch)
le couscous|lə kuskus|couscous|das Couscous
les crêpes (f.)|le kʁɛp|pancakes, crêpes|die Crêpes, die Pfannkuchen
le flan|lə flɑ̃|custard tart|der Flan, der Puddingkuchen
le fondant au chocolat|lə fɔ̃dɑ̃ o ʃokola|chocolate lava cake|der Schokoladenkuchen mit flüssigem Kern
le gratin|lə ɡʁatɛ̃|gratin|das Gratin
le pâté|lə pate|pâté|die Pastete
les poireaux-vinaigrette (m.)|le pwaʁovinɛɡʁɛt|leeks in vinaigrette|der Lauch mit Vinaigrette
le pot-au-feu|lə potofø|beef and vegetable stew|der Rindfleischeintopf
la purée|la pyʁe|mash, purée|das Püree
la ratatouille|la ʁatatuj|ratatouille|das Ratatouille
les saucisses (f.)|le sosis|sausages|die Würstchen
le tartare (de bœuf)|lə taʁtaʁ də bœf|(beef) tartare|das (Rinder-)Tatar
la tartiflette|la taʁtiflɛt|tartiflette (potato and cheese bake)|die Tartiflette (Kartoffel-Käse-Auflauf)
à point|a pwɛ̃|medium (cooked)|medium, rosa gebraten
bien cuit(e)|bjɛ̃ kɥi, bjɛ̃ kɥit|well done (cooked)|durchgebraten
saignant(e)|sɛɲɑ̃, sɛɲɑ̃t|rare (cooked)|blutig (gebraten)
acide|asid|sour|sauer
amer / amère|ame, amɛʁ|bitter|bitter
épicé(e) = pimenté(e)|epise, pimɑ̃te|spicy|scharf, würzig
fade|fad|bland, dull|fade
goûteux / goûteuse|ɡutø, ɡutøz|tasty|schmackhaft
déguster|deɡyste|to savour, to taste|genießen, verkosten
grignoter|ɡʁiɲote|to snack|naschen, knabbern
se régaler|sə ʁeɡale|to enjoy one's food|schlemmen, es sich schmecken lassen
allergique (à)|alɛʁʒik a|allergic (to)|allergisch (gegen)
gourmand(e)|ɡuʁmɑ̃, ɡuʁmɑ̃d|fond of good food; sweet-toothed|naschhaft, der Schlemmer / die Schlemmerin
gourmet|ɡuʁmɛ|gourmet|der Feinschmecker
végan(e)|veɡɑ̃, veɡan|vegan|vegan, der Veganer / die Veganerin
végétarien(ne)|veʒetaʁjɛ̃, veʒetaʁjɛn|vegetarian|vegetarisch, der Vegetarier / die Vegetarierin
à toute heure|a tut œʁ|at any time|jederzeit
l'aubergine (f.)|lobɛʁʒin|aubergine, eggplant|die Aubergine
l'avocat|lavoka|avocado; lawyer|die Avocado; der Anwalt
la betterave|la bɛtʁav|beetroot|die Rote Bete
la carotte|la kaʁɔt|carrot|die Karotte
le céleri|lə seleʁi|celery|der Sellerie
la courge|la kuʁʒ|squash, pumpkin|der Kürbis
l'endive (f.)|lɑ̃div|chicory, endive|der Chicorée
le navet|lə navɛ|turnip|die weiße Rübe
l'oignon (m.)|loɲɔ̃|onion|die Zwiebel
le poireau|lə pwaʁo|leek|der Lauch
le radis|lə ʁadi|radish|das Radieschen
le chou|lə ʃu|cabbage|der Kohl
les lentilles (f.)|le lɑ̃tij|lentils|die Linsen
les pois chiches (m.)|le pwa ʃiʃ|chickpeas|die Kichererbsen
la semoule|la səmul|semolina|der Grieß
l'amande (f.)|lamɑ̃d|almond|die Mandel
la banane|la banan|banana|die Banane
la framboise|la fʁɑ̃bwaz|raspberry|die Himbeere
la groseille|la ɡʁozɛj|redcurrant|die Johannisbeere
le kiwi|lə kiwi|kiwi|die Kiwi
la mûre|la myʁ|blackberry|die Brombeere
la myrtille|la miʁtij|blueberry|die Heidelbeere
la poire|la pwaʁ|pear|die Birne
la prune|la pʁyn|plum|die Pflaume
les raisins secs (m.)|le ʁɛzɛ̃ sɛk|raisins|die Rosinen
la noix|la nwa|walnut|die Walnuss
le bœuf|lə bœf|beef|das Rindfleisch
le mouton|lə mutɔ̃|mutton; sheep|das Hammelfleisch; das Schaf
le colin|lə kolɛ̃|hake|der Seehecht
les crevettes (f.)|le kʁəvɛt|prawns, shrimps|die Garnelen
le saumon|lə somɔ̃|salmon|der Lachs
la cannelle|la kanɛl|cinnamon|der Zimt
la coriandre|la koʁjɑ̃dʁ|coriander|der Koriander
le cumin|lə kymɛ̃|cumin|der Kreuzkümmel
le curcuma|lə kyʁkyma|turmeric|die Kurkuma
le gingembre|lə ʒɛ̃ʒɑ̃bʁ|ginger|der Ingwer
la menthe|la mɑ̃t|mint|die Minze
la muscade|la myskad|nutmeg|die Muskatnuss
le safran|lə safʁɑ̃|saffron|der Safran
une barquette de framboises|yn baʁkɛt də fʁɑ̃bwaz|a punnet of raspberries|eine Schale Himbeeren
une botte d'oignons|yn bɔt doɲɔ̃|a bunch of onions|ein Bund Zwiebeln
une boule de glace|yn bul də ɡlas|a scoop of ice cream|eine Kugel Eis
un bouquet de menthe|œ̃ bukɛ də mɑ̃t|a bunch of mint|ein Sträußchen Minze
une feuille de menthe|yn fœj də mɑ̃t|a mint leaf|ein Minzblatt
une pincée de sel|yn pɛ̃se də sɛl|a pinch of salt|eine Prise Salz
une tablette de chocolat|yn tablɛt də ʃokola|a bar of chocolate|eine Tafel Schokolade
ajouter|aʒute|to add|hinzufügen
couper (en morceaux)|kupe ɑ̃ mɔʁso|to cut (into pieces)|(in Stücke) schneiden
faire cuire|fɛʁ kɥiʁ|to cook|kochen, garen
laver|lave|to wash|waschen
mélanger|melɑ̃ʒe|to mix|mischen, verrühren
mettre au four = enfourner|mɛtʁ o fuʁ, ɑ̃fuʁne|to put in the oven|in den Ofen schieben
préchauffer le four|pʁeʃofe lə fuʁ|to preheat the oven|den Ofen vorheizen
préparer|pʁepaʁe|to prepare|vorbereiten
laisser refroidir|lɛse ʁəfʁwadiʁ|to leave to cool|abkühlen lassen
servir|sɛʁviʁ|to serve|servieren
sortir du four|sɔʁtiʁ dy fuʁ|to take out of the oven|aus dem Ofen nehmen
verser|vɛʁse|to pour|gießen, einschenken
le cerveau|lə sɛʁvo|brain|das Gehirn
la cheville|la ʃəvil|ankle|der Knöchel
la colonne vertébrale|la kolɔn vɛʁtebʁal|spine|die Wirbelsäule
le cou|lə ku|neck|der Hals
la cuisse|la kɥis|thigh|der Oberschenkel
l'épaule (f.)|lepol|shoulder|die Schulter
avoir mal|avwaʁ mal|to be in pain|Schmerzen haben
la courbature|la kuʁbatyʁ|ache, stiffness|der Muskelkater, die Gliederschmerzen
la douleur|la dulœʁ|pain|der Schmerz
souffrir|sufʁiʁ|to suffer|leiden
soulager|sulaʒe|to relieve|entlasten
la tension|la tɑ̃sjɔ̃|tension|die Spannung
adopter de bonnes habitudes|adɔpte də bɔnz abityd|to adopt good habits|gute Gewohnheiten annehmen
apaisé(e)|apɛze|soothed, at peace|beruhigt
être en pleine forme|ɛtʁ ɑ̃ plɛn fɔʁm|to be in great shape|in Topform sein
masser|mase|to massage|massieren
récupérer = se remettre|ʁekypeʁe, sə ʁəmɛtʁ|to recover|sich erholen
relâcher ses muscles|ʁəlaʃe se myskl|to relax one's muscles|die Muskeln entspannen
relaxé(e)|ʁəlakse|relaxed|entspannt
reposé(e)|ʁəpoze|rested|ausgeruht
se sentir léger / légère|sə sɑ̃tiʁ leʒe, leʒɛʁ|to feel light|sich leicht fühlen
la sérénité|la seʁenite|serenity|die Gelassenheit
le bâillement|lə bajmɑ̃|yawn|das Gähnen
la fatigue|la fatiɡ|tiredness, fatigue|die Müdigkeit
manquer de sommeil|mɑ̃ke də sɔmɛj|to lack sleep|zu wenig Schlaf haben
le repos|lə ʁəpo|rest|die Ruhe, die Erholung
la respiration|la ʁɛspiʁasjɔ̃|breathing|die Atmung
le rêve|lə ʁɛv|dream|der Traum
le réveil|lə ʁevɛj|waking up; alarm clock|das Aufwachen; der Wecker
le rythme cardiaque|lə ʁitm kaʁdjak|heart rate|der Herzrhythmus
s'endormir|sɑ̃dɔʁmiʁ|to fall asleep|einschlafen
se réveiller|sə ʁevɛje|to wake up|aufwachen
la sieste|la sjɛst|nap|der Mittagsschlaf, das Nickerchen
le sommeil|lə sɔmɛj|sleep|der Schlaf
allongé(e)|alɔ̃ʒe|lying down|liegend
assis(e)|asi, asiz|sitting|sitzend
debout|dəbu|standing|stehend
s'étirer|setiʁe|to stretch|sich strecken, sich dehnen
se lever|sə ləve|to get up|aufstehen
l'allergie (f.)|lalɛʁʒi|allergy|die Allergie
l'anxiété|lɑ̃ksjete|anxiety|die Angst, die Ängstlichkeit
l'asthme (m.)|lasm|asthma|das Asthma
l'indigestion (f.)|lɛ̃diʒɛstjɔ̃|indigestion|die Verdauungsstörung
l'infection (f.)|lɛ̃fɛksjɔ̃|infection|die Infektion
l'insomnie (f.)|lɛ̃sɔmni|insomnia|die Schlaflosigkeit
le mal de gorge|lə mal də ɡɔʁʒ|sore throat|die Halsschmerzen
la migraine|la miɡʁɛn|migraine|die Migräne
le nez bouché|lə ne buʃe|blocked nose|die verstopfte Nase
le stress|lə stʁɛs|stress|der Stress
l'antibiotique (m.)|lɑ̃tibjotik|antibiotic|das Antibiotikum
l'antiseptique (m.)|lɑ̃tisɛptik|antiseptic|das Antiseptikum
calmer une douleur|kalme yn dulœʁ|to relieve pain|einen Schmerz lindern
consulter un médecin|kɔ̃sylte œ̃ medəsɛ̃|to see a doctor|einen Arzt aufsuchen
les gouttes (f.)|le ɡut|drops|die Tropfen
le remède|lə ʁəmɛd|remedy|das Heilmittel
le traitement|lə tʁɛtmɑ̃|treatment|die Behandlung
se soigner|sə swaɲe|to treat oneself, to get treatment|sich behandeln (lassen)
donner du tonus|dɔne dy tonys|to give energy|Energie geben, beleben
être patraque|ɛtʁ patʁak|to feel under the weather|sich angeschlagen fühlen
faire le plus grand bien|fɛʁ lə ply ɡʁɑ̃ bjɛ̃|to do a world of good|sehr guttun
l'accident (m.)|laksidɑ̃|accident|der Unfall
l'ambulance (f.)|lɑ̃bylɑ̃s|ambulance|der Krankenwagen
l'ambulancier / l'ambulancière|lɑ̃bylɑ̃sje, lɑ̃bylɑ̃sjɛʁ|paramedic|der Rettungssanitäter / die Rettungssanitäterin
le/la blessé(e)|lə blɛse, la blɛse|injured person|der/die Verletzte
le numéro d'urgence|lə nymeʁo dyʁʒɑ̃s|emergency number|die Notrufnummer
le pompier / la pompière|lə pɔ̃pje, la pɔ̃pjɛʁ|firefighter|der Feuerwehrmann / die Feuerwehrfrau
le SAMU|lə samy|emergency medical service|der Rettungsdienst
la victime|la viktim|victim|das Opfer
les urgences (f.)|lez yʁʒɑ̃s|A&E, emergency room|die Notaufnahme
la santé mentale|la sɑ̃te mɑ̃tal|mental health|die psychische Gesundheit
la diffusion en direct|la difyzjɔ̃ ɑ̃ diʁɛkt|live broadcast|die Live-Übertragung
le documentaire|lə dokymɑ̃tɛʁ|documentary|der Dokumentarfilm
l'enquête (f.) = le reportage|lɑ̃kɛt, lə ʁəpɔʁtaʒ|investigation; report|die Recherche, die Reportage
le journalisme numérique|lə ʒuʁnalism nymeʁik|digital journalism|der digitale Journalismus
les médias (m.)|le medja|the media|die Medien
la plateforme|la platfɔʁm|platform|die Plattform
le point de vue|lə pwɛ̃ də vy|point of view|der Standpunkt
publier un article|pyblie œ̃n aʁtikl|to publish an article|einen Artikel veröffentlichen
la revue de presse|la ʁəvy də pʁɛs|press review|die Presseschau
l'abonnement (m.)|labɔnmɑ̃|subscription|das Abonnement
être au courant (de)|ɛtʁ o kuʁɑ̃ də|to be informed (about)|auf dem Laufenden sein (über)
regarder les informations|ʁəɡaʁde lez ɛ̃fɔʁmasjɔ̃|to watch the news|die Nachrichten schauen
s'abonner (à un média)|sabɔne a œ̃ medja|to subscribe (to a media outlet)|(ein Medium) abonnieren
suivre l'actualité|sɥivʁ laktyalite|to follow the news|die Nachrichten verfolgen
l'article|laʁtikl|article|der Artikel
le dessinateur / la dessinatrice|lə dɛsinatœʁ, la dɛsinatʁis|illustrator, cartoonist|der Zeichner / die Zeichnerin
le journal|lə ʒuʁnal|newspaper|die Zeitung
le magazine = la revue|lə maɡazin, la ʁəvy|magazine|die Zeitschrift
le numéro|lə nymeʁo|act, number|die Nummer
la presse en ligne ≠ la presse papier|la pʁɛs ɑ̃ liɲ, la pʁɛs papje|online press ≠ print press|die Online-Presse ≠ die Printpresse
le titre|lə titʁ|headline, title|der Titel, die Schlagzeile
la chaîne|la ʃɛn|channel|der Sender, der Kanal
le direct|lə diʁɛkt|live broadcasting|die Live-Sendung
l'émission (f.)|lemisjɔ̃|programme, show|die Sendung
le journal télévisé = le JT|lə ʒuʁnal televize, lə ʒite|TV news|die Fernsehnachrichten
l'actualité internationale (f.)|laktyalite ɛ̃tɛʁnasjonal|international news|die internationalen Nachrichten
la culture|la kyltyʁ|culture|die Kultur
l'écologie (f.)|lekoloʒi|ecology|die Ökologie
l'économie (f.)|lekonomi|economy|die Wirtschaft
la météo|la meteo|weather forecast|der Wetterbericht
la politique|la politik|politics, policy|die Politik
la société|la sosjete|society|die Gesellschaft
l'auditeur / l'auditrice|loditœʁ, loditʁis|listener|der Hörer / die Hörerin
les contenus sonores (m.)|le kɔ̃tny sonoʁ|audio content|die Audioinhalte
l'écoute (f.)|lekut|listening|das Hören, das Zuhören
écouter des podcasts|ekute de pɔdkast|to listen to podcasts|Podcasts hören
l'émission de radio (f.)|lemisjɔ̃ də ʁadjo|radio programme|die Radiosendung
l'épisode (m.)|lepizɔd|episode|die Episode, die Folge
le programme de radio|lə pʁɔɡʁam də ʁadjo|radio schedule|das Radioprogramm
la voix|la vwa|voice|die Stimme
commenter|kɔmɑ̃te|to comment on|kommentieren
être connecté(e)|ɛtʁ kɔnɛkte|to be online, connected|online, verbunden sein
être en contact (avec)|ɛtʁ ɑ̃ kɔ̃takt avɛk|to be in touch (with)|in Kontakt sein (mit)
être sur un réseau social|ɛtʁ syʁ œ̃ ʁezo sosjal|to be on a social network|in einem sozialen Netzwerk sein
les fausses nouvelles (f.) = les infox|le fos nuvɛl, lez ɛ̃fɔks|fake news|die Fake News, die Falschmeldungen
l'internaute (m./f.)|lɛ̃tɛʁnot|internet user|der Internetnutzer / die Internetnutzerin
ouvrir un compte ≠ fermer son compte|uvʁiʁ œ̃ kɔ̃t, fɛʁme sɔ̃ kɔ̃t|to open ≠ to close an account|ein Konto eröffnen ≠ schließen
s'inscrire sur un réseau social|sɛ̃skʁiʁ syʁ œ̃ ʁezo sosjal|to sign up for a social network|sich in einem sozialen Netzwerk anmelden
quitter un réseau social|kite œ̃ ʁezo sosjal|to leave a social network|ein soziales Netzwerk verlassen
poster des photos|pɔste de foto|to post photos|Fotos posten
regarder une vidéo|ʁəɡaʁde yn video|to watch a video|ein Video ansehen
suivre quelqu'un sur un réseau|sɥivʁ kɛlkœ̃ syʁ œ̃ ʁezo|to follow someone on a network|jemandem in einem Netzwerk folgen
diffuser une information|difyze yn ɛ̃fɔʁmasjɔ̃|to spread information|eine Information verbreiten
un moyen de communication|œ̃ mwajɛ̃ də kɔmynikasjɔ̃|a means of communication|ein Kommunikationsmittel
sensibiliser un public|sɑ̃sibilize œ̃ pyblik|to raise public awareness|ein Publikum sensibilisieren
transmettre des connaissances|tʁɑ̃smɛtʁ de kɔnɛsɑ̃s|to pass on knowledge|Wissen vermitteln
l'argent (m.)|laʁʒɑ̃|money|das Geld
dépenser|depɑ̃se|to spend|ausgeben
économiser|ekonomize|to save (money)|sparen
emprunter|ɑ̃pʁœ̃te|to borrow|(sich) leihen
jeter|ʒəte|to throw away|wegwerfen
louer|lwe|to rent; to let|mieten; vermieten
négocier|neɡosje|to negotiate, to haggle|verhandeln, feilschen
partager|paʁtaʒe|to share|teilen
payer|pɛje|to pay|bezahlen
vendre|vɑ̃dʁ|to sell|verkaufen
cher / chère|ʃɛʁ|expensive|teuer
la couleur|la kulœʁ|colour|die Farbe
gratuit(e)|ɡʁatɥi, ɡʁatɥit|free (of charge)|kostenlos
la marque|la maʁk|brand|die Marke
neuf ≠ d'occasion|nœf, dɔkazjɔ̃|new ≠ second-hand|neu ≠ gebraucht
le prix|lə pʁi|price|der Preis
en promotion|ɑ̃ pʁomosjɔ̃|on special offer|im Angebot
l'acheteur / l'acheteuse|laʃtœʁ, laʃtøz|buyer|der Käufer / die Käuferin
le consommateur / la consommatrice|lə kɔ̃sɔmatœʁ, la kɔ̃sɔmatʁis|consumer|der Verbraucher / die Verbraucherin
le particulier|lə paʁtikylje|private individual|die Privatperson
l'utilisateur / l'utilisatrice|lytilizatœʁ, lytilizatʁis|user|der Benutzer / die Benutzerin
le vendeur / la vendeuse|lə vɑ̃dœʁ, la vɑ̃døz|seller, shop assistant|der Verkäufer / die Verkäuferin
l'alimentation (f.)|lalimɑ̃tasjɔ̃|food|die Lebensmittel, die Ernährung
l'électroménager (m.)|lelɛktʁomenaʒe|household appliances|die Elektrohaushaltsgeräte
le matériel de sport|lə mateʁjɛl də spɔʁ|sports equipment|die Sportausrüstung
le meuble|lə møbl|piece of furniture|das Möbelstück
le multimédia|lə myltimedja|multimedia|die Multimediabranche
le produit de beauté|lə pʁodɥi də bote|beauty product|das Kosmetikprodukt
le vêtement|lə vɛtmɑ̃|item of clothing|das Kleidungsstück
l'atelier (m.)|latəlje|workshop|die Werkstatt
la couture|la kutyʁ|sewing|das Nähen
créer|kʁee|to create|erschaffen
la décoration|la dekoʁasjɔ̃|decoration|die Dekoration
la mécanique|la mekanik|mechanics|die Mechanik
monter un meuble|mɔ̃te œ̃ møbl|to assemble a piece of furniture|ein Möbelstück aufbauen
le tricot|lə tʁiko|knitting|das Stricken
le tutoriel|lə tytoʁjɛl|tutorial|das Tutorial
en bois|ɑ̃ bwa|(made of) wood|aus Holz
en carton|ɑ̃ kaʁtɔ̃|(made of) cardboard|aus Pappe
en fer|ɑ̃ fɛʁ|(made of) iron|aus Eisen
en papier|ɑ̃ papje|(made of) paper|aus Papier
en plastique|ɑ̃ plastik|(made of) plastic|aus Plastik
en tissu|ɑ̃ tisy|(made of) fabric|aus Stoff
en verre|ɑ̃ vɛʁ|(made of) glass|aus Glas
abîmé(e)|abime|damaged|beschädigt
cassé(e)|kase|broken|kaputt, zerbrochen
changer une pièce|ʃɑ̃ʒe yn pjɛs|to replace a part|ein Teil austauschen
poncer|pɔ̃se|to sand|schleifen
le technicien / la technicienne|lə tɛknisjɛ̃, la tɛknisjɛn|technician|der Techniker / die Technikerin
l'échelle (f.)|leʃɛl|ladder|die Leiter
l'outil (m.)|luti|tool|das Werkzeug
la ponceuse|la pɔ̃søz|sander|die Schleifmaschine
la scie|la si|saw|die Säge
la tondeuse|la tɔ̃døz|lawnmower|der Rasenmäher
l'auberge de jeunesse (f.)|lobɛʁʒ də ʒønɛs|youth hostel|die Jugendherberge
le camping|lə kɑ̃piŋ|campsite; camping|der Campingplatz; das Camping
chez l'habitant|ʃe labitɑ̃|at a local's home|bei Einheimischen
l'hôtel|lotɛl|hotel|das Hotel
passer la nuit|pase la nɥi|to spend the night|übernachten
le circuit|lə siʁkɥi|tour, circuit|die Rundreise
la croisière|la kʁwazjɛʁ|cruise|die Kreuzfahrt
le départ ≠ l'arrivée (f.)|lə depaʁ, laʁive|departure ≠ arrival|die Abfahrt ≠ die Ankunft
la destination|la dɛstinasjɔ̃|destination|das Reiseziel
la direction|la diʁɛksjɔ̃|direction|die Richtung
faire le tour du monde|fɛʁ lə tuʁ dy mɔ̃d|to travel round the world|eine Weltreise machen
le/la touriste|lə tuʁist, la tuʁist|tourist|der Tourist / die Touristin
l'aéroport|laeʁopɔʁ|airport|der Flughafen
atterrir ≠ décoller|atɛʁiʁ, dekɔle|to land ≠ to take off|landen ≠ starten
les bagages|le baɡaʒ|luggage|das Gepäck
le billet|lə bijɛ|ticket|die Fahrkarte, das Ticket
la compagnie aérienne|la kɔ̃pani aeʁjɛn|the airline|die Fluggesellschaft
le vol (direct)|lə vɔl diʁɛkt|(direct) flight|der (Direkt-)Flug
la chambre double|la ʃɑ̃bʁ dubl|double room|das Doppelzimmer
la chambre simple|la ʃɑ̃bʁ sɛ̃pl|single room|das Einzelzimmer
compris = inclus|kɔ̃pʁi, ɛ̃kly|included|inbegriffen
la demi-pension|la dəmipɑ̃sjɔ̃|half board|die Halbpension
la pension complète|la pɑ̃sjɔ̃ kɔ̃plɛt|full board|die Vollpension
le repas|lə ʁəpa|meal|die Mahlzeit
l'audioguide (m.)|lodjoɡid|audio guide|der Audioguide
la brochure touristique|la bʁoʃyʁ tuʁistik|tourist brochure|die Touristenbroschüre
le bus touristique|lə bys tuʁistik|sightseeing bus|der Touristenbus
l'excursion|lɛkskyʁsjɔ̃|excursion, trip|der Ausflug
le/la guide|lə ɡid, la ɡid|guide|der Reiseführer / die Reiseführerin
l'histoire (f.)|listwaʁ|story|die Geschichte
les informations pratiques (f.)|lez ɛ̃fɔʁmasjɔ̃ pʁatik|practical information|die praktischen Informationen
l'office de tourisme (m.)|lɔfis də tuʁism|tourist office|das Fremdenverkehrsamt
la visite guidée|la vizit ɡide|guided tour|die Führung
la cascade|la kaskad|waterfall|der Wasserfall
la falaise|la falɛz|cliff|die Klippe, die Steilküste
la grotte|la ɡʁɔt|cave|die Höhle, die Grotte
les ruines (f.)|le ʁɥin|ruins|die Ruinen
le volcan|lə vɔlkɑ̃|volcano|der Vulkan
le tourisme de proximité = le tourisme local|lə tuʁism də pʁoksimite, lə tuʁism lokal|local tourism|der Tourismus in der Nähe
le tourisme lent = le slow tourisme|lə tuʁism lɑ̃, lə slo tuʁism|slow tourism|der langsame Tourismus, Slow Travel
le tourisme durable|lə tuʁism dyʁabl|sustainable tourism|der nachhaltige Tourismus
l'école maternelle (f.)|lekɔl matɛʁnɛl|nursery school|die Vorschule, der Kindergarten
l'école primaire (f.)|lekɔl pʁimɛʁ|primary school|die Grundschule
le collège|lə kɔlɛʒ|lower secondary school (11–15)|die Mittelschule (11–15 Jahre)
le lycée|lə lise|upper secondary school (15–18)|das Gymnasium, die Oberstufe (15–18 Jahre)
apprendre|apʁɑ̃dʁ|to learn|lernen
le cours|lə kuʁ|lesson, class|der Unterricht, der Kurs
enseigner|ɑ̃sɛɲe|to teach|unterrichten
la matière|la matjɛʁ|subject|das Schulfach
la salle de classe|la sal də klas|classroom|das Klassenzimmer
l'élève (m./f.)|lelɛv|pupil|der Schüler / die Schülerin
l'enseignant(e)|lɑ̃sɛɲɑ̃, lɑ̃sɛɲɑ̃t|teacher|der Lehrer / die Lehrerin
l'année de césure (f.)|lane də sezyʁ|gap year|das Auszeitjahr, das Gap Year
avoir bac +4|avwaʁ bak plys katʁ|to have four years of higher education|vier Jahre Hochschulbildung haben
commencer ses études|kɔmɑ̃se sez etyd|to start one's studies|das Studium beginnen
arrêter ses études|aʁɛte sez etyd|to drop out of one's studies|das Studium abbrechen
être en première année|ɛtʁ ɑ̃ pʁəmjɛʁ ane|to be in first year|im ersten Studienjahr sein
être étudiant(e) en informatique|ɛtʁ etydjɑ̃ ɑ̃n ɛ̃fɔʁmatik, ɛtʁ etydjɑ̃t ɑ̃n ɛ̃fɔʁmatik|to be a computer science student|Informatik studieren
la fac de droit|la fak də dʁwa|law faculty|die juristische Fakultät
faire des études littéraires|fɛʁ dez etyd liteʁɛʁ|to study literature|Literaturwissenschaft studieren
la formation en alternance|la fɔʁmasjɔ̃ ɑ̃n altɛʁnɑ̃s|work-study programme|die duale Ausbildung
avoir une bonne note|avwaʁ yn bɔn nɔt|to get a good mark|eine gute Note bekommen
avoir une mauvaise note|avwaʁ yn movɛz nɔt|to get a bad mark|eine schlechte Note bekommen
la mention|la mɑ̃sjɔ̃|honours, distinction|die Auszeichnung, das Prädikat
noter = mettre une note|note, mɛtʁ yn nɔt|to mark, to grade|benoten
passer un examen|pase œ̃n ɛɡzamɛ̃|to sit an exam|eine Prüfung ablegen
rater un examen|ʁate œ̃n ɛɡzamɛ̃|to fail an exam|durch eine Prüfung fallen
redoubler une classe|ʁəduble yn klas|to repeat a year|eine Klasse wiederholen
réussir un examen|ʁeysiʁ œ̃n ɛɡzamɛ̃|to pass an exam|eine Prüfung bestehen
le baccalauréat = le bac|lə bakaloʁea, lə bak|baccalaureate (school-leaving exam)|das Abitur
la licence|la lisɑ̃s|bachelor's degree|der Bachelor
le master|lə mastɛʁ|master's degree|der Master
la beauté|la bote|beauty|die Schönheit, die Beautybranche
le bien-être|lə bjɛ̃nɛtʁ|well-being|das Wohlbefinden, die Wellness
la communication|la kɔmynikasjɔ̃|communication|die Kommunikation
la formation|la fɔʁmasjɔ̃|training|die Ausbildung, die Fortbildung
l'informatique (f.)|lɛ̃fɔʁmatik|computing|die Informatik
le management|lə manaʒmɑ̃|management|das Management
le marketing|lə maʁkətiŋ|marketing|das Marketing
le nettoyage|lə nɛtwajaʒ|cleaning|die Reinigung
le numérique|lə nymeʁik|the digital sector|der digitale Bereich
la restauration|la ʁɛstoʁasjɔ̃|catering, restaurant business|die Gastronomie
l'agent(e) d'entretien|laʒɑ̃ dɑ̃tʁətjɛ̃, laʒɑ̃t dɑ̃tʁətjɛ̃|cleaner|die Reinigungskraft
le/la chef(fe) d'entreprise = l'entrepreneur(e)|lə ʃɛf dɑ̃tʁəpʁiz, la ʃɛf dɑ̃tʁəpʁiz, lɑ̃tʁəpʁənœʁ|entrepreneur, company head|der Unternehmer / die Unternehmerin
l'esthéticien(ne)|lɛstetisjɛ̃, lɛstetisjɛn|beautician|der Kosmetiker / die Kosmetikerin
le formateur / la formatrice|lə fɔʁmatœʁ, la fɔʁmatʁis|trainer, instructor|der Ausbilder / die Ausbilderin
l'ingénieur(e)|lɛ̃ʒenjœʁ|engineer|der Ingenieur / die Ingenieurin
le/la manucure|lə manykyʁ, la manykyʁ|manicurist|der Nageldesigner / die Nageldesignerin
le masseur / la masseuse|lə masœʁ, la masøz|masseur / masseuse|der Masseur / die Masseurin
le/la secrétaire|lə səkʁetɛʁ, la səkʁetɛʁ|secretary|der Sekretär / die Sekretärin
le tatoueur / la tatoueuse|lə tatwœʁ, la tatwøz|tattoo artist|der Tätowierer / die Tätowiererin
l'ambiance de travail (f.)|lɑ̃bjɑ̃s də tʁavaj|working atmosphere|das Arbeitsklima
le coworking|lə kowœʁkiŋ|coworking|das Coworking
l'emploi (m.) = le job|lɑ̃plwa, lə dʒɔb|job|die Arbeit, die Stelle, der Job
l'employé(e) = le/la salarié(e)|lɑ̃plwaje, lə salaʁje, la salaʁje|employee|der/die Angestellte, der Arbeitnehmer / die Arbeitnehmerin
l'entreprise (f.) = la société|lɑ̃tʁəpʁiz, la sosjete|company|das Unternehmen, die Firma
le local|lə lokal|premises|der Raum, die Räumlichkeiten
le matériel|lə mateʁjɛl|equipment|die Ausrüstung, das Material
le tarif|lə taʁif|rate, price|der Tarif, der Preis
le travail à distance ≠ en présentiel|lə tʁavaj a distɑ̃s, ɑ̃ pʁezɑ̃sjɛl|remote ≠ on-site work|die Arbeit im Homeoffice ≠ vor Ort
le travail en équipe|lə tʁavaj ɑ̃n ekip|teamwork|die Teamarbeit
le travailleur indépendant / la travailleuse indépendante|lə tʁavajœʁ ɛ̃depɑ̃dɑ̃, la tʁavajøz ɛ̃depɑ̃dɑ̃t|self-employed worker, freelancer|der/die Selbstständige, der Freiberufler / die Freiberuflerin
les centres d'intérêt (m.)|le sɑ̃tʁ dɛ̃teʁɛ|interests|die Interessen
l'annonce (f.) = l'offre d'emploi (f.)|lanɔ̃s, lɔfʁ dɑ̃plwa|job advert|die Stellenanzeige
le/la candidat(e)|lə kɑ̃dida, la kɑ̃didat|applicant, candidate|der Bewerber / die Bewerberin
trouver du travail|tʁuve dy tʁavaj|to find work|Arbeit finden
la compétence|la kɔ̃petɑ̃s|skill|die Kompetenz, die Fähigkeit
le CV = le curriculum vitae|lə seve, lə kyʁikylɔm vite|CV, résumé|der Lebenslauf
l'entretien d'embauche (m.)|lɑ̃tʁətjɛ̃ dɑ̃boʃ|job interview|das Vorstellungsgespräch
l'expérience (f.)|lɛkspeʁjɑ̃s|experience|die Erfahrung
le parcours|lə paʁkuʁ|career path|der Werdegang
la recherche d'emploi|la ʁəʃɛʁʃ dɑ̃plwa|job search|die Stellensuche
le recrutement|lə ʁəkʁytmɑ̃|recruitment|die Personaleinstellung
l'archipel (m.)|laʁʃipɛl|archipelago|der Archipel, die Inselgruppe
le désert|lə dezɛʁ|desert|die Wüste
la forêt (tropicale)|la foʁɛ tʁopikal|(rain)forest|der (Regen-)Wald
le lagon|lə laɡɔ̃|lagoon|die Lagune
le milieu naturel|lə miljø natyʁɛl|natural environment|der natürliche Lebensraum
la nature|la natyʁ|nature|die Natur
l'océan (m.)|loseɑ̃|ocean|der Ozean
le parc naturel|lə paʁk natyʁɛl|nature park|der Naturpark
la planète|la planɛt|planet|der Planet
le site naturel|lə sit natyʁɛl|natural site|die Naturstätte
la biodiversité|la bjodivɛʁsite|biodiversity|die Biodiversität, die Artenvielfalt
écologique|ekoloʒik|ecological, environmentally friendly|ökologisch, umweltfreundlich
l'espèce protégée (f.)|lɛspɛs pʁoteʒe|protected species|die geschützte Art
se mobiliser|sə mobilize|to rally, to take action|sich engagieren, aktiv werden
préserver la biodiversité|pʁezɛʁve la bjodivɛʁsite|to preserve biodiversity|die Artenvielfalt erhalten
protéger l'environnement|pʁoteʒe lɑ̃viʁɔnmɑ̃|to protect the environment|die Umwelt schützen
recycler|ʁəsikle|to recycle|recyceln
sauver la planète|sove la planɛt|to save the planet|den Planeten retten
trier|tʁie|to sort|sortieren, trennen
valoriser|valoʁize|to promote, to enhance|aufwerten
le changement climatique|lə ʃɑ̃ʒmɑ̃ klimatik|climate change|der Klimawandel
le déchet|lə deʃɛ|waste|der Abfall
la destruction|la dɛstʁyksjɔ̃|destruction|die Zerstörung
disparaître|dispaʁɛtʁ|to disappear|verschwinden
être en danger|ɛtʁ ɑ̃ dɑ̃ʒe|to be in danger|in Gefahr sein
le gaspillage|lə ɡaspijaʒ|waste, wastefulness|die Verschwendung
les pesticides (m.)|le pɛstisid|pesticides|die Pestizide
le plastique|lə plastik|plastic|das Plastik
polluant(e)|pɔlyɑ̃, pɔlyɑ̃t|polluting|umweltschädlich
la poubelle|la pubɛl|bin|der Mülleimer
le recyclage|lə ʁəsiklaʒ|recycling|das Recycling
la surexploitation des ressources|la syʁɛksplwatasjɔ̃ de ʁəsuʁs|overexploitation of resources|die Übernutzung der Ressourcen
la chèvre|la ʃɛvʁ|goat|die Ziege
l'abeille (f.)|labɛj|bee|die Biene
l'araignée (f.)|laʁɛɲe|spider|die Spinne
le caméléon|lə kameleɔ̃|chameleon|das Chamäleon
l'escargot (m.)|lɛskaʁɡo|snail|die Schnecke
la libellule|la libɛlyl|dragonfly|die Libelle
le serpent|lə sɛʁpɑ̃|snake|die Schlange
la tortue|la tɔʁty|tortoise, turtle|die Schildkröte
le dauphin|lə dofɛ̃|dolphin|der Delfin
l'hippopotame (m.)|lipopotam|hippopotamus|das Nilpferd
la panthère|la pɑ̃tɛʁ|panther|der Panther
le rat|lə ʁa|rat|die Ratte
le singe|lə sɛ̃ʒ|monkey|der Affe
le tigre|lə tiɡʁ|tiger|der Tiger
l'aigle (m.)|lɛɡl|eagle|der Adler
le canari|lə kanaʁi|canary|der Kanarienvogel
la chouette|la ʃwɛt|owl|die Eule
le coq|lə kɔk|rooster, cock|der Hahn
se coucher avec les poules|sə kuʃe avɛk le pul|to go to bed very early|mit den Hühnern schlafen gehen
poser un lapin|poze œ̃ lapɛ̃|to stand someone up|jemanden versetzen
avancer comme une tortue|avɑ̃se kɔm yn tɔʁty|to move at a snail's pace|im Schneckentempo vorankommen
sortir|sɔʁtiʁ|to go out|hinausgehen; ausgehen
aller au concert|ale o kɔ̃sɛʁ|to go to the concert|ins Konzert gehen
un festival|œ̃ fɛstival|a festival|ein Festival
un spectacle|œ̃ spɛktakl|a show|eine Vorstellung
rencontrer|ʁɑ̃kɔ̃tʁe|to meet|treffen
le souvenir|lə suvniʁ|memory|die Erinnerung
la montagne|la mɔ̃taɲ|mountain|der Berg, das Gebirge
généreux|ʒeneʁø|generous|großzügig
timide|timid|shy|schüchtern
télécharger|teleʃaʁʒe|to download|herunterladen
le passeport|lə paspɔʁ|passport|der Reisepass
le guide|lə ɡid|guide|der Reiseführer
la carte postale|la kaʁt pɔstal|postcard|die Postkarte
la monnaie|la mɔnɛ|change; small coins|das Wechselgeld; das Kleingeld
le cheval|lə ʃəval|horse|das Pferd
l'ours|luʁs|bear|der Bär
le boulanger|lə bulɑ̃ʒe|baker|der Bäcker
le professeur|lə pʁofɛsœʁ|teacher|der Lehrer
l'architecte|laʁʃitɛkt|architect|der Architekt / die Architektin
le journaliste|lə ʒuʁnalist|journalist|der Journalist
le cuisinier|lə kɥizinje|cook|der Koch
le musicien|lə myzisjɛ̃|musician|der Musiker
le mal de tête|lə mal də tɛt|headache|die Kopfschmerzen
le médicament|lə medikamɑ̃|medicine|das Medikament
l'ordonnance|lɔʁdɔnɑ̃s|prescription|das Rezept
guérir|ɡeʁiʁ|to recover, to heal|gesund werden, heilen
la santé|la sɑ̃te|health|die Gesundheit
se reposer|sə ʁəpoze|to rest|sich ausruhen
faire une visite guidée|fɛʁ yn vizit ɡide|to go on a guided tour|eine Führung machen
le football|lə futbol|football|der Fußball
vivre|vivʁ|to live|leben
se sentir bien|sə sɑ̃tiʁ bjɛ̃|to feel well|sich wohlfühlen
protéger|pʁoteʒe|to protect|schützen
dire||to say|sagen
devoir||to have to; to owe|müssen; schulden
connaître||to know (be acquainted)|kennen
prendre||to take|nehmen
mettre||to put|setzen, stellen, legen
rentrer||to go home|nach Hause gehen, zurückkommen
partir||to leave|weggehen, abfahren
rester||to stay|bleiben
monter||to go up|hinaufgehen, einsteigen
descendre||to go down; to get off|hinuntergehen; aussteigen
retourner||to return, to go back|zurückkehren
passer||to spend (time); to pass|verbringen; vorbeigehen
continuer||to continue|fortsetzen, weitermachen
finir||to finish|beenden
choisir||to choose|wählen
attendre||to wait|warten
entendre||to hear|hören
répondre||to answer|antworten
croire||to believe|glauben
revenir||to come back|zurückkommen
mourir||to die|sterben
Une table pour deux, s'il vous plaît.||A table for two, please.|Einen Tisch für zwei, bitte.
La carte, s'il vous plaît.||The menu, please.|Die Speisekarte, bitte.
Qu'est-ce que vous recommandez ?||What do you recommend?|Was empfehlen Sie?
Je vais prendre le menu du jour.||I'll have the set menu of the day.|Ich nehme das Tagesmenü.
Sans oignons, s'il vous plaît.||Without onions, please.|Ohne Zwiebeln, bitte.
L'addition, s'il vous plaît.||The bill, please.|Die Rechnung, bitte.
C'était délicieux.||It was delicious.|Es war köstlich.
Je suis allergique aux noix.||I'm allergic to nuts.|Ich bin gegen Nüsse allergisch.
Pourriez-vous apporter de l'eau ?||Could you bring some water?|Könnten Sie Wasser bringen?
Un café noir, s'il vous plaît.||A black coffee, please.|Einen schwarzen Kaffee, bitte.
Où est la station de métro ?||Where is the underground station?|Wo ist die U-Bahn-Station?
Comment aller à la gare ?||How do I get to the station?|Wie komme ich zum Bahnhof?
C'est loin d'ici ?||Is it far from here?|Ist es weit von hier?
Tournez à droite.||Turn right.|Biegen Sie rechts ab.
Allez tout droit.||Go straight on.|Gehen Sie geradeaus.
Je suis perdu(e).||I'm lost.|Ich habe mich verlaufen.
Pouvez-vous m'aider ?||Can you help me?|Können Sie mir helfen?
À quelle heure ouvre le musée ?||What time does the museum open?|Um wie viel Uhr öffnet das Museum?
J'ai une réservation.||I have a reservation.|Ich habe eine Reservierung.
Je voudrais une chambre double.||I'd like a double room.|Ich hätte gern ein Doppelzimmer.
Avec vue sur la mer, s'il vous plaît.||With a sea view, please.|Mit Meerblick, bitte.
Le petit déjeuner est inclus ?||Is breakfast included?|Ist das Frühstück inbegriffen?
À quelle heure faut-il libérer la chambre ?||What time do we have to check out?|Bis wann muss man das Zimmer räumen?
Le wifi ne marche pas.||The wifi isn't working.|Das WLAN funktioniert nicht.
Pourriez-vous appeler un taxi ?||Could you call a taxi?|Könnten Sie ein Taxi rufen?
Combien ça coûte ?||How much does it cost?|Wie viel kostet das?
C'est trop cher.||It's too expensive.|Das ist zu teuer.
Avez-vous ça en plus petit ?||Do you have this in a smaller size?|Haben Sie das in kleiner?
Je peux l'essayer ?||Can I try it on?|Kann ich es anprobieren?
Je vais réfléchir.||I'll think about it.|Ich überlege es mir.
Je le prends.||I'll take it.|Ich nehme es.
Vous acceptez la carte ?||Do you take cards?|Nehmen Sie Karten?
Je cherche un cadeau.||I'm looking for a present.|Ich suche ein Geschenk.
C'est combien ?||How much is it?|Was kostet das?
Ça fait combien ?||How much does it come to?|Wie viel macht das?
Quel est le prix de ce fromage ?||What's the price of this cheese?|Was kostet dieser Käse?
Est-ce que vous pouvez me dire le prix du melon ?||Can you tell me the price of the melon?|Können Sie mir sagen, was die Melone kostet?
Le jambon est à combien ?||How much is the ham?|Was kostet der Schinken?
Les tomates sont à combien ?||How much are the tomatoes?|Was kosten die Tomaten?
Je vous dois combien ?||How much do I owe you?|Wie viel bin ich Ihnen schuldig?
C'est un peu cher.||It's a bit expensive.|Das ist ein bisschen teuer.
C'est bon marché.||It's cheap.|Das ist günstig.
Vous désirez ?||What would you like?|Sie wünschen?
Donnez-moi un kilo de pommes, s'il vous plaît.||A kilo of apples, please.|Geben Sie mir bitte ein Kilo Äpfel.
Et avec ceci ?||Anything else?|Darf es sonst noch etwas sein?
C'est tout, merci !||That's all, thank you!|Das ist alles, danke!
Je voudrais un morceau de fromage.||I'd like a piece of cheese.|Ich hätte gern ein Stück Käse.
Ça va, comme ça ?||Is that enough?|Ist es so recht?
Un peu plus, s'il vous plaît.||A little more, please.|Ein bisschen mehr, bitte.
Comment tu t'appelles ?||What's your name?|Wie heißt du?
D'où viens-tu ?||Where are you from?|Woher kommst du?
Je viens d'Ukraine.||I'm from Ukraine.|Ich komme aus der Ukraine.
Qu'est-ce que tu fais dans la vie ?||What do you do for a living?|Was machst du beruflich?
Je suis étudiant(e).||I'm a student.|Ich bin Student(in).
Tu parles français ?||Do you speak French?|Sprichst du Französisch?
Un peu seulement.||Just a little.|Nur ein bisschen.
Ravi(e) de te rencontrer.||Nice to meet you.|Freut mich, dich kennenzulernen.
Je pense que…||I think that…|Ich denke, dass…
À mon avis…||In my opinion…|Meiner Meinung nach…
Je suis d'accord.||I agree.|Ich bin einverstanden.
Je ne suis pas d'accord.||I don't agree.|Ich bin nicht einverstanden.
Tu as raison.||You're right.|Du hast recht.
Ça dépend.||It depends.|Es kommt darauf an.
C'est une bonne idée.||That's a good idea.|Das ist eine gute Idee.
Je n'en suis pas sûr(e).||I'm not sure.|Ich bin mir nicht sicher.
Au secours !||Help!|Hilfe!
Appelez la police !||Call the police!|Rufen Sie die Polizei!
Appelez un médecin !||Call a doctor!|Rufen Sie einen Arzt!
J'ai mal ici.||It hurts here.|Es tut hier weh.
Je me suis perdu(e).||I got lost.|Ich habe mich verlaufen.
J'ai perdu mon passeport.||I've lost my passport.|Ich habe meinen Pass verloren.
Où est la pharmacie ?||Where is the pharmacy?|Wo ist die Apotheke?
Un billet pour Lyon, s'il vous plaît.||A ticket to Lyon, please.|Eine Fahrkarte nach Lyon, bitte.
Aller-retour ou aller simple ?||Return or single?|Hin und zurück oder einfach?
Aller-retour, s'il vous plaît.||Return, please.|Hin und zurück, bitte.
À quelle heure part le prochain train ?||What time does the next train leave?|Wann fährt der nächste Zug?
Le train a combien de minutes de retard ?||How many minutes late is the train?|Wie viele Minuten Verspätung hat der Zug?
De quel quai part le train ?||Which platform does the train leave from?|Von welchem Gleis fährt der Zug?
Cette place est libre ?||Is this seat free?|Ist dieser Platz frei?
Pouvez-vous m'appeler un taxi ?||Can you call me a taxi?|Können Sie mir ein Taxi rufen?
Je travaille dans une entreprise informatique.||I work for an IT company.|Ich arbeite in einer IT-Firma.
J'ai une réunion à dix heures.||I have a meeting at ten.|Ich habe um zehn Uhr eine Besprechung.
Pouvez-vous m'envoyer le document ?||Can you send me the document?|Können Sie mir das Dokument schicken?
Je m'occupe de ce dossier.||I'm handling this file.|Ich kümmere mich um diese Akte.
On se recale demain ?||Shall we reschedule for tomorrow?|Verschieben wir es auf morgen?
Je suis en télétravail aujourd'hui.||I'm working from home today.|Ich bin heute im Homeoffice.
C'est urgent.||It's urgent.|Es ist dringend.
Je te tiens au courant.||I'll keep you posted.|Ich halte dich auf dem Laufenden.
Quel temps fait-il ?||What's the weather like?|Wie ist das Wetter?
Il fait beau.||The weather is nice.|Das Wetter ist schön.
Il fait mauvais.||The weather is bad.|Das Wetter ist schlecht.
Il pleut.||It's raining.|Es regnet.
Il neige.||It's snowing.|Es schneit.
Il fait chaud.||It's hot.|Es ist heiß.
Il fait froid.||It's cold.|Es ist kalt.
Il y a du vent.||It's windy.|Es ist windig.
Il y a du brouillard.||It's foggy.|Es ist neblig.
Il y a du soleil.||It's sunny.|Es ist sonnig.
Il fait moins dix.||It's minus ten.|Es sind minus zehn Grad.
Il fait plus dix.||It's ten above zero.|Es sind plus zehn Grad.
Il y a de l'orage.||There's a thunderstorm.|Es gibt ein Gewitter.
Il drache. (Belgique)||It's pouring. (Belgium)|Es gießt in Strömen. (Belgien)
À quelle heure on se voit ?||What time shall we meet?|Um wie viel Uhr treffen wir uns?
Disons à dix-neuf heures.||Let's say seven p.m.|Sagen wir um neunzehn Uhr.
Je serai en retard.||I'll be late.|Ich werde mich verspäten.
J'arrive dans cinq minutes.||I'll be there in five minutes.|Ich bin in fünf Minuten da.
On peut reporter ?||Can we postpone it?|Können wir es verschieben?
Ça te va ?||Does that suit you?|Passt dir das?
C'est parfait pour moi.||It's perfect for me.|Das passt mir perfekt.
Elle pèse soixante kilos.||She weighs sixty kilos.|Sie wiegt sechzig Kilo.
Elle mesure un mètre soixante.||She is one metre sixty tall.|Sie ist einen Meter sechzig groß.
`.trim().split('\n').map(l => { const [fr, ipa, en, de] = l.split('|'); return [fr, {ipa, en, de}]; }));
