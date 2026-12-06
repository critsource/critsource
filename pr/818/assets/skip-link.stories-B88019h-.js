import{n as e,r as t}from"./rolldown-runtime-BysEHYfo.js";import{D as n,H as r,M as i,R as a,Z as o,b as s,i as c,lt as l,ut as u,y as d}from"./angular-platform-W4qnwZ9Z.js";import{a as f,r as p,t as m}from"./dist-BywVi2ZA.js";import{t as h}from"./nav-link.component-nJ0c0EoQ.js";import{t as g}from"./nav-link-BrwzxFuv.js";import{i as _,n as v,r as y,t as b}from"./plain-click-HMAPkF7h.js";var x;function init_vite_plugin_angular_raw_L2hvbWUvcnVubmVyL3dvcmsvY3JpdHNvdXJjZS9jcml0c291cmNlL3BhY2thZ2VzL3VpL3dlYi9zcmMvY29tcG9uZW50cy9za2lwLWxpbmsvc2tpcC1saW5rLmNvbXBvbmVudC5odG1s(){return(init_vite_plugin_angular_raw_L2hvbWUvcnVubmVyL3dvcmsvY3JpdHNvdXJjZS9jcml0c291cmNlL3BhY2thZ2VzL3VpL3dlYi9zcmMvY29tcG9uZW50cy9za2lwLWxpbmsvc2tpcC1saW5rLmNvbXBvbmVudC5odG1s=e((()=>{x=`<ng-content />
`})))()}var S;function init_skip_link_component(){return(init_skip_link_component=e((()=>{S=`a[dma-skip-link]{top:var(--space-16);left:var(--space-16);clip-path:inset(50%);white-space:nowrap;width:1px;height:1px;position:fixed;overflow:hidden}a[dma-skip-link]:focus{z-index:1000;width:auto;height:auto;min-height:var(--size-target-min);padding:0 var(--space-16);clip-path:none;border-radius:var(--radius-md);outline:var(--border-width-focus) solid var(--color-focus-ring);outline-offset:var(--focus-offset);background:var(--color-accent-default);color:var(--color-foreground-on-accent);font-family:var(--typography-button-font-family);font-size:var(--typography-button-font-size);font-weight:var(--typography-button-font-weight);letter-spacing:var(--typography-button-letter-spacing);line-height:var(--typography-button-line-height);-webkit-text-decoration:var(--typography-button-text-decoration);text-decoration:var(--typography-button-text-decoration);text-transform:var(--typography-button-text-case);align-items:center;display:inline-flex;overflow:visible}[data-dma-skip-target]:focus{outline:var(--border-width-focus) solid var(--color-focus-ring);outline-offset:calc(-1 * var(--border-width-focus))}`})))()}var C,w;function init_skip_link_component$1(){return(init_skip_link_component$1=e((()=>{u(),init_vite_plugin_angular_raw_L2hvbWUvcnVubmVyL3dvcmsvY3JpdHNvdXJjZS9jcml0c291cmNlL3BhY2thZ2VzL3VpL3dlYi9zcmMvY29tcG9uZW50cy9za2lwLWxpbmsvc2tpcC1saW5rLmNvbXBvbmVudC5odG1s(),init_skip_link_component(),c(),d(),y(),b(),C=`data-dma-skip-target`,w=class SkipLinkComponent{href=s.required();document=o(r);pageHref=_(this.href);skipToTarget(e){let t=this.href();if(!v(e)||!t.startsWith(`#`))return;let n=this.document.getElementById(decodeURIComponent(t.slice(1)));n&&(e.preventDefault(),n.hasAttribute(`tabindex`)||(n.setAttribute(`tabindex`,`-1`),n.setAttribute(C,``),n.addEventListener(`blur`,()=>{n.removeAttribute(`tabindex`),n.removeAttribute(C)},{once:!0})),n.focus())}static propDecorators={href:[{type:i,args:[{isSignal:!0,alias:`href`,required:!0}]}]}},w=l([n({selector:`a[dma-skip-link]`,template:x,encapsulation:a.None,host:{"[attr.href]":`pageHref()`,"(click)":`skipToTarget($event)`},styles:[S]})],w)})))()}var T=t({Focus:()=>O,Hidden:()=>D,OnPage:()=>A,Target:()=>k,__namedExportsOrder:()=>j,default:()=>E}),E,D,O,k,A,j;function init_skip_link_stories(){return(init_skip_link_stories=e((()=>{m(),init_skip_link_component$1(),g(),E={title:`Elements/Skip link`,component:w,argTypes:{label:{description:`The content the skip link projects, which names it to assistive technology.`,control:`text`}},parameters:{controls:{exclude:[`skipToTarget`]}},decorators:[p(e=>`<div style="transform: translate(0); min-height: calc(var(--size-target-min) + 2 * var(--space-16))">${e}</div>`)],render:e=>({props:e,template:`<a dma-skip-link href="#main">{{ label }}</a>`})},D={args:{label:`Skip to main content`}},O={args:{label:`Skip to main content`},parameters:{pseudo:{focus:!0}}},k={args:{label:`Skip to main content`},parameters:{pseudo:{focus:[`main`]}},render:e=>({props:e,template:`
            <a dma-skip-link href="#story-target">{{ label }}</a>
            <main id="story-target" data-dma-skip-target tabindex="-1" style="padding: var(--space-24) var(--space-32)">
                Main content
            </main>
        `})},A={args:{label:`Skip to main content`},decorators:[f({imports:[h]})],render:e=>({props:e,template:`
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
}`,...D.parameters?.docs?.source},description:{story:`The skip link before it gets focus: hidden from sight, but still in the accessibility tree.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
    args: { label: 'Skip to main content' },
    parameters: { pseudo: { focus: true } },
}`,...O.parameters?.docs?.source},description:{story:`The skip link with focus, the look Penpot draws.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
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
}`,...A.parameters?.docs?.source},description:{story:`The skip link as the first focusable item of a page. Press Tab in the story to show it, then Enter to skip.`,...A.parameters?.docs?.description}}}})))()}export{init_skip_link_stories as a,k as i,D as n,T as o,A as r,O as t};