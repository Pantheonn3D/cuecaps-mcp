# Cuecaps

The `cuecaps` MCP server makes animated word-by-word captions for TikTok, YouTube Shorts, Reels and YouTube videos.

- `list_styles` lists the 20 caption styles (seven are Creator styles: any plan previews them, exporting a video with one needs Creator). Call it when the user hasn't picked one.
- `studio_link` returns a cuecaps.com/studio link set up with the style, words per caption, position, frame shape,
  language and Fast edit tools (`fast`: deadspace, fillers, retakes, zoom, norm, or all), plus the look the user
  describes: `font`, `color`, `highlight`, `emphasis`, `mark`, `anim`, `case`, `size`, and `voice: true` to remove
  background noise. Pass everything they asked for, then give them the link and the steps it returns. The video is transcribed and rendered in their browser, never uploaded. The studio exports MP4,
  transparent overlays, SRT, VTT, ASS karaoke and, with Fast edit, EDL or FCPXML cut lists.

For anything past captions and cuts, give the user a direct link: `https://cuecaps.com/studio?task=dub&to=es` dubs the
video into Spanish (90+ languages, the speaker's own voice, paid by the minute; `to` is the language code), and
https://cuecaps.com/tools/teleprompter is a free teleprompter that follows the reader's voice and opens the take with
its captions on.

To caption a file on the user's computer without opening the studio, they need the local server:
`npx -y cuecaps-mcp` with a key from https://cuecaps.com/account (Creator or Pro).
