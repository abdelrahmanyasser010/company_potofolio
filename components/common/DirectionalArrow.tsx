import { ArrowUpRight } from "lucide-react";

interface DirectionalArrowProps {
  className?: string;
  animate?: boolean;
  groupHover?: boolean;
}

export function DirectionalArrow({
  className = "h-4 w-4",
  animate = true,
  groupHover = true,
}: DirectionalArrowProps) {
  const hoverMotion =
    animate && groupHover
      ? "transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
      : "";

  return <ArrowUpRight className={`rtl:-scale-x-100 ${hoverMotion} ${className}`.trim()} />;
}
