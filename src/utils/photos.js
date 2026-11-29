export const MIN_PHOTOS = 3;
export const MAX_PHOTOS = 10;
const MAX_FILE = 1024 * 1024;
// The API is hosted where a request may not exceed 4.5 MB.
const MAX_UPLOAD = 4 * 1024 * 1024;

export const photoProblem = (kept, files) => {
    const total = kept.length + files.length;
    if (total < MIN_PHOTOS || total > MAX_PHOTOS) return `Add between ${MIN_PHOTOS} and ${MAX_PHOTOS} photos (you have ${total}).`;
    if (files.some((file) => file.size > MAX_FILE)) return 'Each photo must be 1 MB or smaller.';
    if (files.reduce((sum, file) => sum + file.size, 0) > MAX_UPLOAD) return 'New photos can total 4 MB at most. Save some now and add the rest by editing.';
    return '';
};
