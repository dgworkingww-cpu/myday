export type NewPartySection="auction"|"court"|"caption"|"ranking"|"story";
export const newPartyMeta:Record<NewPartySection,{name:string;desc:string;tag:string;people:string}>={
 auction:{name:"Аукцион",desc:"Кто назовёт больше? Поднимай ставку на знания и держи слово.",tag:"Новое · На скорость",people:"3–10"},
 court:{name:"Суд компании",desc:"Нелепое обвинение, дерзкая защита и тайный вердикт друзей.",tag:"Новое · Импровизация",people:"3–10"},
 caption:{name:"Мем-баттл",desc:"Придумай подпись к ситуации. Голосуем вслепую!",tag:"Новое · Мемы",people:"3–10"},
 ranking:{name:"Угадай рейтинг",desc:"Дай тайную оценку от 1 до 10. Угадай мнение друга.",tag:"Новое · Совпадения",people:"3–10"},
 story:{name:"Что было дальше?",desc:"Дописать историю по кругу, открыть сюжет и выбрать лучший поворот.",tag:"Новое · Абсурд",people:"3–10"}
};
