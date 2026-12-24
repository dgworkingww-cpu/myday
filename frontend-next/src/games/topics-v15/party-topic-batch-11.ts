import {adultTopic,type TopicCard,type TopicGame,type TopicId,type Intensity,type Quality} from "./party-topic-engine.ts";
import {type EditorialRatings,scoreEditorial,assertEditorialRatings,passesEditorialThreshold} from "./party-topic-editorial.ts";
/** Batch11: distinct playable party mechanics. Adult content voluntary, non-graphic,
 * no personal exposure, targeted slurs or coerced activity. No factual trend claims.
 * Auction uses game points only, not cash. Phone words are drawable starters, not assets.
 */
const data=`
b11-au-001|auction|2|humor,parties|4555545|Сколько домашних предметов могут стать призом в самом бесполезном конкурсе?
b11-au-002|auction|1|childhood,family|4455444|Сколько необычных материалов использовали дети для строительства шалашей?
b11-au-003|auction|3|work,roast|4555545|Сколько бессмысленных должностей в офисе придумаешь за 20 секунд?
b11-au-004|auction|2|cars,stupid|4555545|Сколько странных причин дать машине отдохнуть на парковке назовёшь?
b11-au-005|auction|2|students,cringe|4555545|Сколько предметов легко принять за шпаргалку, хотя это обычные вещи?
b11-au-006|auction|1|newYear,humor|4555545|Сколько несуразных предметов можно прислать Деду Морозу вместо письма?
b11-au-007|auction|2|money,humor|4555545|Сколько вариантов «вложить деньги в воздух» сможешь смешно объяснить?
b11-au-008|auction|3|chats,secondhand|4555545|Сколько коротких сообщений делают обычную переписку подозрительной?
b11-au-009|auction|1|friendship,humor|4555545|Сколько нелепых названий подойдут вашей команде по доставке пиццы?
b11-au-010|auction|2|socialMedia,cringe|4555545|Сколько бесполезных вещей можно эффектно рекламировать в блоге?
b11-au-011|auction|2|parents,humor|4455444|Сколько бытовых звуков заставят родителей спросить «ты там что делаешь»?
b11-au-012|auction|3|darkHumor,absurd|4555545|Сколько шуточных завещаний мог бы оставить сломанный телефон?
b11-au-013|auction|2|parties,stupid|4555545|Сколько способов встретить гостей без обычного «привет» придумаешь?
b11-au-014|auction|2|roast,stupid|4555545|Сколько нелепых способов заслужить премию «главный опоздун» назовёшь?
b11-au-015|auction|3|betrayal,ethics|4455444|Сколько признаков предательства выдаёт персонаж настолки, не произнося ни слова?
b11-au-016|auction|2|flirting,secretCrush|4555545|Сколько смешных поводов для разговора с человеком, который нравится, придумаешь?
b11-au-017|auction|2|exes,cringe|4555545|Сколько необычных причин обменяться с бывшим одной забытой вещью назовёшь?
b11-au-018|auction|3|nonsense,absurd|4555545|Сколько правдоподобных профессий для огромного говорящего голубя придумаешь?
b11-au-020|auction|3|provocations,hardcore|4555545|Сколько аргументов в пользу сна в одежде придумаешь в шуточном споре?
b11-au-021|auction|4|adult,adultChats,awkwardConfession|4555545|Сколько неловких автозамен могут превратить романтическую записку в рабочую заявку?
b11-au-022|auction|5|adult,bawdy,dirtyHumor|4555555|Сколько двусмысленных названий для простых дверных ручек сочинишь?
b11-au-023|auction|4|adult,badDate,adultFlirt|4555545|Сколько нелепых способов сказать «ты красиво выглядишь», не произнеся эти слова?
b11-au-024|auction|4|adult,adultExes,adultJealousy|4555545|Сколько мелких вещей бывшие могут шуточно предъявить друг другу как доказательство прежней любви?
b11-au-025|auction|5|adult,midnight,afterDark|4555555|Сколько причин объяснить консьержу, зачем пришёл домой в слишком нарядном халате, придумаешь?
b11-au-026|auction|4|adult,adultCheating,adultChats|4555545|Сколько перепутанных предметов может раскрыть двойную жизнь вымышленного ловеласа?
b11-au-027|auction|5|adult,uncensored,noBrakes|4555555|Сколько провокационных названий для воображаемой мастерской по пошиву трусов назовёшь?
b11-au-028|auction|4|adult,adultRedFlags,adultCrush|4555545|Сколько нелепых причин закончить первый флирт фразой «продолжим в другой раз»?
b11-au-029|auction|5|adult,intimateSecrets,doNotTell|4555555|Сколько безобидных упаковок подарков могли бы выглядеть как неприличные на кассе?
b11-au-030|auction|4|adult,adultFlirt,badDate|4555545|Сколько привычек на свидании похожи на поведение человека в службе поддержки?
b11-au-031|auction|5|adult,dirtyHumor,bawdy|4555555|Сколько названий ночного кафе можно придумать, чтобы в них слышался пошлый второй смысл?
b11-au-032|auction|4|adult,adultJealousy,adultRedFlags|4555545|Сколько самых смешных причин ревновать любимого к его распорядку дня назовёшь?
b11-au-033|auction|4|adult,adultChats,adultFlirt|4555545|Сколько романтических фраз будут звучать максимально подозрительно в комментарии к заказу?
b11-au-034|auction|5|adult,noBrakes,doNotTell|4555555|Сколько неловких причин вернуть вымышленный интимный подарок по гарантии придумаешь?
b11-au-035|auction|4|adult,adultExes,badDate|4555545|Сколько слов можно добавить к встрече с бывшими, чтобы она превратилась в собрание жильцов?
b11-au-036|auction|5|adult,dirtyHumor,afterDark|4555555|Сколько двусмысленных слоганов для ночного автобуса сочинишь?
b11-au-037|auction|4|adult,adultCrush,awkwardConfession|4555545|Сколько самых необычных случайностей может испортить момент признания в симпатии?
b11-au-038|auction|5|adult,bawdy,intimateSecrets|4555555|Сколько вымышленных моделей нижнего белья можно назвать как комплектации автомобилей?
b11-au-039|auction|4|adult,adultCheating,adultRedFlags|4555545|Сколько смешных вариантов финальной сцены фильма про неверного героя назовёшь?
b11-au-040|auction|5|adult,midnight,uncensored|4555555|Сколько фраз ночного бармена звучат как неприличное предложение, если вырвать их из разговора?
b11-wr-002|wrong|2|work,humor|4555545|Как называется перерыв, когда сотрудники едят в середине рабочего дня?|Обед
b11-wr-003|wrong|2|cars,stupid|4555545|Как называется крышка, под которой обычно находится двигатель легкового автомобиля?|Капот
b11-wr-005|wrong|1|newYear,humor|4555545|Какой головной убор обычно рисуют Деду Морозу?|Шапку
b11-wr-006|wrong|2|money,humor|4555545|В чём обычно хранят бумажные деньги в кармане?|В кошельке
b11-wr-007|wrong|2|chats,stupid|4555545|Что нужно нажать, чтобы отправить сообщение, а не оставить его черновиком?|Отправить
b11-wr-009|wrong|2|socialMedia,cringe|4555545|Как называют короткую электронную отметку одобрения под постом?|Лайк
b11-wr-011|wrong|3|darkHumor,absurd|4555545|Как называется торжественная речь на шуточных похоронах сломанного телефона?|Прощальная речь
b11-wr-012|wrong|2|parties,humor|4555545|Что делают под музыку ногами: танцуют или печатают?|Танцуют
b11-wr-013|wrong|2|roast,stupid|4555545|Как называют смешное подражание чужой манере речи?|Пародия
b11-wr-015|wrong|2|flirting,secretCrush|4555545|Что обычно дарят симпатии в букете: цветы или ключи для колёс?|Цветы
b11-wr-016|wrong|3|betrayal,ethics|4455444|Как называют того, кто перешёл на вражескую сторону в настолке?|Предатель
b11-wr-017|wrong|2|nonsense,absurd|4555545|Каким животным считается крокодил: рептилией или птицей?|Рептилией
b11-wr-019|wrong|3|provocations,hardcore|4555545|Как называют обмен противоположными мнениями: спор или стрижка?|Спор
b11-wr-020|wrong|2|reputation,humor|4555545|Что обычно подписывает знаменитость поклоннику: автограф или квитанцию за свет?|Автограф
b11-wr-021|wrong|4|adult,adultChats,awkwardConfession|4555545|Как называется электронное письмо с романтическим признанием?|Любовное письмо
b11-wr-022|wrong|5|adult,bawdy,dirtyHumor|4555555|Как называется застёжка на лифчике: крючок или карабин от рюкзака?|Крючок
b11-wr-025|wrong|5|adult,midnight,afterDark|4555555|Как называют человека у стойки ночного бара, который смешивает коктейли?|Бармен
b11-wr-026|wrong|4|adult,adultCheating,adultChats|4555545|Что называют придуманный рассказ, которым неверный герой прикрывает своё отсутствие?|Алиби
b11-wr-027|wrong|5|adult,uncensored,noBrakes|4555555|Как называют женскую одежду, утягивающую талию: корсет или каска?|Корсет
b11-wr-028|wrong|4|adult,adultRedFlags,adultCrush|4555545|Как называется неискренний комплимент, сказанный ради корысти?|Лесть
b11-wr-030|wrong|4|adult,adultFlirt,badDate|4555545|Как обычно называют романтическую песню под окном?|Серенада
b11-wr-031|wrong|5|adult,dirtyHumor,bawdy|4555555|Что надевают на глаза для декоративного образа в кабаре: маску или капюшон?|Маску
b11-wr-032|wrong|4|adult,adultJealousy,adultRedFlags|4555545|Как называется человек, которого считают соперником в любви?|Соперник
b11-wr-033|wrong|4|adult,adultChats,adultFlirt|4555545|Что означает смайлик с губами на конце флиртующего сообщения?|Поцелуй
b11-wr-036|wrong|5|adult,dirtyHumor,afterDark|4555555|Как называется публичное сценическое танцевальное представление с нарочито кокетливым стилем?|Бурлеск
b11-wr-037|wrong|4|adult,adultCrush,awkwardConfession|4555545|Как зовут известного в мифах стреляющего в сердца бога любви?|Купидон
b11-wr-038|wrong|5|adult,bawdy,intimateSecrets|4555555|Как называют лёгкий кружевной женский домашний халат для ночного отдыха?|Пеньюар
b11-wr-040|wrong|5|adult,midnight,uncensored|4555555|Как называется шляпа с высоким ровным верхом у ведущего кабаре?|Цилиндр
b11-sp-001|spy|1|family,childhood|4555545|Станция детской железной дороги|Машинист^Проводник^Пассажир^Кассир^Дежурный^Диспетчер
b11-sp-002|spy|2|work,humor|4555545|Типография небольших визиток|Печатник^Дизайнер^Заказчик^Резчик^Менеджер^Упаковщик
b11-sp-003|spy|2|cars,stupid|4555545|Шиномонтаж|Шиномонтажник^Мастер^Клиент^Кассир^Кладовщик^Администратор
b11-sp-004|spy|2|students,cringe|4555545|Студенческая научная конференция|Докладчик^Слушатель^Модератор^Секретарь^Руководитель^Техник
b11-sp-005|spy|1|newYear,humor|4555545|Цех производства ёлочных шаров|Стеклодув^Маляр^Упаковщик^Дизайнер^Мастер^Контролёр
b11-sp-006|spy|2|money,humor|4555545|Ярмарка винтажных вещей|Продавец^Коллекционер^Покупатель^Охранник^Организатор^Оценщик
b11-sp-007|spy|2|chats,stupid|4555545|Городской центр обработки жалоб|Оператор^Заявитель^Начальник^Юрист^Диспетчер^Проверяющий
b11-sp-008|spy|1|friendship,humor|4555545|Боулинг-клуб|Игрок^Администратор^Техник^Бармен^Кассир^Инструктор
b11-sp-009|spy|2|socialMedia,cringe|4555545|Площадка съёмок обзора посылок|Ведущий^Оператор^Гость^Монтажёр^Реквизитор^Продюсер
b11-sp-010|spy|1|parents,humor|4455444|Ателье срочного ремонта одежды|Портной^Клиент^Приёмщик^Дизайнер^Ученик^Администратор
b11-sp-011|spy|3|darkHumor,absurd|4555545|Выставка шуточных надгробий для старых гаджетов|Куратор^Дизайнер^Зритель^Реставратор^Экскурсовод^Охранник
b11-sp-012|spy|2|parties,humor|4555545|Репетиционная база гаражной группы|Барабанщик^Гитарист^Вокалист^Басист^Звукарь^Администратор
b11-sp-013|spy|2|roast,stupid|4555545|Площадка пародийного конкурса резюме|Ведущий^Конкурсант^Жюри^Оператор^Зритель^Редактор
b11-sp-014|spy|2|exes,cringe|4555545|Мастерская переделки обручальных колец|Ювелир^Клиент^Оценщик^Дизайнер^Кассир^Шлифовщик
b11-sp-015|spy|2|flirting,secretCrush|4555545|Школа приготовления десертов для пар|Кондитер^Ученик^Организатор^Дегустатор^Фотограф^Администратор
b11-sp-016|spy|3|betrayal,ethics|4455444|Турнир по командной настольной игре|Игрок^Капитан^Судья^Организатор^Комментатор^Зритель
b11-sp-017|spy|2|nonsense,absurd|4555545|Склад концертных декораций и реквизита|Реквизитор^Кладовщик^Грузчик^Художник^Водитель^Менеджер
b11-sp-019|spy|3|provocations,hardcore|4555545|Дебатный клуб|Ведущий^Участник^Судья^Модератор^Секретарь^Зритель
b11-sp-020|spy|2|reputation,humor|4555545|Мастерская изготовления наград и кубков|Гравировщик^Дизайнер^Заказчик^Упаковщик^Кассир^Контролёр
b11-sp-021|spy|4|adult,adultChats,awkwardConfession|4555545|Служба романтических поздравлений для взрослых|Диктор^Заказчик^Сценарист^Оператор^Менеджер^Редактор
b11-sp-022|spy|5|adult,bawdy,dirtyHumor|4555555|Выставка дизайнерского нижнего белья|Модель^Дизайнер^Фотограф^Гость^Организатор^Костюмер
b11-sp-023|spy|4|adult,badDate,adultFlirt|4555545|Клуб знакомств после провальных свиданий|Ведущий^Гость^Психолог^Бармен^Администратор^Модератор
b11-sp-025|spy|5|adult,midnight,afterDark|4555555|Взрослый костюмированный маскарад в театре|Гость^Диджей^Бармен^Охранник^Костюмер^Организатор
b11-sp-026|spy|4|adult,adultCheating,adultChats|4555545|Съёмочная площадка комедии о двойной романтической жизни|Актёр^Режиссёр^Оператор^Сценарист^Гримёр^Реквизитор
b11-sp-027|spy|5|adult,uncensored,noBrakes|4555555|Типография этикеток для интимной продукции|Печатник^Дизайнер^Заказчик^Редактор^Упаковщик^Контролёр
b11-sp-028|spy|4|adult,adultRedFlags,adultCrush|4555545|Театральная студия пародийных сцен знакомств|Режиссёр^Актёр^Сценарист^Репетитор^Костюмер^Осветитель
b11-sp-029|spy|5|adult,intimateSecrets,doNotTell|4555555|Отдел возврата интимных товаров интернет-магазина|Менеджер^Клиент^Оператор^Курьер^Кладовщик^Контролёр
b11-sp-030|spy|4|adult,adultFlirt,badDate|4555545|Студия комедийного фотосета для взрослых пар|Фотограф^Модель^Гримёр^Стилист^Декоратор^Ретушёр
b11-sp-031|spy|5|adult,dirtyHumor,bawdy|4555555|Аукцион сценического белья и костюмов для взрослых|Ведущий^Лотмейстер^Покупатель^Костюмер^Оценщик^Кассир
b11-sp-032|spy|4|adult,adultJealousy,adultRedFlags|4555545|Телевизионная дискуссия о ревности в паре|Эксперт^Ведущий^Зритель^Герой^Редактор^Оператор
b11-sp-033|spy|4|adult,adultChats,adultFlirt|4555545|Почтовая стойка взрослого бала с любовными записками|Ведущий^Гость^Посыльный^Администратор^Оформитель^Бармен
b11-sp-034|spy|5|adult,noBrakes,doNotTell|4555555|Гримерная эротического театрального шоу для взрослых|Хореограф^Артист^Гримёр^Костюмер^Реквизитор^Администратор
b11-sp-036|spy|5|adult,dirtyHumor,afterDark|4555555|Взрослый ночной клуб сатирических импровизаций|Ведущий^Комик^Гость^Звукарь^Бармен^Охранник
b11-sp-037|spy|4|adult,adultCrush,awkwardConfession|4555545|Агентство организации романтических сюрпризов для взрослых|Клиент^Организатор^Флорист^Курьер^Фотограф^Менеджер
b11-sp-038|spy|5|adult,bawdy,intimateSecrets|4555555|Салон персонального пошива белья для взрослых|Портной^Закройщик^Модель^Клиент^Дизайнер^Приёмщик
b11-sp-039|spy|4|adult,adultCheating,adultRedFlags|4555545|Кинозал фестиваля семейных мелодрам|Зритель^Кинокритик^Режиссёр^Актёр^Администратор^Киномеханик
b11-sp-040|spy|5|adult,midnight,uncensored|4555555|Закулисье ночного музыкального театра для взрослых|Артист^Конферансье^Гримёр^Светотехник^Звукорежиссёр^Костюмер
b11-im-001|imposter|1|childhood,family|4555545|Дворовые игры|Классики^Резиночка
b11-im-002|imposter|2|work,humor|4555545|Канцелярская мелочь|Планер^Блокнот
b11-im-003|imposter|2|cars,stupid|4555545|Водительский обзор|Спидометр^Тахометр
b11-im-004|imposter|2|students,cringe|4555545|Учебная импровизация|Реферат^Доклад
b11-im-005|imposter|1|newYear,humor|4555545|Праздничное угощение|Мандарин^Апельсин
b11-im-006|imposter|2|money,humor|4555545|Оплата частями|Кредит^Рассрочка
b11-im-007|imposter|2|chats,stupid|4555545|Прикрепление к сообщению|Фотография^Скриншот
b11-im-008|imposter|1|friendship,humor|4555545|Игровой вечер|Квест^Квиз
b11-im-009|imposter|2|socialMedia,cringe|4555545|Звуковая публикация|Подкаст^Голосовое
b11-im-010|imposter|1|parents,humor|4455444|Бытовое хозяйство|Таз^Ведро
b11-im-011|imposter|3|darkHumor,absurd|4555545|Поминальная нелепость|Некролог^Эпитафия
b11-im-012|imposter|2|parties,humor|4555545|Музыкальный вечер|Караоке^Танцпол
b11-im-013|imposter|2|roast,stupid|4555545|Подколы в компании|Сарказм^Ирония
b11-im-014|imposter|2|exes,cringe|4555545|Старое уведомление|Случайный звонок^Случайный лайк
b11-im-015|imposter|2|flirting,secretCrush|4555545|Тонкий романтический жест|Подмигивание^Воздушный поцелуй
b11-im-016|imposter|3|betrayal,ethics|4455444|Смена команды|Предательство^Саботаж
b11-im-017|imposter|2|nonsense,absurd|4555545|Абсурдные головные уборы|Дуршлаг^Кастрюля
b11-im-019|imposter|3|provocations,hardcore|4555545|Громкий спор|Дебаты^Скандал
b11-im-020|imposter|2|reputation,humor|4555545|Неожиданная слава|Награда^Премия
b11-im-021|imposter|4|adult,adultChats,awkwardConfession|4555545|Признаться на расстоянии|Любовное письмо^Романтическое голосовое
b11-im-022|imposter|5|adult,bawdy,dirtyHumor|4555555|Гардероб с кружевом|Подвязка^Чулки
b11-im-023|imposter|4|adult,badDate,adultFlirt|4555545|Сомнительный вечер|Свидание вслепую^Быстрые знакомства
b11-im-024|imposter|4|adult,adultExes,adultJealousy|4555545|Бывшие на встрече|Расставание^Развод
b11-im-025|imposter|5|adult,midnight,afterDark|4555555|Взрослое ночное развлечение|Кабаре^Мюзик-холл
b11-im-026|imposter|4|adult,adultCheating,adultChats|4555545|Чужая тайна в мелодраме|Алиби^Отмазка
b11-im-027|imposter|5|adult,uncensored,noBrakes|4555555|Витрина с бельём|Бюстгальтер^Корсет
b11-im-028|imposter|4|adult,adultRedFlags,adultCrush|4555545|Самоуверенный ухажёр|Пикапер^Казанова
b11-im-029|imposter|5|adult,intimateSecrets,doNotTell|4555555|Деликатная покупка|Массажное масло^Лубрикант
b11-im-030|imposter|4|adult,adultFlirt,badDate|4555545|На романтическом ужине|Свеча^Канделябр
b11-im-031|imposter|5|adult,dirtyHumor,bawdy|4555555|Неприличная шутка|Каламбур^Двусмысленность
b11-im-032|imposter|4|adult,adultJealousy,adultRedFlags|4555545|Соперник в романе|Конкурент^Ревнивец
b11-im-033|imposter|4|adult,adultChats,adultFlirt|4555545|Флирт издалека|Эмодзи с поцелуем^Сердечко
b11-im-034|imposter|5|adult,noBrakes,doNotTell|4555555|Неловкая витрина|Секс-шоп^Магазин белья
b11-im-035|imposter|4|adult,adultExes,badDate|4555545|Снова по отдельности|Одинокий ужин^Свидание с собой
b11-im-036|imposter|5|adult,dirtyHumor,afterDark|4555555|Ночная романтика|Халат^Кимоно
b11-im-038|imposter|5|adult,bawdy,intimateSecrets|4555555|Одежда, которую неловко забыть|Семейники^Боксеры
b11-im-039|imposter|4|adult,adultCheating,adultRedFlags|4555545|Скрытый роман|Измена^Любовный треугольник
b11-im-040|imposter|5|adult,midnight,uncensored|4555555|Театральная сцена взрослых|Бурлеск^Кабаре
b11-id-001|identity|1|family,childhood|4555545|Смотритель карусели
b11-id-002|identity|2|work,humor|4555545|Мастер изготовления печатей
b11-id-003|identity|2|cars,stupid|4555545|Шиномонтажник
b11-id-004|identity|2|students,cringe|4555545|Преподаватель с красной ручкой
b11-id-005|identity|1|newYear,humor|4555545|Стеклодув ёлочных шаров
b11-id-006|identity|2|money,humor|4555545|Оценщик антиквариата
b11-id-007|identity|2|chats,stupid|4555545|Оператор справочной
b11-id-008|identity|1|friendship,humor|4555545|Мастер настольной игры
b11-id-009|identity|2|socialMedia,cringe|4555545|Фотограф с кольцевой лампой
b11-id-010|identity|1|parents,humor|4455444|Сосед с перфоратором
b11-id-011|identity|3|darkHumor,absurd|4555545|Гробовщик компьютерных мышек
b11-id-012|identity|2|parties,humor|4555545|Уставший барабанщик
b11-id-013|identity|2|roast,stupid|4555545|Стендап-комик с пустым блокнотом
b11-id-014|identity|2|exes,cringe|4555545|Ювелир по переделке колец
b11-id-015|identity|2|flirting,secretCrush|4555545|Уличный музыкант с букетом
b11-id-016|identity|3|betrayal,ethics|4455444|Игрок-мафиози
b11-id-017|identity|2|nonsense,absurd|4555545|Говорящая кофемолка
b11-id-019|identity|3|provocations,hardcore|4555545|Ведущий дебатов
b11-id-020|identity|2|reputation,humor|4555545|Гравировщик кубков
b11-id-021|identity|4|adult,adultChats,awkwardConfession|4555545|Диктор любовных признаний
b11-id-022|identity|5|adult,bawdy,dirtyHumor|4555555|Дизайнер чулок
b11-id-023|identity|4|adult,badDate,adultFlirt|4555545|Неуверенный пикапер
b11-id-025|identity|5|adult,midnight,afterDark|4555555|Костюмер взрослого бала
b11-id-026|identity|4|adult,adultCheating,adultChats|4555545|Неверный герой ситкома
b11-id-027|identity|5|adult,uncensored,noBrakes|4555555|Печатник этикеток секс-шопа
b11-id-028|identity|4|adult,adultRedFlags,adultCrush|4555545|Казанова из театральной комедии
b11-id-029|identity|5|adult,intimateSecrets,doNotTell|4555555|Курьер интимных товаров
b11-id-030|identity|4|adult,adultFlirt,badDate|4555545|Пикапер на танцполе
b11-id-031|identity|5|adult,dirtyHumor,bawdy|4555555|Аукционист сценического белья
b11-id-032|identity|4|adult,adultJealousy,adultRedFlags|4555545|Ревнивый персонаж мелодрамы
b11-id-033|identity|4|adult,adultChats,adultFlirt|4555545|Фотограф романтического портрета
b11-id-034|identity|5|adult,noBrakes,doNotTell|4555555|Хореограф бурлеска
b11-id-036|identity|5|adult,dirtyHumor,afterDark|4555555|Ночной комик
b11-id-037|identity|4|adult,adultCrush,awkwardConfession|4555545|Курьер любовного букета
b11-id-038|identity|5|adult,bawdy,intimateSecrets|4555555|Закройщик корсетов
b11-id-039|identity|4|adult,adultCheating,adultRedFlags|4555545|Автор мелодрамы об измене
b11-id-040|identity|5|adult,midnight,uncensored|4555555|Конферансье взрослого шоу
b11-ph-001|phone|1|family,childhood|4555545|Клоун катается на карусели задом наперёд.
b11-ph-002|phone|2|work,humor|4555545|Степлер в галстуке увольняет бумажную скрепку.
b11-ph-003|phone|2|cars,stupid|4555545|Автомобиль надувает колёса велосипедным насосом.
b11-ph-004|phone|2|students,cringe|4555545|Студент сдаёт преподавателю огромный лист капусты.
b11-ph-005|phone|1|newYear,humor|4555545|Снеговик украшает ёлку морковками.
b11-ph-006|phone|2|money,humor|4555545|Кошелёк ест монеты ложкой.
b11-ph-007|phone|2|chats,stupid|4555545|Кот записывает голосовое в пылесос.
b11-ph-008|phone|1|friendship,humor|4555545|Друзья разрезают гигантскую гамбургерную булку ножницами.
b11-ph-009|phone|2|socialMedia,cringe|4555545|Человек фотографирует своё селфи в зеркальном чайнике.
b11-ph-010|phone|1|parents,humor|4455444|Сосед сверлит сыр перфоратором.
b11-ph-011|phone|3|darkHumor,absurd|4555545|Мышка кладёт венок на разбитую компьютерную мышь.
b11-ph-012|phone|2|parties,humor|4555545|Пингвин играет на барабанах из кастрюль.
b11-ph-013|phone|2|roast,stupid|4555545|Комик читает пустой блокнот аудитории кабачков.
b11-ph-014|phone|2|exes,cringe|4555545|Два бывших делят вазу молотком.
b11-ph-015|phone|2|flirting,secretCrush|4555545|Музыкант играет серенаду телефонной будке.
b11-ph-016|phone|3|betrayal,ethics|4455444|Игровая фишка переходит к чужой команде.
b11-ph-017|phone|2|nonsense,absurd|4555545|Кофемолка катается на скейтборде.
b11-ph-019|phone|3|provocations,hardcore|4555545|Ложка спорит с трубочкой перед микрофоном.
b11-ph-020|phone|2|reputation,humor|4555545|Голубь получает кубок за опоздание.
b11-ph-021|phone|4|adult,adultChats,awkwardConfession|4555545|Ухажёр шлёт сердечко мусорному ведру.
b11-ph-022|phone|5|adult,bawdy,dirtyHumor|4555555|Манекен держит чулки вместо зонта.
b11-ph-023|phone|4|adult,badDate,adultFlirt|4555545|Кавалер скользит в ресторане по салфетке.
b11-ph-024|phone|4|adult,adultExes,adultJealousy|4555545|Бывшие соревнуются с тележками в супермаркете.
b11-ph-025|phone|5|adult,midnight,afterDark|4555555|Гость в вечернем халате уснул в кресле такси.
b11-ph-026|phone|4|adult,adultCheating,adultChats|4555545|Комедийный изменщик прячет два одинаковых подарка.
b11-ph-027|phone|5|adult,uncensored,noBrakes|4555555|Утюг в трусах гладит галстук.
b11-ph-028|phone|4|adult,adultRedFlags,adultCrush|4555545|Пижон целует своё зеркало.
b11-ph-029|phone|5|adult,intimateSecrets,doNotTell|4555555|Курьер несёт коробку белья, из неё торчит цветок.
b11-ph-030|phone|4|adult,adultFlirt,badDate|4555545|Романтик держит одну розу в зубах.
b11-ph-031|phone|5|adult,dirtyHumor,bawdy|4555555|Консультант секс-шопа сидит на огромном кресле с бантом.
b11-ph-032|phone|4|adult,adultJealousy,adultRedFlags|4555545|Ревнивец заслоняет подушкой телевизионного актёра.
b11-ph-034|phone|5|adult,noBrakes,doNotTell|4555555|Коробка презервативов лежит рядом с букетом редисок.
b11-ph-035|phone|4|adult,adultExes,badDate|4555545|Двое бывших несут половинки одного разломанного сердца.
b11-ph-036|phone|5|adult,dirtyHumor,afterDark|4555555|Артист кабаре репетирует в костюме гигантского банана.
b11-ph-037|phone|4|adult,adultCrush,awkwardConfession|4555545|Влюблённый записывает признание в огромный наушник.
b11-ph-038|phone|5|adult,bawdy,intimateSecrets|4555555|Швея вешает корсет на вешалку для галстуков.
b11-ph-040|phone|5|adult,midnight,uncensored|4555555|Взрослый танцор караоке прячется в блестящем пальто.
`.trim();
function parse(line:string):TopicCard & {editorial:EditorialRatings; editorialScore:number}{
 const [id,g,lv,tag,score,prompt,extra,...unknown]=line.split("|");
 if(unknown.some(Boolean)||!/^b11-[a-z]{2}-\d{3}$/.test(id)||!prompt||! /^[1-5]{7}$/.test(score))throw Error("Invalid authored row "+id);
 const game=g as TopicGame,topics=tag.split(",") as TopicId[],intensity=Number(lv) as Intensity;
 const [emotional,category,originality,relevance,natural,clarity,replay]=[...score].map(Number);
 const editorial={emotional,category,originality,relevance,natural,clarity,replay};assertEditorialRatings(editorial);
 const quality:Quality={interest:replay,originality,emotionalReaction:emotional,relevance,naturalness:natural};
 const base={id,game,prompt,topics,intensity,adult:topics.some(adultTopic),quality,editorial,editorialScore:scoreEditorial(editorial)};
 if(game==="spy")return {...base,roles:extra.split("^")};
 if(game==="imposter")return {...base,pair:extra.split("^") as [string,string]};
 if(game==="wrong")return {...base,answer:extra};
 if(extra?.trim())throw Error("Unexpected payload "+id);return base;
}
export const PARTY_TOPIC_BATCH_11=data.split("\n").map(parse);
export const PARTY_TOPIC_BATCH_11_CANDIDATES=PARTY_TOPIC_BATCH_11.filter(x=>passesEditorialThreshold(x.editorial));
