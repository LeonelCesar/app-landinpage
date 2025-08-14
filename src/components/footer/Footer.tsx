import img1 from "./../../assets/avatar-vercel.jpg";
import img2 from "./../../assets/user-2.png";
import img3 from "./../../assets/user-3.png";

function Footer() {
  const cards = [
    {
      img: img1,
      nome: "Leonel César",
      curso: "Front End Developer",
      descricao:
        "Pequena descrição sobre a formação, habilidades ou experiência desta pessoa.",
    },
    {
      img: img2,
      nome: "Maria Fernandes",
      curso: "UI/UX Designer",
      descricao:
        "Especialista em design de interfaces modernas e experiência do usuário.",
    },
    {
      img: img3,
      nome: "Carlos Santos",
      curso: "Full Stack Developer",
      descricao:
        "Experiência sólida no desenvolvimento de aplicações completas e escaláveis.",
    },
  ];

  return (
    <footer className=" text-gray-700 py-16 px-6">
      <div className="max-w-6xl mx-auto text-center">
        <h1 className="text-3xl font-display text-primary mb-4">
          Soluções para as tecnologias modernas
        </h1>
        <p className="max-w-2xl mx-auto text-gray-400">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Natus nobis
          quo perspiciatis mollitia. Vitae quos veritatis possimus commodi
          voluptates, ipsum labore culpa quidem repellendus autem dolor nisi
          repellat optio eos!
        </p>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {cards.map((card, i) => (
            <div
              key={i}
              className=" rounded-2xl shadow-xl p-6 flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left transition-all hover:scale-105"
            >
              <div className="flex-shrink-0 w-20 h-20 rounded-full overflow-hidden">
                <img
                  src={card.img}
                  alt={card.nome}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="sm:ml-4 mt-4 sm:mt-0">
                <h3 className="text-lg font-semibold text-primary">
                  {card.nome}
                </h3>
                <span className="text-sm text-secondary">{card.curso}</span>

                <p className="mt-3 text-sm text-neutral-400">
                  {card.descricao}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </footer>
  );
}

export default Footer;
