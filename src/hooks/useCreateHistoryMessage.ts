
import { useGetDate as getDate } from './useGetDate';


export function useCreateHistoryMessage() {
  const {formattedDay, formattedMonth, formattedHour, formattedMinute}:any = getDate()

  function createHistoryMessage(method: string, array: number[], foundedIndex: number) {
    const historyMessage =
      {
        method: method,
        date: `${formattedDay}.${formattedMonth} at ${formattedHour}.${formattedMinute}`,
        array: array,
        foundedIndex: foundedIndex
      }
    const unparsedHistoryMessages = window.localStorage.getItem("historyMessages")
    const historyMessages = unparsedHistoryMessages ? JSON.parse(unparsedHistoryMessages) : []
    if(historyMessage) {
      window.localStorage.setItem('historyMessages', JSON.stringify([...historyMessages, historyMessage]))
    }
  }

  return { createHistoryMessage }
}