class ChatView {
    static Html() {
      return String.raw`
      <!DOCTYPE html>
  <html lang="en">
  <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
      <title>EasyAI</title>
      <style>
          /* ---------- Tokens ---------- */
          :root {
              --font-ui: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
              --font-mono: ui-monospace, SFMono-Regular, "SF Mono", Menlo, Consolas, "Liberation Mono", monospace;
              --bg: #f6f7f9;
              --surface: #ffffff;
              --surface-2: #f2f3f6;
              --border: #e7e9ee;
              --text: #14161a;
              --muted: #7d838f;
              --accent: #0a84ff;
              --accent-hover: #0071e3;
              --ai-bubble: #f2f3f6;
              --shadow-sm: 0 1px 2px rgba(16, 20, 28, .05);
              --shadow-md: 0 8px 24px rgba(16, 20, 28, .12);
          }

          /* ---------- Base ---------- */
          *, *::before, *::after {
              box-sizing: border-box;
          }
          html, body {
              height: 100%;
              margin: 0;
          }
          body {
              font-family: var(--font-ui);
              font-size: 15px;
              line-height: 1.55;
              color: var(--text);
              background: var(--bg);
              -webkit-font-smoothing: antialiased;
              -moz-osx-font-smoothing: grayscale;
          }
          button {
              font-family: inherit;
          }
          :focus-visible {
              outline: 2px solid rgba(10, 132, 255, .5);
              outline-offset: 2px;
          }
          ::-webkit-scrollbar {
              width: 10px;
              height: 10px;
          }
          ::-webkit-scrollbar-track {
              background: transparent;
          }
          ::-webkit-scrollbar-thumb {
              background: rgba(20, 22, 26, .16);
              border: 3px solid transparent;
              border-radius: 99px;
              background-clip: content-box;
          }
          ::-webkit-scrollbar-thumb:hover {
              background: rgba(20, 22, 26, .3);
              background-clip: content-box;
          }

          /* ---------- Layout ---------- */
          .container {
              display: flex;
              height: 100%;
              height: 100dvh;
              background: var(--surface);
              overflow: hidden;
          }

          /* ---------- Sessions sidebar ---------- */
          .chat-list {
              flex: 0 0 264px;
              width: 264px;
              display: flex;
              flex-direction: column;
              gap: 8px;
              padding: 18px 14px;
              background: var(--surface-2);
              border-right: 1px solid var(--border);
              overflow-y: auto;
              overscroll-behavior: contain;
          }
          .chat-list h2 {
              margin: 2px 0 4px;
              padding: 0 6px;
              font-size: 11px;
              font-weight: 600;
              letter-spacing: .12em;
              text-transform: uppercase;
              color: var(--muted);
          }
          .session-list {
              display: flex;
              flex-direction: column;
              gap: 2px;
          }
          .session-item {
              display: flex;
              align-items: center;
              gap: 9px;
              width: 100%;
              padding: 9px 10px;
              border: 1px solid transparent;
              border-radius: 10px;
              background: transparent;
              color: var(--text);
              font-size: 13.5px;
              text-align: left;
              cursor: pointer;
              overflow: hidden;
              white-space: nowrap;
              text-overflow: ellipsis;
              transition: background-color .16s ease, border-color .16s ease, box-shadow .16s ease;
          }
          .session-item:hover {
              background: rgba(20, 22, 26, .05);
          }
          .session-item.active {
              background: var(--surface);
              border-color: var(--border);
              box-shadow: var(--shadow-sm);
              font-weight: 500;
          }
          .session-dot {
              flex: 0 0 auto;
              width: 7px;
              height: 7px;
              border-radius: 50%;
              background: var(--accent);
              box-shadow: 0 0 0 3px rgba(10, 132, 255, .14);
          }
          .session-name {
              overflow: hidden;
              text-overflow: ellipsis;
          }
          .new-session-btn {
              display: flex;
              align-items: center;
              justify-content: center;
              gap: 6px;
              width: 100%;
              margin-top: auto;
              padding: 10px 12px;
              border: 1px solid var(--border);
              border-radius: 11px;
              background: var(--surface);
              color: var(--text);
              font-size: 13.5px;
              font-weight: 500;
              cursor: pointer;
              box-shadow: var(--shadow-sm);
              transition: transform .16s ease, box-shadow .16s ease, border-color .16s ease;
          }
          .new-session-btn:hover {
              border-color: #d9dce3;
              box-shadow: 0 6px 16px rgba(16, 20, 28, .1);
              transform: translateY(-1px);
          }
          .new-session-btn:active {
              transform: translateY(0);
          }
          .new-session-btn .plus {
              font-size: 15px;
              font-weight: 600;
              line-height: 1;
              color: var(--accent);
          }
          .session-name {
              flex: 1 1 auto;
              min-width: 0;
          }
          .session-delete {
              flex: 0 0 auto;
              margin-left: auto;
              padding: 2px 6px;
              border: none;
              border-radius: 6px;
              background: transparent;
              color: var(--muted);
              font-size: 13px;
              line-height: 1;
              cursor: pointer;
              opacity: 0;
              transition: opacity .16s ease, background-color .16s ease, color .16s ease;
          }
          .session-item:hover .session-delete,
          .session-item.active .session-delete {
              opacity: 1;
          }
          .session-delete:hover {
              background: rgba(208, 52, 44, .12);
              color: #d0342c;
          }

          /* ---------- Chat shell ---------- */
          .chat-box {
              position: relative;
              flex: 1 1 auto;
              min-width: 0;
              display: flex;
              flex-direction: column;
              background: var(--surface);
          }
          .chat-header {
              display: flex;
              align-items: center;
              justify-content: space-between;
              gap: 12px;
              padding: 13px 24px;
              border-bottom: 1px solid var(--border);
              background: rgba(255, 255, 255, .86);
              backdrop-filter: blur(12px);
              -webkit-backdrop-filter: blur(12px);
              z-index: 5;
          }
          .chat-title {
              margin: 0;
              font-size: 14px;
              font-weight: 600;
          }
          .reset-button {
              padding: 7px 14px;
              border: 1px solid var(--border);
              border-radius: 9px;
              background: var(--surface);
              color: var(--muted);
              font-size: 12.5px;
              font-weight: 500;
              cursor: pointer;
              transition: color .16s ease, border-color .16s ease, background-color .16s ease;
          }
          .reset-button:hover {
              color: #d0342c;
              border-color: rgba(208, 52, 44, .35);
              background: rgba(208, 52, 44, .06);
          }

          /* ---------- Messages ---------- */
          #chat-messages {
              flex: 1 1 auto;
              min-height: 0;
              display: flex;
              flex-direction: column;
              gap: 14px;
              padding: 24px max(24px, calc((100% - 880px) / 2)) 32px;
              overflow-y: auto;
              overscroll-behavior: contain;
              scrollbar-gutter: stable;
          }
          .message {
              position: relative;
              max-width: 100%;
              padding: 12px 16px 30px;
              border-radius: 16px;
              white-space: pre-wrap;
              overflow-wrap: anywhere;
              word-break: break-word;
              animation: message-in .2s ease-out both;
          }
          @keyframes message-in {
              from {
                  opacity: 0;
                  transform: translateY(6px);
              }
              to {
                  opacity: 1;
                  transform: none;
              }
          }
          .user-message {
              align-self: flex-end;
              background: var(--accent);
              color: #ffffff;
              border-bottom-right-radius: 6px;
              box-shadow: 0 2px 10px rgba(10, 132, 255, .22);
          }
          .ai-message {
              align-self: flex-start;
              background: var(--ai-bubble);
              color: var(--text);
              border-bottom-left-radius: 6px;
          }
          .ai-message.thinking {
              display: flex;
              align-items: center;
              gap: 10px;
              padding-bottom: 12px;
          }
          .spinner {
              display: inline-block;
              width: 16px;
              height: 16px;
              border: 2px solid rgba(125, 131, 143, .35);
              border-top-color: var(--accent);
              border-radius: 50%;
              animation: spin .8s linear infinite;
          }
          @keyframes spin {
              to { transform: rotate(360deg); }
          }

          /* ---------- Composer ---------- */
          .message-input {
              display: flex;
              align-items: flex-end;
              gap: 10px;
              padding: 14px 20px calc(14px + env(safe-area-inset-bottom, 0px));
              background: var(--surface);
              border-top: 1px solid var(--border);
          }
          .message-input textarea {
              flex: 1 1 auto;
              min-width: 0;
              min-height: 46px;
              max-height: 190px;
              padding: 12px 15px;
              border: 1px solid var(--border);
              border-radius: 14px;
              background: var(--surface-2);
              color: var(--text);
              font-family: inherit;
              font-size: 15px;
              line-height: 1.4;
              resize: none;
              outline: none;
              transition: background-color .16s ease, border-color .16s ease, box-shadow .16s ease;
          }
          .message-input textarea::placeholder {
              color: var(--muted);
          }
          .message-input textarea:focus {
              background: var(--surface);
              border-color: rgba(10, 132, 255, .55);
              box-shadow: 0 0 0 3px rgba(10, 132, 255, .12);
          }
          .message-input textarea:disabled {
              opacity: .6;
          }
          .message-input button {
              flex: 0 0 auto;
              height: 46px;
              padding: 0 22px;
              border: none;
              border-radius: 14px;
              background: var(--accent);
              color: #ffffff;
              font-size: 14px;
              font-weight: 600;
              cursor: pointer;
              box-shadow: 0 2px 10px rgba(10, 132, 255, .24);
              transition: background-color .16s ease, transform .12s ease, box-shadow .16s ease;
          }
          .message-input button:hover {
              background: var(--accent-hover);
              box-shadow: 0 4px 16px rgba(10, 132, 255, .32);
          }
          .message-input button:active {
              transform: scale(.98);
          }
          
          /* ---------- Per-bubble copy button ---------- */
          .message {
              --copy-bg: rgba(20, 22, 26, .06);
              --copy-bg-hover: rgba(20, 22, 26, .12);
              --copy-color: #5f6673;
          }
          .user-message {
              --copy-bg: rgba(255, 255, 255, .18);
              --copy-bg-hover: rgba(255, 255, 255, .32);
              --copy-color: #ffffff;
          }
          .message-copy-button {
              position: absolute;
              right: 8px;
              bottom: 7px;
              display: inline-flex;
              align-items: center;
              padding: 3px 9px;
              border: none;
              border-radius: 7px;
              background: var(--copy-bg, rgba(20, 22, 26, .06));
              color: var(--copy-color, #5f6673);
              font-family: inherit;
              font-size: 11px;
              font-weight: 500;
              line-height: 1.5;
              cursor: pointer;
              opacity: 0;
              transform: translateY(2px);
              transition: opacity .16s ease, transform .16s ease, background-color .16s ease, color .16s ease;
              z-index: 5;
          }
          .message:hover .message-copy-button,
          .message:focus-within .message-copy-button {
              opacity: 1;
              transform: none;
          }
          .message-copy-button:hover {
              background: var(--copy-bg-hover, rgba(20, 22, 26, .12));
          }
          .message-copy-button.copied {
              background: #34c759;
              color: #ffffff;
              opacity: 1;
              transform: none;
          }
          @media (hover: none) {
              .message-copy-button {
                  opacity: .9;
                  transform: none;
              }
          }
          
          /* ---------- Code blocks ---------- */
          .code-block {
              margin: 12px 0 6px;
              border-radius: 12px;
              background: #10131a;
              color: #d6dbe4;
              font-family: var(--font-mono);
              border: 1px solid rgba(255, 255, 255, .07);
              overflow: hidden;
              overflow: clip;
              box-shadow: 0 8px 22px rgba(16, 19, 26, .18);
          }
          .code-header {
              display: flex;
              justify-content: space-between;
              align-items: center;
              gap: 10px;
              background: #1b1e24;
              padding: 7px 8px 7px 14px;
              border-bottom: 1px solid rgba(255, 255, 255, .07);
              position: sticky;
              top: 0;
              z-index: 2;
          }
  
          .code-language-label {
              color: #7b8494;
              font-size: 10.5px;
              font-family: var(--font-ui);
              font-weight: 600;
              letter-spacing: .1em;
              text-transform: uppercase;
          }
  
          .code-content {
              padding: 14px 16px 16px;
              margin: 0;
              overflow-x: auto;
              white-space: pre-wrap;
              overflow-wrap: anywhere;
              background: transparent;
              color: #d6dbe4;
              border: none;
              font-family: inherit;
              font-size: 13px;
              line-height: 1.65;
              border-radius: 0;
          }
          .code-content::-webkit-scrollbar-thumb {
              background: rgba(255, 255, 255, .18);
              background-clip: content-box;
          }
          .code-content::-webkit-scrollbar-thumb:hover {
              background: rgba(255, 255, 255, .3);
              background-clip: content-box;
          }
  
          .copy-button {
              flex-shrink: 0;
              padding: 4px 10px;
              border: 1px solid rgba(255, 255, 255, .14);
              border-radius: 7px;
              background: rgba(255, 255, 255, .06);
              color: #c9cfda;
              font-family: var(--font-ui);
              font-size: 11px;
              font-weight: 500;
              line-height: 1.5;
              cursor: pointer;
              transition: background-color .16s ease, color .16s ease, border-color .16s ease;
          }
          .copy-button:hover {
              background: rgba(255, 255, 255, .14);
              color: #ffffff;
          }
          .copy-button.copied {
              background: #34c759;
              border-color: #34c759;
              color: #ffffff;
          }
          /* ---------- Scroll to bottom ---------- */
          .scroll-to-bottom {
              position: absolute;
              right: 24px;
              bottom: 96px;
              display: none;
              align-items: center;
              justify-content: center;
              width: 38px;
              height: 38px;
              padding: 0;
              border: 1px solid var(--border);
              border-radius: 50%;
              background: rgba(255, 255, 255, .92);
              backdrop-filter: blur(10px);
              -webkit-backdrop-filter: blur(10px);
              color: var(--text);
              font-size: 11px;
              line-height: 1;
              cursor: pointer;
              box-shadow: var(--shadow-md);
              z-index: 20;
              transition: transform .16s ease, box-shadow .16s ease, background-color .16s ease;
          }
          .scroll-to-bottom:hover {
              transform: translateY(-2px);
              box-shadow: 0 12px 26px rgba(16, 20, 28, .16);
          }
          .scroll-to-bottom.visible {
              display: flex;
          }

          /* ---------- Motion / responsive ---------- */
          @media (prefers-reduced-motion: reduce) {
              .message {
                  animation: none;
              }
              .scroll-to-bottom {
                  transition: none;
              }
              .spinner {
                  animation: none;
                  border-top-color: var(--muted);
              }
          }
          @media (max-width: 820px) {
              .container {
                  flex-direction: column;
              }
              .chat-list {
                  flex: 0 0 auto;
                  width: 100%;
                  flex-direction: row;
                  align-items: center;
                  gap: 10px;
                  padding: 10px 12px;
                  border-right: none;
                  border-bottom: 1px solid var(--border);
                  overflow-x: auto;
                  overflow-y: hidden;
              }
              .chat-list::-webkit-scrollbar {
                  display: none;
              }
              .chat-list h2 {
                  display: none;
              }
              .session-list {
                  flex: 0 0 auto;
                  flex-direction: row;
              }
              .session-item {
                  width: auto;
                  flex: 0 0 auto;
              }
              .new-session-btn {
                  flex: 0 0 auto;
                  width: auto;
                  margin-top: 0;
                  padding: 8px 12px;
              }
              .chat-header {
                  padding: 12px 16px;
              }
              #chat-messages {
                  gap: 12px;
                  padding: 16px 14px 24px;
              }
              .message {
                  padding: 11px 14px 29px;
                  border-radius: 15px;
              }
              .message-input {
                  gap: 8px;
                  padding: 10px 12px calc(10px + env(safe-area-inset-bottom, 0px));
              }
              .message-input textarea {
                  min-height: 44px;
                  padding: 11px 14px;
                  border-radius: 13px;
              }
              .message-input button {
                  height: 44px;
                  padding: 0 16px;
                  border-radius: 13px;
              }
              .code-content {
                  font-size: 12.5px;
              }
              .scroll-to-bottom {
                  right: 14px;
                  bottom: 88px;
                  width: 36px;
                  height: 36px;
              }
          }
          @media (max-width: 480px) {
              .message-input button {
                  padding: 0 14px;
              }
          }
      </style>
  </head>
  <body>
      <div class="container">
          <aside class="chat-list">
              <h2>Sessions</h2>
              <div class="session-list" id="session-list"></div>
              <button class="new-session-btn" type="button" onclick="newSession()">
                  <span class="plus">+</span>
                  <span>New session</span>
              </button>
              <button class="new-session-btn" type="button" onclick="clearAllSessions()" style="margin-top:6px; color:#d0342c; border-color:rgba(208,52,44,.35);">
                  <span>Clear all</span>
              </button>
          </aside>
          <main class="chat-box">
              <header class="chat-header">
                  <h2 class="chat-title">Chat</h2>
                  <button class="reset-button" onclick="resetChat()" title="Clear this conversation">Reset</button>
              </header>
              <div id="chat-messages">
                  </div>
              <div class="message-input">
                  <textarea id="message-input" placeholder="Type a message..." onkeydown="handleInput(event)"></textarea>
                  <button onclick="sendMessage()">Send</button>
              </div>
              <button class="scroll-to-bottom" id="scrollToBottomBtn" onclick="scrollToBottom()" title="Scroll to bottom">▼</button>
          </main>
      </div>
  
      <script>
          let eventSource = null;
          let aiMessageDiv = null;
          let isGenerating = false;
          let isAutoScrollLocked = true;
          let aiFullContent = '';

          // ===== Local session history (browser localStorage) =====
          const STORAGE_KEY = 'easyai_chat_sessions_v1';
          let currentSessionId = null;

          // Live runtime state per session (kept in memory so switching sessions
          // does not interrupt an in-flight generation).
          //   sessionId -> { streaming: bool, fullContent: string, aiDiv: HTMLElement|null, reader: ReadableStreamDefaultReader|null }
          const runtimeSessions = new Map();

          // Tracks which frontend sessions have already been "rehydrated" into the
          // backend during THIS page load. On a fresh page load the backend has no
          // history for any localStorage-backed session (it lives in memory only),
          // so the first message of each session must carry the full transcript.
          const backendSyncedSessions = new Set();

          function getRuntime(sessionId) {
              if (!runtimeSessions.has(sessionId)) {
                  runtimeSessions.set(sessionId, {
                      streaming: false,
                      fullContent: '',
                      aiDiv: null,
                      reader: null
                  });
              }
              return runtimeSessions.get(sessionId);
          }

          // In-memory authoritative copy of sessions during this page load.
          // localStorage is used only as best-effort persistence across reloads.
          // This guarantees that big messages (which may exceed the localStorage
          // quota and fail to persist) are never lost when switching sessions.
          let sessionsCache = null;

          function loadSessionsStore() {
              if (sessionsCache) return sessionsCache;
              try {
                  const raw = localStorage.getItem(STORAGE_KEY);
                  if (!raw) { sessionsCache = { sessions: [], activeId: null }; return sessionsCache; }
                  const parsed = JSON.parse(raw);
                  if (!parsed || !Array.isArray(parsed.sessions)) { sessionsCache = { sessions: [], activeId: null }; return sessionsCache; }
                  sessionsCache = parsed;
                  return sessionsCache;
              } catch (e) {
                  sessionsCache = { sessions: [], activeId: null };
                  return sessionsCache;
              }
          }

          function saveSessionsStore(store) {
              // Always update the in-memory source of truth first.
              sessionsCache = store;
              try {
                  localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
              } catch (e) {
                  console.error('Failed to save sessions:', e);
                  // Quota exceeded (e.g. a very big message) – try trimming the
                  // oldest sessions so at least the most recent state persists.
                  // The in-memory cache above still retains everything for this
                  // page load, so nothing is lost while the tab stays open.
                  try {
                      const keep = Math.max(1, Math.floor(store.sessions.length / 2));
                      const trimmed = {
                          sessions: store.sessions.slice(0, keep),
                          activeId: store.activeId
                      };
                      localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
                      console.warn('Trimmed sessions to fit storage quota');
                  } catch (e2) {
                      console.error('Still failed to save sessions after trimming:', e2);
                  }
              }
          }

          function getSessionById(id) {
              const store = loadSessionsStore();
              return store.sessions.find(function (s) { return s.id === id; }) || null;
          }

          function createLocalSession() {
              const store = loadSessionsStore();
              const id = 'sess_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8);
              const session = {
                  id: id,
                  title: 'New chat',
                  messages: [],
                  createdAt: Date.now(),
                  updatedAt: Date.now()
              };
              store.sessions.unshift(session);
              store.activeId = id;
              saveSessionsStore(store);
              return session;
          }

          function updateSessionMessages(sessionId, messages) {
              const store = loadSessionsStore();
              const session = store.sessions.find(function (s) { return s.id === sessionId; });
              if (!session) return;
              session.messages = messages;
              session.updatedAt = Date.now();
              if (session.title === 'New chat' && messages.length > 0 && messages[0].role === 'user') {
                  const t = messages[0].content.replace(/\s+/g, ' ').trim();
                  session.title = t.length > 40 ? t.slice(0, 40) + '…' : (t || 'New chat');
              }
              store.activeId = sessionId;
              saveSessionsStore(store);
          }

          function deleteSession(sessionId) {
              const store = loadSessionsStore();
              store.sessions = store.sessions.filter(function (s) { return s.id !== sessionId; });
              if (store.activeId === sessionId) {
                  store.activeId = store.sessions.length > 0 ? store.sessions[0].id : null;
              }
              saveSessionsStore(store);
              // Stop any in-flight stream for the deleted session
              const rt = runtimeSessions.get(sessionId);
              if (rt && rt.reader) {
                  try { rt.reader.cancel(); } catch (e) {}
              }
              runtimeSessions.delete(sessionId);
          }

          function clearAllSessions() {
              if (!confirm('Delete all conversations? This cannot be undone.')) return;
              runtimeSessions.forEach(function (rt) {
                  if (rt.reader) { try { rt.reader.cancel(); } catch (e) {} }
              });
              runtimeSessions.clear();
              const store = { sessions: [], activeId: null };
              saveSessionsStore(store);
              currentSessionId = null;
              document.getElementById('chat-messages').innerHTML = '';
              aiMessageDiv = null;
              aiFullContent = '';
              isGenerating = false;
              isAutoScrollLocked = true;
              scrollToBottomBtn.classList.remove('visible');
              const input = document.getElementById('message-input');
              if (input) input.disabled = false;
              renderSessionList();
          }

          function renderSessionList() {
              const listEl = document.getElementById('session-list');
              if (!listEl) return;
              const store = loadSessionsStore();
              listEl.innerHTML = '';
              store.sessions.forEach(function (session) {
                  const btn = document.createElement('button');
                  btn.className = 'session-item' + (session.id === currentSessionId ? ' active' : '');
                  btn.type = 'button';
                  btn.title = session.title || 'Chat';

                  const dot = document.createElement('span');
                  dot.className = 'session-dot';
                  btn.appendChild(dot);

                  const name = document.createElement('span');
                  name.className = 'session-name';
                  name.textContent = session.title || 'New chat';
                  btn.appendChild(name);

                  const del = document.createElement('button');
                  del.className = 'session-delete';
                  del.type = 'button';
                  del.title = 'Delete conversation';
                  del.textContent = '×';
                  del.onclick = function (e) {
                      e.stopPropagation();
                      deleteSession(session.id);
                      if (session.id === currentSessionId) {
                          const updated = loadSessionsStore();
                          const nextId = updated.activeId;
                          currentSessionId = nextId;
                          if (nextId) {
                              loadSessionIntoView(nextId);
                          } else {
                              document.getElementById('chat-messages').innerHTML = '';
                          }
                          syncComposerState();
                      }
                      renderSessionList();
                  };
                  btn.appendChild(del);

                  btn.onclick = function () {
                      currentSessionId = session.id;
                      const s = loadSessionsStore();
                      s.activeId = session.id;
                      saveSessionsStore(s);
                      loadSessionIntoView(session.id);
                      renderSessionList();
                  };

                  listEl.appendChild(btn);
              });
          }

          function syncComposerState() {
              const input = document.getElementById('message-input');
              if (!input) return;
              const rt = currentSessionId ? runtimeSessions.get(currentSessionId) : null;
              const streaming = !!(rt && rt.streaming);
              isGenerating = streaming;
              input.disabled = streaming;
              if (!streaming) {
                  input.focus();
              }
          }

          function loadSessionIntoView(sessionId) {
              const session = getSessionById(sessionId);
              const container = document.getElementById('chat-messages');
              container.innerHTML = '';
              aiMessageDiv = null;
              aiFullContent = '';
              isAutoScrollLocked = true;
              scrollToBottomBtn.classList.remove('visible');

              if (!session) {
                  syncComposerState();
                  return;
              }

              const rt = getRuntime(sessionId);
              rt.aiDiv = null;

              session.messages.forEach(function (msg) {
                  if (msg.role === 'user') {
                      const msgDiv = document.createElement('div');
                      msgDiv.classList.add('message', 'user-message');
                      msgDiv.textContent = msg.content;
                      container.appendChild(msgDiv);
                      addMessageCopyButton(msgDiv, msg.content);
                  } else if (msg.role === 'assistant') {
                      const msgDiv = document.createElement('div');
                      msgDiv.classList.add('message', 'ai-message');
                      container.appendChild(msgDiv);
                      renderMessageContent(msgDiv, msg.content);
                  }
              });

              // If this session is still streaming, re-attach the live AI bubble.
              // If no content has arrived yet, re-show the "thinking" spinner so
              // the loading state is not lost when switching away and back.
              if (rt.streaming) {
                  if (rt.fullContent) {
                      const liveDiv = document.createElement('div');
                      liveDiv.classList.add('message', 'ai-message');
                      container.appendChild(liveDiv);
                      renderMessageContent(liveDiv, rt.fullContent);
                      rt.aiDiv = liveDiv;
                      aiMessageDiv = liveDiv;
                      aiFullContent = rt.fullContent;
                  } else {
                      const thinkingDiv = document.createElement('div');
                      thinkingDiv.classList.add('message', 'ai-message', 'thinking');
                      const thinkingSpinner = document.createElement('span');
                      thinkingSpinner.className = 'spinner';
                      thinkingDiv.appendChild(thinkingSpinner);
                      container.appendChild(thinkingDiv);
                      rt.aiDiv = thinkingDiv;
                      aiMessageDiv = thinkingDiv;
                      aiFullContent = '';
                  }
              }

              scrollToBottom();
              syncComposerState();
          }
          
          const chatMessages = document.getElementById('chat-messages');
          const scrollToBottomBtn = document.getElementById('scrollToBottomBtn');
          
          // Timestamp of the last explicit user "scroll up" intent. While this
          // is recent, the scroll handler will NOT re-lock auto-scroll even if
          // a programmatic snap briefly lands at the bottom during streaming.
          let lastUserScrollIntent = 0;
          const USER_INTENT_WINDOW = 400;

          chatMessages.addEventListener('scroll', function() {
              const scrollBottom = chatMessages.scrollHeight - chatMessages.scrollTop - chatMessages.clientHeight;
              const isAtBottom = scrollBottom < 30;
              
              if (isGenerating) {
                  if (isAtBottom && !isAutoScrollLocked) {
                      // Only re-lock if the user hasn't been actively scrolling up.
                      if (Date.now() - lastUserScrollIntent > USER_INTENT_WINDOW) {
                          isAutoScrollLocked = true;
                          scrollToBottomBtn.classList.remove('visible');
                      }
                  } else if (!isAtBottom && isAutoScrollLocked) {
                      isAutoScrollLocked = false;
                      scrollToBottomBtn.classList.add('visible');
                  }
              } else {
                  if (!isAtBottom) {
                      scrollToBottomBtn.classList.add('visible');
                  } else {
                      scrollToBottomBtn.classList.remove('visible');
                  }
              }
          });

          // Unlock auto-scroll the instant the user scrolls up via wheel/touch.
          let lastTouchY = 0;
          chatMessages.addEventListener('wheel', function(e) {
              if (e.deltaY < 0) {
                  lastUserScrollIntent = Date.now();
                  if (isGenerating && isAutoScrollLocked) {
                      isAutoScrollLocked = false;
                  }
                  if (isGenerating) {
                      scrollToBottomBtn.classList.add('visible');
                  }
              }
          }, { passive: true });
          chatMessages.addEventListener('touchstart', function(e) {
              if (e.touches && e.touches.length) {
                  lastTouchY = e.touches[0].clientY;
              }
          }, { passive: true });
          chatMessages.addEventListener('touchmove', function(e) {
              if (!e.touches || !e.touches.length) return;
              const y = e.touches[0].clientY;
              if (y > lastTouchY + 2) {
                  lastUserScrollIntent = Date.now();
                  if (isGenerating && isAutoScrollLocked) {
                      isAutoScrollLocked = false;
                  }
                  if (isGenerating) {
                      scrollToBottomBtn.classList.add('visible');
                  }
              }
              lastTouchY = y;
          }, { passive: true });
          
          function scrollToBottom() {
              requestAnimationFrame(function() {
                  chatMessages.scrollTop = chatMessages.scrollHeight;
                  isAutoScrollLocked = true;
                  scrollToBottomBtn.classList.remove('visible');
              });
          }
          
          function addMessageCopyButton(messageDiv, originalContent) {
              const copyButton = document.createElement('button');
              copyButton.className = 'message-copy-button';
              copyButton.textContent = 'Copy';
              copyButton.onclick = function(e) {
                  e.stopPropagation();
                  const contentToCopy = originalContent || messageDiv.innerText || messageDiv.textContent;
                  navigator.clipboard.writeText(contentToCopy).then(function() {
                      copyButton.textContent = 'Copied!';
                      copyButton.classList.add('copied');
                      setTimeout(function() {
                          copyButton.textContent = 'Copy';
                          copyButton.classList.remove('copied');
                      }, 2000);
                  });
              };
              messageDiv.appendChild(copyButton);
          }
          
          function detectAndFormatCode(text) {
              const fragments = [];
              let currentIndex = 0;
              const backtick3 = '\x60\x60\x60';
              
              while (currentIndex < text.length) {
                  const codeBlockStart = text.indexOf(backtick3, currentIndex);
                  
                  if (codeBlockStart === -1) {
                      if (currentIndex < text.length) {
                          fragments.push({
                              type: 'text',
                              content: text.substring(currentIndex)
                          });
                      }
                      break;
                  }
                  
                  if (codeBlockStart > currentIndex) {
                      fragments.push({
                          type: 'text',
                          content: text.substring(currentIndex, codeBlockStart)
                      });
                  }
                  
                  const lineEnd = text.indexOf('\n', codeBlockStart);
                  let language = '';
                  let codeStartIndex;
                  
                  if (lineEnd !== -1) {
                      const possibleLang = text.substring(codeBlockStart + 3, lineEnd).trim();
                      if (/^[a-zA-Z0-9#\-\+_.]*$/.test(possibleLang) && possibleLang.length < 30) {
                          language = possibleLang;
                          codeStartIndex = lineEnd + 1;
                      } else {
                          codeStartIndex = codeBlockStart + 3;
                          if (text[codeStartIndex] === '\n') {
                              codeStartIndex++;
                          }
                      }
                  } else {
                      codeStartIndex = codeBlockStart + 3;
                  }
                  
                  // Find the closing fence intelligently
                  let codeBlockEnd = -1;
                  let searchIndex = codeStartIndex;
                  
                  while (searchIndex < text.length) {
                      const potentialEnd = text.indexOf(backtick3, searchIndex);
                      if (potentialEnd === -1) {
                          break;
                      }
                      
                      // Check if this is a proper closing fence (at start of line)
                      const lineStart = text.lastIndexOf('\n', potentialEnd - 1);
                      const beforeFence = text.substring(lineStart + 1, potentialEnd);
                      
                      if (/^\s*$/.test(beforeFence)) {
                          const afterFence = text.substring(potentialEnd + 3, potentialEnd + 4);
                          
                          if (afterFence === '' || afterFence === '\n' || afterFence === '\r') {
                              codeBlockEnd = potentialEnd;
                              break;
                          }
                      }
                      
                      searchIndex = potentialEnd + 3;
                  }
                  
                  if (codeBlockEnd === -1) {
                      fragments.push({
                          type: 'code',
                          language: language || 'code',
                          content: text.substring(codeStartIndex),
                          isComplete: false
                      });
                      break;
                  }
                  
                  let codeContent = text.substring(codeStartIndex, codeBlockEnd);
                  
                  if (codeContent.endsWith('\n')) {
                      codeContent = codeContent.slice(0, -1);
                  }
                  
                  fragments.push({
                      type: 'code',
                      language: language || 'code',
                      content: codeContent,
                      isComplete: true
                  });
                  
                  currentIndex = codeBlockEnd + 3;
                  
                  if (currentIndex < text.length && text[currentIndex] === '\n') {
                      currentIndex++;
                  }
              }
              
              return fragments.length > 0 ? fragments : [{ type: 'text', content: text }];
          }
          
          function buildCodeBlockNode(language, content, isComplete) {
              const codeBlock = document.createElement('div');
              codeBlock.className = 'code-block';
              codeBlock.dataset.complete = isComplete ? '1' : '0';

              const header = document.createElement('div');
              header.className = 'code-header';

              const langLabel = document.createElement('span');
              langLabel.className = 'code-language-label';
              langLabel.textContent = language || 'code';
              header.appendChild(langLabel);

              // Copy button lives INSIDE the sticky header so it stays pinned
              // while scrolling down a large code block (v1 behavior).
              const copyButton = document.createElement('button');
              copyButton.className = 'copy-button';
              copyButton.textContent = 'Copy';
              copyButton.addEventListener('click', function (e) {
                  e.stopPropagation();
                  e.preventDefault();
                  const payload = codeBlock.dataset.complete === '1'
                      ? content
                      : (codeBlock.querySelector(':scope > .code-content > code')?.textContent || content);
                  navigator.clipboard.writeText(payload).then(function () {
                      copyButton.textContent = 'Copied!';
                      copyButton.classList.add('copied');
                      setTimeout(function () {
                          copyButton.textContent = 'Copy';
                          copyButton.classList.remove('copied');
                      }, 2000);
                  });
              });
              header.appendChild(copyButton);
              codeBlock.appendChild(header);

              const pre = document.createElement('pre');
              pre.className = 'code-content';
              const code = document.createElement('code');
              code.textContent = content;
              pre.appendChild(code);
              codeBlock.appendChild(pre);

              return codeBlock;
          }

          // Incremental, in-place renderer.
          //
          // Key rules (both needed to keep everything working):
          //  * Never call messageDiv.innerHTML = '' — that destroys DOM nodes,
          //    which would kill in-flight clicks on copy buttons AND cause
          //    position:sticky to be recomputed as "not stuck" on every frame.
          //  * Never re-append a finished code block to the DOM — even a no-op
          //    appendChild() detaches+reattaches the node, which breaks sticky
          //    pinning on the header (this is what regressed after v1).
          //  * Only the LAST fragment may be:
          //        - a text node whose textContent we update in place, OR
          //        - an incomplete (still-streaming) code block whose <code>
          //          textContent we update in place.
          //    Finished code blocks are created once and then left alone.
          //
          // This preserves the pinned copy button from v1 AND lets the user
          // copy any finished code block while the AI keeps generating.
          function renderMessageContent(messageDiv, content) {
              const fragments = detectAndFormatCode(content);

              let cursor = messageDiv.firstChild;
              let i = 0;

              while (i < fragments.length) {
                  const fragment = fragments[i];

                  if (fragment.type === 'code') {
                      const existing = (cursor && cursor.nodeType === 1 && cursor.classList && cursor.classList.contains('code-block'))
                          ? cursor
                          : null;

                      if (fragment.isComplete) {
                          if (existing && existing.dataset.complete === '1') {
                              // Already a finished block: leave it alone (never re-append).
                              // Only refresh label/code if content truly changed.
                              const langEl = existing.querySelector(':scope > .code-header > .code-language-label');
                              const nextLang = fragment.language || 'code';
                              if (langEl && langEl.textContent !== nextLang) {
                                  langEl.textContent = nextLang;
                              }
                              const codeEl = existing.querySelector(':scope > .code-content > code');
                              if (codeEl && codeEl.textContent !== fragment.content) {
                                  codeEl.textContent = fragment.content;
                              }
                              cursor = cursor.nextSibling;
                          } else if (existing) {
                              // Streaming block just finished: replace it once.
                              const finalized = buildCodeBlockNode(fragment.language, fragment.content, true);
                              messageDiv.replaceChild(finalized, existing);
                              cursor = finalized.nextSibling;
                          } else {
                              const node = buildCodeBlockNode(fragment.language, fragment.content, true);
                              messageDiv.insertBefore(node, cursor || null);
                              cursor = node.nextSibling;
                          }
                      } else {
                          // Incomplete (still-streaming) code block.
                          if (existing && existing.dataset.complete === '0') {
                              // Update in place — DO NOT touch position in DOM.
                              const langEl = existing.querySelector(':scope > .code-header > .code-language-label');
                              const nextLang = fragment.language || 'code';
                              if (langEl && langEl.textContent !== nextLang) {
                                  langEl.textContent = nextLang;
                              }
                              const codeEl = existing.querySelector(':scope > .code-content > code');
                              if (codeEl && codeEl.textContent !== fragment.content) {
                                  codeEl.textContent = fragment.content;
                              }
                              cursor = cursor.nextSibling;
                          } else {
                              const node = buildCodeBlockNode(fragment.language, fragment.content, false);
                              messageDiv.insertBefore(node, cursor || null);
                              cursor = node.nextSibling;
                          }
                      }
                  } else {
                      // Plain text fragment.
                      if (cursor && cursor.nodeType === 3) {
                          if (cursor.textContent !== fragment.content) {
                              cursor.textContent = fragment.content;
                          }
                          cursor = cursor.nextSibling;
                      } else {
                          const textNode = document.createTextNode(fragment.content);
                          messageDiv.insertBefore(textNode, cursor || null);
                          cursor = textNode.nextSibling;
                      }
                  }

                  i++;
              }

              // Trim any trailing nodes left over from a previous render that
              // no longer correspond to a fragment.
              while (cursor) {
                  const next = cursor.nextSibling;
                  messageDiv.removeChild(cursor);
                  cursor = next;
              }

              // Keep the per-message copy button present and up to date,
              // without re-appending it every frame (which would break its
              // hover/click reliability during streaming).
              let bubbleCopy = null;
              for (let n = messageDiv.firstChild; n; n = n.nextSibling) {
                  if (n.nodeType === 1 && n.classList && n.classList.contains('message-copy-button')) {
                      bubbleCopy = n;
                      break;
                  }
              }
              if (!bubbleCopy) {
                  addMessageCopyButton(messageDiv, content);
              } else {
                  bubbleCopy.onclick = function (e) {
                      e.stopPropagation();
                      navigator.clipboard.writeText(content).then(function () {
                          bubbleCopy.textContent = 'Copied!';
                          bubbleCopy.classList.add('copied');
                          setTimeout(function () {
                              bubbleCopy.textContent = 'Copy';
                              bubbleCopy.classList.remove('copied');
                          }, 2000);
                      });
                  };
              }
          }
          
          function finalizeSessionStream(sessionId, fullResponse) {
              const store = loadSessionsStore();
              const session = store.sessions.find(function (s) { return s.id === sessionId; });
              if (!session) return;
              if (fullResponse && fullResponse.length > 0) {
                  session.messages.push({ role: 'assistant', content: fullResponse });
                  session.updatedAt = Date.now();
                  saveSessionsStore(store);
              }
              const rt = runtimeSessions.get(sessionId);
              if (rt) {
                  rt.streaming = false;
                  rt.reader = null;
              }
              if (currentSessionId === sessionId) {
                  // If no content was ever received, remove the thinking placeholder
                  // so the spinner does not hang forever after a failed stream.
                  if ((!fullResponse || fullResponse.length === 0) && rt && rt.aiDiv) {
                      if (rt.aiDiv.parentNode) {
                          rt.aiDiv.parentNode.removeChild(rt.aiDiv);
                      }
                      rt.aiDiv = null;
                  }
                  aiMessageDiv = null;
                  aiFullContent = '';
                  syncComposerState();
                  renderSessionList();
              }
          }

          // Build a single-message transcript so the backend (which accepts a single
          // user message) can still see the full conversation context after a
          // server restart wiped its in-memory history.
          function buildTranscript(history, currentMessage) {
              const parts = [];
              history.forEach(function (m) {
                  const role = m.role === 'user' ? 'User' : 'Assistant';
                  parts.push(role + ': ' + m.content);
              });
              parts.push('User: ' + currentMessage);
              return parts.join('\n\n');
          }

          function sendMessage() {
            if (isGenerating) return;
            
            const input = document.getElementById('message-input');
            const message = input.value.trim();
            if (!message) return;

            // Ensure there's an active session; create one on the very first message
            let activeSession = currentSessionId ? getSessionById(currentSessionId) : null;
            if (!activeSession) {
                activeSession = createLocalSession();
                currentSessionId = activeSession.id;
                renderSessionList();
            }

            // Snapshot the history BEFORE we append the new user message.
            const historyBeforeSend = activeSession.messages.slice();

            // Persist the user message immediately
            activeSession.messages.push({ role: 'user', content: message });
            updateSessionMessages(currentSessionId, activeSession.messages);
            renderSessionList();

            // Set up live runtime state for this session BEFORE starting the fetch,
            // so switching away and back will correctly re-attach.
            const sessionId = currentSessionId;
            const rt = getRuntime(sessionId);
            rt.streaming = true;
            rt.fullContent = '';
            rt.aiDiv = null;

            // Does the backend already know this session's history during this
            // page load? If not, we must reset + send the full transcript so the
            // AI receives the entire conversation after a server restart.
            const needsSync = !backendSyncedSessions.has(sessionId);

            appendMessage(message, 'user');
            input.value = '';
            input.disabled = true;
            isGenerating = true;
            isAutoScrollLocked = true;
            aiFullContent = '';
            aiMessageDiv = null;
            scrollToBottomBtn.classList.remove('visible');

            // Show a thinking spinner in the AI bubble until the first token arrives.
            const thinkingDiv = document.createElement('div');
            thinkingDiv.classList.add('message', 'ai-message', 'thinking');
            const thinkingSpinner = document.createElement('span');
            thinkingSpinner.className = 'spinner';
            thinkingDiv.appendChild(thinkingSpinner);
            chatMessages.appendChild(thinkingDiv);
            rt.aiDiv = thinkingDiv;
            aiMessageDiv = thinkingDiv;
            scrollToBottom();
            
            if (eventSource) {
              eventSource.close();
            }

            // The injected fetch() wrapper overwrites X-Session-Id from
            // window.SESSION_ID, so point it at this session's id for the
            // upcoming /reset and /message requests.
            window.SESSION_ID = sessionId;

            let initPromise;
            if (needsSync) {
              initPromise = fetch('/reset', {
                method: 'POST',
                headers: { 'X-Session-Id': sessionId }
              });
            } else {
              initPromise = Promise.resolve();
            }

            initPromise.then(function() {
              let bodyMessage = message;
              if (needsSync && historyBeforeSend.length > 0) {
                bodyMessage = buildTranscript(historyBeforeSend, message);
              }
              return fetch('/message', {
                method: 'POST',
                headers: {
                  'Content-Type': 'application/json',
                  'X-Session-Id': sessionId
                },
                body: JSON.stringify({ message: bodyMessage })
              });
            })
            .then(function(response) {
              if (!response.ok) {
                throw new Error('HTTP ' + response.status);
              }
              backendSyncedSessions.add(sessionId);
              const reader = response.body.getReader();
              rt.reader = reader;
              const decoder = new TextDecoder();
              
              function processStream(result) {
                if (result.done) {
                  if (rt.streaming) {
                      finalizeSessionStream(sessionId, rt.fullContent);
                  }
                  return;
                }
                
                const chunk = decoder.decode(result.value, { stream: true });
                const lines = chunk.split('\n\n');
                
                for (let i = 0; i < lines.length; i++) {
                  const line = lines[i];
                  if (line.startsWith('data: ')) {
                    const data = line.substring(6);
                    
                    if (data === '[DONE]') {
                      if (rt.streaming) {
                          finalizeSessionStream(sessionId, rt.fullContent);
                      }
                      return;
                    }
                    
                    try {
                      const parsed = JSON.parse(data);
                      if (parsed.content) {
                        const contentWithLineBreaks = parsed.content.replace(/\\n/g, '\n');
                        rt.fullContent += contentWithLineBreaks;

                        // Only touch the DOM if the user is still viewing this session
                        if (currentSessionId === sessionId) {
                            aiFullContent = rt.fullContent;
                            if (rt.aiDiv && document.body.contains(rt.aiDiv)) {
                                if (rt.aiDiv.classList.contains('thinking')) {
                                    rt.aiDiv.classList.remove('thinking');
                                }
                                renderMessageContent(rt.aiDiv, rt.fullContent);
                            } else {
                                const div = document.createElement('div');
                                div.classList.add('message', 'ai-message');
                                chatMessages.appendChild(div);
                                renderMessageContent(div, rt.fullContent);
                                rt.aiDiv = div;
                                aiMessageDiv = div;
                            }
                            if (isAutoScrollLocked) {
                                scrollToBottom();
                            }
                        }
                      }
                    } catch (e) {
                      console.error('Error parsing JSON:', e, 'Data:', data);
                    }
                  }
                }
                
                return reader.read().then(processStream);
              }
              
              return reader.read().then(processStream);
            })
            .catch(function(error) {
              console.error('Error:', error);
              // Mark the session as needing resync. On the next send we will
              // POST /reset and send the full transcript as a single message so
              // the AI still receives full context after a server restart or a
              // dropped connection.
              backendSyncedSessions.delete(sessionId);
              if (rt.streaming) {
                  finalizeSessionStream(sessionId, rt.fullContent);
              }
              // If we're viewing this session and got nothing back, show a
              // visible error so the user isn't left looking at an empty bubble.
              if (currentSessionId === sessionId && (!rt.fullContent || rt.fullContent.length === 0)) {
                  const errDiv = document.createElement('div');
                  errDiv.classList.add('message', 'ai-message');
                  errDiv.textContent = "⚠️ Unable to get a response. Please try again.";
                  chatMessages.appendChild(errDiv);
                  scrollToBottom();
              }
            });
          }
          
          function resetChat() {
            fetch('/reset', { method: 'POST' });
            document.getElementById('chat-messages').innerHTML = '';
            aiMessageDiv = null;
            aiFullContent = '';
            isAutoScrollLocked = true;
            scrollToBottomBtn.classList.remove('visible');
          }
          
          function appendMessage(text, sender) {
            const chatMessages = document.getElementById('chat-messages');
            if (sender === 'user') {
              const msgDiv = document.createElement('div');
              msgDiv.classList.add('message', 'user-message');
              msgDiv.textContent = text;
              chatMessages.appendChild(msgDiv);
              addMessageCopyButton(msgDiv, text);
              scrollToBottom();
            }
          }
          
          function handleInput(event) {
            if (event.key === 'Enter' && !event.shiftKey) {
              event.preventDefault();
              sendMessage();
            }
          }
          
          window.onload = function() {
            const input = document.getElementById('message-input');
            input.addEventListener('keydown', handleInput);
            input.focus();
          };
      </script>
          
      <script>
          // --- Sessions (localStorage-backed) ---
          // Start a fresh conversation in the same page (no reload needed).
          // Any in-flight generation for the previous session keeps running in the
          // background and will be saved when it completes.
          function newSession() {
              currentSessionId = null;
              document.getElementById('chat-messages').innerHTML = '';
              aiMessageDiv = null;
              aiFullContent = '';
              isGenerating = false;
              isAutoScrollLocked = true;
              scrollToBottomBtn.classList.remove('visible');
              const input = document.getElementById('message-input');
              if (input) {
                  input.value = '';
                  input.disabled = false;
                  input.focus();
              }
              // Clear activeId so nothing appears selected
              const store = loadSessionsStore();
              store.activeId = null;
              saveSessionsStore(store);
              renderSessionList();
          }
      </script>
      <script>
          // Initialize session history on load
          (function () {
              const store = loadSessionsStore();
              currentSessionId = store.activeId || null;
              renderSessionList();
              if (currentSessionId) {
                  loadSessionIntoView(currentSessionId);
              }
          })();
      </script>

  </body>
  </html>
      `;
    }
  }
  
  export default ChatView;