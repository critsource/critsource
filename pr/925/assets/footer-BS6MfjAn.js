import{n}from"./rolldown-runtime-Cn6zMrT5.js";import{M as t,N as e,c,n as u,s,x as o}from"./blocks-DEIg3b0J.js";import{a,i,n as l,r,t as d}from"./footer.stories-DNmzq-bn.js";function _createMdxContent(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,...e(),...n.components};return f.jsxs(f.Fragment,{children:[f.jsx(s,{of:i}),`
`,f.jsx(t.h1,{id:`footer`,children:`Footer`}),`
`,f.jsx(t.p,{children:`The bottom of every page: the brand, the columns of links, the license line, the SRD 5.1 attribution, the unofficial notice, and the Theme picker. It is the Footer component of the design system in Penpot.`}),`
`,f.jsx(u,{of:d}),`
`,f.jsx(t.h2,{id:`placing-a-footer`,children:`Placing a footer`}),`
`,f.jsxs(t.p,{children:[`Footer is an attribute on `,f.jsx(t.code,{children:`<footer>`}),`. Project each column as a `,f.jsx(t.code,{children:`<nav>`}),` around a Link group, named by the heading of the group:`]}),`
`,f.jsx(t.pre,{children:f.jsx(t.code,{className:`language-html`,children:`<footer dma-footer>
    <nav aria-labelledby="footer-project">
        <dma-link-group>
            <h2 id="footer-project">Project</h2>
            <li><a dma-link kind="quiet" href="https://github.com/critsource/critsource">Source on GitHub</a></li>
        </dma-link-group>
    </nav>
    <nav aria-labelledby="footer-legal">
        <dma-link-group>
            <h2 id="footer-legal">Legal</h2>
            <li><a dma-link kind="quiet" routerLink="/privacy">Privacy</a></li>
            <li><a dma-link kind="quiet" routerLink="/accessibility">Accessibility</a></li>
        </dma-link-group>
    </nav>
</footer>
`})}),`
`,f.jsx(t.p,{children:`The footer shows the columns in the order you project them, and drops any other content. The brand, the license line, the SRD 5.1 attribution, the unofficial notice, and the Theme picker are built in, so every page shows them the same. The license of the SRD 5.1 requires the attribution word for word, and the notice tells readers that Critsource is not an official product, so no page can change or leave out either.`}),`
`,f.jsx(t.h2,{id:`viewport`,children:`Viewport`}),`
`,f.jsxs(t.p,{children:[`The layout follows the desktop breakpoint of `,f.jsx(t.code,{children:`@critsource/design-tokens`}),`, so the footer takes no input for it. Its inline padding follows the `,f.jsx(t.code,{children:`space.page-inline`}),` token: 120 px on Desktop, 48 px on Tablet, and 20 px on Mobile. Its parts and the divider line sit in the page column of Section, at most 1200 px wide and centered, so above 1440 px the brand lines up with the content of the page while the background still fills the width.`]}),`
`,f.jsx(t.h3,{id:`desktop`,children:`Desktop`}),`
`,f.jsx(t.p,{children:`From the breakpoint up, the brand sits at the start of the footer and the columns at its end, 48 px apart. Below a divider line, the legal text, at most 720 px wide, sits beside the Theme picker, as the top of this page shows.`}),`
`,f.jsx(t.h3,{id:`mobile`,children:`Mobile`}),`
`,f.jsx(t.p,{children:`Below the breakpoint, the brand, the columns, the legal text, and the Theme picker stack, and the Theme picker fills the width of the footer. The columns wrap onto as many rows as the width needs, 32 px apart both ways, each as wide as its links, which keep their 24 px rows 8 px apart. At 390 px, the width of Mobile in Penpot, three columns sit two by two:`}),`
`,`
`,f.jsx(`div`,{style:{maxInlineSize:`392px`},children:f.jsx(u,{of:l,story:{inline:!1,height:`64rem`}})}),`
`,f.jsx(t.p,{children:`The Theme picker shows its labels while they fit. When its width inside the border drops below 17.5rem (280 px), the options show their icons alone and keep their labels for assistive technology, as the Theme picker describes. At this width, that happens in a viewport narrower than 328 px:`}),`
`,f.jsx(`div`,{style:{maxInlineSize:`282px`},children:f.jsx(u,{of:r,story:{inline:!1,height:`76rem`}})}),`
`,f.jsx(t.h2,{id:`focus`,children:`Focus`}),`
`,f.jsx(t.p,{children:`The footer takes no focus itself. Its links draw their own hover and focus states, as the docs page of Link shows, and so do the options of the Theme picker. Penpot draws the two URLs of the attribution as plain text; the footer underlines them, so color is not the only cue that they are links, and draws the focus ring of Link around them.`}),`
`,f.jsx(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,f.jsx(t.p,{children:`The footer is the contentinfo landmark of the page, and each column a navigation landmark named by its heading. The logo names itself "Critsource". The URLs of the attribution break anywhere, so they never widen a narrow screen.`}),`
`,f.jsx(t.h2,{id:`testing`,children:`Testing`}),`
`,f.jsxs(t.p,{children:[f.jsx(t.code,{children:`FooterHarness`}),` from `,f.jsx(t.code,{children:`@critsource/ui-web/testing`}),` reads a footer in a test: its logo, Theme picker, and link groups, its texts and their look, the links of the attribution, its own look, and the place and size of each part and column.`]})]})}function MDXContent(n={}){let{wrapper:t}={...e(),...n.components};return t?f.jsx(t,{...n,children:f.jsx(_createMdxContent,{...n})}):_createMdxContent(n)}var f;function init_footer(){return(init_footer=n((()=>{f=o(),t(),c(),a()})))()}init_footer();export{MDXContent as default};