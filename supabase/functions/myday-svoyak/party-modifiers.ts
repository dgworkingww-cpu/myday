/** Extra internal scoreboard effects for the Party variant. No stakes or monetary value. */
export type PartyPlayer = Readonly<{ id: string; points: number }>
export type PartyModifierInput = Readonly<{
  players: readonly PartyPlayer[] // Scoreboard AFTER classic scoring, in seat order.
  answererId: string
  opponentId?: string
  questionValue: number // Face value; must be a positive safe integer.
  correct: boolean
  baseDelta?: number // Actual classic score change for the answerer; default 0.
  remainingMs?: number // Optional; omit for hosts without synchronized timing.
  streakBefore?: number // Optional, answerer's consecutive correct answers before this one.
  eventId?: string // Stable per question; pair with previously applied event IDs.
  processedEventIds?: readonly string[]
}>
export type PartyEffect = Readonly<{ id: string; delta: number }>
export type PartyModifierResult = Readonly<{
  players: readonly PartyPlayer[]
  effects: readonly PartyEffect[]
  applied: boolean // True only when actual points changed.
  consumed: boolean // Persist eventId when true, even if condition did not pay.
}>
type Seat = Readonly<{ id: string; points: number; before: number }>
type Context = {
  me: Seat; others: readonly Seat[]; everyone: readonly Seat[]; lead: Seat; tail: Seat;
  next: Seat; prev: Seat; chosen: Seat; near: Seat; far: Seat;
  v: number; gap: number; loss: number; idx: number; count: number;
  first: boolean; last: boolean; soloFirst: boolean; soloLast: boolean;
  streak?: number; ms?: number;
  award: (target: Seat, amount: number) => void;
  levy: (target: Seat, amount: number) => number;
  transfer: (source: Seat, target: Seat, amount: number) => number;
  split: (amount: number, targets: readonly Seat[]) => void;
  set: (target: Seat, points: number) => void;
}
export type PartyModifier = Readonly<{
  id: string
  title: string
  description: string
  trigger: 'correct' | 'wrong'
  category: 'bonus' | 'target' | 'comeback' | 'table' | 'twist' | 'shield'
  minPlayers?: 3 | 4
  needs?: 'timer' | 'streak'
}>
type Rule = PartyModifier & { apply: (ctx: Context) => void }
type Flags = Pick<PartyModifier, 'trigger' | 'minPlayers' | 'needs'>
const quota = (v: number, k: number) => Math.round(v * k)
const make = (
  id: string, title: string, description: string, category: PartyModifier['category'],
  apply: Rule['apply'], flags: Partial<Flags> = {},
): Rule => ({ id, title, description, category, apply, trigger: 'correct', ...flags })
const bonus = (id: string, title: string, description: string, apply: Rule['apply'], flags?: Partial<Flags>) =>
  make(id, title, description, 'bonus', apply, flags)
const target = (id: string, title: string, description: string, apply: Rule['apply'], flags?: Partial<Flags>) =>
  make(id, title, description, 'target', apply, flags)
const comeback = (id: string, title: string, description: string, apply: Rule['apply']) =>
  make(id, title, description, 'comeback', apply)
const table = (id: string, title: string, description: string, apply: Rule['apply'], flags?: Partial<Flags>) =>
  make(id, title, description, 'table', apply, flags)
const twist = (id: string, title: string, description: string, apply: Rule['apply'], flags?: Partial<Flags>) =>
  make(id, title, description, 'twist', apply, flags)
const shield = (id: string, title: string, description: string, apply: Rule['apply'], flags: Partial<Flags> = {}) =>
  make(id, title, description, 'shield', apply, { ...flags, trigger: 'wrong' })

