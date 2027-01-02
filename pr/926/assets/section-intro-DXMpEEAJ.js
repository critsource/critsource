import{n}from"./rolldown-runtime-Cn6zMrT5.js";import{M as t,N as e,c,i,n as a,s,x as o}from"./blocks-BawY5uhE.js";import{i as u,n as l,r,t as d}from"./section-intro.stories-leQV42pc.js";function _createMdxContent(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,...e(),...n.components};return f.jsxs(f.Fragment,{children:[f.jsx(s,{of:u}),`
`,f.jsx(t.h1,{id:`section-intro`,children:`Section intro`}),`
`,f.jsx(t.p,{children:`The opening of a content section: an eyebrow, a heading, and intro text. It is the Section intro component of the design system in Penpot, and Section holds it.`}),`
`,f.jsx(a,{of:l}),`
`,f.jsx(i,{of:l}),`
`,f.jsx(t.h2,{id:`placing-a-section-intro`,children:`Placing a section intro`}),`
`,f.jsxs(t.p,{children:[`Section intro is an attribute on `,f.jsx(t.code,{children:`<hgroup>`}),`, which projects its three parts. The `,f.jsx(t.code,{children:`<p>`}),` before the heading is the eyebrow, and the `,f.jsx(t.code,{children:`<p>`}),` after it the intro text:`]}),`
`,f.jsx(t.pre,{children:f.jsx(t.code,{className:`language-html`,children:`<hgroup dma-section-intro>
    <p>Tools</p>
    <h2>Everything at the table</h2>
    <p>Maps, notes, and rules in one place.</p>
</hgroup>
`})}),`
`,f.jsxs(t.p,{children:[`Pick the heading level that fits the outline of the page, from `,f.jsx(t.code,{children:`<h1>`}),` to `,f.jsx(t.code,{children:`<h6>`}),`. The heading draws the same at every level. The eyebrow and the intro text are optional.`]}),`
`,f.jsx(t.p,{children:`The section intro fills its container up to the measure, so lines of intro text stay readable. It leaves its own place in the container to the section that holds it.`}),`
`,f.jsx(t.h2,{id:`align`,children:`Align`}),`
`,f.jsxs(t.p,{children:[f.jsx(t.code,{children:`align`}),` picks how the section intro aligns its text, and an unknown value draws the default.`]}),`
`,f.jsx(t.h3,{id:`start`,children:`Start`}),`
`,f.jsxs(t.p,{children:[f.jsx(t.code,{children:`SectionIntroAlign.Start`}),`, the default, aligns every part to the start of the line, as the section intro at the top of this page shows.`]}),`
`,f.jsx(t.h3,{id:`center`,children:`Center`}),`
`,f.jsxs(t.p,{children:[f.jsx(t.code,{children:`SectionIntroAlign.Center`}),` centers every part on its line.`]}),`
`,f.jsx(a,{of:d}),`
`,f.jsx(t.h2,{id:`focus`,children:`Focus`}),`
`,f.jsx(t.p,{children:`A section intro takes no focus, and Penpot draws no hover or focus state for it, since it is not interactive.`}),`
`,f.jsx(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,f.jsx(t.p,{children:`Assistive technology reads the parts in their order: the eyebrow and the intro text as paragraphs, and the heading at the level you pick, named by its own text. Since the eyebrow stays out of the heading, a list of headings reads "Everything at the table", not "Tools Everything at the table".`}),`
`,f.jsx(t.h2,{id:`testing`,children:`Testing`}),`
`,f.jsxs(t.p,{children:[f.jsx(t.code,{children:`SectionIntroHarness`}),` from `,f.jsx(t.code,{children:`@critsource/ui-web/testing`}),` reads a section intro in a test: the text, look, and place of each part, and its width.`]})]})}function MDXContent(n={}){let{wrapper:t}={...e(),...n.components};return t?f.jsx(t,{...n,children:f.jsx(_createMdxContent,{...n})}):_createMdxContent(n)}var f;function init_section_intro(){return(init_section_intro=n((()=>{f=o(),t(),c(),r()})))()}init_section_intro();export{MDXContent as default};