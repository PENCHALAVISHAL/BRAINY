# Brainy Mentor App

Absolutely! Here is a **polished and professional README** suitable for your project, based on a full understanding of its structure, purpose, and how its services (NLP-powered features) work. You can copy this directly into your project.

---

# Brainy Mentor App

**Your Personalized Smart Study Platform**

---

##  Overview

Brainy Mentor App is an AI-powered, full-stack study platform crafted to help learners achieve more with less effort. It brings together state-of-the-art Natural Language Processing (NLP) tools for generating questions from notes, summarizing materials, planning study schedules, answering complex queries, and chatting with a supportive AI StudyBuddy. 

All NLP intelligence is powered by cloud-based large language models (LLMs) that you can configure for your organization or context.

---

##  Features

- **Question Generator:** Automatically generate practice questions from your own study material or notes.
- **Smart Summarizer:** Create concise, easy-to-review summaries from textbook chapters, research papers, or class notes.
- **QA Assistant:** Get accurate answers based only on your provided content—great for self-testing and assignments.
- **Study Plan Generator:** Build custom, actionable study plans tailored to your goals and timeline.
- **AI StudyBuddy Chat:** Chat with an encouraging AI assistant for productivity advice, motivation, and focus.

---

## 🏛️ Architecture & Services

### **Frontend**
- **Built using:** React, TypeScript, Tailwind CSS, and shadcn-ui components.
- **Location:** `/src/`
- **Pages:**
  - `Index.tsx`: Welcome page and navigation hub.
  - `QuestionGenerator.tsx`: Generate new questions.
  - `Summarizer.tsx`: Summarize study material.
  - `QAAssistant.tsx`: Ask questions about your content.
  - `StudyPlan.tsx`: Personalized plan builder.
  - `Chat.tsx`: AI StudyBuddy interface.

### **Backend (API Services)**
- **Serverless Functions:** Deployed via [Supabase Edge Functions](https://supabase.com/docs/guides/functions), **Deno runtime**.
- **Location:** `/supabase/functions/`
- **API Endpoints:** Each function is responsible for a core feature and accepts POST requests with relevant data. All are ready for CORS and use best practices for JSON responses.
    - `/answer-question/`: Accepts `context` and `question`, returns an AI-generated answer based on context only.
    - `/chat-assistant/`: Conversational endpoint for StudyBuddy chat.
    - `/generate-questions/`: Accepts study text, returns a set of practice questions.
    - `/generate-study-plan/`: Creates a custom study schedule based on goals and timeframe.
    - `/summarize-text/`: Produces a multi-sentence summary and bullet-point key facts from educational material.
- **AI Model:** Configurable (examples reference `google/gemini-2.5-flash`, but you can connect to any API: OpenAI, Gemini, Claude, etc.)

### **Integrations**
- **Supabase:** For backend function hosting and optional database/auth features (can be easily extended).
- **Pluggable AI:** All backend endpoints are model-agnostic; switch out LLM providers as you prefer.

---

## 🛠️ Getting Started

### **Requirements**
- Node.js v18+ and npm
- Optional: Supabase account (for deployment of serverless functions)

### **Quick Start**

```bash
git clone https://github.com/YOUR-USERNAME/brainy-mentor-app.git
cd brainy-mentor-app-main
npm install
npm run dev
```
- Visit `http://localhost:5173` to interact with the app.

### **Configuration**

- **API Keys:** Set your desired AI provider's API key(s) in the environment for each supabase function.
- **Model Selection:** Adjust the `model` value or API payload in `/supabase/functions/` as needed.

---

## 💡 How It Works

1. **User interacts with the Frontend** (enters notes, asks questions, requests summaries, etc.).
2. **Frontend makes a POST API call** to the relevant Supabase Edge Function.
3. **Backend function formats the request** for the NLP service (AI model of choice) and sends it.
4. **AI model returns a result** (generated text, summary, questions, etc.).
5. **Backend processes and returns the result** as a clean JSON response.
6. **Frontend displays the AI-powered output**—ready to use.

---

## 🤖 About NLP in This Project

- **All intelligence is delivered by the AI model(s)** you configure via cloud API.
- **No models are trained directly** in this repo; it is a platform to harness best-in-class NLP via API.
- **Supports any generative LLM** (OpenAI GPT, Gemini, Claude, LLaMA, etc.), as long as it delivers the expected capabilities.

---

## 🧪 Customization & Extending

- Swap in different models by adjusting just one line in each backend service.
- Add new edge functions for more AI-powered features (MCQ scoring, flashcard creation, etc.).
- Integrate authentication, user dashboards, or analytics via Supabase.

---

## 📦 Project Structure

```
brainy-mentor-app-main/
  └─ src/                 # Frontend source (React, UI)
  └─ supabase/
      └─ functions/       # Serverless NLP-powered endpoints
          └─ .../         # (One service/feature per folder)
  └─ public/              # Static files
  └─ package.json         # App dependencies
  └─ tailwind.config.ts   # UI styling config
  └─ README.md            # Project documentation (you are here)
```

---

## 📈 Evaluation & Metrics

- Metrics like F1, precision, recall, and accuracy apply to the **AI backend model** you use. Connect a high-quality model to ensure the best output.
- You can run your own evaluations by preparing datasets and scoring the model’s outputs according to your requirements.

---

## 🤝 Contributing

1. Fork this repository
2. Create a feature branch
3. Commit your changes
4. Open a pull request

All contributions, ideas, and issues are welcome!

---

