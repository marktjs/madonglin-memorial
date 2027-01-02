import type { CitedText } from '../i18n/ui';

export type TimelineTrack = 'ma' | 'hangzhou';

export interface TimelineMaterialRef {
  archiveId: string;
  slugKey: string;
}

export interface TimelineEntry {
  track: TimelineTrack;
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
  relatedMaterials: TimelineMaterialRef[];
}

export const TIMELINE_ENTRIES: TimelineEntry[] = [
  {
    track: 'ma',
    yearLabelZh: '1906',
    yearLabelEn: '1906',
    dateZh: '年份',
    dateEn: 'Year',
    titleZh: '出生，原姓施；被杭州亲戚收养，在家务农',
    titleEn: 'Birth as Shi; Adoption & Farm Childhood',
    locationZh: '嵊县 · 杭州',
    locationEn: 'Sheng County · Hangzhou',
    sentencesZh: [
      {
        text: '1906年生，浙江嵊县人。',
        origin: '南山烈士陵园墓碑背面〈马东林烈士简历〉（1983年6月，MDL-SITE-002）',
      },
      {
        text: '原姓施，未满周岁父母双亡，由杭州亲戚马阿兴收为养子。',
        origin: '马东林孙女马平整理《我的爷爷马东林》（2026年1月25日定稿，MDL-MEM-001）',
      },
      {
        text: '马东林出身破产的小资产阶级家庭，父亲早死，少时未受完全的小学教育，在家中自己种田。',
        origin: '卓兰芳〈悼马东林同志〉（1928年2月25日），第29—30页（MDL-BIO-001）',
      },
    ],
    sentencesEn: [
      {
        text: 'Born in 1906, a native of Sheng County, Zhejiang.',
        origin: 'Tomb stele, Nanshan Martyrs’ Cemetery (June 1983; MDL-SITE-002)',
      },
      {
        text: 'Born with the surname Shi, he lost both parents before the age of one and was adopted by a Hangzhou relative, Ma Axing.',
        origin: '“My Grandfather Ma Donglin,” compiled by Ma Ping, Ma Donglin’s granddaughter (Jan. 25, 2026; MDL-MEM-001)',
      },
      {
        text: 'Ma Donglin came from a bankrupt petty-bourgeois family; his father died early, he did not finish primary school, and he farmed at home.',
        origin: 'Zhuo Lanfang, “Mourning Comrade Ma Donglin” (Feb. 25, 1928), pp. 29–30 (MDL-BIO-001)',
      },
    ],
    relatedMaterials: [
      { archiveId: 'MDL-BIO-001', slugKey: '1928-02-25-lanfang-mourning-ma-donglin' },
      { archiveId: 'MDL-SITE-002', slugKey: 'nanshan-martyrs-cemetery-stele' },
      { archiveId: 'MDL-MEM-001', slugKey: 'family-memory-ma-ping' },
    ],
  },
  {
    track: 'hangzhou',
    yearLabelZh: '1920',
    yearLabelEn: '1920',
    dateZh: '年内',
    dateEn: '1920',
    titleZh: '一师风潮',
    titleEn: 'The First Normal School Upheaval',
    locationZh: '杭州',
    locationEn: 'Hangzhou',
    sentencesZh: [
      {
        text: '1920年的一师风潮是浙江新旧文化之间的一场重大冲突。',
        origin: '杭州网《中国共产党杭州百年大事记》（2022-07-02）',
        originUrl: 'https://hznews.hangzhou.com.cn/chengshi/content/2022-07/02/content_8296541.htm',
      },
    ],
    sentencesEn: [
      {
        text: 'The 1920 upheaval at the Zhejiang First Normal School was a major clash between old and new culture in Zhejiang.',
        origin: '“Centenary Chronology of the CPC in Hangzhou” (Hangzhou News, July 2, 2022)',
        originUrl: 'https://hznews.hangzhou.com.cn/chengshi/content/2022-07/02/content_8296541.htm',
      },
    ],
    relatedMaterials: [],
  },
  {
    track: 'hangzhou',
    yearLabelZh: '1922',
    yearLabelEn: '1922',
    dateZh: '4月—9月',
    dateEn: 'Apr.–Sept. 1922',
    titleZh: '青年团支部与中共杭州小组成立',
    titleEn: 'Youth League Branch and First Communist Group',
    locationZh: '杭州皮市巷3号',
    locationEn: 'No. 3 Pishi Lane, Hangzhou',
    sentencesZh: [
      {
        text: '4月19日中国社会主义青年团杭州支部成立，俞秀松任书记。',
        origin: '杭州网《中国共产党杭州百年大事记》（2022-07-02）',
        originUrl: 'https://hznews.hangzhou.com.cn/chengshi/content/2022-07/02/content_8296541.htm',
      },
      {
        text: '8月29日至30日中共中央执行委员会在西湖召开会议（“西湖会议”）。',
        origin: '杭州网《中国共产党杭州百年大事记》（2022-07-02）',
        originUrl: 'https://hznews.hangzhou.com.cn/chengshi/content/2022-07/02/content_8296541.htm',
      },
      {
        text: '9月初中共杭州小组在皮市巷3号成立，于树德任组长。',
        origin: '杭州网《中国共产党杭州百年大事记》（2022-07-02）',
        originUrl: 'https://hznews.hangzhou.com.cn/chengshi/content/2022-07/02/content_8296541.htm',
      },
    ],
    sentencesEn: [
      {
        text: 'On April 19 the Hangzhou branch of the Socialist Youth League was founded under Yu Xiusong.',
        origin: '“Centenary Chronology of the CPC in Hangzhou” (Hangzhou News, July 2, 2022)',
        originUrl: 'https://hznews.hangzhou.com.cn/chengshi/content/2022-07/02/content_8296541.htm',
      },
      {
        text: 'On August 29–30 the CCP Central Executive Committee met at West Lake.',
        origin: '“Centenary Chronology of the CPC in Hangzhou” (Hangzhou News, July 2, 2022)',
        originUrl: 'https://hznews.hangzhou.com.cn/chengshi/content/2022-07/02/content_8296541.htm',
      },
      {
        text: 'In early September the CCP Hangzhou group was formed at No. 3 Pishi Lane, led by Yu Shude.',
        origin: '“Centenary Chronology of the CPC in Hangzhou” (Hangzhou News, July 2, 2022)',
        originUrl: 'https://hznews.hangzhou.com.cn/chengshi/content/2022-07/02/content_8296541.htm',
      },
    ],
    relatedMaterials: [],
  },
  {
    track: 'hangzhou',
    yearLabelZh: '1924',
    yearLabelEn: '1924',
    dateZh: '3月30日',
    dateEn: 'Mar. 30, 1924',
    titleZh: '国民党浙江临时省党部成立',
    titleEn: 'Kuomintang Provisional Provincial Office',
    locationZh: '杭州',
    locationEn: 'Hangzhou',
    sentencesZh: [
      {
        text: '国民党浙江临时省党部在杭州成立，国共合作在浙江形成。',
        origin: '杭州网《中国共产党杭州百年大事记》（2022-07-02）',
        originUrl: 'https://hznews.hangzhou.com.cn/chengshi/content/2022-07/02/content_8296541.htm',
      },
    ],
    sentencesEn: [
      {
        text: 'The Kuomintang’s provisional Zhejiang office was set up in Hangzhou, establishing KMT–CCP cooperation in the province.',
        origin: '“Centenary Chronology of the CPC in Hangzhou” (Hangzhou News, July 2, 2022)',
        originUrl: 'https://hznews.hangzhou.com.cn/chengshi/content/2022-07/02/content_8296541.htm',
      },
    ],
    relatedMaterials: [],
  },
  {
    track: 'ma',
    yearLabelZh: '1924',
    yearLabelEn: '1924',
    dateZh: '年内',
    dateEn: 'During 1924',
    titleZh: '加入中国国民党（后出记载）',
    titleEn: 'Joining the Kuomintang (Later Accounts)',
    locationZh: '杭州',
    locationEn: 'Hangzhou',
    sentencesZh: [
      {
        text: '《陆军监狱》记马东林1924年加入国民党。',
        origin: '黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第97—98页（MDL-LIT-001）',
      },
      {
        text: '青芝坞长廊纪念文字亦记他1924年国共合作时期加入国民党。',
        origin: '青芝坞长廊纪念文字（MDL-SITE-001）',
      },
      {
        text: '卓兰芳1928年悼文未记此事，本馆尚未见当时史料印证。',
        origin: '本馆据 MDL-BIO-001 比勘',
      },
    ],
    sentencesEn: [
      {
        text: 'The Army Prison says Ma Donglin joined the Kuomintang in 1924.',
        origin: 'Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, pp. 97–98 (MDL-LIT-001)',
      },
      {
        text: 'The Qingzhiwu corridor memorial text also says he joined the Kuomintang in 1924, during the period of KMT–CCP cooperation.',
        origin: 'Qingzhiwu corridor memorial text (MDL-SITE-001)',
      },
      {
        text: 'Zhuo Lanfang’s 1928 essay does not mention this, and the archive has found no contemporary source for it.',
        origin: 'Compared with MDL-BIO-001',
      },
    ],
    relatedMaterials: [
      { archiveId: 'MDL-LIT-001', slugKey: 'huang-renke-lujun-jianyu' },
      { archiveId: 'MDL-SITE-001', slugKey: 'qingzhiwu-corridor-plaque' },
    ],
  },
  {
    track: 'hangzhou',
    yearLabelZh: '1925',
    yearLabelEn: '1925',
    dateZh: '5月—8月',
    dateEn: 'May–Aug. 1925',
    titleZh: '五卅后援与抵制英日货',
    titleEn: 'May Thirtieth Solidarity and Boycott',
    locationZh: '杭州',
    locationEn: 'Hangzhou',
    sentencesZh: [
      {
        text: '6月3日杭州罢工、罢课、罢市声援五卅运动。',
        origin: '杭州网《中国共产党杭州百年大事记》（2022-07-02）',
        originUrl: 'https://hznews.hangzhou.com.cn/chengshi/content/2022-07/02/content_8296541.htm',
      },
      {
        text: '6月至8月全城抵制英货、日货。',
        origin: '杭州网《中国共产党杭州百年大事记》（2022-07-02）',
        originUrl: 'https://hznews.hangzhou.com.cn/chengshi/content/2022-07/02/content_8296541.htm',
      },
    ],
    sentencesEn: [
      {
        text: 'On June 3 Hangzhou struck in support of the May Thirtieth Movement.',
        origin: '“Centenary Chronology of the CPC in Hangzhou” (Hangzhou News, July 2, 2022)',
        originUrl: 'https://hznews.hangzhou.com.cn/chengshi/content/2022-07/02/content_8296541.htm',
      },
      {
        text: 'From June to August the city boycotted British and Japanese goods.',
        origin: '“Centenary Chronology of the CPC in Hangzhou” (Hangzhou News, July 2, 2022)',
        originUrl: 'https://hznews.hangzhou.com.cn/chengshi/content/2022-07/02/content_8296541.htm',
      },
    ],
    relatedMaterials: [],
  },
  {
    track: 'hangzhou',
    yearLabelZh: '1926',
    yearLabelEn: '1926',
    dateZh: '1月',
    dateEn: 'Jan. 1926',
    titleZh: '中共杭州地委成立',
    titleEn: 'CCP Hangzhou Local Committee',
    locationZh: '杭州',
    locationEn: 'Hangzhou',
    sentencesZh: [
      {
        text: '中共杭州地委成立，顾作之任书记，7月起由贺威圣接任。',
        origin: '杭州网《中国共产党杭州百年大事记》（2022-07-02）',
        originUrl: 'https://hznews.hangzhou.com.cn/chengshi/content/2022-07/02/content_8296541.htm',
      },
    ],
    sentencesEn: [
      {
        text: 'The CCP Hangzhou Local Committee was formed under Gu Zuozhi; He Weisheng took over in July.',
        origin: '“Centenary Chronology of the CPC in Hangzhou” (Hangzhou News, July 2, 2022)',
        originUrl: 'https://hznews.hangzhou.com.cn/chengshi/content/2022-07/02/content_8296541.htm',
      },
    ],
    relatedMaterials: [],
  },
  {
    track: 'ma',
    yearLabelZh: '1926',
    yearLabelEn: '1926',
    dateZh: '年内',
    dateEn: 'During 1926',
    titleZh: '因讼辍耕，发愤自学',
    titleEn: 'Family Lawsuit & Self-Education',
    locationZh: '杭县',
    locationEn: 'Hang County',
    sentencesZh: [
      {
        text: '因家庭与人涉讼而辍耕，开始努力读书，仅一年间进步很快，文言白话皆能自由抒情。',
        origin: '卓兰芳〈悼马东林同志〉（1928年2月25日），第29—30页（MDL-BIO-001）',
      },
    ],
    sentencesEn: [
      {
        text: 'A family lawsuit took him away from farming; he began studying intently and progressed rapidly within a single year in both classical and vernacular Chinese.',
        origin: 'Zhuo Lanfang, “Mourning Comrade Ma Donglin” (Feb. 25, 1928), pp. 29–30 (MDL-BIO-001)',
      },
    ],
    relatedMaterials: [
      { archiveId: 'MDL-BIO-001', slugKey: '1928-02-25-lanfang-mourning-ma-donglin' },
    ],
  },
  {
    track: 'ma',
    yearLabelZh: '1926',
    yearLabelEn: '1926',
    dateZh: '年内—冬',
    dateEn: '1926, into Winter',
    titleZh: '加入中国共产党，介绍马国华入党',
    titleEn: 'Joining the Communist Party; Recruiting Ma Guohua',
    locationZh: '杭县',
    locationEn: 'Hang County',
    sentencesZh: [
      {
        text: '1926年，由卓兰芳、郦咸明介绍加入中国共产党，主要在杭县一带领导农民开展革命运动。',
        origin: '马东林孙女马平整理《我的爷爷马东林》（2026年1月25日定稿，MDL-MEM-001）',
      },
      {
        text: '《陆军监狱》亦记他1926年加入中国共产党，在灵隐、玉泉一带发展党员、建立秘密党组织。',
        origin: '黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第97—98页（MDL-LIT-001）',
      },
      {
        text: '卓兰芳1928年2月悼文称他“加入本党祇有一年多”，又记1927年4月国民党清党时他“入党不久”，与1926年入党之说相合。',
        origin: '卓兰芳〈悼马东林同志〉（1928年2月25日），第29—30页（MDL-BIO-001）',
      },
      {
        text: '1926年冬，发展鸭兰村青年马国华加入中国共产党。',
        origin: '展板“中共鸭兰村支部成立”（照片见 MDL-MEM-001；展陈单位未显示）',
      },
    ],
    sentencesEn: [
      {
        text: 'In 1926 he joined the Chinese Communist Party, sponsored by Zhuo Lanfang and Li Xianming, and led peasant work mainly around Hang County.',
        origin: '“My Grandfather Ma Donglin,” compiled by Ma Ping, Ma Donglin’s granddaughter (Jan. 25, 2026; MDL-MEM-001)',
      },
      {
        text: 'The Army Prison likewise says he joined the Communist Party in 1926, and that he recruited members and built a clandestine organization around Lingyin and Yuquan.',
        origin: 'Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, pp. 97–98 (MDL-LIT-001)',
      },
      {
        text: 'Zhuo Lanfang’s essay of February 1928 says he had been in the Party “only a little over a year” and was still a recent member when the Kuomintang purge came in April 1927, which agrees with a 1926 joining.',
        origin: 'Zhuo Lanfang, “Mourning Comrade Ma Donglin” (Feb. 25, 1928), pp. 29–30 (MDL-BIO-001)',
      },
      {
        text: 'In the winter of 1926 he recruited Ma Guohua, a young man of Yalan village, into the Party.',
        origin: 'Exhibition panel on the Yalan village branch (photograph in MDL-MEM-001; venue not shown)',
      },
    ],
    relatedMaterials: [
      { archiveId: 'MDL-BIO-001', slugKey: '1928-02-25-lanfang-mourning-ma-donglin' },
      { archiveId: 'MDL-LIT-001', slugKey: 'huang-renke-lujun-jianyu' },
      { archiveId: 'MDL-MEM-001', slugKey: 'family-memory-ma-ping' },
      { archiveId: 'MDL-SITE-002', slugKey: 'nanshan-martyrs-cemetery-stele' },
    ],
  },
  {
    track: 'hangzhou',
    yearLabelZh: '1926',
    yearLabelEn: '1926',
    dateZh: '10月16日',
    dateEn: 'Oct. 16, 1926',
    titleZh: '浙江省长夏超宣言响应革命，旋败退',
    titleEn: 'Governor Xia Chao Declares for Revolution & Is Defeated',
    locationZh: '浙江 · 杭州',
    locationEn: 'Zhejiang · Hangzhou',
    sentencesZh: [
      {
        text: '1926年10月16日，浙江省长夏超宣言响应革命并就国民革命军第十八军军长职，张人杰此前派许宝驹、马叙伦等入浙联络并深入各县建组织。',
        origin: '李云汉《从容共到清党》第十章第三节（电子书，页码待核，MDL-HZ-001）',
      },
      {
        text: '夏超旋即败亡，浙江重为孙传芳部将孟昭月所据并大事搜捕，许宝驹、马叙伦等离浙，浙江党务复由左派及共产党人主持活动。',
        origin: '李云汉《从容共到清党》第十章第三节（电子书，页码待核，MDL-HZ-001）',
      },
      {
        text: '夏超败亡后，孙传芳于1926年10月25日委任浙江陆军第一师师长陈仪为浙江省长。',
        origin: '黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第5页（MDL-LIT-001）',
      },
    ],
    sentencesEn: [
      {
        text: 'On October 16, 1926, Zhejiang Governor Xia Chao declared for the revolution and assumed command of the Eighteenth Army after Zhang Renjie sent Xu Baoju and Ma Xulun to liaise with him and organize across the counties.',
        origin: 'Li Yunhan, From Admitting the Communists to the Party Purge, ch. 10 §3 (e-book, pagination pending, MDL-HZ-001)',
      },
      {
        text: 'Xia was swiftly defeated and Zhejiang fell back to Sun Chuanfang’s commander Meng Zhaoyue, forcing Xu Baoju, Ma Xulun and others to leave while leftists and Communists resumed Party work.',
        origin: 'Li Yunhan, ch. 10 §3 (MDL-HZ-001)',
      },
      {
        text: 'After Xia Chao’s defeat, on October 25, 1926 Sun Chuanfang appointed Chen Yi, commander of the Zhejiang First Division, governor of Zhejiang.',
        origin: 'Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 5 (MDL-LIT-001)',
      },
    ],
    relatedMaterials: [
      { archiveId: 'MDL-LIT-001', slugKey: 'huang-renke-lujun-jianyu' },
      { archiveId: 'MDL-HZ-001', slugKey: 'li-yunhan-qingdang-hangzhou' },
    ],
  },
  {
    track: 'hangzhou',
    yearLabelZh: '1926',
    yearLabelEn: '1926',
    dateZh: '11月',
    dateEn: 'Nov. 1926',
    titleZh: '贺威圣、汪性天遇害',
    titleEn: 'He Weisheng and Wang Xingtian Killed',
    locationZh: '杭州',
    locationEn: 'Hangzhou',
    sentencesZh: [
      {
        text: '贺威圣与地委委员汪性天遇害，是杭州党组织最早牺牲的领导人。',
        origin: '杭州网《中国共产党杭州百年大事记》（2022-07-02）',
        originUrl: 'https://hznews.hangzhou.com.cn/chengshi/content/2022-07/02/content_8296541.htm',
      },
    ],
    sentencesEn: [
      {
        text: 'He Weisheng and committee member Wang Xingtian were killed, the first leaders of the Hangzhou organization to die.',
        origin: '“Centenary Chronology of the CPC in Hangzhou” (Hangzhou News, July 2, 2022)',
        originUrl: 'https://hznews.hangzhou.com.cn/chengshi/content/2022-07/02/content_8296541.htm',
      },
    ],
    relatedMaterials: [],
  },
  {
    track: 'hangzhou',
    yearLabelZh: '1926',
    yearLabelEn: '1926',
    dateZh: '12月',
    dateEn: 'Dec. 1926',
    titleZh: '东路军攻占福建，筹组浙江革命同志会',
    titleEn: 'Eastern Route Army Takes Fujian & Plans Advance into Zhejiang',
    locationZh: '福建 · 浙江',
    locationEn: 'Fujian · Zhejiang',
    sentencesZh: [
      {
        text: '1926年12月东路军攻占福建之际，马叙伦等秉承蔡元培之命在闽组成「浙江革命同志会」，计划随东路军入浙沿途清党。',
        origin: '李云汉《从容共到清党》第十章第三节（电子书，页码待核，MDL-HZ-001）',
      },
      {
        text: '据李云汉记载，因东路军政治部主任江董琴反对阻挠，该项计划未能按预定实行。',
        origin: '李云汉《从容共到清党》第十章第三节（电子书，页码待核，MDL-HZ-001）',
      },
    ],
    sentencesEn: [
      {
        text: 'When the Eastern Route Army captured Fujian in December 1926, Ma Xulun and others formed the “Zhejiang Revolutionary Comrades Association” under Cai Yuanpei’s direction, planning to advance into Zhejiang and purge Communists along the way.',
        origin: 'Li Yunhan, ch. 10 §3 (MDL-HZ-001)',
      },
      {
        text: 'According to Li Yunhan, opposition from Eastern Route Army Political Department director Jiang Dongqin prevented the plan from being executed as scheduled.',
        origin: 'Li Yunhan, ch. 10 §3 (MDL-HZ-001)',
      },
    ],
    relatedMaterials: [
      { archiveId: 'MDL-HZ-001', slugKey: 'li-yunhan-qingdang-hangzhou' },
    ],
  },
  {
    track: 'hangzhou',
    yearLabelZh: '1926',
    yearLabelEn: '1926',
    dateZh: '12月11日—22日',
    dateEn: 'Dec. 11–22, 1926',
    titleZh: '陈仪、周凤岐脱离孙传芳投向北伐军',
    titleEn: 'Chen Yi and Zhou Fengqi Go Over to the Northern Expedition',
    locationZh: '衢州 · 浙江',
    locationEn: 'Quzhou · Zhejiang',
    sentencesZh: [
      {
        text: '投北伐军之前，陈仪是孙传芳部浙江陆军第一师师长，并自1926年10月25日起由孙传芳委任为浙江省长；周凤岐是孙传芳部浙江陆军第三师师长，驻守九江。',
        origin: '黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第5页（MDL-LIT-001）',
      },
      {
        text: '《陆军监狱》记1926年12月11日周凤岐率军回到衢州，通电就任国民革命军第二十六军军长；浙江陆军第一师师长陈仪同时通电就任第十九军军长。',
        origin: '黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第5—6页（MDL-LIT-001）',
      },
      {
        text: '中文维基百科则记周凤岐与陈仪于1926年12月20日投北伐军，两说相差九天。',
        origin: '中文维基百科〈周凤岐〉',
        originUrl: 'https://zh.wikipedia.org/zh-hans/%E5%91%A8%E5%87%A4%E5%B2%90_(%E8%BF%91%E4%BB%A3%E5%86%9B%E6%94%BF%E4%BA%BA%E7%89%A9)',
      },
      {
        text: '中文维基百科记陈仪12月22日遭孙传芳部突袭被扣，押往南京，经蒋方震营救免死。',
        origin: '中文维基百科〈陈仪〉',
        originUrl: 'https://zh.wikipedia.org/zh-hans/%E9%99%88%E4%BB%AA',
      },
    ],
    sentencesEn: [
      {
        text: 'Before going over, Chen Yi commanded the Zhejiang First Division under Sun Chuanfang and, from October 25, 1926, was also Sun’s appointee as governor of Zhejiang; Zhou Fengqi commanded the Zhejiang Third Division under Sun and was stationed at Jiujiang.',
        origin: 'Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 5 (MDL-LIT-001)',
      },
      {
        text: 'The Army Prison says that on December 11, 1926 Zhou Fengqi brought his troops back to Quzhou and announced by telegram that he took command of the Twenty-sixth Army of the National Revolutionary Army, and that Chen Yi, commander of the Zhejiang First Division, announced at the same time as commander of the Nineteenth Army.',
        origin: 'Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, pp. 5–6 (MDL-LIT-001)',
      },
      {
        text: 'Chinese Wikipedia instead dates the move of Zhou Fengqi and Chen Yi to the Northern Expedition to December 20, 1926, nine days later.',
        origin: 'Chinese Wikipedia, “周凤岐”',
        originUrl: 'https://zh.wikipedia.org/zh-hans/%E5%91%A8%E5%87%A4%E5%B2%90_(%E8%BF%91%E4%BB%A3%E5%86%9B%E6%94%BF%E4%BA%BA%E7%89%A9)',
      },
      {
        text: 'According to Chinese Wikipedia, on December 22 Sun Chuanfang’s forces raided Chen Yi, seized him and took him to Nanjing, where Jiang Fangzhen’s intercession saved his life.',
        origin: 'Chinese Wikipedia, “陈仪”',
        originUrl: 'https://zh.wikipedia.org/zh-hans/%E9%99%88%E4%BB%AA',
      },
    ],
    relatedMaterials: [
      { archiveId: 'MDL-LIT-001', slugKey: 'huang-renke-lujun-jianyu' },
    ],
  },
  {
    track: 'ma',
    yearLabelZh: '1927',
    yearLabelEn: '1927',
    dateZh: '年初，2月18日前后',
    dateEn: 'Early 1927, c. Feb. 18',
    titleZh: '参加革命，组织西湖农民别动队',
    titleEn: 'Joins the Revolution & Leads West Lake Peasant Action Corps',
    locationZh: '杭县 · 杭州西湖',
    locationEn: 'Hang County · West Lake, Hangzhou',
    sentencesZh: [
      {
        text: '开始参加革命工作，担任国民党杭县县党部农运主任。',
        origin: '卓兰芳〈悼马东林同志〉（1928年2月25日），第29—30页（MDL-BIO-001）',
      },
      {
        text: '北伐军尚未到杭州而孙传芳军溃退之际，领导西湖农民组织别动队破坏孙军。',
        origin: '卓兰芳〈悼马东林同志〉（1928年2月25日），第29—30页（MDL-BIO-001）；东路军2月18日克复杭州参照李云汉《从容共到清党》（MDL-HZ-001）',
      },
    ],
    sentencesEn: [
      {
        text: 'Began revolutionary work as peasant-movement director of the Kuomintang Hang County branch.',
        origin: 'Zhuo Lanfang, “Mourning Comrade Ma Donglin” (Feb. 25, 1928), pp. 29–30 (MDL-BIO-001)',
      },
      {
        text: 'Before the Northern Expedition army reached Hangzhou (February 18 per Li Yunhan), he led West Lake peasants in an action corps disrupting Sun Chuanfang’s retreating forces.',
        origin: 'Zhuo Lanfang (MDL-BIO-001); Feb. 18 entry date from Li Yunhan (MDL-HZ-001)',
      },
    ],
    relatedMaterials: [
      { archiveId: 'MDL-BIO-001', slugKey: '1928-02-25-lanfang-mourning-ma-donglin' },
      { archiveId: 'MDL-HZ-001', slugKey: 'li-yunhan-qingdang-hangzhou' },
    ],
  },
  {
    track: 'hangzhou',
    yearLabelZh: '1927',
    yearLabelEn: '1927',
    dateZh: '2月18日',
    dateEn: 'Feb. 18, 1927',
    titleZh: '东路军克复杭州，设浙江临时省政',
    titleEn: 'Eastern Route Army Takes Hangzhou & Provisional Government Forms',
    locationZh: '杭州',
    locationEn: 'Hangzhou',
    sentencesZh: [
      {
        text: '1927年2月18日，北伐军东路军克复杭州。',
        origin: '李云汉《从容共到清党》第十章第三节（电子书，页码待核，MDL-HZ-001）',
      },
      {
        text: '中央派张人杰、蔡元培、蒋尊簋、褚辅成等组织浙江临时政治会议并成立临时政务委员会，由褚辅成暂代政务委员会主席。',
        origin: '李云汉《从容共到清党》第十章第三节（电子书，页码待核，MDL-HZ-001）',
      },
    ],
    sentencesEn: [
      {
        text: 'On February 18, 1927, the Northern Expedition’s Eastern Route Army captured Hangzhou.',
        origin: 'Li Yunhan, ch. 10 §3 (MDL-HZ-001)',
      },
      {
        text: 'The central authorities appointed Zhang Renjie, Cai Yuanpei, Jiang Zungui, Chu Fucheng, and others to form Zhejiang’s Provisional Political Conference and Administrative Committee, with Chu Fucheng serving as acting chair.',
        origin: 'Li Yunhan, ch. 10 §3 (MDL-HZ-001)',
      },
    ],
    relatedMaterials: [
      { archiveId: 'MDL-HZ-001', slugKey: 'li-yunhan-qingdang-hangzhou' },
    ],
  },
  {
    track: 'hangzhou',
    yearLabelZh: '1927',
    yearLabelEn: '1927',
    dateZh: '2月23日',
    dateEn: 'Feb. 23, 1927',
    titleZh: '浙江省政务委员会成立，组织临时政务会议',
    titleEn: 'Zhejiang Government Affairs Committee Appointed',
    locationZh: '杭州',
    locationEn: 'Hangzhou',
    sentencesZh: [
      {
        text: '《陆军监狱》记1927年2月23日国民党中央指派蔡元培、褚辅成、陈其采、宣中华、韩金华（即韩宝华）、周凤岐、马叙伦、经亨颐、蒋梦麟、戴任为浙江省政务委员，组织浙江省临时政务会议。',
        origin: '黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第6页（MDL-LIT-001）',
      },
      {
        text: '李云汉记东路军克复杭州后设浙江临时政治会议和临时政务委员会，政务委员会主席本为张人杰，由褚辅成暂代；未记任命日期和全部委员。',
        origin: '李云汉《从容共到清党》第十章第三节（电子书，页码待核，MDL-HZ-001）',
      },
      {
        text: '李云汉又记省政府部分人选出于宣中华推荐，因之表现左倾。',
        origin: '李云汉《从容共到清党》第十章第三节（电子书，页码待核，MDL-HZ-001）',
      },
      {
        text: '马叙伦回忆他到杭州后出席政务委员会：褚先生兼民政科，查先生兼建设科，朱先生兼教育科，他与蔡元培等为“散员”，委员中又有庄崧甫、王廷扬。',
        origin: '马叙伦《我在六十岁以前》（生活书店1947年版），第103页',
      },
      {
        text: '马叙伦所记的庄崧甫、王廷扬、查先生、朱先生不在《陆军监狱》的十人名单中，两者差异原因待考。',
        origin: '本馆据马叙伦回忆与《陆军监狱》比勘',
      },
      {
        text: '马叙伦称政务委员中有两位共产党委员，其中一位年轻，每件公事经这两位许可就成了决议案；这两页未写出两人姓名。',
        origin: '马叙伦《我在六十岁以前》（生活书店1947年版），第103页',
      },
      {
        text: '其中宣中华是中共党员，1924年入党。',
        origin: '《邵元冲日记》（上海人民出版社1990年版），第318页注',
      },
      {
        text: '另一名可能是韩宝华：李云汉称他与宣中华同为“共党份子”。',
        origin: '李云汉《从容共到清党》第十章第三节（电子书，页码待核，MDL-HZ-001）',
      },
      {
        text: '中文维基百科则记韩宝华属国民党左派，他是否中共党员，本馆未能证实。',
        origin: '中文维基百科〈韩宝华〉',
        originUrl: 'https://zh.wikipedia.org/zh-hans/%E9%9F%A9%E5%AE%9D%E5%8D%8E',
      },
    ],
    sentencesEn: [
      {
        text: 'The Army Prison says that on February 23, 1927 the Kuomintang centre appointed Cai Yuanpei, Chu Fucheng, Chen Qicai, Xuan Zhonghua, Han Jinhua (that is, Han Baohua), Zhou Fengqi, Ma Xulun, Jing Hengyi, Jiang Menglin and Dai Ren as members of the Zhejiang government affairs committee, which formed the provincial provisional government affairs council.',
        origin: 'Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 6 (MDL-LIT-001)',
      },
      {
        text: 'Li Yunhan records that after the Eastern Route Army took Hangzhou a provisional political council and a provisional government affairs committee were set up, the latter chaired in name by Zhang Renjie and in practice by Chu Fucheng; he gives neither the date of appointment nor the full membership.',
        origin: 'Li Yunhan, ch. 10 §3 (e-book, pagination pending, MDL-HZ-001)',
      },
      {
        text: 'Li also records that some members of the provincial government were recommended by Xuan Zhonghua, and that it therefore leaned left.',
        origin: 'Li Yunhan, ch. 10 §3 (e-book, pagination pending, MDL-HZ-001)',
      },
      {
        text: 'Ma Xulun recalls attending the committee after reaching Hangzhou: Mr. Chu headed civil affairs, Mr. Zha construction and Mr. Zhu education, while he, Cai Yuanpei and others had no section; Zhuang Songfu and Wang Tingyang were also members.',
        origin: 'Ma Xulun, Wo zai liushi sui yiqian (Shenghuo Bookstore, 1947), p. 103',
      },
      {
        text: 'Zhuang Songfu, Wang Tingyang, Mr. Zha and Mr. Zhu in Ma’s account are not among the ten names in The Army Prison; the reason for the difference is not known.',
        origin: 'Ma Xulun’s memoir compared with The Army Prison',
      },
      {
        text: 'Ma says two members of the committee were Communists, one of them young, and that every item of business became a resolution once the two approved it; these pages do not name them.',
        origin: 'Ma Xulun, Wo zai liushi sui yiqian (Shenghuo Bookstore, 1947), p. 103',
      },
      {
        text: 'Of these, Xuan Zhonghua was a Communist Party member, having joined in 1924.',
        origin: 'Shao Yuanchong Diary (Shanghai People’s Publishing House, 1990), note on p. 318',
      },
      {
        text: 'The second may be Han Baohua: Li Yunhan calls him, with Xuan, a Communist element.',
        origin: 'Li Yunhan, ch. 10 §3 (e-book, pagination pending, MDL-HZ-001)',
      },
      {
        text: 'Chinese Wikipedia instead places Han on the Kuomintang left; the archive has not been able to confirm that he was a Communist Party member.',
        origin: 'Chinese Wikipedia, “韩宝华”',
        originUrl: 'https://zh.wikipedia.org/zh-hans/%E9%9F%A9%E5%AE%9D%E5%8D%8E',
      },
    ],
    relatedMaterials: [
      { archiveId: 'MDL-LIT-001', slugKey: 'huang-renke-lujun-jianyu' },
      { archiveId: 'MDL-HZ-001', slugKey: 'li-yunhan-qingdang-hangzhou' },
    ],
  },
  {
    track: 'hangzhou',
    yearLabelZh: '1927',
    yearLabelEn: '1927',
    dateZh: '3月21日',
    dateEn: 'Mar. 21, 1927',
    titleZh: '北伐军克复上海',
    titleEn: 'Northern Expedition Takes Shanghai',
    locationZh: '上海',
    locationEn: 'Shanghai',
    sentencesZh: [
      {
        text: '3月21日，北伐军东路军前敌总指挥白崇禧率部占领上海。',
        origin: '李云汉《从容共到清党》第十章第一节（电子书，页码待核，MDL-HZ-001）',
      },
      {
        text: '同日上海爆发工人第三次武装起义。',
        origin: '李云汉《从容共到清党》第九章第四节（电子书，页码待核，MDL-HZ-001）',
      },
    ],
    sentencesEn: [
      {
        text: 'On March 21, Bai Chongxi, front-line commander of the Eastern Route Army, occupied Shanghai with his troops.',
        origin: 'Li Yunhan, ch. 10 §1 (e-book, pagination pending, MDL-HZ-001)',
      },
      {
        text: 'The third armed uprising of Shanghai workers broke out the same day.',
        origin: 'Li Yunhan, ch. 9 §4 (e-book, pagination pending, MDL-HZ-001)',
      },
    ],
    relatedMaterials: [
      { archiveId: 'MDL-HZ-001', slugKey: 'li-yunhan-qingdang-hangzhou' },
    ],
  },
  {
    track: 'hangzhou',
    yearLabelZh: '1927',
    yearLabelEn: '1927',
    dateZh: '3月23日—24日',
    dateEn: 'Mar. 23–24, 1927',
    titleZh: '北伐军克复南京',
    titleEn: 'Northern Expedition Takes Nanjing',
    locationZh: '南京',
    locationEn: 'Nanjing',
    sentencesZh: [
      {
        text: '3月23日，国民革命军江右军占领南京；据南京特派员章杰报告，最早一批部队于24日凌晨3时进城。',
        origin: '李云汉《从容共到清党》第九章第四节（电子书，页码待核，MDL-HZ-001）',
      },
    ],
    sentencesEn: [
      {
        text: 'On March 23 the Right River Army of the National Revolutionary Army took Nanjing; according to a report by the special commissioner there, Zhang Jie, the first units entered the city at 3 a.m. on the 24th.',
        origin: 'Li Yunhan, ch. 9 §4 (e-book, pagination pending, MDL-HZ-001)',
      },
    ],
    relatedMaterials: [
      { archiveId: 'MDL-HZ-001', slugKey: 'li-yunhan-qingdang-hangzhou' },
    ],
  },
  {
    track: 'hangzhou',
    yearLabelZh: '1927',
    yearLabelEn: '1927',
    dateZh: '3月28日—29日',
    dateEn: 'Mar. 28–29, 1927',
    titleZh: '总工会与职工联合会对峙、省府令解散及迎蒋电',
    titleEn: 'General Labor Union vs. Workers’ Federation Standoff & Dissolution Order',
    locationZh: '杭州',
    locationEn: 'Hangzhou',
    sentencesZh: [
      {
        text: '3月28日，浙江省党部宣中华致函省府要求公安局解散与总工会对垒的职工联合会，省府答复先命公安局解散；3月29日政务委员会多数议决下达解散令，而职工联合会仍集会游行。',
        origin: '《时事新报》1927年4月3日〈袭击总工会经过〉（MDL-DOC-001）；李云汉《从容共到清党》第十章第三节（MDL-HZ-001）',
      },
      {
        text: '同日（韵目「艳」日，3月29日），杭州总工会发〈杭总工会电迎蒋总司令〉，称领十五万工人翘首以望蒋氏来浙视察。',
        origin: '《时事新报》1927年4月2日第二张第一版（MDL-DOC-003）',
      },
    ],
    sentencesEn: [
      {
        text: 'On March 28, provincial Party leader Xuan Zhonghua petitioned the government to dissolve the rival Workers’ Federation; the provincial government replied that it had ordered Public Security to do so, and on March 29 the Administrative Committee formally voted for dissolution while the Federation still rallied and marched.',
        origin: 'Shishi Xinbao, April 3, 1927 (MDL-DOC-001); Li Yunhan, ch. 10 §3 (MDL-HZ-001)',
      },
      {
        text: 'The same day (“yan,” March 29), the Hangzhou General Labor Union telegraphed Chiang Kai-shek welcoming him to inspect Zhejiang on behalf of 150,000 workers.',
        origin: 'Shishi Xinbao, April 2, 1927, Sheet 2, p. 1 (MDL-DOC-003)',
      },
    ],
    relatedMaterials: [
      { archiveId: 'MDL-DOC-001', slugKey: '1927-04-03-shishi-xinbao-shanghai-trip' },
      { archiveId: 'MDL-DOC-003', slugKey: '1927-04-02-shishi-xinbao-delegation-arrival' },
      { archiveId: 'MDL-HZ-001', slugKey: 'li-yunhan-qingdang-hangzhou' },
    ],
  },
  {
    track: 'hangzhou',
    yearLabelZh: '1927',
    yearLabelEn: '1927',
    dateZh: '3月30日—4月2日',
    dateEn: 'Mar. 30 – Apr. 2, 1927',
    titleZh: '杭州「三三〇」「三三一」工潮冲突、总罢工与复业',
    titleEn: 'March 30–31 Clashes, General Strike & Resumption of Work',
    locationZh: '杭州',
    locationEn: 'Hangzhou',
    sentencesZh: [
      {
        text: '3月30日职工联合会游行与总工会纠察队爆发冲突，双方均称对方先启衅并有伤亡；3月31日杭州总工会发起总同盟罢工并召开市民大会，会后请愿队伍遭留守主任罗为雄及公安局长章烈所辖军警鸣枪驱散，多人被捕，各团体代表随后致电武汉国民政府。',
        origin: '《时事新报》1927年4月3日第一张第四版各稿（MDL-DOC-001）；李云汉《从容共到清党》第十章第三节（MDL-HZ-001）',
      },
      {
        text: '经二十二师师长陈继承与省党部、省府、总工会商定复工条件后，报头确息称4月2日杭州全城复业、沪杭客车恢复通行。',
        origin: '《时事新报》1927年4月3日〈杭州昨日已复业〉导语与铁路工会消息（MDL-DOC-001）；李云汉《从容共到清党》第十章第三节（MDL-HZ-001）',
      },
    ],
    sentencesEn: [
      {
        text: 'On March 30, clashes broke out between the marching Workers’ Federation and General Labor Union pickets with casualties reported; on March 31 the union began a general strike and held a mass meeting, after which troops and police under Luo Weixiong, rear-headquarters director of the Eastern Route Army, and Public Security Director Zhang Lie fired to disperse the petitioners and made arrests; delegates of the city’s organizations then telegraphed Wuhan.',
        origin: 'Shishi Xinbao, April 3, 1927 (MDL-DOC-001); Li Yunhan, ch. 10 §3 (MDL-HZ-001)',
      },
      {
        text: 'After 22nd Division commander Chen Jicheng negotiated settlement terms with the provincial Party branch, government, and labor union, Shishi Xinbao reported that Hangzhou resumed work and Shanghai–Hangzhou rail traffic reopened on April 2.',
        origin: 'Shishi Xinbao, April 3, 1927 (MDL-DOC-001); Li Yunhan, ch. 10 §3 (MDL-HZ-001)',
      },
    ],
    relatedMaterials: [
      { archiveId: 'MDL-DOC-001', slugKey: '1927-04-03-shishi-xinbao-shanghai-trip' },
      { archiveId: 'MDL-HZ-001', slugKey: 'li-yunhan-qingdang-hangzhou' },
    ],
  },
  {
    track: 'ma',
    yearLabelZh: '1927',
    yearLabelEn: '1927',
    dateZh: '3月31日晚—4月2日',
    dateEn: 'Mar. 31 – Apr. 2, 1927',
    titleZh: '代表杭县农协赴沪请愿与报告',
    titleEn: 'Travels to Shanghai as Hang County Peasant Association Delegate',
    locationZh: '杭州 → 上海',
    locationEn: 'Hangzhou → Shanghai',
    sentencesZh: [
      {
        text: '3月31日杭州总工会冲突后，当晚随杭州各界代表离杭赴上海，次日（4月1日）下午三时赴国民革命军总司令部请愿撤换公安局长章烈、封闭职工联合会及拘捕杜震卿等，由马秘书处长代见。',
        origin: '《时事新报》1927年4月2日（MDL-DOC-003）及4月3日〈代表上总司令文〉（MDL-DOC-001）',
      },
      {
        text: '4月2日下午四时参加上海总工会议事厅记者招待会，并以「杭县农民协会马东林」联署上蒋总司令呈文。',
        origin: '《时事新报》1927年4月3日〈来沪代表之报告〉与〈代表上总司令文〉（MDL-DOC-001）',
      },
    ],
    sentencesEn: [
      {
        text: 'Leaving Hangzhou on the evening of March 31 after the labor-union clash, he went with Hangzhou civic delegates to Shanghai; at 3:00 p.m. on April 1 they petitioned General Headquarters over Public Security Director Zhang Lie and the Workers’ Federation, received by Secretariat Chief Ma.',
        origin: 'Shishi Xinbao, April 2, 1927 (MDL-DOC-003) & April 3, 1927 (MDL-DOC-001)',
      },
      {
        text: 'At 4:00 p.m. on April 2 he joined the press briefing in Shanghai and co-signed the petition to Commander-in-Chief Chiang as “Hang County Peasant Association, Ma Donglin.”',
        origin: 'Shishi Xinbao, April 3, 1927 (MDL-DOC-001)',
      },
    ],
    relatedMaterials: [
      { archiveId: 'MDL-DOC-003', slugKey: '1927-04-02-shishi-xinbao-delegation-arrival' },
      { archiveId: 'MDL-DOC-001', slugKey: '1927-04-03-shishi-xinbao-shanghai-trip' },
    ],
  },
  {
    track: 'ma',
    yearLabelZh: '1927',
    yearLabelEn: '1927',
    dateZh: '4月9日及清党通缉',
    dateEn: 'Apr. 9 & Wanted Order',
    titleZh: '被国民党中监委举发并列入通缉名单，转入地下',
    titleEn: 'Denounced by KMT Supervisory Committee & Wanted; Goes Underground',
    locationZh: '上海 · 南京 · 杭州',
    locationEn: 'Shanghai · Nanjing · Hangzhou',
    sentencesZh: [
      {
        text: '1927年4月9日国民党中央监察委员会〈护党救国通电〉所附〈举发之共党名单〉及随后的国民政府首批通缉名单均列有「马东林」（紧邻宓维琮、裘英、梁子光）。',
        origin: '《华北日报》1929年4月12日重刊原电（MDL-DOC-002）；李云汉《从容共到清党》第十章（MDL-HZ-001）',
      },
      {
        text: '遭通缉后转入秘密工作。',
        origin: '卓兰芳〈悼马东林同志〉（1928年2月25日），第29—30页（MDL-BIO-001）',
      },
    ],
    sentencesEn: [
      {
        text: 'Named on the April 9, 1927 Kuomintang Central Supervisory Committee denounced list (reprinted in 1929) and on the National Government’s first wanted list, alongside Mi Weicong, Qiu Ying, and Liang Ziguang.',
        origin: 'Huabei Ribao, April 12, 1929 reprint (MDL-DOC-002); Li Yunhan, ch. 10 (MDL-HZ-001)',
      },
      {
        text: 'Once wanted by the authorities, he shifted to underground work.',
        origin: 'Zhuo Lanfang, “Mourning Comrade Ma Donglin” (Feb. 25, 1928), pp. 29–30 (MDL-BIO-001)',
      },
    ],
    relatedMaterials: [
      { archiveId: 'MDL-DOC-002', slugKey: '1929-04-12-huabei-ribao-qingdang-list' },
      { archiveId: 'MDL-HZ-001', slugKey: 'li-yunhan-qingdang-hangzhou' },
      { archiveId: 'MDL-BIO-001', slugKey: '1928-02-25-lanfang-mourning-ma-donglin' },
    ],
  },
  {
    track: 'hangzhou',
    yearLabelZh: '1927',
    yearLabelEn: '1927',
    dateZh: '4月12日—4月27日',
    dateEn: 'Apr. 12–27, 1927',
    titleZh: '上海清党波及浙江与杭州「护党救国」大会',
    titleEn: 'April 12 Purge Spreads Across Zhejiang & Hangzhou Mass Rally',
    locationZh: '上海 · 宁波 · 杭州',
    locationEn: 'Shanghai · Ningbo · Hangzhou',
    sentencesZh: [
      {
        text: '4月12日上海清党后，浙江各地纷起响应，宁波总工会被解散，嘉兴县党部被毁，绍兴、萧山、永嘉等地均发生清党冲突。',
        origin: '李云汉《从容共到清党》第十章第三节（电子书，页码待核，MDL-HZ-001）',
      },
      {
        text: '4月27日，杭州各界民众在欢迎李烈钧大会中通过护党救国通电，要求讨伐武汉并清剿共产党，浙江清党运动达到顶峰。',
        origin: '李云汉《从容共到清党》第十章第三节（电子书，页码待核，MDL-HZ-001）',
      },
    ],
    sentencesEn: [
      {
        text: 'Following the April 12 purge in Shanghai, localities across Zhejiang responded: the Ningbo General Labor Union was dissolved, the Jiaxing County Party office was wrecked, and conflicts spread to Shaoxing, Xiaoshan, and Yongjia.',
        origin: 'Li Yunhan, ch. 10 §3 (MDL-HZ-001)',
      },
      {
        text: 'On April 27, a Hangzhou rally welcoming Li Liejun passed a circular calling for a campaign against Wuhan and the elimination of Communists, marking the peak of Zhejiang’s purge.',
        origin: 'Li Yunhan, ch. 10 §3 (MDL-HZ-001)',
      },
    ],
    relatedMaterials: [
      { archiveId: 'MDL-HZ-001', slugKey: 'li-yunhan-qingdang-hangzhou' },
    ],
  },
  {
    "track": "hangzhou",
    "yearLabelZh": "1927",
    "yearLabelEn": "1927",
    "dateZh": "4月14日—28日",
    "dateEn": "Apr. 14–28, 1927",
    "titleZh": "清党人员接办浙江党政，接收省党部与杭州《民国日报》",
    "titleEn": "Purge Leadership Takes Over Zhejiang Party, Government & Press",
    "locationZh": "杭州",
    "locationEn": "Hangzhou",
    "sentencesZh": [
      {
        "text": "4月14日邵元冲等抵杭，以政治会议浙江分会名义接办党政，褚辅成与沈钧儒被看守于行营，4月16日接收浙江省党部。",
        "origin": "《邵元冲日记》（上海人民出版社1990年版），第317—318页（MDL-HZ-002）"
      },
      {
        "text": "4月22日接洽接收杭州《民国日报》并派定总编辑与总经理，4月28日政治分会公推邵元冲任杭州市长。",
        "origin": "《邵元冲日记》（上海人民出版社1990年版），第320—321页（MDL-HZ-002）"
      }
    ],
    "sentencesEn": [
      {
        "text": "Shao Yuanchong and others reached Hangzhou on April 14 to take over provincial party and government affairs (with Chu Fucheng and Shen Junru held under guard at the field headquarters), and took over the provincial party headquarters on April 16.",
        "origin": "Shao Yuanchong Diary (Shanghai People’s Publishing House, 1990), pp. 317–318 (MDL-HZ-002)"
      },
      {
        "text": "On April 22 the takeover of the Hangzhou Minguo Ribao was arranged with new editorial leadership, and on April 28 the political sub-council put forward Shao as mayor of Hangzhou.",
        "origin": "Shao Yuanchong Diary (Shanghai People’s Publishing House, 1990), pp. 320–321 (MDL-HZ-002)"
      }
    ],
    "relatedMaterials": [{ "archiveId": "MDL-HZ-002", "slugKey": "shao-yuanchong-diary-hangzhou-1927" }]
  },
  {
    track: 'hangzhou',
    yearLabelZh: '1927',
    yearLabelEn: '1927',
    dateZh: '5月17日',
    dateEn: 'May 17, 1927',
    titleZh: '杭州市政厅成立，清党波及办事人员',
    titleEn: 'Hangzhou Municipal Office Inaugurated',
    locationZh: '杭州省署大礼堂',
    locationEn: 'Provincial hall, Hangzhou',
    sentencesZh: [
      {
        text: '邵元冲在省署大礼堂宣誓就职，蔡元培授印，各界代表约二百人到场。',
        origin: '《邵元冲日记》（1927年5月17日），上海人民出版社1990年版，第326页',
      },
      {
        text: '同日，葛武棨、郑炳庚因“共产嫌疑”被逮捕，定次日解往南京。',
        origin: '《邵元冲日记》（1927年5月17日），上海人民出版社1990年版，第326页',
      },
    ],
    sentencesEn: [
      {
        text: 'Shao Yuanchong was sworn in at the provincial hall; Cai Yuanpei handed over the seal before some two hundred representatives.',
        origin: 'Shao Yuanchong Diary (1927年5月17日), Shanghai People’s Press 1990, p. 326',
      },
      {
        text: 'The same day Ge Wuqi and Zheng Binggeng were arrested as suspected Communists, to be sent to Nanjing the next day.',
        origin: 'Shao Yuanchong Diary (1927年5月17日), Shanghai People’s Press 1990, p. 326',
      },
    ],
    relatedMaterials: [
      { archiveId: 'MDL-HZ-002', slugKey: 'shao-yuanchong-diary-hangzhou-1927' },
    ],
  },
  {
    track: 'hangzhou',
    yearLabelZh: '1927',
    yearLabelEn: '1927',
    dateZh: '6月',
    dateEn: 'June 1927',
    titleZh: '中共浙江省委成立',
    titleEn: 'CCP Zhejiang Provincial Committee',
    locationZh: '杭州',
    locationEn: 'Hangzhou',
    sentencesZh: [
      {
        text: '中共浙江省委在杭州地委基础上成立，庄文恭任书记。',
        origin: '杭州网《中国共产党杭州百年大事记》（2022-07-02）',
        originUrl: 'https://hznews.hangzhou.com.cn/chengshi/content/2022-07/02/content_8296541.htm',
      },
      {
        text: '此后至年底，杭州党组织在白色恐怖下屡遭破坏、屡次重建。',
        origin: '杭州网《中国共产党杭州百年大事记》（2022-07-02）',
        originUrl: 'https://hznews.hangzhou.com.cn/chengshi/content/2022-07/02/content_8296541.htm',
      },
    ],
    sentencesEn: [
      {
        text: 'The CCP Zhejiang Provincial Committee was formed from the Hangzhou committee, with Zhuang Wengong as secretary.',
        origin: '“Centenary Chronology of the CPC in Hangzhou” (Hangzhou News, July 2, 2022)',
        originUrl: 'https://hznews.hangzhou.com.cn/chengshi/content/2022-07/02/content_8296541.htm',
      },
      {
        text: 'For the rest of the year the Hangzhou organizations were repeatedly destroyed and rebuilt.',
        origin: '“Centenary Chronology of the CPC in Hangzhou” (Hangzhou News, July 2, 2022)',
        originUrl: 'https://hznews.hangzhou.com.cn/chengshi/content/2022-07/02/content_8296541.htm',
      },
    ],
    relatedMaterials: [],
  },
  {
    track: 'ma',
    yearLabelZh: '1927',
    yearLabelEn: '1927',
    dateZh: '6月',
    dateEn: 'June 1927',
    titleZh: '任中共浙江省委农民部秘书',
    titleEn: 'Appointed Secretary of CCP Zhejiang Provincial Committee Peasant Department',
    locationZh: '浙江 · 杭县',
    locationEn: 'Zhejiang · Hang County',
    sentencesZh: [
      {
        text: '中共浙江省委组织成立后，任农民部秘书，并担任杭县农民运动，组织了几千名农民及许多党的支部。',
        origin: '卓兰芳〈悼马东林同志〉（1928年2月25日），第29—30页（MDL-BIO-001）',
      },
    ],
    sentencesEn: [
      {
        text: 'When the CCP Zhejiang Provincial Committee was formed in June, he became secretary of its Peasant Department while leading the Hang County peasant movement, organizing thousands of peasants and building many Party branches.',
        origin: 'Zhuo Lanfang, “Mourning Comrade Ma Donglin” (Feb. 25, 1928), pp. 29–30 (MDL-BIO-001)',
      },
    ],
    relatedMaterials: [
      { archiveId: 'MDL-BIO-001', slugKey: '1928-02-25-lanfang-mourning-ma-donglin' },
    ],
  },
  {
    track: 'ma',
    yearLabelZh: '1927',
    yearLabelEn: '1927',
    dateZh: '6月',
    dateEn: 'June 1927',
    titleZh: '主持成立鸭兰村党支部',
    titleEn: 'Founding the Yalan Village Party Branch',
    locationZh: '崇贤鸭兰村',
    locationEn: 'Yalan village, Chongxian',
    sentencesZh: [
      {
        text: '1927年“四一二”政变后，到鸭兰村与马国华一起发展党员，先后介绍马九成等10人入党。',
        origin: '展板“中共鸭兰村支部成立”（照片见 MDL-MEM-001；展陈单位未显示）',
      },
      {
        text: '1927年6月在马九成家主持召开党员会议，宣布成立中共鸭兰村支部，马国华任书记；展板称这是杭州市第一个村支部。',
        origin: '展板“中共鸭兰村支部成立”（照片见 MDL-MEM-001；展陈单位未显示）；中共杭州市委党史研究室复函（2022年1月25日，MDL-DOC-011）',
      },
    ],
    sentencesEn: [
      {
        text: 'After the April 1927 purge, at Yalan he and Ma Guohua recruited members, bringing Ma Jiucheng and others, ten in all, into the Party.',
        origin: 'Exhibition panel on the Yalan village branch (photograph in MDL-MEM-001; venue not shown)',
      },
      {
        text: 'In June 1927 he chaired a members’ meeting at Ma Jiucheng’s home that founded the Yalan village branch, with Ma Guohua as secretary; the panel calls it Hangzhou’s first village branch.',
        origin: 'Exhibition panel on the Yalan village branch (photograph in MDL-MEM-001; venue not shown); Reply of the CCP Hangzhou Municipal Committee Party History Research Office (Jan. 25, 2022; MDL-DOC-011)',
      },
    ],
    relatedMaterials: [
      { archiveId: 'MDL-MEM-001', slugKey: 'family-memory-ma-ping' },
      { archiveId: 'MDL-DOC-011', slugKey: '2022-yalan-branch-reply' },
    ],
  },
  {
    track: 'hangzhou',
    yearLabelZh: '1927',
    yearLabelEn: '1927',
    dateZh: '7月6日',
    dateEn: 'July 6, 1927',
    titleZh: '蒋介石电令撤换公安局长章烈',
    titleEn: 'Police Chief Zhang Lie Removed',
    locationZh: '杭州',
    locationEn: 'Hangzhou',
    sentencesZh: [
      {
        text: '邵元冲得蒋介石来电，章烈的杭州公安局长已免职，改派杭毅接任。',
        origin: '《邵元冲日记》（1927年7月6日），上海人民出版社1990年版，第341页',
      },
      {
        text: '但1928年1月28日《民国日报》仍称“市公安局长章烈”，章烈是否复任待考。',
        origin: '本馆据《邵元冲日记》与 MDL-DOC-004 比勘',
      },
    ],
    sentencesEn: [
      {
        text: 'Shao received Chiang Kai-shek’s telegram that Zhang Lie had been removed as Hangzhou police chief and Hang Yi appointed.',
        origin: 'Shao Yuanchong Diary (1927年7月6日), Shanghai People’s Press 1990, p. 341',
      },
      {
        text: 'Yet Minguo Ribao of January 28, 1928 still calls Zhang Lie the city police director; whether he returned to the post is unresolved.',
        origin: 'Diary compared with MDL-DOC-004',
      },
    ],
    relatedMaterials: [
      { archiveId: 'MDL-HZ-002', slugKey: 'shao-yuanchong-diary-hangzhou-1927' },
      { archiveId: 'MDL-DOC-004', slugKey: '1928-01-28-minguo-ribao-arrest-report' },
    ],
  },
  {
    track: 'hangzhou',
    yearLabelZh: '1927',
    yearLabelEn: '1927',
    dateZh: '8月13日—15日',
    dateEn: 'Aug. 13–15, 1927',
    titleZh: '石天柱被捕；蒋介石下野震动省政',
    titleEn: 'Shi Tianzhu Arrested; Chiang’s Resignation',
    locationZh: '杭州',
    locationEn: 'Hangzhou',
    sentencesZh: [
      {
        text: '8月13日邵元冲得报石天柱已被捕，称其为共产党驻浙首领。',
        origin: '《邵元冲日记》（1927年8月13日），上海人民出版社1990年版，第351页',
      },
      {
        text: '14日夜传来蒋介石辞职消息，马叙伦宣布辞职，省政府委员相约暂行维持。',
        origin: '《邵元冲日记》（1927年8月14日），上海人民出版社1990年版，第351页',
      },
      {
        text: '15日省政府委员会商议维持治安。',
        origin: '《邵元冲日记》（1927年8月15日），上海人民出版社1990年版，第351页',
      },
    ],
    sentencesEn: [
      {
        text: 'On August 13 Shao was told that Shi Tianzhu, described as the Communist leader in Zhejiang, had been arrested.',
        origin: 'Shao Yuanchong Diary (1927年8月13日), Shanghai People’s Press 1990, p. 351',
      },
      {
        text: 'On the night of the 14th came news of Chiang’s resignation; Ma Xulun announced his own, and the remaining provincial committee agreed to hold on.',
        origin: 'Shao Yuanchong Diary (1927年8月14日), Shanghai People’s Press 1990, p. 351',
      },
      {
        text: 'On the 15th the provincial committee met on keeping order.',
        origin: 'Shao Yuanchong Diary (1927年8月15日), Shanghai People’s Press 1990, p. 351',
      },
    ],
    relatedMaterials: [
      { archiveId: 'MDL-HZ-002', slugKey: 'shao-yuanchong-diary-hangzhou-1927' },
    ],
  },
  {
    track: 'hangzhou',
    yearLabelZh: '1927',
    yearLabelEn: '1927',
    dateZh: '9月29日',
    dateEn: 'Sept. 29, 1927',
    titleZh: '省委书记张秋人在三潭印月被捕',
    titleEn: 'Provincial Secretary Zhang Qiuren Arrested',
    locationZh: '西湖三潭印月',
    locationEn: 'Three Pools Mirroring the Moon, West Lake',
    sentencesZh: [
      {
        text: '9月28日张秋人被选为中共浙江省委书记，次日即在杭州被捕。',
        origin: '浙江省历任省委书记（浙江党史和文献网）',
        originUrl: 'https://www.zjds.org.cn/dsgl/37176.jhtml',
      },
      {
        text: '他于上午在三潭印月被认出而被捕。',
        origin: '〈土地革命战争时期为什么在2年内先后换了10位中共浙江省委书记〉（台州史志网，2017-12-08）',
        originUrl: 'http://tzsz.zjtz.gov.cn/art/2017/12/8/art_1229142704_54202914.html',
      },
    ],
    sentencesEn: [
      {
        text: 'Zhang Qiuren was chosen provincial secretary on September 28 and arrested in Hangzhou the next day.',
        origin: 'Successive secretaries of the Zhejiang committee (Zhejiang Party History site)',
        originUrl: 'https://www.zjds.org.cn/dsgl/37176.jhtml',
      },
      {
        text: 'He was recognized and seized that morning at the Three Pools on West Lake.',
        origin: 'Taizhou local-history site article on the succession of Zhejiang secretaries (Dec. 8, 2017)',
        originUrl: 'http://tzsz.zjtz.gov.cn/art/2017/12/8/art_1229142704_54202914.html',
      },
    ],
    relatedMaterials: [],
  },
  {
    track: 'ma',
    yearLabelZh: '1927',
    yearLabelEn: '1927',
    dateZh: '9月—10月',
    dateEn: 'Sept.–Oct. 1927',
    titleZh: '任杭县县委委员，建立西镇区委',
    titleEn: 'Hang County Committee & Xizhen District Committee',
    locationZh: '杭县西镇',
    locationEn: 'Xizhen, Hang County',
    sentencesZh: [
      {
        text: '9月中共杭县县委建立，马东林任县委委员，与马国华一起建立王家庄、林家兜、行宫塘三个党支部。',
        origin: '展板“杭县党组织的发展壮大”（照片见 MDL-MEM-001；展陈单位未显示）',
      },
      {
        text: '10月与省委组织部主任王家谟在林家兜主持党员大会，成立中共西镇区委，马国华任书记，辖4个党支部、党员46名。',
        origin: '展板“杭县党组织的发展壮大”（照片见 MDL-MEM-001；展陈单位未显示）',
      },
    ],
    sentencesEn: [
      {
        text: 'The CCP Hang County Committee was formed in September; as a member he and Ma Guohua set up branches at Wangjiazhuang, Linjiadou and Xinggongtang.',
        origin: 'Exhibition panel on the Hang County Party organization (photograph in MDL-MEM-001; venue not shown)',
      },
      {
        text: 'In October, with provincial organization head Wang Jiamo, he held a members’ meeting at Linjiadou that formed the Xizhen District Committee under Ma Guohua, with four branches and 46 members.',
        origin: 'Exhibition panel on the Hang County Party organization (photograph in MDL-MEM-001; venue not shown)',
      },
    ],
    relatedMaterials: [
      { archiveId: 'MDL-MEM-001', slugKey: 'family-memory-ma-ping' },
    ],
  },
  {
    track: 'ma',
    yearLabelZh: '1927',
    yearLabelEn: '1927',
    dateZh: '10月以后',
    dateEn: 'After Oct. 1927',
    titleZh: '任省委候补委员并赴湖州工作',
    titleEn: 'Alternate Provincial Committee Member & Work in Huzhou',
    locationZh: '浙江 · 湖州',
    locationEn: 'Zhejiang · Huzhou',
    sentencesZh: [
      {
        text: '10月以后中共浙江省委改组，任候补委员，曾一度派往湖州负责工作。',
        origin: '卓兰芳〈悼马东林同志〉（1928年2月25日），第29—30页（MDL-BIO-001）',
      },
    ],
    sentencesEn: [
      {
        text: 'After the Zhejiang Provincial Committee was reorganized in October, he became an alternate member and was sent to take charge of work in Huzhou.',
        origin: 'Zhuo Lanfang, “Mourning Comrade Ma Donglin” (Feb. 25, 1928), pp. 29–30 (MDL-BIO-001)',
      },
    ],
    relatedMaterials: [
      { archiveId: 'MDL-BIO-001', slugKey: '1928-02-25-lanfang-mourning-ma-donglin' },
    ],
  },
  {
    track: 'hangzhou',
    yearLabelZh: '1927',
    yearLabelEn: '1927',
    dateZh: '11月',
    dateEn: 'Nov. 1927',
    titleZh: '省委机关遭破获，王家谟在温州遇害',
    titleEn: 'Provincial Office Raided; Wang Jiamo Executed',
    locationZh: '杭州 · 温州',
    locationEn: 'Hangzhou · Wenzhou',
    sentencesZh: [
      {
        text: '11月上旬，中共浙江省委在杭州的机关被破获，浙东暴动计划和领导人员名单被搜走。',
        origin: '〈王家谟：“建设苏维埃政府的努力者”〉（中共温州市委党史研究室）',
        originUrl: 'https://movement.gzstv.com/news/detail/A38r9/',
      },
      {
        text: '王家谟11月12日在温州被捕，18日遇害。',
        origin: '〈王家谟烈士手稿〉（象山县档案馆，浙江新闻，2021-06-02）',
        originUrl: 'https://zjnews.zjol.com.cn/ztjj/gjdar2021/bnbd/202106/t20210601_22614702.shtml',
      },
    ],
    sentencesEn: [
      {
        text: 'In early November the provincial committee’s office in Hangzhou was raided and the uprising plan and list of leaders seized.',
        origin: '“Wang Jiamo” (Wenzhou Party History Office)',
        originUrl: 'https://movement.gzstv.com/news/detail/A38r9/',
      },
      {
        text: 'Wang Jiamo was arrested in Wenzhou on November 12 and killed on the 18th.',
        origin: '“Manuscripts of martyr Wang Jiamo” (Xiangshan County Archives, Zhejiang News, 2021)',
        originUrl: 'https://zjnews.zjol.com.cn/ztjj/gjdar2021/bnbd/202106/t20210601_22614702.shtml',
      },
    ],
    relatedMaterials: [],
  },
  {
    track: 'ma',
    yearLabelZh: '1927',
    yearLabelEn: '1927',
    dateZh: '冬',
    dateEn: 'Winter 1927',
    titleZh: '指挥“打狗队”',
    titleEn: 'Commanding an Armed Squad',
    locationZh: '杭州',
    locationEn: 'Hangzhou',
    sentencesZh: [
      {
        text: '据家族演讲稿，贝介夫组织“红色恐怖团”时，交给马东林组建“打狗队”的任务；贝介夫遇难后，省委军事部指示打狗队消灭浙江省特种刑庭庭长钱西樵，由马东林指挥。',
        origin: '马平《我的爷爷马东林》演讲稿（2026年1月23日，MDL-MEM-001）',
      },
      {
        text: '稿中记马东林率队守候，向乘黄包车经过的钱西樵连发数枪，子弹打穿车靠背而未击中，此后他被悬赏缉拿。',
        origin: '马平《我的爷爷马东林》演讲稿（2026年1月23日，MDL-MEM-001）',
      },
    ],
    sentencesEn: [
      {
        text: 'According to the family speech, when Bei Jiefu organized the “Red Terror Corps” he asked Ma Donglin to form an armed squad; after Bei’s death the provincial military department ordered it to kill Qian Xiqiao, head of the Zhejiang Special Criminal Court, under Ma’s command.',
        origin: 'Ma Ping, “My Grandfather Ma Donglin,” speech text (Jan. 23, 2026; MDL-MEM-001)',
      },
      {
        text: 'The speech says Ma lay in wait and fired several shots at Qian as he passed in a rickshaw; the bullets pierced the seat back but missed him, and a reward was then offered for Ma’s capture.',
        origin: 'Ma Ping, “My Grandfather Ma Donglin,” speech text (Jan. 23, 2026; MDL-MEM-001)',
      },
    ],
    relatedMaterials: [
      { archiveId: 'MDL-MEM-001', slugKey: 'family-memory-ma-ping' },
    ],
  },
  {
    track: 'hangzhou',
    yearLabelZh: '1928',
    yearLabelEn: '1928',
    dateZh: '1月起',
    dateEn: 'From Jan. 1928',
    titleZh: '西镇等地农民武装暴动',
    titleEn: 'Armed Peasant Risings',
    locationZh: '余杭西镇等地',
    locationEn: 'Xizhen, Yuhang and elsewhere',
    sentencesZh: [
      {
        text: '自1928年1月至次年10月，建德、萧山、富阳、淳安、桐庐毕浦和余杭西镇等地先后爆发农民武装暴动。',
        origin: '杭州网《中国共产党杭州百年大事记》（2022-07-02）',
        originUrl: 'https://hznews.hangzhou.com.cn/chengshi/content/2022-07/02/content_8296541.htm',
      },
    ],
    sentencesEn: [
      {
        text: 'From January 1928 to October 1929 armed peasant risings broke out at Jiande, Xiaoshan, Fuyang, Chun’an, Tonglu and Yuhang’s Xizhen, among other places.',
        origin: '“Centenary Chronology of the CPC in Hangzhou” (Hangzhou News, July 2, 2022)',
        originUrl: 'https://hznews.hangzhou.com.cn/chengshi/content/2022-07/02/content_8296541.htm',
      },
    ],
    relatedMaterials: [],
  },
  {
    track: 'ma',
    yearLabelZh: '1928',
    yearLabelEn: '1928',
    dateZh: '1月20日—1月27日前后',
    dateEn: 'Jan. 20 – c. Jan. 27, 1928',
    titleZh: '回杭被捕并解送特种刑庭',
    titleEn: 'Arrested at Home in Hangzhou & Transferred to Special Criminal Court',
    locationZh: '杭州西湖岳坟',
    locationEn: 'Yuefen, West Lake, Hangzhou',
    sentencesZh: [
      {
        text: '1928年1月自湖州回杭，于旧历丁卯年腊月廿八（公历1月20日）晚上（原文「抵家之一日晚上」含义尚存两解）因告密与妻子、两名雇工及一名友人同时被捕；未供出任何同志姓名与党的机关。',
        origin: '卓兰芳〈悼马东林同志〉（1928年2月25日），第29—30页（MDL-BIO-001）',
      },
      {
        text: '《时报》1月27日报道，二十日下午公安局派探员十名到岳坟，捕获马东林等三人，解送特种刑庭；日期与悼文相合，时辰和人数不同。',
        origin: '《时报》1928年1月27日第一张第二版〈西湖岳坟马东林等被捕〉（MDL-DOC-009）；本馆据 MDL-BIO-001 比勘',
      },
      {
        text: '1月28日《民国日报》报道称，公安局长章烈据报西湖岳坟马东林家设有共党秘密机关，派队缉拿到局，“昨”（约1月27日）已解送特种刑庭讯办。',
        origin: '《民国日报》1928年1月28日第二张第三版〈杭州短简〉（MDL-DOC-004）',
      },
      {
        text: '家族演讲稿记，马东林与妻子、当时两岁的儿子马烈诚以及警卫员汤元炳一起被捕；汤元炳在陆军监狱关押五年，后曾任浙江省副省长。',
        origin: '马平《我的爷爷马东林》演讲稿（2026年1月23日，MDL-MEM-001）',
      },
      {
        text: '卓兰芳悼文记同时被捕者为其妻、两名雇工和一名友人，两说人员不尽相同。',
        origin: '本馆据 MDL-BIO-001 与 MDL-MEM-001 比勘',
      },
    ],
    sentencesEn: [
      {
        text: 'Returning from Huzhou in January 1928, he was informed on and arrested at home on the evening of the 28th day of the 12th lunar month (January 20, 1928) along with his wife, two hired hands, and a friend; he revealed no comrades’ names or Party offices.',
        origin: 'Zhuo Lanfang, “Mourning Comrade Ma Donglin” (Feb. 25, 1928), pp. 29–30 (MDL-BIO-001)',
      },
      {
        text: 'Shibao reported on January 27 that on the afternoon of the 20th ten detectives were sent to Yuefen and seized Ma Donglin and two others, who were passed to the Special Criminal Court; the date agrees with the essay, the hour and number do not.',
        origin: 'Shibao, Jan. 27, 1928, Sheet 1, p. 2, “Ma Donglin and Others of Yuefen, West Lake, Arrested” (MDL-DOC-009); compared with MDL-BIO-001',
      },
      {
        text: 'Minguo Ribao reported on January 28 that Public Security Director Zhang Lie raided Ma Donglin’s home at Yuefen, West Lake, and transferred the case to the Special Criminal Court “yesterday” (c. January 27).',
        origin: 'Minguo Ribao, January 28, 1928, Sheet 2, p. 3, “Hangzhou Briefs” (MDL-DOC-004)',
      },
      {
        text: 'The family speech says Ma was arrested with his wife, his two-year-old son Ma Liecheng and his guard Tang Yuanbing, who was held five years in the Army Prison and later served as vice-governor of Zhejiang.',
        origin: 'Ma Ping, “My Grandfather Ma Donglin,” speech text (Jan. 23, 2026; MDL-MEM-001)',
      },
      {
        text: 'The 1928 essay instead names his wife, two hired hands and a friend; the two lists differ.',
        origin: 'MDL-BIO-001 compared with MDL-MEM-001',
      },
    ],
    relatedMaterials: [
      { archiveId: 'MDL-MEM-001', slugKey: 'family-memory-ma-ping' },
      { archiveId: 'MDL-BIO-001', slugKey: '1928-02-25-lanfang-mourning-ma-donglin' },
      { archiveId: 'MDL-DOC-009', slugKey: '1928-01-27-shibao-arrest-report' },
      { archiveId: 'MDL-DOC-004', slugKey: '1928-01-28-minguo-ribao-arrest-report' },
    ],
  },
  {
    track: 'ma',
    yearLabelZh: '1928',
    yearLabelEn: '1928',
    dateZh: '2月8日',
    dateEn: 'Feb. 8, 1928',
    titleZh: '慷慨就义',
    titleEn: 'Execution',
    locationZh: '杭州 · 浙江陆军监狱',
    locationEn: 'Zhejiang Army Prison, Hangzhou',
    sentencesZh: [
      {
        text: '1928年2月8日（悼文误作“去年二月八日”，本馆据署期考订），与张秋人、门启冲（即赵晋先）、沈芝田（即沈士莲）、叶天底同被国民党政府枪决，就刑时高呼“共产党万岁”。',
        origin: '卓兰芳〈悼马东林同志〉（1928年2月25日），第29—30页（MDL-BIO-001）',
      },      {
        text: '刑场见于1983年墓碑碑文，悼文未记。',
        origin: '杭州南山烈士陵园马东林墓碑背面〈马东林烈士简历〉（杭州市人民政府1983年6月，MDL-SITE-002）',
      },
      {
        text: '《时报》2月10日报道，五人经省政府委员会议议决照准，当日下午在陆军监狱被枪决。',
        origin: '《时报》1928年2月10日第一张第二版〈浙省鎗决共党五名〉（MDL-DOC-008）',
      },
      {
        text: '《申报》同日刊出同一份布告，记布告于2月9日宣布，并称马东林“曾經通緝在逃”。',
        origin: '《申报》1928年2月10日第9版〈浙省又枪毙共党五名〉（MDL-DOC-010）',
      },

    ],
    sentencesEn: [
      {
        text: 'On February 8, 1928 (the essay reads “last year, February 8,” corrected from its February 25, 1928 date), the Kuomintang government executed Ma Donglin alongside Zhang Qiuren, Men Qichong (Zhao Jinxian), Shen Zhitian (Shen Shilian), and Ye Tiandi.',
        origin: 'Zhuo Lanfang, “Mourning Comrade Ma Donglin” (Feb. 25, 1928), pp. 29–30 (MDL-BIO-001)',
      },      {
        text: 'The execution site comes from the 1983 stele; the essay does not give it.',
        origin: '“Life of Martyr Ma Donglin,” tomb stele, Nanshan Martyrs’ Cemetery (Hangzhou Municipal People’s Government, June 1983; MDL-SITE-002)',
      },
      {
        text: 'Shibao reported on February 10 that the provincial government committee approved the executions and the five were shot at the Army Prison that afternoon.',
        origin: 'Shibao, Feb. 10, 1928, Sheet 1, p. 2, “Five Communists Shot in Zhejiang” (MDL-DOC-008)',
      },
      {
        text: 'Shenbao printed the same notice that day, says it was announced on February 9, and describes Ma as having been “wanted and at large.”',
        origin: 'Shenbao, Feb. 10, 1928, p. 9, “Five More Communists Shot in Zhejiang” (MDL-DOC-010)',
      },

    ],
    relatedMaterials: [
      { archiveId: 'MDL-DOC-008', slugKey: '1928-02-10-shibao-execution-report' },
      { archiveId: 'MDL-DOC-010', slugKey: '1928-02-10-shenbao-execution-report' },
      { archiveId: 'MDL-SITE-002', slugKey: 'nanshan-martyrs-cemetery-stele' },
      { archiveId: 'MDL-BIO-001', slugKey: '1928-02-25-lanfang-mourning-ma-donglin' },
    ],
  },
  {
    track: 'ma',
    yearLabelZh: '1951',
    yearLabelEn: '1951',
    dateZh: '4月19日',
    dateEn: 'Apr. 19, 1951',
    titleZh: '华东军区颁发烈士家属证明书',
    titleEn: 'Martyr’s Family Certificate',
    locationZh: '华东军区',
    locationEn: 'East China Military Region',
    sentencesZh: [
      {
        text: '中国人民解放军华东军区向马东林之子马烈诚颁发革命烈士家属证明书。',
        origin: '《华东军区革命烈士家属证明书》烈字第107号（MDL-DOC-006）；父子关系据马氏家族成员口述',
      },
    ],
    sentencesEn: [
      {
        text: 'The PLA East China Military Region issued a martyr’s family certificate to his son, Ma Liecheng.',
        origin: 'PLA East China Military Region martyr’s family certificate no. 107 (MDL-DOC-006); relationship from the family’s account',
      },
    ],
    relatedMaterials: [
      { archiveId: 'MDL-DOC-006', slugKey: '1951-04-19-martyr-family-certificate' },
    ],
  },
  {
    track: 'ma',
    yearLabelZh: '1982',
    yearLabelEn: '1982',
    dateZh: '年内',
    dateEn: 'During 1982',
    titleZh: '墓地迁往南山烈士陵园',
    titleEn: 'Grave Moved to Nanshan Martyrs’ Cemetery',
    locationZh: '杭州 · 东山弄至南山',
    locationEn: 'Dongshan Lane to Nanshan, Hangzhou',
    sentencesZh: [
      {
        text: '马东林墓原在东山弄，1982年民政部门通知办理迁墓至杭州南山烈士陵园。',
        origin: '马平《我的爷爷马东林》演讲稿（2026年1月23日，MDL-MEM-001）；所引《杭州日报》2009年4月21日丁云川文本馆尚未查阅',
      },
    ],
    sentencesEn: [
      {
        text: 'His grave was originally at Dongshan Lane; in 1982 the civil affairs department gave notice for it to be moved to Nanshan Martyrs’ Cemetery in Hangzhou.',
        origin: 'Ma Ping, “My Grandfather Ma Donglin,” speech text (Jan. 23, 2026; MDL-MEM-001); the Hangzhou Daily article by Ding Yunchuan (Apr. 21, 2009) it cites has not been consulted',
      },
    ],
    relatedMaterials: [
      { archiveId: 'MDL-MEM-001', slugKey: 'family-memory-ma-ping' },
    ],
  },
  {
    track: 'ma',
    yearLabelZh: '1983',
    yearLabelEn: '1983',
    dateZh: '2月、6月',
    dateEn: 'Feb. & June 1983',
    titleZh: '革命烈士证明书与墓碑简历',
    titleEn: 'Martyr Certificate & Tomb Stele',
    locationZh: '杭州 · 南山烈士陵园',
    locationEn: 'Nanshan Martyrs’ Cemetery, Hangzhou',
    sentencesZh: [
      {
        text: '2月，民政部颁发《革命烈士证明书》。',
        origin: '民政部《革命烈士证明书》（1983年，MDL-DOC-007）',
      },
      {
        text: '6月，杭州市人民政府署款的〈马东林烈士简历〉刻于墓碑背面。',
        origin: '南山烈士陵园墓碑背面〈马东林烈士简历〉（1983年6月，MDL-SITE-002）',
      },
    ],
    sentencesEn: [
      {
        text: 'In February the Ministry of Civil Affairs issued a certificate of revolutionary martyr.',
        origin: 'Ministry of Civil Affairs certificate of revolutionary martyr (1983; MDL-DOC-007)',
      },
      {
        text: 'In June a short life signed by the Hangzhou Municipal People’s Government was inscribed on the back of the tomb stele.',
        origin: 'Tomb stele, Nanshan Martyrs’ Cemetery (June 1983; MDL-SITE-002)',
      },
    ],
    relatedMaterials: [
      { archiveId: 'MDL-DOC-007', slugKey: '1983-martyr-certificate' },
      { archiveId: 'MDL-SITE-002', slugKey: 'nanshan-martyrs-cemetery-stele' },
    ],
  },
  {
    track: 'ma',
    yearLabelZh: '2014',
    yearLabelEn: '2014',
    dateZh: '9月2日',
    dateEn: 'Sept. 2, 2014',
    titleZh: '民政部颁发《烈士证明书》',
    titleEn: 'Martyr Certificate Reissued',
    locationZh: '杭州',
    locationEn: 'Hangzhou',
    sentencesZh: [
      {
        text: '民政部颁发《烈士证明书》，登记栏记执证人马烈诚，称谓“儿子”。',
        origin: '民政部《烈士证明书》（2014年9月2日，照片见 MDL-MEM-001）',
      },
    ],
    sentencesEn: [
      {
        text: 'The Ministry of Civil Affairs issued a martyr certificate; its register names Ma Liecheng, son, as holder.',
        origin: 'Ministry of Civil Affairs martyr certificate (Sept. 2, 2014; photograph in MDL-MEM-001)',
      },
    ],
    relatedMaterials: [
      { archiveId: 'MDL-MEM-001', slugKey: 'family-memory-ma-ping' },
    ],
  },
];
