import {motion as Motion, useReducedMotion} from "framer-motion";

/** Fades content up the first time it scrolls into view. */
const Reveal = ({children, className, delay = 0}) => {
    const reduceMotion = useReducedMotion();

    if (reduceMotion) return <div className={className}>{children}</div>;

    return (
        <Motion.div
            className={className}
            initial={{opacity: 0, y: 24}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true, amount: 0.15}}
            transition={{duration: 0.5, delay}}
        >
            {children}
        </Motion.div>
    );
};

export default Reveal;
