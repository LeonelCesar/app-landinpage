import Button from "../button/Button";
import ImagemPrincipal from "../../assets/mind-png.jpg";
import About from "../about/About";

function Header() {
  return (
    <>
      <header className="flex flex-col md:flex-row items-center justify-between gap-8 mt-12 max-w-7xl mx-auto">
        <div className="flex flex-col gap-6 text-center md:text-left w-full md:w-1/2">
          <h1 className="text-3xl md:text-5xl font-bold leading-tight">
            Developer your <br /> skill in a new <br /> and unique way
          </h1>

          <p className="text-sm md:text-base font-thin text-gray-600 max-w-lg mx-auto md:mx-0">
            Lorem ipsum dolor sit amet consectetur, adipisicing elit.
            Consequuntur, sint. Labore quidem praesentium consequatur quam rerum
            voluptate eaque totam ea. Eius dolorum!
          </p>

          <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4">
            <Button text="Enviar" />
            <Button
              style={{
                background: "transparent",
                border: "1px solid #1d4ed8",
                color: "#1d4ed8",
              }}
              text="Cancelar"
            />
          </div>

          <div className="md:hidden mt-6 flex justify-center">
            <img
              src={ImagemPrincipal}
              alt="Imagem Principal"
              className="w-6/4 max-w-xs object-contain"
            />
          </div>
        </div>

        <div className="hidden md:flex w-1/2 justify-center">
          <img
            src={ImagemPrincipal}
            alt="Imagem Principal"
            className="w-full max-w-lg object-contain"
          />
        </div>
      </header>

      <About />
    </>
  );
}

export default Header;
