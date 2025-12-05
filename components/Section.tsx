type SectionProps = {
  id?: string;
  className?: string;
  noPadding?: boolean;
  children: React.ReactNode;
};

export function Section({ id, className, noPadding = false, children }: SectionProps) {
  const baseClasses = noPadding ? "" : "py-24";
  return (
    <section id={id} className={[baseClasses, className].filter(Boolean).join(" ")}>
      {children}
    </section>
  );
}

