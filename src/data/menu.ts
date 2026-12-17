/**
 * Editable menu data.
 * - Each item is a name + description. Leave description "" to hide it.
 * - `keywords` are extra search terms (e.g. a documented matcha swap).
 * - `note` shows as a small chip under the item.
 * - `needsConfirmation: true` items appear only in demo mode until confirmed.
 * - Categories in `currentMenu` are the regular menu; `pastSpecials` are archived.
 */

export type MenuItem = {
  id: string;
  name: string;
  description: string;
  keywords?: string[];
  note?: string;
  needsConfirmation?: boolean;
};

export type MenuCategory = {
  id: string;
  title: string;
  blurb?: string;
  items: MenuItem[];
};

const item = (
  id: string,
  name: string,
  description: string,
  extra: Partial<MenuItem> = {}
): MenuItem => ({ id, name, description, ...extra });

const MATCHA_SWAP = "Espresso → matcha swap was offered for this event";

export const currentMenu: MenuCategory[] = [
  {
    id: "espresso-lattes",
    title: "Espresso & Lattes",
    items: [
      item("banana-dream-latte", "Banana Dream Latte", "Espresso with muddled banana."),
      item("el-ocote", "El Ocote", "Whipped café de olla with brown sugar."),
      item("canelita", "Canelita", "Horchata and espresso."),
      item("basic-bitch", "Basic Bitch", "Iced vanilla bean latte."),
      item("monday-blues", "Monday Blues", "Blueberry and espresso."),
      item("miss-biscoff", "Miss Biscoff", "Espresso, Biscoff and sweet foam."),
    ],
  },
  {
    id: "matcha",
    title: "I Love You So Matcha",
    items: [
      item("gold-digger", "Gold Digger", "Matcha with fresh strawberry and oat milk."),
      item(
        "banana-dream-matcha",
        "Banana Dream Matcha",
        "Matcha, muddled banana, house syrup and your choice of milk."
      ),
      item("horchata-matcha", "Horchata Matcha", "House-made horchata with specialty matcha."),
      item("monday-blues-matcha", "Monday Blues Matcha", "", {
        keywords: ["matcha", "blueberry"],
        needsConfirmation: true,
      }),
      item("baby-bitch", "Baby Bitch", "", { keywords: ["matcha"], needsConfirmation: true }),
    ],
  },
  {
    id: "cereal-killer",
    title: "Cereal Killer",
    items: [
      item("trix-are-for-girls", "Trix Are for Girls", "Matcha with strawberry milk.", {
        keywords: ["cereal", "trix"],
      }),
      item("lucky-gal", "Lucky Gal", "Matcha with pink foam and Lucky Charms.", {
        keywords: ["cereal"],
      }),
      item("puff-puff", "Puff Puff", "Cold brew with sweet cream and Cocoa Puffs.", {
        keywords: ["cereal"],
      }),
      item("pink-dream", "Pink Dream", "", { keywords: ["cereal"], needsConfirmation: true }),
    ],
  },
  {
    id: "essentials",
    title: "Essentials",
    items: [
      item("cold-brew", "Cold Brew", ""),
      item("iced-cafe-de-olla", "Iced Café de Olla", ""),
      item("caramel-macchiato", "Caramel Macchiato", ""),
      item("mocha", "Mocha", ""),
      item("americano", "Americano", ""),
    ],
  },
  {
    id: "youre-hot",
    title: "You’re Hot",
    items: [
      item("hot-cafe-de-olla", "Hot Café de Olla", ""),
      item("hot-latte", "Hot Latte", "Choose a house-made syrup."),
      item("hot-chocolate", "Hot Chocolate", ""),
    ],
  },
  {
    id: "milk-toppers",
    title: "Milk & Cloud Toppers",
    items: [
      item("milk-options", "Milk options", "Oat milk, 2% milk or coconut milk."),
      item(
        "cloud-toppers",
        "Cloud toppers",
        "Strawberry foam, sweet cream foam or matcha foam."
      ),
    ],
  },
];

