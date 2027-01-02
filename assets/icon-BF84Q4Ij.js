import{n}from"./rolldown-runtime-Cn6zMrT5.js";import{M as t,N as e,c,n as a,s,x as o}from"./blocks-DhVk80y8.js";import{i,n as l,r,t as u}from"./icon.stories-JcsyMT55.js";function _createMdxContent(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,...e(),...n.components};return d.jsxs(d.Fragment,{children:[d.jsx(s,{of:r}),`
`,d.jsx(t.h1,{id:`icon`,children:`Icon`}),`
`,d.jsxs(t.p,{children:[`The glyphs of the Icon component of the design system in Penpot. Each glyph is a component of its own, named `,d.jsx(t.code,{children:`dma-icon-<glyph>`}),`.`]}),`
`,d.jsx(a,{of:u}),`
`,d.jsx(t.h2,{id:`placing-an-icon`,children:`Placing an icon`}),`
`,d.jsxs(t.p,{children:[`Place the component of the glyph you need. A component that holds an icon, such as a button, takes it through content projection, so any `,d.jsx(t.code,{children:`dma-icon-*`}),` fits and nothing looks an icon up by name:`]}),`
`,d.jsx(t.pre,{children:d.jsx(t.code,{className:`language-html`,children:`<a href="https://github.com/critsource/critsource">
    <dma-icon-github />
    GitHub
</a>
`})}),`
`,d.jsx(t.h2,{id:`size`,children:`Size`}),`
`,d.jsx(t.p,{children:`Every icon draws in a 24 px box, and grows with the reader's font size. It displays as a block, so it adds no line height of its own when it sits in a line of text.`}),`
`,d.jsx(t.h2,{id:`colors`,children:`Colors`}),`
`,d.jsx(t.p,{children:`Every icon draws in the color of its parent, so it follows the text color of the control that holds it in both color schemes, on hover, and when the control is disabled. The GitHub glyph fills its shape; the others stroke it.`}),`
`,d.jsx(a,{of:l}),`
`,d.jsx(t.h2,{id:`focus`,children:`Focus`}),`
`,d.jsx(t.p,{children:`An icon takes no focus, since it is not interactive. The control that holds it draws the focus ring.`}),`
`,d.jsx(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,d.jsxs(t.p,{children:[`Every icon hides itself from assistive technology, so screen readers skip it. The control that holds the icon carries the accessible name: give a control that shows an icon alone an `,d.jsx(t.code,{children:`aria-label`}),`:`]}),`
`,d.jsx(t.pre,{children:d.jsx(t.code,{className:`language-html`,children:`<button type="button" aria-label="Open the menu">
    <dma-icon-menu />
</button>
`})}),`
`,d.jsx(t.h2,{id:`testing`,children:`Testing`}),`
`,d.jsxs(t.p,{children:[d.jsx(t.code,{children:`IconHarness`}),` from `,d.jsx(t.code,{children:`@critsource/ui-web/testing`}),` reads any icon in a test: its glyph, whether it is hidden from assistive technology, the color it draws with, and its size.`]}),`
`,d.jsx(t.h2,{id:`adding-a-glyph`,children:`Adding a glyph`}),`
`,d.jsxs(t.p,{children:[`Add the glyph to the Icon component in Penpot first. Then, for a glyph such as `,d.jsx(t.code,{children:`chevron`}),`, touch these files of the package:`]}),`
`,d.jsxs(t.ol,{children:[`
`,d.jsxs(t.li,{children:[d.jsx(t.code,{children:`src/components/icon/icon-chevron.component.ts`}),`: the `,d.jsx(t.code,{children:`IconChevronComponent`}),`, with the selector `,d.jsx(t.code,{children:`dma-icon-chevron`}),`, the shared `,d.jsx(t.code,{children:`icon.component.scss`}),`, and `,d.jsx(t.code,{children:`aria-hidden`}),` on its host, as the other glyphs have.`]}),`
`,d.jsxs(t.li,{children:[d.jsx(t.code,{children:`src/components/icon/icon-chevron.component.html`}),`: the `,d.jsx(t.code,{children:`<svg>`}),` of the glyph from Penpot, with a `,d.jsx(t.code,{children:`viewBox`}),` of `,d.jsx(t.code,{children:`0 0 24 24`}),`, `,d.jsx(t.code,{children:`focusable="false"`}),`, and `,d.jsx(t.code,{children:`currentColor`}),` as its stroke or fill.`]}),`
`,d.jsxs(t.li,{children:[d.jsx(t.code,{children:`src/components/icon/index.ts`}),`: an export of the component, so apps can import it.`]}),`
`,d.jsxs(t.li,{children:[d.jsx(t.code,{children:`src/components/icon/icons.ts`}),`: the glyph and its component in the `,d.jsx(t.code,{children:`ICONS`}),` map, in the order of the variants in Penpot, so the spec and the stories cover it.`]}),`
`,d.jsxs(t.li,{children:[d.jsx(t.code,{children:`testing/harnesses/icon.harness.ts`}),`: the glyph in `,d.jsx(t.code,{children:`GLYPHS`}),`, so `,d.jsx(t.code,{children:`IconHarness`}),` finds it.`]}),`
`,d.jsxs(t.li,{children:[d.jsx(t.code,{children:`README.md`}),`: the glyph in the list of glyphs of the Components table.`]}),`
`]})]})}function MDXContent(n={}){let{wrapper:t}={...e(),...n.components};return t?d.jsx(t,{...n,children:d.jsx(_createMdxContent,{...n})}):_createMdxContent(n)}var d;function init_icon(){return(init_icon=n((()=>{d=o(),t(),c(),i()})))()}init_icon();export{MDXContent as default};