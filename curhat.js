// =============== CURHAT SYSTEM ===================== //

const CURHAT_KEY = "tc_curhat_data";

/** Load data dari localStorage */
function loadCurhatList() {
    const raw = localStorage.getItem(CURHAT_KEY);
    return raw ? JSON.parse(raw) : [];
}

/** Simpan ke localStorage */
function saveCurhatList(data) {
    localStorage.setItem(CURHAT_KEY, JSON.stringify(data));
}

/** Render daftar curhat */
function renderCurhatList() {
    const list = loadCurhatList();
    const container = document.getElementById("curhat-items");
    if (!container) return;

    if (list.length === 0) {
        container.innerHTML = `<p class="empty">Belum ada curhat...</p>`;
        return;
    }

    container.innerHTML = list.map((item, i) => `
        <div class="curhat-item">
            <div class="curhat-header">
                <strong>${escapeHTML(item.title)}</strong>
                <span class="time">${formatTime(item.time)}</span>
            </div>
            <p class="curhat-text">${escapeHTML(item.message)}</p>

            <button class="delete-btn" onclick="deleteCurhat(${i})">Hapus</button>
        </div>
    `).join("");
}

/** Hapus curhat tertentu */
function deleteCurhat(index) {
    const list = loadCurhatList();
    list.splice(index, 1);
    saveCurhatList(list);
    renderCurhatList();
    showToast("Curhat dihapus");
}

/** Handler form submit */
document.addEventListener("input", () => {}); // mencegah error ketika halaman belum dimuat

function initCurhatPage() {
    const form = document.getElementById("curhat-form");
    if (!form) return; // kalau bukan halaman curhat, stop

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const title = document.getElementById("curhat-title").value.trim();
        const message = document.getElementById("curhat-message").value.trim();

        if (!title || !message) {
            showToast("Isi semua kolom dulu ya");
            return;
        }

        const newItem = {
            title,
            message,
            time: new Date().toISOString()
        };

        const list = loadCurhatList();
        list.unshift(newItem); // ditaruh paling atas
        saveCurhatList(list);

        form.reset();
        renderCurhatList();
        showToast("Curhat berhasil dikirim 🤍");
    });

    renderCurhatList();
}
