import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  text: string;
}

const Button: React.FC<ButtonProps> = ({ text, ...rest }) => {
  return (
    <button
      {...rest}
      className={`px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded transition-colors duration-200 ${
        rest.className ?? ""
      }`}
    >
      {text}
    </button>
  );
};

export default Button;
