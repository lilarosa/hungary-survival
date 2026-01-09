// healthcare-data.js

const healthGuides = {
    emergency: {
        title: "🆘 急诊与救护车 (Mentők/Sürgősségi)",
        steps: [
            "拨打核心求助电话 112（有英文接线员）",
            "清晰告知：位置(Hol?)、发生了什么(Mi történt?)、多少人受伤",
            "在门口等待救护车，准备好进入大楼的密码"
        ],
        docs: ["护照 (Útlevél)", "TAJ 医保卡", "过敏史/长期服药清单"],
        notes: "匈牙利急诊按病症严重程度分流（Triage），轻症可能需要等待 4-8 小时。如果没有 TAJ 卡，公立医院会事后寄送高额账单。",
        phrases: [
            { h: "Mentőt kérek!", c: "我要叫救护车！" },
            { h: "Baleset történt.", c: "发生了事故。" },
            { h: "Erős mellkasi fájdalom.", c: "剧烈胸痛。" },
            { h: "Ömlik a vér.", c: "流血不止。" },
            { h: "Nem lélegzik.", c: "没有呼吸了。" }
        ]
    },
    gp: {
        title: "👨‍⚕️ 家庭医生 (Háziorvos)",
        steps: [
            "在所在区域（Körzet）根据地址卡绑定医生",
            "发送邮件或拨打电话预约 (Időpontfoglalás)",
            "常规小病、开转诊单、开处方药都找他"
        ],
        docs: ["地址卡 (Lakcímkártya)", "TAJ 医保卡", "身份证/护照"],
        notes: "家庭医生通常有固定的开诊时间（Rendelési idő），上午或下午轮替。非开诊时间需找急诊或值班医生（Orvosi Ügyelet）。",
        phrases: [
            { h: "Szeretnék időpontot kérni.", c: "我想预约一个时间。" },
            { h: "Lázas vagyok és köhögök.", c: "我发烧且咳嗽。" },
            { h: "Fáj a torkom.", c: "我嗓子疼。" },
            { h: "Beutalót szeretnék kérni vérvételre.", c: "我想开张验血的转诊单。" }
        ]
    },
    pharmacy: {
        title: "💊 药店购买 (Gyógyszertár)",
        steps: [
            "寻找绿色十字标志 (Gyógyszertár/Patika)",
            "出示身份证（匈牙利现在是电子处方，刷身份证即可读取）",
            "确认服药频率：一天几次？饭前还是饭后？"
        ],
        docs: ["身份证/护照", "TAJ 卡 (医保可报销部分药费)"],
        notes: "非处方药 (Vény nélkül) 可直接购买。夜间找 'Ügyeletes Patika'（值班药店），门铃旁通常贴有最近的值班表。",
        phrases: [
            { h: "Vény nélkül kapható?", c: "这个不需要处方吗？" },
            { h: "Hányszor egy nap?", c: "一天吃几次？" },
            { h: "Étkezés előtt vagy után?", c: "饭前还是饭后？" },
            { h: "Lázcsillapítót keresek.", c: "我想买退烧药。" }
        ]
    },
    specialist: {
        title: "🦷 专科与牙医 (Szakrendelő/Fogorvosi)",
        steps: [
            "拿到家庭医生的转诊单 (Beutaló) —— 牙医通常不需要",
            "拨打专科医院电话进行排号预约",
            "牙医：公立虽然免费但排队极长且不含高额材料，建议找私立"
        ],
        docs: ["转诊单 (Beutaló)", "TAJ 卡", "之前的 X 光片/报告"],
        notes: "专科（如眼科、皮肤科、B超）排队可能长达数周甚至数月。紧急情况请直接去急诊。",
        phrases: [
            { h: "Fáj a fogam.", c: "我牙疼。" },
            { h: "Szeretnék egy röntgent.", c: "我想照个 X 光。" },
            { h: "Mikor lesz az időpontom?", c: "我的预约是什么时候？" },
            { h: "Ez fizetős szolgáltatás?", c: "这是付费服务吗？" }
        ]
    }
};