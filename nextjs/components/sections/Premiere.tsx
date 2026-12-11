/** premiere: opening night as a pinned screen: a small pill of a still widens to the full frame while the words Opening and Night travel to the edges, then the film's details (animation: scene:premiere) */
export default function Premiere() {
  return (
    <section id="premiere" className="pr" data-8b-section="premiere">
      <div className="pr__stage wrap">
        <div className="pr__screen">
          <h2 className="pr__title"><span className="pr__word pr__word--a">Opening</span> <span className="pr__word pr__word--b">Night</span></h2>
          <figure className="pr__frame">
            <img src="https://images.unsplash.com/photo-1764016888040-727244f8db7d?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8d29tYW4lMjByZWQlMjBsaWdodCUyMGNpbmVtYXRpYyUyMHBvcnRyYWl0fGVufDF8MHx8fDE3OTE0NjY3MTZ8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=60" alt="A woman looks up into red stage light, a still from Red Hour" width="1600" height="1067" loading="lazy" />
          </figure>
        </div>
        <div className="pr__info">
          <p className="pr__when m-text-3">[Tue 11 Nov · 19:30 · The Grand Hall]</p>
          <div className="pr__film">
            <p className="m-text-6">Red Hour</p>
            <p className="m-text">Dir. Amaya Ortiz · UK, Spain · 17 min. A lighting technician spends the hour before a premiere searching the theatre for the star who has stopped answering. Followed by a conversation with the director and the festival party until late.</p>
          </div>
          {" "}
          <a className="m-btn" href="#passes">
            <span className="m-btn__label">Book opening night</span>
          </a>
        </div>
      </div>
    </section>
  );
}
