import { useState } from "react";
import Button from "./Button";
import CrossIcon from "../assets/Cross.svg";

interface AlertProps {
  icon?: string;
  heading?: string;
  message?: string;
  onClose?: () => void;
  actions?: {
    label: string;
    onClick: () => void;
    icon?: string;
  }[];
}

const Alert = ({ icon, heading, message, onClose, actions = [] }: AlertProps) => {
  const [isVisible, setIsVisible] = useState(true);

  const handleClose = () => {
    setIsVisible(false);
    onClose?.();
  };

  if (!isVisible) return null;

  return (
    <div
      className={`w-[744px] h-[150px] rounded-md border p-4 flex flex-col gap-3 bg-primary-bg border-primary-border`}
    >
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2">
          {icon && (
            <div className="text-primary">{<img src={icon} alt="Alert icon" />}</div>
          )}
          {heading && <h3 className="heading-h3">{heading}</h3>}
        </div>
        <button
          onClick={handleClose}
          className="hover:opacity-70 transition-opacity"
          aria-label="Close alert"
        >
          <img src={CrossIcon} alt="Close" width="11" height="11" />
        </button>
      </div>

      {message && <p className="text-primary text-sm flex-1 text-left">{message}</p>}

      <div className="flex gap-2">
        {actions.map((action, index) => (
          <Button key={index} onClick={action.onClick} icon={action.icon}>
            {action.label}
          </Button>
        ))}
      </div>
    </div>
  );
};

export default Alert;
