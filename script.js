"use strict";


/* =========================================
   1. GLOBAL SETTINGS
========================================= */

let selectedLight = "#dce8df";
let selectedDark = "#466454";


/* =========================================
   2. GET INPUT VALUE
========================================= */

function getValue(id) {

    const element = document.getElementById(id);

    return element ? element.value.trim() : "";

}


/* =========================================
   3. SAFE HTML
========================================= */

function escapeHTML(value) {

    const element = document.createElement("div");

    element.textContent = value || "";

    return element.innerHTML;

}


/* =========================================
   4. EMAIL VALIDATION
========================================= */

function validateEmail() {

    const input = document.getElementById("email");

    const error = document.getElementById("emailError");

    const email = input.value.trim();

    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {

        error.textContent = "";
        error.classList.remove("show");
        input.classList.remove("invalid-input");

        return true;

    }

    if (!email.includes("@")) {

        error.textContent =
            "Please include the @ symbol in your email address.";

        error.classList.add("show");
        input.classList.add("invalid-input");

        return false;

    }

    if (!pattern.test(email)) {

        error.textContent =
            "Please enter a valid email address.";

        error.classList.add("show");
        input.classList.add("invalid-input");

        return false;

    }

    error.textContent = "";
    error.classList.remove("show");
    input.classList.remove("invalid-input");

    return true;

}


/* =========================================
   5. NORMALIZE WEBSITE URL

   Keeps the real clickable destination
========================================= */

function normalizeURL(value) {

    let url = value.trim();

    if (!url) {
        return "";
    }

    if (!/^https?:\/\//i.test(url)) {
        url = "https://" + url;
    }

    return url;

}


/* =========================================
   6. GET ORIGINAL DISPLAY URL

   Example:

   Entered:
   https://www.linkedin.com/in/sruthikasreekm/

   Displayed:
   www.linkedin.com/in/sruthikasreekm

   Click destination:
   https://www.linkedin.com/in/sruthikasreekm/
========================================= */

function getDisplayURL(value) {

    let displayURL = value.trim();

    /* Remove protocol only from visible text */

    displayURL = displayURL.replace(
        /^https?:\/\//i,
        ""
    );

    /* Remove trailing slash for neat appearance */

    displayURL = displayURL.replace(
        /\/$/,
        ""
    );

    return displayURL;

}


/* =========================================
   7. URL VALIDATION
========================================= */

function isValidURL(value) {

    if (!value.trim()) {
        return true;
    }

    try {

        const url = new URL(
            normalizeURL(value)
        );

        return (

            (url.protocol === "https:" ||
             url.protocol === "http:") &&

            url.hostname.includes(".") &&

            !/\s/.test(value)

        );

    } catch (error) {

        return false;

    }

}


/* =========================================
   8. LINK VALIDATION

   Shows error below input
========================================= */

function validateLink(id) {

    const input = document.getElementById(id);

    const error = document.getElementById(
        id + "Error"
    );

    if (!input || !error) {
        return true;
    }

    /* Empty is allowed */

    if (input.value.trim() === "") {

        error.textContent = "";
        error.classList.remove("show");
        input.classList.remove("invalid-input");

        return true;

    }

    /* Invalid link */

    if (!isValidURL(input.value)) {

        error.textContent =
            "Please enter a valid website link.";

        error.classList.add("show");
        input.classList.add("invalid-input");

        return false;

    }

    /* Valid link */

    error.textContent = "";
    error.classList.remove("show");
    input.classList.remove("invalid-input");

    return true;

}


/* =========================================
   9. CHANGE RESUME COLOUR
========================================= */

function changeColour(light, dark, button) {

    selectedLight = light;
    selectedDark = dark;

    const resume = document.getElementById("resume");

    resume.style.setProperty(
        "--resume-light",
        light
    );

    resume.style.setProperty(
        "--resume-accent",
        dark
    );

    document.querySelectorAll(".colour")
        .forEach(item => {

            item.classList.remove("active");

        });

    if (button) {
        button.classList.add("active");
    }

}


/* =========================================
   10. CREATE RESUME SECTION
========================================= */

