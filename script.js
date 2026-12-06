
// ======================================
// TRANSLATIONS
// ======================================

const translations = {
    kz: {
        tag: "АНОНИМДІ ХАБАРЛАМАЛАР",
        title: "QR көмек.<br>Балаға қолжетімді қолдау.",
        description: "Айтарың бар ма? Анонимді хабарлама қалдыр. Атың қажет емес.",

        subject: "Аты",
        optional: "(МІНДЕТТІ ЕМЕС)",
        subjectPlaceholder: "Хабарлама тақырыбы...",

        message: "ХАБАРЛАМАҢ",
        messagePlaceholder: "Ойыңды осында жаз...",

        send: "Жіберу →",
        sending: "Жіберілуде...",

        // privacy: "Атың сұралмайды.",

        empty: "Хабарлама жазуыңды өтінеміз.",
        success: "Хабарлама сәтті жіберілді!",
        error: "Жіберу қатесі. Қайталап көр.",

        end1: "100% анонимді",
        small1: "Атыңды көрсетудің қажеті жоқ",

        end2: "Қауіпсіз кеңістік",
        small2: "Әр ойың маңызды",

        end3: "Сен жалғыз емессің",
        small3: "Біз сені тыңдауға дайынбыз"
    },

    ru: {
        tag: "АНОНИМНЫЕ СООБЩЕНИЯ",
        title: "QR помощь.<br>Поддержка, доступная ребенку.",
        description: "Есть что сказать? Оставь анонимное сообщение. Имя не требуется.",

        subject: "Имя",
        optional: "(НЕОБЯЗАТЕЛЬНО)",
        subjectPlaceholder: "Тема сообщения...",

        message: "ТВОЁ СООБЩЕНИЕ",
        messagePlaceholder: "Напиши здесь свои мысли...",

        send: "Отправить →",
        sending: "Отправка...",

        // privacy: "Мы не запрашиваем твоё имя.",

        empty: "Пожалуйста, напиши сообщение.",
        success: "Сообщение успешно отправлено!",
        error: "Ошибка отправки. Попробуй ещё раз.",

        end1: "100% анонимно",
        small1: "Твоё имя указывать не нужно",

        end2: "Безопасное пространство",
        small2: "Каждое твоё мнение важно",

        end3: "Ты не один",
        small3: "Мы готовы тебя выслушать"
    },

    en: {
        tag: "ANONYMOUS MESSAGES",
        title: "QR help.<br>Support accessible to the child.",
        description: "Have something to say? Leave an anonymous message. No name required.",

        subject: "Name",
        optional: "(OPTIONAL)",
        subjectPlaceholder: "Message subject...",

        message: "YOUR MESSAGE",
        messagePlaceholder: "Write your thoughts here...",

        send: "Send message →",
        sending: "Sending...",

        // privacy: "Your identity is not requested.",

        empty: "Please write a message.",
        success: "Your message has been sent!",
        error: "Something went wrong. Please try again.",

        end1: "100% anonymous",
        small1: "No name required",

        end2: "A safe space",
        small2: "Every thought matters",

        end3: "You are not alone",
        small3: "We are here to listen"
    }
};


// ======================================
// ELEMENTS
// ======================================

const buttons = document.querySelectorAll(".lang");

const form = document.getElementById("messageForm");
const message = document.getElementById("message");
const subject = document.getElementById("subject");

const status = document.getElementById("status");
const sendButton = document.getElementById("sendButton");
const counter = document.getElementById("counter");

let currentLanguage = "kz";
let isSending = false;


// ======================================
// LANGUAGE FUNCTION
// ======================================

function setLanguage(lang) {

    const t = translations[lang];

    if (!t) return;

    currentLanguage = lang;

    document.documentElement.lang = lang;

    // Main content
    document.getElementById("tag").textContent = t.tag;

    document.getElementById("title").innerHTML = t.title;

    document.getElementById("description").textContent =
        t.description;

    // Subject
    document.getElementById("subjectLabel").innerHTML =
        `${t.subject} <span>${t.optional}</span>`;

    subject.placeholder = t.subjectPlaceholder;

    // Message
    document.getElementById("messageLabel").textContent =
        t.message;

    message.placeholder = t.messagePlaceholder;

    // Send button
    sendButton.textContent = isSending
        ? t.sending
        : t.send;

    // Privacy
    // document.getElementById("privacy").textContent =
    //     t.privacy;

    // Footer - three different blocks
    document.getElementById("end1").textContent = t.end1;
    document.getElementById("small1").textContent = t.small1;

    document.getElementById("end2").textContent = t.end2;
    document.getElementById("small2").textContent = t.small2;

    document.getElementById("end3").textContent = t.end3;
    document.getElementById("small3").textContent = t.small3;

    // Language buttons
    buttons.forEach(button => {

        const active = button.dataset.lang === lang;

        button.classList.toggle("active", active);

        button.setAttribute("aria-pressed", String(active));

    });

    status.textContent = "";
}


// ======================================
// LANGUAGE SWITCHING
// ======================================

buttons.forEach(button => {

    button.addEventListener("click", () => {

        setLanguage(button.dataset.lang);

    });

});


// ======================================
// MESSAGE COUNTER
// ======================================

function updateCounter() {

    counter.textContent = `${message.value.length} / 3000`;

}

message.addEventListener("input", updateCounter);


// ======================================
// FORM SUBMISSION
// ======================================

form.addEventListener("submit", async (event) => {

    event.preventDefault();

    if (isSending) return;

    const t = translations[currentLanguage];

    const messageText = message.value.trim();
    const subjectText = subject.value.trim();

    // Empty message validation
    if (!messageText) {

        status.textContent = t.empty;

        message.focus();

        return;
    }

    // Maximum length validation
    if (message.value.length > 3000) {

        status.textContent = t.error;

        return;
    }

    // Subject validation
    if (subjectText.length > 100) {

        status.textContent = t.error;

        return;
    }

    // Supabase connection check
    if (
        typeof supabaseClient === "undefined" ||
        !supabaseClient
    ) {

        console.error("Supabase client is not initialized.");

        status.textContent = t.error;

        return;
    }

    // Start sending
    isSending = true;

    sendButton.disabled = true;

    sendButton.textContent =
        translations[currentLanguage].sending;

    status.textContent = "";

    try {

        const { error } = await supabaseClient
            .from("messages")
            .insert([
                {
                    subject: subjectText || null,
                    message: messageText
                }
            ]);

        if (error) {

            throw error;

        }

        // Reset form
        form.reset();

        updateCounter();

        status.textContent =
            translations[currentLanguage].success;

    } catch (error) {

        console.error("Supabase error:", error);

        status.textContent =
            translations[currentLanguage].error;

    } finally {

        isSending = false;

        sendButton.disabled = false;

        sendButton.textContent =
            translations[currentLanguage].send;

    }

});


// ======================================
// INITIALIZATION
// ======================================

setLanguage("kz");

updateCounter();
