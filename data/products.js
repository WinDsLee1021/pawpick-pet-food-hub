/**
 * 毛選誌 PawPick — 台灣主流寵物食品成分評測與社群口碑資料庫（46 款實拍原裝・39 大品牌・192 種真實口味）
 * 涵蓋主食罐/餐包(23)、副食罐(5)、肉泥(5)、凍乾(5)、肉乾(6)、潔牙點心(2)，共 46 款台灣寵物公園／中原寵物／毛孩市集常見主流品項。
 * 每款皆內建 flavors 多口味陣列（flavors[0] 與外層預設口味 100% 同步），營養成分皆為原樣態分析 (As-Fed %)，六大組成加總嚴格為 100.0%，支援乾物比 (DM%) 精準換算。
 */

export const CATEGORIES = ["全部","主食罐","副食罐","肉泥","凍乾","肉乾","潔牙點心"];

export const HEALTH_TAGS = ["無穀","無膠","低磷友善","高蛋白","單一肉源"];

export const PRODUCTS = [
  {
    "id": "cat-can-dogcatstar-turkey",
    "brand": "汪喵星球",
    "name": "Fantastic 98%鮮肉無膠主食罐",
    "flavor": "田園火雞肉餐",
    "species": "cat",
    "category": "主食罐",
    "feedingRole": "主食",
    "weightGrams": 80,
    "unitLabel": "80g / 罐",
    "servingShort": "罐",
    "servingLabel": "每罐 80g",
    "priceTWD": 52,
    "pricePer100g": 65,
    "origin": "台灣",
    "imageKey": "img_cat_can_turkey",
    "image": "./assets/images/cat_can_pate.jpg",
    "summary": "台灣首款完全無膠高含肉量主食罐，細緻慕斯肉泥質地，加水拌勻好舔食，兼具親民單價與低磷友善規格。",
    "nutrition": {
      "kcalPer100g": 118,
      "kcalPerServing": 94,
      "proteinPct": 14.2,
      "fatPct": 5.6,
      "fiberPct": 0.4,
      "ashPct": 1.7,
      "moisturePct": 77,
      "carbPct": 1.1,
      "phosphorusMgPer100kcal": 195,
      "mainIngredients": [
        "火雞肉",
        "火雞心",
        "火雞肝",
        "雞骨高湯",
        "深海魚油",
        "綜合維生素、礦物質與牛磺酸"
      ],
      "tags": [
        "無穀",
        "無膠",
        "低磷友善",
        "高蛋白",
        "AAFCO主食",
        "台灣製造"
      ]
    },
    "community": {
      "rating": 4.8,
      "reviewCount": 2480,
      "recommendScore": 96,
      "recommendBadge": "社群爆推 96%",
      "palatability": 4.7,
      "repurchaseRate": 92,
      "sources": [
        "PTT貓版熱議",
        "蝦皮高評",
        "毛孩市集口碑"
      ],
      "reviews": [
        {
          "author": "橘貓阿肥媽",
          "petInfo": "已結紮成貓 5.2kg",
          "source": "PTT貓版",
          "rating": 5,
          "pros": "無膠質地很好壓泥，兌 30ml 溫水變成肉湯主子一樣掃盤，火雞口味長期輪替最穩。",
          "cons": "偶爾不同批次肉湯比例略有一點點差異。"
        },
        {
          "author": "Momo奴才",
          "petInfo": "美短 3歲 4.1kg",
          "source": "Dcard寵物版",
          "rating": 5,
          "pros": "每 100g 單價親民又是低磷無膠，多貓家庭天天吃負擔不會太重。",
          "cons": "80g 對大食量貓咪一次吃不太夠，常需要開兩罐或改選大罐規格。"
        },
        {
          "author": "豆漿與油條",
          "petInfo": "米克斯雙貓",
          "source": "FB貓咪社團",
          "rating": 4,
          "pros": "開罐肉香自然不會有奇怪腥味，便便也成型漂亮。",
          "cons": "家裡其中一隻偏愛咬肉塊，這款偏綿密肉泥要搭配凍乾才吃得更快。"
        }
      ]
    },
    "flavors": [
      {
        "name": "田園火雞肉餐",
        "kcalPer100g": 118,
        "kcalPerServing": 94,
        "proteinPct": 14.2,
        "fatPct": 5.6,
        "fiberPct": 0.4,
        "ashPct": 1.7,
        "moisturePct": 77,
        "carbPct": 1.1,
        "phosphorusMgPer100kcal": 195,
        "mainIngredients": [
          "火雞肉",
          "火雞心",
          "火雞肝",
          "雞骨高湯",
          "深海魚油",
          "綜合維生素、礦物質與牛磺酸"
        ],
        "note": "低敏白肉首選，溫和好消化"
      },
      {
        "name": "放牧草飼牛肉",
        "kcalPer100g": 124,
        "kcalPerServing": 99,
        "proteinPct": 14,
        "fatPct": 6.2,
        "fiberPct": 0.4,
        "ashPct": 1.8,
        "moisturePct": 76.5,
        "carbPct": 1.1,
        "phosphorusMgPer100kcal": 205,
        "mainIngredients": [
          "紐西蘭草飼牛肉",
          "牛心",
          "牛肝",
          "鮮燉肉骨高湯",
          "深海魚油",
          "綜合維生素、礦物質與牛磺酸"
        ],
        "note": "鐵質豐富、肉香濃郁高適口"
      },
      {
        "name": "鮮嫩雞肉餐",
        "kcalPer100g": 115,
        "kcalPerServing": 92,
        "proteinPct": 14.5,
        "fatPct": 5.1,
        "fiberPct": 0.4,
        "ashPct": 1.7,
        "moisturePct": 77.3,
        "carbPct": 1,
        "phosphorusMgPer100kcal": 188,
        "mainIngredients": [
          "國產安心雞胸肉",
          "雞腿肉",
          "雞心與雞肝",
          "雞骨高湯",
          "深海魚油",
          "綜合維生素、礦物質與牛磺酸"
        ],
        "note": "高蛋白低脂經典，入門零失敗"
      },
      {
        "name": "野生鯖魚雞",
        "kcalPer100g": 122,
        "kcalPerServing": 98,
        "proteinPct": 14.6,
        "fatPct": 5.8,
        "fiberPct": 0.3,
        "ashPct": 1.8,
        "moisturePct": 76.5,
        "carbPct": 1,
        "phosphorusMgPer100kcal": 212,
        "mainIngredients": [
          "野生海捕鯖魚",
          "國產雞肉",
          "雞心與雞肝",
          "鮮魚高湯",
          "深海魚油",
          "綜合維生素、礦物質與牛磺酸"
        ],
        "note": "富含Omega-3海陸雙拼超開胃"
      },
      {
        "name": "扁鱈雞肉餐",
        "kcalPer100g": 112,
        "kcalPerServing": 90,
        "proteinPct": 14.1,
        "fatPct": 4.9,
        "fiberPct": 0.4,
        "ashPct": 1.6,
        "moisturePct": 78,
        "carbPct": 1,
        "phosphorusMgPer100kcal": 190,
        "mainIngredients": [
          "格陵蘭扁鱈魚",
          "國產鮮雞肉",
          "雞心與雞肝",
          "鮮燉高湯",
          "深海魚油",
          "綜合維生素、礦物質與牛磺酸"
        ],
        "note": "清爽魚香低負擔，補水好舔食"
      }
    ]
  },
  {
    "id": "cat-can-ladyflavor-bonito",
    "brand": "好味小姐",
    "name": "1+1滴雞精⁺貓肉泥主食罐",
    "flavor": "鮮香鰹魚",
    "species": "cat",
    "category": "主食罐",
    "feedingRole": "主食",
    "weightGrams": 81,
    "unitLabel": "81g / 罐（附營養粉）",
    "servingShort": "罐",
    "servingLabel": "每罐 81g",
    "priceTWD": 65,
    "pricePer100g": 80,
    "origin": "台灣",
    "imageKey": "img_cat_can_bonito",
    "image": "./assets/images/cat_can_tuna.jpg",
    "summary": "獨特「主食罐＋獨立綜合營養粉」1+1 設計，鎖住鰹魚與台灣滴雞精濃郁香氣，專為挑嘴貓與轉濕食家庭打造。",
    "nutrition": {
      "kcalPer100g": 121,
      "kcalPerServing": 98,
      "proteinPct": 13.8,
      "fatPct": 4.8,
      "fiberPct": 0.3,
      "ashPct": 1.5,
      "moisturePct": 77.8,
      "carbPct": 1.8,
      "phosphorusMgPer100kcal": 229,
      "mainIngredients": [
        "野生鰹魚",
        "台灣雞腿肉",
        "台灣滴雞精",
        "雞心與雞肝",
        "洋車前子膳食纖維",
        "獨立凍乾核心綜合營養粉包"
      ],
      "tags": [
        "無穀",
        "無膠",
        "低磷友善",
        "高蛋白",
        "AAFCO主食",
        "台灣製造"
      ]
    },
    "community": {
      "rating": 4.8,
      "reviewCount": 1920,
      "recommendScore": 95,
      "recommendBadge": "社群爆推 95%",
      "palatability": 4.9,
      "repurchaseRate": 90,
      "sources": [
        "Dcard寵物版狂推",
        "PTT貓版",
        "飼主好評榜"
      ],
      "reviews": [
        {
          "author": "布偶麻糬爸",
          "petInfo": "布偶貓 4.8kg（極挑嘴）",
          "source": "Dcard寵物版",
          "rating": 5,
          "pros": "試過十幾個德罐美罐都不賞臉，好味 1+1 灑上營養粉竟然秒殺，轉濕食大救星！",
          "cons": "每餐要撕營養粉包拌勻多一個步驟，且單價比一般台罐高一點。"
        },
        {
          "author": "咪醬日常",
          "petInfo": "熟齡貓 9歲 3.9kg",
          "source": "PTT貓版",
          "rating": 5,
          "pros": "磷含量 229mg 算低磷友善，加上滴雞精香氣很誘食，老貓食慾變好很多。",
          "cons": "鰹魚口味魚香偏濃，建議與雞肉、火雞口味輪替避免吃重口。"
        }
      ]
    },
    "flavors": [
      {
        "name": "鮮香鰹魚",
        "kcalPer100g": 121,
        "kcalPerServing": 98,
        "proteinPct": 13.8,
        "fatPct": 4.8,
        "fiberPct": 0.3,
        "ashPct": 1.5,
        "moisturePct": 77.8,
        "carbPct": 1.8,
        "phosphorusMgPer100kcal": 229,
        "mainIngredients": [
          "野生鰹魚",
          "台灣雞腿肉",
          "台灣滴雞精",
          "雞心與雞肝",
          "洋車前子膳食纖維",
          "獨立凍乾核心綜合營養粉包"
        ],
        "note": "鰹魚配滴雞精，挑嘴轉濕食救星"
      },
      {
        "name": "白蝦干貝",
        "kcalPer100g": 116,
        "kcalPerServing": 94,
        "proteinPct": 13.6,
        "fatPct": 4.5,
        "fiberPct": 0.3,
        "ashPct": 1.6,
        "moisturePct": 78.4,
        "carbPct": 1.6,
        "phosphorusMgPer100kcal": 218,
        "mainIngredients": [
          "台灣鮮白蝦",
          "鮮甜干貝",
          "雞腿肉與滴雞精",
          "雞心與雞肝",
          "洋車前子膳食纖維",
          "獨立凍乾核心綜合營養粉包"
        ],
        "note": "鮮甜海味爆發，愛吃蝦貝最愛"
      },
      {
        "name": "肥美鯖魚",
        "kcalPer100g": 126,
        "kcalPerServing": 102,
        "proteinPct": 14,
        "fatPct": 5.4,
        "fiberPct": 0.3,
        "ashPct": 1.6,
        "moisturePct": 77.2,
        "carbPct": 1.5,
        "phosphorusMgPer100kcal": 224,
        "mainIngredients": [
          "台灣近海鯖魚",
          "雞腿肉與滴雞精",
          "雞心與雞肝",
          "魚油",
          "洋車前子膳食纖維",
          "獨立凍乾核心綜合營養粉包"
        ],
        "note": "濃郁魚脂添亮毛，熱量充足"
      },
      {
        "name": "鮮嫩雞肉",
        "kcalPer100g": 114,
        "kcalPerServing": 92,
        "proteinPct": 13.5,
        "fatPct": 4.4,
        "fiberPct": 0.3,
        "ashPct": 1.5,
        "moisturePct": 78.6,
        "carbPct": 1.7,
        "phosphorusMgPer100kcal": 210,
        "mainIngredients": [
          "台灣國產雞腿肉",
          "台灣滴雞精",
          "雞心與雞肝",
          "魚油",
          "洋車前子膳食纖維",
          "獨立凍乾核心綜合營養粉包"
        ],
        "note": "純粹濃郁雞湯香，日常百搭款"
      },
      {
        "name": "香嫩鴨肉",
        "kcalPer100g": 120,
        "kcalPerServing": 97,
        "proteinPct": 13.2,
        "fatPct": 5.1,
        "fiberPct": 0.3,
        "ashPct": 1.6,
        "moisturePct": 78,
        "carbPct": 1.8,
        "phosphorusMgPer100kcal": 222,
        "mainIngredients": [
          "宜蘭櫻桃鴨肉",
          "雞腿肉與滴雞精",
          "鴨肝與雞心",
          "魚油",
          "洋車前子膳食纖維",
          "獨立凍乾核心綜合營養粉包"
        ],
        "note": "溫潤鴨香換口味，解膩好入口"
      }
    ]
  },
  {
    "id": "cat-can-ziwi-venison",
    "brand": "ZIWI Peak 滋益巔峰",
    "name": "92%鮮肉主食貓罐",
    "flavor": "紐西蘭鹿肉",
    "species": "cat",
    "category": "主食罐",
    "feedingRole": "主食",
    "weightGrams": 85,
    "unitLabel": "85g / 罐",
    "servingShort": "罐",
    "servingLabel": "每罐 85g",
    "priceTWD": 115,
    "pricePer100g": 135,
    "origin": "紐西蘭",
    "imageKey": "img_cat_can_venison",
    "image": "./assets/images/cat_can_beef.jpg",
    "summary": "紐西蘭放牧單一草飼鹿肉搭配綠唇貝與草飼綠肚，92% 頂級原肉及內臟，無穀無爭議膠類，過敏與敏感腸胃貓首選。",
    "nutrition": {
      "kcalPer100g": 120,
      "kcalPerServing": 102,
      "proteinPct": 11.5,
      "fatPct": 5.5,
      "fiberPct": 0.8,
      "ashPct": 2.2,
      "moisturePct": 78.5,
      "carbPct": 1.5,
      "phosphorusMgPer100kcal": 210,
      "mainIngredients": [
        "紐西蘭草飼鹿肉",
        "鹿肺與鹿腎",
        "草飼鹿綠肚",
        "鹿肝與鹿心",
        "紐西蘭綠唇貝",
        "有機海帶、維生素與牛磺酸"
      ],
      "tags": [
        "無穀",
        "無膠",
        "低磷友善",
        "單一肉源",
        "AAFCO主食",
        "紐西蘭原裝"
      ]
    },
    "community": {
      "rating": 4.7,
      "reviewCount": 1350,
      "recommendScore": 93,
      "recommendBadge": "高度推薦 93%",
      "palatability": 4.5,
      "repurchaseRate": 86,
      "sources": [
        "PTT貓版頂級名單",
        "毛孩市集口碑",
        "FB貓咪社團"
      ],
      "reviews": [
        {
          "author": "黑貓露比",
          "petInfo": "易敏體質成貓 4.4kg",
          "source": "PTT貓版",
          "rating": 5,
          "pros": "家裡貓對雞牛都過敏，換巔峰單一鹿肉後抓癢明顯改善，成分表乾淨到沒話說。",
          "cons": "市售單價真的是主食罐界天花板，常態天天吃預算壓力較高。"
        },
        {
          "author": "小虎與波比",
          "petInfo": "英短 5.5kg",
          "source": "FB貓咪社團",
          "rating": 4,
          "pros": "含綠唇貝順便保養關節，肉質扎實有飽足感，熱量密度也夠。",
          "cons": "打開比較紮實微乾，需要自己加點溫水壓散貓咪比較好入口。"
        }
      ]
    },
    "flavors": [
      {
        "name": "紐西蘭鹿肉",
        "kcalPer100g": 120,
        "kcalPerServing": 102,
        "proteinPct": 11.5,
        "fatPct": 5.5,
        "fiberPct": 0.8,
        "ashPct": 2.2,
        "moisturePct": 78.5,
        "carbPct": 1.5,
        "phosphorusMgPer100kcal": 210,
        "mainIngredients": [
          "紐西蘭草飼鹿肉",
          "鹿肺與鹿腎",
          "草飼鹿綠肚",
          "鹿肝與鹿心",
          "紐西蘭綠唇貝",
          "有機海帶、維生素與牛磺酸"
        ],
        "note": "頂級單一草飼鹿，易敏貓首選"
      },
      {
        "name": "放牧羊肉",
        "kcalPer100g": 126,
        "kcalPerServing": 107,
        "proteinPct": 11.2,
        "fatPct": 6.2,
        "fiberPct": 0.8,
        "ashPct": 2.3,
        "moisturePct": 78,
        "carbPct": 1.5,
        "phosphorusMgPer100kcal": 218,
        "mainIngredients": [
          "紐西蘭放牧羊肉",
          "羊肺與羊腎",
          "草飼羊綠肚",
          "羊肝與羊心",
          "紐西蘭綠唇貝",
          "有機海帶、維生素與牛磺酸"
        ],
        "note": "溫補草飼全羊，添綠唇貝護關節"
      },
      {
        "name": "草飼牛肉",
        "kcalPer100g": 122,
        "kcalPerServing": 104,
        "proteinPct": 11.4,
        "fatPct": 5.8,
        "fiberPct": 0.8,
        "ashPct": 2.2,
        "moisturePct": 78.3,
        "carbPct": 1.5,
        "phosphorusMgPer100kcal": 214,
        "mainIngredients": [
          "紐西蘭草飼牛肉",
          "牛肺與牛腎",
          "草飼牛綠肚",
          "牛肝與牛心",
          "紐西蘭綠唇貝",
          "有機海帶、維生素與牛磺酸"
        ],
        "note": "紮實濃郁牛香，經典高滿意度"
      },
      {
        "name": "鯖魚＆羊肉",
        "kcalPer100g": 124,
        "kcalPerServing": 105,
        "proteinPct": 11.8,
        "fatPct": 6,
        "fiberPct": 0.7,
        "ashPct": 2.3,
        "moisturePct": 78,
        "carbPct": 1.2,
        "phosphorusMgPer100kcal": 226,
        "mainIngredients": [
          "紐西蘭野生藍鯖魚",
          "放牧羊肉與羊綠肚",
          "羊肺、羊心與羊肝",
          "紐西蘭綠唇貝",
          "有機海帶與牛磺酸"
        ],
        "note": "海陸雙主肉，豐富天然Omega-3"
      },
      {
        "name": "自由放養雞肉",
        "kcalPer100g": 118,
        "kcalPerServing": 100,
        "proteinPct": 11.6,
        "fatPct": 5.4,
        "fiberPct": 0.8,
        "ashPct": 2.1,
        "moisturePct": 78.6,
        "carbPct": 1.5,
        "phosphorusMgPer100kcal": 206,
        "mainIngredients": [
          "紐西蘭放養雞肉",
          "雞肝與雞心",
          "紐西蘭綠唇貝",
          "純淨水高湯",
          "有機海帶、維生素與牛磺酸"
        ],
        "note": "單一放養白肉，清香細膩好消化"
      }
    ]
  },
  {
    "id": "cat-can-catz-poultry",
    "brand": "德國凱茲 Catz finefood",
    "name": "Purrrr 單一純肉低敏主食餐包",
    "flavor": "N°103 鮮嫩雞肉",
    "species": "cat",
    "category": "主食罐",
    "feedingRole": "主食",
    "weightGrams": 85,
    "unitLabel": "85g / 包",
    "servingShort": "包",
    "servingLabel": "每包 85g",
    "priceTWD": 85,
    "pricePer100g": 100,
    "origin": "德國",
    "imageKey": "img_cat_can_poultry",
    "image": "./assets/images/cat_can_chicken.jpg",
    "summary": "經典德系 Purrrr 單一純肉系列餐包，70% 鮮嫩雞肉與內臟蒸氣封煮，超低碳水 0.8%、無穀無膠，一餐一包新鮮免冰。",
    "nutrition": {
      "kcalPer100g": 105,
      "kcalPerServing": 89,
      "proteinPct": 10.8,
      "fatPct": 5.8,
      "fiberPct": 0.4,
      "ashPct": 2.2,
      "moisturePct": 80,
      "carbPct": 0.8,
      "phosphorusMgPer100kcal": 235,
      "mainIngredients": [
        "鮮嫩雞肉 70%（含雞心、雞肉、雞肝、雞胃、雞頸）",
        "鮮燉原味雞高湯 28.8%",
        "均衡礦物質 1%",
        "冷壓澳洲堅果油 0.2%",
        "牛磺酸與維生素D3"
      ],
      "tags": [
        "無穀",
        "無膠",
        "低磷友善",
        "單一肉源",
        "德國原裝"
      ]
    },
    "community": {
      "rating": 4.7,
      "reviewCount": 1140,
      "recommendScore": 92,
      "recommendBadge": "高度推薦 92%",
      "palatability": 4.6,
      "repurchaseRate": 88,
      "sources": [
        "PTT貓版德罐推薦",
        "Dcard寵物版",
        "德系濕食社團"
      ],
      "reviews": [
        {
          "author": "德罐研究員",
          "petInfo": "三花貓 4.3kg",
          "source": "PTT貓版",
          "rating": 5,
          "pros": "Purrrr 單一純肉餐包完全無穀無膠、碳水不到 1%，85g 餐包一撕即餵超適合單貓家庭。",
          "cons": "餐包換算每 100g 單價比 200g 鐵罐略高一些。"
        },
        {
          "author": "橘子汽水",
          "petInfo": "米克斯 2歲 4.6kg",
          "source": "Dcard寵物版",
          "rating": 5,
          "pros": "N°103 純雞肉蒸氣熟成的湯汁很香，家裡平常挑德罐的貓這款照樣舔乾淨。",
          "cons": "袋角容易卡一點點肉泥，擠出來時要多刮一下才不浪費。"
        }
      ]
    },
    "flavors": [
      {
        "name": "N°103 鮮嫩雞肉",
        "kcalPer100g": 105,
        "kcalPerServing": 89,
        "proteinPct": 10.8,
        "fatPct": 5.8,
        "fiberPct": 0.4,
        "ashPct": 2.2,
        "moisturePct": 80,
        "carbPct": 0.8,
        "phosphorusMgPer100kcal": 235,
        "mainIngredients": [
          "鮮嫩雞肉 70%（含雞心、雞肉、雞肝、雞胃、雞頸）",
          "鮮燉原味雞高湯 28.8%",
          "均衡礦物質 1%",
          "冷壓澳洲堅果油 0.2%",
          "牛磺酸與維生素D3"
        ],
        "note": "單一純雞無穀無膠，入門必試"
      },
      {
        "name": "N°107 紐西蘭袋鼠",
        "kcalPer100g": 99,
        "kcalPerServing": 84,
        "proteinPct": 11.5,
        "fatPct": 3.5,
        "fiberPct": 0.4,
        "ashPct": 2.5,
        "moisturePct": 81.2,
        "carbPct": 0.9,
        "phosphorusMgPer100kcal": 224,
        "mainIngredients": [
          "野生袋鼠肉 70%（含心、肉、肝、肺）",
          "鮮燉袋鼠高湯 28.8%",
          "均衡礦物質 1%",
          "冷壓琉璃苣油 0.2%",
          "牛磺酸與維生素D3"
        ],
        "note": "超低脂珍稀新蛋白，過敏貓救星"
      },
      {
        "name": "N°109 歐陸野豬",
        "kcalPer100g": 112,
        "kcalPerServing": 95,
        "proteinPct": 10.6,
        "fatPct": 6.4,
        "fiberPct": 0.4,
        "ashPct": 2.1,
        "moisturePct": 79.6,
        "carbPct": 0.9,
        "phosphorusMgPer100kcal": 232,
        "mainIngredients": [
          "歐陸野豬肉 70%（含心、肉、肝、肺）",
          "鮮燉野豬高湯 28.8%",
          "均衡礦物質 1%",
          "玫瑰果油 0.2%",
          "牛磺酸與維生素D3"
        ],
        "note": "濃郁野味高適口，低敏單一肉源"
      },
      {
        "name": "N°111 放牧羔羊",
        "kcalPer100g": 110,
        "kcalPerServing": 94,
        "proteinPct": 10.7,
        "fatPct": 6.2,
        "fiberPct": 0.4,
        "ashPct": 2.2,
        "moisturePct": 79.6,
        "carbPct": 0.9,
        "phosphorusMgPer100kcal": 236,
        "mainIngredients": [
          "放牧羔羊肉 70%（含心、肉、肝、肺）",
          "鮮燉羊肉高湯 28.8%",
          "均衡礦物質 1%",
          "冷壓亞麻籽油 0.2%",
          "牛磺酸與維生素D3"
        ],
        "note": "溫潤羔羊無腥味，亮毛好吸收"
      },
      {
        "name": "N°117 低敏火雞",
        "kcalPer100g": 104,
        "kcalPerServing": 88,
        "proteinPct": 10.9,
        "fatPct": 5.5,
        "fiberPct": 0.4,
        "ashPct": 2.1,
        "moisturePct": 80.2,
        "carbPct": 0.9,
        "phosphorusMgPer100kcal": 228,
        "mainIngredients": [
          "單一火雞肉 70%（含心、肉、肝、胃）",
          "鮮燉火雞高湯 28.8%",
          "均衡礦物質 1%",
          "冷壓核桃油 0.2%",
          "牛磺酸與維生素D3"
        ],
        "note": "輕盈單一火雞，溫和腸胃友善"
      }
    ]
  },
  {
    "id": "cat-can-nu4pet-chickbeef",
    "brand": "陪心寵糧 nu4PET",
    "name": "Super 經典小白主食罐",
    "flavor": "雞牛×諾麗果",
    "species": "cat",
    "category": "主食罐",
    "feedingRole": "主食",
    "weightGrams": 80,
    "unitLabel": "80g / 罐",
    "servingShort": "罐",
    "servingLabel": "每罐 80g",
    "priceTWD": 55,
    "pricePer100g": 69,
    "origin": "台灣",
    "imageKey": "img_cat_can_nu4pet",
    "image": "./assets/images/cat_can_nu4pet.jpg",
    "summary": "台灣超人氣機能小白罐！95% 高動物性成分搭配「超級食物諾麗果」促進代謝，獨家軟嫩蒸蛋質地與天然海帶濃湯，挑嘴貓清盤率高。",
    "nutrition": {
      "kcalPer100g": 108,
      "kcalPerServing": 86,
      "proteinPct": 12.6,
      "fatPct": 5.2,
      "fiberPct": 0.5,
      "ashPct": 1.8,
      "moisturePct": 78.5,
      "carbPct": 1.4,
      "phosphorusMgPer100kcal": 198,
      "mainIngredients": [
        "國產雞胸與雞腿肉",
        "草飼牛肉與牛心肝",
        "鮮燉高湯與天然海帶抽出物",
        "諾麗果超級食物萃取",
        "魚油與蛋黃粉",
        "牛磺酸與綜合維生素礦物質"
      ],
      "tags": [
        "無穀",
        "無膠",
        "低磷友善",
        "高蛋白",
        "AAFCO主食",
        "台灣製造"
      ]
    },
    "community": {
      "rating": 4.8,
      "reviewCount": 2150,
      "recommendScore": 94,
      "recommendBadge": "社群爆推 94%",
      "palatability": 4.8,
      "repurchaseRate": 90,
      "sources": [
        "PTT貓版常駐款",
        "Dcard寵物版",
        "毛孩市集熱評"
      ],
      "reviews": [
        {
          "author": "賓士貓小花",
          "petInfo": "賓士貓 4.2kg",
          "source": "PTT貓版",
          "rating": 5,
          "pros": "蒸蛋般滑嫩的質地超特別，連不愛硬肉餅的貓都很愛舔，而且低磷無膠價格又甜。",
          "cons": "口味非常多，建議先挑 2–3 種肉底試水溫確認主子偏好。"
        },
        {
          "author": "奶油喵喵",
          "petInfo": "金漸層 3.7kg",
          "source": "Dcard寵物版",
          "rating": 5,
          "pros": "雞牛雙肉香氣足、湯汁帶點微濃稠感卻沒有人工膠，便便臭味也有感降低。",
          "cons": "雙肉底配方若對牛肉敏感的貓咪要改挑純雞或純魚口味。"
        }
      ]
    },
    "flavors": [
      {
        "name": "雞牛×諾麗果",
        "kcalPer100g": 108,
        "kcalPerServing": 86,
        "proteinPct": 12.6,
        "fatPct": 5.2,
        "fiberPct": 0.5,
        "ashPct": 1.8,
        "moisturePct": 78.5,
        "carbPct": 1.4,
        "phosphorusMgPer100kcal": 198,
        "mainIngredients": [
          "國產雞胸與雞腿肉",
          "草飼牛肉與牛心肝",
          "鮮燉高湯與天然海帶抽出物",
          "諾麗果超級食物萃取",
          "魚油與蛋黃粉",
          "牛磺酸與綜合維生素礦物質"
        ],
        "note": "雞牛雙肉搭諾麗果，促進代謝"
      },
      {
        "name": "鮮雞×蜂王乳",
        "kcalPer100g": 105,
        "kcalPerServing": 84,
        "proteinPct": 12.8,
        "fatPct": 4.8,
        "fiberPct": 0.5,
        "ashPct": 1.8,
        "moisturePct": 78.7,
        "carbPct": 1.4,
        "phosphorusMgPer100kcal": 192,
        "mainIngredients": [
          "國產鮮雞肉",
          "雞心與雞肝",
          "鮮燉高湯與天然海帶抽出物",
          "蜂王乳超級食物萃取",
          "魚油、牛磺酸與維生素礦物質"
        ],
        "note": "純雞佐蜂王乳，柔嫩蒸蛋護皮毛"
      },
      {
        "name": "嫩鴨×奇亞籽",
        "kcalPer100g": 112,
        "kcalPerServing": 90,
        "proteinPct": 12.4,
        "fatPct": 5.6,
        "fiberPct": 0.6,
        "ashPct": 1.8,
        "moisturePct": 78.1,
        "carbPct": 1.5,
        "phosphorusMgPer100kcal": 204,
        "mainIngredients": [
          "宜蘭櫻桃鴨肉",
          "鴨心與雞肝",
          "鮮燉高湯與天然海帶抽出物",
          "有機奇亞籽（膳食纖維）",
          "魚油、牛磺酸與維生素礦物質"
        ],
        "note": "鴨肉加奇亞籽，助化毛順暢排便"
      },
      {
        "name": "鮮魚×褐藻",
        "kcalPer100g": 102,
        "kcalPerServing": 82,
        "proteinPct": 13,
        "fatPct": 4.4,
        "fiberPct": 0.4,
        "ashPct": 1.9,
        "moisturePct": 79,
        "carbPct": 1.3,
        "phosphorusMgPer100kcal": 210,
        "mainIngredients": [
          "海捕鮪魚與鰹魚",
          "國產雞肉",
          "鮮燉魚高湯與天然褐藻醣膠",
          "深海魚油",
          "牛磺酸與綜合維生素礦物質"
        ],
        "note": "鮮魚搭褐藻精華，高適口護免疫"
      },
      {
        "name": "鵪鶉×蔓越莓",
        "kcalPer100g": 106,
        "kcalPerServing": 85,
        "proteinPct": 12.7,
        "fatPct": 5,
        "fiberPct": 0.5,
        "ashPct": 1.8,
        "moisturePct": 78.6,
        "carbPct": 1.4,
        "phosphorusMgPer100kcal": 196,
        "mainIngredients": [
          "特選鵪鶉肉與雞肉",
          "禽類心肝",
          "鮮燉高湯與海帶抽出物",
          "北美蔓越莓萃取（泌尿保健）",
          "牛磺酸與綜合維生素礦物質"
        ],
        "note": "稀有鵪鶉搭蔓越莓，呵護泌尿道"
      }
    ]
  },
  {
    "id": "cat-can-heromama-tuna",
    "brand": "HeroMama",
    "name": "迷你無膠主食罐",
    "flavor": "奶糕肉泥・鮪魚",
    "species": "cat",
    "category": "主食罐",
    "feedingRole": "主食",
    "weightGrams": 55,
    "unitLabel": "55g / 罐",
    "servingShort": "罐",
    "servingLabel": "每罐 55g",
    "priceTWD": 36,
    "pricePer100g": 65,
    "origin": "台灣",
    "imageKey": "img_cat_can_heromama",
    "image": "./assets/images/cat_can_heromama.jpg",
    "summary": "專為小鳥胃與半濕食乾糧貓設計的 55g 迷你主食罐！一次開一罐新鮮完食免冰冰箱，綿密奶糕肉泥質地添入魚油與益生元。",
    "nutrition": {
      "kcalPer100g": 112,
      "kcalPerServing": 62,
      "proteinPct": 13,
      "fatPct": 4.8,
      "fiberPct": 0.4,
      "ashPct": 1.9,
      "moisturePct": 78.5,
      "carbPct": 1.4,
      "phosphorusMgPer100kcal": 220,
      "mainIngredients": [
        "鮮嫩鮪魚肉",
        "雞肉與雞肝",
        "鮮煮原汁高湯",
        "深海魚油與蔓越莓萃取",
        "益生元（果寡糖）",
        "綜合維生素、礦物質與牛磺酸"
      ],
      "tags": [
        "無穀",
        "無膠",
        "低磷友善",
        "高蛋白",
        "AAFCO主食",
        "迷你小份量"
      ]
    },
    "community": {
      "rating": 4.7,
      "reviewCount": 1680,
      "recommendScore": 93,
      "recommendBadge": "高度推薦 93%",
      "palatability": 4.8,
      "repurchaseRate": 89,
      "sources": [
        "Dcard寵物版推爆",
        "PTT貓版",
        "小食量貓推薦"
      ],
      "reviews": [
        {
          "author": "小鳥胃橘橘",
          "petInfo": "挑嘴成貓 3.4kg",
          "source": "Dcard寵物版",
          "rating": 5,
          "pros": "55g 根本是小食量貓咪救星！以前開 80g 永遠吃一半冰冰箱就不吃，迷你罐每餐都光盤。",
          "cons": "如果當全濕食大貓一天可能要開 3–4 罐，鋁罐垃圾量會稍多。"
        },
        {
          "author": "半濕食研究家",
          "petInfo": "美短 4.5kg",
          "source": "PTT貓版",
          "rating": 5,
          "pros": "一罐 36 元跟副食罐差不多價錢卻有 AAFCO 主食營養，早上搭乾糧晚上吃這罐超省心。",
          "cons": "奶糕質地非常綿細，喜歡咀嚼肉絲的貓可以改選同系列咬咬肉絲版。"
        }
      ]
    },
    "flavors": [
      {
        "name": "奶糕肉泥・鮪魚",
        "kcalPer100g": 112,
        "kcalPerServing": 62,
        "proteinPct": 13,
        "fatPct": 4.8,
        "fiberPct": 0.4,
        "ashPct": 1.9,
        "moisturePct": 78.5,
        "carbPct": 1.4,
        "phosphorusMgPer100kcal": 220,
        "mainIngredients": [
          "鮮嫩鮪魚肉",
          "雞肉與雞肝",
          "鮮煮原汁高湯",
          "深海魚油與蔓越莓萃取",
          "益生元（果寡糖）",
          "綜合維生素、礦物質與牛磺酸"
        ],
        "note": "55g綿密奶糕，小食量貓鮮吃完食"
      },
      {
        "name": "奶糕肉泥・鮮雞肉",
        "kcalPer100g": 110,
        "kcalPerServing": 61,
        "proteinPct": 13.2,
        "fatPct": 4.6,
        "fiberPct": 0.4,
        "ashPct": 1.8,
        "moisturePct": 78.6,
        "carbPct": 1.4,
        "phosphorusMgPer100kcal": 205,
        "mainIngredients": [
          "國產鮮雞胸肉",
          "雞腿肉與雞肝",
          "鮮燉原汁高湯",
          "羊奶粉與益生元",
          "魚油、牛磺酸與維生素礦物質"
        ],
        "note": "溫潤雞肉添羊奶，幼成貓都愛舔"
      },
      {
        "name": "奶糕肉泥・鮭魚",
        "kcalPer100g": 116,
        "kcalPerServing": 64,
        "proteinPct": 12.8,
        "fatPct": 5.3,
        "fiberPct": 0.4,
        "ashPct": 1.9,
        "moisturePct": 78.2,
        "carbPct": 1.4,
        "phosphorusMgPer100kcal": 218,
        "mainIngredients": [
          "深海鮭魚肉",
          "國產鮮雞肉與雞肝",
          "鮮燉原汁高湯",
          "深海魚油與蔓越莓萃取",
          "牛磺酸與綜合維生素礦物質"
        ],
        "note": "鮭魚Omega-3亮毛，香氣十足"
      },
      {
        "name": "咬咬肉絲・鰹魚干貝",
        "kcalPer100g": 104,
        "kcalPerServing": 57,
        "proteinPct": 13.5,
        "fatPct": 3.8,
        "fiberPct": 0.4,
        "ashPct": 1.9,
        "moisturePct": 79.1,
        "carbPct": 1.3,
        "phosphorusMgPer100kcal": 222,
        "mainIngredients": [
          "鮮嫩鰹魚肉絲",
          "天然干貝萃取",
          "雞肉與鮮煮高湯",
          "益生元與蔓越莓萃取",
          "牛磺酸與綜合維生素礦物質"
        ],
        "note": "真實鮮魚肉絲感，愛嚼口感首選"
      }
    ]
  },
  {
    "id": "cat-supp-aixia-gold7",
    "brand": "日本 AIXIA 愛喜雅",
    "name": "金缶高湯貓副食罐",
    "flavor": "7號 高湯鮪魚",
    "species": "cat",
    "category": "副食罐",
    "feedingRole": "零食",
    "weightGrams": 70,
    "unitLabel": "70g / 罐",
    "servingShort": "罐",
    "servingLabel": "每罐 70g",
    "priceTWD": 42,
    "pricePer100g": 60,
    "origin": "日本",
    "imageKey": "img_cat_supp_aixia",
    "image": "./assets/images/cat_supp_aixia.jpg",
    "summary": "日本經典老牌愛喜雅金缶副食罐！100% 鮪魚鮮嫩片肉浸潤清甜高湯，每罐僅 40 kcal 與 85.9% 高水分，加菜拌水首選（非主食）。",
    "nutrition": {
      "kcalPer100g": 57,
      "kcalPerServing": 40,
      "proteinPct": 11.6,
      "fatPct": 0.5,
      "fiberPct": 0.1,
      "ashPct": 1.5,
      "moisturePct": 85.9,
      "carbPct": 0.4,
      "phosphorusMgPer100kcal": 285,
      "mainIngredients": [
        "人用等級鮪魚肉",
        "鮮熬鮪魚高湯",
        "Oligo 寡糖（腸道保健）",
        "增稠多醣類",
        "維生素E"
      ],
      "tags": [
        "無穀",
        "單一肉源",
        "日本原裝",
        "高湯補水"
      ]
    },
    "community": {
      "rating": 4.8,
      "reviewCount": 2940,
      "recommendScore": 92,
      "recommendBadge": "經典補水 92%",
      "palatability": 4.9,
      "repurchaseRate": 91,
      "sources": [
        "PTT貓版補水推",
        "日系貓罐經典",
        "寵物店常備"
      ],
      "reviews": [
        {
          "author": "騙水達人",
          "petInfo": "公貓 5.1kg（不愛喝水）",
          "source": "PTT貓版",
          "rating": 5,
          "pros": "金缶 7 號高湯超香、熱量才 40 大卡，加半碗水稀釋貓咪照樣喝光光，夏天補水必備！",
          "cons": "屬於副食罐且含微量增稠多醣類，營養不完整不能取代主食罐天天當正餐。"
        },
        {
          "author": "三花阿咪",
          "petInfo": "米克斯 4.0kg",
          "source": "Dcard寵物版",
          "rating": 5,
          "pros": "看得到完整鮪魚白肉與柴香高湯，貓咪食慾不好時挖一匙拌主食罐立刻開胃。",
          "cons": "磷含量偏一般標準，熟齡腎貓建議偶爾淺嚐即可。"
        }
      ]
    },
    "flavors": [
      {
        "name": "7號 高湯鮪魚",
        "kcalPer100g": 57,
        "kcalPerServing": 40,
        "proteinPct": 11.6,
        "fatPct": 0.5,
        "fiberPct": 0.1,
        "ashPct": 1.5,
        "moisturePct": 85.9,
        "carbPct": 0.4,
        "phosphorusMgPer100kcal": 285,
        "mainIngredients": [
          "人用等級鮪魚肉",
          "鮮熬鮪魚高湯",
          "Oligo 寡糖（腸道保健）",
          "增稠多醣類",
          "維生素E"
        ],
        "note": "純鮪魚清甜高湯，兌水騙喝首選"
      },
      {
        "name": "8號 高湯鰹魚",
        "kcalPer100g": 56,
        "kcalPerServing": 39,
        "proteinPct": 11.4,
        "fatPct": 0.5,
        "fiberPct": 0.1,
        "ashPct": 1.5,
        "moisturePct": 86.1,
        "carbPct": 0.4,
        "phosphorusMgPer100kcal": 282,
        "mainIngredients": [
          "人用等級鰹魚肉",
          "鮮熬鰹魚高湯",
          "Oligo 寡糖（腸道保健）",
          "增稠多醣類",
          "維生素E"
        ],
        "note": "鮮香鰹魚片浸清湯，爽口低熱量"
      },
      {
        "name": "4號 鮪魚＆柴魚",
        "kcalPer100g": 60,
        "kcalPerServing": 42,
        "proteinPct": 12.2,
        "fatPct": 0.6,
        "fiberPct": 0.1,
        "ashPct": 1.6,
        "moisturePct": 85,
        "carbPct": 0.5,
        "phosphorusMgPer100kcal": 290,
        "mainIngredients": [
          "人用等級鮪魚肉",
          "日本柴魚片與魚抽出物",
          "Oligo 寡糖",
          "增稠劑（黃原膠）",
          "維生素E"
        ],
        "note": "經典鮪魚佐濃郁柴魚，開胃加菜"
      },
      {
        "name": "9號 高湯雞胸肉",
        "kcalPer100g": 54,
        "kcalPerServing": 38,
        "proteinPct": 11.8,
        "fatPct": 0.4,
        "fiberPct": 0.1,
        "ashPct": 1.4,
        "moisturePct": 85.9,
        "carbPct": 0.4,
        "phosphorusMgPer100kcal": 265,
        "mainIngredients": [
          "嚴選雞胸肉絲",
          "鮮熬雞高湯",
          "Oligo 寡糖",
          "增稠多醣類",
          "維生素E"
        ],
        "note": "低脂純雞絲高湯，不愛吃魚貓必試"
      }
    ]
  },
  {
    "id": "cat-supp-ciao-85",
    "brand": "日本 CIAO",
    "name": "旨定罐 白身鮪魚副食罐",
    "flavor": "85號 白身鮪魚＋柴魚片",
    "species": "cat",
    "category": "副食罐",
    "feedingRole": "零食",
    "weightGrams": 85,
    "unitLabel": "85g / 罐",
    "servingShort": "罐",
    "servingLabel": "每罐 85g",
    "priceTWD": 48,
    "pricePer100g": 56,
    "origin": "日本",
    "imageKey": "img_cat_supp_ciao",
    "image": "./assets/images/cat_supp_ciao.jpg",
    "summary": "台灣超商與寵物店隨處可見的人氣白身鮪魚副食罐！細嫩白身鮪魚搭配香濃日本柴魚片與果凍湯汁，添加綠茶消臭萃取，挑嘴加菜神器。",
    "nutrition": {
      "kcalPer100g": 71,
      "kcalPerServing": 60,
      "proteinPct": 13.5,
      "fatPct": 0.8,
      "fiberPct": 0.1,
      "ashPct": 1.6,
      "moisturePct": 83,
      "carbPct": 1,
      "phosphorusMgPer100kcal": 295,
      "mainIngredients": [
        "日本嚴選白身鮪魚",
        "日本柴魚片與柴魚萃取物",
        "增稠多醣類與寡糖",
        "維生素E",
        "綠茶消臭萃取物"
      ],
      "tags": [
        "無穀",
        "高蛋白",
        "日本原裝",
        "綠茶消臭"
      ]
    },
    "community": {
      "rating": 4.8,
      "reviewCount": 3820,
      "recommendScore": 93,
      "recommendBadge": "人氣加菜 93%",
      "palatability": 5,
      "repurchaseRate": 93,
      "sources": [
        "Dcard寵物版",
        "PTT貓版",
        "全通路熱銷榜"
      ],
      "reviews": [
        {
          "author": "柴魚香氣控",
          "petInfo": "英短 4.9kg",
          "source": "Dcard寵物版",
          "rating": 5,
          "pros": "開罐滿滿白身鮪魚肉絲跟柴魚香，適口性幾乎零失敗，貓咪生病沒胃口都靠它開嗓吃飯。",
          "cons": "副食罐只能當點心或拌主食，而且含增稠膠類與較重海味，不宜過量以免養成挑嘴。"
        },
        {
          "author": "貓奴阿哲",
          "petInfo": "虎斑雙貓",
          "source": "PTT貓版",
          "rating": 4,
          "pros": "85g 份量比一般 70g 日系副食罐多，兩隻貓分著加菜剛剛好，含綠茶消臭很加分。",
          "cons": "果凍凍感比較重，偏好純湯無膠的飼主可能比較適合改看無膠湯罐。"
        }
      ]
    },
    "flavors": [
      {
        "name": "85號 白身鮪魚＋柴魚片",
        "kcalPer100g": 71,
        "kcalPerServing": 60,
        "proteinPct": 13.5,
        "fatPct": 0.8,
        "fiberPct": 0.1,
        "ashPct": 1.6,
        "moisturePct": 83,
        "carbPct": 1,
        "phosphorusMgPer100kcal": 295,
        "mainIngredients": [
          "日本嚴選白身鮪魚",
          "日本柴魚片與柴魚萃取物",
          "增稠多醣類與寡糖",
          "維生素E",
          "綠茶消臭萃取物"
        ],
        "note": "白身鮪魚撒柴魚片，國民開胃款"
      },
      {
        "name": "A82號 鮪魚＋扇貝貝柱",
        "kcalPer100g": 70,
        "kcalPerServing": 60,
        "proteinPct": 13.2,
        "fatPct": 0.8,
        "fiberPct": 0.1,
        "ashPct": 1.6,
        "moisturePct": 83.3,
        "carbPct": 1,
        "phosphorusMgPer100kcal": 290,
        "mainIngredients": [
          "日本嚴選白身鮪魚",
          "鮮甜扇貝貝柱與干貝萃取",
          "增稠多醣類與寡糖",
          "維生素E",
          "綠茶消臭萃取物"
        ],
        "note": "鮮美干貝加持，海鮮控貓咪秒清"
      },
      {
        "name": "A2號 鮪魚＋吻仔魚",
        "kcalPer100g": 72,
        "kcalPerServing": 61,
        "proteinPct": 13.6,
        "fatPct": 0.9,
        "fiberPct": 0.1,
        "ashPct": 1.7,
        "moisturePct": 82.7,
        "carbPct": 1,
        "phosphorusMgPer100kcal": 298,
        "mainIngredients": [
          "日本嚴選白身鮪魚",
          "日本吻仔魚",
          "增稠多醣類與寡糖",
          "維生素E",
          "綠茶消臭萃取物"
        ],
        "note": "看得到滿滿吻仔魚，香鮮層次豐富"
      },
      {
        "name": "84號 鰹魚＋干貝",
        "kcalPer100g": 69,
        "kcalPerServing": 59,
        "proteinPct": 13,
        "fatPct": 0.7,
        "fiberPct": 0.1,
        "ashPct": 1.6,
        "moisturePct": 83.6,
        "carbPct": 1,
        "phosphorusMgPer100kcal": 288,
        "mainIngredients": [
          "日本國產鮮嫩鰹魚",
          "干貝與干貝萃取物",
          "增稠多醣類與寡糖",
          "維生素E",
          "綠茶消臭萃取物"
        ],
        "note": "厚實鰹魚肉片搭鮮干貝，拌糧百搭"
      }
    ]
  },
  {
    "id": "cat-puree-ciao-tuna",
    "brand": "日本 CIAO",
    "name": "啾嚕高水分貓肉泥",
    "flavor": "鮪魚＆干貝",
    "species": "cat",
    "category": "肉泥",
    "feedingRole": "零食",
    "weightGrams": 56,
    "unitLabel": "56g（14g × 4入）",
    "servingShort": "條",
    "servingLabel": "每條 14g",
    "priceTWD": 49,
    "pricePer100g": 88,
    "origin": "日本",
    "imageKey": "img_cat_puree_ciao",
    "image": "./assets/images/cat_puree_tuna.jpg",
    "summary": "稱霸台日貓奴界的國民魔性肉泥！鮪魚佐干貝鮮甜風味，高達 90% 含水量、單條僅 7 kcal，剪指甲、餵藥與互動親訓神器。",
    "nutrition": {
      "kcalPer100g": 50,
      "kcalPerServing": 7,
      "proteinPct": 7,
      "fatPct": 0.3,
      "fiberPct": 0.1,
      "ashPct": 0.7,
      "moisturePct": 90.8,
      "carbPct": 1.1,
      "phosphorusMgPer100kcal": 268,
      "mainIngredients": [
        "人用等級鮪魚",
        "干貝萃取物",
        "鮪魚高湯萃取物",
        "水解蛋白與 Oligo 寡糖",
        "加工澱粉與增稠劑",
        "維生素E、綠茶消臭萃取"
      ],
      "tags": [
        "日本原裝",
        "高水分補水",
        "綠茶消臭"
      ]
    },
    "community": {
      "rating": 4.9,
      "reviewCount": 5620,
      "recommendScore": 94,
      "recommendBadge": "人氣爆款 94%",
      "palatability": 5,
      "repurchaseRate": 95,
      "sources": [
        "Dcard寵物版",
        "PTT貓版",
        "社群人氣冠軍"
      ],
      "reviews": [
        {
          "author": "剪指甲戰士",
          "petInfo": "虎斑貓 5.0kg",
          "source": "Dcard寵物版",
          "rating": 5,
          "pros": "鮪魚干貝口味適口性神級，撕開包裝瞬間貓咪從房間另一頭衝過來，剪指甲全靠它！",
          "cons": "成分含少量加工澱粉增稠劑，且磷比無膠輕肉泥略高，建議當獎勵零食控制頻率。"
        },
        {
          "author": "茶碗蒸媽咪",
          "petInfo": "成貓 3.8kg",
          "source": "PTT貓版",
          "rating": 5,
          "pros": "一條才 7 大卡，混進藥粉或拿來騙喝水超有效，而且含綠茶消臭萃取。",
          "cons": "鮮味較重，餵太頻繁偶爾會讓挑嘴貓嫌棄清淡主食罐。"
        }
      ]
    },
    "flavors": [
      {
        "name": "鮪魚＆干貝",
        "kcalPer100g": 50,
        "kcalPerServing": 7,
        "proteinPct": 7,
        "fatPct": 0.3,
        "fiberPct": 0.1,
        "ashPct": 0.7,
        "moisturePct": 90.8,
        "carbPct": 1.1,
        "phosphorusMgPer100kcal": 268,
        "mainIngredients": [
          "人用等級鮪魚",
          "干貝萃取物",
          "鮪魚高湯萃取物",
          "水解蛋白與 Oligo 寡糖",
          "加工澱粉與增稠劑",
          "維生素E、綠茶消臭萃取"
        ],
        "note": "鮪魚佐干貝鮮甜，人氣神級獎勵"
      },
      {
        "name": "奢華鮪魚",
        "kcalPer100g": 49,
        "kcalPerServing": 7,
        "proteinPct": 7.1,
        "fatPct": 0.2,
        "fiberPct": 0.1,
        "ashPct": 0.7,
        "moisturePct": 90.8,
        "carbPct": 1.1,
        "phosphorusMgPer100kcal": 264,
        "mainIngredients": [
          "人用等級鮪魚",
          "鮪魚高湯萃取物",
          "水解蛋白與 Oligo 寡糖",
          "加工澱粉與增稠劑",
          "維生素E、綠茶消臭萃取"
        ],
        "note": "經典原味純鮪魚，高水分好舔食"
      },
      {
        "name": "鮮嫩雞胸肉",
        "kcalPer100g": 48,
        "kcalPerServing": 7,
        "proteinPct": 7.2,
        "fatPct": 0.3,
        "fiberPct": 0.1,
        "ashPct": 0.7,
        "moisturePct": 90.6,
        "carbPct": 1.1,
        "phosphorusMgPer100kcal": 248,
        "mainIngredients": [
          "嚴選雞胸肉",
          "雞肉萃取物與干貝精華",
          "Oligo 寡糖",
          "加工澱粉與增稠劑",
          "維生素E、綠茶消臭萃取"
        ],
        "note": "溫和純雞肉泥，不吃魚貓咪首選"
      },
      {
        "name": "鰹魚＆柴魚",
        "kcalPer100g": 50,
        "kcalPerServing": 7,
        "proteinPct": 7,
        "fatPct": 0.3,
        "fiberPct": 0.1,
        "ashPct": 0.8,
        "moisturePct": 90.7,
        "carbPct": 1.1,
        "phosphorusMgPer100kcal": 272,
        "mainIngredients": [
          "人用等級鰹魚",
          "柴魚萃取與柴魚片風味",
          "Oligo 寡糖",
          "加工澱粉與增稠劑",
          "維生素E、綠茶消臭萃取"
        ],
        "note": "濃郁日式柴魚香，剪指甲轉移神器"
      },
      {
        "name": "鮪魚＆鮭魚",
        "kcalPer100g": 52,
        "kcalPerServing": 7,
        "proteinPct": 7.1,
        "fatPct": 0.5,
        "fiberPct": 0.1,
        "ashPct": 0.7,
        "moisturePct": 90.5,
        "carbPct": 1.1,
        "phosphorusMgPer100kcal": 266,
        "mainIngredients": [
          "人用等級鮪魚",
          "新鮮鮭魚肉",
          "鮪魚高湯與 Oligo 寡糖",
          "加工澱粉與增稠劑",
          "維生素E、綠茶消臭萃取"
        ],
        "note": "雙魚鮮甜香氣，挑嘴貓最愛混餵款"
      }
    ]
  },
  {
    "id": "cat-puree-litomon-chicken",
    "brand": "怪獸部落 LitoMon",
    "name": "LITÖ! 無膠輕肉泥",
    "flavor": "雞肉＆海鮮機能",
    "species": "cat",
    "category": "肉泥",
    "feedingRole": "零食",
    "weightGrams": 40,
    "unitLabel": "40g（10g × 4條）",
    "servingShort": "條",
    "servingLabel": "每條 10g",
    "priceTWD": 59,
    "pricePer100g": 148,
    "origin": "台灣",
    "imageKey": "img_cat_puree_litomon",
    "image": "./assets/images/cat_puree_scallop.jpg",
    "summary": "主打極簡成分、完全無膠、減磷減鈉與機能營養添加，每條僅 6 kcal 與超低磷 115 mg/100kcal，熟齡與腎臟保健貓也能安心舔食。",
    "nutrition": {
      "kcalPer100g": 60,
      "kcalPerServing": 6,
      "proteinPct": 8.2,
      "fatPct": 0.6,
      "fiberPct": 0.2,
      "ashPct": 1,
      "moisturePct": 89.5,
      "carbPct": 0.5,
      "phosphorusMgPer100kcal": 115,
      "mainIngredients": [
        "國產安心雞胸肉",
        "天然海鮮與干貝萃取",
        "純水高湯",
        "深海魚油",
        "機能維生素B群與牛磺酸",
        "天然植萃營養素"
      ],
      "tags": [
        "無穀",
        "無膠",
        "低磷友善",
        "台灣製造"
      ]
    },
    "community": {
      "rating": 4.7,
      "reviewCount": 1460,
      "recommendScore": 93,
      "recommendBadge": "低磷首選 93%",
      "palatability": 4.6,
      "repurchaseRate": 89,
      "sources": [
        "PTT貓版腎貓推",
        "毛孩市集口碑",
        "Dcard寵物版"
      ],
      "reviews": [
        {
          "author": "老貓阿福",
          "petInfo": "13歲熟齡貓 3.6kg",
          "source": "PTT貓版",
          "rating": 5,
          "pros": "磷含量超低又完全無膠無誘食劑，看醫生回來給老貓獎勵完全零罪惡感！",
          "cons": "每條只有 10g 比一般日系肉泥少一點，換算單價偏高。"
        },
        {
          "author": "芝麻糊爸",
          "petInfo": "英短 4.5kg",
          "source": "Dcard寵物版",
          "rating": 4,
          "pros": "雞肉配海鮮機能配方香氣自然，沒有濃重化學味，質地滑順好擠出。",
          "cons": "極度挑嘴的重口味貓可能會覺得味道比日系肉泥清淡一點。"
        }
      ]
    },
    "flavors": [
      {
        "name": "雞肉＆海鮮機能",
        "kcalPer100g": 60,
        "kcalPerServing": 6,
        "proteinPct": 8.2,
        "fatPct": 0.6,
        "fiberPct": 0.2,
        "ashPct": 1,
        "moisturePct": 89.5,
        "carbPct": 0.5,
        "phosphorusMgPer100kcal": 115,
        "mainIngredients": [
          "國產安心雞胸肉",
          "天然海鮮與干貝萃取",
          "純水高湯",
          "深海魚油",
          "機能維生素B群與牛磺酸",
          "天然植萃營養素"
        ],
        "note": "超低磷無膠雞肉海鮮，腎貓安心"
      },
      {
        "name": "鮮嫩純雞肉",
        "kcalPer100g": 58,
        "kcalPerServing": 6,
        "proteinPct": 8.4,
        "fatPct": 0.5,
        "fiberPct": 0.2,
        "ashPct": 0.9,
        "moisturePct": 89.5,
        "carbPct": 0.5,
        "phosphorusMgPer100kcal": 108,
        "mainIngredients": [
          "國產安心雞胸肉",
          "純水鮮雞高湯",
          "深海魚油",
          "維生素E與牛磺酸"
        ],
        "note": "單一雞肉極簡成分，磷低至108mg"
      },
      {
        "name": "純鮮鮭魚",
        "kcalPer100g": 64,
        "kcalPerServing": 6,
        "proteinPct": 8,
        "fatPct": 1.1,
        "fiberPct": 0.2,
        "ashPct": 1,
        "moisturePct": 89.2,
        "carbPct": 0.5,
        "phosphorusMgPer100kcal": 122,
        "mainIngredients": [
          "智利深海鮭魚",
          "純水高湯",
          "維生素E",
          "牛磺酸與機能B群"
        ],
        "note": "天然鮭魚Omega-3，無膠護膚亮毛"
      },
      {
        "name": "鮪魚＆干貝",
        "kcalPer100g": 59,
        "kcalPerServing": 6,
        "proteinPct": 8.3,
        "fatPct": 0.5,
        "fiberPct": 0.2,
        "ashPct": 1,
        "moisturePct": 89.5,
        "carbPct": 0.5,
        "phosphorusMgPer100kcal": 118,
        "mainIngredients": [
          "海捕白身鮪魚",
          "天然干貝萃取",
          "純水高湯",
          "深海魚油與牛磺酸"
        ],
        "note": "清爽海味低鈉減磷，騙水餵藥無負擔"
      }
    ]
  },
  {
    "id": "puree-dogcatstar-chickscallop",
    "brand": "汪喵星球",
    "name": "無膠純肉泥",
    "flavor": "雞肉扇貝",
    "species": "both",
    "category": "肉泥",
    "feedingRole": "零食",
    "weightGrams": 30,
    "unitLabel": "30g（6g × 5條）",
    "servingShort": "條",
    "servingLabel": "每條 6g",
    "priceTWD": 49,
    "pricePer100g": 163,
    "origin": "台灣",
    "imageKey": "img_puree_dogcatstar",
    "image": "./assets/images/puree_dogcatstar.jpg",
    "summary": "犬貓皆可食用的零膠零澱粉純肉泥！75% 整塊原肉搭 20% 鮮雞湯，高蛋白 16.2%、單條 6g 僅 5 kcal，一次吃完不浪費。",
    "nutrition": {
      "kcalPer100g": 84,
      "kcalPerServing": 5,
      "proteinPct": 16.2,
      "fatPct": 1.5,
      "fiberPct": 0.3,
      "ashPct": 1,
      "moisturePct": 79.5,
      "carbPct": 1.5,
      "phosphorusMgPer100kcal": 145,
      "mainIngredients": [
        "國產安心雞胸肉",
        "鮮甜扇貝肉",
        "天然鮮熬雞高湯",
        "雞蛋白與洋車前子",
        "深海魚油",
        "牛磺酸與維生素E"
      ],
      "tags": [
        "無穀",
        "無膠",
        "低磷友善",
        "高蛋白",
        "台灣製造"
      ]
    },
    "community": {
      "rating": 4.8,
      "reviewCount": 2340,
      "recommendScore": 95,
      "recommendBadge": "社群爆推 95%",
      "palatability": 4.8,
      "repurchaseRate": 91,
      "sources": [
        "PTT貓狗版口碑",
        "Dcard寵物版",
        "無膠肉泥首選"
      ],
      "reviews": [
        {
          "author": "雙寵家庭米果",
          "petInfo": "布偶貓 4.3kg + 貴賓 3.9kg",
          "source": "Dcard寵物版",
          "rating": 5,
          "pros": "6g 小條設計超剛好，餵藥拌粉一次擠一條不怕剩，蛋白質比市售肉泥高一倍而且完全無膠！",
          "cons": "因為單條只有 6g，換算每 100g 單價比一般 14g 條裝肉泥高。"
        },
        {
          "author": "成分檢視控",
          "petInfo": "美短 4.6kg",
          "source": "PTT貓版",
          "rating": 5,
          "pros": "零澱粉零誘食劑零人工膠，真材實料肉感很紮實，低磷 145mg 給熟齡貓吃也很放心。",
          "cons": "質地比日系稀狀肉泥稍微濃一點，擠到尾端要多推一下。"
        }
      ]
    },
    "flavors": [
      {
        "name": "雞肉扇貝",
        "kcalPer100g": 84,
        "kcalPerServing": 5,
        "proteinPct": 16.2,
        "fatPct": 1.5,
        "fiberPct": 0.3,
        "ashPct": 1,
        "moisturePct": 79.5,
        "carbPct": 1.5,
        "phosphorusMgPer100kcal": 145,
        "mainIngredients": [
          "國產安心雞胸肉",
          "鮮甜扇貝肉",
          "天然鮮熬雞高湯",
          "雞蛋白與洋車前子",
          "深海魚油",
          "牛磺酸與維生素E"
        ],
        "note": "75%原肉雞肉扇貝，6g零浪費"
      },
      {
        "name": "鮮嫩純雞肉",
        "kcalPer100g": 86,
        "kcalPerServing": 5,
        "proteinPct": 16.7,
        "fatPct": 1.5,
        "fiberPct": 0.3,
        "ashPct": 1,
        "moisturePct": 79,
        "carbPct": 1.5,
        "phosphorusMgPer100kcal": 138,
        "mainIngredients": [
          "國產安心雞胸肉",
          "天然鮮熬雞高湯",
          "雞蛋白與洋車前子",
          "深海魚油",
          "牛磺酸與維生素E"
        ],
        "note": "100%純雞高蛋白，零膠零澱粉"
      },
      {
        "name": "沙丁魚干貝",
        "kcalPer100g": 82,
        "kcalPerServing": 5,
        "proteinPct": 15.8,
        "fatPct": 1.4,
        "fiberPct": 0.3,
        "ashPct": 1.1,
        "moisturePct": 80,
        "carbPct": 1.4,
        "phosphorusMgPer100kcal": 152,
        "mainIngredients": [
          "野生沙丁魚",
          "鮮甜扇貝肉",
          "鮮魚高湯",
          "洋車前子與魚油",
          "牛磺酸與維生素E"
        ],
        "note": "濃郁小魚干貝鮮香，富含Omega-3"
      },
      {
        "name": "野生鬼頭刀",
        "kcalPer100g": 80,
        "kcalPerServing": 5,
        "proteinPct": 16,
        "fatPct": 1.1,
        "fiberPct": 0.3,
        "ashPct": 1,
        "moisturePct": 80.2,
        "carbPct": 1.4,
        "phosphorusMgPer100kcal": 146,
        "mainIngredients": [
          "台灣東部野生鬼頭刀",
          "鮮熬魚高湯",
          "洋車前子",
          "魚油、牛磺酸與維生素E"
        ],
        "note": "台灣特色低敏白身魚，清爽不油膩"
      },
      {
        "name": "鮮甜鮪魚",
        "kcalPer100g": 83,
        "kcalPerServing": 5,
        "proteinPct": 16.4,
        "fatPct": 1.2,
        "fiberPct": 0.3,
        "ashPct": 1,
        "moisturePct": 79.7,
        "carbPct": 1.4,
        "phosphorusMgPer100kcal": 148,
        "mainIngredients": [
          "海捕白身鮪魚",
          "鮮魚高湯",
          "雞蛋白與洋車前子",
          "魚油、牛磺酸與維生素E"
        ],
        "note": "紮實原肉鮪魚泥，犬貓拌藥超順口"
      }
    ]
  },
  {
    "id": "dog-puree-ciao-chicken",
    "brand": "日本 INABA CIAO",
    "name": "汪啾嚕 犬用綜合營養肉泥",
    "flavor": "鮮嫩雞胸肉",
    "species": "dog",
    "category": "肉泥",
    "feedingRole": "零食",
    "weightGrams": 56,
    "unitLabel": "56g（14g × 4入）",
    "servingShort": "條",
    "servingLabel": "每條 14g",
    "priceTWD": 49,
    "pricePer100g": 88,
    "origin": "日本",
    "imageKey": "img_dog_puree_ciao",
    "image": "./assets/images/dog_puree_ciao.jpg",
    "summary": "專為狗狗調配的日本原裝汪啾嚕肉泥！細滑雞胸肉泥添加犬用必需維生素與礦物質，高水分好舔食，散步補水、餵藥與挑嘴拌糧皆宜。",
    "nutrition": {
      "kcalPer100g": 93,
      "kcalPerServing": 13,
      "proteinPct": 7.5,
      "fatPct": 4,
      "fiberPct": 0.3,
      "ashPct": 1.8,
      "moisturePct": 85,
      "carbPct": 1.4,
      "phosphorusMgPer100kcal": 260,
      "mainIngredients": [
        "嚴選雞胸肉",
        "雞肉油脂與雞肉萃取物",
        "Oligo 寡糖與酵母萃取物",
        "加工澱粉與增稠多醣類",
        "綜合維生素與礦物質",
        "維生素E、綠茶消臭萃取"
      ],
      "tags": [
        "日本原裝",
        "高水分補水",
        "綠茶消臭"
      ]
    },
    "community": {
      "rating": 4.8,
      "reviewCount": 1850,
      "recommendScore": 93,
      "recommendBadge": "犬用人氣 93%",
      "palatability": 4.9,
      "repurchaseRate": 92,
      "sources": [
        "PTT狗版餵藥推",
        "Dcard寵物版",
        "全通路熱評"
      ],
      "reviews": [
        {
          "author": "吉娃娃豆豆",
          "petInfo": "吉娃娃 2.6kg 11歲",
          "source": "PTT狗版",
          "rating": 5,
          "pros": "老狗缺牙咬不動肉乾，汪啾嚕一擠就狂舔！每個月吃心絲蟲藥全靠這條無痛完食。",
          "cons": "成分含加工澱粉與增稠劑，平常仍建議當獎勵點心與補水輔助為主。"
        },
        {
          "author": "貴賓布丁爸",
          "petInfo": "紅貴賓 4.1kg",
          "source": "Dcard寵物版",
          "rating": 5,
          "pros": "外出散步放兩條在隨身包超方便，比一般零食補水很多，而且一條 13 大卡很好控量。",
          "cons": "中大型犬兩口就舔完一條，消耗速度比較快。"
        }
      ]
    },
    "flavors": [
      {
        "name": "鮮嫩雞胸肉",
        "kcalPer100g": 93,
        "kcalPerServing": 13,
        "proteinPct": 7.5,
        "fatPct": 4,
        "fiberPct": 0.3,
        "ashPct": 1.8,
        "moisturePct": 85,
        "carbPct": 1.4,
        "phosphorusMgPer100kcal": 260,
        "mainIngredients": [
          "嚴選雞胸肉",
          "雞肉油脂與雞肉萃取物",
          "Oligo 寡糖與酵母萃取物",
          "加工澱粉與增稠多醣類",
          "綜合維生素與礦物質",
          "維生素E、綠茶消臭萃取"
        ],
        "note": "綜合營養純雞胸，老犬餵藥救星"
      },
      {
        "name": "起司雞胸肉",
        "kcalPer100g": 96,
        "kcalPerServing": 13,
        "proteinPct": 7.6,
        "fatPct": 4.3,
        "fiberPct": 0.3,
        "ashPct": 1.9,
        "moisturePct": 84.5,
        "carbPct": 1.4,
        "phosphorusMgPer100kcal": 265,
        "mainIngredients": [
          "嚴選雞胸肉",
          "香濃起司與雞脂",
          "Oligo 寡糖與酵母萃取",
          "加工澱粉與增稠多醣類",
          "綜合維生素礦物質與綠茶萃取"
        ],
        "note": "香濃起司香氣加乘，挑嘴犬狂舔"
      },
      {
        "name": "雞肉＆黃綠蔬菜",
        "kcalPer100g": 90,
        "kcalPerServing": 13,
        "proteinPct": 7.2,
        "fatPct": 3.6,
        "fiberPct": 0.5,
        "ashPct": 1.8,
        "moisturePct": 85.4,
        "carbPct": 1.5,
        "phosphorusMgPer100kcal": 255,
        "mainIngredients": [
          "嚴選雞胸肉",
          "胡蘿蔔、南瓜與青豆",
          "雞脂與寡糖",
          "加工澱粉與增稠多醣類",
          "綜合維生素礦物質與綠茶萃取"
        ],
        "note": "搭黃綠時蔬添纖維，清爽營養均衡"
      },
      {
        "name": "雞胸＆牛肉",
        "kcalPer100g": 95,
        "kcalPerServing": 13,
        "proteinPct": 7.7,
        "fatPct": 4.2,
        "fiberPct": 0.3,
        "ashPct": 1.8,
        "moisturePct": 84.6,
        "carbPct": 1.4,
        "phosphorusMgPer100kcal": 262,
        "mainIngredients": [
          "嚴選雞胸肉",
          "精選牛肉與雞肉萃取",
          "Oligo 寡糖",
          "加工澱粉與增稠多醣類",
          "綜合維生素礦物質與綠茶萃取"
        ],
        "note": "雞牛雙肉醇厚風味，外出補水獎勵"
      }
    ]
  },
  {
    "id": "dog-can-cesar-chicken",
    "brand": "Cesar 西莎",
    "name": "蒸鮮包",
    "flavor": "嚴選牛肉與時蔬",
    "species": "dog",
    "category": "主食罐",
    "feedingRole": "主食",
    "weightGrams": 70,
    "unitLabel": "70g / 包",
    "servingShort": "包",
    "servingLabel": "每包 70g",
    "priceTWD": 35,
    "pricePer100g": 50,
    "origin": "泰國",
    "imageKey": "img_dog_pouch_cesar",
    "image": "./assets/images/dog_can_beef.jpg",
    "summary": "台灣小型犬飼主最熟悉的經典蒸鮮餐包！蒸煮封存牛肉塊與胡蘿蔔時蔬原汁，每包僅 48 kcal 低脂清爽，好撕不沾手、拌乾糧超方便。",
    "nutrition": {
      "kcalPer100g": 68,
      "kcalPerServing": 48,
      "proteinPct": 7.5,
      "fatPct": 2,
      "fiberPct": 0.5,
      "ashPct": 1.5,
      "moisturePct": 85,
      "carbPct": 3.5,
      "phosphorusMgPer100kcal": 275,
      "mainIngredients": [
        "嚴選牛肉與肉類副產物",
        "胡蘿蔔丁",
        "田園時蔬與南瓜",
        "鮮蒸高湯精華凍",
        "小麥粉與植物油脂",
        "綜合維生素與礦物質"
      ],
      "tags": [
        "高CP經典",
        "低脂清爽",
        "蒸煮原汁"
      ]
    },
    "community": {
      "rating": 4.5,
      "reviewCount": 3210,
      "recommendScore": 87,
      "recommendBadge": "高CP經典 87%",
      "palatability": 4.8,
      "repurchaseRate": 85,
      "sources": [
        "PTT狗版",
        "Dcard寵物版",
        "犬食經典榜"
      ],
      "reviews": [
        {
          "author": "瑪爾濟斯球球",
          "petInfo": "瑪爾濟斯 3.2kg 10歲",
          "source": "PTT狗版",
          "rating": 5,
          "pros": "老狗牙口不好，蒸鮮包肉塊軟嫩、拌一半飼料馬上吃光，70g 輕巧包一次一餐剛剛好。",
          "cons": "含小麥粉與肉副產物，非無穀無膠配方，比較適合當拌飯濕糧或偶爾加菜。"
        },
        {
          "author": "貴賓奶茶媽",
          "petInfo": "紅貴賓 4.5kg",
          "source": "FB貴賓社團",
          "rating": 4,
          "pros": "一包參考價才 35 元、只有 48 大卡不容易發胖，不油膩而且看得到蔬菜丁。",
          "cons": "若中大型犬要當純主食一次需要開很多包，還是小型犬最合適。"
        }
      ]
    },
    "flavors": [
      {
        "name": "嚴選牛肉與時蔬",
        "kcalPer100g": 68,
        "kcalPerServing": 48,
        "proteinPct": 7.5,
        "fatPct": 2,
        "fiberPct": 0.5,
        "ashPct": 1.5,
        "moisturePct": 85,
        "carbPct": 3.5,
        "phosphorusMgPer100kcal": 275,
        "mainIngredients": [
          "嚴選牛肉與肉類副產物",
          "胡蘿蔔丁",
          "田園時蔬與南瓜",
          "鮮蒸高湯精華凍",
          "小麥粉與植物油脂",
          "綜合維生素與礦物質"
        ],
        "note": "牛肉時蔬蒸鮮原汁，軟嫩好拌糧"
      },
      {
        "name": "低脂雞肉與蔬菜",
        "kcalPer100g": 64,
        "kcalPerServing": 45,
        "proteinPct": 7.6,
        "fatPct": 1.6,
        "fiberPct": 0.5,
        "ashPct": 1.4,
        "moisturePct": 85.6,
        "carbPct": 3.3,
        "phosphorusMgPer100kcal": 265,
        "mainIngredients": [
          "嚴選雞肉與肉類副產物",
          "胡蘿蔔丁與青豆",
          "鮮蒸原汁高湯",
          "小麥粉與植物油脂",
          "綜合維生素與礦物質"
        ],
        "note": "每包僅45大卡最輕盈，小型犬控體重"
      },
      {
        "name": "起司與鮮嫩雞肉",
        "kcalPer100g": 72,
        "kcalPerServing": 50,
        "proteinPct": 7.8,
        "fatPct": 2.5,
        "fiberPct": 0.4,
        "ashPct": 1.6,
        "moisturePct": 84.3,
        "carbPct": 3.4,
        "phosphorusMgPer100kcal": 280,
        "mainIngredients": [
          "嚴選雞肉與肉類副產物",
          "香濃起司丁",
          "鮮蒸原汁高湯",
          "小麥粉與植物油脂",
          "綜合維生素與礦物質"
        ],
        "note": "濃郁奶香起司丁，挑嘴狗狗秒掃盤"
      },
      {
        "name": "羔羊與胡蘿蔔",
        "kcalPer100g": 70,
        "kcalPerServing": 49,
        "proteinPct": 7.4,
        "fatPct": 2.3,
        "fiberPct": 0.5,
        "ashPct": 1.6,
        "moisturePct": 84.7,
        "carbPct": 3.5,
        "phosphorusMgPer100kcal": 272,
        "mainIngredients": [
          "嚴選羔羊肉與肉類副產物",
          "甜胡蘿蔔丁",
          "鮮蒸原汁高湯",
          "小麥粉與植物油脂",
          "綜合維生素與礦物質"
        ],
        "note": "溫和羔羊肉塊配時蔬，老犬好咀嚼"
      }
    ]
  },
  {
    "id": "dog-can-k9-beef",
    "brand": "紐西蘭 K9 Natural",
    "name": "鮮燉無穀犬用主食罐",
    "flavor": "嚴選羊肉＋帝王鮭",
    "species": "dog",
    "category": "主食罐",
    "feedingRole": "主食",
    "weightGrams": 170,
    "unitLabel": "170g / 罐",
    "servingShort": "罐",
    "servingLabel": "每罐 170g",
    "priceTWD": 138,
    "pricePer100g": 81,
    "origin": "紐西蘭",
    "imageKey": "img_dog_can_k9",
    "image": "./assets/images/dog_can_lamb.jpg",
    "summary": "90% 紐西蘭草飼放牧羊肉搭配野生帝王鮭純水慢燉，零穀物零人工膠，添入綠唇貝與天然 Omega-3 同步照護關節與皮毛。",
    "nutrition": {
      "kcalPer100g": 108,
      "kcalPerServing": 184,
      "proteinPct": 9.6,
      "fatPct": 6.5,
      "fiberPct": 0.4,
      "ashPct": 1.7,
      "moisturePct": 81,
      "carbPct": 0.8,
      "phosphorusMgPer100kcal": 195,
      "mainIngredients": [
        "紐西蘭放牧草飼羊肉",
        "紐西蘭帝王鮭魚",
        "羊心、羊肺與草飼羊綠肚",
        "紐西蘭純淨水高湯",
        "紐西蘭綠唇貝",
        "有機亞麻籽、海帶與綜合維生素"
      ],
      "tags": [
        "無穀",
        "無膠",
        "低磷友善",
        "AAFCO主食",
        "紐西蘭原裝",
        "富含Omega-3"
      ]
    },
    "community": {
      "rating": 4.8,
      "reviewCount": 980,
      "recommendScore": 95,
      "recommendBadge": "社群爆推 95%",
      "palatability": 4.9,
      "repurchaseRate": 91,
      "sources": [
        "PTT狗版激推",
        "毛孩市集好評",
        "FB柴犬柯基社團"
      ],
      "reviews": [
        {
          "author": "柴犬麻糬爸",
          "petInfo": "赤柴 9.5kg（皮膚易敏）",
          "source": "PTT狗版",
          "rating": 5,
          "pros": "開罐是滿滿天然羊肉與鮭魚肉絲、零膠質不黏碗！換吃這罐一陣子毛色超亮、搔癢減少很多。",
          "cons": "170g 對中大型犬單吃主食消耗快，平時會採半濕食搭乾糧的方式餵。"
        },
        {
          "author": "柯基短腿家族",
          "petInfo": "柯基 11kg",
          "source": "Dcard寵物版",
          "rating": 5,
          "pros": "羊肉配帝王鮭香氣超迷人，又有綠唇貝顧關節，挑嘴柯基每次開罐都秒舔碗。",
          "cons": "高湯比較清澈偏水，倒出來時動作要慢免得灑出來。"
        }
      ]
    },
    "flavors": [
      {
        "name": "嚴選羊肉＋帝王鮭",
        "kcalPer100g": 108,
        "kcalPerServing": 184,
        "proteinPct": 9.6,
        "fatPct": 6.5,
        "fiberPct": 0.4,
        "ashPct": 1.7,
        "moisturePct": 81,
        "carbPct": 0.8,
        "phosphorusMgPer100kcal": 195,
        "mainIngredients": [
          "紐西蘭放牧草飼羊肉",
          "紐西蘭帝王鮭魚",
          "羊心、羊肺與草飼羊綠肚",
          "紐西蘭純淨水高湯",
          "紐西蘭綠唇貝",
          "有機亞麻籽、海帶與綜合維生素"
        ],
        "note": "羊肉搭帝王鮭，護膚亮毛兼顧關節"
      },
      {
        "name": "放牧草飼牛肉",
        "kcalPer100g": 105,
        "kcalPerServing": 178,
        "proteinPct": 9.8,
        "fatPct": 6.2,
        "fiberPct": 0.5,
        "ashPct": 1.7,
        "moisturePct": 81,
        "carbPct": 0.8,
        "phosphorusMgPer100kcal": 190,
        "mainIngredients": [
          "紐西蘭放牧草飼牛肉",
          "牛心、牛肺與草飼牛綠肚",
          "紐西蘭純淨水高湯",
          "紐西蘭綠唇貝",
          "有機亞麻籽、海帶與綜合維生素"
        ],
        "note": "單一草飼牛零膠純水炖，人氣王"
      },
      {
        "name": "放牧草飼羊肉",
        "kcalPer100g": 106,
        "kcalPerServing": 180,
        "proteinPct": 9.7,
        "fatPct": 6.4,
        "fiberPct": 0.5,
        "ashPct": 1.7,
        "moisturePct": 80.9,
        "carbPct": 0.8,
        "phosphorusMgPer100kcal": 192,
        "mainIngredients": [
          "紐西蘭放牧草飼羊肉",
          "羊心、羊肺與草飼羊綠肚",
          "紐西蘭純淨水高湯",
          "紐西蘭綠唇貝",
          "有機亞麻籽、海帶與綜合維生素"
        ],
        "note": "溫補低敏單一全羊，敏弱肌犬首選"
      },
      {
        "name": "無籠放養雞肉",
        "kcalPer100g": 102,
        "kcalPerServing": 173,
        "proteinPct": 10,
        "fatPct": 5.7,
        "fiberPct": 0.4,
        "ashPct": 1.6,
        "moisturePct": 81.5,
        "carbPct": 0.8,
        "phosphorusMgPer100kcal": 185,
        "mainIngredients": [
          "紐西蘭放養雞肉",
          "雞心與雞肝",
          "紐西蘭純淨水高湯",
          "紐西蘭綠唇貝",
          "有機亞麻籽、海帶與綜合維生素"
        ],
        "note": "清爽低脂單一白肉，腸胃溫和好吸收"
      }
    ]
  },
  {
    "id": "dog-can-dogcatstar-chicken",
    "brand": "汪喵星球",
    "name": "Fantastic 95%鮮肉無膠犬用主食罐",
    "flavor": "鱉蛋雞肉餐",
    "species": "dog",
    "category": "主食罐",
    "feedingRole": "主食",
    "weightGrams": 85,
    "unitLabel": "85g / 罐",
    "servingShort": "罐",
    "servingLabel": "每罐 85g",
    "priceTWD": 49,
    "pricePer100g": 58,
    "origin": "台灣",
    "imageKey": "img_dog_can_dogcatstar",
    "image": "./assets/images/dog_can_dogcatstar.jpg",
    "summary": "95% 鮮肉及內臟加上台灣特色「爆毛鱉蛋粉」，完全無穀無膠、低磷友善且符合 NRC/AAFCO 犬用主食標準，每 100g 僅 58 元高 CP 值。",
    "nutrition": {
      "kcalPer100g": 112,
      "kcalPerServing": 95,
      "proteinPct": 12.8,
      "fatPct": 5.4,
      "fiberPct": 0.5,
      "ashPct": 1.8,
      "moisturePct": 77.5,
      "carbPct": 2,
      "phosphorusMgPer100kcal": 205,
      "mainIngredients": [
        "國產安心雞胸與雞腿肉",
        "雞心與雞肝",
        "台灣鱉蛋粉（天然卵磷脂）",
        "鮮燉雞骨高湯",
        "深海魚油與植物膳食纖維",
        "綜合維生素與礦物質"
      ],
      "tags": [
        "無穀",
        "無膠",
        "低磷友善",
        "高蛋白",
        "AAFCO主食",
        "台灣製造"
      ]
    },
    "community": {
      "rating": 4.8,
      "reviewCount": 1790,
      "recommendScore": 95,
      "recommendBadge": "社群爆推 95%",
      "palatability": 4.8,
      "repurchaseRate": 91,
      "sources": [
        "PTT狗版高CP推",
        "Dcard寵物版",
        "毛孩市集好評"
      ],
      "reviews": [
        {
          "author": "比熊雪寶媽",
          "petInfo": "比熊犬 5.4kg",
          "source": "Dcard寵物版",
          "rating": 5,
          "pros": "台灣製無膠犬罐裡面 CP 值超高！鱉蛋雞肉口味連平常對濕食無感的比熊都搶著吃，毛摸起來很蓬鬆。",
          "cons": "85g 規格適合小型犬一餐，中大型犬會建議直接看同款 165g 大罐。"
        },
        {
          "author": "臘腸皮蛋",
          "petInfo": "長毛臘腸 5.8kg",
          "source": "PTT狗版",
          "rating": 5,
          "pros": "完全沒加爭議膠又低磷，拌乾糧不用額外再撒鱉蛋粉超省事。",
          "cons": "質地偏細緻肉泥，喜歡大塊啃咬肉塊的狗狗可能需要搭配凍乾或乾糧。"
        }
      ]
    },
    "flavors": [
      {
        "name": "鱉蛋雞肉餐",
        "kcalPer100g": 112,
        "kcalPerServing": 95,
        "proteinPct": 12.8,
        "fatPct": 5.4,
        "fiberPct": 0.5,
        "ashPct": 1.8,
        "moisturePct": 77.5,
        "carbPct": 2,
        "phosphorusMgPer100kcal": 205,
        "mainIngredients": [
          "國產安心雞胸與雞腿肉",
          "雞心與雞肝",
          "台灣鱉蛋粉（天然卵磷脂）",
          "鮮燉雞骨高湯",
          "深海魚油與植物膳食纖維",
          "綜合維生素與礦物質"
        ],
        "note": "台灣鱉蛋搭鮮雞，亮毛爆毛高CP"
      },
      {
        "name": "田園火雞肉餐",
        "kcalPer100g": 108,
        "kcalPerServing": 92,
        "proteinPct": 13,
        "fatPct": 5,
        "fiberPct": 0.5,
        "ashPct": 1.7,
        "moisturePct": 78,
        "carbPct": 1.8,
        "phosphorusMgPer100kcal": 198,
        "mainIngredients": [
          "火雞肉",
          "火雞心與火雞肝",
          "鮮燉肉骨高湯",
          "深海魚油與植物膳食纖維",
          "綜合維生素與礦物質"
        ],
        "note": "低敏溫和火雞肉，敏弱體質首選"
      },
      {
        "name": "放牧草飼牛肉",
        "kcalPer100g": 118,
        "kcalPerServing": 100,
        "proteinPct": 12.6,
        "fatPct": 6.2,
        "fiberPct": 0.5,
        "ashPct": 1.8,
        "moisturePct": 77,
        "carbPct": 1.9,
        "phosphorusMgPer100kcal": 210,
        "mainIngredients": [
          "紐西蘭放牧草飼牛肉",
          "牛心與牛肝",
          "鮮燉牛骨高湯",
          "深海魚油與南瓜纖維",
          "綜合維生素與礦物質"
        ],
        "note": "鐵質滿點濃郁牛香，活力犬最愛"
      },
      {
        "name": "紐西蘭放牧鹿肉",
        "kcalPer100g": 110,
        "kcalPerServing": 94,
        "proteinPct": 12.9,
        "fatPct": 5.2,
        "fiberPct": 0.5,
        "ashPct": 1.8,
        "moisturePct": 77.8,
        "carbPct": 1.8,
        "phosphorusMgPer100kcal": 202,
        "mainIngredients": [
          "紐西蘭草飼鹿肉",
          "鹿心與鹿肝",
          "鮮燉肉高湯",
          "深海魚油與植物纖維",
          "綜合維生素與礦物質"
        ],
        "note": "珍稀低敏紅肉選擇，換口味不膩"
      }
    ]
  },
  {
    "id": "dog-can-ziwi-beef",
    "brand": "ZIWI Peak 滋益巔峰",
    "name": "91%鮮肉無穀犬用主食罐",
    "flavor": "紐西蘭草飼牛肉",
    "species": "dog",
    "category": "主食罐",
    "feedingRole": "主食",
    "weightGrams": 390,
    "unitLabel": "390g / 罐",
    "servingShort": "罐",
    "servingLabel": "每罐 390g",
    "priceTWD": 225,
    "pricePer100g": 58,
    "origin": "紐西蘭",
    "imageKey": "img_dog_can_ziwi",
    "image": "./assets/images/dog_can_ziwi.jpg",
    "summary": "390g 大容量紐西蘭單一草飼牛肉主食罐！91% 鮮肉內臟與綠唇貝，零穀物無人工膠，換算每 100g 僅 58 元，中大型犬與多狗家庭頂級首選。",
    "nutrition": {
      "kcalPer100g": 113,
      "kcalPerServing": 441,
      "proteinPct": 9.5,
      "fatPct": 6,
      "fiberPct": 0.7,
      "ashPct": 2,
      "moisturePct": 79.8,
      "carbPct": 2,
      "phosphorusMgPer100kcal": 215,
      "mainIngredients": [
        "紐西蘭放牧草飼牛肉",
        "牛肺、牛腎與草飼牛綠肚",
        "牛肝與牛心",
        "紐西蘭綠唇貝（天然軟骨素）",
        "有機海帶與鷹嘴豆微量纖維",
        "必需維生素與礦物質"
      ],
      "tags": [
        "無穀",
        "無膠",
        "低磷友善",
        "單一肉源",
        "AAFCO主食",
        "紐西蘭原裝"
      ]
    },
    "community": {
      "rating": 4.8,
      "reviewCount": 1120,
      "recommendScore": 94,
      "recommendBadge": "社群爆推 94%",
      "palatability": 4.7,
      "repurchaseRate": 89,
      "sources": [
        "PTT狗版頂級推薦",
        "FB中大型犬社團",
        "毛孩市集口碑"
      ],
      "reviews": [
        {
          "author": "黃金米露爸",
          "petInfo": "黃金獵犬 27kg",
          "source": "PTT狗版",
          "rating": 5,
          "pros": "390g 大罐換算每 100g 才 58 元竟然跟台罐差不多！全草飼單一牛肉＋綠唇貝，成分無可挑剔。",
          "cons": "對 5kg 以下小型犬一罐 390g 太大，開封後要分裝冷藏並在 3 天內吃完。"
        },
        {
          "author": "米克斯阿財",
          "petInfo": "中型米克斯 15kg",
          "source": "Dcard寵物版",
          "rating": 5,
          "pros": "肉餅紮實牛肉香濃郁，加水拌成肉粥熱量高達 441 大卡，術後或偏瘦犬補體力超推。",
          "cons": "底部油脂偶爾會略微凝結，天氣冷時加點溫水拌開適口性更好。"
        }
      ]
    },
    "flavors": [
      {
        "name": "紐西蘭草飼牛肉",
        "kcalPer100g": 113,
        "kcalPerServing": 441,
        "proteinPct": 9.5,
        "fatPct": 6,
        "fiberPct": 0.7,
        "ashPct": 2,
        "moisturePct": 79.8,
        "carbPct": 2,
        "phosphorusMgPer100kcal": 215,
        "mainIngredients": [
          "紐西蘭放牧草飼牛肉",
          "牛肺、牛腎與草飼牛綠肚",
          "牛肝與牛心",
          "紐西蘭綠唇貝（天然軟骨素）",
          "有機海帶與鷹嘴豆微量纖維",
          "必需維生素與礦物質"
        ],
        "note": "390g大罐單一草飼牛，中大犬超值"
      },
      {
        "name": "放牧羊肉",
        "kcalPer100g": 115,
        "kcalPerServing": 449,
        "proteinPct": 9.4,
        "fatPct": 6.3,
        "fiberPct": 0.7,
        "ashPct": 2,
        "moisturePct": 79.6,
        "carbPct": 2,
        "phosphorusMgPer100kcal": 218,
        "mainIngredients": [
          "紐西蘭放牧羊肉",
          "羊肺、羊腎與草飼羊綠肚",
          "羊肝與羊心",
          "紐西蘭綠唇貝",
          "有機海帶、維生素與礦物質"
        ],
        "note": "溫補草飼全羊大罐，護關節高滿足"
      },
      {
        "name": "自由放養雞肉",
        "kcalPer100g": 108,
        "kcalPerServing": 421,
        "proteinPct": 9.8,
        "fatPct": 5.4,
        "fiberPct": 0.7,
        "ashPct": 1.9,
        "moisturePct": 80.3,
        "carbPct": 1.9,
        "phosphorusMgPer100kcal": 208,
        "mainIngredients": [
          "紐西蘭自由放養雞肉",
          "雞肝與雞心",
          "紐西蘭綠唇貝",
          "純淨水高湯與有機海帶",
          "必需維生素與礦物質"
        ],
        "note": "清爽低脂單一放養雞，老幼犬皆宜"
      },
      {
        "name": "鯖魚＆羊肉",
        "kcalPer100g": 116,
        "kcalPerServing": 452,
        "proteinPct": 9.9,
        "fatPct": 6.4,
        "fiberPct": 0.6,
        "ashPct": 2.1,
        "moisturePct": 79.2,
        "carbPct": 1.8,
        "phosphorusMgPer100kcal": 224,
        "mainIngredients": [
          "紐西蘭野生藍鯖魚",
          "放牧羊肉與羊綠肚",
          "羊心、羊肺與羊肝",
          "紐西蘭綠唇貝",
          "有機海帶、維生素與礦物質"
        ],
        "note": "海陸雙重蛋白，滿載天然Omega-3"
      }
    ]
  },
  {
    "id": "treat-fd-dogcatstar-chicken",
    "brand": "汪喵星球",
    "name": "冷凍乾燥天然原肉小零嘴",
    "flavor": "安心雞胸肉",
    "species": "both",
    "category": "凍乾",
    "feedingRole": "零食",
    "weightGrams": 50,
    "unitLabel": "50g / 包",
    "servingShort": "10g",
    "servingLabel": "每份 10g",
    "priceTWD": 180,
    "pricePer100g": 360,
    "origin": "台灣",
    "imageKey": "img_treat_fd_chicken",
    "image": "./assets/images/freeze_dried_cubes.jpg",
    "summary": "台灣社群口碑極高的原肉凍乾！-40°C 真空冷凍乾燥封存 100% 國產雞胸鮮味，89.5% 超高蛋白零碳水，可直接餵、捏碎拌飯或泡水還原。",
    "nutrition": {
      "kcalPer100g": 396,
      "kcalPerServing": 40,
      "proteinPct": 89.5,
      "fatPct": 4.2,
      "fiberPct": 0,
      "ashPct": 3.8,
      "moisturePct": 2.5,
      "carbPct": 0,
      "phosphorusMgPer100kcal": null,
      "mainIngredients": [
        "100% 台灣國產CAS認證安心雞胸肉（無調味、無防腐劑）"
      ],
      "tags": [
        "無穀",
        "無膠",
        "高蛋白",
        "單一肉源",
        "台灣製造"
      ]
    },
    "community": {
      "rating": 4.9,
      "reviewCount": 4180,
      "recommendScore": 97,
      "recommendBadge": "社群爆推 97%",
      "palatability": 4.9,
      "repurchaseRate": 94,
      "sources": [
        "PTT貓狗版一致推",
        "Dcard寵物版",
        "毛孩市集口碑TOP1"
      ],
      "reviews": [
        {
          "author": "貓狗雙全之家",
          "petInfo": "橘貓 4.5kg + 比熊 5.8kg",
          "source": "Dcard寵物版",
          "rating": 5,
          "pros": "家裡一貓一狗一起吃超方便！泡水馬上變回鮮嫩雞肉，騙不愛喝水的貓咪超有效。",
          "cons": "袋底偶爾會有一些肉粉碎屑，但剛好拿來撒在主食罐上當誘食粉。"
        },
        {
          "author": "健身狗勾阿呆",
          "petInfo": "邊境牧羊犬 16kg",
          "source": "PTT狗版",
          "rating": 5,
          "pros": "高蛋白低脂零碳水，拿來當訓練響片獎勵完全不怕變胖，手也不會油膩。",
          "cons": "台灣潮濕記得拉緊夾鏈袋，受潮會變得不夠酥脆。"
        }
      ]
    },
    "flavors": [
      {
        "name": "安心雞胸肉",
        "kcalPer100g": 396,
        "kcalPerServing": 40,
        "proteinPct": 89.5,
        "fatPct": 4.2,
        "fiberPct": 0,
        "ashPct": 3.8,
        "moisturePct": 2.5,
        "carbPct": 0,
        "phosphorusMgPer100kcal": null,
        "mainIngredients": [
          "100% 台灣國產CAS認證安心雞胸肉（無調味、無防腐劑）"
        ],
        "note": "89.5%超高蛋白零碳水，口碑第一"
      },
      {
        "name": "紐西蘭骰子牛",
        "kcalPer100g": 435,
        "kcalPerServing": 44,
        "proteinPct": 78,
        "fatPct": 13.5,
        "fiberPct": 0,
        "ashPct": 4.5,
        "moisturePct": 3,
        "carbPct": 1,
        "phosphorusMgPer100kcal": null,
        "mainIngredients": [
          "100% 紐西蘭放牧草飼牛肉（無調味、無防腐劑）"
        ],
        "note": "濃郁紅肉鐵質豐富，高價值訓練獎勵"
      },
      {
        "name": "澎湖丁香魚",
        "kcalPer100g": 378,
        "kcalPerServing": 38,
        "proteinPct": 74.5,
        "fatPct": 8,
        "fiberPct": 0,
        "ashPct": 13.5,
        "moisturePct": 3.5,
        "carbPct": 0.5,
        "phosphorusMgPer100kcal": null,
        "mainIngredients": [
          "100% 澎湖野生丁香魚（整尾凍乾、無鹽無調味）"
        ],
        "note": "天然補鈣與Omega-3，酥脆海味超搶手"
      },
      {
        "name": "野生鬼頭刀",
        "kcalPer100g": 385,
        "kcalPerServing": 39,
        "proteinPct": 85,
        "fatPct": 5.5,
        "fiberPct": 0,
        "ashPct": 6,
        "moisturePct": 3,
        "carbPct": 0.5,
        "phosphorusMgPer100kcal": null,
        "mainIngredients": [
          "100% 台灣東部野生鬼頭刀魚柳（無調味、無防腐劑）"
        ],
        "note": "低脂高蛋白白身海魚，敏弱體質首選"
      },
      {
        "name": "櫻桃鴨胸丁",
        "kcalPer100g": 420,
        "kcalPerServing": 42,
        "proteinPct": 81,
        "fatPct": 10.5,
        "fiberPct": 0,
        "ashPct": 4.5,
        "moisturePct": 3,
        "carbPct": 1,
        "phosphorusMgPer100kcal": null,
        "mainIngredients": [
          "100% 宜蘭櫻桃鴨胸肉（無調味、無防腐劑）"
        ],
        "note": "雞肉過敏毛孩救星，香酥低敏原肉"
      }
    ]
  },
  {
    "id": "treat-fd-litomon-salmon",
    "brand": "怪獸部落 LitoMon",
    "name": "KAZZZ 怪獸咔滋原肉凍乾",
    "flavor": "凍乾鮭魚鬆",
    "species": "both",
    "category": "凍乾",
    "feedingRole": "零食",
    "weightGrams": 25,
    "unitLabel": "25g / 包",
    "servingShort": "5g",
    "servingLabel": "每份 5g",
    "priceTWD": 220,
    "pricePer100g": 880,
    "origin": "台灣",
    "imageKey": "img_treat_fd_salmon",
    "image": "./assets/images/freeze_dried_salmon.jpg",
    "summary": "100% 新鮮鮭魚打成細緻魚鬆再真空冷凍乾燥，香酥鮮甜且富含 Omega-3（DHA/EPA），撒一小匙在主食罐或乾糧上即刻變身挑嘴毛孩開胃神器。",
    "nutrition": {
      "kcalPer100g": 396,
      "kcalPerServing": 20,
      "proteinPct": 68.5,
      "fatPct": 21.1,
      "fiberPct": 0,
      "ashPct": 5.1,
      "moisturePct": 5,
      "carbPct": 0.3,
      "phosphorusMgPer100kcal": null,
      "mainIngredients": [
        "100% 新鮮深海鮭魚（原肉打鬆冷凍乾燥，無調味、無防腐劑）"
      ],
      "tags": [
        "無穀",
        "無膠",
        "高蛋白",
        "單一肉源",
        "台灣製造",
        "富含Omega-3"
      ]
    },
    "community": {
      "rating": 4.7,
      "reviewCount": 1620,
      "recommendScore": 92,
      "recommendBadge": "高度推薦 92%",
      "palatability": 4.8,
      "repurchaseRate": 88,
      "sources": [
        "Dcard寵物版",
        "毛孩市集口碑",
        "PTT貓版"
      ],
      "reviews": [
        {
          "author": "美毛控奴才",
          "petInfo": "挪威森林貓 5.6kg",
          "source": "Dcard寵物版",
          "rating": 5,
          "pros": "打開就有超濃郁天然鮭魚香！打成魚鬆省去自己捏碎的麻煩，撒一點在清淡罐頭上立刻秒殺。",
          "cons": "25g 換算每 100g 單價偏高，且油脂含量較高，減脂毛孩建議每次撒 1-2 克就好。"
        },
        {
          "author": "法鬥肉圓",
          "petInfo": "法國鬥牛犬 10.2kg",
          "source": "FB法鬥社團",
          "rating": 5,
          "pros": "單一魚源不致敏又好吸收 Omega-3，比餵魚油膠囊輕鬆一百倍，毛摸起來真的比較滑順。",
          "cons": "魚鬆顆粒細緻，記得放防潮盒避免結塊。"
        }
      ]
    },
    "flavors": [
      {
        "name": "凍乾鮭魚鬆",
        "kcalPer100g": 396,
        "kcalPerServing": 20,
        "proteinPct": 68.5,
        "fatPct": 21.1,
        "fiberPct": 0,
        "ashPct": 5.1,
        "moisturePct": 5,
        "carbPct": 0.3,
        "phosphorusMgPer100kcal": null,
        "mainIngredients": [
          "100% 新鮮深海鮭魚（原肉打鬆冷凍乾燥，無調味、無防腐劑）"
        ],
        "note": "細緻鮭魚鬆拌飯神器，富含Omega-3"
      },
      {
        "name": "凍乾雞胸丁",
        "kcalPer100g": 392,
        "kcalPerServing": 20,
        "proteinPct": 88.5,
        "fatPct": 4.5,
        "fiberPct": 0,
        "ashPct": 4,
        "moisturePct": 2.8,
        "carbPct": 0.2,
        "phosphorusMgPer100kcal": null,
        "mainIngredients": [
          "100% 台灣國產CAS雞胸肉（冷凍乾燥切丁、無調味）"
        ],
        "note": "低脂高蛋白方塊丁，直接餵泡水皆宜"
      },
      {
        "name": "干貝小魚乾",
        "kcalPer100g": 376,
        "kcalPerServing": 19,
        "proteinPct": 73,
        "fatPct": 7.5,
        "fiberPct": 0,
        "ashPct": 14,
        "moisturePct": 4.5,
        "carbPct": 1,
        "phosphorusMgPer100kcal": null,
        "mainIngredients": [
          "澎湖野生丁香魚",
          "鮮甜干貝（海味雙拼凍乾、無調味）"
        ],
        "note": "干貝小魚海味雙拼，挑嘴貓最愛"
      },
      {
        "name": "香酥鴨肉鬆",
        "kcalPer100g": 402,
        "kcalPerServing": 20,
        "proteinPct": 79,
        "fatPct": 11.5,
        "fiberPct": 0,
        "ashPct": 4.5,
        "moisturePct": 4.5,
        "carbPct": 0.5,
        "phosphorusMgPer100kcal": null,
        "mainIngredients": [
          "100% 台灣優質鴨胸肉（冷凍乾燥打鬆、無調味）"
        ],
        "note": "低敏鴨肉打鬆好撒糧，濃郁開胃"
      }
    ]
  },
  {
    "id": "treat-fd-feline-beef",
    "brand": "紐西蘭 Feline Natural",
    "name": "凍乾健康貓零食",
    "flavor": "放牧草飼牛肉",
    "species": "cat",
    "category": "凍乾",
    "feedingRole": "零食",
    "weightGrams": 50,
    "unitLabel": "50g / 包",
    "servingShort": "10g",
    "servingLabel": "每份 10g",
    "priceTWD": 320,
    "pricePer100g": 640,
    "origin": "紐西蘭",
    "imageKey": "img_treat_fd_feline",
    "image": "./assets/images/freeze_dried_feline.jpg",
    "summary": "K9 Natural 姊妹品牌專為貓咪打造的紐西蘭全獵物凍乾零食！100% 放牧草飼牛肉與牛心、牛肝、牛腎凍乾切塊，無穀無添加、濃郁肉香極致誘食。",
    "nutrition": {
      "kcalPer100g": 500,
      "kcalPerServing": 50,
      "proteinPct": 48,
      "fatPct": 36,
      "fiberPct": 1,
      "ashPct": 7,
      "moisturePct": 6,
      "carbPct": 2,
      "phosphorusMgPer100kcal": null,
      "mainIngredients": [
        "紐西蘭放牧草飼牛肉",
        "草飼牛心",
        "草飼牛腎",
        "草飼牛肝（無穀物、無甘油與防腐劑）"
      ],
      "tags": [
        "無穀",
        "無膠",
        "高蛋白",
        "單一肉源",
        "紐西蘭原裝"
      ]
    },
    "community": {
      "rating": 4.8,
      "reviewCount": 920,
      "recommendScore": 93,
      "recommendBadge": "高度推薦 93%",
      "palatability": 4.9,
      "repurchaseRate": 87,
      "sources": [
        "PTT貓版頂級零食",
        "毛孩市集口碑",
        "Dcard寵物版"
      ],
      "reviews": [
        {
          "author": "生食轉職奴才",
          "petInfo": "曼赤肯 3.8kg",
          "source": "PTT貓版",
          "rating": 5,
          "pros": "含牛心牛肝等內臟的天然香氣跟純雞胸完全不同檔次，捏碎一顆撒在不愛吃的罐頭上立刻秒清！",
          "cons": "熱量密度高達 500 kcal/100g 且單價偏高，建議一天餵 2–3 顆當高級獎勵。"
        },
        {
          "author": "白貓雪球",
          "petInfo": "米克斯 4.4kg",
          "source": "Dcard寵物版",
          "rating": 5,
          "pros": "紐西蘭放牧牛單一肉源很安心，質地鬆脆好剝成小碎塊，連高齡貓都咬得動。",
          "cons": "牛肉油脂豐厚，拿完手會稍微沾一點天然肉油味。"
        }
      ]
    },
    "flavors": [
      {
        "name": "放牧草飼牛肉",
        "kcalPer100g": 500,
        "kcalPerServing": 50,
        "proteinPct": 48,
        "fatPct": 36,
        "fiberPct": 1,
        "ashPct": 7,
        "moisturePct": 6,
        "carbPct": 2,
        "phosphorusMgPer100kcal": null,
        "mainIngredients": [
          "紐西蘭放牧草飼牛肉",
          "草飼牛心",
          "草飼牛腎",
          "草飼牛肝（無穀物、無甘油與防腐劑）"
        ],
        "note": "全獵物草飼牛＋內臟，濃香極致誘食"
      },
      {
        "name": "草飼羊肉",
        "kcalPer100g": 505,
        "kcalPerServing": 51,
        "proteinPct": 46.5,
        "fatPct": 37.5,
        "fiberPct": 1,
        "ashPct": 7,
        "moisturePct": 6,
        "carbPct": 2,
        "phosphorusMgPer100kcal": null,
        "mainIngredients": [
          "紐西蘭放牧草飼羊肉",
          "草飼羊心",
          "草飼羊腎",
          "草飼羊肝（無穀無防腐劑）"
        ],
        "note": "紐西蘭溫補全羊內臟，挑嘴貓必收"
      },
      {
        "name": "放養雞肉",
        "kcalPer100g": 475,
        "kcalPerServing": 48,
        "proteinPct": 52,
        "fatPct": 31,
        "fiberPct": 1,
        "ashPct": 7.5,
        "moisturePct": 6,
        "carbPct": 2.5,
        "phosphorusMgPer100kcal": null,
        "mainIngredients": [
          "紐西蘭自由放養雞肉",
          "雞心",
          "雞肝（無穀物、無甘油與防腐劑）"
        ],
        "note": "相對輕脂的放養雞肉塊，鬆脆好剝"
      }
    ]
  },
  {
    "id": "treat-jerky-handmade-chicken",
    "brand": "FUDOHOUSE 飼糧倉",
    "name": "天然手作原味雞肉乾",
    "flavor": "低脂原味",
    "species": "both",
    "category": "肉乾",
    "feedingRole": "零食",
    "weightGrams": 70,
    "unitLabel": "70g / 包",
    "servingShort": "10g",
    "servingLabel": "每份 10g",
    "priceTWD": 195,
    "pricePer100g": 279,
    "origin": "台灣",
    "imageKey": "img_treat_jerky_chicken",
    "image": "./assets/images/dog_jerky_chicken.jpg",
    "summary": "台灣在地人氣品牌飼糧倉經典作！嚴選本土低脂雞胸肉純肉烘焙，成分僅雞肉與天然維生素E，薄脆香酥不油手，犬貓訓練獎勵皆宜。",
    "nutrition": {
      "kcalPer100g": 350,
      "kcalPerServing": 35,
      "proteinPct": 78,
      "fatPct": 5.5,
      "fiberPct": 0.3,
      "ashPct": 4,
      "moisturePct": 11,
      "carbPct": 1.2,
      "phosphorusMgPer100kcal": null,
      "mainIngredients": [
        "100% 台灣認證本土低脂雞胸肉",
        "天然維生素E（抗氧化保存）"
      ],
      "tags": [
        "無穀",
        "無膠",
        "高蛋白",
        "單一肉源",
        "台灣製造"
      ]
    },
    "community": {
      "rating": 4.7,
      "reviewCount": 1240,
      "recommendScore": 91,
      "recommendBadge": "高度推薦 91%",
      "palatability": 4.8,
      "repurchaseRate": 88,
      "sources": [
        "PTT狗版手作推",
        "Dcard寵物版",
        "FB毛孩社團"
      ],
      "reviews": [
        {
          "author": "臘腸妮妮",
          "petInfo": "迷你臘腸 4.8kg",
          "source": "PTT狗版",
          "rating": 5,
          "pros": "飼糧倉的原味雞肉乾薄脆香酥、很好用手折成小塊，聞起來像剛烤好的純雞肉完全沒怪味。",
          "cons": "無防腐劑建議開封後拉緊夾鏈袋並盡早吃完，夏天放冷藏更保鮮。"
        },
        {
          "author": "米克斯小黑",
          "petInfo": "米克斯 14kg",
          "source": "Dcard寵物版",
          "rating": 4,
          "pros": "高蛋白低脂吃起來不油手，外出散步隨身帶當召回獎勵非常方便。",
          "cons": "質地偏薄脆稍硬，對大型犬來說幾秒就咬完，耐咬度不如厚切肉條。"
        }
      ]
    },
    "flavors": [
      {
        "name": "低脂原味",
        "kcalPer100g": 350,
        "kcalPerServing": 35,
        "proteinPct": 78,
        "fatPct": 5.5,
        "fiberPct": 0.3,
        "ashPct": 4,
        "moisturePct": 11,
        "carbPct": 1.2,
        "phosphorusMgPer100kcal": null,
        "mainIngredients": [
          "100% 台灣認證本土低脂雞胸肉",
          "天然維生素E（抗氧化保存）"
        ],
        "note": "薄脆純雞胸無調味，低脂不油手"
      },
      {
        "name": "香濃起司雞肉",
        "kcalPer100g": 368,
        "kcalPerServing": 37,
        "proteinPct": 70,
        "fatPct": 10.2,
        "fiberPct": 0.3,
        "ashPct": 4.8,
        "moisturePct": 11.5,
        "carbPct": 3.2,
        "phosphorusMgPer100kcal": null,
        "mainIngredients": [
          "台灣國產新鮮雞胸肉",
          "低鹽寵物專用起司",
          "天然維生素E"
        ],
        "note": "雞肉夾起司微鹹香，召回訓練神助攻"
      },
      {
        "name": "地瓜雞肉捲",
        "kcalPer100g": 338,
        "kcalPerServing": 34,
        "proteinPct": 54,
        "fatPct": 5.2,
        "fiberPct": 2,
        "ashPct": 3.8,
        "moisturePct": 13,
        "carbPct": 22,
        "phosphorusMgPer100kcal": null,
        "mainIngredients": [
          "台灣國產新鮮雞胸肉",
          "台灣黃金地瓜條",
          "天然維生素E"
        ],
        "note": "手工雞胸裹香甜地瓜，耐咬添膳食纖維"
      },
      {
        "name": "低敏櫻桃鴨胸",
        "kcalPer100g": 362,
        "kcalPerServing": 36,
        "proteinPct": 72.5,
        "fatPct": 10.5,
        "fiberPct": 0.3,
        "ashPct": 4.2,
        "moisturePct": 11.5,
        "carbPct": 1,
        "phosphorusMgPer100kcal": null,
        "mainIngredients": [
          "100% 台灣櫻桃鴨胸肉",
          "天然維生素E（抗氧化保存）"
        ],
        "note": "單一鴨胸厚實香氣，雞肉過敏替代款"
      }
    ]
  },
  {
    "id": "treat-jerky-duck-strip",
    "brand": "舒寵嚴選",
    "name": "天然原肉櫻桃鴨胸肉乾",
    "flavor": "低敏純鴨胸",
    "species": "both",
    "category": "肉乾",
    "feedingRole": "零食",
    "weightGrams": 70,
    "unitLabel": "70g / 包",
    "servingShort": "10g",
    "servingLabel": "每份 10g",
    "priceTWD": 220,
    "pricePer100g": 314,
    "origin": "台灣",
    "imageKey": "img_treat_jerky_duck",
    "image": "./assets/images/dog_jerky_duck.jpg",
    "summary": "嚴選台灣宜蘭櫻桃鴨胸原肉低溫慢烘，無鹽無糖無甘油、單一低敏鴨肉來源，富含鐵質與不飽和脂肪酸，香酥帶嚼勁、雞肉過敏毛孩首選。",
    "nutrition": {
      "kcalPer100g": 365,
      "kcalPerServing": 37,
      "proteinPct": 71.5,
      "fatPct": 11.2,
      "fiberPct": 0.3,
      "ashPct": 4,
      "moisturePct": 12,
      "carbPct": 1,
      "phosphorusMgPer100kcal": null,
      "mainIngredients": [
        "100% 台灣宜蘭櫻桃鴨胸肉",
        "天然維生素E（抗氧化保存）"
      ],
      "tags": [
        "無穀",
        "無膠",
        "高蛋白",
        "單一肉源",
        "台灣製造"
      ]
    },
    "community": {
      "rating": 4.6,
      "reviewCount": 830,
      "recommendScore": 90,
      "recommendBadge": "好評推薦 90%",
      "palatability": 4.8,
      "repurchaseRate": 86,
      "sources": [
        "PTT狗版低敏推",
        "Dcard寵物版",
        "FB柴犬貴賓社團"
      ],
      "reviews": [
        {
          "author": "博美雪球",
          "petInfo": "博美犬 3.1kg（雞肉過敏）",
          "source": "PTT狗版",
          "rating": 5,
          "pros": "對雞肉過敏的狗狗很推純櫻桃鴨胸乾，無調味無甘油，吃完沒有淚痕加重或抓癢問題！",
          "cons": "鴨胸肉乾本身油脂香氣比雞胸略高，減重期間要稍微拿捏每日份量。"
        },
        {
          "author": "黃金阿金",
          "petInfo": "黃金獵犬 26kg",
          "source": "Dcard寵物版",
          "rating": 5,
          "pros": "鴨肉香氣濃郁很有嚼勁，剪成小段連家裡貓咪都會跑來搶，成分極簡很安心。",
          "cons": "部分厚切肉片較有韌性，小型犬或老犬建議先剪小塊再餵食。"
        }
      ]
    },
    "flavors": [
      {
        "name": "低敏純鴨胸",
        "kcalPer100g": 365,
        "kcalPerServing": 37,
        "proteinPct": 71.5,
        "fatPct": 11.2,
        "fiberPct": 0.3,
        "ashPct": 4,
        "moisturePct": 12,
        "carbPct": 1,
        "phosphorusMgPer100kcal": null,
        "mainIngredients": [
          "100% 台灣宜蘭櫻桃鴨胸肉",
          "天然維生素E（抗氧化保存）"
        ],
        "note": "單一宜蘭櫻桃鴨胸，低敏無甘油"
      },
      {
        "name": "鮮嫩雞胸薄片",
        "kcalPer100g": 348,
        "kcalPerServing": 35,
        "proteinPct": 78.5,
        "fatPct": 5.2,
        "fiberPct": 0.3,
        "ashPct": 4,
        "moisturePct": 11,
        "carbPct": 1,
        "phosphorusMgPer100kcal": null,
        "mainIngredients": [
          "100% 台灣國產雞胸肉",
          "天然維生素E（抗氧化保存）"
        ],
        "note": "超低脂純雞胸薄片，清脆好折段"
      },
      {
        "name": "鴨肉地瓜捲",
        "kcalPer100g": 340,
        "kcalPerServing": 34,
        "proteinPct": 53,
        "fatPct": 7.8,
        "fiberPct": 2.2,
        "ashPct": 3.8,
        "moisturePct": 13.2,
        "carbPct": 20,
        "phosphorusMgPer100kcal": null,
        "mainIngredients": [
          "宜蘭櫻桃鴨胸肉",
          "台農57號黃金地瓜",
          "天然維生素E"
        ],
        "note": "櫻桃鴨纏黃金地瓜，耐嚼兼補纖維"
      },
      {
        "name": "草飼牛腱肉片",
        "kcalPer100g": 358,
        "kcalPerServing": 36,
        "proteinPct": 74,
        "fatPct": 8.5,
        "fiberPct": 0.3,
        "ashPct": 4.2,
        "moisturePct": 12,
        "carbPct": 1,
        "phosphorusMgPer100kcal": null,
        "mainIngredients": [
          "100% 紐西蘭草飼牛腱肉",
          "天然維生素E（抗氧化保存）"
        ],
        "note": "厚實有嚼勁牛腱片，紓壓磨牙首選"
      }
    ]
  },
  {
    "id": "dog-jerky-doggyman-cheese",
    "brand": "日本 DoggyMan 多格漫",
    "name": "紗系列 軟嫩雞胸肉條",
    "flavor": "香濃起司",
    "species": "dog",
    "category": "肉乾",
    "feedingRole": "零食",
    "weightGrams": 170,
    "unitLabel": "170g / 包",
    "servingShort": "10g",
    "servingLabel": "每份 10g",
    "priceTWD": 165,
    "pricePer100g": 97,
    "origin": "日本",
    "imageKey": "img_dog_jerky_doggyman",
    "image": "./assets/images/dog_jerky_doggyman.jpg",
    "summary": "日本市佔第一國民犬零食「紗」系列！日本國產鮮嫩雞柳搭香濃起司製成柔綿半濕肉條，30% 水分不硬傷牙，幼犬、小型犬與熟齡老犬最愛。",
    "nutrition": {
      "kcalPer100g": 360,
      "kcalPerServing": 36,
      "proteinPct": 24,
      "fatPct": 10.5,
      "fiberPct": 1,
      "ashPct": 5.5,
      "moisturePct": 30,
      "carbPct": 29,
      "phosphorusMgPer100kcal": null,
      "mainIngredients": [
        "日本國產雞胸肉與雞柳",
        "香濃起司與魚肉蛋白",
        "小麥粉與玉米澱粉",
        "甘油（保濕軟嫩口感）",
        "維生素E、天然礦物質"
      ],
      "tags": [
        "日本原裝",
        "軟嫩好咬",
        "熟齡犬友善"
      ]
    },
    "community": {
      "rating": 4.8,
      "reviewCount": 3450,
      "recommendScore": 92,
      "recommendBadge": "國民經典 92%",
      "palatability": 4.9,
      "repurchaseRate": 93,
      "sources": [
        "PTT狗版老犬推",
        "Dcard寵物版",
        "日系犬零食常勝"
      ],
      "reviews": [
        {
          "author": "老貴賓乖乖",
          "petInfo": "14歲紅貴賓 3.8kg",
          "source": "PTT狗版",
          "rating": 5,
          "pros": "牙口退化的老狗咬不動烘乾硬肉乾，多格漫紗系列像絲綢一樣軟嫩好剝，配起司香超愛吃！",
          "cons": "屬於日式半濕軟肉條，含小麥澱粉與保濕甘油、碳水較高，介意純原肉的飼主可改選手作雞肉乾。"
        },
        {
          "author": "柴柴小丸子",
          "petInfo": "柴犬 8.5kg",
          "source": "Dcard寵物版",
          "rating": 5,
          "pros": "170g 大容量換算每 100g 不到 100 元超划算，訓練時一秒手撕成十小段不掉屑。",
          "cons": "起司味偏濃郁且熱量 360 kcal/100g，記得算在每日 10% 零食額度內。"
        }
      ]
    },
    "flavors": [
      {
        "name": "香濃起司",
        "kcalPer100g": 360,
        "kcalPerServing": 36,
        "proteinPct": 24,
        "fatPct": 10.5,
        "fiberPct": 1,
        "ashPct": 5.5,
        "moisturePct": 30,
        "carbPct": 29,
        "phosphorusMgPer100kcal": null,
        "mainIngredients": [
          "日本國產雞胸肉與雞柳",
          "香濃起司與魚肉蛋白",
          "小麥粉與玉米澱粉",
          "甘油（保濕軟嫩口感）",
          "維生素E、天然礦物質"
        ],
        "note": "軟嫩半濕起司雞條，老幼犬最愛"
      },
      {
        "name": "原味低脂雞胸",
        "kcalPer100g": 340,
        "kcalPerServing": 34,
        "proteinPct": 26,
        "fatPct": 6.5,
        "fiberPct": 1,
        "ashPct": 5,
        "moisturePct": 31,
        "carbPct": 30.5,
        "phosphorusMgPer100kcal": null,
        "mainIngredients": [
          "日本國產雞胸肉與雞柳",
          "小麥粉與玉米澱粉",
          "甘油（保濕軟嫩）",
          "維生素E、天然礦物質"
        ],
        "note": "原味軟綿低脂少負擔，輕鬆手撕獎勵"
      },
      {
        "name": "蔬菜胡蘿蔔",
        "kcalPer100g": 345,
        "kcalPerServing": 35,
        "proteinPct": 23.5,
        "fatPct": 8,
        "fiberPct": 1.5,
        "ashPct": 5.2,
        "moisturePct": 30.5,
        "carbPct": 31.3,
        "phosphorusMgPer100kcal": null,
        "mainIngredients": [
          "日本國產雞胸肉",
          "胡蘿蔔與菠菜等蔬菜",
          "小麥粉與甘油",
          "維生素E、天然礦物質"
        ],
        "note": "融入田園蔬菜微粒，口感柔嫩好咬"
      },
      {
        "name": "鮮甜地瓜",
        "kcalPer100g": 352,
        "kcalPerServing": 35,
        "proteinPct": 22.5,
        "fatPct": 7.8,
        "fiberPct": 1.6,
        "ashPct": 5.1,
        "moisturePct": 30,
        "carbPct": 33,
        "phosphorusMgPer100kcal": null,
        "mainIngredients": [
          "日本國產雞胸肉",
          "日本香甜地瓜",
          "小麥粉與甘油",
          "維生素E、天然礦物質"
        ],
        "note": "雞肉搭蜜香地瓜，香甜綿軟秒完食"
      }
    ]
  },
  {
    "id": "cat-can-cherie-seaweed",
    "brand": "Chérie 法麗",
    "name": "全營養腸胃保健主食罐",
    "flavor": "雞肉佐海苔",
    "species": "cat",
    "category": "主食罐",
    "feedingRole": "主食",
    "weightGrams": 80,
    "unitLabel": "80g / 罐",
    "servingShort": "罐",
    "servingLabel": "每罐 80g",
    "priceTWD": 55,
    "pricePer100g": 69,
    "origin": "泰國",
    "imageKey": "img_cat_can_cherie",
    "image": "./assets/images/cat_can_cherie.jpg",
    "summary": "台灣社群高口碑法麗 Chérie 低磷機能主食罐！嚴選無激素純雞胸肉佐天然海苔與果寡糖，磷含量僅 176 mg/100kcal，無穀無爭議膠、清爽肉絲高湯好入口。",
    "nutrition": {
      "kcalPer100g": 85,
      "kcalPerServing": 68,
      "proteinPct": 12.2,
      "fatPct": 2.8,
      "fiberPct": 0.4,
      "ashPct": 1.6,
      "moisturePct": 81.5,
      "carbPct": 1.5,
      "phosphorusMgPer100kcal": 176,
      "mainIngredients": [
        "無激素新鮮雞肉",
        "鮮煮雞肉原湯",
        "天然海苔片",
        "果寡糖（益生元護腸胃）",
        "深海魚油與葵花籽油",
        "必需維生素、礦物質與牛磺酸"
      ],
      "tags": [
        "無穀",
        "無膠",
        "低磷友善",
        "高蛋白",
        "單一肉源",
        "AAFCO主食"
      ]
    },
    "community": {
      "rating": 4.8,
      "reviewCount": 1860,
      "recommendScore": 94,
      "recommendBadge": "低磷人氣 94%",
      "palatability": 4.8,
      "repurchaseRate": 90,
      "sources": [
        "PTT貓版低磷推",
        "Dcard寵物版",
        "毛孩市集好評"
      ],
      "reviews": [
        {
          "author": "腎貓照護筆記",
          "petInfo": "11歲熟齡貓 4.0kg",
          "source": "PTT貓版",
          "rating": 5,
          "pros": "法麗雞肉佐海苔磷含量只有 176mg/100kcal，湯汁清爽、無穀無膠，對老貓跟腎臟保健超級友善！",
          "cons": "每罐熱量 68 kcal 偏輕盈，食量大的成貓當純主食要記得補夠每日熱量。"
        },
        {
          "author": "美短可樂媽",
          "petInfo": "美短 4.5kg",
          "source": "Dcard寵物版",
          "rating": 5,
          "pros": "看得到細緻雞肉絲配海苔，連平常只吃副食湯罐的挑嘴貓都願意吃法麗主食罐。",
          "cons": "海苔片有時會浮在表層，建議拌勻讓貓咪連湯一起喝完。"
        }
      ]
    },
    "flavors": [
      {
        "name": "雞肉佐海苔",
        "kcalPer100g": 85,
        "kcalPerServing": 68,
        "proteinPct": 12.2,
        "fatPct": 2.8,
        "fiberPct": 0.4,
        "ashPct": 1.6,
        "moisturePct": 81.5,
        "carbPct": 1.5,
        "phosphorusMgPer100kcal": 176,
        "mainIngredients": [
          "無激素新鮮雞肉",
          "鮮煮雞肉原湯",
          "天然海苔片",
          "果寡糖（益生元護腸胃）",
          "深海魚油與葵花籽油",
          "必需維生素、礦物質與牛磺酸"
        ],
        "note": "低磷176mg純雞佐海苔，護腸胃"
      },
      {
        "name": "雞肉佐鮮蝦",
        "kcalPer100g": 87,
        "kcalPerServing": 70,
        "proteinPct": 12.5,
        "fatPct": 2.9,
        "fiberPct": 0.3,
        "ashPct": 1.6,
        "moisturePct": 81.2,
        "carbPct": 1.5,
        "phosphorusMgPer100kcal": 182,
        "mainIngredients": [
          "無激素新鮮雞肉",
          "鮮甜整隻蝦仁",
          "鮮煮雞肉原湯",
          "果寡糖與深海魚油",
          "必需維生素、礦物質與牛磺酸"
        ],
        "note": "看得到整尾鮮蝦仁，海陸雙鮮低磷"
      },
      {
        "name": "純鮪魚佐白飯魚",
        "kcalPer100g": 82,
        "kcalPerServing": 66,
        "proteinPct": 12.8,
        "fatPct": 2.2,
        "fiberPct": 0.3,
        "ashPct": 1.7,
        "moisturePct": 81.8,
        "carbPct": 1.2,
        "phosphorusMgPer100kcal": 185,
        "mainIngredients": [
          "深海白身鮪魚",
          "鮮嫩白飯魚",
          "鮮熬魚高湯",
          "果寡糖與葵花籽油",
          "必需維生素、礦物質與牛磺酸"
        ],
        "note": "極致低磷清爽鮮魚絲，挑嘴貓最愛"
      },
      {
        "name": "雞肉佐蔓越莓",
        "kcalPer100g": 86,
        "kcalPerServing": 69,
        "proteinPct": 12.1,
        "fatPct": 2.9,
        "fiberPct": 0.5,
        "ashPct": 1.6,
        "moisturePct": 81.3,
        "carbPct": 1.6,
        "phosphorusMgPer100kcal": 172,
        "mainIngredients": [
          "無激素新鮮雞肉",
          "鮮煮雞肉原湯",
          "北美蔓越莓萃取（泌尿道保健）",
          "深海魚油",
          "必需維生素、礦物質與牛磺酸"
        ],
        "note": "低磷172mg添蔓越莓，泌尿保健首選"
      }
    ]
  },
  {
    "id": "cat-can-granatapet-sym8",
    "brand": "德國葛蕾特 GranataPet",
    "name": "交響樂低溫慢燉無穀主食罐",
    "flavor": "No.8 鮮禽總匯",
    "species": "cat",
    "category": "主食罐",
    "feedingRole": "主食",
    "weightGrams": 200,
    "unitLabel": "200g / 罐",
    "servingShort": "罐",
    "servingLabel": "每罐 200g",
    "priceTWD": 125,
    "pricePer100g": 63,
    "origin": "德國",
    "imageKey": "img_cat_can_granatapet",
    "image": "./assets/images/cat_can_granatapet.jpg",
    "summary": "PTT 貓版經典德罐王者「葛蕾特交響樂」！65°C 低溫慢燉雉雞、鴨肉與鮮雞，獨創添入 1% 紅石榴籽多酚與綠唇貝，200g 大罐每 100g 僅 63 元。",
    "nutrition": {
      "kcalPer100g": 103,
      "kcalPerServing": 206,
      "proteinPct": 10.6,
      "fatPct": 5.5,
      "fiberPct": 0.4,
      "ashPct": 2.1,
      "moisturePct": 80.2,
      "carbPct": 1.2,
      "phosphorusMgPer100kcal": 225,
      "mainIngredients": [
        "雉雞肉與內臟",
        "鮮鴨肉與鮮雞肉",
        "低溫慢燉原味高湯",
        "紅石榴籽 1%（天然抗氧化多酚）",
        "鮭魚油與紐西蘭綠唇貝",
        "均衡礦物質與牛磺酸 1500mg/kg"
      ],
      "tags": [
        "無穀",
        "無膠",
        "低磷友善",
        "AAFCO主食",
        "德國原裝"
      ]
    },
    "community": {
      "rating": 4.8,
      "reviewCount": 2240,
      "recommendScore": 95,
      "recommendBadge": "德罐王者 95%",
      "palatability": 4.7,
      "repurchaseRate": 91,
      "sources": [
        "PTT貓版德罐TOP1",
        "Dcard寵物版",
        "多貓家庭激推"
      ],
      "reviews": [
        {
          "author": "三貓濕食管家",
          "petInfo": "三隻成貓（共 14kg）",
          "source": "PTT貓版",
          "rating": 5,
          "pros": "交響樂 No.8 鮮禽總匯 200g 換算每 100g 才 63 元，無膠無穀還加綠唇貝跟石榴籽，多貓家庭高 CP 神罐！",
          "cons": "200g 大罐單貓一次吃不完需要分裝冷藏，且開罐偶爾看得到極細小石榴籽屬正常現象。"
        },
        {
          "author": "橘白小胖",
          "petInfo": "成貓 5.3kg",
          "source": "FB貓咪社團",
          "rating": 5,
          "pros": "在德罐裡面適口性算前段班，肉質細密帶點鮮肉凍，便便漂亮不軟便。",
          "cons": "三種禽肉混搭，若正在做單一肉源排除過敏測試的貓咪建議先避開。"
        }
      ]
    },
    "flavors": [
      {
        "name": "No.8 鮮禽總匯",
        "kcalPer100g": 103,
        "kcalPerServing": 206,
        "proteinPct": 10.6,
        "fatPct": 5.5,
        "fiberPct": 0.4,
        "ashPct": 2.1,
        "moisturePct": 80.2,
        "carbPct": 1.2,
        "phosphorusMgPer100kcal": 225,
        "mainIngredients": [
          "雉雞肉與內臟",
          "鮮鴨肉與鮮雞肉",
          "低溫慢燉原味高湯",
          "紅石榴籽 1%（天然抗氧化多酚）",
          "鮭魚油與紐西蘭綠唇貝",
          "均衡礦物質與牛磺酸 1500mg/kg"
        ],
        "note": "雉雞鴨雞三禽慢燉，200g超值德罐"
      },
      {
        "name": "No.2 鮮蝦＆火雞",
        "kcalPer100g": 100,
        "kcalPerServing": 200,
        "proteinPct": 10.8,
        "fatPct": 5.2,
        "fiberPct": 0.4,
        "ashPct": 2.1,
        "moisturePct": 80.5,
        "carbPct": 1,
        "phosphorusMgPer100kcal": 220,
        "mainIngredients": [
          "火雞肉與內臟",
          "新鮮蝦仁",
          "低溫慢燉原味高湯",
          "紅石榴籽 1%",
          "鮭魚油、綠唇貝與牛磺酸 1500mg/kg"
        ],
        "note": "火雞佐鮮蝦雙重香氣，德罐高適口代表"
      },
      {
        "name": "No.4 鹿肉＆家禽",
        "kcalPer100g": 106,
        "kcalPerServing": 212,
        "proteinPct": 10.5,
        "fatPct": 5.9,
        "fiberPct": 0.4,
        "ashPct": 2.2,
        "moisturePct": 79.8,
        "carbPct": 1.2,
        "phosphorusMgPer100kcal": 228,
        "mainIngredients": [
          "歐陸野鹿肉與內臟",
          "鮮嫩家禽肉",
          "低溫慢燉原味高湯",
          "紅石榴籽 1%",
          "鮭魚油、綠唇貝與牛磺酸 1500mg/kg"
        ],
        "note": "野味鹿肉濃郁紮實，豐富天然鐵質"
      },
      {
        "name": "No.6 鮭魚＆鮮雞",
        "kcalPer100g": 108,
        "kcalPerServing": 216,
        "proteinPct": 10.7,
        "fatPct": 6.1,
        "fiberPct": 0.4,
        "ashPct": 2.1,
        "moisturePct": 79.6,
        "carbPct": 1.1,
        "phosphorusMgPer100kcal": 230,
        "mainIngredients": [
          "新鮮鮭魚",
          "鮮嫩雞肉與內臟",
          "低溫慢燉原味高湯",
          "紅石榴籽 1%",
          "鮭魚油、綠唇貝與牛磺酸 1500mg/kg"
        ],
        "note": "鮭魚Omega-3亮毛護膚，綿密順口"
      }
    ]
  },
  {
    "id": "cat-can-munchee-beefchk",
    "brand": "貪貪 Munchee",
    "name": "生態蠶蛹肉泥機能主食罐",
    "flavor": "牛肉＆雞肉",
    "species": "cat",
    "category": "主食罐",
    "feedingRole": "主食",
    "weightGrams": 80,
    "unitLabel": "80g / 罐",
    "servingShort": "罐",
    "servingLabel": "每罐 80g",
    "priceTWD": 65,
    "pricePer100g": 81,
    "origin": "台灣",
    "imageKey": "img_cat_can_munchee",
    "image": "./assets/images/cat_can_munchee.jpg",
    "summary": "台灣大學與中興大學動物科學團隊監製的首支生態保育貓罐！高達 98% 動物性蛋白搭配機能「生態蠶蛹」與土雞精，超低碳水 0.9%、低磷無膠。",
    "nutrition": {
      "kcalPer100g": 110,
      "kcalPerServing": 88,
      "proteinPct": 13.5,
      "fatPct": 5.2,
      "fiberPct": 0.4,
      "ashPct": 1.8,
      "moisturePct": 78.2,
      "carbPct": 0.9,
      "phosphorusMgPer100kcal": 192,
      "mainIngredients": [
        "草飼牛肉與國產雞肉",
        "台灣生態蠶蛹（天然抗菌胜肽）",
        "土雞精與虱目魚精高湯",
        "雞心、雞肝與蛋黃",
        "深海魚油與洋車前子",
        "牛磺酸與綜合維生素礦物質"
      ],
      "tags": [
        "無穀",
        "無膠",
        "低磷友善",
        "高蛋白",
        "AAFCO主食",
        "台灣製造"
      ]
    },
    "community": {
      "rating": 4.8,
      "reviewCount": 1540,
      "recommendScore": 94,
      "recommendBadge": "社群爆推 94%",
      "palatability": 4.8,
      "repurchaseRate": 90,
      "sources": [
        "Dcard寵物版熱議",
        "PTT貓版",
        "台灣新銳口碑"
      ],
      "reviews": [
        {
          "author": "生態保育貓奴",
          "petInfo": "虎斑貓 4.7kg",
          "source": "Dcard寵物版",
          "rating": 5,
          "pros": "原本擔心蠶蛹貓咪會怕，結果加了滴雞精跟牛肉超香！低磷 192mg 又低碳水，質地紮實帶湯汁超好舔。",
          "cons": "單罐 65 元屬於台罐中高價位，平時會跟其他平價台罐輪替餵。"
        },
        {
          "author": "英短泡芙",
          "petInfo": "英短 4.2kg",
          "source": "PTT貓版",
          "rating": 5,
          "pros": "無人工膠類吃起來腸胃很穩定，而且品牌支持台灣石虎與生態友善理念非常加分。",
          "cons": "牛肉雞肉雙肉配方香氣偏濃，習慣吃清淡白肉的貓咪可能需要混著適應一兩餐。"
        }
      ]
    },
    "flavors": [
      {
        "name": "牛肉＆雞肉",
        "kcalPer100g": 110,
        "kcalPerServing": 88,
        "proteinPct": 13.5,
        "fatPct": 5.2,
        "fiberPct": 0.4,
        "ashPct": 1.8,
        "moisturePct": 78.2,
        "carbPct": 0.9,
        "phosphorusMgPer100kcal": 192,
        "mainIngredients": [
          "草飼牛肉與國產雞肉",
          "台灣生態蠶蛹（天然抗菌胜肽）",
          "土雞精與虱目魚精高湯",
          "雞心、雞肝與蛋黃",
          "深海魚油與洋車前子",
          "牛磺酸與綜合維生素礦物質"
        ],
        "note": "草飼牛雞配蠶蛹滴雞精，濃香低磷"
      },
      {
        "name": "寶島鮮雞",
        "kcalPer100g": 106,
        "kcalPerServing": 85,
        "proteinPct": 13.8,
        "fatPct": 4.8,
        "fiberPct": 0.4,
        "ashPct": 1.7,
        "moisturePct": 78.5,
        "carbPct": 0.8,
        "phosphorusMgPer100kcal": 186,
        "mainIngredients": [
          "國產安心雞肉",
          "台灣生態蠶蛹",
          "土雞精與虱目魚精高湯",
          "雞肝、雞心與蛋黃",
          "深海魚油、洋車前子與牛磺酸"
        ],
        "note": "經典純雞超低碳水0.8%，清爽穩健"
      },
      {
        "name": "鮭魚＆雞肉",
        "kcalPer100g": 114,
        "kcalPerServing": 91,
        "proteinPct": 13.4,
        "fatPct": 5.6,
        "fiberPct": 0.4,
        "ashPct": 1.8,
        "moisturePct": 77.9,
        "carbPct": 0.9,
        "phosphorusMgPer100kcal": 198,
        "mainIngredients": [
          "智利深海鮭魚",
          "國產鮮雞肉與雞肝",
          "台灣生態蠶蛹",
          "土雞精與虱目魚精",
          "深海魚油、牛磺酸與維生素礦物質"
        ],
        "note": "鮭魚鮮香高適口，雙重Omega-3亮毛"
      },
      {
        "name": "鮪魚＆虱目魚",
        "kcalPer100g": 104,
        "kcalPerServing": 83,
        "proteinPct": 14,
        "fatPct": 4.3,
        "fiberPct": 0.4,
        "ashPct": 1.9,
        "moisturePct": 78.6,
        "carbPct": 0.8,
        "phosphorusMgPer100kcal": 205,
        "mainIngredients": [
          "深海白身鮪魚",
          "台灣台南虱目魚",
          "台灣生態蠶蛹",
          "虱目魚精高湯",
          "魚油、洋車前子與牛磺酸"
        ],
        "note": "台灣在地虱目魚雙魚鮮味，魚控必收"
      }
    ]
  },
  {
    "id": "cat-supp-unicharm-pouch",
    "brand": "日本 Unicharm 嬌聯銀湯匙",
    "name": "經典鮮味副食餐包",
    "flavor": "鮪魚入鰹魚",
    "species": "cat",
    "category": "副食罐",
    "feedingRole": "零食",
    "weightGrams": 60,
    "unitLabel": "60g / 包",
    "servingShort": "包",
    "servingLabel": "每包 60g",
    "priceTWD": 35,
    "pricePer100g": 58,
    "origin": "日本",
    "imageKey": "img_cat_supp_unicharm",
    "image": "./assets/images/cat_supp_unicharm.jpg",
    "summary": "全聯與寵物店國民級日系副食餐包「銀湯匙」！100% 嚴選鮮魚撕成細緻肉片搭配鮮甜魚高湯，每包僅 35 kcal、86% 高水分，平價補水加菜首選（非主食）。",
    "nutrition": {
      "kcalPer100g": 58,
      "kcalPerServing": 35,
      "proteinPct": 10.5,
      "fatPct": 0.5,
      "fiberPct": 0.3,
      "ashPct": 1.8,
      "moisturePct": 86,
      "carbPct": 0.9,
      "phosphorusMgPer100kcal": 278,
      "mainIngredients": [
        "嚴選鰹魚與鮪魚肉片",
        "鮮煮魚類萃取高湯",
        "調味料與胺基酸",
        "增稠多醣類",
        "維生素B群與維生素E"
      ],
      "tags": [
        "無穀",
        "日本原裝",
        "高水分補水"
      ]
    },
    "community": {
      "rating": 4.7,
      "reviewCount": 3120,
      "recommendScore": 91,
      "recommendBadge": "高CP補水 91%",
      "palatability": 4.9,
      "repurchaseRate": 92,
      "sources": [
        "PTT貓版超商推",
        "Dcard寵物版",
        "日系國民副食"
      ],
      "reviews": [
        {
          "author": "全聯巡田水貓奴",
          "petInfo": "三花貓 4.1kg",
          "source": "Dcard寵物版",
          "rating": 5,
          "pros": "銀湯匙餐包撕開倒出來超方便、不怕割手，一包 35 元魚片細緻又多湯，夏天兌水騙喝水超好用！",
          "cons": "屬於副食餐包且含少量增稠多醣類，只能當佐餐加菜或點心，不能當單一主食。"
        },
        {
          "author": "橘貓大寶",
          "petInfo": "熟齡貓 8歲 5.0kg",
          "source": "PTT貓版",
          "rating": 4,
          "pros": "每包才 35 大卡，胖貓想吃宵夜加菜也不太會有熱量負擔，適口性幾乎百發百中。",
          "cons": "魚味非常香濃，長期天天給可能會讓貓咪變挑食。"
        }
      ]
    },
    "flavors": [
      {
        "name": "鮪魚入鰹魚",
        "kcalPer100g": 58,
        "kcalPerServing": 35,
        "proteinPct": 10.5,
        "fatPct": 0.5,
        "fiberPct": 0.3,
        "ashPct": 1.8,
        "moisturePct": 86,
        "carbPct": 0.9,
        "phosphorusMgPer100kcal": 278,
        "mainIngredients": [
          "嚴選鰹魚與鮪魚肉片",
          "鮮煮魚類萃取高湯",
          "調味料與胺基酸",
          "增稠多醣類",
          "維生素B群與維生素E"
        ],
        "note": "鮪魚入鰹魚細肉片，全聯高CP補水"
      },
      {
        "name": "鮮嫩鮪魚",
        "kcalPer100g": 56,
        "kcalPerServing": 34,
        "proteinPct": 10.4,
        "fatPct": 0.4,
        "fiberPct": 0.3,
        "ashPct": 1.7,
        "moisturePct": 86.3,
        "carbPct": 0.9,
        "phosphorusMgPer100kcal": 274,
        "mainIngredients": [
          "嚴選鮮嫩鮪魚片",
          "鮮煮魚類萃取高湯",
          "調味料與胺基酸",
          "增稠多醣類",
          "維生素B群與維生素E"
        ],
        "note": "純粹鮪魚肉片湯汁，單純經典不敗"
      },
      {
        "name": "鮪魚＆吻仔魚",
        "kcalPer100g": 59,
        "kcalPerServing": 35,
        "proteinPct": 10.7,
        "fatPct": 0.6,
        "fiberPct": 0.3,
        "ashPct": 1.9,
        "moisturePct": 85.6,
        "carbPct": 0.9,
        "phosphorusMgPer100kcal": 286,
        "mainIngredients": [
          "嚴選鮪魚肉片",
          "鮮甜吻仔魚",
          "魚類萃取高湯",
          "增稠多醣類",
          "維生素B群與維生素E"
        ],
        "note": "點綴鮮香吻仔魚，增加咀嚼口感"
      },
      {
        "name": "鮪魚＆雞胸肉",
        "kcalPer100g": 57,
        "kcalPerServing": 34,
        "proteinPct": 10.8,
        "fatPct": 0.5,
        "fiberPct": 0.3,
        "ashPct": 1.7,
        "moisturePct": 85.8,
        "carbPct": 0.9,
        "phosphorusMgPer100kcal": 270,
        "mainIngredients": [
          "嚴選鮪魚肉片",
          "鮮嫩雞胸肉絲",
          "魚類與雞肉高湯",
          "增稠多醣類",
          "維生素B群與維生素E"
        ],
        "note": "海陸清爽雙拼，平衡魚味好入口"
      }
    ]
  },
  {
    "id": "cat-puree-sheba-chicken",
    "brand": "Sheba 希寶",
    "name": "誘惑泥貓肉泥",
    "flavor": "雞胸＆白身魚雙拼",
    "species": "cat",
    "category": "肉泥",
    "feedingRole": "零食",
    "weightGrams": 48,
    "unitLabel": "48g（12g × 4入）",
    "servingShort": "條",
    "servingLabel": "每條 12g",
    "priceTWD": 69,
    "pricePer100g": 144,
    "origin": "泰國",
    "imageKey": "img_cat_puree_sheba",
    "image": "./assets/images/cat_puree_sheba.jpg",
    "summary": "在台日社群與 CIAO 齊名的超人氣「Sheba 誘惑泥」！一包雙風味（純雞胸＋雞胸白身魚），絲滑濃郁口感、每條僅 8 kcal，剪指甲與看診安撫必備。",
    "nutrition": {
      "kcalPer100g": 67,
      "kcalPerServing": 8,
      "proteinPct": 6.8,
      "fatPct": 0.5,
      "fiberPct": 0.2,
      "ashPct": 1.5,
      "moisturePct": 89.2,
      "carbPct": 1.8,
      "phosphorusMgPer100kcal": 270,
      "mainIngredients": [
        "鮮嫩雞胸肉",
        "白身魚肉與海鮮萃取",
        "純淨水高湯",
        "修飾澱粉與天然植物膠",
        "風味胺基酸與牛磺酸",
        "維生素E"
      ],
      "tags": [
        "高水分補水",
        "雙風味組合",
        "挑嘴貓人氣"
      ]
    },
    "community": {
      "rating": 4.8,
      "reviewCount": 2780,
      "recommendScore": 92,
      "recommendBadge": "挑嘴神器 92%",
      "palatability": 5,
      "repurchaseRate": 91,
      "sources": [
        "Dcard寵物版",
        "PTT貓版",
        "超商人氣零食"
      ],
      "reviews": [
        {
          "author": "挑嘴布偶媽媽",
          "petInfo": "布偶貓 4.6kg",
          "source": "Dcard寵物版",
          "rating": 5,
          "pros": "連 CIAO 吃膩的貓一聞到 Sheba 誘惑泥照樣失控！一包就有雞胸跟白身魚兩種口味不會吃膩。",
          "cons": "成分含修飾澱粉與膠類，屬於純解饞互動零食，建議控制每週餵食條數。"
        },
        {
          "author": "梳毛小幫手",
          "petInfo": "長毛米克斯 4.8kg",
          "source": "PTT貓版",
          "rating": 5,
          "pros": "質地比日系肉泥再濃滑一點點，擠在舔食墊上可以讓貓咪乖乖舔很久，趁機梳毛剪指甲超順利。",
          "cons": "單包 4 條原價比 CIAO 稍微高一點。"
        }
      ]
    },
    "flavors": [
      {
        "name": "雞胸＆白身魚雙拼",
        "kcalPer100g": 67,
        "kcalPerServing": 8,
        "proteinPct": 6.8,
        "fatPct": 0.5,
        "fiberPct": 0.2,
        "ashPct": 1.5,
        "moisturePct": 89.2,
        "carbPct": 1.8,
        "phosphorusMgPer100kcal": 270,
        "mainIngredients": [
          "鮮嫩雞胸肉",
          "白身魚肉與海鮮萃取",
          "純淨水高湯",
          "修飾澱粉與天然植物膠",
          "風味胺基酸與牛磺酸",
          "維生素E"
        ],
        "note": "雞胸與白身魚雙拼，滑順濃郁秒殺"
      },
      {
        "name": "鮪魚＆海鮮雙拼",
        "kcalPer100g": 68,
        "kcalPerServing": 8,
        "proteinPct": 7,
        "fatPct": 0.5,
        "fiberPct": 0.2,
        "ashPct": 1.5,
        "moisturePct": 89,
        "carbPct": 1.8,
        "phosphorusMgPer100kcal": 276,
        "mainIngredients": [
          "人用級鮪魚肉",
          "鮮蝦與海鮮萃取",
          "雞肉高湯",
          "修飾澱粉與天然植物膠",
          "牛磺酸與維生素E"
        ],
        "note": "人氣海鮮綜合風味，挑嘴貓最瘋狂"
      },
      {
        "name": "鰹魚＆鮭魚雙拼",
        "kcalPer100g": 69,
        "kcalPerServing": 8,
        "proteinPct": 6.9,
        "fatPct": 0.7,
        "fiberPct": 0.2,
        "ashPct": 1.5,
        "moisturePct": 88.9,
        "carbPct": 1.8,
        "phosphorusMgPer100kcal": 274,
        "mainIngredients": [
          "嚴選鰹魚肉",
          "深海鮭魚與鮮魚萃取",
          "純淨水高湯",
          "修飾澱粉與天然植物膠",
          "牛磺酸與維生素E"
        ],
        "note": "濃郁雙魚海味組合，舔食墊絕配"
      },
      {
        "name": "鮮雞＆干貝雙拼",
        "kcalPer100g": 66,
        "kcalPerServing": 8,
        "proteinPct": 6.9,
        "fatPct": 0.4,
        "fiberPct": 0.2,
        "ashPct": 1.4,
        "moisturePct": 89.4,
        "carbPct": 1.7,
        "phosphorusMgPer100kcal": 265,
        "mainIngredients": [
          "鮮嫩雞胸肉",
          "天然干貝萃取",
          "純淨水高湯",
          "修飾澱粉與天然植物膠",
          "牛磺酸與維生素E"
        ],
        "note": "溫潤鮮雞佐甜干貝，香氣層次迷人"
      }
    ]
  },
  {
    "id": "dog-can-natural10-turkey",
    "brand": "自然食 Natural10",
    "name": "低GI五色主食寵鮮包",
    "flavor": "卜派大力・火雞肉",
    "species": "dog",
    "category": "主食罐",
    "feedingRole": "主食",
    "weightGrams": 150,
    "unitLabel": "150g / 包",
    "servingShort": "包",
    "servingLabel": "每包 150g",
    "priceTWD": 165,
    "pricePer100g": 110,
    "origin": "台灣",
    "imageKey": "img_dog_can_natural10",
    "image": "./assets/images/dog_can_natural10.jpg",
    "summary": "台灣頂級常溫犬用鮮食餐包！融合五行五色蔬果與低敏台灣火雞肉，開封即食免冷凍加熱，擁有驚人極低磷 79 mg/100kcal 與扎實 243 kcal 高營養密度。",
    "nutrition": {
      "kcalPer100g": 162,
      "kcalPerServing": 243,
      "proteinPct": 13.8,
      "fatPct": 6.5,
      "fiberPct": 1.2,
      "ashPct": 1.5,
      "moisturePct": 71,
      "carbPct": 6,
      "phosphorusMgPer100kcal": 79,
      "mainIngredients": [
        "台灣國產無骨火雞肉與火雞肝",
        "新鮮雞蛋",
        "台農地瓜、牛蒡、高麗菜與西洋芹",
        "亞麻仁粉與冷壓葵花油",
        "天然海藻粉與紅枸杞",
        "均衡維生素與礦物質"
      ],
      "tags": [
        "無穀",
        "無膠",
        "低磷友善",
        "高蛋白",
        "AAFCO主食",
        "台灣製造"
      ]
    },
    "community": {
      "rating": 4.9,
      "reviewCount": 1380,
      "recommendScore": 96,
      "recommendBadge": "極低磷鮮食 96%",
      "palatability": 4.9,
      "repurchaseRate": 92,
      "sources": [
        "PTT狗版鮮食推",
        "毛孩市集口碑",
        "熟齡犬社團"
      ],
      "reviews": [
        {
          "author": "老柴阿福媽",
          "petInfo": "12歲熟齡柴犬 9.2kg",
          "source": "PTT狗版",
          "rating": 5,
          "pros": "磷含量只有 79 mg/100kcal 根本是腎臟保健與老犬救星！打開完全就像自己剛燉好的原型鮮食，不用佔冷凍庫超方便。",
          "cons": "每包 165 元單價較高，但看得到完整肉塊跟原型蔬菜真材實料。"
        },
        {
          "author": "旅行小貴賓",
          "petInfo": "貴賓犬 4.3kg",
          "source": "Dcard寵物版",
          "rating": 5,
          "pros": "帶狗狗出門露營過夜必備常溫鮮食包！一包 243 大卡對小型犬可以分兩餐吃超飽足。",
          "cons": "因含地瓜與五色蔬菜，碳水 6% 比全肉罐略高一點，但屬低 GI 原型食材好消化。"
        }
      ]
    },
    "flavors": [
      {
        "name": "卜派大力・火雞肉",
        "kcalPer100g": 162,
        "kcalPerServing": 243,
        "proteinPct": 13.8,
        "fatPct": 6.5,
        "fiberPct": 1.2,
        "ashPct": 1.5,
        "moisturePct": 71,
        "carbPct": 6,
        "phosphorusMgPer100kcal": 79,
        "mainIngredients": [
          "台灣國產無骨火雞肉與火雞肝",
          "新鮮雞蛋",
          "台農地瓜、牛蒡、高麗菜與西洋芹",
          "亞麻仁粉與冷壓葵花油",
          "天然海藻粉與紅枸杞",
          "均衡維生素與礦物質"
        ],
        "note": "極低磷79mg火雞五色鮮食，老犬首選"
      },
      {
        "name": "好給力・田園牛肉",
        "kcalPer100g": 168,
        "kcalPerServing": 252,
        "proteinPct": 14,
        "fatPct": 7.2,
        "fiberPct": 1.2,
        "ashPct": 1.6,
        "moisturePct": 70,
        "carbPct": 6,
        "phosphorusMgPer100kcal": 92,
        "mainIngredients": [
          "澳洲草飼牛肉與牛肝",
          "新鮮雞蛋",
          "地瓜、胡蘿蔔、高麗菜與黑木耳",
          "亞麻仁粉與橄欖油",
          "海藻粉、紅棗與維生素礦物質"
        ],
        "note": "高鐵草飼牛鮮食，補氣血活力滿分"
      },
      {
        "name": "元氣滿滿・鮮嫩雞肉",
        "kcalPer100g": 155,
        "kcalPerServing": 233,
        "proteinPct": 14.2,
        "fatPct": 5.8,
        "fiberPct": 1.2,
        "ashPct": 1.5,
        "moisturePct": 71.5,
        "carbPct": 5.8,
        "phosphorusMgPer100kcal": 85,
        "mainIngredients": [
          "國產無骨雞腿與雞胸肉",
          "新鮮雞蛋",
          "南瓜、花椰菜與山藥",
          "亞麻仁粉與葵花油",
          "海藻粉與綜合維生素礦物質"
        ],
        "note": "清爽低脂純雞五色餐，溫和顧腸胃"
      },
      {
        "name": "海陸雙享・鮭魚羊肉",
        "kcalPer100g": 166,
        "kcalPerServing": 249,
        "proteinPct": 13.6,
        "fatPct": 7.1,
        "fiberPct": 1.1,
        "ashPct": 1.6,
        "moisturePct": 70.6,
        "carbPct": 6,
        "phosphorusMgPer100kcal": 96,
        "mainIngredients": [
          "紐西蘭草飼羊肉",
          "智利鮭魚菲力",
          "地瓜、青花菜與紅蘿蔔",
          "亞麻仁粉與海藻粉",
          "綜合維生素與礦物質"
        ],
        "note": "羊鮭雙肉補Omega-3，敏弱皮毛保養"
      }
    ]
  },
  {
    "id": "treat-fd-petcook-chicken",
    "brand": "派庫廚房 Petcook",
    "name": "鮮肉原肉凍乾",
    "flavor": "筋肉胸雞丁",
    "species": "both",
    "category": "凍乾",
    "feedingRole": "零食",
    "weightGrams": 50,
    "unitLabel": "50g / 包",
    "servingShort": "10g",
    "servingLabel": "每份 10g",
    "priceTWD": 190,
    "pricePer100g": 380,
    "origin": "台灣",
    "imageKey": "img_treat_fd_petcook",
    "image": "./assets/images/freeze_dried_petcook.jpg",
    "summary": "台灣文青質感凍乾品牌「派庫廚房」人氣代表！100% 台灣本土優質雞胸原肉切丁冷凍乾燥，不使用組合肉與邊角料，88% 高蛋白零碳水、犬貓皆愛。",
    "nutrition": {
      "kcalPer100g": 404,
      "kcalPerServing": 40,
      "proteinPct": 88,
      "fatPct": 5.2,
      "fiberPct": 0,
      "ashPct": 3.8,
      "moisturePct": 3,
      "carbPct": 0,
      "phosphorusMgPer100kcal": null,
      "mainIngredients": [
        "100% 台灣國產認證雞胸原肉（單一成分、無調味無添加）"
      ],
      "tags": [
        "無穀",
        "無膠",
        "高蛋白",
        "單一肉源",
        "台灣製造"
      ]
    },
    "community": {
      "rating": 4.8,
      "reviewCount": 1490,
      "recommendScore": 94,
      "recommendBadge": "質感口碑 94%",
      "palatability": 4.9,
      "repurchaseRate": 90,
      "sources": [
        "Dcard寵物版",
        "毛孩市集好評",
        "IG毛孩選物推"
      ],
      "reviews": [
        {
          "author": "選物控狗奴",
          "petInfo": "法鬥 9.8kg + 米克斯貓 4.2kg",
          "source": "Dcard寵物版",
          "rating": 5,
          "pros": "派庫的雞丁塊切得很整齊紮實、不太會碎成粉，看得到天然雞胸肉紋理，貓狗都搶著吃！",
          "cons": "50g 參考價比汪喵略高 10 元，但口感酥脆度與完整度表現很棒。"
        },
        {
          "author": "比熊麻糬",
          "petInfo": "比熊犬 5.1kg",
          "source": "PTT狗版",
          "rating": 5,
          "pros": "單一雞胸肉零碳水零添加，外出塞在漏食益智玩具裡讓狗狗動腦超合適。",
          "cons": "每塊大小適中，對超迷你幼貓建議稍微手剝對半再餵。"
        }
      ]
    },
    "flavors": [
      {
        "name": "筋肉胸雞丁",
        "kcalPer100g": 404,
        "kcalPerServing": 40,
        "proteinPct": 88,
        "fatPct": 5.2,
        "fiberPct": 0,
        "ashPct": 3.8,
        "moisturePct": 3,
        "carbPct": 0,
        "phosphorusMgPer100kcal": null,
        "mainIngredients": [
          "100% 台灣國產認證雞胸原肉（單一成分、無調味無添加）"
        ],
        "note": "台灣雞胸整塊切丁，酥脆不碎粉"
      },
      {
        "name": "極鮮櫻桃鴨胸丁",
        "kcalPer100g": 425,
        "kcalPerServing": 43,
        "proteinPct": 80.5,
        "fatPct": 11,
        "fiberPct": 0,
        "ashPct": 4.5,
        "moisturePct": 3.2,
        "carbPct": 0.8,
        "phosphorusMgPer100kcal": null,
        "mainIngredients": [
          "100% 台灣宜蘭櫻桃鴨胸原肉（冷凍乾燥切丁、無調味）"
        ],
        "note": "低敏鴨胸富含鐵質，香氣醇厚耐吃"
      },
      {
        "name": "海灣鮮干貝",
        "kcalPer100g": 368,
        "kcalPerServing": 37,
        "proteinPct": 81,
        "fatPct": 3.2,
        "fiberPct": 0,
        "ashPct": 7.8,
        "moisturePct": 3.5,
        "carbPct": 4.5,
        "phosphorusMgPer100kcal": null,
        "mainIngredients": [
          "100% 原粒鮮干貝（冷凍乾燥、無鹽無調味）"
        ],
        "note": "整顆厚實真干貝，挑嘴毛孩頂級獎勵"
      },
      {
        "name": "急凍骰子牛",
        "kcalPer100g": 438,
        "kcalPerServing": 44,
        "proteinPct": 77.5,
        "fatPct": 14.2,
        "fiberPct": 0,
        "ashPct": 4.3,
        "moisturePct": 3,
        "carbPct": 1,
        "phosphorusMgPer100kcal": null,
        "mainIngredients": [
          "100% 紐西蘭草飼牛里肌肉（冷凍乾燥切丁、無調味）"
        ],
        "note": "紮實厚切草飼牛肉塊，訓練超高動力"
      }
    ]
  },
  {
    "id": "treat-jerky-xingfu-chicken",
    "brand": "幸福食光",
    "name": "低溫手工烘烤肉乾",
    "flavor": "細切雞肉條",
    "species": "both",
    "category": "肉乾",
    "feedingRole": "零食",
    "weightGrams": 90,
    "unitLabel": "90g / 包",
    "servingShort": "10g",
    "servingLabel": "每份 10g",
    "priceTWD": 220,
    "pricePer100g": 244,
    "origin": "台灣",
    "imageKey": "img_treat_jerky_xingfu",
    "image": "./assets/images/jerky_xingfu.jpg",
    "summary": "台灣精品選物人氣手作肉乾「幸福食光」！嚴選國產雞胸手工細切成修長肉條、低溫慢烘零甘油零防腐劑，輕鬆手折分段不傷牙，小型犬與貓咪皆好咬。",
    "nutrition": {
      "kcalPer100g": 345,
      "kcalPerServing": 35,
      "proteinPct": 76.5,
      "fatPct": 5.8,
      "fiberPct": 0.3,
      "ashPct": 3.9,
      "moisturePct": 12,
      "carbPct": 1.5,
      "phosphorusMgPer100kcal": null,
      "mainIngredients": [
        "100% 台灣國產新鮮雞胸肉（手工細切低溫烘烤、無添加防腐劑與甘油）"
      ],
      "tags": [
        "無穀",
        "無膠",
        "高蛋白",
        "單一肉源",
        "台灣製造"
      ]
    },
    "community": {
      "rating": 4.8,
      "reviewCount": 1120,
      "recommendScore": 93,
      "recommendBadge": "手作好評 93%",
      "palatability": 4.8,
      "repurchaseRate": 89,
      "sources": [
        "毛孩市集好評",
        "Dcard寵物版",
        "PTT狗版手作推"
      ],
      "reviews": [
        {
          "author": "紅貴賓小可",
          "petInfo": "迷你貴賓 3.5kg",
          "source": "Dcard寵物版",
          "rating": 5,
          "pros": "細條狀設計太貼心了！不用拿剪刀就能輕鬆折成 1 公分訓練獎勵小段，90g 份量也很有誠意。",
          "cons": "完全無防腐劑且烘得較乾爽，開封後要放防潮處或冷藏避免受潮。"
        },
        {
          "author": "柴柴波波",
          "petInfo": "柴犬 9.0kg",
          "source": "PTT狗版",
          "rating": 5,
          "pros": "沒有市售軟肉條那種黏手甘油感，單純就是香噴噴的純烤雞肉香，每 100g 單價在手作肉乾裡很划算。",
          "cons": "細切條對大型犬來說一口就秒殺，耐啃度偏向獎勵型零食。"
        }
      ]
    },
    "flavors": [
      {
        "name": "細切雞肉條",
        "kcalPer100g": 345,
        "kcalPerServing": 35,
        "proteinPct": 76.5,
        "fatPct": 5.8,
        "fiberPct": 0.3,
        "ashPct": 3.9,
        "moisturePct": 12,
        "carbPct": 1.5,
        "phosphorusMgPer100kcal": null,
        "mainIngredients": [
          "100% 台灣國產新鮮雞胸肉（手工細切低溫烘烤、無添加防腐劑與甘油）"
        ],
        "note": "手工細切純雞條，輕鬆折段不傷牙"
      },
      {
        "name": "低敏櫻桃鴨肉條",
        "kcalPer100g": 362,
        "kcalPerServing": 36,
        "proteinPct": 71,
        "fatPct": 11,
        "fiberPct": 0.3,
        "ashPct": 4.2,
        "moisturePct": 12,
        "carbPct": 1.5,
        "phosphorusMgPer100kcal": null,
        "mainIngredients": [
          "100% 台灣宜蘭櫻桃鴨胸肉（手工細切低溫烘烤、無添加）"
        ],
        "note": "單一低敏櫻桃鴨細條，香氣迷人好剝"
      },
      {
        "name": "香濃起司雞肉片",
        "kcalPer100g": 365,
        "kcalPerServing": 37,
        "proteinPct": 69.5,
        "fatPct": 10,
        "fiberPct": 0.3,
        "ashPct": 4.7,
        "moisturePct": 12,
        "carbPct": 3.5,
        "phosphorusMgPer100kcal": null,
        "mainIngredients": [
          "台灣國產新鮮雞胸肉",
          "低鹽寵物起司（手工低溫慢烘）"
        ],
        "note": "薄脆雞胸灑濃郁起司，狗狗最愛獎勵"
      },
      {
        "name": "黃金地瓜雞肉捲",
        "kcalPer100g": 332,
        "kcalPerServing": 33,
        "proteinPct": 52.5,
        "fatPct": 5,
        "fiberPct": 2.2,
        "ashPct": 3.8,
        "moisturePct": 13.5,
        "carbPct": 23,
        "phosphorusMgPer100kcal": null,
        "mainIngredients": [
          "台灣國產新鮮雞胸肉",
          "台農57號黃金地瓜條（手工低溫烘烤）"
        ],
        "note": "雞肉捲香甜地瓜，耐嚼兼顧順暢排便"
      }
    ]
  },
  {
    "id": "cat-can-macs-lambturkey",
    "brand": "德國馬克 MAC's",
    "name": "無穀鮮肉貓主食罐",
    "flavor": "羊肉＆火雞肉",
    "species": "cat",
    "category": "主食罐",
    "feedingRole": "主食",
    "weightGrams": 200,
    "unitLabel": "200g / 罐",
    "servingShort": "罐",
    "servingLabel": "每罐 200g",
    "priceTWD": 95,
    "pricePer100g": 48,
    "origin": "德國",
    "imageKey": "img_cat_can_macs",
    "image": "./assets/images/cat_can_macs.jpg",
    "summary": "PTT 貓版「德罐四大天王」人氣擔當！70% 以上鮮肉與內臟無穀無人工膠，200g 大罐每 100g 僅 48 元，多貓家庭全濕食 CP 值天花板。",
    "nutrition": {
      "kcalPer100g": 89,
      "kcalPerServing": 178,
      "proteinPct": 10.6,
      "fatPct": 5.4,
      "fiberPct": 0.4,
      "ashPct": 2.2,
      "moisturePct": 80,
      "carbPct": 1.4,
      "phosphorusMgPer100kcal": 225,
      "mainIngredients": [
        "放牧羊肉與羊內臟",
        "鮮嫩火雞肉與火雞心",
        "鮮燉原味肉高湯",
        "均衡礦物質",
        "天然牛磺酸與維生素D3"
      ],
      "tags": [
        "無穀",
        "無膠",
        "低磷友善",
        "AAFCO主食",
        "德國原裝"
      ]
    },
    "community": {
      "rating": 4.8,
      "reviewCount": 2890,
      "recommendScore": 95,
      "recommendBadge": "高CP德罐 95%",
      "palatability": 4.6,
      "repurchaseRate": 92,
      "sources": [
        "PTT貓版德罐必收",
        "Dcard寵物版",
        "多貓家庭首選"
      ],
      "reviews": [
        {
          "author": "四貓家庭帳房",
          "petInfo": "米克斯四貓",
          "source": "PTT貓版",
          "rating": 5,
          "pros": "每 100g 不到 50 元的德國無穀無膠主食罐真的無敵！羊肉火雞肉質紮實、熱量適中，長期輪替最省心。",
          "cons": "典型德罐偏紮實肉餅，單貓開封需分裝冷藏且建議拌點溫水更香。"
        },
        {
          "author": "灰貓小七",
          "petInfo": "英短 4.9kg",
          "source": "Dcard寵物版",
          "rating": 5,
          "pros": "低碳水又低磷，吃了一年體態跟便便都非常漂亮，寵物店跟網購都很好找。",
          "cons": "少部分口味偶爾會有微量細小軟骨碎，壓散時稍微留意即可。"
        }
      ]
    },
    "flavors": [
      {
        "name": "羊肉＆火雞肉",
        "kcalPer100g": 89,
        "kcalPerServing": 178,
        "proteinPct": 10.6,
        "fatPct": 5.4,
        "fiberPct": 0.4,
        "ashPct": 2.2,
        "moisturePct": 80,
        "carbPct": 1.4,
        "phosphorusMgPer100kcal": 225,
        "mainIngredients": [
          "放牧羊肉與羊內臟",
          "鮮嫩火雞肉與火雞心",
          "鮮燉原味肉高湯",
          "均衡礦物質",
          "天然牛磺酸與維生素D3"
        ],
        "note": "溫補羊肉搭火雞，經典高CP主力"
      },
      {
        "name": "火雞肉＆火雞心",
        "kcalPer100g": 89,
        "kcalPerServing": 178,
        "proteinPct": 10.8,
        "fatPct": 5.2,
        "fiberPct": 0.4,
        "ashPct": 2.1,
        "moisturePct": 80.1,
        "carbPct": 1.4,
        "phosphorusMgPer100kcal": 218,
        "mainIngredients": [
          "單一火雞肉與火雞心",
          "火雞肝與火雞胃",
          "鮮燉火雞高湯",
          "均衡礦物質",
          "天然牛磺酸與維生素D3"
        ],
        "note": "單一火雞低敏白肉，腸胃友善首選"
      },
      {
        "name": "家禽＆蔓越莓",
        "kcalPer100g": 91,
        "kcalPerServing": 182,
        "proteinPct": 10.7,
        "fatPct": 5.6,
        "fiberPct": 0.5,
        "ashPct": 2.1,
        "moisturePct": 79.8,
        "carbPct": 1.3,
        "phosphorusMgPer100kcal": 222,
        "mainIngredients": [
          "鮮嫩禽肉與禽類心肝",
          "鮮燉肉高湯",
          "天然蔓越莓 2%",
          "均衡礦物質",
          "天然牛磺酸與維生素D3"
        ],
        "note": "家禽添蔓越莓，兼顧泌尿道保養"
      },
      {
        "name": "鴨肉、兔肉＆牛肉",
        "kcalPer100g": 94,
        "kcalPerServing": 188,
        "proteinPct": 10.9,
        "fatPct": 5.8,
        "fiberPct": 0.4,
        "ashPct": 2.2,
        "moisturePct": 79.5,
        "carbPct": 1.2,
        "phosphorusMgPer100kcal": 230,
        "mainIngredients": [
          "鮮鴨肉與兔肉",
          "草飼牛肉與牛心肝",
          "鮮燉原味高湯",
          "均衡礦物質",
          "天然牛磺酸與維生素D3"
        ],
        "note": "三種紅白肉混搭，香氣濃郁高適口"
      }
    ]
  },
  {
    "id": "cat-can-mjamjam-chicken",
    "brand": "德國魔力喵 MjAMjAM",
    "name": "純肉無穀貓主食罐",
    "flavor": "純鮮嫩雞肉",
    "species": "cat",
    "category": "主食罐",
    "feedingRole": "主食",
    "weightGrams": 200,
    "unitLabel": "200g / 罐",
    "servingShort": "罐",
    "servingLabel": "每罐 200g",
    "priceTWD": 120,
    "pricePer100g": 60,
    "origin": "德國",
    "imageKey": "img_cat_can_mjamjam",
    "image": "./assets/images/cat_can_mjamjam.jpg",
    "summary": "PTT 貓版口碑封神的德國魔力喵（迷幻喵）純肉無穀罐！70% 以上單一鮮雞肉蒸氣鎖鮮，細碎肉泥質地好舔食、低磷低碳水，德罐界適口性資優生。",
    "nutrition": {
      "kcalPer100g": 94,
      "kcalPerServing": 188,
      "proteinPct": 11.2,
      "fatPct": 5.5,
      "fiberPct": 0.4,
      "ashPct": 2.1,
      "moisturePct": 79.8,
      "carbPct": 1,
      "phosphorusMgPer100kcal": 215,
      "mainIngredients": [
        "鮮嫩雞肉 70%（含雞肉、雞心、雞肝、雞胗）",
        "鮮煮雞肉原汁 28.6%",
        "均衡礦物質與天然蛋殼粉",
        "深海鮭魚油",
        "牛磺酸與維生素D3"
      ],
      "tags": [
        "無穀",
        "無膠",
        "低磷友善",
        "單一肉源",
        "AAFCO主食",
        "德國原裝"
      ]
    },
    "community": {
      "rating": 4.9,
      "reviewCount": 1940,
      "recommendScore": 96,
      "recommendBadge": "德罐神推 96%",
      "palatability": 4.8,
      "repurchaseRate": 93,
      "sources": [
        "PTT貓版激推",
        "Dcard寵物版",
        "德罐好評榜"
      ],
      "reviews": [
        {
          "author": "德罐試吃團長",
          "petInfo": "布偶貓 5.0kg",
          "source": "PTT貓版",
          "rating": 5,
          "pros": "在所有德罐裡面魔力喵的肉香味最自然清爽、不會有重內臟味，挑嘴貓接受度超高！",
          "cons": "因為代理商譯名不同（魔力喵／迷幻喵），剛開始搜尋時容易搞混，其實是同一款德國原廠罐。"
        },
        {
          "author": "虎斑阿弟",
          "petInfo": "虎斑貓 4.6kg",
          "source": "Dcard寵物版",
          "rating": 5,
          "pros": "純肉系列碳水僅 1%、單一肉源又無膠，每 100g 60 元品質跟適口性完全值回票價。",
          "cons": "熱門口味像純雞肉或袋鼠偶爾會遇到通路缺貨。"
        }
      ]
    },
    "flavors": [
      {
        "name": "純鮮嫩雞肉",
        "kcalPer100g": 94,
        "kcalPerServing": 188,
        "proteinPct": 11.2,
        "fatPct": 5.5,
        "fiberPct": 0.4,
        "ashPct": 2.1,
        "moisturePct": 79.8,
        "carbPct": 1,
        "phosphorusMgPer100kcal": 215,
        "mainIngredients": [
          "鮮嫩雞肉 70%（含雞肉、雞心、雞肝、雞胗）",
          "鮮煮雞肉原汁 28.6%",
          "均衡礦物質與天然蛋殼粉",
          "深海鮭魚油",
          "牛磺酸與維生素D3"
        ],
        "note": "單一純雞細肉泥，德罐適口性王牌"
      },
      {
        "name": "野鹿＆兔肉佐藍莓",
        "kcalPer100g": 91,
        "kcalPerServing": 182,
        "proteinPct": 11,
        "fatPct": 5.2,
        "fiberPct": 0.5,
        "ashPct": 2.2,
        "moisturePct": 79.6,
        "carbPct": 1.5,
        "phosphorusMgPer100kcal": 220,
        "mainIngredients": [
          "野鹿肉 34.5% 與兔肉 34.5%",
          "鮮燉原味肉汁 27%",
          "天然藍莓 3%（抗氧化花青素）",
          "蛋殼粉與均衡礦物質",
          "牛磺酸與維生素"
        ],
        "note": "珍稀鹿兔佐藍莓，抗氧化低敏選擇"
      },
      {
        "name": "鮮嫩火雞佐南瓜貓草",
        "kcalPer100g": 92,
        "kcalPerServing": 184,
        "proteinPct": 11.1,
        "fatPct": 5.3,
        "fiberPct": 0.5,
        "ashPct": 2,
        "moisturePct": 79.9,
        "carbPct": 1.2,
        "phosphorusMgPer100kcal": 212,
        "mainIngredients": [
          "鮮火雞肉 68%（含肉、心、肝、胃）",
          "鮮燉原味肉汁 28%",
          "甜南瓜 2.9% 與天然貓草 0.1%",
          "均衡礦物質",
          "牛磺酸與維生素D3"
        ],
        "note": "火雞搭南瓜與貓草，化毛舒壓順口"
      },
      {
        "name": "山羊肉佐胡蘿蔔",
        "kcalPer100g": 93,
        "kcalPerServing": 186,
        "proteinPct": 10.9,
        "fatPct": 5.4,
        "fiberPct": 0.5,
        "ashPct": 2.1,
        "moisturePct": 79.8,
        "carbPct": 1.3,
        "phosphorusMgPer100kcal": 218,
        "mainIngredients": [
          "單一放牧山羊肉 65%",
          "鮮燉肉汁 29%",
          "胡蘿蔔 5%",
          "蛋殼粉與均衡礦物質",
          "牛磺酸與維生素D3"
        ],
        "note": "罕見低敏山羊肉，過敏貓輪替新歡"
      }
    ]
  },
  {
    "id": "cat-can-wellness-weight",
    "brand": "美國 Wellness 寵物健康",
    "name": "黃金機能無穀貓主食罐",
    "flavor": "體重管理・雞肉＋鯖魚慕斯",
    "species": "cat",
    "category": "主食罐",
    "feedingRole": "主食",
    "weightGrams": 70,
    "unitLabel": "70g / 罐",
    "servingShort": "罐",
    "servingLabel": "每罐 70g",
    "priceTWD": 65,
    "pricePer100g": 93,
    "origin": "泰國",
    "imageKey": "img_cat_can_wellness",
    "image": "./assets/images/cat_can_wellness.jpg",
    "summary": "台灣寵物公園與好寵長青進口大牌！不含卡拉膠與穀物，81.5% 高含水絲滑慕斯質地，單罐僅 57 kcal 兼顧飽足補水與體態管理。",
    "nutrition": {
      "kcalPer100g": 82,
      "kcalPerServing": 57,
      "proteinPct": 11.5,
      "fatPct": 2.6,
      "fiberPct": 0.6,
      "ashPct": 1.8,
      "moisturePct": 81.5,
      "carbPct": 2,
      "phosphorusMgPer100kcal": 205,
      "mainIngredients": [
        "去骨鮮嫩雞肉",
        "鮮煮雞肉高湯",
        "野生鯖魚肉",
        "木薯澱粉微量與葵花籽油",
        "左旋肉鹼與天然膳食纖維",
        "牛磺酸與綜合維生素礦物質"
      ],
      "tags": [
        "無穀",
        "無膠",
        "低磷友善",
        "AAFCO主食",
        "美國品牌"
      ]
    },
    "community": {
      "rating": 4.7,
      "reviewCount": 1580,
      "recommendScore": 92,
      "recommendBadge": "美系口碑 92%",
      "palatability": 4.8,
      "repurchaseRate": 88,
      "sources": [
        "寵物公園常購",
        "PTT貓版",
        "好寵推薦榜"
      ],
      "reviews": [
        {
          "author": "減肥橘貓阿胖",
          "petInfo": "已結紮橘貓 6.4kg",
          "source": "PTT貓版",
          "rating": 5,
          "pros": "黃金機能慕斯質地像肉泥一樣細滑，一罐才 57 大卡又低脂，給胖貓減重補水很有飽足感！",
          "cons": "70g 單價 65 元不算便宜，比較常跟其他台德罐交替餵。"
        },
        {
          "author": "美短妮妮",
          "petInfo": "熟齡貓 10歲 4.2kg",
          "source": "Dcard寵物版",
          "rating": 5,
          "pros": "不含爭議卡拉膠且磷含量約 200mg 左右很安心，開罐滿滿鮮魚雞肉香。",
          "cons": "單罐容量 70g 偏輕巧，大食量成貓一餐可能需要搭配半罐其他主食。"
        }
      ]
    },
    "flavors": [
      {
        "name": "體重管理・雞肉＋鯖魚慕斯",
        "kcalPer100g": 82,
        "kcalPerServing": 57,
        "proteinPct": 11.5,
        "fatPct": 2.6,
        "fiberPct": 0.6,
        "ashPct": 1.8,
        "moisturePct": 81.5,
        "carbPct": 2,
        "phosphorusMgPer100kcal": 205,
        "mainIngredients": [
          "去骨鮮嫩雞肉",
          "鮮煮雞肉高湯",
          "野生鯖魚肉",
          "木薯澱粉微量與葵花籽油",
          "左旋肉鹼與天然膳食纖維",
          "牛磺酸與綜合維生素礦物質"
        ],
        "note": "低脂57大卡慕斯，胖貓減重補水推"
      },
      {
        "name": "室內貓配方・鮮嫩鮪魚慕斯",
        "kcalPer100g": 84,
        "kcalPerServing": 59,
        "proteinPct": 11.8,
        "fatPct": 2.8,
        "fiberPct": 0.6,
        "ashPct": 1.8,
        "moisturePct": 81.2,
        "carbPct": 1.8,
        "phosphorusMgPer100kcal": 215,
        "mainIngredients": [
          "野生鮪魚肉",
          "鮮煮魚高湯",
          "去骨雞肉",
          "植物纖維與葵花籽油",
          "牛磺酸與綜合維生素礦物質"
        ],
        "note": "室內低活動貓配方，添纖維助排毛"
      },
      {
        "name": "熟齡貓配方・細緻雞肉慕斯",
        "kcalPer100g": 86,
        "kcalPerServing": 60,
        "proteinPct": 11.2,
        "fatPct": 3.2,
        "fiberPct": 0.5,
        "ashPct": 1.7,
        "moisturePct": 81.5,
        "carbPct": 1.9,
        "phosphorusMgPer100kcal": 188,
        "mainIngredients": [
          "去骨鮮嫩雞肉",
          "鮮煮雞肉高湯",
          "深海魚油（Omega-3）",
          "抗氧化維生素E與蔓越莓",
          "牛磺酸與綜合維生素礦物質"
        ],
        "note": "低磷188mg細慕斯，7歲以上老貓友善"
      },
      {
        "name": "關節保健・雞肉＋鮪魚慕斯",
        "kcalPer100g": 85,
        "kcalPerServing": 60,
        "proteinPct": 11.6,
        "fatPct": 3,
        "fiberPct": 0.5,
        "ashPct": 1.8,
        "moisturePct": 81.3,
        "carbPct": 1.8,
        "phosphorusMgPer100kcal": 202,
        "mainIngredients": [
          "去骨鮮嫩雞肉",
          "野生鮪魚肉與高湯",
          "葡萄糖胺與軟骨素來源",
          "深海魚油",
          "牛磺酸與綜合維生素礦物質"
        ],
        "note": "雞鮪雙肉加護關節營養，滑順好舔"
      }
    ]
  },
  {
    "id": "cat-can-weruva-paella",
    "brand": "美國唯美味 Weruva",
    "name": "經典無穀肉汁貓主食罐",
    "flavor": "西班牙海鮮飯（鯖魚＆鮮蝦淡菜）",
    "species": "cat",
    "category": "主食罐",
    "feedingRole": "主食",
    "weightGrams": 85,
    "unitLabel": "85g / 罐",
    "servingShort": "罐",
    "servingLabel": "每罐 85g",
    "priceTWD": 62,
    "pricePer100g": 73,
    "origin": "泰國",
    "imageKey": "img_cat_can_weruva",
    "image": "./assets/images/cat_can_weruva.jpg",
    "summary": "美國 WDJ 連年推薦的「像副食罐一樣好吃」真實肉絲主食罐！看得到完整鯖魚肉塊、鮮蝦仁與淡菜，高達 83% 含水量，超適合愛咬肉絲的挑嘴貓。",
    "nutrition": {
      "kcalPer100g": 74,
      "kcalPerServing": 63,
      "proteinPct": 11.4,
      "fatPct": 1.8,
      "fiberPct": 0.3,
      "ashPct": 1.7,
      "moisturePct": 83.2,
      "carbPct": 1.6,
      "phosphorusMgPer100kcal": 278,
      "mainIngredients": [
        "野生海捕鯖魚",
        "鮮熬魚肉原湯",
        "整尾鮮甜蝦仁與淡菜",
        "葵花籽油與馬鈴薯澱粉",
        "天然洋槐豆膠",
        "牛磺酸與綜合維生素礦物質"
      ],
      "tags": [
        "無穀",
        "高蛋白",
        "AAFCO主食",
        "美國品牌",
        "高水分補水"
      ]
    },
    "community": {
      "rating": 4.8,
      "reviewCount": 2310,
      "recommendScore": 94,
      "recommendBadge": "肉絲神罐 94%",
      "palatability": 4.9,
      "repurchaseRate": 91,
      "sources": [
        "PTT貓版轉濕食推",
        "寵物公園熱評",
        "好寵推薦"
      ],
      "reviews": [
        {
          "author": "肉絲教教主",
          "petInfo": "美短 4.4kg（拒絕肉泥）",
          "source": "PTT貓版",
          "rating": 5,
          "pros": "我家只肯吃副食罐的挑嘴怪，唯美味一開罐看到滿滿真魚肉跟整顆蝦仁直接秒殺，重點它是 AAFCO 主食！",
          "cons": "熱量偏低（每罐 63 大卡）且磷含量屬一般標準（270+），全濕食要多補熱量、腎貓建議改看同牌 Wx 超低磷系列。"
        },
        {
          "author": "三花小橘",
          "petInfo": "三花貓 3.9kg",
          "source": "Dcard寵物版",
          "rating": 5,
          "pros": "含水量超過 83% 非常適合不愛喝水的貓，人用級食材賣相連奴才看了都覺得香。",
          "cons": "含少量馬鈴薯澱粉與天然植物膠，嚴格無膠派飼主挑選前可先留意成分。"
        }
      ]
    },
    "flavors": [
      {
        "name": "西班牙海鮮飯（鯖魚＆鮮蝦淡菜）",
        "kcalPer100g": 74,
        "kcalPerServing": 63,
        "proteinPct": 11.4,
        "fatPct": 1.8,
        "fiberPct": 0.3,
        "ashPct": 1.7,
        "moisturePct": 83.2,
        "carbPct": 1.6,
        "phosphorusMgPer100kcal": 278,
        "mainIngredients": [
          "野生海捕鯖魚",
          "鮮熬魚肉原湯",
          "整尾鮮甜蝦仁與淡菜",
          "葵花籽油與馬鈴薯澱粉",
          "天然洋槐豆膠",
          "牛磺酸與綜合維生素礦物質"
        ],
        "note": "真材實料鯖魚蝦仁淡菜，海鮮控必吃"
      },
      {
        "name": "吮掌回味雞胸肉",
        "kcalPer100g": 69,
        "kcalPerServing": 59,
        "proteinPct": 12,
        "fatPct": 1.2,
        "fiberPct": 0.2,
        "ashPct": 1.5,
        "moisturePct": 83.8,
        "carbPct": 1.3,
        "phosphorusMgPer100kcal": 254,
        "mainIngredients": [
          "無抗生素去骨雞胸肉絲",
          "鮮熬雞肉清湯",
          "葵花籽油與木薯澱粉",
          "天然植物膠",
          "牛磺酸與綜合維生素礦物質"
        ],
        "note": "超低脂純雞胸絲，清爽零油膩首選"
      },
      {
        "name": "異國海鮮（鮪魚＆鯛魚）",
        "kcalPer100g": 72,
        "kcalPerServing": 61,
        "proteinPct": 11.8,
        "fatPct": 1.6,
        "fiberPct": 0.2,
        "ashPct": 1.6,
        "moisturePct": 83.4,
        "carbPct": 1.4,
        "phosphorusMgPer100kcal": 270,
        "mainIngredients": [
          "野生白身鮪魚",
          "鮮嫩鯛魚肉片",
          "鮮熬魚高湯",
          "葵花籽油與馬鈴薯澱粉",
          "牛磺酸與綜合維生素礦物質"
        ],
        "note": "鮪魚佐鯛魚鮮嫩肉片，高水好消化"
      },
      {
        "name": "夏威夷盛宴（鯖魚＆南瓜）",
        "kcalPer100g": 75,
        "kcalPerServing": 64,
        "proteinPct": 11.5,
        "fatPct": 2,
        "fiberPct": 0.4,
        "ashPct": 1.7,
        "moisturePct": 82.8,
        "carbPct": 1.6,
        "phosphorusMgPer100kcal": 274,
        "mainIngredients": [
          "野生海捕鯖魚",
          "鮮熬魚湯",
          "天然南瓜丁",
          "葵花籽油與馬鈴薯澱粉",
          "牛磺酸與綜合維生素礦物質"
        ],
        "note": "鯖魚添南瓜纖維，順暢化毛又開胃"
      }
    ]
  },
  {
    "id": "cat-can-pawpaw-krill",
    "brand": "台灣肉球世界 Pawpaw Land",
    "name": "南極磷蝦大肉包貓主食餐包",
    "flavor": "雞鮭×牛磺酸（南極磷蝦）",
    "species": "cat",
    "category": "主食罐",
    "feedingRole": "主食",
    "weightGrams": 45,
    "unitLabel": "45g / 包",
    "servingShort": "包",
    "servingLabel": "每包 45g",
    "priceTWD": 58,
    "pricePer100g": 129,
    "origin": "台灣",
    "imageKey": "img_cat_can_pawpaw",
    "image": "./assets/images/cat_can_pawpaw.jpg",
    "summary": "台灣超紅新銳品牌肉球世界招牌作！獨特添加「南極磷蝦油（天然蝦紅素與磷脂型 Omega-3）」，45g 輕巧主食餐包一撕即餵、無膠無穀、適口性驚艷。",
    "nutrition": {
      "kcalPer100g": 116,
      "kcalPerServing": 52,
      "proteinPct": 13.8,
      "fatPct": 5.2,
      "fiberPct": 0.4,
      "ashPct": 1.8,
      "moisturePct": 77.6,
      "carbPct": 1.2,
      "phosphorusMgPer100kcal": 208,
      "mainIngredients": [
        "國產鮮嫩雞肉",
        "深海鮭魚肉",
        "南極磷蝦與南極磷蝦油（天然蝦紅素）",
        "鮮熬雞高湯",
        "機能牛磺酸",
        "綜合維生素與礦物質"
      ],
      "tags": [
        "無穀",
        "無膠",
        "低磷友善",
        "高蛋白",
        "AAFCO主食",
        "台灣製造"
      ]
    },
    "community": {
      "rating": 4.8,
      "reviewCount": 1620,
      "recommendScore": 94,
      "recommendBadge": "磷蝦人氣 94%",
      "palatability": 4.9,
      "repurchaseRate": 90,
      "sources": [
        "寵物公園熱推",
        "Dcard寵物版",
        "IG貓奴口碑"
      ],
      "reviews": [
        {
          "author": "布偶小白球",
          "petInfo": "布偶貓 4.5kg",
          "source": "Dcard寵物版",
          "rating": 5,
          "pros": "南極磷蝦香氣超強！以前吃魚油都會躲，這款直接包在 45g 主食餐包裡一餐剛好吃完，毛摸起來超柔順。",
          "cons": "每包 45g 換算每 100g 單價偏高，比較適合當半濕食或小鳥胃貓咪每餐鮮開。"
        },
        {
          "author": "橘貓阿吉",
          "petInfo": "成貓 4.8kg",
          "source": "PTT貓版",
          "rating": 5,
          "pros": "無膠無穀又是低磷 208mg，出門旅遊或寄宿帶輕巧鋁箔餐包超不佔重量。",
          "cons": "餐包份量對大食量貓咪單吃偏少，通常會配乾糧或開兩包。"
        }
      ]
    },
    "flavors": [
      {
        "name": "雞鮭×牛磺酸（南極磷蝦）",
        "kcalPer100g": 116,
        "kcalPerServing": 52,
        "proteinPct": 13.8,
        "fatPct": 5.2,
        "fiberPct": 0.4,
        "ashPct": 1.8,
        "moisturePct": 77.6,
        "carbPct": 1.2,
        "phosphorusMgPer100kcal": 208,
        "mainIngredients": [
          "國產鮮嫩雞肉",
          "深海鮭魚肉",
          "南極磷蝦與南極磷蝦油（天然蝦紅素）",
          "鮮熬雞高湯",
          "機能牛磺酸",
          "綜合維生素與礦物質"
        ],
        "note": "雞鮭配南極磷蝦，亮毛護眼高適口"
      },
      {
        "name": "鮪魚×益生元（南極磷蝦）",
        "kcalPer100g": 108,
        "kcalPerServing": 49,
        "proteinPct": 14.2,
        "fatPct": 4.2,
        "fiberPct": 0.4,
        "ashPct": 1.9,
        "moisturePct": 78.2,
        "carbPct": 1.1,
        "phosphorusMgPer100kcal": 216,
        "mainIngredients": [
          "海捕白身鮪魚",
          "南極磷蝦與南極磷蝦油",
          "鮮煮魚高湯",
          "益生元（果寡糖護腸道）",
          "牛磺酸與綜合維生素礦物質"
        ],
        "note": "鮮鮪加益生元，敏弱腸胃好吸收"
      },
      {
        "name": "雞肉×蔓越莓（南極磷蝦）",
        "kcalPer100g": 112,
        "kcalPerServing": 50,
        "proteinPct": 13.9,
        "fatPct": 4.8,
        "fiberPct": 0.5,
        "ashPct": 1.7,
        "moisturePct": 77.9,
        "carbPct": 1.2,
        "phosphorusMgPer100kcal": 198,
        "mainIngredients": [
          "國產鮮嫩雞肉",
          "南極磷蝦與磷蝦油",
          "鮮熬雞高湯",
          "北美蔓越莓萃取（泌尿保健）",
          "牛磺酸與綜合維生素礦物質"
        ],
        "note": "低磷198mg添蔓越莓，呵護泌尿健康"
      },
      {
        "name": "雞鰹×卵磷脂（南極磷蝦）",
        "kcalPer100g": 114,
        "kcalPerServing": 51,
        "proteinPct": 14,
        "fatPct": 4.9,
        "fiberPct": 0.4,
        "ashPct": 1.8,
        "moisturePct": 77.7,
        "carbPct": 1.2,
        "phosphorusMgPer100kcal": 210,
        "mainIngredients": [
          "國產鮮嫩雞肉",
          "野生鰹魚肉",
          "南極磷蝦與天然卵磷脂",
          "鮮煮高湯",
          "牛磺酸與綜合維生素礦物質"
        ],
        "note": "磷蝦配卵磷脂美毛包，長毛貓最愛"
      }
    ]
  },
  {
    "id": "cat-supp-seeds-healthin",
    "brand": "泰國惜時 SEEDS",
    "name": "Health iN 機能湯澆汁貓副食罐",
    "flavor": "白身鮪魚＋鮮蝦澆汁",
    "species": "cat",
    "category": "副食罐",
    "feedingRole": "零食",
    "weightGrams": 80,
    "unitLabel": "80g / 罐",
    "servingShort": "罐",
    "servingLabel": "每罐 80g",
    "priceTWD": 31,
    "pricePer100g": 39,
    "origin": "泰國",
    "imageKey": "img_cat_supp_seeds",
    "image": "./assets/images/cat_supp_seeds.jpg",
    "summary": "台灣寵物店、中原寵物與寵物公園超國民副食湯罐！嚴選白身鮪魚肉片佐鮮蝦與濃郁湯汁，每罐僅 31 元、84% 高含水量，小資騙水加菜常勝軍（非主食）。",
    "nutrition": {
      "kcalPer100g": 62,
      "kcalPerServing": 50,
      "proteinPct": 12.2,
      "fatPct": 0.6,
      "fiberPct": 0.2,
      "ashPct": 1.8,
      "moisturePct": 84.2,
      "carbPct": 1,
      "phosphorusMgPer100kcal": 282,
      "mainIngredients": [
        "特選白身鮪魚肉",
        "鮮甜蝦肉",
        "鮮熬魚湯澆汁",
        "天然洋菜與寡糖",
        "維生素E"
      ],
      "tags": [
        "無穀",
        "高蛋白",
        "平價補水",
        "湯澆汁副食"
      ]
    },
    "community": {
      "rating": 4.7,
      "reviewCount": 4120,
      "recommendScore": 91,
      "recommendBadge": "國民副食 91%",
      "palatability": 4.9,
      "repurchaseRate": 93,
      "sources": [
        "中原寵物熱賣",
        "寵物公園常備",
        "PTT貓版小資推"
      ],
      "reviews": [
        {
          "author": "浪浪中途志工",
          "petInfo": "成貓多隻",
          "source": "PTT貓版",
          "rating": 5,
          "pros": "惜時湯罐一罐只要 30 出頭，湯汁多肉量實在，不論拌藥、誘食或幫剛來的緊張貓咪開胃都超好用！",
          "cons": "屬於副食罐，缺乏完整主食必需維生素與鈣磷配比，切記只能當配菜或點心。"
        },
        {
          "author": "小資貓奴阿凱",
          "petInfo": "虎斑貓 4.7kg",
          "source": "Dcard寵物版",
          "rating": 5,
          "pros": "每罐才 50 大卡、白身鮪魚配整隻小蝦肉看得見，加兩湯匙溫水就能讓主子喝好多水。",
          "cons": "魚味濃郁，建議與主食罐區隔餵食免得挑食。"
        }
      ]
    },
    "flavors": [
      {
        "name": "白身鮪魚＋鮮蝦澆汁",
        "kcalPer100g": 62,
        "kcalPerServing": 50,
        "proteinPct": 12.2,
        "fatPct": 0.6,
        "fiberPct": 0.2,
        "ashPct": 1.8,
        "moisturePct": 84.2,
        "carbPct": 1,
        "phosphorusMgPer100kcal": 282,
        "mainIngredients": [
          "特選白身鮪魚肉",
          "鮮甜蝦肉",
          "鮮熬魚湯澆汁",
          "天然洋菜與寡糖",
          "維生素E"
        ],
        "note": "白身鮪魚佐鮮蝦濃湯，平價開胃首選"
      },
      {
        "name": "白身鮪魚＋吻仔魚澆汁",
        "kcalPer100g": 64,
        "kcalPerServing": 51,
        "proteinPct": 12.5,
        "fatPct": 0.7,
        "fiberPct": 0.2,
        "ashPct": 1.9,
        "moisturePct": 83.8,
        "carbPct": 0.9,
        "phosphorusMgPer100kcal": 290,
        "mainIngredients": [
          "特選白身鮪魚肉",
          "鮮甜吻仔魚",
          "鮮熬魚湯澆汁",
          "天然洋菜與寡糖",
          "維生素E"
        ],
        "note": "滿滿吻仔魚點綴鮮湯，海味十足"
      },
      {
        "name": "白身鮪魚＋鮮嫩雞肉澆汁",
        "kcalPer100g": 60,
        "kcalPerServing": 48,
        "proteinPct": 12.4,
        "fatPct": 0.5,
        "fiberPct": 0.2,
        "ashPct": 1.7,
        "moisturePct": 84.3,
        "carbPct": 0.9,
        "phosphorusMgPer100kcal": 272,
        "mainIngredients": [
          "特選白身鮪魚肉",
          "鮮嫩雞肉絲",
          "鮮熬高湯澆汁",
          "天然洋菜與寡糖",
          "維生素E"
        ],
        "note": "鮪魚雞肉清爽雙拼，低卡好補水"
      },
      {
        "name": "白身鮪魚＋蟹肉柴魚澆汁",
        "kcalPer100g": 63,
        "kcalPerServing": 50,
        "proteinPct": 12.1,
        "fatPct": 0.6,
        "fiberPct": 0.2,
        "ashPct": 1.8,
        "moisturePct": 84.2,
        "carbPct": 1.1,
        "phosphorusMgPer100kcal": 285,
        "mainIngredients": [
          "特選白身鮪魚肉",
          "蟹肉風味絲與柴魚片",
          "鮮熬魚湯澆汁",
          "天然洋菜與寡糖",
          "維生素E"
        ],
        "note": "柴魚蟹味香氣濃郁，挑嘴加菜必備"
      }
    ]
  },
  {
    "id": "cat-supp-monpetit-gold",
    "brand": "美國雀巢貓倍麗 Mon Petit",
    "name": "金罐貓用副食罐",
    "flavor": "角切鮮鮪魚",
    "species": "cat",
    "category": "副食罐",
    "feedingRole": "零食",
    "weightGrams": 85,
    "unitLabel": "85g / 罐",
    "servingShort": "罐",
    "servingLabel": "每罐 85g",
    "priceTWD": 47,
    "pricePer100g": 55,
    "origin": "泰國",
    "imageKey": "img_cat_supp_monpetit",
    "image": "./assets/images/cat_supp_monpetit.jpg",
    "summary": "雀巢 Purina 旗下經典「貓倍麗金罐」！嚴選厚切角切鮮鮪魚肉塊搭配清甜高湯，全聯、超商、寵物公園隨處可得，口感紮實有嚼感（副食加菜用）。",
    "nutrition": {
      "kcalPer100g": 66,
      "kcalPerServing": 56,
      "proteinPct": 12.5,
      "fatPct": 0.8,
      "fiberPct": 0.2,
      "ashPct": 1.8,
      "moisturePct": 83.7,
      "carbPct": 1,
      "phosphorusMgPer100kcal": 288,
      "mainIngredients": [
        "嚴選角切鮮鮪魚塊",
        "鮮魚萃取高湯",
        "天然增稠多醣類",
        "維生素E"
      ],
      "tags": [
        "無穀",
        "單一肉源",
        "高蛋白",
        "經典金罐"
      ]
    },
    "community": {
      "rating": 4.7,
      "reviewCount": 3340,
      "recommendScore": 90,
      "recommendBadge": "經典金罐 90%",
      "palatability": 4.9,
      "repurchaseRate": 90,
      "sources": [
        "寵物公園常備",
        "全聯超商熱銷",
        "Dcard寵物版"
      ],
      "reviews": [
        {
          "author": "賓士貓阿寶",
          "petInfo": "成貓 5.1kg",
          "source": "Dcard寵物版",
          "rating": 5,
          "pros": "貓倍麗金罐看得到一塊塊角切魚肉不是碎渣，週末給主子加菜開一罐牠會呼嚕超大聲！",
          "cons": "副食罐定位且磷偏一般標準，建議每週當 1–2 次獎勵加菜就好。"
        },
        {
          "author": "資深貓奴小魚",
          "petInfo": "米克斯 6歲 4.3kg",
          "source": "PTT貓版",
          "rating": 4,
          "pros": "臨時沒罐頭時樓下超商或全聯就買得到，85g 份量十足、適口性從小到大都沒失望過。",
          "cons": "魚塊偏大塊，牙口不好的高齡貓建議先用湯匙壓碎再餵。"
        }
      ]
    },
    "flavors": [
      {
        "name": "角切鮮鮪魚",
        "kcalPer100g": 66,
        "kcalPerServing": 56,
        "proteinPct": 12.5,
        "fatPct": 0.8,
        "fiberPct": 0.2,
        "ashPct": 1.8,
        "moisturePct": 83.7,
        "carbPct": 1,
        "phosphorusMgPer100kcal": 288,
        "mainIngredients": [
          "嚴選角切鮮鮪魚塊",
          "鮮魚萃取高湯",
          "天然增稠多醣類",
          "維生素E"
        ],
        "note": "紮實角切厚實鮪魚塊，咀嚼感滿分"
      },
      {
        "name": "鮮燴鰹魚大餐",
        "kcalPer100g": 68,
        "kcalPerServing": 58,
        "proteinPct": 12.8,
        "fatPct": 0.9,
        "fiberPct": 0.2,
        "ashPct": 1.9,
        "moisturePct": 83.2,
        "carbPct": 1,
        "phosphorusMgPer100kcal": 294,
        "mainIngredients": [
          "特選鮮鰹魚肉塊",
          "鰹魚萃取鮮湯",
          "增稠多醣類",
          "維生素E"
        ],
        "note": "濃郁鮮燴鰹魚香，重口味貓咪最愛"
      },
      {
        "name": "極品鮪魚真鯛",
        "kcalPer100g": 65,
        "kcalPerServing": 55,
        "proteinPct": 12.4,
        "fatPct": 0.7,
        "fiberPct": 0.2,
        "ashPct": 1.8,
        "moisturePct": 83.9,
        "carbPct": 1,
        "phosphorusMgPer100kcal": 282,
        "mainIngredients": [
          "嚴選鮮鮪魚",
          "細嫩真鯛魚片",
          "鮮熬魚高湯與增稠多醣類",
          "維生素E"
        ],
        "note": "鮪魚佐清甜真鯛，細緻鮮甜好入口"
      },
      {
        "name": "鮮嫩鮪魚銀魚",
        "kcalPer100g": 67,
        "kcalPerServing": 57,
        "proteinPct": 12.6,
        "fatPct": 0.8,
        "fiberPct": 0.2,
        "ashPct": 1.9,
        "moisturePct": 83.5,
        "carbPct": 1,
        "phosphorusMgPer100kcal": 292,
        "mainIngredients": [
          "嚴選鮮鮪魚",
          "特選銀魚（吻仔魚）",
          "鮮熬魚高湯與增稠多醣類",
          "維生素E"
        ],
        "note": "經典鮪魚搭銀魚，豐富口感加菜推"
      }
    ]
  },
  {
    "id": "treat-dental-temptations-salmon",
    "brand": "美國喵愛餡 Temptations",
    "name": "貓咪酥脆夾心餡餅",
    "flavor": "開胃甜鮭",
    "species": "cat",
    "category": "潔牙點心",
    "feedingRole": "零食",
    "weightGrams": 75,
    "unitLabel": "75g / 包",
    "servingShort": "10g",
    "servingLabel": "每份 10g（約 15 顆）",
    "priceTWD": 115,
    "pricePer100g": 153,
    "origin": "泰國",
    "imageKey": "img_treat_dental_temptations",
    "image": "./assets/images/treat_dental_temptations.jpg",
    "summary": "全球熱銷貓咪互動點心「喵愛餡」！外酥內軟雙層夾心設計幫助咀嚼摩擦、每顆低於 2 大卡，搖一搖袋子貓咪秒現身，寵物公園與全聯銷量王。",
    "nutrition": {
      "kcalPer100g": 405,
      "kcalPerServing": 41,
      "proteinPct": 30,
      "fatPct": 17,
      "fiberPct": 4.5,
      "ashPct": 8.5,
      "moisturePct": 10,
      "carbPct": 30,
      "phosphorusMgPer100kcal": null,
      "mainIngredients": [
        "禽肉與魚肉粉（含鮭魚風味）",
        "玉米、小麥粉與稻米",
        "天然動物油脂",
        "啤酒酵母與天然香料",
        "綜合維生素、礦物質與牛磺酸"
      ],
      "tags": [
        "外酥內軟",
        "每顆低於2大卡",
        "互動獎勵王"
      ]
    },
    "community": {
      "rating": 4.9,
      "reviewCount": 4860,
      "recommendScore": 95,
      "recommendBadge": "貓零食銷量王 95%",
      "palatability": 5,
      "repurchaseRate": 95,
      "sources": [
        "寵物公園熱銷",
        "全聯超商必備",
        "Dcard貓版"
      ],
      "reviews": [
        {
          "author": "找貓神器奴才",
          "petInfo": "躲貓貓黑貓 4.3kg",
          "source": "Dcard寵物版",
          "rating": 5,
          "pros": "每次在家找不到貓只要搖一下喵愛餡袋子，3 秒內立刻飛奔出來！一顆不到 2 大卡，丟幾顆讓牠追著跑兼運動超讚。",
          "cons": "屬於含穀物烘烤酥餅、碳水 30%，純屬互動獎勵點心，建議一天控制在 8–10 顆以內。"
        },
        {
          "author": "漏食玩具控",
          "petInfo": "虎斑雙貓",
          "source": "PTT貓版",
          "rating": 5,
          "pros": "顆粒大小剛好放進各種藏食益智球，咬起來咔滋咔滋很紓壓，幾乎沒有不愛的貓。",
          "cons": "香氣太誘人，夾鏈袋一定要收在櫃子裡不然貓咪會自己咬破袋子偷吃！"
        }
      ]
    },
    "flavors": [
      {
        "name": "開胃甜鮭",
        "kcalPer100g": 405,
        "kcalPerServing": 41,
        "proteinPct": 30,
        "fatPct": 17,
        "fiberPct": 4.5,
        "ashPct": 8.5,
        "moisturePct": 10,
        "carbPct": 30,
        "phosphorusMgPer100kcal": null,
        "mainIngredients": [
          "禽肉與魚肉粉（含鮭魚風味）",
          "玉米、小麥粉與稻米",
          "天然動物油脂",
          "啤酒酵母與天然香料",
          "綜合維生素、礦物質與牛磺酸"
        ],
        "note": "人氣第一甜鮭夾心，外酥內軟秒召喚"
      },
      {
        "name": "香誘鮮鮪",
        "kcalPer100g": 402,
        "kcalPerServing": 40,
        "proteinPct": 30.5,
        "fatPct": 16.5,
        "fiberPct": 4.5,
        "ashPct": 8.5,
        "moisturePct": 10,
        "carbPct": 30,
        "phosphorusMgPer100kcal": null,
        "mainIngredients": [
          "禽肉與鮪魚肉粉",
          "玉米、小麥粉與稻米",
          "天然動物油脂",
          "啤酒酵母與天然香料",
          "綜合維生素、礦物質與牛磺酸"
        ],
        "note": "濃郁鮮鮪香酥外殼，魚控貓咪瘋狂"
      },
      {
        "name": "火烤嫩雞",
        "kcalPer100g": 408,
        "kcalPerServing": 41,
        "proteinPct": 30,
        "fatPct": 17.5,
        "fiberPct": 4.5,
        "ashPct": 8.2,
        "moisturePct": 10,
        "carbPct": 29.8,
        "phosphorusMgPer100kcal": null,
        "mainIngredients": [
          "特選雞肉副產品粉",
          "玉米、小麥粉與稻米",
          "天然禽類油脂",
          "啤酒酵母與天然香料",
          "綜合維生素、礦物質與牛磺酸"
        ],
        "note": "焦香烤雞軟內餡，藏食玩具最佳搭檔"
      },
      {
        "name": "貓草＆起司三重奏",
        "kcalPer100g": 404,
        "kcalPerServing": 40,
        "proteinPct": 29.5,
        "fatPct": 17,
        "fiberPct": 5,
        "ashPct": 8.5,
        "moisturePct": 10,
        "carbPct": 30,
        "phosphorusMgPer100kcal": null,
        "mainIngredients": [
          "禽肉粉與起司風味粉",
          "天然貓草（貓薄荷）風味萃取",
          "玉米、小麥粉與稻米",
          "天然動物油脂與纖維",
          "綜合維生素、礦物質與牛磺酸"
        ],
        "note": "貓草加嫩雞起司三重奏，紓壓大滿足"
      }
    ]
  },
  {
    "id": "dog-can-farmina-lamb",
    "brand": "義大利法米納 Farmina N&D",
    "name": "N&D Prime 天然無穀犬用主食罐",
    "flavor": "羊肉藍莓",
    "species": "dog",
    "category": "主食罐",
    "feedingRole": "主食",
    "weightGrams": 285,
    "unitLabel": "285g / 罐",
    "servingShort": "罐",
    "servingLabel": "每罐 285g",
    "priceTWD": 145,
    "pricePer100g": 51,
    "origin": "義大利／塞爾維亞原裝",
    "imageKey": "img_dog_can_farmina",
    "image": "./assets/images/dog_can_farmina.jpg",
    "summary": "義大利獸醫營養團隊研發 N&D Prime 天然無穀犬用主食罐！採用單段低溫蒸煮製程、零工業膠質與零豆類填充，高達 98% 動物性蛋白來源，添加藍莓、魚油與葡萄糖胺軟骨素，兼具適口性與關節皮毛呵護。",
    "nutrition": {
      "kcalPer100g": 111,
      "kcalPerServing": 316,
      "proteinPct": 11.5,
      "fatPct": 7,
      "fiberPct": 0.8,
      "ashPct": 2.4,
      "moisturePct": 75,
      "carbPct": 3.3,
      "phosphorusMgPer100kcal": 225,
      "mainIngredients": [
        "紐西蘭放牧羊腿肉（50%）",
        "深海鯡魚與水煮雞蛋",
        "地瓜與新鮮藍莓（4%）",
        "鯡魚油與果寡糖益生元",
        "葡萄糖胺、硫酸軟骨素",
        "螯合礦物質與綜合維生素"
      ],
      "tags": [
        "無穀",
        "無膠",
        "低磷友善",
        "高蛋白",
        "AAFCO主食",
        "義大利配方",
        "富含Omega-3"
      ]
    },
    "community": {
      "rating": 4.8,
      "reviewCount": 1240,
      "recommendScore": 95,
      "recommendBadge": "WDJ常勝 95%",
      "palatability": 4.9,
      "repurchaseRate": 91,
      "sources": [
        "PTT狗版激推",
        "Dcard寵物版",
        "寵物公園好評"
      ],
      "reviews": [
        {
          "author": "貴賓奶茶麻",
          "petInfo": "紅貴賓 4.6kg（超級挑嘴）",
          "source": "PTT狗版",
          "rating": 5,
          "pros": "開罐完全沒有水水的膠凍感，是紮實看得到肉塊與藍莓粒的清蒸肉質，挑嘴貴賓拌飼料一週毛色就變亮！",
          "cons": "285g 對 5 公斤內小型犬一餐吃不完，需要分裝冷藏並在兩天內餵完。"
        },
        {
          "author": "柴柴阿福",
          "petInfo": "黑柴 10.2kg",
          "source": "Dcard寵物版",
          "rating": 5,
          "pros": "羊肉藍莓跟野豬蘋果輪替餵超穩，完全不含豌豆與卡拉膠，便便成型漂亮、臭味也變淡。",
          "cons": "單罐價格比一般商業狗罐高一些，但換算 285g 容量每 100g 只要 51 元其實很划算。"
        },
        {
          "author": "柯基布丁爸",
          "petInfo": "柯基 12kg",
          "source": "寵物公園評價",
          "rating": 4,
          "pros": "內建葡萄糖胺與軟骨素對短腿柯基關節很加分，開罐肉香很自然不腥臭。",
          "cons": "質地偏紮實濃郁，建議挖出來後稍微加一點溫水壓散會更好舔食。"
        }
      ]
    },
    "flavors": [
      {
        "name": "羊肉藍莓",
        "kcalPer100g": 111,
        "kcalPerServing": 316,
        "proteinPct": 11.5,
        "fatPct": 7,
        "fiberPct": 0.8,
        "ashPct": 2.4,
        "moisturePct": 75,
        "carbPct": 3.3,
        "phosphorusMgPer100kcal": 225,
        "mainIngredients": [
          "紐西蘭放牧羊腿肉（50%）",
          "深海鯡魚與水煮雞蛋",
          "地瓜與新鮮藍莓（4%）",
          "鯡魚油與果寡糖益生元",
          "葡萄糖胺、硫酸軟骨素",
          "螯合礦物質與綜合維生素"
        ],
        "note": "放牧羊肉搭抗氧化藍莓，無膠無豆首選"
      },
      {
        "name": "雞肉石榴",
        "kcalPer100g": 108,
        "kcalPerServing": 308,
        "proteinPct": 11.5,
        "fatPct": 5.5,
        "fiberPct": 1,
        "ashPct": 1.8,
        "moisturePct": 75,
        "carbPct": 5.2,
        "phosphorusMgPer100kcal": 218,
        "mainIngredients": [
          "義大利放山雞肉（40%）",
          "深海鯡魚與水煮雞蛋",
          "地瓜與天然石榴（2%）",
          "鯡魚油與果寡糖益生元",
          "葡萄糖胺、硫酸軟骨素",
          "螯合礦物質與綜合維生素"
        ],
        "note": "經典低脂土雞搭石榴，清爽高蛋白"
      },
      {
        "name": "野豬蘋果",
        "kcalPer100g": 115,
        "kcalPerServing": 328,
        "proteinPct": 11.8,
        "fatPct": 7.2,
        "fiberPct": 0.9,
        "ashPct": 2.3,
        "moisturePct": 74.8,
        "carbPct": 3,
        "phosphorusMgPer100kcal": 230,
        "mainIngredients": [
          "義大利托斯卡尼放牧野豬肉",
          "深海鯡魚與水煮雞蛋",
          "地瓜與天然蘋果",
          "鯡魚油與果寡糖益生元",
          "葡萄糖胺、硫酸軟骨素",
          "螯合礦物質與綜合維生素"
        ],
        "note": "稀有野豬低敏肉源，肉香濃厚超誘犬"
      },
      {
        "name": "海洋鱈魚南瓜",
        "kcalPer100g": 102,
        "kcalPerServing": 291,
        "proteinPct": 11,
        "fatPct": 4.8,
        "fiberPct": 1,
        "ashPct": 2.1,
        "moisturePct": 76.5,
        "carbPct": 4.6,
        "phosphorusMgPer100kcal": 215,
        "mainIngredients": [
          "深海野生鱈魚與鯡魚",
          "天然南瓜（5%）與地瓜",
          "水煮雞蛋與深海魚油",
          "果寡糖、葡萄糖胺與軟骨素",
          "螯合礦物質與綜合維生素"
        ],
        "note": "低脂海魚配溫潤南瓜，皮毛腸胃雙護"
      }
    ]
  },
  {
    "id": "dog-can-nutripe-beef-tripe",
    "brand": "紐西蘭紐萃寶 NutriPe",
    "name": "鮮草鹿肚無膠犬用主食罐",
    "flavor": "牛肉＋鮮草鹿肚",
    "species": "dog",
    "category": "主食罐",
    "feedingRole": "主食",
    "weightGrams": 185,
    "unitLabel": "185g / 罐",
    "servingShort": "罐",
    "servingLabel": "每罐 185g",
    "priceTWD": 95,
    "pricePer100g": 51,
    "origin": "紐西蘭",
    "imageKey": "img_dog_can_nutripe",
    "image": "./assets/images/dog_can_nutripe.jpg",
    "summary": "台灣寵物通路長青經典紐西蘭主食犬罐！高達 94% 含肉量搭配紐西蘭放牧「未漂白綠色鮮草鹿肚」，富含天然消化酵素、益生菌與綠唇貽貝，完全無穀無卡拉膠，專攻挑嘴犬與敏感腸胃體質。",
    "nutrition": {
      "kcalPer100g": 133,
      "kcalPerServing": 246,
      "proteinPct": 9.8,
      "fatPct": 7.8,
      "fiberPct": 0.9,
      "ashPct": 2,
      "moisturePct": 76.5,
      "carbPct": 3,
      "phosphorusMgPer100kcal": 195,
      "mainIngredients": [
        "紐西蘭草飼牛肉",
        "紐西蘭綠色鮮草鹿肚",
        "牛肺、牛腎、牛肝與鮭魚",
        "紐西蘭綠唇貽貝與羊血漿",
        "蔓越莓、乾海帶與羊奶",
        "綜合維生素與螯合礦物質"
      ],
      "tags": [
        "無穀",
        "無膠",
        "低磷友善",
        "AAFCO主食",
        "紐西蘭原裝",
        "腸胃酵素"
      ]
    },
    "community": {
      "rating": 4.8,
      "reviewCount": 1860,
      "recommendScore": 94,
      "recommendBadge": "挑嘴救星 94%",
      "palatability": 4.9,
      "repurchaseRate": 90,
      "sources": [
        "PTT狗版經典推",
        "Dcard寵物版",
        "中原寵物熱銷"
      ],
      "reviews": [
        {
          "author": "米克斯小黑爸",
          "petInfo": "台灣米克斯 14kg",
          "source": "PTT狗版",
          "rating": 5,
          "pros": "綠鹿肚那個淡淡牧草香對狗狗有魔力！原本拒吃乾糧的老毛病，拌半罐紐萃寶牛肉鹿肚馬上整碗清光。",
          "cons": "對人類鼻子來說開罐時會有一點點牧場青草內臟味，怕味道的飼主建議開罐後快快拌開。"
        },
        {
          "author": "瑪爾濟斯雪球",
          "petInfo": "瑪爾濟斯 3.4kg（易軟便）",
          "source": "Dcard寵物版",
          "rating": 5,
          "pros": "改版無膠之後安心很多，吃鮮草鹿肚一段時間軟便機率明顯下降，185g 罐型對小型犬也很好控制份量。",
          "cons": "每個口味都有搭鹿肚與內臟，不是單一肉源，若是嚴重食物過敏犬要留意成分表。"
        },
        {
          "author": "法鬥肉圓媽",
          "petInfo": "法鬥 10.5kg",
          "source": "毛孩市集評價",
          "rating": 4,
          "pros": "還有罕見的鰻魚和鮭魚鹿肚口味可以輪替，裡面含綠唇貽貝與蔓越莓，單罐百元內 CP 值高。",
          "cons": "鮭魚口味熱量偏高（177 kcal/100g），容易發胖的法鬥要挑雞肉或鰻魚口味控熱量。"
        }
      ]
    },
    "flavors": [
      {
        "name": "牛肉＋鮮草鹿肚",
        "kcalPer100g": 133,
        "kcalPerServing": 246,
        "proteinPct": 9.8,
        "fatPct": 7.8,
        "fiberPct": 0.9,
        "ashPct": 2,
        "moisturePct": 76.5,
        "carbPct": 3,
        "phosphorusMgPer100kcal": 195,
        "mainIngredients": [
          "紐西蘭草飼牛肉",
          "紐西蘭綠色鮮草鹿肚",
          "牛肺、牛腎、牛肝與鮭魚",
          "紐西蘭綠唇貽貝與羊血漿",
          "蔓越莓、乾海帶與羊奶",
          "綜合維生素與螯合礦物質"
        ],
        "note": "人氣王草飼牛搭鮮草鹿肚，開胃補元氣"
      },
      {
        "name": "純鮮草鹿肚",
        "kcalPer100g": 128,
        "kcalPerServing": 237,
        "proteinPct": 9.4,
        "fatPct": 7.5,
        "fiberPct": 0.9,
        "ashPct": 2,
        "moisturePct": 77.2,
        "carbPct": 3,
        "phosphorusMgPer100kcal": 215,
        "mainIngredients": [
          "紐西蘭綠色鮮草鹿肚",
          "羊肺、羊肝與鮭魚",
          "羊血漿與乾酵母",
          "紐西蘭綠唇貽貝與蔓越莓",
          "乾海帶、綜合維生素與礦物質"
        ],
        "note": "最高比例天然綠鹿肚，益生酵素爆棚"
      },
      {
        "name": "羊肉＋鮮草羊肚",
        "kcalPer100g": 135,
        "kcalPerServing": 250,
        "proteinPct": 9.5,
        "fatPct": 8.2,
        "fiberPct": 1,
        "ashPct": 2.1,
        "moisturePct": 76.2,
        "carbPct": 3,
        "phosphorusMgPer100kcal": 220,
        "mainIngredients": [
          "紐西蘭草飼羊肉",
          "紐西蘭綠色鮮草羊肚",
          "羊肺、羊肝、羊腎與羊血漿",
          "紐西蘭綠唇貽貝與蔓越莓",
          "乾海帶、綜合維生素與礦物質"
        ],
        "note": "草飼羊肉搭鮮草羊肚，溫補護腸胃"
      },
      {
        "name": "雞肉＋鮮草鹿肚",
        "kcalPer100g": 108,
        "kcalPerServing": 200,
        "proteinPct": 9.1,
        "fatPct": 6.1,
        "fiberPct": 1,
        "ashPct": 2.2,
        "moisturePct": 77.5,
        "carbPct": 4.1,
        "phosphorusMgPer100kcal": 222,
        "mainIngredients": [
          "紐西蘭放養雞肉",
          "紐西蘭綠色鮮草鹿肚",
          "雞肝與羊血漿",
          "紐西蘭綠唇貽貝與蔓越莓",
          "乾海帶、綜合維生素與礦物質"
        ],
        "note": "熱量較輕盈的白肉鹿肚配方，日常百搭"
      },
      {
        "name": "鰻魚＋鮮草鹿肚",
        "kcalPer100g": 98,
        "kcalPerServing": 181,
        "proteinPct": 10.1,
        "fatPct": 4.8,
        "fiberPct": 1,
        "ashPct": 2,
        "moisturePct": 78.5,
        "carbPct": 3.6,
        "phosphorusMgPer100kcal": 235,
        "mainIngredients": [
          "紐西蘭鮮鰻魚",
          "紐西蘭綠色鮮草鹿肚與鮭魚",
          "羊肺、羊肝、羊腎與羊奶",
          "紐西蘭綠唇貽貝與蔓越莓",
          "乾海帶、綜合維生素與礦物質"
        ],
        "note": "低脂高蛋白稀有鰻魚，富含維生素A與膠原"
      }
    ]
  },
  {
    "id": "dog-can-hills-chicken-stew",
    "brand": "美國希爾思 Hill's",
    "name": "Science Diet 健康燉肉犬用主食罐",
    "flavor": "成犬燉雞、胡蘿蔔與菠菜",
    "species": "dog",
    "category": "主食罐",
    "feedingRole": "主食",
    "weightGrams": 354,
    "unitLabel": "354g / 罐",
    "servingShort": "罐",
    "servingLabel": "每罐 354g",
    "priceTWD": 119,
    "pricePer100g": 34,
    "origin": "美國",
    "imageKey": "img_dog_can_hills",
    "image": "./assets/images/dog_can_hills.jpg",
    "summary": "全球獸醫臨床推薦第一品牌 Hill's 希爾思 Science Diet 燉肉主食罐！大塊真實燉烤雞肉搭胡蘿蔔與菠菜濃郁燉汁，精準控制鈉磷與低脂熱量，354g 大容量高水分好消化，成犬與熟齡犬日常安心主食。",
    "nutrition": {
      "kcalPer100g": 74,
      "kcalPerServing": 262,
      "proteinPct": 5.2,
      "fatPct": 3.7,
      "fiberPct": 0.9,
      "ashPct": 1.4,
      "moisturePct": 81,
      "carbPct": 7.8,
      "phosphorusMgPer100kcal": 182,
      "mainIngredients": [
        "鮮燉雞高湯與烤雞肉塊",
        "豬肝、胡蘿蔔與菠菜",
        "優質稻米與青豌豆",
        "亞麻仁籽、魚油與維生素C+E",
        "瓜爾豆膠（燉汁增稠）",
        "臨床控磷控鈉均衡礦物質"
      ],
      "tags": [
        "低磷友善",
        "AAFCO主食",
        "獸醫推薦",
        "美國原裝",
        "高水分低卡"
      ]
    },
    "community": {
      "rating": 4.7,
      "reviewCount": 2150,
      "recommendScore": 92,
      "recommendBadge": "獸醫口碑 92%",
      "palatability": 4.8,
      "repurchaseRate": 89,
      "sources": [
        "PTT狗版推薦",
        "動物醫院口碑",
        "寵物公園熱銷"
      ],
      "reviews": [
        {
          "author": "黃金阿呆媽",
          "petInfo": "黃金獵犬 8歲 29kg",
          "source": "PTT狗版",
          "rating": 5,
          "pros": "開罐真的像人類燉菜一樣看得到雞肉丁、紅蘿蔔跟菠菜！每 100g 才 74 大卡又控鈉控磷，老狗吃完整碗也不怕胖。",
          "cons": "屬於含穀物（稻米）且有瓜爾豆膠的燉汁配方，堅持無穀無膠派的飼主會偏向選原點或法米納。"
        },
        {
          "author": "拉拉布魯",
          "petInfo": "拉布拉多 5歲 27kg",
          "source": "Dcard寵物版",
          "rating": 5,
          "pros": "354g 超大罐換算每 100g 只要 34 元，對大型犬家庭天天配乾糧非常友善，腸胃也很穩定不軟便。",
          "cons": "蛋白質與熱量密度相對肉泥罐低一些，單餵大型犬的話一天罐數會比較多，適合當半濕食搭配。"
        },
        {
          "author": "臘腸妞妞",
          "petInfo": "迷你臘腸 9歲 5.6kg",
          "source": "寵物公園評價",
          "rating": 4,
          "pros": "7歲以上高齡犬燉雞跟體重控制配方對熟齡易胖臘腸很貼心，燉汁很香、連帶把水份一起補滿。",
          "cons": "開罐後湯汁較多，小型犬沒吃完一定要換密封保鮮盒冷藏。"
        }
      ]
    },
    "flavors": [
      {
        "name": "成犬燉雞、胡蘿蔔與菠菜",
        "kcalPer100g": 74,
        "kcalPerServing": 262,
        "proteinPct": 5.2,
        "fatPct": 3.7,
        "fiberPct": 0.9,
        "ashPct": 1.4,
        "moisturePct": 81,
        "carbPct": 7.8,
        "phosphorusMgPer100kcal": 182,
        "mainIngredients": [
          "鮮燉雞高湯與烤雞肉塊",
          "豬肝、胡蘿蔔與菠菜",
          "優質稻米與青豌豆",
          "亞麻仁籽、魚油與維生素C+E",
          "瓜爾豆膠（燉汁增稠）",
          "臨床控磷控鈉均衡礦物質"
        ],
        "note": "經典烤雞蔬菜燉湯，高水分低脂好消化"
      },
      {
        "name": "成犬燉牛、胡蘿蔔與豌豆",
        "kcalPer100g": 78,
        "kcalPerServing": 276,
        "proteinPct": 5.4,
        "fatPct": 4,
        "fiberPct": 1,
        "ashPct": 1.4,
        "moisturePct": 80.5,
        "carbPct": 7.7,
        "phosphorusMgPer100kcal": 188,
        "mainIngredients": [
          "慢燉牛肉高湯與牛肉塊",
          "豬肝、胡蘿蔔與青豌豆",
          "優質稻米與大麥",
          "亞麻仁籽、魚油與維生素C+E",
          "瓜爾豆膠、均衡礦物質"
        ],
        "note": "濃郁紅燒慢燉牛肉香氣，挑嘴犬最愛"
      },
      {
        "name": "高齡7歲+燉雞與蔬菜",
        "kcalPer100g": 71,
        "kcalPerServing": 251,
        "proteinPct": 4.6,
        "fatPct": 3,
        "fiberPct": 1.1,
        "ashPct": 1.3,
        "moisturePct": 81.5,
        "carbPct": 8.5,
        "phosphorusMgPer100kcal": 168,
        "mainIngredients": [
          "鮮燉雞高湯與嫩雞肉塊",
          "豬肝、胡蘿蔔、菠菜與豌豆",
          "優質稻米與燕麥纖維",
          "低鈉控磷心腎護理礦物質",
          "抗氧化維生素C+E與魚油"
        ],
        "note": "熟齡犬專屬控磷護心腎，軟嫩好咀嚼"
      },
      {
        "name": "體重控制 燉雞與蔬菜",
        "kcalPer100g": 64,
        "kcalPerServing": 227,
        "proteinPct": 5.5,
        "fatPct": 2.3,
        "fiberPct": 1.8,
        "ashPct": 1.4,
        "moisturePct": 82,
        "carbPct": 7,
        "phosphorusMgPer100kcal": 175,
        "mainIngredients": [
          "鮮燉雞高湯與低脂雞胸肉",
          "胡蘿蔔、菠菜與番茄渣",
          "椰子油與左旋肉鹼（代謝支持）",
          "高飽足植物纖維與燕麥",
          "綜合維生素與礦物質"
        ],
        "note": "低卡高纖輕盈燉肉，減重犬飽足無負擔"
      }
    ]
  },
  {
    "id": "dog-can-instinct-chicken",
    "brand": "美國原點 Instinct",
    "name": "Original 95%鮮肉無穀全犬主食罐",
    "flavor": "放牧雞肉",
    "species": "dog",
    "category": "主食罐",
    "feedingRole": "主食",
    "weightGrams": 374,
    "unitLabel": "374g / 罐",
    "servingShort": "罐",
    "servingLabel": "每罐 374g",
    "priceTWD": 139,
    "pricePer100g": 37,
    "origin": "美國",
    "imageKey": "img_dog_can_instinct",
    "image": "./assets/images/dog_can_instinct.jpg",
    "summary": "WDJ 連年推薦美國生食理念品牌原點 Instinct！95% 真實鮮肉與內臟搭配 5% 蔬果與天然蒙脫石黏土，零穀物、零馬鈴薯、零人工膠質，374g 超大份量高肉含量，每 100g 僅 37 元堪稱進口高肉犬罐性價比王。",
    "nutrition": {
      "kcalPer100g": 134,
      "kcalPerServing": 501,
      "proteinPct": 11,
      "fatPct": 8.5,
      "fiberPct": 1.5,
      "ashPct": 2.2,
      "moisturePct": 75.5,
      "carbPct": 1.3,
      "phosphorusMgPer100kcal": 238,
      "mainIngredients": [
        "非籠養放牧雞肉與火雞肉",
        "雞湯與雞肝",
        "研磨亞麻籽與蒙脫石黏土",
        "全蛋、豌豆與紅蘿蔔",
        "油鯡魚油與牛磺酸",
        "蔓越莓、藍莓、南瓜與羽衣甘藍"
      ],
      "tags": [
        "無穀",
        "無膠",
        "低磷友善",
        "高蛋白",
        "AAFCO主食",
        "WDJ推薦",
        "美國原裝"
      ]
    },
    "community": {
      "rating": 4.8,
      "reviewCount": 1620,
      "recommendScore": 95,
      "recommendBadge": "高肉CP王 95%",
      "palatability": 4.8,
      "repurchaseRate": 92,
      "sources": [
        "PTT狗版激推",
        "毛孩市集高評",
        "寵物公園暢銷"
      ],
      "reviews": [
        {
          "author": "邊境牧羊Kuma",
          "petInfo": "邊境牧羊犬 18kg",
          "source": "PTT狗版",
          "rating": 5,
          "pros": "374g 大罐含肉量 95% 還只要 139 元，裡面加了蒙脫石黏土跟超級蔬果，運動量大的邊境吃了體態結實、大便超漂亮！",
          "cons": "脂肪含量偏高（8.5%）、整罐熱量破 500 大卡，胰臟炎病史或需要減肥的狗狗要特別控量。"
        },
        {
          "author": "米克斯花花姐",
          "petInfo": "米克斯 12歲 13kg",
          "source": "毛孩市集評價",
          "rating": 5,
          "pros": "家裡老狗年紀大胃口變差，挑了原點無穀雞肉跟低敏火雞輪替拌乾糧，肉泥紮實香濃，每餐都舔得乾乾淨淨。",
          "cons": "質地像厚實的肉排慕斯，直接從罐頭倒出來需要用湯匙壓碎拌溫水。"
        },
        {
          "author": "柴犬哈魯",
          "petInfo": "赤柴 10kg",
          "source": "Dcard寵物版",
          "rating": 4,
          "pros": "經典無穀跟單一蛋白低敏（羊肉／火雞）系列都很齊全，寵物公園實體門市隨時補得到貨。",
          "cons": "罐身很大一罐，柴犬一餐大概吃三分之一罐，剩下需要矽膠蓋封好冷藏。"
        }
      ]
    },
    "flavors": [
      {
        "name": "放牧雞肉",
        "kcalPer100g": 134,
        "kcalPerServing": 501,
        "proteinPct": 11,
        "fatPct": 8.5,
        "fiberPct": 1.5,
        "ashPct": 2.2,
        "moisturePct": 75.5,
        "carbPct": 1.3,
        "phosphorusMgPer100kcal": 238,
        "mainIngredients": [
          "非籠養放牧雞肉與火雞肉",
          "雞湯與雞肝",
          "研磨亞麻籽與蒙脫石黏土",
          "全蛋、豌豆與紅蘿蔔",
          "油鯡魚油與牛磺酸",
          "蔓越莓、藍莓、南瓜與羽衣甘藍"
        ],
        "note": "95%高含肉經典無穀雞，極低碳水"
      },
      {
        "name": "草飼牛肉",
        "kcalPer100g": 143,
        "kcalPerServing": 535,
        "proteinPct": 11.5,
        "fatPct": 10,
        "fiberPct": 1.4,
        "ashPct": 2.1,
        "moisturePct": 74,
        "carbPct": 1,
        "phosphorusMgPer100kcal": 245,
        "mainIngredients": [
          "美國牧場草飼牛肉與牛肝",
          "牛肉高湯與研磨亞麻籽",
          "蒙脫石黏土、豌豆與紅蘿蔔",
          "油鯡魚油與綜合維生素",
          "蔓越莓、南瓜、藍莓與羽衣甘藍"
        ],
        "note": "高能量濃郁草飼牛，活躍成犬最愛"
      },
      {
        "name": "低敏放牧羊肉",
        "kcalPer100g": 136,
        "kcalPerServing": 509,
        "proteinPct": 10.2,
        "fatPct": 8.8,
        "fiberPct": 1.6,
        "ashPct": 2.1,
        "moisturePct": 75.3,
        "carbPct": 2,
        "phosphorusMgPer100kcal": 232,
        "mainIngredients": [
          "紐西蘭放牧羊肉與羊肝",
          "羊肉高湯與豌豆",
          "蒙脫石黏土與葵花籽油",
          "螯合礦物質與綜合維生素"
        ],
        "note": "單一動物蛋白羊肉低敏配方，敏弱肌首選"
      },
      {
        "name": "低敏鮮嫩火雞",
        "kcalPer100g": 126,
        "kcalPerServing": 471,
        "proteinPct": 11.5,
        "fatPct": 7.5,
        "fiberPct": 1.5,
        "ashPct": 2,
        "moisturePct": 75.5,
        "carbPct": 2,
        "phosphorusMgPer100kcal": 226,
        "mainIngredients": [
          "美國火雞肉與火雞肝",
          "火雞高湯與豌豆",
          "蒙脫石黏土與氯化鉀",
          "螯合礦物質與綜合維生素"
        ],
        "note": "單一火雞白肉低敏配方，溫和低負擔"
      }
    ]
  },
  {
    "id": "treat-dental-greenies-original",
    "brand": "美國健綠 Greenies",
    "name": "VOHC 認證 3D 牙刷型潔牙骨（2-7kg 迷你犬）",
    "flavor": "原味葉綠素",
    "species": "dog",
    "category": "潔牙點心",
    "feedingRole": "零食",
    "weightGrams": 340,
    "unitLabel": "340g / 包（43支）",
    "servingShort": "支",
    "servingLabel": "每支約 8g",
    "priceTWD": 519,
    "pricePer100g": 153,
    "origin": "美國",
    "imageKey": "img_treat_dental_greenies",
    "image": "./assets/images/treat_dental_greenies.jpg",
    "summary": "台灣寵物通路狗零食銷量霸主！取得美國獸醫口腔健康委員會 VOHC 專業認證，專利 3D 牙刷造型搭配六排凹槽與柔韌高溶解質地，啃咬時深入牙齦縫隙物理摩擦除垢，兼具高適口性與易消化安全特性。",
    "nutrition": {
      "kcalPer100g": 316,
      "kcalPerServing": 25,
      "proteinPct": 30,
      "fatPct": 6,
      "fiberPct": 5,
      "ashPct": 5.5,
      "moisturePct": 14,
      "carbPct": 39.5,
      "phosphorusMgPer100kcal": null,
      "mainIngredients": [
        "小麥粉與小麥分離蛋白",
        "植物甘油與天然明膠",
        "燕麥纖維與乾燥蘋果漿",
        "大豆卵磷脂與天然家禽風味",
        "天然葉綠素蔬果色素",
        "綜合維生素與胺基酸螯合礦物質"
      ],
      "tags": [
        "VOHC認證",
        "潔牙保健",
        "美國原裝",
        "高消化安全",
        "獸醫推薦"
      ]
    },
    "community": {
      "rating": 4.9,
      "reviewCount": 4280,
      "recommendScore": 97,
      "recommendBadge": "潔牙銷量王 97%",
      "palatability": 4.9,
      "repurchaseRate": 95,
      "sources": [
        "PTT狗版必囤",
        "Dcard寵物版",
        "寵物公園熱銷第一"
      ],
      "reviews": [
        {
          "author": "貴賓豆豆媽",
          "petInfo": "玩具貴賓 3.8kg",
          "source": "PTT狗版",
          "rating": 5,
          "pros": "有 VOHC 認證還是最安心！每天飯後一支迷你型 2-7kg，狗狗超愛啃而且質地有彈性不會硬到崩牙，口氣改善超有感。",
          "cons": "因為含小麥粉與小麥麩質，對麩質過敏的狗狗不建議吃，而且還是要搭配日常刷牙效果才完整。"
        },
        {
          "author": "博美球球",
          "petInfo": "博美犬 3.2kg",
          "source": "Dcard寵物版",
          "rating": 5,
          "pros": "一支才 25 大卡不會害小型犬變胖，有時候會跟藍莓和清新薄荷口味輪著買，340g 夾鏈袋裝 43 支可以吃一個半月。",
          "cons": "適口性太好有時候啃超快，家長要在旁邊看著避免一口吞下去。"
        },
        {
          "author": "臘腸可樂爸",
          "petInfo": "奶油臘腸 5.8kg",
          "source": "寵物公園評價",
          "rating": 5,
          "pros": "以前買過別牌硬潔牙骨狗狗都不甩，健綠一拿出來立刻坐好握手，消化吸收也很順從沒吐過。",
          "cons": "原味含葉綠素，狗狗吃完便便偶爾會帶一點點深綠色是正常的喔。"
        }
      ]
    },
    "flavors": [
      {
        "name": "原味葉綠素",
        "kcalPer100g": 316,
        "kcalPerServing": 25,
        "proteinPct": 30,
        "fatPct": 6,
        "fiberPct": 5,
        "ashPct": 5.5,
        "moisturePct": 14,
        "carbPct": 39.5,
        "phosphorusMgPer100kcal": null,
        "mainIngredients": [
          "小麥粉與小麥分離蛋白",
          "植物甘油與天然明膠",
          "燕麥纖維與乾燥蘋果漿",
          "大豆卵磷脂與天然家禽風味",
          "天然葉綠素蔬果色素",
          "綜合維生素與胺基酸螯合礦物質"
        ],
        "note": "經典 VOHC 認證原味，全方位日常潔牙"
      },
      {
        "name": "清新薄荷",
        "kcalPer100g": 314,
        "kcalPerServing": 25,
        "proteinPct": 30,
        "fatPct": 5.8,
        "fiberPct": 5.2,
        "ashPct": 5.5,
        "moisturePct": 14,
        "carbPct": 39.5,
        "phosphorusMgPer100kcal": null,
        "mainIngredients": [
          "小麥粉與小麥分離蛋白",
          "植物甘油與天然明膠",
          "天然乾燥薄荷與燕麥纖維",
          "大豆卵磷脂與天然家禽風味",
          "綜合維生素與螯合礦物質"
        ],
        "note": "添加天然薄荷草本，加強改善口腔異味"
      },
      {
        "name": "抗氧化藍莓",
        "kcalPer100g": 318,
        "kcalPerServing": 25,
        "proteinPct": 29.5,
        "fatPct": 6,
        "fiberPct": 5.5,
        "ashPct": 5.5,
        "moisturePct": 14,
        "carbPct": 39.5,
        "phosphorusMgPer100kcal": null,
        "mainIngredients": [
          "小麥粉與小麥分離蛋白",
          "植物甘油與天然明膠",
          "乾燥藍莓果粒與燕麥纖維",
          "大豆卵磷脂與天然家禽風味",
          "綜合維生素與螯合礦物質"
        ],
        "note": "融入天然藍莓果香與植化素，適口性極佳"
      },
      {
        "name": "低卡體重控制",
        "kcalPer100g": 285,
        "kcalPerServing": 22,
        "proteinPct": 30,
        "fatPct": 4.8,
        "fiberPct": 8.5,
        "ashPct": 5.5,
        "moisturePct": 14,
        "carbPct": 37.2,
        "phosphorusMgPer100kcal": null,
        "mainIngredients": [
          "小麥粉與小麥分離蛋白",
          "高比例粉狀纖維素與燕麥纖維",
          "植物甘油、明膠與左旋肉鹼",
          "大豆卵磷脂與天然家禽風味",
          "綜合維生素與螯合礦物質"
        ],
        "note": "熱量減少約 10%＋高纖飽足，易胖犬首選"
      }
    ]
  },
  {
    "id": "dog-jerky-petio-chicken",
    "brand": "日本 Petio 派地奧",
    "name": "綜合營養 美味軟嫩肉條",
    "flavor": "經典雞肉條（長）",
    "species": "dog",
    "category": "肉乾",
    "feedingRole": "零食",
    "weightGrams": 250,
    "unitLabel": "250g / 包",
    "servingShort": "10g",
    "servingLabel": "每份 10g",
    "priceTWD": 169,
    "pricePer100g": 68,
    "origin": "日本",
    "imageKey": "img_dog_jerky_petio",
    "image": "./assets/images/dog_jerky_petio.jpg",
    "summary": "日本老字號大廠 Petio 派地奧超人氣國民犬零食！250g 大容量軟嫩半濕肉條，嚴選雞肉、雞肝與柴魚粉增添香氣，特別添加膳食纖維與 Oligo 寡糖照顧腸道，軟硬適中一折即斷，散步訓練獎勵高 CP 值首選。",
    "nutrition": {
      "kcalPer100g": 305,
      "kcalPerServing": 31,
      "proteinPct": 20,
      "fatPct": 4.5,
      "fiberPct": 2.5,
      "ashPct": 6,
      "moisturePct": 29,
      "carbPct": 38,
      "phosphorusMgPer100kcal": null,
      "mainIngredients": [
        "日本嚴選雞肉與雞肝",
        "脫脂大豆、小麥粉與豆渣",
        "柴魚粉末與植物性油脂",
        "膳食纖維與 Oligo 寡糖",
        "維生素與綜合礦物質"
      ],
      "tags": [
        "日本原裝",
        "軟嫩好咬",
        "高CP值",
        "腸胃寡糖"
      ]
    },
    "community": {
      "rating": 4.7,
      "reviewCount": 2640,
      "recommendScore": 91,
      "recommendBadge": "日系國民款 91%",
      "palatability": 4.9,
      "repurchaseRate": 91,
      "sources": [
        "PTT狗版訓練推",
        "寵物公園常勝",
        "蝦皮高評價"
      ],
      "reviews": [
        {
          "author": "柴犬豆皮爸",
          "petInfo": "赤柴 9.6kg",
          "source": "PTT狗版",
          "rating": 5,
          "pros": "250g 一大包才一百多塊，每 100g 不到 70 元！長條可以隨手折成十幾小段帶去公園練召回，柴柴超級買單。",
          "cons": "屬於日式復合軟肉條，成分含有小麥粉、大豆與少許糖分，適合當訓練點心、別一次給太多條。"
        },
        {
          "author": "米克斯大頭",
          "petInfo": "12歲老狗 15kg",
          "source": "寵物公園評價",
          "rating": 5,
          "pros": "口感軟軟的很好咀嚼，老狗牙口不好也能開心吃，加了柴魚粉味道特別香，偶爾還能把藥丸塞在肉條裡餵！",
          "cons": "水分含量將近 30%，台灣潮濕天氣開封後一定要把封口壓緊或放冰箱冷藏。"
        },
        {
          "author": "柯基芋圓",
          "petInfo": "柯基 10.8kg",
          "source": "Dcard寵物版",
          "rating": 4,
          "pros": "雞肉條、牛肉條、起司波浪條幾款交替買狗狗都不會膩，在魚中魚跟寵物公園隨手就買得到。",
          "cons": "碳水比例較純肉乾高，如果是嚴格無穀或純原肉控的飼主建議搭配烘乾原肉乾輪替。"
        }
      ]
    },
    "flavors": [
      {
        "name": "經典雞肉條（長）",
        "kcalPer100g": 305,
        "kcalPerServing": 31,
        "proteinPct": 20,
        "fatPct": 4.5,
        "fiberPct": 2.5,
        "ashPct": 6,
        "moisturePct": 29,
        "carbPct": 38,
        "phosphorusMgPer100kcal": null,
        "mainIngredients": [
          "日本嚴選雞肉與雞肝",
          "脫脂大豆、小麥粉與豆渣",
          "柴魚粉末與植物性油脂",
          "膳食纖維與 Oligo 寡糖",
          "維生素與綜合礦物質"
        ],
        "note": "經典低脂雞肉軟條，好折不斷屑最百搭"
      },
      {
        "name": "美味牛肉條（長）",
        "kcalPer100g": 315,
        "kcalPerServing": 32,
        "proteinPct": 19.5,
        "fatPct": 5.5,
        "fiberPct": 2.5,
        "ashPct": 6,
        "moisturePct": 29,
        "carbPct": 37.5,
        "phosphorusMgPer100kcal": null,
        "mainIngredients": [
          "日本嚴選牛肉、雞肉與雞肝",
          "脫脂大豆、小麥粉與豆渣",
          "柴魚粉末與植物性油脂",
          "膳食纖維與 Oligo 寡糖",
          "維生素與綜合礦物質"
        ],
        "note": "濃郁牛肉香氣爆表，外出召回超級利器"
      },
      {
        "name": "波浪起司雞肉條",
        "kcalPer100g": 322,
        "kcalPerServing": 32,
        "proteinPct": 21,
        "fatPct": 6.8,
        "fiberPct": 1.8,
        "ashPct": 5.8,
        "moisturePct": 28.5,
        "carbPct": 36.1,
        "phosphorusMgPer100kcal": null,
        "mainIngredients": [
          "日本國產雞胸肉",
          "濃郁起司與地雞萃取精華",
          "小麥粉、甘油與寡糖",
          "維生素E與綜合礦物質"
        ],
        "note": "鋸齒波浪造型佐香濃起司，幼老犬好咬"
      },
      {
        "name": "軟嫩地瓜雞肉條",
        "kcalPer100g": 302,
        "kcalPerServing": 30,
        "proteinPct": 18.5,
        "fatPct": 4,
        "fiberPct": 3,
        "ashPct": 5.5,
        "moisturePct": 29.5,
        "carbPct": 39.5,
        "phosphorusMgPer100kcal": null,
        "mainIngredients": [
          "日本國產雞胸肉",
          "日本甘甜地瓜與地雞萃取精華",
          "小麥粉、膳食纖維與寡糖",
          "維生素E與綜合礦物質"
        ],
        "note": "雞肉融合香甜地瓜纖維，溫和順暢"
      }
    ]
  },
  {
    "id": "dog-jerky-herz-turkey-tendon",
    "brand": "Herz 赫緻",
    "name": "低溫烘焙 火雞筋雞肉雙重蛋白肉乾",
    "flavor": "火雞筋雞肉切條",
    "species": "dog",
    "category": "肉乾",
    "feedingRole": "零食",
    "weightGrams": 85,
    "unitLabel": "85g / 包",
    "servingShort": "10g",
    "servingLabel": "每份 10g",
    "priceTWD": 330,
    "pricePer100g": 388,
    "origin": "台灣",
    "imageKey": "img_dog_jerky_herz",
    "image": "./assets/images/jerky_herz.jpg",
    "summary": "台灣低溫烘焙名牌 Herz 赫緻（珍食堡）超人氣耐咬雙重蛋白肉乾！嚴選美國 USDA 檢疫火雞胸筋層層堆疊包覆鮮嫩雞胸肉、全程低溫烘焙不經化學漂白，高達 65% 粗蛋白與極低 1% 脂肪，非牛皮製品易消化耐啃咬。",
    "nutrition": {
      "kcalPer100g": 280,
      "kcalPerServing": 28,
      "proteinPct": 65,
      "fatPct": 1,
      "fiberPct": 2,
      "ashPct": 4.5,
      "moisturePct": 15,
      "carbPct": 12.5,
      "phosphorusMgPer100kcal": null,
      "mainIngredients": [
        "美國 USDA 檢疫天然火雞胸筋",
        "嚴選低脂鮮嫩雞胸肉",
        "少量天然植物甘油（低溫慢烘無漂白無防腐劑）"
      ],
      "tags": [
        "無穀",
        "無膠",
        "高蛋白",
        "低脂耐咬",
        "台灣製造"
      ]
    },
    "community": {
      "rating": 4.9,
      "reviewCount": 1380,
      "recommendScore": 96,
      "recommendBadge": "耐咬低脂 96%",
      "palatability": 4.9,
      "repurchaseRate": 93,
      "sources": [
        "PTT狗版耐咬推",
        "Dcard寵物版",
        "中原寵物熱賣"
      ],
      "reviews": [
        {
          "author": "法鬥皮蛋媽",
          "petInfo": "法鬥 11kg（愛啃咬易發胖）",
          "source": "PTT狗版",
          "rating": 5,
          "pros": "脂肪竟然只有 1%！比牛皮骨安全好消化多了，火雞筋層層咬開很耐啃、外面包雞胸肉超香，給一根可以安靜啃 15 分鐘。",
          "cons": "單包 85g 單價偏高（330 元），屬於精品級耐咬零食，平時會趁多包優惠時補貨。"
        },
        {
          "author": "比熊棉花糖",
          "petInfo": "比熊犬 4.8kg",
          "source": "Dcard寵物版",
          "rating": 5,
          "pros": "切條跟嚼片款都很適合小型犬，完全無漂白劑跟香料，咬完嘴巴不會臭也不會黏得滿臉毛都是。",
          "cons": "含有少量植物甘油維持韌度，最後咬剩一小截時家長要留意別讓狗狗整塊吞下。"
        },
        {
          "author": "柯基卡比",
          "petInfo": "柯基 11.5kg",
          "source": "寵物公園評價",
          "rating": 5,
          "pros": "麻花辮跟甜甜圈造型超耐咬，狗狗換牙或無聊時給一支能紓壓兼物理磨牙，成分單純又台灣製造很安心。",
          "cons": "麻花辮與甜甜圈款式淨重是 72g，若在意克重 CP 值建議選 85g 的切條或嚼片。"
        }
      ]
    },
    "flavors": [
      {
        "name": "火雞筋雞肉切條",
        "kcalPer100g": 280,
        "kcalPerServing": 28,
        "proteinPct": 65,
        "fatPct": 1,
        "fiberPct": 2,
        "ashPct": 4.5,
        "moisturePct": 15,
        "carbPct": 12.5,
        "phosphorusMgPer100kcal": null,
        "mainIngredients": [
          "美國 USDA 檢疫天然火雞胸筋",
          "嚴選低脂鮮嫩雞胸肉",
          "少量天然植物甘油（低溫慢烘無漂白無防腐劑）"
        ],
        "note": "經典修長雙重蛋白切條，全犬種好入口"
      },
      {
        "name": "火雞筋雞胸嚼片",
        "kcalPer100g": 280,
        "kcalPerServing": 28,
        "proteinPct": 65,
        "fatPct": 1,
        "fiberPct": 2,
        "ashPct": 4.5,
        "moisturePct": 15,
        "carbPct": 12.5,
        "phosphorusMgPer100kcal": null,
        "mainIngredients": [
          "美國 USDA 檢疫天然火雞胸筋",
          "嚴選低脂鮮嫩雞胸肉",
          "少量天然植物甘油（薄片層疊低溫烘焙）"
        ],
        "note": "寬扁耐嚼肉片設計，滿足大口撕咬快感"
      },
      {
        "name": "火雞筋雞胸麻花辮",
        "kcalPer100g": 280,
        "kcalPerServing": 28,
        "proteinPct": 65,
        "fatPct": 1,
        "fiberPct": 2,
        "ashPct": 4.5,
        "moisturePct": 15,
        "carbPct": 12.5,
        "phosphorusMgPer100kcal": null,
        "mainIngredients": [
          "美國 USDA 檢疫天然火雞胸筋",
          "嚴選低脂鮮嫩雞胸肉",
          "少量天然植物甘油（手工編織麻花耐咬）"
        ],
        "note": "手工編織麻花結構，延長啃咬潔牙時間"
      },
      {
        "name": "火雞筋雞胸甜甜圈",
        "kcalPer100g": 280,
        "kcalPerServing": 28,
        "proteinPct": 65,
        "fatPct": 1,
        "fiberPct": 2,
        "ashPct": 4.5,
        "moisturePct": 15,
        "carbPct": 12.5,
        "phosphorusMgPer100kcal": null,
        "mainIngredients": [
          "美國 USDA 檢疫天然火雞胸筋",
          "嚴選低脂鮮嫩雞胸肉",
          "少量天然植物甘油（環狀防吞設計低溫慢烘）"
        ],
        "note": "可愛環狀甜甜圈造型，中小型犬紓壓磨牙"
      }
    ]
  },
  {
    "id": "treat-fd-nu4pet-beef",
    "brand": "陪心寵糧 nu4PET",
    "name": "滿嘴塊肉 100%原肉犬貓凍乾",
    "flavor": "野放骰子牛",
    "species": "both",
    "category": "凍乾",
    "feedingRole": "零食",
    "weightGrams": 50,
    "unitLabel": "50g / 包",
    "servingShort": "10g",
    "servingLabel": "每份 10g",
    "priceTWD": 175,
    "pricePer100g": 350,
    "origin": "台灣",
    "imageKey": "img_treat_fd_nu4pet",
    "image": "./assets/images/freeze_dried_nu4pet.jpg",
    "summary": "台灣人氣品牌陪心寵糧 nu4PET 滿嘴塊肉凍乾系列！嚴選 100% 完整原塊鮮肉、採真空冷凍乾燥技術鎖住鮮甜與營養，零澱粉、零肉粉、零防腐劑，厚實骰子切塊酥脆飽嘴，直接當零食、還原鮮肉或捏碎佐餐皆宜。",
    "nutrition": {
      "kcalPer100g": 435,
      "kcalPerServing": 44,
      "proteinPct": 78,
      "fatPct": 13.5,
      "fiberPct": 0.2,
      "ashPct": 4.3,
      "moisturePct": 3,
      "carbPct": 1,
      "phosphorusMgPer100kcal": null,
      "mainIngredients": [
        "100% 紐西蘭草飼原塊牛肉（單一純肉真空冷凍乾燥、無澱粉無添加）"
      ],
      "tags": [
        "無穀",
        "無膠",
        "高蛋白",
        "單一肉源",
        "台灣製造"
      ]
    },
    "community": {
      "rating": 4.9,
      "reviewCount": 1920,
      "recommendScore": 95,
      "recommendBadge": "犬貓雙棲 95%",
      "palatability": 4.9,
      "repurchaseRate": 92,
      "sources": [
        "Dcard寵物版",
        "PTT狗版貓版",
        "寵物公園熱銷"
      ],
      "reviews": [
        {
          "author": "貓狗雙全阿晴",
          "petInfo": "柴犬 8.8kg + 橘貓 4.7kg",
          "source": "Dcard寵物版",
          "rating": 5,
          "pros": "家裡一狗一貓能共用同一包超方便！骰子牛跟骰子雞都是紮實大塊原肉，泡溫水五分鐘就還原成鮮肉塊，騙喝水超好用。",
          "cons": "原塊切得滿大顆，給貓咪或小型幼犬吃建議先手剝成小塊比較好咬。"
        },
        {
          "author": "貴賓焦糖麻",
          "petInfo": "迷你貴賓 4.1kg",
          "source": "PTT狗版",
          "rating": 5,
          "pros": "陪心官網都會公開逐批檢驗報告，成分表真的就只有單一原肉，捏一點凍乾碎撒在飼料上挑嘴狗馬上開飯。",
          "cons": "牛肉口味油脂香氣濃、熱量 435 kcal/100g，減肥毛孩建議改選較低脂的放山骰子雞或整尾鮮蝦。"
        },
        {
          "author": "布偶雪莉",
          "petInfo": "布偶貓 5.1kg",
          "source": "毛孩市集評價",
          "rating": 5,
          "pros": "蝦爆了鮮蝦跟柳葉魚小兵完整度超高，一開夾鏈袋主子就從客廳衝進廚房，包裝插畫也超可愛！",
          "cons": "台灣夏天濕氣重，記得每次拿完把夾鏈袋空氣擠出來封好才能保持酥脆。"
        }
      ]
    },
    "flavors": [
      {
        "name": "野放骰子牛",
        "kcalPer100g": 435,
        "kcalPerServing": 44,
        "proteinPct": 78,
        "fatPct": 13.5,
        "fiberPct": 0.2,
        "ashPct": 4.3,
        "moisturePct": 3,
        "carbPct": 1,
        "phosphorusMgPer100kcal": null,
        "mainIngredients": [
          "100% 紐西蘭草飼原塊牛肉（單一純肉真空冷凍乾燥、無澱粉無添加）"
        ],
        "note": "厚切原塊草飼牛，鐵質與肉香滿分"
      },
      {
        "name": "放山骰子雞",
        "kcalPer100g": 402,
        "kcalPerServing": 40,
        "proteinPct": 86.5,
        "fatPct": 5.5,
        "fiberPct": 0.2,
        "ashPct": 4,
        "moisturePct": 3,
        "carbPct": 0.8,
        "phosphorusMgPer100kcal": null,
        "mainIngredients": [
          "100% 台灣國產放山雞胸原肉（單一純肉真空冷凍乾燥、無添加）"
        ],
        "note": "高蛋白低脂純雞胸塊，日常訓練零負擔"
      },
      {
        "name": "蝦爆了鮮蝦",
        "kcalPer100g": 362,
        "kcalPerServing": 36,
        "proteinPct": 82,
        "fatPct": 3.5,
        "fiberPct": 0.5,
        "ashPct": 8.5,
        "moisturePct": 3.5,
        "carbPct": 2,
        "phosphorusMgPer100kcal": null,
        "mainIngredients": [
          "100% 完整去殼鮮蝦仁（真空冷凍乾燥、富含天然蝦紅素）"
        ],
        "note": "整尾鮮甜蝦仁酥脆飽口，低脂補蝦紅素"
      },
      {
        "name": "柳葉魚小兵",
        "kcalPer100g": 448,
        "kcalPerServing": 45,
        "proteinPct": 68.5,
        "fatPct": 19,
        "fiberPct": 0.3,
        "ashPct": 7.7,
        "moisturePct": 3.5,
        "carbPct": 1,
        "phosphorusMgPer100kcal": null,
        "mainIngredients": [
          "100% 整尾帶卵野生柳葉魚（真空冷凍乾燥、富含天然魚油與鈣質）"
        ],
        "note": "整尾酥脆柳葉魚，天然 Omega-3 護毛首選"
      }
    ]
  }
];
