import Navbar from "../navbar/Navbar";
import Action from "./actions/Actions";
import Date from "./date/Date";

const TypeSpace = () => {
  return (
    <>
      <Navbar />
      <div className="h-screen border border-red-500 mt-1 rounded-lg">
        <textarea
          className="h-4/6 w-full border-none outline-none 
      caret-primary
      bg-transparent 
      p-6 
      text-base 
      text-gray-800 
      placeholder:text-gray-400"
          placeholder="Start writing..."
        ></textarea>
        <Action />
        <Date />
      </div>
    </>
  );
};

export default TypeSpace;
