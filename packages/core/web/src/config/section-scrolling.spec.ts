import { PLATFORM_ID } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { type Event, NavigationEnd, NavigationSkipped, NavigationStart, Router, Scroll } from '@angular/router';
import { Subject } from 'rxjs';
import { provideSectionScrolling } from './section-scrolling';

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
     * real router start only once an app bootstraps.
     */
    function setupTest(platform = 'browser') {
        const events = new Subject<Event>();

        TestBed.configureTestingModule({
            providers: [
                provideSectionScrolling(),
                { provide: Router, useValue: { events } },
                { provide: PLATFORM_ID, useValue: platform },
            ],
        });
        TestBed.inject(Router);

        /**
         * Emits the events of a navigation to `/#faq` that `trigger` starts, and its `Scroll` event. Back and Forward to
         * an entry of the router restore the state of that entry, and to an entry that `location.go` pushed restore none.
         */
        const navigate = (
            trigger: NavigationStart['navigationTrigger'],
            restoredState: NavigationStart['restoredState'] = null,
        ) => {
            events.next(new NavigationStart(1, '/#faq', trigger, restoredState));
            events.next(new Scroll(new NavigationEnd(1, '/#faq', '/#faq'), null, 'faq'));
        };

        return { events, navigate };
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

    it('should scroll the section into view on Back and Forward to an entry of the router, and leave focus', () => {
        const { navigate } = setupTest();

        navigate('popstate', { navigationId: 1 });

        expect(section.getBoundingClientRect().top).toBeCloseTo(24, 0);
        expect(document.activeElement).not.toBe(section);
    });

    it('should leave the scroll to the browser on Back and Forward to an entry that location.go pushed', () => {
        const { navigate } = setupTest();
        window.scrollTo({ top: 500, behavior: 'instant' });

        navigate('popstate');

        expect(window.scrollY).toBe(500);
        expect(document.activeElement).not.toBe(section);
    });

    it('should scroll to the section of a link that leads to the current address', () => {
        const { events, navigate } = setupTest();
        navigate('popstate');

        events.next(new NavigationSkipped(2, '/#faq', ''));
        events.next(new Scroll(new NavigationSkipped(2, '/#faq', ''), null, 'faq'));

        expect(section.getBoundingClientRect().top).toBeCloseTo(24, 0);
        expect(document.activeElement).toBe(section);
    });

    it('should do nothing on the server', () => {
        const { navigate } = setupTest('server');

        navigate('imperative');

        expect(window.scrollY).toBe(0);
        expect(document.activeElement).not.toBe(section);
    });
});
