// leisure-data.js - 布达佩斯娱乐大富翁数据中心

const leisureGuides = {
    // 1. 温泉板块
    thermal: {
        title: "🛀 塞切尼/盖莱特温泉 (Thermal Bath)",
        steps: [
            "选择柜子票(Szekrény)或独立更衣间票(Kabin)",
            "刷手环进场，在感应器上查看自己的柜子号",
            "必须先淋浴再入池，室内外共有数十个不同温度的池子"
        ],
        docs: ["泳衣泳裤", "塑料拖鞋 (Papucs - 强制要求)", "毛巾", "泳帽 (仅游泳池强制)"],
        notes: "室外池下棋是塞切尼的特色。注意：如果手环弄丢了，赔偿金非常高，请务必带好。",
        phrases: [
            { h: "Kérnék egy jegyet kabinnal.", c: "我要一张带更衣间的票。" },
            { h: "Hol vannak a szaunák?", c: "桑拿房在哪里？" },
            { h: "Ez a medence hány fokos?", c: "这个池子多少度？" }
        ]
    },

    // 2. 滑冰板块
    winter_sports: {
        title: "⛸️ 城市公园滑冰场 (City Park Ice Rink)",
        steps: [
            "建议在线买票避免排队，现场刷二维码进场",
            "去储物柜存包，然后凭票去租鞋处领取滑冰鞋",
            "滑行方向统一为逆时针"
        ],
        docs: ["手套 (强制建议，防止摔倒割伤)", "身份证件 (租鞋可能需要查看)", "厚袜子"],
        notes: "这是全欧最大的露天滑冰场。如果不想滑冰，去旁边的 Vajdahunyad 城堡散步也是免费的。",
        phrases: [
            { h: "Szeretnék korcsolyát kölcsönözni.", c: "我想租滑冰鞋。" },
            { h: "42-es méretet kérek.", c: "我要42码的。" },
            { h: "Hol tudom leadni a cipőt?", c: "哪里可以还鞋？" }
        ]
    },

    // 3. 动物园与马戏团
    zoo_circus: {
        title: "🐘 动物园与马戏团 (Zoo & Circus)",
        steps: [
            "动物园很大，建议从英雄广场侧门进，按顺时针游览",
            "马戏团演出通常在周末，建议提前在网上订好位置",
            "可以在动物园购买专门的饲料喂食草食动物"
        ],
        docs: ["学生证 (25岁以下折扣很大)", "现金 (园内部分小摊只收现金)"],
        notes: "匈牙利国家马戏团是欧洲最高水准之一，即使不懂匈语也能看懂精彩的杂技表演。",
        phrases: [
            { h: "Két felnőtt jegyet kérek.", c: "请给我两张成人票。" },
            { h: "Mikor kezdődik a fóka show?", c: "海豹表演什么时候开始？" },
            { h: "Szabad etetni az állatokat?", c: "可以喂动物吗？" }
        ]
    },

    // 4. 商场购物
    shopping: {
        title: "🛍️ 大型商场 (Westend / Aréna / Allee)",
        steps: [
            "布达佩斯商场布局类似，通常负一层是超市，顶层是电影院和美食广场",
            "退税：单笔满额可找柜台开具 Tax-Free 表格",
            "结账前询问是否需要积分卡或购物袋"
        ],
        docs: ["护照原件/照片 (退税用)", "银行卡 (双币卡或全币种卡均可)"],
        notes: "Westend 就在西站旁边，Aréna 面积最大。周日商场通常开门，但里面的药店或邮局可能关门。",
        phrases: [
            { h: "Kér szatyrot?", c: "您要袋子吗？(店员问)" },
            { h: "Hol van a mosdó?", c: "厕所在哪？" },
            { h: "Vissza tudom hozni, ha nem jó?", c: "如果不合适我可以拿回来退换吗？" }
        ]
    },

    // 5. 室内游乐场
    kids_play: {
        title: "🎡 室内游乐场 (Cyberjump / Elevenpark)",
        steps: [
            "Cyberjump(蹦床)必须穿特殊的防滑袜，不能穿普通袜子",
            "进入前需签署电子安全免责声明",
            "贵重物品放入电子更衣柜"
        ],
        docs: ["防滑袜 (Tapadós zokni)", "运动装", "水壶"],
        notes: "Elevenpark 适合10岁以下，Cyberjump 适合大孩子和成人。建议工作日去，人少且票价便宜。",
        phrases: [
            { h: "Aláírtam a felelősségvállalási nyilatkozatot.", c: "我已经签了免责声明。" },
            { h: "Hány percem van még?", c: "我还有多少分钟时间？" }
        ]
    },

    // 6. 博物馆
    museums: {
        title: "🎨 博物馆与科学宫 (Fine Arts / Csopa)",
        steps: [
            "大件背包必须存放在寄存处 (Ruhatár)",
            "学生证/欧盟居民26岁以下常有半价优惠",
            "Csopa (科学宫) 是亲子游的首选，充满物理实验"
        ],
        docs: ["学生证 (Diákigazolvány)", "语音导览租借费"],
        notes: "每个月通常有一个周六，部分博物馆对家庭和26岁以下青少年免费，建议关注官网。",
        phrases: [
            { h: "Ingyenes a belépés ma?", c: "今天入场免费吗？" },
            { h: "Vannak magyar nyelvű feliratok?", c: "有匈语标注吗？" }
        ]
    },

    // 7. 酒吧与废墟酒吧
    nightlife: {
        title: "🍺 废墟酒吧 (Ruin Bars / Szimpla Kert)",
        steps: [
            "门口安检会检查 ID 和随身包包",
            "通常直接去吧台点酒并支付，不用等服务员过来",
            "离开时记得带好随身财物，夜店区域人多杂乱"
        ],
        docs: ["护照/身份证 (18岁以上方可入内)"],
        notes: "Szimpla Kert 是必去地标。注意：匈牙利酒吧通常在账单里包含 10%-15% 服务费，不用额外给小费。",
        phrases: [
            { h: "Egy korsó sört kérek.", c: "我要一扎啤酒。" },
            { h: "Kártyával lehet fizetni?", c: "可以刷卡吗？" },
            { h: "Egészségedre!", c: "干杯！" }
        ]
    },

    // 8. 华人娱乐
    chinese_ent: {
        title: "🎤 华人娱乐 (唐人街 / KTV / 美食夜市)",
        steps: [
            "夏天 17:00 后，唐人街 (Jegenye utca) 有露天美食摊位",
            "KTV 通常需要通过微信或电话提前预订大中小包厢",
            "大部分华人超市和餐厅支持微信/支付宝支付"
        ],
        docs: ["现金 (部分小摊只收现金或转账)"],
        notes: "唐人街是布达佩斯华人的社交中心。每年春节期间这里会有隆重的庙会活动。",
        phrases: [
            { h: "Kínai negyed", c: "唐人街" },
            { h: "Finom volt a vacsora.", c: "晚餐很好吃。" },
            { h: "Fizetni szeretnék.", c: "我想买单。" }
        ]
    }
};