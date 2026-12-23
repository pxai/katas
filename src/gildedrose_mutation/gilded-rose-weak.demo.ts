import { GildedRose, Item } from './gilded-rose';

describe('Gilded Rose weak-test demonstration', () => {
    it('only checks that ordinary item quality decreases', () => {
        const item = new Item('Elixir of the Mongoose', 5, 10);
        new GildedRose([item]).updateQuality();

        expect(item.quality).toBeLessThan(10);
    });
});
