/** submit: call for entries: statement, rules, a Submit button, a photo and three numbered steps with dates */
export default function Submit() {
  return (
    <section id="submit" className="sb wrap" data-8b-section="submit">
      <div className="sb__grid">
        <div className="sb__lead">
          <h2 className="sb__title m-text-5" data-8b-motion="cut" data-8b-enter="90%">Made something under twenty minutes? Send it to us.</h2>
          <p className="m-text">Fiction, documentary, animation and everything in between, finished after 1 January 2026. Entry is free for students and first-time filmmakers.</p>
          {" "}
          <a data-8b-placeholder="email" className="m-btn" href="mailto:films@cutshort.example?subject=Film%20submission">
            <span className="m-btn__label">Submit a film</span>
          </a>
        </div>
        <figure className="sb__photo" data-8b-motion="gate">
          <img src="https://images.unsplash.com/photo-1605501492805-f5699f0718d5?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8ZmlsbSUyMGNyZXclMjBjYW1lcmElMjBzZXQlMjBuaWdodHxlbnwxfDB8fHwxNzkxNDY2NzU1fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=680&q=60" alt="A small film crew in silhouette, filming under red light" width="1600" height="1067" loading="lazy" />
        </figure>
      </div>
      <ol className="sb__steps" data-8b-items=":scope > .sb__step">
        <li className="sb__step ruled" data-8b-motion="rule" data-8b-enter="95%">
          <p className="sb__num m-text-3">Step 1 · by 1 August</p>
          <h3 className="m-text-6">Send a private link</h3>
          <p className="m-text">A password-protected link, one still and a two-line synopsis. English subtitles for any other language.</p>
        </li>
        <li className="sb__step ruled" data-8b-motion="rule" data-8b-enter="95%">
          <p className="sb__num m-text-3">Step 2 · August</p>
          <h3 className="m-text-6">Watched to the last frame</h3>
          <p className="m-text">Two programmers watch every film from the first second to the end credits. Nobody skips to the middle.</p>
        </li>
        <li className="sb__step ruled" data-8b-motion="rule" data-8b-enter="95%">
          <p className="sb__num m-text-3">Step 3 · by 15 September</p>
          <h3 className="m-text-6">Hear back from us</h3>
          <p className="m-text">Everyone gets an answer. Selected filmmakers get a pass, two nights in Glasgow and a seat at the awards.</p>
        </li>
      </ol>
    </section>
  );
}
