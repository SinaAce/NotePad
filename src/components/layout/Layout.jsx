import Navbar from "../navbar/Navbar";
import TypeSpace from "../typeSpace/TypeSpace";

const Layout = () => {
  return (
    <div className="bg-amber-50 h-[715px] overflow-hidden w-full p-2">
      <Navbar />
      <TypeSpace />
    </div>
  );
};

export default Layout;
