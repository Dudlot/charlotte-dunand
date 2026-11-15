'use client';

import { useId, useState } from 'react';
import { motion } from 'motion/react';

interface SocleFaqProps {
  items: { question: string; answer: string }[];
}

// Accordéon : le bouton porte aria-expanded / aria-controls ; les réponses restent dans la page (fermées = inert)
export default function SocleFaq({ items }: SocleFaqProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const baseId = useId();

  return (
    <div className="socle-faq">
      {items.map((item, i) => {
        const isOpen = openIndex === i;
        const panelId = `${baseId}-panel-${i}`;
        const buttonId = `${baseId}-button-${i}`;
        return (
          <div key={item.question} className="faq-item">
            <h3 className="socle-faq-question">
              <button
                id={buttonId}
                type="button"
                onClick={() => setOpenIndex(isOpen ? null : i)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                className="flex justify-between items-center gap-4 w-full text-left py-4 cursor-pointer"
              >
                <span>{item.question}</span>
                <motion.span
                  animate={{ rotate: isOpen ? 45 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="text-2xl flex-shrink-0"
                  aria-hidden="true"
                >
                  +
                </motion.span>
              </button>
            </h3>
            <motion.div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              initial={false}
              animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className="overflow-hidden"
              inert={!isOpen}
            >
              <p className="agences-text pb-4">{item.answer}</p>
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}
