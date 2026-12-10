<div align="center">

# 🌐 Nirajd071.github.io

### **Personal Developer Portfolio & Zero-Build GitHub Pages Site for Niraj Kumar Das**

[![Live Site](https://img.shields.io/badge/Live-nirajd071.github.io-0A66C2?style=for-the-badge&logo=githubpages&logoColor=white)](https://nirajd071.github.io)
[![HTML5 + CSS3](https://img.shields.io/badge/Stack-HTML5%20%2B%20CSS3-E34F26?style=for-the-badge&logo=html5&logoColor=white)](index.html)
[![Zero Build](https://img.shields.io/badge/GitHub%20Pages-.nojekyll%20Static-0F766E?style=for-the-badge&logo=github&logoColor=white)](.nojekyll)
[![Sub-Route /dii/](https://img.shields.io/badge/Route-%2Fdii%2F%20Preserved-9333EA?style=for-the-badge)](dii/index.html)
[![GitHub Profile](https://img.shields.io/badge/Author-Nirajd071-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Nirajd071)

<p>
  <a href="#highlights">Highlights</a> •
  <a href="#architecture">Site Routing</a> •
  <a href="#preview">Local Preview</a> •
  <a href="#showcase">Portfolio Sections</a> •
  <a href="#structure">Structure</a> •
  <a href="#customize">Customization</a>
</p>

</div>

---

> [!IMPORTANT]
> **What This Repository Serves:** This repository powers **[nirajd071.github.io](https://nirajd071.github.io)** as a **zero-build, zero-dependency static GitHub Pages site**. The root [index.html](index.html) (`354` lines) renders Niraj Kumar Das's dark-theme developer portfolio, [.nojekyll](.nojekyll) bypasses Jekyll processing so all static paths deploy verbatim, and [dii/index.html](dii/index.html) preserves a standalone interactive micro-site under `/dii/`.

---

<a id="highlights"></a>

## 📊 At a Glance

<table>
  <tr>
    <td align="center" width="25%">
      <h3>⚡ Zero-Build Static</h3>
      <sub><b>Single-File Root Portfolio</b><br/>Pure HTML5 &amp; CSS3 in <code>index.html</code><br/>No bundler, Node, or Jekyll step</sub>
    </td>
    <td align="center" width="25%">
      <h3>🚀 6 Project Cards</h3>
      <sub><b>AI/ML &amp; Full-Stack Showcase</b><br/>TRIAGE, iec-plc-copilot, MachinexAI,<br/>TalentOS-AI, CampusAI-Hub &amp; SwarGAN</sub>
    </td>
    <td align="center" width="25%">
      <h3>🎨 Dark Responsive UI</h3>
      <sub><b>Sticky Nav &amp; CSS Grid</b><br/>Custom theme tokens (<code>#0b0f17</code> / <code>#38bdf8</code>)<br/>Fluid cards from mobile to desktop</sub>
    </td>
    <td align="center" width="25%">
      <h3>🎁 Preserved /dii/ Route</h3>
      <sub><b>Standalone Micro-Site</b><br/>Static assets under <code>dii/</code>, <code>boom/</code> &amp; <code>Boom/</code><br/>15 portraits, 15 cutouts &amp; 4 media files</sub>
    </td>
  </tr>
</table>

---

<a id="architecture"></a>

## 🧭 Site Architecture & Routing

GitHub Pages serves every directory directly from `main` without Jekyll transformation ([.nojekyll](.nojekyll)), routing the root domain to [index.html](index.html) and preserving the self-contained `/dii/` experience alongside its asset folders:

```mermaid
flowchart TD
    GHP["GitHub Pages Static Host - main branch with .nojekyll"]
    GHP --> ROOT["Root Route / - index.html Portfolio"]
    GHP --> DII["Sub-Route /dii/ - Standalone Tribute Micro-Site"]

    ROOT --> NAV["Sticky Header Nav - Brand and Section Anchors"]
    ROOT --> HERO["Hero Section - KPRIET Bio, Resume, GitHub, LinkedIn, Email"]
    ROOT --> PROJ["Projects Section - 6-Card CSS Grid Showcase"]
    ROOT --> EXP["Experience Section - Oasis Infobyte and KPRIET Timeline"]
    ROOT --> SKILLS["Skills Section - 4-Group Technical Skills Matrix"]
    ROOT --> CONTACT["Contact and Footer - Direct Contact CTAs"]

    DII --> DII_HTML["dii/index.html - Timeline, Gallery, Letter, Flip Cards and Surprise"]
    DII --> DII_MEDIA["Static Assets - pictures/, pictures_cutouts/ and music/"]
    DII --> DII_MIRROR["Route Mirrors - dii/boom/ and dii/Boom/"]
```

---

<a id="preview"></a>

## ⚡ Local Preview & Deployment

Because the site has zero build dependencies, any static HTTP server previews the exact production output locally:

```bash
git clone https://github.com/Nirajd071/Nirajd071.github.io.git
cd Nirajd071.github.io

# Serve the static root locally
python3 -m http.server 8080
```

- **Root Portfolio:** `http://localhost:8080/` ([index.html](index.html))
- **Preserved Sub-Route:** `http://localhost:8080/dii/` ([dii/index.html](dii/index.html))
- **Production URL:** [https://nirajd071.github.io](https://nirajd071.github.io) (deploys automatically from `main`)

> [!TIP]
> Keeping the empty [.nojekyll](.nojekyll) marker file at the repository root ensures GitHub Pages skips Jekyll entirely and serves HTML, CSS, JavaScript, images, and audio/video files verbatim.

---

<a id="showcase"></a>

## 🧩 Portfolio Sections & Route Details

| Section / Route | File / Anchor | Contents |
|---|---|---|
| **Sticky Navigation** | `<header>` in [index.html](index.html) | Translucent blurred top bar with anchor jumps (`#projects`, `#experience`, `#skills`, `#contact`) |
| **Hero & CTAs** | `.hero` in [index.html](index.html) | `B.Tech AI & Data Science · KPRIET '27 · CGPA 8.78` badge, focus summary, Resume PDF, GitHub, LinkedIn & Email buttons |
| **Featured Projects** | `#projects` in [index.html](index.html) | Responsive `auto-fit` card grid (`minmax(280px, 1fr)`) linking to 6 flagship repositories |
| **Experience & Education** | `#experience` in [index.html](index.html) | **Student Intern — Oasis Infobyte** *(Completed Jan 2025)* and **B.Tech AI & Data Science @ KPRIET** *(Expected 2027 · CGPA 8.78)* |
| **Technical Skills** | `#skills` in [index.html](index.html) | 4 categorized skill cards covering **Languages**, **AI / ML & GenAI**, **Backend & Databases**, and **Frontend & DevOps** |
| **Contact & Footer** | `#contact` & `<footer>` | Direct email (`nirajd071@gmail.com`), phone (`+91 7488446174`), LinkedIn, and GitHub links |
| **Preserved `/dii/` Site** | [dii/index.html](dii/index.html) | Standalone interactive tribute page with portrait gallery, handwritten letter, flip cards, promises & surprise reveal |

<details>
<summary><b>📋 View All 6 Featured Project Cards Rendered in index.html</b></summary>

| Card | Summary in [index.html](index.html) | Tags | Repository |
|---|---|---|---|
| **TRIAGE (HCAD-RAG)** | Gated evidence selection & context decoupling for clinical medical RAG using Entity–Relation–Modifier channels, SciSpacy NER, SapBERT + FAISS linking, and PrimeKG hyperedges | `Python` `RAG` `FAISS` `Chroma` `Clinical NLP` | [Nirajd071/TRIAGE](https://github.com/Nirajd071/TRIAGE) |
| **IEC PLC Copilot** | Multi-agent AI platform for automated IEC-61131-3 PLC code generation, 5-layer safety validation, automated debugging, and virtual simulation | `Python` `FastAPI` `ChromaDB` `PostgreSQL` `Docker` | [Nirajd071/iec-plc-copilot](https://github.com/Nirajd071/iec-plc-copilot) |
| **MachinexAI** | Predictive maintenance technician cockpit for CNC machines and 3D printers featuring real-time telemetry and diagnostics | `React` `TypeScript` `Vite` `FastAPI` `IoT` | [Nirajd071/MachinexAI](https://github.com/Nirajd071/MachinexAI) |
| **TalentOS-AI** | AI-powered talent acquisition SaaS automating resume parsing, candidate match scoring, proctored skill assessments, and hiring workflows | `React` `TypeScript` `Node.js` `MongoDB` `Docker` | [Nirajd071/TalentOS-AI](https://github.com/Nirajd071/TalentOS-AI) |
| **CampusAI-Hub** | Multilingual campus AI assistant supporting 12 language codes across a web chat interface, FastAPI NLP/NLLB microservices, and Telegram bot integration | `Python` `FastAPI` `NLLB` `Telegram Bot` | [Nirajd071/CampusAI-Hub](https://github.com/Nirajd071/CampusAI-Hub) |
| **SwarGANStudio** | Interactive singing-voice style transfer studio combining Demucs vocal separation, AutoVC timbre conversion, and mel-spectrogram analysis | `Python` `PyTorch` `Streamlit` `Audio ML` | [Nirajd071/SwarGANStudio](https://github.com/Nirajd071/SwarGANStudio) |

</details>

<details>
<summary><b>🎨 Design Tokens &amp; Preserved /dii/ Asset Breakdown</b></summary>

- **Root Portfolio CSS Theme (`:root` in [index.html](index.html)):**
  - `--bg`: `#0b0f17` · `--surface`: `#121826` · `--surface-hover`: `#172033` · `--border`: `#222d42`
  - `--text`: `#e6edf7` · `--muted`: `#94a3b8` · `--accent`: `#38bdf8` · `--accent-soft`: `rgba(56, 189, 248, 0.12)`
  - Layout container `max-width: 980px` with responsive card grid `repeat(auto-fit, minmax(280px, 1fr))` and system UI font stack.
- **Preserved `/dii/` Sub-Site ([dii/index.html](dii/index.html)):**
  - Self-contained `3,145`-line static page styled with Playfair Display, Plus Jakarta Sans, and Caveat fonts.
  - Asset directories: [dii/pictures](dii/pictures) (`15` portrait images), [dii/pictures_cutouts](dii/pictures_cutouts) (`15` transparent PNG cutouts), and [dii/music](dii/music) (`4` audio/video media files).
  - Includes route mirrors under [dii/boom/index.html](dii/boom/index.html) and [dii/Boom/index.html](dii/Boom/index.html) for case-insensitive path compatibility on GitHub Pages.

</details>

---

<a id="structure"></a>

## 📁 Repository Structure

<details>
<summary><b>🗂️ Expand Full Repository Tree (<code>Nirajd071.github.io/</code>)</b></summary>

```text
Nirajd071.github.io/
├── .nojekyll                      # Disables Jekyll build step on GitHub Pages
├── README.md                      # Repository documentation
├── index.html                     # Root developer portfolio (hero, projects, experience, skills, contact)
└── dii/                           # Preserved standalone tribute sub-site (/dii/)
    ├── index.html                 # Interactive page (timeline, portrait gallery, letter, flip cards, surprise)
    ├── music/                     # 4 audio/video media assets
    ├── pictures/                  # 15 gallery portrait images
    ├── pictures_cutouts/          # 15 cutout PNG portraits
    ├── boom/                      # Lowercase route mirror (index.html, music/, pictures_cutouts/)
    └── Boom/                      # Capitalized route mirror (index.html, music/, pictures_cutouts/)
```

</details>

---

<a id="customize"></a>

## 🛠️ Updating the Portfolio

All portfolio content lives directly inside [index.html](index.html):
1. **Theme & Layout:** Adjust `:root` CSS variables at the top of [index.html](index.html) (`--bg`, `--surface`, `--accent`, `--border`).
2. **Hero & CTAs:** Update the `.hero` badge, headline, summary paragraph, or Resume / profile URLs.
3. **Project Cards, Experience & Skills:** Add or edit `<article class="card">` blocks inside `#projects`, `.timeline-item` blocks inside `#experience`, or `.skill-box` items inside `#skills`.
4. **Verify Locally & Deploy:** Preview with `python3 -m http.server 8080`, verify all links and responsive layout, and push to `main` to publish on GitHub Pages.
