import{n}from"./rolldown-runtime-Cn6zMrT5.js";import{M as t,N as e,c,i,n as h,s,x as m}from"./blocks-DhVk80y8.js";import{a,c as f,d,i as v,l,n as p,o,r,s as g,t as _,u}from"./on-this-page.stories-CrkAKa0o.js";function _createMdxContent(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,...e(),...n.components};return y.jsxs(y.Fragment,{children:[y.jsx(s,{of:d}),`
`,y.jsx(t.h1,{id:`on-this-page`,children:`On this page`}),`
`,y.jsx(t.p,{children:`Links to the sections of a long text page, such as Privacy or Accessibility, with a marker on the section in view. It is the On this page component of the design system in Penpot, and its links are On this page link.`}),`
`,y.jsx(h,{of:p}),`
`,y.jsx(t.p,{children:`Below the breakpoint, the links sit in a closed Disclosure:`}),`
`,y.jsx(h,{of:f}),`
`,y.jsx(t.h2,{id:`placing-it`,children:`Placing it`}),`
`,y.jsxs(t.p,{children:[`On this page is an attribute on `,y.jsx(t.code,{children:`<nav>`}),`. Project it into a Text page, which places it beside the prose on Desktop and under the title block on Mobile, or place it in a column of its own beside the article. Project one `,y.jsx(t.code,{children:`<li>`}),` per section, each holding an On this page link to the id of the heading of its section. The nav puts the items in a list of its own under its title, so the links reach assistive technology as a list:`]}),`
`,y.jsx(t.pre,{children:y.jsx(t.code,{className:`language-html`,children:`<nav dma-on-this-page>
    <li><a dma-on-this-page-link href="#who-is-responsible">Who is responsible</a></li>
    <li><a dma-on-this-page-link href="#your-rights">Your rights</a></li>
</nav>
`})}),`
`,y.jsxs(t.p,{children:[`The nav fills the column the page gives it, so on Desktop the page sets the 240 px of Penpot, `,y.jsx(t.code,{children:`size.on-this-page`}),`, as Text page does. There it sticks 24 px (space.24) below the top of the viewport while the article scrolls. In a grid or flex column it keeps its own height, which leaves it room to stick.`]}),`
`,y.jsx(t.h2,{id:`layouts`,children:`Layouts`}),`
`,y.jsxs(t.p,{children:[`The layout follows the viewport, and switches at the desktop breakpoint, `,y.jsx(t.code,{children:`$breakpoint-desktop`}),` from `,y.jsx(t.code,{children:`@critsource/design-tokens/breakpoints.scss`}),`. Both layouts show the same links, since content projects only once, so CSS switches between them with no script, and the nav renders the same on the server.`]}),`
`,y.jsx(t.p,{children:`From the breakpoint up, the nav shows its title over the links. Below it, the links sit in the panel of a Disclosure, whose summary shows the title. The panel starts closed, opens and closes as Disclosure does, and the nav stays in the flow of the page:`}),`
`,y.jsx(h,{of:l}),`
`,y.jsxs(t.p,{children:[`The nav renders the Disclosure in both layouts. From the breakpoint up, it hides the summary and the box of the Disclosure, and shows the links whether or not the panel is open, through `,y.jsx(t.code,{children:`::details-content`}),`.`]}),`
`,y.jsx(t.h2,{id:`marking-the-section-in-view`,children:`Marking the section in view`}),`
`,y.jsx(t.p,{children:`The nav marks the link of the section in view: the last section whose heading has reached the top third of the viewport. The section stays marked while the reader reads the rest of it, and before the first heading, the first link is marked. While the heading of the section that the hash of the address links to is in the top third, or anywhere in the viewport at the end of the page, that section is marked instead, such as after the reader follows its link or goes Back to it from another page, since the heading after a short section can sit in the top third too, and the end of the page can keep the heading of a last section below it. The nav never marks a link whose heading is missing from the page. Scroll the article to see the mark follow it:`}),`
`,y.jsx(h,{of:_}),`
`,y.jsxs(t.p,{children:[`The nav watches the headings with an `,y.jsx(t.code,{children:`IntersectionObserver`}),`, the address through `,y.jsx(t.code,{children:`Location`}),`, and the end of the page through the `,y.jsx(t.code,{children:`scroll`}),` event, once it has rendered in the browser, and stops when it is destroyed. On the server it renders with no link marked. A heading counts as reached once the document scrolls it up, so the page scrolls the document rather than a container of its own.`]}),`
`,y.jsx(t.h3,{id:`accessibility`,children:`Accessibility`}),`
`,y.jsxs(t.p,{children:[`The title "On this page" names the nav through `,y.jsx(t.code,{children:`aria-labelledby`}),`, so screen readers announce it as the On this page navigation. It names the nav on Mobile too, where it hides. The title is not a heading, so it stays out of the outline of the page.`]}),`
`,y.jsxs(t.p,{children:[`On Mobile, the summary is the target, at least 44 px tall, and a pointer, Enter, or Space opens the panel. The links of a closed panel stay out of the tab order. On Desktop, the hidden summary is out of the tab order, so Tab moves from link to link. The nav marks the link of the section in view with `,y.jsx(t.code,{children:`aria-current="location"`}),`, so screen readers announce it as the current location.`]}),`
`,y.jsx(t.h3,{id:`testing`,children:`Testing`}),`
`,y.jsxs(t.p,{children:[y.jsx(t.code,{children:`OnThisPageHarness`}),` from `,y.jsx(t.code,{children:`@critsource/ui-web/testing`}),` reads the nav in a test: the text and look of its title, which parts the current layout shows, the `,y.jsx(t.code,{children:`DisclosureHarness`}),` of its Disclosure, the harnesses of its links, the link that marks the section in view, where its parts start and end, its width, and how it sticks.`]}),`
`,y.jsx(t.h2,{id:`on-this-page-link`,children:`On this page link`}),`
`,y.jsx(t.p,{children:`A link to one section of the page.`}),`
`,y.jsx(h,{of:v}),`
`,y.jsx(i,{of:v}),`
`,y.jsx(t.h3,{id:`placing-a-link`,children:`Placing a link`}),`
`,y.jsxs(t.p,{children:[`On this page link is an attribute on `,y.jsx(t.code,{children:`<a>`}),`, so the element keeps the semantics and keyboard behavior of a native link. Point its `,y.jsx(t.code,{children:`href`}),` at the id of the heading of its section, and use the text of that heading as its label. The link renders the `,y.jsx(t.code,{children:`href`}),` as the path of the page plus the hash, such as `,y.jsx(t.code,{children:`/privacy#your-rights`}),`, since the `,y.jsx(t.code,{children:`<base href>`}),` of the app would resolve a bare `,y.jsx(t.code,{children:`#your-rights`}),` against the root page, so the link also leads to its section before the app boots, in a new tab, and when copied:`]}),`
`,y.jsx(t.pre,{children:y.jsx(t.code,{className:`language-html`,children:`<a dma-on-this-page-link href="#your-rights">Your rights</a>
`})}),`
`,y.jsx(t.p,{children:`The link fills its container. Stacked, the indicators at their starts draw a track down the list:`}),`
`,y.jsx(h,{of:g}),`
`,y.jsx(t.h3,{id:`clicking-a-link`,children:`Clicking a link`}),`
`,y.jsxs(t.p,{children:[`A click scrolls the heading into view, moves focus to it, and adds the hash to the path of the page, such as `,y.jsx(t.code,{children:`/privacy#your-rights`}),`, rather than following the link. When that adds an entry to the history, Back returns to where the reader was before the click. A heading that can't take focus by itself gets `,y.jsx(t.code,{children:`tabindex="-1"`}),` until it loses focus. When no element has the id that the `,y.jsx(t.code,{children:`href`}),` names, or the `,y.jsx(t.code,{children:`href`}),` leads to another page, the link behaves as a native link. A click with a modifier key or another button stays with the browser, such as Ctrl+click (Cmd+click on macOS) for a new tab.`]}),`
`,y.jsxs(t.p,{children:[`Until it loses focus, the link also marks the heading with `,y.jsx(t.code,{children:`data-dma-on-this-page-target`}),`, and the nav ships the rule that draws the focus ring 2 px inside the heading, since the heading spans the width of the prose. The rule matches `,y.jsx(t.code,{children:`:focus-visible`}),`, so a jump by keyboard draws the ring and a click draws none. A heading with a `,y.jsx(t.code,{children:`tabindex`}),` of its own stays unmarked and keeps its own focus style. In a Text page, the heading stops 24 px below the top of the viewport.`]}),`
`,y.jsx(t.h3,{id:`hover`,children:`Hover`}),`
`,y.jsx(t.p,{children:`The label turns to the default foreground color. The link draws no fill.`}),`
`,y.jsx(h,{of:o}),`
`,y.jsx(t.h3,{id:`focus`,children:`Focus`}),`
`,y.jsx(t.p,{children:`The link draws the focus ring outside itself on keyboard focus, and keeps the colors of its state.`}),`
`,y.jsx(h,{of:a}),`
`,y.jsx(t.h3,{id:`current`,children:`Current`}),`
`,y.jsxs(t.p,{children:[`The link of the section in view turns its label and its indicator to the accent color, and keeps them on hover and focus. It reads the state from `,y.jsx(t.code,{children:`aria-current="location"`}),` on the link, which the nav sets, and which also tells assistive technology:`]}),`
`,y.jsx(t.pre,{children:y.jsx(t.code,{className:`language-html`,children:`<a dma-on-this-page-link href="#your-rights" aria-current="location">Your rights</a>
`})}),`
`,y.jsx(h,{of:r}),`
`,y.jsx(t.h3,{id:`accessibility-1`,children:`Accessibility`}),`
`,y.jsxs(t.p,{children:[`The projected heading names the link to assistive technology. The current state comes from `,y.jsx(t.code,{children:`aria-current="location"`}),` rather than a class, so screen readers announce it as the current location, and color is not the only cue.`]}),`
`,y.jsx(t.p,{children:`The link is 37 px tall on one line, as Penpot draws it. That is below the 44 px minimum target size that Nav link keeps, but above the 24 px that WCAG 2.5.8 asks for, and the links stack with no gap, so each row of the list is a target.`}),`
`,y.jsx(t.h3,{id:`testing-1`,children:`Testing`}),`
`,y.jsxs(t.p,{children:[y.jsx(t.code,{children:`OnThisPageLinkHarness`}),` from `,y.jsx(t.code,{children:`@critsource/ui-web/testing`}),` reads a link in a test: its text, its colors and font weight, its size, padding, and corners, whether it marks the section in view, its indicator, and its focus ring.`]})]})}function MDXContent(n={}){let{wrapper:t}={...e(),...n.components};return t?y.jsx(t,{...n,children:y.jsx(_createMdxContent,{...n})}):_createMdxContent(n)}var y;function init_on_this_page(){return(init_on_this_page=n((()=>{y=m(),t(),c(),u()})))()}init_on_this_page();export{MDXContent as default};