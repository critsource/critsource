import { pxToRem } from './rem.ts';

describe('pxToRem', () => {
    it('converts px to rem at 16 px to 1 rem', () => {
        expect(pxToRem('24px')).toBe('1.5rem');
    });

    it('converts a fraction or a negative size', () => {
        expect(pxToRem('0.8px')).toBe('0.05rem');
        expect(pxToRem('-8px')).toBe('-0.5rem');
    });

    it('writes 0 px as 0', () => {
        expect(pxToRem('0px')).toBe('0');
    });

    it('keeps a value in another unit', () => {
        expect(pxToRem('50%')).toBe('50%');
        expect(pxToRem('2rem')).toBe('2rem');
    });
});
