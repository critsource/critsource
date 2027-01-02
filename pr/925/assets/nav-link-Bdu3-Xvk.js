import{n}from"./rolldown-runtime-Cn6zMrT5.js";import{M as t,N as e,c,i,n as _,s,x}from"./blocks-DEIg3b0J.js";import{a,c as g,d,f,i as b,l,n as m,o,p,r,s as v,t as y,u}from"./nav-link.stories-MjoLvtib.js";function _createMdxContent(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,...e(),...n.components};return h.jsxs(h.Fragment,{children:[h.jsx(s,{of:p}),`
`,h.jsx(t.h1,{id:`nav-link`,children:`Nav link`}),`
`,h.jsx(t.p,{children:`A link to a page of the site in its navigation. It is the Nav link component of the design system in Penpot, and Header and Mobile menu hold it.`}),`
`,h.jsx(_,{of:b}),`
`,h.jsx(i,{of:b}),`
`,h.jsx(t.h2,{id:`placing-a-nav-link`,children:`Placing a nav link`}),`
`,h.jsxs(t.p,{children:[`Nav link is an attribute on `,h.jsx(t.code,{children:`<a>`}),`, so the element keeps the semantics and keyboard behavior of a native link. Add `,h.jsx(t.code,{children:`routerLink`}),` for a page of the app, or `,h.jsx(t.code,{children:`href`}),` for another site; Nav link needs no router. Place the nav links of a menu in a `,h.jsx(t.code,{children:`<nav>`}),`, so assistive technology announces them as navigation:`]}),`
`,h.jsx(t.pre,{children:h.jsx(t.code,{className:`language-html`,children:`<nav aria-label="Main">
    <a dma-nav-link routerLink="/features">Features</a>
    <a dma-nav-link routerLink="/roadmap">Roadmap</a>
</nav>
`})}),`
`,h.jsx(_,{of:v}),`
`,h.jsx(t.h2,{id:`kind`,children:`Kind`}),`
`,h.jsxs(t.p,{children:[h.jsx(t.code,{children:`kind`}),` picks how the nav link looks, and an unknown value draws the default.`]}),`
`,h.jsx(t.h3,{id:`bar`,children:`Bar`}),`
`,h.jsxs(t.p,{children:[h.jsx(t.code,{children:`NavLinkKind.Bar`}),`, the default, sits in the bar of the header: it is as wide as its label. Its label is muted until the pointer is over it, or until it marks the current page.`]}),`
`,h.jsx(t.h3,{id:`row`,children:`Row`}),`
`,h.jsxs(t.p,{children:[h.jsx(t.code,{children:`NavLinkKind.Row`}),` is a row of a menu, such as Mobile menu: it fills its container, and its larger label takes the default foreground color.`]}),`
`,h.jsx(_,{of:l}),`
`,h.jsx(t.h2,{id:`states`,children:`States`}),`
`,h.jsx(t.h3,{id:`hover`,children:`Hover`}),`
`,h.jsx(t.p,{children:`The nav link fills its box, and a bar turns its label to the default foreground color.`}),`
`,h.jsx(_,{of:o}),`
`,h.jsx(_,{of:d}),`
`,h.jsx(t.h3,{id:`current`,children:`Current`}),`
`,h.jsx(t.p,{children:`The nav link to the current page draws a line in the accent color. A bar turns its label to the default foreground color and draws the line under its label, as wide as the label. A row turns its label to the accent color and draws the line at its start, as tall as the label. The nav link keeps the line and its label color on hover and on focus, so the reader can always tell which page they are on.`}),`
`,h.jsxs(t.p,{children:[`Nav link reads the current page from `,h.jsx(t.code,{children:`aria-current="page"`}),` on the link, which also tells assistive technology. With the router, `,h.jsx(t.code,{children:`routerLinkActive`}),` sets it on the link to the active route:`]}),`
`,h.jsx(t.pre,{children:h.jsx(t.code,{className:`language-html`,children:`<a dma-nav-link routerLink="/features" routerLinkActive ariaCurrentWhenActive="page">Features</a>
`})}),`
`,h.jsx(_,{of:y}),`
`,h.jsx(_,{of:r}),`
`,h.jsx(_,{of:m}),`
`,h.jsx(_,{of:g}),`
`,h.jsx(t.h2,{id:`focus`,children:`Focus`}),`
`,h.jsx(t.p,{children:`The nav link draws the focus ring outside itself on keyboard focus, and keeps the colors of its default state.`}),`
`,h.jsx(_,{of:a}),`
`,h.jsx(_,{of:u}),`
`,h.jsx(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,h.jsxs(t.p,{children:[`The projected content names the nav link to assistive technology. Both kinds are at least 44 px tall, the minimum target size. Write a label of a word or two that names the page, since the label is also all a screen reader announces. Mark the link to the current page with `,h.jsx(t.code,{children:`aria-current="page"`}),` rather than a class, so screen readers announce it as the current page, and color is not the only cue.`]}),`
`,h.jsx(t.h2,{id:`testing`,children:`Testing`}),`
`,h.jsxs(t.p,{children:[h.jsx(t.code,{children:`NavLinkHarness`}),` from `,h.jsx(t.code,{children:`@critsource/ui-web/testing`}),` reads a nav link in a test: its text, its colors and font weight, its size, padding, and corners, the size of its label, its focus ring, whether it marks the current page, and its indicator.`]})]})}function MDXContent(n={}){let{wrapper:t}={...e(),...n.components};return t?h.jsx(t,{...n,children:h.jsx(_createMdxContent,{...n})}):_createMdxContent(n)}var h;function init_nav_link(){return(init_nav_link=n((()=>{h=x(),t(),c(),f()})))()}init_nav_link();export{MDXContent as default};