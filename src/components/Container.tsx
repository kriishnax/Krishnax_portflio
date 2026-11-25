import type { ReactNode } from "react";

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

function Container({ children, className = "" }: ContainerProps) {
  return (
    <div className={`mx-auto max-w-[1440px] px-3 sm:px-5 lg:px-6 ${className}`}>
      {children}
    </div>
  );
}

export default Container;