import{n}from"./rolldown-runtime-Cn6zMrT5.js";import{M as t,N as e,c,i,n as b,s,x}from"./blocks-DEIg3b0J.js";import{a,c as y,d,f,g,h,i as C,l,m,n as _,o,p,r,s as v,t as S,u}from"./button.stories-C88ysPa9.js";function _createMdxContent(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,...e(),...n.components};return w.jsxs(w.Fragment,{children:[w.jsx(s,{of:h}),`
`,w.jsx(t.h1,{id:`button`,children:`Button`}),`
`,w.jsx(t.p,{children:`An action, such as submitting, opening, or toggling. It is the Button component of the design system in Penpot, and Header and Mobile menu hold it.`}),`
`,w.jsx(b,{of:a}),`
`,w.jsx(i,{of:a}),`
`,w.jsx(t.h2,{id:`placing-a-button`,children:`Placing a button`}),`
`,w.jsxs(t.p,{children:[`Button is an attribute on `,w.jsx(t.code,{children:`<button>`}),` or `,w.jsx(t.code,{children:`<a>`}),`, so the element keeps its native semantics and keyboard behavior. Use `,w.jsx(t.code,{children:`<button>`}),` for an action on the page, and `,w.jsx(t.code,{children:`<a>`}),` with `,w.jsx(t.code,{children:`routerLink`}),` or `,w.jsx(t.code,{children:`href`}),` for one that goes to another page; Button needs no router:`]}),`
`,w.jsx(t.pre,{children:w.jsx(t.code,{className:`language-html`,children:`<button dma-button type="button" (click)="save()">Save</button>

<a dma-button routerLink="/maps/new">New map</a>
`})}),`
`,w.jsxs(t.p,{children:[`A button on `,w.jsx(t.code,{children:`<a>`}),` looks the same as one on `,w.jsx(t.code,{children:`<button>`}),`:`]}),`
`,w.jsx(b,{of:C}),`
`,w.jsxs(t.p,{children:[`A `,w.jsx(t.code,{children:`<button>`}),` in a form submits it unless it has `,w.jsx(t.code,{children:`type="button"`}),`, as in any form, and Button keeps that behavior. Set `,w.jsx(t.code,{children:`type`}),` on every `,w.jsx(t.code,{children:`<button dma-button>`}),`: `,w.jsx(t.code,{children:`type="submit"`}),` on the button that submits its form, and `,w.jsx(t.code,{children:`type="button"`}),` on every other one. The `,w.jsx(t.code,{children:`button-has-type`}),` lint rule fails a button without a `,w.jsx(t.code,{children:`type`}),`.`]}),`
`,w.jsx(t.h2,{id:`kind`,children:`Kind`}),`
`,w.jsxs(t.p,{children:[w.jsx(t.code,{children:`kind`}),` picks how the button looks, and an unknown value draws the default. Each kind draws a default, a hover, and a focus state.`]}),`
`,w.jsx(t.h3,{id:`primary`,children:`Primary`}),`
`,w.jsxs(t.p,{children:[w.jsx(t.code,{children:`ButtonKind.Primary`}),`, the default, marks the main action of a view. Use one primary button per view, so the reader sees at once what the view is for.`]}),`
`,w.jsx(b,{of:v}),`
`,w.jsx(t.h3,{id:`secondary`,children:`Secondary`}),`
`,w.jsxs(t.p,{children:[w.jsx(t.code,{children:`ButtonKind.Secondary`}),` marks the other calls to action of a view. It draws a strong border and no fill until hover.`]}),`
`,w.jsx(b,{of:d}),`
`,w.jsx(b,{of:p}),`
`,w.jsx(t.h3,{id:`quiet`,children:`Quiet`}),`
`,w.jsxs(t.p,{children:[w.jsx(t.code,{children:`ButtonKind.Quiet`}),` marks the tools in the header and menu, such as the Menu and GitHub buttons of Header and the Close button of Mobile menu. It draws the lighter border of a control and no fill until hover.`]}),`
`,w.jsx(b,{of:y}),`
`,w.jsx(b,{of:u}),`
`,w.jsx(t.h2,{id:`icons`,children:`Icons`}),`
`,w.jsxs(t.p,{children:[`Place a `,w.jsx(t.code,{children:`dma-icon-*`}),` before the label to lead it, or after it to trail it. The button needs no input for it: it draws the icon 24 px, 8 px from the label, and in the color of the label.`]}),`
`,w.jsx(t.pre,{children:w.jsx(t.code,{className:`language-html`,children:`<button dma-button type="button"><dma-icon-plus />New map</button>
`})}),`
`,w.jsx(b,{of:_}),`
`,w.jsx(b,{of:m}),`
`,w.jsxs(t.p,{children:[`An icon hides itself from assistive technology, so a button with an icon of its own needs an `,w.jsx(t.code,{children:`aria-label`}),` to name it. It keeps the padding of a button with a label.`]}),`
`,w.jsx(t.pre,{children:w.jsx(t.code,{className:`language-html`,children:`<button dma-button type="button" kind="quiet" aria-label="Close"><dma-icon-close /></button>
`})}),`
`,w.jsx(b,{of:S}),`
`,w.jsx(t.h2,{id:`width`,children:`Width`}),`
`,w.jsx(t.p,{children:`Below the desktop breakpoint, a button fills a block, column, or grid container, as the GitHub button of Mobile menu does. In a flex row, it keeps the width of its content, as the Menu button of Header does. From the breakpoint up, every button keeps the width of its content.`}),`
`,w.jsx(b,{of:r,story:{inline:!1,height:`10rem`}}),`
`,w.jsx(t.h2,{id:`focus`,children:`Focus`}),`
`,w.jsx(t.p,{children:`Every kind draws the focus ring outside itself on keyboard focus, and keeps the look of its default state.`}),`
`,w.jsx(b,{of:o}),`
`,w.jsx(b,{of:f}),`
`,w.jsx(b,{of:l}),`
`,w.jsx(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,w.jsxs(t.p,{children:[`The projected content names the button to assistive technology, unless the button has an `,w.jsx(t.code,{children:`aria-label`}),`, and the element keeps its role: `,w.jsx(t.code,{children:`button`}),` on `,w.jsx(t.code,{children:`<button>`}),`, and `,w.jsx(t.code,{children:`link`}),` on `,w.jsx(t.code,{children:`<a>`}),`. Every kind meets the 44 px target size.`]}),`
`,w.jsx(t.h2,{id:`testing`,children:`Testing`}),`
`,w.jsxs(t.p,{children:[w.jsx(t.code,{children:`ButtonHarness`}),` from `,w.jsx(t.code,{children:`@critsource/ui-web/testing`}),` reads a button in a test: its text, its look, its size, its focus ring, and its icons with where each one sits.`]})]})}function MDXContent(n={}){let{wrapper:t}={...e(),...n.components};return t?w.jsx(t,{...n,children:w.jsx(_createMdxContent,{...n})}):_createMdxContent(n)}var w;function init_button(){return(init_button=n((()=>{w=x(),t(),c(),g()})))()}init_button();export{MDXContent as default};