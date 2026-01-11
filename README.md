Welcome to the official repository for the **Megatronix** landing page. This project represents the digital presence of the official technical club of **Meghanad Saha Institute of Technology (MSIT)**. 

The website is designed with a **Cyberpunk / Sci-Fi aesthetic**, featuring terminal-style loaders, neon accents, and glassmorphism effects to reflect the club's focus on innovation, robotics, and coding.

---

## 🚀 Key Features

### 1. Immersive UI/UX
* **Hero Section:** Animated entrance sequence with a "System Boot" theme.
* **Cyberpunk Aesthetic:** Dark mode interface with neon glowing text, orbital background animations, and glitch effects.
* **Smooth Navigation:** Sticky navbar with smooth scrolling to internal sections.

### 2. Club Domains Showcase
A visual pipeline displaying the five core pillars of the club:
* **🤖 Robotics:** Hardware and autonomous bot design.
* **💻 Coding:** Software development and competitive programming.
* **🎮 Gaming:** Game logic and E-sports.
* **⚡ Electronics:** IoT and embedded systems.
* **🌐 General:** PR, Content, Design, and Management (Operations).

### 3. Interactive Project Submission
* **Simulated Upload Zone:** A drag-and-drop interface for users to submit project abstracts (PDF/Images).
* **Preview Editor:** A modal window that simulates a file viewer.
* **Glassmorphism Border:** The preview window features a custom-designed layered white border with shadow depth (see *Design System* below).

### 4. Connection Hub
* **Contact Form:** A styled input form for inquiries.
* **Social Integration:** Direct link to the official Instagram handle `@megatronix_msit`.

---

## 🛠️ Tech Stack

* **HTML5:** Semantic structure.
* **CSS3:** Advanced animations, Flexbox/Grid, Glassmorphism, and CSS Variables for theming.
* **JavaScript (Vanilla):** DOM manipulation for the loader, file upload simulation, and modal interactions.

---

## 🎨 Design System Highlights

### The "White Device" Border
One of the key design features is the **Preview Page** border. Instead of a simple line, we used layered box shadows to create a realistic, high-end "card" or "device" look floating on the dark background.

**CSS Implementation:**
```css
#previewFrame {
    background-color: white;
    border-radius: 12px;
    /* Layered shadows create the "thick border" effect */
    box-shadow: 
        0 0 0 10px rgba(255, 255, 255, 0.85), /* Solid Inner Rim */
        0 0 0 20px rgba(255, 255, 255, 0.15), /* Glass Outer Rim */
        0 30px 60px rgba(0, 0, 0, 0.6);       /* Deep Drop Shadow */
}