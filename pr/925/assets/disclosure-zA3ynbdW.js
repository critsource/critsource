import{n}from"./rolldown-runtime-Cn6zMrT5.js";import{M as t,N as e,c,i,n as m,s,x as p}from"./blocks-DEIg3b0J.js";import{a,c as d,i as u,l,n as f,o,r,s as h,t as g}from"./disclosure.stories-DZpuABsA.js";function _createMdxContent(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,...e(),...n.components};return _.jsxs(_.Fragment,{children:[_.jsx(s,{of:d}),`
`,_.jsx(t.h1,{id:`disclosure`,children:`Disclosure`}),`
`,_.jsx(t.p,{children:`Content that opens on demand, such as the answer to a question. It is the Disclosure component of the design system in Penpot, and On this page holds it on Mobile.`}),`
`,_.jsx(m,{of:g}),`
`,_.jsx(i,{of:g}),`
`,_.jsx(t.h2,{id:`placing-a-disclosure`,children:`Placing a disclosure`}),`
`,_.jsxs(t.p,{children:[`Disclosure is an attribute on `,_.jsx(t.code,{children:`<details>`}),`, so the browser opens and closes it with no script. Mark the label of the summary with `,_.jsx(t.code,{children:`dma-disclosure-summary`}),`, and put the content of the panel after it. Add `,_.jsx(t.code,{children:`open`}),` to start with the panel open:`]}),`
`,_.jsx(t.pre,{children:_.jsx(t.code,{className:`language-html`,children:`<details dma-disclosure>
    <span dma-disclosure-summary>What is a saving throw?</span>
    <p>A roll that decides whether a creature resists a spell, a trap, or a poison.</p>
</details>
`})}),`
`,_.jsxs(t.p,{children:[`The disclosure renders the `,_.jsx(t.code,{children:`<summary>`}),` itself and projects the label into it, so it can end the summary in its icon. The `,_.jsx(t.code,{children:`open`}),` attribute holds the state, and the native `,_.jsx(t.code,{children:`toggle`}),` event fires each time the panel opens or closes, so Disclosure has no inputs or outputs of its own.`]}),`
`,_.jsx(t.p,{children:`The disclosure fills its container up to the measure. Stack several, as for questions and answers, and the divider under each one separates them:`}),`
`,_.jsx(m,{of:h}),`
`,_.jsx(t.h2,{id:`panel`,children:`Panel`}),`
`,_.jsx(t.h3,{id:`closed`,children:`Closed`}),`
`,_.jsx(t.p,{children:`The panel starts closed: the summary shows the label and ends in a plus.`}),`
`,_.jsx(t.h3,{id:`open`,children:`Open`}),`
`,_.jsx(t.p,{children:`The open panel shows its content in muted body text, and the summary ends in a minus. The panel keeps the spacing between its paragraphs, but none above the first or below the last.`}),`
`,_.jsx(m,{of:u}),`
`,_.jsx(t.h2,{id:`hover`,children:`Hover`}),`
`,_.jsx(t.p,{children:`The summary fills its box, whether the panel is closed or open.`}),`
`,_.jsx(m,{of:r}),`
`,_.jsx(m,{of:o}),`
`,_.jsx(t.h2,{id:`focus`,children:`Focus`}),`
`,_.jsx(t.p,{children:`The summary draws the focus ring outside itself on keyboard focus, and keeps the look of its default state. A click focuses the summary but draws no ring.`}),`
`,_.jsx(m,{of:f}),`
`,_.jsx(m,{of:a}),`
`,_.jsx(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,_.jsx(t.p,{children:`The whole summary is the target, at least 44 px tall, the minimum target size. A pointer, Enter, or Space on the focused summary opens and closes the panel. The icons hide themselves, so the label alone names the summary.`}),`
`,_.jsx(t.p,{children:`The content of a closed panel stays in the page. Browsers that support it, such as Chrome and Edge, open a closed panel when find in page matches its text.`}),`
`,_.jsx(t.h2,{id:`testing`,children:`Testing`}),`
`,_.jsxs(t.p,{children:[_.jsx(t.code,{children:`DisclosureHarness`}),` from `,_.jsx(t.code,{children:`@critsource/ui-web/testing`}),` reads a disclosure in a test: its summary and panel text, whether it is open, the icon it shows, the fill and text of its summary and panel, the box and focus ring of its summary, its size, and its divider.`]}),`
`,_.jsxs(t.p,{children:[`No test can drive find in page, so `,_.jsx(t.code,{children:`isPanelFindable()`}),` checks what find in page needs instead: the panel holds text, and hides none of it through its display, visibility, content visibility, or `,_.jsx(t.code,{children:`inert`}),`.`]})]})}function MDXContent(n={}){let{wrapper:t}={...e(),...n.components};return t?_.jsx(t,{...n,children:_.jsx(_createMdxContent,{...n})}):_createMdxContent(n)}var _;function init_disclosure(){return(init_disclosure=n((()=>{_=p(),t(),c(),l()})))()}init_disclosure();export{MDXContent as default};