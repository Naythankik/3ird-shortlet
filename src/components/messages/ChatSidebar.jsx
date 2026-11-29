import {useState} from "react";
import {FiSearch} from "react-icons/fi";
import ChatItem from "./ChatItem.jsx";

const ChatSidebar = ({chats, otherPerson, activeId, onOpen}) => {
    const [query, setQuery] = useState('');
    const rows = chats
        .map((chat) => ({chat, person: otherPerson(chat)}))
        .filter(({person}) => person && `${person.firstName} ${person.lastName}`.toLowerCase().includes(query.trim().toLowerCase()));

    return (
        <div className={`${activeId ? 'hidden md:flex' : 'flex'} min-h-0 flex-col border-sand-200 md:border-r`}>
            <label className="flex items-center gap-2 border-b border-sand-200 px-4 text-gray-400">
                <FiSearch />
                <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by name" aria-label="Search conversations by name" className="w-full bg-transparent py-3 text-sm text-ink focus:outline-none" />
            </label>
            <ul className="flex-1 overflow-y-auto">
                {rows.map(({chat, person}) => (
                    <li key={chat.id}>
                        <ChatItem chat={chat} person={person} active={chat.id === activeId} onOpen={onOpen} />
                    </li>
                ))}
            </ul>
            {rows.length === 0 && <p className="p-4 text-center text-sm text-gray-500">{chats.length ? 'No matching conversations.' : 'No conversations yet.'}</p>}
        </div>
    );
};

export default ChatSidebar;
