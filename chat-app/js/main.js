document.addEventListener('DOMContentLoaded', () => {
  const currentUser = Store.getCurrentUser();

  if (!currentUser) {
    UI.showLogin();
  } else {
    UI.updateCurrentUser(currentUser);
    Chat.init();
  }

  UI.elements.loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const username = UI.elements.loginUsername.value.trim();
    if (username) {
      const user = Store.setCurrentUser(username);
      UI.updateCurrentUser(user);
      Chat.init();
    }
  });

  UI.elements.messageForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = UI.elements.messageInput.value;
    if (text.trim()) {
      Chat.sendMessage(text);
      UI.clearInput();
    }
  });

  UI.elements.messageInput.addEventListener('input', (e) => {
    UI.elements.sendBtn.disabled = e.target.value.trim() === '';
  });

  window.addEventListener('chatSelected', (e) => {
    Chat.selectChat(e.detail);
  });

  window.addEventListener('messageDeleted', (e) => {
    Chat.deleteMessage(e.detail);
  });

  window.addEventListener('chatDataUpdated', () => {
    Chat.loadSidebars(); 
  });

  window.addEventListener('storage', (e) => {
    if (e.key === Store.KEYS.MESSAGES) {
      if (Chat.activeChat) {
        Chat.loadMessages();
      }
    } else if (e.key === Store.KEYS.USERS || e.key === Store.KEYS.GROUPS) {
      Chat.loadSidebars();
    }
  });
});
