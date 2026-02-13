# PSD2 Open Banking — User Journey

[![Live Demo](https://img.shields.io/badge/Live%20Demo-🚀%20View%20Journey-6366F1?style=for-the-badge)](https://psd2-user-journey.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![PSD2](https://img.shields.io/badge/PSD2-Open%20Banking-10B981?style=for-the-badge)](https://www.berlin-group.org/)
[![License](https://img.shields.io/badge/License-MIT-F59E0B?style=for-the-badge)](LICENSE)

> **What happens when you tap "Link my bank account"?** — A step-by-step interactive guide to Open Banking for non-technical audiences. How your data moves, who protects it, and why you're always in control.

---

## 🎯 Why This Exists

PSD2 Open Banking is complex — consent lifecycles, Strong Customer Authentication, API specifications, regulatory frameworks. But the person at the center of it all is the **customer**, and they deserve to understand what happens to their data in plain English.

This project translates the technical complexity of a PSD2 implementation into an accessible, visual user journey that any stakeholder — product leaders, designers, compliance teams, or customers themselves — can immediately understand.

**Companion to**: [PSD2 Compliance Dashboard](https://psd2-compliance-dashboard.vercel.app) (technical implementation view)

---

## 🖥️ Live Demo

**🔗 [psd2-user-journey.vercel.app](https://psd2-user-journey.vercel.app)**

---

## 📖 What's Inside

### Four Players

Every Open Banking interaction involves four parties. The page introduces each role and dynamically highlights who's active at every step of the journey:

| Player | Role | Responsibility |
|--------|------|----------------|
| **👤 You** | The Customer | Decides who gets access, for how long, and can revoke at any time |
| **📱 The App** | Third-Party Provider (TPP) | Fintech app requesting access — with your permission |
| **🏦 Your Bank** | ASPSP | Protects your data, handles authentication, only shares what you approve |
| **⚖️ The Regulator** | EU Financial Authorities | Sets the rules — consent limits, SCA requirements, data access rights |

### 6-Step Interactive Journey

| Step | Phase | What Happens |
|------|-------|-------------|
| 1 | **You Decide** | You tap "Link my bank account" — the app sends a formal consent request to your bank |
| 2 | **Your Bank Steps In** | You're redirected to your bank's own login — the app never sees your password |
| 3 | **Proving It's You** | Strong Customer Authentication — two-factor verification required by law |
| 4 | **Permission Granted** | Consent created with clear limits: what data, 90-day expiry, revocable anytime |
| 5 | **Data Flows Securely** | The app reads data via secure tokens — never your login credentials |
| 6 | **You Stay in Control** | Revoke, renew, or let it expire — the power is always yours |

### Simple / Technical Toggle

Every step has two views:

- **Simple**: Plain-English scenarios anyone can understand
- **Technical**: The API calls, OAuth2 flows, and PSD2 requirements behind each step

### Six Protection Guarantees

| Protection | Why It Matters |
|-----------|---------------|
| 🔑 Password stays with your bank | Apps never see your banking credentials |
| 🛡️ Two-factor auth is mandatory | Every sensitive action requires two proofs of identity |
| ⏱️ Access expires automatically | Consent caps at 90 days maximum |
| ✋ Instant revocation | One tap and the connection is severed |
| 👁️ Scope-limited access | Apps can only see what you specifically approved |
| 📜 Apps are licensed and verified | Only regulated, certified companies can request access |

### PSD2 Explainer & FAQ

Answers the questions non-technical stakeholders actually ask: What is PSD2? Does it apply outside Europe? What are Berlin Group APIs? Is my data sold?

---

## 🏗️ Design Philosophy

This project deliberately contrasts with the [technical compliance dashboard](https://psd2-compliance-dashboard.vercel.app):

| Aspect | Technical Dashboard | User Journey |
|--------|-------------------|--------------|
| **Audience** | Engineers, PMs, compliance teams | Customers, stakeholders, leadership |
| **Aesthetic** | Dark, data-dense, monospace | Warm, editorial, serif typography |
| **Language** | API endpoints, SCA protocols | Plain English, relatable scenarios |
| **Goal** | Track implementation progress | Build understanding and trust |

Together, they demonstrate the ability to communicate the same complex regulatory program to completely different audiences — a critical product management skill.

---

## 🛠️ Technical Stack

| Layer | Technology |
|-------|------------|
| **Framework** | Next.js 15 (App Router) |
| **Language** | JavaScript (React) |
| **Typography** | Outfit + Source Serif 4 |
| **Animations** | Intersection Observer, CSS transitions |
| **Styling** | Inline CSS with CSS variables |
| **Deployment** | Vercel (Production) |

---

## 🚀 Quick Start

```bash
# Clone the repository
git clone https://github.com/Abayommy/psd2-user-journey.git

# Navigate to project
cd psd2-user-journey

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the journey.

---

## 💼 Skills Demonstrated

- **User-Centric Communication**: Translating complex regulatory and technical concepts into accessible, engaging narratives
- **Product Storytelling**: End-to-end user journey mapping from customer action to data flow
- **Stakeholder Management**: Creating artifacts that serve non-technical audiences (leadership, compliance, customers)
- **Regulatory Knowledge**: PSD2, SCA, consent lifecycle, Berlin Group standards — explained for any audience
- **Design Thinking**: Deliberately contrasting aesthetic and language choices to match audience needs
- **Frontend Development**: React, scroll-triggered animations, interactive state management, responsive design

---

## 👤 About

**Abayomi Ajayi** — Senior Technical Product Manager

11+ years in financial services | PSD2 & Open Banking | API Platform Strategy | Treasury Modernization

- 🔗 [LinkedIn](http://linkedin.com/in/abayomi-a-5a77431b4)
- 💻 [GitHub](https://github.com/Abayommy)
- 🌐 [Portfolio](https://corebank-demo.vercel.app/)

---

## 📂 Related Projects

| Project | Description | Link |
|---------|-------------|------|
| **PSD2 Compliance Dashboard** | Technical compliance monitoring — 13 Berlin Group endpoints, SCA flows, regulatory matrix | [Live Demo](https://psd2-compliance-dashboard.vercel.app) |
| **CoreBank Payment Gateway** | Enterprise payment platform with interactive wire transfer simulation | [Live Demo](https://corebank-demo.vercel.app) |
| **Open Banking Consent Hub** | PSD2 consent management simulator with PSP, AIS, PIS flows | [GitHub](https://github.com/Abayommy/open-banking-consent-hub) |
| **S/4HANA Migration Dashboard** | Enterprise migration readiness assessment tool | [GitHub](https://github.com/Abayommy/s4hana-migration-dashboard) |

---

⭐ **If this project shows the kind of stakeholder communication and product thinking you're looking for, please star the repository!**

> *The best product managers don't just build — they translate. This project demonstrates the ability to take a complex PSD2 Open Banking implementation and make it understandable for any audience.*
