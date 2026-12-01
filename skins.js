// Character skins for studio.html. The music and albums are the same for every skin.
// No URL parameter = the default skin. ?skin=<key> = another skin (none yet for Kazham).
//   still  = painted key art, shown with a slow "breathing" zoom when there are no clips
//   clips  = optional Kling clips (same format as clips.js); if set, they replace the still
//   fx     = default effect layout for the still (same format as effects.js); leave it out to use effects.js
// The default skin uses clips.js when it lists clips, otherwise its still.
window.SKINS = {
  default: { name: "Nanaa Mihgo", still: "art/nanaa-hut.jpg" },
};

// Pick the skin from ?skin=; add a small Character switch at the top of the panel when there are 2+ skins.
(() => {
  const params = new URLSearchParams(location.search);
  const key = window.SKINS[params.get("skin")] && params.get("skin") !== "default" ? params.get("skin") : "default";
  const skin = window.SKINS[key];
  window.SKIN = key;
  if (key !== "default" && skin.clips && skin.clips.length) window.CLIPS = skin.clips;
  else if (key !== "default" || !(window.CLIPS && window.CLIPS.length)) { window.CLIPS = []; window.SKIN_STILL = skin.still; }
  if (key !== "default" && skin.fx) window.DEFAULT_FX = skin.fx;
  const panel = document.querySelector(".panel");
  if (!panel || Object.keys(window.SKINS).length < 2) return;
  const row = document.createElement("div");
  row.className = "row"; row.style.marginBottom = "8px";
  const label = document.createElement("span"); label.textContent = "Character"; row.append(label);
  for (const k of Object.keys(window.SKINS)) {
    const b = document.createElement("button");
    b.textContent = window.SKINS[k].name;
    if (k === key) b.className = "on";
    b.onclick = () => {
      if (k === key) return;
      const p = new URLSearchParams(location.search);
      if (k === "default") p.delete("skin"); else p.set("skin", k);
      const q = p.toString();
      location.href = location.pathname + (q ? "?" + q : "") + location.hash;
    };
    row.append(b);
  }
  panel.prepend(row);
})();