function createSection(title, content) {

    if (!content || !content.trim()) {
        return "";
    }

    return `

        <section class="resume-section">

            <h3>${escapeHTML(title)}</h3>

            ${content}

        </section>

    `;

}


/* =========================================
   11. AUTOMATIC BULLET POINTS
========================================= */

function createBulletList(value) {

    const lines = value

        .split(/\r?\n/)

        .map(line => line.trim())

        .filter(line => line !== "");

    if (lines.length === 0) {
        return "";
    }

    const items = lines.map(line => {

        const cleanLine = line

            .replace(/^[•\-*]\s*/, "")

            .trim();

        return cleanLine
            ? `<li>${escapeHTML(cleanLine)}</li>`
            : "";

    }).join("");

    return items ? `<ul>${items}</ul>` : "";

}


/* =========================================
   12. ADD EDUCATION
========================================= */

function addEducation(data = {}) {

    const container = document.getElementById(
        "educationContainer"
    );

    const card = document.createElement("div");

    card.className = "entry-card education-entry";

    card.innerHTML = `

        <label>Degree / Course</label>

        <input
            type="text"
            class="degree"
            placeholder="B.Sc Computer Science"
            value="${escapeHTML(data.degree || "")}"
            oninput="updateResume()">

        <label>School / College</label>

        <input
            type="text"
            class="institution"
            placeholder="College or school name"
            value="${escapeHTML(data.institution || "")}"
            oninput="updateResume()">

        <label>Year</label>

        <input
            type="text"
            class="education-year"
            placeholder="2025 – 2028"
            value="${escapeHTML(data.year || "")}"
            oninput="updateResume()">

        <label>Percentage / CGPA</label>

        <input
            type="text"
            class="grade"
            placeholder="CGPA: 8.5"
            value="${escapeHTML(data.grade || "")}"
            oninput="updateResume()">

        <button type="button"
                class="remove-btn">

            Remove Education

        </button>

    `;

    card.querySelector(".remove-btn")
        .addEventListener("click", function () {

            card.remove();

            updateResume();

        });

    container.appendChild(card);

    updateResume();

}


/* =========================================
   13. ADD EXPERIENCE
========================================= */

function addExperience(data = {}) {

    const container = document.getElementById(
        "experienceContainer"
    );

    const card = document.createElement("div");

    card.className = "entry-card experience-entry";

    card.innerHTML = `

        <label>Role / Position</label>

        <input
            type="text"
            class="experience-role"
            placeholder="Quality Assurance Intern"
            value="${escapeHTML(data.role || "")}"
            oninput="updateResume()">

        <label>Company / Organization</label>

        <input
            type="text"
            class="company"
            placeholder="Company name"
            value="${escapeHTML(data.company || "")}"
            oninput="updateResume()">

        <label>Duration</label>

        <input
            type="text"
            class="experience-duration"
            placeholder="June 2026 – August 2026"
            value="${escapeHTML(data.duration || "")}"
            oninput="updateResume()">

        <label>Responsibilities</label>

        <textarea
            class="experience-description"
            rows="4"
            placeholder="Enter your responsibility"
            oninput="updateResume()">${escapeHTML(data.description || "")}</textarea>

        <p class="tip">
            Tip: Enter one responsibility per line.
            Each new line becomes a bullet point.
        </p>

        <button type="button"
                class="remove-btn">

            Remove Experience

        </button>

    `;

    card.querySelector(".remove-btn")
        .addEventListener("click", function () {

            card.remove();

            updateResume();

        });

    container.appendChild(card);

    updateResume();

}


/* =========================================
   14. ADD PROJECT
========================================= */

