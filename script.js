
// ======================================
// ANONYMOUS INBOX — OLYMPIAD EDITION
// ======================================

const sectionData = {
    kz: {
        tag: "ОҚУШЫЛАРҒА АРНАЛҒАН ПЛАТФОРМА",
        title: "Саған қажет қолдау<br>бір қадам жақын.",
        description: "Қажетті бөлімді таңда. Өз ойыңды немесе өтінішіңді анонимді түрде қалдыр.",
        sectionsTitle: "Негізгі бөлімдер",
        sectionsHint: "Жалғастыру үшін бір бөлімді таңда.",
        back: "Бөлімдерге қайту",
        subject: "Тақырып",
        optional: "(МІНДЕТТІ ЕМЕС)",
        subjectPlaceholder: "Хабарлама тақырыбы...",
        message: "ХАБАРЛАМА",
        messagePlaceholder: "Ойыңды осында жаз...",
        send: "Жіберу →",
        sending: "Жіберілуде...",
        empty: "Хабарлама жазуыңды өтінеміз.",
        success: "Хабарлама сәтті жіберілді!",
        error: "Жіберу қатесі. Қайталап көр.",
        end1: "Анонимді өтініш",
        small1: "Атыңды көрсету міндетті емес",
        end2: "Қауіпсіз кеңістік",
        small2: "Әр ойың маңызды",
        end3: "Сені тыңдаймыз",
        small3: "Қолдау көрсетуге дайынбыз",
        sections: {
            help: ["Көмек сұрау", "Маманға өтініш қалдыру немесе кездесуге жазылу.", "Өтінішіңді немесе көмек сұрағыңды осында қалдыр."],
            support: ["Қолдау қызметі", "Әлеуметтік педагог, психолог және сынып жетекшісіне жүгіну.", "Қолдау қызметіне жолдағың келетін хабарламаны жаз."],
            safety: ["Қауіпсіз мектеп", "Буллингтің алдын алу және қауіпсіздік ережелері.", "Мектептегі қауіпсіздікке қатысты сұрағыңды немесе жағдай туралы хабарламаңды жаз."],
            resources: ["Пайдалы ресурстар", "Ұсыныстар, бейнероликтер және сауалнамалар.", "Қандай материал немесе ресурс пайдалы болатыны туралы ұсынысыңды жаз."],
            feedback: ["Кері байланыс", "Ұсыныс қалдыру және іс-шараларды бағалау.", "Платформа немесе мектеп іс-шаралары туралы пікіріңді қалдыр."]
        }
    },

    ru: {
        tag: "ПЛАТФОРМА ДЛЯ УЧЕНИКОВ",
        title: "Нужная поддержка<br>всего в одном шаге.",
        description: "Выбери нужный раздел. Оставь свою мысль или обращение анонимно.",
        sectionsTitle: "Основные разделы",
        sectionsHint: "Выбери раздел, чтобы продолжить.",
        back: "Вернуться к разделам",
        subject: "Тема",
        optional: "(НЕОБЯЗАТЕЛЬНО)",
        subjectPlaceholder: "Тема сообщения...",
        message: "СООБЩЕНИЕ",
        messagePlaceholder: "Напиши здесь свои мысли...",
        send: "Отправить →",
        sending: "Отправка...",
        empty: "Пожалуйста, напиши сообщение.",
        success: "Сообщение успешно отправлено!",
        error: "Ошибка отправки. Попробуй ещё раз.",
        end1: "Анонимное обращение",
        small1: "Имя указывать необязательно",
        end2: "Безопасное пространство",
        small2: "Каждое мнение важно",
        end3: "Мы тебя выслушаем",
        small3: "Мы готовы поддержать",
        sections: {
            help: ["Попросить помощь", "Оставить обращение специалисту или записаться на встречу.", "Оставь здесь просьбу о помощи или своё обращение."],
            support: ["Служба поддержки", "Обращение к социальному педагогу, психологу или классному руководителю.", "Напиши сообщение для службы поддержки."],
            safety: ["Безопасная школа", "Профилактика буллинга и правила безопасности.", "Задай вопрос о безопасности или сообщи о ситуации в школе."],
            resources: ["Полезные ресурсы", "Рекомендации, видео и опросы.", "Предложи материал или ресурс, который был бы полезен."],
            feedback: ["Обратная связь", "Предложения и оценка мероприятий.", "Оставь отзыв о платформе или школьных мероприятиях."]
        }
    },

    en: {
        tag: "STUDENT SUPPORT PLATFORM",
        title: "The support you need<br>is one step away.",
        description: "Choose a section and leave your thoughts or request anonymously.",
        sectionsTitle: "Main sections",
        sectionsHint: "Choose a section to continue.",
        back: "Back to sections",
        subject: "Subject",
        optional: "(OPTIONAL)",
        subjectPlaceholder: "Message subject...",
        message: "YOUR MESSAGE",
        messagePlaceholder: "Write your thoughts here...",
        send: "Send message →",
        sending: "Sending...",
        empty: "Please write a message.",
        success: "Your message has been sent!",
        error: "Something went wrong. Please try again.",
        end1: "Anonymous request",
        small1: "No name is required",
        end2: "A safe space",
        small2: "Every opinion matters",
        end3: "We are listening",
        small3: "We are here to support you",
        sections: {
            help: ["Ask for help", "Leave a request for a specialist or arrange a meeting.", "Leave your request for help here."],
            support: ["Support service", "Contact a social educator, psychologist or class teacher.", "Write a message to the support service."],
            safety: ["Safe school", "Bullying prevention and safety rules.", "Ask a safety question or report a school-related concern."],
            resources: ["Useful resources", "Recommendations, videos and surveys.", "Suggest a useful material or resource."],
            feedback: ["Feedback", "Suggestions and event evaluations.", "Leave feedback about the platform or school events."]
        }
    }
};