const rules: readonly Rule[] = [
  bonus('encore', 'На бис', 'За верный ответ ещё полцены вопроса.', c => c.award(c.me, quota(c.v, .5))),
  bonus('big-stage', 'Большая сцена', 'Если вопрос стоит 400 или больше, начислим ещё его полную цену.', c => { if (c.v >= 400) c.award(c.me, c.v) }),
  bonus('small-stage', 'Разминка', 'Если вопрос стоит до 200 включительно, плюс 100 очков.', c => { if (c.v <= 200) c.award(c.me, 100) }),
  bonus('from-zero', 'С чистого листа', 'Если до вопроса у тебя было ровно 0, плюс 150 очков.', c => { if (c.me.before === 0) c.award(c.me, 150) }),
  bonus('first-place', 'Удержал корону', 'Был единоличным лидером до ответа? Плюс четверть цены вопроса.', c => { if (c.soloFirst) c.award(c.me, quota(c.v, .25)) }),
  bonus('table-tie', 'Одинаковый старт', 'Если у всех до вопроса был одинаковый счёт, тебе плюс 175 очков.', c => { if (c.others.every(o => o.before === c.me.before)) c.award(c.me, 175) }),
  bonus('early-bird', 'С налёта', 'Успел ответить, когда на таймере оставалось 5 секунд или больше? Плюс полцены.', c => { if (c.ms !== undefined && c.ms >= 5000) c.award(c.me, quota(c.v, .5)) }, { needs: 'timer' }),
  bonus('last-second', 'На сирене', 'Верно ответил в последнюю секунду? Плюс полная цена вопроса.', c => { if (c.ms !== undefined && c.ms < 1000) c.award(c.me, c.v) }, { needs: 'timer' }),
  bonus('second-wind', 'Поймал волну', 'Второй верный ответ подряд приносит ещё 125 очков.', c => { if (c.streak === 1) c.award(c.me, 125) }, { needs: 'streak' }),
  bonus('marathon', 'Четвёртый подряд', 'Каждый четвёртый верный ответ подряд приносит ещё полцены.', c => { if (c.streak !== undefined && (c.streak + 1) % 4 === 0) c.award(c.me, quota(c.v, .5)) }, { needs: 'streak' }),
  bonus('reset-after-miss', 'Серия с нуля', 'Начал новую серию и был позади хотя бы одного игрока? Плюс 100.', c => { if (c.streak === 0 && !c.first) c.award(c.me, 100) }, { needs: 'streak' }),
  bonus('from-middle', 'Из середины', 'Если до вопроса кто-то был выше тебя, а кто-то ниже, получи ещё полцены.', c => { if (!c.first && !c.last) c.award(c.me, quota(c.v, .5)) }, { minPlayers: 3 }),
  bonus('personal-record', 'Пропуск на 1000', 'Перешёл 1000 очков обычной наградой за этот ответ? Плюс 200.', c => { if (c.me.before < 1000 && c.me.points >= 1000) c.award(c.me, 200) }),

  target('pick-pocket', 'Карманный перенос', 'Забираешь у выбранного соперника до 100 очков. Без выбора действует на ближайшего по счёту.', c => { c.transfer(c.chosen, c.me, 100) }),
  target('gift-pick', 'Подарок в чат', 'Выбранному сопернику добавляется полцены вопроса. Без выбора подарок ближайшему по счёту.', c => c.award(c.chosen, quota(c.v, .5))),
  target('gift-from-me', 'Из своего кармана', 'Переводишь выбранному сопернику до четверти цены вопроса из своих очков. Без выбора перевод ближайшему по счёту.', c => { c.transfer(c.me, c.chosen, quota(c.v, .25)) }),
  target('gift-next', 'Сосед справа', 'Следующему игроку по кругу плюс треть цены вопроса.', c => c.award(c.next, quota(c.v, 1 / 3))),
  target('gift-prev', 'Сосед слева', 'Предыдущему игроку по кругу плюс 120 очков.', c => c.award(c.prev, 120), { minPlayers: 3 }),
  target('gift-opposite', 'С другого конца', 'Игроку напротив по кругу достаётся полная цена вопроса.', c => c.award(c.everyone[(c.idx + 2) % c.count]!, c.v), { minPlayers: 4 }),
  target('press-leader', 'Подвинь лидера', 'У лидера среди соперников сгорает до половины цены вопроса. Твои очки не меняются.', c => { c.levy(c.lead, quota(c.v, .5)) }),
  target('drain-rich', 'Перехват у лидера', 'Забираешь у лидера среди соперников до 10% его очков, но не больше цены вопроса.', c => { c.transfer(c.lead, c.me, Math.min(c.v, quota(c.lead.points, .1))) }),
  target('gift-tail', 'Рука помощи', 'Последнему среди соперников добавляется полная цена вопроса.', c => c.award(c.tail, c.v)),
  target('redistribute-lead', 'Передай дальше', 'До полцены вопроса переходит от первого соперника к последнему. На равном счёте перевода нет.', c => { if (c.lead.before !== c.tail.before) c.transfer(c.lead, c.tail, quota(c.v, .5)) }, { minPlayers: 3 }),
  target('match-close', 'Опасная близость', 'Если ближайший соперник был не дальше 100 очков, забираешь у него до 80.', c => { if (Math.abs(c.near.before - c.me.before) <= 100) c.transfer(c.near, c.me, 80) }),
  target('far-applause', 'Привет издалека', 'Сопернику, который был дальше всех от тебя по счёту, плюс 175 очков.', c => c.award(c.far, 175)),
  target('dividend', 'Чаевые за ответ', 'Тебе и выбранному сопернику по 75 очков. Без выбора чаевые ближайшему по счёту.', c => { c.award(c.me, 75); c.award(c.chosen, 75) }),
  target('debt-relief', 'Рефинансирование', 'Если выбранный соперник в минусе, ему прощается до половины цены вопроса. Без выбора действует на ближайшего по счёту.', c => c.award(c.chosen, Math.min(quota(c.v, .5), Math.max(0, -c.chosen.points)))),
  target('split-route', 'Передача через ряд', 'Следующий по кругу отдаёт предыдущему до 100 очков. Тебе ничего не добавляется.', c => { c.transfer(c.next, c.prev, 100) }, { minPlayers: 3 }),

  comeback('gap-closer', 'Дыши в спину', 'Если ты всё ещё ниже лидера, получаешь до полной цены вопроса, но не обгоняешь его.', c => c.award(c.me, Math.min(c.v, c.gap))),
  comeback('long-shot', 'Длинный бросок', 'Отставал от лидера до ответа минимум на 500 очков? Плюс 200.', c => { if (c.lead.before - c.me.before >= 500) c.award(c.me, 200) }),
  comeback('clear-last', 'С последней парты', 'Если до вопроса ты был единолично последним, получи ещё полную цену.', c => { if (c.soloLast) c.award(c.me, c.v) }),
  comeback('out-of-red', 'Из красной зоны', 'Если после ответа счёт ещё ниже нуля, верни до 200 очков. Не выше нуля.', c => c.award(c.me, Math.min(200, Math.max(0, -c.me.points)))),
  comeback('red-exit', 'Плюс на табло', 'Вышел из минуса обычной наградой? Сверху 150 очков.', c => { if (c.me.before < 0 && c.me.points >= 0) c.award(c.me, 150) }),
  comeback('overtake', 'Обгон', 'За каждого соперника, который был выше тебя до ответа, а теперь ниже, получи по 60.', c => c.award(c.me, 60 * c.others.filter(o => o.before > c.me.before && o.points < c.me.points).length)),
  comeback('equalizer', 'Колесо в колесо', 'Если теперь счёт в точности равен лидерскому, а до ответа ты отставал, получи 90.', c => { if (c.me.points === c.lead.points && c.me.before < c.lead.before) c.award(c.me, 90) }),
  comeback('half-gap', 'Половина пути', 'Если ты всё ещё ниже лидера, получи половину оставшегося разрыва, максимум 250.', c => c.award(c.me, Math.min(250, Math.floor(c.gap / 2)))),
  comeback('pursuit-tax', 'Очки за погоню', 'Если отставал минимум на две цены этого вопроса, забираешь у соперника-лидера до трети цены.', c => { if (c.lead.before - c.me.before >= 2 * c.v) c.transfer(c.lead, c.me, quota(c.v, 1 / 3)) }),
  comeback('first-crown', 'Новая корона', 'Не был первым и теперь стал единоличным лидером обычной наградой? Плюс 180.', c => { if (!c.first && c.others.every(o => c.me.points > o.points)) c.award(c.me, 180) }),

  table('confetti', 'Конфетти на всех', 'Все игроки получают по 50 очков.', c => { c.everyone.forEach(o => c.award(o, 50)) }),
  table('everyone-else', 'Угощаю всех', 'Каждый соперник получает треть цены вопроса. У тебя остаётся обычная награда.', c => { c.others.forEach(o => c.award(o, quota(c.v, 1 / 3))) }),
  table('equal-split', 'Поровну между всеми', 'Полная дополнительная цена вопроса делится поровну между всеми. Остаток раздаётся по одному очку: сначала ответившему, затем по кругу.', c => c.split(c.v, [c.me, ...Array.from({ length: c.count - 1 }, (_, i) => c.everyone[(c.idx + i + 1) % c.count]!)])),
  table('only-below', 'Кто был ниже', 'Каждому сопернику, кто был ниже тебя до ответа, плюс 90 очков.', c => { c.others.filter(o => o.before < c.me.before).forEach(o => c.award(o, 90)) }),
  table('only-above', 'Кто был выше', 'У каждого соперника, кто был выше тебя до ответа, сгорает до 75 очков.', c => { c.others.filter(o => o.before > c.me.before).forEach(o => c.levy(o, 75)) }),
  table('tax-positive', 'Общий вклад', 'С каждого соперника с положительным счётом снимается до 60 очков, все снятые очки идут тебе.', c => { c.others.forEach(o => c.transfer(o, c.me, 60)) }),
  table('amnesty', 'Амнистия минусов', 'Каждому игроку в минусе возвращается до 100 очков, не выше нуля.', c => { c.everyone.forEach(o => c.award(o, Math.min(100, Math.max(0, -o.points)))) }),
  table('protect-bottom', 'Помощь двум последним', 'Два игрока с наименьшим счётом до ответа получают по 110. Ответивший тоже может попасть в эту двойку.', c => { [...c.everyone].sort((a, b) => a.before - b.before).slice(0, 2).forEach(o => c.award(o, 110)) }, { minPlayers: 3 }),
  table('rising-tide', 'Общий подъём', 'Тебе плюс 100. Соперникам, у кого сейчас меньше 500 очков, плюс 50.', c => { c.award(c.me, 100); c.others.filter(o => o.points < 500).forEach(o => c.award(o, 50)) }),
  table('threshold-rebate', 'Верни мелочь', 'У соперников с 500 очками или больше сгорают последние две цифры счёта: 537 превращается в 500.', c => { c.others.filter(o => o.points >= 500).forEach(o => c.levy(o, o.points % 100)) }),
  table('relay-fewer', 'Эстафета в низ таблицы', 'До полцены вопроса берётся у лидера среди соперников и делится между остальными соперниками, кто был ниже него. Остаток идёт по кругу.', c => { const receivers = Array.from({ length: c.count - 1 }, (_, i) => c.everyone[(c.idx + i + 1) % c.count]!).filter(o => o.before < c.lead.before); if (receivers.length) c.split(c.levy(c.lead, quota(c.v, .5)), receivers) }, { minPlayers: 4 }),

  twist('round-up', 'Круглая сотня', 'Положительный счёт округляется вверх до ближайшей сотни. Если счёт уже кратен 100, ничего не меняется.', c => { if (c.me.points > 0) c.award(c.me, (100 - c.me.points % 100) % 100) }),
  twist('round-nearest', 'Округлим честно', 'Твой счёт округляется до ближайших 50, ровно посередине до большего значения.', c => c.set(c.me, 50 * Math.round(c.me.points / 50))),
  twist('swap-close', 'Поменялись местами', 'Обмениваешься текущим счётом с выбранным соперником, если разница не больше 150. Без выбора ближайший по счёту.', c => { if (Math.abs(c.me.points - c.chosen.points) <= 150) { c.set(c.me, c.chosen.points); c.set(c.chosen, c.me.points) } }),
  twist('toward-mean', 'Посередине', 'Половина разницы твоего счёта и счёта ближайшего соперника (но не больше 75) переходит от игрока с большим счётом к игроку с меньшим.', c => { const ahead = c.me.points > c.near.points ? c.me : c.near; const behind = ahead === c.me ? c.near : c.me; c.transfer(ahead, behind, Math.min(75, Math.floor((ahead.points - behind.points) / 2))) }),
  twist('mirror-debt', 'Переверни минус', 'Если ты в минусе, преврати до 50 очков долга в бонус. Например, −30 станет +30, а −100 станет 0.', c => c.award(c.me, 2 * Math.min(50, Math.max(0, -c.me.points)))),
  twist('bonus-or-gift', 'Верх или низ', 'Если ты был среди лидеров, последнему сопернику +100. Иначе +100 тебе.', c => c.award(c.first ? c.tail : c.me, 100)),
  twist('turn-mirror', 'Зеркало круга', 'Ты получаешь по 10 очков за каждую полную сотню у следующего игрока, максимум 100.', c => c.award(c.me, Math.min(100, 10 * Math.max(0, Math.floor(c.next.points / 100))))),
  twist('lose-or-keep', 'На ровном месте', 'Если твой счёт после ответа кратен 100, плюс 100. Иначе сгорает до 25 твоих очков.', c => { if (c.me.points % 100 === 0) c.award(c.me, 100); else c.levy(c.me, 25) }),
  twist('seat-buddy', 'Очки напарнику', 'Если следующий по кругу сейчас выше тебя, тебе начисляется 100. Иначе 100 получает он.', c => c.award(c.next.points > c.me.points ? c.me : c.next, 100)),
  twist('tail-follows', 'Вместе в плюс', 'Если хотя бы один соперник в минусе, каждому из них по 50 и тебе по 25 за каждого такого соперника.', c => { const debtors = c.others.filter(o => o.points < 0); debtors.forEach(o => c.award(o, 50)); c.award(c.me, 25 * debtors.length) }),

  shield('full-shield', 'Мягкая посадка', 'При ошибке возвращается весь обычный штраф за ответ.', c => c.award(c.me, c.loss)),
  shield('cheap-shield', 'Без мелких потерь', 'При ошибке на вопросе до 200 включительно возвращается весь обычный штраф.', c => { if (c.v <= 200) c.award(c.me, c.loss) }),
  shield('last-shield', 'Последнему не больно', 'Если ты был последним или делил последнее место, при ошибке верни обычный штраф.', c => { if (c.last) c.award(c.me, c.loss) }),
  shield('floor-shield', 'Ноль страхует', 'Если ошибка перебросила тебя из плюса в минус, счёт возвращается к нулю.', c => { if (c.loss > 0 && c.me.before > 0 && c.me.points < 0) c.award(c.me, Math.min(c.loss, -c.me.points)) }),
  shield('half-share', 'Цена ошибки пополам', 'При ошибке тебе возвращается половина обычного штрафа, а слабейшему сопернику добавляется вторая половина.', c => { const half = Math.floor(c.loss / 2); c.award(c.me, half); c.award(c.tail, c.loss - half) }),
  shield('wrong-applause', 'Хлопки соперникам', 'За ошибку каждый соперник получает до 50 очков, не больше суммы обычного штрафа на человека.', c => { c.others.forEach(o => c.award(o, Math.min(50, c.loss))) }),
  shield('miss-from-top', 'Большое падение', 'Если был единоличным лидером, при ошибке до 100 твоих доступных очков уйдут последнему сопернику сверх обычного штрафа.', c => { if (c.loss > 0 && c.soloFirst) c.transfer(c.me, c.tail, 100) }),
  shield('streak-rescue', 'Пауза в серии', 'При первой ошибке после серии из трёх и больше правильных ответов возвращается до 150 очков обычного штрафа.', c => { if (c.streak !== undefined && c.streak >= 3) c.award(c.me, Math.min(c.loss, 150)) }, { needs: 'streak' }),
]

