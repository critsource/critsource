import{n,r}from"./rolldown-runtime-Cn6zMrT5.js";import{a,t}from"./dist-DrX97f72.js";import{t as i}from"./button.component-BLHtCB7Z.js";import{p}from"./icon-sun.component-BLRgLsv3.js";import{t as o}from"./icon-DL12Y_9E.js";import{t as s}from"./logo.component-CAw6Ja8l.js";import{n as c}from"./theme-picker-kijWTOr-.js";import{n as l,r as u,t as d}from"./header.component-DkF3fJ2t.js";import{t as f}from"./nav-link.component-h4t92Kzp.js";import{t as e}from"./nav-link-ByjFVfK4.js";var m=r({Desktop:()=>g,DesktopWide:()=>y,Mobile:()=>_,MobileNarrow:()=>v,__namedExportsOrder:()=>b,default:()=>h}),h,g,_,v,y,b;function init_header_stories(){return(init_header_stories=n((()=>{t(),l(),u(),o(),c(),e(),h={title:`Regions/Header`,component:d,decorators:[a({imports:[s,f,i,p]})],render:()=>({template:`
            <header dma-header>
                <a href="#"><dma-logo size="small" /></a>
                <a dma-nav-link href="#" aria-current="page">Compendium</a>
                <a dma-nav-link href="#">Characters</a>
                <a dma-nav-link href="#">Campaigns</a>
                <a dma-button kind="quiet" href="#"><dma-icon-github />GitHub</a>
            </header>
        `})},g={},_={globals:{viewport:{value:`mobile1`,isRotated:!1}}},v={globals:{viewport:{value:`narrow`,isRotated:!1}},parameters:{viewport:{options:{narrow:{name:`280 px`,styles:{width:`280px`,height:`640px`},type:`mobile`}}}}},y={globals:{viewport:{value:`wide`,isRotated:!1}},parameters:{layout:`fullscreen`,viewport:{options:{wide:{name:`1920 px`,styles:{width:`1920px`,height:`640px`},type:`desktop`}}}}},b=[`Desktop`,`Mobile`,`MobileNarrow`,`DesktopWide`],g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{}`,...g.parameters?.docs?.source},description:{story:`The link home and the nav links at the start, and the GitHub button and the Theme picker at the end, from the
desktop breakpoint up.`,...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
    globals: { viewport: { value: 'mobile1', isRotated: false } },
}`,..._.parameters?.docs?.source},description:{story:`The link home at the start and the Menu button at the end, below the desktop breakpoint. The docs page shows the
story in an iframe narrower than the breakpoint.`,..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
    globals: { viewport: { value: 'narrow', isRotated: false } },
    parameters: {
        viewport: {
            options: { narrow: { name: '280 px', styles: { width: '280px', height: '640px' }, type: 'mobile' } },
        },
    },
}`,...v.parameters?.docs?.source},description:{story:`The header at 280 px, narrower than the label of the Menu button needs: the button shows its icon alone, so it stays
clear of the link home.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
    globals: { viewport: { value: 'wide', isRotated: false } },
    parameters: {
        layout: 'fullscreen',
        viewport: {
            options: { wide: { name: '1920 px', styles: { width: '1920px', height: '640px' }, type: 'desktop' } },
        },
    },
}`,...y.parameters?.docs?.source},description:{story:`The header at 1920 px, wider than 1440 px: its parts sit in the page column, 1200 px wide and centered, while its
background and its bottom border fill the width.`,...y.parameters?.docs?.description}}}})))()}export{init_header_stories as a,m as i,_ as n,v as r,g as t};