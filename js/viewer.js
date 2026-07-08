/* ============================================
   PORTAFOLIO EFRR
   Professional VS Code Viewer
   Compatible with:
   - projects.js
   - app.js
   - index.html
   ============================================ */

let currentFrontendProject = null;
let currentFile = "html";

/* ============================================
   UI/UX MODAL
   ============================================ */

function openUIUXModal(projectId) {

    const project =
        window.uiuxProjects?.find(
            p => p.id === projectId
        );

    if (!project) return;

    const modal =
        document.getElementById("uiuxModal");

    const body =
        document.getElementById("uiuxModalBody");

    body.innerHTML = `

        <div class="modal-image">

            <Img
                src="${project.image}"
                alt="${project.name}"
                loading="lazy"
                onerror="this.src='Img/backgrounds/placeholder.jpg'">

        </div>

        <h2 class="modal-title">
            ${project.name}
        </h2>

        <div class="modal-meta">

            <span class="modal-category">
                <i class="fas fa-layer-group"></i>
                ${project.category}
            </span>

        </div>

        <p class="modal-desc">
            ${project.description}
        </p>

        <div class="modal-tools">

            ${project.tools
                .map(
                    tool =>
                        `<span class="modal-tool">${tool}</span>`
                )
                .join("")}

        </div>

        <div class="modal-actions">

            <a
                href="${project.pdf}"
                target="_blank"
                class="btn btn-primary">

                <i class="fas fa-file-pdf"></i>
                Ver Case Study

            </a>

            <button
                class="btn btn-outline"
                onclick="closeUIUXModal()">

                Cerrar

            </button>

        </div>

    `;

    modal.classList.add("active");

    document.body.style.overflow = "hidden";
}

function closeUIUXModal() {

    document
        .getElementById("uiuxModal")
        .classList.remove("active");

    document.body.style.overflow = "";
}

/* ============================================
   FRONTEND VIEWER
   ============================================ */

function openFrontendModal(projectId) {

    const project =
        window.frontendProjects?.find(
            p => p.id === projectId
        );

    if (!project) return;

    currentFrontendProject = project;
    currentFile = "html";

    const viewer =
        document.getElementById("vscodeViewer");

    viewer.innerHTML = createViewerLayout(project);

    document
        .getElementById("frontendModal")
        .classList.add("active");

    document.body.style.overflow = "hidden";

    renderEditor("html");

    renderPreview();
}

function closeFrontendModal() {

    document
        .getElementById("frontendModal")
        .classList.remove("active");

    document.body.style.overflow = "";

    currentFrontendProject = null;
}

/* ============================================
   LAYOUT
   ============================================ */

function createViewerLayout(project) {

    return `

<div class="vscode-sidebar">

    <div class="vscode-sidebar-header">

        EXPLORER

    </div>

    <div class="vscode-file-list">

        ${createFileButton("html","index.html","html5")}
        ${createFileButton("css","styles.css","css3-alt")}
        ${createFileButton("js","app.js","js")}

    </div>

</div>

<div class="vscode-main">

    <div class="vscode-tabs">

        ${createTab("html","index.html")}
        ${createTab("css","styles.css")}
        ${createTab("js","app.js")}

    </div>

    <div
        class="vscode-editor"
        id="vscodeEditor">

    </div>

    <div class="vscode-toolbar">

        <span class="vscode-toolbar-title">
            ${project.name}
        </span>

        <div class="vscode-toolbar-actions">

            <button
                class="btn btn-glass btn-sm"
                onclick="copyCurrentCode()">

                <i class="fas fa-copy"></i>
                Copiar

            </button>

            <a
                href="${project.github}"
                target="_blank"
                class="btn btn-outline btn-sm">

                <i class="fab fa-github"></i>
                GitHub

            </a>

            <a
                href="${project.demo}"
                target="_blank"
                class="btn btn-primary btn-sm">

                Demo

            </a>

            <button
                class="btn btn-glass btn-sm"
                onclick="toggleFullscreen()">

                <i class="fas fa-expand"></i>

            </button>

        </div>

    </div>

</div>

<div class="vscode-preview">

    <iframe
        id="previewFrame"
        sandbox="allow-scripts">

    </iframe>

</div>

`;
}

function createFileButton(type,name,icon){

    return `

<div
class="vscode-file-item ${type==="html"?"active":""}"
data-file="${type}"
onclick="switchFile('${type}')">

<i class="fab fa-${icon}"></i>

${name}

</div>

`;
}

function createTab(type,name){

    return `

<div
class="vscode-tab ${type==="html"?"active":""}"
data-tab="${type}">

${name}

</div>

`;
}

