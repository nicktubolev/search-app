export function clearElementsStatus(array, setArray) {
  const updatedArray = [...array];

  for (let element of updatedArray) {
    if (element.status !== "NOTCOMPARED") element.status = "NOTCOMPARED";
  }

  setArray(updatedArray);
}
