import React, { useState } from 'react';
import { ArrowLeft, Send, Paperclip, MoreHorizontal, Check, CheckCheck, Search } from 'lucide-react';
import { MOCK_CHATS, MOCK_USERS } from '../../constants';
import { Message } from '../../types';

interface ChatViewProps {
  initialChatId?: string | null;
  onBack: () => void;
}

export const ChatView: React.FC<ChatViewProps> = ({ initialChatId, onBack }) => {
  const [activeChatId, setActiveChatId] = useState<string | null>(initialChatId || null);
  const [input, setInput] = useState('');
  
  // Mock conversation history
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', senderId: 'me', text: 'Здравствуйте! Да, это моя первая статья. Я исследую роль белков.', timestamp: '10:10', isMe: true },
    { id: '2', senderId: 'other', text: 'Звучит интересно. Могу ли я попросить вас коротко изложить тезисы?', timestamp: '10:15', isMe: false },
    { id: '3', senderId: 'me', text: 'Да, конечно, вот ссылка.', timestamp: '10:16', isMe: true },
    { id: '4', senderId: 'other', text: 'Хорошо, ознакомлюсь и напишу.', timestamp: '10:32', isMe: false },
  ]);

  // If a chat is selected, show the message thread
  if (activeChatId) {
    // Determine the user associated with this chat
    const chatSession = MOCK_CHATS.find(c => c.id === activeChatId);
    
    // If we passed a user ID instead of a chat ID (e.g. from Profile), find the chat or user directly
    const chatUser = chatSession 
        ? MOCK_USERS.find(u => u.id === chatSession.userId) 
        : MOCK_USERS.find(u => u.id === activeChatId); 

    return (
      <div className="flex flex-col h-full bg-white pb-20 z-50 fixed inset-0"> {/* fixed inset-0 covers the screen */}
        {/* Chat Header */}
        <div className="bg-slate-900 text-white p-4 pt-8 rounded-b-3xl shadow-lg flex items-center justify-between shrink-0">
           <button onClick={() => { setActiveChatId(null); if(initialChatId) onBack(); }} className="p-2 rounded-full hover:bg-slate-800">
             <ArrowLeft />
           </button>
           <div className="flex items-center gap-3">
              <img src={chatUser?.avatar || 'https://picsum.photos/50'} className="w-10 h-10 rounded-full object-cover" />
              <div>
                <h3 className="font-bold">{chatUser?.name || 'Собеседник'}</h3>
                <span className="text-xs text-slate-300">{chatUser?.discipline || 'Ученый'}</span>
              </div>
           </div>
           <button className="p-2">
             <MoreHorizontal />
           </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-white">
           {messages.map(msg => (
             <div key={msg.id} className={`flex ${msg.isMe ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] rounded-2xl p-4 ${msg.isMe ? 'bg-slate-100 text-slate-900 rounded-tr-none' : 'bg-slate-100 text-slate-900 rounded-tl-none'}`}>
                   <p className="text-sm">{msg.text}</p>
                   {msg.text.includes('ссылка') && <span className="underline font-bold cursor-pointer">ссылка</span>}
                   <div className="flex justify-end items-center gap-1 mt-1">
                      <span className="text-[10px] text-slate-400">{msg.timestamp}</span>
                      {msg.isMe && <CheckCheck size={12} className="text-slate-400" />}
                   </div>
                </div>
             </div>
           ))}
        </div>

        {/* Input Area */}
        <div className="p-4 bg-white border-t border-slate-100 shrink-0">
           <div className="bg-slate-100 rounded-2xl flex items-center p-2 gap-2">
              <button className="p-2 text-slate-400 hover:text-slate-600">
                <Paperclip size={20} />
              </button>
              <input 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Введите сообщение..."
                className="flex-1 bg-transparent outline-none text-slate-800 placeholder-slate-400"
              />
              <button 
                onClick={() => {
                   if(!input.trim()) return;
                   setMessages([...messages, { id: Date.now().toString(), senderId: 'me', text: input, timestamp: '10:40', isMe: true }]);
                   setInput('');
                }}
                className="p-2 bg-slate-900 text-white rounded-full hover:bg-slate-700"
              >
                <Send size={18} />
              </button>
           </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col pb-24">
      {/* Header */}
       <div className="bg-slate-900 p-6 pt-12 rounded-b-[2rem] text-white">
         <h1 className="text-3xl font-normal mb-4">Сообщения</h1>
         <div className="bg-white rounded-xl p-3 flex items-center gap-2">
            <Search className="text-slate-400" size={20} />
            <input placeholder="Поиск..." className="w-full outline-none text-slate-900 placeholder-slate-400" />
         </div>
       </div>

       {/* Chat List */}
       <div className="p-4 space-y-2 flex-1 overflow-y-auto">
          {MOCK_CHATS.map(chat => {
             const user = MOCK_USERS.find(u => u.id === chat.userId);
             if (!user) return null;
             return (
               <div key={chat.id} onClick={() => setActiveChatId(chat.id)} className="bg-white p-4 rounded-2xl flex gap-4 items-center shadow-sm cursor-pointer hover:bg-slate-50 transition-colors">
                  <div className="relative">
                     <img src={user.avatar} className="w-14 h-14 rounded-full object-cover" />
                     {user.isOnline && <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>}
                  </div>
                  <div className="flex-1 min-w-0">
                     <div className="flex justify-between items-baseline mb-1">
                        <h3 className="font-bold text-slate-900 truncate">{user.name}</h3>
                        <span className="text-xs text-slate-400">{chat.lastMessageTime}</span>
                     </div>
                     <p className="text-sm text-slate-500 truncate">{chat.lastMessage}</p>
                     <span className="text-xs text-slate-400">{user.discipline}</span>
                  </div>
                  {chat.unreadCount > 0 && (
                      <div className="w-5 h-5 bg-orange-500 rounded-full flex items-center justify-center text-[10px] text-white font-bold">
                          {chat.unreadCount}
                      </div>
                  )}
               </div>
             );
          })}
       </div>
    </div>
  );
};
