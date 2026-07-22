# MindGuru — AI Mental Health Awareness & Suicide Prevention

> IBM Hackathon — Problem Statement #2

## About
MindGuru is an Agentic AI-powered Mental Health Awareness & Suicide Prevention platform
built with IBM Watson Orchestrate, IBM Langflow, and IBM Watsonx.ai.

## Project Structure

```
MindGuru-Project/
├── index.html          ← Main website (open this in browser)
├── css/
│   └── style.css       ← All styles
├── js/
│   └── watson-chat.js  ← IBM Watson Orchestrate widget loader
├── assets/             ← Images / icons (add as needed)
└── README.md           ← This file
```

## How to Run

Simply open `index.html` in any modern browser:
- Double-click `index.html`, OR
- Right-click → Open with → Chrome / Edge / Firefox

> **Requires internet connection** for the IBM Watson chat widget to load.

## IBM Watson Orchestrate Integration

| Key | Value |
|-----|-------|
| Agent ID | `75d3f732-84a7-437f-a7b0-0579abbd9016` |
| Region | `au-syd` |
| Host URL | `https://au-syd.watson-orchestrate.cloud.ibm.com` |
| Platform | IBM Cloud |

The widget mounts into the `<div id="root">` element inside the **"Talk to MindGuru"** section.

## Five Pillars

1. **Awareness & Education** — Evidence-based resources, mindfulness, coping strategies
2. **Early Detection (RAG)** — Retrieval-Augmented Generation for distress signal detection
3. **Empathetic Support** — Compassionate conversational AI (not a medical substitute)
4. **Risk Prediction & Prevention** — Consent-based stress forecasting and alerts
5. **Connect to Human Support** — Verified helplines and counselor referrals

## Tech Stack

- IBM Watsonx Orchestrate (agent orchestration)
- IBM Langflow (RAG pipeline)
- IBM Watsonx.ai — Granite / LLaMA models
- IBM Watson NLU (sentiment & emotion)
- Milvus / Weaviate (vector database)
- LangChain (retrieval chains)
- Python / FastAPI (backend)
- IBM Cloud (hosting)

## Disclaimer
MindGuru is an AI awareness tool. It is **not a medical device** and does not replace
professional mental health care. In emergencies, call local crisis services immediately.

**India:** iCall 9152987821 | **US:** 988 | **UK:** Samaritans 116 123
