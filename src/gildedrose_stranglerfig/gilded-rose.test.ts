import { GildedRose, Item } from './gilded-rose';

const update = (name: string, sellIn: number, quality: number): Item => {
    const item = new Item(name, sellIn, quality);
    new GildedRose([item]).updateQuality();
    return item;
};

describe('Gilded Rose characterization', () => {
    it('degrades ordinary items once and decrements their sell-in value', () => {
        expect(update('Elixir of the Mongoose', 5, 10)).toMatchObject({
            sellIn: 4,
            quality: 9
        });
    });

    it('degrades ordinary items twice after the sell-by date', () => {
        expect(update('Elixir of the Mongoose', 0, 10)).toMatchObject({
            sellIn: -1,
            quality: 8
        });
    });

    it('never degrades an ordinary item below zero quality', () => {
        expect(update('Elixir of the Mongoose', 0, 1).quality).toBe(0);
        expect(update('Elixir of the Mongoose', 5, 0).quality).toBe(0);
    });

    it('increases Aged Brie as it ages', () => {
        expect(update('Aged Brie', 5, 10)).toMatchObject({
            sellIn: 4,
            quality: 11
        });
        expect(update('Aged Brie', 0, 10)).toMatchObject({
            sellIn: -1,
            quality: 12
        });
    });

    it('never increases Aged Brie above fifty quality', () => {
        expect(update('Aged Brie', 5, 49).quality).toBe(50);
        expect(update('Aged Brie', 5, 50).quality).toBe(50);
        expect(update('Aged Brie', 0, 49).quality).toBe(50);
    });

    it('increases backstage pass quality as the concert approaches', () => {
        expect(update('Backstage passes to a TAFKAL80ETC concert', 11, 20).quality).toBe(21);
        expect(update('Backstage passes to a TAFKAL80ETC concert', 10, 20).quality).toBe(22);
        expect(update('Backstage passes to a TAFKAL80ETC concert', 6, 20).quality).toBe(22);
        expect(update('Backstage passes to a TAFKAL80ETC concert', 5, 20).quality).toBe(23);
        expect(update('Backstage passes to a TAFKAL80ETC concert', 1, 20).quality).toBe(23);
    });

    it('drops backstage pass quality to zero after the concert', () => {
        expect(update('Backstage passes to a TAFKAL80ETC concert', 0, 20)).toMatchObject({
            sellIn: -1,
            quality: 0
        });
    });

    it('never increases backstage pass quality above fifty', () => {
        expect(update('Backstage passes to a TAFKAL80ETC concert', 5, 49).quality).toBe(50);
        expect(update('Backstage passes to a TAFKAL80ETC concert', 10, 49).quality).toBe(50);
    });

    it('does not change Sulfuras sell-in or quality', () => {
        expect(update('Sulfuras, Hand of Ragnaros', 0, 80)).toMatchObject({
            sellIn: 0,
            quality: 80
        });
        expect(update('Sulfuras, Hand of Ragnaros', -1, 80)).toMatchObject({
            sellIn: -1,
            quality: 80
        });
    });

    it('updates all items in a collection', () => {
        const gildedRose = new GildedRose([
            new Item('ordinary item', 2, 5),
            new Item('Aged Brie', 2, 5)
        ]);

        expect(gildedRose.updateQuality()).toMatchObject([
            { name: 'ordinary item', sellIn: 1, quality: 4 },
            { name: 'Aged Brie', sellIn: 1, quality: 6 }
        ]);
    });
});