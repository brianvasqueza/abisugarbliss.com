import type { ElementType } from "react";
import type { InlineStyle, WithChildren } from "@/types/ui";

type AnimateOnScrollProps<T extends ElementType> = InlineStyle &
  WithChildren & {
    as?: T;
    className?: string;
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
