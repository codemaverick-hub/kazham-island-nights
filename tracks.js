// Albums for studio.html. Pick one from the "Album" menu on the page.
// Local files (optional): tracks/<album>/<NN Title>.mp3. Each song plays its MP3 when the file is there, else streams from Suno.
// Order = the order the songs were made (track 1 first). Side A = take 1, Side B = take 2.
window.ALBUMS = {
  "Kazham Island Lofi (Side A)": [
    "01 Hammock Over the Lagoon.mp3",
    "02 Pineapple Moon.mp3",
    "03 Torchlight on the Boardwalk.mp3",
    "04 Fireflies and Fishing Boats.mp3",
    "05 The Cat Burglar Naps.mp3",
    "06 Airship at Dusk.mp3",
    "07 Thatch Roof Rain.mp3",
    "08 Coconut Cup Sunset.mp3",
    "09 Diamond Card Trick.mp3",
    "10 Home Village Lullaby.mp3",
  ],
  "Kazham Island Lofi (Side B)": [
    "01 Hammock Over the Lagoon.mp3",
    "02 Pineapple Moon.mp3",
    "03 Torchlight on the Boardwalk.mp3",
    "04 Fireflies and Fishing Boats.mp3",
    "05 The Cat Burglar Naps.mp3",
    "06 Airship at Dusk.mp3",
    "07 Thatch Roof Rain.mp3",
    "08 Coconut Cup Sunset.mp3",
    "09 Diamond Card Trick.mp3",
    "10 Home Village Lullaby.mp3",
  ],
  "Yuhtunga Rainforest Ambient (Side A)": [
    "01 Canopy After Rain.mp3",
    "02 Mist Over the Ferns.mp3",
    "03 River Through the Jungle.mp3",
    "04 Night of a Thousand Frogs.mp3",
    "05 Glowworm Hollow.mp3",
    "06 Ancient Ruins in the Green.mp3",
    "07 Thunder Beyond the Ridge.mp3",
    "08 Orchid Dew.mp3",
    "09 Paths of the Hunters.mp3",
    "10 Sleep Under the Leaves.mp3",
  ],
  "Yuhtunga Rainforest Ambient (Side B)": [
    "01 Canopy After Rain.mp3",
    "02 Mist Over the Ferns.mp3",
    "03 River Through the Jungle.mp3",
    "04 Night of a Thousand Frogs.mp3",
    "05 Glowworm Hollow.mp3",
    "06 Ancient Ruins in the Green.mp3",
    "07 Thunder Beyond the Ridge.mp3",
    "08 Orchid Dew.mp3",
    "09 Paths of the Hunters.mp3",
    "10 Sleep Under the Leaves.mp3",
  ],
};

window.TRACKS = [];

