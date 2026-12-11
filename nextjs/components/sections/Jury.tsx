import type { CSSProperties } from 'react';

/** jury: four jurors as portraits with name, role and city, and a quote each; portraits develop from negative to positive (animation: scene:jury) */
export default function Jury() {
  return (
    <section id="jury" className="jr wrap" data-8b-section="jury">
      <div className="jr__head">
        <h2 className="jr__title m-text-4" style={{ '--len': "8" } as CSSProperties} data-8b-motion="cut" data-8b-enter="90%">The jury</h2>
        <p className="jr__lead m-text-2">Four people who make films for a living will watch all forty-two and give one prize: £5,000 and the closing-night slot.</p>
      </div>
      <ul className="jr__grid" data-8b-items=":scope > .jr__card">
        <li className="jr__card">
          <figure className="jr__photo">
            <img src="https://images.unsplash.com/photo-1636208640803-6a443f9676d4?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fHBvcnRyYWl0JTIwd29tYW4lMjBkYXJrJTIwYmFja2dyb3VuZCUyMGZpbG18ZW58MXwxfHx8MTc5MTQ2Njc1Mnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=300&q=60" alt="Saoirse Dunne, with long red hair, a hand at her temple" width="1600" height="2133" loading="lazy" />
          </figure>
          <p className="m-text-6">Saoirse Dunne</p>
          <p className="jr__role m-text-3">Editor · Dublin</p>
          <p className="jr__quote m-text">“I look for the cut nobody else would have dared to make.”</p>
        </li>
        <li className="jr__card">
          <figure className="jr__photo">
            <img src="https://images.unsplash.com/photo-1778050786388-2b30a3ac79cc?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8cG9ydHJhaXQlMjBtYW4lMjBzaGFkb3clMjBkcmFtYXRpY3xlbnwxfDF8fHwxNzkxNDY2NzUzfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=300&q=60" alt="Tomasz Wilk in black and white, looking up into a hard light" width="1600" height="2400" loading="lazy" />
          </figure>
          <p className="m-text-6">Tomasz Wilk</p>
          <p className="jr__role m-text-3">Cinematographer · Łódź</p>
          <p className="jr__quote m-text">“Light that tells me something the script forgot to.”</p>
        </li>
        <li className="jr__card">
          <figure className="jr__photo">
            <img src="https://images.unsplash.com/photo-1675726205553-4e348f24da2c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8cG9ydHJhaXQlMjB3b21hbiUyMGRhcmslMjBiYWNrZ3JvdW5kJTIwZmlsbXxlbnwxfDF8fHwxNzkxNDY2NzUyfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=300&q=60" alt="Leila Haddad in a dark shawl, looking straight into the camera" width="1600" height="2400" loading="lazy" />
          </figure>
          <p className="m-text-6">Leila Haddad</p>
          <p className="jr__role m-text-3">Director · Marseille</p>
          <p className="jr__quote m-text">“A first frame that dares me to look away, and I can’t.”</p>
        </li>
        <li className="jr__card">
          <figure className="jr__photo">
            <img src="https://images.unsplash.com/photo-1770896686915-140095250023?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8cG9ydHJhaXQlMjBtYW4lMjBzaGFkb3clMjBkcmFtYXRpY3xlbnwxfDF8fHwxNzkxNDY2NzUzfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=300&q=60" alt="Daniel Mensah standing in red light against a dark wall" width="1600" height="2137" loading="lazy" />
          </figure>
          <p className="m-text-6">Daniel Mensah</p>
          <p className="jr__role m-text-3">Programmer · Accra</p>
          <p className="jr__quote m-text">“An ending that arrives one second before I want it to.”</p>
        </li>
      </ul>
    </section>
  );
}
