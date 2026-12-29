/* ============================================================
   Слова за юнітами Édito A1 та Édito A2, слова зі старої версії сайту
   й фрази для покупок. Рядок: français|українська|рід (якщо його не видно
   з артикля, а картка вже була в базі без позначки).
============================================================ */
function wordList(text){
  let t = ''; const out = [];
  text.trim().split('\n').forEach(l => {
    if(l.startsWith('# ')){ t = l.slice(2); return; }
    const [fr, ua, g] = l.split('|'); out.push(g ? {fr, ua, t, g} : {fr, ua, t});
  });
  return out;
}
VOCAB['Édito A1'] = wordList(`
# U1 · Країни
l'Algérie (f.)|Алжир
l'Allemagne (f.)|Німеччина
l'Argentine (f.)|Аргентина
la Belgique|Бельгія
le Brésil|Бразилія
le Cameroun|Камерун
le Canada|Канада
la Chine|Китай
la Colombie|Колумбія
le Congo|Конго
la Corée|Корея
l'Espagne (f.)|Іспанія
les États-Unis (m. pl.)|Сполучені Штати
la France|Франція
l'Inde (f.)|Індія
l'Italie (f.)|Італія
le Japon|Японія
le Maroc|Марокко
le Mexique|Мексика
les Pays-Bas (m. pl.)|Нідерланди
la Pologne|Польща
la République tchèque|Чехія
la Russie|Росія
le Sénégal|Сенегал
la Suisse|Швейцарія
la Tunisie|Туніс
l'Ukraine (f.)|Україна
le Vietnam|В'єтнам
# U1 · Національності
algérien(ne)|алжирський; алжирець, алжирка
allemand(e)|німецький; німець, німкеня
américain(e)|американський; американець, американка
argentin(e)|аргентинський; аргентинець, аргентинка
belge|бельгійський; бельгієць, бельгійка
brésilien(ne)|бразильський; бразилець, бразилійка
camerounais(e)|камерунський; камерунець, камерунка
canadien(ne)|канадський; канадець, канадка
chinois(e)|китайський; китаєць, китаянка
colombien(ne)|колумбійський; колумбієць, колумбійка
congolais(e)|конголезький; конголезець, конголезка
coréen(ne)|корейський; кореєць, кореянка
espagnol(e)|іспанський; іспанець, іспанка
français(e)|французький; француз, француженка
hollandais(e)|голландський; голландець, голландка
indien(ne)|індійський; індієць, індійка
italien(ne)|італійський; італієць, італійка
japonais(e)|японський; японець, японка
marocain(e)|марокканський; марокканець, марокканка
mexicain(e)|мексиканський; мексиканець, мексиканка
polonais(e)|польський; поляк, полька
russe|російський; росіянин, росіянка
sénégalais(e)|сенегальський; сенегалець, сенегалка
suisse|швейцарський; швейцарець, швейцарка
tchèque|чеський; чех, чешка
tunisien(ne)|туніський; тунісець, туніска
ukrainien(ne)|український; українець, українка
vietnamien(ne)|в'єтнамський; в'єтнамець, в'єтнамка
# U1 · Особисті дані та дозвілля
le nom|прізвище
le prénom|ім'я
la date de naissance|дата народження
le lieu de naissance|місце народження
le pays|країна
la ville|місто
l'adresse mail (f.)|адреса електронної пошти
le mail|електронний лист
le compte Facebook|обліковий запис у Facebook
le numéro de téléphone|номер телефону
l'art (m.)|мистецтво
le cinéma|кіно
la langue|мова
la musique|музика
le sport|спорт
# U1 · Числа 30–100
trente-deux|32
trente-trois|33
trente-neuf|39
quarante|40
quarante et un|41
quarante-deux|42
cinquante|50
cinquante et un|51
soixante|60
soixante et un|61
soixante-neuf|69
soixante-dix|70
soixante et onze|71
soixante-douze|72
soixante-dix-neuf|79
quatre-vingts|80
quatre-vingt-un|81
quatre-vingt-dix|90
quatre-vingt-onze|91
quatre-vingt-dix-neuf|99
cent|100
septante (Suisse, Belgique)|70 (Швейцарія, Бельгія)
huitante (Suisse)|80 (Швейцарія)
nonante (Suisse, Belgique)|90 (Швейцарія, Бельгія)
# U2 · Місця та захоплення
l'appartement|квартира|m
la mer|море
la plage|пляж
le quartier|район, квартал
la rue|вулиця
l'université (f.)|університет
l'instrument de musique (m.)|музичний інструмент
la guitare|гітара
le piano|піаніно
le festival|фестиваль
le film|фільм
la place de cinéma|квиток у кіно
la danse|танець, танці
danser|танцювати
la marche|ходьба
marcher|ходити пішки
la natation|плавання
nager|плавати
le ski|лижі, лижний спорт
skier|кататися на лижах
# U2 · Сім'я
les grands-parents (m.)|бабуся й дідусь
la grand-mère|бабуся
le grand-père|дідусь
les parents|батьки|m
la mère|мати
maman|мама
le père|батько
papa|тато
les enfants|діти|m
le fils|син
la fille|дочка; дівчина
la fille unique|єдина дочка
le frère|брат
la sœur|сестра
les petits-enfants (m.)|онуки
le petit-fils|онук
la petite-fille|онучка
l'oncle|дядько|m
la tante|тітка
le/la cousin(e)|двоюрідний брат / двоюрідна сестра
le neveu|племінник
la nièce|племінниця
célibataire|неодружений, незаміжня
le mariage|шлюб, весілля
le mari|чоловік
la femme|дружина; жінка
marié(e)|одружений, заміжня
le petit ami / la petite amie|хлопець / дівчина (пара)
# U2 · Професії
l'acteur / l'actrice|актор / акторка
le coiffeur / la coiffeuse|перукар / перукарка
l'étudiant(e)|студент / студентка
le/la fleuriste|флорист / флористка
l'infirmier / l'infirmière|медбрат / медсестра
l'informaticien(ne)|програміст / програмістка
le/la professeur(e)|викладач / викладачка
# U3 · Магазини
la boucherie|м'ясний магазин
le boucher / la bouchère|м'ясник / продавчиня м'яса
la boulangerie|пекарня
le boulanger / la boulangère|пекар / пекарка
l'épicerie (f.)|продуктова крамниця
l'épicier / l'épicière|власник / власниця продуктової крамниці
la fromagerie|сирна крамниця
le fromager / la fromagère|сировар, продавець сиру
la poissonnerie|рибний магазин
le poissonnier / la poissonnière|продавець / продавчиня риби
le marché|ринок
le supermarché|супермаркет
la carte bancaire|банківська картка
les espèces (f.)|готівка
# U3 · Продукти
les fruits (m.)|фрукти
l'abricot (m.)|абрикос
la cerise|вишня, черешня
la fraise|полуниця
la pêche|персик
la pomme|яблуко
la tomate|помідор
les légumes (m.)|овочі
la courgette|кабачок
les haricots verts (m.)|стручкова квасоля
le poivron|солодкий перець
la pomme de terre|картопля
la salade|салат
le pain|хліб
les viennoiseries (f.)|здобна випічка
la baguette|багет
le croissant|круасан
l'huile d'olive (f.)|оливкова олія
les produits laitiers (m.)|молочні продукти
le beurre|масло
la crème|вершки
le fromage|сир
le fromage de chèvre|козячий сир
le yaourt|йогурт
les céréales (f.)|крупи, пластівці
la farine|борошно
les pâtes|макарони, паста|f
le riz|рис
l'œuf|яйце|m
le poisson|риба
le poulet|курка, курятина
la viande|м'ясо
une boîte de|коробка, банка (чогось)
une bouteille de|пляшка (чогось)
un kilo de|кілограм (чогось)
un panier de|кошик (чогось)
un paquet de|пачка (чогось)
un pot de|баночка (чогось)
# U3 · У ресторані
l'addition|рахунок|f
la carte|меню (перелік страв)
le menu|комплексне меню
le/la chef(fe)|шеф-кухар / шеф-кухарка
commander|замовляти
l'entrée (f.)|закуска
le plat|страва
le dessert|десерт
la formule|комплексний обід
le plat du jour|страва дня
le sel|сіль
le poivre|перець (спеція)
le sucre|цукор
le café|кава
le café crème|кава з вершками
l'eau|вода|f
le jus de fruits|фруктовий сік
le soda|газований напій
le thé|чай
la blanquette de veau|бланкет із телятини
le croque-monsieur|крок-месьє
l'omelette (f.)|омлет
le steak-frites|стейк із картоплею фрі
le magret de canard|качина грудка
la quiche|кіш
le gâteau|торт, тістечко
la mousse au chocolat|шоколадний мус
la glace|морозиво
le riz au lait|молочна рисова каша
la tarte aux pommes|яблучний пиріг
l'assiette (f.)|тарілка
la carafe|графин
le couteau|ніж
la cuillère|ложка
la fourchette|виделка
le verre|склянка, келих
# U4 · Місто
l'avenue (f.)|проспект
le boulevard|бульвар
le fleuve|велика річка
la place|площа; місце
le pont|міст
le quai|набережна; платформа
la banlieue|передмістя
le centre-ville|центр міста
la banque|банк
le bâtiment|будівля
la bibliothèque|бібліотека
le commissariat|відділок поліції
l'école (f.)|школа
l'église (f.)|церква
la fontaine|фонтан
la gare|вокзал
le jardin|сад
la mairie|мерія
le musée|музей
le parc|парк
la poste|пошта
le théâtre|театр
les habitants (m.)|мешканці
les touristes (m./f.)|туристи
# U4 · Транспорт
à pied|пішки
à trottinette|на самокаті
à vélo|на велосипеді
en bus|автобусом
en métro|на метро
en train|потягом
en tramway|трамваєм
en voiture|машиною
le covoiturage|спільна поїздка на авто
les transports en commun (m.)|громадський транспорт
l'arrêt (m.)|зупинка
la carte de transport|проїзний
l'itinéraire|маршрут|m
la ligne|лінія
la station|станція
le ticket|квиток
# U4 · Великі числа
deux cents|200
trois cent cinquante-deux|352
mille|1000
deux mille|2000
dix mille|10 000
un million|1 000 000
deux millions|2 000 000
un milliard|1 000 000 000
deux milliards|2 000 000 000
# U5 · Одяг
la chemise|сорочка
le costume|чоловічий костюм
le tailleur|жіночий костюм
le gilet|кардиган, жилет
l'imperméable (m.)|плащ
la jupe|спідниця
le manteau|пальто
le blouson|куртка
le pantalon|штани
le jean|джинси
le pull|светр
la robe|сукня
le short|шорти
le tee-shirt|футболка
la veste|піджак, куртка
porter|носити
le bijou, les bijoux|прикраса, прикраси
la ceinture|пояс, ремінь
le chapeau|капелюх
les chaussures|взуття|f
les baskets (f.)|кросівки
les bottes (f.)|чоботи
la cravate|краватка
les lunettes de soleil (f.)|сонцезахисні окуляри
le parapluie|парасолька
le sac à main|жіноча сумка
blanc / blanche|білий / біла
bleu(e)|синій
gris(e)|сірий
jaune|жовтий
marron|коричневий
noir(e)|чорний
rose|рожевий
rouge|червоний
vert(e)|зелений
en coton|з бавовни
en cuir|зі шкіри
en jean|з джинсової тканини
en laine|з вовни
# U5 · Погода
les degrés (m.)|градуси
la neige|сніг
le nuage|хмара
l'orage|гроза|m
la pluie|дощ
le soleil|сонце
le vent|вітер
naturellement|звичайно, природно
# U5 · Речі та форми
la batterie (externe)|акумулятор (павербанк)
les écouteurs (m.)|навушники
les écouteurs sans fil (m.)|бездротові навушники
l'enceinte Bluetooth (f.)|bluetooth-колонка
la montre connectée|розумний годинник
l'ordinateur (m.)|комп'ютер
l'ordinateur portable (m.)|ноутбук
la tablette|планшет
le téléphone portable|мобільний телефон
le smartphone|смартфон
le cadre photo|рамка для фото
le porte-clés|брелок
le portefeuille|гаманець (для купюр)
le porte-monnaie|гаманець (для монет)
le sac à dos|рюкзак
le sac de sport|спортивна сумка
la valise|валіза
la forme|форма
carré(e)|квадратний
rond(e)|круглий
rectangulaire|прямокутний
le poids|вага
léger / légère|легкий / легка
lourd(e)|важкий
la taille|розмір
petit(e)|малий
grand(e)|великий
# U7 · Житло
déménager|переїжджати
l'étage (m.)|поверх
la fenêtre|вікно
la maison|будинок
la pièce|кімната
le rez-de-chaussée|перший поверх (рівень землі)
la surface|площа
la terrasse|тераса
la chambre|спальня
la cuisine|кухня
la salle à manger|їдальня
la salle de bains|ванна кімната
le salon|вітальня
les toilettes (f.)|туалет
l'armoire (f.)|шафа
le bureau|письмовий стіл; кабінет
le canapé|диван
la chaise|стілець
le fauteuil|крісло
le lit|ліжко
la table|стіл
la table basse|журнальний столик
la cuisinière|кухонна плита
le four|духовка
le four à micro-ondes|мікрохвильовка
le lave-linge = la machine à laver|пральна машина
le réfrigérateur = le frigo|холодильник
l'aquarium (m.)|акваріум
décorer|прикрашати
la lampe|лампа
la plante|рослина
le tableau|картина
le tapis|килим
la télévision|телевізор, телебачення
# U7 · Будинок і ремонт
l'ascenseur (m.)|ліфт
le balcon|балкон
le couloir|коридор
l'escalier (m.)|сходи
le hall|хол
le local à poubelles|приміщення для сміття
le local à vélos|приміщення для велосипедів
la pelouse|газон
la porte d'entrée|вхідні двері
la résidence|житловий комплекс
le/la voisin(e)|сусід / сусідка
la fuite d'eau|протікання води
fonctionner|працювати (про прилад)
réparer|ремонтувати
la panne|поломка
la solution|рішення
l'électricien (m.)|електрик
le peintre|маляр; художник
le plombier|сантехнік
le serrurier|слюсар (замки)
# U8 · Спорт
l'activité physique (f.)|фізична активність
l'appareil de sport (m.)|спортивний тренажер
le certificat médical|медична довідка
le coach|тренер
la douche|душ
le maillot de bain|купальник, плавки
le sauna|сауна
la serviette de bain|банний рушник
le vestiaire|роздягальня
l'alimentation saine (f.)|здорове харчування
la calorie|калорія
le produit|продукт
gras / grasse|жирний / жирна
salé(e)|солоний
sucré(e)|солодкий
la corde à sauter|скакалка
la course à pied|біг
la gymnastique|гімнастика
le judo|дзюдо
la marche rapide|швидка ходьба
la musculation|силові тренування
le rugby|регбі
le tennis|теніс
le volley-ball|волейбол
le yoga|йога
le lard|сало
le sarrasin|гречка
# U8 · Тіло і здоров'я
le bras|рука (від плеча)
le dos|спина
le genou|коліно
la gorge|горло
la jambe|нога
la main|кисть руки
le pied|стопа
la tête|голова
le ventre|живіт
la bouche|рот
la dent|зуб
le nez|ніс
l'œil (m.), les yeux|око, очі
l'oreille|вухо|f
mesurer|вимірювати; мати зріст
peser|важити
le mètre|метр
le kilo|кілограм
la fièvre|температура, гарячка
la grippe|грип
malade|хворий
le rhume|нежить, застуда
tousser|кашляти
la toux|кашель
l'hôpital|лікарня|m
la pharmacie|аптека
le paracétamol|парацетамол
la radio|рентген; радіо
le sirop|сироп
la visite à domicile|виклик лікаря додому
la vitamine|вітамін
le/la dentiste|стоматолог
le médecin|лікар
le/la docteur(e)|лікар / лікарка
le pharmacien / la pharmacienne|аптекар / аптекарка
content(e)|задоволений
fatigué(e)|втомлений
heureux / heureuse|щасливий / щаслива
malheureux / malheureuse|нещасний / нещасна
inquiet / inquiète|стурбований / стурбована
stressé(e)|напружений, у стресі
triste|сумний
joyeux / joyeuse|веселий / весела
# U9 · Природа
le champ|поле
le chemin|стежка, дорога
la forêt|ліс
le lac|озеро
la rivière|річка
l'arbre (m.)|дерево
la fleur|квітка
l'herbe (f.)|трава
le canard|качка
le chat|кіт
le cheval, les chevaux|кінь, коні
le chien|собака
le lapin|кролик
l'oiseau|птах|m
la poule|курка
la vache|корова
faire du bateau|кататися на човні
faire de la plongée|займатися дайвінгом
pique-niquer|влаштовувати пікнік
# U10 · Робота
le contrat|договір
les horaires (m.)|графік роботи
la machine à café|кавомашина
la pause-déjeuner|обідня перерва
le poste|посада
le restaurant d'entreprise|їдальня на підприємстві
le salaire|зарплата
le télétravail|дистанційна робота
faire du télétravail|працювати дистанційно
l'agriculteur / l'agricultrice|фермер / фермерка
l'artiste (m./f.)|митець / мисткиня
le chauffeur|водій
le comédien / la comédienne|актор / акторка (театру)
le danseur / la danseuse|танцюрист / танцюристка
le/la journaliste|журналіст / журналістка
le/la libraire|продавець книг
le/la photographe|фотограф / фотографка
le policier / la policière|поліцейський / поліцейська
communiquer|спілкуватися
écrire un mail|писати електронного листа
lire un rapport|читати звіт
s'organiser|організовувати свій час
préparer une réunion|готувати нараду
travailler sur un dossier|працювати над справою, проєктом
le courriel|електронний лист
la visioconférence|відеоконференція
le/la collègue|колега
le directeur / la directrice|директор / директорка
l'équipe (f.)|команда
le/la responsable|керівник / керівниця
# Покупки
la grande surface|великий супермаркет
le client / la cliente|клієнт / клієнтка
le chariot|візок
le panier|кошик
le rayon|відділ магазину
faire ses achats|робити покупки
la caisse|каса
la livraison à domicile|доставка додому
livrer|доставляти
les produits frais (m.)|свіжі продукти
le marchand de fruits et légumes|продавець овочів і фруктів
un peu plus|трохи більше
# Кухня і стіл
faire la cuisine|готувати їжу
le cuisinier / la cuisinière|кухар / кухарка
préparer un plat|готувати страву
la recette|рецепт
le livre de cuisine|кулінарна книга
la moutarde|гірчиця
hier soir|вчора ввечері
la casserole|каструля
la poêle|сковорода
le moule à tarte|форма для пирога
le moule à gâteau|форма для торта
la cocotte|чавунна каструля
le couvercle|кришка
le saladier|салатниця
mettre la table|накривати на стіл
le bouchon|корок, пробка
la bouteille|пляшка
la carafe d'eau|графин води
le cendrier|попільничка
la serviette|серветка; рушник
le tire-bouchon|штопор
la nappe|скатертина
le petit déjeuner|сніданок
le bol|миска, піала
la tasse|чашка
la confiture|варення
la cafetière|кавник, кавоварка
la tartine|скибка хліба з чимось
la théière|чайник для заварювання
la passoire à thé|ситечко для чаю
# Дієслова на -er
parler|говорити
aimer|любити
manger|їсти
chanter|співати
regarder|дивитися
écouter|слухати
travailler|працювати
jouer|грати
habiter|жити, мешкати
étudier|вивчати
demander|просити, питати
arriver|прибувати
commencer|починати
fermer|зачиняти
donner|давати
penser|думати
visiter|відвідувати (місце)
apporter|приносити
acheter|купувати
adorer|обожнювати
chercher|шукати
détester|ненавидіти
entrer|входити
tomber|падати
rêver|мріяти
garder|зберігати, берегти
cuisiner|готувати їжу
gagner|вигравати; заробляти
montrer|показувати
raconter|розповідати
répéter|повторювати
trouver|знаходити
quitter|покидати
apprécier|цінувати
utiliser|використовувати
`);
VOCAB['Édito A2'] = wordList(`
# U1 · Життєвий шлях
avoir un coup de foudre|закохатися з першого погляду
avoir un enfant|народити дитину, мати дитину
déménager|переїхати (в інше житло)
être célibataire|бути неодруженим / неодруженою
être en couple|бути в парі
faire connaissance|познайомитися
grandir|рости, дорослішати
naître|народитися
rencontrer quelqu'un|зустріти когось
se rencontrer|зустрітися
se faire des ami(e)s|заводити друзів
se marier (avec quelqu'un)|одружитися (з кимось)
se séparer (de quelqu'un)|розлучитися (з кимось)
s'installer|оселитися, влаштуватися
tomber amoureux / amoureuse (de quelqu'un)|закохатися (в когось)
le/la célibataire|неодружений, неодружена
le conjoint / la conjointe|чоловік / дружина (офіційно)
le couple|пара
l'enfant (m./f.)|дитина
la femme|жінка, дружина
le mari|чоловік
le/la meilleur(e) ami(e)|найкращий друг / найкраща подруга
la rencontre|зустріч
la vie de famille|сімейне життя
chercher du travail|шукати роботу
devenir écrivain(e)|стати письменником / письменницею
faire ses études|навчатися (у виші)
finir ses études|закінчити навчання
partir en Erasmus|поїхати вчитися за програмою Erasmus
faire un stage|проходити стажування
obtenir un diplôme|отримати диплом
travailler dans une entreprise|працювати в компанії
l'acteur / l'actrice|актор / акторка
le chanteur / la chanteuse|співак / співачка
le compositeur / la compositrice|композитор / композиторка
l'écrivain(e)|письменник / письменниця
l'interprète (m./f.)|виконавець; усний перекладач
le/la musicien(ne)|музикант / музикантка
le/la scénariste|сценарист / сценаристка
l'humoriste (m./f.)|гуморист / гумористка
# U1 · Дозвілля
le château|замок
le cinéma|кінотеатр
le cirque|цирк
le monument|пам'ятка, пам'ятник
le musée|музей
le théâtre|театр
aller au cirque|піти в цирк
aller à un concert|піти на концерт
aller à un festival|піти на фестиваль
faire une balade = une promenade|прогулятися
faire une visite (guidée)|піти на екскурсію (з гідом)
visiter une exposition|відвідати виставку
voir une pièce de théâtre|подивитися п'єсу
voir un spectacle|подивитися виставу
l'accrobranche (m.)|мотузковий парк
le canoë (kayak)|каное, каяк
l'escalade|скелелазіння|f
le foot(ball)|футбол
le jardinage|садівництво
le (stand-up) paddle|веслування стоячи на дошці, сапбординг
la randonnée|піший похід
les sports aquatiques / nautiques|водні види спорту
le vélo|велосипед
la via ferrata|гірський маршрут із тросами та драбинами
le bricolage|майстрування, домашній ремонт
les jeux de société|настільні ігри
les jeux vidéo|відеоігри
le judo|дзюдо
la peinture|живопис, малювання
bricoler|майструвати
être amateur / amatrice|бути аматором / аматоркою
professionnel(le)|професійний, професіонал
faire du vélo|їздити на велосипеді
faire de l'escalade|займатися скелелазінням
faire une compétition|брати участь у змаганні
faire une randonnée|піти в похід
jardiner|працювати в саду
jouer au foot = faire du foot|грати у футбол
jouer aux jeux vidéo|грати у відеоігри
peindre = faire un tableau|малювати картину
regarder une série|дивитися серіал
regarder un match|дивитися матч
# U2 · Спогади
l'album photos (m.)|фотоальбом
oublier|забувати
raconter un souvenir|розповісти спогад
replonger dans son enfance|знову поринути в дитинство
se rappeler (quelque chose)|згадувати, пригадувати (щось)
se souvenir (de quelque chose)|пам'ятати, згадувати (про щось)
le bruit|шум
le chant des oiseaux|спів птахів
le goût|смак
goûter|куштувати
l'odeur|запах|f
le parfum|парфуми, аромат
regarder|дивитися
la saveur|смак, присмак
sentir bon ≠ sentir mauvais|гарно пахнути ≠ погано пахнути
tenir la main|тримати за руку
voir|бачити
la vue|зір; краєвид
l'odorat (m.)|нюх
le toucher|дотик
l'ouïe (f.)|слух
les souvenirs d'adolescence|спогади про підлітковий вік
les souvenirs d'école|шкільні спогади
les souvenirs d'enfance|спогади дитинства
les souvenirs de famille|сімейні спогади
les souvenirs de jeunesse|спогади юності
les souvenirs de vacances|спогади про відпустку, канікули
agréable|приємний
bon(ne)|добрий, гарний
difficile|складний
heureux / heureuse|щасливий
inoubliable|незабутній
joyeux / joyeuse|радісний
mauvais(e)|поганий
triste|сумний
# U2 · Пейзажі та погода
à marée basse|під час відпливу
à marée haute|під час припливу
la barrière de corail|кораловий риф
la côte|узбережжя
la dune|дюна
l'île (f.)|острів
la mouette|чайка
la plage|пляж
le port|порт
le sable|пісок
le champ|поле
la ferme|ферма
la prairie|луг, пасовище
le chalet|шале, будиночок у горах
le lac|озеро
le sommet|вершина
la canicule|сильна спека
la chaleur|тепло, спека
la fraîcheur|прохолода
le ciel|небо
le climat|клімат
l'orage|гроза|m
la pluie|дощ
le soleil|сонце
la température|температура
les degrés (m.)|градуси
le temps|погода; час
un temps humide|волога погода
un temps sec|суха погода
un temps gris|похмура погода
le vent|вітер
# U3 · Житло та оренда
l'appartement|квартира|m
le foyer|гуртожиток
la résidence (universitaire)|студентський гуртожиток
l'immeuble (m.)|багатоповерхівка
la maison|будинок
le studio|квартира-студія
le T1 / le F1|однокімнатна квартира
le T2 / le F2|квартира з вітальнею і спальнею
le balcon|балкон
la buanderie|пральня (кімната)
le bureau|кабінет; письмовий стіл; офіс
la chambre|спальня
le couloir|коридор
la cuisine|кухня; кулінарія
la salle à manger|їдальня
la salle d'eau|душова кімната
la salle de bain|ванна кімната
le salon = le séjour|вітальня
la véranda|веранда
l'ascenseur (m.)|ліфт
la cave|підвал, льох
le sous-sol|підвальний поверх
l'étage (m.)|поверх
le garage|гараж
le grenier|горище
le jardin|сад
le local à vélos|приміщення для велосипедів
le rez-de-chaussée|перший поверх (рівень землі)
ancien(ne) ≠ neuf / neuve|старий ≠ новий
calme ≠ bruyant(e)|тихий ≠ шумний
clair(e) ≠ sombre|світлий ≠ темний
confortable|комфортний
disponible|вільний, доступний
équipé(e)|обладнаний
le mètre carré|квадратний метр
meublé(e)|мебльований
rénové(e)|відремонтований
la superficie|площа
l'abonnement à Internet (m.)|підписка на інтернет
l'assurance (f.)|страхування
les charges (f.)|комунальні платежі
le chauffage|опалення
l'eau|вода|f
l'électricité (f.)|електрика
le gaz|газ
le loyer|орендна плата
le ménage|прибирання
la cohabitation|спільне проживання
le/la colocataire|співмешканець / співмешканка
la colocation|спільна оренда
le/la locataire|орендар / орендарка
le/la propriétaire|власник / власниця
vivre seul(e)|жити самому / самій
vivre en couple|жити в парі
vivre en colocation|жити у спільній оренді
# U3 · Меблі та квартал
le canapé = le sofa = le divan|диван
le canapé-lit|розкладний диван
la chaise|стілець
l'étagère|полиця|f
le lit (une place / deux places)|ліжко (односпальне / двоспальне)
le placard|вбудована шафа
les rangements (m.)|місця для зберігання речей
la table|стіл
la table basse|журнальний столик
la table de chevet|приліжкова тумбочка
le tabouret|табурет
le téléviseur = la télé|телевізор
le cadre (photo)|рамка (для фото)
le coussin|декоративна подушка
l'horloge (f.)|настінний годинник
la lampe|лампа
la plante|рослина
le rideau|штора
les appareils électroménagers (m.)|побутова техніка
la couette|ковдра
la douche|душ
l'évier (m.)|кухонна мийка
le four|духовка
le lavabo|умивальник
le lave-linge = la machine à laver|пральна машина
le lave-vaisselle|посудомийна машина
la machine à café|кавоварка
le réfrigérateur = le frigo|холодильник
l'avenue (f.)|проспект
le bâtiment|будівля
les bureaux (m.)|офіси
les espaces verts (m.)|зелені зони
le magasin|магазин
la rue|вулиця
ancien(ne)|старий, старовинний
animé(e)|жвавий
chic|елегантний, шикарний
commerçant(e)|торговий (про вулицю)
historique|історичний
populaire|популярний; простонародний
tranquille|спокійний
vivant(e)|живий, активний
# U4 · Зовнішність
barbu|бородатий
chauve|лисий
dégarni|з рідким волоссям
les cheveux (m.)|волосся
les cheveux longs ≠ courts|довге ≠ коротке волосся
la fossette|ямочка
le menton|підборіддя
le sourire|усмішка
âgé(e)|літній, старший
jeune|молодий
vieux / vieille|старий / стара
corpulent(e)|огрядний
costaud(e)|кремезний
rond(e)|повненький, круглий
être de grande / petite taille|бути високого / низького зросту
faire une taille 44 = faire du 44|носити 44-й розмір
fort(e)|сильний, міцний; повний
mesurer 1,60 m|мати зріст 1,60 м
musclé(e)|м'язистий
sec / sèche|худорлявий, сухий
avoir bonne mine ≠ mauvaise mine|мати гарний ≠ поганий вигляд
avoir un corps (im)parfait|мати (не)ідеальне тіло
les canons de beauté (m.)|стандарти краси
les critères de beauté (m.)|критерії краси
être bien dans sa peau|добре почуватися у своєму тілі
rendre beau / belle|робити красивим / красивою
avoir la tête de l'emploi|мати відповідну до ролі зовнішність
être le sosie de|бути двійником
ressembler à|бути схожим на
le créateur / la créatrice|дизайнер / дизайнерка
défiler|дефілювати
le/la mannequin|модель
porter des vêtements|носити одяг
poser|позувати
# U4 · Риси характеру
chaleureux / chaleureuse|привітний, теплий
curieux / curieuse|допитливий
discret / discrète|стриманий
doux / douce|ніжний, лагідний
extraverti(e)|екстравертний
fidèle|вірний
honnête|чесний
indépendant(e)|незалежний
optimiste|оптимістичний
ordonné(e)|охайний, організований
prudent(e)|обережний
réfléchi(e)|розсудливий
spontané(e)|спонтанний
travailleur / travailleuse|працьовитий
modeste|скромний
autoritaire|владний, деспотичний
bruyant(e)|галасливий
cruel(le)|жорстокий
envieux / envieuse|заздрісний
inquiet / inquiète|тривожний
maniaque|схиблений на порядку
menteur / menteuse|брехливий, брехун
paresseux / paresseuse|лінивий
pessimiste|песимістичний
peureux / peureuse|боязкий
prétentieux / prétentieuse|пихатий
sans gêne|безсоромний, нахабний
stupide|дурний
superficiel(le)|поверхневий
têtu(e)|впертий
avoir des yeux de lynx|мати дуже гострий зір
avoir une mémoire d'éléphant|мати дуже добру пам'ять
être têtu(e) comme une mule|бути впертим як осел
# U5 · Наука і техніка
le chercheur / la chercheuse|дослідник / дослідниця
la découverte|відкриття
l'énergie solaire (f.)|сонячна енергія
l'évolution (f.)|розвиток, еволюція
fabriquer|виготовляти
l'innovation (f.)|інновація
inventer|винаходити
l'inventeur / l'inventrice|винахідник / винахідниця
l'invention (f.)|винахід
la nouveauté|новинка
la technologie|технологія
l'appareil (m.)|прилад
le moteur|двигун
la navette (spatiale)|космічний човник, шатл
le robot|робот
être en panne|бути несправним
tomber en panne|зламатися
fonctionner = marcher|працювати (про техніку)
automatique|автоматичний
autonome|автономний
électrique|електричний
futuriste|футуристичний
indispensable|необхідний
pratique|зручний, практичний
robotisé(e)|роботизований
utile ≠ inutile|корисний ≠ некорисний
le GPS|GPS-навігатор
l'hologramme (m.)|голограма
l'imprimante 3D (f.)|3D-принтер
l'intelligence artificielle|штучний інтелект|f
le logiciel|програмне забезпечення, програма
la reconnaissance faciale|розпізнавання обличчя
la tablette|планшет
la soucoupe volante|літаюча тарілка
la téléportation|телепортація
# U5 · Комунікації
l'appel (m.)|дзвінок
la batterie|акумулятор, батарея
le selfie|селфі
le smartphone|смартфон
le SMS = le texto|СМС
le téléphone fixe|стаціонарний телефон
le téléphone portable|мобільний телефон
contacter quelqu'un|зв'язатися з кимось
décrocher ≠ raccrocher|зняти слухавку ≠ покласти слухавку
éteindre ≠ allumer|вимкнути ≠ увімкнути
être joignable|бути на зв'язку, доступним
répondre au téléphone|відповідати на дзвінок
téléphoner à quelqu'un = appeler quelqu'un|телефонувати комусь
le clavier|клавіатура
la clé USB|флешка
l'écran|екран|m
l'imprimante (f.)|принтер
imprimer|друкувати
le PC = l'ordinateur|комп'ютер
la souris|миша
l'application (f.) = l'appli|застосунок
se connecter|підключитися, увійти
se désabonner|відписатися
en ligne|онлайн
envoyer un courriel|надіслати електронного листа
faire une visio(conférence)|проводити відеозв'язок
le mail = le courriel|електронний лист
le réseau social|соціальна мережа
le site Internet|вебсайт
télécharger un document|завантажити документ
# U6 · Ресторан
le bistrot = la brasserie|бістро, брасері
le fast-food|фастфуд
le restaurant étoilé|ресторан із зіркою Мішлен
le restaurant gastronomique|ресторан високої кухні
le restaurant végan|веганський ресторан
le restaurant végétarien|вегетаріанський ресторан
le traiteur|кейтеринг, кулінарія (готові страви)
à emporter ≠ sur place|на винос ≠ на місці
l'ambiance (f.)|атмосфера
commander des plats|замовляти страви
fait maison|домашнього приготування
la nappe|скатертина
le pourboire|чайові
les produits frais (m.)|свіжі продукти
les produits de qualité (m.)|якісні продукти
le serveur / la serveuse|офіціант / офіціантка
le service|обслуговування
le tablier|фартух
le bœuf bourguignon|яловичина по-бургундськи
le bouillon|бульйон
la choucroute|квашена капуста (страва)
le clafoutis|клафуті (фруктовий десерт)
le confit|конфі
le couscous|кускус
les crêpes (f.)|млинці
le flan|флан
le fondant au chocolat|шоколадний фондан
le gratin|гратен
le pâté|паштет
les poireaux-vinaigrette (m.)|порей із соусом вінегрет
le pot-au-feu|пот-о-фе (відварене м'ясо з овочами)
la purée|пюре
la ratatouille|рататуй
les saucisses (f.)|ковбаски, сосиски
le tartare (de bœuf)|тартар (з яловичини)
la tartiflette|тартифлет
à point|середнього просмаження
bien cuit(e)|добре просмажений
saignant(e)|з кров'ю
acide|кислий
amer / amère|гіркий
épicé(e) = pimenté(e)|гострий, пряний
fade|прісний
goûteux / goûteuse|смачний, насичений
gras / grasse|жирний
salé(e)|солоний
sucré(e)|солодкий
déguster|дегустувати, смакувати
grignoter|перекушувати
se régaler|ласувати, насолоджуватися їжею
allergique (à)|алергік, той, що має алергію (на)
gourmand(e)|ласун / ласунка
gourmet|гурман
végan(e)|веган / веганка
végétarien(ne)|вегетаріанець / вегетаріанка
à toute heure|у будь-який час
# U6 · Продукти
l'aubergine (f.)|баклажан
l'avocat|авокадо|m
la betterave|буряк
la carotte|морква
le céleri|селера
la courge|гарбуз
l'endive (f.)|цикорій (салатний)
le navet|ріпа
l'oignon (m.)|цибуля
le poireau|порей
le radis|редис
le chou|капуста
la farine|борошно
les lentilles (f.)|сочевиця
les pois chiches (m.)|нут
le riz|рис
la semoule|манна крупа
l'amande (f.)|мигдаль
la banane|банан
la framboise|малина
la groseille|порічка, смородина
le kiwi|ківі
la mûre|ожина
la myrtille|чорниця
la poire|груша
la prune|слива
les raisins secs (m.)|родзинки
la noix|волоський горіх
le bœuf|яловичина
le mouton|баранина; вівця, баран
le poulet|курятина
le colin|хек
les crevettes (f.)|креветки
le saumon|лосось
la cannelle|кориця
la coriandre|коріандр
le cumin|кмин
le curcuma|куркума
le gingembre|імбир
la menthe|м'ята
la muscade|мускатний горіх
le safran|шафран
une barquette de framboises|лоток малини
une botte d'oignons|пучок цибулі
une boule de glace|кулька морозива
un bouquet de menthe|букетик м'яти
une feuille de menthe|листок м'яти
une pincée de sel|дрібка солі
une tablette de chocolat|плитка шоколаду
ajouter|додати
couper (en morceaux)|різати (на шматки)
faire cuire|варити, готувати
laver|мити
mélanger|змішувати
mettre au four = enfourner|поставити в духовку
préchauffer le four|розігріти духовку
préparer|готувати
laisser refroidir|дати охолонути
servir|подавати
sortir du four|вийняти з духовки
verser|налити, всипати
# U7 · Тіло і здоров'я
le bras|рука (від плеча)
le cerveau|мозок
la cheville|щиколотка
la colonne vertébrale|хребет
le cou|шия
la cuisse|стегно
le dos|спина
l'épaule (f.)|плече
le genou|коліно
la jambe|нога
le pied|стопа
la tête|голова
le ventre|живіт
avoir mal|відчувати біль
la courbature|м'язовий біль, ломота
la douleur|біль
souffrir|страждати
soulager|полегшувати
la tension|напруга
adopter de bonnes habitudes|набути корисних звичок
apaisé(e)|заспокоєний
être en pleine forme|бути в чудовій формі
masser|масажувати
récupérer = se remettre|відновитися, одужати
relâcher ses muscles|розслабити м'язи
relaxé(e)|розслаблений
reposé(e)|відпочилий
se sentir léger / légère|почуватися легко
la sérénité|внутрішній спокій
le bâillement|позіхання
la fatigue|втома
manquer de sommeil|недосипати
le repos|відпочинок
la respiration|дихання
le rêve|сон, мрія
le réveil|пробудження; будильник
le rythme cardiaque|серцевий ритм
s'endormir|засинати
se réveiller|прокидатися
la sieste|денний сон
le sommeil|сон (стан)
allongé(e)|лежачи
assis(e)|сидячи
debout|стоячи
s'étirer|потягуватися, розтягуватися
se lever|вставати
# U7 · Медицина
l'allergie (f.)|алергія
l'anxiété|тривожність|f
l'asthme (m.)|астма
la fièvre|гарячка, температура
l'indigestion (f.)|розлад травлення
l'infection (f.)|інфекція
l'insomnie (f.)|безсоння
le mal de gorge|біль у горлі
la migraine|мігрень
le nez bouché|закладений ніс
le rhume|застуда
le stress|стрес
la toux|кашель
l'antibiotique (m.)|антибіотик
l'antiseptique (m.)|антисептик
calmer une douleur|заспокоїти біль
consulter un médecin|звернутися до лікаря
les gouttes (f.)|краплі
le remède|ліки, засіб
le sirop|сироп
le traitement|лікування
se soigner|лікуватися
donner du tonus|додавати енергії
être patraque|почуватися зле, розбитим
faire le plus grand bien|дуже допомагати, йти на користь
l'accident (m.)|нещасний випадок, аварія
l'ambulance (f.)|машина швидкої допомоги
l'ambulancier / l'ambulancière|працівник / працівниця швидкої
le/la blessé(e)|поранений / поранена
le numéro d'urgence|номер екстреної допомоги
le policier / la policière|поліцейський / поліцейська
le pompier / la pompière|пожежник / пожежниця
le SAMU|служба екстреної медичної допомоги
la victime|постраждалий, жертва
les urgences (f.)|невідкладна допомога
la santé mentale|психічне здоров'я
# U8 · Преса та ТБ
la diffusion en direct|пряма трансляція
le documentaire|документальний фільм
l'enquête (f.) = le reportage|розслідування, репортаж
le journalisme numérique|цифрова журналістика
le/la journaliste|журналіст / журналістка
les médias (m.)|медіа, засоби масової інформації
la plateforme|платформа
le point de vue|точка зору
publier un article|опублікувати статтю
la revue de presse|огляд преси
l'abonnement (m.)|підписка
être au courant (de)|бути в курсі (чогось)
regarder les informations|дивитися новини
s'abonner (à un média)|підписатися (на медіа)
suivre l'actualité|стежити за новинами
l'article|стаття|m
le dessinateur / la dessinatrice|художник / художниця, карикатурист
le journal|газета
le magazine = la revue|журнал
le numéro|номер, випуск
la presse en ligne ≠ la presse papier|онлайн-преса ≠ паперова преса
le titre|заголовок
la chaîne|канал
le direct|прямий ефір
l'émission (f.)|передача
le journal télévisé = le JT|телевізійні новини
la télévision|телебачення
l'actualité internationale (f.)|міжнародні новини
la culture|культура
l'écologie (f.)|екологія
l'économie (f.)|економіка
la météo|прогноз погоди
la politique|політика
la société|суспільство
le sport|спорт
# U8 · Аудіо та соцмережі
l'auditeur / l'auditrice|слухач / слухачка
les contenus sonores (m.)|аудіоконтент
l'écoute (f.)|прослуховування
écouter des podcasts|слухати подкасти
l'émission de radio (f.)|радіопередача
l'épisode (m.)|епізод
le programme de radio|радіопрограма
raconter|розповідати
la voix|голос
commenter|коментувати
être connecté(e)|бути онлайн, підключеним
être en contact (avec)|бути на зв'язку (з)
être sur un réseau social|бути в соцмережі
les fausses nouvelles (f.) = les infox|фейкові новини
l'internaute (m./f.)|користувач інтернету
ouvrir un compte ≠ fermer son compte|створити акаунт ≠ закрити акаунт
s'inscrire sur un réseau social|зареєструватися в соцмережі
quitter un réseau social|піти із соцмережі
poster des photos|публікувати фото
regarder une vidéo|дивитися відео
suivre quelqu'un sur un réseau|підписатися на когось у мережі
diffuser une information|поширювати інформацію
un moyen de communication|засіб комунікації
sensibiliser un public|підвищувати обізнаність аудиторії
transmettre des connaissances|передавати знання
# U9 · Споживання
acheter|купувати
l'argent (m.)|гроші
dépenser|витрачати
donner|давати, віддавати
économiser|заощаджувати
emprunter|позичати (в когось)
jeter|викидати
louer|орендувати; здавати в оренду
négocier|торгуватися, домовлятися
partager|ділитися
payer|платити
vendre|продавати
cher / chère|дорогий
la couleur|колір
gratuit(e)|безкоштовний
la marque|бренд, марка
neuf ≠ d'occasion|новий ≠ вживаний
le prix|ціна
en promotion|зі знижкою, за акцією
la taille|розмір
l'acheteur / l'acheteuse|покупець / покупчиня
le client / la cliente|клієнт / клієнтка
le consommateur / la consommatrice|споживач / споживачка
le particulier|приватна особа
l'utilisateur / l'utilisatrice|користувач / користувачка
le vendeur / la vendeuse|продавець / продавчиня
l'alimentation (f.)|продукти харчування
l'électroménager (m.)|побутова техніка
le matériel de sport|спортивне спорядження
le meuble|предмет меблів
le multimédia|мультимедіа, електроніка
le produit de beauté|косметичний засіб
le vêtement|одяг, предмет одягу
# U9 · Ручна робота
l'atelier (m.)|майстерня
la couture|шиття
créer|створювати
la cuisine|кулінарія
la décoration|декор, оздоблення
la mécanique|механіка, ремонт авто
monter un meuble|зібрати меблі
le tricot|в'язання
le tutoriel|відеоінструкція, туторіал
en bois|з дерева
en carton|з картону
en coton|з бавовни
en cuir|зі шкіри
en fer|із заліза
en jean|з джинсової тканини
en laine|з вовни
en papier|з паперу
en plastique|з пластику
en tissu|з тканини
en verre|зі скла
abîmé(e)|пошкоджений, зіпсований
cassé(e)|зламаний, розбитий
changer une pièce|замінити деталь
la panne|поломка
la pièce|деталь
poncer|шліфувати
réparer|ремонтувати
le technicien / la technicienne|технік / техніця
l'échelle (f.)|драбина
l'outil (m.)|інструмент
la ponceuse|шліфувальна машина
la scie|пилка
la tondeuse|газонокосарка
# U10 · Подорож
l'auberge de jeunesse (f.)|хостел
le camping|кемпінг
chez l'habitant|у місцевих жителів
l'hôtel|готель|m
passer la nuit|переночувати
le circuit|тур, маршрут
la croisière|круїз
le départ ≠ l'arrivée (f.)|відправлення ≠ прибуття
la destination|пункт призначення
la direction|напрямок
faire le tour du monde|здійснити навколосвітню подорож
l'itinéraire|маршрут|m
le/la touriste|турист / туристка
l'aéroport|аеропорт|m
atterrir ≠ décoller|приземлятися ≠ злітати
les bagages|багаж|m
le billet|квиток
la compagnie aérienne|авіакомпанія
le vol (direct)|(прямий) рейс
la chambre double|двомісний номер
la chambre simple|одномісний номер
compris = inclus|включено
la demi-pension|напівпансіон
la pension complète|повний пансіон
le petit déjeuner|сніданок
le repas|прийом їжі
# U10 · Туризм
l'audioguide (m.)|аудіогід
la brochure touristique|туристична брошура
le bus touristique|туристичний автобус
l'excursion|екскурсія, поїздка|f
le/la guide|гід
l'histoire (f.)|історія
les informations pratiques (f.)|практична інформація
l'office de tourisme (m.)|туристичний офіс
la visite guidée|екскурсія з гідом
la cascade|водоспад
la falaise|скеля, круча
la fontaine|фонтан
la grotte|печера
le pont|міст
les ruines (f.)|руїни
le volcan|вулкан
le tourisme de proximité = le tourisme local|туризм поблизу дому
le tourisme lent = le slow tourisme|повільний туризм
le tourisme durable|екологічно відповідальний туризм
# U11 · Навчання
l'école maternelle (f.)|дитячий садок
l'école primaire (f.)|початкова школа
le collège|середня школа (11–15 років)
le lycée|старша школа (15–18 років)
l'université (f.)|університет
apprendre|вчити, навчатися
le cours|урок, заняття
enseigner|викладати
la matière|навчальний предмет
la salle de classe|класна кімната
l'élève (m./f.)|учень / учениця
l'étudiant(e)|студент / студентка
le/la professeur(e)|викладач / викладачка
l'enseignant(e)|вчитель / вчителька
l'année de césure (f.)|рік перерви у навчанні
avoir bac +4|мати чотири роки вищої освіти
commencer ses études|почати навчання
arrêter ses études|кинути навчання
être en première année|бути на першому курсі
être étudiant(e) en informatique|вивчати інформатику у виші
la fac de droit|юридичний факультет
faire des études littéraires|вивчати літературу
la formation en alternance|навчання, поєднане з роботою
avoir une bonne note|отримати добру оцінку
avoir une mauvaise note|отримати погану оцінку
la mention|відзнака (за оцінками)
noter = mettre une note|оцінити, поставити оцінку
passer un examen|складати іспит
rater un examen|провалити іспит
redoubler une classe|залишитися на другий рік
réussir un examen|скласти іспит
le baccalauréat = le bac|бакалавреат (випускний іспит)
la licence|диплом бакалавра (3 роки)
le master|магістратура
# U11 · Світ праці
la beauté|краса, б'юті-сфера
le bien-être|гарне самопочуття, велнес
la communication|комунікація
la formation|навчання, підготовка
l'informatique (f.)|інформатика, ІТ
le management|менеджмент
le marketing|маркетинг
le nettoyage|прибирання (сфера)
le numérique|цифрова сфера
la restauration|ресторанна справа
l'agent(e) d'entretien|прибиральник / прибиральниця
le/la chef(fe) d'entreprise = l'entrepreneur(e)|підприємець / підприємиця
le coiffeur / la coiffeuse|перукар / перукарка
l'esthéticien(ne)|косметолог
le formateur / la formatrice|викладач на курсах, тренер
l'ingénieur(e)|інженер / інженерка
le/la manucure|майстер манікюру
le masseur / la masseuse|масажист / масажистка
le/la secrétaire|секретар / секретарка
le tatoueur / la tatoueuse|тату-майстер / тату-майстриня
l'ambiance de travail (f.)|робоча атмосфера
le coworking|коворкінг
l'emploi (m.) = le job|робота
le poste|посада
l'employé(e) = le/la salarié(e)|працівник / працівниця
l'entreprise (f.) = la société|підприємство, компанія
les horaires (m.)|графік роботи
le local|приміщення
le matériel|обладнання
le tarif|тариф, розцінка
le travail à distance ≠ en présentiel|дистанційна робота ≠ робота на місці
le travail en équipe|командна робота
le travailleur indépendant / la travailleuse indépendante|самозайнятий / самозайнята
les centres d'intérêt (m.)|захоплення, інтереси
l'annonce (f.) = l'offre d'emploi (f.)|оголошення про роботу, вакансія
le/la candidat(e)|кандидат / кандидатка
trouver du travail|знайти роботу
la compétence|навичка, компетенція
le CV = le curriculum vitae|резюме
l'entretien d'embauche (m.)|співбесіда
l'expérience (f.)|досвід
le parcours|професійний шлях
la recherche d'emploi|пошук роботи
le recrutement|набір персоналу
# U12 · Географія та довкілля
l'archipel (m.)|архіпелаг
le désert|пустеля
la forêt (tropicale)|(тропічний) ліс
le lagon|лагуна
le milieu naturel|природне середовище
la nature|природа
l'océan (m.)|океан
le parc naturel|природний парк
la planète|планета
la rivière|річка
le site naturel|природна пам'ятка
la biodiversité|біорізноманіття
écologique|екологічний
l'espèce protégée (f.)|вид під охороною
se mobiliser|об'єднуватися заради дії
préserver la biodiversité|зберігати біорізноманіття
protéger l'environnement|захищати довкілля
recycler|переробляти
sauver la planète|рятувати планету
trier|сортувати
valoriser|підвищувати цінність, популяризувати
le changement climatique|зміна клімату
le déchet|відходи, сміття
la destruction|знищення
disparaître|зникати
être en danger|бути під загрозою
le gaspillage|марнотратство
les pesticides (m.)|пестициди
le plastique|пластик
polluant(e)|той, що забруднює
la poubelle|смітник
le recyclage|переробка
la surexploitation des ressources|надмірне використання ресурсів
# U12 · Тварини
le chat|кіт
le cheval, les chevaux|кінь, коні
la chèvre|коза
le chien|собака
le lapin|кролик
le mouton|вівця, баран
le poisson|риба
la vache|корова
l'abeille (f.)|бджола
l'araignée (f.)|павук
le caméléon|хамелеон
l'escargot (m.)|равлик
la libellule|бабка (комаха)
le serpent|змія
la tortue|черепаха
le dauphin|дельфін
l'hippopotame (m.)|бегемот
la panthère|пантера
le rat|щур
le singe|мавпа
le tigre|тигр
l'aigle (m.)|орел
le canard|качка
le canari|канарка
la chouette|сова
le coq|півень
la poule|курка
se coucher avec les poules|лягати спати дуже рано
poser un lapin|не прийти на зустріч
avancer comme une tortue|рухатися дуже повільно
`);

