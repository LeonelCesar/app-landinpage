import ImagemPrincipalCourse from "./../../assets/mind-png.jpg";

function ListaCursos() {
  return (
    <section className="max-w-6xl mx-auto mt-24">
      <h1 className="text-3xl font-bold text-center mb-6">
        Explore nossos cursos
      </h1>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
        <input
          type="text"
          placeholder="Procure um curso"
          className="w-full sm:w-80 px-2 py-2 border rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
          Procurar
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 items-center mt-12">
        <img
          src={ImagemPrincipalCourse}
          alt="Imagem de cursos"
          className="w-full lg:w-1/2"
        />

        <div className="w-full lg:w-1/2">
          <h3 className="text-2xl font-bold mb-4 text-center lg:text-left">
            Nossos <span className="text-blue-600 cursor-pointer">Cursos</span>{" "}
            em Destaque online
          </h3>

          <ul className="grid gap-4">
            <li className="p-4 rounded-lg shadow hover:shadow-md transition bg-gray-50">
              <div className="flex items-center gap-3 mb-2">
                <img
                  src="https://cdn.worldvectorlogo.com/logos/react-2.svg"
                  alt="React Logo"
                  className="w-6 h-6"
                />
                <h3 className="font-semibold text-lg">Curso de React</h3>
              </div>
              <p className="text-sm text-gray-600">
                Aprenda React do básico ao avançado. Lorem ipsum dolor sit amet
                consectetur adipisicing elit. Facere, porro. Ipsa, adipisci.
              </p>
            </li>

            <li className="p-4 rounded-lg shadow hover:shadow-md transition bg-gray-50">
              <div className="flex items-center gap-3 mb-2">
                <img
                  src="https://cdn.worldvectorlogo.com/logos/next-js.svg"
                  alt="Next.js Logo"
                  className="w-6 h-6"
                />
                <h3 className="font-semibold text-lg">Curso de Next.js</h3>
              </div>
              <p className="text-sm text-gray-600">
                Construa apps modernos e rápidos com Next.js. Lorem ipsum dolor
                sit amet consectetur adipisicing elit. Facere, porro. Ipsa,
                adipisci.
              </p>
            </li>

            <li className="p-4 rounded-lg shadow hover:shadow-md transition bg-gray-50">
              <div className="flex items-center gap-3 mb-2">
                <img
                  src="https://cdn.worldvectorlogo.com/logos/tailwind-css-2.svg"
                  alt="Tailwind CSS Logo"
                  className="w-6 h-6"
                />
                <h3 className="font-semibold text-lg">Curso de Tailwind CSS</h3>
              </div>
              <p className="text-sm text-gray-600">
                Estilize seu front-end com elegância. Lorem ipsum dolor sit amet
                consectetur adipisicing elit. Facere, porro. Ipsa, adipisci.
              </p>
            </li>

            <li className="p-4 rounded-lg shadow hover:shadow-md transition bg-gray-50">
              <div className="flex items-center gap-3 mb-2">
                <img
                  src="https://cdn.worldvectorlogo.com/logos/typescript.svg"
                  alt="TypeScript Logo"
                  className="w-6 h-6"
                />
                <h3 className="font-semibold text-lg">Curso de TypeScript</h3>
              </div>
              <p className="text-sm text-gray-600">
                Melhore seu código com segurança e tipagem. Lorem ipsum dolor
                sit amet consectetur adipisicing elit. Facere, porro. Ipsa,
                adipisci.
              </p>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

export default ListaCursos;
