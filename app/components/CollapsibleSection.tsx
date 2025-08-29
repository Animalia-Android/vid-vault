import { useId, useState, type ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';

export default function CollapsibleSection({
  title,
  children,
  id,
  defaultCollapsed = true,
}: {
  title: string;
  children: ReactNode;
  id?: string;
  defaultCollapsed?: boolean;
}) {
  const autoId = useId();
  const panelId = id ?? `section-${autoId}`;
  const [collapsed, setCollapsed] = useState(defaultCollapsed);

  return (
    <section
      id={id}
      aria-label={title}
      className="rounded-xl border border-white/10 bg-white/5"
    >
      <button
        type="button"
        aria-controls={panelId}
        aria-expanded={!collapsed}
        onClick={() => setCollapsed((c) => !c)}
        className="w-full flex items-center justify-between px-4 py-3 text-left"
      >
        <h2 className="text-lg font-semibold">{title}</h2>
        <ChevronDown
          className={`h-5 w-5 transition-transform ${collapsed ? '-rotate-90' : 'rotate-0'}`}
        />
      </button>

      {/* animated collapse */}
      <div
        id={panelId}
        role="region"
        aria-hidden={collapsed}
        className={`transition-[grid-template-rows] duration-300 ease-in-out grid ${
          collapsed ? 'grid-rows-[0fr]' : 'grid-rows-[1fr]'
        }`}
      >
        <div className="overflow-hidden">
          <div className="px-4 pb-4">{children}</div>
        </div>
      </div>
    </section>
  );
}
