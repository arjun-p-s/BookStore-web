import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import EditBookPage from "./pages/EditBookPage";
import Header from "./components/Header";
import Footer from "./components/Footer";
import AddBookPage from "./pages/AddBookPage";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/edit-book/:id" element={<EditBookPage />} />
        <Route path="/add-book" element={<AddBookPage />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