export const partyModifiers: readonly PartyModifier[] = Object.freeze(rules.map(({ apply: _apply, ...item }) => Object.freeze(item)))
const ruleById = new Map(rules.map(rule => [rule.id, rule]))
const SELECTION_VERSION = 'svoyak-party-v1'
function seedState(seed: string): number {
  // Stable non-security PRNG seed, used only for the public game effect ordering.
  let n = 2166136261
  for (let i = 0; i < seed.length; i++) n = Math.imul(n ^ seed.charCodeAt(i), 16777619)
  return n >>> 0
}
/** Pure deterministic draw. No repeats within one pass over the eligible catalog. */
export function partyModifierAt(
  roundSeed: string | number,
  index: number,
  playerCount = 4,
  capabilities: Readonly<{ timer?: boolean; streak?: boolean }> = {},
): PartyModifier {
  const count = Math.min(4, Math.max(2, Number.isInteger(playerCount) ? playerCount : 2))
  const pool = partyModifiers.filter(item => (!item.minPlayers || item.minPlayers <= count) && (!item.needs || capabilities[item.needs] === true))
  const step = Number.isSafeInteger(index) && index >= 0 ? index : 0
  let state = seedState(SELECTION_VERSION + ':' + roundSeed + ':' + Math.floor(step / pool.length))
  for (let i = pool.length - 1; i > 0; i--) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0
    const j = state % (i + 1)
    ;[pool[i], pool[j]] = [pool[j]!, pool[i]!]
  }
  return pool[step % pool.length]!
}