function addProject(data = {}) {

    const container = document.getElementById(
        "projectContainer"
    );

    const card = document.createElement("div");

    card.className = "entry-card project-entry";

    card.innerHTML = `

        <label>Project Name</label>

        <input
            type="text"
            class="project-name"
            placeholder="Resume Builder"
            value="${escapeHTML(data.name || "")}"
            oninput="updateResume()">

        <label>Technologies Used</label>

        <input
            type="text"
            class="project-tech"
            placeholder="HTML"
            value="${escapeHTML(data.tech || "")}"
            oninput="updateResume()">

        <p class="tip">
            Tip: Enter the technologies used
            in your project, separated by commas.
        </p>

        <label>Project Description</label>

        <textarea
            class="project-description"
            rows="4"
            placeholder="Describe your project"
            oninput="updateResume()">${escapeHTML(data.description || "")}</textarea>

        <p class="tip">
            Tip: Enter one project feature per line.
            Each new line becomes a bullet point.
        </p>

        <button type="button"
                class="remove-btn">

            Remove Project

        </button>

    `;

    card.querySelector(".remove-btn")
        .addEventListener("click", function () {

            card.remove();

            updateResume();

        });

    container.appendChild(card);

    updateResume();

}


/* =========================================
   15. COLLECT EDUCATION
========================================= */

function collectEducation() {

    return Array.from(

        document.querySelectorAll(".education-entry")

    ).map(card => ({

        degree: card.querySelector(".degree")
            .value.trim(),

        institution: card.querySelector(".institution")
            .value.trim(),

        year: card.querySelector(".education-year")
            .value.trim(),

        grade: card.querySelector(".grade")
            .value.trim()

    })).filter(item =>

        item.degree ||
        item.institution ||
        item.year ||
        item.grade

    );

}


/* =========================================
   16. COLLECT EXPERIENCE
========================================= */

function collectExperience() {

    return Array.from(

        document.querySelectorAll(".experience-entry")

    ).map(card => ({

        role: card.querySelector(".experience-role")
            .value.trim(),

        company: card.querySelector(".company")
            .value.trim(),

        duration: card.querySelector(".experience-duration")
            .value.trim(),

        description: card.querySelector(".experience-description")
            .value.trim()

    })).filter(item =>

        item.role ||
        item.company ||
        item.duration ||
        item.description

    );

}


/* =========================================
   17. COLLECT PROJECTS
========================================= */

function collectProjects() {

    return Array.from(

        document.querySelectorAll(".project-entry")

    ).map(card => ({

        name: card.querySelector(".project-name")
            .value.trim(),

        tech: card.querySelector(".project-tech")
            .value.trim(),

        description: card.querySelector(".project-description")
            .value.trim()

    })).filter(item =>

        item.name ||
        item.tech ||
        item.description

    );

}


/* =========================================
   18. RENDER EDUCATION
========================================= */

function renderEducation() {

    const data = collectEducation();

    const content = data.map(item => `

        <div class="resume-entry">

            <h4>${escapeHTML(item.degree)}</h4>

            <div class="entry-subtitle">
                ${escapeHTML(item.institution)}
            </div>

            <div class="entry-date">

                ${escapeHTML(item.year)}

                ${item.year && item.grade ? " | " : ""}

                ${escapeHTML(item.grade)}

            </div>

        </div>

    `).join("");

    document.getElementById("previewEducation")
        .innerHTML = createSection(
            "Education",
            content
        );

}


/* =========================================
   19. RENDER EXPERIENCE
========================================= */

function renderExperience() {

    const data = collectExperience();

    const content = data.map(item => `

        <div class="resume-entry">

            <h4>${escapeHTML(item.role)}</h4>

            <div class="entry-subtitle">
                ${escapeHTML(item.company)}
            </div>

            <div class="entry-date">
                ${escapeHTML(item.duration)}
            </div>

            ${createBulletList(item.description)}

        </div>

    `).join("");

    document.getElementById("previewExperience")
        .innerHTML = createSection(
            "Work Experience",
            content
        );

}


/* =========================================
   20. RENDER PROJECTS
========================================= */

function renderProjects() {

    const data = collectProjects();

    const content = data.map(item => `

        <div class="resume-entry">

            <h4>${escapeHTML(item.name)}</h4>

            <div class="entry-subtitle">
                ${escapeHTML(item.tech)}
            </div>

            ${createBulletList(item.description)}

        </div>

    `).join("");

    document.getElementById("previewProjects")
        .innerHTML = createSection(
            "Projects",
            content
        );

}


