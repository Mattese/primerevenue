import { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: "primary" | "secondary" | "outline";
  className?: string;
  icon?: string;
}

const commonVariants = "text-primary border border-primary-border";

const baseStyles =
  "w-[105px] h-[34px] rounded-lg py-2 px-3 gap-2 flex items-center justify-center font-medium transition-opacity text-xs leading-[1.5] whitespace-nowrap";

const variants: Record<ButtonProps["variant"] & string, string> = {
  primary: "bg-primary-accent text-white hover:opacity-90",
  secondary: `bg-primary-bg ${commonVariants} hover:opacity-90`,
  outline: `${commonVariants} bg-transparent hover:bg-primary-bg`,
};

const Button = ({
  children,
  variant = "primary",
  className = "",
  icon,
  ...props
}: ButtonProps) => {
  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      {icon && <img src={icon} alt="" className="w-3 h-3" />}
      {children}
    </button>
  );
};
export default Button;
