// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:opening
  motionKit.scene("opening", () => {
    const section = document.getElementById("opening"), stage = section.querySelector(".op__stage"), win = section.querySelector(".op-window");
    motionKit.measure(() => {
      const s = stage.getBoundingClientRect(), w = win.getBoundingClientRect();
      motionKit.set(win, { "--opening-top": `${s.top - w.top}px`, "--opening-right": `${w.right - s.right}px`, "--opening-bottom": `${w.bottom - s.bottom}px`, "--opening-left": `${s.left - w.left}px` });
    });
  });

  // scene-script:strands
  motionKit.scene("strands", () => {
    const copy = (element, deep, attrs = {}) => { const el = element.cloneNode(deep); for (const [k, v] of Object.entries(attrs)) v == null ? el.removeAttribute(k) : el.setAttribute(k, v); return el; };
    document.querySelectorAll("#strands .st__list > .st__item > .st__cut").forEach((parent, i) => parent.append(copy(parent.querySelector(":scope > span:nth-of-type(1)"), true, { "class": "st__name st__low", "aria-hidden": "true", "style": null })));
  });

  // scene-script:premiere
  motionKit.scene("premiere", () => {
    const section = document.getElementById("premiere"), frame = section.querySelector(".pr__frame"), [first, second] = section.querySelectorAll(".pr__word");
    motionKit.measure(() => {
      const box = motionKit.box(frame), word = motionKit.box(first), other = motionKit.box(second);
      const pillWidth = Math.min(box.w * 0.22, 230), pillHeight = Math.min(pillWidth * 0.46, box.h * 0.5), centre = box.x + box.w / 2;
      motionKit.set(frame, { "--premiere-pill-x": `${(box.w - pillWidth) / 2}px`, "--premiere-pill-y": `${(box.h - pillHeight) / 2}px` });
      motionKit.set(first, { "--premiere-travel": `${Math.max(0, centre - pillWidth / 2 - 18 - (word.x + word.w))}px` });
      motionKit.set(second, { "--premiere-travel": `${Math.min(0, centre + pillWidth / 2 + 18 - other.x)}px` });
    });
  });

  // scene-script:venues
  motionKit.scene("venues", () => {
    { const stage = document.querySelector("#venues .vn__stage"), room = document.createElement('div'), space = document.createElement('div'); room.className = "vn-stage-room"; space.className = "vn-stage-room-space"; space.setAttribute('aria-hidden', 'true'); stage.before(room); room.append(stage, space);
      const track = stage.querySelector(".vn__track");
      motionKit.measure(() => motionKit.set(room, { "--venues-travel": `${Math.max(0, track.scrollWidth - document.documentElement.clientWidth)}px` })); }
  });
}
