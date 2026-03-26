const Chat = {
  activeChat: null,

  init() {
    this.loadSidebars();
  },

  loadSidebars() {
    const users = Store.getUsers();
    const groups = Store.getGroups();
    
    UI.renderGroupList(groups, this.activeChat?.type === 'group' ? this.activeChat.id : null);
    UI.renderUserList(users, this.activeChat?.type === 'private' ? this.activeChat.id : null);
  },

  selectChat(chatInfo) {
    this.activeChat = chatInfo;
    UI.setActiveChat(chatInfo.name, chatInfo.type);
    this.loadSidebars();
    this.loadMessages();
  },

  loadMessages() {
    if (!this.activeChat) return;

    const allMessages = Store.getMessages();
    const currentUser = Store.getCurrentUser();

    let filteredMessages = [];

    if (this.activeChat.type === 'group') {
      filteredMessages = allMessages.filter(m => m.groupId === this.activeChat.id);
    } else {
      filteredMessages = allMessages.filter(m => 
        (m.senderId === currentUser.id && m.receiverId === this.activeChat.id) || 
        (m.senderId === this.activeChat.id && m.receiverId === currentUser.id)
      );
    }
    
    filteredMessages.sort((a,b) => a.timestamp - b.timestamp);

    UI.renderMessages(filteredMessages, currentUser);
  },

  sendMessage(text) {
    if (!this.activeChat || !text.trim()) return;

    const currentUser = Store.getCurrentUser();

    const messageObj = {
      senderId: currentUser.id,
      receiverId: this.activeChat.type === 'private' ? this.activeChat.id : null,
      groupId: this.activeChat.type === 'group' ? this.activeChat.id : null,
      message: text.trim(),
      type: this.activeChat.type
    };

    Store.saveMessage(messageObj);
    this.loadMessages();
  },

  deleteMessage(msgId) {
    Store.deleteMessage(msgId);
    this.loadMessages();
  }
};
