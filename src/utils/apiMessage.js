/** The API sends `message` as a string or, for validation errors, a list. */
export const apiMessage = (message, fallback) => [message].flat().filter(Boolean).join('. ') || fallback;