/* =========================================
   21. CREATE CONTACT LINK

   MAIN CHANGE

   OLD:
   LinkedIn

   NEW:
   LinkedIn: www.linkedin.com/in/username
========================================= */

function createContactLink(label, value) {

    if (!value || !isValidURL(value)) {
        return "";
    }

    /* Real link */

    const actualURL = normalizeURL(value);

    /* Visible original URL */

    const displayURL = getDisplayURL(value);

    return `

        <div class="contact-item">

            <span class="contact-label">

                ${escapeHTML(label)}:

            </span>

            <a class="contact-link"
               href="${escapeHTML(actualURL)}"
               target="_blank"
               rel="noopener noreferrer"
               title="${escapeHTML(actualURL)}">

                ${escapeHTML(displayURL)}

            </a>

        </div>

    `;

}


/* =========================================
   22. CREATE PLAIN CONTACT ITEM
========================================= */

function createPlainContact(label, value) {

    if (!value) {
        return "";
    }

    return `

        <div class="contact-item">

            <span class="contact-label">

                ${escapeHTML(label)}:

            </span>

            <span class="contact-plain">

                ${escapeHTML(value)}

            </span>

        </div>

    `;

}


/* =========================================
   23. CREATE EMAIL LINK
========================================= */

function createEmailLink(email) {

    if (!email) {
        return "";
    }

    return `

        <div class="contact-item">

            <span class="contact-label">

                Email:

            </span>

            <a class="contact-link"
               href="mailto:${escapeHTML(email)}">

                ${escapeHTML(email)}

            </a>

        </div>

    `;

}


/* =========================================
   24. SHOW ORIGINAL LINKS IN RESUME
========================================= */

function renderContact() {

    const email = getValue("email");

    const phone = getValue("phone");

    const location = getValue("location");

    const linkedin = getValue("linkedin");

    const github = getValue("github");

    let content = [];


    /* EMAIL */

    if (email && validateEmail()) {

        content.push(
            createEmailLink(email)
        );

    }


    /* PHONE */

    if (phone) {

        content.push(
            createPlainContact("Phone", phone)
        );

    }


    /* LOCATION */

    if (location) {

        content.push(
            createPlainContact("Location", location)
        );

    }


    /* LINKEDIN */

    if (linkedin && isValidURL(linkedin)) {

        content.push(

            createContactLink(
                "LinkedIn",
                linkedin
            )

        );

    }


    /* GITHUB / PORTFOLIO */

    if (github && isValidURL(github)) {

        let label = "Portfolio";

        const hostname = new URL(

            normalizeURL(github)

        ).hostname.toLowerCase();


        if (

            hostname === "github.com" ||

            hostname === "www.github.com"

        ) {

            label = "GitHub";

        }


        content.push(

            createContactLink(
                label,
                github
            )

        );

    }


    /* UPDATE LIVE PREVIEW */

    document.getElementById("previewContact")
        .innerHTML = content

        .filter(Boolean)

        .join("");

}


/* =========================================
   25. UPDATE COMPLETE LIVE RESUME
========================================= */

function updateResume() {

    const name = getValue("fullName");

    const title = getValue("jobTitle");

    const summary = getValue("summary");


    /* NAME */

    document.getElementById("previewName")
        .textContent = name || "YOUR NAME";


    /* PROFESSIONAL TITLE */

    document.getElementById("previewTitle")
        .textContent =

        title || "YOUR PROFESSIONAL TITLE";


    /* CONTACT DETAILS AND ORIGINAL LINKS */

    renderContact();


    /* SUMMARY */

    document.getElementById("previewSummary")
        .innerHTML = summary

        ? createSection(

            "Professional Summary",

            `<p>${escapeHTML(summary)}</p>`

        )

        : "";


    /* EDUCATION */

    renderEducation();


    /* EXPERIENCE */

    renderExperience();


    /* TECHNICAL SKILLS */

    document.getElementById(
        "previewTechnicalSkills"
    ).innerHTML = createSection(

        "Technical Skills",

        createBulletList(
            getValue("technicalSkills")
        )

    );


    /* SOFT SKILLS */

    document.getElementById(
        "previewSoftSkills"
    ).innerHTML = createSection(

        "Soft Skills",

        createBulletList(
            getValue("softSkills")
        )

    );


    /* PROJECTS */

    renderProjects();


    /* ACHIEVEMENTS */

    document.getElementById(
        "previewAchievements"
    ).innerHTML = createSection(

        "Achievements",

        createBulletList(
            getValue("achievements")
        )

    );


    /* LANGUAGES */

    document.getElementById(
        "previewLanguages"
    ).innerHTML = createSection(

        "Languages",

        createBulletList(
            getValue("languages")
        )

    );


    /* CERTIFICATIONS */

    document.getElementById(
        "previewCertifications"
    ).innerHTML = createSection(

        "Certifications",

        createBulletList(
            getValue("certifications")
        )

    );

}


