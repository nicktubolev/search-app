export function linearSearch(array, value) {
  let result = [];

  for (let i = 0; i < array.length; i++) {
    const element = array[i];
    if (+element === +value) {
      result.push(element);
    }
  }
  return result;
}
