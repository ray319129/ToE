const elements = [
    // 第一週期
    { number: 1, symbol: 'H', name: '氫', group: 1, period: 1, properties: '最輕的元素，常溫下為氣體，易燃易爆', usage: '用於火箭燃料、氫燃料電池、化工原料' },
    { number: 2, symbol: 'He', name: '氦', group: 18, period: 1, properties: '最輕的惰性氣體，沸點最低的元素', usage: '用於氦氣球、低溫冷卻、潛水呼吸氣體' },
    
    // 第二週期
    { number: 3, symbol: 'Li', name: '鋰', group: 1, period: 2, properties: '最輕的金屬元素，化學性質活潑', usage: '用於鋰電池、合金製造、核聚變材料' },
    { number: 4, symbol: 'Be', name: '鈹', group: 2, period: 2, properties: '最輕的鹼土金屬，有劇毒，質地堅硬', usage: '用於航太材料、X射線窗口、核反應堆材料' },
    { number: 5, symbol: 'B', name: '硼', group: 13, period: 2, properties: '半金屬元素，熔點高，硬度大', usage: '用於半導體、玻璃製造、核反應堆控制棒' },
    { number: 6, symbol: 'C', name: '碳', group: 14, period: 2, properties: '可形成多種同素異形體，化學鍵多樣', usage: '用於鋼鐵冶金、鑽石工具、碳纖維材料' },
    { number: 7, symbol: 'N', name: '氮', group: 15, period: 2, properties: '常溫下為無色無味氣體，化學性質穩定', usage: '用於氮肥生產、冷凍保存、工業氣體' },
    { number: 8, symbol: 'O', name: '氧', group: 16, period: 2, properties: '地殼中含量最多的元素，強氧化性', usage: '用於醫療呼吸、鋼鐵冶煉、火箭推進' },
    { number: 9, symbol: 'F', name: '氟', group: 17, period: 2, properties: '最具活性的非金屬元素，強氧化性', usage: '用於牙膏添加劑、製冷劑、特氟龍材料' },
    { number: 10, symbol: 'Ne', name: '氖', group: 18, period: 2, properties: '惰性氣體，發光時呈現紅橙色', usage: '用於霓虹燈、雷射器、高壓電燈' },
    
    // 第三週期
    { number: 11, symbol: 'Na', name: '鈉', group: 1, period: 3, properties: '銀白色軟金屬，與水劇烈反應', usage: '用於鈉燈、製造氫氧化鈉、冶金工業' },
    { number: 12, symbol: 'Mg', name: '鎂', group: 2, period: 3, properties: '銀白色輕金屬，燃燒時發出強光', usage: '用於合金製造、照明彈、防腐蝕材料' },
    { number: 13, symbol: 'Al', name: '鋁', group: 13, period: 3, properties: '銀白色輕金屬，耐腐蝕，導電導熱好', usage: '用於建築材料、包裝材料、航空器材' },
    { number: 14, symbol: 'Si', name: '矽', group: 14, period: 3, properties: '半導體元素，地殼中第二多', usage: '用於電子晶片、太陽能電池、玻璃製造' },
    { number: 15, symbol: 'P', name: '磷', group: 15, period: 3, properties: '有多種同素異形體，易燃，有毒', usage: '用於火柴製造、農業肥料、除草劑' },
    { number: 16, symbol: 'S', name: '硫', group: 16, period: 3, properties: '黃色固體，可燃，多價態', usage: '用於硫酸製造、橡膠硫化、農業殺蟲' },
    { number: 17, symbol: 'Cl', name: '氯', group: 17, period: 3, properties: '黃綠色有毒氣體，強氧化性', usage: '用於水處理、消毒殺菌、塑料製造' },
    { number: 18, symbol: 'Ar', name: '氬', group: 18, period: 3, properties: '無色無味惰性氣體，空氣中含量約1%', usage: '用於燈泡填充、焊接保護、特種照明' },
    
    // 第四週期
    { number: 19, symbol: 'K', name: '鉀', group: 1, period: 4, properties: '銀白色軟金屬，比鈉更活潑', usage: '用於肥料製造、光電池、生物必需元素' },
    { number: 20, symbol: 'Ca', name: '鈣', group: 2, period: 4, properties: '銀白色金屬，易與水反應', usage: '用於鋼鐵冶煉、建築材料、生物骨骼組成' },
    { number: 21, symbol: 'Sc', name: '鈧', group: 3, period: 4, properties: '銀白色過渡金屬，質軟，易氧化', usage: '用於高強度合金、航太材料、特種照明' },
    { number: 22, symbol: 'Ti', name: '鈦', group: 4, period: 4, properties: '銀白色金屬，強度高，耐腐蝕', usage: '用於航空材料、人工關節、顏料製造' },
    { number: 23, symbol: 'V', name: '釩', group: 5, period: 4, properties: '銀灰色金屬，硬度高，耐腐蝕', usage: '用於特種鋼、催化劑、電池材料' },
    { number: 24, symbol: 'Cr', name: '鉻', group: 6, period: 4, properties: '銀白色金屬，硬度高，有光澤', usage: '用於不銹鋼、電鍍、皮革鞣製' },
    { number: 25, symbol: 'Mn', name: '錳', group: 7, period: 4, properties: '灰白色金屬，易氧化，多價態', usage: '用於鋼鐵冶金、電池製造、著色劑' },
    { number: 26, symbol: 'Fe', name: '鐵', group: 8, period: 4, properties: '銀白色金屬，磁性強，易生鏽', usage: '用於建築材料、機械製造、運輸工具' },
    { number: 27, symbol: 'Co', name: '鈷', group: 9, period: 4, properties: '銀白色金屬，磁性強，耐熱', usage: '用於磁性材料、合金製造、電池材料' },
    { number: 28, symbol: 'Ni', name: '鎳', group: 10, period: 4, properties: '銀白色金屬，有韌性，耐腐蝕', usage: '用於不銹鋼、電鍍、電池製造' },
    { number: 29, symbol: 'Cu', name: '銅', group: 11, period: 4, properties: '紅色金屬，導電導熱好，有延展性', usage: '用於電線電纜、建築材料、電子元件' },
    { number: 30, symbol: 'Zn', name: '鋅', group: 12, period: 4, properties: '藍白色金屬，質脆，易氧化', usage: '用於鍍鋅、合金製造、電池材料' },
    { number: 31, symbol: 'Ga', name: '鎵', group: 13, period: 4, properties: '銀白色金屬，熔點低，易擴散', usage: '用於半導體、LED、太陽能電池' },
    { number: 32, symbol: 'Ge', name: '鍺', group: 14, period: 4, properties: '灰白色半金屬，半導體特性', usage: '用於光纖、紅外光學、半導體器件' },
    { number: 33, symbol: 'As', name: '砷', group: 15, period: 4, properties: '灰色半金屬，有劇毒，多同素異形體', usage: '用於半導體、木材防腐、合金添加' },
    { number: 34, symbol: 'Se', name: '硒', group: 16, period: 4, properties: '灰色非金屬，光電特性，多同素異形體', usage: '用於光電池、複印機、玻璃著色' },
    { number: 35, symbol: 'Br', name: '溴', group: 17, period: 4, properties: '紅棕色液體，有刺激性氣味，易揮發', usage: '用於阻燃劑、農藥、攝影材料' },
    { number: 36, symbol: 'Kr', name: '氪', group: 18, period: 4, properties: '無色無味惰性氣體，可發白光', usage: '用於照明、雷射器、科學研究' },
    
    // 第五週期
    { number: 37, symbol: 'Rb', name: '銣', group: 1, period: 5, properties: '銀白色軟金屬，極易氧化，放射性', usage: '用於光電管、真空管、原子鐘' },
    { number: 38, symbol: 'Sr', name: '鍶', group: 2, period: 5, properties: '銀白色金屬，易氧化，與水反應', usage: '用於煙火、陰極射線管、放射性同位素' },
    { number: 39, symbol: 'Y', name: '釔', group: 3, period: 5, properties: '銀灰色金屬，化學性質活潑', usage: '用於LED、雷射晶體、超導材料' },
    { number: 40, symbol: 'Zr', name: '鋯', group: 4, period: 5, properties: '銀灰色金屬，耐腐蝕，耐高溫', usage: '用於核反應堆、耐火材料、手術器械' },
    { number: 41, symbol: 'Nb', name: '鈮', group: 5, period: 5, properties: '銀灰色金屬，耐腐蝕，超導性好', usage: '用於特種鋼、超導材料、核反應堆' },
    { number: 42, symbol: 'Mo', name: '鉬', group: 6, period: 5, properties: '銀白色金屬，熔點高，硬度大', usage: '用於合金鋼、潤滑劑、電子元件' },
    { number: 43, symbol: 'Tc', name: '鎝', group: 7, period: 5, properties: '人工放射性元素，半衰期較短', usage: '用於核醫學診斷、放射性示蹤劑' },
    { number: 44, symbol: 'Ru', name: '釕', group: 8, period: 5, properties: '銀白色金屬，硬度高，耐腐蝕', usage: '用於電子元件、催化劑、合金製造' },
    { number: 45, symbol: 'Rh', name: '銠', group: 9, period: 5, properties: '銀白色貴金屬，耐腐蝕，催化性能好', usage: '用於汽車催化轉換器、實驗室器皿' },
    { number: 46, symbol: 'Pd', name: '鈀', group: 10, period: 5, properties: '銀白色貴金屬，吸氫能力強', usage: '用於汽車催化劑、電子元件、珠寶' },
    { number: 47, symbol: 'Ag', name: '銀', group: 11, period: 5, properties: '白色貴金屬，導電導熱性最好', usage: '用於電子工業、珠寶首飾、攝影材料' },
    { number: 48, symbol: 'Cd', name: '鎘', group: 12, period: 5, properties: '銀白色金屬，有毒，易氧化', usage: '用於鎳鎘電池、防腐蝕塗層、核反應堆' },
    { number: 49, symbol: 'In', name: '銦', group: 13, period: 5, properties: '銀白色軟金屬，熔點低，延展性好', usage: '用於LCD顯示屏、半導體、焊料' },
    { number: 50, symbol: 'Sn', name: '錫', group: 14, period: 5, properties: '銀白色金屬，延展性好，易成合金', usage: '用於焊料、馬口鐵、合金製造' },
    { number: 51, symbol: 'Sb', name: '銻', group: 15, period: 5, properties: '銻白色半金屬，脆性大，導熱性差', usage: '用於合金、半導體、阻燃劑' },
    { number: 52, symbol: 'Te', name: '碲', group: 16, period: 5, properties: '銀白色半金屬，半導體性質', usage: '用於太陽能電池、合金、光電材料' },
    { number: 53, symbol: 'I', name: '碘', group: 17, period: 5, properties: '紫黑色固體，升華性強，殺菌消毒', usage: '用於醫療消毒、照相工業、有機合成' },
    { number: 54, symbol: 'Xe', name: '氙', group: 18, period: 5, properties: '無色無味惰性氣體，可發藍光', usage: '用於閃光燈、高強度燈、麻醉劑' },
    
    // 第六週期
    { number: 55, symbol: 'Cs', name: '銫', group: 1, period: 6, properties: '金黃色軟金屬，熔點最低的金屬', usage: '用於原子鐘、光電管、催化劑' },
    { number: 56, symbol: 'Ba', name: '鋇', group: 2, period: 6, properties: '銀白色金屬，化合物有毒，密度大', usage: '用於X光造影、火花塞、煙火製造' },
    { number: 57, symbol: 'La', name: '鑭', group: 3, period: 6, properties: '銀白色金屬，鑭系元素代表', usage: '用於光學玻璃、陶瓷、催化劑' },
    { number: 58, symbol: 'Ce', name: '鈰', group: 3, period: 6, properties: '銀灰色金屬，最豐富的稀土元素', usage: '用於打火石、拋光粉、合金添加' },
    { number: 59, symbol: 'Pr', name: '鐠', group: 3, period: 6, properties: '銀白色金屬，易氧化，有磁性', usage: '用於永磁材料、特種玻璃、陶瓷著色' },
    { number: 60, symbol: 'Nd', name: '釹', group: 3, period: 6, properties: '銀白色金屬，強磁性，易氧化', usage: '用於強力磁鐵、雷射材料、彩色玻璃' },
    { number: 61, symbol: 'Pm', name: '釙', group: 3, period: 6, properties: '人工放射性元素，無穩定同位素', usage: '用於發光材料、原子能電池、科研' },
    { number: 62, symbol: 'Sm', name: '釤', group: 3, period: 6, properties: '銀白色金屬，有放射性，易氧化', usage: '用於永磁材料、光學玻璃、核工業' },
    { number: 63, symbol: 'Eu', name: '銪', group: 3, period: 6, properties: '銀白色金屬，最活潑的稀土元素', usage: '用於螢光材料、液晶顯示、核共振' },
    { number: 64, symbol: 'Gd', name: '釓', group: 3, period: 6, properties: '銀白色金屬，具有特殊磁性', usage: '用於磁性材料、核磁共振、X射線屏幕' },
    { number: 65, symbol: 'Tb', name: '鋱', group: 3, period: 6, properties: '銀灰色金屬，有放射性，易氧化', usage: '用於螢光粉、光學材料、磁性材料' },
    { number: 66, symbol: 'Dy', name: '鏑', group: 3, period: 6, properties: '銀白色金屬，強磁性，易氧化', usage: '用於永磁材料、特種陶瓷、核反應堆' },
    { number: 67, symbol: 'Ho', name: '鈥', group: 3, period: 6, properties: '銀白色金屬，有強磁性，較穩定', usage: '用於磁性材料、雷射晶體、光纖' },
    { number: 68, symbol: 'Er', name: '鉺', group: 3, period: 6, properties: '銀灰色金屬，較穩定，可加工', usage: '用於光纖通信、光學玻璃、合金' },
    { number: 69, symbol: 'Tm', name: '銩', group: 3, period: 6, properties: '銀灰色金屬，最稀有的稀土元素', usage: '用於X射線設備、激光器、超導材料' },
    { number: 70, symbol: 'Yb', name: '鐿', group: 3, period: 6, properties: '銀白色金屬，易氧化，可加工', usage: '用於不銹鋼、光學材料、激光器' },
    { number: 71, symbol: 'Lu', name: '鎦', group: 3, period: 6, properties: '銀白色金屬，最重的稀土元素', usage: '用於石油催化、PET掃描、放射性定年' },
    { number: 72, symbol: 'Hf', name: '鉿', group: 4, period: 6, properties: '銀白色金屬，抗腐蝕，高熔點', usage: '用於核反應堆、超合金、電子工業' },
    { number: 73, symbol: 'Ta', name: '鉭', group: 5, period: 6, properties: '藍灰色金屬，耐腐蝕，導電好', usage: '用於電容器、手術器械、化工設備' },
    { number: 74, symbol: 'W', name: '鎢', group: 6, period: 6, properties: '灰白色金屬，熔點最高，硬度大', usage: '用於燈絲、切削工具、裝甲材料' },
    { number: 75, symbol: 'Re', name: '錸', group: 7, period: 6, properties: '銀白色金屬，熔點高，密度大', usage: '用於火箭噴嘴、電接點、催化劑' },
    { number: 76, symbol: 'Os', name: '鋨', group: 8, period: 6, properties: '藍白色金屬，最重的元素之一', usage: '用於電子工業、合金、催化劑' },
    { number: 77, symbol: 'Ir', name: '銥', group: 9, period: 6, properties: '銀白色金屬，耐腐蝕，硬度高', usage: '用於火花塞、坩堝、特種合金' },
    { number: 78, symbol: 'Pt', name: '鉑', group: 10, period: 6, properties: '銀白色貴金屬，耐腐蝕，催化性能好', usage: '用於催化劑、首飾、實驗室器具' },
    { number: 79, symbol: 'Au', name: '金', group: 11, period: 6, properties: '黃色貴金屬，延展性最好，耐腐蝕', usage: '用於珠寶首飾、電子工業、貨幣' },
    { number: 80, symbol: 'Hg', name: '汞', group: 12, period: 6, properties: '常溫下唯一液態金屬，有毒', usage: '用於溫度計、電池、照明' },
    { number: 81, symbol: 'Tl', name: '鉈', group: 13, period: 6, properties: '軟銀白色金屬，有劇毒，密度大', usage: '用於光電池、輻射探測、特種玻璃' },
    { number: 82, symbol: 'Pb', name: '鉛', group: 14, period: 6, properties: '藍灰色軟金屬，有毒，密度大', usage: '用於蓄電池、輻射防護、焊料' },
    { number: 83, symbol: 'Bi', name: '鉍', group: 15, period: 6, properties: '銀白色金屬，低熔點，低毒性', usage: '用於低熔點合金、醫藥、化妝品' },
    { number: 84, symbol: 'Po', name: '釙', group: 16, period: 6, properties: '放射性元素，半衰期短，有強輻射', usage: '用於靜電消除器、熱電源、科研' },
    { number: 85, symbol: 'At', name: '砹', group: 17, period: 6, properties: '放射性鹵素，極不穩定，半衰期短', usage: '主要用於科學研究' },
    { number: 86, symbol: 'Rn', name: '氡', group: 18, period: 6, properties: '放射性惰性氣體，無色無味', usage: '用於放射治療、地質勘探、科研' },
    
    // 第七週期（主族元素）
    { 
        number: 87, 
        symbol: 'Fr', 
        name: '鈁', 
        group: 1, 
        period: 7,
        properties: '放射性鹼金屬，半衰期極短，極不穩定',
        usage: '僅用於基礎研究，無實際應用'
    },
    { 
        number: 88, 
        symbol: 'Ra', 
        name: '鐳', 
        group: 2, 
        period: 7,
        properties: '放射性元素，會發光，強放射性',
        usage: '用於放射治療、夜光塗料、科學研究'
    },
    { 
        number: 89, 
        symbol: 'Ac', 
        name: '錒', 
        group: 3, 
        period: 7,
        properties: '放射性元素，錒系元素代表',
        usage: '用於放射性同位素研究、中子源'
    },
    { 
        number: 90, 
        symbol: 'Th', 
        name: '釷', 
        group: 3, 
        period: 7,
        properties: '放射性金屬，可裂變，半衰期長',
        usage: '用於核燃料、高溫材料、電子管'
    },
    { 
        number: 91, 
        symbol: 'Pa', 
        name: '鏷', 
        group: 3, 
        period: 7,
        properties: '放射性金屬，極其稀少，高活性',
        usage: '主要用於科學研究'
    },
    { 
        number: 92, 
        symbol: 'U', 
        name: '鈾', 
        group: 3, 
        period: 7,
        properties: '放射性金屬，可裂變，密度大',
        usage: '用於核燃料、核武器、輻射防護'
    },
    { 
        number: 93, 
        symbol: 'Np', 
        name: '錼', 
        group: 3, 
        period: 7,
        properties: '人工放射性元素，有多種同位素',
        usage: '用於中子探測器、科學研究'
    },
    { 
        number: 94, 
        symbol: 'Pu', 
        name: '鈈', 
        group: 3, 
        period: 7,
        properties: '人工放射性元素，可裂變，有毒',
        usage: '用於核武器、核電站、空間能源'
    },
    { 
        number: 95, 
        symbol: 'Am', 
        name: '鋂', 
        group: 3, 
        period: 7,
        properties: '人工放射性元素，發射α粒子',
        usage: '用於煙霧探測器、測厚儀、中子源'
    },
    { 
        number: 96, 
        symbol: 'Cm', 
        name: '鋦', 
        group: 3, 
        period: 7,
        properties: '人工放射性元素，強放射性',
        usage: '用於α粒子源、科學研究'
    },
    { 
        number: 97, 
        symbol: 'Bk', 
        name: '錇', 
        group: 3, 
        period: 7,
        properties: '人工放射性元素，半衰期短',
        usage: '主要用於科學研究'
    },
    { 
        number: 98, 
        symbol: 'Cf', 
        name: '鐦', 
        group: 3, 
        period: 7,
        properties: '人工放射性元素，強中子發射體',
        usage: '用於中子源、癌症治療、礦物勘探'
    },
    { 
        number: 99, 
        symbol: 'Es', 
        name: '鑀', 
        group: 3, 
        period: 7,
        properties: '人工合成元素，半衰期極短',
        usage: '僅用於科學研究'
    },
    { 
        number: 100, 
        symbol: 'Fm', 
        name: '鐨', 
        group: 3, 
        period: 7,
        properties: '人工合成元素，衰變快速',
        usage: '僅用於科學研究'
    },
    { 
        number: 101, 
        symbol: 'Md', 
        name: '鍆', 
        group: 3, 
        period: 7,
        properties: '人工合成元素，壽命極短',
        usage: '僅用於科學研究'
    },
    { 
        number: 102, 
        symbol: 'No', 
        name: '鍩', 
        group: 3, 
        period: 7,
        properties: '人工合成元素，極不穩定',
        usage: '僅用於科學研究'
    },
    { 
        number: 103, 
        symbol: 'Lr', 
        name: '鐒', 
        group: 3, 
        period: 7,
        properties: '人工合成元素，最重的錒系元素',
        usage: '僅用於科學研究'
    },
    { 
        number: 104, 
        symbol: 'Rf', 
        name: '鑪', 
        group: 4, 
        period: 7,
        properties: '人工合成元素，第一個超鐽元素',
        usage: '僅用於科學研究'
    },
    { 
        number: 105, 
        symbol: 'Db', 
        name: '𨧀', 
        group: 5, 
        period: 7,
        properties: '人工合成元素，化學性質類似鉭',
        usage: '僅用於科學研究'
    },
    { 
        number: 106, 
        symbol: 'Sg', 
        name: '𨭎', 
        group: 6, 
        period: 7,
        properties: '人工合成元素，化學性質類似鎢',
        usage: '僅用於科學研究'
    },
    { 
        number: 107, 
        symbol: 'Bh', 
        name: '𨨏', 
        group: 7, 
        period: 7,
        properties: '人工合成元素，化學性質類似錸',
        usage: '僅用於科學研究'
    },
    { 
        number: 108, 
        symbol: 'Hs', 
        name: '𨭆', 
        group: 8, 
        period: 7,
        properties: '人工合成元素，化學性質類似鋨',
        usage: '僅用於科學研究'
    },
    { 
        number: 109, 
        symbol: 'Mt', 
        name: '䥑', 
        group: 9, 
        period: 7,
        properties: '人工合成元素，性質預測類似銥',
        usage: '僅用於科學研究'
    },
    { 
        number: 110, 
        symbol: 'Ds', 
        name: '鐽', 
        group: 10, 
        period: 7,
        properties: '人工合成元素，性質預測類似鉑',
        usage: '僅用於科學研究'
    },
    { 
        number: 111, 
        symbol: 'Rg', 
        name: '錀', 
        group: 11, 
        period: 7,
        properties: '人工合成元素，性質預測類似金',
        usage: '僅用於科學研究'
    },
    { 
        number: 112, 
        symbol: 'Cn', 
        name: '鎶', 
        group: 12, 
        period: 7,
        properties: '人工合成元素，性質預測類似汞',
        usage: '僅用於科學研究'
    },
    { 
        number: 113, 
        symbol: 'Nh', 
        name: '鉨', 
        group: 13, 
        period: 7,
        properties: '人工合成元素，性質未完全確定',
        usage: '僅用於科學研究'
    },
    { 
        number: 114, 
        symbol: 'Fl', 
        name: '鈇', 
        group: 14, 
        period: 7,
        properties: '人工合成元素，可能呈現惰性氣體特性',
        usage: '僅用於科學研究'
    },
    { 
        number: 115, 
        symbol: 'Mc', 
        name: '鏌', 
        group: 15, 
        period: 7,
        properties: '人工合成元素，性質未知',
        usage: '僅用於科學研究'
    },
    { 
        number: 116, 
        symbol: 'Lv', 
        name: '鉝', 
        group: 16, 
        period: 7,
        properties: '人工合成元素，可能呈現金屬性',
        usage: '僅用於科學研究'
    },
    { 
        number: 117, 
        symbol: 'Ts', 
        name: '鿬', 
        group: 17, 
        period: 7,
        properties: '人工合成元素，性質預測類似鹵素',
        usage: '僅用於科學研究'
    },
    { 
        number: 118, 
        symbol: 'Og', 
        name: '鿫', 
        group: 18, 
        period: 7,
        properties: '人工合成元素，預測為惰性氣體',
        usage: '僅用於科學研究'
    }
];

const getElementPosition = (element) => {
    return `${element.group}族${element.period}週期`;
};

const getRandomElement = () => {
    return elements[Math.floor(Math.random() * elements.length)];
};

const getRandomOptions = (correctElement, count = 8) => {
    const options = [correctElement];
    while (options.length < count) {
        const randomElement = getRandomElement();
        if (!options.includes(randomElement)) {
            options.push(randomElement);
        }
    }
    return shuffleArray(options);
};

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
} 