const MAX = 1_000_000_000
const validPoints = (x: number) => Number.isSafeInteger(x) && Math.abs(x) <= MAX
/** Never mutates the input. Wrong effects only run if explicitly flagged. */
export function settlePartyModifier(modifier: PartyModifier | string, input: PartyModifierInput): PartyModifierResult {
  const players = input.players.map(p => ({ id: p.id, points: p.points }))
  const empty = (consumed = false): PartyModifierResult => ({ players, effects: [], applied: false, consumed })
  const rule = ruleById.get(typeof modifier === 'string' ? modifier : modifier.id)
  const { eventId, processedEventIds, questionValue: v } = input
  if (!rule || players.length < 2 || players.length > 4 || (rule.minPlayers || 2) > players.length ||
      !Number.isSafeInteger(v) || v <= 0 || v > MAX / 2 ||
      players.some(p => typeof p.id !== 'string' || !p.id || !validPoints(p.points)) ||
      new Set(players.map(p => p.id)).size !== players.length ||
      (eventId !== undefined && (!eventId || processedEventIds?.includes(eventId)))) return empty()
  const idx = players.findIndex(p => p.id === input.answererId)
  if (idx < 0) return empty()
  const baseDelta = input.baseDelta ?? 0
  if (!validPoints(baseDelta) || (input.correct ? baseDelta < 0 : baseDelta > 0)) return empty()
  if ((rule.trigger === 'correct') !== input.correct) return empty(true)
  const ms = input.remainingMs
  const streak = input.streakBefore
  if ((rule.needs === 'timer' && (ms === undefined || !Number.isFinite(ms) || ms < 0)) ||
      (rule.needs === 'streak' && (streak === undefined || !Number.isSafeInteger(streak) || streak < 0))) return empty(true)
  const everyone: Seat[] = players.map((p, i) => ({ ...p, before: p.points - (i === idx ? baseDelta : 0) }))
  const me = everyone[idx]!
  if (!validPoints(me.before)) return empty()
  const count = everyone.length
  const others = everyone.filter(o => o !== me)
  // Deterministic tie break falls back to original seat order.
  const sorted = [...others].sort((a, b) => b.before - a.before)
  const lead = sorted[0]!
  const tail = [...others].sort((a, b) => a.before - b.before)[0]!
  const distance = (o: Seat) => Math.abs(o.before - me.before)
  const near = [...others].sort((a, b) => distance(a) - distance(b))[0]!
  const far = [...others].sort((a, b) => distance(b) - distance(a))[0]!
  const after = new Map(players.map(p => [p.id, p.points]))
  const floorAmount = (n: number) => Number.isFinite(n) ? Math.max(0, Math.floor(n)) : 0
  const current = (t: Pick<Seat, 'id'>) => after.get(t.id)!
  const set = (t: Seat, pts: number): void => { after.set(t.id, Math.min(MAX, Math.max(-MAX, pts))) }
  const award = (t: Seat, n: number): void => { set(t, current(t) + floorAmount(n)) }
  const levy = (t: Seat, n: number): number => {
    const k = Math.min(Math.max(0, current(t)), floorAmount(n))
    if (k) set(t, current(t) - k)
    return k
  }
  const transfer = (from: Seat, to: Seat, n: number): number => {
    if (from === to) return 0
    const k = levy(from, Math.min(MAX - current(to), floorAmount(n)))
    award(to, k)
    return k
  }
  const split = (n: number, recipients: readonly Seat[]): void => {
    if (recipients.length === 0) return
    const amount = floorAmount(n)
    const each = Math.floor(amount / recipients.length)
    const remainder = amount % recipients.length
    recipients.forEach((s, i) => award(s, each + (i < remainder ? 1 : 0)))
  }

  rule.apply({
    me, others, everyone, lead, tail, next: everyone[(idx + 1) % count]!, prev: everyone[(idx + count - 1) % count]!,
    chosen: others.find(o => o.id === input.opponentId) ?? near, near, far, v,
    gap: Math.max(0, Math.max(...others.map(o => o.points)) - me.points),
    loss: Math.max(0, -baseDelta), idx, count,
    first: others.every(o => o.before <= me.before), last: others.every(o => o.before >= me.before),
    soloFirst: others.every(o => o.before < me.before), soloLast: others.every(o => o.before > me.before),
    streak, ms, award, levy, transfer, split, set,
  })
  const next = players.map(p => ({ id: p.id, points: current(p) }))
  const effects = next.flatMap((p, i) => p.points === players[i]!.points ? [] : [{ id: p.id, delta: p.points - players[i]!.points }])
  return { players: next, effects, applied: effects.length > 0, consumed: true }
}
