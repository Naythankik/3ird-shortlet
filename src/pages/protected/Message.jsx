import {useCallback, useEffect, useState} from "react";
import {toast, ToastContainer} from "react-toastify";
import {useSocket} from "../../context/SocketProvider.jsx";
import {joinChat, sendMessage} from "../../api/socket.js";
import messageService from "../../services/messageService.js";
import authService from "../../services/authService.js";
import ChatSidebar from "../../components/messages/ChatSidebar.jsx";
import ConversationView from "../../components/messages/ConversationView.jsx";

const Message = () => {
    const socket = useSocket();
    const userId = authService.getUserId();
    const [draft, setDraft] = useState('');
    const [messages, setMessages] = useState([]);
    const [chats, setChats] = useState([]);
    const [activeId, setActiveId] = useState(null);

    const fetchChats = useCallback(async () => {
        const {chats: list, message, error} = await messageService.getChats();
        if (Array.isArray(list)) setChats(list);
        else toast.error(message || error || 'Could not load your messages');
    }, []);

    useEffect(() => {
        document.title = '3ird Shortlet | Messages';
        fetchChats();
    }, [fetchChats]);

    useEffect(() => {
        if (!activeId) return;
        let stale = false;
        setMessages([]);

        (async () => {
            const {messages: list} = await messageService.getMessages(activeId);
            if (!stale) setMessages(Array.isArray(list) ? list : []);
        })();

        joinChat(activeId);
        const handleNewMessage = (incoming) => {
            if (incoming.chat?.id !== activeId) return;
            setMessages((previous) => [...previous, incoming]);
            // The draft is cleared only when our own message comes back from the server.
            if (incoming.sender?.id === userId) setDraft('');
            fetchChats();
        };
        socket.on('message:new', handleNewMessage);

        return () => {
            stale = true;
            socket.off('message:new', handleNewMessage);
        };
    }, [activeId, socket, userId, fetchChats]);

    const open = (chatId) => {
        setActiveId(chatId);
        setDraft('');
    };

    const send = () => {
        if (draft.trim()) sendMessage(activeId, draft.trim());
    };

    const otherPerson = (chat) => chat?.participants?.find((person) => person.id !== userId);

    return (
        <>
            <ToastContainer />
            <h1 className="mb-4 text-3xl font-semibold text-brand-800">Messages</h1>
            <div className="grid h-[calc(100dvh-12rem)] min-h-[24rem] overflow-hidden rounded-2xl border border-sand-200 bg-white md:grid-cols-[18rem_minmax(0,1fr)]">
                <ChatSidebar chats={chats} otherPerson={otherPerson} activeId={activeId} onOpen={open} />
                <ConversationView
                    person={otherPerson(chats.find((chat) => chat.id === activeId))}
                    activeId={activeId}
                    messages={messages}
                    draft={draft}
                    setDraft={setDraft}
                    onSend={send}
                    onBack={() => setActiveId(null)}
                    userId={userId}
                />
            </div>
        </>
    );
};

export default Message;
