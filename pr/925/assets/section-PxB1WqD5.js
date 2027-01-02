import{n}from"./rolldown-runtime-Cn6zMrT5.js";import{M as t,N as e,c,i,n as f,s,x as d}from"./blocks-DEIg3b0J.js";import{a,i as l,n as u,o,r,s as p,t as m}from"./section.stories-B-O4WKS0.js";function _createMdxContent(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,...e(),...n.components};return h.jsxs(h.Fragment,{children:[h.jsx(s,{of:p}),`
`,h.jsx(t.h1,{id:`section`,children:`Section`}),`
`,h.jsx(t.p,{children:`A full-width band of a page, such as a part of the landing page, which stacks its content in a column. It is the Section component of the design system in Penpot.`}),`
`,h.jsx(f,{of:m}),`
`,h.jsx(i,{of:m}),`
`,h.jsx(t.h2,{id:`placing-a-section`,children:`Placing a section`}),`
`,h.jsxs(t.p,{children:[`Section is an attribute on `,h.jsx(t.code,{children:`<section>`}),`, which projects its content, usually a Section intro and what follows it:`]}),`
`,h.jsx(t.pre,{children:h.jsx(t.code,{className:`language-html`,children:`<section dma-section aria-labelledby="tools-heading">
    <hgroup dma-section-intro>
        <p>Tools</p>
        <h2 id="tools-heading">Everything at the table</h2>
        <p>Maps, notes, and rules in one place.</p>
    </hgroup>
    <ul class="cards" role="list">
        ...
    </ul>
</section>
`})}),`
`,h.jsx(t.p,{children:`The section fills its container, and centers its content in a column at most 1200 px wide, the page column that Header and Footer share. It stacks the children of that column with the section gap, stretches each across the column, and drops their margins. A child with a width of its own keeps it, so a Section intro stays within the measure.`}),`
`,h.jsx(t.h2,{id:`background`,children:`Background`}),`
`,h.jsxs(t.p,{children:[h.jsx(t.code,{children:`background`}),` picks what the section fills itself with, so a run of sections can tell one from the next. An unknown value draws the default.`]}),`
`,h.jsx(t.h3,{id:`page`,children:`Page`}),`
`,h.jsxs(t.p,{children:[h.jsx(t.code,{children:`SectionBackground.Page`}),`, the default, fills the section with the page background, as the section at the top of this page shows.`]}),`
`,h.jsx(t.h3,{id:`surface`,children:`Surface`}),`
`,h.jsxs(t.p,{children:[h.jsx(t.code,{children:`SectionBackground.Surface`}),` fills the section with the surface background. Place a Card on it with the raised background, so the card stands one step above the section.`]}),`
`,h.jsx(t.pre,{children:h.jsx(t.code,{className:`language-html`,children:`<section dma-section background="surface">...</section>
`})}),`
`,h.jsx(f,{of:l}),`
`,h.jsx(t.h2,{id:`viewport`,children:`Viewport`}),`
`,h.jsx(t.p,{children:`The padding and the gap follow the Viewport tokens, so the section needs no input for the viewport. Below the desktop breakpoint, it pads itself 56 px above and below and 20 px at the sides, and stacks its children 28 px apart. From the tablet breakpoint, the sides grow to 48 px. From the desktop breakpoint up, those grow to 96 px, 120 px, and 40 px.`}),`
`,h.jsx(f,{of:r}),`
`,h.jsx(f,{of:a}),`
`,h.jsx(t.h2,{id:`focus`,children:`Focus`}),`
`,h.jsxs(t.p,{children:[`A section takes no focus by itself, and Penpot draws no hover or focus state for it, since it is not interactive. When a script moves focus to a section, as `,h.jsx(t.code,{children:`provideSectionScrolling`}),` of `,h.jsx(t.code,{children:`core-web`}),` does for the Features and FAQ sections that the header links to, the section draws the focus ring 2 px inside its edge, as the target of Skip link does, since the section spans the width of the viewport. The ring matches `,h.jsx(t.code,{children:`:focus-visible`}),`, so a jump by keyboard draws it and a click draws none, as for the headings that On this page moves focus to.`]}),`
`,h.jsx(f,{of:u}),`
`,h.jsx(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,h.jsxs(t.p,{children:[`A `,h.jsx(t.code,{children:`<section>`}),` is a region landmark only once it has a name. Give a section that a reader should find in the list of landmarks an `,h.jsx(t.code,{children:`aria-labelledby`}),` that points at its heading, as the example above does. Without a name, assistive technology reads its content as part of the page.`]}),`
`,h.jsx(t.h2,{id:`testing`,children:`Testing`}),`
`,h.jsxs(t.p,{children:[h.jsx(t.code,{children:`SectionHarness`}),` from `,h.jsx(t.code,{children:`@critsource/ui-web/testing`}),` reads a section in a test: the text of its content, the look of its box, the place of its content and of each child, its size, and its focus ring.`]})]})}function MDXContent(n={}){let{wrapper:t}={...e(),...n.components};return t?h.jsx(t,{...n,children:h.jsx(_createMdxContent,{...n})}):_createMdxContent(n)}var h;function init_section(){return(init_section=n((()=>{h=d(),t(),c(),o()})))()}init_section();export{MDXContent as default};