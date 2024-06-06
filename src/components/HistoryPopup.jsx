import PopupSearchApp from "./UI/Popup";
import Button from "./UI/Button";
import { hooks } from "../hooks/Hooks";

const HistoryPopup = ({ popupIsOpen, closePopup }) => {
  const  historyMessages  = hooks.useHistoryMessages();

  const clearHistory = () => {
    window.localStorage.removeItem('historyMessages')
  }

  const toDownload = historyMessages &&  historyMessages.map(message => 
  `method: ${message.method}\n` +
  `array: ${message.array.map(element => element.number).join(' ')}\n` +
  `founded position: ${message.foundedIndex ? message.foundedIndex : 'index was not found'}\n` +
  `comparisons: ${message.comparisons && message.comparisons}\n\n`).join('\n')

  return (
    <div>
      <PopupSearchApp popupIsOpen={popupIsOpen} closePopup={closePopup}>
        <div className="h-screen overflow-y-auto no-scrollbar pb-20 mt-6">
          <div>
            <h2 className="font-bold flex justify-center mb-6 absolute top-4 left-1/2 text-lg">History</h2>
            <div className="absolute top-3 left-10 flex gap-4">
              <Button onClick={clearHistory} text={'Clear'}/>
              <Button onClick={() => hooks.download('file.txt', toDownload)} text={"Download"}/>
            </div>
          </div>  
          <ul className="flex flex-col gap-4">
            {historyMessages &&
              historyMessages.map((message) => (
                <li className="flex flex-col gap-1">
                  <div>
                    <div>method: <span className="font-bold">{message.method}</span></div>
                    <div>array: {message.array.map(element => element.number).join(' ')}</div>
                    <div>founded position: {message.foundedIndex ? message.foundedIndex : 'index was not found'}</div>
                    <div>comparisons: {message.comparisons && message.comparisons}</div>
                  </div>
                  <span className="text-gray-400">{message.date}</span>
                </li>
              ))}
          </ul>
        </div>
        <h2>History</h2>
      </PopupSearchApp>
    </div>
  );
};

export default HistoryPopup;
