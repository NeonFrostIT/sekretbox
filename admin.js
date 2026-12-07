// ==================================================
// ANONYMOUS INBOX — MULTILINGUAL ADMIN PANEL
// KZ / RU / EN
// Supabase Auth + Admin Dashboard
// ==================================================


// =========================
// 1. TRANSLATIONS
// =========================

const translations = {

    kz: {
        privateWorkspace: "Жеке кеңістік",
        administration: "ӘКІМШІЛІК",
        welcome: "Қайта қош келдіңіз.",
        loginDescription: "Анонимді хабарламаларды көру үшін жүйеге кіріңіз.",
        emailLabel: "ЭЛЕКТРОНДЫҚ ПОШТА",
        passwordLabel: "ҚҰПИЯСӨЗ",
        emailPlaceholder: "admin@example.com",
        passwordPlaceholder: "Құпиясөзді енгізіңіз",
        loginButton: "Панельге кіру →",
        loginBusy: "Кіру...",
        secureAccess: "Әкімшіге арналған қауіпсіз кіру",

        dashboard: "БАСҚАРУ ПАНЕЛІ",
        messagesTitle: "Хабарламалар",
        dashboardDescription: "Мұнда пайдаланушылардың анонимді хабарламалары жиналады.",
        logout: "Шығу",

        totalMessages: "БАРЛЫҚ ХАБАРЛАМАЛАР",
        totalHint: "Келіп түскен хабарламалар",
        lastUpdate: "СОҢҒЫ ЖАҢАРТУ",
        lastUpdateHint: "Жүктелген уақыт",

        inbox: "КІРІС",
        incoming: "Келіп түскендер",
        incomingDescription: "Алынған хабарламалар тізімі",
        refresh: "↻ Жаңарту",
        refreshing: "Жүктелуде...",

        emptyTitle: "Әзірге хабарламалар жоқ",
        emptyDescription: "Жаңа хабарламалар осында пайда болады.",

        sectionLabel: "БӨЛІМ",
        subjectLabel: "ТАҚЫРЫП",
        messageLabel: "ХАБАРЛАМА",

        noSubject: "Тақырып көрсетілмеген",
        noMessage: "Хабарлама бос",
        noCategory: "Бөлім көрсетілмеген",

        delete: "Жою",
        deleting: "Жойылуда...",
        confirmDelete: "Бұл хабарламаны шынымен жойғыңыз келе ме?",
        deleted: "Хабарлама сәтті жойылды.",

        loadingMessages: "Хабарламалар жүктелуде...",
        loadError: "Хабарламаларды жүктеу мүмкін болмады. Қосылым мен рұқсаттарды тексеріңіз.",
        deleteError: "Хабарламаны жою мүмкін болмады. Қолжетімділік құқықтарын тексеріңіз.",

        loginError: "Кіру мүмкін болмады. Email мен құпиясөзді тексеріңіз.",
        noAdmin: "Бұл аккаунтта әкімші құқығы жоқ.",
        verifyError: "Қолжетімділік құқықтарын тексеру мүмкін болмады.",
        connectionError: "Жүйеге қосылу мүмкін болмады. Бетті жаңартыңыз.",
        logoutError: "Жүйеден шығу мүмкін болмады.",

        footerText: "Шынайы ойларға арналған жеке кеңістік.",
        messageNumber: "ХАБАРЛАМА",

        dateLocale: "kk-KZ",

        categories: {
            help: "Көмек сұрау",
            support: "Қолдау қызметі",
            safety: "Қауіпсіз мектеп",
            resources: "Пайдалы ресурстар",
            feedback: "Кері байланыс"
        }
    },


    ru: {
        privateWorkspace: "Личное пространство",
        administration: "АДМИНИСТРИРОВАНИЕ",
        welcome: "С возвращением.",
        loginDescription: "Войдите в систему, чтобы просматривать анонимные сообщения.",
        emailLabel: "ЭЛЕКТРОННАЯ ПОЧТА",
        passwordLabel: "ПАРОЛЬ",
        emailPlaceholder: "admin@example.com",
        passwordPlaceholder: "Введите пароль",
        loginButton: "Войти в панель →",
        loginBusy: "Вход...",
        secureAccess: "Безопасный доступ администратора",

        dashboard: "ПАНЕЛЬ УПРАВЛЕНИЯ",
        messagesTitle: "Сообщения",
        dashboardDescription: "Здесь собраны анонимные сообщения пользователей.",
        logout: "Выйти",

        totalMessages: "ВСЕГО СООБЩЕНИЙ",
        totalHint: "Входящие сообщения",
        lastUpdate: "ПОСЛЕДНЕЕ ОБНОВЛЕНИЕ",
        lastUpdateHint: "Время загрузки",

        inbox: "ВХОДЯЩИЕ",
        incoming: "Входящие",
        incomingDescription: "Список полученных сообщений",
        refresh: "↻ Обновить",
        refreshing: "Загрузка...",

        emptyTitle: "Пока нет сообщений",
        emptyDescription: "Новые сообщения появятся здесь.",

        sectionLabel: "РАЗДЕЛ",
        subjectLabel: "ТЕМА",
        messageLabel: "СООБЩЕНИЕ",

        noSubject: "Тема не указана",
        noMessage: "Сообщение пустое",
        noCategory: "Раздел не указан",

        delete: "Удалить",
        deleting: "Удаление...",
        confirmDelete: "Ты действительно хочешь удалить это сообщение?",
        deleted: "Сообщение успешно удалено.",

        loadingMessages: "Загружаем сообщения...",
        loadError: "Не удалось загрузить сообщения. Проверь подключение и права доступа.",
        deleteError: "Не удалось удалить сообщение. Проверь права доступа.",

        loginError: "Не удалось войти. Проверь email и пароль.",
        noAdmin: "У этого аккаунта нет прав администратора.",
        verifyError: "Не удалось проверить права доступа.",
        connectionError: "Не удалось подключиться к системе. Обнови страницу.",
        logoutError: "Не удалось выйти из аккаунта.",

        footerText: "Личное пространство для искренних мыслей.",
        messageNumber: "СООБЩЕНИЕ",

        dateLocale: "ru-RU",

        categories: {
            help: "Попросить помощь",
            support: "Служба поддержки",
            safety: "Безопасная школа",
            resources: "Полезные ресурсы",
            feedback: "Обратная связь"
        }
    },


    en: {
        privateWorkspace: "Private workspace",
        administration: "ADMINISTRATION",
        welcome: "Welcome back.",
        loginDescription: "Sign in to view anonymous messages.",
        emailLabel: "EMAIL ADDRESS",
        passwordLabel: "PASSWORD",
        emailPlaceholder: "admin@example.com",
        passwordPlaceholder: "Enter your password",
        loginButton: "Enter dashboard →",
        loginBusy: "Signing in...",
        secureAccess: "Secure administrator access",

        dashboard: "DASHBOARD",
        messagesTitle: "Messages",
        dashboardDescription: "Anonymous messages submitted by users.",
        logout: "Log out",

        totalMessages: "TOTAL MESSAGES",
        totalHint: "Incoming messages",
        lastUpdate: "LAST UPDATED",
        lastUpdateHint: "Last loading time",

        inbox: "INBOX",
        incoming: "Incoming",
        incomingDescription: "List of received messages",
        refresh: "↻ Refresh",
        refreshing: "Loading...",

        emptyTitle: "No messages yet",
        emptyDescription: "New messages will appear here.",

        sectionLabel: "SECTION",
        subjectLabel: "SUBJECT",
        messageLabel: "MESSAGE",

        noSubject: "No subject provided",
        noMessage: "Empty message",
        noCategory: "No section provided",

        delete: "Delete",
        deleting: "Deleting...",
        confirmDelete: "Are you sure you want to delete this message?",
        deleted: "Message deleted successfully.",

        loadingMessages: "Loading messages...",
        loadError: "Could not load messages. Check your connection and access permissions.",
        deleteError: "Could not delete the message. Check access permissions.",

        loginError: "Sign-in failed. Check your email and password.",
        noAdmin: "This account does not have administrator access.",
        verifyError: "Could not verify administrator permissions.",
        connectionError: "Could not connect to the system. Refresh the page.",
        logoutError: "Could not sign out.",

        footerText: "A private space for honest thoughts.",
        messageNumber: "MESSAGE",

        dateLocale: "en-US",

        categories: {
            help: "Ask for help",
            support: "Support service",
            safety: "Safe school",
            resources: "Useful resources",
            feedback: "Feedback"
        }
    }

};


