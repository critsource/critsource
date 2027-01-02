import{n as e,r as t}from"./rolldown-runtime-Cn6zMrT5.js";import{$ as n,A,C,E,F,G,J,N,O,Q as d,Y,_,b,dt as h,f,m,p,ut as S,w,x,y}from"./angular-platform-oFirdeuS.js";import{r,t as v}from"./dist-DrX97f72.js";import{x as T,y as a}from"./icon-sun.component-BLRgLsv3.js";import{t as D}from"./icon-DL12Y_9E.js";var u;function init_vite_plugin_angular_raw_L2hvbWUvcnVubmVyL3dvcmsvY3JpdHNvdXJjZS9jcml0c291cmNlL3BhY2thZ2VzL3VpL3dlYi9zcmMvY29tcG9uZW50cy90YWJzL3RhYi5jb21wb25lbnQuaHRtbA(){return(init_vite_plugin_angular_raw_L2hvbWUvcnVubmVyL3dvcmsvY3JpdHNvdXJjZS9jcml0c291cmNlL3BhY2thZ2VzL3VpL3dlYi9zcmMvY29tcG9uZW50cy90YWJzL3RhYi5jb21wb25lbnQuaHRtbA=e((()=>{u=`<ng-content />
<span class="indicator"></span>
`})))()}var k;function init_tab_component(){return(init_tab_component=e((()=>{k=`:host{box-sizing:border-box;height:var(--size-target-min);padding:0 var(--space-16);border-radius:var(--radius-sm);color:var(--color-foreground-muted);white-space:nowrap;cursor:pointer;font-family:var(--typography-nav-font-family);font-size:var(--typography-nav-font-size);font-weight:var(--typography-nav-font-weight);letter-spacing:var(--typography-nav-letter-spacing);line-height:var(--typography-nav-line-height);-webkit-text-decoration:var(--typography-nav-text-decoration);text-decoration:var(--typography-nav-text-decoration);text-transform:var(--typography-nav-text-case);background:0 0;border:none;flex:none;justify-content:center;align-items:center;margin:0;display:inline-flex;position:relative}@media (width<20em){:host{max-inline-size:100%;height:auto;min-height:var(--size-target-min);white-space:normal}}.indicator{height:var(--size-indicator);background-color:var(--color-accent-text);display:none;position:absolute;inset:auto 0 0}:host([aria-selected=true]){color:var(--color-foreground-default)}:host([aria-selected=true]) .indicator{display:block}:host(:hover){background-color:var(--color-background-hover);color:var(--color-foreground-default)}:host(:focus-visible){outline:var(--border-width-focus) solid var(--color-focus-ring);outline-offset:var(--focus-offset)}`})))()}var i;function init_vite_plugin_angular_raw_L2hvbWUvcnVubmVyL3dvcmsvY3JpdHNvdXJjZS9jcml0c291cmNlL3BhY2thZ2VzL3VpL3dlYi9zcmMvY29tcG9uZW50cy90YWJzL3RhYi1saXN0LmNvbXBvbmVudC5odG1s(){return(init_vite_plugin_angular_raw_L2hvbWUvcnVubmVyL3dvcmsvY3JpdHNvdXJjZS9jcml0c291cmNlL3BhY2thZ2VzL3VpL3dlYi9zcmMvY29tcG9uZW50cy90YWJzL3RhYi1saXN0LmNvbXBvbmVudC5odG1s=e((()=>{i=`<div #tabs class="tabs" role="presentation" (scroll)="update()">
    <ng-content />
</div>
@if (scrollsStart()) {
    <button
        type="button"
        class="scroll-button start"
        tabindex="-1"
        aria-hidden="true"
        (mousedown)="$event.preventDefault()"
        (click)="scroll('start')"
    >
        <dma-icon-chevron-left />
    </button>
}
@if (scrollsEnd()) {
    <button
        type="button"
        class="scroll-button end"
        tabindex="-1"
        aria-hidden="true"
        (mousedown)="$event.preventDefault()"
        (click)="scroll('end')"
    >
        <dma-icon-chevron-right />
    </button>
}
`})))()}var j;function init_tab_list_component(){return(init_tab_list_component=e((()=>{j=`:host{margin:calc(-1 * calc(var(--border-width-focus) + var(--focus-offset)));background:linear-gradient(var(--color-border-divider), var(--color-border-divider)) left calc(var(--border-width-focus) + var(--focus-offset)) bottom calc(var(--border-width-focus) + var(--focus-offset))/calc(100% - 2 * calc(var(--border-width-focus) + var(--focus-offset))) var(--border-width-default) no-repeat;display:block;position:relative}.tabs{--hide-start:0px;--show-start:0px;--hide-end:0px;--show-end:0px;align-items:flex-end;column-gap:var(--space-4);scrollbar-width:none;padding:calc(var(--border-width-focus) + var(--focus-offset));scroll-padding-inline:calc(var(--border-width-focus) + var(--focus-offset));display:flex;overflow-x:auto}@media (width<20em){.tabs{flex-wrap:wrap}}:host(.scrolls-start) .tabs{--hide-start:calc(calc(var(--border-width-focus) + var(--focus-offset)) + var(--size-target-min));--show-start:calc(calc(calc(var(--border-width-focus) + var(--focus-offset)) + var(--size-target-min)) + var(--space-16));scroll-padding-inline-start:calc(calc(calc(var(--border-width-focus) + var(--focus-offset)) + var(--size-target-min)) + var(--space-16))}:host(.scrolls-end) .tabs{--hide-end:calc(calc(var(--border-width-focus) + var(--focus-offset)) + var(--size-target-min));--show-end:calc(calc(calc(var(--border-width-focus) + var(--focus-offset)) + var(--size-target-min)) + var(--space-16));scroll-padding-inline-end:calc(calc(calc(var(--border-width-focus) + var(--focus-offset)) + var(--size-target-min)) + var(--space-16))}:host(.scrolls-start) .tabs,:host(.scrolls-end) .tabs{-webkit-mask-image:linear-gradient(to right, transparent var(--hide-start), black var(--show-start), black calc(100% - var(--show-end)), transparent calc(100% - var(--hide-end)));mask-image:linear-gradient(to right, transparent var(--hide-start), black var(--show-start), black calc(100% - var(--show-end)), transparent calc(100% - var(--hide-end)))}.scroll-button{top:calc(var(--border-width-focus) + var(--focus-offset));box-sizing:border-box;width:var(--size-target-min);height:var(--size-target-min);border-radius:var(--radius-sm);color:var(--color-foreground-muted);cursor:pointer;background:0 0;border:none;outline:none;justify-content:center;align-items:center;margin:0;padding:0;display:flex;position:absolute}.scroll-button.start{left:calc(var(--border-width-focus) + var(--focus-offset))}.scroll-button.end{right:calc(var(--border-width-focus) + var(--focus-offset))}.scroll-button:hover{background-color:var(--color-background-hover);color:var(--color-foreground-default)}`})))()}var M;function init_tabs_tokens(){return(init_tabs_tokens=e((()=>{y(),M=new G(`TAB`)})))()}function readScrollBehavior(){return matchMedia(`(prefers-reduced-motion: reduce)`).matches?`instant`:`smooth`}var l,P,o;function init_tab_list_component$1(){return(init_tab_list_component$1=e((()=>{h(),init_vite_plugin_angular_raw_L2hvbWUvcnVubmVyL3dvcmsvY3JpdHNvdXJjZS9jcml0c291cmNlL3BhY2thZ2VzL3VpL3dlYi9zcmMvY29tcG9uZW50cy90YWJzL3RhYi1saXN0LmNvbXBvbmVudC5odG1s(),init_tab_list_component(),y(),D(),init_tabs_tokens(),l={ArrowLeft:(e,t)=>(e-1+t)%t,ArrowRight:(e,t)=>(e+1)%t,Home:()=>0,End:(e,t)=>t-1},P=1,o=class TabListComponent{selected=x(0);tabs=_(M);tabElements=_(M,{read:A});scroller=C.required(`tabs`);scrollsStart=n(!1);scrollsEnd=n(!1);measured=n(!1);selectedTab=w(()=>{let e=this.tabs();return e[this.selected()]??e[0]??null});constructor(){m(e=>{let t=[this.scroller(),...this.tabElements()].map(e=>e.nativeElement),n=new ResizeObserver(()=>{this.update(),this.measured.set(!0)});for(let e of t)n.observe(e);e(()=>{n.disconnect()})});let e=!0;m(()=>{let t=this.selectedTab();this.measured()&&t&&(E(()=>{this.reveal(t,e?`instant`:readScrollBehavior())}),e=!1)})}select(e){let t=this.tabs().indexOf(e);t!==-1&&this.selected.set(t)}move(e){let t=l[e.key],n=this.tabs(),A=this.selectedTab();if(!t||!A||e.altKey||e.ctrlKey||e.metaKey)return;let C=n[t(n.indexOf(A),n.length)];C&&(e.preventDefault(),this.select(C),C.focus())}update(){let{scrollLeft:e,scrollWidth:t,clientWidth:n}=this.scroller().nativeElement;this.scrollsStart.set(e>P),this.scrollsEnd.set(t-n-e>P)}scroll(e){let{start:t,end:n}=this.readClearSpan(),A=this.tabElements().map(e=>e.nativeElement.getBoundingClientRect()),C=e===`start`?(A.findLast(e=>e.left<t-P)?.left??t)-t:(A.find(e=>e.right>n+P)?.right??n)-n;this.scroller().nativeElement.scrollBy({left:C,behavior:readScrollBehavior()})}reveal(e,t){let n=this.tabElements()[this.tabs().indexOf(e)]?.nativeElement;if(!n)return;let{start:A,end:C}=this.readClearSpan(),{left:E,right:F}=n.getBoundingClientRect(),G=E<A-P?E-A:F>C+P?Math.min(F-C,E-A):0;G!==0&&this.scroller().nativeElement.scrollBy({left:G,behavior:t})}readClearSpan(){let e=this.scroller().nativeElement,t=e.getBoundingClientRect(),{scrollPaddingLeft:n,scrollPaddingRight:A}=getComputedStyle(e);return{start:t.left+parseFloat(n),end:t.right-parseFloat(A)}}static ctorParameters=()=>[];static propDecorators={selected:[{type:N,args:[{isSignal:!0,alias:`selected`,required:!1}]},{type:F,args:[`selectedChange`]}],tabs:[{type:f,args:[M,{isSignal:!0}]}],tabElements:[{type:f,args:[M,{read:A,isSignal:!0}]}],scroller:[{type:p,args:[`tabs`,{isSignal:!0}]}]}},o=S([O({selector:`dma-tab-list`,template:i,imports:[T,a],host:{role:`tablist`,"[class.scrolls-start]":`scrollsStart()`,"[class.scrolls-end]":`scrollsEnd()`,"(keydown)":`move($event)`},styles:[j]})],o)})))()}var I,L;function init_tab_component$1(){return(init_tab_component$1=e((()=>{h(),init_vite_plugin_angular_raw_L2hvbWUvcnVubmVyL3dvcmsvY3JpdHNvdXJjZS9jcml0c291cmNlL3BhY2thZ2VzL3VpL3dlYi9zcmMvY29tcG9uZW50cy90YWJzL3RhYi5jb21wb25lbnQuaHRtbA(),init_tab_component(),y(),init_tab_list_component$1(),init_tabs_tokens(),I=0,L=class TabComponent{tabList=d(o);host=d(A);panel=b.required();id=`dma-tab-${(I++).toString()}`;selected=w(()=>this.tabList.selectedTab()===this);constructor(){J(e=>{let t=this.panel();t.tab.set(this),e(()=>{t.tab.set(null)})})}focus(){this.host.nativeElement.focus({preventScroll:!0})}select(){this.tabList.select(this)}static ctorParameters=()=>[];static propDecorators={panel:[{type:N,args:[{isSignal:!0,alias:`panel`,required:!0}]}]}},L=S([O({selector:`button[dma-tab]`,template:u,providers:[{provide:M,useExisting:Y(()=>L)}],host:{role:`tab`,type:`button`,"[id]":`id`,"[attr.aria-selected]":`selected()`,"[attr.aria-controls]":`panel().id`,"[attr.tabindex]":`selected() ? 0 : -1`,"(click)":`select()`},styles:[k]})],L)})))()}var R;function init_vite_plugin_angular_raw_L2hvbWUvcnVubmVyL3dvcmsvY3JpdHNvdXJjZS9jcml0c291cmNlL3BhY2thZ2VzL3VpL3dlYi9zcmMvY29tcG9uZW50cy90YWJzL3RhYi1wYW5lbC5jb21wb25lbnQuaHRtbA(){return(init_vite_plugin_angular_raw_L2hvbWUvcnVubmVyL3dvcmsvY3JpdHNvdXJjZS9jcml0c291cmNlL3BhY2thZ2VzL3VpL3dlYi9zcmMvY29tcG9uZW50cy90YWJzL3RhYi1wYW5lbC5jb21wb25lbnQuaHRtbA=e((()=>{R=`<ng-content />
`})))()}var z;function init_tab_panel_component(){return(init_tab_panel_component=e((()=>{z=`:host{display:block}:host([hidden]){display:none}:host(:focus-visible){outline:var(--border-width-focus) solid var(--color-focus-ring);outline-offset:var(--focus-offset)}`})))()}var B,V;function init_tab_panel_component$1(){return(init_tab_panel_component$1=e((()=>{h(),init_vite_plugin_angular_raw_L2hvbWUvcnVubmVyL3dvcmsvY3JpdHNvdXJjZS9jcml0c291cmNlL3BhY2thZ2VzL3VpL3dlYi9zcmMvY29tcG9uZW50cy90YWJzL3RhYi1wYW5lbC5jb21wb25lbnQuaHRtbA(),init_tab_panel_component(),y(),B=0,V=class TabPanelComponent{id=`dma-tab-panel-${(B++).toString()}`;tab=n(null);shown=w(()=>this.tab()?.selected()??!1)},V=S([O({selector:`dma-tab-panel`,template:R,host:{role:`tabpanel`,tabindex:`0`,"[id]":`id`,"[attr.aria-labelledby]":`tab()?.id ?? null`,"[hidden]":`!shown()`},styles:[z]})],V)})))()}var H=t({Default:()=>W,Focus:()=>c,Hover:()=>q,Overflow:()=>s,Wrapped:()=>K,__namedExportsOrder:()=>g,default:()=>U}),U,W,s,K,q,c,g;function init_tabs_stories(){return(init_tabs_stories=e((()=>{v(),init_tab_component$1(),init_tab_list_component$1(),init_tab_panel_component$1(),U={title:`Patterns/Tabs`,component:o,subcomponents:{TabComponent:L,TabPanelComponent:V},argTypes:{selected:{description:`The index of the selected tab, which a click changes. An index without a tab selects the first.`,control:{type:`number`,min:0,step:1},table:{type:{summary:`number`},defaultValue:{summary:`0`}}}},parameters:{controls:{exclude:[`selectedTab`,`select`,`move`,`scrollsStart`,`scrollsEnd`,`update`,`scroll`]}},render:e=>({props:e,moduleMetadata:{imports:[L,V]},template:`
            <dma-tab-list aria-label="Character sheet" [(selected)]="selected">
                <button dma-tab [panel]="overview">Overview</button>
                <button dma-tab [panel]="stats">Stats</button>
                <button dma-tab [panel]="spells">Spells</button>
                <button dma-tab [panel]="notes">Notes</button>
            </dma-tab-list>
            <dma-tab-panel #overview><p>The class, level, and background of the character.</p></dma-tab-panel>
            <dma-tab-panel #stats><p>The six ability scores and their modifiers.</p></dma-tab-panel>
            <dma-tab-panel #spells><p>The spells the character knows, by level.</p></dma-tab-panel>
            <dma-tab-panel #notes><p>Whatever the player wants to remember.</p></dma-tab-panel>
        `})},W={args:{selected:0}},s={args:{selected:0,moreTabs:!0},argTypes:{moreTabs:{description:`Whether the list holds the Inventory and Features tabs, which no longer fit beside the rest.`,control:{type:`boolean`},table:{type:{summary:`boolean`}}}},decorators:[r(e=>`<div style="max-width: 360px">${e}</div>`)],render:e=>({props:e,moduleMetadata:{imports:[L,V]},template:`
            <dma-tab-list aria-label="Character sheet" [(selected)]="selected">
                <button dma-tab [panel]="overview">Overview</button>
                <button dma-tab [panel]="stats">Stats</button>
                <button dma-tab [panel]="spells">Spells</button>
                @if (moreTabs) {
                    <button dma-tab [panel]="inventory">Inventory</button>
                    <button dma-tab [panel]="features">Features</button>
                }
                <button dma-tab [panel]="notes">Notes</button>
            </dma-tab-list>
            <dma-tab-panel #overview><p>The class, level, and background of the character.</p></dma-tab-panel>
            <dma-tab-panel #stats><p>The six ability scores and their modifiers.</p></dma-tab-panel>
            <dma-tab-panel #spells><p>The spells the character knows, by level.</p></dma-tab-panel>
            <dma-tab-panel #inventory><p>What the character carries.</p></dma-tab-panel>
            <dma-tab-panel #features><p>The class features of the character.</p></dma-tab-panel>
            <dma-tab-panel #notes><p>Whatever the player wants to remember.</p></dma-tab-panel>
        `})},K={args:{selected:0},globals:{viewport:{value:`narrow`,isRotated:!1}},parameters:{viewport:{options:{narrow:{name:`300 px`,styles:{width:`300px`,height:`640px`},type:`mobile`}}}}},q={args:{selected:0},parameters:{pseudo:{hover:[`button[dma-tab]:nth-child(2)`]}}},c={args:{selected:0},parameters:{pseudo:{focusVisible:[`button[dma-tab]:nth-child(1)`]}}},g=[`Default`,`Overflow`,`Wrapped`,`Hover`,`Focus`],W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
    args: { selected: 0 },
}`,...W.parameters?.docs?.source}}},s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
    args: { selected: 0, moreTabs: true },
    argTypes: {
        moreTabs: {
            description: 'Whether the list holds the Inventory and Features tabs, which no longer fit beside the rest.',
            control: { type: 'boolean' },
            table: { type: { summary: 'boolean' } },
        },
    },
    decorators: [componentWrapperDecorator((story) => \`<div style="max-width: 360px">\${story}</div>\`)],
    render: (args) => ({
        props: args,
        moduleMetadata: { imports: [TabComponent, TabPanelComponent] },
        template: \`
            <dma-tab-list aria-label="Character sheet" [(selected)]="selected">
                <button dma-tab [panel]="overview">Overview</button>
                <button dma-tab [panel]="stats">Stats</button>
                <button dma-tab [panel]="spells">Spells</button>
                @if (moreTabs) {
                    <button dma-tab [panel]="inventory">Inventory</button>
                    <button dma-tab [panel]="features">Features</button>
                }
                <button dma-tab [panel]="notes">Notes</button>
            </dma-tab-list>
            <dma-tab-panel #overview><p>The class, level, and background of the character.</p></dma-tab-panel>
            <dma-tab-panel #stats><p>The six ability scores and their modifiers.</p></dma-tab-panel>
            <dma-tab-panel #spells><p>The spells the character knows, by level.</p></dma-tab-panel>
            <dma-tab-panel #inventory><p>What the character carries.</p></dma-tab-panel>
            <dma-tab-panel #features><p>The class features of the character.</p></dma-tab-panel>
            <dma-tab-panel #notes><p>Whatever the player wants to remember.</p></dma-tab-panel>
        \`,
    }),
}`,...s.parameters?.docs?.source},description:{story:"Tabs too wide for their container: the tab list scrolls sideways, and shows a scroll button at each end that has more\ntabs. A click on one scrolls the next tab into view. Set `selected` to a tab past the edge, such as 4 for Features, and\nthe list scrolls it fully into view, as it does for a click on a tab or a key. Turn off `moreTabs` to remove two tabs,\nso the rest fit and the buttons hide.",...s.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
    args: { selected: 0 },
    globals: { viewport: { value: 'narrow', isRotated: false } },
    parameters: {
        viewport: {
            options: { narrow: { name: '300 px', styles: { width: '300px', height: '640px' }, type: 'mobile' } },
        },
    },
}`,...K.parameters?.docs?.source},description:{story:`The tabs at 300 px, below the narrow breakpoint: they wrap onto rows rather than scroll. The docs page shows the story
in an iframe of that width.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
    args: { selected: 0 },
    parameters: { pseudo: { hover: ['button[dma-tab]:nth-child(2)'] } },
}`,...q.parameters?.docs?.source},description:{story:`The pointer over Stats: the tab fills its box, and its label turns to the default color.`,...q.parameters?.docs?.description}}},c.parameters={...c.parameters,docs:{...c.parameters?.docs,source:{originalSource:`{
    args: { selected: 0 },
    parameters: { pseudo: { focusVisible: ['button[dma-tab]:nth-child(1)'] } },
}`,...c.parameters?.docs?.source},description:{story:`Keyboard focus on the selected tab: the focus ring outside the tab, which keeps its selected look.`,...c.parameters?.docs?.description}}}})))()}export{K as a,s as i,c as n,init_tabs_stories as o,q as r,H as s,W as t};