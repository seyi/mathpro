import { clsx } from "@/lib/clsx";

interface IconProps {
  name: string;
  filled?: boolean;
  className?: string;
  style?: React.CSSProperties;
}

/** Renders a Material Symbols (Outlined) glyph. */
export function Icon({ name, filled, className, style }: IconProps) {
  return (
    <span
      aria-hidden
      className={clsx("material-symbols-outlined", filled && "filled", className)}
      style={style}
    >
      {name}
    </span>
  );
}
