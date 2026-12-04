import { APP_BASE_HREF, Location, PlatformLocation } from '@angular/common';
import { MOCK_PLATFORM_LOCATION_CONFIG, MockPlatformLocation } from '@angular/common/testing';
import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { injectPageHref } from './page-href';
import { setupTestEnvironment } from '@critsource/ui-web/testing';

describe('injectPageHref', () => {
    /** A component that resolves the `href` its author wrote, as Skip link and On this page link do. */
    @Component({ template: '' })
    class TestComponent {
        public readonly href = signal('#main');
        public readonly pageHref = injectPageHref(this.href);
    }

    /**
     * Resolves `authoredHref` on the page at `path` of an app whose base is `baseHref`. The address of the page comes
     * from a mock, so the test can read and change it without changing the address of the test runner.
     */
    function setupTest(authoredHref: string, { path = '/privacy', baseHref = '/' } = {}) {
        setupTestEnvironment({
            providers: [
                { provide: APP_BASE_HREF, useValue: baseHref },
                { provide: PlatformLocation, useClass: MockPlatformLocation },
                { provide: MOCK_PLATFORM_LOCATION_CONFIG, useValue: { startUrl: `http://localhost${path}` } },
            ],
        });
        const fixture = TestBed.createComponent(TestComponent);
        const { href, pageHref } = fixture.componentInstance;

        href.set(authoredHref);

        return { fixture, href, location: TestBed.inject(Location), pageHref };
    }

    it('should put the path of the page before a fragment', () => {
        const { pageHref } = setupTest('#main');

        expect(pageHref()).toBe('/privacy#main');
    });

    it('should put the root before a fragment on the landing page', () => {
        const { pageHref } = setupTest('#main', { path: '/' });

        expect(pageHref()).toBe('/#main');
    });

    it('should keep the query of the page', () => {
        const { pageHref } = setupTest('#main', { path: '/privacy?lang=en' });

        expect(pageHref()).toBe('/privacy?lang=en#main');
    });

    it('should leave out the fragment of the page', () => {
        const { pageHref } = setupTest('#main', { path: '/privacy#scope' });

        expect(pageHref()).toBe('/privacy#main');
    });

    it('should keep the base of an app that runs below the root', () => {
        const { pageHref } = setupTest('#main', { path: '/pr-42/privacy', baseHref: '/pr-42/' });

        expect(pageHref()).toBe('/pr-42/privacy#main');
    });

    it('should leave an href that is not a fragment as written', () => {
        const { pageHref } = setupTest('/rules');

        expect(pageHref()).toBe('/rules');
    });

    it('should follow the path as the app navigates', () => {
        const { location, pageHref } = setupTest('#main');

        expect(pageHref()).toBe('/privacy#main');
        location.go('/accessibility#scope');

        expect(pageHref()).toBe('/accessibility#main');
    });

    it('should follow the fragment as its author changes it', () => {
        const { href, pageHref } = setupTest('#main');

        expect(pageHref()).toBe('/privacy#main');
        href.set('#content');

        expect(pageHref()).toBe('/privacy#content');
    });

    it('should stop following the path once its component is destroyed', () => {
        const { fixture, location, pageHref } = setupTest('#main');

        fixture.destroy();
        location.go('/accessibility');

        expect(pageHref()).toBe('/privacy#main');
    });
});
