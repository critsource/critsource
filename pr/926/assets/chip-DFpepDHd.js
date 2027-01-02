import{n}from"./rolldown-runtime-Cn6zMrT5.js";import{M as t,N as e,c,i,n as f,s,x as d}from"./blocks-BawY5uhE.js";import{a,i as l,n as u,o,r,t as p}from"./chip.stories-IaCfMUqX.js";function _createMdxContent(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,...e(),...n.components};return m.jsxs(m.Fragment,{children:[m.jsx(s,{of:a}),`
`,m.jsx(t.h1,{id:`chip`,children:`Chip`}),`
`,m.jsx(t.p,{children:`A label for a status, role, tag, or condition. It is the Chip component of the design system in Penpot, and Card holds it.`}),`
`,m.jsx(f,{of:r}),`
`,m.jsx(i,{of:r}),`
`,m.jsx(t.h2,{id:`placing-a-chip`,children:`Placing a chip`}),`
`,m.jsx(t.p,{children:`Chip is an element that projects its label. It is a label, not a control: it emits nothing, so wrap no click handler around it.`}),`
`,m.jsx(t.pre,{children:m.jsx(t.code,{className:`language-html`,children:`<dma-chip kind="status">Planned</dma-chip>
`})}),`
`,m.jsx(f,{of:u}),`
`,m.jsx(t.h2,{id:`width`,children:`Width`}),`
`,m.jsxs(t.p,{children:[`A chip keeps its label on one line. Below the narrow breakpoint, `,m.jsx(t.code,{children:`$breakpoint-narrow`}),` from `,m.jsx(t.code,{children:`@critsource/design-tokens/breakpoints.scss`}),`, a label too long for its container wraps instead, and the chip draws smaller corners that clear the text.`]}),`
`,m.jsx(t.h2,{id:`kind`,children:`Kind`}),`
`,m.jsxs(t.p,{children:[m.jsx(t.code,{children:`kind`}),` picks how the chip looks, and an unknown value draws the default.`]}),`
`,m.jsx(t.h3,{id:`neutral`,children:`Neutral`}),`
`,m.jsxs(t.p,{children:[m.jsx(t.code,{children:`ChipKind.Neutral`}),`, the default, labels tool names and conditions, such as Spreadsheets or Poisoned. It draws the raised fill with a divider border, as the chip at the top of this page shows.`]}),`
`,m.jsx(t.h3,{id:`status`,children:`Status`}),`
`,m.jsxs(t.p,{children:[m.jsx(t.code,{children:`ChipKind.Status`}),` marks a feature that is not built yet, such as Planned or Concept. It draws no fill, the border of a control, and muted text.`]}),`
`,m.jsx(f,{of:l}),`
`,m.jsx(t.h3,{id:`dm`,children:`DM`}),`
`,m.jsxs(t.p,{children:[m.jsx(t.code,{children:`ChipKind.Dm`}),` marks a tool meant for dungeon masters. It draws the secondary fill.`]}),`
`,m.jsx(f,{of:p}),`
`,m.jsx(t.h2,{id:`focus`,children:`Focus`}),`
`,m.jsx(t.p,{children:`A chip takes no focus, and no kind draws a hover or focus state, since a chip is not interactive.`}),`
`,m.jsx(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,m.jsx(t.p,{children:`The projected text carries the meaning, so color is never the only cue: give every chip a label that makes sense on its own. The chip adds no role, so assistive technology reads its text as part of the content around it.`}),`
`,m.jsx(t.h2,{id:`testing`,children:`Testing`}),`
`,m.jsxs(t.p,{children:[m.jsx(t.code,{children:`ChipHarness`}),` from `,m.jsx(t.code,{children:`@critsource/ui-web/testing`}),` reads a chip in a test: its text, its look, its size, and whether it has focus.`]})]})}function MDXContent(n={}){let{wrapper:t}={...e(),...n.components};return t?m.jsx(t,{...n,children:m.jsx(_createMdxContent,{...n})}):_createMdxContent(n)}var m;function init_chip(){return(init_chip=n((()=>{m=d(),t(),c(),o()})))()}init_chip();export{MDXContent as default};