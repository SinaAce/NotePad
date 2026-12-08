import { Outlet } from "react-router-dom";
const Layout = () => {
  return (
    <div className="bg-amber-50 h-[715px] overflow-hidden w-full p-2">
      <Outlet />
    </div>
  );
};

export default Layout;
