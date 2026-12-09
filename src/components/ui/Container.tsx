import React from "react";

export function Container({
  children,
  className = "",
  narrow = false,
}: {
  children: React.ReactNode;
  className?: string;
  narrow?: boolean;
}) {
  return (
    <div
      className={`mx-auto w-full px-4 sm:px-6 lg:px-10 ${
        narrow ? "max-w-4xl" : "max-w-[1280px]"
      } ${className}`}
    >
      {children}
    </div>
  );
}
