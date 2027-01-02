import{n}from"./rolldown-runtime-Cn6zMrT5.js";import{M as t,N as e,c,n as a,s,x as o}from"./blocks-BawY5uhE.js";import{i,n as l,r,t as u}from"./facts-list.stories-DKYs6Ofz.js";function _createMdxContent(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,...e(),...n.components};return d.jsxs(d.Fragment,{children:[d.jsx(s,{of:r}),`
`,d.jsx(t.h1,{id:`facts-list`,children:`Facts list`}),`
`,d.jsx(t.p,{children:`Pairs of a term and a value, such as the facts at the top of the Accessibility page. It is the Facts list component of the design system in Penpot, and Summary holds it.`}),`
`,d.jsx(a,{of:u}),`
`,d.jsx(t.h2,{id:`placing-a-facts-list`,children:`Placing a facts list`}),`
`,d.jsxs(t.p,{children:[`Facts list is an attribute on `,d.jsx(t.code,{children:`<dl>`}),`. Wrap each pair of a `,d.jsx(t.code,{children:`<dt>`}),` and a `,d.jsx(t.code,{children:`<dd>`}),` in a `,d.jsx(t.code,{children:`<div>`}),`:`]}),`
`,d.jsx(t.pre,{children:d.jsx(t.code,{className:`language-html`,children:`<dl dma-facts-list>
    <div>
        <dt>Standard</dt>
        <dd>WCAG 2.2, level AA</dd>
    </div>
    <div>
        <dt>Status</dt>
        <dd>Partially conformant</dd>
    </div>
</dl>
`})}),`
`,d.jsx(t.p,{children:`A value may hold an inline Link. The facts list fills its container, and leaves its own place in the container to the section that holds it.`}),`
`,d.jsx(t.h2,{id:`viewport`,children:`Viewport`}),`
`,d.jsxs(t.p,{children:[`The layout follows the desktop breakpoint of `,d.jsx(t.code,{children:`@critsource/design-tokens`}),`, so the facts list takes no input for it.`]}),`
`,d.jsx(t.h3,{id:`desktop`,children:`Desktop`}),`
`,d.jsx(t.p,{children:`From the breakpoint up, each term sits in a column of its own beside its value, as the facts list at the top of this page shows. A long value wraps within its own column.`}),`
`,d.jsx(t.h3,{id:`mobile`,children:`Mobile`}),`
`,d.jsx(t.p,{children:`Below the breakpoint, each term stacks above its value, since the column of terms would leave the values too little room.`}),`
`,d.jsx(a,{of:l,story:{inline:!1,height:`16rem`}}),`
`,d.jsx(t.h2,{id:`focus`,children:`Focus`}),`
`,d.jsx(t.p,{children:`A facts list takes no focus, and Penpot draws no hover or focus state for it, since it is not interactive. A Link in a value draws its own focus ring.`}),`
`,d.jsx(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,d.jsxs(t.p,{children:[`The `,d.jsx(t.code,{children:`<div>`}),` around each pair keeps the list valid HTML, so assistive technology reads each term with its value, and announces the pairs as one list.`]}),`
`,d.jsx(t.h2,{id:`testing`,children:`Testing`}),`
`,d.jsxs(t.p,{children:[d.jsx(t.code,{children:`FactsListHarness`}),` from `,d.jsx(t.code,{children:`@critsource/ui-web/testing`}),` reads a facts list in a test: the term and value of each fact, the look and place of each part, and its width.`]})]})}function MDXContent(n={}){let{wrapper:t}={...e(),...n.components};return t?d.jsx(t,{...n,children:d.jsx(_createMdxContent,{...n})}):_createMdxContent(n)}var d;function init_facts_list(){return(init_facts_list=n((()=>{d=o(),t(),c(),i()})))()}init_facts_list();export{MDXContent as default};