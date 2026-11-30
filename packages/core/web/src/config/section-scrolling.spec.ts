import { TestBed } from '@angular/core/testing';
import { type Event, NavigationEnd, NavigationSkipped, NavigationStart, Router, Scroll } from '@angular/router';
import { Subject } from 'rxjs';
import { provideSectionScrolling } from './section-scrolling';
import { providePlatformId, setupTestEnvironment } from '@critsource/ui-web/testing';

describe('provideSectionScrolling', () => {
    let page: HTMLElement;
    let section: HTMLElement;

    beforeEach(() => {
        page = document.createElement('div');
        page.style.height = '4000px';
        section = document.createElement('section');
        section.id = 'faq';
        section.style.cssText = 'margin-top: 2000px; height: 400px; scroll-margin-top: 24px';
        page.append(section);
        document.body.append(page);
    });

    afterEach(() => {
        page.remove();
        window.scrollTo({ top: 0, behavior: 'instant' });
    });

    /**
     * Provides the handler with a stand-in for the router, whose events the test emits, since the `Scroll` events of a
     * real router start only once an app bootstraps. The test starts on `/privacy`.
     */
    function setupTest(platform: 'browser' | 'server' = 'browser') {
        const events = new Subject<Event>();
        let current: { trigger: NavigationStart['navigationTrigger'] } | null = null;

        setupTestEnvironment({
            providers: [
                provideSectionScrolling(),
                { provide: Router, useValue: { events, currentNavigation: () => current } },
                providePlatformId(platform),
            ],
        });
        TestBed.inject(Router);
        events.next(new NavigationEnd(0, '/privacy', '/privacy'));

        /**
         * Emits the events of a navigation to `url` that `trigger` starts, and its `Scroll` event to the `faq`
         * fragment. Back and Forward to an entry restore its state, which holds a `navigationId` once the router has
         * been to it.
         */
        const navigate = (
            trigger: NavigationStart['navigationTrigger'],
            url = '/#faq',
            restoredState: NavigationStart['restoredState'] = null,
            scrollBehavior?: Scroll['scrollBehavior'],
        ) => {
            events.next(new NavigationStart(1, url, trigger, restoredState));
            events.next(new NavigationEnd(1, url, url));
            events.next(new Scroll(new NavigationEnd(1, url, url), null, 'faq', scrollBehavior));
        };

        /** Emits the events of a navigation to the current address, which the router skips, that `trigger` starts. */
        const skip = (trigger: NavigationStart['navigationTrigger']) => {
            const skipped = new NavigationSkipped(2, '/#faq', '');

            current = { trigger };
            events.next(skipped);
            current = null;
            events.next(new Scroll(skipped, null, 'faq'));
        };

        return { navigate, skip };
    }

    it('should scroll the section of a link into view, short of its scroll margin', () => {
        const { navigate } = setupTest();

        navigate('imperative');

        expect(section.getBoundingClientRect().top).toBeCloseTo(24, 0);
    });

    it('should move focus to the section of a link', () => {
        const { navigate } = setupTest();

        navigate('imperative');

        expect(document.activeElement).toBe(section);
        expect(section.getAttribute('tabindex')).toBe('-1');
    });

    it('should take the tabindex it added away once the section loses focus', () => {
        const { navigate } = setupTest();
        navigate('imperative');

        section.blur();

        expect(section.hasAttribute('tabindex')).toBe(false);
    });

    it('should keep a tabindex of the section its own', () => {
        section.setAttribute('tabindex', '0');
        const { navigate } = setupTest();
        navigate('imperative');

        section.blur();

        expect(section.getAttribute('tabindex')).toBe('0');
    });

    it('should scroll the section into view on Back and Forward to another page, and leave focus', () => {
        const { navigate } = setupTest();

        navigate('popstate', '/#faq', { navigationId: 1 });

        expect(section.getBoundingClientRect().top).toBeCloseTo(24, 0);
        expect(document.activeElement).not.toBe(section);
    });

    it.each([
        { entry: 'an entry the router has not been to', restoredState: null },
        { entry: 'an entry the router has been to', restoredState: { navigationId: 1 } },
    ])('should leave the scroll to the browser on Back and Forward within the page, to $entry', ({ restoredState }) => {
        const { navigate } = setupTest();
        window.scrollTo({ top: 500, behavior: 'instant' });

        navigate('popstate', '/privacy#faq', restoredState);

        expect(window.scrollY).toBe(500);
        expect(document.activeElement).not.toBe(section);
    });

    it('should scroll to the section of a link that leads to the current address', () => {
        const { skip } = setupTest();

        skip('imperative');

        expect(section.getBoundingClientRect().top).toBeCloseTo(24, 0);
        expect(document.activeElement).toBe(section);
    });

    it('should leave the scroll to the browser on Back and Forward that the router skips', () => {
        const { skip } = setupTest();
        window.scrollTo({ top: 500, behavior: 'instant' });

        skip('popstate');

        expect(window.scrollY).toBe(500);
        expect(document.activeElement).not.toBe(section);
    });

    it('should leave a Scroll event whose scroll behavior is manual', () => {
        const { navigate } = setupTest();

        navigate('imperative', '/#faq', null, 'manual');

        expect(window.scrollY).toBe(0);
        expect(document.activeElement).not.toBe(section);
    });

    it('should do nothing for a fragment that no element has', () => {
        section.id = 'questions';
        const { navigate } = setupTest();

        navigate('imperative');

        expect(window.scrollY).toBe(0);
        expect(document.activeElement).not.toBe(section);
    });

    it('should do nothing on the server', () => {
        const { navigate } = setupTest('server');

        navigate('imperative');

        expect(window.scrollY).toBe(0);
        expect(document.activeElement).not.toBe(section);
    });
});
