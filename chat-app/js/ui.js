const UI = {
  elements: {
    loginModal: document.getElementById('login-modal'),
    loginForm: document.getElementById('login-form'),
    loginUsername: document.getElementById('login-username'),
    currentUsername: document.getElementById('current-username'),
    userList: document.getElementById('user-list'),
    groupList: document.getElementById('group-list'),
    messagesContainer: document.getElementById('messages-container'),
    messageForm: document.getElementById('message-form'),
    messageInput: document.getElementById('message-input'),
    sendBtn: document.getElementById('send-btn'),
    activeChatTitle: document.getElementById('active-chat-title')
  },

  showLogin() {
    this.elements.loginModal.classList.remove('hidden');
    this.elements.loginUsername.focus();
  },

  hideLogin() {
    this.elements.loginModal.classList.add('hidden');
  },

  updateCurrentUser(user) {
    this.elements.currentUsername.textContent = user.name;
    this.hideLogin();
  },

  renderUserList(users, activeUserId) {
    const currentUser = Store.getCurrentUser();
    this.elements.userList.innerHTML = '';
    
    users.forEach(user => {
      if (currentUser && user.id === currentUser.id) return;

      const li = document.createElement('li');
      li.dataset.id = user.id;
      li.dataset.type = 'private';
      li.dataset.name = user.name;
      
      if (activeUserId === user.id) {
        li.classList.add('active');
      }

      const avatar = document.createElement('div');
      avatar.classList.add('avatar');
      avatar.textContent = user.name.charAt(0).toUpperCase();

      const nameSpan = document.createElement('span');
      nameSpan.textContent = user.name;

      li.appendChild(avatar);
      li.appendChild(nameSpan);

      li.addEventListener('click', () => {
        window.dispatchEvent(new CustomEvent('chatSelected', {
          detail: { id: user.id, name: user.name, type: 'private' }
        }));
      });

      this.elements.userList.appendChild(li);
    });
  },

  renderGroupList(groups, activeGroupId) {
    this.elements.groupList.innerHTML = '';
    
    groups.forEach(group => {
      const li = document.createElement('li');
      li.dataset.id = group.id;
      li.dataset.type = 'group';
      li.dataset.name = group.name;

      if (activeGroupId === group.id) {
        li.classList.add('active');
      }

      const avatar = document.createElement('div');
      avatar.classList.add('avatar');
      avatar.style.backgroundColor = '#10B981';
      avatar.textContent = '#';

      const nameSpan = document.createElement('span');
      nameSpan.textContent = group.name;

      li.appendChild(avatar);
      li.appendChild(nameSpan);

      li.addEventListener('click', () => {
        window.dispatchEvent(new CustomEvent('chatSelected', {
          detail: { id: group.id, name: group.name, type: 'group' }
        }));
      });

      this.elements.groupList.appendChild(li);
    });
  },

  setActiveChat(name, type) {
    this.elements.activeChatTitle.textContent = type === 'group' ? `# ${name}` : `${name}`;
    this.elements.messageInput.disabled = false;
    this.elements.sendBtn.disabled = this.elements.messageInput.value.trim() === '';
    this.elements.messageInput.focus();
  },

  renderMessages(messages, currentUser) {
    this.elements.messagesContainer.innerHTML = '';

    if (messages.length === 0) {
      this.elements.messagesContainer.innerHTML = '<div class="welcome-placeholder"><p>No messages yet. Say hello!</p></div>';
      return;
    }

    messages.forEach(msg => {
      const isSent = msg.senderId === currentUser.id;
      
      const wrapper = document.createElement('div');
      wrapper.classList.add('message-wrapper', isSent ? 'sent' : 'received');
      wrapper.id = 'msg-wrap-' + msg.id;

      const bubble = document.createElement('div');
      bubble.classList.add('message-bubble');
      bubble.textContent = msg.message;

      const meta = document.createElement('div');
      meta.classList.add('message-meta');

      if (!isSent && msg.type === 'group') {
        const senderName = document.createElement('span');
        senderName.classList.add('sender-name');
        
        const users = Store.getUsers();
        const sender = users.find(u => u.id === msg.senderId);
        senderName.textContent = sender ? sender.name : 'Unknown User';
        meta.appendChild(senderName);
      }

      const timeSpan = document.createElement('span');
      const date = new Date(msg.timestamp);
      timeSpan.textContent = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      meta.appendChild(timeSpan);

      if (isSent) {
        const deleteBtn = document.createElement('button');
        deleteBtn.classList.add('delete-btn');
        deleteBtn.textContent = 'Delete';
        deleteBtn.addEventListener('click', () => {
          if (confirm('Delete this message?')) {
            window.dispatchEvent(new CustomEvent('messageDeleted', { detail: msg.id }));
          }
        });
        meta.appendChild(deleteBtn);
      }

      wrapper.appendChild(bubble);
      wrapper.appendChild(meta);

      this.elements.messagesContainer.appendChild(wrapper);
    });

    this.scrollToBottom();
  },

  scrollToBottom() {
    this.elements.messagesContainer.scrollTop = this.elements.messagesContainer.scrollHeight;
  },

  clearInput() {
    this.elements.messageInput.value = '';
    this.elements.sendBtn.disabled = true;
  }
};