// Suno song ids (streamed through suno.com/embed/<id>; the songs stay private), in album order.
// sec = song length, used to move on to the next song (the embed sends no "ended" event).
window.SUNO = {
  "Kazham Island Lofi (Side A)": [
    { title: "Hammock Over the Lagoon", id: "7a910fc3-3c16-4aca-8955-b09f98490cbc", sec: 193 },
    { title: "Pineapple Moon", id: "cfe87ed5-f4f9-4d6a-87ed-4aff05ae76ac", sec: 188 },
    { title: "Torchlight on the Boardwalk", id: "6a8ce4b9-63e5-4254-a7b9-17c32385aafb", sec: 183 },
    { title: "Fireflies and Fishing Boats", id: "af97418d-89a1-4058-a00d-a9579f00a9fc", sec: 187 },
    { title: "The Cat Burglar Naps", id: "211dac92-cfa7-4a47-8639-4e4a073730dd", sec: 147 },
    { title: "Airship at Dusk", id: "bb931c4e-c8d8-4422-86e3-7cd117ecc2f2", sec: 202 },
    { title: "Thatch Roof Rain", id: "b8643f73-9316-4e1a-8dce-bc4944ee38d0", sec: 173 },
    { title: "Coconut Cup Sunset", id: "85b58aef-c139-4691-9316-9b7df92eba7e", sec: 169 },
    { title: "Diamond Card Trick", id: "438f3499-8585-41d9-bc0d-eb76cafb54d6", sec: 173 },
    { title: "Home Village Lullaby", id: "a85a8a33-4855-49f3-be97-a33e6a4a290e", sec: 185 },
  ],
  "Kazham Island Lofi (Side B)": [
    { title: "Hammock Over the Lagoon", id: "a2303197-3699-461d-812d-489b92c7172a", sec: 170 },
    { title: "Pineapple Moon", id: "bb34ce73-31e9-44f6-9e25-e0c7cac32328", sec: 195 },
    { title: "Torchlight on the Boardwalk", id: "e4bbcdd1-be47-40cc-af82-e3e785e57367", sec: 190 },
    { title: "Fireflies and Fishing Boats", id: "7166f112-fcce-4b32-a82d-9152fe7e2f9d", sec: 187 },
    { title: "The Cat Burglar Naps", id: "1667a103-e3c1-4a8b-96a4-3a42e183526f", sec: 140 },
    { title: "Airship at Dusk", id: "0827041b-9579-4b46-8e89-93e74602bbc1", sec: 205 },
    { title: "Thatch Roof Rain", id: "91f0a362-8e36-4798-8835-0e38b903901f", sec: 173 },
    { title: "Coconut Cup Sunset", id: "1945f9fc-4533-42c1-8821-d3fd1f69c4f9", sec: 172 },
    { title: "Diamond Card Trick", id: "64f25822-8764-42b4-90b6-db4d84aa84fb", sec: 182 },
    { title: "Home Village Lullaby", id: "df57dcfa-3113-4777-87cf-b577811584d7", sec: 192 },
  ],
  "Yuhtunga Rainforest Ambient (Side A)": [
    { title: "Canopy After Rain", id: "1664cac9-fd60-4ce6-9d7b-c7a9c73c49cb", sec: 224 },
    { title: "Mist Over the Ferns", id: "9a1dcf13-d1e0-4e2d-b77b-9717e80ea432", sec: 225 },
    { title: "River Through the Jungle", id: "fdcfc2c7-18d1-455e-be58-0af0429d3e6a", sec: 212 },
    { title: "Night of a Thousand Frogs", id: "53e9659b-193c-4008-96cf-eab227912ee7", sec: 248 },
    { title: "Glowworm Hollow", id: "98260cd7-30d6-4d7f-a200-091a3fe4f958", sec: 220 },
    { title: "Ancient Ruins in the Green", id: "c54ae8fa-b074-462a-ab62-c33e4923da7a", sec: 200 },
    { title: "Thunder Beyond the Ridge", id: "ca96d870-ea51-465e-8504-2b4e16bb743d", sec: 209 },
    { title: "Orchid Dew", id: "4b1af30e-c6f9-4b30-b018-66a0dfad9604", sec: 255 },
    { title: "Paths of the Hunters", id: "9f217603-1b83-42f3-b7a6-8f32fcd65993", sec: 235 },
    { title: "Sleep Under the Leaves", id: "15d97bfe-4805-419b-b517-80bcfc92bdf1", sec: 219 },
  ],
  "Yuhtunga Rainforest Ambient (Side B)": [
    { title: "Canopy After Rain", id: "ff34911e-7a6b-461b-8e36-a38e983e682d", sec: 215 },
    { title: "Mist Over the Ferns", id: "01c2ff46-b8a9-4aca-9069-add8ce02c47a", sec: 229 },
    { title: "River Through the Jungle", id: "af39954e-123e-4617-a44c-53b009be1309", sec: 138 },
    { title: "Night of a Thousand Frogs", id: "be0d2753-ece0-451e-96d8-df59b3a07fa9", sec: 233 },
    { title: "Glowworm Hollow", id: "1cfd509d-d67f-4a4f-b35a-91d93802db6f", sec: 214 },
    { title: "Ancient Ruins in the Green", id: "be61ce50-10db-456a-83f3-5a4ea2bb98be", sec: 209 },
    { title: "Thunder Beyond the Ridge", id: "b474541e-0015-419d-beb1-80a4b07e3423", sec: 220 },
    { title: "Orchid Dew", id: "273aed7e-1002-46cb-9b91-070eb2d4d806", sec: 218 },
    { title: "Paths of the Hunters", id: "9984e31d-9e02-489c-aff6-228e114e78e9", sec: 228 },
    { title: "Sleep Under the Leaves", id: "330adbd5-2faa-45d8-9ec2-4687ba6bf446", sec: 200 },
  ],
};

// Suno playlist ids, one per album (private). Checked 2026-12-01: each holds exactly its 10 songs.
window.SUNO_PLAYLISTS = {
  "Kazham Island Lofi (Side A)": "4643c440-ca0b-4fa3-8712-ae0425162249",
  "Kazham Island Lofi (Side B)": "52e493e6-efc0-429a-8851-872bd32a2412",
  "Yuhtunga Rainforest Ambient (Side A)": "fb491508-57bd-4ee5-b7a9-8f56c9f161c0",
  "Yuhtunga Rainforest Ambient (Side B)": "8477182d-bd56-4a1f-9439-324d931ded9c",
};
