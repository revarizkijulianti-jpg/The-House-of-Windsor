// ==========================================
// 1. BACKGROUND MUSIC & NARRATION TOGGLE
// ==========================================

const music = document.getElementById("royalMusic");
const musicToggle = document.getElementById("musicToggle");
const soundToggle = document.getElementById("soundToggle");
const soundState = document.getElementById("soundState");

let musicIsPlaying = false;
let narrationEnabled = true;

if (music) {
    music.volume = 0.35;
}

function updateMusicButton() {
    if (!musicToggle) return;
    musicToggle.textContent = musicIsPlaying
        ? "♫ Music: ON"
        : "♫ Music: OFF";
}

function updateSoundButton() {
    if (!soundState) return;
    soundState.textContent = narrationEnabled ? "On" : "Off";
}

musicToggle?.addEventListener("click", async () => {
    if (!music) return;

    if (musicIsPlaying) {
        music.pause();
        musicIsPlaying = false;
    } else {
        try {
            await music.play();
            musicIsPlaying = true;
        } catch (error) {
            musicIsPlaying = false;
            console.warn("Music could not start:", error);
        }
    }

    updateMusicButton();
    
// BACKGROUND MUSIC CONTROL
const royalMusic = document.getElementById("royalMusic");
const musicToggle = document.getElementById("musicToggle");

if (royalMusic && musicToggle) {
    royalMusic.volume = 0.4;

    musicToggle.addEventListener("click", async () => {
        if (royalMusic.paused) {
            try {
                await royalMusic.play();
                musicToggle.textContent = "♫ Music: ON";
            } catch (error) {
                console.error("Music playback failed:", error);
                musicToggle.textContent = "♫ Music: OFF";
                alert("Musik gagal diputar. Periksa file audio dan alamatnya.");
            }
        } else {
            royalMusic.pause();
            musicToggle.textContent = "♫ Music: OFF";
        }
    });

    royalMusic.addEventListener("error", () => {
        console.error("Audio file could not be loaded:", royalMusic.error);
    });
}

});

soundToggle?.addEventListener("click", () => {
    narrationEnabled = !narrationEnabled;
    if (!narrationEnabled && "speechSynthesis" in window) {
        speechSynthesis.cancel();
    }
    updateSoundButton();
});

updateMusicButton();
updateSoundButton();


// ==========================================
// 2. TIMELINE
// ==========================================

const timelineData = [
    {
        year: "1917",
        title: "The Birth of Windsor",
        description: "King George V establishes the House of Windsor, replacing Saxe-Coburg and Gotha."
    },
    {
        year: "1936",
        title: "The Abdication Crisis",
        description: "Edward VIII abdicates the throne. His younger brother becomes King George VI."
    },
    {
        year: "1939",
        title: "The Second World War",
        description: "King George VI and Queen Elizabeth remain in Britain during the war."
    },
    {
        year: "1952",
        title: "A New Reign Begins",
        description: "Elizabeth II becomes Queen following the death of King George VI."
    },
    {
        year: "1953",
        title: "The Coronation of Elizabeth II",
        description: "Queen Elizabeth II is crowned at Westminster Abbey."
    },
    {
        year: "1981",
        title: "A Royal Wedding",
        description: "Prince Charles marries Lady Diana Spencer at St Paul's Cathedral."
    },
    {
        year: "1997",
        title: "A Year of National Mourning",
        description: "The death of Diana, Princess of Wales, brings worldwide reflection."
    },
    {
        year: "2011",
        title: "The Next Generation",
        description: "Prince William marries Catherine Middleton at Westminster Abbey."
    },
    {
        year: "2022",
        title: "The End of an Era",
        description: "Queen Elizabeth II dies and Charles becomes King."
    },
    {
        year: "2023",
        title: "The Coronation of Charles III",
        description: "King Charles III and Queen Camilla are crowned at Westminster Abbey."
    },
    {
        year: "Present",
        title: "The Windsor Legacy",
        description: "The House of Windsor continues into a new generation."
    }
];

const timelineContainer = document.getElementById("timeline");

if (timelineContainer) {
    timelineData.forEach(item => {
        const card = document.createElement("article");
        card.className = "timeline-item reveal";

        const year = document.createElement("span");
        year.className = "timeline-year";
        year.textContent = item.year;

        const title = document.createElement("h3");
        title.textContent = item.title;

        const description = document.createElement("p");
        description.textContent = item.description;

        card.append(year, title, description);
        timelineContainer.appendChild(card);
    });
}


// ==========================================
// 3. ROYAL FAMILY DATABASE
// ==========================================

