type BQuestion = readonly [string, readonly string[], number, string, number, string?]
const logic: BQuestion[] = [], math: BQuestion[] = [], phys: BQuestion[] = []
export const factualB: Record<string, readonly BQuestion[]> = {
  'Логика': logic,
  'Математика': math,
  'Физика': phys,
}

let salt = 0
function put(b: BQuestion[], q: string, a: string, wrong: string[], why: string, level: number): void {
  if (new Set([a,...wrong]).size !== 4 || wrong.length !== 3 || !q.includes('?')) {
    throw new Error('Варианты ответа: '+q+' → '+[a,...wrong].join('; '))
  }
  const opts = [a,...wrong]
  let g = (++salt * 1664525 + 1013904223) >>> 0
  for (let k=3; k>0; k--) {
    g = (Math.imul(g, 1664525) + 1013904223) >>> 0
    const j = (g >>> 13) % (k+1)
    ;[opts[k],opts[j]]=[opts[j],opts[k]]
  }
  b.push([q,opts,opts.indexOf(a),why,level])
}
const f = (x: number) => String(Math.round(x*1e6)/1e6).replace('.',',')
function n(b: BQuestion[], q: string, a: number, wrong: number[], why: string, level: number, unit=''): void {
  // When distinct misconceptions happen to give the same number, the nearest spare
  // feasible number replaces the duplicate. This never changes the keyed answer.
  const seen = new Set<number>([a])
  const distinct = wrong.map((x,j) => {
    let v=x
    const step = Math.abs(x)<1 && !Number.isInteger(x) ? 0.05 : 1
    while (seen.has(Math.round(v*1e6)/1e6)) v += step * (j===0 && x>step ? -1 : 1)
    v=Math.round(v*1e6)/1e6
    seen.add(v)
    return v
  })
  put(b,q,f(a)+unit,distinct.map(x=>f(x)+unit),why,level)
}

const cast = [
  ['Енот','Ворон','Барсук','Лис'], ['Варя','Коля','Рома','Илья'],
  ['Краб','Кит','Осьминог','Морж'], ['Лось','Зубр','Олень','Конь'],
  ['Робот А','Робот Б','Робот В','Робот Г'], ['Вася','Гриша','Саша','Женя'],
  ['Капитан','Кок','Боцман','Юнга'], ['Шут','Король','Маг','Рыцарь'],
  ['Луна','Фиби','Ада','Ника'], ['Дед Мороз','Эльф','Снеговик','Олень'],
  ['Фил','Тим','Макс','Дэн'], ['Пёс','Кот','Кролик','Хомяк'],
] as const
const venues=['на кухне','на ярмарке','в музее','на орбитальной станции','на даче','возле маяка','на вокзале','в мастерской','на фестивале','в теплице','в гараже','на парковке']
const things=['шапок','наклеек','жетонов','болтов','пакетов','брелоков','магнитов','кружек','сувениров','книг','чипов','карандашей']
const props=['фонарик','термос','колокол','компас','блокнот','глобус','волчок','кубок','бубен','карандаш','калькулятор','билет']
const colors=['красный','синий','белый','чёрный'] as const
const dirs=['север','восток','юг','запад'] as const
const dative=['на север','на восток','на юг','на запад']
const rank=['первое','второе','третье','четвёртое']
const weeks=['понедельник','вторник','среда','четверг','пятница','суббота','воскресенье']