// =========================
// 2. ELEMENTS
// =========================

const loginSection = document.getElementById("loginSection");
const panel = document.getElementById("panel");

const loginForm = document.getElementById("loginForm");
const loginButton = document.getElementById("loginButton");

const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

const loginStatus = document.getElementById("loginStatus");
const statusText = document.getElementById("status");

const messagesList = document.getElementById("messagesList");

const refreshButton = document.getElementById("refreshButton");
const logoutButton = document.getElementById("logoutButton");

const totalCount = document.getElementById("totalCount");
const lastUpdate = document.getElementById("lastUpdate");

const languageButtons = document.querySelectorAll(".lang");


// =========================
// 3. STATE
// =========================

let currentLanguage = "kz";
let currentUser = null;

let isLoading = false;
let isLoggingIn = false;

let cachedMessages = [];

let loginStatusKey = "";
let dashboardStatusKey = "";
let dashboardStatusType = "";


// =========================
// 4. TRANSLATION HELPERS
// =========================

function getText(key) {
    return translations[currentLanguage][key] ||
        translations.ru[key] ||
        key;
}


function updateDynamicButtons() {

    loginButton.textContent = isLoggingIn
        ? getText("loginBusy")
        : getText("loginButton");

    refreshButton.textContent = isLoading
        ? getText("refreshing")
        : getText("refresh");
}


