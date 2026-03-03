// ─────────────────────────────────────────────
//  Component: Footer
//  Site footer with links, social icons & brand
// ─────────────────────────────────────────────

import React from 'react';
import { FOOTER_LINKS, SOCIAL_LINKS } from '../data/content';
import '../styles/footer.css';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="pt-footer">
      <div className="container-fluid">
        <div className="row g-4 mb-4">

          {/* Brand */}
          <div className="col-12 col-md-5 pt-footer__brand">
            <h3>PENTA<span>TECH</span></h3>
            <p>
              PentaTech Consultancy Limited — delivering high-quality IT
              consultancy and training services that build industry-relevant
              technical skills.
            </p>
          </div>

          {/* Link Columns */}
          {Object.entries(FOOTER_LINKS).map(([heading, items]) => (
            <div className="col-6 col-md-2 pt-footer__col" key={heading}>
              <h4>{heading}</h4>
              <ul>
                {items.map(item => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="pt-footer__bottom">
          <span>© {currentYear} PentaTech Consultancy Limited. All rights reserved.</span>

          <div className="pt-footer__socials">
            {SOCIAL_LINKS.map(link => (
              <a
                key={link.label}
                className="pt-footer__social-link"
                href="#!"
                aria-label={link.label}
                title={link.label}
              >
                {link.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
