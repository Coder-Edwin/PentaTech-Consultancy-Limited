// ─────────────────────────────────────────────
//  Component: CallToAction
//  Full-width CTA section with glow effect
// ─────────────────────────────────────────────

import React from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import '../styles/cta.css';

function CallToAction() {
  const sectionRef = useScrollReveal();

  return (
    <section className="pt-cta" id="contact" ref={sectionRef}>
      {/* Background glow */}
      <div className="pt-cta__glow" aria-hidden="true" />

      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-lg-8">
            <span className="section-label reveal">Let's Work Together</span>

            <h2 className="pt-cta__title reveal">
              Ready to Transform<br />Your IT Capabilities?
            </h2>

            <p className="pt-cta__description reveal">
              Whether you need expert consultancy, world-class training, or
              end-to-end digital transformation — PentaTech is your trusted
              partner.
            </p>

            <div className="pt-cta__buttons reveal">
              <a
                href="mailto:info@pentatech.co.ke"
                className="btn-primary-pt"
              >
                📧 Contact Us Today
              </a>
              <a href="#services" className="btn-secondary-pt">
                View All Services
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CallToAction;
