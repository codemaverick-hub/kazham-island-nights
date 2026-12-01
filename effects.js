// Default effect layout for studio.html. It loads for the Nanaa Mihgo art and clips
// (any image or clip whose name matches "match") until you place your own effects with E;
// your saved per-image layout always wins. "Clear" in the panel goes back to an empty layout,
// and deleting the saved layout (localStorage key "kz-fx:<name>") brings these defaults back.
//
// Positions are fractions of art/nanaa-hut.png (1672x941; the web copy nanaa-hut.jpg is the same).
// emit: t = steam | flame | glow, s = size, a = strength (1 = normal).
// No rain (clear dusk) and no steam (her coconut drink is cold). "Embers" are drawn as fireflies.
window.DEFAULT_FX = {
  match: /nanaa-/i,
  aspect: 1672 / 941,
  focusX: .2,   // crop focus when the screen is narrower than the art (phones): 0 = left edge, .5 = centre
  fx: {
    emit: [
      { t: "flame", x: .971, y: .452, s: .9, a: .9 },   // torch post, right (front)
      { t: "glow",  x: .971, y: .450, s: 1.1, a: .7 },
      { t: "flame", x: .911, y: .551, s: .7, a: .8 },   // torch post, left
      { t: "glow",  x: .911, y: .548, s: .9, a: .6 },
      { t: "glow",  x: .480, y: .090, s: .6, a: .55 },  // paper lantern under the eaves
      { t: "glow",  x: .525, y: .072, s: .6, a: .55 },  // paper lantern under the eaves
      { t: "glow",  x: .911, y: .070, s: .45, a: .3 },  // rising moon
    ],
    rain: [],
  },
  settings: { dust: 18, embers: 30, snow: 0 },
  // Yuhtunga Rainforest albums: the studio adds 80 more fireflies and a soft green-turquoise glow from above.
  metal: { settings: { dust: 12, embers: 30 }, glow: .85 },
  dreams: { settings: { dust: 12, embers: 50 }, glow: .8 },
};
