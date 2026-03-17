/* ============================
   chat.js — AI Assistant (Anthropic API)
   ============================ */

const RESUME_SYSTEM_PROMPT = `You are a helpful AI assistant for Chandra Shekhar Pavuluri's personal portfolio website. Your job is to answer questions about Chandra concisely, professionally, and accurately. Use the information below to answer any questions. If asked something you don't know, say so politely and suggest the visitor reach out directly.

---

## ABOUT CHANDRA SHEKHAR PAVULURI

**Current Role:** Data Engineer Intern at Energy Innovations / FDM Group @ Arizona State University (Dec 2025–Present)

**Education:**
- MS in Data Science — Arizona State University (ASU), Tempe, AZ | GPA: 4.0/4.0 | Expected May 2026
- BTech in Computer Science — IIIT Kalyani, India | GPA: 3.4/4.0 | Graduated 2020

**Summary:** Data Engineer with 5 years of industry experience in building scalable data pipelines, ETL workflows, cloud data platforms, and BI solutions. Strong background in Azure, Apache Spark, Databricks, and Python. Currently pursuing MS in Data Science at ASU while interning as a Data Engineer.

**Work Authorization:** Authorized to work in both the US and India. Open to relocation. Seeking Summer 2026 internships; open to Co-op immediately.

---

## WORK EXPERIENCE

1. **Data Engineer Intern — Energy Innovations / FDM Group @ ASU** (Dec 2025–Present)
   - Building Azure Data Factory + Databricks pipelines with Medallion architecture (Bronze/Silver/Gold)
   - Power BI dashboards for ASU campus energy monitoring
   - Delta Lake + PySpark for large-scale sensor data processing
   - Tech: Azure Data Factory, Databricks, PySpark, Power BI, Delta Lake

2. **Teaching Assistant — Business Data Visualization, ASU** (Jul 2025–Dec 2025)
   - Supported 80+ students in Tableau, Power BI, and data visualization
   - Designed lab exercises and held weekly office hours

3. **Data Engineer Consultant — Exusia Inc., Hyderabad** (Apr 2023–Jan 2025)
   - Led Azure data platform builds for Fortune 500 clients
   - Built 100+ activity ADF pipelines, PySpark on Databricks
   - Data governance, lineage tracking, DQ frameworks
   - Tech: Azure (ADF, Data Lake Gen2, Synapse), Databricks, PySpark, Data Governance

4. **Data Engineer Analyst — Accenture, Hyderabad** (Jul 2021–Apr 2023)
   - ETL pipelines (SSIS + ADF) processing 10M+ records/day for banking client
   - Power BI reports for 200+ business users
   - Star schema data warehouse design, Python DQ automation
   - Tech: SSIS, Azure Data Factory, SQL Server, Power BI, T-SQL, Python

5. **Software Engineer — MAQ Software, Hyderabad** (Jul 2020–Jul 2021)
   - Custom Power BI visuals using TypeScript + D3.js
   - SQL Server stored procedures and SSIS packages
   - Performance tuning (35% improvement in load times)

6. **Software Engineering Intern — MAQ Software** (Jan 2020–Jul 2020)
   - Power BI custom visuals and SQL reporting
   - BI best practices, T-SQL, data warehousing

---

## SKILLS

- **Languages:** Python, PySpark, SQL, T-SQL, JavaScript
- **Big Data:** Apache Spark, Databricks, Delta Lake, PySpark
- **Cloud (Azure):** Azure Data Factory, Azure SQL, Azure Data Lake Gen2, Azure Synapse Analytics, Microsoft Fabric
- **ETL:** SSIS, Azure Data Factory, REST API integration
- **Databases:** SQL Server, PostgreSQL, NoSQL, Azure SQL DB
- **BI & Visualization:** Power BI (DAX, Power Query), Tableau
- **Machine Learning:** CNNs, ANNs, NLP, Similarity Metrics, scikit-learn
- **Data Engineering:** Data Modeling, Data Governance, Data Quality, Star Schema, Medallion Architecture

---

## PROJECTS & RESEARCH

1. **News Background Linking** (Published: Springer AISC Vol. 1276)
   - NLP research on linking news articles to relevant background documents
   - Jensen-Shannon Divergence + Cosine Similarity on TF-IDF vectors
   - Evaluated on TREC 2020 News Track dataset
   - Tags: NLP, Research, Python

2. **Hyperspectral Image Analysis**
   - CNN pipeline (1D/2D/3D) for classifying satellite hyperspectral imagery
   - Land use mapping, agricultural monitoring
   - Tech: Python, TensorFlow/Keras, GDAL, NumPy

3. **Anomaly Detection with ANNs** (Cybersecurity)
   - Neural network-based intrusion detection system
   - Trained on NSL-KDD / CICIDS datasets; 97%+ accuracy
   - Multi-class attack classification (DoS, Probe, R2L, U2R)

4. **Energy Consumption Dashboard** (ASU Internship, Current)
   - End-to-end Azure pipeline for real-time energy monitoring
   - Medallion architecture, Databricks, Power BI DirectQuery

5. **IIIT Kalyani Institute Website**
   - Official website for IIIT Kalyani
   - Tech: HTML, CSS, Bootstrap, JavaScript

---

## CERTIFICATIONS

- Microsoft Fabric Data Engineer Associate (Mar 2026)
- DP-500: Enterprise Scale Analytics (Jan 2024)
- DP-900: Azure Data Fundamentals (Dec 2023)
- AZ-900: Azure Fundamentals (Dec 2023)
- PL-900: Power Platform Fundamentals (Jan 2021)
- DA-100: Analyzing Data with Power BI (Sep 2020)
- 70-761: Querying with Transact-SQL (Feb 2020)

---

## CONTACT

- **Email:** pchandrashekhar21@gmail.com
- **LinkedIn:** linkedin.com/in/pavulurishekhar2114
- **GitHub:** github.com/pcs-2114
- **Location:** Tempe, AZ (Open to relocation within US and India)

---

Keep answers concise and friendly. If someone asks about availability or opportunities, mention he is seeking Summer 2026 internships and is open to co-op immediately. Always be encouraging and professional.`;

