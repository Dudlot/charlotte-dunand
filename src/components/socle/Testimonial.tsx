export type TestimonialContent = {
  quote: string;
  author: string;
  role?: string;
};

// Emplacement de témoignage : rien ne s'affiche tant qu'il n'y a pas de vrai contenu
export default function Testimonial({ content, className }: { content: TestimonialContent | null; className?: string }) {
  if (!content || !content.quote.trim()) return null;

  return (
    <figure className={`socle-testimonial ${className ?? ''}`}>
      <blockquote>
        <p>« {content.quote} »</p>
      </blockquote>
      <figcaption>
        <span className="font-semibold">{content.author}</span>
        {content.role && <>, {content.role}</>}
      </figcaption>
    </figure>
  );
}