const people = [
    {
        name: "King George V",
        page: "George_V",
        role: "King of the United Kingdom",
        years: "1865–1936",
        categories: ["founders", "monarchs"],
        label: "Founder · Monarch (1910–1936)",
        bio: "George V reigned from 1910 to 1936. In 1917, he adopted the name Windsor for the royal house."
    },
    {
        name: "Queen Mary",
        page: "Mary_of_Teck",
        role: "Queen Consort",
        years: "1867–1953",
        categories: ["founders"],
        label: "Founder Consort",
        bio: "Mary of Teck was the wife of King George V and Queen Consort from 1910 to 1936."
    },
    {
        name: "King Edward VIII",
        page: "Edward_VIII",
        role: "King of the United Kingdom",
        years: "1894–1972",
        categories: ["monarchs"],
        label: "Monarch (1936)",
        bio: "Edward VIII acceded in January 1936 and abdicated in December of the same year."
    },
    {
        name: "King George VI",
        page: "George_VI",
        role: "King of the United Kingdom",
        years: "1895–1952",
        categories: ["monarchs"],
        label: "Monarch (1936–1952)",
        bio: "George VI became King in 1936 and led the monarchy through the Second World War."
    },
    {
        name: "Queen Elizabeth The Queen Mother",
        page: "Queen_Elizabeth_The_Queen_Mother",
        role: "Queen Consort",
        years: "1900–2002",
        categories: ["founders"],
        label: "Consort of George VI",
        bio: "Elizabeth Bowes-Lyon was Queen Consort to George VI and mother of Queen Elizabeth II."
    },
    {
        name: "Queen Elizabeth II",
        page: "Elizabeth_II",
        role: "Queen of the United Kingdom",
        years: "1926–2022",
        categories: ["monarchs"],
        label: "Monarch (1952–2022)",
        bio: "Elizabeth II reigned for 70 years from 1952 until her death in September 2022."
    },
    {
        name: "Prince Philip",
        page: "Prince_Philip,_Duke_of_Edinburgh",
        role: "Duke of Edinburgh",
        years: "1921–2021",
        categories: ["monarchs"],
        label: "Consort of Elizabeth II",
        bio: "Prince Philip was the husband of Queen Elizabeth II and the longest-serving consort in British history."
    },
    {
        name: "King Charles III",
        page: "Charles_III",
        role: "King of the United Kingdom",
        years: "Born 1948",
        categories: ["monarchs", "generation"],
        label: "Monarch (Since 2022)",
        bio: "Charles III became King in September 2022 and was crowned at Westminster Abbey in May 2023."
    },
    {
        name: "Queen Camilla",
        page: "Queen_Camilla",
        role: "Queen",
        years: "Born 1947",
        categories: ["generation"],
        label: "Queen · Wife of Charles III",
        bio: "Camilla married Charles in 2005 and became Queen upon his accession in 2022."
    },
    {
        name: "Diana, Princess of Wales",
        page: "Diana,_Princess_of_Wales",
        role: "Princess of Wales",
        years: "1961–1997",
        categories: ["generation"],
        label: "Princess of Wales",
        bio: "Diana married Prince Charles in 1981 and became widely known for her charitable work."
    },
    {
        name: "Princess Anne",
        page: "Anne,_Princess_Royal",
        role: "Princess Royal",
        years: "Born 1950",
        categories: ["generation"],
        label: "Princess Royal",
        bio: "Princess Anne is the only daughter of Queen Elizabeth II and Prince Philip."
    },
    {
        name: "Prince Edward",
        page: "Prince_Edward,_Duke_of_Edinburgh",
        role: "Duke of Edinburgh",
        years: "Born 1964",
        categories: ["generation"],
        label: "Duke of Edinburgh",
        bio: "Prince Edward is the youngest child of Queen Elizabeth II and Prince Philip."
    },
    {
        name: "Prince William",
        page: "William,_Prince_of_Wales",
        role: "Prince of Wales",
        years: "Born 1982",
        categories: ["generation"],
        label: "Heir Apparent",
        bio: "William is the elder son of King Charles III and heir apparent to the throne."
    },
    {
        name: "Catherine, Princess of Wales",
        page: "Catherine,_Princess_of_Wales",
        role: "Princess of Wales",
        years: "Born 1982",
        categories: ["generation"],
        label: "Princess of Wales",
        bio: "Catherine married Prince William in 2011 and serves as Princess of Wales."
    },
    {
        name: "Prince George",
        page: "Prince_George_of_Wales",
        role: "Prince of Wales Line",
        years: "Born 2013",
        categories: ["generation"],
        label: "Second in Line",
        bio: "Prince George is the eldest child of the Prince and Princess of Wales."
    },
    {
        name: "Princess Charlotte",
        page: "Princess_Charlotte_of_Wales",
        customPhoto: "https://commons.wikimedia.org/wiki/Special:FilePath/Princess_Charlotte_of_Wales_in_2023.jpg",
        role: "Prince of Wales Line",
        years: "Born 2015",
        categories: ["generation"],
        label: "Third in Line",
        bio: "Princess Charlotte is the daughter of the Prince and Princess of Wales."
    }
];


