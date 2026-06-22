# TextBuddy — Software Documentation

> An AI texting-practice companion for twice-exceptional (2e) individuals.

**Repository:** [`text-buddy-2e`](https://github.com/Monametsi-s/text-buddy-2e)  
**Type:** AI-assisted web application  
**Status:** Complete / functional

---

## 1. Overview

TextBuddy is a judgment-free AI companion that helps twice-exceptional (2e) and neurodivergent users practice texting conversations, interpret social nuance, and build communication confidence. It combines AI conversation practice with real-time guidance (tone analysis, context explanation, response suggestions, timing coaching) and structured learning modules and scenarios.

## 2. System Architecture

The diagram below shows the high-level architecture and how data flows between layers. It renders automatically on GitHub (Mermaid) and is also committed as a vector image ([`architecture.svg`](architecture.svg)).

```mermaid
flowchart TD
    subgraph L0["Client (User)"]
    direction LR
        L0_0["Chat practice UI"]
    end
    subgraph L1["Application Layer"]
    direction LR
        L1_0["Persona manager"]
        L1_1["Scenario engine"]
        L1_2["Learning modules"]
    end
    subgraph L2["Guidance Services"]
    direction LR
        L2_0["Tone analyzer"]
        L2_1["Context explainer"]
        L2_2["Response suggester"]
        L2_3["Timing coach"]
    end
    subgraph L3["AI Provider"]
    direction LR
        L3_0["LLM conversation API"]
    end
    subgraph L4["Profile / State"]
    direction LR
        L4_0["User preferences & progress"]
    end
    L0 --> L1
    L1 --> L2
    L2 --> L3
    L3 --> L4
```

<p align="center"><img src="architecture.svg" alt="Architecture diagram" width="760"></p>

### 2.1 Component responsibilities

| Layer | Responsibility |
|---|---|
| **Client** | Chat-style UI for practising conversations. |
| **Application layer** | Manages AI personas, practice scenarios, and learning modules. |
| **Guidance services** | Real-time tone, context, response, and timing coaching. |
| **AI provider** | A large language model that powers the conversational partner. |
| **Profile / state** | Stores user communication preferences and progress. |

## 3. Technology Stack

| Area | Technology |
|---|---|
| Frontend | JavaScript (React/Next.js) |
| AI | LLM conversation API |
| State/Storage | Local profile state |

## 4. Assumed User Requirements

_These requirements are inferred from the project's purpose and feature set; they document the intended behaviour rather than a formally agreed specification._

### 4.1 Functional requirements

- **FR-01** — Offer multiple AI personas with different communication styles and difficulty.
- **FR-02** — Let users practise realistic scenarios (making plans, declining, boundaries, conflict, etc.).
- **FR-03** — Explain tone, implicit social cues, and suggested responses in real time.
- **FR-04** — Provide learning modules on emoji, sarcasm, read receipts, and group dynamics.
- **FR-05** — Adapt to the user's stated communication preferences.

### 4.2 Representative user stories

- As a 2e user, I want a safe space to practise texting without fear of judgment.
- As a user, I want explanations of what a message really implies socially.
- As a user, I want options for how to reply, with the trade-offs explained.

### 4.3 Non-functional requirements

- Conversations involve personal content, so privacy must be respected and documented.
- Guidance must be supportive and non-clinical in tone.
- AI responses should be reasonably fast.

## 5. Assumed System Requirements

### 5.1 End-user (runtime) requirements

- A modern desktop or mobile web browser (latest Chrome, Edge, Firefox, or Safari) with JavaScript enabled.
- A stable internet connection for the initial page load.

### 5.2 Server / hosting requirements

- A host able to proxy LLM API calls without exposing keys to the client (recommended).

### 5.3 External services & API keys

- An LLM provider API key (e.g. OpenAI/Gemini/Anthropic).

### 5.4 Developer / build requirements

- Node.js 18+ and npm (or yarn/pnpm).
- Git for cloning the repository.
- A code editor such as VS Code (recommended).
- `.env` with the chosen LLM provider key.

## 6. Data Model

User profile state captures communication preferences, chosen personas, completed scenarios, and progress; conversation transcripts are kept only as needed for the session.

## 7. Setup & Installation

```bash
git clone https://github.com/Monametsi-s/text-buddy-2e.git
cd text-buddy-2e
npm install
# add .env with your LLM provider API key
npm run dev
```

## 8. Assumptions & Future Considerations

- Document the AI provider setup and a clear privacy policy.
- Add a sample conversation to the README.
- Add accessibility options (font size, reduced motion).

---

<sub>This document was generated as part of a portfolio-wide documentation pass. User and system requirements are **assumed** from the codebase, README, and project intent, and should be validated against real product goals before being treated as authoritative.</sub>
