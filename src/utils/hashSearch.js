export function hashSearch(array, value, setArray) {
  const updatedArray = [...array];
  let comparisons = 0;
  const map = new Map();
  for (let i = 0; i < array.length; i++) {
    const element = array[i];
    map.set(element.number, i);
  }

  const index = map.get(+value);
  comparisons++;
  updatedArray[index].status = "FOUNDED";
  setArray(updatedArray);
  return { index, comparisons };
}
