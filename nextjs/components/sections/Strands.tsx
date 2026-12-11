/** strands: a panel with the eight programme strands as large names with their days in brackets (animation: scene:strands) */
export default function Strands() {
  return (
    <section id="strands" className="st wrap" data-8b-section="strands">
      <div className="st__panel m-surface">
        <div className="st__head">
          <h2 className="st__title m-text-3">Strands</h2>
          <p className="st__lead m-text-2">Eight ways into the programme, one rule for all of them: nothing over twenty minutes.</p>
          <p className="st__note m-text-3">[Pick a night, or all of them]</p>
        </div>
        <ul className="st__list" data-8b-items=":scope > .st__item" data-8b-fixed="8">
          <li className="st__item">
            <span className="st__cut">
              <span className="st__name">International Competition</span>
            </span>
            <span className="st__days m-text-3">[Tue–Sun]</span>
          </li>
          <li className="st__item">
            <span className="st__cut">
              <span className="st__name">Scottish Shorts</span>
            </span>
            <span className="st__days m-text-3">[Wed, Fri]</span>
          </li>
          <li className="st__item">
            <span className="st__cut">
              <span className="st__name">Animation</span>
            </span>
            <span className="st__days m-text-3">[Thu, Sun]</span>
          </li>
          <li className="st__item">
            <span className="st__cut">
              <span className="st__name">Documentary</span>
            </span>
            <span className="st__days m-text-3">[Wed–Sat]</span>
          </li>
          <li className="st__item">
            <span className="st__cut">
              <span className="st__name">After Dark</span>
            </span>
            <span className="st__days m-text-3">[Fri, Sat · 23:00]</span>
          </li>
          <li className="st__item">
            <span className="st__cut">
              <span className="st__name">First Films</span>
            </span>
            <span className="st__days m-text-3">[Sun]</span>
          </li>
          <li className="st__item">
            <span className="st__cut">
              <span className="st__name">Music Video</span>
            </span>
            <span className="st__days m-text-3">[Sat]</span>
          </li>
          <li className="st__item">
            <span className="st__cut">
              <span className="st__name">Rescued Reels</span>
            </span>
            <span className="st__days m-text-3">[Sun matinee]</span>
          </li>
        </ul>
      </div>
    </section>
  );
}
