
/* =====================================================
SKILLNESTRA - COMPLETE SCRIPT.JS
===================================================== */

document.addEventListener("DOMContentLoaded", () => {

/* =================================================
   SKILLVERSE INTRO SPLASH & CIRCULAR PRELOADER
================================================= */
const splashOverlay = document.getElementById("skillverseSplash");
const progressCircle = document.getElementById("splashProgressCircle");
const percentText = document.getElementById("splashPercent");
const skipSplashBtn = document.getElementById("skipSplashBtn");

if (splashOverlay && progressCircle && percentText) {
    let progress = 0;
    const maxDash = 440;
    
    function dismissSplash() {
        if (!splashOverlay.classList.contains("hidden")) {
            splashOverlay.classList.add("hidden");
            setTimeout(() => {
                if (splashOverlay.parentNode) splashOverlay.parentNode.removeChild(splashOverlay);
            }, 850);
        }
    }

    const splashInterval = setInterval(() => {
        progress += 2;
        if (progress > 100) progress = 100;
        
        const offset = maxDash - (progress / 100) * maxDash;
        progressCircle.style.strokeDashoffset = offset;
        percentText.textContent = `${progress}%`;
        
        if (progress >= 100) {
            clearInterval(splashInterval);
            setTimeout(dismissSplash, 400);
        }
    }, 35);

    if (skipSplashBtn) {
        skipSplashBtn.addEventListener("click", () => {
            clearInterval(splashInterval);
            dismissSplash();
        });
    }
}

/* =================================================
   NAVBAR SCROLL EFFECT
================================================= */

const navbar = document.querySelector(".navbar");

function handleNavbar() {
    if (!navbar) return;

    if (window.scrollY > 40) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
}

window.addEventListener("scroll", handleNavbar);
handleNavbar();


/* =================================================
   DARK AND LIGHT MODE (DEFAULT: DARK MODE)
================================================= */

const themeButton = document.querySelector(".theme-btn, #themeButton");
const themeIcon = themeButton
    ? (themeButton.querySelector("i") || themeButton)
    : null;

const savedTheme = localStorage.getItem("skillNestraTheme");

// Default to Dark Mode for all new visitors
if (savedTheme === "light") {
    document.body.classList.remove("dark");
} else {
    document.body.classList.add("dark");
}

function updateThemeIcon() {
    if (!themeIcon) return;

    if (document.body.classList.contains("dark")) {
        themeIcon.textContent = "☀";
        if (themeButton) themeButton.setAttribute("aria-label", "Switch to light mode");
    } else {
        themeIcon.textContent = "☾";
        if (themeButton) themeButton.setAttribute("aria-label", "Switch to dark mode");
    }
}

updateThemeIcon();

if (themeButton) {
    themeButton.addEventListener("click", () => {

        document.body.classList.toggle("dark");

        const currentTheme =
            document.body.classList.contains("dark")
                ? "dark"
                : "light";

        localStorage.setItem(
            "skillNestraTheme",
            currentTheme
        );

        updateThemeIcon();

        showToast(
            currentTheme === "dark"
                ? "Dark mode enabled 🌙"
                : "Light mode enabled ☀️"
        );

    });
}


/* =================================================
   MOBILE NAVIGATION MENU
================================================= */

const menuButton =
    document.querySelector(".menu-btn");

const navigationLinks =
    document.querySelector(".nav-links");

if (menuButton && navigationLinks) {

    menuButton.addEventListener("click", () => {

        navigationLinks.classList.toggle("open");

        const isOpen =
            navigationLinks.classList.contains("open");

        menuButton.setAttribute(
            "aria-expanded",
            isOpen
        );

    });


    navigationLinks
        .querySelectorAll("a")
        .forEach((link) => {

            link.addEventListener("click", () => {

                navigationLinks
                    .classList
                    .remove("open");

                menuButton.setAttribute(
                    "aria-expanded",
                    "false"
                );

            });

        });

}

/* =================================================
   NAVBAR DROPDOWN TOGGLES
================================================= */

const navDropdowns = document.querySelectorAll(".nav-dropdown");

navDropdowns.forEach((dropdown) => {
    const trigger = dropdown.querySelector(".dropdown-trigger");
    if (!trigger) return;

    trigger.addEventListener("click", (e) => {
        e.stopPropagation();
        const isOpen = dropdown.classList.contains("active");

        // Close all other dropdowns
        navDropdowns.forEach((d) => {
            if (d !== dropdown) {
                d.classList.remove("active");
                const t = d.querySelector(".dropdown-trigger");
                if (t) t.setAttribute("aria-expanded", "false");
            }
        });

        // Toggle current dropdown
        dropdown.classList.toggle("active");
        trigger.setAttribute("aria-expanded", (!isOpen).toString());
    });
});

// Close dropdowns when clicking outside
document.addEventListener("click", () => {
    navDropdowns.forEach((d) => {
        d.classList.remove("active");
        const t = d.querySelector(".dropdown-trigger");
        if (t) t.setAttribute("aria-expanded", "false");
    });
});


/* =================================================
   SMOOTH SCROLL FOR INTERNAL LINKS
================================================= */

document
    .querySelectorAll('a[href^="#"]')
    .forEach((link) => {

        link.addEventListener("click", (event) => {

            const targetID =
                link.getAttribute("href");

            if (
                !targetID ||
                targetID === "#"
            ) {
                return;
            }

            try {
                const target = document.querySelector(targetID);

                if (target) {
                    event.preventDefault();

                    const navbarHeight =
                        navbar
                            ? navbar.offsetHeight
                            : 0;

                    const targetPosition =
                        target
                            .getBoundingClientRect()
                            .top
                        + window.pageYOffset
                        - navbarHeight;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: "smooth"
                    });
                }
            } catch (err) {
                // Ignore invalid selectors
            }

        });

    });


/* =================================================
   SEARCH SKILLS
================================================= */

const searchInput =
    document.querySelector(
        ".search-box input"
    );

const searchButton =
    document.querySelector(
        ".search-box button"
    );

const searchResult =
    document.querySelector(
        ".search-result"
    );

const availableSkills = [

    "Python",
    "Java",
    "JavaScript",
    "HTML",
    "CSS",
    "React",
    "Node.js",
    "C Programming",
    "C++",
    "Data Science",
    "Artificial Intelligence",
    "Machine Learning",
    "UI UX Design",
    "Graphic Design",
    "Video Editing",
    "Photography",
    "Digital Marketing",
    "Communication",
    "Public Speaking",
    "Finance",
    "Business",
    "Cloud Computing",
    "Cyber Security",
    "Robotics",
    "Music",
    "Writing",
    "Languages"

];


function searchSkills() {

    if (!searchInput) return;

    const userSearch =
        searchInput.value
            .trim()
            .toLowerCase();

    if (!userSearch) {

        showSearchMessage(
            "Please enter a skill to search 🔎"
        );

        return;
    }

    const matchedSkills =
        availableSkills.filter((skill) =>
            skill
                .toLowerCase()
                .includes(userSearch)
        );

    if (matchedSkills.length > 0) {

        showSearchMessage(
            `Found ${matchedSkills.length} skill match${
                matchedSkills.length > 1
                    ? "es"
                    : ""
            }: ${matchedSkills.join(", ")}`
        );

        showToast(
            `Skill found: ${matchedSkills[0]} ✨`
        );

    } else {

        showSearchMessage(
            `No exact skill was found for "${searchInput.value}". Try Python, Java, Design, AI or Communication.`
        );

    }

}


function showSearchMessage(message) {

    if (!searchResult) return;

    searchResult.textContent = message;

    searchResult.style.opacity = "0";

    setTimeout(() => {
        searchResult.style.opacity = "1";
    }, 100);

}


if (searchButton) {

    searchButton.addEventListener(
        "click",
        searchSkills
    );

}


if (searchInput) {

    searchInput.addEventListener(
        "keydown",
        (event) => {

            if (event.key === "Enter") {
                searchSkills();
            }

        }
    );

}


/* =================================================
   POPULAR SKILL BUTTONS
================================================= */

const popularSkillButtons =
    document.querySelectorAll(
        ".popular button"
    );

popularSkillButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const selectedSkill =
            button.textContent.trim();

        if (searchInput) {
            searchInput.value =
                selectedSkill;
        }

        searchSkills();

    });

});


/* =================================================
   SKILL CATEGORY BUTTONS
================================================= */

const categoryButtons =
    document.querySelectorAll(".cat");

categoryButtons.forEach((category) => {

    category.addEventListener("click", () => {

        categoryButtons.forEach((item) => {
            item.classList.remove("active");
        });

        category.classList.add("active");

        const categoryName =
            category.textContent.trim();

        showToast(
            `${categoryName} category selected 🎯`
        );

    });

});


/* =================================================
   FAQ ACCORDION
================================================= */

const faqItems =
    document.querySelectorAll(".faq-item");

faqItems.forEach((faq) => {

    const faqButton =
        faq.querySelector("button");

    if (!faqButton) return;

    faqButton.addEventListener("click", () => {

        const isAlreadyOpen =
            faq.classList.contains("active");

        faqItems.forEach((item) => {

            item.classList.remove("active");

            const button =
                item.querySelector("button");

            if (button) {
                button.setAttribute(
                    "aria-expanded",
                    "false"
                );
            }

        });

        if (!isAlreadyOpen) {

            faq.classList.add("active");

            faqButton.setAttribute(
                "aria-expanded",
                "true"
            );

        }

    });

});


