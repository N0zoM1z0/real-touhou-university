/** Suzunaan (`bookshop.ts`): what one can do in there. The novel is only borrowed there, and read outside (`tale.ts`). */
import { OldHall } from "./oldhall";
import { Press, type ShopField } from "./print";

export const SHOP = "suzunaan";
export const SHOP_KINDS: ReadonlySet<string> = new Set(["print"]);
export const inShop = (roomId: string): boolean => roomId === SHOP;

export class Bookshop extends OldHall {
  readonly press: Press;
  protected readonly rites;

  constructor(f: ShopField) {
    super(SHOP, SHOP_KINDS);
    this.press = new Press(f);
    this.rites = { print: this.press };
  }
}
