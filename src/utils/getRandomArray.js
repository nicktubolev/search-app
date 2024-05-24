export function getRandomArray(length) {
    let uniqueValues = new Set();
    while (uniqueValues.size < length) {
        uniqueValues.add(Math.floor(Math.random() * (length + (length)) ));
    }
    return Array.from(uniqueValues).sort((a,b) => a - b);
}