/* =================================================
   SCROLL REVEAL ANIMATION
================================================= */

const revealElements =
    document.querySelectorAll(".reveal");

if (
    "IntersectionObserver"
    in window
) {

    const revealObserver =
        new IntersectionObserver(
            (entries) => {

                entries.forEach((entry) => {

                    if (
                        entry.isIntersecting
                    ) {

                        entry.target
                            .classList
                            .add("visible");

                        revealObserver
                            .unobserve(
                                entry.target
                            );

                    }

                });

            },
            {
                threshold: 0.12
            }
        );

    revealElements.forEach((element) => {
        revealObserver.observe(element);
    });

} else {

    revealElements.forEach((element) => {
        element.classList.add("visible");
    });

}


/* =================================================
   ANIMATED STATISTICS COUNTER
================================================= */

const statistics =
    document.querySelectorAll(
        ".stat strong"
    );

let statisticsStarted = false;


function animateNumber(
    element,
    targetNumber,
    suffix
) {

    const duration = 1600;

    const startTime =
        performance.now();

    function updateNumber(currentTime) {

        const progress =
            Math.min(
                (
                    currentTime
                    - startTime
                )
                / duration,
                1
            );

        const easedProgress =
            1
            - Math.pow(
                1 - progress,
                4
            );

        const currentNumber =
            Math.floor(
                targetNumber
                * easedProgress
            );

        element.textContent =
            currentNumber
            .toLocaleString()
            + suffix;

        if (progress < 1) {

            requestAnimationFrame(
                updateNumber
            );

        } else {

            element.textContent =
                targetNumber
                .toLocaleString()
                + suffix;

        }

    }

    requestAnimationFrame(
        updateNumber
    );

}


function startStatistics() {

    if (statisticsStarted) return;

    statisticsStarted = true;

    statistics.forEach((statistic) => {

        const originalText =
            statistic.textContent.trim();

        const numberValue =
            parseInt(
                originalText.replace(
                    /[^0-9]/g,
                    ""
                ),
                10
            );

        const suffix =
            originalText.replace(
                /[0-9,]/g,
                ""
            );

        if (
            !Number.isNaN(
                numberValue
            )
        ) {

            animateNumber(
                statistic,
                numberValue,
                suffix
            );

        }

    });

}


const statisticsSection =
    document.querySelector(".stats");

if (
    statisticsSection
    &&
    "IntersectionObserver"
    in window
) {

    const statisticsObserver =
        new IntersectionObserver(
            (entries) => {

                if (
                    entries[0]
                        .isIntersecting
                ) {

                    startStatistics();

                    statisticsObserver
                        .unobserve(
                            statisticsSection
                        );

                }

            },
            {
                threshold: 0.25
            }
        );

    statisticsObserver.observe(
        statisticsSection
    );

} else {

    startStatistics();

}


/* =================================================
   TESTIMONIAL SLIDER
================================================= */

const testimonial =
    document.querySelector(
        ".testimonial"
    );

const previousButton =
    document.querySelector(
        ".slider-arrow:first-child"
    );

const nextButton =
    document.querySelector(
        ".slider-arrow:last-child"
    );

const testimonialData = [

    {
        stars: "★★★★★",

        text:
            "SkillNestra helped me learn Python from another student while I taught them UI design. The coin system makes learning exciting and fair.",

        name:
            "Ananya R.",

        college:
            "Computer Science Student",

        avatar:
            "AR"
    },

    {
        stars: "★★★★★",

        text:
            "I found a Java mentor from my college within minutes. The skill exchange system is simple, useful and perfect for students.",

        name:
            "Rahul K.",

        college:
            "Engineering Student",

        avatar:
            "RK"
    },

    {
        stars: "★★★★★",

        text:
            "The premium features helped me record sessions, receive certificates and keep my complete chat history in one place.",

        name:
            "Priya S.",

        college:
            "Technology Student",

        avatar:
            "PS"
    }

];

let currentTestimonial = 0;


function updateTestimonial() {

    if (!testimonial) return;

    const data =
        testimonialData[
            currentTestimonial
        ];

    const stars =
        testimonial.querySelector(
            ".stars"
        );

    const quote =
        testimonial.querySelector(
            "blockquote"
        );

    const name =
        testimonial.querySelector(
            ".test-user b"
        );

    const college =
        testimonial.querySelector(
            ".test-user span"
        );

    const avatar =
        testimonial.querySelector(
            ".test-avatar"
        );

    testimonial.style.opacity = "0";

    testimonial.style.transform =
        "translateY(10px)";

    setTimeout(() => {

        if (stars) {
            stars.textContent =
                data.stars;
        }

        if (quote) {
            quote.textContent =
                `"${data.text}"`;
        }

        if (name) {
            name.textContent =
                data.name;
        }

        if (college) {
            college.textContent =
                data.college;
        }

        if (avatar) {
            avatar.textContent =
                data.avatar;
        }

        testimonial.style.opacity = "1";

        testimonial.style.transform =
            "translateY(0)";

    }, 180);

    updateDots();

}


function updateDots() {

    const dots =
        document.querySelectorAll(
            ".dots i"
        );

    dots.forEach(
        (dot, index) => {

            dot.classList.toggle(
                "active",
                index
                === currentTestimonial
            );

        }
    );

}


if (previousButton) {

    previousButton.addEventListener(
        "click",
        () => {

            currentTestimonial--;

            if (
                currentTestimonial
                < 0
            ) {

                currentTestimonial =
                    testimonialData.length
                    - 1;

            }

            updateTestimonial();

        }
    );

}


if (nextButton) {

    nextButton.addEventListener(
        "click",
        () => {

            currentTestimonial++;

            if (
                currentTestimonial
                >= testimonialData.length
            ) {

                currentTestimonial = 0;

            }

            updateTestimonial();

        }
    );

}


const testimonialDots =
    document.querySelectorAll(
        ".dots i"
    );

testimonialDots.forEach(
    (dot, index) => {

        dot.addEventListener(
            "click",
            () => {

                currentTestimonial =
                    index;

                updateTestimonial();

            }
        );

    }
);


if (testimonial) {

    testimonial.style.transition =
        "opacity 0.25s ease, transform 0.25s ease";

    setInterval(() => {

        currentTestimonial++;

        if (
            currentTestimonial
            >= testimonialData.length
        ) {

            currentTestimonial = 0;

        }

        updateTestimonial();

    }, 7000);

}


/* =================================================
   BUTTON ACTIONS & NAVIGATION
================================================= */

const allButtons =
    document.querySelectorAll(
        ".btn"
    );

allButtons.forEach((button) => {

    button.addEventListener(
        "click",
        (event) => {

            const buttonText =
                button.textContent
                    .trim()
                    .toLowerCase();

            const href =
                button.getAttribute(
                    "href"
                );

            // Allow navigation for links to external or other html pages
            if (href && !href.startsWith("#")) {
                return;
            }

            if (
                buttonText.includes(
                    "upgrade"
                )
                ||
                buttonText.includes(
                    "premium"
                )
                ||
                buttonText.includes(
                    "choose"
                )
            ) {

                event.preventDefault();

                showToast(
                    "Premium plan selected! 💎"
                );

            }

        }
    );

});


/* =================================================
   RESTRICT GET-STARTED NAVIGATION TO SPECIFIC BUTTONS
================================================= */
document.addEventListener("click", (event) => {
    const target = event.target.closest("a, button");
    if (!target) return;

    const href = target.getAttribute("href");
    const rawText = target.textContent.trim().toLowerCase();
    const cleanText = rawText.replace(/[^a-z0-9]/g, "");

    const allowedPhrases = [
        "getstarted",
        "login",
        "startyourskilljourney",
        "createprofile",
        "getyourfreecoins",
        "createyourfreeaccount"
    ];

    const isAllowed = allowedPhrases.some((phrase) => cleanText.includes(phrase));

    if (href && href.includes("get-started.html")) {
        if (!isAllowed) {
            event.preventDefault();
        }
    } else if (isAllowed && (!href || href === "#" || href.startsWith("#") || target.tagName.toLowerCase() === "button")) {
        event.preventDefault();
        window.location.href = "get-started.html";
    }
});


/* =================================================
   NEWSLETTER
================================================= */

const newsletterInput =
    document.querySelector(
        ".newsletter input"
    );

const newsletterButton =
    document.querySelector(
        ".newsletter button"
    );

if (
    newsletterInput
    &&
    newsletterButton
) {

    newsletterButton.addEventListener(
        "click",
        () => {

            const email =
                newsletterInput.value
                    .trim();

            const emailPattern =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (
                !emailPattern.test(
                    email
                )
            ) {

                showToast(
                    "Please enter a valid email address."
                );

                return;

            }

            newsletterInput.value = "";

            showToast(
                "You are subscribed to SkillNestra updates! 🎉"
            );

        }
    );

}


/* =================================================
   PLAY VIDEO BUTTON
================================================= */

window.openVideoModal = function(e) {
    if (e) e.preventDefault();
    const videoModal = document.getElementById("videoModal");
    const demoVideoPlayer = document.getElementById("demoVideoPlayer");

    if (videoModal) {
        videoModal.classList.add("active");
        videoModal.setAttribute("aria-hidden", "false");
        if (demoVideoPlayer) {
            demoVideoPlayer.currentTime = 0;
            demoVideoPlayer.play().catch(err => console.log("Autoplay blocked:", err));
        }
    }
};

