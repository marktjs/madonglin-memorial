import type { CitedText } from '../i18n/ui';

export interface TimelineEntry {
  yearLabelZh: string;
  yearLabelEn: string;
  dateZh: string;
  dateEn: string;
  titleZh: string;
  titleEn: string;
  locationZh: string;
  locationEn: string;
  sentencesZh: CitedText[];
  sentencesEn: CitedText[];
  relatedSlugKey?: string;
}

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    yearLabelZh: '1926',
    yearLabelEn: '1926',
    dateZh: '年内',
    dateEn: 'During the year',
    titleZh: '因讼辍耕，发愤读书',
    titleEn: 'A Lawsuit and Self-Education',
    locationZh: '杭县',
    locationEn: 'Hang County',
    sentencesZh: [
      {
        text: '马东林因家庭与人涉讼而辍耕，开始努力读书。',
        origin: '卓兰芳〈悼马东林同志〉（1928年2月25日），第29—30页（MDL-BIO-001）',
      },
    ],
    sentencesEn: [
      {
        text: 'A family lawsuit took Ma Donglin away from farming, and Ma began studying hard.',
        origin: 'Zhuo Lanfang, “Mourning Comrade Ma Donglin” (Feb. 25, 1928), pp. 29–30 (MDL-BIO-001)',
      },
    ],
    relatedSlugKey: '1928-02-25-lanfang-mourning-ma-donglin',
  },
  {
    yearLabelZh: '1927',
    yearLabelEn: '1927',
    dateZh: '年初（北伐军到杭州前后）',
    dateEn: 'Early 1927',
    titleZh: '参加革命，领导农民运动',
    titleEn: 'Joining the Revolution',
    locationZh: '杭县 · 杭州',
    locationEn: 'Hang County · Hangzhou',
    sentencesZh: [
      {
        text: '马东林开始参加革命工作，任国民党杭县县党部农运主任。',
        origin: '卓兰芳〈悼马东林同志〉（1928年2月25日），第29—30页（MDL-BIO-001）',
      },
      {
        text: '北伐军尚未到杭州时，马东林领导西湖农民组织别动队破坏孙传芳军。',
        origin: '卓兰芳〈悼马东林同志〉（1928年2月25日），第29—30页（MDL-BIO-001）',
      },
    ],
    sentencesEn: [
      {
        text: 'Ma Donglin began revolutionary work as peasant-movement director of the Kuomintang’s Hang County branch.',
        origin: 'Zhuo Lanfang, “Mourning Comrade Ma Donglin” (Feb. 25, 1928), pp. 29–30 (MDL-BIO-001)',
      },
      {
        text: 'Before the Northern Expedition army reached Hangzhou, Ma led West Lake peasants in an action corps against Sun Chuanfang’s forces.',
        origin: 'Zhuo Lanfang, “Mourning Comrade Ma Donglin” (Feb. 25, 1928), pp. 29–30 (MDL-BIO-001)',
      },
    ],
    relatedSlugKey: '1928-02-25-lanfang-mourning-ma-donglin',
  },
  {
    yearLabelZh: '1927',
    yearLabelEn: '1927',
    dateZh: '3月29日—4月1日',
    dateEn: 'Mar 29 – Apr 1, 1927',
    titleZh: '杭总工会电迎蒋总司令及代表团赴沪请愿',
    titleEn: 'Hangzhou Union Welcome Telegram & Shanghai Headquarters Petition',
    locationZh: '杭州 · 上海',
    locationEn: 'Hangzhou · Shanghai',
    sentencesZh: [
      {
        text: '1927年3月29日（电文韵目「艳」日），杭州总工会拍发通电欢迎蒋总司令来浙视察。',
        origin: '《时事新报》民国十六年四月二日第二张第一版〈杭总工会电迎蒋总司令〉（MDL-DOC-003）',
      },
      {
        text: '1927年4月1日下午三时，包括马东林在内的杭州各界代表裘英、梁子光、余芝华、许重平、宓维琮等七人赴上海总司令部请愿，由马秘书处长代为接见并允转达。',
        origin: '《时事新报》民国十六年四月二日第二张第一版〈杭州总工会代表来沪〉（MDL-DOC-003）',
      },
    ],
    sentencesEn: [
      {
        text: 'On March 29, 1927 (telegraph rhyme-code date “Yan”), the Hangzhou General Labor Union sent a telegram welcoming Commander-in-Chief Chiang to inspect Zhejiang.',
        origin: 'Shishi Xinbao, April 2, 1927, Sheet 2, p. 1, “Hangzhou General Labor Union Welcomes Commander-in-Chief Chiang by Telegram” (MDL-DOC-003)',
      },
      {
        text: 'At 3:00 p.m. on April 1, 1927, seven Hangzhou civic delegates—including Qiu Ying, Liang Ziguang, Yu Zhihua, Xu Zhongping, Mi Weicong, and Ma Donglin—visited General Headquarters in Shanghai to petition over the Hangzhou clash and were received by Secretariat Chief Ma.',
        origin: 'Shishi Xinbao, April 2, 1927, Sheet 2, p. 1, “Hangzhou General Labor Union Delegates Arrive in Shanghai” (MDL-DOC-003)',
      },
    ],
    relatedSlugKey: '1927-04-02-shishi-xinbao-delegation-arrival',
  },
  {
    yearLabelZh: '1927',
    yearLabelEn: '1927',
    dateZh: '4月3日',
    dateEn: 'April 3, 1927',
    titleZh: '《时事新报》全版报道杭州工潮与马东林赴沪报告呈文',
    titleEn: 'Shishi Xinbao Full-Page Coverage of Hangzhou Unrest & Delegation Petition',
    locationZh: '上海 · 杭州',
    locationEn: 'Shanghai · Hangzhou',
    sentencesZh: [
      {
        text: '1927年4月3日，上海《时事新报》第一张第四版集中刊载杭州复业及3月28日至4月2日工潮背景电讯、〈来沪代表之报告〉与杭县农协代表马东林等联署的〈代表上总司令文〉。',
        origin: '《时事新报》民国十六年四月三日第一张第四版（MDL-DOC-001）',
      },
      {
        text: '同版并刊大公通信社稿〈另一方面之报告〉，留存对立双方关于3月30日杭州冲突的不同叙述。',
        origin: '《时事新报》民国十六年四月三日第一张第四版〈另一方面之报告〉（MDL-DOC-001）',
      },
    ],
    sentencesEn: [
      {
        text: 'On April 3, 1927, Shanghai’s Shishi Xinbao (Sheet 1, p. 4) published background dispatches on the March 28–April 2 Hangzhou unrest and work resumption, the delegation report, and the petition co-signed by Hang County Peasant Association delegate Ma Donglin.',
        origin: 'Shishi Xinbao, April 3, 1927, Sheet 1, p. 4 (MDL-DOC-001)',
      },
      {
        text: 'The same page also printed the opposing Dagong News Agency account (“Report from the Other Side”), preserving competing contemporary accounts of the March 30 clash.',
        origin: 'Shishi Xinbao, April 3, 1927, Sheet 1, p. 4 (MDL-DOC-001)',
      },
    ],
    relatedSlugKey: '1927-04-03-shishi-xinbao-shanghai-trip',
  },
  {
    yearLabelZh: '1927',
    yearLabelEn: '1927',
    dateZh: '6月—10月以后',
    dateEn: 'June – after October 1927',
    titleZh: '转入秘密工作',
    titleEn: 'Underground Work',
    locationZh: '杭县 · 湖州',
    locationEn: 'Hang County · Huzhou',
    sentencesZh: [
      {
        text: '马东林遭通缉后从事秘密工作，6月任中共浙江省委农民部秘书，并担任杭县农民运动。',
        origin: '卓兰芳〈悼马东林同志〉（1928年2月25日），第29—30页（MDL-BIO-001）',
      },
      {
        text: '10月以后省委改组，马东林任候补委员，一度派往湖州负责工作。',
        origin: '卓兰芳〈悼马东林同志〉（1928年2月25日），第29—30页（MDL-BIO-001）',
      },
    ],
    sentencesEn: [
      {
        text: 'Wanted by the authorities, Ma Donglin worked underground and in June became secretary of the peasant department of the Communist Party’s Zhejiang Provincial Committee, also taking charge of the Hang County peasant movement.',
        origin: 'Zhuo Lanfang, “Mourning Comrade Ma Donglin” (Feb. 25, 1928), pp. 29–30 (MDL-BIO-001)',
      },
      {
        text: 'After the committee was reorganized in October, Ma became an alternate member and was for a time sent to run work in Huzhou.',
        origin: 'Zhuo Lanfang, “Mourning Comrade Ma Donglin” (Feb. 25, 1928), pp. 29–30 (MDL-BIO-001)',
      },
    ],
    relatedSlugKey: '1928-02-25-lanfang-mourning-ma-donglin',
  },
  {
    yearLabelZh: '1928',
    yearLabelEn: '1928',
    dateZh: '1月20日（农历丁卯年腊月廿八）',
    dateEn: 'January 20, 1928 (lunar 12th month, 28th day)',
    titleZh: '在家中被捕',
    titleEn: 'Arrest at Home',
    locationZh: '杭县',
    locationEn: 'Hang County',
    sentencesZh: [
      {
        text: '马东林从湖州回杭，回家后的一个晚上（原文作“抵家之一日晚上（舊歷去年十二月二十八日）”；“抵家之一日”可解作到家当天，也可解作到家后的某一天，本馆不作确定）因告密与妻子、两名雇工及一名友人同时被捕。',
        origin: '卓兰芳〈悼马东林同志〉（1928年2月25日），第29—30页（MDL-BIO-001）',
      },
      {
        text: '马东林被捕后未供出任何同志的姓名与党的机关。',
        origin: '卓兰芳〈悼马东林同志〉（1928年2月25日），第29—30页（MDL-BIO-001）',
      },
    ],
    sentencesEn: [
      {
        text: 'Back from Huzhou, Ma Donglin was informed on and arrested at home one evening after returning (the original reads “抵家之一日晚上（舊歷去年十二月二十八日）”, which can mean the evening of the day Ma got home or an evening some days later; the archive leaves this open), with Ma’s wife, two hired hands and a friend.',
        origin: 'Zhuo Lanfang, “Mourning Comrade Ma Donglin” (Feb. 25, 1928), pp. 29–30 (MDL-BIO-001)',
      },
      {
        text: 'Ma gave away no comrades’ names or Party offices after the arrest.',
        origin: 'Zhuo Lanfang, “Mourning Comrade Ma Donglin” (Feb. 25, 1928), pp. 29–30 (MDL-BIO-001)',
      },
    ],
    relatedSlugKey: '1928-02-25-lanfang-mourning-ma-donglin',
  },
  {
    yearLabelZh: '1928',
    yearLabelEn: '1928',
    dateZh: '1月28日见报',
    dateEn: 'Reported January 28, 1928',
    titleZh: '《民国日报》报道马东林家被搜捕',
    titleEn: 'Minguo Ribao Reports the Raid on Ma Donglin’s Home',
    locationZh: '杭州西湖岳坟',
    locationEn: 'Yuefen, West Lake, Hangzhou',
    sentencesZh: [
      {
        text: '杭州市公安局长章烈据报马东林家设立共产党秘密机关，派队缉拿到局，并解送特种刑庭讯办。',
        origin: '《民国日报》民国十七年一月二十八日第二张第三版〈杭州短简〉（MDL-DOC-004）',
      },
    ],
    sentencesEn: [
      {
        text: 'Police chief Zhang Lie, told that Ma Donglin’s home housed a secret Communist Party office, sent a squad to make arrests and passed the case to the Special Criminal Court.',
        origin: 'Minguo Ribao, January 28, 1928, Sheet 2, p. 3, “Hangzhou Briefs” (MDL-DOC-004)',
      },
    ],
    relatedSlugKey: '1928-01-28-minguo-ribao-arrest-report',
  },
  {
    yearLabelZh: '1928',
    yearLabelEn: '1928',
    dateZh: '2月8日',
    dateEn: 'February 8, 1928',
    titleZh: '马东林就义',
    titleEn: 'Execution of Ma Donglin',
    locationZh: '浙江（原文未记刑场）',
    locationEn: 'Zhejiang (place of execution not stated)',
    sentencesZh: [
      {
        text: '马东林与张秋人等同志被国民党政府枪决，就刑时高呼“共产党万岁”。',
        origin: '卓兰芳〈悼马东林同志〉（1928年2月25日），第29—30页（MDL-BIO-001）',
      },
    ],
    sentencesEn: [
      {
        text: 'The Kuomintang government shot Ma Donglin together with Zhang Qiuren and others, who shouted “Long live the Communist Party” as they died.',
        origin: 'Zhuo Lanfang, “Mourning Comrade Ma Donglin” (Feb. 25, 1928), pp. 29–30 (MDL-BIO-001)',
      },
    ],
    relatedSlugKey: '1928-02-25-lanfang-mourning-ma-donglin',
  },
  {
    yearLabelZh: '1929',
    yearLabelEn: '1929',
    dateZh: '4月12日刊载（原电1927年4月9日）',
    dateEn: 'Published April 12, 1929 (Original Telegram April 9, 1927)',
    titleZh: '《华北日报》重刊国民党中央监察委员会举发名单（列有马东林）',
    titleEn: 'Huabei Ribao Reprints KMT Central Supervisory Committee Denounced List Naming Ma Donglin',
    locationZh: '北平（出版地）',
    locationEn: 'Beiping (published)',
    sentencesZh: [
      {
        text: '1929年4月12日，《华北日报》第七版（党务）重刊1927年4月9日国民党中央监察委员会通电及〈中央监察委员会举发之共党名单〉。',
        origin: '《华北日报》民国十八年四月十二日第七版（MDL-DOC-002）',
      },
      {
        text: '名单右下栏明确列有「馬東林」，并紧邻杭州赴沪代表团同案署名者宓维琮、裘英、梁子光。',
        origin: '《华北日报》民国十八年四月十二日第七版（MDL-DOC-002）；同案署名对照见 MDL-DOC-001',
      },
    ],
    sentencesEn: [
      {
        text: 'On April 12, 1929, Huabei Ribao (Page 7, Party Affairs) reprinted the April 9, 1927 Kuomintang Central Supervisory Committee telegram and its “List of Communists Denounced by the Central Supervisory Committee.”',
        origin: 'Huabei Ribao, April 12, 1929, Page 7 (MDL-DOC-002)',
      },
      {
        text: 'The lower-right columns explicitly list “馬東林” (Ma Donglin) immediately beside Hangzhou delegation co-signers Mi Weicong, Qiu Ying, and Liang Ziguang.',
        origin: 'Huabei Ribao, April 12, 1929, Page 7 (MDL-DOC-002); co-signer cross-reference in MDL-DOC-001',
      },
    ],
    relatedSlugKey: '1929-04-12-huabei-ribao-qingdang-list',
  },
];
