# everosenthal.com

Eve's homepage. Plain HTML, CSS and JavaScript — no framework, no build step, no dependencies.

## Run it

```sh
cd www
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Files

| File | Contents |
| --- | --- |
| `index.html` | The whole page: hero, Neon Nebula, things I like, photos, footer |
| `styles.css` | The confetti design system (and the dark tokens borrowed from the game) |
| `main.js` | The photo lightbox |
| `birthday.js` | The "Happy Birthday" celebration that covers the page every July 21st (the visitor's local date) until it is clicked. Add `?birthday` to the URL to see it on any other day |
| `photos/` | Generated 1600px photos, plus 640px thumbnails in `photos/thumb/` |
| `img/neon-nebula.png` | Generated 900px screenshot of the game's title screen |

Everything under `photos/` and `img/` is generated. Do not edit those by hand.

The only external assets are the Fredoka + Nunito + Orbitron webfonts from Google Fonts; without a
network connection the page still works and falls back to system fonts.

## Adding a photo

1. Drop the original into `../photos/` with a descriptive filename (`in_kayak.jpeg`).
2. Run `bash ../tools/build-photos.sh` — it writes the 1600px and 640px copies into `www/`.
3. Copy an existing `<button class="polaroid">` block in `index.html`, and update the `data-full`,
   `data-caption`, `src`, `alt`, and the caption text. The `width`/`height` attributes should match
   the generated thumbnail (`sips -g pixelWidth -g pixelHeight photos/thumb/<name>.jpeg`) so the
   layout doesn't jump while images load.

The lightbox picks up every `.polaroid` on the page automatically — there is no list to update.
