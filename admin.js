
// ======================================
// ELEMENTS
// ======================================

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

let currentUser = null;
let isLoading = false;


// ======================================
// ADMIN CHECK
// ======================================

async function checkAdmin(user) {

    const { data, error } = await supabaseClient
        .from("admin_users")
        .select("user_id")
        .eq("user_id", user.id)
        .maybeSingle();

    if (error) throw error;

    if (!data) {
        throw new Error("Access denied");
    }

    currentUser = user;

    loginSection.hidden = true;
    panel.hidden = false;

    await loadMessages();
}


// ======================================
// DATE FORMAT
// ======================================

function formatDate(dateValue) {

    if (!dateValue) return "Дата не указана";

    const date = new Date(dateValue);

    if (Number.isNaN(date.getTime())) {
        return "Дата не указана";
    }

    return date.toLocaleString("ru-RU", {
        day: "2-digit",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
    });
}


// ======================================
// EMPTY STATE
// ======================================

function showEmptyState() {

    const empty = document.createElement("div");
    empty.className = "empty-state";

    const icon = document.createElement("div");
    icon.className = "empty-icon";
    icon.textContent = "✉";

    const title = document.createElement("h3");
    title.textContent = "Пока нет сообщений";

    const description = document.createElement("p");
    description.textContent = "Новые сообщения появятся здесь.";

    empty.append(icon, title, description);

    messagesList.replaceChildren(empty);
}


// ======================================
// CREATE MESSAGE CARD
// ======================================

function createMessageCard(item, index) {

    const card = document.createElement("article");
    card.className = "message-card";

    // Top
    const top = document.createElement("div");
    top.className = "message-top";

    const number = document.createElement("span");
    number.className = "message-number";
    number.textContent = `MESSAGE #${index + 1}`;

    const date = document.createElement("span");
    date.className = "message-date";
    date.textContent = formatDate(item.created_at);

    top.append(number, date);

    // Subject
    const title = document.createElement("h3");
    title.className = "message-subject";
    title.textContent = item.subject || "Без темы";

    // Message
    const content = document.createElement("p");
    content.className = "message-text";
    content.textContent = item.message || "";

    // Actions
    const actions = document.createElement("div");
    actions.className = "message-actions";

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-button";
    deleteButton.textContent = "Удалить";

    deleteButton.addEventListener("click", async () => {

        const confirmed = confirm(
            "Ты действительно хочешь удалить это сообщение?"
        );

        if (!confirmed) return;

        await deleteMessage(item.id, deleteButton);

    });

    actions.append(deleteButton);

    card.append(top, title, content, actions);

    return card;
}


// ======================================
// LOAD MESSAGES
// ======================================

async function loadMessages() {

    if (isLoading || !currentUser) return;

    isLoading = true;

    refreshButton.disabled = true;
    refreshButton.textContent = "Загрузка...";

    statusText.textContent = "Загружаем сообщения...";

    try {

        const { data, error } = await supabaseClient
            .from("messages")
            .select("id, subject, message, created_at")
            .order("created_at", { ascending: false });

        if (error) throw error;

        totalCount.textContent = data.length;

        lastUpdate.textContent = new Date().toLocaleTimeString(
            "ru-RU",
            {
                hour: "2-digit",
                minute: "2-digit"
            }
        );

        if (data.length === 0) {

            showEmptyState();

        } else {

            const cards = data.map((item, index) => {
                return createMessageCard(item, index);
            });

            messagesList.replaceChildren(...cards);

        }

        statusText.textContent = "";

    } catch (error) {

        console.error("Load error:", error);

        statusText.textContent =
            "Не удалось загрузить сообщения.";

    } finally {

        isLoading = false;

        refreshButton.disabled = false;
        refreshButton.textContent = "↻ Обновить";

    }
}


// ======================================
// DELETE MESSAGE
// ======================================

async function deleteMessage(id, button) {

    button.disabled = true;
    button.textContent = "Удаление...";

    try {

        const { error } = await supabaseClient
            .from("messages")
            .delete()
            .eq("id", id);

        if (error) throw error;

        statusText.textContent = "Сообщение удалено.";

        await loadMessages();

    } catch (error) {

        console.error("Delete error:", error);

        statusText.textContent =
            "Не удалось удалить сообщение.";

        button.disabled = false;
        button.textContent = "Удалить";

    }
}


// ======================================
// LOGIN
// ======================================

loginForm.addEventListener("submit", async (event) => {

    event.preventDefault();

    if (loginButton.disabled) return;

    loginButton.disabled = true;
    loginButton.textContent = "Вход...";

    loginStatus.textContent = "";

    try {

        const email = emailInput.value.trim();
        const password = passwordInput.value;

        const { data, error } =
            await supabaseClient.auth.signInWithPassword({
                email,
                password
            });

        if (error) throw error;

        if (!data.user) {
            throw new Error("User not found");
        }

        await checkAdmin(data.user);

        passwordInput.value = "";

    } catch (error) {

        console.error("Login error:", error);

        loginStatus.textContent =
            "Неверный email, пароль или нет доступа администратора.";

    } finally {

        loginButton.disabled = false;
        loginButton.textContent = "Войти в панель →";

    }

});


// ======================================
// REFRESH
// ======================================

refreshButton.addEventListener("click", async () => {

    await loadMessages();

});


// ======================================
// LOGOUT
// ======================================

logoutButton.addEventListener("click", async () => {

    logoutButton.disabled = true;

    try {

        const { error } = await supabaseClient.auth.signOut();

        if (error) throw error;

        currentUser = null;

        panel.hidden = true;
        loginSection.hidden = false;

        messagesList.replaceChildren();

        totalCount.textContent = "0";
        lastUpdate.textContent = "—";

        loginForm.reset();

        loginStatus.textContent = "";
        statusText.textContent = "";

    } catch (error) {

        console.error("Logout error:", error);

        statusText.textContent =
            "Не удалось выйти из аккаунта.";

    } finally {

        logoutButton.disabled = false;

    }

});


// ======================================
// INITIALIZATION
// ======================================

async function initialize() {

    try {

        const { data, error } =
            await supabaseClient.auth.getSession();

        if (error) throw error;

        if (data.session) {

            await checkAdmin(data.session.user);

        }

    } catch (error) {

        console.error("Initialization error:", error);

        await supabaseClient.auth.signOut();

        currentUser = null;

        loginSection.hidden = false;
        panel.hidden = true;

        loginStatus.textContent =
            "Сессия недействительна или нет доступа администратора.";

    }

}

initialize();
