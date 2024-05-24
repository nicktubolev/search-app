export function linearSearch(array, value, setArray) {
  const updatedArray = [...array];
  let comparisons = 0;
  for (let i = 0; i < array.length; i++) {
    const arrElement = updatedArray[i];
    arrElement.status = "COMPARED";
    comparisons++
    if (+arrElement.number === +value) {
      arrElement.status = "FOUNDED";
      setArray(updatedArray);
      return {index: i, comparisons} ;
    }

    if (+arrElement.number > +value) {
      setArray(updatedArray);
      return {index: -1, comparisons} ;
    }
  }
}
