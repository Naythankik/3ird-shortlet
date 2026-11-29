import {useState} from "react";
import {FiMinus, FiPlus} from "react-icons/fi";

const FAQArticle = ({articles}) => {
    const [openIndex, setOpenIndex] = useState(0);

    return articles.map((article, index) => {
        const isOpen = openIndex === index;

        return (
            <div key={article.question} className="border-b border-sand-200">
                <h3>
                    <button
                        type="button"
                        id={`faq-question-${index}`}
                        aria-expanded={isOpen}
                        aria-controls={`faq-answer-${index}`}
                        onClick={() => setOpenIndex(isOpen ? null : index)}
                        className="flex w-full items-center justify-between gap-4 py-5 text-left font-semibold text-ink hover:text-brand-500"
                    >
                        {article.question}
                        <span className="shrink-0 text-xl text-accent-600">{isOpen ? <FiMinus /> : <FiPlus />}</span>
                    </button>
                </h3>
                {/* Animating the grid row lets the panel open to its natural height. */}
                <div
                    id={`faq-answer-${index}`}
                    role="region"
                    aria-labelledby={`faq-question-${index}`}
                    className={`grid transition-all duration-300 ${isOpen ? 'visible grid-rows-[1fr]' : 'invisible grid-rows-[0fr]'}`}
                >
                    <div className="overflow-hidden">
                        <p className="pb-5 text-sm leading-relaxed text-gray-600">{article.answer}</p>
                    </div>
                </div>
            </div>
        )
    })
}

export default FAQArticle;
