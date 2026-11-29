import {useEffect, useRef} from "react";
import {FiArrowLeft, FiMessageSquare, FiSend} from "react-icons/fi";
import MessageBubble from "./MessageBubble.jsx";
import Avatar from "./Avatar.jsx";

const ConversationView = ({person, activeId, messages, draft, setDraft, onSend, onBack, userId}) => {
    const list = useRef(null);

    // Keep the newest message in view.
    useEffect(() => {
        if (list.current) list.current.scrollTop = list.current.scrollHeight;
    }, [messages]);

    if (!activeId) {
        return (
            <div className="hidden flex-col items-center justify-center gap-3 px-6 text-center md:flex">
                <FiMessageSquare className="text-5xl text-brand-300" />
                <h2 className="text-xl font-semibold text-brand-800">No conversation selected</h2>
                <p className="text-sm text-gray-500">Pick a conversation to read it here.</p>
            </div>
        );
    }

    const submit = (e) => {
        e.preventDefault();
        onSend();
    };

    return (
        <div className="flex min-h-0 flex-col">
            <header className="flex items-center gap-3 border-b border-sand-200 p-3">
                <button type="button" onClick={onBack} aria-label="Back to conversations" className="p-2 md:hidden"><FiArrowLeft /></button>
                <Avatar person={person} />
                <p className="font-bold">{person?.firstName} {person?.lastName}</p>
            </header>

            <div ref={list} className="flex flex-1 flex-col gap-3 overflow-y-auto p-4">
                {messages.map((message, index) => (
                    <MessageBubble key={message.id || index} message={message} previous={messages[index - 1]} own={message.sender?.id === userId} />
                ))}
            </div>

            <form onSubmit={submit} className="flex items-end gap-2 border-t border-sand-200 p-3">
                <textarea
                    rows="2"
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    onKeyDown={(e) => {
                        // Enter sends; Shift + Enter starts a new line.
                        if (e.key === 'Enter' && !e.shiftKey) submit(e);
                    }}
                    placeholder="Write a message"
                    aria-label="Message"
                    className="w-full resize-none rounded-xl border border-sand-200 bg-sand-50 p-3 text-sm focus:border-brand-500 focus:outline-none"
                />
                <button type="submit" disabled={!draft.trim()} aria-label="Send message" className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-500 text-white disabled:opacity-40">
                    <FiSend />
                </button>
            </form>
        </div>
    );
};

export default ConversationView;