function renderStatuses() {

    loginStatus.textContent = loginStatusKey
        ? getText(loginStatusKey)
        : "";

    statusText.textContent = dashboardStatusKey
        ? getText(dashboardStatusKey)
        : "";

    statusText.className = "dashboard-status";

    if (dashboardStatusType) {
        statusText.classList.add(dashboardStatusType);
    }
}


// =========================
// 5. SET LANGUAGE
// =========================

function setLanguage(language) {

    if (!translations[language]) {
        return;
    }

    currentLanguage = language;

    const t = translations[language];

    document.documentElement.lang =
        language === "kz" ? "kk" : language;

    document.title = language === "kz"
        ? "Әкімші — Anonymous Inbox"
        : language === "en"
            ? "Admin — Anonymous Inbox"
            : "Администратор — Anonymous Inbox";


    // Translate static text

    document.querySelectorAll("[data-i18n]").forEach(element => {

        const key = element.dataset.i18n;

        if (t[key] !== undefined) {
            element.textContent = t[key];
        }

    });


    // Translate placeholders

    emailInput.placeholder = getText("emailPlaceholder");
    passwordInput.placeholder = getText("passwordPlaceholder");


    // Active language button

    languageButtons.forEach(button => {

        const active = button.dataset.lang === language;

        button.classList.toggle("active", active);

        button.setAttribute(
            "aria-pressed",
            String(active)
        );

    });


    // Update dynamic button labels and statuses

    updateDynamicButtons();
    renderStatuses();


    // Redraw messages with translated labels

    if (cachedMessages.length > 0) {

        renderMessages(cachedMessages);

    } else if (messagesList.children.length === 1) {

        showEmptyState();

    }


    // Save selected language

    try {
        localStorage.setItem("anonymousInboxAdminLanguage", language);
    } catch (error) {
        console.warn("Could not save language preference:", error);
    }

}


// =========================
// 6. LANGUAGE EVENTS
// =========================

languageButtons.forEach(button => {

    button.addEventListener("click", () => {
        setLanguage(button.dataset.lang);
    });

});


// =========================
// 7. STATUS HELPERS
// =========================

function setLoginStatus(key = "") {

    loginStatusKey = key;

    renderStatuses();

}


function setDashboardStatus(key = "", type = "") {

    dashboardStatusKey = key;
    dashboardStatusType = type;

    renderStatuses();

}


// =========================
// 8. ADMIN ACCESS CHECK
// =========================

async function checkAdmin(user) {

    if (!user || !user.id) {
        throw new Error("ADMIN_ACCESS_DENIED");
    }

    const { data, error } = await supabaseClient
        .from("admin_users")
        .select("user_id")
        .eq("user_id", user.id)
        .maybeSingle();

    if (error) {
        console.error("Admin check error:", error);
        throw new Error("ADMIN_CHECK_FAILED");
    }

    if (!data) {
        throw new Error("ADMIN_ACCESS_DENIED");
    }

    currentUser = user;

    loginSection.hidden = true;
    panel.hidden = false;

    setLoginStatus("");

    await loadMessages();

}


// =========================
// 9. DATE FORMAT
// =========================

function formatDate(dateValue) {

    if (!dateValue) {
        return "—";
    }

    const date = new Date(dateValue);

    if (Number.isNaN(date.getTime())) {
        return "—";
    }

    return date.toLocaleString(
        getText("dateLocale"),
        {
            day: "2-digit",
            month: "long",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit"
        }
    );

}


