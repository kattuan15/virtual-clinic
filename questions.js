const QUESTIONS_DATA = {
    start: {
        id: "start",
        text: "一番気になる不調はどこですか？",
        options: [
            { text: "首・肩の不調", next: "q_neck_1" },
            { text: "巻き肩・胸郭の硬さ", next: "q_chest_1" },
            { text: "腰・骨盤の重だるさ", next: "q_pelvis_1" },
            { text: "体幹の弱さ・疲れやすさ", next: "q_core_1" },
            { text: "めまい・冷えなど自律神経", next: "q_nerve_1" }
        ]
    },

    // ========================
    // 首・肩の不調 分岐
    // ========================
    q_neck_1: {
        text: "1日のスマホ・PC作業時間はどのくらい？",
        options: [
            { text: "4時間未満", next: "q_neck_2", scores: {} },
            { text: "4〜8時間", next: "q_neck_2", scores: { FWD_HEAD: 1, ROUND_SHOULDER: 1 } },
            { text: "8時間以上", next: "q_neck_2", scores: { FWD_HEAD: 2, ROUND_SHOULDER: 2, CHEST_TIGHT: 1 } }
        ]
    },
    q_neck_2: {
        text: "横から見たとき、肩より頭が前に出ていると言われますか？",
        options: [
            { text: "はい（出ている）", next: "q_neck_3", scores: { FWD_HEAD: 2 } },
            { text: "いいえ", next: "q_neck_3", scores: {} },
            { text: "わからない", next: "q_neck_3", scores: { FWD_HEAD: 1 } }
        ]
    },
    q_neck_3: {
        text: "大きく息を吸ったとき、胸がしっかり膨らむ感覚はありますか？",
        options: [
            { text: "しっかり膨らむ", next: "result", scores: {} },
            { text: "あまり膨らまない・浅い", next: "result", scores: { CHEST_TIGHT: 2, AUTO_NERVE: 1 } }
        ]
    },

    // ========================
    // 巻き肩・胸郭 分岐
    // ========================
    q_chest_1: {
        text: "両手を背中でつなげますか？（上下から）",
        options: [
            { text: "余裕でつなげる", next: "q_chest_2", scores: {} },
            { text: "指先が触れる程度", next: "q_chest_2", scores: { ROUND_SHOULDER: 1 } },
            { text: "全然届かない", next: "q_chest_2", scores: { ROUND_SHOULDER: 2, CHEST_TIGHT: 2 } }
        ]
    },
    q_chest_2: {
        text: "胸の前（鎖骨の下あたり）を押すと強く痛みますか？",
        options: [
            { text: "とても痛い", next: "q_chest_3", scores: { ROUND_SHOULDER: 2, CHEST_TIGHT: 2 } },
            { text: "少し痛い・気持ちいい", next: "q_chest_3", scores: { ROUND_SHOULDER: 1 } },
            { text: "痛くない", next: "q_chest_3", scores: {} }
        ]
    },
    q_chest_3: {
        text: "仕事中、無意識に呼吸を止めていることがありますか？",
        options: [
            { text: "よくある", next: "result", scores: { CHEST_TIGHT: 2, AUTO_NERVE: 2 } },
            { text: "たまにある", next: "result", scores: { CHEST_TIGHT: 1, AUTO_NERVE: 1 } },
            { text: "ない", next: "result", scores: {} }
        ]
    },

    // ========================
    // 腰・骨盤 分岐
    // ========================
    q_pelvis_1: {
        text: "仰向けで寝たとき、腰と床の間に隙間ができますか？",
        options: [
            { text: "手の平がすっぽり入る（浮く）", next: "q_pelvis_2", scores: { APT: 2, PSOAS_TIGHT: 2 } },
            { text: "手の平1枚分ギリギリ", next: "q_pelvis_2", scores: { APT: 1 } },
            { text: "隙間はない（ぴったりつく）", next: "q_pelvis_2", scores: { PPT: 2 } }
        ]
    },
    q_pelvis_2: {
        text: "座っているときのクセはどちらが多いですか？",
        options: [
            { text: "浅く座って背もたれにもたれる", next: "q_pelvis_3", scores: { PPT: 2, CORE_WEAK: 2 } },
            { text: "足を組むことが多い", next: "q_pelvis_3", scores: { APT: 1, PPT: 1 } },
            { text: "背筋を作ってピシッと座ろうとする", next: "q_pelvis_3", scores: { APT: 2, CORE_WEAK: 1 } }
        ]
    },
    q_pelvis_3: {
        text: "お腹の奥（股関節の付け根）に詰まり感や重さを感じますか？",
        options: [
            { text: "よく感じる", next: "result", scores: { PSOAS_TIGHT: 2, APT: 1 } },
            { text: "たまに感じる", next: "result", scores: { PSOAS_TIGHT: 1 } },
            { text: "とくにない", next: "result", scores: {} }
        ]
    },

    // ========================
    // 体幹 分岐
    // ========================
    q_core_1: {
        text: "片足立ちで靴下を履く動作はふらつかずにできますか？",
        options: [
            { text: "余裕でできる", next: "q_core_2", scores: {} },
            { text: "少しふらつく", next: "q_core_2", scores: { CORE_WEAK: 1, PPT: 1 } },
            { text: "壁などに寄りかからないと無理", next: "q_core_2", scores: { CORE_WEAK: 2, PPT: 2 } }
        ]
    },
    q_core_2: {
        text: "長時間立っていると、どこが一番疲れますか？",
        options: [
            { text: "腰・背中", next: "q_core_3", scores: { APT: 2, CORE_WEAK: 2 } },
            { text: "太ももの前・ふくらはぎ", next: "q_core_3", scores: { APT: 1, PSOAS_TIGHT: 1 } },
            { text: "とくに疲れない", next: "q_core_3", scores: {} }
        ]
    },
    q_core_3: {
        text: "お腹をへこませたまま、普通に呼吸を続けられますか？",
        options: [
            { text: "できる", next: "result", scores: {} },
            { text: "すぐお腹が膨らむ・息が止まる", next: "result", scores: { CORE_WEAK: 2, CHEST_TIGHT: 1 } }
        ]
    },

    // ========================
    // 自律神経 分岐
    // ========================
    q_nerve_1: {
        text: "1年を通して、手足の冷えを強く感じますか？",
        options: [
            { text: "常に冷えている", next: "q_nerve_2", scores: { AUTO_NERVE: 2 } },
            { text: "冬場や冷房が強いと冷える", next: "q_nerve_2", scores: { AUTO_NERVE: 1 } },
            { text: "あまり冷えは感じない", next: "q_nerve_2", scores: {} }
        ]
    },
    q_nerve_2: {
        text: "めまいや立ちくらみを起こすことはありますか？",
        options: [
            { text: "よくある", next: "q_nerve_3", scores: { AUTO_NERVE: 3, FWD_HEAD: 1 } },
            { text: "たまにある", next: "q_nerve_3", scores: { AUTO_NERVE: 1 } },
            { text: "ない", next: "q_nerve_3", scores: {} }
        ]
    },
    q_nerve_3: {
        text: "寝つきの悪さ、または途中で目が覚めることはありますか？",
        options: [
            { text: "頻繁にある", next: "result", scores: { AUTO_NERVE: 2, CHEST_TIGHT: 2 } },
            { text: "たまにある", next: "result", scores: { AUTO_NERVE: 1 } },
            { text: "ぐっすり眠れる", next: "result", scores: {} }
        ]
    }
};
