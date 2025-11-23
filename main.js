const content = document.getElementById("content");
const navBtns = document.querySelectorAll(".nav-btn");
const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");

function loadPage(page) {
    fetch(`pages/${page}.html`)
        .then(res => {
            if (!res.ok) throw new Error("Halaman tidak ditemukan");
            return res.text();
        })
        .then(html => {
            content.innerHTML = html;
            content.innerHTML = html;

            // apply fade animation
            content.classList.add("fade-enter");
            setTimeout(() => content.classList.add("fade-enter-active"), 10);
            setTimeout(() => {
                content.classList.remove("fade-enter");
                content.classList.remove("fade-enter-active");
            }, 400);

            //  halaman chat
            if (page === "chat") initChatPage();
            navBtns.forEach(b => b.classList.toggle("active", b.dataset.route === page));

            // DETECT halaman curhat
            if (page === "curhat") initCurhatPage();
            
            // close mobile nav if open
            if (siteNav && siteNav.classList.contains("open")) siteNav.classList.remove("open");
        })
        .catch(err => {
            content.innerHTML = `
                <section class="notfound">
                    <h2>File not found</h2>
                    <p>${escapeHTML(err.message || err)}</p>
                </section>
            `;
        });
}

navBtns.forEach(btn => 
    btn.addEventListener("click", () => loadPage(btn.dataset.route))
);

if (navToggle) {
    navToggle.addEventListener("click", () => {
        siteNav.classList.toggle("open");
    });
}

// Load default
loadPage("home");

// Tahun otomatis
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

const loader = document.getElementById("loader");

// sebelum fetch()
loader.classList.remove("hidden");

// setelah selesai / error
loader.classList.add("hidden");
