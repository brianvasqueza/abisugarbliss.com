import type { CSSProperties, ElementType, ReactNode } from "react";

type AnimateOnScrollProps<T extends ElementType> = {
  as?: T;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
};

export default function AnimateOnScroll<T extends ElementType = "div">({
  as,
  children,
  className = "",
  style,
}: AnimateOnScrollProps<T>) {
  const Component = as || "div";

  return (
    <Component className={`animate-on-scroll ${className}`.trim()} style={style}>
      {children}
    </Component>
  );
}
