import{n}from"./rolldown-runtime-Cn6zMrT5.js";import{M as t,N as e,c,n as a,s,x as o}from"./blocks-DhVk80y8.js";import{i,n as l,r,t as u}from"./data-table.stories-ypVMuOP7.js";function _createMdxContent(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,...e(),...n.components};return d.jsxs(d.Fragment,{children:[d.jsx(s,{of:r}),`
`,d.jsx(t.h1,{id:`data-table`,children:`Data table`}),`
`,d.jsx(t.p,{children:`Rows of data under a header row, which compare a few attributes across rows, such as the data that the Privacy page lists. It is the Data table component of the design system in Penpot.`}),`
`,d.jsx(a,{of:u}),`
`,d.jsx(t.h2,{id:`placing-a-data-table`,children:`Placing a data table`}),`
`,d.jsxs(t.p,{children:[`Data table is an attribute on `,d.jsx(t.code,{children:`<table>`}),`. Give it a `,d.jsx(t.code,{children:`<caption>`}),`, a `,d.jsx(t.code,{children:`<thead>`}),` with one row of `,d.jsx(t.code,{children:`<th scope="col">`}),`, and a `,d.jsx(t.code,{children:`<tbody>`}),` whose rows start with a `,d.jsx(t.code,{children:`<th scope="row">`}),`:`]}),`
`,d.jsx(t.pre,{children:d.jsx(t.code,{className:`language-html`,children:`<table dma-data-table>
    <caption>Data we process</caption>
    <thead>
        <tr>
            <th scope="col">Data</th>
            <th scope="col">Kept for</th>
        </tr>
    </thead>
    <tbody>
        <tr>
            <th scope="row">Server logs</th>
            <td>14 days</td>
        </tr>
    </tbody>
</table>
`})}),`
`,d.jsxs(t.p,{children:[`Write the `,d.jsx(t.code,{children:`<thead>`}),` and `,d.jsx(t.code,{children:`<tbody>`}),` yourself, since Angular adds neither. The table is as wide as its container, up to the measure of 720 px (`,d.jsx(t.code,{children:`--size-measure`}),`), so in a wider container, such as the canvas above, it stops at 720 px. It leaves its own place in the container to the section that holds it.`]}),`
`,d.jsxs(t.p,{children:[`The browser sizes each column from its content, so the longest column takes the most room, as in Penpot. To fix the width of a column, set it on a `,d.jsx(t.code,{children:`<col>`}),` in a `,d.jsx(t.code,{children:`<colgroup>`}),` after the caption.`]}),`
`,d.jsx(t.h2,{id:`viewport`,children:`Viewport`}),`
`,d.jsxs(t.p,{children:[`The layout follows the desktop breakpoint of `,d.jsx(t.code,{children:`@critsource/design-tokens`}),`, so the data table takes no input for it.`]}),`
`,d.jsx(t.h3,{id:`desktop`,children:`Desktop`}),`
`,d.jsx(t.p,{children:`From the breakpoint up, the rows sit under the header row, as the data table at the top of this page shows. The header row sits on the sunken background, and a divider splits each row from the one above it. The first cell of each row names it in strong body text; the other cells hold its data in small, muted body text.`}),`
`,d.jsx(t.h3,{id:`mobile`,children:`Mobile`}),`
`,d.jsx(t.p,{children:`Below the breakpoint, each row is a card, since the columns would leave each cell too little room. The first cell titles the card, and each other cell draws the label of its column above its data. The component copies each label from the text of the column header, again whenever the rows or the header row change, so a page sets no labels of its own.`}),`
`,d.jsx(a,{of:l,story:{inline:!1,height:`40rem`}}),`
`,d.jsx(t.h2,{id:`focus`,children:`Focus`}),`
`,d.jsx(t.p,{children:`A data table takes no focus, and Penpot draws no hover or focus state for it, since it is not interactive. A Link in a cell draws its own focus ring.`}),`
`,d.jsx(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,d.jsxs(t.p,{children:[`The caption names the table for assistive technology and stays out of sight, since the heading of the section names it on the page. The `,d.jsx(t.code,{children:`scope`}),` of each `,d.jsx(t.code,{children:`<th>`}),` tells assistive technology which cells it heads, so a screen reader reads each cell with its column and its row.`]}),`
`,d.jsx(t.p,{children:`Below the breakpoint, the header row leaves the screen but stays in the accessibility tree, so a screen reader still announces a table and reads each cell with its column. The card layout drops the table semantics of the elements in some browsers, so the component sets their roles itself. The label on each cell takes no text alternative, since a screen reader already reads the column header with the cell.`}),`
`,d.jsx(t.h2,{id:`testing`,children:`Testing`}),`
`,d.jsxs(t.p,{children:[d.jsx(t.code,{children:`DataTableHarness`}),` from `,d.jsx(t.code,{children:`@critsource/ui-web/testing`}),` reads a data table in a test: its caption and its size, the text, look, padding, box, and column label of each cell, the box, card border, and divider of each row, its border, and its width.`]})]})}function MDXContent(n={}){let{wrapper:t}={...e(),...n.components};return t?d.jsx(t,{...n,children:d.jsx(_createMdxContent,{...n})}):_createMdxContent(n)}var d;function init_data_table(){return(init_data_table=n((()=>{d=o(),t(),c(),i()})))()}init_data_table();export{MDXContent as default};