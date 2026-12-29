interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
}

export function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <section className="bg-white pt-[72px] sm:pt-20">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10 pt-16 pb-14 lg:pt-24 lg:pb-16 text-center">
        <p className="text-[13px] font-medium text-[#9A744F] mb-3.5">{eyebrow}</p>
        <h1 className="mx-auto text-[2.25rem] sm:text-[3rem] lg:text-[3.5rem] font-semibold tracking-[-0.028em] text-[#1D1D1F] leading-[1.08] max-w-3xl">
          {title}
        </h1>
        <p className="mx-auto mt-5 text-[17px] sm:text-[19px] text-[#6E6E73] leading-[1.55] max-w-2xl">
          {description}
        </p>
      </div>
    </section>
  );
}