// =========================
// 10. EMPTY STATE
// =========================

function showEmptyState() {

    const empty = document.createElement("div");
    empty.className = "empty-state";

    const icon = document.createElement("div");
    icon.className = "empty-icon";
    icon.textContent = "✉";

    const title = document.createElement("h3");
    title.textContent = getText("emptyTitle");

    const description = document.createElement("p");
    description.textContent = getText("emptyDescription");

    empty.append(icon, title, description);

    messagesList.replaceChildren(empty);

}


// =========================
// 11. CREATE FIELD
// =========================

function createMessageField(labelText, contentElement) {

    const field = document.createElement("div");
    field.className = "message-field";

    const label = document.createElement("span");
    label.className = "message-field-label";
    label.textContent = labelText;

    field.append(label, contentElement);

    return field;

}


// =========================
// 12. CREATE MESSAGE CARD
// =========================

function createMessageCard(item, index) {

    const card = document.createElement("article");
    card.className = "message-card";


    // Top

    const top = document.createElement("div");
    top.className = "message-top";

    const number = document.createElement("span");
    number.className = "message-number";

    number.textContent =
        `${getText("messageNumber")} #${index + 1}`;

    const date = document.createElement("span");
    date.className = "message-date";
    date.textContent = formatDate(item.created_at);

    top.append(number, date);


    // Section

    const category = document.createElement("div");
    category.className = "message-category";

    category.textContent =
        translations[currentLanguage].categories[item.category] ||
        item.category ||
        getText("noCategory");

    const sectionField = createMessageField(
        getText("sectionLabel"),
        category
    );


    // Subject

    const subject = document.createElement("h3");
    subject.className = "message-subject";

    subject.textContent =
        item.subject?.trim() || getText("noSubject");

    const subjectField = createMessageField(
        getText("subjectLabel"),
        subject
    );


    // Message

    const content = document.createElement("p");
    content.className = "message-text";

    content.textContent =
        item.message || getText("noMessage");

    const messageField = createMessageField(
        getText("messageLabel"),
        content
    );


    // Actions

    const actions = document.createElement("div");
    actions.className = "message-actions";

    const deleteButton = document.createElement("button");

    deleteButton.type = "button";
    deleteButton.className = "delete-button";
    deleteButton.textContent = getText("delete");

    deleteButton.addEventListener("click", async () => {

        const confirmed = window.confirm(
            getText("confirmDelete")
        );

        if (!confirmed) {
            return;
        }

        await deleteMessage(item.id, deleteButton);

    });

    actions.append(deleteButton);


    card.append(
        top,
        sectionField,
        subjectField,
        messageField,
        actions
    );

    return card;

}


// =========================
// 13. RENDER MESSAGES
// =========================

function renderMessages(messages) {

    if (!Array.isArray(messages) || messages.length === 0) {
        showEmptyState();
        return;
    }

    const cards = messages.map((item, index) => {
        return createMessageCard(item, index);
    });

    messagesList.replaceChildren(...cards);

}


// =========================
// 14. LOAD MESSAGES
// =========================

async function loadMessages() {

    if (isLoading || !currentUser) {
        return;
    }

    isLoading = true;

    refreshButton.disabled = true;

    updateDynamicButtons();

    setDashboardStatus("loadingMessages");

    try {

        const { data, error } = await supabaseClient
            .from("messages")
            .select("id, category, subject, message, created_at")
            .order("created_at", {
                ascending: false
            });

        if (error) {
            throw error;
        }

        cachedMessages = Array.isArray(data) ? data : [];

        totalCount.textContent =
            cachedMessages.length.toLocaleString(
                getText("dateLocale")
            );

        lastUpdate.textContent =
            new Date().toLocaleTimeString(
                getText("dateLocale"),
                {
                    hour: "2-digit",
                    minute: "2-digit"
                }
            );

        renderMessages(cachedMessages);

        setDashboardStatus("");

    } catch (error) {

        console.error("Load messages error:", error);

        setDashboardStatus(
            "loadError",
            "is-error"
        );

    } finally {

        isLoading = false;

        refreshButton.disabled = false;

        updateDynamicButtons();

    }

}


// =========================
// 15. DELETE MESSAGE
// =========================

