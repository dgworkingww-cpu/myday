const { spawn } = require("node:child_process");
const { chromium, devices, webkit } = require("playwright");

const port = process.env.BROWSER === "webkit" ? 4176 : 4175;
const baseUrl = "http://127.0.0.1:" + port;
let previewOutput = "";
const userId = 42424242;
const cloudUrl = "https://rzgsctbvgzerqizfjhuq.supabase.co/functions/v1/myday-sync";
const pad = (n) => String(n).padStart(2, "0");
const key = (d) => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
const weekStart = (d) => {
  const x = new Date(d);
  x.setHours(12, 0, 0, 0);
  x.setDate(x.getDate() - ((x.getDay() + 6) % 7));
  return key(x);
};

async function waitForCondition(predicate, message) {
  for (let i = 0; i < 60; i += 1) {
    if (predicate()) return;
    await new Promise((resolve) => setTimeout(resolve, 200));
  }
  throw new Error(message);
}

async function openDisclosure(page, selector) {
  const disclosure = page.locator(selector);
  await disclosure.waitFor();
  if (await disclosure.getAttribute("open") === null) await disclosure.locator("summary").click();
}

async function checkFormBounds(page, selector) {
  const failures = await page.locator(selector).evaluateAll((controls) => controls.flatMap((control) => {
    if (!control.getClientRects().length) return [];
    const frame = control.closest(".date-time-frame");
    const isPicker = control.matches('input[type="date"], input[type="time"]');
    if (isPicker && (!frame || getComputedStyle(frame).overflowX !== "hidden")) {
      return [`${control.id} lacks a clipping frame for the native picker`];
    }
    const container = control.closest(".settings-card, .task-modal, .search-modal, .form-grid, .disclosure-content");
    const field = (frame || control).getBoundingClientRect();
    if (container) {
      const box = container.getBoundingClientRect();
      const style = getComputedStyle(container);
      const left = box.left + parseFloat(style.borderLeftWidth) + parseFloat(style.paddingLeft);
      const right = box.right - parseFloat(style.borderRightWidth) - parseFloat(style.paddingRight);
      if (field.left < left - 1 || field.right > right + 1) return [`${control.id || control.type} crosses its section (${field.left}–${field.right}, expected ${left}–${right})`];
    }
    return [];
  }));
  if (failures.length) throw new Error("Form alignment: " + failures.join(", "));
}