const playButtons = document.querySelectorAll(".play-btn, a[href*='video.mp4']");
playButtons.forEach(btn => {
    btn.addEventListener("click", (e) => {
        window.openVideoModal(e);
    });
});

const closeVideoModalBtn = document.getElementById("closeVideoModal");
const videoModal = document.getElementById("videoModal");
const demoVideoPlayer = document.getElementById("demoVideoPlayer");

if (closeVideoModalBtn && videoModal) {
    closeVideoModalBtn.addEventListener("click", () => {
        videoModal.classList.remove("active");
        videoModal.setAttribute("aria-hidden", "true");
        if (demoVideoPlayer) {
            demoVideoPlayer.pause();
        }
    });

    videoModal.addEventListener("click", (e) => {
        if (e.target === videoModal) {
            videoModal.classList.remove("active");
            videoModal.setAttribute("aria-hidden", "true");
            if (demoVideoPlayer) {
                demoVideoPlayer.pause();
            }
        }
    });
}




/* =================================================
   TOAST NOTIFICATION
================================================= */

function showToast(message) {

    let toast =
        document.querySelector(
            ".toast"
        );

    if (!toast) {

        toast =
            document.createElement(
                "div"
            );

        toast.className =
            "toast";

        document.body
            .appendChild(
                toast
            );

    }

    toast.textContent =
        message;

    toast.classList.add(
        "show"
    );

    clearTimeout(
        toast.hideTimer
    );

    toast.hideTimer =
        setTimeout(() => {

            toast.classList.remove(
                "show"
            );

        }, 3000);

}


/* =================================================
   KEYBOARD SHORTCUT
================================================= */

document.addEventListener(
    "keydown",
    (event) => {

        const activeElement =
            document.activeElement;

        const isTyping =
            activeElement
            &&
            (
                activeElement.tagName
                === "INPUT"
                ||
                activeElement.tagName
                === "TEXTAREA"
            );

        if (
            event.key === "/"
            &&
            !isTyping
            &&
            searchInput
        ) {

            event.preventDefault();

            searchInput.focus();

            showToast(
                "Start searching for a skill 🔎"
            );

        }

    }
);


/* =================================================
   GET STARTED MULTI-STEP FLOW & RECRUITER PORTAL
================================================= */

const roleScreen = document.getElementById("roleScreen");
const studentScreen = document.getElementById("studentScreen");
const studentSuccessScreen = document.getElementById("studentSuccess");
const recruiterScreen = document.getElementById("recruiterScreen");
const profileScreen = document.getElementById("profileScreen");

const studentBtn = document.getElementById("studentButton");
const recruiterBtn = document.getElementById("recruiterButton");
const studentBackBtn = document.getElementById("studentBack");
const recruiterBackBtn = document.getElementById("recruiterBack");
const profileBackBtn = document.getElementById("profileBack");
const viewProfileBtn = document.getElementById("viewProfileButton");
const homeBtn = document.getElementById("homeButton");

const studentForm = document.getElementById("studentForm");
const findStudentsBtn = document.getElementById("findStudentsButton");
const studentCardGrid = document.getElementById("studentCardGrid");
const resultCountEl = document.getElementById("resultCount");

function showScreen(targetScreen) {
    const screens = document.querySelectorAll(".screen");
    screens.forEach((screen) => screen.classList.remove("active"));
    if (targetScreen) {
        targetScreen.classList.add("active");
        window.scrollTo({ top: 0, behavior: "smooth" });
    }
}

if (studentBtn) {
    studentBtn.addEventListener("click", () => {
        showScreen(studentScreen);
    });
}

if (recruiterBtn) {
    recruiterBtn.addEventListener("click", () => {
        showScreen(recruiterScreen);
        renderRecruiterResults();
    });
}

if (studentBackBtn) {
    studentBackBtn.addEventListener("click", () => {
        showScreen(roleScreen);
    });
}

if (recruiterBackBtn) {
    recruiterBackBtn.addEventListener("click", () => {
        showScreen(roleScreen);
    });
}

if (profileBackBtn) {
    profileBackBtn.addEventListener("click", () => {
        showScreen(studentSuccessScreen || roleScreen);
    });
}

if (viewProfileBtn) {
    viewProfileBtn.addEventListener("click", () => {
        showScreen(profileScreen);
    });
}

if (homeBtn) {
    homeBtn.addEventListener("click", () => {
        window.location.href = "index.html";
    });
}

if (studentForm) {
    studentForm.addEventListener("submit", (e) => {
        e.preventDefault();

        const nameVal = document.getElementById("studentName")?.value.trim() || "Student";
        const collegeVal = document.getElementById("collegeName")?.value.trim() || "College Student";
        const knownVal = document.getElementById("skillsKnown")?.value.trim() || "";
        const wantedVal = document.getElementById("skillsWanted")?.value.trim() || "";

        const nameParts = nameVal.split(" ").filter(Boolean);
        let initial = nameVal.charAt(0).toUpperCase() || "S";
        if (nameParts.length > 1) {
            initial = (nameParts[0].charAt(0) + nameParts[nameParts.length - 1].charAt(0)).toUpperCase();
        }

        const resultNameEl = document.getElementById("studentResultName");
        const profInitEl = document.getElementById("profileInitial");
        const profNameEl = document.getElementById("profileName");
        const profCollegeEl = document.getElementById("profileCollege");

        if (resultNameEl) resultNameEl.textContent = nameVal;
        if (profInitEl) profInitEl.textContent = initial;
        if (profNameEl) profNameEl.textContent = nameVal;
        if (profCollegeEl) profCollegeEl.textContent = collegeVal;

        const largeInitEl = document.getElementById("largeProfileInitial");
        const largeNameEl = document.getElementById("largeProfileName");
        const largeCollegeEl = document.getElementById("largeProfileCollege");

        if (largeInitEl) largeInitEl.textContent = initial;
        if (largeNameEl) largeNameEl.textContent = nameVal;
        if (largeCollegeEl) largeCollegeEl.textContent = collegeVal;

        const knownContainer = document.getElementById("profileKnownSkills");
        const wantedContainer = document.getElementById("profileWantedSkills");

        if (knownContainer) {
            knownContainer.innerHTML = "";
            const knownArr = knownVal.split(",").map(s => s.trim()).filter(Boolean);
            (knownArr.length ? knownArr : ["Python", "UI/UX Design"]).forEach(skill => {
                const tag = document.createElement("span");
                tag.className = "tag";
                tag.textContent = skill;
                knownContainer.appendChild(tag);
            });
        }

        if (wantedContainer) {
            wantedContainer.innerHTML = "";
            const wantedArr = wantedVal.split(",").map(s => s.trim()).filter(Boolean);
            (wantedArr.length ? wantedArr : ["Java", "React"]).forEach(skill => {
                const tag = document.createElement("span");
                tag.className = "tag";
                tag.textContent = skill;
                wantedContainer.appendChild(tag);
            });
        }

        localStorage.setItem("skillNestraProfile", JSON.stringify({
            name: nameVal,
            college: collegeVal,
            known: knownVal,
            wanted: wantedVal
        }));

        showToast("Profile Created Successfully! 10,000 SkillCoins added 🪙");
        showScreen(studentSuccessScreen);
    });
}

const recruiterSkillOptions = document.querySelectorAll(".skill-option");
recruiterSkillOptions.forEach(option => {
    option.addEventListener("click", () => {
        option.classList.toggle("active");
        renderRecruiterResults();
    });
});

if (findStudentsBtn) {
    findStudentsBtn.addEventListener("click", () => {
        renderRecruiterResults();
        const resultsSec = document.getElementById("studentResults");
        if (resultsSec) {
            resultsSec.scrollIntoView({ behavior: "smooth" });
        }
    });
}

const sampleRecruiterStudents = [
    { name: "Rahul Verma", college: "IIT Delhi", skills: ["Python", "AI & ML", "Data Science"], avatar: "RV" },
    { name: "Ananya Sharma", college: "BITS Pilani", skills: ["UI/UX Design", "Graphic Design"], avatar: "AS" },
    { name: "Siddharth Nair", college: "NIT Trichy", skills: ["Java", "JavaScript", "Web Development"], avatar: "SN" },
    { name: "Kavya Patel", college: "VIT Vellore", skills: ["Python", "JavaScript", "Communication"], avatar: "KP" },
    { name: "Rohan Gupta", college: "DTU Delhi", skills: ["Web Development", "Digital Marketing"], avatar: "RG" },
    { name: "Priya Sundaram", college: "SRM University", skills: ["Java", "Data Science", "Python"], avatar: "PS" }
];

