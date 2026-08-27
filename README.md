# PROBLEM2PROJECT
> **Tagline**: *"From real-world problems to verified impact."*

**Smart India Hackathon 2026 Prototype**  
**Problem Statement ID**: `26043` — *"A digital platform to crowdsource societal challenges and facilitate collaborative problem solving through universities and industry partnerships."*

---

## 🌟 Executive Overview

**PROBLEM2PROJECT** is an AI-powered Problem-to-Impact civic intelligence ecosystem that moves far beyond generic hackathon boards and simple problem-posting forms. It bridges the gap between rural citizens, student engineering teams, domain scientists, NGOs, and industrial sponsors through **9 core innovation engines**:

1. **AI Adaptive Problem Interview**: Conducts conversational interviews to transform colloquial citizen problem statements into structured engineering specifications.
2. **Problem DNA Engine**: Builds an 11-dimension visual intelligence dossier with capability radars, root-cause hypotheses, and completeness scoring.
3. **Similar Problem & Solution Memory Graph**: Analyzes historical attempts, conducts failure post-mortems, and synthesizes "Lessons for Your Team" so teams never repeat past errors.
4. **Dynamic Team Genome**: Balances cross-university student teams with hydrology domain mentors, grassroots NGOs, and industrial sponsors.
5. **Project Survival Predictor**: Algorithmic 10-factor health diagnostic engine alerting teams before abandonment occurs (Flagship Score: 68/100 AT RISK).
6. **AI Prescriptive Intervention Engine**: 1-click rescue center dispatching mentor reviews, Panchayat testbed MOUs, and industrial sandbox grants (Simulated Score Elevation: 68 → 84).
7. **Project Continuity Vault**: "Project does not die — Team changes, Knowledge continues." Preserves CAD designs, PCB firmware, and sensor datasets for seamless successor adoption.
8. **Impact Proof Engine & Digital Impact Passports**: 4-Tier cryptographic verification replacing self-reported claims with audited sensor telemetry, QR-verifiable certificates, and government signatures.
9. **University & Industry Collaboration Hub**: AI reasoning cards explaining *why* industrial partners (e.g. AquaTech Solutions, GreenGrid) and universities (REC, IIT Madras, Anna University) are matched.

---

## 👥 Multi-Stakeholder Demo Personas

Test the application instantly using the **Role Switcher** in the top navigation bar:

| Role | Demo User | Perspective & Workflow |
| :--- | :--- | :--- |
| **Citizen / Community** | **Priya Raman** | Panchayat council member; submits colloquial water shortage problem, answers adaptive questions, tracks hamlet impact. |
| **Student Engineer Lead** | **Arjun Kumar** (REC) | Edge AI engineer; checks Team Genome gaps, analyzes Survival Predictor, and adopts heritage projects. |
| **Student IoT Designer** | **Meera Iyer** (REC) | Hardware hacker; develops LoRa solar nodes and verifies sensor telemetry. |
| **Student Full-Stack** | **Rahul Sharma** (REC) | Systems developer; monitors dashboard telemetry and cloud ingestion. |
| **University Coordinator** | **Dr. Anitha K.** | Dean of Innovation (REC); oversees multi-disciplinary student teams and signs verified Impact Passports. |
| **Industry Partner** | **AquaTech Solutions** | R&D Director (Ramesh Varma); grants testbed access, industrial IP68 sensors, and pilot funding. |
| **Domain Mentor** | **Dr. Suresh Kumar** | Senior Hydrologist (IIT Madras); provides aquifer drawdown review and audits sensor placement. |
| **SIH Administrator** | **National Admin Cell** | MoE Innovation Cell oversight; moderates challenges, detects semantic duplicates, and tracks platform survival rates. |

---

## 🧭 Flagship Evaluator Demo Scenario (Step-by-Step)

