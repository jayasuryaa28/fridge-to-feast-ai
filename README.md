<p align="center">
  <img src="./public/icons/logo.png" alt="Fridge to Feast Logo" width="120" style="border-radius: 24px;" />
</p>

<h1 align="center">Fridge to Feast</h1>

<p align="center">
  <strong>Pick what's in your fridge and discover 1,010,558+ Indian, Tamil & World recipes — offline-ready, mobile-first, with EN / தமிழ் / Tanglish support.</strong>
</p>

<p align="center">
  <a href="https://fridge-to-feast-ai.pages.dev">
    <img src="https://img.shields.io/badge/Live%20Web%20App-fridge--to--feast--ai.pages.dev-C95B12?style=for-the-badge" alt="Live Web App" />
  </a>
  <a href="https://github.com/jayasuryaa28/fridge-to-feast-ai/raw/main/Fridge-to-Feast.apk">
    <img src="https://img.shields.io/badge/Download%20Android%20APK-Fridge--to--Feast.apk-2B6E4C?style=for-the-badge&logo=android&logoColor=white" alt="Download Android APK" />
  </a>
</p>

---

## Live Links

- **Live Website (Cloudflare Pages):** https://fridge-to-feast-ai.pages.dev
- **Direct Android APK Download:** [Fridge-to-Feast.apk](https://github.com/jayasuryaa28/fridge-to-feast-ai/raw/main/Fridge-to-Feast.apk)

---

## Key Features

- **1,010,558+ Recipes Across Indian & World Cuisines**
  - **558 hand-crafted regional recipes** (Tamil Classics, Bachelor 1-Pot, Pan-Indian Comfort, Healthy, Snacks, Chutneys & Coolers)
  - **10,000 localized regional Indian/Tamil variations**
  - **100,000 World Cuisine dishes** (Chinese, Japanese, Korean, Thai, Italian, French, Spanish, Greek, Mexican, American, Turkish, Lebanese & more)
  - **100,000 Everyday & Fusion themes** (10-Min, One-Pot, Air-Fryer, High-Protein, Zero-Oil, Lunchbox, Street-Cart, Grandma's Classic, Temple-Style & more)
  - **800,000 Regional Master combinations** (South Indian, North Indian, Bengali, Kolkata, Kashmiri, Gujarati, Goan, Chinese, Japanese, American, etc.)
- **3 Languages Built-In:** Instant switcher for **English (`EN`)**, **Tamil (`தமிழ்`)**, and **Tanglish** — covering UI labels, recipe titles, and cooking steps.
- **Smart Fridge Matching:** Understands English, Tamil, and Hindi ingredient synonyms (`vengayam`, `pyaz`, `thakkali`, `dhania`, `karuveppilai`), assumes basic pantry staples, credits substitutions, and highlights **`Ready Now · 100%`** and **`1 item away!`**.
- **Dedicated Homemade Masalas Section:** 16 essential Indian, Tamil & World spice blend guides (*Sambar Podi, Rasam Podi, Idli Milagai Podi, Chettinad Masala, Kulambu Milagai Thool, Garam Masala, Biryani Masala, Chaat Masala, Pav Bhaji, Tandoori, Fish Fry, Chinese 5-Spice, Italian Herbs, Taco Seasoning, Peri-Peri, Shawarma Mix*) with full interactive **Step Mode**.
- **Cuisine-Specific Minute-by-Minute Cook Mode:** Exact order of steps (*FIRST 0 min → After 30s → After 1 min → LOW FLAME masala rule → doneness check → off-heat finish*), inline clickable timers with sound + vibration, and **Screen Wake Lock**.
- **Serving Scaler & WhatsApp Share:** Scales quantities (`1×–8×`) with kitchen fraction rounding (`¼`, `½`, `¾`) and shares shopping lists or full recipes with `#recipe/<id>` deep links.
- **Mobile-First & Offline-Ready:** Designed for `390×844` thumb-zone navigation, light & dark modes, and local `localStorage` persistence — zero login required.

---

## Tech Stack

- **Frontend:** React 19, TypeScript, Vite 6, Tailwind CSS v4, Lucide Icons
- **Android APK:** Capacitor 8 (native offline WebView bundle)
- **Hosting:** Cloudflare Pages (`base: './'`)

---

## Local Development

```bash
npm install
npm run dev
```

### Production Build

```bash
npm run typecheck
npm run build
```

### Deploy to Cloudflare Pages

- **Build command:** `npm run build`
- **Output directory:** `dist`

---

## Author

Built by **JAYASURYA.ERA** (`@jayasurya.era`)  
Need a custom web or AI app? → [WhatsApp +91 9042489937](https://wa.me/919042489937)
