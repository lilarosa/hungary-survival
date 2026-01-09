const sceneData = {
    oif: {
        title: "🏛️ 移民局 (OIF)",
        categories: [
            {
                name: "预约与抵达 (30句精选)",
                list: [
                    { h: "Időpontra jöttem, itt a visszaigazolás.", c: "我是按预约来的，这是确认单。" },
                    { h: "Sorszámot szeretnék húzni ügyintézéshez.", c: "我想取个号办理业务。" },
                    { h: "Késem tíz percet, még érvényes az időpontom?", c: "我迟到了10分钟，预约还有效吗？" },
                    { h: "Nem kaptam visszaigazoló e-mailt.", c: "我没收到确认邮件。" },
                    { h: "Melyik ablaknál kell jelentkeznem?", c: "我该去哪个窗口报到？" },
                    { h: "Szeretnék időpontot módosítani.", c: "我想修改预约时间。" },
                    { h: "Meghosszabbítani jöttem a tartózkodási engedélyem.", c: "我来办理居留续签。" },
                    { h: "Itt kell várnom, amíg szólítanak?", c: "是在这等叫号吗？" }
                ]
            },
            {
                name: "居留卡、地址卡与材料",
                list: [
                    { h: "Elvesztettem a kártyámat, újat igényelnék.", c: "卡丢了，想申请补办。" },
                    { h: "Megváltozott a lakcímem, bejelenteni jöttem.", c: "地址变了，来报备。" },
                    { h: "Ez a kártya meddig érvényes?", c: "这张卡有效期到什么时候？" },
                    { h: "Itt vannak a hiánypótolt dokumentumok.", c: "这是补交的材料。" },
                    { h: "Milyen papír hiányzik még?", c: "还缺什么材料？" },
                    { h: "Kérem a munkáltatói igazolást.", c: "请给我工作证明。" },
                    { h: "Kell még ujjnyomatot adnom?", c: "还需要录指纹吗？" },
                    { h: "Mikor kapom meg a határozatot?", c: "我什么时候能拿到决定书？" },
                    { h: "Postán küldik ki a kártyát?", c: "卡是邮寄出的吗？" },
                    { h: "Szeretnék egy igazolást a folyamatban lévő ügyről.", c: "我想要一张证明，说明手续正在办理中。" }
                ]
            },
            {
                name: "进阶沟通",
                list: [
                    { h: "Beszélhetünk angolul?", c: "能说英语吗？" },
                    { h: "Lassabban mondaná, kérem?", c: "能请您说慢点吗？" },
                    { h: "Ezt leírná nekem egy papírra?", c: "能把这个写在纸上给我吗？" },
                    { h: "Nem értem ezt a kifejezést.", c: "我不理解这个词的意思。" },
                    { h: "Ki az ügyintézőm?", c: "我的经办人是谁？" },
                    { h: "Szeretnék beszélni az osztályvezetővel.", c: "我想和科长谈谈。" },
                    { h: "Hogyan tudok fellebbezni?", c: "我该如何申诉？" }
                ]
            }
        ]
    },
    utility: {
        title: "💡 水电煤气与邮局",
        categories: [
            {
                name: "报数与账单",
                list: [
                    { h: "Szeretném diktálni a vízóra állását.", c: "我想报水表数。" },
                    { h: "Hol tudom befizetni ezt a csekket?", c: "哪里能付这张单子？" },
                    { h: "Nem kaptam meg a gázszámlát.", c: "我没收到煤气账单。" },
                    { h: "Túlfizetésem van, visszakérhetem?", c: "我多付了钱，能退吗？" },
                    { h: "Át szeretném írni a villanyórát.", c: "我想把电表过户。" },
                    { h: "Miért ilyen magas a számla?", c: "账单为什么这么贵？" },
                    { h: "Szeretnék részletfizetést kérni.", c: "我想申请分期付款。" },
                    { h: "Ellenőrizni kellene a mérőórát.", c: "需要检查一下表计。" }
                ]
            },
            {
                name: "邮局与包裹 (Posta)",
                list: [
                    { h: "Csomagot jöttem átvenni, itt az értesítő.", c: "我来取包裹，这是通知单。" },
                    { h: "Itt van az útlevelem az azonosításhoz.", c: "这是我的护照用于身份验证。" },
                    { h: "Szeretnék feladni egy ajánlott levelet.", c: "我想寄一封挂号信。" },
                    { h: "Mibe kerül a gyorsasági szállítás?", c: "特快寄送多少钱？" },
                    { h: "Van rajta vámtartozás?", c: "这件有欠关税吗？" },
                    { h: "Mikor érkezik meg a csomag Kínába?", c: "包裹什么时候到中国？" },
                    { h: "Szeretnék bélyeget venni.", c: "我想买邮票。" },
                    { h: "Hol tudom kitölteni a nyomtatványt?", c: "哪里可以填申请表？" }
                ]
            },
            {
                name: "应急报修",
                list: [
                    { h: "Nincs áram a lakásban.", c: "家里没电了。" },
                    { h: "Gázszagot érzek.", c: "我闻到了煤气味（极度重要！）。" },
                    { h: "Csőtörés van, folyik a víz.", c: "水管爆了，到处是水。" },
                    { h: "Nem működik az internet.", c: "网断了。" }
                ]
            }
        ]
    },
    market: {
        title: "🛒 超市与购物",
        categories: [
            {
                name: "寻找与选购",
                list: [
                    { h: "Hol találom a tejet / rizst?", c: "牛奶/大米在哪里？" },
                    { h: "Van ebből frissebb vagy másik méret?", c: "这个有更鲜的或者别的尺寸吗？" },
                    { h: "Szeretnék 20 deka sonkát.", c: "我要200克火腿。" },
                    { h: "Ez a hús mikori?", c: "这肉是什么时候的？" },
                    { h: "Hol van a próbafülke?", c: "试衣间在哪里？" },
                    { h: "Ez akciós termék?", c: "这是特价商品吗？" }
                ]
            },
            {
                name: "结账与售后",
                list: [
                    { h: "Kártyával fizetek.", c: "我刷卡支付。" },
                    { h: "Kérek egy zacskót.", c: "请给我一个袋子。" },
                    { h: "Nincs gyűjtőkártyám.", c: "我没有积分卡。" },
                    { h: "Áfás számlát kérek.", c: "我要开公司税号发票。" },
                    { h: "Ez a termék hibás, szeretném visszavinni.", c: "这个坏了，我要退货。" },
                    { h: "Hol tudom visszaadni az üvegeket?", c: "哪里可以退瓶子？" },
                    { h: "Tudna adni egy kisebb kosarat?", c: "能给我个小篮子吗？" }
                ]
            }
        ]
    },
    housing: {
        title: "🏠 房东、邻居与维修",
        categories: [
            {
                name: "房东沟通",
                list: [
                    { h: "Elromlott a kazán, nincs fűtés.", c: "锅炉坏了，没暖气。" },
                    { h: "Nincs meleg víz.", c: "没热水。" },
                    { h: "Beázik a fürdőszoba.", c: "浴室漏水了。" },
                    { h: "Mikor jön a szerelő?", c: "修理工什么时候来？" },
                    { h: "Átmentem a bérleti díjat.", c: "房租我转过去了。" },
                    { h: "Kérhetek egy bizonylatot a fizetésről?", c: "能给我个收据吗？" }
                ]
            },
            {
                name: "邻居与生活",
                list: [
                    { h: "Én vagyok az új szomszéd.", c: "我是新来的邻居。" },
                    { h: "Elnézést a zajért, felújítunk.", c: "抱歉吵到大家，我们在装修。" },
                    { h: "Túl hangos a zene, le tudná halkítani?", c: "音乐太响了，能请调小点吗？" },
                    { h: "Hová kell tenni a szelektív hulladékot?", c: "分类垃圾放哪？" },
                    { h: "Kölcsön tudna adni egy fúrót?", c: "能借个电钻吗？" }
                ]
            }
        ]
    },
    doctor: {
        title: "🏥 看医生与药店",
        categories: [
            {
                name: "预约与症状",
                list: [
                    { h: "Időpontot kérnék a háziorvoshoz.", c: "我想约一下家庭医生。" },
                    { h: "Nagyon fáj a torkom és lázas vagyok.", c: "嗓子疼且发烧。" },
                    { h: "Szédülök és nincs étvágyam.", c: "头晕且没胃口。" },
                    { h: "Fáj a gyomrom napok óta.", c: "胃疼好几天了。" },
                    { h: "Allergiás vagyok az antibiotikumra.", c: "我对某些抗生素过敏。" },
                    { h: "Kell beutaló a szakrendelésre?", c: "专科医生需要转诊单吗？" }
                ]
            },
            {
                name: "处方与药店 (Gyógyszertár)",
                list: [
                    { h: "Tudna felírni egy receptet?", c: "能给我开个处方吗？" },
                    { h: "Hányszor kell bevenni naponta?", c: "每天吃几次？" },
                    { h: "Evés előtt vagy után?", c: "饭前还是饭后？" },
                    { h: "Van valamilyen mellékhatása?", c: "有什么副作用吗？" },
                    { h: "Hol van a legközelebbi ügyeletes gyógyszertár?", c: "最近的值班药店在哪？" },
                    { h: "Ezt a gyógyszert recept nélkül is megvehetem?", c: "这药不用处方也能买吗？" }
                ]
            }
        ]
    }
};