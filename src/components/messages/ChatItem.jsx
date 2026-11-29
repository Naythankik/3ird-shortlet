import {formattedDate} from "../../utils/dateUtils.js";
import Avatar from "./Avatar.jsx";

const ChatItem = ({chat, person, onOpen, active}) => (
    <button
        type="button"
        onClick={() => onOpen(chat.id)}
        aria-current={active}
        className={`flex w-full items-center gap-3 border-b border-sand-200 p-4 text-left hover:bg-sand-100 ${active ? 'bg-brand-50' : ''}`}
    >
        <Avatar person={person} />
        <span className="min-w-0 flex-1">
            <span className="flex justify-between gap-2">
                <span className="truncate text-sm font-bold">{person.firstName} {person.lastName}</span>
                {chat.lastMessage?.updatedAt && <span className="shrink-0 text-[10px] text-gray-500">{formattedDate(chat.lastMessage.updatedAt)}</span>}
            </span>
            <span className="block truncate text-xs text-gray-500">{chat.lastMessage?.text}</span>
        </span>
    </button>
);

export default ChatItem;
