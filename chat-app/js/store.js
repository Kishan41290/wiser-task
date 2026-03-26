const Store = {
  KEYS: {
    USERS: 'chat_users',
    GROUPS: 'chat_groups',
    MESSAGES: 'chat_messages',
    CURRENT_USER: 'chat_current_user'
  },

  init() {
    if (!localStorage.getItem(this.KEYS.GROUPS)) {
      const defaultGroups = [
        { id: 'group_general', name: 'General Chat' },
        { id: 'group_frontend', name: 'Frontend Dev' }
      ];
      localStorage.setItem(this.KEYS.GROUPS, JSON.stringify(defaultGroups));
    }
    
    if (!localStorage.getItem(this.KEYS.USERS)) {
      localStorage.setItem(this.KEYS.USERS, JSON.stringify([]));
    }

    if (!localStorage.getItem(this.KEYS.MESSAGES)) {
      localStorage.setItem(this.KEYS.MESSAGES, JSON.stringify([]));
    }
  },

  setCurrentUser(username) {
    const existingUsers = this.getUsers();
    let user = existingUsers.find(u => u.name.toLowerCase() === username.toLowerCase());
    
    if (!user) {
      user = { 
        id: 'user_' + Date.now() + '_' + Math.floor(Math.random() * 1000), 
        name: username 
      };
      this.addUser(user);
    }
    
    sessionStorage.setItem(this.KEYS.CURRENT_USER, JSON.stringify(user));
    return user;
  },

  getCurrentUser() {
    const stored = sessionStorage.getItem(this.KEYS.CURRENT_USER);
    return stored ? JSON.parse(stored) : null;
  },
  
  logout() {
    sessionStorage.removeItem(this.KEYS.CURRENT_USER);
  },

  getUsers() {
    return JSON.parse(localStorage.getItem(this.KEYS.USERS)) || [];
  },

  addUser(user) {
    const users = this.getUsers();
    if (!users.find(u => u.name === user.name)) {
      users.push(user);
      localStorage.setItem(this.KEYS.USERS, JSON.stringify(users));
      window.dispatchEvent(new Event('chatDataUpdated'));
    }
  },

  getGroups() {
    return JSON.parse(localStorage.getItem(this.KEYS.GROUPS)) || [];
  },

  getMessages() {
    return JSON.parse(localStorage.getItem(this.KEYS.MESSAGES)) || [];
  },

  saveMessage(msg) {
    const messages = this.getMessages();
    const newMessage = {
      ...msg,
      id: 'msg_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9),
      timestamp: Date.now()
    };
    messages.push(newMessage);
    localStorage.setItem(this.KEYS.MESSAGES, JSON.stringify(messages));
    return newMessage;
  },

  deleteMessage(id) {
    let messages = this.getMessages();
    messages = messages.filter(m => m.id !== id);
    localStorage.setItem(this.KEYS.MESSAGES, JSON.stringify(messages));
  }
};

Store.init();
