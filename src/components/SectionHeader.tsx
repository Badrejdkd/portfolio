import Reveal from "./Reveal";

type Props = {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
};

export default function SectionHeader({ title, description }: Props) {
  return (
    <Reveal className="mb-12 md:mb-16">
      <h2 className="section-title">{title}</h2>
      {description && (
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">{description}</p>
      )}
    </Reveal>
  );
}
