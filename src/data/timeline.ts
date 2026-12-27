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
    yearLabelZh: '早年',
    yearLabelEn: 'Early',
    dateZh: '1926年以前',
    dateEn: 'Before 1926',
    titleZh: '出身破产小资产阶级家庭，在家务农',
    titleEn: 'Family Background & Farming',
    locationZh: '杭县',
    locationEn: 'Hang County',
    sentencesZh: [
      {
        text: '马东林出身破产的小资产阶级家庭，父亲早死，少时未受完全的小学教育，在家中自己种田。',
        origin: '卓兰芳〈悼马东林同志〉（1928年2月25日），第29—30页（MDL-BIO-001）',
      },
    ],
    sentencesEn: [
      {
        text: 'Ma Donglin came from a bankrupt petty-bourgeois family; his father died early, he did not finish primary school, and he farmed at home.',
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
        text: '夏超旋即败亡，浙江重为孙传芳部将孟昭月所据并大事搜捕，许、马等离浙，浙江党务复由左派及共产党人主持活动。',
        origin: '李云汉《从容共到清党》第十章第三节（电子书，页码待核，MDL-HZ-001）',
      },
    ],
    sentencesEn: [
      {
        text: 'On October 16, 1926, Zhejiang Governor Xia Chao declared for the revolution and assumed command of the Eighteenth Army after Zhang Renjie sent Xu Baoju and Ma Xulun to liaise with him and organize across the counties.',
        origin: 'Li Yunhan, From Admitting the Communists to the Party Purge, ch. 10 §3 (e-book, pagination pending, MDL-HZ-001)',
      },
      {
        text: 'Xia was swiftly defeated and Zhejiang fell back to Sun Chuanfang’s commander Meng Zhaoyue, forcing Xu and Ma to leave while leftists and Communists resumed Party work.',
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
        text: '3月30日职工联合会游行与总工会纠察队爆发冲突，双方均称对方先启衅并有伤亡；3月31日市民大会游行遭留守主任罗为雄及公安局长章烈所辖军警鸣枪驱散并捕人，杭州总工会发起总同盟罢工并致电武汉国民政府。',
        origin: '《时事新报》1927年4月3日第一张第四版各稿（MDL-DOC-001）；李云汉《从容共到清党》第十章第三节（MDL-HZ-001）',
      },
      {
        text: '经二十二师师长陈继承与省党部、省府、总工会商定复工条件后，报头确息称4月2日杭州全城复业、沪杭客车恢复通行。',
        origin: '《时事新报》1927年4月3日〈杭州昨日已复业〉导语与铁路工会消息（MDL-DOC-001）；李云汉《从容共到清党》第十章第三节（MDL-HZ-001）',
      },
    ],
    sentencesEn: [
      {
        text: 'On March 30, clashes broke out between the marching Workers’ Federation and General Labor Union pickets with casualties reported; on March 31, troops and police under garrison chief Luo Weixiong and Public Security Director Zhang Lie opened fire to disperse the civic demonstration and made arrests, triggering a general strike and a telegram to Wuhan.',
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
        text: '1月28日《民国日报》报道称，公安局长章烈据报西湖岳坟马东林家设有共党秘密机关，派队缉拿到局，“昨”（约1月27日）已解送特种刑庭讯办。',
        origin: '《民国日报》1928年1月28日第二张第三版〈杭州短简〉（MDL-DOC-004）',
      },
    ],
    sentencesEn: [
      {
        text: 'Returning from Huzhou in January 1928, he was informed on and arrested at home on the evening of the 28th day of the 12th lunar month (January 20, 1928) along with his wife, two hired hands, and a friend; he revealed no comrades’ names or Party offices.',
        origin: 'Zhuo Lanfang, “Mourning Comrade Ma Donglin” (Feb. 25, 1928), pp. 29–30 (MDL-BIO-001)',
      },
      {
        text: 'Minguo Ribao reported on January 28 that Public Security Director Zhang Lie raided Ma Donglin’s home at Yuefen, West Lake, and transferred the case to the Special Criminal Court “yesterday” (c. January 27).',
        origin: 'Minguo Ribao, January 28, 1928, Sheet 2, p. 3, “Hangzhou Briefs” (MDL-DOC-004)',
      },
    ],
    relatedMaterials: [
      { archiveId: 'MDL-BIO-001', slugKey: '1928-02-25-lanfang-mourning-ma-donglin' },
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
        text: '刑场据1983年墓碑碑文，悼文未记。',
        origin: '杭州南山烈士陵园马东林墓碑背面〈马东林烈士简历〉（杭州市人民政府1983年6月，MDL-SITE-002）',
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

    ],
    relatedMaterials: [
      { archiveId: 'MDL-SITE-002', slugKey: 'nanshan-martyrs-cemetery-stele' },
      { archiveId: 'MDL-BIO-001', slugKey: '1928-02-25-lanfang-mourning-ma-donglin' },
    ],
  },
];