async function deleteMessage(id, button) {

    if (!id || button.disabled) {
        return;
    }

    button.disabled = true;
    button.textContent = getText("deleting");

    try {

        const { error } = await supabaseClient
            .from("messages")
            .delete()
            .eq("id", id);

        if (error) {
            throw error;
        }

        // Reload message list

        await loadMessages();

        if (!dashboardStatusType.includes("is-error")) {

            setDashboardStatus(
                "deleted",
                "is-success"
            );

        }

    } catch (error) {

        console.error("Delete message error:", error);

        setDashboardStatus(
            "deleteError",
            "is-error"
        );

        button.disabled = false;
        button.textContent = getText("delete");

    }

}


// =========================
// 16. LOGIN
// =========================

loginForm.addEventListener("submit", async event => {

    event.preventDefault();

    if (isLoggingIn) {
        return;
    }

    isLoggingIn = true;

    loginButton.disabled = true;

    updateDynamicButtons();
    setLoginStatus("");

    try {

        if (
            typeof supabaseClient === "undefined" ||
            !supabaseClient
        ) {
            throw new Error("SUPABASE_NOT_INITIALIZED");
        }

        const email = emailInput.value.trim();
        const password = passwordInput.value;

        const { data, error } = await supabaseClient.auth
            .signInWithPassword({
                email,
                password
            });

        if (error) {
            throw error;
        }

        if (!data.user) {
            throw new Error("USER_NOT_FOUND");
        }

        try {

            await checkAdmin(data.user);

            passwordInput.value = "";

        } catch (accessError) {

            console.error("Access verification error:", accessError);

            // Close session if account is not an admin

            try {
                await supabaseClient.auth.signOut();
            } catch (signOutError) {
                console.error("Sign out error:", signOutError);
            }

            currentUser = null;

            panel.hidden = true;
            loginSection.hidden = false;

            if (accessError.message === "ADMIN_ACCESS_DENIED") {

                setLoginStatus("noAdmin");

            } else {

                setLoginStatus("verifyError");

            }

        }

    } catch (error) {

        console.error("Login error:", error);

        setLoginStatus(
            error.message === "SUPABASE_NOT_INITIALIZED"
                ? "connectionError"
                : "loginError"
        );

    } finally {

        isLoggingIn = false;

        loginButton.disabled = false;

        updateDynamicButtons();

    }

});


// =========================
// 17. REFRESH
// =========================

refreshButton.addEventListener("click", async () => {

    await loadMessages();

});


// =========================
// 18. LOGOUT
// =========================

logoutButton.addEventListener("click", async () => {

    if (logoutButton.disabled) {
        return;
    }

    logoutButton.disabled = true;

    try {

        const { error } = await supabaseClient.auth.signOut();

        if (error) {
            throw error;
        }

        currentUser = null;
        cachedMessages = [];

        panel.hidden = true;
        loginSection.hidden = false;

        messagesList.replaceChildren();

        totalCount.textContent = "0";
        lastUpdate.textContent = "—";

        loginForm.reset();

        setLoginStatus("");
        setDashboardStatus("");

    } catch (error) {

        console.error("Logout error:", error);

        setDashboardStatus(
            "logoutError",
            "is-error"
        );

    } finally {

        logoutButton.disabled = false;

    }

});


// =========================
// 19. INITIALIZATION
// =========================

async function initialize() {

    // Restore saved language

    try {

        const savedLanguage =
            localStorage.getItem("anonymousInboxAdminLanguage");

        if (translations[savedLanguage]) {
            currentLanguage = savedLanguage;
        }

    } catch (error) {

        console.warn("Could not restore language:", error);

    }

    setLanguage(currentLanguage);


    // Check Supabase client

    if (
        typeof supabaseClient === "undefined" ||
        !supabaseClient
    ) {

        setLoginStatus("connectionError");
        return;

    }


    // Restore session

    try {

        const { data, error } =
            await supabaseClient.auth.getSession();

        if (error) {
            throw error;
        }

        if (!data.session) {
            return;
        }

        try {

            await checkAdmin(data.session.user);

        } catch (accessError) {

            console.error("Session access error:", accessError);

            try {
                await supabaseClient.auth.signOut();
            } catch (signOutError) {
                console.error("Session cleanup error:", signOutError);
            }

            currentUser = null;

            panel.hidden = true;
            loginSection.hidden = false;

            setLoginStatus(
                accessError.message === "ADMIN_ACCESS_DENIED"
                    ? "noAdmin"
                    : "verifyError"
            );

        }

    } catch (error) {

        console.error("Initialization error:", error);

        setLoginStatus("connectionError");

    }

}


// =========================
// 20. START
// =========================

initialize();
