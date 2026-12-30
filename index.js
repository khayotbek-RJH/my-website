
// MOBIL MENYU
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => {
    nav.classList.toggle("open");
});

nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("open");
    });
});

// SCROLL ANIMATSIYA
const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

revealElements.forEach(element => {
    observer.observe(element);
});

// JAMOA QIDIRISH VA FILTRLASH
const searchInput = document.getElementById("teamSearch");
const filterSelect = document.getElementById("teamFilter");
const members = document.querySelectorAll(".member");
const noResults = document.getElementById("noResults");

function filterTeam() {
    const search = searchInput.value.toLowerCase().trim();
    const category = filterSelect.value;

    let visibleCount = 0;

    members.forEach(member => {
        const name = member.textContent.toLowerCase();
        const memberCategory = member.dataset.category;

        const matchesName = name.includes(search);
        const matchesCategory =
            category === "all" || category === memberCategory;

        const show = matchesName && matchesCategory;

        member.hidden = !show;

        if (show) visibleCount++;
    });

    noResults.style.display =
        visibleCount === 0 ? "block" : "none";
}

searchInput.addEventListener("input", filterTeam);
filterSelect.addEventListener("change", filterTeam);
