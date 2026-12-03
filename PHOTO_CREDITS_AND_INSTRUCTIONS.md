# Real Manchester photographs — website reference

This edition displays real photographs fetched over HTTPS from Wikimedia Commons. **The JPEG files themselves are NOT included in this ZIP. Internet access is needed for them to appear.** Original SVG placeholder illustrations remain in `media/` and are used as fallbacks for missing images.

To run: open `index.html` through VS Code Live Preview. Photos are already linked; no code changes are necessary for online display.

For offline use: open `PHOTO_SOURCES.html`, save each image to `media/` as `cathedral.jpeg`, `museum.jpeg`, etc., then change the `image` entries in `js/data.js` to local filenames; the hero image reference in `index.html`, `about.html` and `setupHero()` in `js/script.js` must similarly be changed to `media/manchester-skyline.jpeg` (and `manchester-skyline.jpeg` for the array).

## Attribution and source credits

Use these credits on your website, e.g. in a footer or a dedicated Credits section. **CC BY-SA licences also have share-alike requirements when you adapt the images.** Original Wikimedia Commons pages show complete licence conditions.

| Image | Photographer / creator | Licence | Source |
|---|---|---|---|
| Manchester Cathedral (`cathedral.jpeg`) | Poliphilo | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | [Original](https://commons.wikimedia.org/wiki/File:Manchester_Cathedral_from_South.JPG) |
| Science and Industry Museum (`museum.jpeg`) | Science Museum Group | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | [Original](https://commons.wikimedia.org/wiki/File:Science_and_Industry_Museum.jpg) |
| Heaton Park (`park.jpeg`) | Mike Peel | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | [Original](https://commons.wikimedia.org/wiki/File:Heaton_Park.jpg) |
| Manchester Art Gallery (`gallery.jpeg`) | Michael D Beckwith | [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/) | [Original](https://commons.wikimedia.org/wiki/File:Manchester_Art_Gallery_(49084345558).jpg) |
| John Rylands Library (`library.jpeg`) | Mike Peel | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) | [Original](https://commons.wikimedia.org/wiki/File:John_Rylands_Library_1.jpg) |
| Salford Quays (`quays.jpeg`) | Martin Sylvester | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) | [Original](https://commons.wikimedia.org/wiki/File:Salford_Quays,_Manchester_(8300577553).jpg) |
| Manchester skyline (`manchester-skyline.jpeg`) | LimeSpiked | [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) | [Original](https://commons.wikimedia.org/wiki/File:Manchester_Skyline_2025.jpg) |
