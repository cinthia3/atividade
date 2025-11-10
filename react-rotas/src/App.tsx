import { Routes, Route } from "react-router-dom";
import MainLayout from "./layout/mainlayout";
import Usuarios from "./pages/usuario";
import Editor from "./pages/editor";
import Comentarios from "./pages/comentarios";

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Usuarios />} />
        <Route path="usuarios" element={<Usuarios />} />
        <Route path="editor" element={<Editor />} />
        <Route path="comentarios" element={<Comentarios />} />
      </Route>
    </Routes>
  );
}

export default App;
