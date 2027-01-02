import{n,r}from"./rolldown-runtime-Cn6zMrT5.js";import{a,t}from"./dist-CyWR8yE3.js";import{t as i}from"./link.component-CheUw8Xf.js";import{t as e}from"./link-CxHw-K_g.js";import{n as o,t as s}from"./link-group.component--PkzRsSz.js";var c=r({Default:()=>u,__namedExportsOrder:()=>d,default:()=>l}),l,u,d;function init_link_group_stories(){return(init_link_group_stories=n((()=>{t(),o(),e(),l={title:`Patterns/Link group`,component:s,decorators:[a({imports:[i]})],argTypes:{heading:{description:`The heading the link group projects, at the level the page needs.`,control:`text`},links:{description:"The labels of the quiet links the link group projects, one `<li>` each.",control:`object`}},render:n=>({props:n,template:`
            <dma-link-group>
                <h2>{{ heading }}</h2>
                @for (link of links; track $index) {
                    <li><a dma-link kind="quiet" href="#">{{ link }}</a></li>
                }
            </dma-link-group>
        `})},u={args:{heading:`Group title`,links:[`Link 1`,`Link 2`,`Link 3`,`Link 4`]}},d=[`Default`],u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
    args: { heading: 'Group title', links: ['Link 1', 'Link 2', 'Link 3', 'Link 4'] },
}`,...u.parameters?.docs?.source},description:{story:`The link group as Penpot draws it, with the same placeholder text.`,...u.parameters?.docs?.description}}}})))()}export{init_link_group_stories as n,c as r,u as t};