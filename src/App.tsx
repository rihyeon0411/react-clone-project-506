<<<<<<< HEAD
import { Route, Routes } from "react-router";
import Footer from "./components/footer/Footer";
import Header from "./components/header/Header";
import DetailPage from "./pages/DetailPage";
import MainPage from "./pages/MainPage";
import NotFoundPage from "./pages/NotFoundPage";
import ScrollToTop from "./components/common/ScrollToTop";
=======
import Footer from "./components/footer/Footer";
import Header from "./components/header/Header";
import Hero from "./components/hero/Hero";
>>>>>>> d89c56153a5cc2737e5b1a6f9943dd368d535231

function App() {
 return (
  <>
<<<<<<< HEAD
   <ScrollToTop />
   <Header />
   <Routes>
    <Route path="/" element={<MainPage />} />
    <Route path="/detail/:id" element={<DetailPage />} />
    <Route path="*" element={<NotFoundPage />} />
   </Routes>
=======
   <Header />
   <main className="pt-header">
    <Hero />
   </main>
>>>>>>> d89c56153a5cc2737e5b1a6f9943dd368d535231
   <Footer />
  </>
 );
}

export default App;
