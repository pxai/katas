import { readFileSync } from 'fs';
import { join } from 'path';

import { GildedRose, Item } from './gilded-rose';

const describeItem = (item: Item): string =>
    `${item.name}, ${item.sellIn}, ${item.quality}`;

describe('Gilded Rose mutation golden master', () => {
    it('matches the recorded behavior over 30 days', () => {
        const items = [
            new Item('+5 Dexterity Vest', 10, 20),
            new Item('Aged Brie', 2, 0),
            new Item('Elixir of the Mongoose', 5, 7),
            new Item('Sulfuras, Hand of Ragnaros', 0, 80),
            new Item('Sulfuras, Hand of Ragnaros', -1, 80),
            new Item('Backstage passes to a TAFKAL80ETC concert', 15, 20),
            new Item('Backstage passes to a TAFKAL80ETC concert', 10, 49),
            new Item('Backstage passes to a TAFKAL80ETC concert', 5, 49),
            new Item('Conjured Mana Cake', 3, 10)
        ];
        const gildedRose = new GildedRose(items);
        const lines: string[] = [];

        for (let day = 0; day <= 30; day++) {
            lines.push(`-------- day ${day} --------`);
            lines.push('name, sellIn, quality');
            items.forEach(item => lines.push(describeItem(item)));
            lines.push('');
            gildedRose.updateQuality();
        }

        const goldenMaster = readFileSync(join(__dirname, 'GoldenMaster.txt'), 'utf8');
        expect(lines.join('\n')).toBe(goldenMaster);
    });
});
