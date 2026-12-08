import { Route, Routes } from "react-router-dom";
import Layout from "../components/layout/Layout";
import NotesList from "../components/notesList/NotesList";
import TypeSpace from "../components/typeSpace/TypeSpace";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<TypeSpace />} />
        <Route path="notesList" element={<NotesList />} />
      </Route>
    </Routes>
  );
}

export default App;
