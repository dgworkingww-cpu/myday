import {adultTopic,type TopicCard,type TopicGame,type TopicId,type Intensity,type Quality} from "./party-topic-engine.ts";
import {type EditorialRatings,scoreEditorial,assertEditorialRatings,passesEditorialThreshold} from "./party-topic-editorial.ts";
/** Batch 05: explicitly written game-specific cards, with separate weighted editorial metadata.
 * Scores are editorial hypotheses, not observed reactions. Adult cards are voluntary, non-graphic.
 * Meme source: MLG annual Russian-language social media ranking, accessed 2026-12-24.
 */
const MEME_SOURCE="https://www.mlg.ru/ratings/research/15270/";
const data=`
b05-wh-001|who|1|whoAmong,childhood|4455444|Кто из нас убедит компанию, что детские качели рассчитаны на взрослых?
b05-wh-002|who|2|whoAmong,humor|4555545|Кто из нас может заблудиться на прямой дороге и успеть подружиться с охранником?
b05-wh-003|who|2|whoAmong,students|4555545|Кто из нас покупает тетрадь для каждой пары, а пишет в итоге на чеке?
b05-wh-004|who|1|whoAmong,friendship|3445443|Кто из нас принесёт три лишних вилки, потому что на встрече всегда что-то забывают?
b05-wh-005|who|2|whoAmong,cars|4555545|Кто из нас искренне ведёт переговоры с лежачим полицейским?
b05-wh-006|who|2|whoAmong,memes|4555545|Кто из нас мог бы зарабатывать на экскурсиях по Бекрумсу?||
b05-wh-007|who|3|whoAmong,roast|4555545|Кто из нас сможет получить Нобелевку за объяснение, почему ничего не сделал?
b05-wh-008|who|1|whoAmong,family|4455444|Кто из нас явится к бабушке с контейнерами, уже мысленно забрав ужин?
b05-wh-009|who|2|whoAmong,money|4455545|Кто из нас рассчитывает экономию на доставке, но потом докупает товар на тысячу?
b05-wh-010|who|2|whoAmong,work|4555545|Кто из нас откроет рабочий чат в отпуске и просто поставит реакцию «огонь»?
b05-wh-011|who|3|whoAmong,provocations|4555445|Кто из нас способен испортить очередную теорию заговора одним очень логичным вопросом?
b05-wh-012|who|2|whoAmong,newYear|4555545|Кто из нас спрячет подарки так хорошо, что искать их придётся всей семьёй?
b05-wh-013|who|2|whoAmong,exes|4455545|Кто из нас сможет сделать вид, что случайная встреча с бывшим была запланирована?
b05-wh-014|who|2|whoAmong,flirting|4455545|Кто из нас в процессе знакомства выдаст скидочный промокод вместо номера телефона?
b05-wh-015|who|3|whoAmong,betrayal|4455444|Кто из нас в настолке продаст союзника за один дополнительный ход?
b05-wh-016|who|1|whoAmong,greenFlags|3445443|Кто из нас запомнит, какой чай предпочитает друг, даже через год?
b05-wh-017|who|2|whoAmong,secretCrush|4455545|Кто из нас выдаст тайную симпатию, защищая её мнение о совершенно бесполезном фильме?
b05-wh-018|who|3|whoAmong,psychology|4455445|Кто из нас будет разбирать чужой конфликт лучше, чем свой собственный?
b05-wh-019|who|4|adult,adultFlirt,badDate,whoAmong|4555555|Кто из нас попытался бы красиво поцеловать руку, но вместо руки схватил рукав?
b05-wh-020|who|5|adult,dirtyHumor,noBrakes,whoAmong|4555555|Кто из нас назовёт интимный магазин «Сберегательная касса страсти»?
b05-wh-021|who|4|adult,adultExes,awkwardConfession,whoAmong|4555545|Кто из нас при виде бывшего в спортзале вдруг делает вид, будто умеет пользоваться тренажёром?
b05-wh-022|who|4|adult,adultChats,adultCrush,whoAmong|4555545|Кто из нас в чужом чате случайно закажет такси на адрес свидания вместо сообщения?
b05-wh-023|who|4|adult,adultJealousy,adultRedFlags,whoAmong|4455545|Кто из нас пошутит, что проиграл соревнование за внимание подушки с принтом?
b05-wh-024|who|5|adult,bawdy,intimateSecrets,whoAmong|4555555|Кто из нас на кассе с презервативами уточнит, можно ли взять пробник?
b05-wh-025|who|4|adult,adultCheating,adultRedFlags,whoAmong|4555545|Кто из нас снимет пародию на изменщика, который забыл убрать второй букет из машины?
b05-wh-026|who|5|adult,dirtyHumor,uncensored,whoAmong|4555555|Кто из нас добьётся, чтобы в объявлении о пропаже халата нашли два пошлых смысла?
b05-wh-027|who|4|adult,adultFlirt,adultCrush,whoAmong|4555545|Кто из нас на свидании расскажет о суперсиле в Excel вместо комплимента?
b05-wh-028|who|4|adult,badDate,awkwardConfession,whoAmong|4555545|Кто из нас попадёт рукавом в блюдо и до конца вечера продолжит изображать аристократа?
b05-wh-029|who|5|adult,midnight,afterDark,whoAmong|4555555|Кто из нас объявит ночную прогулку в халате выездным модным показом?
b05-wh-030|who|4|adult,adultChats,doNotTell,whoAmong|4555545|Кто из нас случайно распечатает список собственных подкатов вместе с документами?
b05-wh-031|who|5|adult,bawdy,dirtyHumor,whoAmong|4555555|Кто из нас устроит торг на кассе секс-шопа аргументом «я оптовик»?
b05-wh-032|who|4|adult,adultExes,adultJealousy,whoAmong|4555545|Кто из нас расстроится, что бывший передал общий рецепт уже кому-то другому?
b05-wh-033|who|5|adult,uncensored,noBrakes,whoAmong|4555555|Кто из нас предложит странную насадку от пылесоса как свадебный подарок и не увидит подвоха?
b05-wh-034|who|4|adult,adultRedFlags,badDate,whoAmong|4555545|Кто из нас на свидании возьмёт меню только ради того, чтобы спрятаться за ним от неловкого флирта?
b05-wh-035|who|5|adult,doNotTell,afterDark,whoAmong|4555555|Кто из нас в три часа ночи будет объяснять соседям, зачем выносит свадебную фату и тапочки?
b05-wh-036|who|4|adult,adultCheating,adultChats,whoAmong|4555545|Кто из нас лучше всех сыграет актёра, изображающего романтический скандал, не поняв сценария?
b05-wh-037|who|5|adult,dirtyHumor,intimateSecrets,whoAmong|4555555|Кто из нас превратит рекламу силиконовых форм для выпечки в самый подозрительный телемагазин?
b05-wh-038|who|4|adult,badDate,adultCrush,whoAmong|4555545|Кто из нас наденет свитер задом наперёд и назовёт это способом привлечь внимание?
b05-wh-039|who|5|adult,midnight,adultFlirt,whoAmong|4555555|Кто из нас заигрывает даже с голосом ночного банкомата?
b05-wh-040|who|4|adult,adultExes,adultRedFlags,whoAmong|4555545|Кто из нас способен превратить возврат вещей бывшему в шоу с сертификатами и гарантийным талоном?
b05-ne-001|never|1|childhood,family|3445443|Нёс из школы поделку так осторожно, что сломал её у самого подъезда.
b05-ne-002|never|2|work,cringe|4555545|Попадал в видеозвонок с фильтром, который не успевал отключить.
b05-ne-003|never|1|cars,stupid|4555545|Забывал, какая дверь машины открывается изнутри.
b05-ne-004|never|2|students,humor|4555545|Учил не тот билет и всё равно пытался повернуть разговор в его сторону.
b05-ne-005|never|1|newYear,childhood|4455444|Выбирал самый большой подарок под ёлкой не по имени, а на глаз.
b05-ne-006|never|2|money,stupid|4555545|Оплачивал подписку, чтобы потом ею не пользоваться из принципа.
b05-ne-007|never|2|chats,secondhand|4555545|Отправлял пустое голосовое и узнавал об этом только после ответа.
b05-ne-008|never|1|friendship,humor|4455444|Подарил другу коробку от дорогого телефона с одной конфетой внутри.
b05-ne-009|never|2|memes,socialMedia|4555545|Видел пустой коридор и сразу подумал, что это Бекрумс.||
b05-ne-010|never|1|parents,humor|4455444|Оправдывал перед родителями плохую причёску погодой.
b05-ne-011|never|3|secrets,reputation|4455545|Случайно становился героем истории, которую все пересказывали без моего участия.
b05-ne-012|never|2|greenFlags,love|3445443|Понял, что знаю любимый йогурт близкого лучше, чем его номер телефона.
b05-ne-013|never|2|exes,cringe|4555545|Машинально здоровался с человеком, похожим на бывшего.
b05-ne-014|never|2|flirting,secretCrush|4455545|Не мог решить, считается ли чужой комплимент флиртом.
b05-ne-015|never|3|jealousy,psychology|4455545|Сам додумывал обидную историю, а потом узнавал настоящий контекст.
b05-ne-016|never|2|redFlags,opinion|4455444|Пропускал знакомство из-за одной первой неудачной фразы.
b05-ne-017|never|3|betrayal,ethics|4455444|Соглашался на сделку в настолке и тут же жалел об этом.
b05-ne-018|never|1|parties,friendship|4455444|Уезжал с тусовки вместе с человеком, которого до вечера не знал.
b05-ne-019|never|4|adult,adultFlirt,badDate|4555545|Пытался смотреть соблазнительно, а человек решил, что мне в глаз что-то попало.
b05-ne-020|never|4|adult,adultExes,awkwardConfession|4555545|Придумывал идеальный ответ бывшему спустя три дня после разговора.
b05-ne-021|never|5|adult,bawdy,dirtyHumor|4555555|Случайно вслух прочитал название интимного товара и понял, что кассир всё слышал.
b05-ne-022|never|4|adult,adultChats,adultCrush|4555545|Удалял реакцию на слишком старое фото симпатии, чтобы не спалить архивный рейд.
b05-ne-023|never|4|adult,adultJealousy,adultRedFlags|4455545|Ревновал к незнакомому человеку, а тот в итоге оказался родственником.
b05-ne-024|never|5|adult,intimateSecrets,doNotTell|4555555|Пытался придумать приличное объяснение пошлой шутке, которую случайно услышали не те люди.
b05-ne-025|never|4|adult,adultFlirt,badDate|4555545|Подстраивал шаг под человека на свидании и при этом всё равно наступал ему на обувь.
b05-ne-026|never|5|adult,dirtyHumor,noBrakes|4555555|Заржал на серьёзном собрании, когда услышал «член комиссии» и вспомнил неприличную шутку.
b05-ne-027|never|4|adult,adultCheating,adultRedFlags|4455545|Слышал такую абсурдную отмазку про чужой роман, что не знал, смеяться или сочувствовать.
b05-ne-028|never|4|adult,adultChats,awkwardConfession|4555545|Печатал очень уверенный подкат и в последний момент заменял всё одним стикером.
b05-ne-029|never|5|adult,midnight,afterDark|4555555|Ночью собирался выглядеть шикарно, а утром не мог обнаружить одну из своих вещей.
b05-ne-030|never|4|adult,adultCrush,adultJealousy|4555545|Узнавал симпатию по одному силуэту, а потом понимал, что это совсем другой человек.
b05-ne-031|never|5|adult,bawdy,intimateSecrets|4555555|Краснел, когда продавец начинал вслух перечислять свойства интимного товара.
b05-ne-032|never|4|adult,adultExes,badDate|4555545|Заказывал любимое блюдо бывшего по привычке, будучи уже на другом свидании.
b05-ne-033|never|5|adult,uncensored,doNotTell|4555555|Переставал употреблять обычное слово после непристойной ассоциации компании.
b05-ne-034|never|4|adult,adultFlirt,adultRedFlags|4555545|Узнавал в новом подкате дословно повторённый комплимент из чужого рассказа.
b05-ne-035|never|5|adult,dirtyHumor,afterDark|4555555|Заставал друзей за обсуждением максимально неловкой темы в неподходящей очереди.
b05-ne-036|never|4|adult,adultChats,adultExes|4555545|Случайно открывал старую переписку и ловил себя на мысли, что тогда писал совсем другим языком.
b05-ne-037|never|5|adult,dirtyHumor,intimateSecrets|4555555|Смеялся над предложением «проверить размер» там, где речь шла только про обычную мебель.
b05-ne-038|never|4|adult,badDate,adultCrush|4555545|На прощание с симпатией помахал, развернулся и пошёл ровно не в ту сторону.
b05-ne-039|never|5|adult,midnight,adultFlirt|4555555|Поздно вечером говорил такой странный комплимент, что утром сам не мог объяснить его смысл.
b05-ne-040|never|4|adult,adultExes,adultRedFlags|4455545|Отдавал бывшему забытые вещи и находил там совершенно постороннюю мелочь.
b05-fl-001|flag|1|family,parents|4455444|Подписывает контейнеры с едой, чтобы в семье никто случайно не съел чужое.
b05-fl-002|flag|2|cars,redFlags|4455545|Садится пассажиром и начинает критиковать каждое переключение передачи.
b05-fl-003|flag|2|work,redFlags|4455545|Обещает сотруднику премию в следующем квартале уже третий год.
b05-fl-004|flag|2|students,redFlags|4555545|Просит прислать конспект за семестр, а потом жалуется на твой почерк.
b05-fl-005|flag|1|newYear,friendship|4455444|Снимает на Новый год общие фото, но сначала спрашивает, кто хочет в кадр.
b05-fl-006|flag|2|money,ethics|4455444|Предлагает скинуться на такси, хотя половина людей едет в другую сторону.
b05-fl-007|flag|2|chats,redFlags|4455545|На вопрос отвечает скриншотом предыдущего разговора с выделенной красной строкой.
b05-fl-008|flag|1|friendship,greenFlags|3445443|В споре с незнакомцами не выдаёт личные истории друзей ради убедительности.
b05-fl-009|flag|2|socialMedia,psychology|4455545|Делает из каждой своей неудачной покупки отдельный разоблачительный ролик.
b05-fl-010|flag|3|betrayal,reputation|4455444|Поддерживает твоё решение один на один, но смеётся над ним в общей компании.
b05-fl-011|flag|1|love,couples|3445443|Помнит, что тебе нужен отдых после гостей, и не тащит сразу на следующую встречу.
b05-fl-012|flag|2|memes,opinion|4555545|На любой вопрос о ремонте отвечает «Верните 2016», потому что тогда цены были приятнее.||
b05-fl-013|flag|2|exes,redFlags|4455545|В каждом споре цитирует бывшего как главного эксперта по отношениям.
b05-fl-014|flag|2|flirting,secretCrush|4455444|Запоминает шутку с первой встречи и при следующей смешно продолжает её.
b05-fl-015|flag|3|jealousy,redFlags|4455545|Обижается, что у тебя с другим другом появились свои локальные шутки.
b05-fl-016|flag|2|cheating,ethics|4455444|На вопрос о верности отвечает «главное, чтобы каждый вовремя сказал, чего хочет».
b05-fl-017|flag|3|roast,provocations|4555545|Зовёт друга на день рождения словами «приходи, там будет кому опаздывать с тобой».
b05-fl-018|flag|1|parties,greenFlags|4455444|Предлагает тихую комнату на шумной тусовке тому, кто устал.
b05-fl-019|flag|4|adult,adultFlirt,badDate|4555545|На первом свидании говорит «ты у меня сегодня победитель» и показывает диплом, который распечатал заранее.
b05-fl-020|flag|4|adult,adultExes,adultRedFlags|4555545|На компьютере хранит папку с бывшими под названием «портфолио».
b05-fl-021|flag|5|adult,dirtyHumor,noBrakes|4555555|Устроил презентацию товаров секс-шопа на дне рождения, используя сравнения с бытовой техникой.
b05-fl-022|flag|4|adult,adultChats,awkwardConfession|4555545|Шлёт голосовое признание с фразой «здесь нужно было сделать паузу», потому что забыл перезаписать.
b05-fl-023|flag|4|adult,adultJealousy,adultCrush|4455545|Ставит грустную реакцию на фотографию симпатии с её любимой собакой.
b05-fl-024|flag|5|adult,bawdy,intimateSecrets|4555555|Спокойно оставляет интимный товар в списке общих покупок между картошкой и порошком.
b05-fl-025|flag|4|adult,adultCheating,adultRedFlags|4455545|Шутит про второй роман, а потом уточняет, что у него вообще нет времени на первый.
b05-fl-026|flag|5|adult,dirtyHumor,uncensored|4555555|Заказывает коктейль с двусмысленным названием и не даёт официанту произнести его вслух.
b05-fl-027|flag|4|adult,adultFlirt,adultCrush|4555545|Заходит в разговор с подкатом «ты умеешь читать схемы электропроводки?».
b05-fl-028|flag|4|adult,badDate,awkwardConfession|4555545|На свидании автоматически говорит «проходите дальше», будто обслуживает очередь в магазине.
b05-fl-029|flag|5|adult,midnight,afterDark|4555555|После флирта в баре отправляет фото счёта с подписью «наша первая совместная ипотека».
b05-fl-030|flag|4|adult,adultChats,doNotTell|4555545|Отправляет романтический текст с чужим именем и объясняет, что это экспериментальная версия.
b05-fl-031|flag|5|adult,bawdy,dirtyHumor|4555555|Дарит другу на свадьбу сертификат на мастер-класс по сборке кровати с пометкой «вечная гарантия».
b05-fl-032|flag|4|adult,adultExes,adultJealousy|4555545|Перестаёт ходить в кафе, потому что там знают любимый заказ бывшего.
b05-fl-033|flag|5|adult,uncensored,noBrakes|4555555|Ставит на аватарку фотографию самого нелепого флиртующего персонажа и всерьёз гордится этим.
b05-fl-034|flag|4|adult,adultRedFlags,badDate|4555545|На свидании постоянно спрашивает, хорошо ли он выглядит с другого ракурса.
b05-fl-035|flag|5|adult,doNotTell,afterDark|4555555|Превращает короткую неловкую историю о ночной встрече в официальный доклад с графиками.
b05-fl-036|flag|4|adult,adultCheating,adultChats|4455545|Хвастается, что может придумать десяток отмазок для неверного героя романтической комедии.
b05-fl-037|flag|5|adult,dirtyHumor,intimateSecrets|4555555|Называет личную посылку из интимного магазина «запчастями для хорошего настроения».
b05-fl-038|flag|4|adult,badDate,adultCrush|4555545|Вместо нормального прощания на свидании дарит тебе свой парковочный талон на память.
b05-fl-039|flag|5|adult,midnight,adultFlirt|4555555|После вечеринки подводит итог знакомству как спортивной трансляции: со счётом и комментарием.
b05-fl-040|flag|4|adult,adultExes,adultRedFlags|4555545|При возврате общих вещей требует выдать справку об отсутствии романтических претензий.
b05-sy-001|sync|1|family,childhood|4455444|Что лучше всего пряталось в детстве?|Двойка^Конфеты^Сломанная игрушка
b05-sy-002|sync|1|cars,humor|4555545|Что водитель проверит трижды?|Права^Ключи^Закрытое окно
b05-sy-003|sync|2|work,money|4455444|Как оплачивать бессмысленные созвоны?|Отдельно за минуту^Едой^Свободным временем
b05-sy-004|sync|2|students,cringe|4555545|Что быстрее спалит, что ты не готов?|Неловкая пауза^Лишний вопрос^Слишком умное лицо
b05-sy-005|sync|1|newYear,family|4455444|Что исчезает с новогоднего стола первым?|Красная рыба^Мандарины^Сладости
b05-sy-006|sync|2|money,ethics|4455444|Что сложнее делить с друзьями?|Победу^Последний кусок^Доставку
b05-sy-007|sync|2|chats,secondhand|4555545|Что хуже найти в отправленных?|Чат с самим собой^Ненужный смайлик^Запись чужого голоса
b05-sy-008|sync|1|friendship,humor|4455444|Где появляется лучший случайный разговор?|Кухня^Такси^Подъезд
b05-sy-009|sync|2|memes,socialMedia|4555545|Чему смешнее всего вернуть 2016-й?|Зарплате^Ценам^Плейлисту|
b05-sy-010|sync|2|parents,humor|4455444|Что маме нужнее всего узнать по телефону?|Во сколько придёшь^В чём пойдёшь^Поел ли
b05-sy-011|sync|1|love,couples|3445443|Что лучше оставить общим ритуалом пары?|Субботний завтрак^Вечернюю прогулку^Совместные покупки
b05-sy-012|sync|2|absurd,nonsense|4555545|Какой предмет заслуживает право голосовать?|Диван^Чайник^Холодильник
b05-sy-013|sync|2|exes,cringe|4555545|Что неловче забрать после расставания?|Любимую кружку^Запасной ключ^Свой старый халат
b05-sy-014|sync|2|flirting,secretCrush|4455545|Как проще намекнуть на симпатию?|Дать плед^Похвалить шутку^Предложить прогулку
b05-sy-015|sync|3|jealousy,psychology|4455545|Из-за какой мелочи чаще всего додумывают лишнее?|Отсутствия ответа^Лайка^Слишком короткой фразы
b05-sy-016|sync|3|betrayal,ethics|4455444|Что хуже в командной настолке?|Забыть союз^Нарушить обещание^Считать тайком
b05-sy-017|sync|2|redFlags,opinion|4455444|Что раздражает на встрече сильнее?|Постоянные звонки^Доминирование в разговоре^Демонстративное опоздание
b05-sy-018|sync|1|parties,friendship|3445443|Как лучше начать общую тусовку?|Заказать еду^Включить игру^Собрать плейлист
b05-sy-019|sync|4|adult,adultFlirt,badDate|4555545|Что быстрее уничтожит твою сексуальную походку?|Мокрая плитка^Скользкий ковёр^Залипший каблук
b05-sy-020|sync|4|adult,adultExes,awkwardConfession|4555545|Какой старый подарок бывшего сложнее объяснить гостю?|Чашку с именем^Семейный халат^Дурацкий брелок
b05-sy-021|sync|5|adult,dirtyHumor,noBrakes|4555555|Какой лозунг интимного магазина должен висеть над кассой?|Есть сдача^Без вопросов^Пакет бесплатно
b05-sy-022|sync|4|adult,adultChats,adultCrush|4555545|Какое сообщение хуже адресовать симпатии случайно?|«Не палимся»^«Сделай вид, что случайно»^«Это пока черновик»
b05-sy-023|sync|4|adult,adultJealousy,adultRedFlags|4455545|К чему ревновать ещё смешнее?|К дивану^К чайнику^К приставке
b05-sy-024|sync|5|adult,bawdy,intimateSecrets|4555555|Какую причину возврата интимного товара стыднее всего зачитывать?|Не подходит цвет^Не ожидал размера^Покупал в подарок
b05-sy-025|sync|4|adult,adultCheating,adultRedFlags|4555545|Что спалит неверного героя ситкома быстрее?|Два торта^Два парковочных чека^Три разных шарфа
b05-sy-026|sync|5|adult,dirtyHumor,uncensored|4555555|Какое меню выглядит подозрительнее всего?|Мокрый кальмар^Горячий персик^Упругая булочка
b05-sy-027|sync|4|adult,adultFlirt,adultCrush|4555545|Какой подкат звучит так, будто его сочинил навигатор?|Двигаемся к вам^Через три метра обними^Маршрут к сердцу построен
b05-sy-028|sync|4|adult,badDate,awkwardConfession|4555545|Что неприятнее случайно обнаружить на свидании?|Ценник на воротнике^Крошки в кармане^Бахилу на обуви
b05-sy-029|sync|5|adult,midnight,afterDark|4555555|Какой предмет потерять ночью страшнее всего?|Чужой халат^Один каблук^Коробку конфет с запиской
b05-sy-030|sync|4|adult,adultChats,doNotTell|4555545|Как отмазаться от случайно отправленного подката?|Клавиатура жила своей жизнью^Это рекламный тест^Готовлю стендап
b05-sy-031|sync|5|adult,bawdy,dirtyHumor|4555555|Что из обычных покупок опаснее заказать со словами «самый длинный»?|Багет^Шланг^Удлинитель
b05-sy-032|sync|4|adult,adultExes,adultJealousy|4555545|Какую вещь бывший мог забрать зря?|Общий плейлист^Последнюю сковороду^Наклейку на ноутбуке
b05-sy-033|sync|5|adult,uncensored,noBrakes|4555555|Какая вывеска хуже всего подходит романтическому массажному салону?|Разборка кузова^Гарантийный случай^ТО через 10 тысяч
b05-sy-034|sync|4|adult,adultRedFlags,badDate|4555545|Что самовлюблённый ухажёр попросит оценить первым?|Свои волосы^Свои шутки^Свою скромность
b05-sy-035|sync|5|adult,doNotTell,afterDark|4555555|Кому хуже всего рассказать неловкую ночную историю?|Соседке^Случайному таксисту^Знакомому мастеру
b05-sy-036|sync|4|adult,adultCheating,adultChats|4555545|Что комедийный изменщик забудет отключить?|Общую геолокацию^Напоминание о встрече^Автоматическую подпись
b05-sy-037|sync|5|adult,dirtyHumor,intimateSecrets|4555555|Какую кнопку на витрине секс-шопа не хочется нажимать при знакомых?|Проверить наличие^Узнать размер^Поделиться покупкой
b05-sy-038|sync|4|adult,badDate,adultCrush|4555545|Что смешнее опрокинуть, пытаясь выглядеть эффектно?|Свечку^Пустую тарелку^Подставку для меню
b05-sy-039|sync|5|adult,midnight,adultFlirt|4555555|Какой подкат после полуночи хотелось бы забыть утром?|Ты как доставка^У тебя приятный пароль^Отлично стоишь у холодильника
b05-sy-040|sync|4|adult,adultExes,adultRedFlags|4555545|Какой способ вернуть вещи бывшему выглядит хуже?|С актом приёмки^Через бюро находок^С объявлением на Авито
b05-ch-001|charades|1|childhood,family|4455444|Порванный воздушный змей
b05-ch-002|charades|1|cars,stupid|4555545|Застрявший домкрат
b05-ch-003|charades|2|work,humor|4555545|Кипящий принтер
b05-ch-004|charades|1|students,humor|4555545|Спящий экзаменатор
b05-ch-005|charades|1|newYear,family|4455444|Гирлянда в узле
b05-ch-006|charades|1|money,stupid|4555545|Монета под диваном
b05-ch-007|charades|2|chats,cringe|4555545|Зависшее голосовое
b05-ch-008|charades|1|friendship,humor|3445443|Половина пиццы
b05-ch-009|charades|2|memes,absurd|4555545|Черемша на прогулке||
b05-ch-010|charades|1|parents,humor|4555545|Бабушкин вареник
b05-ch-011|charades|1|love,couples|4455444|Обнимашки в лифте
b05-ch-012|charades|2|absurd,nonsense|4555545|Булькающий микрофон
b05-ch-013|charades|2|exes,cringe|4555545|Возврат подарка
b05-ch-014|charades|2|flirting,secretCrush|4555545|Румянец на свидании
b05-ch-015|charades|3|jealousy,humor|4555545|Ревнивый кот
b05-ch-016|charades|2|redFlags,opinion|4455444|Опоздавший жених
b05-ch-017|charades|3|betrayal,absurd|4555545|Проданный секрет
b05-ch-018|charades|1|parties,friendship|3445443|Танцующий диджей
b05-ch-019|charades|4|adult,adultFlirt,badDate|4555545|Подкат с чихом
b05-ch-020|charades|4|adult,adultExes,awkwardConfession|4555545|Бывший под столом
b05-ch-021|charades|5|adult,dirtyHumor,noBrakes|4555555|Пакет презервативов
b05-ch-022|charades|4|adult,adultChats,adultCrush|4555545|Подкат голосовым
b05-ch-023|charades|4|adult,adultJealousy,adultRedFlags|4555545|Ревность к телефону
b05-ch-024|charades|5|adult,bawdy,intimateSecrets|4555555|Витрина секс-шопа
b05-ch-025|charades|4|adult,adultCheating,adultRedFlags|4555545|Скрытое свидание
b05-ch-026|charades|5|adult,dirtyHumor,uncensored|4555555|Пояс верности
b05-ch-027|charades|4|adult,adultFlirt,adultCrush|4555545|Соблазнительная походка
b05-ch-028|charades|4|adult,badDate,awkwardConfession|4555545|Застрявшая ширинка
b05-ch-029|charades|5|adult,midnight,afterDark|4555555|Каблук в кровати
b05-ch-030|charades|4|adult,adultChats,doNotTell|4555545|Проваленный подкат
b05-ch-031|charades|5|adult,bawdy,dirtyHumor|4555555|Неловкий пикапер
b05-ch-032|charades|4|adult,adultExes,adultJealousy|4555545|Бывший с букетом
b05-ch-033|charades|5|adult,uncensored,noBrakes|4555555|Дырявые трусы
b05-ch-034|charades|4|adult,adultRedFlags,badDate|4555545|Самовлюблённый кавалер
b05-ch-035|charades|5|adult,doNotTell,afterDark|4555555|Халат на улице
b05-ch-036|charades|4|adult,adultCheating,adultChats|4555545|Алиби изменщика
b05-ch-037|charades|5|adult,dirtyHumor,intimateSecrets|4555555|Неудобный лифчик
b05-ch-038|charades|4|adult,badDate,adultCrush|4555545|Свеча в супе
b05-ch-039|charades|5|adult,midnight,adultFlirt|4555555|Подкат на танцполе
b05-ch-040|charades|4|adult,adultExes,adultRedFlags|4555545|Драматичный развод
`.trim();
function parse(line:string):TopicCard & {editorial:EditorialRatings; editorialScore:number} {
 const [id,g,lv,tag,score,prompt,extra,...unknown]=line.split("|");
 if(unknown.some(Boolean)||!prompt||!/^b05-[a-z]{2}-\d{3}$/.test(id)||! /^[1-5]{7}$/.test(score))throw Error("Invalid authored row: "+id);
 const game=g as TopicGame,topics=tag.split(",") as TopicId[],intensity=Number(lv) as Intensity,parts=extra?.split("^")??[];
 const [emotional,category,originality,relevance,natural,clarity,replay]=[...score].map(Number);
 const editorial={emotional,category,originality,relevance,natural,clarity,replay};assertEditorialRatings(editorial);
 const quality:Quality={interest:replay,originality,emotionalReaction:emotional,relevance,naturalness:natural};
 const base={id,game,prompt,topics,intensity,adult:topics.some(adultTopic),quality,editorial,editorialScore:scoreEditorial(editorial),...(topics.includes("memes")?{reference:MEME_SOURCE}:{})};
 if(game==="sync")return {...base,choices:parts};
 if(extra)throw Error("Unexpected payload: "+id);
 return base;
}
export const PARTY_TOPIC_BATCH_05=data.split("\n").map(parse);
/** Only this reviewed subset is a candidate for activation; all 200 remain auditable. */
export const PARTY_TOPIC_BATCH_05_CANDIDATES=PARTY_TOPIC_BATCH_05.filter(x=>passesEditorialThreshold(x.editorial));
