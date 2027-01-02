import{n}from"./rolldown-runtime-Cn6zMrT5.js";import{M as t,N as e,c,i,n as a,s,x as o}from"./blocks-BawY5uhE.js";import{n as l,r,t as u}from"./link-group.stories-BkSTo4vo.js";function _createMdxContent(n){let t={code:`code`,h1:`h1`,h2:`h2`,p:`p`,pre:`pre`,...e(),...n.components};return d.jsxs(d.Fragment,{children:[d.jsx(s,{of:r}),`
`,d.jsx(t.h1,{id:`link-group`,children:`Link group`}),`
`,d.jsx(t.p,{children:`A heading with a list of related links, such as a column of the footer. It is the Link group component of the design system in Penpot, and Footer holds it.`}),`
`,d.jsx(a,{of:u}),`
`,d.jsx(i,{of:u}),`
`,d.jsx(t.h2,{id:`placing-a-link-group`,children:`Placing a link group`}),`
`,d.jsxs(t.p,{children:[`Link group projects a heading and one `,d.jsx(t.code,{children:`<li>`}),` per link, and puts the items in a list of its own. Place a quiet link, `,d.jsx(t.code,{children:`a[dma-link]`}),` with `,d.jsx(t.code,{children:`kind="quiet"`}),`, in each item:`]}),`
`,d.jsx(t.pre,{children:d.jsx(t.code,{className:`language-html`,children:`<dma-link-group>
    <h2>Project</h2>
    <li><a dma-link kind="quiet" href="https://github.com/critsource/critsource">Source code</a></li>
    <li><a dma-link kind="quiet" routerLink="/changelog">Changelog</a></li>
</dma-link-group>
`})}),`
`,d.jsxs(t.p,{children:[`Pick the heading level that fits the outline of the page, from `,d.jsx(t.code,{children:`<h1>`}),` to `,d.jsx(t.code,{children:`<h6>`}),`. The heading draws the same at every level. An `,d.jsx(t.code,{children:`@for`}),` block can project the items, as long as each pass renders one `,d.jsx(t.code,{children:`<li>`}),`. The link group drops any other content.`]}),`
`,d.jsx(t.p,{children:`The link group fills the column it is placed in, while its heading and links keep their own width, so whoever holds it sizes the columns.`}),`
`,d.jsx(t.h2,{id:`focus`,children:`Focus`}),`
`,d.jsx(t.p,{children:`A link group takes no focus, and Penpot draws it in one state, since it is not interactive itself. Each link draws its own hover and focus states, as the docs page of Link shows.`}),`
`,d.jsx(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,d.jsx(t.p,{children:`Assistive technology reads the heading at the level you pick, then the links as a list with its number of items. The list keeps its list role in Safari too, which drops the role of a list without markers unless the list sets it explicitly.`}),`
`,d.jsx(t.h2,{id:`testing`,children:`Testing`}),`
`,d.jsxs(t.p,{children:[d.jsx(t.code,{children:`LinkGroupHarness`}),` from `,d.jsx(t.code,{children:`@critsource/ui-web/testing`}),` reads a link group in a test: the text and look of its heading, the `,d.jsx(t.code,{children:`LinkHarness`}),` of each link, the place and width of the heading, the list, and each item, and its own width.`]})]})}function MDXContent(n={}){let{wrapper:t}={...e(),...n.components};return t?d.jsx(t,{...n,children:d.jsx(_createMdxContent,{...n})}):_createMdxContent(n)}var d;function init_link_group(){return(init_link_group=n((()=>{d=o(),t(),c(),l()})))()}init_link_group();export{MDXContent as default};