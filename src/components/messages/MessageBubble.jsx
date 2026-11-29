import {format, isSameDay, isToday, isYesterday} from "date-fns";
import {formattedDate} from "../../utils/dateUtils.js";

const dayLabel = (date) => {
    if (isToday(date)) return 'Today';
    if (isYesterday(date)) return 'Yesterday';
    return format(date, 'd MMMM yyyy');
};

const MessageBubble = ({message, previous, own}) => {
    const sent = new Date(message.createdAt);
    const newDay = !previous || !isSameDay(sent, new Date(previous.createdAt));

    return (
        <>
            {newDay && <p className="mx-auto rounded-full bg-sand-100 px-3 py-1 text-xs text-gray-500">{dayLabel(sent)}</p>}
            <div className={`flex ${own ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] rounded-2xl px-4 py-2 ${own ? 'rounded-br-sm bg-brand-500 text-white' : 'rounded-bl-sm bg-sand-100'}`}>
                    <p className="whitespace-pre-wrap break-words text-sm">{message.text}</p>
                    <p className={`mt-1 text-right text-[10px] ${own ? 'text-white/70' : 'text-gray-500'}`}>{formattedDate(message.createdAt)}</p>
                </div>
            </div>
        </>
    );
};

export default MessageBubble;
