import{n}from"./rolldown-runtime-Cn6zMrT5.js";import{M as t,N as e,c,i,n as f,s,x as d}from"./blocks-DEIg3b0J.js";import{a,i as l,n as u,o,r,t as p}from"./tabs.stories-CCAumGal.js";function _createMdxContent(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...e(),...n.components};return m.jsxs(m.Fragment,{children:[m.jsx(s,{of:o}),`
`,m.jsx(t.h1,{id:`tabs`,children:`Tabs`}),`
`,m.jsx(t.p,{children:`Switches between views of the same content, such as the parts of a character sheet, without leaving the page. It is the Tab list and Tab components of the design system in Penpot, with a panel for the content of each tab. To move between pages, use Nav link instead.`}),`
`,m.jsx(f,{of:p}),`
`,m.jsx(i,{of:p}),`
`,m.jsx(t.h2,{id:`placing-tabs`,children:`Placing tabs`}),`
`,m.jsxs(t.p,{children:[`Put a `,m.jsx(t.code,{children:`button[dma-tab]`}),` in a `,m.jsx(t.code,{children:`dma-tab-list`}),` for each view, and a `,m.jsx(t.code,{children:`dma-tab-panel`}),` for its content wherever the page needs it. Each tab names its panel through a template reference. Name the tab list with `,m.jsx(t.code,{children:`aria-label`}),`, or with `,m.jsx(t.code,{children:`aria-labelledby`}),` when a heading on the page names it:`]}),`
`,m.jsx(t.pre,{children:m.jsx(t.code,{className:`language-html`,children:`<dma-tab-list aria-label="Character sheet">
    <button dma-tab [panel]="stats">Stats</button>
    <button dma-tab [panel]="spells">Spells</button>
</dma-tab-list>
<dma-tab-panel #stats>…</dma-tab-panel>
<dma-tab-panel #spells>…</dma-tab-panel>
`})}),`
`,m.jsxs(t.p,{children:[`The tab list keeps which tab is selected, and starts on the first. `,m.jsx(t.code,{children:`selected`}),` holds the index of the selected tab: bind it to start on another tab, or two-way to follow the selection, as in `,m.jsx(t.code,{children:`[(selected)]="index"`}),`. An index without a tab selects the first.`]}),`
`,m.jsx(t.p,{children:`Each tab links itself to its panel, so the page writes no ids or ARIA attributes. A panel shows only while its tab is selected, and a panel that no tab names stays hidden. A hidden panel stays in the page, so its content keeps its state, such as a scroll position or a form, across a switch of tabs.`}),`
`,m.jsx(t.h2,{id:`tab-list`,children:`Tab list`}),`
`,m.jsx(t.p,{children:`The tab list fills its container, with its tabs side by side, each as wide as its label, and draws a divider along its bottom edge.`}),`
`,m.jsx(t.p,{children:`When the tabs do not fit, the tab list scrolls sideways. It draws no scrollbar, which would add to its height and cover the divider: a swipe, Shift with the mouse wheel, a scroll button, or the keys that move between the tabs scroll it.`}),`
`,m.jsx(f,{of:l}),`
`,m.jsx(t.p,{children:`A list that scrolls clips what it draws outside its box, so the tab list reaches 4 px past its container on each side, the room of the focus ring of a tab, and pads that room back. It still takes the height of a tab in the page. Leave that room unclipped around the tab list, so the focus ring shows whole.`}),`
`,m.jsx(t.h3,{id:`selected-tab-in-view`,children:`Selected tab in view`}),`
`,m.jsxs(t.p,{children:[`The selected tab always scrolls fully into view, clear of the fades and with the room of its focus ring: when the list starts, when the page changes `,m.jsx(t.code,{children:`selected`}),`, on a click, and on a key. The list scrolls the least distance that shows the tab whole, and leaves a tab that already shows whole where it is. It scrolls only itself, never the page, and leaves the focus where it was.`]}),`
`,m.jsx(t.p,{children:`The scroll on start is instant. Every later scroll is smooth, and instant when the reader prefers reduced motion. The list scrolls only when the selection changes, so a resize, or tabs that are added, removed, or change width, leave the tabs where they are.`}),`
`,m.jsx(t.h3,{id:`fades`,children:`Fades`}),`
`,m.jsx(t.p,{children:`The tab list fades its tabs out at each end that has more tabs past it, and draws no fade while its tabs fit. At that end, the tabs hide under the scroll button and the room of the focus ring, and fade in over the next 16 px. The fades follow the list as it scrolls, as its container resizes, and as tabs are added, removed, or change width. They leave the tabs where they are.`}),`
`,m.jsx(t.h3,{id:`scroll-buttons`,children:`Scroll buttons`}),`
`,m.jsx(t.p,{children:`The tab list shows a scroll button over each end that has more tabs past it, with a chevron that points the way it scrolls, and none while its tabs fit. A click scrolls until the next tab past that end shows whole. The scroll is smooth, and instant when the reader prefers reduced motion. The buttons follow the list as it scrolls, as its container resizes, and as tabs are added, removed, or change width.`}),`
`,m.jsx(t.p,{children:`Each button is 44 px square, the minimum target size, and lies over its end of the list, so the tabs stay where they are as it shows and hides. It draws the quiet look: no fill or border, and a chevron in the muted text color. Hover fills it, and turns the chevron to the default text color, as it does a tab.`}),`
`,m.jsx(t.p,{children:`The buttons are for the pointer, and work the same with a mouse, a pen, or touch. They stay out of the tab order and the accessibility tree, since the keys reach every tab, and a press on one leaves the focus where it was. They draw no focus ring, since they take no focus.`}),`
`,m.jsx(t.h2,{id:`tab`,children:`Tab`}),`
`,m.jsx(t.h3,{id:`default`,children:`Default`}),`
`,m.jsx(t.p,{children:`A tab shows its label in the muted text color.`}),`
`,m.jsx(t.h3,{id:`selected`,children:`Selected`}),`
`,m.jsx(t.p,{children:`The selected tab shows its label in the default text color, and draws the indicator in the accent color along its bottom edge, over the divider, so the selection never relies on the text color alone. A click selects a tab.`}),`
`,m.jsx(t.h3,{id:`hover`,children:`Hover`}),`
`,m.jsx(t.p,{children:`A tab fills its box, and shows its label in the default text color. The selected tab keeps its indicator.`}),`
`,m.jsx(f,{of:r}),`
`,m.jsx(t.h3,{id:`focus`,children:`Focus`}),`
`,m.jsx(t.p,{children:`A tab draws the focus ring outside itself on keyboard focus, and keeps the look of its state. A click draws no ring.`}),`
`,m.jsx(f,{of:u}),`
`,m.jsx(t.h2,{id:`keyboard`,children:`Keyboard`}),`
`,m.jsx(t.p,{children:`The tabs activate automatically, as the ARIA Authoring Practices Guide describes for panels whose content shows without delay: the keys that move between the tabs also select them.`}),`
`,m.jsxs(t.ul,{children:[`
`,m.jsxs(t.li,{children:[m.jsx(t.strong,{children:`Right arrow`}),` moves to and selects the next tab, or the first tab from the last.`]}),`
`,m.jsxs(t.li,{children:[m.jsx(t.strong,{children:`Left arrow`}),` moves to and selects the previous tab, or the last tab from the first.`]}),`
`,m.jsxs(t.li,{children:[m.jsx(t.strong,{children:`Home`}),` and `,m.jsx(t.strong,{children:`End`}),` move to and select the first and the last tab.`]}),`
`,m.jsxs(t.li,{children:[m.jsx(t.strong,{children:`Tab`}),` leaves the tab list for the panel of the selected tab.`]}),`
`]}),`
`,m.jsx(t.p,{children:`A key pressed with Alt, Ctrl, or Meta stays with the browser, so Alt with the left arrow still goes back a page.`}),`
`,m.jsx(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,m.jsxs(t.p,{children:[`The tab list, each tab, and each panel take the `,m.jsx(t.code,{children:`tablist`}),`, `,m.jsx(t.code,{children:`tab`}),`, and `,m.jsx(t.code,{children:`tabpanel`}),` roles. The selected tab carries `,m.jsx(t.code,{children:`aria-selected="true"`}),`, each tab points at its panel through `,m.jsx(t.code,{children:`aria-controls`}),`, and each panel takes its name from its tab through `,m.jsx(t.code,{children:`aria-labelledby`}),`. Only the selected tab is in the tab order, and the panel follows it, so Tab moves from the tab list into the panel, which draws the focus ring outside itself as the tabs do.`]}),`
`,m.jsxs(t.p,{children:[`Each tab is 44 px tall, the minimum target size, and is a `,m.jsx(t.code,{children:`<button type="button">`}),`, so it submits no form it sits in.`]}),`
`,m.jsx(t.h2,{id:`testing`,children:`Testing`}),`
`,m.jsxs(t.p,{children:[m.jsx(t.code,{children:`TabListHarness`}),` from `,m.jsx(t.code,{children:`@critsource/ui-web/testing`}),` reads a tab list in a test: its tabs and their labels, the labels of the selected and the focused tab, whether it scrolls and which tabs and focus rings show within it, which tabs show clear of its scroll buttons, which ends show a scroll button and where, its fades, its size, the gap between its tabs, and its divider. `,m.jsx(t.code,{children:`TabListScrollButtonHarness`}),` reads each scroll button: its end, its chevron, its look, its `,m.jsx(t.code,{children:`type`}),`, `,m.jsx(t.code,{children:`tabindex`}),`, and `,m.jsx(t.code,{children:`aria-hidden`}),`; `,m.jsx(t.code,{children:`click()`}),` scrolls the list. `,m.jsx(t.code,{children:`TabHarness`}),` reads each tab: its label, whether it is selected or focused, its id, `,m.jsx(t.code,{children:`aria-controls`}),`, and `,m.jsx(t.code,{children:`tabindex`}),`, and its look, box, size, indicator, and focus ring; `,m.jsx(t.code,{children:`click()`}),` selects it, `,m.jsx(t.code,{children:`focus()`}),` focuses it so a test can press keys from it, and `,m.jsx(t.code,{children:`TabHarness.with({ label })`}),` finds the tab of a label. `,m.jsx(t.code,{children:`TabPanelHarness`}),` reads each panel: its text, whether it shows or has the focus, its focus ring, its id, `,m.jsx(t.code,{children:`aria-labelledby`}),`, and `,m.jsx(t.code,{children:`tabindex`}),`.`]})]})}function MDXContent(n={}){let{wrapper:t}={...e(),...n.components};return t?m.jsx(t,{...n,children:m.jsx(_createMdxContent,{...n})}):_createMdxContent(n)}var m;function init_tabs(){return(init_tabs=n((()=>{m=d(),t(),c(),a()})))()}init_tabs();export{MDXContent as default};