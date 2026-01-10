const healthData = {
    emergency: {
        title: "🚑 紧急/急诊 (Ügyelet)",
        process: "<strong>就医流程：</strong><br>1. 紧急呼叫 112。<br>2. 周末或夜间寻找 Felnőtt Ügyelet。",
        docs: "需带文件：身份证、TAJ 卡、护照。",
        list: [
            { h: "Mentőt kérek!", c: "我要叫救护车！" },
            { h: "Sürgős eset!", c: "紧急情况！" }
        ]
    },
    gp: {
        title: "👨‍⚕️ 家庭医生 (Háziorvos)",
        process: "<strong>就医流程：</strong><br>1. 先找自己区域的家庭医生预约。<br>2. 拿假条或转诊单。",
        docs: "需带文件：TAJ 卡、地址卡。",
        list: [
            { h: "Időpontot kérek.", c: "我想预约。" },
            { h: "Beteg vagyok.", c: "我生病了。" }
        ]
    },
    pharmacy: {
        title: "💊 药店买药 (Patika)",
        process: "<strong>流程：</strong><br>1. 处方药需刷 TAJ 卡读取电子处方。",
        docs: "需带文件：TAJ 卡。",
        list: [
            { h: "Receptre kapható?", c: "这是处方药吗？" },
            { h: "Torokfájásra kérek.", c: "我要治嗓子疼的。" }
        ]
    },
    specialist: {
        title: "🦷 牙科/专科 (Szakrendelés)",
        process: "<strong>流程：</strong><br>1. 大部分需要家庭医生的 Beutaló (转诊单)。",
        docs: "需带文件：TAJ 卡、转诊单。",
        list: [
            { h: "Fáj a fogam.", c: "我牙疼。" },
            { h: "Beutalót hoztam.", c: "我带了转诊单。" }
        ]
    }
};