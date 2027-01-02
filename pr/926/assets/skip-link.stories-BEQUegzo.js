import{n,r}from"./rolldown-runtime-Cn6zMrT5.js";import{N as e,O,Q as c,U as f,b,dt as s,i,ut as l,y,z as d}from"./angular-platform-oFirdeuS.js";import{a,r as p,t}from"./dist-DrX97f72.js";import{t as h}from"./nav-link.component-h4t92Kzp.js";import{t as g}from"./nav-link-ByjFVfK4.js";import{i as _,n as v,r as u,t as o}from"./plain-click-CnbNH9W-.js";var x;function init_vite_plugin_angular_raw_L2hvbWUvcnVubmVyL3dvcmsvY3JpdHNvdXJjZS9jcml0c291cmNlL3BhY2thZ2VzL3VpL3dlYi9zcmMvY29tcG9uZW50cy9za2lwLWxpbmsvc2tpcC1saW5rLmNvbXBvbmVudC5odG1s(){return(init_vite_plugin_angular_raw_L2hvbWUvcnVubmVyL3dvcmsvY3JpdHNvdXJjZS9jcml0c291cmNlL3BhY2thZ2VzL3VpL3dlYi9zcmMvY29tcG9uZW50cy9za2lwLWxpbmsvc2tpcC1saW5rLmNvbXBvbmVudC5odG1s=n((()=>{x=`<ng-content />
`})))()}var S;function init_skip_link_component(){return(init_skip_link_component=n((()=>{S=`a[dma-skip-link]{top:var(--space-16);left:var(--space-16);clip-path:inset(50%);white-space:nowrap;width:1px;height:1px;position:fixed;overflow:hidden}a[dma-skip-link]:focus{z-index:1000;width:auto;height:auto;min-height:var(--size-target-min);padding:0 var(--space-16);clip-path:none;border-radius:var(--radius-md);outline:var(--border-width-focus) solid var(--color-focus-ring);outline-offset:var(--focus-offset);background:var(--color-accent-default);color:var(--color-foreground-on-accent);font-family:var(--typography-button-font-family);font-size:var(--typography-button-font-size);font-weight:var(--typography-button-font-weight);letter-spacing:var(--typography-button-letter-spacing);line-height:var(--typography-button-line-height);-webkit-text-decoration:var(--typography-button-text-decoration);text-decoration:var(--typography-button-text-decoration);text-transform:var(--typography-button-text-case);align-items:center;display:inline-flex;overflow:visible}[data-dma-skip-target]:focus{outline:var(--border-width-focus) solid var(--color-focus-ring);outline-offset:calc(-1 * var(--border-width-focus))}`})))()}var C,w;function init_skip_link_component$1(){return(init_skip_link_component$1=n((()=>{s(),init_vite_plugin_angular_raw_L2hvbWUvcnVubmVyL3dvcmsvY3JpdHNvdXJjZS9jcml0c291cmNlL3BhY2thZ2VzL3VpL3dlYi9zcmMvY29tcG9uZW50cy9za2lwLWxpbmsvc2tpcC1saW5rLmNvbXBvbmVudC5odG1s(),init_skip_link_component(),i(),y(),u(),o(),C=`data-dma-skip-target`,w=class SkipLinkComponent{href=b.required();document=c(f);pageHref=_(this.href);skipToTarget(n){let r=this.href();if(!v(n)||!r.startsWith(`#`))return;let e=this.document.getElementById(decodeURIComponent(r.slice(1)));e&&(n.preventDefault(),e.hasAttribute(`tabindex`)||(e.setAttribute(`tabindex`,`-1`),e.setAttribute(C,``),e.addEventListener(`blur`,()=>{e.removeAttribute(`tabindex`),e.removeAttribute(C)},{once:!0})),e.focus())}static propDecorators={href:[{type:e,args:[{isSignal:!0,alias:`href`,required:!0}]}]}},w=l([O({selector:`a[dma-skip-link]`,template:x,encapsulation:d.None,host:{"[attr.href]":`pageHref()`,"(click)":`skipToTarget($event)`},styles:[S]})],w)})))()}var T=r({Focus:()=>m,Hidden:()=>D,OnPage:()=>A,Target:()=>k,__namedExportsOrder:()=>j,default:()=>E}),E,D,m,k,A,j;function init_skip_link_stories(){return(init_skip_link_stories=n((()=>{t(),init_skip_link_component$1(),g(),E={title:`Elements/Skip link`,component:w,argTypes:{label:{description:`The content the skip link projects, which names it to assistive technology.`,control:`text`}},parameters:{controls:{exclude:[`skipToTarget`]}},decorators:[p(n=>`<div style="transform: translate(0); min-height: calc(var(--size-target-min) + 2 * var(--space-16))">${n}</div>`)],render:n=>({props:n,template:`<a dma-skip-link href="#main">{{ label }}</a>`})},D={args:{label:`Skip to main content`}},m={args:{label:`Skip to main content`},parameters:{pseudo:{focus:!0}}},k={args:{label:`Skip to main content`},parameters:{pseudo:{focus:[`main`]}},render:n=>({props:n,template:`
            <a dma-skip-link href="#story-target">{{ label }}</a>
            <main id="story-target" data-dma-skip-target tabindex="-1" style="padding: var(--space-24) var(--space-32)">
                Main content
            </main>
        `})},A={args:{label:`Skip to main content`},decorators:[a({imports:[h]})],render:n=>({props:n,template:`
            <a dma-skip-link href="#story-main">{{ label }}</a>
            <header style="display: flex; justify-content: flex-end; padding: var(--space-16)">
                <nav aria-label="Main" style="display: flex; gap: var(--space-4)">
                    <a dma-nav-link href="#">Compendium</a>
                    <a dma-nav-link href="#">Characters</a>
                    <a dma-nav-link href="#">Campaigns</a>
                </nav>
            </header>
            <main id="story-main" style="padding: var(--space-16)">Main content</main>
        `})},j=[`Hidden`,`Focus`,`Target`,`OnPage`],D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
    args: { label: 'Skip to main content' },
}`,...D.parameters?.docs?.source},description:{story:`The skip link before it gets focus: hidden from sight, but still in the accessibility tree.`,...D.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
    args: { label: 'Skip to main content' },
    parameters: { pseudo: { focus: true } },
}`,...m.parameters?.docs?.source},description:{story:`The skip link with focus, the look Penpot draws.`,...m.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
    args: { label: 'Skip to main content' },
    parameters: { pseudo: { focus: ['main'] } },
    render: (args) => ({
        props: args,
        template: \`
            <a dma-skip-link href="#story-target">{{ label }}</a>
            <main id="story-target" data-dma-skip-target tabindex="-1" style="padding: var(--space-24) var(--space-32)">
                Main content
            </main>
        \`,
    }),
}`,...k.parameters?.docs?.source},description:{story:`The target with focus once the skip link moved focus to it, the look of the Target board in Penpot.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
    args: { label: 'Skip to main content' },
    decorators: [moduleMetadata({ imports: [NavLinkComponent] })],
    render: (args) => ({
        props: args,
        template: \`
            <a dma-skip-link href="#story-main">{{ label }}</a>
            <header style="display: flex; justify-content: flex-end; padding: var(--space-16)">
                <nav aria-label="Main" style="display: flex; gap: var(--space-4)">
                    <a dma-nav-link href="#">Compendium</a>
                    <a dma-nav-link href="#">Characters</a>
                    <a dma-nav-link href="#">Campaigns</a>
                </nav>
            </header>
            <main id="story-main" style="padding: var(--space-16)">Main content</main>
        \`,
    }),
}`,...A.parameters?.docs?.source},description:{story:`The skip link as the first focusable item of a page. Press Tab in the story to show it, then Enter to skip.`,...A.parameters?.docs?.description}}}})))()}export{init_skip_link_stories as a,k as i,D as n,T as o,A as r,m as t};