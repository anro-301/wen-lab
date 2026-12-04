
/* =========================================================
   WEN LAB ASSISTANT
   Floating website chatbot
   ========================================================= */

(() => {
  "use strict";

  const WORKER_URL = "https://wenlabassistant.anirbanr.workers.dev";
  const LOGO_URL = "assets/wen-lab-logo.webp";

  const style = document.createElement("style");

  style.textContent = `
    #wen-chat-launcher {
      position: fixed;
      right: 25px;
      bottom: 25px;
      z-index: 99999;
      width: 90px;
      height: 90px;
      border: 3px solid white;
      border-radius: 50%;
      background: white;
      box-shadow: 0 5px 22px rgba(0,0,0,.22);
      cursor: pointer;
      padding: 3px;
      transition: transform .2s ease;
    }

    #wen-chat-launcher:hover {
      transform: scale(1.07);
    }

    #wen-chat-launcher img {
      width: 100%;
      height: 100%;
      object-fit: contain;
      border-radius: 50%;
    }

    #wen-chat-panel {
      position: fixed;
      right: 25px;
      bottom: 108px;
      z-index: 99999;
      width: 370px;
      max-width: calc(100vw - 30px);
      height: 510px;
      max-height: calc(100vh - 135px);
      display: none;
      flex-direction: column;
      overflow: hidden;
      background: #fff;
      border: 1px solid #dce7eb;
      border-radius: 17px;
      box-shadow: 0 12px 45px rgba(0,0,0,.2);
      font-family: Arial, sans-serif;
    }

    #wen-chat-panel.wen-open {
      display: flex;
    }

    .wen-chat-header {
      display: flex;
      align-items: center;
      gap: 11px;
      padding: 15px;
      color: white;
      background: linear-gradient(120deg,#073b63,#087da5);
    }

    .wen-chat-header img {
      width: 43px;
      height: 43px;
      padding: 3px;
      object-fit: contain;
      background: white;
      border-radius: 50%;
    }

    .wen-chat-title {
      flex: 1;
      min-width: 0;
    }

    .wen-chat-title strong {
      display: block;
      font-size: 15px;
    }

    .wen-chat-title small {
      display: block;
      margin-top: 4px;
      color: #dceaf1;
      font-size: 11px;
    }

    #wen-chat-close {
      border: 0;
      color: white;
      background: transparent;
      font-size: 25px;
      cursor: pointer;
    }

    #wen-chat-messages {
      flex: 1;
      overflow-y: auto;
      padding: 16px;
      background: #f5f8fa;
    }

    .wen-message {
      width: fit-content;
      max-width: 88%;
      margin-bottom: 12px;
      padding: 11px 13px;
      border-radius: 12px;
      font-size: 13px;
      line-height: 1.6;
      white-space: pre-wrap;
      overflow-wrap: anywhere;
    }

    .wen-bot-message {
      color: #28485b;
      background: white;
      border: 1px solid #e2eaee;
      border-bottom-left-radius: 3px;
    }

    .wen-user-message {
      margin-left: auto;
      color: white;
      background: #087da5;
      border-bottom-right-radius: 3px;
    }

    .wen-quick-questions {
      display: flex;
      flex-wrap: wrap;
      gap: 7px;
      margin: 10px 0 15px;
    }

    .wen-quick-questions button {
      padding: 7px 10px;
      border: 1px solid #b9d7e1;
      border-radius: 18px;
      color: #075477;
      background: white;
      font-size: 11px;
      cursor: pointer;
    }

    .wen-quick-questions button:hover {
      background: #eaf5f8;
    }

    .wen-chat-input-area {
      display: flex;
      gap: 8px;
      padding: 12px;
      background: white;
      border-top: 1px solid #e3ebef;
    }

    #wen-chat-input {
      flex: 1;
      min-width: 0;
      padding: 11px;
      border: 1px solid #cbd9df;
      border-radius: 9px;
      outline: none;
      font-size: 13px;
    }

    #wen-chat-input:focus {
      border-color: #087da5;
    }

    #wen-chat-send {
      padding: 0 15px;
      border: 0;
      border-radius: 9px;
      color: white;
      background: #087da5;
      font-weight: bold;
      cursor: pointer;
    }

    #wen-chat-send:disabled {
      opacity: .55;
      cursor: wait;
    }

    .wen-chat-footer {
      padding: 7px;
      text-align: center;
      color: #778b96;
      background: white;
      font-size: 10px;
    }

    @media(max-width:600px) {
      #wen-chat-launcher {
        right: 16px;
        bottom: 17px;
        width: 61px;
        height: 61px;
      }

      #wen-chat-panel {
        right: 10px;
        bottom: 88px;
        width: calc(100vw - 20px);
        height: min(520px, calc(100vh - 110px));
        max-height: calc(100vh - 110px);
      }
    }

    @media(prefers-reduced-motion:reduce) {
      #wen-chat-launcher {
        transition: none;
      }
    }
  `;

  document.head.appendChild(style);

  const launcher = document.createElement("button");
  launcher.id = "wen-chat-launcher";
  launcher.type = "button";
  launcher.setAttribute("aria-label", "Open WEN LAB Assistant");
  launcher.setAttribute("aria-expanded", "false");

  const logo = document.createElement("img");
  logo.src = LOGO_URL;
  logo.alt = "WEN LAB";
  launcher.appendChild(logo);

  const panel = document.createElement("section");
  panel.id = "wen-chat-panel";
  panel.setAttribute("aria-label", "WEN LAB Assistant chat");

  panel.innerHTML = `
    <div class="wen-chat-header">
      <img src="${LOGO_URL}" alt="WEN LAB logo">
      <div class="wen-chat-title">
        <strong>WEN LAB Assistant</strong>
        <small>Water–Energy–Food Nexus Lab</small>
      </div>
      <button id="wen-chat-close" type="button"
        aria-label="Close chat">&times;</button>
    </div>

    <div id="wen-chat-messages" aria-live="polite">
      <div class="wen-message wen-bot-message">
        Hello! Welcome to WEN LAB.

        I'm the WEN LAB Assistant. Ask me about our research,
        projects, technologies, people, collaborations or
        opportunities. How can I help you?
      </div>

      <div class="wen-quick-questions">
        <button type="button">What are your research themes?</button>
        <button type="button">Tell me about your projects</button>
        <button type="button">How can I collaborate?</button>
        <button type="button">Are there student opportunities?</button>
      </div>
    </div>

    <form class="wen-chat-input-area" id="wen-chat-form">
      <input id="wen-chat-input" type="text"
        placeholder="Ask WEN LAB Assistant..."
        aria-label="Your message" maxlength="4000" required>
      <button id="wen-chat-send" type="submit">Send</button>
    </form>

    <div class="wen-chat-footer">
      WEN LAB · BITS Pilani, Goa Campus
    </div>
  `;

  document.body.appendChild(launcher);
  document.body.appendChild(panel);

  const messagesBox = document.getElementById("wen-chat-messages");
  const input = document.getElementById("wen-chat-input");
  const form = document.getElementById("wen-chat-form");
  const sendButton = document.getElementById("wen-chat-send");

  const conversation = [];

  function addMessage(text, sender) {
    const message = document.createElement("div");
    message.className = "wen-message " +
      (sender === "user" ? "wen-user-message" : "wen-bot-message");
    message.textContent = text;
    messagesBox.appendChild(message);
    messagesBox.scrollTop = messagesBox.scrollHeight;
    return message;
  }

  function openChat() {
    panel.classList.add("wen-open");
    launcher.setAttribute("aria-expanded", "true");
    input.focus();
  }

  function closeChat() {
    panel.classList.remove("wen-open");
    launcher.setAttribute("aria-expanded", "false");
    launcher.focus();
  }

  launcher.addEventListener("click", () => {
    if (panel.classList.contains("wen-open")) {
      closeChat();
    } else {
      openChat();
    }
  });

  document.getElementById("wen-chat-close")
    .addEventListener("click", closeChat);

  panel.querySelectorAll(".wen-quick-questions button")
    .forEach(button => {
      button.addEventListener("click", () => {
        input.value = button.textContent;
        form.requestSubmit();
      });
    });

  form.addEventListener("submit", async event => {
    event.preventDefault();

    const question = input.value.trim();
    if (!question || sendButton.disabled) return;

    addMessage(question, "user");
    conversation.push({
      role: "user",
      content: question
    });

    input.value = "";
    sendButton.disabled = true;
    sendButton.textContent = "...";

    const waiting = addMessage("Thinking...", "assistant");

    try {
      const response = await fetch(WORKER_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          messages: conversation
        })
      });

      const data = await response.json();
      waiting.remove();

      if (!response.ok || !data.reply) {
        throw new Error(data.error || "The assistant could not respond.");
      }

      addMessage(data.reply, "assistant");

      conversation.push({
        role: "assistant",
        content: data.reply
      });

    } catch (error) {
      waiting.textContent =
        "Sorry, I couldn't connect just now. Please try again.";
      console.error("WEN LAB Assistant:", error);

      conversation.pop();
    } finally {
      sendButton.disabled = false;
      sendButton.textContent = "Send";
      input.focus();
    }
  });

})();
