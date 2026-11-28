import { type Meta, moduleMetadata, type StoryObj } from '@storybook/angular-vite';
import { FooterComponent } from './footer.component';
import { withSelectedTheme } from '../../../.storybook/theme';
import { Theme } from '../../theme';
import { LinkComponent } from '../link';
import { LinkGroupComponent } from '../link-group';

const meta = {
    title: 'Regions/Footer',
    component: FooterComponent,
    decorators: [moduleMetadata({ imports: [LinkGroupComponent, LinkComponent] }), withSelectedTheme(Theme.System)],
    parameters: { layout: 'fullscreen' },
    // The columns are written out, not looped over, so the snippet of each story shows the markup a page writes.
    render: () => ({
        template: `
            <footer dma-footer>
                <nav aria-labelledby="footer-product">
                    <dma-link-group>
                        <h2 id="footer-product">Product</h2>
                        <li><a dma-link kind="quiet" href="#">Compendium</a></li>
                        <li><a dma-link kind="quiet" href="#">Dice</a></li>
                        <li><a dma-link kind="quiet" href="#">Characters</a></li>
                        <li><a dma-link kind="quiet" href="#">Campaigns</a></li>
                    </dma-link-group>
                </nav>
                <nav aria-labelledby="footer-project">
                    <dma-link-group>
                        <h2 id="footer-project">Project</h2>
                        <li><a dma-link kind="quiet" href="#">GitHub</a></li>
                        <li><a dma-link kind="quiet" href="#">Contributing</a></li>
                        <li><a dma-link kind="quiet" href="#">Code of conduct</a></li>
                        <li><a dma-link kind="quiet" href="#">Support</a></li>
                    </dma-link-group>
                </nav>
                <nav aria-labelledby="footer-legal">
                    <dma-link-group>
                        <h2 id="footer-legal">Legal</h2>
                        <li><a dma-link kind="quiet" href="#">Privacy</a></li>
                        <li><a dma-link kind="quiet" href="#">Accessibility</a></li>
                        <li><a dma-link kind="quiet" href="#">License</a></li>
                    </dma-link-group>
                </nav>
            </footer>
        `,
    }),
} satisfies Meta<FooterComponent>;

export default meta;

type Story = StoryObj<FooterComponent>;

/** The brand beside the columns, and the legal text beside the Theme picker, from the desktop breakpoint up. */
export const Desktop: Story = {};

/**
 * Every part stacks in one column, below the desktop breakpoint. The docs page shows the story in an iframe narrower
 * than the breakpoint.
 */
export const Mobile: Story = {
    globals: { viewport: { value: 'mobile1', isRotated: false } },
};

/**
 * The Theme picker at 280 px, narrower than its labels need: its options show the icons alone, so they stay inside its
 * border. The docs page shows the story in an iframe of that width.
 */
export const Narrow: Story = {
    globals: { viewport: { value: 'narrow', isRotated: false } },
    parameters: {
        viewport: {
            options: { narrow: { name: '280 px', styles: { width: '280px', height: '640px' }, type: 'mobile' } },
        },
    },
};

/**
 * The footer at 1920 px, wider than 1440 px: its parts and the divider line sit in the page column, 1200 px wide and
 * centered, while its background fills the width.
 */
export const Wide: Story = {
    globals: { viewport: { value: 'wide', isRotated: false } },
    parameters: {
        viewport: {
            options: { wide: { name: '1920 px', styles: { width: '1920px', height: '640px' }, type: 'desktop' } },
        },
    },
};
