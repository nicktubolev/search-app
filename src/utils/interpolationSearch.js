// If x is present in arr[0..n-1], then returns
// index of it, else returns -1.

function interpolationSearchRec(arr, lo = 0, hi = arr.length - 1, x, setArray) {
  let pos;
  let comparisons = 0;
  const updatedArr = [...arr];

  // Since array is sorted, an element present
  // in array must be in range defined by corner
  updatedArr[lo].status = "COMPARED";
  updatedArr[hi].status = "COMPARED";
  comparisons += 2;
  if (lo <= hi && x >= arr[lo].number && x <= arr[hi].number) {
    // Probing the position with keeping
    // uniform distribution in mind.
    pos =
      lo +
      Math.floor(
        ((hi - lo) / (arr[hi].number - arr[lo].number)) * (x - arr[lo].number)
      );

    // Condition of target found
    updatedArr[pos].status = "COMPARED";
    comparisons++;
    if (arr[pos].number === x) {
      updatedArr[pos].status = "FOUNDED";
      // setArray(updatedArr); strange ???
      console.log(pos)
      return { index: pos, comparisons };
    }

    // If x is larger, x is in right sub array
    if (arr[pos].number < x) {
      return interpolationSearchRec(arr, pos + 1, hi, x);
    }

    // If x is smaller, x is in left sub array
    if (arr[pos].number > x) {
      return interpolationSearchRec(arr, lo, pos - 1, x);
    }
  }
  // setArray(updatedArr);
  return { index: -1, comparisons };
}

export function interpolationSearch(array, x, setArray) {
  const { index, comparisons } = interpolationSearchRec(
    array,
    0,
    array.length - 1,
    +x,
    setArray
  );

  if (index === -1) {
    console.log("Element not found");
    console.log(index);

    return { index: -1, comparisons };
  } else {
    console.log(index);
    return { index, comparisons };
  }
}