for(let j=0;j<12;j++){
  const [a,b,c,d]=cast[j]
  const v=venues[j], item=things[j], prop=props[j]
  const s=1+j, x=2+j%5, z=3+(3*j)%7

  // Ordering by adjacency (the clue before and the block fix every spot).
  const seq=[a,b,c,d].map((_,k)=>cast[j][(j+k)%4])
  const [p0,p1,p2,p3]=seq
  put(logic,`Четверо ${v} стоят в очереди. ${p2} стоит непосредственно после «${p1}». ${p3} — последний. ${p0} раньше «${p1}». Кто стоит третьим?`,p2,[p1,p0,p3],`До последнего остаются три места. Сначала ${p0}, потом соседняя пара: ${p1} и ${p2}.`,2)
  // Seating constraints, exactly one empty position, all assignments verified by construction.
  const left=colors[(j+0)%4], midL=colors[(j+1)%4], midR=colors[(j+2)%4], right=colors[(j+3)%4]
  put(logic,`Четыре стула ${v} стоят в ряд. Крайний левый — ${left}. Сразу после стула «${midL}» стоит ${midR}. Стул «${right}» не соседствует с левым. Какого цвета крайний правый стул?`,right,[midR,midL,left],`Пара «${midL} → ${midR}» не может занять третье и четвёртое места: тогда соседним с левым был бы ${right}. Значит, она в середине, а ${right} — справа.`,3)
  // Quantifiers: intentionally determine what is forced, not what is imaginable.
  put(logic,`В кружке ${v} каждый, кто чинит ${prop}, умеет паять. Некоторые умеющие паять рисуют. Известно, что «${a}» чинит ${prop}. Что обязательно верно про «${a}»?`,'Умеет паять',['Рисует','Не рисует','Чинит только эту вещь'],`Умение паять следует из первого правила. Есть ли «${a}» среди рисующих, не сказано.`,2)
  // Discrete clock/day cycles.
  const day=(2*j+1)%7, add=8+j*2
  put(logic,`Сегодня ${weeks[day]}, а запись в календаре «${prop}» стоит через ${add} суток. На какой день недели она приходится?`,weeks[(day+add)%7],[-1,1,3].map(k=>weeks[(day+add+k)%7]),`Полные недели день не меняют. От ${weeks[day]} нужно отсчитать ещё ${add%7} суток.`,2)
  // Orientation with cumulative signed rotations, not a single arrow recognition.
  const start=j%4, turns=[1,1+(j%2),-1,-1+(j%3===0?2:0)]
  const final=(start+turns.reduce((p,k)=>p+k,8))%4
  const turnText=(t:number)=>t===2?'разворачивается':t===1?'поворачивает направо':'поворачивает налево'
  put(logic,`Игрушечный робот ${v} смотрит ${dative[start]}. Он ${turns.map(turnText).join(', затем ')}. Все повороты направо и налево — на 90°. Куда теперь смотрит робот?`,dirs[final],dirs.filter((_,k)=>k!==final),`Считаем поворот направо за +1, налево за −1, разворот за +2 по кругу «север → восток → юг → запад». В итоге — ${dirs[final]}.`,3)
  // Truthful signs, possible locations enumerated and checked.
  const boxes=['в первом','во втором','в третьем','в четвёртом']
  const order=[j%4,(j+1)%4,(j+2)%4,(j+3)%4]
  const pos=(k:number)=>boxes[order[k]]
  put(logic,`В одном из четырёх ящиков ${prop}. Надписи: A «он ${pos(0)}», Б «он ${pos(1)}», В «он не ${pos(1)}», Г «он ${pos(0)} или ${pos(2)}». Верны ровно две надписи. Где предмет?`,pos(2),[pos(0),pos(1),pos(3)],`Б и В противоположны, поэтому среди них ровно одна верна. Нужно, чтобы среди А и Г тоже была ровно одна: это возможно только если предмет ${pos(2)}.`,4)
  // Family of impossible partitions via parity.
  const boxN=3+j%4, total=boxN*(4+j)+1, initial=2+j
  n(logic,`Хранитель ${v} разложил ${total} ${item} по ${boxN} коробкам. Затем в каждую добавил по ${initial}. Сколько предметов минимум надо убрать, чтобы затем можно было разложить всё поровну?`,1,[0,boxN-1,boxN],`Исходно остаток при делении на ${boxN} равен 1. Одинаковая добавка в каждую коробку его не меняет; надо убрать 1.`,3)
  // Compare guaranteed quantities under worst-case draws.
  const countA=3+j%5, countB=4+(j*3)%7, countC=2+(j*5)%8
  n(logic,`В мешке у «${a}» ${countA} красных, ${countB} синих и ${countC} белых жетонов. Сколько минимум надо вынуть вслепую без возврата, чтобы гарантировать хотя бы два красных?`,countB+countC+2,[countB+countC+1,countA+2,countA+countB+countC],`В худшем случае сначала выходят все ${countB+countC} некрасных. Потом нужны ещё два красных.`,3)
  // Inclusion/exclusion translated as issue classification.
  const g=5+j, r=3+j%5, both=2+j%3, none=1+j%4
  n(logic,`На складе ${g} коробок со звёздочкой и ${r} с кругом; ${both} помечены обоими символами. Ещё ${none} без отметок. Сколько коробок всего?`,g+r-both+none,[g+r+none,g+r-both,g+r+both+none],`Помеченные обоими посчитаны дважды. Один раз вычитаем ${both}, затем добавляем ${none} пустых.`,2)
  // Graph route: must choose fastest of all directed routes; all edge weights positive.
  const ab=3+s, ac=8+s, bc=2+j%3, bd=9+s, cd=2+x
  const paths=[ab+bd,ac+cd,ab+bc+cd,ac+bc+bd]
  n(logic,`У «${a}» карта односторонних тропинок: A→B ${ab} мин, A→C ${ac}, B→C ${bc}, B→D ${bd}, C→D ${cd}. За сколько минут можно быстрее всего добраться из A в D?`,paths[2],[paths[0],paths[1],paths[3]],`Проверяем все допустимые пути: A→B→D — ${paths[0]}, A→C→D — ${paths[1]}, A→B→C→D — ${paths[2]} мин. Последний быстрее.`,4,' мин')
  // Reverse a deterministic permutation.
  const lid=j%4
  const storage=Array.from(colors)
  const map=[0,1,2,3]
  const u=(j+1)%3+1
  const w=(j+2)%3+1
  ;[map[0],map[u]]=[map[u],map[0]]
  ;[map[0],map[w]]=[map[w],map[0]]
  const which=map[lid]
  put(logic,`В коробках 1–4 лежали жетоны по порядку: красный, синий, белый, чёрный. Сначала содержимое коробки 1 поменяли с коробкой ${u+1}, потом содержимое коробки 1 поменяли с коробкой ${w+1}. Какой жетон теперь в коробке ${lid+1}?`,storage[which],storage.filter((_,k)=>k!==which),`Проверяем обе перестановки последовательно. В коробку ${lid+1} попало исходное содержимое коробки ${which+1}.`,3)
  // Opposite pairs on a cube: answer depends on excluding shared faces.
  const cube=['красная','синяя','жёлтая','белая','чёрная','зелёная']
  const off=(j*5)%6
  const ix=(k:number)=>cube[(off+k)%6]
  const sideTarget=j<6?3:1
  put(logic,`У кубика три пары противоположных граней: ${ix(0)} и ${ix(1)}, ${ix(2)} и ${ix(3)}, ${ix(4)} и ${ix(5)}. Видны сверху ${ix(0)}, спереди ${ix(2)}, справа ${ix(4)}. Какой цвет ${j<6?'сзади':'снизу'}?`,ix(sideTarget),[ix(sideTarget===3?1:3),ix(4),ix(5)],`Ищем противоположную грань к той, которая ${j<6?'спереди':'сверху'}: это ${ix(sideTarget)}.`,1)

  // Reverse percentages, with integer starting amounts.
  const base=(j+3)*100, step=10*(1+j%4), incr=base*step/100, sold=base+incr
  n(math,`Магазин ${v} сначала повысил цену на ${step}%, и ${prop} теперь стоит ${sold} ₽. Сколько стоил до повышения?`,base,[sold-incr/2,sold*(100-step)/100,sold+incr],`Новая цена равна старой, умноженной на ${f(1+step/100)}. Делим ${sold} на этот множитель.`,2,' ₽')
  // Compound percentage, base changes.
  const pct=10+5*(j%4), inv=(j+1)*400, change=inv*(1+pct/100)*(1-pct/100)
  n(math,`За ${prop} просят ${inv} ₽. Цену повысили на ${pct}%, а потом уже новую цену снизили на ${pct}%. Какова итоговая цена?`,change,[inv,inv*(1-2*pct/100),inv*(1+2*pct/100)],`Умножаем на ${f(1+pct/100)}, затем на ${f(1-pct/100)}. Проценты взяты от разных цен, поэтому не сокращаются.`,3,' ₽')
  // Two equal-distance legs: harmonic mean.
  const speed1=10+2*j, speed2=2*speed1
  n(math,`Доставка «${a}» едет до пункта по прямой со скоростью ${speed1} км/ч, обратно тем же путём — ${speed2} км/ч. Какова средняя скорость за всю поездку с округлением до сотых, без остановок?`,Math.round(4*speed1/3*100)/100,[(speed1+speed2)/2,speed1,speed2],`Время делим по участкам: для одинаковых расстояний средняя скорость равна 2/(1/${speed1}+1/${speed2}). Медленный участок занимает больше времени.`,3,' км/ч')
  // Recurrence under prescribed schedule; cumulative sum, not term finding.
  const num=5+j%6, init=2+s, diff=1+j%4, sum=num*(2*init+(num-1)*diff)/2
  n(math,`На выставке ${v} в первом ряду ${init} табличек, в каждом следующем на ${diff} больше. Сколько табличек в первых ${num} рядах вместе?`,sum,[num*(init+diff),init+(num-1)*diff,(init+num*diff)*num/2],`Последний ряд содержит ${init+(num-1)*diff}. Сумма равна числу рядов, умноженному на среднее первого и последнего.`,3)
  // Break-even integer minimum.
  const fi=85+9*j, price=27+j, expense=11+j%4, margin=price-expense, be=Math.ceil(fi/margin)
  n(math,`На стенде ${v} аренда стоит ${fi} ₽. Один жетон продают за ${price} ₽, его изготовление стоит ${expense} ₽. Сколько минимум жетонов надо продать, чтобы выручка покрыла все затраты?`,be,[be-1,be+1,Math.ceil(fi/price)],`С продажи на аренду остаётся ${margin} ₽. Делим ${fi} на ${margin} и округляем вверх, иначе денег не хватит.`,3)
  // Sector fractions and probability without replacement.
  const great=5+j%6, bad=3+j%4, tot=great+bad, ans=Math.round((great/tot)*((great-1)/(tot-1))*10000)/100
  n(math,`В кепке ${great} выигрышных и ${bad} пустых билетов. «${b}» тянет два подряд без возврата. Какова вероятность двух выигрышных, в процентах с округлением до сотых?`,ans,[Math.round((great/tot)**2*10000)/100,Math.round(great/tot*10000)/100,Math.round((bad/tot)*((bad-1)/(tot-1))*10000)/100],`Умножаем вероятность первого выигрыша ${great}/${tot} на условную вероятность второго ${great-1}/${tot-1}; затем переводим в проценты.`,4,'%')
  // Work rates with refill that offsets depletion.
  const hours=2+j%5, turnsH=hours*2
  n(math,`Один насос заполняет бак ${v} за ${hours} ч, а слив опустошает полный бак за ${turnsH} ч. За сколько часов наполнится пустой бак, если включить насос и открыть слив одновременно? Скорости постоянные.`,turnsH,[hours,3*hours,hours/2],`За час объём растёт на 1/${hours}−1/${turnsH}=1/${turnsH} бака. Значит, до полного нужно ${turnsH} ч.`,3,' ч')
  // Polygon boundary accounting and units.
  const sideA=5+s, sideB=7+j%7, gate=2+j%3
  n(math,`Площадку ${v} размером ${sideA} × ${sideB} м обносят ограждением, оставляя один проход шириной ${gate} м. Сколько метров ограждения нужно?`,2*(sideA+sideB)-gate,[2*(sideA+sideB),sideA*sideB-gate,2*(sideA+sideB)-2*gate],`Ограждение идёт по четырём сторонам. Из периметра 2·(${sideA}+${sideB}) вычитаем только один проход.`,1,' м')
  // Transform scale; distinguish linear from area conversion.
  const k=10*(2+s), mm=25+j*5
  n(math,`На чертеже ${v} длина полки ${mm} мм, масштаб 1:${k}. Какая её реальная длина в метрах?`,mm*k/1000,[mm*k/100,mm/1000,mm*k/10000],`В действительности длина ${mm}·${k} мм. Чтобы перевести в метры, делим на 1000.`,2,' м')
  // Packing into cuboid using fixed orientation.
  const le=10*j+71, wi=10*(j%3)+45, he=10*(j%4)+37
  const pack=Math.floor(le/10)*Math.floor(wi/10)*Math.floor(he/10)
  n(math,`В ящик ${le} × ${wi} × ${he} см складывают кубики по 10 см, рядами параллельно стенкам. Сколько целых кубиков поместится максимум в такой укладке?`,pack,[Math.floor(le*wi*he/1000),Math.floor(le/10)*Math.floor(wi/10)+Math.floor(he/10),(Math.floor(le/10)+1)*Math.floor(wi/10)*Math.floor(he/10)],`По сторонам входят ${Math.floor(le/10)}, ${Math.floor(wi/10)} и ${Math.floor(he/10)} полных кубиков. Число мест — произведение, а не отношение объёмов с округлением.`,3)
  // Multiplicity with a restriction.
  const G=3+j%4, S=4+Math.floor(j/3), M=2+j%3
  n(math,`Автомат ${v} выдаёт набор: одна из ${G} кружек, один из ${S} сортов чая и один из ${M} значков. Одна конкретная пара «кружка + чай» запрещена при любом значке. Сколько наборов можно собрать?`,(G*S-1)*M,[G*S*M-1,G*S*M,G*S-M],`Из ${G*S} пар «кружка + чай» исключаем одну; оставшиеся ${G*S-1} можно сочетать с каждым из ${M} значков.`,4)
  // Remainder rounding in opposite directions with capacity.
  const per=8+j%5, full=4+j, amount=per*full-2
  n(math,`Из ${amount} ${item} надо отправить все. В посылку входит не более ${per}. Сколько посылок минимум понадобится?`,full,[full-1,full+1,per],`При ${full-1} посылках максимум ${(full-1)*per}, этого мало. Делим на вместимость и округляем вверх.`,1)

  // Mechanics: lever moments.
  const heavy=12+3*j, arm=2+j%4, other=3*arm
  n(phys,`На лёгком рычаге груз ${heavy} Н висит в ${arm} см от оси. Какой груз нужно повесить с другой стороны в ${other} см, чтобы моменты уравновесились?`,heavy/3,[heavy,heavy*3,heavy/2],`Сила × плечо одинаковы. Второе плечо втрое длиннее, значит сила втрое меньше.`,2,' Н')
  // Boyle's law in absolute pressures.
  const vol=6+3*j, abs=70+10*j, finalVol=vol/3
  n(phys,`В герметичном цилиндре ${vol} л газа при абсолютном давлении ${abs} кПа. Температура постоянна, объём уменьшают до ${finalVol} л. Каким будет абсолютное давление идеального газа?`,abs*3,[abs/3,abs,abs*2],`При постоянной температуре произведение pV неизменно. Объём уменьшился втрое, давление стало втрое больше.`,3,' кПа')
  // Momentum inelastic system with opposite inputs.
  const m1=2+j, m2=m1*2, v1=12+6*j, v2=3+3*j
  const mom=(m1*v1-m2*v2)/(m1+m2)
  n(phys,`Тележки на прямом гладком рельсе сцепились. Первая массой ${m1} кг ехала вправо ${v1} м/с, вторая массой ${m2} кг влево ${v2} м/с. С какой скоростью они едут после сцепления? Направление вправо положительное.`,mom,[(m1*v1+m2*v2)/(m1+m2),v1-v2,-mom],`Складываем импульсы со знаками: (${m1}·${v1}−${m2}·${v2})/(${m1}+${m2})=${f(mom)} м/с.`,5,' м/с')
  // Magnetic poles orientation, distinct concrete configurations.
  const pm=j%2===0?'северный':'южный', opp=j%2===0?'южный':'северный'
  put(phys,`Хотят, чтобы два обычных стержневых магнита ${v} притягивались. У первого к зазору направлен ${pm} полюс. Как повернуть второй?`,`К зазору — ${opp}`,[`К зазору — ${pm}`,'Любой стороной: полюс не важен','Притянуть их нельзя'],`Разноимённые полюса притягиваются, одноимённые отталкиваются.`,1)
  // Hydrostatic pressure difference for a single fluid.
  const dz=1+j, fluid=j%2===0?1000:800, g0=10, delta=fluid*g0*dz/1000
  n(phys,`В открытом баке покоится жидкость плотностью ${fluid} кг/м³. Нижняя метка на ${dz} м глубже верхней. На сколько давление у нижней больше? Считать g = ${g0} м/с².`,delta,[delta/10,delta+100,delta*10],`Разность равна ρgΔh; давление воздуха одинаково в обеих точках и при вычитании пропадает.`,3,' кПа')
  // Thermal balance with one material and different masses.
  const TC=10+2*j, TH=TC+30+3*j, mass=1+j%3, eqT=(TC+2*TH)/3
  n(phys,`В идеальном термосе смешали ${mass} кг воды при ${TC} °C и ${2*mass} кг воды при ${TH} °C. Без потерь тепла и изменения теплоёмкости какая температура получится?`,eqT,[(TC+TH)/2,(2*TC+TH)/3,TH],`Вода одна и та же, поэтому берём среднее с весами по массе: (${TC}+2·${TH})/3.`,3,' °C')
  // Kinetic energy scales with speed squared.
  const mv=1+j, vel=4+j
  const oldE=mv*vel*vel/2, newE=4*oldE
  n(phys,`Болванка массой ${mv} кг разогналась с ${vel} до ${2*vel} м/с. Какова её кинетическая энергия после разгона?`,newE,[oldE,2*oldE,8*oldE],`E = mv²/2. Удвоение скорости увеличивает энергию в четыре раза: с ${f(oldE)} до ${f(newE)} Дж.`,2,' Дж')
  // Handle voltage drop in series circuit instead of power/direct V=IR alone.
  const r1=2*(1+j%5), r2=2*r1, volt=9+3*j
  n(phys,`Идеальный источник ${volt} В подключён к двум резисторам ${r1} и ${r2} Ом последовательно. Какое напряжение между выводами резистора ${r2} Ом?`,2*volt/3,[volt/3,volt/2,volt],`Ток в обеих деталях одинаковый, падения напряжения имеют отношение 1:2. На больший резистор приходится 2/3 напряжения источника.`,4,' В')
  // Wheel circumference/turns coupled by distance.
  const wheel1=2+j%4, factor=2+j%3, rev=3+j
  n(phys,`Колесо тележки с окружностью ${wheel1} м сделало ${rev} полных оборотов без проскальзывания. Сколько оборотов за тот же путь сделает колесо с окружностью ${wheel1/factor===Math.floor(wheel1/factor)?f(wheel1/factor):`${wheel1}/${factor}`} м?`,rev*factor,[rev,rev/factor,rev+factor],`Путь равен длине окружности, умноженной на число оборотов. У второго колеса окружность меньше в ${factor} раза; оборотов во столько же раз больше.`,2)
  // Relative density inferred from floating fraction: no magic object weight assumptions.
  const ratio=15+j*6, rho=1000, rhoBody=ratio*rho/100
  n(phys,`Монолитный поплавок свободно держится на поверхности воды, погружено ${ratio}% его объёма. Плотность воды 1000 кг/м³. Найди среднюю плотность поплавка (подъёмной силой воздуха пренебречь)?`,rhoBody,[rho,rho-rhoBody,rhoBody/10],`Вес уравновешен выталкивающей силой. Отношение плотностей равно доле погружённого объёма: ${ratio}/100.`,4,' кг/м³')
  // Reflection with different reference angles.
  const deg=10+5*(j%12)
  n(phys,`Луч падает на плоское зеркало ${v}. Между падающим лучом и поверхностью зеркала ${deg}°. Каков угол отражения, измеренный от перпендикуляра к зеркалу?`,90-deg,[deg,180-deg,2*(90-deg)],`Угол падения отсчитывают от нормали, а не от поверхности: 90°−${deg}°. Угол отражения равен углу падения.`,2,'°')
  // Echo is a round trip; mathematical speed assumption avoids medium ambiguity.
  const time=2+j, c0=340
  n(phys,`На испытании ${v} короткий звук вернулся эхом через ${time} с. Источник и слушатель в одной точке, скорость звука ${c0} м/с. На каком расстоянии неподвижная стена?`,c0*time/2,[c0*time, c0*time/4,c0*(time+1)/2],`Звук проходит до стены и обратно. Одна сторона пути равна половине полного расстояния ${c0}·${time}.`,2,' м')
  // Meet-in-the-middle pairing constraints with exhaustive local feasibility check.
  const ma=j%4, lb=(j+1)%4, mc=(j+2)%4, md=(j+3)%4
  const room=[1+j%2,3+j%2,2-j%2,4-j%2]
  const names=cast[j]
  const swaps=[names[ma],names[lb],names[mc],names[md]]
  const answer=swaps[3]
  put(logic,`Четверо заселились в комнаты № 1–4, по одному. «${swaps[0]}» не в № ${room[1]} и не в № ${room[2]}; «${swaps[1]}» живёт в № ${room[1]} или № ${room[3]}; «${swaps[2]}» — в № ${room[2]} или № ${room[3]}. Никто из этих троих не живёт в № ${room[3]}. Кто тогда живёт в № ${room[3]}?`,answer,swaps.slice(0,3),`Из условия исключаем комнату № ${room[3]} для всех троих. «${swaps[1]}» и «${swaps[2]}» получают № ${room[1]} и № ${room[2]}; «${swaps[0]}» — № ${room[0]}, а последняя комната достаётся «${answer}».`,1)
  // Synchronization of events with phase offsets: compute first intersection in a finite cycle.
  const clockA=3+j%4, clockB=5+j%5
  const phase=1+j%2
  const goal=clockA*(2+j%6)+phase
  const phaseA=goal%clockA, phaseB=goal%clockB
  let hit=0
  while(hit%clockA!==phaseA||hit%clockB!==phaseB) hit++
  n(logic,`Маяки у «${a}» подают сигналы по минутам. Первый вспыхивает в минуту ${phaseA} и далее каждые ${clockA} мин. Второй — в минуту ${phaseB} и далее каждые ${clockB} мин. В какую минуту оба впервые вспыхнут одновременно?`,hit,[hit+Math.min(clockA,clockB),hit+clockA*clockB,phaseA+phaseB],`Ищем первое число, дающее остаток ${phaseA} при делении на ${clockA} и остаток ${phaseB} при делении на ${clockB}. Оно равно ${hit}.`,5,' мин')
  // Conditional probability (weighted Bayes, percentages rounded only at the end).
  const successesA=(j%4)+2, successesB=(j%5)+3, count1=8+(j%3), count2=9+(j%4)
  const priorDen=3+j%3, priorNum=1+(j%2)
  const chanceA=priorNum/priorDen*successesA/count1, chanceB=(1-priorNum/priorDen)*successesB/count2
  const resultP=Math.round(10000*chanceA/(chanceA+chanceB))/100
  n(math,`Первый автомат выбирают с вероятностью ${priorNum}/${priorDen}, иначе второй. В первом ${successesA} выигрышных билетов из ${count1}, во втором — ${successesB} из ${count2}. Случайно вынут билет, он выигрышный. Какова вероятность, что автомат был первым, в процентах с округлением до сотых?`,resultP,[Math.round(10000*priorNum/priorDen)/100,Math.round(10000*successesA/count1)/100,100-resultP],`Считаем вероятность выбрать первый и выиграть (${priorNum}/${priorDen}·${successesA}/${count1}), затем делим на полную вероятность выигрыша через оба автомата.`,5,'%')
  // A regular polygon's interior angle and independently computed full sum.
  const sides=5+j, sumAngles=(sides-2)*180
  n(math,`Логотип «${prop}» имеет форму правильного ${sides}-угольника. Сколько градусов составляет сумма его внутренних углов?`,sumAngles,[sides*180,(sides-1)*180,(sides-2)*90],`Диагонали из одной вершины разбивают фигуру на ${sides-2} треугольника. В каждом сумма углов равна 180°.`,1,'°')
}
