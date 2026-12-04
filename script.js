const translations = {
    en: {
        tag: "ANONYMOUS MESSAGES",
        title: "Your thoughts.<br>Without a name.",
        description: "Have something to say? Leave an anonymous message. No name required.",
        subject: "SUBJECT",
        optional: "(OPTIONAL)",
        subjectPlaceholder: "Message subject...",
        message: "YOUR MESSAGE",
        messagePlaceholder: "Write your thoughts here...",
        send: "Send message →",
        sending: "Sending...",
        privacy: "Your identity is not requested.",
        footer: "A space for honest thoughts.",
        empty: "Please write a message.",
        success: "Your message has been sent!",
        error: "Something went wrong. Please try again."
    },

    ru: {
        tag: "АНОНИМНЫЕ СООБЩЕНИЯ",
        title: "Твои мысли.<br>Без имени.",
        description: "Есть что сказать? Оставь анонимное сообщение. Имя не требуется.",
        subject: "ТЕМА",
        optional: "(НЕОБЯЗАТЕЛЬНО)",
        subjectPlaceholder: "Тема сообщения...",
        message: "ТВОЁ СООБЩЕНИЕ",
        messagePlaceholder: "Напиши здесь свои мысли...",
        send: "Отправить →",
        sending: "Отправка...",
        privacy: "Мы не запрашиваем твоё имя.",
        footer: "Пространство для искренних мыслей.",
        empty: "Пожалуйста, напиши сообщение.",
        success: "Сообщение успешно отправлено!",
        error: "Ошибка отправки. Попробуй ещё раз."
    },

    kz: {
        tag: "АНОНИМДІ ХАБАРЛАМАЛАР",
        title: "QR кқмек.<br>Балаға қол жетімді қолдау.",
        description: "Айтарың бар ма? Анонимді хабарлама қалдыр. Атың қажет емес.",
        subject: "ТАҚЫРЫП",
        optional: "(МІНДЕТТІ ЕМЕС)",
        subjectPlaceholder: "Хабарлама тақырыбы...",
        message: "ХАБАРЛАМАҢ",
        messagePlaceholder: "Ойыңды осында жаз...",
        send: "Жіберу →",
        sending: "Жіберілуде...",
        privacy: "Атың сұралмайды.",
        footer: "Шынайы ойларға арналған кеңістік.",
        empty: "Хабарлама жазуыңды өтінеміз.",
        success: "Хабарлама сәтті жіберілді!",
        error: "Жіберу қатесі. Қайталап көр."
    }
};

const buttons = document.querySelectorAll(".lang");

const form = document.getElementById("messageForm");
const message = document.getElementById("message");
const subject = document.getElementById("subject");
const status = document.getElementById("status");
const sendButton = document.getElementById("sendButton");

function setLanguage(lang) {
    const t = translations[lang];

    document.documentElement.lang = lang;

    document.getElementById("tag").textContent = t.tag;
    document.getElementById("title").innerHTML = t.title;
    document.getElementById("description").textContent = t.description;

    document.getElementById("subjectLabel").innerHTML =
        `${t.subject} <span>${t.optional}</span>`;

    document.getElementById("messageLabel").textContent = t.message;

    subject.placeholder = t.subjectPlaceholder;
    message.placeholder = t.messagePlaceholder;

    if (!sendButton.disabled) {
        sendButton.textContent = t.send;
    }

    document.getElementById("privacy").textContent = t.privacy;
    document.getElementById("footerText").textContent = t.footer;

    buttons.forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.lang === lang
        );
    });

    status.textContent = "";
}

buttons.forEach(button => {
    button.addEventListener("click", () => {
        setLanguage(button.dataset.lang);
    });
});

message.addEventListener("input", () => {
    document.getElementById("counter").textContent =
        `${message.value.length} / 3000`;
});

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const lang = document.documentElement.lang;
    const t = translations[lang];

    const messageText = message.value.trim();
    const subjectText = subject.value.trim();

    if (!messageText) {
        status.textContent = t.empty;
        return;
    }

    if (sendButton.disabled) return;

    sendButton.disabled = true;
    sendButton.textContent = t.sending;
    status.textContent = "";

    try {
        const { error } = await supabaseClient
            .from("messages")
            .insert({
                subject: subjectText || null,
                message: messageText
            });

        if (error) {
            throw error;
        }

        form.reset();

        document.getElementById("counter").textContent = "0 / 3000";

        status.textContent = t.success;

    } catch (error) {
        console.error("Supabase error:", error);
        status.textContent = t.error;

    } finally {
        sendButton.disabled = false;
        sendButton.textContent = translations[
            document.documentElement.lang
        ].send;
    }
});

// Initial language
setLanguage("en");