function renderRecruiterResults() {
    if (!studentCardGrid) return;

    const activeSkills = Array.from(document.querySelectorAll(".skill-option.active"))
        .map(opt => opt.getAttribute("data-skill") || opt.textContent.trim());

    let filtered = sampleRecruiterStudents;
    if (activeSkills.length > 0) {
        filtered = sampleRecruiterStudents.filter(student =>
            student.skills.some(skill => activeSkills.includes(skill))
        );
    }

    if (resultCountEl) {
        resultCountEl.textContent = `${filtered.length} candidate${filtered.length === 1 ? "" : "s"} matched`;
    }

    studentCardGrid.innerHTML = "";
    if (filtered.length === 0) {
        studentCardGrid.innerHTML = `<div class="no-results" style="grid-column: 1/-1; text-align: center; padding: 2rem; color: var(--text-light, #666);">No students found matching selected skills. Try selecting different skills!</div>`;
        return;
    }

    filtered.forEach(student => {
        const card = document.createElement("article");
        card.className = "student-card";
        card.innerHTML = `
            <div class="card-top" style="display: flex; align-items: center; gap: 12px; margin-bottom: 12px;">
                <div class="student-avatar" style="width: 44px; height: 44px; border-radius: 50%; background: var(--primary, #685bea); color: white; display: grid; place-items: center; font-weight: 700;">${student.avatar}</div>
                <div>
                    <h3 style="font-size: 15px; margin: 0;">${student.name}</h3>
                    <p style="font-size: 12px; color: var(--text-light, #666); margin: 0;">${student.college}</p>
                </div>
            </div>
            <div class="card-skills" style="display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 16px;">
                ${student.skills.map(s => `<span class="skill-tag" style="background: var(--section-bg, #f0f0fb); padding: 4px 10px; border-radius: 12px; font-size: 11px; color: var(--primary, #685bea);">${s}</span>`).join("")}
            </div>
            <button type="button" class="connect-btn" style="width: 100%; padding: 8px; border-radius: 8px; border: 1px solid var(--primary, #685bea); background: transparent; color: var(--primary, #685bea); font-weight: 600; cursor: pointer;" onclick="showToast('Connection request sent to ${student.name}! 🤝')">Connect Student →</button>
        `;
        studentCardGrid.appendChild(card);
    });
}

function loadSavedGetStartedProfile() {
    const saved = localStorage.getItem("skillNestraProfile");
    if (!saved) return;
    try {
        const profile = JSON.parse(saved);
        const studentName = document.getElementById("studentName");
        const collegeName = document.getElementById("collegeName");
        const skillsKnown = document.getElementById("skillsKnown");
        const skillsWanted = document.getElementById("skillsWanted");

        if (studentName && profile.name) studentName.value = profile.name;
        if (collegeName && profile.college) collegeName.value = profile.college;
        if (skillsKnown && profile.known) skillsKnown.value = profile.known;
        if (skillsWanted && profile.wanted) skillsWanted.value = profile.wanted;
    }
    catch (error) {
        console.warn("Failed to load saved SkillNestra profile:", error);
    }
}

window.addEventListener("load", () => {
    loadSavedGetStartedProfile();
    renderRecruiterResults();
});

/* =====================================================
   AI CHATBOT WIDGET LOGIC
===================================================== */

const chatbotToggle = document.getElementById("chatbotToggle");
const chatbotWindow = document.getElementById("chatbotWindow");
const closeChatBtn = document.getElementById("closeChatBtn");
const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");
const chatMessages = document.getElementById("chatMessages");
const typingIndicator = document.getElementById("typingIndicator");
const promptChips = document.querySelectorAll(".prompt-chip");

