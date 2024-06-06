class Hooks {
  getDate() {
    const now = new Date();

    const day = now.getDate();
    const month = now.getMonth() + 1;

    const hour = now.getHours();
    const minute = now.getMinutes();

    const formattedDay = String(day).padStart(2, "0");
    const formattedMonth = String(month).padStart(2, "0");

    const formattedHour = String(hour).padStart(2, "0");
    const formattedMinute = String(minute).padStart(2, "0");

    return { formattedDay, formattedMonth, formattedHour, formattedMinute };
  }

  useCreateHistoryMessage() {
    const { formattedDay, formattedMonth, formattedHour, formattedMinute } =
    this.getDate();
    console.log('creating history message')

    function createHistoryMessage(method, array, foundedIndex, comparisons) {
      const historyMessage = {
        method: method,
        date: `${formattedDay}.${formattedMonth} at ${formattedHour}.${formattedMinute}`,
        array: array,
        foundedIndex: foundedIndex,
        comparisons: comparisons,
      };
      const unparsedHistoryMessages =
        window.localStorage.getItem("historyMessages");
      const historyMessages = unparsedHistoryMessages
        ? JSON.parse(unparsedHistoryMessages)
        : [];
      if (historyMessage) {
        window.localStorage.setItem(
          "historyMessages",
          JSON.stringify([...historyMessages, historyMessage])
        );
      }
    }

    return { createHistoryMessage };
  }

  useHistoryMessages() {
    const unparsedMessages = window.localStorage.getItem("historyMessages");
    const messages = unparsedMessages ? JSON.parse(unparsedMessages) : [];
    return messages
  }
 
  clearElementsStatus(array, setArray) {
    const updatedArray = [...array];

    for (let element of updatedArray) {
      if (element.status !== "NOTCOMPARED") element.status = "NOTCOMPARED";
    }

    setArray(updatedArray);
  }

  getRandomArray(length) {
    let uniqueValues = new Set();
    while (uniqueValues.size < length) {
      uniqueValues.add(Math.floor(Math.random() * (length + length)));
    }
    return Array.from(uniqueValues).sort((a, b) => a - b);
  }

   download(filename, text) {
    var element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(text));
    element.setAttribute('download', filename);
  
    element.style.display = 'none';
    document.body.appendChild(element);
  
    element.click();
  
    document.body.removeChild(element);
  }
}

export const hooks = new Hooks();