async function waitForServer(child) {
  for (let i = 0; i < 80; i += 1) {
    if (child.exitCode !== null) throw new Error("Vite preview exited before starting. Output: " + previewOutput);
    try {
      const response = await fetch(baseUrl + "/myday/next/");
      if (response.ok) return;
    } catch { /* wait for preview server */ }
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  throw new Error("Vite preview did not start");
}

(async () => {
  const today = new Date();
  const day = String(today.getDay());
  const todayKey = key(today);
  const yesterdayKey = key(new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1));
  const remoteData = {
    v: 2,
    settings: {
      theme: "light", morning: "07:30", timezone: "Europe/Moscow", shift: 0,
      notif: true, hwDelay: 60, weekAnchor: weekStart(today), weekAnchorType: "odd",
      notifications: { study: true, work: true, personal: true, updates: true },
    },
    uni: {},
    sched: {
      odd: { [day]: [{ id: "seed-lesson", subj: "Теплотехника", s: "08:30", e: "10:00", room: "214" }] },
      even: { [day]: [{ id: "seed-even-lesson", subj: "Тракторы и автомобили", s: "10:15", e: "11:45", room: "105" }] },
      work: {}, workDates: {}, fixed: {}, cycle: {}, dates: {},
    },
    scheduleConfig: { studyMode: "alternating", cycleWeeks: 2, cycleAnchor: "", selectedDate: "" },
    workConfig: { mode: "weekly", pattern: ["work", "work", "off", "off"], anchorDate: "", start: "09:00", end: "18:00", title: "Рабочая смена", exceptions: {} },
    tasks: [
      { id: "from-bot", title: "Задача из Telegram", desc: "", space: "personal", cat: "Личные дела", due: todayKey, prio: 1, status: 0 },
      { id: "overdue-seed", title: "Просроченная задача из Telegram", desc: "", space: "personal", cat: "Личные дела", due: yesterdayKey, prio: 2, status: 0 },
    ],
    inbox: [], fired: {}, done: [], habits: [],
    subjects: [{ id: "subject-1", name: "Теплотехника" }],
    hw: [{ id: "homework-1", subj: "subject-1", title: "Подготовить лабораторную", due: todayKey, status: 0 }],
    exc: [],
    events: [{ id: "event-1", title: "Контрольная", date: todayKey, time: "16:00", type: "Событие" }],
  };
  let revision = 4;
  const cloudActions = [];
  let pauseLoad;
  let loadPaused = false;
  const preview = spawn(process.execPath, ["node_modules/vite/bin/vite.js", "preview", "--host", "127.0.0.1", "--port", String(port), "--strictPort", "--bypass-lock"], {
    cwd: __dirname + "/..", stdio: ["ignore", "pipe", "pipe"],
  });
  preview.stdout.on("data", (chunk) => { previewOutput += chunk.toString(); });
  preview.stderr.on("data", (chunk) => { previewOutput += chunk.toString(); });
  const browserType = process.env.BROWSER === "webkit" ? webkit : chromium;
  const browser = await browserType.launch({ headless: true, ...(process.env.CHROMIUM_EXECUTABLE && browserType === chromium ? { executablePath: process.env.CHROMIUM_EXECUTABLE } : {}) });
  const device = browserType === webkit ? devices["iPhone 13"] : {};
  const context = await browser.newContext({ ...device, viewport: { width: 390, height: 844 }, locale: "ru-RU", serviceWorkers: "block" });
  const page = await context.newPage();
  page.setDefaultTimeout(15000);
  // Keep the reminder smoke test independent of the CI runner timezone and wall clock.
  await page.clock.setFixedTime(new Date(today.getFullYear(), today.getMonth(), today.getDate(), 15, 30));
  await page.addInitScript(() => {
    window.__mydayNotifications = [];
    class MockNotification {
      static permission = "granted";
      constructor(title, options) { window.__mydayNotifications.push({ title, body: options?.body || "" }); }
      static requestPermission() { return Promise.resolve("granted"); }
    }
    Object.defineProperty(window, "Notification", { configurable: true, value: MockNotification });
  });
  const pageErrors = [], consoleErrors = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));
  page.on("console", (message) => { if (message.type() === "error") consoleErrors.push(message.text()); });

  try {
    await waitForServer(preview);
    await page.route("**/backend-config.js", (route) => route.fulfill({
      status: 200, contentType: "application/javascript",
      body: 'window.MYDAY_CONFIG={supabaseUrl:"https://rzgsctbvgzerqizfjhuq.supabase.co",supabaseAnonKey:"test-publishable-key",edgeFunctionName:"myday-sync"};',
    }));
    await page.route("https://telegram.org/**", (route) => route.fulfill({
      status: 200, contentType: "application/javascript",
      body: 'window.Telegram={WebApp:{initData:"signed-test-init-data",initDataUnsafe:{user:{id:42424242}},colorScheme:"light",ready(){},expand(){},setHeaderColor(){},setBackgroundColor(){},onEvent(){},offEvent(){}}};',
    }));
    await page.route(cloudUrl, async (route) => {
      if (route.request().method() === "OPTIONS") {
        return route.fulfill({ status: 200, headers: {
          "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Methods": "POST, OPTIONS",
          "Access-Control-Allow-Headers": "content-type, apikey",
        }});
      }
      const body = route.request().postDataJSON();
      cloudActions.push(body.action);
      if (body.action === "load") {
        if (pauseLoad) {
          loadPaused = true;
          await pauseLoad;
        }
        return route.fulfill({ status: 200, contentType: "application/json", headers: { "Access-Control-Allow-Origin": "*" }, body: JSON.stringify({ data: remoteData, revision }) });
      }
      if (body.action === "save") {
        if (Number(body.expectedRevision) !== revision) {
          return route.fulfill({ status: 409, contentType: "application/json", headers: { "Access-Control-Allow-Origin": "*" }, body: JSON.stringify({ conflict: true, data: remoteData, revision }) });
        }
        for (const name of Object.keys(remoteData)) delete remoteData[name];
        Object.assign(remoteData, JSON.parse(JSON.stringify(body.data)));
        revision += 1;
        return route.fulfill({ status: 200, contentType: "application/json", headers: { "Access-Control-Allow-Origin": "*" }, body: JSON.stringify({ ok: true, revision }) });
      }
      return route.fulfill({ status: 400, contentType: "application/json", body: JSON.stringify({ error: "Unknown action" }) });
    });

    await page.goto(baseUrl + "/myday/next/", { waitUntil: "domcontentloaded" });
    const viewportContent = await page.locator('meta[name="viewport"]').getAttribute("content");
    if (!viewportContent || /maximum-scale|user-scalable=no/.test(viewportContent)) throw new Error("The viewport blocks user-controlled zoom");
    const noHorizontalOverflow = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1);
    if (!noHorizontalOverflow) throw new Error("The app shell overflows horizontally on a mobile viewport");
    await page.getByRole("heading", { name: "Сегодня", exact: true }).waitFor({ timeout: 10000 });
    const wave = page.locator(".day-wave").first();
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await wave.waitFor();
    await page.locator(".day-meter svg").waitFor();
    await page.locator(".celestial").waitFor();
    const assertHeaderMotion = async () => {
      const before = await wave.evaluate(node => ({
        left: node.getBoundingClientRect().left,
        orbitWidth: document.querySelector(".day-orbit").getBoundingClientRect().width,
      }));
      await page.waitForFunction(({ left, orbitWidth }) =>
        Math.abs(document.querySelector(".day-wave").getBoundingClientRect().left - left) > 5 &&
        Math.abs(document.querySelector(".day-orbit").getBoundingClientRect().width - orbitWidth) > 2,
        before, { timeout: 8000, polling: 100 });
    };
    await assertHeaderMotion();
    const checkCompactHeading = async () => {
      await page.locator(".app-shell:not([data-tab=today]) .page-heading").waitFor();
      if(await page.locator(".day-sky").count() || await page.locator(".page-heading").evaluate(el=>el.offsetHeight>80)) throw Error("Oversized secondary heading");
    };
    await page.waitForFunction(()=>getComputedStyle(document.querySelector(".celestial")).animationName==="sky-rise");
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.waitForFunction(()=>getComputedStyle(document.querySelector(".celestial")).animationName==="none");
    await page.waitForFunction(() => getComputedStyle(document.querySelector(".day-wave")).animationName === "none");
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.getByText("Задача из Telegram", { exact: true }).waitFor({ timeout: 10000 });
    await page.getByRole("heading", { name: "Просрочено", exact: true }).waitFor({ timeout: 10000 });
    await page.getByText("Просроченная задача из Telegram", { exact: true }).waitFor({ timeout: 10000 });
    const navTabs = page.locator(".bottom-nav .nav-item");
    if (await navTabs.count() !== 6) throw new Error("Bottom navigation must contain exactly six direct tabs");
    const tabLabels = await navTabs.locator("span").allTextContents();
    if (tabLabels.join("|") !== "Сегодня|План|Задачи|Учёба|Игры|Ещё") throw new Error("Unexpected bottom navigation tabs: " + tabLabels.join("|") );
    const timeline = page.locator("ol.day-timeline .timeline-item");
    await timeline.first().waitFor();
    const timelineText = await timeline.allTextContents();
    const timelineTimes = timelineText.map((value) => value.match(/^\d{1,2}:\d{2}/)?.[0]).filter(Boolean);
    if (!timelineText.some((value) => value.includes("Теплотехника")) || !timelineText.some((value) => value.includes("Контрольная")) || timelineTimes.length < 2) {
      throw new Error("Day timeline did not combine lessons and timed events: " + timelineText.join(" | "));
    }
    if (timelineTimes.join("|") !== [...timelineTimes].sort().join("|")) throw new Error("Mixed day schedule is not in chronological order: " + timelineTimes.join(", "));
    const focus = page.locator(".prism-next");
    if (await focus.count()!==1 || !(await focus.innerText()).includes("Контрольная") || !(await focus.innerText()).includes("30 мин")) throw Error("Next appointment missing from day header");
    await focus.click();
    if (!await page.locator('.timeline-item[data-status=next]').evaluate(el=>el===document.activeElement)) throw Error("Appointment shortcut did not focus the next item");
    await page.evaluate(()=>window.scrollTo(0,0));
    const strip = page.locator(".week-days");
    const selected = strip.locator('[aria-pressed="true"]');
    const plusWeek = key(new Date(today.getFullYear(),today.getMonth(),today.getDate()+7));
    if(await strip.locator("button").count()!==7 || await selected.getAttribute("data-date")!==todayKey) throw Error("Home week should start on today");
    for (const width of [320,360,430,390]) {
      await page.setViewportSize({width,height:844});
      const fits=await strip.evaluate(el=>Array.from(el.querySelectorAll("button")).every(b=>{
        const rect=b.getBoundingClientRect();
        return rect.left>=0 && rect.right<=innerWidth && rect.height>=44 && b.scrollWidth<=b.clientWidth+1;
      }));
      if(!fits) throw Error("Home date buttons overflow at "+width);
      const toolbarOK = await page.locator(".topbar button").evaluateAll(buttons=>buttons.every(b=>{
        const r=b.getBoundingClientRect();
        return r.left>=0 && r.right<=innerWidth && r.width>=44 && r.height>=44;
      }));
      if(!toolbarOK) throw Error("Toolbar touch targets at "+width);
    }
    const lastDate = strip.locator("button").last();
    await lastDate.click();
    if(await selected.getAttribute("data-date")!==await lastDate.getAttribute("data-date")) throw Error("Cannot pick day by tapping");
    await page.waitForFunction(() => {
      const current = document.querySelector('.week-days button[aria-pressed=true]');
      const indicator = document.querySelector('.prism-week-selection > div');
      if (!current || !indicator) return false;
      const a = current.getBoundingClientRect(), b = indicator.getBoundingClientRect();
      return Math.abs(a.left - b.left) < 1 && Math.abs(a.width - b.width) < 1;
    }, null, {timeout: 2000});

    if(await selected.getAttribute("data-date")!==todayKey) await page.locator(".week-reset").click();
    await page.getByRole("button",{name:"Следующая неделя",exact:true}).click();
    if(await selected.getAttribute("data-date")!==plusWeek || await page.locator(".timeline-status, .prism-next").count()) throw Error("Week switch changed weekday or left live badges on future dates");
    await page.locator(".add-button").click();
    if(await page.locator("#task-date").inputValue()!==plusWeek) throw Error("Task ignored selected date");
    await page.getByRole("dialog").getByRole("button",{name:"Закрыть"}).click();
    await page.getByRole("dialog").waitFor({state:"hidden"});
    await strip.evaluate(node=>{
      for(const [name,x] of [["pointerdown",60],["pointerup",180]])
        node.dispatchEvent(new PointerEvent(name,{bubbles:true,pointerType:"touch",pointerId:1,isPrimary:true,button:0,clientX:x,clientY:20}));
    });
    if(await selected.getAttribute("data-date")!==todayKey) throw Error("Swipe failed");
    await page.getByRole("button",{name:"Предыдущая неделя",exact:true}).click();
    await page.locator(".week-reset").click();
    await page.getByRole("button",{name:"Открыть настройки"}).click();
    const finder=page.getByRole("searchbox",{name:"Поиск по настройкам"});
    await finder.fill("утрен");
    if(await page.locator(".settings-browser .settings-card:visible").count()!==1 || !await page.locator("#morning-time").isVisible()) throw Error("Settings search mismatch");
    await finder.fill("");
    if(await page.locator("#rolling-week").isVisible()) throw Error("Home settings should start collapsed");
    await openDisclosure(page,"#prefs-home");
    await page.locator("#rolling-week").check();
    await page.getByRole("button",{name:"Закрыть настройки"}).click();
    await strip.waitFor();
    if(await strip.locator("button").first().getAttribute("data-date")!==todayKey) throw Error("Rolling week must start on today");
    const taskTouchTargets = await page.locator(".task-check, .delete-task").evaluateAll((nodes) => nodes.map((node) => { const r = node.getBoundingClientRect(); return { width: r.width, height: r.height }; }));
    if (taskTouchTargets.some((target) => target.width < 43.9 || target.height < 43.9)) throw new Error("Task action touch target is smaller than 44px: " + JSON.stringify(taskTouchTargets));
    await page.waitForFunction(() => window.__mydayNotifications?.some((item) => item.title === "Срок сегодня"), null, { timeout: 8000 });
    await page.waitForFunction(() => window.__mydayNotifications?.some((item) => item.title === "Занятия закончились"), null, { timeout: 8000 });
    await page.locator(".bottom-nav .nav-item").nth(3).click();
    await checkCompactHeading();
    await page.getByText("Теплотехника", { exact: true }).first().waitFor();
    const selectedLessonDate=await page.locator(".schedule-day.active").innerText();
    await page.getByRole("button",{name:"Неделя вперёд"}).click();
    if(await page.locator(".schedule-day.active").innerText()===selectedLessonDate)throw Error("Schedule week did not shift");
    await page.getByRole("button",{name:"Вернуть текущую неделю"}).click();
    const scheduleOverflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    if (scheduleOverflow) throw new Error("Schedule tab overflows horizontally on mobile");
    const scheduleTouchTargets = await page.locator(".schedule-space-switch button, .schedule-delete").evaluateAll((nodes) => nodes.map((node) => { const r = node.getBoundingClientRect(); return { width: r.width, height: r.height }; }));
    if (scheduleTouchTargets.some((target) => target.width < 43.9 || target.height < 43.9)) throw new Error("Schedule action touch target is smaller than 44px: " + JSON.stringify(scheduleTouchTargets));
    await page.getByText("Подготовить лабораторную").waitFor();
    await page.getByText("08:30").waitFor();

    await page.getByRole("button", { name: "Изменить пару только на " + todayKey }).first().click();
    await checkFormBounds(page, ".task-modal .text-field");
    await page.locator("#schedule-start").fill("08:45");
    await page.getByRole("button", { name: "Сохранить", exact: true }).click();
    await waitForCondition(() => remoteData.exc.some((item) => item.date === todayKey && item.lid === "seed-lesson" && item.type === "mod" && item.o?.s === "08:45"), "One-day lesson edit did not synchronize");
    await page.getByText("08:45").waitFor();
    await page.getByRole("button", { name: "Отменить пару только на " + todayKey }).first().click();
    await waitForCondition(() => remoteData.exc.some((item) => item.date === todayKey && item.lid === "seed-lesson" && item.type === "cancel"), "One-day lesson cancellation did not synchronize");
    await page.getByRole("button", { name: "Вернуть", exact: true }).click();
    await waitForCondition(() => !remoteData.exc.some((item) => item.date === todayKey && item.lid === "seed-lesson"), "Restoring a cancelled lesson did not synchronize");
    await page.getByText("08:30").waitFor();

    await page.getByRole("button", { name: "На эту дату" }).click();
    await page.locator("#schedule-title").fill("Тестовая дополнительная пара");
    await page.locator("#schedule-start").fill("14:00");
    await page.locator("#schedule-end").fill("15:00");
    await page.getByRole("button", { name: "Сохранить", exact: true }).click();
    await waitForCondition(() => remoteData.exc.some((item) => item.date === todayKey && item.type === "add" && item.o?.subj === "Тестовая дополнительная пара"), "One-day extra lesson did not synchronize");
    await page.locator(".schedule-entry").filter({ hasText: "Тестовая дополнительная пара" }).getByRole("button", { name: "Удалить запись" }).click();
    await waitForCondition(() => !remoteData.exc.some((item) => item.date === todayKey && item.type === "add" && item.o?.subj === "Тестовая дополнительная пара"), "Removing one-day extra lesson did not synchronize");

    await page.getByRole("button", { name: "На эту дату" }).click();
    await page.getByRole("button", { name: "Закрыть" }).click();
    await page.getByRole("button", { name: "Добавить занятие", exact: true }).click();
    await page.locator("#schedule-title").fill("Обычная пара после закрытия исключения");
    await page.locator("#schedule-start").fill("15:00");
    await page.locator("#schedule-end").fill("16:00");
    await page.getByRole("button", { name: "Сохранить", exact: true }).click();
    await waitForCondition(() => remoteData.sched.odd[day]?.some((item) => item.subj === "Обычная пара после закрытия исключения"), "Closing an exception form did not reset the next regular lesson form");
    await page.locator(".schedule-entry").filter({ hasText: "Обычная пара после закрытия исключения" }).getByRole("button", { name: "Удалить запись" }).click();
    await waitForCondition(() => !remoteData.sched.odd[day]?.some((item) => item.subj === "Обычная пара после закрытия исключения"), "Regular lesson after exception reset did not delete");

    await page.getByRole("button", { name: "Добавить занятие", exact: true }).click();
    await page.locator("#schedule-title").fill("Тестовая новая пара");
    await page.locator("#schedule-start").fill("12:00");
    await page.locator("#schedule-end").fill("13:30");
    await page.getByRole("button", { name: "Сохранить", exact: true }).click();
    await page.waitForFunction(() => {
      const profile = JSON.parse(localStorage.getItem("myday2:user:42424242") || "{}");
      return Object.values(profile.sched?.odd || {}).some((items) => Array.isArray(items) && items.some((item) => item.subj === "Тестовая новая пара"));
    }, null, { timeout: 8000 });
    await waitForCondition(() => remoteData.sched.odd[day]?.some((item) => item.subj === "Тестовая новая пара"), "New study lesson was not synchronized into the active lower-week bucket");
    await page.getByRole("button", { name: "Удалить запись" }).last().click();
    await waitForCondition(() => !remoteData.sched.odd[day]?.some((item) => item.subj === "Тестовая новая пара"), "Study lesson deletion did not synchronize");

    await page.locator(".schedule-space-switch button").nth(1).click();
    await page.getByRole("button", { name: "Добавить смену", exact: true }).click();
    await page.locator("#schedule-title").fill("Тестовая разовая смена");
    await page.locator("#schedule-start").fill("17:00");
    await page.locator("#schedule-end").fill("21:00");
    if (await page.locator(".repeat-choice input").isChecked()) throw new Error("New work shift unexpectedly defaults to weekly repetition");
    await page.getByRole("button", { name: "Сохранить", exact: true }).click();
    await page.waitForFunction((date) => {
      const profile = JSON.parse(localStorage.getItem("myday2:user:42424242") || "{}");
      return (profile.sched?.workDates?.[date] || []).some((item) => item.subj === "Тестовая разовая смена");
    }, todayKey, { timeout: 8000 });
    await waitForCondition(() => remoteData.sched.workDates[todayKey]?.some((item) => item.subj === "Тестовая разовая смена"), "One-off work shift did not reach cloud profile");
    if (Object.values(remoteData.sched.work || {}).flat().some((item) => item.subj === "Тестовая разовая смена")) throw new Error("One-off work shift leaked into weekly schedule");
    await page.getByRole("button", { name: "Удалить запись" }).click();
    await waitForCondition(() => !remoteData.sched.workDates[todayKey]?.some((item) => item.subj === "Тестовая разовая смена"), "One-off work shift deletion did not synchronize");

    await page.locator(".schedule-space-switch button").nth(0).click();
    await page.getByRole("button", { name: "Добавить предмет" }).click();
    await page.locator("#subject-name").fill("Тестовый предмет");
    await page.getByRole("button", { name: "Сохранить предмет" }).click();
    await page.getByText("Тестовый предмет", { exact: true }).waitFor();
    await waitForCondition(() => remoteData.subjects.some((subject) => subject.name === "Тестовый предмет"), "New subject did not synchronize to the cloud profile");
    await page.getByRole("button", { name: "Изменить предмет Тестовый предмет" }).click();
    await page.locator("#subject-name").fill("Изменённый тестовый предмет");
    await page.getByRole("checkbox", { name: /Зачёт получен/ }).check();
    await page.getByRole("button", { name: "Сохранить изменения" }).click();
    await waitForCondition(() => remoteData.subjects.some((subject) => subject.name === "Изменённый тестовый предмет" && subject.closed === true), "Subject edit and completion status did not synchronize");

    await page.getByRole("button", { name: "Добавить домашнее задание" }).click();
    await checkFormBounds(page, ".task-modal .text-field");
    await page.locator("#homework-title").fill("Тестовое домашнее задание");
    await page.locator("#homework-subject").selectOption({ label: "Изменённый тестовый предмет" });
    await page.getByRole("button", { name: "Сохранить задание" }).click();
    await page.getByText("Тестовое домашнее задание").waitFor();
    await waitForCondition(() => remoteData.hw.some((item) => item.title === "Тестовое домашнее задание"), "New homework did not synchronize to the cloud profile");
    await page.getByRole("button", { name: "Изменить домашнее задание Тестовое домашнее задание" }).click();
    await page.locator("#homework-description").fill("Описание лабораторной работы");
    await page.locator("#homework-status").selectOption("2");
    await page.getByRole("button", { name: "Сохранить изменения" }).click();
    await waitForCondition(() => remoteData.hw.some((item) => item.title === "Тестовое домашнее задание" && item.desc === "Описание лабораторной работы" && item.status === 2), "Homework editing did not synchronize");
    await page.getByRole("button", { name: "Поиск" }).click();
    await page.locator(".search-modal input").fill("Тестовое домашнее задание");
    await page.locator(".search-results button").click();
    await page.getByRole("heading", { name: "Учёба" }).waitFor();
    await page.getByRole("button", { name: "Удалить предмет Изменённый тестовый предмет" }).click();
    await waitForCondition(() => !remoteData.subjects.some((subject) => subject.name === "Изменённый тестовый предмет"), "Subject deletion did not synchronize to the cloud profile");
    await waitForCondition(() => remoteData.hw.find((item) => item.title === "Тестовое домашнее задание")?.subj === "", "Deleting a subject orphaned or removed its homework");
    await page.getByRole("button", { name: "Удалить домашнее задание Тестовое домашнее задание" }).click();
    await waitForCondition(() => !remoteData.hw.some((item) => item.title === "Тестовое домашнее задание"), "Homework deletion did not synchronize to the cloud profile");

    await page.locator('.bottom-nav [data-prism-tab="more"]').click();
    await checkCompactHeading();
    await page.locator(".more-settings-link").click();
    await openDisclosure(page,"#prefs-study");
    await openDisclosure(page,"#prefs-alerts");
    await checkFormBounds(page, "#week-anchor, #morning-time");
    await page.locator("#study-mode").selectOption("hybrid");
    await waitForCondition(() => remoteData.scheduleConfig.studyMode === "hybrid", "Hybrid schedule mode did not synchronize");
    await page.locator(".bottom-nav .nav-item").nth(3).click();
    await page.getByRole("button", { name: "Постоянное", exact: true }).click();
    await page.getByRole("button", { name: "Добавить занятие", exact: true }).click();
    await page.locator("#schedule-title").fill("Постоянная пара для гибридного режима");
    await page.locator("#schedule-start").fill("16:00");
    await page.locator("#schedule-end").fill("17:00");
    await page.getByRole("button", { name: "Сохранить", exact: true }).click();
    await waitForCondition(() => remoteData.sched.fixed[day]?.some((item) => item.subj === "Постоянная пара для гибридного режима"), "Hybrid fixed lesson was not saved to the fixed bucket");
    await page.locator(".schedule-entry").filter({ hasText: "Постоянная пара для гибридного режима" }).getByRole("button", { name: "Удалить запись" }).click();
    await waitForCondition(() => !remoteData.sched.fixed[day]?.some((item) => item.subj === "Постоянная пара для гибридного режима"), "Hybrid fixed lesson deletion targeted the wrong schedule bucket");
    await page.locator('.bottom-nav [data-prism-tab="more"]').click();
    await page.locator(".more-settings-link").click();
    await openDisclosure(page,"#prefs-study");
    await openDisclosure(page,"#prefs-alerts");
    await page.locator("#study-mode").selectOption("alternating");
    await waitForCondition(() => remoteData.scheduleConfig.studyMode === "alternating", "Hybrid schedule mode did not return to alternating");
    await page.locator("#study-mode").selectOption("cycle");
    await page.locator("#cycle-weeks").selectOption("3");
    await checkFormBounds(page, "#week-anchor, #cycle-anchor, #morning-time");
    await page.locator("#cycle-anchor").fill("2026-11-30");
    await page.locator("#week-anchor").fill("2026-11-30");
    await page.locator("#week-anchor-type").selectOption("odd");
    await waitForCondition(() => remoteData.scheduleConfig.studyMode === "cycle" && Number(remoteData.scheduleConfig.cycleWeeks) === 3 && remoteData.settings.weekAnchorType === "odd", "Study schedule preferences did not synchronize");
    await page.locator("#study-mode").selectOption("alternating");
    await page.locator("#cycle-anchor").count().then((count) => { if (count) return page.locator("#cycle-anchor").fill(""); });
    await page.locator("#week-anchor").fill(weekStart(today));
    await waitForCondition(() => remoteData.scheduleConfig.studyMode === "alternating" &&
      remoteData.settings.weekAnchor === weekStart(today), "Study schedule mode and week anchor did not return to the initial settings");

    await openDisclosure(page,"#prefs-data");
    const backupDownloadPromise = page.waitForEvent("download");
    await page.getByRole("button", { name: "Скачать резервную копию" }).click();
    const backupDownload = await backupDownloadPromise;
    if (!backupDownload.suggestedFilename().startsWith("myday-backup-")) throw new Error("Backup export returned an unexpected filename");

    page.on("dialog", (dialog) => { void dialog.accept(); });
    const backupData = JSON.parse(JSON.stringify(remoteData));
    backupData.settings.morning = "06:45";
    await page.locator(".backup-import input").setInputFiles({
      name: "myday-smoke-backup.json",
      mimeType: "application/json",
      buffer: Buffer.from(JSON.stringify(backupData)),
    });
    await waitForCondition(() => remoteData.settings.morning === "06:45", "Backup import did not restore the selected profile data");

    await page.locator(".bottom-nav .nav-item").nth(2).click();
    await checkCompactHeading();
    const taskOpener = page.locator('.add-button[aria-label="Добавить задачу"]');
    await taskOpener.focus();
    await page.keyboard.press("Enter");
    const taskDialog = page.getByRole("dialog", { name: "Добавить задачу" });
    await taskDialog.waitFor();
    if (!await page.locator("#task-title").evaluate((input) => input === document.activeElement)) {
      throw new Error("Opening the task form did not focus its title field");
    }
    const advancedFields = taskDialog.locator("details#task-advanced");
    if (await advancedFields.getAttribute("open") !== null) throw new Error("Advanced task fields should start collapsed");
    const dueDate = taskDialog.locator("#task-date");
    for (const [label, expectedDate] of [["Завтра", key(new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1))], ["Без срока", ""], ["Сегодня", todayKey]]) {
      await taskDialog.getByRole("button", { name: label, exact: true }).click();
      if (await dueDate.inputValue() !== expectedDate) throw new Error("Task due-date preset '" + label + "' selected " + await dueDate.inputValue() + " instead of " + expectedDate);
    }
    await taskDialog.getByText("Дополнительные поля", { exact: true }).click();
    if (await advancedFields.getAttribute("open") === null) throw new Error("Advanced task fields did not expand");
    await checkFormBounds(page, ".task-modal .text-field");
    await taskDialog.getByRole("button", { name: "Закрыть" }).focus();
    await page.keyboard.press("Shift+Tab");
    if (!await taskDialog.evaluate((dialog) => dialog.contains(document.activeElement))) {
      throw new Error("Keyboard focus escaped the task form");
    }
    await page.keyboard.press("Escape");
    await taskDialog.waitFor({ state: "hidden" });
    await page.waitForFunction(() => document.activeElement === document.querySelector('.add-button[aria-label="Добавить задачу"]'), null, { timeout: 5000 });
    await page.locator('.add-button[aria-label="Добавить задачу"]').click();
    await page.locator("#task-title").fill("Задача из React smoke test");
    await openDisclosure(page, "#task-advanced");
    await page.locator("#task-repeat").selectOption("w");
    await page.locator("#task-minutes").fill("45");
    await page.locator("#task-subtask-input").fill("Проверить источники");
    await page.locator(".task-subtasks-editor .feature-inline-form button").click();
    await page.getByRole("button", { name: "Сохранить задачу" }).click();
    await page.waitForFunction(() => {
      const profile = JSON.parse(localStorage.getItem("myday2:user:42424242") || "{}");
      return profile.tasks?.some((task) => task.title === "Задача из React smoke test");
    }, null, { timeout: 8000 });
    await waitForCondition(() => remoteData.tasks.some((task) => task.title === "Задача из React smoke test"), "New task did not synchronize to the cloud profile");
    await page.locator('.filter-row[aria-label="Фильтр задач"]').getByRole("button", { name: "Все", exact: true }).click();
    const smokeTaskCard = page.locator(".task-card").filter({ hasText: "Задача из React smoke test" });
    await smokeTaskCard.getByRole("button", { name: "Изменить задачу" }).click();
    await page.locator("#task-title").fill("Изменённая задача из React smoke test");
    await openDisclosure(page, "#task-advanced");
    await page.locator("#task-description").fill("Описание задачи тоже сохраняется");
    await page.locator("#task-category").fill("Проверка");
    await page.locator(".subtask-editor-row").getByRole("button", { name: "Выполнить подзадачу" }).click();
    await page.getByRole("button", { name: "Сохранить изменения" }).click();
    await waitForCondition(() => remoteData.tasks.some((task) => task.title === "Изменённая задача из React smoke test" && task.desc === "Описание задачи тоже сохраняется" && task.cat === "Проверка" && task.mins === 45 && task.subs?.[0]?.d === true), "Task editing, subtask state and time estimate did not synchronize");
    const editedTaskCard = page.locator(".task-card").filter({ hasText: "Изменённая задача из React smoke test" });
    await editedTaskCard.getByRole("button", { name: "Отметить выполненной" }).click();
    await page.locator(".completion-toast button").click();
    await page.waitForFunction(() => {
      const tasks = JSON.parse(localStorage.getItem("myday2:user:42424242")).tasks
        .filter(task => task.title === "Изменённая задача из React smoke test");
      return tasks.length === 1 && tasks[0].status !== 2 && tasks[0].subs[0].d;
    });
    await editedTaskCard.getByRole("button", { name: "Отметить выполненной" }).click();
    const nextWeek = new Date(todayKey + "T12:00:00"); nextWeek.setDate(nextWeek.getDate() + 7);
    const nextWeekKey = key(nextWeek);
    await waitForCondition(() => remoteData.tasks.some((task) => task.title === "Изменённая задача из React smoke test" && task.status === 2) &&
      remoteData.tasks.some((task) => task.title === "Изменённая задача из React smoke test" && task.status !== 2 && task.due === nextWeekKey && task.subs?.[0]?.d === false), "Completing a recurring task did not create its next occurrence");
    await page.getByRole("button", { name: "Готово", exact: true }).click();
    await page.locator(".task-card.completed").filter({ hasText: "Изменённая задача из React smoke test" }).getByRole("button", { name: "Удалить задачу" }).click();
    await waitForCondition(() => remoteData.tasks.filter((task) => task.title === "Изменённая задача из React smoke test").length === 1, "Completed recurring task deletion did not synchronize");
    await page.getByRole("button", { name: "Активные", exact: true }).click();
    await page.locator(".task-card").filter({ hasText: "Изменённая задача из React smoke test" }).getByRole("button", { name: "Удалить задачу" }).click();
    await waitForCondition(() => !remoteData.tasks.some((task) => task.title === "Изменённая задача из React smoke test"), "Next recurring task deletion did not synchronize");

    await page.locator(".bottom-nav .nav-item").nth(1).click();
    await checkCompactHeading();
    await page.locator(".plan-agenda").getByText("Теплотехника", { exact: true }).waitFor();
    await page.getByRole("button",{name:"Следующий день"}).click();
    await page.getByRole("button",{name:"Предыдущий день"}).click();
    const calendarViews = page.getByRole("group", {name: "Вид календаря"});
    await calendarViews.getByRole("button", {name:"Неделя",exact:true}).click();
    const weekGrid = page.getByRole("region", {name:"Сетка недели"});
    const gridDates = weekGrid.locator(".prism-grid-date");
    if (await gridDates.count() !== 7 || !(await gridDates.last().innerText()).startsWith("Вс")) throw Error("Weekly calendar is missing Sunday or has an incorrect number of days");
    const initialWeek = await weekGrid.locator("[aria-live=polite]").innerText();
    await weekGrid.getByRole("button", { name: "Вперёд на неделю" }).click();
    if (await weekGrid.locator("[aria-live=polite]").innerText() === initialWeek) throw Error("Weekly calendar did not advance");
    await weekGrid.getByRole("button", { name: "Назад на неделю" }).click();
    await gridDates.last().click();
    if (await gridDates.last().getAttribute("aria-pressed") !== "true") throw Error("Sunday cannot be selected in the weekly grid");
    await weekGrid.locator(".prism-grid-day").last().locator(".prism-grid-free").press("Enter");
    const railDraft = page.getByRole("dialog", {name:"Новое событие"});
    await railDraft.waitFor();
    if (new Date((await railDraft.locator("#event-date").inputValue()) + "T12:00:00").getDay() !== 0 ||
        await railDraft.locator("#event-time").inputValue() !== "12:00") throw Error("Weekly rail did not prefill the clicked date and time");
    await page.keyboard.press("Escape");
    await railDraft.waitFor({state:"hidden"});
    await calendarViews.getByRole("button", {name:"Месяц",exact:true}).click();
    await page.getByRole("button", { name: "Следующий месяц" }).click();
    const nextMonthDay = page.locator(".calendar-day").first();
    await nextMonthDay.click();
    if (await nextMonthDay.getAttribute("aria-pressed") !== "true") throw new Error("The selected calendar day is not announced");
    await page.getByRole("button", { name: "К сегодня", exact: true }).click();
    await page.locator('.calendar-day[aria-current="date"][aria-pressed="true"]').waitFor();
    await page.getByRole("button", { name: "Добавить событие", exact: true }).click();
    await checkFormBounds(page, ".task-modal .text-field");
    await page.locator("#event-title").fill("Событие из React smoke test");
    await page.locator("#event-time").fill("14:30");
    await page.getByRole("button", { name: "Сохранить событие" }).click();
    await page.getByText("Событие из React smoke test").waitFor();
    await waitForCondition(() => remoteData.events.some((event) => event.title === "Событие из React smoke test"), "New calendar event did not synchronize to the cloud profile");
    await page.locator(".event-row").filter({ hasText: "Событие из React smoke test" }).getByRole("button", { name: "Изменить событие Событие из React smoke test" }).click();
    await page.locator("#event-title").fill("Изменённое событие из React smoke test");
    await page.locator("#event-note").fill("Описание события");
    await page.locator("#event-end-time").fill("15:30");
    await page.getByRole("button", { name: "Сохранить изменения" }).click();
    await waitForCondition(() => remoteData.events.some((event) => event.title === "Изменённое событие из React smoke test" && event.note === "Описание события" && event.endTime === "15:30"), "Calendar event editing did not synchronize");
    const beforeQuickEdit = remoteData.events.find(event=>event.title === "Изменённое событие из React smoke test");
    await calendarViews.getByRole("button", {name:"Неделя",exact:true}).click();
    await weekGrid.locator('.prism-grid-block[title="Изменённое событие из React smoke test"]').click();
    const quickEdit = page.getByRole("dialog",{name:"Редактировать событие"});
    if (await quickEdit.locator("#event-time").inputValue()!=="14:30") throw Error("Week edit opened the wrong event");
    await quickEdit.locator("#event-end-time").fill("");
    await quickEdit.getByRole("button",{name:"Сохранить изменения"}).click();
    await waitForCondition(()=>remoteData.events.some(event=>event.id===beforeQuickEdit.id&&event.note==="Описание события"&&!event.endTime),"Quick week edit could not clear end time without replacing the event");
    await page.getByRole("button", { name: "Поиск" }).click();
    await page.locator(".search-modal input").fill("Изменённое событие из React smoke test");
    await page.locator(".search-results button").click();
    await page.getByRole("heading", { name: "Календарь" }).waitFor();
    await page.getByRole("button", { name: "Удалить событие Изменённое событие из React smoke test" }).click();
    await waitForCondition(() => !remoteData.events.some((event) => event.title === "Изменённое событие из React smoke test"), "Calendar event deletion did not synchronize to the cloud profile");

    // Restored legacy feature parity: habits, inbox, work rotation, dashboard, university and bulk schedule.
    await page.locator('.bottom-nav [data-prism-tab="more"]').click();
    await openDisclosure(page, "details#more-tools");
    await page.locator(".feature-tile").filter({ hasText: "Привычки" }).click();
    await page.locator("#habit-name").fill("Тестовая привычка");
    await page.locator(".feature-inline-form button").click();
    await waitForCondition(() => remoteData.habits.some((habit) => habit.name === "Тестовая привычка"), "Habit creation did not synchronize");
    await page.locator(".feature-row").filter({ hasText: "Тестовая привычка" }).getByRole("button", { name: "Отметить привычку" }).click();
    await waitForCondition(() => remoteData.habits.find((habit) => habit.name === "Тестовая привычка")?.log?.[todayKey] === true, "Habit daily check did not synchronize");
    await page.locator(".feature-back").click();

    await page.locator(".feature-tile").filter({ hasText: "Входящие" }).click();
    await page.locator(".feature-inline-form input").fill("Заметка для превращения в задачу");
    await page.locator(".feature-inline-form button").click();
    await waitForCondition(() => remoteData.inbox.some((item) => item.text === "Заметка для превращения в задачу"), "Inbox note did not synchronize");
    await page.locator(".feature-row").filter({ hasText: "Заметка для превращения в задачу" }).getByRole("button", { name: "В задачу" }).click();
    await waitForCondition(() => remoteData.tasks.some((task) => task.title === "Заметка для превращения в задачу") && !remoteData.inbox.some((item) => item.text === "Заметка для превращения в задачу"), "Converting inbox note to task did not synchronize");
    await page.locator(".feature-back").click();

    await page.locator(".feature-tile").filter({ hasText: "Сменный график" }).click();
    const workFeatureOverflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    if (workFeatureOverflow) throw new Error("Work-cycle feature overflows horizontally on mobile");
    await checkFormBounds(page, ".feature-parity .text-field");
    await page.locator("#work-pattern").fill("ДНОВ");
    await page.locator("#work-anchor").fill(todayKey);
    await page.getByRole("button", { name: "Сохранить цикл" }).click();
    await waitForCondition(() => remoteData.workConfig.mode === "rotation" && remoteData.workConfig.pattern?.length === 4, "Work rotation settings did not synchronize");
    await page.locator("#work-date").fill(todayKey);
    await page.locator(".feature-row").filter({ hasText: "Дневная смена" }).getByRole("button", { name: "Сделать выходным" }).click();
    await waitForCondition(() => remoteData.workConfig.exceptions?.[todayKey]?.off === true, "Work shift date override did not synchronize");
    await page.locator(".feature-back").click();

    await page.locator(".feature-tile").filter({ hasText: "Главный экран" }).click();
    const habitWidget = page.locator(".feature-row").filter({ hasText: "Привычки" }).locator("input[type=checkbox]");
    await habitWidget.uncheck();
    await waitForCondition(() => remoteData.settings.dashboard?.habits === false, "Dashboard widget preference did not synchronize");
    await habitWidget.check();
    await waitForCondition(() => remoteData.settings.dashboard?.habits === true, "Dashboard widget restoration did not synchronize");
    await page.locator(".feature-back").click();

    await page.locator(".feature-tile").filter({ hasText: "Университет" }).click();
    await page.locator(".feature-field").filter({ hasText: "Название" }).locator("input").fill("ЯрГАУ");
    await waitForCondition(() => remoteData.uni.name === "ЯрГАУ", "University profile details did not synchronize");
    await page.locator(".feature-back").click();

    await page.locator(".feature-tile").filter({ hasText: "Расписание списком" }).click();
    const tomorrow = new Date(todayKey + "T12:00:00"); tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowKey = tomorrow.getFullYear() + "-" + String(tomorrow.getMonth() + 1).padStart(2, "0") + "-" + String(tomorrow.getDate()).padStart(2, "0");
    await checkFormBounds(page, ".feature-parity .text-field");
    await page.locator("#bulk-date").fill(todayKey);
    await page.locator(".feature-textarea").fill("Пакетная пара | 18:00 | 19:00 | 225 | Преподаватель");
    await page.getByRole("button", { name: "Добавить все строки" }).click();
    await waitForCondition(() => remoteData.exc.some((item) => item.date === todayKey && item.type === "add" && item.o?.subj === "Пакетная пара"), "Bulk schedule entry did not synchronize");
    await page.locator(".feature-back").click();

    await page.locator(".feature-tile").filter({ hasText: "Быстрый ввод" }).click();
    await page.locator("#quick-text").fill("Быстро добавленная задача");
    await page.getByRole("button", { name: "Продиктовать голосом" }).click();
    await page.locator(".settings-footnote[aria-live=\"polite\"]").waitFor();
    const voiceMessage = await page.locator(".settings-footnote[aria-live=\"polite\"]").innerText();
    if (!/распознавание|микрофон|слушаю|распознана/i.test(voiceMessage)) throw new Error("Voice capture did not report a usable state");
    if (await page.getByRole("button", { name: "Остановить диктовку" }).count()) await page.getByRole("button", { name: "Остановить диктовку" }).click();
    await page.locator("#quick-text").fill("Быстро добавленная задача");
    await openDisclosure(page, "details:has(#quick-space)");
    await checkFormBounds(page, ".feature-parity .text-field");
    await page.locator("#quick-space").selectOption("work");
    await page.locator(".feature-parity .settings-card").getByRole("button", { name: "Добавить задачу" }).click();
    await waitForCondition(() => remoteData.tasks.some((task) => task.title === "Быстро добавленная задача" && task.space === "work"), "Quick task capture did not synchronize");
    await page.getByRole("button", { name: "Заметка", exact: true }).click();
    await page.locator("#quick-text").fill("Быстрая заметка");
    await page.getByRole("button", { name: "Сохранить заметку" }).click();
    await waitForCondition(() => remoteData.inbox.some((item) => item.text === "Быстрая заметка"), "Quick note capture did not synchronize");
    await page.locator(".feature-back").click();

    await page.locator(".feature-tile").filter({ hasText: "Расписание списком" }).click();
    await page.getByRole("button", { name: "Этот день → другая неделя" }).click();
    await waitForCondition(() => remoteData.sched.even[day]?.some((lesson) => lesson.subj === "Теплотехника"), "Copying the selected day to the opposite week did not synchronize");
    await page.locator(".feature-back").click();

    await page.locator(".feature-tile").filter({ hasText: "Статистика" }).click();
    await page.getByRole("heading", { name: "Статистика" }).waitFor();
    await page.locator(".feature-back").click();
    const featureTargets = await page.locator(".feature-check, .feature-back, .feature-order .quiet-icon, .feature-tile").evaluateAll((nodes) => nodes.map((node) => { const r = node.getBoundingClientRect(); return { width: r.width, height: r.height }; }));
    if (featureTargets.some((target) => target.width < 43.9 || target.height < 43.9)) throw new Error("Feature control touch target is smaller than 44px: " + JSON.stringify(featureTargets));

    await page.route("**/ocr.html*", (route) => route.fulfill({ status: 200, contentType: "text/html", body: "<!doctype html><title>MYDAY document import test</title>" }));
    await page.locator('.bottom-nav [data-prism-tab="more"]').click();
    await page.getByRole("heading", { name: "Ещё" }).waitFor();
    await page.locator(".more-settings-link").click();
    await openDisclosure(page,"#prefs-study");
    await openDisclosure(page,"#prefs-alerts");
    await openDisclosure(page,"#prefs-data");
    await openDisclosure(page,"#prefs-home");
    const settingsOverflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
    if (settingsOverflow) throw new Error("Settings tab overflows horizontally on mobile");
    const controlStyles = await page.evaluate(() => ({ selectAppearance: getComputedStyle(document.querySelector("#more-settings select")).appearance, switchAppearance: getComputedStyle(document.querySelector("#more-settings .settings-toggle input")).appearance }));
    if (controlStyles.selectAppearance !== "none" || controlStyles.switchAppearance !== "none") throw new Error("Unified select/switch styling was not applied: " + JSON.stringify(controlStyles));
    const settingsTouchTargets = await page.locator("#more-settings .sync-retry, #more-settings .settings-toggle, #more-settings .backup-import").evaluateAll((nodes) => nodes.map((node) => { const r = node.getBoundingClientRect(); return { width: r.width, height: r.height }; }));
    if (settingsTouchTargets.some((target) => target.width < 43.9 || target.height < 43.9)) throw new Error("Settings action touch target is smaller than 44px: " + JSON.stringify(settingsTouchTargets));
    await page.locator("#more-settings").getByRole("button", { name: "Тёмная" }).click();
    await page.locator(".prism-studio").getByRole("button", { name: "Применить", exact: true }).click();
    await page.waitForFunction(() => document.documentElement.dataset.theme === "dark");
    for (const width of [320, 360, 390, 430, 768, 1024]) {
      await page.setViewportSize({ width, height: 844 });
      await checkFormBounds(page, "#more-settings input.text-field, #more-settings select.text-field");
    }
    await page.setViewportSize({ width: 390, height: 844 });
    await page.locator("#more-settings").getByRole("button", { name: "Светлая" }).click();
    await page.locator(".prism-studio").getByRole("button", { name: "Применить", exact: true }).click();
    await page.waitForFunction(() => document.documentElement.dataset.theme === "light");
    const personalNotifications = page.locator("#more-settings .settings-toggle").filter({ hasText: "Личные задачи" }).locator("input[type=checkbox]");
    await personalNotifications.uncheck();
    await waitForCondition(() => remoteData.settings.notifications.personal === false, "Notification preference did not synchronize");
    await personalNotifications.check();
    await waitForCondition(() => remoteData.settings.notifications.personal === true, "Restored notification preference did not synchronize");
    await page.locator("#more-settings").getByRole("button", { name: "Разрешить уведомления" }).click();
    await page.getByText(/Статус разрешения браузера: разрешено/).waitFor();
    await page.locator(".bottom-nav .nav-item").nth(2).click();
    await page.locator(".deadline-picks").getByText("Без срока",{exact:true}).click();
    await page.getByRole("button",{name:"Сбросить фильтры"}).click();
    if(await page.locator(".deadline-picks [aria-pressed=true]").count()) throw Error("Deadline reset failed");
    const taskFilters = page.locator("details#task-filters");
    await taskFilters.waitFor();
    if (await taskFilters.getAttribute("open") !== null) throw new Error("Additional task filters should start collapsed");
    await taskFilters.getByText("Дополнительные фильтры", { exact: true }).click();
    if (await taskFilters.getAttribute("open") === null) throw new Error("Additional task filters did not expand");
    await page.getByRole("heading", { name: "Задачи", exact: true }).waitFor();
    await page.locator('.filter-row[aria-label="Фильтр задач"]').getByRole("button", { name: "Все", exact: true }).click();
    const botTask = { id: "bot-during-refresh", title: "Задача из бота во время обновления", due: todayKey, status: 0 };
    remoteData.tasks.push(botTask);
    revision += 1;
    let resumeLoad;
    pauseLoad = new Promise((resolve) => { resumeLoad = resolve; });
    await page.evaluate(() => window.dispatchEvent(new Event("focus")));
    await waitForCondition(() => loadPaused, "Returning to the app did not refresh the cloud profile");
    const savesBefore = cloudActions.filter((action) => action === "save").length;
    await page.locator('.add-button[aria-label="Добавить задачу"]').click();
    await page.locator("#task-title").fill("Задача во время загрузки профиля");
    await page.getByRole("button", { name: "Сохранить задачу" }).click();
    await page.waitForTimeout(1000);
    if (cloudActions.filter((action) => action === "save").length !== savesBefore) {
      resumeLoad();
      throw new Error("A save raced ahead of the pending profile load");
    }
    pauseLoad = undefined;
    resumeLoad();
    await waitForCondition(() => remoteData.tasks.some((task) => task.id === botTask.id) &&
      remoteData.tasks.some((task) => task.title === "Задача во время загрузки профиля"), "A concurrent Telegram or local edit was lost");
    await page.locator(".task-card").getByText(botTask.title, { exact: true }).waitFor();

    await page.locator('.bottom-nav [data-prism-tab="more"]').click();
    await page.getByRole("heading", { name: "Ещё" }).waitFor();
    await page.getByRole("link", { name: "Разобрать документ" }).click();
    await page.waitForURL((url) => url.pathname.endsWith("/ocr.html") && url.searchParams.get("from") === "next");
    if (!page.url().includes("from=next")) throw new Error("Document import did not preserve the React return destination");
    await page.goBack();
    await page.getByRole("heading", { name: "Сегодня", exact: true }).waitFor();

    for (const width of [320, 360, 390, 430]) {
      await page.setViewportSize({ width, height: 844 });
      const layout = await page.evaluate(() => {
        const nav = document.querySelector(".bottom-nav");
        const navRect = nav.getBoundingClientRect();
        const buttons = [...nav.querySelectorAll("button")].map((button) => {
          const rect = button.getBoundingClientRect();
          return { left: rect.left, right: rect.right, width: rect.width, height: rect.height };
        });
        return { width: window.innerWidth, scrollWidth: document.documentElement.scrollWidth, navLeft: navRect.left, navRight: navRect.right, buttons };
      });
      if (layout.scrollWidth > width + 1 || layout.navLeft < 3 || layout.navRight > width - 3 || layout.buttons.length !== 6 ||
        layout.buttons.some((button) => button.left < layout.navLeft || button.right > layout.navRight || button.width < 40 || button.height < 42)) {
        throw new Error("Responsive layout overflow/misalignment at " + width + "px: " + JSON.stringify(layout));
      }
    }

    await page.setViewportSize({ width:320, height:760 });
    const gamesTab=page.locator('[data-prism-tab="games"]');
    const savesBeforeGame=cloudActions.filter(a=>a==="save").length;
    await gamesTab.click();
    await page.getByRole("heading",{name:"Свояк",exact:true}).waitFor();
    if(await page.getByRole("button",{name:/^Шлакоблокунь/}).count())throw Error("Word fusion should be a question category, not a separate lobby tile");
    await page.getByRole("button",{name:"Онлайн с друзьями",exact:true}).click();
    await page.getByRole("heading",{name:"Каждый со своего телефона",exact:true}).waitFor();
    const answerTime=page.getByRole("group",{name:"Сколько секунд на ответ?"});
    if(await answerTime.getByRole("button",{name:"30 с",exact:true}).getAttribute("aria-pressed")!=="true")throw Error("Online default answer duration is not 30s");
    await answerTime.getByRole("button",{name:"45 с",exact:true}).click();
    await page.locator(".studio-select select").selectOption("dark");
    await page.getByText("Темы: случайные",{exact:true}).click();
    await page.getByRole("button",{name:"Выбрать всё",exact:true}).click();
    // Curated party topics no longer contain the old general-bank Sports category.
    const topics=page.getByRole("group",{name:"Какие темы включить"});
    const darkHumor=topics.getByRole("button",{name:"Чёрный юмор",exact:true});
    if(await darkHumor.getAttribute("aria-pressed")!=="true")throw Error("Select all did not select the curated topic");
    const selectedCount=await topics.locator('button[aria-pressed="true"]').count();
    await darkHumor.click();
    if(await darkHumor.getAttribute("aria-pressed")!=="false" || await topics.locator('button[aria-pressed="true"]').count()!==selectedCount-1)throw Error("Dark humor topic did not disable");
    await page.getByText("Дополнительные правила",{exact:true}).click();
    await page.getByRole("checkbox",{name:/Снимать баллы/}).uncheck();
    if(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1))throw Error("Studio settings overflow at 320px");
    await page.getByRole("button",{name:/По коду друга/}).click();
    const roomCode=page.getByRole("textbox",{name:"Код комнаты"});
    await roomCode.fill("abc234");
    if(await roomCode.inputValue()!=="ABC234")throw Error("Room code is not normalized");
    if(!await page.getByRole("button",{name:"Войти в игру",exact:true}).isEnabled())throw Error("Valid room code is not accepted");
    if(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1))throw Error("Online game lobby overflows at 320px");
    await page.getByRole("button",{name:"К «Свояку»",exact:true}).click();
    await page.getByRole("button",{name:"Играть",exact:true}).click();
    await page.getByRole("checkbox",{name:"Вопросы на время"}).uncheck();
    // Fix the seed only while launching the legacy MyDay board; restore randomness afterwards.
    await page.evaluate(()=>{window.__mydaySmokeRandom=Math.random;Math.random=()=>123/4294967296;});
    try {
      await page.getByRole("button",{name:"Открыть табло"}).click();
    } finally {
      await page.evaluate(()=>{Math.random=window.__mydaySmokeRandom;delete window.__mydaySmokeRandom;});
    }
    await page.getByRole("heading",{name:"Табло",exact:true}).waitFor();
    if(await page.locator(".game-values button").count()!==30)throw Error("Game board does not have 30 cells");
    if(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1))throw Error("Game board overflows at 320px");
    await page.getByRole("button",{name:"Тачки из поп-культуры, 100 очков",exact:true}).click();
    await page.getByRole("button",{name:"DeLorean",exact:true}).click();
    await page.getByText("Верно · +100",{exact:true}).waitFor();
    await page.getByRole("button",{name:"К табло",exact:true}).click();
    if(!await page.getByRole("button",{name:"Тачки из поп-культуры, 100 очков, сыграно",exact:true}).isDisabled())throw Error("Played cell can be replayed");
    await page.locator('[data-prism-tab="today"]').click();
    await gamesTab.click();
    await page.getByRole("button",{name:"Продолжить",exact:true}).click();
    await page.getByRole("heading",{name:"Табло",exact:true}).waitFor();
    if(!await page.getByRole("button",{name:"Тачки из поп-культуры, 100 очков, сыграно",exact:true}).isDisabled())throw Error("Game progress was not restored");
    if(cloudActions.filter(a=>a==="save").length!==savesBeforeGame)throw Error("Game changed the profile");

    if (pageErrors.length || consoleErrors.length) throw new Error("Browser errors: " + JSON.stringify({ pageErrors, consoleErrors }));
    console.log(JSON.stringify({ result: "passed", viewports: [320, 360, 390, 430], cloudActions, revision, tasks: remoteData.tasks.length }, null, 2));
  } finally {
    await context.close();
    await browser.close();
    if (preview.exitCode === null && preview.signalCode === null) {
      const stopped = new Promise((resolve) => preview.once("close", resolve));
      preview.kill("SIGTERM");
      await Promise.race([stopped, new Promise((resolve) => setTimeout(resolve, 2500))]);
      if (preview.exitCode === null && preview.signalCode === null) preview.kill("SIGKILL");
    }
  }
})().catch((error) => { console.error(error); process.exitCode = 1; });