if (chatbotToggle && chatbotWindow) {

    // Toggle Chat Window
    chatbotToggle.addEventListener("click", (e) => {
        e.stopPropagation();
        chatbotWindow.classList.toggle("open");
        const isOpen = chatbotWindow.classList.contains("open");
        chatbotWindow.setAttribute("aria-hidden", (!isOpen).toString());
        if (isOpen && chatInput) {
            setTimeout(() => chatInput.focus(), 300);
        }
    });

    // Close Chat Window
    if (closeChatBtn) {
        closeChatBtn.addEventListener("click", () => {
            chatbotWindow.classList.remove("open");
            chatbotWindow.setAttribute("aria-hidden", "true");
        });
    }

    // Quick Prompt Chips
    promptChips.forEach(chip => {
        chip.addEventListener("click", () => {
            const promptText = chip.getAttribute("data-prompt") || chip.textContent;
            if (chatInput) {
                chatInput.value = promptText;
                handleUserSendMessage(promptText);
            }
        });
    });

    // Submit Chat Form
    if (chatForm) {
        chatForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const text = chatInput ? chatInput.value.trim() : "";
            if (text) {
                handleUserSendMessage(text);
                if (chatInput) chatInput.value = "";
            }
        });
    }

    function appendMessage(sender, text) {
        if (!chatMessages) return;
        const msgDiv = document.createElement("div");
        msgDiv.className = `message ${sender}-message`;
        
        const now = new Date();
        const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

        if (sender === "bot") {
            msgDiv.innerHTML = `
                <div class="msg-avatar">🤖</div>
                <div class="msg-content">
                    <p>${text}</p>
                    <span class="msg-time">${timeStr}</span>
                </div>
            `;
        } else {
            msgDiv.innerHTML = `
                <div class="msg-avatar">👤</div>
                <div class="msg-content">
                    <p>${escapeHTML(text)}</p>
                    <span class="msg-time">${timeStr}</span>
                </div>
            `;
        }

        chatMessages.appendChild(msgDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    function escapeHTML(str) {
        return str.replace(/[&<>'"]/g, 
            tag => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[tag] || tag)
        );
    }

    function handleUserSendMessage(userText) {
        // Append user message
        appendMessage("user", userText);

        // Show typing indicator
        if (typingIndicator) {
            typingIndicator.style.display = "flex";
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }

        // Simulate AI Thinking
        setTimeout(() => {
            if (typingIndicator) typingIndicator.style.display = "none";
            const botReply = generateAIResponse(userText);
            appendMessage("bot", botReply);
        }, 900);
    }

    function generateAIResponse(input) {
        const query = input.toLowerCase();

        if (query.includes("coin") || query.includes("balance") || query.includes("token")) {
            return "<strong>SkillCoins 🪙</strong> are SkillNestra's currency! You earn <strong>100 SkillCoins/hour</strong> whenever you teach a skill to another student. You can use your coins to take 1-on-1 sessions from any student mentor!";
        }
        
        if (query.includes("mentor") || query.includes("teacher") || query.includes("find") || query.includes("search")) {
            return "You can find student mentors by using the top search bar or clicking on <strong>Explore Skills</strong>! 🎓 Filter by categories like <em>Python, UI/UX Design, Web Dev, or Languages</em> to book a 1-on-1 learning session.";
        }

        if (query.includes("premium") || query.includes("plan") || query.includes("price") || query.includes("cost") || query.includes("subscribe")) {
            return "SkillNestra <strong>Premium 👑</strong> unlocks Unlimited 1-on-1 sessions, 0 SkillCoin transaction fees, and Verified Mentor Badges! We highly recommend our <strong>3-Month Plan</strong> for the best value!";
        }

        if (query.includes("skill") || query.includes("category") || query.includes("learn") || query.includes("teach")) {
            return "You can learn & teach <strong>Coding</strong> (Python, Java, Web Dev), <strong>Design</strong> (UI/UX, Figma, Graphic), <strong>Music & Arts</strong>, <strong>Languages</strong>, and <strong>AI & Data Science</strong>! 📚";
        }

        if (query.includes("login") || query.includes("account") || query.includes("signup") || query.includes("register") || query.includes("start")) {
            return "Ready to join? Click the <strong>Get Started</strong> button at the top right of the navigation bar to create your free student account! 🚀";
        }

        if (query.includes("hi") || query.includes("hello") || query.includes("hey") || query.includes("who are you")) {
            return "Hello! 😊 I'm <strong>SkillNestra AI</strong>. I can guide you through student skill exchanges, earning SkillCoins, or upgrading to Premium. What would you like to know?";
        }

        if (query.includes("recruiter") || query.includes("hiring") || query.includes("job") || query.includes("internship")) {
            return "Recruiters can use SkillNestra to discover top student talent! 💼 Click on 'Get Started' and select 'Continue as Recruiter' to search for skilled candidates.";
        }

        return "That's a great question! 💡 SkillNestra is India's premier student-to-student skill exchange platform. You can exchange knowledge instead of money, earn SkillCoins, and level up your portfolio. Would you like to check out our <strong>Popular Skills</strong> or <strong>Premium Plans</strong>?";
    }
}

/* =====================================================
   200+ SKILLS CATALOGUE DATA & DEDICATED EXPLORER PAGE
===================================================== */

const ALL_200_SKILLS = [
  // Programming & Software Dev (35)
  { name: "Python", category: "programming", icon: "🐍", mentors: 1420 },
  { name: "Java", category: "programming", icon: "☕", mentors: 980 },
  { name: "JavaScript", category: "programming", icon: "⚡", mentors: 1850 },
  { name: "C++", category: "programming", icon: "⚙️", mentors: 760 },
  { name: "C#", category: "programming", icon: "🎯", mentors: 430 },
  { name: "Rust", category: "programming", icon: "🦀", mentors: 310 },
  { name: "Go (Golang)", category: "programming", icon: "🐹", mentors: 390 },
  { name: "Swift", category: "programming", icon: "🐦", mentors: 280 },
  { name: "Kotlin", category: "programming", icon: "🤖", mentors: 510 },
  { name: "TypeScript", category: "programming", icon: "🔷", mentors: 1210 },
  { name: "PHP", category: "programming", icon: "🐘", mentors: 340 },
  { name: "Ruby", category: "programming", icon: "💎", mentors: 220 },
  { name: "SQL", category: "programming", icon: "🗄️", mentors: 1150 },
  { name: "PostgreSQL", category: "programming", icon: "🐘", mentors: 640 },
  { name: "MongoDB", category: "programming", icon: "🍃", mentors: 720 },
  { name: "GraphQL", category: "programming", icon: "🕸️", mentors: 410 },
  { name: "Docker", category: "programming", icon: "🐳", mentors: 580 },
  { name: "Kubernetes", category: "programming", icon: "☸️", mentors: 320 },
  { name: "Linux System Admin", category: "programming", icon: "🐧", mentors: 490 },
  { name: "Git & GitHub", category: "programming", icon: "🐙", mentors: 1650 },
  { name: "Data Structures & Algorithms", category: "programming", icon: "🧩", mentors: 2100 },
  { name: "Competitive Programming", category: "programming", icon: "🏆", mentors: 890 },
  { name: "Software Testing & QA", category: "programming", icon: "🧪", mentors: 370 },
  { name: "Microservices Architecture", category: "programming", icon: "🏗️", mentors: 290 },
  { name: "System Design", category: "programming", icon: "🏛️", mentors: 940 },
  { name: "Shell Scripting & Bash", category: "programming", icon: "💻", mentors: 410 },
  { name: "Redis Caching", category: "programming", icon: "🔴", mentors: 260 },
  { name: "RESTful API Design", category: "programming", icon: "🔗", mentors: 1080 },
  { name: "WebSockets", category: "programming", icon: "📡", mentors: 330 },
  { name: "Embedded Systems", category: "programming", icon: "🔌", mentors: 210 },
  { name: "Assembly Language", category: "programming", icon: "💾", mentors: 150 },
  { name: "Scala", category: "programming", icon: "🔴", mentors: 180 },
  { name: "R Programming", category: "programming", icon: "📈", mentors: 460 },
  { name: "Perl", category: "programming", icon: "🐪", mentors: 110 },
  { name: "Haskell", category: "programming", icon: "λ", mentors: 140 },

  // Web & Mobile Development (28)
  { name: "React.js", category: "web-mobile", icon: "⚛️", mentors: 1950 },
  { name: "Next.js", category: "web-mobile", icon: "▲", mentors: 1120 },
  { name: "Vue.js", category: "web-mobile", icon: "💚", mentors: 670 },
  { name: "Angular", category: "web-mobile", icon: "🅰️", mentors: 540 },
  { name: "Node.js", category: "web-mobile", icon: "🟢", mentors: 1480 },
  { name: "Express.js", category: "web-mobile", icon: "🚂", mentors: 930 },
  { name: "Django", category: "web-mobile", icon: "🎸", mentors: 810 },
  { name: "Flask", category: "web-mobile", icon: "🧪", mentors: 490 },
  { name: "HTML5 & CSS3", category: "web-mobile", icon: "🌐", mentors: 2300 },
  { name: "Tailwind CSS", category: "web-mobile", icon: "🎨", mentors: 1620 },
  { name: "Bootstrap", category: "web-mobile", icon: "🅱️", mentors: 780 },
  { name: "React Native", category: "web-mobile", icon: "📱", mentors: 870 },
  { name: "Flutter", category: "web-mobile", icon: "🦋", mentors: 1040 },
  { name: "iOS App Development", category: "web-mobile", icon: "🍎", mentors: 520 },
  { name: "Android App Development", category: "web-mobile", icon: "🤖", mentors: 910 },
  { name: "Progressive Web Apps", category: "web-mobile", icon: "📲", mentors: 310 },
  { name: "Web3 & Smart Contracts", category: "web-mobile", icon: "⛓️", mentors: 450 },
  { name: "Solidity Blockchain", category: "web-mobile", icon: "💎", mentors: 380 },
  { name: "WebAssembly", category: "web-mobile", icon: "⚙️", mentors: 190 },
  { name: "WordPress Development", category: "web-mobile", icon: "📝", mentors: 640 },
  { name: "Shopify E-commerce Dev", category: "web-mobile", icon: "🛍️", mentors: 370 },
  { name: "Web Performance & SEO", category: "web-mobile", icon: "🚀", mentors: 590 },
  { name: "Firebase Backend", category: "web-mobile", icon: "🔥", mentors: 840 },
  { name: "Supabase", category: "web-mobile", icon: "⚡", mentors: 420 },
  { name: "UI Component Libraries", category: "web-mobile", icon: "🧩", mentors: 510 },
  { name: "Sass & SCSS", category: "web-mobile", icon: "💅", mentors: 620 },
  { name: "Three.js & 3D Web", category: "web-mobile", icon: "🧊", mentors: 340 },
  { name: "Astro.js Framework", category: "web-mobile", icon: "🚀", mentors: 280 },

  // AI, Data Science & ML (26)
  { name: "Machine Learning", category: "ai-data", icon: "🧠", mentors: 1750 },
  { name: "Deep Learning", category: "ai-data", icon: "🔮", mentors: 1120 },
  { name: "Artificial Intelligence", category: "ai-data", icon: "🤖", mentors: 1890 },
  { name: "PyTorch", category: "ai-data", icon: "🔥", mentors: 940 },
  { name: "TensorFlow", category: "ai-data", icon: "🟧", mentors: 830 },
  { name: "Natural Language Processing (NLP)", category: "ai-data", icon: "💬", mentors: 710 },
  { name: "Computer Vision", category: "ai-data", icon: "👁️", mentors: 620 },
  { name: "OpenCV", category: "ai-data", icon: "📷", mentors: 480 },
  { name: "Data Analysis", category: "ai-data", icon: "📊", mentors: 1540 },
  { name: "Pandas & NumPy", category: "ai-data", icon: "🐼", mentors: 1320 },
  { name: "Scikit-Learn", category: "ai-data", icon: "⚙️", mentors: 790 },
  { name: "Power BI Analytics", category: "ai-data", icon: "📈", mentors: 860 },
  { name: "Tableau Data Visualization", category: "ai-data", icon: "📉", mentors: 730 },
  { name: "Big Data & Hadoop", category: "ai-data", icon: "🐘", mentors: 390 },
  { name: "Apache Spark", category: "ai-data", icon: "⚡", mentors: 410 },
  { name: "Prompt Engineering", category: "ai-data", icon: "✍️", mentors: 1680 },
  { name: "LLM Fine-Tuning", category: "ai-data", icon: "🎛️", mentors: 530 },
  { name: "Neural Networks", category: "ai-data", icon: "🕸️", mentors: 870 },
  { name: "MLOps & Model Deployment", category: "ai-data", icon: "🛠️", mentors: 340 },
  { name: "Data Mining", category: "ai-data", icon: "⛏️", mentors: 420 },
  { name: "Predictive Analytics", category: "ai-data", icon: "🎯", mentors: 510 },
  { name: "AI Ethics & Safety", category: "ai-data", icon: "🛡️", mentors: 290 },
  { name: "Reinforcement Learning", category: "ai-data", icon: "🎮", mentors: 310 },
  { name: "Generative AI & Midjourney", category: "ai-data", icon: "🎨", mentors: 1420 },
  { name: "LangChain & Vector DBs", category: "ai-data", icon: "🦜", mentors: 490 },
  { name: "Statistics for Data Science", category: "ai-data", icon: "📐", mentors: 980 },

  // UI/UX & Design (25)
  { name: "Figma UI Design", category: "design", icon: "🎨", mentors: 2100 },
  { name: "UI/UX Research & Strategy", category: "design", icon: "📐", mentors: 1430 },
  { name: "Wireframing & Prototyping", category: "design", icon: "✏️", mentors: 1150 },
  { name: "Adobe Photoshop", category: "design", icon: "📸", mentors: 1680 },
  { name: "Adobe Illustrator", category: "design", icon: "✒️", mentors: 1290 },
  { name: "Adobe Premiere Pro", category: "design", icon: "🎬", mentors: 1410 },
  { name: "After Effects Motion Design", category: "design", icon: "✨", mentors: 960 },
  { name: "3D Modeling & Animation", category: "design", icon: "🧊", mentors: 740 },
  { name: "Blender 3D", category: "design", icon: "🍊", mentors: 1080 },
  { name: "Canva Graphic Design", category: "design", icon: "🖼️", mentors: 1850 },
  { name: "Brand Identity & Logo Design", category: "design", icon: "🏷️", mentors: 920 },
  { name: "Motion Graphics", category: "design", icon: "💫", mentors: 670 },
  { name: "Video Editing & Vlog Cuts", category: "design", icon: "✂️", mentors: 1720 },
  { name: "UI Micro-Animations", category: "design", icon: "🌀", mentors: 480 },
  { name: "User Research & Testing", category: "design", icon: "🔍", mentors: 530 },
  { name: "Design Systems & Tokens", category: "design", icon: "📦", mentors: 610 },
  { name: "Typography & Layouts", category: "design", icon: "🔤", mentors: 440 },
  { name: "Product Design Strategy", category: "design", icon: "💡", mentors: 820 },
  { name: "Game Design & Mechanics", category: "design", icon: "🕹️", mentors: 590 },
  { name: "Unreal Engine 5", category: "design", icon: "🎮", mentors: 490 },
  { name: "Unity 3D Game Dev", category: "design", icon: "🧱", mentors: 760 },
  { name: "Architectural Interior Rendering", category: "design", icon: "🏛️", mentors: 310 },
  { name: "Character Design & Concept Art", category: "design", icon: "🦸", mentors: 640 },
  { name: "Thumbnail & Poster Design", category: "design", icon: "🖼️", mentors: 1250 },
  { name: "Color Theory & Art Direction", category: "design", icon: "🌈", mentors: 510 },

  // Languages & Communication (22)
  { name: "English Fluency & Speaking", category: "languages", icon: "🗣️", mentors: 2450 },
  { name: "Business Communication", category: "languages", icon: "💼", mentors: 1320 },
  { name: "Public Speaking & Oratory", category: "languages", icon: "🎤", mentors: 1180 },
  { name: "Spanish Language", category: "languages", icon: "🇪🇸", mentors: 890 },
  { name: "French Language", category: "languages", icon: "🇫🇷", mentors: 740 },
  { name: "German Language", category: "languages", icon: "🇩🇪", mentors: 620 },
  { name: "Japanese (JLPT N5-N2)", category: "languages", icon: "🇯🇵", mentors: 810 },
  { name: "Mandarin Chinese", category: "languages", icon: "🇨🇳", mentors: 430 },
  { name: "Korean Language (TOPIK)", category: "languages", icon: "🇰🇷", mentors: 950 },
  { name: "Hindi Literature & Grammar", category: "languages", icon: "🇮🇳", mentors: 870 },
  { name: "Sanskrit Basics", category: "languages", icon: "📜", mentors: 290 },
  { name: "Creative Writing & Storytelling", category: "languages", icon: "✍️", mentors: 940 },
  { name: "Technical Documentation", category: "languages", icon: "📄", mentors: 510 },
  { name: "Academic Paper Writing", category: "languages", icon: "🎓", mentors: 760 },
  { name: "Debate & Model UN (MUN)", category: "languages", icon: "🏛️", mentors: 680 },
  { name: "Accent Training & Phonetics", category: "languages", icon: "🎙️", mentors: 420 },
  { name: "Arabic Language", category: "languages", icon: "🇦🇪", mentors: 350 },
  { name: "Russian Language", category: "languages", icon: "🇷🇺", mentors: 270 },
  { name: "Translation Skills", category: "languages", icon: "🌐", mentors: 490 },
  { name: "Proofreading & Editing", category: "languages", icon: "📝", mentors: 610 },
  { name: "IELTS & TOEFL Prep", category: "languages", icon: "📖", mentors: 1560 },
  { name: "Sign Language (ISL)", category: "languages", icon: "🤟", mentors: 310 },

  // Business, Finance & Entrepreneurship (24)
  { name: "Financial Modeling & Valuation", category: "business", icon: "📊", mentors: 920 },
  { name: "Stock Market & Equity Trading", category: "business", icon: "📈", mentors: 1450 },
  { name: "Crypto & Web3 Investments", category: "business", icon: "🪙", mentors: 830 },
  { name: "Advanced MS Excel & Macros", category: "business", icon: "📗", mentors: 1920 },
  { name: "Startup Strategy & Pitch Decks", category: "business", icon: "🚀", mentors: 1100 },
  { name: "Venture Capital & Fundraising", category: "business", icon: "💰", mentors: 480 },
  { name: "Accounting & Bookkeeping", category: "business", icon: "🧾", mentors: 740 },
  { name: "Digital Marketing & Ads", category: "business", icon: "📢", mentors: 1650 },
  { name: "Search Engine Optimization (SEO)", category: "business", icon: "🔍", mentors: 1180 },
  { name: "Content Marketing & Strategy", category: "business", icon: "📝", mentors: 940 },
  { name: "Social Media Brand Growth", category: "business", icon: "📲", mentors: 1890 },
  { name: "Copywriting & Ad Copy", category: "business", icon: "✍️", mentors: 1250 },
  { name: "B2B Sales & Cold Emailing", category: "business", icon: "🤝", mentors: 670 },
  { name: "Product Management (PM)", category: "business", icon: "🎯", mentors: 1350 },
  { name: "Agile & Scrum Methodology", category: "business", icon: "🔄", mentors: 890 },
  { name: "E-commerce Strategy & Dropshipping", category: "business", icon: "🛒", mentors: 1040 },
  { name: "Risk Management", category: "business", icon: "🛡️", mentors: 360 },
  { name: "Supply Chain & Logistics", category: "business", icon: "📦", mentors: 410 },
  { name: "Negotiation & Deal Making", category: "business", icon: "💼", mentors: 780 },
  { name: "Personal Finance & Tax Basics", category: "business", icon: "💵", mentors: 1620 },
  { name: "Brand Management", category: "business", icon: "🌟", mentors: 630 },
  { name: "Human Resource Management", category: "business", icon: "👥", mentors: 520 },
  { name: "Corporate Strategy", category: "business", icon: "🏢", mentors: 470 },
  { name: "Case Study Solving", category: "business", icon: "🧩", mentors: 810 },

  // Music, Performing Arts & Hobbies (24)
  { name: "Acoustic Guitar", category: "music", icon: "🎸", mentors: 1380 },
  { name: "Electric Guitar Riffs", category: "music", icon: "⚡", mentors: 840 },
  { name: "Piano & Keyboards", category: "music", icon: "🎹", mentors: 1150 },
  { name: "Vocal Training & Sight Singing", category: "music", icon: "🎤", mentors: 1290 },
  { name: "Indian Classical Vocals", category: "music", icon: "🎶", mentors: 760 },
  { name: "Drums & Percussion", category: "music", icon: "🥁", mentors: 620 },
  { name: "Violin Masterclass", category: "music", icon: "🎻", mentors: 410 },
  { name: "Music Production & Beats", category: "music", icon: "🎧", mentors: 1490 },
  { name: "FL Studio Masterclass", category: "music", icon: "🎛️", mentors: 980 },
  { name: "Ableton Live DAW", category: "music", icon: "🎚️", mentors: 730 },
  { name: "Songwriting & Composition", category: "music", icon: "🎼", mentors: 640 },
  { name: "Western Dance & Hip-Hop", category: "music", icon: "💃", mentors: 1120 },
  { name: "Bharatanatyam & Kathak", category: "music", icon: "🕺", mentors: 580 },
  { name: "Photography & Composition", category: "music", icon: "📷", mentors: 1430 },
  { name: "DSLR Camera Masterclass", category: "music", icon: "📸", mentors: 890 },
  { name: "Digital Painting & Sketching", category: "music", icon: "🎨", mentors: 1050 },
  { name: "Calligraphy & Lettering", category: "music", icon: "✒️", mentors: 670 },
  { name: "Chess Openings & Endgames", category: "music", icon: "♟️", mentors: 1680 },
  { name: "Speedcubing 3x3", category: "music", icon: "🧊", mentors: 740 },
  { name: "Baking & Pastry Making", category: "music", icon: "🧁", mentors: 830 },
  { name: "Yoga & Mindfulness Meditation", category: "music", icon: "🧘", mentors: 1350 },
  { name: "Theatre Acting & Monologues", category: "music", icon: "🎭", mentors: 510 },
  { name: "Ukulele Basics", category: "music", icon: "🪕", mentors: 690 },
  { name: "Pottery & Clay Art", category: "music", icon: "🏺", mentors: 320 },

  // Academics & Core Science (26)
  { name: "Calculus & Differential Equations", category: "academics", icon: "∫", mentors: 1850 },
  { name: "Linear Algebra & Matrices", category: "academics", icon: "🔢", mentors: 1420 },
  { name: "Organic Chemistry", category: "academics", icon: "🧪", mentors: 1290 },
  { name: "Quantum Physics", category: "academics", icon: "⚛️", mentors: 710 },
  { name: "Molecular Biology & Genetics", category: "academics", icon: "🧬", mentors: 830 },
  { name: "Microeconomics", category: "academics", icon: "📉", mentors: 940 },
  { name: "Macroeconomics", category: "academics", icon: "📈", mentors: 880 },
  { name: "Statistics & Probability", category: "academics", icon: "🎲", mentors: 1650 },
  { name: "Mechanical Engineering Fundamentals", category: "academics", icon: "⚙️", mentors: 790 },
  { name: "Electrical Circuit Analysis", category: "academics", icon: "⚡", mentors: 840 },
  { name: "Robotics & Arduino", category: "academics", icon: "🤖", mentors: 1120 },
  { name: "Civil Engineering Structures", category: "academics", icon: "🏗️", mentors: 450 },
  { name: "Environmental Science", category: "academics", icon: "🌿", mentors: 530 },
  { name: "Psychology Basics", category: "academics", icon: "🧠", mentors: 1410 },
  { name: "Cognitive Neuroscience", category: "academics", icon: "🔬", mentors: 490 },
  { name: "World History", category: "academics", icon: "🌍", mentors: 620 },
  { name: "Political Science & Civics", category: "academics", icon: "🏛️", mentors: 730 },
  { name: "Philosophy & Logic", category: "academics", icon: "🤔", mentors: 580 },
  { name: "Astronomy & Astrophysics", category: "academics", icon: "🔭", mentors: 890 },
  { name: "Biomechanics", category: "academics", icon: "🦴", mentors: 310 },
  { name: "Thermodynamics", category: "academics", icon: "🔥", mentors: 670 },
  { name: "Fluid Mechanics", category: "academics", icon: "🌊", mentors: 540 },
  { name: "Discrete Mathematics", category: "academics", icon: "🧮", mentors: 1150 },
  { name: "Number Theory", category: "academics", icon: "♾️", mentors: 420 },
  { name: "Biochemistry", category: "academics", icon: "🧫", mentors: 610 },
  { name: "Nanotechnology", category: "academics", icon: "🔬", mentors: 340 }
];

// DOM Elements for 200+ Skills Explorer
const skillsGridContainer = document.getElementById("skillsGridContainer");
const searchBtn = document.getElementById("searchBtn");
const skillSearchInput = document.getElementById("skillSearch");
const openFullExplorerBtn = document.getElementById("openFullExplorerBtn");

const skillExplorerModal = document.getElementById("skillExplorerModal");
const closeExplorerBtn = document.getElementById("closeExplorerBtn");
const modalSkillsGrid = document.getElementById("modalSkillsGrid");
const modalSkillSearch = document.getElementById("modalSkillSearch");
const modalSearchCount = document.getElementById("modalSearchCount");
const skillTabs = document.querySelectorAll(".skill-tab");
const modalTabs = document.querySelectorAll(".modal-tab");

// Render Preview Grid on Main Page
function renderMainSkillsPreview(category = "all", filterText = "") {
    if (!skillsGridContainer) return;

    let list = ALL_200_SKILLS;
    if (category !== "all") {
        list = list.filter(s => s.category === category);
    }
    if (filterText) {
        const query = filterText.toLowerCase();
        list = list.filter(s => s.name.toLowerCase().includes(query) || s.category.toLowerCase().includes(query));
    }

    skillsGridContainer.innerHTML = "";
    if (list.length === 0) {
        skillsGridContainer.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 20px; color: var(--text-light);">No matching skills found. Try another search term!</div>`;
        return;
    }

    list.forEach(skill => {
        const badge = document.createElement("div");
        badge.className = "skill-card-badge";
        badge.innerHTML = `
            <div class="badge-icon">${skill.icon}</div>
            <div>
                <strong>${skill.name}</strong>
                <small>🎓 ${skill.mentors}+ student mentors</small>
            </div>
        `;
        badge.addEventListener("click", () => openExplorerModal(skill.name));
        skillsGridContainer.appendChild(badge);
    });
}

// Render Dedicated Full-Screen Page Modal Grid
function renderModalSkillsGrid(category = "all", filterText = "") {
    if (!modalSkillsGrid) return;

    let list = ALL_200_SKILLS;
    if (category !== "all") {
        list = list.filter(s => s.category === category);
    }
    if (filterText) {
        const query = filterText.toLowerCase();
        list = list.filter(s => s.name.toLowerCase().includes(query) || s.category.toLowerCase().includes(query));
    }

    if (modalSearchCount) {
        modalSearchCount.textContent = `${list.length} Skill${list.length === 1 ? "" : "s"}`;
    }

    modalSkillsGrid.innerHTML = "";
    if (list.length === 0) {
        modalSkillsGrid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-light); font-size: 16px;">No skills matched your search. Try searching for Python, Design, Music, or Languages!</div>`;
        return;
    }

    list.forEach(skill => {
        const card = document.createElement("article");
        card.className = "explorer-skill-card";
        card.innerHTML = `
            <div>
                <div class="card-icon-title">
                    <div class="icon">${skill.icon}</div>
                    <h4>${skill.name}</h4>
                </div>
                <div class="card-meta">
                    <span>🎓 ${skill.mentors}+ Mentors</span>
                    <span>⭐️ 4.9 / 5</span>
                </div>
            </div>
            <button class="book-session-btn" type="button" onclick="showToast('Session request for ${skill.name} sent to available mentors! 🎓')">
                Request 1-on-1 Session →
            </button>
        `;
        modalSkillsGrid.appendChild(card);
    });
}

