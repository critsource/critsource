import{n as e,r as t}from"./rolldown-runtime-BysEHYfo.js";import{a as n,t as r}from"./dist-DQTIzhzQ.js";import{t as i}from"./button.component-DXNRBO5V.js";import{p as a}from"./icon-sun.component-R0y4HcBs.js";import{t as o}from"./icon-4E4VHIL9.js";import{t as s}from"./logo.component-l-EanfmO.js";import{n as c}from"./theme-picker-B6LEC8Xz.js";import{n as l,r as u,t as d}from"./header.component-D9O16MMN.js";import{t as f}from"./nav-link.component-nJ0c0EoQ.js";import{t as p}from"./nav-link-BrwzxFuv.js";var m=t({Desktop:()=>g,DesktopWide:()=>y,Mobile:()=>_,MobileNarrow:()=>v,__namedExportsOrder:()=>b,default:()=>h}),h,g,_,v,y,b;function init_header_stories(){return(init_header_stories=e((()=>{r(),l(),u(),o(),c(),p(),h={title:`Regions/Header`,component:d,decorators:[n({imports:[s,f,i,a]})],render:()=>({template:`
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