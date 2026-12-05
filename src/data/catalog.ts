export type DishSeed = {
  name: string;
  category: string;
  priceFen: number;
  description: string;
  emoji: string;
  spicy: number;
  sold: number;
};

export type RestaurantSeed = {
  slug: string;
  name: string;
  cuisine: string;
  slogan: string;
  rating: number;
  monthlySales: number;
  deliveryFeeFen: number;
  deliveryMinutes: number;
  minOrderFen: number;
  address: string;
  emoji: string;
  accent: string;
  dishes: DishSeed[];
};

/** 临江大学周边的示例菜单。新增商家后重启服务会自动写入；已有商家不会被覆盖。 */
export const CATALOG: RestaurantSeed[] = [
  {
    slug: "chuanwei",
    name: "川味小厨",
    cuisine: "川菜",
    slogan: "下饭江湖，辣得诚实",
    rating: 4.8,
    monthlySales: 1860,
    deliveryFeeFen: 300,
    deliveryMinutes: 32,
    minOrderFen: 2000,
    address: "临江大学南门外食街 12 号",
    emoji: "🌶️",
    accent: "#E23D28",
    dishes: [
      { name: "宫保鸡丁", category: "热菜", priceFen: 2800, description: "鸡丁配花生，荔枝味的甜辣，配米饭刚好。", emoji: "🍗", spicy: 2, sold: 860 },
      { name: "麻婆豆腐", category: "热菜", priceFen: 1800, description: "嫩豆腐浸在花椒红油里，麻味盖过辣味。", emoji: "🥘", spicy: 3, sold: 740 },
      { name: "水煮牛肉", category: "热菜", priceFen: 4200, description: "牛肉片铺在干辣椒和花椒上，汤底很宽。", emoji: "🥩", spicy: 3, sold: 510 },
      { name: "鱼香肉丝", category: "热菜", priceFen: 2600, description: "没有鱼，是酸甜的泡椒汁裹着肉丝和木耳。", emoji: "🥒", spicy: 1, sold: 430 },
      { name: "回锅肉", category: "热菜", priceFen: 3200, description: "二刀肉煸出油，蒜苗和豆瓣一起下锅。", emoji: "🥓", spicy: 2, sold: 390 },
      { name: "酸辣土豆丝", category: "热菜", priceFen: 1400, description: "切得细，醋香冲一下，解辣用。", emoji: "🥔", spicy: 1, sold: 280 },
      { name: "米饭", category: "主食", priceFen: 200, description: "现蒸的一碗米饭。", emoji: "🍚", spicy: 0, sold: 1200 },
      { name: "红糖冰粉", category: "甜品", priceFen: 800, description: "冰粉浇红糖水，上面有花生碎。", emoji: "🍧", spicy: 0, sold: 210 },
    ],
  },
  {
    slug: "lanzhou",
    name: "马有才牛肉面",
    cuisine: "面食",
    slogan: "一碗汤清，肉香在面里",
    rating: 4.7,
    monthlySales: 2400,
    deliveryFeeFen: 200,
    deliveryMinutes: 25,
    minOrderFen: 1500,
    address: "临江大学北门小吃街 3 号",
    emoji: "🍜",
    accent: "#C2410C",
    dishes: [
      { name: "清汤牛肉面", category: "主食", priceFen: 1600, description: "萝卜清汤，细面，三片牛肉。", emoji: "🍜", spicy: 0, sold: 980 },
      { name: "加肉牛肉面", category: "主食", priceFen: 2200, description: "同样的汤，牛肉加到七片。", emoji: "🥩", spicy: 0, sold: 640 },
      { name: "牛肉盖浇面", category: "主食", priceFen: 2400, description: "浇头是卤牛肉末，汤另盛。", emoji: "🍝", spicy: 1, sold: 310 },
      { name: "凉拌黄瓜", category: "小吃", priceFen: 800, description: "拍黄瓜，蒜和辣椒油。", emoji: "🥒", spicy: 1, sold: 420 },
      { name: "卤蛋", category: "小吃", priceFen: 300, description: "卤得偏咸，对半切开。", emoji: "🥚", spicy: 0, sold: 510 },
      { name: "酸梅汤", category: "饮品", priceFen: 600, description: "冰的，酸味很直。", emoji: "🧃", spicy: 0, sold: 260 },
      { name: "小菜拼盘", category: "小吃", priceFen: 1000, description: "海带、花生和萝卜干各一点。", emoji: "🥗", spicy: 0, sold: 180 },
    ],
  },
  {
    slug: "wanfeng",
    name: "晚风奶茶",
    cuisine: "饮品",
    slogan: "晚自习前的一杯",
    rating: 4.9,
    monthlySales: 3200,
    deliveryFeeFen: 150,
    deliveryMinutes: 20,
    minOrderFen: 1200,
    address: "宿舍区商业街 8 号",
    emoji: "🧋",
    accent: "#DB2777",
    dishes: [
      { name: "珍珠奶茶", category: "饮品", priceFen: 1200, description: "红茶奶底，珍珠煮得还弹。", emoji: "🧋", spicy: 0, sold: 1500 },
      { name: "杨枝甘露", category: "饮品", priceFen: 1600, description: "芒果、西柚和西米，少冰也甜。", emoji: "🥭", spicy: 0, sold: 860 },
      { name: "烤奶", category: "饮品", priceFen: 1400, description: "焦糖烤过的奶盖，下面是温牛奶。", emoji: "🥛", spicy: 0, sold: 540 },
      { name: "手打柠檬茶", category: "饮品", priceFen: 1100, description: "青柠拍开，茶底偏涩。", emoji: "🍋", spicy: 0, sold: 720 },
      { name: "芋泥波波", category: "饮品", priceFen: 1500, description: "芋泥厚，波波是小芋圆。", emoji: "🟣", spicy: 0, sold: 690 },
      { name: "美式咖啡", category: "饮品", priceFen: 1000, description: "深烘，默认热的，备注可改冰。", emoji: "☕", spicy: 0, sold: 410 },
      { name: "鸡蛋仔", category: "小吃", priceFen: 900, description: "现烤一盒，原味，边角焦一点。", emoji: "🧇", spicy: 0, sold: 330 },
    ],
  },
  {
    slug: "burger",
    name: "巷口汉堡",
    cuisine: "快餐",
    slogan: "热乎的肉饼，下课就到",
    rating: 4.6,
    monthlySales: 1500,
    deliveryFeeFen: 250,
    deliveryMinutes: 28,
    minOrderFen: 2000,
    address: "临江大学西门巷口 6 号",
    emoji: "🍔",
    accent: "#D97706",
    dishes: [
      { name: "经典牛肉堡", category: "主食", priceFen: 2200, description: "厚牛肉饼、酸黄瓜和沙拉酱。", emoji: "🍔", spicy: 0, sold: 770 },
      { name: "脆鸡堡", category: "主食", priceFen: 2000, description: "炸鸡排，生菜很多。", emoji: "🍗", spicy: 0, sold: 690 },
      { name: "双层芝士堡", category: "主食", priceFen: 2800, description: "两片牛肉，芝士是热熔的。", emoji: "🧀", spicy: 0, sold: 450 },
      { name: "薯条", category: "小吃", priceFen: 900, description: "中份，撒一点盐。", emoji: "🍟", spicy: 0, sold: 880 },
      { name: "鸡块", category: "小吃", priceFen: 1200, description: "六块，附甜辣酱。", emoji: "🍗", spicy: 1, sold: 360 },
      { name: "洋葱圈", category: "小吃", priceFen: 1000, description: "炸得干脆，建议趁热吃。", emoji: "🧅", spicy: 0, sold: 210 },
      { name: "可乐", category: "饮品", priceFen: 600, description: "冰镇罐装。", emoji: "🥤", spicy: 0, sold: 640 },
    ],
  },
  {
    slug: "sakura",
    name: "樱花食堂",
    cuisine: "日料",
    slogan: "简简单单的一餐日料",
    rating: 4.8,
    monthlySales: 980,
    deliveryFeeFen: 400,
    deliveryMinutes: 40,
    minOrderFen: 3000,
    address: "东门外樱花路 2 号",
    emoji: "🍣",
    accent: "#E11D48",
    dishes: [
      { name: "三文鱼刺身", category: "热菜", priceFen: 4800, description: "六片，附芥末和酱油。外卖盒加了冰袋。", emoji: "🍣", spicy: 0, sold: 260 },
      { name: "鳗鱼饭", category: "主食", priceFen: 3600, description: "酱汁烤鳗，铺在醋饭上。", emoji: "🍱", spicy: 0, sold: 340 },
      { name: "加州卷", category: "小吃", priceFen: 2800, description: "蟹肉棒和牛油果，八块。", emoji: "🍙", spicy: 0, sold: 290 },
      { name: "天妇罗拼盘", category: "小吃", priceFen: 3200, description: "虾两只，南瓜和茄子各一块。", emoji: "🍤", spicy: 0, sold: 180 },
      { name: "猪肉煎饺", category: "小吃", priceFen: 1800, description: "六只，底部煎脆。", emoji: "🥟", spicy: 0, sold: 220 },
      { name: "味噌汤", category: "汤", priceFen: 800, description: "豆腐和海带，汤很轻。", emoji: "🍲", spicy: 0, sold: 310 },
      { name: "玄米茶", category: "饮品", priceFen: 600, description: "热的，有炒米香。", emoji: "🍵", spicy: 0, sold: 140 },
    ],
  },
  {
    slug: "roast",
    name: "广味烧腊",
    cuisine: "粤菜",
    slogan: "饭要热，汁要亮",
    rating: 4.7,
    monthlySales: 1320,
    deliveryFeeFen: 300,
    deliveryMinutes: 30,
    minOrderFen: 2000,
    address: "南门烧腊档 1 号",
    emoji: "🍗",
    accent: "#B45309",
    dishes: [
      { name: "叉烧饭", category: "主食", priceFen: 2600, description: "叉烧偏甜，汁浇在饭上。", emoji: "🍚", spicy: 0, sold: 610 },
      { name: "烧鹅饭", category: "主食", priceFen: 3200, description: "鹅皮脆，给一碟酸梅酱。", emoji: "🦆", spicy: 0, sold: 480 },
      { name: "白切鸡饭", category: "主食", priceFen: 2800, description: "鸡是温的，姜葱茸另盒。", emoji: "🍗", spicy: 0, sold: 350 },
      { name: "蒜蓉油菜", category: "热菜", priceFen: 1200, description: "油菜烫熟，蒜蓉多。", emoji: "🥬", spicy: 0, sold: 190 },
      { name: "例汤", category: "汤", priceFen: 600, description: "当天例汤，通常是玉米或萝卜。", emoji: "🥣", spicy: 0, sold: 240 },
      { name: "菠萝包", category: "小吃", priceFen: 800, description: "酥顶，没有夹黄油。想加热在备注里写。", emoji: "🍞", spicy: 0, sold: 160 },
      { name: "柠檬可乐", category: "饮品", priceFen: 700, description: "现切柠檬片。", emoji: "🥤", spicy: 0, sold: 210 },
    ],
  },
  {
    slug: "xiangguo",
    name: "老灶香锅",
    cuisine: "香锅",
    slogan: "想加什么，锅里都有",
    rating: 4.6,
    monthlySales: 1680,
    deliveryFeeFen: 350,
    deliveryMinutes: 35,
    minOrderFen: 2500,
    address: "北门美食城二楼 18 号",
    emoji: "🍲",
    accent: "#DC2626",
    dishes: [
      { name: "肥牛香锅", category: "热菜", priceFen: 3800, description: "肥牛、土豆和莲藕，默认中辣。", emoji: "🍲", spicy: 2, sold: 540 },
      { name: "虾滑香锅", category: "热菜", priceFen: 4200, description: "虾滑四颗，配金针菇和宽粉。", emoji: "🦐", spicy: 2, sold: 390 },
      { name: "素菜香锅", category: "热菜", priceFen: 2200, description: "土豆、藕、白菜和豆皮。", emoji: "🥬", spicy: 1, sold: 260 },
      { name: "加一份土豆", category: "小吃", priceFen: 600, description: "香锅加菜，单独点也会煎一下。", emoji: "🥔", spicy: 1, sold: 180 },
      { name: "加一份宽粉", category: "小吃", priceFen: 600, description: "吸汁，建议和香锅一起点。", emoji: "🍜", spicy: 1, sold: 210 },
      { name: "米饭", category: "主食", priceFen: 200, description: "香锅店的白米饭。", emoji: "🍚", spicy: 0, sold: 700 },
      { name: "酸梅汤", category: "饮品", priceFen: 600, description: "解辣，冰的。", emoji: "🧃", spicy: 0, sold: 240 },
    ],
  },
  {
    slug: "qingye",
    name: "青叶轻食",
    cuisine: "轻食",
    slogan: "训练日后的清淡一餐",
    rating: 4.8,
    monthlySales: 760,
    deliveryFeeFen: 200,
    deliveryMinutes: 25,
    minOrderFen: 1800,
    address: "图书馆对面 4 号",
    emoji: "🥗",
    accent: "#059669",
    dishes: [
      { name: "鸡胸肉沙拉", category: "热菜", priceFen: 3200, description: "生菜、小番茄和烤鸡胸，油醋汁。", emoji: "🥗", spicy: 0, sold: 410 },
      { name: "牛油果三明治", category: "主食", priceFen: 2600, description: "全麦面包，牛油果和鸡蛋。", emoji: "🥑", spicy: 0, sold: 280 },
      { name: "酸奶碗", category: "甜品", priceFen: 2200, description: "原味酸奶，格兰诺拉和蓝莓。", emoji: "🥣", spicy: 0, sold: 190 },
      { name: "全麦鸡肉卷", category: "主食", priceFen: 2400, description: "卷饼里是鸡胸和玉米粒。", emoji: "🌯", spicy: 0, sold: 240 },
      { name: "玉米杯", category: "小吃", priceFen: 800, description: "甜玉米，少盐少黄油。", emoji: "🌽", spicy: 0, sold: 150 },
      { name: "柠檬水", category: "饮品", priceFen: 800, description: "无糖，只有柠檬。", emoji: "🍋", spicy: 0, sold: 220 },
      { name: "美式咖啡", category: "饮品", priceFen: 1200, description: "轻食店的美式，偏浅烘。", emoji: "☕", spicy: 0, sold: 180 },
    ],
  },
  {
    slug: "dumpling",
    name: "北门饺子",
    cuisine: "饺子",
    slogan: "现包现煮，汤还烫手",
    rating: 4.9,
    monthlySales: 2100,
    deliveryFeeFen: 200,
    deliveryMinutes: 22,
    minOrderFen: 1500,
    address: "北门早点摊 9 号",
    emoji: "🥟",
    accent: "#0369A1",
    dishes: [
      { name: "猪肉白菜饺", category: "主食", priceFen: 1800, description: "十二只，皮薄，白菜水分足。", emoji: "🥟", spicy: 0, sold: 890 },
      { name: "三鲜饺", category: "主食", priceFen: 2200, description: "虾仁、猪肉和韭菜。", emoji: "🦐", spicy: 0, sold: 460 },
      { name: "韭菜鸡蛋饺", category: "主食", priceFen: 1600, description: "素馅，韭菜很香。", emoji: "🥟", spicy: 0, sold: 380 },
      { name: "酸辣汤", category: "汤", priceFen: 800, description: "胡椒和醋，里面有蛋花。", emoji: "🍲", spicy: 1, sold: 270 },
      { name: "凉拌木耳", category: "小吃", priceFen: 1000, description: "木耳脆，蒜香。", emoji: "🥗", spicy: 1, sold: 160 },
      { name: "饺子醋", category: "小吃", priceFen: 100, description: "一小碟陈醋，怕不够可以多点。", emoji: "🫙", spicy: 0, sold: 140 },
      { name: "热豆浆", category: "饮品", priceFen: 500, description: "无糖，现磨的口感。", emoji: "🥛", spicy: 0, sold: 300 },
    ],
  },
];
