import FadeInStagger from '@/components/layout/FadeInStagger';
import { PRICING } from '@/content/socle';

// Trois blocs lisibles d'un coup d'œil : intitulé, prix (police manuscrite), conditions
export default function PricingBlocks() {
  return (
    <div>
      <FadeInStagger className="grid lg:grid-cols-3 gap-6" itemClassName="flex">
        {PRICING.blocks.map((block) => (
          <div key={block.title} className="socle-price-card">
            <h3 className="socle-h3">{block.title}</h3>
            <p className="h4 price socle-price">{block.price}</p>
            <p className="agences-text">
              {'detail' in block ? (
                block.detail
              ) : (
                <>
                  {block.detailStart}
                  <strong>{block.detailBold}</strong>
                  {block.detailEnd}
                </>
              )}
            </p>
          </div>
        ))}
      </FadeInStagger>
      <p className="socle-vat">{PRICING.vat}</p>
    </div>
  );
}
