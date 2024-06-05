class SearchMethods {
  linearSearch(array, value, setArray) {
    const updatedArray = [...array];
    let comparisons = 0;
    for (let i = 0; i < array.length; i++) {
      const arrElement = updatedArray[i];
      arrElement.status = "COMPARED";
      comparisons++;
      if (+arrElement.number === +value) {
        arrElement.status = "FOUNDED";
        setArray(updatedArray);
        return { index: i, comparisons };
      }

      if (+arrElement.number > +value) {
        setArray(updatedArray);
        return { index: -1, comparisons };
      }
    }
  }

  interpolationSearch(array, x, setArray) {
    let comparisons = 0;
    const interpolationSearchRec = (
      arr,
      lo = 0,
      hi = arr.length - 1,
      x,
      setArray
    ) => {
      let pos;
      const updatedArr = [...arr];

      // updatedArr[lo].status = "COMPARED";
      // updatedArr[hi].status = "COMPARED";
      // Перевірка, що шуканий елемент знаходиться в діпазоні,
      // який визначений крайовими значеннями
      if (lo <= hi && x >= arr[lo].number && x <= arr[hi].number) {
        pos =
          lo +
          Math.floor(
            ((hi - lo) / (arr[hi].number - arr[lo].number)) *
              (x - arr[lo].number)
          );

        // Первірка, що pos в межах масиву
        if (pos >= 0 && pos < arr.length) {
          updatedArr[pos].status = "COMPARED";
          if (arr[pos].number === x) {
            updatedArr[pos].status = "FOUNDED";
            setArray(updatedArr);
            return { index: pos };
          }
          // Якщо шуканий елемент більше, продовжуємо пошуку у правому підмасиві
          if (arr[pos].number < x) {
            return interpolationSearchRec(arr, pos + 1, hi, x, setArray);
          }

          // Якщо шуканий елемент менше, продовжуємо пошуку у лівому підмасиві
          if (arr[pos].number > x) {
            return interpolationSearchRec(arr, lo, pos - 1, x, setArray);
          }
        }
      }
      // Інакше елемент не присутній в масиві
      return { index: -1 };
    };
    const { index } = interpolationSearchRec(
      array,
      0,
      array.length - 1,
      +x,
      setArray
    );

    for (let element of array) {
      if (element.status === "COMPARED" || element.status === "FOUNDED") {
        comparisons++;
      }
    }

    if (index === -1) {
      console.log("Element not found");
      console.log(index);

      return { index: -1, comparisons };
    } else {
      console.log(index);
      return { index, comparisons };
    }
  }

  fibonacciSearch(array, x, setArray) {
    const fibMonaccianSearch = (arr, x, n, setArray) => {
      const updatedArr = [...arr];
      let comparisons = 0;

      // ініціалізуємо числа Фібоначі
      let fibMMm2 = 0;
      let fibMMm1 = 1;
      let fibM = fibMMm2 + fibMMm1;

      // знаходимо найменше число Фібоначі,
      // яке більше або дорівнює довжині масиву
      while (fibM < n) {
        fibMMm2 = fibMMm1;
        fibMMm1 = fibM;
        fibM = fibMMm2 + fibMMm1;
      }

      let offset = -1;

      while (fibM > 1) {
        // отримаємо відносно середнє значення по числам Фібоначі,
        // для умовного розділення масиву на два підмасиви
        let i = Math.min(offset + fibMMm2, n - 1);

        updatedArr[i].status = "COMPARED";
        comparisons++;
        // якщо x більше arr[i], тоді зменшуємо число Фібоначі на один крок назад
        // і додаємо і до нього, таким чином далі будемо шукати на індексі F((m-2)-1)+ arr[i], 
        // що буде ближче до кінця масиву
        if (arr[i].number < x) {
          fibM = fibMMm1;
          fibMMm1 = fibMMm2;
          fibMMm2 = fibM - fibMMm1;
          offset = i;
          // якщо x менше arr[i], тоді зменшуємо число Фібоначі на два кроки назад,
          // і таким чином далі будемо шукати на індексі F((m-2)-2), тобто перед i
          // ближче до початку масиву
        } else if (arr[i].number > x) {
          fibM = fibMMm2;
          fibMMm1 = fibMMm1 - fibMMm2;
          fibMMm2 = fibM - fibMMm1;
        } else {
          // інакше x = i, ми знайшли шукане значення
          updatedArr[i].status = "FOUNDED";
          setArray(updatedArr);
          return { index: i, comparisons };
        }
      }

      updatedArr[n - 1].status = "COMPARED";
      comparisons++;
      // порвівняння останнього елементу з x
      if (fibMMm1 && arr[n - 1].number === x) {
        setArray(updatedArr);
        return { index: n - 1, comparisons };
      }

      setArray(updatedArr);
      return { index: -1, comparisons };
    };

    const { index, comparisons } = fibMonaccianSearch(
      array,
      x,
      array.length,
      setArray
    );
    if (index >= 0) {
      return { index, comparisons };
    } else {
      console.log(x + " isn't present in the array");
      return { index, comparisons };
    }
  }
  hashSearch(array, value, setArray) {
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
}

export const searchMethods = new SearchMethods();
