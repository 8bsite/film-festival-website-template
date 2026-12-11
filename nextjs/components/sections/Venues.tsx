import type { CSSProperties } from 'react';

/** venues: three cinemas as panels with photo, name, address and what plays there; a pinned row that slides sideways (demo: The Grand Hall, The Dome, Trongate Night Cinema) (animation: scene:venues) */
export default function Venues() {
  return (
    <section id="venues" className="vn" data-8b-section="venues">
      <div className="vn__stage">
        <div className="vn__head wrap">
          <h2 className="vn__title m-text-4" style={{ '--len': "6" } as CSSProperties} data-8b-motion="cut" data-8b-enter="90%">Venues</h2>
          <p className="vn__lead m-text-2">Seven nights, three rooms, all within a ten-minute walk of each other in the city centre.</p>
        </div>
        <ul className="vn__track" data-8b-items=":scope > .vn__panel">
          <li className="vn__panel">
            <figure className="vn__photo">
              <img src="https://images.unsplash.com/photo-1783503502938-de922b9c467d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8b2xkJTIwY2luZW1hJTIwcmVkJTIwc2VhdHMlMjBlbXB0eXxlbnwxfDB8fHwxNzkxNDY2NzQ5fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=650&q=60" alt="Rows of red velvet seats in a warmly lit auditorium" width="1600" height="1067" loading="lazy" />
            </figure>
            <div className="vn__text">
              <h3 className="m-text-6">The Grand Hall</h3>
              <p className="m-text-3">2 Example Street, G2 0ZZ</p>
              <p className="m-text">Opening and closing nights and the International Competition, in 640 red velvet seats under a painted ceiling.</p>
            </div>
          </li>
          <li className="vn__panel">
            <figure className="vn__photo">
              <img src="https://images.unsplash.com/photo-1714244467641-ff76306894a6?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTd8fGNpbmVtYSUyMGF1ZGllbmNlJTIwZGFyayUyMHNjcmVlbiUyMGxpZ2h0fGVufDF8MHx8fDE3OTE0NjY3NDd8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=650&q=60" alt="An audience sitting under a curved dome screen" width="1600" height="1067" loading="lazy" />
            </figure>
            <div className="vn__text">
              <h3 className="m-text-6">The Dome</h3>
              <p className="m-text-3">3 Example Street, G51 0ZZ</p>
              <p className="m-text">Animation and Rescued Reels on a curved screen that hangs right over your head.</p>
            </div>
          </li>
          <li className="vn__panel">
            <figure className="vn__photo">
              <img src="https://images.unsplash.com/photo-1627133805103-ce2d34ccdd37?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8Y2luZW1hJTIwYXVkaWVuY2UlMjBkYXJrJTIwc2NyZWVuJTIwbGlnaHR8ZW58MXwwfHx8MTc5MTQ2Njc0N3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=650&q=60" alt="A cinema front with its sign lit above the street at night" width="1600" height="1067" loading="lazy" />
            </figure>
            <div className="vn__text">
              <h3 className="m-text-6">Trongate Night Cinema</h3>
              <p className="m-text-3">4 Example Street, G1 0ZZ</p>
              <p className="m-text">After Dark, Music Video and the festival bar, which stays open until two in the morning.</p>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
