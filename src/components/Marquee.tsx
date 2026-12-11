const DEFAULT_ITEMS = [
  "Criado por IA",
  "Site institucional",
  "Landing page",
  "Full stack",
  "E-commerce",
  "Portfólio",
  "SEO técnico",
  "Performance",
  "Manutenção",
];

export function Marquee({ items = DEFAULT_ITEMS }: { items?: string[] }) {
  const doubled = [...items, ...items];

  return (
    <div aria-hidden="true" className="overflow-hidden border-y border-border bg-background py-4">
      <div className="animate-marquee flex w-max items-center gap-8">
        {doubled.map((item, index) => (
          <span key={`${item}-${index}`} className="flex items-center gap-8 whitespace-nowrap">
            <span className="studio-mono text-muted-foreground">{item}</span>
            <span aria-hidden="true" className="inline-block h-1.5 w-1.5 bg-primary" />
          </span>
        ))}
      </div>
    </div>
  );
}
