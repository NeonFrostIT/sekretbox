const loginSection = document.getElementById("loginSection");
const panel = document.getElementById("panel");
const loginForm = document.getElementById("loginForm");
const loginButton = document.getElementById("loginButton");
const statusText = document.getElementById("status");
const messagesList = document.getElementById("messagesList");

let currentUser = null;

// Проверяем, является ли пользователь администратором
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

// Вход администратора
loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    loginButton.disabled = true;
    statusText.textContent = "";

    try {
        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        const { data, error } =
            await supabaseClient.auth.signInWithPassword({
                email,
                password
            });

        if (error) throw error;

        await checkAdmin(data.user);

    } catch (error) {
        console.error(error);
        statusText.textContent =
            "Login failed or access denied.";
    } finally {
        loginButton.disabled = false;
    }
});

// Загружаем сообщения
async function loadMessages() {
    messagesList.replaceChildren();
    statusText.textContent = "Loading...";

    const { data, error } = await supabaseClient
        .from("messages")
        .select("id, subject, message, created_at")
        .order("created_at", { ascending: false });

    if (error) {
        console.error(error);
        statusText.textContent = "Could not load messages.";
        return;
    }

    statusText.textContent = `Messages: ${data.length}`;

    if (data.length === 0) {
        statusText.textContent = "No messages yet.";
        return;
    }

    data.forEach(item => {
        const card = document.createElement("article");
        card.className = "message-card";

        const title = document.createElement("h3");
        title.textContent = item.subject || "No subject";

        const content = document.createElement("p");
        content.textContent = item.message;

        const date = document.createElement("small");
        date.className = "muted";
        date.textContent = new Date(
            item.created_at
        ).toLocaleString();

        const deleteButton = document.createElement("button");
        deleteButton.className = "delete";
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", async () => {
            if (!confirm("Delete this message?")) return;

            deleteButton.disabled = true;

            const { error } = await supabaseClient
                .from("messages")
                .delete()
                .eq("id", item.id);

            if (error) {
                console.error(error);
                alert("Could not delete message.");
                deleteButton.disabled = false;
                return;
            }

            await loadMessages();
        });

        card.append(title, content, date, deleteButton);
        messagesList.appendChild(card);
    });
}

// Обновление списка
document.getElementById("refreshButton")
    .addEventListener("click", loadMessages);

// Выход
document.getElementById("logoutButton")
    .addEventListener("click", async () => {
        await supabaseClient.auth.signOut();
        currentUser = null;
        panel.hidden = true;
        loginSection.hidden = false;
        messagesList.replaceChildren();
        loginForm.reset();
        statusText.textContent = "";
    });

// Проверяем существующую сессию
async function initialize() {
    const { data, error } = await supabaseClient.auth.getSession();

    if (error) {
        console.error(error);
        return;
    }

    if (data.session) {
        try {
            await checkAdmin(data.session.user);
        } catch (error) {
            console.error(error);
            await supabaseClient.auth.signOut();
            loginSection.hidden = false;
            panel.hidden = true;
        }
    }
}

initialize();