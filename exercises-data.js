/* ============================================================
   Вправи до сторінок «Vocabulaire» Édito A2 і B1: ті самі теми й типи завдань,
   але речення та визначення власні.
   # рівень|юніт|назва|теми карток (для A2 — назва теми, для B1 — теми через ;)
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
`.trim().split('\n# ').map((block, i) => {
  const [head, ...rows] = block.replace(/^# /, '').split('\n'), [level, unit, title, themes] = head.split('|');
  const of = k => rows.filter(r => r.startsWith(k + '|')).map(r => r.slice(2).split('|'));
  return {id: level + '-' + i, level, unit: +unit, title, themes: themes.split(';'),
    gaps: of('g').map(([s, ua, fr]) => { const m = s.match(/^([^]*)\[([^\]]+)\]([^]*)$/); return {before: m[1], answer: m[2], after: m[3], ua, fr}; }),
    defs: of('d').map(([text, answer, fr]) => ({text, answer, fr})),
    odd: of('x').map(([list, why]) => { const w = list.split(', '); return {words: w.map(x => x.replace('*', '')), odd: w.find(x => x[0] === '*').slice(1), why}; })};
});
