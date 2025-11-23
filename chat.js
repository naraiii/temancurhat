// =============== CHAT SYSTEM ===================== //

const CHAT_KEY = "tc_chat_history";

/** Load history */
function loadChatHistory() {
    const raw = localStorage.getItem(CHAT_KEY);
    return raw ? JSON.parse(raw) : [];
}

/** Save history */
function saveChatHistory(data) {
    localStorage.setItem(CHAT_KEY, JSON.stringify(data));
}

/** Generate support responses */
function getSupportReply(msg) {
    const templates = [
        "Terima kasih sudah berbagi. Aku dengar kamu, dan itu pasti tidak mudah.",
        "Kamu hebat sudah berusaha sejauh ini. Pelan-pelan, tidak apa-apa.",
        "Aku ngerti perasaanmu. Emosi itu valid, kamu tidak sendiri.",
        "Ambil napas sebentar. Kamu sudah melakukan yang terbaik.",
        "Tidak apa merasa lelah. Istirahat juga bagian dari proses.",
        "Aku ada di sini mendengarkan. Ceritakan perlahan, ya."
    ];

    // Pilih acak
    return templates[Math.floor(Math.random() * templates.length)];
}

/** Render chat */
function renderChat() {
    const box = document.getElementById("chat-box");
    if (!box) return;

    const history = loadChatHistory();
    box.innerHTML = history.map(item => `
        <div class="chat-bubble ${item.sender}">
            <p>${escapeHTML(item.text)}</p>
            <span class="time">${formatTime(item.time)}</span>
        </div>
    `).join("");

    box.scrollTop = box.scrollHeight;
}

/** Kirim pesan */
function sendUserMessage(text) {
    const history = loadChatHistory();

    // push user msg
    history.push({
        sender: "user",
        text,
        time: new Date().toISOString()
    });

    saveChatHistory(history);
    renderChat();

    // delay bot response
    setTimeout(() => {
        const reply = getSupportReply(text);
        history.push({
            sender: "bot",
            text: reply,
            time: new Date().toISOString()
        });
        saveChatHistory(history);
        renderChat();
    }, 600);
}

/** Init chat page */
function initChatPage() {
    const form = document.getElementById("chat-form");
    const input = document.getElementById("chat-input");

    if (!form || !input) return;

    renderChat();

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        const text = input.value.trim();
        if (!text) return;

        sendUserMessage(text);
        input.value = "";
    });

    // enter to send
    input.addEventListener("keydown", (e) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            form.requestSubmit();
        }
    });
}
