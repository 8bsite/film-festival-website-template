import type { CSSProperties } from 'react';

/** selection: four featured competition films, each with runtime, director, logline, screening slot and a still (demo: Last Orders at the Lucky Star, Whiteout, Hold Your Breath, The Long Way from Fintry) (animation: scene:selection) */
export default function Selection() {
  return (
    <section id="selection" className="sel wrap" data-8b-section="selection">
      <div className="sel__head">
        <h2 className="sel__title m-text-4" style={{ '--len': "14" } as CSSProperties} data-8b-motion="cut" data-8b-enter="90%">In competition</h2>
        <div className="sel__headnote">
          <p className="m-text-3">[Four of forty-two]</p>
          <p className="m-text">Forty-two films from twenty-six countries compete for the Cut Short Prize. These are four the selection committee still argues about.</p>
        </div>
      </div>
      <ol className="sel__list" data-8b-items=":scope > .sel__row">
        <li className="sel__row">
          <div className="sel__meta">
            <div className="sel__meta-top">
              <h3 className="m-text-6">Last Orders at the Lucky Star</h3>
              <p className="sel__runtime m-text-3">14 min</p>
            </div>
            <p className="sel__by m-text-3">Dir. Niamh Kearney · Ireland</p>
            <p className="sel__logline m-text">A night-shift waitress has one hour to decide whether the man at table six is the father who left.</p>
            <div className="sel__bar" aria-hidden="true">
              <span className="sel__fill" />
            </div>
            <p className="sel__when m-text-3">[Wed 12 Nov · 20:15 · The Grand Hall]</p>
          </div>
          <figure className="sel__frame">
            <img src="https://images.unsplash.com/photo-1775750219279-87ffff280d72?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8bmlnaHQlMjBkaW5lciUyMG5lb24lMjB3aW5kb3d8ZW58MXwwfHx8MTc5MTQ2NjcxOXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=840&q=60" alt="A roadside diner glowing under its neon sign at night" width="1600" height="1067" loading="lazy" />
          </figure>
        </li>
        <li className="sel__row">
          <div className="sel__meta">
            <div className="sel__meta-top">
              <h3 className="m-text-6">Whiteout</h3>
              <p className="sel__runtime m-text-3">9 min</p>
            </div>
            <p className="sel__by m-text-3">Dir. Jonas Aaltonen · Finland</p>
            <p className="sel__logline m-text">A ski patroller follows a line of footprints that stops in the middle of an empty field.</p>
            <div className="sel__bar" aria-hidden="true">
              <span className="sel__fill" />
            </div>
            <p className="sel__when m-text-3">[Thu 13 Nov · 18:00 · The Dome]</p>
          </div>
          <figure className="sel__frame">
            <img src="https://images.unsplash.com/photo-1733361749222-434ac367c652?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8ZmlndXJlJTIwcmVkJTIwY29hdCUyMHNub3clMjBmaWVsZHxlbnwxfDB8fHwxNzkxNDY2NzI0fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=840&q=60" alt="A small figure in a red jacket crossing a white snowfield" width="1600" height="1067" loading="lazy" />
          </figure>
        </li>
        <li className="sel__row">
          <div className="sel__meta">
            <div className="sel__meta-top">
              <h3 className="m-text-6">Hold Your Breath</h3>
              <p className="sel__runtime m-text-3">18 min</p>
            </div>
            <p className="sel__by m-text-3">Dir. Carmen Ruiz · Spain, Mexico</p>
            <p className="sel__logline m-text">Two sisters train for the free-diving record their mother never came back up from.</p>
            <div className="sel__bar" aria-hidden="true">
              <span className="sel__fill" />
            </div>
            <p className="sel__when m-text-3">[Fri 14 Nov · 21:00 · The Grand Hall]</p>
          </div>
          <figure className="sel__frame">
            <img src="https://images.unsplash.com/photo-1636924592256-0b917bc6c894?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8c3dpbW1lciUyMHBvb2wlMjBuaWdodCUyMGxpZ2h0fGVufDF8MHx8fDE3OTE0NjY3MjN8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=840&q=60" alt="Two hands reaching up through blue water towards the light" width="1600" height="1168" loading="lazy" />
          </figure>
        </li>
        <li className="sel__row">
          <div className="sel__meta">
            <div className="sel__meta-top">
              <h3 className="m-text-6">The Long Way from Fintry</h3>
              <p className="sel__runtime m-text-3">12 min</p>
            </div>
            <p className="sel__by m-text-3">Dir. Calum Reid · Scotland</p>
            <p className="sel__logline m-text">A driving instructor and his last pupil take the back road home one more time, in fog.</p>
            <div className="sel__bar" aria-hidden="true">
              <span className="sel__fill" />
            </div>
            <p className="sel__when m-text-3">[Sat 15 Nov · 16:30 · Trongate Night Cinema]</p>
          </div>
          <figure className="sel__frame">
            <img src="https://images.unsplash.com/photo-1668166893230-bab2db9e4343?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Y2FyJTIwaGVhZGxpZ2h0cyUyMGVtcHR5JTIwcm9hZCUyMG5pZ2h0fGVufDF8MHx8fDE3OTE0NjY3MjF8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=840&q=60" alt="A country road disappearing into fog under a single street light" width="1600" height="1067" loading="lazy" />
          </figure>
        </li>
      </ol>
    </section>
  );
}
