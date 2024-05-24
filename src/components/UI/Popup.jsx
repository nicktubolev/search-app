import CloseIcon from "./icons/CloseIcon";
import { useEffect } from "react";
import Popup from "reactjs-popup";

export default function PopupSearchApp({
  popupIsOpen,
  closePopup,
  modalBodyClassName,
  children,
  backdropClassName,
  modalFullClassName,
  modalCloseClassName,
}) {
  useEffect(() => {
    if (popupIsOpen) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
  }, [popupIsOpen]);

  return (
    <Popup open={popupIsOpen} onClose={closePopup} closeOnDocumentClick={false}>
      <div
        className={`flex h-screen w-screen bg-black opacity-20 ${backdropClassName}`}
        onClick={closePopup}
      ></div>

      <article
        className={`no-scrollbar min-h-screen top-0 right-0 w-11/12 flex flex-col overflow-y-hidden overflow-x-hidden absolute bg-white p-10 sm:w-[40%] sm:p-12  ${modalFullClassName}`}
      >
        {/* Close icon */}
        <div className={`-m-8 mb-2 self-end ${modalCloseClassName}`}>
          <CloseIcon
            onClick={closePopup}
          />
        </div>

        {/* Body */}
        <div className={modalBodyClassName}>{children}</div>
      </article>
    </Popup>
  );
}

//-translate-x-1/2 -translate-y-1/2 transform
