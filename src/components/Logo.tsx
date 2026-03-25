import { cn } from "../lib/utils";

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function Logo({ className, size = 'md' }: LogoProps) {
  const sizeClasses = {
    sm: {
      box: "px-1.5 py-0.5",
      text: "text-sm",
      sub: "text-[6px]"
    },
    md: {
      box: "px-3 py-1.5",
      text: "text-xl",
      sub: "text-[8px]"
    },
    lg: {
      box: "px-6 py-3",
      text: "text-4xl",
      sub: "text-xs"
    }
  };

  const currentSize = sizeClasses[size];

  return (
    <div className={cn("flex flex-col items-end inline-flex", className)}>
      <div className="flex border border-black">
        <div className={cn("bg-white", currentSize.box)}>
          <span className={cn("text-black font-serif font-medium tracking-tight", currentSize.text)}>
            WHITE
          </span>
        </div>
        <div className={cn("bg-black", currentSize.box)}>
          <span className={cn("text-white font-serif font-medium tracking-tight", currentSize.text)}>
            MONEY
          </span>
        </div>
      </div>
      <span className={cn("font-sans text-gray-600 mt-1 tracking-wider", currentSize.sub)}>
        A unit of Reness Finance
      </span>
    </div>
  );
}