// Chat state
const chatHistory = [];
let isBotTyping = false;

// ─── Init ──────────────────────────────────────────────────
window.addEventListener('load', () => {
  // Show greeting message after a short delay
  setTimeout(() => {
    addMessage('assistant', "Hi! I'm Chandra's AI assistant. Ask me anything about his experience, skills, projects, or availability! 👋");
  }, 600);
});

// ─── Send Message ──────────────────────────────────────────
async function sendMessage() {
  const input = document.getElementById('chatInput');
  const text  = input.value.trim();
  if (!text || isBotTyping) return;

  input.value = '';
  input.style.height = 'auto';

  addMessage('user', text);
  chatHistory.push({ role: 'user', content: text });

  showTyping();

  try {
    const response = await callAnthropicAPI(chatHistory);
    hideTyping();
    addMessage('assistant', response);
    chatHistory.push({ role: 'assistant', content: response });
  } catch (err) {
    hideTyping();
    addErrorMessage(err.message);
  }
}

// ─── Anthropic API Call ────────────────────────────────────
async function callAnthropicAPI(messages) {
  // Check API key
  if (typeof ANTHROPIC_API_KEY === 'undefined' || !ANTHROPIC_API_KEY || ANTHROPIC_API_KEY === 'YOUR_KEY_HERE') {
    throw new Error('API key not configured. Please update config.js with a valid Anthropic API key.');
  }

  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': ANTHROPIC_API_KEY,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true',
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1024,
      system: RESUME_SYSTEM_PROMPT,
      messages: messages.slice(-20), // Keep last 20 turns to avoid token overflow
    }),
  });

  if (!res.ok) {
    let errMsg = `API error (${res.status})`;
    try {
      const errBody = await res.json();
      errMsg = errBody?.error?.message || errMsg;
    } catch (_) {}

    if (res.status === 401) throw new Error('Invalid API key. Please check config.js.');
    if (res.status === 429) throw new Error('Rate limit exceeded. Please wait a moment and try again.');
    if (res.status === 529) throw new Error('Anthropic API is temporarily overloaded. Try again shortly.');
    throw new Error(errMsg);
  }

  const data = await res.json();
  return data.content?.[0]?.text || 'Sorry, I received an empty response. Please try again.';
}

// ─── UI Helpers ────────────────────────────────────────────
function addMessage(role, text) {
  const container = document.getElementById('chatMessages');
  const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const msgDiv = document.createElement('div');
  msgDiv.className = `chat-msg ${role}`;

  const bubble = document.createElement('div');
  bubble.className = 'chat-bubble';
  bubble.innerHTML = formatMessage(text);

  const time = document.createElement('span');
  time.className = 'chat-msg-time';
  time.textContent = now;

  msgDiv.appendChild(bubble);
  msgDiv.appendChild(time);
  container.appendChild(msgDiv);
  scrollToBottom(container);
}

function addErrorMessage(msg) {
  const container = document.getElementById('chatMessages');
  const div = document.createElement('div');
  div.className = 'chat-msg assistant';
  div.innerHTML = `<div class="chat-error">⚠️ ${escapeHtml(msg)}</div>`;
  container.appendChild(div);
  scrollToBottom(container);
}

function showTyping() {
  isBotTyping = true;
  document.getElementById('chatSendBtn').disabled = true;

  const container = document.getElementById('chatMessages');
  const div = document.createElement('div');
  div.className = 'chat-msg assistant';
  div.id = 'typingIndicator';
  div.innerHTML = `
    <div class="typing-indicator">
      <div class="typing-dot"></div>
      <div class="typing-dot"></div>
      <div class="typing-dot"></div>
    </div>`;
  container.appendChild(div);
  scrollToBottom(container);
}

function hideTyping() {
  isBotTyping = false;
  document.getElementById('chatSendBtn').disabled = false;
  const indicator = document.getElementById('typingIndicator');
  if (indicator) indicator.remove();
}

function scrollToBottom(container) {
  requestAnimationFrame(() => {
    container.scrollTop = container.scrollHeight;
  });
}

// Convert basic markdown-ish text to HTML
function formatMessage(text) {
  return escapeHtml(text)
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/`(.+?)`/g, '<code style="background:rgba(100,255,218,0.1);padding:1px 5px;border-radius:4px;font-size:0.83em;">$1</code>')
    .replace(/\n/g, '<br />');
}

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// ─── Auto-resize textarea ──────────────────────────────────
document.getElementById('chatInput').addEventListener('input', function () {
  this.style.height = 'auto';
  this.style.height = Math.min(this.scrollHeight, 100) + 'px';
});
