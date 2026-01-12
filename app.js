// app.js
document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const filterButton = document.getElementById('filterButton');
    const filterPanel = document.getElementById('filterPanel');
    const chatMenuButton = document.getElementById('chatMenuButton');
    const contextPanel = document.getElementById('contextPanel');
    const closePanelButton = document.querySelector('.close-panel');
    const messageInput = document.querySelector('.message-input input');
    const suggestedReplies = document.querySelectorAll('.suggested-reply');
    
    // Sample data
    const chats = [
        {
            id: 1,
            name: "Team Project",
            avatar: "https://via.placeholder.com/48/128C7E/FFFFFF?text=TP",
            lastMessage: "Let's discuss the project timeline during our meeting tomorrow. I've attached the latest requirements document.",
            time: "10:30 AM",
            unread: 3,
            isGroup: true,
            participants: 5,
            messages: [
                {
                    id: 1,
                    sender: "John Doe",
                    avatar: "https://randomuser.me/api/portraits/men/1.jpg",
                    text: "I've updated the project timeline with the latest changes. Please review when you get a chance.",
                    time: "10:25 AM",
                    isImportant: true,
                    files: [
                        { name: "project_timeline_v3.pdf", type: "pdf", size: "2.4 MB" }
                    ]
                },
                {
                    id: 2,
                    sender: "Sarah Johnson",
                    avatar: "https://randomuser.me/api/portraits/women/2.jpg",
                    text: "Thanks, John! I'll take a look and provide feedback by EOD.",
                    time: "10:28 AM",
                    isMention: true
                },
                {
                    id: 3,
                    sender: "You",
                    text: "Let's discuss the project timeline during our meeting tomorrow. I've attached the latest requirements document.",
                    time: "10:30 AM",
                    isSent: true,
                    files: [
                        { name: "requirements_v2.docx", type: "doc", size: "1.8 MB" }
                    ]
                }
            ]
        },
        // Add more sample chats as needed
    ];
    
    // Initialize the app
    function init() {
        renderChats();
        renderMessages(chats[0].id);
        addEventListeners();
    }
    
    // Render chat list
    function renderChats() {
        const chatsList = document.querySelector('.chats-list');
        chatsList.innerHTML = '';
        
        chats.forEach(chat => {
            const chatElement = document.createElement('div');
            chatElement.className = `chat-item ${chat.unread > 0 ? 'unread' : ''}`;
            chatElement.dataset.id = chat.id;
            
            chatElement.innerHTML = `
                <div class="chat-avatar">
                    <img src="${chat.avatar}" alt="${chat.name}">
                    ${!chat.isGroup ? '<span class="online-status"></span>' : ''}
                </div>
                <div class="chat-details">
                    <div class="chat-header">
                        <div class="chat-name">${chat.name}</div>
                        <div class="chat-time">${chat.time}</div>
                    </div>
                    <div class="chat-preview">
                        ${chat.lastMessage.substring(0, 50)}${chat.lastMessage.length > 50 ? '...' : ''}
                    </div>
                </div>
                ${chat.unread > 0 ? `<div class="unread-count">${chat.unread}</div>` : ''}
            `;
            
            chatElement.addEventListener('click', () => {
                setActiveChat(chat.id);
                renderMessages(chat.id);
            });
            
            chatsList.appendChild(chatElement);
        });
    }
    
    // Render messages for a chat
    function renderMessages(chatId) {
        const chat = chats.find(c => c.id === chatId);
        if (!chat) return;
        
        const messagesContainer = document.querySelector('.messages-container');
        messagesContainer.innerHTML = '';
        
        // Update chat header
        document.querySelector('.chat-title').textContent = chat.name;
        document.querySelector('.chat-meta').textContent = chat.isGroup ? 
            `${chat.participants} participants` : 'online';
        
        // Add messages
        chat.messages.forEach(message => {
            const messageElement = document.createElement('div');
            const isSent = message.isSent || false;
            const messageClass = isSent ? 'sent' : 'received';
            const importantClass = message.isImportant ? ' important' : '';
            const mentionClass = message.isMention ? ' mention' : '';
            
            messageElement.className = `message ${messageClass}${importantClass}${mentionClass}`;
            messageElement.dataset.id = message.id;
            
            let messageContent = `
                <div class="message-actions">
                    <button class="message-action" title="Reply"><i class="fas fa-reply"></i></button>
                    <button class="message-action" title="Save"><i class="far fa-star"></i></button>
                    <button class="message-action" title="More"><i class="fas fa-ellipsis-h"></i></button>
                </div>
            `;
            
            if (!isSent) {
                messageContent += `
                    <div class="message-header">
                        <span class="sender-name">${message.sender}</span>
                        <span class="message-time">${message.time}</span>
                    </div>
                `;
            } else {
                messageContent += `<span class="message-time">${message.time}</span>`;
            }
            
            messageContent += `<div class="message-text">${message.text}</div>`;
            
            // Add files if present
            if (message.files && message.files.length > 0) {
                message.files.forEach(file => {
                    const fileIcon = getFileIcon(file.type);
                    messageContent += `
                        <div class="file-attachment">
                            <i class="fas fa-${fileIcon}"></i>
                            <div>
                                <div class="file-name">${file.name}</div>
                                <div class="file-size">${file.size}</div>
                            </div>
                            <a href="#" class="download-btn" download><i class="fas fa-download"></i></a>
                        </div>
                    `;
                });
            }
            
            messageElement.innerHTML = messageContent;
            messagesContainer.appendChild(messageElement);
        });
        
        // Scroll to bottom
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
        
        // Update active chat in sidebar
        document.querySelectorAll('.chat-item').forEach(item => {
            if (parseInt(item.dataset.id) === chatId) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
    }
    
    // Helper function to get file icon based on type
    function getFileIcon(fileType) {
        const typeMap = {
            'pdf': 'file-pdf',
            'doc': 'file-word',
            'docx': 'file-word',
            'xls': 'file-excel',
            'xlsx': 'file-excel',
            'ppt': 'file-powerpoint',
            'pptx': 'file-powerpoint',
            'jpg': 'file-image',
            'jpeg': 'file-image',
            'png': 'file-image',
            'gif': 'file-image',
            'zip': 'file-archive',
            'rar': 'file-archive',
            'mp3': 'file-audio',
            'wav': 'file-audio',
            'mp4': 'file-video',
            'avi': 'file-video',
            'mov': 'file-video'
        };
        
        return typeMap[fileType] || 'file';
    }
    
    // Set active chat
    function setActiveChat(chatId) {
        // Update active state in UI
        document.querySelectorAll('.chat-item').forEach(item => {
            if (parseInt(item.dataset.id) === chatId) {
                item.classList.add('active');
                // Clear unread count
                const unreadBadge = item.querySelector('.unread-count');
                if (unreadBadge) {
                    unreadBadge.remove();
                }
            } else {
                item.classList.remove('active');
            }
        });
    }
    
    // Add event listeners
    function addEventListeners() {
        // Toggle filter panel
        filterButton.addEventListener('click', (e) => {
            e.stopPropagation();
            filterPanel.classList.toggle('active');
        });
        
        // Close filter panel when clicking outside
        document.addEventListener('click', (e) => {
            if (!filterPanel.contains(e.target) && e.target !== filterButton) {
                filterPanel.classList.remove('active');
            }
        });
        
        // Toggle context panel
        chatMenuButton.addEventListener('click', () => {
            contextPanel.classList.add('active');
        });
        
        // Close context panel
        closePanelButton.addEventListener('click', () => {
            contextPanel.classList.remove('active');
        });
        
        // Handle message input
        messageInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                const message = messageInput.value.trim();
                if (message) {
                    // In a real app, you would send the message to the server here
                    console.log('Sending message:', message);
                    messageInput.value = '';
                }
            }
        });
        
        // Handle suggested replies
        suggestedReplies.forEach(reply => {
            reply.addEventListener('click', () => {
                messageInput.value = reply.textContent;
                messageInput.focus();
            });
        });
        
        // Handle message actions
        document.addEventListener('click', (e) => {
            // Handle message action buttons
            if (e.target.closest('.message-action')) {
                const actionBtn = e.target.closest('.message-action');
                const message = actionBtn.closest('.message');
                const messageId = message.dataset.id;
                const action = actionBtn.title.toLowerCase();
                
                console.log(`${action} message ${messageId}`);
                
                // Show context panel for reply or more actions
                if (action === 'reply' || action === 'more') {
                    contextPanel.classList.add('active');
                }
            }
            
            // Handle file download
            if (e.target.closest('.download-btn')) {
                e.preventDefault();
                // In a real app, this would trigger a file download
                console.log('Downloading file...');
            }
        });
    }
    
    // Initialize the app
    init();
});