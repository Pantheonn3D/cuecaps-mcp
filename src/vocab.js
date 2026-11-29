// The studio-link vocabulary. This package is published on its own, so it holds copies of what the studio and the site
// define: STYLES is PRESET_NOTES in lib/presets.ts (look = its note; creator: a Creator style), LANGS and the aspects are in studio-src/10-core.js,
// FAST is FAST_TOOLS in studio-src/10-pure.js. test/vocab.test.mjs fails when a copy drifts.
export const STYLES = [
  { id: "bold", name: "Bold", look: "Montserrat in capitals with a black outline, up to three words at a time. The spoken word turns yellow with a quick spring and each caption pops in." },
  { id: "clean", name: "Clean", look: "TikTok Sans in normal case, one word at a time, with a soft shadow and no outline." },
  { id: "karaoke", name: "Karaoke", look: "Poppins, up to five words on two lines. A purple pill glides from word to word as each is spoken." },
  { id: "comic", name: "Comic", look: "Luckiest Guy in a white speech bubble, up to three words on two lines. The spoken word grows, and emphasised words turn red and wiggle." },
  { id: "tall", name: "Tall", look: "Anton drawn extra tall, one word at a time, slamming in from large." },
  { id: "editorial", name: "Editorial", look: "Instrument Serif with punctuation kept, up to six words on two lines. Each word fades up as it is spoken, in italics while it is being said." },
  { id: "boxed", name: "Boxed", look: "Archivo Black capitals on a white strip behind each line, sliding in from opposite sides. A red block marks the spoken word." },
  { id: "rounded", name: "Rounded", look: "Nunito words on white keys, up to three at a time. The spoken word's key lifts and turns green." },
  { id: "typewriter", name: "Typewriter", look: "Space Grotesk in green inside a terminal window. Letters appear one by one behind a blinking cursor as each word is spoken." },
  { id: "glow", name: "Glow", look: "Bricolage Grotesque with a breathing cyan glow, one word at a time, coming into focus from a blur." },
  { id: "minimal", name: "Minimal", look: "League Spartan in small, widely spaced lowercase, four words at a time. Only the spoken word is bright." },
  { id: "subtitle", name: "Subtitle", look: "TikTok Sans in sentence case on a dark box, up to eight words on two lines, fading in, like TV subtitles." },
  { id: "scribble", name: "Scribble", look: "Permanent Marker, three words at a time, leaning left and right. A pink loop is drawn around the spoken word." },
  { id: "spotlight", name: "Spotlight", look: "Montserrat capitals under a beam of light, with the keyword huge on its own line. The spoken word turns yellow, keywords take turns in green, red and blue, and an emoji pops up above them.", creator: true },
  { id: "hype", name: "Hype", look: "Bangers capitals, tilted and double outlined, two words at a time, slamming in. A starburst bursts behind the spoken word, keywords take turns in green, white and blue, and emoji pop up above.", creator: true },
  { id: "sweep", name: "Sweep", look: "Lilita One on a purple karaoke bar, up to five words on two lines. A ball bounces from word to word while color sweeps through each one, and emphasized words fill blue.", creator: true },
  { id: "neon", name: "Neon", look: "Kanit in hollow pink neon tubes inside a lit blue frame that flickers on. The spoken word turns yellow.", creator: true },
  { id: "retro", name: "Retro", look: "Titan One in capitals set on an arch, yellow fading to orange, on a striped 3D edge. Each caption spins in and the spoken word grows.", creator: true },
  { id: "stack", name: "Stack", look: "Bebas Neue, up to three words, each landing on its own line at one width to build a tower. The newest word is yellow.", creator: true },
  { id: "aurora", name: "Aurora", look: "Rubik with a band of green, blue, violet and pink drifting across the words as they are spoken. The spoken word lifts.", creator: true },
];
export const LANGS = [
  "auto", "en", "es", "pt", "fr", "de", "it", "nl", "da", "sv", "no", "fi", "pl",
  "tr", "ru", "uk", "ar", "hi", "id", "vi", "ja", "ko", "zh", "bn", "cs", "tl", "el", "he", "hu", "ms", "fa", "ro", "ta", "th", "ur",
];
export const ASPECTS = ["9:16", "1:1", "4:5", "16:9"];
export const POSITIONS = ["top", "middle", "bottom"];
// The Fast edit tools a studio link turns on once the words are found, in the studio's order.
export const FAST = ["deadspace", "fillers", "retakes", "zoom", "norm"];
export const OUTPUTS = ["mp4", "mov", "webm", "srt", "vtt"];
// The look a link sets on top of the style: FONTS in studio-src/10-core.js, and the names linkSettings in 10-pure.js
// reads for colors, how the spoken word is marked, the entrance animation and letter case.
export const FONTS = ["TikTok Sans", "Montserrat", "Poppins", "Inter", "Nunito", "Rubik", "Outfit", "Sora", "League Spartan", "Bricolage Grotesque", "Unbounded", "Kanit", "Space Grotesk", "Archivo Black", "Anton", "Bebas Neue", "Oswald", "Luckiest Guy", "Bangers", "Lilita One", "Titan One", "Permanent Marker", "Instrument Serif", "DM Serif Display"];
export const COLOR_NAMES = ["white", "black", "yellow", "gold", "orange", "red", "pink", "purple", "blue", "cyan", "green", "lime"];
export const MARKS = ["color", "box", "grow", "underline", "circle", "dim", "solo", "reveal", "none"];
export const ANIMS = ["pop", "punch", "bounce", "rise", "slide", "fade", "focus", "typewriter", "slam", "flicker", "spin", "none"];
export const CASES = ["upper", "lower", "as-spoken"];
// Export resolutions by short side in pixels, and the frame rates the studio offers.
export const RESOLUTIONS = { "720p": 720, "1080p": 1080, "1440p": 1440, "4k": 2160 };
export const FPS = [24, 25, 30, 50, 60];
