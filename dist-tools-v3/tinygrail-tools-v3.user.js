// ==UserScript==
// @name         Tinygrail Magic 工具集
// @namespace
// @version      1.18
// @author
// @description  买入挂单金额与自动补单 / 竞拍查询 / 建塔补充 / 虚空道标 / 星光碎片
// @icon         https://tinygrail.com/favicon.ico
// @match        *://tinygrail.com/*
// @match        *://www.tinygrail.com/*
// @exclude      *://tinygrail.com/api/*
// @exclude      *://www.tinygrail.com/api/*
// @grant        GM_addStyle
// ==/UserScript==

(i=>{if(typeof GM_addStyle=="function"){GM_addStyle(i);return}const a=document.createElement("style");a.textContent=i,document.head.append(a)})(` /*! tailwindcss v4.0.15 | MIT License | https://tailwindcss.com */@layer theme;@layer base{.tinygrailMagic *,.tinygrailMagic :after,.tinygrailMagic :before,.tinygrailMagic ::backdrop{box-sizing:border-box;border:0 solid;margin:0;padding:0}
.tinygrailMagic ::file-selector-button{box-sizing:border-box;border:0 solid;margin:0;padding:0}
.tinygrailMagic html,.tinygrailMagic :host{-webkit-text-size-adjust:100%;-moz-tab-size:4;tab-size:4;font-feature-settings:normal;font-variation-settings:normal;-webkit-tap-highlight-color:transparent;font-family:ui-sans-serif,system-ui,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;line-height:1.5}
.tinygrailMagic hr{height:0;color:inherit;border-top-width:1px}
.tinygrailMagic abbr:where([title]){-webkit-text-decoration:underline dotted;text-decoration:underline dotted}
.tinygrailMagic h1,.tinygrailMagic h2,.tinygrailMagic h3,.tinygrailMagic h4,.tinygrailMagic h5,.tinygrailMagic h6{font-size:inherit;font-weight:inherit}
.tinygrailMagic a{color:inherit;-webkit-text-decoration:inherit;text-decoration:inherit}
.tinygrailMagic b,.tinygrailMagic strong{font-weight:bolder}
.tinygrailMagic code,.tinygrailMagic kbd,.tinygrailMagic samp,.tinygrailMagic pre{font-feature-settings:normal;font-variation-settings:normal;font-family:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,Liberation Mono,Courier New,monospace;font-size:1em}
.tinygrailMagic small{font-size:80%}
.tinygrailMagic sub,.tinygrailMagic sup{vertical-align:baseline;font-size:75%;line-height:0;position:relative}
.tinygrailMagic sub{bottom:-.25em}
.tinygrailMagic sup{top:-.5em}
.tinygrailMagic table{text-indent:0;border-color:inherit;border-collapse:collapse}
.tinygrailMagic :-moz-focusring{outline:auto}
.tinygrailMagic progress{vertical-align:baseline}
.tinygrailMagic summary{display:list-item}
.tinygrailMagic ol,.tinygrailMagic ul,.tinygrailMagic menu{list-style:none}
.tinygrailMagic img,.tinygrailMagic svg,.tinygrailMagic video,.tinygrailMagic canvas,.tinygrailMagic audio,.tinygrailMagic iframe,.tinygrailMagic embed,.tinygrailMagic object{vertical-align:middle;display:block}
.tinygrailMagic img,.tinygrailMagic video{max-width:100%;height:auto}
.tinygrailMagic button,.tinygrailMagic input,.tinygrailMagic select,.tinygrailMagic optgroup,.tinygrailMagic textarea{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}
.tinygrailMagic ::file-selector-button{font:inherit;font-feature-settings:inherit;font-variation-settings:inherit;letter-spacing:inherit;color:inherit;opacity:1;background-color:#0000;border-radius:0}
.tinygrailMagic :where(select:is([multiple],[size])) optgroup{font-weight:bolder}
.tinygrailMagic :where(select:is([multiple],[size])) optgroup option{padding-inline-start:20px}
.tinygrailMagic ::file-selector-button{margin-inline-end:4px}
.tinygrailMagic ::placeholder{opacity:1}
@supports (not ((-webkit-appearance:-apple-pay-button))) or (contain-intrinsic-size:1px){.tinygrailMagic ::placeholder{color:color-mix(in oklab,currentColor 50%,transparent)}
}
.tinygrailMagic textarea{resize:vertical}
.tinygrailMagic ::-webkit-search-decoration{-webkit-appearance:none}
.tinygrailMagic ::-webkit-date-and-time-value{min-height:1lh;text-align:inherit}
.tinygrailMagic ::-webkit-datetime-edit{display:inline-flex}
.tinygrailMagic ::-webkit-datetime-edit-fields-wrapper{padding:0}
.tinygrailMagic ::-webkit-datetime-edit{padding-block:0}
.tinygrailMagic ::-webkit-datetime-edit-year-field{padding-block:0}
.tinygrailMagic ::-webkit-datetime-edit-month-field{padding-block:0}
.tinygrailMagic ::-webkit-datetime-edit-day-field{padding-block:0}
.tinygrailMagic ::-webkit-datetime-edit-hour-field{padding-block:0}
.tinygrailMagic ::-webkit-datetime-edit-minute-field{padding-block:0}
.tinygrailMagic ::-webkit-datetime-edit-second-field{padding-block:0}
.tinygrailMagic ::-webkit-datetime-edit-millisecond-field{padding-block:0}
.tinygrailMagic ::-webkit-datetime-edit-meridiem-field{padding-block:0}
.tinygrailMagic :-moz-ui-invalid{box-shadow:none}
.tinygrailMagic button,.tinygrailMagic input:where([type=button],[type=reset],[type=submit]){-webkit-appearance:button;-moz-appearance:button;appearance:button}
.tinygrailMagic ::file-selector-button{-webkit-appearance:button;-moz-appearance:button;appearance:button}
.tinygrailMagic ::-webkit-inner-spin-button{height:auto}
.tinygrailMagic ::-webkit-outer-spin-button{height:auto}
.tinygrailMagic [hidden]:where(:not([hidden=until-found])){display:none!important}
.tinygrailMagic{background-color:var(--background);color:var(--foreground)}
.tinygrailMagic *{border-color:var(--border);outline-color:color-mix(in oklab,var(--ring)50%,transparent)}
}
@layer components;@layer utilities{.tinygrailMagic .pointer-events-none{pointer-events:none}
.tinygrailMagic .invisible{visibility:hidden}
.tinygrailMagic .visible{visibility:visible}
.tinygrailMagic .sr-only{clip:rect(0,0,0,0);white-space:nowrap;border-width:0;width:1px;height:1px;margin:-1px;padding:0;position:absolute;overflow:hidden}
.tinygrailMagic .not-sr-only{clip:auto;white-space:normal;width:auto;height:auto;margin:0;padding:0;position:static;overflow:visible}
.tinygrailMagic .absolute{position:absolute}
.tinygrailMagic .fixed{position:fixed}
.tinygrailMagic .relative{position:relative}
.tinygrailMagic .static{position:static}
.tinygrailMagic .sticky{position:sticky}
.tinygrailMagic .inset-0{inset:calc(var(--spacing)*0)}
.tinygrailMagic .inset-y-0{inset-block:calc(var(--spacing)*0)}
.tinygrailMagic .start-0{inset-inline-start:calc(var(--spacing)*0)}
.tinygrailMagic .-top-4{top:calc(var(--spacing)*-4)}
.tinygrailMagic .top-1\\/2{top:50%}
.tinygrailMagic .top-4{top:calc(var(--spacing)*4)}
.tinygrailMagic .top-\\[50\\%\\]{top:50%}
.tinygrailMagic .right-2{right:calc(var(--spacing)*2)}
.tinygrailMagic .right-4{right:calc(var(--spacing)*4)}
.tinygrailMagic .left-2\\.5{left:calc(var(--spacing)*2.5)}
.tinygrailMagic .left-\\[50\\%\\]{left:50%}
.tinygrailMagic .z-50{z-index:50}
.tinygrailMagic .z-100{z-index:100}
.tinygrailMagic .container{width:100%}
@media (width>=480px){.tinygrailMagic .container{max-width:480px}
}
@media (width>=40rem){.tinygrailMagic .container{max-width:40rem}
}
@media (width>=48rem){.tinygrailMagic .container{max-width:48rem}
}
@media (width>=64rem){.tinygrailMagic .container{max-width:64rem}
}
@media (width>=80rem){.tinygrailMagic .container{max-width:80rem}
}
@media (width>=96rem){.tinygrailMagic .container{max-width:96rem}
}
.tinygrailMagic .m-2{margin:calc(var(--spacing)*2)}
.tinygrailMagic .-mx-1{margin-inline:calc(var(--spacing)*-1)}
.tinygrailMagic .mx-2{margin-inline:calc(var(--spacing)*2)}
.tinygrailMagic .my-1{margin-block:calc(var(--spacing)*1)}
.tinygrailMagic .my-auto{margin-block:auto}
.tinygrailMagic .ms-3{margin-inline-start:calc(var(--spacing)*3)}
.tinygrailMagic .-me-px{margin-inline-end:-1px}
.tinygrailMagic .-mt-px{margin-top:-1px}
.tinygrailMagic .mt-0\\.5{margin-top:calc(var(--spacing)*.5)}
.tinygrailMagic .mt-1{margin-top:calc(var(--spacing)*1)}
.tinygrailMagic .mt-1\\.5{margin-top:calc(var(--spacing)*1.5)}
.tinygrailMagic .mt-2{margin-top:calc(var(--spacing)*2)}
.tinygrailMagic .mt-3{margin-top:calc(var(--spacing)*3)}
.tinygrailMagic .mt-4{margin-top:calc(var(--spacing)*4)}
.tinygrailMagic .mb-1{margin-bottom:calc(var(--spacing)*1)}
.tinygrailMagic .mb-2{margin-bottom:calc(var(--spacing)*2)}
.tinygrailMagic .mb-3{margin-bottom:calc(var(--spacing)*3)}
.tinygrailMagic .ml-1{margin-left:calc(var(--spacing)*1)}
.tinygrailMagic .ml-2{margin-left:calc(var(--spacing)*2)}
.tinygrailMagic .ml-4{margin-left:calc(var(--spacing)*4)}
.tinygrailMagic .ml-auto{margin-left:auto}
.tinygrailMagic .line-clamp-1{-webkit-line-clamp:1;-webkit-box-orient:vertical;display:-webkit-box;overflow:hidden}
.tinygrailMagic .block{display:block}
.tinygrailMagic .contents{display:contents}
.tinygrailMagic .flex{display:flex}
.tinygrailMagic .grid{display:grid}
.tinygrailMagic .hidden{display:none}
.tinygrailMagic .inline{display:inline}
.tinygrailMagic .inline-block{display:inline-block}
.tinygrailMagic .inline-flex{display:inline-flex}
.tinygrailMagic .inline-grid{display:inline-grid}
.tinygrailMagic .list-item{display:list-item}
.tinygrailMagic .aspect-square{aspect-ratio:1}
.tinygrailMagic .size-2{width:calc(var(--spacing)*2);height:calc(var(--spacing)*2)}
.tinygrailMagic .size-3{width:calc(var(--spacing)*3);height:calc(var(--spacing)*3)}
.tinygrailMagic .size-3\\.5{width:calc(var(--spacing)*3.5);height:calc(var(--spacing)*3.5)}
.tinygrailMagic .size-4{width:calc(var(--spacing)*4);height:calc(var(--spacing)*4)}
.tinygrailMagic .size-5{width:calc(var(--spacing)*5);height:calc(var(--spacing)*5)}
.tinygrailMagic .size-7{width:calc(var(--spacing)*7);height:calc(var(--spacing)*7)}
.tinygrailMagic .size-8{width:calc(var(--spacing)*8);height:calc(var(--spacing)*8)}
.tinygrailMagic .size-9{width:calc(var(--spacing)*9);height:calc(var(--spacing)*9)}
.tinygrailMagic .size-10{width:calc(var(--spacing)*10);height:calc(var(--spacing)*10)}
.tinygrailMagic .size-full{width:100%;height:100%}
.tinygrailMagic .h-0\\.5{height:calc(var(--spacing)*.5)}
.tinygrailMagic .h-1{height:calc(var(--spacing)*1)}
.tinygrailMagic .h-1\\/2{height:50%}
.tinygrailMagic .h-2{height:calc(var(--spacing)*2)}
.tinygrailMagic .h-3\\.5{height:calc(var(--spacing)*3.5)}
.tinygrailMagic .h-6{height:calc(var(--spacing)*6)}
.tinygrailMagic .h-7{height:calc(var(--spacing)*7)}
.tinygrailMagic .h-8{height:calc(var(--spacing)*8)}
.tinygrailMagic .h-9{height:calc(var(--spacing)*9)}
.tinygrailMagic .h-10{height:calc(var(--spacing)*10)}
.tinygrailMagic .h-32{height:calc(var(--spacing)*32)}
.tinygrailMagic .h-\\[1\\.15rem\\]{height:1.15rem}
.tinygrailMagic .h-\\[168px\\]{height:168px}
.tinygrailMagic .h-\\[calc\\(100\\%\\+2px\\)\\]{height:calc(100% + 2px)}
.tinygrailMagic .h-full{height:100%}
.tinygrailMagic .h-px{height:1px}
.tinygrailMagic .max-h-28{max-height:calc(var(--spacing)*28)}
.tinygrailMagic .max-h-36{max-height:calc(var(--spacing)*36)}
.tinygrailMagic .max-h-40{max-height:calc(var(--spacing)*40)}
.tinygrailMagic .max-h-72{max-height:calc(var(--spacing)*72)}
.tinygrailMagic .min-h-0{min-height:calc(var(--spacing)*0)}
.tinygrailMagic .w-0\\.5{width:calc(var(--spacing)*.5)}
.tinygrailMagic .w-3{width:calc(var(--spacing)*3)}
.tinygrailMagic .w-6{width:calc(var(--spacing)*6)}
.tinygrailMagic .w-8{width:calc(var(--spacing)*8)}
.tinygrailMagic .w-20{width:calc(var(--spacing)*20)}
.tinygrailMagic .w-24{width:calc(var(--spacing)*24)}
.tinygrailMagic .w-36{width:calc(var(--spacing)*36)}
.tinygrailMagic .w-40{width:calc(var(--spacing)*40)}
.tinygrailMagic .w-fit{width:fit-content}
.tinygrailMagic .w-full{width:100%}
.tinygrailMagic .max-w-\\[calc\\(100\\%-2rem\\)\\]{max-width:calc(100% - 2rem)}
.tinygrailMagic .min-w-0{min-width:calc(var(--spacing)*0)}
.tinygrailMagic .min-w-20{min-width:calc(var(--spacing)*20)}
.tinygrailMagic .min-w-\\[8rem\\]{min-width:8rem}
.tinygrailMagic .flex-1{flex:1}
.tinygrailMagic .shrink-0{flex-shrink:0}
.tinygrailMagic .grow{flex-grow:1}
.tinygrailMagic .origin-top{transform-origin:top}
.tinygrailMagic .-translate-x-1\\/2{--tw-translate-x: -50% ;translate:var(--tw-translate-x)var(--tw-translate-y)}
.tinygrailMagic .translate-x-\\[-50\\%\\]{--tw-translate-x:-50%;translate:var(--tw-translate-x)var(--tw-translate-y)}
.tinygrailMagic .-translate-y-1\\/2{--tw-translate-y: -50% ;translate:var(--tw-translate-x)var(--tw-translate-y)}
.tinygrailMagic .-translate-y-full{--tw-translate-y:-100%;translate:var(--tw-translate-x)var(--tw-translate-y)}
.tinygrailMagic .translate-y-\\[-50\\%\\]{--tw-translate-y:-50%;translate:var(--tw-translate-x)var(--tw-translate-y)}
.tinygrailMagic .scale-75{--tw-scale-x:75%;--tw-scale-y:75%;--tw-scale-z:75%;scale:var(--tw-scale-x)var(--tw-scale-y)}
.tinygrailMagic .-rotate-90{rotate:-90deg}
.tinygrailMagic .transform{transform:var(--tw-rotate-x)var(--tw-rotate-y)var(--tw-rotate-z)var(--tw-skew-x)var(--tw-skew-y)}
.tinygrailMagic .animate-in{animation:enter var(--tw-duration,.15s)var(--tw-ease,ease)}
.tinygrailMagic .animate-spin{animation:var(--animate-spin)}
.tinygrailMagic .cursor-default{cursor:default}
.tinygrailMagic .cursor-pointer{cursor:pointer}
.tinygrailMagic .grid-cols-1{grid-template-columns:repeat(1,minmax(0,1fr))}
.tinygrailMagic .grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}
.tinygrailMagic .grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}
.tinygrailMagic .flex-col{flex-direction:column}
.tinygrailMagic .flex-col-reverse{flex-direction:column-reverse}
.tinygrailMagic .flex-row{flex-direction:row}
.tinygrailMagic .flex-wrap{flex-wrap:wrap}
.tinygrailMagic .items-center{align-items:center}
.tinygrailMagic .items-start{align-items:flex-start}
.tinygrailMagic .justify-between{justify-content:space-between}
.tinygrailMagic .justify-center{justify-content:center}
.tinygrailMagic .justify-end{justify-content:flex-end}
.tinygrailMagic .gap-0\\.5{gap:calc(var(--spacing)*.5)}
.tinygrailMagic .gap-1{gap:calc(var(--spacing)*1)}
.tinygrailMagic .gap-1\\.5{gap:calc(var(--spacing)*1.5)}
.tinygrailMagic .gap-2{gap:calc(var(--spacing)*2)}
.tinygrailMagic .gap-3{gap:calc(var(--spacing)*3)}
.tinygrailMagic .gap-4{gap:calc(var(--spacing)*4)}
:where(.tinygrailMagic .space-y-1>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing)*1)*var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing)*1)*calc(1 - var(--tw-space-y-reverse)))}
:where(.tinygrailMagic .space-y-1\\.5>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing)*1.5)*var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing)*1.5)*calc(1 - var(--tw-space-y-reverse)))}
:where(.tinygrailMagic .space-y-2>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing)*2)*var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing)*2)*calc(1 - var(--tw-space-y-reverse)))}
:where(.tinygrailMagic .space-y-4>:not(:last-child)){--tw-space-y-reverse:0;margin-block-start:calc(calc(var(--spacing)*4)*var(--tw-space-y-reverse));margin-block-end:calc(calc(var(--spacing)*4)*calc(1 - var(--tw-space-y-reverse)))}
.tinygrailMagic .gap-x-1{column-gap:calc(var(--spacing)*1)}
.tinygrailMagic .gap-x-1\\.5{column-gap:calc(var(--spacing)*1.5)}
.tinygrailMagic .gap-x-2{column-gap:calc(var(--spacing)*2)}
.tinygrailMagic .gap-x-3{column-gap:calc(var(--spacing)*3)}
.tinygrailMagic .gap-y-1{row-gap:calc(var(--spacing)*1)}
:where(.tinygrailMagic .divide-y>:not(:last-child)){--tw-divide-y-reverse:0;border-bottom-style:var(--tw-border-style);border-top-style:var(--tw-border-style);border-top-width:calc(1px*var(--tw-divide-y-reverse));border-bottom-width:calc(1px*calc(1 - var(--tw-divide-y-reverse)))}
:where(.tinygrailMagic .divide-border\\/50>:not(:last-child)){border-color:color-mix(in oklab,var(--border)50%,transparent)}
.tinygrailMagic .self-end{align-self:flex-end}
.tinygrailMagic .self-start{align-self:flex-start}
.tinygrailMagic .truncate{text-overflow:ellipsis;white-space:nowrap;overflow:hidden}
.tinygrailMagic .overflow-hidden{overflow:hidden}
.tinygrailMagic .overflow-x-hidden{overflow-x:hidden}
.tinygrailMagic .overflow-y-auto{overflow-y:auto}
.tinygrailMagic .rounded{border-radius:.25rem}
.tinygrailMagic .rounded-full{border-radius:3.40282e38px}
.tinygrailMagic .rounded-lg{border-radius:var(--radius)}
.tinygrailMagic .rounded-md{border-radius:calc(var(--radius) - 2px)}
.tinygrailMagic .rounded-sm{border-radius:calc(var(--radius) - 4px)}
.tinygrailMagic .rounded-xl{border-radius:calc(var(--radius) + 4px)}
.tinygrailMagic .rounded-xs{border-radius:var(--radius-xs)}
.tinygrailMagic .rounded-t-lg{border-top-left-radius:var(--radius);border-top-right-radius:var(--radius)}
.tinygrailMagic .border{border-style:var(--tw-border-style);border-width:1px}
.tinygrailMagic .border-0{border-style:var(--tw-border-style);border-width:0}
.tinygrailMagic .border-t{border-top-style:var(--tw-border-style);border-top-width:1px}
.tinygrailMagic .border-b{border-bottom-style:var(--tw-border-style);border-bottom-width:1px}
.tinygrailMagic .border-dashed{--tw-border-style:dashed;border-style:dashed}
.tinygrailMagic .border-amber-300\\/60{border-color:color-mix(in oklab,var(--color-amber-300)60%,transparent)}
.tinygrailMagic .border-amber-400\\/30{border-color:color-mix(in oklab,var(--color-amber-400)30%,transparent)}
.tinygrailMagic .border-border\\/40{border-color:color-mix(in oklab,var(--border)40%,transparent)}
.tinygrailMagic .border-border\\/50{border-color:color-mix(in oklab,var(--border)50%,transparent)}
.tinygrailMagic .border-border\\/60{border-color:color-mix(in oklab,var(--border)60%,transparent)}
.tinygrailMagic .border-border\\/70{border-color:color-mix(in oklab,var(--border)70%,transparent)}
.tinygrailMagic .border-input{border-color:var(--input)}
.tinygrailMagic .border-red-300\\/50{border-color:color-mix(in oklab,var(--color-red-300)50%,transparent)}
.tinygrailMagic .border-transparent{border-color:#0000}
.tinygrailMagic .bg-amber-50\\/60{background-color:color-mix(in oklab,var(--color-amber-50)60%,transparent)}
.tinygrailMagic .bg-amber-500{background-color:var(--color-amber-500)}
.tinygrailMagic .bg-amber-500\\/10{background-color:color-mix(in oklab,var(--color-amber-500)10%,transparent)}
.tinygrailMagic .bg-amber-500\\/70{background-color:color-mix(in oklab,var(--color-amber-500)70%,transparent)}
.tinygrailMagic .bg-background{background-color:var(--background)}
.tinygrailMagic .bg-black\\/50{background-color:color-mix(in oklab,var(--color-black)50%,transparent)}
.tinygrailMagic .bg-blue-500{background-color:var(--color-blue-500)}
.tinygrailMagic .bg-border{background-color:var(--border)}
.tinygrailMagic .bg-cyan-500{background-color:var(--color-cyan-500)}
.tinygrailMagic .bg-destructive{background-color:var(--destructive)}
.tinygrailMagic .bg-emerald-500{background-color:var(--color-emerald-500)}
.tinygrailMagic .bg-fuchsia-500{background-color:var(--color-fuchsia-500)}
.tinygrailMagic .bg-green-500{background-color:var(--color-green-500)}
.tinygrailMagic .bg-green-500\\/10{background-color:color-mix(in oklab,var(--color-green-500)10%,transparent)}
.tinygrailMagic .bg-indigo-500{background-color:var(--color-indigo-500)}
.tinygrailMagic .bg-lime-500{background-color:var(--color-lime-500)}
.tinygrailMagic .bg-muted{background-color:var(--muted)}
.tinygrailMagic .bg-muted\\/10{background-color:color-mix(in oklab,var(--muted)10%,transparent)}
.tinygrailMagic .bg-muted\\/20{background-color:color-mix(in oklab,var(--muted)20%,transparent)}
.tinygrailMagic .bg-muted\\/30{background-color:color-mix(in oklab,var(--muted)30%,transparent)}
.tinygrailMagic .bg-muted\\/50{background-color:color-mix(in oklab,var(--muted)50%,transparent)}
.tinygrailMagic .bg-orange-500{background-color:var(--color-orange-500)}
.tinygrailMagic .bg-pink-500{background-color:var(--color-pink-500)}
.tinygrailMagic .bg-popover{background-color:var(--popover)}
.tinygrailMagic .bg-primary{background-color:var(--primary)}
.tinygrailMagic .bg-primary\\/20{background-color:color-mix(in oklab,var(--primary)20%,transparent)}
.tinygrailMagic .bg-purple-500{background-color:var(--color-purple-500)}
.tinygrailMagic .bg-red-500\\/5{background-color:color-mix(in oklab,var(--color-red-500)5%,transparent)}
.tinygrailMagic .bg-red-500\\/10{background-color:color-mix(in oklab,var(--color-red-500)10%,transparent)}
.tinygrailMagic .bg-rose-500{background-color:var(--color-rose-500)}
.tinygrailMagic .bg-secondary{background-color:var(--secondary)}
.tinygrailMagic .bg-sky-500{background-color:var(--color-sky-500)}
.tinygrailMagic .bg-sky-500\\/10{background-color:color-mix(in oklab,var(--color-sky-500)10%,transparent)}
.tinygrailMagic .bg-sky-500\\/70{background-color:color-mix(in oklab,var(--color-sky-500)70%,transparent)}
.tinygrailMagic .bg-slate-400{background-color:var(--color-slate-400)}
.tinygrailMagic .bg-teal-500{background-color:var(--color-teal-500)}
.tinygrailMagic .bg-transparent{background-color:#0000}
.tinygrailMagic .bg-violet-500{background-color:var(--color-violet-500)}
.tinygrailMagic .bg-yellow-500{background-color:var(--color-yellow-500)}
.tinygrailMagic .object-cover{object-fit:cover}
.tinygrailMagic .object-top{object-position:top}
.tinygrailMagic .p-0\\.5{padding:calc(var(--spacing)*.5)}
.tinygrailMagic .p-1{padding:calc(var(--spacing)*1)}
.tinygrailMagic .p-2{padding:calc(var(--spacing)*2)}
.tinygrailMagic .p-3{padding:calc(var(--spacing)*3)}
.tinygrailMagic .p-4{padding:calc(var(--spacing)*4)}
.tinygrailMagic .p-5{padding:calc(var(--spacing)*5)}
.tinygrailMagic .p-6{padding:calc(var(--spacing)*6)}
.tinygrailMagic .px-1{padding-inline:calc(var(--spacing)*1)}
.tinygrailMagic .px-1\\.5{padding-inline:calc(var(--spacing)*1.5)}
.tinygrailMagic .px-2{padding-inline:calc(var(--spacing)*2)}
.tinygrailMagic .px-3{padding-inline:calc(var(--spacing)*3)}
.tinygrailMagic .px-4{padding-inline:calc(var(--spacing)*4)}
.tinygrailMagic .px-6{padding-inline:calc(var(--spacing)*6)}
.tinygrailMagic .py-0{padding-block:calc(var(--spacing)*0)}
.tinygrailMagic .py-0\\.5{padding-block:calc(var(--spacing)*.5)}
.tinygrailMagic .py-1{padding-block:calc(var(--spacing)*1)}
.tinygrailMagic .py-1\\.5{padding-block:calc(var(--spacing)*1.5)}
.tinygrailMagic .py-2{padding-block:calc(var(--spacing)*2)}
.tinygrailMagic .py-3{padding-block:calc(var(--spacing)*3)}
.tinygrailMagic .py-4{padding-block:calc(var(--spacing)*4)}
.tinygrailMagic .py-8{padding-block:calc(var(--spacing)*8)}
.tinygrailMagic .ps-9{padding-inline-start:calc(var(--spacing)*9)}
.tinygrailMagic .pt-1{padding-top:calc(var(--spacing)*1)}
.tinygrailMagic .pt-2{padding-top:calc(var(--spacing)*2)}
.tinygrailMagic .pt-4{padding-top:calc(var(--spacing)*4)}
.tinygrailMagic .pr-8{padding-right:calc(var(--spacing)*8)}
.tinygrailMagic .pl-2{padding-left:calc(var(--spacing)*2)}
.tinygrailMagic .pl-8{padding-left:calc(var(--spacing)*8)}
.tinygrailMagic .text-center{text-align:center}
.tinygrailMagic .text-left{text-align:left}
.tinygrailMagic .text-right{text-align:right}
.tinygrailMagic .font-mono{font-family:var(--font-mono)}
.tinygrailMagic .text-base{font-size:var(--text-base);line-height:var(--tw-leading,var(--text-base--line-height))}
.tinygrailMagic .text-lg{font-size:var(--text-lg);line-height:var(--tw-leading,var(--text-lg--line-height))}
.tinygrailMagic .text-sm{font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height))}
.tinygrailMagic .text-xs{font-size:var(--text-xs);line-height:var(--tw-leading,var(--text-xs--line-height))}
.tinygrailMagic .text-\\[10px\\]{font-size:10px}
.tinygrailMagic .text-\\[11px\\]{font-size:11px}
.tinygrailMagic .leading-none{--tw-leading:1;line-height:1}
.tinygrailMagic .leading-snug{--tw-leading:var(--leading-snug);line-height:var(--leading-snug)}
.tinygrailMagic .font-bold{--tw-font-weight:var(--font-weight-bold);font-weight:var(--font-weight-bold)}
.tinygrailMagic .font-medium{--tw-font-weight:var(--font-weight-medium);font-weight:var(--font-weight-medium)}
.tinygrailMagic .font-normal{--tw-font-weight:var(--font-weight-normal);font-weight:var(--font-weight-normal)}
.tinygrailMagic .font-semibold{--tw-font-weight:var(--font-weight-semibold);font-weight:var(--font-weight-semibold)}
.tinygrailMagic .break-all{word-break:break-all}
.tinygrailMagic .text-clip{text-overflow:clip}
.tinygrailMagic .text-ellipsis{text-overflow:ellipsis}
.tinygrailMagic .whitespace-nowrap{white-space:nowrap}
.tinygrailMagic .text-amber-300{color:var(--color-amber-300)}
.tinygrailMagic .text-amber-400{color:var(--color-amber-400)}
.tinygrailMagic .text-amber-500{color:var(--color-amber-500)}
.tinygrailMagic .text-amber-600{color:var(--color-amber-600)}
.tinygrailMagic .text-amber-800{color:var(--color-amber-800)}
.tinygrailMagic .text-border{color:var(--border)}
.tinygrailMagic .text-emerald-300{color:var(--color-emerald-300)}
.tinygrailMagic .text-emerald-400{color:var(--color-emerald-400)}
.tinygrailMagic .text-foreground{color:var(--foreground)}
.tinygrailMagic .text-green-300{color:var(--color-green-300)}
.tinygrailMagic .text-muted-foreground{color:var(--muted-foreground)}
.tinygrailMagic .text-muted-foreground\\/50{color:color-mix(in oklab,var(--muted-foreground)50%,transparent)}
.tinygrailMagic .text-muted-foreground\\/60{color:color-mix(in oklab,var(--muted-foreground)60%,transparent)}
.tinygrailMagic .text-muted-foreground\\/70{color:color-mix(in oklab,var(--muted-foreground)70%,transparent)}
.tinygrailMagic .text-muted-foreground\\/80{color:color-mix(in oklab,var(--muted-foreground)80%,transparent)}
.tinygrailMagic .text-popover-foreground{color:var(--popover-foreground)}
.tinygrailMagic .text-primary{color:var(--primary)}
.tinygrailMagic .text-primary-foreground{color:var(--primary-foreground)}
.tinygrailMagic .text-red-300{color:var(--color-red-300)}
.tinygrailMagic .text-red-400{color:var(--color-red-400)}
.tinygrailMagic .text-red-600{color:var(--color-red-600)}
.tinygrailMagic .text-secondary-foreground{color:var(--secondary-foreground)}
.tinygrailMagic .text-sky-300{color:var(--color-sky-300)}
.tinygrailMagic .text-sky-400{color:var(--color-sky-400)}
.tinygrailMagic .text-sky-600{color:var(--color-sky-600)}
.tinygrailMagic .text-white{color:var(--color-white)}
.tinygrailMagic .capitalize{text-transform:capitalize}
.tinygrailMagic .lowercase{text-transform:lowercase}
.tinygrailMagic .normal-case{text-transform:none}
.tinygrailMagic .uppercase{text-transform:uppercase}
.tinygrailMagic .italic{font-style:italic}
.tinygrailMagic .not-italic{font-style:normal}
.tinygrailMagic .tabular-nums{--tw-numeric-spacing:tabular-nums;font-variant-numeric:var(--tw-ordinal,)var(--tw-slashed-zero,)var(--tw-numeric-figure,)var(--tw-numeric-spacing,)var(--tw-numeric-fraction,)}
.tinygrailMagic .line-through{text-decoration-line:line-through}
.tinygrailMagic .no-underline{text-decoration-line:none}
.tinygrailMagic .underline{text-decoration-line:underline}
.tinygrailMagic .decoration-dotted{text-decoration-style:dotted}
.tinygrailMagic .underline-offset-2{text-underline-offset:2px}
.tinygrailMagic .underline-offset-4{text-underline-offset:4px}
.tinygrailMagic .opacity-50{opacity:.5}
.tinygrailMagic .opacity-70{opacity:.7}
.tinygrailMagic .shadow{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a),0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}
.tinygrailMagic .shadow-lg{--tw-shadow:0 10px 15px -3px var(--tw-shadow-color,#0000001a),0 4px 6px -4px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}
.tinygrailMagic .shadow-md{--tw-shadow:0 4px 6px -1px var(--tw-shadow-color,#0000001a),0 2px 4px -2px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}
.tinygrailMagic .shadow-xs{--tw-shadow:0 1px 2px 0 var(--tw-shadow-color,#0000000d);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}
.tinygrailMagic .ring{--tw-ring-shadow:var(--tw-ring-inset,)0 0 0 calc(1px + var(--tw-ring-offset-width))var(--tw-ring-color,currentColor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}
.tinygrailMagic .ring-0{--tw-ring-shadow:var(--tw-ring-inset,)0 0 0 calc(0px + var(--tw-ring-offset-width))var(--tw-ring-color,currentColor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}
.tinygrailMagic .ring-offset-background{--tw-ring-offset-color:var(--background)}
.tinygrailMagic .outline-hidden{--tw-outline-style:none;outline-style:none}
@media (forced-colors:active){.tinygrailMagic .outline-hidden{outline-offset:2px;outline:2px solid #0000}
}
.tinygrailMagic .outline{outline-style:var(--tw-outline-style);outline-width:1px}
.tinygrailMagic .outline-offset-2{outline-offset:2px}
.tinygrailMagic .filter{filter:var(--tw-blur,)var(--tw-brightness,)var(--tw-contrast,)var(--tw-grayscale,)var(--tw-hue-rotate,)var(--tw-invert,)var(--tw-saturate,)var(--tw-sepia,)var(--tw-drop-shadow,)}
.tinygrailMagic .transition{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to,opacity,box-shadow,transform,translate,scale,rotate,filter,-webkit-backdrop-filter,backdrop-filter;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}
.tinygrailMagic .transition-\\[color\\,box-shadow\\]{transition-property:color,box-shadow;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}
.tinygrailMagic .transition-all{transition-property:all;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}
.tinygrailMagic .transition-colors{transition-property:color,background-color,border-color,outline-color,text-decoration-color,fill,stroke,--tw-gradient-from,--tw-gradient-via,--tw-gradient-to;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}
.tinygrailMagic .transition-opacity{transition-property:opacity;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}
.tinygrailMagic .transition-transform{transition-property:transform,translate,scale,rotate;transition-timing-function:var(--tw-ease,var(--default-transition-timing-function));transition-duration:var(--tw-duration,var(--default-transition-duration))}
.tinygrailMagic .duration-200{--tw-duration:.2s;transition-duration:.2s}
.tinygrailMagic .outline-none{--tw-outline-style:none;outline-style:none}
.tinygrailMagic .select-none{-webkit-user-select:none;user-select:none}
.tinygrailMagic .fade-in-0{--tw-enter-opacity:0}
.tinygrailMagic .paused{animation-play-state:paused}
.tinygrailMagic .zoom-in-95{--tw-enter-scale:.95}
:is(.tinygrailMagic .\\*\\:not-first\\:mt-2>*):not(:first-child){margin-top:calc(var(--spacing)*2)}
.tinygrailMagic .group-data-\\[disabled\\=true\\]\\:pointer-events-none:is(:where(.group)[data-disabled=true] *){pointer-events:none}
.tinygrailMagic .group-data-\\[disabled\\=true\\]\\:opacity-50:is(:where(.group)[data-disabled=true] *){opacity:.5}
.tinygrailMagic .peer-disabled\\:cursor-not-allowed:is(:where(.peer):disabled~*){cursor:not-allowed}
.tinygrailMagic .peer-disabled\\:opacity-50:is(:where(.peer):disabled~*){opacity:.5}
.tinygrailMagic .selection\\:bg-primary ::selection{background-color:var(--primary)}
.tinygrailMagic .selection\\:bg-primary::selection{background-color:var(--primary)}
.tinygrailMagic .selection\\:text-primary-foreground ::selection{color:var(--primary-foreground)}
.tinygrailMagic .selection\\:text-primary-foreground::selection{color:var(--primary-foreground)}
.tinygrailMagic .file\\:inline-flex::file-selector-button{display:inline-flex}
.tinygrailMagic .file\\:h-7::file-selector-button{height:calc(var(--spacing)*7)}
.tinygrailMagic .file\\:border-0::file-selector-button{border-style:var(--tw-border-style);border-width:0}
.tinygrailMagic .file\\:bg-transparent::file-selector-button{background-color:#0000}
.tinygrailMagic .file\\:text-sm::file-selector-button{font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height))}
.tinygrailMagic .file\\:font-medium::file-selector-button{--tw-font-weight:var(--font-weight-medium);font-weight:var(--font-weight-medium)}
.tinygrailMagic .file\\:text-foreground::file-selector-button{color:var(--foreground)}
.tinygrailMagic .placeholder\\:text-muted-foreground::placeholder{color:var(--muted-foreground)}
.tinygrailMagic .last\\:border-0:last-child{border-style:var(--tw-border-style);border-width:0}
.tinygrailMagic .focus-within\\:border-ring:focus-within{border-color:var(--ring)}
.tinygrailMagic .focus-within\\:ring-\\[3px\\]:focus-within{--tw-ring-shadow:var(--tw-ring-inset,)0 0 0 calc(3px + var(--tw-ring-offset-width))var(--tw-ring-color,currentColor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}
.tinygrailMagic .focus-within\\:ring-ring\\/50:focus-within{--tw-ring-color:color-mix(in oklab,var(--ring)50%,transparent)}
@media (hover:hover){.tinygrailMagic .hover\\:bg-accent:hover{background-color:var(--accent)}
.tinygrailMagic .hover\\:bg-destructive\\/90:hover{background-color:color-mix(in oklab,var(--destructive)90%,transparent)}
.tinygrailMagic .hover\\:bg-muted:hover{background-color:var(--muted)}
.tinygrailMagic .hover\\:bg-muted\\/20:hover{background-color:color-mix(in oklab,var(--muted)20%,transparent)}
.tinygrailMagic .hover\\:bg-muted\\/30:hover{background-color:color-mix(in oklab,var(--muted)30%,transparent)}
.tinygrailMagic .hover\\:bg-muted\\/60:hover{background-color:color-mix(in oklab,var(--muted)60%,transparent)}
.tinygrailMagic .hover\\:bg-primary\\/90:hover{background-color:color-mix(in oklab,var(--primary)90%,transparent)}
.tinygrailMagic .hover\\:bg-secondary\\/80:hover{background-color:color-mix(in oklab,var(--secondary)80%,transparent)}
.tinygrailMagic .hover\\:text-accent-foreground:hover{color:var(--accent-foreground)}
.tinygrailMagic .hover\\:text-foreground:hover{color:var(--foreground)}
.tinygrailMagic .hover\\:text-muted-foreground:hover{color:var(--muted-foreground)}
.tinygrailMagic .hover\\:text-primary:hover{color:var(--primary)}
.tinygrailMagic .hover\\:underline:hover{text-decoration-line:underline}
.tinygrailMagic .hover\\:opacity-100:hover{opacity:1}
}
.tinygrailMagic .focus\\:bg-accent:focus{background-color:var(--accent)}
.tinygrailMagic .focus\\:text-accent-foreground:focus{color:var(--accent-foreground)}
.tinygrailMagic .focus\\:ring-2:focus{--tw-ring-shadow:var(--tw-ring-inset,)0 0 0 calc(2px + var(--tw-ring-offset-width))var(--tw-ring-color,currentColor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}
.tinygrailMagic .focus\\:ring-ring:focus{--tw-ring-color:var(--ring)}
.tinygrailMagic .focus\\:ring-offset-2:focus{--tw-ring-offset-width:2px;--tw-ring-offset-shadow:var(--tw-ring-inset,)0 0 0 var(--tw-ring-offset-width)var(--tw-ring-offset-color)}
.tinygrailMagic .focus\\:outline-hidden:focus{--tw-outline-style:none;outline-style:none}
@media (forced-colors:active){.tinygrailMagic .focus\\:outline-hidden:focus{outline-offset:2px;outline:2px solid #0000}
}
.tinygrailMagic .focus-visible\\:border-ring:focus-visible{border-color:var(--ring)}
.tinygrailMagic .focus-visible\\:ring-\\[3px\\]:focus-visible{--tw-ring-shadow:var(--tw-ring-inset,)0 0 0 calc(3px + var(--tw-ring-offset-width))var(--tw-ring-color,currentColor);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}
.tinygrailMagic .focus-visible\\:ring-destructive\\/20:focus-visible{--tw-ring-color:color-mix(in oklab,var(--destructive)20%,transparent)}
.tinygrailMagic .focus-visible\\:ring-ring\\/50:focus-visible{--tw-ring-color:color-mix(in oklab,var(--ring)50%,transparent)}
.tinygrailMagic .focus-visible\\:outline:focus-visible{outline-style:var(--tw-outline-style);outline-width:1px}
.tinygrailMagic .focus-visible\\:outline-ring\\/70:focus-visible{outline-color:color-mix(in oklab,var(--ring)70%,transparent)}
.tinygrailMagic .disabled\\:pointer-events-none:disabled{pointer-events:none}
.tinygrailMagic .disabled\\:cursor-not-allowed:disabled{cursor:not-allowed}
.tinygrailMagic .disabled\\:opacity-40:disabled{opacity:.4}
.tinygrailMagic .disabled\\:opacity-50:disabled{opacity:.5}
.tinygrailMagic .has-\\[\\>svg\\]\\:px-2\\.5:has(>svg){padding-inline:calc(var(--spacing)*2.5)}
.tinygrailMagic .has-\\[\\>svg\\]\\:px-3:has(>svg){padding-inline:calc(var(--spacing)*3)}
.tinygrailMagic .has-\\[\\>svg\\]\\:px-4:has(>svg){padding-inline:calc(var(--spacing)*4)}
.tinygrailMagic .aria-invalid\\:border-destructive[aria-invalid=true]{border-color:var(--destructive)}
.tinygrailMagic .aria-invalid\\:ring-destructive\\/20[aria-invalid=true]{--tw-ring-color:color-mix(in oklab,var(--destructive)20%,transparent)}
.tinygrailMagic .data-\\[disabled\\]\\:pointer-events-none[data-disabled]{pointer-events:none}
.tinygrailMagic .data-\\[disabled\\]\\:opacity-50[data-disabled]{opacity:.5}
.tinygrailMagic .data-\\[placeholder\\]\\:text-muted-foreground[data-placeholder]{color:var(--muted-foreground)}
.tinygrailMagic .data-\\[size\\=default\\]\\:h-9[data-size=default]{height:calc(var(--spacing)*9)}
.tinygrailMagic .data-\\[size\\=sm\\]\\:h-8[data-size=sm]{height:calc(var(--spacing)*8)}
.tinygrailMagic .data-\\[size\\=xs\\]\\:h-7[data-size=xs]{height:calc(var(--spacing)*7)}
:is(.tinygrailMagic .\\*\\:data-\\[slot\\=select-value\\]\\:line-clamp-1>*)[data-slot=select-value]{-webkit-line-clamp:1;-webkit-box-orient:vertical;display:-webkit-box;overflow:hidden}
:is(.tinygrailMagic .\\*\\:data-\\[slot\\=select-value\\]\\:flex>*)[data-slot=select-value]{display:flex}
:is(.tinygrailMagic .\\*\\:data-\\[slot\\=select-value\\]\\:items-center>*)[data-slot=select-value]{align-items:center}
:is(.tinygrailMagic .\\*\\:data-\\[slot\\=select-value\\]\\:gap-2>*)[data-slot=select-value]{gap:calc(var(--spacing)*2)}
.tinygrailMagic .data-\\[state\\=active\\]\\:bg-background[data-state=active]{background-color:var(--background)}
.tinygrailMagic .data-\\[state\\=active\\]\\:text-foreground[data-state=active]{color:var(--foreground)}
.tinygrailMagic .data-\\[state\\=active\\]\\:shadow-sm[data-state=active]{--tw-shadow:0 1px 3px 0 var(--tw-shadow-color,#0000001a),0 1px 2px -1px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}
.tinygrailMagic .data-\\[state\\=active\\]\\:shadow-black\\/5[data-state=active]{--tw-shadow-color:color-mix(in oklab,var(--color-black)5%,transparent)}
.tinygrailMagic .data-\\[state\\=checked\\]\\:translate-x-\\[calc\\(100\\%-2px\\)\\][data-state=checked]{--tw-translate-x: calc(100% - 2px) ;translate:var(--tw-translate-x)var(--tw-translate-y)}
.tinygrailMagic .data-\\[state\\=checked\\]\\:bg-primary[data-state=checked]{background-color:var(--primary)}
.tinygrailMagic .data-\\[state\\=unchecked\\]\\:translate-x-0[data-state=unchecked]{--tw-translate-x:calc(var(--spacing)*0);translate:var(--tw-translate-x)var(--tw-translate-y)}
.tinygrailMagic .data-\\[state\\=unchecked\\]\\:bg-input[data-state=unchecked]{background-color:var(--input)}
@media (width>=40rem){.tinygrailMagic .sm\\:col-span-2{grid-column:span 2/span 2}
.tinygrailMagic .sm\\:w-36{width:calc(var(--spacing)*36)}
.tinygrailMagic .sm\\:max-w-2xl{max-width:var(--container-2xl)}
.tinygrailMagic .sm\\:max-w-4xl{max-width:var(--container-4xl)}
.tinygrailMagic .sm\\:max-w-5xl{max-width:var(--container-5xl)}
.tinygrailMagic .sm\\:max-w-lg{max-width:var(--container-lg)}
.tinygrailMagic .sm\\:grid-cols-2{grid-template-columns:repeat(2,minmax(0,1fr))}
.tinygrailMagic .sm\\:grid-cols-3{grid-template-columns:repeat(3,minmax(0,1fr))}
.tinygrailMagic .sm\\:grid-cols-4{grid-template-columns:repeat(4,minmax(0,1fr))}
.tinygrailMagic .sm\\:grid-cols-\\[1fr_1fr_1fr_auto\\]{grid-template-columns:1fr 1fr 1fr auto}
.tinygrailMagic .sm\\:flex-row{flex-direction:row}
.tinygrailMagic .sm\\:items-center{align-items:center}
.tinygrailMagic .sm\\:items-end{align-items:flex-end}
.tinygrailMagic .sm\\:justify-between{justify-content:space-between}
.tinygrailMagic .sm\\:justify-end{justify-content:flex-end}
.tinygrailMagic .sm\\:text-left{text-align:left}
}
@media (width>=48rem){.tinygrailMagic .md\\:text-sm{font-size:var(--text-sm);line-height:var(--tw-leading,var(--text-sm--line-height))}
}
.tinygrailMagic .dark\\:border-input:is(.dark *){border-color:var(--input)}
.tinygrailMagic .dark\\:bg-amber-600:is(.dark *){background-color:var(--color-amber-600)}
.tinygrailMagic .dark\\:bg-amber-950\\/20:is(.dark *){background-color:color-mix(in oklab,var(--color-amber-950)20%,transparent)}
.tinygrailMagic .dark\\:bg-blue-600:is(.dark *){background-color:var(--color-blue-600)}
.tinygrailMagic .dark\\:bg-cyan-600:is(.dark *){background-color:var(--color-cyan-600)}
.tinygrailMagic .dark\\:bg-destructive\\/60:is(.dark *){background-color:color-mix(in oklab,var(--destructive)60%,transparent)}
.tinygrailMagic .dark\\:bg-destructive\\/70:is(.dark *){background-color:color-mix(in oklab,var(--destructive)70%,transparent)}
.tinygrailMagic .dark\\:bg-emerald-600:is(.dark *){background-color:var(--color-emerald-600)}
.tinygrailMagic .dark\\:bg-fuchsia-600:is(.dark *){background-color:var(--color-fuchsia-600)}
.tinygrailMagic .dark\\:bg-green-600:is(.dark *){background-color:var(--color-green-600)}
.tinygrailMagic .dark\\:bg-indigo-600:is(.dark *){background-color:var(--color-indigo-600)}
.tinygrailMagic .dark\\:bg-input\\/30:is(.dark *){background-color:color-mix(in oklab,var(--input)30%,transparent)}
.tinygrailMagic .dark\\:bg-lime-600:is(.dark *){background-color:var(--color-lime-600)}
.tinygrailMagic .dark\\:bg-orange-600:is(.dark *){background-color:var(--color-orange-600)}
.tinygrailMagic .dark\\:bg-pink-600:is(.dark *){background-color:var(--color-pink-600)}
.tinygrailMagic .dark\\:bg-purple-600:is(.dark *){background-color:var(--color-purple-600)}
.tinygrailMagic .dark\\:bg-rose-600:is(.dark *){background-color:var(--color-rose-600)}
.tinygrailMagic .dark\\:bg-sky-600:is(.dark *){background-color:var(--color-sky-600)}
.tinygrailMagic .dark\\:bg-slate-600:is(.dark *){background-color:var(--color-slate-600)}
.tinygrailMagic .dark\\:bg-teal-600:is(.dark *){background-color:var(--color-teal-600)}
.tinygrailMagic .dark\\:bg-violet-600:is(.dark *){background-color:var(--color-violet-600)}
.tinygrailMagic .dark\\:bg-yellow-600:is(.dark *){background-color:var(--color-yellow-600)}
.tinygrailMagic .dark\\:text-amber-300:is(.dark *){color:var(--color-amber-300)}
@media (hover:hover){.tinygrailMagic .dark\\:hover\\:bg-accent\\/50:is(.dark *):hover{background-color:color-mix(in oklab,var(--accent)50%,transparent)}
.tinygrailMagic .dark\\:hover\\:bg-input\\/50:is(.dark *):hover{background-color:color-mix(in oklab,var(--input)50%,transparent)}
}
.tinygrailMagic .dark\\:focus-visible\\:ring-destructive\\/40:is(.dark *):focus-visible,.tinygrailMagic .dark\\:aria-invalid\\:ring-destructive\\/40:is(.dark *)[aria-invalid=true]{--tw-ring-color:color-mix(in oklab,var(--destructive)40%,transparent)}
.tinygrailMagic .dark\\:data-\\[state\\=checked\\]\\:bg-primary-foreground:is(.dark *)[data-state=checked]{background-color:var(--primary-foreground)}
.tinygrailMagic .dark\\:data-\\[state\\=unchecked\\]\\:bg-foreground:is(.dark *)[data-state=unchecked]{background-color:var(--foreground)}
.tinygrailMagic .dark\\:data-\\[state\\=unchecked\\]\\:bg-input\\/80:is(.dark *)[data-state=unchecked]{background-color:color-mix(in oklab,var(--input)80%,transparent)}
.tinygrailMagic .\\[\\&_svg\\]\\:pointer-events-none svg{pointer-events:none}
.tinygrailMagic .\\[\\&_svg\\]\\:shrink-0 svg{flex-shrink:0}
.tinygrailMagic .\\[\\&_svg\\:not\\(\\[class\\*\\=\\'size-\\'\\]\\)\\]\\:size-4 svg:not([class*=size-]){width:calc(var(--spacing)*4);height:calc(var(--spacing)*4)}
.tinygrailMagic .\\[\\&_svg\\:not\\(\\[class\\*\\=\\'text-\\'\\]\\)\\]\\:text-muted-foreground svg:not([class*=text-]){color:var(--muted-foreground)}
.tinygrailMagic .\\[\\&\\>svg\\]\\:pointer-events-none>svg{pointer-events:none}
.tinygrailMagic .\\[\\&\\>svg\\]\\:size-3>svg{width:calc(var(--spacing)*3);height:calc(var(--spacing)*3)}
@media (hover:hover){a:is(.tinygrailMagic .\\[a\\&\\]\\:hover\\:bg-accent):hover{background-color:var(--accent)}
a:is(.tinygrailMagic .\\[a\\&\\]\\:hover\\:bg-destructive\\/90):hover{background-color:color-mix(in oklab,var(--destructive)90%,transparent)}
a:is(.tinygrailMagic .\\[a\\&\\]\\:hover\\:bg-primary\\/90):hover{background-color:color-mix(in oklab,var(--primary)90%,transparent)}
a:is(.tinygrailMagic .\\[a\\&\\]\\:hover\\:bg-secondary\\/90):hover{background-color:color-mix(in oklab,var(--secondary)90%,transparent)}
a:is(.tinygrailMagic .\\[a\\&\\]\\:hover\\:text-accent-foreground):hover{color:var(--accent-foreground)}
}
}
:root,:host{--font-mono:ui-monospace,SFMono-Regular,Menlo,Monaco,Consolas,"Liberation Mono","Courier New",monospace;--color-red-300:oklch(.808 .114 19.571);--color-red-400:oklch(.704 .191 22.216);--color-red-500:oklch(.637 .237 25.331);--color-red-600:oklch(.577 .245 27.325);--color-orange-500:oklch(.705 .213 47.604);--color-orange-600:oklch(.646 .222 41.116);--color-amber-50:oklch(.987 .022 95.277);--color-amber-300:oklch(.879 .169 91.605);--color-amber-400:oklch(.828 .189 84.429);--color-amber-500:oklch(.769 .188 70.08);--color-amber-600:oklch(.666 .179 58.318);--color-amber-800:oklch(.473 .137 46.201);--color-amber-950:oklch(.279 .077 45.635);--color-yellow-500:oklch(.795 .184 86.047);--color-yellow-600:oklch(.681 .162 75.834);--color-lime-500:oklch(.768 .233 130.85);--color-lime-600:oklch(.648 .2 131.684);--color-green-300:oklch(.871 .15 154.449);--color-green-500:oklch(.723 .219 149.579);--color-green-600:oklch(.627 .194 149.214);--color-emerald-300:oklch(.845 .143 164.978);--color-emerald-400:oklch(.765 .177 163.223);--color-emerald-500:oklch(.696 .17 162.48);--color-emerald-600:oklch(.596 .145 163.225);--color-teal-500:oklch(.704 .14 182.503);--color-teal-600:oklch(.6 .118 184.704);--color-cyan-500:oklch(.715 .143 215.221);--color-cyan-600:oklch(.609 .126 221.723);--color-sky-300:oklch(.828 .111 230.318);--color-sky-400:oklch(.746 .16 232.661);--color-sky-500:oklch(.685 .169 237.323);--color-sky-600:oklch(.588 .158 241.966);--color-blue-500:oklch(.623 .214 259.815);--color-blue-600:oklch(.546 .245 262.881);--color-indigo-500:oklch(.585 .233 277.117);--color-indigo-600:oklch(.511 .262 276.966);--color-violet-500:oklch(.606 .25 292.717);--color-violet-600:oklch(.541 .281 293.009);--color-purple-500:oklch(.627 .265 303.9);--color-purple-600:oklch(.558 .288 302.321);--color-fuchsia-500:oklch(.667 .295 322.15);--color-fuchsia-600:oklch(.591 .293 322.896);--color-pink-500:oklch(.656 .241 354.308);--color-pink-600:oklch(.592 .249 .584);--color-rose-500:oklch(.645 .246 16.439);--color-rose-600:oklch(.586 .253 17.585);--color-slate-400:oklch(.704 .04 256.788);--color-slate-600:oklch(.446 .043 257.281);--color-black:#000;--color-white:#fff;--spacing:.25rem;--container-lg:32rem;--container-2xl:42rem;--container-4xl:56rem;--container-5xl:64rem;--text-xs:.75rem;--text-xs--line-height:calc(1/.75);--text-sm:.875rem;--text-sm--line-height:calc(1.25/.875);--text-base:1rem;--text-base--line-height: 1.5 ;--text-lg:1.125rem;--text-lg--line-height:calc(1.75/1.125);--font-weight-normal:400;--font-weight-medium:500;--font-weight-semibold:600;--font-weight-bold:700;--leading-snug:1.375;--radius-xs:.125rem;--radius-md:calc(var(--radius) - 2px);--animate-spin:spin 1s linear infinite;--default-transition-duration:.15s;--default-transition-timing-function:cubic-bezier(.4,0,.2,1)}
.tinygrailMagic{-webkit-tap-highlight-color:#0000;color:var(--foreground);font-size:14px;line-height:1.5}
.tinygrailMagic .m-shadow-card{--tw-shadow:0 0 10px var(--tw-shadow-color,#0000001a);box-shadow:var(--tw-inset-shadow),var(--tw-inset-ring-shadow),var(--tw-ring-offset-shadow),var(--tw-ring-shadow),var(--tw-shadow)}
.tinygrailMagic .m-scrollbar-none{scrollbar-width:none!important;-ms-overflow-style:none!important}
.tinygrailMagic .m-scrollbar-none ::-webkit-scrollbar{display:none!important}
.tinygrailMagic.dark{color-scheme:dark;--radius:.625rem;--background:#10151f;--foreground:#f1f5fb;--card:#181f2c;--card-foreground:var(--foreground);--popover:#1d2635;--popover-foreground:var(--foreground);--primary:#85d9cc;--primary-foreground:#10202a;--secondary:#2b374a;--secondary-foreground:#e3ebf6;--muted:#324159;--muted-foreground:#a6b6cd;--accent:#304058;--accent-foreground:#f8fafc;--destructive:#ff9397;--border:#334155;--input:#43546e;--ring:var(--primary);--chart-1:oklch(.488 .243 264.376);--chart-2:oklch(.696 .17 162.48);--chart-3:oklch(.769 .188 70.08);--chart-4:oklch(.627 .265 303.9);--chart-5:oklch(.645 .246 16.439);--success:oklch(.73 .1935 150.81)}
.tinygrailMagic{box-sizing:border-box;border:0 solid;margin:0;padding:0;width:auto!important;min-width:auto!important;max-width:none!important;font-family:PingFang SC,HarmonyOS_Regular,Helvetica Neue,Microsoft YaHei,Helvetica,Arial,Hiragino Sans GB,Heiti SC,WenQuanYi Micro Hei,sans-serif!important}
.tinygrailMagic *{--tw-outline-style:none;scrollbar-width:thin;scrollbar-color:var(--border)transparent;outline-style:none}
.tinygrailMagic ::-webkit-scrollbar{width:4px;height:4px}
.tinygrailMagic ::-webkit-scrollbar-track{background:0 0}
.tinygrailMagic ::-webkit-scrollbar-thumb{background-color:var(--border);border-radius:var(--radius-md)}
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
@keyframes enter{0%{opacity:var(--tw-enter-opacity,1);transform:translate3d(var(--tw-enter-translate-x,0),var(--tw-enter-translate-y,0),0)scale3d(var(--tw-enter-scale,1),var(--tw-enter-scale,1),var(--tw-enter-scale,1))rotate(var(--tw-enter-rotate,0))}
}
@keyframes spin{to{transform:rotate(360deg)}
}
.tinygrailMagic [data-tool=buy]{--primary: #ffcb76}
.tinygrailMagic [data-tool=stardust]{--primary: #c7adff}
.tinygrailMagic [data-tool=auction]{--primary: #82d5fa}
.tinygrailMagic [data-tool=guidepost]{--primary: #66dfc2}
.tinygrailMagic [data-tool=temple]{--primary: #ffa997}
.tinygrailMagic :is(button,a):focus-visible{outline:2px solid var(--primary);outline-offset:2px}
.tinygrailMagic button:enabled{cursor:pointer}
.tinygrailMagic .tg-icon{display:grid;place-items:center;width:40px;height:40px;border-radius:13px;color:var(--primary);background:color-mix(in srgb,var(--primary) 12%,transparent)}
.tinygrailMagic .tg-icon svg{width:21px;height:21px}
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
.tinygrailMagic .tg-section-icon{color:var(--primary)}
#tinygrail-tools-portal .tg-stat{display:flex;gap:9px;align-items:center;background:#202a3a;border-radius:11px;padding:11px;min-width:0}
#tinygrail-tools-portal .tg-stat[data-tone=amount]{background:color-mix(in srgb,#ffcb76 10%,var(--card));--muted-foreground: #e3c89f}
.tinygrailMagic .tg-stat-icon{color:var(--muted-foreground)}
.tinygrailMagic .tg-number{font-size:16px;overflow-wrap:anywhere}
.tinygrailMagic .tg-characters{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);gap:10px}
.tinygrailMagic .tg-characters>:nth-child(2){flex-direction:column}
.tinygrailMagic .tg-characters>*{min-width:0}
.tinygrailMagic .tg-orders,.tinygrailMagic .tg-auctions{font-variant-numeric:tabular-nums}
#tinygrail-tools-portal :is(.tg-order-row,.tg-order-head,.tg-auction-row){grid-template-columns:minmax(0,1fr) 13% 13% 12% 15% 76px;display:grid;gap:6px;align-items:center;text-align:right;overflow-wrap:anywhere;padding:6px 10px;font-size:12px}
#tinygrail-tools-portal :is(.tg-order-row,.tg-order-head,.tg-auction-row)>:first-child{text-align:left}
#tinygrail-tools-portal :is(.tg-order-head,.tg-auction-head){font-size:11px;color:var(--muted-foreground)}
#tinygrail-tools-portal :is(.tg-order-head,.tg-auction-row)>button:not(:first-child){justify-content:end;padding-inline:0}
.tinygrailMagic .tg-book-toggle{min-width:0;display:flex;align-items:center;gap:6px;padding-block:4px}
.tinygrailMagic .tg-book-toggle svg{flex-shrink:0;color:var(--muted-foreground)}
.tinygrailMagic .tg-book-toggle:is(:hover,[aria-expanded=true]){color:var(--primary)}
.tinygrailMagic .tg-character-link{display:inline-grid;place-items:center;flex:none;width:24px;height:24px;border-radius:6px;color:var(--muted-foreground)}
.tinygrailMagic .tg-character-link:is(:hover,:focus-visible){color:var(--primary);background:var(--secondary)}
.tinygrailMagic .tg-current{color:#b8d4ee}
.tinygrailMagic .tg-temple-tier{padding:10px 12px;background:var(--card);border:1px solid var(--border);border-radius:12px;text-align:left;font-size:13px;font-variant-numeric:tabular-nums}
.tinygrailMagic .tg-temple-tier span{display:flex;justify-content:space-between;gap:4px}
.tinygrailMagic .tg-temple-tier small{display:block;margin-top:4px;color:var(--muted-foreground)}
.tinygrailMagic .tg-temple-tier:hover{background:var(--secondary)}
.tinygrailMagic .tg-temple-tier[aria-pressed=true]{color:var(--primary);border-color:var(--primary);background:color-mix(in srgb,var(--primary) 9%,var(--card))}
.tinygrailMagic .tg-temple-grid{display:grid;grid-template-columns:minmax(0,1fr) 13% 9% 14% 8% 10% 11% 8%;gap:6px;padding:10px;align-items:center;text-align:right;font-size:12px;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}
.tinygrailMagic .tg-temple-head{color:var(--muted-foreground);font-size:11px}
.tinygrailMagic .tg-temple-head button{display:flex;align-items:center;justify-content:end}
.tinygrailMagic .tg-temple-head button:first-child{justify-content:start}
.tinygrailMagic .tg-trade-side{display:grid;align-content:start;gap:9px;background:var(--card);border-radius:9px;padding:12px;font-variant-numeric:tabular-nums}
.tinygrailMagic .tg-trade-side>strong{color:var(--foreground);font-size:13px}
.tinygrailMagic .tg-trade-side input{margin-top:4px}
.tinygrailMagic .tg-ask-tier{display:grid;grid-template-columns:repeat(3,1fr);width:100%;padding:5px 0;border-radius:4px;text-align:left}
.tinygrailMagic .tg-ask-tier:hover{background:var(--secondary)}
.tinygrailMagic .tg-ask-tier[aria-pressed=true]{background:#66dfc21c;color:#66dfc2}
@media (max-width: 830px){.tinygrailMagic .tg-temple-tier{padding:8px;font-size:12px}
.tinygrailMagic .tg-temple-tier span{flex-wrap:wrap}
.tinygrailMagic .tg-temple-head{display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px}
.tinygrailMagic .tg-temple-row{grid-template-columns:repeat(4,minmax(0,1fr));text-align:left}
.tinygrailMagic .tg-temple-row>:first-child{grid-column:span 4}
.tinygrailMagic .tg-temple-row>:nth-child(2){grid-column:span 2}
.tinygrailMagic .tg-temple-row>[data-label]:before{content:attr(data-label);display:block;font-weight:400;color:var(--muted-foreground);font-size:10px}
}
.tinygrailMagic .tg-temple-choice{display:grid;grid-template-columns:minmax(0,1fr) 16% 32% 17%;width:100%;align-items:center;text-align:right;gap:6px;padding:10px;border:1px solid transparent;border-radius:8px;font-size:12px;font-variant-numeric:tabular-nums}
.tinygrailMagic .tg-temple-choice:hover{background:var(--secondary)}
.tinygrailMagic .tg-temple-choice[aria-pressed=true]{background:#66dfc210;border-color:var(--primary)}
.tinygrailMagic :is(.tg-book,.tg-auction-editor){text-align:left;background:#101824;border:1px solid #2e4157;border-radius:10px;padding:10px 12px;margin:2px 8px 10px;font-size:12px;color:#b8c6da}
.tinygrailMagic .tg-level{flex:none;display:inline-flex;align-items:center;padding:1px 5px;border-radius:5px;color:#101824;font-size:10px;font-weight:700;line-height:1.4;white-space:nowrap}
.tinygrailMagic .tg-level-unknown{color:#aab5c4;background:#293749}
.tinygrailMagic .tg-book-tabs{display:flex;align-items:center;gap:12px;margin-bottom:8px}
.tinygrailMagic .tg-mine{color:#ffcf73;font-size:11px;margin-right:6px}
.tinygrailMagic .tg-quote[data-mine=true]{--book-tone: #ffcf73;box-shadow:inset 2px 0 #ffbd55;background:#ffb03e0a}
.tinygrailMagic .tg-quote[data-mine=true] span{position:relative}
.tinygrailMagic .tg-spend{width:6rem;flex:none;text-align:right;font-variant-numeric:tabular-nums}
@media (min-width: 701px){#tinygrail-tools-portal .tg-auction-row{grid-template-columns:minmax(0,1fr) 10% 11% 15% 11% 14% 64px}
}
.tinygrailMagic .tg-book-tabs button{padding:4px 9px;border-radius:6px}
.tinygrailMagic .tg-book-tabs button:hover{background:#263447;color:var(--foreground)}
.tinygrailMagic .tg-side{--book-tone: #ff8fa7;max-height:156px;overflow-y:auto;font-variant-numeric:tabular-nums;font-size:11px}
.tinygrailMagic .tg-side+.tg-side{--book-tone: #63ddbb}
.tinygrailMagic :is(.tg-side-head,.tg-quote){display:flex;justify-content:space-between;gap:4px;position:relative;padding:4px 7px;overflow-wrap:anywhere}
.tinygrailMagic .tg-side-head{position:sticky;top:0;background:#101824;z-index:1}
.tinygrailMagic .tg-side :is(strong,.tg-quote span:first-of-type){color:var(--book-tone)}
.tinygrailMagic .tg-quote i{position:absolute;inset:1px 0 1px auto;background:var(--book-tone);opacity:.12}
.tinygrailMagic .tg-distribution{display:grid;grid-template-columns:auto minmax(0,1fr);align-items:center;width:100%;gap:14px;font-variant-numeric:tabular-nums}
.tinygrailMagic .tg-ring-caption{position:absolute;top:0;right:0;bottom:0;left:0;display:flex;flex-direction:column;justify-content:center;align-items:center;color:var(--muted-foreground);pointer-events:none;font-size:11px}
.tinygrailMagic .tg-ring-caption strong{font-size:19px;color:var(--foreground)}
.tinygrailMagic .tg-legend{max-height:158px;overflow-y:auto;padding:2px}
.tinygrailMagic .tg-legend button{width:100%;display:grid;grid-template-columns:8px 1fr auto 44px;align-items:center;padding:5px 6px;gap:6px;border-radius:6px;font-size:11px;text-align:right;color:var(--muted-foreground)}
.tinygrailMagic .tg-legend button:is(:hover,[aria-pressed=true]){background:var(--secondary);color:var(--foreground)}
.tinygrailMagic .tg-legend i{width:8px;height:8px;border-radius:50%}
.tinygrailMagic .tg-legend span:first-of-type{text-align:left;white-space:nowrap}
.tinygrailMagic .tg-legend strong{color:var(--foreground)}
.tinygrailMagic .tg-auction-editor{display:grid;gap:10px}
.tinygrailMagic .tg-auction-editor strong{color:var(--foreground)}
.tinygrailMagic .tg-auction-editor input{margin-top:4px}
.tinygrailMagic .tg-auction-metrics{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}
.tinygrailMagic .tg-auction-metrics>div{background:#1c293a;padding:7px 10px;border-radius:8px}
.tinygrailMagic .tg-auction-metrics strong{display:block;font-size:14px;color:var(--primary)}
@media (min-width: 640px) and (max-width: 790px),(max-width: 414px){.tinygrailMagic .tg-distribution{grid-template-columns:1fr;justify-items:center;gap:6px}
.tinygrailMagic .tg-legend{width:100%;max-height:136px}
}
@media (max-width: 700px){.tinygrailMagic .tg-temple-choice{grid-template-columns:minmax(0,1fr) auto}
.tinygrailMagic .tg-temple-choice :nth-child(3){text-align:left}
#tinygrail-tools-portal [data-slot=dialog-content]{width:calc(100vw - 16px);max-width:calc(100vw - 16px);max-height:calc(100dvh - 24px);border-radius:16px}
#tinygrail-tools-portal .tg-header{grid-template-columns:auto 1fr;padding:14px;gap:10px}
#tinygrail-tools-portal .tg-header>div:first-of-type{padding-right:33px}
#tinygrail-tools-portal .tg-actions{grid-column:1 / -1}
#tinygrail-tools-portal .tg-actions button{flex:1}
#tinygrail-tools-portal .tg-body{padding:10px;gap:10px}
#tinygrail-tools-portal .tg-section{padding:10px}
#tinygrail-tools-portal .tg-stat{padding:9px;gap:6px}
.tinygrailMagic .tg-number{font-size:14px}
.tinygrailMagic .tg-characters{grid-template-columns:minmax(0,1fr);gap:5px}
.tinygrailMagic .tg-characters>:nth-child(2){flex-direction:row}
.tinygrailMagic .tg-characters>:nth-child(2) svg{transform:rotate(90deg)}
#tinygrail-tools-portal :is(.tg-order-head,.tg-auction-head){display:flex;flex-wrap:wrap;justify-content:space-between;padding:6px;gap:2px}
#tinygrail-tools-portal :is(.tg-order-head,.tg-auction-head)>span{display:none}
#tinygrail-tools-portal :is(.tg-order-row,.tg-auction-row:not(.tg-auction-head)){grid-template-columns:repeat(4,minmax(0,1fr));font-size:11px;padding-inline:6px;gap:4px}
.tinygrailMagic :is(.tg-order-row,.tg-auction-row:not(.tg-auction-head))>:first-child{grid-column:1 / 4;font-size:13px;font-weight:600}
.tinygrailMagic :is(.tg-order-row,.tg-auction-row:not(.tg-auction-head))>:last-child{grid-row:1;grid-column:4}
#tinygrail-tools-portal .tg-auction-row:not(.tg-auction-head){grid-template-columns:repeat(5,minmax(0,1fr))}
#tinygrail-tools-portal .tg-auction-row:not(.tg-auction-head)>:first-child{grid-column:1 / 5}
#tinygrail-tools-portal .tg-auction-row:not(.tg-auction-head)>:last-child{grid-column:5}
#tinygrail-tools-portal .tg-auction-history>div{display:grid;grid-template-columns:minmax(0,1fr) 22% 22% 18%;gap:4px;font-size:10px}
#tinygrail-tools-portal .tg-auction-history>div>span{width:auto;overflow-wrap:anywhere}
.tinygrailMagic .tg-auction-metrics{grid-template-columns:repeat(2,minmax(0,1fr))}
.tinygrailMagic :is(.tg-auction-editor,.tg-book){margin-inline:2px;padding:8px}
.tinygrailMagic .tg-side :is(.tg-quote,.tg-side-head){padding-inline:2px}
}
@media (max-width: 440px){#tinygrail-tools-portal .tg-stat-icon{display:none}
#tinygrail-tools-portal .tg-auctions .tg-auction-row{font-size:11px;padding-inline:5px}
}
@media (max-height: 460px){#tinygrail-tools-portal .tg-header [data-slot=dialog-description]{display:none}
}
@media (prefers-reduced-motion: reduce){.tinygrailMagic *{animation-duration:1ms!important;transition-duration:0s!important}
}
 `);

(function() {
  "use strict";
  var Ot, j, bn, He, xn, yn, gr, wn, vr, br, xr, _n, dt = {}, Nn = [], Bl = /acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i, Tt = Array.isArray;
  function je(e, t) {
    for (var n in t) e[n] = t[n];
    return e;
  }
  function yr(e) {
    e && e.parentNode && e.parentNode.removeChild(e);
  }
  function ut(e, t, n) {
    var a, l, i, s = {};
    for (i in t) i == "key" ? a = t[i] : i == "ref" ? l = t[i] : s[i] = t[i];
    if (arguments.length > 2 && (s.children = arguments.length > 3 ? Ot.call(arguments, 2) : n), typeof e == "function" && e.defaultProps != null) for (i in e.defaultProps) s[i] === void 0 && (s[i] = e.defaultProps[i]);
    return Dt(e, s, a, l, null);
  }
  function Dt(e, t, n, a, l) {
    var i = { type: e, props: t, key: n, ref: a, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: void 0, __v: l ?? ++bn, __i: -1, __u: 0 };
    return l == null && j.vnode != null && j.vnode(i), i;
  }
  function Z(e) {
    return e.children;
  }
  function Oe(e, t) {
    this.props = e, this.context = t;
  }
  function Ye(e, t) {
    if (t == null) return e.__ ? Ye(e.__, e.__i + 1) : null;
    for (var n; t < e.__k.length; t++) if ((n = e.__k[t]) != null && n.__e != null) return n.__e;
    return typeof e.type == "function" ? Ye(e) : null;
  }
  function kn(e) {
    var t, n;
    if ((e = e.__) != null && e.__c != null) {
      for (e.__e = e.__c.base = null, t = 0; t < e.__k.length; t++) if ((n = e.__k[t]) != null && n.__e != null) {
        e.__e = e.__c.base = n.__e;
        break;
      }
      return kn(e);
    }
  }
  function wr(e) {
    (!e.__d && (e.__d = !0) && He.push(e) && !Vt.__r++ || xn !== j.debounceRendering) && ((xn = j.debounceRendering) || yn)(Vt);
  }
  function Vt() {
    var e, t, n, a, l, i, s, o;
    for (He.sort(gr); e = He.shift(); ) e.__d && (t = He.length, a = void 0, i = (l = (n = e).__v).__e, s = [], o = [], n.__P && ((a = je({}, l)).__v = l.__v + 1, j.vnode && j.vnode(a), _r(n.__P, a, l, n.__n, n.__P.namespaceURI, 32 & l.__u ? [i] : null, s, i ?? Ye(l), !!(32 & l.__u), o), a.__v = l.__v, a.__.__k[a.__i] = a, $n(s, a, o), a.__e != i && kn(a)), He.length > t && He.sort(gr));
    Vt.__r = 0;
  }
  function In(e, t, n, a, l, i, s, o, c, d, h) {
    var u, y, p, x, v, _, g = a && a.__k || Nn, f = t.length;
    for (c = Ul(n, t, g, c, f), u = 0; u < f; u++) (p = n.__k[u]) != null && (y = p.__i === -1 ? dt : g[p.__i] || dt, p.__i = u, _ = _r(e, p, y, l, i, s, o, c, d, h), x = p.__e, p.ref && y.ref != p.ref && (y.ref && Nr(y.ref, null, p), h.push(p.ref, p.__c || x, p)), v == null && x != null && (v = x), 4 & p.__u || y.__k === p.__k ? c = Cn(p, c, e) : typeof p.type == "function" && _ !== void 0 ? c = _ : x && (c = x.nextSibling), p.__u &= -7);
    return n.__e = v, c;
  }
  function Ul(e, t, n, a, l) {
    var i, s, o, c, d, h = n.length, u = h, y = 0;
    for (e.__k = new Array(l), i = 0; i < l; i++) (s = t[i]) != null && typeof s != "boolean" && typeof s != "function" ? (c = i + y, (s = e.__k[i] = typeof s == "string" || typeof s == "number" || typeof s == "bigint" || s.constructor == String ? Dt(null, s, null, null, null) : Tt(s) ? Dt(Z, { children: s }, null, null, null) : s.constructor === void 0 && s.__b > 0 ? Dt(s.type, s.props, s.key, s.ref ? s.ref : null, s.__v) : s).__ = e, s.__b = e.__b + 1, o = null, (d = s.__i = Hl(s, n, c, u)) !== -1 && (u--, (o = n[d]) && (o.__u |= 2)), o == null || o.__v === null ? (d == -1 && y--, typeof s.type != "function" && (s.__u |= 4)) : d != c && (d == c - 1 ? y-- : d == c + 1 ? y++ : (d > c ? y-- : y++, s.__u |= 4))) : e.__k[i] = null;
    if (u) for (i = 0; i < h; i++) (o = n[i]) != null && (2 & o.__u) == 0 && (o.__e == a && (a = Ye(o)), An(o, o));
    return a;
  }
  function Cn(e, t, n) {
    var a, l;
    if (typeof e.type == "function") {
      for (a = e.__k, l = 0; a && l < a.length; l++) a[l] && (a[l].__ = e, t = Cn(a[l], t, n));
      return t;
    }
    e.__e != t && (t && e.type && !n.contains(t) && (t = Ye(e)), n.insertBefore(e.__e, t || null), t = e.__e);
    do
      t = t && t.nextSibling;
    while (t != null && t.nodeType == 8);
    return t;
  }
  function jt(e, t) {
    return t = t || [], e == null || typeof e == "boolean" || (Tt(e) ? e.some(function(n) {
      jt(n, t);
    }) : t.push(e)), t;
  }
  function Hl(e, t, n, a) {
    var l, i, s = e.key, o = e.type, c = t[n];
    if (c === null || c && s == c.key && o === c.type && (2 & c.__u) == 0) return n;
    if (a > (c != null && (2 & c.__u) == 0 ? 1 : 0)) for (l = n - 1, i = n + 1; l >= 0 || i < t.length; ) {
      if (l >= 0) {
        if ((c = t[l]) && (2 & c.__u) == 0 && s == c.key && o === c.type) return l;
        l--;
      }
      if (i < t.length) {
        if ((c = t[i]) && (2 & c.__u) == 0 && s == c.key && o === c.type) return i;
        i++;
      }
    }
    return -1;
  }
  function Sn(e, t, n) {
    t[0] == "-" ? e.setProperty(t, n ?? "") : e[t] = n == null ? "" : typeof n != "number" || Bl.test(t) ? n : n + "px";
  }
  function Wt(e, t, n, a, l) {
    var i;
    e: if (t == "style") if (typeof n == "string") e.style.cssText = n;
    else {
      if (typeof a == "string" && (e.style.cssText = a = ""), a) for (t in a) n && t in n || Sn(e.style, t, "");
      if (n) for (t in n) a && n[t] === a[t] || Sn(e.style, t, n[t]);
    }
    else if (t[0] == "o" && t[1] == "n") i = t != (t = t.replace(wn, "$1")), t = t.toLowerCase() in e || t == "onFocusOut" || t == "onFocusIn" ? t.toLowerCase().slice(2) : t.slice(2), e.l || (e.l = {}), e.l[t + i] = n, n ? a ? n.u = a.u : (n.u = vr, e.addEventListener(t, i ? xr : br, i)) : e.removeEventListener(t, i ? xr : br, i);
    else {
      if (l == "http://www.w3.org/2000/svg") t = t.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
      else if (t != "width" && t != "height" && t != "href" && t != "list" && t != "form" && t != "tabIndex" && t != "download" && t != "rowSpan" && t != "colSpan" && t != "role" && t != "popover" && t in e) try {
        e[t] = n ?? "";
        break e;
      } catch {
      }
      typeof n == "function" || (n == null || n === !1 && t[4] != "-" ? e.removeAttribute(t) : e.setAttribute(t, t == "popover" && n == 1 ? "" : n));
    }
  }
  function Mn(e) {
    return function(t) {
      if (this.l) {
        var n = this.l[t.type + e];
        if (t.t == null) t.t = vr++;
        else if (t.t < n.u) return;
        return n(j.event ? j.event(t) : t);
      }
    };
  }
  function _r(e, t, n, a, l, i, s, o, c, d) {
    var h, u, y, p, x, v, _, g, f, b, m, k, S, M, E, P, T, W = t.type;
    if (t.constructor !== void 0) return null;
    128 & n.__u && (c = !!(32 & n.__u), i = [o = t.__e = n.__e]), (h = j.__b) && h(t);
    e: if (typeof W == "function") try {
      if (g = t.props, f = "prototype" in W && W.prototype.render, b = (h = W.contextType) && a[h.__c], m = h ? b ? b.props.value : h.__ : a, n.__c ? _ = (u = t.__c = n.__c).__ = u.__E : (f ? t.__c = u = new W(g, m) : (t.__c = u = new Oe(g, m), u.constructor = W, u.render = Rl), b && b.sub(u), u.props = g, u.state || (u.state = {}), u.context = m, u.__n = a, y = u.__d = !0, u.__h = [], u._sb = []), f && u.__s == null && (u.__s = u.state), f && W.getDerivedStateFromProps != null && (u.__s == u.state && (u.__s = je({}, u.__s)), je(u.__s, W.getDerivedStateFromProps(g, u.__s))), p = u.props, x = u.state, u.__v = t, y) f && W.getDerivedStateFromProps == null && u.componentWillMount != null && u.componentWillMount(), f && u.componentDidMount != null && u.__h.push(u.componentDidMount);
      else {
        if (f && W.getDerivedStateFromProps == null && g !== p && u.componentWillReceiveProps != null && u.componentWillReceiveProps(g, m), !u.__e && (u.shouldComponentUpdate != null && u.shouldComponentUpdate(g, u.__s, m) === !1 || t.__v == n.__v)) {
          for (t.__v != n.__v && (u.props = g, u.state = u.__s, u.__d = !1), t.__e = n.__e, t.__k = n.__k, t.__k.some(function($) {
            $ && ($.__ = t);
          }), k = 0; k < u._sb.length; k++) u.__h.push(u._sb[k]);
          u._sb = [], u.__h.length && s.push(u);
          break e;
        }
        u.componentWillUpdate != null && u.componentWillUpdate(g, u.__s, m), f && u.componentDidUpdate != null && u.__h.push(function() {
          u.componentDidUpdate(p, x, v);
        });
      }
      if (u.context = m, u.props = g, u.__P = e, u.__e = !1, S = j.__r, M = 0, f) {
        for (u.state = u.__s, u.__d = !1, S && S(t), h = u.render(u.props, u.state, u.context), E = 0; E < u._sb.length; E++) u.__h.push(u._sb[E]);
        u._sb = [];
      } else do
        u.__d = !1, S && S(t), h = u.render(u.props, u.state, u.context), u.state = u.__s;
      while (u.__d && ++M < 25);
      u.state = u.__s, u.getChildContext != null && (a = je(je({}, a), u.getChildContext())), f && !y && u.getSnapshotBeforeUpdate != null && (v = u.getSnapshotBeforeUpdate(p, x)), o = In(e, Tt(P = h != null && h.type === Z && h.key == null ? h.props.children : h) ? P : [P], t, n, a, l, i, s, o, c, d), u.base = t.__e, t.__u &= -161, u.__h.length && s.push(u), _ && (u.__E = u.__ = null);
    } catch ($) {
      if (t.__v = null, c || i != null) if ($.then) {
        for (t.__u |= c ? 160 : 128; o && o.nodeType == 8 && o.nextSibling; ) o = o.nextSibling;
        i[i.indexOf(o)] = null, t.__e = o;
      } else for (T = i.length; T--; ) yr(i[T]);
      else t.__e = n.__e, t.__k = n.__k;
      j.__e($, t, n);
    }
    else i == null && t.__v == n.__v ? (t.__k = n.__k, t.__e = n.__e) : o = t.__e = ql(n.__e, t, n, a, l, i, s, c, d);
    return (h = j.diffed) && h(t), 128 & t.__u ? void 0 : o;
  }
  function $n(e, t, n) {
    for (var a = 0; a < n.length; a++) Nr(n[a], n[++a], n[++a]);
    j.__c && j.__c(t, e), e.some(function(l) {
      try {
        e = l.__h, l.__h = [], e.some(function(i) {
          i.call(l);
        });
      } catch (i) {
        j.__e(i, l.__v);
      }
    });
  }
  function ql(e, t, n, a, l, i, s, o, c) {
    var d, h, u, y, p, x, v, _ = n.props, g = t.props, f = t.type;
    if (f == "svg" ? l = "http://www.w3.org/2000/svg" : f == "math" ? l = "http://www.w3.org/1998/Math/MathML" : l || (l = "http://www.w3.org/1999/xhtml"), i != null) {
      for (d = 0; d < i.length; d++) if ((p = i[d]) && "setAttribute" in p == !!f && (f ? p.localName == f : p.nodeType == 3)) {
        e = p, i[d] = null;
        break;
      }
    }
    if (e == null) {
      if (f == null) return document.createTextNode(g);
      e = document.createElementNS(l, f, g.is && g), o && (j.__m && j.__m(t, i), o = !1), i = null;
    }
    if (f === null) _ === g || o && e.data === g || (e.data = g);
    else {
      if (i = i && Ot.call(e.childNodes), _ = n.props || dt, !o && i != null) for (_ = {}, d = 0; d < e.attributes.length; d++) _[(p = e.attributes[d]).name] = p.value;
      for (d in _) if (p = _[d], d != "children") {
        if (d == "dangerouslySetInnerHTML") u = p;
        else if (!(d in g)) {
          if (d == "value" && "defaultValue" in g || d == "checked" && "defaultChecked" in g) continue;
          Wt(e, d, null, p, l);
        }
      }
      for (d in g) p = g[d], d == "children" ? y = p : d == "dangerouslySetInnerHTML" ? h = p : d == "value" ? x = p : d == "checked" ? v = p : o && typeof p != "function" || _[d] === p || Wt(e, d, p, _[d], l);
      if (h) o || u && (h.__html === u.__html || h.__html === e.innerHTML) || (e.innerHTML = h.__html), t.__k = [];
      else if (u && (e.innerHTML = ""), In(e, Tt(y) ? y : [y], t, n, a, f == "foreignObject" ? "http://www.w3.org/1999/xhtml" : l, i, s, i ? i[0] : n.__k && Ye(n, 0), o, c), i != null) for (d = i.length; d--; ) yr(i[d]);
      o || (d = "value", f == "progress" && x == null ? e.removeAttribute("value") : x !== void 0 && (x !== e[d] || f == "progress" && !x || f == "option" && x !== _[d]) && Wt(e, d, x, _[d], l), d = "checked", v !== void 0 && v !== e[d] && Wt(e, d, v, _[d], l));
    }
    return e;
  }
  function Nr(e, t, n) {
    try {
      if (typeof e == "function") {
        var a = typeof e.__u == "function";
        a && e.__u(), a && t == null || (e.__u = e(t));
      } else e.current = t;
    } catch (l) {
      j.__e(l, n);
    }
  }
  function An(e, t, n) {
    var a, l;
    if (j.unmount && j.unmount(e), (a = e.ref) && (a.current && a.current !== e.__e || Nr(a, null, t)), (a = e.__c) != null) {
      if (a.componentWillUnmount) try {
        a.componentWillUnmount();
      } catch (i) {
        j.__e(i, t);
      }
      a.base = a.__P = null;
    }
    if (a = e.__k) for (l = 0; l < a.length; l++) a[l] && An(a[l], t, n || typeof e.type != "function");
    n || yr(e.__e), e.__c = e.__ = e.__e = void 0;
  }
  function Rl(e, t, n) {
    return this.constructor(e, n);
  }
  function ht(e, t, n) {
    var a, l, i, s;
    t == document && (t = document.documentElement), j.__ && j.__(e, t), l = (a = typeof n == "function") ? null : n && n.__k || t.__k, i = [], s = [], _r(t, e = (!a && n || t).__k = ut(Z, null, [e]), l || dt, dt, t.namespaceURI, !a && n ? [n] : l ? null : t.firstChild ? Ot.call(t.childNodes) : null, i, !a && n ? n : l ? l.__e : t.firstChild, a, s), $n(i, e, s);
  }
  function En(e, t) {
    ht(e, t, En);
  }
  function kr(e, t) {
    var n = { __c: t = "__cC" + _n++, __: e, Consumer: function(a, l) {
      return a.children(l);
    }, Provider: function(a) {
      var l, i;
      return this.getChildContext || (l = /* @__PURE__ */ new Set(), (i = {})[t] = this, this.getChildContext = function() {
        return i;
      }, this.componentWillUnmount = function() {
        l = null;
      }, this.shouldComponentUpdate = function(s) {
        this.props.value !== s.value && l.forEach(function(o) {
          o.__e = !0, wr(o);
        });
      }, this.sub = function(s) {
        l.add(s);
        var o = s.componentWillUnmount;
        s.componentWillUnmount = function() {
          l && l.delete(s), o && o.call(s);
        };
      }), a.children;
    } };
    return n.Provider.__ = n.Consumer.contextType = n;
  }
  Ot = Nn.slice, j = { __e: function(e, t, n, a) {
    for (var l, i, s; t = t.__; ) if ((l = t.__c) && !l.__) try {
      if ((i = l.constructor) && i.getDerivedStateFromError != null && (l.setState(i.getDerivedStateFromError(e)), s = l.__d), l.componentDidCatch != null && (l.componentDidCatch(e, a || {}), s = l.__d), s) return l.__E = l;
    } catch (o) {
      e = o;
    }
    throw e;
  } }, bn = 0, Oe.prototype.setState = function(e, t) {
    var n;
    n = this.__s != null && this.__s !== this.state ? this.__s : this.__s = je({}, this.state), typeof e == "function" && (e = e(je({}, n), this.props)), e && je(n, e), e != null && this.__v && (t && this._sb.push(t), wr(this));
  }, Oe.prototype.forceUpdate = function(e) {
    this.__v && (this.__e = !0, e && this.__h.push(e), wr(this));
  }, Oe.prototype.render = Z, He = [], yn = typeof Promise == "function" ? Promise.prototype.then.bind(Promise.resolve()) : setTimeout, gr = function(e, t) {
    return e.__v.__b - t.__v.__b;
  }, Vt.__r = 0, wn = /(PointerCapture)$|Capture$/i, vr = 0, br = Mn(!1), xr = Mn(!0), _n = 0;
  var qe, ne, Ir, Ln, mt = 0, zn = [], le = j, Pn = le.__b, On = le.__r, Tn = le.diffed, Dn = le.__c, Vn = le.unmount, jn = le.__;
  function ft(e, t) {
    le.__h && le.__h(ne, e, mt || t), mt = 0;
    var n = ne.__H || (ne.__H = { __: [], __h: [] });
    return e >= n.__.length && n.__.push({}), n.__[e];
  }
  function N(e) {
    return mt = 1, Jl(Fn, e);
  }
  function Jl(e, t, n) {
    var a = ft(qe++, 2);
    if (a.t = e, !a.__c && (a.__ = [Fn(void 0, t), function(o) {
      var c = a.__N ? a.__N[0] : a.__[0], d = a.t(c, o);
      c !== d && (a.__N = [d, a.__[1]], a.__c.setState({}));
    }], a.__c = ne, !ne.u)) {
      var l = function(o, c, d) {
        if (!a.__c.__H) return !0;
        var h = a.__c.__H.__.filter(function(y) {
          return !!y.__c;
        });
        if (h.every(function(y) {
          return !y.__N;
        })) return !i || i.call(this, o, c, d);
        var u = a.__c.props !== o;
        return h.forEach(function(y) {
          if (y.__N) {
            var p = y.__[0];
            y.__ = y.__N, y.__N = void 0, p !== y.__[0] && (u = !0);
          }
        }), i && i.call(this, o, c, d) || u;
      };
      ne.u = !0;
      var i = ne.shouldComponentUpdate, s = ne.componentWillUpdate;
      ne.componentWillUpdate = function(o, c, d) {
        if (this.__e) {
          var h = i;
          i = void 0, l(o, c, d), i = h;
        }
        s && s.call(this, o, c, d);
      }, ne.shouldComponentUpdate = l;
    }
    return a.__N || a.__;
  }
  function U(e, t) {
    var n = ft(qe++, 3);
    !le.__s && Sr(n.__H, t) && (n.__ = e, n.i = t, ne.__H.__h.push(n));
  }
  function Gl(e, t) {
    var n = ft(qe++, 4);
    !le.__s && Sr(n.__H, t) && (n.__ = e, n.i = t, ne.__h.push(n));
  }
  function fe(e) {
    return mt = 5, ie(function() {
      return { current: e };
    }, []);
  }
  function ie(e, t) {
    var n = ft(qe++, 7);
    return Sr(n.__H, t) && (n.__ = e(), n.__H = t, n.__h = e), n.__;
  }
  function Yl(e, t) {
    return mt = 8, ie(function() {
      return e;
    }, t);
  }
  function Ft(e) {
    var t = ne.context[e.__c], n = ft(qe++, 9);
    return n.c = e, t ? (n.__ == null && (n.__ = !0, t.sub(ne)), t.props.value) : e.__;
  }
  function Zl() {
    for (var e; e = zn.shift(); ) if (e.__P && e.__H) try {
      e.__H.__h.forEach(Bt), e.__H.__h.forEach(Cr), e.__H.__h = [];
    } catch (t) {
      e.__H.__h = [], le.__e(t, e.__v);
    }
  }
  le.__b = function(e) {
    ne = null, Pn && Pn(e);
  }, le.__ = function(e, t) {
    e && t.__k && t.__k.__m && (e.__m = t.__k.__m), jn && jn(e, t);
  }, le.__r = function(e) {
    On && On(e), qe = 0;
    var t = (ne = e.__c).__H;
    t && (Ir === ne ? (t.__h = [], ne.__h = [], t.__.forEach(function(n) {
      n.__N && (n.__ = n.__N), n.i = n.__N = void 0;
    })) : (t.__h.forEach(Bt), t.__h.forEach(Cr), t.__h = [], qe = 0)), Ir = ne;
  }, le.diffed = function(e) {
    Tn && Tn(e);
    var t = e.__c;
    t && t.__H && (t.__H.__h.length && (zn.push(t) !== 1 && Ln === le.requestAnimationFrame || ((Ln = le.requestAnimationFrame) || Kl)(Zl)), t.__H.__.forEach(function(n) {
      n.i && (n.__H = n.i), n.i = void 0;
    })), Ir = ne = null;
  }, le.__c = function(e, t) {
    t.some(function(n) {
      try {
        n.__h.forEach(Bt), n.__h = n.__h.filter(function(a) {
          return !a.__ || Cr(a);
        });
      } catch (a) {
        t.some(function(l) {
          l.__h && (l.__h = []);
        }), t = [], le.__e(a, n.__v);
      }
    }), Dn && Dn(e, t);
  }, le.unmount = function(e) {
    Vn && Vn(e);
    var t, n = e.__c;
    n && n.__H && (n.__H.__.forEach(function(a) {
      try {
        Bt(a);
      } catch (l) {
        t = l;
      }
    }), n.__H = void 0, t && le.__e(t, n.__v));
  };
  var Wn = typeof requestAnimationFrame == "function";
  function Kl(e) {
    var t, n = function() {
      clearTimeout(a), Wn && cancelAnimationFrame(t), setTimeout(e);
    }, a = setTimeout(n, 100);
    Wn && (t = requestAnimationFrame(n));
  }
  function Bt(e) {
    var t = ne, n = e.__c;
    typeof n == "function" && (e.__c = void 0, n()), ne = t;
  }
  function Cr(e) {
    var t = ne;
    e.__c = e.__(), ne = t;
  }
  function Sr(e, t) {
    return !e || e.length !== t.length || t.some(function(n, a) {
      return n !== e[a];
    });
  }
  function Fn(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Xl(e, t) {
    for (var n in t) e[n] = t[n];
    return e;
  }
  function Bn(e, t) {
    for (var n in e) if (n !== "__source" && !(n in t)) return !0;
    for (var a in t) if (a !== "__source" && e[a] !== t[a]) return !0;
    return !1;
  }
  function Un(e, t) {
    this.props = e, this.context = t;
  }
  (Un.prototype = new Oe()).isPureReactComponent = !0, Un.prototype.shouldComponentUpdate = function(e, t) {
    return Bn(this.props, e) || Bn(this.state, t);
  };
  var Hn = j.__b;
  j.__b = function(e) {
    e.type && e.type.__f && e.ref && (e.props.ref = e.ref, e.ref = null), Hn && Hn(e);
  };
  var Ql = j.__e;
  j.__e = function(e, t, n, a) {
    if (e.then) {
      for (var l, i = t; i = i.__; ) if ((l = i.__c) && l.__c) return t.__e == null && (t.__e = n.__e, t.__k = n.__k), l.__c(e, t);
    }
    Ql(e, t, n, a);
  };
  var qn = j.unmount;
  function Rn(e, t, n) {
    return e && (e.__c && e.__c.__H && (e.__c.__H.__.forEach(function(a) {
      typeof a.__c == "function" && a.__c();
    }), e.__c.__H = null), (e = Xl({}, e)).__c != null && (e.__c.__P === n && (e.__c.__P = t), e.__c = null), e.__k = e.__k && e.__k.map(function(a) {
      return Rn(a, t, n);
    })), e;
  }
  function Jn(e, t, n) {
    return e && n && (e.__v = null, e.__k = e.__k && e.__k.map(function(a) {
      return Jn(a, t, n);
    }), e.__c && e.__c.__P === t && (e.__e && n.appendChild(e.__e), e.__c.__e = !0, e.__c.__P = n)), e;
  }
  function Mr() {
    this.__u = 0, this.o = null, this.__b = null;
  }
  function Gn(e) {
    var t = e.__.__c;
    return t && t.__a && t.__a(e);
  }
  function Ut() {
    this.i = null, this.l = null;
  }
  j.unmount = function(e) {
    var t = e.__c;
    t && t.__R && t.__R(), t && 32 & e.__u && (e.type = null), qn && qn(e);
  }, (Mr.prototype = new Oe()).__c = function(e, t) {
    var n = t.__c, a = this;
    a.o == null && (a.o = []), a.o.push(n);
    var l = Gn(a.__v), i = !1, s = function() {
      i || (i = !0, n.__R = null, l ? l(o) : o());
    };
    n.__R = s;
    var o = function() {
      if (!--a.__u) {
        if (a.state.__a) {
          var c = a.state.__a;
          a.__v.__k[0] = Jn(c, c.__c.__P, c.__c.__O);
        }
        var d;
        for (a.setState({ __a: a.__b = null }); d = a.o.pop(); ) d.forceUpdate();
      }
    };
    a.__u++ || 32 & t.__u || a.setState({ __a: a.__b = a.__v.__k[0] }), e.then(s, s);
  }, Mr.prototype.componentWillUnmount = function() {
    this.o = [];
  }, Mr.prototype.render = function(e, t) {
    if (this.__b) {
      if (this.__v.__k) {
        var n = document.createElement("div"), a = this.__v.__k[0].__c;
        this.__v.__k[0] = Rn(this.__b, n, a.__O = a.__P);
      }
      this.__b = null;
    }
    var l = t.__a && ut(Z, null, e.fallback);
    return l && (l.__u &= -33), [ut(Z, null, t.__a ? null : e.children), l];
  };
  var Yn = function(e, t, n) {
    if (++n[1] === n[0] && e.l.delete(t), e.props.revealOrder && (e.props.revealOrder[0] !== "t" || !e.l.size)) for (n = e.i; n; ) {
      for (; n.length > 3; ) n.pop()();
      if (n[1] < n[0]) break;
      e.i = n = n[2];
    }
  };
  function ei(e) {
    return this.getChildContext = function() {
      return e.context;
    }, e.children;
  }
  function ti(e) {
    var t = this, n = e.h;
    t.componentWillUnmount = function() {
      ht(null, t.v), t.v = null, t.h = null;
    }, t.h && t.h !== n && t.componentWillUnmount(), t.v || (t.h = n, t.v = { nodeType: 1, parentNode: n, childNodes: [], contains: function() {
      return !0;
    }, appendChild: function(a) {
      this.childNodes.push(a), t.h.appendChild(a);
    }, insertBefore: function(a, l) {
      this.childNodes.push(a), t.h.insertBefore(a, l);
    }, removeChild: function(a) {
      this.childNodes.splice(this.childNodes.indexOf(a) >>> 1, 1), t.h.removeChild(a);
    } }), ht(ut(ei, { context: t.context }, e.__v), t.v);
  }
  function Zn(e, t) {
    var n = ut(ti, { __v: e, h: t });
    return n.containerInfo = t, n;
  }
  (Ut.prototype = new Oe()).__a = function(e) {
    var t = this, n = Gn(t.__v), a = t.l.get(e);
    return a[0]++, function(l) {
      var i = function() {
        t.props.revealOrder ? (a.push(l), Yn(t, e, a)) : l();
      };
      n ? n(i) : i();
    };
  }, Ut.prototype.render = function(e) {
    this.i = null, this.l = /* @__PURE__ */ new Map();
    var t = jt(e.children);
    e.revealOrder && e.revealOrder[0] === "b" && t.reverse();
    for (var n = t.length; n--; ) this.l.set(t[n], this.i = [1, 0, this.i]);
    return e.children;
  }, Ut.prototype.componentDidUpdate = Ut.prototype.componentDidMount = function() {
    var e = this;
    this.l.forEach(function(t, n) {
      Yn(e, n, t);
    });
  };
  var ri = typeof Symbol < "u" && Symbol.for && Symbol.for("react.element") || 60103, ni = /^(?:accent|alignment|arabic|baseline|cap|clip(?!PathU)|color|dominant|fill|flood|font|glyph(?!R)|horiz|image(!S)|letter|lighting|marker(?!H|W|U)|overline|paint|pointer|shape|stop|strikethrough|stroke|text(?!L)|transform|underline|unicode|units|v|vector|vert|word|writing|x(?!C))[A-Z]/, ai = /^on(Ani|Tra|Tou|BeforeInp|Compo)/, li = /[A-Z0-9]/g, ii = typeof document < "u", si = function(e) {
    return (typeof Symbol < "u" && typeof Symbol() == "symbol" ? /fil|che|rad/ : /fil|che|ra/).test(e);
  };
  function oi(e, t, n) {
    return t.__k == null && (t.textContent = ""), ht(e, t), e ? e.__c : null;
  }
  function ci(e, t, n) {
    return En(e, t), e ? e.__c : null;
  }
  Oe.prototype.isReactComponent = {}, ["componentWillMount", "componentWillReceiveProps", "componentWillUpdate"].forEach(function(e) {
    Object.defineProperty(Oe.prototype, e, { configurable: !0, get: function() {
      return this["UNSAFE_" + e];
    }, set: function(t) {
      Object.defineProperty(this, e, { configurable: !0, writable: !0, value: t });
    } });
  });
  var Kn = j.event;
  function di() {
  }
  function ui() {
    return this.cancelBubble;
  }
  function hi() {
    return this.defaultPrevented;
  }
  j.event = function(e) {
    return Kn && (e = Kn(e)), e.persist = di, e.isPropagationStopped = ui, e.isDefaultPrevented = hi, e.nativeEvent = e;
  };
  var mi = { enumerable: !1, configurable: !0, get: function() {
    return this.class;
  } }, Xn = j.vnode;
  j.vnode = function(e) {
    typeof e.type == "string" && function(t) {
      var n = t.props, a = t.type, l = {}, i = a.indexOf("-") === -1;
      for (var s in n) {
        var o = n[s];
        if (!(s === "value" && "defaultValue" in n && o == null || ii && s === "children" && a === "noscript" || s === "class" || s === "className")) {
          var c = s.toLowerCase();
          s === "defaultValue" && "value" in n && n.value == null ? s = "value" : s === "download" && o === !0 ? o = "" : c === "translate" && o === "no" ? o = !1 : c[0] === "o" && c[1] === "n" ? c === "ondoubleclick" ? s = "ondblclick" : c !== "onchange" || a !== "input" && a !== "textarea" || si(n.type) ? c === "onfocus" ? s = "onfocusin" : c === "onblur" ? s = "onfocusout" : ai.test(s) && (s = c) : c = s = "oninput" : i && ni.test(s) ? s = s.replace(li, "-$&").toLowerCase() : o === null && (o = void 0), c === "oninput" && l[s = c] && (s = "oninputCapture"), l[s] = o;
        }
      }
      a == "select" && l.multiple && Array.isArray(l.value) && (l.value = jt(n.children).forEach(function(d) {
        d.props.selected = l.value.indexOf(d.props.value) != -1;
      })), a == "select" && l.defaultValue != null && (l.value = jt(n.children).forEach(function(d) {
        d.props.selected = l.multiple ? l.defaultValue.indexOf(d.props.value) != -1 : l.defaultValue == d.props.value;
      })), n.class && !n.className ? (l.class = n.class, Object.defineProperty(l, "className", mi)) : (n.className && !n.class || n.class && n.className) && (l.class = l.className = n.className), t.props = l;
    }(e), e.$$typeof = ri, Xn && Xn(e);
  };
  var Qn = j.__r;
  j.__r = function(e) {
    Qn && Qn(e), e.__c;
  };
  var ea = j.diffed;
  j.diffed = function(e) {
    ea && ea(e);
    var t = e.props, n = e.__e;
    n != null && e.type === "textarea" && "value" in t && t.value !== n.value && (n.value = t.value == null ? "" : t.value);
  };
  function fi(e) {
    return !!e.__k && (ht(null, e), !0);
  }
  var pi = Z, gi = { StrictMode: pi }, vi = 0;
  function r(e, t, n, a, l, i) {
    t || (t = {});
    var s, o, c = t;
    if ("ref" in c) for (o in c = {}, t) o == "ref" ? s = t[o] : c[o] = t[o];
    var d = { type: e, props: c, key: n, ref: s, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: void 0, __v: --vi, __i: -1, __u: 0, __source: l, __self: i };
    if (typeof e == "function" && (s = e.defaultProps)) for (o in s) c[o] === void 0 && (c[o] = s[o]);
    return j.vnode && j.vnode(d), d;
  }
  function ta(e) {
    return { render: function(t) {
      oi(t, e);
    }, unmount: function() {
      fi(e);
    } };
  }
  function bi(e, t) {
    return ci(t, e), ta(e);
  }
  const xi = { createRoot: ta, hydrateRoot: bi };
  function ra(e) {
    var t, n, a = "";
    if (typeof e == "string" || typeof e == "number") a += e;
    else if (typeof e == "object") if (Array.isArray(e)) {
      var l = e.length;
      for (t = 0; t < l; t++) e[t] && (n = ra(e[t])) && (a && (a += " "), a += n);
    } else for (n in e) e[n] && (a && (a += " "), a += n);
    return a;
  }
  function yi() {
    for (var e, t, n = 0, a = "", l = arguments.length; n < l; n++) (e = arguments[n]) && (t = ra(e)) && (a && (a += " "), a += t);
    return a;
  }
  const na = { "text-": "text-color", "bg-": "bg", "border-": "border", "ring-": "ring", "fill-": "fill", "stroke-": "stroke", "p-": "p", "px-": "px", "py-": "py", "pt-": "pt", "pr-": "pr", "pb-": "pb", "pl-": "pl", "m-": "m", "mx-": "mx", "my-": "my", "mt-": "mt", "mr-": "mr", "mb-": "mb", "ml-": "ml", "gap-x-": "gap-x", "gap-y-": "gap-y", "gap-": "gap", "w-": "w", "min-w-": "min-w", "max-w-": "max-w", "h-": "h", "min-h-": "min-h", "max-h-": "max-h", "size-": "size", "font-": "font", "leading-": "leading", "tracking-": "tracking", "whitespace-": "whitespace", "break-": "break", truncate: "truncate", "rounded-": "rounded", "inset-": "inset", "top-": "top", "right-": "right", "bottom-": "bottom", "left-": "left", "z-": "z", "opacity-": "opacity", "shadow-": "shadow", "flex-": "flex", "grid-cols-": "grid-cols", "col-span-": "col-span", "items-": "items", "justify-": "justify", "self-": "self", "place-": "place", "overflow-x-": "overflow-x", "overflow-y-": "overflow-y", "overflow-": "overflow", block: "display", inline: "display", flex: "display", grid: "display", hidden: "display", "inline-block": "display", "inline-flex": "display", contents: "display", transition: "transition", "duration-": "duration", "ease-": "ease", "animate-": "animate" }, wi = { block: "display", "inline-block": "display", inline: "display", flex: "display", "inline-flex": "display", grid: "display", "inline-grid": "display", hidden: "display", contents: "display", "list-item": "display", truncate: "truncate", "text-ellipsis": "text-overflow", "text-clip": "text-overflow", rounded: "rounded", shadow: "shadow", transition: "transition", static: "position", fixed: "position", absolute: "position", relative: "position", sticky: "position", visible: "visibility", invisible: "visibility", uppercase: "text-transform", lowercase: "text-transform", capitalize: "text-transform", "normal-case": "text-transform", italic: "font-style", "not-italic": "font-style", underline: "text-decoration", "line-through": "text-decoration", "no-underline": "text-decoration", "sr-only": "sr-only", "not-sr-only": "sr-only" }, _i = /* @__PURE__ */ new Set(["xs", "sm", "base", "lg", "xl", "2xl", "3xl", "4xl", "5xl", "6xl", "7xl", "8xl", "9xl"]);
  function aa(e) {
    const t = e.lastIndexOf(":"), n = t === -1 ? "" : e.slice(0, t + 1), a = t === -1 ? e : e.slice(t + 1), l = wi[a];
    if (l) return n + l;
    if (/^flex-(row|col)(-reverse)?$/.test(a)) return n + "flex-direction";
    if (/^flex-(wrap|wrap-reverse|nowrap)$/.test(a)) return n + "flex-wrap";
    if (/^text-(left|right|center|start|end|justify)$/.test(a)) return n + "text-align";
    if (/^border-(dashed|solid|dotted|none)$/.test(a)) return n + "border-style";
    if (/^border(-[trblxy])?(-[0-9]+)?$/.test(a)) return n + a.replace(/-[0-9]+$/, "") + "-width";
    if (/^ring-(\d+|\[\d.*px\])$/.test(a)) return n + "ring-width";
    if (a.startsWith("text-")) {
      const s = a.slice(5), o = s.split("/")[0];
      return _i.has(o) || s.startsWith("[") ? n + "font-size" : n + "text-color";
    }
    const i = a.startsWith("-") ? a.slice(1) : a;
    for (const s in na) if ((s.length < 2 || s.endsWith("-")) && i.startsWith(s)) return n + na[s];
    return null;
  }
  function Ni(...e) {
    const t = [];
    for (const l of e) if (l) for (const i of l.split(/\s+/)) i && t.push(i);
    const n = /* @__PURE__ */ new Map();
    t.forEach((l, i) => {
      const s = aa(l);
      s !== null && n.set(s, i);
    });
    const a = [];
    return t.forEach((l, i) => {
      const s = aa(l);
      (s === null || n.get(s) === i) && a.push(l);
    }), a.join(" ");
  }
  const ki = 3200, la = 4;
  let Ii = 0, Ie = [];
  const $r = /* @__PURE__ */ new Set();
  function ia() {
    $r.forEach((e) => e());
  }
  function Ht(e, t) {
    const n = Ii += 1;
    return Ie = [...Ie, { id: n, type: e, message: t, createdAt: Date.now() }], Ie.length > la && (Ie = Ie.slice(Ie.length - la)), ia(), window.setTimeout(() => Ar(n), ki), n;
  }
  function Ar(e) {
    const t = Ie.filter((n) => n.id !== e);
    t.length !== Ie.length && (Ie = t, ia());
  }
  const pt = (e) => Ht("default", e);
  pt.success = (e) => Ht("success", e), pt.error = (e) => Ht("error", e), pt.info = (e) => Ht("info", e), pt.dismiss = Ar;
  const se = pt, Ci = { position: "fixed", top: 16, right: 16, zIndex: 2147483300, display: "flex", flexDirection: "column", gap: 8, pointerEvents: "none" }, Si = { default: { border: "#374151", bg: "#111827", color: "#e5e7eb" }, success: { border: "#065f46", bg: "#064e3b", color: "#d1fae5" }, error: { border: "#7f1d1d", bg: "#450a0a", color: "#fecaca" }, info: { border: "#1e3a8a", bg: "#172554", color: "#dbeafe" } };
  function Mi({ item: e, onClose: t }) {
    const n = Si[e.type];
    return r("div", { role: "status", onClick: () => t(e.id), style: { pointerEvents: "auto", cursor: "pointer", maxWidth: 360, padding: "10px 14px", borderRadius: 10, border: `1px solid ${n.border}`, background: n.bg, color: n.color, fontSize: 13, lineHeight: 1.45, boxShadow: "0 8px 24px rgba(0, 0, 0, 0.45)", wordBreak: "break-word" }, children: e.message });
  }
  function $i() {
    const [, e] = N(0);
    return U(() => {
      const t = () => e((n) => n + 1);
      return $r.add(t), () => {
        $r.delete(t);
      };
    }, []), Ie.length === 0 ? null : r("div", { style: Ci, children: Ie.map((t) => r(Mi, { item: t, onClose: Ar }, t.id)) });
  }
  const sa = "https://tinygrail.mange.cn";
  function Y(...e) {
    return Ni(yi(e));
  }
  function he(e) {
    return !e.includes("&") && !e.includes("<") ? e : new DOMParser().parseFromString(e, "text/html").documentElement.textContent || e;
  }
  function X(e, t) {
    let n = e, a = "";
    t != null && t.useWUnit && (Math.abs(e) >= 1e8 ? (n = e / 1e8, a = "e") : Math.abs(e) >= 1e4 && (n = e / 1e4, a = "w"));
    const l = Number.isInteger(n), i = t?.maximumFractionDigits ?? (l ? 0 : 2), s = 0, o = t?.round && !l;
    return n.toLocaleString("en-US", { maximumFractionDigits: i, minimumFractionDigits: s, useGrouping: !0, ...o ? { roundingMode: "halfExpand" } : {} }) + a;
  }
  function A(e, t) {
    return X(e, { maximumFractionDigits: 2, useWUnit: t });
  }
  function oa(e, t = "small") {
    const n = { large: { cdnSuffix: "!w480" }, medium: { cdnSuffix: "!w240" }, small: { cdnSuffix: "!w120" } }[t];
    return e ? e.startsWith("https://tinygrail.oss-cn-hangzhou.aliyuncs.com/") ? `${sa}${e.slice(46)}${n.cdnSuffix}` : e.startsWith("/avatar") ? `${sa}${e}${n.cdnSuffix}` : e.replace("http://", "//") : "//lain.bgm.tv/pic/user/l/icon.jpg";
  }
  function Re(e, t = "full", n = !1) {
    try {
      const a = new Date(e);
      if (isNaN(a.getTime())) return "";
      if (n) {
        const l = (/* @__PURE__ */ new Date()).getTime() - a.getTime(), i = Math.floor(l / 1e3), s = Math.floor(l / (1e3 * 60)), o = Math.floor(l / (1e3 * 60 * 60)), c = Math.floor(l / (1e3 * 60 * 60 * 24));
        if (i < 60) return `${Math.max(i, 1)}秒前`;
        if (s < 60) return `${s}分钟前`;
        if (o < 24) return `${o}小时前`;
        if (c < 7) return `${c}天前`;
      }
      return t === "simple" ? n ? new Intl.DateTimeFormat("zh-CN", { year: "numeric", month: "2-digit", day: "2-digit" }).format(a) : new Intl.DateTimeFormat("zh-CN", { year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: !1 }).format(a) : n ? new Intl.DateTimeFormat("zh-CN", { year: "numeric", month: "2-digit", day: "2-digit" }).format(a).replace(/(\d+)\/(\d+)\/(\d+),?/, "$1年$2月$3日 ") : new Intl.DateTimeFormat("zh-CN", { year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: !1 }).format(a).replace(/(\d+)\/(\d+)\/(\d+),?/, "$1年$2月$3日 ");
    } catch {
      return "";
    }
  }
  function ce(e) {
    se.error(e);
  }
  function Ai(e) {
    return encodeURIComponent(e);
  }
  let qt = null;
  const Ei = (e) => {
    qt = e;
  }, ca = kr({ open: !1, setOpen: () => {
  } });
  function gt({ open: e, defaultOpen: t = !1, onOpenChange: n, children: a }) {
    const [l, i] = N(t), s = e !== void 0, o = s ? e : l, c = Yl((d) => {
      s || i(d), n?.(d);
    }, [s, n]);
    return r(ca.Provider, { value: { open: o, setOpen: c }, children: a });
  }
  const da = () => Ft(ca);
  function Li({ onClick: e, ...t }) {
    const { setOpen: n } = da();
    return r("button", { type: "button", "data-slot": "dialog-close", onClick: (a) => {
      e?.(a), a.defaultPrevented || n(!1);
    }, ...t });
  }
  function zi({ className: e, ...t }) {
    return r("div", { "data-slot": "dialog-overlay", "data-state": "open", className: Y("animate-in fade-in-0 fixed inset-0 z-50 bg-black/50", e), ...t });
  }
  const ua = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';
  function vt({ container: e, className: t, children: n, hideCloseButton: a = !1, onPointerDownOutside: l, onInteractOutside: i, ...s }) {
    const { open: o, setOpen: c } = da(), d = fe(null), h = fe(null);
    if (U(() => {
      if (!o) return;
      const y = (p) => {
        if (!(qt != null && qt.querySelector('[data-slot="select-content"]'))) {
          if (p.key === "Tab" && d.current) {
            const x = Array.from(d.current.querySelectorAll(ua)).filter((g) => !g.matches(":disabled") && g.tabIndex >= 0 && g.getClientRects().length), v = x[0] ?? d.current, _ = x[x.length - 1] ?? v;
            (!d.current.contains(document.activeElement) || document.activeElement === (p.shiftKey ? v : _)) && (p.preventDefault(), (p.shiftKey ? _ : v).focus());
          }
          p.key === "Escape" && (p.stopPropagation(), c(!1));
        }
      };
      return document.addEventListener("keydown", y, !0), () => document.removeEventListener("keydown", y, !0);
    }, [o, c]), U(() => {
      if (!o) return;
      h.current = document.activeElement;
      const { overflow: y } = document.body.style;
      document.body.style.overflow = "hidden";
      const p = window.setTimeout(() => {
        const x = d.current;
        x && (x.querySelector(ua) ?? x).focus({ preventScroll: !0 });
      }, 0);
      return () => {
        var x, v;
        window.clearTimeout(p), document.body.style.overflow = y, (v = (x = h.current) == null ? void 0 : x.focus) == null || v.call(x, { preventScroll: !0 });
      };
    }, [o]), !o) return null;
    const u = e ?? qt ?? document.body;
    return Zn(r(Z, { children: [r(zi, { onClick: () => c(!1) }), r("div", { ref: d, role: "dialog", "aria-modal": "true", tabIndex: -1, "data-slot": "dialog-content", "data-state": "open", className: Y("bg-background animate-in fade-in-0 zoom-in-95 fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border p-6 shadow-lg outline-none duration-200 sm:max-w-lg", t), ...s, children: [n, !a && r(Li, { "aria-label": "关闭", className: "ring-offset-background focus:ring-ring absolute top-4 right-4 cursor-pointer rounded-xs opacity-70 transition-opacity hover:opacity-100 focus:ring-2 focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", children: [r("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [r("path", { d: "M18 6 6 18" }), r("path", { d: "m6 6 12 12" })] }), r("span", { className: "sr-only", children: "关闭" })] })] })] }), u);
  }
  function Pi({ className: e, ...t }) {
    return r("h2", { "data-slot": "dialog-title", className: Y("text-lg leading-none font-semibold", e), ...t });
  }
  function Oi({ className: e, ...t }) {
    return r("p", { "data-slot": "dialog-description", className: Y("text-muted-foreground text-sm", e), ...t });
  }
  let ha = null;
  const Ti = (e) => {
    ha = e;
  }, ma = kr(null);
  function Rt() {
    const e = Ft(ma);
    if (!e) throw new Error("Select 子组件必须放在 <Select> 内");
    return e;
  }
  function Di({ value: e, defaultValue: t, onValueChange: n, disabled: a, children: l }) {
    const i = e !== void 0, [s, o] = N(t), [c, d] = N(!1), [h, u] = N([]), y = fe(null), p = i ? e : s, x = (g) => {
      i || o(g), n?.(g);
    }, v = (g) => {
      u((f) => {
        const b = f.findIndex((k) => k.value === g.value);
        if (b === -1) return [...f, g];
        if (f[b].label === g.label) return f;
        const m = [...f];
        return m[b] = g, m;
      });
    }, _ = (g) => {
      u((f) => f.filter((b) => b.value !== g));
    };
    return r(ma.Provider, { value: { value: p, setValue: x, open: c, setOpen: d, options: h, registerOption: v, unregisterOption: _, triggerRef: y }, children: r("div", { "data-slot": "select", "data-disabled": a || void 0, children: l }) });
  }
  function Vi({ className: e, placeholder: t, ...n }) {
    const { value: a, options: l } = Rt(), i = l.find((s) => s.value === a);
    return r("span", { "data-slot": "select-value", className: Y("line-clamp-1", e), ...n, children: i ? i.label : t ?? a ?? "" });
  }
  function ji({ className: e, size: t = "default", children: n, onClick: a, disabled: l, ...i }) {
    const { open: s, setOpen: o, triggerRef: c } = Rt();
    return r("button", { ref: c, type: "button", role: "combobox", "aria-expanded": s, "aria-haspopup": "listbox", "data-slot": "select-trigger", "data-size": t, "data-state": s ? "open" : "closed", disabled: l, onClick: (d) => {
      a?.(d), d.defaultPrevented || o(!s);
    }, className: Y("border-input data-[placeholder]:text-muted-foreground [&_svg:not([class*='text-'])]:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 dark:hover:bg-input/50 flex w-fit items-center justify-between gap-2 rounded-md border bg-transparent px-3 py-2 text-sm whitespace-nowrap shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 data-[size=default]:h-9 data-[size=sm]:h-8 data-[size=xs]:h-7 *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-2 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", e), ...i, children: [n, r("svg", { className: "size-4 opacity-50", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: r("path", { d: "m6 9 6 6 6-6" }) })] });
  }
  function Wi({ className: e, children: t, container: n, ...a }) {
    const { open: l, setOpen: i, triggerRef: s } = Rt(), o = fe(null), [c, d] = N(null);
    if (Gl(() => {
      if (!l) return;
      const u = s.current;
      if (!u) return;
      const y = u.getBoundingClientRect();
      d({ top: y.bottom + 4, left: y.left, minWidth: y.width });
    }, [l, s]), U(() => {
      if (!l) return;
      const u = (p) => {
        var x, v;
        const _ = p.target;
        (x = o.current) != null && x.contains(_) || (v = s.current) != null && v.contains(_) || i(!1);
      }, y = (p) => {
        p.key === "Escape" && i(!1);
      };
      return document.addEventListener("mousedown", u), document.addEventListener("keydown", y), () => {
        document.removeEventListener("mousedown", u), document.removeEventListener("keydown", y);
      };
    }, [l, i, s]), !l || !c) return null;
    const h = n ?? ha ?? document.body;
    return Zn(r("div", { ref: o, role: "listbox", "data-slot": "select-content", "data-state": "open", style: { position: "fixed", top: c.top, left: c.left, minWidth: c.minWidth }, className: Y("bg-popover text-popover-foreground animate-in fade-in-0 zoom-in-95 relative z-50 max-h-72 min-w-[8rem] origin-top overflow-x-hidden overflow-y-auto rounded-md border p-1 shadow-md", e), ...a, children: t }), h);
  }
  function Er({ className: e, children: t, value: n, disabled: a, onClick: l, ...i }) {
    const { value: s, setValue: o, setOpen: c, registerOption: d, unregisterOption: h } = Rt(), u = s === n;
    return U(() => (d({ value: n, label: t }), () => h(n)), [n, t]), r("div", { role: "option", "aria-selected": u, "data-slot": "select-item", "data-disabled": a || void 0, "data-state": u ? "checked" : "unchecked", onClick: (y) => {
      l?.(y), !(y.defaultPrevented || a) && (o(n), c(!1));
    }, className: Y("focus:bg-accent focus:text-accent-foreground [&_svg:not([class*='text-'])]:text-muted-foreground relative flex w-full cursor-default items-center gap-2 rounded-sm py-1.5 pr-8 pl-2 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", !a && "hover:bg-accent hover:text-accent-foreground", e), ...i, children: [r("span", { className: "absolute right-2 flex size-3.5 items-center justify-center", children: u && r("svg", { className: "size-4", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: r("path", { d: "M20 6 9 17l-5-5" }) }) }), r("span", { children: t })] });
  }
  const Fi = "tinygrail:access-token";
  function Bi() {
    try {
      return localStorage.getItem(Fi);
    } catch {
      return null;
    }
  }
  const Ui = (e) => {
    if (!e) return "";
    const t = new URLSearchParams();
    Object.entries(e).forEach(([a, l]) => {
      l != null && (Array.isArray(l) ? l.forEach((i) => t.append(`${a}[]`, String(i))) : t.append(a, String(l)));
    });
    const n = t.toString();
    return n ? `?${n}` : "";
  }, fa = (e) => /^https?:\/\//i.test(e);
  class Hi {
    constructor(t, n = 1e4) {
      this.baseURL = t, this.timeout = n;
    }
    buildUrl(t, n) {
      return `${fa(t) ? t : `${this.baseURL.replace(/\/+$/, "")}/${t.replace(/^\/+/, "")}`}${Ui(n)}`;
    }
    shouldSendToken(t) {
      if (!fa(t)) return !0;
      try {
        const n = new URL(t);
        return n.origin === "https://tinygrail.com" && n.pathname.startsWith("/api/");
      } catch {
        return !1;
      }
    }
    async request(t, n, a = {}) {
      var l, i, s;
      const o = typeof Blob < "u" && a.body instanceof Blob, c = { ...a.headers ?? {} };
      a.body !== void 0 && !o && !c["Content-Type"] && (c["Content-Type"] = "application/json");
      const d = this.shouldSendToken(n) ? Bi() : null;
      d && (c["x-access-token"] = d);
      const h = new AbortController(), u = () => h.abort(), y = window.setTimeout(u, a.timeout ?? this.timeout);
      (l = a.signal) != null && l.aborted ? u() : (i = a.signal) == null || i.addEventListener("abort", u);
      try {
        const p = await fetch(this.buildUrl(n, a.params), { method: t, credentials: "include", headers: c, body: a.body === void 0 ? void 0 : o || typeof a.body == "string" ? a.body : JSON.stringify(a.body), signal: h.signal });
        if (!p.ok) {
          let v = "";
          try {
            const _ = await p.json();
            v = _?.Message ?? _?.message ?? "";
          } catch {
          }
          throw new Error(`请求失败：${p.status} ${v}`.trim());
        }
        const x = await p.text();
        return x ? JSON.parse(x) : null;
      } catch (p) {
        if (p instanceof Error) {
          if (p.name === "AbortError") throw new Error("请求超时，请稍后重试");
          if (p.message.startsWith("请求失败")) throw p;
        }
        throw new Error("网络连接异常，请检查网络设置");
      } finally {
        window.clearTimeout(y), (s = a.signal) == null || s.removeEventListener("abort", u);
      }
    }
    get(t, n, a) {
      return this.request("GET", t, { ...a, params: n });
    }
    post(t, n, a) {
      return this.request("POST", t, { body: n, ...a });
    }
    put(t, n, a) {
      return this.request("PUT", t, { body: n, ...a });
    }
    delete(t, n) {
      return this.request("DELETE", t, { params: n });
    }
  }
  const ae = new Hi("https://tinygrail.com/api");
  async function Jt(e, t) {
    try {
      return await ae.get(`/chara/user/assets${e ? `/${e}` : ""}`, void 0, { signal: t });
    } catch (n) {
      throw n;
    }
  }
  async function qi(e, t, n) {
    try {
      return await ae.get(`/chara/user/${e}/${t}/false`, void 0, { signal: n });
    } catch (a) {
      throw a;
    }
  }
  async function Ri(e) {
    try {
      return await ae.get(`/chara/user/${e}/tinygrail/false`);
    } catch (t) {
      throw t;
    }
  }
  async function pa(e, t = 1, n = 10, a, l) {
    t = Math.max(t, 1);
    try {
      const i = `/chara/user/temple/${e}/${t}/${n}${a ? `?keyword=${a}` : ""}`;
      return await ae.get(i, void 0, { signal: l });
    } catch (i) {
      throw i;
    }
  }
  async function bt(e, t) {
    try {
      return await ae.get(`/chara/user/${e}`, void 0, { signal: t });
    } catch (n) {
      throw n;
    }
  }
  async function Lr(e, t, n, a) {
    try {
      const l = `/chara/bid/${e}/${t}/${n}${a ? "/true" : ""}`;
      return await ae.post(l);
    } catch (l) {
      throw l;
    }
  }
  async function Ji(e, t, n, a) {
    try {
      const l = `/chara/ask/${e}/${t}/${n}${a ? "/true" : ""}`;
      return await ae.post(l);
    } catch (l) {
      throw l;
    }
  }
  async function ga(e) {
    try {
      const t = `/chara/bid/cancel/${e}`;
      return await ae.post(t);
    } catch (t) {
      throw t;
    }
  }
  async function Gi(e) {
    try {
      const t = `/chara/ask/cancel/${e}`;
      return await ae.post(t);
    } catch (t) {
      throw t;
    }
  }
  async function va(e, t, n) {
    try {
      const a = `/chara/auction/${e}/${n}/${t}`;
      return await ae.post(a);
    } catch (a) {
      throw a;
    }
  }
  async function Yi(e) {
    try {
      return await ae.post("/chara/auction/list", e);
    } catch (t) {
      throw t;
    }
  }
  async function Zi(e = 1, t = 10) {
    e = Math.max(1, e), t = Math.max(1, t);
    try {
      return await ae.get(`/chara/user/balance/${e}/${t}`);
    } catch (n) {
      throw n;
    }
  }
  async function Ki(e = 1, t = 10, n) {
    e = Math.max(1, e), t = Math.max(1, t);
    try {
      return await ae.get(`/chara/user/auction/${e}/${t}`, void 0, { signal: n });
    } catch (a) {
      throw a;
    }
  }
  async function ba(e = 1, t = 10, n) {
    e = Math.max(1, e), t = Math.max(1, t);
    try {
      return await ae.get(`/chara/bids/0/${e}/${t}`, void 0, { signal: n });
    } catch (a) {
      throw a;
    }
  }
  async function Xi(e = 200, t) {
    var n, a;
    const l = await ba(1, e, t);
    if (l.State !== 0) return { State: l.State, Value: [], Message: l.Message };
    const { TotalPages: i, TotalItems: s } = l.Value;
    if (!Number.isInteger(i) || i < 0 || i > 100) throw new Error("买单页数异常或超过 100 页，未更新统计");
    const o = [...l.Value.Items];
    for (let c = 2; c <= i; c += 5) {
      t?.throwIfAborted();
      const d = await Promise.all(Array.from({ length: Math.min(5, i - c + 1) }, (h, u) => ba(c + u, e, t)));
      for (const h of d) {
        if (h.State !== 0 || !((a = (n = h.Value) == null ? void 0 : n.Items) != null && a.length)) throw new Error(h.Message || "买单列表读取不完整，请重新统计");
        if (h.Value.TotalPages !== i || h.Value.TotalItems !== s) throw new Error("统计期间买单列表发生变化，请重新统计");
        o.push(...h.Value.Items);
      }
    }
    if (o.length !== s) throw new Error("买单数量与分页结果不符，请重新统计");
    return { State: 0, Value: Array.from(new Map(o.map((c) => [c.CharacterId, c])).values()) };
  }
  async function xa(e, t) {
    try {
      return await ae.get(`/chara/${e}`, void 0, { signal: t });
    } catch (n) {
      throw n;
    }
  }
  async function Qi(e, t) {
    try {
      return await ae.get(`/chara/temple/${e}`, void 0, { signal: t });
    } catch (n) {
      throw n;
    }
  }
  function es(e, t) {
    return ae.post("/chara/list", e, { signal: t });
  }
  async function ts(e) {
    try {
      return await ae.get(`/chara/search/character?keyword=${e}`);
    } catch (t) {
      throw t;
    }
  }
  async function Gt(e, t) {
    try {
      return await ae.get(`/chara/depth/${e}`, void 0, { signal: t });
    } catch (n) {
      throw n;
    }
  }
  async function ya(e = 1, t = 12, n) {
    e = Math.max(e, 1), t = Math.max(t, 1);
    try {
      return await ae.get(`/chara/recent/${e}/${t}`, void 0, n);
    } catch (a) {
      throw a;
    }
  }
  function xt({ value: e, minValue: t, maxValue: n, step: a = 1, isDisabled: l, className: i, "aria-label": s = "number", onChange: o, ref: c }) {
    const [d, h] = N(String(e ?? ""));
    U(() => {
      const g = Number(d);
      d !== "" && Number.isFinite(g) && g === e || h(e == null ? "" : String(e));
    }, [e]);
    const u = (g) => {
      let f = g;
      return t !== void 0 && (f = Math.max(t, f)), n !== void 0 && (f = Math.min(n, f)), f;
    }, y = (g) => {
      const f = u(g);
      h(String(f)), o?.(f);
    }, p = (g) => {
      if (h(g), g === "" || g === "-" || g === ".") return;
      const f = Number(g);
      Number.isFinite(f) && o?.(u(f));
    }, x = (g) => {
      const f = Number(d), b = d === "" || !Number.isFinite(f) ? 0 : f;
      y(b + g);
    }, v = t !== void 0 && Number(d) <= t, _ = n !== void 0 && Number(d) >= n;
    return r("div", { className: "*:not-first:mt-2", children: r("div", { ref: c, className: Y("border-input focus-within:border-ring focus-within:ring-ring/50 relative inline-flex h-8 w-full items-center overflow-hidden rounded-md border text-sm whitespace-nowrap shadow-xs transition-[color,box-shadow] outline-none focus-within:ring-[3px]", l && "pointer-events-none opacity-50", i), children: [r("input", { type: "text", inputMode: "decimal", "aria-label": s, disabled: l, value: d, onChange: (g) => p(g.target.value), onBlur: () => {
      d === "" || !Number.isFinite(Number(d)) ? y(t ?? 0) : y(Number(d));
    }, className: "bg-background text-foreground min-w-0 w-full grow px-2 py-1.5 text-center text-base tabular-nums outline-none" }), r("div", { className: "flex h-[calc(100%+2px)] flex-col", children: [r("button", { type: "button", tabIndex: -1, "aria-label": "增加", disabled: l || _, onClick: () => x(a), className: "border-input bg-background text-muted-foreground/80 hover:bg-accent hover:text-foreground -me-px flex h-1/2 w-6 flex-1 items-center justify-center border text-sm transition-[color,box-shadow] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50", children: r("svg", { width: "12", height: "12", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: r("path", { d: "m18 15-6-6-6 6" }) }) }), r("button", { type: "button", tabIndex: -1, "aria-label": "减少", disabled: l || v, onClick: () => x(-a), className: "border-input bg-background text-muted-foreground/80 hover:bg-accent hover:text-foreground -me-px -mt-px flex h-1/2 w-6 flex-1 items-center justify-center border text-sm transition-[color,box-shadow] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50", children: r("svg", { width: "12", height: "12", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: r("path", { d: "m6 9 6 6 6-6" }) }) })] })] }) });
  }
  const zr = kr({ loaded: !1, markLoaded: () => {
  } });
  function wa({ className: e, ...t }) {
    const [n, a] = N(!1), l = () => a(!0);
    return r(zr.Provider, { value: { loaded: n, markLoaded: l }, children: r("span", { "data-slot": "avatar", className: Y("relative flex size-8 shrink-0 overflow-hidden rounded-full", e), ...t }) });
  }
  function _a({ className: e, src: t, onError: n, onLoad: a, ...l }) {
    const { loaded: i, markLoaded: s } = Ft(zr);
    return U(() => {
      if (!t) return;
      const o = new window.Image();
      return o.src = String(t), o.onload = () => s(), o.onerror = () => {
      }, () => {
        o.onload = null, o.onerror = null;
      };
    }, [t]), i ? r("img", { "data-slot": "avatar-image", src: t, className: Y("aspect-square size-full", e), onLoad: (o) => {
      s(), a?.(o);
    }, onError: n, ...l }) : null;
  }
  function Na({ className: e, children: t, ...n }) {
    const { loaded: a } = Ft(zr);
    return a ? null : r("span", { "data-slot": "avatar-fallback", className: Y("bg-muted flex size-full items-center justify-center rounded-full", e), ...n, children: t });
  }
  const rs = "inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive transition-[color,box-shadow] overflow-hidden", ns = { default: "border-transparent bg-primary text-primary-foreground [a&]:hover:bg-primary/90", secondary: "border-transparent bg-secondary text-secondary-foreground [a&]:hover:bg-secondary/90", destructive: "border-transparent bg-destructive text-white [a&]:hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/70", outline: "text-foreground [a&]:hover:bg-accent [a&]:hover:text-accent-foreground" };
  function as({ className: e, variant: t = "default", ...n }) {
    return r("span", { "data-slot": "badge", className: Y(rs, ns[t], e), ...n });
  }
  function ka({ level: e, zeroCount: t, title: n }) {
    return r(as, { variant: "secondary", className: Y("bg-yellow-500 dark:bg-yellow-600 text-white font-bold font-mono px-1 py-0 rounded-sm scale-75", { "bg-slate-400 dark:bg-slate-600": e === 0, "bg-lime-500 dark:bg-lime-600": e === 1, "bg-green-500 dark:bg-green-600": e === 2, "bg-emerald-500 dark:bg-emerald-600": e === 3, "bg-teal-500 dark:bg-teal-600": e === 4, "bg-cyan-500 dark:bg-cyan-600": e === 5, "bg-sky-500 dark:bg-sky-600": e === 6, "bg-blue-500 dark:bg-blue-600": e === 7, "bg-indigo-500 dark:bg-indigo-600": e === 8, "bg-violet-500 dark:bg-violet-600": e === 9, "bg-purple-500 dark:bg-purple-600": e === 10, "bg-fuchsia-500 dark:bg-fuchsia-600": e === 11, "bg-pink-500 dark:bg-pink-600": e === 12, "bg-rose-500 dark:bg-rose-600": e === 13, "bg-orange-500 dark:bg-orange-600": e === 14, "bg-amber-500 dark:bg-amber-600": e === 15 }), title: n || "等级", children: e <= 0 && t && t > 0 ? `ST${t}` : `Lv${e}` });
  }
  const ls = "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive", is = { default: "bg-primary text-primary-foreground shadow-xs hover:bg-primary/90", destructive: "bg-destructive text-white shadow-xs hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60", outline: "border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50", secondary: "bg-secondary text-secondary-foreground shadow-xs hover:bg-secondary/80", ghost: "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50", link: "text-primary underline-offset-4 hover:underline" }, ss = { default: "h-9 px-4 py-2 has-[>svg]:px-3", sm: "h-8 rounded-md gap-1.5 px-3 has-[>svg]:px-2.5", lg: "h-10 rounded-md px-6 has-[>svg]:px-4", icon: "size-9" }, os = ({ variant: e = "default", size: t = "default", className: n } = {}) => Y(ls, is[e], ss[t], n);
  function D({ className: e, variant: t = "default", size: n = "default", ...a }) {
    return r("button", { "data-slot": "button", className: Y("cursor-pointer", os({ variant: t, size: n, className: e })), ...a });
  }
  function de({ className: e, type: t, ...n }) {
    return r("input", { type: t, "data-slot": "input", className: Y("file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input flex h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]", "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive", e), ...n });
  }
  function pe({ className: e, ...t }) {
    return r("label", { "data-slot": "label", className: Y("flex items-center gap-2 text-sm leading-none font-medium select-none group-data-[disabled=true]:pointer-events-none group-data-[disabled=true]:opacity-50 peer-disabled:cursor-not-allowed peer-disabled:opacity-50", e), ...t });
  }
  function cs({ className: e, checked: t, defaultChecked: n = !1, onCheckedChange: a, disabled: l, onClick: i, ...s }) {
    const o = t !== void 0, [c, d] = N(n), h = o ? t : c, u = () => {
      const y = !h;
      o || d(y), a?.(y);
    };
    return r("button", { type: "button", role: "switch", "aria-checked": h, "data-slot": "switch", "data-state": h ? "checked" : "unchecked", disabled: l, onClick: (y) => {
      i?.(y), y.defaultPrevented || u();
    }, className: Y("peer data-[state=checked]:bg-primary data-[state=unchecked]:bg-input focus-visible:border-ring focus-visible:ring-ring/50 dark:data-[state=unchecked]:bg-input/80 inline-flex h-[1.15rem] w-8 shrink-0 cursor-pointer items-center rounded-full border border-transparent shadow-xs transition-all outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50", e), ...s, children: r("span", { "data-slot": "switch-thumb", "data-state": h ? "checked" : "unchecked", className: Y("bg-background dark:data-[state=unchecked]:bg-foreground dark:data-[state=checked]:bg-primary-foreground pointer-events-none block size-4 rounded-full ring-0 transition-transform data-[state=checked]:translate-x-[calc(100%-2px)] data-[state=unchecked]:translate-x-0") }) });
  }
  function ds(e, t) {
    const [n, a] = N(e);
    return U(() => {
      const l = setTimeout(() => {
        a(e);
      }, t);
      return () => {
        clearTimeout(l);
      };
    }, [e, t]), n;
  }
  const Te = (e) => e <= 1 ? 1 : e + 1, Ia = (e, t, n) => {
    if (t <= 0 || e <= 0 || n <= 0) return [];
    const a = Te(t), l = Math.min(e, n), i = [];
    let s = l;
    for (; s >= a; ) i.push(a), s -= a;
    s > 0 && i.push(s);
    const o = e - l;
    return o > 0 && i.push(o), i;
  }, Ca = (e, t) => t <= 0 ? 0 : Math.ceil(e / t), us = (e, t) => e.Level + 1 >= t.Level ? 1 : Math.min(Math.pow(2, t.Level - e.Level - 1), 32);
  async function hs(e, t) {
    try {
      return await ae.post(`/magic/guidepost/${e}/${t}`);
    } catch (n) {
      throw n;
    }
  }
  async function ms(e, t, n) {
    try {
      return await ae.post(`/magic/stardust/${e}/${t}/${n}/false`);
    } catch (a) {
      throw a;
    }
  }
  const Pr = (e) => new Promise((t) => window.setTimeout(t, e));
  async function fs({ sourceId: e, targetId: t, ratio: n, price: a, maxShares: l, stopped: i, log: s }) {
    const o = /* @__PURE__ */ new Map(), c = { listed: 0, batches: 0, shares: 0 }, d = Te(n);
    async function h() {
      var x;
      const v = await bt(e);
      if (v.State !== 0 || !Array.isArray((x = v.Value) == null ? void 0 : x.Asks) || !Number.isSafeInteger(v.Value.Amount) || v.Value.Amount < 0) throw new Error(v.Message || "读取可用持股或卖单失败");
      return v.Value;
    }
    async function u() {
      let x = await h();
      if (x.Amount === 0) {
        if (!c.listed && !i()) throw new Error("消耗角色没有可用活股");
        return;
      }
      const v = l - c.shares, _ = Ia(x.Amount, n, v);
      s("info", `每批 ${d} 股，计划上架 ${_.length} 张，共 ${x.Amount} 股`);
      const g = x.Amount > v;
      for (const [f, b] of _.entries()) {
        if (i()) return;
        if (x.Amount < b) throw new Error("可用持股已变化，停止上架");
        const m = new Set(x.Asks.map((P) => P.Id)), k = await Ji(e, a, b);
        if (k.State !== 0) throw new Error(k.Message || "上架失败");
        await Pr(200);
        const S = await h(), M = S.Asks.filter((P) => !m.has(P.Id) && P.Price === a && P.Amount === b);
        if (M.length !== 1 || !Number.isSafeInteger(M[0].Id)) throw new Error("无法唯一确认新卖单，已停止，请核对卖单");
        const E = M[0].Id;
        o.set(E, { amount: b, freezeOnly: g && f === _.length - 1 }), c.listed++, s("info", `上架 #${E} · ${b} 股，剩余可用 ${S.Amount} 股`), x = S;
      }
      if (x.Amount !== 0) throw new Error(`仍有 ${x.Amount} 股未冻结，已停止`);
    }
    async function y(x) {
      const v = await Gi(x);
      if (v.State !== 0) throw new Error(v.Message || "撤回卖单失败");
      o.delete(x);
    }
    let p;
    try {
      for (await u(); !i() && o.size > 0 && c.shares < l; ) {
        const x = await h();
        if (i()) break;
        if (x.Amount > 0) {
          s("info", `检测到 ${x.Amount} 股未冻结，先补上架`), await u();
          continue;
        }
        const v = x.Asks.filter((b) => o.has(b.Id)).sort((b, m) => b.Id - m.Id);
        if (v.length !== o.size) throw new Error("临时卖单已变化，请检查成交记录");
        const _ = v[0], g = o.get(_.Id);
        if (g.freezeOnly || c.shares + _.Amount > l) break;
        if (_.Amount !== g.amount || _.Price !== a) throw new Error("临时卖单价格或股数已变化，已停止");
        if (await y(_.Id), i()) break;
        const f = await ms(e, t, _.Amount);
        if (f.State !== 0) throw new Error(f.Message || "星光碎片使用失败");
        c.batches++, c.shares += _.Amount, s("success", `第 ${c.batches} 批 · ${_.Amount} 股，预计固定资产 +${Ca(_.Amount, n)}`), o.size && !i() && await Pr(300);
      }
    } catch (x) {
      p = x;
    } finally {
      const x = [];
      for (const v of o.keys()) {
        try {
          await y(v), s("info", `已撤回临时卖单 #${v}`);
        } catch {
          x.push(v);
        }
        await Pr(200);
      }
      if (x.length) {
        const v = p instanceof Error ? p.message + "。" : "";
        p = new Error(`${v}请手动核对未能撤回的临时卖单 #${x.join("、#")}`);
      }
    }
    if (p) throw p;
    return c;
  }
  const ps = ({ className: e, ...t }) => r("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: [r("path", { d: "m3 16 4 4 4-4" }), r("path", { d: "M7 20V4" }), r("path", { d: "m21 8-4-4-4 4" }), r("path", { d: "M17 4v16" })] }), Sa = ({ className: e, ...t }) => r("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: [r("path", { d: "M5 12h14" }), r("path", { d: "m12 5 7 7-7 7" })] }), gs = ({ className: e, ...t }) => r("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: r("path", { d: "M20 6 9 17l-5-5" }) }), Ee = ({ className: e, ...t }) => r("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: r("path", { d: "m6 9 6 6 6-6" }) }), Le = ({ className: e, ...t }) => r("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: r("path", { d: "m18 15-6-6-6 6" }) }), Ma = ({ className: e, ...t }) => r("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: [r("circle", { cx: "12", cy: "12", r: "10" }), r("line", { x1: "12", x2: "12", y1: "8", y2: "12" }), r("line", { x1: "12", x2: "12.01", y1: "16", y2: "16" })] }), De = ({ className: e, ...t }) => r("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: [r("circle", { cx: "8", cy: "8", r: "6" }), r("path", { d: "M18.09 10.37A6 6 0 1 1 10.34 18" }), r("path", { d: "M7 6h1v4" }), r("path", { d: "m16.71 13.88.7.71-2.82 2.82" })] }), vs = ({ className: e, ...t }) => r("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: [r("path", { d: "M15 3h6v6" }), r("path", { d: "M10 14 21 3" }), r("path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" })] }), Yt = ({ className: e, ...t }) => r("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: [r("path", { d: "m14.5 12.5-8 8a2.119 2.119 0 1 1-3-3l8-8" }), r("path", { d: "m16 16 6-6" }), r("path", { d: "m8 8 6-6" }), r("path", { d: "m9 7 8 8" }), r("path", { d: "m21 11-8-8" })] }), Zt = ({ className: e, ...t }) => r("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: [r("path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }), r("path", { d: "M3 3v5h5" }), r("path", { d: "M12 7v5l4 2" })] }), we = ({ className: e, ...t }) => r("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: [r("path", { d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" }), r("path", { d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" }), r("path", { d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" })] }), Ve = ({ className: e, ...t }) => r("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: r("path", { d: "M21 12a9 9 0 1 1-6.219-8.56" }) }), Ze = ({ className: e, ...t }) => r("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: [r("path", { d: "M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z" }), r("path", { d: "M12 22V12" }), r("polyline", { points: "3.29 7 12 12 20.71 7" }), r("path", { d: "m7.5 4.27 9 5.15" })] }), bs = ({ className: e, ...t }) => r("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: [r("rect", { x: "14", y: "4", width: "4", height: "16", rx: "1" }), r("rect", { x: "6", y: "4", width: "4", height: "16", rx: "1" })] }), $a = ({ className: e, ...t }) => r("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: [r("path", { d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z" }), r("path", { d: "m15 5 4 4" })] }), Aa = ({ className: e, ...t }) => r("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: r("polygon", { points: "6 3 20 12 6 21 6 3" }) }), Ke = ({ className: e, ...t }) => r("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: [r("path", { d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8" }), r("path", { d: "M21 3v5h-5" }), r("path", { d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16" }), r("path", { d: "M8 16H3v5" })] }), Ea = ({ className: e, ...t }) => r("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: [r("path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" }), r("path", { d: "M3 3v5h5" })] }), Or = ({ className: e, ...t }) => r("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: [r("path", { d: "M15 12h-5" }), r("path", { d: "M15 8h-5" }), r("path", { d: "M19 17V5a2 2 0 0 0-2-2H4" }), r("path", { d: "M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3" })] }), Kt = ({ className: e, ...t }) => r("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: [r("circle", { cx: "11", cy: "11", r: "8" }), r("path", { d: "m21 21-4.3-4.3" })] }), La = ({ className: e, ...t }) => r("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: [r("path", { d: "M20 7h-9" }), r("path", { d: "M14 17H5" }), r("circle", { cx: "17", cy: "17", r: "3" }), r("circle", { cx: "7", cy: "7", r: "3" })] }), xs = ({ className: e, ...t }) => r("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: [r("path", { d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" }), r("path", { d: "m9 12 2 2 4-4" })] }), za = ({ className: e, ...t }) => r("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: [r("path", { d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" }), r("path", { d: "M20 3v4" }), r("path", { d: "M22 5h-4" }), r("path", { d: "M4 17v2" }), r("path", { d: "M5 18H3" })] }), yt = ({ className: e, ...t }) => r("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: r("rect", { width: "18", height: "18", x: "3", y: "3", rx: "2" }) }), ze = ({ className: e, ...t }) => r("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: [r("circle", { cx: "12", cy: "12", r: "10" }), r("circle", { cx: "12", cy: "12", r: "6" }), r("circle", { cx: "12", cy: "12", r: "2" })] }), Tr = ({ className: e, ...t }) => r("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: [r("path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" }), r("circle", { cx: "9", cy: "7", r: "4" }), r("path", { d: "M22 21v-2a4 4 0 0 0-3-3.87" }), r("path", { d: "M16 3.13a4 4 0 0 1 0 7.75" })] }), Dr = ({ className: e, ...t }) => r("svg", { xmlns: "http://www.w3.org/2000/svg", width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", className: e, ...t, children: [r("path", { d: "M18 6 6 18" }), r("path", { d: "m6 6 12 12" })] });
  function wt({ icon: e, title: t, description: n, children: a }) {
    return r("header", { className: "tg-header", children: [r("span", { className: "tg-icon", children: r(e, {}) }), r("div", { className: "min-w-0", children: [r(Pi, { children: t }), r(Oi, { className: "mt-1 text-xs", children: n })] }), a] });
  }
  function Pa({ label: e, loading: t, disabled: n, run: a, count: l, expanded: i, toggle: s, interrupt: o }) {
    return r("div", { className: "tg-actions", children: [t && o ? r(D, { size: "sm", variant: "secondary", onClick: o, children: [r(yt, {}), "中断查询"] }) : r(D, { size: "sm", disabled: t || n, onClick: a, children: [t ? r(Ve, { className: "animate-spin" }) : r(Ke, {}), e] }), r(D, { size: "sm", variant: "secondary", "aria-expanded": i, onClick: s, children: [r(Zt, {}), "历史 ", l, i ? r(Le, {}) : r(Ee, {})] })] });
  }
  const ys = { default: "text-foreground", amount: "text-amber-400", info: "text-sky-400", success: "text-emerald-400" };
  function ge({ icon: e, label: t, value: n, hint: a, tone: l = "default" }) {
    return r("div", { className: "tg-stat", "data-tone": l, children: [r("span", { className: "tg-stat-icon", children: r(e, { className: "size-3.5" }) }), r("div", { className: "min-w-0 flex-1", children: [r("div", { className: "truncate text-[11px] text-muted-foreground", children: t }), r("div", { className: Y("tg-number font-semibold tabular-nums", ys[l]), children: n }), a ? r("div", { className: "mt-0.5 truncate text-[10px] text-muted-foreground/70", children: a }) : null] })] });
  }
  function Ce({ icon: e, title: t, hint: n, className: a }) {
    return r("div", { className: Y("flex flex-col items-center justify-center gap-1 rounded-xl border border-dashed border-border/70 px-3 py-8 text-center", a), children: [r(e, { className: "size-5 text-muted-foreground/50" }), r("div", { className: "text-xs text-muted-foreground", children: t }), n ? r("div", { className: "text-[11px] text-muted-foreground/60", children: n }) : null] });
  }
  function me({ icon: e, title: t, hint: n, action: a, children: l, className: i, bodyClassName: s }) {
    return r("section", { className: Y("tg-section", i), children: [r("div", { className: "tg-section-heading", children: [r("div", { className: "flex min-w-0 items-center gap-1.5", children: [e ? r(e, { className: "tg-section-icon size-4 shrink-0" }) : null, r("span", { className: "truncate text-sm font-semibold", children: t }), n ? r("span", { className: "truncate text-[11px] text-muted-foreground", children: n }) : null] }), a ? r("div", { className: "shrink-0", children: a }) : null] }), r("div", { className: s, children: l })] });
  }
  const Oa = (e) => e === null ? "—" : e === 0 ? "₵0" : `${e > 0 ? "+" : "-"}₵${X(Math.abs(e), { useWUnit: !0 })}`, Ta = (e) => e === null || e === 0 ? "text-muted-foreground" : e > 0 ? "text-red-400" : "text-emerald-400", Da = "tinygrail-magic:stardust-boost", ws = 640;
  let Xt = null;
  const _s = async () => {
    if (Xt) return Xt;
    const e = await Jt();
    return e.State === 0 && e.Value && (Xt = { id: e.Value.Id, name: e.Value.Name }), Xt;
  }, Ns = 50, ks = 50, Is = async (e, t) => {
    var n;
    const a = await _s();
    if (!a) throw new Error("读取用户信息失败");
    t.throwIfAborted();
    try {
      const l = await Qi(e, t);
      if (l.State === 0 && Array.isArray(l.Value)) {
        const i = l.Value.find((s) => s.UserId === a.id && s.CharacterId === e);
        if (i && Number.isFinite(i.Assets) && Number.isFinite(i.Sacrifices)) return { current: i.Assets, total: i.Sacrifices };
      }
    } catch (l) {
      if (t.aborted || l instanceof Error && l.message.startsWith("请求失败：429")) throw l;
    }
    for (let l = 1; l <= ks; l++) {
      t.throwIfAborted();
      const i = await pa(encodeURIComponent(a.name), l, Ns, void 0, t);
      if (i.State !== 0 || !Array.isArray((n = i.Value) == null ? void 0 : n.Items) || i.Value.CurrentPage !== l || !Number.isSafeInteger(i.Value.TotalPages)) break;
      const s = i.Value.Items.find((o) => o.CharacterId === e);
      if (s) return { current: s.Assets, total: s.Sacrifices };
      if (l >= i.Value.TotalPages) return null;
    }
    throw new Error("圣殿列表未读全，请重试");
  }, Xe = { price: 0, maxShares: ws, useMarket: !0 }, Cs = () => {
    try {
      const e = localStorage.getItem(Da);
      if (!e) return Xe;
      const t = JSON.parse(e), n = t.batch && t.maxBatches ? Math.floor(t.batch) * Math.floor(t.maxBatches) : null;
      return { price: t.price ?? Xe.price, maxShares: t.maxShares ?? (n && n > 0 ? n : Xe.maxShares), useMarket: t.useMarket ?? Xe.useMarket };
    } catch {
      return Xe;
    }
  };
  function Va({ label: e, selected: t, onSelect: n, showAssets: a = !1, refreshKey: l = 0 }) {
    const [i, s] = N(""), o = ds(i, 800), [c, d] = N([]), [h, u] = N(null), [y, p] = N(!1), [x, v] = N(null), [_, g] = N(0);
    return U(() => {
      if (!a || !t) {
        u(null), v(null), p(!1);
        return;
      }
      const f = t.CharacterId;
      u(null), v(null), p(!0);
      const b = new AbortController(), m = window.setTimeout(() => {
        b.abort(), p(!1), v("failed");
      }, 15e3);
      return Is(f, b.signal).then((k) => {
        b.signal.aborted || (p(!1), k ? u(k) : v("not-found"));
      }).catch(() => {
        b.signal.aborted || (u(null), p(!1), v("failed"));
      }).finally(() => window.clearTimeout(m)), () => {
        b.abort(), window.clearTimeout(m);
      };
    }, [a, t, _, l]), U(() => {
      const f = o.trim();
      if (!f) {
        d([]);
        return;
      }
      let b = !1;
      return ts(Ai(f)).then((m) => {
        b || d(m.State === 0 ? m.Value.slice(0, 5) : []);
      }).catch(() => {
        b || d([]);
      }), () => {
        b = !0;
      };
    }, [o]), t ? r("div", { className: "flex flex-row items-center gap-x-2 rounded-lg border p-2", children: [r(wa, { className: "size-8 rounded-full", children: [r(_a, { className: "object-cover object-top", src: oa(t.Icon), alt: he(t.Name) }), r(Na, { className: "rounded-lg", children: "C" })] }), r("div", { className: "flex min-w-0 flex-1 flex-col", children: [r("div", { className: "flex items-center gap-x-1 text-sm font-semibold", children: [r("span", { className: "truncate", children: ["#", t.CharacterId, "「", he(t.Name), "」"] }), r(ka, { level: t.Level, zeroCount: t.ZeroCount })] }), r("div", { className: "text-xs text-muted-foreground", children: a ? h ? r(Z, { children: ["固定资产：", r("span", { className: "tabular-nums", children: [A(h.current), " /", " ", A(h.total)] }), r("span", { className: "ml-1 opacity-70", children: ["（可补", " ", A(Math.max(0, h.total - h.current)), "）"] }), h.total === 0 && r("span", { className: "ml-1 text-amber-500", children: "零级塔，上限为 0" })] }) : y ? "固定资产读取中…（逐页查询我的圣殿）" : r("button", { type: "button", onClick: () => g((f) => f + 1), className: "underline decoration-dotted underline-offset-2 hover:text-foreground", children: x === "not-found" ? "我的圣殿中未找到该角色（可能未建塔），点击重试" : "固定资产读取失败或超时，点击重试" }) : r(Z, { children: ["持股：", A(t.UserAmount ?? 0)] }) })] }), r(D, { type: "button", size: "sm", variant: "secondary", onClick: () => {
      s(""), d([]), n(null);
    }, children: "重选" })] }) : r("div", { className: "flex flex-col gap-y-1", children: [r("div", { className: "relative", children: [r(de, { className: "ps-9", "aria-label": e, placeholder: `搜索${e}`, value: i, onChange: (f) => s(f.target.value) }), r(Kt, { width: 16, height: 16, className: "pointer-events-none absolute inset-y-0 start-0 my-auto ms-3 text-muted-foreground/80" })] }), c.length > 0 && r("div", { className: "flex flex-col rounded-lg border p-1", children: c.map((f) => r("button", { type: "button", className: "flex cursor-pointer flex-row items-center gap-x-1.5 rounded-sm p-1 hover:bg-accent", onClick: () => n(f), children: [r(wa, { className: "size-7 rounded-full", children: [r(_a, { className: "object-cover object-top", src: oa(f.Icon), alt: he(f.Name) }), r(Na, { className: "rounded-lg", children: "C" })] }), r("div", { className: "flex min-w-0 flex-1 items-center gap-x-1 text-xs font-semibold", children: [r("span", { className: "truncate", children: ["#", f.CharacterId, "「", he(f.Name), "」"] }), r(ka, { level: f.Level, zeroCount: f.ZeroCount })] })] }, f.CharacterId)) })] });
  }
  function Ss({ open: e, onOpenChange: t }) {
    const [n, a] = N(null), [l, i] = N(null), [s, o] = N(Xe), [c, d] = N(0), [h, u] = N(0), [y, p] = N(!1), [x, v] = N([]), _ = fe(!1), g = fe(0);
    U(() => {
      e && (o(Cs()), v([]));
    }, [e]);
    const f = ($) => {
      o((O) => {
        const z = { ...O, ...$ };
        try {
          localStorage.setItem(Da, JSON.stringify(z));
        } catch {
        }
        return z;
      });
    }, b = ($, O) => {
      g.current += 1, v((z) => [{ id: g.current, time: (/* @__PURE__ */ new Date()).toLocaleTimeString("zh-CN", { hour12: !1 }), status: $, message: O }, ...z].slice(0, 300));
    };
    U(() => {
      if (!e || !n) {
        d(0);
        return;
      }
      let $ = !1;
      return bt(n.CharacterId).then((O) => {
        $ || d(O.State === 0 ? O.Value.Amount : 0);
      }).catch(() => {
        $ || d(0);
      }), () => {
        $ = !0;
      };
    }, [n, h, e]);
    const m = ie(() => n && l ? us(n, l) : null, [n, l]), k = ie(() => m === null ? [] : Ia(c, m, s.maxShares), [c, m, s.maxShares]), S = ie(() => {
      let $ = s.maxShares;
      const O = [];
      for (const z of k) z > $ || ($ -= z, O.push(z));
      return O;
    }, [k, s.maxShares]), M = ie(() => m === null ? 0 : S.reduce(($, O) => $ + Ca(O, m), 0), [S, m]), E = Math.min(c, s.maxShares), P = Math.max(0, c - E), T = () => {
      _.current = !0, b("info", "已请求停止，当前步骤结束后停止");
    }, W = async () => {
      if (!y) {
        if (!n || !l) {
          ce("请先选择消耗角色和目标角色");
          return;
        }
        if (n.CharacterId === l.CharacterId) {
          ce("消耗角色和目标角色不能相同");
          return;
        }
        if (!Number.isFinite(s.price) || s.price <= 0) {
          ce("请填写大于 0 的上架价格");
          return;
        }
        if (!Number.isSafeInteger(s.maxShares) || s.maxShares <= 0) {
          ce("单次消耗股数上限必须大于 0");
          return;
        }
        if (m === null || !Number.isFinite(m) || m <= 0) {
          ce("效率比无效，无法执行");
          return;
        }
        if (s.maxShares < Te(m)) {
          ce(`单次消耗股数上限不能低于每批股数 ${Te(m)}，否则一批也换不到固定资产`);
          return;
        }
        _.current = !1, p(!0), v([]), g.current = 0;
        try {
          if (s.useMarket) {
            const z = await Gt(n.CharacterId);
            if (z.State !== 0) throw new Error(z.Message || "获取盘口深度失败");
            const F = z.Value.Bids.reduce((te, C) => Math.max(te, C.Price), 0);
            if (!Number.isFinite(F)) throw new Error("最高买价异常，已中止");
            if (F > 0 && s.price <= F) throw new Error(`上架价 ₵${s.price} 不高于当前最高买价 ₵${F}，会被立刻买走，已中止`);
            b("info", `盘口最高买价 ₵${F}，上架价 ₵${s.price}，价差安全`);
          }
          const $ = await fs({ sourceId: n.CharacterId, targetId: l.CharacterId, ratio: m, ...s, stopped: () => _.current, log: b }), O = _.current ? "已停止" : "执行结束";
          b("success", `${O}，上架 ${$.listed} 张，消耗 ${$.batches} 批 / ${$.shares} 股`), se.info(O);
        } catch ($) {
          const O = $ instanceof Error ? $.message : "执行失败";
          b("failed", O), ce(`${O}。请核对持股及临时卖单。`);
        } finally {
          u(($) => $ + 1), p(!1);
        }
      }
    };
    return r(gt, { open: e, onOpenChange: ($) => {
      if (!$ && y) {
        se.info("请先停止执行，等临时卖单撤回后再关闭");
        return;
      }
      t($);
    }, children: r(vt, { "data-tool": "stardust", "aria-label": "星光碎片", className: "sm:max-w-2xl", children: [r(wt, { icon: za, title: "星光碎片", description: "分批上架活股，逐单撤回并使用碎片。超出上限的部分只冻结，结束后撤回。" }), r("div", { className: "tg-body", children: [r("fieldset", { disabled: y, className: "tg-settings", children: [r(me, { icon: ze, title: "角色", children: r("div", { className: "tg-characters", children: [r("div", { className: "space-y-1.5", children: [r(pe, { className: "text-xs", children: "消耗角色" }), r(Va, { label: "消耗角色", selected: n, onSelect: a })] }), r("div", { className: "flex items-center justify-center gap-x-1 text-xs text-muted-foreground", children: [r(Sa, { className: "size-4" }), m !== null && r("span", { children: ["效率比 ", m, ":1"] })] }), r("div", { className: "space-y-1.5", children: [r(pe, { className: "text-xs", children: "目标角色" }), r(Va, { label: "目标角色", selected: l, onSelect: i, refreshKey: h, showAssets: !0 })] })] }) }), r(me, { icon: La, title: "执行配置", children: [r("div", { className: "grid grid-cols-1 gap-3 sm:grid-cols-3", children: [r("div", { className: "space-y-1", children: [r(pe, { className: "text-xs", children: "上架价格" }), r(xt, { "aria-label": "上架价格", value: s.price, minValue: 0, onChange: ($) => f({ price: Number($) || 0 }) })] }), r("div", { className: "space-y-1", children: [r(pe, { className: "text-xs", children: "每批股数（自动）" }), r("div", { className: "flex h-9 items-center rounded-md border bg-muted/30 px-3 text-sm tabular-nums", children: [m === null ? "—" : Te(m), r("span", { className: "ml-1 text-xs text-muted-foreground", children: m === null ? "选择角色后计算" : `股 · 每批 +${m === 1 ? 1 : 2} 固定资产` })] })] }), r("div", { className: "space-y-1", children: [r(pe, { className: "text-xs", children: "单次消耗股数上限" }), r(xt, { "aria-label": "单次消耗股数上限", value: s.maxShares, minValue: 1, onChange: ($) => f({ maxShares: Math.floor(Number($)) || 0 }) })] })] }), r("div", { className: "mt-3 flex items-center gap-2", children: [r(cs, { "aria-label": "校验上架价高于最高买价", checked: s.useMarket, onCheckedChange: ($) => f({ useMarket: $ }) }), r("span", { className: "text-xs text-muted-foreground", children: ["校验上架价高于最高买价", r("span", { className: "ml-2 text-amber-400", children: "关闭后可能立即成交" })] })] })] })] }), r(me, { icon: we, title: "上架计划", bodyClassName: "text-xs", children: [r("div", { className: "grid grid-cols-2 gap-2 sm:grid-cols-4", children: [r(ge, { icon: we, label: "可用活股", value: A(c) }), r(ge, { icon: yt, label: "上架卖单张数", value: A(k.length) }), r(ge, { icon: Aa, label: "上限内消耗批数", value: A(S.length) }), r(ge, { icon: ze, label: "预计增加固定资产", tone: "success", value: A(M) })] }), k.length > 0 && r("div", { className: "mt-2 break-all rounded-lg border border-border/50 bg-muted/20 p-2 text-[11px] tabular-nums", children: ["上架方案：", k.length <= 12 ? k.join(" + ") : `${k.slice(0, 10).join(" + ")} + … + ${k[k.length - 1]}`, r("span", { className: "ml-1 text-muted-foreground", children: ["= ", A(c), " 股 /", " ", k.length, " 张（", P > 0 ? `上限内按 ${m === null ? "—" : Te(m)} 股一批细分，超出的 ${A(P)} 股合并为一张大单冻结` : `全部可用活股按 ${m === null ? "—" : Te(m)} 股一批（含余数单）`, "）"] })] }), r("div", { className: "mt-2 flex items-start gap-x-1 text-muted-foreground", children: [r(Ma, { className: "mt-0.5 size-3 shrink-0" }), r("span", { children: [m === null ? "请选择消耗角色和目标角色。" : s.maxShares < Te(m) ? `请将消耗上限调至至少 ${Te(m)} 股。` : `本次最多消耗 ${A(E)} 股，预计增加 ${A(M)} 点固定资产，以实际结果为准。`, "原有卖单不参与本次操作。"] })] })] }), r("div", { className: "flex flex-row gap-x-2", children: [r(D, { className: "flex-1", disabled: y, onClick: W, children: [y ? r(Ve, { className: "animate-spin" }) : r(Aa, {}), "开始执行"] }), r(D, { className: "flex-1", variant: "secondary", disabled: !y, onClick: T, children: [r(yt, {}), "停止"] })] }), r(me, { icon: Or, title: "执行记录", hint: y ? "执行中" : void 0, children: x.length === 0 ? r(Ce, { icon: Or, title: "暂无记录", hint: "开始执行后会在这里显示日志", className: "border-0" }) : r("div", { className: "flex max-h-40 flex-col gap-1 overflow-y-auto rounded-lg border border-border/50 p-2", children: x.map(($) => r("div", { className: Y("flex flex-row gap-x-2 text-xs", { "text-emerald-400": $.status === "success", "text-red-400": $.status === "failed", "text-muted-foreground": $.status === "info" }), children: [r("span", { className: "shrink-0 opacity-70", children: $.time }), r("span", { className: "min-w-0 break-all", children: $.message })] }, $.id)) }) })] })] }) });
  }
  const Ms = "tinygrail-magic:auto-replenish-lock:v1:", Vr = (e) => `tinygrail-tools:order-actions:${e}`, Qe = (e) => `${e.characterId}-${e.orderId}`;
  function _t(e) {
    const t = JSON.parse(localStorage.getItem(Vr(e)) || "{}");
    if (!t || typeof t != "object" || Array.isArray(t)) throw new Error("无法读取改单记录，请核对委托");
    return t;
  }
  function Qt(e, t, n) {
    const a = _t(e);
    a[t] = { status: n, at: Date.now() }, localStorage.setItem(Vr(e), JSON.stringify(a));
  }
  function $s(e) {
    localStorage.removeItem(Vr(e));
  }
  const jr = async (e, t) => {
    var n;
    const a = `${Ms}${e}`;
    if (navigator.locks) return navigator.locks.request(a, { ifAvailable: !0 }, async (c) => c ? (await t(), !0) : !1);
    const l = ((n = crypto.randomUUID) == null ? void 0 : n.call(crypto)) ?? `${Date.now()}-${Math.random()}`, i = `${a}:lease`, s = Date.now();
    let o;
    try {
      const c = JSON.parse(localStorage.getItem(i) || "null");
      if (c != null && c.expiresAt && c.expiresAt > s) return !1;
      localStorage.setItem(i, JSON.stringify({ owner: l, expiresAt: s + 3e4 }));
      const d = () => {
        var h;
        return ((h = JSON.parse(localStorage.getItem(i) || "null")) == null ? void 0 : h.owner) === l;
      };
      if (await new Promise((h) => window.setTimeout(h, 60)), !d()) return !1;
      o = window.setInterval(() => {
        d() && localStorage.setItem(i, JSON.stringify({ owner: l, expiresAt: Date.now() + 3e4 }));
      }, 1e4);
    } catch {
      return !1;
    }
    try {
      return await t(), !0;
    } finally {
      window.clearInterval(o);
      const c = JSON.parse(localStorage.getItem(i) || "null");
      c?.owner === l && localStorage.removeItem(i);
    }
  };
  async function As(e, t, n, a, l) {
    const i = Qe(t);
    if (!await jr(e, async () => {
      var s;
      if (((s = _t(e)[i]) == null ? void 0 : s.at) >= Date.parse(l)) throw new Error("该委托已处理，请重新统计");
      Qt(e, i, "改单中");
      let o = !1;
      try {
        const c = await ga(t.orderId);
        if (c.State !== 0) throw new Error(c.Message || "撤销原挂单失败");
        o = !0;
        const d = await Lr(t.characterId, n, a, t.type === 1);
        if (d.State !== 0) throw new Error(d.Message || "重新挂单失败");
        Qt(e, i, "已改单");
      } catch (c) {
        Qt(e, i, "待核对");
        const d = c instanceof Error ? c.message : "请求失败";
        throw new Error(o ? `原单已撤销，重挂未确认，请核对委托。${d}` : `原单未确认撤销，未重挂。${d}`);
      }
    })) throw new Error("另一页面正在处理委托，请稍后重试");
  }
  const ja = "tinygrail-tools:order-snapshot";
  function er(e) {
    try {
      const t = localStorage.getItem(ja);
      if (!t) return null;
      const n = JSON.parse(t);
      return !n || !Array.isArray(n.items) || e && n.userId && n.userId !== e || n.orders !== n.items.length || !Number.isFinite(Date.parse(n.time)) || n.items.some((a) => !a || !Number.isSafeInteger(a.orderId) || !Number.isSafeInteger(a.characterId) || typeof a.characterName != "string" || !Number.isSafeInteger(a.amount) || a.amount <= 0 || !Number.isFinite(a.price) || a.price <= 0) ? null : n;
    } catch {
      return null;
    }
  }
  function Es(e, t, n) {
    try {
      const a = { userId: t, scanTime: n, time: (/* @__PURE__ */ new Date()).toISOString(), orders: e.length, items: e };
      localStorage.setItem(ja, JSON.stringify(a));
    } catch {
      throw new Error("无法保存补单基准，请检查浏览器存储并核对委托，勿重复补单");
    }
  }
  function Ls(e, t) {
    const n = /* @__PURE__ */ new Map();
    t.forEach((l) => {
      n.set(`${l.characterId}-${l.orderId}`, l);
    });
    const a = [];
    return e.items.forEach((l) => {
      const i = `${l.characterId}-${l.orderId}`, s = n.get(i);
      if (!s) {
        a.push({ characterId: l.characterId, characterName: l.characterName, level: l.level, orderId: l.orderId, price: l.price, previousAmount: l.amount, currentAmount: 0, filledAmount: l.amount, type: l.type, kind: "full" });
        return;
      }
      s.amount < l.amount && a.push({ characterId: l.characterId, characterName: l.characterName, level: l.level, orderId: l.orderId, price: l.price, previousAmount: l.amount, currentAmount: s.amount, filledAmount: l.amount - s.amount, type: l.type, kind: "partial" });
    }), a;
  }
  function zs(e, t) {
    if (Object.is(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    const n = Object.keys(e), a = Object.keys(t);
    if (n.length !== a.length) return !1;
    for (const l of n) if (!Object.is(e[l], t[l])) return !1;
    return !0;
  }
  function Ps() {
    return (e) => {
      let t;
      const n = /* @__PURE__ */ new Set(), a = () => t, l = (o) => {
        const c = typeof o == "function" ? o(t) : o, d = { ...t, ...c };
        if (Object.is(d, t)) return;
        const h = t;
        t = d, n.forEach((u) => u(t, h));
      }, i = (o) => (n.add(o), () => {
        n.delete(o);
      });
      t = e(l, a, { getState: a, setState: l, subscribe: i });
      const s = (o) => {
        const c = o ?? ((y) => y), d = fe({ has: !1, value: void 0 }), [, h] = N(0), u = fe(c);
        return u.current = c, d.current.has || (d.current = { has: !0, value: u.current(t) }), U(() => i(() => {
          const y = u.current(t);
          zs(y, d.current.value) || (d.current = { has: !0, value: y }, h((p) => p + 1));
        }), []), d.current.value;
      };
      return s.getState = a, s.setState = l, s.subscribe = i, s;
    };
  }
  const Os = "tinygrail-magic:auto-replenish:v1:", Wa = 24 * 60 * 60 * 1e3, Fa = 500, Wr = () => ({ initialized: !1, baselineComplete: !1, globalMaxPrice: 0, replacePrice: 0, replaceShares: 0, characterOverrides: {}, trackedOrders: [], events: [], lastCheckAt: null, lastCheckMessage: "", pausedCharacters: {} }), Ts = { ...Wr(), userId: null, phase: "uninitialized", progress: null }, Ba = (e) => `${Os}${e}`, Fr = (e) => {
    const t = Number(e) || 0;
    return t <= 0 ? 0 : Math.round(t * 100) / 100;
  }, Ds = (e) => typeof crypto < "u" && "randomUUID" in crypto ? `${e}-${crypto.randomUUID()}` : `${e}-${Date.now()}-${Math.random().toString(36).slice(2)}`, Ua = (e) => {
    const t = Date.now() - Wa;
    let n = 0;
    return e.filter((a) => new Date(a.time).getTime() >= t).sort((a, l) => new Date(l.time).getTime() - new Date(a.time).getTime()).filter((a, l) => (a.status === "success" && n++, l < Fa || a.status === "success" && n <= Fa));
  }, Vs = (e, t) => Ua([...t, ...e]), Br = (e) => ({ ...e, id: e.id ?? Ds("event"), time: e.time ?? (/* @__PURE__ */ new Date()).toISOString() }), js = (e) => {
    var t;
    const n = Wr();
    try {
      const a = localStorage.getItem(Ba(e));
      if (!a) return n;
      const { replenishHistory: l, ...i } = JSON.parse(a), s = [...i.events ?? [], ...l ?? []], o = new Map(s.map((c) => [c.id, c]));
      return { ...n, ...i, characterOverrides: Object.fromEntries(Object.entries(i.characterOverrides ?? {}).map(([c, d]) => [c, { skip: d?.skip ?? !1, maxPrice: d?.maxPrice ?? null, replacePrice: d?.replacePrice ?? null, replaceShares: d?.replaceShares ?? null }])), trackedOrders: ((t = er(e)) == null ? void 0 : t.items) ?? [], events: Ua([...o.values()]), pausedCharacters: i.pausedCharacters ?? {} };
    } catch {
      return n;
    }
  }, Q = Ps()((e, t) => ({ ...Ts, hydrateForUser: (n) => {
    if (n === t().userId) return;
    if (n === null) {
      e({ ...Wr(), userId: null, phase: "uninitialized", progress: null });
      return;
    }
    const a = js(n);
    e({ ...a, userId: n, phase: a.initialized ? "paused" : "uninitialized", progress: null });
  }, initializeAndCheck: async (n, a, l, i, s) => {
    const { userId: o } = t();
    if (!o || !s) throw new Error("请先重新统计买单，再建立基线");
    if (!await jr(o, async () => {
      const c = er(o);
      if (!c) {
        const d = _t(o);
        if (i.some((h) => {
          var u;
          return ((u = d[Qe(h)]) == null ? void 0 : u.at) >= Date.parse(s);
        })) throw new Error("挂单已手动修改，请先重新统计");
        tr(o, i, s, e);
      }
      e({ initialized: !0, baselineComplete: !0, trackedOrders: c?.items ?? i, globalMaxPrice: n, replacePrice: Fr(a), replaceShares: Math.floor(l), lastCheckAt: (/* @__PURE__ */ new Date()).toISOString(), lastCheckMessage: "配置已保存，已建立基线，本次未下单。" });
    })) throw new Error("其他页面正在处理委托，请稍后重试");
  }, updateGlobalLimits: (n, a, l) => {
    n <= 0 || e({ globalMaxPrice: n, replacePrice: Fr(a), replaceShares: Math.max(0, Math.floor(l) || 0), lastCheckMessage: "全局配置已更新。" });
  }, setCharacterOverride: (n, a) => {
    e((l) => ({ characterOverrides: { ...l.characterOverrides, [n]: a }, lastCheckMessage: `已更新角色 #${n} 的补单配置。` }));
  }, clearCharacterOverride: (n) => {
    e((a) => {
      const l = { ...a.characterOverrides };
      return delete l[n], { characterOverrides: l, lastCheckMessage: `角色 #${n} 已恢复使用全局配置。` };
    });
  }, resumeCharacter: (n) => {
    e((a) => {
      const l = { ...a.pausedCharacters };
      return delete l[n], { pausedCharacters: l, lastCheckMessage: `角色 #${n} 已恢复，下次补单时生效。` };
    });
  }, replenishFromSnapshot: async (n, a) => {
    const { userId: l, phase: i } = t();
    if (!l || i === "checking") throw new Error("请先登录并等待当前检查完成");
    if (!Number.isFinite(Date.parse(a))) throw new Error("请先重新统计");
    let s = { filled: 0, placed: 0 };
    if (!await jr(l, async () => {
      try {
        s = await Ws(t, e, l, n, a);
      } finally {
        t().phase === "checking" && e({ phase: "paused", progress: null });
      }
    })) throw new Error("另一个页面正在检查或补单，请稍后重新统计");
    return s;
  } }));
  async function Ws(e, t, n, a, l) {
    const i = e(), s = er(n);
    if (s != null && s.scanTime && Date.parse(s.scanTime) >= Date.parse(l)) throw new Error("该次明细已用作补单基准，请先重新统计");
    const o = _t(n);
    if (a.some((g) => {
      var f;
      return ((f = o[Qe(g)]) == null ? void 0 : f.at) >= Date.parse(l);
    })) throw new Error("当前明细含已处理的挂单，请先重新统计");
    if (!s) return tr(n, a, l, t), t({ lastCheckAt: (/* @__PURE__ */ new Date()).toISOString(), lastCheckMessage: "已记录当前明细作为基准，下次统计后点击补单即可自动补充成交的挂单。" }), { filled: 0, placed: 0 };
    if (i.replaceShares <= 0) return t({ lastCheckMessage: "未设置「重挂固定股数」，已暂停：本次不撤单、不补单。" }), { filled: 0, placed: 0 };
    const c = new Set(Object.keys(o).map((g) => Number(g.split("-")[0]))), d = Ls(s, a).filter((g) => !c.has(g.characterId)).sort((g, f) => f.currentAmount - g.currentAmount || g.price - f.price || f.orderId - g.orderId);
    if (d.length === 0) return tr(n, a, l, t), t({ lastCheckAt: (/* @__PURE__ */ new Date()).toISOString(), lastCheckMessage: `与上次明细对比没有成交的挂单（共 ${a.length} 张）。` }), { filled: 0, placed: 0 };
    t({ phase: "checking", progress: { current: 0, total: d.length, label: "根据上次明细补单" }, lastCheckMessage: `发现 ${d.length} 张成交挂单，正在补单…` });
    const h = /* @__PURE__ */ new Set();
    try {
      const g = await Bs(Math.max(Date.now() - Wa, Date.parse(s.scanTime || s.time))), f = /* @__PURE__ */ new Map();
      g.forEach((b) => {
        if (b.RelatedId <= 0 || Ra(b) === "other") return;
        const m = f.get(b.RelatedId);
        (!m || b.Id > m.Id) && f.set(b.RelatedId, b);
      }), f.forEach((b, m) => {
        Ra(b) === "cancelBid" && h.add(m);
      });
    } catch {
      const g = "资金日志读取失败，无法排除主动撤单。本次未补单，请稍后重试。";
      throw t({ lastCheckMessage: g }), new Error(g);
    }
    let u = 0;
    const y = [], p = /* @__PURE__ */ new Set(), x = new Map(a.map((g) => [Qe(g), g])), v = /* @__PURE__ */ new Map();
    for (const g of a) {
      const f = g.characterId, b = v.get(f) ?? /* @__PURE__ */ new Set();
      b.add(g.orderId), v.set(f, b);
    }
    for (const [g, f] of d.entries()) {
      const { characterId: b, characterName: m, orderId: k, type: S, price: M } = f, E = { characterId: b, characterName: m, orderId: k, type: S, price: M, filledAmount: f.filledAmount, originalAmount: f.previousAmount }, P = (C) => {
        y.push(Br({ ...E, kind: "skip", status: "skipped", message: C }));
      };
      if (t({ progress: { current: g + 1, total: d.length, label: `核对 ${he(m)}` } }), f.kind === "full" && h.has(b)) {
        P("检测到主动撤单，不补单。");
        continue;
      }
      const T = Us(i, b);
      if (!T || i.pausedCharacters[b]) {
        P("该角色已剔除或暂停。");
        continue;
      }
      const W = Math.floor(T.replaceShares), $ = T.replacePrice || M;
      if (!Number.isSafeInteger(W) || W <= 0 || !Number.isFinite($) || $ <= 0 || !Number.isFinite(T.maxPrice) || Math.max(M, $) > T.maxPrice || f.currentAmount >= W) {
        P("价格或股数不符合补单配置。");
        continue;
      }
      const O = qa(b, $), z = v.get(b);
      if (p.has(b) || z && (z.size > 1 || !z.has(k))) {
        P("该角色已有其他买单或本轮已处理。");
        continue;
      }
      p.add(b);
      const F = Qe(f);
      let te = !1;
      try {
        const C = await Ur(b), K = C.find((R) => R.Id === k);
        if (f.kind === "full" ? K : !K || K.Amount !== f.currentAmount || K.Price !== M || K.Type !== S) {
          P("原单状态已变化，未撤单或补单。");
          continue;
        }
        const q = (R) => qa(b, R.Price) === O;
        if (C.length > (K ? 1 : 0)) {
          P("实时委托中已有其他买单。");
          continue;
        }
        if (e().userId !== n) throw new Error("账号已切换，已停止补单");
        if (Qt(n, F, "已处理"), K) {
          const R = await ga(k);
          if (R.State !== 0) throw new Error(R.Message || "撤销剩余挂单失败");
          if (te = !0, x.delete(F), (await Ur(b)).length > 0) {
            P("撤单后仍有买单，已停止重挂，请核对。");
            continue;
          }
        }
        if (e().userId !== n) throw new Error("账号已切换，已停止补单");
        const re = await Lr(b, $, W, S === 1);
        if (re.State !== 0) throw new Error(re.Message || "补单失败");
        u++;
        let Se = !1;
        try {
          const R = (await Ur(b)).filter((ue) => q(ue) && ue.Type === S && ue.Amount <= W && !C.some((be) => be.Id === ue.Id));
          if (R.length === 1) {
            const ue = R[0], be = { characterId: b, characterName: m, level: f.level, orderId: ue.Id, price: ue.Price, amount: ue.Amount, type: S };
            x.set(Qe(be), be), Se = !0;
          }
        } catch {
        }
        y.push(Br({ ...E, price: $, kind: te ? "replace" : "fill", status: "success", message: `已补挂 ${W} 股。${Se ? "" : "新单号尚未确认，请核对委托。"}` }));
      } catch (C) {
        const K = C instanceof Error ? C.message : "补单失败";
        y.push(Br({ ...E, kind: "error", status: "failed", message: `${te ? "已撤销原单。" : ""}${K}，请核对委托，不自动重试。` }));
      }
    }
    tr(n, Array.from(x.values()), l, t);
    const _ = y.filter((g) => g.status === "failed").length;
    return t((g) => ({ phase: "paused", progress: null, events: Vs(g.events, y), lastCheckAt: (/* @__PURE__ */ new Date()).toISOString(), lastCheckMessage: `明细变化 ${d.length} 张，补挂 ${u} 张，跳过 ${d.length - u - _} 张，异常 ${_} 张。` })), { filled: d.length, placed: u };
  }
  const Fs = ["initialized", "baselineComplete", "globalMaxPrice", "replacePrice", "replaceShares", "characterOverrides", "trackedOrders", "events", "lastCheckAt", "lastCheckMessage", "pausedCharacters"];
  let et = null, Nt = null;
  const Ha = () => {
    et !== null && (window.clearTimeout(et), et = null), Nt && (localStorage.setItem(Nt.key, Nt.value), Nt = null);
  };
  Q.subscribe((e, t) => {
    !e.userId || e.userId !== t.userId || !Fs.some((n) => e[n] !== t[n]) || (Nt = { key: Ba(e.userId), value: JSON.stringify(e) }, et !== null && window.clearTimeout(et), et = window.setTimeout(Ha, 150));
  }), window.addEventListener("beforeunload", Ha);
  const Bs = async (e) => {
    const t = [];
    let n = 1;
    for (; n <= 20; ) {
      const a = await Zi(n, 100);
      if (a.State !== 0) throw new Error(a.Message || "获取最近资金明细失败");
      const l = a.Value.Items;
      if (l.length === 0) break;
      t.push(...l.filter((s) => new Date(s.LogTime).getTime() >= e));
      const i = Math.min(...l.map((s) => new Date(s.LogTime).getTime()));
      if (l.length < 100 || i < e) break;
      n++;
    }
    return t.sort((a, l) => a.Id - l.Id);
  }, Us = (e, t) => {
    const n = e.characterOverrides[t];
    return n != null && n.skip ? null : { maxPrice: n?.maxPrice ?? e.globalMaxPrice, replacePrice: Fr(n?.replacePrice ?? e.replacePrice), replaceShares: n?.replaceShares ?? e.replaceShares };
  };
  function qa(e, t) {
    return `${e}:${Math.round(t * 100)}`;
  }
  async function Ur(e) {
    var t;
    const n = await bt(e);
    if (n.State !== 0 || !Array.isArray((t = n.Value) == null ? void 0 : t.Bids)) throw new Error(n.Message || "无法核对实时委托");
    const a = n.Value.Bids;
    if (a.some((l) => !Number.isSafeInteger(l.Id) || l.Id <= 0 || !Number.isSafeInteger(l.Amount) || l.Amount < 0)) throw new Error("实时委托数据异常，停止补单");
    return a.filter((l) => l.Amount > 0);
  }
  function tr(e, t, n, a) {
    Es(t, e, n), $s(e), a({ trackedOrders: t, baselineComplete: !0 });
  }
  const Ra = (e) => {
    const t = he(e.Description || "").split("(")[0].trim();
    return t.includes("取消") ? t.includes("买入") ? "cancelBid" : "other" : t.includes("买入成交") ? "activeBuy" : t.includes("买入委托") ? "passiveFill" : "other";
  }, Ja = (e) => "tinygrail-tools:scan:v1:" + (e ? "temple:" + e : "market");
  async function Ga(e, t) {
    return globalThis.indexedDB ? new Promise((n, a) => {
      const l = indexedDB.open("tinygrail-tools-scans", 1);
      l.onupgradeneeded = () => l.result.createObjectStore("results"), l.onerror = () => a(l.error), l.onsuccess = () => {
        const i = l.result;
        try {
          const s = i.transaction("results", t ? "readwrite" : "readonly"), o = s.objectStore("results"), c = t ? void 0 : o.get(e);
          t && o.put(t, e), s.oncomplete = () => n(c?.result), s.onabort = () => a(s.error);
        } catch (s) {
          a(s);
        } finally {
          i.close();
        }
      };
    }) : (t && localStorage.setItem(e, JSON.stringify(t)), t ?? JSON.parse(localStorage.getItem(e) ?? "null"));
  }
  async function Ya(e) {
    await Ga(Ja("owner" in e ? e.owner : void 0), e);
  }
  async function Za(e) {
    try {
      const t = await Ga(Ja(e));
      if (!t || !Number.isFinite(t.at) || !Array.isArray(t.rows)) return;
      const n = (a) => Number.isSafeInteger(a.characterId) && typeof a.name == "string" && Number.isFinite(a.level);
      if ("owner" in t) {
        if (e && t.owner === e && t.userName && Array.isArray(t.ignored) && [...t.rows, ...t.ignored].every((a) => n(a) && Number.isFinite(a.capacity) && Number.isFinite(a.assets) && (a.available === null || Number.isFinite(a.available)))) return t;
      } else if (e === void 0 && t.minimum > 0 && Number.isFinite(t.marketSize) && t.rows.every((a) => n(a) && a.price >= t.minimum && a.current >= t.minimum && Number.isFinite(a.total) && Number.isFinite(a.shares))) return t;
    } catch {
    }
  }
  function rr(e, t = !1) {
    const n = (t ? "查询已中断，小圣杯已限流" : "查询已中断") + (e ? "，已保留上一次结果" : "，未保存不完整的结果");
    return se.info(n), n;
  }
  function nr(e, t) {
    const n = fe(null), [a, l] = N(null), [i, s] = N("");
    function o(h) {
      if (!n.current) return n.current = new AbortController(), s(""), l(h), n.current.signal;
    }
    function c(h) {
      var u;
      ((u = n.current) == null ? void 0 : u.signal) === h && (n.current = null, l(null));
    }
    function d() {
      const h = n.current;
      h && (c(h.signal), h.abort(), s(rr(t)));
    }
    return U(() => {
      e || d();
    }, [e]), { progress: a, setProgress: l, notice: i, setNotice: s, start: o, finish: c, interrupt: d };
  }
  function kt({ message: e }) {
    return e ? r("p", { role: "status", className: "rounded-lg border border-amber-400/30 bg-amber-500/10 p-2 text-xs text-amber-300", children: e }) : null;
  }
  function ar({ className: e, value: t, max: n = 100, rootColor: a = "bg-primary/20", indicatorColor: l = "bg-primary", ...i }) {
    const s = Math.min(100, Math.max(0, n > 0 ? (t || 0) / n * 100 : 0));
    return r("div", { role: "progressbar", "aria-valuenow": t ?? 0, "aria-valuemin": 0, "aria-valuemax": n, "data-slot": "progress", className: Y("bg-primary/20 relative h-2 w-full overflow-hidden rounded-full", a, e), ...i, children: r("div", { "data-slot": "progress-indicator", className: Y("h-full w-full flex-1 transition-all", l), style: { transform: `translateX(-${100 - s}%)` } }) });
  }
  const It = (e) => {
    const t = e > 0 ? 1e3 / e : 0;
    let n = 0;
    return async () => {
      if (!t) return;
      const a = Date.now(), l = Math.max(a, n);
      n = l + t;
      const i = l - a;
      i > 0 && await new Promise((s) => setTimeout(s, i));
    };
  }, Ka = 24, Xa = 12;
  async function Qa(e, t, n, a) {
    const l = It(Ka);
    let i = 0, s = !1;
    async function o() {
      for (; !t.aborted && !s && i < e; ) {
        const c = i++;
        if (await l(), t.aborted || s) return;
        let d = !0;
        try {
          await n(c);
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
    return await Promise.all(Array.from({ length: Math.min(Xa, e) }, o)), t.throwIfAborted(), s;
  }
  async function lr(e) {
    var t;
    const n = await Jt(void 0, e);
    if (n.State !== 0 || !((t = n.Value) != null && t.Name) || !n.Value.Id) throw new Error(n.Message || "请先登录小圣杯");
    return n.Value;
  }
  async function Hr(e, t, n) {
    const a = await pa(encodeURIComponent(e), t, 50, void 0, n), l = a.Value;
    if (a.State !== 0 || !Array.isArray(l?.Items) || !Number.isSafeInteger(l.TotalPages) || l.TotalPages < 0 || !Number.isSafeInteger(l.TotalItems) || l.TotalItems < 0 || l.TotalPages > l.TotalItems + 1 || l.CurrentPage !== t) throw new Error(a.Message || "读取我的圣殿失败，请重试");
    return l;
  }
  async function el(e, t) {
    e.throwIfAborted();
    const n = await lr(e), a = /* @__PURE__ */ new Map(), l = await Hr(n.Name, 1, e);
    e.throwIfAborted();
    const { TotalPages: i, TotalItems: s } = l, o = [l];
    let c = 2, d = 1, h = !1;
    t(1, Math.max(1, i));
    const u = It(16);
    async function y() {
      for (; !h && c <= i; ) {
        const p = c++;
        if (await u(), h) return;
        e.throwIfAborted();
        try {
          const x = await Hr(n.Name, p, e);
          if (h) return;
          if (e.throwIfAborted(), x.TotalPages !== i || x.TotalItems !== s) throw new Error("圣殿列表有变，请重试");
          o[p - 1] = x, t(++d, i);
        } catch (x) {
          throw h = !0, x;
        }
      }
    }
    await Promise.all(Array.from({ length: Math.min(4, i - 1) }, y)), e.throwIfAborted();
    for (const [p, x] of o.entries()) {
      const v = p + 1;
      for (const _ of x.Items) {
        const g = _.CharacterId;
        if (_.UserId !== n.Id || !Number.isSafeInteger(g) || g <= 0 || a.has(g)) throw new Error("圣殿归属异常或分页重复，请重新查询");
        a.set(g, { temple: _, page: v });
      }
    }
    if (e.throwIfAborted(), a.size !== s) throw new Error("圣殿列表不完整，请重试");
    return { owner: n.Id, userName: n.Name, temples: a };
  }
  const xe = (e) => typeof e == "number" && Number.isFinite(e) && e > 0, tl = (e) => xe(e.current) && e.price < e.current;
  function Hs(e) {
    const t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set();
    for (const { characterId: a } of e) t.has(a) && n.add(a), t.add(a);
    return n;
  }
  function rl(e) {
    const t = /* @__PURE__ */ new Map();
    for (const n of e) {
      if (!xe(n.Price) || !Number.isSafeInteger(n.Amount) || n.Amount <= 0) continue;
      const a = `${n.Price}:${n.Type ?? 0}`, l = t.get(a);
      l ? l.Amount += n.Amount : t.set(a, { ...n });
    }
    return t;
  }
  function nl(e, t, n) {
    const a = rl(t);
    return Array.from(rl(e), ([l, i]) => {
      var s;
      return { ...i, mine: ((s = a.get(l)) == null ? void 0 : s.Amount) ?? 0 };
    }).sort((l, i) => n * (l.Price - i.Price));
  }
  async function al(e) {
    var t, n, a, l;
    const [i, s] = await Promise.all([Gt(e), bt(e).catch(() => null)]);
    if (i.State !== 0 || !Array.isArray((t = i.Value) == null ? void 0 : t.Bids) || !Array.isArray((n = i.Value) == null ? void 0 : n.Asks)) throw new Error(i.Message || "读取买卖单失败");
    const o = s?.State === 0 && Array.isArray((a = s.Value) == null ? void 0 : a.Bids) && Array.isArray((l = s.Value) == null ? void 0 : l.Asks) ? s.Value : null;
    return { bids: nl(i.Value.Bids, o?.Bids ?? [], -1), asks: nl(i.Value.Asks, o?.Asks ?? [], 1), personalLoaded: o !== null };
  }
  const tt = (e) => Number.isSafeInteger(e) && e >= 0, qr = [500, 2500, 12500];
  function ll(e, t, n, a = 0) {
    if (t <= 0 || t >= n) return null;
    const l = Math.ceil(Math.max(0, t - e) / 2), i = n - t;
    return { goal: n, restore: l, upgrade: i, missing: a === null ? null : Math.max(0, l + i - a) };
  }
  function qs(e, t) {
    return e.flatMap((n) => {
      const a = ll(n.assets, n.capacity, t, n.available);
      return a ? [{ ...n, ...a }] : [];
    });
  }
  function Rs(e) {
    let t = null, n = 0, a = 0;
    for (const l of e) {
      if (!tt(l.Amount) || !Number.isFinite(l.Price) || l.Price < 0) throw new Error("卖单数据异常");
      if (l.Amount) {
        if (!xe(l.Price)) {
          a += l.Amount;
          continue;
        }
        n += l.Amount, t = t === null ? l.Price : Math.min(t, l.Price);
      }
    }
    return { lowest: t, shares: n, unpriced: a };
  }
  const rt = ["mine", "valhalla", "gensokyo", "asks"];
  async function il(e, t, n, a, l) {
    var i;
    if (t === "asks") {
      const d = await Gt(e.characterId, l);
      if (d.State !== 0 || !Array.isArray((i = d.Value) == null ? void 0 : i.Asks)) throw new Error("卖单读取失败");
      Object.assign(e, Rs(d.Value.Asks));
      return;
    }
    const s = t === "mine" ? encodeURIComponent(a) : t === "valhalla" ? "tinygrail" : "blueleaf", o = await qi(e.characterId, s, l), c = o.Value;
    if (o.State !== 0 || c?.CharacterId !== e.characterId || !tt(c.Amount)) throw new Error("持股读取失败");
    if (t === "mine") {
      if (c.UserId !== n || !tt(c.Total) || c.Total < c.Amount) throw new Error("无法确认我的持股");
      e.held = c.Total, e.available = c.Amount;
    } else e[t] = c.Amount;
  }
  const sl = (e) => `tinygrail-magic:temple-ignored:${e}`;
  function ol(e) {
    const t = JSON.parse(localStorage.getItem(sl(e)) ?? "[]");
    if (!Array.isArray(t) || !t.every((n) => Number.isSafeInteger(n) && n > 0)) throw new Error("忽略名单格式异常");
    return new Set(t);
  }
  function cl(e, t, n) {
    try {
      const a = ol(e);
      n ? a.add(t) : a.delete(t), localStorage.setItem(sl(e), JSON.stringify([...a]));
    } catch {
      throw new Error("无法保存忽略名单，请检查浏览器本地存储");
    }
  }
  async function Rr(e, t, n, a, l) {
    const i = [], s = e.map((d, h) => {
      const u = i.length;
      return rt.forEach((y, p) => {
        d[y === "mine" ? "held" : y === "asks" ? "shares" : y] === null && i.push(h * rt.length + p);
      }), i.length - u;
    }), o = s.filter(Boolean).length;
    let c = 0;
    return l?.("market", 0, o), Qa(i.length, a, (d) => {
      const h = i[d], u = e[Math.floor(h / rt.length)];
      return il(u, rt[h % rt.length], t, n, a);
    }, (d) => {
      --s[Math.floor(i[d] / rt.length)] === 0 && l?.("market", ++c, o);
    });
  }
  async function Js(e, t) {
    const { owner: n, userName: a, temples: l } = await el(e, (h, u) => t("temples", h, u));
    let i = /* @__PURE__ */ new Set(), s = !1;
    try {
      i = ol(n);
    } catch {
      s = !0;
    }
    const o = [], c = [];
    for (const { temple: h } of l.values()) {
      if (!tt(h.Assets) || !tt(h.Sacrifices) || !tt(h.CharacterLevel)) throw new Error("圣殿资产或角色等级异常，请重新查询");
      ll(h.Assets, h.Sacrifices, qr[2]) && (i.has(h.CharacterId) ? c : o).push({ characterId: h.CharacterId, name: h.CharacterName || h.Name || "#" + h.CharacterId, level: h.CharacterLevel, assets: h.Assets, capacity: h.Sacrifices, held: null, available: null, valhalla: null, gensokyo: null, lowest: null, shares: null, unpriced: 0 });
    }
    const d = await Rr(o, n, a, e, t);
    return { owner: n, userName: a, rows: o, ignored: c, ignoreUnavailable: s, partial: Ct(o), limited: d, at: Date.now(), checked: l.size };
  }
  function Ct(e) {
    return e.filter((t) => t.held === null || t.valhalla === null || t.gensokyo === null || t.shares === null).length;
  }
  async function Gs(e, t, n) {
    t.throwIfAborted();
    const a = await lr(t);
    if (a.Id !== e.owner) throw new Error("账号已切换，请重新查询");
    const l = e.rows.map((s) => ({ ...s })), i = await Rr(l, a.Id, a.Name, t, n);
    return t.throwIfAborted(), { ...e, userName: a.Name, rows: l, limited: i, partial: Ct(l) };
  }
  function Ys(e, t) {
    const n = e.rows.find((l) => l.characterId === t);
    if (!n) return e;
    cl(e.owner, t, !0);
    const a = e.rows.filter((l) => l !== n);
    return { ...e, rows: a, ignored: [n, ...e.ignored], partial: Ct(a) };
  }
  async function Zs(e, t, n) {
    const a = e.ignored.find((o) => o.characterId === t);
    if (!a) return e;
    const l = { ...a, held: null, available: null, valhalla: null, gensokyo: null, lowest: null, shares: null, unpriced: 0 }, i = await Rr([l], e.owner, e.userName, n);
    if (n.throwIfAborted(), i) throw new Error("小圣杯已限流，请稍后再恢复");
    cl(e.owner, t, !1);
    const s = [...e.rows, l];
    return { ...e, rows: s, ignored: e.ignored.filter((o) => o !== a), partial: Ct(s) };
  }
  async function Ks(e, t) {
    const n = e.rows.find((i) => i.characterId === t);
    if (!n) return e;
    const a = { ...n, held: null, available: null };
    try {
      await il(a, "mine", e.owner, e.userName);
    } catch {
    }
    const l = e.rows.map((i) => i === n ? a : i);
    return { ...e, rows: l, partial: Ct(l) };
  }
  function Xs(e, t, n, a) {
    const l = t.trim().toLowerCase();
    return e.filter((i) => i.name.toLowerCase().includes(l) || String(i.characterId).includes(l)).sort((i, s) => {
      const o = i[n], c = s[n];
      if (o === null || c === null) return +(o === null) - +(c === null);
      const d = typeof o == "string" ? o.localeCompare(String(c), "zh-CN") : o - Number(c);
      return (a ? -d : d) || i.characterId - s.characterId;
    });
  }
  function Qs({ state: e }) {
    if (!e) return null;
    const t = e.y < 44;
    return r("div", { className: `pointer-events-none absolute z-50 -translate-x-1/2 whitespace-nowrap rounded-md border bg-popover px-2 py-1 text-[11px] leading-snug text-popover-foreground shadow-md ${t ? "" : "-translate-y-full"}`, style: { left: e.x, top: t ? e.y + 14 : e.y - 6 }, children: e.lines.map((n, a) => r("div", { className: a === 0 ? "font-medium" : "text-muted-foreground", children: n }, a)) });
  }
  function eo(e) {
    const [t, n] = N(320);
    return U(() => {
      const a = e.current;
      if (!a) return;
      const l = () => {
        const s = a.clientWidth;
        s > 0 && n(s);
      };
      if (l(), typeof ResizeObserver > "u") return;
      const i = new ResizeObserver(l);
      return i.observe(a), () => i.disconnect();
    }, [e]), t;
  }
  const nt = (e) => Number.isInteger(e) ? e.toLocaleString() : e.toFixed(2);
  function Jr({ slices: e, size: t = 132, thickness: n = 18, centerLabel: a, centerValue: l, formatValue: i, unit: s = "", selectedIndex: o = null, onSelect: c }) {
    const d = e.reduce((b, m) => b + m.value, 0), h = (t - n - 8) / 2, u = 2 * Math.PI * h, [y, p] = N(null), x = y ?? o, v = x === null ? void 0 : e[x], _ = (b) => d ? `${(100 * b / d).toFixed(1)}%` : "0%", g = (b) => c?.(o === b ? null : b);
    let f = 0;
    return r("div", { className: "tg-distribution", onMouseLeave: () => p(null), children: [r("div", { className: "relative", style: { width: t, height: t }, children: [r("svg", { width: t, height: t, className: "-rotate-90", "aria-hidden": "true", children: d > 0 && e.map((b, m) => {
      const k = b.value / d * u, S = e.length > 1 ? Math.min(2.5, k * 0.18) : 0, M = f;
      return f += k, r("circle", { cx: t / 2, cy: t / 2, r: h, fill: "none", stroke: b.color, strokeWidth: x === m ? n + 5 : n, strokeDasharray: `${k - S} ${u - k + S}`, strokeDashoffset: -M, opacity: x === null || x === m ? 1 : 0.35, className: "cursor-pointer transition-all", onMouseEnter: () => p(m), onMouseLeave: () => p(null), onClick: () => g(m) }, b.label);
    }) }), r("div", { className: "tg-ring-caption", children: [r("strong", { children: v ? v.label : l }), r("span", { children: v ? _(v.value) : a })] })] }), r("div", { className: "tg-legend", children: e.map((b, m) => r("button", { type: "button", "aria-pressed": o === m, title: `${b.label} · ${b.value} ${s} · ${_(b.value)}`, onMouseEnter: () => p(m), onMouseLeave: () => p(null), onFocus: () => p(m), onBlur: () => p(null), onClick: () => g(m), children: [r("i", { style: { background: b.color } }), r("span", { children: b.label }), r("strong", { children: i ? i(b.value) : nt(b.value) }), r("span", { children: _(b.value) })] }, b.label)) })] });
  }
  const ir = (e) => e === 0 ? "ST3" : `Lv.${e}`, dl = 12, St = (e) => e === void 0 ? void 0 : Math.min(e, dl), We = (e) => e >= dl ? "Lv.12+" : ir(e);
  function Gr(e) {
    const t = /* @__PURE__ */ new Map();
    for (const n of e) {
      const a = St(n?.level);
      a === void 0 || !Number.isInteger(a) || a < 0 || !(n.count > 0) || t.set(a, (t.get(a) ?? 0) + n.count);
    }
    return Array.from(t, ([n, a]) => ({ level: n, count: a })).sort((n, a) => a.level - n.level);
  }
  const sr = (e) => ["#d2d2d2", "#45d216", "#70bbff", "#ffdc51", "#ff9800", "#d965ff", "#ff5555", "#e9ea54", "#4293e4", "#ffb851"][e] ?? (e >= 10 ? "#ffc107" : "#d2d2d2");
  function or({ level: e }) {
    return e === void 0 ? r("small", { className: "tg-level tg-level-unknown", title: "尚未读取等级", children: "—" }) : r("small", { className: "tg-level", style: { backgroundColor: sr(e) }, children: ir(e) });
  }
  const Yr = (e) => {
    if (!Number.isFinite(e) || e <= 0) return 1;
    const t = 10 ** Math.floor(Math.log10(e)), n = e / t;
    return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10) * t;
  }, to = (e, t, n = 5) => {
    let a = e, l = t;
    (!Number.isFinite(a) || !Number.isFinite(l)) && (a = 0, l = 1), l <= a && (l = a + 1);
    const i = Yr((l - a) / Math.max(1, n - 1)), s = Math.floor(a / i) * i, o = Math.ceil(l / i) * i, c = [];
    for (let d = 0; s + i * d <= o + i * 1e-6; d++) {
      const h = s + i * d;
      c.push(Math.round(h * 1e6) / 1e6);
    }
    return { lower: s, upper: o, step: i, ticks: c };
  };
  function ro(e) {
    const t = e.length ? Math.min(...e) : 0, n = e.length ? Math.max(...e) : 0, a = Math.max(n - t, n * 2e-3, 1), l = Math.max(1, Math.ceil(Yr(a / 2))), i = t > 1 ? Math.max(1, Math.floor(Yr(t / 4))) : 0, s = Math.max(i, (Math.floor(t / l) - 1) * l), o = (Math.ceil(n / l) + 2) * l, c = [s];
    for (let d = Math.ceil((s + l / 2) / l) * l; d <= o; d += l) c.push(d);
    return { lower: s, upper: o, ticks: c };
  }
  function Zr({ values: e, barValues: t, comparison: n, labels: a, height: l = 190, lineColor: i = "#f59e0b", barColor: s = "#3b82f6", lineLabel: o = "折线", barLabel: c = "柱状", formatValue: d, barFormatValue: h, formatTick: u, barFormatTick: y, emptyText: p = "暂无走势数据" }) {
    const x = fe(null), v = eo(x), [_, g] = N(null), f = { left: 62, right: 58, top: 12, bottom: 18 }, b = Math.max(10, v - f.left - f.right), m = Math.max(10, l - f.top - f.bottom), k = f.top + m;
    if (e.length === 0) return r("div", { ref: x, className: "flex items-center justify-center text-xs text-muted-foreground", style: { height: l }, children: p });
    const S = n?.values.filter((L) => L !== void 0 && Number.isFinite(L)) ?? [], M = Math.min(...e, ...S), E = Math.max(...e, ...S), P = Math.max((E - M) * 0.3, Math.abs(E) * 0.01, 1), T = to(Math.max(0, M - P), E + P, 5), W = ro(t), $ = W.upper - W.lower, O = e.length, z = b / Math.max(1, O), F = Math.max(1.5, Math.min(20, z * 0.5)), te = (L) => f.left + (O === 1 ? b / 2 : L / (O - 1) * b), C = (L) => f.top + m - (L - T.lower) / (T.upper - T.lower) * m, K = (L) => k - (L - W.lower) / $ * m, q = e.map((L, G) => ({ x: te(G), y: C(L), value: L })), re = n?.values.map((L, G) => L === void 0 ? null : { x: te(G), y: C(L) }) ?? [], Se = re.map((L, G) => L ? `${re[G - 1] ? "L" : "M"} ${L.x} ${L.y}` : "").join(" "), R = q.map((L, G) => `${G === 0 ? "M" : "L"} ${L.x} ${L.y}`).join(" "), ue = q.length > 1 ? `${R} L ${q[q.length - 1].x} ${k} L ${q[0].x} ${k} Z` : "", be = { fontSize: 9 }, at = u ?? d ?? ((L) => nt(L)), I = y ?? h ?? ((L) => nt(L)), J = t.slice(0, O).map((L, G) => {
      const Ne = te(G), Ue = Math.max(L > 0 ? 1.5 : 0, k - K(L));
      return { key: G, x: Ne - F / 2, y: k - Ue, width: F, height: Ue, centerX: Ne, value: L };
    }), ee = (L) => {
      const G = L.currentTarget.getBoundingClientRect(), Ne = L.clientX - G.left;
      let Ue = 0, At = Number.POSITIVE_INFINITY;
      q.forEach((lt, cn) => {
        const it = Math.abs(lt.x - Ne);
        it < At && (At = it, Ue = cn);
      }), g((lt) => lt === Ue ? lt : Ue);
    }, B = _ !== null ? q[_] : void 0, Me = _ ?? -1, ur = t[Me] ?? 0, Pe = n?.values[Me];
    return r("div", { ref: x, className: "relative w-full", children: [r("svg", { width: v, height: l, style: { display: "block" }, onMouseMove: ee, onMouseLeave: () => g(null), children: [T.ticks.map((L, G) => {
      const Ne = C(L);
      return r("g", { children: [r("line", { x1: f.left, y1: Ne, x2: v - f.right, y2: Ne, stroke: "currentColor", className: "text-border", strokeWidth: 1, strokeDasharray: G === 0 ? void 0 : "3 3", opacity: 0.6 }), r("text", { x: f.left - 6, y: Ne + 3, textAnchor: "end", fill: "currentColor", className: "text-muted-foreground", style: be, children: at(L) })] }, `line-tick-${G}`);
    }), W.ticks.map((L, G) => {
      const Ne = K(L);
      return r("text", { x: v - f.right + 6, y: Ne + 3, textAnchor: "start", fill: s, opacity: 0.85, style: be, children: I(L) }, `bar-tick-${G}`);
    }), J.map((L) => r("rect", { x: L.x, y: L.y, width: L.width, height: L.height, rx: Math.min(2, L.width / 2), fill: s, opacity: _ === null || _ === L.key ? 0.62 : 0.2, className: "transition-opacity" }, `bar-${L.key}`)), ue && r("path", { d: ue, fill: i, opacity: 0.1 }), q.length > 1 && r("path", { d: R, fill: "none", stroke: i, strokeWidth: 2, strokeLinejoin: "round", strokeLinecap: "round" }), n && r("g", { fill: n.color, children: [r("path", { d: Se, fill: "none", stroke: n.color, strokeWidth: 2, strokeDasharray: "5 3" }), re.map((L, G) => L && r("circle", { cx: L.x, cy: L.y, r: _ === G ? 4 : O > 20 ? 1.6 : 2.8 }, G))] }), B && r("line", { x1: B.x, y1: f.top, x2: B.x, y2: k, stroke: "currentColor", className: "text-muted-foreground", strokeWidth: 1, strokeDasharray: "3 3", opacity: 0.7 }), q.map((L, G) => r("circle", { cx: L.x, cy: L.y, r: _ === G ? 4 : q.length > 20 ? 1.6 : 2.6, fill: i, stroke: _ === G ? "currentColor" : "none", className: _ === G ? "text-foreground" : void 0, strokeWidth: _ === G ? 1.5 : 0 }, `point-${G}`)), a && a.length > 0 && r(Z, { children: [r("text", { x: O === 1 ? te(0) : f.left, textAnchor: O === 1 ? "middle" : "start", y: l - 4, fill: "currentColor", className: "text-muted-foreground", style: be, children: a[0] }), O > 1 && r("text", { x: v - f.right, y: l - 4, textAnchor: "end", fill: "currentColor", className: "text-muted-foreground", style: be, children: a[a.length - 1] })] })] }), r("div", { className: "mt-1 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[10px] text-muted-foreground", children: [r("span", { className: "flex items-center gap-1", children: [r("span", { className: "inline-block h-0.5 w-3 rounded-full", style: { background: i } }), o] }), n && r("span", { className: "flex items-center gap-1", children: [r("span", { style: { width: 13, borderTop: `2px dashed ${n.color}` } }), n.label] }), r("span", { className: "flex items-center gap-1", children: [r("span", { className: "inline-block size-2 rounded-sm", style: { background: s } }), c] })] }), r(Qs, { state: B ? { x: B.x, y: B.y, lines: [a?.[_] ?? `#${_ + 1}`, `${o}：${d ? d(B.value) : nt(B.value)}`, ...n ? [`${n.label}：${Pe === void 0 ? "—" : (d ?? nt)(Pe)}`] : [], `${c}：${h ? h(ur) : nt(ur)}`] } : null })] });
  }
  function Kr({ characterId: e, name: t, level: n, expanded: a, onToggle: l, detail: i = "买卖单" }) {
    const s = `在新标签页打开 ${t} 的 Bangumi 角色页`;
    return r("div", { className: "flex min-w-0 items-center gap-1", children: [r("button", { type: "button", className: "tg-book-toggle", "aria-expanded": a, title: `${ir(n)} · 单击展开或收起${i}`, onClick: l, children: [a ? r(Le, { className: "size-3" }) : r(Ee, { className: "size-3" }), r("span", { className: "truncate", children: t }), r(or, { level: n })] }), Number.isSafeInteger(e) && e > 0 && r("a", { className: "tg-character-link", href: `https://bangumi.tv/character/${e}`, target: "_blank", rel: "noopener noreferrer", title: s, "aria-label": s, children: r(vs, { className: "size-3.5", "aria-hidden": "true" }) })] });
  }
  function ul({ title: e, rows: t }) {
    const n = t.reduce((a, l) => Math.max(a, l.Amount), 1);
    return r("div", { className: "tg-side", children: [r("div", { className: "tg-side-head", children: [r("strong", { children: [e, " · ", t.length] }), r("span", { children: "股数" })] }), !t.length && r("p", { className: "p-3 text-center text-muted-foreground", children: ["暂无", e] }), t.map((a, l) => r("div", { className: "tg-quote", "data-mine": a.mine > 0, children: [r("i", { style: { width: `${a.Amount / n * 100}%` } }), r("span", { children: ["₵", X(a.Price), a.Type === 1 ? " · 冰山" : ""] }), r("span", { className: "text-right", children: [a.mine > 0 && r("b", { className: "tg-mine", title: "我的委托股数", children: ["我 ", A(a.mine)] }), A(a.Amount)] })] }, l))] });
  }
  function hl({ characterId: e }) {
    const [t, n] = N(0), [a, l] = N(null), [i, s] = N("");
    return U(() => {
      let o = !0;
      return l(null), s(""), al(e).then((c) => {
        o && l(c);
      }).catch((c) => {
        o && s(c instanceof Error ? c.message : "读取失败");
      }), () => {
        o = !1;
      };
    }, [e, t]), r("div", { className: "tg-book", children: [r("div", { className: "tg-book-tabs", children: [r("strong", { children: "市场盘口" }), a && r("span", { className: "tg-mine", children: a.personalLoaded ? "◆ 我的委托" : "个人委托读取失败，请刷新" }), r("button", { type: "button", className: "ml-auto flex items-center gap-1", disabled: !a && !i, onClick: () => n((o) => o + 1), children: [r(Ke, { className: "size-3" }), "刷新"] })] }), a ? r("div", { className: "grid grid-cols-2 gap-2", children: [r(ul, { title: "买单", rows: a.bids }), r(ul, { title: "卖单", rows: a.asks })] }) : r("div", { role: "status", className: "py-3 text-center", children: i || "正在读取买卖单…" })] });
  }
  function ve(e) {
    const t = new Date(Date.parse(e) + 288e5);
    return t.setUTCDate(t.getUTCDate() - t.getUTCDay()), t.toISOString().slice(0, 10);
  }
  function Xr(e) {
    const t = /* @__PURE__ */ new Map();
    for (const n of e) {
      if (!n || typeof n.time != "string" || !Number.isFinite(Date.parse(n.time))) continue;
      const a = ve(n.time), l = t.get(a);
      (!l || Date.parse(n.time) > Date.parse(l.time)) && t.set(a, n);
    }
    return [...t.values()].sort((n, a) => Date.parse(a.time) - Date.parse(n.time));
  }
  async function no(e) {
    const t = [];
    let n = 1, a = 1, l = 0;
    do {
      const c = await Ki(n, 50, e);
      if (e != null && e.aborted) return null;
      if (c.State !== 0) throw new Error(c.Message ?? "获取拍卖记录失败");
      const { TotalPages: d, Items: h, TotalItems: u } = c.Value;
      if (n === 1 && (l = u), !Number.isInteger(d) || d < 0 || !Number.isSafeInteger(l) || d > l + 1 || u !== l || n > 1 && (d !== a || !h.length)) throw new Error("竞拍分页数据不完整，请重新测算");
      if (t.push(...h), t.length > l) throw new Error("竞拍记录数量异常，请重新测算");
      a = Math.max(1, c.Value.TotalPages), n++;
    } while (n <= a);
    if (e != null && e.aborted) return null;
    if (t.length !== l) throw new Error("竞拍记录不完整，已保留上次结果");
    const i = /* @__PURE__ */ new Map();
    t.forEach((c) => {
      if (c.State !== 0 || c.Type <= 0) return;
      if (!Number.isSafeInteger(c.CharacterId) || c.CharacterId <= 0 || !Number.isSafeInteger(c.Type) || !Number.isFinite(c.Price) || c.Price <= 0) throw new Error("竞拍价格或数量异常，已保留上次结果");
      const d = i.get(c.CharacterId);
      (!d || c.Id > d.Id) && i.set(c.CharacterId, c);
    });
    const s = Array.from(i.values()).map((c) => ({ key: `${c.CharacterId}-${c.Id}`, characterId: c.CharacterId, auctionId: c.Id, quantity: Number.isSafeInteger(c.Amount) && c.Amount > 0 ? c.Amount : void 0, level: Je(c.Level) ? c.Level : void 0, characterName: c.Name || `#${c.CharacterId}`, price: c.Price, valhalla: c.Type, cost: c.Price * c.Type })), o = await ao(s, e);
    return e != null && e.aborted ? null : { rows: o, summary: Qr(o) };
  }
  function cr(e) {
    return e.quantity === void 0 ? void 0 : Math.round(e.price * 100) * e.quantity / 100;
  }
  function Qr(e) {
    let t = 0;
    for (const n of e) {
      const a = cr(n);
      if (a === void 0) {
        t = NaN;
        break;
      }
      t += Math.round(a * 100);
    }
    return { spend: Number.isFinite(t) ? t / 100 : void 0, cost: e.reduce((n, a) => n + a.cost, 0), characters: e.length, shares: e.reduce((n, a) => n + a.valhalla, 0) };
  }
  const Je = (e) => e !== void 0 && Number.isSafeInteger(e) && e >= 0;
  function ml(e) {
    const t = e.filter((n) => n && [n.cost, n.shares, n.characters].every(Number.isFinite));
    return Xr(t).map(({ levels: n, ...a }) => {
      const l = Array.isArray(n) ? n.filter((i) => i && Je(i.level) && Number.isSafeInteger(i.count) && i.count > 0) : [];
      return Number.isFinite(a.spend) || delete a.spend, l.length ? { ...a, levels: l } : a;
    });
  }
  function en(e) {
    const t = /* @__PURE__ */ new Map();
    for (const n of e) Je(n.level) && t.set(n.level, (t.get(n.level) ?? 0) + 1);
    return Array.from(t, ([n, a]) => ({ level: n, count: a })).sort((n, a) => a.level - n.level);
  }
  async function ao(e, t) {
    const n = e.filter((i) => !Je(i.level)).map((i) => i.characterId), a = /* @__PURE__ */ new Map(), l = It(4);
    for (let i = 0; i < n.length && !(t != null && t.aborted) && (await l(), !(t != null && t.aborted)); i += 50) {
      const s = n.slice(i, i + 50);
      try {
        const o = await es(s, t);
        if (o.State !== 0 || !Array.isArray(o.Value)) break;
        for (const c of o.Value) {
          const d = c.CharacterId || c.Id;
          s.includes(d) && Je(c.Level) && a.set(d, c.Level);
        }
      } catch {
        break;
      }
    }
    return e.map((i) => a.has(i.characterId) ? { ...i, level: a.get(i.characterId) } : i);
  }
  async function lo(e, t) {
    const n = e.slice(), a = It(8);
    let l = 0;
    return await Promise.all(Array.from({ length: 4 }, async () => {
      for (; l < e.length && !(t != null && t.aborted); ) {
        const i = l++, s = e[i];
        if (!Je(s.level)) {
          if (await a(), t != null && t.aborted) return;
          try {
            const o = await xa(s.characterId, t);
            o.State === 0 && o.Value && "Level" in o.Value && Je(o.Value.Level) && (n[i] = { ...s, level: o.Value.Level });
          } catch {
          }
        }
      }
    })), n;
  }
  async function fl(e) {
    if (!Number.isSafeInteger(e.auctionId) || e.auctionId <= 0 || !Number.isSafeInteger(e.characterId) || e.characterId <= 0) throw new Error("缺少有效的竞拍编号，请重新测算");
    const t = await tn(e.characterId);
    if (t.auctionId !== e.auctionId) throw new Error("未找到对应的进行中竞拍，请重新测算");
    return t;
  }
  async function tn(e) {
    if (!Number.isSafeInteger(e) || e <= 0) throw new Error("无效角色编号");
    const t = ve((/* @__PURE__ */ new Date()).toISOString()), [n, a] = await Promise.all([Yi([e]), Ri(e)]);
    if (n.State !== 0 || !Array.isArray(n.Value)) throw new Error(n.Message || "无法读取现有竞拍");
    const l = n.Value[0];
    if (n.Value.length > 1 || n.Value.length && l?.CharacterId !== e) throw new Error("竞拍角色不匹配，请刷新");
    const i = l && !(l.Amount === 0 && l.Price === 0) ? l : null;
    if (i && (!Number.isSafeInteger(i.Id) || i.Id <= 0 || !Number.isSafeInteger(i.Amount) || i.Amount <= 0 || !Number.isFinite(i.Price) || i.Price <= 0)) throw new Error("无法确认原竞拍，请刷新");
    if (a.State !== 0 || !a.Value || a.Value.CharacterId != null && a.Value.CharacterId !== e) throw new Error(a.Message || "无法确认英灵殿余量，请重新测算");
    const s = a.Value;
    if (s.Total === 0) throw new Error("英灵殿暂无可拍股数");
    const o = s.AuctionUsers ?? l?.State, c = s.AuctionTotal ?? l?.Type;
    if (![o, c, s.Total].every((d) => Number.isSafeInteger(d) && d >= 0)) throw new Error("竞拍信息不完整");
    if (t !== ve((/* @__PURE__ */ new Date()).toISOString())) throw new Error("拍卖已跨期，请重新测算");
    return { auctionId: i?.Id ?? null, characterId: e, price: i?.Price ?? 0, quantity: i?.Amount ?? 0, users: o, demand: c, valhalla: s.Total, floor: Number.isFinite(s.Price) ? Math.ceil(s.Price * 100 - 1e-8) / 100 : 0, period: t };
  }
  function Mt(e, t, n) {
    return !Number.isFinite(t) || t <= 0 || Number(t.toFixed(2)) !== t ? "请输入大于零且最多两位小数的价格" : !Number.isSafeInteger(n) || n <= 0 || !Number.isFinite(t * n) ? "请输入有效的正整数股数" : t < e.floor ? `出价不能低于底价 ₵${e.floor}` : t === e.price && n === e.quantity ? "请修改价格或数量" : "";
  }
  async function io(e, t, n, a) {
    const l = Mt(t, n, a);
    if (l) throw new Error(l);
    const i = await fl(e);
    if (i.period !== t.period || i.price !== t.price || i.quantity !== t.quantity || i.valhalla !== t.valhalla || Mt(i, n, a)) throw new Error("竞拍数据已变化，请重新测算后再修改");
    const s = await va(e.characterId, a, n);
    if (s.State !== 0) throw new Error(s.Message || "修改竞拍失败");
    return { ...e, price: n, quantity: a, valhalla: i.valhalla, cost: n * i.valhalla };
  }
  async function pl(e) {
    const t = await al(e);
    if (!t.personalLoaded) throw new Error("无法核对我的卖单，请刷新");
    let n = 0;
    const a = /* @__PURE__ */ new Map();
    for (const l of t.asks) {
      const i = Math.max(0, l.Amount - l.mine);
      i && a.set(l.Price, (a.get(l.Price) ?? 0) + i);
    }
    return Array.from(a, ([l, i]) => (n += i, { price: l, shares: i, cumulative: n }));
  }
  function dr(e, t, n) {
    if (!Number.isSafeInteger(n) || n < 1 || !Number.isFinite(t) || t <= 0) return null;
    let a = n, l = 0;
    for (const i of e) {
      if (i.price > t) break;
      const s = Math.min(a, i.shares);
      if (l += Math.round(i.price * 100) * s, a -= s, !a) return l / 100;
    }
    return null;
  }
  function gl(e, t, n) {
    return !Number.isSafeInteger(n) || n < 1 ? "请输入正整数股数" : !Number.isFinite(t) || t <= 0 || Number(t.toFixed(2)) !== t || !Number.isSafeInteger(Math.round(t * 100) * n) ? "请核对单价和金额" : e.kind === "buy" ? !e.levels.some((a) => a.price === t) || dr(e.levels, t, n) === null ? "超过所选卖价的累计在售股数" : "" : n > e.info.valhalla ? "超过英灵殿可拍股数" : Mt(e.info, t, n);
  }
  let rn = !1;
  async function so(e, t, n, a) {
    const l = gl(t, n, a);
    if (l) throw new Error(l);
    if (rn) throw new Error("正在提交，请勿重复操作");
    rn = !0;
    try {
      if ((await lr()).Id !== e) throw new Error("账号已切换，请重新查询");
      if (t.kind === "buy") {
        const s = await pl(t.characterId), o = dr(t.levels, n, a), c = dr(s, n, a);
        if (o === null || c === null || c > o) throw new Error("卖单已变化，股数不足或预计金额增加，请刷新后重新选择");
      } else {
        const s = t.info, o = await tn(s.characterId);
        if (s.period !== o.period || s.auctionId !== o.auctionId || s.price !== o.price || s.quantity !== o.quantity || s.floor !== o.floor || s.valhalla !== o.valhalla || Mt(o, n, a)) throw new Error("竞拍数据已变化，请刷新后重新核对");
      }
      const i = await (t.kind === "buy" ? Lr(t.characterId, n, a) : va(t.info.characterId, a, n)).catch(() => null);
      if (!i || !Number.isInteger(i.State)) throw new Error("提交结果未知，请核对委托，勿重复提交");
      if (i.State !== 0) throw new Error(i.Message || "提交失败，请检查账户");
      return t.kind === "buy" ? "限价买单已提交，请核对成交及剩余挂单。" : "竞拍已提交，请核对本期出价。";
    } finally {
      rn = !1;
    }
  }
  const Fe = (e) => "₵" + X(e);
  function vl(e, t, n) {
    if (e.kind === "auction") return "合计 " + Fe(t * n);
    const a = dr(e.levels, t, n);
    if (a === null) return "可买股数不足";
    const l = Math.round(t * 100) * n / 100;
    return "预计 " + Fe(a) + (a < l ? " · 限价上限 " + Fe(l) : "");
  }
  function oo(e) {
    const { row: t, busy: n } = e, [a, l] = N(0);
    return r("div", { className: "tg-book", children: [r("div", { className: "tg-book-tabs flex-wrap", children: [r("strong", { children: ["目标 ", A(t.goal), " 点"] }), r("span", { children: ["补至上限 ", A(t.restore), " 股 ＋ 提升上限 ", A(t.upgrade), " 股"] }), r("button", { type: "button", disabled: n, className: "ml-auto flex items-center gap-1", onClick: async () => {
      e.lock(!0);
      try {
        await e.refreshHolding(), l((i) => i + 1);
      } finally {
        e.lock(!1);
      }
    }, children: [r(Ke, { className: "size-3" }), "刷新"] })] }), r("p", { className: "mb-2 text-muted-foreground", children: [t.missing === null || t.available === null ? "持股未读取，请核对后手动填写股数。" : "扣除可用活股 " + A(t.available) + " 股后，还需 " + A(t.missing) + " 股。", "买入和竞拍只提交委托，不会自动献祭。"] }), r(co, { ...e }, a)] });
  }
  function co({ row: e, owner: t, busy: n, lock: a, refreshHolding: l }) {
    const [i, s] = N(), [o, c] = N(), [d, h] = N("正在读取卖单…"), [u, y] = N("正在读取本期竞拍…"), [p, x] = N(), [v, _] = N(""), [g, f] = N(""), [b, m] = N(""), [k, S] = N(), [M, E] = N(""), P = fe(!1), T = e.characterId, W = e.missing ?? 0;
    U(() => {
      let z = !0;
      return pl(T).then((F) => {
        z && (s(F), F.length ? (x(F[0]), _(W ? String(Math.min(W, F[0].cumulative)) : "")) : h("暂无可直接买入的卖单"));
      }).catch((F) => {
        z && h(F.message);
      }), tn(T).then((F) => {
        z && (c(F), m(String(F.price || F.floor || "")), f(String(F.quantity || Math.min(W, F.valhalla) || "")));
      }).catch((F) => {
        z && y(F.message);
      }), () => {
        z = !1;
      };
    }, [T, W]);
    async function $() {
      if (!(!k || n || P.current)) {
        P.current = !0, a(!0);
        try {
          E(await so(t, k.order, k.price, k.amount)), k.order.kind === "buy" && await l();
        } catch (z) {
          E(z instanceof Error ? z.message : "请核对提交结果");
        } finally {
          S(void 0), a(!1), P.current = !1;
        }
      }
    }
    function O(z, F, te) {
      const C = gl(z, F, te);
      return r("div", { className: "flex flex-wrap items-center justify-between gap-1", children: [r("span", { children: C || vl(z, F, te) }), r(D, { type: "button", size: "sm", disabled: !!C, onClick: () => S({ order: z, price: F, amount: te }), children: z.kind === "buy" ? "核对买入" : z.info.auctionId ? "核对改拍" : "核对竞拍" })] });
    }
    return r(Z, { children: [r("fieldset", { className: "grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2", disabled: n || !!M || !!k, children: [r("section", { className: "tg-trade-side", children: [r("strong", { children: "卖单买入" }), p && i ? r(Z, { children: [r("div", { className: "grid grid-cols-3", children: [r("span", { children: "限价" }), r("span", { children: "本档" }), r("span", { children: "累计可买" })] }), r("div", { className: "max-h-28 overflow-y-auto", children: i.map((z) => r("button", { type: "button", "aria-pressed": p.price === z.price, className: "tg-ask-tier", onClick: () => {
      x(z), _(W ? String(Math.min(W, z.cumulative)) : "");
    }, children: [r("span", { children: Fe(z.price) }), r("span", { children: A(z.shares) }), r("span", { children: A(z.cumulative) })] }, z.price)) }), r("label", { children: ["按 ≤ ", Fe(p.price), " 买入（股）", r(de, { type: "number", min: "1", step: "1", max: p.cumulative, value: v, onChange: (z) => _(z.currentTarget.value) })] }), O({ kind: "buy", characterId: T, levels: i }, p.price, Number(v))] }) : r("span", { children: d })] }), r("section", { className: "tg-trade-side", children: [r("strong", { children: "英灵殿拍卖" }), o ? r(Z, { children: [r("div", { children: ["底价 ", Fe(o.floor), " · 可拍 ", A(o.valhalla), " 股"] }), r("div", { children: ["本期 ", o.users, " 人竞拍 · 共 ", A(o.demand), " 股"] }), r("div", { children: o.auctionId ? "我的出价 " + Fe(o.price) + " × " + A(o.quantity) + " 股" : "本期尚未出价" }), r("div", { className: "grid grid-cols-2 gap-2", children: [r("label", { children: ["出价（CC）", r(de, { type: "number", step: "0.01", min: o.floor || 0.01, value: b, onChange: (z) => m(z.currentTarget.value) })] }), r("label", { children: ["数量（股）", r(de, { type: "number", step: "1", min: "1", max: o.valhalla, value: g, onChange: (z) => f(z.currentTarget.value) })] })] }), O({ kind: "auction", info: o }, Number(b), Number(g))] }) : r("span", { children: u })] })] }), k && r("div", { className: "mt-3 flex flex-wrap items-center gap-2 text-amber-300", children: [r("span", { children: [e.name, " · ", k.order.kind === "buy" ? "限价买入" : k.order.info.auctionId ? "修改竞拍" : "首次竞拍", " ", Fe(k.price), " × ", A(k.amount), " 股，", vl(k.order, k.price, k.amount), "。", k.order.kind === "buy" ? "未成交部分可能转为挂单。" : k.order.info.auctionId ? "将覆盖原出价，周六降低总额可能产生手续费。" : "以拍卖结算结果为准。"] }), r(D, { size: "sm", variant: "ghost", disabled: n, onClick: () => S(void 0), children: "取消" }), r(D, { size: "sm", disabled: n, onClick: $, children: n ? "提交中…" : k.order.kind === "buy" ? "确认买入" : "确认竞拍" })] }), M && r("div", { role: "status", className: "mt-2 text-amber-300", children: [M, " 再次操作前请刷新。"] })] });
  }
  const $t = 50;
  function Ge({ data: e, height: t, renderItem: n, resetKey: a, className: l, locked: i = !1 }) {
    const [s, o] = N(0), c = fe(null), d = Math.max(1, Math.ceil(e.length / $t));
    U(() => {
      o(0), c.current && (c.current.scrollTop = 0);
    }, [a]), U(() => {
      o((p) => Math.min(p, d - 1));
    }, [d]);
    const h = (p) => {
      const x = Math.max(0, Math.min(p, d - 1));
      o(x), c.current && (c.current.scrollTop = 0);
    }, u = s * $t, y = e.slice(u, u + $t);
    return r("div", { className: "flex flex-col", children: [r("div", { ref: c, style: { maxHeight: t }, className: l ?? "overflow-y-auto", children: y.map((p, x) => n(p, u + x)) }), e.length > $t && r("div", { className: "flex flex-wrap items-center justify-between gap-2 border-t border-border/50 px-2 py-1.5 text-[11px] text-muted-foreground", children: [r("span", { children: ["第 ", u + 1, "–", Math.min(u + $t, e.length), " 条 / 共", " ", e.length, " 条"] }), r("div", { className: "flex items-center gap-1", children: [r("button", { type: "button", disabled: i || s === 0, onClick: () => h(s - 1), className: "rounded px-2 py-0.5 transition-colors hover:bg-muted disabled:pointer-events-none disabled:opacity-40", children: "上一页" }), r("span", { className: "tabular-nums", children: [s + 1, " / ", d] }), r("button", { type: "button", disabled: i || s >= d - 1, onClick: () => h(s + 1), className: "rounded px-2 py-0.5 transition-colors hover:bg-muted disabled:pointer-events-none disabled:opacity-40", children: "下一页" })] })] })] });
  }
  const bl = ["升至一级", "升至二级", "升至三级"], uo = [["name", "角色"], ["capacity", "固定资产 / 上限"], ["held", "我的持股"], ["missing", "还需股数"], ["valhalla", "英灵殿"], ["lowest", "最低卖价"], ["shares", "在售股数"], ["gensokyo", "幻想乡"]], _e = (e) => e === null ? "未读取" : A(e);
  function xl(e) {
    const t = e.filter((a) => a.missing === null).length;
    if (t === e.length && t) return "还需 — 股 · " + t + " 座待核对";
    const n = e.reduce((a, l) => a + (l.missing ?? 0), 0);
    return "还需 " + A(n) + " 股" + (t ? " · 另有 " + t + " 座待核对" : "");
  }
  function ho({ scan: e, busy: t, lock: n, update: a, restore: l }) {
    const i = ie(() => qr.map((m) => qs(e.rows, m)), [e]), [s, o] = N(() => Math.max(0, i.findIndex((m) => m.length > 0))), [c, d] = N(""), [h, u] = N("missing"), [y, p] = N(!0), [x, v] = N(), [_, g] = N(!1);
    function f(m) {
      if (!t) try {
        a(Ys(e, m)), x === m && v(void 0);
      } catch (k) {
        se.error(k instanceof Error ? k.message : "忽略失败");
      }
    }
    const b = ie(() => Xs(i[s], c, h, y), [i, s, c, h, y]);
    return r(Z, { children: [r("div", { className: "flex flex-wrap items-center justify-between gap-1 text-xs text-muted-foreground", children: [r("span", { children: ["已检查 ", A(e.checked), " 座圣殿 · 仅列出上限低于目标的角色"] }), e.ignored.length > 0 && r(D, { type: "button", variant: "secondary", size: "sm", className: "h-7 text-xs", disabled: t, "aria-expanded": _, onClick: () => g(!_), children: ["已忽略 ", e.ignored.length, " ", _ ? r(Le, {}) : r(Ee, {})] }), r("span", { children: ["账号 #", e.owner, " · ", new Date(e.at).toLocaleString("zh-CN", { hour12: !1 })] })] }), _ && e.ignored.length > 0 && r(me, { icon: we, title: "已忽略的角色", hint: "所有等级共用，恢复时只查询该角色", children: r(Ge, { data: e.ignored, height: 180, locked: t, renderItem: (m) => r("div", { className: "flex items-center gap-2 border-t border-border/40 py-1 text-xs", children: [r("span", { className: "truncate font-medium", children: m.name }), r("span", { className: "text-muted-foreground", children: ["#", m.characterId] }), r(D, { type: "button", size: "sm", variant: "secondary", className: "ml-auto h-7 text-xs", disabled: t, "aria-label": `恢复 ${m.name}`, onClick: () => l(m.characterId), children: "恢复" })] }, m.characterId) }) }), r("div", { className: "grid grid-cols-3 gap-2", role: "group", "aria-label": "选择目标等级", children: bl.map((m, k) => r("button", { type: "button", className: "tg-temple-tier", "aria-pressed": k === s, disabled: t, onClick: () => {
      o(k), v(void 0);
    }, children: [r("span", { children: [m, r("strong", { children: [_e(qr[k]), " 点"] })] }), r("small", { children: [A(i[k].length), " 座 · ", xl(i[k])] })] }, m)) }), e.ignoreUnavailable && r(kt, { message: "无法读取忽略名单，本次显示全部符合条件的角色。请检查浏览器本地存储。" }), e.partial > 0 && r("p", { role: "status", className: "text-xs text-amber-300", children: [e.limited && "小圣杯已限流，已停止后续请求。", e.partial, " 个角色的数据未读全，可点「补查缺项」仅查询缺失数据。"] }), r(me, { icon: we, title: bl[s] + "明细", hint: b.length + " 座 · " + xl(b), action: r(de, { disabled: t, type: "search", className: "h-8 w-40 text-xs", placeholder: "角色名或编号", "aria-label": "搜索建塔角色", value: c, onChange: (m) => {
      d(m.currentTarget.value), v(void 0);
    } }), children: b.length ? r(Z, { children: [r("p", { className: "mb-2 text-xs text-muted-foreground", children: "还需股数只扣除可用活股。补至上限每股恢复 2 点，提升上限每股 1 点。点击角色名可买入或竞拍。" }), r("div", { className: "rounded-lg border border-border/50", children: [r("div", { className: "tg-temple-grid tg-temple-head rounded-t-lg bg-muted/50", children: uo.map(([m, k]) => r("button", { type: "button", disabled: t, className: m === h ? "text-primary" : "hover:text-foreground", onClick: () => {
      p(m === h ? !y : m !== "name" && m !== "lowest"), u(m), v(void 0);
    }, children: [k, m === h && (y ? r(Ee, { className: "size-3" }) : r(Le, { className: "size-3" }))] }, m)) }), r(Ge, { data: b, height: 455, locked: t, resetKey: [s, c, h, y].join(":"), renderItem: (m) => r("div", { className: "border-t border-border/40 hover:bg-muted/30", children: [r("div", { className: "tg-temple-grid tg-temple-row", children: [r("div", { className: "min-w-0 text-left", children: [r(Kr, { characterId: m.characterId, name: m.name, level: m.level, detail: "卖单买入和英灵殿拍卖", expanded: x === m.characterId, onToggle: () => {
      t || v(x === m.characterId ? void 0 : m.characterId);
    } }), r("div", { className: "ml-4 flex items-center gap-2 text-[11px] text-muted-foreground", children: [r("span", { children: ["#", m.characterId] }), r("button", { type: "button", className: "hover:text-primary hover:underline", disabled: t || e.ignoreUnavailable, title: "所有等级均忽略，后续查询跳过该角色", "aria-label": `忽略 ${m.name}`, onClick: () => f(m.characterId), children: "忽略" })] })] }), r("div", { "data-label": "固定资产 / 上限", children: [_e(m.assets), " ", r("span", { className: "text-muted-foreground", children: ["/ ", _e(m.capacity)] }), r(ar, { className: "mt-1 h-1", value: m.capacity, max: m.goal, "aria-label": "上限达到目标的进度" })] }), r("span", { "data-label": "我的持股", children: [_e(m.held), m.available !== null && r("small", { className: "block text-muted-foreground", children: ["可用 ", _e(m.available)] })] }), r("strong", { "data-label": "还需股数", className: "text-primary", children: [m.missing === null ? "待核对" : _e(m.missing), r("small", { className: "block font-normal text-muted-foreground", children: ["补 ", _e(m.restore), " ＋ 升 ", _e(m.upgrade)] })] }), r("span", { "data-label": "英灵殿", children: _e(m.valhalla) }), r("span", { "data-label": "最低卖价", className: "tg-current", children: m.shares === null ? "未读取" : m.lowest === null ? "无报价" : "₵" + X(m.lowest) }), r("span", { "data-label": "在售股数", children: [_e(m.shares), m.unpriced > 0 && r("small", { className: "block text-muted-foreground", children: ["冰山 ", _e(m.unpriced)] })] }), r("span", { "data-label": "幻想乡", children: _e(m.gensokyo) })] }), x === m.characterId && r(oo, { row: m, owner: e.owner, busy: t, lock: n, refreshHolding: async () => a(await Ks(e, m.characterId)) })] }, m.characterId) })] })] }) : r(Ce, { icon: Ze, title: c ? "没有匹配的角色" : "没有上限低于该目标的塔" }) })] });
  }
  function mo({ open: e, onOpenChange: t }) {
    const n = Q((f) => f.userId), [a, l] = N(), i = a && (!n || n === a.owner) ? a : void 0;
    U(() => {
      if (!e || !n || i) return;
      let f = !0;
      return Za(n).then((b) => {
        f && b && l((m) => m?.owner === n ? m : b);
      }), () => {
        f = !1;
      };
    }, [e, n, i]);
    function s(f) {
      l(f), Ya(f).catch(() => se.error("无法保存建塔结果，请检查浏览器存储空间"));
    }
    const [o, c] = N(!1), { progress: d, setProgress: h, notice: u, setNotice: y, start: p, finish: x, interrupt: v } = nr(e, !!i);
    async function _(f) {
      if (!i || o) return;
      const b = p({ label: "正在恢复角色…", done: 0, total: 0, restoring: !0 });
      if (b) try {
        const m = await Zs(i, f, b);
        b.aborted || s(m);
      } catch (m) {
        b.aborted || y(m instanceof Error ? m.message : "恢复失败");
      } finally {
        x(b);
      }
    }
    async function g(f = !1) {
      if (o) return;
      const b = p({ label: f ? "正在补查缺项…" : "正在读取我的圣殿…", done: 0, total: 0 });
      if (b) try {
        const m = await (f && i ? Gs.bind(null, i) : Js)(b, (k, S, M) => {
          b.aborted || h(k === "temples" ? { label: `正在读取圣殿 · 第 ${S} / ${M} 页`, done: 0, total: 0 } : { label: f ? "正在补查角色" : "正在查询角色", done: S, total: M });
        });
        if (b.aborted) return;
        if (m.limited) {
          if (i) return y(rr(!0, !0));
          se.info("查询已中断，小圣杯已限流，仅显示已读取的数据");
        }
        s(m);
      } catch (m) {
        if (b.aborted) return;
        const k = (m instanceof Error ? m.message : "查询失败") + (i ? "，已保留上一次结果" : "");
        y(k), se.error(k);
      } finally {
        x(b);
      }
    }
    return r(gt, { open: e, onOpenChange: (f) => {
      o || (f || v(), t(f));
    }, children: r(vt, { "data-tool": "temple", "aria-label": "建塔补充", className: "sm:max-w-5xl", children: [r(wt, { icon: Ze, title: "建塔补充", description: "按固定资产上限筛选目标等级，计算补充和升级所需的股数。", children: r("div", { className: "tg-actions", children: [!d && !!(i != null && i.partial) && r(D, { size: "sm", variant: "secondary", disabled: o, title: "保留已读取的持股和报价，仅补查缺项", onClick: () => g(!0), children: "补查缺项" }), d ? r(D, { size: "sm", variant: "secondary", onClick: v, children: [r(yt, {}), "中断查询"] }) : r(D, { size: "sm", disabled: o, onClick: () => g(), children: [r(Ke, {}), i ? "重新查询" : "查询我的塔"] })] }) }), r("div", { className: "tg-body", children: [r(kt, { message: u }), d ? r("div", { className: "grid gap-2 text-xs text-muted-foreground", children: [r("span", { children: [d.label, " ", d.total > 0 && d.done + " / " + d.total] }), d.total > 0 && r(ar, { "aria-label": "已查询角色数", value: d.done, max: d.total })] }) : null, i ? (!d || d.restoring) && r("div", { className: "contents", children: r(ho, { scan: i, busy: o || !!d, lock: c, update: s, restore: _ }, i.at) }) : !d && r(Ce, { icon: we, title: "点击「查询我的塔」查看升级所需股数", hint: "查询仅读取数据，买入和竞拍需手动确认。" })] })] }) });
  }
  const nn = (e) => "tinygrail-magic:guidepost-weeks:" + e;
  function yl(e) {
    const t = localStorage.getItem(nn(e));
    if (!t) return [];
    const n = JSON.parse(t);
    if (!Array.isArray(n) || n.some((a) => !a || !/^\d{4}-\d\d-\d\d$/.test(a.week) || ve(a.week) !== a.week || !Number.isSafeInteger(a.shares) || a.shares <= 0 || !Number.isSafeInteger(a.cents) || a.cents <= 0)) throw new Error("道标周统计数据异常");
    return n;
  }
  function fo(e, t, n, a = (/* @__PURE__ */ new Date()).toISOString()) {
    const l = Math.round(n * 100) * t;
    if (!Number.isSafeInteger(e) || e <= 0 || !Number.isSafeInteger(t) || t <= 0 || !Number.isSafeInteger(l) || l <= 0) return !1;
    try {
      const i = ve(a), s = yl(e), o = s.find((c) => c.week === i);
      return o ? (o.shares += t, o.cents += l) : s.push({ week: i, shares: t, cents: l }), localStorage.setItem(nn(e), JSON.stringify(s)), !0;
    } catch {
      return !1;
    }
  }
  function wl(e, t = (/* @__PURE__ */ new Date()).toISOString()) {
    try {
      const n = ve(t), a = new Map(yl(e).map((s) => [s.week, s])), l = [...a.keys()].sort()[0];
      if (!l) return [];
      const i = [];
      for (let s = Date.parse(l); s <= Date.parse(n); s += 7 * 864e5) {
        const o = new Date(s).toISOString().slice(0, 10);
        i.push(a.get(o) ?? { week: o, shares: 0, cents: 0 });
      }
      return i;
    } catch {
      return null;
    }
  }
  class _l extends Error {
  }
  function Nl(e) {
    if (!xe(e)) throw new Error("请输入大于 0 的价格");
  }
  async function po(e) {
    var t, n, a;
    const l = await ya(1, 1, { signal: e }), i = (t = l.Value) == null ? void 0 : t.TotalItems;
    if (l.State !== 0 || !Number.isSafeInteger(i) || i < 1) throw new Error(l.Message || "无法获取市场角色总数");
    e.throwIfAborted();
    const s = await ya(1, i, { timeout: 45e3, signal: e }), o = (n = s.Value) == null ? void 0 : n.Items;
    if (s.State !== 0 || ((a = s.Value) == null ? void 0 : a.TotalItems) !== i || !Array.isArray(o) || o.length !== i || o.some((c) => !Number.isSafeInteger(c.Id) || c.Id <= 0 || !Number.isFinite(c.Current) || !Number.isSafeInteger(c.Level) || c.Level < 0) || new Set(o.map((c) => c.Id)).size !== i) throw new Error(s.Message || "全市场行情不完整或角色数量有变，请重新扫描");
    return o;
  }
  async function kl(e, t, n) {
    var a;
    const l = await Gt(e.Id, n);
    if (l.State !== 0 || !Array.isArray((a = l.Value) == null ? void 0 : a.Bids)) throw new Error(l.Message || "读取买单失败");
    let i = 0, s = 0, o = 0;
    for (const c of l.Value.Bids) !xe(c.Price) || c.Price < t || !Number.isSafeInteger(c.Amount) || c.Amount <= 0 || (i = Math.max(i, c.Price), s += c.Amount, o += Math.round(c.Price * 100) * c.Amount);
    return s ? { characterId: e.Id, name: e.Name || "#" + e.Id, current: e.Current, level: e.Level, price: i, shares: s, total: o / 100, checkedAt: Date.now() } : null;
  }
  async function Il(e, t, n) {
    Nl(t);
    const a = await xa(e, n), l = a.Value;
    if (a.State !== 0 || l?.Id !== e || !("Current" in l) || !Number.isSafeInteger(l.Level) || l.Level < 0 || !xe(l.Current)) throw new Error(a.Message || "无法确认目标角色行情，请重新扫描");
    if (l.Current < t) throw new Error("角色现价已低于门槛，请重新扫描");
    const i = await kl(l, t, n);
    if (!i) throw new Error("已无符合门槛的买单，请重新扫描");
    return i;
  }
  async function go(e, t, n) {
    Nl(e);
    const a = await po(t), l = Date.now(), i = a.filter((d) => d.Current >= e).sort((d, h) => h.Current - d.Current), s = [];
    let o = 0, c = 0;
    if (n(0, i.length), await Qa(i.length, t, async (d) => {
      const h = await kl(i[d], e, t);
      h && s.push(h);
    }, (d, h) => {
      h || c++, n(++o, i.length);
    })) throw new _l("小圣杯已限流，请稍后再试");
    if (c && c === i.length) throw new Error("所有盘口读取失败，请稍后重试");
    return s.sort((d, h) => h.price - d.price || h.shares - d.shares || d.characterId - h.characterId), { rows: s, at: l, minimum: e, marketSize: a.length, candidates: i.length, failed: c };
  }
  const Cl = 100;
  function vo(e, t, n = !0) {
    const a = t.trim();
    return e.filter((l) => (!n || l.refine >= 10) && (l.name.includes(a) || String(l.id).includes(a)));
  }
  function Sl(e, t, n) {
    return e.UserId === t && Number.isSafeInteger(e.CharacterId) && e.CharacterId > 0 && Number.isInteger(e.CharacterLevel) && e.CharacterLevel >= 0 && e.CharacterLevel + 2 >= n && Number.isSafeInteger(e.Assets) && e.Assets >= Cl && Number.isSafeInteger(e.Sacrifices) && e.Sacrifices > 0;
  }
  async function bo(e, t, n) {
    const { owner: a, temples: l } = await el(t, n), i = [];
    for (const { temple: s, page: o } of l.values()) Sl(s, a, e) && i.push({ owner: a, page: o, id: s.CharacterId, name: s.CharacterName || s.Name || "#" + s.CharacterId, level: s.CharacterLevel, refine: s.Refine || 0, assets: s.Assets, capacity: s.Sacrifices, missing: Math.max(0, s.Sacrifices - s.Assets) });
    return i.sort((s, o) => s.missing - o.missing || o.refine - s.refine || o.assets - s.assets || s.id - o.id);
  }
  let an = !1;
  async function xo(e, t, n) {
    var a;
    if (an) throw new Error("正在使用道标，请勿重复提交");
    an = !0;
    try {
      const l = await lr();
      if (l.Id !== e.owner) throw new Error("登录账号已切换，请重新选择");
      const [i, s] = await Promise.all([Hr(l.Name, e.page), Il(t.characterId, n)]), o = i.Items.find((u) => u.CharacterId === e.id);
      if (!o || !Sl(o, l.Id, s.level) || o.Assets !== e.assets || o.CharacterLevel !== e.level || o.Sacrifices !== e.capacity) throw new Error("消耗角色的固定资产、等级或位置已变化，请重新选择");
      if (s.level !== t.level || s.price < t.price) throw new Error("目标等级变化或最高买价下降，请重新确认行情");
      const c = await hs(e.id, s.characterId).catch(() => null);
      if (!c || !Number.isInteger(c.State)) throw new Error("道标提交结果未知，请核对道具和持股后再操作，切勿重复提交");
      if (c.State !== 0) throw new Error(c.Message || "使用道标失败，请核对道具和今日次数");
      const d = (a = c.Value) == null ? void 0 : a.Amount;
      if (!Number.isSafeInteger(d) || d <= 0) return (c.Message || "道标已使用") + "，未返回有效股数，本次未计入周统计";
      const h = fo(l.Id, d, s.price);
      return "道标成功，获得「" + s.name + "」" + d + " 股" + (h ? "" : "，本次周统计未能保存");
    } finally {
      an = !1;
    }
  }
  function yo({ target: e, minimum: t, busy: n, lock: a, finish: l }) {
    const [i, s] = N("正在复核现价和买单…"), [o, c] = N(), [d, h] = N([]), [u, y] = N(), [p, x] = N(""), [v, _] = N(!0), [g, f] = N(""), b = fe(!1);
    U(() => {
      const S = new AbortController(), { signal: M } = S;
      let E = !0;
      async function P() {
        const T = await Il(e.characterId, t, M);
        if (M.aborted) return;
        c(T), s("正在读取我的圣殿…");
        const W = await bo(T.level, M, ($, O) => s("正在读取我的圣殿 " + $ + " / " + O));
        M.aborted || (h(W), s(""));
      }
      return P().catch((T) => {
        M.aborted || (f(T instanceof Error ? T.message : "读取失败，请重试"), s(""));
      }).finally(() => {
        E = !1;
      }), () => {
        S.abort(), E && rr(!0);
      };
    }, [e, t]);
    async function m() {
      if (!(!u || !o || b.current || g)) {
        b.current = !0, a(!0);
        try {
          const S = await xo(u, o, t);
          l(S, u.owner);
        } catch (S) {
          f(S instanceof Error ? S.message : "使用失败，请核对道具和持股"), y(void 0);
        } finally {
          a(!1), b.current = !1;
        }
      }
    }
    const k = vo(d, p, v);
    return r("div", { className: "tg-body", tabIndex: -1, children: [r(me, { icon: ze, title: "道标目标", action: r(D, { size: "sm", variant: "secondary", disabled: n, onClick: () => l(), children: "返回明细" }), children: [r("div", { className: "flex flex-wrap items-center gap-2 text-sm", children: [r("strong", { children: e.name }), r(or, { level: (o ?? e).level }), o && r(Z, { children: [r("span", { className: "tg-current", children: ["现价 ₵", X(o.current)] }), r("strong", { className: "text-primary", children: ["最高买价 ₵", X(o.price)] }), r("span", { children: ["达标 ", A(o.shares), " 股"] })] })] }), r("p", { className: "mt-2 text-xs text-muted-foreground", children: "每次消耗 100 点固定资产和 1 个虚空道标，命中可得 10–100 股。每日限 5 次，剩余次数和命中由小圣杯判定。" }), i && r("p", { role: "status", className: "mt-3 text-xs text-primary", children: i }), g && r("p", { role: "alert", className: "mt-3 text-sm text-amber-300", children: g })] }), o && !i && !g && r(me, { icon: we, title: "手动选择消耗角色", hint: k.length + " 个可选", action: r("div", { className: "flex flex-wrap items-center gap-2", children: [r(D, { type: "button", size: "sm", className: "text-xs", variant: v ? "default" : "secondary", "aria-pressed": v, disabled: n, onClick: () => {
      _((S) => !S), y(void 0);
    }, children: "精炼 +10 及以上" }), r(de, { type: "search", className: "h-8 w-36 text-xs", "aria-label": "搜索消耗角色", placeholder: "角色名或编号", disabled: n, value: p, onChange: (S) => {
      x(S.currentTarget.value), y(void 0);
    } })] }), children: [r("p", { className: "mb-2 text-xs text-muted-foreground", children: ["角色等级 ≥ ", ir(Math.max(0, o.level - 2)), "，固定资产 ≥ 100。按距满塔差额升序，同差额优先高精炼。"] }), k.length ? r(Ge, { data: k, height: 270, resetKey: String(v) + ":" + p, locked: n, renderItem: (S) => r("button", { type: "button", disabled: n, "aria-pressed": u?.id === S.id, className: "tg-temple-choice", onClick: () => y(S), children: [r("span", { className: "flex min-w-0 items-center gap-2", children: [r("span", { className: "truncate", children: S.name }), r(or, { level: S.level })] }), r("span", { className: "text-amber-300", children: ["精炼 +", S.refine] }), r("span", { children: ["固定 ", A(S.assets), " / ", A(S.capacity)] }), r("strong", { className: "text-primary", children: S.missing ? "还差 " + A(S.missing) : "已满塔" })] }, S.id) }) : r(Ce, { icon: we, title: d.length ? "没有匹配的消耗角色" : "没有满足等级和固定资产要求的圣殿", hint: v && d.length ? "关闭「精炼 +10 及以上」可查看其他符合条件的圣殿" : void 0 }), r("div", { className: "mt-3 flex flex-wrap items-center justify-between gap-2 text-xs", children: [r("span", { "aria-live": "polite", children: u ? "消耗「" + u.name + "」固定资产 " + A(u.assets) + " → " + A(u.assets - Cl) + "，目标「" + o.name + "」" : "选中一座圣殿后再确认消耗" }), r(D, { size: "sm", disabled: !u || n, onClick: m, children: [r(ze, {}), n ? "正在复核并提交…" : "确认使用 1 个道标"] })] })] })] });
  }
  const Ml = "tinygrail-magic:guidepost-price", Be = (e) => "₵" + X(e), $l = (e) => new Date(e).toLocaleString("zh-CN", { hour12: !1 }), wo = [["name", "角色"], ["current", "现价"], ["price", "最高买价"], ["shares", "达标股数"], ["total", "达标金额"]];
  function ln({ weeks: e }) {
    const t = e?.[e.length - 1];
    return r(me, { icon: De, title: "道标每周收获", hint: "周日 00:00 起 · 北京时间", children: [t && r("div", { className: "mb-1 flex flex-wrap items-center gap-2 text-xs tabular-nums", children: [r("span", { className: "text-muted-foreground", children: "本周" }), r("strong", { className: "text-primary", children: Be(t.cents / 100) }), r("strong", { className: "text-sky-400", children: [A(t.shares), " 股"] })] }), r(Zr, { values: e?.map((n) => n.cents / 100) ?? [], barValues: e?.map((n) => n.shares) ?? [], labels: e?.map((n) => n.week), lineColor: "#66dfc2", barColor: "#60a5fa", height: 124, lineLabel: "获得价值", barLabel: "获得股数", formatValue: Be, formatTick: (n) => "₵" + X(n, { useWUnit: !0 }), barFormatValue: (n) => A(n) + " 股", barFormatTick: (n) => A(n), emptyText: e === void 0 ? "正在读取周统计…" : e === null ? "暂时无法读取周统计，请检查登录状态和本地存储" : "首次成功使用道标后显示每周收获" }), r("p", { className: "mt-1 text-center text-[11px] text-muted-foreground", children: "仅统计本机道标记录，按使用时最高买价估值" })] });
  }
  function _o({ scan: e, disabled: t, pick: n, weeks: a }) {
    const { rows: l } = e, [i, s] = N(null), [o, c] = N(), [d, h] = N("price"), [u, y] = N(!0), p = ie(() => Gr(l.map((v) => ({ level: v.level, count: 1 }))), [l]), x = ie(() => l.filter((v) => i === null || St(v.level) === i).sort((v, _) => (u ? -1 : 1) * (d === "name" ? v.name.localeCompare(_.name, "zh-CN") : v[d] - _[d])), [l, d, u, i]);
    return r(Z, { children: [r("div", { className: "grid grid-cols-2 gap-2 sm:grid-cols-4", children: [r(ge, { icon: we, label: "市场角色", value: A(e.marketSize), hint: "行情 " + $l(e.at) }), r(ge, { icon: Tr, label: "现价达标", value: A(e.candidates), tone: "info" }), r(ge, { icon: ze, label: "双价达标", value: A(l.length), tone: "success" }), r(ge, { icon: De, label: "最高买价", value: l.length ? Be(l[0].price) : "—", tone: "amount" })] }), e.failed > 0 && r("p", { role: "alert", className: "text-xs text-amber-300", children: [e.failed, " 个角色的买单读取失败，等级分布和明细仅含已核实的结果。"] }), l.length ? r(Z, { children: [r("div", { className: "grid grid-cols-1 gap-3 sm:grid-cols-2", children: [r(ln, { weeks: a }), r(me, { icon: we, title: "角色等级分布", hint: "点击筛选明细", children: r(Jr, { slices: p.map((v) => ({ label: We(v.level), color: sr(v.level), value: v.count })), size: 128, thickness: 16, centerLabel: "角色数", centerValue: String(l.length), unit: "个角色", selectedIndex: i === null ? null : p.findIndex((v) => v.level === i), onSelect: (v) => {
      s(v === null ? null : p[v].level), c(void 0);
    } }) })] }), r(me, { icon: ze, title: "高价买单", hint: Be(e.minimum) + " 起 · " + x.length + " 个角色", action: i !== null && r(D, { size: "sm", variant: "secondary", onClick: () => s(null), children: [We(i), " · 清除筛选"] }), children: [r("p", { className: "mb-2 text-xs text-muted-foreground", children: "股数与金额汇总所有达标买档。点击角色名查看实时盘口。" }), r("div", { className: "tg-orders rounded-lg border border-border/50", children: [r("div", { className: "tg-order-head rounded-t-lg border-b border-border/60 bg-muted/50", children: [wo.map(([v, _]) => r("button", { type: "button", onClick: () => {
      y(v === d ? !u : v !== "name"), h(v), c(void 0);
    }, className: "flex items-center gap-0.5 hover:text-foreground " + (v === d ? "text-primary" : ""), children: [_, v === d && (u ? r(Ee, { className: "size-3" }) : r(Le, { className: "size-3" }))] }, v)), r("span", { children: "操作" })] }), r(Ge, { data: x, height: 365, resetKey: d + u + ":" + i, renderItem: (v) => r("div", { className: "border-b border-border/40 last:border-0 hover:bg-muted/30", children: [r("div", { className: "tg-order-row", children: [r(Kr, { ...v, expanded: o === v.characterId, onToggle: () => c(o === v.characterId ? void 0 : v.characterId) }), r("span", { className: "tg-current", children: Be(v.current) }), r("strong", { className: "text-primary", title: "盘口读取时间 " + $l(v.checkedAt), children: Be(v.price) }), r("span", { children: A(v.shares) }), r("span", { title: Be(v.total), children: ["₵", X(v.total, { useWUnit: !0 })] }), r(D, { size: "sm", variant: "secondary", className: "h-7 px-2 text-xs text-primary", disabled: t, onClick: () => n(v), children: [r(ze, { className: "size-3" }), "道标"] })] }), o === v.characterId && r(hl, { characterId: v.characterId })] }, v.characterId) })] })] })] }) : r(Z, { children: [r(ln, { weeks: a }), r(Ce, { icon: Kt, title: "未找到现价与买价均达到 " + Be(e.minimum) + " 的角色" })] })] });
  }
  function No({ open: e, onOpenChange: t }) {
    const [n, a] = N(() => {
      try {
        return localStorage.getItem(Ml) ?? "";
      } catch {
        return "";
      }
    }), [l, i] = N();
    U(() => {
      if (!e || l) return;
      let M = !0;
      return Za().then((E) => {
        !M || !E || (i((P) => P ?? E), a((P) => P || String(E.minimum)));
      }), () => {
        M = !1;
      };
    }, [e, l]);
    const { progress: s, setProgress: o, notice: c, setNotice: d, start: h, finish: u, interrupt: y } = nr(e, !!l), [p, x] = N(), [v, _] = N(!1), [g, f] = N(), [b, m] = N(), k = Number(n);
    U(() => {
      if (!e) {
        f(void 0), m(void 0);
        return;
      }
      let M = !0;
      return Jt().then((E) => {
        M && f((P) => {
          var T;
          return P ?? (E.State === 0 && ((T = E.Value) == null ? void 0 : T.Id) || null);
        });
      }).catch(() => {
        M && f((E) => E ?? null);
      }), () => {
        M = !1;
      };
    }, [e]), U(() => {
      if (!e || g === void 0) return;
      if (!g) {
        m(null);
        return;
      }
      const M = () => m(wl(g)), E = (P) => {
        (!P.key || P.key === nn(g)) && M();
      };
      return M(), window.addEventListener("storage", E), window.addEventListener("focus", M), () => {
        window.removeEventListener("storage", E), window.removeEventListener("focus", M);
      };
    }, [e, g]);
    async function S() {
      if (!xe(k)) return;
      const M = h({ done: 0, total: 0 });
      if (M) try {
        const E = await go(k, M, (P, T) => {
          M.aborted || o({ done: P, total: T });
        });
        if (M.aborted) return;
        i(E), Ya(E).catch(() => se.error("无法保存道标行情，请检查浏览器存储空间"));
        try {
          localStorage.setItem(Ml, n);
        } catch {
        }
      } catch (E) {
        if (M.aborted) return;
        if (E instanceof _l) return d(rr(!!l, !0));
        const P = (E instanceof Error ? E.message : "扫描失败") + (l ? "，已保留上一次结果" : "");
        d(P), se.error(P);
      } finally {
        u(M);
      }
    }
    return r(gt, { open: e, onOpenChange: (M) => {
      v || (M || y(), x(void 0), t(M));
    }, children: r(vt, { "data-tool": "guidepost", "aria-label": "虚空道标", className: "sm:max-w-4xl", children: [r(wt, { icon: ze, title: "虚空道标", description: "先筛全市场现价，再逐个核对最高买价。两项均须达到同一门槛。" }), p && l && r(yo, { target: p, minimum: l.minimum, busy: v, lock: _, finish: (M, E) => {
      x(void 0), E && (f(E), m(wl(E))), M && (se.success(M), d(M));
    } }), r("div", { className: "tg-body", style: p ? { display: "none" } : void 0, children: [r("form", { className: "flex flex-wrap items-center gap-2", onSubmit: (M) => {
      M.preventDefault(), S();
    }, children: [r("label", { htmlFor: "tg-price-floor", className: "text-sm font-medium", children: "最低价 ₵" }), r(de, { id: "tg-price-floor", className: "h-8 min-w-20 flex-1", type: "number", inputMode: "decimal", step: "any", min: "0", placeholder: "输入单价", required: !0, value: n, disabled: !!s, onChange: (M) => a(M.currentTarget.value) }), s ? r(D, { type: "button", size: "sm", variant: "secondary", onClick: y, children: [r(yt, {}), "中断查询"] }, "stop") : r(D, { type: "submit", size: "sm", disabled: !xe(k), children: [r(Kt, {}), l ? "重新扫描" : "开始扫描"] }, "run")] }), r(kt, { message: c }), s ? r("div", { className: "grid gap-2 text-xs text-muted-foreground", children: s.total ? r(Z, { children: ["正在核对买单 ", s.done, " / ", s.total, r(ar, { value: s.done, max: s.total })] }) : "正在读取全市场角色现价…" }) : l ? r(Z, { children: [l.minimum !== k && r("p", { className: "text-xs text-amber-300", children: "价格已改，重新扫描后生效。" }), r(_o, { scan: l, disabled: l.minimum !== k, pick: x, weeks: b }, l.at)] }) : r(Z, { children: [r(ln, { weeks: b }), r(Ce, { icon: ze, title: "输入最低价，查找高价买单", hint: "扫描只读取行情。使用道标前需要手选消耗角色并确认。" })] })] })] }) });
  }
  function ko({ row: e, onBusy: t, onSaved: n, close: a }) {
    const [l, i] = N(null), [s, o] = N(""), [c, d] = N(""), [h, u] = N(""), [y, p] = N(!1), [x, v] = N(!1), _ = fe(!1);
    if (U(() => {
      let S = !0;
      return fl(e).then((M) => {
        S && (i(M), o(String(M.price)), d(String(M.quantity)));
      }).catch((M) => {
        S && u(M instanceof Error ? M.message : "读取竞拍失败");
      }), () => {
        S = !1;
      };
    }, [e]), !l) return r("div", { className: "tg-auction-editor", role: "status", children: h || "正在读取已有竞拍和英灵殿数据…" });
    const g = Number(s), f = Number(c), b = Mt(l, g, f), m = g * f, k = async () => {
      if (!(b || _.current)) {
        if (!y) {
          p(!0);
          return;
        }
        _.current = !0, v(!0), t(!0);
        try {
          const S = await io(e, l, g, f);
          n(S);
        } catch (S) {
          u(S instanceof Error ? S.message : "提交未确认"), p(!1);
        } finally {
          t(!1), v(!1), _.current = !1;
        }
      }
    };
    return r("section", { className: "tg-auction-editor", children: [r("strong", { children: ["修改竞拍 · #", e.characterId, " ", he(e.characterName)] }), r("div", { className: "tg-auction-metrics", children: [["竞拍人数", A(l.users)], ["竞拍数量", A(l.demand)], ["英灵殿", A(l.valhalla)], ["底价", l.floor ? `₵${X(l.floor)}` : "—"]].map(([S, M]) => r("div", { children: [S, r("strong", { children: M })] }, S)) }), r("div", { children: ["原竞拍　₵", X(l.price), " × ", A(l.quantity), " 股　合计 ₵", X(l.price * l.quantity)] }), r("fieldset", { disabled: x || !!h, className: "grid grid-cols-2 gap-3", children: [r("label", { children: ["价格（CC）", r(de, { type: "number", min: l.floor || 0.01, step: "0.01", value: s, onChange: (S) => {
      o(S.target.value), p(!1);
    } })] }), r("label", { children: ["数量（股）", r(de, { type: "number", min: "1", step: "1", value: c, onChange: (S) => {
      d(S.target.value), p(!1);
    } })] })] }), r("div", { className: "flex flex-wrap items-center gap-2", children: [r(D, { size: "sm", variant: "secondary", disabled: x || !!h, onClick: () => {
      d(String(l.valhalla)), p(!1);
    }, children: "填入英灵殿股数" }), r("strong", { children: ["新合计　", Number.isFinite(m) && m > 0 ? `₵${X(m)}` : "—"] })] }), h ? r("div", { className: "text-red-300", role: "alert", children: [h, "。请核对原竞拍并重新测算，未自动重试。"] }) : b ? r("div", { children: b }) : y && r("div", { className: "text-amber-300", children: ["确认将出价改为 ₵", X(g), " × ", A(f), " 股？周六降低总额可能产生手续费，以平台结算为准。"] }), r("div", { className: "flex justify-end gap-2", children: [r(D, { size: "sm", variant: "ghost", disabled: x, onClick: a, children: "取消修改" }), r(D, { size: "sm", disabled: !!b || x || !!h, onClick: k, children: [x && r(Ve, { className: "animate-spin" }), y ? "确认提交" : "核对修改"] })] })] });
  }
  const Al = "tinygrail-magic:auction-cost-history", sn = (e) => e === void 0 ? "—" : `₵${X(e, { useWUnit: !0 })}`, Io = [["name", "角色"], ["price", "出价"], ["quantity", "我的股数"], ["spend", "当前竞拍 CC"], ["valhalla", "英灵殿"], ["cost", "所需 CC"]], Co = () => {
    try {
      const e = localStorage.getItem(Al);
      if (!e) return [];
      const t = JSON.parse(e);
      return Array.isArray(t) ? ml(t) : [];
    } catch {
      return [];
    }
  }, So = (e) => {
    try {
      localStorage.setItem(Al, JSON.stringify(e));
    } catch {
    }
  };
  function Mo({ open: e, onOpenChange: t }) {
    const [n, a] = N([]), l = ie(() => Qr(n), [n]), [i, s] = N(null), [o, c] = N(!1), [d, h] = N(null), [u, y] = N(""), [p, x] = N(!1), [v, _] = N("cost"), [g, f] = N("desc"), [b, m] = N(Co), [k, S] = N(!1), [M, E] = N(!1), { progress: P, notice: T, start: W, finish: $, interrupt: O } = nr(e, M), z = P === "measure", F = P === "levels", te = o || F;
    U(() => {
      So(b);
    }, [b]);
    const C = ie(() => [...n].sort((I, J) => {
      const ee = g === "desc" ? -1 : 1;
      switch (v) {
        case "name":
          return he(I.characterName).localeCompare(he(J.characterName)) * ee;
        case "price":
          return (I.price - J.price) * ee;
        case "spend":
        case "quantity":
          return I.quantity === void 0 ? J.quantity === void 0 ? 0 : 1 : J.quantity === void 0 ? -1 : (v === "spend" ? cr(I) - cr(J) : I.quantity - J.quantity) * ee;
        case "valhalla":
          return (I.valhalla - J.valhalla) * ee;
        case "cost":
        default:
          return (I.cost - J.cost) * ee;
      }
    }), [n, v, g]), K = ie(() => {
      var I;
      return Gr(M ? en(n) : ((I = b[0]) == null ? void 0 : I.levels) ?? []);
    }, [n, M, b]), q = K.reduce((I, J) => I + J.count, 0), re = d === null ? C : C.filter((I) => St(I.level) === d), Se = [...b].reverse();
    function R(I, J) {
      a(I), y(J), E(!0);
      const ee = { id: ve(J), time: J, ...Qr(I), levels: en(I) };
      m((B) => ml([ee, ...B]));
    }
    async function ue() {
      if (o) return;
      const I = W("levels");
      if (I) try {
        const J = await lo(n, I);
        if (I.aborted) return;
        a(J);
        const ee = en(J);
        m((B) => B.map((Me) => Me.time === u ? { ...Me, levels: ee } : Me)), ee.reduce((B, Me) => B + Me.count, 0) < n.length && se.info("部分等级读取失败，可再次点击补查");
      } finally {
        $(I);
      }
    }
    const be = (I) => {
      v === I ? f((J) => J === "desc" ? "asc" : "desc") : (_(I), f("desc"));
    };
    async function at() {
      if (o) return;
      const I = W("measure");
      if (!I) return;
      s(null);
      const J = (/* @__PURE__ */ new Date()).toISOString();
      try {
        const ee = await no(I);
        if (!ee || I.aborted) return;
        const B = (/* @__PURE__ */ new Date()).toISOString();
        if (ve(J) !== ve(B)) throw new Error("已跨拍卖结算周期，请重新测算");
        x(!1), h(null), R(ee.rows, B);
      } catch (ee) {
        if (I.aborted) return;
        ce(ee instanceof Error ? ee.message : "测算拍卖费用失败");
      } finally {
        $(I);
      }
    }
    return r(gt, { open: e, onOpenChange: (I) => {
      if (!I && o) {
        se.info("正在提交竞拍修改，请稍候");
        return;
      }
      I || (O(), s(null)), t(I);
    }, children: r(vt, { "data-tool": "auction", "aria-label": "竞拍查询", className: "sm:max-w-4xl", children: [r(wt, { icon: Yt, title: "竞拍查询", description: "按本周出价，估算拍下英灵殿剩余股份所需的总额。", children: r(Pa, { label: M ? "重新测算" : "测算", loading: z || F, interrupt: O, disabled: te, run: at, count: b.length, expanded: k, toggle: () => S((I) => !I) }) }), r("div", { className: "tg-body", children: [r(kt, { message: T }), k && r(me, { icon: Zt, title: "历史与走势", hint: `${b.length} 期`, action: b.length > 0 ? r(D, { size: "sm", variant: "ghost", className: "h-7 text-xs text-muted-foreground", onClick: () => m([]), children: "清空" }) : null, children: [r("div", { className: "mb-3 grid grid-cols-1 gap-4 sm:grid-cols-2", children: [r("div", { className: "min-w-0", children: [r("h3", { className: "mb-1 text-sm font-semibold", children: "竞拍金额与英灵殿股数走势" }), r(Zr, { height: 144, lineLabel: "所需 CC", barLabel: "英灵殿股数", values: Se.map((I) => I.cost), comparison: { values: Se.map((I) => I.spend), label: "总计花费 CC", color: "#58dfbd" }, barValues: Se.map((I) => I.shares), labels: Se.map((I) => ve(I.time)), formatValue: (I) => `₵${X(I, { useWUnit: !0 })}`, barFormatTick: (I) => A(I), barFormatValue: (I) => `${A(I)} 股` })] }), r("div", { className: "min-w-0", children: [r("div", { className: "mb-1 flex flex-wrap items-center justify-between gap-1", children: [r("h3", { className: "text-sm font-semibold", children: "角色等级分布" }), M && q < n.length && r(D, { size: "sm", variant: "secondary", disabled: te || z || !!i, onClick: ue, children: F ? "读取中…" : `补查等级 · ${n.length - q}` })] }), K.length ? r(Jr, { size: 136, thickness: 17, centerLabel: M ? "已知等级" : "最近测算", centerValue: A(q), unit: "个角色", slices: K.map(({ level: I, count: J }) => ({ label: We(I), value: J, color: sr(I) })), selectedIndex: d === null ? null : K.findIndex((I) => I.level === d), onSelect: !M || te ? void 0 : (I) => {
      h(I === null ? null : K[I].level), s(null), x(!0);
    } }) : r("div", { className: "flex h-32 items-center justify-center text-xs text-muted-foreground", children: n.length ? "点击「补查等级」读取角色等级" : "暂无等级数据" })] })] }), b.length === 0 ? r(Ce, { icon: Zt, title: "暂无历史记录", className: "border-0" }) : r("div", { className: "tg-auction-history flex max-h-40 flex-col divide-y divide-border/50 overflow-y-auto rounded-lg border border-border/50", children: [r("div", { className: "flex flex-row items-center justify-between gap-x-2 px-2 py-1.5 text-[11px] text-muted-foreground", children: [r("span", { className: "flex-1", children: "测算时间 / 数量" }), r("span", { className: "tg-spend", children: "总计花费 CC" }), r("span", { className: "w-24 text-right", children: "所需 CC" }), r("span", { className: "w-20 text-right", children: "变化" })] }), b.map((I, J) => {
      const ee = b[J + 1], B = ee ? I.cost - ee.cost : null;
      return r("div", { className: "flex flex-row items-center justify-between gap-x-2 px-2 py-1.5 text-xs transition-colors hover:bg-muted/30", children: [r("div", { className: "flex min-w-0 flex-1 flex-col", children: [r("span", { className: "truncate font-medium", children: Re(I.time, "simple") }), r("span", { className: "truncate text-[11px] text-muted-foreground", children: [I.characters, " 个角色 /", " ", A(I.shares), " 股"] })] }), r("span", { className: "tg-spend text-emerald-300", children: sn(I.spend) }), r("span", { className: "w-24 shrink-0 text-right font-medium tabular-nums", children: ["₵", X(I.cost, { useWUnit: !0 })] }), r("span", { className: Y("w-20 shrink-0 text-right tabular-nums", Ta(B)), children: Oa(B) })] }, I.id);
    })] }), r("div", { className: "mt-1.5 text-[11px] text-muted-foreground", children: "北京时间周日 00:00 切换周期，每期保留最后一次测算。缺少个人股数的历史显示「—」。" })] }), r(me, { icon: Yt, title: "测算结果", children: z ? r("div", { className: "flex flex-row items-center gap-x-2 text-xs text-muted-foreground", children: [r(Ve, { className: "size-3 animate-spin" }), "正在测算…"] }) : M ? r(Z, { children: [r("div", { className: "grid grid-cols-2 gap-2 sm:grid-cols-4", children: [r(ge, { icon: De, label: "合计所需 CC", tone: "amount", value: `₵${X(l.cost, { useWUnit: !0 })}` }), r(ge, { icon: De, label: "总计花费 CC", tone: "success", value: sn(l.spend) }), r(ge, { icon: Tr, label: "角色数", value: `${A(l.characters)} 个` }), r(ge, { icon: Ze, label: "英灵殿合计股数", value: `${A(l.shares)} 股` })] }), r("div", { className: "mt-2 flex flex-wrap items-center justify-between gap-1 border-t border-border/50 pt-2", children: [r("span", { className: "text-[11px] text-muted-foreground", children: "竞拍花费 = 出价 × 我的股数　·　所需 CC = 出价 × 英灵殿股数" }), !k && q < n.length && r(D, { size: "sm", variant: "secondary", disabled: te || !!i, onClick: ue, children: F ? "读取中…" : `补查等级 · ${n.length - q}` }), d !== null && r(D, { variant: "ghost", size: "sm", disabled: o, onClick: () => h(null), children: [We(d), " · 清除筛选"] }), r(D, { size: "sm", variant: "ghost", className: "h-7 text-xs", disabled: o, onClick: () => {
      s(null), x((I) => !I);
    }, children: [p ? r(Le, {}) : r(Ee, {}), "明细（", re.length, "）"] })] }), p && r("div", { className: "tg-auctions mt-1 overflow-hidden rounded-lg border border-border/50", children: [r("div", { className: "tg-auction-row tg-auction-head bg-muted/50", children: [Io.map(([I, J]) => r("button", { type: "button", onClick: () => be(I), disabled: o, className: "flex items-center gap-0.5 hover:text-foreground", children: [J, v === I && (g === "desc" ? r(Ee, { className: "size-3" }) : r(Le, { className: "size-3" }))] }, I)), r("span", { children: "操作" })] }), r(Ge, { data: re, height: 390, locked: o, resetKey: v + g + d, className: "divide-y divide-border/50 overflow-y-auto", renderItem: (I) => r("div", { children: [r("div", { className: "tg-auction-row hover:bg-muted/30", children: [r("span", { className: "flex min-w-0 items-center gap-1", title: `#${I.characterId} ${he(I.characterName)}`, children: [r("span", { className: "truncate", children: he(I.characterName) }), r(or, { level: I.level })] }), r("span", { children: ["₵", X(I.price)] }), r("span", { children: I.quantity === void 0 ? "—" : A(I.quantity) }), r("span", { className: "text-emerald-300", children: sn(cr(I)) }), r("span", { children: A(I.valhalla) }), r("strong", { children: ["₵", X(I.cost, { useWUnit: !0 })] }), r(D, { size: "sm", variant: "ghost", className: "h-7 text-xs", disabled: te, onClick: () => {
      if (ve(u) !== ve((/* @__PURE__ */ new Date()).toISOString())) {
        ce("拍卖已进入新一期，请先重新测算");
        return;
      }
      s(i === I.key ? null : I.key);
    }, children: [r($a, {}), i === I.key ? "收起" : "修改"] })] }), i === I.key && r(ko, { row: I, close: () => s(null), onBusy: c, onSaved: (J) => {
      s(null);
      const ee = (/* @__PURE__ */ new Date()).toISOString();
      if (ve(ee) !== ve(u)) {
        se.info("提交期间已跨期，请重新测算核对竞拍");
        return;
      }
      R(n.map((B) => B.key === J.key ? J : B), ee), se.success("竞拍已修改，已更新本期测算");
    } }, I.key)] }, I.key) })] })] }) : r(Ce, { icon: Yt, title: "尚未测算", hint: "点击上方「测算」开始", className: "border-0" }) })] })] }) });
  }
  const El = { info: { label: "记录", className: "bg-sky-500/10 text-sky-300" }, success: { label: "成功", className: "bg-green-500/10 text-green-300" }, skipped: { label: "跳过", className: "bg-amber-500/10 text-amber-300" }, failed: { label: "失败", className: "bg-red-500/10 text-red-300" } };
  function $o({ event: e }) {
    const t = El[e.status];
    return r("div", { className: "space-y-1 px-3 py-2 text-xs hover:bg-muted/20", children: [r("div", { className: "flex items-center gap-2", children: [r("span", { className: Y("rounded px-1.5 py-0.5 text-[11px]", t.className), children: t.label }), r("span", { className: "min-w-0 flex-1 truncate font-medium", title: `#${e.characterId}`, children: he(e.characterName) || `#${e.characterId}` }), r("span", { className: "text-muted-foreground", title: Re(e.time, "simple"), children: Re(e.time, "simple", !0) })] }), r("div", { className: "text-muted-foreground", children: e.message }), r("div", { className: "flex flex-wrap gap-x-3 tabular-nums", children: [e.price > 0 && r("span", { children: ["单价 ₵", X(e.price)] }), e.originalAmount > 0 && r("span", { children: ["原单 ", A(e.originalAmount), " 股"] }), e.filledAmount > 0 && e.status !== "skipped" && r("span", { children: ["成交 ", A(e.filledAmount), " 股"] })] })] });
  }
  function Ao() {
    const e = Q((s) => s.events), [t, n] = N(!1), [a, l] = N("all"), i = a === "all" ? e : e.filter((s) => s.status === a);
    return r("div", { className: "overflow-hidden rounded-lg border border-border/60 bg-muted/10", children: [r("button", { type: "button", "aria-expanded": t, onClick: () => n(!t), className: "flex w-full items-center justify-between px-3 py-2 text-left text-sm hover:bg-muted/30", children: [r("span", { className: "flex items-center gap-2 font-medium", children: [r(Or, { className: "size-4" }), "补单记录（", e.length, "）", r("span", { className: "text-xs text-muted-foreground", children: "最近 24 小时" })] }), t ? r(Le, { className: "size-4" }) : r(Ee, { className: "size-4" })] }), t && r("div", { className: "border-t border-border/50", children: [e.length > 0 && r("div", { className: "flex flex-wrap gap-1 border-b border-border/50 px-2 py-1.5", children: ["all", "success", "skipped", "failed", "info"].map((s) => {
      const o = s === "all" ? e.length : e.filter((c) => c.status === s).length;
      return !o && s !== a ? null : r("button", { type: "button", "aria-pressed": a === s, onClick: () => l(s), className: Y("rounded-md px-2 py-1 text-xs hover:bg-muted", a === s ? "bg-muted text-foreground" : "text-muted-foreground"), children: [s === "all" ? "全部" : El[s].label, " · ", o] }, s);
    }) }), i.length === 0 ? r("div", { className: "py-3 text-center text-xs text-muted-foreground", children: "暂无对应记录" }) : r(Ge, { data: i, height: 256, resetKey: a, className: "divide-y divide-border/50 overflow-y-auto", renderItem: (s) => r($o, { event: s }, s.id) })] })] });
  }
  function Eo({ characterId: e, characterName: t, globalMaxPrice: n, globalReplacePrice: a, globalReplaceShares: l }) {
    const i = Q((g) => g.characterOverrides[e]), s = Q((g) => g.setCharacterOverride), o = Q((g) => g.clearCharacterOverride), c = i != null && i.skip ? "skip" : i?.maxPrice != null || i?.replacePrice != null || i?.replaceShares != null ? "custom" : "inherit", [d, h] = N(""), [u, y] = N(""), [p, x] = N("");
    U(() => {
      h(i?.maxPrice != null ? String(i.maxPrice) : ""), y(i?.replacePrice != null ? String(i.replacePrice) : ""), x(i?.replaceShares != null ? String(i.replaceShares) : "");
    }, [i?.maxPrice, i?.replacePrice, i?.replaceShares]);
    const v = (g) => {
      if (g === "inherit") {
        o(e);
        return;
      }
      if (g === "skip") {
        s(e, { skip: !0, maxPrice: null, replacePrice: null, replaceShares: null });
        return;
      }
      s(e, { skip: !1, maxPrice: i?.maxPrice ?? n, replacePrice: i?.replacePrice ?? a, replaceShares: i?.replaceShares ?? l });
    }, _ = () => {
      const g = Number(d);
      if (g <= 0) {
        ce("角色例外价格必须大于 0");
        return;
      }
      const f = u.trim(), b = f === "" ? null : Number(f);
      if (b != null && (!Number.isFinite(b) || b < 0)) {
        ce("重挂单价必须是不小于 0 的数字");
        return;
      }
      const m = p.trim(), k = m === "" ? null : Math.floor(Number(m));
      if (k != null && (!Number.isFinite(k) || k < 0)) {
        ce("重挂固定股数必须是不小于 0 的数字");
        return;
      }
      s(e, { skip: !1, maxPrice: g, replacePrice: b, replaceShares: k }), se.success("角色例外已保存");
    };
    return r("div", { className: "rounded-lg border p-3", children: [r("div", { className: "flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between", children: [r("div", { className: "min-w-0", children: [r("div", { className: "truncate text-sm font-semibold", children: he(t) }), r("div", { className: "text-xs text-muted-foreground", children: ["角色 #", e] })] }), r(Di, { value: c, onValueChange: v, children: [r(ji, { size: "sm", className: "w-full sm:w-36", children: r(Vi, {}) }), r(Wi, { className: "z-100", children: [r(Er, { value: "inherit", children: "使用全局配置" }), r(Er, { value: "custom", children: "自定义例外" }), r(Er, { value: "skip", children: "跳过此角色" })] })] })] }), c === "custom" && r("div", { className: "mt-3 grid grid-cols-1 gap-2 sm:grid-cols-[1fr_1fr_1fr_auto]", children: [r("div", { className: "space-y-1", children: [r(pe, { className: "text-xs", children: "最高单价" }), r(de, { type: "number", min: "0", step: "0.01", value: d, onChange: (g) => h(g.target.value) })] }), r("div", { className: "space-y-1", children: [r(pe, { className: "text-xs", children: "重挂单价（0=原单价）" }), r(de, { type: "number", min: "0", step: "0.01", placeholder: "留空则继承全局", value: u, onChange: (g) => y(g.target.value) })] }), r("div", { className: "space-y-1", children: [r(pe, { className: "text-xs", children: "重挂固定股数" }), r(de, { type: "number", min: "0", step: "1", placeholder: "留空则继承全局", value: p, onChange: (g) => x(g.target.value) })] }), r(D, { type: "button", size: "sm", className: "self-end", onClick: _, children: "保存" })] })] });
  }
  function Lo({ orders: e = [], scanTime: t = null } = {}) {
    const n = Q((C) => C.userId), a = Q((C) => C.phase), l = Q((C) => C.initialized), i = Q((C) => C.baselineComplete), s = Q((C) => C.globalMaxPrice), o = Q((C) => C.replacePrice), c = Q((C) => C.replaceShares), d = Q((C) => C.trackedOrders), h = Q((C) => C.characterOverrides), u = Q((C) => C.clearCharacterOverride), y = ie(() => Object.entries(h).filter(([, C]) => C.skip).map(([C]) => Number(C)).sort((C, K) => C - K), [h]), p = Q((C) => C.pausedCharacters), x = Q((C) => C.lastCheckAt), v = Q((C) => C.lastCheckMessage), _ = Q((C) => C.progress), g = Q((C) => C.initializeAndCheck), f = Q((C) => C.updateGlobalLimits), b = Q((C) => C.resumeCharacter), [m, k] = N(0), [S, M] = N(0), [E, P] = N(0), [T, W] = N(""), $ = T;
    U(() => {
      k(s), M(o), P(c);
    }, [s, o, c]);
    const O = ie(() => {
      const C = $.trim().toLocaleLowerCase();
      if (!C) return [];
      const K = /* @__PURE__ */ new Map();
      return [...d, ...e].forEach((q) => {
        K.set(q.characterId, q.characterName);
      }), Object.keys(h).forEach((q) => {
        const re = Number(q);
        K.has(re) || K.set(re, `#${re}`);
      }), Array.from(K.entries()).map(([q, re]) => ({ characterId: q, characterName: re })).filter((q) => String(q.characterId).includes(C) || he(q.characterName).toLocaleLowerCase().includes(C)).sort((q, re) => q.characterId - re.characterId).slice(0, 20);
    }, [h, $, e, d]), z = _ && _.total > 0 ? Math.round(_.current / _.total * 100) : 0, F = async () => {
      if (m <= 0 || E <= 0) {
        ce("请填写大于 0 的最高单价和重挂固定股数");
        return;
      }
      try {
        await g(m, S, E, e, t), se.success("已建立初始基线，本次未下单");
      } catch (C) {
        ce(C instanceof Error ? C.message : "建立基线失败");
      }
    }, te = () => {
      if (m <= 0) {
        ce("最高单价必须大于 0");
        return;
      }
      f(m, Number(S), Number(E)), se.success("全局配置已更新");
    };
    return r("div", { className: "flex min-h-0 flex-col gap-3", children: n ? l ? r("div", { className: "flex flex-col gap-4", children: [r("section", { className: "space-y-2", children: [r("h3", { className: "flex items-center gap-2 text-sm font-semibold", children: [r("span", { className: "h-3.5 w-0.5 rounded-full bg-amber-500/70" }), "补单状态"] }), r("div", { className: "flex flex-col gap-3", children: [r("div", { className: "rounded-xl border bg-muted/20 p-4", children: [r("div", { className: "flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between", children: r("div", { className: "flex items-center gap-3", children: [r("div", { className: Y("flex size-10 items-center justify-center rounded-full", a === "checking" ? "bg-sky-500/10 text-sky-600" : "bg-amber-500/10 text-amber-600"), children: a === "checking" ? r(Ve, { className: "size-5 animate-spin" }) : r(bs, { className: "size-5" }) }), r("div", { children: [r("div", { className: "font-medium", children: a === "checking" ? "检查中" : "暂停中" }), r("div", { className: "text-xs text-muted-foreground", children: v || "等待对比挂单明细" })] })] }) }), a === "checking" && _ && r("div", { className: "mt-4 space-y-2", children: [r("div", { className: "flex justify-between text-xs", children: [r("span", { children: _.label }), r("span", { children: [_.current, "/", _.total] })] }), r(ar, { value: z })] })] }), r("div", { className: "grid grid-cols-2 gap-3 sm:grid-cols-4", children: [r("div", { className: "rounded-lg border p-3", children: [r("div", { className: "text-xs text-muted-foreground", children: "已建立基线" }), r("div", { className: "mt-1 text-lg font-semibold", children: i ? "是" : "否" })] }), r("div", { className: "rounded-lg border p-3", children: [r("div", { className: "text-xs text-muted-foreground", children: "跟踪订单" }), r("div", { className: "mt-1 text-lg font-semibold", children: d.length })] }), r("div", { className: "rounded-lg border p-3", children: [r("div", { className: "text-xs text-muted-foreground", children: "本轮进度" }), r("div", { className: "mt-1 text-lg font-semibold", children: _ ? `${_.current}/${_.total}` : "—" })] }), r("div", { className: "rounded-lg border p-3", children: [r("div", { className: "text-xs text-muted-foreground", children: "上次检查" }), r("div", { className: "mt-1 text-sm font-semibold", children: x ? Re(x, "simple", !0) : "未检查" })] })] }), Object.keys(p).length > 0 && r("div", { className: "rounded-lg border border-red-300/50 p-3", children: [r("div", { className: "mb-2 flex items-center gap-2 text-sm font-semibold text-red-600", children: [r(Ma, { className: "size-4" }), "已暂停的角色"] }), r("div", { className: "space-y-2", children: Object.entries(p).map(([C, K]) => r("div", { className: "flex items-center justify-between gap-3 rounded-md bg-red-500/5 p-2", children: [r("div", { className: "min-w-0", children: [r("div", { className: "truncate text-sm", children: ["角色 #", C] }), r("div", { className: "truncate text-xs text-muted-foreground", children: K.reason })] }), r(D, { size: "sm", variant: "outline", onClick: () => b(Number(C)), children: [r(Ea, {}), "恢复"] })] }, C)) })] })] })] }), r("section", { className: "space-y-2 border-t border-border/50 pt-4", children: [r("h3", { className: "flex items-center gap-2 text-sm font-semibold", children: [r("span", { className: "h-3.5 w-0.5 rounded-full bg-sky-500/70" }), "限额配置"] }), r("div", { className: "flex flex-col gap-4", children: [r("div", { className: "rounded-xl border p-4", children: [r("div", { className: "mb-3 flex items-center gap-2 text-sm font-semibold", children: [r(La, { className: "size-4" }), "全局配置"] }), r("div", { className: "grid grid-cols-1 gap-3 sm:grid-cols-[1fr_1fr_1fr_auto]", children: [r("div", { className: "space-y-1", children: [r(pe, { className: "text-xs", children: "最高单价" }), r(de, { type: "number", min: "0", step: "0.01", value: m || "", onChange: (C) => k(Number(C.target.value) || 0) })] }), r("div", { className: "space-y-1", children: [r(pe, { className: "text-xs", children: "重挂单价（0=原单价）" }), r(de, { type: "number", min: "0", step: "0.01", placeholder: "0 则沿用原挂单价", value: S || "", onChange: (C) => M(Number(C.target.value) || 0) })] }), r("div", { className: "space-y-1", children: [r(pe, { className: "text-xs", children: "重挂固定股数" }), r(de, { type: "number", min: "0", step: "1", placeholder: "留空则暂停自动补单", value: E || "", onChange: (C) => P(Math.floor(Number(C.target.value)) || 0) })] }), r(D, { className: "self-end", onClick: te, children: "保存" })] }), r("div", { className: "mt-2 text-xs text-muted-foreground", children: "「最高单价」为护栏：超过它的挂单会被跳过。每个角色每轮最多补一张，有其他买单时跳过。「重挂单价」填 0 则沿用原挂单价格，多张全部成交时优先选符合条件的最低价。「重挂固定股数」为每次重挂的目标股数，填 0 时自动补单整体暂停，不撤单也不补单。" })] }), r("div", { className: "space-y-2", children: [r("div", { className: "flex items-center justify-between", children: [r("div", { className: "text-sm font-semibold", children: "角色例外" }), r("div", { className: "text-xs text-muted-foreground", children: "按名称或 ID 搜索" })] }), r("div", { className: "relative", children: [r(Kt, { className: "pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" }), r(de, { value: T, onChange: (C) => W(C.target.value), placeholder: "输入角色名称或 ID", className: "pl-8" })] }), $.trim() ? O.length === 0 ? r("div", { className: "rounded-lg border p-5 text-center text-sm text-muted-foreground", children: "未找到匹配的已跟踪角色。" }) : r(Z, { children: [r("div", { className: "text-xs text-muted-foreground", children: ["显示 ", O.length, " 条匹配结果"] }), O.map((C) => r(Eo, { characterId: C.characterId, characterName: C.characterName, globalMaxPrice: s, globalReplacePrice: o, globalReplaceShares: c }, C.characterId))] }) : r("div", { className: "rounded-lg border p-5 text-center text-sm text-muted-foreground", children: "输入角色名称或 ID 后显示匹配的角色，最多显示 20 条。" }), y.length > 0 && r("div", { className: "space-y-1 pt-1", children: [r("div", { className: "text-xs text-muted-foreground", children: ["已剔除（", y.length, "），点击恢复自动补单"] }), r("div", { className: "flex flex-wrap gap-1", children: y.map((C) => r("button", { type: "button", onClick: () => u(C), title: "点击恢复自动补单", className: "inline-flex items-center gap-1 rounded-full border px-2 py-1 text-xs hover:bg-muted", children: ["#", C, r(Ea, { className: "size-3" })] }, C)) })] })] })] })] }), r(Ao, {})] }) : r("div", { className: "space-y-4", children: [r("div", { className: "rounded-lg border border-amber-300/60 bg-amber-50/60 p-3 text-xs text-amber-800 dark:bg-amber-950/20 dark:text-amber-300", children: "先点击「重新统计」，再建立基线。后续补单前会核对实时委托，同一角色同一价格每轮最多补一张。" }), r("div", { className: "grid grid-cols-1 gap-3 sm:grid-cols-3", children: [r("div", { className: "space-y-1.5", children: [r(pe, { children: "全局最高单价" }), r(xt, { value: m, minValue: 0, onChange: (C) => k(Number(C) || 0) })] }), r("div", { className: "space-y-1.5", children: [r(pe, { children: "重挂单价（0=原单价）" }), r(xt, { value: S, minValue: 0, onChange: (C) => M(Number(C) || 0) })] }), r("div", { className: "space-y-1.5", children: [r(pe, { children: "重挂固定股数" }), r(xt, { value: E, minValue: 0, onChange: (C) => P(Math.floor(Number(C)) || 0) })] })] }), r(D, { className: "w-full", disabled: a === "checking", onClick: F, children: [a === "checking" ? r(Ve, { className: "animate-spin" }) : r(xs, {}), "建立基线并保持暂停"] })] }) : r("div", { className: "rounded-lg border p-6 text-center text-sm text-muted-foreground", children: "请先登录小圣杯。" }) });
  }
  const zo = (e, t, n) => ({ ...e, at: Date.now(), complete: t, failed: n }), Po = Xa, Oo = Ka;
  async function To(e) {
    var t;
    const n = await Xi(200, e?.signal);
    if (n.State !== 0) throw new Error(n.Message ?? "获取全部买单失败");
    const a = n.Value, l = /* @__PURE__ */ new Map();
    a.forEach((x) => {
      l.set(x.CharacterId, x.Name || `#${x.CharacterId}`);
    });
    const i = /* @__PURE__ */ new Map();
    let s = 0, o = 0, c = 0;
    const d = a.length, h = Math.min(Math.max(1, e?.workers ?? Po), Math.max(1, d)), u = It(e?.perSecond ?? Oo), y = Array.from({ length: h }, async () => {
      for (var x, v, _, g, f; !((x = e?.signal) != null && x.aborted); ) {
        const b = s;
        if (s += 1, b >= d) return;
        const m = a[b];
        try {
          if (await u(), (v = e?.signal) != null && v.aborted) return;
          const k = await bt(m.CharacterId, e?.signal);
          k.State === 0 && Array.isArray((_ = k.Value) == null ? void 0 : _.Bids) ? i.set(m.CharacterId, k.Value) : c += 1;
        } catch {
          c += 1;
        }
        if ((g = e?.signal) != null && g.aborted) return;
        o += 1, (f = e?.onProgress) == null || f.call(e, Math.min(o, d), d);
      }
    });
    await Promise.all(y);
    const p = ((t = e?.signal) == null ? void 0 : t.aborted) !== !0 && c === 0 && o === d;
    return zo({ characters: a, tradingByCharacter: i, nameById: l }, p, c);
  }
  const Ll = "tinygrail-magic:bid-stat-history", on = "tinygrail-magic:bid-stat-last", Do = () => {
    try {
      const e = localStorage.getItem(Ll);
      if (!e) return [];
      const t = JSON.parse(e);
      return Array.isArray(t) ? Xr(t.filter((n) => n && [n.amount, n.orders, n.shares, n.characters].every(Number.isFinite))) : [];
    } catch {
      return [];
    }
  }, Vo = (e) => {
    try {
      localStorage.setItem(Ll, JSON.stringify(e));
    } catch {
    }
  }, jo = (e) => {
    if (!e || typeof e != "object") return !1;
    const t = e;
    return typeof t.key == "string" && typeof t.characterId == "number" && typeof t.characterName == "string" && typeof t.level == "number" && typeof t.orderId == "number" && typeof t.price == "number" && typeof t.amount == "number" && typeof t.total == "number" && typeof t.type == "number";
  }, Wo = () => {
    try {
      const e = localStorage.getItem(on);
      if (!e) return null;
      const t = JSON.parse(e);
      if (!t || !Array.isArray(t.rows) || !Array.isArray(t.levels) || !t.total) return null;
      const n = t.rows;
      if (!n.length || !n.every(jo) || n.length !== t.total.orders || !t.levels.every((l) => l && Number.isFinite(l.level) && Number.isFinite(l.count))) return null;
      const a = t.total;
      return { userId: t.userId, time: typeof t.time == "string" ? t.time : (/* @__PURE__ */ new Date()).toISOString(), rows: n, total: { orders: Number(a.orders) || 0, shares: Number(a.shares) || 0, amount: Number(a.amount) || 0, characters: Number(a.characters) || 0 }, levels: t.levels };
    } catch {
      return null;
    }
  }, Fo = (e) => {
    try {
      localStorage.setItem(on, JSON.stringify(e));
    } catch {
    }
  };
  function Bo({ open: e, onOpenChange: t }) {
    const n = Q((w) => w.replenishFromSnapshot), [a] = N(Wo), [l, i] = N(() => a?.rows ?? []), [s, o] = N(() => a?.total ?? { orders: 0, shares: 0, amount: 0, characters: 0 }), [c, d] = N(() => a?.levels ?? []), [h, u] = N(() => a?.time ?? null), [y, p] = N(() => (a?.rows.length ?? 0) > 0), [x, v] = N(Do), [_, g] = N(!1), [f, b] = N(null), [m, k] = N(!1), [S, M] = N(!1), [E, P] = N("total"), [T, W] = N("desc"), [$, O] = N(null), [z, F] = N(""), [te, C] = N(""), [K, q] = N(null), [re, Se] = N(() => (a?.rows.length ?? 0) > 0), [R, ue] = N(null), [be, at] = N(!1), [I, J] = N(null), ee = Q((w) => w.phase === "checking"), B = Q((w) => w.userId), [Me, ur] = N(a?.userId), Pe = !!Me && Me !== B, L = K !== null || ee || be, { progress: G, setProgress: Ne, notice: Ue, setNotice: At, start: lt, finish: cn, interrupt: it } = nr(e, re), $e = G !== null, [Et, hr] = N({}), Go = Q((w) => w.trackedOrders), mr = Object.keys(Et).length > 0, Ol = ie(() => l.map(({ characterId: w, characterName: V, level: H, orderId: oe, price: Ae, amount: zt, type: Pt }) => ({ characterId: w, characterName: V, level: H, orderId: oe, price: Ae, amount: zt, type: Pt })), [l]);
    U(() => {
      if (!e || !B || !h) return;
      const w = () => {
        try {
          const V = _t(B), H = {};
          for (const { key: oe } of l) {
            const Ae = V[oe];
            Ae && Ae.at >= Date.parse(h) && (H[oe] = Ae.status);
          }
          hr(H);
        } catch {
          At("读取委托操作记录失败，请核对委托。");
        }
      };
      return w(), window.addEventListener("storage", w), () => window.removeEventListener("storage", w);
    }, [e, B, h, l]), U(() => {
      if (!e) return;
      const w = er(B);
      J(w ? { time: w.time, orders: w.orders, scanTime: w.scanTime } : null);
    }, [e, B, Go]), U(() => {
      Vo(x);
    }, [x]);
    const dn = ie(() => {
      const w = T === "desc" ? -1 : 1;
      return [...l].sort((V, H) => {
        switch (E) {
          case "current":
            return xe(V.current) ? xe(H.current) ? (V.current - H.current) * w : -1 : xe(H.current) ? 1 : 0;
          case "amount":
            return (V.amount - H.amount) * w;
          case "price":
            return (V.price - H.price) * w;
          case "name":
            return he(V.characterName).localeCompare(he(H.characterName)) * w;
          case "total":
          default:
            return (V.total - H.total) * w;
        }
      });
    }, [l, T, E]), st = ie(() => R === null ? dn : dn.filter((w) => St(w.level) === R), [dn, R]), un = ie(() => Hs(st), [st]), hn = ie(() => m ? st.filter((w) => un.has(w.characterId)) : st, [st, m, un]), Tl = ie(() => hn.filter(tl), [hn]), mn = S ? Tl : hn, Yo = st.some((w) => !xe(w.current));
    U(() => {
      b(null);
    }, [E, T, R, S, m, y, e]), U(() => {
      R !== null && (l.some((w) => St(w.level) === R) || ue(null));
    }, [l, R]);
    function Zo(w, V) {
      const H = [];
      let oe = 0, Ae = 0, zt = 0, Pt = 0;
      const pn = /* @__PURE__ */ new Map();
      w.characters.forEach((ye) => {
        const ct = w.tradingByCharacter.get(ye.CharacterId);
        if (!ct) return;
        const Fl = ct.Bids.filter((ke) => ke.Amount > 0);
        if (Fl.length === 0) return;
        Pt += 1;
        const vn = Number(ye.Level) || 0;
        pn.set(vn, (pn.get(vn) ?? 0) + 1);
        const oc = ye.Name || `#${ye.CharacterId}`;
        Fl.forEach((ke) => {
          H.push({ key: `${ye.CharacterId}-${ke.Id}`, characterId: ye.CharacterId, characterName: oc, level: vn, orderId: ke.Id, price: ke.Price, current: xe(ye.Current) ? ye.Current : null, amount: ke.Amount, total: ke.Price * ke.Amount, type: ke.Type }), oe += 1, Ae += ke.Amount, zt += ke.Price * ke.Amount;
        });
      });
      const gn = Array.from(pn.entries()).map(([ye, ct]) => ({ level: ye, count: ct })).sort((ye, ct) => ct.level - ye.level), Wl = { orders: oe, shares: Ae, amount: zt, characters: Pt }, pr = (/* @__PURE__ */ new Date()).toISOString();
      if (!re && H.length > 0 && p(!0), O(null), hr({}), b(null), i(H), o(Wl), d(gn), u(pr), ur(B), H.length > 0) Fo({ userId: B, time: pr, rows: H, total: Wl, levels: gn });
      else try {
        localStorage.removeItem(on);
      } catch {
      }
      v((ye) => Xr([{ id: ve(pr), time: pr, amount: zt, orders: oe, shares: Ae, characters: Pt, levels: gn }, ...ye]));
    }
    async function Ko() {
      if ($e || L) return;
      const w = lt({ current: 0, total: 0 });
      if (w) try {
        const V = await To({ onProgress: (H, oe) => Ne({ current: H, total: oe }), signal: w });
        if (w.aborted) return;
        if (!V.complete) {
          if (!V.failed) return it();
          throw new Error(`统计不完整，${V.failed} 个角色读取失败`);
        }
        Zo(V, !0), Se(!0);
      } catch (V) {
        if (w.aborted) return;
        const H = V instanceof Error ? V.message : "统计买单金额失败", oe = re ? `${H}，已保留上一次结果` : H;
        At(oe), ce(oe);
      } finally {
        cn(w);
      }
    }
    const Xo = (w) => {
      E === w ? W((V) => V === "desc" ? "asc" : "desc") : (P(w), W("desc"));
    }, Qo = async () => {
      if (!(L || $e || !re || !h || !B || Pe)) {
        at(!0);
        try {
          await n(Ol, h), se.info(Q.getState().lastCheckMessage);
        } catch (w) {
          ce(w instanceof Error ? w.message : "补单失败");
        } finally {
          at(!1);
        }
      }
    }, ec = (w) => {
      O(w.key), F(String(w.price)), C(String(w.amount));
    }, Dl = () => {
      O(null), q(null);
    }, tc = async (w) => {
      const V = Number(z);
      if ($e || L) return;
      const H = Number(te);
      if (!Number.isFinite(V) || V <= 0) {
        ce("单价必须是大于 0 的数字");
        return;
      }
      if (!Number.isSafeInteger(H) || H <= 0) {
        ce("股数必须是大于 0 的整数");
        return;
      }
      if (V === w.price && H === w.amount) {
        Dl();
        return;
      }
      if (!(!B || !h || Pe || Et[w.key])) {
        b(null), q(w.key);
        try {
          await As(B, w, V, H, h), hr((oe) => ({ ...oe, [w.key]: "已改单" })), se.success(`已改单 ₵${X(V)} × ${A(H)}，未重新统计`);
        } catch (oe) {
          ce(oe instanceof Error ? oe.message : "修改挂单失败"), hr((Ae) => ({ ...Ae, [w.key]: "待核对" }));
        } finally {
          O(null), q(null);
        }
      }
    }, fn = [...x].reverse(), fr = x[0], ot = Gr(c.length > 0 ? c : fr?.levels ?? []), Vl = c.length === 0 && ot.length > 0, rc = c.length > 0 ? s.characters : fr?.characters ?? 0, jl = ot.map((w) => ({ label: We(w.level), value: w.count, color: sr(w.level) })), nc = R === null ? null : (() => {
      const w = ot.findIndex((V) => V.level === R);
      return w === -1 ? null : w;
    })(), ac = fn.map((w) => ve(w.time)), lc = fn.map((w) => w.amount), ic = fn.map((w) => w.shares), Lt = (w, V) => r("button", { type: "button", onClick: () => Xo(w), className: Y("flex items-center gap-0.5 rounded px-1 py-0.5 transition-colors hover:bg-muted/60 hover:text-foreground", E === w ? "font-medium text-foreground" : "text-muted-foreground"), children: [V, E === w && (T === "desc" ? r(Ee, { className: "size-3" }) : r(Le, { className: "size-3" }))] }), sc = (w) => r("div", { className: "border-b border-border/40 transition-colors last:border-0 hover:bg-muted/30", children: [r("div", { className: "tg-order-row grid items-center gap-x-2 px-2 py-1.5 text-xs", children: [r(Kr, { characterId: w.characterId, name: he(w.characterName), level: w.level, expanded: f === w.key, onToggle: () => b((V) => V === w.key ? null : w.key) }), r("span", { className: tl(w) ? "text-amber-300" : "text-muted-foreground", children: ["₵", X(w.price)] }), r("span", { className: "tg-current", children: xe(w.current) ? `₵${X(w.current)}` : "—" }), r("span", { className: "text-muted-foreground", children: A(w.amount) }), r("span", { className: "text-right font-medium tabular-nums", children: ["₵", X(w.total, { useWUnit: !0 })] }), r("span", { className: "flex justify-end", children: r(D, { size: "sm", variant: "ghost", className: "h-6 px-1.5 text-[11px]", disabled: $e || L || Pe || !B || !!Et[w.key], onClick: () => $ === w.key ? Dl() : ec(w), children: Et[w.key] ?? r(Z, { children: [$ === w.key ? r(Dr, {}) : r($a, {}), "改单"] }) }) })] }), f === w.key && r(hl, { characterId: w.characterId }, w.key), $ === w.key && r("div", { className: "mx-2 mb-2 flex flex-col gap-2 rounded-lg border border-border/50 bg-muted/20 p-2 sm:flex-row sm:items-end", children: [r("div", { className: "flex-1 space-y-1", children: [r(pe, { className: "text-xs", children: "新单价" }), r(de, { type: "number", min: "0", step: "0.01", value: z, onChange: (V) => F(V.target.value) })] }), r("div", { className: "flex-1 space-y-1", children: [r(pe, { className: "text-xs", children: "新股数" }), r(de, { type: "number", min: "1", step: "1", value: te, onChange: (V) => C(V.target.value) })] }), r(D, { size: "sm", disabled: $e || L || Pe || !B || !!Et[w.key], onClick: () => tc(w), children: [K === w.key ? r(Ve, { className: "animate-spin" }) : r(gs, {}), "撤单并重挂"] })] })] }, w.key);
    return r(gt, { open: e, onOpenChange: (w) => {
      if (!w && (K || be)) {
        se.info("请等待当前挂单操作完成");
        return;
      }
      w || it(), t(w);
    }, children: r(vt, { "data-tool": "buy", "aria-label": "买入挂单金额", className: "sm:max-w-4xl", children: [r(wt, { icon: De, title: "买入挂单金额", description: "手动刷新统计，明细保存在当前浏览器。", children: r(Pa, { label: "重新统计", loading: $e, disabled: L, interrupt: it, run: Ko, count: x.length, expanded: _, toggle: () => g((w) => !w) }) }), r("div", { className: "tg-body", children: [r(kt, { message: Ue }), mr && r("p", { role: "status", className: "text-xs text-amber-300", children: "挂单已操作，明细和汇总仍为上次统计值。点击「重新统计」后可按最新明细补单。" }), Pe && B && r("p", { className: "text-xs text-amber-400", children: "上次明细属于其他账号，请先重新统计。" }), _ && r(me, { icon: Zt, title: "历史与走势", hint: `${x.length} 期`, action: x.length > 0 ? r(D, { size: "sm", variant: "ghost", className: "h-7 text-xs text-muted-foreground", onClick: () => v([]), children: "清空" }) : null, children: r("div", { className: "grid grid-cols-1 gap-3 sm:grid-cols-2", children: [r("div", { className: "flex min-w-0 flex-col", children: [r("div", { className: "mb-1 text-sm font-semibold", children: "挂单金额与总股数走势" }), r(Zr, { values: lc, barValues: ic, labels: ac, lineColor: "#f59e0b", barColor: "#3b82f6", lineLabel: "挂单金额", barLabel: "总股数", height: 144, formatValue: (w) => `₵${X(w, { useWUnit: !0 })}`, formatTick: (w) => `₵${X(w, { useWUnit: !0 })}`, barFormatValue: (w) => `${A(w)} 股`, barFormatTick: (w) => A(w) })] }), r("div", { className: "flex min-w-0 flex-col items-center", children: [r("div", { className: "mb-1 self-start text-sm font-semibold", children: "角色等级分布" }), jl.length > 0 ? r(Z, { children: [r(Jr, { slices: jl, size: 136, thickness: 17, centerValue: String(rc), centerLabel: "角色数", unit: "个角色", selectedIndex: nc, onSelect: (w) => {
      var V;
      if (Vl) return;
      const H = w === null ? null : ((V = ot[w]) == null ? void 0 : V.level) ?? null;
      ue(H), H !== null && p(!0);
    } }), r("div", { className: "mt-1 text-xs text-muted-foreground", children: Vl ? r(Z, { children: ["按等级从高到低排列，共", " ", ot.length, " 档（上次统计）"] }) : R !== null ? r(Z, { children: ["已筛选 ", We(R), "，再点一次取消"] }) : r(Z, { children: ["按等级从高到低排列，共", " ", ot.length, " ", "档，点击等级可筛选明细"] }) })] }) : r("div", { className: "flex h-[168px] w-full flex-col items-center justify-center gap-1 rounded-lg border border-dashed text-xs text-muted-foreground", children: [r("span", { children: "暂无角色等级数据" }), r("span", { className: "text-[11px] opacity-70", children: "点击「重新统计」后显示" })] })] }), x.length > 0 && r("div", { className: "sm:col-span-2", children: [r("div", { className: "mb-1 text-[11px] font-medium text-muted-foreground", children: "北京时间周日 00:00 切换周期，每期保留最后一次完整统计。" }), r("div", { className: "flex max-h-36 flex-col divide-y divide-border/50 overflow-y-auto rounded-lg border border-border/50", children: x.map((w, V) => {
      const H = x[V + 1], oe = H ? w.amount - H.amount : null;
      return r("div", { className: "flex flex-row items-center justify-between gap-x-2 px-2 py-1.5 text-xs transition-colors hover:bg-muted/30", children: [r("div", { className: "flex min-w-0 flex-1 flex-col", children: [r("span", { className: "truncate font-medium", children: Re(w.time, "simple") }), r("span", { className: "truncate text-[11px] text-muted-foreground", children: [w.orders, " 张 /", " ", A(w.shares), " 股 / ", w.characters, " 角色"] })] }), r("span", { className: "w-24 shrink-0 text-right font-medium tabular-nums", children: ["₵", X(w.amount, { useWUnit: !0 })] }), r("span", { className: Y("w-20 shrink-0 text-right tabular-nums", Ta(oe)), children: Oa(oe) })] }, w.id);
    }) })] })] }) }), r(me, { icon: De, title: "本次统计", hint: h ? `统计于 ${Re(h, "simple", !0)}` : void 0, children: $e ? r("div", { className: "flex flex-col gap-2", children: [r("div", { className: "flex flex-row items-center gap-x-2 text-xs text-muted-foreground", children: [r(Ve, { className: "size-3 animate-spin" }), "正在统计 ", G.current, "/", G.total, " ", "个角色…"] }), r("div", { className: "h-1 w-full overflow-hidden rounded-full bg-muted", children: r("div", { className: "h-full rounded-full bg-amber-500/70 transition-all", style: { width: `${G.total > 0 ? Math.min(100, Math.round(G.current / G.total * 100)) : 5}%` } }) })] }) : re ? r("div", { className: "grid grid-cols-2 gap-2 sm:grid-cols-4", children: [r(ge, { icon: De, label: "合计金额", tone: "amount", value: `₵${X(s.amount, { useWUnit: !0 })}` }), r(ge, { icon: we, label: "挂单张数", value: `${A(s.orders)} 张` }), r(ge, { icon: Ze, label: "合计股数", value: `${A(s.shares)} 股` }), r(ge, { icon: Tr, label: "涉及角色", value: `${A(s.characters)} 个` })] }) : r(Ce, { icon: De, title: "尚未统计", hint: "点击「重新统计」获取当前挂单", className: "py-4" }) }), r(me, { className: "tg-bid-section", icon: ps, title: "挂单明细", hint: `${R === null ? "" : We(R) + " · "}${mn.length} / ${l.length} 张`, action: r("div", { className: "flex flex-wrap items-center gap-1", children: [r(D, { size: "sm", variant: m ? "default" : "secondary", className: "h-7 text-xs", "aria-pressed": m, title: "只看有多张买单的角色，按角色编号判断", onClick: () => {
      k((w) => !w), p(!0);
    }, children: ["重复角色 · ", un.size] }), r(D, { size: "sm", variant: S ? "default" : "secondary", className: "h-7 text-xs", "aria-pressed": S, onClick: () => {
      M((w) => !w), p(!0);
    }, children: ["低于现价 · ", Tl.length] }), (R !== null || S || m) && r(D, { size: "sm", variant: "ghost", className: "h-7 text-xs", onClick: () => {
      ue(null), M(!1), k(!1);
    }, children: [r(Dr, {}), "清除筛选"] }), r(D, { size: "sm", variant: "ghost", className: "h-7 text-xs", onClick: () => p((w) => !w), children: [y ? r(Le, {}) : r(Ee, {}), y ? "收起" : "展开"] })] }), children: [y && r("div", { className: "tg-orders rounded-lg border border-border/50", children: [r("div", { className: "tg-order-head grid gap-x-2 rounded-t-lg border-b border-border/60 bg-muted/50 px-2 py-1.5 text-[11px] text-muted-foreground", children: [Lt("name", "角色"), Lt("price", "买入价"), Lt("current", "现价"), Lt("amount", "股数"), Lt("total", "总金额"), r("span", { className: "text-right", children: "操作" })] }), !re && !$e ? r(Ce, { icon: we, title: "尚未统计", hint: "点击上方「重新统计」开始", className: "m-2 border-0" }) : mn.length === 0 && !$e ? r(Ce, { icon: Ze, title: S ? "没有低于现价的挂单" : m ? "没有重复挂单的角色" : R !== null ? `${We(R)} 没有买入挂单` : "暂无买入挂单", hint: R !== null || S || m ? "点击上方「清除筛选」查看全部" : void 0, className: "m-2 border-0" }) : r(Ge, { height: 288, data: mn, resetKey: `${E}-${T}-${R ?? "all"}-${S}-${m}`, renderItem: (w) => sc(w) })] }), r("div", { className: "mt-2 text-[11px] text-muted-foreground", children: ["点击角色名查看买卖单。现价取自上次统计，改单会先撤销原单再重挂。", Yo && r("span", { className: "text-amber-300", children: " 部分现价缺失，未参与筛选，请重新统计。" })] })] }), r(me, { icon: Ke, title: "自动补单", children: r("div", { children: [r("div", { className: "mb-2 flex flex-wrap items-center justify-between gap-2", children: [r("div", { className: "min-w-0", children: r("div", { className: "text-[11px] text-muted-foreground", children: I ? `基准：${Re(I.time, "simple", !0)}（${I.orders} 张）` : "尚无基准，首次补单会先记录当前明细" }) }), r(D, { size: "sm", variant: "secondary", disabled: !re || mr || I?.scanTime === h || $e || L || Pe || !B || !I && l.length === 0, onClick: Qo, children: [be ? r(Ve, { className: "animate-spin" }) : r(Ke, {}), mr || I?.scanTime === h ? "请先重新统计" : I ? "根据上次明细补单" : "记录当前明细为基准"] })] }), r("fieldset", { disabled: $e || L || Pe, className: "min-w-0", children: r(Lo, { orders: Ol, scanTime: mr ? null : h }) })] }) })] })] }) });
  }
  const Uo = [{ key: "buy", label: "买入挂单", hint: "金额统计与自动补单", icon: De }, { key: "auction", label: "竞拍查询", hint: "按出价测算竞拍总额", icon: Yt }, { key: "temple", label: "建塔补充", hint: "按目标等级计算所需股数", icon: Ze }, { key: "guidepost", label: "虚空道标", hint: "筛选高价买单与使用道标", icon: ze }, { key: "stardust", label: "星光碎片", hint: "分批补充圣殿固定资产", icon: za }];
  function Ho() {
    const [e, t] = N(!1), [n, a] = N(null), l = Q((o) => o.hydrateForUser);
    U(() => {
      let o = !1;
      return Jt().then((c) => {
        var d;
        if (o) return;
        const h = c.State === 0 && (d = c.Value) != null && d.Id ? c.Value.Id : null;
        l(h);
      }).catch(() => {
        o || l(null);
      }), () => {
        o = !0;
      };
    }, [l]);
    const i = fe(null), s = fe(null);
    return U(() => {
      if (!e) return;
      const o = (d) => {
        var h;
        (h = i.current) != null && h.contains(d.target) || t(!1);
      }, c = (d) => {
        var h;
        d.key === "Escape" && (t(!1), (h = s.current) == null || h.focus());
      };
      return document.addEventListener("pointerdown", o), document.addEventListener("keydown", c), () => {
        document.removeEventListener("pointerdown", o), document.removeEventListener("keydown", c);
      };
    }, [e]), r(Z, { children: [r("div", { ref: i, className: "tg-dock", children: [r("button", { type: "button", className: "tg-launch", ref: s, "aria-expanded": e, "aria-controls": e ? "tg-tool-list" : void 0, title: "小圣杯工具集", onClick: () => t((o) => !o), children: [e ? r(Dr, {}) : r(we, {}), "工具"] }), e && r("nav", { "aria-label": "小圣杯工具", id: "tg-tool-list", children: [r("div", { className: "tg-menu-title", children: "小圣杯工具集" }), Uo.map(({ key: o, label: c, hint: d, icon: h }) => r("button", { type: "button", "data-tool": o, onClick: () => {
      var u;
      (u = s.current) == null || u.focus(), t(!1), a(o);
    }, children: [r("span", { className: "tg-icon", children: r(h, {}) }), r("span", { children: [c, r("small", { children: d })] }), r(Sa, { className: "tg-arrow" })] }, o))] })] }), r(Ss, { open: n === "stardust", onOpenChange: (o) => a(o ? "stardust" : null) }), r(Bo, { open: n === "buy", onOpenChange: (o) => a(o ? "buy" : null) }), r(Mo, { open: n === "auction", onOpenChange: (o) => a(o ? "auction" : null) }), r(No, { open: n === "guidepost", onOpenChange: (o) => a(o ? "guidepost" : null) }), r(mo, { open: n === "temple", onOpenChange: (o) => a(o ? "temple" : null) }), r($i, {})] });
  }
  function qo(e, t) {
    let n;
    const a = new MutationObserver(l);
    function l() {
      const i = document.body;
      i !== n && (a.disconnect(), a.observe(document.documentElement, { childList: !0 }), i && a.observe(i, { childList: !0 }), n = i), i && (e.parentNode !== i && i.appendChild(e), t.parentNode !== i && i.appendChild(t));
    }
    l(), window.addEventListener("pageshow", l);
  }
  const Ro = ["tinygrail-tools-portal", "tinygrail-tools-launcher"], Jo = () => {
    Ro.forEach((e) => {
      var t;
      (t = document.getElementById(e)) == null || t.classList.add("dark");
    });
  }, zl = "tinygrail-tools-launcher", Pl = () => {
    if (document.getElementById(zl)) return;
    const e = document.createElement("div");
    e.id = "tinygrail-tools-portal", e.className = "tinygrailMagic", Ei(e), Ti(e);
    const t = document.createElement("div");
    t.id = zl, t.className = "tinygrailMagic", qo(e, t), Jo(), xi.createRoot(t).render(r(gi.StrictMode, { children: r(Ho, {}) }));
  };
  window.self === window.top && (document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", Pl, { once: !0 }) : Pl());
})();
