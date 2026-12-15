// Keep this versioned URL aligned with the Telegram menu refresh step in deploy-myday-bot.yml.
export const MYDAY_APP_URL = "https://dgworkingww-cpu.github.io/myday/next/?v=20261215.3";
export const MYDAY_REACT_PREVIEW_URL = "https://dgworkingww-cpu.github.io/myday/next/?v=react-preview";

export function buildMydayWelcomeText(): string {
  return [
    "✦ <b>MyDay · Твой день в одном месте</b>",
    "Когда следующая пара? Что сдать до пятницы? Успею после смены? Открой план или просто спроси меня.",
    "📆 <b>Расписание</b>\nПришли фото или Excel. Проверь верхнюю и нижнюю недели, аудитории и преподавателей до сохранения.",
    "🎯 <b>Задачи и домашка</b>\nЗаписывай дела голосом или текстом. Для старта попробуй «Сдать чертёж в пятницу». В /focus найдёшь три главных дела.",
    "⏰ <b>Работа и напоминания</b>\nНапиши «Завтра смена с 9 до 18» или «Напомни в 20:00 проверить курсовую».",
    "📎 <b>Помощь с учёбой</b>\nРазбирай документы, ищи расписание вуза и готовься к занятиям с /prepare.",
    "Синхронизация с приложением сохраняет планы под рукой.\n\n<b>Попробуй спросить</b> «Что у меня сегодня?»",
  ].join("\n\n");
}

export function buildMydayHelpText(): string {
  return [
    "🧭 <b>Как пользоваться MYDAY</b>",
    "Просто напиши, что нужно сделать. Например:",
    "• «Добавь задачу: сдать лабораторную по теплотехнике до пятницы»",
    "• «Напомни завтра в 10:00 позвонить преподавателю»",
    "• «Завтра работа с 19:00 до 23:30»",
    "• «Запиши домашку по деталям машин: исправить чертёж»",
    "• «Какие пары у меня завтра?»",
    "• «Разгрузи голову» — разложу мысли на задачи, события и заметки.",
    "• «Подготовь к теплотехнике» — соберу связанные задания и ближайшие события.",
    "<b>Команды</b>",
    "/today — план на сегодня",
    "/tomorrow — план на завтра",
    "/week — расписание и дела на неделю",
    "/tasks — список задач",
    "/homework — домашние задания",
    "/focus — три главных дела",
    "/dump — разгрузить голову",
    "/prepare предмет — подготовка к предмету",
    "/app — открыть текущую версию приложения",
    "/preview — открыть новую React-версию для тестирования",
    "/id — показать ID чата для настройки уведомлений",
  ].join("\n\n");
}

export function buildMydayWelcomeKeyboard(): Record<string, unknown>[][] {
  return [
    [
      { text: "Сегодня", callback_data: "view:today" },
      { text: "Мои задачи", callback_data: "view:tasks" },
    ],
    [{ text: "Открыть MyDay ↗", web_app: { url: MYDAY_APP_URL } }],
    [{ text: "Завтра", callback_data: "view:tomorrow" }, { text: "На неделю", callback_data: "view:week" }],
    [{ text: "🎯 Фокус", callback_data: "view:focus" }, { text: "Домашка", callback_data: "view:homework" }],
    [{ text: "Как загрузить расписание", callback_data: "view:import" }, { text: "Команды", callback_data: "view:help" }],
  ];
}

export function buildMydayReactPreviewKeyboard(): Record<string, unknown>[][] {
  return [[{ text: "Открыть React-предпросмотр", web_app: { url: MYDAY_REACT_PREVIEW_URL } }]];
}