/* =========================================
   26. COLLECT COMPLETE RESUME DATA
========================================= */

function getResumeData() {

    return {

        fullName: getValue("fullName"),

        jobTitle: getValue("jobTitle"),

        email: getValue("email"),

        phone: getValue("phone"),

        location: getValue("location"),

        linkedin: getValue("linkedin"),

        github: getValue("github"),

        summary: getValue("summary"),

        technicalSkills: getValue("technicalSkills"),

        softSkills: getValue("softSkills"),

        achievements: getValue("achievements"),

        languages: getValue("languages"),

        certifications: getValue("certifications"),

        education: collectEducation(),

        experience: collectExperience(),

        projects: collectProjects(),

        light: selectedLight,

        dark: selectedDark

    };

}


/* =========================================
   27. SAVE RESUME
========================================= */

function saveResume() {

    try {

        localStorage.setItem(

            "firstfold_resume",

            JSON.stringify(getResumeData())

        );

        showStatus(
            "Your resume details have been saved successfully."
        );

    } catch (error) {

        showStatus(
            "Unable to save details in this browser."
        );

    }

}


/* =========================================
   28. LOAD SAVED RESUME
========================================= */

function loadResume() {

    try {

        const savedData = localStorage.getItem(
            "firstfold_resume"
        );

        if (!savedData) {

            showStatus(
                "No saved resume was found."
            );

            return;

        }

        const data = JSON.parse(savedData);

        const fields = [

            "fullName",
            "jobTitle",
            "email",
            "phone",
            "location",
            "linkedin",
            "github",
            "summary",
            "technicalSkills",
            "softSkills",
            "achievements",
            "languages",
            "certifications"

        ];


        /* LOAD INPUT VALUES */

        fields.forEach(id => {

            const element = document.getElementById(id);

            if (element) {

                element.value = data[id] || "";

            }

        });


        /* CLEAR OLD ENTRIES */

        document.getElementById(
            "educationContainer"
        ).innerHTML = "";

        document.getElementById(
            "experienceContainer"
        ).innerHTML = "";

        document.getElementById(
            "projectContainer"
        ).innerHTML = "";


        /* LOAD EDUCATION */

        if (data.education?.length) {

            data.education.forEach(item => {

                addEducation(item);

            });

        } else {

            addEducation();

        }


        /* LOAD EXPERIENCE */

        if (data.experience?.length) {

            data.experience.forEach(item => {

                addExperience(item);

            });

        } else {

            addExperience();

        }


        /* LOAD PROJECTS */

        if (data.projects?.length) {

            data.projects.forEach(item => {

                addProject(item);

            });

        } else {

            addProject();

        }


        /* LOAD COLOUR */

        if (data.light && data.dark) {

            const buttons = document.querySelectorAll(
                ".colour"
            );

            let matchingButton = null;

            buttons.forEach(button => {

                const colour = button.style

                    .getPropertyValue("--colour")

                    .trim();

                if (

                    colour.toLowerCase() ===

                    data.light.toLowerCase()

                ) {

                    matchingButton = button;

                }

            });

            changeColour(

                data.light,

                data.dark,

                matchingButton

            );

        }


        validateEmail();

        validateLink("linkedin");

        validateLink("github");

        updateResume();


        showStatus(
            "Your saved resume has been loaded successfully."
        );


    } catch (error) {

        console.error(error);

        showStatus(
            "Unable to load the saved resume."
        );

    }

}