export const pastSpecials: MenuCategory[] = [
  {
    id: "fall-selections",
    title: "Fall Selections",
    items: [
      item(
        "peach-cobbler",
        "Your Mom’s Peach Cobbler",
        "Espresso, cinnamon peach syrup and cinnamon cold foam. Hot or iced."
      ),
      item("sweater-weather", "Sweater Weather", "Espresso with crisp apple and cinnamon."),
      item(
        "pumpkin-spice",
        "Pumpkin Spice N Everything Nice",
        "Pumpkin latte with pumpkin cloud foam. Hot or iced."
      ),
      item(
        "fall-girl-essentials",
        "Fall Girl Essentials",
        "Coffee flight of three 12 oz drinks. Also offered with matcha.",
        { keywords: ["flight"], note: "Matcha flight option" }
      ),
    ],
  },
  {
    id: "dear-santa",
    title: "Dear Santa",
    items: [
      item(
        "mistletoe",
        "Mistletoe",
        "Eggnog with espresso or matcha and a vanilla cloud topper."
      ),
      item("miss-debbie", "Miss Debbie", "Peppermint white chocolate mocha."),
      item("santas-smores", "Santa’s S’mores", "Marshmallow and espresso."),
      item(
        "gingerbread-man",
        "Gingerbread Man",
        "Chai with gingerbread and a vanilla topper. Add espresso for a dirty chai."
      ),
    ],
  },
  {
    id: "lukes-drinks",
    title: "Luke’s • Drinks",
    items: [
      item("chilton-chai", "Chilton Chai", "Spiced chai with pumpkin foam."),
      item(
        "kims-antique",
        "Kim’s Antique",
        "Caramel apple latte with espresso, fresh apple syrup and vanilla foam.",
        { keywords: ["matcha"], note: MATCHA_SWAP }
      ),
      item(
        "lorelais-latte",
        "Lorelai’s Latte",
        "Tart cherry syrup, espresso and a cheesecake cloud topper.",
        { keywords: ["matcha"], note: MATCHA_SWAP }
      ),
      item("kirks-brew", "Kirk’s Brew", "Cold brew with a pumpkin cloud topper."),
      item(
        "dragonfly-inn",
        "Dragonfly Inn",
        "Dragon fruit refresher topped with Red Bull or lemonade."
      ),
    ],
  },
  {
    id: "lukes-food",
    title: "Luke’s • Food",
    items: [
      item("harvest-soup", "Sookie’s Harvest Soup", "Served with grilled cheese."),
      item("lukes-special", "Luke’s Special", "A stack of three pumpkin pancakes."),
      item("pumpkin-bagels", "Pumpkin Bagels", ""),
    ],
  },
  {
    id: "friendsgiving",
    title: "Snoopy’s Friendsgiving",
    blurb: "The board for this weekend said any drink could be made with matcha.",
    items: [
      item("snoopys-pie-latte", "Snoopy’s Pie Latte", "Pumpkin and espresso with a whipped cream topping.", { keywords: ["matcha"] }),
      item("friendsgiving", "Friendsgiving", "Sweet corn and espresso with a vanilla and caramel topping.", { keywords: ["matcha"] }),
      item("lucys-cherry-cobbler", "Lucy’s Cherry Cobbler", "Espresso and cherry with a vanilla topper and graham crumbs.", { keywords: ["matcha"] }),
      item("peppermint-patty", "Peppermint Patty", "Mocha and peppermint with a whipped topping.", { keywords: ["matcha"] }),
      item("charlies-sweet-harvest", "Charlie’s Sweet Harvest", "Fresh peach syrup and espresso.", { keywords: ["matcha"] }),
    ],
  },
  {
    id: "friendsgiving-kids",
    title: "Friendsgiving • Kids",
    items: [
      item("patty-apple-cider", "Peppermint Patty’s Apple Cider", "", { keywords: ["kids"] }),
      item("woodstock-hot-chocolate", "Woodstock’s Hot Chocolate", "", { keywords: ["kids"] }),
      item("sallys-strawberry-milk", "Sally’s Pink Strawberry Milk", "", { keywords: ["kids", "strawberry"] }),
    ],
  },
];