/* були на сайті до нового дизайну */
VOCAB.A1.push(...wordList(`
# Числа
treize|13
quatorze|14
quinze|15
seize|16
# Їжа
la bière|пиво
# Транспорт
l'arrêt de bus (m.)|автобусна зупинка
la station de métro|станція метро
le permis de conduire|водійські права
# Дім
le sol|підлога
le toit|дах
la clé|ключ
# Школа
le livre|книга
le cahier|зошит
le stylo|ручка
le crayon|олівець
la gomme|гумка
la classe|клас
le devoir|домашнє завдання
la règle|лінійка
la récréation|перерва
# Тіло
le doigt|палець
# Дієслова
être|бути
avoir|мати
faire|робити
aller|йти, їхати
venir|приходити
boire|пити
dormir|спати
lire|читати
écrire|писати
comprendre|розуміти
préférer|надавати перевагу
vouloir|хотіти
pouvoir|могти
savoir|знати, уміти
# Прикметники
rapide|швидкий
lent(e)|повільний
# Повсякдення
la journée|день (уся тривалість)
le matin|ранок
l'après-midi (m.)|час після обіду
le soir|вечір
la nuit|ніч
parfois|іноді
tout droit|прямо
`));
VOCAB.A2.push(...wordList(`
# Дозвілля
faire une visite guidée|піти на екскурсію з гідом
le football|футбол
# Життя
vivre|жити
# Здоров'я
se sentir bien|почуватися добре
# Природа
protéger|захищати
`));

