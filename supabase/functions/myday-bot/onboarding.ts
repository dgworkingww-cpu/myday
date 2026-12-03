// Keep this versioned URL aligned with the Telegram menu refresh step in deploy-myday-bot.yml.
export const MYDAY_APP_URL = "https://dgworkingww-cpu.github.io/myday/?v=20261201.23";
export const MYDAY_REACT_PREVIEW_URL = "https://dgworkingww-cpu.github.io/myday/next/?v=react-preview";

export function buildMydayWelcomeText(): string {
  return [
    "👋 <b>Добро пожаловать в MYDAY</b>",
    "Твой личный центр учёбы, работы и повседневных дел. Пиши обычными словами — команды запоминать не нужно.",
    "<b>Что умеет MYDAY</b>",
    "🗓 Расписание на день и неделю, включая чётные и нечётные недели.",
    "📝 Задачи и домашка по предметам, сроки и отметки выполнения.",
    "⏰ Напоминания о парах, работе и важных делах.",
    "🎙 Быстрый ввод голосом и обычным сообщением.",
    "📄 Помощь с разбором документов и поиском расписания.",
    "🔄 Синхронизация Telegram и приложения.",
    "Начни с кнопки ниже или напиши: <b>«Что у меня сегодня?»</b>",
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
    [{ text: "Открыть MYDAY", web_app: { url: MYDAY_APP_URL } }],
  ];
}

export function buildMydayReactPreviewKeyboard(): Record<string, unknown>[][] {
  return [[{ text: "Открыть React-предпросмотр", web_app: { url: MYDAY_REACT_PREVIEW_URL } }]];
}
