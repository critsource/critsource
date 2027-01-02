import{n,r}from"./rolldown-runtime-Cn6zMrT5.js";import{a,t}from"./dist-dGuFMwn5.js";import{C,D,E,O,S,T,_,a as e,b,c,d,f,g,h,i,l,m,n as A,o,p,r as k,s,t as j,u,v,w,x,y}from"./icon-sun.component-BLRgLsv3.js";var M;function init_icons(){return(init_icons=n((()=>{O(),E(),w(),S(),b(),v(),g(),m(),f(),u(),c(),o(),i(),A(),M={menu:d,close:_,"arrow-right":T,"arrow-down":D,"chevron-left":x,"chevron-right":y,plus:k,minus:l,external:h,sun:j,moon:e,monitor:s,check:C,github:p}})))()}var N=r({AllGlyphs:()=>F,InheritedColor:()=>I,__namedExportsOrder:()=>L,default:()=>P}),P,F,I,L;function init_icon_stories(){return(init_icon_stories=n((()=>{t(),init_icons(),P={title:`Elements/Icon`,decorators:[a({imports:Object.values(M)})]},F={render:()=>({template:`
            <ul class="glyphs">
                ${Object.keys(M).map(n=>`
                <li class="glyph">
                    <dma-icon-${n} />
                    <code>${n}</code>
                </li>`).join(``)}
            </ul>
        `,styles:[`
                .glyphs {
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(7rem, 1fr));
                    gap: var(--space-24);
                    margin: 0;
                    padding: 0;
                    list-style: none;
                    color: var(--color-foreground-default);
                    font-family: var(--typography-caption-font-family);
                    font-size: var(--typography-caption-font-size);
                    line-height: var(--typography-caption-line-height);
                }

                .glyph {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: var(--space-8);
                }
            `]})},I={render:()=>({template:`
            <p class="muted-text">
                <dma-icon-github />
                Muted text, and an icon in the same color
            </p>
        `,styles:[`
                .muted-text {
                    display: flex;
                    align-items: center;
                    gap: var(--space-8);
                    margin: 0;
                    color: var(--color-foreground-muted);
                    font-family: var(--typography-body-font-family);
                    font-size: var(--typography-body-font-size);
                    line-height: var(--typography-body-line-height);
                }
            `]})},L=[`AllGlyphs`,`InheritedColor`],F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
    render: () => ({
        template: \`
            <ul class="glyphs">
                \${Object.keys(ICONS)
                    .map(
                        (glyph) => \`
                <li class="glyph">
                    <dma-icon-\${glyph} />
                    <code>\${glyph}</code>
                </li>\`,
                    )
                    .join('')}
            </ul>
        \`,
        styles: [
            \`
                .glyphs {
                    display: grid;
                    grid-template-columns: repeat(auto-fill, minmax(7rem, 1fr));
                    gap: var(--space-24);
                    margin: 0;
                    padding: 0;
                    list-style: none;
                    color: var(--color-foreground-default);
                    font-family: var(--typography-caption-font-family);
                    font-size: var(--typography-caption-font-size);
                    line-height: var(--typography-caption-line-height);
                }

                .glyph {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: var(--space-8);
                }
            \`,
        ],
    }),
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
    render: () => ({
        template: \`
            <p class="muted-text">
                <dma-icon-github />
                Muted text, and an icon in the same color
            </p>
        \`,
        styles: [
            \`
                .muted-text {
                    display: flex;
                    align-items: center;
                    gap: var(--space-8);
                    margin: 0;
                    color: var(--color-foreground-muted);
                    font-family: var(--typography-body-font-family);
                    font-size: var(--typography-body-font-size);
                    line-height: var(--typography-body-line-height);
                }
            \`,
        ],
    }),
}`,...I.parameters?.docs?.source}}}})))()}export{init_icon_stories as i,I as n,N as r,F as t};