// If x is present in arr[0..n-1], then returns
// index of it, else returns -1.

function interpolationSearchRec(arr, lo = 0, hi = arr.length - 1, x) {
  let pos;

  // Since array is sorted, an element present
  // in array must be in range defined by corner

  if (lo <= hi && x >= arr[lo] && x <= arr[hi]) {
    // Probing the position with keeping
    // uniform distribution in mind.
    pos = lo + Math.floor(((hi - lo) / (arr[hi] - arr[lo])) * (x - arr[lo]));

    // Condition of target found
    if (arr[pos] === x) {
      return pos;
    }

    // If x is larger, x is in right sub array
    if (arr[pos] < x) {
      return interpolationSearchRec(arr, pos + 1, hi, x);
    }

    // If x is smaller, x is in left sub array
    if (arr[pos] > x) {
      return interpolationSearchRec(arr, lo, pos - 1, x);
    }
  }
  return -1;
}

export function interpolationSearch(array, x) {
  const result = [];
  const foundedIndex = interpolationSearchRec(array, 0, array.length - 1, x);
  if (foundedIndex === -1) {
    console.log("Element not found");
  } else {
    const foundedValue = array[foundedIndex];
    result.push(foundedValue);
  }
  return result;

}

