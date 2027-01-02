import{n}from"./rolldown-runtime-Cn6zMrT5.js";import{M as t,N as e,c,i,n as y,s,x}from"./blocks-DhVk80y8.js";import{a,c as S,d,f,h,i as v,l,m,n as g,o,p,r,s as b,t as _,u}from"./link.stories-KKMOLPzd.js";function _createMdxContent(n){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,...e(),...n.components};return C.jsxs(C.Fragment,{children:[C.jsx(s,{of:h}),`
`,C.jsx(t.h1,{id:`link`,children:`Link`}),`
`,C.jsx(t.p,{children:`A link to another page or site, inside text or on its own. It is the Link component of the design system in Penpot, and Card, Link group, Footer, and Text page hold it.`}),`
`,C.jsx(y,{of:g}),`
`,C.jsx(i,{of:g}),`
`,C.jsx(t.h2,{id:`placing-a-link`,children:`Placing a link`}),`
`,C.jsxs(t.p,{children:[`Link is an attribute on `,C.jsx(t.code,{children:`<a>`}),`, so the element keeps the semantics and keyboard behavior of a native link. Add `,C.jsx(t.code,{children:`routerLink`}),` for a page of the app, or `,C.jsx(t.code,{children:`href`}),` for another site; Link needs no router:`]}),`
`,C.jsx(t.pre,{children:C.jsx(t.code,{className:`language-html`,children:`<a dma-link routerLink="/rules">Rules</a>

<a dma-link kind="standalone" href="https://github.com/critsource/critsource">View on GitHub</a>
`})}),`
`,C.jsx(t.h2,{id:`kind`,children:`Kind`}),`
`,C.jsxs(t.p,{children:[C.jsx(t.code,{children:`kind`}),` picks how the link looks, and an unknown value draws the default. Each kind draws a default, a hover, and a focus state, and the quiet kind also draws a `,C.jsx(t.a,{href:`#current`,children:`current`}),` state.`]}),`
`,C.jsx(t.h3,{id:`inline`,children:`Inline`}),`
`,C.jsxs(t.p,{children:[C.jsx(t.code,{children:`LinkKind.Inline`}),`, the default, sits in a line of body text. It is underlined in every state, so color is not the only cue, and it turns to the default foreground color on hover.`]}),`
`,C.jsx(y,{of:_}),`
`,C.jsx(y,{of:v}),`
`,C.jsx(t.h3,{id:`standalone`,children:`Standalone`}),`
`,C.jsxs(t.p,{children:[C.jsx(t.code,{children:`LinkKind.Standalone`}),` sits on a line of its own, such as at the end of a card. It is bold, ends in an arrow, and gets its underline on hover.`]}),`
`,C.jsx(y,{of:d}),`
`,C.jsx(y,{of:p}),`
`,C.jsx(t.h3,{id:`quiet`,children:`Quiet`}),`
`,C.jsxs(t.p,{children:[C.jsx(t.code,{children:`LinkKind.Quiet`}),` sits in a list of links, such as Link group or Footer. It draws as muted body text, and reads as a link on hover.`]}),`
`,C.jsx(y,{of:S}),`
`,C.jsx(y,{of:u}),`
`,C.jsx(t.h2,{id:`current`,children:`Current`}),`
`,C.jsx(t.p,{children:`A quiet link to the current page, such as Privacy in the footer of the Privacy page, draws as bold body text in the default foreground color. It keeps that look on hover and on focus, so the reader can always tell which page they are on. The inline and standalone kinds draw no current state.`}),`
`,C.jsxs(t.p,{children:[`Link reads the current page from `,C.jsx(t.code,{children:`aria-current="page"`}),` on the link, which also tells assistive technology. With the router, `,C.jsx(t.code,{children:`routerLinkActive`}),` sets it on the link to the active route, so Link still needs no router:`]}),`
`,C.jsx(t.pre,{children:C.jsx(t.code,{className:`language-html`,children:`<a dma-link kind="quiet" routerLink="/privacy" routerLinkActive ariaCurrentWhenActive="page">Privacy</a>
`})}),`
`,C.jsx(y,{of:a}),`
`,C.jsx(y,{of:b}),`
`,C.jsx(y,{of:o}),`
`,C.jsx(t.h2,{id:`focus`,children:`Focus`}),`
`,C.jsx(t.p,{children:`Every kind draws the focus ring outside itself on keyboard focus, and keeps the colors of its default state.`}),`
`,C.jsx(y,{of:r}),`
`,C.jsx(y,{of:f}),`
`,C.jsx(y,{of:l}),`
`,C.jsx(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,C.jsx(t.p,{children:`The projected content names the link to assistive technology. The arrow of a standalone link hides itself, so screen readers announce the label alone. Write a label that says where the link goes, rather than "Read more", since a screen reader may list the links of a page out of context.`}),`
`,C.jsx(t.p,{children:`A link takes the height of its line of text, rather than the 44 px target size of Button, since it sits in a line of text or a list of links. Use Button for an action that needs the larger target.`}),`
`,C.jsx(t.h2,{id:`testing`,children:`Testing`}),`
`,C.jsxs(t.p,{children:[C.jsx(t.code,{children:`LinkHarness`}),` from `,C.jsx(t.code,{children:`@critsource/ui-web/testing`}),` reads a link in a test: its text, its color, its font weight, whether it is underlined, whether it marks the current page, its focus ring, and its arrow.`]})]})}function MDXContent(n={}){let{wrapper:t}={...e(),...n.components};return t?C.jsx(t,{...n,children:C.jsx(_createMdxContent,{...n})}):_createMdxContent(n)}var C;function init_link(){return(init_link=n((()=>{C=x(),t(),c(),m()})))()}init_link();export{MDXContent as default};