// ==========================================
// 4. AUTOMATIC ROYAL PHOTO FINDER
// ==========================================

const imageCache = new Map();

async function getWikipediaPhoto(pageTitle) {
    const url =
        "https://en.wikipedia.org/api/rest_v1/page/summary/" +
        encodeURIComponent(pageTitle);

    const response = await fetch(url);
    if (!response.ok) throw new Error("Wikipedia unavailable");

    const data = await response.json();
    if (data.thumbnail && data.thumbnail.source) {
        return data.thumbnail.source;
    }

    throw new Error("No thumbnail");
}

async function getCommonsPhoto(personName) {
    const query = `filetype:bitmap "${personName}" portrait`;

    const url =
        "https://commons.wikimedia.org/w/api.php" +
        "?action=query" +
        "&generator=search" +
        "&gsrnamespace=6" +
        "&gsrlimit=8" +
        "&gsrsearch=" + encodeURIComponent(query) +
        "&prop=imageinfo" +
        "&iiprop=url" +
        "&iiurlwidth=700" +
        "&format=json" +
        "&origin=*";

    const response = await fetch(url);
    if (!response.ok) throw new Error("Commons unavailable");

    const data = await response.json();
    const pages = Object.values(data.query?.pages || {});

    const imagePage = pages.find(page => {
        const title = (page.title || "").toLowerCase();
        return (
            page.imageinfo &&
            page.imageinfo[0] &&
            !title.includes("coat of arms") &&
            !title.includes("flag") &&
            !title.includes("signature") &&
            !title.includes("logo")
        );
    });

    if (imagePage) {
        return imagePage.imageinfo[0].thumburl || imagePage.imageinfo[0].url;
    }

    throw new Error("No Commons photo");
}

async function findRoyalPhoto(person) {
    if (person.customPhoto) {
        return person.customPhoto;
    }

    if (imageCache.has(person.name)) {
        return imageCache.get(person.name);
    }

    let photo = null;

    try {
        photo = await getWikipediaPhoto(person.page);
    } catch {
        try {
            photo = await getCommonsPhoto(person.name);
        } catch {
            photo = null;
        }
    }

    if (photo) {
        imageCache.set(person.name, photo);
    }

    return photo;
}


// ==========================================
// 5. CARDS, SEARCH & FILTER
// ==========================================

const familyGrid = document.getElementById("familyGrid");
const monarchGrid = document.getElementById("monarchGrid");
const searchInput = document.getElementById("familySearch");

let currentFilter = "all";
let currentSearch = "";

function initials(name) {
    return name
        .replace(/,/g, "")
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map(w => w[0])
        .join("");
}

function createPersonCard(person) {
    const card = document.createElement("article");
    card.className = "person-card reveal";
    card.tabIndex = 0;

    const imageWrap = document.createElement("div");
    imageWrap.className = "person-image-wrap";

    const placeholder = document.createElement("div");
    placeholder.className = "image-placeholder";
    placeholder.textContent = initials(person.name);

    const image = document.createElement("img");
    image.className = "person-image loading";
    image.alt = person.name;
    image.loading = "lazy";

    image.addEventListener("load", () => {
        image.classList.remove("loading");
        image.classList.add("loaded");
        placeholder.classList.add("hide");
    });

    image.addEventListener("error", () => {
        image.classList.remove("loading");
        placeholder.classList.remove("hide");
    });

    imageWrap.append(image, placeholder);

    const info = document.createElement("div");
    info.className = "person-info";

    const label = document.createElement("p");
    label.className = "person-label";
    label.textContent = person.label;

    const name = document.createElement("h3");
    name.textContent = person.name;

    const years = document.createElement("p");
    years.className = "person-years";
    years.textContent = person.years;

    const listen = document.createElement("span");
    listen.className = "listen-link";
    listen.textContent = "♫ LISTEN & READ";

    info.append(label, name, years, listen);
    card.append(imageWrap, info);

    card.addEventListener("click", () => openProfile(person));
    card.addEventListener("keydown", e => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openProfile(person);
        }
    });

    findRoyalPhoto(person).then(photo => {
        if (photo) image.src = photo;
    });

    return card;
}

