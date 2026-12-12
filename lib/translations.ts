export const translations = {
  en: {
    locale: "en-US",
    meta: { title: "Daymark — Personal task tracker", description: "A calm, focused space to keep your day moving." },
    header: { personal: "PERSONAL", tagline: "Your space, at your pace", language: "Choose language", logout: "Sign out" },
    hero: {
      makeToday: "Make today", count: "count.",
      intro: "A little progress adds up. Take a breath, find your focus, and start where you are.",
    },
    progress: {
      title: "Today’s progress",
      completed: (done: number, total: number) => `${done} of ${total} done`,
      allDone: "Everything is complete. Nice work!",
      remaining: (count: number) => `You’re finding your rhythm. ${count} ${count === 1 ? "task" : "tasks"} to go.`,
    },
    tasks: {
      title: "Your tasks", subtitle: "A clear list makes room for good work.",
      filters: { all: "All tasks", progress: "In progress", completed: "Completed" },
      addPlaceholder: "Add a task to your day...", addLabel: "New task", addButton: "Add task",
      searchPlaceholder: "Search your tasks", markIncomplete: (title: string) => `Mark ${title} incomplete`,
      complete: (title: string) => `Complete ${title}`, done: "Done", today: "Today",
      emptyTitle: "Nothing here just yet", emptyDescription: "Try a different search or add a task above.",
      shown: (count: number) => `${count} ${count === 1 ? "task" : "tasks"} shown`,
      session: "Changes stay in this session", anytime: "Anytime",
      categories: { work: "Work", personal: "Personal", wellbeing: "Wellbeing" },
      sampleTasks: {
        proposal: { title: "Review project proposal", category: "work", time: "09:30 AM" },
        followUp: { title: "Send the follow-up email", category: "work", time: "10:00 AM" },
        groceries: { title: "Pick up groceries for dinner", category: "personal", time: "12:30 PM" },
        lunch: { title: "Take a proper lunch break", category: "wellbeing", time: "01:00 PM" },
        wireframes: { title: "Finish the homepage wireframes", category: "work", time: "02:30 PM" },
        walk: { title: "Go for an evening walk", category: "wellbeing", time: "05:30 PM" },
      },
    },
    note: {
      title: "A note to yourself", subtitle: "A gentle reminder for today",
      quote: "You don’t have to see the whole staircase, just take the first step.", author: "— Martin Luther King Jr.",
    },
    login: {
      eyebrow: "WELCOME BACK", title: "A little clarity for your day.",
      body: "Sign in to see your tasks and pick up where you left off.",
      username: "Username", password: "Password", submit: "Sign in",
      demoTitle: "Demo login", demoHelp: "Use the admin credentials below to manage users and tasks.",
      invalid: "That email and password do not match the demo account.",
      session: "Local demo only. Browser storage is not secure authentication.",
    },
    management: {
      title: "User management", description: "Add accounts and set what each person can do.", users: "Users", addUser: "Add user", username: "Username", password: "Password", role: "Role", create: "Create user", emptyUsername: "Enter a username.", admin: "Admin", employee: "Employee", changeRole: (name: string) => `Change ${name}'s role`, duplicate: "That username is already in use.", shortPassword: "Use a password with at least 8 characters.", employeeAccess: "You can complete tasks. Only admins can add tasks or manage users.", lastAdmin: "Keep at least one admin account.", adminBadge: "Admin dashboard", employeeBadge: "Employee dashboard",
    },    reminder: {
      title: "A small reminder", body: "Your list is here to help, not hurry you. Make space for a pause between the plans.",
      footer: "Progress at your own pace",
    },
    modules: { title: "Modules", dashboard: "Tasks", users: "User management", calendar: "Date & time converter", instructions: "Instructions", open: "Open menu", close: "Close menu" },
    calendar: { title: "Date and time converter", description: "Convert a local date and time across three calendars.", date: "Date", time: "Time", miladi: "Miladi (Gregorian)", shamsi: "Shamsi (Persian)", qamari: "Qamari (Islamic)", note: "Islamic dates may vary from official moon-sighting calendars." },
    instructions: { title: "Instructions", description: "Training videos and reference documents.", uploadVideo: "Upload video", youtubeLink: "Add YouTube link", uploadPdf: "Upload PDF", empty: "No instructions have been added yet.", invalidYoutube: "Enter a valid YouTube video link.", chooseFile: "Choose a file to continue.", pdfOnly: "Choose a PDF file.", videoOnly: "Choose a video file.", storageError: "Could not access browser storage. Please try again.", selectFile: "Choose file", displayName: "Display name (optional)", youtubeUrl: "YouTube URL", cancel: "Cancel", save: "Save", close: "Close", openPdf: "Open PDF" },
    footer: "A softer way to get things done.",
  },
  fa: {
    locale: "fa-AF",
    meta: { title: "دی‌مارک — فهرست کارهای شخصی", description: "فضایی آرام و متمرکز برای پیش بردن کارهای روزانه." },
    header: { personal: "شخصی", tagline: "فضای شما، با آهنگ دلخواه شما", language: "انتخاب زبان", logout: "خروج" },
    hero: {
      makeToday: "امروز را", count: "به‌یادماندنی کنید.",
      intro: "پیشرفت‌های کوچک روی هم جمع می‌شوند. نفسی تازه کنید، تمرکزتان را پیدا کنید و از همین‌جا آغاز کنید.",
    },
    progress: {
      title: "پیشرفت امروز",
      completed: (done: number, total: number) => `${done} از ${total} انجام شد`,
      allDone: "همه کارها انجام شد. آفرین!",
      remaining: (count: number) => `${count} کار دیگر مانده است. با آرامش پیش می‌روید.`,
    },
    tasks: {
      title: "کارهای شما", subtitle: "فهرست روشن، جایی برای کارهای خوب باز می‌کند.",
      filters: { all: "همه کارها", progress: "در حال انجام", completed: "انجام‌شده" },
      addPlaceholder: "کاری به برنامه امروز اضافه کنید...", addLabel: "کار تازه", addButton: "افزودن کار",
      searchPlaceholder: "جست‌وجوی کارها", markIncomplete: (title: string) => `علامت‌گذاری ${title} به‌عنوان انجام‌نشده`,
      complete: (title: string) => `انجام ${title}`, done: "انجام شد", today: "امروز",
      emptyTitle: "هنوز چیزی اینجا نیست", emptyDescription: "جست‌وجوی دیگری کنید یا کاری در بالا بیفزایید.",
      shown: (count: number) => `${count} کار نمایش داده شد`,
      session: "تغییرها فقط در همین نشست می‌مانند", anytime: "هر زمان",
      categories: { work: "کاری", personal: "شخصی", wellbeing: "سلامتی" },
      sampleTasks: {
        proposal: { title: "بررسی پیشنهاد پروژه", category: "work", time: "۹:۳۰ صبح" },
        followUp: { title: "فرستادن ایمیل پیگیری", category: "work", time: "۱۰:۰۰ صبح" },
        groceries: { title: "خرید مواد غذایی برای شام", category: "personal", time: "۱۲:۳۰ چاشت" },
        lunch: { title: "استراحت برای ناهار", category: "wellbeing", time: "۱:۰۰ بعدازظهر" },
        wireframes: { title: "تکمیل طرح اولیه صفحه اصلی", category: "work", time: "۲:۳۰ بعدازظهر" },
        walk: { title: "رفتن به پیاده‌روی عصرگاهی", category: "wellbeing", time: "۵:۳۰ عصر" },
      },
    },
    note: {
      title: "یادداشتی برای خودتان", subtitle: "یادآوری آرامی برای امروز",
      quote: "لازم نیست تمام پله‌ها را ببینید؛ فقط نخستین گام را بردارید.", author: "— مارتین لوتر کینگ جونیور",
    },
    login: {
      eyebrow: "خوش آمدید", title: "برای روزتان کمی وضاحت.",
      body: "وارد شوید تا کارهایتان را ببینید و از همان‌جا ادامه دهید.",
      username: "نام کاربری", password: "رمز عبور", submit: "ورود",
      demoTitle: "ورود آزمایشی", demoHelp: "برای مدیریت کاربران و کارها از مشخصات مدیر زیر استفاده کنید.",
      invalid: "ایمیل و رمز عبور با حساب آزمایشی مطابقت ندارد.",
      session: "فقط نسخه آزمایشی محلی است؛ ذخیره‌سازی مرورگر، احراز هویت امن نیست.",
    },
    management: {
      title: "مدیریت کاربران", description: "حساب بسازید و دسترسی هر شخص را تعیین کنید.", users: "کاربران", addUser: "افزودن کاربر", username: "نام کاربری", password: "رمز عبور", role: "نقش", create: "ساخت کاربر", emptyUsername: "نام کاربری را وارد کنید.", admin: "مدیر", employee: "کارمند", changeRole: (name: string) => `تغییر نقش ${name}`, duplicate: "این نام کاربری قبلاً استفاده شده است.", shortPassword: "رمز عبور باید دست‌کم ۸ نویسه داشته باشد.", employeeAccess: "شما می‌توانید کارها را انجام‌شده علامت بزنید. افزودن کار و مدیریت کاربران فقط برای مدیر است.", lastAdmin: "دست‌کم یک حساب مدیر نگه دارید.", adminBadge: "داشبورد مدیر", employeeBadge: "داشبورد کارمند",
    },    reminder: {
      title: "یادآوری کوچک", body: "این فهرست برای کمک به شماست، نه برای شتاب‌دادن. میان برنامه‌ها زمانی برای مکث بگذارید.",
      footer: "با آهنگ دلخواه خود پیش بروید",
    },
    modules: { title: "بخش‌ها", dashboard: "کارها", users: "مدیریت کاربران", calendar: "مبدل تاریخ و زمان", instructions: "راهنماها", open: "بازکردن فهرست", close: "بستن فهرست" },
    calendar: { title: "مبدل تاریخ و زمان", description: "یک تاریخ و زمان محلی را در سه گاه‌شمار ببینید.", date: "تاریخ", time: "زمان", miladi: "میلادی", shamsi: "شمسی", qamari: "قمری", note: "تاریخ اسلامی ممکن است با تقویم‌های رسمی رؤیت ماه تفاوت داشته باشد." },
    instructions: { title: "راهنماها", description: "ویدیوهای آموزشی و اسناد مرجع.", uploadVideo: "بارگذاری ویدیو", youtubeLink: "افزودن پیوند یوتیوب", uploadPdf: "بارگذاری PDF", empty: "هنوز راهنمایی افزوده نشده است.", invalidYoutube: "پیوند معتبر ویدیوی یوتیوب را وارد کنید.", chooseFile: "برای ادامه یک پرونده انتخاب کنید.", pdfOnly: "یک پرونده PDF انتخاب کنید.", videoOnly: "یک پرونده ویدیویی انتخاب کنید.", storageError: "دسترسی به ذخیره‌سازی مرورگر ممکن نشد. دوباره تلاش کنید.", selectFile: "انتخاب پرونده", displayName: "نام نمایشی (اختیاری)", youtubeUrl: "نشانی یوتیوب", cancel: "لغو", save: "ذخیره", close: "بستن", openPdf: "بازکردن PDF" },
    footer: "راهی آرام‌تر برای انجام کارها.",
  },
  ps: {
    locale: "ps-AF",
    meta: { title: "ډې‌مارک — شخصي دندو لړلیک", description: "د ورځنیو چارو د پرمخ وړلو لپاره ارام او متمرکز ځای." },
    header: { personal: "شخصي", tagline: "ستاسو ځای، ستاسو په خوښه", language: "ژبه وټاکئ", logout: "وتل" },
    hero: {
      makeToday: "نن ورځ", count: "ځانګړې کړئ.",
      intro: "وړه لاسته راوړنه هم ارزښت لري. ساه واخلئ، خپل تمرکز ومومئ او له همدې ځایه پیل وکړئ.",
    },
    progress: {
      title: "د نن ورځې پرمختګ",
      completed: (done: number, total: number) => `${done} له ${total} څخه بشپړ شوي`,
      allDone: "ټولې چارې بشپړې شوې. آفرین!",
      remaining: (count: number) => `${count} چارې پاتې دي. په ارامۍ خپل مزل کوئ.`,
    },
    tasks: {
      title: "ستاسو چارې", subtitle: "روښانه لړلیک د ښو کارونو لپاره ځای برابروي.",
      filters: { all: "ټولې چارې", progress: "روانې چارې", completed: "بشپړې شوې" },
      addPlaceholder: "نننۍ لړلیک ته یوه چاره ورزیاته کړئ...", addLabel: "نوې چاره", addButton: "چاره زیاتول",
      searchPlaceholder: "په چارو کې لټون", markIncomplete: (title: string) => `${title} نیمګړې نښه کړئ`,
      complete: (title: string) => `${title} بشپړه کړئ`, done: "بشپړه شوه", today: "نن",
      emptyTitle: "لا دلته څه نشته", emptyDescription: "بله پلټنه وکړئ یا پورته یوه چاره ورزیاته کړئ.",
      shown: (count: number) => `${count} چارې ښکاري`,
      session: "بدلونونه یوازې په همدې ناسته کې ساتل کېږي", anytime: "هر وخت",
      categories: { work: "کار", personal: "شخصي", wellbeing: "روغتیا" },
      sampleTasks: {
        proposal: { title: "د پروژې وړاندیز کتل", category: "work", time: "سهار ۹:۳۰" },
        followUp: { title: "د تعقیبي برېښنالیک لېږل", category: "work", time: "سهار ۱۰:۰۰" },
        groceries: { title: "د ماښامنۍ لپاره د خوراکي توکو اخیستل", category: "personal", time: "غرمه ۱۲:۳۰" },
        lunch: { title: "د غرمې ډوډۍ لپاره ارام کول", category: "wellbeing", time: "ماسپښین ۱:۰۰" },
        wireframes: { title: "د کورپاڼې لومړنۍ طرحه بشپړول", category: "work", time: "ماسپښین ۲:۳۰" },
        walk: { title: "ماښامنۍ چکر ته تلل", category: "wellbeing", time: "ماښام ۵:۳۰" },
      },
    },
    note: {
      title: "ځان ته یو یادښت", subtitle: "د نن ورځې لپاره یوه نرمه یادونه",
      quote: "اړینه نه ده چې ټولې زینې ووینئ؛ یوازې لومړی ګام واخلئ.", author: "— مارټین لوتر کینګ جونیئر",
    },
    login: {
      eyebrow: "بېرته ښه راغلاست", title: "ستاسو ورځې ته لږ روڼتیا.",
      body: "ننوځئ، خپلې چارې وګورئ او له هماغه ځایه یې پیل کړئ.",
      username: "کارن نوم", password: "پټ نوم", submit: "ننوتل",
      demoTitle: "ازمایښتي ننوتل", demoHelp: "د کارنانو او چارو د مدیریت لپاره د مدیر دا معلومات وکاروئ.",
      invalid: "دا برېښنالیک او پټ نوم له ازمایښتي حساب سره سمون نه لري.",
      session: "یوازې سیمه‌ییزه ازموینه ده؛ د براوزر زېرمه خوندي ننوتل نه دي.",
    },
    management: {
      title: "د کارنانو اداره", description: "حسابونه جوړ او د هر کس واک وټاکئ.", users: "کارنان", addUser: "کارن زیاتول", username: "کارن نوم", password: "پټ نوم", role: "رول", create: "کارن جوړول", emptyUsername: "کارن نوم ولیکئ.", admin: "مدیر", employee: "کارکوونکی", changeRole: (name: string) => `د ${name} رول بدلول`, duplicate: "دا کارن نوم مخکې کارول شوی دی.", shortPassword: "پټ نوم باید لږ تر لږه ۸ توري ولري.", employeeAccess: "تاسو چارې بشپړولی شئ. یوازې مدیران چارې زیاتولی او کارنان اداره کولی شي.", lastAdmin: "لږ تر لږه یو مدیر حساب وساتئ.", adminBadge: "د مدیر مخپاڼه", employeeBadge: "د کارکوونکي مخپاڼه",
    },    reminder: {
      title: "یوه وړه یادونه", body: "ستاسو لړلیک د مرستې لپاره دی، نه د بیړې لپاره. د پلانونو ترمنځ دمه وکړئ.",
      footer: "په خپل وخت مخته لاړ شئ",
    },
    modules: { title: "برخې", dashboard: "چارې", users: "د کارنانو اداره", calendar: "د نېټې او وخت بدلوونکی", instructions: "لارښوونې", open: "غورنۍ پرانیستل", close: "غورنۍ تړل" },
    calendar: { title: "د نېټې او وخت بدلوونکی", description: "یوه سیمه‌ییزه نېټه او وخت په درېیو کلیزونو کې وګورئ.", date: "نېټه", time: "وخت", miladi: "میلادي", shamsi: "شمسي", qamari: "قمري", note: "اسلامي نېټه د رسمي سپوږمۍ لیدلو کلیزونو سره توپیر لرلی شي." },
    instructions: { title: "لارښوونې", description: "ښوونیزې ویډیوګانې او د مراجعې اسناد.", uploadVideo: "ویډیو پورته کول", youtubeLink: "د یوټیوب لینک زیاتول", uploadPdf: "PDF پورته کول", empty: "تر اوسه لارښوونې نه دي زیاتې شوې.", invalidYoutube: "د یوټیوب ویډیو سم لینک ولیکئ.", chooseFile: "د دوام لپاره فایل وټاکئ.", pdfOnly: "PDF فایل وټاکئ.", videoOnly: "ویډیو فایل وټاکئ.", storageError: "د براوزر زېرمه نه پرانیستل کېږي. بیا هڅه وکړئ.", selectFile: "فایل ټاکل", displayName: "ښکاره نوم (اختیاري)", youtubeUrl: "د یوټیوب پته", cancel: "لغوه", save: "ساتل", close: "تړل", openPdf: "PDF پرانیستل" },
    footer: "د چارو د ترسره کولو یوه ارامه لاره.",
  },
} as const;

export type Language = keyof typeof translations;
export type Translation = typeof translations.en;
export type SampleTaskKey = keyof Translation["tasks"]["sampleTasks"];
export type TaskCategoryKey = keyof Translation["tasks"]["categories"];
export const languageOptions: { code: Language; label: string; direction: "ltr" | "rtl" }[] = [
  { code: "en", label: "English", direction: "ltr" },
  { code: "fa", label: "دری", direction: "rtl" },
  { code: "ps", label: "پښتو", direction: "rtl" },
];




