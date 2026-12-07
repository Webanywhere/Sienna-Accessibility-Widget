# 👩‍🦽 Sienna: Accessibility Widget for Websites

![Banner Image](banner.png)

[![GitHub license](https://img.shields.io/github/license/Webanywhere/Sienna-Accessibility-Widget)](https://github.com/Webanywhere/Sienna-Accessibility-Widget/blob/master/LICENSE)
[![GitHub issues](https://img.shields.io/github/issues/Webanywhere/Sienna-Accessibility-Widget)](https://github.com/Webanywhere/Sienna-Accessibility-Widget/issues)

Sienna: accessibility widget for websites. easy to install, just copy and paste the plugin. Fast performance with lightweight plugin (~30kb).

Install this package from [this repository](https://github.com/Webanywhere/Sienna-Accessibility-Widget).

## 🎉 Getting Started
[View Demo](https://accessibility-widget.pages.dev)

## 📦 Install from this repository

npm, Yarn, and pnpm can depend on this Git repo directly. The `prepare` script builds `dist/` during install, so leave install scripts enabled.

```bash
npm install git+https://github.com/Webanywhere/Sienna-Accessibility-Widget.git
```

```json
{
  "dependencies": {
    "sienna-accessibility": "git+https://github.com/Webanywhere/Sienna-Accessibility-Widget.git"
  }
}
```

Pin a branch, tag, or commit with a `#` suffix:

```json
"sienna-accessibility": "git+https://github.com/Webanywhere/Sienna-Accessibility-Widget.git#master"
```

## 🔌 Embed

The widget draws its own button and menu when the script loads.

### Script tag

Load the build from this repository:

```html
<script
  src="https://cdn.jsdelivr.net/gh/Webanywhere/Sienna-Accessibility-Widget@master/dist/sienna-accessibility.umd.js"
  defer
></script>
```

`dist/` is part of the repository, so that URL keeps working after you push. Change `@master` to a commit SHA when you want a fixed build.

After `npm install`, the same file is at `node_modules/sienna-accessibility/dist/sienna-accessibility.umd.js`. Copy it onto your site or serve it from there. The dyslexia font is loaded from a `fonts` folder next to that script, so copy `dist/fonts` with it:

```html
<script src="/vendor/sienna-accessibility.umd.js" defer></script>
```

Optional attributes on that script tag:

```html
<script
  src="https://cdn.jsdelivr.net/gh/Webanywhere/Sienna-Accessibility-Widget@master/dist/sienna-accessibility.umd.js"
  data-asw-lang="en"
  data-asw-position="bottom-right"
  data-asw-offset="20,24"
  defer
></script>
```

| Attribute | Default | Values |
| --- | --- | --- |
| `data-asw-lang` | the page `lang`, then the browser language | a language code such as `en` or `fr` |
| `data-asw-position` | `bottom-left` | `bottom-left`, `bottom-right`, `bottom-center`, `top-left`, `top-right`, `top-center`, `center-left`, `center-right` |
| `data-asw-offset` | `20,20` | horizontal and vertical pixels, for example `20,24` |

### Bundler or Node

```js
import "sienna-accessibility";
```

`require("sienna-accessibility")` loads the same widget. Importing it is enough; the script mounts the button on the page. Script-tag `data-asw-*` options apply to the classic script embed above. In a bundled app, set `<html lang="...">` for the language.

## 🚀 Features

✅ **Multilingual Support**: Supports multiple languages to ensure a seamless user experience for all users.

✅ **Dyslexia Font**:  Dyslexia font to make reading easier for dyslexic users.

✅ **Adjustable Font Size and Highlighting Text**: Users can easily adjust the font size and highlight text to their liking, making it easier to read content.

✅ **Color Adjustments, Contrast, Saturation, and Monochrome**: Allows users to customize the color scheme of your website, making it easier for them to read and navigate.

✅ **Reading Guide, Stop Animations, and Big Cursor**: Helpful tools like a reading guide, the ability to stop animations, and a big cursor to make browsing your website easier for users with visual impairments.

## 📌 TODO

- Accessibility Profiles
- Screen Reader
- Voice Navigation
- Position of Button
- Inject Icon in code
- Support More Languages

## 🤝 Contributing
We welcome contributions from anyone who is interested in improving this. If you would like to contribute, please fork the repository and submit a pull request. ❤️

## 🎓 License
Sienna is released under the MIT License