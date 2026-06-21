type PageHeaderProps = {
  eyebrow?: string;
  title: string;
  description: string;
};

export default function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-10 pt-14 md:px-6 md:pt-20">
      {eyebrow && (
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-nova-red">
          {eyebrow}
        </p>
      )}
      <h1 className="max-w-4xl text-4xl font-black tracking-tight md:text-6xl">{title}</h1>
      <p className="mt-5 max-w-3xl text-base leading-7 text-white/60">{description}</p>
    </section>
  );
}