// Open Explorer Page Modal with optional search term and category
function openExplorerModal(searchTerm = "", category = "all") {
    if (!skillExplorerModal) return;
    skillExplorerModal.classList.add("open");
    skillExplorerModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden"; // Lock background scroll

    if (modalSkillSearch) {
        modalSkillSearch.value = searchTerm;
    }

    // Set active tab in modal
    modalTabs.forEach(t => {
        if ((t.getAttribute("data-cat") || "all") === category) {
            t.classList.add("active");
        } else {
            t.classList.remove("active");
        }
    });

    renderModalSkillsGrid(category, searchTerm);
}

// Close Explorer Page Modal
function closeExplorerModal() {
    if (!skillExplorerModal) return;
    skillExplorerModal.classList.remove("open");
    skillExplorerModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = ""; // Restore background scroll
}

// Event Listeners for Main Page
if (skillSearchInput) {
    skillSearchInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            e.preventDefault();
            const query = skillSearchInput.value.trim();
            openExplorerModal(query, "all");
        }
    });
}

if (searchBtn) {
    searchBtn.addEventListener("click", () => {
        const query = skillSearchInput ? skillSearchInput.value.trim() : "";
        openExplorerModal(query, "all");
    });
}

if (closeExplorerBtn) {
    closeExplorerBtn.addEventListener("click", closeExplorerModal);
}

