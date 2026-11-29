import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export default function FAQAccordion({ items = [] }) {
  const [openId, setOpenId] = useState(items.length > 0 ? items[0].id : null);

  const toggleItem = (id) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="faq-list" role="region" aria-label="Frequently Asked Questions">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const answerId = `faq-answer-${item.id}`;
        const questionId = `faq-question-${item.id}`;

        return (
          <div key={item.id} className={`faq-item ${isOpen ? 'open' : ''}`}>
            <button
              type="button"
              id={questionId}
              className="faq-question-btn"
              onClick={() => toggleItem(item.id)}
              aria-expanded={isOpen}
              aria-controls={answerId}
            >
              <span>{item.question}</span>
              <span className="faq-toggle-icon" aria-hidden="true">
                <ChevronDown size={20} />
              </span>
            </button>

            {isOpen && (
              <div
                id={answerId}
                role="region"
                aria-labelledby={questionId}
                className="faq-answer-panel"
              >
                <p>{item.answer}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
