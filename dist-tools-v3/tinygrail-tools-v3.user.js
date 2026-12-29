// ==UserScript==
// @name         Tinygrail Magic 工具集
// @namespace
// @version      2.1.2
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
  var Nl = Object.defineProperty, _l = (e, t, r) => t in e ? Nl(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r, Bn = (e, t, r) => _l(e, typeof t != "symbol" ? t + "" : t, r), qt, W, Rn, Ze, qn, Hn, Pr, Jn, Tr, Or, Vr, Gn, wt = {}, Kn = [], kl = /acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i, Ht = Array.isArray;
  function Ge(e, t) {
    for (var r in t) e[r] = t[r];
    return e;
  }
  function Dr(e) {
    e && e.parentNode && e.parentNode.removeChild(e);
  }
  function yt(e, t, r) {
    var a, i, l, s = {};
    for (l in t) l == "key" ? a = t[l] : l == "ref" ? i = t[l] : s[l] = t[l];
    if (arguments.length > 2 && (s.children = arguments.length > 3 ? qt.call(arguments, 2) : r), typeof e == "function" && e.defaultProps != null) for (l in e.defaultProps) s[l] === void 0 && (s[l] = e.defaultProps[l]);
    return Jt(e, s, a, i, null);
  }
  function Jt(e, t, r, a, i) {
    var l = { type: e, props: t, key: r, ref: a, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: void 0, __v: i ?? ++Rn, __i: -1, __u: 0 };
    return i == null && W.vnode != null && W.vnode(l), l;
  }
  function K(e) {
    return e.children;
  }
  function Be(e, t) {
    this.props = e, this.context = t;
  }
  function lt(e, t) {
    if (t == null) return e.__ ? lt(e.__, e.__i + 1) : null;
    for (var r; t < e.__k.length; t++) if ((r = e.__k[t]) != null && r.__e != null) return r.__e;
    return typeof e.type == "function" ? lt(e) : null;
  }
  function Xn(e) {
    var t, r;
    if ((e = e.__) != null && e.__c != null) {
      for (e.__e = e.__c.base = null, t = 0; t < e.__k.length; t++) if ((r = e.__k[t]) != null && r.__e != null) {
        e.__e = e.__c.base = r.__e;
        break;
      }
      return Xn(e);
    }
  }
  function jr(e) {
    (!e.__d && (e.__d = !0) && Ze.push(e) && !Gt.__r++ || qn !== W.debounceRendering) && ((qn = W.debounceRendering) || Hn)(Gt);
  }
  function Gt() {
    var e, t, r, a, i, l, s, o;
    for (Ze.sort(Pr); e = Ze.shift(); ) e.__d && (t = Ze.length, a = void 0, l = (i = (r = e).__v).__e, s = [], o = [], r.__P && ((a = Ge({}, i)).__v = i.__v + 1, W.vnode && W.vnode(a), Fr(r.__P, a, i, r.__n, r.__P.namespaceURI, 32 & i.__u ? [l] : null, s, l ?? lt(i), !!(32 & i.__u), o), a.__v = i.__v, a.__.__k[a.__i] = a, ta(s, a, o), a.__e != l && Xn(a)), Ze.length > t && Ze.sort(Pr));
    Gt.__r = 0;
  }
  function Yn(e, t, r, a, i, l, s, o, c, d, h) {
    var u, m, p, w, g, _, v = a && a.__k || Kn, b = t.length;
    for (c = Il(r, t, v, c, b), u = 0; u < b; u++) (p = r.__k[u]) != null && (m = p.__i === -1 ? wt : v[p.__i] || wt, p.__i = u, _ = Fr(e, p, m, i, l, s, o, c, d, h), w = p.__e, p.ref && m.ref != p.ref && (m.ref && Ur(m.ref, null, p), h.push(p.ref, p.__c || w, p)), g == null && w != null && (g = w), 4 & p.__u || m.__k === p.__k ? c = Zn(p, c, e) : typeof p.type == "function" && _ !== void 0 ? c = _ : w && (c = w.nextSibling), p.__u &= -7);
    return r.__e = g, c;
  }
  function Il(e, t, r, a, i) {
    var l, s, o, c, d, h = r.length, u = h, m = 0;
    for (e.__k = new Array(i), l = 0; l < i; l++) (s = t[l]) != null && typeof s != "boolean" && typeof s != "function" ? (c = l + m, (s = e.__k[l] = typeof s == "string" || typeof s == "number" || typeof s == "bigint" || s.constructor == String ? Jt(null, s, null, null, null) : Ht(s) ? Jt(K, { children: s }, null, null, null) : s.constructor === void 0 && s.__b > 0 ? Jt(s.type, s.props, s.key, s.ref ? s.ref : null, s.__v) : s).__ = e, s.__b = e.__b + 1, o = null, (d = s.__i = Sl(s, r, c, u)) !== -1 && (u--, (o = r[d]) && (o.__u |= 2)), o == null || o.__v === null ? (d == -1 && m--, typeof s.type != "function" && (s.__u |= 4)) : d != c && (d == c - 1 ? m-- : d == c + 1 ? m++ : (d > c ? m-- : m++, s.__u |= 4))) : e.__k[l] = null;
    if (u) for (l = 0; l < h; l++) (o = r[l]) != null && (2 & o.__u) == 0 && (o.__e == a && (a = lt(o)), ra(o, o));
    return a;
  }
  function Zn(e, t, r) {
    var a, i;
    if (typeof e.type == "function") {
      for (a = e.__k, i = 0; a && i < a.length; i++) a[i] && (a[i].__ = e, t = Zn(a[i], t, r));
      return t;
    }
    e.__e != t && (t && e.type && !r.contains(t) && (t = lt(e)), r.insertBefore(e.__e, t || null), t = e.__e);
    do
      t = t && t.nextSibling;
    while (t != null && t.nodeType == 8);
    return t;
  }
  function Kt(e, t) {
    return t = t || [], e == null || typeof e == "boolean" || (Ht(e) ? e.some(function(r) {
      Kt(r, t);
    }) : t.push(e)), t;
  }
  function Sl(e, t, r, a) {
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
  function Qn(e, t, r) {
    t[0] == "-" ? e.setProperty(t, r ?? "") : e[t] = r == null ? "" : typeof r != "number" || kl.test(t) ? r : r + "px";
  }
  function Xt(e, t, r, a, i) {
    var l;
    e: if (t == "style") if (typeof r == "string") e.style.cssText = r;
    else {
      if (typeof a == "string" && (e.style.cssText = a = ""), a) for (t in a) r && t in r || Qn(e.style, t, "");
      if (r) for (t in r) a && r[t] === a[t] || Qn(e.style, t, r[t]);
    }
    else if (t[0] == "o" && t[1] == "n") l = t != (t = t.replace(Jn, "$1")), t = t.toLowerCase() in e || t == "onFocusOut" || t == "onFocusIn" ? t.toLowerCase().slice(2) : t.slice(2), e.l || (e.l = {}), e.l[t + l] = r, r ? a ? r.u = a.u : (r.u = Tr, e.addEventListener(t, l ? Vr : Or, l)) : e.removeEventListener(t, l ? Vr : Or, l);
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
  function ea(e) {
    return function(t) {
      if (this.l) {
        var r = this.l[t.type + e];
        if (t.t == null) t.t = Tr++;
        else if (t.t < r.u) return;
        return r(W.event ? W.event(t) : t);
      }
    };
  }
  function Fr(e, t, r, a, i, l, s, o, c, d) {
    var h, u, m, p, w, g, _, v, b, N, f, k, S, M, A, z, P, T = t.type;
    if (t.constructor !== void 0) return null;
    128 & r.__u && (c = !!(32 & r.__u), l = [o = t.__e = r.__e]), (h = W.__b) && h(t);
    e: if (typeof T == "function") try {
      if (v = t.props, b = "prototype" in T && T.prototype.render, N = (h = T.contextType) && a[h.__c], f = h ? N ? N.props.value : h.__ : a, r.__c ? _ = (u = t.__c = r.__c).__ = u.__E : (b ? t.__c = u = new T(v, f) : (t.__c = u = new Be(v, f), u.constructor = T, u.render = Al), N && N.sub(u), u.props = v, u.state || (u.state = {}), u.context = f, u.__n = a, m = u.__d = !0, u.__h = [], u._sb = []), b && u.__s == null && (u.__s = u.state), b && T.getDerivedStateFromProps != null && (u.__s == u.state && (u.__s = Ge({}, u.__s)), Ge(u.__s, T.getDerivedStateFromProps(v, u.__s))), p = u.props, w = u.state, u.__v = t, m) b && T.getDerivedStateFromProps == null && u.componentWillMount != null && u.componentWillMount(), b && u.componentDidMount != null && u.__h.push(u.componentDidMount);
      else {
        if (b && T.getDerivedStateFromProps == null && v !== p && u.componentWillReceiveProps != null && u.componentWillReceiveProps(v, f), !u.__e && (u.shouldComponentUpdate != null && u.shouldComponentUpdate(v, u.__s, f) === !1 || t.__v == r.__v)) {
          for (t.__v != r.__v && (u.props = v, u.state = u.__s, u.__d = !1), t.__e = r.__e, t.__k = r.__k, t.__k.some(function(U) {
            U && (U.__ = t);
          }), k = 0; k < u._sb.length; k++) u.__h.push(u._sb[k]);
          u._sb = [], u.__h.length && s.push(u);
          break e;
        }
        u.componentWillUpdate != null && u.componentWillUpdate(v, u.__s, f), b && u.componentDidUpdate != null && u.__h.push(function() {
          u.componentDidUpdate(p, w, g);
        });
      }
      if (u.context = f, u.props = v, u.__P = e, u.__e = !1, S = W.__r, M = 0, b) {
        for (u.state = u.__s, u.__d = !1, S && S(t), h = u.render(u.props, u.state, u.context), A = 0; A < u._sb.length; A++) u.__h.push(u._sb[A]);
        u._sb = [];
      } else do
        u.__d = !1, S && S(t), h = u.render(u.props, u.state, u.context), u.state = u.__s;
      while (u.__d && ++M < 25);
      u.state = u.__s, u.getChildContext != null && (a = Ge(Ge({}, a), u.getChildContext())), b && !m && u.getSnapshotBeforeUpdate != null && (g = u.getSnapshotBeforeUpdate(p, w)), o = Yn(e, Ht(z = h != null && h.type === K && h.key == null ? h.props.children : h) ? z : [z], t, r, a, i, l, s, o, c, d), u.base = t.__e, t.__u &= -161, u.__h.length && s.push(u), _ && (u.__E = u.__ = null);
    } catch (U) {
      if (t.__v = null, c || l != null) if (U.then) {
        for (t.__u |= c ? 160 : 128; o && o.nodeType == 8 && o.nextSibling; ) o = o.nextSibling;
        l[l.indexOf(o)] = null, t.__e = o;
      } else for (P = l.length; P--; ) Dr(l[P]);
      else t.__e = r.__e, t.__k = r.__k;
      W.__e(U, t, r);
    }
    else l == null && t.__v == r.__v ? (t.__k = r.__k, t.__e = r.__e) : o = t.__e = Cl(r.__e, t, r, a, i, l, s, c, d);
    return (h = W.diffed) && h(t), 128 & t.__u ? void 0 : o;
  }
  function ta(e, t, r) {
    for (var a = 0; a < r.length; a++) Ur(r[a], r[++a], r[++a]);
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
  function Cl(e, t, r, a, i, l, s, o, c) {
    var d, h, u, m, p, w, g, _ = r.props, v = t.props, b = t.type;
    if (b == "svg" ? i = "http://www.w3.org/2000/svg" : b == "math" ? i = "http://www.w3.org/1998/Math/MathML" : i || (i = "http://www.w3.org/1999/xhtml"), l != null) {
      for (d = 0; d < l.length; d++) if ((p = l[d]) && "setAttribute" in p == !!b && (b ? p.localName == b : p.nodeType == 3)) {
        e = p, l[d] = null;
        break;
      }
    }
    if (e == null) {
      if (b == null) return document.createTextNode(v);
      e = document.createElementNS(i, b, v.is && v), o && (W.__m && W.__m(t, l), o = !1), l = null;
    }
    if (b === null) _ === v || o && e.data === v || (e.data = v);
    else {
      if (l = l && qt.call(e.childNodes), _ = r.props || wt, !o && l != null) for (_ = {}, d = 0; d < e.attributes.length; d++) _[(p = e.attributes[d]).name] = p.value;
      for (d in _) if (p = _[d], d != "children") {
        if (d == "dangerouslySetInnerHTML") u = p;
        else if (!(d in v)) {
          if (d == "value" && "defaultValue" in v || d == "checked" && "defaultChecked" in v) continue;
          Xt(e, d, null, p, i);
        }
      }
      for (d in v) p = v[d], d == "children" ? m = p : d == "dangerouslySetInnerHTML" ? h = p : d == "value" ? w = p : d == "checked" ? g = p : o && typeof p != "function" || _[d] === p || Xt(e, d, p, _[d], i);
      if (h) o || u && (h.__html === u.__html || h.__html === e.innerHTML) || (e.innerHTML = h.__html), t.__k = [];
      else if (u && (e.innerHTML = ""), Yn(e, Ht(m) ? m : [m], t, r, a, b == "foreignObject" ? "http://www.w3.org/1999/xhtml" : i, l, s, l ? l[0] : r.__k && lt(r, 0), o, c), l != null) for (d = l.length; d--; ) Dr(l[d]);
      o || (d = "value", b == "progress" && w == null ? e.removeAttribute("value") : w !== void 0 && (w !== e[d] || b == "progress" && !w || b == "option" && w !== _[d]) && Xt(e, d, w, _[d], i), d = "checked", g !== void 0 && g !== e[d] && Xt(e, d, g, _[d], i));
    }
    return e;
  }
  function Ur(e, t, r) {
    try {
      if (typeof e == "function") {
        var a = typeof e.__u == "function";
        a && e.__u(), a && t == null || (e.__u = e(t));
      } else e.current = t;
    } catch (i) {
      W.__e(i, r);
    }
  }
  function ra(e, t, r) {
    var a, i;
    if (W.unmount && W.unmount(e), (a = e.ref) && (a.current && a.current !== e.__e || Ur(a, null, t)), (a = e.__c) != null) {
      if (a.componentWillUnmount) try {
        a.componentWillUnmount();
      } catch (l) {
        W.__e(l, t);
      }
      a.base = a.__P = null;
    }
    if (a = e.__k) for (i = 0; i < a.length; i++) a[i] && ra(a[i], t, r || typeof e.type != "function");
    r || Dr(e.__e), e.__c = e.__ = e.__e = void 0;
  }
  function Al(e, t, r) {
    return this.constructor(e, r);
  }
  function xt(e, t, r) {
    var a, i, l, s;
    t == document && (t = document.documentElement), W.__ && W.__(e, t), i = (a = typeof r == "function") ? null : r && r.__k || t.__k, l = [], s = [], Fr(t, e = (!a && r || t).__k = yt(K, null, [e]), i || wt, wt, t.namespaceURI, !a && r ? [r] : i ? null : t.firstChild ? qt.call(t.childNodes) : null, l, !a && r ? r : i ? i.__e : t.firstChild, a, s), ta(l, e, s);
  }
  function na(e, t) {
    xt(e, t, na);
  }
  function Wr(e, t) {
    var r = { __c: t = "__cC" + Gn++, __: e, Consumer: function(a, i) {
      return a.children(i);
    }, Provider: function(a) {
      var i, l;
      return this.getChildContext || (i = /* @__PURE__ */ new Set(), (l = {})[t] = this, this.getChildContext = function() {
        return l;
      }, this.componentWillUnmount = function() {
        i = null;
      }, this.shouldComponentUpdate = function(s) {
        this.props.value !== s.value && i.forEach(function(o) {
          o.__e = !0, jr(o);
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
  qt = Kn.slice, W = { __e: function(e, t, r, a) {
    for (var i, l, s; t = t.__; ) if ((i = t.__c) && !i.__) try {
      if ((l = i.constructor) && l.getDerivedStateFromError != null && (i.setState(l.getDerivedStateFromError(e)), s = i.__d), i.componentDidCatch != null && (i.componentDidCatch(e, a || {}), s = i.__d), s) return i.__E = i;
    } catch (o) {
      e = o;
    }
    throw e;
  } }, Rn = 0, Be.prototype.setState = function(e, t) {
    var r;
    r = this.__s != null && this.__s !== this.state ? this.__s : this.__s = Ge({}, this.state), typeof e == "function" && (e = e(Ge({}, r), this.props)), e && Ge(r, e), e != null && this.__v && (t && this._sb.push(t), jr(this));
  }, Be.prototype.forceUpdate = function(e) {
    this.__v && (this.__e = !0, e && this.__h.push(e), jr(this));
  }, Be.prototype.render = K, Ze = [], Hn = typeof Promise == "function" ? Promise.prototype.then.bind(Promise.resolve()) : setTimeout, Pr = function(e, t) {
    return e.__v.__b - t.__v.__b;
  }, Gt.__r = 0, Jn = /(PointerCapture)$|Capture$/i, Tr = 0, Or = ea(!1), Vr = ea(!0), Gn = 0;
  var Qe, ne, Br, aa, Nt = 0, ia = [], ie = W, la = ie.__b, sa = ie.__r, oa = ie.diffed, ca = ie.__c, da = ie.unmount, ua = ie.__;
  function _t(e, t) {
    ie.__h && ie.__h(ne, e, Nt || t), Nt = 0;
    var r = ne.__H || (ne.__H = { __: [], __h: [] });
    return e >= r.__.length && r.__.push({}), r.__[e];
  }
  function I(e) {
    return Nt = 1, Ml(ma, e);
  }
  function Ml(e, t, r) {
    var a = _t(Qe++, 2);
    if (a.t = e, !a.__c && (a.__ = [ma(void 0, t), function(o) {
      var c = a.__N ? a.__N[0] : a.__[0], d = a.t(c, o);
      c !== d && (a.__N = [d, a.__[1]], a.__c.setState({}));
    }], a.__c = ne, !ne.u)) {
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
            var p = m.__[0];
            m.__ = m.__N, m.__N = void 0, p !== m.__[0] && (u = !0);
          }
        }), l && l.call(this, o, c, d) || u;
      };
      ne.u = !0;
      var l = ne.shouldComponentUpdate, s = ne.componentWillUpdate;
      ne.componentWillUpdate = function(o, c, d) {
        if (this.__e) {
          var h = l;
          l = void 0, i(o, c, d), l = h;
        }
        s && s.call(this, o, c, d);
      }, ne.shouldComponentUpdate = i;
    }
    return a.__N || a.__;
  }
  function q(e, t) {
    var r = _t(Qe++, 3);
    !ie.__s && qr(r.__H, t) && (r.__ = e, r.i = t, ne.__H.__h.push(r));
  }
  function El(e, t) {
    var r = _t(Qe++, 4);
    !ie.__s && qr(r.__H, t) && (r.__ = e, r.i = t, ne.__h.push(r));
  }
  function ge(e) {
    return Nt = 5, le(function() {
      return { current: e };
    }, []);
  }
  function le(e, t) {
    var r = _t(Qe++, 7);
    return qr(r.__H, t) && (r.__ = e(), r.__H = t, r.__h = e), r.__;
  }
  function $l(e, t) {
    return Nt = 8, le(function() {
      return e;
    }, t);
  }
  function Yt(e) {
    var t = ne.context[e.__c], r = _t(Qe++, 9);
    return r.c = e, t ? (r.__ == null && (r.__ = !0, t.sub(ne)), t.props.value) : e.__;
  }
  function Ll() {
    for (var e; e = ia.shift(); ) if (e.__P && e.__H) try {
      e.__H.__h.forEach(Zt), e.__H.__h.forEach(Rr), e.__H.__h = [];
    } catch (t) {
      e.__H.__h = [], ie.__e(t, e.__v);
    }
  }
  ie.__b = function(e) {
    ne = null, la && la(e);
  }, ie.__ = function(e, t) {
    e && t.__k && t.__k.__m && (e.__m = t.__k.__m), ua && ua(e, t);
  }, ie.__r = function(e) {
    sa && sa(e), Qe = 0;
    var t = (ne = e.__c).__H;
    t && (Br === ne ? (t.__h = [], ne.__h = [], t.__.forEach(function(r) {
      r.__N && (r.__ = r.__N), r.i = r.__N = void 0;
    })) : (t.__h.forEach(Zt), t.__h.forEach(Rr), t.__h = [], Qe = 0)), Br = ne;
  }, ie.diffed = function(e) {
    oa && oa(e);
    var t = e.__c;
    t && t.__H && (t.__H.__h.length && (ia.push(t) !== 1 && aa === ie.requestAnimationFrame || ((aa = ie.requestAnimationFrame) || zl)(Ll)), t.__H.__.forEach(function(r) {
      r.i && (r.__H = r.i), r.i = void 0;
    })), Br = ne = null;
  }, ie.__c = function(e, t) {
    t.some(function(r) {
      try {
        r.__h.forEach(Zt), r.__h = r.__h.filter(function(a) {
          return !a.__ || Rr(a);
        });
      } catch (a) {
        t.some(function(i) {
          i.__h && (i.__h = []);
        }), t = [], ie.__e(a, r.__v);
      }
    }), ca && ca(e, t);
  }, ie.unmount = function(e) {
    da && da(e);
    var t, r = e.__c;
    r && r.__H && (r.__H.__.forEach(function(a) {
      try {
        Zt(a);
      } catch (i) {
        t = i;
      }
    }), r.__H = void 0, t && ie.__e(t, r.__v));
  };
  var ha = typeof requestAnimationFrame == "function";
  function zl(e) {
    var t, r = function() {
      clearTimeout(a), ha && cancelAnimationFrame(t), setTimeout(e);
    }, a = setTimeout(r, 100);
    ha && (t = requestAnimationFrame(r));
  }
  function Zt(e) {
    var t = ne, r = e.__c;
    typeof r == "function" && (e.__c = void 0, r()), ne = t;
  }
  function Rr(e) {
    var t = ne;
    e.__c = e.__(), ne = t;
  }
  function qr(e, t) {
    return !e || e.length !== t.length || t.some(function(r, a) {
      return r !== e[a];
    });
  }
  function ma(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Pl(e, t) {
    for (var r in t) e[r] = t[r];
    return e;
  }
  function fa(e, t) {
    for (var r in e) if (r !== "__source" && !(r in t)) return !0;
    for (var a in t) if (a !== "__source" && e[a] !== t[a]) return !0;
    return !1;
  }
  function pa(e, t) {
    this.props = e, this.context = t;
  }
  (pa.prototype = new Be()).isPureReactComponent = !0, pa.prototype.shouldComponentUpdate = function(e, t) {
    return fa(this.props, e) || fa(this.state, t);
  };
  var ga = W.__b;
  W.__b = function(e) {
    e.type && e.type.__f && e.ref && (e.props.ref = e.ref, e.ref = null), ga && ga(e);
  };
  var Tl = W.__e;
  W.__e = function(e, t, r, a) {
    if (e.then) {
      for (var i, l = t; l = l.__; ) if ((i = l.__c) && i.__c) return t.__e == null && (t.__e = r.__e, t.__k = r.__k), i.__c(e, t);
    }
    Tl(e, t, r, a);
  };
  var va = W.unmount;
  function ba(e, t, r) {
    return e && (e.__c && e.__c.__H && (e.__c.__H.__.forEach(function(a) {
      typeof a.__c == "function" && a.__c();
    }), e.__c.__H = null), (e = Pl({}, e)).__c != null && (e.__c.__P === r && (e.__c.__P = t), e.__c = null), e.__k = e.__k && e.__k.map(function(a) {
      return ba(a, t, r);
    })), e;
  }
  function wa(e, t, r) {
    return e && r && (e.__v = null, e.__k = e.__k && e.__k.map(function(a) {
      return wa(a, t, r);
    }), e.__c && e.__c.__P === t && (e.__e && r.appendChild(e.__e), e.__c.__e = !0, e.__c.__P = r)), e;
  }
  function Hr() {
    this.__u = 0, this.o = null, this.__b = null;
  }
  function ya(e) {
    var t = e.__.__c;
    return t && t.__a && t.__a(e);
  }
  function Qt() {
    this.i = null, this.l = null;
  }
  W.unmount = function(e) {
    var t = e.__c;
    t && t.__R && t.__R(), t && 32 & e.__u && (e.type = null), va && va(e);
  }, (Hr.prototype = new Be()).__c = function(e, t) {
    var r = t.__c, a = this;
    a.o == null && (a.o = []), a.o.push(r);
    var i = ya(a.__v), l = !1, s = function() {
      l || (l = !0, r.__R = null, i ? i(o) : o());
    };
    r.__R = s;
    var o = function() {
      if (!--a.__u) {
        if (a.state.__a) {
          var c = a.state.__a;
          a.__v.__k[0] = wa(c, c.__c.__P, c.__c.__O);
        }
        var d;
        for (a.setState({ __a: a.__b = null }); d = a.o.pop(); ) d.forceUpdate();
      }
    };
    a.__u++ || 32 & t.__u || a.setState({ __a: a.__b = a.__v.__k[0] }), e.then(s, s);
  }, Hr.prototype.componentWillUnmount = function() {
    this.o = [];
  }, Hr.prototype.render = function(e, t) {
    if (this.__b) {
      if (this.__v.__k) {
        var r = document.createElement("div"), a = this.__v.__k[0].__c;
        this.__v.__k[0] = ba(this.__b, r, a.__O = a.__P);
      }
      this.__b = null;
    }
    var i = t.__a && yt(K, null, e.fallback);
    return i && (i.__u &= -33), [yt(K, null, t.__a ? null : e.children), i];
  };
  var xa = function(e, t, r) {
    if (++r[1] === r[0] && e.l.delete(t), e.props.revealOrder && (e.props.revealOrder[0] !== "t" || !e.l.size)) for (r = e.i; r; ) {
      for (; r.length > 3; ) r.pop()();
      if (r[1] < r[0]) break;
      e.i = r = r[2];
    }
  };
  function Ol(e) {
    return this.getChildContext = function() {
      return e.context;
    }, e.children;
  }
  function Vl(e) {
    var t = this, r = e.h;
    t.componentWillUnmount = function() {
      xt(null, t.v), t.v = null, t.h = null;
    }, t.h && t.h !== r && t.componentWillUnmount(), t.v || (t.h = r, t.v = { nodeType: 1, parentNode: r, childNodes: [], contains: function() {
      return !0;
    }, appendChild: function(a) {
      this.childNodes.push(a), t.h.appendChild(a);
    }, insertBefore: function(a, i) {
      this.childNodes.push(a), t.h.insertBefore(a, i);
    }, removeChild: function(a) {
      this.childNodes.splice(this.childNodes.indexOf(a) >>> 1, 1), t.h.removeChild(a);
    } }), xt(yt(Ol, { context: t.context }, e.__v), t.v);
  }
  function Na(e, t) {
    var r = yt(Vl, { __v: e, h: t });
    return r.containerInfo = t, r;
  }
  (Qt.prototype = new Be()).__a = function(e) {
    var t = this, r = ya(t.__v), a = t.l.get(e);
    return a[0]++, function(i) {
      var l = function() {
        t.props.revealOrder ? (a.push(i), xa(t, e, a)) : i();
      };
      r ? r(l) : l();
    };
  }, Qt.prototype.render = function(e) {
    this.i = null, this.l = /* @__PURE__ */ new Map();
    var t = Kt(e.children);
    e.revealOrder && e.revealOrder[0] === "b" && t.reverse();
    for (var r = t.length; r--; ) this.l.set(t[r], this.i = [1, 0, this.i]);
    return e.children;
  }, Qt.prototype.componentDidUpdate = Qt.prototype.componentDidMount = function() {
    var e = this;
    this.l.forEach(function(t, r) {
      xa(e, r, t);
    });
  };
  var Dl = typeof Symbol < "u" && Symbol.for && Symbol.for("react.element") || 60103, jl = /^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/, Fl = /^on(Ani|Tra|Tou|BeforeInp|Compo)/, Ul = /[A-Z0-9]/g, Wl = typeof document < "u", Bl = function(e) {
    return (typeof Symbol < "u" && typeof Symbol() == "symbol" ? /fil|che|rad/ : /fil|che|ra/).test(e);
  };
  function Rl(e, t, r) {
    return t.__k == null && (t.textContent = ""), xt(e, t), e ? e.__c : null;
  }
  function ql(e, t, r) {
    return na(e, t), e ? e.__c : null;
  }
  Be.prototype.isReactComponent = {}, ["componentWillMount", "componentWillReceiveProps", "componentWillUpdate"].forEach(function(e) {
    Object.defineProperty(Be.prototype, e, { configurable: !0, get: function() {
      return this["UNSAFE_" + e];
    }, set: function(t) {
      Object.defineProperty(this, e, { configurable: !0, writable: !0, value: t });
    } });
  });
  var _a = W.event;
  function Hl() {
  }
  function Jl() {
    return this.cancelBubble;
  }
  function Gl() {
    return this.defaultPrevented;
  }
  W.event = function(e) {
    return _a && (e = _a(e)), e.persist = Hl, e.isPropagationStopped = Jl, e.isDefaultPrevented = Gl, e.nativeEvent = e;
  };
  var Kl = { enumerable: !1, configurable: !0, get: function() {
    return this.class;
  } }, ka = W.vnode;
  W.vnode = function(e) {
    typeof e.type == "string" && function(t) {
      var r = t.props, a = t.type, i = {}, l = a.indexOf("-") === -1;
      for (var s in r) {
        var o = r[s];
        if (!(s === "value" && "defaultValue" in r && o == null || Wl && s === "children" && a === "noscript" || s === "class" || s === "className")) {
          var c = s.toLowerCase();
          s === "defaultValue" && "value" in r && r.value == null ? s = "value" : s === "download" && o === !0 ? o = "" : c === "translate" && o === "no" ? o = !1 : c[0] === "o" && c[1] === "n" ? c === "ondoubleclick" ? s = "ondblclick" : c !== "onchange" || a !== "input" && a !== "textarea" || Bl(r.type) ? c === "onfocus" ? s = "onfocusin" : c === "onblur" ? s = "onfocusout" : Fl.test(s) && (s = c) : c = s = "oninput" : l && jl.test(s) ? s = s.replace(Ul, "-$&").toLowerCase() : o === null && (o = void 0), c === "oninput" && i[s = c] && (s = "oninputCapture"), i[s] = o;
        }
      }
      a == "select" && i.multiple && Array.isArray(i.value) && (i.value = Kt(r.children).forEach(function(d) {
        d.props.selected = i.value.indexOf(d.props.value) != -1;
      })), a == "select" && i.defaultValue != null && (i.value = Kt(r.children).forEach(function(d) {
        d.props.selected = i.multiple ? i.defaultValue.indexOf(d.props.value) != -1 : i.defaultValue == d.props.value;
      })), r.class && !r.className ? (i.class = r.class, Object.defineProperty(i, "className", Kl)) : (r.className && !r.class || r.class && r.className) && (i.class = i.className = r.className), t.props = i;
    }(e), e.$$typeof = Dl, ka && ka(e);
  };
  var Ia = W.__r;
  W.__r = function(e) {
    Ia && Ia(e), e.__c;
  };
  var Sa = W.diffed;
  W.diffed = function(e) {
    Sa && Sa(e);
    var t = e.props, r = e.__e;
    r != null && e.type === "textarea" && "value" in t && t.value !== r.value && (r.value = t.value == null ? "" : t.value);
  };
  function Xl(e) {
    return !!e.__k && (xt(null, e), !0);
  }
  var Yl = K, Zl = { StrictMode: Yl }, Ql = 0;
  function n(e, t, r, a, i, l) {
    t || (t = {});
    var s, o, c = t;
    if ("ref" in c) for (o in c = {}, t) o == "ref" ? s = t[o] : c[o] = t[o];
    var d = { type: e, props: c, key: r, ref: s, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: void 0, __v: --Ql, __i: -1, __u: 0, __source: i, __self: l };
    if (typeof e == "function" && (s = e.defaultProps)) for (o in s) c[o] === void 0 && (c[o] = s[o]);
    return W.vnode && W.vnode(d), d;
  }
  function Ca(e) {
    return { render: function(t) {
      Rl(t, e);
    }, unmount: function() {
      Xl(e);
    } };
  }
  function es(e, t) {
    return ql(t, e), Ca(e);
  }
  const ts = { createRoot: Ca, hydrateRoot: es };
  function Aa(e) {
    var t, r, a = "";
    if (typeof e == "string" || typeof e == "number") a += e;
    else if (typeof e == "object") if (Array.isArray(e)) {
      var i = e.length;
      for (t = 0; t < i; t++) e[t] && (r = Aa(e[t])) && (a && (a += " "), a += r);
    } else for (r in e) e[r] && (a && (a += " "), a += r);
    return a;
  }
  function rs() {
    for (var e, t, r = 0, a = "", i = arguments.length; r < i; r++) (e = arguments[r]) && (t = Aa(e)) && (a && (a += " "), a += t);
    return a;
  }
  const Ma = { "text-": "text-color", "bg-": "bg", "border-": "border", "ring-": "ring", "fill-": "fill", "stroke-": "stroke", "p-": "p", "px-": "px", "py-": "py", "pt-": "pt", "pr-": "pr", "pb-": "pb", "pl-": "pl", "m-": "m", "mx-": "mx", "my-": "my", "mt-": "mt", "mr-": "mr", "mb-": "mb", "ml-": "ml", "gap-x-": "gap-x", "gap-y-": "gap-y", "gap-": "gap", "w-": "w", "min-w-": "min-w", "max-w-": "max-w", "h-": "h", "min-h-": "min-h", "max-h-": "max-h", "size-": "size", "font-": "font", "leading-": "leading", "tracking-": "tracking", "whitespace-": "whitespace", "break-": "break", truncate: "truncate", "rounded-": "rounded", "inset-": "inset", "top-": "top", "right-": "right", "bottom-": "bottom", "left-": "left", "z-": "z", "opacity-": "opacity", "shadow-": "shadow", "flex-": "flex", "grid-cols-": "grid-cols", "col-span-": "col-span", "items-": "items", "justify-": "justify", "self-": "self", "place-": "place", "overflow-x-": "overflow-x", "overflow-y-": "overflow-y", "overflow-": "overflow", block: "display", inline: "display", flex: "display", grid: "display", hidden: "display", "inline-block": "display", "inline-flex": "display", contents: "display", transition: "transition", "duration-": "duration", "ease-": "ease", "animate-": "animate" }, ns = { block: "display", "inline-block": "display", inline: "display", flex: "display", "inline-flex": "display", grid: "display", "inline-grid": "display", hidden: "display", contents: "display", "list-item": "display", truncate: "truncate", "text-ellipsis": "text-overflow", "text-clip": "text-overflow", rounded: "rounded", shadow: "shadow", transition: "transition", static: "position", fixed: "position", absolute: "position", relative: "position", sticky: "position", visible: "visibility", invisible: "visibility", uppercase: "text-transform", lowercase: "text-transform", capitalize: "text-transform", "normal-case": "text-transform", italic: "font-style", "not-italic": "font-style", underline: "text-decoration", "line-through": "text-decoration", "no-underline": "text-decoration", "sr-only": "sr-only", "not-sr-only": "sr-only" }, as = /* @__PURE__ */ new Set(["xs", "sm", "base", "lg", "xl", "2xl", "3xl", "4xl", "5xl", "6xl", "7xl", "8xl", "9xl"]);
  function Ea(e) {
    const t = e.lastIndexOf(":"), r = t === -1 ? "" : e.slice(0, t + 1), a = t === -1 ? e : e.slice(t + 1), i = ns[a];
    if (i) return r + i;
    if (/^flex-(row|col)(-reverse)?$/.test(a)) return r + "flex-direction";
    if (/^flex-(wrap|wrap-reverse|nowrap)$/.test(a)) return r + "flex-wrap";
    if (/^text-(left|right|center|start|end|justify)$/.test(a)) return r + "text-align";
    if (/^border-(dashed|solid|dotted|none)$/.test(a)) return r + "border-style";
    if (/^border(-[trblxy])?(-[0-9]+)?$/.test(a)) return r + a.replace(/-[0-9]+$/, "") + "-width";
    if (/^ring-(\d+|\[\d.*px\])$/.test(a)) return r + "ring-width";
    if (a.startsWith("text-")) {
      const s = a.slice(5), o = s.split("/")[0];
      return as.has(o) || s.startsWith("[") ? r + "font-size" : r + "text-color";
    }
    const l = a.startsWith("-") ? a.slice(1) : a;
    for (const s in Ma) if ((s.length < 2 || s.endsWith("-")) && l.startsWith(s)) return r + Ma[s];
    return null;
  }
  function is(...e) {
    const t = [];
    for (const i of e) if (i) for (const l of i.split(/\s+/)) l && t.push(l);
    const r = /* @__PURE__ */ new Map();
    t.forEach((i, l) => {
      const s = Ea(i);
      s !== null && r.set(s, l);
    });
    const a = [];
    return t.forEach((i, l) => {
      const s = Ea(i);
      (s === null || r.get(s) === l) && a.push(i);
    }), a.join(" ");
  }
  const ls = 3200, $a = 4;
  let ss = 0, Pe = [];
  const Jr = /* @__PURE__ */ new Set();
  function La() {
    Jr.forEach((e) => e());
  }
  function er(e, t) {
    const r = ss += 1;
    return Pe = [...Pe, { id: r, type: e, message: t, createdAt: Date.now() }], Pe.length > $a && (Pe = Pe.slice(Pe.length - $a)), La(), window.setTimeout(() => Gr(r), ls), r;
  }
  function Gr(e) {
    const t = Pe.filter((r) => r.id !== e);
    t.length !== Pe.length && (Pe = t, La());
  }
  const kt = (e) => er("default", e);
  kt.success = (e) => er("success", e), kt.error = (e) => er("error", e), kt.info = (e) => er("info", e), kt.dismiss = Gr;
  const re = kt, os = { position: "fixed", top: 16, right: 16, zIndex: 2147483300, display: "flex", flexDirection: "column", gap: 8, pointerEvents: "none" }, cs = { default: { border: "#374151", bg: "#111827", color: "#e5e7eb" }, success: { border: "#065f46", bg: "#064e3b", color: "#d1fae5" }, error: { border: "#7f1d1d", bg: "#450a0a", color: "#fecaca" }, info: { border: "#1e3a8a", bg: "#172554", color: "#dbeafe" } };
  function ds({ item: e, onClose: t }) {
    const r = cs[e.type];
    return n("div", { role: "status", onClick: () => t(e.id), style: { pointerEvents: "auto", cursor: "pointer", maxWidth: 360, padding: "10px 14px", borderRadius: 10, border: `1px solid ${r.border}`, background: r.bg, color: r.color, fontSize: 13, lineHeight: 1.45, boxShadow: "0 8px 24px rgba(0, 0, 0, 0.45)", wordBreak: "break-word" }, children: e.message });
  }
  function us() {
    const [, e] = I(0);
    return q(() => {
      const t = () => e((r) => r + 1);
      return Jr.add(t), () => {
        Jr.delete(t);
      };
    }, []), Pe.length === 0 ? null : n("div", { style: os, children: Pe.map((t) => n(ds, { item: t, onClose: Gr }, t.id)) });
  }
  const za = "https://tinygrail.mange.cn";
  function H(...e) {
    return is(rs(e));
  }
  function he(e) {
    return !e.includes("&") && !e.includes("<") ? e : new DOMParser().parseFromString(e, "text/html").documentElement.textContent || e;
  }
  function Q(e, t) {
    let r = e, a = "";
    t != null && t.useWUnit && (Math.abs(e) >= 1e8 ? (r = e / 1e8, a = "e") : Math.abs(e) >= 1e4 && (r = e / 1e4, a = "w"));
    const i = Number.isInteger(r), l = t?.maximumFractionDigits ?? (i ? 0 : 2), s = 0, o = t?.round && !i;
    return r.toLocaleString("en-US", { maximumFractionDigits: l, minimumFractionDigits: s, useGrouping: !0, ...o ? { roundingMode: "halfExpand" } : {} }) + a;
  }
  function $(e, t) {
    return Q(e, { maximumFractionDigits: 2, useWUnit: t });
  }
  function Pa(e, t = "small") {
    const r = { large: { cdnSuffix: "!w480" }, medium: { cdnSuffix: "!w240" }, small: { cdnSuffix: "!w120" } }[t];
    return e ? e.startsWith("https://tinygrail.oss-cn-hangzhou.aliyuncs.com/") ? `${za}${e.slice(46)}${r.cdnSuffix}` : e.startsWith("/avatar") ? `${za}${e}${r.cdnSuffix}` : e.replace("http://", "//") : "//lain.bgm.tv/pic/user/l/icon.jpg";
  }
  function et(e, t = "full", r = !1) {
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
  function se(e) {
    re.error(e);
  }
  function hs(e) {
    return encodeURIComponent(e);
  }
  let tr = null;
  const ms = (e) => {
    tr = e;
  }, Ta = Wr({ open: !1, setOpen: () => {
  } });
  function It({ open: e, defaultOpen: t = !1, onOpenChange: r, children: a }) {
    const [i, l] = I(t), s = e !== void 0, o = s ? e : i, c = $l((d) => {
      s || l(d), r?.(d);
    }, [s, r]);
    return n(Ta.Provider, { value: { open: o, setOpen: c }, children: a });
  }
  const Oa = () => Yt(Ta);
  function fs({ onClick: e, ...t }) {
    const { setOpen: r } = Oa();
    return n("button", { type: "button", "data-slot": "dialog-close", onClick: (a) => {
      e?.(a), a.defaultPrevented || r(!1);
    }, ...t });
  }
  function ps({ className: e, ...t }) {
    return n("div", { "data-slot": "dialog-overlay", "data-state": "open", className: H("animate-in fade-in-0 fixed inset-0 z-50 bg-black/50", e), ...t });
  }
  const Va = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';
  function St({ container: e, className: t, children: r, hideCloseButton: a = !1, onPointerDownOutside: i, onInteractOutside: l, ...s }) {
    const { open: o, setOpen: c } = Oa(), d = ge(null), h = ge(null);
    if (q(() => {
      if (!o) return;
      const m = (p) => {
        if (!(tr != null && tr.querySelector('[data-slot="select-content"]'))) {
          if (p.key === "Tab" && d.current) {
            const w = Array.from(d.current.querySelectorAll(Va)).filter((v) => !v.matches(":disabled") && v.tabIndex >= 0 && v.getClientRects().length), g = w[0] ?? d.current, _ = w[w.length - 1] ?? g;
            (!d.current.contains(document.activeElement) || document.activeElement === (p.shiftKey ? g : _)) && (p.preventDefault(), (p.shiftKey ? _ : g).focus());
          }
          p.key === "Escape" && (p.stopPropagation(), c(!1));
        }
      };
      return document.addEventListener("keydown", m, !0), () => document.removeEventListener("keydown", m, !0);
    }, [o, c]), q(() => {
      if (!o) return;
      h.current = document.activeElement;
      const { overflow: m } = document.body.style;
      document.body.style.overflow = "hidden";
      const p = window.setTimeout(() => {
        const w = d.current;
        w && (w.querySelector(Va) ?? w).focus({ preventScroll: !0 });
      }, 0);
      return () => {
        var w, g;
        window.clearTimeout(p), document.body.style.overflow = m, (g = (w = h.current) == null ? void 0 : w.focus) == null || g.call(w, { preventScroll: !0 });
      };
    }, [o]), !o) return null;
    const u = e ?? tr ?? document.body;
    return Na(n(K, { children: [n(ps, { onClick: () => c(!1) }), n("div", { ref: d, role: "dialog", "aria-modal": "true", tabIndex: -1, "data-slot": "dialog-content", "data-state": "open", className: H("bg-background animate-in fade-in-0 zoom-in-95 fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border p-6 shadow-lg outline-none duration-200 sm:max-w-lg", t), ...s, children: [r, !a && n(fs, { "aria-label": "关闭", className: "ring-offset-background focus:ring-ring absolute top-4 right-4 cursor-pointer rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", children: [n("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [n("path", { d: "M18 6 6 18" }), n("path", { d: "m6 6 12 12" })] }), n("span", { className: "sr-only", children: "关闭" })] })] })] }), u);
  }
  function gs({ className: e, ...t }) {
    return n("h2", { "data-slot": "dialog-title", className: H("text-lg leading-none font-semibold", e), ...t });
  }
  function vs({ className: e, ...t }) {
    return n("p", { "data-slot": "dialog-description", className: H("text-muted-foreground text-sm", e), ...t });
  }
  let Da = null;
  const bs = (e) => {
    Da = e;
  }, ja = Wr(null);
  function rr() {
    const e = Yt(ja);
    if (!e) throw new Error("Select 子组件必须放在 <Select> 内");
    return e;
  }
  function ws({ value: e, defaultValue: t, onValueChange: r, disabled: a, children: i }) {
    const l = e !== void 0, [s, o] = I(t), [c, d] = I(!1), [h, u] = I([]), m = ge(null), p = l ? e : s, w = (v) => {
      l || o(v), r?.(v);
    }, g = (v) => {
      u((b) => {
        const N = b.findIndex((k) => k.value === v.value);
        if (N === -1) return [...b, v];
        if (b[N].label === v.label) return b;
        const f = [...b];
        return f[N] = v, f;
      });
    }, _ = (v) => {
      u((b) => b.filter((N) => N.value !== v));
    };
    return n(ja.Provider, { value: { value: p, setValue: w, open: c, setOpen: d, options: h, registerOption: g, unregisterOption: _, triggerRef: m }, children: n("div", { "data-slot": "select", "data-disabled": a || void 0, children: i }) });
  }
  function ys({ className: e, placeholder: t, ...r }) {
    const { value: a, options: i } = rr(), l = i.find((s) => s.value === a);
    return n("span", { "data-slot": "select-value", className: H("line-clamp-1", e), ...r, children: l ? l.label : t ?? a ?? "" });
  }
  function xs({ className: e, size: t = "default", children: r, onClick: a, disabled: i, ...l }) {
    const { open: s, setOpen: o, triggerRef: c } = rr();
    return n("button", { ref: c, type: "button", role: "combobox", "aria-expanded": s, "aria-haspopup": "listbox", "data-slot": "select-trigger", "data-size": t, "data-state": s ? "open" : "closed", disabled: i, onClick: (d) => {
      a?.(d), d.defaultPrevented || o(!s);
    }, className: H("border-input data-[placeholder]:text-muted-foreground [&_svg:not([class*='text-'])]:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 dark:hover:bg-input/50 flex w-fit items-center justify-between gap-2 rounded-md border bg-transparent px-3 py-2 text-sm whitespace-nowrap shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 data-[size=default]:h-9 data-[size=sm]:h-8 data-[size=xs]:h-7 *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-2 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", e), ...l, children: [r, n("svg", { className: "size-4 opacity-50", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: n("path", { d: "m6 9 6 6 6-6" }) })] });
  }
  function Ns({ className: e, children: t, container: r, ...a }) {
    const { open: i, setOpen: l, triggerRef: s } = rr(), o = ge(null), [c, d] = I(null);
    if (El(() => {
      if (!i) return;
      const u = s.current;
      if (!u) return;
      const m = u.getBoundingClientRect();
      d({ top: m.bottom + 4, left: m.left, minWidth: m.width });
    }, [i, s]), q(() => {
      if (!i) return;
      const u = (p) => {
        var w, g;
        const _ = p.target;
        (w = o.current) != null && w.contains(_) || (g = s.current) != null && g.contains(_) || l(!1);
      }, m = (p) => {
        p.key === "Escape" && l(!1);
      };
      return document.addEventListener("mousedown", u), document.addEventListener("keydown", m), () => {
        document.removeEventListener("mousedown", u), document.removeEventListener("keydown", m);
      };
    }, [i, l, s]), !i || !c) return null;
    const h = r ?? Da ?? document.body;
    return Na(n("div", { ref: o, role: "listbox", "data-slot": "select-content", "data-state": "open", style: { position: "fixed", top: c.top, left: c.left, minWidth: c.minWidth }, className: H("bg-popover text-popover-foreground animate-in fade-in-0 zoom-in-95 relative z-50 max-h-72 min-w-[8rem] origin-top overflow-x-hidden overflow-y-auto rounded-md border p-1 shadow-md", e), ...a, children: t }), h);
  }
  function Kr({ className: e, children: t, value: r, disabled: a, onClick: i, ...l }) {
    const { value: s, setValue: o, setOpen: c, registerOption: d, unregisterOption: h } = rr(), u = s === r;
    return q(() => (d({ value: r, label: t }), () => h(r)), [r, t]), n("div", { role: "option", "aria-selected": u, "data-slot": "select-item", "data-disabled": a || void 0, "data-state": u ? "checked" : "unchecked", onClick: (m) => {
      i?.(m), !(m.defaultPrevented || a) && (o(r), c(!1));
    }, className: H("focus:bg-accent focus:text-accent-foreground [&_svg:not([class*='text-'])]:text-muted-foreground relative flex w-full cursor-default items-center gap-2 rounded-sm py-1.5 pr-8 pl-2 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", !a && "hover:bg-accent hover:text-accent-foreground", e), ...l, children: [n("span", { className: "absolute right-2 flex size-3.5 items-center justify-center", children: u && n("svg", { className: "size-4", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: n("path", { d: "M20 6 9 17l-5-5" }) }) }), n("span", { children: t })] });
  }
  const _s = /* @__PURE__ */ new Set(["bgm.tv", "www.bgm.tv", "bangumi.tv", "www.bangumi.tv"]);
  function ks(e) {
    const t = String(e || "").trim().toLowerCase().replace(/:\d+$/, "");
    return _s.has(t) ? "bangumi" : "tinygrail";
  }
  function Fa() {
    return typeof location < "u" ? ks(location.hostname) : "tinygrail";
  }
  const Ua = () => Fa() === "bangumi", Wa = "未检测到小圣杯授权：请在 Bangumi 超展开页右侧点击「授权登录」完成登录后刷新页面", Is = "tinygrail:access-token";
  function nr() {
    try {
      return localStorage.getItem(Is);
    } catch {
      throw new Error("无法读取登录状态，请刷新页面");
    }
  }
  const Ss = (e) => {
    if (!e) return "";
    const t = new URLSearchParams();
    Object.entries(e).forEach(([a, i]) => {
      i != null && (Array.isArray(i) ? i.forEach((l) => t.append(`${a}[]`, String(l))) : t.append(a, String(i)));
    });
    const r = t.toString();
    return r ? `?${r}` : "";
  }, Ba = (e) => /^https?:\/\//i.test(e);
  class Cs {
    constructor(t, r = 1e4) {
      Bn(this, "session"), Bn(this, "invalid", !1), this.baseURL = t, this.timeout = r;
    }
    checkSession(t, r) {
      if (this.invalid || t !== nr() || this.session && (t !== this.session.token || r !== void 0 && r !== this.session.id)) throw this.invalid = !0, new Error("登录账号或凭据已变化，操作已停止，请刷新页面");
    }
    async verifyAccount() {
      var t;
      const r = nr();
      if (!r && Ua()) throw new Error(Wa);
      const a = await this.get("/chara/user/assets"), i = (t = a?.Value) == null ? void 0 : t.Id;
      if (a?.State !== 0 || !Number.isSafeInteger(i) || i <= 0) throw new Error(Ua() ? Wa : "无法核实当前账号，请登录后刷新页面");
      return this.checkSession(r, i), this.session ?? (this.session = { id: i, token: r }), i;
    }
    assertAccount(t) {
      var r;
      if (this.checkSession(nr()), ((r = this.session) == null ? void 0 : r.id) !== t) throw new Error("账号不匹配，已停止操作，请刷新页面");
    }
    buildUrl(t, r) {
      return `${Ba(t) ? t : `${this.baseURL.replace(/\/+$/, "")}/${t.replace(/^\/+/, "")}`}${Ss(r)}`;
    }
    shouldSendToken(t) {
      if (!Ba(t)) return !0;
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
      const u = this.shouldSendToken(r), m = u ? nr() : null;
      if (u && t !== "GET" && r !== "/chara/list" && r !== "/chara/auction/list") {
        if (!this.session) throw new Error("尚未核实登录账号，请刷新页面");
        await this.verifyAccount();
      }
      u && this.checkSession(m), (i = a.beforeSend) == null || i.call(a), m && (h["x-access-token"] = m);
      const p = new AbortController(), w = () => p.abort(), g = window.setTimeout(w, a.timeout ?? this.timeout);
      (l = a.signal) != null && l.aborted ? w() : (s = a.signal) == null || s.addEventListener("abort", w);
      try {
        const _ = await fetch(this.buildUrl(r, a.params), { method: t, credentials: "include", cache: r === "/chara/user/assets" ? "no-store" : void 0, headers: h, body: a.body === void 0 ? void 0 : d || typeof a.body == "string" ? a.body : JSON.stringify(a.body), signal: p.signal });
        if (!_.ok) {
          let N = "";
          try {
            const f = await _.json();
            N = f?.Message ?? f?.message ?? "";
          } catch {
          }
          throw new Error(`请求失败：${_.status} ${N}`.trim());
        }
        const v = await _.text(), b = v ? JSON.parse(v) : null;
        if (u) {
          const N = r === "/chara/user/assets" && b?.State === 0 ? (o = b.Value) == null ? void 0 : o.Id : void 0;
          this.checkSession(m, N);
        }
        return b;
      } catch (_) {
        if (_ instanceof Error) {
          if (_.name === "AbortError") throw new Error("请求超时，请稍后重试");
          if (this.invalid || _.message.startsWith("请求失败")) throw _;
        }
        throw new Error("网络连接异常，请检查网络设置");
      } finally {
        window.clearTimeout(g), (c = a.signal) == null || c.removeEventListener("abort", w);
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
  const ee = new Cs("https://tinygrail.com/api");
  async function Ra(e, t) {
    try {
      return await ee.get(`/chara/${e}`, void 0, { signal: t });
    } catch (r) {
      throw r;
    }
  }
  async function As(e, t) {
    try {
      return await ee.get(`/chara/temple/${e}`, void 0, { signal: t });
    } catch (r) {
      throw r;
    }
  }
  function Ms(e, t) {
    return ee.post("/chara/list", e, { signal: t });
  }
  async function Es(e) {
    try {
      return await ee.get(`/chara/search/character?keyword=${e}`);
    } catch (t) {
      throw t;
    }
  }
  async function ar(e, t) {
    try {
      return await ee.get(`/chara/depth/${e}`, void 0, { signal: t });
    } catch (r) {
      throw r;
    }
  }
  async function qa(e = 1, t = 12, r) {
    e = Math.max(e, 1), t = Math.max(t, 1);
    try {
      return await ee.get(`/chara/recent/${e}/${t}`, void 0, r);
    } catch (a) {
      throw a;
    }
  }
  async function Xr(e, t) {
    try {
      return await ee.get(`/chara/user/assets${e ? `/${e}` : ""}`, void 0, { signal: t });
    } catch (r) {
      throw r;
    }
  }
  async function $s(e, t, r) {
    try {
      return await ee.get(`/chara/user/${e}/${t}/false`, void 0, { signal: r });
    } catch (a) {
      throw a;
    }
  }
  async function Ls(e) {
    try {
      return await ee.get(`/chara/user/${e}/tinygrail/false`);
    } catch (t) {
      throw t;
    }
  }
  async function Ha(e, t = 1, r = 10, a, i) {
    t = Math.max(t, 1);
    try {
      const l = `/chara/user/temple/${e}/${t}/${r}${a ? `?keyword=${a}` : ""}`;
      return await ee.get(l, void 0, { signal: i });
    } catch (l) {
      throw l;
    }
  }
  async function Ct(e, t) {
    try {
      return await ee.get(`/chara/user/${e}`, void 0, { signal: t });
    } catch (r) {
      throw r;
    }
  }
  async function Yr(e, t, r, a, i) {
    try {
      const l = `/chara/bid/${e}/${t}/${r}${a ? "/true" : ""}`;
      return await ee.post(l, void 0, { beforeSend: i });
    } catch (l) {
      throw l;
    }
  }
  async function zs(e, t, r, a, i) {
    try {
      const l = `/chara/ask/${e}/${t}/${r}${a ? "/true" : ""}`;
      return await ee.post(l, void 0, { beforeSend: i });
    } catch (l) {
      throw l;
    }
  }
  async function Ja(e, t) {
    try {
      const r = `/chara/bid/cancel/${e}`;
      return await ee.post(r, void 0, { beforeSend: t });
    } catch (r) {
      throw r;
    }
  }
  async function Ps(e, t) {
    try {
      const r = `/chara/ask/cancel/${e}`;
      return await ee.post(r, void 0, { beforeSend: t });
    } catch (r) {
      throw r;
    }
  }
  async function Ga(e, t, r) {
    try {
      const a = `/chara/auction/${e}/${r}/${t}`;
      return await ee.post(a);
    } catch (a) {
      throw a;
    }
  }
  async function Ts(e) {
    try {
      return await ee.post("/chara/auction/list", e);
    } catch (t) {
      throw t;
    }
  }
  async function Os(e = 1, t = 10) {
    e = Math.max(1, e), t = Math.max(1, t);
    try {
      return await ee.get(`/chara/user/balance/${e}/${t}`);
    } catch (r) {
      throw r;
    }
  }
  async function Vs(e = 1, t = 10, r) {
    e = Math.max(1, e), t = Math.max(1, t);
    try {
      return await ee.get(`/chara/user/auction/${e}/${t}`, void 0, { signal: r });
    } catch (a) {
      throw a;
    }
  }
  async function Ka(e = 1, t = 10, r) {
    e = Math.max(1, e), t = Math.max(1, t);
    try {
      return await ee.get(`/chara/bids/0/${e}/${t}`, void 0, { signal: r });
    } catch (a) {
      throw a;
    }
  }
  async function Ds(e = 200, t) {
    var r, a;
    const i = await Ka(1, e, t);
    if (i.State !== 0) return { State: i.State, Value: [], Message: i.Message };
    const { TotalPages: l, TotalItems: s } = i.Value;
    if (!Number.isInteger(l) || l < 0 || l > 100) throw new Error("买单页数异常或超过 100 页，未更新统计");
    const o = [...i.Value.Items];
    for (let c = 2; c <= l; c += 5) {
      t?.throwIfAborted();
      const d = await Promise.all(Array.from({ length: Math.min(5, l - c + 1) }, (h, u) => Ka(c + u, e, t)));
      for (const h of d) {
        if (h.State !== 0 || !((a = (r = h.Value) == null ? void 0 : r.Items) != null && a.length)) throw new Error(h.Message || "买单列表读取不完整，请重新统计");
        if (h.Value.TotalPages !== l || h.Value.TotalItems !== s) throw new Error("统计期间买单列表发生变化，请重新统计");
        o.push(...h.Value.Items);
      }
    }
    if (o.length !== s) throw new Error("买单数量与分页结果不符，请重新统计");
    return { State: 0, Value: Array.from(new Map(o.map((c) => [c.CharacterId, c])).values()) };
  }
  function At({ value: e, minValue: t, maxValue: r, step: a = 1, isDisabled: i, className: l, "aria-label": s = "number", onChange: o, ref: c }) {
    const [d, h] = I(String(e ?? ""));
    q(() => {
      const v = Number(d);
      d !== "" && Number.isFinite(v) && v === e || h(e == null ? "" : String(e));
    }, [e]);
    const u = (v) => {
      let b = v;
      return t !== void 0 && (b = Math.max(t, b)), r !== void 0 && (b = Math.min(r, b)), b;
    }, m = (v) => {
      const b = u(v);
      h(String(b)), o?.(b);
    }, p = (v) => {
      if (h(v), v === "" || v === "-" || v === ".") return;
      const b = Number(v);
      Number.isFinite(b) && o?.(u(b));
    }, w = (v) => {
      const b = Number(d), N = d === "" || !Number.isFinite(b) ? 0 : b;
      m(N + v);
    }, g = t !== void 0 && Number(d) <= t, _ = r !== void 0 && Number(d) >= r;
    return n("div", { className: "*:not-first:mt-2", children: n("div", { ref: c, className: H("border-input focus-within:border-ring focus-within:ring-ring/50 relative inline-flex h-8 w-full items-center overflow-hidden rounded-md border text-sm whitespace-nowrap shadow-xs transition-[color,box-shadow] outline-none focus-within:ring-[3px]", i && "pointer-events-none opacity-50", l), children: [n("input", { type: "text", inputMode: "decimal", "aria-label": s, disabled: i, value: d, onChange: (v) => p(v.target.value), onBlur: () => {
      d === "" || !Number.isFinite(Number(d)) ? m(t ?? 0) : m(Number(d));
    }, className: "bg-background text-foreground min-w-0 w-full grow px-2 py-1.5 text-center text-base tabular-nums outline-none" }), n("div", { className: "flex h-[calc(100%+2px)] flex-col", children: [n("button", { type: "button", tabIndex: -1, "aria-label": "增加", disabled: i || _, onClick: () => w(a), className: "border-input bg-background text-muted-foreground/80 hover:bg-accent hover:text-foreground -me-px flex h-1/2 w-6 flex-1 items-center justify-center border text-sm transition-[color,box-shadow] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50", children: n("svg", { width: "12", height: "12", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: n("path", { d: "m18 15-6-6-6 6" }) }) }), n("button", { type: "button", tabIndex: -1, "aria-label": "减少", disabled: i || g, onClick: () => w(-a), className: "border-input bg-background text-muted-foreground/80 hover:bg-accent hover:text-foreground -me-px -mt-px flex h-1/2 w-6 flex-1 items-center justify-center border text-sm transition-[color,box-shadow] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50", children: n("svg", { width: "12", height: "12", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: n("path", { d: "m6 9 6 6 6-6" }) }) })] })] }) });
  }
  const Zr = Wr({ loaded: !1, markLoaded: () => {
  } });
  function Xa({ className: e, ...t }) {
    const [r, a] = I(!1), i = () => a(!0);
    return n(Zr.Provider, { value: { loaded: r, markLoaded: i }, children: n("span", { "data-slot": "avatar", className: H("relative flex size-8 shrink-0 overflow-hidden rounded-full", e), ...t }) });
  }
  function Ya({ className: e, src: t, onError: r, onLoad: a, ...i }) {
    const { loaded: l, markLoaded: s } = Yt(Zr);
    return q(() => {
      if (!t) return;
      const o = new window.Image();
      return o.src = String(t), o.onload = () => s(), o.onerror = () => {
      }, () => {
        o.onload = null, o.onerror = null;
      };
    }, [t]), l ? n("img", { "data-slot": "avatar-image", src: t, className: H("aspect-square size-full", e), onLoad: (o) => {
      s(), a?.(o);
    }, onError: r, ...i }) : null;
  }
  function Za({ className: e, children: t, ...r }) {
    const { loaded: a } = Yt(Zr);
    return a ? null : n("span", { "data-slot": "avatar-fallback", className: H("bg-muted flex size-full items-center justify-center rounded-full", e), ...r, children: t });
  }
  const js = "inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive transition-[color,box-shadow] overflow-hidden", Fs = { default: "border-transparent bg-primary text-primary-foreground [a&]:hover:bg-primary/90", secondary: "border-transparent bg-secondary text-secondary-foreground [a&]:hover:bg-secondary/90", destructive: "border-transparent bg-destructive text-white [a&]:hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/70", outline: "text-foreground [a&]:hover:bg-accent [a&]:hover:text-accent-foreground" };
  function Us({ className: e, variant: t = "default", ...r }) {
    return n("span", { "data-slot": "badge", className: H(js, Fs[t], e), ...r });
  }
  function Qa({ level: e, zeroCount: t, title: r }) {
    return n(Us, { variant: "secondary", className: H("bg-yellow-500 dark:bg-yellow-600 text-white font-bold font-mono px-1 py-0 rounded-sm scale-75", { "bg-slate-400 dark:bg-slate-600": e === 0, "bg-lime-500 dark:bg-lime-600": e === 1, "bg-green-500 dark:bg-green-600": e === 2, "bg-emerald-500 dark:bg-emerald-600": e === 3, "bg-teal-500 dark:bg-teal-600": e === 4, "bg-cyan-500 dark:bg-cyan-600": e === 5, "bg-sky-500 dark:bg-sky-600": e === 6, "bg-blue-500 dark:bg-blue-600": e === 7, "bg-indigo-500 dark:bg-indigo-600": e === 8, "bg-violet-500 dark:bg-violet-600": e === 9, "bg-purple-500 dark:bg-purple-600": e === 10, "bg-fuchsia-500 dark:bg-fuchsia-600": e === 11, "bg-pink-500 dark:bg-pink-600": e === 12, "bg-rose-500 dark:bg-rose-600": e === 13, "bg-orange-500 dark:bg-orange-600": e === 14, "bg-amber-500 dark:bg-amber-600": e === 15 }), title: r || "等级", children: e <= 0 && t && t > 0 ? `ST${t}` : `Lv${e}` });
  }
  const Ws = "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive", Bs = { default: "bg-primary text-primary-foreground shadow-xs hover:bg-primary/90", destructive: "bg-destructive text-white shadow-xs hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60", outline: "border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50", secondary: "bg-secondary text-secondary-foreground shadow-xs hover:bg-secondary/80", ghost: "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50", link: "text-primary underline-offset-4 hover:underline" }, Rs = { default: "h-9 px-4 py-2 has-[>svg]:px-3", sm: "h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5", lg: "h-10 rounded-md px-6 has-[>svg]:px-4", icon: "size-9" }, qs = ({ variant: e = "default", size: t = "default", className: r } = {}) => H(Ws, Bs[e], Rs[t], r);
  function D({ className: e, variant: t = "default", size: r = "default", ...a }) {
    return n("button", { "data-slot": "button", className: H("cursor-pointer", qs({ variant: t, size: r, className: e })), ...a });
  }
  function me({ className: e, type: t, ...r }) {
    return n("input", { type: t, "data-slot": "input", className: H("file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input flex h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]", "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive", e), ...r });
  }
  function ve({ className: e, ...t }) {
    return n("label", { "data-slot": "label", className: H("flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50", e), ...t });
  }
  function Hs({ className: e, checked: t, defaultChecked: r = !1, onCheckedChange: a, disabled: i, onClick: l, ...s }) {
    const o = t !== void 0, [c, d] = I(r), h = o ? t : c, u = () => {
      const m = !h;
      o || d(m), a?.(m);
    };
    return n("button", { type: "button", role: "switch", "aria-checked": h, "data-slot": "switch", "data-state": h ? "checked" : "unchecked", disabled: i, onClick: (m) => {
      l?.(m), m.defaultPrevented || u();
    }, className: H("peer data-[state=checked]:bg-primary data-[state=unchecked]:bg-input focus-visible:border-ring focus-visible:ring-ring/50 dark:data-[state=unchecked]:bg-input/80 inline-flex h-[1.15rem] w-8 shrink-0 cursor-pointer items-center rounded-full border border-transparent shadow-xs transition-all outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50", e), ...s, children: n("span", { "data-slot": "switch-thumb", "data-state": h ? "checked" : "unchecked", className: H("bg-background dark:data-[state=unchecked]:bg-foreground dark:data-[state=checked]:bg-primary-foreground pointer-events-none block size-4 rounded-full ring-0 transition-transform data-[state=checked]:translate-x-[calc(100%-2px)] data-[state=unchecked]:translate-x-0") }) });
  }
  function Js(e, t) {
    const [r, a] = I(e);
    return q(() => {
      const i = setTimeout(() => {
        a(e);
      }, t);
      return () => {
        clearTimeout(i);
      };
    }, [e, t]), r;
  }
  const Re = (e) => e <= 1 ? 1 : e + 1, ei = (e, t, r) => {
    if (t <= 0 || e <= 0 || r <= 0) return [];
    const a = Re(t), i = Math.min(e, r), l = [];
    let s = i;
    for (; s >= a; ) l.push(a), s -= a;
    s > 0 && l.push(s);
    const o = e - i;
    return o > 0 && l.push(o), l;
  }, ti = (e, t) => t <= 0 ? 0 : Math.ceil(e / t), Gs = (e, t) => e.Level + 1 >= t.Level ? 1 : Math.min(Math.pow(2, t.Level - e.Level - 1), 32);
  async function Ks(e, t) {
    try {
      return await ee.post(`/magic/guidepost/${e}/${t}`);
    } catch (r) {
      throw r;
    }
  }
  async function Xs(e, t, r, a) {
    try {
      return await ee.post(`/magic/stardust/${e}/${t}/${r}/false`, void 0, { beforeSend: a });
    } catch (i) {
      throw i;
    }
  }
  const ir = "tinygrail-tools:", Ys = "tinygrail-magic:", ke = (e) => ir + e, Qr = (e) => e.startsWith(ir) ? Ys + e.slice(ir.length) : null;
  function Zs(e) {
    const t = Qr(e);
    return [Ie(e), t && localStorage.getItem(t)].filter((r) => !!r);
  }
  function Ie(e) {
    const t = localStorage.getItem(e);
    if (t !== null) return t;
    const r = Qr(e);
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
  function en(e) {
    localStorage.removeItem(e);
    const t = Qr(e);
    t && localStorage.removeItem(t);
  }
  function Ve(e, t) {
    if (!Number.isSafeInteger(t) || t <= 0) throw new Error("缺少有效账号");
    return `${e}:${t}`;
  }
  function tn(e, t) {
    const r = Ve(e, t), a = Ie(r);
    if (a !== null) return a;
    const i = Ie(e);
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
  const Qs = ir + "auto-replenish-lock:v1:", rn = (e) => ke(`order-actions:${e}`), st = (e) => `${e.characterId}-${e.orderId}`;
  function Mt(e) {
    const t = JSON.parse(Ie(rn(e)) || "{}");
    if (!t || typeof t != "object" || Array.isArray(t)) throw new Error("无法读取改单记录，请核对委托");
    return t;
  }
  function lr(e, t, r) {
    const a = Mt(e);
    a[t] = { status: r, at: Date.now() }, localStorage.setItem(rn(e), JSON.stringify(a));
  }
  function eo(e) {
    en(rn(e));
  }
  const sr = async (e, t) => {
    var r;
    const a = `${Qs}${e}`;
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
  async function Et(e, t) {
    var r;
    const a = await Ct(e);
    if (a.State !== 0 || !Array.isArray((r = a.Value) == null ? void 0 : r.Bids)) throw new Error(a.Message || "无法核对实时委托，请重新统计");
    const i = a.Value.Bids, l = /* @__PURE__ */ new Set();
    for (const s of i) {
      if (!Number.isSafeInteger(s.Id) || s.Id <= 0 || l.has(s.Id) || !Number.isSafeInteger(s.Amount) || s.Amount < 0 || !Number.isFinite(s.Price) || s.Price <= 0 || s.Type !== 0 && s.Type !== 1 || s.CharacterId != null && s.CharacterId !== e || s.UserId != null && s.UserId !== t) throw new Error("实时委托数据异常，请重新统计");
      l.add(s.Id);
    }
    return i.filter((s) => s.Amount > 0);
  }
  async function to(e, t, r, a, i) {
    const l = st(t);
    if (!await sr(e, async (s) => {
      var o;
      if (!Number.isFinite(Date.parse(i))) throw new Error("请重新统计");
      if (((o = Mt(e)[l]) == null ? void 0 : o.at) >= Date.parse(i)) throw new Error("该委托已处理，请重新统计");
      ee.assertAccount(e);
      const c = await Et(t.characterId, e), d = c.find((u) => u.Id === t.orderId);
      if (!d || d.Price !== t.price || d.Type !== t.type || d.Amount !== t.amount) throw new Error("原单已变化，请重新统计后再改单");
      s(), lr(e, l, "改单中");
      let h = !1;
      try {
        const u = await Ja(t.orderId, s);
        if (u.State !== 0) throw new Error(u.Message || "撤销原挂单失败");
        h = !0, s();
        const m = await Et(t.characterId, e), p = new Map(c.filter((g) => g !== d).map((g) => [g.Id, g]));
        if (m.length !== p.size || m.some((g) => {
          const _ = p.get(g.Id);
          return !_ || _.Price !== g.Price || _.Type !== g.Type || _.Amount !== g.Amount;
        })) throw new Error("撤单后委托与预期不符，请重新统计");
        s();
        const w = await Yr(t.characterId, r, a, t.type === 1, s);
        if (w.State !== 0) throw new Error(w.Message || "重新挂单失败");
        s(), lr(e, l, "已改单");
      } catch (u) {
        s(), lr(e, l, "待核对");
        const m = u instanceof Error ? u.message : "请求失败";
        throw new Error(h ? `原单已撤销，重挂未确认，请核对委托。${m}` : `原单未确认撤销，未重挂。${m}`);
      }
    })) throw new Error("另一页面正在处理委托，请稍后重试");
  }
  const nn = (e) => new Promise((t) => window.setTimeout(t, e)), or = (e) => ke(`stardust-pending:${e}`), $t = (e) => Number.isSafeInteger(e) && e > 0;
  function an(e) {
    const t = Ie(or(e));
    if (t === null) return null;
    const r = JSON.parse(t);
    if (r?.owner !== e || !$t(r.sourceId) || !Number.isFinite(r.price) || r.price <= 0 || !Array.isArray(r.owned) || r.owned.some((a) => !$t(a.id) || !$t(a.amount)) || r.pending && (!$t(r.pending.amount) || !Array.isArray(r.pending.previous))) throw new Error("碎片待核对记录异常，请手动检查卖单");
    return r;
  }
  async function ri(e, t) {
    let r;
    if (!await sr(e, async (a) => {
      if (await ee.verifyAccount() !== e) throw new Error("账号已变化，停止执行");
      a(), r = await t(() => {
        a(), ee.assertAccount(e);
      });
    })) throw new Error("另一页面正在处理委托，请稍后重试");
    return r;
  }
  function ni(e, t) {
    const { owner: r, sourceId: a, price: i, owned: l } = e;
    function s() {
      t(), e.pending || l.length ? localStorage.setItem(or(r), JSON.stringify(e)) : en(or(r));
    }
    async function o() {
      var h;
      const u = await Ct(a);
      if (t(), u.State !== 0 || !Array.isArray((h = u.Value) == null ? void 0 : h.Asks) || u.Value.Asks.some((m) => !$t(m.Id) || m.UserId != null && m.UserId !== r || m.CharacterId != null && m.CharacterId !== a) || new Set(u.Value.Asks.map((m) => m.Id)).size !== u.Value.Asks.length || !Number.isSafeInteger(u.Value.Amount) || u.Value.Amount < 0) throw new Error(u.Message || "读取可用持股或卖单失败");
      return u.Value;
    }
    async function c(h) {
      const u = await Ps(h.id, () => {
        t(), h.cancelling = !0, s();
      });
      if (u.State !== 0) throw new Error(u.Message || "撤回卖单失败");
      l.splice(l.indexOf(h), 1), s();
    }
    async function d(h) {
      for (const u of [...l]) if (t(), !u.cancelling) {
        try {
          const m = (await o()).Asks.find((p) => p.Id === u.id);
          if (!m || m.Price !== i || m.Amount !== u.amount || (m.Type ?? 0) !== 0) continue;
          await c(u), h("info", `已撤回临时卖单 #${u.id}`);
        } catch (m) {
          h("failed", m instanceof Error ? m.message : "撤单失败");
        }
        await nn(200);
      }
    }
    return { save: s, cancel: c, cleanup: d, readTrading: o };
  }
  function ro(e, t, r) {
    return ri(e, async (a) => {
      const i = an(e);
      if (!i) return;
      const { cleanup: l, readTrading: s } = ni(i, a);
      await l(t);
      const { owned: o, pending: c, price: d, sourceId: h } = i;
      if (!c && !o.length) return;
      const u = await s(), m = c ? u.Asks.filter((g) => !c.previous.includes(g.Id) && g.Price === d && g.Amount === c.amount) : [], p = o.map((g) => g.id), w = [`角色 #${h} · 上架价 ₵${d}`, c && `未确认上架 ${c.amount} 股，当前同价同量新增单号：${m.map((g) => g.Id).join("、") || "无"}`, p.length && `请核对撤单或成交记录：${p.join("、")}`].filter(Boolean).join(`
`);
      t("info", w), r(w) && (a(), en(or(e)));
    });
  }
  function no(e) {
    return ri(e.owner, (t) => ao(e, t));
  }
  async function ao({ owner: e, sourceId: t, targetId: r, ratio: a, price: i, maxShares: l, stopped: s, log: o }, c) {
    if (an(e)) throw new Error("上轮碎片卖单待核对，请先处理");
    const d = { owner: e, sourceId: t, price: i, owned: [] }, { owned: h } = d, { save: u, cancel: m, cleanup: p, readTrading: w } = ni(d, c), g = { listed: 0, batches: 0, shares: 0 }, _ = Re(a);
    async function v() {
      let N = await w();
      if (N.Amount === 0) {
        if (!g.listed && !s()) throw new Error("消耗角色没有可用活股");
        return;
      }
      const f = l - g.shares, k = ei(N.Amount, a, f);
      o("info", `每批 ${_} 股，计划上架 ${k.length} 张，共 ${N.Amount} 股`);
      const S = N.Amount > f;
      for (const [M, A] of k.entries()) {
        if (s()) return;
        if (N.Amount < A) throw new Error("可用持股已变化，停止上架");
        const z = new Set(N.Asks.map((L) => L.Id)), P = await zs(t, i, A, !1, () => {
          if (c(), s()) throw new Error("已停止上架");
          d.pending = { previous: [...z], amount: A }, u();
        });
        if (!Number.isInteger(P?.State)) throw new Error("上架回执异常");
        if (P.State !== 0) throw delete d.pending, u(), new Error(P.Message || "上架失败");
        await nn(200);
        const T = await w(), U = T.Asks.filter((L) => !z.has(L.Id) && L.Price === i && L.Amount === A);
        if (U.length !== 1 || (U[0].Type ?? 0) !== 0 || T.Amount !== N.Amount - A || T.Asks.length !== z.size + 1 || !T.Asks.every((L) => z.has(L.Id) || L.Id === U[0].Id)) throw new Error("无法唯一确认新卖单，已停止，请核对卖单");
        const J = U[0].Id;
        h.push({ id: J, amount: A, freezeOnly: S && M === k.length - 1 }), delete d.pending, u(), g.listed++, o("info", `上架 #${J} · ${A} 股，剩余可用 ${T.Amount} 股`), N = T;
      }
      if (N.Amount !== 0) throw new Error(`仍有 ${N.Amount} 股未冻结，已停止`);
    }
    let b;
    try {
      for (await v(); !s() && h.length > 0 && g.shares < l; ) {
        const N = await w();
        if (s()) break;
        if (N.Amount > 0) {
          o("info", `检测到 ${N.Amount} 股未冻结，先补上架`), await v();
          continue;
        }
        const f = new Map(N.Asks.map((A) => [A.Id, A]));
        if (h.some((A) => !f.has(A.id))) throw new Error("临时卖单已变化，请检查成交记录");
        const k = h.reduce((A, z) => A.id < z.id ? A : z), S = f.get(k.id);
        if (k.freezeOnly || g.shares + S.Amount > l) break;
        if (S.Amount !== k.amount || S.Price !== i || (S.Type ?? 0) !== 0) throw new Error("临时卖单价格或股数已变化，已停止");
        if (await m(k), s()) break;
        const M = await Xs(t, r, S.Amount, () => {
          if (c(), s()) throw new Error("已停止使用碎片");
        });
        if (M.State !== 0) throw new Error(M.Message || "星光碎片使用失败");
        g.batches++, g.shares += S.Amount, o("success", `第 ${g.batches} 批 · ${S.Amount} 股，预计固定资产 +${ti(S.Amount, a)}`), h.length && !s() && await nn(300);
      }
    } catch (N) {
      b = N;
    } finally {
      if (await p(o), h.length || d.pending) {
        const N = b instanceof Error ? b.message + "。" : "";
        b = new Error(`${N}角色 #${t} 有待核对的临时卖单，请先核对再执行`);
      }
    }
    if (b) throw b;
    return g;
  }
  const io = ({ className: e, ...t }) => n("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: [n("path", { d: "m3 16 4 4 4-4" }), n("path", { d: "M7 20V4" }), n("path", { d: "m21 8-4-4-4 4" }), n("path", { d: "M17 4v16" })] }), ai = ({ className: e, ...t }) => n("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: [n("path", { d: "M5 12h14" }), n("path", { d: "m12 5 7 7-7 7" })] }), lo = ({ className: e, ...t }) => n("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: n("path", { d: "M20 6 9 17l-5-5" }) }), De = ({ className: e, ...t }) => n("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: n("path", { d: "m6 9 6 6 6-6" }) }), je = ({ className: e, ...t }) => n("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: n("path", { d: "m18 15-6-6-6 6" }) }), ln = ({ className: e, ...t }) => n("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: [n("circle", { cx: "12", cy: "12", r: "10" }), n("line", { x1: "12", x2: "12", y1: "8", y2: "12" }), n("line", { x1: "12", x2: "12.01", y1: "16", y2: "16" })] }), qe = ({ className: e, ...t }) => n("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: [n("circle", { cx: "8", cy: "8", r: "6" }), n("path", { d: "M18.09 10.37A6 6 0 1 1 10.34 18" }), n("path", { d: "M7 6h1v4" }), n("path", { d: "m16.71 13.88.7.71-2.82 2.82" })] }), so = ({ className: e, ...t }) => n("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: [n("path", { d: "M15 3h6v6" }), n("path", { d: "M10 14 21 3" }), n("path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" })] }), cr = ({ className: e, ...t }) => n("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: [n("path", { d: "m14.5 12.5-8 8a2.119 2.119 0 1 1-3-3l8-8" }), n("path", { d: "m16 16 6-6" }), n("path", { d: "m8 8 6-6" }), n("path", { d: "m9 7 8 8" }), n("path", { d: "m21 11-8-8" })] }), dr = ({ className: e, ...t }) => n("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: [n("path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }), n("path", { d: "M3 3v5h5" }), n("path", { d: "M12 7v5l4 2" })] }), Ee = ({ className: e, ...t }) => n("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: [n("path", { d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" }), n("path", { d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" }), n("path", { d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" })] }), He = ({ className: e, ...t }) => n("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: n("path", { d: "M21 12a9 9 0 1 1-6.219-8.56" }) }), ot = ({ className: e, ...t }) => n("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: [n("path", { d: "M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z" }), n("path", { d: "M12 22V12" }), n("polyline", { points: "3.29 7 12 12 20.71 7" }), n("path", { d: "m7.5 4.27 9 5.15" })] }), oo = ({ className: e, ...t }) => n("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: [n("rect", { x: "14", y: "4", width: "4", height: "16", rx: "1" }), n("rect", { x: "6", y: "4", width: "4", height: "16", rx: "1" })] }), ii = ({ className: e, ...t }) => n("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: [n("path", { d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" }), n("path", { d: "m15 5 4 4" })] }), li = ({ className: e, ...t }) => n("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: n("polygon", { points: "6 3 20 12 6 21 6 3" }) }), ct = ({ className: e, ...t }) => n("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: [n("path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" }), n("path", { d: "M21 3v5h-5" }), n("path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" }), n("path", { d: "M8 16H3v5" })] }), si = ({ className: e, ...t }) => n("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: [n("path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }), n("path", { d: "M3 3v5h5" })] }), sn = ({ className: e, ...t }) => n("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: [n("path", { d: "M15 12h-5" }), n("path", { d: "M15 8h-5" }), n("path", { d: "M19 17V5a2 2 0 0 0-2-2H4" }), n("path", { d: "M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3" })] }), ur = ({ className: e, ...t }) => n("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: [n("circle", { cx: "11", cy: "11", r: "8" }), n("path", { d: "m21 21-4.3-4.3" })] }), oi = ({ className: e, ...t }) => n("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: [n("path", { d: "M20 7h-9" }), n("path", { d: "M14 17H5" }), n("circle", { cx: "17", cy: "17", r: "3" }), n("circle", { cx: "7", cy: "7", r: "3" })] }), co = ({ className: e, ...t }) => n("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: [n("path", { d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" }), n("path", { d: "m9 12 2 2 4-4" })] }), ci = ({ className: e, ...t }) => n("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: [n("path", { d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" }), n("path", { d: "M20 3v4" }), n("path", { d: "M22 5h-4" }), n("path", { d: "M4 17v2" }), n("path", { d: "M5 18H3" })] }), Lt = ({ className: e, ...t }) => n("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: n("rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }) }), Fe = ({ className: e, ...t }) => n("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: [n("circle", { cx: "12", cy: "12", r: "10" }), n("circle", { cx: "12", cy: "12", r: "6" }), n("circle", { cx: "12", cy: "12", r: "2" })] }), on = ({ className: e, ...t }) => n("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: [n("path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" }), n("circle", { cx: "9", cy: "7", r: "4" }), n("path", { d: "M22 21v-2a4 4 0 0 0-3-3.87" }), n("path", { d: "M16 3.13a4 4 0 0 1 0 7.75" })] }), cn = ({ className: e, ...t }) => n("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: [n("path", { d: "M18 6 6 18" }), n("path", { d: "m6 6 12 12" })] }), Ue = typeof GM_getValue == "function" && typeof GM_setValue == "function";
  function dn(e) {
    if (!e) return null;
    try {
      return JSON.parse(e);
    } catch {
      return null;
    }
  }
  function Je(e) {
    if (!Ue) return null;
    try {
      return GM_getValue(e) ?? null;
    } catch {
      return re.error("读取跨站统计失败，暂用本站记录"), null;
    }
  }
  function tt(e, t, r = Je(e)) {
    try {
      Ue && r !== t && GM_setValue(e, t);
    } catch {
      re.error("跨站同步失败，请检查油猴存储空间");
    }
  }
  function un(e, t, r) {
    tt(e, t, r);
    try {
      localStorage.getItem(e) !== t && localStorage.setItem(e, t);
    } catch {
      re.error("本站统计缓存写入失败，请检查浏览器存储空间");
    }
  }
  function di(e, t) {
    const r = Je(e);
    return r !== null ? r : (t !== null && tt(e, t, r), t);
  }
  function ui(e, t) {
    localStorage.setItem(e, t), tt(e, t);
  }
  function dt(e, t, r, a) {
    const i = Ve(e, t), l = Je(i);
    let s = null;
    try {
      s = tn(e, t);
    } catch {
      re.error("读取本站统计明细失败");
    }
    const o = [a, dn(l), dn(s)].filter((d) => d && d.userId === t && Number.isFinite(Date.parse(d.time)) && Array.isArray(d.rows) && r(d)).sort((d, h) => Date.parse(h.time) - Date.parse(d.time))[0];
    if (!o) return null;
    const c = JSON.stringify(o);
    return (s !== c || l !== c) && un(i, c, l), o;
  }
  function uo(e, t, r, a = [], i) {
    const l = Ve(e, t), s = l + ":cleared", o = e + ":restored-by", c = Je(l), d = Je(s), h = i === "clear" ? Date.now() : Math.max(Number(d) || 0, Number(Ie(s)) || 0);
    h && un(s, String(h), d);
    const u = (v) => {
      const b = dn(v);
      return Array.isArray(b) ? b.filter((N) => N && Date.parse(N.time) > h) : [];
    }, m = (v) => v.userId == null || v.userId === t, p = Ie(l), w = Zs(e).reduce((v, b) => v.concat(u(b)), []), g = Ie(o) ? [] : r(w.filter((v) => v.userId == null)), _ = r([...a.filter((v) => Date.parse(v.time) > h && m(v)), ...u(c).filter(m), ...u(p).filter(m), ...w.filter((v) => v.userId === t), ...i === "restore" ? g : []]);
    if (_.length || h) {
      const v = JSON.stringify(_);
      (p !== v || c !== v) && un(l, v, c), i === "restore" && g.length && localStorage.getItem(l) === v && localStorage.setItem(o, String(t));
    }
    return { entries: _, unclaimed: i === "restore" ? 0 : g.length };
  }
  function rt(e, t) {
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
  function hi(e, t, r, a, i = []) {
    const [l, s] = I([]), [o, c] = I(0);
    function d(m = [], p) {
      try {
        const w = uo(e, t, r, m, p);
        s(w.entries), c(w.unclaimed);
      } catch {
        re.error("统计记录读取失败，请检查浏览器存储权限"), m.length && s((w) => r([...m, ...w]));
      }
    }
    q(() => {
      if (d(i), !a) return;
      const m = Ve(e, t);
      return rt([m, m + ":cleared"], () => d());
    }, [e, t, a]);
    function h() {
      window.confirm(`本站有 ${o} 期旧记录未标注账号。确认它们属于当前账号 #${t} 并合并？同一周保留较新的统计。`) && d([], "restore");
    }
    function u() {
      const m = Ue ? "所有同步站点" : "本站";
      window.confirm(`清空当前账号在${m}的这项统计历史？`) && d([], "clear");
    }
    return { history: l, update: d, unclaimed: o, restore: h, clear: u };
  }
  function zt({ icon: e, title: t, description: r, children: a }) {
    return n("header", { className: "tg-header", children: [n("span", { className: "tg-icon", children: n(e, {}) }), n("div", { className: "min-w-0", children: [n(gs, { children: t }), n(vs, { className: "mt-1 text-xs", children: r })] }), a] });
  }
  function mi({ label: e, loading: t, disabled: r, run: a, count: i, expanded: l, toggle: s, interrupt: o }) {
    return n("div", { className: "tg-actions", children: [t && o ? n(D, { size: "sm", variant: "secondary", onClick: o, children: [n(Lt, {}), "中断查询"] }) : n(D, { size: "sm", disabled: t || r, onClick: a, children: [t ? n(He, { className: "animate-spin" }) : n(ct, {}), e] }), n(D, { size: "sm", variant: "secondary", "aria-expanded": l, onClick: s, children: [n(dr, {}), "历史 ", i, l ? n(je, {}) : n(De, {})] })] });
  }
  const ho = { default: "text-foreground", amount: "text-amber-400", info: "text-sky-400", success: "text-emerald-400" };
  function be({ icon: e, label: t, value: r, hint: a, tone: i = "default" }) {
    return n("div", { className: "tg-stat", "data-tone": i, children: [n("span", { className: "tg-stat-icon", children: n(e, { className: "size-3.5" }) }), n("div", { className: "min-w-0 flex-1", children: [n("div", { className: "truncate text-[11px] text-muted-foreground", children: t }), n("div", { className: H("tg-number font-semibold tabular-nums", ho[i]), children: r }), a ? n("div", { className: "mt-0.5 truncate text-[10px] text-muted-foreground/70", children: a }) : null] })] });
  }
  function Te({ icon: e, title: t, hint: r, className: a }) {
    return n("div", { className: H("flex flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-border/70 px-3 py-8 text-center", a), children: [n(e, { className: "size-5 text-muted-foreground/50" }), n("div", { className: "text-xs text-muted-foreground", children: t }), r ? n("div", { className: "text-[11px] text-muted-foreground/60", children: r }) : null] });
  }
  function fe({ icon: e, title: t, hint: r, action: a, children: i, className: l, bodyClassName: s }) {
    return n("section", { className: H("tg-section", l), children: [n("div", { className: "tg-section-heading", children: [n("div", { className: "flex min-w-0 items-center gap-1.5", children: [e ? n(e, { className: "tg-section-icon size-4 shrink-0" }) : null, n("span", { className: "truncate text-sm font-semibold", children: t }), r ? n("span", { className: "truncate text-[11px] text-muted-foreground", children: r }) : null] }), a ? n("div", { className: "shrink-0", children: a }) : null] }), n("div", { className: s, children: i })] });
  }
  const fi = (e) => e === null ? "—" : e === 0 ? "₵0" : `${e > 0 ? "+" : "-"}₵${Q(Math.abs(e), { useWUnit: !0 })}`, pi = (e) => e === null || e === 0 ? "text-muted-foreground" : e > 0 ? "text-red-400" : "text-emerald-400", hr = ke("stardust-boost"), mo = 640;
  let mr = null;
  const fo = async () => {
    if (mr) return mr;
    const e = await Xr();
    return e.State === 0 && e.Value && (mr = { id: e.Value.Id, name: e.Value.Name }), mr;
  }, po = 50, go = 50, vo = async (e, t) => {
    var r;
    const a = await fo();
    if (!a) throw new Error("读取用户信息失败");
    t.throwIfAborted();
    try {
      const i = await As(e, t);
      if (i.State === 0 && Array.isArray(i.Value)) {
        const l = i.Value.find((s) => s.UserId === a.id && s.CharacterId === e);
        if (l && Number.isFinite(l.Assets) && Number.isFinite(l.Sacrifices)) return { current: l.Assets, total: l.Sacrifices };
      }
    } catch (i) {
      if (t.aborted || i instanceof Error && i.message.startsWith("请求失败：429")) throw i;
    }
    for (let i = 1; i <= go; i++) {
      t.throwIfAborted();
      const l = await Ha(encodeURIComponent(a.name), i, po, void 0, t);
      if (l.State !== 0 || !Array.isArray((r = l.Value) == null ? void 0 : r.Items) || l.Value.CurrentPage !== i || !Number.isSafeInteger(l.Value.TotalPages)) break;
      const s = l.Value.Items.find((o) => o.CharacterId === e);
      if (s) return { current: s.Assets, total: s.Sacrifices };
      if (i >= l.Value.TotalPages) return null;
    }
    throw new Error("圣殿列表未读全，请重试");
  }, ut = { price: 0, maxShares: mo, useMarket: !0 }, bo = (e) => {
    try {
      const t = di(Ve(hr, e), tn(hr, e));
      if (!t) return ut;
      const r = JSON.parse(t), a = r.batch && r.maxBatches ? Math.floor(r.batch) * Math.floor(r.maxBatches) : null;
      return { price: r.price ?? ut.price, maxShares: r.maxShares ?? (a && a > 0 ? a : ut.maxShares), useMarket: r.useMarket ?? ut.useMarket };
    } catch {
      return ut;
    }
  };
  function gi({ label: e, selected: t, onSelect: r, showAssets: a = !1, refreshKey: i = 0 }) {
    const [l, s] = I(""), o = Js(l, 800), [c, d] = I([]), [h, u] = I(null), [m, p] = I(!1), [w, g] = I(null), [_, v] = I(0);
    return q(() => {
      if (!a || !t) {
        u(null), g(null), p(!1);
        return;
      }
      const b = t.CharacterId;
      u(null), g(null), p(!0);
      const N = new AbortController(), f = window.setTimeout(() => {
        N.abort(), p(!1), g("failed");
      }, 15e3);
      return vo(b, N.signal).then((k) => {
        N.signal.aborted || (p(!1), k ? u(k) : g("not-found"));
      }).catch(() => {
        N.signal.aborted || (u(null), p(!1), g("failed"));
      }).finally(() => window.clearTimeout(f)), () => {
        N.abort(), window.clearTimeout(f);
      };
    }, [a, t, _, i]), q(() => {
      const b = o.trim();
      if (!b) {
        d([]);
        return;
      }
      let N = !1;
      return Es(hs(b)).then((f) => {
        N || d(f.State === 0 ? f.Value.slice(0, 5) : []);
      }).catch(() => {
        N || d([]);
      }), () => {
        N = !0;
      };
    }, [o]), t ? n("div", { className: "flex flex-row items-center gap-x-2 rounded-lg border p-2", children: [n(Xa, { className: "size-8 rounded-full", children: [n(Ya, { className: "object-cover object-top", src: Pa(t.Icon), alt: he(t.Name) }), n(Za, { className: "rounded-lg", children: "C" })] }), n("div", { className: "flex min-w-0 flex-1 flex-col", children: [n("div", { className: "flex items-center gap-x-1 text-sm font-semibold", children: [n("span", { className: "truncate", children: ["#", t.CharacterId, "「", he(t.Name), "」"] }), n(Qa, { level: t.Level, zeroCount: t.ZeroCount })] }), n("div", { className: "text-xs text-muted-foreground", children: a ? h ? n(K, { children: ["固定资产：", n("span", { className: "tabular-nums", children: [$(h.current), " /", " ", $(h.total)] }), n("span", { className: "ml-1 opacity-70", children: ["（可补", " ", $(Math.max(0, h.total - h.current)), "）"] }), h.total === 0 && n("span", { className: "ml-1 text-amber-500", children: "零级塔，上限为 0" })] }) : m ? "固定资产读取中…（逐页查询我的圣殿）" : n("button", { type: "button", onClick: () => v((b) => b + 1), className: "underline decoration-dotted underline-offset-2 hover:text-foreground", children: w === "not-found" ? "我的圣殿中未找到该角色（可能未建塔），点击重试" : "固定资产读取失败或超时，点击重试" }) : n(K, { children: ["持股：", $(t.UserAmount ?? 0)] }) })] }), n(D, { type: "button", size: "sm", variant: "secondary", onClick: () => {
      s(""), d([]), r(null);
    }, children: "重选" })] }) : n("div", { className: "flex flex-col gap-y-1", children: [n("div", { className: "relative", children: [n(me, { className: "ps-9", "aria-label": e, placeholder: `搜索${e}`, value: l, onChange: (b) => s(b.target.value) }), n(ur, { width: 16, height: 16, className: "pointer-events-none absolute inset-y-0 start-0 my-auto ms-3 text-muted-foreground/80" })] }), c.length > 0 && n("div", { className: "flex flex-col rounded-lg border p-1", children: c.map((b) => n("button", { type: "button", className: "flex cursor-pointer flex-row items-center gap-x-1.5 rounded-sm p-1 hover:bg-accent", onClick: () => r(b), children: [n(Xa, { className: "size-7 rounded-full", children: [n(Ya, { className: "object-cover object-top", src: Pa(b.Icon), alt: he(b.Name) }), n(Za, { className: "rounded-lg", children: "C" })] }), n("div", { className: "flex min-w-0 flex-1 items-center gap-x-1 text-xs font-semibold", children: [n("span", { className: "truncate", children: ["#", b.CharacterId, "「", he(b.Name), "」"] }), n(Qa, { level: b.Level, zeroCount: b.ZeroCount })] })] }, b.CharacterId)) })] });
  }
  function wo({ owner: e, open: t, onOpenChange: r }) {
    const [a, i] = I(null), [l, s] = I(null), [o, c] = I(ut), [d, h] = I(0), [u, m] = I(0), [p, w] = I(!1), [g, _] = I(""), v = () => {
      try {
        const y = an(e);
        _(y ? `角色 #${y.sourceId} 有上轮卖单待核对` : "");
      } catch {
        _("无法读取碎片记录，请检查浏览器存储及卖单");
      }
    }, [b, N] = I([]), f = ge(!1), k = ge(0);
    q(() => {
      t && (v(), N([]));
    }, [t, e]), q(() => {
      if (!t || p) return;
      const y = () => c(bo(e));
      return y(), rt([Ve(hr, e)], y);
    }, [t, e, p]);
    const S = (y) => {
      c((B) => {
        const V = { ...B, ...y };
        try {
          ui(Ve(hr, e), JSON.stringify(V));
        } catch {
        }
        return V;
      });
    }, M = (y, B) => {
      k.current += 1, N((V) => [{ id: k.current, time: (/* @__PURE__ */ new Date()).toLocaleTimeString("zh-CN", { hour12: !1 }), status: y, message: B }, ...V].slice(0, 300));
    };
    q(() => {
      if (!t || !a) {
        h(0);
        return;
      }
      let y = !1;
      return Ct(a.CharacterId).then((B) => {
        y || h(B.State === 0 ? B.Value.Amount : 0);
      }).catch(() => {
        y || h(0);
      }), () => {
        y = !0;
      };
    }, [a, u, t]);
    const A = le(() => a && l ? Gs(a, l) : null, [a, l]), z = le(() => A === null ? [] : ei(d, A, o.maxShares), [d, A, o.maxShares]), P = le(() => {
      let y = o.maxShares;
      const B = [];
      for (const V of z) V > y || (y -= V, B.push(V));
      return B;
    }, [z, o.maxShares]), T = le(() => A === null ? 0 : P.reduce((y, B) => y + ti(B, A), 0), [P, A]), U = Math.min(d, o.maxShares), J = Math.max(0, d - U), L = () => {
      f.current = !0, M("info", "已请求停止，当前步骤结束后停止");
    }, R = async () => {
      if (!p) {
        w(!0);
        try {
          await ro(e, M, (y) => window.confirm(`${y}
请先在交易页核对并处理未确认的卖单。确认已处理完毕并清除待核对记录？取消可保留记录。`));
        } catch (y) {
          se(y instanceof Error ? y.message : "核对失败");
        } finally {
          v(), m((y) => y + 1), w(!1);
        }
      }
    }, ae = async () => {
      if (!p) {
        if (!a || !l) {
          se("请先选择消耗角色和目标角色");
          return;
        }
        if (a.CharacterId === l.CharacterId) {
          se("消耗角色和目标角色不能相同");
          return;
        }
        if (!Number.isFinite(o.price) || o.price <= 0) {
          se("请填写大于 0 的上架价格");
          return;
        }
        if (!Number.isSafeInteger(o.maxShares) || o.maxShares <= 0) {
          se("单次消耗股数上限必须大于 0");
          return;
        }
        if (A === null || !Number.isFinite(A) || A <= 0) {
          se("效率比无效，无法执行");
          return;
        }
        if (o.maxShares < Re(A)) {
          se(`单次消耗股数上限不能低于每批股数 ${Re(A)}，否则一批也换不到固定资产`);
          return;
        }
        f.current = !1, w(!0), N([]), k.current = 0;
        try {
          if (o.useMarket) {
            const V = await ar(a.CharacterId);
            if (V.State !== 0) throw new Error(V.Message || "获取盘口深度失败");
            const F = V.Value.Bids.reduce((de, we) => Math.max(de, we.Price), 0);
            if (!Number.isFinite(F)) throw new Error("最高买价异常，已中止");
            if (F > 0 && o.price <= F) throw new Error(`上架价 ₵${o.price} 不高于当前最高买价 ₵${F}，会被立刻买走，已中止`);
            M("info", `盘口最高买价 ₵${F}，上架价 ₵${o.price}，价差安全`);
          }
          const y = await no({ owner: e, sourceId: a.CharacterId, targetId: l.CharacterId, ratio: A, ...o, stopped: () => f.current, log: M }), B = f.current ? "已停止" : "执行结束";
          M("success", `${B}，上架 ${y.listed} 张，消耗 ${y.batches} 批 / ${y.shares} 股`), re.info(B);
        } catch (y) {
          const B = y instanceof Error ? y.message : "执行失败";
          M("failed", B), se(`${B}。请核对持股及临时卖单。`);
        } finally {
          v(), m((y) => y + 1), w(!1);
        }
      }
    };
    return n(It, { open: t, onOpenChange: (y) => {
      if (!y && p) {
        re.info("请先停止执行，等临时卖单撤回后再关闭");
        return;
      }
      r(y);
    }, children: n(St, { "data-tool": "stardust", "aria-label": "星光碎片", className: "sm:max-w-2xl", children: [n(zt, { icon: ci, title: "星光碎片", description: "分批上架活股，逐单撤回并使用碎片。超出上限的部分只冻结，结束后撤回。" }), n("div", { className: "tg-body", children: [g && n(fe, { icon: ln, title: g, children: n(D, { disabled: p, onClick: R, children: "核对并撤回已确认的临时单" }) }), n("fieldset", { disabled: p, className: "tg-settings", children: [n(fe, { icon: Fe, title: "角色", children: n("div", { className: "tg-characters", children: [n("div", { className: "space-y-1.5", children: [n(ve, { className: "text-xs", children: "消耗角色" }), n(gi, { label: "消耗角色", selected: a, onSelect: i })] }), n("div", { className: "flex items-center justify-center gap-x-1 text-xs text-muted-foreground", children: [n(ai, { className: "size-4" }), A !== null && n("span", { children: ["效率比 ", A, ":1"] })] }), n("div", { className: "space-y-1.5", children: [n(ve, { className: "text-xs", children: "目标角色" }), n(gi, { label: "目标角色", selected: l, onSelect: s, refreshKey: u, showAssets: !0 })] })] }) }), n(fe, { icon: oi, title: "执行配置", children: [n("div", { className: "grid grid-cols-1 gap-3 sm:grid-cols-3", children: [n("div", { className: "space-y-1", children: [n(ve, { className: "text-xs", children: "上架价格" }), n(At, { "aria-label": "上架价格", value: o.price, minValue: 0, onChange: (y) => S({ price: Number(y) || 0 }) })] }), n("div", { className: "space-y-1", children: [n(ve, { className: "text-xs", children: "每批股数（自动）" }), n("div", { className: "flex h-9 items-center rounded-md border bg-muted/30 px-3 text-sm tabular-nums", children: [A === null ? "—" : Re(A), n("span", { className: "ml-1 text-xs text-muted-foreground", children: A === null ? "选择角色后计算" : `股 · 每批 +${A === 1 ? 1 : 2} 固定资产` })] })] }), n("div", { className: "space-y-1", children: [n(ve, { className: "text-xs", children: "单次消耗股数上限" }), n(At, { "aria-label": "单次消耗股数上限", value: o.maxShares, minValue: 1, onChange: (y) => S({ maxShares: Math.floor(Number(y)) || 0 }) })] })] }), n("div", { className: "mt-3 flex items-center gap-2", children: [n(Hs, { "aria-label": "校验上架价高于最高买价", checked: o.useMarket, onCheckedChange: (y) => S({ useMarket: y }) }), n("span", { className: "text-xs text-muted-foreground", children: ["校验上架价高于最高买价", n("span", { className: "ml-2 text-amber-400", children: "关闭后可能立即成交" })] })] })] })] }), n(fe, { icon: Ee, title: "上架计划", bodyClassName: "text-xs", children: [n("div", { className: "grid grid-cols-2 gap-2 sm:grid-cols-4", children: [n(be, { icon: Ee, label: "可用活股", value: $(d) }), n(be, { icon: Lt, label: "上架卖单张数", value: $(z.length) }), n(be, { icon: li, label: "上限内消耗批数", value: $(P.length) }), n(be, { icon: Fe, label: "预计增加固定资产", tone: "success", value: $(T) })] }), z.length > 0 && n("div", { className: "mt-2 break-all rounded-lg border border-border/50 bg-muted/20 p-2 text-[11px] tabular-nums", children: ["上架方案：", z.length <= 12 ? z.join(" + ") : `${z.slice(0, 10).join(" + ")} + … + ${z[z.length - 1]}`, n("span", { className: "ml-1 text-muted-foreground", children: ["= ", $(d), " 股 /", " ", z.length, " 张（", J > 0 ? `上限内按 ${A === null ? "—" : Re(A)} 股一批细分，超出的 ${$(J)} 股合并为一张大单冻结` : `全部可用活股按 ${A === null ? "—" : Re(A)} 股一批（含余数单）`, "）"] })] }), n("div", { className: "mt-2 flex items-start gap-x-1 text-muted-foreground", children: [n(ln, { className: "mt-0.5 size-3 shrink-0" }), n("span", { children: [A === null ? "请选择消耗角色和目标角色。" : o.maxShares < Re(A) ? `请将消耗上限调至至少 ${Re(A)} 股。` : `本次最多消耗 ${$(U)} 股，预计增加 ${$(T)} 点固定资产，以实际结果为准。`, "原有卖单不参与本次操作。"] })] })] }), n("div", { className: "flex flex-row gap-x-2", children: [n(D, { className: "flex-1", disabled: p || !!g, onClick: ae, children: [p ? n(He, { className: "animate-spin" }) : n(li, {}), "开始执行"] }), n(D, { className: "flex-1", variant: "secondary", disabled: !p, onClick: L, children: [n(Lt, {}), "停止"] })] }), n(fe, { icon: sn, title: "执行记录", hint: p ? "执行中" : void 0, children: b.length === 0 ? n(Te, { icon: sn, title: "暂无记录", hint: "开始执行后会在这里显示日志", className: "border-0" }) : n("div", { className: "flex max-h-40 flex-col gap-1 overflow-y-auto rounded-lg border border-border/50 p-2", children: b.map((y) => n("div", { className: H("flex flex-row gap-x-2 text-xs", { "text-emerald-400": y.status === "success", "text-red-400": y.status === "failed", "text-muted-foreground": y.status === "info" }), children: [n("span", { className: "shrink-0 opacity-70", children: y.time }), n("span", { className: "min-w-0 break-all", children: y.message })] }, y.id)) }) })] })] }) });
  }
  const vi = ke("order-snapshot");
  function fr(e) {
    try {
      if (!e || !Number.isSafeInteger(e) || e <= 0) return null;
      const t = tn(vi, e);
      if (!t) return null;
      const r = JSON.parse(t);
      return !r || !Array.isArray(r.items) || r.userId !== e || r.orders !== r.items.length || !Number.isFinite(Date.parse(r.time)) || r.items.some((a) => !a || !Number.isSafeInteger(a.orderId) || !Number.isSafeInteger(a.characterId) || typeof a.characterName != "string" || !Number.isSafeInteger(a.amount) || a.amount <= 0 || !Number.isFinite(a.price) || a.price <= 0) ? null : r;
    } catch {
      return null;
    }
  }
  function yo(e, t, r) {
    if (!Number.isSafeInteger(t) || t <= 0) throw new Error("请先登录再保存补单基准");
    try {
      const a = { userId: t, scanTime: r, time: (/* @__PURE__ */ new Date()).toISOString(), orders: e.length, items: e };
      localStorage.setItem(Ve(vi, t), JSON.stringify(a));
    } catch {
      throw new Error("无法保存补单基准，请检查浏览器存储并核对委托，勿重复补单");
    }
  }
  function xo(e, t) {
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
  function No(e, t) {
    if (Object.is(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    const r = Object.keys(e), a = Object.keys(t);
    if (r.length !== a.length) return !1;
    for (const i of r) if (!Object.is(e[i], t[i])) return !1;
    return !0;
  }
  function _o() {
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
        const c = o ?? ((m) => m), d = ge({ has: !1, value: void 0 }), [, h] = I(0), u = ge(c);
        return u.current = c, d.current.has || (d.current = { has: !0, value: u.current(t) }), q(() => l(() => {
          const m = u.current(t);
          No(m, d.current.value) || (d.current = { has: !0, value: m }, h((p) => p + 1));
        }), []), d.current.value;
      };
      return s.getState = a, s.setState = i, s.subscribe = l, s;
    };
  }
  const ko = ke("auto-replenish:v1:"), Io = 24 * 60 * 60 * 1e3, bi = 500, hn = () => ({ initialized: !1, baselineComplete: !1, globalMaxPrice: 0, replacePrice: 0, replaceShares: 0, characterOverrides: {}, trackedOrders: [], events: [], lastCheckAt: null, lastCheckMessage: "", pausedCharacters: {} }), So = { ...hn(), userId: null, phase: "uninitialized", progress: null }, wi = (e) => `${ko}${e}`, mn = (e) => {
    const t = Number(e) || 0;
    return t <= 0 ? 0 : Math.round(t * 100) / 100;
  }, Co = (e) => typeof crypto < "u" && "randomUUID" in crypto ? `${e}-${crypto.randomUUID()}` : `${e}-${Date.now()}-${Math.random().toString(36).slice(2)}`, yi = (e) => {
    const t = Date.now() - Io;
    let r = 0;
    return e.filter((a) => new Date(a.time).getTime() >= t).sort((a, i) => new Date(i.time).getTime() - new Date(a.time).getTime()).filter((a, i) => (a.status === "success" && r++, i < bi || a.status === "success" && r <= bi));
  }, Ao = (e, t) => yi([...t, ...e]), fn = (e) => ({ ...e, id: e.id ?? Co("event"), time: e.time ?? (/* @__PURE__ */ new Date()).toISOString() }), Mo = (e) => {
    var t;
    const r = hn();
    try {
      const a = Ie(wi(e));
      if (!a) return r;
      const { replenishHistory: i, ...l } = JSON.parse(a), s = [...l.events ?? [], ...i ?? []], o = new Map(s.map((c) => [c.id, c]));
      return { ...r, ...l, characterOverrides: Object.fromEntries(Object.entries(l.characterOverrides ?? {}).map(([c, d]) => [c, { skip: d?.skip ?? !1, maxPrice: d?.maxPrice ?? null, replacePrice: d?.replacePrice ?? null, replaceShares: d?.replaceShares ?? null }])), trackedOrders: ((t = fr(e)) == null ? void 0 : t.items) ?? [], events: yi([...o.values()]), pausedCharacters: l.pausedCharacters ?? {} };
    } catch {
      return r;
    }
  }, te = _o()((e, t) => ({ ...So, hydrateForUser: (r) => {
    if (r === t().userId) return;
    if (r === null) {
      e({ ...hn(), userId: null, phase: "uninitialized", progress: null });
      return;
    }
    const a = Mo(r);
    e({ ...a, userId: r, phase: a.initialized ? "paused" : "uninitialized", progress: null });
  }, initializeAndCheck: async (r, a, i, l, s) => {
    const { userId: o } = t();
    if (!o || !s) throw new Error("请先重新统计买单，再建立基线");
    if (!await sr(o, async (c) => {
      if (c(), t().userId !== o) throw new Error("账号已切换，请重新统计");
      const d = fr(o);
      if (!d) {
        const h = Mt(o);
        if (l.some((u) => {
          var m;
          return ((m = h[st(u)]) == null ? void 0 : m.at) >= Date.parse(s);
        })) throw new Error("挂单已手动修改，请先重新统计");
        pr(o, l, s, e);
      }
      e({ initialized: !0, baselineComplete: !0, trackedOrders: d?.items ?? l, globalMaxPrice: r, replacePrice: mn(a), replaceShares: Math.floor(i), lastCheckAt: (/* @__PURE__ */ new Date()).toISOString(), lastCheckMessage: "配置已保存，已建立基线，本次未下单。" });
    })) throw new Error("其他页面正在处理委托，请稍后重试");
  }, updateGlobalLimits: (r, a, i) => {
    r <= 0 || e({ globalMaxPrice: r, replacePrice: mn(a), replaceShares: Math.max(0, Math.floor(i) || 0), lastCheckMessage: "全局配置已更新。" });
  }, setCharacterOverride: (r, a) => {
    e((i) => ({ characterOverrides: { ...i.characterOverrides, [r]: a }, lastCheckMessage: `已更新角色 #${r} 的补单配置。` }));
  }, clearCharacterOverride: (r) => {
    e((a) => {
      const i = { ...a.characterOverrides };
      return delete i[r], { characterOverrides: i, lastCheckMessage: `角色 #${r} 已恢复使用全局配置。` };
    });
  }, resumeCharacter: (r) => {
    e((a) => {
      const i = { ...a.pausedCharacters };
      return delete i[r], { pausedCharacters: i, lastCheckMessage: `角色 #${r} 已恢复，下次补单时生效。` };
    });
  }, replenishFromSnapshot: async (r, a) => {
    const { userId: i, phase: l } = t();
    if (!i || l === "checking") throw new Error("请先登录并等待当前检查完成");
    if (!Number.isFinite(Date.parse(a))) throw new Error("请先重新统计");
    let s = { filled: 0, placed: 0 };
    if (!await sr(i, async (o) => {
      const c = () => {
        if (o(), ee.assertAccount(i), t().userId !== i) throw new Error("账号已切换，已停止补单");
      };
      try {
        c(), s = await Eo(t, e, i, r, a, c);
      } finally {
        t().userId === i && t().phase === "checking" && e({ phase: "paused", progress: null });
      }
    })) throw new Error("另一个页面正在检查或补单，请稍后重新统计");
    return s;
  } }));
  async function Eo(e, t, r, a, i, l) {
    const s = e(), o = fr(r);
    if (o != null && o.scanTime && Date.parse(o.scanTime) >= Date.parse(i)) throw new Error("该次明细已用作补单基准，请先重新统计");
    const c = Mt(r);
    if (a.some((f) => {
      var k;
      return ((k = c[st(f)]) == null ? void 0 : k.at) >= Date.parse(i);
    })) throw new Error("当前明细含已处理的挂单，请先重新统计");
    if (!o) return pr(r, a, i, t), t({ lastCheckAt: (/* @__PURE__ */ new Date()).toISOString(), lastCheckMessage: "已记录当前明细作为基准，下次统计后点击补单即可自动补充成交的挂单。" }), { filled: 0, placed: 0 };
    if (s.replaceShares <= 0) return t({ lastCheckMessage: "未设置「重挂固定股数」，已暂停：本次不撤单、不补单。" }), { filled: 0, placed: 0 };
    const d = new Set(Object.keys(c).map((f) => Number(f.split("-")[0]))), h = xo(o, a).filter((f) => !d.has(f.characterId)).sort((f, k) => k.currentAmount - f.currentAmount || f.price - k.price || k.orderId - f.orderId);
    if (h.length === 0) return pr(r, a, i, t), t({ lastCheckAt: (/* @__PURE__ */ new Date()).toISOString(), lastCheckMessage: `与上次明细对比没有成交的挂单（共 ${a.length} 张）。` }), { filled: 0, placed: 0 };
    t({ phase: "checking", progress: { current: 0, total: h.length, label: "根据上次明细补单" }, lastCheckMessage: `发现 ${h.length} 张挂单变化，正在核对…` });
    const u = /* @__PURE__ */ new Map();
    for (const f of h) f.kind === "full" && u.set(f.characterId, (u.get(f.characterId) ?? 0) + f.previousAmount);
    let m = /* @__PURE__ */ new Map();
    if (u.size) try {
      m = await Lo(Date.parse(o.scanTime ?? o.time), r, u, l);
    } catch {
      l();
      const f = "资金日志读取失败或不完整，无法排除主动撤单。本次未补单，请稍后重试。";
      throw t({ lastCheckMessage: f }), new Error(f);
    }
    let p = 0, w = 0;
    const g = [], _ = /* @__PURE__ */ new Set(), v = new Map(a.map((f) => [st(f), f])), b = /* @__PURE__ */ new Map();
    for (const f of a) {
      const k = f.characterId, S = b.get(k) ?? /* @__PURE__ */ new Set();
      S.add(f.orderId), b.set(k, S);
    }
    for (const [f, k] of h.entries()) {
      l();
      const { characterId: S, characterName: M, orderId: A, type: z, price: P } = k, T = { characterId: S, characterName: M, orderId: A, type: z, price: P, filledAmount: k.filledAmount, originalAmount: k.previousAmount }, U = (F) => {
        g.push(fn({ ...T, kind: "skip", status: "skipped", message: F }));
      };
      if (t({ progress: { current: f + 1, total: h.length, label: `核对 ${he(M)}` } }), k.kind === "full") {
        const F = m.get(S);
        if (!F || F.cancelled || F.uncertain || F.shares !== u.get(S)) {
          p++, U(F != null && F.cancelled ? "检测到主动撤单，不补单。" : "资金日志无法确认消失订单全部被动成交，已跳过。");
          continue;
        }
      }
      const J = zo(s, S);
      if (!J || s.pausedCharacters[S]) {
        U("该角色已剔除或暂停。");
        continue;
      }
      const L = Math.floor(J.replaceShares), R = J.replacePrice || P;
      if (!Number.isSafeInteger(L) || L <= 0 || !Number.isFinite(R) || R <= 0 || !Number.isFinite(J.maxPrice) || Math.max(P, R) > J.maxPrice || k.currentAmount >= L) {
        U("价格或股数不符合补单配置。");
        continue;
      }
      const ae = Ni(S, R), y = b.get(S);
      if (_.has(S) || y && (y.size > 1 || !y.has(A))) {
        U("该角色已有其他买单或本轮已处理。");
        continue;
      }
      _.add(S);
      const B = st(k);
      let V = !1;
      try {
        const F = await Et(S, r), de = F.find((ue) => ue.Id === A);
        if (k.kind === "full" ? de : !de || de.Amount !== k.currentAmount || de.Price !== P || de.Type !== z) {
          U("原单状态已变化，未撤单或补单。");
          continue;
        }
        const we = (ue) => Ni(S, ue.Price) === ae;
        if (F.length > (de ? 1 : 0)) {
          U("实时委托中已有其他买单。");
          continue;
        }
        if (l(), lr(r, B, "已处理"), de) {
          const ue = await Ja(A, l);
          if (l(), ue.State !== 0) throw new Error(ue.Message || "撤销剩余挂单失败");
          if (V = !0, v.delete(B), (await Et(S, r)).length > 0) {
            U("撤单后仍有买单，已停止重挂，请核对。");
            continue;
          }
        }
        l();
        const ye = await Yr(S, R, L, z === 1, l);
        if (l(), ye.State !== 0) throw new Error(ye.Message || "补单失败");
        w++;
        let pe = !1;
        try {
          const ue = (await Et(S, r)).filter((X) => we(X) && X.Type === z && X.Amount <= L && !F.some((Ne) => Ne.Id === X.Id));
          if (ue.length === 1) {
            const X = ue[0], Ne = { characterId: S, characterName: M, level: k.level, orderId: X.Id, price: X.Price, amount: X.Amount, type: z };
            v.set(st(Ne), Ne), pe = !0;
          }
        } catch {
        }
        g.push(fn({ ...T, price: R, kind: V ? "replace" : "fill", status: "success", message: `已补挂 ${L} 股。${pe ? "" : "新单号尚未确认，请核对委托。"}` }));
      } catch (F) {
        l();
        const de = F instanceof Error ? F.message : "补单失败";
        g.push(fn({ ...T, kind: "error", status: "failed", message: `${V ? "已撤销原单。" : ""}${de}，请核对委托，不自动重试。` }));
      }
    }
    l(), pr(r, Array.from(v.values()), i, t);
    const N = g.filter((f) => f.status === "failed").length;
    return t((f) => ({ phase: "paused", progress: null, events: Ao(f.events, g), lastCheckAt: (/* @__PURE__ */ new Date()).toISOString(), lastCheckMessage: `明细变化 ${h.length} 张，补挂 ${w} 张，跳过 ${h.length - w - N} 张，异常 ${N} 张。` + (p ? `其中 ${p} 张涉及主动撤单或资金日志无法确认成交。` : "") })), { filled: h.length, placed: w };
  }
  const $o = ["initialized", "baselineComplete", "globalMaxPrice", "replacePrice", "replaceShares", "characterOverrides", "trackedOrders", "events", "lastCheckAt", "lastCheckMessage", "pausedCharacters"];
  let ht = null, Pt = null;
  const xi = () => {
    ht !== null && (window.clearTimeout(ht), ht = null), Pt && (localStorage.setItem(Pt.key, Pt.value), Pt = null);
  };
  te.subscribe((e, t) => {
    !e.userId || e.userId !== t.userId || !$o.some((r) => e[r] !== t[r]) || (Pt = { key: wi(e.userId), value: JSON.stringify(e) }, ht !== null && window.clearTimeout(ht), ht = window.setTimeout(xi, 150));
  }), window.addEventListener("beforeunload", xi);
  async function Lo(e, t, r, a) {
    if (!Number.isFinite(e)) throw new Error("补单基准时间异常");
    const i = /* @__PURE__ */ new Map(), l = 100, s = /* @__PURE__ */ new Set();
    let o = 1 / 0, c, d;
    for (let h = 1; ; h++) {
      a();
      const u = await Os(h, l);
      a();
      const m = u.Value;
      if (u.State !== 0 || !Array.isArray(m?.Items) || m.CurrentPage != null && m.CurrentPage !== h || d != null && d !== m.TotalPages || c != null && c !== m.TotalItems) throw new Error("资金日志分页异常");
      if (c = m.TotalItems, d = m.TotalPages, d != null && (!Number.isSafeInteger(d) || d < 0 || m.Items.length > 0 && h > d)) throw new Error("资金日志页数异常");
      if (!m.Items.length) {
        if (d || c != null && s.size !== c) throw new Error("资金日志缺页");
        return i;
      }
      for (const w of m.Items) {
        if (w.UserId != null && w.UserId !== t) throw new Error("资金日志账号不匹配");
        const g = Date.parse(w.LogTime);
        if (!Number.isFinite(g) || g > o || !Number.isSafeInteger(w.Id) || s.has(w.Id)) throw new Error("资金日志时间或编号异常");
        if (o = g, s.add(w.Id), g < e) continue;
        const _ = Po(w);
        if (_ === "cancelBid" && (!Number.isSafeInteger(w.RelatedId) || w.RelatedId <= 0)) throw new Error("无法定位撤单角色");
        if (!r.has(w.RelatedId)) continue;
        const v = i.get(w.RelatedId) ?? { cancelled: !1, uncertain: !1, shares: 0 };
        if (_ === "cancelBid" && (v.cancelled = !0), _ === "passiveFill") {
          const b = he(w.Description).match(/成交\s*(\d+(?:,\d{3})*)\s*股/), N = Number(b?.[1].replace(/,/g, ""));
          Number.isSafeInteger(N) && N > 0 ? v.shares += N : v.uncertain = !0;
        }
        i.set(w.RelatedId, v);
      }
      const p = d != null ? h < d : c != null ? s.size < c : m.Items.length >= (m.ItemsPerPage || l);
      if (c != null && (p ? s.size >= c : s.size !== c)) throw new Error("资金日志缺页");
      if (!p || o < e) return i;
    }
  }
  const zo = (e, t) => {
    const r = e.characterOverrides[t];
    return r != null && r.skip ? null : { maxPrice: r?.maxPrice ?? e.globalMaxPrice, replacePrice: mn(r?.replacePrice ?? e.replacePrice), replaceShares: r?.replaceShares ?? e.replaceShares };
  };
  function Ni(e, t) {
    return `${e}:${Math.round(t * 100)}`;
  }
  function pr(e, t, r, a) {
    yo(t, e, r), eo(e), a({ trackedOrders: t, baselineComplete: !0 });
  }
  const Po = (e) => {
    const t = he(e.Description || "").split(/[（(]/)[0].trim();
    return /取消|撤销|撤单/.test(t) ? t.includes("买入") ? "cancelBid" : "other" : t.includes("买入成交") ? "activeBuy" : t.includes("买入委托") ? "passiveFill" : "other";
  }, gr = (e) => ke("scan:v1:" + (e ? "temple:" + e : "market"));
  async function pn(e, t) {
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
    }) : (t && localStorage.setItem(e, JSON.stringify(t)), t ?? JSON.parse(Ie(e) ?? "null"));
  }
  async function _i(e) {
    const t = gr("owner" in e ? e.owner : void 0);
    if (Ue) {
      const r = Je(t), a = ki(r);
      if (a && a.at > e.at) return;
      tt(t, JSON.stringify(e), r);
    }
    await pn(t, e);
  }
  function ki(e) {
    try {
      return e ? JSON.parse(e) : void 0;
    } catch {
      return;
    }
  }
  function Ii(e, t) {
    try {
      if (!e || !Number.isFinite(e.at) || !Array.isArray(e.rows)) return;
      const r = (a) => Number.isSafeInteger(a.characterId) && typeof a.name == "string" && Number.isFinite(a.level);
      if ("owner" in e) {
        if (t && e.owner === t && e.userName && Array.isArray(e.ignored) && [...e.rows, ...e.ignored].every((a) => r(a) && Number.isFinite(a.capacity) && Number.isFinite(a.assets) && (a.available === null || Number.isFinite(a.available)))) return e;
      } else if (t === void 0 && e.minimum > 0 && Number.isFinite(e.marketSize) && e.rows.every((a) => r(a) && a.price >= e.minimum && a.current >= e.minimum && Number.isFinite(a.total) && Number.isFinite(a.shares))) return e;
    } catch {
    }
  }
  async function Si(e) {
    const t = gr(e), r = Ii(await pn(t).catch(() => {
    }), e);
    if (!Ue) return r;
    const a = Je(t), i = Ii(ki(a), e);
    return i && (!r || i.at >= r.at) ? ((!r || JSON.stringify(r) !== a) && await pn(t, i).catch(() => {
    }), i) : (r && tt(t, JSON.stringify(r), a), r);
  }
  function vr(e, t = !1) {
    const r = (t ? "查询已中断，小圣杯已限流" : "查询已中断") + (e ? "，已保留上一次结果" : "，未保存不完整的结果");
    return re.info(r), r;
  }
  function br(e, t) {
    const r = ge(null), [a, i] = I(null), [l, s] = I("");
    function o(h) {
      if (!r.current) return r.current = new AbortController(), s(""), i(h), r.current.signal;
    }
    function c(h) {
      var u;
      ((u = r.current) == null ? void 0 : u.signal) === h && (r.current = null, i(null));
    }
    function d() {
      const h = r.current;
      h && (c(h.signal), h.abort(), s(vr(t)));
    }
    return q(() => {
      e || d();
    }, [e]), { progress: a, setProgress: i, notice: l, setNotice: s, start: o, finish: c, interrupt: d };
  }
  function Tt({ message: e }) {
    return e ? n("p", { role: "status", className: "rounded-lg border border-amber-400/30 bg-amber-500/10 p-2 text-xs text-amber-300", children: e }) : null;
  }
  function wr({ className: e, value: t, max: r = 100, rootColor: a = "bg-primary/20", indicatorColor: i = "bg-primary", ...l }) {
    const s = Math.min(100, Math.max(0, r > 0 ? (t || 0) / r * 100 : 0));
    return n("div", { role: "progressbar", "aria-valuenow": t ?? 0, "aria-valuemin": 0, "aria-valuemax": r, "data-slot": "progress", className: H("bg-primary/20 relative h-2 w-full overflow-hidden rounded-full", a, e), ...l, children: n("div", { "data-slot": "progress-indicator", className: H("h-full w-full flex-1 transition-all", i), style: { transform: `translateX(-${100 - s}%)` } }) });
  }
  const Ot = (e) => {
    const t = e > 0 ? 1e3 / e : 0;
    let r = 0;
    return async () => {
      if (!t) return;
      const a = Date.now(), i = Math.max(a, r);
      r = i + t;
      const l = i - a;
      l > 0 && await new Promise((s) => setTimeout(s, l));
    };
  }, Ci = 24, Ai = 12;
  async function Mi(e, t, r, a) {
    const i = Ot(Ci);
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
    return await Promise.all(Array.from({ length: Math.min(Ai, e) }, o)), t.throwIfAborted(), s;
  }
  async function yr(e) {
    var t;
    const r = await Xr(void 0, e);
    if (r.State !== 0 || !((t = r.Value) != null && t.Name) || !r.Value.Id) throw new Error(r.Message || "请先登录小圣杯");
    return r.Value;
  }
  async function gn(e, t, r) {
    const a = await Ha(encodeURIComponent(e), t, 50, void 0, r), i = a.Value;
    if (a.State !== 0 || !Array.isArray(i?.Items) || !Number.isSafeInteger(i.TotalPages) || i.TotalPages < 0 || !Number.isSafeInteger(i.TotalItems) || i.TotalItems < 0 || i.TotalPages > i.TotalItems + 1 || i.CurrentPage !== t) throw new Error(a.Message || "读取我的圣殿失败，请重试");
    return i;
  }
  async function Ei(e, t) {
    e.throwIfAborted();
    const r = await yr(e), a = /* @__PURE__ */ new Map(), i = await gn(r.Name, 1, e);
    e.throwIfAborted();
    const { TotalPages: l, TotalItems: s } = i, o = [i];
    let c = 2, d = 1, h = !1;
    t(1, Math.max(1, l));
    const u = Ot(16);
    async function m() {
      for (; !h && c <= l; ) {
        const p = c++;
        if (await u(), h) return;
        e.throwIfAborted();
        try {
          const w = await gn(r.Name, p, e);
          if (h) return;
          if (e.throwIfAborted(), w.TotalPages !== l || w.TotalItems !== s) throw new Error("圣殿列表有变，请重试");
          o[p - 1] = w, t(++d, l);
        } catch (w) {
          throw h = !0, w;
        }
      }
    }
    await Promise.all(Array.from({ length: Math.min(4, l - 1) }, m)), e.throwIfAborted();
    for (const [p, w] of o.entries()) {
      const g = p + 1;
      for (const _ of w.Items) {
        const v = _.CharacterId;
        if (_.UserId !== r.Id || !Number.isSafeInteger(v) || v <= 0 || a.has(v)) throw new Error("圣殿归属异常或分页重复，请重新查询");
        a.set(v, { temple: _, page: g });
      }
    }
    if (e.throwIfAborted(), a.size !== s) throw new Error("圣殿列表不完整，请重试");
    return { owner: r.Id, userName: r.Name, temples: a };
  }
  const xe = (e) => typeof e == "number" && Number.isFinite(e) && e > 0, $i = (e) => xe(e.current) && e.price < e.current;
  function To(e) {
    const t = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Set();
    for (const { characterId: a } of e) t.has(a) && r.add(a), t.add(a);
    return r;
  }
  function Li(e) {
    const t = /* @__PURE__ */ new Map();
    for (const r of e) {
      if (!xe(r.Price) || !Number.isSafeInteger(r.Amount) || r.Amount <= 0) continue;
      const a = `${r.Price}:${r.Type ?? 0}`, i = t.get(a);
      i ? i.Amount += r.Amount : t.set(a, { ...r });
    }
    return t;
  }
  function zi(e, t, r) {
    const a = Li(t);
    return Array.from(Li(e), ([i, l]) => {
      var s;
      return { ...l, mine: ((s = a.get(i)) == null ? void 0 : s.Amount) ?? 0 };
    }).sort((i, l) => r * (i.Price - l.Price));
  }
  async function Pi(e) {
    var t, r, a, i;
    const [l, s] = await Promise.all([ar(e), Ct(e).catch(() => null)]);
    if (l.State !== 0 || !Array.isArray((t = l.Value) == null ? void 0 : t.Bids) || !Array.isArray((r = l.Value) == null ? void 0 : r.Asks)) throw new Error(l.Message || "读取买卖单失败");
    const o = s?.State === 0 && Array.isArray((a = s.Value) == null ? void 0 : a.Bids) && Array.isArray((i = s.Value) == null ? void 0 : i.Asks) ? s.Value : null;
    return { bids: zi(l.Value.Bids, o?.Bids ?? [], -1), asks: zi(l.Value.Asks, o?.Asks ?? [], 1), personalLoaded: o !== null };
  }
  const mt = (e) => Number.isSafeInteger(e) && e >= 0, vn = [500, 2500, 12500];
  function Ti(e, t, r, a = 0) {
    if (t <= 0 || t >= r) return null;
    const i = Math.ceil(Math.max(0, t - e) / 2), l = r - t;
    return { goal: r, restore: i, upgrade: l, missing: a === null ? null : Math.max(0, i + l - a) };
  }
  function Oo(e, t) {
    return e.flatMap((r) => {
      const a = Ti(r.assets, r.capacity, t, r.available);
      return a ? [{ ...r, ...a }] : [];
    });
  }
  function Vo(e) {
    let t = null, r = 0, a = 0;
    for (const i of e) {
      if (!mt(i.Amount) || !Number.isFinite(i.Price) || i.Price < 0) throw new Error("卖单数据异常");
      if (i.Amount) {
        if (!xe(i.Price)) {
          a += i.Amount;
          continue;
        }
        r += i.Amount, t = t === null ? i.Price : Math.min(t, i.Price);
      }
    }
    return { lowest: t, shares: r, unpriced: a };
  }
  const ft = ["mine", "valhalla", "gensokyo", "asks"];
  async function Oi(e, t, r, a, i) {
    var l;
    if (t === "asks") {
      const d = await ar(e.characterId, i);
      if (d.State !== 0 || !Array.isArray((l = d.Value) == null ? void 0 : l.Asks)) throw new Error("卖单读取失败");
      Object.assign(e, Vo(d.Value.Asks));
      return;
    }
    const s = t === "mine" ? encodeURIComponent(a) : t === "valhalla" ? "tinygrail" : "blueleaf", o = await $s(e.characterId, s, i), c = o.Value;
    if (o.State !== 0 || c?.CharacterId !== e.characterId || !mt(c.Amount)) throw new Error("持股读取失败");
    if (t === "mine") {
      if (c.UserId !== r || !mt(c.Total) || c.Total < c.Amount) throw new Error("无法确认我的持股");
      e.held = c.Total, e.available = c.Amount;
    } else e[t] = c.Amount;
  }
  const Vi = (e) => ke(`temple-ignored:${e}`);
  function Di(e) {
    const t = Vi(e), r = JSON.parse(di(t, Ie(t)) ?? "[]");
    if (!Array.isArray(r) || !r.every((a) => Number.isSafeInteger(a) && a > 0)) throw new Error("忽略名单格式异常");
    return new Set(r);
  }
  function ji(e, t, r) {
    try {
      const a = Di(e);
      r ? a.add(t) : a.delete(t), ui(Vi(e), JSON.stringify([...a]));
    } catch {
      throw new Error("无法保存忽略名单，请检查浏览器本地存储");
    }
  }
  async function bn(e, t, r, a, i) {
    const l = [], s = e.map((d, h) => {
      const u = l.length;
      return ft.forEach((m, p) => {
        d[m === "mine" ? "held" : m === "asks" ? "shares" : m] === null && l.push(h * ft.length + p);
      }), l.length - u;
    }), o = s.filter(Boolean).length;
    let c = 0;
    return i?.("market", 0, o), Mi(l.length, a, (d) => {
      const h = l[d], u = e[Math.floor(h / ft.length)];
      return Oi(u, ft[h % ft.length], t, r, a);
    }, (d) => {
      --s[Math.floor(l[d] / ft.length)] === 0 && i?.("market", ++c, o);
    });
  }
  async function Do(e, t) {
    const { owner: r, userName: a, temples: i } = await Ei(e, (h, u) => t("temples", h, u));
    let l = /* @__PURE__ */ new Set(), s = !1;
    try {
      l = Di(r);
    } catch {
      s = !0;
    }
    const o = [], c = [];
    for (const { temple: h } of i.values()) {
      if (!mt(h.Assets) || !mt(h.Sacrifices) || !mt(h.CharacterLevel)) throw new Error("圣殿资产或角色等级异常，请重新查询");
      Ti(h.Assets, h.Sacrifices, vn[2]) && (l.has(h.CharacterId) ? c : o).push({ characterId: h.CharacterId, name: h.CharacterName || h.Name || "#" + h.CharacterId, level: h.CharacterLevel, assets: h.Assets, capacity: h.Sacrifices, held: null, available: null, valhalla: null, gensokyo: null, lowest: null, shares: null, unpriced: 0 });
    }
    const d = await bn(o, r, a, e, t);
    return { owner: r, userName: a, rows: o, ignored: c, ignoreUnavailable: s, partial: Vt(o), limited: d, at: Date.now(), checked: i.size };
  }
  function Vt(e) {
    return e.filter((t) => t.held === null || t.valhalla === null || t.gensokyo === null || t.shares === null).length;
  }
  async function jo(e, t, r) {
    t.throwIfAborted();
    const a = await yr(t);
    if (a.Id !== e.owner) throw new Error("账号已切换，请重新查询");
    const i = e.rows.map((s) => ({ ...s })), l = await bn(i, a.Id, a.Name, t, r);
    return t.throwIfAborted(), { ...e, userName: a.Name, rows: i, limited: l, partial: Vt(i) };
  }
  function Fo(e, t) {
    const r = e.rows.find((i) => i.characterId === t);
    if (!r) return e;
    ji(e.owner, t, !0);
    const a = e.rows.filter((i) => i !== r);
    return { ...e, rows: a, ignored: [r, ...e.ignored], partial: Vt(a) };
  }
  async function Uo(e, t, r) {
    const a = e.ignored.find((o) => o.characterId === t);
    if (!a) return e;
    const i = { ...a, held: null, available: null, valhalla: null, gensokyo: null, lowest: null, shares: null, unpriced: 0 }, l = await bn([i], e.owner, e.userName, r);
    if (r.throwIfAborted(), l) throw new Error("小圣杯已限流，请稍后再恢复");
    ji(e.owner, t, !1);
    const s = [...e.rows, i];
    return { ...e, rows: s, ignored: e.ignored.filter((o) => o !== a), partial: Vt(s) };
  }
  async function Wo(e, t) {
    const r = e.rows.find((l) => l.characterId === t);
    if (!r) return e;
    const a = { ...r, held: null, available: null };
    try {
      await Oi(a, "mine", e.owner, e.userName);
    } catch {
    }
    const i = e.rows.map((l) => l === r ? a : l);
    return { ...e, rows: i, partial: Vt(i) };
  }
  function Bo(e, t, r, a) {
    const i = t.trim().toLowerCase();
    return e.filter((l) => l.name.toLowerCase().includes(i) || String(l.characterId).includes(i)).sort((l, s) => {
      const o = l[r], c = s[r];
      if (o === null || c === null) return +(o === null) - +(c === null);
      const d = typeof o == "string" ? o.localeCompare(String(c), "zh-CN") : o - Number(c);
      return (a ? -d : d) || l.characterId - s.characterId;
    });
  }
  function Ro({ state: e }) {
    if (!e) return null;
    const t = e.y < 44;
    return n("div", { className: `pointer-events-none absolute z-50 -translate-x-1/2 whitespace-nowrap rounded-md border bg-popover px-2 py-1 text-[11px] leading-snug text-popover-foreground shadow-md ${t ? "" : "-translate-y-full"}`, style: { left: e.x, top: t ? e.y + 14 : e.y - 6 }, children: e.lines.map((r, a) => n("div", { className: a === 0 ? "font-medium" : "text-muted-foreground", children: r }, a)) });
  }
  function qo(e) {
    const [t, r] = I(320);
    return q(() => {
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
  const pt = (e) => Number.isInteger(e) ? e.toLocaleString() : e.toFixed(2);
  function wn({ slices: e, size: t = 132, thickness: r = 18, centerLabel: a, centerValue: i, formatValue: l, unit: s = "", selectedIndex: o = null, onSelect: c }) {
    const d = e.reduce((N, f) => N + f.value, 0), h = (t - r - 8) / 2, u = 2 * Math.PI * h, [m, p] = I(null), w = m ?? o, g = w === null ? void 0 : e[w], _ = (N) => d ? `${(100 * N / d).toFixed(1)}%` : "0%", v = (N) => c?.(o === N ? null : N);
    let b = 0;
    return n("div", { className: "tg-distribution", onMouseLeave: () => p(null), children: [n("div", { className: "relative", style: { width: t, height: t }, children: [n("svg", { width: t, height: t, className: "-rotate-90", "aria-hidden": "true", children: d > 0 && e.map((N, f) => {
      const k = N.value / d * u, S = e.length > 1 ? Math.min(2.5, k * 0.18) : 0, M = b;
      return b += k, n("circle", { cx: t / 2, cy: t / 2, r: h, fill: "none", stroke: N.color, strokeWidth: w === f ? r + 5 : r, strokeDasharray: `${k - S} ${u - k + S}`, strokeDashoffset: -M, opacity: w === null || w === f ? 1 : 0.35, className: "cursor-pointer transition-all", onMouseEnter: () => p(f), onMouseLeave: () => p(null), onClick: () => v(f) }, N.label);
    }) }), n("div", { className: "tg-ring-caption", children: [n("strong", { children: g ? g.label : i }), n("span", { children: g ? _(g.value) : a })] })] }), n("div", { className: "tg-legend", children: e.map((N, f) => n("button", { type: "button", "aria-pressed": o === f, title: `${N.label} · ${N.value} ${s} · ${_(N.value)}`, onMouseEnter: () => p(f), onMouseLeave: () => p(null), onFocus: () => p(f), onBlur: () => p(null), onClick: () => v(f), children: [n("i", { style: { background: N.color } }), n("span", { children: N.label }), n("strong", { children: l ? l(N.value) : pt(N.value) }), n("span", { children: _(N.value) })] }, N.label)) })] });
  }
  const xr = (e) => e === 0 ? "ST3" : `Lv.${e}`, Fi = 12, Dt = (e) => e === void 0 ? void 0 : Math.min(e, Fi), Ke = (e) => e >= Fi ? "Lv.12+" : xr(e);
  function yn(e) {
    const t = /* @__PURE__ */ new Map();
    for (const r of e) {
      const a = Dt(r?.level);
      a === void 0 || !Number.isInteger(a) || a < 0 || !(r.count > 0) || t.set(a, (t.get(a) ?? 0) + r.count);
    }
    return Array.from(t, ([r, a]) => ({ level: r, count: a })).sort((r, a) => a.level - r.level);
  }
  const Nr = (e) => ["#d2d2d2", "#45d216", "#70bbff", "#ffdc51", "#ff9800", "#d965ff", "#ff5555", "#e9ea54", "#4293e4", "#ffb851"][e] ?? (e >= 10 ? "#ffc107" : "#d2d2d2");
  function _r({ level: e }) {
    return e === void 0 ? n("small", { className: "tg-level tg-level-unknown", title: "尚未读取等级", children: "—" }) : n("small", { className: "tg-level", style: { backgroundColor: Nr(e) }, children: xr(e) });
  }
  const xn = (e) => {
    if (!Number.isFinite(e) || e <= 0) return 1;
    const t = 10 ** Math.floor(Math.log10(e)), r = e / t;
    return (r <= 1 ? 1 : r <= 2 ? 2 : r <= 2.5 ? 2.5 : r <= 5 ? 5 : 10) * t;
  }, Ho = (e, t, r = 5) => {
    let a = e, i = t;
    (!Number.isFinite(a) || !Number.isFinite(i)) && (a = 0, i = 1), i <= a && (i = a + 1);
    const l = xn((i - a) / Math.max(1, r - 1)), s = Math.floor(a / l) * l, o = Math.ceil(i / l) * l, c = [];
    for (let d = 0; s + l * d <= o + l * 1e-6; d++) {
      const h = s + l * d;
      c.push(Math.round(h * 1e6) / 1e6);
    }
    return { lower: s, upper: o, step: l, ticks: c };
  };
  function Jo(e) {
    const t = e.length ? Math.min(...e) : 0, r = e.length ? Math.max(...e) : 0, a = Math.max(r - t, r * 2e-3, 1), i = Math.max(1, Math.ceil(xn(a / 2))), l = t > 1 ? Math.max(1, Math.floor(xn(t / 4))) : 0, s = Math.max(l, (Math.floor(t / i) - 1) * i), o = (Math.ceil(r / i) + 2) * i, c = [s];
    for (let d = Math.ceil((s + i / 2) / i) * i; d <= o; d += i) c.push(d);
    return { lower: s, upper: o, ticks: c };
  }
  function Nn({ values: e, barValues: t, comparison: r, labels: a, height: i = 190, lineColor: l = "#f59e0b", barColor: s = "#3b82f6", lineLabel: o = "折线", barLabel: c = "柱状", formatValue: d, barFormatValue: h, formatTick: u, barFormatTick: m, emptyText: p = "暂无走势数据" }) {
    const w = ge(null), g = qo(w), [_, v] = I(null), b = { left: 62, right: 58, top: 12, bottom: 18 }, N = Math.max(10, g - b.left - b.right), f = Math.max(10, i - b.top - b.bottom), k = b.top + f;
    if (e.length === 0) return n("div", { ref: w, className: "flex items-center justify-center text-xs text-muted-foreground", style: { height: i }, children: p });
    const S = r?.values.filter((E) => E !== void 0 && Number.isFinite(E)) ?? [], M = Math.min(...e, ...S), A = Math.max(...e, ...S), z = Math.max((A - M) * 0.3, Math.abs(A) * 0.01, 1), P = Ho(Math.max(0, M - z), A + z, 5), T = Jo(t), U = T.upper - T.lower, J = e.length, L = N / Math.max(1, J), R = Math.max(1.5, Math.min(20, L * 0.5)), ae = (E) => b.left + (J === 1 ? N / 2 : E / (J - 1) * N), y = (E) => b.top + f - (E - P.lower) / (P.upper - P.lower) * f, B = (E) => k - (E - T.lower) / U * f, V = e.map((E, Z) => ({ x: ae(Z), y: y(E), value: E })), F = r?.values.map((E, Z) => E === void 0 ? null : { x: ae(Z), y: y(E) }) ?? [], de = F.map((E, Z) => E ? `${F[Z - 1] ? "L" : "M"} ${E.x} ${E.y}` : "").join(" "), we = V.map((E, Z) => `${Z === 0 ? "M" : "L"} ${E.x} ${E.y}`).join(" "), ye = V.length > 1 ? `${we} L ${V[V.length - 1].x} ${k} L ${V[0].x} ${k} Z` : "", pe = { fontSize: 9 }, ue = u ?? d ?? ((E) => pt(E)), X = m ?? h ?? ((E) => pt(E)), Ne = t.slice(0, J).map((E, Z) => {
      const Ce = ae(Z), _e = Math.max(E > 0 ? 1.5 : 0, k - B(E));
      return { key: Z, x: Ce - R / 2, y: k - _e, width: R, height: _e, centerX: Ce, value: E };
    }), it = (E) => {
      const Z = E.currentTarget.getBoundingClientRect(), Ce = E.clientX - Z.left;
      let _e = 0, Ae = Number.POSITIVE_INFINITY;
      V.forEach((Oe, Pn) => {
        const Mr = Math.abs(Oe.x - Ce);
        Mr < Ae && (Ae = Mr, _e = Pn);
      }), v((Oe) => Oe === _e ? Oe : _e);
    }, Se = _ !== null ? V[_] : void 0, C = _ ?? -1, j = t[C] ?? 0, Y = r?.values[C];
    return n("div", { ref: w, className: "relative w-full", children: [n("svg", { width: g, height: i, style: { display: "block" }, onMouseMove: it, onMouseLeave: () => v(null), children: [P.ticks.map((E, Z) => {
      const Ce = y(E);
      return n("g", { children: [n("line", { x1: b.left, y1: Ce, x2: g - b.right, y2: Ce, stroke: "currentColor", className: "text-border", strokeWidth: 1, strokeDasharray: Z === 0 ? void 0 : "3 3", opacity: 0.6 }), n("text", { x: b.left - 6, y: Ce + 3, textAnchor: "end", fill: "currentColor", className: "text-muted-foreground", style: pe, children: ue(E) })] }, `line-tick-${Z}`);
    }), T.ticks.map((E, Z) => {
      const Ce = B(E);
      return n("text", { x: g - b.right + 6, y: Ce + 3, textAnchor: "start", fill: s, opacity: 0.85, style: pe, children: X(E) }, `bar-tick-${Z}`);
    }), Ne.map((E) => n("rect", { x: E.x, y: E.y, width: E.width, height: E.height, rx: Math.min(2, E.width / 2), fill: s, opacity: _ === null || _ === E.key ? 0.62 : 0.2, className: "transition-opacity" }, `bar-${E.key}`)), ye && n("path", { d: ye, fill: l, opacity: 0.1 }), V.length > 1 && n("path", { d: we, fill: "none", stroke: l, strokeWidth: 2, strokeLinejoin: "round", strokeLinecap: "round" }), r && n("g", { fill: r.color, children: [n("path", { d: de, fill: "none", stroke: r.color, strokeWidth: 2, strokeDasharray: "5 3" }), F.map((E, Z) => E && n("circle", { cx: E.x, cy: E.y, r: _ === Z ? 4 : J > 20 ? 1.6 : 2.8 }, Z))] }), Se && n("line", { x1: Se.x, y1: b.top, x2: Se.x, y2: k, stroke: "currentColor", className: "text-muted-foreground", strokeWidth: 1, strokeDasharray: "3 3", opacity: 0.7 }), V.map((E, Z) => n("circle", { cx: E.x, cy: E.y, r: _ === Z ? 4 : V.length > 20 ? 1.6 : 2.6, fill: l, stroke: _ === Z ? "currentColor" : "none", className: _ === Z ? "text-foreground" : void 0, strokeWidth: _ === Z ? 1.5 : 0 }, `point-${Z}`)), a && a.length > 0 && n(K, { children: [n("text", { x: J === 1 ? ae(0) : b.left, textAnchor: J === 1 ? "middle" : "start", y: i - 4, fill: "currentColor", className: "text-muted-foreground", style: pe, children: a[0] }), J > 1 && n("text", { x: g - b.right, y: i - 4, textAnchor: "end", fill: "currentColor", className: "text-muted-foreground", style: pe, children: a[a.length - 1] })] })] }), n("div", { className: "mt-1 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[10px] text-muted-foreground", children: [n("span", { className: "flex items-center gap-1", children: [n("span", { className: "inline-block h-0.5 w-3 rounded-full", style: { background: l } }), o] }), r && n("span", { className: "flex items-center gap-1", children: [n("span", { style: { width: 13, borderTop: `2px dashed ${r.color}` } }), r.label] }), n("span", { className: "flex items-center gap-1", children: [n("span", { className: "inline-block size-2 rounded-sm", style: { background: s } }), c] })] }), n(Ro, { state: Se ? { x: Se.x, y: Se.y, lines: [a?.[_] ?? `#${_ + 1}`, `${o}：${d ? d(Se.value) : pt(Se.value)}`, ...r ? [`${r.label}：${Y === void 0 ? "—" : (d ?? pt)(Y)}`] : [], `${c}：${h ? h(j) : pt(j)}`] } : null })] });
  }
  function _n({ characterId: e, name: t, level: r, expanded: a, onToggle: i, detail: l = "买卖单" }) {
    const s = `在新标签页打开 ${t} 的 Bangumi 角色页`;
    return n("div", { className: "flex min-w-0 items-center gap-1", children: [n("button", { type: "button", className: "tg-book-toggle", "aria-expanded": a, title: `${xr(r)} · 单击展开或收起${l}`, onClick: i, children: [a ? n(je, { className: "size-3" }) : n(De, { className: "size-3" }), n("span", { className: "truncate", children: t }), n(_r, { level: r })] }), Number.isSafeInteger(e) && e > 0 && n("a", { className: "tg-character-link", href: `https://bangumi.tv/character/${e}`, target: "_blank", rel: "noopener noreferrer", title: s, "aria-label": s, children: n(so, { className: "size-3.5", "aria-hidden": "true" }) })] });
  }
  function Ui({ title: e, rows: t }) {
    const r = t.reduce((a, i) => Math.max(a, i.Amount), 1);
    return n("div", { className: "tg-side", children: [n("div", { className: "tg-side-head", children: [n("strong", { children: [e, " · ", t.length] }), n("span", { children: "股数" })] }), !t.length && n("p", { className: "p-3 text-center text-muted-foreground", children: ["暂无", e] }), t.map((a, i) => n("div", { className: "tg-quote", "data-mine": a.mine > 0, children: [n("i", { style: { width: `${a.Amount / r * 100}%` } }), n("span", { children: ["₵", Q(a.Price), a.Type === 1 ? " · 冰山" : ""] }), n("span", { className: "text-right", children: [a.mine > 0 && n("b", { className: "tg-mine", title: "我的委托股数", children: ["我 ", $(a.mine)] }), $(a.Amount)] })] }, i))] });
  }
  function Wi({ characterId: e }) {
    const [t, r] = I(0), [a, i] = I(null), [l, s] = I("");
    return q(() => {
      let o = !0;
      return i(null), s(""), Pi(e).then((c) => {
        o && i(c);
      }).catch((c) => {
        o && s(c instanceof Error ? c.message : "读取失败");
      }), () => {
        o = !1;
      };
    }, [e, t]), n("div", { className: "tg-book", children: [n("div", { className: "tg-book-tabs", children: [n("strong", { children: "市场盘口" }), a && n("span", { className: "tg-mine", children: a.personalLoaded ? "◆ 我的委托" : "个人委托读取失败，请刷新" }), n("button", { type: "button", className: "ml-auto flex items-center gap-1", disabled: !a && !l, onClick: () => r((o) => o + 1), children: [n(ct, { className: "size-3" }), "刷新"] })] }), a ? n("div", { className: "grid grid-cols-2 gap-2", children: [n(Ui, { title: "买单", rows: a.bids }), n(Ui, { title: "卖单", rows: a.asks })] }) : n("div", { role: "status", className: "py-3 text-center", children: l || "正在读取买卖单…" })] });
  }
  function ce(e) {
    const t = new Date(Date.parse(e) + 288e5);
    return t.setUTCDate(t.getUTCDate() - t.getUTCDay()), t.toISOString().slice(0, 10);
  }
  function Bi(e) {
    const t = /* @__PURE__ */ new Map();
    for (const r of e) {
      if (!r || typeof r.time != "string" || !Number.isFinite(Date.parse(r.time))) continue;
      const a = ce(r.time), i = t.get(a);
      (!i || Date.parse(r.time) > Date.parse(i.time)) && t.set(a, r);
    }
    return [...t.values()].sort((r, a) => Date.parse(a.time) - Date.parse(r.time));
  }
  async function Go(e) {
    const t = [];
    let r = 1, a = 1, i = 0;
    do {
      const c = await Vs(r, 50, e);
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
    const s = Array.from(l.values()).map((c) => ({ key: `${c.CharacterId}-${c.Id}`, characterId: c.CharacterId, auctionId: c.Id, quantity: Number.isSafeInteger(c.Amount) && c.Amount > 0 ? c.Amount : void 0, level: nt(c.Level) ? c.Level : void 0, characterName: c.Name || `#${c.CharacterId}`, price: c.Price, valhalla: c.Type, cost: c.Price * c.Type })), o = await Xo(s, e);
    return e != null && e.aborted ? null : { rows: o, summary: kn(o) };
  }
  function kr(e) {
    return e.quantity === void 0 ? void 0 : Math.round(e.price * 100) * e.quantity / 100;
  }
  function kn(e) {
    let t = 0;
    for (const r of e) {
      const a = kr(r);
      if (a === void 0) {
        t = NaN;
        break;
      }
      t += Math.round(a * 100);
    }
    return { spend: Number.isFinite(t) ? t / 100 : void 0, cost: e.reduce((r, a) => r + a.cost, 0), characters: e.length, shares: e.reduce((r, a) => r + a.valhalla, 0) };
  }
  const nt = (e) => e !== void 0 && Number.isSafeInteger(e) && e >= 0;
  function Ko(e) {
    const t = e.filter((r) => r && [r.cost, r.shares, r.characters].every(Number.isFinite));
    return Bi(t).map(({ levels: r, ...a }) => {
      const i = Array.isArray(r) ? r.filter((l) => l && nt(l.level) && Number.isSafeInteger(l.count) && l.count > 0) : [];
      return Number.isFinite(a.spend) || delete a.spend, i.length ? { ...a, levels: i } : a;
    });
  }
  function In(e) {
    const t = /* @__PURE__ */ new Map();
    for (const r of e) nt(r.level) && t.set(r.level, (t.get(r.level) ?? 0) + 1);
    return Array.from(t, ([r, a]) => ({ level: r, count: a })).sort((r, a) => a.level - r.level);
  }
  async function Xo(e, t) {
    const r = e.filter((l) => !nt(l.level)).map((l) => l.characterId), a = /* @__PURE__ */ new Map(), i = Ot(4);
    for (let l = 0; l < r.length && !(t != null && t.aborted) && (await i(), !(t != null && t.aborted)); l += 50) {
      const s = r.slice(l, l + 50);
      try {
        const o = await Ms(s, t);
        if (o.State !== 0 || !Array.isArray(o.Value)) break;
        for (const c of o.Value) {
          const d = c.CharacterId || c.Id;
          s.includes(d) && nt(c.Level) && a.set(d, c.Level);
        }
      } catch {
        break;
      }
    }
    return e.map((l) => a.has(l.characterId) ? { ...l, level: a.get(l.characterId) } : l);
  }
  async function Yo(e, t) {
    const r = e.slice(), a = Ot(8);
    let i = 0;
    return await Promise.all(Array.from({ length: 4 }, async () => {
      for (; i < e.length && !(t != null && t.aborted); ) {
        const l = i++, s = e[l];
        if (!nt(s.level)) {
          if (await a(), t != null && t.aborted) return;
          try {
            const o = await Ra(s.characterId, t);
            o.State === 0 && o.Value && "Level" in o.Value && nt(o.Value.Level) && (r[l] = { ...s, level: o.Value.Level });
          } catch {
          }
        }
      }
    })), r;
  }
  async function Ri(e) {
    if (!Number.isSafeInteger(e.auctionId) || e.auctionId <= 0 || !Number.isSafeInteger(e.characterId) || e.characterId <= 0) throw new Error("缺少有效的竞拍编号，请重新测算");
    const t = await Sn(e.characterId);
    if (t.auctionId !== e.auctionId) throw new Error("未找到对应的进行中竞拍，请重新测算");
    return t;
  }
  async function Sn(e) {
    if (!Number.isSafeInteger(e) || e <= 0) throw new Error("无效角色编号");
    const t = ce((/* @__PURE__ */ new Date()).toISOString()), [r, a] = await Promise.all([Ts([e]), Ls(e)]);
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
    if (t !== ce((/* @__PURE__ */ new Date()).toISOString())) throw new Error("拍卖已跨期，请重新测算");
    return { auctionId: l?.Id ?? null, characterId: e, price: l?.Price ?? 0, quantity: l?.Amount ?? 0, users: o, demand: c, valhalla: s.Total, floor: Number.isFinite(s.Price) ? Math.ceil(s.Price * 100 - 1e-8) / 100 : 0, period: t };
  }
  function jt(e, t, r) {
    return !Number.isFinite(t) || t <= 0 || Number(t.toFixed(2)) !== t ? "请输入大于零且最多两位小数的价格" : !Number.isSafeInteger(r) || r <= 0 || !Number.isFinite(t * r) ? "请输入有效的正整数股数" : t < e.floor ? `出价不能低于底价 ₵${e.floor}` : t === e.price && r === e.quantity ? "请修改价格或数量" : "";
  }
  async function Zo(e, t, r, a) {
    const i = jt(t, r, a);
    if (i) throw new Error(i);
    const l = await Ri(e);
    if (l.period !== t.period || l.price !== t.price || l.quantity !== t.quantity || l.valhalla !== t.valhalla || jt(l, r, a)) throw new Error("竞拍数据已变化，请重新测算后再修改");
    const s = await Ga(e.characterId, a, r);
    if (s.State !== 0) throw new Error(s.Message || "修改竞拍失败");
    return { ...e, price: r, quantity: a, valhalla: l.valhalla, cost: r * l.valhalla };
  }
  async function qi(e) {
    const t = await Pi(e);
    if (!t.personalLoaded) throw new Error("无法核对我的卖单，请刷新");
    let r = 0;
    const a = /* @__PURE__ */ new Map();
    for (const i of t.asks) {
      const l = Math.max(0, i.Amount - i.mine);
      l && a.set(i.Price, (a.get(i.Price) ?? 0) + l);
    }
    return Array.from(a, ([i, l]) => (r += l, { price: i, shares: l, cumulative: r }));
  }
  function Ir(e, t, r) {
    if (!Number.isSafeInteger(r) || r < 1 || !Number.isFinite(t) || t <= 0) return null;
    let a = r, i = 0;
    for (const l of e) {
      if (l.price > t) break;
      const s = Math.min(a, l.shares);
      if (i += Math.round(l.price * 100) * s, a -= s, !a) return i / 100;
    }
    return null;
  }
  function Hi(e, t, r) {
    return !Number.isSafeInteger(r) || r < 1 ? "请输入正整数股数" : !Number.isFinite(t) || t <= 0 || Number(t.toFixed(2)) !== t || !Number.isSafeInteger(Math.round(t * 100) * r) ? "请核对单价和金额" : e.kind === "buy" ? !e.levels.some((a) => a.price === t) || Ir(e.levels, t, r) === null ? "超过所选卖价的累计在售股数" : "" : r > e.info.valhalla ? "超过英灵殿可拍股数" : jt(e.info, t, r);
  }
  let Cn = !1;
  async function Qo(e, t, r, a) {
    const i = Hi(t, r, a);
    if (i) throw new Error(i);
    if (Cn) throw new Error("正在提交，请勿重复操作");
    Cn = !0;
    try {
      if ((await yr()).Id !== e) throw new Error("账号已切换，请重新查询");
      if (t.kind === "buy") {
        const s = await qi(t.characterId), o = Ir(t.levels, r, a), c = Ir(s, r, a);
        if (o === null || c === null || c > o) throw new Error("卖单已变化，股数不足或预计金额增加，请刷新后重新选择");
      } else {
        const s = t.info, o = await Sn(s.characterId);
        if (s.period !== o.period || s.auctionId !== o.auctionId || s.price !== o.price || s.quantity !== o.quantity || s.floor !== o.floor || s.valhalla !== o.valhalla || jt(o, r, a)) throw new Error("竞拍数据已变化，请刷新后重新核对");
      }
      const l = await (t.kind === "buy" ? Yr(t.characterId, r, a) : Ga(t.info.characterId, a, r)).catch(() => null);
      if (!l || !Number.isInteger(l.State)) throw new Error("提交结果未知，请核对委托，勿重复提交");
      if (l.State !== 0) throw new Error(l.Message || "提交失败，请检查账户");
      return t.kind === "buy" ? "限价买单已提交，请核对成交及剩余挂单。" : "竞拍已提交，请核对本期出价。";
    } finally {
      Cn = !1;
    }
  }
  const Xe = (e) => "₵" + Q(e);
  function Ji(e, t, r) {
    if (e.kind === "auction") return "合计 " + Xe(t * r);
    const a = Ir(e.levels, t, r);
    if (a === null) return "可买股数不足";
    const i = Math.round(t * 100) * r / 100;
    return "预计 " + Xe(a) + (a < i ? " · 限价上限 " + Xe(i) : "");
  }
  function ec(e) {
    const { row: t, busy: r } = e, [a, i] = I(0);
    return n("div", { className: "tg-book", children: [n("div", { className: "tg-book-tabs flex-wrap", children: [n("strong", { children: ["目标 ", $(t.goal), " 点"] }), n("span", { children: ["补至上限 ", $(t.restore), " 股 ＋ 提升上限 ", $(t.upgrade), " 股"] }), n("button", { type: "button", disabled: r, className: "ml-auto flex items-center gap-1", onClick: async () => {
      e.lock(!0);
      try {
        await e.refreshHolding(), i((l) => l + 1);
      } finally {
        e.lock(!1);
      }
    }, children: [n(ct, { className: "size-3" }), "刷新"] })] }), n("p", { className: "mb-2 text-muted-foreground", children: [t.missing === null || t.available === null ? "持股未读取，请核对后手动填写股数。" : "扣除可用活股 " + $(t.available) + " 股后，还需 " + $(t.missing) + " 股。", "买入和竞拍只提交委托，不会自动献祭。"] }), n(tc, { ...e }, a)] });
  }
  function tc({ row: e, owner: t, busy: r, lock: a, refreshHolding: i }) {
    const [l, s] = I(), [o, c] = I(), [d, h] = I("正在读取卖单…"), [u, m] = I("正在读取本期竞拍…"), [p, w] = I(), [g, _] = I(""), [v, b] = I(""), [N, f] = I(""), [k, S] = I(), [M, A] = I(""), z = ge(!1), P = e.characterId, T = e.missing ?? 0;
    q(() => {
      let L = !0;
      return qi(P).then((R) => {
        L && (s(R), R.length ? (w(R[0]), _(T ? String(Math.min(T, R[0].cumulative)) : "")) : h("暂无可直接买入的卖单"));
      }).catch((R) => {
        L && h(R.message);
      }), Sn(P).then((R) => {
        L && (c(R), f(String(R.price || R.floor || "")), b(String(R.quantity || Math.min(T, R.valhalla) || "")));
      }).catch((R) => {
        L && m(R.message);
      }), () => {
        L = !1;
      };
    }, [P, T]);
    async function U() {
      if (!(!k || r || z.current)) {
        z.current = !0, a(!0);
        try {
          A(await Qo(t, k.order, k.price, k.amount)), k.order.kind === "buy" && await i();
        } catch (L) {
          A(L instanceof Error ? L.message : "请核对提交结果");
        } finally {
          S(void 0), a(!1), z.current = !1;
        }
      }
    }
    function J(L, R, ae) {
      const y = Hi(L, R, ae);
      return n("div", { className: "flex flex-wrap items-center justify-between gap-1", children: [n("span", { children: y || Ji(L, R, ae) }), n(D, { type: "button", size: "sm", disabled: !!y, onClick: () => S({ order: L, price: R, amount: ae }), children: L.kind === "buy" ? "核对买入" : L.info.auctionId ? "核对改拍" : "核对竞拍" })] });
    }
    return n(K, { children: [n("fieldset", { className: "grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2", disabled: r || !!M || !!k, children: [n("section", { className: "tg-trade-side", children: [n("strong", { children: "卖单买入" }), p && l ? n(K, { children: [n("div", { className: "grid grid-cols-3", children: [n("span", { children: "限价" }), n("span", { children: "本档" }), n("span", { children: "累计可买" })] }), n("div", { className: "max-h-28 overflow-y-auto", children: l.map((L) => n("button", { type: "button", "aria-pressed": p.price === L.price, className: "tg-ask-tier", onClick: () => {
      w(L), _(T ? String(Math.min(T, L.cumulative)) : "");
    }, children: [n("span", { children: Xe(L.price) }), n("span", { children: $(L.shares) }), n("span", { children: $(L.cumulative) })] }, L.price)) }), n("label", { children: ["按 ≤ ", Xe(p.price), " 买入（股）", n(me, { type: "number", min: "1", step: "1", max: p.cumulative, value: g, onChange: (L) => _(L.currentTarget.value) })] }), J({ kind: "buy", characterId: P, levels: l }, p.price, Number(g))] }) : n("span", { children: d })] }), n("section", { className: "tg-trade-side", children: [n("strong", { children: "英灵殿拍卖" }), o ? n(K, { children: [n("div", { children: ["底价 ", Xe(o.floor), " · 可拍 ", $(o.valhalla), " 股"] }), n("div", { children: ["本期 ", o.users, " 人竞拍 · 共 ", $(o.demand), " 股"] }), n("div", { children: o.auctionId ? "我的出价 " + Xe(o.price) + " × " + $(o.quantity) + " 股" : "本期尚未出价" }), n("div", { className: "grid grid-cols-2 gap-2", children: [n("label", { children: ["出价（CC）", n(me, { type: "number", step: "0.01", min: o.floor || 0.01, value: N, onChange: (L) => f(L.currentTarget.value) })] }), n("label", { children: ["数量（股）", n(me, { type: "number", step: "1", min: "1", max: o.valhalla, value: v, onChange: (L) => b(L.currentTarget.value) })] })] }), J({ kind: "auction", info: o }, Number(N), Number(v))] }) : n("span", { children: u })] })] }), k && n("div", { className: "mt-3 flex flex-wrap items-center gap-2 text-amber-300", children: [n("span", { children: [e.name, " · ", k.order.kind === "buy" ? "限价买入" : k.order.info.auctionId ? "修改竞拍" : "首次竞拍", " ", Xe(k.price), " × ", $(k.amount), " 股，", Ji(k.order, k.price, k.amount), "。", k.order.kind === "buy" ? "未成交部分可能转为挂单。" : k.order.info.auctionId ? "将覆盖原出价，周六降低总额可能产生手续费。" : "以拍卖结算结果为准。"] }), n(D, { size: "sm", variant: "ghost", disabled: r, onClick: () => S(void 0), children: "取消" }), n(D, { size: "sm", disabled: r, onClick: U, children: r ? "提交中…" : k.order.kind === "buy" ? "确认买入" : "确认竞拍" })] }), M && n("div", { role: "status", className: "mt-2 text-amber-300", children: [M, " 再次操作前请刷新。"] })] });
  }
  const Ft = 50;
  function at({ data: e, height: t, renderItem: r, resetKey: a, className: i, locked: l = !1 }) {
    const [s, o] = I(0), c = ge(null), d = Math.max(1, Math.ceil(e.length / Ft));
    q(() => {
      o(0), c.current && (c.current.scrollTop = 0);
    }, [a]), q(() => {
      o((p) => Math.min(p, d - 1));
    }, [d]);
    const h = (p) => {
      const w = Math.max(0, Math.min(p, d - 1));
      o(w), c.current && (c.current.scrollTop = 0);
    }, u = s * Ft, m = e.slice(u, u + Ft);
    return n("div", { className: "flex flex-col", children: [n("div", { ref: c, style: { maxHeight: t }, className: i ?? "overflow-y-auto", children: m.map((p, w) => r(p, u + w)) }), e.length > Ft && n("div", { className: "flex flex-wrap items-center justify-between gap-2 border-t border-border/50 px-2 py-1.5 text-[11px] text-muted-foreground", children: [n("span", { children: ["第 ", u + 1, "–", Math.min(u + Ft, e.length), " 条 / 共", " ", e.length, " 条"] }), n("div", { className: "flex items-center gap-1", children: [n("button", { type: "button", disabled: l || s === 0, onClick: () => h(s - 1), className: "rounded px-2 py-0.5 transition-colors hover:bg-muted disabled:pointer-events-none disabled:opacity-40", children: "上一页" }), n("span", { className: "tabular-nums", children: [s + 1, " / ", d] }), n("button", { type: "button", disabled: l || s >= d - 1, onClick: () => h(s + 1), className: "rounded px-2 py-0.5 transition-colors hover:bg-muted disabled:pointer-events-none disabled:opacity-40", children: "下一页" })] })] })] });
  }
  const Gi = ["升至一级", "升至二级", "升至三级"], rc = [["name", "角色"], ["capacity", "固定资产 / 上限"], ["held", "我的持股"], ["missing", "还需股数"], ["valhalla", "英灵殿"], ["lowest", "最低卖价"], ["shares", "在售股数"], ["gensokyo", "幻想乡"]], $e = (e) => e === null ? "未读取" : $(e);
  function Ki(e) {
    const t = e.filter((a) => a.missing === null).length;
    if (t === e.length && t) return "还需 — 股 · " + t + " 座待核对";
    const r = e.reduce((a, i) => a + (i.missing ?? 0), 0);
    return "还需 " + $(r) + " 股" + (t ? " · 另有 " + t + " 座待核对" : "");
  }
  function nc({ scan: e, busy: t, lock: r, update: a, restore: i }) {
    const l = le(() => vn.map((f) => Oo(e.rows, f)), [e]), [s, o] = I(() => Math.max(0, l.findIndex((f) => f.length > 0))), [c, d] = I(""), [h, u] = I("missing"), [m, p] = I(!0), [w, g] = I(), [_, v] = I(!1);
    function b(f) {
      if (!t) try {
        a(Fo(e, f)), w === f && g(void 0);
      } catch (k) {
        re.error(k instanceof Error ? k.message : "忽略失败");
      }
    }
    const N = le(() => Bo(l[s], c, h, m), [l, s, c, h, m]);
    return n(K, { children: [n("div", { className: "flex flex-wrap items-center justify-between gap-1 text-xs text-muted-foreground", children: [n("span", { children: ["已检查 ", $(e.checked), " 座圣殿 · 仅列出上限低于目标的角色"] }), e.ignored.length > 0 && n(D, { type: "button", variant: "secondary", size: "sm", className: "h-7 text-xs", disabled: t, "aria-expanded": _, onClick: () => v(!_), children: ["已忽略 ", e.ignored.length, " ", _ ? n(je, {}) : n(De, {})] }), n("span", { children: ["账号 #", e.owner, " · ", new Date(e.at).toLocaleString("zh-CN", { hour12: !1 })] })] }), _ && e.ignored.length > 0 && n(fe, { icon: Ee, title: "已忽略的角色", hint: "所有等级共用，恢复时只查询该角色", children: n(at, { data: e.ignored, height: 180, locked: t, renderItem: (f) => n("div", { className: "flex items-center gap-2 border-t border-border/40 py-1 text-xs", children: [n("span", { className: "truncate font-medium", children: f.name }), n("span", { className: "text-muted-foreground", children: ["#", f.characterId] }), n(D, { type: "button", size: "sm", variant: "secondary", className: "ml-auto h-7 text-xs", disabled: t, "aria-label": `恢复 ${f.name}`, onClick: () => i(f.characterId), children: "恢复" })] }, f.characterId) }) }), n("div", { className: "grid grid-cols-3 gap-2", role: "group", "aria-label": "选择目标等级", children: Gi.map((f, k) => n("button", { type: "button", className: "tg-temple-tier", "aria-pressed": k === s, disabled: t, onClick: () => {
      o(k), g(void 0);
    }, children: [n("span", { children: [f, n("strong", { children: [$e(vn[k]), " 点"] })] }), n("small", { children: [$(l[k].length), " 座 · ", Ki(l[k])] })] }, f)) }), e.ignoreUnavailable && n(Tt, { message: "无法读取忽略名单，本次显示全部符合条件的角色。请检查浏览器本地存储。" }), e.partial > 0 && n("p", { role: "status", className: "text-xs text-amber-300", children: [e.limited && "小圣杯已限流，已停止后续请求。", e.partial, " 个角色的数据未读全，可点「补查缺项」仅查询缺失数据。"] }), n(fe, { icon: Ee, title: Gi[s] + "明细", hint: N.length + " 座 · " + Ki(N), action: n(me, { disabled: t, type: "search", className: "h-8 w-40 text-xs", placeholder: "角色名或编号", "aria-label": "搜索建塔角色", value: c, onChange: (f) => {
      d(f.currentTarget.value), g(void 0);
    } }), children: N.length ? n(K, { children: [n("p", { className: "mb-2 text-xs text-muted-foreground", children: "还需股数只扣除可用活股。补至上限每股恢复 2 点，提升上限每股 1 点。点击角色名可买入或竞拍。" }), n("div", { className: "rounded-lg border border-border/50", children: [n("div", { className: "tg-temple-grid tg-temple-head rounded-t-lg bg-muted/50", children: rc.map(([f, k]) => n("button", { type: "button", disabled: t, className: f === h ? "text-primary" : "hover:text-foreground", onClick: () => {
      p(f === h ? !m : f !== "name" && f !== "lowest"), u(f), g(void 0);
    }, children: [k, f === h && (m ? n(De, { className: "size-3" }) : n(je, { className: "size-3" }))] }, f)) }), n(at, { data: N, height: 455, locked: t, resetKey: [s, c, h, m].join(":"), renderItem: (f) => n("div", { className: "border-t border-border/40 hover:bg-muted/30", children: [n("div", { className: "tg-temple-grid tg-temple-row", children: [n("div", { className: "min-w-0 text-left", children: [n(_n, { characterId: f.characterId, name: f.name, level: f.level, detail: "卖单买入和英灵殿拍卖", expanded: w === f.characterId, onToggle: () => {
      t || g(w === f.characterId ? void 0 : f.characterId);
    } }), n("div", { className: "ml-4 flex items-center gap-2 text-[11px] text-muted-foreground", children: [n("span", { children: ["#", f.characterId] }), n("button", { type: "button", className: "hover:text-primary hover:underline", disabled: t || e.ignoreUnavailable, title: "所有等级均忽略，后续查询跳过该角色", "aria-label": `忽略 ${f.name}`, onClick: () => b(f.characterId), children: "忽略" })] })] }), n("div", { "data-label": "固定资产 / 上限", children: [$e(f.assets), " ", n("span", { className: "text-muted-foreground", children: ["/ ", $e(f.capacity)] }), n(wr, { className: "mt-1 h-1", value: f.capacity, max: f.goal, "aria-label": "上限达到目标的进度" })] }), n("span", { "data-label": "我的持股", children: [$e(f.held), f.available !== null && n("small", { className: "block text-muted-foreground", children: ["可用 ", $e(f.available)] })] }), n("strong", { "data-label": "还需股数", className: "text-primary", children: [f.missing === null ? "待核对" : $e(f.missing), n("small", { className: "block font-normal text-muted-foreground", children: ["补 ", $e(f.restore), " ＋ 升 ", $e(f.upgrade)] })] }), n("span", { "data-label": "英灵殿", children: $e(f.valhalla) }), n("span", { "data-label": "最低卖价", className: "tg-current", children: f.shares === null ? "未读取" : f.lowest === null ? "无报价" : "₵" + Q(f.lowest) }), n("span", { "data-label": "在售股数", children: [$e(f.shares), f.unpriced > 0 && n("small", { className: "block text-muted-foreground", children: ["冰山 ", $e(f.unpriced)] })] }), n("span", { "data-label": "幻想乡", children: $e(f.gensokyo) })] }), w === f.characterId && n(ec, { row: f, owner: e.owner, busy: t, lock: r, refreshHolding: async () => a(await Wo(e, f.characterId)) })] }, f.characterId) })] })] }) : n(Te, { icon: ot, title: c ? "没有匹配的角色" : "没有上限低于该目标的塔" }) })] });
  }
  function ac({ open: e, onOpenChange: t }) {
    const r = te((b) => b.userId), [a, i] = I(), l = a && (!r || r === a.owner) ? a : void 0;
    function s(b) {
      i(b), _i(b).catch(() => re.error("无法保存建塔结果，请检查浏览器存储空间"));
    }
    const [o, c] = I(!1), { progress: d, setProgress: h, notice: u, setNotice: m, start: p, finish: w, interrupt: g } = br(e, !!l);
    q(() => {
      if (!e || !r || o || d) return;
      let b = !0;
      const N = async () => {
        const k = await Si(r);
        !b || !k || i((S) => S?.owner === r && S.at > k.at ? S : k);
      };
      N();
      const f = rt([gr(r)], N);
      return () => {
        b = !1, f();
      };
    }, [e, r, o, d]);
    async function _(b) {
      if (!l || o) return;
      const N = p({ label: "正在恢复角色…", done: 0, total: 0, restoring: !0 });
      if (N) try {
        const f = await Uo(l, b, N);
        N.aborted || s(f);
      } catch (f) {
        N.aborted || m(f instanceof Error ? f.message : "恢复失败");
      } finally {
        w(N);
      }
    }
    async function v(b = !1) {
      if (o) return;
      const N = p({ label: b ? "正在补查缺项…" : "正在读取我的圣殿…", done: 0, total: 0 });
      if (N) try {
        const f = await (b && l ? jo.bind(null, l) : Do)(N, (k, S, M) => {
          N.aborted || h(k === "temples" ? { label: `正在读取圣殿 · 第 ${S} / ${M} 页`, done: 0, total: 0 } : { label: b ? "正在补查角色" : "正在查询角色", done: S, total: M });
        });
        if (N.aborted) return;
        if (f.limited) {
          if (l) return m(vr(!0, !0));
          re.info("查询已中断，小圣杯已限流，仅显示已读取的数据");
        }
        s(f);
      } catch (f) {
        if (N.aborted) return;
        const k = (f instanceof Error ? f.message : "查询失败") + (l ? "，已保留上一次结果" : "");
        m(k), re.error(k);
      } finally {
        w(N);
      }
    }
    return n(It, { open: e, onOpenChange: (b) => {
      o || (b || g(), t(b));
    }, children: n(St, { "data-tool": "temple", "aria-label": "建塔补充", className: "sm:max-w-5xl", children: [n(zt, { icon: ot, title: "建塔补充", description: "按固定资产上限筛选目标等级，计算补充和升级所需的股数。", children: n("div", { className: "tg-actions", children: [!d && !!(l != null && l.partial) && n(D, { size: "sm", variant: "secondary", disabled: o, title: "保留已读取的持股和报价，仅补查缺项", onClick: () => v(!0), children: "补查缺项" }), d ? n(D, { size: "sm", variant: "secondary", onClick: g, children: [n(Lt, {}), "中断查询"] }) : n(D, { size: "sm", disabled: o, onClick: () => v(), children: [n(ct, {}), l ? "重新查询" : "查询我的塔"] })] }) }), n("div", { className: "tg-body", children: [n(Tt, { message: u }), d ? n("div", { className: "grid gap-2 text-xs text-muted-foreground", children: [n("span", { children: [d.label, " ", d.total > 0 && d.done + " / " + d.total] }), d.total > 0 && n(wr, { "aria-label": "已查询角色数", value: d.done, max: d.total })] }) : null, l ? (!d || d.restoring) && n("div", { className: "contents", children: n(nc, { scan: l, busy: o || !!d, lock: c, update: s, restore: _ }, l.at) }) : !d && n(Te, { icon: Ee, title: "点击「查询我的塔」查看升级所需股数", hint: "查询仅读取数据，买入和竞拍需手动确认。" })] })] }) });
  }
  const Sr = (e) => ke("guidepost-weeks:" + e);
  function An(e) {
    if (!e) return [];
    const t = JSON.parse(e);
    if (!Array.isArray(t) || t.some((r) => !r || !/^\d{4}-\d\d-\d\d$/.test(r.week) || ce(r.week) !== r.week || !Number.isSafeInteger(r.shares) || r.shares <= 0 || !Number.isSafeInteger(r.cents) || r.cents <= 0)) throw new Error("道标周统计数据异常");
    return t;
  }
  const Ut = (e, t) => Sr(e) + ":" + t;
  function Xi(e) {
    const t = [Sr(e)];
    if (Ue) for (const r of ["tinygrail.com", "www.tinygrail.com", "bangumi.tv", "www.bangumi.tv", "bgm.tv", "www.bgm.tv"]) t.push(Ut(e, "https://" + r)), r.endsWith("tinygrail.com") && t.push(Ut(e, "http://" + r));
    return t;
  }
  function Yi(e) {
    var t;
    const r = An(Ie(Sr(e)));
    if (!Ue) return r;
    const a = Ut(e, location.origin), i = Je(a), l = new Map(An(i).map((o) => [o.week, o]));
    for (const o of r) (((t = l.get(o.week)) == null ? void 0 : t.shares) ?? 0) < o.shares && l.set(o.week, o);
    const s = [...l.values()];
    return s.length && tt(a, JSON.stringify(s), i), s;
  }
  function ic(e, t, r, a = (/* @__PURE__ */ new Date()).toISOString()) {
    const i = Math.round(r * 100) * t;
    if (!Number.isSafeInteger(e) || e <= 0 || !Number.isSafeInteger(t) || t <= 0 || !Number.isSafeInteger(i) || i <= 0) return !1;
    try {
      const l = ce(a), s = Yi(e), o = s.find((c) => c.week === l);
      return o ? (o.shares += t, o.cents += i) : s.push({ week: l, shares: t, cents: i }), localStorage.setItem(Sr(e), JSON.stringify(s)), Ue && tt(Ut(e, location.origin), JSON.stringify(s)), !0;
    } catch {
      return !1;
    }
  }
  function Zi(e, t = (/* @__PURE__ */ new Date()).toISOString()) {
    try {
      const r = ce(t), a = new Map(Yi(e).map((s) => [s.week, s]));
      if (Ue) {
        for (const s of Xi(e).slice(1)) if (s !== Ut(e, location.origin)) for (const o of An(Je(s))) {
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
  class Qi extends Error {
  }
  function el(e) {
    if (!xe(e)) throw new Error("请输入大于 0 的价格");
  }
  async function lc(e) {
    var t, r, a;
    const i = await qa(1, 1, { signal: e }), l = (t = i.Value) == null ? void 0 : t.TotalItems;
    if (i.State !== 0 || !Number.isSafeInteger(l) || l < 1) throw new Error(i.Message || "无法获取市场角色总数");
    e.throwIfAborted();
    const s = await qa(1, l, { timeout: 45e3, signal: e }), o = (r = s.Value) == null ? void 0 : r.Items;
    if (s.State !== 0 || ((a = s.Value) == null ? void 0 : a.TotalItems) !== l || !Array.isArray(o) || o.length !== l || o.some((c) => !Number.isSafeInteger(c.Id) || c.Id <= 0 || !Number.isFinite(c.Current) || !Number.isSafeInteger(c.Level) || c.Level < 0) || new Set(o.map((c) => c.Id)).size !== l) throw new Error(s.Message || "全市场行情不完整或角色数量有变，请重新扫描");
    return o;
  }
  async function tl(e, t, r) {
    var a;
    const i = await ar(e.Id, r);
    if (i.State !== 0 || !Array.isArray((a = i.Value) == null ? void 0 : a.Bids)) throw new Error(i.Message || "读取买单失败");
    let l = 0, s = 0, o = 0;
    for (const c of i.Value.Bids) !xe(c.Price) || c.Price < t || !Number.isSafeInteger(c.Amount) || c.Amount <= 0 || (l = Math.max(l, c.Price), s += c.Amount, o += Math.round(c.Price * 100) * c.Amount);
    return s ? { characterId: e.Id, name: e.Name || "#" + e.Id, current: e.Current, level: e.Level, price: l, shares: s, total: o / 100, checkedAt: Date.now() } : null;
  }
  async function rl(e, t, r) {
    el(t);
    const a = await Ra(e, r), i = a.Value;
    if (a.State !== 0 || i?.Id !== e || !("Current" in i) || !Number.isSafeInteger(i.Level) || i.Level < 0 || !xe(i.Current)) throw new Error(a.Message || "无法确认目标角色行情，请重新扫描");
    if (i.Current < t) throw new Error("角色现价已低于门槛，请重新扫描");
    const l = await tl(i, t, r);
    if (!l) throw new Error("已无符合门槛的买单，请重新扫描");
    return l;
  }
  async function sc(e, t, r) {
    el(e);
    const a = await lc(t), i = Date.now(), l = a.filter((d) => d.Current >= e).sort((d, h) => h.Current - d.Current), s = [];
    let o = 0, c = 0;
    if (r(0, l.length), await Mi(l.length, t, async (d) => {
      const h = await tl(l[d], e, t);
      h && s.push(h);
    }, (d, h) => {
      h || c++, r(++o, l.length);
    })) throw new Qi("小圣杯已限流，请稍后再试");
    if (c && c === l.length) throw new Error("所有盘口读取失败，请稍后重试");
    return s.sort((d, h) => h.price - d.price || h.shares - d.shares || d.characterId - h.characterId), { rows: s, at: i, minimum: e, marketSize: a.length, candidates: l.length, failed: c };
  }
  const nl = 100;
  function oc(e, t, r = !0) {
    const a = t.trim();
    return e.filter((i) => (!r || i.refine >= 10) && (i.name.includes(a) || String(i.id).includes(a)));
  }
  function al(e, t, r) {
    return e.UserId === t && Number.isSafeInteger(e.CharacterId) && e.CharacterId > 0 && Number.isInteger(e.CharacterLevel) && e.CharacterLevel >= 0 && e.CharacterLevel + 2 >= r && Number.isSafeInteger(e.Assets) && e.Assets >= nl && Number.isSafeInteger(e.Sacrifices) && e.Sacrifices > 0;
  }
  async function cc(e, t, r) {
    const { owner: a, temples: i } = await Ei(t, r), l = [];
    for (const { temple: s, page: o } of i.values()) al(s, a, e) && l.push({ owner: a, page: o, id: s.CharacterId, name: s.CharacterName || s.Name || "#" + s.CharacterId, level: s.CharacterLevel, refine: s.Refine || 0, assets: s.Assets, capacity: s.Sacrifices, missing: Math.max(0, s.Sacrifices - s.Assets) });
    return l.sort((s, o) => s.missing - o.missing || o.refine - s.refine || o.assets - s.assets || s.id - o.id);
  }
  let Mn = !1;
  async function dc(e, t, r) {
    var a;
    if (Mn) throw new Error("正在使用道标，请勿重复提交");
    Mn = !0;
    try {
      const i = await yr();
      if (i.Id !== e.owner) throw new Error("登录账号已切换，请重新选择");
      const [l, s] = await Promise.all([gn(i.Name, e.page), rl(t.characterId, r)]), o = l.Items.find((u) => u.CharacterId === e.id);
      if (!o || !al(o, i.Id, s.level) || o.Assets !== e.assets || o.CharacterLevel !== e.level || o.Sacrifices !== e.capacity) throw new Error("消耗角色的固定资产、等级或位置已变化，请重新选择");
      if (s.level !== t.level || s.price < t.price) throw new Error("目标等级变化或最高买价下降，请重新确认行情");
      const c = await Ks(e.id, s.characterId).catch(() => null);
      if (!c || !Number.isInteger(c.State)) throw new Error("道标提交结果未知，请核对道具和持股后再操作，切勿重复提交");
      if (c.State !== 0) throw new Error(c.Message || "使用道标失败，请核对道具和今日次数");
      const d = (a = c.Value) == null ? void 0 : a.Amount;
      if (!Number.isSafeInteger(d) || d <= 0) return (c.Message || "道标已使用") + "，未返回有效股数，本次未计入周统计";
      const h = ic(i.Id, d, s.price);
      return "道标成功，获得「" + s.name + "」" + d + " 股" + (h ? "" : "，本次周统计未能保存");
    } finally {
      Mn = !1;
    }
  }
  function uc({ target: e, minimum: t, busy: r, lock: a, finish: i }) {
    const [l, s] = I("正在复核现价和买单…"), [o, c] = I(), [d, h] = I([]), [u, m] = I(), [p, w] = I(""), [g, _] = I(!0), [v, b] = I(""), N = ge(!1);
    q(() => {
      const S = new AbortController(), { signal: M } = S;
      let A = !0;
      async function z() {
        const P = await rl(e.characterId, t, M);
        if (M.aborted) return;
        c(P), s("正在读取我的圣殿…");
        const T = await cc(P.level, M, (U, J) => s("正在读取我的圣殿 " + U + " / " + J));
        M.aborted || (h(T), s(""));
      }
      return z().catch((P) => {
        M.aborted || (b(P instanceof Error ? P.message : "读取失败，请重试"), s(""));
      }).finally(() => {
        A = !1;
      }), () => {
        S.abort(), A && vr(!0);
      };
    }, [e, t]);
    async function f() {
      if (!(!u || !o || N.current || v)) {
        N.current = !0, a(!0);
        try {
          const S = await dc(u, o, t);
          i(S, u.owner);
        } catch (S) {
          b(S instanceof Error ? S.message : "使用失败，请核对道具和持股"), m(void 0);
        } finally {
          a(!1), N.current = !1;
        }
      }
    }
    const k = oc(d, p, g);
    return n("div", { className: "tg-body", tabIndex: -1, children: [n(fe, { icon: Fe, title: "道标目标", action: n(D, { size: "sm", variant: "secondary", disabled: r, onClick: () => i(), children: "返回明细" }), children: [n("div", { className: "flex flex-wrap items-center gap-2 text-sm", children: [n("strong", { children: e.name }), n(_r, { level: (o ?? e).level }), o && n(K, { children: [n("span", { className: "tg-current", children: ["现价 ₵", Q(o.current)] }), n("strong", { className: "text-primary", children: ["最高买价 ₵", Q(o.price)] }), n("span", { children: ["达标 ", $(o.shares), " 股"] })] })] }), n("p", { className: "mt-2 text-xs text-muted-foreground", children: "每次消耗 100 点固定资产和 1 个虚空道标，命中可得 10–100 股。每日限 5 次，剩余次数和命中由小圣杯判定。" }), l && n("p", { role: "status", className: "mt-3 text-xs text-primary", children: l }), v && n("p", { role: "alert", className: "mt-3 text-sm text-amber-300", children: v })] }), o && !l && !v && n(fe, { icon: Ee, title: "手动选择消耗角色", hint: k.length + " 个可选", action: n("div", { className: "flex flex-wrap items-center gap-2", children: [n(D, { type: "button", size: "sm", className: "text-xs", variant: g ? "default" : "secondary", "aria-pressed": g, disabled: r, onClick: () => {
      _((S) => !S), m(void 0);
    }, children: "精炼 +10 及以上" }), n(me, { type: "search", className: "h-8 w-36 text-xs", "aria-label": "搜索消耗角色", placeholder: "角色名或编号", disabled: r, value: p, onChange: (S) => {
      w(S.currentTarget.value), m(void 0);
    } })] }), children: [n("p", { className: "mb-2 text-xs text-muted-foreground", children: ["角色等级 ≥ ", xr(Math.max(0, o.level - 2)), "，固定资产 ≥ 100。按距满塔差额升序，同差额优先高精炼。"] }), k.length ? n(at, { data: k, height: 270, resetKey: String(g) + ":" + p, locked: r, renderItem: (S) => n("button", { type: "button", disabled: r, "aria-pressed": u?.id === S.id, className: "tg-temple-choice", onClick: () => m(S), children: [n("span", { className: "flex min-w-0 items-center gap-2", children: [n("span", { className: "truncate", children: S.name }), n(_r, { level: S.level })] }), n("span", { className: "text-amber-300", children: ["精炼 +", S.refine] }), n("span", { children: ["固定 ", $(S.assets), " / ", $(S.capacity)] }), n("strong", { className: "text-primary", children: S.missing ? "还差 " + $(S.missing) : "已满塔" })] }, S.id) }) : n(Te, { icon: Ee, title: d.length ? "没有匹配的消耗角色" : "没有满足等级和固定资产要求的圣殿", hint: g && d.length ? "关闭「精炼 +10 及以上」可查看其他符合条件的圣殿" : void 0 }), n("div", { className: "mt-3 flex flex-wrap items-center justify-between gap-2 text-xs", children: [n("span", { "aria-live": "polite", children: u ? "消耗「" + u.name + "」固定资产 " + $(u.assets) + " → " + $(u.assets - nl) + "，目标「" + o.name + "」" : "选中一座圣殿后再确认消耗" }), n(D, { size: "sm", disabled: !u || r, onClick: f, children: [n(Fe, {}), r ? "正在复核并提交…" : "确认使用 1 个道标"] })] })] })] });
  }
  const il = ke("guidepost-price"), Ye = (e) => "₵" + Q(e), ll = (e) => new Date(e).toLocaleString("zh-CN", { hour12: !1 }), hc = [["name", "角色"], ["current", "现价"], ["price", "最高买价"], ["shares", "达标股数"], ["total", "达标金额"]];
  function En({ weeks: e }) {
    const t = e?.[e.length - 1];
    return n(fe, { icon: qe, title: "道标每周收获", hint: "周日 00:00 起 · 北京时间", children: [t && n("div", { className: "mb-1 flex flex-wrap items-center gap-2 text-xs tabular-nums", children: [n("span", { className: "text-muted-foreground", children: "本周" }), n("strong", { className: "text-primary", children: Ye(t.cents / 100) }), n("strong", { className: "text-sky-400", children: [$(t.shares), " 股"] })] }), n(Nn, { values: e?.map((r) => r.cents / 100) ?? [], barValues: e?.map((r) => r.shares) ?? [], labels: e?.map((r) => r.week), lineColor: "#66dfc2", barColor: "#60a5fa", height: 124, lineLabel: "获得价值", barLabel: "获得股数", formatValue: Ye, formatTick: (r) => "₵" + Q(r, { useWUnit: !0 }), barFormatValue: (r) => $(r) + " 股", barFormatTick: (r) => $(r), emptyText: e === void 0 ? "正在读取周统计…" : e === null ? "暂时无法读取周统计，请检查登录状态和本地存储" : "首次成功使用道标后显示每周收获" }), n("p", { className: "mt-1 text-center text-[11px] text-muted-foreground", children: "仅统计本机道标记录，按使用时最高买价估值" })] });
  }
  function mc({ scan: e, disabled: t, pick: r, weeks: a }) {
    const { rows: i } = e, [l, s] = I(null), [o, c] = I(), [d, h] = I("price"), [u, m] = I(!0), p = le(() => yn(i.map((g) => ({ level: g.level, count: 1 }))), [i]), w = le(() => i.filter((g) => l === null || Dt(g.level) === l).sort((g, _) => (u ? -1 : 1) * (d === "name" ? g.name.localeCompare(_.name, "zh-CN") : g[d] - _[d])), [i, d, u, l]);
    return n(K, { children: [n("div", { className: "grid grid-cols-2 gap-2 sm:grid-cols-4", children: [n(be, { icon: Ee, label: "市场角色", value: $(e.marketSize), hint: "行情 " + ll(e.at) }), n(be, { icon: on, label: "现价达标", value: $(e.candidates), tone: "info" }), n(be, { icon: Fe, label: "双价达标", value: $(i.length), tone: "success" }), n(be, { icon: qe, label: "最高买价", value: i.length ? Ye(i[0].price) : "—", tone: "amount" })] }), e.failed > 0 && n("p", { role: "alert", className: "text-xs text-amber-300", children: [e.failed, " 个角色的买单读取失败，等级分布和明细仅含已核实的结果。"] }), i.length ? n(K, { children: [n("div", { className: "grid grid-cols-1 gap-3 sm:grid-cols-2", children: [n(En, { weeks: a }), n(fe, { icon: Ee, title: "角色等级分布", hint: "点击筛选明细", children: n(wn, { slices: p.map((g) => ({ label: Ke(g.level), color: Nr(g.level), value: g.count })), size: 128, thickness: 16, centerLabel: "角色数", centerValue: String(i.length), unit: "个角色", selectedIndex: l === null ? null : p.findIndex((g) => g.level === l), onSelect: (g) => {
      s(g === null ? null : p[g].level), c(void 0);
    } }) })] }), n(fe, { icon: Fe, title: "高价买单", hint: Ye(e.minimum) + " 起 · " + w.length + " 个角色", action: l !== null && n(D, { size: "sm", variant: "secondary", onClick: () => s(null), children: [Ke(l), " · 清除筛选"] }), children: [n("p", { className: "mb-2 text-xs text-muted-foreground", children: "股数与金额汇总所有达标买档。点击角色名查看实时盘口。" }), n("div", { className: "tg-orders rounded-lg border border-border/50", children: [n("div", { className: "tg-order-head rounded-t-lg border-b border-border/60 bg-muted/50", children: [hc.map(([g, _]) => n("button", { type: "button", onClick: () => {
      m(g === d ? !u : g !== "name"), h(g), c(void 0);
    }, className: "flex items-center gap-0.5 hover:text-foreground " + (g === d ? "text-primary" : ""), children: [_, g === d && (u ? n(De, { className: "size-3" }) : n(je, { className: "size-3" }))] }, g)), n("span", { children: "操作" })] }), n(at, { data: w, height: 365, resetKey: d + u + ":" + l, renderItem: (g) => n("div", { className: "border-b border-border/40 last:border-0 hover:bg-muted/30", children: [n("div", { className: "tg-order-row", children: [n(_n, { ...g, expanded: o === g.characterId, onToggle: () => c(o === g.characterId ? void 0 : g.characterId) }), n("span", { className: "tg-current", children: Ye(g.current) }), n("strong", { className: "text-primary", title: "盘口读取时间 " + ll(g.checkedAt), children: Ye(g.price) }), n("span", { children: $(g.shares) }), n("span", { title: Ye(g.total), children: ["₵", Q(g.total, { useWUnit: !0 })] }), n(D, { size: "sm", variant: "secondary", className: "h-7 px-2 text-xs text-primary", disabled: t, onClick: () => r(g), children: [n(Fe, { className: "size-3" }), "道标"] })] }), o === g.characterId && n(Wi, { characterId: g.characterId })] }, g.characterId) })] })] })] }) : n(K, { children: [n(En, { weeks: a }), n(Te, { icon: ur, title: "未找到现价与买价均达到 " + Ye(e.minimum) + " 的角色" })] })] });
  }
  function fc({ open: e, onOpenChange: t }) {
    const [r, a] = I(() => {
      try {
        return Ie(il) ?? "";
      } catch {
        return "";
      }
    }), [i, l] = I(), { progress: s, setProgress: o, notice: c, setNotice: d, start: h, finish: u, interrupt: m } = br(e, !!i), [p, w] = I(), [g, _] = I(!1), [v, b] = I(), [N, f] = I(), k = Number(r);
    q(() => {
      if (!e || s || p || g) return;
      let M = !0;
      const A = async () => {
        const P = await Si();
        !M || !P || i && i.at >= P.at || (l(P), a((T) => !i || Number(T) === i.minimum ? String(P.minimum) : T));
      };
      A();
      const z = rt([gr()], A);
      return () => {
        M = !1, z();
      };
    }, [e, s, p, g, i]), q(() => {
      if (!e) {
        b(void 0), f(void 0);
        return;
      }
      let M = !0;
      return Xr().then((A) => {
        M && b((z) => {
          var P;
          return z ?? (A.State === 0 && ((P = A.Value) == null ? void 0 : P.Id) || null);
        });
      }).catch(() => {
        M && b((A) => A ?? null);
      }), () => {
        M = !1;
      };
    }, [e]), q(() => {
      if (!e || v === void 0) return;
      if (!v) {
        f(null);
        return;
      }
      const M = () => f(Zi(v));
      return M(), rt(Xi(v), M);
    }, [e, v]);
    async function S() {
      if (!xe(k)) return;
      const M = h({ done: 0, total: 0 });
      if (M) try {
        const A = await sc(k, M, (z, P) => {
          M.aborted || o({ done: z, total: P });
        });
        if (M.aborted) return;
        l(A), _i(A).catch(() => re.error("无法保存道标行情，请检查浏览器存储空间"));
        try {
          localStorage.setItem(il, r);
        } catch {
        }
      } catch (A) {
        if (M.aborted) return;
        if (A instanceof Qi) return d(vr(!!i, !0));
        const z = (A instanceof Error ? A.message : "扫描失败") + (i ? "，已保留上一次结果" : "");
        d(z), re.error(z);
      } finally {
        u(M);
      }
    }
    return n(It, { open: e, onOpenChange: (M) => {
      g || (M || m(), w(void 0), t(M));
    }, children: n(St, { "data-tool": "guidepost", "aria-label": "虚空道标", className: "sm:max-w-4xl", children: [n(zt, { icon: Fe, title: "虚空道标", description: "先筛全市场现价，再逐个核对最高买价。两项均须达到同一门槛。" }), p && i && n(uc, { target: p, minimum: i.minimum, busy: g, lock: _, finish: (M, A) => {
      w(void 0), A && (b(A), f(Zi(A))), M && (re.success(M), d(M));
    } }), n("div", { className: "tg-body", style: p ? { display: "none" } : void 0, children: [n("form", { className: "flex flex-wrap items-center gap-2", onSubmit: (M) => {
      M.preventDefault(), S();
    }, children: [n("label", { htmlFor: "tg-price-floor", className: "text-sm font-medium", children: "最低价 ₵" }), n(me, { id: "tg-price-floor", className: "h-8 min-w-20 flex-1", type: "number", inputMode: "decimal", step: "any", min: "0", placeholder: "输入单价", required: !0, value: r, disabled: !!s, onChange: (M) => a(M.currentTarget.value) }), s ? n(D, { type: "button", size: "sm", variant: "secondary", onClick: m, children: [n(Lt, {}), "中断查询"] }, "stop") : n(D, { type: "submit", size: "sm", disabled: !xe(k), children: [n(ur, {}), i ? "重新扫描" : "开始扫描"] }, "run")] }), n(Tt, { message: c }), s ? n("div", { className: "grid gap-2 text-xs text-muted-foreground", children: s.total ? n(K, { children: ["正在核对买单 ", s.done, " / ", s.total, n(wr, { value: s.done, max: s.total })] }) : "正在读取全市场角色现价…" }) : i ? n(K, { children: [i.minimum !== k && n("p", { className: "text-xs text-amber-300", children: "价格已改，重新扫描后生效。" }), n(mc, { scan: i, disabled: i.minimum !== k, pick: w, weeks: N }, i.at)] }) : n(K, { children: [n(En, { weeks: N }), n(Te, { icon: Fe, title: "输入最低价，查找高价买单", hint: "扫描只读取行情。使用道标前需要手选消耗角色并确认。" })] })] })] }) });
  }
  function pc({ row: e, onBusy: t, onSaved: r, close: a }) {
    const [i, l] = I(null), [s, o] = I(""), [c, d] = I(""), [h, u] = I(""), [m, p] = I(!1), [w, g] = I(!1), _ = ge(!1);
    if (q(() => {
      let S = !0;
      return Ri(e).then((M) => {
        S && (l(M), o(String(M.price)), d(String(M.quantity)));
      }).catch((M) => {
        S && u(M instanceof Error ? M.message : "读取竞拍失败");
      }), () => {
        S = !1;
      };
    }, [e]), !i) return n("div", { className: "tg-auction-editor", role: "status", children: h || "正在读取已有竞拍和英灵殿数据…" });
    const v = Number(s), b = Number(c), N = jt(i, v, b), f = v * b, k = async () => {
      if (!(N || _.current)) {
        if (!m) {
          p(!0);
          return;
        }
        _.current = !0, g(!0), t(!0);
        try {
          const S = await Zo(e, i, v, b);
          r(S);
        } catch (S) {
          u(S instanceof Error ? S.message : "提交未确认"), p(!1);
        } finally {
          t(!1), g(!1), _.current = !1;
        }
      }
    };
    return n("section", { className: "tg-auction-editor", children: [n("strong", { children: ["修改竞拍 · #", e.characterId, " ", he(e.characterName)] }), n("div", { className: "tg-auction-metrics", children: [["竞拍人数", $(i.users)], ["竞拍数量", $(i.demand)], ["英灵殿", $(i.valhalla)], ["底价", i.floor ? `₵${Q(i.floor)}` : "—"]].map(([S, M]) => n("div", { children: [S, n("strong", { children: M })] }, S)) }), n("div", { children: ["原竞拍　₵", Q(i.price), " × ", $(i.quantity), " 股　合计 ₵", Q(i.price * i.quantity)] }), n("fieldset", { disabled: w || !!h, className: "grid grid-cols-2 gap-3", children: [n("label", { children: ["价格（CC）", n(me, { type: "number", min: i.floor || 0.01, step: "0.01", value: s, onChange: (S) => {
      o(S.target.value), p(!1);
    } })] }), n("label", { children: ["数量（股）", n(me, { type: "number", min: "1", step: "1", value: c, onChange: (S) => {
      d(S.target.value), p(!1);
    } })] })] }), n("div", { className: "flex flex-wrap items-center gap-2", children: [n(D, { size: "sm", variant: "secondary", disabled: w || !!h, onClick: () => {
      d(String(i.valhalla)), p(!1);
    }, children: "填入英灵殿股数" }), n("strong", { children: ["新合计　", Number.isFinite(f) && f > 0 ? `₵${Q(f)}` : "—"] })] }), h ? n("div", { className: "text-red-300", role: "alert", children: [h, "。请核对原竞拍并重新测算，未自动重试。"] }) : N ? n("div", { children: N }) : m && n("div", { className: "text-amber-300", children: ["确认将出价改为 ₵", Q(v), " × ", $(b), " 股？周六降低总额可能产生手续费，以平台结算为准。"] }), n("div", { className: "flex justify-end gap-2", children: [n(D, { size: "sm", variant: "ghost", disabled: w, onClick: a, children: "取消修改" }), n(D, { size: "sm", disabled: !!N || w || !!h, onClick: k, children: [w && n(He, { className: "animate-spin" }), m ? "确认提交" : "核对修改"] })] })] });
  }
  const gc = ke("auction-cost-history"), $n = (e) => e === void 0 ? "—" : `₵${Q(e, { useWUnit: !0 })}`, vc = [["name", "角色"], ["price", "出价"], ["quantity", "我的股数"], ["spend", "当前竞拍 CC"], ["valhalla", "英灵殿"], ["cost", "所需 CC"]], Cr = ke("auction-cost-last");
  function Ln(e) {
    return e.rows.every((t) => t && typeof t.key == "string" && typeof t.characterName == "string" && Number.isSafeInteger(t.characterId) && Number.isSafeInteger(t.auctionId) && [t.price, t.cost, t.valhalla].every(Number.isFinite));
  }
  function bc({ owner: e, open: t, onOpenChange: r }) {
    const [a, i] = I([]), l = le(() => kn(a), [a]), [s, o] = I(null), [c, d] = I(!1), [h, u] = I(null), [m, p] = I(""), [w, g] = I(!1), [_, v] = I("cost"), [b, N] = I("desc"), { history: f, update: k, unclaimed: S, restore: M, clear: A } = hi(gc, e, Ko, t), [z, P] = I(!1), [T, U] = I(!1), { progress: J, notice: L, start: R, finish: ae, interrupt: y } = br(t, T), B = J === "measure", V = J === "levels", F = c || V;
    q(() => {
      if (!t || F || B || s) return;
      const C = () => {
        const j = dt(Cr, e, Ln);
        !j || ce(j.time) !== ce((/* @__PURE__ */ new Date()).toISOString()) || m && Date.parse(j.time) < Date.parse(m) || m === j.time && j.rows.filter((Y) => Y.level != null).length <= a.filter((Y) => Y.level != null).length || (p(j.time), i(j.rows), u(null), U(!0));
      };
      return C(), rt([Ve(Cr, e)], C);
    }, [t, e, F, B, s, m, a]);
    const de = le(() => [...a].sort((C, j) => {
      const Y = b === "desc" ? -1 : 1;
      switch (_) {
        case "name":
          return he(C.characterName).localeCompare(he(j.characterName)) * Y;
        case "price":
          return (C.price - j.price) * Y;
        case "spend":
        case "quantity":
          return C.quantity === void 0 ? j.quantity === void 0 ? 0 : 1 : j.quantity === void 0 ? -1 : (_ === "spend" ? kr(C) - kr(j) : C.quantity - j.quantity) * Y;
        case "valhalla":
          return (C.valhalla - j.valhalla) * Y;
        case "cost":
        default:
          return (C.cost - j.cost) * Y;
      }
    }), [a, _, b]), we = le(() => {
      var C;
      return yn(T ? In(a) : ((C = f[0]) == null ? void 0 : C.levels) ?? []);
    }, [a, T, f]), ye = we.reduce((C, j) => C + j.count, 0), pe = h === null ? de : de.filter((C) => Dt(C.level) === h), ue = [...f].reverse();
    function X(C, j) {
      i(C), p(j), U(!0);
      const Y = { id: ce(j), time: j, ...kn(C), levels: In(C) };
      dt(Cr, e, Ln, { userId: e, rows: C, time: j }), k([Y]);
    }
    async function Ne() {
      if (c) return;
      const C = R("levels");
      if (C) try {
        const j = await Yo(a, C);
        if (C.aborted) return;
        i(j);
        const Y = In(j);
        dt(Cr, e, Ln, { userId: e, rows: j, time: m }), k(f.filter((E) => E.time === m).map((E) => ({ ...E, levels: Y }))), Y.reduce((E, Z) => E + Z.count, 0) < a.length && re.info("部分等级读取失败，可再次点击补查");
      } finally {
        ae(C);
      }
    }
    const it = (C) => {
      _ === C ? N((j) => j === "desc" ? "asc" : "desc") : (v(C), N("desc"));
    };
    async function Se() {
      if (c) return;
      const C = R("measure");
      if (!C) return;
      o(null);
      const j = (/* @__PURE__ */ new Date()).toISOString();
      try {
        const Y = await Go(C);
        if (!Y || C.aborted) return;
        const E = (/* @__PURE__ */ new Date()).toISOString();
        if (ce(j) !== ce(E)) throw new Error("已跨拍卖结算周期，请重新测算");
        if (g(!1), u(null), await ee.verifyAccount(), C.aborted) return;
        X(Y.rows, E);
      } catch (Y) {
        if (C.aborted) return;
        se(Y instanceof Error ? Y.message : "测算拍卖费用失败");
      } finally {
        ae(C);
      }
    }
    return n(It, { open: t, onOpenChange: (C) => {
      if (!C && c) {
        re.info("正在提交竞拍修改，请稍候");
        return;
      }
      C || (y(), o(null)), r(C);
    }, children: n(St, { "data-tool": "auction", "aria-label": "竞拍查询", className: "sm:max-w-4xl", children: [n(zt, { icon: cr, title: "竞拍查询", description: "按本周出价，估算拍下英灵殿剩余股份所需的总额。", children: n(mi, { label: T ? "重新测算" : "测算", loading: B || V, interrupt: y, disabled: F, run: Se, count: f.length, expanded: z, toggle: () => P((C) => !C) }) }), n("div", { className: "tg-body", children: [n(Tt, { message: L }), S > 0 && n(D, { size: "sm", variant: "secondary", onClick: M, children: ["恢复本站旧历史 · ", S, " 期"] }), z && n(fe, { icon: dr, title: "历史与走势", hint: `${f.length} 期`, action: f.length > 0 ? n(D, { size: "sm", variant: "ghost", className: "h-7 text-xs text-muted-foreground", onClick: A, children: "清空" }) : null, children: [n("div", { className: H("mb-3 grid grid-cols-1 gap-4", f.length > 1 && "sm:grid-cols-2"), children: [f.length > 1 && n("div", { className: "min-w-0", children: [n("h3", { className: "mb-1 text-sm font-semibold", children: "竞拍金额与英灵殿股数走势" }), n(Nn, { height: 144, lineLabel: "所需 CC", barLabel: "英灵殿股数", values: ue.map((C) => C.cost), comparison: { values: ue.map((C) => C.spend), label: "总计花费 CC", color: "#58dfbd" }, barValues: ue.map((C) => C.shares), labels: ue.map((C) => ce(C.time)), formatValue: (C) => `₵${Q(C, { useWUnit: !0 })}`, barFormatTick: (C) => $(C), barFormatValue: (C) => `${$(C)} 股` })] }), n("div", { className: "min-w-0", children: [n("div", { className: "mb-1 flex flex-wrap items-center justify-between gap-1", children: [n("h3", { className: "text-sm font-semibold", children: "角色等级分布" }), T && ye < a.length && n(D, { size: "sm", variant: "secondary", disabled: F || B || !!s, onClick: Ne, children: V ? "读取中…" : `补查等级 · ${a.length - ye}` })] }), we.length ? n(wn, { size: 110, thickness: 17, centerLabel: T ? "已知等级" : "最近测算", centerValue: $(ye), unit: "个角色", slices: we.map(({ level: C, count: j }) => ({ label: Ke(C), value: j, color: Nr(C) })), selectedIndex: h === null ? null : we.findIndex((C) => C.level === h), onSelect: !T || F ? void 0 : (C) => {
      u(C === null ? null : we[C].level), o(null), g(!0);
    } }) : n("div", { className: "flex h-32 items-center justify-center text-xs text-muted-foreground", children: a.length ? "点击「补查等级」读取角色等级" : "暂无等级数据" })] })] }), f.length === 0 ? n(Te, { icon: dr, title: "暂无历史记录", className: "border-0" }) : n("div", { className: "tg-auction-history flex max-h-40 flex-col divide-y divide-border/50 overflow-y-auto rounded-lg border border-border/50", children: [n("div", { className: "flex flex-row items-center justify-between gap-x-2 px-2 py-1.5 text-[11px] text-muted-foreground", children: [n("span", { className: "flex-1", children: "测算时间 / 数量" }), n("span", { className: "tg-spend", children: "总计花费 CC" }), n("span", { className: "w-24 text-right", children: "所需 CC" }), n("span", { className: "w-20 text-right", children: "变化" })] }), f.map((C, j) => {
      const Y = f[j + 1], E = Y ? C.cost - Y.cost : null;
      return n("div", { className: "flex flex-row items-center justify-between gap-x-2 px-2 py-1.5 text-xs transition-colors hover:bg-muted/30", children: [n("div", { className: "flex min-w-0 flex-1 flex-col", children: [n("span", { className: "truncate font-medium", children: et(C.time, "simple") }), n("span", { className: "truncate text-[11px] text-muted-foreground", children: [C.characters, " 个角色 /", " ", $(C.shares), " 股"] })] }), n("span", { className: "tg-spend text-emerald-300", children: $n(C.spend) }), n("span", { className: "w-24 shrink-0 text-right font-medium tabular-nums", children: ["₵", Q(C.cost, { useWUnit: !0 })] }), n("span", { className: H("w-20 shrink-0 text-right tabular-nums", pi(E)), children: fi(E) })] }, C.id);
    })] }), n("div", { className: "mt-1.5 text-[11px] text-muted-foreground", children: "北京时间周日 00:00 切换周期，每期保留最后一次测算。缺少个人股数的历史显示「—」。" })] }), n(fe, { icon: cr, title: "测算结果", children: B ? n("div", { className: "flex flex-row items-center gap-x-2 text-xs text-muted-foreground", children: [n(He, { className: "size-3 animate-spin" }), "正在测算…"] }) : T ? n(K, { children: [n("div", { className: "grid grid-cols-2 gap-2 sm:grid-cols-4", children: [n(be, { icon: qe, label: "合计所需 CC", tone: "amount", value: `₵${Q(l.cost, { useWUnit: !0 })}` }), n(be, { icon: qe, label: "总计花费 CC", tone: "success", value: $n(l.spend) }), n(be, { icon: on, label: "角色数", value: `${$(l.characters)} 个` }), n(be, { icon: ot, label: "英灵殿合计股数", value: `${$(l.shares)} 股` })] }), n("div", { className: "mt-2 flex flex-wrap items-center justify-between gap-1 border-t border-border/50 pt-2", children: [n("span", { className: "text-[11px] text-muted-foreground", children: "竞拍花费 = 出价 × 我的股数　·　所需 CC = 出价 × 英灵殿股数" }), !z && ye < a.length && n(D, { size: "sm", variant: "secondary", disabled: F || !!s, onClick: Ne, children: V ? "读取中…" : `补查等级 · ${a.length - ye}` }), h !== null && n(D, { variant: "ghost", size: "sm", disabled: c, onClick: () => u(null), children: [Ke(h), " · 清除筛选"] }), n(D, { size: "sm", variant: "ghost", className: "h-7 text-xs", disabled: c, onClick: () => {
      o(null), g((C) => !C);
    }, children: [w ? n(je, {}) : n(De, {}), "明细（", pe.length, "）"] })] }), w && n("div", { className: "tg-auctions mt-1 overflow-hidden rounded-lg border border-border/50", children: [n("div", { className: "tg-auction-row tg-auction-head bg-muted/50", children: [vc.map(([C, j]) => n("button", { type: "button", onClick: () => it(C), disabled: c, className: "flex items-center gap-0.5 hover:text-foreground", children: [j, _ === C && (b === "desc" ? n(De, { className: "size-3" }) : n(je, { className: "size-3" }))] }, C)), n("span", { children: "操作" })] }), n(at, { data: pe, height: 390, locked: c, resetKey: _ + b + h, className: "divide-y divide-border/50 overflow-y-auto", renderItem: (C) => n("div", { children: [n("div", { className: "tg-auction-row hover:bg-muted/30", children: [n("span", { className: "flex min-w-0 items-center gap-1", title: `#${C.characterId} ${he(C.characterName)}`, children: [n("span", { className: "truncate", children: he(C.characterName) }), n(_r, { level: C.level })] }), n("span", { children: ["₵", Q(C.price)] }), n("span", { children: C.quantity === void 0 ? "—" : $(C.quantity) }), n("span", { className: "text-emerald-300", children: $n(kr(C)) }), n("span", { children: $(C.valhalla) }), n("strong", { children: ["₵", Q(C.cost, { useWUnit: !0 })] }), n(D, { size: "sm", variant: "ghost", className: "h-7 text-xs", disabled: F, onClick: () => {
      if (ce(m) !== ce((/* @__PURE__ */ new Date()).toISOString())) {
        se("拍卖已进入新一期，请先重新测算");
        return;
      }
      o(s === C.key ? null : C.key);
    }, children: [n(ii, {}), s === C.key ? "收起" : "修改"] })] }), s === C.key && n(pc, { row: C, close: () => o(null), onBusy: d, onSaved: (j) => {
      o(null);
      const Y = (/* @__PURE__ */ new Date()).toISOString();
      if (ce(Y) !== ce(m)) {
        re.info("提交期间已跨期，请重新测算核对竞拍");
        return;
      }
      X(a.map((E) => E.key === j.key ? j : E), Y), re.success("竞拍已修改，已更新本期测算");
    } }, C.key)] }, C.key) })] })] }) : n(Te, { icon: cr, title: "尚未测算", hint: "点击上方「测算」开始", className: "border-0" }) })] })] }) });
  }
  const sl = { info: { label: "记录", className: "bg-sky-500/10 text-sky-300" }, success: { label: "成功", className: "bg-green-500/10 text-green-300" }, skipped: { label: "跳过", className: "bg-amber-500/10 text-amber-300" }, failed: { label: "失败", className: "bg-red-500/10 text-red-300" } };
  function wc({ event: e }) {
    const t = sl[e.status];
    return n("div", { className: "space-y-1 px-3 py-2 text-xs hover:bg-muted/20", children: [n("div", { className: "flex items-center gap-2", children: [n("span", { className: H("rounded px-1.5 py-0.5 text-[11px]", t.className), children: t.label }), n("span", { className: "min-w-0 flex-1 truncate font-medium", title: `#${e.characterId}`, children: he(e.characterName) || `#${e.characterId}` }), n("span", { className: "text-muted-foreground", title: et(e.time, "simple"), children: et(e.time, "simple", !0) })] }), n("div", { className: "text-muted-foreground", children: e.message }), n("div", { className: "flex flex-wrap gap-x-3 tabular-nums", children: [e.price > 0 && n("span", { children: ["单价 ₵", Q(e.price)] }), e.originalAmount > 0 && n("span", { children: ["原单 ", $(e.originalAmount), " 股"] }), e.filledAmount > 0 && e.status !== "skipped" && n("span", { children: ["成交 ", $(e.filledAmount), " 股"] })] })] });
  }
  function yc() {
    const e = te((s) => s.events), [t, r] = I(!1), [a, i] = I("all"), l = a === "all" ? e : e.filter((s) => s.status === a);
    return n("div", { className: "overflow-hidden rounded-lg border border-border/60 bg-muted/10", children: [n("button", { type: "button", "aria-expanded": t, onClick: () => r(!t), className: "flex w-full items-center justify-between px-3 py-2 text-left text-sm hover:bg-muted/30", children: [n("span", { className: "flex items-center gap-2 font-medium", children: [n(sn, { className: "size-4" }), "补单记录（", e.length, "）", n("span", { className: "text-xs text-muted-foreground", children: "最近 24 小时" })] }), t ? n(je, { className: "size-4" }) : n(De, { className: "size-4" })] }), t && n("div", { className: "border-t border-border/50", children: [e.length > 0 && n("div", { className: "flex flex-wrap gap-1 border-b border-border/50 px-2 py-1.5", children: ["all", "success", "skipped", "failed", "info"].map((s) => {
      const o = s === "all" ? e.length : e.filter((c) => c.status === s).length;
      return !o && s !== a ? null : n("button", { type: "button", "aria-pressed": a === s, onClick: () => i(s), className: H("rounded-md px-2 py-1 text-xs hover:bg-muted", a === s ? "bg-muted text-foreground" : "text-muted-foreground"), children: [s === "all" ? "全部" : sl[s].label, " · ", o] }, s);
    }) }), l.length === 0 ? n("div", { className: "py-3 text-center text-xs text-muted-foreground", children: "暂无对应记录" }) : n(at, { data: l, height: 256, resetKey: a, className: "divide-y divide-border/50 overflow-y-auto", renderItem: (s) => n(wc, { event: s }, s.id) })] })] });
  }
  function xc({ characterId: e, characterName: t, globalMaxPrice: r, globalReplacePrice: a, globalReplaceShares: i }) {
    const l = te((v) => v.characterOverrides[e]), s = te((v) => v.setCharacterOverride), o = te((v) => v.clearCharacterOverride), c = l != null && l.skip ? "skip" : l?.maxPrice != null || l?.replacePrice != null || l?.replaceShares != null ? "custom" : "inherit", [d, h] = I(""), [u, m] = I(""), [p, w] = I("");
    q(() => {
      h(l?.maxPrice != null ? String(l.maxPrice) : ""), m(l?.replacePrice != null ? String(l.replacePrice) : ""), w(l?.replaceShares != null ? String(l.replaceShares) : "");
    }, [l?.maxPrice, l?.replacePrice, l?.replaceShares]);
    const g = (v) => {
      if (v === "inherit") {
        o(e);
        return;
      }
      if (v === "skip") {
        s(e, { skip: !0, maxPrice: null, replacePrice: null, replaceShares: null });
        return;
      }
      s(e, { skip: !1, maxPrice: l?.maxPrice ?? r, replacePrice: l?.replacePrice ?? a, replaceShares: l?.replaceShares ?? i });
    }, _ = () => {
      const v = Number(d);
      if (v <= 0) {
        se("角色例外价格必须大于 0");
        return;
      }
      const b = u.trim(), N = b === "" ? null : Number(b);
      if (N != null && (!Number.isFinite(N) || N < 0)) {
        se("重挂单价必须是不小于 0 的数字");
        return;
      }
      const f = p.trim(), k = f === "" ? null : Math.floor(Number(f));
      if (k != null && (!Number.isFinite(k) || k < 0)) {
        se("重挂固定股数必须是不小于 0 的数字");
        return;
      }
      s(e, { skip: !1, maxPrice: v, replacePrice: N, replaceShares: k }), re.success("角色例外已保存");
    };
    return n("div", { className: "rounded-lg border p-3", children: [n("div", { className: "flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between", children: [n("div", { className: "min-w-0", children: [n("div", { className: "truncate text-sm font-semibold", children: he(t) }), n("div", { className: "text-xs text-muted-foreground", children: ["角色 #", e] })] }), n(ws, { value: c, onValueChange: g, children: [n(xs, { size: "sm", className: "w-full sm:w-36", children: n(ys, {}) }), n(Ns, { className: "z-100", children: [n(Kr, { value: "inherit", children: "使用全局配置" }), n(Kr, { value: "custom", children: "自定义例外" }), n(Kr, { value: "skip", children: "跳过此角色" })] })] })] }), c === "custom" && n("div", { className: "mt-3 grid grid-cols-1 gap-2 sm:grid-cols-[1fr_1fr_1fr_auto]", children: [n("div", { className: "space-y-1", children: [n(ve, { className: "text-xs", children: "最高单价" }), n(me, { type: "number", min: "0", step: "0.01", value: d, onChange: (v) => h(v.target.value) })] }), n("div", { className: "space-y-1", children: [n(ve, { className: "text-xs", children: "重挂单价（0=原单价）" }), n(me, { type: "number", min: "0", step: "0.01", placeholder: "留空则继承全局", value: u, onChange: (v) => m(v.target.value) })] }), n("div", { className: "space-y-1", children: [n(ve, { className: "text-xs", children: "重挂固定股数" }), n(me, { type: "number", min: "0", step: "1", placeholder: "留空则继承全局", value: p, onChange: (v) => w(v.target.value) })] }), n(D, { type: "button", size: "sm", className: "self-end", onClick: _, children: "保存" })] })] });
  }
  function Nc({ orders: e = [], scanTime: t = null } = {}) {
    const r = te((y) => y.userId), a = te((y) => y.phase), i = te((y) => y.initialized), l = te((y) => y.baselineComplete), s = te((y) => y.globalMaxPrice), o = te((y) => y.replacePrice), c = te((y) => y.replaceShares), d = te((y) => y.trackedOrders), h = te((y) => y.characterOverrides), u = te((y) => y.clearCharacterOverride), m = le(() => Object.entries(h).filter(([, y]) => y.skip).map(([y]) => Number(y)).sort((y, B) => y - B), [h]), p = te((y) => y.pausedCharacters), w = te((y) => y.lastCheckAt), g = te((y) => y.lastCheckMessage), _ = te((y) => y.progress), v = te((y) => y.initializeAndCheck), b = te((y) => y.updateGlobalLimits), N = te((y) => y.resumeCharacter), [f, k] = I(0), [S, M] = I(0), [A, z] = I(0), [P, T] = I(""), U = P;
    q(() => {
      k(s), M(o), z(c);
    }, [s, o, c]);
    const J = le(() => {
      const y = U.trim().toLocaleLowerCase();
      if (!y) return [];
      const B = /* @__PURE__ */ new Map();
      return [...d, ...e].forEach((V) => {
        B.set(V.characterId, V.characterName);
      }), Object.keys(h).forEach((V) => {
        const F = Number(V);
        B.has(F) || B.set(F, `#${F}`);
      }), Array.from(B.entries()).map(([V, F]) => ({ characterId: V, characterName: F })).filter((V) => String(V.characterId).includes(y) || he(V.characterName).toLocaleLowerCase().includes(y)).sort((V, F) => V.characterId - F.characterId).slice(0, 20);
    }, [h, U, e, d]), L = _ && _.total > 0 ? Math.round(_.current / _.total * 100) : 0, R = async () => {
      if (f <= 0 || A <= 0) {
        se("请填写大于 0 的最高单价和重挂固定股数");
        return;
      }
      try {
        await v(f, S, A, e, t), re.success("已建立初始基线，本次未下单");
      } catch (y) {
        se(y instanceof Error ? y.message : "建立基线失败");
      }
    }, ae = () => {
      if (f <= 0) {
        se("最高单价必须大于 0");
        return;
      }
      b(f, Number(S), Number(A)), re.success("全局配置已更新");
    };
    return n("div", { className: "flex min-h-0 flex-col gap-3", children: r ? i ? n("div", { className: "flex flex-col gap-4", children: [n("section", { className: "space-y-2", children: [n("h3", { className: "flex items-center gap-2 text-sm font-semibold", children: [n("span", { className: "h-3.5 w-0.5 rounded-full bg-amber-500/70" }), "补单状态"] }), n("div", { className: "flex flex-col gap-3", children: [n("div", { className: "rounded-xl border bg-muted/20 p-4", children: [n("div", { className: "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between", children: n("div", { className: "flex items-center gap-3", children: [n("div", { className: H("flex size-10 items-center justify-center rounded-full", a === "checking" ? "bg-sky-500/10 text-sky-600" : "bg-amber-500/10 text-amber-600"), children: a === "checking" ? n(He, { className: "size-5 animate-spin" }) : n(oo, { className: "size-5" }) }), n("div", { children: [n("div", { className: "font-medium", children: a === "checking" ? "检查中" : "暂停中" }), n("div", { className: "text-xs text-muted-foreground", children: g || "等待对比挂单明细" })] })] }) }), a === "checking" && _ && n("div", { className: "mt-4 space-y-2", children: [n("div", { className: "flex justify-between text-xs", children: [n("span", { children: _.label }), n("span", { children: [_.current, "/", _.total] })] }), n(wr, { value: L })] })] }), n("div", { className: "grid grid-cols-2 gap-3 sm:grid-cols-4", children: [n("div", { className: "rounded-lg border p-3", children: [n("div", { className: "text-xs text-muted-foreground", children: "已建立基线" }), n("div", { className: "mt-1 text-lg font-semibold", children: l ? "是" : "否" })] }), n("div", { className: "rounded-lg border p-3", children: [n("div", { className: "text-xs text-muted-foreground", children: "跟踪订单" }), n("div", { className: "mt-1 text-lg font-semibold", children: d.length })] }), n("div", { className: "rounded-lg border p-3", children: [n("div", { className: "text-xs text-muted-foreground", children: "本轮进度" }), n("div", { className: "mt-1 text-lg font-semibold", children: _ ? `${_.current}/${_.total}` : "—" })] }), n("div", { className: "rounded-lg border p-3", children: [n("div", { className: "text-xs text-muted-foreground", children: "上次检查" }), n("div", { className: "mt-1 text-sm font-semibold", children: w ? et(w, "simple", !0) : "未检查" })] })] }), Object.keys(p).length > 0 && n("div", { className: "rounded-lg border border-red-300/50 p-3", children: [n("div", { className: "mb-2 flex items-center gap-2 text-sm font-semibold text-red-600", children: [n(ln, { className: "size-4" }), "已暂停的角色"] }), n("div", { className: "space-y-2", children: Object.entries(p).map(([y, B]) => n("div", { className: "flex items-center justify-between gap-3 rounded-md bg-red-500/5 p-2", children: [n("div", { className: "min-w-0", children: [n("div", { className: "truncate text-sm", children: ["角色 #", y] }), n("div", { className: "truncate text-xs text-muted-foreground", children: B.reason })] }), n(D, { size: "sm", variant: "outline", onClick: () => N(Number(y)), children: [n(si, {}), "恢复"] })] }, y)) })] })] })] }), n("section", { className: "space-y-2 border-t border-border/50 pt-4", children: [n("h3", { className: "flex items-center gap-2 text-sm font-semibold", children: [n("span", { className: "h-3.5 w-0.5 rounded-full bg-sky-500/70" }), "限额配置"] }), n("div", { className: "flex flex-col gap-4", children: [n("div", { className: "rounded-xl border p-4", children: [n("div", { className: "mb-3 flex items-center gap-2 text-sm font-semibold", children: [n(oi, { className: "size-4" }), "全局配置"] }), n("div", { className: "grid grid-cols-1 gap-3 sm:grid-cols-[1fr_1fr_1fr_auto]", children: [n("div", { className: "space-y-1", children: [n(ve, { className: "text-xs", children: "最高单价" }), n(me, { type: "number", min: "0", step: "0.01", value: f || "", onChange: (y) => k(Number(y.target.value) || 0) })] }), n("div", { className: "space-y-1", children: [n(ve, { className: "text-xs", children: "重挂单价（0=原单价）" }), n(me, { type: "number", min: "0", step: "0.01", placeholder: "0 则沿用原挂单价", value: S || "", onChange: (y) => M(Number(y.target.value) || 0) })] }), n("div", { className: "space-y-1", children: [n(ve, { className: "text-xs", children: "重挂固定股数" }), n(me, { type: "number", min: "0", step: "1", placeholder: "留空则暂停自动补单", value: A || "", onChange: (y) => z(Math.floor(Number(y.target.value)) || 0) })] }), n(D, { className: "self-end", onClick: ae, children: "保存" })] }), n("div", { className: "mt-2 text-xs text-muted-foreground", children: "「最高单价」为护栏：超过它的挂单会被跳过。每个角色每轮最多补一张，有其他买单时跳过。「重挂单价」填 0 则沿用原挂单价格，多张全部成交时优先选符合条件的最低价。「重挂固定股数」为每次重挂的目标股数，填 0 时自动补单整体暂停，不撤单也不补单。" })] }), n("div", { className: "space-y-2", children: [n("div", { className: "flex items-center justify-between", children: [n("div", { className: "text-sm font-semibold", children: "角色例外" }), n("div", { className: "text-xs text-muted-foreground", children: "按名称或 ID 搜索" })] }), n("div", { className: "relative", children: [n(ur, { className: "pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }), n(me, { value: P, onChange: (y) => T(y.target.value), placeholder: "输入角色名称或 ID", className: "pl-8" })] }), U.trim() ? J.length === 0 ? n("div", { className: "rounded-lg border p-5 text-center text-sm text-muted-foreground", children: "未找到匹配的已跟踪角色。" }) : n(K, { children: [n("div", { className: "text-xs text-muted-foreground", children: ["显示 ", J.length, " 条匹配结果"] }), J.map((y) => n(xc, { characterId: y.characterId, characterName: y.characterName, globalMaxPrice: s, globalReplacePrice: o, globalReplaceShares: c }, y.characterId))] }) : n("div", { className: "rounded-lg border p-5 text-center text-sm text-muted-foreground", children: "输入角色名称或 ID 后显示匹配的角色，最多显示 20 条。" }), m.length > 0 && n("div", { className: "space-y-1 pt-1", children: [n("div", { className: "text-xs text-muted-foreground", children: ["已剔除（", m.length, "），点击恢复自动补单"] }), n("div", { className: "flex flex-wrap gap-1", children: m.map((y) => n("button", { type: "button", onClick: () => u(y), title: "点击恢复自动补单", className: "inline-flex items-center gap-1 rounded-full border px-2 py-1 text-xs hover:bg-muted", children: ["#", y, n(si, { className: "size-3" })] }, y)) })] })] })] })] }), n(yc, {})] }) : n("div", { className: "space-y-4", children: [n("div", { className: "rounded-lg border border-amber-300/60 bg-amber-50/60 p-3 text-xs text-amber-800 dark:bg-amber-950/20 dark:text-amber-300", children: "先点击「重新统计」，再建立基线。后续补单前会核对实时委托，同一角色同一价格每轮最多补一张。" }), n("div", { className: "grid grid-cols-1 gap-3 sm:grid-cols-3", children: [n("div", { className: "space-y-1.5", children: [n(ve, { children: "全局最高单价" }), n(At, { value: f, minValue: 0, onChange: (y) => k(Number(y) || 0) })] }), n("div", { className: "space-y-1.5", children: [n(ve, { children: "重挂单价（0=原单价）" }), n(At, { value: S, minValue: 0, onChange: (y) => M(Number(y) || 0) })] }), n("div", { className: "space-y-1.5", children: [n(ve, { children: "重挂固定股数" }), n(At, { value: A, minValue: 0, onChange: (y) => z(Math.floor(Number(y)) || 0) })] })] }), n(D, { className: "w-full", disabled: a === "checking", onClick: R, children: [a === "checking" ? n(He, { className: "animate-spin" }) : n(co, {}), "建立基线并保持暂停"] })] }) : n("div", { className: "rounded-lg border p-6 text-center text-sm text-muted-foreground", children: "请先登录小圣杯。" }) });
  }
  const _c = (e, t, r) => ({ ...e, at: Date.now(), complete: t, failed: r }), kc = Ai, Ic = Ci;
  async function Sc(e) {
    var t;
    const r = await Ds(200, e?.signal);
    if (r.State !== 0) throw new Error(r.Message ?? "获取全部买单失败");
    const a = r.Value, i = /* @__PURE__ */ new Map();
    a.forEach((w) => {
      i.set(w.CharacterId, w.Name || `#${w.CharacterId}`);
    });
    const l = /* @__PURE__ */ new Map();
    let s = 0, o = 0, c = 0;
    const d = a.length, h = Math.min(Math.max(1, e?.workers ?? kc), Math.max(1, d)), u = Ot(e?.perSecond ?? Ic), m = Array.from({ length: h }, async () => {
      for (var w, g, _, v, b; !((w = e?.signal) != null && w.aborted); ) {
        const N = s;
        if (s += 1, N >= d) return;
        const f = a[N];
        try {
          if (await u(), (g = e?.signal) != null && g.aborted) return;
          const k = await Ct(f.CharacterId, e?.signal);
          k.State === 0 && Array.isArray((_ = k.Value) == null ? void 0 : _.Bids) ? l.set(f.CharacterId, k.Value) : c += 1;
        } catch {
          c += 1;
        }
        if ((v = e?.signal) != null && v.aborted) return;
        o += 1, (b = e?.onProgress) == null || b.call(e, Math.min(o, d), d);
      }
    });
    await Promise.all(m);
    const p = ((t = e?.signal) == null ? void 0 : t.aborted) !== !0 && c === 0 && o === d;
    return _c({ characters: a, tradingByCharacter: l, nameById: i }, p, c);
  }
  const Cc = ke("bid-stat-history"), Ar = ke("bid-stat-last");
  function Ac(e) {
    return Bi(e.filter((t) => t && [t.amount, t.orders, t.shares, t.characters].every(Number.isFinite))).map((t) => ({ ...t, id: ce(t.time), levels: Array.isArray(t.levels) ? t.levels.filter((r) => r && Number.isFinite(r.level) && Number.isFinite(r.count)) : [] }));
  }
  const Mc = (e) => {
    if (!e || typeof e != "object") return !1;
    const t = e;
    return typeof t.key == "string" && typeof t.characterId == "number" && typeof t.characterName == "string" && typeof t.level == "number" && typeof t.orderId == "number" && typeof t.price == "number" && typeof t.amount == "number" && typeof t.total == "number" && typeof t.type == "number";
  };
  function zn(e) {
    return e.total && e.rows.length === e.total.orders && e.rows.every(Mc) && [e.total.amount, e.total.shares, e.total.characters].every(Number.isFinite) && Array.isArray(e.levels) && e.levels.every((t) => t && Number.isFinite(t.level) && Number.isFinite(t.count));
  }
  function ol(e) {
    return { ...e.total, time: e.time, id: ce(e.time), levels: e.levels };
  }
  function Ec({ owner: e, open: t, onOpenChange: r }) {
    const a = te((x) => x.replenishFromSnapshot), [i] = I(() => dt(Ar, e, zn)), [l, s] = I(() => i?.rows ?? []), [o, c] = I(() => i?.total ?? { orders: 0, shares: 0, amount: 0, characters: 0 }), [d, h] = I(() => i?.levels ?? []), [u, m] = I(() => i?.time ?? null), [p, w] = I(() => (i?.rows.length ?? 0) > 0), [g, _] = I(!1), { history: v, update: b, unclaimed: N, restore: f, clear: k } = hi(Cc, e, Ac, t, i ? [ol(i)] : []), [S, M] = I(null), [A, z] = I(!1), [P, T] = I(!1), [U, J] = I("total"), [L, R] = I("desc"), [ae, y] = I(null), [B, V] = I(""), [F, de] = I(""), [we, ye] = I(null), [pe, ue] = I(() => i !== null), [X, Ne] = I(null), [it, Se] = I(!1), [C, j] = I(null), Y = te((x) => x.phase === "checking"), E = te((x) => x.userId), [Z, Ce] = I(i?.userId), _e = !!Z && Z !== E, Ae = we !== null || Y || it, { progress: Oe, setProgress: Pn, notice: Mr, setNotice: ul, start: Oc, finish: Vc, interrupt: Tn } = br(t, pe), Me = Oe !== null, [Wt, Bt] = I({}), Dc = te((x) => x.trackedOrders), Er = Object.keys(Wt).length > 0, hl = le(() => l.map(({ characterId: x, characterName: O, level: G, orderId: oe, price: We, amount: Lr, type: zr }) => ({ characterId: x, characterName: O, level: G, orderId: oe, price: We, amount: Lr, type: zr })), [l]);
    q(() => {
      if (!t || !E || !u) return;
      const x = () => {
        try {
          const O = Mt(E), G = {};
          for (const { key: oe } of l) {
            const We = O[oe];
            We && We.at >= Date.parse(u) && (G[oe] = We.status);
          }
          Bt(G);
        } catch {
          ul("读取委托操作记录失败，请核对委托。");
        }
      };
      return x(), window.addEventListener("storage", x), () => window.removeEventListener("storage", x);
    }, [t, E, u, l]), q(() => {
      if (!t) return;
      const x = fr(E);
      j(x ? { time: x.time, orders: x.orders, scanTime: x.scanTime } : null);
    }, [t, E, Dc]), q(() => {
      if (!t || Ae || Me || ae || S) return;
      const x = () => {
        const O = dt(Ar, e, zn);
        !O || u && Date.parse(O.time) <= Date.parse(u) || (s(O.rows), c(O.total), h(O.levels), m(O.time), Ce(e), ue(!0), Bt({}), Ne(null), w(O.rows.length > 0));
      };
      return x(), rt([Ve(Ar, e)], x);
    }, [t, e, Ae, Me, ae, S, u]);
    const On = le(() => {
      const x = L === "desc" ? -1 : 1;
      return [...l].sort((O, G) => {
        switch (U) {
          case "current":
            return xe(O.current) ? xe(G.current) ? (O.current - G.current) * x : -1 : xe(G.current) ? 1 : 0;
          case "amount":
            return (O.amount - G.amount) * x;
          case "price":
            return (O.price - G.price) * x;
          case "name":
            return he(O.characterName).localeCompare(he(G.characterName)) * x;
          case "total":
          default:
            return (O.total - G.total) * x;
        }
      });
    }, [l, L, U]), gt = le(() => X === null ? On : On.filter((x) => Dt(x.level) === X), [On, X]), Vn = le(() => To(gt), [gt]), Dn = le(() => A ? gt.filter((x) => Vn.has(x.characterId)) : gt, [gt, A, Vn]), ml = le(() => Dn.filter($i), [Dn]), jn = P ? ml : Dn, jc = gt.some((x) => !xe(x.current));
    q(() => {
      M(null);
    }, [U, L, X, P, A, p, t]), q(() => {
      X !== null && (l.some((x) => Dt(x.level) === X) || Ne(null));
    }, [l, X]);
    function Fc(x, O) {
      const G = [];
      let oe = 0, We = 0, Lr = 0, zr = 0;
      const Un = /* @__PURE__ */ new Map();
      x.characters.forEach((Le) => {
        const bt = x.tradingByCharacter.get(Le.CharacterId);
        if (!bt) return;
        const xl = bt.Bids.filter((ze) => ze.Amount > 0);
        if (xl.length === 0) return;
        zr += 1;
        const Wn = Number(Le.Level) || 0;
        Un.set(Wn, (Un.get(Wn) ?? 0) + 1);
        const Zc = Le.Name || `#${Le.CharacterId}`;
        xl.forEach((ze) => {
          G.push({ key: `${Le.CharacterId}-${ze.Id}`, characterId: Le.CharacterId, characterName: Zc, level: Wn, orderId: ze.Id, price: ze.Price, current: xe(Le.Current) ? Le.Current : null, amount: ze.Amount, total: ze.Price * ze.Amount, type: ze.Type }), oe += 1, We += ze.Amount, Lr += ze.Price * ze.Amount;
        });
      });
      const vl = Array.from(Un.entries()).map(([Le, bt]) => ({ level: Le, count: bt })).sort((Le, bt) => bt.level - Le.level), bl = { orders: oe, shares: We, amount: Lr, characters: zr }, wl = (/* @__PURE__ */ new Date()).toISOString();
      !pe && G.length > 0 && w(!0), y(null), Bt({}), M(null), s(G), c(bl), h(vl), m(wl), Ce(e);
      const yl = { userId: e, time: wl, rows: G, total: bl, levels: vl };
      dt(Ar, e, zn, yl), b([ol(yl)]);
    }
    async function Uc() {
      if (Me || Ae) return;
      const x = Oc({ current: 0, total: 0 });
      if (x) try {
        const O = await Sc({ onProgress: (G, oe) => Pn({ current: G, total: oe }), signal: x });
        if (x.aborted) return;
        if (!O.complete) {
          if (!O.failed) return Tn();
          throw new Error(`统计不完整，${O.failed} 个角色读取失败`);
        }
        if (await ee.verifyAccount(), x.aborted) return;
        Fc(O, !0), ue(!0);
      } catch (O) {
        if (x.aborted) return;
        const G = O instanceof Error ? O.message : "统计买单金额失败", oe = pe ? `${G}，已保留上一次结果` : G;
        ul(oe), se(oe);
      } finally {
        Vc(x);
      }
    }
    const Wc = (x) => {
      U === x ? R((O) => O === "desc" ? "asc" : "desc") : (J(x), R("desc"));
    }, Bc = async () => {
      if (!(Ae || Me || !pe || !u || !E || _e)) {
        Se(!0);
        try {
          await a(hl, u), re.info(te.getState().lastCheckMessage);
        } catch (x) {
          se(x instanceof Error ? x.message : "补单失败");
        } finally {
          Se(!1);
        }
      }
    }, Rc = (x) => {
      y(x.key), V(String(x.price)), de(String(x.amount));
    }, fl = () => {
      y(null), ye(null);
    }, qc = async (x) => {
      const O = Number(B);
      if (Me || Ae) return;
      const G = Number(F);
      if (!Number.isFinite(O) || O <= 0) {
        se("单价必须是大于 0 的数字");
        return;
      }
      if (!Number.isSafeInteger(G) || G <= 0) {
        se("股数必须是大于 0 的整数");
        return;
      }
      if (O === x.price && G === x.amount) {
        fl();
        return;
      }
      if (!(!E || !u || _e || Wt[x.key])) {
        M(null), ye(x.key);
        try {
          await to(E, x, O, G, u), Bt((oe) => ({ ...oe, [x.key]: "已改单" })), re.success(`已改单 ₵${Q(O)} × ${$(G)}，未重新统计`);
        } catch (oe) {
          se(oe instanceof Error ? oe.message : "修改挂单失败"), Bt((We) => ({ ...We, [x.key]: "待核对" }));
        } finally {
          y(null), ye(null);
        }
      }
    }, Fn = [...v].reverse(), $r = v[0], vt = yn(d.length > 0 ? d : $r?.levels ?? []), pl = d.length === 0 && vt.length > 0, Hc = d.length > 0 ? o.characters : $r?.characters ?? 0, gl = vt.map((x) => ({ label: Ke(x.level), value: x.count, color: Nr(x.level) })), Jc = X === null ? null : (() => {
      const x = vt.findIndex((O) => O.level === X);
      return x === -1 ? null : x;
    })(), Gc = Fn.map((x) => ce(x.time)), Kc = Fn.map((x) => x.amount), Xc = Fn.map((x) => x.shares), Rt = (x, O) => n("button", { type: "button", onClick: () => Wc(x), className: H("flex items-center gap-0.5 rounded px-1 py-0.5 transition-colors hover:bg-muted/60 hover:text-foreground", U === x ? "font-medium text-foreground" : "text-muted-foreground"), children: [O, U === x && (L === "desc" ? n(De, { className: "size-3" }) : n(je, { className: "size-3" }))] }), Yc = (x) => n("div", { className: "border-b border-border/40 transition-colors last:border-0 hover:bg-muted/30", children: [n("div", { className: "tg-order-row grid items-center gap-x-2 px-2 py-1.5 text-xs", children: [n(_n, { characterId: x.characterId, name: he(x.characterName), level: x.level, expanded: S === x.key, onToggle: () => M((O) => O === x.key ? null : x.key) }), n("span", { className: $i(x) ? "text-amber-300" : "text-muted-foreground", children: ["₵", Q(x.price)] }), n("span", { className: "tg-current", children: xe(x.current) ? `₵${Q(x.current)}` : "—" }), n("span", { className: "text-muted-foreground", children: $(x.amount) }), n("span", { className: "text-right font-medium tabular-nums", children: ["₵", Q(x.total, { useWUnit: !0 })] }), n("span", { className: "flex justify-end", children: n(D, { size: "sm", variant: "ghost", className: "h-6 px-1.5 text-[11px]", disabled: Me || Ae || _e || !E || !!Wt[x.key], onClick: () => ae === x.key ? fl() : Rc(x), children: Wt[x.key] ?? n(K, { children: [ae === x.key ? n(cn, {}) : n(ii, {}), "改单"] }) }) })] }), S === x.key && n(Wi, { characterId: x.characterId }, x.key), ae === x.key && n("div", { className: "mx-2 mb-2 flex flex-col gap-2 rounded-lg border border-border/50 bg-muted/20 p-2 sm:flex-row sm:items-end", children: [n("div", { className: "flex-1 space-y-1", children: [n(ve, { className: "text-xs", children: "新单价" }), n(me, { type: "number", min: "0", step: "0.01", value: B, onChange: (O) => V(O.target.value) })] }), n("div", { className: "flex-1 space-y-1", children: [n(ve, { className: "text-xs", children: "新股数" }), n(me, { type: "number", min: "1", step: "1", value: F, onChange: (O) => de(O.target.value) })] }), n(D, { size: "sm", disabled: Me || Ae || _e || !E || !!Wt[x.key], onClick: () => qc(x), children: [we === x.key ? n(He, { className: "animate-spin" }) : n(lo, {}), "撤单并重挂"] })] })] }, x.key);
    return n(It, { open: t, onOpenChange: (x) => {
      if (!x && (we || it)) {
        re.info("请等待当前挂单操作完成");
        return;
      }
      x || (Tn(), y(null), M(null)), r(x);
    }, children: n(St, { "data-tool": "buy", "aria-label": "买入挂单金额", className: "sm:max-w-4xl", children: [n(zt, { icon: qe, title: "买入挂单金额", description: Ue ? "手动刷新统计，同一油猴脚本按账号跨站同步。" : "手动刷新统计，明细保存在本站。", children: n(mi, { label: "重新统计", loading: Me, disabled: Ae, interrupt: Tn, run: Uc, count: v.length, expanded: g, toggle: () => _((x) => !x) }) }), n("div", { className: "tg-body", children: [n(Tt, { message: Mr }), Er && n("p", { role: "status", className: "text-xs text-amber-300", children: "挂单已操作，明细和汇总仍为上次统计值。点击「重新统计」后可按最新明细补单。" }), _e && E && n("p", { className: "text-xs text-amber-400", children: "上次明细属于其他账号，请先重新统计。" }), N > 0 && n(D, { size: "sm", variant: "secondary", onClick: f, children: ["恢复本站旧历史 · ", N, " 期"] }), g && n(fe, { icon: dr, title: "历史与走势", hint: `${v.length} 期`, action: v.length > 0 ? n(D, { size: "sm", variant: "ghost", className: "h-7 text-xs text-muted-foreground", onClick: k, children: "清空" }) : null, children: n("div", { className: H("grid grid-cols-1 gap-3", v.length > 1 && "sm:grid-cols-2"), children: [v.length > 1 && n("div", { className: "flex min-w-0 flex-col", children: [n("div", { className: "mb-1 text-sm font-semibold", children: "挂单金额与总股数走势" }), n(Nn, { values: Kc, barValues: Xc, labels: Gc, lineColor: "#f59e0b", barColor: "#3b82f6", lineLabel: "挂单金额", barLabel: "总股数", height: 144, formatValue: (x) => `₵${Q(x, { useWUnit: !0 })}`, formatTick: (x) => `₵${Q(x, { useWUnit: !0 })}`, barFormatValue: (x) => `${$(x)} 股`, barFormatTick: (x) => $(x) })] }), n("div", { className: "flex min-w-0 flex-col items-center", children: [n("div", { className: "mb-1 self-start text-sm font-semibold", children: "角色等级分布" }), gl.length > 0 ? n(K, { children: [n(wn, { slices: gl, size: 110, thickness: 17, centerValue: String(Hc), centerLabel: "角色数", unit: "个角色", selectedIndex: Jc, onSelect: (x) => {
      var O;
      if (pl) return;
      const G = x === null ? null : ((O = vt[x]) == null ? void 0 : O.level) ?? null;
      Ne(G), G !== null && w(!0);
    } }), n("div", { className: "mt-1 text-xs text-muted-foreground", children: pl ? n(K, { children: ["按等级从高到低排列，共", " ", vt.length, " 档（上次统计）"] }) : X !== null ? n(K, { children: ["已筛选 ", Ke(X), "，再点一次取消"] }) : n(K, { children: ["按等级从高到低排列，共", " ", vt.length, " ", "档，点击等级可筛选明细"] }) })] }) : n("div", { className: "flex h-[168px] w-full flex-col items-center justify-center gap-1 rounded-lg border border-dashed text-xs text-muted-foreground", children: [n("span", { children: "暂无角色等级数据" }), n("span", { className: "text-[11px] opacity-70", children: "点击「重新统计」后显示" })] })] }), v.length > 0 && n("div", { className: v.length > 1 ? "sm:col-span-2" : void 0, children: [n("div", { className: "mb-1 text-[11px] font-medium text-muted-foreground", children: "北京时间周日 00:00 切换周期，每期保留最后一次完整统计。" }), n("div", { className: "flex max-h-36 flex-col divide-y divide-border/50 overflow-y-auto rounded-lg border border-border/50", children: v.map((x, O) => {
      const G = v[O + 1], oe = G ? x.amount - G.amount : null;
      return n("div", { className: "flex flex-row items-center justify-between gap-x-2 px-2 py-1.5 text-xs transition-colors hover:bg-muted/30", children: [n("div", { className: "flex min-w-0 flex-1 flex-col", children: [n("span", { className: "truncate font-medium", children: et(x.time, "simple") }), n("span", { className: "truncate text-[11px] text-muted-foreground", children: [x.orders, " 张 /", " ", $(x.shares), " 股 / ", x.characters, " 角色"] })] }), n("span", { className: "w-24 shrink-0 text-right font-medium tabular-nums", children: ["₵", Q(x.amount, { useWUnit: !0 })] }), n("span", { className: H("w-20 shrink-0 text-right tabular-nums", pi(oe)), children: fi(oe) })] }, x.id);
    }) })] })] }) }), n(fe, { icon: qe, title: "本次统计", hint: u ? `统计于 ${et(u, "simple", !0)}` : void 0, children: Me ? n("div", { className: "flex flex-col gap-2", children: [n("div", { className: "flex flex-row items-center gap-x-2 text-xs text-muted-foreground", children: [n(He, { className: "size-3 animate-spin" }), "正在统计 ", Oe.current, "/", Oe.total, " ", "个角色…"] }), n("div", { className: "h-1 w-full overflow-hidden rounded-full bg-muted", children: n("div", { className: "h-full rounded-full bg-amber-500/70 transition-all", style: { width: `${Oe.total > 0 ? Math.min(100, Math.round(Oe.current / Oe.total * 100)) : 5}%` } }) })] }) : pe ? n("div", { className: "grid grid-cols-2 gap-2 sm:grid-cols-4", children: [n(be, { icon: qe, label: "合计金额", tone: "amount", value: `₵${Q(o.amount, { useWUnit: !0 })}` }), n(be, { icon: Ee, label: "挂单张数", value: `${$(o.orders)} 张` }), n(be, { icon: ot, label: "合计股数", value: `${$(o.shares)} 股` }), n(be, { icon: on, label: "涉及角色", value: `${$(o.characters)} 个` })] }) : n(Te, { icon: qe, title: "尚未统计", hint: "点击「重新统计」获取当前挂单", className: "py-4" }) }), n(fe, { className: "tg-bid-section", icon: io, title: "挂单明细", hint: `${X === null ? "" : Ke(X) + " · "}${jn.length} / ${l.length} 张`, action: n("div", { className: "flex flex-wrap items-center gap-1", children: [n(D, { size: "sm", variant: A ? "default" : "secondary", className: "h-7 text-xs", "aria-pressed": A, title: "只看有多张买单的角色，按角色编号判断", onClick: () => {
      z((x) => !x), w(!0);
    }, children: ["重复角色 · ", Vn.size] }), n(D, { size: "sm", variant: P ? "default" : "secondary", className: "h-7 text-xs", "aria-pressed": P, onClick: () => {
      T((x) => !x), w(!0);
    }, children: ["低于现价 · ", ml.length] }), (X !== null || P || A) && n(D, { size: "sm", variant: "ghost", className: "h-7 text-xs", onClick: () => {
      Ne(null), T(!1), z(!1);
    }, children: [n(cn, {}), "清除筛选"] }), n(D, { size: "sm", variant: "ghost", className: "h-7 text-xs", onClick: () => w((x) => !x), children: [p ? n(je, {}) : n(De, {}), p ? "收起" : "展开"] })] }), children: [p && n("div", { className: "tg-orders rounded-lg border border-border/50", children: [n("div", { className: "tg-order-head grid gap-x-2 rounded-t-lg border-b border-border/60 bg-muted/50 px-2 py-1.5 text-[11px] text-muted-foreground", children: [Rt("name", "角色"), Rt("price", "买入价"), Rt("current", "现价"), Rt("amount", "股数"), Rt("total", "总金额"), n("span", { className: "text-right", children: "操作" })] }), !pe && !Me ? n(Te, { icon: Ee, title: "尚未统计", hint: "点击上方「重新统计」开始", className: "m-2 border-0" }) : jn.length === 0 && !Me ? n(Te, { icon: ot, title: P ? "没有低于现价的挂单" : A ? "没有重复挂单的角色" : X !== null ? `${Ke(X)} 没有买入挂单` : "暂无买入挂单", hint: X !== null || P || A ? "点击上方「清除筛选」查看全部" : void 0, className: "m-2 border-0" }) : n(at, { height: 288, data: jn, resetKey: `${U}-${L}-${X ?? "all"}-${P}-${A}`, renderItem: (x) => Yc(x) })] }), n("div", { className: "mt-2 text-[11px] text-muted-foreground", children: ["点击角色名查看买卖单。现价取自上次统计，改单会先撤销原单再重挂。", jc && n("span", { className: "text-amber-300", children: " 部分现价缺失，未参与筛选，请重新统计。" })] })] }), n(fe, { icon: ct, title: "自动补单", children: n("div", { children: [n("div", { className: "mb-2 flex flex-wrap items-center justify-between gap-2", children: [n("div", { className: "min-w-0", children: n("div", { className: "text-[11px] text-muted-foreground", children: C ? `基准：${et(C.time, "simple", !0)}（${C.orders} 张）` : "尚无基准，首次补单会先记录当前明细" }) }), n(D, { size: "sm", variant: "secondary", disabled: !pe || Er || C?.scanTime === u || Me || Ae || _e || !E || !C && l.length === 0, onClick: Bc, children: [it ? n(He, { className: "animate-spin" }) : n(ct, {}), Er || C?.scanTime === u ? "请先重新统计" : C ? "根据上次明细补单" : "记录当前明细为基准"] })] }), n("fieldset", { disabled: Me || Ae || _e, className: "min-w-0", children: n(Nc, { orders: hl, scanTime: Er ? null : u }) })] }) })] })] }) });
  }
  const $c = [{ key: "buy", label: "买入挂单", hint: "金额统计与自动补单", icon: qe }, { key: "auction", label: "竞拍查询", hint: "按出价测算竞拍总额", icon: cr }, { key: "temple", label: "建塔补充", hint: "按目标等级计算所需股数", icon: ot }, { key: "guidepost", label: "虚空道标", hint: "筛选高价买单与使用道标", icon: Fe }, { key: "stardust", label: "星光碎片", hint: "分批补充圣殿固定资产", icon: ci }];
  function Lc() {
    const [e, t] = I(!1), [r, a] = I(null), i = te((c) => c.userId), l = te((c) => c.hydrateForUser);
    q(() => {
      let c = !1;
      return ee.verifyAccount().then((d) => {
        c || l(d);
      }).catch(() => {
      }), () => {
        c = !0;
      };
    }, [l]);
    const s = ge(null), o = ge(null);
    return q(() => {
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
    }, [e]), n(K, { children: [n("div", { ref: s, className: "tg-dock", children: [n("button", { type: "button", className: "tg-launch", ref: o, "aria-expanded": e, "aria-controls": e ? "tg-tool-list" : void 0, title: "小圣杯工具集", "aria-label": "小圣杯工具集", onClick: () => t((c) => !c), children: [e ? n(cn, {}) : n(Ee, {}), n("span", { children: "工具" })] }), e && n("nav", { "aria-label": "小圣杯工具", id: "tg-tool-list", children: [n("div", { className: "tg-menu-title", children: "小圣杯工具集" }), $c.map(({ key: c, label: d, hint: h, icon: u }) => n("button", { type: "button", "data-tool": c, onClick: async () => {
      var m;
      (m = o.current) == null || m.focus(), t(!1);
      try {
        l(await ee.verifyAccount()), a(c);
      } catch (p) {
        re.error(p instanceof Error ? p.message : "账号核对失败");
      }
    }, children: [n("span", { className: "tg-icon", children: n(u, {}) }), n("span", { children: [d, n("small", { children: h })] }), n(ai, { className: "tg-arrow" })] }, c))] })] }), i && n(K, { children: [n(wo, { owner: i, open: r === "stardust", onOpenChange: (c) => a(c ? "stardust" : null) }), n(Ec, { owner: i, open: r === "buy", onOpenChange: (c) => a(c ? "buy" : null) }), n(bc, { owner: i, open: r === "auction", onOpenChange: (c) => a(c ? "auction" : null) }), n(fc, { open: r === "guidepost", onOpenChange: (c) => a(c ? "guidepost" : null) }), n(ac, { open: r === "temple", onOpenChange: (c) => a(c ? "temple" : null) })] }), n(us, {})] });
  }
  function zc(e, t) {
    let r;
    const a = new MutationObserver(i);
    function i() {
      const l = document.body;
      l !== r && (a.disconnect(), a.observe(document.documentElement, { childList: !0 }), l && a.observe(l, { childList: !0 }), r = l), l && (e.parentNode !== l && l.appendChild(e), t.parentNode !== l && l.appendChild(t));
    }
    i(), window.addEventListener("pageshow", i);
  }
  const Pc = ["tinygrail-tools-portal", "tinygrail-tools-launcher"], Tc = () => {
    Pc.forEach((e) => {
      var t;
      (t = document.getElementById(e)) == null || t.classList.add("dark");
    });
  }, cl = "tinygrail-tools-launcher", dl = () => {
    if (document.getElementById(cl)) return;
    const e = Fa(), t = document.createElement("div");
    t.id = "tinygrail-tools-portal", t.className = "tinygrail-tools", t.dataset.site = e, ms(t), bs(t);
    const r = document.createElement("div");
    r.id = cl, r.className = "tinygrail-tools", r.dataset.site = e, zc(t, r), Tc(), ts.createRoot(r).render(n(Zl.StrictMode, { children: n(Lc, {}) }));
  };
  window.self === window.top && (document.readyState === "loading" ? window.addEventListener("DOMContentLoaded", dl, { once: !0, capture: !0 }) : dl());
})();