/* =========================================
   29. DISPLAY STATUS
========================================= */

function showStatus(message) {

    document.getElementById("statusMessage")
        .textContent = message;

}


/* =========================================
   30. CLEAR RESUME

   NO DEFAULT LINKS
========================================= */

function resetResume() {

    const confirmReset = confirm(

        "Are you sure you want to clear all resume details?"

    );

    if (!confirmReset) {
        return;
    }


    /* CLEAR ALL INPUTS */

    document.querySelectorAll(

        ".editor input, .editor textarea"

    ).forEach(element => {

        element.value = "";

    });


    /* CLEAR DYNAMIC ENTRIES */

    document.getElementById(
        "educationContainer"
    ).innerHTML = "";

    document.getElementById(
        "experienceContainer"
    ).innerHTML = "";

    document.getElementById(
        "projectContainer"
    ).innerHTML = "";


    /* ADD EMPTY ENTRIES */

    addEducation();

    addExperience();

    addProject();


    /* RESET COLOUR */

    changeColour(

        "#dce8df",

        "#466454",

        document.querySelector(".colour")

    );


    /* CLEAR VALIDATION */

    validateEmail();

    validateLink("linkedin");

    validateLink("github");


    /* UPDATE PREVIEW */

    updateResume();

    showStatus("Resume cleared successfully.");

}


/* =========================================
   31. DIRECT PDF DOWNLOAD

   Adds clickable PDF link annotations
   No print window
========================================= */

