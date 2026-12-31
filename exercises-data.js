/* ============================================================
   Вправи до сторінок «Vocabulaire» Édito A2, B1 і B2: ті самі теми й типи завдань,
   але речення та визначення власні.
   # рівень|юніт|назва|теми карток (для A2 — назва теми, для B1 і B2 — теми через ;)
   g|речення з [відповіддю]|переклад       (усі пропуски теми мають спільний банк слів)
   останнє поле, якщо є: картка для «Моїх помилок» («-» — без картки); інакше її знаходить answerCard()
   d|визначення французькою|відповідь
   x|слово, слово, *зайве, слово|пояснення
============================================================ */
const EXERCISES = `
# A2|1|Життєвий шлях|U1 · Життєвий шлях
g|Entre eux, ça a été le [coup de foudre] : une semaine après, ils vivaient ensemble !|Між ними було кохання з першого погляду: за тиждень вони вже жили разом!
g|Après quinze ans de vie commune, Paul et Inès ont décidé de se [séparer].|Після п'ятнадцяти років спільного життя Поль та Інес вирішили розлучитися.
g|Mon frère est [célibataire] : il vit seul avec son chat.|Мій брат неодружений: він живе сам із котом.
g|Cet été, je fais un [stage] de deux mois dans un journal.|Цього літа я проходжу двомісячне стажування в газеті.
g|Elle a obtenu son [diplôme] d'infirmière en juin.|У червні вона отримала диплом медсестри.
d|Il ou elle écrit l'histoire et les dialogues d'un film.|le/la scénariste
d|Son métier, c'est de faire rire le public.|l'humoriste
d|Il crée de la musique.|le compositeur
x|naître, grandir, se marier, *décrocher|Décrocher — «зняти слухавку», решта — події життя.
# A2|1|Дозвілля|U1 · Дозвілля
g|Ce week-end, on fait une [randonnée] de vingt kilomètres en montagne.|Цими вихідними ми йдемо в двадцятикілометровий похід горами.
g|Samedi, nous allons voir une [pièce] de théâtre.|У суботу ми йдемо на театральну виставу.
g|Mon oncle répare tout lui-même : il adore le [bricolage].|Дядько все ремонтує сам: він обожнює майструвати.
g|J'ai visité une belle [exposition] de photos au musée.|Я відвідав у музеї гарну фотовиставку.
g|Quand il pleut, on sort les [jeux] de société.|Коли йде дощ, ми дістаємо настільні ігри.
d|On y voit des clowns et des acrobates.|le cirque
d|S'occuper des fleurs et des légumes dans son jardin.|le jardinage
d|On monte sur un rocher ou sur un mur avec une corde.|l'escalade
x|le judo, la randonnée, *le château, le vélo|Le château — пам'ятка, решта — види активності.
# A2|2|Спогади|U2 · Спогади
g|Je garde un très bon [souvenir] de mes vacances chez mes grands-parents.|У мене чудовий спогад про канікули в бабусі й дідуся.
g|L'[odeur] du pain chaud me rappelle mon enfance.|Запах гарячого хліба нагадує мені дитинство.
g|Ce voyage était [inoubliable] : j'y pense encore dix ans après.|Ця подорож була незабутньою: я згадую її й через десять років.
g|Touche ce pull : il est très [doux] !|Торкнися цього светра: він дуже м'який!|-
g|J'ai [oublié] le nom de mon premier professeur.|Я забув ім'я свого першого вчителя.|oublier
d|Le sens qui permet d'entendre.|l'ouïe
d|Le sens qui permet de reconnaître les parfums.|l'odorat
d|Le sens qu'on utilise avec la main et la peau.|le toucher
x|la vue, le goût, l'ouïe, *la joie|La joie — почуття, решта — органи чуття.
# A2|2|Пейзажі та погода|U2 · Пейзажі та погода
g|À [marée] basse, on peut marcher jusqu'à l'île.|Під час відпливу до острова можна дійти пішки.
g|Les enfants font un château de [sable] sur la plage.|Діти будують на пляжі замок із піску.
g|Quarante degrés pendant une semaine : c'est la [canicule] !|Сорок градусів цілий тиждень: оце спека!
g|Nous avons loué un petit [chalet] en bois à la montagne.|Ми винайняли в горах маленьке дерев'яне шале.
g|Les vaches mangent l'herbe dans la [prairie].|Корови їдять траву на лузі.
d|Une terre avec de l'eau tout autour.|l'île
d|Les bateaux y arrivent et en partent.|le port
d|La partie la plus haute d'une montagne.|le sommet
x|la dune, la côte, la plage, *la ferme|La ferme — у селі, решта — біля моря.
# A2|3|Житло та оренда|U3 · Житло та оренда
g|Je paie un [loyer] de six cents euros par mois.|Я плачу шістсот євро оренди на місяць.
g|Nous habitons à quatre en [colocation], chacun a sa chambre.|Ми вчотирьох винаймаємо житло разом, у кожного своя кімната.
g|L'immeuble n'a pas d'[ascenseur] : je monte cinq étages à pied.|У будинку немає ліфта: я піднімаюся пішки на п'ять поверхів.
g|Le studio est [meublé] : il y a un lit, une table et des chaises.|Студія мебльована: є ліжко, стіл і стільці.
g|En hiver, le [chauffage] coûte cher.|Узимку опалення коштує дорого.
d|La personne à qui appartient l'appartement.|le/la propriétaire
d|On y garde le vin ou de vieilles choses, sous l'immeuble.|la cave
d|La pièce juste sous le toit.|le grenier
x|le gaz, l'eau, l'électricité, *le couloir|Le couloir — коридор, решта — комунальні послуги.
# A2|3|Меблі та квартал|U3 · Меблі та квартал
g|Tire le [rideau], il y a trop de soleil !|Засунь штору, тут забагато сонця!
g|Mets tes vêtements dans le [placard], s'il te plaît.|Поклади, будь ласка, свій одяг у шафу.
g|J'habite un quartier [animé] : il y a des bars et du monde partout.|Я живу в жвавому районі: всюди бари й люди.
g|La nuit, il fait froid : prends une [couette] chaude.|Уночі холодно: візьми теплу ковдру.
g|Tes amis peuvent dormir sur le [canapé-lit] du salon.|Твої друзі можуть спати на розкладному дивані у вітальні.
d|On y lave les assiettes à la main, dans la cuisine.|l'évier
d|Elle indique l'heure sur le mur.|l'horloge
d|On y pose ses livres.|l'étagère
x|le four, le réfrigérateur, le lave-vaisselle, *le coussin|Le coussin — подушка, решта — кухонна техніка.
# A2|4|Зовнішність|U4 · Зовнішність
g|Mon grand-père n'a plus de cheveux : il est [chauve].|У мого дідуся більше немає волосся: він лисий.
g|Elle [ressemble] beaucoup à sa mère : mêmes yeux, même sourire.|Вона дуже схожа на маму: ті самі очі, та сама усмішка.|ressembler à
g|Tu as mauvaise [mine] ce matin. Tu as bien dormi ?|Ти сьогодні зранку маєш поганий вигляд. Ти добре спав?
g|Il va à la salle de sport : il est très [musclé].|Він ходить у спортзал: він дуже м'язистий.
g|Les mannequins vont [défiler] pour un grand créateur.|Моделі виходитимуть на подіум для відомого дизайнера.
d|La partie du visage sous la bouche.|le menton
d|Une personne qui ressemble beaucoup à une star.|le sosie
d|Un petit creux dans la joue quand on sourit.|la fossette
x|jeune, vieux, âgé, *barbu|Barbu — «бородатий», решта — про вік.
# A2|4|Риси характеру|U4 · Риси характеру
g|Elle ne change jamais d'avis : elle est [têtue] comme une mule !|Вона ніколи не змінює думки: вперта, як осел!
g|Il ne dit jamais la vérité, c'est un [menteur].|Він ніколи не каже правди, він брехун.
g|Ma fille pose mille questions : elle est très [curieuse].|Моя донька ставить тисячу запитань: вона дуже допитлива.
g|Avec toi, tout va toujours bien se passer : tu es vraiment [optimiste] !|У тебе завжди все буде добре: ти справжній оптиміст!
g|Il range son bureau trois fois par jour, il est un peu [maniaque].|Він прибирає на столі тричі на день, він трохи педант.
d|Qui n'aime pas travailler ni faire d'efforts.|paresseux
d|Qui a peur de tout.|peureux
d|Qui dit la vérité et ne vole pas.|honnête
x|fidèle, doux, chaleureux, *cruel|Cruel — «жорстокий», решта — приємні риси.
# A2|5|Наука і техніка|U5 · Наука і техніка
g|Ma voiture est tombée en [panne] sur l'autoroute.|Моя машина зламалася на автомагістралі.
g|Gutenberg est l'[inventeur] de l'imprimerie en Europe.|Гутенберг — винахідник книгодрукування в Європі.
g|Grâce à l'énergie [solaire], cette maison produit son électricité.|Завдяки сонячній енергії цей будинок сам виробляє електрику.
g|Un parapluie, c'est très [utile] en Bretagne !|У Бретані парасолька дуже корисна!
g|La [navette] spatiale a quitté la Terre ce matin.|Сьогодні вранці космічний човник залишив Землю.
d|Il travaille dans un laboratoire et fait des expériences.|le chercheur
d|Il nous guide en voiture et indique la route.|le GPS
d|Voyager d'un lieu à un autre en une seconde, comme dans les films.|la téléportation
x|automatique, électrique, robotisé, *paresseux|Paresseux — «лінивий», решта — про техніку.
# A2|5|Комунікації|U5 · Комунікації
g|Je n'ai plus de [batterie] : je peux charger mon portable ?|У мене сіла батарея: можна зарядити телефон?
g|Le téléphone sonne ! Tu peux [décrocher] ?|Телефон дзвонить! Можеш узяти слухавку?
g|N'oubliez pas d'[éteindre] vos portables pendant le film.|Не забудьте вимкнути телефони під час фільму.
g|Envoie-moi un [texto] quand tu arrives.|Надішли мені смс, коли приїдеш.
g|Je veux [télécharger] ce document, mais Internet est trop lent.|Я хочу завантажити цей документ, але інтернет надто повільний.
d|On tape les lettres dessus.|le clavier
d|Elle met sur papier ce qu'il y a sur l'écran.|l'imprimante
d|Une photo qu'on prend de soi-même.|le selfie
x|le clavier, la souris, l'écran, *le téléphone fixe|Le téléphone fixe — стаціонарний телефон, решта — частини комп'ютера.
# A2|6|Ресторан|U6 · Ресторан
g|Le service était parfait, on a laissé un bon [pourboire].|Обслуговування було бездоганне, ми залишили гарні чайові.
g|— Et la cuisson de votre steak ? — [Saignant], s'il vous plaît.|— Як просмажити ваш стейк? — З кров'ю, будь ласка.
g|C'est sur place ou à [emporter] ?|Тут чи з собою?
g|Cette soupe n'a aucun goût, elle est [fade].|Цей суп зовсім без смаку, він прісний.
g|Je ne mange pas de crevettes, je suis [allergique].|Я не їм креветок, у мене алергія.
d|Il ou elle apporte les plats à table.|le serveur
d|On la met sur la table avant les assiettes.|la nappe
d|Il prépare des plats qu'on achète pour manger chez soi.|le traiteur
x|le gratin, la ratatouille, le pot-au-feu, *le clafoutis|Le clafoutis — десерт, решта — основні страви.
# A2|6|Продукти|U6 · Продукти
g|Ajoutez une [pincée] de sel dans l'eau.|Додайте у воду дрібку солі.
g|Laissez [refroidir] le gâteau avant de le couper.|Дайте тортові охолонути, перш ніж різати.
g|Pour le dessert, je voudrais deux [boules] de glace.|На десерт я хотів би дві кульки морозива.
g|Prends une [botte] de radis au marché.|Візьми на ринку пучок редиски.
g|Il faut [préchauffer] le four à 180 degrés.|Треба розігріти духовку до 180 градусів.
d|Un légume qui fait pleurer quand on le coupe.|l'oignon
d|Un poisson rose qu'on mange souvent fumé.|le saumon
d|Un légume rouge foncé qu'on met dans le bortsch.|la betterave
x|la cannelle, le cumin, le safran, *la myrtille|La myrtille — чорниця, решта — прянощі.
# A2|7|Тіло і здоров'я|U7 · Тіло і здоров'я
g|J'ai beaucoup marché hier, j'ai des [courbatures] aux jambes.|Я вчора багато ходив, у мене крепатура в ногах.
g|Après le déjeuner, mon grand-père fait la [sieste].|Після обіду мій дідусь спить.
g|Ferme les yeux et écoute ta [respiration].|Заплющ очі й прислухайся до свого дихання.
g|Il est tard, l'enfant n'arrive pas à s'[endormir].|Пізно, а дитина ніяк не засне.
g|Restez [assis], je vous apporte un café.|Сидіть, я принесу вам каву.
d|Il est dans la tête et il nous sert à penser.|le cerveau
d|Elle relie le bras au corps.|l'épaule
d|On le fait la nuit, parfois on s'en souvient le matin.|le rêve
x|la cheville, le genou, la cuisse, *le cou|Le cou — шия, решта — частини ноги.
# A2|7|Медицина|U7 · Медицина
g|Prenez ce [sirop] contre la toux, une cuillère matin et soir.|Приймайте цей сироп від кашлю, по ложці вранці та ввечері.
g|Elle ne dort plus depuis un mois : elle a des [insomnies].|Вона вже місяць не спить: у неї безсоння.
g|J'ai le nez [bouché], je ne sens plus rien.|У мене закладений ніс, я нічого не відчуваю.
g|Il y a un blessé ! Appelez une [ambulance] !|Є поранений! Викличте швидку!
g|Ça ne va pas mieux ? Il faut [consulter] un médecin.|Не легше? Треба звернутися до лікаря.
d|Un très fort mal de tête.|la migraine
d|Ils arrivent avec un camion rouge quand il y a le feu.|les pompiers
d|Le médicament que le médecin donne contre une infection.|l'antibiotique
x|la toux, le rhume, la fièvre, *le sirop|Le sirop — ліки, решта — симптоми й хвороби.
# A2|8|Преса та ТБ|U8 · Преса та ТБ
g|Je suis [abonné] à ce magazine : je le reçois chaque semaine.|Я передплачую цей журнал: отримую його щотижня.|s'abonner (à un média)
g|Regarde la [météo] : est-ce qu'il va pleuvoir demain ?|Подивись прогноз погоди: завтра буде дощ?
g|Tu es au [courant] ? Le directeur a démissionné !|Ти в курсі? Директор звільнився!
g|Sur quelle [chaîne] passe le match ?|На якому каналі йде матч?
g|Le concert est diffusé en [direct], ça se passe en ce moment.|Концерт транслюють наживо, це відбувається просто зараз.
d|Un film qui montre la réalité, sur les animaux ou l'histoire par exemple.|le documentaire
d|Les nouvelles du jour présentées à la télé.|le journal télévisé
d|La grande phrase courte en haut d'un article.|le titre
x|la politique, l'économie, la culture, *l'abonnement|L'abonnement — передплата, решта — рубрики новин.
# A2|8|Аудіо та соцмережі|U8 · Аудіо та соцмережі
g|J'écoute des [podcasts] dans le métro.|Я слухаю подкасти в метро.
g|J'ai reconnu sa [voix] tout de suite à la radio.|Я одразу впізнав його голос по радіо.
g|Pour voir ses photos, il faut [ouvrir] un compte.|Щоб побачити його фото, треба створити обліковий запис.
g|Vérifie cette information : c'est peut-être une [fausse] nouvelle.|Перевір цю інформацію: можливо, це фейк.|les fausses nouvelles (f.) = les infox
g|Le dernier [épisode] de la série dure une heure.|Остання серія триває годину.
d|Une personne qui écoute la radio.|l'auditeur
d|Une personne qui utilise Internet.|l'internaute
d|Écrire ce qu'on pense sous une photo ou une vidéo.|commenter
x|poster une photo, commenter, suivre quelqu'un, *enseigner|Enseigner — «викладати», решта — дії в соцмережах.
# A2|9|Споживання|U9 · Споживання
g|Ces chaussures sont en [promotion] : 40 euros au lieu de 80 !|Ці туфлі зі знижкою: 40 євро замість 80!
g|Je n'achète pas de perceuse, je préfère la [louer] pour une journée.|Я не купую дриль, краще візьму її напрокат на день.
g|L'entrée est [gratuite] le premier dimanche du mois.|Першої неділі місяця вхід безкоштовний.
g|Ce vélo n'est pas neuf, je l'ai acheté d'[occasion].|Цей велосипед не новий, я купив його вживаним.
g|Quelle [taille] faites-vous ? 38 ou 40 ?|Який у вас розмір? 38 чи 40?
d|Discuter le prix pour payer moins.|négocier
d|Garder son argent, ne pas tout dépenser.|économiser
d|Mettre à la poubelle.|jeter
x|l'acheteur, le client, le consommateur, *le vendeur|Le vendeur продає, решта — купує.
# A2|9|Ручна робота|U9 · Ручна робота
g|J'ai suivi un [tutoriel] sur Internet pour monter mon étagère.|Щоб зібрати полицю, я подивився відеоінструкцію в інтернеті.
g|Le [technicien] est venu réparer la machine à laver.|Прийшов технік ремонтувати пральну машину.
g|Ma grand-mère fait du [tricot] : elle m'a offert une écharpe en laine.|Моя бабуся в'яже: вона подарувала мені вовняний шарф.
g|La chaise est [cassée], ne t'assieds pas !|Стілець зламаний, не сідай!
g|Attention, ces verres sont en [verre], pas en plastique.|Обережно, ці склянки скляні, а не пластикові.
d|On monte dessus pour changer une ampoule.|l'échelle
d|Elle sert à couper l'herbe du jardin.|la tondeuse
d|Elle sert à couper le bois.|la scie
x|en laine, en coton, en cuir, *en fer|En fer — «із заліза», решта — матеріали для одягу.
# A2|10|Подорож|U10 · Подорож
g|L'avion va [atterrir] à Nice dans dix minutes.|За десять хвилин літак приземлиться в Ніцці.
g|Le petit déjeuner est [compris] dans le prix de la chambre.|Сніданок включено у вартість номера.
g|Nous avons fait une [croisière] de huit jours sur le Nil.|Ми були у восьмиденному круїзі Нілом.
g|J'ai trois [bagages] : deux valises et un sac.|У мене три місця багажу: дві валізи й сумка.
g|Il a dormi chez l'[habitant], dans une famille marocaine.|Він ночував у місцевих, у марокканській родині.
d|Un logement pas cher où les jeunes partagent souvent la chambre.|l'auberge de jeunesse
d|Une chambre pour une seule personne.|la chambre simple
d|La formule avec le petit déjeuner, le déjeuner et le dîner.|la pension complète
x|l'hôtel, le camping, l'auberge de jeunesse, *la compagnie aérienne|La compagnie aérienne — авіакомпанія, решта — житло для туристів.
# A2|10|Туризм|U10 · Туризм
g|Demandez un plan de la ville à l'[office] de tourisme.|Попросіть карту міста в туристичному офісі.
g|La visite [guidée] commence à quinze heures devant l'église.|Екскурсія з гідом починається о п'ятнадцятій перед церквою.
g|Les hommes préhistoriques dessinaient sur les murs de cette [grotte].|Первісні люди малювали на стінах цієї печери.
g|On traverse la rivière par un vieux [pont] en pierre.|Річку переходять старим кам'яним мостом.
g|Du haut de la [falaise], on voit toute la mer.|З вершини скелі видно все море.
d|Une montagne qui peut cracher du feu.|le volcan
d|L'eau d'une rivière qui tombe de très haut.|la cascade
d|Un appareil qui raconte la visite dans votre langue.|l'audioguide
x|la cascade, la falaise, le volcan, *la brochure|La brochure — буклет, решта — природа.
# A2|11|Навчання|U11 · Навчання
g|Elle a eu de mauvaises [notes] en maths ce trimestre.|У цій чверті вона мала погані оцінки з математики.|avoir une mauvaise note
g|Il n'a pas travaillé et il a [raté] son examen.|Він не вчився і провалив іспит.|rater un examen
g|Avant l'université, j'ai pris une [année] de césure pour voyager.|Перед університетом я взяв рік перерви, щоб подорожувати.
g|Ma sœur est étudiante à la [fac] de droit.|Моя сестра навчається на юридичному факультеті.
g|Dans une formation en [alternance], on étudie et on travaille.|У дуальному навчанні вчишся і працюєш.
d|L'école où l'on va de 11 à 15 ans.|le collège
d|L'examen à la fin du lycée.|le baccalauréat
d|Refaire la même classe une deuxième fois.|redoubler
x|le collège, le lycée, l'université, *la matière|La matière — предмет, решта — навчальні заклади.
# A2|11|Світ праці|U11 · Світ праці
g|J'ai un [entretien] d'embauche demain : quelle cravate mettre ?|Завтра в мене співбесіда: яку краватку вдягти?|l'entretien d'embauche (m.)
g|Quels sont vos [horaires] ? — De neuf heures à dix-sept heures.|Який у вас графік? — З дев'ятої до сімнадцятої.
g|Pour ce travail, il faut avoir cinq ans d'[expérience].|Для цієї роботи потрібен п'ятирічний досвід.
g|Je travaille à [distance] : mon bureau, c'est ma cuisine !|Я працюю дистанційно: мій кабінет — це моя кухня!
g|J'ai trouvé cette [annonce] sur un site de recherche d'emploi.|Я знайшла це оголошення на сайті пошуку роботи.
d|Il ou elle coupe les cheveux.|le coiffeur
d|Un document d'une page qui présente votre parcours.|le CV
d|Il dessine sur la peau de ses clients.|le tatoueur
x|le marketing, la restauration, l'informatique, *le salarié|Le salarié — працівник, решта — сфери діяльності.
# A2|12|Географія та довкілля|U12 · Географія та довкілля
g|Il faut [trier] ses déchets : le verre ici, le papier là.|Треба сортувати сміття: скло сюди, папір туди.
g|Cette espèce est [protégée] : la chasse est interdite.|Цей вид під охороною: полювання заборонено.
g|Le changement [climatique] fait fondre la glace.|Через зміну клімату тане лід.
g|Jeter du pain, quel [gaspillage] !|Викидати хліб — яке марнотратство!
g|Les abeilles sont en [danger] à cause des pesticides.|Бджоли під загрозою через пестициди.
d|Un groupe d'îles.|l'archipel
d|Une région très sèche, souvent avec du sable.|le désert
d|Ne plus exister.|disparaître
x|le lagon, l'océan, la rivière, *le désert|Le désert — пустеля, решта — водойми.
# A2|12|Тварини|U12 · Тварини
g|Je l'ai attendu une heure : il m'a posé un [lapin] !|Я чекала його годину: він не прийшов на зустріч!
g|Elle se couche avec les [poules] : à neuf heures, elle dort déjà.|Вона лягає з курми: о дев'ятій вона вже спить.
g|Avec ces bouchons, on avance comme une [tortue].|У цих заторах ми рухаємося, як черепаха.
g|Le [coq] chante au lever du soleil.|Півень співає на світанку.
g|Le fromage de [chèvre] est une spécialité de la région.|Козячий сир — місцевий делікатес.
d|Elle fait du miel.|l'abeille
d|Il change de couleur pour se cacher.|le caméléon
d|Un oiseau de nuit aux grands yeux ronds.|la chouette
x|l'aigle, le canard, la chouette, *le dauphin|Le dauphin — дельфін, решта — птахи.
# B1|1|Родина і кохання|Les moments de la vie;Les membres de la famille;Les relations familiales;L'amour;Les sentiments
g|Ils se sont [fiancés] à Noël et le mariage aura lieu en juin.|Вони заручилися на Різдво, а весілля буде в червні.
g|Dans notre [fratrie], je suis l'aînée de quatre enfants.|Серед братів і сестер я найстарша з чотирьох дітей.
g|Je suis sûr d'avoir trouvé mon [âme] sœur.|Я впевнений, що знайшов свою споріднену душу.
g|Il est si [jaloux] qu'il lit les messages de sa femme.|Він такий ревнивий, що читає повідомлення дружини.|jaloux, jalouse
g|Quand j'ai perdu mon travail, mes amis m'ont remonté le [moral].|Коли я втратив роботу, друзі мене підбадьорили.|remonter le moral
d|Le mari de ma fille.|le gendre
d|L'endroit où vivent des personnes âgées qui ont besoin d'aide.|la maison de retraite
d|La fin officielle d'un mariage.|le divorce
x|la mamie, le papi, le neveu, *le divorce|Le divorce — розлучення, решта — родичі.
# B1|1|Дружба і стосунки|Les relations humaines;Les personnes;Le soutien;L'amitié
g|Personne ne parlait, alors il a raconté une blague pour briser la [glace].|Усі мовчали, тож він розповів жарт, щоб розтопити лід.
g|Pendant ma maladie, elle m'a beaucoup [épaulé].|Під час хвороби вона мене дуже підтримувала.
g|Il se sent mis de [côté] : personne ne l'invite.|Він почувається відстороненим: ніхто його не запрошує.|être mis(e) de côté
g|On a passé la soirée avec notre bande de [potes].|Ми провели вечір із компанією друзів.
g|On se comprend très bien, on rit des mêmes [choses].|Ми дуже добре розуміємося, сміємося з того самого.
d|La capacité de comprendre ce que ressent l'autre.|l'empathie
d|Un sujet dont personne n'ose parler.|le tabou
d|Toutes les personnes proches de quelqu'un.|l'entourage
x|réconforter, épauler, tendre la main, *se moquer|Se moquer — «насміхатися», решта — підтримка.
# B1|2|Ввічливість і природа|Les règles de politesse;Civilités et incivilités;L'interaction;La conscience citoyenne;Le vivant et la nature
g|Dans le bus, il a [cédé] sa place à une dame âgée.|В автобусі він поступився місцем літній пані.
g|Merci de nous [avertir] si vous avez du retard.|Попередьте нас, будь ласка, якщо запізнюєтеся.
g|Il est difficile de lancer une [conversation] avec un inconnu.|Важко почати розмову з незнайомцем.
g|Cette campagne veut [sensibiliser] les jeunes au tri des déchets.|Ця кампанія хоче привернути увагу молоді до сортування сміття.
g|Nos avis [divergent] : tu dis oui, je dis non.|Наші думки розходяться: ти кажеш «так», я кажу «ні».
d|Connaître et respecter les règles de la vie en société.|le savoir-vivre
d|Des traces d'animaux ou de plantes très anciennes dans la pierre.|les fossiles
d|La personne avec qui on est en train de parler.|l'interlocuteur
x|la biologie, l'écologie, la géographie, *la familiarité|La familiarité — фамільярність, решта — науки.
# B1|2|Взаємодопомога|Le lien social;L'entraide;L'engagement
g|Les voisines [papotent] pendant des heures sur le palier.|Сусідки годинами теревенять на сходовій клітці.
g|Je lui rends visite pour lui tenir [compagnie].|Я навідуюся до неї, щоб скласти їй компанію.|-
g|Quand on a besoin de lui, il [répond] toujours présent.|Коли він потрібен, він завжди приходить на допомогу.
g|Cette association [lutte] contre la solitude.|Ця асоціація бореться із самотністю.|lutter (pour/contre)
g|En voyant ce film, j'ai eu un [déclic] : je voulais agir.|Під час цього фільму в мені щось клацнуло: я захотів діяти.
d|Une activité qu'on fait pour les autres sans être payé.|le volontariat
d|Une personne qui s'occupe d'un proche malade.|l'aidant
d|Le mouvement qui défend les droits des femmes.|le féminisme
x|bavarder, papoter, blablater, *soulager|Soulager — «полегшувати», решта — «балакати».
# B1|3|Вистави та музика|Le spectacle;Le cirque;Les styles musicaux;La chanson
g|À la fin, les [applaudissements] ont duré dix minutes.|Наприкінці оплески тривали десять хвилин.
g|Le cirque a installé son [chapiteau] sur la place.|Цирк поставив своє шатро на площі.
g|Cette chanson est devenue le [tube] de l'été.|Ця пісня стала хітом літа.
g|Elle chante en [duo] avec son frère.|Вона співає дуетом із братом.
g|Nous avons des places au premier [rang], tout près des acteurs.|У нас місця в першому ряду, зовсім близько до акторів.
d|Un groupe d'artistes qui jouent ensemble au théâtre.|la troupe
d|Il lance plusieurs balles en l'air et les rattrape.|le jongleur
d|La partie du théâtre que le public ne voit pas.|les coulisses
x|le rap, le jazz, le rock, *le rideau|Le rideau — завіса, решта — музичні стилі.
# B1|3|Кіно й театр|Le film;Les types de films;Le scénario;Les distinctions;Le théâtre;Le chef-d'œuvre
g|La [bande-annonce] donne vraiment envie de voir le film.|Трейлер справді викликає бажання подивитися фільм.
g|L'histoire se [déroule] à Marseille dans les années trente.|Історія відбувається в Марселі у тридцятих роках.|se dérouler
g|Elle a obtenu le [rôle] principal à dix-sept ans.|Вона отримала головну роль у сімнадцять років.
g|Le film a reçu trois [récompenses] au festival.|Фільм отримав три нагороди на фестивалі.
g|Le public a adoré la [performance] du jeune comédien.|Публіка була в захваті від гри молодого актора.
d|Il dirige les acteurs et le tournage.|le réalisateur
d|Un moment du film qui montre le passé.|le flashback
d|Une nouvelle version d'un ancien film.|le remake
x|fascinant, étincelant, saisissant, *le décor|Le décor — декорація, решта — захоплені відгуки.
# B1|4|Мова та франкофонія|La langue;La francophonie;Apprendre une langue;Les particularités;S'installer hors de ses frontières
g|Elle est [originaire] du Sénégal, mais elle vit à Lyon.|Вона родом із Сенегалу, але живе в Ліоні.
g|Je ne parle pas parfaitement, mais je me [débrouille].|Я не розмовляю ідеально, але даю собі раду.|se débrouiller au quotidien
g|« Librairie » et « library » sont des faux [amis].|«Librairie» і «library» — хибні друзі перекладача.|un faux ami
g|Avec le [décalage] horaire, il est déjà minuit chez toi.|Через різницю в часі в тебе вже північ.
g|Le mot « week-end » est un [emprunt] à l'anglais.|Слово «week-end» — запозичення з англійської.
d|La première langue qu'on parle, enfant, à la maison.|la langue maternelle
d|Quitter son pays pour vivre à l'étranger.|s'expatrier
d|Un mot fabriqué avec des morceaux de deux mots.|le mot-valise
x|le magasinage, placoter, le clavardage, *le locuteur|Le locuteur — мовець, решта — слова з Квебеку.
# B1|4|Харчування|Les légumineuses;Les repas;Les plats d'ailleurs;La cuisine responsable;La cuisine solidaire
g|Trop fatigués pour cuisiner, nous nous sommes fait [livrer] un repas.|Ми були надто втомлені, щоб готувати, і замовили їжу додому.
g|Sors la viande : il faut la [décongeler] avant ce soir.|Дістань м'ясо: його треба розморозити до вечора.
g|Pour éviter le [gaspillage], je fais une soupe avec les légumes d'hier.|Щоб не марнувати їжу, я варю суп із учорашніх овочів.|éviter = lutter contre (le gaspillage)
g|En janvier, la tomate n'est pas un légume de [saison] ici.|У січні помідор тут не сезонний овоч.
g|Le samedi, il donne un coup de [main] dans un restaurant solidaire.|У суботу він допомагає в благодійному ресторані.
d|Elle collecte de la nourriture pour les personnes en difficulté.|la banque alimentaire
d|La nourriture qu'on achète et qu'on mange dans la rue.|la street food
d|Le repas du soir, en Belgique ou au Québec.|le souper
x|les fèves, les lentilles, les pois, *le mafé|Le mafé — африканська страва, решта — бобові.
# B1|5|Місто|Les lieux;Les bâtiments;Les habitants;L'immobilier;Le fait divers
g|Paris est divisé en vingt [arrondissements].|Париж поділений на двадцять округів.
g|Tournez à droite au prochain [carrefour].|На наступному перехресті поверніть праворуч.
g|On m'a volé mon sac, je vais [porter] plainte.|У мене вкрали сумку, я подам заяву в поліцію.
g|Cette vieille usine est laissée à l'[abandon] depuis vingt ans.|Цей старий завод занедбаний уже двадцять років.
g|La police cherche un [témoin] de l'accident.|Поліція шукає свідка аварії.
d|Une toute petite rue.|la ruelle
d|Une personne qui habite en ville.|le citadin
d|Il vend et loue des logements.|l'agent immobilier
x|l'église, la cathédrale, le château, *le ménage|Le ménage — домогосподарство, решта — будівлі.
# B1|5|Міське життя|L'urbanisme;Les nuisances;Les services;Le transport;Les usagers
g|Je suis en retard, il y a des [embouteillages] partout.|Я запізнююся, скрізь затори.
g|Marche sur le [trottoir], pas sur la route !|Іди тротуаром, а не дорогою!
g|Le matin, je dépose mon bébé à la [crèche].|Уранці я відводжу малюка в ясла.
g|Il roulait trop vite, la police l'a [verbalisé].|Він їхав надто швидко, поліція його оштрафувала.
g|Je voudrais un [aller-retour] pour Bordeaux.|Я хотів би квиток туди й назад до Бордо.
d|La voie réservée aux vélos.|la piste cyclable
d|On s'y arrête pour prendre de l'essence.|la station-service
d|La personne qui se déplace à pied.|le piéton
x|le bruit, la saleté, la foule, *la poste|La poste — пошта, решта — незручності міста.
# B1|6|Підготовка до подорожі|Préparer son voyage;Se déplacer;Vivre une expérience;Apprécier
g|Chaque mois, je mets de l'argent de [côté] pour mon voyage.|Щомісяця я відкладаю гроші на подорож.
g|Il fait froid la nuit : prends un bon [duvet] pour dormir.|Уночі холодно: візьми добрий спальник.
g|La vue était à couper le [souffle].|Краєвид був такий, що перехоплювало подих.
g|Nous avons finalement [opté] pour le train.|Зрештою ми обрали потяг.
g|Depuis ce séjour en Inde, j'ai attrapé le [virus] du voyage.|Після тієї поїздки до Індії я «захворів» на подорожі.
d|Dormir dehors, dans la nature, pour une nuit.|bivouaquer
d|La sensation agréable d'être loin de sa vie habituelle.|le dépaysement
d|Un long voyage avec beaucoup d'étapes.|le périple
x|la tente, le matelas, le duvet, *la pension|La pension — пансіон, решта — спорядження для кемпінгу.
# B1|6|Транспорт і пригоди|Le voyage sur terre;Le voyage (ciel et mer);Organiser le voyage;Partir à l'aventure;Le tourisme et l'écologie;La localisation
g|J'adore [flâner] dans les petites rues sans plan précis.|Я обожнюю тинятися вуличками без певного плану.
g|La plage est à deux [pas] de l'hôtel.|Пляж за два кроки від готелю.
g|Ce guide propose des lieux hors des sentiers [battus].|Цей путівник пропонує місця поза туристичними стежками.
g|Le musée se visite uniquement sur [réservation].|Музей можна відвідати лише за попереднім записом.
g|Le tourisme de [masse] abîme ce village.|Масовий туризм шкодить цьому селу.
d|Un bateau qui avance grâce au vent.|le voilier
d|Un gros ballon à air chaud qui transporte des passagers.|la montgolfière
d|Regarder longtemps avec admiration.|contempler
x|le TGV, le train de nuit, la voiture couchette, *la nacelle|La nacelle — кошик повітряної кулі, решта — залізниця.
# B1|7|Вища освіта|Les personnes;Le cursus;La formation;Les filières;Accéder aux études
g|La [rentrée] universitaire a lieu en septembre.|Навчальний рік в університеті починається у вересні.
g|Joignez votre CV et une [lettre] de motivation.|Додайте резюме та мотиваційний лист.
g|Après son master, il prépare une [thèse] de biologie.|Після магістратури він пише дисертацію з біології.
g|Dans cette école privée, les frais de [scolarité] sont très élevés.|У цій приватній школі дуже висока плата за навчання.
g|Date limite pour s'[inscrire] à la fac : le 15 juillet.|Кінцева дата запису на факультет — 15 липня.
d|Une moitié d'année universitaire.|le semestre
d|L'étudiant qui prépare une thèse.|le doctorant
d|Il aide un étudiant et suit ses progrès.|le tuteur
x|la licence, le master, le BTS, *le candidat|Le candidat — вступник, решта — дипломи.
# B1|7|Нові навички|Les méthodes;Les outils;Les compétences;Se reconvertir;Les connaissances
g|Ancien banquier, il est devenu boulanger : une belle [reconversion] !|Колишній банкір став пекарем: гарна зміна професії!
g|Pour parler en public, il faut avoir [confiance] en soi.|Щоб виступати на публіці, треба вірити в себе.
g|J'ai du mal à me [concentrer] avec ce bruit.|Мені важко зосередитися через цей шум.
g|Cette méthode m'aide à [mémoriser] le vocabulaire.|Цей метод допомагає мені запам'ятовувати слова.
g|À quarante ans, elle a [repris] ses études.|У сорок років вона відновила навчання.
d|Un cours en ligne gratuit, ouvert à tout le monde.|le MOOC
d|Apprendre tout seul, sans professeur.|l'auto-formation
d|Une leçon avec un seul élève.|le cours particulier
x|la créativité, la collaboration, l'adaptabilité, *la vidéo|La vidéo — засіб навчання, решта — м'які навички.
# B1|8|Споживання й оплата|Consommer;L'économie partagée;Les personnes;Les produits;L'évaluation;Le paiement, le budget
g|Il fait des petits travaux pour arrondir ses [fins] de mois.|Він підробляє, щоб звести кінці з кінцями.
g|Vous payez par carte ou en [espèces] ?|Ви платите карткою чи готівкою?
g|Après l'achat, vous pouvez laisser un [avis] en ligne.|Після покупки можна залишити відгук в інтернеті.
g|En voiture, à quatre, on [partage] les frais d'essence.|У машині вчотирьох ми ділимо витрати на бензин.|partager les frais
g|Il faut se [méfier] des offres trop belles.|Треба остерігатися надто вигідних пропозицій.
d|Voyager à plusieurs dans la voiture d'un particulier.|le covoiturage
d|Une tromperie faite pour gagner de l'argent.|la fraude
d|Tout ce qu'on peut acheter avec son salaire.|le pouvoir d'achat
x|le client, le consommateur, l'utilisateur, *l'additif|L'additif — харчова добавка, решта — люди.
# B1|8|Відповідальне споживання|Les secteurs;La consommation durable;Agir pour l'environnement;La pollution
g|J'ai acheté un téléphone [reconditionné], il marche très bien.|Я купив відновлений телефон, він чудово працює.
g|Je prends le train pour réduire mon empreinte [carbone].|Я їжджу потягом, щоб зменшити свій вуглецевий слід.
g|Au lieu de le jeter, on peut redonner [vie] à ce vieux meuble.|Замість викидати, цим старим меблям можна дати друге життя.|-
g|Au printemps, on fait un grand [ménage] dans toute la maison.|Навесні ми робимо велике прибирання в усьому домі.
g|Les usines émettent des gaz à effet de [serre].|Заводи викидають парникові гази.
d|Vendre un objet qu'on avait acheté.|revendre
d|Les vieux ordinateurs et téléphones qu'on jette.|les déchets électroniques
d|Le secteur des vêtements.|l'habillement
x|réemployer, réutiliser, revendre, *la téléphonie|La téléphonie — телефонний зв'язок, решта — друге життя речей.
# B1|9|Ринок праці|Le travail;Rechercher un emploi;L'entretien d'embauche;Les qualités
g|J'ai envoyé vingt CV et j'ai [passé] trois entretiens.|Я надіслав двадцять резюме і пройшов три співбесіди.|passer un entretien
g|Depuis la fermeture de l'usine, il est au [chômage].|Відколи завод закрили, він безробітний.
g|Notre entreprise [recrute] deux informaticiens.|Наша компанія набирає двох програмістів.
g|La période d'[essai] dure trois mois.|Випробувальний термін триває три місяці.
g|Il faut faire [preuve] de flexibilité dans ce métier.|У цій професії треба виявляти гнучкість.
d|La directrice des ressources humaines, en trois lettres.|la DRH
d|Proposer sa candidature pour un emploi.|postuler
d|L'envie de réussir et de monter dans son métier.|l'ambition
x|la curiosité, la motivation, l'ambition, *le recruteur|Le recruteur — рекрутер, решта — якості.
# B1|9|Робота і здоров'я|Les lieux de travail;Les tâches;La surchauffe mentale;La santé mentale;Prendre soin de soi
g|Le week-end, je me [déconnecte] : pas de mails, pas de téléphone.|На вихідних я відключаюся: ніяких листів, ніякого телефону.
g|Prends du [recul] avant de répondre à ce message.|Візьми паузу й подивися збоку, перш ніж відповідати на це повідомлення.
g|Avec deux collègues en moins, la [charge] de travail a doublé.|Без двох колег навантаження подвоїлося.
g|Toutes les deux heures, je m'[accorde] un petit break.|Щодві години я дозволяю собі маленьку перерву.
g|Une promenade en forêt, ça fait un bien [fou] !|Прогулянка лісом — це неймовірно корисно!
d|Travailler chez soi avec un ordinateur.|le télétravail
d|Une fatigue extrême causée par le travail.|le burn-out
d|Retrouver de l'énergie, par exemple dans la nature.|se ressourcer
x|le bureau, la boutique, le local, *la pression|La pression — тиск, решта — місця роботи.
# B1|10|Спорт і цифровий світ|L'activité physique;La compétition;L'évolution;Le don et l'argent;Le numérique
g|Les coureurs portent un [dossard] avec leur numéro.|Бігуни мають нагрудний номер.
g|Il est [accro] aux jeux vidéo : il joue toutes les nuits.|Він залежний від відеоігор: грає щоночі.
g|L'association a [levé] des fonds pour l'hôpital.|Асоціація зібрала кошти для лікарні.|lever des fonds
g|Pour rester en forme, elle s'[entraîne] trois fois par semaine.|Щоб бути у формі, вона тренується тричі на тиждень.
g|La [hausse] des prix inquiète les clubs de sport.|Зростання цін непокоїть спортивні клуби.
d|Une personne riche qui donne de l'argent pour l'art ou le sport.|le mécène
d|L'argent réuni par plusieurs personnes pour un cadeau ou un projet.|la cagnotte
d|Des compétitions de jeux vidéo.|l'e-sport
x|la natation, la course à pied, l'athlétisme, *l'écran|L'écran — екран, решта — спорт.
# B1|10|Гра та інновації|Le jeu;La technologie;La réalité virtuelle;Le changement;L'appréciation positive
g|C'est à toi de [tirer] une carte.|Твоя черга тягнути карту.
g|Ne regarde pas mes cartes, tu [triches] !|Не дивися в мої карти, ти шахраюєш!
g|Mets le [casque] de réalité virtuelle et tu seras sur la Lune.|Одягни VR-шолом — і ти на Місяці.
g|Pour rester en tête, une entreprise doit sans cesse [innover].|Щоб лишатися лідером, компанія має постійно впроваджувати нове.
g|J'ai demandé la météo à mon [assistant] virtuel.|Я спитав про погоду у свого віртуального помічника.
d|Le personnage qui te représente dans un jeu en ligne.|l'avatar
d|On la tient dans les mains pour jouer sur une console.|la manette
d|Un jeu où l'on doit résoudre des énigmes pour sortir d'une pièce.|l'escape game
x|merveilleux, enchanteur, extraordinaire, *stagner|Stagner — «застоюватися», решта — захват.
# B1|11|Образ себе|Se fabriquer une image;Le regard des autres;Être soi-même;Prendre confiance en soi;La création artistique
g|Avec ce [filtre], on ne voit plus mes boutons sur la photo.|З цим фільтром на фото вже не видно моїх прищів.
g|Arrête de te [comparer] aux autres !|Перестань порівнювати себе з іншими!
g|Elle est très [fière] de son premier roman.|Вона дуже пишається своїм першим романом.
g|Cette robe te met vraiment en [valeur].|Ця сукня справді тобі личить.
g|Cette photo n'est pas naturelle, elle a été [retravaillée].|Це фото не природне, його обробили.
d|Le tableau où le peintre se représente lui-même.|l'autoportrait
d|Une idée toute faite sur un groupe de personnes.|le stéréotype
d|Un défaut physique qui nous rend timides et qu'on veut cacher.|le complexe
x|masquer, camoufler, cacher, *magnifier|Magnifier — «звеличувати», решта — «приховувати».
# B1|11|Успіх і добробут|Le succès;Les créateurs;Les impressions;Le développement personnel;Se sentir mal;Accompagner;Se sentir mieux
g|Le spectacle se joue à [guichets] fermés : plus une place !|Вистава йде з аншлагом: жодного місця!
g|Ce livre a battu tous les [records] de vente.|Ця книга побила всі рекорди продажів.
g|Dix minutes de [méditation] chaque matin me calment.|Десять хвилин медитації щоранку мене заспокоюють.
g|Je me suis [rendu] compte que j'avais besoin de repos.|Я усвідомив, що мені потрібен відпочинок.|se rendre compte de
g|Grâce à ses amis, il a [surmonté] cette épreuve.|Завдяки друзям він подолав це випробування.
d|Il écrit des romans.|le romancier
d|Il dirige les comédiens au théâtre.|le metteur en scène|le metteur, la metteuse en scène
d|On lui parle de ses problèmes et il nous aide à les comprendre.|le psychologue
x|captivant, enthousiasmant, émouvant, *isolé|Isolé — «ізольований», решта — захоплені відгуки.
# B1|12|Інклюзія|Les stéréotypes;Vivre en société;Le handicap;L'attitude positive;L'attitude négative
g|Il est sourd et communique en [langue] des signes.|Він глухий і спілкується мовою жестів.
g|Le cinéma est accessible aux personnes en [fauteuil] roulant.|Кінотеатр доступний для людей у кріслах колісних.
g|Il faut se battre pour [défendre] ses droits.|Треба боротися, щоб захистити свої права.
g|Elle a enfin trouvé sa [place] dans l'équipe.|Вона нарешті знайшла своє місце в команді.
g|Je n'ai pas [osé] lui parler, j'étais trop timide.|Я не наважився з ним заговорити, був надто сором'язливий.
d|Une opinion négative qu'on a sur quelqu'un avant de le connaître.|le préjugé
d|Le fait de ne pas entendre.|la surdité
d|La force de faire quelque chose malgré la peur.|le courage
x|le racisme, le sexisme, la discrimination, *la détermination|La détermination — рішучість, решта — несправедливість.
# B1|12|Громадянськість|L'État, les institutions;La vie démocratique;Les valeurs du bénévolat;Le monde associatif;Les missions associatives;L'insertion sociale
g|En France, on a le droit de [vote] à dix-huit ans.|У Франції право голосу мають з вісімнадцяти років.
g|Après dix ans ici, elle a obtenu la [nationalité] française.|Після десяти років тут вона отримала французьке громадянство.
g|Il a dix-sept ans : il est encore [mineur].|Йому сімнадцять: він ще неповнолітній.
g|Nous [accueillons] les réfugiés et nous les aidons à trouver un logement.|Ми приймаємо біженців і допомагаємо їм знайти житло.
g|Les bénévoles prennent [soin] des personnes âgées.|Волонтери піклуються про літніх людей.|prendre soin
d|Une personne qui vote.|l'électeur
d|Le système où le peuple choisit ses représentants.|la démocratie
d|Une vie difficile, sans argent ni travail stables.|la précarité
x|la bonté, la solidarité, la bienveillance, *le Sénat|Le Sénat — орган влади, решта — цінності.
# B2|1|Жива природа і море|Le monde vivant;La faune et la flore;Le monde marin
g|Caché dans les hautes herbes, le lion guette sa [proie].|Сховавшись у високій траві, лев чатує на здобич.
g|En rasant la forêt, on prive ces singes de leur [habitat] naturel.|Вирубуючи ліс, люди позбавляють цих мавп природного середовища.
g|Les plongeurs ont croisé un [banc] de poissons argentés.|Водолазам трапився косяк сріблястих риб.
g|Les [racines] de ce vieux chêne soulèvent le trottoir.|Коріння цього старого дуба піднімає тротуар.
g|Pour protéger le [littoral], on ne peut plus construire si près de la mer.|Щоб захистити узбережжя, будувати так близько до моря вже не можна.
d|Un mammifère volant qui chasse la nuit.|la chauve-souris
d|Un animal sans colonne vertébrale, comme l'escargot ou la méduse.|l'invertébré
d|De minuscules organismes qui flottent dans la mer et nourrissent les baleines.|le plancton
x|le thon, le requin gris, la tortue luth, *l'algue|L'algue — водорість, решта — морські тварини.
# B2|1|Екологічний спосіб життя|La dégradation de l'environnement;Une démarche écologique;Choisir le zéro déchet
g|Elle achète son riz en [vrac] et le verse dans ses propres bocaux.|Вона купує рис на вагу й пересипає у власні банки.
g|Très [soucieux] de son impact sur la planète, mon voisin ne prend plus l'avion.|Мій сусід дуже дбає про свій вплив на планету й більше не літає літаком.
g|Avant de sortir la poubelle, il faut [trier] ses déchets.|Перш ніж виносити сміття, його треба посортувати.
g|La région accorde une [subvention] aux agriculteurs qui passent au bio.|Регіон надає субсидію фермерам, які переходять на органічне виробництво.
g|La [déforestation] progresse : des milliers d'arbres disparaissent chaque jour.|Вирубування лісів триває: щодня зникають тисячі дерев.
d|Du pétrole qui se répand dans la mer et salit les plages.|la marée noire
d|On la remplit d'eau et on l'emporte pour boire en chemin.|la gourde
d|La disparition définitive d'une espèce.|l'extinction
x|le cabas, le sac en toile, le sac-poubelle, *le dentifrice|Le dentifrice — зубна паста, решта — сумки та мішки.
# B2|2|Гроші та споживання|Payer;L'économie;La société de consommation;La sphère de l'influence
g|Ils ne prennent pas la carte : il faut payer en argent [liquide].|Картки вони не приймають: треба платити готівкою.
g|Le café coûtait trois euros ; j'ai donné cinq euros et le serveur m'a rendu la [monnaie].|Кава коштувала три євро; я дав п'ять, і офіціант повернув мені решту.
g|Mon lave-linge est tombé en [panne] : il ne tourne plus.|Моя пральна машина зламалася: вона більше не крутить.
g|Le magasin réparera ma montre gratuitement : elle est encore sous [garantie].|Магазин безкоштовно полагодить мій годинник: він ще на гарантії.
g|Sa chaîne de cuisine compte déjà un million d'[abonnés].|Її кулінарний канал має вже мільйон підписників.
d|La hausse générale des prix.|l'inflation
d|La période où les magasins baissent leurs prix.|les soldes
d|Une machine où l'on retire des billets.|le distributeur
x|le billet, la pièce, la carte bleue, *la dérive|La dérive — небажане відхилення, решта — засоби оплати.
# B2|2|Від виробника до покупця|L'origine des produits;Les circuits de distribution;Alternatives;Verbes + à;Verbes + de
g|Regarde l'[étiquette] : ce pull a été fabriqué au Portugal.|Подивися на етикетку: цей светр пошили в Португалії.
g|J'achète mes légumes en circuit [court], directement à la ferme.|Я купую овочі без посередників, просто на фермі.
g|Ils adorent [chiner] : dimanche, ils ont déniché une lampe des années 1950.|Вони обожнюють шукати старовинні речі: у неділю знайшли лампу 1950-х років.
g|Les yaourts sont au [rayon] frais, au fond du magasin.|Йогурти лежать у відділі охолоджених продуктів, у глибині магазину.
g|Après des mois de discussions, les deux entreprises sont [parvenues] à un accord.|Після місяців переговорів обидві компанії дійшли згоди.|parvenir
d|La possibilité de suivre un produit depuis sa fabrication jusqu'à la vente.|la traçabilité
d|Un marché où l'on vend de vieux objets.|la brocante
d|Un petit objet sans valeur.|la babiole
x|le grossiste, le détaillant, l'intermédiaire, *le coton|Le coton — бавовна, решта — учасники торгівлі.
# B2|3|Навчання та іспити|La formation;L'accès à l'enseignement supérieur;Les établissements de formation;Les personnes;L'organisation des enseignements;L'évaluation
g|Ses notes sont trop faibles : il va devoir [redoubler] sa première année.|У нього надто низькі оцінки: доведеться повторювати перший курс.
g|Grâce à une [bourse], elle a pu étudier sans travailler le soir.|Завдяки стипендії вона змогла навчатися, не підробляючи вечорами.
g|Une semaine en cours, trois semaines en entreprise : il étudie en [alternance].|Тиждень занять, три тижні на підприємстві: він поєднує навчання з роботою.
g|Elle a eu son bac avec la [mention] « très bien ».|Вона склала випускні іспити з відзнакою.
g|Les étudiants qui ont échoué en mai passent les épreuves de [rattrapage] en juin.|Студенти, які не склали іспитів у травні, перескладають їх у червні.
d|Ne pas aller en classe alors qu'on devrait y être.|sécher les cours
d|Une épreuve où seuls les meilleurs candidats sont pris.|le concours
d|Il découvre un métier auprès d'un artisan ou dans une entreprise.|l'apprenti
x|le séminaire, le cours magistral, la conférence, *le boursier|Le boursier — стипендіат, решта — форми занять.
# B2|3|Робота і кар'єра|Le travail;L'entreprise;Les secteurs d'activités;La recherche d'emploi;Les conditions de travail;Le départ d'une entreprise
g|Les conducteurs se sont mis en [grève] pour obtenir une augmentation.|Водії застрайкували, щоб домогтися підвищення зарплати.
g|Après trois contrats courts, elle a enfin signé un [CDI].|Після трьох короткострокових контрактів вона нарешті отримала безстроковий.
g|À soixante-quatre ans, il a pris sa [retraite] et s'est installé au bord de la mer.|У шістдесят чотири роки він вийшов на пенсію й оселився біля моря.
g|Il n'y avait pas d'annonce, alors j'ai envoyé une candidature [spontanée].|Оголошення не було, тож я надіслав резюме з власної ініціативи.
g|En pleine crise, l'usine va [licencier] cent ouvriers.|У розпал кризи завод звільнить сто робітників.
d|Quitter son emploi de sa propre volonté.|démissionner
d|Le document qui indique chaque mois le salaire versé.|la fiche de paie
d|Une jeune entreprise innovante.|la start-up
x|le tourisme, la finance, l'agriculture, *la mutation|La mutation — переведення на інше місце роботи, решта — галузі.
# B2|4|Цифрове життя|Les outils du numérique;Les utilisations;Le rapport au numérique;Les risques en ligne;La dématérialisation des services;Mots des documents
g|Choisissez un mot de [passe] d'au moins douze caractères.|Виберіть пароль щонайменше з дванадцяти символів.
g|Pense à [sauvegarder] tes données avant de changer d'ordinateur.|Не забудь зробити резервну копію даних, перш ніж міняти комп'ютер.
g|Elle est [accro] à son téléphone : elle le regarde cent fois par jour.|Вона залежна від телефона: зазирає в нього сто разів на день.
g|Mon grand-père n'est pas à l'[aise] avec les démarches en ligne.|Дідусеві непросто оформлювати щось через інтернет.
g|J'ai copié toutes mes photos sur un [disque] dur.|Я скопіював усі фотографії на жорсткий диск.
d|Une escroquerie : un faux message de votre banque vous demande vos codes.|l'hameçonnage
d|La grande difficulté à se servir des outils informatiques.|l'illectronisme
d|La personne à qui l'on envoie une lettre ou un message.|le destinataire
x|le smartphone, la tablette, l'ordinateur, *le guichet|Le guichet — віконце в установі, решта — пристрої.
# B2|4|Слова і чутки|Les verbes « déclaratifs »;Paroles;Autres verbes de parole
g|Le bébé dort, il faut [chuchoter].|Малюк спить, треба говорити пошепки.
g|Je te [jure] que je n'ai rien cassé !|Присягаюся, я нічого не розбив!|jurer
g|Après trois heures d'interrogatoire, le suspect a [avoué] le vol.|Після тригодинного допиту підозрюваний зізнався в крадіжці.
g|Il se [vante] sans cesse de ses succès, c'est agaçant.|Він без кінця хвалиться своїми успіхами, це дратує.
g|Elle n'a cité aucun nom, mais l'[allusion] était claire.|Вона не назвала жодного імені, але натяк був зрозумілий.
d|Une nouvelle qui circule sans qu'on sache si elle est vraie.|la rumeur
d|Dire volontairement quelque chose de faux.|mentir
d|Dire qu'on n'a pas fait ce dont on est accusé.|nier
x|bafouiller, bégayer, balbutier, *hurler|Hurler — «горлати», решта — говорити нечітко, затинаючись.
# B2|5|Війна і мир|La période;Chronologie;Les acteurs de l'Histoire;En cas de conflit;Mettre à l'honneur
g|Le 11 novembre, la France rend [hommage] aux soldats morts pour le pays.|11 листопада Франція вшановує солдатів, полеглих за країну.
g|Les deux pays ont enfin signé un [traité] de paix.|Обидві країни нарешті підписали мирний договір.
g|Pendant des mois, les soldats ont vécu dans la boue des [tranchées].|Місяцями солдати жили в багнюці окопів.
g|Le [débarquement] des Alliés en Normandie a commencé le 6 juin 1944.|Висадка союзників у Нормандії почалася 6 червня 1944 року.
g|En août 1914, mon arrière-grand-père a été [mobilisé] et envoyé au front.|У серпні 1914 року мого прадіда мобілізували й відправили на фронт.
d|Une femme dont le mari est mort.|la veuve
d|Un roi ou une reine, par exemple.|le monarque
d|Le fait de perdre une guerre ou une bataille.|la défaite
x|l'Antiquité, le Moyen Âge, la Renaissance, *l'ambulancier|L'ambulancier — водій швидкої, решта — історичні періоди.
# B2|5|Спадщина, міграція, числа|L'égalité et les droits;Le patrimoine;L'immigration;Indiquer un nombre;Indiquer une quantité;Indiquer une fraction;Indiquer une majorité ou une minorité;Pour moduler un chiffre;Pour comparer
g|La [moitié] des élèves, soit 50 %, parlent une autre langue à la maison.|Половина учнів, тобто 50 %, удома говорить іншою мовою.
g|Par [rapport] à l'an dernier, le musée a reçu plus de visiteurs.|Порівняно з минулим роком музей прийняв більше відвідувачів.
g|Ingénieure de formation, elle est [surqualifiée] pour ce poste de caissière.|Вона інженерка за освітою, тож має зависоку кваліфікацію для посади касирки.
g|Les ouvriers ont monté un [échafaudage] pour réparer le toit de l'église.|Робітники поставили риштування, щоб полагодити дах церкви.
g|Après dix ans à Lille, il a acquis la [nationalité] française.|Після десяти років у Ліллі він набув французького громадянства.
d|Une personne qui vient du même pays que nous.|le compatriote
d|Mille millions.|le milliard
d|La présence d'autant de femmes que d'hommes dans une assemblée.|la parité
x|le tiers, le quart, un cinquième, *la gargouille|La gargouille — гаргулья, решта — частини цілого.
# B2|6|Краєвиди й погода|La montagne;La végétation;La mer;Les cours d'eau;Les adjectifs du paysage;Les bâtiments anciens;La météo
g|Le mont Blanc [culmine] à plus de 4 800 mètres.|Монблан сягає понад 4800 метрів.
g|La Seine se [jette] dans la Manche.|Сена впадає в Ла-Манш.|se jeter dans
g|Du haut de la colline, on voit des vignes à [perte] de vue.|З вершини пагорба видно виноградники, яким немає кінця-краю.
g|À marée [basse], on ramasse des coquillages sur le sable.|Під час відпливу ми збираємо мушлі на піску.
g|Prends ton parapluie, on annonce des [averses] cet après-midi.|Візьми парасольку, по обіді обіцяють зливи.
d|Un groupe d'îles.|l'archipel
d|Une tour dont la lumière guide les bateaux.|le phare
d|Une fine couche de glace qui rend la route dangereuse.|le verglas
x|le ruisseau, la rivière, le torrent, *le verger|Le verger — фруктовий сад, решта — водні потоки.
# B2|6|Пригоди на природі|Voyager;Les sports de plein air;L'équipement sportif;L'effort physique;L'accident;Se rapprocher de la nature;Le mental
g|Il faisait si doux que nous avons dormi à la belle [étoile].|Було так тепло, що ми ночували просто неба.
g|En descendant du refuge, elle s'est [foulé] la cheville.|Спускаючись від гірського притулку, вона підвернула ногу.
g|Ces chaussures neuves m'ont donné des [ampoules] aux pieds.|Нові черевики натерли мені ноги до пухирів.
g|Pendant les vacances, oublie le travail et essaie de lâcher [prise].|У відпустці забудь про роботу й спробуй відпустити ситуацію.
g|En haute [saison], tous les gîtes sont complets.|У розпал сезону в усіх гостьових будинках немає місць.
d|Elle indique toujours le nord.|la boussole
d|Qui ne recule devant aucun danger.|intrépide
d|Un chemin étroit dans la nature.|le sentier
x|la corde, le piolet, le casque, *la plaie|La plaie — рана, решта — спорядження.
# B2|7|Преса, радіо, телебачення|L'actualité;La presse;La radio;Les chaînes d'information en continu
g|Le scandale fait la [une] de tous les journaux ce matin.|Сьогодні вранці скандал на перших шпальтах усіх газет.
g|La ministre a répondu aux journalistes lors d'une conférence de [presse].|Міністерка відповіла журналістам на пресконференції.
g|Nous sommes en [direct] de Marseille, où la tempête vient d'arriver.|Ми в прямому ефірі з Марселя, куди щойно дійшла буря.
g|Dans le métro, j'écoute un [podcast] sur l'histoire de l'art.|У метро я слухаю подкаст з історії мистецтва.
g|Elle [feuillette] une revue dans la salle d'attente.|Вона гортає журнал у приймальні.
d|Un journal qui paraît une fois par semaine.|l'hebdomadaire
d|L'interdiction de publier certaines informations.|la censure
d|Une nouvelle importante qu'un journaliste révèle avant tous les autres.|le scoop
x|l'auditeur, le téléspectateur, le lectorat, *le tirage|Le tirage — наклад, решта — ті, хто слухає, дивиться чи читає.
# B2|7|Фейки та плітки|La désinformation;Le bruit qui court;Lutter contre les fake news
g|Pour être sûr des faits, un bon journaliste doit [croiser] plusieurs sources.|Щоб упевнитися у фактах, добрий журналіст має звірити кілька джерел.
g|Ce site n'est pas [fiable] : il invente la moitié de ses articles.|Цьому сайту не можна довіряти: половину статей він вигадує.
g|Ils ne se parlaient plus à cause d'un simple [malentendu].|Вони не розмовляли через звичайне непорозуміння.
g|L'école doit aider les jeunes à développer leur [esprit] critique.|Школа має допомагати молоді розвивати критичне мислення.
g|L'actrice a publié un message pour [démentir] la rumeur de son divorce.|Акторка опублікувала допис, щоб спростувати чутки про своє розлучення.
d|Une fausse nouvelle inventée pour faire une blague.|le canular
d|Une histoire étrange que beaucoup de gens répètent comme si elle était vraie.|la légende urbaine
d|Un plan secret de plusieurs personnes contre quelqu'un.|le complot
x|filtrer les infos, contrôler les sources, hiérarchiser les infos, *propager une rumeur|Propager une rumeur — поширювати чутку, решта — способи не дати себе обдурити.
# B2|8|Тіло і зовнішність|Le squelette;Les organes;Les fonctions corporelles;La tête;La chirurgie esthétique;L'aspect physique
g|Quand il n'est pas d'accord, il fronce les [sourcils].|Коли він не згоден, то хмурить брови.
g|En plein cours, nous avons été pris d'un [fou] rire.|Посеред уроку на нас напав нестримний сміх.
g|« Quelle est votre [pointure] ? — Je chausse du 39. »|«Який у вас розмір взуття?» — «Тридцять дев'ятий».
g|La fumée du tabac abîme les [poumons].|Тютюновий дим шкодить легеням.
g|Elle manque de [confiance] en elle et n'ose pas parler en public.|Їй бракує впевненості в собі, і вона не наважується виступати на людях.
d|La marque qui reste sur la peau après une blessure.|la cicatrice
d|Il bat et fait circuler le sang dans tout le corps.|le cœur
d|La partie arrière du cou.|la nuque
x|la rotule, la phalange, le tibia, *la paupière|La paupière — повіка, решта — кістки.
# B2|8|У лікаря|L'état de santé;Soigner;La maladie;Les pathologies;Les symptômes;Le traitement;Les blessures
g|Le médecin m'a [prescrit] des antibiotiques pour une semaine.|Лікар виписав мені антибіотики на тиждень.
g|J'ai le [vertige] dès que je monte sur une échelle.|Щойно стаю на драбину, мені паморочиться в голові.
g|À cause de la chaleur, une passagère a fait un [malaise] dans le métro.|Через спеку пасажирці стало зле в метро.
g|L'infirmière m'a pris la [tension] : 12/8, tout va bien.|Медсестра поміряла мені тиск: 120 на 80, усе гаразд.
g|Étalez cette [pommade] sur la brûlure deux fois par jour.|Наносьте цю мазь на опік двічі на день.
d|Un très fort mal de tête.|la migraine
d|Une infection qui fait très mal à la gorge.|l'angine
d|Une image des os prise à l'hôpital.|la radiographie
x|la coupure, la fracture, l'entorse, *la gélule|La gélule — капсула, решта — травми.
# B2|9|Житло і спільний простір|Les lieux;L'habitat;L'hospitalité;Le vivre-ensemble;Les classes sociales;Les espaces de partage;La participation sociale;Les tiers lieux;L'habitat partagé
g|Pour ce studio, le [loyer] est de six cents euros par mois.|Оренда цієї студії коштує шістсот євро на місяць.
g|Des amis m'ont [hébergé] une semaine, le temps de trouver un appartement.|Друзі прихистили мене на тиждень, поки я шукав квартиру.
g|C'est une association à but non [lucratif] : elle ne cherche pas à gagner d'argent.|Це неприбуткова організація: вона не прагне заробляти.
g|L'escalier et le hall font partie des [parties] communes de l'immeuble.|Сходи й хол належать до спільних приміщень будинку.
g|Entre les plus riches et les plus pauvres, le [fossé] se creuse.|Прірва між найбагатшими й найбіднішими глибшає.
d|Le fait d'habiter à plusieurs dans un appartement pour partager les frais.|la colocation
d|La pièce où l'on lave le linge.|la buanderie
d|Un citadin qui s'est installé à la campagne.|le néorural
x|le plafond, le plancher, le toit, *le scrutin|Le scrutin — голосування, решта — частини будинку.
# B2|9|Кількість, міри, документи|Les quantités précises;Calculer;La quantité approximative;L'abondance;La pénurie;Les mesures;La naturalisation
g|Dix [divisé] par deux égale cinq.|Десять поділити на два дорівнює п'ять.
g|Juste une [goutte] de lait dans mon café, s'il vous plaît.|Лише краплинку молока в каву, будь ласка.
g|Une [dizaine] de personnes attendaient, neuf ou onze peut-être.|Чекало з десяток людей, може, дев'ять чи одинадцять.
g|Les hôpitaux font face à une grave [pénurie] de médicaments.|Лікарням гостро бракує ліків.
g|Pour votre dossier, il faut un acte de [naissance] récent.|До вашої справи потрібне нещодавно видане свідоцтво про народження.
d|Une période de dix ans.|la décennie
d|Mille kilos.|la tonne
d|La situation de quelqu'un qui a dû quitter son pays et vit loin de lui.|l'exil
x|la foule, la masse, la kyrielle, *la privation|La privation — нестача, позбавлення, решта означає велику кількість.
# B2|10|Багатство мови|Les registres de langue;La richesse linguistique;Les mots-valises;Les accents;Le bilinguisme;L'écriture inclusive;L'orthographe
g|« Poser un lapin à quelqu'un » est une expression [idiomatique].|«Poser un lapin à quelqu'un» — це ідіома.
g|Elle vit à Paris depuis vingt ans, mais elle a gardé l'[accent] du Sud.|Вона живе в Парижі двадцять років, але зберегла південну вимову.
g|Il y a une [faute] d'orthographe dans ton message : « beaucoup » prend un p.|У твоєму повідомленні орфографічна помилка: у слові «beaucoup» пишеться p.
g|« Content » et « heureux » sont des [synonymes].|«Content» і «heureux» — синоніми.
g|Ne me raconte pas la fin, tu vas me [divulgâcher] le film !|Не розповідай мені кінцівку, ти зіпсуєш мені фільм!
d|Un mot qui vient d'être créé.|le néologisme
d|Un exercice où l'on écrit un texte lu à voix haute.|la dictée
d|Une façon de parler qui inverse les syllabes des mots.|le verlan
x|le mépris, le rejet, la xénophobie, *la nuance|La nuance — відтінок, решта — вороже ставлення.
# B2|10|Мистецтво переконувати|Structurer son propos;L'éloquence;Développer une idée
g|L'[accroche] doit donner envie d'écouter la suite du discours.|Вступна фраза має викликати бажання слухати далі.
g|La prise de [parole] en public me stresse beaucoup.|Публічні виступи — великий стрес для мене.
g|Ton argument est faible : il faut l'[étayer] avec des chiffres.|Твій аргумент слабкий: його треба підкріпити цифрами.
g|Je n'ai pas compris la question, pouvez-vous la [reformuler] ?|Я не зрозумів запитання, можете поставити його інакше?
g|Écris d'abord ton texte au [brouillon], tu le recopieras au propre ensuite.|Спершу напиши текст на чернетці, а потім перепишеш начисто.
d|Une petite histoire vraie, amusante ou curieuse.|l'anecdote
d|La dernière partie d'un exposé.|la conclusion
d|La personne qui prononce un discours.|l'orateur
x|l'introduction, la problématique, la transition, *l'éloquence|L'éloquence — красномовство, решта — складники виступу.
# B2|11|Технології та космос|Le progrès;Les nouvelles technologies;La conquête spatiale;Au fil des documents
g|La [fusée] a décollé hier soir avec trois astronautes à bord.|Учора ввечері ракета злетіла з трьома астронавтами на борту.
g|Mon téléphone se déverrouille grâce à la reconnaissance [faciale].|Мій телефон розблоковується за допомогою розпізнавання обличчя.
g|Le satellite a été placé en [orbite] autour de la Terre.|Супутник вивели на орбіту навколо Землі.
g|Le robot a [prélevé] un peu de sol martien pour l'analyser.|Робот узяв трохи марсіанського ґрунту на аналіз.
g|Huit cents internautes ont payé ce projet grâce au financement [participatif].|Цей проєкт оплатили вісімсот користувачів інтернету завдяки краудфандингу.
d|Un petit appareil volant sans pilote.|le drone
d|Une machine qui fabrique des objets couche par couche.|l'imprimante 3D
d|Le choc entre deux objets en mouvement.|la collision
x|l'algorithme, la robotique, l'intelligence artificielle, *la récolte|La récolte — урожай, решта — технології.
# B2|11|Клімат і зміни|Le changement climatique;Changer, le changement;L'amélioration;L'aggravation;L'augmentation;La diminution;La couleur;Le changement d'état;L'absence de changement
g|Il n'a pas plu depuis trois mois : la [sécheresse] inquiète les agriculteurs.|Дощу не було три місяці: посуха непокоїть фермерів.
g|La [fonte] des glaces fait monter le niveau de la mer.|Через танення льодовиків піднімається рівень моря.
g|En automne, les feuilles [jaunissent] avant de tomber.|Восени листя жовкне, а потім опадає.|jaunir
g|Le vent et le soleil sont des sources d'énergies [renouvelables].|Вітер і сонце — джерела відновлюваної енергії.
g|Il faut trouver un [équilibre] entre l'économie et la protection de la nature.|Треба знайти рівновагу між економікою та захистом природи.
d|L'eau d'un fleuve envahit les rues et les maisons.|l'inondation
d|Le fait de devenir plus court.|le raccourcissement
d|Le passage de l'eau à l'état de vapeur.|l'évaporation
x|la hausse, l'accroissement, l'expansion, *la baisse|La baisse — зниження, решта — зростання.
# B2|12|Світ мистецтва|Le monde de l'art;Les pratiques artistiques;L'appréciation positive;L'appréciation négative;La littérature;Au fil des documents
g|Ce tableau a été vendu aux [enchères] pour deux millions d'euros.|Цю картину продали на аукціоні за два мільйони євро.
g|Il n'a jamais pris de cours de dessin : c'est un [autodidacte].|Він ніколи не вчився малювати на курсах: він самоук.
g|La galerie nous invite au [vernissage] de l'exposition, jeudi à 18 heures.|Галерея запрошує нас на відкриття виставки в четвер о 18-й.
g|L'[intrigue] du roman est si compliquée que je m'y suis perdu.|Сюжет роману такий складний, що я в ньому заплутався.
g|Longtemps [méconnue], cette peintre est aujourd'hui exposée partout.|Цю художницю довго не знали, а нині її виставляють усюди.
d|Une grande peinture réalisée directement sur un mur.|la fresque
d|Tout ce que les voleurs ont emporté.|le butin
d|Il surveille un musée ou un magasin.|le vigile
x|l'aquarelle, la sculpture, la photographie, *l'ordonnance|L'ordonnance — рецепт лікаря, решта — види мистецтва.
# B2|12|Почуття та емоції|La colère;L'énervement;L'inquiétude;La gêne;La joie;La surprise;La tristesse;Exprimer ses sentiments et ses émotions
g|Ne te fais pas de [souci] : tout va bien se passer.|Не хвилюйся: усе буде добре.
g|Elle s'est [emportée] contre son frère et a claqué la porte.|Вона розлютилася на брата й грюкнула дверима.|s'emporter
g|En regardant ses photos d'enfance, il ressent de la [nostalgie].|Коли він дивиться на дитячі фотографії, його охоплює ностальгія.
g|À mon grand [étonnement], il a accepté tout de suite.|На мій превеликий подив, він одразу погодився.
g|Après une heure de yoga, elle se sent [apaisée] et dort mieux.|Після години йоги вона почувається спокійною і краще спить.
d|Une colère très violente.|la fureur
d|Ressentir et montrer une très grande joie.|jubiler
d|Le sentiment de quelqu'un qui a peur de ce qui pourrait arriver.|l'inquiétude
x|la mélancolie, la peine, la détresse, *la bonne humeur|La bonne humeur — гарний настрій, решта — смуток.
`.trim().split('\n# ').map((block, i) => {
  const [head, ...rows] = block.replace(/^# /, '').split('\n'), [level, unit, title, themes] = head.split('|');
  const of = k => rows.filter(r => r.startsWith(k + '|')).map(r => r.slice(2).split('|'));
  return {id: level + '-' + i, level, unit: +unit, title, themes: themes.split(';'),
    gaps: of('g').map(([s, ua, fr]) => { const m = s.match(/^([^]*)\[([^\]]+)\]([^]*)$/); return {before: m[1], answer: m[2], after: m[3], ua, fr}; }),
    defs: of('d').map(([text, answer, fr]) => ({text, answer, fr})),
    odd: of('x').map(([list, why]) => { const w = list.split(', '); return {words: w.map(x => x.replace('*', '')), odd: w.find(x => x[0] === '*').slice(1), why}; })};
});
