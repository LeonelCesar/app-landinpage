
import { useState } from "react";
import Button from "../button/Button";
import { Menu, X } from "lucide-react"; 

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full bg-white">
      <div className="flex justify-between items-center max-w-7xl mx-auto">
       
        <h1 className="text-2xl font-bold cursor-pointer">Etech</h1>

        <ul className="hidden md:flex items-center text-lg gap-8 font-thin">
          <li className="cursor-pointer hover:text-blue-600">Home</li>
          <li className="cursor-pointer hover:text-blue-600">Contato</li>
          <li className="cursor-pointer hover:text-blue-600">Email</li>
          <li className="cursor-pointer hover:text-blue-600">Settings</li>
        </ul>

        <div className="hidden md:flex gap-4">
          <Button
            style={{
              background: "transparent",
              border: "1px solid #1d4ed8",
              color: "#1d4ed8",
            }}
            text="Entrar"
          />
          <Button text="Sair" />
        </div>

        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden mt-4 flex flex-col gap-4 bg-white px-4">
          <ul className="flex flex-col gap-3 text-lg font-thin">
            <li className="cursor-pointer hover:text-blue-600">Home</li>
            <li className="cursor-pointer hover:text-blue-600">Contato</li>
            <li className="cursor-pointer hover:text-blue-600">Email</li>
            <li className="cursor-pointer hover:text-blue-600">Settings</li>
          </ul>

          <div className="flex flex-col gap-2 mt-2">
            <Button
              style={{
                background: "transparent",
                border: "1px solid #1d4ed8",
                color: "#1d4ed8",
              }}
              text="Entrar"
            />
            <Button text="Sair" />
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;