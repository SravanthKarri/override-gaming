import { useState } from 'react';
import { ArrowUpRight, MessageCircle, Plus } from 'lucide-react';
import { FAQS, QUOTE_URLS } from '../data/site';

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number>(0);

  return (
    <section className="section faq-section" id="faq" aria-labelledby="faq-title">
      <div className="container faq-layout">
        <div className="faq-intro">
          <p className="eyebrow">
            <span className="section-no">05</span>
            Good to know
          </p>
          <h2 id="faq-title">
            Questions,
            <br />
            <em>answered.</em>
          </h2>
          <p>
            Everything you need before you book. If your question is not here, message us on
            WhatsApp and we will get back to you.
          </p>
          <a className="text-link" href={QUOTE_URLS.general} target="_blank" rel="noreferrer">
            <MessageCircle size={17} aria-hidden="true" />
            Ask on WhatsApp
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>

        <div className="faq-list">
          {FAQS.map((faq, index) => {
            const open = openIndex === index;
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-button-${index}`;

            return (
              <div className={`faq-item${open ? ' is-open' : ''}`} key={faq.question}>
                <h3>
                  <button
                    type="button"
                    id={buttonId}
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(open ? -1 : index)}
                  >
                    <span>{faq.question}</span>
                    <span className="faq-plus" aria-hidden="true">
                      <Plus size={20} />
                    </span>
                  </button>
                </h3>
                <div className="faq-panel" id={panelId} role="region" aria-labelledby={buttonId}>
                  <div className="faq-panel-inner">
                    <p>{faq.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
