import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { motion, type HTMLMotionProps } from "motion/react";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

type ButtonProps = Omit<
  HTMLMotionProps<"button">,
  "onDrag" | "onDragStart" | "onDragEnd"
> & {
  text?: string; 
};

const Button = ({ text, children, className, ...props }: ButtonProps) => {
  return (
    <motion.button
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.8, transition: { duration: 1.5 } }}
      className={cn(
        "text-[#1A2E26] bg-white cursor-pointer leading-96 font-semibold tracking-widest rounded-lg text-sm p-3",
        className,
      )}
      {...props}
    >
      {text || children}
    </motion.button>
  );
};

export default Button;
