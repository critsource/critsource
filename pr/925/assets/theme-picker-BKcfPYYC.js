import{n}from"./rolldown-runtime-Cn6zMrT5.js";import{M as t,N as e,c,i,n as m,s,x as p}from"./blocks-DEIg3b0J.js";import{a,c as d,i as u,l,n as f,o,r,s as h,t as g}from"./theme-picker.stories-BZkxI63s.js";function _createMdxContent(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,p:`p`,pre:`pre`,...e(),...n.components};return _.jsxs(_.Fragment,{children:[_.jsx(s,{of:l}),`
`,_.jsx(t.h1,{id:`theme-picker`,children:`Theme picker`}),`
`,_.jsx(t.p,{children:`Lets the reader pick the color scheme: System, Light, or Dark. It is the Theme picker component of the design system in Penpot, with a Theme option component for each choice, and Header, Mobile menu, and Footer hold it.`}),`
`,_.jsx(m,{of:a}),`
`,_.jsx(i,{of:a}),`
`,_.jsx(t.h2,{id:`placing-a-picker`,children:`Placing a picker`}),`
`,_.jsxs(t.p,{children:[`Theme picker is an attribute on `,_.jsx(t.code,{children:`<fieldset>`}),`, so the options form one group of native radio inputs. It reads and saves the choice through `,_.jsx(t.code,{children:`ThemeService`}),`, so it needs no inputs or outputs to work:`]}),`
`,_.jsx(t.pre,{children:_.jsx(t.code,{className:`language-html`,children:`<fieldset dma-theme-picker></fieldset>

<fieldset dma-theme-picker display="icons"></fieldset>
`})}),`
`,_.jsx(t.p,{children:`Each picker gives its radio inputs a name of its own, so a page can hold more than one. Every picker shows the same choice, since they share the service. On a prerendered page, a picker shows System until the app starts and the service reads the saved choice.`}),`
`,_.jsx(t.h2,{id:`display`,children:`Display`}),`
`,_.jsxs(t.p,{children:[_.jsx(t.code,{children:`display`}),` picks how the options show, and an unknown value draws the default. Each option draws a default, a hover, a focus, and a selected state. In these stories, a stand-in for `,_.jsx(t.code,{children:`ThemeService`}),` picks the selected option, so a click leaves the theme of the preview to the theme toolbar.`]}),`
`,_.jsx(t.h3,{id:`labels`,children:`Labels`}),`
`,_.jsxs(t.p,{children:[_.jsx(t.code,{children:`ThemePickerDisplay.Labels`}),`, the default, shows each icon with its label.`]}),`
`,_.jsx(m,{of:h}),`
`,_.jsx(m,{of:o}),`
`,_.jsx(m,{of:g}),`
`,_.jsx(t.h3,{id:`icons`,children:`Icons`}),`
`,_.jsxs(t.p,{children:[_.jsx(t.code,{children:`ThemePickerDisplay.Icons`}),` shows the icons alone, for places where space is tight.`]}),`
`,_.jsx(m,{of:f}),`
`,_.jsx(m,{of:u}),`
`,_.jsx(m,{of:r}),`
`,_.jsx(t.h3,{id:`narrow-containers`,children:`Narrow containers`}),`
`,_.jsxs(t.p,{children:[`Where a layout stretches the picker across its parent, the labels can run past its border on a narrow screen. A picker that fills its parent therefore switches to the icons display by itself when its width inside the border drops below 17.5rem (280 px), the 274 px that the three options with labels need, rounded up. The options keep their labels for assistive technology, and the `,_.jsx(t.code,{children:`display`}),` input stays as it is.`]}),`
`,_.jsxs(t.p,{children:[`The picker always names itself the container `,_.jsx(t.code,{children:`dma-theme-picker`}),`, but a size container ignores the width of its content, so the placement opts in with `,_.jsx(t.code,{children:`container-type: inline-size`}),` next to the rules that stretch the picker. Footer does it below the desktop breakpoint, and Mobile menu always. A picker that sizes to its content, as in Header and in Footer from the desktop breakpoint up, is no container and keeps the `,_.jsx(t.code,{children:`display`}),` it has. A page that stretches a picker itself does the same:`]}),`
`,_.jsx(t.pre,{children:_.jsx(t.code,{className:`language-scss`,children:`.settings > [dma-theme-picker] {
    display: flex;
    container-type: inline-size;
}
`})}),`
`,_.jsx(t.h2,{id:`focus`,children:`Focus`}),`
`,_.jsx(t.p,{children:`Tab moves focus to the selected option, and the arrow keys move the choice to the next or previous option, as in any group of radio inputs. The option with focus draws the focus ring outside itself, and keeps the look of its state.`}),`
`,_.jsx(t.h2,{id:`accessibility`,children:`Accessibility`}),`
`,_.jsx(t.p,{children:`The picker is a group named "Theme", and each option is a radio input named by its label. The icons display hides the labels from sight but not from assistive technology, so each option keeps its name. The icons hide themselves, so screen readers announce each label once. In forced colors mode, the selected option takes the highlight color as its border.`}),`
`,_.jsx(t.p,{children:`The picker is 44 px tall, the minimum target size, and each option inside it 36 px.`}),`
`,_.jsx(t.h2,{id:`testing`,children:`Testing`}),`
`,_.jsxs(t.p,{children:[_.jsx(t.code,{children:`ThemePickerHarness`}),` from `,_.jsx(t.code,{children:`@critsource/ui-web/testing`}),` reads a picker in a test: its themes, its selected theme, the names of its radio inputs, its look and size, the width it leaves inside its border, how far its last option runs past that width, its options, and the option of a theme. `,_.jsx(t.code,{children:`ThemeOptionHarness`}),` reads each option: its theme, whether it is checked, the name of its radio input, and its look, size, icon size, label, and focus ring. `,_.jsx(t.code,{children:`ThemeOptionHarness.with({ theme })`}),` finds the option of a theme.`]})]})}function MDXContent(n={}){let{wrapper:t}={...e(),...n.components};return t?_.jsx(t,{...n,children:_.jsx(_createMdxContent,{...n})}):_createMdxContent(n)}var _;function init_theme_picker(){return(init_theme_picker=n((()=>{_=p(),t(),c(),d()})))()}init_theme_picker();export{MDXContent as default};