// Background clip sequence for studio.html. It plays top to bottom, then starts over.
// "repeat" = how many times that clip plays before moving on (each loop is 5 s).
// Clips that don't exist yet are skipped. You can also drop several clips on the page at once.
// Seconds of crossfade between clips, to hide small mismatches at the joins (0 = hard cut).
// Check the joins with:  python check-clips.py
//
// No Kling loop yet (credits renew ~2026-12-20; ask the user before spending). Until then the
// list is empty and skins.js shows the still art/nanaa-hut.jpg with a slow "breathing" zoom.
// When the loop exists, uncomment it: it replaces the still automatically.
window.CLIP_XFADE = 0.4;
window.CLIPS = [
  // { src: "art/nanaa-hut-loop.mp4", repeat: 1 },   // pose A: swaying in the hammock, coconut cup in hand
  // Optional later: a second pose and the two transitions (prompts in ART-PROMPTS.md).
  // { src: "art/nanaa-a-to-b.mp4",      repeat: 1 },
  // { src: "art/nanaa-pose-b-loop.mp4", repeat: 3 },
  // { src: "art/nanaa-b-to-a.mp4",      repeat: 1 },
];
