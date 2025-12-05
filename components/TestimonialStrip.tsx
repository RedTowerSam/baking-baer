import { Section } from "./Section";

type TestimonialStripProps = {
  quote: string;
  author: string;
};

export function TestimonialStrip({ quote, author }: TestimonialStripProps) {
  return (
    <Section className="bg-baer-rose">
      <div className="text-center max-w-2xl mx-auto px-4 text-white">
        <p className="text-xl md:text-2xl italic font-cormorant">&quot;{quote}&quot;</p>
        <p className="mt-2 font-light">— {author}</p>
      </div>
    </Section>
  );
}

