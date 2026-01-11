// 1. SELECT ALL ELEMENTS AT THE TOP
const uploadZone = document.getElementById('uploadZone');
const fileInput = document.getElementById('fileInput');
const editorOverlay = document.getElementById('editorOverlay');
const editorIframe = document.getElementById('editorIframe');
const closeBtn = document.getElementById('closeEditor');
const contactForm = document.getElementById("contactForm");
const statusText = document.getElementById("formStatus");

// --- UPLOAD LOGIC ---

// Click to open file picker
uploadZone.addEventListener('click', () => fileInput.click());

// Keyboard activation (Accessibility)
uploadZone.addEventListener('keydown', e => { 
    if (e.key === 'Enter' || e.key === ' ') fileInput.click(); 
});

// Drag & Drop Handlers
uploadZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadZone.classList.add('glow');
});

uploadZone.addEventListener('dragleave', () => {
    uploadZone.classList.remove('glow');
});

uploadZone.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadZone.classList.remove('glow');
    const file = e.dataTransfer?.files[0];
    validateAndOpen(file);
});

// File Input Change Handler
fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    validateAndOpen(file);
});

// Validation and Trigger
function validateAndOpen(file) {
    if (!file) return;

    if (file.type === "application/pdf") {
        openEditor();
    } else {
        alert("Please upload a valid PDF file.");
        fileInput.value = ""; // Reset
    }
}

// --- IFRAME OVERLAY CONTROLS ---

function openEditor() {
    // Set the source to your editor page
    //editorIframe.src = "editor.html"; 
    
    // Show overlay and stop main page scrolling
    editorOverlay.style.display = "flex";
    document.body.classList.add('no-scroll');
}

closeBtn.addEventListener('click', () => {
    // Hide overlay
    editorOverlay.style.display = "none";
    // Clear iframe to stop resource usage
    editorIframe.src = ""; 
    // Re-enable scrolling
    document.body.classList.remove('no-scroll');
    // Reset input so the same file can be uploaded again if needed
    fileInput.value = ""; 
    
});

// --- CONTACT FORM ---

if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
        e.preventDefault();
        statusText.classList.remove("hidden");
        contactForm.reset();

        setTimeout(() => {
            statusText.classList.add("hidden");
        }, 3000);
    });
}

// --- ANIMATION ON SCROLL ---

const transformObserver = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
            }
        });
    },
    { threshold: 0.3 }
);

document.querySelectorAll(".transform-card").forEach(card => {
    transformObserver.observe(card);
});


// ... existing selectors ...
const deployBtn = document.getElementById('deployBtn');

// Add this to your existing code
deployBtn.addEventListener('click', () => {
    // 1. Visual feedback
    deployBtn.innerText = "Deploying...";
    deployBtn.style.opacity = "0.7";
    deployBtn.disabled = true;

    // 2. Simulated deployment delay
    setTimeout(() => {
        alert("🎉 Congratulations! Your Zapfolio is live at zapfolio.me/user123");
        deployBtn.innerText = "🚀 Deploy";
        deployBtn.style.opacity = "1";
        deployBtn.disabled = false;
    }, 2000);
});
