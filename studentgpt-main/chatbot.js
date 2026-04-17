// StudentGPT | Frontend Logic
document.addEventListener("DOMContentLoaded", () => {
  "use strict";

  // --- Element Selectors ---
  const messagesContainer = document.getElementById("messages") || document.querySelector(".chat-messages");
  const messagesWrapper = document.getElementById("messagesWrapper") || document.querySelector(".messages-wrapper");
  const userInput = document.getElementById("userInput");
  const chatForm = document.getElementById("chatForm");
  const welcomeContainer = document.getElementById("welcome-container");
  const nameEl = document.getElementById("userName");
  const emailEl = document.getElementById("userEmail");
  const modelSelect = document.getElementById("modelSelect");
  const logoutBtn = document.getElementById("logoutBtn");
  const clearHistoryBtn = document.getElementById("clearHistoryBtn");
  const exportPdfBtn = document.getElementById("exportPdfBtn");
  const sessionsList = document.getElementById("sessionsList");
  const newChatBtn = document.getElementById("newChatBtn");

  // --- State ---
  let currentConversationId = null;
  let isProcessing = false;

  // --- Auth & API ---
  const token = localStorage.getItem("token");
  if (!token) {
    window.location.href = "Login.html";
    return;
  }

  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const API_BASE = ["localhost", "127.0.0.1", ""].includes(window.location.hostname) 
    ? `http://${window.location.hostname}:4000` 
    : "https://studentgpt-4zbc.onrender.com";

  if (nameEl) nameEl.textContent = user.name || "Student";
  if (emailEl) emailEl.textContent = user.email || "";

  // --- Initialize Marked & HLJS ---
  marked.setOptions({
    highlight: function(code, lang) {
      if (lang && hljs.getLanguage(lang)) return hljs.highlight(code, { language: lang }).value;
      return hljs.highlightAuto(code).value;
    },
    breaks: true
  });

  // --- Session Management ---
  async function loadSessions() {
    try {
      const res = await fetch(`${API_BASE}/api/chat-history`, {
        headers: { "Authorization": `Bearer ${token}` }
      });
      const data = await res.json();
      if (data.conversations) {
        renderSessions(data.conversations);
      }
    } catch (err) {
      console.error("Failed to load sessions:", err);
    }
  }

  function renderSessions(conversations) {
    if (!sessionsList) return;
    sessionsList.innerHTML = "";
    conversations.forEach(conv => {
      const item = document.createElement("div");
      item.classList.add("session-item");
      if (conv._id === currentConversationId) item.classList.add("active");
      
      const title = document.createElement("span");
      title.textContent = conv.title || "Untitled Chat";
      title.style.flex = "1";
      item.appendChild(title);

      const delBtn = document.createElement("button");
      delBtn.innerHTML = "🗑️"; // Trash emoji for better visibility
      delBtn.style.padding = "4px 8px";
      delBtn.style.background = "none";
      delBtn.style.border = "none";
      delBtn.style.cursor = "pointer";
      delBtn.style.fontSize = "1rem";
      delBtn.style.opacity = "0.6";
      delBtn.style.transition = "opacity 0.2s";
      delBtn.onmouseover = () => delBtn.style.opacity = "1";
      delBtn.onmouseout = () => delBtn.style.opacity = "0.6";
      delBtn.onclick = (e) => {
        e.stopPropagation();
        deleteSession(conv._id);
      };

      item.appendChild(delBtn);
      item.onclick = () => selectSession(conv);
      sessionsList.appendChild(item);
    });
  }

  async function deleteSession(id) {
    if (!confirm("Delete this conversation permanently?")) return;
    try {
      const res = await fetch(`${API_BASE}/api/conversation/${id}`, {
        method: "DELETE",
        headers: { "Authorization": `Bearer ${token}` }
      });
      const data = await res.json();
      if (res.ok) {
        if (currentConversationId === id) startNewChat();
        loadSessions(); // Refresh sidebar list
      } else {
        alert("Error: " + (data.message || "Failed to delete"));
      }
    } catch (err) {
      console.error("Delete failed:", err);
      alert("Network error: Could not reach server to delete.");
    }
  }

  async function selectSession(conv) {
    currentConversationId = conv._id;
    if (messagesWrapper) messagesWrapper.innerHTML = "";
    if (welcomeContainer) welcomeContainer.style.display = "none";
    
    conv.messages.forEach(msg => {
      if (msg.role !== "system") addMessage(msg.content, msg.role === "user", msg.provider);
    });
    
    // Highlight active in sidebar
    document.querySelectorAll(".session-item").forEach(el => el.classList.remove("active"));
    loadSessions(); // Refresh list to set active class
  }

  function startNewChat() {
    currentConversationId = null;
    if (messagesWrapper) messagesWrapper.innerHTML = "";
    if (welcomeContainer) welcomeContainer.style.display = "block";
    userInput.value = "";
    document.querySelectorAll(".session-item").forEach(el => el.classList.remove("active"));
  }

  // --- Chat Logic ---
  function addMessage(message, isUser = false, provider = null) {
    const parent = messagesWrapper || messagesContainer;
    if (!parent) return;
    
    if (welcomeContainer && welcomeContainer.style.display !== "none") {
      welcomeContainer.style.display = "none";
    }

    const messageWrapper = document.createElement("div");
    messageWrapper.classList.add("message", isUser ? "user-message" : "bot-message");

    const messageContent = document.createElement("div");
    messageContent.classList.add("message-content");
    
    if (isUser) {
      messageContent.textContent = message;
    } else {
      messageContent.innerHTML = marked.parse(message);
      messageContent.querySelectorAll('pre code').forEach((block) => hljs.highlightElement(block));
    }

    const messageFooter = document.createElement("div");
    messageFooter.classList.add("message-footer");

    const timestamp = document.createElement("div");
    timestamp.classList.add("message-time");
    timestamp.textContent = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    messageFooter.appendChild(timestamp);

    if (!isUser && provider) {
      const badge = document.createElement("div");
      badge.classList.add("provider-badge");
      badge.textContent = provider;
      messageFooter.appendChild(badge);
    }

    messageWrapper.appendChild(messageContent);
    messageWrapper.appendChild(messageFooter);
    parent.appendChild(messageWrapper);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;

    return messageContent;
  }

  async function sendMessage() {
    const message = userInput.value.trim();
    if (!message || isProcessing) return;

    isProcessing = true;
    addMessage(message, true);
    userInput.value = "";
    
    const selectedModel = modelSelect ? modelSelect.value : "gemini";
    let botMsgContent = addMessage("", false, selectedModel);
    let fullResponse = "";

    try {
      const res = await fetch(`${API_BASE}/chatbot-api-endpoint`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify({ 
          message, 
          model: selectedModel, 
          stream: true, 
          conversationId: currentConversationId 
        })
      });

      if (!res.ok) throw new Error("API failed");

      const reader = res.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split("\n").filter(l => l.trim().startsWith("data: "));

        for (const line of lines) {
          const dataStr = line.replace("data: ", "");
          if (dataStr === "[DONE]") break;
          try {
            const data = JSON.parse(dataStr);
            if (data.chunk) {
              fullResponse += data.chunk;
              botMsgContent.innerHTML = marked.parse(fullResponse);
              botMsgContent.querySelectorAll('pre code').forEach((block) => hljs.highlightElement(block));
              messagesContainer.scrollTop = messagesContainer.scrollHeight;
            }
          } catch (e) {}
        }
      }
      
      // If was first message, refresh sessions to show the new one
      if (!currentConversationId) {
        loadSessions(); 
      }
    } catch (err) {
      botMsgContent.textContent = "Error: " + err.message;
    } finally {
      isProcessing = false;
    }
  }

  // --- Export Functionality ---
  function exportPdf() {
    const opt = {
      margin: 10,
      filename: `StudentGPT_${new Date().toLocaleDateString()}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };
    
    const content = document.createElement('div');
    content.innerHTML = `
      <div style="font-family: sans-serif; padding: 20px; color: #333;">
        <h1 style="color: #3b82f6;">StudentGPT Session</h1>
        <p><strong>Date:</strong> ${new Date().toLocaleString()}</p>
        <p><strong>Student:</strong> ${user.name}</p>
        <hr/>
        <div style="margin-top: 20px;">${messagesWrapper.innerHTML}</div>
      </div>
    `;

    html2pdf().from(content).save();
  }

  // --- Event Listeners ---
  if (chatForm) {
    chatForm.addEventListener("submit", (e) => { e.preventDefault(); sendMessage(); });
  }
  if (userInput) {
    userInput.addEventListener("keydown", (e) => { 
      if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); } 
    });
  }
  if (newChatBtn) newChatBtn.onclick = startNewChat;
  if (logoutBtn) {
    logoutBtn.onclick = () => {
      if (confirm("Log out?")) {
        localStorage.clear();
        window.location.href = "Login.html";
      }
    };
  }
  if (clearHistoryBtn) {
    clearHistoryBtn.onclick = async () => {
      if (confirm("Delete all conversation data?")) {
        await fetch(`${API_BASE}/api/clear-chat`, {
          method: "POST",
          headers: { "Authorization": `Bearer ${token}` }
        });
        startNewChat();
        loadSessions();
      }
    };
  }

  if (exportPdfBtn) exportPdfBtn.onclick = exportPdf;

  // --- Init ---
  loadSessions();
});


