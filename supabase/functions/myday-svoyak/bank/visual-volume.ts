import type { Question } from "../engine.ts";
import { partyPhotos } from "./real-party.ts";

type Rewrite=readonly [file:string,prompt:string,answer:string,other:readonly [string,string,string],joke:string];
const real:readonly Rewrite[]=[
 ["late/a-real-duck.webp","Какую птицу тут превратили в дом?","Утку",["Пингвина","Гуся","Воробья"],"Здесь даже дверь находится у утки в боку."],
 ["late/a-real-lobster.webp","Какой морепродукт перекормил скульптор?","Омар",["Мидию","Устрицу","Морского ежа"],"На такой порции можно построить террасу."],
 ["late/a-real-shelf.webp","Что будто забыли закрыть великаны?","Книжную полку",["Гардероб","Холодильник","Пенал"],"Огромные корешки книг закрывают фасад."],
 ["late/a-real-dunmore2.webp","Какой фрукт подменил купол?", "Ананас",["Лимон","Киви","Манго"],"Купол достаточно большой, чтобы в пиццу всё-таки не влезть."],
 ["late/a-real-shoe.webp","Какой предмет тут получил окна?","Ботинок",["Шапка","Перчатка","Ремень"],"На фасаде даже есть имитация шнурков."],
 ["late/a-real-alley.webp","Что труднее всего делать вдвоём в этом проходе?","Идти плечом к плечу",["Стоять друг за другом","Смотреть вперёд","Разговаривать"],"Это такая узкая улица, что разговор легче, чем обгон."],
 ["late/a-real-upside.webp","Что у этого дома оказалось прямо у земли?","Крыша",["Дым из трубы","Люстра","Чердак посреди неба"],"Дом выставили буквально вверх тормашками."],
 ["late/a-real-microwave.webp","Какой прибор теперь раздаёт книжки?","Микроволновка",["Тостер","Блендер","Пылесос"],"СВЧ перевели из кухни в отдел чтения."],
 ["late/a-real-penguin.webp","Кого водители должны пропускать по знаку?","Пингвинов",["Уток","Чаек","Фламинго"],"Белый живот и деловой фрак тут не дресс-код водителя."],
 ["late/a-real-dull-boring.webp","Что видно крупно вверху дорожного знака?","Welcome to Dull",["Take a Break","Road Closed","Next Stop"],"Это приветствие гостям посёлка Dull."],
 ["late/a-real-austria.webp","Какого зверя с плаката в Австрии не ждут?","Кенгуру",["Лису","Сову","Зайца"],"Это шутка о том, что Австрию путают с Австралией."],
 ["late/a-real-basket.webp","Какой предмет можно узнать по огромным ручкам?","Корзину",["Кружку","Гитару","Сапог"],"Ручки на крыше, будто офис пора нести на пикник."],
];
const old=new Map(Object.values(partyPhotos).flat().map(x=>[x.q.photo!,x.q]));
const groups:Record<string,{tier:number;q:Question}[]>={};
for(const [i,[file,prompt,answer,rest,explanation]] of real.slice(0,6).entries()){
 const base=old.get(file)!;
 const name="Фасад с причудами";
 (groups[name]??=[]).push({tier:i%5+1,q:{...base,prompt,choices:[answer,...rest],correct:0,explanation,typed:undefined,alt:"Визуальная подсказка к вопросу."}});
}
export const visualVolume=groups;
