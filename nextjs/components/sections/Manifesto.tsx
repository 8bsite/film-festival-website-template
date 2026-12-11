/** manifesto: a two-sentence statement lit word by word, a portrait and two short paragraphs signed by the festival director (animation: scene:manifesto) */
export default function Manifesto() {
  return (
    <section id="manifesto" className="mf wrap" data-8b-section="manifesto">
      <div className="mf__grid">
        <p className="mf__note m-text-3">[Every November since 2013]</p>
        <p className="mf__statement m-text-5" data-8b-split="words">We programme films the way you tell a secret: quickly, in the dark, to a room that leans in. Twenty minutes is enough to break a heart, start an argument or change a mind.</p>
      </div>
      <div className="mf__aside">
        <figure className="mf__photo">
          <img src="https://images.unsplash.com/photo-1637059880830-59a90102de77?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8cG9ydHJhaXQlMjBtYW4lMjBzaGFkb3clMjBkcmFtYXRpY3xlbnwxfDF8fHwxNzkxNDY2NzUzfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=250&q=60" alt="Ruaridh Bell, the festival director, looking up in the dark" width="1600" height="2133" loading="lazy" />
        </figure>
        <div className="mf__copy">
          <p className="m-text">Cut Short began as one night in a borrowed church hall with a bedsheet for a screen. Fourteen years on it fills three cinemas, but the rule hasn't changed: nothing over twenty minutes, and every film gets a full house.</p>
          <p className="m-text mf__sign">
            <span className="m-text-6">Ruaridh Bell</span>
            <span className="m-text-3">Festival director</span>
          </p>
        </div>
        <div className="mf__copy">
          <p className="m-text">We watch every submission to its last frame. What reaches the screen is the work that made us forget to check the time.</p>
          {" "}
          <a className="m-link m-text-3" href="#submit">How films are chosen</a>
        </div>
      </div>
    </section>
  );
}
