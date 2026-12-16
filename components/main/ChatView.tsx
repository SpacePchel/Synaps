import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Send, Search } from 'lucide-react';
import { MOCK_CHATS, MOCK_USERS } from '../../constants';
import { Message } from '../../types';

interface ChatViewProps {
  initialChatId?: string | null;
  onBack: () => void;
  threads: Record<string, Message[]>;
  onSend: (id: string, message: Message) => void;
}

export function ChatView({ initialChatId, onBack, threads, onSend }: ChatViewProps) {
  const [userId, setUserId] = useState(initialChatId);
  const [input, setInput] = useState('');
  const [query, setQuery] = useState('');
  const end = useRef<HTMLDivElement>(null);
  const user = MOCK_USERS.find(person => person.id === userId);
  const messages = user ? threads[user.id] ?? [] : [];
  const preview = MOCK_CHATS.find(chat => chat.userId === userId);

  useEffect(() => {
    end.current?.scrollIntoView({ block: 'nearest' });
  }, [userId, messages.length]);

  if (user) {
    return (
      <div className="flex flex-col bg-white z-50 fixed inset-0">
        <header className="bg-slate-900 text-white p-4 pt-8 rounded-b-3xl shadow-lg flex gap-3 items-center shrink-0">
          <button aria-label="Назад" onClick={() => {
            setInput('');
            setUserId(null);
            if (initialChatId) onBack();
          }} className="p-2 rounded-full hover:bg-slate-800">
            <ArrowLeft />
          </button>
          <img src={user.avatar} alt="" className="w-11 h-11 rounded-full" />
          <div>
            <h1 className="font-bold">{user.name}</h1>
            <span className="text-sm text-slate-300">{user.discipline}</span>
          </div>
        </header>
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          <p className="text-center text-xs text-slate-500">Демо · Сообщения видны только вам</p>
          {preview && <p className="w-fit max-w-[85%] bg-slate-100 p-4 rounded-2xl rounded-tl-none">{preview.lastMessage}</p>}
          {!preview && !messages.length && (
            <p className="text-center text-slate-500 text-sm pt-12">Представьтесь и расскажите о своём исследовании</p>
          )}
          {messages.map(message => (
            <div key={message.id} className="ml-auto w-fit max-w-[87%] rounded-2xl p-4 bg-slate-100 rounded-tr-none">
              <p>{message.text}</p>
              <p className="text-right text-xs text-slate-500 mt-1">{message.timestamp}</p>
            </div>
          ))}
          <div ref={end} />
        </div>
        <form className="p-4 border-t border-slate-100 shrink-0" onSubmit={event => {
          event.preventDefault();
          const text = input.trim();
          if (!text) return;
          onSend(user.id, {
            id: crypto.randomUUID(), senderId: 'me', text, isMe: true,
            timestamp: new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' }),
          });
          setInput('');
        }}>
          <div className="bg-slate-100 rounded-2xl flex items-center p-2 pl-4 gap-2">
            <input value={input} onChange={event => setInput(event.target.value)} aria-label="Сообщение"
              placeholder="Введите сообщение..." className="flex-1 min-w-0 bg-transparent outline-none text-slate-800" />
            <button type="submit" disabled={!input.trim()} aria-label="Отправить"
              className="p-3 bg-slate-900 text-white rounded-full disabled:opacity-50">
              <Send size={18} />
            </button>
          </div>
        </form>
      </div>
    );
  }

  const ids = [...new Set([...Object.keys(threads), ...MOCK_CHATS.map(chat => chat.userId)])];
  const contacts = MOCK_USERS.filter(person => ids.includes(person.id) &&
    person.name.toLowerCase().includes(query.trim().toLowerCase()));
  return (
    <div className="pb-24">
      <header className="bg-slate-900 p-6 pt-12 rounded-b-[2rem] text-white">
        <h1 className="text-3xl font-normal mb-4">Сообщения</h1>
        <div className="bg-white rounded-xl p-3 flex items-center gap-2">
          <Search className="text-slate-400" size={20} />
          <input value={query} onChange={event => setQuery(event.target.value)}
            placeholder="Поиск..." className="w-full outline-none text-slate-900" />
        </div>
      </header>
      <div className="p-4 space-y-2">
        {!contacts.length && <p>Диалоги не найдены</p>}
        {contacts.map(person => {
          const chat = MOCK_CHATS.find(item => item.userId === person.id);
          const history = threads[person.id] ?? [];
          const latest = history[history.length - 1];
          return (
            <button key={person.id} onClick={() => setUserId(person.id)}
              className="w-full text-left bg-white p-4 rounded-2xl flex gap-4 items-center shadow-sm hover:bg-slate-50">
              <img src={person.avatar} alt="" className="w-14 h-14 rounded-full" />
              <div className="flex-1 min-w-0">
                <div className="flex justify-between gap-2 items-baseline mb-1">
                  <h3 className="font-bold text-slate-900 truncate">{person.name}</h3>
                  <span className="text-xs text-slate-500">{latest?.timestamp ?? chat?.lastMessageTime}</span>
                </div>
                <p className="text-sm text-slate-500 truncate">{latest?.text ?? chat?.lastMessage}</p>
                <span className="text-xs text-slate-500">{person.discipline}</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
