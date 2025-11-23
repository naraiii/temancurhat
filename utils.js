function escapeHTML(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
}

/**
 * @param {string} msg - isi pesan
 * @param {number} duration - durasi tampil (ms)
 */
function showToast(msg, duration = 2500) {
    let toast = document.getElementById("toast");
    if (!toast) {
        toast = document.createElement("div");
        toast.id = "toast";
        document.body.appendChild(toast);

        toast.style.position = "fixed";
        toast.style.bottom = "30px";
        toast.style.left = "50%";
        toast.style.transform = "translateX(-50%)";
        toast.style.background = "rgba(0,0,0,0.7";
        toast.style.color = "#fff";
        toast.style.padding = "10px 18px";
        toast.style.borderRadius = "8px";
        toast.style.fontSize = "14px";
        toast.style.zIndex = "999";
        toast.style.display = "none";
    }

    toast.textContent = msg;
    toast.style.display = "block";
    toast.style.opacity = "1";

    setTimeout(() => {
        toast.style.opacity = "0";
        setTimeout(() => (toast.style.display = "none"), 300);
    }, duration);
}


/**
 * @param {Date} D=date
 * @returns {string}
 */
function formatTime(date = new Date()) {
    return date.toLocaleString("id-ID", {
        hour: "2-digit",
        minute: "2-digit",
        day: "2-digit",
        month: "short",
        year: "numeric",
    });
}

function logInfo(msg) {
    console.log("%c[TemanCurhat]%c " + msg, "color:#00a6a6;font-weight:bold", "color-inherit");
}