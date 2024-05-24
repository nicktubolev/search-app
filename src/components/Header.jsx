import HistoryIcon from "./UI/icons/HistoryIcon";
import SearchIcon from "./UI/icons/SearchIcon";
import Button from "./UI/Button";
import { useState } from "react";
import HistoryPopup from "./HistoryPopup";

const Header = () => {
  const [isOpenPopup, setIsOpenPopup] = useState(false)

  return (
    <>
      <header className="flex justify-between gap-4 absolute top-0 left-0 w-full h-[80px] px-10 items-center">
        <span className="flex gap-2 items-center">
          <SearchIcon /> <span className="text-lg font-bold">Searchify</span>
        </span>
        <div>
          <Button onClick={() => setIsOpenPopup(true)} icon={<HistoryIcon />} text={"History"} />
        </div>
      </header>

      {isOpenPopup &&<HistoryPopup popupIsOpen={isOpenPopup} closePopup={() => setIsOpenPopup(false)} />}
    </>
  );
};

export default Header;
