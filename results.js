const RESULTS_DATA = [
    {
        id: "fwd_head_round_shoulder",
        name: "スマホ首 × 巻き肩タイプ",
        condition: (scores) => scores.FWD_HEAD >= 2 || scores.ROUND_SHOULDER >= 2,
        priority: 1, // 高いほど優先
        videoId: "neck_stretch_1",
        alertLevel: 4,
        hook: "顔が大きく見える原因は、実は「首の傾き」かもしれません。",
        cause: "長時間のデバイス使用により、頭が前に倒れて胸部（<strong>大胸筋・小胸筋</strong>）が縮こまっています。そのまま背中の筋肉が常に引き延ばされている状態であり、首こりだけでなく自律神経の乱れにも繋がります。",
        advice: "まずは胸を大きく開いて、肩甲骨を寄せるストレッチから始めましょう。"
    },
    {
        id: "apt_psoas",
        name: "反り腰 × 大腰筋短縮タイプ",
        condition: (scores) => scores.APT >= 2 || scores.PSOAS_TIGHT >= 2,
        priority: 2,
        videoId: "lowback_stretch_1",
        alertLevel: 4,
        hook: "「ずっと座ってるだけなのに腰が重い」のは、筋肉がサボりきっている限界サインです。",
        cause: "座り姿勢が続くことで、脚を上げるインナーマッスル（<strong>腸腰筋</strong>）が短く固まっています。これが骨盤を前に強引に引っ張り、腰に絶えず圧迫ストレスをかけています。",
        advice: "腰を直接揉むのではなく、股関節の前側を伸ばしてあげるのが根本解決の第一歩です。"
    },
    {
        id: "ppt_core",
        name: "骨盤後傾 × 体幹停止タイプ",
        condition: (scores) => scores.PPT >= 2 || scores.CORE_WEAK >= 2,
        priority: 3,
        videoId: "core_stretch_1",
        alertLevel: 3,
        hook: "少しのことですぐ疲れたり、集中力が切れやすい状態になっていませんか？",
        cause: "背もたれに寄っかかる姿勢が定着し、腹圧を支える筋肉（<strong>腹横筋</strong>や<strong>多裂筋</strong>）がお休みモードになっています。姿勢を支える基礎体力が著しく低下しています。",
        advice: "正しい座り方を意識しつつ、軽くお腹に力を入れる習慣（ドローイン）を取り戻しましょう。"
    },
    {
        id: "chest_nerve",
        name: "猫背 × 胸郭下制・自律神経タイプ",
        condition: (scores) => scores.AUTO_NERVE >= 2 || scores.CHEST_TIGHT >= 2,
        priority: 4,
        videoId: "nerve_stretch_1",
        alertLevel: 5,
        hook: "息が浅くなっていませんか？それが「なんとなくのだるさ」の正体です。",
        cause: "無意識のうちに呼吸が浅くなり、胸の肋骨（<strong>胸郭</strong>）の動きが固まっています。これによって交感神経が常に過剰に働き、体がリラックスできない状態が続いています。",
        advice: "深呼吸をしながら、肋骨周りを広げるストレッチを最優先で行う必要があります。"
    },
    {
        id: "default_type",
        name: "姿勢見直し 予備軍タイプ",
        condition: (scores) => true, // デフォルト
        priority: 99,
        videoId: "shoulder_stretch_1",
        alertLevel: 2,
        hook: "大きな不調がなくても、日々の小さな姿勢の崩れは確実に蓄積しています。",
        cause: "特定の深刻なクセは見られませんが、現代の生活スタイルは誰でも無意識に筋肉を硬くする要因に溢れています。早めのケアが数年後の体を作ります。",
        advice: "まずは1日1回、全身を大きく伸ばす習慣をつけて体を作っていきましょう。"
    }
];