/* ============================================
   FILE SWITCH
   ============================================ */

function switchFile(type){

    currentFile = type;

    document
        .querySelectorAll(".vscode-file-item")
        .forEach(item=>{

            item.classList.toggle(
                "active",
                item.dataset.file===type
            );

        });

    document
        .querySelectorAll(".vscode-tab")
        .forEach(tab=>{

            tab.classList.toggle(
                "active",
                tab.dataset.tab===type
            );

        });

    renderEditor(type);
}

function renderEditor(type){

    const editor =
        document.getElementById("vscodeEditor");

    const code =
        currentFrontendProject?.code?.[type]
        || "";

    editor.innerHTML =

        `<pre><code>${
            highlightSyntax(
                escapeHtml(code),
                type
            )
        }</code></pre>`;
}

/* ============================================
   SYNTAX HIGHLIGHTING
   ============================================ */

function highlightSyntax(code,type){

    if(type==="html"){

        return code

        .replace(
            /(&lt;\/?)([\w-]+)/g,
            '$1<span class="syntax-tag">$2</span>'
        )

        .replace(
            /([\w-]+)=/g,
            '<span class="syntax-attr">$1</span>='
        )

        .replace(
            /"([^"]*)"/g,
            '<span class="syntax-string">"$1"</span>'
        );

    }

    if(type==="css"){

        return code

        .replace(
            /([\w.#:-]+)\s*\{/g,
            '<span class="syntax-selector">$1</span>{'
        )

        .replace(
            /([\w-]+):/g,
            '<span class="syntax-property">$1</span>:'
        );

    }

    if(type==="js"){

        return code

        .replace(
            /\b(const|let|var|function|class|return|if|else|for|while|async|await|try|catch|new)\b/g,
            '<span class="syntax-keyword">$1</span>'
        )

        .replace(
            /"([^"]*)"/g,
            '<span class="syntax-string">"$1"</span>'
        )

        .replace(
            /'([^']*)'/g,
            "<span class='syntax-string'>'$1'</span>"
        )

        .replace(
            /\b(\d+)\b/g,
            '<span class="syntax-number">$1</span>'
        );

    }

    return code;
}

/* ============================================
   COPY CODE
   ============================================ */

async function copyCurrentCode(){

    try{

        const code =
            currentFrontendProject.code[currentFile];

        await navigator.clipboard.writeText(code);

        showViewerToast(
            "Código copiado"
        );

    }catch{

        showViewerToast(
            "No se pudo copiar"
        );

    }

}

/* ============================================
   PREVIEW
   ============================================ */

function renderPreview(){

    const frame =
        document.getElementById(
            "previewFrame"
        );

    if(!frame) return;

    const html =
        currentFrontendProject.code.html || "";

    const css =
        currentFrontendProject.code.css || "";

    const js =
        currentFrontendProject.code.js || "";

    frame.srcdoc = `

<!DOCTYPE html>

<html>

<head>

<style>

${css}

</style>

</head>

<body>

${html}

<script>

${js}

<\/script>

</body>

</html>

`;
}

/* ============================================
   FULLSCREEN
   ============================================ */

function toggleFullscreen(){

    const modal =
        document.querySelector(
            ".modal-frontend"
        );

    if(!document.fullscreenElement){

        modal.requestFullscreen();

    }else{

        document.exitFullscreen();

    }
}

/* ============================================
   HELPERS
   ============================================ */

function escapeHtml(text){

    const div =
        document.createElement("div");

    div.textContent = text;

    return div.innerHTML;
}

function showViewerToast(message){

    const toast =
        document.getElementById("toast");

    const toastMessage =
        document.getElementById("toastMessage");

    if(!toast || !toastMessage) return;

    toastMessage.textContent = message;

    toast.classList.add("show");

    setTimeout(()=>{

        toast.classList.remove("show");

    },2000);
}

/* ============================================
   EVENTS
   ============================================ */

document.addEventListener(
    "DOMContentLoaded",
    ()=>{

        document
            .getElementById("uiuxModalOverlay")
            ?.addEventListener(
                "click",
                closeUIUXModal
            );

        document
            .getElementById("uiuxModalClose")
            ?.addEventListener(
                "click",
                closeUIUXModal
            );

        document
            .getElementById("frontendModalOverlay")
            ?.addEventListener(
                "click",
                closeFrontendModal
            );

        document
            .getElementById("frontendModalClose")
            ?.addEventListener(
                "click",
                closeFrontendModal
            );

        document
            .addEventListener(
                "keydown",
                e => {

                    if(
                        e.key==="Escape"
                    ){

                        closeUIUXModal();
                        closeFrontendModal();

                    }

                }
            );

    }
);