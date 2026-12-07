import { injectToolCSS } from "../utils/cssGenerator";
import IToolConfig from "../types/IToolConfig";
import { ALL_ELEMENT_SELECTORS, TEXT_SELECTORS } from "../enum/Selectors";
import { pluginConfig } from "../globals/pluginConfig";

export const readableFontConfig: IToolConfig = {
    id: "readable-font",
    selector: `html`,
    childrenSelector: [...ALL_ELEMENT_SELECTORS, ...TEXT_SELECTORS],
    styles: {
        'font-family': '"OpenDyslexic3", "Comic Sans MS", Arial, Helvetica, sans-serif'
    }
}

function openDyslexicFace(): string {
    const base = pluginConfig.fontBase;
    return `@font-face {font-family: "OpenDyslexic3"; font-style: normal; font-weight: 400; font-display: swap; src: url("${base}OpenDyslexic3-Regular.woff") format("woff"), url("${base}OpenDyslexic3-Regular.ttf") format("truetype");}`;
}

export default function readableFont(enable=false) {
    injectToolCSS({
        ...readableFontConfig,
        css: openDyslexicFace(),
        enable
    })
}