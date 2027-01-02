import{n,r}from"./rolldown-runtime-Cn6zMrT5.js";import{N as e,O,b,dt as l,ut as o,y,z as c}from"./angular-platform-oFirdeuS.js";import{a,t}from"./dist-CyWR8yE3.js";import{n as d,t as f}from"./arg-types-tFarkrXK.js";import{a as p,n as m,t as h}from"./section-intro.component-Cf3esdtS.js";var g;function init_vite_plugin_angular_raw_L2hvbWUvcnVubmVyL3dvcmsvY3JpdHNvdXJjZS9jcml0c291cmNlL3BhY2thZ2VzL3VpL3dlYi9zcmMvY29tcG9uZW50cy9zZWN0aW9uL3NlY3Rpb24uY29tcG9uZW50Lmh0bWw(){return(init_vite_plugin_angular_raw_L2hvbWUvcnVubmVyL3dvcmsvY3JpdHNvdXJjZS9jcml0c291cmNlL3BhY2thZ2VzL3VpL3dlYi9zcmMvY29tcG9uZW50cy9zZWN0aW9uL3NlY3Rpb24uY29tcG9uZW50Lmh0bWw=n((()=>{g=`<div class="content"><ng-content /></div>
`})))()}var _;function init_section_component(){return(init_section_component=n((()=>{_=`section[dma-section]{padding:var(--space-section-block) var(--space-page-inline);background:var(--color-background-page);display:block}section[dma-section].surface{background:var(--color-background-surface)}section[dma-section]:focus-visible{outline:var(--border-width-focus) solid var(--color-focus-ring);outline-offset:calc(-1 * var(--border-width-focus))}section[dma-section]>.content{max-inline-size:var(--size-content-max);gap:var(--space-section-gap);flex-direction:column;margin-inline:auto;display:flex}section[dma-section]>.content>*{margin:0}`})))()}function sectionBackgroundAttr(n){return Object.values(v).includes(n)?n:s}var v,s;function init_section_types(){return(init_section_types=n((()=>{v={Page:`page`,Surface:`surface`},s=v.Page})))()}var i;function init_section_component$1(){return(init_section_component$1=n((()=>{l(),init_vite_plugin_angular_raw_L2hvbWUvcnVubmVyL3dvcmsvY3JpdHNvdXJjZS9jcml0c291cmNlL3BhY2thZ2VzL3VpL3dlYi9zcmMvY29tcG9uZW50cy9zZWN0aW9uL3NlY3Rpb24uY29tcG9uZW50Lmh0bWw(),init_section_component(),y(),init_section_types(),i=class SectionComponent{background=b(s,{transform:sectionBackgroundAttr});static propDecorators={background:[{type:e,args:[{isSignal:!0,alias:`background`,required:!1}]}]}},i=o([O({selector:`section[dma-section]`,template:g,encapsulation:c.None,host:{"[class.surface]":`background() === 'surface'`},styles:[_]})],i)})))()}function init_section_intro(){return(init_section_intro=n((()=>{m(),p()})))()}var x=r({Page:()=>C,PageFocus:()=>T,PageMobile:()=>E,Surface:()=>w,SurfaceMobile:()=>D,__namedExportsOrder:()=>u,default:()=>S}),S,C,w,T,E,D,u;function init_section_stories(){return(init_section_stories=n((()=>{t(),init_section_component$1(),init_section_types(),init_section_intro(),f(),S={title:`Regions/Section`,component:i,decorators:[a({imports:[h]})],parameters:{layout:`fullscreen`},argTypes:{background:d({values:v,typeName:`SectionBackground`,defaultValue:s,description:`What the section fills itself with: the page background, or the surface background.`})},render:n=>({props:n,template:`
            <section dma-section [background]="background" aria-labelledby="section-heading">
                <hgroup dma-section-intro>
                    <p>Eyebrow</p>
                    <h2 id="section-heading">Section heading</h2>
                    <p>One or two sentences that say what this section covers and why it matters to the reader.</p>
                </hgroup>
                <div class="slot">Section content</div>
            </section>
        `,styles:[`
                .slot {
                    display: grid;
                    place-items: center;
                    box-sizing: border-box;
                    min-block-size: 12.5rem;
                    border: var(--border-width-default) dashed var(--color-border-control);
                    border-radius: var(--radius-lg);
                    color: var(--color-foreground-muted);
                    font-size: var(--typography-body-sm-font-size);
                }
            `]})},C={args:{background:`page`}},w={args:{background:`surface`}},T={...C,parameters:{pseudo:{focusVisible:!0}}},E={...C,globals:{viewport:{value:`mobile1`,isRotated:!1}}},D={...w,globals:{viewport:{value:`mobile1`,isRotated:!1}}},u=[`Page`,`Surface`,`PageFocus`,`PageMobile`,`SurfaceMobile`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
    args: { background: 'page' },
}`,...C.parameters?.docs?.source},description:{story:`A section on the page background, from the desktop breakpoint up.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
    args: { background: 'surface' },
}`,...w.parameters?.docs?.source},description:{story:`A section on the surface background, from the desktop breakpoint up.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
    ...Page,
    parameters: { pseudo: { focusVisible: true } },
}`,...T.parameters?.docs?.source},description:{story:"A section on the page background after a jump by keyboard moved focus to it, such as `provideSectionScrolling` of\n`core-web` does for a section that the header links to.",...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
    ...Page,
    globals: { viewport: { value: 'mobile1', isRotated: false } },
}`,...E.parameters?.docs?.source},description:{story:`A section on the page background, with the smaller padding and gap below the desktop breakpoint. The docs page shows
the story in an iframe narrower than the breakpoint.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
    ...Surface,
    globals: { viewport: { value: 'mobile1', isRotated: false } },
}`,...D.parameters?.docs?.source},description:{story:`A section on the surface background, below the desktop breakpoint.`,...D.parameters?.docs?.description}}}})))()}export{D as a,w as i,T as n,init_section_stories as o,E as r,x as s,C as t};