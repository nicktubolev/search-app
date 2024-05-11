export function getRandomArray(length) {
    return Array.from({length: length}, () => Math.floor(Math.random() * length));
}