// Close on Escape key
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && skillExplorerModal && skillExplorerModal.classList.contains("open")) {
        closeExplorerModal();
    }
});

// Category Tab Listeners for Main Page - Opens the 200+ Skills Directory Page!
skillTabs.forEach(tab => {
    tab.addEventListener("click", () => {
        const cat = tab.getAttribute("data-cat") || "all";
        const query = skillSearchInput ? skillSearchInput.value.trim() : "";
        openExplorerModal(query, cat);
    });
});

// Category Tab Listeners for Modal Page
modalTabs.forEach(tab => {
    tab.addEventListener("click", () => {
        modalTabs.forEach(t => t.classList.remove("active"));
        tab.classList.add("active");
        const cat = tab.getAttribute("data-cat") || "all";
        const query = modalSkillSearch ? modalSkillSearch.value.trim() : "";
        renderModalSkillsGrid(cat, query);
    });
});

if (modalSkillSearch) {
    modalSkillSearch.addEventListener("input", (e) => {
        const activeTab = document.querySelector(".modal-tab.active");
        const cat = activeTab ? (activeTab.getAttribute("data-cat") || "all") : "all";
        renderModalSkillsGrid(cat, e.target.value);
    });
}

// Initial Render
renderMainSkillsPreview();

/* =================================================
   HELP CENTER FORM & MODAL HANDLER
================================================= */
const helpForm = document.getElementById("helpCenterForm");
const helpModal = document.getElementById("helpModal");
const closeHelpModalBtn = document.getElementById("closeHelpModal");

if (helpForm) {
    const submitBtn = helpForm.querySelector('button[type="submit"]');

    helpForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const formData = new FormData(helpForm);
        const object = Object.fromEntries(formData);
        object.access_key = "f465e33d-db49-4f62-88fe-802b73e5a298";
        object.subject = "New SkillNestra Help Center Inquiry";
        object.from_name = "SkillNestra Support";

        const originalHTML = submitBtn ? submitBtn.innerHTML : "Submit Query";

        if (submitBtn) {
            submitBtn.textContent = "Sending...";
            submitBtn.disabled = true;
        }

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json"
                },
                body: JSON.stringify(object)
            });

            const data = await response.json();

            if (data.success || response.ok) {
                if (helpModal) {
                    helpModal.classList.add("active");
                    helpModal.setAttribute("aria-hidden", "false");
                }
                helpForm.reset();
            } else {
                showToast("Error: " + (data.message || "Could not submit inquiry."));
            }
        } catch (error) {
            showToast("Something went wrong. Please try again.");
        } finally {
            if (submitBtn) {
                submitBtn.innerHTML = originalHTML;
                submitBtn.disabled = false;
            }
        }
    });
}

if (closeHelpModalBtn && helpModal) {
    closeHelpModalBtn.addEventListener("click", () => {
        helpModal.classList.remove("active");
        helpModal.setAttribute("aria-hidden", "true");
    });

    helpModal.addEventListener("click", (e) => {
        if (e.target === helpModal) {
            helpModal.classList.remove("active");
            helpModal.setAttribute("aria-hidden", "true");
        }
    });
}

/* =================================================
   INTERNSHIPS FILTERING & APPLY MODAL HANDLER
================================================= */
const internshipSearchInput = document.getElementById("internshipSearchInput");
const clearSearchBtn = document.getElementById("clearSearchBtn");
const skillPills = document.querySelectorAll(".skill-pill");
const internshipCards = document.querySelectorAll(".internship-card");
const resultsCountEl = document.getElementById("resultsCount");

let activeFilterCategory = "all";

function filterInternships() {
    if (!internshipCards.length) return;

    const searchTerm = internshipSearchInput ? internshipSearchInput.value.trim().toLowerCase() : "";
    let visibleCount = 0;

    internshipCards.forEach(card => {
        const category = card.getAttribute("data-category") || "";
        const skills = (card.getAttribute("data-skills") || "").toLowerCase();
        const textContent = card.textContent.toLowerCase();

        const matchesCategory = (activeFilterCategory === "all") || category.includes(activeFilterCategory);
        const matchesSearch = !searchTerm || skills.includes(searchTerm) || textContent.includes(searchTerm);

        if (matchesCategory && matchesSearch) {
            card.classList.remove("hidden");
            visibleCount++;
        } else {
            card.classList.add("hidden");
        }
    });

    if (resultsCountEl) {
        resultsCountEl.textContent = `Showing ${visibleCount} Active Internship${visibleCount === 1 ? "" : "s"}`;
    }

    if (clearSearchBtn) {
        clearSearchBtn.style.display = searchTerm ? "block" : "none";
    }
}

if (internshipSearchInput) {
    internshipSearchInput.addEventListener("input", filterInternships);
}

if (clearSearchBtn) {
    clearSearchBtn.addEventListener("click", () => {
        if (internshipSearchInput) {
            internshipSearchInput.value = "";
            filterInternships();
            internshipSearchInput.focus();
        }
    });
}

