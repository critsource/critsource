import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import {
    codeOfConductUrl,
    contributingUrl,
    discussionsUrl,
    licenseUrl,
    releasesUrl,
    repositoryUrl,
    roadmapUrl,
    supportEmail,
    supportMailto,
} from '@critsource/core-domain';
import {
    ButtonComponent,
    FooterComponent,
    HeaderComponent,
    IconGithubComponent,
    LinkComponent,
    LinkGroupComponent,
    LogoComponent,
    MobileMenuComponent,
    NavLinkComponent,
    SkipLinkComponent,
} from '@critsource/ui-web';

/**
 * The shell of the web client: the Skip link, the Header with its Mobile menu, the `<main>` that holds the router
 * outlet, and the Footer. Every route renders inside `<main>`, so each page adds its own link to the nav of the header
 * and to the groups of the footer once its page exists.
 *
 * The shell prerenders with each public route, so it follows the rules of ADR 0013: it reads no browser API while it
 * renders, and the layout switches by viewport in CSS only.
 */
@Component({
    selector: 'dma-root',
    templateUrl: './root.component.html',
    styleUrl: './root.component.scss',
    imports: [
        ButtonComponent,
        FooterComponent,
        HeaderComponent,
        IconGithubComponent,
        LinkComponent,
        LinkGroupComponent,
        LogoComponent,
        MobileMenuComponent,
        NavLinkComponent,
        RouterLink,
        RouterLinkActive,
        RouterOutlet,
        SkipLinkComponent,
    ],
})
export class RootComponent {
    protected readonly repositoryUrl = repositoryUrl;
    protected readonly roadmapUrl = roadmapUrl;
    protected readonly releasesUrl = releasesUrl;
    protected readonly discussionsUrl = discussionsUrl;
    protected readonly contributingUrl = contributingUrl;
    protected readonly codeOfConductUrl = codeOfConductUrl;
    protected readonly licenseUrl = licenseUrl;
    protected readonly supportEmail = supportEmail;
    protected readonly supportMailto = supportMailto;
}
