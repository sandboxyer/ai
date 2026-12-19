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
              flex-direction: column;
              align-items: stretch;
              gap: 3px;
              width: 100%;
              padding: 7px 9px;
              border: 1px solid transparent;
              border-radius: 10px;
              background: transparent;
              color: var(--text);
              font-size: 13.5px;
              text-align: left;
              cursor: default;
              overflow: hidden;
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
          .session-row {
              display: flex;
              align-items: center;
              gap: 6px;
              width: 100%;
              min-width: 0;
              overflow: hidden;
          }
          .session-main {
              flex: 1 1 auto;
              min-width: 0;
              display: flex;
              align-items: center;
              gap: 9px;
              padding: 2px 2px;
              border: none;
              background: transparent;
              color: inherit;
              font-family: inherit;
              font-size: inherit;
              font-weight: inherit;
              text-align: left;
              cursor: pointer;
              overflow: hidden;
          }
          .session-dot {
              flex: 0 0 auto;
              width: 7px;
              height: 7px;
              border-radius: 50%;
              background: var(--muted);
              box-shadow: 0 0 0 3px rgba(125, 131, 143, .14);
              transition: background-color .16s ease, box-shadow .16s ease;
          }
          .session-dot.status-waiting { background: #ffc107; box-shadow: 0 0 0 3px rgba(255, 193, 7, .18); }
          .session-dot.status-generating { background: var(--accent); box-shadow: 0 0 0 3px rgba(10, 132, 255, .16); animation: session-dot-pulse 1.1s ease-in-out infinite; }
          .session-dot.status-finished { background: #34c759; box-shadow: 0 0 0 3px rgba(52, 199, 89, .18); }
          .session-dot.status-error { background: #d0342c; box-shadow: 0 0 0 3px rgba(208, 52, 44, .18); }
          .session-dot.status-thinking { background: #8e44ad; box-shadow: 0 0 0 3px rgba(142, 68, 173, .18); animation: session-dot-pulse 1.1s ease-in-out infinite; }
          @keyframes session-dot-pulse {
              0%, 100% { opacity: 1; }
              50% { opacity: .45; }
          }
          .session-name {
              flex: 1 1 auto;
              min-width: 0;
              overflow: hidden;
              white-space: nowrap;
              text-overflow: ellipsis;
          }
          .session-track {
              display: flex;
              align-items: center;
              gap: 6px;
              width: 100%;
              min-width: 0;
              padding-left: 18px;
              font-size: 10.5px;
              line-height: 1.3;
          }
          .session-status {
              flex: 1 1 auto;
              min-width: 0;
              overflow: hidden;
              white-space: nowrap;
              text-overflow: ellipsis;
              font-weight: 500;
              color: var(--muted);
          }
          .session-status.status-waiting { color: #8a6d00; }
          .session-status.status-generating { color: var(--accent); }
          .session-status.status-finished { color: #1a7f37; }
          .session-status.status-error { color: #b02520; }
          .session-status.status-thinking { color: #8e44ad; }
          .session-resend {
              flex: 0 0 auto;
              padding: 1px 7px;
              border: 1px solid var(--border);
              border-radius: 6px;
              background: var(--surface);
              color: var(--text);
              font-family: inherit;
              font-size: 10.5px;
              line-height: 1.4;
              cursor: pointer;
              transition: background-color .16s ease, color .16s ease, border-color .16s ease;
          }
          .session-resend:hover {
              background: var(--accent);
              color: #ffffff;
              border-color: var(--accent);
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

          /* ---------- Thinking bubble ---------- */
          .think-message {
              align-self: flex-start;
              background: #f5f0fb;
              color: #5b3f86;
              border: 1px dashed rgba(142, 68, 173, .45);
              border-bottom-left-radius: 6px;
              font-size: 13px;
              padding-bottom: 12px;
          }
          .think-head {
              display: flex;
              align-items: center;
              gap: 8px;
              margin-bottom: 6px;
              font-size: 10.5px;
              font-weight: 600;
              letter-spacing: .1em;
              text-transform: uppercase;
              color: #8e44ad;
          }
          .think-spinner {
              display: inline-block;
              width: 12px;
              height: 12px;
              border: 2px solid rgba(142, 68, 173, .3);
              border-top-color: #8e44ad;
              border-radius: 50%;
              animation: spin .8s linear infinite;
          }
          .think-message.done .think-spinner {
              display: none;
          }
          .think-body {
              font-style: italic;
              opacity: .92;
          }

          /* ---------- Composer ---------- */
          .composer {
              display: flex;
              flex-direction: column;
              gap: 10px;
              padding: 14px 20px calc(14px + env(safe-area-inset-bottom, 0px));
              background: var(--surface);
              border-top: 1px solid var(--border);
          }
          .composer-controls {
              display: flex;
              align-items: center;
              gap: 8px;
          }
          .composer-toggle {
              padding: 5px 12px;
              border: 1px solid var(--border);
              border-radius: 8px;
              background: var(--surface);
              color: var(--muted);
              font-family: inherit;
              font-size: 12px;
              font-weight: 500;
              cursor: pointer;
              transition: color .16s ease, border-color .16s ease, background-color .16s ease;
          }
          .composer-toggle:hover {
              color: var(--text);
              border-color: #d9dce3;
          }
          .composer-toggle.active {
              color: #ffffff;
              background: var(--accent);
              border-color: var(--accent);
          }
          .composer-select {
              padding: 5px 8px;
              border: 1px solid var(--border);
              border-radius: 8px;
              background: var(--surface);
              color: var(--muted);
              font-family: inherit;
              font-size: 12px;
              font-weight: 500;
              cursor: pointer;
              outline: none;
              transition: color .16s ease, border-color .16s ease;
          }
          .composer-select:hover,
          .composer-select:focus {
              color: var(--text);
              border-color: #d9dce3;
          }
          .message-input {
              display: flex;
              align-items: flex-end;
              gap: 10px;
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
          
          /* ---------- Action buttons (resend / continue) ---------- */
          .action-button {
              display: inline-flex;
              align-items: center;
              gap: 4px;
              padding: 3px 10px;
              border: 1px solid var(--border);
              border-radius: 6px;
              background: var(--surface);
              color: var(--text);
              font-family: inherit;
              font-size: 11px;
              font-weight: 500;
              line-height: 1.5;
              cursor: pointer;
              transition: background-color .16s ease, border-color .16s ease, color .16s ease;
          }
          .action-button:hover {
              background: var(--accent);
              color: #ffffff;
              border-color: var(--accent);
          }
          .stuck-controls,
          .error-controls {
              display: flex;
              align-items: center;
              gap: 8px;
              margin-top: 8px;
              padding: 6px 10px;
              border-radius: 8px;
              font-size: 12px;
          }
          .stuck-controls {
              background: rgba(255, 193, 7, .12);
              border: 1px solid rgba(255, 193, 7, .35);
              color: #8a6d00;
          }
          .error-controls {
              background: rgba(208, 52, 44, .08);
              border: 1px solid rgba(208, 52, 44, .3);
              color: #b02520;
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

          /* ---------- Message jump navigation ---------- */
          .msg-jump-btn {
              position: absolute;
              right: 24px;
              bottom: 140px;
              display: flex;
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
              font-size: 15px;
              line-height: 1;
              cursor: pointer;
              box-shadow: var(--shadow-md);
              z-index: 20;
              transition: transform .16s ease, box-shadow .16s ease, background-color .16s ease;
          }
          .msg-jump-btn:hover {
              transform: translateY(-2px);
              box-shadow: 0 12px 26px rgba(16, 20, 28, .16);
          }
          .msg-jump-panel {
              position: absolute;
              right: 24px;
              bottom: 186px;
              width: 320px;
              max-width: calc(100% - 48px);
              max-height: 50vh;
              display: none;
              flex-direction: column;
              background: rgba(255, 255, 255, .97);
              backdrop-filter: blur(14px);
              -webkit-backdrop-filter: blur(14px);
              border: 1px solid var(--border);
              border-radius: 14px;
              box-shadow: var(--shadow-md);
              z-index: 30;
              overflow: hidden;
          }
          .msg-jump-panel.open {
              display: flex;
          }
          .msg-jump-header {
              display: flex;
              align-items: center;
              justify-content: space-between;
              padding: 10px 14px;
              border-bottom: 1px solid var(--border);
              font-size: 11px;
              font-weight: 600;
              letter-spacing: .08em;
              text-transform: uppercase;
              color: var(--muted);
          }
          .msg-jump-close {
              border: none;
              background: transparent;
              color: var(--muted);
              font-size: 16px;
              line-height: 1;
              cursor: pointer;
              padding: 2px 6px;
              border-radius: 6px;
          }
          .msg-jump-close:hover {
              background: rgba(20, 22, 26, .08);
              color: var(--text);
          }
          .msg-jump-list {
              flex: 1 1 auto;
              min-height: 0;
              overflow-y: auto;
              overscroll-behavior: contain;
              padding: 6px;
              display: flex;
              flex-direction: column;
              gap: 2px;
          }
          .msg-jump-item {
              display: flex;
              align-items: flex-start;
              gap: 8px;
              width: 100%;
              padding: 8px 10px;
              border: none;
              border-radius: 8px;
              background: transparent;
              color: var(--text);
              font-family: inherit;
              font-size: 12.5px;
              line-height: 1.4;
              text-align: left;
              cursor: pointer;
              transition: background-color .14s ease;
          }
          .msg-jump-item:hover {
              background: rgba(20, 22, 26, .06);
          }
          .msg-jump-item .jump-role {
              flex: 0 0 auto;
              width: 20px;
              height: 20px;
              display: inline-flex;
              align-items: center;
              justify-content: center;
              border-radius: 50%;
              font-size: 9px;
              font-weight: 700;
              color: #ffffff;
              margin-top: 1px;
          }
          .msg-jump-item.user .jump-role { background: var(--accent); }
          .msg-jump-item.ai .jump-role { background: #7d838f; }
          .msg-jump-item .jump-preview {
              flex: 1 1 auto;
              min-width: 0;
              overflow: hidden;
              display: -webkit-box;
              -webkit-line-clamp: 2;
              -webkit-box-orient: vertical;
              word-break: break-word;
          }
          .msg-jump-empty {
              padding: 16px;
              text-align: center;
              font-size: 12px;
              color: var(--muted);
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
              .composer {
                  gap: 8px;
                  padding: 10px 12px calc(10px + env(safe-area-inset-bottom, 0px));
              }
              .message-input {
                  gap: 8px;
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
              .msg-jump-btn {
                  right: 14px;
                  bottom: 132px;
                  width: 36px;
                  height: 36px;
              }
              .msg-jump-panel {
                  right: 14px;
                  bottom: 176px;
                  width: calc(100% - 28px);
                  max-width: none;
                  max-height: 55vh;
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
              <div class="composer">
                  <div class="composer-controls">
                      <button class="composer-toggle" id="thinkModeBtn" type="button" onclick="toggleThinkMode()" title="Enable or disable thinking mode">Think: Off</button>
                      <select class="composer-select" id="effortSelect" title="Reasoning effort" onchange="onEffortChange()">
                          <option value="none">Effort: None</option>
                          <option value="low">Effort: Low</option>
                          <option value="medium">Effort: Medium</option>
                          <option value="high">Effort: High</option>
                      </select>
                  </div>
                  <div class="message-input">
                      <textarea id="message-input" placeholder="Type a message..." onkeydown="handleInput(event)"></textarea>
                      <button onclick="sendMessage()">Send</button>
                  </div>
              </div>
              <button class="scroll-to-bottom" id="scrollToBottomBtn" onclick="scrollToBottom()" title="Scroll to bottom">▼</button>
              <button class="msg-jump-btn" id="msgJumpBtn" onclick="toggleMsgJump()" title="Jump to message">≡</button>
              <div class="msg-jump-panel" id="msgJumpPanel">
                  <div class="msg-jump-header">
                      <span>Jump to message</span>
                      <button class="msg-jump-close" type="button" onclick="toggleMsgJump()" title="Close">×</button>
                  </div>
                  <div class="msg-jump-list" id="msgJumpList"></div>
              </div>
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
          //   sessionId -> { streaming: bool, fullContent: string, aiDiv: HTMLElement|null, reader: ReadableStreamDefaultReader|null, status: string|null }
          const runtimeSessions = new Map();

          // Generation status labels surfaced in the session list.
          const STATUS_LABELS = {
              idle: '',
              waiting: 'Waiting…',
              generating: 'Generating…',
              thinking: 'Thinking…',
              finished: 'Done',
              error: 'Error'
          };

          function deriveSessionStatus(session) {
              const rt = runtimeSessions.get(session.id);
              if (rt && rt.status) return rt.status;
              if (session.messages && session.messages.length > 0) {
                  const last = session.messages[session.messages.length - 1];
                  if (last.role === 'user') return 'error';
              }
              return 'idle';
          }

          function setSessionStatus(sessionId, status) {
              const rt = getRuntime(sessionId);
              if (rt.status === status) return;
              rt.status = status;
              renderSessionList();
          }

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
                      reader: null,
                      status: null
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
              const jumpPanelEl = document.getElementById('msgJumpPanel');
              if (jumpPanelEl) jumpPanelEl.classList.remove('open');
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
                  const item = document.createElement('div');
                  item.className = 'session-item' + (session.id === currentSessionId ? ' active' : '');

                  const row = document.createElement('div');
                  row.className = 'session-row';

                  const status = deriveSessionStatus(session);

                  const main = document.createElement('button');
                  main.className = 'session-main';
                  main.type = 'button';
                  main.title = session.title || 'Chat';

                  const dot = document.createElement('span');
                  dot.className = 'session-dot' + (status !== 'idle' ? ' status-' + status : '');
                  main.appendChild(dot);

                  const name = document.createElement('span');
                  name.className = 'session-name';
                  name.textContent = session.title || 'New chat';
                  main.appendChild(name);

                  main.onclick = function () {
                      currentSessionId = session.id;
                      const s = loadSessionsStore();
                      s.activeId = session.id;
                      saveSessionsStore(s);
                      loadSessionIntoView(session.id);
                      renderSessionList();
                  };
                  row.appendChild(main);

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
                  row.appendChild(del);

                  item.appendChild(row);

                  if (status !== 'idle') {
                      const track = document.createElement('div');
                      track.className = 'session-track';

                      const statusLabel = document.createElement('span');
                      statusLabel.className = 'session-status status-' + status;
                      statusLabel.textContent = STATUS_LABELS[status] || '';
                      track.appendChild(statusLabel);

                      if (status === 'error') {
                          const msgs = session.messages || [];
                          const lastMsg = msgs[msgs.length - 1];
                          if (lastMsg && lastMsg.role === 'user') {
                              const resend = document.createElement('button');
                              resend.className = 'session-resend';
                              resend.type = 'button';
                              resend.title = 'Resend last message';
                              resend.textContent = '↻ Resend';
                              resend.onclick = function (e) {
                                  e.stopPropagation();
                                  resendFromSessionList(session.id);
                              };
                              track.appendChild(resend);
                          }
                      }

                      item.appendChild(track);
                  }

                  listEl.appendChild(item);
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
              const jumpPanelEl = document.getElementById('msgJumpPanel');
              if (jumpPanelEl) jumpPanelEl.classList.remove('open');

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

              // Re-attach the live thinking bubble (if any) before the AI bubble.
              rt.thinkDiv = null;
              if (rt.streaming && rt.thinkContent) {
                  const liveThink = buildThinkNode(rt.thinkContent, !!rt.thinkActive);
                  container.appendChild(liveThink);
                  rt.thinkDiv = liveThink;
              }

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
                  if (rt.stuck) {
                      if (rt.fullContent && rt.fullContent.length > 0) {
                          addStuckControls(rt.aiDiv, sessionId);
                      } else {
                          addResendControls(rt.aiDiv, sessionId);
                      }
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

          // ===== Message jump navigation (static visual aid) =====
          function toggleMsgJump() {
              const panel = document.getElementById('msgJumpPanel');
              if (!panel) return;
              if (panel.classList.contains('open')) {
                  panel.classList.remove('open');
              } else {
                  buildMsgJumpList();
                  panel.classList.add('open');
              }
          }

          function extractMessagePreview(msgEl) {
              let text = '';
              for (let n = msgEl.firstChild; n; n = n.nextSibling) {
                  if (n.nodeType === 3) {
                      text += n.textContent;
                  } else if (n.nodeType === 1 && n.classList) {
                      if (n.classList.contains('message-copy-button') ||
                          n.classList.contains('stuck-controls') ||
                          n.classList.contains('error-controls') ||
                          n.classList.contains('spinner')) {
                          continue;
                      }
                      if (n.classList.contains('code-block')) {
                          const langEl = n.querySelector('.code-language-label');
                          const codeEl = n.querySelector('.code-content');
                          const lang = langEl ? langEl.textContent : 'code';
                          const codeText = codeEl ? codeEl.textContent : '';
                          const firstLine = codeText.split('\n')[0].slice(0, 40);
                          text += ' [' + lang + ' code] ' + firstLine + ' ';
                          continue;
                      }
                      text += n.textContent || '';
                  }
              }
              const cleaned = text.replace(/\s+/g, ' ').trim();
              if (cleaned.length > 140) {
                  return cleaned.slice(0, 140) + '…';
              }
              return cleaned;
          }

          function buildMsgJumpList() {
              const list = document.getElementById('msgJumpList');
              if (!list) return;
              list.innerHTML = '';
              const container = document.getElementById('chat-messages');
              if (!container) return;

              const messages = container.querySelectorAll('.message');
              if (messages.length === 0) {
                  const empty = document.createElement('div');
                  empty.className = 'msg-jump-empty';
                  empty.textContent = 'No messages yet';
                  list.appendChild(empty);
                  return;
              }

              messages.forEach(function (msgEl) {
                  const isUser = msgEl.classList.contains('user-message');
                  const isThinking = msgEl.classList.contains('thinking');

                  let previewText = '';
                  if (isThinking) {
                      previewText = 'Thinking…';
                  } else {
                      previewText = extractMessagePreview(msgEl);
                  }

                  const item = document.createElement('button');
                  item.type = 'button';
                  item.className = 'msg-jump-item ' + (isUser ? 'user' : 'ai');

                  const role = document.createElement('span');
                  role.className = 'jump-role';
                  role.textContent = isUser ? 'U' : 'AI';
                  item.appendChild(role);

                  const preview = document.createElement('span');
                  preview.className = 'jump-preview';
                  preview.textContent = previewText || '(empty)';
                  item.appendChild(preview);

                  item.onclick = function () {
                      try {
                          msgEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
                      } catch (e) {
                          msgEl.scrollIntoView();
                      }
                      const panel = document.getElementById('msgJumpPanel');
                      if (panel) panel.classList.remove('open');
                  };

                  list.appendChild(item);
              });
          }

          // Close the jump panel when clicking outside it.
          document.addEventListener('click', function (e) {
              const panel = document.getElementById('msgJumpPanel');
              if (!panel || !panel.classList.contains('open')) return;
              const btn = document.getElementById('msgJumpBtn');
              if (panel.contains(e.target)) return;
              if (btn && (btn === e.target || btn.contains(e.target))) return;
              panel.classList.remove('open');
          });
          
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

          // Throttle DOM updates during streaming: many tokens can arrive per
          // animation frame, and calling renderMessageContent for every single
          // token is O(n^2) and blocks the main thread for big responses.
          let pendingRenderSessions = new Set();
          function scheduleRender(sessionId) {
              if (pendingRenderSessions.has(sessionId)) return;
              pendingRenderSessions.add(sessionId);
              requestAnimationFrame(function () {
                  pendingRenderSessions.delete(sessionId);
                  const rt = runtimeSessions.get(sessionId);
                  if (!rt) return;
                  if (currentSessionId !== sessionId) return;
                  
                  if (!rt.aiDiv || !document.body.contains(rt.aiDiv)) {
                      const div = document.createElement('div');
                      div.classList.add('message', 'ai-message');
                      chatMessages.appendChild(div);
                      rt.aiDiv = div;
                      aiMessageDiv = div;
                  }
                  
                  if (rt.aiDiv.classList.contains('thinking')) {
                      rt.aiDiv.classList.remove('thinking');
                  }
                  renderMessageContent(rt.aiDiv, rt.fullContent);
                  aiFullContent = rt.fullContent;
                  if (isAutoScrollLocked) {
                      scrollToBottom();
                  }
              });
          }

          // Watchdog: if a stream produces no tokens for this long, mark it
          // "stuck" and offer the user a Continue button.
          const STUCK_TIMEOUT = 60000;

          function resetStuckTimer(sessionId) {
              const rt = runtimeSessions.get(sessionId);
              if (!rt) return;
              if (rt.stuckTimer) clearTimeout(rt.stuckTimer);
              rt.stuckTimer = setTimeout(function () {
                  const rt2 = runtimeSessions.get(sessionId);
                  if (!rt2 || !rt2.streaming) return;
                  rt2.stuck = true;
                  rt2.continuing = false; // allow retry if this was a continue request
                  if (currentSessionId === sessionId && rt2.aiDiv) {
                      if (rt2.fullContent && rt2.fullContent.length > 0) {
                          addStuckControls(rt2.aiDiv, sessionId);
                      } else {
                          addResendControls(rt2.aiDiv, sessionId);
                      }
                  }
              }, STUCK_TIMEOUT);
          }

          function addStuckControls(aiDiv, sessionId) {
              if (!aiDiv) return;
              const existing = aiDiv.querySelector('.stuck-controls');
              if (existing) existing.remove();

              const controls = document.createElement('div');
              controls.className = 'stuck-controls';

              const span = document.createElement('span');
              span.textContent = '⚠️ Generation appears stuck';
              controls.appendChild(span);

              const btn = document.createElement('button');
              btn.className = 'action-button';
              btn.textContent = '▶ Continue';
              btn.onclick = function (e) {
                  e.stopPropagation();
                  continueGeneration(sessionId);
              };
              controls.appendChild(btn);

              aiDiv.appendChild(controls);
          }

          function addResendControls(aiDiv, sessionId) {
              if (!aiDiv) return;
              if (aiDiv.classList.contains('thinking')) {
                  aiDiv.classList.remove('thinking');
                  aiDiv.innerHTML = '';
              }
              const existing = aiDiv.querySelector('.error-controls, .stuck-controls');
              if (existing) existing.remove();

              const controls = document.createElement('div');
              controls.className = 'error-controls';

              const span = document.createElement('span');
              span.textContent = '⚠️ No response received.';
              controls.appendChild(span);

              const btn = document.createElement('button');
              btn.className = 'action-button';
              btn.textContent = '↻ Resend';
              btn.onclick = function (e) {
                  e.stopPropagation();
                  resendLastMessage(sessionId);
              };
              controls.appendChild(btn);

              aiDiv.appendChild(controls);
          }

          function resendLastMessage(sessionId) {
              const store = loadSessionsStore();
              const session = store.sessions.find(function (s) { return s.id === sessionId; });
              if (!session) return;

              let lastUserIdx = -1;
              for (let i = session.messages.length - 1; i >= 0; i--) {
                  if (session.messages[i].role === 'user') {
                      lastUserIdx = i;
                      break;
                  }
              }
              if (lastUserIdx === -1) return;
              // Only resend if no assistant message follows the user message
              if (lastUserIdx < session.messages.length - 1) return;

              const lastUserMsg = session.messages[lastUserIdx];
              session.messages.splice(lastUserIdx, 1);
              saveSessionsStore(store);

              // Force resync so the backend sees a clean transcript on the retry
              backendSyncedSessions.delete(sessionId);

              if (currentSessionId === sessionId) {
                  const rt = runtimeSessions.get(sessionId);
                  if (rt && rt.aiDiv && rt.aiDiv.parentNode) {
                      rt.aiDiv.parentNode.removeChild(rt.aiDiv);
                  }
                  if (rt) {
                      rt.aiDiv = null;
                      rt.fullContent = '';
                      rt.streaming = false;
                      rt.stuck = false;
                      if (rt.stuckTimer) { clearTimeout(rt.stuckTimer); rt.stuckTimer = null; }
                      if (rt.reader) { try { rt.reader.cancel(); } catch (e) {} rt.reader = null; }
                  }

                  // Remove the last user bubble from the DOM so we don't duplicate it
                  const container = document.getElementById('chat-messages');
                  const userBubbles = container.querySelectorAll('.user-message');
                  if (userBubbles.length > 0) {
                      userBubbles[userBubbles.length - 1].remove();
                  }

                  const input = document.getElementById('message-input');
                  input.value = lastUserMsg.content;
                  input.disabled = false;
                  isGenerating = false;
                  sendMessage();
              }
          }

          // Resend from the session list (sidebar) without needing to open the
          // conversation manually. Switches to the target session first so the
          // existing resendLastMessage flow (which operates on the current
          // session) can run.
          function resendFromSessionList(sessionId) {
              if (currentSessionId !== sessionId) {
                  currentSessionId = sessionId;
                  const s = loadSessionsStore();
                  s.activeId = sessionId;
                  saveSessionsStore(s);
                  loadSessionIntoView(sessionId);
                  renderSessionList();
              }
              resendLastMessage(sessionId);
          }

          let continueEpochCounter = 0;

          function continueGeneration(sessionId) {
              const rt = runtimeSessions.get(sessionId);
              if (!rt) return;
              if (rt.continuing) return;

              const myEpoch = ++continueEpochCounter;
              rt.continuing = true;
              rt.continueEpoch = myEpoch;

              function isStale() {
                  return rt.continueEpoch !== myEpoch;
              }

              // Cancel the stuck reader deliberately; the catch handlers below
              // check intentionalCancel so the cancellation doesn't surface as an
              // error UI.
              if (rt.reader) {
                  rt.intentionalCancel = true;
                  try { rt.reader.cancel(); } catch (e) {}
              }

              rt.streaming = false;
              rt.stuck = false;
              if (rt.stuckTimer) { clearTimeout(rt.stuckTimer); rt.stuckTimer = null; }

              if (rt.aiDiv) {
                  const controls = rt.aiDiv.querySelector('.stuck-controls, .error-controls');
                  if (controls) controls.remove();
              }

              // Empty partial → fall back to a plain resend
              if (!rt.fullContent || rt.fullContent.length === 0) {
                  rt.continuing = false;
                  resendLastMessage(sessionId);
                  return;
              }

              const store = loadSessionsStore();
              const session = store.sessions.find(function (s) { return s.id === sessionId; });
              if (!session) {
                  rt.continuing = false;
                  return;
              }

              // Build the transcript with the partial assistant content as the
              // last assistant turn so the model knows where to continue from.
              const parts = [];
              session.messages.forEach(function (m) {
                  const role = m.role === 'user' ? 'User' : 'Assistant';
                  parts.push(role + ': ' + m.content);
              });
              parts.push('Assistant: ' + rt.fullContent);
              parts.push('User: Continue exactly from where you left off. Do not repeat anything you already said.');
              const transcript = parts.join('\n\n');

              backendSyncedSessions.delete(sessionId);

              rt.streaming = true;
              rt.status = 'waiting';
              renderSessionList();
              isGenerating = true;
              const input = document.getElementById('message-input');
              if (input) input.disabled = true;

              window.SESSION_ID = sessionId;

              function finalizeContinue() {
                  rt.streaming = false;
                  rt.reader = null;
                  if (rt.stuckTimer) { clearTimeout(rt.stuckTimer); rt.stuckTimer = null; }

                  // Only commit if this continue request is still the latest one
                  if (isStale()) {
                      return;
                  }

                  rt.status = (rt.fullContent && rt.fullContent.length > 0) ? 'finished' : 'error';
                  renderSessionList();

                  const store2 = loadSessionsStore();
                  const session2 = store2.sessions.find(function (s) { return s.id === sessionId; });
                  if (session2 && rt.fullContent && rt.fullContent.length > 0) {
                      session2.messages.push({ role: 'assistant', content: rt.fullContent });
                      session2.updatedAt = Date.now();
                      saveSessionsStore(store2);
                  }

                  rt.continuing = false;

                  if (currentSessionId === sessionId) {
                      if (rt.aiDiv && rt.aiDiv.parentNode) {
                          if (rt.aiDiv.classList.contains('thinking')) {
                              rt.aiDiv.classList.remove('thinking');
                          }
                          renderMessageContent(rt.aiDiv, rt.fullContent);
                      }
                      aiFullContent = '';
                      syncComposerState();
                      renderSessionList();
                  }
              }

              fetch('/reset', {
                  method: 'POST',
                  headers: { 'X-Session-Id': sessionId }
              }).then(function () {
                  return fetch('/message', {
                      method: 'POST',
                      headers: {
                          'Content-Type': 'application/json',
                          'X-Session-Id': sessionId
                      },
                      body: JSON.stringify({ message: transcript })
                  });
              }).then(function (response) {
                  if (!response.ok) throw new Error('HTTP ' + response.status);
                  if (isStale()) return;

                  const reader = response.body.getReader();
                  rt.reader = reader;
                  const decoder = new TextDecoder();

                  let sseBuffer = '';
                  let streamDone = false;

                  function processSSELine(line) {
                      if (!line.startsWith('data: ')) return;
                      const data = line.substring(6);
                      if (data === '[DONE]') {
                          streamDone = true;
                          finalizeContinue();
                          return;
                      }
                      try {
                          const parsed = JSON.parse(data);
                          if (parsed.content) {
                              const contentWithLineBreaks = parsed.content.replace(/\\n/g, '\n');
                              rt.fullContent += contentWithLineBreaks;

                              if (rt.status !== 'generating') {
                                  setSessionStatus(sessionId, 'generating');
                              }

                              if (rt.stuck) {
                                  rt.stuck = false;
                                  if (rt.aiDiv) {
                                      const ctrl = rt.aiDiv.querySelector('.stuck-controls, .error-controls');
                                      if (ctrl) ctrl.remove();
                                  }
                              }
                              resetStuckTimer(sessionId);

                              if (currentSessionId === sessionId) {
                                  scheduleRender(sessionId);
                              }
                          }
                      } catch (e) {
                          console.error('Error parsing JSON:', e, 'Data:', data);
                      }
                  }

                  function processStream(result) {
                      if (result.done) {
                          let idx;
                          while ((idx = sseBuffer.indexOf('\n\n')) !== -1) {
                              const line = sseBuffer.substring(0, idx);
                              sseBuffer = sseBuffer.substring(idx + 2);
                              processSSELine(line);
                              if (streamDone) return;
                          }
                          if (sseBuffer.trim()) processSSELine(sseBuffer);
                          if (rt.streaming && !streamDone) {
                              finalizeContinue();
                          }
                          return;
                      }
                      const chunk = decoder.decode(result.value, { stream: true });
                      sseBuffer += chunk;
                      let idx;
                      while ((idx = sseBuffer.indexOf('\n\n')) !== -1) {
                          const line = sseBuffer.substring(0, idx);
                          sseBuffer = sseBuffer.substring(idx + 2);
                          processSSELine(line);
                          if (streamDone) return;
                      }
                      if (streamDone) return;
                      return reader.read().then(processStream);
                  }

                  resetStuckTimer(sessionId);
                  return reader.read().then(processStream);
              }).catch(function (error) {
                  if (rt.intentionalCancel) {
                      rt.intentionalCancel = false;
                      return;
                  }
                  if (isStale()) return;
                  console.error('Continue error:', error);
                  backendSyncedSessions.delete(sessionId);
                  rt.streaming = false;
                  rt.continuing = false;
                  rt.reader = null;
                  if (rt.stuckTimer) { clearTimeout(rt.stuckTimer); rt.stuckTimer = null; }
                  rt.status = 'error';
                  renderSessionList();

                  if (currentSessionId === sessionId && rt.aiDiv && rt.aiDiv.parentNode) {
                      if (rt.fullContent && rt.fullContent.length > 0) {
                          if (rt.aiDiv.classList.contains('thinking')) {
                              rt.aiDiv.classList.remove('thinking');
                          }
                          renderMessageContent(rt.aiDiv, rt.fullContent);
                          rt.stuck = true;
                          addStuckControls(rt.aiDiv, sessionId);
                      } else {
                          rt.aiDiv.classList.remove('thinking');
                          rt.aiDiv.innerHTML = '';
                          const errControls = document.createElement('div');
                          errControls.className = 'error-controls';
                          const msgSpan = document.createElement('span');
                          msgSpan.textContent = '⚠️ Connection failed.';
                          errControls.appendChild(msgSpan);
                          const resendBtn = document.createElement('button');
                          resendBtn.className = 'action-button';
                          resendBtn.textContent = '↻ Resend';
                          resendBtn.onclick = function (e) {
                              e.stopPropagation();
                              resendLastMessage(sessionId);
                          };
                          errControls.appendChild(resendBtn);
                          rt.aiDiv.appendChild(errControls);
                      }
                  }
                  syncComposerState();
              });
          }

          // Finalize a stream: saves the assistant message when there is one,
          // and otherwise shows either an error+resend UI (empty response) or a
          // continue UI (partial response that was marked incomplete).
          function finalizeSessionStream(sessionId, fullResponse, options) {
              options = options || {};
              const incomplete = options.incomplete || false;
              const errorMessage = options.errorMessage || null;

              const store = loadSessionsStore();
              const session = store.sessions.find(function (s) { return s.id === sessionId; });
              if (!session) return;

              const rt = runtimeSessions.get(sessionId);
              if (rt && rt.stuckTimer) { clearTimeout(rt.stuckTimer); rt.stuckTimer = null; }
              if (rt) rt.stuck = false;
              if (rt) {
                  rt.thinkActive = false;
                  if (rt.thinkDiv && rt.thinkDiv.parentNode) {
                      updateThinkNode(rt.thinkDiv, rt.thinkContent, false);
                  }
              }

              if (fullResponse && fullResponse.length > 0) {
                  const assistantMsg = { role: 'assistant', content: fullResponse };
                  if (rt && rt.thinkContent) assistantMsg.reasoning = rt.thinkContent;
                  session.messages.push(assistantMsg);
                  session.updatedAt = Date.now();
                  saveSessionsStore(store);
              }

              if (rt) {
                  rt.streaming = false;
                  rt.reader = null;
                  if (errorMessage || incomplete || !fullResponse || fullResponse.length === 0) {
                      rt.status = 'error';
                  } else {
                      rt.status = 'finished';
                  }
              }
              renderSessionList();

              if (currentSessionId === sessionId) {
                  let aiDiv = rt && rt.aiDiv;
                  if (rt && !aiDiv && (!fullResponse || fullResponse.length === 0) && rt.thinkDiv) {
                      // The spinner bubble was replaced by the thinking bubble; create
                      // a bubble so the error/resend controls can still be shown.
                      aiDiv = document.createElement('div');
                      aiDiv.classList.add('message', 'ai-message');
                      chatMessages.appendChild(aiDiv);
                      rt.aiDiv = aiDiv;
                  }
                  if (aiDiv && aiDiv.parentNode) {
                      if (!fullResponse || fullResponse.length === 0) {
                          aiDiv.classList.remove('thinking');
                          aiDiv.innerHTML = '';
                          const errControls = document.createElement('div');
                          errControls.className = 'error-controls';
                          const msgSpan = document.createElement('span');
                          msgSpan.textContent = errorMessage || '⚠️ No response received.';
                          errControls.appendChild(msgSpan);
                          const resendBtn = document.createElement('button');
                          resendBtn.className = 'action-button';
                          resendBtn.textContent = '↻ Resend';
                          resendBtn.onclick = function (e) {
                              e.stopPropagation();
                              resendLastMessage(sessionId);
                          };
                          errControls.appendChild(resendBtn);
                          aiDiv.appendChild(errControls);
                      } else {
                          if (aiDiv.classList.contains('thinking')) {
                              aiDiv.classList.remove('thinking');
                          }
                          renderMessageContent(aiDiv, fullResponse);
                          if (incomplete) {
                              rt.stuck = true;
                              addStuckControls(aiDiv, sessionId);
                          }
                      }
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
            if (currentSessionId) {
                const guardRt = runtimeSessions.get(currentSessionId);
                if (guardRt && guardRt.streaming) return;
            }
            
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

            // Set up live runtime state for this session BEFORE starting the fetch,
            // so switching away and back will correctly re-attach.
            const sessionId = currentSessionId;
            const rt = getRuntime(sessionId);
            rt.streaming = true;
            rt.fullContent = '';
            rt.aiDiv = null;
            rt.status = 'waiting';
            renderSessionList();

            // Reset think-stream state and read the Think / Effort controls.
            rt.thinkContent = '';
            rt.thinkDiv = null;
            rt.thinkActive = false;
            const thinkBtnEl = document.getElementById('thinkModeBtn');
            const effortEl = document.getElementById('effortSelect');
            const thinkOn = !!(thinkBtnEl && thinkBtnEl.classList.contains('active'));
            const thinkEffort = effortEl ? effortEl.value : 'none';

            // Does the backend already know this session's history during this
            // page load? If not, we must reset + send the full transcript so the
            // AI receives the entire conversation after a server restart.
            let needsSync = !backendSyncedSessions.has(sessionId);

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

            // If we previously synced this session during this page load, verify
            // the backend still holds it. A server restart wipes in-memory sessions,
            // so this check detects that and forces a transcript resend.
            let statusCheck;
            if (!needsSync) {
              statusCheck = fetch('/session-status', {
                method: 'POST',
                headers: { 'X-Session-Id': sessionId }
              }).then(function (r) { return r.json(); })
                .then(function (data) { return !!data.existed; })
                .catch(function () { return false; });
            } else {
              statusCheck = Promise.resolve(false);
            }

            statusCheck.then(function (existed) {
              if (!existed) {
                needsSync = true;
              }
              let initPromise;
              if (needsSync) {
                initPromise = fetch('/reset', {
                  method: 'POST',
                  headers: { 'X-Session-Id': sessionId }
                });
              } else {
                initPromise = Promise.resolve();
              }
              return initPromise.then(function () {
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
                  body: JSON.stringify({ message: bodyMessage, think: thinkOn, effort: thinkEffort })
                });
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
              
              // Buffer partial SSE lines across network chunks. Without this,
              // large streaming responses lose tokens whenever a chunk boundary
              // lands in the middle of a data event.
              let sseBuffer = '';
              let streamDone = false;

              function processSSELine(line) {
                if (!line.startsWith('data: ')) return;
                const data = line.substring(6);

                // Reasoning (thinking) tokens arrive in their own field.
                if (data.startsWith('{"reasoning"')) {
                  try {
                    const pr = JSON.parse(data);
                    onReasoningToken(sessionId, pr.reasoning || '');
                  } catch (e) {
                    console.error('Error parsing reasoning JSON:', e, 'Data:', data);
                  }
                  return;
                }

                if (data === '[DONE]') {
                  streamDone = true;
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

                    if (rt.status !== 'generating') {
                        setSessionStatus(sessionId, 'generating');
                    }

                    // Clear any stuck indicator — we just received a new token
                    if (rt.stuck) {
                        rt.stuck = false;
                        if (rt.aiDiv) {
                            const ctrl = rt.aiDiv.querySelector('.stuck-controls, .error-controls');
                            if (ctrl) ctrl.remove();
                        }
                    }

                    resetStuckTimer(sessionId);

                    // The answer started: the thinking phase is over.
                    if (rt.thinkActive) {
                        rt.thinkActive = false;
                        if (rt.thinkDiv && rt.thinkDiv.parentNode) {
                            updateThinkNode(rt.thinkDiv, rt.thinkContent, false);
                        }
                    }

                    // Only touch the DOM if the user is still viewing this session
                    if (currentSessionId === sessionId) {
                        scheduleRender(sessionId);
                    }
                  }
                } catch (e) {
                  console.error('Error parsing JSON:', e, 'Data:', data);
                }
              }

              function processStream(result) {
                if (result.done) {
                  // Flush any remaining buffered events
                  let idx;
                  while ((idx = sseBuffer.indexOf('\n\n')) !== -1) {
                    const line = sseBuffer.substring(0, idx);
                    sseBuffer = sseBuffer.substring(idx + 2);
                    processSSELine(line);
                    if (streamDone) return;
                  }
                  if (sseBuffer.trim()) {
                    processSSELine(sseBuffer);
                    sseBuffer = '';
                  }
                  if (rt.streaming) {
                    // Stream ended without a [DONE] marker: content is partial.
                    // Mark for resync on next send so the backend stays aligned.
                    backendSyncedSessions.delete(sessionId);
                    finalizeSessionStream(sessionId, rt.fullContent, { incomplete: true });
                  }
                  return;
                }

                const chunk = decoder.decode(result.value, { stream: true });
                sseBuffer += chunk;

                let idx;
                while ((idx = sseBuffer.indexOf('\n\n')) !== -1) {
                  const line = sseBuffer.substring(0, idx);
                  sseBuffer = sseBuffer.substring(idx + 2);
                  processSSELine(line);
                  if (streamDone) return;
                }

                if (streamDone) return;
                return reader.read().then(processStream);
              }

              resetStuckTimer(sessionId);
              return reader.read().then(processStream);
            })
            .catch(function(error) {
              // Intentional cancel from continueGeneration: swallow quietly.
              if (rt.intentionalCancel) {
                  rt.intentionalCancel = false;
                  return;
              }
              console.error('Error:', error);
              // Mark the session as needing resync so the next send replays the
              // full transcript and the backend state stays aligned.
              backendSyncedSessions.delete(sessionId);
              if (rt && rt.stuckTimer) {
                  clearTimeout(rt.stuckTimer);
                  rt.stuckTimer = null;
              }
              if (rt.streaming) {
                  finalizeSessionStream(sessionId, rt.fullContent, {
                      incomplete: true,
                      errorMessage: '⚠️ Connection error. Please try again.'
                  });
              }
            });
          }
          
          function resetChat() {
            if (currentSessionId) {
              const rt = runtimeSessions.get(currentSessionId);
              if (rt) {
                if (rt.reader) { try { rt.reader.cancel(); } catch (e) {} rt.reader = null; }
                if (rt.stuckTimer) { clearTimeout(rt.stuckTimer); rt.stuckTimer = null; }
                rt.streaming = false;
                rt.stuck = false;
                rt.aiDiv = null;
                rt.fullContent = '';
                rt.status = 'idle';
              }
            }
            fetch('/reset', { method: 'POST' });
            document.getElementById('chat-messages').innerHTML = '';
            aiMessageDiv = null;
            aiFullContent = '';
            isAutoScrollLocked = true;
            scrollToBottomBtn.classList.remove('visible');
            const jumpPanelEl = document.getElementById('msgJumpPanel');
            if (jumpPanelEl) jumpPanelEl.classList.remove('open');
            isGenerating = false;
            const input = document.getElementById('message-input');
            if (input) input.disabled = false;
            renderSessionList();
          }
          
          function toggleThinkMode() {
              const btn = document.getElementById('thinkModeBtn');
              if (!btn) return;
              const isActive = btn.classList.toggle('active');
              btn.textContent = isActive ? 'Think: On' : 'Think: Off';
              const effortSel = document.getElementById('effortSelect');
              if (effortSel) {
                  if (isActive && effortSel.value === 'none') {
                      effortSel.value = 'high';
                  } else if (!isActive) {
                      effortSel.value = 'none';
                  }
              }
          }

          // Keep the Think button in sync with the Effort select.
          function onEffortChange() {
              const btn = document.getElementById('thinkModeBtn');
              const sel = document.getElementById('effortSelect');
              if (!btn || !sel) return;
              const wantOn = sel.value !== 'none';
              if (btn.classList.contains('active') !== wantOn) {
                  btn.classList.toggle('active', wantOn);
                  btn.textContent = wantOn ? 'Think: On' : 'Think: Off';
              }
          }

          // ===== Thinking bubble (separate from the response bubble) =====
          function updateThinkNode(div, text, active) {
              div.classList.toggle('done', !active);
              const label = div.querySelector('.think-label');
              if (label) label.textContent = active ? 'Thinking…' : 'Thought process';
              const body = div.querySelector('.think-body');
              if (body && body.textContent !== text) body.textContent = text;
          }

          function buildThinkNode(text, active) {
              const div = document.createElement('div');
              div.classList.add('message', 'think-message');
              const head = document.createElement('div');
              head.className = 'think-head';
              const sp = document.createElement('span');
              sp.className = 'think-spinner';
              head.appendChild(sp);
              const label = document.createElement('span');
              label.className = 'think-label';
              head.appendChild(label);
              div.appendChild(head);
              const body = document.createElement('div');
              body.className = 'think-body';
              div.appendChild(body);
              updateThinkNode(div, text || '', active);
              return div;
          }

          function onReasoningToken(sessionId, text) {
              const rt = getRuntime(sessionId);
              rt.thinkContent = (rt.thinkContent || '') + text;
              rt.thinkActive = true;
              if (rt.status !== 'thinking') {
                  setSessionStatus(sessionId, 'thinking');
              }
              resetStuckTimer(sessionId);
              if (currentSessionId === sessionId) {
                  scheduleThinkRender(sessionId);
              }
          }

          let pendingThinkRenders = new Set();
          function scheduleThinkRender(sessionId) {
              if (pendingThinkRenders.has(sessionId)) return;
              pendingThinkRenders.add(sessionId);
              requestAnimationFrame(function () {
                  pendingThinkRenders.delete(sessionId);
                  const rt = runtimeSessions.get(sessionId);
                  if (!rt || currentSessionId !== sessionId) return;

                  // Replace the plain loading spinner with the thinking bubble.
                  if (rt.aiDiv && rt.aiDiv.classList.contains('thinking')) {
                      if (rt.aiDiv.parentNode) rt.aiDiv.parentNode.removeChild(rt.aiDiv);
                      rt.aiDiv = null;
                      aiMessageDiv = null;
                  }

                  if (!rt.thinkDiv || !document.body.contains(rt.thinkDiv)) {
                      rt.thinkDiv = buildThinkNode(rt.thinkContent, rt.thinkActive);
                      chatMessages.appendChild(rt.thinkDiv);
                  } else {
                      updateThinkNode(rt.thinkDiv, rt.thinkContent, rt.thinkActive);
                  }
                  if (isAutoScrollLocked) {
                      scrollToBottom();
                  }
              });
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
              const jumpPanelEl = document.getElementById('msgJumpPanel');
              if (jumpPanelEl) jumpPanelEl.classList.remove('open');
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