import { GildedRose, Item } from './gilded-rose';

const update = (name: string, sellIn: number, quality: number): Item => {
    const item = new Item(name, sellIn, quality);
    new GildedRose([item]).updateQuality();
    return item;
};

describe('Gilded Rose characterization', () => {
    it('degrades ordinary items and their sell-by value', () => {
        expect(update('Elixir of the Mongoose', 5, 10)).toMatchObject({
            sellIn: 4,
            quality: 9
        });
    });

    it('degrades ordinary items twice after the sell-by date, without going below zero', () => {
        expect(update('Elixir of the Mongoose', 0, 1)).toMatchObject({
            sellIn: -1,
            quality: 0
        });
    });

    it('increases Aged Brie twice after the sell-by date, up to fifty', () => {
        expect(update('Aged Brie', 0, 10)).toMatchObject({
            sellIn: -1,
            quality: 12
        });
        expect(update('Aged Brie', 0, 49).quality).toBe(50);
    });

    it('increases backstage passes as the concert approaches and drops them after it', () => {
        expect(update('Backstage passes to a TAFKAL80ETC concert', 11, 20).quality).toBe(21);
        expect(update('Backstage passes to a TAFKAL80ETC concert', 10, 20).quality).toBe(22);
        expect(update('Backstage passes to a TAFKAL80ETC concert', 5, 20).quality).toBe(23);
        expect(update('Backstage passes to a TAFKAL80ETC concert', 0, 20)).toMatchObject({
            sellIn: -1,
            quality: 0
        });
    });

    it('does not change Sulfuras', () => {
        expect(update('Sulfuras, Hand of Ragnaros', 0, 80)).toMatchObject({
            sellIn: 0,
            quality: 80
        });
    });
});