async function downloadResume() {

    const button = document.getElementById(
        "downloadBtn"
    );

    const resume = document.getElementById(
        "resume"
    );

    const name = getValue("fullName");


    /* CHECK NAME */

    if (!name) {

        alert(
            "Please enter your full name before downloading."
        );

        document.getElementById("fullName").focus();

        return;

    }


    /* CHECK EMAIL */

    if (!validateEmail()) {

        document.getElementById("email").focus();

        return;

    }


    /* CHECK LINKEDIN */

    if (!validateLink("linkedin")) {

        document.getElementById("linkedin").focus();

        return;

    }


    /* CHECK GITHUB */

    if (!validateLink("github")) {

        document.getElementById("github").focus();

        return;

    }


    /* CHECK PDF LIBRARY */

    if (

        typeof html2canvas === "undefined" ||

        !window.jspdf ||

        !window.jspdf.jsPDF

    ) {

        alert(

            "PDF library could not load. Please check your internet connection or local library."

        );

        return;

    }


    const originalText = button.textContent;

    button.disabled = true;

    button.textContent = "Downloading...";

    let clone = null;


    try {

        /* WAIT FOR FONTS */

        if (document.fonts && document.fonts.ready) {

            await document.fonts.ready;

        }


        updateResume();


        /* CREATE A COPY FOR PDF */

        clone = resume.cloneNode(true);

        clone.removeAttribute("id");

        clone.classList.add("pdf-export");

        clone.style.position = "fixed";

        clone.style.left = "0";

        clone.style.top = "0";

        clone.style.width = "794px";

        clone.style.zIndex = "-1000";

        clone.style.pointerEvents = "none";

        clone.style.background = "#ffffff";


        clone.style.setProperty(

            "--resume-light",

            selectedLight

        );

        clone.style.setProperty(

            "--resume-accent",

            selectedDark

        );


        document.body.appendChild(clone);


        /* CONVERT TO CANVAS */

        const canvas = await html2canvas(

            clone,

            {

                scale: 2,

                useCORS: true,

                backgroundColor: "#ffffff",

                logging: false,

                windowWidth: 794

            }

        );


        /* CREATE A4 PDF */

        const { jsPDF } = window.jspdf;

        const pdf = new jsPDF({

            orientation: "portrait",

            unit: "mm",

            format: "a4"

        });


        const pageWidth =

            pdf.internal.pageSize.getWidth();

        const pageHeight =

            pdf.internal.pageSize.getHeight();


        const scale = pageWidth / 794;

        const contentHeight = clone.scrollHeight;

        const sliceHeight = pageHeight / scale;

        const pixelRatio = canvas.width / 794;


        const totalPages = Math.max(

            1,

            Math.ceil(contentHeight / sliceHeight)

        );


        /* ADD RESUME CONTENT TO PDF */

        for (

            let page = 0;

            page < totalPages;

            page++

        ) {

            if (page > 0) {

                pdf.addPage();

            }

            const startY = page * sliceHeight;

            const height = Math.min(

                sliceHeight,

                contentHeight - startY

            );


            const pageCanvas = document.createElement(
                "canvas"
            );

            pageCanvas.width = canvas.width;

            pageCanvas.height = Math.max(

                1,

                Math.ceil(height * pixelRatio)

            );


            const context = pageCanvas.getContext("2d");

            context.fillStyle = "#ffffff";

            context.fillRect(

                0,

                0,

                pageCanvas.width,

                pageCanvas.height

            );


            context.drawImage(

                canvas,

                0,

                startY * pixelRatio,

                canvas.width,

                height * pixelRatio,

                0,

                0,

                pageCanvas.width,

                pageCanvas.height

            );


            pdf.addImage(

                pageCanvas.toDataURL(

                    "image/jpeg",

                    0.98

                ),

                "JPEG",

                0,

                0,

                pageWidth,

                height * scale

            );

        }


        /* =================================
           ADD ACTUAL CLICKABLE PDF LINKS

           Uses the real href, not just
           the visible website text.
        ================================= */

        const resumeRect = clone.getBoundingClientRect();

        const links = clone.querySelectorAll("a[href]");


        links.forEach(link => {

            const href = link.href;

            if (

                !href.startsWith("https://") &&

                !href.startsWith("http://") &&

                !href.startsWith("mailto:")

            ) {

                return;

            }


            const rectangles = link.getClientRects();


            Array.from(rectangles).forEach(rect => {

                const x = rect.left - resumeRect.left;

                const y = rect.top - resumeRect.top;

                const width = rect.width;

                const height = rect.height;

                if (width <= 0 || height <= 0) {
                    return;
                }


                const pageIndex = Math.floor(

                    y / sliceHeight

                );

                const localY =

                    y - pageIndex * sliceHeight;


                const firstHeight = Math.min(

                    height,

                    sliceHeight - localY

                );


                /* ADD LINK TO FIRST PAGE AREA */

                pdf.setPage(pageIndex + 1);

                pdf.link(

                    x * scale,

                    localY * scale,

                    width * scale,

                    firstHeight * scale,

                    { url: href }

                );


                /* IF LINK CROSSES A PAGE */

                if (

                    height > firstHeight &&

                    pageIndex + 1 < totalPages

                ) {

                    pdf.setPage(pageIndex + 2);

                    pdf.link(

                        x * scale,

                        0,

                        width * scale,

                        (height - firstHeight) * scale,

                        { url: href }

                    );

                }

            });

        });


        /* CREATE FILE NAME */

        const fileName = name

            .replace(/[^a-zA-Z0-9 ]/g, "")

            .trim()

            .replace(/\s+/g, "_");


        /* DOWNLOAD PDF DIRECTLY */

        pdf.save(

            (fileName || "Resume") + "_Resume.pdf"

        );


        showStatus(

            "Your PDF resume download has started."

        );


    } catch (error) {

        console.error(

            "PDF download error:",

            error

        );

        alert(

            "Unable to download the PDF. Please try again."

        );


    } finally {

        if (clone) {

            clone.remove();

        }

        button.disabled = false;

        button.textContent = originalText;

    }

}


/* =========================================
   32. INITIALIZE WEBSITE

   LinkedIn and GitHub remain empty
========================================= */

document.addEventListener(

    "DOMContentLoaded",

    function () {

        addEducation();

        addExperience();

        addProject();

        updateResume();

    }

);
