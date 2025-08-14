import ArticleList from "./components/articleList/ArticleList";
import Footer from "./components/footer/Footer";
import Header from "./components/header/Header";
import ListaCursos from "./components/listaCursos/ListaCursos";
import Navbar from "./components/navbar/Navbar";
import Testemunials from "./components/testemunials/Testemunials";

import "./index.css";

function App() {
  return (
    <section className="container mx-auto px-4 py-4">
      <Navbar />
      <Header />
      <ListaCursos />
      <ArticleList />
      <Testemunials />
      <Footer />
    </section>
  );
}

export default App;
