import { Info } from "lucide-react";

export default function FieldHint({ text }: { text: string }) {
  return (
    <span className="group relative ml-1.5 inline-block translate-y-[2px]">
      <Info
        className="h-3.5 w-3.5 text-foreground/45 transition group-hover:text-foreground"
        aria-hidden="true"
      />
      <span
        role="tooltip"
        className="pointer-events-none absolute bottom-full left-1/2 z-30 mb-2 w-60 -translate-x-1/2 rounded-none border border-foreground/15 bg-background p-3 text-xs font-normal leading-relaxed text-foreground/80 opacity-0 shadow-xl transition-opacity duration-150 group-hover:opacity-100"
      >
        {text}
      </span>
    </span>
  );
}
