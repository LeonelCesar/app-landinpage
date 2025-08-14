import Imagem1 from "./../../assets/mind-png.jpg";

function Testemunials() {
  return (
    <section className="w-full max-w-7xl mx-auto px-4 py-12 flex flex-col md:flex-row items-center gap-12">
      <div className="flex-1 space-y-6">
        <h1 className="text-3xl md:text-4xl font-bold leading-snug">
          Se estiveres a estudar Tecnologia <br />
          <span className="text-blue-600">
            Faça cursos paralelos interessantes
          </span>
        </h1>

        <p className="text-gray-600 leading-relaxed">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto
          voluptas error, eum facilis iste quisquam, enim quaerat temporibus
          officia iure laboriosam voluptatem ut fugit vitae sunt ipsa.
          Doloremque, et nostrum.
        </p>

        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">Aproveita Imporferry Parck</h2>

          <div className="grid grid-cols-2 gap-x-8 gap-y-2">
            <ul className="space-y-2 text-gray-700">
              <li>HTML</li>
              <li>CSS</li>
              <li>JavaScript</li>
              <li>Tailwind CSS</li>
            </ul>
            <ul className="space-y-2 text-gray-700">
              <li>React.js</li>
              <li>Next.js</li>
              <li>React Hook Form</li>
              <li>React Query</li>
            </ul>
          </div>

          <button className="mt-4 px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition">
            Fazer os cursos todos
          </button>
        </div>
      </div>

      <div className="flex-1">
        <img
          src={Imagem1}
          alt="Imagem principal"
          className="w-full max-w-md mx-auto rounded-lg shadow-lg object-cover"
        />
      </div>
    </section>
  );
}

export default Testemunials;
