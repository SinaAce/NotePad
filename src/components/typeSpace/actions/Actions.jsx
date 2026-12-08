import { RiArrowGoBackLine } from "react-icons/ri";
import { GoBold } from "react-icons/go";
import { FaItalic } from "react-icons/fa";
import { FaUnderline } from "react-icons/fa";
import { VscSymbolColorCompact } from "react-icons/vsc";

const Actions = () => {
  return (
    <div className="h-16 w-full text-center flex items-center justify-center gap-6">
      <RiArrowGoBackLine className="size-5" />
      <GoBold className="size-5" />
      <FaItalic className="size-5" />
      <FaUnderline className="size-5" />
      <VscSymbolColorCompact className="size-5" />
    </div>
  );
};

export default Actions;
