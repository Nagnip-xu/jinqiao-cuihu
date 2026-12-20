// IDs match the original plan drawings. Display codes and floors follow the website catalog.
const plans = [
  {
    "id": "a",
    "code": "A",
    "area": "120.34",
    "rooms": 3,
    "baths": 1,
    "building": "29 / 30 / 31 号楼",
    "floor": "标准层",
    "feature": "约 6 米景观阳台",
    "notes": [
      "客厅连着约 6 米的景观阳台，三间卧室分布在客厅两侧。",
      "厨房与餐厅相邻，厨房和卫生间均有窗。"
    ],
    "type": "三室两厅一卫",
    "name": "A 户型"
  },
  {
    "id": "b",
    "code": "B",
    "area": "125.24",
    "rooms": 3,
    "baths": 2,
    "building": "29 / 30 / 31 号楼",
    "floor": "标准层",
    "feature": "约 7 米景观阳台",
    "notes": [
      "餐厅和客厅相连，向外延伸至约 7 米的景观阳台。",
      "主卧带独立卫生间，另一间卫生间靠近入户处。"
    ],
    "type": "三室两厅两卫",
    "name": "B 户型"
  },
  {
    "id": "c",
    "code": "C",
    "area": "138.66",
    "rooms": 3,
    "baths": 2,
    "building": "29 / 30 / 31 号楼",
    "floor": "标准层",
    "feature": "阳光餐厅 · 主卧套间",
    "notes": [
      "南北通透，餐厨相邻，客厅与餐厅连通。",
      "主卧带独立卫生间，厨房与卫生间均有窗。"
    ],
    "type": "三室两厅两卫",
    "name": "C 户型"
  },
  {
    "id": "d1",
    "code": "D",
    "area": "140.95",
    "rooms": 4,
    "baths": 2,
    "building": "29 / 30 / 31 号楼",
    "floor": "1–8 层",
    "feature": "独立书房 · 主卧套间",
    "notes": [
      "客厅连着约 4.2 米的景观阳台，书房单独成间。",
      "主卧自带卫生间。起居和休息空间分开，南北通透。"
    ],
    "type": "四室两厅两卫",
    "name": "D 户型"
  },
  {
    "id": "d2",
    "code": "D",
    "area": "140.95",
    "rooms": 4,
    "baths": 2,
    "building": "29 / 30 / 31 号楼",
    "floor": "9–26 层",
    "feature": "独立书房 · 主卧套间",
    "notes": [
      "客厅连着约 4.2 米的景观阳台，书房单独成间。",
      "主卧自带卫生间。起居和休息空间分开，南北通透。"
    ],
    "type": "四室两厅两卫",
    "name": "D 户型"
  },
  {
    "id": "a2",
    "code": "A1",
    "area": "137.08",
    "rooms": 3,
    "baths": 2,
    "building": "32 号楼",
    "floor": "标准层",
    "feature": "南北通透 · 餐客一体",
    "notes": [
      "餐厅与客厅连成一个空间，客厅开间约 4.5 米。",
      "卧室分置两侧，厨房和两间卫生间都有窗。"
    ],
    "type": "三室两厅两卫",
    "name": "A1 户型"
  },
  {
    "id": "b2",
    "code": "B1",
    "area": "168.62",
    "rooms": 4,
    "baths": 2,
    "building": "32 号楼",
    "floor": "标准层",
    "feature": "四开间朝南 · 独立书房",
    "notes": [
      "约 7.6 米景观阳台与客餐厅相连，四开间朝南。",
      "独立书房面向景观一侧，主卧设独立卫浴和衣帽间。"
    ],
    "type": "四室两厅两卫",
    "name": "B1 户型"
  },
  {
    "id": "c2",
    "code": "C1",
    "area": "185.41",
    "rooms": 4,
    "baths": 2,
    "building": "32 号楼",
    "floor": "标准层",
    "feature": "双面阳台 · 阳光餐厅",
    "notes": [
      "双面景观阳台围合客厅，餐厅临窗，南北通透。",
      "主卧带独立卫生间，书房与起居空间分开。"
    ],
    "type": "四室两厅两卫",
    "name": "C1 户型"
  }
];
