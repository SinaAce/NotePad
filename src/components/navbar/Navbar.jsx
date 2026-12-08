import { FaChevronLeft } from "react-icons/fa";
import { CgProfile } from "react-icons/cg";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  return (
    <div className="border border-red-500 h-16 flex justify-between px-3 rounded-lg">
      <button
        className="text-orange-500 font-bold flex items-center gap-1"
        onClick={() => navigate("/notesList")}
      >
        <FaChevronLeft />
        SAVE
      </button>
      <div className="h-14 w-14 rounded-full flex items-center justify-center">
        <CgProfile className="size-14 mt-2 text-orange-700" />
      </div>
    </div>
  );
};

export default Navbar;
