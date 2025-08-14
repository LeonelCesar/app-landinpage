import Imguser1 from "../../assets/avatar-vercel.jpg";
import Imguser2 from "../../assets/user-2.png";
import Imguser3 from "../../assets/user-3.png";
import { FiBookOpen, FiZap, FiBarChart } from "react-icons/fi";

function ArticleList() {
  const articles = [
    {
      id: 1,
      image: Imguser1,
      icon: FiBookOpen,
      title: "Como aprender React mais rápido",
      text: "Descubra dicas práticas para acelerar seu aprendizado em React e criar projetos reais.",
      author: "Leonel César",
    },
    {
      id: 2,
      image: Imguser2,
      icon: FiZap,
      title: "10 truques de JavaScript",
      text: "Conheça recursos do JavaScript que podem tornar seu código mais limpo e eficiente.",
      author: "Ana Silva",
    },
    {
      id: 3,
      image: Imguser3,
      icon: FiBarChart,
      title: "Boas práticas de Front-end",
      text: "Aprenda técnicas para melhorar a performance e a acessibilidade do seu site.",
      author: "Eloa César",
    },
  ];

  return (
    <section className="px-4 py-12 max-w-7xl mx-auto">
      <div className="text-center max-w-2xl mx-auto mb-10">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight">
          Os nossos populares cursos
        </h1>
        <p className="text-gray-600 mt-3">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Unde libero
          eligendi cupiditate quia corporis ut voluptatibus. Accusantium
          laudantium nisi, repudiandae in magnam, aliquid placeat quis laborum
          dolor alias excepturi saepe?
        </p>
      </div>

      {/* Grid Responsivo */}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((article) => {
          const Icon = article.icon;
          return (
            <article
              key={article.id}
              className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden flex flex-col"
            >
              <img
                src={article.image}
                alt={article.title}
                className="w-full aspect-[16/9] object-cover"
                loading="lazy"
              />

              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-lg md:text-xl font-semibold">
                  {article.title}
                </h3>
                <p className="text-gray-600 mt-2 flex-1">{article.text}</p>

                <div className="mt-4 flex items-center gap-3">
                  <img
                    src={article.image}
                    alt={`Foto de ${article.author}`}
                    className="w-9 h-9 rounded-full object-cover ring-1 ring-gray-200"
                    loading="lazy"
                  />
                  <span className="text-sm font-medium text-gray-800">
                    {article.author}
                  </span>
                  <Icon className="w-5 h-5 text-gray-600" />
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default ArticleList;