skillPills.forEach(pill => {
    pill.addEventListener("click", () => {
        skillPills.forEach(p => p.classList.remove("active"));
        pill.classList.add("active");
        activeFilterCategory = pill.getAttribute("data-filter") || "all";
        filterInternships();
    });
});

window.openApplyModal = function(companyName, roleName) {
    const applyModal = document.getElementById("applyModal");
    const companyTitleEl = document.getElementById("modalCompanyTitle");
    const companyDescEl = document.getElementById("modalCompanyDesc");

    if (companyTitleEl) companyTitleEl.textContent = `Application Sent to ${companyName}! 🚀`;
    if (companyDescEl) companyDescEl.textContent = `Your application for the ${roleName} position at ${companyName} has been submitted successfully. The recruitment team will contact you soon.`;

    if (applyModal) {
        applyModal.classList.add("active");
        applyModal.setAttribute("aria-hidden", "false");
    }
};

const closeApplyModalBtn = document.getElementById("closeApplyModal");
const applyModal = document.getElementById("applyModal");

if (closeApplyModalBtn && applyModal) {
    closeApplyModalBtn.addEventListener("click", () => {
        applyModal.classList.remove("active");
        applyModal.setAttribute("aria-hidden", "true");
    });

    applyModal.addEventListener("click", (e) => {
        if (e.target === applyModal) {
            applyModal.classList.remove("active");
            applyModal.setAttribute("aria-hidden", "true");
        }
    });
}

/* =================================================
   CAREERS PAGE & BRANCHES HANDLERS
================================================= */
const jobPills = document.querySelectorAll(".job-pill");
const jobCards = document.querySelectorAll(".job-card");

jobPills.forEach(pill => {
    pill.addEventListener("click", () => {
        jobPills.forEach(p => p.classList.remove("active"));
        pill.classList.add("active");
        const category = pill.getAttribute("data-job-cat") || "all";

        jobCards.forEach(card => {
            const cardCat = card.getAttribute("data-job-cat") || "";
            if (category === "all" || cardCat === category) {
                card.classList.remove("hidden");
            } else {
                card.classList.add("hidden");
            }
        });
    });
});

window.openJobModal = function(roleTitle) {
    const jobModal = document.getElementById("jobModal");
    const roleTitleEl = document.getElementById("jobRoleTitle");
    if (roleTitleEl) roleTitleEl.textContent = `Apply for ${roleTitle}`;
    if (jobModal) {
        jobModal.classList.add("active");
        jobModal.setAttribute("aria-hidden", "false");
    }
};

const closeJobModalBtn = document.getElementById("closeJobModal");
const jobModal = document.getElementById("jobModal");
const jobApplyForm = document.getElementById("jobApplyForm");

if (closeJobModalBtn && jobModal) {
    closeJobModalBtn.addEventListener("click", () => {
        jobModal.classList.remove("active");
        jobModal.setAttribute("aria-hidden", "true");
    });
}

if (jobApplyForm) {
    jobApplyForm.addEventListener("submit", (e) => {
        e.preventDefault();
        showToast("Application submitted successfully! 🚀 Our recruiting team will review your profile.");
        if (jobModal) {
            jobModal.classList.remove("active");
            jobModal.setAttribute("aria-hidden", "true");
        }
        jobApplyForm.reset();
    });
}

window.openBranchModal = function(hubName, country) {
    const branchModal = document.getElementById("branchModal");
    const hubTitleEl = document.getElementById("branchHubTitle");
    const hubDescEl = document.getElementById("branchHubDesc");

    if (hubTitleEl) hubTitleEl.textContent = `Welcome to ${hubName}! 🌐`;
    if (hubDescEl) hubDescEl.textContent = `You are joining the ${hubName} student network in ${country}. You'll get access to exclusive local campus meetups, study groups, and hackathons!`;

    if (branchModal) {
        branchModal.classList.add("active");
        branchModal.setAttribute("aria-hidden", "false");
    }
};

const closeBranchModalBtn = document.getElementById("closeBranchModal");
const branchModal = document.getElementById("branchModal");

if (closeBranchModalBtn && branchModal) {
    closeBranchModalBtn.addEventListener("click", () => {
        branchModal.classList.remove("active");
        branchModal.setAttribute("aria-hidden", "true");
        showToast("You joined the local campus hub! 🎉");
    });
}

/* =================================================
   BLOG CATEGORY FILTERING & NEWSLETTER HANDLER
================================================= */
const blogPills = document.querySelectorAll(".blog-pill");
const blogCards = document.querySelectorAll(".blog-card");
const blogNewsletterForm = document.getElementById("blogNewsletterForm");

blogPills.forEach(pill => {
    pill.addEventListener("click", () => {
        blogPills.forEach(p => p.classList.remove("active"));
        pill.classList.add("active");
        const category = pill.getAttribute("data-blog-cat") || "all";

        blogCards.forEach(card => {
            const cardCat = card.getAttribute("data-blog-cat") || "";
            if (category === "all" || cardCat === category) {
                card.classList.remove("hidden");
            } else {
                card.classList.add("hidden");
            }
        });
    });
});

if (blogNewsletterForm) {
    blogNewsletterForm.addEventListener("submit", (e) => {
        e.preventDefault();
        showToast("Subscribed to SkillNestra Insights! 📩 Check your email for weekly updates.");
        blogNewsletterForm.reset();
    });
}

/* =================================================
   FEEDBACK & REPORT FORM HANDLERS
================================================= */
const starRatingBox = document.querySelector(".star-rating-box");
const ratingValueInput = document.getElementById("ratingValue");

if (starRatingBox) {
    const stars = starRatingBox.querySelectorAll(".star");
    stars.forEach(star => {
        star.addEventListener("click", () => {
            const val = parseInt(star.getAttribute("data-value") || "5");
            if (ratingValueInput) ratingValueInput.value = val;
            stars.forEach((s, idx) => {
                s.classList.toggle("active", idx < val);
                s.style.opacity = idx < val ? "1" : "0.3";
            });
        });
    });
}

const feedbackForm = document.getElementById("feedbackForm");
const feedbackModal = document.getElementById("feedbackModal");
const closeFeedbackModalBtn = document.getElementById("closeFeedbackModal");

if (feedbackForm) {
    const submitBtn = feedbackForm.querySelector('button[type="submit"]');

    feedbackForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const formData = new FormData(feedbackForm);
        const object = Object.fromEntries(formData);
        object.access_key = "f465e33d-db49-4f62-88fe-802b73e5a298";
        object.subject = "New SkillNestra Student Feedback Submission";
        object.from_name = "SkillNestra Feedback Portal";

        const originalHTML = submitBtn ? submitBtn.innerHTML : "Submit Feedback";
        if (submitBtn) {
            submitBtn.textContent = "Sending...";
            submitBtn.disabled = true;
        }

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: { "Content-Type": "application/json", "Accept": "application/json" },
                body: JSON.stringify(object)
            });
            const data = await response.json();

            if (data.success || response.ok) {
                if (feedbackModal) {
                    feedbackModal.classList.add("active");
                    feedbackModal.setAttribute("aria-hidden", "false");
                }
                feedbackForm.reset();
            } else {
                showToast("Error: " + (data.message || "Could not submit feedback."));
            }
        } catch (error) {
            showToast("Something went wrong. Please try again.");
        } finally {
            if (submitBtn) {
                submitBtn.innerHTML = originalHTML;
                submitBtn.disabled = false;
            }
        }
    });
}

if (closeFeedbackModalBtn && feedbackModal) {
    closeFeedbackModalBtn.addEventListener("click", () => {
        feedbackModal.classList.remove("active");
        feedbackModal.setAttribute("aria-hidden", "true");
    });
}

const reportForm = document.getElementById("reportForm");
const reportModal = document.getElementById("reportModal");
const closeReportModalBtn = document.getElementById("closeReportModal");

if (reportForm) {
    const submitBtn = reportForm.querySelector('button[type="submit"]');

    reportForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const formData = new FormData(reportForm);
        const object = Object.fromEntries(formData);
        object.access_key = "f465e33d-db49-4f62-88fe-802b73e5a298";
        object.subject = "URGENT: SkillNestra Trust & Safety User Report";
        object.from_name = "SkillNestra Safety Portal";

        const originalHTML = submitBtn ? submitBtn.innerHTML : "Submit Report";
        if (submitBtn) {
            submitBtn.textContent = "Submitting Report...";
            submitBtn.disabled = true;
        }

        try {
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: { "Content-Type": "application/json", "Accept": "application/json" },
                body: JSON.stringify(object)
            });
            const data = await response.json();

            if (data.success || response.ok) {
                if (reportModal) {
                    reportModal.classList.add("active");
                    reportModal.setAttribute("aria-hidden", "false");
                }
                reportForm.reset();
            } else {
                showToast("Error: " + (data.message || "Could not submit report."));
            }
        } catch (error) {
            showToast("Something went wrong. Please try again.");
        } finally {
            if (submitBtn) {
                submitBtn.innerHTML = originalHTML;
                submitBtn.disabled = false;
            }
        }
    });
}

if (closeReportModalBtn && reportModal) {
    closeReportModalBtn.addEventListener("click", () => {
        reportModal.classList.remove("active");
        reportModal.setAttribute("aria-hidden", "true");
    });
}

/* =================================================
   PAGE LOADED
================================================= */

document.body.classList.add(
    "page-loaded"
);

});






