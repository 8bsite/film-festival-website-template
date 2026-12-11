import type { CSSProperties } from 'react';

/** footer: wordmark across the width, a closing line with the main email, footer links, social links and the copyright line */
export default function SiteFooter() {
  return (
    <footer id="site-footer" className="ft" data-8b-section="footer">
      <div className="ft__top">
        <p className="ft__mark m-text-7" style={{ '--len': "9" } as CSSProperties} data-8b-motion="gate">Cut Short</p>
        <div>
          <p className="ft__line m-text-2">See you in the dark.</p>
          {" "}
          <a data-8b-placeholder="email" className="ft__mail m-link" href="mailto:hello@cutshort.example">hello@cutshort.example</a>
        </div>
        <nav className="ft__nav" aria-label="Footer">
          <ul className="m-text-3">
            <li className="ruled" data-8b-motion="rule" data-8b-enter="95%">
              <a href="#selection" className="m-link">Programme</a>
            </li>
            <li className="ruled" data-8b-motion="rule" data-8b-enter="95%">
              <a href="#strands" className="m-link">Strands</a>
            </li>
            <li className="ruled" data-8b-motion="rule" data-8b-enter="95%">
              <a href="#passes" className="m-link">Passes</a>
            </li>
            <li className="ruled" data-8b-motion="rule" data-8b-enter="95%">
              <a href="#contact" className="m-link">Contact</a>
            </li>
          </ul>
        </nav>
      </div>
      <div className="ft__bottom m-text-3">
        <ul className="ft__social">
          <li>
            <a data-8b-placeholder="social" className="m-link" href="https://www.instagram.com/">Instagram</a>
          </li>
          <li>
            <a className="m-link" href="https://letterboxd.com/">Letterboxd</a>
          </li>
          <li>
            <a data-8b-placeholder="social" className="m-link" href="https://vimeo.com/">Vimeo</a>
          </li>
        </ul>
        <p>© 2026 Cut Short Festival · Glasgow · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
      </div>
    </footer>
  );
}
