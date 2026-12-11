import type { CSSProperties } from 'react';
import OffSection from '@/components/ui/OffSection';

/** opening: two screens: the festival name with a film still showing through the second word, an info row and a pass button; then the still full screen with a statement and a submissions card (animation: scene:opening) */
export default function Opening() {
  return (
    <OffSection id="opening" className="op" data-8b-section="opening">
      <div className="op__stage">
        <div className="op__first">
          <h1 className="op__title m-text-7" style={{ '--len': "9" } as CSSProperties}><span className="op-cut"><span className="op-cut__in">Cut</span></span> <span className="op-window"><span className="op-window__in"><img className="op-window__film" src="https://images.unsplash.com/photo-1570392428579-082dfb1c4d66?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8bWFuJTIwb3JhbmdlJTIwbGlnaHQlMjBzbW9rZSUyMGRhcmt8ZW58MXwwfHx8MTc5MTQ2NjcxN3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=60" alt="" width="1600" height="1068" fetchPriority="high" /><span className="op-window__word">Short</span></span></span></h1>
          <div className="op__info">
            <p className="op__where m-text-3">
              <span>Glasgow</span>
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <path d="M2 8h11M9 4l4 4-4 4" />
              </svg>
              <span>11–17 Nov 2026</span>
            </p>
            <ul className="op__strands m-text-3" aria-label="Strands">
              <li>International Competition</li>
              <li>Scottish Shorts</li>
              <li>Animation</li>
              <li>Documentary</li>
              <li>After Dark</li>
            </ul>
            <div className="op__intro">
              <p className="m-text-2">An international festival of films under twenty minutes: seven nights in three Glasgow cinemas, forty-two films in competition.</p>
              <p className="m-text">We open the doors to stories that know when to stop, from first-time filmmakers and old hands alike.</p>
              <div className="op__actions">
                <a className="m-btn" href="#passes">
                  <span className="m-btn__label">Get a festival pass</span>
                </a>
                {" "}
                <a className="m-link m-text-3" href="#selection">See the programme</a>
              </div>
            </div>
            <p className="op__edition m-text-3">[14th edition]</p>
          </div>
        </div>
      </div>
      <div className="op__second">
        <img className="op__film" src="https://images.unsplash.com/photo-1570392428579-082dfb1c4d66?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8bWFuJTIwb3JhbmdlJTIwbGlnaHQlMjBzbW9rZSUyMGRhcmt8ZW58MXwwfHx8MTc5MTQ2NjcxN3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=60" alt="A figure half hidden in a cloud of orange smoke, lit like a film still" width="1600" height="1068" />
        {" "}
        <div className="op__second-inner">
          <p className="op__statement m-text-5">Every film here ends a moment before you are ready for it to.</p>
          <aside className="op__card" aria-label="Submissions">
            <div className="op__card-title">
              <p className="m-text-3">[Submissions for 2027]</p>
              <p className="m-text-6">Made something under twenty minutes?</p>
            </div>
            {" "}
            <a className="m-icon" href="#submit" aria-label="How to submit a film">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h13M13 6l6 6-6 6" />
              </svg>
            </a>
            {" "}
            <p className="m-text">Entries open on 1 March. Every film is watched to its last frame by two programmers.</p>
          </aside>
        </div>
      </div>
    </OffSection>
  );
}