const addPhrases = (theme, text) => (PHRASES[theme] ||= []).push(...wordList(text).map(({fr, ua}) => ({fr, ua})));
addPhrases('У магазині', `
C'est combien ?|Скільки це коштує? (одна річ)
Ça fait combien ?|Скільки з мене? (усього)
Quel est le prix de ce fromage ?|Яка ціна цього сиру?
Est-ce que vous pouvez me dire le prix du melon ?|Можете сказати, скільки коштує диня?
Le jambon est à combien ?|Почому шинка?
Les tomates sont à combien ?|Почому помідори?
Je vous dois combien ?|Скільки я вам винен?
C'est un peu cher.|Це трохи дорого.
C'est bon marché.|Це недорого.
Vous désirez ?|Що бажаєте?
Donnez-moi un kilo de pommes, s'il vous plaît.|Дайте мені, будь ласка, кілограм яблук.
Et avec ceci ?|Щось іще?
C'est tout, merci !|Це все, дякую!
Je voudrais un morceau de fromage.|Я хотів би шматок сиру.
Ça va, comme ça ?|Стільки вистачить?
Un peu plus, s'il vous plaît.|Трохи більше, будь ласка.
`);
addPhrases('Погода', `
Il y a du soleil.|Сонячно.
Il fait moins dix.|Мінус десять.
Il fait plus dix.|Плюс десять.
Il y a de l'orage.|Гроза.
Il drache. (Belgique)|Ллє як із відра. (Бельгія)
`);
addPhrases('Про себе', `
Elle pèse soixante kilos.|Вона важить шістдесят кілограмів.
Elle mesure un mètre soixante.|Її зріст — метр шістдесят.
`);