1. **Citizen Submits Challenge**:
   - Navigate to `/problem-interview`.
   - Read or enter: *"Every summer our village faces a serious water shortage. People have to travel long distances to collect water."*
   - Answer AI follow-up questions on population (2,400 people), seasonality (summer peak), existing infrastructure (overhead tanks/borewells), and power cuts (4-hour daily outages).
   - Watch the **Live Problem DNA Card** on the right adapt in real time with an 88% completeness score!
   - Click **"Generate Problem DNA Dossier"**.

2. **Inspect Problem DNA & Solution Memory**:
   - Navigate to `/problem-dna/prob-water-kanchipuram` to view the 11-dimension visual intelligence dossier and Capability Radar.
   - Navigate to `/solution-memory` to explore the **Solution Memory Graph**; inspect why the 2024 student attempt failed (battery exhaustion & sensor corrosion) and read **"Lessons for Your Team"**.

3. **Analyze Team Genome & Recruit Candidates**:
   - Navigate to `/team-genome` to view the side-by-side Genome Comparison (Required vs Current).
   - Review the **Capability Gaps Alert** (Missing Domain Hydrologist, Field Access, and Industry Sponsor).
   - Click **"Build Recommended Team"** to recruit Dr. Suresh Kumar, Priya Raman, and AquaTech Solutions.

4. **Predict Survival & Execute Interventions**:
   - Navigate to `/survival-predictor` to inspect the project health gauge (**Score: 68 / 100 — AT RISK**).
   - Read the AI explanation identifying missing industrial sensor backing and Panchayat testbed agreement.
   - Click **"Generate Recovery Plan"** (Forecasting 68 → 84 elevation).
   - Navigate to `/intervention-center` and click **"Apply Recommendation"** or **"Apply All Interventions"**.
   - Notice the instant toast notification and score upgrade to **84 / 100 (STABLE & RESILIENT)**!

5. **Adopt Heritage Project from Continuity Vault**:
   - Navigate to `/continuity-vault` to inspect the 2024 abandoned build (65% complete).
   - View the **"What You Are Inheriting"** checklist (CAD models, KiCad PCB, 180-day telemetry CSV).
   - Click **"Adopt Project"** (88% Compatibility Match) to instantiate an active Phase 2 project.

6. **Verify Real-World Impact & Inspect Digital Passport**:
   - Navigate to `/impact-passports`.
   - Inspect the cryptographic **Digital Impact Passport** (#P2P-IMP-2026-TN-00892) certifying **18.4% water wastage reduction**, **1,240 beneficiaries**, and a **90-day continuous pilot**.
   - Click **"Submit Verification Evidence"** to upload new telemetry and observe real-time cryptographic seal issuance.

---

## 🛠️ Technology Stack

- **Framework**: Next.js 15+ (App Router)
- **Language**: TypeScript (Strict Mode)
- **Styling**: Tailwind CSS v4 + Vanilla CSS Tokens + Glassmorphism
- **UI Components**: shadcn/ui + Lucide React Icons
- **Data Visualizations**: Recharts (Radar, Bar, Line)
- **State Management**: Zustand (with local zero-config persistence)
- **Database & ORM**: PostgreSQL + Prisma ORM (20+ Models defined in `prisma/schema.prisma`)
- **AI Intelligence**: Pluggable LLM abstraction layer with deterministic heuristic fallback + OpenAI/Gemini support.

---

## 🚀 Setup & Local Execution

### Prerequisites
- Node.js 18+ or 20+
- npm or pnpm

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

### 3. Open in Browser
Visit **[http://localhost:3000](http://localhost:3000)** to experience the platform!

---

## 🔒 Environment Configuration (`.env.example`)

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/problem2project?schema=public"
OPENAI_API_KEY=""
GEMINI_API_KEY=""
NEXT_PUBLIC_APP_NAME="PROBLEM2PROJECT"
NEXT_PUBLIC_SIH_PROBLEM_ID="26043"
```
*(Note: Database and API keys are completely optional for the prototype demo; zero-config in-memory persistence and smart heuristics are active out-of-the-box!)*
