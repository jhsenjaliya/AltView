# AltView website

A static GitHub Pages site introducing the AltView Chrome extension.

The comparisons use real desktop screenshots at 1600 × 950. Each example holds the page and viewport constant across layout settings.

| Example | Captured states |
| --- | --- |
| [How solar panels work](https://www.google.com/search?q=how+solar+panels+work&hl=en) | Stacked, AI Overview right, AI Overview left |
| [Why do cats purr?](https://www.google.com/search?q=why+do+cats+purr&hl=en) | Stacked, AI Overview right, People also ask in a Tools dropdown |
| [Marie Curie](https://www.google.com/search?q=Marie+Curie&hl=en) | Stacked and AI Overview right, both with the native biography cards |
| [Reddit home feed](https://www.reddit.com/) | Reddit default and custom AltView layout (widened feed with sidebar moved into right margin) |

The before-and-after slider uses locally hosted [JuxtaposeJS 1.2.5](https://github.com/NUKnightLab/juxtapose) from Northwestern University Knight Lab. The upstream JavaScript and CSS are unmodified. See the [MPL 2.0 license](vendor/juxtapose/LICENSE).

Serve the repository root locally with `python3 -m http.server 8000` and open `http://localhost:8000`.

GitHub Pages publishes the root of `main`. The site uses relative asset paths so it can also be served below a URL prefix.
