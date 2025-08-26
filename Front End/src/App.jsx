import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoginAdm from "./pages/loginAdm.jsx";
import Home from "./pages/home.jsx";
import Cardapio from "./pages/cardapio.jsx";
import PageCafe1 from "./pages/page-venda/cafe1.jsx";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginAdm />}></Route>
          <Route path="/home" element={<Home />}></Route>
          <Route path="/cardapio" element={<Cardapio />}></Route>
          <Route path="/Capuccino Cremoso" element={<PageCafe1 />}></Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