const sectionKeys = ["help", "support", "safety", "resources", "feedback"];

const langButtons = document.querySelectorAll(".lang");
const form = document.getElementById("messageForm");
const message = document.getElementById("message");
const subject = document.getElementById("subject");
const status = document.getElementById("status");
const sendButton = document.getElementById("sendButton");
const counter = document.getElementById("counter");
const formSection = document.getElementById("formSection");
const sectionCards = document.querySelectorAll(".section-card");

let currentLanguage = "kz";
let selectedSection = null;
let isSending = false;

function showStatus(type, text) {
    status.className = type || "";
    status.textContent = text || "";
}

function setLanguage(lang) {
    if (!sectionData[lang]) return;

    currentLanguage = lang;
    const t = sectionData[lang];

    document.documentElement.lang = lang;
    document.getElementById("tag").textContent = t.tag;
    document.getElementById("title").innerHTML = t.title;
    document.getElementById("description").textContent = t.description;
    document.getElementById("sectionsTitle").textContent = t.sectionsTitle;
    document.getElementById("sectionsHint").textContent = t.sectionsHint;
    document.getElementById("backText").textContent = t.back;

    document.getElementById("subjectLabel").innerHTML =
        `${t.subject} <span>${t.optional}</span>`;

    subject.placeholder = t.subjectPlaceholder;
    document.getElementById("messageLabel").textContent = t.message;
    message.placeholder = t.messagePlaceholder;
    sendButton.textContent = isSending ? t.sending : t.send;

    ["end1", "small1", "end2", "small2", "end3", "small3"].forEach(id => {
        document.getElementById(id).textContent = t[id];
    });

    sectionKeys.forEach(key => {
        const titleElement = document.querySelector(`[data-card-title="${key}"]`);
        const descriptionElement = document.querySelector(`[data-card-desc="${key}"]`);

        if (titleElement && descriptionElement) {
            titleElement.textContent = t.sections[key][0];
            descriptionElement.textContent = t.sections[key][1];
        }
    });

    langButtons.forEach(button => {
        const active = button.dataset.lang === lang;
        button.classList.toggle("active", active);
        button.setAttribute("aria-pressed", String(active));
    });

    if (selectedSection) updateSelectedSection();

    showStatus("", "");
}

function updateSelectedSection() {
    if (!selectedSection) return;

    const details = sectionData[currentLanguage].sections[selectedSection];
    if (!details) return;

    document.getElementById("selectedSectionTitle").textContent = details[0];
    document.getElementById("selectedSectionDescription").textContent = details[2];
}

function chooseSection(key) {
    if (!sectionKeys.includes(key)) return;

    selectedSection = key;
    updateSelectedSection();
    formSection.hidden = false;
    showStatus("", "");

    sectionCards.forEach(card => {
        const selected = card.dataset.section === key;
        card.classList.toggle("selected", selected);
        card.setAttribute("aria-pressed", String(selected));
    });

    formSection.scrollIntoView({ behavior: "smooth", block: "start" });
    message.focus({ preventScroll: true });
}

langButtons.forEach(button => {
    button.addEventListener("click", () => setLanguage(button.dataset.lang));
});

sectionCards.forEach(card => {
    card.setAttribute("aria-pressed", "false");
    card.addEventListener("click", () => chooseSection(card.dataset.section));
});

document.getElementById("backButton").addEventListener("click", () => {
    formSection.hidden = true;
    selectedSection = null;

    sectionCards.forEach(card => {
        card.classList.remove("selected");
        card.setAttribute("aria-pressed", "false");
    });

    showStatus("", "");
    document.getElementById("sectionsTitle").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
});

function updateCounter() {
    counter.textContent = `${message.value.length} / 3000`;
}

message.addEventListener("input", updateCounter);

form.addEventListener("submit", async event => {
    event.preventDefault();

    if (isSending) return;

    const t = sectionData[currentLanguage];
    const messageText = message.value.trim();
    const subjectText = subject.value.trim();

    if (!selectedSection) {
        showStatus("error", t.error);
        return;
    }

    if (!messageText) {
        showStatus("error", t.empty);
        message.focus();
        return;
    }

    if (messageText.length > 3000 || subjectText.length > 100) {
        showStatus("error", t.error);
        return;
    }

    if (typeof supabaseClient === "undefined" || !supabaseClient) {
        console.error("Supabase client is not initialized. Check config.js and the Supabase CDN script.");
        showStatus("error", t.error);
        return;
    }

    isSending = true;
    sendButton.disabled = true;
    sendButton.textContent = sectionData[currentLanguage].sending;
    showStatus("", "");

    try {
        const { error } = await supabaseClient
            .from("messages")
            .insert([{
                category: selectedSection,
                subject: subjectText || null,
                message: messageText
            }]);

        if (error) throw error;

        form.reset();
        updateCounter();
        showStatus("success", sectionData[currentLanguage].success);
    } catch (error) {
        console.error("Supabase error:", error);
        showStatus("error", sectionData[currentLanguage].error);
    } finally {
        isSending = false;
        sendButton.disabled = false;
        sendButton.textContent = sectionData[currentLanguage].send;
    }
});

setLanguage("kz");
updateCounter();
