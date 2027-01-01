// ==UserScript==
// @name         Tinygrail Magic 工具集
// @namespace
// @version      2.1.4
// @author
// @description  买入挂单金额与自动补单 / 竞拍查询 / 建塔补充 / 虚空道标 / 星光碎片
// @icon         https://tinygrail.com/favicon.ico
// @match        *://tinygrail.com/*
// @match        *://www.tinygrail.com/*
// @match        https://bgm.tv/*
// @match        https://bangumi.tv/*
// @match        https://www.bgm.tv/*
// @match        https://www.bangumi.tv/*
// @exclude      *://tinygrail.com/api/*
// @exclude      *://www.tinygrail.com/api/*
// @grant        GM_addStyle
// @grant        GM_addValueChangeListener
// @grant        GM_getValue
// @grant        GM_removeValueChangeListener
// @grant        GM_setValue
// @run-at       document-start
// ==/UserScript==

(t=>{if(typeof GM_addStyle=="function"){GM_addStyle(t);return}const o=document.createElement("style");o.textContent=t,document.head.append(o)})(` /*! tailwindcss v4.0.15 | MIT License | https://tailwindcss.com */@layer theme{.tinygrail-tools{--font-mono:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,"Liberation Mono","Courier New",monospace;--color-red-300:oklch(.808 .114 19.571);--color-red-400:oklch(.704 .191 22.216);--color-red-500:oklch(.637 .237 25.331);--color-red-600:oklch(.577 .245 27.325);--color-orange-500:oklch(.705 .213 47.604);--color-orange-600:oklch(.646 .222 41.116);--color-amber-50:oklch(.987 .022 95.277);--color-amber-300:oklch(.879 .169 91.605);--color-amber-400:oklch(.828 .189 84.429);--color-amber-500:oklch(.769 .188 70.08);--color-amber-600:oklch(.666 .179 58.318);--color-amber-800:oklch(.473 .137 46.201);--color-amber-950:oklch(.279 .077 45.635);--color-yellow-500:oklch(.795 .184 86.047);--color-yellow-600:oklch(.681 .162 75.834);--color-lime-500:oklch(.768 .233 130.85);--color-lime-600:oklch(.648 .2 131.684);--color-green-300:oklch(.871 .15 154.449);--color-green-500:oklch(.723 .219 149.579);--color-green-600:oklch(.627 .194 149.214);--color-emerald-300:oklch(.845 .143 164.978);--color-emerald-400:oklch(.765 .177 163.223);--color-emerald-500:oklch(.696 .17 162.48);--color-emerald-600:oklch(.596 .145 163.225);--color-teal-500:oklch(.704 .14 182.503);--color-teal-600:oklch(.6 .118 184.704);--color-cyan-500:oklch(.715 .143 215.221);--color-cyan-600:oklch(.609 .126 221.723);--color-sky-300:oklch(.828 .111 230.318);--color-sky-400:oklch(.746 .16 232.661);--color-sky-500:oklch(.685 .169 237.323);--color-sky-600:oklch(.588 .158 241.966);--color-blue-500:oklch(.623 .214 259.815);--color-blue-600:oklch(.546 .245 262.881);--color-indigo-500:oklch(.585 .233 277.117);--color-indigo-600:oklch(.511 .262 276.966);--color-violet-500:oklch(.606 .25 292.717);--color-violet-600:oklch(.541 .281 293.009);--color-purple-500:oklch(.627 .265 303.9);--color-purple-600:oklch(.558 .288 302.321);--color-fuchsia-500:oklch(.667 .295 322.15);--color-fuchsia-600:oklch(.591 .293 322.896);--color-pink-500:oklch(.656 .241 354.308);--color-pink-600:oklch(.592 .249 .584);--color-rose-500:oklch(.645 .246 16.439);--color-rose-600:oklch(.586 .253 17.585);--color-slate-400:oklch(.704 .04 256.788);--color-slate-600:oklch(.446 .043 257.281);--color-black:#000;--color-white:#fff;--spacing:.25rem;--container-lg:32rem;--container-2xl:42rem;--container-4xl:56rem;--container-5xl:64rem;--text-xs:.75rem;--text-xs--line-height:calc(1/.75);--text-sm:.875rem;--text-sm--line-height:calc(1.25/.875);--text-base:1rem;--text-base--line-height: 1.5 ;--text-lg:1.125rem;--text-lg--line-height:calc(1.75/1.125);--font-weight-normal:400;--font-weight-medium:500;--font-weight-semibold:600;--font-weight-bold:700;--leading-snug:1.375;--radius-xs:.125rem;--radius-md:calc(var(--radius) - 2px);--animate-spin:spin 1s linear infinite;--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4,0,.2,1)}
}
.tinygrail-tools{background-color:var(--background);color:var(--foreground);-webkit-tap-highlight-color:#0000;font-size:14px;line-height:1.5}
.tinygrail-tools *,.tinygrail-tools :after,.tinygrail-tools :before,.tinygrail-tools ::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}
.tinygrail-tools ::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}
.tinygrail-tools html,.tinygrail-tools :host{-webkit-text-size-adjust:100%;-moz-tab-size:4;tab-size:4;font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent;font-family:ui-sans-serif,system-ui,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;line-height:1.5}
.tinygrail-tools hr{height:0;color:inherit;border-top-width:1px}
.tinygrail-tools abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}
.tinygrail-tools h1,.tinygrail-tools h2,.tinygrail-tools h3,.tinygrail-tools h4,.tinygrail-tools h5,.tinygrail-tools h6{font-size:inherit;font-weight:inherit}
.tinygrail-tools a{color:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}
.tinygrail-tools b,.tinygrail-tools strong{font-weight:bolder}
.tinygrail-tools code,.tinygrail-tools kbd,.tinygrail-tools samp,.tinygrail-tools pre{font-feature-settings:normal;font-variation-settings:normal;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-size:1em}
.tinygrail-tools small{font-size:80%}
.tinygrail-tools sub,.tinygrail-tools sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}
.tinygrail-tools sub{bottom:-.25em}
.tinygrail-tools sup{top:-.5em}
.tinygrail-tools table{text-indent:0;border-color:inherit;border-collapse:collapse}
.tinygrail-tools :-moz-focusring{outline:auto}
.tinygrail-tools progress{vertical-align:baseline}
.tinygrail-tools summary{display:list-item}
.tinygrail-tools ol,.tinygrail-tools ul,.tinygrail-tools menu{list-style:none}
.tinygrail-tools img,.tinygrail-tools svg,.tinygrail-tools video,.tinygrail-tools canvas,.tinygrail-tools audio,.tinygrail-tools iframe,.tinygrail-tools embed,.tinygrail-tools object{vertical-align:middle;display:block}
.tinygrail-tools img,.tinygrail-tools video{max-width:100%;height:auto}
.tinygrail-tools button,.tinygrail-tools input,.tinygrail-tools select,.tinygrail-tools optgroup,.tinygrail-tools textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}
.tinygrail-tools ::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}
.tinygrail-tools :where(select:is([multiple],[size])) optgroup{font-weight:bolder}
.tinygrail-tools :where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}
.tinygrail-tools ::file-selector-button{margin-inline-end:4px}
.tinygrail-tools ::placeholder{opacity:1}
@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){.tinygrail-tools ::placeholder{color:color-mix(in oklab,currentColor 50%,transparent)}
}
.tinygrail-tools textarea{resize:vertical}
.tinygrail-tools ::-webkit-search-decoration{-webkit-appearance:none}
.tinygrail-tools ::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}
.tinygrail-tools ::-webkit-datetime-edit{display:inline-flex}
.tinygrail-tools ::-webkit-datetime-edit-fields-wrapper{padding:0}
.tinygrail-tools ::-webkit-datetime-edit{padding-block:0}
.tinygrail-tools ::-webkit-datetime-edit-year-field{padding-block:0}
.tinygrail-tools ::-webkit-datetime-edit-month-field{padding-block:0}
.tinygrail-tools ::-webkit-datetime-edit-day-field{padding-block:0}
.tinygrail-tools ::-webkit-datetime-edit-hour-field{padding-block:0}
.tinygrail-tools ::-webkit-datetime-edit-minute-field{padding-block:0}
.tinygrail-tools ::-webkit-datetime-edit-second-field{padding-block:0}
.tinygrail-tools ::-webkit-datetime-edit-millisecond-field{padding-block:0}
.tinygrail-tools ::-webkit-datetime-edit-meridiem-field{padding-block:0}
.tinygrail-tools :-moz-ui-invalid{box-shadow:none}
.tinygrail-tools button,.tinygrail-tools input:where([type=button],[type=reset],[type=submit]){-webkit-appearance:button;-moz-appearance:button;appearance:button}
.tinygrail-tools ::file-selector-button{-webkit-appearance:button;-moz-appearance:button;appearance:button}
.tinygrail-tools ::-webkit-inner-spin-button{height:auto}
.tinygrail-tools ::-webkit-outer-spin-button{height:auto}
.tinygrail-tools [hidden]:where(:not([hidden=until-found])){display:none!important}
.tinygrail-tools *{border-color:var(--border);outline-color:color-mix(in oklab,var(--ring)50%,transparent)}
.tinygrail-tools .pointer-events-none{pointer-events:none}
.tinygrail-tools .invisible{visibility:hidden}
.tinygrail-tools .visible{visibility:visible}
.tinygrail-tools .sr-only{clip:rect(0,0,0,0);white-space:nowrap;border-width:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}
.tinygrail-tools .not-sr-only{clip:auto;white-space:normal;width:auto;height:auto;margin:0;padding:0;position:static;overflow:visible}
.tinygrail-tools .absolute{position:absolute}
.tinygrail-tools .fixed{position:fixed}
.tinygrail-tools .relative{position:relative}
.tinygrail-tools .static{position:static}
.tinygrail-tools .sticky{position:sticky}
.tinygrail-tools .inset-0{inset:calc(var(--spacing)*0)}
.tinygrail-tools .inset-y-0{inset-block:calc(var(--spacing)*0)}
.tinygrail-tools .start-0{inset-inline-start:calc(var(--spacing)*0)}
.tinygrail-tools .-top-4{top:calc(var(--spacing)*-4)}
.tinygrail-tools .top-1\\/2{top:50%}
.tinygrail-tools .top-4{top:calc(var(--spacing)*4)}
.tinygrail-tools .top-\\[50\\%\\]{top:50%}
.tinygrail-tools .right-2{right:calc(var(--spacing)*2)}
.tinygrail-tools .right-4{right:calc(var(--spacing)*4)}
.tinygrail-tools .left-2\\.5{left:calc(var(--spacing)*2.5)}
.tinygrail-tools .left-\\[50\\%\\]{left:50%}
.tinygrail-tools .z-50{z-index:50}
.tinygrail-tools .z-100{z-index:100}
.tinygrail-tools .container{width:100%}
@media (width>=480px){.tinygrail-tools .container{max-width:480px}
}
@media (width>=40rem){.tinygrail-tools .container{max-width:40rem}
}
@media (width>=48rem){.tinygrail-tools .container{max-width:48rem}
}
@media (width>=64rem){.tinygrail-tools .container{max-width:64rem}
}
@media (width>=80rem){.tinygrail-tools .container{max-width:80rem}
}
@media (width>=96rem){.tinygrail-tools .container{max-width:96rem}
}
.tinygrail-tools .m-2{margin:calc(var(--spacing)*2)}
.tinygrail-tools .-mx-1{margin-inline:calc(var(--spacing)*-1)}
.tinygrail-tools .mx-2{margin-inline:calc(var(--spacing)*2)}
.tinygrail-tools .my-1{margin-block:calc(var(--spacing)*1)}
.tinygrail-tools .my-auto{margin-block:auto}
.tinygrail-tools .ms-3{margin-inline-start:calc(var(--spacing)*3)}
.tinygrail-tools .-me-px{margin-inline-end:-1px}
.tinygrail-tools .-mt-px{margin-top:-1px}
.tinygrail-tools .mt-0\\.5{margin-top:calc(var(--spacing)*.5)}
.tinygrail-tools .mt-1{margin-top:calc(var(--spacing)*1)}
.tinygrail-tools .mt-1\\.5{margin-top:calc(var(--spacing)*1.5)}
.tinygrail-tools .mt-2{margin-top:calc(var(--spacing)*2)}
.tinygrail-tools .mt-3{margin-top:calc(var(--spacing)*3)}
.tinygrail-tools .mt-4{margin-top:calc(var(--spacing)*4)}
.tinygrail-tools .mb-1{margin-bottom:calc(var(--spacing)*1)}
.tinygrail-tools .mb-2{margin-bottom:calc(var(--spacing)*2)}
.tinygrail-tools .mb-3{margin-bottom:calc(var(--spacing)*3)}
.tinygrail-tools .ml-1{margin-left:calc(var(--spacing)*1)}
.tinygrail-tools .ml-2{margin-left:calc(var(--spacing)*2)}
.tinygrail-tools .ml-4{margin-left:calc(var(--spacing)*4)}
.tinygrail-tools .ml-auto{margin-left:auto}
.tinygrail-tools .line-clamp-1{-webkit-line-clamp:1;-webkit-box-orient:vertical;display:-webkit-box;overflow:hidden}
.tinygrail-tools .block{display:block}
.tinygrail-tools .contents{display:contents}
.tinygrail-tools .flex{display:flex}
.tinygrail-tools .grid{display:grid}
.tinygrail-tools .hidden{display:none}
.tinygrail-tools .inline{display:inline}
.tinygrail-tools .inline-block{display:inline-block}
.tinygrail-tools .inline-flex{display:inline-flex}
.tinygrail-tools .inline-grid{display:inline-grid}
.tinygrail-tools .list-item{display:list-item}
.tinygrail-tools .aspect-square{aspect-ratio:1}
.tinygrail-tools .size-2{width:calc(var(--spacing)*2);height:calc(var(--spacing)*2)}
.tinygrail-tools .size-3{width:calc(var(--spacing)*3);height:calc(var(--spacing)*3)}
.tinygrail-tools .size-3\\.5{width:calc(var(--spacing)*3.5);height:calc(var(--spacing)*3.5)}
.tinygrail-tools .size-4{width:calc(var(--spacing)*4);height:calc(var(--spacing)*4)}
.tinygrail-tools .size-5{width:calc(var(--spacing)*5);height:calc(var(--spacing)*5)}
.tinygrail-tools .size-7{width:calc(var(--spacing)*7);height:calc(var(--spacing)*7)}
.tinygrail-tools .size-8{width:calc(var(--spacing)*8);height:calc(var(--spacing)*8)}
.tinygrail-tools .size-9{width:calc(var(--spacing)*9);height:calc(var(--spacing)*9)}
.tinygrail-tools .size-10{width:calc(var(--spacing)*10);height:calc(var(--spacing)*10)}
.tinygrail-tools .size-full{width:100%;height:100%}
.tinygrail-tools .h-0\\.5{height:calc(var(--spacing)*.5)}
.tinygrail-tools .h-1{height:calc(var(--spacing)*1)}
.tinygrail-tools .h-1\\/2{height:50%}
.tinygrail-tools .h-2{height:calc(var(--spacing)*2)}
.tinygrail-tools .h-3\\.5{height:calc(var(--spacing)*3.5)}
.tinygrail-tools .h-6{height:calc(var(--spacing)*6)}
.tinygrail-tools .h-7{height:calc(var(--spacing)*7)}
.tinygrail-tools .h-8{height:calc(var(--spacing)*8)}
.tinygrail-tools .h-9{height:calc(var(--spacing)*9)}
.tinygrail-tools .h-10{height:calc(var(--spacing)*10)}
.tinygrail-tools .h-32{height:calc(var(--spacing)*32)}
.tinygrail-tools .h-\\[1\\.15rem\\]{height:1.15rem}
.tinygrail-tools .h-\\[168px\\]{height:168px}
.tinygrail-tools .h-\\[calc\\(100\\%\\+2px\\)\\]{height:calc(100% + 2px)}
.tinygrail-tools .h-full{height:100%}
.tinygrail-tools .h-px{height:1px}
.tinygrail-tools .max-h-28{max-height:calc(var(--spacing)*28)}
.tinygrail-tools .max-h-36{max-height:calc(var(--spacing)*36)}
.tinygrail-tools .max-h-40{max-height:calc(var(--spacing)*40)}
.tinygrail-tools .max-h-72{max-height:calc(var(--spacing)*72)}
.tinygrail-tools .min-h-0{min-height:calc(var(--spacing)*0)}
.tinygrail-tools .w-0\\.5{width:calc(var(--spacing)*.5)}
.tinygrail-tools .w-3{width:calc(var(--spacing)*3)}
.tinygrail-tools .w-6{width:calc(var(--spacing)*6)}
.tinygrail-tools .w-8{width:calc(var(--spacing)*8)}
.tinygrail-tools .w-20{width:calc(var(--spacing)*20)}
.tinygrail-tools .w-24{width:calc(var(--spacing)*24)}
.tinygrail-tools .w-36{width:calc(var(--spacing)*36)}
.tinygrail-tools .w-40{width:calc(var(--spacing)*40)}
.tinygrail-tools .w-fit{width:fit-content}
.tinygrail-tools .w-full{width:100%}
.tinygrail-tools .max-w-\\[calc\\(100\\%-2rem\\)\\]{max-width:calc(100% - 2rem)}
.tinygrail-tools .min-w-0{min-width:calc(var(--spacing)*0)}
.tinygrail-tools .min-w-20{min-width:calc(var(--spacing)*20)}
.tinygrail-tools .min-w-\\[8rem\\]{min-width:8rem}
.tinygrail-tools .flex-1{flex:1}
.tinygrail-tools .shrink-0{flex-shrink:0}
.tinygrail-tools .grow{flex-grow:1}
.tinygrail-tools .origin-top{transform-origin:top}
.tinygrail-tools .-translate-x-1\\/2{--tw-translate-x: -50% ;translate:var(--tw-translate-x)var(--tw-translate-y)}
.tinygrail-tools .translate-x-\\[-50\\%\\]{--tw-translate-x:-50%;translate:var(--tw-translate-x)var(--tw-translate-y)}
.tinygrail-tools .-translate-y-1\\/2{--tw-translate-y: -50% ;translate:var(--tw-translate-x)var(--tw-translate-y)}
.tinygrail-tools .-translate-y-full{--tw-translate-y:-100%;translate:var(--tw-translate-x)var(--tw-translate-y)}
.tinygrail-tools .translate-y-\\[-50\\%\\]{--tw-translate-y:-50%;translate:var(--tw-translate-x)var(--tw-translate-y)}
.tinygrail-tools .scale-75{--tw-scale-x:75%;--tw-scale-y:75%;--tw-scale-z:75%;scale:var(--tw-scale-x)var(--tw-scale-y)}
.tinygrail-tools .-rotate-90{rotate:-90deg}
.tinygrail-tools .transform{transform:var(--tw-rotate-x)var(--tw-rotate-y)var(--tw-rotate-z)var(--tw-skew-x)var(--tw-skew-y)}
.tinygrail-tools .animate-in{animation:enter var(--tw-duration,.15s)var(--tw-ease,ease)}
.tinygrail-tools .animate-spin{animation:var(--animate-spin)}
.tinygrail-tools .cursor-default{cursor:default}
.tinygrail-tools .cursor-pointer{cursor:pointer}
.tinygrail-tools .grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}
.tinygrail-tools .grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}
.tinygrail-tools .grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}
.tinygrail-tools .flex-col{flex-direction:column}
.tinygrail-tools .flex-col-reverse{flex-direction:column-reverse}
.tinygrail-tools .flex-row{flex-direction:row}
.tinygrail-tools .flex-wrap{flex-wrap:wrap}
.tinygrail-tools .items-center{align-items:center}
.tinygrail-tools .items-start{align-items:flex-start}
.tinygrail-tools .justify-between{justify-content:space-between}
.tinygrail-tools .justify-center{justify-content:center}
.tinygrail-tools .justify-end{justify-content:flex-end}
.tinygrail-tools .gap-0\\.5{gap:calc(var(--spacing)*.5)}
.tinygrail-tools .gap-1{gap:calc(var(--spacing)*1)}
.tinygrail-tools .gap-1\\.5{gap:calc(var(--spacing)*1.5)}
.tinygrail-tools .gap-2{gap:calc(var(--spacing)*2)}
.tinygrail-tools .gap-3{gap:calc(var(--spacing)*3)}
.tinygrail-tools .gap-4{gap:calc(var(--spacing)*4)}
:where(.tinygrail-tools .space-y-1>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing)*1)*var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing)*1)*calc(1 - var(--tw-space-y-reverse)))}
:where(.tinygrail-tools .space-y-1\\.5>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing)*1.5)*var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing)*1.5)*calc(1 - var(--tw-space-y-reverse)))}
:where(.tinygrail-tools .space-y-2>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing)*2)*var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing)*2)*calc(1 - var(--tw-space-y-reverse)))}
:where(.tinygrail-tools .space-y-4>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing)*4)*var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing)*4)*calc(1 - var(--tw-space-y-reverse)))}
.tinygrail-tools .gap-x-1{column-gap:calc(var(--spacing)*1)}
.tinygrail-tools .gap-x-1\\.5{column-gap:calc(var(--spacing)*1.5)}
.tinygrail-tools .gap-x-2{column-gap:calc(var(--spacing)*2)}
.tinygrail-tools .gap-x-3{column-gap:calc(var(--spacing)*3)}
.tinygrail-tools .gap-y-1{row-gap:calc(var(--spacing)*1)}
:where(.tinygrail-tools .divide-y>:not(:last-child)){--tw-divide-y-reverse:0;border-bottom-style:var(--tw-border-style);border-top-style:var(--tw-border-style);border-top-width:calc(1px*var(--tw-divide-y-reverse));border-bottom-width:calc(1px*calc(1 - var(--tw-divide-y-reverse)))}
:where(.tinygrail-tools .divide-border\\/50>:not(:last-child)){border-color:color-mix(in oklab,var(--border)50%,transparent)}
.tinygrail-tools .self-end{align-self:flex-end}
.tinygrail-tools .self-start{align-self:flex-start}
.tinygrail-tools .truncate{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}
.tinygrail-tools .overflow-hidden{overflow:hidden}
.tinygrail-tools .overflow-x-hidden{overflow-x:hidden}
.tinygrail-tools .overflow-y-auto{overflow-y:auto}
.tinygrail-tools .rounded{border-radius:.25rem}
.tinygrail-tools .rounded-full{border-radius:3.40282e38px}
.tinygrail-tools .rounded-lg{border-radius:var(--radius)}
.tinygrail-tools .rounded-md{border-radius:calc(var(--radius) - 2px)}
.tinygrail-tools .rounded-sm{border-radius:calc(var(--radius) - 4px)}
.tinygrail-tools .rounded-xl{border-radius:calc(var(--radius) + 4px)}
.tinygrail-tools .rounded-xs{border-radius:var(--radius-xs)}
.tinygrail-tools .rounded-t-lg{border-top-left-radius:var(--radius);border-top-right-radius:var(--radius)}
.tinygrail-tools .border{border-style:var(--tw-border-style);border-width:1px}
.tinygrail-tools .border-0{border-style:var(--tw-border-style);border-width:0}
.tinygrail-tools .border-t{border-top-style:var(--tw-border-style);border-top-width:1px}
.tinygrail-tools .border-b{border-bottom-style:var(--tw-border-style);border-bottom-width:1px}
.tinygrail-tools .border-dashed{--tw-border-style:dashed;border-style:dashed}
.tinygrail-tools .border-amber-300\\/60{border-color:color-mix(in oklab,var(--color-amber-300)60%,transparent)}
.tinygrail-tools .border-amber-400\\/30{border-color:color-mix(in oklab,var(--color-amber-400)30%,transparent)}
.tinygrail-tools .border-border\\/40{border-color:color-mix(in oklab,var(--border)40%,transparent)}
.tinygrail-tools .border-border\\/50{border-color:color-mix(in oklab,var(--border)50%,transparent)}
.tinygrail-tools .border-border\\/60{border-color:color-mix(in oklab,var(--border)60%,transparent)}
.tinygrail-tools .border-border\\/70{border-color:color-mix(in oklab,var(--border)70%,transparent)}
.tinygrail-tools .border-input{border-color:var(--input)}
.tinygrail-tools .border-red-300\\/50{border-color:color-mix(in oklab,var(--color-red-300)50%,transparent)}
.tinygrail-tools .border-transparent{border-color:#0000}
.tinygrail-tools .bg-amber-50\\/60{background-color:color-mix(in oklab,var(--color-amber-50)60%,transparent)}
.tinygrail-tools .bg-amber-500{background-color:var(--color-amber-500)}
.tinygrail-tools .bg-amber-500\\/10{background-color:color-mix(in oklab,var(--color-amber-500)10%,transparent)}
.tinygrail-tools .bg-amber-500\\/70{background-color:color-mix(in oklab,var(--color-amber-500)70%,transparent)}
.tinygrail-tools .bg-background{background-color:var(--background)}
.tinygrail-tools .bg-black\\/50{background-color:color-mix(in oklab,var(--color-black)50%,transparent)}
.tinygrail-tools .bg-blue-500{background-color:var(--color-blue-500)}
.tinygrail-tools .bg-border{background-color:var(--border)}
.tinygrail-tools .bg-cyan-500{background-color:var(--color-cyan-500)}
.tinygrail-tools .bg-destructive{background-color:var(--destructive)}
.tinygrail-tools .bg-emerald-500{background-color:var(--color-emerald-500)}
.tinygrail-tools .bg-fuchsia-500{background-color:var(--color-fuchsia-500)}
.tinygrail-tools .bg-green-500{background-color:var(--color-green-500)}
.tinygrail-tools .bg-green-500\\/10{background-color:color-mix(in oklab,var(--color-green-500)10%,transparent)}
.tinygrail-tools .bg-indigo-500{background-color:var(--color-indigo-500)}
.tinygrail-tools .bg-lime-500{background-color:var(--color-lime-500)}
.tinygrail-tools .bg-muted{background-color:var(--muted)}
.tinygrail-tools .bg-muted\\/10{background-color:color-mix(in oklab,var(--muted)10%,transparent)}
.tinygrail-tools .bg-muted\\/20{background-color:color-mix(in oklab,var(--muted)20%,transparent)}
.tinygrail-tools .bg-muted\\/30{background-color:color-mix(in oklab,var(--muted)30%,transparent)}
.tinygrail-tools .bg-muted\\/50{background-color:color-mix(in oklab,var(--muted)50%,transparent)}
.tinygrail-tools .bg-orange-500{background-color:var(--color-orange-500)}
.tinygrail-tools .bg-pink-500{background-color:var(--color-pink-500)}
.tinygrail-tools .bg-popover{background-color:var(--popover)}
.tinygrail-tools .bg-primary{background-color:var(--primary)}
.tinygrail-tools .bg-primary\\/20{background-color:color-mix(in oklab,var(--primary)20%,transparent)}
.tinygrail-tools .bg-purple-500{background-color:var(--color-purple-500)}
.tinygrail-tools .bg-red-500\\/5{background-color:color-mix(in oklab,var(--color-red-500)5%,transparent)}
.tinygrail-tools .bg-red-500\\/10{background-color:color-mix(in oklab,var(--color-red-500)10%,transparent)}
.tinygrail-tools .bg-rose-500{background-color:var(--color-rose-500)}
.tinygrail-tools .bg-secondary{background-color:var(--secondary)}
.tinygrail-tools .bg-sky-500{background-color:var(--color-sky-500)}
.tinygrail-tools .bg-sky-500\\/10{background-color:color-mix(in oklab,var(--color-sky-500)10%,transparent)}
.tinygrail-tools .bg-sky-500\\/70{background-color:color-mix(in oklab,var(--color-sky-500)70%,transparent)}
.tinygrail-tools .bg-slate-400{background-color:var(--color-slate-400)}
.tinygrail-tools .bg-teal-500{background-color:var(--color-teal-500)}
.tinygrail-tools .bg-transparent{background-color:#0000}
.tinygrail-tools .bg-violet-500{background-color:var(--color-violet-500)}
.tinygrail-tools .bg-yellow-500{background-color:var(--color-yellow-500)}
.tinygrail-tools .object-cover{object-fit:cover}
.tinygrail-tools .object-top{object-position:top}
.tinygrail-tools .p-0\\.5{padding:calc(var(--spacing)*.5)}
.tinygrail-tools .p-1{padding:calc(var(--spacing)*1)}
.tinygrail-tools .p-2{padding:calc(var(--spacing)*2)}
.tinygrail-tools .p-3{padding:calc(var(--spacing)*3)}
.tinygrail-tools .p-4{padding:calc(var(--spacing)*4)}
.tinygrail-tools .p-5{padding:calc(var(--spacing)*5)}
.tinygrail-tools .p-6{padding:calc(var(--spacing)*6)}
.tinygrail-tools .px-1{padding-inline:calc(var(--spacing)*1)}
.tinygrail-tools .px-1\\.5{padding-inline:calc(var(--spacing)*1.5)}
.tinygrail-tools .px-2{padding-inline:calc(var(--spacing)*2)}
.tinygrail-tools .px-3{padding-inline:calc(var(--spacing)*3)}
.tinygrail-tools .px-4{padding-inline:calc(var(--spacing)*4)}
.tinygrail-tools .px-6{padding-inline:calc(var(--spacing)*6)}
.tinygrail-tools .py-0{padding-block:calc(var(--spacing)*0)}
.tinygrail-tools .py-0\\.5{padding-block:calc(var(--spacing)*.5)}
.tinygrail-tools .py-1{padding-block:calc(var(--spacing)*1)}
.tinygrail-tools .py-1\\.5{padding-block:calc(var(--spacing)*1.5)}
.tinygrail-tools .py-2{padding-block:calc(var(--spacing)*2)}
.tinygrail-tools .py-3{padding-block:calc(var(--spacing)*3)}
.tinygrail-tools .py-4{padding-block:calc(var(--spacing)*4)}
.tinygrail-tools .py-8{padding-block:calc(var(--spacing)*8)}
.tinygrail-tools .ps-9{padding-inline-start:calc(var(--spacing)*9)}
.tinygrail-tools .pt-1{padding-top:calc(var(--spacing)*1)}
.tinygrail-tools .pt-2{padding-top:calc(var(--spacing)*2)}
.tinygrail-tools .pt-4{padding-top:calc(var(--spacing)*4)}
.tinygrail-tools .pr-8{padding-right:calc(var(--spacing)*8)}
.tinygrail-tools .pl-2{padding-left:calc(var(--spacing)*2)}
.tinygrail-tools .pl-8{padding-left:calc(var(--spacing)*8)}
.tinygrail-tools .text-center{text-align:center}
.tinygrail-tools .text-left{text-align:left}
.tinygrail-tools .text-right{text-align:right}
.tinygrail-tools .font-mono{font-family:var(--font-mono)}
.tinygrail-tools .text-base{font-size:var(--text-base);line-height:var(--tw-leading,var(--text-base--line-height))}
.tinygrail-tools .text-lg{font-size:var(--text-lg);line-height:var(--tw-leading,var(--text-lg--line-height))}
.tinygrail-tools .text-sm{font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height))}
.tinygrail-tools .text-xs{font-size:var(--text-xs);line-height:var(--tw-leading,var(--text-xs--line-height))}
.tinygrail-tools .text-\\[10px\\]{font-size:10px}
.tinygrail-tools .text-\\[11px\\]{font-size:11px}
.tinygrail-tools .leading-none{--tw-leading:1;line-height:1}
.tinygrail-tools .leading-snug{--tw-leading:var(--leading-snug);line-height:var(--leading-snug)}
.tinygrail-tools .font-bold{--tw-font-weight:var(--font-weight-bold);font-weight:var(--font-weight-bold)}
.tinygrail-tools .font-medium{--tw-font-weight:var(--font-weight-medium);font-weight:var(--font-weight-medium)}
.tinygrail-tools .font-normal{--tw-font-weight:var(--font-weight-normal);font-weight:var(--font-weight-normal)}
.tinygrail-tools .font-semibold{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}
.tinygrail-tools .break-all{word-break:break-all}
.tinygrail-tools .text-clip{text-overflow:clip}
.tinygrail-tools .text-ellipsis{text-overflow:ellipsis}
.tinygrail-tools .whitespace-nowrap{white-space:nowrap}
.tinygrail-tools .text-amber-300{color:var(--color-amber-300)}
.tinygrail-tools .text-amber-400{color:var(--color-amber-400)}
.tinygrail-tools .text-amber-500{color:var(--color-amber-500)}
.tinygrail-tools .text-amber-600{color:var(--color-amber-600)}
.tinygrail-tools .text-amber-800{color:var(--color-amber-800)}
.tinygrail-tools .text-border{color:var(--border)}
.tinygrail-tools .text-destructive{color:var(--destructive)}
.tinygrail-tools .text-emerald-300{color:var(--color-emerald-300)}
.tinygrail-tools .text-emerald-400{color:var(--color-emerald-400)}
.tinygrail-tools .text-foreground{color:var(--foreground)}
.tinygrail-tools .text-green-300{color:var(--color-green-300)}
.tinygrail-tools .text-muted-foreground{color:var(--muted-foreground)}
.tinygrail-tools .text-muted-foreground\\/50{color:color-mix(in oklab,var(--muted-foreground)50%,transparent)}
.tinygrail-tools .text-muted-foreground\\/60{color:color-mix(in oklab,var(--muted-foreground)60%,transparent)}
.tinygrail-tools .text-muted-foreground\\/70{color:color-mix(in oklab,var(--muted-foreground)70%,transparent)}
.tinygrail-tools .text-muted-foreground\\/80{color:color-mix(in oklab,var(--muted-foreground)80%,transparent)}
.tinygrail-tools .text-popover-foreground{color:var(--popover-foreground)}
.tinygrail-tools .text-primary{color:var(--primary)}
.tinygrail-tools .text-primary-foreground{color:var(--primary-foreground)}
.tinygrail-tools .text-red-300{color:var(--color-red-300)}
.tinygrail-tools .text-red-400{color:var(--color-red-400)}
.tinygrail-tools .text-red-600{color:var(--color-red-600)}
.tinygrail-tools .text-secondary-foreground{color:var(--secondary-foreground)}
.tinygrail-tools .text-sky-300{color:var(--color-sky-300)}
.tinygrail-tools .text-sky-400{color:var(--color-sky-400)}
.tinygrail-tools .text-sky-600{color:var(--color-sky-600)}
.tinygrail-tools .text-white{color:var(--color-white)}
.tinygrail-tools .capitalize{text-transform:capitalize}
.tinygrail-tools .lowercase{text-transform:lowercase}
.tinygrail-tools .normal-case{text-transform:none}
.tinygrail-tools .uppercase{text-transform:uppercase}
.tinygrail-tools .italic{font-style:italic}
.tinygrail-tools .not-italic{font-style:normal}
.tinygrail-tools .tabular-nums{--tw-numeric-spacing:tabular-nums;font-variant-numeric:var(--tw-ordinal,)var(--tw-slashed-zero,)var(--tw-numeric-figure,)var(--tw-numeric-spacing,)var(--tw-numeric-fraction,)}
.tinygrail-tools .line-through{text-decoration-line:line-through}
.tinygrail-tools .no-underline{text-decoration-line:none}
.tinygrail-tools .underline{text-decoration-line:underline}
.tinygrail-tools .decoration-dotted{text-decoration-style:dotted}
.tinygrail-tools .underline-offset-2{text-underline-offset:2px}
.tinygrail-tools .underline-offset-4{text-underline-offset:4px}
.tinygrail-tools .opacity-50{opacity:.5}
.tinygrail-tools .opacity-70{opacity:.7}
.tinygrail-tools .shadow{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a),0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}
.tinygrail-tools .shadow-lg{--tw-shadow:0 10px 15px -3px var(--tw-shadow-color,#0000001a),0 4px 6px -4px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}
.tinygrail-tools .shadow-md{--tw-shadow:0 4px 6px -1px var(--tw-shadow-color,#0000001a),0 2px 4px -2px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}
.tinygrail-tools .shadow-xs{--tw-shadow:0 1px 2px 0 var(--tw-shadow-color,#0000000d);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}
.tinygrail-tools .ring{--tw-ring-shadow:var(--tw-ring-inset,)0 0 0 calc(1px + var(--tw-ring-offset-width))var(--tw-ring-color,currentColor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}
.tinygrail-tools .ring-0{--tw-ring-shadow:var(--tw-ring-inset,)0 0 0 calc(0px + var(--tw-ring-offset-width))var(--tw-ring-color,currentColor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}
.tinygrail-tools .ring-offset-background{--tw-ring-offset-color:var(--background)}
.tinygrail-tools .outline-hidden{--tw-outline-style:none;outline-style:none}
@media (forced-colors:active){.tinygrail-tools .outline-hidden{outline-offset:2px;outline:2px solid #0000}
}
.tinygrail-tools .outline{outline-style:var(--tw-outline-style);outline-width:1px}
.tinygrail-tools .outline-offset-2{outline-offset:2px}
.tinygrail-tools .filter{filter:var(--tw-blur,)var(--tw-brightness,)var(--tw-contrast,)var(--tw-grayscale,)var(--tw-hue-rotate,)var(--tw-invert,)var(--tw-saturate,)var(--tw-sepia,)var(--tw-drop-shadow,)}
.tinygrail-tools .transition{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to,opacity,box-shadow,transform,translate,scale,rotate,filter,-webkit-backdrop-filter,backdrop-filter;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}
.tinygrail-tools .transition-\\[color\\,box-shadow\\]{transition-property:color,box-shadow;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}
.tinygrail-tools .transition-all{transition-property:all;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}
.tinygrail-tools .transition-colors{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}
.tinygrail-tools .transition-opacity{transition-property:opacity;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}
.tinygrail-tools .transition-transform{transition-property:transform,translate,scale,rotate;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}
.tinygrail-tools .duration-200{--tw-duration:.2s;transition-duration:.2s}
.tinygrail-tools .outline-none{--tw-outline-style:none;outline-style:none}
.tinygrail-tools .select-none{-webkit-user-select:none;user-select:none}
.tinygrail-tools .fade-in-0{--tw-enter-opacity:0}
.tinygrail-tools .paused{animation-play-state:paused}
.tinygrail-tools .running{animation-play-state:running}
.tinygrail-tools .zoom-in-95{--tw-enter-scale:.95}
:is(.tinygrail-tools .\\*\\:not-first\\:mt-2>*):not(:first-child){margin-top:calc(var(--spacing)*2)}
.tinygrail-tools .group-data-\\[disabled\\=true\\]\\:pointer-events-none:is(:where(.group)[data-disabled=true] *){pointer-events:none}
.tinygrail-tools .group-data-\\[disabled\\=true\\]\\:opacity-50:is(:where(.group)[data-disabled=true] *){opacity:.5}
.tinygrail-tools .peer-disabled\\:cursor-not-allowed:is(:where(.peer):disabled~*){cursor:not-allowed}
.tinygrail-tools .peer-disabled\\:opacity-50:is(:where(.peer):disabled~*){opacity:.5}
.tinygrail-tools .selection\\:bg-primary ::selection{background-color:var(--primary)}
.tinygrail-tools .selection\\:bg-primary::selection{background-color:var(--primary)}
.tinygrail-tools .selection\\:text-primary-foreground ::selection{color:var(--primary-foreground)}
.tinygrail-tools .selection\\:text-primary-foreground::selection{color:var(--primary-foreground)}
.tinygrail-tools .file\\:inline-flex::file-selector-button{display:inline-flex}
.tinygrail-tools .file\\:h-7::file-selector-button{height:calc(var(--spacing)*7)}
.tinygrail-tools .file\\:border-0::file-selector-button{border-style:var(--tw-border-style);border-width:0}
.tinygrail-tools .file\\:bg-transparent::file-selector-button{background-color:#0000}
.tinygrail-tools .file\\:text-sm::file-selector-button{font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height))}
.tinygrail-tools .file\\:font-medium::file-selector-button{--tw-font-weight:var(--font-weight-medium);font-weight:var(--font-weight-medium)}
.tinygrail-tools .file\\:text-foreground::file-selector-button{color:var(--foreground)}
.tinygrail-tools .placeholder\\:text-muted-foreground::placeholder{color:var(--muted-foreground)}
.tinygrail-tools .last\\:border-0:last-child{border-style:var(--tw-border-style);border-width:0}
.tinygrail-tools .focus-within\\:border-ring:focus-within{border-color:var(--ring)}
.tinygrail-tools .focus-within\\:ring-\\[3px\\]:focus-within{--tw-ring-shadow:var(--tw-ring-inset,)0 0 0 calc(3px + var(--tw-ring-offset-width))var(--tw-ring-color,currentColor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}
.tinygrail-tools .focus-within\\:ring-ring\\/50:focus-within{--tw-ring-color:color-mix(in oklab,var(--ring)50%,transparent)}
@media (hover:hover){.tinygrail-tools .hover\\:bg-accent:hover{background-color:var(--accent)}
.tinygrail-tools .hover\\:bg-destructive\\/90:hover{background-color:color-mix(in oklab,var(--destructive)90%,transparent)}
.tinygrail-tools .hover\\:bg-muted:hover{background-color:var(--muted)}
.tinygrail-tools .hover\\:bg-muted\\/20:hover{background-color:color-mix(in oklab,var(--muted)20%,transparent)}
.tinygrail-tools .hover\\:bg-muted\\/30:hover{background-color:color-mix(in oklab,var(--muted)30%,transparent)}
.tinygrail-tools .hover\\:bg-muted\\/60:hover{background-color:color-mix(in oklab,var(--muted)60%,transparent)}
.tinygrail-tools .hover\\:bg-primary\\/90:hover{background-color:color-mix(in oklab,var(--primary)90%,transparent)}
.tinygrail-tools .hover\\:bg-secondary\\/80:hover{background-color:color-mix(in oklab,var(--secondary)80%,transparent)}
.tinygrail-tools .hover\\:text-accent-foreground:hover{color:var(--accent-foreground)}
.tinygrail-tools .hover\\:text-foreground:hover{color:var(--foreground)}
.tinygrail-tools .hover\\:text-muted-foreground:hover{color:var(--muted-foreground)}
.tinygrail-tools .hover\\:text-primary:hover{color:var(--primary)}
.tinygrail-tools .hover\\:underline:hover{text-decoration-line:underline}
.tinygrail-tools .hover\\:opacity-100:hover{opacity:1}
}
.tinygrail-tools .focus\\:bg-accent:focus{background-color:var(--accent)}
.tinygrail-tools .focus\\:text-accent-foreground:focus{color:var(--accent-foreground)}
.tinygrail-tools .focus\\:ring-2:focus{--tw-ring-shadow:var(--tw-ring-inset,)0 0 0 calc(2px + var(--tw-ring-offset-width))var(--tw-ring-color,currentColor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}
.tinygrail-tools .focus\\:ring-ring:focus{--tw-ring-color:var(--ring)}
.tinygrail-tools .focus\\:ring-offset-2:focus{--tw-ring-offset-width:2px;--tw-ring-offset-shadow:var(--tw-ring-inset,)0 0 0 var(--tw-ring-offset-width)var(--tw-ring-offset-color)}
.tinygrail-tools .focus\\:outline-hidden:focus{--tw-outline-style:none;outline-style:none}
@media (forced-colors:active){.tinygrail-tools .focus\\:outline-hidden:focus{outline-offset:2px;outline:2px solid #0000}
}
.tinygrail-tools .focus-visible\\:border-ring:focus-visible{border-color:var(--ring)}
.tinygrail-tools .focus-visible\\:ring-\\[3px\\]:focus-visible{--tw-ring-shadow:var(--tw-ring-inset,)0 0 0 calc(3px + var(--tw-ring-offset-width))var(--tw-ring-color,currentColor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}
.tinygrail-tools .focus-visible\\:ring-destructive\\/20:focus-visible{--tw-ring-color:color-mix(in oklab,var(--destructive)20%,transparent)}
.tinygrail-tools .focus-visible\\:ring-ring\\/50:focus-visible{--tw-ring-color:color-mix(in oklab,var(--ring)50%,transparent)}
.tinygrail-tools .focus-visible\\:outline:focus-visible{outline-style:var(--tw-outline-style);outline-width:1px}
.tinygrail-tools .focus-visible\\:outline-ring\\/70:focus-visible{outline-color:color-mix(in oklab,var(--ring)70%,transparent)}
.tinygrail-tools .disabled\\:pointer-events-none:disabled{pointer-events:none}
.tinygrail-tools .disabled\\:cursor-not-allowed:disabled{cursor:not-allowed}
.tinygrail-tools .disabled\\:opacity-40:disabled{opacity:.4}
.tinygrail-tools .disabled\\:opacity-50:disabled{opacity:.5}
.tinygrail-tools .has-\\[\\>svg\\]\\:px-2\\.5:has(>svg){padding-inline:calc(var(--spacing)*2.5)}
.tinygrail-tools .has-\\[\\>svg\\]\\:px-3:has(>svg){padding-inline:calc(var(--spacing)*3)}
.tinygrail-tools .has-\\[\\>svg\\]\\:px-4:has(>svg){padding-inline:calc(var(--spacing)*4)}
.tinygrail-tools .aria-invalid\\:border-destructive[aria-invalid=true]{border-color:var(--destructive)}
.tinygrail-tools .aria-invalid\\:ring-destructive\\/20[aria-invalid=true]{--tw-ring-color:color-mix(in oklab,var(--destructive)20%,transparent)}
.tinygrail-tools .data-\\[disabled\\]\\:pointer-events-none[data-disabled]{pointer-events:none}
.tinygrail-tools .data-\\[disabled\\]\\:opacity-50[data-disabled]{opacity:.5}
.tinygrail-tools .data-\\[placeholder\\]\\:text-muted-foreground[data-placeholder]{color:var(--muted-foreground)}
.tinygrail-tools .data-\\[size\\=default\\]\\:h-9[data-size=default]{height:calc(var(--spacing)*9)}
.tinygrail-tools .data-\\[size\\=sm\\]\\:h-8[data-size=sm]{height:calc(var(--spacing)*8)}
.tinygrail-tools .data-\\[size\\=xs\\]\\:h-7[data-size=xs]{height:calc(var(--spacing)*7)}
:is(.tinygrail-tools .\\*\\:data-\\[slot\\=select-value\\]\\:line-clamp-1>*)[data-slot=select-value]{-webkit-line-clamp:1;-webkit-box-orient:vertical;display:-webkit-box;overflow:hidden}
:is(.tinygrail-tools .\\*\\:data-\\[slot\\=select-value\\]\\:flex>*)[data-slot=select-value]{display:flex}
:is(.tinygrail-tools .\\*\\:data-\\[slot\\=select-value\\]\\:items-center>*)[data-slot=select-value]{align-items:center}
:is(.tinygrail-tools .\\*\\:data-\\[slot\\=select-value\\]\\:gap-2>*)[data-slot=select-value]{gap:calc(var(--spacing)*2)}
.tinygrail-tools .data-\\[state\\=active\\]\\:bg-background[data-state=active]{background-color:var(--background)}
.tinygrail-tools .data-\\[state\\=active\\]\\:text-foreground[data-state=active]{color:var(--foreground)}
.tinygrail-tools .data-\\[state\\=active\\]\\:shadow-sm[data-state=active]{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a),0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}
.tinygrail-tools .data-\\[state\\=active\\]\\:shadow-black\\/5[data-state=active]{--tw-shadow-color:color-mix(in oklab,var(--color-black)5%,transparent)}
.tinygrail-tools .data-\\[state\\=checked\\]\\:translate-x-\\[calc\\(100\\%-2px\\)\\][data-state=checked]{--tw-translate-x: calc(100% - 2px) ;translate:var(--tw-translate-x)var(--tw-translate-y)}
.tinygrail-tools .data-\\[state\\=checked\\]\\:bg-primary[data-state=checked]{background-color:var(--primary)}
.tinygrail-tools .data-\\[state\\=unchecked\\]\\:translate-x-0[data-state=unchecked]{--tw-translate-x:calc(var(--spacing)*0);translate:var(--tw-translate-x)var(--tw-translate-y)}
.tinygrail-tools .data-\\[state\\=unchecked\\]\\:bg-input[data-state=unchecked]{background-color:var(--input)}
@media (width>=40rem){.tinygrail-tools .sm\\:col-span-2{grid-column:span 2/span 2}
.tinygrail-tools .sm\\:w-36{width:calc(var(--spacing)*36)}
.tinygrail-tools .sm\\:max-w-2xl{max-width:var(--container-2xl)}
.tinygrail-tools .sm\\:max-w-4xl{max-width:var(--container-4xl)}
.tinygrail-tools .sm\\:max-w-5xl{max-width:var(--container-5xl)}
.tinygrail-tools .sm\\:max-w-lg{max-width:var(--container-lg)}
.tinygrail-tools .sm\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}
.tinygrail-tools .sm\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}
.tinygrail-tools .sm\\:grid-cols-4{grid-template-columns:repeat(4,minmax(0,1fr))}
.tinygrail-tools .sm\\:grid-cols-\\[1fr_1fr_1fr_auto\\]{grid-template-columns:1fr 1fr 1fr auto}
.tinygrail-tools .sm\\:flex-row{flex-direction:row}
.tinygrail-tools .sm\\:items-center{align-items:center}
.tinygrail-tools .sm\\:items-end{align-items:flex-end}
.tinygrail-tools .sm\\:justify-between{justify-content:space-between}
.tinygrail-tools .sm\\:justify-end{justify-content:flex-end}
.tinygrail-tools .sm\\:text-left{text-align:left}
}
@media (width>=48rem){.tinygrail-tools .md\\:text-sm{font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height))}
}
.tinygrail-tools .dark\\:border-input:is(.dark *){border-color:var(--input)}
.tinygrail-tools .dark\\:bg-amber-600:is(.dark *){background-color:var(--color-amber-600)}
.tinygrail-tools .dark\\:bg-amber-950\\/20:is(.dark *){background-color:color-mix(in oklab,var(--color-amber-950)20%,transparent)}
.tinygrail-tools .dark\\:bg-blue-600:is(.dark *){background-color:var(--color-blue-600)}
.tinygrail-tools .dark\\:bg-cyan-600:is(.dark *){background-color:var(--color-cyan-600)}
.tinygrail-tools .dark\\:bg-destructive\\/60:is(.dark *){background-color:color-mix(in oklab,var(--destructive)60%,transparent)}
.tinygrail-tools .dark\\:bg-destructive\\/70:is(.dark *){background-color:color-mix(in oklab,var(--destructive)70%,transparent)}
.tinygrail-tools .dark\\:bg-emerald-600:is(.dark *){background-color:var(--color-emerald-600)}
.tinygrail-tools .dark\\:bg-fuchsia-600:is(.dark *){background-color:var(--color-fuchsia-600)}
.tinygrail-tools .dark\\:bg-green-600:is(.dark *){background-color:var(--color-green-600)}
.tinygrail-tools .dark\\:bg-indigo-600:is(.dark *){background-color:var(--color-indigo-600)}
.tinygrail-tools .dark\\:bg-input\\/30:is(.dark *){background-color:color-mix(in oklab,var(--input)30%,transparent)}
.tinygrail-tools .dark\\:bg-lime-600:is(.dark *){background-color:var(--color-lime-600)}
.tinygrail-tools .dark\\:bg-orange-600:is(.dark *){background-color:var(--color-orange-600)}
.tinygrail-tools .dark\\:bg-pink-600:is(.dark *){background-color:var(--color-pink-600)}
.tinygrail-tools .dark\\:bg-purple-600:is(.dark *){background-color:var(--color-purple-600)}
.tinygrail-tools .dark\\:bg-rose-600:is(.dark *){background-color:var(--color-rose-600)}
.tinygrail-tools .dark\\:bg-sky-600:is(.dark *){background-color:var(--color-sky-600)}
.tinygrail-tools .dark\\:bg-slate-600:is(.dark *){background-color:var(--color-slate-600)}
.tinygrail-tools .dark\\:bg-teal-600:is(.dark *){background-color:var(--color-teal-600)}
.tinygrail-tools .dark\\:bg-violet-600:is(.dark *){background-color:var(--color-violet-600)}
.tinygrail-tools .dark\\:bg-yellow-600:is(.dark *){background-color:var(--color-yellow-600)}
.tinygrail-tools .dark\\:text-amber-300:is(.dark *){color:var(--color-amber-300)}
@media (hover:hover){.tinygrail-tools .dark\\:hover\\:bg-accent\\/50:is(.dark *):hover{background-color:color-mix(in oklab,var(--accent)50%,transparent)}
.tinygrail-tools .dark\\:hover\\:bg-input\\/50:is(.dark *):hover{background-color:color-mix(in oklab,var(--input)50%,transparent)}
}
.tinygrail-tools .dark\\:focus-visible\\:ring-destructive\\/40:is(.dark *):focus-visible,.tinygrail-tools .dark\\:aria-invalid\\:ring-destructive\\/40:is(.dark *)[aria-invalid=true]{--tw-ring-color:color-mix(in oklab,var(--destructive)40%,transparent)}
.tinygrail-tools .dark\\:data-\\[state\\=checked\\]\\:bg-primary-foreground:is(.dark *)[data-state=checked]{background-color:var(--primary-foreground)}
.tinygrail-tools .dark\\:data-\\[state\\=unchecked\\]\\:bg-foreground:is(.dark *)[data-state=unchecked]{background-color:var(--foreground)}
.tinygrail-tools .dark\\:data-\\[state\\=unchecked\\]\\:bg-input\\/80:is(.dark *)[data-state=unchecked]{background-color:color-mix(in oklab,var(--input)80%,transparent)}
.tinygrail-tools .\\[\\&_svg\\]\\:pointer-events-none svg{pointer-events:none}
.tinygrail-tools .\\[\\&_svg\\]\\:shrink-0 svg{flex-shrink:0}
.tinygrail-tools .\\[\\&_svg\\:not\\(\\[class\\*\\=\\'size-\\'\\]\\)\\]\\:size-4 svg:not([class*=size-]){width:calc(var(--spacing)*4);height:calc(var(--spacing)*4)}
.tinygrail-tools .\\[\\&_svg\\:not\\(\\[class\\*\\=\\'text-\\'\\]\\)\\]\\:text-muted-foreground svg:not([class*=text-]){color:var(--muted-foreground)}
.tinygrail-tools .\\[\\&\\>svg\\]\\:pointer-events-none>svg{pointer-events:none}
.tinygrail-tools .\\[\\&\\>svg\\]\\:size-3>svg{width:calc(var(--spacing)*3);height:calc(var(--spacing)*3)}
@media (hover:hover){a:is(.tinygrail-tools .\\[a\\&\\]\\:hover\\:bg-accent):hover{background-color:var(--accent)}
a:is(.tinygrail-tools .\\[a\\&\\]\\:hover\\:bg-destructive\\/90):hover{background-color:color-mix(in oklab,var(--destructive)90%,transparent)}
a:is(.tinygrail-tools .\\[a\\&\\]\\:hover\\:bg-primary\\/90):hover{background-color:color-mix(in oklab,var(--primary)90%,transparent)}
a:is(.tinygrail-tools .\\[a\\&\\]\\:hover\\:bg-secondary\\/90):hover{background-color:color-mix(in oklab,var(--secondary)90%,transparent)}
a:is(.tinygrail-tools .\\[a\\&\\]\\:hover\\:text-accent-foreground):hover{color:var(--accent-foreground)}
}
.tinygrail-tools .m-shadow-card{--tw-shadow:0 0 10px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}
.tinygrail-tools .m-scrollbar-none{scrollbar-width:none!important;-ms-overflow-style:none!important}
.tinygrail-tools .m-scrollbar-none ::-webkit-scrollbar{display:none!important}
.tinygrail-tools.dark{color-scheme:dark;--radius:.625rem;--background:#10151f;--foreground:#f1f5fb;--card:#181f2c;--card-foreground:var(--foreground);--popover:#1d2635;--popover-foreground:var(--foreground);--primary:#85d9cc;--primary-foreground:#10202a;--secondary:#2b374a;--secondary-foreground:#e3ebf6;--muted:#324159;--muted-foreground:#a6b6cd;--accent:#304058;--accent-foreground:#f8fafc;--destructive:#ff9397;--border:#334155;--input:#43546e;--ring:var(--primary);--chart-1:oklch(.488 .243 264.376);--chart-2:oklch(.696 .17 162.48);--chart-3:oklch(.769 .188 70.08);--chart-4:oklch(.627 .265 303.9);--chart-5:oklch(.645 .246 16.439);--success:oklch(.73 .1935 150.81)}
.tinygrail-tools{box-sizing:border-box;border:0 solid;margin:0;padding:0;width:auto!important;min-width:auto!important;max-width:none!important;font-family:PingFang SC,HarmonyOS_Regular,Helvetica Neue,Microsoft YaHei,Helvetica,Arial,Hiragino Sans GB,Heiti SC,WenQuanYi Micro Hei,sans-serif!important}
.tinygrail-tools *{--tw-outline-style:none;scrollbar-width:thin;scrollbar-color:var(--border)transparent;outline-style:none}
.tinygrail-tools ::-webkit-scrollbar{width:4px;height:4px}
.tinygrail-tools ::-webkit-scrollbar-track{background:0 0}
.tinygrail-tools ::-webkit-scrollbar-thumb{background-color:var(--border);border-radius:var(--radius-md)}
@property --tw-translate-x{syntax:"*";inherits:false;initial-value:0}
@property --tw-translate-y{syntax:"*";inherits:false;initial-value:0}
@property --tw-translate-z{syntax:"*";inherits:false;initial-value:0}
@property --tw-scale-x{syntax:"*";inherits:false;initial-value:1}
@property --tw-scale-y{syntax:"*";inherits:false;initial-value:1}
@property --tw-scale-z{syntax:"*";inherits:false;initial-value:1}
@property --tw-rotate-x{syntax:"*";inherits:false;initial-value:rotateX(0)}
@property --tw-rotate-y{syntax:"*";inherits:false;initial-value:rotateY(0)}
@property --tw-rotate-z{syntax:"*";inherits:false;initial-value:rotateZ(0)}
@property --tw-skew-x{syntax:"*";inherits:false;initial-value:skewX(0)}
@property --tw-skew-y{syntax:"*";inherits:false;initial-value:skewY(0)}
@property --tw-space-y-reverse{syntax:"*";inherits:false;initial-value:0}
@property --tw-divide-y-reverse{syntax:"*";inherits:false;initial-value:0}
@property --tw-border-style{syntax:"*";inherits:false;initial-value:solid}
@property --tw-leading{syntax:"*";inherits:false}
@property --tw-font-weight{syntax:"*";inherits:false}
@property --tw-ordinal{syntax:"*";inherits:false}
@property --tw-slashed-zero{syntax:"*";inherits:false}
@property --tw-numeric-figure{syntax:"*";inherits:false}
@property --tw-numeric-spacing{syntax:"*";inherits:false}
@property --tw-numeric-fraction{syntax:"*";inherits:false}
@property --tw-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}
@property --tw-shadow-color{syntax:"*";inherits:false}
@property --tw-inset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}
@property --tw-inset-shadow-color{syntax:"*";inherits:false}
@property --tw-ring-color{syntax:"*";inherits:false}
@property --tw-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}
@property --tw-inset-ring-color{syntax:"*";inherits:false}
@property --tw-inset-ring-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}
@property --tw-ring-inset{syntax:"*";inherits:false}
@property --tw-ring-offset-width{syntax:"<length>";inherits:false;initial-value:0}
@property --tw-ring-offset-color{syntax:"*";inherits:false;initial-value:#fff}
@property --tw-ring-offset-shadow{syntax:"*";inherits:false;initial-value:0 0 #0000}
@property --tw-outline-style{syntax:"*";inherits:false;initial-value:solid}
@property --tw-blur{syntax:"*";inherits:false}
@property --tw-brightness{syntax:"*";inherits:false}
@property --tw-contrast{syntax:"*";inherits:false}
@property --tw-grayscale{syntax:"*";inherits:false}
@property --tw-hue-rotate{syntax:"*";inherits:false}
@property --tw-invert{syntax:"*";inherits:false}
@property --tw-opacity{syntax:"*";inherits:false}
@property --tw-saturate{syntax:"*";inherits:false}
@property --tw-sepia{syntax:"*";inherits:false}
@property --tw-drop-shadow{syntax:"*";inherits:false}
@property --tw-duration{syntax:"*";inherits:false}
@keyframes spin{to{transform:rotate(360deg)}
}
@keyframes enter{0%{opacity:var(--tw-enter-opacity,1);transform:translate3d(var(--tw-enter-translate-x,0),var(--tw-enter-translate-y,0),0)scale3d(var(--tw-enter-scale,1),var(--tw-enter-scale,1),var(--tw-enter-scale,1))rotate(var(--tw-enter-rotate,0))}
}
.tinygrail-tools [data-tool=buy]{--primary: #ffcb76}
.tinygrail-tools [data-tool=stardust]{--primary: #c7adff}
.tinygrail-tools [data-tool=auction]{--primary: #82d5fa}
.tinygrail-tools [data-tool=guidepost]{--primary: #66dfc2}
.tinygrail-tools [data-tool=temple]{--primary: #ffa997}
.tinygrail-tools :is(button,a):focus-visible{outline:2px solid var(--primary);outline-offset:2px}
.tinygrail-tools button:enabled{cursor:pointer}
.tinygrail-tools .tg-icon{display:grid;place-items:center;width:40px;height:40px;border-radius:13px;color:var(--primary);background:color-mix(in srgb,var(--primary) 12%,transparent)}
.tinygrail-tools .tg-icon svg{width:21px;height:21px}
#tinygrail-tools-launcher .tg-dock{--dock-bottom: min(176px, 44dvh);position:fixed;right:max(16px,env(safe-area-inset-right));bottom:var(--dock-bottom);z-index:2147483000;display:flex;flex-direction:column-reverse;align-items:flex-end;gap:10px}
#tinygrail-tools-launcher .tg-dock button{display:flex;align-items:center;gap:11px;padding:10px;color:var(--foreground);background:transparent;text-align:left;font-family:inherit;font-size:14px;font-weight:600;line-height:1.5;border:0;border-radius:12px;width:100%;transition:background .15s,transform .15s}
#tinygrail-tools-launcher .tg-dock .tg-launch{width:auto;min-height:44px;padding:0 15px;gap:7px;border-radius:24px;background:#172536;border:1px solid #455d73;box-shadow:0 4px 16px #030a1666}
#tinygrail-tools-launcher .tg-launch svg{width:18px;color:var(--primary)}
#tinygrail-tools-launcher .tg-launch:hover{transform:translateY(-2px)}
#tinygrail-tools-launcher .tg-dock button:is(:hover,:focus-visible,[aria-expanded=true]){background:#28384b}
#tg-tool-list{padding:7px;width:min(268px,calc(100vw - 32px));max-height:calc(100dvh - var(--dock-bottom) - 68px);overflow:auto;background:#131c29;border:1px solid #35465d;border-radius:18px;box-shadow:0 16px 45px #02061766}
#tg-tool-list .tg-menu-title{padding:7px 10px 12px;margin-bottom:4px;border-bottom:1px solid var(--border);color:#bfcee4;font-size:12px;font-weight:600}
#tg-tool-list small{display:block;font-size:11px;font-weight:400;color:var(--muted-foreground)}
#tg-tool-list .tg-arrow{width:16px;margin-left:auto;color:var(--muted-foreground)}
#tinygrail-tools-portal [data-slot=dialog-overlay]{z-index:2147483100;background:#0309149e;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}
#tinygrail-tools-portal [data-slot=select-content]{z-index:2147483200}
#tinygrail-tools-portal [data-slot=dialog-content]{z-index:2147483101;display:flex;flex-direction:column;gap:0;padding:0;overflow:hidden;border-radius:20px;max-height:min(92dvh,960px);width:calc(100vw - 32px);border:1px solid #384459;background:var(--background);color:var(--foreground);box-shadow:0 22px 80px #0207138c}
#tinygrail-tools-portal [data-slot=dialog-close]{inset:16px 15px auto auto;display:grid;place-items:center;width:30px;height:30px;border-radius:9px;background:var(--secondary);color:var(--foreground)}
#tinygrail-tools-portal .tg-header{display:grid;flex:none;grid-template-columns:auto minmax(0,1fr) auto;align-items:center;gap:12px;padding:19px 58px 18px 20px;background:linear-gradient(104deg,color-mix(in srgb,var(--primary) 7%,var(--card)),var(--card) 80%);border-bottom:1px solid var(--border)}
#tinygrail-tools-portal [data-slot=dialog-title]{margin:0;font-size:18px;line-height:1.35;font-weight:650;color:var(--foreground)}
#tinygrail-tools-portal .tg-actions{display:flex;gap:7px}
#tinygrail-tools-portal .tg-body,#tinygrail-tools-portal .tg-settings{display:flex;flex-direction:column;gap:12px;min-width:0}
#tinygrail-tools-portal .tg-body{padding:16px 18px 18px;overflow:auto;overscroll-behavior:contain;scrollbar-color:#51627a transparent}
#tinygrail-tools-portal .tg-body>*{flex-shrink:0}
#tinygrail-tools-portal .tg-section{min-width:0;padding:14px;background:var(--card);border:1px solid #2b3749;border-radius:14px}
#tinygrail-tools-portal .tg-section-heading{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:12px}
.tinygrail-tools .tg-section-icon{color:var(--primary)}
#tinygrail-tools-portal .tg-stat{display:flex;gap:9px;align-items:center;background:#202a3a;border-radius:11px;padding:11px;min-width:0}
#tinygrail-tools-portal .tg-stat[data-tone=amount]{background:color-mix(in srgb,#ffcb76 10%,var(--card));--muted-foreground: #e3c89f}
.tinygrail-tools .tg-stat-icon{color:var(--muted-foreground)}
.tinygrail-tools .tg-number{font-size:16px;overflow-wrap:anywhere}
.tinygrail-tools .tg-characters{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);gap:10px}
.tinygrail-tools .tg-characters>:nth-child(2){flex-direction:column}
.tinygrail-tools .tg-characters>*{min-width:0}
.tinygrail-tools .tg-orders,.tinygrail-tools .tg-auctions{font-variant-numeric:tabular-nums}
#tinygrail-tools-portal :is(.tg-order-row,.tg-order-head,.tg-auction-row){grid-template-columns:minmax(0,1fr) 13% 13% 12% 15% 76px;display:grid;gap:6px;align-items:center;text-align:right;overflow-wrap:anywhere;padding:6px 10px;font-size:12px}
#tinygrail-tools-portal :is(.tg-order-row,.tg-order-head,.tg-auction-row)>:first-child{text-align:left}
#tinygrail-tools-portal :is(.tg-order-head,.tg-auction-head){font-size:11px;color:var(--muted-foreground)}
#tinygrail-tools-portal :is(.tg-order-head,.tg-auction-row)>button:not(:first-child){justify-content:end;padding-inline:0}
.tinygrail-tools .tg-book-toggle{min-width:0;display:flex;align-items:center;gap:6px;padding-block:4px}
.tinygrail-tools .tg-book-toggle svg{flex-shrink:0;color:var(--muted-foreground)}
.tinygrail-tools .tg-book-toggle:is(:hover,[aria-expanded=true]){color:var(--primary)}
.tinygrail-tools .tg-character-link{display:inline-grid;place-items:center;flex:none;width:24px;height:24px;border-radius:6px;color:var(--muted-foreground)}
.tinygrail-tools .tg-character-link:is(:hover,:focus-visible){color:var(--primary);background:var(--secondary)}
.tinygrail-tools .tg-current{color:#b8d4ee}
.tinygrail-tools .tg-temple-tier{padding:10px 12px;background:var(--card);border:1px solid var(--border);border-radius:12px;text-align:left;font-size:13px;font-variant-numeric:tabular-nums}
.tinygrail-tools .tg-temple-tier span{display:flex;justify-content:space-between;gap:4px}
.tinygrail-tools .tg-temple-tier small{display:block;margin-top:4px;color:var(--muted-foreground)}
.tinygrail-tools .tg-temple-tier:hover{background:var(--secondary)}
.tinygrail-tools .tg-temple-tier[aria-pressed=true]{color:var(--primary);border-color:var(--primary);background:color-mix(in srgb,var(--primary) 9%,var(--card))}
.tinygrail-tools .tg-temple-grid{display:grid;grid-template-columns:minmax(0,1fr) 13% 9% 14% 8% 10% 11% 8%;gap:6px;padding:10px;align-items:center;text-align:right;font-size:12px;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
.tinygrail-tools .tg-temple-head{color:var(--muted-foreground);font-size:11px}
.tinygrail-tools .tg-temple-head button{display:flex;align-items:center;justify-content:end}
.tinygrail-tools .tg-temple-head button:first-child{justify-content:start}
.tinygrail-tools .tg-trade-side{display:grid;align-content:start;gap:9px;background:var(--card);border-radius:9px;padding:12px;font-variant-numeric:tabular-nums}
.tinygrail-tools .tg-trade-side>strong{color:var(--foreground);font-size:13px}
.tinygrail-tools .tg-trade-side input{margin-top:4px}
.tinygrail-tools .tg-ask-tier{display:grid;grid-template-columns:repeat(3,1fr);width:100%;padding:5px 0;border-radius:4px;text-align:left}
.tinygrail-tools .tg-ask-tier:hover{background:var(--secondary)}
.tinygrail-tools .tg-ask-tier[aria-pressed=true]{background:#66dfc21c;color:#66dfc2}
@media (max-width: 830px){.tinygrail-tools .tg-temple-tier{padding:8px;font-size:12px}
.tinygrail-tools .tg-temple-tier span{flex-wrap:wrap}
.tinygrail-tools .tg-temple-head{display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px}
.tinygrail-tools .tg-temple-row{grid-template-columns:repeat(4,minmax(0,1fr));text-align:left}
.tinygrail-tools .tg-temple-row>:first-child{grid-column:span 4}
.tinygrail-tools .tg-temple-row>:nth-child(2){grid-column:span 2}
.tinygrail-tools .tg-temple-row>[data-label]:before{content:attr(data-label);display:block;font-weight:400;color:var(--muted-foreground);font-size:10px}
}
.tinygrail-tools .tg-temple-choice{display:grid;grid-template-columns:minmax(0,1fr) 16% 32% 17%;width:100%;align-items:center;text-align:right;gap:6px;padding:10px;border:1px solid transparent;border-radius:8px;font-size:12px;font-variant-numeric:tabular-nums}
.tinygrail-tools .tg-temple-choice:hover{background:var(--secondary)}
.tinygrail-tools .tg-temple-choice[aria-pressed=true]{background:#66dfc210;border-color:var(--primary)}
.tinygrail-tools :is(.tg-book,.tg-auction-editor){text-align:left;background:#101824;border:1px solid #2e4157;border-radius:10px;padding:10px 12px;margin:2px 8px 10px;font-size:12px;color:#b8c6da}
.tinygrail-tools .tg-level{flex:none;display:inline-flex;align-items:center;padding:1px 5px;border-radius:5px;color:#101824;font-size:10px;font-weight:700;line-height:1.4;white-space:nowrap}
.tinygrail-tools .tg-level-unknown{color:#aab5c4;background:#293749}
.tinygrail-tools .tg-book-tabs{display:flex;align-items:center;gap:12px;margin-bottom:8px}
.tinygrail-tools .tg-mine{color:#ffcf73;font-size:11px;margin-right:6px}
.tinygrail-tools .tg-quote[data-mine=true]{--book-tone: #ffcf73;box-shadow:inset 2px 0 #ffbd55;background:#ffb03e0a}
.tinygrail-tools .tg-quote[data-mine=true] span{position:relative}
.tinygrail-tools .tg-spend{width:6rem;flex:none;text-align:right;font-variant-numeric:tabular-nums}
@media (min-width: 701px){#tinygrail-tools-portal .tg-auction-row{grid-template-columns:minmax(0,1fr) 10% 11% 15% 11% 14% 64px}
}
.tinygrail-tools .tg-book-tabs button{padding:4px 9px;border-radius:6px}
.tinygrail-tools .tg-book-tabs button:hover{background:#263447;color:var(--foreground)}
.tinygrail-tools .tg-side{--book-tone: #ff8fa7;max-height:156px;overflow-y:auto;font-variant-numeric:tabular-nums;font-size:11px}
.tinygrail-tools .tg-side+.tg-side{--book-tone: #63ddbb}
.tinygrail-tools :is(.tg-side-head,.tg-quote){display:flex;justify-content:space-between;gap:4px;position:relative;padding:4px 7px;overflow-wrap:anywhere}
.tinygrail-tools .tg-side-head{position:sticky;top:0;background:#101824;z-index:1}
.tinygrail-tools .tg-side :is(strong,.tg-quote span:first-of-type){color:var(--book-tone)}
.tinygrail-tools .tg-quote i{position:absolute;inset:1px 0 1px auto;background:var(--book-tone);opacity:.12}
.tinygrail-tools .tg-distribution{display:grid;grid-template-columns:auto minmax(0,1fr);align-items:center;width:100%;gap:14px;font-variant-numeric:tabular-nums}
.tinygrail-tools .tg-ring-caption{position:absolute;top:0;right:0;bottom:0;left:0;display:flex;flex-direction:column;justify-content:center;align-items:center;color:var(--muted-foreground);pointer-events:none;font-size:11px}
.tinygrail-tools .tg-ring-caption strong{font-size:19px;color:var(--foreground)}
.tinygrail-tools .tg-legend{max-height:158px;overflow-y:auto;padding:2px}
.tinygrail-tools .tg-legend button{width:100%;display:grid;grid-template-columns:8px 1fr auto 44px;align-items:center;padding:5px 6px;gap:6px;border-radius:6px;font-size:11px;text-align:right;color:var(--muted-foreground)}
.tinygrail-tools .tg-legend button:is(:hover,[aria-pressed=true]){background:var(--secondary);color:var(--foreground)}
.tinygrail-tools .tg-legend i{width:8px;height:8px;border-radius:50%}
.tinygrail-tools .tg-legend span:first-of-type{text-align:left;white-space:nowrap}
.tinygrail-tools .tg-legend strong{color:var(--foreground)}
.tinygrail-tools .tg-auction-editor{display:grid;gap:10px}
.tinygrail-tools .tg-auction-editor strong{color:var(--foreground)}
.tinygrail-tools .tg-auction-editor input{margin-top:4px}
.tinygrail-tools .tg-auction-metrics{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}
.tinygrail-tools .tg-auction-metrics>div{background:#1c293a;padding:7px 10px;border-radius:8px}
.tinygrail-tools .tg-auction-metrics strong{display:block;font-size:14px;color:var(--primary)}
@media (min-width: 640px) and (max-width: 790px),(max-width: 414px){.tinygrail-tools .tg-distribution{grid-template-columns:1fr;justify-items:center;gap:6px}
.tinygrail-tools .tg-legend{width:100%;max-height:136px}
}
@media (max-width: 700px){.tinygrail-tools .tg-temple-choice{grid-template-columns:minmax(0,1fr) auto}
.tinygrail-tools .tg-temple-choice :nth-child(3){text-align:left}
#tinygrail-tools-portal [data-slot=dialog-content]{width:calc(100vw - 16px);max-width:calc(100vw - 16px);max-height:calc(100dvh - 24px);border-radius:16px}
#tinygrail-tools-portal .tg-header{grid-template-columns:auto 1fr;padding:14px;gap:10px}
#tinygrail-tools-portal .tg-header>div:first-of-type{padding-right:33px}
#tinygrail-tools-portal .tg-actions{grid-column:1 / -1}
#tinygrail-tools-portal .tg-actions button{flex:1}
#tinygrail-tools-portal .tg-body{padding:10px;gap:10px}
#tinygrail-tools-portal .tg-section{padding:10px}
#tinygrail-tools-portal .tg-stat{padding:9px;gap:6px}
.tinygrail-tools .tg-number{font-size:14px}
.tinygrail-tools .tg-characters{grid-template-columns:minmax(0,1fr);gap:5px}
.tinygrail-tools .tg-characters>:nth-child(2){flex-direction:row}
.tinygrail-tools .tg-characters>:nth-child(2) svg{transform:rotate(90deg)}
#tinygrail-tools-portal :is(.tg-order-head,.tg-auction-head){display:flex;flex-wrap:wrap;justify-content:space-between;padding:6px;gap:2px}
#tinygrail-tools-portal :is(.tg-order-head,.tg-auction-head)>span{display:none}
#tinygrail-tools-portal :is(.tg-order-row,.tg-auction-row:not(.tg-auction-head)){grid-template-columns:repeat(4,minmax(0,1fr));font-size:11px;padding-inline:6px;gap:4px}
.tinygrail-tools :is(.tg-order-row,.tg-auction-row:not(.tg-auction-head))>:first-child{grid-column:1 / 4;font-size:13px;font-weight:600}
.tinygrail-tools :is(.tg-order-row,.tg-auction-row:not(.tg-auction-head))>:last-child{grid-row:1;grid-column:4}
#tinygrail-tools-portal .tg-auction-row:not(.tg-auction-head){grid-template-columns:repeat(5,minmax(0,1fr))}
#tinygrail-tools-portal .tg-auction-row:not(.tg-auction-head)>:first-child{grid-column:1 / 5}
#tinygrail-tools-portal .tg-auction-row:not(.tg-auction-head)>:last-child{grid-column:5}
#tinygrail-tools-portal .tg-auction-history>div{display:grid;grid-template-columns:minmax(0,1fr) 22% 22% 18%;gap:4px;font-size:10px}
#tinygrail-tools-portal .tg-auction-history>div>span{width:auto;overflow-wrap:anywhere}
.tinygrail-tools .tg-auction-metrics{grid-template-columns:repeat(2,minmax(0,1fr))}
.tinygrail-tools :is(.tg-auction-editor,.tg-book){margin-inline:2px;padding:8px}
.tinygrail-tools .tg-side :is(.tg-quote,.tg-side-head){padding-inline:2px}
}
@media (max-width: 440px){#tinygrail-tools-portal .tg-stat-icon{display:none}
#tinygrail-tools-portal .tg-auctions .tg-auction-row{font-size:11px;padding-inline:5px}
}
@media (max-height: 460px){#tinygrail-tools-portal .tg-header [data-slot=dialog-description]{display:none}
}
@media (prefers-reduced-motion: reduce){.tinygrail-tools *{animation-duration:1ms!important;transition-duration:0s!important}
}
#tinygrail-tools-launcher[data-site=bangumi] .tg-dock{--dock-bottom: max(43px, env(safe-area-inset-bottom));--dock-right: max(28px, env(safe-area-inset-right));right:var(--dock-right)}
#tinygrail-tools-launcher[data-site=bangumi] .tg-dock .tg-launch{width:32px;min-height:32px;padding:0;justify-content:center;box-shadow:0 2px 6px #030a1633}
#tinygrail-tools-launcher[data-site=bangumi] .tg-launch span{display:none}
#tinygrail-tools-launcher[data-site=bangumi] #tg-tool-list{position:absolute;bottom:0;right:84px;max-height:calc(100dvh - var(--dock-bottom) - 12px);max-width:calc(100vw - var(--dock-right) - 96px)}
.tinygrail-tools :is(a,button,input,select,textarea){font-family:inherit}
.tinygrail-tools a:any-link{text-decoration:none}
.tinygrail-tools :is(input,select,textarea){box-shadow:none;transition:none}
#tinygrail-tools-portal input[inputmode=decimal].bg-background{background:var(--background);color:var(--foreground);border:0;padding:.375rem .5rem}
 `);

(function() {
  "use strict";
  var Ul = Object.defineProperty, Hl = (e, t, r) => t in e ? Ul(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r, ta = (e, t, r) => Hl(e, typeof t != "symbol" ? t + "" : t, r), Xt, W, ra, et, na, aa, Fr, ia, Wr, Br, Ur, la, _t = {}, sa = [], Rl = /acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i, Qt = Array.isArray;
  function Ze(e, t) {
    for (var r in t) e[r] = t[r];
    return e;
  }
  function Hr(e) {
    e && e.parentNode && e.parentNode.removeChild(e);
  }
  function kt(e, t, r) {
    var a, i, l, s = {};
    for (l in t) l == "key" ? a = t[l] : l == "ref" ? i = t[l] : s[l] = t[l];
    if (arguments.length > 2 && (s.children = arguments.length > 3 ? Xt.call(arguments, 2) : r), typeof e == "function" && e.defaultProps != null) for (l in e.defaultProps) s[l] === void 0 && (s[l] = e.defaultProps[l]);
    return Yt(e, s, a, i, null);
  }
  function Yt(e, t, r, a, i) {
    var l = { type: e, props: t, key: r, ref: a, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: void 0, __v: i ?? ++ra, __i: -1, __u: 0 };
    return i == null && W.vnode != null && W.vnode(l), l;
  }
  function Q(e) {
    return e.children;
  }
  function Ue(e, t) {
    this.props = e, this.context = t;
  }
  function ot(e, t) {
    if (t == null) return e.__ ? ot(e.__, e.__i + 1) : null;
    for (var r; t < e.__k.length; t++) if ((r = e.__k[t]) != null && r.__e != null) return r.__e;
    return typeof e.type == "function" ? ot(e) : null;
  }
  function oa(e) {
    var t, r;
    if ((e = e.__) != null && e.__c != null) {
      for (e.__e = e.__c.base = null, t = 0; t < e.__k.length; t++) if ((r = e.__k[t]) != null && r.__e != null) {
        e.__e = e.__c.base = r.__e;
        break;
      }
      return oa(e);
    }
  }
  function Rr(e) {
    (!e.__d && (e.__d = !0) && et.push(e) && !er.__r++ || na !== W.debounceRendering) && ((na = W.debounceRendering) || aa)(er);
  }
  function er() {
    var e, t, r, a, i, l, s, o;
    for (et.sort(Fr); e = et.shift(); ) e.__d && (t = et.length, a = void 0, l = (i = (r = e).__v).__e, s = [], o = [], r.__P && ((a = Ze({}, i)).__v = i.__v + 1, W.vnode && W.vnode(a), qr(r.__P, a, i, r.__n, r.__P.namespaceURI, 32 & i.__u ? [l] : null, s, l ?? ot(i), !!(32 & i.__u), o), a.__v = i.__v, a.__.__k[a.__i] = a, ma(s, a, o), a.__e != l && oa(a)), et.length > t && et.sort(Fr));
    er.__r = 0;
  }
  function ca(e, t, r, a, i, l, s, o, c, d, h) {
    var u, m, f, v, g, _, p = a && a.__k || sa, b = t.length;
    for (c = ql(r, t, p, c, b), u = 0; u < b; u++) (f = r.__k[u]) != null && (m = f.__i === -1 ? _t : p[f.__i] || _t, f.__i = u, _ = qr(e, f, m, i, l, s, o, c, d, h), v = f.__e, f.ref && m.ref != f.ref && (m.ref && Jr(m.ref, null, f), h.push(f.ref, f.__c || v, f)), g == null && v != null && (g = v), 4 & f.__u || m.__k === f.__k ? c = da(f, c, e) : typeof f.type == "function" && _ !== void 0 ? c = _ : v && (c = v.nextSibling), f.__u &= -7);
    return r.__e = g, c;
  }
  function ql(e, t, r, a, i) {
    var l, s, o, c, d, h = r.length, u = h, m = 0;
    for (e.__k = new Array(i), l = 0; l < i; l++) (s = t[l]) != null && typeof s != "boolean" && typeof s != "function" ? (c = l + m, (s = e.__k[l] = typeof s == "string" || typeof s == "number" || typeof s == "bigint" || s.constructor == String ? Yt(null, s, null, null, null) : Qt(s) ? Yt(Q, { children: s }, null, null, null) : s.constructor === void 0 && s.__b > 0 ? Yt(s.type, s.props, s.key, s.ref ? s.ref : null, s.__v) : s).__ = e, s.__b = e.__b + 1, o = null, (d = s.__i = Jl(s, r, c, u)) !== -1 && (u--, (o = r[d]) && (o.__u |= 2)), o == null || o.__v === null ? (d == -1 && m--, typeof s.type != "function" && (s.__u |= 4)) : d != c && (d == c - 1 ? m-- : d == c + 1 ? m++ : (d > c ? m-- : m++, s.__u |= 4))) : e.__k[l] = null;
    if (u) for (l = 0; l < h; l++) (o = r[l]) != null && (2 & o.__u) == 0 && (o.__e == a && (a = ot(o)), fa(o, o));
    return a;
  }
  function da(e, t, r) {
    var a, i;
    if (typeof e.type == "function") {
      for (a = e.__k, i = 0; a && i < a.length; i++) a[i] && (a[i].__ = e, t = da(a[i], t, r));
      return t;
    }
    e.__e != t && (t && e.type && !r.contains(t) && (t = ot(e)), r.insertBefore(e.__e, t || null), t = e.__e);
    do
      t = t && t.nextSibling;
    while (t != null && t.nodeType == 8);
    return t;
  }
  function tr(e, t) {
    return t = t || [], e == null || typeof e == "boolean" || (Qt(e) ? e.some(function(r) {
      tr(r, t);
    }) : t.push(e)), t;
  }
  function Jl(e, t, r, a) {
    var i, l, s = e.key, o = e.type, c = t[r];
    if (c === null || c && s == c.key && o === c.type && (2 & c.__u) == 0) return r;
    if (a > (c != null && (2 & c.__u) == 0 ? 1 : 0)) for (i = r - 1, l = r + 1; i >= 0 || l < t.length; ) {
      if (i >= 0) {
        if ((c = t[i]) && (2 & c.__u) == 0 && s == c.key && o === c.type) return i;
        i--;
      }
      if (l < t.length) {
        if ((c = t[l]) && (2 & c.__u) == 0 && s == c.key && o === c.type) return l;
        l++;
      }
    }
    return -1;
  }
  function ua(e, t, r) {
    t[0] == "-" ? e.setProperty(t, r ?? "") : e[t] = r == null ? "" : typeof r != "number" || Rl.test(t) ? r : r + "px";
  }
  function rr(e, t, r, a, i) {
    var l;
    e: if (t == "style") if (typeof r == "string") e.style.cssText = r;
    else {
      if (typeof a == "string" && (e.style.cssText = a = ""), a) for (t in a) r && t in r || ua(e.style, t, "");
      if (r) for (t in r) a && r[t] === a[t] || ua(e.style, t, r[t]);
    }
    else if (t[0] == "o" && t[1] == "n") l = t != (t = t.replace(ia, "$1")), t = t.toLowerCase() in e || t == "onFocusOut" || t == "onFocusIn" ? t.toLowerCase().slice(2) : t.slice(2), e.l || (e.l = {}), e.l[t + l] = r, r ? a ? r.u = a.u : (r.u = Wr, e.addEventListener(t, l ? Ur : Br, l)) : e.removeEventListener(t, l ? Ur : Br, l);
    else {
      if (i == "http://www.w3.org/2000/svg") t = t.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
      else if (t != "width" && t != "height" && t != "href" && t != "list" && t != "form" && t != "tabIndex" && t != "download" && t != "rowSpan" && t != "colSpan" && t != "role" && t != "popover" && t in e) try {
        e[t] = r ?? "";
        break e;
      } catch {
      }
      typeof r == "function" || (r == null || r === !1 && t[4] != "-" ? e.removeAttribute(t) : e.setAttribute(t, t == "popover" && r == 1 ? "" : r));
    }
  }
  function ha(e) {
    return function(t) {
      if (this.l) {
        var r = this.l[t.type + e];
        if (t.t == null) t.t = Wr++;
        else if (t.t < r.u) return;
        return r(W.event ? W.event(t) : t);
      }
    };
  }
  function qr(e, t, r, a, i, l, s, o, c, d) {
    var h, u, m, f, v, g, _, p, b, y, w, N, C, A, E, O, L, V = t.type;
    if (t.constructor !== void 0) return null;
    128 & r.__u && (c = !!(32 & r.__u), l = [o = t.__e = r.__e]), (h = W.__b) && h(t);
    e: if (typeof V == "function") try {
      if (p = t.props, b = "prototype" in V && V.prototype.render, y = (h = V.contextType) && a[h.__c], w = h ? y ? y.props.value : h.__ : a, r.__c ? _ = (u = t.__c = r.__c).__ = u.__E : (b ? t.__c = u = new V(p, w) : (t.__c = u = new Ue(p, w), u.constructor = V, u.render = Kl), y && y.sub(u), u.props = p, u.state || (u.state = {}), u.context = w, u.__n = a, m = u.__d = !0, u.__h = [], u._sb = []), b && u.__s == null && (u.__s = u.state), b && V.getDerivedStateFromProps != null && (u.__s == u.state && (u.__s = Ze({}, u.__s)), Ze(u.__s, V.getDerivedStateFromProps(p, u.__s))), f = u.props, v = u.state, u.__v = t, m) b && V.getDerivedStateFromProps == null && u.componentWillMount != null && u.componentWillMount(), b && u.componentDidMount != null && u.__h.push(u.componentDidMount);
      else {
        if (b && V.getDerivedStateFromProps == null && p !== f && u.componentWillReceiveProps != null && u.componentWillReceiveProps(p, w), !u.__e && (u.shouldComponentUpdate != null && u.shouldComponentUpdate(p, u.__s, w) === !1 || t.__v == r.__v)) {
          for (t.__v != r.__v && (u.props = p, u.state = u.__s, u.__d = !1), t.__e = r.__e, t.__k = r.__k, t.__k.some(function(H) {
            H && (H.__ = t);
          }), N = 0; N < u._sb.length; N++) u.__h.push(u._sb[N]);
          u._sb = [], u.__h.length && s.push(u);
          break e;
        }
        u.componentWillUpdate != null && u.componentWillUpdate(p, u.__s, w), b && u.componentDidUpdate != null && u.__h.push(function() {
          u.componentDidUpdate(f, v, g);
        });
      }
      if (u.context = w, u.props = p, u.__P = e, u.__e = !1, C = W.__r, A = 0, b) {
        for (u.state = u.__s, u.__d = !1, C && C(t), h = u.render(u.props, u.state, u.context), E = 0; E < u._sb.length; E++) u.__h.push(u._sb[E]);
        u._sb = [];
      } else do
        u.__d = !1, C && C(t), h = u.render(u.props, u.state, u.context), u.state = u.__s;
      while (u.__d && ++A < 25);
      u.state = u.__s, u.getChildContext != null && (a = Ze(Ze({}, a), u.getChildContext())), b && !m && u.getSnapshotBeforeUpdate != null && (g = u.getSnapshotBeforeUpdate(f, v)), o = ca(e, Qt(O = h != null && h.type === Q && h.key == null ? h.props.children : h) ? O : [O], t, r, a, i, l, s, o, c, d), u.base = t.__e, t.__u &= -161, u.__h.length && s.push(u), _ && (u.__E = u.__ = null);
    } catch (H) {
      if (t.__v = null, c || l != null) if (H.then) {
        for (t.__u |= c ? 160 : 128; o && o.nodeType == 8 && o.nextSibling; ) o = o.nextSibling;
        l[l.indexOf(o)] = null, t.__e = o;
      } else for (L = l.length; L--; ) Hr(l[L]);
      else t.__e = r.__e, t.__k = r.__k;
      W.__e(H, t, r);
    }
    else l == null && t.__v == r.__v ? (t.__k = r.__k, t.__e = r.__e) : o = t.__e = Gl(r.__e, t, r, a, i, l, s, c, d);
    return (h = W.diffed) && h(t), 128 & t.__u ? void 0 : o;
  }
  function ma(e, t, r) {
    for (var a = 0; a < r.length; a++) Jr(r[a], r[++a], r[++a]);
    W.__c && W.__c(t, e), e.some(function(i) {
      try {
        e = i.__h, i.__h = [], e.some(function(l) {
          l.call(i);
        });
      } catch (l) {
        W.__e(l, i.__v);
      }
    });
  }
  function Gl(e, t, r, a, i, l, s, o, c) {
    var d, h, u, m, f, v, g, _ = r.props, p = t.props, b = t.type;
    if (b == "svg" ? i = "http://www.w3.org/2000/svg" : b == "math" ? i = "http://www.w3.org/1998/Math/MathML" : i || (i = "http://www.w3.org/1999/xhtml"), l != null) {
      for (d = 0; d < l.length; d++) if ((f = l[d]) && "setAttribute" in f == !!b && (b ? f.localName == b : f.nodeType == 3)) {
        e = f, l[d] = null;
        break;
      }
    }
    if (e == null) {
      if (b == null) return document.createTextNode(p);
      e = document.createElementNS(i, b, p.is && p), o && (W.__m && W.__m(t, l), o = !1), l = null;
    }
    if (b === null) _ === p || o && e.data === p || (e.data = p);
    else {
      if (l = l && Xt.call(e.childNodes), _ = r.props || _t, !o && l != null) for (_ = {}, d = 0; d < e.attributes.length; d++) _[(f = e.attributes[d]).name] = f.value;
      for (d in _) if (f = _[d], d != "children") {
        if (d == "dangerouslySetInnerHTML") u = f;
        else if (!(d in p)) {
          if (d == "value" && "defaultValue" in p || d == "checked" && "defaultChecked" in p) continue;
          rr(e, d, null, f, i);
        }
      }
      for (d in p) f = p[d], d == "children" ? m = f : d == "dangerouslySetInnerHTML" ? h = f : d == "value" ? v = f : d == "checked" ? g = f : o && typeof f != "function" || _[d] === f || rr(e, d, f, _[d], i);
      if (h) o || u && (h.__html === u.__html || h.__html === e.innerHTML) || (e.innerHTML = h.__html), t.__k = [];
      else if (u && (e.innerHTML = ""), ca(e, Qt(m) ? m : [m], t, r, a, b == "foreignObject" ? "http://www.w3.org/1999/xhtml" : i, l, s, l ? l[0] : r.__k && ot(r, 0), o, c), l != null) for (d = l.length; d--; ) Hr(l[d]);
      o || (d = "value", b == "progress" && v == null ? e.removeAttribute("value") : v !== void 0 && (v !== e[d] || b == "progress" && !v || b == "option" && v !== _[d]) && rr(e, d, v, _[d], i), d = "checked", g !== void 0 && g !== e[d] && rr(e, d, g, _[d], i));
    }
    return e;
  }
  function Jr(e, t, r) {
    try {
      if (typeof e == "function") {
        var a = typeof e.__u == "function";
        a && e.__u(), a && t == null || (e.__u = e(t));
      } else e.current = t;
    } catch (i) {
      W.__e(i, r);
    }
  }
  function fa(e, t, r) {
    var a, i;
    if (W.unmount && W.unmount(e), (a = e.ref) && (a.current && a.current !== e.__e || Jr(a, null, t)), (a = e.__c) != null) {
      if (a.componentWillUnmount) try {
        a.componentWillUnmount();
      } catch (l) {
        W.__e(l, t);
      }
      a.base = a.__P = null;
    }
    if (a = e.__k) for (i = 0; i < a.length; i++) a[i] && fa(a[i], t, r || typeof e.type != "function");
    r || Hr(e.__e), e.__c = e.__ = e.__e = void 0;
  }
  function Kl(e, t, r) {
    return this.constructor(e, r);
  }
  function It(e, t, r) {
    var a, i, l, s;
    t == document && (t = document.documentElement), W.__ && W.__(e, t), i = (a = typeof r == "function") ? null : r && r.__k || t.__k, l = [], s = [], qr(t, e = (!a && r || t).__k = kt(Q, null, [e]), i || _t, _t, t.namespaceURI, !a && r ? [r] : i ? null : t.firstChild ? Xt.call(t.childNodes) : null, l, !a && r ? r : i ? i.__e : t.firstChild, a, s), ma(l, e, s);
  }
  function pa(e, t) {
    It(e, t, pa);
  }
  function Gr(e, t) {
    var r = { __c: t = "__cC" + la++, __: e, Consumer: function(a, i) {
      return a.children(i);
    }, Provider: function(a) {
      var i, l;
      return this.getChildContext || (i = /* @__PURE__ */ new Set(), (l = {})[t] = this, this.getChildContext = function() {
        return l;
      }, this.componentWillUnmount = function() {
        i = null;
      }, this.shouldComponentUpdate = function(s) {
        this.props.value !== s.value && i.forEach(function(o) {
          o.__e = !0, Rr(o);
        });
      }, this.sub = function(s) {
        i.add(s);
        var o = s.componentWillUnmount;
        s.componentWillUnmount = function() {
          i && i.delete(s), o && o.call(s);
        };
      }), a.children;
    } };
    return r.Provider.__ = r.Consumer.contextType = r;
  }
  Xt = sa.slice, W = { __e: function(e, t, r, a) {
    for (var i, l, s; t = t.__; ) if ((i = t.__c) && !i.__) try {
      if ((l = i.constructor) && l.getDerivedStateFromError != null && (i.setState(l.getDerivedStateFromError(e)), s = i.__d), i.componentDidCatch != null && (i.componentDidCatch(e, a || {}), s = i.__d), s) return i.__E = i;
    } catch (o) {
      e = o;
    }
    throw e;
  } }, ra = 0, Ue.prototype.setState = function(e, t) {
    var r;
    r = this.__s != null && this.__s !== this.state ? this.__s : this.__s = Ze({}, this.state), typeof e == "function" && (e = e(Ze({}, r), this.props)), e && Ze(r, e), e != null && this.__v && (t && this._sb.push(t), Rr(this));
  }, Ue.prototype.forceUpdate = function(e) {
    this.__v && (this.__e = !0, e && this.__h.push(e), Rr(this));
  }, Ue.prototype.render = Q, et = [], aa = typeof Promise == "function" ? Promise.prototype.then.bind(Promise.resolve()) : setTimeout, Fr = function(e, t) {
    return e.__v.__b - t.__v.__b;
  }, er.__r = 0, ia = /(PointerCapture)$|Capture$/i, Wr = 0, Br = ha(!1), Ur = ha(!0), la = 0;
  var tt, le, Kr, ga, Ct = 0, va = [], oe = W, ba = oe.__b, wa = oe.__r, ya = oe.diffed, xa = oe.__c, Na = oe.unmount, _a = oe.__;
  function St(e, t) {
    oe.__h && oe.__h(le, e, Ct || t), Ct = 0;
    var r = le.__H || (le.__H = { __: [], __h: [] });
    return e >= r.__.length && r.__.push({}), r.__[e];
  }
  function k(e) {
    return Ct = 1, Zl(Ia, e);
  }
  function Zl(e, t, r) {
    var a = St(tt++, 2);
    if (a.t = e, !a.__c && (a.__ = [Ia(void 0, t), function(o) {
      var c = a.__N ? a.__N[0] : a.__[0], d = a.t(c, o);
      c !== d && (a.__N = [d, a.__[1]], a.__c.setState({}));
    }], a.__c = le, !le.u)) {
      var i = function(o, c, d) {
        if (!a.__c.__H) return !0;
        var h = a.__c.__H.__.filter(function(m) {
          return !!m.__c;
        });
        if (h.every(function(m) {
          return !m.__N;
        })) return !l || l.call(this, o, c, d);
        var u = a.__c.props !== o;
        return h.forEach(function(m) {
          if (m.__N) {
            var f = m.__[0];
            m.__ = m.__N, m.__N = void 0, f !== m.__[0] && (u = !0);
          }
        }), l && l.call(this, o, c, d) || u;
      };
      le.u = !0;
      var l = le.shouldComponentUpdate, s = le.componentWillUpdate;
      le.componentWillUpdate = function(o, c, d) {
        if (this.__e) {
          var h = l;
          l = void 0, i(o, c, d), l = h;
        }
        s && s.call(this, o, c, d);
      }, le.shouldComponentUpdate = i;
    }
    return a.__N || a.__;
  }
  function U(e, t) {
    var r = St(tt++, 3);
    !oe.__s && Xr(r.__H, t) && (r.__ = e, r.i = t, le.__H.__h.push(r));
  }
  function Xl(e, t) {
    var r = St(tt++, 4);
    !oe.__s && Xr(r.__H, t) && (r.__ = e, r.i = t, le.__h.push(r));
  }
  function be(e) {
    return Ct = 5, ce(function() {
      return { current: e };
    }, []);
  }
  function ce(e, t) {
    var r = St(tt++, 7);
    return Xr(r.__H, t) && (r.__ = e(), r.__H = t, r.__h = e), r.__;
  }
  function Ql(e, t) {
    return Ct = 8, ce(function() {
      return e;
    }, t);
  }
  function nr(e) {
    var t = le.context[e.__c], r = St(tt++, 9);
    return r.c = e, t ? (r.__ == null && (r.__ = !0, t.sub(le)), t.props.value) : e.__;
  }
  function Yl() {
    for (var e; e = va.shift(); ) if (e.__P && e.__H) try {
      e.__H.__h.forEach(ar), e.__H.__h.forEach(Zr), e.__H.__h = [];
    } catch (t) {
      e.__H.__h = [], oe.__e(t, e.__v);
    }
  }
  oe.__b = function(e) {
    le = null, ba && ba(e);
  }, oe.__ = function(e, t) {
    e && t.__k && t.__k.__m && (e.__m = t.__k.__m), _a && _a(e, t);
  }, oe.__r = function(e) {
    wa && wa(e), tt = 0;
    var t = (le = e.__c).__H;
    t && (Kr === le ? (t.__h = [], le.__h = [], t.__.forEach(function(r) {
      r.__N && (r.__ = r.__N), r.i = r.__N = void 0;
    })) : (t.__h.forEach(ar), t.__h.forEach(Zr), t.__h = [], tt = 0)), Kr = le;
  }, oe.diffed = function(e) {
    ya && ya(e);
    var t = e.__c;
    t && t.__H && (t.__H.__h.length && (va.push(t) !== 1 && ga === oe.requestAnimationFrame || ((ga = oe.requestAnimationFrame) || es)(Yl)), t.__H.__.forEach(function(r) {
      r.i && (r.__H = r.i), r.i = void 0;
    })), Kr = le = null;
  }, oe.__c = function(e, t) {
    t.some(function(r) {
      try {
        r.__h.forEach(ar), r.__h = r.__h.filter(function(a) {
          return !a.__ || Zr(a);
        });
      } catch (a) {
        t.some(function(i) {
          i.__h && (i.__h = []);
        }), t = [], oe.__e(a, r.__v);
      }
    }), xa && xa(e, t);
  }, oe.unmount = function(e) {
    Na && Na(e);
    var t, r = e.__c;
    r && r.__H && (r.__H.__.forEach(function(a) {
      try {
        ar(a);
      } catch (i) {
        t = i;
      }
    }), r.__H = void 0, t && oe.__e(t, r.__v));
  };
  var ka = typeof requestAnimationFrame == "function";
  function es(e) {
    var t, r = function() {
      clearTimeout(a), ka && cancelAnimationFrame(t), setTimeout(e);
    }, a = setTimeout(r, 100);
    ka && (t = requestAnimationFrame(r));
  }
  function ar(e) {
    var t = le, r = e.__c;
    typeof r == "function" && (e.__c = void 0, r()), le = t;
  }
  function Zr(e) {
    var t = le;
    e.__c = e.__(), le = t;
  }
  function Xr(e, t) {
    return !e || e.length !== t.length || t.some(function(r, a) {
      return r !== e[a];
    });
  }
  function Ia(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function ts(e, t) {
    for (var r in t) e[r] = t[r];
    return e;
  }
  function Ca(e, t) {
    for (var r in e) if (r !== "__source" && !(r in t)) return !0;
    for (var a in t) if (a !== "__source" && e[a] !== t[a]) return !0;
    return !1;
  }
  function Sa(e, t) {
    this.props = e, this.context = t;
  }
  (Sa.prototype = new Ue()).isPureReactComponent = !0, Sa.prototype.shouldComponentUpdate = function(e, t) {
    return Ca(this.props, e) || Ca(this.state, t);
  };
  var Aa = W.__b;
  W.__b = function(e) {
    e.type && e.type.__f && e.ref && (e.props.ref = e.ref, e.ref = null), Aa && Aa(e);
  };
  var rs = W.__e;
  W.__e = function(e, t, r, a) {
    if (e.then) {
      for (var i, l = t; l = l.__; ) if ((i = l.__c) && i.__c) return t.__e == null && (t.__e = r.__e, t.__k = r.__k), i.__c(e, t);
    }
    rs(e, t, r, a);
  };
  var Ea = W.unmount;
  function Ma(e, t, r) {
    return e && (e.__c && e.__c.__H && (e.__c.__H.__.forEach(function(a) {
      typeof a.__c == "function" && a.__c();
    }), e.__c.__H = null), (e = ts({}, e)).__c != null && (e.__c.__P === r && (e.__c.__P = t), e.__c = null), e.__k = e.__k && e.__k.map(function(a) {
      return Ma(a, t, r);
    })), e;
  }
  function $a(e, t, r) {
    return e && r && (e.__v = null, e.__k = e.__k && e.__k.map(function(a) {
      return $a(a, t, r);
    }), e.__c && e.__c.__P === t && (e.__e && r.appendChild(e.__e), e.__c.__e = !0, e.__c.__P = r)), e;
  }
  function Qr() {
    this.__u = 0, this.o = null, this.__b = null;
  }
  function Pa(e) {
    var t = e.__.__c;
    return t && t.__a && t.__a(e);
  }
  function ir() {
    this.i = null, this.l = null;
  }
  W.unmount = function(e) {
    var t = e.__c;
    t && t.__R && t.__R(), t && 32 & e.__u && (e.type = null), Ea && Ea(e);
  }, (Qr.prototype = new Ue()).__c = function(e, t) {
    var r = t.__c, a = this;
    a.o == null && (a.o = []), a.o.push(r);
    var i = Pa(a.__v), l = !1, s = function() {
      l || (l = !0, r.__R = null, i ? i(o) : o());
    };
    r.__R = s;
    var o = function() {
      if (!--a.__u) {
        if (a.state.__a) {
          var c = a.state.__a;
          a.__v.__k[0] = $a(c, c.__c.__P, c.__c.__O);
        }
        var d;
        for (a.setState({ __a: a.__b = null }); d = a.o.pop(); ) d.forceUpdate();
      }
    };
    a.__u++ || 32 & t.__u || a.setState({ __a: a.__b = a.__v.__k[0] }), e.then(s, s);
  }, Qr.prototype.componentWillUnmount = function() {
    this.o = [];
  }, Qr.prototype.render = function(e, t) {
    if (this.__b) {
      if (this.__v.__k) {
        var r = document.createElement("div"), a = this.__v.__k[0].__c;
        this.__v.__k[0] = Ma(this.__b, r, a.__O = a.__P);
      }
      this.__b = null;
    }
    var i = t.__a && kt(Q, null, e.fallback);
    return i && (i.__u &= -33), [kt(Q, null, t.__a ? null : e.children), i];
  };
  var La = function(e, t, r) {
    if (++r[1] === r[0] && e.l.delete(t), e.props.revealOrder && (e.props.revealOrder[0] !== "t" || !e.l.size)) for (r = e.i; r; ) {
      for (; r.length > 3; ) r.pop()();
      if (r[1] < r[0]) break;
      e.i = r = r[2];
    }
  };
  function ns(e) {
    return this.getChildContext = function() {
      return e.context;
    }, e.children;
  }
  function as(e) {
    var t = this, r = e.h;
    t.componentWillUnmount = function() {
      It(null, t.v), t.v = null, t.h = null;
    }, t.h && t.h !== r && t.componentWillUnmount(), t.v || (t.h = r, t.v = { nodeType: 1, parentNode: r, childNodes: [], contains: function() {
      return !0;
    }, appendChild: function(a) {
      this.childNodes.push(a), t.h.appendChild(a);
    }, insertBefore: function(a, i) {
      this.childNodes.push(a), t.h.insertBefore(a, i);
    }, removeChild: function(a) {
      this.childNodes.splice(this.childNodes.indexOf(a) >>> 1, 1), t.h.removeChild(a);
    } }), It(kt(ns, { context: t.context }, e.__v), t.v);
  }
  function za(e, t) {
    var r = kt(as, { __v: e, h: t });
    return r.containerInfo = t, r;
  }
  (ir.prototype = new Ue()).__a = function(e) {
    var t = this, r = Pa(t.__v), a = t.l.get(e);
    return a[0]++, function(i) {
      var l = function() {
        t.props.revealOrder ? (a.push(i), La(t, e, a)) : i();
      };
      r ? r(l) : l();
    };
  }, ir.prototype.render = function(e) {
    this.i = null, this.l = /* @__PURE__ */ new Map();
    var t = tr(e.children);
    e.revealOrder && e.revealOrder[0] === "b" && t.reverse();
    for (var r = t.length; r--; ) this.l.set(t[r], this.i = [1, 0, this.i]);
    return e.children;
  }, ir.prototype.componentDidUpdate = ir.prototype.componentDidMount = function() {
    var e = this;
    this.l.forEach(function(t, r) {
      La(e, r, t);
    });
  };
  var is = typeof Symbol < "u" && Symbol.for && Symbol.for("react.element") || 60103, ls = /^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/, ss = /^on(Ani|Tra|Tou|BeforeInp|Compo)/, os = /[A-Z0-9]/g, cs = typeof document < "u", ds = function(e) {
    return (typeof Symbol < "u" && typeof Symbol() == "symbol" ? /fil|che|rad/ : /fil|che|ra/).test(e);
  };
  function us(e, t, r) {
    return t.__k == null && (t.textContent = ""), It(e, t), e ? e.__c : null;
  }
  function hs(e, t, r) {
    return pa(e, t), e ? e.__c : null;
  }
  Ue.prototype.isReactComponent = {}, ["componentWillMount", "componentWillReceiveProps", "componentWillUpdate"].forEach(function(e) {
    Object.defineProperty(Ue.prototype, e, { configurable: !0, get: function() {
      return this["UNSAFE_" + e];
    }, set: function(t) {
      Object.defineProperty(this, e, { configurable: !0, writable: !0, value: t });
    } });
  });
  var Oa = W.event;
  function ms() {
  }
  function fs() {
    return this.cancelBubble;
  }
  function ps() {
    return this.defaultPrevented;
  }
  W.event = function(e) {
    return Oa && (e = Oa(e)), e.persist = ms, e.isPropagationStopped = fs, e.isDefaultPrevented = ps, e.nativeEvent = e;
  };
  var gs = { enumerable: !1, configurable: !0, get: function() {
    return this.class;
  } }, Ta = W.vnode;
  W.vnode = function(e) {
    typeof e.type == "string" && function(t) {
      var r = t.props, a = t.type, i = {}, l = a.indexOf("-") === -1;
      for (var s in r) {
        var o = r[s];
        if (!(s === "value" && "defaultValue" in r && o == null || cs && s === "children" && a === "noscript" || s === "class" || s === "className")) {
          var c = s.toLowerCase();
          s === "defaultValue" && "value" in r && r.value == null ? s = "value" : s === "download" && o === !0 ? o = "" : c === "translate" && o === "no" ? o = !1 : c[0] === "o" && c[1] === "n" ? c === "ondoubleclick" ? s = "ondblclick" : c !== "onchange" || a !== "input" && a !== "textarea" || ds(r.type) ? c === "onfocus" ? s = "onfocusin" : c === "onblur" ? s = "onfocusout" : ss.test(s) && (s = c) : c = s = "oninput" : l && ls.test(s) ? s = s.replace(os, "-$&").toLowerCase() : o === null && (o = void 0), c === "oninput" && i[s = c] && (s = "oninputCapture"), i[s] = o;
        }
      }
      a == "select" && i.multiple && Array.isArray(i.value) && (i.value = tr(r.children).forEach(function(d) {
        d.props.selected = i.value.indexOf(d.props.value) != -1;
      })), a == "select" && i.defaultValue != null && (i.value = tr(r.children).forEach(function(d) {
        d.props.selected = i.multiple ? i.defaultValue.indexOf(d.props.value) != -1 : i.defaultValue == d.props.value;
      })), r.class && !r.className ? (i.class = r.class, Object.defineProperty(i, "className", gs)) : (r.className && !r.class || r.class && r.className) && (i.class = i.className = r.className), t.props = i;
    }(e), e.$$typeof = is, Ta && Ta(e);
  };
  var Va = W.__r;
  W.__r = function(e) {
    Va && Va(e), e.__c;
  };
  var Da = W.diffed;
  W.diffed = function(e) {
    Da && Da(e);
    var t = e.props, r = e.__e;
    r != null && e.type === "textarea" && "value" in t && t.value !== r.value && (r.value = t.value == null ? "" : t.value);
  };
  function vs(e) {
    return !!e.__k && (It(null, e), !0);
  }
  var bs = Q, ws = { StrictMode: bs }, ys = 0;
  function n(e, t, r, a, i, l) {
    t || (t = {});
    var s, o, c = t;
    if ("ref" in c) for (o in c = {}, t) o == "ref" ? s = t[o] : c[o] = t[o];
    var d = { type: e, props: c, key: r, ref: s, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: void 0, __v: --ys, __i: -1, __u: 0, __source: i, __self: l };
    if (typeof e == "function" && (s = e.defaultProps)) for (o in s) c[o] === void 0 && (c[o] = s[o]);
    return W.vnode && W.vnode(d), d;
  }
  function ja(e) {
    return { render: function(t) {
      us(t, e);
    }, unmount: function() {
      vs(e);
    } };
  }
  function xs(e, t) {
    return hs(t, e), ja(e);
  }
  const Ns = { createRoot: ja, hydrateRoot: xs };
  function Fa(e) {
    var t, r, a = "";
    if (typeof e == "string" || typeof e == "number") a += e;
    else if (typeof e == "object") if (Array.isArray(e)) {
      var i = e.length;
      for (t = 0; t < i; t++) e[t] && (r = Fa(e[t])) && (a && (a += " "), a += r);
    } else for (r in e) e[r] && (a && (a += " "), a += r);
    return a;
  }
  function _s() {
    for (var e, t, r = 0, a = "", i = arguments.length; r < i; r++) (e = arguments[r]) && (t = Fa(e)) && (a && (a += " "), a += t);
    return a;
  }
  const Wa = { "text-": "text-color", "bg-": "bg", "border-": "border", "ring-": "ring", "fill-": "fill", "stroke-": "stroke", "p-": "p", "px-": "px", "py-": "py", "pt-": "pt", "pr-": "pr", "pb-": "pb", "pl-": "pl", "m-": "m", "mx-": "mx", "my-": "my", "mt-": "mt", "mr-": "mr", "mb-": "mb", "ml-": "ml", "gap-x-": "gap-x", "gap-y-": "gap-y", "gap-": "gap", "w-": "w", "min-w-": "min-w", "max-w-": "max-w", "h-": "h", "min-h-": "min-h", "max-h-": "max-h", "size-": "size", "font-": "font", "leading-": "leading", "tracking-": "tracking", "whitespace-": "whitespace", "break-": "break", truncate: "truncate", "rounded-": "rounded", "inset-": "inset", "top-": "top", "right-": "right", "bottom-": "bottom", "left-": "left", "z-": "z", "opacity-": "opacity", "shadow-": "shadow", "flex-": "flex", "grid-cols-": "grid-cols", "col-span-": "col-span", "items-": "items", "justify-": "justify", "self-": "self", "place-": "place", "overflow-x-": "overflow-x", "overflow-y-": "overflow-y", "overflow-": "overflow", block: "display", inline: "display", flex: "display", grid: "display", hidden: "display", "inline-block": "display", "inline-flex": "display", contents: "display", transition: "transition", "duration-": "duration", "ease-": "ease", "animate-": "animate" }, ks = { block: "display", "inline-block": "display", inline: "display", flex: "display", "inline-flex": "display", grid: "display", "inline-grid": "display", hidden: "display", contents: "display", "list-item": "display", truncate: "truncate", "text-ellipsis": "text-overflow", "text-clip": "text-overflow", rounded: "rounded", shadow: "shadow", transition: "transition", static: "position", fixed: "position", absolute: "position", relative: "position", sticky: "position", visible: "visibility", invisible: "visibility", uppercase: "text-transform", lowercase: "text-transform", capitalize: "text-transform", "normal-case": "text-transform", italic: "font-style", "not-italic": "font-style", underline: "text-decoration", "line-through": "text-decoration", "no-underline": "text-decoration", "sr-only": "sr-only", "not-sr-only": "sr-only" }, Is = /* @__PURE__ */ new Set(["xs", "sm", "base", "lg", "xl", "2xl", "3xl", "4xl", "5xl", "6xl", "7xl", "8xl", "9xl"]);
  function Ba(e) {
    const t = e.lastIndexOf(":"), r = t === -1 ? "" : e.slice(0, t + 1), a = t === -1 ? e : e.slice(t + 1), i = ks[a];
    if (i) return r + i;
    if (/^flex-(row|col)(-reverse)?$/.test(a)) return r + "flex-direction";
    if (/^flex-(wrap|wrap-reverse|nowrap)$/.test(a)) return r + "flex-wrap";
    if (/^text-(left|right|center|start|end|justify)$/.test(a)) return r + "text-align";
    if (/^border-(dashed|solid|dotted|none)$/.test(a)) return r + "border-style";
    if (/^border(-[trblxy])?(-[0-9]+)?$/.test(a)) return r + a.replace(/-[0-9]+$/, "") + "-width";
    if (/^ring-(\d+|\[\d.*px\])$/.test(a)) return r + "ring-width";
    if (a.startsWith("text-")) {
      const s = a.slice(5), o = s.split("/")[0];
      return Is.has(o) || s.startsWith("[") ? r + "font-size" : r + "text-color";
    }
    const l = a.startsWith("-") ? a.slice(1) : a;
    for (const s in Wa) if ((s.length < 2 || s.endsWith("-")) && l.startsWith(s)) return r + Wa[s];
    return null;
  }
  function Cs(...e) {
    const t = [];
    for (const i of e) if (i) for (const l of i.split(/\s+/)) l && t.push(l);
    const r = /* @__PURE__ */ new Map();
    t.forEach((i, l) => {
      const s = Ba(i);
      s !== null && r.set(s, l);
    });
    const a = [];
    return t.forEach((i, l) => {
      const s = Ba(i);
      (s === null || r.get(s) === l) && a.push(i);
    }), a.join(" ");
  }
  const Ss = 3200, Ua = 4;
  let As = 0, Se = [];
  const Yr = /* @__PURE__ */ new Set();
  function Ha() {
    Yr.forEach((e) => e());
  }
  function lr(e, t) {
    if (e === "error" && typeof t == "string") {
      const a = Se.find((i) => i.type === e && i.message === t);
      if (a) return a.id;
    }
    const r = As += 1;
    return Se = [...Se, { id: r, type: e, message: t, createdAt: Date.now() }], Se.length > Ua && (Se = Se.slice(Se.length - Ua)), Ha(), window.setTimeout(() => en(r), Ss), r;
  }
  function en(e) {
    const t = Se.filter((r) => r.id !== e);
    t.length !== Se.length && (Se = t, Ha());
  }
  const At = (e) => lr("default", e);
  At.success = (e) => lr("success", e), At.error = (e) => lr("error", e), At.info = (e) => lr("info", e), At.dismiss = en;
  const ae = At, Es = { position: "fixed", top: 16, right: 16, zIndex: 2147483300, display: "flex", flexDirection: "column", gap: 8, pointerEvents: "none" }, Ms = { default: { border: "#374151", bg: "#111827", color: "#e5e7eb" }, success: { border: "#065f46", bg: "#064e3b", color: "#d1fae5" }, error: { border: "#7f1d1d", bg: "#450a0a", color: "#fecaca" }, info: { border: "#1e3a8a", bg: "#172554", color: "#dbeafe" } };
  function $s({ item: e, onClose: t }) {
    const r = Ms[e.type];
    return n("div", { role: "status", onClick: () => t(e.id), style: { pointerEvents: "auto", cursor: "pointer", maxWidth: 360, padding: "10px 14px", borderRadius: 10, border: `1px solid ${r.border}`, background: r.bg, color: r.color, fontSize: 13, lineHeight: 1.45, boxShadow: "0 8px 24px rgba(0, 0, 0, 0.45)", wordBreak: "break-word" }, children: e.message });
  }
  function Ps() {
    const [, e] = k(0);
    return U(() => {
      const t = () => e((r) => r + 1);
      return Yr.add(t), () => {
        Yr.delete(t);
      };
    }, []), Se.length === 0 ? null : n("div", { style: Es, children: Se.map((t) => n($s, { item: t, onClose: en }, t.id)) });
  }
  const Ra = "https://tinygrail.mange.cn";
  function Z(...e) {
    return Cs(_s(e));
  }
  function me(e) {
    return !e.includes("&") && !e.includes("<") ? e : new DOMParser().parseFromString(e, "text/html").documentElement.textContent || e;
  }
  function ee(e, t) {
    let r = e, a = "";
    t != null && t.useWUnit && (Math.abs(e) >= 1e8 ? (r = e / 1e8, a = "e") : Math.abs(e) >= 1e4 && (r = e / 1e4, a = "w"));
    const i = Number.isInteger(r), l = t?.maximumFractionDigits ?? (i ? 0 : 2), s = 0, o = t?.round && !i;
    return r.toLocaleString("en-US", { maximumFractionDigits: l, minimumFractionDigits: s, useGrouping: !0, ...o ? { roundingMode: "halfExpand" } : {} }) + a;
  }
  function P(e, t) {
    return ee(e, { maximumFractionDigits: 2, useWUnit: t });
  }
  function qa(e, t = "small") {
    const r = { large: { cdnSuffix: "!w480" }, medium: { cdnSuffix: "!w240" }, small: { cdnSuffix: "!w120" } }[t];
    return e ? e.startsWith("https://tinygrail.oss-cn-hangzhou.aliyuncs.com/") ? `${Ra}${e.slice(46)}${r.cdnSuffix}` : e.startsWith("/avatar") ? `${Ra}${e}${r.cdnSuffix}` : e.replace("http://", "//") : "//lain.bgm.tv/pic/user/l/icon.jpg";
  }
  function rt(e, t = "full", r = !1) {
    try {
      const a = new Date(e);
      if (isNaN(a.getTime())) return "";
      if (r) {
        const i = (/* @__PURE__ */ new Date()).getTime() - a.getTime(), l = Math.floor(i / 1e3), s = Math.floor(i / (1e3 * 60)), o = Math.floor(i / (1e3 * 60 * 60)), c = Math.floor(i / (1e3 * 60 * 60 * 24));
        if (l < 60) return `${Math.max(l, 1)}秒前`;
        if (s < 60) return `${s}分钟前`;
        if (o < 24) return `${o}小时前`;
        if (c < 7) return `${c}天前`;
      }
      return t === "simple" ? r ? new Intl.DateTimeFormat("zh-CN", { year: "numeric", month: "2-digit", day: "2-digit" }).format(a) : new Intl.DateTimeFormat("zh-CN", { year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: !1 }).format(a) : r ? new Intl.DateTimeFormat("zh-CN", { year: "numeric", month: "2-digit", day: "2-digit" }).format(a).replace(/(\d+)\/(\d+)\/(\d+),?/, "$1年$2月$3日 ") : new Intl.DateTimeFormat("zh-CN", { year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: !1 }).format(a).replace(/(\d+)\/(\d+)\/(\d+),?/, "$1年$2月$3日 ");
    } catch {
      return "";
    }
  }
  function de(e) {
    ae.error(e);
  }
  function Ls(e) {
    return encodeURIComponent(e);
  }
  let sr = null;
  const zs = (e) => {
    sr = e;
  }, Ja = Gr({ open: !1, setOpen: () => {
  } });
  function Et({ open: e, defaultOpen: t = !1, onOpenChange: r, children: a }) {
    const [i, l] = k(t), s = e !== void 0, o = s ? e : i, c = Ql((d) => {
      s || l(d), r?.(d);
    }, [s, r]);
    return n(Ja.Provider, { value: { open: o, setOpen: c }, children: a });
  }
  const Ga = () => nr(Ja);
  function Os({ onClick: e, ...t }) {
    const { setOpen: r } = Ga();
    return n("button", { type: "button", "data-slot": "dialog-close", onClick: (a) => {
      e?.(a), a.defaultPrevented || r(!1);
    }, ...t });
  }
  function Ts({ className: e, ...t }) {
    return n("div", { "data-slot": "dialog-overlay", "data-state": "open", className: Z("animate-in fade-in-0 fixed inset-0 z-50 bg-black/50", e), ...t });
  }
  const Ka = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';
  function Mt({ container: e, className: t, children: r, hideCloseButton: a = !1, onPointerDownOutside: i, onInteractOutside: l, ...s }) {
    const { open: o, setOpen: c } = Ga(), d = be(null), h = be(null);
    if (U(() => {
      if (!o) return;
      const m = (f) => {
        if (!(sr != null && sr.querySelector('[data-slot="select-content"]'))) {
          if (f.key === "Tab" && d.current) {
            const v = Array.from(d.current.querySelectorAll(Ka)).filter((p) => !p.matches(":disabled") && p.tabIndex >= 0 && p.getClientRects().length), g = v[0] ?? d.current, _ = v[v.length - 1] ?? g;
            (!d.current.contains(document.activeElement) || document.activeElement === (f.shiftKey ? g : _)) && (f.preventDefault(), (f.shiftKey ? _ : g).focus());
          }
          f.key === "Escape" && (f.stopPropagation(), c(!1));
        }
      };
      return document.addEventListener("keydown", m, !0), () => document.removeEventListener("keydown", m, !0);
    }, [o, c]), U(() => {
      if (!o) return;
      h.current = document.activeElement;
      const { overflow: m } = document.body.style;
      document.body.style.overflow = "hidden";
      const f = window.setTimeout(() => {
        const v = d.current;
        v && (v.querySelector(Ka) ?? v).focus({ preventScroll: !0 });
      }, 0);
      return () => {
        var v, g;
        window.clearTimeout(f), document.body.style.overflow = m, (g = (v = h.current) == null ? void 0 : v.focus) == null || g.call(v, { preventScroll: !0 });
      };
    }, [o]), !o) return null;
    const u = e ?? sr ?? document.body;
    return za(n(Q, { children: [n(Ts, { onClick: () => c(!1) }), n("div", { ref: d, role: "dialog", "aria-modal": "true", tabIndex: -1, "data-slot": "dialog-content", "data-state": "open", className: Z("bg-background animate-in fade-in-0 zoom-in-95 fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border p-6 shadow-lg outline-none duration-200 sm:max-w-lg", t), ...s, children: [r, !a && n(Os, { "aria-label": "关闭", className: "ring-offset-background focus:ring-ring absolute top-4 right-4 cursor-pointer rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", children: [n("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [n("path", { d: "M18 6 6 18" }), n("path", { d: "m6 6 12 12" })] }), n("span", { className: "sr-only", children: "关闭" })] })] })] }), u);
  }
  function Vs({ className: e, ...t }) {
    return n("h2", { "data-slot": "dialog-title", className: Z("text-lg leading-none font-semibold", e), ...t });
  }
  function Ds({ className: e, ...t }) {
    return n("p", { "data-slot": "dialog-description", className: Z("text-muted-foreground text-sm", e), ...t });
  }
  let Za = null;
  const js = (e) => {
    Za = e;
  }, Xa = Gr(null);
  function or() {
    const e = nr(Xa);
    if (!e) throw new Error("Select 子组件必须放在 <Select> 内");
    return e;
  }
  function Fs({ value: e, defaultValue: t, onValueChange: r, disabled: a, children: i }) {
    const l = e !== void 0, [s, o] = k(t), [c, d] = k(!1), [h, u] = k([]), m = be(null), f = l ? e : s, v = (p) => {
      l || o(p), r?.(p);
    }, g = (p) => {
      u((b) => {
        const y = b.findIndex((N) => N.value === p.value);
        if (y === -1) return [...b, p];
        if (b[y].label === p.label) return b;
        const w = [...b];
        return w[y] = p, w;
      });
    }, _ = (p) => {
      u((b) => b.filter((y) => y.value !== p));
    };
    return n(Xa.Provider, { value: { value: f, setValue: v, open: c, setOpen: d, options: h, registerOption: g, unregisterOption: _, triggerRef: m }, children: n("div", { "data-slot": "select", "data-disabled": a || void 0, children: i }) });
  }
  function Ws({ className: e, placeholder: t, ...r }) {
    const { value: a, options: i } = or(), l = i.find((s) => s.value === a);
    return n("span", { "data-slot": "select-value", className: Z("line-clamp-1", e), ...r, children: l ? l.label : t ?? a ?? "" });
  }
  function Bs({ className: e, size: t = "default", children: r, onClick: a, disabled: i, ...l }) {
    const { open: s, setOpen: o, triggerRef: c } = or();
    return n("button", { ref: c, type: "button", role: "combobox", "aria-expanded": s, "aria-haspopup": "listbox", "data-slot": "select-trigger", "data-size": t, "data-state": s ? "open" : "closed", disabled: i, onClick: (d) => {
      a?.(d), d.defaultPrevented || o(!s);
    }, className: Z("border-input data-[placeholder]:text-muted-foreground [&_svg:not([class*='text-'])]:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 dark:hover:bg-input/50 flex w-fit items-center justify-between gap-2 rounded-md border bg-transparent px-3 py-2 text-sm whitespace-nowrap shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 data-[size=default]:h-9 data-[size=sm]:h-8 data-[size=xs]:h-7 *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-2 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", e), ...l, children: [r, n("svg", { className: "size-4 opacity-50", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: n("path", { d: "m6 9 6 6 6-6" }) })] });
  }
  function Us({ className: e, children: t, container: r, ...a }) {
    const { open: i, setOpen: l, triggerRef: s } = or(), o = be(null), [c, d] = k(null);
    if (Xl(() => {
      if (!i) return;
      const u = s.current;
      if (!u) return;
      const m = u.getBoundingClientRect();
      d({ top: m.bottom + 4, left: m.left, minWidth: m.width });
    }, [i, s]), U(() => {
      if (!i) return;
      const u = (f) => {
        var v, g;
        const _ = f.target;
        (v = o.current) != null && v.contains(_) || (g = s.current) != null && g.contains(_) || l(!1);
      }, m = (f) => {
        f.key === "Escape" && l(!1);
      };
      return document.addEventListener("mousedown", u), document.addEventListener("keydown", m), () => {
        document.removeEventListener("mousedown", u), document.removeEventListener("keydown", m);
      };
    }, [i, l, s]), !i || !c) return null;
    const h = r ?? Za ?? document.body;
    return za(n("div", { ref: o, role: "listbox", "data-slot": "select-content", "data-state": "open", style: { position: "fixed", top: c.top, left: c.left, minWidth: c.minWidth }, className: Z("bg-popover text-popover-foreground animate-in fade-in-0 zoom-in-95 relative z-50 max-h-72 min-w-[8rem] origin-top overflow-x-hidden overflow-y-auto rounded-md border p-1 shadow-md", e), ...a, children: t }), h);
  }
  function tn({ className: e, children: t, value: r, disabled: a, onClick: i, ...l }) {
    const { value: s, setValue: o, setOpen: c, registerOption: d, unregisterOption: h } = or(), u = s === r;
    return U(() => (d({ value: r, label: t }), () => h(r)), [r, t]), n("div", { role: "option", "aria-selected": u, "data-slot": "select-item", "data-disabled": a || void 0, "data-state": u ? "checked" : "unchecked", onClick: (m) => {
      i?.(m), !(m.defaultPrevented || a) && (o(r), c(!1));
    }, className: Z("focus:bg-accent focus:text-accent-foreground [&_svg:not([class*='text-'])]:text-muted-foreground relative flex w-full cursor-default items-center gap-2 rounded-sm py-1.5 pr-8 pl-2 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", !a && "hover:bg-accent hover:text-accent-foreground", e), ...l, children: [n("span", { className: "absolute right-2 flex size-3.5 items-center justify-center", children: u && n("svg", { className: "size-4", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: n("path", { d: "M20 6 9 17l-5-5" }) }) }), n("span", { children: t })] });
  }
  const Hs = /* @__PURE__ */ new Set(["bgm.tv", "www.bgm.tv", "bangumi.tv", "www.bangumi.tv"]);
  function Rs(e) {
    const t = String(e || "").trim().toLowerCase().replace(/:\d+$/, "");
    return Hs.has(t) ? "bangumi" : "tinygrail";
  }
  function Qa() {
    return typeof location < "u" ? Rs(location.hostname) : "tinygrail";
  }
  const Ya = () => Qa() === "bangumi", ei = "未检测到小圣杯授权：请在 Bangumi 超展开页右侧点击「授权登录」完成登录后刷新页面", qs = "tinygrail:access-token";
  function cr() {
    try {
      return localStorage.getItem(qs);
    } catch {
      throw new Error("无法读取登录状态，请刷新页面");
    }
  }
  const Js = (e) => {
    if (!e) return "";
    const t = new URLSearchParams();
    Object.entries(e).forEach(([a, i]) => {
      i != null && (Array.isArray(i) ? i.forEach((l) => t.append(`${a}[]`, String(l))) : t.append(a, String(i)));
    });
    const r = t.toString();
    return r ? `?${r}` : "";
  }, ti = (e) => /^https?:\/\//i.test(e);
  class Gs {
    constructor(t, r = 1e4) {
      ta(this, "session"), ta(this, "invalid", !1), this.baseURL = t, this.timeout = r;
    }
    checkSession(t, r) {
      if (this.invalid || t !== cr() || this.session && (t !== this.session.token || r !== void 0 && r !== this.session.id)) throw this.invalid = !0, new Error("登录账号或凭据已变化，操作已停止，请刷新页面");
    }
    async verifyAccount() {
      var t;
      const r = cr();
      if (!r && Ya()) throw new Error(ei);
      const a = await this.get("/chara/user/assets"), i = (t = a?.Value) == null ? void 0 : t.Id;
      if (a?.State !== 0 || !Number.isSafeInteger(i) || i <= 0) throw new Error(Ya() ? ei : "无法核实当前账号，请登录后刷新页面");
      return this.checkSession(r, i), this.session ?? (this.session = { id: i, token: r }), i;
    }
    assertAccount(t) {
      var r;
      if (this.checkSession(cr()), ((r = this.session) == null ? void 0 : r.id) !== t) throw new Error("账号不匹配，已停止操作，请刷新页面");
    }
    buildUrl(t, r) {
      return `${ti(t) ? t : `${this.baseURL.replace(/\/+$/, "")}/${t.replace(/^\/+/, "")}`}${Js(r)}`;
    }
    shouldSendToken(t) {
      if (!ti(t)) return !0;
      try {
        const r = new URL(t);
        return r.origin === "https://tinygrail.com" && r.pathname.startsWith("/api/");
      } catch {
        return !1;
      }
    }
    async request(t, r, a = {}) {
      var i, l, s, o, c;
      const d = typeof Blob < "u" && a.body instanceof Blob, h = { ...a.headers ?? {} };
      a.body !== void 0 && !d && !h["Content-Type"] && (h["Content-Type"] = "application/json");
      const u = this.shouldSendToken(r), m = u ? cr() : null;
      if (u && t !== "GET" && r !== "/chara/list" && r !== "/chara/auction/list") {
        if (!this.session) throw new Error("尚未核实登录账号，请刷新页面");
        await this.verifyAccount();
      }
      u && this.checkSession(m), (i = a.beforeSend) == null || i.call(a), m && (h["x-access-token"] = m);
      const f = new AbortController(), v = () => f.abort(), g = window.setTimeout(v, a.timeout ?? this.timeout);
      (l = a.signal) != null && l.aborted ? v() : (s = a.signal) == null || s.addEventListener("abort", v);
      try {
        const _ = await fetch(this.buildUrl(r, a.params), { method: t, credentials: "include", cache: r === "/chara/user/assets" ? "no-store" : void 0, headers: h, body: a.body === void 0 ? void 0 : d || typeof a.body == "string" ? a.body : JSON.stringify(a.body), signal: f.signal });
        if (!_.ok) {
          let y = "";
          try {
            const w = await _.json();
            y = w?.Message ?? w?.message ?? "";
          } catch {
          }
          throw new Error(`请求失败：${_.status} ${y}`.trim());
        }
        const p = await _.text(), b = p ? JSON.parse(p) : null;
        if (u) {
          const y = r === "/chara/user/assets" && b?.State === 0 ? (o = b.Value) == null ? void 0 : o.Id : void 0;
          this.checkSession(m, y);
        }
        return b;
      } catch (_) {
        if (_ instanceof Error) {
          if (_.name === "AbortError") throw new Error("请求超时，请稍后重试");
          if (this.invalid || _.message.startsWith("请求失败")) throw _;
        }
        throw new Error("网络连接异常，请检查网络设置");
      } finally {
        window.clearTimeout(g), (c = a.signal) == null || c.removeEventListener("abort", v);
      }
    }
    get(t, r, a) {
      return this.request("GET", t, { ...a, params: r });
    }
    post(t, r, a) {
      return this.request("POST", t, { body: r, ...a });
    }
    put(t, r, a) {
      return this.request("PUT", t, { body: r, ...a });
    }
    delete(t, r) {
      return this.request("DELETE", t, { params: r });
    }
  }
  const te = new Gs("https://tinygrail.com/api");
  async function ri(e, t) {
    try {
      return await te.get(`/chara/${e}`, void 0, { signal: t });
    } catch (r) {
      throw r;
    }
  }
  async function Ks(e, t) {
    try {
      return await te.get(`/chara/temple/${e}`, void 0, { signal: t });
    } catch (r) {
      throw r;
    }
  }
  function Zs(e, t) {
    return te.post("/chara/list", e, { signal: t });
  }
  async function Xs(e) {
    try {
      return await te.get(`/chara/search/character?keyword=${e}`);
    } catch (t) {
      throw t;
    }
  }
  async function dr(e, t) {
    try {
      return await te.get(`/chara/depth/${e}`, void 0, { signal: t });
    } catch (r) {
      throw r;
    }
  }
  async function ni(e = 1, t = 12, r) {
    e = Math.max(e, 1), t = Math.max(t, 1);
    try {
      return await te.get(`/chara/recent/${e}/${t}`, void 0, r);
    } catch (a) {
      throw a;
    }
  }
  async function rn(e, t) {
    try {
      return await te.get(`/chara/user/assets${e ? `/${e}` : ""}`, void 0, { signal: t });
    } catch (r) {
      throw r;
    }
  }
  async function Qs(e, t, r) {
    try {
      return await te.get(`/chara/user/${e}/${t}/false`, void 0, { signal: r });
    } catch (a) {
      throw a;
    }
  }
  async function Ys(e) {
    try {
      return await te.get(`/chara/user/${e}/tinygrail/false`);
    } catch (t) {
      throw t;
    }
  }
  async function ai(e, t = 1, r = 10, a, i) {
    t = Math.max(t, 1);
    try {
      const l = `/chara/user/temple/${e}/${t}/${r}${a ? `?keyword=${a}` : ""}`;
      return await te.get(l, void 0, { signal: i });
    } catch (l) {
      throw l;
    }
  }
  async function $t(e, t) {
    try {
      return await te.get(`/chara/user/${e}`, void 0, { signal: t });
    } catch (r) {
      throw r;
    }
  }
  async function nn(e, t, r, a, i) {
    try {
      const l = `/chara/bid/${e}/${t}/${r}${a ? "/true" : ""}`;
      return await te.post(l, void 0, { beforeSend: i });
    } catch (l) {
      throw l;
    }
  }
  async function eo(e, t, r, a, i) {
    try {
      const l = `/chara/ask/${e}/${t}/${r}${a ? "/true" : ""}`;
      return await te.post(l, void 0, { beforeSend: i });
    } catch (l) {
      throw l;
    }
  }
  async function ii(e, t) {
    try {
      const r = `/chara/bid/cancel/${e}`;
      return await te.post(r, void 0, { beforeSend: t });
    } catch (r) {
      throw r;
    }
  }
  async function to(e, t) {
    try {
      const r = `/chara/ask/cancel/${e}`;
      return await te.post(r, void 0, { beforeSend: t });
    } catch (r) {
      throw r;
    }
  }
  async function li(e, t, r) {
    try {
      const a = `/chara/auction/${e}/${r}/${t}`;
      return await te.post(a);
    } catch (a) {
      throw a;
    }
  }
  async function ro(e) {
    try {
      return await te.post("/chara/auction/list", e);
    } catch (t) {
      throw t;
    }
  }
  async function no(e = 1, t = 10) {
    e = Math.max(1, e), t = Math.max(1, t);
    try {
      return await te.get(`/chara/user/balance/${e}/${t}`);
    } catch (r) {
      throw r;
    }
  }
  async function ao(e = 1, t = 10, r) {
    e = Math.max(1, e), t = Math.max(1, t);
    try {
      return await te.get(`/chara/user/auction/${e}/${t}`, void 0, { signal: r });
    } catch (a) {
      throw a;
    }
  }
  async function si(e = 1, t = 10, r) {
    e = Math.max(1, e), t = Math.max(1, t);
    try {
      return await te.get(`/chara/bids/0/${e}/${t}`, void 0, { signal: r });
    } catch (a) {
      throw a;
    }
  }
  async function io(e = 200, t) {
    var r, a;
    const i = await si(1, e, t);
    if (i.State !== 0) return { State: i.State, Value: [], Message: i.Message };
    const { TotalPages: l, TotalItems: s } = i.Value;
    if (!Number.isInteger(l) || l < 0 || l > 100) throw new Error("买单页数异常或超过 100 页，未更新统计");
    const o = [...i.Value.Items];
    for (let c = 2; c <= l; c += 5) {
      t?.throwIfAborted();
      const d = await Promise.all(Array.from({ length: Math.min(5, l - c + 1) }, (h, u) => si(c + u, e, t)));
      for (const h of d) {
        if (h.State !== 0 || !((a = (r = h.Value) == null ? void 0 : r.Items) != null && a.length)) throw new Error(h.Message || "买单列表读取不完整，请重新统计");
        if (h.Value.TotalPages !== l || h.Value.TotalItems !== s) throw new Error("统计期间买单列表发生变化，请重新统计");
        o.push(...h.Value.Items);
      }
    }
    if (o.length !== s) throw new Error("买单数量与分页结果不符，请重新统计");
    return { State: 0, Value: Array.from(new Map(o.map((c) => [c.CharacterId, c])).values()) };
  }
  function Pt({ value: e, minValue: t, maxValue: r, step: a = 1, isDisabled: i, className: l, "aria-label": s = "number", onChange: o, ref: c }) {
    const [d, h] = k(String(e ?? ""));
    U(() => {
      const p = Number(d);
      d !== "" && Number.isFinite(p) && p === e || h(e == null ? "" : String(e));
    }, [e]);
    const u = (p) => {
      let b = p;
      return t !== void 0 && (b = Math.max(t, b)), r !== void 0 && (b = Math.min(r, b)), b;
    }, m = (p) => {
      const b = u(p);
      h(String(b)), o?.(b);
    }, f = (p) => {
      if (h(p), p === "" || p === "-" || p === ".") return;
      const b = Number(p);
      Number.isFinite(b) && o?.(u(b));
    }, v = (p) => {
      const b = Number(d), y = d === "" || !Number.isFinite(b) ? 0 : b;
      m(y + p);
    }, g = t !== void 0 && Number(d) <= t, _ = r !== void 0 && Number(d) >= r;
    return n("div", { className: "*:not-first:mt-2", children: n("div", { ref: c, className: Z("border-input focus-within:border-ring focus-within:ring-ring/50 relative inline-flex h-8 w-full items-center overflow-hidden rounded-md border text-sm whitespace-nowrap shadow-xs transition-[color,box-shadow] outline-none focus-within:ring-[3px]", i && "pointer-events-none opacity-50", l), children: [n("input", { type: "text", inputMode: "decimal", "aria-label": s, disabled: i, value: d, onChange: (p) => f(p.target.value), onBlur: () => {
      d === "" || !Number.isFinite(Number(d)) ? m(t ?? 0) : m(Number(d));
    }, className: "bg-background text-foreground min-w-0 w-full grow px-2 py-1.5 text-center text-base tabular-nums outline-none" }), n("div", { className: "flex h-[calc(100%+2px)] flex-col", children: [n("button", { type: "button", tabIndex: -1, "aria-label": "增加", disabled: i || _, onClick: () => v(a), className: "border-input bg-background text-muted-foreground/80 hover:bg-accent hover:text-foreground -me-px flex h-1/2 w-6 flex-1 items-center justify-center border text-sm transition-[color,box-shadow] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50", children: n("svg", { width: "12", height: "12", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: n("path", { d: "m18 15-6-6-6 6" }) }) }), n("button", { type: "button", tabIndex: -1, "aria-label": "减少", disabled: i || g, onClick: () => v(-a), className: "border-input bg-background text-muted-foreground/80 hover:bg-accent hover:text-foreground -me-px -mt-px flex h-1/2 w-6 flex-1 items-center justify-center border text-sm transition-[color,box-shadow] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50", children: n("svg", { width: "12", height: "12", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: n("path", { d: "m6 9 6 6 6-6" }) }) })] })] }) });
  }
  const an = Gr({ loaded: !1, markLoaded: () => {
  } });
  function oi({ className: e, ...t }) {
    const [r, a] = k(!1), i = () => a(!0);
    return n(an.Provider, { value: { loaded: r, markLoaded: i }, children: n("span", { "data-slot": "avatar", className: Z("relative flex size-8 shrink-0 overflow-hidden rounded-full", e), ...t }) });
  }
  function ci({ className: e, src: t, onError: r, onLoad: a, ...i }) {
    const { loaded: l, markLoaded: s } = nr(an);
    return U(() => {
      if (!t) return;
      const o = new window.Image();
      return o.src = String(t), o.onload = () => s(), o.onerror = () => {
      }, () => {
        o.onload = null, o.onerror = null;
      };
    }, [t]), l ? n("img", { "data-slot": "avatar-image", src: t, className: Z("aspect-square size-full", e), onLoad: (o) => {
      s(), a?.(o);
    }, onError: r, ...i }) : null;
  }
  function di({ className: e, children: t, ...r }) {
    const { loaded: a } = nr(an);
    return a ? null : n("span", { "data-slot": "avatar-fallback", className: Z("bg-muted flex size-full items-center justify-center rounded-full", e), ...r, children: t });
  }
  const lo = "inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive transition-[color,box-shadow] overflow-hidden", so = { default: "border-transparent bg-primary text-primary-foreground [a&]:hover:bg-primary/90", secondary: "border-transparent bg-secondary text-secondary-foreground [a&]:hover:bg-secondary/90", destructive: "border-transparent bg-destructive text-white [a&]:hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/70", outline: "text-foreground [a&]:hover:bg-accent [a&]:hover:text-accent-foreground" };
  function oo({ className: e, variant: t = "default", ...r }) {
    return n("span", { "data-slot": "badge", className: Z(lo, so[t], e), ...r });
  }
  function ui({ level: e, zeroCount: t, title: r }) {
    return n(oo, { variant: "secondary", className: Z("bg-yellow-500 dark:bg-yellow-600 text-white font-bold font-mono px-1 py-0 rounded-sm scale-75", { "bg-slate-400 dark:bg-slate-600": e === 0, "bg-lime-500 dark:bg-lime-600": e === 1, "bg-green-500 dark:bg-green-600": e === 2, "bg-emerald-500 dark:bg-emerald-600": e === 3, "bg-teal-500 dark:bg-teal-600": e === 4, "bg-cyan-500 dark:bg-cyan-600": e === 5, "bg-sky-500 dark:bg-sky-600": e === 6, "bg-blue-500 dark:bg-blue-600": e === 7, "bg-indigo-500 dark:bg-indigo-600": e === 8, "bg-violet-500 dark:bg-violet-600": e === 9, "bg-purple-500 dark:bg-purple-600": e === 10, "bg-fuchsia-500 dark:bg-fuchsia-600": e === 11, "bg-pink-500 dark:bg-pink-600": e === 12, "bg-rose-500 dark:bg-rose-600": e === 13, "bg-orange-500 dark:bg-orange-600": e === 14, "bg-amber-500 dark:bg-amber-600": e === 15 }), title: r || "等级", children: e <= 0 && t && t > 0 ? `ST${t}` : `Lv${e}` });
  }
  const co = "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive", uo = { default: "bg-primary text-primary-foreground shadow-xs hover:bg-primary/90", destructive: "bg-destructive text-white shadow-xs hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60", outline: "border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50", secondary: "bg-secondary text-secondary-foreground shadow-xs hover:bg-secondary/80", ghost: "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50", link: "text-primary underline-offset-4 hover:underline" }, ho = { default: "h-9 px-4 py-2 has-[>svg]:px-3", sm: "h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5", lg: "h-10 rounded-md px-6 has-[>svg]:px-4", icon: "size-9" }, mo = ({ variant: e = "default", size: t = "default", className: r } = {}) => Z(co, uo[e], ho[t], r);
  function j({ className: e, variant: t = "default", size: r = "default", ...a }) {
    return n("button", { "data-slot": "button", className: Z("cursor-pointer", mo({ variant: t, size: r, className: e })), ...a });
  }
  function fe({ className: e, type: t, ...r }) {
    return n("input", { type: t, "data-slot": "input", className: Z("file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input flex h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]", "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive", e), ...r });
  }
  function we({ className: e, ...t }) {
    return n("label", { "data-slot": "label", className: Z("flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50", e), ...t });
  }
  function fo({ className: e, checked: t, defaultChecked: r = !1, onCheckedChange: a, disabled: i, onClick: l, ...s }) {
    const o = t !== void 0, [c, d] = k(r), h = o ? t : c, u = () => {
      const m = !h;
      o || d(m), a?.(m);
    };
    return n("button", { type: "button", role: "switch", "aria-checked": h, "data-slot": "switch", "data-state": h ? "checked" : "unchecked", disabled: i, onClick: (m) => {
      l?.(m), m.defaultPrevented || u();
    }, className: Z("peer data-[state=checked]:bg-primary data-[state=unchecked]:bg-input focus-visible:border-ring focus-visible:ring-ring/50 dark:data-[state=unchecked]:bg-input/80 inline-flex h-[1.15rem] w-8 shrink-0 cursor-pointer items-center rounded-full border border-transparent shadow-xs transition-all outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50", e), ...s, children: n("span", { "data-slot": "switch-thumb", "data-state": h ? "checked" : "unchecked", className: Z("bg-background dark:data-[state=unchecked]:bg-foreground dark:data-[state=checked]:bg-primary-foreground pointer-events-none block size-4 rounded-full ring-0 transition-transform data-[state=checked]:translate-x-[calc(100%-2px)] data-[state=unchecked]:translate-x-0") }) });
  }
  function po(e, t) {
    const [r, a] = k(e);
    return U(() => {
      const i = setTimeout(() => {
        a(e);
      }, t);
      return () => {
        clearTimeout(i);
      };
    }, [e, t]), r;
  }
  const He = (e) => e <= 1 ? 1 : e + 1, hi = (e, t, r) => {
    if (t <= 0 || e <= 0 || r <= 0) return [];
    const a = He(t), i = Math.min(e, r), l = [];
    let s = i;
    for (; s >= a; ) l.push(a), s -= a;
    s > 0 && l.push(s);
    const o = e - i;
    return o > 0 && l.push(o), l;
  }, mi = (e, t) => t <= 0 ? 0 : Math.ceil(e / t), go = (e, t) => e.Level + 1 >= t.Level ? 1 : Math.min(Math.pow(2, t.Level - e.Level - 1), 32);
  async function vo(e, t) {
    try {
      return await te.post(`/magic/guidepost/${e}/${t}`);
    } catch (r) {
      throw r;
    }
  }
  async function bo(e, t, r, a) {
    try {
      return await te.post(`/magic/stardust/${e}/${t}/${r}/false`, void 0, { beforeSend: a });
    } catch (i) {
      throw i;
    }
  }
  const Lt = "tinygrail-tools:", fi = "tinygrail-magic:", ke = (e) => Lt + e, ln = (e) => e.startsWith(Lt) ? fi + e.slice(Lt.length) : null;
  function wo(e) {
    const t = ln(e);
    return [xe(e), t && localStorage.getItem(t)].filter((r) => !!r);
  }
  function xe(e) {
    const t = localStorage.getItem(e);
    if (t !== null) return t;
    const r = ln(e);
    if (!r) return null;
    try {
      const a = localStorage.getItem(r);
      if (a === null) return null;
      try {
        localStorage.setItem(e, a), localStorage.removeItem(r);
      } catch {
      }
      return a;
    } catch {
      return null;
    }
  }
  function sn(e) {
    localStorage.removeItem(e);
    const t = ln(e);
    t && localStorage.removeItem(t);
  }
  function Te(e, t) {
    if (!Number.isSafeInteger(t) || t <= 0) throw new Error("缺少有效账号");
    return `${e}:${t}`;
  }
  function pi(e, t) {
    const r = Te(e, t), a = xe(r);
    if (a !== null) return a;
    const i = xe(e);
    if (!i) return null;
    const l = JSON.parse(i), s = Array.isArray(l) ? l.filter((c) => c?.userId === t) : l?.userId === t ? l : null;
    if (!s || Array.isArray(s) && !s.length) return null;
    const o = JSON.stringify(s);
    try {
      localStorage.setItem(r, o);
    } catch {
    }
    return o;
  }
  const yo = Lt + "auto-replenish-lock:v1:", on = (e) => ke(`order-actions:${e}`), ct = (e) => `${e.characterId}-${e.orderId}`;
  function zt(e) {
    const t = JSON.parse(xe(on(e)) || "{}");
    if (!t || typeof t != "object" || Array.isArray(t)) throw new Error("无法读取改单记录，请核对委托");
    return t;
  }
  function ur(e, t, r) {
    const a = zt(e);
    a[t] = { status: r, at: Date.now() }, localStorage.setItem(on(e), JSON.stringify(a));
  }
  function xo(e) {
    sn(on(e));
  }
  const cn = async (e, t) => {
    var r;
    const a = `${yo}${e}`;
    if (navigator.locks) return navigator.locks.request(a, { ifAvailable: !0 }, async (u) => u ? (await t(() => {
    }), !0) : !1);
    const i = ((r = crypto.randomUUID) == null ? void 0 : r.call(crypto)) ?? `${Date.now()}-${Math.random()}`, l = `${a}:lease`, s = Date.now();
    let o, c = !1;
    const d = () => {
      if (c) return !1;
      try {
        const u = JSON.parse(localStorage.getItem(l) || "null");
        if (u?.owner === i && Number.isFinite(u.expiresAt) && u.expiresAt > Date.now()) return !0;
      } catch {
      }
      return c = !0, !1;
    }, h = () => {
      if (!d()) throw new Error("执行租约已失效，已停止操作，请核对委托");
    };
    try {
      const u = JSON.parse(localStorage.getItem(l) || "null");
      if (u != null && u.expiresAt && u.expiresAt > s || (localStorage.setItem(l, JSON.stringify({ owner: i, expiresAt: s + 3e4 })), await new Promise((m) => window.setTimeout(m, 60)), !d())) return !1;
      o = window.setInterval(() => {
        if (d()) try {
          localStorage.setItem(l, JSON.stringify({ owner: i, expiresAt: Date.now() + 3e4 }));
        } catch {
          c = !0;
        }
      }, 1e4);
    } catch {
      return !1;
    }
    try {
      return await t(h), !0;
    } finally {
      window.clearInterval(o), d() && localStorage.removeItem(l);
    }
  };
  async function Ot(e, t) {
    var r;
    const a = await $t(e);
    if (a.State !== 0 || !Array.isArray((r = a.Value) == null ? void 0 : r.Bids)) throw new Error(a.Message || "无法核对实时委托，请重新统计");
    const i = a.Value.Bids, l = /* @__PURE__ */ new Set();
    for (const s of i) {
      if (!Number.isSafeInteger(s.Id) || s.Id <= 0 || l.has(s.Id) || !Number.isSafeInteger(s.Amount) || s.Amount < 0 || !Number.isFinite(s.Price) || s.Price <= 0 || s.Type !== 0 && s.Type !== 1 || s.CharacterId != null && s.CharacterId !== e || s.UserId != null && s.UserId !== t) throw new Error("实时委托数据异常，请重新统计");
      l.add(s.Id);
    }
    return i.filter((s) => s.Amount > 0);
  }
  async function No(e, t, r, a, i) {
    const l = ct(t);
    if (!await cn(e, async (s) => {
      var o;
      if (!Number.isFinite(Date.parse(i))) throw new Error("请重新统计");
      if (((o = zt(e)[l]) == null ? void 0 : o.at) >= Date.parse(i)) throw new Error("该委托已处理，请重新统计");
      te.assertAccount(e);
      const c = await Ot(t.characterId, e), d = c.find((u) => u.Id === t.orderId);
      if (!d || d.Price !== t.price || d.Type !== t.type || d.Amount !== t.amount) throw new Error("原单已变化，请重新统计后再改单");
      s(), ur(e, l, "改单中");
      let h = !1;
      try {
        const u = await ii(t.orderId, s);
        if (u.State !== 0) throw new Error(u.Message || "撤销原挂单失败");
        h = !0, s();
        const m = await Ot(t.characterId, e), f = new Map(c.filter((g) => g !== d).map((g) => [g.Id, g]));
        if (m.length !== f.size || m.some((g) => {
          const _ = f.get(g.Id);
          return !_ || _.Price !== g.Price || _.Type !== g.Type || _.Amount !== g.Amount;
        })) throw new Error("撤单后委托与预期不符，请重新统计");
        s();
        const v = await nn(t.characterId, r, a, t.type === 1, s);
        if (v.State !== 0) throw new Error(v.Message || "重新挂单失败");
        s(), ur(e, l, "已改单");
      } catch (u) {
        s(), ur(e, l, "待核对");
        const m = u instanceof Error ? u.message : "请求失败";
        throw new Error(h ? `原单已撤销，重挂未确认，请核对委托。${m}` : `原单未确认撤销，未重挂。${m}`);
      }
    })) throw new Error("另一页面正在处理委托，请稍后重试");
  }
  const dn = (e) => new Promise((t) => window.setTimeout(t, e)), hr = (e) => ke(`stardust-pending:${e}`), Tt = (e) => Number.isSafeInteger(e) && e > 0;
  function un(e) {
    const t = xe(hr(e));
    if (t === null) return null;
    const r = JSON.parse(t);
    if (r?.owner !== e || !Tt(r.sourceId) || !Number.isFinite(r.price) || r.price <= 0 || !Array.isArray(r.owned) || r.owned.some((a) => !Tt(a.id) || !Tt(a.amount)) || r.pending && (!Tt(r.pending.amount) || !Array.isArray(r.pending.previous))) throw new Error("碎片待核对记录异常，请手动检查卖单");
    return r;
  }
  async function gi(e, t) {
    let r;
    if (!await cn(e, async (a) => {
      if (await te.verifyAccount() !== e) throw new Error("账号已变化，停止执行");
      a(), r = await t(() => {
        a(), te.assertAccount(e);
      });
    })) throw new Error("另一页面正在处理委托，请稍后重试");
    return r;
  }
  function vi(e, t) {
    const { owner: r, sourceId: a, price: i, owned: l } = e;
    function s() {
      t(), e.pending || l.length ? localStorage.setItem(hr(r), JSON.stringify(e)) : sn(hr(r));
    }
    async function o() {
      var h;
      const u = await $t(a);
      if (t(), u.State !== 0 || !Array.isArray((h = u.Value) == null ? void 0 : h.Asks) || u.Value.Asks.some((m) => !Tt(m.Id) || m.UserId != null && m.UserId !== r || m.CharacterId != null && m.CharacterId !== a) || new Set(u.Value.Asks.map((m) => m.Id)).size !== u.Value.Asks.length || !Number.isSafeInteger(u.Value.Amount) || u.Value.Amount < 0) throw new Error(u.Message || "读取可用持股或卖单失败");
      return u.Value;
    }
    async function c(h) {
      const u = await to(h.id, () => {
        t(), h.cancelling = !0, s();
      });
      if (u.State !== 0) throw new Error(u.Message || "撤回卖单失败");
      l.splice(l.indexOf(h), 1), s();
    }
    async function d(h) {
      for (const u of [...l]) if (t(), !u.cancelling) {
        try {
          const m = (await o()).Asks.find((f) => f.Id === u.id);
          if (!m || m.Price !== i || m.Amount !== u.amount || (m.Type ?? 0) !== 0) continue;
          await c(u), h("info", `已撤回临时卖单 #${u.id}`);
        } catch (m) {
          h("failed", m instanceof Error ? m.message : "撤单失败");
        }
        await dn(200);
      }
    }
    return { save: s, cancel: c, cleanup: d, readTrading: o };
  }
  function _o(e, t, r) {
    return gi(e, async (a) => {
      const i = un(e);
      if (!i) return;
      const { cleanup: l, readTrading: s } = vi(i, a);
      await l(t);
      const { owned: o, pending: c, price: d, sourceId: h } = i;
      if (!c && !o.length) return;
      const u = await s(), m = c ? u.Asks.filter((g) => !c.previous.includes(g.Id) && g.Price === d && g.Amount === c.amount) : [], f = o.map((g) => g.id), v = [`角色 #${h} · 上架价 ₵${d}`, c && `未确认上架 ${c.amount} 股，当前同价同量新增单号：${m.map((g) => g.Id).join("、") || "无"}`, f.length && `请核对撤单或成交记录：${f.join("、")}`].filter(Boolean).join(`
`);
      t("info", v), r(v) && (a(), sn(hr(e)));
    });
  }
  function ko(e) {
    return gi(e.owner, (t) => Io(e, t));
  }
  async function Io({ owner: e, sourceId: t, targetId: r, ratio: a, price: i, maxShares: l, stopped: s, log: o }, c) {
    if (un(e)) throw new Error("上轮碎片卖单待核对，请先处理");
    const d = { owner: e, sourceId: t, price: i, owned: [] }, { owned: h } = d, { save: u, cancel: m, cleanup: f, readTrading: v } = vi(d, c), g = { listed: 0, batches: 0, shares: 0 }, _ = He(a);
    async function p() {
      let y = await v();
      if (y.Amount === 0) {
        if (!g.listed && !s()) throw new Error("消耗角色没有可用活股");
        return;
      }
      const w = l - g.shares, N = hi(y.Amount, a, w);
      o("info", `每批 ${_} 股，计划上架 ${N.length} 张，共 ${y.Amount} 股`);
      const C = y.Amount > w;
      for (const [A, E] of N.entries()) {
        if (s()) return;
        if (y.Amount < E) throw new Error("可用持股已变化，停止上架");
        const O = new Set(y.Asks.map((z) => z.Id)), L = await eo(t, i, E, !1, () => {
          if (c(), s()) throw new Error("已停止上架");
          d.pending = { previous: [...O], amount: E }, u();
        });
        if (!Number.isInteger(L?.State)) throw new Error("上架回执异常");
        if (L.State !== 0) throw delete d.pending, u(), new Error(L.Message || "上架失败");
        await dn(200);
        const V = await v(), H = V.Asks.filter((z) => !O.has(z.Id) && z.Price === i && z.Amount === E);
        if (H.length !== 1 || (H[0].Type ?? 0) !== 0 || V.Amount !== y.Amount - E || V.Asks.length !== O.size + 1 || !V.Asks.every((z) => O.has(z.Id) || z.Id === H[0].Id)) throw new Error("无法唯一确认新卖单，已停止，请核对卖单");
        const R = H[0].Id;
        h.push({ id: R, amount: E, freezeOnly: C && A === N.length - 1 }), delete d.pending, u(), g.listed++, o("info", `上架 #${R} · ${E} 股，剩余可用 ${V.Amount} 股`), y = V;
      }
      if (y.Amount !== 0) throw new Error(`仍有 ${y.Amount} 股未冻结，已停止`);
    }
    let b;
    try {
      for (await p(); !s() && h.length > 0 && g.shares < l; ) {
        const y = await v();
        if (s()) break;
        if (y.Amount > 0) {
          o("info", `检测到 ${y.Amount} 股未冻结，先补上架`), await p();
          continue;
        }
        const w = new Map(y.Asks.map((E) => [E.Id, E]));
        if (h.some((E) => !w.has(E.id))) throw new Error("临时卖单已变化，请检查成交记录");
        const N = h.reduce((E, O) => E.id < O.id ? E : O), C = w.get(N.id);
        if (N.freezeOnly || g.shares + C.Amount > l) break;
        if (C.Amount !== N.amount || C.Price !== i || (C.Type ?? 0) !== 0) throw new Error("临时卖单价格或股数已变化，已停止");
        if (await m(N), s()) break;
        const A = await bo(t, r, C.Amount, () => {
          if (c(), s()) throw new Error("已停止使用碎片");
        });
        if (A.State !== 0) throw new Error(A.Message || "星光碎片使用失败");
        g.batches++, g.shares += C.Amount, o("success", `第 ${g.batches} 批 · ${C.Amount} 股，预计固定资产 +${mi(C.Amount, a)}`), h.length && !s() && await dn(300);
      }
    } catch (y) {
      b = y;
    } finally {
      if (await f(o), h.length || d.pending) {
        const y = b instanceof Error ? b.message + "。" : "";
        b = new Error(`${y}角色 #${t} 有待核对的临时卖单，请先核对再执行`);
      }
    }
    if (b) throw b;
    return g;
  }
  const Co = ({ className: e, ...t }) => n("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: [n("path", { d: "m3 16 4 4 4-4" }), n("path", { d: "M7 20V4" }), n("path", { d: "m21 8-4-4-4 4" }), n("path", { d: "M17 4v16" })] }), bi = ({ className: e, ...t }) => n("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: [n("path", { d: "M5 12h14" }), n("path", { d: "m12 5 7 7-7 7" })] }), So = ({ className: e, ...t }) => n("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: n("path", { d: "M20 6 9 17l-5-5" }) }), De = ({ className: e, ...t }) => n("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: n("path", { d: "m6 9 6 6 6-6" }) }), je = ({ className: e, ...t }) => n("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: n("path", { d: "m18 15-6-6-6 6" }) }), hn = ({ className: e, ...t }) => n("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: [n("circle", { cx: "12", cy: "12", r: "10" }), n("line", { x1: "12", x2: "12", y1: "8", y2: "12" }), n("line", { x1: "12", x2: "12.01", y1: "16", y2: "16" })] }), Re = ({ className: e, ...t }) => n("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: [n("circle", { cx: "8", cy: "8", r: "6" }), n("path", { d: "M18.09 10.37A6 6 0 1 1 10.34 18" }), n("path", { d: "M7 6h1v4" }), n("path", { d: "m16.71 13.88.7.71-2.82 2.82" })] }), Ao = ({ className: e, ...t }) => n("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: [n("path", { d: "M15 3h6v6" }), n("path", { d: "M10 14 21 3" }), n("path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" })] }), mr = ({ className: e, ...t }) => n("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: [n("path", { d: "m14.5 12.5-8 8a2.119 2.119 0 1 1-3-3l8-8" }), n("path", { d: "m16 16 6-6" }), n("path", { d: "m8 8 6-6" }), n("path", { d: "m9 7 8 8" }), n("path", { d: "m21 11-8-8" })] }), fr = ({ className: e, ...t }) => n("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: [n("path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }), n("path", { d: "M3 3v5h5" }), n("path", { d: "M12 7v5l4 2" })] }), Ae = ({ className: e, ...t }) => n("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: [n("path", { d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" }), n("path", { d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" }), n("path", { d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" })] }), qe = ({ className: e, ...t }) => n("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: n("path", { d: "M21 12a9 9 0 1 1-6.219-8.56" }) }), dt = ({ className: e, ...t }) => n("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: [n("path", { d: "M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z" }), n("path", { d: "M12 22V12" }), n("polyline", { points: "3.29 7 12 12 20.71 7" }), n("path", { d: "m7.5 4.27 9 5.15" })] }), Eo = ({ className: e, ...t }) => n("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: [n("rect", { x: "14", y: "4", width: "4", height: "16", rx: "1" }), n("rect", { x: "6", y: "4", width: "4", height: "16", rx: "1" })] }), wi = ({ className: e, ...t }) => n("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: [n("path", { d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" }), n("path", { d: "m15 5 4 4" })] }), yi = ({ className: e, ...t }) => n("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: n("polygon", { points: "6 3 20 12 6 21 6 3" }) }), ut = ({ className: e, ...t }) => n("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: [n("path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" }), n("path", { d: "M21 3v5h-5" }), n("path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" }), n("path", { d: "M8 16H3v5" })] }), xi = ({ className: e, ...t }) => n("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: [n("path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }), n("path", { d: "M3 3v5h5" })] }), mn = ({ className: e, ...t }) => n("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: [n("path", { d: "M15 12h-5" }), n("path", { d: "M15 8h-5" }), n("path", { d: "M19 17V5a2 2 0 0 0-2-2H4" }), n("path", { d: "M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3" })] }), pr = ({ className: e, ...t }) => n("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: [n("circle", { cx: "11", cy: "11", r: "8" }), n("path", { d: "m21 21-4.3-4.3" })] }), Ni = ({ className: e, ...t }) => n("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: [n("path", { d: "M20 7h-9" }), n("path", { d: "M14 17H5" }), n("circle", { cx: "17", cy: "17", r: "3" }), n("circle", { cx: "7", cy: "7", r: "3" })] }), Mo = ({ className: e, ...t }) => n("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: [n("path", { d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" }), n("path", { d: "m9 12 2 2 4-4" })] }), _i = ({ className: e, ...t }) => n("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: [n("path", { d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" }), n("path", { d: "M20 3v4" }), n("path", { d: "M22 5h-4" }), n("path", { d: "M4 17v2" }), n("path", { d: "M5 18H3" })] }), Vt = ({ className: e, ...t }) => n("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: n("rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }) }), Fe = ({ className: e, ...t }) => n("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: [n("circle", { cx: "12", cy: "12", r: "10" }), n("circle", { cx: "12", cy: "12", r: "6" }), n("circle", { cx: "12", cy: "12", r: "2" })] }), fn = ({ className: e, ...t }) => n("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: [n("path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" }), n("circle", { cx: "9", cy: "7", r: "4" }), n("path", { d: "M22 21v-2a4 4 0 0 0-3-3.87" }), n("path", { d: "M16 3.13a4 4 0 0 1 0 7.75" })] }), pn = ({ className: e, ...t }) => n("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: [n("path", { d: "M18 6 6 18" }), n("path", { d: "m6 6 12 12" })] }), We = typeof GM_getValue == "function" && typeof GM_setValue == "function";
  function gn(e) {
    if (!e) return null;
    try {
      return JSON.parse(e);
    } catch {
      return null;
    }
  }
  function Je(e) {
    if (!We) return null;
    try {
      return GM_getValue(e) ?? null;
    } catch {
      return ae.error("读取跨站统计失败，暂用本站记录"), null;
    }
  }
  function nt(e, t, r = Je(e)) {
    try {
      We && r !== t && GM_setValue(e, t);
    } catch {
      ae.error("跨站同步失败，请检查油猴存储空间");
    }
  }
  function vn(e, t, r) {
    nt(e, t, r);
    try {
      localStorage.getItem(e) !== t && localStorage.setItem(e, t);
    } catch {
      ae.error("本站统计缓存写入失败，请检查浏览器存储空间");
    }
  }
  function ki(e, t) {
    const r = Je(e);
    return r !== null ? r : (t !== null && nt(e, t, r), t);
  }
  function Ii(e, t) {
    localStorage.setItem(e, t), nt(e, t);
  }
  function ht(e, t, r, a) {
    const i = Te(e, t), l = Je(i);
    let s = null;
    try {
      s = pi(e, t);
    } catch {
      ae.error("读取本站统计明细失败");
    }
    const o = [a, gn(l), gn(s)].filter((d) => d && d.userId === t && Number.isFinite(Date.parse(d.time)) && Array.isArray(d.rows) && r(d)).sort((d, h) => Date.parse(h.time) - Date.parse(d.time))[0];
    if (!o) return null;
    const c = JSON.stringify(o);
    return (s !== c || l !== c) && vn(i, c, l), o;
  }
  function $o(e, t, r, a = [], i) {
    const l = Te(e, t), s = l + ":cleared", o = e + ":restored-by", c = Je(l), d = Je(s), h = i === "clear" ? Date.now() : Math.max(Number(d) || 0, Number(xe(s)) || 0);
    h && vn(s, String(h), d);
    const u = (p) => {
      const b = gn(p);
      return Array.isArray(b) ? b.filter((y) => y && Date.parse(y.time) > h) : [];
    }, m = (p) => p.userId == null || p.userId === t, f = xe(l), v = wo(e).reduce((p, b) => p.concat(u(b)), []), g = xe(o) ? [] : r(v.filter((p) => p.userId == null)), _ = r([...a.filter((p) => Date.parse(p.time) > h && m(p)), ...u(c).filter(m), ...u(f).filter(m), ...v.filter((p) => p.userId === t), ...i === "restore" ? g : []]);
    if (_.length || h) {
      const p = JSON.stringify(_);
      (f !== p || c !== p) && vn(l, p, c), i === "restore" && g.length && localStorage.getItem(l) === p && localStorage.setItem(o, String(t));
    }
    return { entries: _, unclaimed: i === "restore" ? 0 : g.length };
  }
  function at(e, t) {
    const r = (i) => {
      i.key && e.includes(i.key) && t();
    };
    window.addEventListener("storage", r), window.addEventListener("focus", t);
    const a = typeof GM_addValueChangeListener == "function" && typeof GM_removeValueChangeListener == "function" ? e.map((i) => GM_addValueChangeListener(i, (l, s, o, c) => {
      c && t();
    })) : [];
    return () => {
      window.removeEventListener("storage", r), window.removeEventListener("focus", t), a.forEach((i) => GM_removeValueChangeListener(i));
    };
  }
  function Ci(e, t, r, a, i = []) {
    const [l, s] = k([]), [o, c] = k(0);
    function d(m = [], f) {
      try {
        const v = $o(e, t, r, m, f);
        s(v.entries), c(v.unclaimed);
      } catch {
        ae.error("统计记录读取失败，请检查浏览器存储权限"), m.length && s((v) => r([...m, ...v]));
      }
    }
    U(() => {
      if (d(i), !a) return;
      const m = Te(e, t);
      return at([m, m + ":cleared"], () => d());
    }, [e, t, a]);
    function h() {
      window.confirm(`本站有 ${o} 期旧记录未标注账号。确认它们属于当前账号 #${t} 并合并？同一周保留较新的统计。`) && d([], "restore");
    }
    function u() {
      const m = We ? "所有同步站点" : "本站";
      window.confirm(`清空当前账号在${m}的这项统计历史？`) && d([], "clear");
    }
    return { history: l, update: d, unclaimed: o, restore: h, clear: u };
  }
  function Dt({ icon: e, title: t, description: r, children: a }) {
    return n("header", { className: "tg-header", children: [n("span", { className: "tg-icon", children: n(e, {}) }), n("div", { className: "min-w-0", children: [n(Vs, { children: t }), n(Ds, { className: "mt-1 text-xs", children: r })] }), a] });
  }
  function Si({ label: e, loading: t, disabled: r, run: a, count: i, expanded: l, toggle: s, interrupt: o }) {
    return n("div", { className: "tg-actions", children: [t && o ? n(j, { size: "sm", variant: "secondary", onClick: o, children: [n(Vt, {}), "中断查询"] }) : n(j, { size: "sm", disabled: t || r, onClick: a, children: [t ? n(qe, { className: "animate-spin" }) : n(ut, {}), e] }), n(j, { size: "sm", variant: "secondary", "aria-expanded": l, onClick: s, children: [n(fr, {}), "历史 ", i, l ? n(je, {}) : n(De, {})] })] });
  }
  const Po = { default: "text-foreground", amount: "text-amber-400", info: "text-sky-400", success: "text-emerald-400" };
  function ye({ icon: e, label: t, value: r, hint: a, tone: i = "default" }) {
    return n("div", { className: "tg-stat", "data-tone": i, children: [n("span", { className: "tg-stat-icon", children: n(e, { className: "size-3.5" }) }), n("div", { className: "min-w-0 flex-1", children: [n("div", { className: "truncate text-[11px] text-muted-foreground", children: t }), n("div", { className: Z("tg-number font-semibold tabular-nums", Po[i]), children: r }), a ? n("div", { className: "mt-0.5 truncate text-[10px] text-muted-foreground/70", children: a }) : null] })] });
  }
  function Ve({ icon: e, title: t, hint: r, className: a }) {
    return n("div", { className: Z("flex flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-border/70 px-3 py-8 text-center", a), children: [n(e, { className: "size-5 text-muted-foreground/50" }), n("div", { className: "text-xs text-muted-foreground", children: t }), r ? n("div", { className: "text-[11px] text-muted-foreground/60", children: r }) : null] });
  }
  function pe({ icon: e, title: t, hint: r, action: a, children: i, className: l, bodyClassName: s }) {
    return n("section", { className: Z("tg-section", l), children: [n("div", { className: "tg-section-heading", children: [n("div", { className: "flex min-w-0 items-center gap-1.5", children: [e ? n(e, { className: "tg-section-icon size-4 shrink-0" }) : null, n("span", { className: "truncate text-sm font-semibold", children: t }), r ? n("span", { className: "truncate text-[11px] text-muted-foreground", children: r }) : null] }), a ? n("div", { className: "shrink-0", children: a }) : null] }), n("div", { className: s, children: i })] });
  }
  const Ai = (e) => e === null ? "—" : e === 0 ? "₵0" : `${e > 0 ? "+" : "-"}₵${ee(Math.abs(e), { useWUnit: !0 })}`, Ei = (e) => e === null || e === 0 ? "text-muted-foreground" : e > 0 ? "text-red-400" : "text-emerald-400", gr = ke("stardust-boost"), Lo = 640;
  let vr = null;
  const zo = async () => {
    if (vr) return vr;
    const e = await rn();
    return e.State === 0 && e.Value && (vr = { id: e.Value.Id, name: e.Value.Name }), vr;
  }, Oo = 50, To = 50, Vo = async (e, t) => {
    var r;
    const a = await zo();
    if (!a) throw new Error("读取用户信息失败");
    t.throwIfAborted();
    try {
      const i = await Ks(e, t);
      if (i.State === 0 && Array.isArray(i.Value)) {
        const l = i.Value.find((s) => s.UserId === a.id && s.CharacterId === e);
        if (l && Number.isFinite(l.Assets) && Number.isFinite(l.Sacrifices)) return { current: l.Assets, total: l.Sacrifices };
      }
    } catch (i) {
      if (t.aborted || i instanceof Error && i.message.startsWith("请求失败：429")) throw i;
    }
    for (let i = 1; i <= To; i++) {
      t.throwIfAborted();
      const l = await ai(encodeURIComponent(a.name), i, Oo, void 0, t);
      if (l.State !== 0 || !Array.isArray((r = l.Value) == null ? void 0 : r.Items) || l.Value.CurrentPage !== i || !Number.isSafeInteger(l.Value.TotalPages)) break;
      const s = l.Value.Items.find((o) => o.CharacterId === e);
      if (s) return { current: s.Assets, total: s.Sacrifices };
      if (i >= l.Value.TotalPages) return null;
    }
    throw new Error("圣殿列表未读全，请重试");
  }, mt = { price: 0, maxShares: Lo, useMarket: !0 }, Do = (e) => {
    try {
      const t = ki(Te(gr, e), pi(gr, e));
      if (!t) return mt;
      const r = JSON.parse(t), a = r.batch && r.maxBatches ? Math.floor(r.batch) * Math.floor(r.maxBatches) : null;
      return { price: r.price ?? mt.price, maxShares: r.maxShares ?? (a && a > 0 ? a : mt.maxShares), useMarket: r.useMarket ?? mt.useMarket };
    } catch {
      return mt;
    }
  };
  function Mi({ label: e, selected: t, onSelect: r, showAssets: a = !1, refreshKey: i = 0 }) {
    const [l, s] = k(""), o = po(l, 800), [c, d] = k([]), [h, u] = k(null), [m, f] = k(!1), [v, g] = k(null), [_, p] = k(0);
    return U(() => {
      if (!a || !t) {
        u(null), g(null), f(!1);
        return;
      }
      const b = t.CharacterId;
      u(null), g(null), f(!0);
      const y = new AbortController(), w = window.setTimeout(() => {
        y.abort(), f(!1), g("failed");
      }, 15e3);
      return Vo(b, y.signal).then((N) => {
        y.signal.aborted || (f(!1), N ? u(N) : g("not-found"));
      }).catch(() => {
        y.signal.aborted || (u(null), f(!1), g("failed"));
      }).finally(() => window.clearTimeout(w)), () => {
        y.abort(), window.clearTimeout(w);
      };
    }, [a, t, _, i]), U(() => {
      const b = o.trim();
      if (!b) {
        d([]);
        return;
      }
      let y = !1;
      return Xs(Ls(b)).then((w) => {
        y || d(w.State === 0 ? w.Value.slice(0, 5) : []);
      }).catch(() => {
        y || d([]);
      }), () => {
        y = !0;
      };
    }, [o]), t ? n("div", { className: "flex flex-row items-center gap-x-2 rounded-lg border p-2", children: [n(oi, { className: "size-8 rounded-full", children: [n(ci, { className: "object-cover object-top", src: qa(t.Icon), alt: me(t.Name) }), n(di, { className: "rounded-lg", children: "C" })] }), n("div", { className: "flex min-w-0 flex-1 flex-col", children: [n("div", { className: "flex items-center gap-x-1 text-sm font-semibold", children: [n("span", { className: "truncate", children: ["#", t.CharacterId, "「", me(t.Name), "」"] }), n(ui, { level: t.Level, zeroCount: t.ZeroCount })] }), n("div", { className: "text-xs text-muted-foreground", children: a ? h ? n(Q, { children: ["固定资产：", n("span", { className: "tabular-nums", children: [P(h.current), " /", " ", P(h.total)] }), n("span", { className: "ml-1 opacity-70", children: ["（可补", " ", P(Math.max(0, h.total - h.current)), "）"] }), h.total === 0 && n("span", { className: "ml-1 text-amber-500", children: "零级塔，上限为 0" })] }) : m ? "固定资产读取中…（逐页查询我的圣殿）" : n("button", { type: "button", onClick: () => p((b) => b + 1), className: "underline decoration-dotted underline-offset-2 hover:text-foreground", children: v === "not-found" ? "我的圣殿中未找到该角色（可能未建塔），点击重试" : "固定资产读取失败或超时，点击重试" }) : n(Q, { children: ["持股：", P(t.UserAmount ?? 0)] }) })] }), n(j, { type: "button", size: "sm", variant: "secondary", onClick: () => {
      s(""), d([]), r(null);
    }, children: "重选" })] }) : n("div", { className: "flex flex-col gap-y-1", children: [n("div", { className: "relative", children: [n(fe, { className: "ps-9", "aria-label": e, placeholder: `搜索${e}`, value: l, onChange: (b) => s(b.target.value) }), n(pr, { width: 16, height: 16, className: "pointer-events-none absolute inset-y-0 start-0 my-auto ms-3 text-muted-foreground/80" })] }), c.length > 0 && n("div", { className: "flex flex-col rounded-lg border p-1", children: c.map((b) => n("button", { type: "button", className: "flex cursor-pointer flex-row items-center gap-x-1.5 rounded-sm p-1 hover:bg-accent", onClick: () => r(b), children: [n(oi, { className: "size-7 rounded-full", children: [n(ci, { className: "object-cover object-top", src: qa(b.Icon), alt: me(b.Name) }), n(di, { className: "rounded-lg", children: "C" })] }), n("div", { className: "flex min-w-0 flex-1 items-center gap-x-1 text-xs font-semibold", children: [n("span", { className: "truncate", children: ["#", b.CharacterId, "「", me(b.Name), "」"] }), n(ui, { level: b.Level, zeroCount: b.ZeroCount })] })] }, b.CharacterId)) })] });
  }
  function jo({ owner: e, open: t, onOpenChange: r }) {
    const [a, i] = k(null), [l, s] = k(null), [o, c] = k(mt), [d, h] = k(0), [u, m] = k(0), [f, v] = k(!1), [g, _] = k(""), p = () => {
      try {
        const $ = un(e);
        _($ ? `角色 #${$.sourceId} 有上轮卖单待核对` : "");
      } catch {
        _("无法读取碎片记录，请检查浏览器存储及卖单");
      }
    }, [b, y] = k([]), w = be(!1), N = be(0);
    U(() => {
      t && (p(), y([]));
    }, [t, e]), U(() => {
      if (!t || f) return;
      const $ = () => c(Do(e));
      return $(), at([Te(gr, e)], $);
    }, [t, e, f]);
    const C = ($) => {
      c((S) => {
        const F = { ...S, ...$ };
        try {
          Ii(Te(gr, e), JSON.stringify(F));
        } catch {
        }
        return F;
      });
    }, A = ($, S) => {
      N.current += 1, y((F) => [{ id: N.current, time: (/* @__PURE__ */ new Date()).toLocaleTimeString("zh-CN", { hour12: !1 }), status: $, message: S }, ...F].slice(0, 300));
    };
    U(() => {
      if (!t || !a) {
        h(0);
        return;
      }
      let $ = !1;
      return $t(a.CharacterId).then((S) => {
        $ || h(S.State === 0 ? S.Value.Amount : 0);
      }).catch(() => {
        $ || h(0);
      }), () => {
        $ = !0;
      };
    }, [a, u, t]);
    const E = ce(() => a && l ? go(a, l) : null, [a, l]), O = ce(() => E === null ? [] : hi(d, E, o.maxShares), [d, E, o.maxShares]), L = ce(() => {
      let $ = o.maxShares;
      const S = [];
      for (const F of O) F > $ || ($ -= F, S.push(F));
      return S;
    }, [O, o.maxShares]), V = ce(() => E === null ? 0 : L.reduce(($, S) => $ + mi(S, E), 0), [L, E]), H = Math.min(d, o.maxShares), R = Math.max(0, d - H), z = () => {
      w.current = !0, A("info", "已请求停止，当前步骤结束后停止");
    }, B = async () => {
      if (!f) {
        v(!0);
        try {
          await _o(e, A, ($) => window.confirm(`${$}
请先在交易页核对并处理未确认的卖单。确认已处理完毕并清除待核对记录？取消可保留记录。`));
        } catch ($) {
          de($ instanceof Error ? $.message : "核对失败");
        } finally {
          p(), m(($) => $ + 1), v(!1);
        }
      }
    }, ne = async () => {
      if (!f) {
        if (!a || !l) {
          de("请先选择消耗角色和目标角色");
          return;
        }
        if (a.CharacterId === l.CharacterId) {
          de("消耗角色和目标角色不能相同");
          return;
        }
        if (!Number.isFinite(o.price) || o.price <= 0) {
          de("请填写大于 0 的上架价格");
          return;
        }
        if (!Number.isSafeInteger(o.maxShares) || o.maxShares <= 0) {
          de("单次消耗股数上限必须大于 0");
          return;
        }
        if (E === null || !Number.isFinite(E) || E <= 0) {
          de("效率比无效，无法执行");
          return;
        }
        if (o.maxShares < He(E)) {
          de(`单次消耗股数上限不能低于每批股数 ${He(E)}，否则一批也换不到固定资产`);
          return;
        }
        w.current = !1, v(!0), y([]), N.current = 0;
        try {
          if (o.useMarket) {
            const F = await dr(a.CharacterId);
            if (F.State !== 0) throw new Error(F.Message || "获取盘口深度失败");
            const q = F.Value.Bids.reduce((G, se) => Math.max(G, se.Price), 0);
            if (!Number.isFinite(q)) throw new Error("最高买价异常，已中止");
            if (q > 0 && o.price <= q) throw new Error(`上架价 ₵${o.price} 不高于当前最高买价 ₵${q}，会被立刻买走，已中止`);
            A("info", `盘口最高买价 ₵${q}，上架价 ₵${o.price}，价差安全`);
          }
          const $ = await ko({ owner: e, sourceId: a.CharacterId, targetId: l.CharacterId, ratio: E, ...o, stopped: () => w.current, log: A }), S = w.current ? "已停止" : "执行结束";
          A("success", `${S}，上架 ${$.listed} 张，消耗 ${$.batches} 批 / ${$.shares} 股`), ae.info(S);
        } catch ($) {
          const S = $ instanceof Error ? $.message : "执行失败";
          A("failed", S), de(`${S}。请核对持股及临时卖单。`);
        } finally {
          p(), m(($) => $ + 1), v(!1);
        }
      }
    };
    return n(Et, { open: t, onOpenChange: ($) => {
      if (!$ && f) {
        ae.info("请先停止执行，等临时卖单撤回后再关闭");
        return;
      }
      r($);
    }, children: n(Mt, { "data-tool": "stardust", "aria-label": "星光碎片", className: "sm:max-w-2xl", children: [n(Dt, { icon: _i, title: "星光碎片", description: "分批上架活股，逐单撤回并使用碎片。超出上限的部分只冻结，结束后撤回。" }), n("div", { className: "tg-body", children: [g && n(pe, { icon: hn, title: g, children: n(j, { disabled: f, onClick: B, children: "核对并撤回已确认的临时单" }) }), n("fieldset", { disabled: f, className: "tg-settings", children: [n(pe, { icon: Fe, title: "角色", children: n("div", { className: "tg-characters", children: [n("div", { className: "space-y-1.5", children: [n(we, { className: "text-xs", children: "消耗角色" }), n(Mi, { label: "消耗角色", selected: a, onSelect: i })] }), n("div", { className: "flex items-center justify-center gap-x-1 text-xs text-muted-foreground", children: [n(bi, { className: "size-4" }), E !== null && n("span", { children: ["效率比 ", E, ":1"] })] }), n("div", { className: "space-y-1.5", children: [n(we, { className: "text-xs", children: "目标角色" }), n(Mi, { label: "目标角色", selected: l, onSelect: s, refreshKey: u, showAssets: !0 })] })] }) }), n(pe, { icon: Ni, title: "执行配置", children: [n("div", { className: "grid grid-cols-1 gap-3 sm:grid-cols-3", children: [n("div", { className: "space-y-1", children: [n(we, { className: "text-xs", children: "上架价格" }), n(Pt, { "aria-label": "上架价格", value: o.price, minValue: 0, onChange: ($) => C({ price: Number($) || 0 }) })] }), n("div", { className: "space-y-1", children: [n(we, { className: "text-xs", children: "每批股数（自动）" }), n("div", { className: "flex h-9 items-center rounded-md border bg-muted/30 px-3 text-sm tabular-nums", children: [E === null ? "—" : He(E), n("span", { className: "ml-1 text-xs text-muted-foreground", children: E === null ? "选择角色后计算" : `股 · 每批 +${E === 1 ? 1 : 2} 固定资产` })] })] }), n("div", { className: "space-y-1", children: [n(we, { className: "text-xs", children: "单次消耗股数上限" }), n(Pt, { "aria-label": "单次消耗股数上限", value: o.maxShares, minValue: 1, onChange: ($) => C({ maxShares: Math.floor(Number($)) || 0 }) })] })] }), n("div", { className: "mt-3 flex items-center gap-2", children: [n(fo, { "aria-label": "校验上架价高于最高买价", checked: o.useMarket, onCheckedChange: ($) => C({ useMarket: $ }) }), n("span", { className: "text-xs text-muted-foreground", children: ["校验上架价高于最高买价", n("span", { className: "ml-2 text-amber-400", children: "关闭后可能立即成交" })] })] })] })] }), n(pe, { icon: Ae, title: "上架计划", bodyClassName: "text-xs", children: [n("div", { className: "grid grid-cols-2 gap-2 sm:grid-cols-4", children: [n(ye, { icon: Ae, label: "可用活股", value: P(d) }), n(ye, { icon: Vt, label: "上架卖单张数", value: P(O.length) }), n(ye, { icon: yi, label: "上限内消耗批数", value: P(L.length) }), n(ye, { icon: Fe, label: "预计增加固定资产", tone: "success", value: P(V) })] }), O.length > 0 && n("div", { className: "mt-2 break-all rounded-lg border border-border/50 bg-muted/20 p-2 text-[11px] tabular-nums", children: ["上架方案：", O.length <= 12 ? O.join(" + ") : `${O.slice(0, 10).join(" + ")} + … + ${O[O.length - 1]}`, n("span", { className: "ml-1 text-muted-foreground", children: ["= ", P(d), " 股 /", " ", O.length, " 张（", R > 0 ? `上限内按 ${E === null ? "—" : He(E)} 股一批细分，超出的 ${P(R)} 股合并为一张大单冻结` : `全部可用活股按 ${E === null ? "—" : He(E)} 股一批（含余数单）`, "）"] })] }), n("div", { className: "mt-2 flex items-start gap-x-1 text-muted-foreground", children: [n(hn, { className: "mt-0.5 size-3 shrink-0" }), n("span", { children: [E === null ? "请选择消耗角色和目标角色。" : o.maxShares < He(E) ? `请将消耗上限调至至少 ${He(E)} 股。` : `本次最多消耗 ${P(H)} 股，预计增加 ${P(V)} 点固定资产，以实际结果为准。`, "原有卖单不参与本次操作。"] })] })] }), n("div", { className: "flex flex-row gap-x-2", children: [n(j, { className: "flex-1", disabled: f || !!g, onClick: ne, children: [f ? n(qe, { className: "animate-spin" }) : n(yi, {}), "开始执行"] }), n(j, { className: "flex-1", variant: "secondary", disabled: !f, onClick: z, children: [n(Vt, {}), "停止"] })] }), n(pe, { icon: mn, title: "执行记录", hint: f ? "执行中" : void 0, children: b.length === 0 ? n(Ve, { icon: mn, title: "暂无记录", hint: "开始执行后会在这里显示日志", className: "border-0" }) : n("div", { className: "flex max-h-40 flex-col gap-1 overflow-y-auto rounded-lg border border-border/50 p-2", children: b.map(($) => n("div", { className: Z("flex flex-row gap-x-2 text-xs", { "text-emerald-400": $.status === "success", "text-red-400": $.status === "failed", "text-muted-foreground": $.status === "info" }), children: [n("span", { className: "shrink-0 opacity-70", children: $.time }), n("span", { className: "min-w-0 break-all", children: $.message })] }, $.id)) }) })] })] }) });
  }
  const br = ke("order-snapshot"), $i = fi + br.slice(Lt.length), bn = "baselines", wn = '{"indexedDB":true}';
  function wr(e, t) {
    if (e && typeof e == "object" && "resetAt" in e && !("items" in e) && Number.isSafeInteger(e.resetAt) && e.resetAt >= 0) return e;
    if (!e || typeof e != "object" || "resetAt" in e || e.userId !== t || !Array.isArray(e.items) || e.orders !== e.items.length || typeof e.time != "string" || !Number.isFinite(Date.parse(e.time)) || e.scanTime !== void 0 && (typeof e.scanTime != "string" || !Number.isFinite(Date.parse(e.scanTime))) || e.items.some((r) => !r || !Number.isSafeInteger(r.orderId) || !Number.isSafeInteger(r.characterId) || typeof r.characterName != "string" || !Number.isSafeInteger(r.amount) || r.amount <= 0 || !Number.isFinite(r.price) || r.price <= 0)) throw new Error("补单基准损坏或账号不匹配");
    return e;
  }
  function Pi(e, t) {
    if (t === wn) throw new Error("无法找到已迁移的 IndexedDB 基准");
    if (t !== null) return t === "null" ? { resetAt: 0 } : wr(JSON.parse(t), e);
    const r = localStorage.getItem(br) ?? localStorage.getItem($i);
    if (r === null) return;
    const a = JSON.parse(r);
    if (a?.userId === e) return wr(a, e);
  }
  function Fo(e, t) {
    return e.length === t.length && e.every((r, a) => {
      const i = t[a];
      return r.orderId === i.orderId && r.characterId === i.characterId && r.characterName === i.characterName && r.level === i.level && r.type === i.type && r.amount === i.amount && r.price === i.price;
    });
  }
  function Li(e, t) {
    if (!t) return e;
    if (!e || "resetAt" in t) return t;
    if ("resetAt" in e) {
      if (e.resetAt === 0 || (t.scanTime ? Date.parse(t.scanTime) > e.resetAt : Date.parse(t.time) >= e.resetAt)) return t;
    } else if (e.scanTime) {
      if (t.scanTime) {
        const r = Date.parse(t.scanTime) - Date.parse(e.scanTime);
        if (r > 0) return t;
        if (r === 0 && Fo(t.items, e.items)) return e;
      }
    } else if (t.scanTime || Date.parse(t.time) >= Date.parse(e.time)) return t;
    throw new Error("补单基准已更新或重置，请重新统计");
  }
  function Wo(e) {
    return new Promise((t, r) => {
      const a = e.open(br, 1);
      a.onupgradeneeded = () => a.result.createObjectStore(bn), a.onerror = () => r(a.error), a.onblocked = () => {
        a.onsuccess = () => a.result.close(), r(new Error("IndexedDB 升级受阻，请关闭其他工具页面"));
      }, a.onsuccess = () => t(a.result);
    });
  }
  async function zi(e, t) {
    var r;
    const a = t ? "resetAt" in t ? "重置" : "保存" : "读取";
    try {
      const i = Te(br, e), l = Te($i, e);
      t && wr(t, e);
      const s = globalThis.indexedDB;
      if (!s) {
        const c = () => {
          const h = t && "resetAt" in t ? void 0 : Pi(e, localStorage.getItem(i) ?? localStorage.getItem(l)), u = Li(h, t);
          return u && u !== h && localStorage.setItem(i, JSON.stringify(u)), u && "items" in u ? u : null;
        }, d = (r = globalThis.navigator) == null ? void 0 : r.locks;
        return d ? await d.request(i, c) : c();
      }
      const o = await Wo(s);
      try {
        return await new Promise((c, d) => {
          const h = o.transaction(bn, "readwrite"), u = h.objectStore(bn), m = u.get(e);
          let f, v = null, g = null, _;
          h.onabort = () => d(_ ?? h.error ?? new Error("IndexedDB 事务中止")), m.onsuccess = () => {
            try {
              if (m.result === void 0 && (v = localStorage.getItem(i), g = localStorage.getItem(l)), t && "resetAt" in t) f = t;
              else {
                const p = m.result === void 0 ? Pi(e, v ?? g) : wr(m.result, e);
                f = Li(p, t);
              }
              f && f !== m.result && u.put(f, e);
            } catch (p) {
              _ = p, h.abort();
            }
          }, h.oncomplete = () => {
            try {
              if (f && m.result === void 0) {
                if (localStorage.getItem(i) !== v || localStorage.getItem(l) !== g) throw new Error("本地基准已被其他页面修改");
                const p = v ?? g;
                p !== null && p !== wn && p !== "null" && localStorage.setItem(v === null ? l : i, wn), v !== null && g !== null && localStorage.removeItem(l);
              }
              c(f && "items" in f ? f : null);
            } catch (p) {
              d(new Error("数据库已提交，旧基准清理失败：" + String(p)));
            }
          };
        });
      } finally {
        o.close();
      }
    } catch (i) {
      throw new Error(`无法${a}补单基准：${String(i)}。请检查浏览器存储并核对委托，勿重复补单`);
    }
  }
  async function yn(e) {
    return !e || !Number.isSafeInteger(e) || e <= 0 ? null : zi(e);
  }
  async function Bo(e, t, r) {
    if (!Number.isSafeInteger(t) || t <= 0) throw new Error("请先登录再保存补单基准");
    await zi(t, { userId: t, scanTime: r, time: (/* @__PURE__ */ new Date()).toISOString(), orders: e.length, items: e.map((a) => ({ ...a })) });
  }
  function Uo(e, t) {
    const r = /* @__PURE__ */ new Map();
    t.forEach((i) => {
      r.set(`${i.characterId}-${i.orderId}`, i);
    });
    const a = [];
    return e.items.forEach((i) => {
      const l = `${i.characterId}-${i.orderId}`, s = r.get(l);
      if (!s) {
        a.push({ characterId: i.characterId, characterName: i.characterName, level: i.level, orderId: i.orderId, price: i.price, previousAmount: i.amount, currentAmount: 0, filledAmount: i.amount, type: i.type, kind: "full" });
        return;
      }
      s.amount < i.amount && a.push({ characterId: i.characterId, characterName: i.characterName, level: i.level, orderId: i.orderId, price: i.price, previousAmount: i.amount, currentAmount: s.amount, filledAmount: i.amount - s.amount, type: i.type, kind: "partial" });
    }), a;
  }
  function Ho(e, t) {
    if (Object.is(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    const r = Object.keys(e), a = Object.keys(t);
    if (r.length !== a.length) return !1;
    for (const i of r) if (!Object.is(e[i], t[i])) return !1;
    return !0;
  }
  function Ro() {
    return (e) => {
      let t;
      const r = /* @__PURE__ */ new Set(), a = () => t, i = (o) => {
        const c = typeof o == "function" ? o(t) : o, d = { ...t, ...c };
        if (Object.is(d, t)) return;
        const h = t;
        t = d, r.forEach((u) => u(t, h));
      }, l = (o) => (r.add(o), () => {
        r.delete(o);
      });
      t = e(i, a, { getState: a, setState: i, subscribe: l });
      const s = (o) => {
        const c = o ?? ((m) => m), d = be({ has: !1, value: void 0 }), [, h] = k(0), u = be(c);
        return u.current = c, d.current.has || (d.current = { has: !0, value: u.current(t) }), U(() => l(() => {
          const m = u.current(t);
          Ho(m, d.current.value) || (d.current = { has: !0, value: m }, h((f) => f + 1));
        }), []), d.current.value;
      };
      return s.getState = a, s.setState = i, s.subscribe = l, s;
    };
  }
  const qo = ke("auto-replenish:v1:"), Jo = 24 * 60 * 60 * 1e3, Oi = 500, xn = () => ({ initialized: !1, globalMaxPrice: 0, replacePrice: 0, replaceShares: 0, characterOverrides: {}, events: [], lastCheckAt: null, lastCheckMessage: "", pausedCharacters: {}, configVersion: "legacy" }), Go = { ...xn(), baselineComplete: !1, trackedOrders: [], snapshotError: null, storageError: null, userId: null, phase: "uninitialized", progress: null }, yr = (e) => `${qo}${e}`, Nn = (e) => {
    const t = Number(e) || 0;
    return t <= 0 ? 0 : Math.round(t * 100) / 100;
  }, Ti = (e) => typeof crypto < "u" && "randomUUID" in crypto ? `${e}-${crypto.randomUUID()}` : `${e}-${Date.now()}-${Math.random().toString(36).slice(2)}`, _n = (e) => {
    const t = Date.now() - Jo;
    let r = 0;
    return e.filter((a) => new Date(a.time).getTime() >= t).sort((a, i) => new Date(i.time).getTime() - new Date(a.time).getTime()).filter((a, i) => (a.status === "success" && r++, i < Oi || a.status === "success" && r <= Oi));
  }, Ko = (e, t) => _n([...t, ...e]), kn = (e) => ({ ...e, id: e.id ?? Ti("event"), time: e.time ?? (/* @__PURE__ */ new Date()).toISOString() }), Vi = Object.keys(xn());
  function Di(e) {
    return JSON.stringify(Object.fromEntries(Vi.map((t) => [t, e[t]])));
  }
  function In(e, t) {
    const r = JSON.parse(e);
    if (!r || typeof r != "object" || Array.isArray(r) || r.userId != null && r.userId !== t) throw new Error("配置格式或所属账号异常");
    const a = [...r.events ?? [], ...r.replenishHistory ?? []], i = new Map(a.map((c) => [c.id, c])), l = { initialized: r.initialized ?? !1, globalMaxPrice: r.globalMaxPrice ?? 0, replacePrice: r.replacePrice ?? 0, replaceShares: r.replaceShares ?? 0, characterOverrides: Object.fromEntries(Object.entries(r.characterOverrides ?? {}).map(([c, d]) => [c, { skip: d?.skip ?? !1, maxPrice: d?.maxPrice ?? null, replacePrice: d?.replacePrice ?? null, replaceShares: d?.replaceShares ?? null }])), events: _n([...i.values()]), lastCheckAt: r.lastCheckAt ?? null, lastCheckMessage: r.lastCheckMessage ?? "", pausedCharacters: r.pausedCharacters ?? {}, configVersion: typeof r.configVersion == "string" && r.configVersion ? r.configVersion : "legacy" }, s = r.trackedOrders, o = s === void 0 || Array.isArray(s) && s.length === 0;
    return { state: l, raw: e, ordersEmpty: o };
  }
  const it = (e) => e instanceof Error ? e.message : String(e);
  let Cn = 0, ft = 0, xr = !1, pt = null;
  class gt extends Error {
  }
  const jt = () => Ti("cfg");
  function ji(e) {
    try {
      const t = xe(yr(e));
      return t === null ? null : In(t, e).state.configVersion;
    } catch (t) {
      throw new gt(`读取最新自动补单配置失败，已暂停，请刷新页面后重试。 ${it(t)}`);
    }
  }
  function Zo(e, t) {
    const { configVersion: r } = e(), a = ji(t);
    if (a !== null && a !== r) throw new gt("其他页面已更新自动补单配置或本页配置尚未保存，已暂停本次操作，请刷新页面并核对配置后再试。");
  }
  function Xo(e, t) {
    const { configVersion: r } = e(), a = ji(t);
    if (!(a === null || a === r) && !(r !== pt && a === pt)) throw new gt("其他页面已更新自动补单配置，请刷新页面并重新核对后再修改。");
  }
  function Nr(e, t) {
    const { userId: r } = e();
    if (!r) return !0;
    try {
      return Xo(e, r), !0;
    } catch (a) {
      if (a instanceof gt) return t({ storageError: `配置未保存：${a.message}` }), !1;
      throw a;
    }
  }
  async function Fi(e, t, r, a) {
    const i = ++ft, l = () => i === ft && r().userId === e;
    try {
      const s = await yn(e);
      if (!l()) return;
      const o = s !== null;
      if (a && (s || a.ordersEmpty)) {
        const c = yr(e);
        try {
          const d = Di(a.state);
          d !== a.raw && localStorage.getItem(c) === a.raw && localStorage.setItem(c, d);
        } catch (d) {
          t({ storageError: `压缩自动补单配置失败，已保留原记录。 ${it(d)}` });
        }
      }
      l() && t({ trackedOrders: s?.items ?? [], baselineComplete: o, snapshotError: null });
    } catch (s) {
      l() && t({ snapshotError: it(s) });
    }
  }
  async function Wi(e, t, r, a) {
    const i = Cn, l = () => Cn === i && t().userId === e;
    if (!await cn(e, async (s) => {
      const o = () => {
        if (s(), !l()) throw new Error("账号已切换，请重新统计");
        te.assertAccount(e), Zo(t, e);
      };
      if (o(), xr) throw new Error(t().storageError ?? "自动补单配置读取失败");
      const c = await yn(e);
      o();
      try {
        await a(c, o);
      } finally {
        l() && t().phase === "checking" && r({ phase: "paused", progress: null });
      }
    })) throw new Error("其他页面正在处理委托，请稍后重试");
  }
  const J = Ro()((e, t) => ({ ...Go, hydrateForUser: (r) => {
    if (r === t().userId) {
      r && t().snapshotError && Fi(r, e, t);
      return;
    }
    Cn++, ft++, xr = !1, pt = null;
    let a, i = null;
    try {
      const s = r ? xe(yr(r)) : null;
      r && s !== null && (a = In(s, r));
    } catch (s) {
      xr = !0, i = `读取自动补单配置失败，已暂停补单。 ${it(s)}`;
    }
    const l = a?.state ?? xn();
    pt = r ? l.configVersion : null, e({ ...l, userId: r, baselineComplete: !1, trackedOrders: [], snapshotError: null, storageError: i, phase: l.initialized ? "paused" : "uninitialized", progress: null }), r && Fi(r, e, t, a);
  }, initializeAndCheck: async (r, a, i, l, s) => {
    const { userId: o } = t();
    if (!o || !s) throw new Error("请先重新统计买单，再建立基线");
    if (!Number.isFinite(Date.parse(s))) throw new Error("请先重新统计");
    try {
      await Wi(o, t, e, async (c, d) => {
        if (!c) {
          const h = zt(o);
          if (l.some((u) => {
            var m;
            return ((m = h[ct(u)]) == null ? void 0 : m.at) >= Date.parse(s);
          })) throw new Error("挂单已手动修改，请先重新统计");
          await Sn(o, l, s, d), d();
        }
        ft++, e({ snapshotError: null, initialized: !0, baselineComplete: !0, trackedOrders: c?.items ?? l, globalMaxPrice: r, replacePrice: Nn(a), replaceShares: Math.floor(i), configVersion: jt(), lastCheckAt: (/* @__PURE__ */ new Date()).toISOString(), lastCheckMessage: "配置已保存，已建立基线，本次未下单。" });
      });
    } catch (c) {
      throw c instanceof gt && e({ storageError: c.message }), c;
    }
  }, updateGlobalLimits: (r, a, i) => {
    r <= 0 || Nr(t, e) && e({ globalMaxPrice: r, replacePrice: Nn(a), replaceShares: Math.max(0, Math.floor(i) || 0), configVersion: jt(), lastCheckMessage: "全局配置已更新。" });
  }, setCharacterOverride: (r, a) => {
    Nr(t, e) && e((i) => ({ characterOverrides: { ...i.characterOverrides, [r]: a }, configVersion: jt(), lastCheckMessage: `已更新角色 #${r} 的补单配置。` }));
  }, clearCharacterOverride: (r) => {
    Nr(t, e) && e((a) => {
      const i = { ...a.characterOverrides };
      return delete i[r], { characterOverrides: i, configVersion: jt(), lastCheckMessage: `角色 #${r} 已恢复使用全局配置。` };
    });
  }, resumeCharacter: (r) => {
    Nr(t, e) && e((a) => {
      const i = { ...a.pausedCharacters };
      return delete i[r], { pausedCharacters: i, configVersion: jt(), lastCheckMessage: `角色 #${r} 已恢复，下次补单时生效。` };
    });
  }, replenishFromSnapshot: async (r, a, i) => {
    const { userId: l, phase: s } = t();
    if (!l || s === "checking") throw new Error("请先登录并等待当前检查完成");
    if (!Number.isFinite(Date.parse(a))) throw new Error("请先重新统计");
    let o = { filled: 0, placed: 0 };
    try {
      await Wi(l, t, e, async (c, d) => {
        if (i !== void 0 && (c?.time ?? null) !== i) throw new Error("补单基准已更新，请重新打开");
        o = await Qo(t, e, l, c, r, a, d);
      });
    } catch (c) {
      throw c instanceof gt && e({ storageError: c.message, phase: "paused", progress: null }), c;
    }
    return o;
  } }));
  class Bi extends Error {
  }
  async function Qo(e, t, r, a, i, l, s) {
    const o = e();
    if (a != null && a.scanTime && Date.parse(a.scanTime) >= Date.parse(l)) throw new Error("该次明细已用作补单基准，请先重新统计");
    const c = zt(r);
    if (i.some((N) => {
      var C;
      return ((C = c[ct(N)]) == null ? void 0 : C.at) >= Date.parse(l);
    })) throw new Error("当前明细含已处理的挂单，请先重新统计");
    if (a && o.replaceShares <= 0) return t({ lastCheckMessage: "未设置「重挂固定股数」，已暂停：本次不撤单、不补单。" }), { filled: 0, placed: 0 };
    const d = new Set(Object.keys(c).map((N) => Number(N.split("-")[0]))), h = (a ? Uo(a, i) : []).filter((N) => !d.has(N.characterId)).sort((N, C) => C.currentAmount - N.currentAmount || N.price - C.price || C.orderId - N.orderId);
    if (!a || h.length === 0) return await Sn(r, i, l, s), s(), ft++, t({ trackedOrders: i, baselineComplete: !0, snapshotError: null, lastCheckAt: (/* @__PURE__ */ new Date()).toISOString(), lastCheckMessage: a ? `与上次明细对比没有成交的挂单（共 ${i.length} 张）。` : "已记录当前明细作为基准，下次统计后点击补单即可自动补充成交的挂单。" }), { filled: 0, placed: 0 };
    t({ phase: "checking", progress: { current: 0, total: h.length, label: "根据上次明细补单" }, lastCheckMessage: `发现 ${h.length} 张挂单变化，正在核对…` });
    const u = /* @__PURE__ */ new Map();
    for (const N of h) N.kind === "full" && u.set(N.characterId, (u.get(N.characterId) ?? 0) + N.previousAmount);
    let m = /* @__PURE__ */ new Map();
    if (u.size) try {
      m = await ec(Date.parse(a.scanTime ?? a.time), r, u, s);
    } catch {
      s();
      const N = "资金日志读取失败或不完整，无法排除主动撤单。本次未补单，请稍后重试。";
      throw t({ lastCheckMessage: N }), new Error(N);
    }
    let f = 0, v = 0;
    const g = [], _ = /* @__PURE__ */ new Set(), p = new Map(i.map((N) => [ct(N), N])), b = /* @__PURE__ */ new Map();
    for (const N of i) {
      const C = N.characterId, A = b.get(C) ?? /* @__PURE__ */ new Set();
      A.add(N.orderId), b.set(C, A);
    }
    for (const [N, C] of h.entries()) {
      s();
      const { characterId: A, characterName: E, orderId: O, type: L, price: V } = C, H = { characterId: A, characterName: E, orderId: O, type: L, price: V, filledAmount: C.filledAmount, originalAmount: C.previousAmount }, R = (G) => {
        g.push(kn({ ...H, kind: "skip", status: "skipped", message: G }));
      };
      if (t({ progress: { current: N + 1, total: h.length, label: `核对 ${me(E)}` } }), C.kind === "full") {
        const G = m.get(A);
        if (!G || G.cancelled || G.uncertain || G.shares !== u.get(A)) {
          f++, R(G != null && G.cancelled ? "检测到主动撤单，不补单。" : "资金日志无法确认消失订单全部被动成交，已跳过。");
          continue;
        }
      }
      const z = tc(o, A);
      if (!z || o.pausedCharacters[A]) {
        R("该角色已剔除或暂停。");
        continue;
      }
      const B = Math.floor(z.replaceShares), ne = z.replacePrice || V;
      if (!Number.isSafeInteger(B) || B <= 0 || !Number.isFinite(ne) || ne <= 0 || !Number.isFinite(z.maxPrice) || Math.max(V, ne) > z.maxPrice || C.currentAmount >= B) {
        R("价格或股数不符合补单配置。");
        continue;
      }
      const $ = Ui(A, ne), S = b.get(A);
      if (_.has(A) || S && (S.size > 1 || !S.has(O))) {
        R("该角色已有其他买单或本轮已处理。");
        continue;
      }
      _.add(A);
      const F = ct(C);
      let q = !1;
      try {
        const G = await Ot(A, r), se = G.find((K) => K.Id === O);
        if (C.kind === "full" ? se : !se || se.Amount !== C.currentAmount || se.Price !== V || se.Type !== L) {
          R("原单状态已变化，未撤单或补单。");
          continue;
        }
        const _e = (K) => Ui(A, K.Price) === $;
        if (G.length > (se ? 1 : 0)) {
          R("实时委托中已有其他买单。");
          continue;
        }
        s();
        try {
          ur(r, F, "已处理");
        } catch (K) {
          throw new Bi(`写入防重记录失败，已停止补单，请核对委托。 ${it(K)}`);
        }
        if (se) {
          const K = await ii(O, s);
          if (s(), K.State !== 0) throw new Error(K.Message || "撤销剩余挂单失败");
          if (q = !0, p.delete(F), (await Ot(A, r)).length > 0) {
            R("撤单后仍有买单，已停止重挂，请核对。");
            continue;
          }
        }
        s();
        const ge = await nn(A, ne, B, L === 1, s);
        if (s(), ge.State !== 0) throw new Error(ge.Message || "补单失败");
        v++;
        let Me = !1;
        try {
          const K = (await Ot(A, r)).filter((ve) => _e(ve) && ve.Type === L && ve.Amount <= B && !G.some(($e) => $e.Id === ve.Id));
          if (K.length === 1) {
            const ve = K[0], $e = { characterId: A, characterName: E, level: C.level, orderId: ve.Id, price: ve.Price, amount: ve.Amount, type: L };
            p.set(ct($e), $e), Me = !0;
          }
        } catch {
        }
        g.push(kn({ ...H, price: ne, kind: q ? "replace" : "fill", status: "success", message: `已补挂 ${B} 股。${Me ? "" : "新单号尚未确认，请核对委托。"}` }));
      } catch (G) {
        if (s(), G instanceof Bi) throw G;
        const se = G instanceof Error ? G.message : "补单失败";
        g.push(kn({ ...H, kind: "error", status: "failed", message: `${q ? "已撤销原单。" : ""}${se}，请核对委托，不自动重试。` }));
      }
    }
    s();
    const y = Array.from(p.values());
    await Sn(r, y, l, s), s(), ft++;
    const w = g.filter((N) => N.status === "failed").length;
    return t((N) => ({ phase: "paused", progress: null, trackedOrders: y, baselineComplete: !0, snapshotError: null, events: Ko(N.events, g), lastCheckAt: (/* @__PURE__ */ new Date()).toISOString(), lastCheckMessage: `明细变化 ${h.length} 张，补挂 ${v} 张，跳过 ${h.length - v - w} 张，异常 ${w} 张。` + (f ? `其中 ${f} 张涉及主动撤单或资金日志无法确认成交。` : "") })), { filled: h.length, placed: v };
  }
  function Yo(e, t) {
    const r = /* @__PURE__ */ new Map();
    for (const s of [...t.events, ...e.events]) s && typeof s.id == "string" && r.set(s.id, s);
    const a = Date.parse(e.lastCheckAt ?? "") || 0, i = Date.parse(t.lastCheckAt ?? "") || 0, l = e.lastCheckAt !== null && (t.lastCheckAt === null || a > i);
    return { ...t, events: _n([...r.values()]), lastCheckAt: l ? e.lastCheckAt : t.lastCheckAt, lastCheckMessage: l ? e.lastCheckMessage : t.lastCheckMessage };
  }
  J.subscribe((e, t) => {
    if (!e.userId || e.userId !== t.userId || xr || !Vi.some((i) => e[i] !== t[i])) return;
    const r = yr(e.userId);
    let a = null;
    try {
      const i = xe(r), l = i === null ? null : In(i, e.userId).state;
      let s = e;
      l && l.configVersion !== e.configVersion && l.configVersion !== pt && (s = Yo(e, l), a = "其他页面已更新自动补单配置，本页配置已过期；仅保存了补单记录，请刷新页面后重新核对配置。"), localStorage.setItem(r, Di(s)), s === e && (pt = e.configVersion);
    } catch (i) {
      a = `自动补单配置或记录未保存，请检查浏览器存储。 ${it(i)}`;
    }
    e.storageError !== a && J.setState({ storageError: a });
  });
  async function ec(e, t, r, a) {
    if (!Number.isFinite(e)) throw new Error("补单基准时间异常");
    const i = /* @__PURE__ */ new Map(), l = 100, s = /* @__PURE__ */ new Set();
    let o = 1 / 0, c, d;
    for (let h = 1; ; h++) {
      a();
      const u = await no(h, l);
      a();
      const m = u.Value;
      if (u.State !== 0 || !Array.isArray(m?.Items) || m.CurrentPage != null && m.CurrentPage !== h || d != null && d !== m.TotalPages || c != null && c !== m.TotalItems) throw new Error("资金日志分页异常");
      if (c = m.TotalItems, d = m.TotalPages, d != null && (!Number.isSafeInteger(d) || d < 0 || m.Items.length > 0 && h > d)) throw new Error("资金日志页数异常");
      if (!m.Items.length) {
        if (d || c != null && s.size !== c) throw new Error("资金日志缺页");
        return i;
      }
      for (const v of m.Items) {
        if (v.UserId != null && v.UserId !== t) throw new Error("资金日志账号不匹配");
        const g = Date.parse(v.LogTime);
        if (!Number.isFinite(g) || g > o || !Number.isSafeInteger(v.Id) || s.has(v.Id)) throw new Error("资金日志时间或编号异常");
        if (o = g, s.add(v.Id), g < e) continue;
        const _ = rc(v);
        if (_ === "cancelBid" && (!Number.isSafeInteger(v.RelatedId) || v.RelatedId <= 0)) throw new Error("无法定位撤单角色");
        if (!r.has(v.RelatedId)) continue;
        const p = i.get(v.RelatedId) ?? { cancelled: !1, uncertain: !1, shares: 0 };
        if (_ === "cancelBid" && (p.cancelled = !0), _ === "passiveFill") {
          const b = me(v.Description).match(/成交\s*(\d+(?:,\d{3})*)\s*股/), y = Number(b?.[1].replace(/,/g, ""));
          Number.isSafeInteger(y) && y > 0 ? p.shares += y : p.uncertain = !0;
        }
        i.set(v.RelatedId, p);
      }
      const f = d != null ? h < d : c != null ? s.size < c : m.Items.length >= (m.ItemsPerPage || l);
      if (c != null && (f ? s.size >= c : s.size !== c)) throw new Error("资金日志缺页");
      if (!f || o < e) return i;
    }
  }
  const tc = (e, t) => {
    const r = e.characterOverrides[t];
    return r != null && r.skip ? null : { maxPrice: r?.maxPrice ?? e.globalMaxPrice, replacePrice: Nn(r?.replacePrice ?? e.replacePrice), replaceShares: r?.replaceShares ?? e.replaceShares };
  };
  function Ui(e, t) {
    return `${e}:${Math.round(t * 100)}`;
  }
  async function Sn(e, t, r, a) {
    a(), await Bo(t, e, r), a();
    try {
      xo(e);
    } catch (i) {
      throw new Error(`基准已保存，但清理防重记录失败，请核对委托并重新统计。 ${it(i)}`);
    }
  }
  const rc = (e) => {
    const t = me(e.Description || "").split(/[（(]/)[0].trim();
    return /取消|撤销|撤单/.test(t) ? t.includes("买入") ? "cancelBid" : "other" : t.includes("买入成交") ? "activeBuy" : t.includes("买入委托") ? "passiveFill" : "other";
  }, _r = (e) => ke("scan:v1:" + (e ? "temple:" + e : "market"));
  async function An(e, t) {
    return globalThis.indexedDB ? new Promise((r, a) => {
      const i = indexedDB.open("tinygrail-tools-scans", 1);
      i.onupgradeneeded = () => i.result.createObjectStore("results"), i.onerror = () => a(i.error), i.onsuccess = () => {
        const l = i.result;
        try {
          const s = l.transaction("results", t ? "readwrite" : "readonly"), o = s.objectStore("results"), c = t ? void 0 : o.get(e);
          t && o.put(t, e), s.oncomplete = () => r(c?.result), s.onabort = () => a(s.error);
        } catch (s) {
          a(s);
        } finally {
          l.close();
        }
      };
    }) : (t && localStorage.setItem(e, JSON.stringify(t)), t ?? JSON.parse(xe(e) ?? "null"));
  }
  async function Hi(e) {
    const t = _r("owner" in e ? e.owner : void 0);
    if (We) {
      const r = Je(t), a = Ri(r);
      if (a && a.at > e.at) return;
      nt(t, JSON.stringify(e), r);
    }
    await An(t, e);
  }
  function Ri(e) {
    try {
      return e ? JSON.parse(e) : void 0;
    } catch {
      return;
    }
  }
  function qi(e, t) {
    try {
      if (!e || !Number.isFinite(e.at) || !Array.isArray(e.rows)) return;
      const r = (a) => Number.isSafeInteger(a.characterId) && typeof a.name == "string" && Number.isFinite(a.level);
      if ("owner" in e) {
        if (t && e.owner === t && e.userName && Array.isArray(e.ignored) && [...e.rows, ...e.ignored].every((a) => r(a) && Number.isFinite(a.capacity) && Number.isFinite(a.assets) && (a.available === null || Number.isFinite(a.available)))) return e;
      } else if (t === void 0 && e.minimum > 0 && Number.isFinite(e.marketSize) && e.rows.every((a) => r(a) && a.price >= e.minimum && a.current >= e.minimum && Number.isFinite(a.total) && Number.isFinite(a.shares))) return e;
    } catch {
    }
  }
  async function Ji(e) {
    const t = _r(e), r = qi(await An(t).catch(() => {
    }), e);
    if (!We) return r;
    const a = Je(t), i = qi(Ri(a), e);
    return i && (!r || i.at >= r.at) ? ((!r || JSON.stringify(r) !== a) && await An(t, i).catch(() => {
    }), i) : (r && nt(t, JSON.stringify(r), a), r);
  }
  function kr(e, t = !1) {
    const r = (t ? "查询已中断，小圣杯已限流" : "查询已中断") + (e ? "，已保留上一次结果" : "，未保存不完整的结果");
    return ae.info(r), r;
  }
  function Ir(e, t) {
    const r = be(null), [a, i] = k(null), [l, s] = k("");
    function o(h) {
      if (!r.current) return r.current = new AbortController(), s(""), i(h), r.current.signal;
    }
    function c(h) {
      var u;
      ((u = r.current) == null ? void 0 : u.signal) === h && (r.current = null, i(null));
    }
    function d() {
      const h = r.current;
      h && (c(h.signal), h.abort(), s(kr(t)));
    }
    return U(() => {
      e || d();
    }, [e]), { progress: a, setProgress: i, notice: l, setNotice: s, start: o, finish: c, interrupt: d };
  }
  function Ft({ message: e }) {
    return e ? n("p", { role: "status", className: "rounded-lg border border-amber-400/30 bg-amber-500/10 p-2 text-xs text-amber-300", children: e }) : null;
  }
  function Cr({ className: e, value: t, max: r = 100, rootColor: a = "bg-primary/20", indicatorColor: i = "bg-primary", ...l }) {
    const s = Math.min(100, Math.max(0, r > 0 ? (t || 0) / r * 100 : 0));
    return n("div", { role: "progressbar", "aria-valuenow": t ?? 0, "aria-valuemin": 0, "aria-valuemax": r, "data-slot": "progress", className: Z("bg-primary/20 relative h-2 w-full overflow-hidden rounded-full", a, e), ...l, children: n("div", { "data-slot": "progress-indicator", className: Z("h-full w-full flex-1 transition-all", i), style: { transform: `translateX(-${100 - s}%)` } }) });
  }
  const Wt = (e) => {
    const t = e > 0 ? 1e3 / e : 0;
    let r = 0;
    return async () => {
      if (!t) return;
      const a = Date.now(), i = Math.max(a, r);
      r = i + t;
      const l = i - a;
      l > 0 && await new Promise((s) => setTimeout(s, l));
    };
  }, Gi = 24, Ki = 12;
  async function Zi(e, t, r, a) {
    const i = Wt(Gi);
    let l = 0, s = !1;
    async function o() {
      for (; !t.aborted && !s && l < e; ) {
        const c = l++;
        if (await i(), t.aborted || s) return;
        let d = !0;
        try {
          await r(c);
        } catch (h) {
          if (h instanceof Error && h.message.startsWith("请求失败：429")) {
            s = !0;
            return;
          }
          d = !1;
        }
        !t.aborted && !s && a(c, d);
      }
    }
    return await Promise.all(Array.from({ length: Math.min(Ki, e) }, o)), t.throwIfAborted(), s;
  }
  async function Sr(e) {
    var t;
    const r = await rn(void 0, e);
    if (r.State !== 0 || !((t = r.Value) != null && t.Name) || !r.Value.Id) throw new Error(r.Message || "请先登录小圣杯");
    return r.Value;
  }
  async function En(e, t, r) {
    const a = await ai(encodeURIComponent(e), t, 50, void 0, r), i = a.Value;
    if (a.State !== 0 || !Array.isArray(i?.Items) || !Number.isSafeInteger(i.TotalPages) || i.TotalPages < 0 || !Number.isSafeInteger(i.TotalItems) || i.TotalItems < 0 || i.TotalPages > i.TotalItems + 1 || i.CurrentPage !== t) throw new Error(a.Message || "读取我的圣殿失败，请重试");
    return i;
  }
  async function Xi(e, t) {
    e.throwIfAborted();
    const r = await Sr(e), a = /* @__PURE__ */ new Map(), i = await En(r.Name, 1, e);
    e.throwIfAborted();
    const { TotalPages: l, TotalItems: s } = i, o = [i];
    let c = 2, d = 1, h = !1;
    t(1, Math.max(1, l));
    const u = Wt(16);
    async function m() {
      for (; !h && c <= l; ) {
        const f = c++;
        if (await u(), h) return;
        e.throwIfAborted();
        try {
          const v = await En(r.Name, f, e);
          if (h) return;
          if (e.throwIfAborted(), v.TotalPages !== l || v.TotalItems !== s) throw new Error("圣殿列表有变，请重试");
          o[f - 1] = v, t(++d, l);
        } catch (v) {
          throw h = !0, v;
        }
      }
    }
    await Promise.all(Array.from({ length: Math.min(4, l - 1) }, m)), e.throwIfAborted();
    for (const [f, v] of o.entries()) {
      const g = f + 1;
      for (const _ of v.Items) {
        const p = _.CharacterId;
        if (_.UserId !== r.Id || !Number.isSafeInteger(p) || p <= 0 || a.has(p)) throw new Error("圣殿归属异常或分页重复，请重新查询");
        a.set(p, { temple: _, page: g });
      }
    }
    if (e.throwIfAborted(), a.size !== s) throw new Error("圣殿列表不完整，请重试");
    return { owner: r.Id, userName: r.Name, temples: a };
  }
  const Ne = (e) => typeof e == "number" && Number.isFinite(e) && e > 0, Qi = (e) => Ne(e.current) && e.price < e.current;
  function nc(e) {
    const t = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set();
    for (const { characterId: a } of e) t.has(a) && r.add(a), t.add(a);
    return r;
  }
  function Yi(e) {
    const t = /* @__PURE__ */ new Map();
    for (const r of e) {
      if (!Ne(r.Price) || !Number.isSafeInteger(r.Amount) || r.Amount <= 0) continue;
      const a = `${r.Price}:${r.Type ?? 0}`, i = t.get(a);
      i ? i.Amount += r.Amount : t.set(a, { ...r });
    }
    return t;
  }
  function el(e, t, r) {
    const a = Yi(t);
    return Array.from(Yi(e), ([i, l]) => {
      var s;
      return { ...l, mine: ((s = a.get(i)) == null ? void 0 : s.Amount) ?? 0 };
    }).sort((i, l) => r * (i.Price - l.Price));
  }
  async function tl(e) {
    var t, r, a, i;
    const [l, s] = await Promise.all([dr(e), $t(e).catch(() => null)]);
    if (l.State !== 0 || !Array.isArray((t = l.Value) == null ? void 0 : t.Bids) || !Array.isArray((r = l.Value) == null ? void 0 : r.Asks)) throw new Error(l.Message || "读取买卖单失败");
    const o = s?.State === 0 && Array.isArray((a = s.Value) == null ? void 0 : a.Bids) && Array.isArray((i = s.Value) == null ? void 0 : i.Asks) ? s.Value : null;
    return { bids: el(l.Value.Bids, o?.Bids ?? [], -1), asks: el(l.Value.Asks, o?.Asks ?? [], 1), personalLoaded: o !== null };
  }
  const vt = (e) => Number.isSafeInteger(e) && e >= 0, Mn = [500, 2500, 12500];
  function rl(e, t, r, a = 0) {
    if (t <= 0 || t >= r) return null;
    const i = Math.ceil(Math.max(0, t - e) / 2), l = r - t;
    return { goal: r, restore: i, upgrade: l, missing: a === null ? null : Math.max(0, i + l - a) };
  }
  function ac(e, t) {
    return e.flatMap((r) => {
      const a = rl(r.assets, r.capacity, t, r.available);
      return a ? [{ ...r, ...a }] : [];
    });
  }
  function ic(e) {
    let t = null, r = 0, a = 0;
    for (const i of e) {
      if (!vt(i.Amount) || !Number.isFinite(i.Price) || i.Price < 0) throw new Error("卖单数据异常");
      if (i.Amount) {
        if (!Ne(i.Price)) {
          a += i.Amount;
          continue;
        }
        r += i.Amount, t = t === null ? i.Price : Math.min(t, i.Price);
      }
    }
    return { lowest: t, shares: r, unpriced: a };
  }
  const bt = ["mine", "valhalla", "gensokyo", "asks"];
  async function nl(e, t, r, a, i) {
    var l;
    if (t === "asks") {
      const d = await dr(e.characterId, i);
      if (d.State !== 0 || !Array.isArray((l = d.Value) == null ? void 0 : l.Asks)) throw new Error("卖单读取失败");
      Object.assign(e, ic(d.Value.Asks));
      return;
    }
    const s = t === "mine" ? encodeURIComponent(a) : t === "valhalla" ? "tinygrail" : "blueleaf", o = await Qs(e.characterId, s, i), c = o.Value;
    if (o.State !== 0 || c?.CharacterId !== e.characterId || !vt(c.Amount)) throw new Error("持股读取失败");
    if (t === "mine") {
      if (c.UserId !== r || !vt(c.Total) || c.Total < c.Amount) throw new Error("无法确认我的持股");
      e.held = c.Total, e.available = c.Amount;
    } else e[t] = c.Amount;
  }
  const al = (e) => ke(`temple-ignored:${e}`);
  function il(e) {
    const t = al(e), r = JSON.parse(ki(t, xe(t)) ?? "[]");
    if (!Array.isArray(r) || !r.every((a) => Number.isSafeInteger(a) && a > 0)) throw new Error("忽略名单格式异常");
    return new Set(r);
  }
  function ll(e, t, r) {
    try {
      const a = il(e);
      r ? a.add(t) : a.delete(t), Ii(al(e), JSON.stringify([...a]));
    } catch {
      throw new Error("无法保存忽略名单，请检查浏览器本地存储");
    }
  }
  async function $n(e, t, r, a, i) {
    const l = [], s = e.map((d, h) => {
      const u = l.length;
      return bt.forEach((m, f) => {
        d[m === "mine" ? "held" : m === "asks" ? "shares" : m] === null && l.push(h * bt.length + f);
      }), l.length - u;
    }), o = s.filter(Boolean).length;
    let c = 0;
    return i?.("market", 0, o), Zi(l.length, a, (d) => {
      const h = l[d], u = e[Math.floor(h / bt.length)];
      return nl(u, bt[h % bt.length], t, r, a);
    }, (d) => {
      --s[Math.floor(l[d] / bt.length)] === 0 && i?.("market", ++c, o);
    });
  }
  async function lc(e, t) {
    const { owner: r, userName: a, temples: i } = await Xi(e, (h, u) => t("temples", h, u));
    let l = /* @__PURE__ */ new Set(), s = !1;
    try {
      l = il(r);
    } catch {
      s = !0;
    }
    const o = [], c = [];
    for (const { temple: h } of i.values()) {
      if (!vt(h.Assets) || !vt(h.Sacrifices) || !vt(h.CharacterLevel)) throw new Error("圣殿资产或角色等级异常，请重新查询");
      rl(h.Assets, h.Sacrifices, Mn[2]) && (l.has(h.CharacterId) ? c : o).push({ characterId: h.CharacterId, name: h.CharacterName || h.Name || "#" + h.CharacterId, level: h.CharacterLevel, assets: h.Assets, capacity: h.Sacrifices, held: null, available: null, valhalla: null, gensokyo: null, lowest: null, shares: null, unpriced: 0 });
    }
    const d = await $n(o, r, a, e, t);
    return { owner: r, userName: a, rows: o, ignored: c, ignoreUnavailable: s, partial: Bt(o), limited: d, at: Date.now(), checked: i.size };
  }
  function Bt(e) {
    return e.filter((t) => t.held === null || t.valhalla === null || t.gensokyo === null || t.shares === null).length;
  }
  async function sc(e, t, r) {
    t.throwIfAborted();
    const a = await Sr(t);
    if (a.Id !== e.owner) throw new Error("账号已切换，请重新查询");
    const i = e.rows.map((s) => ({ ...s })), l = await $n(i, a.Id, a.Name, t, r);
    return t.throwIfAborted(), { ...e, userName: a.Name, rows: i, limited: l, partial: Bt(i) };
  }
  function oc(e, t) {
    const r = e.rows.find((i) => i.characterId === t);
    if (!r) return e;
    ll(e.owner, t, !0);
    const a = e.rows.filter((i) => i !== r);
    return { ...e, rows: a, ignored: [r, ...e.ignored], partial: Bt(a) };
  }
  async function cc(e, t, r) {
    const a = e.ignored.find((o) => o.characterId === t);
    if (!a) return e;
    const i = { ...a, held: null, available: null, valhalla: null, gensokyo: null, lowest: null, shares: null, unpriced: 0 }, l = await $n([i], e.owner, e.userName, r);
    if (r.throwIfAborted(), l) throw new Error("小圣杯已限流，请稍后再恢复");
    ll(e.owner, t, !1);
    const s = [...e.rows, i];
    return { ...e, rows: s, ignored: e.ignored.filter((o) => o !== a), partial: Bt(s) };
  }
  async function dc(e, t) {
    const r = e.rows.find((l) => l.characterId === t);
    if (!r) return e;
    const a = { ...r, held: null, available: null };
    try {
      await nl(a, "mine", e.owner, e.userName);
    } catch {
    }
    const i = e.rows.map((l) => l === r ? a : l);
    return { ...e, rows: i, partial: Bt(i) };
  }
  function uc(e, t, r, a) {
    const i = t.trim().toLowerCase();
    return e.filter((l) => l.name.toLowerCase().includes(i) || String(l.characterId).includes(i)).sort((l, s) => {
      const o = l[r], c = s[r];
      if (o === null || c === null) return +(o === null) - +(c === null);
      const d = typeof o == "string" ? o.localeCompare(String(c), "zh-CN") : o - Number(c);
      return (a ? -d : d) || l.characterId - s.characterId;
    });
  }
  function hc({ state: e }) {
    if (!e) return null;
    const t = e.y < 44;
    return n("div", { className: `pointer-events-none absolute z-50 -translate-x-1/2 whitespace-nowrap rounded-md border bg-popover px-2 py-1 text-[11px] leading-snug text-popover-foreground shadow-md ${t ? "" : "-translate-y-full"}`, style: { left: e.x, top: t ? e.y + 14 : e.y - 6 }, children: e.lines.map((r, a) => n("div", { className: a === 0 ? "font-medium" : "text-muted-foreground", children: r }, a)) });
  }
  function mc(e) {
    const [t, r] = k(320);
    return U(() => {
      const a = e.current;
      if (!a) return;
      const i = () => {
        const s = a.clientWidth;
        s > 0 && r(s);
      };
      if (i(), typeof ResizeObserver > "u") return;
      const l = new ResizeObserver(i);
      return l.observe(a), () => l.disconnect();
    }, [e]), t;
  }
  const wt = (e) => Number.isInteger(e) ? e.toLocaleString() : e.toFixed(2);
  function Pn({ slices: e, size: t = 132, thickness: r = 18, centerLabel: a, centerValue: i, formatValue: l, unit: s = "", selectedIndex: o = null, onSelect: c }) {
    const d = e.reduce((y, w) => y + w.value, 0), h = (t - r - 8) / 2, u = 2 * Math.PI * h, [m, f] = k(null), v = m ?? o, g = v === null ? void 0 : e[v], _ = (y) => d ? `${(100 * y / d).toFixed(1)}%` : "0%", p = (y) => c?.(o === y ? null : y);
    let b = 0;
    return n("div", { className: "tg-distribution", onMouseLeave: () => f(null), children: [n("div", { className: "relative", style: { width: t, height: t }, children: [n("svg", { width: t, height: t, className: "-rotate-90", "aria-hidden": "true", children: d > 0 && e.map((y, w) => {
      const N = y.value / d * u, C = e.length > 1 ? Math.min(2.5, N * 0.18) : 0, A = b;
      return b += N, n("circle", { cx: t / 2, cy: t / 2, r: h, fill: "none", stroke: y.color, strokeWidth: v === w ? r + 5 : r, strokeDasharray: `${N - C} ${u - N + C}`, strokeDashoffset: -A, opacity: v === null || v === w ? 1 : 0.35, className: "cursor-pointer transition-all", onMouseEnter: () => f(w), onMouseLeave: () => f(null), onClick: () => p(w) }, y.label);
    }) }), n("div", { className: "tg-ring-caption", children: [n("strong", { children: g ? g.label : i }), n("span", { children: g ? _(g.value) : a })] })] }), n("div", { className: "tg-legend", children: e.map((y, w) => n("button", { type: "button", "aria-pressed": o === w, title: `${y.label} · ${y.value} ${s} · ${_(y.value)}`, onMouseEnter: () => f(w), onMouseLeave: () => f(null), onFocus: () => f(w), onBlur: () => f(null), onClick: () => p(w), children: [n("i", { style: { background: y.color } }), n("span", { children: y.label }), n("strong", { children: l ? l(y.value) : wt(y.value) }), n("span", { children: _(y.value) })] }, y.label)) })] });
  }
  const Ar = (e) => e === 0 ? "ST3" : `Lv.${e}`, sl = 12, Ut = (e) => e === void 0 ? void 0 : Math.min(e, sl), Xe = (e) => e >= sl ? "Lv.12+" : Ar(e);
  function Ln(e) {
    const t = /* @__PURE__ */ new Map();
    for (const r of e) {
      const a = Ut(r?.level);
      a === void 0 || !Number.isInteger(a) || a < 0 || !(r.count > 0) || t.set(a, (t.get(a) ?? 0) + r.count);
    }
    return Array.from(t, ([r, a]) => ({ level: r, count: a })).sort((r, a) => a.level - r.level);
  }
  const Er = (e) => ["#d2d2d2", "#45d216", "#70bbff", "#ffdc51", "#ff9800", "#d965ff", "#ff5555", "#e9ea54", "#4293e4", "#ffb851"][e] ?? (e >= 10 ? "#ffc107" : "#d2d2d2");
  function Mr({ level: e }) {
    return e === void 0 ? n("small", { className: "tg-level tg-level-unknown", title: "尚未读取等级", children: "—" }) : n("small", { className: "tg-level", style: { backgroundColor: Er(e) }, children: Ar(e) });
  }
  const zn = (e) => {
    if (!Number.isFinite(e) || e <= 0) return 1;
    const t = 10 ** Math.floor(Math.log10(e)), r = e / t;
    return (r <= 1 ? 1 : r <= 2 ? 2 : r <= 2.5 ? 2.5 : r <= 5 ? 5 : 10) * t;
  }, fc = (e, t, r = 5) => {
    let a = e, i = t;
    (!Number.isFinite(a) || !Number.isFinite(i)) && (a = 0, i = 1), i <= a && (i = a + 1);
    const l = zn((i - a) / Math.max(1, r - 1)), s = Math.floor(a / l) * l, o = Math.ceil(i / l) * l, c = [];
    for (let d = 0; s + l * d <= o + l * 1e-6; d++) {
      const h = s + l * d;
      c.push(Math.round(h * 1e6) / 1e6);
    }
    return { lower: s, upper: o, step: l, ticks: c };
  };
  function pc(e) {
    const t = e.length ? Math.min(...e) : 0, r = e.length ? Math.max(...e) : 0, a = Math.max(r - t, r * 2e-3, 1), i = Math.max(1, Math.ceil(zn(a / 2))), l = t > 1 ? Math.max(1, Math.floor(zn(t / 4))) : 0, s = Math.max(l, (Math.floor(t / i) - 1) * i), o = (Math.ceil(r / i) + 2) * i, c = [s];
    for (let d = Math.ceil((s + i / 2) / i) * i; d <= o; d += i) c.push(d);
    return { lower: s, upper: o, ticks: c };
  }
  function On({ values: e, barValues: t, comparison: r, labels: a, height: i = 190, lineColor: l = "#f59e0b", barColor: s = "#3b82f6", lineLabel: o = "折线", barLabel: c = "柱状", formatValue: d, barFormatValue: h, formatTick: u, barFormatTick: m, emptyText: f = "暂无走势数据" }) {
    const v = be(null), g = mc(v), [_, p] = k(null), b = { left: 62, right: 58, top: 12, bottom: 18 }, y = Math.max(10, g - b.left - b.right), w = Math.max(10, i - b.top - b.bottom), N = b.top + w;
    if (e.length === 0) return n("div", { ref: v, className: "flex items-center justify-center text-xs text-muted-foreground", style: { height: i }, children: f });
    const C = r?.values.filter((M) => M !== void 0 && Number.isFinite(M)) ?? [], A = Math.min(...e, ...C), E = Math.max(...e, ...C), O = Math.max((E - A) * 0.3, Math.abs(E) * 0.01, 1), L = fc(Math.max(0, A - O), E + O, 5), V = pc(t), H = V.upper - V.lower, R = e.length, z = y / Math.max(1, R), B = Math.max(1.5, Math.min(20, z * 0.5)), ne = (M) => b.left + (R === 1 ? y / 2 : M / (R - 1) * y), $ = (M) => b.top + w - (M - L.lower) / (L.upper - L.lower) * w, S = (M) => N - (M - V.lower) / H * w, F = e.map((M, re) => ({ x: ne(re), y: $(M), value: M })), q = r?.values.map((M, re) => M === void 0 ? null : { x: ne(re), y: $(M) }) ?? [], G = q.map((M, re) => M ? `${q[re - 1] ? "L" : "M"} ${M.x} ${M.y}` : "").join(" "), se = F.map((M, re) => `${re === 0 ? "M" : "L"} ${M.x} ${M.y}`).join(" "), _e = F.length > 1 ? `${se} L ${F[F.length - 1].x} ${N} L ${F[0].x} ${N} Z` : "", ge = { fontSize: 9 }, Me = u ?? d ?? ((M) => wt(M)), K = m ?? h ?? ((M) => wt(M)), ve = t.slice(0, R).map((M, re) => {
      const ie = ne(re), Ge = Math.max(M > 0 ? 1.5 : 0, N - S(M));
      return { key: re, x: ie - B / 2, y: N - Ge, width: B, height: Ge, centerX: ie, value: M };
    }), $e = (M) => {
      const re = M.currentTarget.getBoundingClientRect(), ie = M.clientX - re.left;
      let Ge = 0, Jt = Number.POSITIVE_INFINITY;
      F.forEach((Pe, Le) => {
        const Ke = Math.abs(Pe.x - ie);
        Ke < Jt && (Jt = Ke, Ge = Le);
      }), p((Pe) => Pe === Ge ? Pe : Ge);
    }, Ie = _ !== null ? F[_] : void 0, I = _ ?? -1, D = t[I] ?? 0, Y = r?.values[I];
    return n("div", { ref: v, className: "relative w-full", children: [n("svg", { width: g, height: i, style: { display: "block" }, onMouseMove: $e, onMouseLeave: () => p(null), children: [L.ticks.map((M, re) => {
      const ie = $(M);
      return n("g", { children: [n("line", { x1: b.left, y1: ie, x2: g - b.right, y2: ie, stroke: "currentColor", className: "text-border", strokeWidth: 1, strokeDasharray: re === 0 ? void 0 : "3 3", opacity: 0.6 }), n("text", { x: b.left - 6, y: ie + 3, textAnchor: "end", fill: "currentColor", className: "text-muted-foreground", style: ge, children: Me(M) })] }, `line-tick-${re}`);
    }), V.ticks.map((M, re) => {
      const ie = S(M);
      return n("text", { x: g - b.right + 6, y: ie + 3, textAnchor: "start", fill: s, opacity: 0.85, style: ge, children: K(M) }, `bar-tick-${re}`);
    }), ve.map((M) => n("rect", { x: M.x, y: M.y, width: M.width, height: M.height, rx: Math.min(2, M.width / 2), fill: s, opacity: _ === null || _ === M.key ? 0.62 : 0.2, className: "transition-opacity" }, `bar-${M.key}`)), _e && n("path", { d: _e, fill: l, opacity: 0.1 }), F.length > 1 && n("path", { d: se, fill: "none", stroke: l, strokeWidth: 2, strokeLinejoin: "round", strokeLinecap: "round" }), r && n("g", { fill: r.color, children: [n("path", { d: G, fill: "none", stroke: r.color, strokeWidth: 2, strokeDasharray: "5 3" }), q.map((M, re) => M && n("circle", { cx: M.x, cy: M.y, r: _ === re ? 4 : R > 20 ? 1.6 : 2.8 }, re))] }), Ie && n("line", { x1: Ie.x, y1: b.top, x2: Ie.x, y2: N, stroke: "currentColor", className: "text-muted-foreground", strokeWidth: 1, strokeDasharray: "3 3", opacity: 0.7 }), F.map((M, re) => n("circle", { cx: M.x, cy: M.y, r: _ === re ? 4 : F.length > 20 ? 1.6 : 2.6, fill: l, stroke: _ === re ? "currentColor" : "none", className: _ === re ? "text-foreground" : void 0, strokeWidth: _ === re ? 1.5 : 0 }, `point-${re}`)), a && a.length > 0 && n(Q, { children: [n("text", { x: R === 1 ? ne(0) : b.left, textAnchor: R === 1 ? "middle" : "start", y: i - 4, fill: "currentColor", className: "text-muted-foreground", style: ge, children: a[0] }), R > 1 && n("text", { x: g - b.right, y: i - 4, textAnchor: "end", fill: "currentColor", className: "text-muted-foreground", style: ge, children: a[a.length - 1] })] })] }), n("div", { className: "mt-1 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[10px] text-muted-foreground", children: [n("span", { className: "flex items-center gap-1", children: [n("span", { className: "inline-block h-0.5 w-3 rounded-full", style: { background: l } }), o] }), r && n("span", { className: "flex items-center gap-1", children: [n("span", { style: { width: 13, borderTop: `2px dashed ${r.color}` } }), r.label] }), n("span", { className: "flex items-center gap-1", children: [n("span", { className: "inline-block size-2 rounded-sm", style: { background: s } }), c] })] }), n(hc, { state: Ie ? { x: Ie.x, y: Ie.y, lines: [a?.[_] ?? `#${_ + 1}`, `${o}：${d ? d(Ie.value) : wt(Ie.value)}`, ...r ? [`${r.label}：${Y === void 0 ? "—" : (d ?? wt)(Y)}`] : [], `${c}：${h ? h(D) : wt(D)}`] } : null })] });
  }
  function Tn({ characterId: e, name: t, level: r, expanded: a, onToggle: i, detail: l = "买卖单" }) {
    const s = `在新标签页打开 ${t} 的 Bangumi 角色页`;
    return n("div", { className: "flex min-w-0 items-center gap-1", children: [n("button", { type: "button", className: "tg-book-toggle", "aria-expanded": a, title: `${Ar(r)} · 单击展开或收起${l}`, onClick: i, children: [a ? n(je, { className: "size-3" }) : n(De, { className: "size-3" }), n("span", { className: "truncate", children: t }), n(Mr, { level: r })] }), Number.isSafeInteger(e) && e > 0 && n("a", { className: "tg-character-link", href: `https://bangumi.tv/character/${e}`, target: "_blank", rel: "noopener noreferrer", title: s, "aria-label": s, children: n(Ao, { className: "size-3.5", "aria-hidden": "true" }) })] });
  }
  function ol({ title: e, rows: t }) {
    const r = t.reduce((a, i) => Math.max(a, i.Amount), 1);
    return n("div", { className: "tg-side", children: [n("div", { className: "tg-side-head", children: [n("strong", { children: [e, " · ", t.length] }), n("span", { children: "股数" })] }), !t.length && n("p", { className: "p-3 text-center text-muted-foreground", children: ["暂无", e] }), t.map((a, i) => n("div", { className: "tg-quote", "data-mine": a.mine > 0, children: [n("i", { style: { width: `${a.Amount / r * 100}%` } }), n("span", { children: ["₵", ee(a.Price), a.Type === 1 ? " · 冰山" : ""] }), n("span", { className: "text-right", children: [a.mine > 0 && n("b", { className: "tg-mine", title: "我的委托股数", children: ["我 ", P(a.mine)] }), P(a.Amount)] })] }, i))] });
  }
  function cl({ characterId: e }) {
    const [t, r] = k(0), [a, i] = k(null), [l, s] = k("");
    return U(() => {
      let o = !0;
      return i(null), s(""), tl(e).then((c) => {
        o && i(c);
      }).catch((c) => {
        o && s(c instanceof Error ? c.message : "读取失败");
      }), () => {
        o = !1;
      };
    }, [e, t]), n("div", { className: "tg-book", children: [n("div", { className: "tg-book-tabs", children: [n("strong", { children: "市场盘口" }), a && n("span", { className: "tg-mine", children: a.personalLoaded ? "◆ 我的委托" : "个人委托读取失败，请刷新" }), n("button", { type: "button", className: "ml-auto flex items-center gap-1", disabled: !a && !l, onClick: () => r((o) => o + 1), children: [n(ut, { className: "size-3" }), "刷新"] })] }), a ? n("div", { className: "grid grid-cols-2 gap-2", children: [n(ol, { title: "买单", rows: a.bids }), n(ol, { title: "卖单", rows: a.asks })] }) : n("div", { role: "status", className: "py-3 text-center", children: l || "正在读取买卖单…" })] });
  }
  function he(e) {
    const t = new Date(Date.parse(e) + 288e5);
    return t.setUTCDate(t.getUTCDate() - t.getUTCDay()), t.toISOString().slice(0, 10);
  }
  function dl(e) {
    const t = /* @__PURE__ */ new Map();
    for (const r of e) {
      if (!r || typeof r.time != "string" || !Number.isFinite(Date.parse(r.time))) continue;
      const a = he(r.time), i = t.get(a);
      (!i || Date.parse(r.time) > Date.parse(i.time)) && t.set(a, r);
    }
    return [...t.values()].sort((r, a) => Date.parse(a.time) - Date.parse(r.time));
  }
  async function gc(e) {
    const t = [];
    let r = 1, a = 1, i = 0;
    do {
      const c = await ao(r, 50, e);
      if (e != null && e.aborted) return null;
      if (c.State !== 0) throw new Error(c.Message ?? "获取拍卖记录失败");
      const { TotalPages: d, Items: h, TotalItems: u } = c.Value;
      if (r === 1 && (i = u), !Number.isInteger(d) || d < 0 || !Number.isSafeInteger(i) || d > i + 1 || u !== i || r > 1 && (d !== a || !h.length)) throw new Error("竞拍分页数据不完整，请重新测算");
      if (t.push(...h), t.length > i) throw new Error("竞拍记录数量异常，请重新测算");
      a = Math.max(1, c.Value.TotalPages), r++;
    } while (r <= a);
    if (e != null && e.aborted) return null;
    if (t.length !== i) throw new Error("竞拍记录不完整，已保留上次结果");
    const l = /* @__PURE__ */ new Map();
    t.forEach((c) => {
      if (c.State !== 0 || c.Type <= 0) return;
      if (!Number.isSafeInteger(c.CharacterId) || c.CharacterId <= 0 || !Number.isSafeInteger(c.Type) || !Number.isFinite(c.Price) || c.Price <= 0) throw new Error("竞拍价格或数量异常，已保留上次结果");
      const d = l.get(c.CharacterId);
      (!d || c.Id > d.Id) && l.set(c.CharacterId, c);
    });
    const s = Array.from(l.values()).map((c) => ({ key: `${c.CharacterId}-${c.Id}`, characterId: c.CharacterId, auctionId: c.Id, quantity: Number.isSafeInteger(c.Amount) && c.Amount > 0 ? c.Amount : void 0, level: lt(c.Level) ? c.Level : void 0, characterName: c.Name || `#${c.CharacterId}`, price: c.Price, valhalla: c.Type, cost: c.Price * c.Type })), o = await bc(s, e);
    return e != null && e.aborted ? null : { rows: o, summary: Vn(o) };
  }
  function $r(e) {
    return e.quantity === void 0 ? void 0 : Math.round(e.price * 100) * e.quantity / 100;
  }
  function Vn(e) {
    let t = 0;
    for (const r of e) {
      const a = $r(r);
      if (a === void 0) {
        t = NaN;
        break;
      }
      t += Math.round(a * 100);
    }
    return { spend: Number.isFinite(t) ? t / 100 : void 0, cost: e.reduce((r, a) => r + a.cost, 0), characters: e.length, shares: e.reduce((r, a) => r + a.valhalla, 0) };
  }
  const lt = (e) => e !== void 0 && Number.isSafeInteger(e) && e >= 0;
  function vc(e) {
    const t = e.filter((r) => r && [r.cost, r.shares, r.characters].every(Number.isFinite));
    return dl(t).map(({ levels: r, ...a }) => {
      const i = Array.isArray(r) ? r.filter((l) => l && lt(l.level) && Number.isSafeInteger(l.count) && l.count > 0) : [];
      return Number.isFinite(a.spend) || delete a.spend, i.length ? { ...a, levels: i } : a;
    });
  }
  function Dn(e) {
    const t = /* @__PURE__ */ new Map();
    for (const r of e) lt(r.level) && t.set(r.level, (t.get(r.level) ?? 0) + 1);
    return Array.from(t, ([r, a]) => ({ level: r, count: a })).sort((r, a) => a.level - r.level);
  }
  async function bc(e, t) {
    const r = e.filter((l) => !lt(l.level)).map((l) => l.characterId), a = /* @__PURE__ */ new Map(), i = Wt(4);
    for (let l = 0; l < r.length && !(t != null && t.aborted) && (await i(), !(t != null && t.aborted)); l += 50) {
      const s = r.slice(l, l + 50);
      try {
        const o = await Zs(s, t);
        if (o.State !== 0 || !Array.isArray(o.Value)) break;
        for (const c of o.Value) {
          const d = c.CharacterId || c.Id;
          s.includes(d) && lt(c.Level) && a.set(d, c.Level);
        }
      } catch {
        break;
      }
    }
    return e.map((l) => a.has(l.characterId) ? { ...l, level: a.get(l.characterId) } : l);
  }
  async function wc(e, t) {
    const r = e.slice(), a = Wt(8);
    let i = 0;
    return await Promise.all(Array.from({ length: 4 }, async () => {
      for (; i < e.length && !(t != null && t.aborted); ) {
        const l = i++, s = e[l];
        if (!lt(s.level)) {
          if (await a(), t != null && t.aborted) return;
          try {
            const o = await ri(s.characterId, t);
            o.State === 0 && o.Value && "Level" in o.Value && lt(o.Value.Level) && (r[l] = { ...s, level: o.Value.Level });
          } catch {
          }
        }
      }
    })), r;
  }
  async function ul(e) {
    if (!Number.isSafeInteger(e.auctionId) || e.auctionId <= 0 || !Number.isSafeInteger(e.characterId) || e.characterId <= 0) throw new Error("缺少有效的竞拍编号，请重新测算");
    const t = await jn(e.characterId);
    if (t.auctionId !== e.auctionId) throw new Error("未找到对应的进行中竞拍，请重新测算");
    return t;
  }
  async function jn(e) {
    if (!Number.isSafeInteger(e) || e <= 0) throw new Error("无效角色编号");
    const t = he((/* @__PURE__ */ new Date()).toISOString()), [r, a] = await Promise.all([ro([e]), Ys(e)]);
    if (r.State !== 0 || !Array.isArray(r.Value)) throw new Error(r.Message || "无法读取现有竞拍");
    const i = r.Value[0];
    if (r.Value.length > 1 || r.Value.length && i?.CharacterId !== e) throw new Error("竞拍角色不匹配，请刷新");
    const l = i && !(i.Amount === 0 && i.Price === 0) ? i : null;
    if (l && (!Number.isSafeInteger(l.Id) || l.Id <= 0 || !Number.isSafeInteger(l.Amount) || l.Amount <= 0 || !Number.isFinite(l.Price) || l.Price <= 0)) throw new Error("无法确认原竞拍，请刷新");
    if (a.State !== 0 || !a.Value || a.Value.CharacterId != null && a.Value.CharacterId !== e) throw new Error(a.Message || "无法确认英灵殿余量，请重新测算");
    const s = a.Value;
    if (s.Total === 0) throw new Error("英灵殿暂无可拍股数");
    const o = s.AuctionUsers ?? i?.State, c = s.AuctionTotal ?? i?.Type;
    if (![o, c, s.Total].every((d) => Number.isSafeInteger(d) && d >= 0)) throw new Error("竞拍信息不完整");
    if (t !== he((/* @__PURE__ */ new Date()).toISOString())) throw new Error("拍卖已跨期，请重新测算");
    return { auctionId: l?.Id ?? null, characterId: e, price: l?.Price ?? 0, quantity: l?.Amount ?? 0, users: o, demand: c, valhalla: s.Total, floor: Number.isFinite(s.Price) ? Math.ceil(s.Price * 100 - 1e-8) / 100 : 0, period: t };
  }
  function Ht(e, t, r) {
    return !Number.isFinite(t) || t <= 0 || Number(t.toFixed(2)) !== t ? "请输入大于零且最多两位小数的价格" : !Number.isSafeInteger(r) || r <= 0 || !Number.isFinite(t * r) ? "请输入有效的正整数股数" : t < e.floor ? `出价不能低于底价 ₵${e.floor}` : t === e.price && r === e.quantity ? "请修改价格或数量" : "";
  }
  async function yc(e, t, r, a) {
    const i = Ht(t, r, a);
    if (i) throw new Error(i);
    const l = await ul(e);
    if (l.period !== t.period || l.price !== t.price || l.quantity !== t.quantity || l.valhalla !== t.valhalla || Ht(l, r, a)) throw new Error("竞拍数据已变化，请重新测算后再修改");
    const s = await li(e.characterId, a, r);
    if (s.State !== 0) throw new Error(s.Message || "修改竞拍失败");
    return { ...e, price: r, quantity: a, valhalla: l.valhalla, cost: r * l.valhalla };
  }
  async function hl(e) {
    const t = await tl(e);
    if (!t.personalLoaded) throw new Error("无法核对我的卖单，请刷新");
    let r = 0;
    const a = /* @__PURE__ */ new Map();
    for (const i of t.asks) {
      const l = Math.max(0, i.Amount - i.mine);
      l && a.set(i.Price, (a.get(i.Price) ?? 0) + l);
    }
    return Array.from(a, ([i, l]) => (r += l, { price: i, shares: l, cumulative: r }));
  }
  function Pr(e, t, r) {
    if (!Number.isSafeInteger(r) || r < 1 || !Number.isFinite(t) || t <= 0) return null;
    let a = r, i = 0;
    for (const l of e) {
      if (l.price > t) break;
      const s = Math.min(a, l.shares);
      if (i += Math.round(l.price * 100) * s, a -= s, !a) return i / 100;
    }
    return null;
  }
  function ml(e, t, r) {
    return !Number.isSafeInteger(r) || r < 1 ? "请输入正整数股数" : !Number.isFinite(t) || t <= 0 || Number(t.toFixed(2)) !== t || !Number.isSafeInteger(Math.round(t * 100) * r) ? "请核对单价和金额" : e.kind === "buy" ? !e.levels.some((a) => a.price === t) || Pr(e.levels, t, r) === null ? "超过所选卖价的累计在售股数" : "" : r > e.info.valhalla ? "超过英灵殿可拍股数" : Ht(e.info, t, r);
  }
  let Fn = !1;
  async function xc(e, t, r, a) {
    const i = ml(t, r, a);
    if (i) throw new Error(i);
    if (Fn) throw new Error("正在提交，请勿重复操作");
    Fn = !0;
    try {
      if ((await Sr()).Id !== e) throw new Error("账号已切换，请重新查询");
      if (t.kind === "buy") {
        const s = await hl(t.characterId), o = Pr(t.levels, r, a), c = Pr(s, r, a);
        if (o === null || c === null || c > o) throw new Error("卖单已变化，股数不足或预计金额增加，请刷新后重新选择");
      } else {
        const s = t.info, o = await jn(s.characterId);
        if (s.period !== o.period || s.auctionId !== o.auctionId || s.price !== o.price || s.quantity !== o.quantity || s.floor !== o.floor || s.valhalla !== o.valhalla || Ht(o, r, a)) throw new Error("竞拍数据已变化，请刷新后重新核对");
      }
      const l = await (t.kind === "buy" ? nn(t.characterId, r, a) : li(t.info.characterId, a, r)).catch(() => null);
      if (!l || !Number.isInteger(l.State)) throw new Error("提交结果未知，请核对委托，勿重复提交");
      if (l.State !== 0) throw new Error(l.Message || "提交失败，请检查账户");
      return t.kind === "buy" ? "限价买单已提交，请核对成交及剩余挂单。" : "竞拍已提交，请核对本期出价。";
    } finally {
      Fn = !1;
    }
  }
  const Qe = (e) => "₵" + ee(e);
  function fl(e, t, r) {
    if (e.kind === "auction") return "合计 " + Qe(t * r);
    const a = Pr(e.levels, t, r);
    if (a === null) return "可买股数不足";
    const i = Math.round(t * 100) * r / 100;
    return "预计 " + Qe(a) + (a < i ? " · 限价上限 " + Qe(i) : "");
  }
  function Nc(e) {
    const { row: t, busy: r } = e, [a, i] = k(0);
    return n("div", { className: "tg-book", children: [n("div", { className: "tg-book-tabs flex-wrap", children: [n("strong", { children: ["目标 ", P(t.goal), " 点"] }), n("span", { children: ["补至上限 ", P(t.restore), " 股 ＋ 提升上限 ", P(t.upgrade), " 股"] }), n("button", { type: "button", disabled: r, className: "ml-auto flex items-center gap-1", onClick: async () => {
      e.lock(!0);
      try {
        await e.refreshHolding(), i((l) => l + 1);
      } finally {
        e.lock(!1);
      }
    }, children: [n(ut, { className: "size-3" }), "刷新"] })] }), n("p", { className: "mb-2 text-muted-foreground", children: [t.missing === null || t.available === null ? "持股未读取，请核对后手动填写股数。" : "扣除可用活股 " + P(t.available) + " 股后，还需 " + P(t.missing) + " 股。", "买入和竞拍只提交委托，不会自动献祭。"] }), n(_c, { ...e }, a)] });
  }
  function _c({ row: e, owner: t, busy: r, lock: a, refreshHolding: i }) {
    const [l, s] = k(), [o, c] = k(), [d, h] = k("正在读取卖单…"), [u, m] = k("正在读取本期竞拍…"), [f, v] = k(), [g, _] = k(""), [p, b] = k(""), [y, w] = k(""), [N, C] = k(), [A, E] = k(""), O = be(!1), L = e.characterId, V = e.missing ?? 0;
    U(() => {
      let z = !0;
      return hl(L).then((B) => {
        z && (s(B), B.length ? (v(B[0]), _(V ? String(Math.min(V, B[0].cumulative)) : "")) : h("暂无可直接买入的卖单"));
      }).catch((B) => {
        z && h(B.message);
      }), jn(L).then((B) => {
        z && (c(B), w(String(B.price || B.floor || "")), b(String(B.quantity || Math.min(V, B.valhalla) || "")));
      }).catch((B) => {
        z && m(B.message);
      }), () => {
        z = !1;
      };
    }, [L, V]);
    async function H() {
      if (!(!N || r || O.current)) {
        O.current = !0, a(!0);
        try {
          E(await xc(t, N.order, N.price, N.amount)), N.order.kind === "buy" && await i();
        } catch (z) {
          E(z instanceof Error ? z.message : "请核对提交结果");
        } finally {
          C(void 0), a(!1), O.current = !1;
        }
      }
    }
    function R(z, B, ne) {
      const $ = ml(z, B, ne);
      return n("div", { className: "flex flex-wrap items-center justify-between gap-1", children: [n("span", { children: $ || fl(z, B, ne) }), n(j, { type: "button", size: "sm", disabled: !!$, onClick: () => C({ order: z, price: B, amount: ne }), children: z.kind === "buy" ? "核对买入" : z.info.auctionId ? "核对改拍" : "核对竞拍" })] });
    }
    return n(Q, { children: [n("fieldset", { className: "grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2", disabled: r || !!A || !!N, children: [n("section", { className: "tg-trade-side", children: [n("strong", { children: "卖单买入" }), f && l ? n(Q, { children: [n("div", { className: "grid grid-cols-3", children: [n("span", { children: "限价" }), n("span", { children: "本档" }), n("span", { children: "累计可买" })] }), n("div", { className: "max-h-28 overflow-y-auto", children: l.map((z) => n("button", { type: "button", "aria-pressed": f.price === z.price, className: "tg-ask-tier", onClick: () => {
      v(z), _(V ? String(Math.min(V, z.cumulative)) : "");
    }, children: [n("span", { children: Qe(z.price) }), n("span", { children: P(z.shares) }), n("span", { children: P(z.cumulative) })] }, z.price)) }), n("label", { children: ["按 ≤ ", Qe(f.price), " 买入（股）", n(fe, { type: "number", min: "1", step: "1", max: f.cumulative, value: g, onChange: (z) => _(z.currentTarget.value) })] }), R({ kind: "buy", characterId: L, levels: l }, f.price, Number(g))] }) : n("span", { children: d })] }), n("section", { className: "tg-trade-side", children: [n("strong", { children: "英灵殿拍卖" }), o ? n(Q, { children: [n("div", { children: ["底价 ", Qe(o.floor), " · 可拍 ", P(o.valhalla), " 股"] }), n("div", { children: ["本期 ", o.users, " 人竞拍 · 共 ", P(o.demand), " 股"] }), n("div", { children: o.auctionId ? "我的出价 " + Qe(o.price) + " × " + P(o.quantity) + " 股" : "本期尚未出价" }), n("div", { className: "grid grid-cols-2 gap-2", children: [n("label", { children: ["出价（CC）", n(fe, { type: "number", step: "0.01", min: o.floor || 0.01, value: y, onChange: (z) => w(z.currentTarget.value) })] }), n("label", { children: ["数量（股）", n(fe, { type: "number", step: "1", min: "1", max: o.valhalla, value: p, onChange: (z) => b(z.currentTarget.value) })] })] }), R({ kind: "auction", info: o }, Number(y), Number(p))] }) : n("span", { children: u })] })] }), N && n("div", { className: "mt-3 flex flex-wrap items-center gap-2 text-amber-300", children: [n("span", { children: [e.name, " · ", N.order.kind === "buy" ? "限价买入" : N.order.info.auctionId ? "修改竞拍" : "首次竞拍", " ", Qe(N.price), " × ", P(N.amount), " 股，", fl(N.order, N.price, N.amount), "。", N.order.kind === "buy" ? "未成交部分可能转为挂单。" : N.order.info.auctionId ? "将覆盖原出价，周六降低总额可能产生手续费。" : "以拍卖结算结果为准。"] }), n(j, { size: "sm", variant: "ghost", disabled: r, onClick: () => C(void 0), children: "取消" }), n(j, { size: "sm", disabled: r, onClick: H, children: r ? "提交中…" : N.order.kind === "buy" ? "确认买入" : "确认竞拍" })] }), A && n("div", { role: "status", className: "mt-2 text-amber-300", children: [A, " 再次操作前请刷新。"] })] });
  }
  const Rt = 50;
  function st({ data: e, height: t, renderItem: r, resetKey: a, className: i, locked: l = !1 }) {
    const [s, o] = k(0), c = be(null), d = Math.max(1, Math.ceil(e.length / Rt));
    U(() => {
      o(0), c.current && (c.current.scrollTop = 0);
    }, [a]), U(() => {
      o((f) => Math.min(f, d - 1));
    }, [d]);
    const h = (f) => {
      const v = Math.max(0, Math.min(f, d - 1));
      o(v), c.current && (c.current.scrollTop = 0);
    }, u = s * Rt, m = e.slice(u, u + Rt);
    return n("div", { className: "flex flex-col", children: [n("div", { ref: c, style: { maxHeight: t }, className: i ?? "overflow-y-auto", children: m.map((f, v) => r(f, u + v)) }), e.length > Rt && n("div", { className: "flex flex-wrap items-center justify-between gap-2 border-t border-border/50 px-2 py-1.5 text-[11px] text-muted-foreground", children: [n("span", { children: ["第 ", u + 1, "–", Math.min(u + Rt, e.length), " 条 / 共", " ", e.length, " 条"] }), n("div", { className: "flex items-center gap-1", children: [n("button", { type: "button", disabled: l || s === 0, onClick: () => h(s - 1), className: "rounded px-2 py-0.5 transition-colors hover:bg-muted disabled:pointer-events-none disabled:opacity-40", children: "上一页" }), n("span", { className: "tabular-nums", children: [s + 1, " / ", d] }), n("button", { type: "button", disabled: l || s >= d - 1, onClick: () => h(s + 1), className: "rounded px-2 py-0.5 transition-colors hover:bg-muted disabled:pointer-events-none disabled:opacity-40", children: "下一页" })] })] })] });
  }
  const pl = ["升至一级", "升至二级", "升至三级"], kc = [["name", "角色"], ["capacity", "固定资产 / 上限"], ["held", "我的持股"], ["missing", "还需股数"], ["valhalla", "英灵殿"], ["lowest", "最低卖价"], ["shares", "在售股数"], ["gensokyo", "幻想乡"]], Ee = (e) => e === null ? "未读取" : P(e);
  function gl(e) {
    const t = e.filter((a) => a.missing === null).length;
    if (t === e.length && t) return "还需 — 股 · " + t + " 座待核对";
    const r = e.reduce((a, i) => a + (i.missing ?? 0), 0);
    return "还需 " + P(r) + " 股" + (t ? " · 另有 " + t + " 座待核对" : "");
  }
  function Ic({ scan: e, busy: t, lock: r, update: a, restore: i }) {
    const l = ce(() => Mn.map((w) => ac(e.rows, w)), [e]), [s, o] = k(() => Math.max(0, l.findIndex((w) => w.length > 0))), [c, d] = k(""), [h, u] = k("missing"), [m, f] = k(!0), [v, g] = k(), [_, p] = k(!1);
    function b(w) {
      if (!t) try {
        a(oc(e, w)), v === w && g(void 0);
      } catch (N) {
        ae.error(N instanceof Error ? N.message : "忽略失败");
      }
    }
    const y = ce(() => uc(l[s], c, h, m), [l, s, c, h, m]);
    return n(Q, { children: [n("div", { className: "flex flex-wrap items-center justify-between gap-1 text-xs text-muted-foreground", children: [n("span", { children: ["已检查 ", P(e.checked), " 座圣殿 · 仅列出上限低于目标的角色"] }), e.ignored.length > 0 && n(j, { type: "button", variant: "secondary", size: "sm", className: "h-7 text-xs", disabled: t, "aria-expanded": _, onClick: () => p(!_), children: ["已忽略 ", e.ignored.length, " ", _ ? n(je, {}) : n(De, {})] }), n("span", { children: ["账号 #", e.owner, " · ", new Date(e.at).toLocaleString("zh-CN", { hour12: !1 })] })] }), _ && e.ignored.length > 0 && n(pe, { icon: Ae, title: "已忽略的角色", hint: "所有等级共用，恢复时只查询该角色", children: n(st, { data: e.ignored, height: 180, locked: t, renderItem: (w) => n("div", { className: "flex items-center gap-2 border-t border-border/40 py-1 text-xs", children: [n("span", { className: "truncate font-medium", children: w.name }), n("span", { className: "text-muted-foreground", children: ["#", w.characterId] }), n(j, { type: "button", size: "sm", variant: "secondary", className: "ml-auto h-7 text-xs", disabled: t, "aria-label": `恢复 ${w.name}`, onClick: () => i(w.characterId), children: "恢复" })] }, w.characterId) }) }), n("div", { className: "grid grid-cols-3 gap-2", role: "group", "aria-label": "选择目标等级", children: pl.map((w, N) => n("button", { type: "button", className: "tg-temple-tier", "aria-pressed": N === s, disabled: t, onClick: () => {
      o(N), g(void 0);
    }, children: [n("span", { children: [w, n("strong", { children: [Ee(Mn[N]), " 点"] })] }), n("small", { children: [P(l[N].length), " 座 · ", gl(l[N])] })] }, w)) }), e.ignoreUnavailable && n(Ft, { message: "无法读取忽略名单，本次显示全部符合条件的角色。请检查浏览器本地存储。" }), e.partial > 0 && n("p", { role: "status", className: "text-xs text-amber-300", children: [e.limited && "小圣杯已限流，已停止后续请求。", e.partial, " 个角色的数据未读全，可点「补查缺项」仅查询缺失数据。"] }), n(pe, { icon: Ae, title: pl[s] + "明细", hint: y.length + " 座 · " + gl(y), action: n(fe, { disabled: t, type: "search", className: "h-8 w-40 text-xs", placeholder: "角色名或编号", "aria-label": "搜索建塔角色", value: c, onChange: (w) => {
      d(w.currentTarget.value), g(void 0);
    } }), children: y.length ? n(Q, { children: [n("p", { className: "mb-2 text-xs text-muted-foreground", children: "还需股数只扣除可用活股。补至上限每股恢复 2 点，提升上限每股 1 点。点击角色名可买入或竞拍。" }), n("div", { className: "rounded-lg border border-border/50", children: [n("div", { className: "tg-temple-grid tg-temple-head rounded-t-lg bg-muted/50", children: kc.map(([w, N]) => n("button", { type: "button", disabled: t, className: w === h ? "text-primary" : "hover:text-foreground", onClick: () => {
      f(w === h ? !m : w !== "name" && w !== "lowest"), u(w), g(void 0);
    }, children: [N, w === h && (m ? n(De, { className: "size-3" }) : n(je, { className: "size-3" }))] }, w)) }), n(st, { data: y, height: 455, locked: t, resetKey: [s, c, h, m].join(":"), renderItem: (w) => n("div", { className: "border-t border-border/40 hover:bg-muted/30", children: [n("div", { className: "tg-temple-grid tg-temple-row", children: [n("div", { className: "min-w-0 text-left", children: [n(Tn, { characterId: w.characterId, name: w.name, level: w.level, detail: "卖单买入和英灵殿拍卖", expanded: v === w.characterId, onToggle: () => {
      t || g(v === w.characterId ? void 0 : w.characterId);
    } }), n("div", { className: "ml-4 flex items-center gap-2 text-[11px] text-muted-foreground", children: [n("span", { children: ["#", w.characterId] }), n("button", { type: "button", className: "hover:text-primary hover:underline", disabled: t || e.ignoreUnavailable, title: "所有等级均忽略，后续查询跳过该角色", "aria-label": `忽略 ${w.name}`, onClick: () => b(w.characterId), children: "忽略" })] })] }), n("div", { "data-label": "固定资产 / 上限", children: [Ee(w.assets), " ", n("span", { className: "text-muted-foreground", children: ["/ ", Ee(w.capacity)] }), n(Cr, { className: "mt-1 h-1", value: w.capacity, max: w.goal, "aria-label": "上限达到目标的进度" })] }), n("span", { "data-label": "我的持股", children: [Ee(w.held), w.available !== null && n("small", { className: "block text-muted-foreground", children: ["可用 ", Ee(w.available)] })] }), n("strong", { "data-label": "还需股数", className: "text-primary", children: [w.missing === null ? "待核对" : Ee(w.missing), n("small", { className: "block font-normal text-muted-foreground", children: ["补 ", Ee(w.restore), " ＋ 升 ", Ee(w.upgrade)] })] }), n("span", { "data-label": "英灵殿", children: Ee(w.valhalla) }), n("span", { "data-label": "最低卖价", className: "tg-current", children: w.shares === null ? "未读取" : w.lowest === null ? "无报价" : "₵" + ee(w.lowest) }), n("span", { "data-label": "在售股数", children: [Ee(w.shares), w.unpriced > 0 && n("small", { className: "block text-muted-foreground", children: ["冰山 ", Ee(w.unpriced)] })] }), n("span", { "data-label": "幻想乡", children: Ee(w.gensokyo) })] }), v === w.characterId && n(Nc, { row: w, owner: e.owner, busy: t, lock: r, refreshHolding: async () => a(await dc(e, w.characterId)) })] }, w.characterId) })] })] }) : n(Ve, { icon: dt, title: c ? "没有匹配的角色" : "没有上限低于该目标的塔" }) })] });
  }
  function Cc({ open: e, onOpenChange: t }) {
    const r = J((b) => b.userId), [a, i] = k(), l = a && (!r || r === a.owner) ? a : void 0;
    function s(b) {
      i(b), Hi(b).catch(() => ae.error("无法保存建塔结果，请检查浏览器存储空间"));
    }
    const [o, c] = k(!1), { progress: d, setProgress: h, notice: u, setNotice: m, start: f, finish: v, interrupt: g } = Ir(e, !!l);
    U(() => {
      if (!e || !r || o || d) return;
      let b = !0;
      const y = async () => {
        const N = await Ji(r);
        !b || !N || i((C) => C?.owner === r && C.at > N.at ? C : N);
      };
      y();
      const w = at([_r(r)], y);
      return () => {
        b = !1, w();
      };
    }, [e, r, o, d]);
    async function _(b) {
      if (!l || o) return;
      const y = f({ label: "正在恢复角色…", done: 0, total: 0, restoring: !0 });
      if (y) try {
        const w = await cc(l, b, y);
        y.aborted || s(w);
      } catch (w) {
        y.aborted || m(w instanceof Error ? w.message : "恢复失败");
      } finally {
        v(y);
      }
    }
    async function p(b = !1) {
      if (o) return;
      const y = f({ label: b ? "正在补查缺项…" : "正在读取我的圣殿…", done: 0, total: 0 });
      if (y) try {
        const w = await (b && l ? sc.bind(null, l) : lc)(y, (N, C, A) => {
          y.aborted || h(N === "temples" ? { label: `正在读取圣殿 · 第 ${C} / ${A} 页`, done: 0, total: 0 } : { label: b ? "正在补查角色" : "正在查询角色", done: C, total: A });
        });
        if (y.aborted) return;
        if (w.limited) {
          if (l) return m(kr(!0, !0));
          ae.info("查询已中断，小圣杯已限流，仅显示已读取的数据");
        }
        s(w);
      } catch (w) {
        if (y.aborted) return;
        const N = (w instanceof Error ? w.message : "查询失败") + (l ? "，已保留上一次结果" : "");
        m(N), ae.error(N);
      } finally {
        v(y);
      }
    }
    return n(Et, { open: e, onOpenChange: (b) => {
      o || (b || g(), t(b));
    }, children: n(Mt, { "data-tool": "temple", "aria-label": "建塔补充", className: "sm:max-w-5xl", children: [n(Dt, { icon: dt, title: "建塔补充", description: "按固定资产上限筛选目标等级，计算补充和升级所需的股数。", children: n("div", { className: "tg-actions", children: [!d && !!(l != null && l.partial) && n(j, { size: "sm", variant: "secondary", disabled: o, title: "保留已读取的持股和报价，仅补查缺项", onClick: () => p(!0), children: "补查缺项" }), d ? n(j, { size: "sm", variant: "secondary", onClick: g, children: [n(Vt, {}), "中断查询"] }) : n(j, { size: "sm", disabled: o, onClick: () => p(), children: [n(ut, {}), l ? "重新查询" : "查询我的塔"] })] }) }), n("div", { className: "tg-body", children: [n(Ft, { message: u }), d ? n("div", { className: "grid gap-2 text-xs text-muted-foreground", children: [n("span", { children: [d.label, " ", d.total > 0 && d.done + " / " + d.total] }), d.total > 0 && n(Cr, { "aria-label": "已查询角色数", value: d.done, max: d.total })] }) : null, l ? (!d || d.restoring) && n("div", { className: "contents", children: n(Ic, { scan: l, busy: o || !!d, lock: c, update: s, restore: _ }, l.at) }) : !d && n(Ve, { icon: Ae, title: "点击「查询我的塔」查看升级所需股数", hint: "查询仅读取数据，买入和竞拍需手动确认。" })] })] }) });
  }
  const Lr = (e) => ke("guidepost-weeks:" + e);
  function Wn(e) {
    if (!e) return [];
    const t = JSON.parse(e);
    if (!Array.isArray(t) || t.some((r) => !r || !/^\d{4}-\d\d-\d\d$/.test(r.week) || he(r.week) !== r.week || !Number.isSafeInteger(r.shares) || r.shares <= 0 || !Number.isSafeInteger(r.cents) || r.cents <= 0)) throw new Error("道标周统计数据异常");
    return t;
  }
  const qt = (e, t) => Lr(e) + ":" + t;
  function vl(e) {
    const t = [Lr(e)];
    if (We) for (const r of ["tinygrail.com", "www.tinygrail.com", "bangumi.tv", "www.bangumi.tv", "bgm.tv", "www.bgm.tv"]) t.push(qt(e, "https://" + r)), r.endsWith("tinygrail.com") && t.push(qt(e, "http://" + r));
    return t;
  }
  function bl(e) {
    var t;
    const r = Wn(xe(Lr(e)));
    if (!We) return r;
    const a = qt(e, location.origin), i = Je(a), l = new Map(Wn(i).map((o) => [o.week, o]));
    for (const o of r) (((t = l.get(o.week)) == null ? void 0 : t.shares) ?? 0) < o.shares && l.set(o.week, o);
    const s = [...l.values()];
    return s.length && nt(a, JSON.stringify(s), i), s;
  }
  function Sc(e, t, r, a = (/* @__PURE__ */ new Date()).toISOString()) {
    const i = Math.round(r * 100) * t;
    if (!Number.isSafeInteger(e) || e <= 0 || !Number.isSafeInteger(t) || t <= 0 || !Number.isSafeInteger(i) || i <= 0) return !1;
    try {
      const l = he(a), s = bl(e), o = s.find((c) => c.week === l);
      return o ? (o.shares += t, o.cents += i) : s.push({ week: l, shares: t, cents: i }), localStorage.setItem(Lr(e), JSON.stringify(s)), We && nt(qt(e, location.origin), JSON.stringify(s)), !0;
    } catch {
      return !1;
    }
  }
  function wl(e, t = (/* @__PURE__ */ new Date()).toISOString()) {
    try {
      const r = he(t), a = new Map(bl(e).map((s) => [s.week, s]));
      if (We) {
        for (const s of vl(e).slice(1)) if (s !== qt(e, location.origin)) for (const o of Wn(Je(s))) {
          const c = a.get(o.week);
          a.set(o.week, { week: o.week, shares: (c?.shares ?? 0) + o.shares, cents: (c?.cents ?? 0) + o.cents });
        }
      }
      const i = [...a.keys()].sort()[0];
      if (!i) return [];
      const l = [];
      for (let s = Date.parse(i); s <= Date.parse(r); s += 7 * 864e5) {
        const o = new Date(s).toISOString().slice(0, 10);
        l.push(a.get(o) ?? { week: o, shares: 0, cents: 0 });
      }
      return l;
    } catch {
      return null;
    }
  }
  class yl extends Error {
  }
  function xl(e) {
    if (!Ne(e)) throw new Error("请输入大于 0 的价格");
  }
  async function Ac(e) {
    var t, r, a;
    const i = await ni(1, 1, { signal: e }), l = (t = i.Value) == null ? void 0 : t.TotalItems;
    if (i.State !== 0 || !Number.isSafeInteger(l) || l < 1) throw new Error(i.Message || "无法获取市场角色总数");
    e.throwIfAborted();
    const s = await ni(1, l, { timeout: 45e3, signal: e }), o = (r = s.Value) == null ? void 0 : r.Items;
    if (s.State !== 0 || ((a = s.Value) == null ? void 0 : a.TotalItems) !== l || !Array.isArray(o) || o.length !== l || o.some((c) => !Number.isSafeInteger(c.Id) || c.Id <= 0 || !Number.isFinite(c.Current) || !Number.isSafeInteger(c.Level) || c.Level < 0) || new Set(o.map((c) => c.Id)).size !== l) throw new Error(s.Message || "全市场行情不完整或角色数量有变，请重新扫描");
    return o;
  }
  async function Nl(e, t, r) {
    var a;
    const i = await dr(e.Id, r);
    if (i.State !== 0 || !Array.isArray((a = i.Value) == null ? void 0 : a.Bids)) throw new Error(i.Message || "读取买单失败");
    let l = 0, s = 0, o = 0;
    for (const c of i.Value.Bids) !Ne(c.Price) || c.Price < t || !Number.isSafeInteger(c.Amount) || c.Amount <= 0 || (l = Math.max(l, c.Price), s += c.Amount, o += Math.round(c.Price * 100) * c.Amount);
    return s ? { characterId: e.Id, name: e.Name || "#" + e.Id, current: e.Current, level: e.Level, price: l, shares: s, total: o / 100, checkedAt: Date.now() } : null;
  }
  async function _l(e, t, r) {
    xl(t);
    const a = await ri(e, r), i = a.Value;
    if (a.State !== 0 || i?.Id !== e || !("Current" in i) || !Number.isSafeInteger(i.Level) || i.Level < 0 || !Ne(i.Current)) throw new Error(a.Message || "无法确认目标角色行情，请重新扫描");
    if (i.Current < t) throw new Error("角色现价已低于门槛，请重新扫描");
    const l = await Nl(i, t, r);
    if (!l) throw new Error("已无符合门槛的买单，请重新扫描");
    return l;
  }
  async function Ec(e, t, r) {
    xl(e);
    const a = await Ac(t), i = Date.now(), l = a.filter((d) => d.Current >= e).sort((d, h) => h.Current - d.Current), s = [];
    let o = 0, c = 0;
    if (r(0, l.length), await Zi(l.length, t, async (d) => {
      const h = await Nl(l[d], e, t);
      h && s.push(h);
    }, (d, h) => {
      h || c++, r(++o, l.length);
    })) throw new yl("小圣杯已限流，请稍后再试");
    if (c && c === l.length) throw new Error("所有盘口读取失败，请稍后重试");
    return s.sort((d, h) => h.price - d.price || h.shares - d.shares || d.characterId - h.characterId), { rows: s, at: i, minimum: e, marketSize: a.length, candidates: l.length, failed: c };
  }
  const kl = 100;
  function Mc(e, t, r = !0) {
    const a = t.trim();
    return e.filter((i) => (!r || i.refine >= 10) && (i.name.includes(a) || String(i.id).includes(a)));
  }
  function Il(e, t, r) {
    return e.UserId === t && Number.isSafeInteger(e.CharacterId) && e.CharacterId > 0 && Number.isInteger(e.CharacterLevel) && e.CharacterLevel >= 0 && e.CharacterLevel + 2 >= r && Number.isSafeInteger(e.Assets) && e.Assets >= kl && Number.isSafeInteger(e.Sacrifices) && e.Sacrifices > 0;
  }
  async function $c(e, t, r) {
    const { owner: a, temples: i } = await Xi(t, r), l = [];
    for (const { temple: s, page: o } of i.values()) Il(s, a, e) && l.push({ owner: a, page: o, id: s.CharacterId, name: s.CharacterName || s.Name || "#" + s.CharacterId, level: s.CharacterLevel, refine: s.Refine || 0, assets: s.Assets, capacity: s.Sacrifices, missing: Math.max(0, s.Sacrifices - s.Assets) });
    return l.sort((s, o) => s.missing - o.missing || o.refine - s.refine || o.assets - s.assets || s.id - o.id);
  }
  let Bn = !1;
  async function Pc(e, t, r) {
    var a;
    if (Bn) throw new Error("正在使用道标，请勿重复提交");
    Bn = !0;
    try {
      const i = await Sr();
      if (i.Id !== e.owner) throw new Error("登录账号已切换，请重新选择");
      const [l, s] = await Promise.all([En(i.Name, e.page), _l(t.characterId, r)]), o = l.Items.find((u) => u.CharacterId === e.id);
      if (!o || !Il(o, i.Id, s.level) || o.Assets !== e.assets || o.CharacterLevel !== e.level || o.Sacrifices !== e.capacity) throw new Error("消耗角色的固定资产、等级或位置已变化，请重新选择");
      if (s.level !== t.level || s.price < t.price) throw new Error("目标等级变化或最高买价下降，请重新确认行情");
      const c = await vo(e.id, s.characterId).catch(() => null);
      if (!c || !Number.isInteger(c.State)) throw new Error("道标提交结果未知，请核对道具和持股后再操作，切勿重复提交");
      if (c.State !== 0) throw new Error(c.Message || "使用道标失败，请核对道具和今日次数");
      const d = (a = c.Value) == null ? void 0 : a.Amount;
      if (!Number.isSafeInteger(d) || d <= 0) return (c.Message || "道标已使用") + "，未返回有效股数，本次未计入周统计";
      const h = Sc(i.Id, d, s.price);
      return "道标成功，获得「" + s.name + "」" + d + " 股" + (h ? "" : "，本次周统计未能保存");
    } finally {
      Bn = !1;
    }
  }
  function Lc({ target: e, minimum: t, busy: r, lock: a, finish: i }) {
    const [l, s] = k("正在复核现价和买单…"), [o, c] = k(), [d, h] = k([]), [u, m] = k(), [f, v] = k(""), [g, _] = k(!0), [p, b] = k(""), y = be(!1);
    U(() => {
      const C = new AbortController(), { signal: A } = C;
      let E = !0;
      async function O() {
        const L = await _l(e.characterId, t, A);
        if (A.aborted) return;
        c(L), s("正在读取我的圣殿…");
        const V = await $c(L.level, A, (H, R) => s("正在读取我的圣殿 " + H + " / " + R));
        A.aborted || (h(V), s(""));
      }
      return O().catch((L) => {
        A.aborted || (b(L instanceof Error ? L.message : "读取失败，请重试"), s(""));
      }).finally(() => {
        E = !1;
      }), () => {
        C.abort(), E && kr(!0);
      };
    }, [e, t]);
    async function w() {
      if (!(!u || !o || y.current || p)) {
        y.current = !0, a(!0);
        try {
          const C = await Pc(u, o, t);
          i(C, u.owner);
        } catch (C) {
          b(C instanceof Error ? C.message : "使用失败，请核对道具和持股"), m(void 0);
        } finally {
          a(!1), y.current = !1;
        }
      }
    }
    const N = Mc(d, f, g);
    return n("div", { className: "tg-body", tabIndex: -1, children: [n(pe, { icon: Fe, title: "道标目标", action: n(j, { size: "sm", variant: "secondary", disabled: r, onClick: () => i(), children: "返回明细" }), children: [n("div", { className: "flex flex-wrap items-center gap-2 text-sm", children: [n("strong", { children: e.name }), n(Mr, { level: (o ?? e).level }), o && n(Q, { children: [n("span", { className: "tg-current", children: ["现价 ₵", ee(o.current)] }), n("strong", { className: "text-primary", children: ["最高买价 ₵", ee(o.price)] }), n("span", { children: ["达标 ", P(o.shares), " 股"] })] })] }), n("p", { className: "mt-2 text-xs text-muted-foreground", children: "每次消耗 100 点固定资产和 1 个虚空道标，命中可得 10–100 股。每日限 5 次，剩余次数和命中由小圣杯判定。" }), l && n("p", { role: "status", className: "mt-3 text-xs text-primary", children: l }), p && n("p", { role: "alert", className: "mt-3 text-sm text-amber-300", children: p })] }), o && !l && !p && n(pe, { icon: Ae, title: "手动选择消耗角色", hint: N.length + " 个可选", action: n("div", { className: "flex flex-wrap items-center gap-2", children: [n(j, { type: "button", size: "sm", className: "text-xs", variant: g ? "default" : "secondary", "aria-pressed": g, disabled: r, onClick: () => {
      _((C) => !C), m(void 0);
    }, children: "精炼 +10 及以上" }), n(fe, { type: "search", className: "h-8 w-36 text-xs", "aria-label": "搜索消耗角色", placeholder: "角色名或编号", disabled: r, value: f, onChange: (C) => {
      v(C.currentTarget.value), m(void 0);
    } })] }), children: [n("p", { className: "mb-2 text-xs text-muted-foreground", children: ["角色等级 ≥ ", Ar(Math.max(0, o.level - 2)), "，固定资产 ≥ 100。按距满塔差额升序，同差额优先高精炼。"] }), N.length ? n(st, { data: N, height: 270, resetKey: String(g) + ":" + f, locked: r, renderItem: (C) => n("button", { type: "button", disabled: r, "aria-pressed": u?.id === C.id, className: "tg-temple-choice", onClick: () => m(C), children: [n("span", { className: "flex min-w-0 items-center gap-2", children: [n("span", { className: "truncate", children: C.name }), n(Mr, { level: C.level })] }), n("span", { className: "text-amber-300", children: ["精炼 +", C.refine] }), n("span", { children: ["固定 ", P(C.assets), " / ", P(C.capacity)] }), n("strong", { className: "text-primary", children: C.missing ? "还差 " + P(C.missing) : "已满塔" })] }, C.id) }) : n(Ve, { icon: Ae, title: d.length ? "没有匹配的消耗角色" : "没有满足等级和固定资产要求的圣殿", hint: g && d.length ? "关闭「精炼 +10 及以上」可查看其他符合条件的圣殿" : void 0 }), n("div", { className: "mt-3 flex flex-wrap items-center justify-between gap-2 text-xs", children: [n("span", { "aria-live": "polite", children: u ? "消耗「" + u.name + "」固定资产 " + P(u.assets) + " → " + P(u.assets - kl) + "，目标「" + o.name + "」" : "选中一座圣殿后再确认消耗" }), n(j, { size: "sm", disabled: !u || r, onClick: w, children: [n(Fe, {}), r ? "正在复核并提交…" : "确认使用 1 个道标"] })] })] })] });
  }
  const Cl = ke("guidepost-price"), Ye = (e) => "₵" + ee(e), Sl = (e) => new Date(e).toLocaleString("zh-CN", { hour12: !1 }), zc = [["name", "角色"], ["current", "现价"], ["price", "最高买价"], ["shares", "达标股数"], ["total", "达标金额"]];
  function Un({ weeks: e }) {
    const t = e?.[e.length - 1];
    return n(pe, { icon: Re, title: "道标每周收获", hint: "周日 00:00 起 · 北京时间", children: [t && n("div", { className: "mb-1 flex flex-wrap items-center gap-2 text-xs tabular-nums", children: [n("span", { className: "text-muted-foreground", children: "本周" }), n("strong", { className: "text-primary", children: Ye(t.cents / 100) }), n("strong", { className: "text-sky-400", children: [P(t.shares), " 股"] })] }), n(On, { values: e?.map((r) => r.cents / 100) ?? [], barValues: e?.map((r) => r.shares) ?? [], labels: e?.map((r) => r.week), lineColor: "#66dfc2", barColor: "#60a5fa", height: 124, lineLabel: "获得价值", barLabel: "获得股数", formatValue: Ye, formatTick: (r) => "₵" + ee(r, { useWUnit: !0 }), barFormatValue: (r) => P(r) + " 股", barFormatTick: (r) => P(r), emptyText: e === void 0 ? "正在读取周统计…" : e === null ? "暂时无法读取周统计，请检查登录状态和本地存储" : "首次成功使用道标后显示每周收获" }), n("p", { className: "mt-1 text-center text-[11px] text-muted-foreground", children: "仅统计本机道标记录，按使用时最高买价估值" })] });
  }
  function Oc({ scan: e, disabled: t, pick: r, weeks: a }) {
    const { rows: i } = e, [l, s] = k(null), [o, c] = k(), [d, h] = k("price"), [u, m] = k(!0), f = ce(() => Ln(i.map((g) => ({ level: g.level, count: 1 }))), [i]), v = ce(() => i.filter((g) => l === null || Ut(g.level) === l).sort((g, _) => (u ? -1 : 1) * (d === "name" ? g.name.localeCompare(_.name, "zh-CN") : g[d] - _[d])), [i, d, u, l]);
    return n(Q, { children: [n("div", { className: "grid grid-cols-2 gap-2 sm:grid-cols-4", children: [n(ye, { icon: Ae, label: "市场角色", value: P(e.marketSize), hint: "行情 " + Sl(e.at) }), n(ye, { icon: fn, label: "现价达标", value: P(e.candidates), tone: "info" }), n(ye, { icon: Fe, label: "双价达标", value: P(i.length), tone: "success" }), n(ye, { icon: Re, label: "最高买价", value: i.length ? Ye(i[0].price) : "—", tone: "amount" })] }), e.failed > 0 && n("p", { role: "alert", className: "text-xs text-amber-300", children: [e.failed, " 个角色的买单读取失败，等级分布和明细仅含已核实的结果。"] }), i.length ? n(Q, { children: [n("div", { className: "grid grid-cols-1 gap-3 sm:grid-cols-2", children: [n(Un, { weeks: a }), n(pe, { icon: Ae, title: "角色等级分布", hint: "点击筛选明细", children: n(Pn, { slices: f.map((g) => ({ label: Xe(g.level), color: Er(g.level), value: g.count })), size: 128, thickness: 16, centerLabel: "角色数", centerValue: String(i.length), unit: "个角色", selectedIndex: l === null ? null : f.findIndex((g) => g.level === l), onSelect: (g) => {
      s(g === null ? null : f[g].level), c(void 0);
    } }) })] }), n(pe, { icon: Fe, title: "高价买单", hint: Ye(e.minimum) + " 起 · " + v.length + " 个角色", action: l !== null && n(j, { size: "sm", variant: "secondary", onClick: () => s(null), children: [Xe(l), " · 清除筛选"] }), children: [n("p", { className: "mb-2 text-xs text-muted-foreground", children: "股数与金额汇总所有达标买档。点击角色名查看实时盘口。" }), n("div", { className: "tg-orders rounded-lg border border-border/50", children: [n("div", { className: "tg-order-head rounded-t-lg border-b border-border/60 bg-muted/50", children: [zc.map(([g, _]) => n("button", { type: "button", onClick: () => {
      m(g === d ? !u : g !== "name"), h(g), c(void 0);
    }, className: "flex items-center gap-0.5 hover:text-foreground " + (g === d ? "text-primary" : ""), children: [_, g === d && (u ? n(De, { className: "size-3" }) : n(je, { className: "size-3" }))] }, g)), n("span", { children: "操作" })] }), n(st, { data: v, height: 365, resetKey: d + u + ":" + l, renderItem: (g) => n("div", { className: "border-b border-border/40 last:border-0 hover:bg-muted/30", children: [n("div", { className: "tg-order-row", children: [n(Tn, { ...g, expanded: o === g.characterId, onToggle: () => c(o === g.characterId ? void 0 : g.characterId) }), n("span", { className: "tg-current", children: Ye(g.current) }), n("strong", { className: "text-primary", title: "盘口读取时间 " + Sl(g.checkedAt), children: Ye(g.price) }), n("span", { children: P(g.shares) }), n("span", { title: Ye(g.total), children: ["₵", ee(g.total, { useWUnit: !0 })] }), n(j, { size: "sm", variant: "secondary", className: "h-7 px-2 text-xs text-primary", disabled: t, onClick: () => r(g), children: [n(Fe, { className: "size-3" }), "道标"] })] }), o === g.characterId && n(cl, { characterId: g.characterId })] }, g.characterId) })] })] })] }) : n(Q, { children: [n(Un, { weeks: a }), n(Ve, { icon: pr, title: "未找到现价与买价均达到 " + Ye(e.minimum) + " 的角色" })] })] });
  }
  function Tc({ open: e, onOpenChange: t }) {
    const [r, a] = k(() => {
      try {
        return xe(Cl) ?? "";
      } catch {
        return "";
      }
    }), [i, l] = k(), { progress: s, setProgress: o, notice: c, setNotice: d, start: h, finish: u, interrupt: m } = Ir(e, !!i), [f, v] = k(), [g, _] = k(!1), [p, b] = k(), [y, w] = k(), N = Number(r);
    U(() => {
      if (!e || s || f || g) return;
      let A = !0;
      const E = async () => {
        const L = await Ji();
        !A || !L || i && i.at >= L.at || (l(L), a((V) => !i || Number(V) === i.minimum ? String(L.minimum) : V));
      };
      E();
      const O = at([_r()], E);
      return () => {
        A = !1, O();
      };
    }, [e, s, f, g, i]), U(() => {
      if (!e) {
        b(void 0), w(void 0);
        return;
      }
      let A = !0;
      return rn().then((E) => {
        A && b((O) => {
          var L;
          return O ?? (E.State === 0 && ((L = E.Value) == null ? void 0 : L.Id) || null);
        });
      }).catch(() => {
        A && b((E) => E ?? null);
      }), () => {
        A = !1;
      };
    }, [e]), U(() => {
      if (!e || p === void 0) return;
      if (!p) {
        w(null);
        return;
      }
      const A = () => w(wl(p));
      return A(), at(vl(p), A);
    }, [e, p]);
    async function C() {
      if (!Ne(N)) return;
      const A = h({ done: 0, total: 0 });
      if (A) try {
        const E = await Ec(N, A, (O, L) => {
          A.aborted || o({ done: O, total: L });
        });
        if (A.aborted) return;
        l(E), Hi(E).catch(() => ae.error("无法保存道标行情，请检查浏览器存储空间"));
        try {
          localStorage.setItem(Cl, r);
        } catch {
        }
      } catch (E) {
        if (A.aborted) return;
        if (E instanceof yl) return d(kr(!!i, !0));
        const O = (E instanceof Error ? E.message : "扫描失败") + (i ? "，已保留上一次结果" : "");
        d(O), ae.error(O);
      } finally {
        u(A);
      }
    }
    return n(Et, { open: e, onOpenChange: (A) => {
      g || (A || m(), v(void 0), t(A));
    }, children: n(Mt, { "data-tool": "guidepost", "aria-label": "虚空道标", className: "sm:max-w-4xl", children: [n(Dt, { icon: Fe, title: "虚空道标", description: "先筛全市场现价，再逐个核对最高买价。两项均须达到同一门槛。" }), f && i && n(Lc, { target: f, minimum: i.minimum, busy: g, lock: _, finish: (A, E) => {
      v(void 0), E && (b(E), w(wl(E))), A && (ae.success(A), d(A));
    } }), n("div", { className: "tg-body", style: f ? { display: "none" } : void 0, children: [n("form", { className: "flex flex-wrap items-center gap-2", onSubmit: (A) => {
      A.preventDefault(), C();
    }, children: [n("label", { htmlFor: "tg-price-floor", className: "text-sm font-medium", children: "最低价 ₵" }), n(fe, { id: "tg-price-floor", className: "h-8 min-w-20 flex-1", type: "number", inputMode: "decimal", step: "any", min: "0", placeholder: "输入单价", required: !0, value: r, disabled: !!s, onChange: (A) => a(A.currentTarget.value) }), s ? n(j, { type: "button", size: "sm", variant: "secondary", onClick: m, children: [n(Vt, {}), "中断查询"] }, "stop") : n(j, { type: "submit", size: "sm", disabled: !Ne(N), children: [n(pr, {}), i ? "重新扫描" : "开始扫描"] }, "run")] }), n(Ft, { message: c }), s ? n("div", { className: "grid gap-2 text-xs text-muted-foreground", children: s.total ? n(Q, { children: ["正在核对买单 ", s.done, " / ", s.total, n(Cr, { value: s.done, max: s.total })] }) : "正在读取全市场角色现价…" }) : i ? n(Q, { children: [i.minimum !== N && n("p", { className: "text-xs text-amber-300", children: "价格已改，重新扫描后生效。" }), n(Oc, { scan: i, disabled: i.minimum !== N, pick: v, weeks: y }, i.at)] }) : n(Q, { children: [n(Un, { weeks: y }), n(Ve, { icon: Fe, title: "输入最低价，查找高价买单", hint: "扫描只读取行情。使用道标前需要手选消耗角色并确认。" })] })] })] }) });
  }
  function Vc({ row: e, onBusy: t, onSaved: r, close: a }) {
    const [i, l] = k(null), [s, o] = k(""), [c, d] = k(""), [h, u] = k(""), [m, f] = k(!1), [v, g] = k(!1), _ = be(!1);
    if (U(() => {
      let C = !0;
      return ul(e).then((A) => {
        C && (l(A), o(String(A.price)), d(String(A.quantity)));
      }).catch((A) => {
        C && u(A instanceof Error ? A.message : "读取竞拍失败");
      }), () => {
        C = !1;
      };
    }, [e]), !i) return n("div", { className: "tg-auction-editor", role: "status", children: h || "正在读取已有竞拍和英灵殿数据…" });
    const p = Number(s), b = Number(c), y = Ht(i, p, b), w = p * b, N = async () => {
      if (!(y || _.current)) {
        if (!m) {
          f(!0);
          return;
        }
        _.current = !0, g(!0), t(!0);
        try {
          const C = await yc(e, i, p, b);
          r(C);
        } catch (C) {
          u(C instanceof Error ? C.message : "提交未确认"), f(!1);
        } finally {
          t(!1), g(!1), _.current = !1;
        }
      }
    };
    return n("section", { className: "tg-auction-editor", children: [n("strong", { children: ["修改竞拍 · #", e.characterId, " ", me(e.characterName)] }), n("div", { className: "tg-auction-metrics", children: [["竞拍人数", P(i.users)], ["竞拍数量", P(i.demand)], ["英灵殿", P(i.valhalla)], ["底价", i.floor ? `₵${ee(i.floor)}` : "—"]].map(([C, A]) => n("div", { children: [C, n("strong", { children: A })] }, C)) }), n("div", { children: ["原竞拍　₵", ee(i.price), " × ", P(i.quantity), " 股　合计 ₵", ee(i.price * i.quantity)] }), n("fieldset", { disabled: v || !!h, className: "grid grid-cols-2 gap-3", children: [n("label", { children: ["价格（CC）", n(fe, { type: "number", min: i.floor || 0.01, step: "0.01", value: s, onChange: (C) => {
      o(C.target.value), f(!1);
    } })] }), n("label", { children: ["数量（股）", n(fe, { type: "number", min: "1", step: "1", value: c, onChange: (C) => {
      d(C.target.value), f(!1);
    } })] })] }), n("div", { className: "flex flex-wrap items-center gap-2", children: [n(j, { size: "sm", variant: "secondary", disabled: v || !!h, onClick: () => {
      d(String(i.valhalla)), f(!1);
    }, children: "填入英灵殿股数" }), n("strong", { children: ["新合计　", Number.isFinite(w) && w > 0 ? `₵${ee(w)}` : "—"] })] }), h ? n("div", { className: "text-red-300", role: "alert", children: [h, "。请核对原竞拍并重新测算，未自动重试。"] }) : y ? n("div", { children: y }) : m && n("div", { className: "text-amber-300", children: ["确认将出价改为 ₵", ee(p), " × ", P(b), " 股？周六降低总额可能产生手续费，以平台结算为准。"] }), n("div", { className: "flex justify-end gap-2", children: [n(j, { size: "sm", variant: "ghost", disabled: v, onClick: a, children: "取消修改" }), n(j, { size: "sm", disabled: !!y || v || !!h, onClick: N, children: [v && n(qe, { className: "animate-spin" }), m ? "确认提交" : "核对修改"] })] })] });
  }
  const Dc = ke("auction-cost-history"), Hn = (e) => e === void 0 ? "—" : `₵${ee(e, { useWUnit: !0 })}`, jc = [["name", "角色"], ["price", "出价"], ["quantity", "我的股数"], ["spend", "当前竞拍 CC"], ["valhalla", "英灵殿"], ["cost", "所需 CC"]], zr = ke("auction-cost-last");
  function Rn(e) {
    return e.rows.every((t) => t && typeof t.key == "string" && typeof t.characterName == "string" && Number.isSafeInteger(t.characterId) && Number.isSafeInteger(t.auctionId) && [t.price, t.cost, t.valhalla].every(Number.isFinite));
  }
  function Fc({ owner: e, open: t, onOpenChange: r }) {
    const [a, i] = k([]), l = ce(() => Vn(a), [a]), [s, o] = k(null), [c, d] = k(!1), [h, u] = k(null), [m, f] = k(""), [v, g] = k(!1), [_, p] = k("cost"), [b, y] = k("desc"), { history: w, update: N, unclaimed: C, restore: A, clear: E } = Ci(Dc, e, vc, t), [O, L] = k(!1), [V, H] = k(!1), { progress: R, notice: z, start: B, finish: ne, interrupt: $ } = Ir(t, V), S = R === "measure", F = R === "levels", q = c || F;
    U(() => {
      if (!t || q || S || s) return;
      const I = () => {
        const D = ht(zr, e, Rn);
        !D || he(D.time) !== he((/* @__PURE__ */ new Date()).toISOString()) || m && Date.parse(D.time) < Date.parse(m) || m === D.time && D.rows.filter((Y) => Y.level != null).length <= a.filter((Y) => Y.level != null).length || (f(D.time), i(D.rows), u(null), H(!0));
      };
      return I(), at([Te(zr, e)], I);
    }, [t, e, q, S, s, m, a]);
    const G = ce(() => [...a].sort((I, D) => {
      const Y = b === "desc" ? -1 : 1;
      switch (_) {
        case "name":
          return me(I.characterName).localeCompare(me(D.characterName)) * Y;
        case "price":
          return (I.price - D.price) * Y;
        case "spend":
        case "quantity":
          return I.quantity === void 0 ? D.quantity === void 0 ? 0 : 1 : D.quantity === void 0 ? -1 : (_ === "spend" ? $r(I) - $r(D) : I.quantity - D.quantity) * Y;
        case "valhalla":
          return (I.valhalla - D.valhalla) * Y;
        case "cost":
        default:
          return (I.cost - D.cost) * Y;
      }
    }), [a, _, b]), se = ce(() => {
      var I;
      return Ln(V ? Dn(a) : ((I = w[0]) == null ? void 0 : I.levels) ?? []);
    }, [a, V, w]), _e = se.reduce((I, D) => I + D.count, 0), ge = h === null ? G : G.filter((I) => Ut(I.level) === h), Me = [...w].reverse();
    function K(I, D) {
      i(I), f(D), H(!0);
      const Y = { id: he(D), time: D, ...Vn(I), levels: Dn(I) };
      ht(zr, e, Rn, { userId: e, rows: I, time: D }), N([Y]);
    }
    async function ve() {
      if (c) return;
      const I = B("levels");
      if (I) try {
        const D = await wc(a, I);
        if (I.aborted) return;
        i(D);
        const Y = Dn(D);
        ht(zr, e, Rn, { userId: e, rows: D, time: m }), N(w.filter((M) => M.time === m).map((M) => ({ ...M, levels: Y }))), Y.reduce((M, re) => M + re.count, 0) < a.length && ae.info("部分等级读取失败，可再次点击补查");
      } finally {
        ne(I);
      }
    }
    const $e = (I) => {
      _ === I ? y((D) => D === "desc" ? "asc" : "desc") : (p(I), y("desc"));
    };
    async function Ie() {
      if (c) return;
      const I = B("measure");
      if (!I) return;
      o(null);
      const D = (/* @__PURE__ */ new Date()).toISOString();
      try {
        const Y = await gc(I);
        if (!Y || I.aborted) return;
        const M = (/* @__PURE__ */ new Date()).toISOString();
        if (he(D) !== he(M)) throw new Error("已跨拍卖结算周期，请重新测算");
        if (g(!1), u(null), await te.verifyAccount(), I.aborted) return;
        K(Y.rows, M);
      } catch (Y) {
        if (I.aborted) return;
        de(Y instanceof Error ? Y.message : "测算拍卖费用失败");
      } finally {
        ne(I);
      }
    }
    return n(Et, { open: t, onOpenChange: (I) => {
      if (!I && c) {
        ae.info("正在提交竞拍修改，请稍候");
        return;
      }
      I || ($(), o(null)), r(I);
    }, children: n(Mt, { "data-tool": "auction", "aria-label": "竞拍查询", className: "sm:max-w-4xl", children: [n(Dt, { icon: mr, title: "竞拍查询", description: "按本周出价，估算拍下英灵殿剩余股份所需的总额。", children: n(Si, { label: V ? "重新测算" : "测算", loading: S || F, interrupt: $, disabled: q, run: Ie, count: w.length, expanded: O, toggle: () => L((I) => !I) }) }), n("div", { className: "tg-body", children: [n(Ft, { message: z }), C > 0 && n(j, { size: "sm", variant: "secondary", onClick: A, children: ["恢复本站旧历史 · ", C, " 期"] }), O && n(pe, { icon: fr, title: "历史与走势", hint: `${w.length} 期`, action: w.length > 0 ? n(j, { size: "sm", variant: "ghost", className: "h-7 text-xs text-muted-foreground", onClick: E, children: "清空" }) : null, children: [n("div", { className: Z("mb-3 grid grid-cols-1 gap-4", w.length > 1 && "sm:grid-cols-2"), children: [w.length > 1 && n("div", { className: "min-w-0", children: [n("h3", { className: "mb-1 text-sm font-semibold", children: "竞拍金额与英灵殿股数走势" }), n(On, { height: 144, lineLabel: "所需 CC", barLabel: "英灵殿股数", values: Me.map((I) => I.cost), comparison: { values: Me.map((I) => I.spend), label: "总计花费 CC", color: "#58dfbd" }, barValues: Me.map((I) => I.shares), labels: Me.map((I) => he(I.time)), formatValue: (I) => `₵${ee(I, { useWUnit: !0 })}`, barFormatTick: (I) => P(I), barFormatValue: (I) => `${P(I)} 股` })] }), n("div", { className: "min-w-0", children: [n("div", { className: "mb-1 flex flex-wrap items-center justify-between gap-1", children: [n("h3", { className: "text-sm font-semibold", children: "角色等级分布" }), V && _e < a.length && n(j, { size: "sm", variant: "secondary", disabled: q || S || !!s, onClick: ve, children: F ? "读取中…" : `补查等级 · ${a.length - _e}` })] }), se.length ? n(Pn, { size: 110, thickness: 17, centerLabel: V ? "已知等级" : "最近测算", centerValue: P(_e), unit: "个角色", slices: se.map(({ level: I, count: D }) => ({ label: Xe(I), value: D, color: Er(I) })), selectedIndex: h === null ? null : se.findIndex((I) => I.level === h), onSelect: !V || q ? void 0 : (I) => {
      u(I === null ? null : se[I].level), o(null), g(!0);
    } }) : n("div", { className: "flex h-32 items-center justify-center text-xs text-muted-foreground", children: a.length ? "点击「补查等级」读取角色等级" : "暂无等级数据" })] })] }), w.length === 0 ? n(Ve, { icon: fr, title: "暂无历史记录", className: "border-0" }) : n("div", { className: "tg-auction-history flex max-h-40 flex-col divide-y divide-border/50 overflow-y-auto rounded-lg border border-border/50", children: [n("div", { className: "flex flex-row items-center justify-between gap-x-2 px-2 py-1.5 text-[11px] text-muted-foreground", children: [n("span", { className: "flex-1", children: "测算时间 / 数量" }), n("span", { className: "tg-spend", children: "总计花费 CC" }), n("span", { className: "w-24 text-right", children: "所需 CC" }), n("span", { className: "w-20 text-right", children: "变化" })] }), w.map((I, D) => {
      const Y = w[D + 1], M = Y ? I.cost - Y.cost : null;
      return n("div", { className: "flex flex-row items-center justify-between gap-x-2 px-2 py-1.5 text-xs transition-colors hover:bg-muted/30", children: [n("div", { className: "flex min-w-0 flex-1 flex-col", children: [n("span", { className: "truncate font-medium", children: rt(I.time, "simple") }), n("span", { className: "truncate text-[11px] text-muted-foreground", children: [I.characters, " 个角色 /", " ", P(I.shares), " 股"] })] }), n("span", { className: "tg-spend text-emerald-300", children: Hn(I.spend) }), n("span", { className: "w-24 shrink-0 text-right font-medium tabular-nums", children: ["₵", ee(I.cost, { useWUnit: !0 })] }), n("span", { className: Z("w-20 shrink-0 text-right tabular-nums", Ei(M)), children: Ai(M) })] }, I.id);
    })] }), n("div", { className: "mt-1.5 text-[11px] text-muted-foreground", children: "北京时间周日 00:00 切换周期，每期保留最后一次测算。缺少个人股数的历史显示「—」。" })] }), n(pe, { icon: mr, title: "测算结果", children: S ? n("div", { className: "flex flex-row items-center gap-x-2 text-xs text-muted-foreground", children: [n(qe, { className: "size-3 animate-spin" }), "正在测算…"] }) : V ? n(Q, { children: [n("div", { className: "grid grid-cols-2 gap-2 sm:grid-cols-4", children: [n(ye, { icon: Re, label: "合计所需 CC", tone: "amount", value: `₵${ee(l.cost, { useWUnit: !0 })}` }), n(ye, { icon: Re, label: "总计花费 CC", tone: "success", value: Hn(l.spend) }), n(ye, { icon: fn, label: "角色数", value: `${P(l.characters)} 个` }), n(ye, { icon: dt, label: "英灵殿合计股数", value: `${P(l.shares)} 股` })] }), n("div", { className: "mt-2 flex flex-wrap items-center justify-between gap-1 border-t border-border/50 pt-2", children: [n("span", { className: "text-[11px] text-muted-foreground", children: "竞拍花费 = 出价 × 我的股数　·　所需 CC = 出价 × 英灵殿股数" }), !O && _e < a.length && n(j, { size: "sm", variant: "secondary", disabled: q || !!s, onClick: ve, children: F ? "读取中…" : `补查等级 · ${a.length - _e}` }), h !== null && n(j, { variant: "ghost", size: "sm", disabled: c, onClick: () => u(null), children: [Xe(h), " · 清除筛选"] }), n(j, { size: "sm", variant: "ghost", className: "h-7 text-xs", disabled: c, onClick: () => {
      o(null), g((I) => !I);
    }, children: [v ? n(je, {}) : n(De, {}), "明细（", ge.length, "）"] })] }), v && n("div", { className: "tg-auctions mt-1 overflow-hidden rounded-lg border border-border/50", children: [n("div", { className: "tg-auction-row tg-auction-head bg-muted/50", children: [jc.map(([I, D]) => n("button", { type: "button", onClick: () => $e(I), disabled: c, className: "flex items-center gap-0.5 hover:text-foreground", children: [D, _ === I && (b === "desc" ? n(De, { className: "size-3" }) : n(je, { className: "size-3" }))] }, I)), n("span", { children: "操作" })] }), n(st, { data: ge, height: 390, locked: c, resetKey: _ + b + h, className: "divide-y divide-border/50 overflow-y-auto", renderItem: (I) => n("div", { children: [n("div", { className: "tg-auction-row hover:bg-muted/30", children: [n("span", { className: "flex min-w-0 items-center gap-1", title: `#${I.characterId} ${me(I.characterName)}`, children: [n("span", { className: "truncate", children: me(I.characterName) }), n(Mr, { level: I.level })] }), n("span", { children: ["₵", ee(I.price)] }), n("span", { children: I.quantity === void 0 ? "—" : P(I.quantity) }), n("span", { className: "text-emerald-300", children: Hn($r(I)) }), n("span", { children: P(I.valhalla) }), n("strong", { children: ["₵", ee(I.cost, { useWUnit: !0 })] }), n(j, { size: "sm", variant: "ghost", className: "h-7 text-xs", disabled: q, onClick: () => {
      if (he(m) !== he((/* @__PURE__ */ new Date()).toISOString())) {
        de("拍卖已进入新一期，请先重新测算");
        return;
      }
      o(s === I.key ? null : I.key);
    }, children: [n(wi, {}), s === I.key ? "收起" : "修改"] })] }), s === I.key && n(Vc, { row: I, close: () => o(null), onBusy: d, onSaved: (D) => {
      o(null);
      const Y = (/* @__PURE__ */ new Date()).toISOString();
      if (he(Y) !== he(m)) {
        ae.info("提交期间已跨期，请重新测算核对竞拍");
        return;
      }
      K(a.map((M) => M.key === D.key ? D : M), Y), ae.success("竞拍已修改，已更新本期测算");
    } }, I.key)] }, I.key) })] })] }) : n(Ve, { icon: mr, title: "尚未测算", hint: "点击上方「测算」开始", className: "border-0" }) })] })] }) });
  }
  const Al = { info: { label: "记录", className: "bg-sky-500/10 text-sky-300" }, success: { label: "成功", className: "bg-green-500/10 text-green-300" }, skipped: { label: "跳过", className: "bg-amber-500/10 text-amber-300" }, failed: { label: "失败", className: "bg-red-500/10 text-red-300" } };
  function Wc({ event: e }) {
    const t = Al[e.status];
    return n("div", { className: "space-y-1 px-3 py-2 text-xs hover:bg-muted/20", children: [n("div", { className: "flex items-center gap-2", children: [n("span", { className: Z("rounded px-1.5 py-0.5 text-[11px]", t.className), children: t.label }), n("span", { className: "min-w-0 flex-1 truncate font-medium", title: `#${e.characterId}`, children: me(e.characterName) || `#${e.characterId}` }), n("span", { className: "text-muted-foreground", title: rt(e.time, "simple"), children: rt(e.time, "simple", !0) })] }), n("div", { className: "text-muted-foreground", children: e.message }), n("div", { className: "flex flex-wrap gap-x-3 tabular-nums", children: [e.price > 0 && n("span", { children: ["单价 ₵", ee(e.price)] }), e.originalAmount > 0 && n("span", { children: ["原单 ", P(e.originalAmount), " 股"] }), e.filledAmount > 0 && e.status !== "skipped" && n("span", { children: ["成交 ", P(e.filledAmount), " 股"] })] })] });
  }
  function Bc() {
    const e = J((s) => s.events), [t, r] = k(!1), [a, i] = k("all"), l = a === "all" ? e : e.filter((s) => s.status === a);
    return n("div", { className: "overflow-hidden rounded-lg border border-border/60 bg-muted/10", children: [n("button", { type: "button", "aria-expanded": t, onClick: () => r(!t), className: "flex w-full items-center justify-between px-3 py-2 text-left text-sm hover:bg-muted/30", children: [n("span", { className: "flex items-center gap-2 font-medium", children: [n(mn, { className: "size-4" }), "补单记录（", e.length, "）", n("span", { className: "text-xs text-muted-foreground", children: "最近 24 小时" })] }), t ? n(je, { className: "size-4" }) : n(De, { className: "size-4" })] }), t && n("div", { className: "border-t border-border/50", children: [e.length > 0 && n("div", { className: "flex flex-wrap gap-1 border-b border-border/50 px-2 py-1.5", children: ["all", "success", "skipped", "failed", "info"].map((s) => {
      const o = s === "all" ? e.length : e.filter((c) => c.status === s).length;
      return !o && s !== a ? null : n("button", { type: "button", "aria-pressed": a === s, onClick: () => i(s), className: Z("rounded-md px-2 py-1 text-xs hover:bg-muted", a === s ? "bg-muted text-foreground" : "text-muted-foreground"), children: [s === "all" ? "全部" : Al[s].label, " · ", o] }, s);
    }) }), l.length === 0 ? n("div", { className: "py-3 text-center text-xs text-muted-foreground", children: "暂无对应记录" }) : n(st, { data: l, height: 256, resetKey: a, className: "divide-y divide-border/50 overflow-y-auto", renderItem: (s) => n(Wc, { event: s }, s.id) })] })] });
  }
  function Uc({ characterId: e, characterName: t, globalMaxPrice: r, globalReplacePrice: a, globalReplaceShares: i }) {
    const l = J((p) => p.characterOverrides[e]), s = J((p) => p.setCharacterOverride), o = J((p) => p.clearCharacterOverride), c = l != null && l.skip ? "skip" : l?.maxPrice != null || l?.replacePrice != null || l?.replaceShares != null ? "custom" : "inherit", [d, h] = k(""), [u, m] = k(""), [f, v] = k("");
    U(() => {
      h(l?.maxPrice != null ? String(l.maxPrice) : ""), m(l?.replacePrice != null ? String(l.replacePrice) : ""), v(l?.replaceShares != null ? String(l.replaceShares) : "");
    }, [l?.maxPrice, l?.replacePrice, l?.replaceShares]);
    const g = (p) => {
      if (p === "inherit") {
        o(e);
        return;
      }
      if (p === "skip") {
        s(e, { skip: !0, maxPrice: null, replacePrice: null, replaceShares: null });
        return;
      }
      s(e, { skip: !1, maxPrice: l?.maxPrice ?? r, replacePrice: l?.replacePrice ?? a, replaceShares: l?.replaceShares ?? i });
    }, _ = () => {
      const p = Number(d);
      if (p <= 0) {
        de("角色例外价格必须大于 0");
        return;
      }
      const b = u.trim(), y = b === "" ? null : Number(b);
      if (y != null && (!Number.isFinite(y) || y < 0)) {
        de("重挂单价必须是不小于 0 的数字");
        return;
      }
      const w = f.trim(), N = w === "" ? null : Math.floor(Number(w));
      if (N != null && (!Number.isFinite(N) || N < 0)) {
        de("重挂固定股数必须是不小于 0 的数字");
        return;
      }
      s(e, { skip: !1, maxPrice: p, replacePrice: y, replaceShares: N }), J.getState().storageError || ae.success("角色例外已保存");
    };
    return n("div", { className: "rounded-lg border p-3", children: [n("div", { className: "flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between", children: [n("div", { className: "min-w-0", children: [n("div", { className: "truncate text-sm font-semibold", children: me(t) }), n("div", { className: "text-xs text-muted-foreground", children: ["角色 #", e] })] }), n(Fs, { value: c, onValueChange: g, children: [n(Bs, { size: "sm", className: "w-full sm:w-36", children: n(Ws, {}) }), n(Us, { className: "z-100", children: [n(tn, { value: "inherit", children: "使用全局配置" }), n(tn, { value: "custom", children: "自定义例外" }), n(tn, { value: "skip", children: "跳过此角色" })] })] })] }), c === "custom" && n("div", { className: "mt-3 grid grid-cols-1 gap-2 sm:grid-cols-[1fr_1fr_1fr_auto]", children: [n("div", { className: "space-y-1", children: [n(we, { className: "text-xs", children: "最高单价" }), n(fe, { type: "number", min: "0", step: "0.01", value: d, onChange: (p) => h(p.target.value) })] }), n("div", { className: "space-y-1", children: [n(we, { className: "text-xs", children: "重挂单价（0=原单价）" }), n(fe, { type: "number", min: "0", step: "0.01", placeholder: "留空则继承全局", value: u, onChange: (p) => m(p.target.value) })] }), n("div", { className: "space-y-1", children: [n(we, { className: "text-xs", children: "重挂固定股数" }), n(fe, { type: "number", min: "0", step: "1", placeholder: "留空则继承全局", value: f, onChange: (p) => v(p.target.value) })] }), n(j, { type: "button", size: "sm", className: "self-end", onClick: _, children: "保存" })] })] });
  }
  function Hc({ orders: e = [], scanTime: t = null } = {}) {
    const r = J((S) => S.userId), a = J((S) => S.storageError), i = J((S) => S.phase), l = J((S) => S.initialized), s = J((S) => S.baselineComplete), o = J((S) => S.globalMaxPrice), c = J((S) => S.replacePrice), d = J((S) => S.replaceShares), h = J((S) => S.trackedOrders), u = J((S) => S.characterOverrides), m = J((S) => S.clearCharacterOverride), f = ce(() => Object.entries(u).filter(([, S]) => S.skip).map(([S]) => Number(S)).sort((S, F) => S - F), [u]), v = J((S) => S.pausedCharacters), g = J((S) => S.lastCheckAt), _ = J((S) => S.lastCheckMessage), p = J((S) => S.progress), b = J((S) => S.initializeAndCheck), y = J((S) => S.updateGlobalLimits), w = J((S) => S.resumeCharacter), [N, C] = k(0), [A, E] = k(0), [O, L] = k(0), [V, H] = k(""), R = V;
    U(() => {
      C(o), E(c), L(d);
    }, [o, c, d]);
    const z = ce(() => {
      const S = R.trim().toLocaleLowerCase();
      if (!S) return [];
      const F = /* @__PURE__ */ new Map();
      return [...h, ...e].forEach((q) => {
        F.set(q.characterId, q.characterName);
      }), Object.keys(u).forEach((q) => {
        const G = Number(q);
        F.has(G) || F.set(G, `#${G}`);
      }), Array.from(F.entries()).map(([q, G]) => ({ characterId: q, characterName: G })).filter((q) => String(q.characterId).includes(S) || me(q.characterName).toLocaleLowerCase().includes(S)).sort((q, G) => q.characterId - G.characterId).slice(0, 20);
    }, [u, R, e, h]), B = p && p.total > 0 ? Math.round(p.current / p.total * 100) : 0, ne = async () => {
      if (N <= 0 || O <= 0) {
        de("请填写大于 0 的最高单价和重挂固定股数");
        return;
      }
      try {
        await b(N, A, O, e, t), J.getState().storageError || ae.success("已建立初始基线，本次未下单");
      } catch (S) {
        de(S instanceof Error ? S.message : "建立基线失败");
      }
    }, $ = () => {
      if (N <= 0) {
        de("最高单价必须大于 0");
        return;
      }
      y(N, Number(A), Number(O)), J.getState().storageError || ae.success("全局配置已更新");
    };
    return n("div", { className: "flex min-h-0 flex-col gap-3", children: [a && n("p", { role: "alert", className: "text-sm text-destructive", children: a }), r ? l ? n("div", { className: "flex flex-col gap-4", children: [n("section", { className: "space-y-2", children: [n("h3", { className: "flex items-center gap-2 text-sm font-semibold", children: [n("span", { className: "h-3.5 w-0.5 rounded-full bg-amber-500/70" }), "补单状态"] }), n("div", { className: "flex flex-col gap-3", children: [n("div", { className: "rounded-xl border bg-muted/20 p-4", children: [n("div", { className: "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between", children: n("div", { className: "flex items-center gap-3", children: [n("div", { className: Z("flex size-10 items-center justify-center rounded-full", i === "checking" ? "bg-sky-500/10 text-sky-600" : "bg-amber-500/10 text-amber-600"), children: i === "checking" ? n(qe, { className: "size-5 animate-spin" }) : n(Eo, { className: "size-5" }) }), n("div", { children: [n("div", { className: "font-medium", children: i === "checking" ? "检查中" : "暂停中" }), n("div", { className: "text-xs text-muted-foreground", children: _ || "等待对比挂单明细" })] })] }) }), i === "checking" && p && n("div", { className: "mt-4 space-y-2", children: [n("div", { className: "flex justify-between text-xs", children: [n("span", { children: p.label }), n("span", { children: [p.current, "/", p.total] })] }), n(Cr, { value: B })] })] }), n("div", { className: "grid grid-cols-2 gap-3 sm:grid-cols-4", children: [n("div", { className: "rounded-lg border p-3", children: [n("div", { className: "text-xs text-muted-foreground", children: "已建立基线" }), n("div", { className: "mt-1 text-lg font-semibold", children: s ? "是" : "否" })] }), n("div", { className: "rounded-lg border p-3", children: [n("div", { className: "text-xs text-muted-foreground", children: "跟踪订单" }), n("div", { className: "mt-1 text-lg font-semibold", children: h.length })] }), n("div", { className: "rounded-lg border p-3", children: [n("div", { className: "text-xs text-muted-foreground", children: "本轮进度" }), n("div", { className: "mt-1 text-lg font-semibold", children: p ? `${p.current}/${p.total}` : "—" })] }), n("div", { className: "rounded-lg border p-3", children: [n("div", { className: "text-xs text-muted-foreground", children: "上次检查" }), n("div", { className: "mt-1 text-sm font-semibold", children: g ? rt(g, "simple", !0) : "未检查" })] })] }), Object.keys(v).length > 0 && n("div", { className: "rounded-lg border border-red-300/50 p-3", children: [n("div", { className: "mb-2 flex items-center gap-2 text-sm font-semibold text-red-600", children: [n(hn, { className: "size-4" }), "已暂停的角色"] }), n("div", { className: "space-y-2", children: Object.entries(v).map(([S, F]) => n("div", { className: "flex items-center justify-between gap-3 rounded-md bg-red-500/5 p-2", children: [n("div", { className: "min-w-0", children: [n("div", { className: "truncate text-sm", children: ["角色 #", S] }), n("div", { className: "truncate text-xs text-muted-foreground", children: F.reason })] }), n(j, { size: "sm", variant: "outline", onClick: () => w(Number(S)), children: [n(xi, {}), "恢复"] })] }, S)) })] })] })] }), n("section", { className: "space-y-2 border-t border-border/50 pt-4", children: [n("h3", { className: "flex items-center gap-2 text-sm font-semibold", children: [n("span", { className: "h-3.5 w-0.5 rounded-full bg-sky-500/70" }), "限额配置"] }), n("div", { className: "flex flex-col gap-4", children: [n("div", { className: "rounded-xl border p-4", children: [n("div", { className: "mb-3 flex items-center gap-2 text-sm font-semibold", children: [n(Ni, { className: "size-4" }), "全局配置"] }), n("div", { className: "grid grid-cols-1 gap-3 sm:grid-cols-[1fr_1fr_1fr_auto]", children: [n("div", { className: "space-y-1", children: [n(we, { className: "text-xs", children: "最高单价" }), n(fe, { type: "number", min: "0", step: "0.01", value: N || "", onChange: (S) => C(Number(S.target.value) || 0) })] }), n("div", { className: "space-y-1", children: [n(we, { className: "text-xs", children: "重挂单价（0=原单价）" }), n(fe, { type: "number", min: "0", step: "0.01", placeholder: "0 则沿用原挂单价", value: A || "", onChange: (S) => E(Number(S.target.value) || 0) })] }), n("div", { className: "space-y-1", children: [n(we, { className: "text-xs", children: "重挂固定股数" }), n(fe, { type: "number", min: "0", step: "1", placeholder: "留空则暂停自动补单", value: O || "", onChange: (S) => L(Math.floor(Number(S.target.value)) || 0) })] }), n(j, { className: "self-end", onClick: $, children: "保存" })] }), n("div", { className: "mt-2 text-xs text-muted-foreground", children: "「最高单价」为护栏：超过它的挂单会被跳过。每个角色每轮最多补一张，有其他买单时跳过。「重挂单价」填 0 则沿用原挂单价格，多张全部成交时优先选符合条件的最低价。「重挂固定股数」为每次重挂的目标股数，填 0 时自动补单整体暂停，不撤单也不补单。" })] }), n("div", { className: "space-y-2", children: [n("div", { className: "flex items-center justify-between", children: [n("div", { className: "text-sm font-semibold", children: "角色例外" }), n("div", { className: "text-xs text-muted-foreground", children: "按名称或 ID 搜索" })] }), n("div", { className: "relative", children: [n(pr, { className: "pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }), n(fe, { value: V, onChange: (S) => H(S.target.value), placeholder: "输入角色名称或 ID", className: "pl-8" })] }), R.trim() ? z.length === 0 ? n("div", { className: "rounded-lg border p-5 text-center text-sm text-muted-foreground", children: "未找到匹配的已跟踪角色。" }) : n(Q, { children: [n("div", { className: "text-xs text-muted-foreground", children: ["显示 ", z.length, " 条匹配结果"] }), z.map((S) => n(Uc, { characterId: S.characterId, characterName: S.characterName, globalMaxPrice: o, globalReplacePrice: c, globalReplaceShares: d }, S.characterId))] }) : n("div", { className: "rounded-lg border p-5 text-center text-sm text-muted-foreground", children: "输入角色名称或 ID 后显示匹配的角色，最多显示 20 条。" }), f.length > 0 && n("div", { className: "space-y-1 pt-1", children: [n("div", { className: "text-xs text-muted-foreground", children: ["已剔除（", f.length, "），点击恢复自动补单"] }), n("div", { className: "flex flex-wrap gap-1", children: f.map((S) => n("button", { type: "button", onClick: () => m(S), title: "点击恢复自动补单", className: "inline-flex items-center gap-1 rounded-full border px-2 py-1 text-xs hover:bg-muted", children: ["#", S, n(xi, { className: "size-3" })] }, S)) })] })] })] })] }), n(Bc, {})] }) : n("div", { className: "space-y-4", children: [n("div", { className: "rounded-lg border border-amber-300/60 bg-amber-50/60 p-3 text-xs text-amber-800 dark:bg-amber-950/20 dark:text-amber-300", children: "先点击「重新统计」，再建立基线。后续补单前会核对实时委托，同一角色同一价格每轮最多补一张。" }), n("div", { className: "grid grid-cols-1 gap-3 sm:grid-cols-3", children: [n("div", { className: "space-y-1.5", children: [n(we, { children: "全局最高单价" }), n(Pt, { value: N, minValue: 0, onChange: (S) => C(Number(S) || 0) })] }), n("div", { className: "space-y-1.5", children: [n(we, { children: "重挂单价（0=原单价）" }), n(Pt, { value: A, minValue: 0, onChange: (S) => E(Number(S) || 0) })] }), n("div", { className: "space-y-1.5", children: [n(we, { children: "重挂固定股数" }), n(Pt, { value: O, minValue: 0, onChange: (S) => L(Math.floor(Number(S)) || 0) })] })] }), n(j, { className: "w-full", disabled: i === "checking", onClick: ne, children: [i === "checking" ? n(qe, { className: "animate-spin" }) : n(Mo, {}), "建立基线并保持暂停"] })] }) : n("div", { className: "rounded-lg border p-6 text-center text-sm text-muted-foreground", children: "请先登录小圣杯。" })] });
  }
  const Rc = (e, t, r) => ({ ...e, at: Date.now(), complete: t, failed: r }), qc = Ki, Jc = Gi;
  async function Gc(e) {
    var t;
    const r = await io(200, e?.signal);
    if (r.State !== 0) throw new Error(r.Message ?? "获取全部买单失败");
    const a = r.Value, i = /* @__PURE__ */ new Map();
    a.forEach((v) => {
      i.set(v.CharacterId, v.Name || `#${v.CharacterId}`);
    });
    const l = /* @__PURE__ */ new Map();
    let s = 0, o = 0, c = 0;
    const d = a.length, h = Math.min(Math.max(1, e?.workers ?? qc), Math.max(1, d)), u = Wt(e?.perSecond ?? Jc), m = Array.from({ length: h }, async () => {
      for (var v, g, _, p, b; !((v = e?.signal) != null && v.aborted); ) {
        const y = s;
        if (s += 1, y >= d) return;
        const w = a[y];
        try {
          if (await u(), (g = e?.signal) != null && g.aborted) return;
          const N = await $t(w.CharacterId, e?.signal);
          N.State === 0 && Array.isArray((_ = N.Value) == null ? void 0 : _.Bids) ? l.set(w.CharacterId, N.Value) : c += 1;
        } catch {
          c += 1;
        }
        if ((p = e?.signal) != null && p.aborted) return;
        o += 1, (b = e?.onProgress) == null || b.call(e, Math.min(o, d), d);
      }
    });
    await Promise.all(m);
    const f = ((t = e?.signal) == null ? void 0 : t.aborted) !== !0 && c === 0 && o === d;
    return Rc({ characters: a, tradingByCharacter: l, nameById: i }, f, c);
  }
  const Kc = ke("bid-stat-history"), Or = ke("bid-stat-last");
  function Zc(e) {
    return dl(e.filter((t) => t && [t.amount, t.orders, t.shares, t.characters].every(Number.isFinite))).map((t) => ({ ...t, id: he(t.time), levels: Array.isArray(t.levels) ? t.levels.filter((r) => r && Number.isFinite(r.level) && Number.isFinite(r.count)) : [] }));
  }
  const Xc = (e) => {
    if (!e || typeof e != "object") return !1;
    const t = e;
    return typeof t.key == "string" && typeof t.characterId == "number" && typeof t.characterName == "string" && typeof t.level == "number" && typeof t.orderId == "number" && typeof t.price == "number" && typeof t.amount == "number" && typeof t.total == "number" && typeof t.type == "number";
  };
  function qn(e) {
    return e.total && e.rows.length === e.total.orders && e.rows.every(Xc) && [e.total.amount, e.total.shares, e.total.characters].every(Number.isFinite) && Array.isArray(e.levels) && e.levels.every((t) => t && Number.isFinite(t.level) && Number.isFinite(t.count));
  }
  function El(e) {
    return { ...e.total, time: e.time, id: he(e.time), levels: e.levels };
  }
  function Qc({ owner: e, open: t, onOpenChange: r }) {
    const a = J((x) => x.replenishFromSnapshot), [i] = k(() => ht(Or, e, qn)), [l, s] = k(() => i?.rows ?? []), [o, c] = k(() => i?.total ?? { orders: 0, shares: 0, amount: 0, characters: 0 }), [d, h] = k(() => i?.levels ?? []), [u, m] = k(() => i?.time ?? null), [f, v] = k(() => (i?.rows.length ?? 0) > 0), [g, _] = k(!1), { history: p, update: b, unclaimed: y, restore: w, clear: N } = Ci(Kc, e, Zc, t, i ? [El(i)] : []), [C, A] = k(null), [E, O] = k(!1), [L, V] = k(!1), [H, R] = k("total"), [z, B] = k("desc"), [ne, $] = k(null), [S, F] = k(""), [q, G] = k(""), [se, _e] = k(null), [ge, Me] = k(() => i !== null), [K, ve] = k(null), [$e, Ie] = k(!1), [I, D] = k(void 0), [Y, M] = k(""), re = J((x) => x.phase === "checking"), ie = J((x) => x.userId), [Ge, Jt] = k(i?.userId), Pe = !!Ge && Ge !== ie, Le = se !== null || re || $e, { progress: Ke, setProgress: ad, notice: id, setNotice: Pl, start: ld, finish: sd, interrupt: Jn } = Ir(t, ge), Ce = Ke !== null, [Gt, Kt] = k({}), od = J((x) => x.trackedOrders), Tr = Object.keys(Gt).length > 0, Ll = ce(() => l.map(({ characterId: x, characterName: T, level: X, orderId: ue, price: Be, amount: Dr, type: jr }) => ({ characterId: x, characterName: T, level: X, orderId: ue, price: Be, amount: Dr, type: jr })), [l]);
    U(() => {
      if (!t || !ie || !u) return;
      const x = () => {
        try {
          const T = zt(ie), X = {};
          for (const { key: ue } of l) {
            const Be = T[ue];
            Be && Be.at >= Date.parse(u) && (X[ue] = Be.status);
          }
          Kt(X);
        } catch {
          Pl("读取委托操作记录失败，请核对委托。");
        }
      };
      return x(), window.addEventListener("storage", x), () => window.removeEventListener("storage", x);
    }, [t, ie, u, l]), U(() => {
      if (D(void 0), M(""), !t || !ie) return;
      let x = !0;
      return yn(ie).then((T) => {
        x && D(T ? { time: T.time, orders: T.orders, scanTime: T.scanTime } : null);
      }).catch((T) => {
        x && M(T instanceof Error ? T.message : "读取补单基准失败，请重新打开");
      }), () => {
        x = !1;
      };
    }, [t, ie, od]), U(() => {
      if (!t || Le || Ce || ne || C) return;
      const x = () => {
        const T = ht(Or, e, qn);
        !T || u && Date.parse(T.time) <= Date.parse(u) || (s(T.rows), c(T.total), h(T.levels), m(T.time), Jt(e), Me(!0), Kt({}), ve(null), v(T.rows.length > 0));
      };
      return x(), at([Te(Or, e)], x);
    }, [t, e, Le, Ce, ne, C, u]);
    const Gn = ce(() => {
      const x = z === "desc" ? -1 : 1;
      return [...l].sort((T, X) => {
        switch (H) {
          case "current":
            return Ne(T.current) ? Ne(X.current) ? (T.current - X.current) * x : -1 : Ne(X.current) ? 1 : 0;
          case "amount":
            return (T.amount - X.amount) * x;
          case "price":
            return (T.price - X.price) * x;
          case "name":
            return me(T.characterName).localeCompare(me(X.characterName)) * x;
          case "total":
          default:
            return (T.total - X.total) * x;
        }
      });
    }, [l, z, H]), yt = ce(() => K === null ? Gn : Gn.filter((x) => Ut(x.level) === K), [Gn, K]), Kn = ce(() => nc(yt), [yt]), Zn = ce(() => E ? yt.filter((x) => Kn.has(x.characterId)) : yt, [yt, E, Kn]), zl = ce(() => Zn.filter(Qi), [Zn]), Xn = L ? zl : Zn, cd = yt.some((x) => !Ne(x.current));
    U(() => {
      A(null);
    }, [H, z, K, L, E, f, t]), U(() => {
      K !== null && (l.some((x) => Ut(x.level) === K) || ve(null));
    }, [l, K]);
    function dd(x, T) {
      const X = [];
      let ue = 0, Be = 0, Dr = 0, jr = 0;
      const Yn = /* @__PURE__ */ new Map();
      x.characters.forEach((ze) => {
        const Nt = x.tradingByCharacter.get(ze.CharacterId);
        if (!Nt) return;
        const Bl = Nt.Bids.filter((Oe) => Oe.Amount > 0);
        if (Bl.length === 0) return;
        jr += 1;
        const ea = Number(ze.Level) || 0;
        Yn.set(ea, (Yn.get(ea) ?? 0) + 1);
        const Nd = ze.Name || `#${ze.CharacterId}`;
        Bl.forEach((Oe) => {
          X.push({ key: `${ze.CharacterId}-${Oe.Id}`, characterId: ze.CharacterId, characterName: Nd, level: ea, orderId: Oe.Id, price: Oe.Price, current: Ne(ze.Current) ? ze.Current : null, amount: Oe.Amount, total: Oe.Price * Oe.Amount, type: Oe.Type }), ue += 1, Be += Oe.Amount, Dr += Oe.Price * Oe.Amount;
        });
      });
      const Dl = Array.from(Yn.entries()).map(([ze, Nt]) => ({ level: ze, count: Nt })).sort((ze, Nt) => Nt.level - ze.level), jl = { orders: ue, shares: Be, amount: Dr, characters: jr }, Fl = (/* @__PURE__ */ new Date()).toISOString();
      !ge && X.length > 0 && v(!0), $(null), Kt({}), A(null), s(X), c(jl), h(Dl), m(Fl), Jt(e);
      const Wl = { userId: e, time: Fl, rows: X, total: jl, levels: Dl };
      ht(Or, e, qn, Wl), b([El(Wl)]);
    }
    async function ud() {
      if (Ce || Le) return;
      const x = ld({ current: 0, total: 0 });
      if (x) try {
        const T = await Gc({ onProgress: (X, ue) => ad({ current: X, total: ue }), signal: x });
        if (x.aborted) return;
        if (!T.complete) {
          if (!T.failed) return Jn();
          throw new Error(`统计不完整，${T.failed} 个角色读取失败`);
        }
        if (await te.verifyAccount(), x.aborted) return;
        dd(T, !0), Me(!0);
      } catch (T) {
        if (x.aborted) return;
        const X = T instanceof Error ? T.message : "统计买单金额失败", ue = ge ? `${X}，已保留上一次结果` : X;
        Pl(ue), de(ue);
      } finally {
        sd(x);
      }
    }
    const hd = (x) => {
      H === x ? B((T) => T === "desc" ? "asc" : "desc") : (R(x), B("desc"));
    }, md = async () => {
      if (!(Le || Ce || !ge || !u || !ie || Pe || I === void 0)) {
        Ie(!0);
        try {
          await a(Ll, u, I?.time ?? null), ae.info(J.getState().lastCheckMessage);
        } catch (x) {
          de(x instanceof Error ? x.message : "补单失败");
        } finally {
          Ie(!1);
        }
      }
    }, fd = (x) => {
      $(x.key), F(String(x.price)), G(String(x.amount));
    }, Ol = () => {
      $(null), _e(null);
    }, pd = async (x) => {
      const T = Number(S);
      if (Ce || Le) return;
      const X = Number(q);
      if (!Number.isFinite(T) || T <= 0) {
        de("单价必须是大于 0 的数字");
        return;
      }
      if (!Number.isSafeInteger(X) || X <= 0) {
        de("股数必须是大于 0 的整数");
        return;
      }
      if (T === x.price && X === x.amount) {
        Ol();
        return;
      }
      if (!(!ie || !u || Pe || Gt[x.key])) {
        A(null), _e(x.key);
        try {
          await No(ie, x, T, X, u), Kt((ue) => ({ ...ue, [x.key]: "已改单" })), ae.success(`已改单 ₵${ee(T)} × ${P(X)}，未重新统计`);
        } catch (ue) {
          de(ue instanceof Error ? ue.message : "修改挂单失败"), Kt((Be) => ({ ...Be, [x.key]: "待核对" }));
        } finally {
          $(null), _e(null);
        }
      }
    }, Qn = [...p].reverse(), Vr = p[0], xt = Ln(d.length > 0 ? d : Vr?.levels ?? []), Tl = d.length === 0 && xt.length > 0, gd = d.length > 0 ? o.characters : Vr?.characters ?? 0, Vl = xt.map((x) => ({ label: Xe(x.level), value: x.count, color: Er(x.level) })), vd = K === null ? null : (() => {
      const x = xt.findIndex((T) => T.level === K);
      return x === -1 ? null : x;
    })(), bd = Qn.map((x) => he(x.time)), wd = Qn.map((x) => x.amount), yd = Qn.map((x) => x.shares), Zt = (x, T) => n("button", { type: "button", onClick: () => hd(x), className: Z("flex items-center gap-0.5 rounded px-1 py-0.5 transition-colors hover:bg-muted/60 hover:text-foreground", H === x ? "font-medium text-foreground" : "text-muted-foreground"), children: [T, H === x && (z === "desc" ? n(De, { className: "size-3" }) : n(je, { className: "size-3" }))] }), xd = (x) => n("div", { className: "border-b border-border/40 transition-colors last:border-0 hover:bg-muted/30", children: [n("div", { className: "tg-order-row grid items-center gap-x-2 px-2 py-1.5 text-xs", children: [n(Tn, { characterId: x.characterId, name: me(x.characterName), level: x.level, expanded: C === x.key, onToggle: () => A((T) => T === x.key ? null : x.key) }), n("span", { className: Qi(x) ? "text-amber-300" : "text-muted-foreground", children: ["₵", ee(x.price)] }), n("span", { className: "tg-current", children: Ne(x.current) ? `₵${ee(x.current)}` : "—" }), n("span", { className: "text-muted-foreground", children: P(x.amount) }), n("span", { className: "text-right font-medium tabular-nums", children: ["₵", ee(x.total, { useWUnit: !0 })] }), n("span", { className: "flex justify-end", children: n(j, { size: "sm", variant: "ghost", className: "h-6 px-1.5 text-[11px]", disabled: Ce || Le || Pe || !ie || !!Gt[x.key], onClick: () => ne === x.key ? Ol() : fd(x), children: Gt[x.key] ?? n(Q, { children: [ne === x.key ? n(pn, {}) : n(wi, {}), "改单"] }) }) })] }), C === x.key && n(cl, { characterId: x.characterId }, x.key), ne === x.key && n("div", { className: "mx-2 mb-2 flex flex-col gap-2 rounded-lg border border-border/50 bg-muted/20 p-2 sm:flex-row sm:items-end", children: [n("div", { className: "flex-1 space-y-1", children: [n(we, { className: "text-xs", children: "新单价" }), n(fe, { type: "number", min: "0", step: "0.01", value: S, onChange: (T) => F(T.target.value) })] }), n("div", { className: "flex-1 space-y-1", children: [n(we, { className: "text-xs", children: "新股数" }), n(fe, { type: "number", min: "1", step: "1", value: q, onChange: (T) => G(T.target.value) })] }), n(j, { size: "sm", disabled: Ce || Le || Pe || !ie || !!Gt[x.key], onClick: () => pd(x), children: [se === x.key ? n(qe, { className: "animate-spin" }) : n(So, {}), "撤单并重挂"] })] })] }, x.key);
    return n(Et, { open: t, onOpenChange: (x) => {
      if (!x && (se || $e)) {
        ae.info("请等待当前挂单操作完成");
        return;
      }
      x || (Jn(), $(null), A(null)), r(x);
    }, children: n(Mt, { "data-tool": "buy", "aria-label": "买入挂单金额", className: "sm:max-w-4xl", children: [n(Dt, { icon: Re, title: "买入挂单金额", description: We ? "手动刷新统计，同一油猴脚本按账号跨站同步。" : "手动刷新统计，明细保存在本站。", children: n(Si, { label: "重新统计", loading: Ce, disabled: Le, interrupt: Jn, run: ud, count: p.length, expanded: g, toggle: () => _((x) => !x) }) }), n("div", { className: "tg-body", children: [n(Ft, { message: id }), Tr && n("p", { role: "status", className: "text-xs text-amber-300", children: "挂单已操作，明细和汇总仍为上次统计值。点击「重新统计」后可按最新明细补单。" }), Pe && ie && n("p", { className: "text-xs text-amber-400", children: "上次明细属于其他账号，请先重新统计。" }), y > 0 && n(j, { size: "sm", variant: "secondary", onClick: w, children: ["恢复本站旧历史 · ", y, " 期"] }), g && n(pe, { icon: fr, title: "历史与走势", hint: `${p.length} 期`, action: p.length > 0 ? n(j, { size: "sm", variant: "ghost", className: "h-7 text-xs text-muted-foreground", onClick: N, children: "清空" }) : null, children: n("div", { className: Z("grid grid-cols-1 gap-3", p.length > 1 && "sm:grid-cols-2"), children: [p.length > 1 && n("div", { className: "flex min-w-0 flex-col", children: [n("div", { className: "mb-1 text-sm font-semibold", children: "挂单金额与总股数走势" }), n(On, { values: wd, barValues: yd, labels: bd, lineColor: "#f59e0b", barColor: "#3b82f6", lineLabel: "挂单金额", barLabel: "总股数", height: 144, formatValue: (x) => `₵${ee(x, { useWUnit: !0 })}`, formatTick: (x) => `₵${ee(x, { useWUnit: !0 })}`, barFormatValue: (x) => `${P(x)} 股`, barFormatTick: (x) => P(x) })] }), n("div", { className: "flex min-w-0 flex-col items-center", children: [n("div", { className: "mb-1 self-start text-sm font-semibold", children: "角色等级分布" }), Vl.length > 0 ? n(Q, { children: [n(Pn, { slices: Vl, size: 110, thickness: 17, centerValue: String(gd), centerLabel: "角色数", unit: "个角色", selectedIndex: vd, onSelect: (x) => {
      var T;
      if (Tl) return;
      const X = x === null ? null : ((T = xt[x]) == null ? void 0 : T.level) ?? null;
      ve(X), X !== null && v(!0);
    } }), n("div", { className: "mt-1 text-xs text-muted-foreground", children: Tl ? n(Q, { children: ["按等级从高到低排列，共", " ", xt.length, " 档（上次统计）"] }) : K !== null ? n(Q, { children: ["已筛选 ", Xe(K), "，再点一次取消"] }) : n(Q, { children: ["按等级从高到低排列，共", " ", xt.length, " ", "档，点击等级可筛选明细"] }) })] }) : n("div", { className: "flex h-[168px] w-full flex-col items-center justify-center gap-1 rounded-lg border border-dashed text-xs text-muted-foreground", children: [n("span", { children: "暂无角色等级数据" }), n("span", { className: "text-[11px] opacity-70", children: "点击「重新统计」后显示" })] })] }), p.length > 0 && n("div", { className: p.length > 1 ? "sm:col-span-2" : void 0, children: [n("div", { className: "mb-1 text-[11px] font-medium text-muted-foreground", children: "北京时间周日 00:00 切换周期，每期保留最后一次完整统计。" }), n("div", { className: "flex max-h-36 flex-col divide-y divide-border/50 overflow-y-auto rounded-lg border border-border/50", children: p.map((x, T) => {
      const X = p[T + 1], ue = X ? x.amount - X.amount : null;
      return n("div", { className: "flex flex-row items-center justify-between gap-x-2 px-2 py-1.5 text-xs transition-colors hover:bg-muted/30", children: [n("div", { className: "flex min-w-0 flex-1 flex-col", children: [n("span", { className: "truncate font-medium", children: rt(x.time, "simple") }), n("span", { className: "truncate text-[11px] text-muted-foreground", children: [x.orders, " 张 /", " ", P(x.shares), " 股 / ", x.characters, " 角色"] })] }), n("span", { className: "w-24 shrink-0 text-right font-medium tabular-nums", children: ["₵", ee(x.amount, { useWUnit: !0 })] }), n("span", { className: Z("w-20 shrink-0 text-right tabular-nums", Ei(ue)), children: Ai(ue) })] }, x.id);
    }) })] })] }) }), n(pe, { icon: Re, title: "本次统计", hint: u ? `统计于 ${rt(u, "simple", !0)}` : void 0, children: Ce ? n("div", { className: "flex flex-col gap-2", children: [n("div", { className: "flex flex-row items-center gap-x-2 text-xs text-muted-foreground", children: [n(qe, { className: "size-3 animate-spin" }), "正在统计 ", Ke.current, "/", Ke.total, " ", "个角色…"] }), n("div", { className: "h-1 w-full overflow-hidden rounded-full bg-muted", children: n("div", { className: "h-full rounded-full bg-amber-500/70 transition-all", style: { width: `${Ke.total > 0 ? Math.min(100, Math.round(Ke.current / Ke.total * 100)) : 5}%` } }) })] }) : ge ? n("div", { className: "grid grid-cols-2 gap-2 sm:grid-cols-4", children: [n(ye, { icon: Re, label: "合计金额", tone: "amount", value: `₵${ee(o.amount, { useWUnit: !0 })}` }), n(ye, { icon: Ae, label: "挂单张数", value: `${P(o.orders)} 张` }), n(ye, { icon: dt, label: "合计股数", value: `${P(o.shares)} 股` }), n(ye, { icon: fn, label: "涉及角色", value: `${P(o.characters)} 个` })] }) : n(Ve, { icon: Re, title: "尚未统计", hint: "点击「重新统计」获取当前挂单", className: "py-4" }) }), n(pe, { className: "tg-bid-section", icon: Co, title: "挂单明细", hint: `${K === null ? "" : Xe(K) + " · "}${Xn.length} / ${l.length} 张`, action: n("div", { className: "flex flex-wrap items-center gap-1", children: [n(j, { size: "sm", variant: E ? "default" : "secondary", className: "h-7 text-xs", "aria-pressed": E, title: "只看有多张买单的角色，按角色编号判断", onClick: () => {
      O((x) => !x), v(!0);
    }, children: ["重复角色 · ", Kn.size] }), n(j, { size: "sm", variant: L ? "default" : "secondary", className: "h-7 text-xs", "aria-pressed": L, onClick: () => {
      V((x) => !x), v(!0);
    }, children: ["低于现价 · ", zl.length] }), (K !== null || L || E) && n(j, { size: "sm", variant: "ghost", className: "h-7 text-xs", onClick: () => {
      ve(null), V(!1), O(!1);
    }, children: [n(pn, {}), "清除筛选"] }), n(j, { size: "sm", variant: "ghost", className: "h-7 text-xs", onClick: () => v((x) => !x), children: [f ? n(je, {}) : n(De, {}), f ? "收起" : "展开"] })] }), children: [f && n("div", { className: "tg-orders rounded-lg border border-border/50", children: [n("div", { className: "tg-order-head grid gap-x-2 rounded-t-lg border-b border-border/60 bg-muted/50 px-2 py-1.5 text-[11px] text-muted-foreground", children: [Zt("name", "角色"), Zt("price", "买入价"), Zt("current", "现价"), Zt("amount", "股数"), Zt("total", "总金额"), n("span", { className: "text-right", children: "操作" })] }), !ge && !Ce ? n(Ve, { icon: Ae, title: "尚未统计", hint: "点击上方「重新统计」开始", className: "m-2 border-0" }) : Xn.length === 0 && !Ce ? n(Ve, { icon: dt, title: L ? "没有低于现价的挂单" : E ? "没有重复挂单的角色" : K !== null ? `${Xe(K)} 没有买入挂单` : "暂无买入挂单", hint: K !== null || L || E ? "点击上方「清除筛选」查看全部" : void 0, className: "m-2 border-0" }) : n(st, { height: 288, data: Xn, resetKey: `${H}-${z}-${K ?? "all"}-${L}-${E}`, renderItem: (x) => xd(x) })] }), n("div", { className: "mt-2 text-[11px] text-muted-foreground", children: ["点击角色名查看买卖单。现价取自上次统计，改单会先撤销原单再重挂。", cd && n("span", { className: "text-amber-300", children: " 部分现价缺失，未参与筛选，请重新统计。" })] })] }), n(pe, { icon: ut, title: "自动补单", children: n("div", { children: [n("div", { className: "mb-2 flex flex-wrap items-center justify-between gap-2", children: [n("div", { className: "min-w-0", children: n("div", { className: "text-[11px] text-muted-foreground", children: I === void 0 ? Y || "正在读取补单基准…" : I ? `基准：${rt(I.time, "simple", !0)}（${I.orders} 张）` : "尚无基准，首次补单会先记录当前明细" }) }), n(j, { size: "sm", variant: "secondary", disabled: I === void 0 || !ge || Tr || I?.scanTime === u || Ce || Le || Pe || !ie || !I && l.length === 0, onClick: md, children: [$e ? n(qe, { className: "animate-spin" }) : n(ut, {}), I === void 0 ? Y ? "基准不可用" : "读取中…" : Tr || I?.scanTime === u ? "请先重新统计" : I ? "根据上次明细补单" : "记录当前明细为基准"] })] }), n("fieldset", { disabled: Ce || Le || Pe || I === void 0, className: "min-w-0", children: n(Hc, { orders: Ll, scanTime: Tr ? null : u }) })] }) })] })] }) });
  }
  const Yc = [{ key: "buy", label: "买入挂单", hint: "金额统计与自动补单", icon: Re }, { key: "auction", label: "竞拍查询", hint: "按出价测算竞拍总额", icon: mr }, { key: "temple", label: "建塔补充", hint: "按目标等级计算所需股数", icon: dt }, { key: "guidepost", label: "虚空道标", hint: "筛选高价买单与使用道标", icon: Fe }, { key: "stardust", label: "星光碎片", hint: "分批补充圣殿固定资产", icon: _i }];
  function ed() {
    const [e, t] = k(!1), [r, a] = k(null), i = J((c) => c.userId), l = J((c) => c.hydrateForUser);
    U(() => {
      let c = !1;
      return te.verifyAccount().then((d) => {
        c || l(d);
      }).catch(() => {
      }), () => {
        c = !0;
      };
    }, [l]);
    const s = be(null), o = be(null);
    return U(() => {
      if (!e) return;
      const c = (h) => {
        var u;
        (u = s.current) != null && u.contains(h.target) || t(!1);
      }, d = (h) => {
        var u;
        h.key === "Escape" && (t(!1), (u = o.current) == null || u.focus());
      };
      return document.addEventListener("pointerdown", c), document.addEventListener("keydown", d), () => {
        document.removeEventListener("pointerdown", c), document.removeEventListener("keydown", d);
      };
    }, [e]), n(Q, { children: [n("div", { ref: s, className: "tg-dock", children: [n("button", { type: "button", className: "tg-launch", ref: o, "aria-expanded": e, "aria-controls": e ? "tg-tool-list" : void 0, title: "小圣杯工具集", "aria-label": "小圣杯工具集", onClick: () => t((c) => !c), children: [e ? n(pn, {}) : n(Ae, {}), n("span", { children: "工具" })] }), e && n("nav", { "aria-label": "小圣杯工具", id: "tg-tool-list", children: [n("div", { className: "tg-menu-title", children: "小圣杯工具集" }), Yc.map(({ key: c, label: d, hint: h, icon: u }) => n("button", { type: "button", "data-tool": c, onClick: async () => {
      var m;
      (m = o.current) == null || m.focus(), t(!1);
      try {
        l(await te.verifyAccount()), a(c);
      } catch (f) {
        ae.error(f instanceof Error ? f.message : "账号核对失败");
      }
    }, children: [n("span", { className: "tg-icon", children: n(u, {}) }), n("span", { children: [d, n("small", { children: h })] }), n(bi, { className: "tg-arrow" })] }, c))] })] }), i && n(Q, { children: [n(jo, { owner: i, open: r === "stardust", onOpenChange: (c) => a(c ? "stardust" : null) }), n(Qc, { owner: i, open: r === "buy", onOpenChange: (c) => a(c ? "buy" : null) }), n(Fc, { owner: i, open: r === "auction", onOpenChange: (c) => a(c ? "auction" : null) }), n(Tc, { open: r === "guidepost", onOpenChange: (c) => a(c ? "guidepost" : null) }), n(Cc, { open: r === "temple", onOpenChange: (c) => a(c ? "temple" : null) })] }), n(Ps, {})] });
  }
  function td(e, t) {
    let r;
    const a = new MutationObserver(i);
    function i() {
      const l = document.body;
      l !== r && (a.disconnect(), a.observe(document.documentElement, { childList: !0 }), l && a.observe(l, { childList: !0 }), r = l), l && (e.parentNode !== l && l.appendChild(e), t.parentNode !== l && l.appendChild(t));
    }
    i(), window.addEventListener("pageshow", i);
  }
  const rd = ["tinygrail-tools-portal", "tinygrail-tools-launcher"], nd = () => {
    rd.forEach((e) => {
      var t;
      (t = document.getElementById(e)) == null || t.classList.add("dark");
    });
  }, Ml = "tinygrail-tools-launcher", $l = () => {
    if (document.getElementById(Ml)) return;
    const e = Qa(), t = document.createElement("div");
    t.id = "tinygrail-tools-portal", t.className = "tinygrail-tools", t.dataset.site = e, zs(t), js(t);
    const r = document.createElement("div");
    r.id = Ml, r.className = "tinygrail-tools", r.dataset.site = e, td(t, r), nd(), Ns.createRoot(r).render(n(ws.StrictMode, { children: n(ed, {}) }));
  };
  window.self === window.top && (document.readyState === "loading" ? window.addEventListener("DOMContentLoaded", $l, { once: !0, capture: !0 }) : $l());
})();
