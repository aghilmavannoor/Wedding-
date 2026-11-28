# 💍 The Royal Wedding Celebration — Bespoke Luxury Edition
### Irfan Hameed & Fathima Finu M K

A completely original, high-fashion editorial digital wedding invitation website crafted with natural animated hands opening the invitation, realistic 3D paper unfolding kinematics, Islamic architectural mihrab frames, and celebratory soundscapes.

---

## ✨ Features & Highlights

### 1. 💌 Realistic Hands Opening & 3D Paper Unfolding Kinematics (GSAP 3)
- **Natural Anatomical Hands**:
  - **Left Hand**: Regal embroidered silk sleeve with gold filigree and bridal gold bangles supporting the envelope base.
  - **Right Hand**: Elegant wrist bracelet and gold ring with articulated fingers poised to unseal the card.
  - **Idle State**: Subtle organic breathing and hovering physics while awaiting guest interaction.
- **Natural Opening Motion Choreography**:
  1. **Touch / Click Interaction**: Guest taps anywhere on the envelope or the golden wax seal (`I&F`).
  2. **Unsealing**: Right hand glides to the wax seal; fingers press and crack the seal with a chime and celebration sparkles.
  3. **Peeling the Flap**: Right hand lifts the envelope flap in 3D (`rotateX: 180°`), revealing the royal burgundy interior with golden arabesque silk liner.
  4. **Extracting the Card**: Right hand dips into the pocket and pulls the invitation card upward.
  5. **Realistic 3D Paper Unfolding**: As the card emerges, its top flap unfolds upward and bottom flap unfolds downward in 3D perspective, expanding into the full imperial decree!
  6. **Golden Illumination**: Metallic gold foil light sweep across the couple's names (*Irfan Hameed & Fathima Finu*).
  7. **Parting Hands**: Both hands gracefully glide outward to present the invitation to the guest.
  8. **Seamless Dissolve**: The scene smoothly transitions into the main wedding celebration website.

### 2. 🏛️ Main Website Experience (Completely Original Design & Layout)
- **Zero Reference Animations**: No car moving animation, no character join animation with floating love symbols.
- **Grand Hero Proclamation**:
  - Islamic Mihrab arch frame featuring the couple's portrait (`couple.png`) with ambient vignette and subtle lighting.
  - Imperial monogram medallion (`I ❖ F`).
  - Staggered typography reveals with gold foil sweep.
  - Tappable couple names to release celebratory confetti.
- **The Sacred Covenant**:
  - Gilded museum manuscript tablet with Islamic arch crown and gold corner cartouches.
  - Radiant Bismillah calligraphy (`bismi.png`) with animated golden halo.
  - *Surah Ar-Rum (30:21)* in Arabic calligraphy and English translation: *“And He has put love and mercy between your hearts.”*
  - Sacred marriage dua with interactive *Aameen* badge.
- **Lineage Decree (The Two Families)**:
  - Heraldic proclamation tablets honoring the groom's parents (**Mr. Shahul Hameed & Mrs. Asya Hameed**) and bride's parents (**Mr. Ashraf M K & Mrs. Hajara M K**), united by an interlocking infinity bond seal.
- **Editorial Portrait Gallery**:
  - High-fashion portrait cards for Groom Irfan (`cp1.png`), Bride Finu (`cp2.png`), and the Couple (`couple.png`) in gilded arch frames.
- **Royal Calendar Tablet & Save The Date**:
  - Bespoke architectural calendar tablet for **January 2027**.
  - **Thursday, 14th January 2027** highlighted with an active gold sunburst ring.
  - **1-Click Add to Google Calendar** (pre-filled with dates, location, and ceremony details).
  - **Apple / Outlook (`.ics`) instant download**.
- **The Sacred Chronometer**:
  - 4 octagonal dials for Days, Hours, Minutes, and Seconds with real-time countdown to January 14, 2027 at 11:00 AM IST.
- **Venue Location & Navigation Pass**:
  - Official venue pass for **Meruzila Convention Center, Elettil, Kozhikode, Kerala**.
  - 1-Click **Google Maps navigation**, **Apple Maps**, and **Copy Address** button with toast feedback.
- **Family Gratitude & Closing Crest**:
  - Imperial gold wreath crest with *I & F* monogram and heartfelt family compliments.
  - 1-Click **WhatsApp Share** button with pre-filled royal invitation message.

### 3. 🌸 Ambient Starlight & Rose Petals Canvas
- HTML5 Canvas particle system with drifting blush petals and interactive cursor/touch sparkle trails.

### 4. 🎵 Floating Music Controller & Audio Engine
- Rotating mini vinyl disc and dancing equalizer soundwave bars.
- Auto-pause on tab switch and resume on return.
- Web Audio API synthesizer for tactile chimes.

---

## 🚀 How to Run & Preview

The server is currently running live:
- **Local URL**: `http://localhost:8000`

To restart manually if needed:
```bash
python -m http.server -d "C:\Users\aghil\.gemini\antigravity\scratch\wedding-invitation" 8000
```
Then open `http://localhost:8000` in any web browser.

---

## 🎨 File Structure
```
wedding-invitation/
├── index.html        # Clean, modern semantic HTML structure
├── style.css         # Luxury editorial styling, 3D paper unfold, typography & responsive layouts
├── script.js         # GSAP 3 kinematics, 3D paper unfolding, particles, countdown & calendar engines
├── assets/           # High-resolution media, music, and images
│   ├── couple.png
│   ├── cp1.png
│   ├── cp2.png
│   ├── bismi.png
│   ├── music1.mp3
│   └── a1.png
└── README.md
```