function displayFamily() {
    if (!familyGrid) return;
    familyGrid.innerHTML = "";

    const filtered = people.filter(person => {
        const matchesFilter =
            currentFilter === "all" ||
            person.categories.includes(currentFilter);

        const text = `${person.name} ${person.role} ${person.label}`.toLowerCase();
        const matchesSearch = !currentSearch || text.includes(currentSearch);

        return matchesFilter && matchesSearch;
    });

    filtered.forEach(person => {
        familyGrid.appendChild(createPersonCard(person));
    });

    observeReveal();
}

searchInput?.addEventListener("input", e => {
    currentSearch = e.target.value.toLowerCase().trim();
    displayFamily();
});

document.querySelectorAll("#filters .filter").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelectorAll("#filters .filter").forEach(btn => {
            btn.classList.remove("active");
        });
        button.classList.add("active");
        currentFilter = button.dataset.filter || "all";
        displayFamily();
    });
});

const fiveMonarchs = [
    "King George V",
    "King Edward VIII",
    "King George VI",
    "Queen Elizabeth II",
    "King Charles III"
];

if (monarchGrid) {
    fiveMonarchs.forEach(monarchName => {
        const person = people.find(p => p.name === monarchName);
        if (person) monarchGrid.appendChild(createPersonCard(person));
    });
}

displayFamily();


// ==========================================
// 6. PROFILE DIALOG & NARRATION
// ==========================================

const dialog = document.getElementById("profileDialog");
const dialogClose = document.getElementById("dialogClose");
const profileContent = document.getElementById("profileContent");

function pronounceName(name) {
    if (!narrationEnabled || !("speechSynthesis" in window)) return;

    speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(name);
    utterance.lang = "en-GB";
    utterance.rate = 0.9;

    const voices = speechSynthesis.getVoices();
    const british = voices.find(v => v.lang.toLowerCase().startsWith("en-gb"));
    if (british) utterance.voice = british;

    speechSynthesis.speak(utterance);
}

async function openProfile(person) {
    if (!dialog || !profileContent) return;

    profileContent.innerHTML = `
        <div style="display:grid;gap:20px;align-items:center;">
            <div>
                <p class="eyebrow">ROYAL PROFILE</p>
                <h2 style="font-family:'Cormorant Garamond',serif;font-size:34px;margin:6px 0;">${person.name}</h2>
                <p style="color:#98783d;font-weight:600;font-size:13px;margin-bottom:12px;">${person.role} · ${person.years}</p>
                <p style="color:#5e5a51;font-size:14px;">${person.bio}</p>
            </div>
        </div>
    `;

    if (typeof dialog.showModal === "function") {
        dialog.showModal();
    } else {
        dialog.setAttribute("open", "");
    }

    pronounceName(person.name);

    const photo = await findRoyalPhoto(person);
    if (photo) {
        profileContent.innerHTML = `
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:24px;align-items:center;">
                <img src="${photo}" alt="${person.name}" style="width:100%;max-height:360px;object-fit:cover;object-position:top;">
                <div>
                    <p class="eyebrow">ROYAL PROFILE</p>
                    <h2 style="font-family:'Cormorant Garamond',serif;font-size:34px;margin:6px 0;">${person.name}</h2>
                    <p style="color:#98783d;font-weight:600;font-size:13px;margin-bottom:12px;">${person.role} · ${person.years}</p>
                    <p style="color:#5e5a51;font-size:14px;">${person.bio}</p>
                </div>
            </div>
        `;
    }
}

function closeProfile() {
    if (!dialog) return;
    if (typeof dialog.close === "function" && dialog.open) {
        dialog.close();
    } else {
        dialog.removeAttribute("open");
    }
    if ("speechSynthesis" in window) {
        speechSynthesis.cancel();
    }
}

dialogClose?.addEventListener("click", closeProfile);
dialog?.addEventListener("click", e => {
    if (e.target === dialog) closeProfile();
});


// ==========================================
// 7. MOBILE MENU & REVEAL ANIMATION
// ==========================================

const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

menuToggle?.addEventListener("click", () => {
    navigation?.classList.toggle("active");
});

navigation?.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navigation.classList.remove("active");
    });
});

function revealVisibleElements() {
    const viewHeight = window.innerHeight || document.documentElement.clientHeight;
    document.querySelectorAll(".reveal:not(.visible)").forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < viewHeight * 0.95 && rect.bottom > 0) {
            el.classList.add("visible");
        }
    });
}

function observeReveal() {
    revealVisibleElements();

    const elements = document.querySelectorAll(".reveal:not(.visible)");
    if (!("IntersectionObserver" in window)) {
        elements.forEach(el => el.classList.add("visible"));
        return;
    }

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.01 });

    elements.forEach(el => observer.observe(el));
}

window.addEventListener("scroll", revealVisibleElements, { passive: true });
window.addEventListener("resize", revealVisibleElements, { passive: true });
document.addEventListener("DOMContentLoaded", observeReveal);
observeReveal();
