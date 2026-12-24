import {adultTopic,type TopicCard,type TopicGame,type TopicId,type Intensity,type Quality} from "./party-topic-engine.ts";
import {type EditorialRatings,scoreEditorial,assertEditorialRatings,passesEditorialThreshold} from "./party-topic-editorial.ts";
/** Batch17: distinct authored Caption, Telephone, Who, Flag, Five Seconds and Charades prompts.
 * Caption describes explicitly imaginary scenes (no media claim); drawing and acting prompts stay non-graphic.
 * Adult is opt-in fictional, voluntary party content with free skip. Ratings preserve weaker holdouts.
 */
const data=`
b17-ca-001|caption|2|work,humor|4555545|Воображаемый кадр: бухгалтер держит калькулятор как букет перед пустым стулом.
b17-ca-002|caption|2|cars,absurd|4555545|Воображаемый кадр: сотрудник автомойки в халате хирурга осматривает игрушечный трактор.
b17-ca-003|caption|2|students,cringe|4555545|Воображаемый кадр: на защите диплома студент предъявляет комиссии огромный чек за шаурму.
b17-ca-004|caption|1|newYear,humor|4555545|Воображаемый кадр: снеговик помогает соседу вытолкнуть застрявшие сани.
b17-ca-005|caption|2|money,stupid|4555545|Воображаемый кадр: касса самообслуживания принимает оплату фасолью; у покупателя мешок.
b17-ca-006|caption|2|socialMedia,cringe|4555545|Воображаемый кадр: блогер снимает обзор на собственную пустую полку.
b17-ca-007|caption|2|friendship,humor|4555545|Воображаемый кадр: компания торжественно вешает портрет друга на дверцу холодильника.
b17-ca-008|caption|1|parents,humor|4555545|Воображаемый кадр: мама вытаскивает из школьного рюкзака целый батон и половник.
b17-ca-009|caption|3|darkHumor,absurd|4555545|Воображаемый кадр: на поминках сломанного тостера две булки в черных галстуках.
b17-ca-010|caption|2|parties,humor|4555545|Воображаемый кадр: в караоке парень поёт в пульт от кондиционера.
b17-ca-011|caption|2|roast,stupid|4555545|Воображаемый кадр: на пьедестале победителя стоит пакет с мусором и медалью.
b17-ca-012|caption|2|love,greenFlags|3445443|Воображаемый кадр: два зонта укрывают одну промокшую курьерскую сумку.
b17-ca-013|caption|2|nonsense,absurd|4555545|Воображаемый кадр: лифт открывается, внутри кассир и очередь гусей.
b17-ca-014|caption|2|reputation,opinion|4555545|Воображаемый кадр: депутат дворовых котов даёт пресс-конференцию у песочницы.
b17-ca-015|caption|1|childhood,family|4555545|Воображаемый кадр: в детском саду плюшевый крокодил получает грамоту за дисциплину.
b17-ca-016|caption|2|chats,humor|4555545|Воображаемый кадр: человек торжественно печатает «ок» на клавиатуре размером со стол.
b17-ca-017|caption|2|work,stupid|4555545|Воображаемый кадр: в офисе табличка «Занято» висит на единственном цветочном горшке.
b17-ca-018|caption|2|cars,cringe|4555545|Воображаемый кадр: красная ковровая дорожка тянется от маршрутки до шиномонтажа.
b17-ca-019|caption|1|family,humor|3445443|Воображаемый кадр: человек ест суп.
b17-ca-020|caption|2|money,humor|4555545|Воображаемый кадр: на коробке с пустыми карманами бирка «лимитированная коллекция».
b17-ca-021|caption|2|newYear,stupid|4555545|Воображаемый кадр: на ёлке вместо шаров аккуратно развешаны ключи от всех квартир.
b17-ca-022|caption|2|students,humor|3445443|Воображаемый кадр: студент в мантии магистра стрижёт ногти статуе ректора.
b17-ca-023|caption|4|adult,adultExes,awkwardConfession|4555545|Воображаемый кадр: на гаражной распродаже коробка «Подарки бывшего» и аукционный молоток.
b17-ca-024|caption|4|adult,adultFlirt,badDate|4555545|Воображаемый кадр: в ресторане ухажёр вручает собеседнику цветок в горшке с ценником.
b17-ca-025|caption|5|adult,bawdy,dirtyHumor|4555555|Воображаемый кадр: розовые трусы торжественно открывают ножницами как новый торговый центр.
b17-ca-026|caption|4|adult,adultChats,adultCrush|4555545|Воображаемый кадр: огромная кнопка «Отменить отправку» привязана к запястью влюблённого.
b17-ca-027|caption|4|adult,adultJealousy,adultRedFlags|4555545|Воображаемый кадр: на свидании между двумя людьми третий стул с табличкой «Ревность».
b17-ca-028|caption|5|adult,intimateSecrets,doNotTell|4555555|Воображаемый кадр: в спальне пижамный секретный агент запечатывает конверт со значком губ.
b17-ca-029|caption|4|adult,adultCheating,adultChats|4555545|Воображаемый кадр: герою мыльной оперы вручают приз за второй календарь свиданий.
b17-ca-030|caption|5|adult,uncensored,dirtyHumor|4555555|Воображаемый кадр: у роскошной ванной висит табличка «Бельё высохло, совесть нет».
b17-ca-031|caption|4|adult,adultCrush,adultFlirt|4555545|Воображаемый кадр: на столике двое склеили соломинки в форме вопросительного знака.
b17-ca-032|caption|4|adult,badDate,adultRedFlags|4555545|Воображаемый кадр: собеседник на свидании раскладывает презентацию «Мои бывшие: ошибки отбора».
b17-ca-033|caption|5|adult,midnight,afterDark|4555555|Воображаемый кадр: консьерж ночного отеля вручает взрослой паре табличку «Тихо, романтика».
b17-ca-034|caption|4|adult,awkwardConfession,adultChats|4555545|Воображаемый кадр: человек надевает каску перед открытием сообщения от бывшей симпатии.
b17-ca-035|caption|5|adult,bawdy,intimateSecrets|4555555|Воображаемый кадр: возле двуспальной кровати лежит инструкция по сборке и знак «Словами проще».
b17-ca-036|caption|4|adult,adultExes,adultJealousy|4555545|Воображаемый кадр: в витрине бывшие кольца лежат рядом с трофеями за «выживание».
b17-ca-037|caption|5|adult,dirtyHumor,noBrakes|4555555|Воображаемый кадр: гигантский кружевной лифчик развевается на флагштоке игрушечной крепости.
b17-ca-038|caption|4|adult,adultRedFlags,badDate|4555545|Воображаемый кадр: на свидании человек принёс чемодан с надписью «Эмоциональный багаж».
b17-ca-039|caption|5|adult,afterDark,adultFlirt|4555555|Воображаемый кадр: на барной стойке два меню с названиями «Ещё увидимся» и «Не обещаю».
b17-ca-040|caption|4|adult,adultChats,adultCrush|3445443|Воображаемый кадр: взрослый читает переписку на телефоне.
b17-ca-041|caption|5|adult,midnight,dirtyHumor|4555555|Воображаемый кадр: в ночном отеле халат и кружевные трусы висят на знаке «Ремонт».
b17-ca-042|caption|4|adult,badDate,awkwardConfession|4555545|Воображаемый кадр: на романтическом столе свеча в банке из-под майонеза и салфетка с извинением.
b17-ca-043|caption|5|adult,bawdy,uncensored|4555555|Воображаемый кадр: упаковка парных пижам выставлена в музее под табличкой «Улики».
b17-ca-044|caption|4|adult,adultExes,adultFlirt|4555545|Воображаемый кадр: два бывших партнёра на встрече случайно дарят друг другу одинаковые кружки «Свобода».
b17-ph-001|phone|2|work,humor|4555545|Секретарь прячет степлер в хлебе.
b17-ph-002|phone|2|cars,absurd|4555545|Трактор с крыльями садится на заправку.
b17-ph-003|phone|2|students,cringe|4555545|На экзамене лектор вынимает из шляпы шпаргалку.
b17-ph-004|phone|1|newYear,humor|4555545|Ёлка примеряет коньки.
b17-ph-005|phone|2|money,stupid|4555545|Копилка требует чек у банкомата.
b17-ph-006|phone|2|socialMedia,cringe|3445443|Улитка снимает обзор на скоростной интернет.
b17-ph-007|phone|2|friendship,humor|4555545|три друга тащат диван на воздушных шариках.
b17-ph-008|phone|1|parents,humor|4555545|Папа гладит пылесос вместо рубашки.
b17-ph-009|phone|3|darkHumor,absurd|4555545|Скелет просится на массаж спины.
b17-ph-010|phone|2|parties,humor|4555545|Диджей крутит две сковородки.
b17-ph-011|phone|2|roast,stupid|4555545|Победителю вручает диплом печальная картошка.
b17-ph-012|phone|2|love,greenFlags|4555545|Два краба делят одну варежку.
b17-ph-013|phone|2|nonsense,absurd|4555545|Енот ловит Wi-Fi с дуршлагом.
b17-ph-014|phone|2|reputation,opinion|4555545|Голубь выступает с трибуны перед воробьями.
b17-ph-015|phone|1|childhood,family|4555545|Кукла чинит игрушечный кран.
b17-ph-016|phone|2|chats,humor|4555545|Сова пишет письмо на длинном чеке.
b17-ph-017|phone|2|work,stupid|4555545|Курьер едет на коробке по лестнице.
b17-ph-018|phone|2|cars,cringe|4555545|Автомобиль примеряет зубные брекеты.
b17-ph-019|phone|1|family,humor|3445443|Два человека идут гулять.
b17-ph-020|phone|2|money,humor|4555545|Калькулятор купается в мелочи.
b17-ph-021|phone|2|newYear,stupid|4555545|Мандарин за рулём саней.
b17-ph-022|phone|2|students,humor|4555545|Динозавр дремлет за ноутбуком в аудитории.
b17-ph-023|phone|4|adult,adultExes,awkwardConfession|4555545|Бывший возвращает носки в подарочной упаковке.
b17-ph-024|phone|4|adult,adultFlirt,badDate|4555545|На свидании парень дарит букет из дуршлагов.
b17-ph-025|phone|5|adult,bawdy,dirtyHumor|4555555|Огромные трусы на вешалке парят над городом.
b17-ph-026|phone|4|adult,adultChats,adultCrush|4555545|Влюблённый целует открытку и сдувает чернила.
b17-ph-027|phone|4|adult,adultJealousy,adultRedFlags|4555545|Ревнивый персонаж заслоняет статую зонтом.
b17-ph-028|phone|5|adult,intimateSecrets,doNotTell|4555555|В сейфе спит плюшевое сердце в ночной рубашке.
b17-ph-029|phone|4|adult,adultCheating,adultChats|4555545|Герой романа балансирует между двумя календарями с сердечками.
b17-ph-030|phone|5|adult,uncensored,dirtyHumor|4555555|Банка «Гель для душа» в кружевном костюме.
b17-ph-031|phone|4|adult,adultCrush,adultFlirt|4555545|Влюблённый слон пишет признание на крошечной салфетке.
b17-ph-032|phone|4|adult,badDate,adultRedFlags|4555545|Ухажёр приносит на свидание свой портрет в раме.
b17-ph-033|phone|5|adult,midnight,afterDark|4555555|Ночной отель, консьерж в пижаме на самокате.
b17-ph-034|phone|4|adult,awkwardConfession,adultChats|4555545|Телефон в шлеме перед любовным признанием.
b17-ph-035|phone|5|adult,bawdy,dirtyHumor|4555555|Тапочки выталкивают коробку белья из шкафа.
b17-ph-036|phone|4|adult,adultExes,adultJealousy|4555545|Двое бывших делят коллекцию одиноких тапок.
b17-ph-037|phone|5|adult,dirtyHumor,noBrakes|4555555|Розовый бюстгальтер работает парашютом для куклы.
b17-ph-038|phone|4|adult,adultRedFlags,badDate|4555545|На первом свидании человек выкатывает трон.
b17-ph-039|phone|5|adult,afterDark,adultFlirt|3445443|Два фонаря флиртуют через балкон.
b17-ph-040|phone|4|adult,adultChats,adultCrush|3445443|Человек отправляет сердечко.
b17-ph-041|phone|5|adult,midnight,dirtyHumor|4555555|Ночной халат сбегает из прачечной в ботинках.
b17-ph-042|phone|4|adult,badDate,awkwardConfession|4555545|На свидании два стула повернулись спинками.
b17-ph-043|phone|5|adult,bawdy,uncensored|4555555|Пижамы дерутся подушками на сушилке.
b17-ph-044|phone|4|adult,adultExes,adultFlirt|4555545|Бывшие партнёры несут друг другу торты с горящими свечами.
b17-wh-001|who|2|work,humor|4555545|Кто из нас на онлайн-собеседовании случайно выглянет из ванной?
b17-wh-002|who|2|cars,absurd|4555545|Кто придумает имя своей запаске и будет с ней советоваться?
b17-wh-003|who|2|students,cringe|4555545|Кто спросит преподавателя, можно ли защитить курсовую голосовым?
b17-wh-004|who|1|newYear,humor|4555545|Кто после курантов устроит допрос, где пропала вторая гирлянда?
b17-wh-005|who|2|money,stupid|3445443|Кто возьмёт скидочную карту магазина вместо пропуска на работу?
b17-wh-006|who|2|socialMedia,cringe|4555545|Кто выложит сторис о цифровом детоксе с пятнадцатью хэштегами?
b17-wh-007|who|2|friendship,humor|4555545|Кто на спор выучит любимый заказ друга наизусть?
b17-wh-008|who|1|parents,humor|4555545|Кто объяснит маме, что облако с фотографиями не зависит от погоды?
b17-wh-009|who|3|darkHumor,absurd|4555545|Кто составит некролог на день, когда у него сломается будильник?
b17-wh-010|who|2|parties,humor|4555545|Кто назначит себя фотографом тусовки и снимет только тарелки?
b17-wh-011|who|2|roast,stupid|4555545|Кто выиграет конкурс отговорок, даже опоздав на сам конкурс?
b17-wh-012|who|2|love,greenFlags|4555545|Кто заметит, что друг замёрз, раньше самого друга?
b17-wh-013|who|2|nonsense,absurd|4555545|Кто запишет домашнее растение на курсы ораторского мастерства?
b17-wh-014|who|2|reputation,opinion|4555545|Кто потребует торжественную церемонию за один вымытый противень?
b17-wh-015|who|1|childhood,family|4555545|Кто на семейной прогулке первым полезет на детскую карусель?
b17-wh-016|who|2|chats,humor|4555545|Кто напишет в чат «у кого мой телефон?», держа его в руках?
b17-wh-017|who|2|work,stupid|4555545|Кто на работе устроит совещание о том, где взять чайные ложки?
b17-wh-018|who|2|cars,cringe|4555545|Кто починит держатель телефона и объявит, что восстановил автомобиль?
b17-wh-019|who|1|family,humor|3445443|Кто чаще смотрит телевизор?
b17-wh-020|who|2|money,humor|4555545|Кто попросит рассрочку на праздничную открытку из конверта?
b17-wh-021|who|2|newYear,stupid|4555545|Кто в январе подарит соседу ёлочную игрушку на знак «не забудь»?
b17-wh-022|who|2|students,humor|4555545|Кто попросит зачёт за самый красивый студенческий билет?
b17-wh-023|who|4|adult,adultExes,awkwardConfession|4555545|Кто принесёт на встречу с бывшим список возвращаемых контейнеров?
b17-wh-024|who|4|adult,adultFlirt,badDate|4555545|Кто начнёт флирт с вопроса о гарантийном сроке отношений?
b17-wh-025|who|5|adult,bawdy,dirtyHumor|4555555|Кто случайно купит комплект белья на семейную фотосессию и сделает вид, что так надо?
b17-wh-026|who|4|adult,adultChats,adultCrush|4555545|Кто запишет влюблённой симпатии голосовое и на фоне прозвучит: «Да отправляй уже»?
b17-wh-027|who|4|adult,adultJealousy,adultRedFlags|4555545|Кто превратит один невинный взгляд официанта в трёхтомный роман?
b17-wh-028|who|5|adult,intimateSecrets,doNotTell|4555555|Кто зашифрует любовное письмо как рецепт борща и сам забудет ключ?
b17-wh-029|who|4|adult,adultCheating,adultChats|4555545|Кто разоблачит измену вымышленного героя по одинаковым подарочным пакетам?
b17-wh-030|who|5|adult,uncensored,dirtyHumor|4555555|Кто мог бы продавать «трусы удачи» с сертификатом и гарантией возврата?
b17-wh-031|who|4|adult,adultCrush,adultFlirt|4555545|Кто после комплимента крякнет и забудет собственное имя?
b17-wh-032|who|4|adult,badDate,adultRedFlags|4555545|Кто на первом свидании покажет оценочный лист всех прошлых свиданий?
b17-wh-033|who|5|adult,midnight,afterDark|4555555|Кто в романтическом отеле принесёт на ресепшен карту лояльности пиццерии?
b17-wh-034|who|4|adult,awkwardConfession,adultChats|4555545|Кто в ответ на «скучаю» пришлёт расписание автобуса и непреднамеренно добьёт романтику?
b17-wh-035|who|5|adult,bawdy,intimateSecrets|4555555|Кто на романтический вечер подберёт плейлист с названием «Техническое обслуживание»?
b17-wh-036|who|4|adult,adultExes,adultJealousy|4555545|Кто после расставания устроит шуточный тендер на право оставить любимую кружку?
b17-wh-037|who|5|adult,dirtyHumor,noBrakes|4555555|Кто напечатает на парных трусах «Экземпляр 1» и «Экземпляр 2»?
b17-wh-038|who|4|adult,adultRedFlags,badDate|4555545|Кто на свидании вызовет такси, потому что собеседник назвал салат «контентом»?
b17-wh-039|who|5|adult,afterDark,adultFlirt|4555555|Кто на ночном свидании придумает себе должность «директор по флирту»?
b17-wh-040|who|4|adult,adultChats,adultCrush|3445443|Кто часто пишет человеку, который нравится?
b17-wh-041|who|5|adult,midnight,dirtyHumor|4555555|Кто в романтическом отеле начнёт сюжет «Обзор халата: ожидание и реальность»?
b17-wh-042|who|4|adult,badDate,awkwardConfession|4555545|Кто познакомится с человеком по ошибке и только за десертом поймёт, что перепутал стол?
b17-wh-043|who|5|adult,bawdy,uncensored|4555555|Кто мог бы открыть курсы чувственной походки в шерстяных носках?
b17-wh-044|who|4|adult,adultExes,adultFlirt|4555545|Кто при встрече с бывшей симпатией забудет, как её называл в телефоне?
b17-fl-001|flag|2|work,humor|4555545|Коллега приносит на каждое совещание пустой блокнот для декора. Нормально?
b17-fl-002|flag|2|cars,absurd|3445443|Друг включает аварийку в игрушечной машине, чтобы не будить кота. Нормально?
b17-fl-003|flag|2|students,cringe|4555545|Одногруппник отвечает «всё в облаке» и уходит с защиты. Какой флаг?
b17-fl-004|flag|1|newYear,humor|4555545|Друг на Новый год дарит всем одинаковые батарейки с разными бантиками.
b17-fl-005|flag|2|money,stupid|4555545|Друг считает расходы на подарки и выставляет счет за упаковочную ленту.
b17-fl-006|flag|2|socialMedia,cringe|4555545|На совместных фотках человек обрабатывает лицо только себе.
b17-fl-007|flag|2|friendship,humor|4555545|Друг заранее бронирует на вашем диване «своё место» на выходные.
b17-fl-008|flag|1|parents,humor|4555545|Родители на семейной встрече обсуждают холодильники вместо свадьбы.
b17-fl-009|flag|3|darkHumor,absurd|4555545|Друг заказал чёрную траурную ленту для умершего фикуса и требует минуту молчания.
b17-fl-010|flag|2|parties,humor|4555545|Хозяин вечеринки выставляет табличку «Я танцую только по записи».
b17-fl-011|flag|2|roast,stupid|4555545|Друг оценивает ваши анекдоты звездочками, как доставку.
b17-fl-012|flag|2|love,greenFlags|4555545|Партнёр помнит, какой чай ты не любишь, и меняет заказ заранее.
b17-fl-013|flag|2|nonsense,absurd|3445443|Сосед звонит после полуночи, чтобы убедиться, что барометр не грустит.
b17-fl-014|flag|2|reputation,opinion|4555545|Человек подписывает все свои кружки «официальный экземпляр».
b17-fl-015|flag|1|childhood,family|4555545|Папа хранит ваши детские рисунки в папке «важные документы».
b17-fl-016|flag|2|chats,humor|4555545|Друг ставит реакцию «огонь» на сообщение, что сломался чайник.
b17-fl-017|flag|2|work,stupid|4555545|Сотрудник отправляет напоминание «улыбнуться» в общий рабочий календарь.
b17-fl-018|flag|2|cars,cringe|4555545|Водитель даёт пассажирам анкету с оценкой посадки до начала поездки.
b17-fl-019|flag|1|family,humor|3445443|Друг любит сладкое.
b17-fl-020|flag|2|money,humor|3445443|Человек выставил на продажу тень от своего балкона.
b17-fl-021|flag|2|newYear,stupid|4555545|Гость приходит с пустой коробкой и дарит «пространство для желаний».
b17-fl-022|flag|2|students,humor|4555545|Одногруппник подписывает общую работу как «автор идеи купить бумагу».
b17-fl-023|flag|4|adult,adultExes,awkwardConfession|4555545|Взрослый хранит у себя расписание бывшего, потому что на обратной стороне рецепт.
b17-fl-024|flag|4|adult,adultFlirt,badDate|4555545|На свидании человек заранее объявляет две минуты на самопрезентацию партнёра.
b17-fl-025|flag|5|adult,bawdy,dirtyHumor|4555555|Партнёр отмечает романтический вечер подарком: бельё с надписью «Согласовано».
b17-fl-026|flag|4|adult,adultChats,adultCrush|4555545|После флирта человек присылает согласованную редакцию комплимента с исправлениями.
b17-fl-027|flag|4|adult,adultJealousy,adultRedFlags|4555545|Партнёр ревнует к знакомому, потому что тот придумал тебе удачный никнейм.
b17-fl-028|flag|5|adult,intimateSecrets,doNotTell|4555555|Взрослый предлагает хранить интимные записки в конверте с надписью «открывать только вместе».
b17-fl-029|flag|4|adult,adultCheating,adultChats|4555545|Герой выдуманного сериала ведёт двойную любовную переписку и забывает собственные псевдонимы.
b17-fl-030|flag|5|adult,uncensored,dirtyHumor|4555555|Партнёр дарит кружевную маску, а на этикетке написано «Защита от понедельника».
b17-fl-031|flag|4|adult,adultCrush,adultFlirt|4555545|Симпатия предлагает вместо букета вместе выбрать нелепые открытки.
b17-fl-032|flag|4|adult,badDate,adultRedFlags|4555545|Свидание превращается в демонстрацию всех дипломов и сертификатов.
b17-fl-033|flag|5|adult,midnight,adultFlirt|4555555|На ночном свидании партнёр устроил романтическую экскурсию по десяти ночным киоскам.
b17-fl-034|flag|4|adult,awkwardConfession,adultChats|4555545|Человек признаётся в симпатии, а следом присылает «это был черновик».
b17-fl-035|flag|5|adult,bawdy,intimateSecrets|4555555|Романтический подарок прячут в коробке от шуруповёрта, чтобы никого не смутить.
b17-fl-036|flag|4|adult,adultExes,adultJealousy|4555545|Бывший партнёр просит оставить любимую кружку «в совместной опеке».
b17-fl-037|flag|5|adult,dirtyHumor,noBrakes|4555555|Паре дарят парные халаты «Босс» и «Почти босс». Они меняются титулами каждый день.
b17-fl-038|flag|4|adult,adultRedFlags,badDate|4555545|На первом свидании человек попросил вручить ему звание «лучший вариант».
b17-fl-039|flag|5|adult,afterDark,adultFlirt|4555555|Флиртующий взрослый в ночном баре заказывает парный чай под названием «Химия».
b17-fl-040|flag|4|adult,adultChats,adultCrush|3445443|Взрослая симпатия долго не отвечает.
b17-fl-041|flag|5|adult,midnight,dirtyHumor|4555555|В отеле партнёр оформил номер как офис: табличка «Переговорная», два кресла и свечи.
b17-fl-042|flag|4|adult,badDate,awkwardConfession|4555545|На свидании человек честно признаётся, что выучил три шутки специально для него.
b17-fl-043|flag|5|adult,bawdy,uncensored|4555555|К годовщине партнёр дарит смешные пижамы и согласен отказаться от фотографии.
b17-fl-044|flag|4|adult,adultExes,adultFlirt|4555545|Бывший зовёт обсудить прошлое только в день распродажи совместно любимых пончиков.
b17-fi-001|five|2|work,humor|4555545|Назови три вещи, которыми прикрывают сон на работе.
b17-fi-002|five|2|cars,absurd|4555545|Назови три дурацких сувенира для приборной панели.
b17-fi-003|five|2|students,cringe|4555545|Назови три причины, почему конспект внезапно стал мокрым.
b17-fi-004|five|1|newYear,humor|4555545|Назови три вещи, которые в январе находят в ёлке.
b17-fi-005|five|2|money,stupid|4555545|Назови три покупки, которые не оправдывают сервисный сбор.
b17-fi-006|five|2|socialMedia,cringe|4555545|Назови три места, где самопрезентация выглядит нелепо.
b17-fi-007|five|2|friendship,humor|3445443|Назови три повода звонить другу с вопросом о кастрюле.
b17-fi-008|five|1|parents,humor|4555545|Назови три слова, которые мама скажет при виде беспорядка.
b17-fi-009|five|3|darkHumor,absurd|4555545|Назови три нелепых пункта завещания одинокой ложки.
b17-fi-010|five|2|parties,humor|4555545|Назови три предмета, которые можно выдать за микрофон.
b17-fi-011|five|2|roast,stupid|4555545|Назови три абсурдных звания для ленивого комментатора.
b17-fi-012|five|2|love,greenFlags|4555545|Назови три маленькие вещи, которые приятно сделать для друга.
b17-fi-013|five|2|nonsense,absurd|4555545|Назови три причины выгнать пингвина из библиотеки.
b17-fi-014|five|2|reputation,opinion|3445443|Назови три профессии для человека, который спорит с вывесками.
b17-fi-015|five|1|childhood,family|4555545|Назови три игрушки, которые внезапно находят под диваном.
b17-fi-016|five|2|chats,humor|4555545|Назови три слова, которые портят торжественное голосовое.
b17-fi-017|five|2|work,stupid|4555545|Назови три нелепых повода заказать новую канцелярскую печать.
b17-fi-018|five|2|cars,cringe|4555545|Назови три клички для автомобиля, который постоянно глохнет.
b17-fi-019|five|1|family,humor|3445443|Назови три овоща.
b17-fi-020|five|2|money,humor|4555545|Назови три вещи, которые смешно предлагать в аренду.
b17-fi-021|five|2|newYear,stupid|4555545|Назови три нелепых украшения на дверь в новогоднюю ночь.
b17-fi-022|five|2|students,humor|4555545|Назови три слова, которых студент боится в письме деканата.
b17-fi-023|five|4|adult,adultExes,awkwardConfession|4555545|Назови три странных предмета для торжественного возврата бывшему.
b17-fi-024|five|4|adult,adultFlirt,badDate|4555545|Назови три нелепых фразы для знакомства в очереди за пиццей.
b17-fi-025|five|5|adult,bawdy,dirtyHumor|4555555|Назови три идиотские надписи на подарочном белье.
b17-fi-026|five|4|adult,adultChats,adultCrush|4555545|Назови три слова, от которых признание звучит как бухгалтерский отчёт.
b17-fi-027|five|4|adult,adultJealousy,adultRedFlags|4555545|Назови три смешных повода ревновать к домашнему коту.
b17-fi-028|five|5|adult,intimateSecrets,bawdy|4555555|Назови три нелепые наклейки для коробки интимных подарков.
b17-fi-029|five|4|adult,adultCheating,adultChats|4555545|Назови три предмета, которые выдадут выдуманного двоежёнца.
b17-fi-030|five|5|adult,uncensored,dirtyHumor|4555555|Назови три абсурдных названия ночной пижамной коллекции.
b17-fi-031|five|4|adult,adultCrush,adultFlirt|4555545|Назови три нелепых комплимента человеку в толстых варежках.
b17-fi-032|five|4|adult,badDate,adultRedFlags|4555545|Назови три вещи, ради которых свидание отменят еще до десерта.
b17-fi-033|five|5|adult,midnight,afterDark|4555555|Назови три неуместные вещи на стене романтического номера.
b17-fi-034|five|4|adult,awkwardConfession,adultChats|4555545|Назови три фразы, которыми нелепо закончить любовное письмо.
b17-fi-035|five|5|adult,bawdy,intimateSecrets|4555555|Назови три предмета, которые громко упадут на романтическом вечере.
b17-fi-036|five|4|adult,adultExes,adultJealousy|4555545|Назови три смешных причины завидовать новому питомцу бывшего.
b17-fi-037|five|5|adult,dirtyHumor,noBrakes|4555555|Назови три профессии, которым нелепо рекламировать кружевные трусы.
b17-fi-038|five|4|adult,adultRedFlags,badDate|4555545|Назови три раздражающих вопроса анкеты знакомств.
b17-fi-039|five|5|adult,afterDark,adultFlirt|4555555|Назови три способа испортить загадочный образ на ночном свидании.
b17-fi-040|five|4|adult,adultChats,adultCrush|3445443|Назови три комплимента симпатии.
b17-fi-041|five|5|adult,midnight,afterDark|4555555|Назови три смешных блюда для романтического ужина в три утра.
b17-fi-042|five|4|adult,badDate,awkwardConfession|4555545|Назови три предмета, которые странно достать из кармана на свидании.
b17-fi-043|five|5|adult,bawdy,uncensored|4555555|Назови три названия бренда белья, которые рассмешат пару.
b17-fi-044|five|4|adult,adultExes,adultFlirt|4555545|Назови три неудачных подарка бывшему на годовщину расставания.
b17-ch-001|charades|2|work,humor|4555545|Застрявший принтер
b17-ch-002|charades|2|cars,absurd|4555545|Убегающая запаска
b17-ch-003|charades|2|students,cringe|4555545|Потерянная шпаргалка
b17-ch-004|charades|1|newYear,humor|4555545|Танцующая гирлянда
b17-ch-005|charades|2|money,stupid|4555545|Жадный банкомат
b17-ch-006|charades|2|socialMedia,cringe|3445443|Селфи с улиткой
b17-ch-007|charades|2|friendship,humor|4555545|Совместная сборка шкафа
b17-ch-008|charades|1|parents,humor|3445443|Папа меняет лампочку
b17-ch-009|charades|3|darkHumor,absurd|4555545|Скелет на йоге
b17-ch-010|charades|2|parties,humor|4555545|Караоке без микрофона
b17-ch-011|charades|2|roast,stupid|4555545|Король опозданий
b17-ch-012|charades|2|love,greenFlags|4555545|Поделиться последним пончиком
b17-ch-013|charades|2|nonsense,absurd|4555545|Жираф в лифте
b17-ch-014|charades|2|reputation,opinion|4555545|Самозваный дирижёр
b17-ch-015|charades|1|childhood,family|4555545|Кукла на качелях
b17-ch-016|charades|2|chats,humor|4555545|Спамящий телефон
b17-ch-017|charades|2|work,stupid|4555545|Перепутанные бейджики
b17-ch-018|charades|2|cars,cringe|4555545|Парковка на самокате
b17-ch-019|charades|1|family,humor|3445443|Обычная ходьба
b17-ch-020|charades|2|money,humor|4555545|Скупая копилка
b17-ch-021|charades|2|newYear,stupid|4555545|Сбежавший снеговик
b17-ch-022|charades|2|students,humor|4555545|Забытый пропуск
b17-ch-023|charades|4|adult,adultExes,awkwardConfession|4555545|Вручить бывшему тапки
b17-ch-024|charades|4|adult,adultFlirt,badDate|4555545|Споткнуться на свидании
b17-ch-025|charades|5|adult,bawdy,dirtyHumor|4555555|Огромные кружевные трусы
b17-ch-026|charades|4|adult,adultChats,adultCrush|3445443|Смущённый отправитель признания
b17-ch-027|charades|4|adult,adultJealousy,adultRedFlags|3445443|Ревновать к зеркалу
b17-ch-028|charades|5|adult,intimateSecrets,doNotTell|4555555|Запертая любовная записка
b17-ch-029|charades|4|adult,adultCheating,adultChats|3445443|Перепутать два романа
b17-ch-030|charades|5|adult,uncensored,dirtyHumor|4555555|Халат великана
b17-ch-031|charades|4|adult,adultFlirt,awkwardConfession|3445443|Поцеловать дверную ручку
b17-ch-032|charades|4|adult,badDate,adultRedFlags|4555545|Сбежать со свидания
b17-ch-033|charades|5|adult,midnight,afterDark|3445443|Ночной звонок симпатии
b17-ch-034|charades|4|adult,awkwardConfession,adultChats|3445443|Неловкое удалённое сообщение
b17-ch-035|charades|5|adult,bawdy,intimateSecrets|4555555|Спрятать кружевной подарок
b17-ch-036|charades|4|adult,adultExes,adultJealousy|3445443|Встреча двух бывших
b17-ch-037|charades|5|adult,dirtyHumor,noBrakes|4555555|Бюстгальтер как шапка
b17-ch-038|charades|4|adult,adultRedFlags,badDate|4555545|Ухажёр кланяется вазе
b17-ch-039|charades|5|adult,afterDark,adultFlirt|3445443|Флиртующий сомнамбула
b17-ch-040|charades|4|adult,adultChats,adultCrush|3445443|Писать сердечко
b17-ch-041|charades|5|adult,midnight,dirtyHumor|4555555|Ночной халат наоборот
b17-ch-042|charades|4|adult,badDate,awkwardConfession|4555545|Свидание с манекеном
b17-ch-043|charades|5|adult,bawdy,uncensored|4555555|Подиум в пижаме
b17-ch-044|charades|4|adult,adultExes,adultFlirt|4555545|Бывший дарит кактус
`.trim();
function parse(line:string):TopicCard & {editorial:EditorialRatings; editorialScore:number}{
 const [id,g,lv,tag,score,prompt,extra,...unknown]=line.split("|");
 if(unknown.some(Boolean)||!/^b17-[a-z]{2}-\d{3}$/.test(id)||!prompt||! /^[1-5]{7}$/.test(score))throw Error("Invalid authored row "+id);
 const game=g as TopicGame,topics=tag.split(",") as TopicId[],intensity=Number(lv) as Intensity;
 const [emotional,category,originality,relevance,natural,clarity,replay]=[...score].map(Number);
 const editorial={emotional,category,originality,relevance,natural,clarity,replay};assertEditorialRatings(editorial);
 const quality:Quality={interest:replay,originality,emotionalReaction:emotional,relevance,naturalness:natural};
 const base={id,game,prompt,topics,intensity,adult:topics.some(adultTopic),quality,editorial,editorialScore:scoreEditorial(editorial)};
 if(game==="spy")return {...base,roles:extra.split("^")};
 if(game==="imposter")return {...base,pair:extra.split("^") as [string,string]};
 if(extra?.trim())throw Error("Unexpected payload "+id);return base;
}
export const PARTY_TOPIC_BATCH_17=data.split("\n").map(parse);
export const PARTY_TOPIC_BATCH_17_CANDIDATES=PARTY_TOPIC_BATCH_17.filter(x=>passesEditorialThreshold(x.editorial));
