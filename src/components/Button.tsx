import { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  className?: string;
  icon?: string;
}

const baseStyles =
  "w-[105px] h-[34px] rounded-lg py-2 px-3 gap-2 flex items-center justify-center font-medium transition-opacity text-xs leading-[1.5] whitespace-nowrap";

const Button = ({ children, className = "", icon, ...props }: ButtonProps) => {
  return (
    <button
      className={`${baseStyles} bg-primary-accent text-white hover:opacity-90} ${className}`}
      {...props}
    >
      {icon && <img src={icon} alt="" className="w-3 h-3" />}
      {children}
    </button>
  );
};
export default Button;
