export class Item {
  name: string;
  sellIn: number;
  quality: number;

  constructor(name, sellIn, quality) {
    this.name = name;
    this.sellIn = sellIn;
    this.quality = quality;
  }
}

export class GildedRose {
  items: Array<Item>;

  constructor(items = [] as Array<Item>) {
    this.items = items;
  }

  updateQuality() {
    for (let i = 0; i < this.items.length; i++) {
      this.updateItem(this.items[i]);
    }

    return this.items;
  }

  private updateItem(item: Item) {
    if (item.name != 'Aged Brie' && item.name != 'Backstage passes to a TAFKAL80ETC concert') {
      this.decreaseQuality(item);
    } else {
      this.increaseQuality(item);
      if (item.name == 'Backstage passes to a TAFKAL80ETC concert') {
        this.increaseBackstagePassQuality(item);
      }
    }
    if (item.name != 'Sulfuras, Hand of Ragnaros') {
      item.sellIn = item.sellIn - 1;
    }
    this.updateExpiredItem(item);
  }

  private updateExpiredItem(item: Item) {
    if (item.sellIn < 0) {
      if (item.name != 'Aged Brie') {
        if (item.name != 'Backstage passes to a TAFKAL80ETC concert') {
          this.decreaseQuality(item);
        } else {
          item.quality = item.quality - item.quality
        }
      } else {
        this.increaseQuality(item);
      }
    }
  }

  private increaseBackstagePassQuality(item: Item) {
    if (item.sellIn < 11) {
      this.increaseQuality(item);
    }
    if (item.sellIn < 6) {
      this.increaseQuality(item);
    }
  }

  private increaseQuality(item: Item) {
    if (item.quality < 50) {
      item.quality = item.quality + 1
    }
  }

  private decreaseQuality(item: Item) {
    if (item.quality > 0 && item.name != 'Sulfuras, Hand of Ragnaros') {
      item.quality = item.quality - 1
    }
  }
}