import type { CitedText } from '../i18n/ui';

export type WikiStatus = 'wiki' | 'reference' | 'archive-only';

export type PersonGroup =
  | 'subject-martyrs'
  | 'hangzhou-delegation'
  | 'officials-opponents'
  | 'kmt-committee'
  | 'qingdang-list'
  | 'publishers'
  | 'northern-expedition'
  | 'martyr-certificate'
  | 'family-record'
  | 'literature-record'
  | 'source-authors';

export interface PersonArchiveMention {
  archiveId: string;
  slugKey: string;
  noteZh: string;
  noteEn: string;
}

export interface PersonExternalLink {
  labelZh: string;
  labelEn: string;
  url: string;
  kind: 'wikipedia-zh' | 'wikipedia-en' | 'wikisource' | 'reference';
}

export interface PersonRecord {
  slug: string;
  nameZh: string;
  nameEn: string;
  aliasesZh?: string;
  aliasesEn?: string;
  lifespanZh?: string;
  lifespanEn?: string;
  group: PersonGroup;
  wikiStatus: WikiStatus;
  roleInArchiveZh: string;
  roleInArchiveEn: string;
  archiveMentions: PersonArchiveMention[];
  summaryZh: CitedText[];
  summaryEn: CitedText[];
  externalLinks: PersonExternalLink[];
}

export const PERSON_GROUPS: PersonGroup[] = [
  'subject-martyrs',
  'hangzhou-delegation',
  'officials-opponents',
  'kmt-committee',
  'qingdang-list',
  'publishers',
  'northern-expedition',
  'martyr-certificate',
  'family-record',
  'literature-record',
  'source-authors',
];

const QINGDANG_WIKI_URL =
  'https://zh.wikipedia.org/wiki/%E4%B8%AD%E5%9B%BD%E5%9B%BD%E6%B0%91%E5%85%9A%E6%B8%85%E5%85%9A';

const HANGZHOU_CCP_WIKI_URL =
  'https://zh.wikipedia.org/wiki/%E4%B8%AD%E5%9B%BD%E5%85%B1%E4%BA%A7%E5%85%9A%E6%9D%AD%E5%B7%9E%E5%B8%82%E5%A7%94%E5%91%98%E4%BC%9A';

const M_BIO_001 = '1928-02-25-lanfang-mourning-ma-donglin';
const M_DOC_001 = '1927-04-03-shishi-xinbao-shanghai-trip';
const M_DOC_002 = '1929-04-12-huabei-ribao-qingdang-list';
const M_HZ_001 = 'li-yunhan-qingdang-hangzhou';
const M_DOC_003 = '1927-04-02-shishi-xinbao-delegation-arrival';

const QINGDANG_EVENT_LINK: PersonExternalLink = {
  labelZh: '维基百科：中国国民党清党（事件背景）',
  labelEn: 'Wikipedia (ZH): Kuomintang Purge (event context)',
  url: QINGDANG_WIKI_URL,
  kind: 'reference',
};

export const PEOPLE: PersonRecord[] = [
  // =========================================================================
  // Group 1: Subject, Author & Co-Martyrs (subject-martyrs) — 6 people
  // =========================================================================
  {
    slug: 'ma-donglin',
    nameZh: '马东林',
    nameEn: 'Ma Donglin',
    lifespanZh: '1906年—1928年2月8日',
    lifespanEn: '1906 – Feb. 8, 1928',
    aliasesZh: '原报繁体：馬東林；网传党史资料作字旭初、曾用名施仁',
    aliasesEn: 'Traditional: 馬東林; secondary sources note courtesy name Xuchu, alias Shi Ren',
    group: 'subject-martyrs',
    wikiStatus: 'reference',
    roleInArchiveZh: '本馆纪念主体 · 杭县农民协会代表、中共浙江省委农运干部',
    roleInArchiveEn: 'Archive subject · Hang County Peasant Association delegate & CCP Zhejiang peasant-movement organizer',
    archiveMentions: [
      {"archiveId":"MDL-DOC-008","slugKey":"1928-02-10-shibao-execution-report","noteZh":"《时报》报道其于2月8日在陆军监狱被枪决，并录特种刑庭所列罪状。","noteEn":"Shibao reports Ma’s execution at the Army Prison on February 8 and prints the court’s charges."},
      {"archiveId":"MDL-DOC-009","slugKey":"1928-01-27-shibao-arrest-report","noteZh":"《时报》报道其于1月20日下午在西湖岳坟被捕，同时被捕共三人。","noteEn":"Shibao reports that Ma was seized at Yuefen, West Lake, on the afternoon of January 20, one of three arrested."},
      {"archiveId":"MDL-DOC-010","slugKey":"1928-02-10-shenbao-execution-report","noteZh":"《申报》报道其被枪决，所录布告称其曾经通缉在逃。","noteEn":"Shenbao reports the execution; the notice it prints says Ma had been wanted and at large."},
      {
        archiveId: 'MDL-HZ-001',
        slugKey: M_HZ_001,
        noteZh: '列名于国民政府通缉名单。',
        noteEn: 'Named on the National Government’s wanted list.',
      },
      {
        archiveId: 'MDL-BIO-001',
        slugKey: M_BIO_001,
        noteZh: '悼文主角：记其家境、自学、农运组织、1928年1月20日被捕及2月8日就义。',
        noteEn: 'Subject of the essay: family background, self-education, peasant organizing, arrest on Jan. 20, 1928, and execution on Feb. 8.',
      },
      {
        archiveId: 'MDL-DOC-003',
        slugKey: M_DOC_003,
        noteZh: '1927年4月1日杭州代表七人赴上海总司令部请愿，报道列名「馬東林」。',
        noteEn: 'Listed as 馬東林 among the Hangzhou delegates visiting General Headquarters in Shanghai on April 1, 1927.',
      },
      {
        archiveId: 'MDL-DOC-001',
        slugKey: M_DOC_001,
        noteZh: '1927年4月2日赴沪报告并联署〈代表上总司令文〉，署名「杭縣農民協會馬東林」。',
        noteEn: 'Co-signed the April 1927 petition to Commander-in-Chief Chiang as “Hang County Peasant Association, Ma Donglin.”',
      },
      {
        archiveId: 'MDL-DOC-002',
        slugKey: M_DOC_002,
        noteZh: '列于1927年4月9日国民党中央监察委员会〈举发之共党名单〉右下第3列末。',
        noteEn: 'Listed at the foot of column 3 (lower right) in the April 9, 1927 KMT Central Supervisory Committee denounced list.',
      },
      {
        archiveId: 'MDL-MEM-001',
        slugKey: 'family-memory-ma-ping',
        noteZh: '家族资料记其原姓施，幼年由杭州亲戚马阿兴收养；并收党组织展板、狱中诗与烈士证明书。',
        noteEn: 'Family compilation: born with the surname Shi, adopted in infancy by a Hangzhou relative; with panels, a prison poem and martyr certificates.',
      },
      {
        archiveId: 'MDL-DOC-007',
        slugKey: '1983-martyr-certificate',
        noteZh: '1983年民政部《革命烈士证明书》。',
        noteEn: '1983 Ministry of Civil Affairs certificate of revolutionary martyr.',
      },
      {
        archiveId: 'MDL-DOC-006',
        slugKey: '1951-04-19-martyr-family-certificate',
        noteZh: '1951年烈士家属证明书：记为杭州西湖区岳坟街人，任农委职务，因被捕受刑殉职。',
        noteEn: '1951 martyr’s family certificate: of Yuefen Street, West Lake, Hangzhou; died after arrest and punishment.',
      },
      {
        archiveId: 'MDL-SITE-001',
        slugKey: 'qingzhiwu-corridor-plaque',
        noteZh: '杭州青芝坞长廊纪念展板的主人公；展板所记数处与1928年悼文不同。',
        noteEn: 'Subject of the memorial plaque in the Qingzhiwu corridor, Hangzhou; several of its details differ from the 1928 essay.',
      },
      {
        archiveId: 'MDL-SITE-002',
        slugKey: 'nanshan-martyrs-cemetery-stele',
        noteZh: '南山烈士陵园墓碑背面〈马东林烈士简历〉（1983年6月）：记生于1906年、嵊县人，1928年2月8日遇害。',
        noteEn: 'Official life on the back of the tomb stele at Nanshan Martyrs’ Cemetery (June 1983): born 1906 in Sheng County, killed February 8, 1928.',
      },
    ],
    summaryZh: [
      {
        text: '马东林为中国近代农民运动领导人物之一，截至目前主流中文与英文维基百科尚无其独立传记条目。',
        origin: '建站计划书（plan.md）及维基百科API检索结果',
      },
      {
        text: '据卓兰芳1928年2月25日悼文，他出身破产小资产阶级家庭、自修成材，1927年任国民党杭县县党部农运主任，6月任中共浙江省委农民部秘书，10月任省委候补委员并赴湖州工作，1928年1月回杭被捕、2月8日遇害。',
        origin: '卓兰芳〈悼马东林同志〉（MDL-BIO-001）',
      },
      {
        text: '1983年墓碑碑文记他生于1906年，浙江嵊县人，1928年2月8日在浙江陆军监狱遇害。',
        origin: '杭州南山烈士陵园马东林墓碑背面〈马东林烈士简历〉（杭州市人民政府1983年6月，MDL-SITE-002）；籍贯另据马氏家族成员口述（本馆资料提供者转述）',
      },
      {
        text: "公开网络党史文章记他为浙江嵊州人、字旭初、曾用名施仁，生于1906年；另一篇党史文章记就义日期为1928年2月28日，与悼文、墓碑所记2月8日不合。",
        origin: "搜狐“青年话党史”（字号、籍贯、生年）；中国军网英烈纪念堂转载省委党史和文献研究室文章（2月28日说）",
        originUrl: "http://www.81.cn/yljnt_208627/ylml/M_208642/16296654.html",
      },
      {"text":"1928年2月10日《时报》报道：浙江特种刑庭庭长钱西樵于2月8日呈请枪决张秋人、叶天底、赵晋先、沈似莲、马东林五人，经省政府委员会议决照准，当日下午在陆军监狱执行。","origin":"彭小瑜文（引《时报》1928年2月10日〈浙省枪决共党五名〉），《中华读书报》2012-12-19","originUrl":"https://epaper.gmw.cn/zhdsb/html/2012-12/19/nw.D110000zhdsb_20121219_1-15.htm"},
      {"text":"省委党史研究室文章记，他1926年经卓兰芳、郦咸明介绍加入中国共产党。","origin":"张守刚〈马东林：“人囚西湖，卧薪尝胆”〉，中共浙江省委党史和文献研究室（中国军网英烈纪念堂转载，2024-03-26）","originUrl":"http://www.81.cn/yljnt_208627/ylml/M_208642/16296654.html"},
      {"text":"该文记，1927年3月31日他率400多名农民参加抗议解散杭州总工会的集会与游行，遭军警开枪镇压时负伤脱险；4月13日与宣中华等63人一同被登报通缉。","origin":"张守刚〈马东林：“人囚西湖，卧薪尝胆”〉，中共浙江省委党史和文献研究室（中国军网英烈纪念堂转载，2024-03-26）","originUrl":"http://www.81.cn/yljnt_208627/ylml/M_208642/16296654.html"},
    ],
    summaryEn: [
      {
        text: 'Ma Donglin was one of the leaders of the modern Chinese peasant movement; neither Chinese nor English Wikipedia currently has an independent biography entry for him.',
        origin: 'Project brief (plan.md) & Wikipedia API check',
      },
      {
        text: 'According to Zhuo Lanfang’s February 25, 1928 memorial essay, he came from a bankrupt petty-bourgeois family, educated himself, served in 1927 as KMT Hang County peasant-movement director, became secretary of the CCP Zhejiang Provincial Committee Peasant Department in June and an alternate provincial committee member in October, was arrested upon returning from Huzhou in January 1928, and was executed on February 8.',
        origin: 'Zhuo Lanfang, “Mourning Comrade Ma Donglin” (MDL-BIO-001)',
      },
      {
        text: 'The 1983 tomb stele records that he was born in 1906, a native of Sheng County, Zhejiang, and was killed at the Zhejiang Army Prison on February 8, 1928.',
        origin: '“Life of Martyr Ma Donglin,” tomb stele, Nanshan Martyrs’ Cemetery (Hangzhou Municipal People’s Government, June 1983; MDL-SITE-002)',
      },
      {
        text: "Public party-history articles give Shengzhou, Zhejiang, as his native place, Xuchu as his courtesy name, Shi Ren as an alias and 1906 as his birth year; one of them dates his death to February 28, 1928, which conflicts with the February 8 of the memorial essay and the stele.",
        origin: "Sohu “Youth Talk Party History” (names, origin, birth year); China Military Online reprint of a Zhejiang Party History Research Office article (February 28)",
        originUrl: "http://www.81.cn/yljnt_208627/ylml/M_208642/16296654.html",
      },
      {"text":"Shibao reported on February 10, 1928 that on February 8 the head of the Zhejiang special criminal court, Qian Xiqiao, asked for the execution of Zhang Qiuren, Ye Tiandi, Zhao Jinxian, Shen Silian and Ma Donglin; the provincial government approved, and they were shot that afternoon at the Army Prison.","origin":"Peng Xiaoyu, China Reading Weekly, Dec. 19, 2012, quoting Shibao, Feb. 10, 1928","originUrl":"https://epaper.gmw.cn/zhdsb/html/2012-12/19/nw.D110000zhdsb_20121219_1-15.htm"},
      {"text":"A provincial party-history article states that he joined the CCP in 1926, introduced by Zhuo Lanfang and Li Xianming.","origin":"Zhang Shougang, biography of Ma Donglin, CCP Zhejiang Party History Research Office (China Military Online, Mar. 26, 2024)","originUrl":"http://www.81.cn/yljnt_208627/ylml/M_208642/16296654.html"},
      {"text":"According to the same article, on March 31, 1927 he led more than 400 peasants in the rally and march against the dissolution of the Hangzhou General Labor Union and escaped wounded when police opened fire; on April 13 he was one of 63 people, Xuan Zhonghua among them, named in a published wanted notice.","origin":"Zhang Shougang, biography of Ma Donglin, CCP Zhejiang Party History Research Office (China Military Online, Mar. 26, 2024)","originUrl":"http://www.81.cn/yljnt_208627/ylml/M_208642/16296654.html"},
    ],
    externalLinks: [
      {
        labelZh: '搜狐“青年话党史”相关介绍与肖像来源（2021-07-10）',
        labelEn: 'Sohu “Youth Talk Party History” article & portrait source (2021-07-10)',
        url: 'https://www.sohu.com/a/476615203_121123831',
        kind: 'reference',
      },
      QINGDANG_EVENT_LINK,
      {"labelZh":"中国军网英烈纪念堂：马东林（省委党史和文献研究室文）","labelEn":"China Military Online memorial: Ma Donglin","url":"http://www.81.cn/yljnt_208627/ylml/M_208642/16296654.html","kind":"reference"},
      {"labelZh":"中华读书报（2012-12-19）：引1928年《时报》处决报道","labelEn":"China Reading Weekly (2012): 1928 Shibao execution report","url":"https://epaper.gmw.cn/zhdsb/html/2012-12/19/nw.D110000zhdsb_20121219_1-15.htm","kind":"reference"},
    ],
  },
  {
    slug: 'zhuo-lanfang',
    nameZh: '卓兰芳',
    nameEn: 'Zhuo Lanfang',
    aliasesZh: '原名卓祥和，字培卿，曾用名李品三、李安德；悼文署名「蘭芳」',
    aliasesEn: 'Birth name Zhuo Xianghe, courtesy name Peiqing; signed “Lan Fang”',
    lifespanZh: '1900年—1930年11月24日',
    lifespanEn: '1900 – Nov. 24, 1930',
    group: 'subject-martyrs',
    wikiStatus: 'wiki',
    roleInArchiveZh: '〈悼马东林同志〉作者（署名“兰芳”）· 中共早期浙江领导人',
    roleInArchiveEn: 'Author of “Mourning Comrade Ma Donglin” (signed “Lan Fang”) · Early CCP Zhejiang leader',
    archiveMentions: [
      {
        archiveId: 'MDL-BIO-001',
        slugKey: M_BIO_001,
        noteZh: '1928年2月25日于杭州撰〈悼马东林同志〉，署名「蘭芳」。',
        noteEn: 'Wrote “Mourning Comrade Ma Donglin” in Hangzhou on February 25, 1928, signing as “Lan Fang.”',
      },
    ],
    summaryZh: [
      {
        text: '卓兰芳（1900—1930年11月24日），浙江奉化县松岙村（今宁波市奉化区松岙镇）人，原名卓祥和，字培卿，曾用名李品三、李安德。',
        origin: '中文维基百科〈卓兰芳〉',
        originUrl: 'https://zh.wikipedia.org/wiki/%E5%8D%93%E5%85%B0%E8%8A%B3',
      },
      {
        text: '中国共产党早期领导人，1924年入团并转党，曾任中共浙江省委常委兼农民部主任、省委书记兼浙西特委书记，1930年被捕后于杭州就义。',
        origin: '中文维基百科〈卓兰芳〉',
        originUrl: 'https://zh.wikipedia.org/wiki/%E5%8D%93%E5%85%B0%E8%8A%B3',
      },
      {"text":"1927年初他赴上海参加党校学习，四一二政变后回奉化布置隐蔽工作，4至5月赴武汉出席中共五大。","origin":"中文维基百科〈卓兰芳〉","originUrl":"https://zh.wikipedia.org/wiki/%E5%8D%93%E5%85%B0%E8%8A%B3"},
      {"text":"1930年4月起任中共中央巡视员，巡视浙江各地并组织诸暨、建德农民暴动。","origin":"中文维基百科〈卓兰芳〉","originUrl":"https://zh.wikipedia.org/wiki/%E5%8D%93%E5%85%B0%E8%8A%B3"},
    ],
    summaryEn: [
      {
        text: 'Zhuo Lanfang (1900 – November 24, 1930), born Zhuo Xianghe (courtesy name Peiqing) in Song’ao Village, Fenghua County, Zhejiang, was an early leader of the Chinese Communist Party.',
        origin: 'Chinese Wikipedia, “卓兰芳”',
        originUrl: 'https://zh.wikipedia.org/wiki/%E5%8D%93%E5%85%B0%E8%8A%B3',
      },
      {
        text: 'After joining the Socialist Youth League and the CCP in 1924, he served on the CCP Zhejiang Provincial Committee Standing Committee (Peasant Department) and later as provincial committee secretary before his arrest and execution in Hangzhou in 1930.',
        origin: 'Chinese Wikipedia, “卓兰芳”',
        originUrl: 'https://zh.wikipedia.org/wiki/%E5%8D%93%E5%85%B0%E8%8A%B3',
      },
      {"text":"In early 1927 he attended a party training course in Shanghai; after the April 12 coup he arranged underground work in Fenghua, then attended the CCP’s Fifth Congress in Wuhan (April–May).","origin":"Chinese Wikipedia, “卓兰芳”","originUrl":"https://zh.wikipedia.org/wiki/%E5%8D%93%E5%85%B0%E8%8A%B3"},
      {"text":"From April 1930 he was a Central Committee inspector in Zhejiang and organized peasant uprisings in Zhuji and Jiande.","origin":"Chinese Wikipedia, “卓兰芳”","originUrl":"https://zh.wikipedia.org/wiki/%E5%8D%93%E5%85%B0%E8%8A%B3"},
    ],
    externalLinks: [
      {
        labelZh: '中文维基百科：卓兰芳',
        labelEn: 'Wikipedia (ZH): Zhuo Lanfang',
        url: 'https://zh.wikipedia.org/wiki/%E5%8D%93%E5%85%B0%E8%8A%B3',
        kind: 'wikipedia-zh',
      },
    ],
  },
  {
    slug: 'zhang-qiuren',
    nameZh: '张秋人',
    nameEn: 'Zhang Qiuren',
    aliasesZh: '乳名友表，学名慕翰，别号秋莼',
    aliasesEn: 'Childhood name Youbiao, given name Muhan, style name Qiuchun',
    lifespanZh: '1893年3月19日—1928年2月8日',
    lifespanEn: 'Mar. 19, 1893 – Feb. 8, 1928',
    group: 'subject-martyrs',
    wikiStatus: 'wiki',
    roleInArchiveZh: '与马东林同日就义的中共浙江省委书记',
    roleInArchiveEn: 'CCP Zhejiang Provincial Committee secretary executed alongside Ma Donglin',
    archiveMentions: [
      {"archiveId":"MDL-DOC-008","slugKey":"1928-02-10-shibao-execution-report","noteZh":"《时报》所载被枪决五人之一；布告称其曾任共产党上海区执行委员。","noteEn":"One of the five shot, according to Shibao; the notice says Zhang had served on the CCP Shanghai regional committee."},
      {"archiveId":"MDL-DOC-010","slugKey":"1928-02-10-shenbao-execution-report","noteZh":"《申报》同日报道所载被枪决五人之一。","noteEn":"One of the five shot, according to Shenbao’s report of the same day."},
      {
        archiveId: 'MDL-BIO-001',
        slugKey: M_BIO_001,
        noteZh: '悼文记其与马东林、门启冲、沈芝田、叶天底同日被国民党政府枪决。',
        noteEn: 'Recorded as executed on the same day as Ma Donglin, Men Qichong, Shen Zhitian, and Ye Tiandi.',
      },
    ],
    summaryZh: [
      {
        text: '张秋人（1893年3月19日—1928年2月8日），浙江诸暨人，中国共产党早期人物，1921年加入中国社会主义青年团，1922年加入中国共产党。',
        origin: '中文维基百科〈张秋人〉',
        originUrl: 'https://zh.wikipedia.org/wiki/%E5%BC%A0%E7%A7%8B%E4%BA%BA',
      },
      {
        text: '曾当选共青团中央委员，赴广州任《政治周报》编辑及黄埔军校政治教官；1927年“四一二”事变后任中共浙江省委书记，同年9月底在杭州被捕，1928年2月8日被害。',
        origin: '中文维基百科〈张秋人〉',
        originUrl: 'https://zh.wikipedia.org/wiki/%E5%BC%A0%E7%A7%8B%E4%BA%BA',
      },
      {"text":"他1927年9月到杭州接任后不久即在西湖被跟踪，曾跳入湖中毁掉党员名单，随后被关入浙江陆军监狱。","origin":"秦原〈省委书记上任次日 就在西湖边被捕〉，《杭州党史》（中国作家网，2018-04-09）","originUrl":"http://www.chinawriter.com.cn/n1/2018/0409/c416789-29915164.html"},
    ],
    summaryEn: [
      {
        text: 'Zhang Qiuren (March 19, 1893 – February 8, 1928), from Zhuji, Zhejiang, joined the Socialist Youth League in 1921 and the Chinese Communist Party in 1922.',
        origin: 'Chinese Wikipedia, “张秋人”',
        originUrl: 'https://zh.wikipedia.org/wiki/%E5%BC%A0%E7%A7%8B%E4%BA%BA',
      },
      {
        text: 'He served on the Youth League Central Committee, edited Political Weekly in Guangzhou, and taught at the Whampoa Military Academy before serving as CCP Zhejiang Provincial Committee secretary after April 1927; he was arrested in Hangzhou in late September 1927 and executed on February 8, 1928.',
        origin: 'Chinese Wikipedia, “张秋人”',
        originUrl: 'https://zh.wikipedia.org/wiki/%E5%BC%A0%E7%A7%8B%E4%BA%BA',
      },
      {"text":"Shortly after arriving in Hangzhou in September 1927 he was trailed on West Lake, jumped into the water to destroy a list of party members, and was then held in the Zhejiang Army Prison.","origin":"Qin Yuan, Hangzhou Party History (China Writers Net, Apr. 9, 2018)","originUrl":"http://www.chinawriter.com.cn/n1/2018/0409/c416789-29915164.html"},
    ],
    externalLinks: [
      {
        labelZh: '中文维基百科：张秋人',
        labelEn: 'Wikipedia (ZH): Zhang Qiuren',
        url: 'https://zh.wikipedia.org/wiki/%E5%BC%A0%E7%A7%8B%E4%BA%BA',
        kind: 'wikipedia-zh',
      },
      {"labelZh":"中国作家网：张秋人在西湖边被捕（《杭州党史》）","labelEn":"China Writers Net: Zhang Qiuren’s arrest (Hangzhou Party History)","url":"http://www.chinawriter.com.cn/n1/2018/0409/c416789-29915164.html","kind":"reference"},
    ],
  },
  {
    slug: 'ye-tiandi',
    nameZh: '叶天底',
    nameEn: 'Ye Tiandi',
    aliasesZh: '原名霖蔚、天瑞，又名天砥',
    aliasesEn: 'Also known as Ye Linwei, Ye Tianrui, Ye Tiandi (葉天底)',
    lifespanZh: '1898年—1928年',
    lifespanEn: '1898 – 1928',
    group: 'subject-martyrs',
    wikiStatus: 'reference',
    roleInArchiveZh: '与马东林同日就义的早期中共党员、画家',
    roleInArchiveEn: 'Early CCP organizer and artist executed alongside Ma Donglin',
    archiveMentions: [
      {"archiveId":"MDL-DOC-008","slugKey":"1928-02-10-shibao-execution-report","noteZh":"《时报》所载被枪决五人之一；布告称其任上虞县执行委员。","noteEn":"One of the five shot, according to Shibao; the notice says Ye served on the Shangyu county committee."},
      {"archiveId":"MDL-DOC-010","slugKey":"1928-02-10-shenbao-execution-report","noteZh":"《申报》同日报道所载被枪决五人之一。","noteEn":"One of the five shot, according to Shenbao’s report of the same day."},
      {
        archiveId: 'MDL-BIO-001',
        slugKey: M_BIO_001,
        noteZh: '悼文记其与马东林、张秋人等五人同日就义。',
        noteEn: 'Recorded as executed alongside Ma Donglin, Zhang Qiuren, and two other comrades.',
      },
    ],
    summaryZh: [
      {
        text: '叶天底（1898—1928），浙江上虞人，目前中文与英文维基百科尚无独立人物词条，但浙江党史网及维基百科相关旧址条目有详载。',
        origin: '浙江党史网及维基百科API检索结果',
        originUrl: 'https://www.zjds.org.cn/dsdm/37819.html',
      },
      {
        text: '早年就读浙江省立第一师范学校，师从李叔同并善绘画篆刻；1920年成为上海社会主义青年团首批团员，1925年9月创建中共苏州独立支部并任书记，1926年回乡创建中共上虞独立支部，1928年于杭州遇害。',
        origin: '浙江党史网〈叶天底〉与中文维基百科〈中共苏州独立支部旧址〉',
        originUrl: 'https://www.zjds.org.cn/dsdm/37819.html',
      },
      {"text":"1927年11月他在上虞谢家桥患重病时被捕，旋押往杭州浙江陆军监狱。","origin":"〈丰碑——叶天底〉，浙江党史和文献网，2021-07-08","originUrl":"https://www.zjds.org.cn/dsdm/37819.html"},
      {"text":"1928年2月3日他致兄绝命书，2月8日因病不能行走，被用门板抬赴刑场。","origin":"〈丰碑——叶天底〉，浙江党史和文献网，2021-07-08","originUrl":"https://www.zjds.org.cn/dsdm/37819.html"},
    ],
    summaryEn: [
      {
        text: 'Ye Tiandi (1898–1928), from Shangyu, Zhejiang, does not yet have a standalone Wikipedia biography, though Zhejiang party-history archives and related Wikipedia site entries document his career.',
        origin: 'Zhejiang Party History Network & Wikipedia API check',
        originUrl: 'https://www.zjds.org.cn/dsdm/37819.html',
      },
      {
        text: 'A student of Li Shutong at Zhejiang First Normal School, he became one of the earliest members of the Shanghai Socialist Youth League in 1920, founded and led the CCP Suzhou Independent Branch in September 1925, established the Shangyu branch in 1926, and was executed in Hangzhou in 1928.',
        origin: 'Zhejiang Party History Network & Chinese Wikipedia (“中共苏州独立支部旧址”)',
        originUrl: 'https://www.zjds.org.cn/dsdm/37819.html',
      },
      {"text":"In November 1927 he was arrested, gravely ill, at Xiejiaqiao in Shangyu and taken to the Zhejiang Army Prison in Hangzhou.","origin":"Zhejiang Party History and Documents website, July 8, 2021","originUrl":"https://www.zjds.org.cn/dsdm/37819.html"},
      {"text":"He wrote a farewell letter to his elder brother on February 3, 1928, and on February 8, too ill to walk, was carried to the execution ground on a door plank.","origin":"Zhejiang Party History and Documents website, July 8, 2021","originUrl":"https://www.zjds.org.cn/dsdm/37819.html"},
    ],
    externalLinks: [
      {
        labelZh: '浙江党史网：叶天底条目',
        labelEn: 'Zhejiang Party History Network: Ye Tiandi',
        url: 'https://www.zjds.org.cn/dsdm/37819.html',
        kind: 'reference',
      },
      {
        labelZh: '浙江在线：叶天底党史故事',
        labelEn: 'Zhejiang Online: Ye Tiandi historical feature',
        url: 'https://zjnews.zjol.com.cn/dsxx/xkt/dsgs/202110/t20211019_23242348.shtml',
        kind: 'reference',
      },
      {
        labelZh: '维基百科：中共苏州独立支部旧址（提及）',
        labelEn: 'Wikipedia (ZH): Former Site of CCP Suzhou Independent Branch (mentions Ye)',
        url: 'https://zh.wikipedia.org/wiki/%E4%B8%AD%E5%85%B1%E8%8B%8F%E5%B7%9E%E7%8B%AC%E7%AB%8B%E6%94%AF%E9%83%A8%E6%97%A7%E5%9D%80',
        kind: 'reference',
      },
    ],
  },
  {
    slug: 'men-qichong',
    nameZh: '门启冲',
    nameEn: 'Men Qichong',
    aliasesZh: '悼文括注：即赵晋先（文献亦作赵进贤）',
    aliasesEn: 'Essay notes alias Zhao Jinxian (趙晉先)',
    group: 'subject-martyrs',
    wikiStatus: 'reference',
    roleInArchiveZh: '与马东林同日就义的中共杭州县委常委（赵晋先）',
    roleInArchiveEn: 'CCP Hangzhou County Committee standing member executed alongside Ma Donglin',
    archiveMentions: [
      {"archiveId":"MDL-DOC-008","slugKey":"1928-02-10-shibao-execution-report","noteZh":"《时报》作“赵晋先”，被枪决五人之一；布告称其为中央特派员，携款来杭。","noteEn":"Named Zhao Jinxian in Shibao, one of the five shot; the notice calls Zhao a special envoy of the central Party who brought funds to Hangzhou."},
      {"archiveId":"MDL-DOC-010","slugKey":"1928-02-10-shenbao-execution-report","noteZh":"《申报》同日报道所载被枪决五人之一。","noteEn":"One of the five shot, according to Shenbao’s report of the same day."},
      {
        archiveId: 'MDL-BIO-001',
        slugKey: M_BIO_001,
        noteZh: '悼文作「門啓冲（卽趙晉先）」，记与马东林等五人同日就义。',
        noteEn: 'Printed as “門啓冲 (i.e., 趙晉先),” executed alongside Ma Donglin and three other comrades.',
      },
    ],
    summaryZh: [
      {
        text: '门启冲（悼文括注即赵晋先）目前无独立维基百科个人词条，但见于中文维基百科〈中国共产党杭州市委员会〉条目及党史报刊考证。',
        origin: '中文维基百科〈中国共产党杭州市委员会〉及光明网转载《中华读书报》考证',
        originUrl: HANGZHOU_CCP_WIKI_URL,
      },
      {
        text: '赵晋先曾任中共杭州县委常委，1927年12月10日杭州县委西湖饭店会议遭密告被捕，1928年2月8日经浙江特种刑事地方临时法庭呈准枪决于杭州。',
        origin: "中文维基百科〈中国共产党杭州市委员会〉（被捕经过）；《中华读书报》2012-12-19（处决）",
        originUrl: 'https://epaper.gmw.cn/zhdsb/html/2012-12/19/nw.D110000zhdsb_20121219_1-15.htm',
      },
      {"text":"1928年2月10日《时报》所列2月8日处决名单中有“赵晋先”，报道称系经浙江省政府委员会议决照准后，当日下午在陆军监狱枪决。","origin":"彭小瑜文（引《时报》1928年2月10日〈浙省枪决共党五名〉），《中华读书报》2012-12-19","originUrl":"https://epaper.gmw.cn/zhdsb/html/2012-12/19/nw.D110000zhdsb_20121219_1-15.htm"},
    ],
    summaryEn: [
      {
        text: 'Men Qichong (identified in MDL-BIO-001 as Zhao Jinxian) has no standalone Wikipedia biography, though Zhao Jinxian is documented in Chinese Wikipedia’s article on the CCP Hangzhou Municipal Committee and party-history research.',
        origin: 'Chinese Wikipedia (“中国共产党杭州市委员会”) & Guangming Daily / China Reading Weekly',
        originUrl: HANGZHOU_CCP_WIKI_URL,
      },
      {
        text: 'As a standing committee member of the CCP Hangzhou County Committee, Zhao was arrested during the December 10, 1927 raid on the West Lake Hotel meeting and executed in Hangzhou on February 8, 1928.',
        origin: "Chinese Wikipedia, “中国共产党杭州市委员会” (arrest); China Reading Weekly, Dec. 19, 2012 (execution)",
        originUrl: 'https://epaper.gmw.cn/zhdsb/html/2012-12/19/nw.D110000zhdsb_20121219_1-15.htm',
      },
      {"text":"Shibao of February 10, 1928 lists “Zhao Jinxian” among those shot on the afternoon of February 8 at the Army Prison, after approval by the Zhejiang provincial government.","origin":"Peng Xiaoyu, China Reading Weekly, Dec. 19, 2012, quoting Shibao, Feb. 10, 1928","originUrl":"https://epaper.gmw.cn/zhdsb/html/2012-12/19/nw.D110000zhdsb_20121219_1-15.htm"},
    ],
    externalLinks: [
      {
        labelZh: '维基百科：中国共产党杭州市委员会（提及赵晋先）',
        labelEn: 'Wikipedia (ZH): CCP Hangzhou Municipal Committee (mentions Zhao Jinxian)',
        url: HANGZHOU_CCP_WIKI_URL,
        kind: 'reference',
      },
      {
        labelZh: '光明网 / 中华读书报（2012-12-19）相关记载',
        labelEn: 'Guangming Daily / China Reading Weekly (2012-12-19)',
        url: 'https://epaper.gmw.cn/zhdsb/html/2012-12/19/nw.D110000zhdsb_20121219_1-15.htm',
        kind: 'reference',
      },
    ],
  },
  {
    slug: 'shen-zhitian',
    nameZh: '沈芝田',
    nameEn: 'Shen Zhitian',
    aliasesZh: '悼文括注：即沈士莲；党史与报刊多作沈资田 / 沈似莲',
    aliasesEn: 'Essay notes alias Shen Shilian (沈士蓮); also written Shen Zitian (沈资田) / Shen Silian',
    group: 'subject-martyrs',
    wikiStatus: 'reference',
    roleInArchiveZh: '与马东林同日就义的中共杭州县委书记',
    roleInArchiveEn: 'CCP Hangzhou County Committee secretary executed alongside Ma Donglin',
    archiveMentions: [
      {"archiveId":"MDL-DOC-008","slugKey":"1928-02-10-shibao-execution-report","noteZh":"《时报》作“沈似莲”，被枪决五人之一；布告称其主办救济在押共产党员事务。","noteEn":"Named Shen Silian in Shibao, one of the five shot; the notice says Shen ran relief for imprisoned Communists."},
      {"archiveId":"MDL-DOC-010","slugKey":"1928-02-10-shenbao-execution-report","noteZh":"《申报》同日报道所载被枪决五人之一。","noteEn":"One of the five shot, according to Shenbao’s report of the same day."},
      {
        archiveId: 'MDL-MEM-001',
        slugKey: 'family-memory-ma-ping',
        noteZh: '展板记其1927年11月任中共杭县县委书记（署名沈资田）。',
        noteEn: 'A panel records Shen Zitian as secretary of the CCP Hang County Committee from November 1927.',
      },
      {
        archiveId: 'MDL-BIO-001',
        slugKey: M_BIO_001,
        noteZh: '悼文作「沈芝田（卽沈士蓮）」，记与马东林等五人同日就义。',
        noteEn: 'Printed as “沈芝田 (i.e., 沈士蓮),” executed alongside Ma Donglin and three other comrades.',
      },
    ],
    summaryZh: [
      {
        text: '沈芝田（悼文括注即沈士莲，文献多异写为沈资田、沈似莲）尚无独立维基百科人物词条，相关经历见于中文维基百科〈中国共产党杭州市委员会〉条目及《中华读书报》考证文章。',
        origin: '中文维基百科〈中国共产党杭州市委员会〉及光明网转载文章',
        originUrl: HANGZHOU_CCP_WIKI_URL,
      },
      {
        text: '沈资田曾任中共浙江省委委员、杭州县委书记，1927年12月初留在杭州重建县委并筹备农暴，12月10日在西湖饭店会议被捕，1928年2月8日与张秋人等一同遇害。',
        origin: "中文维基百科〈中国共产党杭州市委员会〉（被捕经过）；《中华读书报》2012-12-19（处决）",
        originUrl: 'https://epaper.gmw.cn/zhdsb/html/2012-12/19/nw.D110000zhdsb_20121219_1-15.htm',
      },
      {"text":"上海烈士资料记沈资田生于1892年，上海人，1921年加入社会主义青年团后转党，曾任中共上海南市部委书记，并在上海工人三次武装起义中任南市指挥员。","origin":"上海市退役军人事务局〈沈资田〉（黄浦区烈士介绍，2019）","originUrl":"https://tyjr.sh.gov.cn/shtyjrswj/hpq/20191118/0036-78fd157f-7ddc-4736-82fd-b30136561cf1.html"},
      {"text":"四一二政变后他遭通缉，转赴杭州，任江干区、中城区区委书记等职，1927年12月被捕。","origin":"上海市退役军人事务局〈沈资田〉（黄浦区烈士介绍，2019）","originUrl":"https://tyjr.sh.gov.cn/shtyjrswj/hpq/20191118/0036-78fd157f-7ddc-4736-82fd-b30136561cf1.html"},
    ],
    summaryEn: [
      {
        text: 'Shen Zhitian (identified in MDL-BIO-001 as Shen Shilian and often spelled Shen Zitian or Shen Silian in other sources) has no standalone Wikipedia biography, though his role is recorded in the CCP Hangzhou Municipal Committee article and party-history press reports.',
        origin: 'Chinese Wikipedia (“中国共产党杭州市委员会”) & Guangming Daily',
        originUrl: HANGZHOU_CCP_WIKI_URL,
      },
      {
        text: 'Serving as CCP Zhejiang Provincial Committee member and Hangzhou County Committee secretary, he rebuilt the county committee in December 1927, was arrested at the December 10 West Lake Hotel meeting, and was executed alongside Zhang Qiuren and Ma Donglin on February 8, 1928.',
        origin: "Chinese Wikipedia, “中国共产党杭州市委员会” (arrest); China Reading Weekly, Dec. 19, 2012 (execution)",
        originUrl: 'https://epaper.gmw.cn/zhdsb/html/2012-12/19/nw.D110000zhdsb_20121219_1-15.htm',
      },
      {"text":"A Shanghai martyr register gives Shen Zitian’s birth year as 1892 and origin as Shanghai; he joined the Socialist Youth League in 1921 and then the CCP, headed the party’s Nanshi branch committee, and commanded in Nanshi during the three Shanghai workers’ uprisings.","origin":"Shanghai Veterans Affairs Bureau, martyr entry for Shen Zitian (Huangpu District, 2019)","originUrl":"https://tyjr.sh.gov.cn/shtyjrswj/hpq/20191118/0036-78fd157f-7ddc-4736-82fd-b30136561cf1.html"},
      {"text":"Wanted after the April 12 coup, he moved to Hangzhou, served as party secretary of the Jianggan and Zhongcheng districts, and was arrested in December 1927.","origin":"Shanghai Veterans Affairs Bureau, martyr entry for Shen Zitian (Huangpu District, 2019)","originUrl":"https://tyjr.sh.gov.cn/shtyjrswj/hpq/20191118/0036-78fd157f-7ddc-4736-82fd-b30136561cf1.html"},
    ],
    externalLinks: [
      {
        labelZh: '维基百科：中国共产党杭州市委员会（提及沈资田）',
        labelEn: 'Wikipedia (ZH): CCP Hangzhou Municipal Committee (mentions Shen Zitian)',
        url: HANGZHOU_CCP_WIKI_URL,
        kind: 'reference',
      },
      {
        labelZh: '光明网 / 中华读书报（2012-12-19）相关记载',
        labelEn: 'Guangming Daily / China Reading Weekly (2012-12-19)',
        url: 'https://epaper.gmw.cn/zhdsb/html/2012-12/19/nw.D110000zhdsb_20121219_1-15.htm',
        kind: 'reference',
      },
      {"labelZh":"上海市退役军人事务局：沈资田","labelEn":"Shanghai Veterans Affairs Bureau: Shen Zitian","url":"https://tyjr.sh.gov.cn/shtyjrswj/hpq/20191118/0036-78fd157f-7ddc-4736-82fd-b30136561cf1.html","kind":"reference"},
    ],
  },

  // =========================================================================
  // Group 2: Hangzhou Delegation Co-Signers (hangzhou-delegation) — 6 people
  // =========================================================================
  {
    slug: 'liang-ziguang',
    nameZh: '梁子光',
    nameEn: 'Liang Ziguang',
    aliasesZh: '原报繁体：梁子光',
    aliasesEn: 'Traditional: 梁子光',
    group: 'hangzhou-delegation',
    wikiStatus: 'archive-only',
    roleInArchiveZh: '杭州总工会代表 · 1927年赴沪发言人与呈文领衔者',
    roleInArchiveEn: 'Hangzhou General Labor Union delegate · Lead spokesman & petition signer in Shanghai',
    archiveMentions: [
      {
        archiveId: 'MDL-DOC-003',
        slugKey: M_DOC_003,
        noteZh: '1927年4月1日随代表团赴上海总司令部请愿。',
        noteEn: 'Joined the delegation visiting General Headquarters in Shanghai on April 1, 1927.',
      },
      {
        archiveId: 'MDL-DOC-001',
        slugKey: M_DOC_001,
        noteZh: '4月2日在上海记者招待会作主报告，领衔〈代表上总司令文〉与〈各团体致中央电〉。',
        noteEn: 'Delivered the April 2 press briefing in Shanghai and led signatures on the petition and Wuhan telegram.',
      },
      {
        archiveId: 'MDL-DOC-002',
        slugKey: M_DOC_002,
        noteZh: '列于1927年4月9日〈中央监察委员会举发之共党名单〉右下第4列，紧邻裘英、马东林。',
        noteEn: 'Listed in column 4 (lower right) of the April 9, 1927 denounced list next to Qiu Ying and Ma Donglin.',
      },
    ],
    summaryZh: [
      {
        text: '梁子光截至目前在中文、英文维基百科及公开权威人物库中均未检索到独立传记词条。',
        origin: '维基百科API与公开网页检索结果',
      },
      {
        text: '据本馆馆藏，他于1927年3月底4月初代表杭州总工会赴沪向国民革命军总司令部请愿并主持记者招待会报告工潮经过，随即被列入国民党中央监察委员会4月9日举发名单。',
        origin: '本馆 MDL-DOC-001、MDL-DOC-002、MDL-DOC-003',
      },
    ],
    summaryEn: [
      {
        text: 'No independent biography for Liang Ziguang was found on Chinese or English Wikipedia or authoritative online biographical databases.',
        origin: 'Wikipedia API & web search check',
      },
      {
        text: 'In this archive, he appears as the Hangzhou General Labor Union delegate who led the April 1927 Shanghai petition and press briefing and was subsequently placed on the KMT Central Supervisory Committee’s April 9 denounced list.',
        origin: 'Archive records MDL-DOC-001, MDL-DOC-002 & MDL-DOC-003',
      },
    ],
    externalLinks: [QINGDANG_EVENT_LINK],
  },
  {
    slug: 'qiu-ying',
    nameZh: '裘英',
    nameEn: 'Qiu Ying',
    aliasesZh: '原报繁体：裘英',
    aliasesEn: 'Traditional: 裘英',
    group: 'hangzhou-delegation',
    wikiStatus: 'archive-only',
    roleInArchiveZh: '杭州各界联合会代表 · 赴沪请愿代表',
    roleInArchiveEn: 'Hangzhou Civic Associations Federation delegate',
    archiveMentions: [
      {
        archiveId: 'MDL-DOC-003',
        slugKey: M_DOC_003,
        noteZh: '列1927年4月1日赴上海总司令部请愿代表首位。',
        noteEn: 'Named first among the Hangzhou delegates visiting General Headquarters on April 1, 1927.',
      },
      {
        archiveId: 'MDL-DOC-001',
        slugKey: M_DOC_001,
        noteZh: '联署〈代表上总司令文〉及〈各团体致中央电〉。',
        noteEn: 'Co-signed the petition to Chiang and the telegram to the Wuhan Central Government.',
      },
      {
        archiveId: 'MDL-DOC-002',
        slugKey: M_DOC_002,
        noteZh: '列于1927年4月9日〈中央监察委员会举发之共党名单〉右下第4列首位。',
        noteEn: 'Listed first in column 4 (lower right) of the April 9, 1927 denounced list.',
      },
    ],
    summaryZh: [
      {
        text: '裘英目前在维基百科及公开权威人物库中尚无独立生平词条。',
        origin: '维基百科API与公开网页检索结果',
      },
      {
        text: '据本馆所藏报刊，1927年4月他以杭州各界联合会代表身份随马东林等赴沪请愿，并被列入国民党中央监察委员会4月9日举发名单，紧邻梁子光、宓维琮、马东林。',
        origin: '本馆 MDL-DOC-001、MDL-DOC-002、MDL-DOC-003',
      },
    ],
    summaryEn: [
      {
        text: 'No standalone biographical entry for Qiu Ying was found on Wikipedia or authoritative online reference works.',
        origin: 'Wikipedia API & web search check',
      },
      {
        text: 'Archive newspapers record him representing the Hangzhou Civic Associations Federation during the April 1927 Shanghai mission alongside Ma Donglin, followed by inclusion on the April 9 KMT denounced list.',
        origin: 'Archive records MDL-DOC-001, MDL-DOC-002 & MDL-DOC-003',
      },
    ],
    externalLinks: [QINGDANG_EVENT_LINK],
  },
  {
    slug: 'mi-weicong',
    nameZh: '宓维琮',
    nameEn: 'Mi Weicong',
    aliasesZh: '原报繁体：宓維琮',
    aliasesEn: 'Traditional: 宓維琮',
    group: 'hangzhou-delegation',
    wikiStatus: 'archive-only',
    roleInArchiveZh: '杭州学生联合会代表 · 赴沪请愿代表',
    roleInArchiveEn: 'Hangzhou Students’ Federation delegate',
    archiveMentions: [
      {
        archiveId: 'MDL-DOC-003',
        slugKey: M_DOC_003,
        noteZh: '列1927年4月1日赴上海总司令部请愿代表。',
        noteEn: 'Listed among the April 1, 1927 Hangzhou delegates visiting General Headquarters.',
      },
      {
        archiveId: 'MDL-DOC-001',
        slugKey: M_DOC_001,
        noteZh: '以「杭州學生聯合會宓維琮」联署〈代表上总司令文〉。',
        noteEn: 'Co-signed the April 1927 petition as Hangzhou Students’ Federation delegate.',
      },
      {
        archiveId: 'MDL-DOC-002',
        slugKey: M_DOC_002,
        noteZh: '列于1927年4月9日举发名单右下第3列，紧靠「馬東林」上方。',
        noteEn: 'Listed directly above Ma Donglin in column 3 (lower right) of the April 9, 1927 denounced list.',
      },
    ],
    summaryZh: [
      {
        text: '宓维琮目前在维基百科及公开权威人物库中尚无独立生平词条。',
        origin: '维基百科API与公开网页检索结果',
      },
      {
        text: '1927年4月他以杭州学生联合会代表身份与马东林等赴沪请愿，并同见于国民党中央监察委员会4月9日举发名单。',
        origin: '本馆 MDL-DOC-001、MDL-DOC-002、MDL-DOC-003',
      },
    ],
    summaryEn: [
      {
        text: 'No standalone Wikipedia or authoritative biographical page for Mi Weicong was located.',
        origin: 'Wikipedia API & web search check',
      },
      {
        text: 'Primary records document him as the Hangzhou Students’ Federation delegate on the April 1927 Shanghai mission and immediately above Ma Donglin on the April 9 denounced list.',
        origin: 'Archive records MDL-DOC-001, MDL-DOC-002 & MDL-DOC-003',
      },
    ],
    externalLinks: [QINGDANG_EVENT_LINK],
  },
  {
    slug: 'yu-zhihua',
    nameZh: '余芝华',
    nameEn: 'Yu Zhihua',
    aliasesZh: '原报繁体：余芝華',
    aliasesEn: 'Traditional: 余芝華',
    group: 'hangzhou-delegation',
    wikiStatus: 'archive-only',
    roleInArchiveZh: '杭州妇女解放协会代表 · 赴沪请愿代表',
    roleInArchiveEn: 'Hangzhou Women’s Liberation Association delegate',
    archiveMentions: [
      {
        archiveId: 'MDL-DOC-003',
        slugKey: M_DOC_003,
        noteZh: '1927年4月1日随代表团赴上海总司令部请愿。',
        noteEn: 'Joined the April 1, 1927 Hangzhou delegation visiting General Headquarters.',
      },
      {
        archiveId: 'MDL-DOC-001',
        slugKey: M_DOC_001,
        noteZh: '以「婦女解放協會余芝華」参与记者招待会并联署〈代表上总司令文〉。',
        noteEn: 'Participated in the April 2 briefing and co-signed the petition for the Women’s Liberation Association.',
      },
    ],
    summaryZh: [
      {
        text: '余芝华在1927年杭州工运与妇运相关公开网络百科中尚未检索到可确认的同名历史人物词条。',
        origin: '维基百科API与公开网页检索结果',
      },
      {
        text: '据本馆馆藏《时事新报》，1927年4月初她代表杭州妇女（解放）协会与马东林等赴沪向蒋总司令请愿并向新闻界报告杭州工潮。',
        origin: '本馆 MDL-DOC-001、MDL-DOC-003',
      },
    ],
    summaryEn: [
      {
        text: 'No confirmed biographical entry for the 1927 Hangzhou delegate Yu Zhihua was found on Wikipedia or online historical reference sites (modern namesakes exist in unrelated fields).',
        origin: 'Wikipedia API & web search check',
      },
      {
        text: 'Archive issues of Shishi Xinbao identify her as the Women’s Liberation Association delegate accompanying Ma Donglin to Shanghai in early April 1927.',
        origin: 'Archive records MDL-DOC-001 & MDL-DOC-003',
      },
    ],
    externalLinks: [],
  },
  {
    slug: 'xu-zhongping',
    nameZh: '许重平',
    nameEn: 'Xu Zhongping',
    aliasesZh: '《时事新报》亦作「徐重平」',
    aliasesEn: 'Also printed as Xu Zhongping (徐重平 / 許重平)',
    group: 'hangzhou-delegation',
    wikiStatus: 'reference',
    roleInArchiveZh: '沪杭甬铁路总工会代表 · 赴沪请愿代表',
    roleInArchiveEn: 'Shanghai–Hangzhou–Ningbo Railway General Labor Union delegate',
    archiveMentions: [
      {
        archiveId: 'MDL-DOC-003',
        slugKey: M_DOC_003,
        noteZh: '列1927年4月1日赴上海总司令部请愿代表。',
        noteEn: 'Named among the April 1, 1927 Hangzhou delegates visiting General Headquarters.',
      },
      {
        archiveId: 'MDL-DOC-001',
        slugKey: M_DOC_001,
        noteZh: '报道正文作「杭州車站稽處徐重平」，呈文末尾署名「滬杭甬鐵路總工會許重平」。',
        noteEn: 'Named “Xu Zhongping (徐重平)” in the press report and “Xu Zhongping (許重平)” as railway union signer of the petition.',
      },
    ],
    summaryZh: [
      {
        text: '许重平尚无独立维基百科人物条目，但在中国军网等公开党史烈士纪念资料中有相关提及。',
        origin: '维基百科API与中国军网纪念资料检索',
        originUrl: 'http://www.81.cn/yljnt_208627/ylml/S_208648/7909123.html',
      },
      {
        text: "相关资料记载，1927年沈干城等沪杭甬铁路总工会执委被捕期间，许重平亦受牵连，后因沈干城极力开脱，与王汝高一同获释出狱。",
        origin: '中国军网英烈纪念堂相关资料',
        originUrl: 'http://www.81.cn/yljnt_208627/ylml/S_208648/7909123.html',
      },
    ],
    summaryEn: [
      {
        text: 'Xu Zhongping has no standalone Wikipedia biography, though his name appears in official Chinese military-history memorial records covering the 1927 railway union crackdown.',
        origin: 'Wikipedia API & China Military Online memorial record',
        originUrl: 'http://www.81.cn/yljnt_208627/ylml/S_208648/7909123.html',
      },
      {
        text: "Those records say that during the 1927 arrests of the Shanghai–Hangzhou–Ningbo Railway General Labor Union executives, Xu Zhongping was implicated, and was released with Wang Rugao after Shen Gancheng strenuously cleared them.",
        origin: 'China Military Online memorial record',
        originUrl: 'http://www.81.cn/yljnt_208627/ylml/S_208648/7909123.html',
      },
    ],
    externalLinks: [
      {
        labelZh: '中国军网英烈纪念堂：提及许重平',
        labelEn: 'China Military Online Memorial: reference mentioning Xu Zhongping',
        url: 'http://www.81.cn/yljnt_208627/ylml/S_208648/7909123.html',
        kind: 'reference',
      },
    ],
  },
  {
    slug: 'jin-baishun',
    nameZh: '金百顺',
    nameEn: 'Jin Baishun',
    lifespanZh: "1878—1954",
    lifespanEn: "1878–1954",
    aliasesZh: '原报繁体：金百順',
    aliasesEn: 'Traditional: 金百順',
    group: 'hangzhou-delegation',
    wikiStatus: 'reference',
    roleInArchiveZh: '杭州总商会代表（呈文联署人）',
    roleInArchiveEn: 'Hangzhou General Chamber of Commerce delegate (petition co-signer)',
    archiveMentions: [
      {
        archiveId: 'MDL-DOC-001',
        slugKey: M_DOC_001,
        noteZh: '联署〈代表上总司令文〉，署名为「杭州總商會金百順」。',
        noteEn: 'Co-signed the April 1927 petition as Hangzhou General Chamber of Commerce representative.',
      },
    ],
    summaryZh: [
      {
        text: '金百顺目前无独立维基百科传记条目，但见于维基文库所收1927年《申报》多则杭州新闻。',
        origin: '维基百科API与维基文库《申报》检索',
        originUrl: 'https://zh.wikisource.org/wiki/%E7%94%B3%E5%A0%B1/1927/07/24',
      },
      {
        text: '1927年7月《申报》记载其时任中国银行杭州分行行长（并曾关联杭州造币厂事务），在杭州金融风潮中出面说明市面情况并一度传出辞职。',
        origin: '维基文库：《申报》1927年7月24日、7月26日',
        originUrl: 'https://zh.wikisource.org/wiki/%E7%94%B3%E5%A0%B1/1927/07/24',
      },
      {"text":"金百顺即近代金融家金润泉（1878—1954，名百顺），萧山金西桥村（今蜀山街道）人，钱庄学徒出身，1909年任大清银行浙江分行经理，后长期主持中国银行浙江（杭州）分行。","origin":"萧山区政府网〈金润泉的信用，确立了其浙江金融的领袖地位〉，2024-09-19","originUrl":"https://www.xiaoshan.gov.cn/art/2024/9/19/art_1229433350_59103994.html"},
      {"text":"他曾任杭州商会会长，中华人民共和国成立后任政协杭州市第一届委员会副主席。","origin":"杭州网〈金润泉陈列室正式启用〉（2014-08-25）及萧山区政府网","originUrl":"https://hznews.hangzhou.com.cn/xinzheng/quxian/content/2014-08/25/content_5416546.htm"},
    ],
    summaryEn: [
      {
        text: 'Jin Baishun has no standalone Wikipedia biography, though contemporary 1927 Shenbao dispatches archived on Wikisource document his public role in Hangzhou.',
        origin: 'Wikipedia API & Wikisource (Shenbao, July 1927)',
        originUrl: 'https://zh.wikisource.org/wiki/%E7%94%B3%E5%A0%B1/1927/07/24',
      },
      {
        text: 'July 1927 Shenbao reports identify him as manager of the Bank of China Hangzhou branch addressing banking rumors and financial turmoil in Hangzhou.',
        origin: 'Wikisource: Shenbao, July 24 & 26, 1927',
        originUrl: 'https://zh.wikisource.org/wiki/%E7%94%B3%E5%A0%B1/1927/07/24',
      },
      {"text":"Jin Baishun is the banker Jin Runquan (1878–1954, given name Baishun) of Xiaoshan; a former native-bank apprentice, he became manager of the Da-Qing Bank’s Zhejiang branch in 1909 and later long headed the Bank of China’s branch in Hangzhou.","origin":"Xiaoshan District Government website, Sept. 19, 2024","originUrl":"https://www.xiaoshan.gov.cn/art/2024/9/19/art_1229433350_59103994.html"},
      {"text":"He also headed the Hangzhou chamber of commerce and after 1949 was a vice-chairman of the first Hangzhou committee of the CPPCC.","origin":"Hangzhou.com.cn, Aug. 25, 2014, and Xiaoshan District Government website","originUrl":"https://hznews.hangzhou.com.cn/xinzheng/quxian/content/2014-08/25/content_5416546.htm"},
    ],
    externalLinks: [
      {
        labelZh: '维基文库：《申报》1927年7月24日（提及金百顺）',
        labelEn: 'Wikisource: Shenbao, July 24, 1927 (mentions Jin Baishun)',
        url: 'https://zh.wikisource.org/wiki/%E7%94%B3%E5%A0%B1/1927/07/24',
        kind: 'wikisource',
      },
      {
        labelZh: '维基文库：《申报》1927年7月26日',
        labelEn: 'Wikisource: Shenbao, July 26, 1927',
        url: 'https://zh.wikisource.org/wiki/%E7%94%B3%E5%A0%B1/1927/07/26',
        kind: 'wikisource',
      },
      {"labelZh":"萧山区政府网：金润泉","labelEn":"Xiaoshan District Government: Jin Runquan","url":"https://www.xiaoshan.gov.cn/art/2024/9/19/art_1229433350_59103994.html","kind":"reference"},
      {"labelZh":"杭州网：金润泉陈列室","labelEn":"Hangzhou.com.cn: Jin Runquan exhibition room","url":"https://hznews.hangzhou.com.cn/xinzheng/quxian/content/2014-08/25/content_5416546.htm","kind":"reference"},
    ],
  },

  // =========================================================================
  // Group 3: Officials, Military & Opposing Figures (officials-opponents) — 10
  // =========================================================================
  {
    slug: 'chiang-kai-shek',
    nameZh: '蒋中正',
    nameEn: 'Chiang Kai-shek',
    aliasesZh: '字介石；原报称「蔣總司令」',
    aliasesEn: 'Courtesy name Jieshi; styled “Commander-in-Chief Chiang” in press reports',
    lifespanZh: '1887年10月31日—1975年4月5日',
    lifespanEn: 'Oct. 31, 1887 – Apr. 5, 1975',
    group: 'officials-opponents',
    wikiStatus: 'wiki',
    roleInArchiveZh: '国民革命军总司令（代表团请愿与迎电对象）',
    roleInArchiveEn: 'Commander-in-Chief of the National Revolutionary Army (recipient of petition & telegram)',
    archiveMentions: [
      {"archiveId": "MDL-DOC-005", "slugKey": "wu-zhihui-1927-petition", "noteZh": "呈文称共产党视其为可利用的军人。", "noteEn": "The petition says the Communists meant to use him."},
      {"archiveId": "MDL-HZ-002", "slugKey": "shao-yuanchong-diary-hangzhou-1927", "noteZh": "列名浙江政治分会委员及省政委员。", "noteEn": "Listed on both Zhejiang bodies."},
      {"archiveId": "MDL-HZ-001", "slugKey": "li-yunhan-qingdang-hangzhou", "noteZh": "记其下令东路军进攻上海，并解散第一、二师政治部。", "noteEn": "Ordered the Eastern Route Army toward Shanghai and dissolved the 1st and 2nd Division political departments."},
      {
        archiveId: 'MDL-DOC-003',
        slugKey: M_DOC_003,
        noteZh: '3月29日杭州总工会电迎；4月1日代表团赴总司令部晋谒，由马秘书长代见。',
        noteEn: 'Welcomed by Hangzhou union telegram (March 29); petitioned by delegates at Shanghai HQ (April 1).',
      },
      {
        archiveId: 'MDL-DOC-001',
        slugKey: M_DOC_001,
        noteZh: '〈代表上总司令文〉受文人。',
        noteEn: 'Addressee of the April 1927 Hangzhou delegation petition.',
      },
    ],
    summaryZh: [
      {
        text: '蒋中正（1887年10月31日—1975年4月5日），字介石，浙江奉化人，历任黄埔军校校长、国民革命军总司令、国民政府主席、军事委员会委员长等职。',
        origin: '中文维基百科〈蔣中正〉',
        originUrl: 'https://zh.wikipedia.org/wiki/%E8%94%A3%E4%B8%AD%E6%AD%A3',
      },
      {
        text: '1926年起于北伐期间任国民革命军总司令；1927年4月初在沪期间接获杭州工潮各方请愿与报讯。',
        origin: '中文维基百科〈蔣中正〉及本馆 MDL-DOC-001、MDL-DOC-003',
        originUrl: 'https://zh.wikipedia.org/wiki/%E8%94%A3%E4%B8%AD%E6%AD%A3',
      },
    ],
    summaryEn: [
      {
        text: 'Chiang Kai-shek (October 31, 1887 – April 5, 1975), from Fenghua, Zhejiang, served as commandant of the Whampoa Military Academy, Commander-in-Chief of the National Revolutionary Army, and later Chairman of the National Government.',
        origin: 'Chinese & English Wikipedia, “Chiang Kai-shek”',
        originUrl: 'https://en.wikipedia.org/wiki/Chiang_Kai-shek',
      },
      {
        text: 'As Commander-in-Chief during the Northern Expedition, he was the addressee of both the Hangzhou General Labor Union’s March 29 welcome telegram and the April 1927 Shanghai petition.',
        origin: 'Wikipedia & archive records MDL-DOC-001, MDL-DOC-003',
        originUrl: 'https://en.wikipedia.org/wiki/Chiang_Kai-shek',
      },
    ],
    externalLinks: [
      {
        labelZh: '中文维基百科：蔣中正',
        labelEn: 'Wikipedia (ZH): Chiang Kai-shek',
        url: 'https://zh.wikipedia.org/wiki/%E8%94%A3%E4%B8%AD%E6%AD%A3',
        kind: 'wikipedia-zh',
      },
      {
        labelZh: '英文维基百科：Chiang Kai-shek',
        labelEn: 'Wikipedia (EN): Chiang Kai-shek',
        url: 'https://en.wikipedia.org/wiki/Chiang_Kai-shek',
        kind: 'wikipedia-en',
      },
    ],
  },
  {
    slug: 'sun-chuanfang',
    nameZh: '孙传芳',
    nameEn: 'Sun Chuanfang',
    aliasesZh: '字馨远',
    aliasesEn: 'Courtesy name Xinyuan',
    lifespanZh: '1885年4月17日—1935年11月13日',
    lifespanEn: 'Apr. 17, 1885 – Nov. 13, 1935',
    group: 'officials-opponents',
    wikiStatus: 'wiki',
    roleInArchiveZh: '北伐入浙前控制浙江的军阀',
    roleInArchiveEn: 'Warlord defeated in Zhejiang during the Northern Expedition',
    archiveMentions: [
      {"archiveId": "MDL-HZ-001", "slugKey": "li-yunhan-qingdang-hangzhou", "noteZh": "记其部将孟昭月重据浙江。", "noteEn": "Sun’s general Meng Zhaoyue retook Zhejiang."},
      {
        archiveId: 'MDL-BIO-001',
        slugKey: M_BIO_001,
        noteZh: '悼文记马东林在孙传芳军溃退之际组织西湖农民别动队破坏孙军。',
        noteEn: 'Essay notes Ma Donglin led West Lake peasant detachments to disrupt Sun’s retreating forces.',
      },
      {
        archiveId: 'MDL-DOC-001',
        slugKey: M_DOC_001,
        noteZh: '呈文开篇称「浙省自軍閥孫傳芳被驅逐以後，省政府已正式成立」。',
        noteEn: 'Petition opens by citing Zhejiang’s transition after Sun Chuanfang’s expulsion.',
      },
    ],
    summaryZh: [
      {
        text: '孙传芳（1885年4月17日—1935年11月13日），字馨远，山东泰安人，中华民国北京政府军上将，曾统辖东南五省（含浙江），北伐期间败退。',
        origin: '中文维基百科〈孫傳芳〉',
        originUrl: 'https://zh.wikipedia.org/wiki/%E5%AD%AB%E5%82%B3%E8%8A%B3',
      },
      {
        text: '1935年11月在天津遇刺身亡。',
        origin: '中文维基百科〈孫傳芳〉',
        originUrl: 'https://zh.wikipedia.org/wiki/%E5%AD%AB%E5%82%B3%E8%8A%B3',
      },
      {"text":"1927年3月南京失守后，其势力仅剩长江以北的江苏地区；1935年在天津刺杀他的是为父报仇的施剑翘。","origin":"中文维基百科〈孫傳芳〉","originUrl":"https://zh.wikipedia.org/wiki/%E5%AD%AB%E5%82%B3%E8%8A%B3"},
    ],
    summaryEn: [
      {
        text: 'Sun Chuanfang (April 17, 1885 – November 13, 1935), courtesy name Xinyuan, was a Beiyang Army general who controlled southeastern China including Zhejiang prior to his defeat by the Northern Expedition.',
        origin: 'Chinese & English Wikipedia, “Sun Chuanfang”',
        originUrl: 'https://en.wikipedia.org/wiki/Sun_Chuanfang',
      },
      {
        text: 'He was assassinated in Tianjin in November 1935.',
        origin: 'English Wikipedia, “Sun Chuanfang”',
        originUrl: 'https://en.wikipedia.org/wiki/Sun_Chuanfang',
      },
      {"text":"After losing Nanjing in March 1927 he held only the part of Jiangsu north of the Yangtze; his assassin in 1935 was Shi Jianqiao, avenging her father.","origin":"Chinese Wikipedia, “孫傳芳”","originUrl":"https://zh.wikipedia.org/wiki/%E5%AD%AB%E5%82%B3%E8%8A%B3"},
    ],
    externalLinks: [
      {
        labelZh: '中文维基百科：孫傳芳',
        labelEn: 'Wikipedia (ZH): Sun Chuanfang',
        url: 'https://zh.wikipedia.org/wiki/%E5%AD%AB%E5%82%B3%E8%8A%B3',
        kind: 'wikipedia-zh',
      },
      {
        labelZh: '英文维基百科：Sun Chuanfang',
        labelEn: 'Wikipedia (EN): Sun Chuanfang',
        url: 'https://en.wikipedia.org/wiki/Sun_Chuanfang',
        kind: 'wikipedia-en',
      },
    ],
  },
  {
    slug: 'zhang-lie',
    nameZh: '章烈',
    nameEn: 'Zhang Lie',
    aliasesZh: '字一定；《时报》1928年1月27日作“章一定”',
    aliasesEn: 'Courtesy name Yiding; “章一定” in Shibao, January 27, 1928',
    lifespanZh: '1889年—1945年',
    lifespanEn: '1889 – 1945',
    group: 'officials-opponents',
    wikiStatus: 'reference',
    roleInArchiveZh: '浙江省会公安局长（代表团请愿要求撤换对象）',
    roleInArchiveEn: 'Zhejiang Provincial Capital Public Security Director (target of dismissal petition)',
    archiveMentions: [
      {"archiveId":"MDL-DOC-009","slugKey":"1928-01-27-shibao-arrest-report","noteZh":"《时报》作“章一定局长”，记其派探员到岳坟捕获马东林等三人。","noteEn":"Named as “Chief Zhang Yiding”; sent detectives who seized Ma Donglin and two others at Yuefen."},
      {"archiveId":"MDL-DOC-004","slugKey":"1928-01-28-minguo-ribao-arrest-report","noteZh":"以市公安局长身份派队到马东林家缉拿。","noteEn":"As city police chief, sent a squad to make arrests at Ma Donglin’s home."},
      {
        archiveId: 'MDL-HZ-001',
        slugKey: M_HZ_001,
        noteZh: '记其在杭州1927年3月冲突中的处置。',
        noteEn: 'Account of his actions in the Hangzhou clashes of March 1927.',
      },
      {
        archiveId: 'MDL-DOC-003',
        slugKey: M_DOC_003,
        noteZh: '1927年4月1日杭州代表团请愿撤换公安局长章烈。',
        noteEn: 'April 1, 1927 Hangzhou delegates petitioned for his removal.',
      },
      {
        archiveId: 'MDL-DOC-001',
        slugKey: M_DOC_001,
        noteZh: '呈文与复工条例控其纵容职工联合会并指挥巡察队弹压群众，要求撤换惩办。',
        noteEn: 'Named in the petition and strike demands accusing him of backing the Workers’ Federation and ordering police action against demonstrators.',
      },
    ],
    summaryZh: [
      {
        text: '章烈（1889—1945），浙江富阳（原新登）人，尚无独立维基百科传记条目，但抗日战争纪念网与维基文库《申报》有明确记载。',
        origin: '抗日战争纪念网与维基文库《申报》检索',
        originUrl: 'https://m.krzzjn.com/show-1495-73080.html',
      },
      {
        text: '毕业于保定军校第三期，曾任黄埔军校步科考官；1927年随东路先遣军入浙下杭州，出任浙江省会公安局长，同年7月前后卸任。',
        origin: '抗日战争纪念网〈章烈〉及维基文库《申报》1927年7月26日',
        originUrl: 'https://m.krzzjn.com/show-1495-73080.html',
      },
      {"text":"章烈字一定，杭州卸任后历任南京下关公安分局局长、武进及辉县县长，抗战时期任陕西行政督察专员，1941年因病辞职，后在西安病逝。","origin":"〈黄埔军校第一二期步科考官章烈〉，抗日战争纪念网，2018-05-09","originUrl":"https://m.krzzjn.com/show-1495-73080.html"},
      {"text":"1928年1月下旬的两份报纸仍称他为杭州公安局长，与“1927年7月前后卸任”的说法不合，是否离任后复职待查。","origin":"《时报》1928年1月27日（MDL-DOC-009）；《民国日报》1928年1月28日（MDL-DOC-004）"},
      {"text":"中共党史文章记，1927年3月31日他率军警冲入杭州湖滨抗议集会企图强行解散。","origin":"张守刚〈马东林：“人囚西湖，卧薪尝胆”〉，中共浙江省委党史和文献研究室（中国军网英烈纪念堂转载，2024-03-26）","originUrl":"http://www.81.cn/yljnt_208627/ylml/M_208642/16296654.html"},
    ],
    summaryEn: [
      {
        text: 'Zhang Lie (1889–1945), from Fuyang (formerly Xindeng), Zhejiang, has no standalone Wikipedia biography but is documented in military-history archives and 1927 Shenbao reports on Wikisource.',
        origin: 'KRZZJN military archive & Wikisource (Shenbao, July 26, 1927)',
        originUrl: 'https://m.krzzjn.com/show-1495-73080.html',
      },
      {
        text: 'A third-class graduate of the Baoding Military Academy and former Whampoa instructor, he entered Hangzhou with the Eastern Route Army in early 1927 and served as Zhejiang provincial capital Public Security Director until around July 1927.',
        origin: 'KRZZJN & Wikisource (Shenbao, July 26, 1927)',
        originUrl: 'https://m.krzzjn.com/show-1495-73080.html',
      },
      {"text":"Zhang Lie (courtesy name Yiding) later headed the Xiaguan police sub-bureau in Nanjing, served as magistrate of Wujin and Huixian, and was a regional inspector-commissioner in Shaanxi during the War of Resistance; he resigned for illness in 1941 and died in Xi’an.","origin":"Anti-Japanese War Memorial Net, May 9, 2018","originUrl":"https://m.krzzjn.com/show-1495-73080.html"},
      {"text":"Two newspapers of late January 1928 still call him Hangzhou police chief, which does not fit the statement that he left office around July 1927; whether he returned to the post is unverified.","origin":"Shibao, January 27, 1928 (MDL-DOC-009); Minguo Ribao, January 28, 1928 (MDL-DOC-004)"},
      {"text":"A CCP party-history article records that on March 31, 1927 he led police into the protest rally at the Hangzhou lakeside and tried to break it up.","origin":"Zhang Shougang, biography of Ma Donglin, CCP Zhejiang Party History Research Office (China Military Online, Mar. 26, 2024)","originUrl":"http://www.81.cn/yljnt_208627/ylml/M_208642/16296654.html"},
    ],
    externalLinks: [
      {
        labelZh: '抗日战争纪念网：章烈生平',
        labelEn: 'KRZZJN Military Archive: Zhang Lie',
        url: 'https://m.krzzjn.com/show-1495-73080.html',
        kind: 'reference',
      },
      {
        labelZh: '维基文库：《申报》1927年7月26日（提及章烈）',
        labelEn: 'Wikisource: Shenbao, July 26, 1927 (mentions Zhang Lie)',
        url: 'https://zh.wikisource.org/wiki/%E7%94%B3%E5%A0%B1/1927/07/26',
        kind: 'wikisource',
      },
    ],
  },
  {
    slug: 'luo-weixiong',
    nameZh: '罗为雄',
    nameEn: 'Luo Weixiong',
    aliasesZh: '原报繁体：羅爲雄',
    aliasesEn: 'Traditional: 羅爲雄',
    lifespanZh: '1894年—1985年',
    lifespanEn: '1894 – 1985',
    group: 'officials-opponents',
    wikiStatus: 'reference',
    roleInArchiveZh: '东路总指挥部杭州留守主任',
    roleInArchiveEn: 'Eastern Route Army Hangzhou Garrison / Rear-Office Director',
    archiveMentions: [
      {
        archiveId: 'MDL-DOC-001',
        slugKey: M_DOC_001,
        noteZh: '〈东方社一日杭州电〉称其于3月30日与公安局长共以兵力解散总工会及纠察队。',
        noteEn: 'Oriental News Agency dispatch reports he acted with the Public Security Director on March 30 to dissolve the union and pickets by force.',
      },
    ],
    summaryZh: [
      {
        text: '罗为雄（1894—1985），广东大埔县人，目前无独立维基百科人物条目，见于抖音百科及韩国金弘壹将军国际学术会议资料等文献。',
        origin: '百科参考页面及公开文献检索',
        originUrl: 'https://m.baike.com/wikiid/84692562017907680',
      },
      {
        text: '保定陆军军官学校第六期毕业，国民革命军陆军中将；1927年北伐期间曾任东路总指挥部杭州留守主任、浙西警备副司令兼团长。',
        origin: '百科参考页面及历史资料汇编',
        originUrl: 'https://m.baike.com/wikiid/84692562017907680',
      },
    ],
    summaryEn: [
      {
        text: 'Luo Weixiong (1894–1985), from Dapu County, Guangdong, has no standalone Wikipedia biography but appears in online encyclopedias and historical conference documents.',
        origin: 'Online encyclopedia reference & archival search',
        originUrl: 'https://m.baike.com/wikiid/84692562017907680',
      },
      {
        text: 'A sixth-class graduate of the Baoding Military Academy and NRA lieutenant general, he served in 1927 as Eastern Route Army Hangzhou rear-office director and deputy commander of western Zhejiang garrison forces.',
        origin: 'Online encyclopedia reference & archival search',
        originUrl: 'https://m.baike.com/wikiid/84692562017907680',
      },
    ],
    externalLinks: [
      {
        labelZh: '百科参考：罗为雄',
        labelEn: 'Baike Reference: Luo Weixiong',
        url: 'https://m.baike.com/wikiid/84692562017907680',
        kind: 'reference',
      },
    ],
  },
  {
    slug: 'jin-ran',
    nameZh: '金然',
    nameEn: 'Jin Ran',
    group: 'officials-opponents',
    wikiStatus: 'archive-only',
    roleInArchiveZh: '杭州公安局侦探长（1928年1月）',
    roleInArchiveEn: 'Chief detective, Hangzhou Public Security Bureau (January 1928)',
    archiveMentions: [
      {"archiveId":"MDL-DOC-009","slugKey":"1928-01-27-shibao-arrest-report","noteZh":"以侦探长身份与局长章一定派探员到岳坟捕人。","noteEn":"As chief detective, sent men with Chief Zhang Yiding to make the arrests at Yuefen."},
    ],
    summaryZh: [
      {"text":"《时报》1928年1月27日报道，侦探长金然与公安局长章一定派探员十名到西湖岳坟，捕获马东林等三人。","origin":"《时报》1928年1月27日第一张第二版〈西湖岳坟马东林等被捕〉（MDL-DOC-009）"},
      {"text":"其生平本馆尚未查到其他资料。","origin":"本馆编者说明"},
    ],
    summaryEn: [
      {"text":"Shibao reported on January 27, 1928 that chief detective Jin Ran and police chief Zhang Yiding sent ten detectives to Yuefen, West Lake, who seized Ma Donglin and two others.","origin":"Shibao, Jan. 27, 1928, Sheet 1, p. 2, “Ma Donglin and Others of Yuefen, West Lake, Arrested” (MDL-DOC-009)"},
      {"text":"The archive has found nothing else on Jin’s life.","origin":"Archive editorial note"},
    ],
    externalLinks: [],
  },
  {
    slug: 'ma-wenche',
    nameZh: '马文车（马秘书处长）',
    nameEn: 'Ma Wenche (Chief of Secretariat Ma)',
    aliasesZh: '号心竹；《时事新报》仅称「馬秘書處長 / 馬處長」',
    aliasesEn: 'Shishi Xinbao prints “馬秘書處長” without a given name',
    lifespanZh: '1890年—1961年8月',
    lifespanEn: '1890 – Aug. 1961',
    group: 'officials-opponents',
    wikiStatus: 'wiki',
    roleInArchiveZh: '国民革命军总司令部秘书处处长（代蒋接见代表团）',
    roleInArchiveEn: 'Chief of the NRA General Headquarters Secretariat (received delegates on Chiang’s behalf)',
    archiveMentions: [
      {
        archiveId: 'MDL-DOC-003',
        slugKey: M_DOC_003,
        noteZh: '1927年4月1日受蒋总司令委派代见杭州代表团并允转达一切。',
        noteEn: 'Instructed by Chiang Kai-shek to receive the Hangzhou delegates on April 1, 1927, promising to convey their petition.',
      },
    ],
    summaryZh: [
      {
        text: '《时事新报》原文仅记「馬秘書處長」，未列全名；据民国职官与党史资料，1927年前后担任国民革命军总司令部秘书处处长者为马文车。',
        origin: '本馆 MDL-DOC-003 与中文维基百科〈马文车〉及公开党史资料比勘',
        originUrl: 'https://zh.wikipedia.org/wiki/%E9%A9%AC%E6%96%87%E8%BD%A6',
      },
      {
        text: '马文车（1890—1961年8月），号心竹，浙江东阳人，中国近代政治人物，曾任国民政府军事委员会秘书厅厅长、国民革命军总司令部秘书处处长等职。',
        origin: '中文维基百科〈马文车〉及党史文化网资料',
        originUrl: 'https://zh.wikipedia.org/wiki/%E9%A9%AC%E6%96%87%E8%BD%A6',
      },
      {"text":"《时报》1927年4月3日报道同一次谒见，写明由“秘書長馬文車代見”，可证《时事新报》所称的马秘书处长就是马文车。","origin":"《时报》1927年4月3日","originUrl":"https://archive.org/details/shibao-1927.04.03"},
      {"text":"他1911年毕业于浙江两级师范学堂，后赴日本法政大学留学，1925年起在黄埔军校、广州及国民政府军事系统任职。","origin":"中文维基百科〈马文车〉","originUrl":"https://zh.wikipedia.org/wiki/%E9%A9%AC%E6%96%87%E8%BD%A6"},
      {"text":"1927年他曾设法营救被张静江逮捕的褚辅成、沈钧儒。","origin":"中文维基百科〈马文车〉","originUrl":"https://zh.wikipedia.org/wiki/%E9%A9%AC%E6%96%87%E8%BD%A6"},
    ],
    summaryEn: [
      {
        text: 'Shishi Xinbao prints only “Chief of Secretariat Ma” without a given name; Republican-era office records identify Ma Wenche as Chief of the Secretariat at NRA General Headquarters in 1927.',
        origin: 'Archive record MDL-DOC-003 cross-referenced with Chinese Wikipedia (“马文车”)',
        originUrl: 'https://zh.wikipedia.org/wiki/%E9%A9%AC%E6%96%87%E8%BD%A6',
      },
      {
        text: 'Ma Wenche (1890 – August 1961), style name Xinzhu, from Dongyang, Zhejiang, was a modern Chinese political figure who held senior secretariat posts in the Nationalist military headquarters.',
        origin: 'Chinese Wikipedia, “马文车”',
        originUrl: 'https://zh.wikipedia.org/wiki/%E9%A9%AC%E6%96%87%E8%BD%A6',
      },
      {"text":"Reporting the same visit, Shibao of April 3, 1927 says that Secretary-General Ma Wenche received the delegates, which confirms who Shishi Xinbao’s “Secretariat Chief Ma” was.","origin":"Shibao, April 3, 1927","originUrl":"https://archive.org/details/shibao-1927.04.03"},
      {"text":"He graduated from the Zhejiang Two-Level Normal School in 1911, studied at Hosei University in Japan, and from 1925 held posts at Whampoa, in Guangzhou and in the Nationalist military administration.","origin":"Chinese Wikipedia, “马文车”","originUrl":"https://zh.wikipedia.org/wiki/%E9%A9%AC%E6%96%87%E8%BD%A6"},
      {"text":"In 1927 he tried to rescue Chu Fucheng and Shen Junru, who had been arrested on Zhang Jingjiang’s orders.","origin":"Chinese Wikipedia, “马文车”","originUrl":"https://zh.wikipedia.org/wiki/%E9%A9%AC%E6%96%87%E8%BD%A6"},
    ],
    externalLinks: [
      {
        labelZh: '中文维基百科：马文车',
        labelEn: 'Wikipedia (ZH): Ma Wenche',
        url: 'https://zh.wikipedia.org/wiki/%E9%A9%AC%E6%96%87%E8%BD%A6',
        kind: 'wikipedia-zh',
      },
    ],
  },
  {
    slug: 'du-zhenxiang',
    nameZh: '杜震乡',
    nameEn: 'Du Zhenxiang',
    aliasesZh: '4月2日报作「杜震卿」，4月3日报作「杜震鄉」',
    aliasesEn: 'Printed 杜震卿 on Apr. 2 and 杜震鄉 on Apr. 3, 1927',
    group: 'officials-opponents',
    wikiStatus: 'reference',
    roleInArchiveZh: '杭州总工会指认之东阳工界同乡会 / 职工联合会为首者',
    roleInArchiveEn: 'Named by the Hangzhou union as a leader of the rival Workers’ Federation',
    archiveMentions: [
      {
        archiveId: 'MDL-DOC-003',
        slugKey: M_DOC_003,
        noteZh: '报道作「杜震卿」，代表团请愿要求拘捕。',
        noteEn: 'Printed as 杜震卿; delegates petitioned for his arrest.',
      },
      {
        archiveId: 'MDL-DOC-001',
        slugKey: M_DOC_001,
        noteZh: '呈文、复工条例与致中央电均作「杜震鄉」，指控其组织工贼机关。',
        noteEn: 'Repeatedly named 杜震鄉 in the petition, strike demands, and Wuhan telegram.',
      },
    ],
    summaryZh: [
      {
        text: '杜震乡（又作杜震卿）目前在维基百科及公开权威人物库中均未检索到独立词条。',
        origin: '维基百科API与公开网页检索结果',
      },
      {
        text: '据本馆所藏《时事新报》1927年4月2日与3日报道，杭州总工会方面指其为东阳工界同乡会及职工联合会首要分子并呈请拘捕。',
        origin: '本馆 MDL-DOC-001、MDL-DOC-003',
      },
      {"text":"五卅运动期间，东阳旅省绅商杜震芗、张浩、赵伯苏组织东阳工界协会声援上海罢工，该会至1927年3月号称会员10万余人；陈希豪以此为基础组织杭州职工联合会和纠察队，与杭州总工会对抗。","origin":"王才友〈“丁惟汾系”与国民党派系政治〉，《历史研究》2026年第1期（中国历史研究院腾讯账号转载）","originUrl":"https://news.qq.com/rain/a/20260408A07K4Z00"},
      {"text":"1927年3月初，国民党东阳县党部的西山会议派人士联络张浩、杜震芗等东阳旅杭保守派，计划“清党”。","origin":"王才友〈中国共产党东阳党组织嵌入与革命发展的地方特质（1923—1928）〉，《近代史研究》2024年第4期","originUrl":"http://marxism.cass.cn/dsydj/202408/t20240814_5772021.shtml"},
    ],
    summaryEn: [
      {
        text: 'No independent biographical page for Du Zhenxiang (also printed Du Zhenqing) was found on Wikipedia or online historical reference databases.',
        origin: 'Wikipedia API & web search check',
      },
      {
        text: 'Shishi Xinbao reports from April 2–3, 1927 show the Hangzhou General Labor Union accusing him of organizing the rival Workers’ Federation and demanding his arrest.',
        origin: 'Archive records MDL-DOC-001 & MDL-DOC-003',
      },
      {"text":"During the May Thirtieth Movement, Du Zhenxiang, Zhang Hao and Zhao Bosu, Dongyang gentry-merchants living in Hangzhou, formed a Dongyang workers’ association that claimed over 100,000 members by March 1927; Chen Xihao built on it to set up the Hangzhou Workers’ Federation and pickets opposing the General Labor Union.","origin":"Wang Caiyou, “The Ding Weifen Group and KMT Factional Politics,” Historical Research 2026, no. 1 (reposted by the Chinese Academy of History)","originUrl":"https://news.qq.com/rain/a/20260408A07K4Z00"},
      {"text":"In early March 1927, Western Hills faction members of the Dongyang KMT organization contacted Zhang Hao, Du Zhenxiang and other Dongyang conservatives in Hangzhou to plan a party purge.","origin":"Wang Caiyou, article on the CCP organization in Dongyang, 1923–1928, Modern Chinese History Studies 2024, no. 4","originUrl":"http://marxism.cass.cn/dsydj/202408/t20240814_5772021.shtml"},
    ],
    externalLinks: [
      {"labelZh":"历史研究（2026）：“丁惟汾系”与国民党派系政治","labelEn":"Historical Research (2026): the Ding Weifen group","url":"https://news.qq.com/rain/a/20260408A07K4Z00","kind":"reference"},
      {"labelZh":"近代史研究（2024）：东阳党组织研究","labelEn":"Modern Chinese History Studies (2024): Dongyang","url":"http://marxism.cass.cn/dsydj/202408/t20240814_5772021.shtml","kind":"reference"}
    ],
  },
  {
    slug: 'zhang-hao',
    nameZh: '张浩',
    nameEn: 'Zhang Hao',
    aliasesZh: '原报异文：〈总罢工决定办法〉作「張濠」，下文作「張浩」（注：非化名张浩的林育英）',
    aliasesEn: 'Also printed 張濠; distinct from CCP leader Lin Yuying (alias Zhang Hao)',
    group: 'officials-opponents',
    wikiStatus: 'reference',
    roleInArchiveZh: '杭州总工会指认之东阳工界同乡会 / 职工联合会骨干',
    roleInArchiveEn: 'Named by the Hangzhou union as a rival Workers’ Federation leader',
    archiveMentions: [
      {
        archiveId: 'MDL-DOC-001',
        slugKey: M_DOC_001,
        noteZh: '见于〈总罢工决定办法〉（作「張濠」）、〈代表上总司令文〉及〈各团体致中央电〉。',
        noteEn: 'Listed in the strike demands (as 張濠), petition, and Wuhan telegram.',
      },
    ],
    summaryZh: [
      {
        text: '本馆1927年《时事新报》所指杭州「张浩」（异文作「张濠」，原报括号内有「贿选」字样），目前尚无经核实的独立维基百科个人词条。',
        origin: '本馆 MDL-DOC-001 及维基百科消歧义页比勘',
      },
      {
        text: '维基百科〈张浩〉消歧义页虽列有多位同名人物（如林育英化名张浩），但均不能确认为本件所述杭州工潮中的张浩，故暂归仅见本馆条目。',
        origin: '维基百科API检索与本馆考订说明',
      },
      {"text":"五卅运动期间，东阳旅省绅商杜震芗、张浩、赵伯苏组织东阳工界协会声援上海罢工，该会至1927年3月号称会员10万余人；陈希豪以此为基础组织杭州职工联合会和纠察队，与杭州总工会对抗。","origin":"王才友〈“丁惟汾系”与国民党派系政治〉，《历史研究》2026年第1期（中国历史研究院腾讯账号转载）","originUrl":"https://news.qq.com/rain/a/20260408A07K4Z00"},
      {"text":"1927年3月初，国民党东阳县党部的西山会议派人士联络张浩、杜震芗等东阳旅杭保守派，计划“清党”。","origin":"王才友〈中国共产党东阳党组织嵌入与革命发展的地方特质（1923—1928）〉，《近代史研究》2024年第4期","originUrl":"http://marxism.cass.cn/dsydj/202408/t20240814_5772021.shtml"},
    ],
    summaryEn: [
      {
        text: 'No verified standalone Wikipedia biography corresponds to the Hangzhou “Zhang Hao” (also printed Zhang Hao / 張濠, noted near the truncated phrase “bribed election”) named in MDL-DOC-001.',
        origin: 'Archive record MDL-DOC-001 & Wikipedia disambiguation check',
      },
      {
        text: 'Although Wikipedia lists several namesakes (including CCP leader Lin Yuying’s alias), none can be confirmed as this individual, so the entry remains archive-only.',
        origin: 'Wikipedia API check & editorial verification',
      },
      {"text":"During the May Thirtieth Movement, Du Zhenxiang, Zhang Hao and Zhao Bosu, Dongyang gentry-merchants living in Hangzhou, formed a Dongyang workers’ association that claimed over 100,000 members by March 1927; Chen Xihao built on it to set up the Hangzhou Workers’ Federation and pickets opposing the General Labor Union.","origin":"Wang Caiyou, “The Ding Weifen Group and KMT Factional Politics,” Historical Research 2026, no. 1 (reposted by the Chinese Academy of History)","originUrl":"https://news.qq.com/rain/a/20260408A07K4Z00"},
      {"text":"In early March 1927, Western Hills faction members of the Dongyang KMT organization contacted Zhang Hao, Du Zhenxiang and other Dongyang conservatives in Hangzhou to plan a party purge.","origin":"Wang Caiyou, article on the CCP organization in Dongyang, 1923–1928, Modern Chinese History Studies 2024, no. 4","originUrl":"http://marxism.cass.cn/dsydj/202408/t20240814_5772021.shtml"},
    ],
    externalLinks: [
      {"labelZh":"历史研究（2026）：“丁惟汾系”与国民党派系政治","labelEn":"Historical Research (2026): the Ding Weifen group","url":"https://news.qq.com/rain/a/20260408A07K4Z00","kind":"reference"},
      {"labelZh":"近代史研究（2024）：东阳党组织研究","labelEn":"Modern Chinese History Studies (2024): Dongyang","url":"http://marxism.cass.cn/dsydj/202408/t20240814_5772021.shtml","kind":"reference"}
    ],
  },
  {
    slug: 'zhao-bosu',
    nameZh: '赵伯素',
    nameEn: 'Zhao Bosu',
    aliasesZh: '原报繁体：趙伯素',
    aliasesEn: 'Traditional: 趙伯素',
    group: 'officials-opponents',
    wikiStatus: 'reference',
    roleInArchiveZh: '杭州总工会指认之职工联合会骨干',
    roleInArchiveEn: 'Named by the Hangzhou union as a rival Workers’ Federation figure',
    archiveMentions: [
      {
        archiveId: 'MDL-DOC-001',
        slugKey: M_DOC_001,
        noteZh: '见于〈代表上总司令文〉、〈总罢工决定办法〉与〈各团体致中央电〉。',
        noteEn: 'Listed in the petition, strike demands, and Wuhan telegram.',
      },
    ],
    summaryZh: [
      {
        text: '赵伯素目前在维基百科及公开权威人物库中均未检索到独立传记词条。',
        origin: '维基百科API与公开网页检索结果',
      },
      {
        text: '据本馆 MDL-DOC-001，杭州总工会方面在呈文、复工条例与致武汉电中均点名要求严办赵伯素。',
        origin: '本馆 MDL-DOC-001',
      },
      {"text":"五卅运动期间，东阳旅省绅商杜震芗、张浩、赵伯苏组织东阳工界协会声援上海罢工，该会至1927年3月号称会员10万余人；陈希豪以此为基础组织杭州职工联合会和纠察队，与杭州总工会对抗。","origin":"王才友〈“丁惟汾系”与国民党派系政治〉，《历史研究》2026年第1期（中国历史研究院腾讯账号转载）","originUrl":"https://news.qq.com/rain/a/20260408A07K4Z00"},
    ],
    summaryEn: [
      {
        text: 'No standalone biographical entry for Zhao Bosu was found on Wikipedia or online historical reference sites.',
        origin: 'Wikipedia API & web search check',
      },
      {
        text: 'In MDL-DOC-001, the Hangzhou General Labor Union names Zhao Bosu among the rival leaders whose arrest it demanded.',
        origin: 'Archive record MDL-DOC-001',
      },
      {"text":"During the May Thirtieth Movement, Du Zhenxiang, Zhang Hao and Zhao Bosu, Dongyang gentry-merchants living in Hangzhou, formed a Dongyang workers’ association that claimed over 100,000 members by March 1927; Chen Xihao built on it to set up the Hangzhou Workers’ Federation and pickets opposing the General Labor Union.","origin":"Wang Caiyou, “The Ding Weifen Group and KMT Factional Politics,” Historical Research 2026, no. 1 (reposted by the Chinese Academy of History)","originUrl":"https://news.qq.com/rain/a/20260408A07K4Z00"},
    ],
    externalLinks: [
      {"labelZh":"历史研究（2026）：“丁惟汾系”与国民党派系政治","labelEn":"Historical Research (2026): the Ding Weifen group","url":"https://news.qq.com/rain/a/20260408A07K4Z00","kind":"reference"}
    ],
  },
  {
    slug: 'wang-weishi',
    nameZh: '王维时',
    nameEn: 'Wang Weishi',
    aliasesZh: '原报繁体：王維時',
    aliasesEn: 'Traditional: 王維時',
    group: 'officials-opponents',
    wikiStatus: 'archive-only',
    roleInArchiveZh: '杭州总工会指认之旧官僚 / 贿选议员',
    roleInArchiveEn: 'Named by the Hangzhou union as a former official / “bribed-election” assemblyman',
    archiveMentions: [
      {
        archiveId: 'MDL-DOC-001',
        slugKey: M_DOC_001,
        noteZh: '〈来沪代表之报告〉与〈代表上总司令文〉指控其操纵职工联合会并要求逮捕。',
        noteEn: 'Accused in the delegation report and petition of backing the Workers’ Federation.',
      },
    ],
    summaryZh: [
      {
        text: '王维时目前在维基百科及公开权威人物库中尚无独立传记词条。',
        origin: '维基百科API与公开网页检索结果',
      },
      {
        text: '据本馆 MDL-DOC-001，梁子光在记者招待会上称其为“旧官僚及贿选议员”，呈文亦列其名请予逮捕。',
        origin: '本馆 MDL-DOC-001',
      },
    ],
    summaryEn: [
      {
        text: 'No independent biographical page for Wang Weishi was found on Wikipedia or online historical reference databases.',
        origin: 'Wikipedia API & web search check',
      },
      {
        text: 'In MDL-DOC-001, Liang Ziguang describes him as a former official and “bribed-election assemblyman,” and the petition requests his arrest.',
        origin: 'Archive record MDL-DOC-001',
      },
    ],
    externalLinks: [],
  },
  {
    slug: 'lu-zijing',
    nameZh: '卢子敬',
    nameEn: 'Lu Zijing',
    aliasesZh: '原报繁体：盧子敬（注：非唐代同名官吏卢承礼字子敬）',
    aliasesEn: 'Traditional: 盧子敬 (distinct from Tang official Lu Chengli, courtesy name Zijing)',
    group: 'officials-opponents',
    wikiStatus: 'archive-only',
    roleInArchiveZh: '杭州总工会呈文点名要求逮捕者',
    roleInArchiveEn: 'Named in the Hangzhou union petition for arrest',
    archiveMentions: [
      {
        archiveId: 'MDL-DOC-001',
        slugKey: M_DOC_001,
        noteZh: '〈代表上总司令文〉列为东阳工界同乡会 / 职工联合会相关人物并请逮捕。',
        noteEn: 'Named in the petition among those associated with the rival Workers’ Federation.',
      },
    ],
    summaryZh: [
      {
        text: '卢子敬目前在维基百科及公开权威人物库中尚无对应近代人物词条（维基百科同名跳转仅指唐代卢承礼）。',
        origin: '维基百科API检索与本馆辨析',
      },
      {
        text: '其姓名仅见于本馆 MDL-DOC-001 〈代表上总司令文〉所列被指控人物名单中。',
        origin: '本馆 MDL-DOC-001',
      },
    ],
    summaryEn: [
      {
        text: 'No modern biographical page exists for Lu Zijing (Wikipedia’s redirect points only to a 7th-century Tang official).',
        origin: 'Wikipedia API check & disambiguation',
      },
      {
        text: 'He appears in this archive solely inside the list of rival figures named for arrest in the April 1927 petition (MDL-DOC-001).',
        origin: 'Archive record MDL-DOC-001',
      },
    ],
    externalLinks: [],
  },

  // =========================================================================
  // Group 4: KMT Central Supervisory Committee Signatories (kmt-committee) — 8
  // =========================================================================
  {
    slug: 'deng-zeru',
    nameZh: '邓泽如',
    nameEn: 'Deng Zeru',
    aliasesZh: '原名邓恩，号愚翁',
    aliasesEn: 'Birth name Deng En, style name Yuweng',
    lifespanZh: '1869年3月19日—1934年12月19日',
    lifespanEn: 'Mar. 19, 1869 – Dec. 19, 1934',
    group: 'kmt-committee',
    wikiStatus: 'wiki',
    roleInArchiveZh: '国民党中央监察委员（〈护党救国通电〉署名首位）',
    roleInArchiveEn: 'KMT Central Supervisory Committee member (first signatory of the April 9, 1927 telegram)',
    archiveMentions: [
      {
        archiveId: 'MDL-DOC-002',
        slugKey: M_DOC_002,
        noteZh: '1927年4月9日〈监察委员会护党救国通电〉首位署名者。',
        noteEn: 'First signatory of the April 9, 1927 “Save the Party and Nation” telegram.',
      },
    ],
    summaryZh: [
      {
        text: '邓泽如（1869年3月19日—1934年12月19日），原名邓恩，号愚翁，广东江门人，马来西亚华侨，中国民主革命家及中华民国政治人物。',
        origin: '中文维基百科〈鄧澤如〉',
        originUrl: 'https://zh.wikipedia.org/wiki/%E9%84%A7%E6%BE%A4%E5%A6%82',
      },
      {"text":"1924年6月他与张继、谢持以中央监察委员名义提出弹劾共产党案。","origin":"中文维基百科〈鄧澤如〉","originUrl":"https://zh.wikipedia.org/wiki/%E9%84%A7%E6%BE%A4%E5%A6%82"},
      {"text":"1927年5月以他为首的清党委员会成立，颁布《清党条例》。","origin":"中文维基百科〈鄧澤如〉","originUrl":"https://zh.wikipedia.org/wiki/%E9%84%A7%E6%BE%A4%E5%A6%82"},
    ],
    summaryEn: [
      {
        text: 'Deng Zeru (March 19, 1869 – December 19, 1934), born Deng En in Jiangmen, Guangdong, was a Malaysian-Chinese revolutionary financier and senior Republic of China political figure.',
        origin: 'Chinese Wikipedia, “鄧澤如”',
        originUrl: 'https://zh.wikipedia.org/wiki/%E9%84%A7%E6%BE%A4%E5%A6%82',
      },
      {"text":"In June 1924, with Zhang Ji and Xie Chi, he filed a Central Supervisory Committee impeachment of the Communists.","origin":"Chinese Wikipedia, “鄧澤如”","originUrl":"https://zh.wikipedia.org/wiki/%E9%84%A7%E6%BE%A4%E5%A6%82"},
      {"text":"In May 1927 he headed the newly formed Party Purge Committee, which issued purge regulations.","origin":"Chinese Wikipedia, “鄧澤如”","originUrl":"https://zh.wikipedia.org/wiki/%E9%84%A7%E6%BE%A4%E5%A6%82"},
    ],
    externalLinks: [
      {
        labelZh: '中文维基百科：鄧澤如',
        labelEn: 'Wikipedia (ZH): Deng Zeru',
        url: 'https://zh.wikipedia.org/wiki/%E9%84%A7%E6%BE%A4%E5%A6%82',
        kind: 'wikipedia-zh',
      },
    ],
  },
  {
    slug: 'huang-shaohong',
    nameZh: '黄绍竑',
    nameEn: 'Huang Shaohong',
    aliasesZh: '原报作「黃紹雄」，字季宽',
    aliasesEn: 'Printed 黃紹雄; courtesy name Jikuan',
    lifespanZh: '1895年12月1日—1966年8月31日',
    lifespanEn: 'Dec. 1, 1895 – Aug. 31, 1966',
    group: 'kmt-committee',
    wikiStatus: 'wiki',
    roleInArchiveZh: '国民党中央监察委员（〈护党救国通电〉署名者）',
    roleInArchiveEn: 'KMT Central Supervisory Committee member (April 9, 1927 telegram signatory)',
    archiveMentions: [
      {"archiveId": "MDL-DOC-005", "slugKey": "wu-zhihui-1927-petition", "noteZh": "第94页以字“季宽”提及。", "noteEn": "Mentioned by courtesy name Jikuan on p. 94."},
      {
        archiveId: 'MDL-DOC-002',
        slugKey: M_DOC_002,
        noteZh: '署名「黃紹雄」，列〈护党救国通电〉第2位。',
        noteEn: 'Signed as 黃紹雄, second among the eight committee signatories.',
      },
    ],
    summaryZh: [
      {
        text: '黄绍竑（1895年12月1日—1966年8月31日），又名绍雄，字季宽，广西容县人，新桂系三大巨头之一，中华民国陆军二级上将，曾任广西、浙江、湖北省主席及内政部长等职。',
        origin: '中文维基百科〈黃紹竑〉',
        originUrl: 'https://zh.wikipedia.org/wiki/%E9%BB%83%E7%B4%B9%E7%AB%91',
      },
    ],
    summaryEn: [
      {
        text: 'Huang Shaohong (December 1, 1895 – August 31, 1966), also known as Huang Shaoxiong, was a New Guangxi Clique general and politician who later served as provincial chairman of Guangxi, Zhejiang, and Hubei.',
        origin: 'Chinese & English Wikipedia, “Huang Shaohong”',
        originUrl: 'https://en.wikipedia.org/wiki/Huang_Shaohong',
      },
    ],
    externalLinks: [
      {
        labelZh: '中文维基百科：黃紹竑',
        labelEn: 'Wikipedia (ZH): Huang Shaohong',
        url: 'https://zh.wikipedia.org/wiki/%E9%BB%83%E7%B4%B9%E7%AB%91',
        kind: 'wikipedia-zh',
      },
      {
        labelZh: '英文维基百科：Huang Shaohong',
        labelEn: 'Wikipedia (EN): Huang Shaohong',
        url: 'https://en.wikipedia.org/wiki/Huang_Shaohong',
        kind: 'wikipedia-en',
      },
    ],
  },
  {
    slug: 'wu-zhihui',
    nameZh: '吴稚晖',
    nameEn: 'Wu Zhihui',
    aliasesZh: '原名吴敬恒，字稚晖',
    aliasesEn: 'Given name Wu Jingheng; style name Zhihui',
    lifespanZh: '1865年3月25日—1953年10月30日',
    lifespanEn: 'Mar. 25, 1865 – Oct. 30, 1953',
    group: 'kmt-committee',
    wikiStatus: 'wiki',
    roleInArchiveZh: '国民党中央监察委员（〈护党救国通电〉署名者）',
    roleInArchiveEn: 'KMT Central Supervisory Committee member (April 9, 1927 telegram signatory)',
    archiveMentions: [
      {"archiveId": "MDL-DOC-005", "slugKey": "wu-zhihui-1927-petition", "noteZh": "呈文作者。", "noteEn": "Author of the petition."},
      {
        archiveId: 'MDL-DOC-002',
        slugKey: M_DOC_002,
        noteZh: '列〈护党救国通电〉第3位署名委员。',
        noteEn: 'Third signatory of the April 9, 1927 telegram.',
      },
    ],
    summaryZh: [
      {
        text: '吴稚晖（1865年3月25日—1953年10月30日），本名敬恒，字稚晖，江苏武进人，中华民国政治人物、学者与国民党元老，1927年清党核心推动者之一。',
        origin: '中文维基百科〈吳稚暉〉',
        originUrl: 'https://zh.wikipedia.org/wiki/%E5%90%B3%E7%A8%9A%E6%9A%89',
      },
      {"text":"1927年3月28日上海中央监察委员会会议上，他与蔡元培、张静江、李石曾提出发动“护党救国”运动。","origin":"中文维基百科〈蔡元培〉","originUrl":"https://zh.wikipedia.org/wiki/%E8%94%A1%E5%85%83%E5%9F%B9"},
    ],
    summaryEn: [
      {
        text: 'Wu Zhihui (March 25, 1865 – October 30, 1953), born Wu Jingheng in Wujin, Jiangsu, was a Chinese linguist, anarchist thinker, and senior Kuomintang elder who played a central role in the 1927 purge.',
        origin: 'Chinese & English Wikipedia, “Wu Zhihui”',
        originUrl: 'https://en.wikipedia.org/wiki/Wu_Zhihui',
      },
      {"text":"At the Central Supervisory Committee meeting in Shanghai on March 28, 1927, he, Cai Yuanpei, Zhang Jingjiang and Li Shizeng proposed the campaign to “protect the party and save the nation.”","origin":"Chinese Wikipedia, “蔡元培”","originUrl":"https://zh.wikipedia.org/wiki/%E8%94%A1%E5%85%83%E5%9F%B9"},
    ],
    externalLinks: [
      {
        labelZh: '中文维基百科：吳稚暉',
        labelEn: 'Wikipedia (ZH): Wu Zhihui',
        url: 'https://zh.wikipedia.org/wiki/%E5%90%B3%E7%A8%9A%E6%9A%89',
        kind: 'wikipedia-zh',
      },
      {
        labelZh: '英文维基百科：Wu Zhihui',
        labelEn: 'Wikipedia (EN): Wu Zhihui',
        url: 'https://en.wikipedia.org/wiki/Wu_Zhihui',
        kind: 'wikipedia-en',
      },
    ],
  },
  {
    slug: 'li-shizeng',
    nameZh: '李石曾',
    nameEn: 'Li Shizeng',
    aliasesZh: '名煜瀛，字石曾',
    aliasesEn: 'Given name Li Yuying; style name Shizeng',
    lifespanZh: '1881年5月29日—1973年9月30日',
    lifespanEn: 'May 29, 1881 – Sept. 30, 1973',
    group: 'kmt-committee',
    wikiStatus: 'wiki',
    roleInArchiveZh: '国民党中央监察委员（〈护党救国通电〉署名者）',
    roleInArchiveEn: 'KMT Central Supervisory Committee member (April 9, 1927 telegram signatory)',
    archiveMentions: [
      {
        archiveId: 'MDL-DOC-002',
        slugKey: M_DOC_002,
        noteZh: '列〈护党救国通电〉第4位署名委员。',
        noteEn: 'Fourth signatory of the April 9, 1927 telegram.',
      },
    ],
    summaryZh: [
      {
        text: '李石曾（1881年5月29日—1973年9月30日），名煜瀛，字石曾，河北高阳人，中国社会教育家、故宫博物院及中法大学创建人之一，国民党元老。',
        origin: '中文维基百科〈李石曾〉',
        originUrl: 'https://zh.wikipedia.org/wiki/%E6%9D%8E%E7%9F%B3%E6%9B%BE',
      },
      {"text":"1927年3月28日上海中央监察委员会会议上，他与蔡元培、吴稚晖、张静江提出发动“护党救国”运动。","origin":"中文维基百科〈蔡元培〉","originUrl":"https://zh.wikipedia.org/wiki/%E8%94%A1%E5%85%83%E5%9F%B9"},
    ],
    summaryEn: [
      {
        text: 'Li Shizeng (May 29, 1881 – September 30, 1973), born Li Yuying in Gaoyang, Hebei, was a prominent educator, co-founder of the Palace Museum and Sino-French University, and Kuomintang elder.',
        origin: 'Chinese & English Wikipedia, “Li Shizeng”',
        originUrl: 'https://en.wikipedia.org/wiki/Li_Shizeng',
      },
      {"text":"On March 28, 1927 he joined Cai Yuanpei, Wu Zhihui and Zhang Jingjiang in proposing the campaign to “protect the party and save the nation.”","origin":"Chinese Wikipedia, “蔡元培”","originUrl":"https://zh.wikipedia.org/wiki/%E8%94%A1%E5%85%83%E5%9F%B9"},
    ],
    externalLinks: [
      {
        labelZh: '中文维基百科：李石曾',
        labelEn: 'Wikipedia (ZH): Li Shizeng',
        url: 'https://zh.wikipedia.org/wiki/%E6%9D%8E%E7%9F%B3%E6%9B%BE',
        kind: 'wikipedia-zh',
      },
      {
        labelZh: '英文维基百科：Li Shizeng',
        labelEn: 'Wikipedia (EN): Li Shizeng',
        url: 'https://en.wikipedia.org/wiki/Li_Shizeng',
        kind: 'wikipedia-en',
      },
    ],
  },
  {
    slug: 'cai-yuanpei',
    nameZh: '蔡元培',
    nameEn: 'Cai Yuanpei',
    aliasesZh: '字鹤卿、孑民',
    aliasesEn: 'Courtesy names Heqing, Jiemin',
    lifespanZh: '1868年1月11日—1940年3月5日',
    lifespanEn: 'Jan. 11, 1868 – Mar. 5, 1940',
    group: 'kmt-committee',
    wikiStatus: 'wiki',
    roleInArchiveZh: '国民党中央监察委员（〈护党救国通电〉署名者）',
    roleInArchiveEn: 'KMT Central Supervisory Committee member (April 9, 1927 telegram signatory)',
    archiveMentions: [
      {"archiveId": "MDL-HZ-002", "slugKey": "shao-yuanchong-diary-hangzhou-1927", "noteZh": "商浙省党务，4月24日到杭。", "noteEn": "Consulted on Zhejiang affairs; reached Hangzhou on April 24."},
      {"archiveId": "MDL-HZ-001", "slugKey": "li-yunhan-qingdang-hangzhou", "noteZh": "浙江临时政治会议组成人员。", "noteEn": "Member of the provisional political council of Zhejiang."},
      {
        archiveId: 'MDL-DOC-002',
        slugKey: M_DOC_002,
        noteZh: '列〈护党救国通电〉第5位署名委员。',
        noteEn: 'Fifth signatory of the April 9, 1927 telegram.',
      },
    ],
    summaryZh: [
      {
        text: '蔡元培（1868年1月11日—1940年3月5日），字孑民，浙江绍兴人，中国近代教育家、革命家、政治人物，曾任中华民国首任教育总长、北京大学校长及国民党中央监察委员。',
        origin: '中文维基百科〈蔡元培〉',
        originUrl: 'https://zh.wikipedia.org/wiki/%E8%94%A1%E5%85%83%E5%9F%B9',
      },
      {"text":"1927年3月28日他在上海主持中央监察委员会会议，与吴稚晖、张静江、李石曾提出发动“护党救国”运动。","origin":"中文维基百科〈蔡元培〉","originUrl":"https://zh.wikipedia.org/wiki/%E8%94%A1%E5%85%83%E5%9F%B9"},
    ],
    summaryEn: [
      {
        text: 'Cai Yuanpei (January 11, 1868 – March 5, 1940), from Shaoxing, Zhejiang, was a leading modern Chinese educator, Republic of China’s first Minister of Education, president of Peking University (1916–1927), and KMT Central Supervisory Committee member.',
        origin: 'Chinese & English Wikipedia, “Cai Yuanpei”',
        originUrl: 'https://en.wikipedia.org/wiki/Cai_Yuanpei',
      },
      {"text":"On March 28, 1927 he chaired a Central Supervisory Committee meeting in Shanghai at which he, Wu Zhihui, Zhang Jingjiang and Li Shizeng proposed a campaign to “protect the party and save the nation.”","origin":"Chinese Wikipedia, “蔡元培”","originUrl":"https://zh.wikipedia.org/wiki/%E8%94%A1%E5%85%83%E5%9F%B9"},
    ],
    externalLinks: [
      {
        labelZh: '中文维基百科：蔡元培',
        labelEn: 'Wikipedia (ZH): Cai Yuanpei',
        url: 'https://zh.wikipedia.org/wiki/%E8%94%A1%E5%85%83%E5%9F%B9',
        kind: 'wikipedia-zh',
      },
      {
        labelZh: '英文维基百科：Cai Yuanpei',
        labelEn: 'Wikipedia (EN): Cai Yuanpei',
        url: 'https://en.wikipedia.org/wiki/Cai_Yuanpei',
        kind: 'wikipedia-en',
      },
    ],
  },
  {
    slug: 'gu-yingfen',
    nameZh: '古应芬',
    nameEn: 'Gu Yingfen',
    aliasesZh: '字勷勤、湘芹',
    aliasesEn: 'Courtesy names Xiangqin',
    lifespanZh: '1873年—1931年10月28日',
    lifespanEn: '1873 – Oct. 28, 1931',
    group: 'kmt-committee',
    wikiStatus: 'wiki',
    roleInArchiveZh: '国民党中央监察委员（〈护党救国通电〉署名者）',
    roleInArchiveEn: 'KMT Central Supervisory Committee member (April 9, 1927 telegram signatory)',
    archiveMentions: [
      {
        archiveId: 'MDL-DOC-002',
        slugKey: M_DOC_002,
        noteZh: '列〈护党救国通电〉第6位署名委员。',
        noteEn: 'Sixth signatory of the April 9, 1927 telegram.',
      },
    ],
    summaryZh: [
      {
        text: '古应芬（1873年—1931年10月28日），字勷勤、又字湘芹，广东番禺人，中国民主革命家及中华民国政治人物。',
        origin: '中文维基百科〈古应芬〉',
        originUrl: 'https://zh.wikipedia.org/wiki/%E5%8F%A4%E5%BA%94%E8%8A%AC',
      },
      {"text":"1926年1月当选国民党第二届中央监察委员，1927年支持四一二清党，并在广州排除共产党人。","origin":"中文维基百科〈古应芬〉","originUrl":"https://zh.wikipedia.org/wiki/%E5%8F%A4%E5%BA%94%E8%8A%AC"},
    ],
    summaryEn: [
      {
        text: 'Gu Yingfen (1873 – October 28, 1931), from Panyu, Guangdong, was a Chinese revolutionary and senior Republic of China political figure.',
        origin: 'Chinese Wikipedia, “古应芬”',
        originUrl: 'https://zh.wikipedia.org/wiki/%E5%8F%A4%E5%BA%94%E8%8A%AC',
      },
      {"text":"Elected to the KMT Central Supervisory Committee in January 1926, he backed the April 1927 purge and carried it out against Communists in Guangzhou.","origin":"Chinese Wikipedia, “古应芬”","originUrl":"https://zh.wikipedia.org/wiki/%E5%8F%A4%E5%BA%94%E8%8A%AC"},
    ],
    externalLinks: [
      {
        labelZh: '中文维基百科：古应芬',
        labelEn: 'Wikipedia (ZH): Gu Yingfen',
        url: 'https://zh.wikipedia.org/wiki/%E5%8F%A4%E5%BA%94%E8%8A%AC',
        kind: 'wikipedia-zh',
      },
    ],
  },
  {
    slug: 'zhang-jingjiang',
    nameZh: '张静江',
    nameEn: 'Zhang Jingjiang',
    aliasesZh: '名张人杰，谱名增澄',
    aliasesEn: 'Also known as Zhang Renjie',
    lifespanZh: '1877年9月19日—1950年9月3日',
    lifespanEn: 'Sept. 19, 1877 – Sept. 3, 1950',
    group: 'kmt-committee',
    wikiStatus: 'wiki',
    roleInArchiveZh: '国民党中央监察委员（〈护党救国通电〉署名者）',
    roleInArchiveEn: 'KMT Central Supervisory Committee member (April 9, 1927 telegram signatory)',
    archiveMentions: [
      {"archiveId": "MDL-HZ-002", "slugKey": "shao-yuanchong-diary-hangzhou-1927", "noteZh": "4月24日到杭，出席政治分会与省政府成立。", "noteEn": "Reached Hangzhou on April 24 for the inaugurations."},
      {"archiveId": "MDL-HZ-001", "slugKey": "li-yunhan-qingdang-hangzhou", "noteZh": "记其（张人杰）联络夏超，并主持浙江临时政治会议。", "noteEn": "As Zhang Renjie, arranged contact with Xia Chao and headed Zhejiang’s provisional government."},
      {
        archiveId: 'MDL-DOC-002',
        slugKey: M_DOC_002,
        noteZh: '列〈护党救国通电〉第7位署名委员。',
        noteEn: 'Seventh signatory of the April 9, 1927 telegram.',
      },
    ],
    summaryZh: [
      {
        text: '张静江（1877年9月19日—1950年9月3日），字静江、人杰，浙江吴兴（今湖州南浔）人，国民党四大元老之一，历任中常会主席、浙江省政府主席等职。',
        origin: '中文维基百科〈張靜江〉',
        originUrl: 'https://zh.wikipedia.org/wiki/%E5%BC%B5%E9%9D%9C%E6%B1%9F',
      },
      {"text":"四一二后他任浙江省政府主席，主持省政及清党，1927年8月蒋介石下野后去职，1928年复任。","origin":"中文维基百科〈張靜江〉","originUrl":"https://zh.wikipedia.org/wiki/%E5%BC%B5%E9%9D%9C%E6%B1%9F"},
    ],
    summaryEn: [
      {
        text: 'Zhang Jingjiang (September 19, 1877 – September 3, 1950), also known as Zhang Renjie, from Nanxun, Zhejiang, was one of the Four Elders of the Kuomintang and later chairman of the Zhejiang provincial government.',
        origin: 'Chinese & English Wikipedia, “Zhang Renjie”',
        originUrl: 'https://en.wikipedia.org/wiki/Zhang_Renjie',
      },
      {"text":"After April 1927 he headed the Zhejiang provincial government and its party purge, left when Chiang stepped down in August 1927, and returned in 1928.","origin":"Chinese Wikipedia, “張靜江”","originUrl":"https://zh.wikipedia.org/wiki/%E5%BC%B5%E9%9D%9C%E6%B1%9F"},
    ],
    externalLinks: [
      {
        labelZh: '中文维基百科：張靜江',
        labelEn: 'Wikipedia (ZH): Zhang Jingjiang',
        url: 'https://zh.wikipedia.org/wiki/%E5%BC%B5%E9%9D%9C%E6%B1%9F',
        kind: 'wikipedia-zh',
      },
      {
        labelZh: '英文维基百科：Zhang Renjie',
        labelEn: 'Wikipedia (EN): Zhang Renjie',
        url: 'https://en.wikipedia.org/wiki/Zhang_Renjie',
        kind: 'wikipedia-en',
      },
    ],
  },
  {
    slug: 'chen-guofu',
    nameZh: '陈果夫',
    nameEn: 'Chen Guofu',
    aliasesZh: '名祖焘，字果夫',
    aliasesEn: 'Given name Zutao; courtesy name Guofu',
    lifespanZh: '1892年10月27日—1951年8月25日',
    lifespanEn: 'Oct. 27, 1892 – Aug. 25, 1951',
    group: 'kmt-committee',
    wikiStatus: 'wiki',
    roleInArchiveZh: '国民党中央监察委员（〈护党救国通电〉署名末位）',
    roleInArchiveEn: 'KMT Central Supervisory Committee member (final signatory of the April 9, 1927 telegram)',
    archiveMentions: [
      {
        archiveId: 'MDL-DOC-002',
        slugKey: M_DOC_002,
        noteZh: '列〈护党救国通电〉第8位署名委员。',
        noteEn: 'Eighth and final signatory of the April 9, 1927 telegram.',
      },
    ],
    summaryZh: [
      {
        text: '陈果夫（1892年10月27日—1951年8月25日），名祖焘，字果夫，浙江吴兴人，国民党右派核心人物，与其弟陈立夫长期掌管国民党组织与党务（合称“二陈”“CC系”）。',
        origin: '中文维基百科〈陳果夫〉',
        originUrl: 'https://zh.wikipedia.org/wiki/%E9%99%B3%E6%9E%9C%E5%A4%AB',
      },
      {"text":"1926年当选国民党第二届中央监察委员并代理中央组织部部长；1927年4月初与吴稚晖、张静江等提出弹劾共产党案。","origin":"中文维基百科〈陳果夫〉","originUrl":"https://zh.wikipedia.org/wiki/%E9%99%B3%E6%9E%9C%E5%A4%AB"},
    ],
    summaryEn: [
      {
        text: 'Chen Guofu (October 27, 1892 – August 25, 1951), from Wuxing, Zhejiang, was a key right-wing Kuomintang leader who with his brother Chen Lifu controlled party organization (“CC Clique”).',
        origin: 'Chinese & English Wikipedia, “Chen Guofu”',
        originUrl: 'https://en.wikipedia.org/wiki/Chen_Guofu',
      },
      {"text":"Elected to the Central Supervisory Committee in 1926 and acting head of the Organization Department, in early April 1927 he joined Wu Zhihui, Zhang Jingjiang and others in moving to impeach the Communists.","origin":"Chinese Wikipedia, “陳果夫”","originUrl":"https://zh.wikipedia.org/wiki/%E9%99%B3%E6%9E%9C%E5%A4%AB"},
    ],
    externalLinks: [
      {
        labelZh: '中文维基百科：陳果夫',
        labelEn: 'Wikipedia (ZH): Chen Guofu',
        url: 'https://zh.wikipedia.org/wiki/%E9%99%B3%E6%9E%9C%E5%A4%AB',
        kind: 'wikipedia-zh',
      },
      {
        labelZh: '英文维基百科：Chen Guofu',
        labelEn: 'Wikipedia (EN): Chen Guofu',
        url: 'https://en.wikipedia.org/wiki/Chen_Guofu',
        kind: 'wikipedia-en',
      },
    ],
  },

  // =========================================================================
  // Group 5: Adjacent Figures on April 1927 Qingdang List (qingdang-list) — 12
  // =========================================================================
  {
    slug: 'liu-ersong',
    nameZh: '刘尔崧',
    nameEn: 'Liu Ersong',
    aliasesZh: '原报繁体：劉爾崧；字季岳',
    aliasesEn: 'Traditional: 劉爾崧; courtesy name Jiyue',
    lifespanZh: '1899年—1927年4月15日',
    lifespanEn: '1899 – Apr. 15, 1927',
    group: 'qingdang-list',
    wikiStatus: 'wiki',
    roleInArchiveZh: '〈举发之共党名单〉同栏列名人（第1列）',
    roleInArchiveEn: 'Adjacent name on the April 9, 1927 denounced list (column 1)',
    archiveMentions: [
      {
        archiveId: 'MDL-DOC-002',
        slugKey: M_DOC_002,
        noteZh: '见于本馆节录之〈中央监察委员会举发之共党名单〉右下第1列。',
        noteEn: 'Listed in column 1 (lower right) of the excerpted denounced list.',
      },
    ],
    summaryZh: [
      {
        text: '刘尔崧（1899年—1927年4月15日），字季岳，广东紫金人，中共三大代表、中国共产党早期领导人。',
        origin: '中文维基百科〈刘尔崧〉',
        originUrl: 'https://zh.wikipedia.org/wiki/%E5%88%98%E5%B0%94%E5%B4%A7',
      },
      {"text":"1925年4月当选广州工人代表大会执行委员会主席，同年11月任国民党广东省党部执行委员、工人部部长。","origin":"中文维基百科〈刘尔崧〉","originUrl":"https://zh.wikipedia.org/wiki/%E5%88%98%E5%B0%94%E5%B4%A7"},
    ],
    summaryEn: [
      {
        text: 'Liu Ersong (1899 – April 15, 1927), from Zijin, Guangdong, was a delegate to the Third National Congress of the CCP and an early party leader.',
        origin: 'Chinese Wikipedia, “刘尔崧”',
        originUrl: 'https://zh.wikipedia.org/wiki/%E5%88%98%E5%B0%94%E5%B4%A7',
      },
      {"text":"He was elected chairman of the executive committee of the Guangzhou Workers’ Delegates Congress in April 1925, and in November became an executive member and labour department head of the KMT Guangdong provincial party.","origin":"Chinese Wikipedia, “刘尔崧”","originUrl":"https://zh.wikipedia.org/wiki/%E5%88%98%E5%B0%94%E5%B4%A7"},
    ],
    externalLinks: [
      {
        labelZh: '中文维基百科：刘尔崧',
        labelEn: 'Wikipedia (ZH): Liu Ersong',
        url: 'https://zh.wikipedia.org/wiki/%E5%88%98%E5%B0%94%E5%B4%A7',
        kind: 'wikipedia-zh',
      },
    ],
  },
  {
    slug: 'lu-chen',
    nameZh: '陆沉',
    nameEn: 'Lu Chen',
    aliasesZh: '原报繁体：陸沈；原名卢斌',
    aliasesEn: 'Traditional: 陸沈; birth name Lu Bin',
    lifespanZh: '1900年—1941年',
    lifespanEn: '1900 – 1941',
    group: 'qingdang-list',
    wikiStatus: 'wiki',
    roleInArchiveZh: '〈举发之共党名单〉同栏列名人（第1列）',
    roleInArchiveEn: 'Adjacent name on the April 9, 1927 denounced list (column 1)',
    archiveMentions: [
      {
        archiveId: 'MDL-DOC-002',
        slugKey: M_DOC_002,
        noteZh: '见于本馆节录之〈中央监察委员会举发之共党名单〉右下第1列末。',
        noteEn: 'Listed at the end of column 1 (lower right) of the excerpted denounced list.',
      },
    ],
    summaryZh: [
      {
        text: '陆沉（1900—1941），原名卢斌，字吉珊，湖北黄冈人，中国共产党早期领导人，曾为安源工人运动及湖北农民运动领袖。',
        origin: '中文维基百科〈陆沉〉',
        originUrl: 'https://zh.wikipedia.org/wiki/%E9%99%86%E6%B2%89',
      },
      {"text":"1929年因参加“托陈取消派”被开除党籍，1935年加入中统，后在国民党任职。","origin":"中文维基百科〈陆沉〉","originUrl":"https://zh.wikipedia.org/wiki/%E9%99%86%E6%B2%89"},
      {"text":"1941年因国民党内部派系斗争，在山东莱阳被蓝衣社杀害。","origin":"中文维基百科〈陆沉〉","originUrl":"https://zh.wikipedia.org/wiki/%E9%99%86%E6%B2%89"},
    ],
    summaryEn: [
      {
        text: 'Lu Chen (1900–1941), born Lu Bin in Huanggang, Hubei, was an early CCP leader active in the Anyuan labor movement and Hubei peasant movement.',
        origin: 'Chinese Wikipedia, “陆沉”',
        originUrl: 'https://zh.wikipedia.org/wiki/%E9%99%86%E6%B2%89',
      },
      {"text":"He was expelled from the CCP in 1929 for joining the Trotskyist–Chen Duxiu opposition, joined the KMT’s Central Statistics intelligence organization in 1935, and later held KMT posts.","origin":"Chinese Wikipedia, “陆沉”","originUrl":"https://zh.wikipedia.org/wiki/%E9%99%86%E6%B2%89"},
      {"text":"In 1941 he was killed by the Blue Shirts in Laiyang, Shandong, amid factional struggle within the KMT.","origin":"Chinese Wikipedia, “陆沉”","originUrl":"https://zh.wikipedia.org/wiki/%E9%99%86%E6%B2%89"},
    ],
    externalLinks: [
      {
        labelZh: '中文维基百科：陆沉',
        labelEn: 'Wikipedia (ZH): Lu Chen',
        url: 'https://zh.wikipedia.org/wiki/%E9%99%86%E6%B2%89',
        kind: 'wikipedia-zh',
      },
    ],
  },
  {
    slug: 'wang-kun',
    nameZh: '王鲲',
    nameEn: 'Wang Kun',
    aliasesZh: '原报繁体：王鯤',
    aliasesEn: 'Traditional: 王鯤',
    lifespanZh: '1905年—1927年6月22日',
    lifespanEn: '1905 – June 22, 1927',
    group: 'qingdang-list',
    wikiStatus: 'reference',
    roleInArchiveZh: '〈举发之共党名单〉同栏列名人（第2列）· 宁波总工会首任会长',
    roleInArchiveEn: 'Adjacent name on the April 9, 1927 list (column 2) · First chairman of Ningbo General Labor Union',
    archiveMentions: [
      {
        archiveId: 'MDL-DOC-002',
        slugKey: M_DOC_002,
        noteZh: '见于本馆节录之〈中央监察委员会举发之共党名单〉右下第2列。',
        noteEn: 'Listed in column 2 (lower right) of the excerpted denounced list.',
      },
    ],
    summaryZh: [
      {
        text: '王鲲（1905—1927年6月22日），浙江奉化人，尚无独立维基百科传记条目，但中共中央党史和文献研究院及地方权威媒体均有详传。',
        origin: '中共中央党史和文献研究院网及维基百科API检索',
        originUrl: 'https://www.dswxyjy.org.cn/BIG5/n/2013/1113/c222137-23530243.html',
      },
      {
        text: '早年在宁波邮局任拣信工，1925年入党，1926—1927年任宁波总工会首任会长（委员长）及临时市政府劳动局长；1927年4月9日营救同仁时被捕，6月22日牺牲于宁波小校场。',
        origin: '中共中央党史和文献研究院网与中国宁波网',
        originUrl: 'https://www.dswxyjy.org.cn/BIG5/n/2013/1113/c222137-23530243.html',
      },
      {"text":"王鲲生于鄞县江东忠介街，原籍奉化大堰；1927年1月当选中共宁波地委职工运动委员会书记。","origin":"《宁波工人运动先驱王鲲》，《宁波晚报》/中国宁波网，2011-06-30","originUrl":"http://news.cnnb.com.cn/system/2011/06/30/006979656.shtml"},
      {"text":"王鲲烈士纪念馆与墓位于奉化大堰镇五份地村，纪念馆2005年建成。","origin":"《王鲲烈士纪念馆（宁波篇）》，中共中央党史和文献研究院网，2013-11-13","originUrl":"https://www.dswxyjy.org.cn/BIG5/n/2013/1113/c222137-23530243.html"},
    ],
    summaryEn: [
      {
        text: 'Wang Kun (1905 – June 22, 1927), from Fenghua, Zhejiang, has no standalone Wikipedia biography, though official CCP history publications and Ningbo media document his life in detail.',
        origin: 'CCP Institute of Party History and Literature & Wikipedia API check',
        originUrl: 'https://www.dswxyjy.org.cn/BIG5/n/2013/1113/c222137-23530243.html',
      },
      {
        text: 'A former Ningbo postal worker who joined the CCP in 1925, he became the first chairman of the Ningbo General Labor Union, was arrested on April 9, 1927 while trying to rescue detained colleagues, and was executed on June 22, 1927.',
        origin: 'CCP Institute of Party History and Literature & CNNB',
        originUrl: 'https://www.dswxyjy.org.cn/BIG5/n/2013/1113/c222137-23530243.html',
      },
      {"text":"Wang Kun was born on Zhongjie Street in Jiangdong, Yin county, with his family home in Dayan, Fenghua; in January 1927 he became secretary of the labour movement committee of the CCP Ningbo local committee.","origin":"“Wang Kun, pioneer of Ningbo’s labour movement” (Chinese), Ningbo Evening News / CNNB, 2011-06-30","originUrl":"http://news.cnnb.com.cn/system/2011/06/30/006979656.shtml"},
      {"text":"His memorial hall, completed in 2005, and his grave are in Wufendi village, Dayan, Fenghua.","origin":"“Wang Kun Martyr Memorial Hall” (Chinese), CCP Institute of Party History and Literature website, 2013-11-13","originUrl":"https://www.dswxyjy.org.cn/BIG5/n/2013/1113/c222137-23530243.html"},
    ],
    externalLinks: [
      {
        labelZh: '中共中央党史和文献研究院：王鲲烈士介绍',
        labelEn: 'CCP Party History Institute: Wang Kun biography',
        url: 'https://www.dswxyjy.org.cn/BIG5/n/2013/1113/c222137-23530243.html',
        kind: 'reference',
      },
      {
        labelZh: '中国宁波网：王鲲烈士事迹',
        labelEn: 'China Ningbo Net: Wang Kun memorial report',
        url: 'http://news.cnnb.com.cn/system/2011/06/30/006979656.shtml',
        kind: 'reference',
      },
    ],
  },
  {
    slug: 'huang-xiasheng',
    nameZh: '黄侠生',
    nameEn: 'Huang Xiasheng',
    aliasesZh: '原报繁体：黃俠生',
    aliasesEn: 'Traditional: 黃俠生',
    group: 'qingdang-list',
    wikiStatus: 'reference',
    roleInArchiveZh: '〈举发之共党名单〉同栏列名人（第1列首位）',
    roleInArchiveEn: 'Adjacent name on the April 9, 1927 denounced list (column 1)',
    archiveMentions: [
      {
        archiveId: 'MDL-DOC-002',
        slugKey: M_DOC_002,
        noteZh: '见于本馆节录之〈中央监察委员会举发之共党名单〉右下第1列首位。',
        noteEn: 'Listed first in column 1 (lower right) of the excerpted denounced list.',
      },
    ],
    summaryZh: [
      {
        text: '黄侠生尚无独立维基百科个人词条，但见于维基百科〈第一次国共合作年表 (1923年)〉与〈中国国民党清党〉条目。',
        origin: '中文维基百科相关年表与事件条目',
        originUrl: 'https://zh.wikipedia.org/wiki/%E7%AC%AC%E4%B8%80%E6%AC%A1%E5%9B%BD%E5%85%B1%E5%90%88%E4%BD%9C%E5%B9%B4%E8%A1%A8_(1923%E5%B9%B4)',
      },
      {
        text: '系早期广东工会及青年运动骨干之一，1927年4月被列入国民党中央监察委员会首批通缉名单。',
        origin: '中文维基百科〈第一次国共合作年表 (1923年)〉及〈中国国民党清党〉',
        originUrl: QINGDANG_WIKI_URL,
      },
      {"text":"1923年2月，黄侠生与张瑞成领导的广东工会联合会在广州成立。","origin":"中文维基百科〈第一次国共合作年表 (1923年)〉","originUrl":"https://zh.wikipedia.org/wiki/%E7%AC%AC%E4%B8%80%E6%AC%A1%E5%9B%BD%E5%85%B1%E5%90%88%E4%BD%9C%E5%B9%B4%E8%A1%A8_(1923%E5%B9%B4)"},
      {"text":"1927年4月16日南京国民政府所发通缉共产党首要名单（197人）中亦列有黄侠生。","origin":"中文维基百科〈中国国民党清党〉（名单转录，引李云汉《从容共到清党》）","originUrl":"https://zh.wikipedia.org/wiki/%E4%B8%AD%E5%9B%BD%E5%9B%BD%E6%B0%91%E5%85%9A%E6%B8%85%E5%85%9A"},
    ],
    summaryEn: [
      {
        text: 'Huang Xiasheng has no standalone Wikipedia biography, though he is referenced in Wikipedia’s 1923 First United Front timeline and the Kuomintang Purge article.',
        origin: 'Chinese Wikipedia timeline & event articles',
        originUrl: 'https://zh.wikipedia.org/wiki/%E7%AC%AC%E4%B8%80%E6%AC%A1%E5%9B%BD%E5%85%B1%E5%90%88%E4%BD%9C%E5%B9%B4%E8%A1%A8_(1923%E5%B9%B4)',
      },
      {
        text: 'He was an early Guangdong labor and youth organizer included in the April 1927 KMT Central Supervisory Committee denounced list.',
        origin: 'Chinese Wikipedia & MDL-DOC-002',
        originUrl: QINGDANG_WIKI_URL,
      },
      {"text":"In February 1923 the Guangdong Federation of Trade Unions, led by Zhang Ruicheng and Huang Xiasheng, was founded in Guangzhou.","origin":"Chinese Wikipedia, “第一次国共合作年表 (1923年)”","originUrl":"https://zh.wikipedia.org/wiki/%E7%AC%AC%E4%B8%80%E6%AC%A1%E5%9B%BD%E5%85%B1%E5%90%88%E4%BD%9C%E5%B9%B4%E8%A1%A8_(1923%E5%B9%B4)"},
      {"text":"The Nanjing Nationalist government’s wanted list of 197 people, issued on April 16, 1927, also includes him.","origin":"Chinese Wikipedia, “中国国民党清党” (transcribed list, citing Li Yunhan)","originUrl":"https://zh.wikipedia.org/wiki/%E4%B8%AD%E5%9B%BD%E5%9B%BD%E6%B0%91%E5%85%9A%E6%B8%85%E5%85%9A"},
    ],
    externalLinks: [
      {
        labelZh: '维基百科：第一次国共合作年表 (1923年)（提及）',
        labelEn: 'Wikipedia (ZH): First United Front Timeline 1923 (mentions Huang)',
        url: 'https://zh.wikipedia.org/wiki/%E7%AC%AC%E4%B8%80%E6%AC%A1%E5%9B%BD%E5%85%B1%E5%90%88%E4%BD%9C%E5%B9%B4%E8%A1%A8_(1923%E5%B9%B4)',
        kind: 'reference',
      },
      QINGDANG_EVENT_LINK,
    ],
  },
  {
    slug: 'li-huabai',
    nameZh: '李花白',
    nameEn: 'Li Huabai',
    aliasesZh: '原报繁体：李花白',
    aliasesEn: 'Traditional: 李花白',
    group: 'qingdang-list',
    wikiStatus: 'reference',
    roleInArchiveZh: '〈举发之共党名单〉同栏列名人（第1列）',
    roleInArchiveEn: 'Adjacent name on the April 9, 1927 denounced list (column 1)',
    archiveMentions: [
      {
        archiveId: 'MDL-DOC-002',
        slugKey: M_DOC_002,
        noteZh: '见于本馆节录之〈中央监察委员会举发之共党名单〉右下第1列。',
        noteEn: 'Listed in column 1 (lower right) of the excerpted denounced list.',
      },
    ],
    summaryZh: [
      {
        text: '李花白目前在维基百科及公开权威人物库中尚无独立传记词条，仅见于1927年4月清党举发名单。',
        origin: '维基百科API检索及本馆 MDL-DOC-002',
      },
      {"text":"1927年4月16日南京国民政府所发通缉共产党首要名单（197人）中亦列有李花白。","origin":"中文维基百科〈中国国民党清党〉（名单转录，引李云汉《从容共到清党》）","originUrl":"https://zh.wikipedia.org/wiki/%E4%B8%AD%E5%9B%BD%E5%9B%BD%E6%B0%91%E5%85%9A%E6%B8%85%E5%85%9A"},
    ],
    summaryEn: [
      {
        text: 'No standalone Wikipedia or authoritative biographical entry for Li Huabai was found; he appears here as a name on the April 1927 denounced list.',
        origin: 'Wikipedia API check & archive record MDL-DOC-002',
      },
      {"text":"The Nanjing Nationalist government’s wanted list of 197 people, issued on April 16, 1927, also includes Li Huabai.","origin":"Chinese Wikipedia, “中国国民党清党” (transcribed list, citing Li Yunhan)","originUrl":"https://zh.wikipedia.org/wiki/%E4%B8%AD%E5%9B%BD%E5%9B%BD%E6%B0%91%E5%85%9A%E6%B8%85%E5%85%9A"},
    ],
    externalLinks: [QINGDANG_EVENT_LINK],
  },
  {
    slug: 'li-guzhi',
    nameZh: '李汩之',
    nameEn: 'Li Guzhi',
    aliasesZh: '原报繁体：李汩之（网录名单亦作「李汨之」）',
    aliasesEn: 'Printed 李汩之 (online copies also transcribe 李汨之)',
    group: 'qingdang-list',
    wikiStatus: 'reference',
    roleInArchiveZh: '〈举发之共党名单〉同栏列名人（第2列）',
    roleInArchiveEn: 'Adjacent name on the April 9, 1927 denounced list (column 2)',
    archiveMentions: [
      {
        archiveId: 'MDL-DOC-002',
        slugKey: M_DOC_002,
        noteZh: '见于本馆节录之〈中央监察委员会举发之共党名单〉右下第2列首位。',
        noteEn: 'Listed first in column 2 (lower right) of the excerpted denounced list.',
      },
    ],
    summaryZh: [
      {
        text: '李汩之（网录亦作李汨之）目前在维基百科及公开权威人物库中尚无独立传记词条，仅见于1927年4月清党举发名单。',
        origin: '维基百科API检索及本馆 MDL-DOC-002',
      },
      {"text":"1927年4月16日南京国民政府所发通缉共产党首要名单（197人）中亦列有其名（作“李汨之”）。","origin":"中文维基百科〈中国国民党清党〉（名单转录，引李云汉《从容共到清党》）","originUrl":"https://zh.wikipedia.org/wiki/%E4%B8%AD%E5%9B%BD%E5%9B%BD%E6%B0%91%E5%85%9A%E6%B8%85%E5%85%9A"},
    ],
    summaryEn: [
      {
        text: 'No standalone Wikipedia or authoritative biographical entry for Li Guzhi (sometimes transcribed Li Mizhi) was located; he appears here on the April 1927 denounced list.',
        origin: 'Wikipedia API check & archive record MDL-DOC-002',
      },
      {"text":"The Nanjing Nationalist government’s wanted list of 197 people, issued on April 16, 1927, also includes him (transcribed 李汨之).","origin":"Chinese Wikipedia, “中国国民党清党” (transcribed list, citing Li Yunhan)","originUrl":"https://zh.wikipedia.org/wiki/%E4%B8%AD%E5%9B%BD%E5%9B%BD%E6%B0%91%E5%85%9A%E6%B8%85%E5%85%9A"},
    ],
    externalLinks: [QINGDANG_EVENT_LINK],
  },
  {
    slug: 'xu-guangwu',
    nameZh: '许广武',
    nameEn: 'Xu Guangwu',
    aliasesZh: '原报繁体：許廣武',
    aliasesEn: 'Traditional: 許廣武',
    group: 'qingdang-list',
    wikiStatus: 'reference',
    roleInArchiveZh: '〈举发之共党名单〉同栏列名人（第2列）',
    roleInArchiveEn: 'Adjacent name on the April 9, 1927 denounced list (column 2)',
    archiveMentions: [
      {
        archiveId: 'MDL-DOC-002',
        slugKey: M_DOC_002,
        noteZh: '见于本馆节录之〈中央监察委员会举发之共党名单〉右下第2列。',
        noteEn: 'Listed in column 2 (lower right) of the excerpted denounced list.',
      },
    ],
    summaryZh: [
      {
        text: '许广武目前在维基百科及公开权威人物库中尚无独立传记词条，仅见于1927年4月清党举发名单。',
        origin: '维基百科API检索及本馆 MDL-DOC-002',
      },
      {"text":"1927年4月16日南京国民政府所发通缉共产党首要名单（197人）中亦列有许广武。","origin":"中文维基百科〈中国国民党清党〉（名单转录，引李云汉《从容共到清党》）","originUrl":"https://zh.wikipedia.org/wiki/%E4%B8%AD%E5%9B%BD%E5%9B%BD%E6%B0%91%E5%85%9A%E6%B8%85%E5%85%9A"},
    ],
    summaryEn: [
      {
        text: 'No standalone Wikipedia or authoritative biographical entry for Xu Guangwu was located; he appears here on the April 1927 denounced list.',
        origin: 'Wikipedia API check & archive record MDL-DOC-002',
      },
      {"text":"The Nanjing Nationalist government’s wanted list of 197 people, issued on April 16, 1927, also includes Xu Guangwu.","origin":"Chinese Wikipedia, “中国国民党清党” (transcribed list, citing Li Yunhan)","originUrl":"https://zh.wikipedia.org/wiki/%E4%B8%AD%E5%9B%BD%E5%9B%BD%E6%B0%91%E5%85%9A%E6%B8%85%E5%85%9A"},
    ],
    externalLinks: [QINGDANG_EVENT_LINK],
  },
  {
    slug: 'hua-chong',
    nameZh: '华翀',
    nameEn: 'Hua Chong',
    aliasesZh: '原报繁体：華翀',
    aliasesEn: 'Traditional: 華翀',
    group: 'qingdang-list',
    wikiStatus: 'reference',
    roleInArchiveZh: '〈举发之共党名单〉同栏列名人（第2列末）',
    roleInArchiveEn: 'Adjacent name on the April 9, 1927 denounced list (column 2)',
    archiveMentions: [
      {
        archiveId: 'MDL-DOC-002',
        slugKey: M_DOC_002,
        noteZh: '见于本馆节录之〈中央监察委员会举发之共党名单〉右下第2列末。',
        noteEn: 'Listed at the end of column 2 (lower right) of the excerpted denounced list.',
      },
    ],
    summaryZh: [
      {
        text: '华翀目前在维基百科及公开权威人物库中尚无独立传记词条，仅见于1927年4月清党举发名单。',
        origin: '维基百科API检索及本馆 MDL-DOC-002',
      },
      {"text":"1927年4月16日南京国民政府所发通缉共产党首要名单（197人）中亦列有华翀。","origin":"中文维基百科〈中国国民党清党〉（名单转录，引李云汉《从容共到清党》）","originUrl":"https://zh.wikipedia.org/wiki/%E4%B8%AD%E5%9B%BD%E5%9B%BD%E6%B0%91%E5%85%9A%E6%B8%85%E5%85%9A"},
    ],
    summaryEn: [
      {
        text: 'No standalone Wikipedia or authoritative biographical entry for Hua Chong was located; he appears here on the April 1927 denounced list.',
        origin: 'Wikipedia API check & archive record MDL-DOC-002',
      },
      {"text":"The Nanjing Nationalist government’s wanted list of 197 people, issued on April 16, 1927, also includes Hua Chong.","origin":"Chinese Wikipedia, “中国国民党清党” (transcribed list, citing Li Yunhan)","originUrl":"https://zh.wikipedia.org/wiki/%E4%B8%AD%E5%9B%BD%E5%9B%BD%E6%B0%91%E5%85%9A%E6%B8%85%E5%85%9A"},
    ],
    externalLinks: [QINGDANG_EVENT_LINK],
  },
  {
    slug: 'wang-songshou',
    nameZh: '王崧寿',
    nameEn: 'Wang Songshou',
    aliasesZh: '原报繁体：王崧壽（网录亦作「王松寿」，注：非十六国西秦同名官吏）',
    aliasesEn: 'Printed 王崧壽 (online copies also transcribe 王松寿; distinct from the 4th-century official)',
    group: 'qingdang-list',
    wikiStatus: 'reference',
    roleInArchiveZh: '〈举发之共党名单〉同栏列名人（第3列首位）',
    roleInArchiveEn: 'Adjacent name on the April 9, 1927 denounced list (column 3)',
    archiveMentions: [
      {
        archiveId: 'MDL-DOC-002',
        slugKey: M_DOC_002,
        noteZh: '见于本馆节录之〈中央监察委员会举发之共党名单〉右下第3列首位。',
        noteEn: 'Listed first in column 3 (lower right) of the excerpted denounced list.',
      },
    ],
    summaryZh: [
      {
        text: '王崧寿（网录亦作王松寿）目前在维基百科及公开权威人物库中尚无对应近代人物词条（维基百科同名页面为十六国西秦人物）。',
        origin: '维基百科API检索与本馆 MDL-DOC-002 辨析',
      },
      {"text":"1927年4月16日南京国民政府所发通缉共产党首要名单（197人）中亦列有其名（作“王松寿”）。","origin":"中文维基百科〈中国国民党清党〉（名单转录，引李云汉《从容共到清党》）","originUrl":"https://zh.wikipedia.org/wiki/%E4%B8%AD%E5%9B%BD%E5%9B%BD%E6%B0%91%E5%85%9A%E6%B8%85%E5%85%9A"},
    ],
    summaryEn: [
      {
        text: 'No modern biographical page exists for Wang Songshou (Wikipedia’s matching title refers to an unrelated 4th-century Western Qin official).',
        origin: 'Wikipedia API check & archive record MDL-DOC-002',
      },
      {"text":"The Nanjing Nationalist government’s wanted list of 197 people, issued on April 16, 1927, also includes him (transcribed 王松寿).","origin":"Chinese Wikipedia, “中国国民党清党” (transcribed list, citing Li Yunhan)","originUrl":"https://zh.wikipedia.org/wiki/%E4%B8%AD%E5%9B%BD%E5%9B%BD%E6%B0%91%E5%85%9A%E6%B8%85%E5%85%9A"},
    ],
    externalLinks: [QINGDANG_EVENT_LINK],
  },
  {
    slug: 'qiu-xuexun',
    nameZh: '邱学训',
    nameEn: 'Qiu Xuexun',
    aliasesZh: '原报繁体：邱學訓',
    aliasesEn: 'Traditional: 邱學訓',
    group: 'qingdang-list',
    wikiStatus: 'reference',
    roleInArchiveZh: '〈举发之共党名单〉同栏列名人（第3列）',
    roleInArchiveEn: 'Adjacent name on the April 9, 1927 denounced list (column 3)',
    archiveMentions: [
      {
        archiveId: 'MDL-DOC-002',
        slugKey: M_DOC_002,
        noteZh: '见于本馆节录之〈中央监察委员会举发之共党名单〉右下第3列，紧靠宓维琮上方。',
        noteEn: 'Listed directly above Mi Weicong in column 3 (lower right) of the excerpted denounced list.',
      },
    ],
    summaryZh: [
      {
        text: '邱学训目前在维基百科及公开权威人物库中尚无独立传记词条，仅见于1927年4月清党举发名单。',
        origin: '维基百科API检索及本馆 MDL-DOC-002',
      },
      {"text":"1927年4月16日南京国民政府所发通缉共产党首要名单（197人）中亦列有邱学训。","origin":"中文维基百科〈中国国民党清党〉（名单转录，引李云汉《从容共到清党》）","originUrl":"https://zh.wikipedia.org/wiki/%E4%B8%AD%E5%9B%BD%E5%9B%BD%E6%B0%91%E5%85%9A%E6%B8%85%E5%85%9A"},
    ],
    summaryEn: [
      {
        text: 'No standalone Wikipedia or authoritative biographical entry for Qiu Xuexun was located; he appears here directly above Mi Weicong on the April 1927 denounced list.',
        origin: 'Wikipedia API check & archive record MDL-DOC-002',
      },
      {"text":"The Nanjing Nationalist government’s wanted list of 197 people, issued on April 16, 1927, also includes Qiu Xuexun.","origin":"Chinese Wikipedia, “中国国民党清党” (transcribed list, citing Li Yunhan)","originUrl":"https://zh.wikipedia.org/wiki/%E4%B8%AD%E5%9B%BD%E5%9B%BD%E6%B0%91%E5%85%9A%E6%B8%85%E5%85%9A"},
    ],
    externalLinks: [QINGDANG_EVENT_LINK],
  },
  {
    slug: 'liang-shaowen',
    nameZh: '梁绍文',
    nameEn: 'Liang Shaowen',
    aliasesZh: '原报繁体：梁紹文',
    aliasesEn: 'Traditional: 梁紹文',
    group: 'qingdang-list',
    wikiStatus: 'archive-only',
    roleInArchiveZh: '〈举发之共党名单〉同栏列名人（第4列）',
    roleInArchiveEn: 'Adjacent name on the April 9, 1927 denounced list (column 4)',
    archiveMentions: [
      {
        archiveId: 'MDL-DOC-002',
        slugKey: M_DOC_002,
        noteZh: '见于本馆节录之〈中央监察委员会举发之共党名单〉右下第4列，紧邻梁子光。',
        noteEn: 'Listed immediately below Liang Ziguang in column 4 (lower right) of the excerpted denounced list.',
      },
    ],
    summaryZh: [
      {
        text: '梁绍文目前在维基百科及公开权威人物库中尚无独立传记词条，仅见于1927年4月清党举发名单。',
        origin: '维基百科API检索及本馆 MDL-DOC-002',
      },
    ],
    summaryEn: [
      {
        text: 'No standalone Wikipedia or authoritative biographical entry for Liang Shaowen was located; he appears immediately next to Liang Ziguang on the April 1927 denounced list.',
        origin: 'Wikipedia API check & archive record MDL-DOC-002',
      },
    ],
    externalLinks: [QINGDANG_EVENT_LINK],
  },
  {
    slug: 'chen-dong',
    nameZh: '陈东',
    nameEn: 'Chen Dong',
    aliasesZh: '原报繁体：陳東（注：非宋代陈东或当代同名人物）',
    aliasesEn: 'Traditional: 陳東 (distinct from Song-dynasty and modern namesakes)',
    group: 'qingdang-list',
    wikiStatus: 'reference',
    roleInArchiveZh: '〈举发之共党名单〉同栏列名人（第4列末）',
    roleInArchiveEn: 'Adjacent name on the April 9, 1927 denounced list (column 4)',
    archiveMentions: [
      {
        archiveId: 'MDL-DOC-002',
        slugKey: M_DOC_002,
        noteZh: '见于本馆节录之〈中央监察委员会举发之共党名单〉右下第4列末。',
        noteEn: 'Listed at the end of column 4 (lower right) of the excerpted denounced list.',
      },
    ],
    summaryZh: [
      {
        text: '维基百科〈陳東〉消歧义页所列均为宋代太学生或当代人物，并无对应1927年清党名单中「陳東」的独立传记词条。',
        origin: '维基百科API检索与本馆 MDL-DOC-002 辨析',
      },
      {"text":"1927年4月16日南京国民政府所发通缉共产党首要名单（197人）中亦列有陈东。","origin":"中文维基百科〈中国国民党清党〉（名单转录，引李云汉《从容共到清党》）","originUrl":"https://zh.wikipedia.org/wiki/%E4%B8%AD%E5%9B%BD%E5%9B%BD%E6%B0%91%E5%85%9A%E6%B8%85%E5%85%9A"},
    ],
    summaryEn: [
      {
        text: 'Wikipedia’s disambiguation page for Chen Dong lists only a Song-dynasty figure and modern individuals; no standalone biography exists for the Chen Dong on the 1927 denounced list.',
        origin: 'Wikipedia API check & archive record MDL-DOC-002',
      },
      {"text":"The Nanjing Nationalist government’s wanted list of 197 people, issued on April 16, 1927, also includes a Chen Dong.","origin":"Chinese Wikipedia, “中国国民党清党” (transcribed list, citing Li Yunhan)","originUrl":"https://zh.wikipedia.org/wiki/%E4%B8%AD%E5%9B%BD%E5%9B%BD%E6%B0%91%E5%85%9A%E6%B8%85%E5%85%9A"},
    ],
    externalLinks: [QINGDANG_EVENT_LINK],
  },
  // People named on the publication pages (publishers)
  {
    "slug": "ma-xulun",
    "nameZh": "马叙伦",
    "nameEn": "Ma Xulun",
    "group": "publishers",
    "wikiStatus": "wiki",
    "roleInArchiveZh": "回忆录《我在六十岁以前》作者",
    "roleInArchiveEn": "Author of the memoir “Before I Was Sixty”",
    "archiveMentions": [
      {"archiveId": "MDL-HZ-002", "slugKey": "shao-yuanchong-diary-hangzhou-1927", "noteZh": "与邵元冲同赴杭州，任省政常务委员兼民政。", "noteEn": "Went to Hangzhou with Shao; standing member for civil affairs."},
      {
        "archiveId": "MDL-HZ-001",
        "slugKey": "li-yunhan-qingdang-hangzhou",
        "noteZh": "记其联络夏超，并组织浙江革命同志会；另记其担任中央监察委员会会议记录。",
        "noteEn": "Made contact with Xia Chao and formed a Zhejiang revolutionary comrades’ society. Also recorded as taking the Central Supervisory Committee minutes."
      }
    ],
    "summaryZh": [
      {
        "text": "马叙伦是语言文字学家、哲学家、教育家、书法家及政治人物。",
        "origin": "维基百科《马叙伦》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E9%A9%AC%E5%8F%99%E4%BC%A6"
      },
      {
        "text": "马叙伦1927年浙江省政府成立后兼任民政厅长，并在回忆录中记述清党决定的经过。",
        "origin": "《我在六十岁以前》书页第106页"
      },
      {"text":"1927年4月2日中央监察委员会在上海开会议决清党后，张静江于4月10日派马叙伦与蒋梦麟回杭州，主持浙江省政治分会。","origin":"中文维基百科〈马叙伦〉","originUrl":"https://zh.wikipedia.org/wiki/%E9%A9%AC%E5%8F%99%E4%BC%A6"}
    ],
    "summaryEn": [
      {
        "text": "Ma Xulun was a philologist, philosopher, educator, calligrapher and political figure.",
        "origin": "Chinese Wikipedia article on 马叙伦",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E9%A9%AC%E5%8F%99%E4%BC%A6"
      },
      {
        "text": "Ma Xulun headed civil affairs in the Zhejiang government formed in 1927 and recorded in a memoir how the purge was decided.",
        "origin": "“Before I Was Sixty,” printed p. 106"
      },
      {"text":"After the Central Supervisory Committee voted in Shanghai on April 2, 1927 to purge the Communists, Zhang Jingjiang on April 10 sent Ma Xulun and Jiang Menglin back to Hangzhou to run the Zhejiang political branch council.","origin":"Chinese Wikipedia, “马叙伦”","originUrl":"https://zh.wikipedia.org/wiki/%E9%A9%AC%E5%8F%99%E4%BC%A6"}
    ],
    "externalLinks": [
      {
        "labelZh": "维基百科：马叙伦",
        "labelEn": "Wikipedia (ZH): Ma Xulun",
        "url": "https://zh.wikipedia.org/zh-hans/%E9%A9%AC%E5%8F%99%E4%BC%A6",
        "kind": "wikipedia-zh"
      },
      {
        "labelZh": "英文维基百科：Ma Xulun",
        "labelEn": "Wikipedia (EN): Ma Xulun",
        "url": "https://en.wikipedia.org/wiki/Ma_Xulun",
        "kind": "wikipedia-en"
      }
    ],
    "lifespanZh": "1884年—1970年",
    "lifespanEn": "1884/1885 – 1970 (sources differ)"
  },
  {
    "slug": "huang-qun",
    "nameZh": "黄群",
    "nameEn": "Huang Qun",
    "group": "publishers",
    "wikiStatus": "wiki",
    "roleInArchiveZh": "《时事新报》主持人",
    "roleInArchiveEn": "Manager of Shishi Xinbao",
    "archiveMentions": [],
    "summaryZh": [
      {
        "text": "黄群是浙江永嘉人。",
        "origin": "维基百科《黄群》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E9%BB%84%E7%BE%A4"
      },
      {
        "text": "1915年梁启超委托黄群主持进步党在上海所办的《时事新报》。",
        "origin": "维基百科《黄群》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E9%BB%84%E7%BE%A4"
      },
      {"text":"1912年任南京临时参议院议员，参与制订《中华民国临时约法》；1945年卒于重庆。","origin":"中文维基百科〈黄群〉","originUrl":"https://zh.wikipedia.org/wiki/%E9%BB%84%E7%BE%A4"}
    ],
    "summaryEn": [
      {
        "text": "Huang Qun came from Yongjia, Zhejiang.",
        "origin": "Chinese Wikipedia article on 黄群",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E9%BB%84%E7%BE%A4"
      },
      {
        "text": "In 1915 Liang Qichao entrusted Huang Qun with running Shishi Xinbao, the Progressive Party’s Shanghai paper.",
        "origin": "Chinese Wikipedia article on 黄群",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E9%BB%84%E7%BE%A4"
      },
      {"text":"He sat in the Nanjing Provisional Senate in 1912 and helped draft the Provisional Constitution; he died in Chongqing in 1945.","origin":"Chinese Wikipedia, “黄群”","originUrl":"https://zh.wikipedia.org/wiki/%E9%BB%84%E7%BE%A4"}
    ],
    "externalLinks": [
      {
        "labelZh": "维基百科：黄群",
        "labelEn": "Wikipedia (ZH): Huang Qun",
        "url": "https://zh.wikipedia.org/zh-hans/%E9%BB%84%E7%BE%A4",
        "kind": "wikipedia-zh"
      }
    ],
    "lifespanZh": "1883年—1945年",
    "lifespanEn": "1883 – 1945"
  },
  {
    "slug": "liang-qichao",
    "nameZh": "梁启超",
    "nameEn": "Liang Qichao",
    "group": "publishers",
    "wikiStatus": "wiki",
    "roleInArchiveZh": "进步党人物，与《时事新报》相关",
    "roleInArchiveEn": "Progressive Party figure linked to Shishi Xinbao",
    "archiveMentions": [],
    "summaryZh": [
      {
        "text": "梁启超在清末首次提出中华民族的概念。",
        "origin": "维基百科《梁启超》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E6%A2%81%E5%90%AF%E8%B6%85"
      },
      {
        "text": "1915年梁启超委托黄群主持《时事新报》。",
        "origin": "维基百科《黄群》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E9%BB%84%E7%BE%A4"
      },
      {"text":"1913年进步党成立时当选理事，后一度出任段祺瑞政府财政总长。","origin":"中文维基百科〈梁启超〉","originUrl":"https://zh.wikipedia.org/wiki/%E6%A2%81%E5%90%AF%E8%B6%85"}
    ],
    "summaryEn": [
      {
        "text": "Liang Qichao first put forward the concept of the Chinese nation (Zhonghua minzu) in the late Qing.",
        "origin": "Chinese Wikipedia article on 梁启超",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E6%A2%81%E5%90%AF%E8%B6%85"
      },
      {
        "text": "In 1915 Liang entrusted Huang Qun with running Shishi Xinbao.",
        "origin": "Chinese Wikipedia article on 黄群",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E9%BB%84%E7%BE%A4"
      },
      {"text":"He was elected a director of the Progressive Party at its founding in 1913 and later served for a time as finance minister under Duan Qirui.","origin":"Chinese Wikipedia, “梁启超”","originUrl":"https://zh.wikipedia.org/wiki/%E6%A2%81%E5%90%AF%E8%B6%85"}
    ],
    "externalLinks": [
      {
        "labelZh": "维基百科：梁启超",
        "labelEn": "Wikipedia (ZH): Liang Qichao",
        "url": "https://zh.wikipedia.org/zh-hans/%E6%A2%81%E5%90%AF%E8%B6%85",
        "kind": "wikipedia-zh"
      },
      {
        "labelZh": "英文维基百科：Liang Qichao",
        "labelEn": "Wikipedia (EN): Liang Qichao",
        "url": "https://en.wikipedia.org/wiki/Liang_Qichao",
        "kind": "wikipedia-en"
      }
    ],
    "lifespanZh": "1873年—1929年",
    "lifespanEn": "1873 – 1929"
  },
  {
    "slug": "zhang-zhuping",
    "nameZh": "张竹平",
    "nameEn": "Zhang Zhuping",
    lifespanZh: "1886—1961",
    lifespanEn: "1886–1961",
    "group": "publishers",
    "wikiStatus": "reference",
    "roleInArchiveZh": "1927年后接办《时事新报》的报人",
    "roleInArchiveEn": "Newspaper manager who took over Shishi Xinbao after 1927",
    "archiveMentions": [],
    "summaryZh": [
      {
        "text": "张竹平1927年8月起接办《时事新报》，另有1928年冬取得产权之说。",
        "origin": "贵州政协网文章检索摘要（原文未能打开）；维基百科《时事新报》条目"
      },
      {
        "text": "中文维基百科的“张竹平”标题指向一位同名的明代人物，并非此人。",
        "origin": "本馆链接核查"
      },
      {"text":"张竹平（1886—1961），太仓人，将《时事新报》《大陆报》《大晚报》与申时电讯社联合组成“四社”，1935年5月辞去“四社”董事、总经理职务。","origin":"周利成《张竹平首创报业托拉斯——上海“四社”》，《文史天地》2024年第2期（抗日战争纪念网转载）","originUrl":"https://m.krzzjn.com/show-557-142287.html"},
      {"text":"樊文文章称，1933年“福建事变”前后他与反蒋的福建方面接洽出让《时事新报》，事后在蒋介石方面压力下被迫将该报售予孔祥熙。","origin":"樊文《民国报业大亨张竹平》，《人民政协报》（中新网转载），2012-01-21","originUrl":"https://www.chinanews.com.cn/cul/2012/01-21/3621145.shtml"}
    ],
    "summaryEn": [
      {
        "text": "Zhang Zhuping took over Shishi Xinbao from August 1927; another account dates the ownership to winter 1928.",
        "origin": "Search summary of a Guizhou CPPCC article (page did not open); Chinese Wikipedia on the paper"
      },
      {
        "text": "The Chinese Wikipedia title for this name leads to a Ming-dynasty namesake, not this newspaperman.",
        "origin": "Archive link check"
      },
      {"text":"Zhang Zhuping (1886–1961), from Taicang, combined Shishi Xinbao, the China Press, the Dawan Bao and the Shenshi news agency into the “Four Companies” group, and resigned as its director and general manager in May 1935.","origin":"Zhou Licheng, “Zhang Zhuping founds a newspaper trust” (Chinese), Wenshi Tiandi 2024 no. 2, reprinted at krzzjn.com","originUrl":"https://m.krzzjn.com/show-557-142287.html"},
      {"text":"According to Fan Wen, after he negotiated with the anti-Chiang Fujian government of 1933 over selling it Shishi Xinbao, pressure from Chiang’s side forced him to sell the paper to H. H. Kung.","origin":"Fan Wen, “Zhang Zhuping, Republican-era press magnate” (Chinese), CPPCC Daily via China News Service, 2012-01-21","originUrl":"https://www.chinanews.com.cn/cul/2012/01-21/3621145.shtml"}
    ],
    "externalLinks": [
      {
        "labelZh": "贵州政协网《张竹平首创报业托拉斯》",
        "labelEn": "Guizhou CPPCC article on Zhang Zhuping",
        "url": "https://www.gzszx.gov.cn/wstd/wsmb/35530.shtml",
        "kind": "reference"
      },
      {"labelZh":"张竹平首创报业托拉斯（《文史天地》）","labelEn":"Zhou Licheng on Zhang Zhuping (Chinese)","url":"https://m.krzzjn.com/show-557-142287.html","kind":"reference"},
      {"labelZh":"民国报业大亨张竹平（中新网）","labelEn":"China News Service article on Zhang Zhuping (Chinese)","url":"https://www.chinanews.com.cn/cul/2012/01-21/3621145.shtml","kind":"reference"}
    ]
  },
  {
    "slug": "kong-xiangxi",
    "nameZh": "孔祥熙",
    "nameEn": "H. H. Kung",
    "group": "publishers",
    "wikiStatus": "wiki",
    "roleInArchiveZh": "1935年接手《时事新报》财团的首脑",
    "roleInArchiveEn": "Head of the group that acquired Shishi Xinbao in 1935",
    "archiveMentions": [],
    "summaryZh": [
      {
        "text": "孔祥熙长期主理国民政府财政，曾任行政院院长。",
        "origin": "维基百科《孔祥熙》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E5%AD%94%E7%A5%A5%E7%86%99"
      },
      {
        "text": "1935年《时事新报》产权转让给孔祥熙财团。",
        "origin": "维基百科《时事新报 (中国)》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E6%97%B6%E4%BA%8B%E6%96%B0%E6%8A%A5%20%28%E4%B8%AD%E5%9B%BD%29"
      },
      {"text":"1933年起任中央银行总裁，同年接任财政部部长，任职至1944年。","origin":"中文维基百科〈孔祥熙〉","originUrl":"https://zh.wikipedia.org/wiki/%E5%AD%94%E7%A5%A5%E7%86%99"}
    ],
    "summaryEn": [
      {
        "text": "H. H. Kung long directed the Nationalist government’s finances and served as premier.",
        "origin": "Chinese Wikipedia article on 孔祥熙",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E5%AD%94%E7%A5%A5%E7%86%99"
      },
      {
        "text": "In 1935 Shishi Xinbao passed to H. H. Kung’s group.",
        "origin": "Chinese Wikipedia article on 时事新报 (中国)",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E6%97%B6%E4%BA%8B%E6%96%B0%E6%8A%A5%20%28%E4%B8%AD%E5%9B%BD%29"
      },
      {"text":"He became governor of the Central Bank in 1933 and the same year took over as finance minister, a post he held until 1944.","origin":"Chinese Wikipedia, “孔祥熙”","originUrl":"https://zh.wikipedia.org/wiki/%E5%AD%94%E7%A5%A5%E7%86%99"}
    ],
    "externalLinks": [
      {
        "labelZh": "维基百科：孔祥熙",
        "labelEn": "Wikipedia (ZH): H. H. Kung",
        "url": "https://zh.wikipedia.org/zh-hans/%E5%AD%94%E7%A5%A5%E7%86%99",
        "kind": "wikipedia-zh"
      },
      {
        "labelZh": "英文维基百科：H. H. Kung",
        "labelEn": "Wikipedia (EN): H. H. Kung",
        "url": "https://en.wikipedia.org/wiki/H._H._Kung",
        "kind": "wikipedia-en"
      }
    ],
    "lifespanZh": "1880年—1967年",
    "lifespanEn": "1880 – 1967"
  },
  {
    "slug": "chen-qimei",
    "nameZh": "陈其美",
    "nameEn": "Chen Qimei",
    "group": "publishers",
    "wikiStatus": "wiki",
    "roleInArchiveZh": "《民国日报》创办人",
    "roleInArchiveEn": "Founder of Minguo Ribao",
    "archiveMentions": [],
    "summaryZh": [
      {
        "text": "陈其美在辛亥革命初期与黄兴同为孙中山的左右股肱，1916年在上海遇刺身亡。",
        "origin": "维基百科《陈其美》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E9%99%88%E5%85%B6%E7%BE%8E"
      },
      {
        "text": "《民国日报》由陈其美等人于1916年创立。",
        "origin": "维基百科《民国日报》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E6%B0%91%E5%9B%BD%E6%97%A5%E6%8A%A5"
      },
      {"text":"陈其美字英士，浙江吴兴人，是青帮代表人物。","origin":"中文维基百科〈陈其美〉","originUrl":"https://zh.wikipedia.org/wiki/%E9%99%88%E5%85%B6%E7%BE%8E"}
    ],
    "summaryEn": [
      {
        "text": "Chen Qimei was, with Huang Xing, one of Sun Yat-sen’s chief lieutenants in the 1911 Revolution and was assassinated in Shanghai in 1916.",
        "origin": "Chinese Wikipedia article on 陈其美",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E9%99%88%E5%85%B6%E7%BE%8E"
      },
      {
        "text": "Chen Qimei and others founded Minguo Ribao in 1916.",
        "origin": "Chinese Wikipedia article on 民国日报",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E6%B0%91%E5%9B%BD%E6%97%A5%E6%8A%A5"
      },
      {"text":"Chen Qimei, courtesy name Yingshi, came from Wuxing, Zhejiang, and was a prominent figure in the Green Gang.","origin":"Chinese Wikipedia, “陈其美”","originUrl":"https://zh.wikipedia.org/wiki/%E9%99%88%E5%85%B6%E7%BE%8E"}
    ],
    "externalLinks": [
      {
        "labelZh": "维基百科：陈其美",
        "labelEn": "Wikipedia (ZH): Chen Qimei",
        "url": "https://zh.wikipedia.org/zh-hans/%E9%99%88%E5%85%B6%E7%BE%8E",
        "kind": "wikipedia-zh"
      },
      {
        "labelZh": "英文维基百科：Chen Qimei",
        "labelEn": "Wikipedia (EN): Chen Qimei",
        "url": "https://en.wikipedia.org/wiki/Chen_Qimei",
        "kind": "wikipedia-en"
      }
    ],
    "lifespanZh": "1878年—1916年",
    "lifespanEn": "1878 – 1916"
  },
  {
    "slug": "ye-chucang",
    "nameZh": "叶楚伧",
    "nameEn": "Ye Chucang",
    "group": "publishers",
    "wikiStatus": "wiki",
    "roleInArchiveZh": "《民国日报》总编辑",
    "roleInArchiveEn": "Editor-in-chief of Minguo Ribao",
    "archiveMentions": [],
    "summaryZh": [
      {
        "text": "叶楚伧是南社诗人、报人、作家和教育家。",
        "origin": "维基百科《叶楚伧》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E5%8F%B6%E6%A5%9A%E4%BC%A7"
      },
      {
        "text": "他与邵力子共同创办《民国日报》并任总编辑。",
        "origin": "维基百科《叶楚伧》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E5%8F%B6%E6%A5%9A%E4%BC%A7"
      },
      {"text":"1925年参加西山会议，1926年声明退出西山会议派；1930年任江苏省政府主席。","origin":"中文维基百科〈叶楚伧〉","originUrl":"https://zh.wikipedia.org/wiki/%E5%8F%B6%E6%A5%9A%E4%BC%A7"}
    ],
    "summaryEn": [
      {
        "text": "Ye Chucang was a Southern Society poet, journalist, writer and educator.",
        "origin": "Chinese Wikipedia article on 叶楚伧",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E5%8F%B6%E6%A5%9A%E4%BC%A7"
      },
      {
        "text": "He co-founded Minguo Ribao with Shao Lizi and was its editor-in-chief.",
        "origin": "Chinese Wikipedia article on 叶楚伧",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E5%8F%B6%E6%A5%9A%E4%BC%A7"
      },
      {"text":"He joined the Western Hills conference in 1925, disavowed that faction in 1926, and became chairman of the Jiangsu provincial government in 1930.","origin":"Chinese Wikipedia, “叶楚伧”","originUrl":"https://zh.wikipedia.org/wiki/%E5%8F%B6%E6%A5%9A%E4%BC%A7"}
    ],
    "externalLinks": [
      {
        "labelZh": "维基百科：叶楚伧",
        "labelEn": "Wikipedia (ZH): Ye Chucang",
        "url": "https://zh.wikipedia.org/zh-hans/%E5%8F%B6%E6%A5%9A%E4%BC%A7",
        "kind": "wikipedia-zh"
      }
    ],
    "aliasesZh": "原报繁体：葉楚傖",
    "aliasesEn": "Traditional: 葉楚傖",
    "lifespanZh": "1887年—1946年",
    "lifespanEn": "1887 – 1946"
  },
  {
    "slug": "shao-lizi",
    "nameZh": "邵力子",
    "nameEn": "Shao Lizi",
    "group": "publishers",
    "wikiStatus": "wiki",
    "roleInArchiveZh": "《民国日报》创办人、总主笔",
    "roleInArchiveEn": "Co-founder and chief writer of Minguo Ribao",
    "archiveMentions": [],
    "summaryZh": [
      {
        "text": "邵力子是中国共产党发起人之一、南社发起人。",
        "origin": "维基百科《邵力子》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E9%82%B5%E5%8A%9B%E5%AD%90"
      },
      {
        "text": "邵力子与叶楚伧在上海成立《民国日报》并任总主笔（该条目记为1915年，他处记为1916年）。",
        "origin": "维基百科《邵力子》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E9%82%B5%E5%8A%9B%E5%AD%90"
      },
      {"text":"邵力子是浙江绍兴人；1949年任南京国民政府和谈代表团代表。","origin":"中文维基百科〈邵力子〉","originUrl":"https://zh.wikipedia.org/wiki/%E9%82%B5%E5%8A%9B%E5%AD%90"}
    ],
    "summaryEn": [
      {
        "text": "Shao Lizi was among the initiators of the Chinese Communist Party and of the Southern Society.",
        "origin": "Chinese Wikipedia article on 邵力子",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E9%82%B5%E5%8A%9B%E5%AD%90"
      },
      {
        "text": "He set up Minguo Ribao in Shanghai with Ye Chucang and was chief writer (this article says 1915; others say 1916).",
        "origin": "Chinese Wikipedia article on 邵力子",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E9%82%B5%E5%8A%9B%E5%AD%90"
      },
      {"text":"Shao Lizi came from Shaoxing, Zhejiang; in 1949 he was a member of the Nanjing government’s peace delegation to the Communists.","origin":"Chinese Wikipedia, “邵力子”","originUrl":"https://zh.wikipedia.org/wiki/%E9%82%B5%E5%8A%9B%E5%AD%90"}
    ],
    "externalLinks": [
      {
        "labelZh": "维基百科：邵力子",
        "labelEn": "Wikipedia (ZH): Shao Lizi",
        "url": "https://zh.wikipedia.org/zh-hans/%E9%82%B5%E5%8A%9B%E5%AD%90",
        "kind": "wikipedia-zh"
      }
    ],
    "lifespanZh": "1882年—1967年",
    "lifespanEn": "1882 – 1967"
  },
  {
    "slug": "chen-dezheng",
    "nameZh": "陈德徵",
    "nameEn": "Chen Dezheng",
    lifespanZh: "1899—1951",
    lifespanEn: "1899–1951",
    "group": "publishers",
    "wikiStatus": "reference",
    "roleInArchiveZh": "《民国日报》总编辑（总主笔）",
    "roleInArchiveEn": "Chief editor of Minguo Ribao",
    "archiveMentions": [],
    "summaryZh": [
      {
        "text": "陈德徵在四一二之后任《民国日报》总主笔，实际负总责。",
        "origin": "维基百科《民国日报》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E6%B0%91%E5%9B%BD%E6%97%A5%E6%8A%A5"
      },
      {
        "text": "目前未找到可核实的独立传记词条，生卒年待考。",
        "origin": "本馆链接核查"
      },
      {"text":"陈德徵（1899—1951），字待秋，浙江浦江人，曾就读之江大学化学系，五四运动时为杭州学生领袖之一。","origin":"《浦江百年人物系列（34）陈德徵》，浦江县人民政府网，2020-12-03","originUrl":"http://www.pj.gov.cn/art/2020/12/3/art_1229397054_59057122.html"},
      {"text":"他1929年5月出任上海市教育局长，1930年10月因人事纠纷被拘而去职，1951年10月在上海去世。","origin":"《浦江百年人物系列（34）陈德徵》，浦江县人民政府网，2020-12-03","originUrl":"http://www.pj.gov.cn/art/2020/12/3/art_1229397054_59057122.html"}
    ],
    "summaryEn": [
      {
        "text": "After the April 1927 purge Chen Dezheng ran Minguo Ribao as chief editor.",
        "origin": "Chinese Wikipedia article on Minguo Ribao",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E6%B0%91%E5%9B%BD%E6%97%A5%E6%8A%A5"
      },
      {
        "text": "No standalone biography could be verified, and his dates are unconfirmed.",
        "origin": "Archive link check"
      },
      {"text":"Chen Dezheng (1899–1951), courtesy name Daiqiu, from Pujiang, Zhejiang, studied chemistry at Hangchow (Zhijiang) University and was one of Hangzhou’s student leaders in the May Fourth Movement.","origin":"“Pujiang figures of the century (34): Chen Dezheng” (Chinese), Pujiang county government, 2020-12-03","originUrl":"http://www.pj.gov.cn/art/2020/12/3/art_1229397054_59057122.html"},
      {"text":"He became head of Shanghai’s education bureau in May 1929, lost the post after being detained over a personnel dispute in October 1930, and died in Shanghai in October 1951.","origin":"“Pujiang figures of the century (34): Chen Dezheng” (Chinese), Pujiang county government, 2020-12-03","originUrl":"http://www.pj.gov.cn/art/2020/12/3/art_1229397054_59057122.html"}
    ],
    "externalLinks": [
      {
        "labelZh": "浦江县政府网《浦江百年人物系列：陈德徵》",
        "labelEn": "Pujiang county biography",
        "url": "http://www.pj.gov.cn/art/2020/12/3/art_1229397054_59057122.html",
        "kind": "reference"
      }
    ],
    "aliasesZh": "亦作「陈德征」，维基百科《民国日报》条目误作「陈德微」",
    "aliasesEn": "Also written 陈德征"
  },
  {
    "slug": "he-yingqin",
    "nameZh": "何应钦",
    "nameEn": "He Yingqin",
    "group": "northern-expedition",
    "wikiStatus": "wiki",
    "roleInArchiveZh": "东路军总指挥，奉命由闽浙进攻上海。",
    "roleInArchiveEn": "Commander of the Eastern Route Army, ordered to advance on Shanghai through Fujian and Zhejiang.",
    "archiveMentions": [
      {"archiveId": "MDL-HZ-002", "slugKey": "shao-yuanchong-diary-hangzhou-1927", "noteZh": "列名浙江政治分会委员。", "noteEn": "Listed as a member of the political sub-council."},
      {
        "archiveId": "MDL-HZ-001",
        "slugKey": "li-yunhan-qingdang-hangzhou",
        "noteZh": "东路军总指挥，奉命由闽浙进攻上海。",
        "noteEn": "Commander of the Eastern Route Army, ordered to advance on Shanghai through Fujian and Zhejiang."
      }
    ],
    "summaryZh": [
      {
        "text": "何应钦生卒年为1890—1987。",
        "origin": "维基百科《何应钦》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E4%BD%95%E5%BA%94%E9%92%A6"
      },
      {
        "text": "东路军总指挥，奉命由闽浙进攻上海。",
        "origin": "李云汉《从容共到清党》（MDL-HZ-001）"
      },
      {"text":"贵州兴义人，日本陆军士官学校毕业，1926年1月接任国民革命军第一军军长。","origin":"维基百科《何应钦》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E4%BD%95%E5%BA%94%E9%92%A6"},
      {"text":"北伐时他率东路军由广东入闽，1926年12月攻克福州；1949年赴台湾。","origin":"维基百科《何应钦》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E4%BD%95%E5%BA%94%E9%92%A6"}
    ],
    "summaryEn": [
      {
        "text": "He Yingqin (1890–1987).",
        "origin": "Chinese Wikipedia article on He Yingqin",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E4%BD%95%E5%BA%94%E9%92%A6"
      },
      {
        "text": "Commander of the Eastern Route Army, ordered to advance on Shanghai through Fujian and Zhejiang.",
        "origin": "Li Yunhan, “From Admitting the Communists to the Party Purge” (MDL-HZ-001)"
      },
      {"text":"Born in Xingyi, Guizhou, and trained at the Japanese Army Academy, he succeeded to command of the First Army in January 1926.","origin":"Chinese Wikipedia article on He Yingqin","originUrl":"https://zh.wikipedia.org/zh-hans/%E4%BD%95%E5%BA%94%E9%92%A6"},
      {"text":"In the Northern Expedition he advanced from Guangdong into Fujian, taking Fuzhou in December 1926; he moved to Taiwan in 1949.","origin":"Chinese Wikipedia article on He Yingqin","originUrl":"https://zh.wikipedia.org/zh-hans/%E4%BD%95%E5%BA%94%E9%92%A6"}
    ],
    "externalLinks": [
      {
        "labelZh": "维基百科：何应钦",
        "labelEn": "Wikipedia (ZH): He Yingqin",
        "url": "https://zh.wikipedia.org/zh-hans/%E4%BD%95%E5%BA%94%E9%92%A6",
        "kind": "wikipedia-zh"
      },
      {"labelZh":"维基百科（英文）：何应钦","labelEn":"Wikipedia (EN): He Yingqin","url":"https://en.wikipedia.org/wiki/He_Yingqin","kind":"wikipedia-en"}
    ],
    "lifespanZh": "1890—1987",
    "lifespanEn": "1890–1987"
  },
  {
    "slug": "li-zongren",
    "nameZh": "李宗仁",
    "nameEn": "Li Zongren",
    "group": "northern-expedition",
    "wikiStatus": "wiki",
    "roleInArchiveZh": "记为中央军江左军总指挥。",
    "roleInArchiveEn": "Named as commander of the Central Army’s Left River force.",
    "archiveMentions":     [
      {
        "archiveId": "MDL-HZ-001",
        "slugKey": "li-yunhan-qingdang-hangzhou",
        "noteZh": "记为中央军江左军总指挥；4月2日出席中央监察委员会全体会议。",
        "noteEn": "Named as commander of the Central Army’s Left River force. Attended the April 2 Supervisory Committee plenum."
      }
    ],
    "summaryZh": [
      {
        "text": "李宗仁生卒年为1891—1969。",
        "origin": "维基百科《李宗仁》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E6%9D%8E%E5%AE%97%E4%BB%81"
      },
      {
        "text": "记为中央军江左军总指挥。",
        "origin": "李云汉《从容共到清党》（MDL-HZ-001）"
      },
      {"text":"广西桂林人，新桂系首领，1926年任国民革命军第七军军长参加北伐。","origin":"维基百科《李宗仁》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E6%9D%8E%E5%AE%97%E4%BB%81"},
      {"text":"1948年当选中华民国副总统，1949年代行总统职权，1965年回到中国大陆，1969年病逝于北京。","origin":"维基百科《李宗仁》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E6%9D%8E%E5%AE%97%E4%BB%81"}
    ],
    "summaryEn": [
      {
        "text": "Li Zongren (1891–1969).",
        "origin": "Chinese Wikipedia article on Li Zongren",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E6%9D%8E%E5%AE%97%E4%BB%81"
      },
      {
        "text": "Named as commander of the Central Army’s Left River force.",
        "origin": "Li Yunhan, “From Admitting the Communists to the Party Purge” (MDL-HZ-001)"
      },
      {"text":"A native of Guilin and leader of the New Guangxi clique, he joined the Northern Expedition in 1926 as commander of the Seventh Army.","origin":"Chinese Wikipedia article on Li Zongren","originUrl":"https://zh.wikipedia.org/zh-hans/%E6%9D%8E%E5%AE%97%E4%BB%81"},
      {"text":"Elected vice president of the Republic of China in 1948 and acting president in 1949, he returned to mainland China in 1965 and died in Beijing in 1969.","origin":"Chinese Wikipedia article on Li Zongren","originUrl":"https://zh.wikipedia.org/zh-hans/%E6%9D%8E%E5%AE%97%E4%BB%81"}
    ],
    "externalLinks": [
      {
        "labelZh": "维基百科：李宗仁",
        "labelEn": "Wikipedia (ZH): Li Zongren",
        "url": "https://zh.wikipedia.org/zh-hans/%E6%9D%8E%E5%AE%97%E4%BB%81",
        "kind": "wikipedia-zh"
      },
      {"labelZh":"维基百科（英文）：李宗仁","labelEn":"Wikipedia (EN): Li Zongren","url":"https://en.wikipedia.org/wiki/Li_Zongren","kind":"wikipedia-en"}
    ],
    "lifespanZh": "1891—1969",
    "lifespanEn": "1891–1969"
  },
  {
    "slug": "cheng-qian",
    "nameZh": "程潜",
    "nameEn": "Cheng Qian",
    "group": "northern-expedition",
    "wikiStatus": "wiki",
    "roleInArchiveZh": "记为江右军总指挥。",
    "roleInArchiveEn": "Named as commander of the Right River force.",
    "archiveMentions": [
      {
        "archiveId": "MDL-HZ-001",
        "slugKey": "li-yunhan-qingdang-hangzhou",
        "noteZh": "记为江右军总指挥。",
        "noteEn": "Named as commander of the Right River force."
      }
    ],
    "summaryZh": [
      {
        "text": "程潜生卒年为1882—1968。",
        "origin": "维基百科《程潜》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E7%A8%8B%E6%BD%9C"
      },
      {
        "text": "记为江右军总指挥。",
        "origin": "李云汉《从容共到清党》（MDL-HZ-001）"
      },
      {"text":"湖南醴陵人，同盟会元老，北伐时任国民革命军第六军军长，1927年3月率部攻占南京。","origin":"维基百科《程潜》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E7%A8%8B%E6%BD%9C"},
      {"text":"1949年在湖南接受中共的和平协定，此后任全国人大常委会副委员长等职。","origin":"维基百科《程潜》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E7%A8%8B%E6%BD%9C"}
    ],
    "summaryEn": [
      {
        "text": "Cheng Qian (1882–1968).",
        "origin": "Chinese Wikipedia article on Cheng Qian",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E7%A8%8B%E6%BD%9C"
      },
      {
        "text": "Named as commander of the Right River force.",
        "origin": "Li Yunhan, “From Admitting the Communists to the Party Purge” (MDL-HZ-001)"
      },
      {"text":"A Tongmenghui veteran from Liling, Hunan, he commanded the Sixth Army in the Northern Expedition and took Nanjing in March 1927.","origin":"Chinese Wikipedia article on Cheng Qian","originUrl":"https://zh.wikipedia.org/zh-hans/%E7%A8%8B%E6%BD%9C"},
      {"text":"In 1949 he accepted the Communists’ peace terms in Hunan and later served as a vice-chairman of the National People’s Congress Standing Committee.","origin":"Chinese Wikipedia article on Cheng Qian","originUrl":"https://zh.wikipedia.org/zh-hans/%E7%A8%8B%E6%BD%9C"}
    ],
    "externalLinks": [
      {
        "labelZh": "维基百科：程潜",
        "labelEn": "Wikipedia (ZH): Cheng Qian",
        "url": "https://zh.wikipedia.org/zh-hans/%E7%A8%8B%E6%BD%9C",
        "kind": "wikipedia-zh"
      },
      {"labelZh":"维基百科（英文）：程潜","labelEn":"Wikipedia (EN): Cheng Qian","url":"https://en.wikipedia.org/wiki/Cheng_Qian","kind":"wikipedia-en"}
    ],
    "lifespanZh": "1882—1968",
    "lifespanEn": "1882–1968"
  },
  {
    "slug": "bai-chongxi",
    "nameZh": "白崇禧",
    "nameEn": "Bai Chongxi",
    "group": "northern-expedition",
    "wikiStatus": "wiki",
    "roleInArchiveZh": "东路军前敌总指挥，进驻龙华，并奉令查封总政治部上海办事处。",
    "roleInArchiveEn": "Front-line commander of the Eastern Route Army; moved into Longhua and was ordered to seal the General Political Department’s Shanghai office.",
    "archiveMentions":     [
      {
        "archiveId": "MDL-HZ-001",
        "slugKey": "li-yunhan-qingdang-hangzhou",
        "noteZh": "东路军前敌总指挥，进驻龙华，并奉令查封总政治部上海办事处；记其率部占领上海。",
        "noteEn": "Front-line commander of the Eastern Route Army; moved into Longhua and was ordered to seal the General Political Department’s Shanghai office. Recorded as occupying Shanghai."
      },
      {"archiveId":"MDL-HZ-002","slugKey":"shao-yuanchong-diary-hangzhou-1927","noteZh":"4月11日邵元冲至龙华与之接洽清党办法（日记作“健生”）。","noteEn":"Shao met him at Longhua on April 11 about the purge (the diary calls him by his courtesy name, Jiansheng)."}
    ],
    "summaryZh": [
      {
        "text": "白崇禧生卒年为1893—1966。",
        "origin": "维基百科《白崇禧》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E7%99%BD%E5%B4%87%E7%A6%A7"
      },
      {
        "text": "东路军前敌总指挥，进驻龙华，并奉令查封总政治部上海办事处。",
        "origin": "李云汉《从容共到清党》（MDL-HZ-001）"
      },
      {"text":"广西桂林人，回族穆斯林家庭出身；1927年率部克复杭州、上海，随后任淞沪卫戍司令并参与清党。","origin":"维基百科《白崇禧》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E7%99%BD%E5%B4%87%E7%A6%A7"},
      {"text":"后任中华民国首任国防部长，1966年病逝于台北。","origin":"维基百科《白崇禧》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E7%99%BD%E5%B4%87%E7%A6%A7"}
    ],
    "summaryEn": [
      {
        "text": "Bai Chongxi (1893–1966).",
        "origin": "Chinese Wikipedia article on Bai Chongxi",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E7%99%BD%E5%B4%87%E7%A6%A7"
      },
      {
        "text": "Front-line commander of the Eastern Route Army; moved into Longhua and was ordered to seal the General Political Department’s Shanghai office.",
        "origin": "Li Yunhan, “From Admitting the Communists to the Party Purge” (MDL-HZ-001)"
      },
      {"text":"Born in Guilin to a Muslim family, he took Hangzhou and Shanghai in 1927, then became Shanghai–Wusong garrison commander and took part in the party purge.","origin":"Chinese Wikipedia article on Bai Chongxi","originUrl":"https://zh.wikipedia.org/zh-hans/%E7%99%BD%E5%B4%87%E7%A6%A7"},
      {"text":"He later became the Republic of China’s first Minister of National Defense and died in Taipei in 1966.","origin":"Chinese Wikipedia article on Bai Chongxi","originUrl":"https://zh.wikipedia.org/zh-hans/%E7%99%BD%E5%B4%87%E7%A6%A7"}
    ],
    "externalLinks": [
      {
        "labelZh": "维基百科：白崇禧",
        "labelEn": "Wikipedia (ZH): Bai Chongxi",
        "url": "https://zh.wikipedia.org/zh-hans/%E7%99%BD%E5%B4%87%E7%A6%A7",
        "kind": "wikipedia-zh"
      },
      {"labelZh":"维基百科（英文）：白崇禧","labelEn":"Wikipedia (EN): Bai Chongxi","url":"https://en.wikipedia.org/wiki/Bai_Chongxi","kind":"wikipedia-en"}
    ],
    "lifespanZh": "1893—1966",
    "lifespanEn": "1893–1966"
  },
  {
    "slug": "bi-shucheng",
    "nameZh": "毕庶澄",
    "nameEn": "Bi Shucheng",
    "group": "northern-expedition",
    "wikiStatus": "wiki",
    "roleInArchiveZh": "3月21日派代表与白崇禧谈判投诚条件。",
    "roleInArchiveEn": "Sent a representative on March 21 to negotiate surrender terms with Bai Chongxi.",
    "archiveMentions": [
      {
        "archiveId": "MDL-HZ-001",
        "slugKey": "li-yunhan-qingdang-hangzhou",
        "noteZh": "3月21日派代表与白崇禧谈判投诚条件。",
        "noteEn": "Sent a representative on March 21 to negotiate surrender terms with Bai Chongxi."
      }
    ],
    "summaryZh": [
      {
        "text": "毕庶澄生卒年为1894—1927。",
        "origin": "维基百科《毕庶澄》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E6%AF%95%E5%BA%B6%E6%BE%84"
      },
      {
        "text": "3月21日派代表与白崇禧谈判投诚条件。",
        "origin": "李云汉《从容共到清党》（MDL-HZ-001）"
      },
      {"text":"字莘舫，山东文登人，张宗昌部将领，1927年初率直鲁联军第八军驻守上海。","origin":"维基百科《毕庶澄》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E6%AF%95%E5%BA%B6%E6%BE%84"},
      {"text":"1927年3月乘日本商船退往青岛，4月4日在济南被褚玉璞假传张宗昌手令暗杀。","origin":"维基百科《毕庶澄》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E6%AF%95%E5%BA%B6%E6%BE%84"}
    ],
    "summaryEn": [
      {
        "text": "Bi Shucheng (1894–1927).",
        "origin": "Chinese Wikipedia article on Bi Shucheng",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E6%AF%95%E5%BA%B6%E6%BE%84"
      },
      {
        "text": "Sent a representative on March 21 to negotiate surrender terms with Bai Chongxi.",
        "origin": "Li Yunhan, “From Admitting the Communists to the Party Purge” (MDL-HZ-001)"
      },
      {"text":"Courtesy name Xinfang, from Wendeng, Shandong, he was one of Zhang Zongchang’s generals and held Shanghai with the Eighth Army in early 1927.","origin":"Chinese Wikipedia article on Bi Shucheng","originUrl":"https://zh.wikipedia.org/zh-hans/%E6%AF%95%E5%BA%B6%E6%BE%84"},
      {"text":"He left for Qingdao on a Japanese ship in March 1927 and was assassinated in Jinan on April 4 on an order Chu Yupu forged in Zhang Zongchang’s name.","origin":"Chinese Wikipedia article on Bi Shucheng","originUrl":"https://zh.wikipedia.org/zh-hans/%E6%AF%95%E5%BA%B6%E6%BE%84"}
    ],
    "externalLinks": [
      {
        "labelZh": "维基百科：毕庶澄",
        "labelEn": "Wikipedia (ZH): Bi Shucheng",
        "url": "https://zh.wikipedia.org/zh-hans/%E6%AF%95%E5%BA%B6%E6%BE%84",
        "kind": "wikipedia-zh"
      }
    ],
    "lifespanZh": "1894—1927",
    "lifespanEn": "1894–1927"
  },
  {
    "slug": "xue-yue",
    "nameZh": "薛岳",
    "nameEn": "Xue Yue",
    "group": "northern-expedition",
    "wikiStatus": "wiki",
    "roleInArchiveZh": "所部3月22日将毕庶澄残部缴械。",
    "roleInArchiveEn": "Xue’s force disarmed the remaining troops of Bi Shucheng on March 22.",
    "archiveMentions": [
      {
        "archiveId": "MDL-HZ-001",
        "slugKey": "li-yunhan-qingdang-hangzhou",
        "noteZh": "所部3月22日将毕庶澄残部缴械。",
        "noteEn": "Xue’s force disarmed the remaining troops of Bi Shucheng on March 22."
      }
    ],
    "summaryZh": [
      {
        "text": "薛岳生卒年为1896—1998。广东乐昌人，北伐时任国民革命军第一军第一师师长。",
        "origin": "维基百科《薛岳》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E8%96%9B%E5%B2%B3"
      },
      {
        "text": "所部3月22日将毕庶澄残部缴械。",
        "origin": "李云汉《从容共到清党》（MDL-HZ-001）"
      },
      {"text":"1927年清党时因反对枪杀被捕的共产党人，被迫离开第一军，回广东改任李济深第四军新编第二师师长。","origin":"维基百科《薛岳》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E8%96%9B%E5%B2%B3"}
    ],
    "summaryEn": [
      {
        "text": "Xue Yue (1896–1998). A native of Lechang, Guangdong, who commanded the 1st Division of the First Army during the Northern Expedition.",
        "origin": "Chinese Wikipedia article on Xue Yue",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E8%96%9B%E5%B2%B3"
      },
      {
        "text": "Xue’s force disarmed the remaining troops of Bi Shucheng on March 22.",
        "origin": "Li Yunhan, “From Admitting the Communists to the Party Purge” (MDL-HZ-001)"
      },
      {"text":"During the 1927 purge he opposed shooting arrested Communists, was forced out of the First Army and took command of a new 2nd Division in Li Jishen’s Fourth Army in Guangdong.","origin":"Chinese Wikipedia article on Xue Yue","originUrl":"https://zh.wikipedia.org/zh-hans/%E8%96%9B%E5%B2%B3"}
    ],
    "externalLinks": [
      {
        "labelZh": "维基百科：薛岳",
        "labelEn": "Wikipedia (ZH): Xue Yue",
        "url": "https://zh.wikipedia.org/zh-hans/%E8%96%9B%E5%B2%B3",
        "kind": "wikipedia-zh"
      },
      {"labelZh":"维基百科（英文）：薛岳","labelEn":"Wikipedia (EN): Xue Yue","url":"https://en.wikipedia.org/wiki/Xue_Yue","kind":"wikipedia-en"}
    ],
    "lifespanZh": "1896—1998",
    "lifespanEn": "1896–1998"
  },
  {
    "slug": "chen-qun",
    "nameZh": "陈群",
    "nameEn": "Chen Qun",
    "group": "northern-expedition",
    "wikiStatus": "wiki",
    "roleInArchiveZh": "接替江董琴任东路军政治部主任。",
    "roleInArchiveEn": "Replaced Jiang Dongqin as the army’s political department director.",
    "archiveMentions": [
      {
        "archiveId": "MDL-HZ-001",
        "slugKey": "li-yunhan-qingdang-hangzhou",
        "noteZh": "接替江董琴任东路军政治部主任。",
        "noteEn": "Replaced Jiang Dongqin as the army’s political department director."
      }
    ],
    "summaryZh": [
      {
        "text": "陈群生卒年为1890—1945。曾任东路军前敌总指挥部政治部主任。",
        "origin": "维基百科《陈群》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E9%99%88%E7%BE%A4_(1890%E5%B9%B4)"
      },
      {
        "text": "接替江董琴任东路军政治部主任。",
        "origin": "李云汉《从容共到清党》（MDL-HZ-001）"
      },
      {"text":"字人鹤，福建长汀人，1927年参与策划四一二事变，其后与杨虎在上海、宁波主持清党。","origin":"维基百科《陈群》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E9%99%88%E7%BE%A4_(1890%E5%B9%B4)"},
      {"text":"抗战时期投敌，为中华民国维新政府要人。","origin":"维基百科《陈群》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E9%99%88%E7%BE%A4_(1890%E5%B9%B4)"}
    ],
    "summaryEn": [
      {
        "text": "Chen Qun (1890–1945). Served as political department director of the Eastern Route Army front command.",
        "origin": "Chinese Wikipedia article on Chen Qun",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E9%99%88%E7%BE%A4_(1890%E5%B9%B4)"
      },
      {
        "text": "Replaced Jiang Dongqin as the army’s political department director.",
        "origin": "Li Yunhan, “From Admitting the Communists to the Party Purge” (MDL-HZ-001)"
      },
      {"text":"Courtesy name Renhe, from Changting, Fujian, he helped plan the April 12 Incident of 1927 and then directed the purge with Yang Hu in Shanghai and Ningbo.","origin":"Chinese Wikipedia article on Chen Qun","originUrl":"https://zh.wikipedia.org/zh-hans/%E9%99%88%E7%BE%A4_(1890%E5%B9%B4)"},
      {"text":"During the war with Japan he collaborated and became a leading figure of the Japanese-sponsored Reformed Government.","origin":"Chinese Wikipedia article on Chen Qun","originUrl":"https://zh.wikipedia.org/zh-hans/%E9%99%88%E7%BE%A4_(1890%E5%B9%B4)"}
    ],
    "externalLinks": [
      {
        "labelZh": "维基百科：陈群",
        "labelEn": "Wikipedia (ZH): Chen Qun",
        "url": "https://zh.wikipedia.org/zh-hans/%E9%99%88%E7%BE%A4_(1890%E5%B9%B4)",
        "kind": "wikipedia-zh"
      }
    ],
    "lifespanZh": "1890—1945",
    "lifespanEn": "1890–1945"
  },
  {
    "slug": "yang-shuzhuang",
    "nameZh": "杨树庄",
    "nameEn": "Yang Shuzhuang",
    "group": "northern-expedition",
    "wikiStatus": "wiki",
    "roleInArchiveZh": "以海军总司令身份领衔通告清党。",
    "roleInArchiveEn": "As navy commander-in-chief, headed the public announcement of the purge.",
    "archiveMentions": [
      {
        "archiveId": "MDL-HZ-001",
        "slugKey": "li-yunhan-qingdang-hangzhou",
        "noteZh": "以海军总司令身份领衔通告清党。",
        "noteEn": "As navy commander-in-chief, headed the public announcement of the purge."
      }
    ],
    "summaryZh": [
      {
        "text": "杨树庄生卒年为1882—1934。福建侯官人，海军上将，1927年3月14日率海军归附国民革命军。",
        "origin": "维基百科《杨树庄》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E6%9D%A8%E6%A0%91%E5%BA%84"
      },
      {
        "text": "以海军总司令身份领衔通告清党。",
        "origin": "李云汉《从容共到清党》（MDL-HZ-001）"
      },
      {"text":"此前任北洋政府海军总司令；1929年任首任海军部长，并任福建省政府主席，1934年在上海病逝。","origin":"维基百科《杨树庄》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E6%9D%A8%E6%A0%91%E5%BA%84"}
    ],
    "summaryEn": [
      {
        "text": "Yang Shuzhuang (1882–1934). A native of Houguan, Fujian; an admiral who brought the navy over to the National Revolutionary Army on March 14, 1927.",
        "origin": "Chinese Wikipedia article on Yang Shuzhuang",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E6%9D%A8%E6%A0%91%E5%BA%84"
      },
      {
        "text": "As navy commander-in-chief, headed the public announcement of the purge.",
        "origin": "Li Yunhan, “From Admitting the Communists to the Party Purge” (MDL-HZ-001)"
      },
      {"text":"He had been the Beiyang government’s navy commander-in-chief; in 1929 he became the first Navy Minister, also chaired the Fujian government, and died in Shanghai in 1934.","origin":"Chinese Wikipedia article on Yang Shuzhuang","originUrl":"https://zh.wikipedia.org/zh-hans/%E6%9D%A8%E6%A0%91%E5%BA%84"}
    ],
    "externalLinks": [
      {
        "labelZh": "维基百科：杨树庄",
        "labelEn": "Wikipedia (ZH): Yang Shuzhuang",
        "url": "https://zh.wikipedia.org/zh-hans/%E6%9D%A8%E6%A0%91%E5%BA%84",
        "kind": "wikipedia-zh"
      }
    ],
    "lifespanZh": "1882—1934",
    "lifespanEn": "1882–1934"
  },
  {
    "slug": "xia-chao",
    "nameZh": "夏超",
    "nameEn": "Xia Chao",
    "group": "northern-expedition",
    "wikiStatus": "wiki",
    "roleInArchiveZh": "1926年10月宣言响应革命，不久败亡。",
    "roleInArchiveEn": "Declared for the revolution in October 1926 and was soon defeated.",
    "archiveMentions": [
      {
        "archiveId": "MDL-HZ-001",
        "slugKey": "li-yunhan-qingdang-hangzhou",
        "noteZh": "1926年10月宣言响应革命，不久败亡。",
        "noteEn": "Declared for the revolution in October 1926 and was soon defeated."
      }
    ],
    "summaryZh": [
      {
        "text": "夏超生卒年为1882—1926。曾任浙江省省长。",
        "origin": "维基百科《夏超》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E5%A4%8F%E8%B6%85_(1882%E5%B9%B4)"
      },
      {
        "text": "1926年10月宣言响应革命，不久败亡。",
        "origin": "李云汉《从容共到清党》（MDL-HZ-001）"
      },
      {"text":"浙江青田人，长期掌管浙江警务；1926年10月任国民革命军第十八军军长，10月16日宣布浙江独立。","origin":"维基百科《夏超》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E5%A4%8F%E8%B6%85_(1882%E5%B9%B4)"},
      {"text":"兵败后被孙传芳部俘获，10月23日遭秘密处决。","origin":"维基百科《夏超》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E5%A4%8F%E8%B6%85_(1882%E5%B9%B4)"}
    ],
    "summaryEn": [
      {
        "text": "Xia Chao (1882–1926). Served as governor of Zhejiang.",
        "origin": "Chinese Wikipedia article on Xia Chao",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E5%A4%8F%E8%B6%85_(1882%E5%B9%B4)"
      },
      {
        "text": "Declared for the revolution in October 1926 and was soon defeated.",
        "origin": "Li Yunhan, “From Admitting the Communists to the Party Purge” (MDL-HZ-001)"
      },
      {"text":"From Qingtian, Zhejiang, he long headed the provincial police; in October 1926 he was named commander of the Eighteenth Army and declared Zhejiang independent on October 16.","origin":"Chinese Wikipedia article on Xia Chao","originUrl":"https://zh.wikipedia.org/zh-hans/%E5%A4%8F%E8%B6%85_(1882%E5%B9%B4)"},
      {"text":"Defeated and captured by Sun Chuanfang’s troops, he was secretly executed on October 23.","origin":"Chinese Wikipedia article on Xia Chao","originUrl":"https://zh.wikipedia.org/zh-hans/%E5%A4%8F%E8%B6%85_(1882%E5%B9%B4)"}
    ],
    "externalLinks": [
      {
        "labelZh": "维基百科：夏超",
        "labelEn": "Wikipedia (ZH): Xia Chao",
        "url": "https://zh.wikipedia.org/zh-hans/%E5%A4%8F%E8%B6%85_(1882%E5%B9%B4)",
        "kind": "wikipedia-zh"
      },
      {"labelZh":"维基百科（英文）：夏超","labelEn":"Wikipedia (EN): Xia Chao","url":"https://en.wikipedia.org/wiki/Xia_Chao","kind":"wikipedia-en"}
    ],
    "lifespanZh": "1882—1926",
    "lifespanEn": "1882–1926"
  },
  {
    "slug": "meng-zhaoyue",
    "nameZh": "孟昭月",
    "nameEn": "Meng Zhaoyue",
    "group": "northern-expedition",
    "wikiStatus": "wiki",
    "roleInArchiveZh": "记为孙传芳部将，重据浙江并大事搜捕。",
    "roleInArchiveEn": "Recorded as Sun Chuanfang’s general who retook Zhejiang and carried out wide arrests.",
    "archiveMentions": [
      {
        "archiveId": "MDL-HZ-001",
        "slugKey": "li-yunhan-qingdang-hangzhou",
        "noteZh": "记为孙传芳部将，重据浙江并大事搜捕。",
        "noteEn": "Recorded as Sun Chuanfang’s general who retook Zhejiang and carried out wide arrests."
      }
    ],
    "summaryZh": [
      {
        "text": "孟昭月生卒年为1887—1943（该条目另记有1967年卒年之说）。",
        "origin": "维基百科《孟昭月》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E5%AD%9F%E6%98%AD%E6%9C%88"
      },
      {
        "text": "记为孙传芳部将，重据浙江并大事搜捕。",
        "origin": "李云汉《从容共到清党》（MDL-HZ-001）"
      },
      {"text":"山东寿张人，1926年12月任孙传芳五省联军第三方面军司令兼代理浙军总司令，1927年2月为东路军击败。","origin":"维基百科《孟昭月》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E5%AD%9F%E6%98%AD%E6%9C%88"},
      {"text":"此后避居天津租界，拒绝出任汪精卫政权职务；条目注明1967年卒年说出自《台前县志》。","origin":"维基百科《孟昭月》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E5%AD%9F%E6%98%AD%E6%9C%88"}
    ],
    "summaryEn": [
      {
        "text": "Meng Zhaoyue (1887–1943; the article also notes a claimed death year of 1967).",
        "origin": "Chinese Wikipedia article on Meng Zhaoyue",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E5%AD%9F%E6%98%AD%E6%9C%88"
      },
      {
        "text": "Recorded as Sun Chuanfang’s general who retook Zhejiang and carried out wide arrests.",
        "origin": "Li Yunhan, “From Admitting the Communists to the Party Purge” (MDL-HZ-001)"
      },
      {"text":"From Shouzhang, Shandong, he was made commander of Sun Chuanfang’s Third Front Army and acting Zhejiang commander in December 1926, and was beaten by the Eastern Route Army in February 1927.","origin":"Chinese Wikipedia article on Meng Zhaoyue","originUrl":"https://zh.wikipedia.org/zh-hans/%E5%AD%9F%E6%98%AD%E6%9C%88"},
      {"text":"He then withdrew to the Tianjin concessions and refused a post under Wang Jingwei’s regime; the article sources the 1967 death year to the Taiqian county gazetteer.","origin":"Chinese Wikipedia article on Meng Zhaoyue","originUrl":"https://zh.wikipedia.org/zh-hans/%E5%AD%9F%E6%98%AD%E6%9C%88"}
    ],
    "externalLinks": [
      {
        "labelZh": "维基百科：孟昭月",
        "labelEn": "Wikipedia (ZH): Meng Zhaoyue",
        "url": "https://zh.wikipedia.org/zh-hans/%E5%AD%9F%E6%98%AD%E6%9C%88",
        "kind": "wikipedia-zh"
      }
    ],
    "lifespanZh": "1887—1943（该条目另记有1967年卒年之说）",
    "lifespanEn": "1887–1943; the article also notes a claimed death year of 1967"
  },
  {
    "slug": "jiang-zungui",
    "nameZh": "蒋尊簋",
    "nameEn": "Jiang Zungui",
    "group": "northern-expedition",
    "wikiStatus": "wiki",
    "roleInArchiveZh": "浙江临时政治会议组成人员。",
    "roleInArchiveEn": "Member of the provisional political council of Zhejiang.",
    "archiveMentions": [
      {
        "archiveId": "MDL-HZ-001",
        "slugKey": "li-yunhan-qingdang-hangzhou",
        "noteZh": "浙江临时政治会议组成人员。",
        "noteEn": "Member of the provisional political council of Zhejiang."
      }
    ],
    "summaryZh": [
      {
        "text": "蒋尊簋生卒年为1882—1931。",
        "origin": "维基百科《蒋尊簋》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E8%92%8B%E5%B0%8A%E7%B0%8B"
      },
      {
        "text": "浙江临时政治会议组成人员。",
        "origin": "李云汉《从容共到清党》（MDL-HZ-001）"
      },
      {"text":"浙江诸暨人，日本陆军士官学校毕业，光复会、同盟会员，1912年任浙江都督。","origin":"维基百科《蒋尊簋》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E8%92%8B%E5%B0%8A%E7%B0%8B"}
    ],
    "summaryEn": [
      {
        "text": "Jiang Zungui (1882–1931).",
        "origin": "Chinese Wikipedia article on Jiang Zungui",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E8%92%8B%E5%B0%8A%E7%B0%8B"
      },
      {
        "text": "Member of the provisional political council of Zhejiang.",
        "origin": "Li Yunhan, “From Admitting the Communists to the Party Purge” (MDL-HZ-001)"
      },
      {"text":"From Zhuji, Zhejiang, a Japanese Army Academy graduate and member of the Restoration Society and Tongmenghui, he served as military governor of Zhejiang in 1912.","origin":"Chinese Wikipedia article on Jiang Zungui","originUrl":"https://zh.wikipedia.org/zh-hans/%E8%92%8B%E5%B0%8A%E7%B0%8B"}
    ],
    "externalLinks": [
      {
        "labelZh": "维基百科：蒋尊簋",
        "labelEn": "Wikipedia (ZH): Jiang Zungui",
        "url": "https://zh.wikipedia.org/zh-hans/%E8%92%8B%E5%B0%8A%E7%B0%8B",
        "kind": "wikipedia-zh"
      }
    ],
    "lifespanZh": "1882—1931",
    "lifespanEn": "1882–1931"
  },
  {
    "slug": "chu-fucheng",
    "nameZh": "褚辅成",
    "nameEn": "Chu Fucheng",
    "group": "northern-expedition",
    "wikiStatus": "wiki",
    "roleInArchiveZh": "浙江临时政务委员会代理主席。",
    "roleInArchiveEn": "Acting chair of Zhejiang’s provisional administrative committee.",
    "archiveMentions": [
      {"archiveId": "MDL-HZ-002", "slugKey": "shao-yuanchong-diary-hangzhou-1927", "noteZh": "4月14日记其被看守于行营。", "noteEn": "Recorded on April 14 as held at the field headquarters."},
      {
        "archiveId": "MDL-HZ-001",
        "slugKey": "li-yunhan-qingdang-hangzhou",
        "noteZh": "浙江临时政务委员会代理主席。",
        "noteEn": "Acting chair of Zhejiang’s provisional administrative committee."
      }
    ],
    "summaryZh": [
      {
        "text": "褚辅成生卒年为1873—1948。九三学社发起人之一。",
        "origin": "维基百科《褚辅成》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E8%A4%9A%E8%BE%85%E6%88%90"
      },
      {
        "text": "浙江临时政务委员会代理主席。",
        "origin": "李云汉《从容共到清党》（MDL-HZ-001）"
      },
      {"text":"浙江嘉兴人，光复会、同盟会员，1927年任浙江省政府委员兼民政厅长。","origin":"维基百科《褚辅成》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E8%A4%9A%E8%BE%85%E6%88%90"},
      {"text":"后在嘉兴掩护韩国临时政府领导人金九避难。","origin":"维基百科《褚辅成》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E8%A4%9A%E8%BE%85%E6%88%90"}
    ],
    "summaryEn": [
      {
        "text": "Chu Fucheng (1873–1948). One of the founders of the Jiusan Society.",
        "origin": "Chinese Wikipedia article on Chu Fucheng",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E8%A4%9A%E8%BE%85%E6%88%90"
      },
      {
        "text": "Acting chair of Zhejiang’s provisional administrative committee.",
        "origin": "Li Yunhan, “From Admitting the Communists to the Party Purge” (MDL-HZ-001)"
      },
      {"text":"From Jiaxing, a Restoration Society and Tongmenghui member, he was a Zhejiang provincial government member and head of civil affairs in 1927.","origin":"Chinese Wikipedia article on Chu Fucheng","originUrl":"https://zh.wikipedia.org/zh-hans/%E8%A4%9A%E8%BE%85%E6%88%90"},
      {"text":"He later sheltered Kim Gu, a leader of the Korean Provisional Government, in Jiaxing.","origin":"Chinese Wikipedia article on Chu Fucheng","originUrl":"https://zh.wikipedia.org/zh-hans/%E8%A4%9A%E8%BE%85%E6%88%90"}
    ],
    "externalLinks": [
      {
        "labelZh": "维基百科：褚辅成",
        "labelEn": "Wikipedia (ZH): Chu Fucheng",
        "url": "https://zh.wikipedia.org/zh-hans/%E8%A4%9A%E8%BE%85%E6%88%90",
        "kind": "wikipedia-zh"
      }
    ],
    "lifespanZh": "1873—1948",
    "lifespanEn": "1873–1948"
  },
  {
    "slug": "xu-baoju",
    "nameZh": "许宝驹",
    "nameEn": "Xu Baoju",
    "group": "northern-expedition",
    "wikiStatus": "wiki",
    "roleInArchiveZh": "受张人杰派遣与夏超联络。",
    "roleInArchiveEn": "Sent by Zhang Renjie to make contact with Xia Chao.",
    "archiveMentions": [
      {
        "archiveId": "MDL-HZ-001",
        "slugKey": "li-yunhan-qingdang-hangzhou",
        "noteZh": "受张人杰派遣与夏超联络。",
        "noteEn": "Sent by Zhang Renjie to make contact with Xia Chao."
      }
    ],
    "summaryZh": [
      {
        "text": "许宝驹生卒年为1899—1960。",
        "origin": "维基百科《许宝驹》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E8%AE%B8%E5%AE%9D%E9%A9%B9"
      },
      {
        "text": "受张人杰派遣与夏超联络。",
        "origin": "李云汉《从容共到清党》（MDL-HZ-001）"
      },
      {"text":"杭州人，北京大学国文系毕业；1926年任国民革命军第十八军党代表，与马叙伦等赴杭促请夏超起义。","origin":"维基百科《许宝驹》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E8%AE%B8%E5%AE%9D%E9%A9%B9"},
      {"text":"后为三民主义同志联合会创始人之一和民革中央常委。","origin":"维基百科《许宝驹》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E8%AE%B8%E5%AE%9D%E9%A9%B9"}
    ],
    "summaryEn": [
      {
        "text": "Xu Baoju (1899–1960).",
        "origin": "Chinese Wikipedia article on Xu Baoju",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E8%AE%B8%E5%AE%9D%E9%A9%B9"
      },
      {
        "text": "Sent by Zhang Renjie to make contact with Xia Chao.",
        "origin": "Li Yunhan, “From Admitting the Communists to the Party Purge” (MDL-HZ-001)"
      },
      {"text":"A Hangzhou native and Peking University graduate, he was party representative of the Eighteenth Army in 1926 and went with Ma Xulun and others to urge Xia Chao to rise.","origin":"Chinese Wikipedia article on Xu Baoju","originUrl":"https://zh.wikipedia.org/zh-hans/%E8%AE%B8%E5%AE%9D%E9%A9%B9"},
      {"text":"He later co-founded the Federation of Comrades of the Three Principles of the People and sat on the Revolutionary Committee of the Kuomintang’s central standing committee.","origin":"Chinese Wikipedia article on Xu Baoju","originUrl":"https://zh.wikipedia.org/zh-hans/%E8%AE%B8%E5%AE%9D%E9%A9%B9"}
    ],
    "externalLinks": [
      {
        "labelZh": "维基百科：许宝驹",
        "labelEn": "Wikipedia (ZH): Xu Baoju",
        "url": "https://zh.wikipedia.org/zh-hans/%E8%AE%B8%E5%AE%9D%E9%A9%B9",
        "kind": "wikipedia-zh"
      }
    ],
    "lifespanZh": "1899—1960",
    "lifespanEn": "1899–1960"
  },
  {
    "slug": "han-baohua",
    "nameZh": "韩宝华",
    "nameEn": "Han Baohua",
    "group": "northern-expedition",
    "wikiStatus": "wiki",
    "roleInArchiveZh": "书中记其与宣中华把持浙江党务。",
    "roleInArchiveEn": "The book says Han and Xuan Zhonghua controlled the party apparatus in Zhejiang.",
    "archiveMentions":     [
      {
        "archiveId": "MDL-HZ-001",
        "slugKey": "li-yunhan-qingdang-hangzhou",
        "noteZh": "书中记其与宣中华把持浙江党务；列名于通缉名单。",
        "noteEn": "The book says Han and Xuan Zhonghua controlled the party apparatus in Zhejiang. Named on the wanted list."
      }
    ],
    "summaryZh": [
      {
        "text": "韩宝华生卒年为1878—1930。教育家、政治人物，属国民党左派。",
        "origin": "维基百科《韩宝华》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E9%9F%A9%E5%AE%9D%E5%8D%8E"
      },
      {
        "text": "书中记其与宣中华把持浙江党务。",
        "origin": "李云汉《从容共到清党》（MDL-HZ-001）"
      },
      {"text":"浙江安吉人，律师；夏超败亡后赴江西任东路军总参议，引军入浙。","origin":"维基百科《韩宝华》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E9%9F%A9%E5%AE%9D%E5%8D%8E"},
      {"text":"四一二后因参与反对张静江主浙而遭缉捕，避居上海。","origin":"维基百科《韩宝华》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E9%9F%A9%E5%AE%9D%E5%8D%8E"}
    ],
    "summaryEn": [
      {
        "text": "Han Baohua (1878–1930). An educator and politician of the Kuomintang left.",
        "origin": "Chinese Wikipedia article on Han Baohua",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E9%9F%A9%E5%AE%9D%E5%8D%8E"
      },
      {
        "text": "The book says Han and Xuan Zhonghua controlled the party apparatus in Zhejiang.",
        "origin": "Li Yunhan, “From Admitting the Communists to the Party Purge” (MDL-HZ-001)"
      },
      {"text":"A lawyer from Anji, Zhejiang, he fled to Jiangxi after Xia Chao’s fall, became chief adviser to the Eastern Route Army and guided it into Zhejiang.","origin":"Chinese Wikipedia article on Han Baohua","originUrl":"https://zh.wikipedia.org/zh-hans/%E9%9F%A9%E5%AE%9D%E5%8D%8E"},
      {"text":"After April 12, 1927 he was hunted for opposing Zhang Jingjiang’s control of Zhejiang and withdrew to Shanghai.","origin":"Chinese Wikipedia article on Han Baohua","originUrl":"https://zh.wikipedia.org/zh-hans/%E9%9F%A9%E5%AE%9D%E5%8D%8E"}
    ],
    "externalLinks": [
      {
        "labelZh": "维基百科：韩宝华",
        "labelEn": "Wikipedia (ZH): Han Baohua",
        "url": "https://zh.wikipedia.org/zh-hans/%E9%9F%A9%E5%AE%9D%E5%8D%8E",
        "kind": "wikipedia-zh"
      }
    ],
    "lifespanZh": "1878—1930",
    "lifespanEn": "1878–1930"
  },
  {
    "slug": "chen-jicheng",
    "nameZh": "陈继承",
    "nameEn": "Chen Jicheng",
    "group": "northern-expedition",
    "wikiStatus": "wiki",
    "roleInArchiveZh": "1927年3月杭州冲突后到场处置的师长。",
    "roleInArchiveEn": "Division commander who arrived to settle the Hangzhou clashes of March 1927.",
    "archiveMentions": [
      {
        "archiveId": "MDL-HZ-001",
        "slugKey": "li-yunhan-qingdang-hangzhou",
        "noteZh": "1927年3月杭州冲突后到场处置的师长。",
        "noteEn": "Division commander who arrived to settle the Hangzhou clashes of March 1927."
      }
    ],
    "summaryZh": [
      {
        "text": "陈继承生卒年为1893—1971。",
        "origin": "维基百科《陈继承》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E9%99%88%E7%BB%A7%E6%89%BF"
      },
      {
        "text": "1927年3月杭州冲突后到场处置的师长。",
        "origin": "李云汉《从容共到清党》（MDL-HZ-001）"
      },
      {"text":"江苏靖江人，黄埔军校战术教官出身，1926年12月任国民革命军第22师师长，参与浙江战事。","origin":"维基百科《陈继承》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E9%99%88%E7%BB%A7%E6%89%BF"}
    ],
    "summaryEn": [
      {
        "text": "Chen Jicheng (1893–1971).",
        "origin": "Chinese Wikipedia article on Chen Jicheng",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E9%99%88%E7%BB%A7%E6%89%BF"
      },
      {
        "text": "Division commander who arrived to settle the Hangzhou clashes of March 1927.",
        "origin": "Li Yunhan, “From Admitting the Communists to the Party Purge” (MDL-HZ-001)"
      },
      {"text":"From Jingjiang, Jiangsu, a former Whampoa tactics instructor, he became commander of the 22nd Division in December 1926 and fought in the Zhejiang campaign.","origin":"Chinese Wikipedia article on Chen Jicheng","originUrl":"https://zh.wikipedia.org/zh-hans/%E9%99%88%E7%BB%A7%E6%89%BF"}
    ],
    "externalLinks": [
      {
        "labelZh": "维基百科：陈继承",
        "labelEn": "Wikipedia (ZH): Chen Jicheng",
        "url": "https://zh.wikipedia.org/zh-hans/%E9%99%88%E7%BB%A7%E6%89%BF",
        "kind": "wikipedia-zh"
      }
    ],
    "lifespanZh": "1893—1971",
    "lifespanEn": "1893–1971"
  },
  {
    "slug": "li-liejun",
    "nameZh": "李烈钧",
    "nameEn": "Li Liejun",
    "group": "northern-expedition",
    "wikiStatus": "wiki",
    "roleInArchiveZh": "4月27日杭州各界集会欢迎。",
    "roleInArchiveEn": "Welcomed at the Hangzhou mass meeting of April 27.",
    "archiveMentions": [
      {
        "archiveId": "MDL-HZ-001",
        "slugKey": "li-yunhan-qingdang-hangzhou",
        "noteZh": "4月27日杭州各界集会欢迎。",
        "noteEn": "Welcomed at the Hangzhou mass meeting of April 27."
      }
    ],
    "summaryZh": [
      {
        "text": "李烈钧生卒年为1882—1946。",
        "origin": "维基百科《李烈钧》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E6%9D%8E%E7%83%88%E9%92%A7"
      },
      {
        "text": "4月27日杭州各界集会欢迎。",
        "origin": "李云汉《从容共到清党》（MDL-HZ-001）"
      },
      {"text":"江西武宁人，1927年4月起任南京国民政府常务委员兼军事委员会常务委员。","origin":"维基百科《李烈钧》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E6%9D%8E%E7%83%88%E9%92%A7"}
    ],
    "summaryEn": [
      {
        "text": "Li Liejun (1882–1946).",
        "origin": "Chinese Wikipedia article on Li Liejun",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E6%9D%8E%E7%83%88%E9%92%A7"
      },
      {
        "text": "Welcomed at the Hangzhou mass meeting of April 27.",
        "origin": "Li Yunhan, “From Admitting the Communists to the Party Purge” (MDL-HZ-001)"
      },
      {"text":"From Wuning, Jiangxi, he was from April 1927 a standing member of the Nanjing National Government and of its Military Affairs Commission.","origin":"Chinese Wikipedia article on Li Liejun","originUrl":"https://zh.wikipedia.org/zh-hans/%E6%9D%8E%E7%83%88%E9%92%A7"}
    ],
    "externalLinks": [
      {
        "labelZh": "维基百科：李烈钧",
        "labelEn": "Wikipedia (ZH): Li Liejun",
        "url": "https://zh.wikipedia.org/zh-hans/%E6%9D%8E%E7%83%88%E9%92%A7",
        "kind": "wikipedia-zh"
      },
      {"labelZh":"维基百科（英文）：李烈钧","labelEn":"Wikipedia (EN): Li Liejun","url":"https://en.wikipedia.org/wiki/Li_Liejun","kind":"wikipedia-en"}
    ],
    "lifespanZh": "1882—1946",
    "lifespanEn": "1882–1946"
  },
  {
    "slug": "ge-wuqi",
    "nameZh": "葛武棨",
    "nameEn": "Ge Wuqi",
    "group": "northern-expedition",
    "wikiStatus": "wiki",
    "roleInArchiveZh": "中央组织部派赴浙江的特派员。",
    "roleInArchiveEn": "Special envoy sent to Zhejiang by the Central Organization Department.",
    "archiveMentions": [
      {"archiveId": "MDL-HZ-002", "slugKey": "shao-yuanchong-diary-hangzhou-1927", "noteZh": "党务特派员，任省党部妇女部长。", "noteEn": "Head of the women’s department."},
      {
        "archiveId": "MDL-HZ-001",
        "slugKey": "li-yunhan-qingdang-hangzhou",
        "noteZh": "中央组织部派赴浙江的特派员。",
        "noteEn": "Special envoy sent to Zhejiang by the Central Organization Department."
      }
    ],
    "summaryZh": [
      {
        "text": "葛武棨生卒年为1901—1981。",
        "origin": "维基百科《葛武棨》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E8%91%9B%E6%AD%A6%E6%A3%A8"
      },
      {
        "text": "中央组织部派赴浙江的特派员。",
        "origin": "李云汉《从容共到清党》（MDL-HZ-001）"
      },
      {"text":"浙江浦江人，后任国民党中央农工部副部长、陆军中将，1949年赴台湾。","origin":"维基百科《葛武棨》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E8%91%9B%E6%AD%A6%E6%A3%A8"}
    ],
    "summaryEn": [
      {
        "text": "Ge Wuqi (1901–1981).",
        "origin": "Chinese Wikipedia article on Ge Wuqi",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E8%91%9B%E6%AD%A6%E6%A3%A8"
      },
      {
        "text": "Special envoy sent to Zhejiang by the Central Organization Department.",
        "origin": "Li Yunhan, “From Admitting the Communists to the Party Purge” (MDL-HZ-001)"
      },
      {"text":"From Pujiang, Zhejiang, he later became deputy head of the KMT’s Peasants and Workers Department and a lieutenant general, moving to Taiwan in 1949.","origin":"Chinese Wikipedia article on Ge Wuqi","originUrl":"https://zh.wikipedia.org/zh-hans/%E8%91%9B%E6%AD%A6%E6%A3%A8"}
    ],
    "externalLinks": [
      {
        "labelZh": "维基百科：葛武棨",
        "labelEn": "Wikipedia (ZH): Ge Wuqi",
        "url": "https://zh.wikipedia.org/zh-hans/%E8%91%9B%E6%AD%A6%E6%A3%A8",
        "kind": "wikipedia-zh"
      }
    ],
    "lifespanZh": "1901—1981",
    "lifespanEn": "1901–1981"
  },
  {
    "slug": "zheng-yi",
    "nameZh": "郑异",
    "nameEn": "Zheng Yi",
    "group": "northern-expedition",
    "wikiStatus": "wiki",
    "roleInArchiveZh": "中央组织部派赴浙江的特派员。",
    "roleInArchiveEn": "Special envoy sent to Zhejiang by the Central Organization Department.",
    "archiveMentions": [
      {"archiveId": "MDL-HZ-002", "slugKey": "shao-yuanchong-diary-hangzhou-1927", "noteZh": "党务特派员，任省党部常务委员兼农民部长。", "noteEn": "Standing member and head of the peasant department."},
      {
        "archiveId": "MDL-HZ-001",
        "slugKey": "li-yunhan-qingdang-hangzhou",
        "noteZh": "中央组织部派赴浙江的特派员。",
        "noteEn": "Special envoy sent to Zhejiang by the Central Organization Department."
      }
    ],
    "summaryZh": [
      {
        "text": "郑异生卒年为1904—1984。",
        "origin": "维基百科《郑亦同》条目（由“郑异”转向）",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E9%83%91%E5%BC%82"
      },
      {
        "text": "中央组织部派赴浙江的特派员。",
        "origin": "李云汉《从容共到清党》（MDL-HZ-001）"
      },
      {"text":"原名郑异，字亦同，浙江乐清人；1927年4月15日与萧铮等受中央指派接收浙江省党部。","origin":"维基百科《郑异》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E9%83%91%E5%BC%82"},
      {"text":"1950年移居新加坡，改名郑衍通，任南洋大学教授。","origin":"维基百科《郑异》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E9%83%91%E5%BC%82"}
    ],
    "summaryEn": [
      {
        "text": "Zheng Yi (1904–1984).",
        "origin": "Chinese Wikipedia article 郑亦同 (redirect from 郑异)",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E9%83%91%E5%BC%82"
      },
      {
        "text": "Special envoy sent to Zhejiang by the Central Organization Department.",
        "origin": "Li Yunhan, “From Admitting the Communists to the Party Purge” (MDL-HZ-001)"
      },
      {"text":"Born Zheng Yi, courtesy name Yitong, of Yueqing, Zhejiang, he was appointed on April 15, 1927, with Xiao Zheng and others, to take over the Zhejiang provincial party.","origin":"Chinese Wikipedia article on Zheng Yi","originUrl":"https://zh.wikipedia.org/zh-hans/%E9%83%91%E5%BC%82"},
      {"text":"He moved to Singapore in 1950 under the name Zheng Yantong and became a professor at Nanyang University.","origin":"Chinese Wikipedia article on Zheng Yi","originUrl":"https://zh.wikipedia.org/zh-hans/%E9%83%91%E5%BC%82"}
    ],
    "externalLinks": [
      {
        "labelZh": "维基百科：郑异",
        "labelEn": "Wikipedia (ZH): Zheng Yi",
        "url": "https://zh.wikipedia.org/zh-hans/%E9%83%91%E5%BC%82",
        "kind": "wikipedia-zh"
      }
    ],
    "lifespanZh": "1904—1984",
    "lifespanEn": "1904–1984"
  },
  {
    "slug": "an-ticheng",
    "nameZh": "安体诚",
    "nameEn": "An Ticheng",
    "group": "northern-expedition",
    "wikiStatus": "wiki",
    "roleInArchiveZh": "书中记其后被捕杀。",
    "roleInArchiveEn": "Recorded as later arrested and killed.",
    "archiveMentions": [
      {
        "archiveId": "MDL-HZ-001",
        "slugKey": "li-yunhan-qingdang-hangzhou",
        "noteZh": "书中记其后被捕杀。",
        "noteEn": "Recorded as later arrested and killed."
      }
    ],
    "summaryZh": [
      {
        "text": "安体诚生卒年为1896—1927。",
        "origin": "维基百科《安体诚》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E5%AE%89%E4%BD%93%E8%AF%9A"
      },
      {
        "text": "书中记其后被捕杀。",
        "origin": "李云汉《从容共到清党》第十章第三节（电子书，页码待核）"
      },
      {"text":"直隶丰润人，1922年加入中共，1923年起任教杭州法政专门学校，1926年赴黄埔军校任政治教官。","origin":"维基百科《安体诚》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E5%AE%89%E4%BD%93%E8%AF%9A"},
      {"text":"四一二后在上海法租界被捕，1927年5月16日在龙华遇害。","origin":"维基百科《安体诚》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E5%AE%89%E4%BD%93%E8%AF%9A"}
    ],
    "summaryEn": [
      {
        "text": "An Ticheng (1896–1927).",
        "origin": "Chinese Wikipedia article on An Ticheng",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E5%AE%89%E4%BD%93%E8%AF%9A"
      },
      {
        "text": "Recorded as later arrested and killed.",
        "origin": "Li Yunhan, “From Admitting the Communists to the Party Purge,” ch. 10, §3 (e-book)"
      },
      {"text":"From Fengrun, Zhili, he joined the Communist Party in 1922, taught at the Hangzhou law and political college from 1923 and became a Whampoa political instructor in 1926.","origin":"Chinese Wikipedia article on An Ticheng","originUrl":"https://zh.wikipedia.org/zh-hans/%E5%AE%89%E4%BD%93%E8%AF%9A"},
      {"text":"Arrested in Shanghai’s French Concession after April 12, he was killed at Longhua on May 16, 1927.","origin":"Chinese Wikipedia article on An Ticheng","originUrl":"https://zh.wikipedia.org/zh-hans/%E5%AE%89%E4%BD%93%E8%AF%9A"}
    ],
    "externalLinks": [
      {
        "labelZh": "维基百科：安体诚",
        "labelEn": "Wikipedia (ZH): An Ticheng",
        "url": "https://zh.wikipedia.org/zh-hans/%E5%AE%89%E4%BD%93%E8%AF%9A",
        "kind": "wikipedia-zh"
      }
    ],
    "lifespanZh": "1896—1927",
    "lifespanEn": "1896–1927"
  },
  {
    "slug": "jiang-dongqin",
    "nameZh": "江董琴",
    "nameEn": "Jiang Dongqin",
    "group": "northern-expedition",
    "wikiStatus": "archive-only",
    "roleInArchiveZh": "东路军政治部主任，后被撤换。",
    "roleInArchiveEn": "Political department director of the Eastern Route Army, later removed.",
    "archiveMentions":     [
      {
        "archiveId": "MDL-HZ-001",
        "slugKey": "li-yunhan-qingdang-hangzhou",
        "noteZh": "东路军政治部主任，后被撤换；列名于通缉名单。",
        "noteEn": "Political department director of the Eastern Route Army, later removed. Named on the wanted list."
      }
    ],
    "summaryZh": [
      {
        "text": "本馆尚未找到可核实的独立传记页面。",
        "origin": "本馆编者说明"
      },
      {
        "text": "东路军政治部主任，后被撤换。",
        "origin": "李云汉《从容共到清党》（MDL-HZ-001）"
      }
    ],
    "summaryEn": [
      {
        "text": "The archive has not yet found a verifiable biography page.",
        "origin": "Archive editorial note"
      },
      {
        "text": "Political department director of the Eastern Route Army, later removed.",
        "origin": "Li Yunhan, “From Admitting the Communists to the Party Purge” (MDL-HZ-001)"
      }
    ],
    "externalLinks": []
  },
  {
    "slug": "xuan-zhonghua",
    "nameZh": "宣中华",
    "nameEn": "Xuan Zhonghua",
    lifespanZh: "1898—1927",
    lifespanEn: "1898–1927",
    "group": "northern-expedition",
    "wikiStatus": 'reference',
    "roleInArchiveZh": "书中记其与韩宝华把持浙江党务。",
    "roleInArchiveEn": "The book says Xuan and Han Baohua controlled the party apparatus in Zhejiang.",
    "archiveMentions":     [
      {
        "archiveId": "MDL-HZ-001",
        "slugKey": "li-yunhan-qingdang-hangzhou",
        "noteZh": "书中记其与韩宝华把持浙江党务；记其以省党部名义要求解散职工联合会；同节又记其后被捕杀。",
        "noteEn": "The book says Xuan and Han Baohua controlled the party apparatus in Zhejiang. Asked in the provincial party’s name for the Workers’ Federation to be dissolved; later killed."
      }
    ],
    "summaryZh": [
      {"text": "《邵元冲日记》注释记其原名钟华，字广文，生于1898年，浙江诸暨人；1924年加入中国共产党，1927年4月在龙华车站被捕，同月就义。", "origin": "《邵元冲日记》（上海人民出版社1990年版），第318页注"},
      {
        "text": "书中记其与韩宝华把持浙江党务。",
        "origin": "李云汉《从容共到清党》（MDL-HZ-001）"
      },
      {"text":"1921年加入社会主义青年团，五四时期任浙江省中等以上学生联合会理事长；1925年1月任中共杭州地委书记，后任国民党浙江省党部常委兼中共党团书记。","origin":"宣中华，上海红色文化资源网（内容来源：中共上海市委党史研究室），2019-05-04","originUrl":"https://shhongse.fudan.edu.cn/info/1059/1830.htm"},
      {"text":"1927年4月14日赴上海途中被捕，4月17日在龙华遇害。","origin":"宣中华，上海红色文化资源网（内容来源：中共上海市委党史研究室），2019-05-04","originUrl":"https://shhongse.fudan.edu.cn/info/1059/1830.htm"}
    ],
    "summaryEn": [
      {"text": "A footnote in the Shao Yuanchong Diary says Xuan was born in 1898 in Zhuji, joined the Communist Party in 1924, was arrested at Longhua station in April 1927 and was killed that month.", "origin": "Shao Yuanchong Diary (Shanghai People’s Publishing House, 1990), p. 318, footnote"},
      {
        "text": "The book says Xuan and Han Baohua controlled the party apparatus in Zhejiang.",
        "origin": "Li Yunhan, “From Admitting the Communists to the Party Purge” (MDL-HZ-001)"
      },
      {"text":"He joined the Socialist Youth League in 1921 after leading Zhejiang’s student federation in the May Fourth era; he became secretary of the CCP Hangzhou Local Committee in January 1925 and later a standing member of the KMT provincial party and secretary of its CCP group.","origin":"“Xuan Zhonghua”, Shanghai Red Culture Resources (source: Shanghai Party History Research Office), 2019-05-04","originUrl":"https://shhongse.fudan.edu.cn/info/1059/1830.htm"},
      {"text":"Arrested on April 14, 1927 on the way to Shanghai, he was executed at Longhua on April 17.","origin":"“Xuan Zhonghua”, Shanghai Red Culture Resources (source: Shanghai Party History Research Office), 2019-05-04","originUrl":"https://shhongse.fudan.edu.cn/info/1059/1830.htm"}
    ],
    "externalLinks": [
      {"labelZh":"上海红色文化资源网：宣中华","labelEn":"Shanghai Red Culture Resources: Xuan Zhonghua","url":"https://shhongse.fudan.edu.cn/info/1059/1830.htm","kind":"reference"}
    ]
  },
  {
    "slug": "wang-jun",
    "nameZh": "王俊",
    "nameEn": "Wang Jun",
    lifespanZh: "1894—1976",
    lifespanEn: "1894–1976",
    "group": "northern-expedition",
    "wikiStatus": 'wiki',
    "roleInArchiveZh": "宁温台防守司令，下令解散宁波总工会。",
    "roleInArchiveEn": "Ningbo–Wenzhou–Taizhou defense commander who ordered the Ningbo General Union dissolved.",
    "archiveMentions": [
      {"archiveId": "MDL-HZ-002", "slugKey": "shao-yuanchong-diary-hangzhou-1927", "noteZh": "4月14日记从宣中华箱中检出电稿。", "noteEn": "Telegram drafts were reported found in Xuan’s trunk (April 14)."},
      {
        "archiveId": "MDL-HZ-001",
        "slugKey": "li-yunhan-qingdang-hangzhou",
        "noteZh": "宁温台防守司令，下令解散宁波总工会。",
        "noteEn": "Ningbo–Wenzhou–Taizhou defense commander who ordered the Ningbo General Union dissolved."
      }
    ],
    "summaryZh": [
      {
        "text": "宁温台防守司令，下令解散宁波总工会。",
        "origin": "李云汉《从容共到清党》（MDL-HZ-001）"
      },
      {"text":"字达天，广东澄迈（今属海南）人，日本陆军士官学校毕业、黄埔军校教官；北伐中任第一军第一师师长、东路军指挥官，后调任浙东警备司令。","origin":"维基百科《王俊 (立法委員)》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E7%8E%8B%E4%BF%8A_(%E7%AB%8B%E6%B3%95%E5%A7%94%E5%91%98)"},
      {"text":"1927年蒋介石下野时随之去职赴日深造，后创办陆军步兵学校，抗战时任第十二集团军副总司令，1976年在台北病逝。","origin":"维基百科《王俊 (立法委員)》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E7%8E%8B%E4%BF%8A_(%E7%AB%8B%E6%B3%95%E5%A7%94%E5%91%98)"}
    ],
    "summaryEn": [
      {
        "text": "Ningbo–Wenzhou–Taizhou defense commander who ordered the Ningbo General Union dissolved.",
        "origin": "Li Yunhan, “From Admitting the Communists to the Party Purge” (MDL-HZ-001)"
      },
      {"text":"Courtesy name Datian, from Chengmai (now in Hainan), a Japanese Army Academy graduate and Whampoa instructor, he commanded the 1st Division and Eastern Route forces before becoming garrison commander for eastern Zhejiang.","origin":"Chinese Wikipedia article on Wang Jun (1894–1976)","originUrl":"https://zh.wikipedia.org/zh-hans/%E7%8E%8B%E4%BF%8A_(%E7%AB%8B%E6%B3%95%E5%A7%94%E5%91%98)"},
      {"text":"He left his post when Chiang resigned in 1927 to study in Japan, later founded the Infantry School, was deputy commander of the 12th Army Group in the war with Japan and died in Taipei in 1976.","origin":"Chinese Wikipedia article on Wang Jun (1894–1976)","originUrl":"https://zh.wikipedia.org/zh-hans/%E7%8E%8B%E4%BF%8A_(%E7%AB%8B%E6%B3%95%E5%A7%94%E5%91%98)"}
    ],
    "externalLinks": [
      {"labelZh":"维基百科：王俊","labelEn":"Wikipedia (ZH): Wang Jun","url":"https://zh.wikipedia.org/zh-hans/%E7%8E%8B%E4%BF%8A_(%E7%AB%8B%E6%B3%95%E5%A7%94%E5%91%98)","kind":"wikipedia-zh"}
    ]
  },
  {
    "slug": "du-zhenqing",
    "nameZh": "杜震卿",
    "nameEn": "Du Zhenqing",
    "group": "northern-expedition",
    "wikiStatus": "archive-only",
    "roleInArchiveZh": "反共工人领袖，组织职工联合会。",
    "roleInArchiveEn": "Anti-Communist labor leader who organized the Workers’ Federation.",
    "archiveMentions": [
      {
        "archiveId": "MDL-HZ-001",
        "slugKey": "li-yunhan-qingdang-hangzhou",
        "noteZh": "反共工人领袖，组织职工联合会。",
        "noteEn": "Anti-Communist labor leader who organized the Workers’ Federation."
      }
    ],
    "summaryZh": [
      {
        "text": "本馆尚未找到可核实的独立传记页面。",
        "origin": "本馆编者说明"
      },
      {
        "text": "反共工人领袖，组织职工联合会。",
        "origin": "李云汉《从容共到清党》（MDL-HZ-001）"
      }
    ],
    "summaryEn": [
      {
        "text": "The archive has not yet found a verifiable biography page.",
        "origin": "Archive editorial note"
      },
      {
        "text": "Anti-Communist labor leader who organized the Workers’ Federation.",
        "origin": "Li Yunhan, “From Admitting the Communists to the Party Purge” (MDL-HZ-001)"
      }
    ],
    "externalLinks": []
  },
  {
    "slug": "wang-yuchun",
    "nameZh": "王宇春",
    "nameEn": "Wang Yuchun",
    "group": "northern-expedition",
    "wikiStatus": "archive-only",
    "roleInArchiveZh": "宣中华一方报告中所引的告知者。",
    "roleInArchiveEn": "Cited as an informant in the report from Xuan Zhonghua’s side.",
    "archiveMentions": [
      {
        "archiveId": "MDL-HZ-001",
        "slugKey": "li-yunhan-qingdang-hangzhou",
        "noteZh": "宣中华一方报告中所引的告知者。",
        "noteEn": "Cited as an informant in the report from Xuan Zhonghua’s side."
      }
    ],
    "summaryZh": [
      {
        "text": "本馆尚未找到可核实的独立传记页面。",
        "origin": "本馆编者说明"
      },
      {
        "text": "宣中华一方报告中所引的告知者。",
        "origin": "李云汉《从容共到清党》（MDL-HZ-001）"
      }
    ],
    "summaryEn": [
      {
        "text": "The archive has not yet found a verifiable biography page.",
        "origin": "Archive editorial note"
      },
      {
        "text": "Cited as an informant in the report from Xuan Zhonghua’s side.",
        "origin": "Li Yunhan, “From Admitting the Communists to the Party Purge” (MDL-HZ-001)"
      }
    ],
    "externalLinks": []
  },
  {
    "slug": "li-yunhan",
    "nameZh": "李云汉",
    "nameEn": "Li Yunhan",
    "group": "northern-expedition",
    "wikiStatus": 'reference',
    "roleInArchiveZh": "本条史料所据著作的作者。",
    "roleInArchiveEn": "Author of the study this record draws on.",
    "archiveMentions":     [
      {
        "archiveId": "MDL-HZ-001",
        "slugKey": "li-yunhan-qingdang-hangzhou",
        "noteZh": "本条史料所据著作的作者。",
        "noteEn": "Author of the study this record draws on."
      }
    ],
    "summaryZh": [
      {
        "text": "本条史料所据著作的作者。",
        "origin": "李云汉《从容共到清党》（MDL-HZ-001）"
      },
      {"text":"1927年生于山东的中国近现代史学者，任教政治大学三十余年。","origin":"博客來《懷元廬存稿之一：雲漢悠悠九十年》作者简介","originUrl":"https://www.books.com.tw/products/0010789786"},
      {"text":"曾任中国国民党党史会主任委员和中国历史学会理事长。","origin":"博客來《懷元廬存稿之一：雲漢悠悠九十年》作者简介","originUrl":"https://www.books.com.tw/products/0010789786"}
    ],
    "summaryEn": [
      {
        "text": "Author of the study this record draws on.",
        "origin": "Li Yunhan, “From Admitting the Communists to the Party Purge” (MDL-HZ-001)"
      },
      {"text":"A historian of modern China born in Shandong in 1927, he taught at National Chengchi University for more than thirty years.","origin":"Author biography on the Books.com.tw page for Li Yun-han’s memoir","originUrl":"https://www.books.com.tw/products/0010789786"},
      {"text":"He chaired the Kuomintang’s Party History Committee and also headed the Chinese Historical Society.","origin":"Author biography on the Books.com.tw page for Li Yun-han’s memoir","originUrl":"https://www.books.com.tw/products/0010789786"}
    ],
    "externalLinks": [
      {"labelZh":"博客來：李雲漢作者简介","labelEn":"Books.com.tw: author note on Li Yun-han (Chinese)","url":"https://www.books.com.tw/products/0010789786","kind":"reference"}
    ]
  },
  {
    "slug": "shao-yuanchong",
    "nameZh": "邵元冲",
    "nameEn": "Shao Yuanchong",
    "group": "northern-expedition",
    "wikiStatus": "wiki",
    "roleInArchiveZh": "日记作者；浙江省党部常务委员兼宣传部长，被推为杭州市长。",
    "roleInArchiveEn": "Author of the diary; standing member and propaganda head of the provincial party, put forward as mayor of Hangzhou.",
    "archiveMentions": [
      {
        "archiveId": "MDL-HZ-002",
        "slugKey": "shao-yuanchong-diary-hangzhou-1927",
        "noteZh": "日记作者；浙江省党部常务委员兼宣传部长，被推为杭州市长。",
        "noteEn": "Author of the diary; standing member and propaganda head of the provincial party, put forward as mayor of Hangzhou."
      }
    ],
    "summaryZh": [
      {
        "text": "邵元冲（1890—1936），浙江山阴人，1927年任杭州市长。",
        "origin": "维基百科《邵元冲》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E9%82%B5%E5%85%83%E5%86%B2"
      },
      {
        "text": "标注说明记其生于1888年，字翼如，浙江山阴（今绍兴）人；与维基百科所记生年不同。",
        "origin": "《邵元冲日记》标注说明"
      },
      {
        "text": "日记作者；浙江省党部常务委员兼宣传部长，被推为杭州市长。",
        "origin": "《邵元冲日记》（上海人民出版社1990年版），第317–321页"
      },
      {"text":"1925年参加“西山会议”派；1927年10月离任杭州市长。","origin":"维基百科《邵元冲》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E9%82%B5%E5%85%83%E5%86%B2"},
      {"text":"1936年在西安事变中中弹，不治身亡。","origin":"维基百科《邵元冲》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E9%82%B5%E5%85%83%E5%86%B2"}
    ],
    "summaryEn": [
      {
        "text": "Shao Yuanchong (1890–1936). A native of Shanyin, Zhejiang; mayor of Hangzhou in 1927.",
        "origin": "Chinese Wikipedia article on Shao Yuanchong",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E9%82%B5%E5%85%83%E5%86%B2"
      },
      {
        "text": "The annotators give Shao’s birth year as 1888, which differs from Wikipedia.",
        "origin": "Annotators’ preface to the diary"
      },
      {
        "text": "Author of the diary; standing member and propaganda head of the provincial party, put forward as mayor of Hangzhou.",
        "origin": "Shao Yuanchong Diary (Shanghai People’s Publishing House, 1990), pp. 317–321"
      },
      {"text":"He joined the Western Hills group in 1925 and left the Hangzhou mayoralty in October 1927.","origin":"Chinese Wikipedia article on Shao Yuanchong","originUrl":"https://zh.wikipedia.org/zh-hans/%E9%82%B5%E5%85%83%E5%86%B2"},
      {"text":"He was shot during the Xi’an Incident of 1936 and died of his wounds.","origin":"Chinese Wikipedia article on Shao Yuanchong","originUrl":"https://zh.wikipedia.org/zh-hans/%E9%82%B5%E5%85%83%E5%86%B2"}
    ],
    "externalLinks": [
      {
        "labelZh": "维基百科：邵元冲",
        "labelEn": "Wikipedia (ZH): Shao Yuanchong",
        "url": "https://zh.wikipedia.org/zh-hans/%E9%82%B5%E5%85%83%E5%86%B2",
        "kind": "wikipedia-zh"
      },
      {"labelZh":"维基百科（英文）：邵元冲","labelEn":"Wikipedia (EN): Shao Yuanchong","url":"https://en.wikipedia.org/wiki/Shao_Yuanchong","kind":"wikipedia-en"}
    ],
    "lifespanZh": "1890—1936",
    "lifespanEn": "1890–1936"
  },
  {
    "slug": "jiang-menglin",
    "nameZh": "蒋梦麟",
    "nameEn": "Jiang Menglin",
    "group": "northern-expedition",
    "wikiStatus": "wiki",
    "roleInArchiveZh": "与邵元冲同赴杭州，任省政委员兼教育。",
    "roleInArchiveEn": "Went to Hangzhou with Shao; took the education portfolio.",
    "archiveMentions": [
      {
        "archiveId": "MDL-HZ-002",
        "slugKey": "shao-yuanchong-diary-hangzhou-1927",
        "noteZh": "与邵元冲同赴杭州，任省政委员兼教育。",
        "noteEn": "Went to Hangzhou with Shao; took the education portfolio."
      }
    ],
    "summaryZh": [
      {
        "text": "蒋梦麟（1886—1964），浙江余姚人，教育家、政治人物。",
        "origin": "维基百科《蒋梦麟》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E8%92%8B%E6%A2%A6%E9%BA%9F"
      },
      {
        "text": "与邵元冲同赴杭州，任省政委员兼教育。",
        "origin": "《邵元冲日记》（上海人民出版社1990年版），第317–321页"
      },
      {"text":"1927年任浙江省教育厅长和第三中山大学（后浙江大学）校长，后长期主持北京大学。","origin":"维基百科《蒋梦麟》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E8%92%8B%E6%A2%A6%E9%BA%9F"}
    ],
    "summaryEn": [
      {
        "text": "Jiang Menglin (1886–1964). A native of Yuyao, Zhejiang; educator and politician.",
        "origin": "Chinese Wikipedia article on Jiang Menglin",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E8%92%8B%E6%A2%A6%E9%BA%9F"
      },
      {
        "text": "Went to Hangzhou with Shao; took the education portfolio.",
        "origin": "Shao Yuanchong Diary (Shanghai People’s Publishing House, 1990), pp. 317–321"
      },
      {"text":"In 1927 he headed Zhejiang’s education department and the Third Zhongshan University (later Zhejiang University), and afterwards led Peking University for many years.","origin":"Chinese Wikipedia article on Jiang Menglin","originUrl":"https://zh.wikipedia.org/zh-hans/%E8%92%8B%E6%A2%A6%E9%BA%9F"}
    ],
    "externalLinks": [
      {
        "labelZh": "维基百科：蒋梦麟",
        "labelEn": "Wikipedia (ZH): Jiang Menglin",
        "url": "https://zh.wikipedia.org/zh-hans/%E8%92%8B%E6%A2%A6%E9%BA%9F",
        "kind": "wikipedia-zh"
      },
      {"labelZh":"维基百科（英文）：蒋梦麟","labelEn":"Wikipedia (EN): Jiang Menglin","url":"https://en.wikipedia.org/wiki/Jiang_Menglin","kind":"wikipedia-en"}
    ],
    "lifespanZh": "1886—1964",
    "lifespanEn": "1886–1964"
  },
  {
    "slug": "jiang-bocheng",
    "nameZh": "蒋伯诚",
    "nameEn": "Jiang Bocheng",
    "group": "northern-expedition",
    "wikiStatus": 'reference',
    "roleInArchiveZh": "与邵元冲同赴杭州，任省政常务委员兼军事。",
    "roleInArchiveEn": "Went to Hangzhou with Shao; standing committee member with military affairs.",
    "archiveMentions": [
      {
        "archiveId": "MDL-HZ-002",
        "slugKey": "shao-yuanchong-diary-hangzhou-1927",
        "noteZh": "与邵元冲同赴杭州，任省政常务委员兼军事。",
        "noteEn": "Went to Hangzhou with Shao; standing committee member with military affairs."
      }
    ],
    "summaryZh": [
      {
        "text": "与邵元冲同赴杭州，任省政常务委员兼军事。",
        "origin": "《邵元冲日记》（上海人民出版社1990年版），第317–321页"
      },
      {"text":"浙江诸暨人，1927年任何应钦第一路军总指挥部参谋长，5月任浙江省政府委员，10月兼军事厅厅长；1928年5月至11月代理省政府主席。","origin":"百度百科“蒋伯诚”词条（仅作参考）","originUrl":"https://baike.baidu.com/item/%E8%92%8B%E4%BC%AF%E8%AF%9A/8063386"},
      {"text":"抗战时期潜伏上海从事地下工作，1944年被日军逮捕，1952年3月在上海病逝。","origin":"百度百科“蒋伯诚”词条（仅作参考）","originUrl":"https://baike.baidu.com/item/%E8%92%8B%E4%BC%AF%E8%AF%9A/8063386"}
    ],
    "summaryEn": [
      {
        "text": "Went to Hangzhou with Shao; standing committee member with military affairs.",
        "origin": "Shao Yuanchong Diary (Shanghai People’s Publishing House, 1990), pp. 317–321"
      },
      {"text":"From Zhuji, he was chief of staff to He Yingqin’s First Route Army in 1927, joined the provincial government in May, added the military department in October, and was acting provincial chairman from May to November 1928.","origin":"Baidu Baike entry on Jiang Bocheng (lower-reliability source)","originUrl":"https://baike.baidu.com/item/%E8%92%8B%E4%BC%AF%E8%AF%9A/8063386"},
      {"text":"He worked underground in occupied Shanghai, was arrested by the Japanese in 1944 and died in Shanghai in March 1952.","origin":"Baidu Baike entry on Jiang Bocheng (lower-reliability source)","originUrl":"https://baike.baidu.com/item/%E8%92%8B%E4%BC%AF%E8%AF%9A/8063386"}
    ],
    "externalLinks": [
      {"labelZh":"百度百科：蒋伯诚","labelEn":"Baidu Baike: Jiang Bocheng (Chinese)","url":"https://baike.baidu.com/item/%E8%92%8B%E4%BC%AF%E8%AF%9A/8063386","kind":"reference"}
    ]
  },
  {
    "slug": "chen-qicai",
    "nameZh": "陈其采",
    "nameEn": "Chen Qicai",
    "group": "northern-expedition",
    "wikiStatus": "wiki",
    "roleInArchiveZh": "省政委员兼财政。",
    "roleInArchiveEn": "Provincial committee member for finance.",
    "archiveMentions": [
      {
        "archiveId": "MDL-HZ-002",
        "slugKey": "shao-yuanchong-diary-hangzhou-1927",
        "noteZh": "省政委员兼财政。",
        "noteEn": "Provincial committee member for finance."
      }
    ],
    "summaryZh": [
      {
        "text": "陈其采（1880—1954），浙江湖州人，军人、政治人物、银行家。",
        "origin": "维基百科《陈其采》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E9%99%88%E5%85%B6%E9%87%87"
      },
      {
        "text": "省政委员兼财政。",
        "origin": "《邵元冲日记》（上海人民出版社1990年版），第317、319页"
      },
      {"text":"陈其美之弟，日本陆军士官学校毕业，后转入银行界；1927年5月任浙江省财政厅长。","origin":"维基百科《陈其采》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E9%99%88%E5%85%B6%E9%87%87"},
      {"text":"后任国民政府主计长，1954年在台湾病逝。","origin":"维基百科《陈其采》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E9%99%88%E5%85%B6%E9%87%87"}
    ],
    "summaryEn": [
      {
        "text": "Chen Qicai (1880–1954). A native of Huzhou; soldier, politician and banker.",
        "origin": "Chinese Wikipedia article on Chen Qicai",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E9%99%88%E5%85%B6%E9%87%87"
      },
      {
        "text": "Provincial committee member for finance.",
        "origin": "Shao Yuanchong Diary (Shanghai People’s Publishing House, 1990), p. 317, 319"
      },
      {"text":"A younger brother of Chen Qimei trained at the Japanese Army Academy, he moved into banking and headed Zhejiang’s finance department from May 1927.","origin":"Chinese Wikipedia article on Chen Qicai","originUrl":"https://zh.wikipedia.org/zh-hans/%E9%99%88%E5%85%B6%E9%87%87"},
      {"text":"He later became Comptroller-General of the National Government and died in Taiwan in 1954.","origin":"Chinese Wikipedia article on Chen Qicai","originUrl":"https://zh.wikipedia.org/zh-hans/%E9%99%88%E5%85%B6%E9%87%87"}
    ],
    "externalLinks": [
      {
        "labelZh": "维基百科：陈其采",
        "labelEn": "Wikipedia (ZH): Chen Qicai",
        "url": "https://zh.wikipedia.org/zh-hans/%E9%99%88%E5%85%B6%E9%87%87",
        "kind": "wikipedia-zh"
      }
    ],
    "lifespanZh": "1880—1954",
    "lifespanEn": "1880–1954"
  },
  {
    "slug": "shen-junru",
    "nameZh": "沈钧儒",
    "nameEn": "Shen Junru",
    "group": "northern-expedition",
    "wikiStatus": "wiki",
    "roleInArchiveZh": "4月14日记其与褚辅成被看守于行营。",
    "roleInArchiveEn": "Recorded on April 14 as held at the field headquarters with Chu Fucheng.",
    "archiveMentions": [
      {
        "archiveId": "MDL-HZ-002",
        "slugKey": "shao-yuanchong-diary-hangzhou-1927",
        "noteZh": "4月14日记其与褚辅成被看守于行营。",
        "noteEn": "Recorded on April 14 as held at the field headquarters with Chu Fucheng."
      }
    ],
    "summaryZh": [
      {
        "text": "沈钧儒（1875—1963），浙江嘉兴人，律师、社会活动家，后为中国民主同盟创始人之一。",
        "origin": "维基百科《沈钧儒》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E6%B2%88%E9%92%A7%E5%84%92"
      },
      {
        "text": "注释记沈衡山即沈钧儒，时任浙江省临时政府政务委员兼秘书长。",
        "origin": "《邵元冲日记》（上海人民出版社1990年版），第318页注"
      },
      {
        "text": "4月14日记其与褚辅成被看守于行营。",
        "origin": "《邵元冲日记》（上海人民出版社1990年版），第318页"
      },
      {"text":"四一二后曾被拘禁，后经营救获释；1949年后任最高人民法院首任院长。","origin":"维基百科《沈钧儒》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E6%B2%88%E9%92%A7%E5%84%92"}
    ],
    "summaryEn": [
      {
        "text": "Shen Junru (1875–1963). Of Jiaxing, Zhejiang; lawyer and activist, later a founder of the China Democratic League.",
        "origin": "Chinese Wikipedia article on Shen Junru",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E6%B2%88%E9%92%A7%E5%84%92"
      },
      {
        "text": "A footnote identifies Shen Hengshan as Shen Junru, then a committee member and secretary-general of the provisional provincial government.",
        "origin": "Shao Yuanchong Diary (Shanghai People’s Publishing House, 1990), p. 318, footnote"
      },
      {
        "text": "Recorded on April 14 as held at the field headquarters with Chu Fucheng.",
        "origin": "Shao Yuanchong Diary (Shanghai People’s Publishing House, 1990), p. 318"
      },
      {"text":"Detained after April 12, 1927 and later freed through others’ efforts, he became the first president of the Supreme People’s Court after 1949.","origin":"Chinese Wikipedia article on Shen Junru","originUrl":"https://zh.wikipedia.org/zh-hans/%E6%B2%88%E9%92%A7%E5%84%92"}
    ],
    "externalLinks": [
      {
        "labelZh": "维基百科：沈钧儒",
        "labelEn": "Wikipedia (ZH): Shen Junru",
        "url": "https://zh.wikipedia.org/zh-hans/%E6%B2%88%E9%92%A7%E5%84%92",
        "kind": "wikipedia-zh"
      },
      {"labelZh":"维基百科（英文）：沈钧儒","labelEn":"Wikipedia (EN): Shen Junru","url":"https://en.wikipedia.org/wiki/Shen_Junru","kind":"wikipedia-en"}
    ],
    "lifespanZh": "1875—1963",
    "lifespanEn": "1875–1963"
  },
  {
    "slug": "jiang-cilie",
    "nameZh": "姜次裂",
    "nameEn": "Jiang Cilie",
    lifespanZh: "1897—1981",
    lifespanEn: "1897–1981",
    "group": "northern-expedition",
    "wikiStatus": "reference",
    "roleInArchiveZh": "党务特派员，任省党部青年部长。",
    "roleInArchiveEn": "Party commissioner; head of the youth department.",
    "archiveMentions": [
      {
        "archiveId": "MDL-HZ-002",
        "slugKey": "shao-yuanchong-diary-hangzhou-1927",
        "noteZh": "党务特派员，任省党部青年部长。",
        "noteEn": "Party commissioner; head of the youth department."
      }
    ],
    "summaryZh": [
      {
        "text": "注释记其字绍谟，生于1894年，浙江江山人，时任浙江“清党”特派员。",
        "origin": "《邵元冲日记》（上海人民出版社1990年版），第317页注"
      },
      {
        "text": "党务特派员，任省党部青年部长。",
        "origin": "《邵元冲日记》（上海人民出版社1990年版），第317–318页"
      },
      {"text":"即姜绍谟，号次烈，浙江江山人，北京大学法科毕业；1926年秋南下任东路军总指挥部参议，协助筹组浙江省党部。","origin":"维基百科《姜绍谟》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E5%A7%9C%E7%BB%8D%E8%B0%9F"},
      {"text":"后任浙江法政专门学校校长，抗战时加入军统潜伏上海，1951年在台湾递补为立法委员。","origin":"维基百科《姜绍谟》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E5%A7%9C%E7%BB%8D%E8%B0%9F"}
    ],
    "summaryEn": [
      {
        "text": "A footnote says Jiang was born in 1894 in Jiangshan, Zhejiang, and was then a purge commissioner.",
        "origin": "Shao Yuanchong Diary (Shanghai People’s Publishing House, 1990), p. 317, footnote"
      },
      {
        "text": "Party commissioner; head of the youth department.",
        "origin": "Shao Yuanchong Diary (Shanghai People’s Publishing House, 1990), pp. 317–318"
      },
      {"text":"This is Jiang Shaomo, art name Cilie, of Jiangshan, a Peking University law graduate who came south in autumn 1926 as an Eastern Route Army adviser and helped organize the Zhejiang provincial party.","origin":"Chinese Wikipedia article on Jiang Shaomo","originUrl":"https://zh.wikipedia.org/zh-hans/%E5%A7%9C%E7%BB%8D%E8%B0%9F"},
      {"text":"He later headed the Zhejiang law and political college, did intelligence work for Juntong in occupied Shanghai, and took a seat in the Legislative Yuan in Taiwan in 1951.","origin":"Chinese Wikipedia article on Jiang Shaomo","originUrl":"https://zh.wikipedia.org/zh-hans/%E5%A7%9C%E7%BB%8D%E8%B0%9F"}
    ],
    "externalLinks": [
      {"labelZh":"维基百科：姜绍谟","labelEn":"Wikipedia (ZH): Jiang Shaomo","url":"https://zh.wikipedia.org/zh-hans/%E5%A7%9C%E7%BB%8D%E8%B0%9F","kind":"wikipedia-zh"}
    ]
  },
  {
    "slug": "xiao-zheng",
    "nameZh": "萧铮",
    "nameEn": "Xiao Zheng",
    "group": "northern-expedition",
    "wikiStatus": "wiki",
    "roleInArchiveZh": "党务特派员，任省党部常务委员兼组织部长。日记作“肖铮”。",
    "roleInArchiveEn": "Party commissioner; standing member and organization head (printed as 肖铮).",
    "archiveMentions": [
      {
        "archiveId": "MDL-HZ-002",
        "slugKey": "shao-yuanchong-diary-hangzhou-1927",
        "noteZh": "党务特派员，任省党部常务委员兼组织部长。日记作“肖铮”。",
        "noteEn": "Party commissioner; standing member and organization head (printed as 肖铮)."
      }
    ],
    "summaryZh": [
      {
        "text": "萧铮（1905—2002），浙江永嘉人，土地改革研究者、国民党政治人物。",
        "origin": "维基百科《萧铮》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E8%90%A7%E9%93%AE"
      },
      {
        "text": "注释记其字青萍，时任“清党”特派员。",
        "origin": "《邵元冲日记》（上海人民出版社1990年版），第318页注"
      },
      {
        "text": "党务特派员，任省党部常务委员兼组织部长。日记作“肖铮”。",
        "origin": "《邵元冲日记》（上海人民出版社1990年版），第318页"
      },
      {"text":"1926年由国民党中央组织部派为浙江特派员，秘密回浙策应北伐。","origin":"维基百科《萧铮》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E8%90%A7%E9%93%AE"},
      {"text":"后毕生从事土地改革研究，是台湾土地改革的主要推动者之一。","origin":"维基百科《萧铮》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E8%90%A7%E9%93%AE"}
    ],
    "summaryEn": [
      {
        "text": "Xiao Zheng (1905–2002). A native of Yongjia, Zhejiang; land-reform researcher and Kuomintang politician.",
        "origin": "Chinese Wikipedia article on Xiao Zheng",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E8%90%A7%E9%93%AE"
      },
      {
        "text": "A footnote says Xiao was then a purge commissioner.",
        "origin": "Shao Yuanchong Diary (Shanghai People’s Publishing House, 1990), p. 318, footnote"
      },
      {
        "text": "Party commissioner; standing member and organization head (printed as 肖铮).",
        "origin": "Shao Yuanchong Diary (Shanghai People’s Publishing House, 1990), p. 318"
      },
      {"text":"In 1926 the KMT Organization Department sent him as its Zhejiang envoy to work covertly in support of the Northern Expedition.","origin":"Chinese Wikipedia article on Xiao Zheng","originUrl":"https://zh.wikipedia.org/zh-hans/%E8%90%A7%E9%93%AE"},
      {"text":"He went on to devote his career to land reform and was a principal promoter of it in Taiwan.","origin":"Chinese Wikipedia article on Xiao Zheng","originUrl":"https://zh.wikipedia.org/zh-hans/%E8%90%A7%E9%93%AE"}
    ],
    "externalLinks": [
      {
        "labelZh": "维基百科：萧铮",
        "labelEn": "Wikipedia (ZH): Xiao Zheng",
        "url": "https://zh.wikipedia.org/zh-hans/%E8%90%A7%E9%93%AE",
        "kind": "wikipedia-zh"
      }
    ],
    "lifespanZh": "1905—2002",
    "lifespanEn": "1905–2002"
  },
  {
    "slug": "chen-xihao",
    "nameZh": "陈希豪",
    "nameEn": "Chen Xihao",
    lifespanZh: "1897—1965",
    lifespanEn: "1897–1965",
    "group": "northern-expedition",
    "wikiStatus": "reference",
    "roleInArchiveZh": "党务特派员，任省党部工人部长。",
    "roleInArchiveEn": "Party commissioner; head of the workers’ department.",
    "archiveMentions": [
      {
        "archiveId": "MDL-HZ-002",
        "slugKey": "shao-yuanchong-diary-hangzhou-1927",
        "noteZh": "党务特派员，任省党部工人部长。",
        "noteEn": "Party commissioner; head of the workers’ department."
      }
    ],
    "summaryZh": [
      {
        "text": "注释记其浙江东阳人，时兼“清党”特派员。",
        "origin": "《邵元冲日记》（上海人民出版社1990年版），第318页注"
      },
      {
        "text": "党务特派员，任省党部工人部长。",
        "origin": "《邵元冲日记》（上海人民出版社1990年版），第318–319页"
      },
      {"text":"字亦昂，1922年加入国民党，1926年任中央组织部指导员；1927年任浙江省政务委员会委员兼工人部部长。","origin":"维基百科《陈希豪》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E9%99%88%E5%B8%8C%E8%B1%AA"},
      {"text":"后任国民参政会参政员，1949年后任上海市政府参事室参事、民革上海市委委员。","origin":"维基百科《陈希豪》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E9%99%88%E5%B8%8C%E8%B1%AA"}
    ],
    "summaryEn": [
      {
        "text": "A footnote says Chen came from Dongyang, Zhejiang, and was also a purge commissioner.",
        "origin": "Shao Yuanchong Diary (Shanghai People’s Publishing House, 1990), p. 318, footnote"
      },
      {
        "text": "Party commissioner; head of the workers’ department.",
        "origin": "Shao Yuanchong Diary (Shanghai People’s Publishing House, 1990), pp. 318–319"
      },
      {"text":"Courtesy name Yiang, he joined the KMT in 1922, was an Organization Department instructor in 1926 and in 1927 sat on the Zhejiang administrative committee heading workers’ affairs.","origin":"Chinese Wikipedia article on Chen Xihao","originUrl":"https://zh.wikipedia.org/zh-hans/%E9%99%88%E5%B8%8C%E8%B1%AA"},
      {"text":"He later served in the People’s Political Council and, after 1949, as a counsellor to the Shanghai government and a member of the city’s Revolutionary Committee of the Kuomintang.","origin":"Chinese Wikipedia article on Chen Xihao","originUrl":"https://zh.wikipedia.org/zh-hans/%E9%99%88%E5%B8%8C%E8%B1%AA"}
    ],
    "externalLinks": [
      {"labelZh":"维基百科：陈希豪","labelEn":"Wikipedia (ZH): Chen Xihao","url":"https://zh.wikipedia.org/zh-hans/%E9%99%88%E5%B8%8C%E8%B1%AA","kind":"wikipedia-zh"}
    ]
  },
  {
    "slug": "zhuang-songfu",
    "nameZh": "庄崧甫",
    "nameEn": "Zhuang Songfu",
    "group": "northern-expedition",
    "wikiStatus": "wiki",
    "roleInArchiveZh": "浙江政治分会委员。",
    "roleInArchiveEn": "Member of the Zhejiang political sub-council.",
    "archiveMentions": [
      {
        "archiveId": "MDL-HZ-002",
        "slugKey": "shao-yuanchong-diary-hangzhou-1927",
        "noteZh": "浙江政治分会委员。",
        "noteEn": "Member of the Zhejiang political sub-council."
      }
    ],
    "summaryZh": [
      {
        "text": "庄崧甫（1860—1940），浙江奉化人，革命者、政治人物、实业家。",
        "origin": "维基百科《庄崧甫》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E5%BA%84%E5%B4%A7%E7%94%AB"
      },
      {
        "text": "浙江政治分会委员。",
        "origin": "《邵元冲日记》（上海人民出版社1990年版），第319页"
      },
      {"text":"1908年在上海加入同盟会，辛亥后任浙江军政府财政司长，1926年任浙江省临时政府委员。","origin":"维基百科《庄崧甫》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E5%BA%84%E5%B4%A7%E7%94%AB"},
      {"text":"1927年在家乡参与创办奉化孤儿院并任院长。","origin":"维基百科《庄崧甫》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E5%BA%84%E5%B4%A7%E7%94%AB"}
    ],
    "summaryEn": [
      {
        "text": "Zhuang Songfu (1860–1940). A native of Fenghua; revolutionary, politician and industrialist.",
        "origin": "Chinese Wikipedia article on Zhuang Songfu",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E5%BA%84%E5%B4%A7%E7%94%AB"
      },
      {
        "text": "Member of the Zhejiang political sub-council.",
        "origin": "Shao Yuanchong Diary (Shanghai People’s Publishing House, 1990), p. 319"
      },
      {"text":"He joined the Tongmenghui in Shanghai in 1908, headed finance in the 1911 Zhejiang military government and sat on the provisional provincial government in 1926.","origin":"Chinese Wikipedia article on Zhuang Songfu","originUrl":"https://zh.wikipedia.org/zh-hans/%E5%BA%84%E5%B4%A7%E7%94%AB"},
      {"text":"In 1927 he co-founded the Fenghua orphanage in his home county and became its director.","origin":"Chinese Wikipedia article on Zhuang Songfu","originUrl":"https://zh.wikipedia.org/zh-hans/%E5%BA%84%E5%B4%A7%E7%94%AB"}
    ],
    "externalLinks": [
      {
        "labelZh": "维基百科：庄崧甫",
        "labelEn": "Wikipedia (ZH): Zhuang Songfu",
        "url": "https://zh.wikipedia.org/zh-hans/%E5%BA%84%E5%B4%A7%E7%94%AB",
        "kind": "wikipedia-zh"
      }
    ],
    "lifespanZh": "1860—1940",
    "lifespanEn": "1860–1940"
  },
  {
    "slug": "cheng-zhenjun",
    "nameZh": "程振钧",
    "nameEn": "Cheng Zhenjun",
    lifespanZh: "1886—1932",
    lifespanEn: "1886–1932",
    "group": "northern-expedition",
    "wikiStatus": "reference",
    "roleInArchiveZh": "省政委员兼建设。",
    "roleInArchiveEn": "Provincial committee member for construction.",
    "archiveMentions": [
      {
        "archiveId": "MDL-HZ-002",
        "slugKey": "shao-yuanchong-diary-hangzhou-1927",
        "noteZh": "省政委员兼建设。",
        "noteEn": "Provincial committee member for construction."
      }
    ],
    "summaryZh": [
      {
        "text": "注释记其生于1886年，婺源人，留英，时任省政府委员兼建设厅长。",
        "origin": "《邵元冲日记》（上海人民出版社1990年版），第319页注"
      },
      {
        "text": "省政委员兼建设。",
        "origin": "《邵元冲日记》（上海人民出版社1990年版），第319页"
      },
      {"text":"留英公路运输专家，1921年任安徽省道局局长，拟订《省道计划书》。","origin":"李贤彬《芜湖公路运输发展史话》（《芜湖文史资料》第7辑；个人网站“话说鸠兹”2021-06-16转载，仅作参考）","originUrl":"https://wuhurec.com/archives/258/"},
      {"text":"1932年任安徽省政府委员兼建设厅厅长，同年8月8日因脑溢血去世。","origin":"李贤彬《芜湖公路运输发展史话》（《芜湖文史资料》第7辑；个人网站“话说鸠兹”2021-06-16转载，仅作参考）","originUrl":"https://wuhurec.com/archives/258/"}
    ],
    "summaryEn": [
      {
        "text": "A footnote says Cheng was born in 1886 in Wuyuan, studied in Britain, and headed the construction department.",
        "origin": "Shao Yuanchong Diary (Shanghai People’s Publishing House, 1990), p. 319, footnote"
      },
      {
        "text": "Provincial committee member for construction.",
        "origin": "Shao Yuanchong Diary (Shanghai People’s Publishing House, 1990), p. 319"
      },
      {"text":"A British-trained road transport specialist, he headed Anhui’s provincial road bureau from 1921 and drafted its trunk-road plan.","origin":"Li Xianbin, history of Wuhu road transport (Wuhu Literary and Historical Materials, vol. 7; reposted on a personal site, 2021; lower reliability)","originUrl":"https://wuhurec.com/archives/258/"},
      {"text":"In 1932 he returned as Anhui’s construction commissioner and died of a cerebral haemorrhage on August 8 that year.","origin":"Li Xianbin, history of Wuhu road transport (Wuhu Literary and Historical Materials, vol. 7; reposted on a personal site, 2021; lower reliability)","originUrl":"https://wuhurec.com/archives/258/"}
    ],
    "externalLinks": []
  },
  {
    "slug": "ruan-xingcun",
    "nameZh": "阮性存",
    "nameEn": "Ruan Xingcun",
    "group": "northern-expedition",
    "wikiStatus": "wiki",
    "roleInArchiveZh": "省政委员兼司法。",
    "roleInArchiveEn": "Provincial committee member for justice.",
    "archiveMentions": [
      {
        "archiveId": "MDL-HZ-002",
        "slugKey": "shao-yuanchong-diary-hangzhou-1927",
        "noteZh": "省政委员兼司法。",
        "noteEn": "Provincial committee member for justice."
      }
    ],
    "summaryZh": [
      {
        "text": "阮性存（1874—1928），浙江余姚人，律师、法学家。",
        "origin": "维基百科《阮性存》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E9%98%AE%E6%80%A7%E5%AD%98"
      },
      {
        "text": "省政委员兼司法。",
        "origin": "《邵元冲日记》（上海人民出版社1990年版），第319页"
      },
      {"text":"曾任杭州律师公会会长十余年，主持浙江省宪法起草。","origin":"维基百科《阮性存》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E9%98%AE%E6%80%A7%E5%AD%98"},
      {"text":"1928年积劳病逝，杭州曾以“性存路”纪念他。","origin":"维基百科《阮性存》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E9%98%AE%E6%80%A7%E5%AD%98"}
    ],
    "summaryEn": [
      {
        "text": "Ruan Xingcun (1874–1928). Of Yuyao, Zhejiang; lawyer and jurist.",
        "origin": "Chinese Wikipedia article on Ruan Xingcun",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E9%98%AE%E6%80%A7%E5%AD%98"
      },
      {
        "text": "Provincial committee member for justice.",
        "origin": "Shao Yuanchong Diary (Shanghai People’s Publishing House, 1990), p. 319"
      },
      {"text":"He led the Hangzhou bar association for more than a decade and directed the drafting of Zhejiang’s provincial constitution.","origin":"Chinese Wikipedia article on Ruan Xingcun","originUrl":"https://zh.wikipedia.org/zh-hans/%E9%98%AE%E6%80%A7%E5%AD%98"},
      {"text":"He died in 1928, worn out by work; Hangzhou named Xingcun Road after him.","origin":"Chinese Wikipedia article on Ruan Xingcun","originUrl":"https://zh.wikipedia.org/zh-hans/%E9%98%AE%E6%80%A7%E5%AD%98"}
    ],
    "externalLinks": [
      {
        "labelZh": "维基百科：阮性存",
        "labelEn": "Wikipedia (ZH): Ruan Xingcun",
        "url": "https://zh.wikipedia.org/zh-hans/%E9%98%AE%E6%80%A7%E5%AD%98",
        "kind": "wikipedia-zh"
      }
    ],
    "lifespanZh": "1874—1928",
    "lifespanEn": "1874–1928"
  },
  {
    "slug": "zhu-jiahua",
    "nameZh": "朱家骅",
    "nameEn": "Zhu Jiahua",
    "group": "northern-expedition",
    "wikiStatus": "wiki",
    "roleInArchiveZh": "省政委员兼农工。",
    "roleInArchiveEn": "Provincial committee member for agriculture and labor.",
    "archiveMentions": [
      {
        "archiveId": "MDL-HZ-002",
        "slugKey": "shao-yuanchong-diary-hangzhou-1927",
        "noteZh": "省政委员兼农工。",
        "noteEn": "Provincial committee member for agriculture and labor."
      }
    ],
    "summaryZh": [
      {
        "text": "朱家骅（1893—1963），浙江吴兴人，地质学家、政治人物。",
        "origin": "维基百科《朱家骅》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E6%9C%B1%E5%AE%B6%E9%AA%85"
      },
      {
        "text": "省政委员兼农工。",
        "origin": "《邵元冲日记》（上海人民出版社1990年版），第319页"
      },
      {"text":"曾任北京大学、中山大学地质学教授，1926年三一八惨案后遭北京当局通缉南归。","origin":"维基百科《朱家骅》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E6%9C%B1%E5%AE%B6%E9%AA%85"},
      {"text":"后任教育部长、浙江省政府主席等职，1963年病逝。","origin":"维基百科《朱家骅》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E6%9C%B1%E5%AE%B6%E9%AA%85"}
    ],
    "summaryEn": [
      {
        "text": "Zhu Jiahua (1893–1963). A native of Wuxing; geologist and politician.",
        "origin": "Chinese Wikipedia article on Zhu Jiahua",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E6%9C%B1%E5%AE%B6%E9%AA%85"
      },
      {
        "text": "Provincial committee member for agriculture and labor.",
        "origin": "Shao Yuanchong Diary (Shanghai People’s Publishing House, 1990), p. 319"
      },
      {"text":"A geology professor at Peking and Sun Yat-sen universities, he left Beijing after being wanted over the March 18 Massacre of 1926.","origin":"Chinese Wikipedia article on Zhu Jiahua","originUrl":"https://zh.wikipedia.org/zh-hans/%E6%9C%B1%E5%AE%B6%E9%AA%85"},
      {"text":"He later served as Education Minister and Zhejiang provincial chairman, among other posts, and died in 1963.","origin":"Chinese Wikipedia article on Zhu Jiahua","originUrl":"https://zh.wikipedia.org/zh-hans/%E6%9C%B1%E5%AE%B6%E9%AA%85"}
    ],
    "externalLinks": [
      {
        "labelZh": "维基百科：朱家骅",
        "labelEn": "Wikipedia (ZH): Zhu Jiahua",
        "url": "https://zh.wikipedia.org/zh-hans/%E6%9C%B1%E5%AE%B6%E9%AA%85",
        "kind": "wikipedia-zh"
      },
      {"labelZh":"维基百科（英文）：朱家骅","labelEn":"Wikipedia (EN): Chu Chia-hua","url":"https://en.wikipedia.org/wiki/Chu_Chia-hua","kind":"wikipedia-en"}
    ],
    "lifespanZh": "1893—1963",
    "lifespanEn": "1893–1963"
  },
  {
    "slug": "zhou-jue",
    "nameZh": "周觉",
    "nameEn": "Zhou Jue",
    "group": "northern-expedition",
    "wikiStatus": "reference",
    "roleInArchiveZh": "省政府委员。",
    "roleInArchiveEn": "Member of the provincial government.",
    "archiveMentions": [
      {
        "archiveId": "MDL-HZ-002",
        "slugKey": "shao-yuanchong-diary-hangzhou-1927",
        "noteZh": "省政府委员。",
        "noteEn": "Member of the provincial government."
      }
    ],
    "summaryZh": [
      {
        "text": "注释记其曾任国民党浙江省党部监察委员。",
        "origin": "《邵元冲日记》（上海人民出版社1990年版），第319页注"
      },
      {
        "text": "省政府委员。",
        "origin": "《邵元冲日记》（上海人民出版社1990年版），第319页"
      }
    ],
    "summaryEn": [
      {
        "text": "A footnote says Zhou had been a supervisory member of the provincial party.",
        "origin": "Shao Yuanchong Diary (Shanghai People’s Publishing House, 1990), p. 319, footnote"
      },
      {
        "text": "Member of the provincial government.",
        "origin": "Shao Yuanchong Diary (Shanghai People’s Publishing House, 1990), p. 319"
      }
    ],
    "externalLinks": []
  },
  {
    "slug": "chen-qihuai",
    "nameZh": "陈屺怀",
    "nameEn": "Chen Qihuai",
    "group": "northern-expedition",
    "wikiStatus": "wiki",
    "roleInArchiveZh": "省政府委员。",
    "roleInArchiveEn": "Member of the provincial government.",
    "archiveMentions": [
      {
        "archiveId": "MDL-HZ-002",
        "slugKey": "shao-yuanchong-diary-hangzhou-1927",
        "noteZh": "省政府委员。",
        "noteEn": "Member of the provincial government."
      }
    ],
    "summaryZh": [
      {
        "text": "陈屺怀（1872—1943），原名陈训正，浙江慈溪人。",
        "origin": "维基百科《陈屺怀》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E9%99%88%E5%B1%BA%E6%80%80"
      },
      {
        "text": "注释记其后任杭州市长。",
        "origin": "《邵元冲日记》（上海人民出版社1990年版），第319页注"
      },
      {
        "text": "省政府委员。",
        "origin": "《邵元冲日记》（上海人民出版社1990年版），第319页"
      },
      {"text":"同盟会员，曾领导宁波光复；后两度出任杭州市市长，创办浙江省立西湖博物馆。","origin":"维基百科《陈屺怀》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E9%99%88%E5%B1%BA%E6%80%80"},
      {"text":"抗战时期任浙江省战时临时议会议长，1943年病逝于云和。","origin":"维基百科《陈屺怀》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E9%99%88%E5%B1%BA%E6%80%80"}
    ],
    "summaryEn": [
      {
        "text": "Chen Qihuai (1872–1943). Originally named Chen Xunzheng; a native of Cixi.",
        "origin": "Chinese Wikipedia article on Chen Qihuai",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E9%99%88%E5%B1%BA%E6%80%80"
      },
      {
        "text": "A footnote says Chen later became mayor of Hangzhou.",
        "origin": "Shao Yuanchong Diary (Shanghai People’s Publishing House, 1990), p. 319, footnote"
      },
      {
        "text": "Member of the provincial government.",
        "origin": "Shao Yuanchong Diary (Shanghai People’s Publishing House, 1990), p. 319"
      },
      {"text":"A Tongmenghui member who led the 1911 takeover of Ningbo, he later twice served as mayor of Hangzhou and founded the West Lake Museum.","origin":"Chinese Wikipedia article on Chen Qihuai","originUrl":"https://zh.wikipedia.org/zh-hans/%E9%99%88%E5%B1%BA%E6%80%80"},
      {"text":"During the war with Japan he presided over Zhejiang’s wartime provisional assembly and died at Yunhe in 1943.","origin":"Chinese Wikipedia article on Chen Qihuai","originUrl":"https://zh.wikipedia.org/zh-hans/%E9%99%88%E5%B1%BA%E6%80%80"}
    ],
    "externalLinks": [
      {
        "labelZh": "维基百科：陈屺怀",
        "labelEn": "Wikipedia (ZH): Chen Qihuai",
        "url": "https://zh.wikipedia.org/zh-hans/%E9%99%88%E5%B1%BA%E6%80%80",
        "kind": "wikipedia-zh"
      }
    ],
    "lifespanZh": "1872—1943",
    "lifespanEn": "1872–1943"
  },
  {
    "slug": "sun-hegao",
    "nameZh": "孙鹤皋",
    "nameEn": "Sun Hegao",
    "group": "northern-expedition",
    "wikiStatus": "wiki",
    "roleInArchiveZh": "省政府委员。",
    "roleInArchiveEn": "Member of the provincial government.",
    "archiveMentions": [
      {
        "archiveId": "MDL-HZ-002",
        "slugKey": "shao-yuanchong-diary-hangzhou-1927",
        "noteZh": "省政府委员。",
        "noteEn": "Member of the provincial government."
      }
    ],
    "summaryZh": [
      {
        "text": "孙鹤皋（1888—1970），浙江奉化人，政治人物、银行家、实业家。",
        "origin": "维基百科《孙鹤皋》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E5%AD%99%E9%B9%A4%E7%9A%8B"
      },
      {
        "text": "注释记其生于1889年；与维基百科所记生年不同。",
        "origin": "《邵元冲日记》（上海人民出版社1990年版），第320页注"
      },
      {
        "text": "省政府委员。",
        "origin": "《邵元冲日记》（上海人民出版社1990年版），第320页"
      },
      {"text":"早年留日，与蒋介石交好；1926年任北伐总司令部参事，后任沪宁、津浦等铁路局长。","origin":"维基百科《孙鹤皋》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E5%AD%99%E9%B9%A4%E7%9A%8B"},
      {"text":"1930年代转营银行与实业。","origin":"维基百科《孙鹤皋》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E5%AD%99%E9%B9%A4%E7%9A%8B"}
    ],
    "summaryEn": [
      {
        "text": "Sun Hegao (1888–1970). A native of Fenghua; politician, banker and industrialist.",
        "origin": "Chinese Wikipedia article on Sun Hegao",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E5%AD%99%E9%B9%A4%E7%9A%8B"
      },
      {
        "text": "A footnote gives Sun’s birth year as 1889, which differs from Wikipedia.",
        "origin": "Shao Yuanchong Diary (Shanghai People’s Publishing House, 1990), p. 320, footnote"
      },
      {
        "text": "Member of the provincial government.",
        "origin": "Shao Yuanchong Diary (Shanghai People’s Publishing House, 1990), p. 320"
      },
      {"text":"A friend of Chiang Kai-shek from student days in Japan, he was a counsellor at Northern Expedition headquarters in 1926 and later directed railway administrations including the Tianjin–Pukou line.","origin":"Chinese Wikipedia article on Sun Hegao","originUrl":"https://zh.wikipedia.org/zh-hans/%E5%AD%99%E9%B9%A4%E7%9A%8B"},
      {"text":"In the 1930s he turned to banking and industry.","origin":"Chinese Wikipedia article on Sun Hegao","originUrl":"https://zh.wikipedia.org/zh-hans/%E5%AD%99%E9%B9%A4%E7%9A%8B"}
    ],
    "externalLinks": [
      {
        "labelZh": "维基百科：孙鹤皋",
        "labelEn": "Wikipedia (ZH): Sun Hegao",
        "url": "https://zh.wikipedia.org/zh-hans/%E5%AD%99%E9%B9%A4%E7%9A%8B",
        "kind": "wikipedia-zh"
      }
    ],
    "lifespanZh": "1888—1970",
    "lifespanEn": "1888–1970"
  },
  {
    "slug": "zhou-fengqi",
    "nameZh": "周凤岐",
    "nameEn": "Zhou Fengqi",
    lifespanZh: "1879—1938",
    lifespanEn: "1879–1938",
    "group": "northern-expedition",
    "wikiStatus": 'wiki',
    "roleInArchiveZh": "浙江政治分会委员。",
    "roleInArchiveEn": "Member of the Zhejiang political sub-council.",
    "archiveMentions": [
      {
        "archiveId": "MDL-HZ-002",
        "slugKey": "shao-yuanchong-diary-hangzhou-1927",
        "noteZh": "浙江政治分会委员。",
        "noteEn": "Member of the Zhejiang political sub-council."
      }
    ],
    "summaryZh": [
      {
        "text": "浙江政治分会委员。",
        "origin": "《邵元冲日记》（上海人民出版社1990年版），第319页"
      },
      {"text":"字恭先，浙江长兴人；原为孙传芳部浙江陆军第三师师长，1926年12月投北伐军，任国民革命军第二十六军军长，1927年4月在上海参与清党。","origin":"维基百科《周凤岐 (近代军政人物)》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E5%91%A8%E5%87%A4%E5%B2%90_(%E8%BF%91%E4%BB%A3%E5%86%9B%E6%94%BF%E4%BA%BA%E7%89%A9)"},
      {"text":"1927年8月蒋介石下野后一度主持浙江省政，宁汉合流后被撤职；1938年3月7日因与日方接触，在上海被军统刺杀。","origin":"维基百科《周凤岐 (近代军政人物)》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E5%91%A8%E5%87%A4%E5%B2%90_(%E8%BF%91%E4%BB%A3%E5%86%9B%E6%94%BF%E4%BA%BA%E7%89%A9)"}
    ],
    "summaryEn": [
      {
        "text": "Member of the Zhejiang political sub-council.",
        "origin": "Shao Yuanchong Diary (Shanghai People’s Publishing House, 1990), p. 319"
      },
      {"text":"Courtesy name Gongxian, from Changxing, he commanded a Zhejiang division under Sun Chuanfang, went over to the Northern Expedition in December 1926 as commander of the 26th Army and took part in the April 1927 purge in Shanghai.","origin":"Chinese Wikipedia article on Zhou Fengqi","originUrl":"https://zh.wikipedia.org/zh-hans/%E5%91%A8%E5%87%A4%E5%B2%90_(%E8%BF%91%E4%BB%A3%E5%86%9B%E6%94%BF%E4%BA%BA%E7%89%A9)"},
      {"text":"He briefly headed Zhejiang’s government after Chiang resigned in August 1927 and was then dismissed; after contacts with the Japanese he was shot by Juntong agents in Shanghai on March 7, 1938.","origin":"Chinese Wikipedia article on Zhou Fengqi","originUrl":"https://zh.wikipedia.org/zh-hans/%E5%91%A8%E5%87%A4%E5%B2%90_(%E8%BF%91%E4%BB%A3%E5%86%9B%E6%94%BF%E4%BA%BA%E7%89%A9)"}
    ],
    "externalLinks": [
      {"labelZh":"维基百科：周凤岐","labelEn":"Wikipedia (ZH): Zhou Fengqi","url":"https://zh.wikipedia.org/zh-hans/%E5%91%A8%E5%87%A4%E5%B2%90_(%E8%BF%91%E4%BB%A3%E5%86%9B%E6%94%BF%E4%BA%BA%E7%89%A9)","kind":"wikipedia-zh"}
    ]
  },
  {
    "slug": "zhou-peizhen",
    "nameZh": "周佩箴",
    "nameEn": "Zhou Peizhen",
    lifespanZh: "1884—1952",
    lifespanEn: "1884–1952",
    "group": "northern-expedition",
    "wikiStatus": 'reference',
    "roleInArchiveZh": "省政委员兼土地。",
    "roleInArchiveEn": "Provincial committee member for land.",
    "archiveMentions": [
      {
        "archiveId": "MDL-HZ-002",
        "slugKey": "shao-yuanchong-diary-hangzhou-1927",
        "noteZh": "省政委员兼土地。",
        "noteEn": "Provincial committee member for land."
      }
    ],
    "summaryZh": [
      {
        "text": "省政委员兼土地。",
        "origin": "《邵元冲日记》（上海人民出版社1990年版），第319页"
      },
      {"text":"原名延绅，浙江南浔人，同盟会员，周柏年（觉）之弟；1926年11月任广东省政府委员兼土地厅厅长。","origin":"江南布衣《孙中山赞周佩箴“天下为公”》，《湖州晚报》（辛亥革命网转载，2013-07-11）","originUrl":"http://www.xhgmw.com/html/xiezhen/renwu/2014/0716/2167.html"},
      {"text":"1927年5月受命筹建中央银行，后任浙江省政府委员兼土地厅厅长等职，1952年在台湾病逝。","origin":"江南布衣《孙中山赞周佩箴“天下为公”》，《湖州晚报》（辛亥革命网转载，2013-07-11）","originUrl":"http://www.xhgmw.com/html/xiezhen/renwu/2014/0716/2167.html"}
    ],
    "summaryEn": [
      {
        "text": "Provincial committee member for land.",
        "origin": "Shao Yuanchong Diary (Shanghai People’s Publishing House, 1990), p. 319"
      },
      {"text":"Born Zhou Yanshen in Nanxun, a Tongmenghui member and younger brother of Zhou Bonian, he became Guangdong’s land commissioner in November 1926.","origin":"Huzhou Evening News article on Zhou Peizhen, reposted by the Xinhai Revolution Network, 2013-07-11","originUrl":"http://www.xhgmw.com/html/xiezhen/renwu/2014/0716/2167.html"},
      {"text":"Charged with setting up the Central Bank in May 1927, he later headed Zhejiang’s land department among other posts and died in Taiwan in 1952.","origin":"Huzhou Evening News article on Zhou Peizhen, reposted by the Xinhai Revolution Network, 2013-07-11","originUrl":"http://www.xhgmw.com/html/xiezhen/renwu/2014/0716/2167.html"}
    ],
    "externalLinks": [
      {"labelZh":"辛亥革命网：周佩箴","labelEn":"Xinhai Revolution Network: Zhou Peizhen (Chinese)","url":"http://www.xhgmw.com/html/xiezhen/renwu/2014/0716/2167.html","kind":"reference"}
    ]
  },
  {
    "slug": "qiu-jisheng",
    "nameZh": "裘吉生",
    "nameEn": "Qiu Jisheng",
    lifespanZh: "1873—1947",
    lifespanEn: "1873–1947",
    "group": "northern-expedition",
    "wikiStatus": 'reference',
    "roleInArchiveZh": "4月18日与邵元冲会面。",
    "roleInArchiveEn": "Met Shao on April 18.",
    "archiveMentions": [
      {
        "archiveId": "MDL-HZ-002",
        "slugKey": "shao-yuanchong-diary-hangzhou-1927",
        "noteZh": "4月18日与邵元冲会面。",
        "noteEn": "Met Shao on April 18."
      }
    ],
    "summaryZh": [
      {
        "text": "4月18日与邵元冲会面。",
        "origin": "《邵元冲日记》（上海人民出版社1990年版），第319页"
      },
      {"text":"名庆元，字吉生，绍兴人，近代浙江名医，辛亥时期曾改名激声，后在绍兴开设裘氏医院。","origin":"《裘吉生对医经的贡献研究》，浙江省中医药学会（澎湃号），2019-01-02","originUrl":"https://m.thepaper.cn/newsDetail_forward_2806836"},
      {"text":"同盟会员，1923年在杭州创办中西医结合的三三医院。","origin":"维基百科《三三医院旧址》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E4%B8%89%E4%B8%89%E5%8C%BB%E9%99%A2%E6%97%A7%E5%9D%80"}
    ],
    "summaryEn": [
      {
        "text": "Met Shao on April 18.",
        "origin": "Shao Yuanchong Diary (Shanghai People’s Publishing House, 1990), p. 319"
      },
      {"text":"Named Qingyuan, courtesy name Jisheng, a noted physician from Shaoxing who used the name Jisheng 激声 around 1911 and later opened a hospital there.","origin":"Study of Qiu Jisheng, Zhejiang Association of Chinese Medicine (The Paper), 2019-01-02","originUrl":"https://m.thepaper.cn/newsDetail_forward_2806836"},
      {"text":"A Tongmenghui member, in 1923 he founded Hangzhou’s Sansan Hospital, combining Chinese and Western medicine.","origin":"Chinese Wikipedia article on the former Sansan Hospital","originUrl":"https://zh.wikipedia.org/zh-hans/%E4%B8%89%E4%B8%89%E5%8C%BB%E9%99%A2%E6%97%A7%E5%9D%80"}
    ],
    "externalLinks": [
      {"labelZh":"澎湃号：裘吉生研究","labelEn":"The Paper: study of Qiu Jisheng (Chinese)","url":"https://m.thepaper.cn/newsDetail_forward_2806836","kind":"reference"}
    ]
  },
  {
    "slug": "luo-mingbai",
    "nameZh": "罗鸣白",
    "nameEn": "Luo Mingbai",
    "group": "northern-expedition",
    "wikiStatus": "archive-only",
    "roleInArchiveZh": "在杭州总指挥部与邵元冲开军事会议，通报逮捕事。本馆尚未确认其是否即罗为雄。",
    "roleInArchiveEn": "Held a military meeting with Shao in Hangzhou and reported on arrests. It is not yet confirmed whether this is Luo Weixiong.",
    "archiveMentions": [
      {
        "archiveId": "MDL-HZ-002",
        "slugKey": "shao-yuanchong-diary-hangzhou-1927",
        "noteZh": "在杭州总指挥部与邵元冲开军事会议，通报逮捕事。本馆尚未确认其是否即罗为雄。",
        "noteEn": "Held a military meeting with Shao in Hangzhou and reported on arrests. It is not yet confirmed whether this is Luo Weixiong."
      }
    ],
    "summaryZh": [
      {
        "text": "本馆尚未找到可核实的独立传记页面。",
        "origin": "本馆编者说明"
      },
      {
        "text": "在杭州总指挥部与邵元冲开军事会议，通报逮捕事。本馆尚未确认其是否即罗为雄。",
        "origin": "《邵元冲日记》（上海人民出版社1990年版），第317–318、321页"
      }
    ],
    "summaryEn": [
      {
        "text": "The archive has not yet found a verifiable biography page.",
        "origin": "Archive editorial note"
      },
      {
        "text": "Held a military meeting with Shao in Hangzhou and reported on arrests. It is not yet confirmed whether this is Luo Weixiong.",
        "origin": "Shao Yuanchong Diary (Shanghai People’s Publishing House, 1990), pp. 317–318, 321"
      }
    ],
    "externalLinks": []
  },
  {
    "slug": "chen-xifu",
    "nameZh": "陈熙甫",
    "nameEn": "Chen Xifu",
    "group": "northern-expedition",
    "wikiStatus": "archive-only",
    "roleInArchiveZh": "4月14日军事会议与会者。",
    "roleInArchiveEn": "Attended the military meeting of April 14.",
    "archiveMentions": [
      {
        "archiveId": "MDL-HZ-002",
        "slugKey": "shao-yuanchong-diary-hangzhou-1927",
        "noteZh": "4月14日军事会议与会者。",
        "noteEn": "Attended the military meeting of April 14."
      }
    ],
    "summaryZh": [
      {
        "text": "本馆尚未找到可核实的独立传记页面。",
        "origin": "本馆编者说明"
      },
      {
        "text": "4月14日军事会议与会者。",
        "origin": "《邵元冲日记》（上海人民出版社1990年版），第317页"
      }
    ],
    "summaryEn": [
      {
        "text": "The archive has not yet found a verifiable biography page.",
        "origin": "Archive editorial note"
      },
      {
        "text": "Attended the military meeting of April 14.",
        "origin": "Shao Yuanchong Diary (Shanghai People’s Publishing House, 1990), p. 317"
      }
    ],
    "externalLinks": []
  },
  {
    "slug": "zhou-chiming",
    "nameZh": "周迟明",
    "nameEn": "Zhou Chiming",
    "group": "northern-expedition",
    "wikiStatus": "archive-only",
    "roleInArchiveZh": "党务特派员，任省党部商民部长。",
    "roleInArchiveEn": "Party commissioner; head of the merchants’ department.",
    "archiveMentions": [
      {
        "archiveId": "MDL-HZ-002",
        "slugKey": "shao-yuanchong-diary-hangzhou-1927",
        "noteZh": "党务特派员，任省党部商民部长。",
        "noteEn": "Party commissioner; head of the merchants’ department."
      }
    ],
    "summaryZh": [
      {
        "text": "本馆尚未找到可核实的独立传记页面。",
        "origin": "本馆编者说明"
      },
      {
        "text": "党务特派员，任省党部商民部长。",
        "origin": "《邵元冲日记》（上海人民出版社1990年版），第318页"
      }
    ],
    "summaryEn": [
      {
        "text": "The archive has not yet found a verifiable biography page.",
        "origin": "Archive editorial note"
      },
      {
        "text": "Party commissioner; head of the merchants’ department.",
        "origin": "Shao Yuanchong Diary (Shanghai People’s Publishing House, 1990), p. 318"
      }
    ],
    "externalLinks": []
  },
  {
    "slug": "zhou-gongxian",
    "nameZh": "周恭先",
    "nameEn": "Zhou Gongxian",
    "group": "northern-expedition",
    "wikiStatus": 'wiki',
    "roleInArchiveZh": "省政常务委员。",
    "roleInArchiveEn": "Standing member of the provincial committee.",
    "archiveMentions": [
      {
        "archiveId": "MDL-HZ-002",
        "slugKey": "shao-yuanchong-diary-hangzhou-1927",
        "noteZh": "省政常务委员。",
        "noteEn": "Standing member of the provincial committee."
      }
    ],
    "summaryZh": [
      {
        "text": "省政常务委员。",
        "origin": "《邵元冲日记》（上海人民出版社1990年版），第321页"
      },
      {"text":"“恭先”是周凤岐的字；本条与周凤岐应为同一人。","origin":"维基百科《周凤岐 (近代军政人物)》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E5%91%A8%E5%87%A4%E5%B2%90_(%E8%BF%91%E4%BB%A3%E5%86%9B%E6%94%BF%E4%BA%BA%E7%89%A9)"},
      {"text":"中文维基百科记周凤岐字恭先，本条与“周凤岐”疑为同一人，待核。","origin":"中文维基百科〈周凤岐〉","originUrl":"https://zh.wikipedia.org/zh-hans/%E5%91%A8%E5%87%A4%E5%B2%90_(%E8%BF%91%E4%BB%A3%E5%86%9B%E6%94%BF%E4%BA%BA%E7%89%A9)"}
    ],
    "summaryEn": [
      {
        "text": "Standing member of the provincial committee.",
        "origin": "Shao Yuanchong Diary (Shanghai People’s Publishing House, 1990), p. 321"
      },
      {"text":"Gongxian was Zhou Fengqi’s courtesy name; this record is very probably the same person as Zhou Fengqi.","origin":"Chinese Wikipedia article on Zhou Fengqi","originUrl":"https://zh.wikipedia.org/zh-hans/%E5%91%A8%E5%87%A4%E5%B2%90_(%E8%BF%91%E4%BB%A3%E5%86%9B%E6%94%BF%E4%BA%BA%E7%89%A9)"},
      {"text":"Chinese Wikipedia gives Gongxian as Zhou Fengqi’s courtesy name, so this entry is probably the same person as Zhou Fengqi; not yet confirmed.","origin":"Chinese Wikipedia, “周凤岐”","originUrl":"https://zh.wikipedia.org/zh-hans/%E5%91%A8%E5%87%A4%E5%B2%90_(%E8%BF%91%E4%BB%A3%E5%86%9B%E6%94%BF%E4%BA%BA%E7%89%A9)"}
    ],
    "externalLinks": [
      {"labelZh":"维基百科：周凤岐","labelEn":"Wikipedia (ZH): Zhou Fengqi","url":"https://zh.wikipedia.org/zh-hans/%E5%91%A8%E5%87%A4%E5%B2%90_(%E8%BF%91%E4%BB%A3%E5%86%9B%E6%94%BF%E4%BA%BA%E7%89%A9)","kind":"wikipedia-zh"}
    ]
  },
  {
    "slug": "liu-yingshi",
    "nameZh": "刘英士",
    "nameEn": "Liu Yingshi",
    "group": "northern-expedition",
    "wikiStatus": "archive-only",
    "roleInArchiveZh": "应邵元冲之约任省党部宣传部秘书。",
    "roleInArchiveEn": "Invited by Shao to be secretary of the propaganda department.",
    "archiveMentions": [
      {
        "archiveId": "MDL-HZ-002",
        "slugKey": "shao-yuanchong-diary-hangzhou-1927",
        "noteZh": "应邵元冲之约任省党部宣传部秘书。",
        "noteEn": "Invited by Shao to be secretary of the propaganda department."
      }
    ],
    "summaryZh": [
      {
        "text": "本馆尚未找到可核实的独立传记页面。",
        "origin": "本馆编者说明"
      },
      {
        "text": "应邵元冲之约任省党部宣传部秘书。",
        "origin": "《邵元冲日记》（上海人民出版社1990年版），第319页"
      }
    ],
    "summaryEn": [
      {
        "text": "The archive has not yet found a verifiable biography page.",
        "origin": "Archive editorial note"
      },
      {
        "text": "Invited by Shao to be secretary of the propaganda department.",
        "origin": "Shao Yuanchong Diary (Shanghai People’s Publishing House, 1990), p. 319"
      }
    ],
    "externalLinks": []
  },
  {
    "slug": "zheng-binggeng",
    "nameZh": "郑炳庚",
    "nameEn": "Zheng Binggeng",
    "group": "publishers",
    "wikiStatus": "archive-only",
    "roleInArchiveZh": "被派为杭州《民国日报》总经理。",
    "roleInArchiveEn": "Named general manager of the Hangzhou Minguo Ribao.",
    "archiveMentions": [
      {
        "archiveId": "MDL-HZ-002",
        "slugKey": "shao-yuanchong-diary-hangzhou-1927",
        "noteZh": "被派为杭州《民国日报》总经理。",
        "noteEn": "Named general manager of the Hangzhou Minguo Ribao."
      }
    ],
    "summaryZh": [
      {
        "text": "本馆尚未找到可核实的独立传记页面。",
        "origin": "本馆编者说明"
      },
      {
        "text": "被派为杭州《民国日报》总经理。",
        "origin": "《邵元冲日记》（上海人民出版社1990年版），第320页"
      }
    ],
    "summaryEn": [
      {
        "text": "The archive has not yet found a verifiable biography page.",
        "origin": "Archive editorial note"
      },
      {
        "text": "Named general manager of the Hangzhou Minguo Ribao.",
        "origin": "Shao Yuanchong Diary (Shanghai People’s Publishing House, 1990), p. 320"
      }
    ],
    "externalLinks": []
  },
  {
    "slug": "chen-bojun",
    "nameZh": "陈伯君",
    "nameEn": "Chen Bojun",
    "group": "publishers",
    "wikiStatus": "archive-only",
    "roleInArchiveZh": "被派为杭州《民国日报》总编辑。",
    "roleInArchiveEn": "Named chief editor of the Hangzhou Minguo Ribao.",
    "archiveMentions": [
      {
        "archiveId": "MDL-HZ-002",
        "slugKey": "shao-yuanchong-diary-hangzhou-1927",
        "noteZh": "被派为杭州《民国日报》总编辑。",
        "noteEn": "Named chief editor of the Hangzhou Minguo Ribao."
      }
    ],
    "summaryZh": [
      {
        "text": "本馆尚未找到可核实的独立传记页面。",
        "origin": "本馆编者说明"
      },
      {
        "text": "被派为杭州《民国日报》总编辑。",
        "origin": "《邵元冲日记》（上海人民出版社1990年版），第320页"
      }
    ],
    "summaryEn": [
      {
        "text": "The archive has not yet found a verifiable biography page.",
        "origin": "Archive editorial note"
      },
      {
        "text": "Named chief editor of the Hangzhou Minguo Ribao.",
        "origin": "Shao Yuanchong Diary (Shanghai People’s Publishing House, 1990), p. 320"
      }
    ],
    "externalLinks": []
  },
  {
    "slug": "wang-yangqing",
    "nameZh": "王仰清",
    "nameEn": "Wang Yangqing",
    "group": "publishers",
    "wikiStatus": "archive-only",
    "roleInArchiveZh": "《邵元冲日记》标注者之一。",
    "roleInArchiveEn": "Co-annotator of the published diary.",
    "archiveMentions": [
      {
        "archiveId": "MDL-HZ-002",
        "slugKey": "shao-yuanchong-diary-hangzhou-1927",
        "noteZh": "《邵元冲日记》标注者之一。",
        "noteEn": "Co-annotator of the published diary."
      }
    ],
    "summaryZh": [
      {
        "text": "本馆尚未找到可核实的独立传记页面。",
        "origin": "本馆编者说明"
      },
      {
        "text": "《邵元冲日记》标注者之一。",
        "origin": "《邵元冲日记》标注说明（上海人民出版社1990年版）"
      }
    ],
    "summaryEn": [
      {
        "text": "The archive has not yet found a verifiable biography page.",
        "origin": "Archive editorial note"
      },
      {
        "text": "Co-annotator of the published diary.",
        "origin": "Shao Yuanchong Diary, annotators’ preface (1990)"
      }
    ],
    "externalLinks": []
  },
  {
    "slug": "xu-yinghu",
    "nameZh": "许映湖",
    "nameEn": "Xu Yinghu",
    "group": "publishers",
    "wikiStatus": "archive-only",
    "roleInArchiveZh": "《邵元冲日记》标注者之一。",
    "roleInArchiveEn": "Co-annotator of the published diary.",
    "archiveMentions": [
      {
        "archiveId": "MDL-HZ-002",
        "slugKey": "shao-yuanchong-diary-hangzhou-1927",
        "noteZh": "《邵元冲日记》标注者之一。",
        "noteEn": "Co-annotator of the published diary."
      }
    ],
    "summaryZh": [
      {
        "text": "本馆尚未找到可核实的独立传记页面。",
        "origin": "本馆编者说明"
      },
      {
        "text": "《邵元冲日记》标注者之一。",
        "origin": "《邵元冲日记》标注说明（上海人民出版社1990年版）"
      }
    ],
    "summaryEn": [
      {
        "text": "The archive has not yet found a verifiable biography page.",
        "origin": "Archive editorial note"
      },
      {
        "text": "Co-annotator of the published diary.",
        "origin": "Shao Yuanchong Diary, annotators’ preface (1990)"
      }
    ],
    "externalLinks": []
  },
  {
    "slug": "wang-datian",
    "nameZh": "王达天",
    "nameEn": "Wang Datian",
    "group": "northern-expedition",
    "wikiStatus": 'wiki',
    "roleInArchiveZh": "与邵元冲谈宁波党务。",
    "roleInArchiveEn": "Discussed Ningbo party affairs with Shao.",
    "archiveMentions": [
      {
        "archiveId": "MDL-HZ-002",
        "slugKey": "shao-yuanchong-diary-hangzhou-1927",
        "noteZh": "与邵元冲谈宁波党务。",
        "noteEn": "Discussed Ningbo party affairs with Shao."
      }
    ],
    "summaryZh": [
      {
        "text": "与邵元冲谈宁波党务。",
        "origin": "《邵元冲日记》（上海人民出版社1990年版），第320页"
      },
      {"text":"王俊字达天，1927年任浙东警备司令；日记中的“王达天”很可能即此人。","origin":"维基百科《王俊 (立法委員)》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E7%8E%8B%E4%BF%8A_(%E7%AB%8B%E6%B3%95%E5%A7%94%E5%91%98)"},
      {"text":"中文维基百科记王俊字达天，本条与“王俊”疑为同一人，待核。","origin":"中文维基百科〈王俊〉","originUrl":"https://zh.wikipedia.org/zh-hans/%E7%8E%8B%E4%BF%8A_(%E7%AB%8B%E6%B3%95%E5%A7%94%E5%91%98)"}
    ],
    "summaryEn": [
      {
        "text": "Discussed Ningbo party affairs with Shao.",
        "origin": "Shao Yuanchong Diary (Shanghai People’s Publishing House, 1990), p. 320"
      },
      {"text":"Wang Jun, courtesy name Datian, was garrison commander for eastern Zhejiang in 1927; the diary’s Wang Datian is very probably this man.","origin":"Chinese Wikipedia article on Wang Jun (1894–1976)","originUrl":"https://zh.wikipedia.org/zh-hans/%E7%8E%8B%E4%BF%8A_(%E7%AB%8B%E6%B3%95%E5%A7%94%E5%91%98)"},
      {"text":"Chinese Wikipedia gives Datian as Wang Jun’s courtesy name, so this entry is probably the same person as Wang Jun; not yet confirmed.","origin":"Chinese Wikipedia, “王俊”","originUrl":"https://zh.wikipedia.org/zh-hans/%E7%8E%8B%E4%BF%8A_(%E7%AB%8B%E6%B3%95%E5%A7%94%E5%91%98)"}
    ],
    "externalLinks": [
      {"labelZh":"维基百科：王俊","labelEn":"Wikipedia (ZH): Wang Jun","url":"https://zh.wikipedia.org/zh-hans/%E7%8E%8B%E4%BF%8A_(%E7%AB%8B%E6%B3%95%E5%A7%94%E5%91%98)","kind":"wikipedia-zh"}
    ]
  },
  {
    "slug": "ge-xiaodong",
    "nameZh": "葛晓东",
    "nameEn": "Ge Xiaodong",
    "group": "northern-expedition",
    "wikiStatus": "archive-only",
    "roleInArchiveZh": "自日本来述党务，并转交来信。",
    "roleInArchiveEn": "Reported on party affairs from Japan and brought a letter.",
    "archiveMentions": [
      {
        "archiveId": "MDL-HZ-002",
        "slugKey": "shao-yuanchong-diary-hangzhou-1927",
        "noteZh": "自日本来述党务，并转交来信。",
        "noteEn": "Reported on party affairs from Japan and brought a letter."
      }
    ],
    "summaryZh": [
      {
        "text": "本馆尚未找到可核实的独立传记页面。",
        "origin": "本馆编者说明"
      },
      {
        "text": "自日本来述党务，并转交来信。",
        "origin": "《邵元冲日记》（上海人民出版社1990年版），第320页"
      }
    ],
    "summaryEn": [
      {
        "text": "The archive has not yet found a verifiable biography page.",
        "origin": "Archive editorial note"
      },
      {
        "text": "Reported on party affairs from Japan and brought a letter.",
        "origin": "Shao Yuanchong Diary (Shanghai People’s Publishing House, 1990), p. 320"
      }
    ],
    "externalLinks": []
  },
  {
    "slug": "miyazaki-ryusuke",
    "nameZh": "宫崎龙介",
    "nameEn": "Miyazaki Ryusuke",
    lifespanZh: "1892—1971",
    lifespanEn: "1892–1971",
    "group": "northern-expedition",
    "wikiStatus": 'wiki',
    "roleInArchiveZh": "致书邵元冲，言日本社会民众党愿与国民党携手。",
    "roleInArchiveEn": "Wrote to Shao that Japan’s Social Mass Party wished to work with the Kuomintang.",
    "archiveMentions": [
      {
        "archiveId": "MDL-HZ-002",
        "slugKey": "shao-yuanchong-diary-hangzhou-1927",
        "noteZh": "致书邵元冲，言日本社会民众党愿与国民党携手。",
        "noteEn": "Wrote to Shao that Japan’s Social Mass Party wished to work with the Kuomintang."
      }
    ],
    "summaryZh": [
      {
        "text": "致书邵元冲，言日本社会民众党愿与国民党携手。",
        "origin": "《邵元冲日记》（上海人民出版社1990年版），第320页"
      },
      {"text":"日本社会主义者，社会活动家宫崎滔天之子，歌人柳原白莲的丈夫。","origin":"英文维基百科 Byakuren Yanagiwara 条目","originUrl":"https://en.wikipedia.org/wiki/Byakuren_Yanagiwara"},
      {"text":"生卒年为1892—1971。","origin":"The Online Books Page 作者条目（宾夕法尼亚大学图书馆）","originUrl":"https://onlinebooks.library.upenn.edu/webbin/who/Miyazaki%2c%20Ry%26umacr%3bsuke%2c%201892%2d1971"}
    ],
    "summaryEn": [
      {
        "text": "Wrote to Shao that Japan’s Social Mass Party wished to work with the Kuomintang.",
        "origin": "Shao Yuanchong Diary (Shanghai People’s Publishing House, 1990), p. 320"
      },
      {"text":"A Japanese socialist, he was the son of the political activist Miyazaki Tōten and husband of the poet Byakuren Yanagiwara.","origin":"English Wikipedia article on Byakuren Yanagiwara","originUrl":"https://en.wikipedia.org/wiki/Byakuren_Yanagiwara"},
      {"text":"He lived from 1892 to 1971.","origin":"The Online Books Page author record (University of Pennsylvania Libraries)","originUrl":"https://onlinebooks.library.upenn.edu/webbin/who/Miyazaki%2c%20Ry%26umacr%3bsuke%2c%201892%2d1971"}
    ],
    "externalLinks": [
      {"labelZh":"维基百科（英文）：柳原白莲（含宫崎龙介事迹）","labelEn":"Wikipedia (EN): Byakuren Yanagiwara (on Miyazaki)","url":"https://en.wikipedia.org/wiki/Byakuren_Yanagiwara","kind":"wikipedia-en"}
    ]
  },
  {
    "slug": "shi-jingci",
    "nameZh": "释净慈",
    "nameEn": "Shi Jingci",
    "group": "northern-expedition",
    "wikiStatus": "archive-only",
    "roleInArchiveZh": "4月23日邵元冲在木衲庵所晤僧人。",
    "roleInArchiveEn": "A monk Shao met on April 23.",
    "archiveMentions": [
      {
        "archiveId": "MDL-HZ-002",
        "slugKey": "shao-yuanchong-diary-hangzhou-1927",
        "noteZh": "4月23日邵元冲在木衲庵所晤僧人。",
        "noteEn": "A monk Shao met on April 23."
      }
    ],
    "summaryZh": [
      {
        "text": "本馆尚未找到可核实的独立传记页面。",
        "origin": "本馆编者说明"
      },
      {
        "text": "4月23日邵元冲在木衲庵所晤僧人。",
        "origin": "《邵元冲日记》（上海人民出版社1990年版），第320页"
      }
    ],
    "summaryEn": [
      {
        "text": "The archive has not yet found a verifiable biography page.",
        "origin": "Archive editorial note"
      },
      {
        "text": "A monk Shao met on April 23.",
        "origin": "Shao Yuanchong Diary (Shanghai People’s Publishing House, 1990), p. 320"
      }
    ],
    "externalLinks": []
  },
  {
    "slug": "li-xiucheng",
    "nameZh": "李秀成",
    "nameEn": "Li Xiucheng",
    "group": "northern-expedition",
    "wikiStatus": "wiki",
    "roleInArchiveZh": "日记提及：释净慈自称系其义子。",
    "roleInArchiveEn": "Mentioned because the monk Jingci was said to be his adopted son.",
    "archiveMentions": [
      {
        "archiveId": "MDL-HZ-002",
        "slugKey": "shao-yuanchong-diary-hangzhou-1927",
        "noteZh": "日记提及：释净慈自称系其义子。",
        "noteEn": "Mentioned because the monk Jingci was said to be his adopted son."
      }
    ],
    "summaryZh": [
      {
        "text": "李秀成（1823—1864），太平天国将领，封忠王。",
        "origin": "维基百科《李秀成》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E6%9D%8E%E7%A7%80%E6%88%90"
      },
      {
        "text": "日记提及：释净慈自称系其义子。",
        "origin": "《邵元冲日记》（上海人民出版社1990年版），第320页"
      },
      {"text":"广西梧州人，天京陷落后被俘，写下《李秀成自述》，1864年8月7日被处死。","origin":"维基百科《李秀成》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E6%9D%8E%E7%A7%80%E6%88%90"}
    ],
    "summaryEn": [
      {
        "text": "Li Xiucheng (1823–1864). A Taiping general, titled the Loyal Prince.",
        "origin": "Chinese Wikipedia article on Li Xiucheng",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E6%9D%8E%E7%A7%80%E6%88%90"
      },
      {
        "text": "Mentioned because the monk Jingci was said to be his adopted son.",
        "origin": "Shao Yuanchong Diary (Shanghai People’s Publishing House, 1990), p. 320"
      },
      {"text":"From Wuzhou, Guangxi, he was captured after the fall of Nanjing, wrote his confession and was executed on August 7, 1864.","origin":"Chinese Wikipedia article on Li Xiucheng","originUrl":"https://zh.wikipedia.org/zh-hans/%E6%9D%8E%E7%A7%80%E6%88%90"}
    ],
    "externalLinks": [
      {
        "labelZh": "维基百科：李秀成",
        "labelEn": "Wikipedia (ZH): Li Xiucheng",
        "url": "https://zh.wikipedia.org/zh-hans/%E6%9D%8E%E7%A7%80%E6%88%90",
        "kind": "wikipedia-zh"
      },
      {"labelZh":"维基百科（英文）：李秀成","labelEn":"Wikipedia (EN): Li Xiucheng","url":"https://en.wikipedia.org/wiki/Li_Xiucheng","kind":"wikipedia-en"}
    ],
    "lifespanZh": "1823—1864",
    "lifespanEn": "1823–1864"
  },
  {
    "slug": "li-dazhao",
    "nameZh": "李大钊",
    "nameEn": "Li Dazhao",
    "lifespanZh": "1889—1927",
    "lifespanEn": "1889–1927",
    "group": "officials-opponents",
    "wikiStatus": "wiki",
    "roleInArchiveZh": "呈文引其关于共产党员以个人资格加入国民党的声明。",
    "roleInArchiveEn": "The petition cites Li’s statement that Communists joined the Kuomintang as individuals.",
    "archiveMentions": [
      {
        "archiveId": "MDL-DOC-005",
        "slugKey": "wu-zhihui-1927-petition",
        "noteZh": "呈文引其关于共产党员以个人资格加入国民党的声明。",
        "noteEn": "The petition cites Li’s statement that Communists joined the Kuomintang as individuals."
      }
    ],
    "summaryZh": [
      {
        "text": "李大钊（1889—1927）。",
        "origin": "维基百科《李大钊》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E6%9D%8E%E5%A4%A7%E9%92%8A"
      },
      {
        "text": "呈文引其关于共产党员以个人资格加入国民党的声明。",
        "origin": "《吴稚晖反共文汇》（待旦书社印行，出版年不详），第1页"
      },
      {"text":"1927年4月6日他在北京苏联使馆区内被张作霖当局逮捕，4月28日被处绞刑。","origin":"中文维基百科〈李大钊〉","originUrl":"https://zh.wikipedia.org/wiki/%E6%9D%8E%E5%A4%A7%E9%92%8A"}
    ],
    "summaryEn": [
      {
        "text": "Li Dazhao (1889–1927).",
        "origin": "Chinese Wikipedia article on Li Dazhao",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E6%9D%8E%E5%A4%A7%E9%92%8A"
      },
      {
        "text": "The petition cites Li’s statement that Communists joined the Kuomintang as individuals.",
        "origin": "Wu Zhihui fangong wenhui (Daidan Book Society, undated), p. 1"
      },
      {"text":"He was arrested on April 6, 1927 at the Soviet embassy compound in Beijing by Zhang Zuolin’s authorities and hanged on April 28.","origin":"Chinese Wikipedia, “李大钊”","originUrl":"https://zh.wikipedia.org/wiki/%E6%9D%8E%E5%A4%A7%E9%92%8A"}
    ],
    "externalLinks": [
      {
        "labelZh": "维基百科：李大钊",
        "labelEn": "Wikipedia (ZH): Li Dazhao",
        "url": "https://zh.wikipedia.org/zh-hans/%E6%9D%8E%E5%A4%A7%E9%92%8A",
        "kind": "wikipedia-zh"
      }
    ]
  },
  {
    "slug": "chen-duxiu",
    "nameZh": "陈独秀",
    "nameEn": "Chen Duxiu",
    "lifespanZh": "1879—1942",
    "lifespanEn": "1879–1942",
    "group": "officials-opponents",
    "wikiStatus": "wiki",
    "roleInArchiveZh": "呈文记其3月6日与吴稚晖的谈话。",
    "roleInArchiveEn": "The petition reports his talk with Wu on March 6.",
    "archiveMentions": [
      {
        "archiveId": "MDL-DOC-005",
        "slugKey": "wu-zhihui-1927-petition",
        "noteZh": "呈文记其3月6日与吴稚晖的谈话。",
        "noteEn": "The petition reports his talk with Wu on March 6."
      }
    ],
    "summaryZh": [
      {
        "text": "陈独秀（1879—1942）。",
        "origin": "维基百科《陈独秀》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E9%99%88%E7%8B%AC%E7%A7%80"
      },
      {
        "text": "呈文记其3月6日与吴稚晖的谈话。",
        "origin": "《吴稚晖反共文汇》（待旦书社印行，出版年不详），第3–5、12页"
      },
      {"text":"中共主要创始人及早期领导人，1927年国民党清党后被迫辞职，1929年被开除党籍，后成为中国托派领袖。","origin":"中文维基百科〈陈独秀〉","originUrl":"https://zh.wikipedia.org/wiki/%E9%99%88%E7%8B%AC%E7%A7%80"}
    ],
    "summaryEn": [
      {
        "text": "Chen Duxiu (1879–1942).",
        "origin": "Chinese Wikipedia article on Chen Duxiu",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E9%99%88%E7%8B%AC%E7%A7%80"
      },
      {
        "text": "The petition reports his talk with Wu on March 6.",
        "origin": "Wu Zhihui fangong wenhui (Daidan Book Society, undated), pp. 3–5, 12"
      },
      {"text":"A founder and first leader of the CCP, he was forced to resign after the 1927 purge, expelled in 1929, and became a leader of Chinese Trotskyism.","origin":"Chinese Wikipedia, “陈独秀”","originUrl":"https://zh.wikipedia.org/wiki/%E9%99%88%E7%8B%AC%E7%A7%80"}
    ],
    "externalLinks": [
      {
        "labelZh": "维基百科：陈独秀",
        "labelEn": "Wikipedia (ZH): Chen Duxiu",
        "url": "https://zh.wikipedia.org/zh-hans/%E9%99%88%E7%8B%AC%E7%A7%80",
        "kind": "wikipedia-zh"
      }
    ]
  },
  {
    "slug": "borodin",
    "nameZh": "鲍罗廷",
    "nameEn": "Mikhail Borodin",
    "lifespanZh": "1884—1951",
    "lifespanEn": "1884–1951",
    "group": "officials-opponents",
    "wikiStatus": "wiki",
    "roleInArchiveZh": "呈文指控的主要对象之一。",
    "roleInArchiveEn": "A principal target of the petition.",
    "archiveMentions": [
      {
        "archiveId": "MDL-DOC-005",
        "slugKey": "wu-zhihui-1927-petition",
        "noteZh": "呈文指控的主要对象之一。",
        "noteEn": "A principal target of the petition."
      }
    ],
    "summaryZh": [
      {
        "text": "鲍罗廷（1884—1951）。",
        "origin": "维基百科《鲍罗廷》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E9%B2%8D%E7%BD%97%E5%BB%B7"
      },
      {
        "text": "呈文指控的主要对象之一。",
        "origin": "《吴稚晖反共文汇》（待旦书社印行，出版年不详），第3、9–12页"
      },
      {"text":"他1923至1927年任共产国际及苏联驻广州政府代表，1949年被捕流放，1951年死于雅库茨克附近劳改营。","origin":"中文维基百科〈米哈伊爾·鮑羅廷〉","originUrl":"https://zh.wikipedia.org/wiki/%E7%B1%B3%E5%93%88%E4%BC%8A%E7%88%BE%C2%B7%E9%AE%91%E7%BE%85%E5%BB%B7"}
    ],
    "summaryEn": [
      {
        "text": "Mikhail Borodin (1884–1951).",
        "origin": "Chinese Wikipedia article on Mikhail Borodin",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E9%B2%8D%E7%BD%97%E5%BB%B7"
      },
      {
        "text": "A principal target of the petition.",
        "origin": "Wu Zhihui fangong wenhui (Daidan Book Society, undated), pp. 3, 9–12"
      },
      {"text":"He represented the Comintern and the USSR with the Guangzhou government from 1923 to 1927; arrested in 1949, he died in 1951 in a labor camp near Yakutsk.","origin":"Chinese Wikipedia, “米哈伊爾·鮑羅廷”","originUrl":"https://zh.wikipedia.org/wiki/%E7%B1%B3%E5%93%88%E4%BC%8A%E7%88%BE%C2%B7%E9%AE%91%E7%BE%85%E5%BB%B7"}
    ],
    "externalLinks": [
      {
        "labelZh": "维基百科：鲍罗廷",
        "labelEn": "Wikipedia (ZH): Mikhail Borodin",
        "url": "https://zh.wikipedia.org/zh-hans/%E9%B2%8D%E7%BD%97%E5%BB%B7",
        "kind": "wikipedia-zh"
      }
    ]
  },
  {
    "slug": "joffe",
    "nameZh": "越飞",
    "nameEn": "Adolph Joffe",
    "lifespanZh": "1883—1927",
    "lifespanEn": "1883–1927",
    "group": "officials-opponents",
    "wikiStatus": "wiki",
    "roleInArchiveZh": "呈文提及其与孙中山的谈话。",
    "roleInArchiveEn": "The petition refers to Joffe’s talks with Sun Yat-sen.",
    "archiveMentions": [
      {
        "archiveId": "MDL-DOC-005",
        "slugKey": "wu-zhihui-1927-petition",
        "noteZh": "呈文提及其与孙中山的谈话。",
        "noteEn": "The petition refers to Joffe’s talks with Sun Yat-sen."
      }
    ],
    "summaryZh": [
      {
        "text": "越飞（1883—1927）。",
        "origin": "维基百科《阿道夫·越飞》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E9%98%BF%E9%81%93%E5%A4%AB%C2%B7%E8%B6%8A%E9%A3%9E"
      },
      {
        "text": "呈文提及其与孙中山的谈话。",
        "origin": "《吴稚晖反共文汇》（待旦书社印行，出版年不详），第3–4页"
      },
      {"text":"苏联外交官，曾与孙中山会谈，1927年11月16日在莫斯科自杀。","origin":"中文维基百科〈阿道夫·越飛〉","originUrl":"https://zh.wikipedia.org/wiki/%E9%98%BF%E9%81%93%E5%A4%AB%C2%B7%E8%B6%8A%E9%A3%9B"}
    ],
    "summaryEn": [
      {
        "text": "Adolph Joffe (1883–1927).",
        "origin": "Chinese Wikipedia article on Adolph Joffe",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E9%98%BF%E9%81%93%E5%A4%AB%C2%B7%E8%B6%8A%E9%A3%9E"
      },
      {
        "text": "The petition refers to Joffe’s talks with Sun Yat-sen.",
        "origin": "Wu Zhihui fangong wenhui (Daidan Book Society, undated), pp. 3–4"
      },
      {"text":"A Soviet diplomat who held talks with Sun Yat-sen, he took his own life in Moscow on November 16, 1927.","origin":"Chinese Wikipedia, “阿道夫·越飛”","originUrl":"https://zh.wikipedia.org/wiki/%E9%98%BF%E9%81%93%E5%A4%AB%C2%B7%E8%B6%8A%E9%A3%9B"}
    ],
    "externalLinks": [
      {
        "labelZh": "维基百科：阿道夫·越飞",
        "labelEn": "Wikipedia (ZH): Adolph Joffe",
        "url": "https://zh.wikipedia.org/zh-hans/%E9%98%BF%E9%81%93%E5%A4%AB%C2%B7%E8%B6%8A%E9%A3%9E",
        "kind": "wikipedia-zh"
      }
    ]
  },
  {
    "slug": "luo-yinong",
    "nameZh": "罗亦农",
    "nameEn": "Luo Yinong",
    "lifespanZh": "1902—1928",
    "lifespanEn": "1902–1928",
    "group": "officials-opponents",
    "wikiStatus": "wiki",
    "roleInArchiveZh": "3月6日谈话在场的中共上海负责人。",
    "roleInArchiveEn": "The Communist leader in Shanghai present on March 6.",
    "archiveMentions": [
      {
        "archiveId": "MDL-DOC-005",
        "slugKey": "wu-zhihui-1927-petition",
        "noteZh": "3月6日谈话在场的中共上海负责人。",
        "noteEn": "The Communist leader in Shanghai present on March 6."
      }
    ],
    "summaryZh": [
      {
        "text": "罗亦农（1902—1928）。",
        "origin": "维基百科《罗亦农》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E7%BD%97%E4%BA%A6%E5%86%9C"
      },
      {
        "text": "3月6日谈话在场的中共上海负责人。",
        "origin": "《吴稚晖反共文汇》（待旦书社印行，出版年不详），第3–4页"
      },
      {"text":"1925年起任中共江浙区委书记，与周恩来、赵世炎等领导上海工人三次武装起义。","origin":"中文维基百科〈罗亦农〉","originUrl":"https://zh.wikipedia.org/wiki/%E7%BD%97%E4%BA%A6%E5%86%9C"},
      {"text":"1928年4月15日在上海公共租界因叛徒出卖被捕，旋即遇害。","origin":"中文维基百科〈罗亦农〉","originUrl":"https://zh.wikipedia.org/wiki/%E7%BD%97%E4%BA%A6%E5%86%9C"}
    ],
    "summaryEn": [
      {
        "text": "Luo Yinong (1902–1928).",
        "origin": "Chinese Wikipedia article on Luo Yinong",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E7%BD%97%E4%BA%A6%E5%86%9C"
      },
      {
        "text": "The Communist leader in Shanghai present on March 6.",
        "origin": "Wu Zhihui fangong wenhui (Daidan Book Society, undated), pp. 3–4"
      },
      {"text":"CCP Jiangsu–Zhejiang regional secretary from 1925, he led the three Shanghai workers’ uprisings with Zhou Enlai and Zhao Shiyan.","origin":"Chinese Wikipedia, “罗亦农”","originUrl":"https://zh.wikipedia.org/wiki/%E7%BD%97%E4%BA%A6%E5%86%9C"},
      {"text":"He was betrayed and arrested in Shanghai’s International Settlement on April 15, 1928 and executed that month.","origin":"Chinese Wikipedia, “罗亦农”","originUrl":"https://zh.wikipedia.org/wiki/%E7%BD%97%E4%BA%A6%E5%86%9C"}
    ],
    "externalLinks": [
      {
        "labelZh": "维基百科：罗亦农",
        "labelEn": "Wikipedia (ZH): Luo Yinong",
        "url": "https://zh.wikipedia.org/zh-hans/%E7%BD%97%E4%BA%A6%E5%86%9C",
        "kind": "wikipedia-zh"
      }
    ]
  },
  {
    "slug": "yang-xingfo",
    "nameZh": "杨铨",
    "nameEn": "Yang Quan (Yang Xingfo)",
    "lifespanZh": "1893—1933",
    "lifespanEn": "1893–1933",
    "group": "officials-opponents",
    "wikiStatus": "wiki",
    "roleInArchiveZh": "3月6日谈话在场者。",
    "roleInArchiveEn": "Present at the March 6 talk.",
    "archiveMentions": [
      {
        "archiveId": "MDL-DOC-005",
        "slugKey": "wu-zhihui-1927-petition",
        "noteZh": "3月6日谈话在场者。",
        "noteEn": "Present at the March 6 talk."
      }
    ],
    "summaryZh": [
      {
        "text": "杨铨（1893—1933）。",
        "origin": "维基百科《杨杏佛》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E6%9D%A8%E6%9D%8F%E4%BD%9B"
      },
      {
        "text": "3月6日谈话在场者。",
        "origin": "《吴稚晖反共文汇》（待旦书社印行，出版年不详），第3–4页"
      },
      {"text":"1927年任大学院副院长，1933年6月18日在上海被国民党军统特务暗杀。","origin":"中文维基百科〈杨杏佛〉","originUrl":"https://zh.wikipedia.org/wiki/%E6%9D%A8%E6%9D%8F%E4%BD%9B"}
    ],
    "summaryEn": [
      {
        "text": "Yang Quan (Yang Xingfo) (1893–1933).",
        "origin": "Chinese Wikipedia article on Yang Quan (Yang Xingfo)",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E6%9D%A8%E6%9D%8F%E4%BD%9B"
      },
      {
        "text": "Present at the March 6 talk.",
        "origin": "Wu Zhihui fangong wenhui (Daidan Book Society, undated), pp. 3–4"
      },
      {"text":"Deputy head of the University Council in 1927, he was assassinated by Nationalist secret agents in Shanghai on June 18, 1933.","origin":"Chinese Wikipedia, “杨杏佛”","originUrl":"https://zh.wikipedia.org/wiki/%E6%9D%A8%E6%9D%8F%E4%BD%9B"}
    ],
    "externalLinks": [
      {
        "labelZh": "维基百科：杨杏佛",
        "labelEn": "Wikipedia (ZH): Yang Quan (Yang Xingfo)",
        "url": "https://zh.wikipedia.org/zh-hans/%E6%9D%A8%E6%9D%8F%E4%BD%9B",
        "kind": "wikipedia-zh"
      }
    ]
  },
  {
    "slug": "niu-yongjian",
    "nameZh": "钮永建",
    "nameEn": "Niu Yongjian",
    "lifespanZh": "1870—1965",
    "lifespanEn": "1870–1965",
    "group": "officials-opponents",
    "wikiStatus": "wiki",
    "roleInArchiveZh": "吴稚晖随其在上海注意时局；3月6日谈话在其办公处。",
    "roleInArchiveEn": "Wu worked alongside Niu in Shanghai; the March 6 talk was held in Niu’s office.",
    "archiveMentions": [
      {
        "archiveId": "MDL-DOC-005",
        "slugKey": "wu-zhihui-1927-petition",
        "noteZh": "吴稚晖随其在上海注意时局；3月6日谈话在其办公处。",
        "noteEn": "Wu worked alongside Niu in Shanghai; the March 6 talk was held in Niu’s office."
      }
    ],
    "summaryZh": [
      {
        "text": "钮永建（1870—1965）。",
        "origin": "维基百科《钮永建》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E9%92%AE%E6%B0%B8%E5%BB%BA"
      },
      {
        "text": "吴稚晖随其在上海注意时局；3月6日谈话在其办公处。",
        "origin": "《吴稚晖反共文汇》（待旦书社印行，出版年不详），第3页"
      },
      {"text":"1927年4月18日南京国民政府成立，他被任命为国民政府秘书长。","origin":"中文维基百科〈钮永建〉","originUrl":"https://zh.wikipedia.org/wiki/%E9%92%AE%E6%B0%B8%E5%BB%BA"}
    ],
    "summaryEn": [
      {
        "text": "Niu Yongjian (1870–1965).",
        "origin": "Chinese Wikipedia article on Niu Yongjian",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E9%92%AE%E6%B0%B8%E5%BB%BA"
      },
      {
        "text": "Wu worked alongside Niu in Shanghai; the March 6 talk was held in Niu’s office.",
        "origin": "Wu Zhihui fangong wenhui (Daidan Book Society, undated), p. 3"
      },
      {"text":"When the Nanjing government was formed on April 18, 1927 he was appointed its secretary-general.","origin":"Chinese Wikipedia, “钮永建”","originUrl":"https://zh.wikipedia.org/wiki/%E9%92%AE%E6%B0%B8%E5%BB%BA"}
    ],
    "externalLinks": [
      {
        "labelZh": "维基百科：钮永建",
        "labelEn": "Wikipedia (ZH): Niu Yongjian",
        "url": "https://zh.wikipedia.org/zh-hans/%E9%92%AE%E6%B0%B8%E5%BB%BA",
        "kind": "wikipedia-zh"
      }
    ]
  },
  {
    "slug": "feng-yuxiang",
    "nameZh": "冯玉祥",
    "nameEn": "Feng Yuxiang",
    "lifespanZh": "1882—1948",
    "lifespanEn": "1882–1948",
    "group": "officials-opponents",
    "wikiStatus": "wiki",
    "roleInArchiveZh": "呈文称共产党视其为可利用的军人。",
    "roleInArchiveEn": "The petition says the Communists meant to use him.",
    "archiveMentions": [
      {
        "archiveId": "MDL-DOC-005",
        "slugKey": "wu-zhihui-1927-petition",
        "noteZh": "呈文称共产党视其为可利用的军人。",
        "noteEn": "The petition says the Communists meant to use him."
      }
    ],
    "summaryZh": [
      {
        "text": "冯玉祥（1882—1948）。",
        "origin": "维基百科《冯玉祥》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E5%86%AF%E7%8E%89%E7%A5%A5"
      },
      {
        "text": "呈文称共产党视其为可利用的军人。",
        "origin": "《吴稚晖反共文汇》（待旦书社印行，出版年不详），第6页"
      },
      {"text":"1927年4月任第二集团军总司令，6月先后在郑州会汪精卫、在徐州会蒋介石。","origin":"中文维基百科〈冯玉祥〉","originUrl":"https://zh.wikipedia.org/wiki/%E5%86%AF%E7%8E%89%E7%A5%A5"}
    ],
    "summaryEn": [
      {
        "text": "Feng Yuxiang (1882–1948).",
        "origin": "Chinese Wikipedia article on Feng Yuxiang",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E5%86%AF%E7%8E%89%E7%A5%A5"
      },
      {
        "text": "The petition says the Communists meant to use him.",
        "origin": "Wu Zhihui fangong wenhui (Daidan Book Society, undated), p. 6"
      },
      {"text":"Named commander of the Second Army Group in April 1927, he met Wang Jingwei at Zhengzhou and Chiang Kai-shek at Xuzhou that June.","origin":"Chinese Wikipedia, “冯玉祥”","originUrl":"https://zh.wikipedia.org/wiki/%E5%86%AF%E7%8E%89%E7%A5%A5"}
    ],
    "externalLinks": [
      {
        "labelZh": "维基百科：冯玉祥",
        "labelEn": "Wikipedia (ZH): Feng Yuxiang",
        "url": "https://zh.wikipedia.org/zh-hans/%E5%86%AF%E7%8E%89%E7%A5%A5",
        "kind": "wikipedia-zh"
      }
    ]
  },
  {
    "slug": "tang-shengzhi",
    "nameZh": "唐生智",
    "nameEn": "Tang Shengzhi",
    "lifespanZh": "1889—1970",
    "lifespanEn": "1889–1970",
    "group": "officials-opponents",
    "wikiStatus": "wiki",
    "roleInArchiveZh": "呈文称共产党视其为可利用的军人。",
    "roleInArchiveEn": "The petition says the Communists meant to use him.",
    "archiveMentions": [
      {
        "archiveId": "MDL-DOC-005",
        "slugKey": "wu-zhihui-1927-petition",
        "noteZh": "呈文称共产党视其为可利用的军人。",
        "noteEn": "The petition says the Communists meant to use him."
      }
    ],
    "summaryZh": [
      {
        "text": "唐生智（1889—1970）。",
        "origin": "维基百科《唐生智》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E5%94%90%E7%94%9F%E6%99%BA"
      },
      {
        "text": "呈文称共产党视其为可利用的军人。",
        "origin": "《吴稚晖反共文汇》（待旦书社印行，出版年不详），第6页"
      },
      {"text":"1927年任武汉国民政府委员、第四集团军总司令，宁汉战争中败给李宗仁，11月赴日本。","origin":"中文维基百科〈唐生智〉","originUrl":"https://zh.wikipedia.org/wiki/%E5%94%90%E7%94%9F%E6%99%BA"}
    ],
    "summaryEn": [
      {
        "text": "Tang Shengzhi (1889–1970).",
        "origin": "Chinese Wikipedia article on Tang Shengzhi",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E5%94%90%E7%94%9F%E6%99%BA"
      },
      {
        "text": "The petition says the Communists meant to use him.",
        "origin": "Wu Zhihui fangong wenhui (Daidan Book Society, undated), p. 6"
      },
      {"text":"In 1927 he sat in the Wuhan government and commanded the Fourth Army Group; defeated by Li Zongren, he left for Japan in November.","origin":"Chinese Wikipedia, “唐生智”","originUrl":"https://zh.wikipedia.org/wiki/%E5%94%90%E7%94%9F%E6%99%BA"}
    ],
    "externalLinks": [
      {
        "labelZh": "维基百科：唐生智",
        "labelEn": "Wikipedia (ZH): Tang Shengzhi",
        "url": "https://zh.wikipedia.org/zh-hans/%E5%94%90%E7%94%9F%E6%99%BA",
        "kind": "wikipedia-zh"
      }
    ]
  },
  {
    "slug": "wang-jingwei",
    "nameZh": "汪精卫",
    "nameEn": "Wang Jingwei",
    "lifespanZh": "1883—1944",
    "lifespanEn": "1883–1944",
    "group": "officials-opponents",
    "wikiStatus": "wiki",
    "roleInArchiveZh": "呈文附件存于其处。",
    "roleInArchiveEn": "The petition’s enclosure was lodged with Wang.",
    "archiveMentions": [
      {
        "archiveId": "MDL-DOC-005",
        "slugKey": "wu-zhihui-1927-petition",
        "noteZh": "呈文附件存于其处。",
        "noteEn": "The petition’s enclosure was lodged with Wang."
      }
    ],
    "summaryZh": [
      {
        "text": "汪精卫（1883—1944）。",
        "origin": "维基百科《汪精卫》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E6%B1%AA%E7%B2%BE%E5%8D%AB"
      },
      {
        "text": "呈文附件存于其处。",
        "origin": "《吴稚晖反共文汇》（待旦书社印行，出版年不详），第7、13页"
      },
      {"text":"1927年4月就任武汉国民政府常务委员会主席，反对蒋介石清共。","origin":"中文维基百科〈汪精卫〉","originUrl":"https://zh.wikipedia.org/wiki/%E6%B1%AA%E7%B2%BE%E5%8D%AB"}
    ],
    "summaryEn": [
      {
        "text": "Wang Jingwei (1883–1944).",
        "origin": "Chinese Wikipedia article on Wang Jingwei",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E6%B1%AA%E7%B2%BE%E5%8D%AB"
      },
      {
        "text": "The petition’s enclosure was lodged with Wang.",
        "origin": "Wu Zhihui fangong wenhui (Daidan Book Society, undated), p. 7, 13"
      },
      {"text":"In April 1927 he took the chair of the Wuhan government’s standing committee and opposed Chiang’s purge.","origin":"Chinese Wikipedia, “汪精卫”","originUrl":"https://zh.wikipedia.org/wiki/%E6%B1%AA%E7%B2%BE%E5%8D%AB"}
    ],
    "externalLinks": [
      {
        "labelZh": "维基百科：汪精卫",
        "labelEn": "Wikipedia (ZH): Wang Jingwei",
        "url": "https://zh.wikipedia.org/zh-hans/%E6%B1%AA%E7%B2%BE%E5%8D%AB",
        "kind": "wikipedia-zh"
      }
    ]
  },
  {
    "slug": "sun-yat-sen",
    "nameZh": "孙中山",
    "nameEn": "Sun Yat-sen",
    "lifespanZh": "1866—1925",
    "lifespanEn": "1866–1925",
    "group": "officials-opponents",
    "wikiStatus": "wiki",
    "roleInArchiveZh": "呈文以其容共本意立论。",
    "roleInArchiveEn": "The petition argues from his purpose in admitting Communists.",
    "archiveMentions": [
      {
        "archiveId": "MDL-DOC-005",
        "slugKey": "wu-zhihui-1927-petition",
        "noteZh": "呈文以其容共本意立论。",
        "noteEn": "The petition argues from his purpose in admitting Communists."
      }
    ],
    "summaryZh": [
      {
        "text": "孙中山（1866—1925）。",
        "origin": "维基百科《孙中山》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E5%AD%99%E4%B8%AD%E5%B1%B1"
      },
      {
        "text": "呈文以其容共本意立论。",
        "origin": "《吴稚晖反共文汇》（待旦书社印行，出版年不详），第1–2、7页"
      },
      {"text":"1925年3月12日在北京逝世。","origin":"中文维基百科〈孙中山〉","originUrl":"https://zh.wikipedia.org/wiki/%E5%AD%99%E4%B8%AD%E5%B1%B1"}
    ],
    "summaryEn": [
      {
        "text": "Sun Yat-sen (1866–1925).",
        "origin": "Chinese Wikipedia article on Sun Yat-sen",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E5%AD%99%E4%B8%AD%E5%B1%B1"
      },
      {
        "text": "The petition argues from his purpose in admitting Communists.",
        "origin": "Wu Zhihui fangong wenhui (Daidan Book Society, undated), pp. 1–2, 7"
      },
      {"text":"He died in Beijing on March 12, 1925.","origin":"Chinese Wikipedia, “孙中山”","originUrl":"https://zh.wikipedia.org/wiki/%E5%AD%99%E4%B8%AD%E5%B1%B1"}
    ],
    "externalLinks": [
      {
        "labelZh": "维基百科：孙中山",
        "labelEn": "Wikipedia (ZH): Sun Yat-sen",
        "url": "https://zh.wikipedia.org/zh-hans/%E5%AD%99%E4%B8%AD%E5%B1%B1",
        "kind": "wikipedia-zh"
      }
    ]
  },
  {
    "slug": "lenin",
    "nameZh": "列宁",
    "nameEn": "Vladimir Lenin",
    "lifespanZh": "1870—1924",
    "lifespanEn": "1870–1924",
    "group": "officials-opponents",
    "wikiStatus": "wiki",
    "roleInArchiveZh": "呈文提及列宁式共产主义。",
    "roleInArchiveEn": "The petition refers to Leninist communism.",
    "archiveMentions": [
      {
        "archiveId": "MDL-DOC-005",
        "slugKey": "wu-zhihui-1927-petition",
        "noteZh": "呈文提及列宁式共产主义。",
        "noteEn": "The petition refers to Leninist communism."
      }
    ],
    "summaryZh": [
      {
        "text": "列宁（1870—1924）。",
        "origin": "维基百科《列宁》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E5%88%97%E5%AE%81"
      },
      {
        "text": "呈文提及列宁式共产主义。",
        "origin": "《吴稚晖反共文汇》（待旦书社印行，出版年不详），第4–5、7页"
      },
      {"text":"俄国十月革命主要领导人、苏联主要缔造者，1924年1月21日逝世。","origin":"中文维基百科〈列宁〉","originUrl":"https://zh.wikipedia.org/wiki/%E5%88%97%E5%AE%81"}
    ],
    "summaryEn": [
      {
        "text": "Vladimir Lenin (1870–1924).",
        "origin": "Chinese Wikipedia article on Vladimir Lenin",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E5%88%97%E5%AE%81"
      },
      {
        "text": "The petition refers to Leninist communism.",
        "origin": "Wu Zhihui fangong wenhui (Daidan Book Society, undated), pp. 4–5, 7"
      },
      {"text":"Leader of the October Revolution and principal founder of the Soviet state, he died on January 21, 1924.","origin":"Chinese Wikipedia, “列宁”","originUrl":"https://zh.wikipedia.org/wiki/%E5%88%97%E5%AE%81"}
    ],
    "externalLinks": [
      {
        "labelZh": "维基百科：列宁",
        "labelEn": "Wikipedia (ZH): Vladimir Lenin",
        "url": "https://zh.wikipedia.org/zh-hans/%E5%88%97%E5%AE%81",
        "kind": "wikipedia-zh"
      }
    ]
  },
  {
    "slug": "ye-ting",
    "nameZh": "叶挺",
    "nameEn": "Ye Ting",
    "lifespanZh": "1896—1946",
    "lifespanEn": "1896–1946",
    "group": "officials-opponents",
    "wikiStatus": "wiki",
    "roleInArchiveZh": "第94页以“叶贺”并称。",
    "roleInArchiveEn": "Named with He Long on p. 94.",
    "archiveMentions": [
      {
        "archiveId": "MDL-DOC-005",
        "slugKey": "wu-zhihui-1927-petition",
        "noteZh": "第94页以“叶贺”并称。",
        "noteEn": "Named with He Long on p. 94."
      }
    ],
    "summaryZh": [
      {
        "text": "叶挺（1896—1946）。",
        "origin": "维基百科《叶挺》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E5%8F%B6%E6%8C%BA"
      },
      {
        "text": "第94页以“叶贺”并称。",
        "origin": "《吴稚晖反共文汇》（待旦书社印行，出版年不详），第94页"
      },
      {"text":"北伐名将，1924年加入中共，1927年参与指挥南昌起义和广州起义。","origin":"中文维基百科〈叶挺〉","originUrl":"https://zh.wikipedia.org/wiki/%E5%8F%B6%E6%8C%BA"}
    ],
    "summaryEn": [
      {
        "text": "Ye Ting (1896–1946).",
        "origin": "Chinese Wikipedia article on Ye Ting",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E5%8F%B6%E6%8C%BA"
      },
      {
        "text": "Named with He Long on p. 94.",
        "origin": "Wu Zhihui fangong wenhui (Daidan Book Society, undated), p. 94"
      },
      {"text":"A noted Northern Expedition commander who joined the CCP in 1924, he helped lead the Nanchang and Guangzhou uprisings in 1927.","origin":"Chinese Wikipedia, “叶挺”","originUrl":"https://zh.wikipedia.org/wiki/%E5%8F%B6%E6%8C%BA"}
    ],
    "externalLinks": [
      {
        "labelZh": "维基百科：叶挺",
        "labelEn": "Wikipedia (ZH): Ye Ting",
        "url": "https://zh.wikipedia.org/zh-hans/%E5%8F%B6%E6%8C%BA",
        "kind": "wikipedia-zh"
      }
    ]
  },
  {
    "slug": "he-long",
    "nameZh": "贺龙",
    "nameEn": "He Long",
    "lifespanZh": "1896—1969",
    "lifespanEn": "1896–1969",
    "group": "officials-opponents",
    "wikiStatus": "wiki",
    "roleInArchiveZh": "第94页以“叶贺”并称。",
    "roleInArchiveEn": "Named with Ye Ting on p. 94.",
    "archiveMentions": [
      {
        "archiveId": "MDL-DOC-005",
        "slugKey": "wu-zhihui-1927-petition",
        "noteZh": "第94页以“叶贺”并称。",
        "noteEn": "Named with Ye Ting on p. 94."
      }
    ],
    "summaryZh": [
      {
        "text": "贺龙（1896—1969）。",
        "origin": "维基百科《贺龙》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E8%B4%BA%E9%BE%99"
      },
      {
        "text": "第94页以“叶贺”并称。",
        "origin": "《吴稚晖反共文汇》（待旦书社印行，出版年不详），第94页"
      },
      {"text":"1927年8月1日任南昌起义总指挥。","origin":"中文维基百科〈贺龙〉","originUrl":"https://zh.wikipedia.org/wiki/%E8%B4%BA%E9%BE%99"}
    ],
    "summaryEn": [
      {
        "text": "He Long (1896–1969).",
        "origin": "Chinese Wikipedia article on He Long",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E8%B4%BA%E9%BE%99"
      },
      {
        "text": "Named with Ye Ting on p. 94.",
        "origin": "Wu Zhihui fangong wenhui (Daidan Book Society, undated), p. 94"
      },
      {"text":"He was commander-in-chief of the Nanchang Uprising of August 1, 1927.","origin":"Chinese Wikipedia, “贺龙”","originUrl":"https://zh.wikipedia.org/wiki/%E8%B4%BA%E9%BE%99"}
    ],
    "externalLinks": [
      {
        "labelZh": "维基百科：贺龙",
        "labelEn": "Wikipedia (ZH): He Long",
        "url": "https://zh.wikipedia.org/zh-hans/%E8%B4%BA%E9%BE%99",
        "kind": "wikipedia-zh"
      }
    ]
  },
  {
    "slug": "li-jishen",
    "nameZh": "李济深",
    "nameEn": "Li Jishen",
    "lifespanZh": "1885—1959",
    "lifespanEn": "1885–1959",
    "group": "officials-opponents",
    "wikiStatus": "wiki",
    "roleInArchiveZh": "第94页提及。",
    "roleInArchiveEn": "Mentioned on p. 94.",
    "archiveMentions": [
      {
        "archiveId": "MDL-DOC-005",
        "slugKey": "wu-zhihui-1927-petition",
        "noteZh": "第94页提及。",
        "noteEn": "Mentioned on p. 94."
      }
    ],
    "summaryZh": [
      {
        "text": "李济深（1885—1959）。",
        "origin": "维基百科《李济深》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E6%9D%8E%E6%B5%8E%E6%B7%B1"
      },
      {
        "text": "第94页提及。",
        "origin": "《吴稚晖反共文汇》（待旦书社印行，出版年不详），第94页"
      },
      {"text":"1927年4月赴上海参加蒋介石召集的会议，返粤后展开反共，参与广州“四一五”事变。","origin":"中文维基百科〈李济深〉","originUrl":"https://zh.wikipedia.org/wiki/%E6%9D%8E%E6%B5%8E%E6%B7%B1"}
    ],
    "summaryEn": [
      {
        "text": "Li Jishen (1885–1959).",
        "origin": "Chinese Wikipedia article on Li Jishen",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E6%9D%8E%E6%B5%8E%E6%B7%B1"
      },
      {
        "text": "Mentioned on p. 94.",
        "origin": "Wu Zhihui fangong wenhui (Daidan Book Society, undated), p. 94"
      },
      {"text":"In April 1927 he attended Chiang’s Shanghai conference and then carried out the anti-Communist purge in Guangzhou on April 15.","origin":"Chinese Wikipedia, “李济深”","originUrl":"https://zh.wikipedia.org/wiki/%E6%9D%8E%E6%B5%8E%E6%B7%B1"}
    ],
    "externalLinks": [
      {
        "labelZh": "维基百科：李济深",
        "labelEn": "Wikipedia (ZH): Li Jishen",
        "url": "https://zh.wikipedia.org/zh-hans/%E6%9D%8E%E6%B5%8E%E6%B7%B1",
        "kind": "wikipedia-zh"
      }
    ]
  },
  {
    "slug": "zhang-fakui",
    "nameZh": "张发奎",
    "nameEn": "Zhang Fakui",
    "lifespanZh": "1896—1980",
    "lifespanEn": "1896–1980",
    "group": "officials-opponents",
    "wikiStatus": "wiki",
    "roleInArchiveZh": "第94页以“黄张”提及。",
    "roleInArchiveEn": "Referred to as “Zhang” on p. 94.",
    "archiveMentions": [
      {
        "archiveId": "MDL-DOC-005",
        "slugKey": "wu-zhihui-1927-petition",
        "noteZh": "第94页以“黄张”提及。",
        "noteEn": "Referred to as “Zhang” on p. 94."
      }
    ],
    "summaryZh": [
      {
        "text": "张发奎（1896—1980）。",
        "origin": "维基百科《张发奎》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E5%BC%A0%E5%8F%91%E5%A5%8E"
      },
      {
        "text": "第94页以“黄张”提及。",
        "origin": "《吴稚晖反共文汇》（待旦书社印行，出版年不详），第94页"
      },
      {"text":"1927年任国民革命军第四军军长，南昌起义的中共部队原属其麾下。","origin":"中文维基百科〈張發奎〉","originUrl":"https://zh.wikipedia.org/wiki/%E5%BC%B5%E7%99%BC%E5%A5%8E"}
    ],
    "summaryEn": [
      {
        "text": "Zhang Fakui (1896–1980).",
        "origin": "Chinese Wikipedia article on Zhang Fakui",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E5%BC%A0%E5%8F%91%E5%A5%8E"
      },
      {
        "text": "Referred to as “Zhang” on p. 94.",
        "origin": "Wu Zhihui fangong wenhui (Daidan Book Society, undated), p. 94"
      },
      {"text":"Commander of the Fourth Army in 1927, he was the superior of the Communist-led units that rose at Nanchang.","origin":"Chinese Wikipedia, “張發奎”","originUrl":"https://zh.wikipedia.org/wiki/%E5%BC%B5%E7%99%BC%E5%A5%8E"}
    ],
    "externalLinks": [
      {
        "labelZh": "维基百科：张发奎",
        "labelEn": "Wikipedia (ZH): Zhang Fakui",
        "url": "https://zh.wikipedia.org/zh-hans/%E5%BC%A0%E5%8F%91%E5%A5%8E",
        "kind": "wikipedia-zh"
      }
    ]
  },
  {
    "slug": "ma-liecheng",
    "nameZh": "马烈诚",
    "nameEn": "Ma Liecheng",
    "group": "martyr-certificate",
    "wikiStatus": "archive-only",
    "roleInArchiveZh": "马东林之子 · 烈士家属证明书领受人",
    "roleInArchiveEn": "Ma Donglin’s son · recipient of the martyr’s family certificate",
    "archiveMentions": [
      {
        "archiveId": "MDL-DOC-007",
        "slugKey": "1983-martyr-certificate",
        "noteZh": "1983年《革命烈士证明书》存根所记执证人（姓名字迹不清，据家族说明认定）。",
        "noteEn": "Holder recorded on the stub of the 1983 certificate (name illegible; identified from the family’s account)."
      },
      {
        "archiveId": "MDL-DOC-006",
        "slugKey": "1951-04-19-martyr-family-certificate",
        "noteZh": "证明书领受人。",
        "noteEn": "Recipient of the certificate."
      },
      {
        "archiveId": "MDL-PHO-001",
        "slugKey": "ma-donglin-reburial-photographs",
        "noteZh": "南山烈士陵园迁坟老照片中出现（本馆资料提供者指认）。",
        "noteEn": "Appears in the photographs of the moving of the grave at Nanshan (identified by the archive’s contributor)."
      }
    ],
    "summaryZh": [
      {
        "text": "1951年4月19日马东林烈士家属证明书载其名（证明书领受人）。",
        "origin": "《中国人民解放军华东军区革命烈士家属证明书》烈字第107号（1951年4月19日）"
      },
      {
        "text": "马烈诚是马东林的儿子；证明书本身未写明二人关系。",
        "origin": "马氏家族成员口述（本馆资料提供者转述）"
      }
    ],
    "summaryEn": [
      {
        "text": "Named on the 1951 certificate for Ma Donglin’s family (recipient of the certificate).",
        "origin": "PLA East China Military Region certificate for the family of a revolutionary martyr, Lie no. 107 (April 19, 1951)"
      },
      {
        "text": "Ma Liecheng was Ma Donglin’s son; the certificate itself does not state the relationship.",
        "origin": "Ma family members’ account, relayed by the archive’s contributor"
      }
    ],
    "externalLinks": []
  },
  {
    "slug": "chen-yi",
    "nameZh": "陈毅",
    "nameEn": "Chen Yi",
    "lifespanZh": "1901—1972",
    "lifespanEn": "1901–1972",
    "group": "martyr-certificate",
    "wikiStatus": "wiki",
    "roleInArchiveZh": "署名：司令员",
    "roleInArchiveEn": "Signatory: commander",
    "archiveMentions": [
      {
        "archiveId": "MDL-DOC-006",
        "slugKey": "1951-04-19-martyr-family-certificate",
        "noteZh": "署名：司令员。",
        "noteEn": "Signatory: commander."
      }
    ],
    "summaryZh": [
      {
        "text": "1951年4月19日马东林烈士家属证明书载其名（署名：司令员）。",
        "origin": "《中国人民解放军华东军区革命烈士家属证明书》烈字第107号（1951年4月19日）"
      },
      {
        "text": "陈毅（1901—1972），生平详见维基百科。",
        "origin": "维基百科《陈毅》条目",
        "originUrl": "https://zh.wikipedia.org/wiki/%E9%99%88%E6%AF%85"
      },
      {"text":"中华人民共和国成立后任上海市首任市长，1955年被授予元帅军衔。","origin":"中文维基百科〈陈毅〉","originUrl":"https://zh.wikipedia.org/wiki/%E9%99%88%E6%AF%85"}
    ],
    "summaryEn": [
      {
        "text": "Named on the 1951 certificate for Ma Donglin’s family (signatory: commander).",
        "origin": "PLA East China Military Region certificate for the family of a revolutionary martyr, Lie no. 107 (April 19, 1951)"
      },
      {
        "text": "Chen Yi (1901–1972); see Wikipedia for a full biography.",
        "origin": "Chinese Wikipedia article on Chen Yi",
        "originUrl": "https://zh.wikipedia.org/wiki/%E9%99%88%E6%AF%85"
      },
      {"text":"He was the first mayor of Shanghai under the People’s Republic and was made a marshal in 1955.","origin":"Chinese Wikipedia, “陈毅”","originUrl":"https://zh.wikipedia.org/wiki/%E9%99%88%E6%AF%85"}
    ],
    "externalLinks": [
      {
        "labelZh": "维基百科：陈毅",
        "labelEn": "Wikipedia (ZH): Chen Yi",
        "url": "https://zh.wikipedia.org/wiki/%E9%99%88%E6%AF%85",
        "kind": "wikipedia-zh"
      },
      {
        "labelZh": "英文维基百科：陈毅",
        "labelEn": "Wikipedia (EN): Chen Yi",
        "url": "https://en.wikipedia.org/wiki/Chen_Yi_(marshal)",
        "kind": "wikipedia-en"
      }
    ]
  },
  {
    "slug": "rao-shushi",
    "nameZh": "饶漱石",
    "nameEn": "Rao Shushi",
    "lifespanZh": "1903—1975",
    "lifespanEn": "1903–1975",
    "group": "martyr-certificate",
    "wikiStatus": "wiki",
    "roleInArchiveZh": "署名：政治委员",
    "roleInArchiveEn": "Signatory: political commissar",
    "archiveMentions": [
      {
        "archiveId": "MDL-DOC-006",
        "slugKey": "1951-04-19-martyr-family-certificate",
        "noteZh": "署名：政治委员。",
        "noteEn": "Signatory: political commissar."
      }
    ],
    "summaryZh": [
      {
        "text": "1951年4月19日马东林烈士家属证明书载其名（署名：政治委员）。",
        "origin": "《中国人民解放军华东军区革命烈士家属证明书》烈字第107号（1951年4月19日）"
      },
      {
        "text": "饶漱石（1903—1975），生平详见维基百科。",
        "origin": "维基百科《饶漱石》条目",
        "originUrl": "https://zh.wikipedia.org/wiki/%E9%A5%B6%E6%BC%B1%E7%9F%B3"
      },
      {"text":"1945年起任中共中央华东局书记；1954年因高岗、饶漱石事件被解职、关押。","origin":"中文维基百科〈饶漱石〉","originUrl":"https://zh.wikipedia.org/wiki/%E9%A5%B6%E6%BC%B1%E7%9F%B3"}
    ],
    "summaryEn": [
      {
        "text": "Named on the 1951 certificate for Ma Donglin’s family (signatory: political commissar).",
        "origin": "PLA East China Military Region certificate for the family of a revolutionary martyr, Lie no. 107 (April 19, 1951)"
      },
      {
        "text": "Rao Shushi (1903–1975); see Wikipedia for a full biography.",
        "origin": "Chinese Wikipedia article on Rao Shushi",
        "originUrl": "https://zh.wikipedia.org/wiki/%E9%A5%B6%E6%BC%B1%E7%9F%B3"
      },
      {"text":"He headed the CCP’s East China Bureau from 1945; in 1954 he was removed from office and imprisoned in the Gao Gang–Rao Shushi affair.","origin":"Chinese Wikipedia, “饶漱石”","originUrl":"https://zh.wikipedia.org/wiki/%E9%A5%B6%E6%BC%B1%E7%9F%B3"}
    ],
    "externalLinks": [
      {
        "labelZh": "维基百科：饶漱石",
        "labelEn": "Wikipedia (ZH): Rao Shushi",
        "url": "https://zh.wikipedia.org/wiki/%E9%A5%B6%E6%BC%B1%E7%9F%B3",
        "kind": "wikipedia-zh"
      },
      {
        "labelZh": "英文维基百科：饶漱石",
        "labelEn": "Wikipedia (EN): Rao Shushi",
        "url": "https://en.wikipedia.org/wiki/Rao_Shushi",
        "kind": "wikipedia-en"
      }
    ]
  },
  {
    "slug": "zhang-yunyi",
    "nameZh": "张云逸",
    "nameEn": "Zhang Yunyi",
    "lifespanZh": "1892—1974",
    "lifespanEn": "1892–1974",
    "group": "martyr-certificate",
    "wikiStatus": "wiki",
    "roleInArchiveZh": "署名：副司令员",
    "roleInArchiveEn": "Signatory: deputy commander",
    "archiveMentions": [
      {
        "archiveId": "MDL-DOC-006",
        "slugKey": "1951-04-19-martyr-family-certificate",
        "noteZh": "署名：副司令员。",
        "noteEn": "Signatory: deputy commander."
      }
    ],
    "summaryZh": [
      {
        "text": "1951年4月19日马东林烈士家属证明书载其名（署名：副司令员）。",
        "origin": "《中国人民解放军华东军区革命烈士家属证明书》烈字第107号（1951年4月19日）"
      },
      {
        "text": "张云逸（1892—1974），生平详见维基百科。",
        "origin": "维基百科《张云逸》条目",
        "originUrl": "https://zh.wikipedia.org/wiki/%E5%BC%A0%E4%BA%91%E9%80%B8"
      },
      {"text":"1949年起兼任中共广西省委书记、广西省人民政府主席；1955年被授予大将军衔。","origin":"中文维基百科〈张云逸〉","originUrl":"https://zh.wikipedia.org/wiki/%E5%BC%A0%E4%BA%91%E9%80%B8"}
    ],
    "summaryEn": [
      {
        "text": "Named on the 1951 certificate for Ma Donglin’s family (signatory: deputy commander).",
        "origin": "PLA East China Military Region certificate for the family of a revolutionary martyr, Lie no. 107 (April 19, 1951)"
      },
      {
        "text": "Zhang Yunyi (1892–1974); see Wikipedia for a full biography.",
        "origin": "Chinese Wikipedia article on Zhang Yunyi",
        "originUrl": "https://zh.wikipedia.org/wiki/%E5%BC%A0%E4%BA%91%E9%80%B8"
      },
      {"text":"From 1949 he was also CCP secretary and government chairman of Guangxi; he was made a senior general (da jiang) in 1955.","origin":"Chinese Wikipedia, “张云逸”","originUrl":"https://zh.wikipedia.org/wiki/%E5%BC%A0%E4%BA%91%E9%80%B8"}
    ],
    "externalLinks": [
      {
        "labelZh": "维基百科：张云逸",
        "labelEn": "Wikipedia (ZH): Zhang Yunyi",
        "url": "https://zh.wikipedia.org/wiki/%E5%BC%A0%E4%BA%91%E9%80%B8",
        "kind": "wikipedia-zh"
      },
      {
        "labelZh": "英文维基百科：张云逸",
        "labelEn": "Wikipedia (EN): Zhang Yunyi",
        "url": "https://en.wikipedia.org/wiki/Zhang_Yunyi",
        "kind": "wikipedia-en"
      }
    ]
  },
  {
    "slug": "su-yu",
    "nameZh": "粟裕",
    "nameEn": "Su Yu",
    "lifespanZh": "1907—1984",
    "lifespanEn": "1907–1984",
    "group": "martyr-certificate",
    "wikiStatus": "wiki",
    "roleInArchiveZh": "署名：副司令员",
    "roleInArchiveEn": "Signatory: deputy commander",
    "archiveMentions": [
      {
        "archiveId": "MDL-DOC-006",
        "slugKey": "1951-04-19-martyr-family-certificate",
        "noteZh": "署名：副司令员。",
        "noteEn": "Signatory: deputy commander."
      }
    ],
    "summaryZh": [
      {
        "text": "1951年4月19日马东林烈士家属证明书载其名（署名：副司令员）。",
        "origin": "《中国人民解放军华东军区革命烈士家属证明书》烈字第107号（1951年4月19日）"
      },
      {
        "text": "粟裕（1907—1984），生平详见维基百科。",
        "origin": "维基百科《粟裕》条目",
        "originUrl": "https://zh.wikipedia.org/wiki/%E7%B2%9F%E8%A3%95"
      },
      {"text":"1955年被授予大将军衔，位列开国十大将首位。","origin":"中文维基百科〈粟裕〉","originUrl":"https://zh.wikipedia.org/wiki/%E7%B2%9F%E8%A3%95"}
    ],
    "summaryEn": [
      {
        "text": "Named on the 1951 certificate for Ma Donglin’s family (signatory: deputy commander).",
        "origin": "PLA East China Military Region certificate for the family of a revolutionary martyr, Lie no. 107 (April 19, 1951)"
      },
      {
        "text": "Su Yu (1907–1984); see Wikipedia for a full biography.",
        "origin": "Chinese Wikipedia article on Su Yu",
        "originUrl": "https://zh.wikipedia.org/wiki/%E7%B2%9F%E8%A3%95"
      },
      {"text":"In 1955 he was made a senior general (da jiang), ranked first of the ten.","origin":"Chinese Wikipedia, “粟裕”","originUrl":"https://zh.wikipedia.org/wiki/%E7%B2%9F%E8%A3%95"}
    ],
    "externalLinks": [
      {
        "labelZh": "维基百科：粟裕",
        "labelEn": "Wikipedia (ZH): Su Yu",
        "url": "https://zh.wikipedia.org/wiki/%E7%B2%9F%E8%A3%95",
        "kind": "wikipedia-zh"
      },
      {
        "labelZh": "英文维基百科：粟裕",
        "labelEn": "Wikipedia (EN): Su Yu",
        "url": "https://en.wikipedia.org/wiki/Su_Yu",
        "kind": "wikipedia-en"
      }
    ]
  },
  {
    "slug": "tan-zhenlin",
    "nameZh": "谭震林",
    "nameEn": "Tan Zhenlin",
    "lifespanZh": "1902—1983",
    "lifespanEn": "1902–1983",
    "group": "martyr-certificate",
    "wikiStatus": "wiki",
    "roleInArchiveZh": "署名：副政治委员",
    "roleInArchiveEn": "Signatory: deputy political commissar",
    "archiveMentions": [
      {
        "archiveId": "MDL-DOC-006",
        "slugKey": "1951-04-19-martyr-family-certificate",
        "noteZh": "署名：副政治委员。",
        "noteEn": "Signatory: deputy political commissar."
      }
    ],
    "summaryZh": [
      {
        "text": "1951年4月19日马东林烈士家属证明书载其名（署名：副政治委员）。",
        "origin": "《中国人民解放军华东军区革命烈士家属证明书》烈字第107号（1951年4月19日）"
      },
      {
        "text": "谭震林（1902—1983），生平详见维基百科。",
        "origin": "维基百科《谭震林》条目",
        "originUrl": "https://zh.wikipedia.org/wiki/%E8%B0%AD%E9%9C%87%E6%9E%97"
      },
      {"text":"1952年起任中共中央华东局第三书记、江苏省人民政府主席，后任国务院副总理。","origin":"中文维基百科〈谭震林〉","originUrl":"https://zh.wikipedia.org/wiki/%E8%B0%AD%E9%9C%87%E6%9E%97"}
    ],
    "summaryEn": [
      {
        "text": "Named on the 1951 certificate for Ma Donglin’s family (signatory: deputy political commissar).",
        "origin": "PLA East China Military Region certificate for the family of a revolutionary martyr, Lie no. 107 (April 19, 1951)"
      },
      {
        "text": "Tan Zhenlin (1902–1983); see Wikipedia for a full biography.",
        "origin": "Chinese Wikipedia article on Tan Zhenlin",
        "originUrl": "https://zh.wikipedia.org/wiki/%E8%B0%AD%E9%9C%87%E6%9E%97"
      },
      {"text":"From 1952 he was third secretary of the East China Bureau and chairman of the Jiangsu government, and he later became a vice premier.","origin":"Chinese Wikipedia, “谭震林”","originUrl":"https://zh.wikipedia.org/wiki/%E8%B0%AD%E9%9C%87%E6%9E%97"}
    ],
    "externalLinks": [
      {
        "labelZh": "维基百科：谭震林",
        "labelEn": "Wikipedia (ZH): Tan Zhenlin",
        "url": "https://zh.wikipedia.org/wiki/%E8%B0%AD%E9%9C%87%E6%9E%97",
        "kind": "wikipedia-zh"
      },
      {
        "labelZh": "英文维基百科：谭震林",
        "labelEn": "Wikipedia (EN): Tan Zhenlin",
        "url": "https://en.wikipedia.org/wiki/Tan_Zhenlin",
        "kind": "wikipedia-en"
      }
    ]
  },
  {
    "slug": "shu-tong",
    "nameZh": "舒同",
    "nameEn": "Shu Tong",
    "lifespanZh": "1905—1998",
    "lifespanEn": "1905–1998",
    "group": "martyr-certificate",
    "wikiStatus": "wiki",
    "roleInArchiveZh": "署名：政治部主任",
    "roleInArchiveEn": "Signatory: director of the political department",
    "archiveMentions": [
      {
        "archiveId": "MDL-DOC-006",
        "slugKey": "1951-04-19-martyr-family-certificate",
        "noteZh": "署名：政治部主任。",
        "noteEn": "Signatory: director of the political department."
      }
    ],
    "summaryZh": [
      {
        "text": "1951年4月19日马东林烈士家属证明书载其名（署名：政治部主任）。",
        "origin": "《中国人民解放军华东军区革命烈士家属证明书》烈字第107号（1951年4月19日）"
      },
      {
        "text": "舒同（1905—1998），生平详见维基百科。",
        "origin": "维基百科《舒同》条目",
        "originUrl": "https://zh.wikipedia.org/wiki/%E8%88%92%E5%90%8C"
      },
      {"text":"舒同是江西东乡人，也是书法家；1954年任中共山东省委第一书记。","origin":"中文维基百科〈舒同〉","originUrl":"https://zh.wikipedia.org/wiki/%E8%88%92%E5%90%8C"}
    ],
    "summaryEn": [
      {
        "text": "Named on the 1951 certificate for Ma Donglin’s family (signatory: director of the political department).",
        "origin": "PLA East China Military Region certificate for the family of a revolutionary martyr, Lie no. 107 (April 19, 1951)"
      },
      {
        "text": "Shu Tong (1905–1998); see Wikipedia for a full biography.",
        "origin": "Chinese Wikipedia article on Shu Tong",
        "originUrl": "https://zh.wikipedia.org/wiki/%E8%88%92%E5%90%8C"
      },
      {"text":"Shu Tong, from Dongxiang, Jiangxi, was also a calligrapher; in 1954 he became first secretary of the Shandong provincial party committee.","origin":"Chinese Wikipedia, “舒同”","originUrl":"https://zh.wikipedia.org/wiki/%E8%88%92%E5%90%8C"}
    ],
    "externalLinks": [
      {
        "labelZh": "维基百科：舒同",
        "labelEn": "Wikipedia (ZH): Shu Tong",
        "url": "https://zh.wikipedia.org/wiki/%E8%88%92%E5%90%8C",
        "kind": "wikipedia-zh"
      },
      {
        "labelZh": "英文维基百科：舒同",
        "labelEn": "Wikipedia (EN): Shu Tong",
        "url": "https://en.wikipedia.org/wiki/Shu_Tong",
        "kind": "wikipedia-en"
      }
    ]
  },
  {
    "slug": "tang-liang",
    "nameZh": "唐亮",
    "nameEn": "Tang Liang",
    lifespanZh: "1910—1986",
    lifespanEn: "1910–1986",
    "group": "martyr-certificate",
    "wikiStatus": 'wiki',
    "roleInArchiveZh": "署名：政治部副主任",
    "roleInArchiveEn": "Signatory: deputy director of the political department",
    "archiveMentions": [
      {
        "archiveId": "MDL-DOC-006",
        "slugKey": "1951-04-19-martyr-family-certificate",
        "noteZh": "署名：政治部副主任。",
        "noteEn": "Signatory: deputy director of the political department."
      }
    ],
    "summaryZh": [
      {
        "text": "1951年4月19日马东林烈士家属证明书载其名（署名：政治部副主任）。",
        "origin": "《中国人民解放军华东军区革命烈士家属证明书》烈字第107号（1951年4月19日）"
      },
      {
        "text": "本馆尚未核实到其独立传记条目。",
        "origin": "本馆编者说明"
      },
      {"text":"唐亮（1910—1986），湖南浏阳人，中华人民共和国成立后历任华东军区政治部副主任、主任。","origin":"中文维基百科〈唐亮〉","originUrl":"https://zh.wikipedia.org/wiki/%E5%94%90%E4%BA%AE"},
      {"text":"1955年被授予上将军衔，任南京军区政治委员。","origin":"中文维基百科〈唐亮〉","originUrl":"https://zh.wikipedia.org/wiki/%E5%94%90%E4%BA%AE"}
    ],
    "summaryEn": [
      {
        "text": "Named on the 1951 certificate for Ma Donglin’s family (signatory: deputy director of the political department).",
        "origin": "PLA East China Military Region certificate for the family of a revolutionary martyr, Lie no. 107 (April 19, 1951)"
      },
      {
        "text": "The archive has not yet verified a standalone biography entry.",
        "origin": "Archive editorial note"
      },
      {"text":"Tang Liang (1910–1986), from Liuyang, Hunan, served after 1949 as deputy director and then director of the East China Military Region’s political department.","origin":"Chinese Wikipedia, “唐亮”","originUrl":"https://zh.wikipedia.org/wiki/%E5%94%90%E4%BA%AE"},
      {"text":"He was made a colonel general (shang jiang) in 1955 and became political commissar of the Nanjing Military Region.","origin":"Chinese Wikipedia, “唐亮”","originUrl":"https://zh.wikipedia.org/wiki/%E5%94%90%E4%BA%AE"}
    ],
    "externalLinks": [
      {"labelZh":"维基百科：唐亮","labelEn":"Wikipedia (ZH): Tang Liang","url":"https://zh.wikipedia.org/wiki/%E5%94%90%E4%BA%AE","kind":"wikipedia-zh"},
      {"labelZh":"英文维基百科：Tang Liang","labelEn":"Wikipedia (EN): Tang Liang","url":"https://en.wikipedia.org/wiki/Tang_Liang","kind":"wikipedia-en"}
    ]
  },
  {
    "slug": "zhong-qiguang",
    "nameZh": "钟期光",
    "nameEn": "Zhong Qiguang",
    "lifespanZh": "1909—1991",
    "lifespanEn": "1909–1991",
    "group": "martyr-certificate",
    "wikiStatus": "wiki",
    "roleInArchiveZh": "署名：政治部副主任",
    "roleInArchiveEn": "Signatory: deputy director of the political department",
    "archiveMentions": [
      {
        "archiveId": "MDL-DOC-006",
        "slugKey": "1951-04-19-martyr-family-certificate",
        "noteZh": "署名：政治部副主任。",
        "noteEn": "Signatory: deputy director of the political department."
      }
    ],
    "summaryZh": [
      {
        "text": "1951年4月19日马东林烈士家属证明书载其名（署名：政治部副主任）。",
        "origin": "《中国人民解放军华东军区革命烈士家属证明书》烈字第107号（1951年4月19日）"
      },
      {
        "text": "钟期光（1909—1991），生平详见维基百科。",
        "origin": "维基百科《钟期光》条目",
        "originUrl": "https://zh.wikipedia.org/wiki/%E9%92%9F%E6%9C%9F%E5%85%89"
      },
      {"text":"钟期光是湖南平江人，1955年9月被授予上将军衔。","origin":"中文维基百科〈钟期光〉","originUrl":"https://zh.wikipedia.org/wiki/%E9%92%9F%E6%9C%9F%E5%85%89"}
    ],
    "summaryEn": [
      {
        "text": "Named on the 1951 certificate for Ma Donglin’s family (signatory: deputy director of the political department).",
        "origin": "PLA East China Military Region certificate for the family of a revolutionary martyr, Lie no. 107 (April 19, 1951)"
      },
      {
        "text": "Zhong Qiguang (1909–1991); see Wikipedia for a full biography.",
        "origin": "Chinese Wikipedia article on Zhong Qiguang",
        "originUrl": "https://zh.wikipedia.org/wiki/%E9%92%9F%E6%9C%9F%E5%85%89"
      },
      {"text":"Zhong Qiguang, from Pingjiang, Hunan, was made a colonel general (shang jiang) in September 1955.","origin":"Chinese Wikipedia, “钟期光”","originUrl":"https://zh.wikipedia.org/wiki/%E9%92%9F%E6%9C%9F%E5%85%89"}
    ],
    "externalLinks": [
      {
        "labelZh": "维基百科：钟期光",
        "labelEn": "Wikipedia (ZH): Zhong Qiguang",
        "url": "https://zh.wikipedia.org/wiki/%E9%92%9F%E6%9C%9F%E5%85%89",
        "kind": "wikipedia-zh"
      }
    ]
  },
  {
    "slug": "ma-ping",
    "nameZh": "马平",
    "nameEn": "Ma Ping",
    "group": "family-record",
    "wikiStatus": "archive-only",
    "roleInArchiveZh": "马东林孙女 · 家族资料整理者",
    "roleInArchiveEn": "Granddaughter of Ma Donglin · compiler of family material",
    "archiveMentions": [
      {
        "archiveId": "MDL-MEM-001",
        "slugKey": "family-memory-ma-ping",
        "noteZh": "马东林孙女 · 家族资料整理者。",
        "noteEn": "Granddaughter of Ma Donglin · compiler of family material."
      }
    ],
    "summaryZh": [
      {
        "text": "家族资料《我的爷爷马东林》或其所收展板记其名：马东林孙女 · 家族资料整理者。",
        "origin": "马平整理《我的爷爷马东林》（演示文稿，2026年1月25日定稿）"
      }
    ],
    "summaryEn": [
      {
        "text": "Named in the family compilation or a panel it reproduces: Granddaughter of Ma Donglin · compiler of family material.",
        "origin": "Ma Ping, “My Grandfather Ma Donglin” (slide deck, final version January 25, 2026)"
      }
    ],
    "externalLinks": []
  },
  {
    "slug": "ma-axing",
    "nameZh": "马阿兴",
    "nameEn": "Ma Axing",
    "group": "family-record",
    "wikiStatus": "archive-only",
    "roleInArchiveZh": "马东林的杭州亲戚、养亲",
    "roleInArchiveEn": "Hangzhou relative who adopted Ma Donglin",
    "archiveMentions": [
      {
        "archiveId": "MDL-MEM-001",
        "slugKey": "family-memory-ma-ping",
        "noteZh": "马东林的杭州亲戚、养亲。",
        "noteEn": "Hangzhou relative who adopted Ma Donglin."
      },
      {"archiveId":"MDL-LIT-001","slugKey":"huang-renke-lujun-jianyu","noteZh":"纪实文学《陆军监狱》记他是马东林的表伯，住杭州东山弄。","noteEn":"The documentary-literature book The Army Prison makes him Ma Donglin’s father’s elder cousin, of Dongshan Lane, Hangzhou."},
    ],
    "summaryZh": [
      {
        "text": "家族资料《我的爷爷马东林》或其所收展板记其名：马东林的杭州亲戚、养亲。",
        "origin": "马平整理《我的爷爷马东林》（演示文稿，2026年1月25日定稿）"
      },
      {"text":"纪实文学《陆军监狱》记他是马东林的表伯，住杭州东山弄。","origin":"黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第96–97页（MDL-LIT-001）"},
    ],
    "summaryEn": [
      {
        "text": "Named in the family compilation or a panel it reproduces: Hangzhou relative who adopted Ma Donglin.",
        "origin": "Ma Ping, “My Grandfather Ma Donglin” (slide deck, final version January 25, 2026)"
      },
      {"text":"The documentary-literature book The Army Prison makes him Ma Donglin’s father’s elder cousin, of Dongshan Lane, Hangzhou.","origin":"Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, pp. 96–97 (MDL-LIT-001)"},
    ],
    "externalLinks": []
  },
  {
    "slug": "li-xianming",
    "nameZh": "郦咸明",
    "nameEn": "Li Xianming",
    "group": "family-record",
    "wikiStatus": 'reference',
    "roleInArchiveZh": "马东林入党介绍人之一",
    "roleInArchiveEn": "One of Ma Donglin’s two Party sponsors",
    "archiveMentions": [
      {
        "archiveId": "MDL-MEM-001",
        "slugKey": "family-memory-ma-ping",
        "noteZh": "马东林入党介绍人之一。",
        "noteEn": "One of Ma Donglin’s two Party sponsors."
      }
    ],
    "summaryZh": [
      {
        "text": "家族资料《我的爷爷马东林》或其所收展板记其名：马东林入党介绍人之一。",
        "origin": "马平整理《我的爷爷马东林》（演示文稿，2026年1月25日定稿）"
      },
      {"text":"中国军网刊载的马东林传略记载，马东林1926年由卓兰芳、郦咸明二人介绍入党。","origin":"张守刚《马东林：“人囚西湖，卧薪尝胆”》，中国军网英烈纪念堂","originUrl":"http://www.81.cn/yljnt_208627/ylml/M_208642/16296654.html"}
    ],
    "summaryEn": [
      {
        "text": "Named in the family compilation or a panel it reproduces: One of Ma Donglin’s two Party sponsors.",
        "origin": "Ma Ping, “My Grandfather Ma Donglin” (slide deck, final version January 25, 2026)"
      },
      {"text":"A biography of Ma Donglin on the PLA’s China Military Online says he joined the Party in 1926 on the sponsorship of Zhuo Lanfang and Li Xianming.","origin":"Zhang Shougang, biography of Ma Donglin, China Military Online (81.cn) martyrs’ memorial","originUrl":"http://www.81.cn/yljnt_208627/ylml/M_208642/16296654.html"}
    ],
    "externalLinks": [
      {"labelZh":"中国军网：马东林传略","labelEn":"China Military Online: biography of Ma Donglin","url":"http://www.81.cn/yljnt_208627/ylml/M_208642/16296654.html","kind":"reference"}
    ]
  },
  {
    "slug": "ma-guohua",
    "nameZh": "马国华",
    "nameEn": "Ma Guohua",
    "group": "family-record",
    "wikiStatus": 'reference',
    "roleInArchiveZh": "鸭兰村党支部书记、西镇区委书记",
    "roleInArchiveEn": "Secretary of the Yalan village branch and Xizhen district committee",
    "archiveMentions": [
      {
        "archiveId": "MDL-MEM-001",
        "slugKey": "family-memory-ma-ping",
        "noteZh": "鸭兰村党支部书记、西镇区委书记。",
        "noteEn": "Secretary of the Yalan village branch and Xizhen district committee."
      }
    ],
    "summaryZh": [
      {
        "text": "家族资料《我的爷爷马东林》或其所收展板记其名：鸭兰村党支部书记、西镇区委书记。",
        "origin": "马平整理《我的爷爷马东林》（演示文稿，2026年1月25日定稿）"
      },
      {"text":"临平区政府网站称，马国华曾是马东林培养教育的对象，后任中共鸭兰村支部第一任书记。","origin":"《藕花深处·最临平丨临平第一个农村党支部》，杭州市临平区政府网站，2025年3月12日","originUrl":"https://www.linping.gov.cn/art/2025/3/12/art_1229751085_38788.html"}
    ],
    "summaryEn": [
      {
        "text": "Named in the family compilation or a panel it reproduces: Secretary of the Yalan village branch and Xizhen district committee.",
        "origin": "Ma Ping, “My Grandfather Ma Donglin” (slide deck, final version January 25, 2026)"
      },
      {"text":"The Linping District government says Ma Donglin had trained and educated Ma Guohua, who became the first secretary of the Yalan village branch.","origin":"“Linping’s first rural Party branch”, Linping District Government, Hangzhou, March 12, 2025","originUrl":"https://www.linping.gov.cn/art/2025/3/12/art_1229751085_38788.html"}
    ],
    "externalLinks": [
      {"labelZh":"临平区政府：临平第一个农村党支部","labelEn":"Linping District: the first rural Party branch","url":"https://www.linping.gov.cn/art/2025/3/12/art_1229751085_38788.html","kind":"reference"}
    ]
  },
  {
    "slug": "lin-qingzeng",
    "nameZh": "林庆增",
    "nameEn": "Lin Qingzeng",
    "group": "family-record",
    "wikiStatus": "archive-only",
    "roleInArchiveZh": "马国华入党介绍人之一",
    "roleInArchiveEn": "Co-sponsor of Ma Guohua’s Party entry",
    "archiveMentions": [
      {
        "archiveId": "MDL-MEM-001",
        "slugKey": "family-memory-ma-ping",
        "noteZh": "马国华入党介绍人之一。",
        "noteEn": "Co-sponsor of Ma Guohua’s Party entry."
      }
    ],
    "summaryZh": [
      {
        "text": "家族资料《我的爷爷马东林》或其所收展板记其名：马国华入党介绍人之一。",
        "origin": "马平整理《我的爷爷马东林》（演示文稿，2026年1月25日定稿）"
      }
    ],
    "summaryEn": [
      {
        "text": "Named in the family compilation or a panel it reproduces: Co-sponsor of Ma Guohua’s Party entry.",
        "origin": "Ma Ping, “My Grandfather Ma Donglin” (slide deck, final version January 25, 2026)"
      }
    ],
    "externalLinks": []
  },
  {
    "slug": "ma-jiucheng",
    "nameZh": "马九成",
    "nameEn": "Ma Jiucheng",
    "group": "family-record",
    "wikiStatus": 'reference',
    "roleInArchiveZh": "鸭兰村党员，支部成立会议在其家召开",
    "roleInArchiveEn": "Yalan villager in whose home the branch was founded",
    "archiveMentions": [
      {
        "archiveId": "MDL-MEM-001",
        "slugKey": "family-memory-ma-ping",
        "noteZh": "鸭兰村党员，支部成立会议在其家召开。",
        "noteEn": "Yalan villager in whose home the branch was founded."
      }
    ],
    "summaryZh": [
      {
        "text": "家族资料《我的爷爷马东林》或其所收展板记其名：鸭兰村党员，支部成立会议在其家召开。",
        "origin": "马平整理《我的爷爷马东林》（演示文稿，2026年1月25日定稿）"
      },
      {"text":"临平区政府网站记载，马九成是中共鸭兰村支部副书记。","origin":"《藕花深处·最临平丨临平第一个农村党支部》，杭州市临平区政府网站，2025年3月12日","originUrl":"https://www.linping.gov.cn/art/2025/3/12/art_1229751085_38788.html"}
    ],
    "summaryEn": [
      {
        "text": "Named in the family compilation or a panel it reproduces: Yalan villager in whose home the branch was founded.",
        "origin": "Ma Ping, “My Grandfather Ma Donglin” (slide deck, final version January 25, 2026)"
      },
      {"text":"The Linping District government records Ma Jiucheng as deputy secretary of the Yalan village Party branch.","origin":"“Linping’s first rural Party branch”, Linping District Government, Hangzhou, March 12, 2025","originUrl":"https://www.linping.gov.cn/art/2025/3/12/art_1229751085_38788.html"}
    ],
    "externalLinks": [
      {"labelZh":"临平区政府：临平第一个农村党支部","labelEn":"Linping District: the first rural Party branch","url":"https://www.linping.gov.cn/art/2025/3/12/art_1229751085_38788.html","kind":"reference"}
    ]
  },
  {
    "slug": "wang-jiamo",
    "nameZh": "王家谟",
    "nameEn": "Wang Jiamo",
    lifespanZh: "1906—1927",
    lifespanEn: "1906–1927",
    "group": "family-record",
    "wikiStatus": 'wiki',
    "roleInArchiveZh": "中共浙江省委组织部主任（又名王小曼）",
    "roleInArchiveEn": "Head of organization of the CCP Zhejiang committee (also Wang Xiaoman)",
    "archiveMentions": [
      {
        "archiveId": "MDL-MEM-001",
        "slugKey": "family-memory-ma-ping",
        "noteZh": "中共浙江省委组织部主任（又名王小曼）。",
        "noteEn": "Head of organization of the CCP Zhejiang committee (also Wang Xiaoman)."
      }
    ],
    "summaryZh": [
      {
        "text": "家族资料《我的爷爷马东林》或其所收展板记其名：中共浙江省委组织部主任（又名王小曼）。",
        "origin": "马平整理《我的爷爷马东林》（演示文稿，2026年1月25日定稿）"
      },
      {"text":"王家谟，浙江象山人，1906年12月生，1925年加入中国共产党，曾任宁波地委书记，1927年7月调任省委组织部主任，8月一度代理省委书记。","origin":"维基百科中文版“王家谟”条","originUrl":"https://zh.wikipedia.org/wiki/%E7%8E%8B%E5%AE%B6%E8%B0%9F"},
      {"text":"1927年11月他赴温州时被捕，11月18日遇害。","origin":"维基百科中文版“王家谟”条","originUrl":"https://zh.wikipedia.org/wiki/%E7%8E%8B%E5%AE%B6%E8%B0%9F"}
    ],
    "summaryEn": [
      {
        "text": "Named in the family compilation or a panel it reproduces: Head of organization of the CCP Zhejiang committee (also Wang Xiaoman).",
        "origin": "Ma Ping, “My Grandfather Ma Donglin” (slide deck, final version January 25, 2026)"
      },
      {"text":"Born in Xiangshan, Zhejiang, in December 1906, Wang joined the CCP in 1925, headed the Ningbo committee, became provincial organization head in July 1927 and briefly acted as provincial secretary that August.","origin":"Chinese Wikipedia, “Wang Jiamo”","originUrl":"https://zh.wikipedia.org/wiki/%E7%8E%8B%E5%AE%B6%E8%B0%9F"},
      {"text":"He was arrested in Wenzhou in November 1927 and killed there on November 18.","origin":"Chinese Wikipedia, “Wang Jiamo”","originUrl":"https://zh.wikipedia.org/wiki/%E7%8E%8B%E5%AE%B6%E8%B0%9F"}
    ],
    "externalLinks": [
      {"labelZh":"维基百科：王家谟","labelEn":"Wikipedia (ZH): Wang Jiamo","url":"https://zh.wikipedia.org/wiki/%E7%8E%8B%E5%AE%B6%E8%B0%9F","kind":"wikipedia-zh"}
    ],
    "aliasesZh": "王小曼",
    "aliasesEn": "Wang Xiaoman"
  },
  {
    "slug": "zhao-gang",
    "nameZh": "赵刚",
    "nameEn": "Zhao Gang",
    lifespanZh: "1887—1930",
    lifespanEn: "1887–1930",
    "group": "family-record",
    "wikiStatus": 'reference',
    "roleInArchiveZh": "中共杭县县委书记（1927年9月）",
    "roleInArchiveEn": "Secretary of the CCP Hang County Committee (September 1927)",
    "archiveMentions": [
      {
        "archiveId": "MDL-MEM-001",
        "slugKey": "family-memory-ma-ping",
        "noteZh": "中共杭县县委书记（1927年9月）。",
        "noteEn": "Secretary of the CCP Hang County Committee (September 1927)."
      }
    ],
    "summaryZh": [
      {
        "text": "家族资料《我的爷爷马东林》或其所收展板记其名：中共杭县县委书记（1927年9月）。",
        "origin": "马平整理《我的爷爷马东林》（演示文稿，2026年1月25日定稿）"
      },
      {"text":"赵刚（1887—1930），原名廷爱，浙江文成人。","origin":"《丰碑——中国共产党在浙江百年百名英烈：赵刚》，浙江党史和文献网","originUrl":"https://www.zjds.org.cn/dsdm/38025.jhtml"},
      {"text":"1927年11月省委遭大破坏后，重建的中共杭县县委由沈资田任书记，赵刚改任委员；他于1930年8月27日牺牲。","origin":"《丰碑——中国共产党在浙江百年百名英烈：赵刚》，浙江党史和文献网","originUrl":"https://www.zjds.org.cn/dsdm/38025.jhtml"}
    ],
    "summaryEn": [
      {
        "text": "Named in the family compilation or a panel it reproduces: Secretary of the CCP Hang County Committee (September 1927).",
        "origin": "Ma Ping, “My Grandfather Ma Donglin” (slide deck, final version January 25, 2026)"
      },
      {"text":"Zhao Gang (1887–1930), originally named Ting’ai, was from Wencheng, Zhejiang.","origin":"“Zhao Gang”, 100 Heroes of the CCP in Zhejiang, Zhejiang Party History and Literature website","originUrl":"https://www.zjds.org.cn/dsdm/38025.jhtml"},
      {"text":"After the provincial committee was badly damaged in November 1927, Shen Zitian headed the rebuilt Hang County committee and Zhao served as a member; he was killed on August 27, 1930.","origin":"“Zhao Gang”, 100 Heroes of the CCP in Zhejiang, Zhejiang Party History and Literature website","originUrl":"https://www.zjds.org.cn/dsdm/38025.jhtml"}
    ],
    "externalLinks": [
      {"labelZh":"浙江党史和文献网：赵刚","labelEn":"Zhejiang Party History: Zhao Gang","url":"https://www.zjds.org.cn/dsdm/38025.jhtml","kind":"reference"}
    ]
  },
  {
    "slug": "cao-sumin",
    "nameZh": "曹素民",
    "nameEn": "Cao Sumin",
    "group": "family-record",
    "wikiStatus": "archive-only",
    "roleInArchiveZh": "中共杭县县委书记（1928年4月）",
    "roleInArchiveEn": "Secretary of the CCP Hang County Committee (April 1928)",
    "archiveMentions": [
      {
        "archiveId": "MDL-MEM-001",
        "slugKey": "family-memory-ma-ping",
        "noteZh": "中共杭县县委书记（1928年4月）。",
        "noteEn": "Secretary of the CCP Hang County Committee (April 1928)."
      }
    ],
    "summaryZh": [
      {
        "text": "家族资料《我的爷爷马东林》或其所收展板记其名：中共杭县县委书记（1928年4月）。",
        "origin": "马平整理《我的爷爷马东林》（演示文稿，2026年1月25日定稿）"
      }
    ],
    "summaryEn": [
      {
        "text": "Named in the family compilation or a panel it reproduces: Secretary of the CCP Hang County Committee (April 1928).",
        "origin": "Ma Ping, “My Grandfather Ma Donglin” (slide deck, final version January 25, 2026)"
      }
    ],
    "externalLinks": []
  },
  {
    "slug": "long-dadao",
    "nameZh": "龙大道",
    "nameEn": "Long Dadao",
    lifespanZh: "1901—1931",
    lifespanEn: "1901–1931",
    "group": "family-record",
    "wikiStatus": 'wiki',
    "roleInArchiveZh": "中共浙江省委领导人",
    "roleInArchiveEn": "CCP Zhejiang committee leader",
    "archiveMentions": [
      {
        "archiveId": "MDL-MEM-001",
        "slugKey": "family-memory-ma-ping",
        "noteZh": "中共浙江省委领导人。",
        "noteEn": "CCP Zhejiang committee leader."
      }
    ],
    "summaryZh": [
      {
        "text": "家族资料《我的爷爷马东林》或其所收展板记其名：中共浙江省委领导人。",
        "origin": "马平整理《我的爷爷马东林》（演示文稿，2026年1月25日定稿）"
      },
      {"text":"龙大道，贵州锦屏人，1901年生；1928年4月到宁波任浙江省委工人部部长，5月任省委常委、代理书记，12月调回上海。","origin":"维基百科中文版“龙大道”条","originUrl":"https://zh.wikipedia.org/wiki/%E9%BE%99%E5%A4%A7%E9%81%93"},
      {"text":"他1931年1月17日在上海被捕，2月7日与林育南等人在龙华就义。","origin":"维基百科中文版“龙大道”条","originUrl":"https://zh.wikipedia.org/wiki/%E9%BE%99%E5%A4%A7%E9%81%93"}
    ],
    "summaryEn": [
      {
        "text": "Named in the family compilation or a panel it reproduces: CCP Zhejiang committee leader.",
        "origin": "Ma Ping, “My Grandfather Ma Donglin” (slide deck, final version January 25, 2026)"
      },
      {"text":"Born in 1901 in Jinping, Guizhou, Long became head of the Zhejiang committee’s workers’ department at Ningbo in April 1928, standing committee member and acting secretary in May, and was recalled to Shanghai in December.","origin":"Chinese Wikipedia, “Long Dadao”","originUrl":"https://zh.wikipedia.org/wiki/%E9%BE%99%E5%A4%A7%E9%81%93"},
      {"text":"Arrested on January 17, 1931, he was executed at Longhua, Shanghai, with Lin Yunan and others on February 7.","origin":"Chinese Wikipedia, “Long Dadao”","originUrl":"https://zh.wikipedia.org/wiki/%E9%BE%99%E5%A4%A7%E9%81%93"}
    ],
    "externalLinks": [
      {"labelZh":"维基百科：龙大道","labelEn":"Wikipedia (ZH): Long Dadao","url":"https://zh.wikipedia.org/wiki/%E9%BE%99%E5%A4%A7%E9%81%93","kind":"wikipedia-zh"}
    ]
  },
  {
    "slug": "zheng-qiulin",
    "nameZh": "郑秋林",
    "nameEn": "Zheng Qiulin",
    "group": "family-record",
    "wikiStatus": "archive-only",
    "roleInArchiveZh": "西镇区农民协会主任",
    "roleInArchiveEn": "Chair of the Xizhen district peasant association",
    "archiveMentions": [
      {
        "archiveId": "MDL-MEM-001",
        "slugKey": "family-memory-ma-ping",
        "noteZh": "西镇区农民协会主任。",
        "noteEn": "Chair of the Xizhen district peasant association."
      }
    ],
    "summaryZh": [
      {
        "text": "家族资料《我的爷爷马东林》或其所收展板记其名：西镇区农民协会主任。",
        "origin": "马平整理《我的爷爷马东林》（演示文稿，2026年1月25日定稿）"
      }
    ],
    "summaryEn": [
      {
        "text": "Named in the family compilation or a panel it reproduces: Chair of the Xizhen district peasant association.",
        "origin": "Ma Ping, “My Grandfather Ma Donglin” (slide deck, final version January 25, 2026)"
      }
    ],
    "externalLinks": []
  },
  {
    "slug": "ding-yangmei",
    "nameZh": "丁扬美",
    "nameEn": "Ding Yangmei",
    "group": "family-record",
    "wikiStatus": "archive-only",
    "roleInArchiveZh": "西镇区农民协会委员",
    "roleInArchiveEn": "Member, Xizhen district peasant association",
    "archiveMentions": [
      {
        "archiveId": "MDL-MEM-001",
        "slugKey": "family-memory-ma-ping",
        "noteZh": "西镇区农民协会委员。",
        "noteEn": "Member, Xizhen district peasant association."
      }
    ],
    "summaryZh": [
      {
        "text": "家族资料《我的爷爷马东林》或其所收展板记其名：西镇区农民协会委员。",
        "origin": "马平整理《我的爷爷马东林》（演示文稿，2026年1月25日定稿）"
      }
    ],
    "summaryEn": [
      {
        "text": "Named in the family compilation or a panel it reproduces: Member, Xizhen district peasant association.",
        "origin": "Ma Ping, “My Grandfather Ma Donglin” (slide deck, final version January 25, 2026)"
      }
    ],
    "externalLinks": []
  },
  {
    "slug": "shen-baoyu",
    "nameZh": "沈宝玉",
    "nameEn": "Shen Baoyu",
    "group": "family-record",
    "wikiStatus": "archive-only",
    "roleInArchiveZh": "西镇区农民协会委员",
    "roleInArchiveEn": "Member, Xizhen district peasant association",
    "archiveMentions": [
      {
        "archiveId": "MDL-MEM-001",
        "slugKey": "family-memory-ma-ping",
        "noteZh": "西镇区农民协会委员。",
        "noteEn": "Member, Xizhen district peasant association."
      }
    ],
    "summaryZh": [
      {
        "text": "家族资料《我的爷爷马东林》或其所收展板记其名：西镇区农民协会委员。",
        "origin": "马平整理《我的爷爷马东林》（演示文稿，2026年1月25日定稿）"
      }
    ],
    "summaryEn": [
      {
        "text": "Named in the family compilation or a panel it reproduces: Member, Xizhen district peasant association.",
        "origin": "Ma Ping, “My Grandfather Ma Donglin” (slide deck, final version January 25, 2026)"
      }
    ],
    "externalLinks": []
  },
  {
    "slug": "bu-tukang",
    "nameZh": "卜土康",
    "nameEn": "Bu Tukang",
    "group": "family-record",
    "wikiStatus": "archive-only",
    "roleInArchiveZh": "西镇区农民协会委员",
    "roleInArchiveEn": "Member, Xizhen district peasant association",
    "archiveMentions": [
      {
        "archiveId": "MDL-MEM-001",
        "slugKey": "family-memory-ma-ping",
        "noteZh": "西镇区农民协会委员。",
        "noteEn": "Member, Xizhen district peasant association."
      }
    ],
    "summaryZh": [
      {
        "text": "家族资料《我的爷爷马东林》或其所收展板记其名：西镇区农民协会委员。",
        "origin": "马平整理《我的爷爷马东林》（演示文稿，2026年1月25日定稿）"
      }
    ],
    "summaryEn": [
      {
        "text": "Named in the family compilation or a panel it reproduces: Member, Xizhen district peasant association.",
        "origin": "Ma Ping, “My Grandfather Ma Donglin” (slide deck, final version January 25, 2026)"
      }
    ],
    "externalLinks": []
  },
  {
    "slug": "qian-duhan",
    "nameZh": "钱独罕",
    "nameEn": "Qian Duhan",
    lifespanZh: "1901—1928",
    lifespanEn: "1901–1928",
    "group": "family-record",
    "wikiStatus": 'reference',
    "roleInArchiveZh": "曾任桐乡县长、中共杭县县委军事负责人（家族演讲稿记述）",
    "roleInArchiveEn": "County head of Tongxiang and later military officer of the CCP Hang County Committee (per the family speech)",
    "archiveMentions": [
      {"archiveId":"MDL-DOC-008","slugKey":"1928-02-10-shibao-execution-report","noteZh":"《时报》所载布告称马东林曾容留其在家，并记其当时已被枪决。","noteEn":"The notice in Shibao says Ma Donglin sheltered Qian at home and that Qian had already been shot."},
      {"archiveId":"MDL-DOC-009","slugKey":"1928-01-27-shibao-arrest-report","noteZh":"同版所录布告称其为杭县执行委员，1月20日被处决。","noteEn":"A notice on the same page calls Qian a Hang County executive committee member, executed on January 20."},
      {"archiveId":"MDL-DOC-010","slugKey":"1928-02-10-shenbao-execution-report","noteZh":"所录布告称马东林曾容留其在家。","noteEn":"The notice says Ma Donglin sheltered Qian at home."},
      {
        "archiveId": "MDL-MEM-001",
        "slugKey": "family-memory-ma-ping",
        "noteZh": "曾任桐乡县长、中共杭县县委军事负责人（家族演讲稿记述）。",
        "noteEn": "County head of Tongxiang and later military officer of the CCP Hang County Committee (per the family speech)."
      },
      {"archiveId":"MDL-LIT-001","slugKey":"huang-renke-lujun-jianyu","noteZh":"纪实文学《陆军监狱》记他任桐乡县长时放走马东林，1928年1月20日死于陆军监狱。","noteEn":"The documentary-literature book The Army Prison says he freed Ma while county head of Tongxiang and died in the Army Prison on January 20, 1928."},
    ],
    "summaryZh": [
      {
        "text": "马平演讲稿记其名：曾任桐乡县长、中共杭县县委军事负责人（家族演讲稿记述）。",
        "origin": "马平《我的爷爷马东林》演讲稿（文末署2026年1月23日）"
      },
      {"text":"纪实文学《陆军监狱》记他任桐乡县长时放走马东林，1928年1月20日死于陆军监狱。","origin":"黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第103–104页（MDL-LIT-001）"},
      {"text":"钱独罕（1901—1928），金华金东人，1927年加入中国共产党，曾任中共杭州县委委员、湖州县委负责人等职。","origin":"《夜读党史240丨遥祭金华英烈（二）》，浙江在线金华频道，2020年4月","originUrl":"https://jinhua.zjol.com.cn/ydds/202004/t20200406_11853035.shtml"},
      {"text":"1927年12月10日他在杭州被捕，次年1月20日牺牲于浙江陆军监狱。","origin":"《夜读党史240丨遥祭金华英烈（二）》，浙江在线金华频道，2020年4月","originUrl":"https://jinhua.zjol.com.cn/ydds/202004/t20200406_11853035.shtml"},
    ],
    "summaryEn": [
      {
        "text": "Named in Ma Ping’s speech: County head of Tongxiang and later military officer of the CCP Hang County Committee (per the family speech).",
        "origin": "Ma Ping, “My Grandfather Ma Donglin,” speech text (dated January 23, 2026)"
      },
      {"text":"The documentary-literature book The Army Prison says he freed Ma while county head of Tongxiang and died in the Army Prison on January 20, 1928.","origin":"Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, pp. 103–104 (MDL-LIT-001)"},
      {"text":"Qian Duhan (1901–1928), from Jindong, Jinhua, joined the CCP in 1927 and served on the Hang County committee and as a leader of the Huzhou county committee.","origin":"“Remembering Jinhua’s martyrs (2)”, Zhejiang Online, Jinhua channel, April 2020","originUrl":"https://jinhua.zjol.com.cn/ydds/202004/t20200406_11853035.shtml"},
      {"text":"Arrested in Hangzhou on December 10, 1927, he died in the Zhejiang Army Prison on January 20, 1928.","origin":"“Remembering Jinhua’s martyrs (2)”, Zhejiang Online, Jinhua channel, April 2020","originUrl":"https://jinhua.zjol.com.cn/ydds/202004/t20200406_11853035.shtml"},
    ],
    "externalLinks": [
      {"labelZh":"浙江在线：金华英烈钱独罕","labelEn":"Zhejiang Online: Jinhua martyr Qian Duhan","url":"https://jinhua.zjol.com.cn/ydds/202004/t20200406_11853035.shtml","kind":"reference"}
    ]
  },
  {
    "slug": "shi-xuezhang",
    "nameZh": "史学章",
    "nameEn": "Shi Xuezhang",
    "group": "family-record",
    "wikiStatus": 'archive-only',
    "roleInArchiveZh": "《时报》所载布告提及的共产党案当事人",
    "roleInArchiveEn": "Party to a Communist case named in the notice printed by Shibao",
    "archiveMentions": [
      {"archiveId":"MDL-DOC-008","slugKey":"1928-02-10-shibao-execution-report","noteZh":"布告称其已被枪决，并在其案内搜出涉及马东林的证据。","noteEn":"The notice says Shi had been shot and that evidence concerning Ma Donglin was seized in the case."},
      {"archiveId":"MDL-DOC-009","slugKey":"1928-01-27-shibao-arrest-report","noteZh":"同版所录布告称其为杭县常务委员，1月20日被处决。","noteEn":"A notice on the same page calls Shi a Hang County standing committee member, executed on January 20."},
      {"archiveId":"MDL-DOC-010","slugKey":"1928-02-10-shenbao-execution-report","noteZh":"布告称在史学章等案内搜出涉及马东林的证据。","noteEn":"The notice says evidence concerning Ma Donglin was seized in the case of Shi and others."},
      {"archiveId":"MDL-MEM-001","slugKey":"family-memory-ma-ping","noteZh":"马平演讲稿引《时报》时提及。","noteEn":"Named where Ma Ping’s speech quotes Shibao."}
    ],
    "summaryZh": [
      {"text":"《时报》1928年2月10日所载特种刑庭布告称，沈似莲曾与史学章共同工作，史学章当时已被枪决。","origin":"《时报》1928年2月10日第一张第二版〈浙省鎗决共党五名〉（MDL-DOC-008）"},
      {"text":"布告又称，在史学章案内搜出的证据中，马东林被列为在杭暴动的重要分子。","origin":"《时报》1928年2月10日第一张第二版〈浙省鎗决共党五名〉（MDL-DOC-008）"},
      {"text":"《时报》1928年1月27日所录特种刑庭布告称，史学章任杭县常务委员，1月20日在陆军监狱被处决；这是国民党当局的说法。","origin":"《时报》1928年1月27日第一张第二版〈浙省鎗决共党七名续志〉（与 MDL-DOC-009 同版）"},
      {"text":"其生平本馆尚未查到其他资料。","origin":"本馆编者说明"}
    ],
    "summaryEn": [
      {"text":"The Special Criminal Court’s notice printed in Shibao on February 10, 1928 says that Shen Silian had worked with Shi Xuezhang, who had by then been shot.","origin":"Shibao, Feb. 10, 1928, Sheet 1, p. 2, “Five Communists Shot in Zhejiang” (MDL-DOC-008)"},
      {"text":"It also says that evidence seized in Shi’s case named Ma Donglin as an important figure in a planned Hangzhou uprising.","origin":"Shibao, Feb. 10, 1928, Sheet 1, p. 2, “Five Communists Shot in Zhejiang” (MDL-DOC-008)"},
      {"text":"A Special Criminal Court notice printed in Shibao on January 27, 1928 calls Shi a standing committee member for Hang County, executed at the Army Prison on January 20; this is the Kuomintang authorities’ account.","origin":"Shibao, Jan. 27, 1928, Sheet 1, p. 2, follow-up on the seven Communists shot in Zhejiang (same page as MDL-DOC-009)"},
      {"text":"The archive has found nothing else on Shi’s life.","origin":"Archive editorial note"}
    ],
    "externalLinks": []
  },
  {
    "slug": "bei-jiefu",
    "nameZh": "贝介夫",
    "nameEn": "Bei Jiefu",
    lifespanZh: "1903—1927",
    lifespanEn: "1903–1927",
    "group": "family-record",
    "wikiStatus": 'reference',
    "roleInArchiveZh": "“红色恐怖团”组织者",
    "roleInArchiveEn": "Organizer of the “Red Terror Corps”",
    "archiveMentions": [
      {
        "archiveId": "MDL-MEM-001",
        "slugKey": "family-memory-ma-ping",
        "noteZh": "“红色恐怖团”组织者。",
        "noteEn": "Organizer of the “Red Terror Corps”."
      },
      {"archiveId":"MDL-LIT-001","slugKey":"huang-renke-lujun-jianyu","noteZh":"纪实文学《陆军监狱》记他组织“红色恐怖团”，交给马东林组建“打狗队”的任务。","noteEn":"The documentary-literature book The Army Prison says he organized the “Red Terror Corps” and charged Ma with forming an armed squad."},
    ],
    "summaryZh": [
      {
        "text": "马平演讲稿记其名：“红色恐怖团”组织者。",
        "origin": "马平《我的爷爷马东林》演讲稿（文末署2026年1月23日）"
      },
      {"text":"纪实文学《陆军监狱》记他组织“红色恐怖团”，交给马东林组建“打狗队”的任务。","origin":"黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第97页（MDL-LIT-001）"},
      {"text":"贝介夫（1903—1927），浙江余姚人，黄埔军校第四期学员，1927年9月任浙江省委常委兼军事部主任、中共杭州县委书记。","origin":"《丰碑——中国共产党在浙江百年百名英烈：贝介夫》，浙江党史和文献网","originUrl":"https://www.zjds.org.cn/dsdm/37717.jhtml"},
      {"text":"他1927年11月6日因叛徒出卖在杭州被捕，12月18日被枪杀。","origin":"《丰碑——中国共产党在浙江百年百名英烈：贝介夫》，浙江党史和文献网","originUrl":"https://www.zjds.org.cn/dsdm/37717.jhtml"},
    ],
    "summaryEn": [
      {
        "text": "Named in Ma Ping’s speech: Organizer of the “Red Terror Corps”.",
        "origin": "Ma Ping, “My Grandfather Ma Donglin,” speech text (dated January 23, 2026)"
      },
      {"text":"The documentary-literature book The Army Prison says he organized the “Red Terror Corps” and charged Ma with forming an armed squad.","origin":"Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 97 (MDL-LIT-001)"},
      {"text":"Bei Jiefu (1903–1927), born in Yuyao, trained in the fourth class at Whampoa and in September 1927 became a provincial standing committee member, head of its military department and secretary of the Hang County committee.","origin":"“Bei Jiefu”, 100 Heroes of the CCP in Zhejiang, Zhejiang Party History and Literature website","originUrl":"https://www.zjds.org.cn/dsdm/37717.jhtml"},
      {"text":"Betrayed and arrested in Hangzhou on November 6, 1927, he was shot on December 18.","origin":"“Bei Jiefu”, 100 Heroes of the CCP in Zhejiang, Zhejiang Party History and Literature website","originUrl":"https://www.zjds.org.cn/dsdm/37717.jhtml"},
    ],
    "externalLinks": [
      {"labelZh":"浙江党史和文献网：贝介夫","labelEn":"Zhejiang Party History: Bei Jiefu","url":"https://www.zjds.org.cn/dsdm/37717.jhtml","kind":"reference"}
    ]
  },
  {
    "slug": "shen-leshan",
    "nameZh": "沈乐山",
    "nameEn": "Shen Leshan",
    lifespanZh: "1900—1928",
    lifespanEn: "1900–1928",
    "group": "family-record",
    "wikiStatus": 'reference',
    "roleInArchiveZh": "《布尔什维克》悼文所列浙江死难者",
    "roleInArchiveEn": "Named among the Zhejiang dead mourned in Bolshevik",
    "archiveMentions": [
      {
        "archiveId": "MDL-MEM-001",
        "slugKey": "family-memory-ma-ping",
        "noteZh": "《布尔什维克》悼文所列浙江死难者。",
        "noteEn": "Named among the Zhejiang dead mourned in Bolshevik."
      }
    ],
    "summaryZh": [
      {
        "text": "马平演讲稿记其名：《布尔什维克》悼文所列浙江死难者。",
        "origin": "马平《我的爷爷马东林》演讲稿（文末署2026年1月23日）"
      },
      {"text":"沈乐山（1900—1928），浙江上虞人，铁路工运领导人，曾任中共杭县县委工人部长、浙江省委职工运动委员会主任。","origin":"《丰碑——中国共产党在浙江百年百名英烈：沈乐山》，浙江党史和文献网","originUrl":"https://www.zjds.org.cn/dsdm/37721.jhtml"},
      {"text":"1927年11月在杭州被捕，1928年1月9日在浙江陆军监狱遇害。","origin":"《丰碑——中国共产党在浙江百年百名英烈：沈乐山》，浙江党史和文献网","originUrl":"https://www.zjds.org.cn/dsdm/37721.jhtml"}
    ],
    "summaryEn": [
      {
        "text": "Named in Ma Ping’s speech: Named among the Zhejiang dead mourned in Bolshevik.",
        "origin": "Ma Ping, “My Grandfather Ma Donglin,” speech text (dated January 23, 2026)"
      },
      {"text":"Shen Leshan (1900–1928), from Shangyu, was a railway labour leader who headed the workers’ department of the Hang County committee and the provincial labour movement committee.","origin":"“Shen Leshan”, 100 Heroes of the CCP in Zhejiang, Zhejiang Party History and Literature website","originUrl":"https://www.zjds.org.cn/dsdm/37721.jhtml"},
      {"text":"Arrested in Hangzhou in November 1927, he was killed in the Zhejiang Army Prison on January 9, 1928.","origin":"“Shen Leshan”, 100 Heroes of the CCP in Zhejiang, Zhejiang Party History and Literature website","originUrl":"https://www.zjds.org.cn/dsdm/37721.jhtml"}
    ],
    "externalLinks": [
      {"labelZh":"浙江党史和文献网：沈乐山","labelEn":"Zhejiang Party History: Shen Leshan","url":"https://www.zjds.org.cn/dsdm/37721.jhtml","kind":"reference"}
    ]
  },
  {
    "slug": "zhao-jimeng",
    "nameZh": "赵济猛",
    "nameEn": "Zhao Jimeng",
    lifespanZh: "1904—1928",
    lifespanEn: "1904–1928",
    "group": "family-record",
    "wikiStatus": 'wiki',
    "roleInArchiveZh": "《布尔什维克》悼文所列浙江死难者",
    "roleInArchiveEn": "Named among the Zhejiang dead mourned in Bolshevik",
    "archiveMentions": [
      {
        "archiveId": "MDL-MEM-001",
        "slugKey": "family-memory-ma-ping",
        "noteZh": "《布尔什维克》悼文所列浙江死难者。",
        "noteEn": "Named among the Zhejiang dead mourned in Bolshevik."
      }
    ],
    "summaryZh": [
      {
        "text": "马平演讲稿记其名：《布尔什维克》悼文所列浙江死难者。",
        "origin": "马平《我的爷爷马东林》演讲稿（文末署2026年1月23日）"
      },
      {"text":"赵济猛（1904—1928），浙江东阳人，曾任中共宁波地委书记，1927年出席中共五大后任浙江省委宣传部主任。","origin":"维基百科中文版“赵济猛”条","originUrl":"https://zh.wikipedia.org/wiki/%E8%B5%B5%E6%B5%8E%E7%8C%9B"},
      {"text":"1927年10月在杭州被捕，1928年1月9日遇害，1957年被追认为烈士。","origin":"维基百科中文版“赵济猛”条","originUrl":"https://zh.wikipedia.org/wiki/%E8%B5%B5%E6%B5%8E%E7%8C%9B"}
    ],
    "summaryEn": [
      {
        "text": "Named in Ma Ping’s speech: Named among the Zhejiang dead mourned in Bolshevik.",
        "origin": "Ma Ping, “My Grandfather Ma Donglin,” speech text (dated January 23, 2026)"
      },
      {"text":"Zhao Jimeng (1904–1928), from Dongyang, headed the CCP Ningbo committee and, after attending the Fifth Party Congress in 1927, the Zhejiang committee’s propaganda department.","origin":"Chinese Wikipedia, “Zhao Jimeng”","originUrl":"https://zh.wikipedia.org/wiki/%E8%B5%B5%E6%B5%8E%E7%8C%9B"},
      {"text":"Arrested in Hangzhou in October 1927 and killed on January 9, 1928, he was recognized as a martyr in 1957.","origin":"Chinese Wikipedia, “Zhao Jimeng”","originUrl":"https://zh.wikipedia.org/wiki/%E8%B5%B5%E6%B5%8E%E7%8C%9B"}
    ],
    "externalLinks": [
      {"labelZh":"维基百科：赵济猛","labelEn":"Wikipedia (ZH): Zhao Jimeng","url":"https://zh.wikipedia.org/wiki/%E8%B5%B5%E6%B5%8E%E7%8C%9B","kind":"wikipedia-zh"}
    ]
  },
  {
    "slug": "qian-xiqiao",
    "nameZh": "钱西樵",
    "nameEn": "Qian Xiqiao",
    lifespanZh: "1884—1974",
    lifespanEn: "1884–1974",
    "group": "family-record",
    "wikiStatus": 'wiki',
    "roleInArchiveZh": "浙江省特种刑庭庭长",
    "roleInArchiveEn": "Head of the Zhejiang Special Criminal Court",
    "archiveMentions": [
      {"archiveId":"MDL-DOC-008","slugKey":"1928-02-10-shibao-execution-report","noteZh":"《时报》记其以特种刑庭庭长身份呈请枪决五人。","noteEn":"Shibao says that Qian, as head of the Special Criminal Court, applied for the five executions."},
      {"archiveId":"MDL-DOC-010","slugKey":"1928-02-10-shenbao-execution-report","noteZh":"《申报》记其呈请枪决五人。","noteEn":"Shenbao says that Qian applied for the five executions."},
      {
        "archiveId": "MDL-MEM-001",
        "slugKey": "family-memory-ma-ping",
        "noteZh": "浙江省特种刑庭庭长。",
        "noteEn": "Head of the Zhejiang Special Criminal Court."
      },
      {"archiveId":"MDL-LIT-001","slugKey":"huang-renke-lujun-jianyu","noteZh":"纪实文学《陆军监狱》记他为浙江临安人，沈定一的知交，马东林两次谋刺的对象。","noteEn":"The documentary-literature book The Army Prison says he came from Lin’an, was close to Shen Dingyi, and was the target of Ma’s two attempts."},
    ],
    "summaryZh": [
      {
        "text": "马平演讲稿记其名：浙江省特种刑庭庭长。",
        "origin": "马平《我的爷爷马东林》演讲稿（文末署2026年1月23日）"
      },
      {"text":"纪实文学《陆军监狱》记他为浙江临安人，沈定一的知交，马东林两次谋刺的对象。","origin":"黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第57–58、97–100页（MDL-LIT-001）"},
      {"text":"维基百科记钱西樵（1884—1974）为浙江诸暨人、律师，经沈定一、张静江介绍加入中国国民党。","origin":"维基百科中文版“钱西樵”条","originUrl":"https://zh.wikipedia.org/zh-hans/%E9%92%B1%E8%A5%BF%E6%A8%B5"},
      {"text":"该条称他后来曾任浙江省律师公会会长，1937年抗战爆发后出任军法处长。","origin":"维基百科中文版“钱西樵”条","originUrl":"https://zh.wikipedia.org/zh-hans/%E9%92%B1%E8%A5%BF%E6%A8%B5"},
    ],
    "summaryEn": [
      {
        "text": "Named in Ma Ping’s speech: Head of the Zhejiang Special Criminal Court.",
        "origin": "Ma Ping, “My Grandfather Ma Donglin,” speech text (dated January 23, 2026)"
      },
      {"text":"The documentary-literature book The Army Prison says he came from Lin’an, was close to Shen Dingyi, and was the target of Ma’s two attempts.","origin":"Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, pp. 57–58, 97–100 (MDL-LIT-001)"},
      {"text":"Chinese Wikipedia describes Qian Xiqiao (1884–1974) as a lawyer from Zhuji who joined the Kuomintang on the introduction of Shen Dingyi and Zhang Jingjiang.","origin":"Chinese Wikipedia, “Qian Xiqiao”","originUrl":"https://zh.wikipedia.org/zh-hans/%E9%92%B1%E8%A5%BF%E6%A8%B5"},
      {"text":"It says he later headed the Zhejiang lawyers’ association and, after war broke out in 1937, served as a military-law office chief.","origin":"Chinese Wikipedia, “Qian Xiqiao”","originUrl":"https://zh.wikipedia.org/zh-hans/%E9%92%B1%E8%A5%BF%E6%A8%B5"},
    ],
    "externalLinks": [
      {"labelZh":"维基百科：钱西樵","labelEn":"Wikipedia (ZH): Qian Xiqiao","url":"https://zh.wikipedia.org/zh-hans/%E9%92%B1%E8%A5%BF%E6%A8%B5","kind":"wikipedia-zh"}
    ]
  },
  {
    "slug": "tang-yuanbing",
    "nameZh": "汤元炳",
    "nameEn": "Tang Yuanbing",
    "group": "family-record",
    "wikiStatus": "wiki",
    "roleInArchiveZh": "马东林的警卫员，同时被捕；后任浙江省副省长",
    "roleInArchiveEn": "Ma Donglin’s guard, arrested with him; later vice-governor of Zhejiang",
    "archiveMentions": [
      {
        "archiveId": "MDL-MEM-001",
        "slugKey": "family-memory-ma-ping",
        "noteZh": "马东林的警卫员，同时被捕；后任浙江省副省长。",
        "noteEn": "Ma Donglin’s guard, arrested with him; later vice-governor of Zhejiang."
      },
      {"archiveId":"MDL-LIT-001","slugKey":"huang-renke-lujun-jianyu","noteZh":"纪实文学《陆军监狱》称他汤剑豪，记他以中共杭州地委人员身份来商谈工作时与马家人一同被捕，与家族稿“警卫员”说不同。","noteEn":"The documentary-literature book The Army Prison, calling him Tang Jianhao, says he was arrested with the household while visiting on business for the Hangzhou Local Committee; the family speech instead calls him Ma’s guard."},
    ],
    "summaryZh": [
      {
        "text": "马平演讲稿记其名：马东林的警卫员，同时被捕；后任浙江省副省长。",
        "origin": "马平《我的爷爷马东林》演讲稿（文末署2026年1月23日）"
      },
      {"text":"纪实文学《陆军监狱》称他汤剑豪，记他以中共杭州地委人员身份来商谈工作时与马家人一同被捕，与家族稿“警卫员”说不同。","origin":"黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第100–101页（MDL-LIT-001）"},
      {"text":"汤元炳是江苏南通人，1925年加入国民党，1927年脱离，同年8月加入中国共产党。","origin":"《德高望重的汤元炳》，浙江民建网站","originUrl":"https://zjmj.cn/news_show.aspx?id=7739"},
      {"text":"1928年他在杭州从事地下斗争时遭告密被捕，关押于浙江陆军监狱，1933年获释。","origin":"《德高望重的汤元炳》，浙江民建网站","originUrl":"https://zjmj.cn/news_show.aspx?id=7739"},
    ],
    "summaryEn": [
      {
        "text": "Named in Ma Ping’s speech: Ma Donglin’s guard, arrested with him; later vice-governor of Zhejiang.",
        "origin": "Ma Ping, “My Grandfather Ma Donglin,” speech text (dated January 23, 2026)"
      },
      {"text":"The documentary-literature book The Army Prison, calling him Tang Jianhao, says he was arrested with the household while visiting on business for the Hangzhou Local Committee; the family speech instead calls him Ma’s guard.","origin":"Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, pp. 100–101 (MDL-LIT-001)"},
      {"text":"Tang Yuanbing, from Nantong, Jiangsu, joined the Kuomintang in 1925, left it in 1927 and joined the CCP that August.","origin":"“The esteemed Tang Yuanbing”, China National Democratic Construction Association, Zhejiang","originUrl":"https://zjmj.cn/news_show.aspx?id=7739"},
      {"text":"Informed on while doing underground work in Hangzhou in 1928, he was held in the Army Prison until his release in 1933.","origin":"“The esteemed Tang Yuanbing”, China National Democratic Construction Association, Zhejiang","originUrl":"https://zjmj.cn/news_show.aspx?id=7739"},
    ],
    "externalLinks": [
      {
        "labelZh": "维基百科：汤元炳",
        "labelEn": "Wikipedia (ZH): Tang Yuanbing",
        "url": "https://zh.wikipedia.org/wiki/%E6%B1%A4%E5%85%83%E7%82%B3",
        "kind": "wikipedia-zh"
      },
      {"labelZh":"浙江民建：汤元炳传略","labelEn":"Zhejiang CNDCA: biography of Tang Yuanbing","url":"https://zjmj.cn/news_show.aspx?id=7739","kind":"reference"}
    ]
  },
  {
    "slug": "shen-anbo",
    "nameZh": "沈安波",
    "nameEn": "Shen Anbo",
    "group": "family-record",
    "wikiStatus": "archive-only",
    "roleInArchiveZh": "浙江政法专门学校学生，目睹审讯",
    "roleInArchiveEn": "Law-school student who witnessed an interrogation",
    "archiveMentions": [
      {
        "archiveId": "MDL-MEM-001",
        "slugKey": "family-memory-ma-ping",
        "noteZh": "浙江政法专门学校学生，目睹审讯。",
        "noteEn": "Law-school student who witnessed an interrogation."
      },
      {"archiveId":"MDL-LIT-001","slugKey":"huang-renke-lujun-jianyu","noteZh":"纪实文学《陆军监狱》记他是马东林的钓鱼朋友，并引其对审讯与就刑的回忆。","noteEn":"The documentary-literature book The Army Prison calls him Ma’s fishing friend and quotes his recollections of the interrogation and execution."},
    ],
    "summaryZh": [
      {
        "text": "马平演讲稿记其名：浙江政法专门学校学生，目睹审讯。",
        "origin": "马平《我的爷爷马东林》演讲稿（文末署2026年1月23日）"
      },
      {"text":"纪实文学《陆军监狱》记他是马东林的钓鱼朋友，并引其对审讯与就刑的回忆。","origin":"黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第102、137–138页（MDL-LIT-001）"},
    ],
    "summaryEn": [
      {
        "text": "Named in Ma Ping’s speech: Law-school student who witnessed an interrogation.",
        "origin": "Ma Ping, “My Grandfather Ma Donglin,” speech text (dated January 23, 2026)"
      },
      {"text":"The documentary-literature book The Army Prison calls him Ma’s fishing friend and quotes his recollections of the interrogation and execution.","origin":"Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, pp. 102, 137–138 (MDL-LIT-001)"},
    ],
    "externalLinks": []
  },
  {
    "slug": "ding-yunchuan",
    "nameZh": "丁云川",
    "nameEn": "Ding Yunchuan",
    "group": "family-record",
    "wikiStatus": "archive-only",
    "roleInArchiveZh": "〈有关马东林烈士墓的一些情况〉作者",
    "roleInArchiveEn": "Author of an article on Ma Donglin’s grave",
    "archiveMentions": [
      {
        "archiveId": "MDL-MEM-001",
        "slugKey": "family-memory-ma-ping",
        "noteZh": "〈有关马东林烈士墓的一些情况〉作者。",
        "noteEn": "Author of an article on Ma Donglin’s grave."
      }
    ],
    "summaryZh": [
      {
        "text": "马平演讲稿记其名：〈有关马东林烈士墓的一些情况〉作者。",
        "origin": "马平《我的爷爷马东林》演讲稿（文末署2026年1月23日）"
      }
    ],
    "summaryEn": [
      {
        "text": "Named in Ma Ping’s speech: Author of an article on Ma Donglin’s grave.",
        "origin": "Ma Ping, “My Grandfather Ma Donglin,” speech text (dated January 23, 2026)"
      }
    ],
    "externalLinks": []
  },
  {
    "slug": "wang-xingtian",
    "nameZh": "汪性天",
    "nameEn": "Wang Xingtian",
    "group": "family-record",
    "wikiStatus": 'reference',
    "roleInArchiveZh": "中共杭州地委委员、烈士",
    "roleInArchiveEn": "Member of the CCP Hangzhou prefectural committee; martyr",
    "archiveMentions": [
      {
        "archiveId": "MDL-MEM-001",
        "slugKey": "family-memory-ma-ping",
        "noteZh": "中共杭州地委委员、烈士。",
        "noteEn": "Member of the CCP Hangzhou prefectural committee; martyr."
      }
    ],
    "summaryZh": [
      {
        "text": "马平演讲稿记其名：中共杭州地委委员、烈士。",
        "origin": "马平《我的爷爷马东林》演讲稿（文末署2026年1月23日）"
      },
      {"text":"《中国共产党杭州百年大事记》记载，1926年11月贺威圣与杭州地委委员汪性天牺牲。","origin":"《中国共产党杭州百年大事记》，杭州网，2022年7月2日","originUrl":"https://hznews.hangzhou.com.cn/chengshi/content/2022-07/02/content_8296541.htm"},
      {"text":"杭州市革命烈士陵园的安葬烈士中有汪性天。","origin":"《“足迹 分享 升华——我的红色团日之旅”主题活动专题报道三》，浙江大学网站，2011年4月19日（转述杭州市革命烈士陵园介绍）","originUrl":"http://me.zju.edu.cn/mecn/2011/0419/c6378a456554/page.htm"}
    ],
    "summaryEn": [
      {
        "text": "Named in Ma Ping’s speech: Member of the CCP Hangzhou prefectural committee; martyr.",
        "origin": "Ma Ping, “My Grandfather Ma Donglin,” speech text (dated January 23, 2026)"
      },
      {"text":"The centenary chronicle of the CCP in Hangzhou records that He Weisheng and Wang Xingtian, a member of the prefectural committee, died in November 1926.","origin":"“A Century of the CCP in Hangzhou: Chronicle”, Hangzhou.com.cn, July 2, 2022","originUrl":"https://hznews.hangzhou.com.cn/chengshi/content/2022-07/02/content_8296541.htm"},
      {"text":"Wang is among the martyrs interred at the Hangzhou Revolutionary Martyrs’ Cemetery.","origin":"Report on a student visit, Zhejiang University website, April 19, 2011 (relaying the Hangzhou Revolutionary Martyrs’ Cemetery description)","originUrl":"http://me.zju.edu.cn/mecn/2011/0419/c6378a456554/page.htm"}
    ],
    "externalLinks": [
      {"labelZh":"杭州网：中国共产党杭州百年大事记","labelEn":"Hangzhou.com.cn: CCP Hangzhou centenary chronicle","url":"https://hznews.hangzhou.com.cn/chengshi/content/2022-07/02/content_8296541.htm","kind":"reference"}
    ]
  },
  {
    "slug": "xiang-zhicheng",
    "nameZh": "项志成",
    "nameEn": "Xiang Zhicheng",
    "group": "family-record",
    "wikiStatus": 'reference',
    "roleInArchiveZh": "中共浙江省委交通主任、烈士",
    "roleInArchiveEn": "Head of liaison of the CCP Zhejiang committee; martyr",
    "archiveMentions": [
      {
        "archiveId": "MDL-MEM-001",
        "slugKey": "family-memory-ma-ping",
        "noteZh": "中共浙江省委交通主任、烈士。",
        "noteEn": "Head of liaison of the CCP Zhejiang committee; martyr."
      }
    ],
    "summaryZh": [
      {
        "text": "马平演讲稿记其名：中共浙江省委交通主任、烈士。",
        "origin": "马平《我的爷爷马东林》演讲稿（文末署2026年1月23日）"
      },
      {"text":"项志成与沈乐山、赵济猛等人均经浙江省特种刑事法庭判决杀害。","origin":"维基百科中文版“中国共产党浙江省委员会”条","originUrl":"https://zh.wikipedia.org/wiki/%E4%B8%AD%E5%9B%BD%E5%85%B1%E4%BA%A7%E5%85%9A%E6%B5%99%E6%B1%9F%E7%9C%81%E5%A7%94%E5%91%98%E4%BC%9A"},
      {"text":"杭州市革命烈士陵园的安葬烈士中列有省委交通主任项志成。","origin":"《“足迹 分享 升华——我的红色团日之旅”主题活动专题报道三》，浙江大学网站，2011年4月19日（转述杭州市革命烈士陵园介绍）","originUrl":"http://me.zju.edu.cn/mecn/2011/0419/c6378a456554/page.htm"}
    ],
    "summaryEn": [
      {
        "text": "Named in Ma Ping’s speech: Head of liaison of the CCP Zhejiang committee; martyr.",
        "origin": "Ma Ping, “My Grandfather Ma Donglin,” speech text (dated January 23, 2026)"
      },
      {"text":"Xiang Zhicheng was among those, with Shen Leshan and Zhao Jimeng, put to death on sentences of the Zhejiang Special Criminal Court.","origin":"Chinese Wikipedia, “Zhejiang Provincial Committee of the CCP”","originUrl":"https://zh.wikipedia.org/wiki/%E4%B8%AD%E5%9B%BD%E5%85%B1%E4%BA%A7%E5%85%9A%E6%B5%99%E6%B1%9F%E7%9C%81%E5%A7%94%E5%91%98%E4%BC%9A"},
      {"text":"The Hangzhou Revolutionary Martyrs’ Cemetery lists him, as head of provincial liaison, among those interred there.","origin":"Report on a student visit, Zhejiang University website, April 19, 2011 (relaying the Hangzhou Revolutionary Martyrs’ Cemetery description)","originUrl":"http://me.zju.edu.cn/mecn/2011/0419/c6378a456554/page.htm"}
    ],
    "externalLinks": []
  },
  {
    "slug": "cao-renbiao",
    "nameZh": "曹仁标",
    "nameEn": "Cao Renbiao",
    "group": "family-record",
    "wikiStatus": "archive-only",
    "roleInArchiveZh": "学生联合会负责人、烈士",
    "roleInArchiveEn": "Student union leader; martyr",
    "archiveMentions": [
      {
        "archiveId": "MDL-MEM-001",
        "slugKey": "family-memory-ma-ping",
        "noteZh": "学生联合会负责人、烈士。",
        "noteEn": "Student union leader; martyr."
      }
    ],
    "summaryZh": [
      {
        "text": "马平演讲稿记其名：学生联合会负责人、烈士。",
        "origin": "马平《我的爷爷马东林》演讲稿（文末署2026年1月23日）"
      }
    ],
    "summaryEn": [
      {
        "text": "Named in Ma Ping’s speech: Student union leader; martyr.",
        "origin": "Ma Ping, “My Grandfather Ma Donglin,” speech text (dated January 23, 2026)"
      }
    ],
    "externalLinks": []
  },
  {
    "slug": "chen-yun",
    "nameZh": "陈云",
    "nameEn": "Chen Yun",
    "group": "family-record",
    "wikiStatus": "wiki",
    "roleInArchiveZh": "为浙江陆军监狱死难烈士题词",
    "roleInArchiveEn": "Wrote the inscription for the dead of the Zhejiang Army Prison",
    "archiveMentions": [
      {
        "archiveId": "MDL-MEM-001",
        "slugKey": "family-memory-ma-ping",
        "noteZh": "为浙江陆军监狱死难烈士题词。",
        "noteEn": "Wrote the inscription for the dead of the Zhejiang Army Prison."
      }
    ],
    "summaryZh": [
      {
        "text": "马平演讲稿记其名：为浙江陆军监狱死难烈士题词。",
        "origin": "马平《我的爷爷马东林》演讲稿（文末署2026年1月23日）"
      },
      {"text":"1985年4月，杭州有关部门致信请陈云为浙江陆军监狱牺牲烈士题词，他题写了“死难烈士永垂不朽！”，并委托狱中幸存者陈伯清从北京送往杭州。","origin":"《陈云的烈士情结》，上海党史网","originUrl":"https://www.ccphistory.org.cn/shds/shhm/content/bd6389b6-f3b5-45b9-ae28-02073b984f2b.html"}
    ],
    "summaryEn": [
      {
        "text": "Named in Ma Ping’s speech: Wrote the inscription for the dead of the Zhejiang Army Prison.",
        "origin": "Ma Ping, “My Grandfather Ma Donglin,” speech text (dated January 23, 2026)"
      },
      {"text":"In April 1985, at Hangzhou’s request, Chen Yun wrote “Eternal glory to the martyrs who died” and had Chen Boqing, a survivor of the prison, carry it from Beijing to Hangzhou.","origin":"“Chen Yun and the martyrs”, Shanghai Party History website","originUrl":"https://www.ccphistory.org.cn/shds/shhm/content/bd6389b6-f3b5-45b9-ae28-02073b984f2b.html"}
    ],
    "externalLinks": [
      {
        "labelZh": "维基百科：陈云",
        "labelEn": "Wikipedia (ZH): Chen Yun",
        "url": "https://zh.wikipedia.org/wiki/%E9%99%88%E4%BA%91",
        "kind": "wikipedia-zh"
      },
      {"labelZh":"上海党史网：陈云的烈士情结","labelEn":"Shanghai Party History: Chen Yun and the martyrs","url":"https://www.ccphistory.org.cn/shds/shhm/content/bd6389b6-f3b5-45b9-ae28-02073b984f2b.html","kind":"reference"}
    ]
  },
  {
    "slug": "shi-tianzhu",
    "nameZh": "石天柱",
    "nameEn": "Shi Tianzhu",
    "group": "northern-expedition",
    "wikiStatus": "archive-only",
    "roleInArchiveZh": "邵元冲称为“共产党驻浙首领”，1927年8月被捕",
    "roleInArchiveEn": "Called by Shao the Communist leader in Zhejiang; arrested August 1927",
    "archiveMentions": [],
    "summaryZh": [
      {
        "text": "生平年表记其名：邵元冲称为“共产党驻浙首领”，1927年8月被捕。",
        "origin": "《邵元冲日记》（1927年8月13日），上海人民出版社1990年版，第351页"
      }
    ],
    "summaryEn": [
      {
        "text": "Named in the timeline: Called by Shao the Communist leader in Zhejiang; arrested August 1927.",
        "origin": "Shao Yuanchong Diary (1927年8月13日), Shanghai People’s Press 1990, p. 351"
      }
    ],
    "externalLinks": []
  },
  {
    "slug": "hang-yi",
    "nameZh": "杭毅",
    "nameEn": "Hang Yi",
    "group": "northern-expedition",
    "wikiStatus": "archive-only",
    "roleInArchiveZh": "1927年7月接任杭州公安局长",
    "roleInArchiveEn": "Appointed Hangzhou police chief, July 1927",
    "archiveMentions": [],
    "summaryZh": [
      {
        "text": "生平年表记其名：1927年7月接任杭州公安局长。",
        "origin": "《邵元冲日记》（1927年7月6日），上海人民出版社1990年版，第341页"
      }
    ],
    "summaryEn": [
      {
        "text": "Named in the timeline: Appointed Hangzhou police chief, July 1927.",
        "origin": "Shao Yuanchong Diary (1927年7月6日), Shanghai People’s Press 1990, p. 341"
      }
    ],
    "externalLinks": []
  },
  {
    "slug": "zhuang-wengong",
    "nameZh": "庄文恭",
    "nameEn": "Zhuang Wengong",
    lifespanZh: "1901—1965",
    lifespanEn: "1901–1965",
    "group": "northern-expedition",
    "wikiStatus": 'wiki',
    "roleInArchiveZh": "首任中共浙江省委书记（1927年6月）",
    "roleInArchiveEn": "First secretary of the CCP Zhejiang committee (June 1927)",
    "archiveMentions": [],
    "summaryZh": [
      {
        "text": "生平年表记其名：首任中共浙江省委书记（1927年6月）。",
        "origin": "杭州网《中国共产党杭州百年大事记》（2022-07-02）",
        "originUrl": "https://hznews.hangzhou.com.cn/chengshi/content/2022-07/02/content_8296541.htm"
      },
      {"text":"浙江绍兴人，学名韩春龄，曾赴莫斯科东方大学学习，1922年加入中共；1927年4月当选中共五届中央候补委员。","origin":"维基百科《庄文恭》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E5%BA%84%E6%96%87%E6%81%AD"},
      {"text":"1927年8月24日因肺病等原因请辞省委书记，1928年脱党；1949年后在上海、北京从事税务和财会工作。","origin":"维基百科《庄文恭》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E5%BA%84%E6%96%87%E6%81%AD"}
    ],
    "summaryEn": [
      {
        "text": "Named in the timeline: First secretary of the CCP Zhejiang committee (June 1927).",
        "origin": "“Centenary Chronology of the CPC in Hangzhou” (Hangzhou News, July 2, 2022)",
        "originUrl": "https://hznews.hangzhou.com.cn/chengshi/content/2022-07/02/content_8296541.htm"
      },
      {"text":"From Shaoxing (school name Han Chunling), he studied at Moscow’s University of the Toilers of the East, joined the CCP in 1922 and was elected an alternate Central Committee member in April 1927.","origin":"Chinese Wikipedia article on Zhuang Wengong","originUrl":"https://zh.wikipedia.org/zh-hans/%E5%BA%84%E6%96%87%E6%81%AD"},
      {"text":"He asked to resign as provincial secretary on August 24, 1927, citing lung disease among other reasons, lost touch with the party in 1928, and after 1949 worked in tax and accounting posts in Shanghai and Beijing.","origin":"Chinese Wikipedia article on Zhuang Wengong","originUrl":"https://zh.wikipedia.org/zh-hans/%E5%BA%84%E6%96%87%E6%81%AD"}
    ],
    "externalLinks": [
      {"labelZh":"维基百科：庄文恭","labelEn":"Wikipedia (ZH): Zhuang Wengong","url":"https://zh.wikipedia.org/zh-hans/%E5%BA%84%E6%96%87%E6%81%AD","kind":"wikipedia-zh"}
    ]
  },
  {
    "slug": "he-weisheng",
    "nameZh": "贺威圣",
    "nameEn": "He Weisheng",
    lifespanZh: "1902—1926",
    lifespanEn: "1902–1926",
    "group": "northern-expedition",
    "wikiStatus": 'reference',
    "roleInArchiveZh": "中共杭州地委书记，1926年11月遇害",
    "roleInArchiveEn": "Secretary of the Hangzhou Local Committee, killed November 1926",
    "archiveMentions": [],
    "summaryZh": [
      {
        "text": "生平年表记其名：中共杭州地委书记，1926年11月遇害。",
        "origin": "杭州网《中国共产党杭州百年大事记》（2022-07-02）",
        "originUrl": "https://hznews.hangzhou.com.cn/chengshi/content/2022-07/02/content_8296541.htm"
      },
      {"text":"浙江象山人，1924年在上海大学加入中共，1925年参与创建象山第一个中共支部。","origin":"《丰碑——中国共产党在浙江百年百名英烈：贺威圣》，中共浙江省委党史和文献研究室（浙江党史和文献网），2021-06-02","originUrl":"https://www.zjds.org.cn/dsdm/37573.jhtml"},
      {"text":"1926年11月3日在杭州被捕，11月13日与汪性天一同就义。","origin":"《丰碑——中国共产党在浙江百年百名英烈：贺威圣》，中共浙江省委党史和文献研究室（浙江党史和文献网），2021-06-02","originUrl":"https://www.zjds.org.cn/dsdm/37573.jhtml"}
    ],
    "summaryEn": [
      {
        "text": "Named in the timeline: Secretary of the Hangzhou Local Committee, killed November 1926.",
        "origin": "“Centenary Chronology of the CPC in Hangzhou” (Hangzhou News, July 2, 2022)",
        "originUrl": "https://hznews.hangzhou.com.cn/chengshi/content/2022-07/02/content_8296541.htm"
      },
      {"text":"From Xiangshan, Zhejiang, he joined the CCP at Shanghai University in 1924 and helped found Xiangshan’s first party branch in 1925.","origin":"“He Weisheng”, Zhejiang Party History and Documents Network, 2021-06-02","originUrl":"https://www.zjds.org.cn/dsdm/37573.jhtml"},
      {"text":"Arrested in Hangzhou on November 3, 1926, he was executed with Wang Xingtian on November 13.","origin":"“He Weisheng”, Zhejiang Party History and Documents Network, 2021-06-02","originUrl":"https://www.zjds.org.cn/dsdm/37573.jhtml"}
    ],
    "externalLinks": [
      {"labelZh":"浙江党史和文献网：贺威圣","labelEn":"Zhejiang Party History Network: He Weisheng","url":"https://www.zjds.org.cn/dsdm/37573.jhtml","kind":"reference"}
    ]
  },
  {
    "slug": "huang-renke",
    "nameZh": "黄仁柯",
    "nameEn": "Huang Renke",
    "group": "source-authors",
    "wikiStatus": "reference",
    "roleInArchiveZh": "纪实文学《陆军监狱》作者",
    "roleInArchiveEn": "Author of The Army Prison",
    "archiveMentions": [
      {
        "archiveId": "MDL-LIT-001",
        "slugKey": "huang-renke-lujun-jianyu",
        "noteZh": "纪实文学《陆军监狱》后记记1991年末受托撰写反映陆军监狱的专著，1992年12月在杭州完稿。",
        "noteEn": "The afterword of the documentary-literature book The Army Prison says he was asked at the end of 1991 to write a book on the Army Prison and finished it in Hangzhou in December 1992."
      }
    ],
    "summaryZh": [
      {
        "text": "黄仁柯，1943年生，湖南澧县人，笔名黄河。",
        "origin": "中国作家网会员页《黄仁柯》（2016年6月27日）",
        "originUrl": "http://www.chinawriter.com.cn/n1/2016/0627/c404935-28488430.html"
      },
      {
        "text": "1958年肄业于浙江萧山中学高中，曾任工人、解放军战士、杭州市作协副秘书长、浙江省作协创联部主任。",
        "origin": "中国作家网会员页《黄仁柯》（2016年6月27日）",
        "originUrl": "http://www.chinawriter.com.cn/n1/2016/0627/c404935-28488430.html"
      },
      {
        "text": "1965年开始发表作品，1994年加入中国作家协会，文学创作一级。",
        "origin": "中国作家网会员页《黄仁柯》（2016年6月27日）",
        "originUrl": "http://www.chinawriter.com.cn/n1/2016/0627/c404935-28488430.html"
      },
      {
        "text": "著有长篇小说《东瀛喋血》《八百壮士》《民国悬案》和长篇纪实文学《沙孟海兄弟风雨录》《中国禁赌纪实》等。",
        "origin": "中国作家网会员页《黄仁柯》（2016年6月27日）",
        "originUrl": "http://www.chinawriter.com.cn/n1/2016/0627/c404935-28488430.html"
      },
      {
        "text": "《陆军监狱》与《生死天山——俞秀松与盛世才兄妹》《鲁艺人——红色艺术家们》分获浙江省优秀文学作品奖。",
        "origin": "中国作家网会员页《黄仁柯》（2016年6月27日）",
        "originUrl": "http://www.chinawriter.com.cn/n1/2016/0627/c404935-28488430.html"
      },
      {
        "text": "纪实文学《陆军监狱》后记记1991年末受托撰写反映陆军监狱的专著，1992年12月在杭州完稿。",
        "origin": "黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第364–365页（MDL-LIT-001）"
      }
    ],
    "summaryEn": [
      {
        "text": "Huang Renke, born 1943, is from Li County, Hunan; his pen name is Huang He.",
        "origin": "China Writers Association website, member page “Huang Renke” (June 27, 2016)",
        "originUrl": "http://www.chinawriter.com.cn/n1/2016/0627/c404935-28488430.html"
      },
      {
        "text": "He left the senior section of Xiaoshan Middle School in Zhejiang in 1958 without graduating, and was later a worker, a PLA soldier, deputy secretary-general of the Hangzhou Writers Association and head of a liaison department of the Zhejiang Writers Association.",
        "origin": "China Writers Association website, member page “Huang Renke” (June 27, 2016)",
        "originUrl": "http://www.chinawriter.com.cn/n1/2016/0627/c404935-28488430.html"
      },
      {
        "text": "He began publishing in 1965, joined the China Writers Association in 1994, and holds the first-class rank for literary writers.",
        "origin": "China Writers Association website, member page “Huang Renke” (June 27, 2016)",
        "originUrl": "http://www.chinawriter.com.cn/n1/2016/0627/c404935-28488430.html"
      },
      {
        "text": "His books include the novels Dongying Diexue, Babai Zhuangshi and Minguo Xuan’an and the documentary works Sha Menghai Xiongdi Fengyu Lu and Zhongguo Jindu Jishi.",
        "origin": "China Writers Association website, member page “Huang Renke” (June 27, 2016)",
        "originUrl": "http://www.chinawriter.com.cn/n1/2016/0627/c404935-28488430.html"
      },
      {
        "text": "The Army Prison and two other documentary books each received a Zhejiang Provincial Award for Outstanding Literary Works.",
        "origin": "China Writers Association website, member page “Huang Renke” (June 27, 2016)",
        "originUrl": "http://www.chinawriter.com.cn/n1/2016/0627/c404935-28488430.html"
      },
      {
        "text": "The afterword of the documentary-literature book The Army Prison says he was asked at the end of 1991 to write a book on the Army Prison and finished it in Hangzhou in December 1992.",
        "origin": "Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, pp. 364–365 (MDL-LIT-001)"
      }
    ],
    "externalLinks": [
      {
        "labelZh": "中国作家网会员页",
        "labelEn": "China Writers Association member page",
        "url": "http://www.chinawriter.com.cn/n1/2016/0627/c404935-28488430.html",
        "kind": "reference"
      }
    ],
    "lifespanZh": "1943—",
    "lifespanEn": "1943–"
  },
  {
    "slug": "fan-xili",
    "nameZh": "范希利",
    "nameEn": "Fan Xili",
    "group": "literature-record",
    "wikiStatus": "archive-only",
    "roleInArchiveZh": "纪实文学记为马东林行刺时的帮手",
    "roleInArchiveEn": "Ma’s helper in the attempts, per the documentary-literature book",
    "archiveMentions": [
      {
        "archiveId": "MDL-LIT-001",
        "slugKey": "huang-renke-lujun-jianyu",
        "noteZh": "纪实文学《陆军监狱》记他是马东林的远房堂侄、农民自卫军小队长，两次协助马东林谋刺钱西樵。",
        "noteEn": "The documentary-literature book The Army Prison says he was Ma’s distant nephew, a squad leader in the peasant self-defence force, and helped in both attempts on Qian Xiqiao."
      }
    ],
    "summaryZh": [
      {
        "text": "纪实文学《陆军监狱》记他是马东林的远房堂侄、农民自卫军小队长，两次协助马东林谋刺钱西樵。",
        "origin": "黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第97–100页（MDL-LIT-001）"
      }
    ],
    "summaryEn": [
      {
        "text": "The documentary-literature book The Army Prison says he was Ma’s distant nephew, a squad leader in the peasant self-defence force, and helped in both attempts on Qian Xiqiao.",
        "origin": "Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, pp. 97–100 (MDL-LIT-001)"
      }
    ],
    "externalLinks": []
  },
  {
    "slug": "li-suzhen",
    "nameZh": "李素珍",
    "nameEn": "Li Suzhen",
    "group": "family-record",
    "wikiStatus": "archive-only",
    "roleInArchiveZh": "马东林之妻（家族记忆）",
    "roleInArchiveEn": "Ma Donglin’s wife (family memory)",
    "archiveMentions": [
      {
        "archiveId": "MDL-LIT-001",
        "slugKey": "huang-renke-lujun-jianyu",
        "noteZh": "纪实文学《陆军监狱》记她是马东林之妻，与马东林同时被捕，关押于陆军监狱女监。",
        "noteEn": "The documentary-literature book The Army Prison says she was Ma’s wife, was arrested with him and held in the women’s section of the Army Prison."
      }
    ],
    "summaryZh": [
      {
        "text": "据家族记忆，马东林的妻子名叫李素珍；纪实文学《陆军监狱》作“李舍珍”。",
        "origin": "马氏家族成员口述（本馆资料提供者转述）；黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第100–101页（MDL-LIT-001）"
      },
      {
        "text": "纪实文学《陆军监狱》记她是马东林之妻，与马东林同时被捕，关押于陆军监狱女监。",
        "origin": "黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第100–101、166–167页（MDL-LIT-001）"
      }
    ],
    "summaryEn": [
      {
        "text": "According to family memory, Ma Donglin’s wife was named Li Suzhen; the documentary-literature book The Army Prison calls her Li Shezhen.",
        "origin": "Ma family members’ account, relayed by the archive’s contributor; Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, pp. 100–101 (MDL-LIT-001)"
      },
      {
        "text": "The documentary-literature book The Army Prison says she was Ma’s wife, was arrested with him and held in the women’s section of the Army Prison.",
        "origin": "Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, pp. 100–101, 166–167 (MDL-LIT-001)"
      }
    ],
    "externalLinks": [],
    "aliasesZh": "纪实文学《陆军监狱》作“李舍珍”",
    "aliasesEn": "Called Li Shezhen in the documentary-literature book The Army Prison"
  },
  {
    "slug": "shao-baokang",
    "nameZh": "邵宝康",
    "nameEn": "Shao Baokang",
    "group": "literature-record",
    "wikiStatus": "archive-only",
    "roleInArchiveZh": "纪实文学记为告发马东林藏身处者",
    "roleInArchiveEn": "Said by the documentary-literature book to have given away Ma’s hiding place",
    "archiveMentions": [
      {
        "archiveId": "MDL-LIT-001",
        "slugKey": "huang-renke-lujun-jianyu",
        "noteZh": "纪实文学《陆军监狱》引汤剑豪回忆，记邵宝康是马东林养父小老婆的兄弟，抓捕时向侦缉队示意夹墙所在。",
        "noteEn": "The documentary-literature book The Army Prison quotes Tang Jianhao as saying Shao, brother of the concubine of Ma’s adoptive father, signalled the hollow wall to the detectives."
      }
    ],
    "summaryZh": [
      {
        "text": "纪实文学《陆军监狱》引汤剑豪回忆，记邵宝康是马东林养父小老婆的兄弟，抓捕时向侦缉队示意夹墙所在。",
        "origin": "黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第101页（MDL-LIT-001）"
      }
    ],
    "summaryEn": [
      {
        "text": "The documentary-literature book The Army Prison quotes Tang Jianhao as saying Shao, brother of the concubine of Ma’s adoptive father, signalled the hollow wall to the detectives.",
        "origin": "Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 101 (MDL-LIT-001)"
      }
    ],
    "externalLinks": []
  },
  {
    "slug": "song-mengqi",
    "nameZh": "宋梦岐",
    "nameEn": "Song Mengqi",
    "group": "literature-record",
    "wikiStatus": 'reference',
    "roleInArchiveZh": "中共萧山地方党部负责人，四一一政变后被捕",
    "roleInArchiveEn": "Head of the CCP organization in Xiaoshan, arrested after the April 1927 coup",
    "archiveMentions": [
      {
        "archiveId": "MDL-LIT-001",
        "slugKey": "huang-renke-lujun-jianyu",
        "noteZh": "纪实文学《陆军监狱》记其人：中共萧山地方党部负责人，四一一政变后被捕。",
        "noteEn": "Named in the documentary-literature book The Army Prison: Head of the CCP organization in Xiaoshan, arrested after the April 1927 coup."
      }
    ],
    "summaryZh": [
      {
        "text": "纪实文学《陆军监狱》记其人：中共萧山地方党部负责人，四一一政变后被捕。",
        "origin": "黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第57页（MDL-LIT-001）"
      },
      {"text":"中文维基百科“沈定一”条目记载，四一二事件后，中共萧山党部的宋梦岐遭沈定一方面逮捕。","origin":"维基百科中文版“沈定一”条目","originUrl":"https://zh.wikipedia.org/wiki/%E6%B2%88%E5%AE%9A%E4%B8%80"}
    ],
    "summaryEn": [
      {
        "text": "Named in the documentary-literature book The Army Prison: Head of the CCP organization in Xiaoshan, arrested after the April 1927 coup.",
        "origin": "Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 57 (MDL-LIT-001)"
      },
      {"text":"Chinese Wikipedia’s article on Shen Dingyi records that after the April 12 purge Song Mengqi of the Communist Party organisation in Xiaoshan was arrested in Shen’s campaign.","origin":"Chinese Wikipedia, “沈定一”","originUrl":"https://zh.wikipedia.org/wiki/%E6%B2%88%E5%AE%9A%E4%B8%80"}
    ],
    "externalLinks": []
  },
  {
    "slug": "shen-dingyi",
    "nameZh": "沈定一",
    "nameEn": "Shen Dingyi",
    lifespanZh: "1883—1928",
    lifespanEn: "1883–1928",
    "group": "literature-record",
    "wikiStatus": 'wiki',
    "roleInArchiveZh": "浙江萧山人，1927年任浙江省清党委员会主任委员",
    "roleInArchiveEn": "From Xiaoshan; chairman of the Zhejiang Party Purge Committee in 1927",
    "archiveMentions": [
      {
        "archiveId": "MDL-LIT-001",
        "slugKey": "huang-renke-lujun-jianyu",
        "noteZh": "纪实文学《陆军监狱》记其人：浙江萧山人，1927年任浙江省清党委员会主任委员。",
        "noteEn": "Named in the documentary-literature book The Army Prison: From Xiaoshan; chairman of the Zhejiang Party Purge Committee in 1927."
      }
    ],
    "summaryZh": [
      {
        "text": "纪实文学《陆军监狱》记其人：浙江萧山人，1927年任浙江省清党委员会主任委员。",
        "origin": "黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第57页（MDL-LIT-001）"
      },
      {"text":"他早年参加同盟会，曾任浙江省议会议长，1920年参与上海共产主义小组，回家乡萧山衙前从事农民运动，1925年被开除中共党籍。","origin":"维基百科中文版“沈定一”条目","originUrl":"https://zh.wikipedia.org/wiki/%E6%B2%88%E5%AE%9A%E4%B8%80"},
      {"text":"1928年8月28日，他返回衙前时在车站遇刺身亡。","origin":"维基百科中文版“沈定一”条目","originUrl":"https://zh.wikipedia.org/wiki/%E6%B2%88%E5%AE%9A%E4%B8%80"}
    ],
    "summaryEn": [
      {
        "text": "Named in the documentary-literature book The Army Prison: From Xiaoshan; chairman of the Zhejiang Party Purge Committee in 1927.",
        "origin": "Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 57 (MDL-LIT-001)"
      },
      {"text":"An early member of the Tongmenghui and once speaker of the Zhejiang Provincial Assembly, he joined the Shanghai communist group in 1920, organised peasants in his home town of Yaqian in Xiaoshan, and was expelled from the Communist Party in 1925.","origin":"Chinese Wikipedia, “沈定一”","originUrl":"https://zh.wikipedia.org/wiki/%E6%B2%88%E5%AE%9A%E4%B8%80"},
      {"text":"He was assassinated at the Yaqian station on 28 August 1928 while returning home.","origin":"Chinese Wikipedia, “沈定一”","originUrl":"https://zh.wikipedia.org/wiki/%E6%B2%88%E5%AE%9A%E4%B8%80"}
    ],
    "externalLinks": [
      {"labelZh":"维基百科：沈定一","labelEn":"Chinese Wikipedia: 沈定一","url":"https://zh.wikipedia.org/wiki/%E6%B2%88%E5%AE%9A%E4%B8%80","kind":"wikipedia-zh"}
    ]
  },
  {
    "slug": "shen-erqiao",
    "nameZh": "沈尔乔",
    "nameEn": "Shen Erqiao",
    lifespanZh: "1896—？",
    lifespanEn: "1896–？",
    "group": "literature-record",
    "wikiStatus": 'wiki',
    "roleInArchiveZh": "沈定一委派重建临时省党部者之一",
    "roleInArchiveEn": "Sent by Shen Dingyi to rebuild the provisional provincial Party office",
    "archiveMentions": [
      {
        "archiveId": "MDL-LIT-001",
        "slugKey": "huang-renke-lujun-jianyu",
        "noteZh": "纪实文学《陆军监狱》记其人：沈定一委派重建临时省党部者之一。",
        "noteEn": "Named in the documentary-literature book The Army Prison: Sent by Shen Dingyi to rebuild the provisional provincial Party office."
      }
    ],
    "summaryZh": [
      {
        "text": "纪实文学《陆军监狱》记其人：沈定一委派重建临时省党部者之一。",
        "origin": "黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第57页（MDL-LIT-001）"
      },
      {"text":"沈尔乔，字守约，浙江萧山人，律师，曾任国民党浙江省党部执行委员兼妇女部部长；1940年起在汪精卫政权任职，曾代理浙江省政府主席。","origin":"维基百科中文版“沈尔乔”条目","originUrl":"https://zh.wikipedia.org/wiki/%E6%B2%88%E5%B0%94%E4%B9%94"}
    ],
    "summaryEn": [
      {
        "text": "Named in the documentary-literature book The Army Prison: Sent by Shen Dingyi to rebuild the provisional provincial Party office.",
        "origin": "Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 57 (MDL-LIT-001)"
      },
      {"text":"Shen Erqiao, a Xiaoshan lawyer, served on the Zhejiang provincial Kuomintang executive committee and headed its women’s department; from 1940 he held office in the Wang Jingwei regime, including a spell as acting governor of Zhejiang.","origin":"Chinese Wikipedia, “沈尔乔”","originUrl":"https://zh.wikipedia.org/wiki/%E6%B2%88%E5%B0%94%E4%B9%94"}
    ],
    "externalLinks": [
      {"labelZh":"维基百科：沈尔乔","labelEn":"Chinese Wikipedia: 沈尔乔","url":"https://zh.wikipedia.org/wiki/%E6%B2%88%E5%B0%94%E4%B9%94","kind":"wikipedia-zh"}
    ]
  },
  {
    "slug": "wang-neyan",
    "nameZh": "王讷言",
    "nameEn": "Wang Neyan",
    "group": "literature-record",
    "wikiStatus": "archive-only",
    "roleInArchiveZh": "沈定一委派重建临时省党部者之一",
    "roleInArchiveEn": "Sent by Shen Dingyi to rebuild the provisional provincial Party office",
    "archiveMentions": [
      {
        "archiveId": "MDL-LIT-001",
        "slugKey": "huang-renke-lujun-jianyu",
        "noteZh": "纪实文学《陆军监狱》记其人：沈定一委派重建临时省党部者之一。",
        "noteEn": "Named in the documentary-literature book The Army Prison: Sent by Shen Dingyi to rebuild the provisional provincial Party office."
      }
    ],
    "summaryZh": [
      {
        "text": "纪实文学《陆军监狱》记其人：沈定一委派重建临时省党部者之一。",
        "origin": "黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第57页（MDL-LIT-001）"
      }
    ],
    "summaryEn": [
      {
        "text": "Named in the documentary-literature book The Army Prison: Sent by Shen Dingyi to rebuild the provisional provincial Party office.",
        "origin": "Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 57 (MDL-LIT-001)"
      }
    ],
    "externalLinks": []
  },
  {
    "slug": "yuan-shikai",
    "nameZh": "袁世凯",
    "nameEn": "Yuan Shikai",
    lifespanZh: "1859—1916",
    lifespanEn: "1859–1916",
    "group": "literature-record",
    "wikiStatus": 'wiki',
    "roleInArchiveZh": "曾通缉沈定一",
    "roleInArchiveEn": "Had ordered Shen Dingyi’s arrest",
    "archiveMentions": [
      {
        "archiveId": "MDL-LIT-001",
        "slugKey": "huang-renke-lujun-jianyu",
        "noteZh": "纪实文学《陆军监狱》记其人：曾通缉沈定一。",
        "noteEn": "Named in the documentary-literature book The Army Prison: Had ordered Shen Dingyi’s arrest."
      }
    ],
    "summaryZh": [
      {
        "text": "纪实文学《陆军监狱》记其人：曾通缉沈定一。",
        "origin": "黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第57页（MDL-LIT-001）"
      }
    ],
    "summaryEn": [
      {
        "text": "Named in the documentary-literature book The Army Prison: Had ordered Shen Dingyi’s arrest.",
        "origin": "Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 57 (MDL-LIT-001)"
      }
    ],
    "externalLinks": [
      {"labelZh":"维基百科：袁世凯","labelEn":"Chinese Wikipedia: 袁世凯","url":"https://zh.wikipedia.org/wiki/%E8%A2%81%E4%B8%96%E5%87%AF","kind":"wikipedia-zh"}
    ]
  },
  {
    "slug": "liu-dabai",
    "nameZh": "刘大白",
    "nameEn": "Liu Dabai",
    lifespanZh: "1880—1932",
    lifespanEn: "1880–1932",
    "group": "literature-record",
    "wikiStatus": 'wiki',
    "roleInArchiveZh": "与沈定一等诗文唱和的诗人",
    "roleInArchiveEn": "Poet who exchanged verse with Shen Dingyi",
    "archiveMentions": [
      {
        "archiveId": "MDL-LIT-001",
        "slugKey": "huang-renke-lujun-jianyu",
        "noteZh": "纪实文学《陆军监狱》记其人：与沈定一等诗文唱和的诗人。",
        "noteEn": "Named in the documentary-literature book The Army Prison: Poet who exchanged verse with Shen Dingyi."
      }
    ],
    "summaryZh": [
      {
        "text": "纪实文学《陆军监狱》记其人：与沈定一等诗文唱和的诗人。",
        "origin": "黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第57页（MDL-LIT-001）"
      },
      {"text":"刘大白是浙江绍兴人，白话诗先驱之一，曾任复旦大学教授、浙江大学秘书长和教育部次长。","origin":"维基百科中文版“刘大白”条目","originUrl":"https://zh.wikipedia.org/wiki/%E5%88%98%E5%A4%A7%E7%99%BD"}
    ],
    "summaryEn": [
      {
        "text": "Named in the documentary-literature book The Army Prison: Poet who exchanged verse with Shen Dingyi.",
        "origin": "Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 57 (MDL-LIT-001)"
      },
      {"text":"A native of Shaoxing and a pioneer of vernacular poetry, Liu Dabai taught at Fudan University and later served as secretary-general of Zhejiang University and vice-minister of education.","origin":"Chinese Wikipedia, “刘大白”","originUrl":"https://zh.wikipedia.org/wiki/%E5%88%98%E5%A4%A7%E7%99%BD"}
    ],
    "externalLinks": [
      {"labelZh":"维基百科：刘大白","labelEn":"Chinese Wikipedia: 刘大白","url":"https://zh.wikipedia.org/wiki/%E5%88%98%E5%A4%A7%E7%99%BD","kind":"wikipedia-zh"}
    ]
  },
  {
    "slug": "kong-xuexiong",
    "nameZh": "孔雪雄",
    "nameEn": "Kong Xuexiong",
    "group": "literature-record",
    "wikiStatus": "archive-only",
    "roleInArchiveZh": "沈定一的亲信",
    "roleInArchiveEn": "A confidant of Shen Dingyi",
    "archiveMentions": [
      {
        "archiveId": "MDL-LIT-001",
        "slugKey": "huang-renke-lujun-jianyu",
        "noteZh": "纪实文学《陆军监狱》记其人：沈定一的亲信。",
        "noteEn": "Named in the documentary-literature book The Army Prison: A confidant of Shen Dingyi."
      }
    ],
    "summaryZh": [
      {
        "text": "纪实文学《陆军监狱》记其人：沈定一的亲信。",
        "origin": "黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第58页（MDL-LIT-001）"
      }
    ],
    "summaryEn": [
      {
        "text": "Named in the documentary-literature book The Army Prison: A confidant of Shen Dingyi.",
        "origin": "Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 58 (MDL-LIT-001)"
      }
    ],
    "externalLinks": []
  },
  {
    "slug": "zheng-caichen",
    "nameZh": "郑采臣",
    "nameEn": "Zheng Caichen",
    lifespanZh: "1888—1927",
    lifespanEn: "1888–1927",
    "group": "literature-record",
    "wikiStatus": 'reference',
    "roleInArchiveZh": "四一一政变后被杀者之一",
    "roleInArchiveEn": "One of those killed after the April 1927 coup",
    "archiveMentions": [
      {
        "archiveId": "MDL-LIT-001",
        "slugKey": "huang-renke-lujun-jianyu",
        "noteZh": "纪实文学《陆军监狱》记其人：四一一政变后被杀者之一。",
        "noteEn": "Named in the documentary-literature book The Army Prison: One of those killed after the April 1927 coup."
      }
    ],
    "summaryZh": [
      {
        "text": "纪实文学《陆军监狱》记其人：四一一政变后被杀者之一。",
        "origin": "黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第58页（MDL-LIT-001）"
      },
      {"text":"郑采臣即郑恻尘（字采臣），永嘉人，时任国民党浙江省党部商民部部长，1927年4月11日在杭州被捕。","origin":"《郑恻尘烈士墓亭》，中共温州市委党史研究室，2015年7月30日","originUrl":"https://wzszw.wenzhou.gov.cn/art/2015/7/30/art_1258572_3595416.html"},
      {"text":"1927年7月29日凌晨，他在杭州陆军监狱被秘密杀害。","origin":"《郑恻尘烈士墓亭》，中共温州市委党史研究室，2015年7月30日","originUrl":"https://wzszw.wenzhou.gov.cn/art/2015/7/30/art_1258572_3595416.html"}
    ],
    "summaryEn": [
      {
        "text": "Named in the documentary-literature book The Army Prison: One of those killed after the April 1927 coup.",
        "origin": "Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 58 (MDL-LIT-001)"
      },
      {"text":"Zheng Caichen is Zheng Cechen (courtesy name Caichen) of Yongjia, head of the merchants’ department of the Zhejiang provincial Kuomintang headquarters, who was arrested in Hangzhou on 11 April 1927.","origin":"“Tomb pavilion of the martyr Zheng Cechen”, Party History Research Office of the CCP Wenzhou Committee, 30 July 2015","originUrl":"https://wzszw.wenzhou.gov.cn/art/2015/7/30/art_1258572_3595416.html"},
      {"text":"He was secretly put to death in the army prison in Hangzhou in the early hours of 29 July 1927.","origin":"“Tomb pavilion of the martyr Zheng Cechen”, Party History Research Office of the CCP Wenzhou Committee, 30 July 2015","originUrl":"https://wzszw.wenzhou.gov.cn/art/2015/7/30/art_1258572_3595416.html"}
    ],
    "externalLinks": []
  },
  {
    "slug": "he-chihua",
    "nameZh": "何赤华",
    "nameEn": "He Chihua",
    "group": "literature-record",
    "wikiStatus": "archive-only",
    "roleInArchiveZh": "四一一政变后被杀者之一",
    "roleInArchiveEn": "One of those killed after the April 1927 coup",
    "archiveMentions": [
      {
        "archiveId": "MDL-LIT-001",
        "slugKey": "huang-renke-lujun-jianyu",
        "noteZh": "纪实文学《陆军监狱》记其人：四一一政变后被杀者之一。",
        "noteEn": "Named in the documentary-literature book The Army Prison: One of those killed after the April 1927 coup."
      }
    ],
    "summaryZh": [
      {
        "text": "纪实文学《陆军监狱》记其人：四一一政变后被杀者之一。",
        "origin": "黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第58页（MDL-LIT-001）"
      }
    ],
    "summaryEn": [
      {
        "text": "Named in the documentary-literature book The Army Prison: One of those killed after the April 1927 coup.",
        "origin": "Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 58 (MDL-LIT-001)"
      }
    ],
    "externalLinks": []
  },
  {
    "slug": "xuan-zhongchan",
    "nameZh": "宣中禅",
    "nameEn": "Xuan Zhongchan",
    "group": "literature-record",
    "wikiStatus": "archive-only",
    "roleInArchiveZh": "四一一政变后被杀者之一",
    "roleInArchiveEn": "One of those killed after the April 1927 coup",
    "archiveMentions": [
      {
        "archiveId": "MDL-LIT-001",
        "slugKey": "huang-renke-lujun-jianyu",
        "noteZh": "纪实文学《陆军监狱》记其人：四一一政变后被杀者之一。",
        "noteEn": "Named in the documentary-literature book The Army Prison: One of those killed after the April 1927 coup."
      }
    ],
    "summaryZh": [
      {
        "text": "纪实文学《陆军监狱》记其人：四一一政变后被杀者之一。",
        "origin": "黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第58页（MDL-LIT-001）"
      },
      {"text":"《陆军监狱》第58页原文作“宣中禅”；本馆未查到其人，疑为“宣中华”之误，待考。","origin":"本馆编者说明"}
    ],
    "summaryEn": [
      {
        "text": "Named in the documentary-literature book The Army Prison: One of those killed after the April 1927 coup.",
        "origin": "Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 58 (MDL-LIT-001)"
      },
      {"text":"The Army Prison, p. 58, prints “宣中禅” (Xuan Zhongchan); the archive found no such person and suspects a misprint for Xuan Zhonghua, unconfirmed.","origin":"Editorial note"}
    ],
    "externalLinks": []
  },
  {
    "slug": "qian-yingying",
    "nameZh": "钱莹莹",
    "nameEn": "Qian Yingying",
    "group": "literature-record",
    "wikiStatus": "archive-only",
    "roleInArchiveZh": "钱西樵之女，省医专学生",
    "roleInArchiveEn": "Qian Xiqiao’s daughter, a student at the provincial medical college",
    "archiveMentions": [
      {
        "archiveId": "MDL-LIT-001",
        "slugKey": "huang-renke-lujun-jianyu",
        "noteZh": "纪实文学《陆军监狱》记其人：钱西樵之女，省医专学生。",
        "noteEn": "Named in the documentary-literature book The Army Prison: Qian Xiqiao’s daughter, a student at the provincial medical college."
      }
    ],
    "summaryZh": [
      {
        "text": "纪实文学《陆军监狱》记其人：钱西樵之女，省医专学生。",
        "origin": "黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第58页（MDL-LIT-001）"
      }
    ],
    "summaryEn": [
      {
        "text": "Named in the documentary-literature book The Army Prison: Qian Xiqiao’s daughter, a student at the provincial medical college.",
        "origin": "Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 58 (MDL-LIT-001)"
      }
    ],
    "externalLinks": []
  },
  {
    "slug": "cao-atang",
    "nameZh": "曹阿堂",
    "nameEn": "Cao Atang",
    "group": "literature-record",
    "wikiStatus": 'reference',
    "roleInArchiveZh": "光华火柴厂支部书记，红色恐怖团成员",
    "roleInArchiveEn": "Branch secretary at the Guanghua match factory and member of the Red Terror Corps",
    "archiveMentions": [
      {
        "archiveId": "MDL-LIT-001",
        "slugKey": "huang-renke-lujun-jianyu",
        "noteZh": "纪实文学《陆军监狱》记其人：光华火柴厂支部书记，红色恐怖团成员。",
        "noteEn": "Named in the documentary-literature book The Army Prison: Branch secretary at the Guanghua match factory and member of the Red Terror Corps."
      }
    ],
    "summaryZh": [
      {
        "text": "纪实文学《陆军监狱》记其人：光华火柴厂支部书记，红色恐怖团成员。",
        "origin": "黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第96页（MDL-LIT-001）"
      },
      {"text":"中文维基百科记曹阿堂经浙江省特种刑事法庭判决被杀害。","origin":"维基百科中文版“中国共产党浙江省委员会”条目","originUrl":"https://zh.wikipedia.org/wiki/%E4%B8%AD%E5%9B%BD%E5%85%B1%E4%BA%A7%E5%85%9A%E6%B5%99%E6%B1%9F%E7%9C%81%E5%A7%94%E5%91%98%E4%BC%9A"}
    ],
    "summaryEn": [
      {
        "text": "Named in the documentary-literature book The Army Prison: Branch secretary at the Guanghua match factory and member of the Red Terror Corps.",
        "origin": "Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 96 (MDL-LIT-001)"
      },
      {"text":"Chinese Wikipedia lists Cao Atang among those condemned by the Zhejiang Provincial Special Criminal Court and put to death.","origin":"Chinese Wikipedia, “中国共产党浙江省委员会”","originUrl":"https://zh.wikipedia.org/wiki/%E4%B8%AD%E5%9B%BD%E5%85%B1%E4%BA%A7%E5%85%9A%E6%B5%99%E6%B1%9F%E7%9C%81%E5%A7%94%E5%91%98%E4%BC%9A"}
    ],
    "externalLinks": []
  },
  {
    "slug": "zhou-ding",
    "nameZh": "周定",
    "nameEn": "Zhou Ding",
    lifespanZh: "1897—1927",
    lifespanEn: "1897–1927",
    "group": "literature-record",
    "wikiStatus": 'reference',
    "roleInArchiveZh": "省委特派员，1927年被枪决",
    "roleInArchiveEn": "Provincial committee special commissioner, shot in 1927",
    "archiveMentions": [
      {
        "archiveId": "MDL-LIT-001",
        "slugKey": "huang-renke-lujun-jianyu",
        "noteZh": "纪实文学《陆军监狱》记其人：省委特派员，1927年被枪决。",
        "noteEn": "Named in the documentary-literature book The Army Prison: Provincial committee special commissioner, shot in 1927."
      }
    ],
    "summaryZh": [
      {
        "text": "纪实文学《陆军监狱》记其人：省委特派员，1927年被枪决。",
        "origin": "黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第96页（MDL-LIT-001）"
      },
      {"text":"周定曾任温州南屏小学教师、校长，1926年在上海加入中国共产党，1927年10月任中共浙江省委特派员。","origin":"《【白鹿英烈】周定：封建家庭的革命战士》，温州市鹿城区政府网，2024年10月29日","originUrl":"http://www.lucheng.gov.cn/art/2024/10/29/art_1229824838_59078779.html"},
      {"text":"1927年11月18日，他在温州华盖山麓被枪杀。","origin":"《【白鹿英烈】周定：封建家庭的革命战士》，温州市鹿城区政府网，2024年10月29日","originUrl":"http://www.lucheng.gov.cn/art/2024/10/29/art_1229824838_59078779.html"}
    ],
    "summaryEn": [
      {
        "text": "Named in the documentary-literature book The Army Prison: Provincial committee special commissioner, shot in 1927.",
        "origin": "Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 96 (MDL-LIT-001)"
      },
      {"text":"A teacher and later principal of Nanping Primary School in Wenzhou, Zhou Ding joined the Communist Party in Shanghai in 1926 and became a special commissioner of the Zhejiang Provincial Committee in October 1927.","origin":"“Zhou Ding, revolutionary from a feudal family”, Lucheng District Government of Wenzhou, 29 October 2024","originUrl":"http://www.lucheng.gov.cn/art/2024/10/29/art_1229824838_59078779.html"},
      {"text":"He was shot at the foot of Huagai Hill in Wenzhou on 18 November 1927.","origin":"“Zhou Ding, revolutionary from a feudal family”, Lucheng District Government of Wenzhou, 29 October 2024","originUrl":"http://www.lucheng.gov.cn/art/2024/10/29/art_1229824838_59078779.html"}
    ],
    "externalLinks": []
  },
  {
    "slug": "zheng-jingheng",
    "nameZh": "郑敬衡",
    "nameEn": "Zheng Jingheng",
    "group": "literature-record",
    "wikiStatus": 'reference',
    "roleInArchiveZh": "省委特派员，1927年被枪决",
    "roleInArchiveEn": "Provincial committee special commissioner, shot in 1927",
    "archiveMentions": [
      {
        "archiveId": "MDL-LIT-001",
        "slugKey": "huang-renke-lujun-jianyu",
        "noteZh": "纪实文学《陆军监狱》记其人：省委特派员，1927年被枪决。",
        "noteEn": "Named in the documentary-literature book The Army Prison: Provincial committee special commissioner, shot in 1927."
      }
    ],
    "summaryZh": [
      {
        "text": "纪实文学《陆军监狱》记其人：省委特派员，1927年被枪决。",
        "origin": "黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第96页（MDL-LIT-001）"
      },
      {"text":"1927年10月，郑敬衡与周定一同被中共浙江省委任命为省委特派员，协助王家谟实施浙东暴动计划。","origin":"《【白鹿英烈】周定：封建家庭的革命战士》，温州市鹿城区政府网，2024年10月29日","originUrl":"http://www.lucheng.gov.cn/art/2024/10/29/art_1229824838_59078779.html"}
    ],
    "summaryEn": [
      {
        "text": "Named in the documentary-literature book The Army Prison: Provincial committee special commissioner, shot in 1927.",
        "origin": "Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 96 (MDL-LIT-001)"
      },
      {"text":"In October 1927 the Zhejiang Provincial Committee appointed Zheng Jingheng and Zhou Ding its special commissioners to help Wang Jiamo carry out the planned uprising in eastern Zhejiang.","origin":"“Zhou Ding, revolutionary from a feudal family”, Lucheng District Government of Wenzhou, 29 October 2024","originUrl":"http://www.lucheng.gov.cn/art/2024/10/29/art_1229824838_59078779.html"}
    ],
    "externalLinks": []
  },
  {
    "slug": "zhao-yousheng",
    "nameZh": "赵友生",
    "nameEn": "Zhao Yousheng",
    "group": "literature-record",
    "wikiStatus": 'reference',
    "roleInArchiveZh": "红色恐怖队队长，1927年被捕",
    "roleInArchiveEn": "Captain of the Red Terror squad, arrested in 1927",
    "archiveMentions": [
      {
        "archiveId": "MDL-LIT-001",
        "slugKey": "huang-renke-lujun-jianyu",
        "noteZh": "纪实文学《陆军监狱》记其人：红色恐怖队队长，1927年被捕。",
        "noteEn": "Named in the documentary-literature book The Army Prison: Captain of the Red Terror squad, arrested in 1927."
      }
    ],
    "summaryZh": [
      {
        "text": "纪实文学《陆军监狱》记其人：红色恐怖队队长，1927年被捕。",
        "origin": "黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第96页（MDL-LIT-001）"
      },
      {"text":"《陆军监狱》第96页作“赵友生”，中文维基百科记“红色恐怖团”队长为胡友生，两者异同待考。","origin":"中文维基百科〈中国共产党浙江省委员会〉与《陆军监狱》比勘","originUrl":"https://zh.wikipedia.org/wiki/%E4%B8%AD%E5%9B%BD%E5%85%B1%E4%BA%A7%E5%85%9A%E6%B5%99%E6%B1%9F%E7%9C%81%E5%A7%94%E5%91%98%E4%BC%9A"}
    ],
    "summaryEn": [
      {
        "text": "Named in the documentary-literature book The Army Prison: Captain of the Red Terror squad, arrested in 1927.",
        "origin": "Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 96 (MDL-LIT-001)"
      },
      {"text":"The Army Prison, p. 96, has Zhao Yousheng; Chinese Wikipedia names a Hu Yousheng as captain of the Red Terror Squad. Whether they are the same person is unconfirmed.","origin":"Chinese Wikipedia, “中国共产党浙江省委员会”, compared with The Army Prison","originUrl":"https://zh.wikipedia.org/wiki/%E4%B8%AD%E5%9B%BD%E5%85%B1%E4%BA%A7%E5%85%9A%E6%B5%99%E6%B1%9F%E7%9C%81%E5%A7%94%E5%91%98%E4%BC%9A"}
    ],
    "externalLinks": []
  },
  {
    "slug": "ge-hanchen",
    "nameZh": "葛汉臣",
    "nameEn": "Ge Hanchen",
    "group": "literature-record",
    "wikiStatus": 'reference',
    "roleInArchiveZh": "杭州总工会组织委员，1927年被捕",
    "roleInArchiveEn": "Organization member of the Hangzhou General Labor Union, arrested in 1927",
    "archiveMentions": [
      {
        "archiveId": "MDL-LIT-001",
        "slugKey": "huang-renke-lujun-jianyu",
        "noteZh": "纪实文学《陆军监狱》记其人：杭州总工会组织委员，1927年被捕。",
        "noteEn": "Named in the documentary-literature book The Army Prison: Organization member of the Hangzhou General Labor Union, arrested in 1927."
      }
    ],
    "summaryZh": [
      {
        "text": "纪实文学《陆军监狱》记其人：杭州总工会组织委员，1927年被捕。",
        "origin": "黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第96页（MDL-LIT-001）"
      },
      {"text":"中文维基百科记葛汉臣经浙江省特种刑事法庭判决被杀害。","origin":"维基百科中文版“中国共产党浙江省委员会”条目","originUrl":"https://zh.wikipedia.org/wiki/%E4%B8%AD%E5%9B%BD%E5%85%B1%E4%BA%A7%E5%85%9A%E6%B5%99%E6%B1%9F%E7%9C%81%E5%A7%94%E5%91%98%E4%BC%9A"}
    ],
    "summaryEn": [
      {
        "text": "Named in the documentary-literature book The Army Prison: Organization member of the Hangzhou General Labor Union, arrested in 1927.",
        "origin": "Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 96 (MDL-LIT-001)"
      },
      {"text":"Chinese Wikipedia lists Ge Hanchen among those condemned by the Zhejiang Provincial Special Criminal Court and put to death.","origin":"Chinese Wikipedia, “中国共产党浙江省委员会”","originUrl":"https://zh.wikipedia.org/wiki/%E4%B8%AD%E5%9B%BD%E5%85%B1%E4%BA%A7%E5%85%9A%E6%B5%99%E6%B1%9F%E7%9C%81%E5%A7%94%E5%91%98%E4%BC%9A"}
    ],
    "externalLinks": []
  },
  {
    "slug": "fan-zhongfu",
    "nameZh": "樊仲甫",
    "nameEn": "Fan Zhongfu",
    "group": "literature-record",
    "wikiStatus": 'reference',
    "roleInArchiveZh": "中共宁波县委书记，1928年1月在杭被枪决",
    "roleInArchiveEn": "Secretary of the CCP Ningbo county committee, shot in Hangzhou in January 1928",
    "archiveMentions": [
      {
        "archiveId": "MDL-LIT-001",
        "slugKey": "huang-renke-lujun-jianyu",
        "noteZh": "纪实文学《陆军监狱》记其人：中共宁波县委书记，1928年1月在杭被枪决。",
        "noteEn": "Named in the documentary-literature book The Army Prison: Secretary of the CCP Ningbo county committee, shot in Hangzhou in January 1928."
      }
    ],
    "summaryZh": [
      {
        "text": "纪实文学《陆军监狱》记其人：中共宁波县委书记，1928年1月在杭被枪决。",
        "origin": "黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第97页（MDL-LIT-001）"
      },
      {"text":"中文维基百科记樊仲甫经浙江省特种刑事法庭判决被杀害。","origin":"维基百科中文版“中国共产党浙江省委员会”条目","originUrl":"https://zh.wikipedia.org/wiki/%E4%B8%AD%E5%9B%BD%E5%85%B1%E4%BA%A7%E5%85%9A%E6%B5%99%E6%B1%9F%E7%9C%81%E5%A7%94%E5%91%98%E4%BC%9A"}
    ],
    "summaryEn": [
      {
        "text": "Named in the documentary-literature book The Army Prison: Secretary of the CCP Ningbo county committee, shot in Hangzhou in January 1928.",
        "origin": "Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 97 (MDL-LIT-001)"
      },
      {"text":"Chinese Wikipedia records that Fan Zhongfu was condemned by the Zhejiang Provincial Special Criminal Court and put to death.","origin":"Chinese Wikipedia, “中国共产党浙江省委员会”","originUrl":"https://zh.wikipedia.org/wiki/%E4%B8%AD%E5%9B%BD%E5%85%B1%E4%BA%A7%E5%85%9A%E6%B5%99%E6%B1%9F%E7%9C%81%E5%A7%94%E5%91%98%E4%BC%9A"}
    ],
    "externalLinks": []
  },
  {
    "slug": "zhu-xiaoxun",
    "nameZh": "朱效巡",
    "nameEn": "Zhu Xiaoxun",
    "group": "literature-record",
    "wikiStatus": "archive-only",
    "roleInArchiveZh": "1928年1月在杭被枪决",
    "roleInArchiveEn": "Shot in Hangzhou in January 1928",
    "archiveMentions": [
      {
        "archiveId": "MDL-LIT-001",
        "slugKey": "huang-renke-lujun-jianyu",
        "noteZh": "纪实文学《陆军监狱》记其人：1928年1月在杭被枪决。",
        "noteEn": "Named in the documentary-literature book The Army Prison: Shot in Hangzhou in January 1928."
      }
    ],
    "summaryZh": [
      {
        "text": "纪实文学《陆军监狱》记其人：1928年1月在杭被枪决。",
        "origin": "黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第97页（MDL-LIT-001）"
      }
    ],
    "summaryEn": [
      {
        "text": "Named in the documentary-literature book The Army Prison: Shot in Hangzhou in January 1928.",
        "origin": "Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 97 (MDL-LIT-001)"
      }
    ],
    "externalLinks": []
  },
  {
    "slug": "yu-zhangfa",
    "nameZh": "俞章法",
    "nameEn": "Yu Zhangfa",
    "group": "literature-record",
    "wikiStatus": "archive-only",
    "roleInArchiveZh": "与张秋人同监的囚徒",
    "roleInArchiveEn": "Prisoner held with Zhang Qiuren",
    "archiveMentions": [
      {
        "archiveId": "MDL-LIT-001",
        "slugKey": "huang-renke-lujun-jianyu",
        "noteZh": "纪实文学《陆军监狱》记其人：与张秋人同监的囚徒。",
        "noteEn": "Named in the documentary-literature book The Army Prison: Prisoner held with Zhang Qiuren."
      }
    ],
    "summaryZh": [
      {
        "text": "纪实文学《陆军监狱》记其人：与张秋人同监的囚徒。",
        "origin": "黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第136页（MDL-LIT-001）"
      }
    ],
    "summaryEn": [
      {
        "text": "Named in the documentary-literature book The Army Prison: Prisoner held with Zhang Qiuren.",
        "origin": "Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 136 (MDL-LIT-001)"
      }
    ],
    "externalLinks": []
  },
  {
    "slug": "xue-muqiao",
    "nameZh": "薛暮桥",
    "nameEn": "Xue Muqiao",
    lifespanZh: "1904—2005",
    lifespanEn: "1904–2005",
    "group": "literature-record",
    "wikiStatus": 'wiki',
    "roleInArchiveZh": "与张秋人同睡一铺的狱友，作者的受访者",
    "roleInArchiveEn": "Zhang Qiuren’s bunk-mate, later interviewed by the author",
    "archiveMentions": [
      {
        "archiveId": "MDL-LIT-001",
        "slugKey": "huang-renke-lujun-jianyu",
        "noteZh": "纪实文学《陆军监狱》记其人：与张秋人同睡一铺的狱友，作者的受访者。",
        "noteEn": "Named in the documentary-literature book The Army Prison: Zhang Qiuren’s bunk-mate, later interviewed by the author."
      }
    ],
    "summaryZh": [
      {
        "text": "纪实文学《陆军监狱》记其人：与张秋人同睡一铺的狱友，作者的受访者。",
        "origin": "黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第136页（MDL-LIT-001）"
      },
      {"text":"薛暮桥是江苏无锡人，1927年在杭州参与组织沪杭甬铁路工会，1930年12月保释出狱。","origin":"维基百科中文版“薛暮桥”条目","originUrl":"https://zh.wikipedia.org/wiki/%E8%96%9B%E6%9A%AE%E6%A1%A5"},
      {"text":"他后来成为经济学家，当选中国科学院哲学社会科学学部委员，曾任国家统计局局长。","origin":"维基百科中文版“薛暮桥”条目","originUrl":"https://zh.wikipedia.org/wiki/%E8%96%9B%E6%9A%AE%E6%A1%A5"}
    ],
    "summaryEn": [
      {
        "text": "Named in the documentary-literature book The Army Prison: Zhang Qiuren’s bunk-mate, later interviewed by the author.",
        "origin": "Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 136 (MDL-LIT-001)"
      },
      {"text":"A native of Wuxi, Xue Muqiao helped organise the Shanghai–Hangzhou–Ningbo railway union in Hangzhou in 1927 and was released from prison on bail in December 1930.","origin":"Chinese Wikipedia, “薛暮桥”","originUrl":"https://zh.wikipedia.org/wiki/%E8%96%9B%E6%9A%AE%E6%A1%A5"},
      {"text":"He became a prominent economist, a member of the Chinese Academy of Sciences’ Division of Philosophy and Social Sciences and head of the State Statistical Bureau.","origin":"Chinese Wikipedia, “薛暮桥”","originUrl":"https://zh.wikipedia.org/wiki/%E8%96%9B%E6%9A%AE%E6%A1%A5"}
    ],
    "externalLinks": [
      {"labelZh":"维基百科：薛暮桥","labelEn":"Chinese Wikipedia: 薛暮桥","url":"https://zh.wikipedia.org/wiki/%E8%96%9B%E6%9A%AE%E6%A1%A5","kind":"wikipedia-zh"}
    ]
  },
  {
    "slug": "cao-juren",
    "nameZh": "曹聚仁",
    "nameEn": "Cao Juren",
    lifespanZh: "1900—1972",
    lifespanEn: "1900–1972",
    "group": "literature-record",
    "wikiStatus": 'wiki',
    "roleInArchiveZh": "叶天底的同学",
    "roleInArchiveEn": "Schoolmate of Ye Tiandi",
    "archiveMentions": [
      {
        "archiveId": "MDL-LIT-001",
        "slugKey": "huang-renke-lujun-jianyu",
        "noteZh": "纪实文学《陆军监狱》记其人：叶天底的同学。",
        "noteEn": "Named in the documentary-literature book The Army Prison: Schoolmate of Ye Tiandi."
      }
    ],
    "summaryZh": [
      {
        "text": "纪实文学《陆军监狱》记其人：叶天底的同学。",
        "origin": "黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第137页（MDL-LIT-001）"
      },
      {"text":"曹聚仁是浙江浦江人，1921年毕业于浙江省立第一师范学校，后为作家、记者，1950年起旅居香港。","origin":"维基百科中文版“曹聚仁”条目","originUrl":"https://zh.wikipedia.org/wiki/%E6%9B%B9%E8%81%9A%E4%BB%81"}
    ],
    "summaryEn": [
      {
        "text": "Named in the documentary-literature book The Army Prison: Schoolmate of Ye Tiandi.",
        "origin": "Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 137 (MDL-LIT-001)"
      },
      {"text":"From Pujiang in Zhejiang, Cao Juren graduated from Zhejiang First Normal School in 1921, became a writer and journalist, and lived in Hong Kong from 1950.","origin":"Chinese Wikipedia, “曹聚仁”","originUrl":"https://zh.wikipedia.org/wiki/%E6%9B%B9%E8%81%9A%E4%BB%81"}
    ],
    "externalLinks": [
      {"labelZh":"维基百科：曹聚仁","labelEn":"Chinese Wikipedia: 曹聚仁","url":"https://zh.wikipedia.org/wiki/%E6%9B%B9%E8%81%9A%E4%BB%81","kind":"wikipedia-zh"}
    ]
  },
  {
    "slug": "cheng-yangzhi",
    "nameZh": "程仰之",
    "nameEn": "Cheng Yangzhi",
    "group": "literature-record",
    "wikiStatus": "archive-only",
    "roleInArchiveZh": "叶天底的同学",
    "roleInArchiveEn": "Schoolmate of Ye Tiandi",
    "archiveMentions": [
      {
        "archiveId": "MDL-LIT-001",
        "slugKey": "huang-renke-lujun-jianyu",
        "noteZh": "纪实文学《陆军监狱》记其人：叶天底的同学。",
        "noteEn": "Named in the documentary-literature book The Army Prison: Schoolmate of Ye Tiandi."
      }
    ],
    "summaryZh": [
      {
        "text": "纪实文学《陆军监狱》记其人：叶天底的同学。",
        "origin": "黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第137页（MDL-LIT-001）"
      }
    ],
    "summaryEn": [
      {
        "text": "Named in the documentary-literature book The Army Prison: Schoolmate of Ye Tiandi.",
        "origin": "Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 137 (MDL-LIT-001)"
      }
    ],
    "externalLinks": []
  },
  {
    "slug": "wu-shutian",
    "nameZh": "吴曙天",
    "nameEn": "Wu Shutian",
    "group": "literature-record",
    "wikiStatus": "archive-only",
    "roleInArchiveZh": "叶天底曾托人为其谋小学教职",
    "roleInArchiveEn": "Person for whom Ye Tiandi sought a teaching post",
    "archiveMentions": [
      {
        "archiveId": "MDL-LIT-001",
        "slugKey": "huang-renke-lujun-jianyu",
        "noteZh": "纪实文学《陆军监狱》记其人：叶天底曾托人为其谋小学教职。",
        "noteEn": "Named in the documentary-literature book The Army Prison: Person for whom Ye Tiandi sought a teaching post."
      }
    ],
    "summaryZh": [
      {
        "text": "纪实文学《陆军监狱》记其人：叶天底曾托人为其谋小学教职。",
        "origin": "黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第137页（MDL-LIT-001）"
      }
    ],
    "summaryEn": [
      {
        "text": "Named in the documentary-literature book The Army Prison: Person for whom Ye Tiandi sought a teaching post.",
        "origin": "Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 137 (MDL-LIT-001)"
      }
    ],
    "externalLinks": []
  },
  {
    "slug": "zhang-jinbiao",
    "nameZh": "张金表",
    "nameEn": "Zhang Jinbiao",
    "group": "literature-record",
    "wikiStatus": "archive-only",
    "roleInArchiveZh": "张秋人的大哥",
    "roleInArchiveEn": "Zhang Qiuren’s eldest brother",
    "archiveMentions": [
      {
        "archiveId": "MDL-LIT-001",
        "slugKey": "huang-renke-lujun-jianyu",
        "noteZh": "纪实文学《陆军监狱》记其人：张秋人的大哥。",
        "noteEn": "Named in the documentary-literature book The Army Prison: Zhang Qiuren’s eldest brother."
      }
    ],
    "summaryZh": [
      {
        "text": "纪实文学《陆军监狱》记其人：张秋人的大哥。",
        "origin": "黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第138页（MDL-LIT-001）"
      }
    ],
    "summaryEn": [
      {
        "text": "Named in the documentary-literature book The Army Prison: Zhang Qiuren’s eldest brother.",
        "origin": "Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 138 (MDL-LIT-001)"
      }
    ],
    "externalLinks": []
  },
  {
    "slug": "zhang-yinbiao",
    "nameZh": "张银表",
    "nameEn": "Zhang Yinbiao",
    "group": "literature-record",
    "wikiStatus": "archive-only",
    "roleInArchiveZh": "张秋人的二哥",
    "roleInArchiveEn": "Zhang Qiuren’s second brother",
    "archiveMentions": [
      {
        "archiveId": "MDL-LIT-001",
        "slugKey": "huang-renke-lujun-jianyu",
        "noteZh": "纪实文学《陆军监狱》记其人：张秋人的二哥。",
        "noteEn": "Named in the documentary-literature book The Army Prison: Zhang Qiuren’s second brother."
      }
    ],
    "summaryZh": [
      {
        "text": "纪实文学《陆军监狱》记其人：张秋人的二哥。",
        "origin": "黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第138页（MDL-LIT-001）"
      }
    ],
    "summaryEn": [
      {
        "text": "Named in the documentary-literature book The Army Prison: Zhang Qiuren’s second brother.",
        "origin": "Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 138 (MDL-LIT-001)"
      }
    ],
    "externalLinks": []
  },
  {
    "slug": "dai-jitao",
    "nameZh": "戴季陶",
    "nameEn": "Dai Jitao",
    lifespanZh: "1891—1949",
    lifespanEn: "1891–1949",
    "group": "literature-record",
    "wikiStatus": 'wiki',
    "roleInArchiveZh": "曾致电营救张秋人",
    "roleInArchiveEn": "Telegraphed in an attempt to save Zhang Qiuren",
    "archiveMentions": [
      {
        "archiveId": "MDL-LIT-001",
        "slugKey": "huang-renke-lujun-jianyu",
        "noteZh": "纪实文学《陆军监狱》记其人：曾致电营救张秋人。",
        "noteEn": "Named in the documentary-literature book The Army Prison: Telegraphed in an attempt to save Zhang Qiuren."
      }
    ],
    "summaryZh": [
      {
        "text": "纪实文学《陆军监狱》记其人：曾致电营救张秋人。",
        "origin": "黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第138页（MDL-LIT-001）"
      },
      {"text":"戴季陶原籍浙江吴兴，国民党元老，曾任考试院院长。","origin":"维基百科中文版“戴季陶”条目","originUrl":"https://zh.wikipedia.org/wiki/%E6%88%B4%E5%AD%A3%E9%99%B6"}
    ],
    "summaryEn": [
      {
        "text": "Named in the documentary-literature book The Army Prison: Telegraphed in an attempt to save Zhang Qiuren.",
        "origin": "Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 138 (MDL-LIT-001)"
      },
      {"text":"A Kuomintang elder whose ancestral home was Wuxing in Zhejiang, Dai Jitao went on to head the Examination Yuan.","origin":"Chinese Wikipedia, “戴季陶”","originUrl":"https://zh.wikipedia.org/wiki/%E6%88%B4%E5%AD%A3%E9%99%B6"}
    ],
    "externalLinks": [
      {"labelZh":"维基百科：戴季陶","labelEn":"Chinese Wikipedia: 戴季陶","url":"https://zh.wikipedia.org/wiki/%E6%88%B4%E5%AD%A3%E9%99%B6","kind":"wikipedia-zh"}
    ]
  },
  {
    "slug": "ye-huanwei",
    "nameZh": "叶焕蔚",
    "nameEn": "Ye Huanwei",
    "group": "literature-record",
    "wikiStatus": "archive-only",
    "roleInArchiveZh": "叶天底死后向母亲隐瞒其死讯者",
    "roleInArchiveEn": "Kept the news of Ye Tiandi’s death from his mother",
    "archiveMentions": [
      {
        "archiveId": "MDL-LIT-001",
        "slugKey": "huang-renke-lujun-jianyu",
        "noteZh": "纪实文学《陆军监狱》记其人：叶天底死后向母亲隐瞒其死讯者。",
        "noteEn": "Named in the documentary-literature book The Army Prison: Kept the news of Ye Tiandi’s death from his mother."
      }
    ],
    "summaryZh": [
      {
        "text": "纪实文学《陆军监狱》记其人：叶天底死后向母亲隐瞒其死讯者。",
        "origin": "黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第138页（MDL-LIT-001）"
      }
    ],
    "summaryEn": [
      {
        "text": "Named in the documentary-literature book The Army Prison: Kept the news of Ye Tiandi’s death from his mother.",
        "origin": "Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 138 (MDL-LIT-001)"
      }
    ],
    "externalLinks": []
  },
  {
    "slug": "dai-xuenan",
    "nameZh": "戴学南",
    "nameEn": "Dai Xuenan",
    "group": "literature-record",
    "wikiStatus": "archive-only",
    "roleInArchiveZh": "陆军监狱女监囚徒",
    "roleInArchiveEn": "Prisoner in the women’s section of the Army Prison",
    "archiveMentions": [
      {
        "archiveId": "MDL-LIT-001",
        "slugKey": "huang-renke-lujun-jianyu",
        "noteZh": "纪实文学《陆军监狱》记其人：陆军监狱女监囚徒。",
        "noteEn": "Named in the documentary-literature book The Army Prison: Prisoner in the women’s section of the Army Prison."
      }
    ],
    "summaryZh": [
      {
        "text": "纪实文学《陆军监狱》记其人：陆军监狱女监囚徒。",
        "origin": "黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第166页（MDL-LIT-001）"
      }
    ],
    "summaryEn": [
      {
        "text": "Named in the documentary-literature book The Army Prison: Prisoner in the women’s section of the Army Prison.",
        "origin": "Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 166 (MDL-LIT-001)"
      }
    ],
    "externalLinks": []
  },
  {
    "slug": "gong-huizhen",
    "nameZh": "龚惠珍",
    "nameEn": "Gong Huizhen",
    "group": "literature-record",
    "wikiStatus": "archive-only",
    "roleInArchiveZh": "戴学南的学生，探监时被捕",
    "roleInArchiveEn": "Dai Xuenan’s pupil, arrested while visiting her",
    "archiveMentions": [
      {
        "archiveId": "MDL-LIT-001",
        "slugKey": "huang-renke-lujun-jianyu",
        "noteZh": "纪实文学《陆军监狱》记其人：戴学南的学生，探监时被捕。",
        "noteEn": "Named in the documentary-literature book The Army Prison: Dai Xuenan’s pupil, arrested while visiting her."
      }
    ],
    "summaryZh": [
      {
        "text": "纪实文学《陆军监狱》记其人：戴学南的学生，探监时被捕。",
        "origin": "黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第166页（MDL-LIT-001）"
      }
    ],
    "summaryEn": [
      {
        "text": "Named in the documentary-literature book The Army Prison: Dai Xuenan’s pupil, arrested while visiting her.",
        "origin": "Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 166 (MDL-LIT-001)"
      }
    ],
    "externalLinks": []
  },
  {
    "slug": "shen-bin",
    "nameZh": "沈彬",
    "nameEn": "Shen Bin",
    "group": "literature-record",
    "wikiStatus": "archive-only",
    "roleInArchiveZh": "CY杭州地委秘书，女监囚徒",
    "roleInArchiveEn": "Secretary of the Hangzhou Youth League committee, held in the women’s section",
    "archiveMentions": [
      {
        "archiveId": "MDL-LIT-001",
        "slugKey": "huang-renke-lujun-jianyu",
        "noteZh": "纪实文学《陆军监狱》记其人：CY杭州地委秘书，女监囚徒。",
        "noteEn": "Named in the documentary-literature book The Army Prison: Secretary of the Hangzhou Youth League committee, held in the women’s section."
      }
    ],
    "summaryZh": [
      {
        "text": "纪实文学《陆军监狱》记其人：CY杭州地委秘书，女监囚徒。",
        "origin": "黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第166页（MDL-LIT-001）"
      }
    ],
    "summaryEn": [
      {
        "text": "Named in the documentary-literature book The Army Prison: Secretary of the Hangzhou Youth League committee, held in the women’s section.",
        "origin": "Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 166 (MDL-LIT-001)"
      }
    ],
    "externalLinks": []
  },
  {
    "slug": "jia-nanpo",
    "nameZh": "贾南坡",
    "nameEn": "Jia Nanpo",
    "group": "literature-record",
    "wikiStatus": "archive-only",
    "roleInArchiveZh": "原名方国迪，CY杭州地委宣传部长",
    "roleInArchiveEn": "Born Fang Guodi; propaganda head of the Hangzhou Youth League committee",
    "archiveMentions": [
      {
        "archiveId": "MDL-LIT-001",
        "slugKey": "huang-renke-lujun-jianyu",
        "noteZh": "纪实文学《陆军监狱》记其人：原名方国迪，CY杭州地委宣传部长。",
        "noteEn": "Named in the documentary-literature book The Army Prison: Born Fang Guodi; propaganda head of the Hangzhou Youth League committee."
      }
    ],
    "summaryZh": [
      {
        "text": "纪实文学《陆军监狱》记其人：原名方国迪，CY杭州地委宣传部长。",
        "origin": "黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第166页（MDL-LIT-001）"
      }
    ],
    "summaryEn": [
      {
        "text": "Named in the documentary-literature book The Army Prison: Born Fang Guodi; propaganda head of the Hangzhou Youth League committee.",
        "origin": "Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 166 (MDL-LIT-001)"
      }
    ],
    "externalLinks": []
  },
  {
    "slug": "wu-fengying",
    "nameZh": "邬凤英",
    "nameEn": "Wu Fengying",
    "group": "literature-record",
    "wikiStatus": "archive-only",
    "roleInArchiveZh": "赵济猛之妻，同时在押",
    "roleInArchiveEn": "Zhao Jimeng’s wife, held at the same time",
    "archiveMentions": [
      {
        "archiveId": "MDL-LIT-001",
        "slugKey": "huang-renke-lujun-jianyu",
        "noteZh": "纪实文学《陆军监狱》记其人：赵济猛之妻，同时在押。",
        "noteEn": "Named in the documentary-literature book The Army Prison: Zhao Jimeng’s wife, held at the same time."
      }
    ],
    "summaryZh": [
      {
        "text": "纪实文学《陆军监狱》记其人：赵济猛之妻，同时在押。",
        "origin": "黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第166页（MDL-LIT-001）"
      }
    ],
    "summaryEn": [
      {
        "text": "Named in the documentary-literature book The Army Prison: Zhao Jimeng’s wife, held at the same time.",
        "origin": "Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 166 (MDL-LIT-001)"
      }
    ],
    "externalLinks": []
  },
  {
    "slug": "jiang-zhi",
    "nameZh": "蒋治",
    "nameEn": "Jiang Zhi",
    "group": "literature-record",
    "wikiStatus": "archive-only",
    "roleInArchiveZh": "与妻子李翠兰同时在押",
    "roleInArchiveEn": "Held at the same time as his wife Li Cuilan",
    "archiveMentions": [
      {
        "archiveId": "MDL-LIT-001",
        "slugKey": "huang-renke-lujun-jianyu",
        "noteZh": "纪实文学《陆军监狱》记其人：与妻子李翠兰同时在押。",
        "noteEn": "Named in the documentary-literature book The Army Prison: Held at the same time as his wife Li Cuilan."
      }
    ],
    "summaryZh": [
      {
        "text": "纪实文学《陆军监狱》记其人：与妻子李翠兰同时在押。",
        "origin": "黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第166页（MDL-LIT-001）"
      }
    ],
    "summaryEn": [
      {
        "text": "Named in the documentary-literature book The Army Prison: Held at the same time as his wife Li Cuilan.",
        "origin": "Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 166 (MDL-LIT-001)"
      }
    ],
    "externalLinks": []
  },
  {
    "slug": "li-cuilan",
    "nameZh": "李翠兰",
    "nameEn": "Li Cuilan",
    "group": "literature-record",
    "wikiStatus": "archive-only",
    "roleInArchiveZh": "蒋治之妻，同时在押",
    "roleInArchiveEn": "Jiang Zhi’s wife, held at the same time",
    "archiveMentions": [
      {
        "archiveId": "MDL-LIT-001",
        "slugKey": "huang-renke-lujun-jianyu",
        "noteZh": "纪实文学《陆军监狱》记其人：蒋治之妻，同时在押。",
        "noteEn": "Named in the documentary-literature book The Army Prison: Jiang Zhi’s wife, held at the same time."
      }
    ],
    "summaryZh": [
      {
        "text": "纪实文学《陆军监狱》记其人：蒋治之妻，同时在押。",
        "origin": "黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第166页（MDL-LIT-001）"
      }
    ],
    "summaryEn": [
      {
        "text": "Named in the documentary-literature book The Army Prison: Jiang Zhi’s wife, held at the same time.",
        "origin": "Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 166 (MDL-LIT-001)"
      }
    ],
    "externalLinks": []
  },
  {
    "slug": "zhao-die",
    "nameZh": "赵嫡娥",
    "nameEn": "Zhao Di’e",
    "group": "literature-record",
    "wikiStatus": "archive-only",
    "roleInArchiveZh": "永康县妇女协会筹备委员，死于陆军监狱",
    "roleInArchiveEn": "Member preparing the Yongkang women’s association; died in the Army Prison",
    "archiveMentions": [
      {
        "archiveId": "MDL-LIT-001",
        "slugKey": "huang-renke-lujun-jianyu",
        "noteZh": "纪实文学《陆军监狱》记其人：永康县妇女协会筹备委员，死于陆军监狱。",
        "noteEn": "Named in the documentary-literature book The Army Prison: Member preparing the Yongkang women’s association; died in the Army Prison."
      }
    ],
    "summaryZh": [
      {
        "text": "纪实文学《陆军监狱》记其人：永康县妇女协会筹备委员，死于陆军监狱。",
        "origin": "黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第166页（MDL-LIT-001）"
      }
    ],
    "summaryEn": [
      {
        "text": "Named in the documentary-literature book The Army Prison: Member preparing the Yongkang women’s association; died in the Army Prison.",
        "origin": "Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 166 (MDL-LIT-001)"
      }
    ],
    "externalLinks": []
  },
  {
    "slug": "shi-aiyun",
    "nameZh": "石爱云",
    "nameEn": "Shi Aiyun",
    "group": "literature-record",
    "wikiStatus": 'reference',
    "roleInArchiveZh": "前省委妇女部长，叛变后关押于女监",
    "roleInArchiveEn": "Former head of the provincial committee’s women’s department, held after turning informer",
    "archiveMentions": [
      {
        "archiveId": "MDL-LIT-001",
        "slugKey": "huang-renke-lujun-jianyu",
        "noteZh": "纪实文学《陆军监狱》记其人：前省委妇女部长，叛变后关押于女监。",
        "noteEn": "Named in the documentary-literature book The Army Prison: Former head of the provincial committee’s women’s department, held after turning informer."
      }
    ],
    "summaryZh": [
      {
        "text": "纪实文学《陆军监狱》记其人：前省委妇女部长，叛变后关押于女监。",
        "origin": "黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第166页（MDL-LIT-001）"
      },
      {"text":"1927年9月下旬中共浙江省委改选，石爱云当选省委委员，并在9月28日的分工中负责妇女部。","origin":"维基百科中文版“中国共产党浙江省委员会”条目","originUrl":"https://zh.wikipedia.org/wiki/%E4%B8%AD%E5%9B%BD%E5%85%B1%E4%BA%A7%E5%85%9A%E6%B5%99%E6%B1%9F%E7%9C%81%E5%A7%94%E5%91%98%E4%BC%9A"}
    ],
    "summaryEn": [
      {
        "text": "Named in the documentary-literature book The Army Prison: Former head of the provincial committee’s women’s department, held after turning informer.",
        "origin": "Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 166 (MDL-LIT-001)"
      },
      {"text":"When the Zhejiang Provincial Committee was re-elected in late September 1927, Shi Aiyun became a member and on 28 September was put in charge of its women’s department.","origin":"Chinese Wikipedia, “中国共产党浙江省委员会”","originUrl":"https://zh.wikipedia.org/wiki/%E4%B8%AD%E5%9B%BD%E5%85%B1%E4%BA%A7%E5%85%9A%E6%B5%99%E6%B1%9F%E7%9C%81%E5%A7%94%E5%91%98%E4%BC%9A"}
    ],
    "externalLinks": []
  },
  {
    "slug": "luo-gengmo",
    "nameZh": "骆耕漠",
    "nameEn": "Luo Gengmo",
    lifespanZh: "1908—2008",
    lifespanEn: "1908–2008",
    "group": "literature-record",
    "wikiStatus": 'wiki',
    "roleInArchiveZh": "陆军监狱幸存者，作者的受访者",
    "roleInArchiveEn": "Survivor of the Army Prison interviewed by the author",
    "archiveMentions": [
      {
        "archiveId": "MDL-LIT-001",
        "slugKey": "huang-renke-lujun-jianyu",
        "noteZh": "纪实文学《陆军监狱》记其人：陆军监狱幸存者，作者的受访者。",
        "noteEn": "Named in the documentary-literature book The Army Prison: Survivor of the Army Prison interviewed by the author."
      }
    ],
    "summaryZh": [
      {
        "text": "纪实文学《陆军监狱》记其人：陆军监狱幸存者，作者的受访者。",
        "origin": "黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第364页（MDL-LIT-001）"
      },
      {"text":"骆耕漠原名丁士通，浙江於潜人，四一二事件后被捕，关押在杭州小车桥浙江陆军监狱。","origin":"维基百科中文版“骆耕漠”条目","originUrl":"https://zh.wikipedia.org/wiki/%E9%AA%86%E8%80%95%E6%BC%A0"},
      {"text":"他后来成为经济学家，曾任国家计划委员会副主任，1955年当选中国科学院学部委员。","origin":"维基百科中文版“骆耕漠”条目","originUrl":"https://zh.wikipedia.org/wiki/%E9%AA%86%E8%80%95%E6%BC%A0"}
    ],
    "summaryEn": [
      {
        "text": "Named in the documentary-literature book The Army Prison: Survivor of the Army Prison interviewed by the author.",
        "origin": "Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 364 (MDL-LIT-001)"
      },
      {"text":"Born Ding Shitong in Yuqian, Zhejiang, Luo Gengmo was arrested after the April 12 purge and held in the Zhejiang Army Prison at Xiaocheqiao, Hangzhou.","origin":"Chinese Wikipedia, “骆耕漠”","originUrl":"https://zh.wikipedia.org/wiki/%E9%AA%86%E8%80%95%E6%BC%A0"},
      {"text":"He became an economist, served as a vice-chairman of the State Planning Commission and was elected to the Chinese Academy of Sciences’ academic division in 1955.","origin":"Chinese Wikipedia, “骆耕漠”","originUrl":"https://zh.wikipedia.org/wiki/%E9%AA%86%E8%80%95%E6%BC%A0"}
    ],
    "externalLinks": [
      {"labelZh":"维基百科：骆耕漠","labelEn":"Chinese Wikipedia: 骆耕漠","url":"https://zh.wikipedia.org/wiki/%E9%AA%86%E8%80%95%E6%BC%A0","kind":"wikipedia-zh"}
    ]
  },
  {
    "slug": "zhang-chongwen",
    "nameZh": "张崇文",
    "nameEn": "Zhang Chongwen",
    lifespanZh: "1906—1995",
    lifespanEn: "1906–1995",
    "group": "literature-record",
    "wikiStatus": 'wiki',
    "roleInArchiveZh": "陆军监狱幸存者，作者的受访者",
    "roleInArchiveEn": "Survivor of the Army Prison interviewed by the author",
    "archiveMentions": [
      {
        "archiveId": "MDL-LIT-001",
        "slugKey": "huang-renke-lujun-jianyu",
        "noteZh": "纪实文学《陆军监狱》记其人：陆军监狱幸存者，作者的受访者。",
        "noteEn": "Named in the documentary-literature book The Army Prison: Survivor of the Army Prison interviewed by the author."
      }
    ],
    "summaryZh": [
      {
        "text": "纪实文学《陆军监狱》记其人：陆军监狱幸存者，作者的受访者。",
        "origin": "黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第364页（MDL-LIT-001）"
      },
      {"text":"张崇文是浙江临海人，1930年11月任中共杭州中心县委组织委员时被捕，关入浙江陆军监狱，先后任狱中党支部委员、书记，1937年出狱。","origin":"《张崇文的两副象棋》，澎湃新闻·澎湃号","originUrl":"https://www.thepaper.cn/newsDetail_forward_12033184"},
      {"text":"1955年他被授予中国人民解放军少将军衔。","origin":"维基百科中文版“张崇文”条目","originUrl":"https://zh.wikipedia.org/wiki/%E5%BC%A0%E5%B4%87%E6%96%87"}
    ],
    "summaryEn": [
      {
        "text": "Named in the documentary-literature book The Army Prison: Survivor of the Army Prison interviewed by the author.",
        "origin": "Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 364 (MDL-LIT-001)"
      },
      {"text":"A native of Linhai, Zhang Chongwen was arrested in November 1930 while organisation commissioner of the Party’s Hangzhou central county committee, served as member and then secretary of the Party branch inside the Army Prison, and was released in 1937.","origin":"“Zhang Chongwen’s two chess sets”, The Paper (government-affairs channel)","originUrl":"https://www.thepaper.cn/newsDetail_forward_12033184"},
      {"text":"He was made a major general of the People’s Liberation Army in 1955.","origin":"Chinese Wikipedia, “张崇文”","originUrl":"https://zh.wikipedia.org/wiki/%E5%BC%A0%E5%B4%87%E6%96%87"}
    ],
    "externalLinks": [
      {"labelZh":"维基百科：张崇文","labelEn":"Chinese Wikipedia: 张崇文","url":"https://zh.wikipedia.org/wiki/%E5%BC%A0%E5%B4%87%E6%96%87","kind":"wikipedia-zh"}
    ]
  },
  {
    "slug": "xu-xuehan",
    "nameZh": "徐雪寒",
    "nameEn": "Xu Xuehan",
    lifespanZh: "1911—2005",
    lifespanEn: "1911–2005",
    "group": "literature-record",
    "wikiStatus": 'wiki',
    "roleInArchiveZh": "陆军监狱幸存者，作者的受访者",
    "roleInArchiveEn": "Survivor of the Army Prison interviewed by the author",
    "archiveMentions": [
      {
        "archiveId": "MDL-LIT-001",
        "slugKey": "huang-renke-lujun-jianyu",
        "noteZh": "纪实文学《陆军监狱》记其人：陆军监狱幸存者，作者的受访者。",
        "noteEn": "Named in the documentary-literature book The Army Prison: Survivor of the Army Prison interviewed by the author."
      }
    ],
    "summaryZh": [
      {
        "text": "纪实文学《陆军监狱》记其人：陆军监狱幸存者，作者的受访者。",
        "origin": "黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第364页（MDL-LIT-001）"
      },
      {"text":"徐雪寒原名徐汉臣，浙江慈溪人，1926年在宁波加入中国共产党。","origin":"维基百科中文版“徐雪寒”条目","originUrl":"https://zh.wikipedia.org/wiki/%E5%BE%90%E9%9B%AA%E5%AF%92"},
      {"text":"他后来创办新知书店，1949年后曾任对外贸易部副部长，是知名经济学家。","origin":"维基百科中文版“徐雪寒”条目","originUrl":"https://zh.wikipedia.org/wiki/%E5%BE%90%E9%9B%AA%E5%AF%92"}
    ],
    "summaryEn": [
      {
        "text": "Named in the documentary-literature book The Army Prison: Survivor of the Army Prison interviewed by the author.",
        "origin": "Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 364 (MDL-LIT-001)"
      },
      {"text":"Born Xu Hanchen in Cixi, Zhejiang, Xu Xuehan joined the Communist Party in Ningbo in 1926.","origin":"Chinese Wikipedia, “徐雪寒”","originUrl":"https://zh.wikipedia.org/wiki/%E5%BE%90%E9%9B%AA%E5%AF%92"},
      {"text":"He later founded the Xinzhi Bookstore, served after 1949 as a vice-minister of foreign trade and became a well-known economist.","origin":"Chinese Wikipedia, “徐雪寒”","originUrl":"https://zh.wikipedia.org/wiki/%E5%BE%90%E9%9B%AA%E5%AF%92"}
    ],
    "externalLinks": [
      {"labelZh":"维基百科：徐雪寒","labelEn":"Chinese Wikipedia: 徐雪寒","url":"https://zh.wikipedia.org/wiki/%E5%BE%90%E9%9B%AA%E5%AF%92","kind":"wikipedia-zh"}
    ]
  },
  {
    "slug": "zhuang-qidong",
    "nameZh": "庄启东",
    "nameEn": "Zhuang Qidong",
    "group": "literature-record",
    "wikiStatus": "archive-only",
    "roleInArchiveZh": "陆军监狱幸存者，作者的受访者",
    "roleInArchiveEn": "Survivor of the Army Prison interviewed by the author",
    "archiveMentions": [
      {
        "archiveId": "MDL-LIT-001",
        "slugKey": "huang-renke-lujun-jianyu",
        "noteZh": "纪实文学《陆军监狱》记其人：陆军监狱幸存者，作者的受访者。",
        "noteEn": "Named in the documentary-literature book The Army Prison: Survivor of the Army Prison interviewed by the author."
      }
    ],
    "summaryZh": [
      {
        "text": "纪实文学《陆军监狱》记其人：陆军监狱幸存者，作者的受访者。",
        "origin": "黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第364页（MDL-LIT-001）"
      }
    ],
    "summaryEn": [
      {
        "text": "Named in the documentary-literature book The Army Prison: Survivor of the Army Prison interviewed by the author.",
        "origin": "Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 364 (MDL-LIT-001)"
      }
    ],
    "externalLinks": []
  },
  {
    "slug": "chen-liu",
    "nameZh": "陈流",
    "nameEn": "Chen Liu",
    "group": "literature-record",
    "wikiStatus": "archive-only",
    "roleInArchiveZh": "陆军监狱幸存者，作者的受访者",
    "roleInArchiveEn": "Survivor of the Army Prison interviewed by the author",
    "archiveMentions": [
      {
        "archiveId": "MDL-LIT-001",
        "slugKey": "huang-renke-lujun-jianyu",
        "noteZh": "纪实文学《陆军监狱》记其人：陆军监狱幸存者，作者的受访者。",
        "noteEn": "Named in the documentary-literature book The Army Prison: Survivor of the Army Prison interviewed by the author."
      }
    ],
    "summaryZh": [
      {
        "text": "纪实文学《陆军监狱》记其人：陆军监狱幸存者，作者的受访者。",
        "origin": "黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第364页（MDL-LIT-001）"
      }
    ],
    "summaryEn": [
      {
        "text": "Named in the documentary-literature book The Army Prison: Survivor of the Army Prison interviewed by the author.",
        "origin": "Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 364 (MDL-LIT-001)"
      }
    ],
    "externalLinks": []
  },
  {
    "slug": "su-zhongchang",
    "nameZh": "苏中常",
    "nameEn": "Su Zhongchang",
    lifespanZh: "1908—1995",
    lifespanEn: "1908–1995",
    "group": "literature-record",
    "wikiStatus": 'wiki',
    "roleInArchiveZh": "陆军监狱幸存者，作者的受访者",
    "roleInArchiveEn": "Survivor of the Army Prison interviewed by the author",
    "archiveMentions": [
      {
        "archiveId": "MDL-LIT-001",
        "slugKey": "huang-renke-lujun-jianyu",
        "noteZh": "纪实文学《陆军监狱》记其人：陆军监狱幸存者，作者的受访者。",
        "noteEn": "Named in the documentary-literature book The Army Prison: Survivor of the Army Prison interviewed by the author."
      }
    ],
    "summaryZh": [
      {
        "text": "纪实文学《陆军监狱》记其人：陆军监狱幸存者，作者的受访者。",
        "origin": "黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第364页（MDL-LIT-001）"
      },
      {"text":"苏中常即学者苏渊雷（原名中常），浙江平阳人，1926年加入中国共产党，四一二政变中被判刑，1933年6月保释出狱后改名苏渊雷。","origin":"维基百科中文版“苏渊雷”条目","originUrl":"https://zh.wikipedia.org/wiki/%E8%8B%8F%E6%B8%8A%E9%9B%B7"},
      {"text":"他后来任华东师范大学历史系教授，研究文学、史学、哲学与佛学。","origin":"维基百科中文版“苏渊雷”条目","originUrl":"https://zh.wikipedia.org/wiki/%E8%8B%8F%E6%B8%8A%E9%9B%B7"}
    ],
    "summaryEn": [
      {
        "text": "Named in the documentary-literature book The Army Prison: Survivor of the Army Prison interviewed by the author.",
        "origin": "Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 364 (MDL-LIT-001)"
      },
      {"text":"Su Zhongchang is the scholar Su Yuanlei (born Su Zhongchang) of Pingyang, who joined the Communist Party in 1926, was sentenced in the 1927 purge and took the name Yuanlei after his release on bail in June 1933.","origin":"Chinese Wikipedia, “苏渊雷”","originUrl":"https://zh.wikipedia.org/wiki/%E8%8B%8F%E6%B8%8A%E9%9B%B7"},
      {"text":"He later became a history professor at East China Normal University, writing on literature, history, philosophy and Buddhism.","origin":"Chinese Wikipedia, “苏渊雷”","originUrl":"https://zh.wikipedia.org/wiki/%E8%8B%8F%E6%B8%8A%E9%9B%B7"}
    ],
    "externalLinks": [
      {"labelZh":"维基百科：苏渊雷","labelEn":"Chinese Wikipedia: 苏渊雷","url":"https://zh.wikipedia.org/wiki/%E8%8B%8F%E6%B8%8A%E9%9B%B7","kind":"wikipedia-zh"}
    ]
  },
  {
    "slug": "zhang-xuehen",
    "nameZh": "张雪痕",
    "nameEn": "Zhang Xuehen",
    lifespanZh: "1910—？",
    lifespanEn: "1910–？",
    "group": "literature-record",
    "wikiStatus": 'reference',
    "roleInArchiveZh": "陆军监狱幸存者，作者的受访者",
    "roleInArchiveEn": "Survivor of the Army Prison interviewed by the author",
    "archiveMentions": [
      {
        "archiveId": "MDL-LIT-001",
        "slugKey": "huang-renke-lujun-jianyu",
        "noteZh": "纪实文学《陆军监狱》记其人：陆军监狱幸存者，作者的受访者。",
        "noteEn": "Named in the documentary-literature book The Army Prison: Survivor of the Army Prison interviewed by the author."
      }
    ],
    "summaryZh": [
      {
        "text": "纪实文学《陆军监狱》记其人：陆军监狱幸存者，作者的受访者。",
        "origin": "黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第364页（MDL-LIT-001）"
      },
      {"text":"张雪痕原名张亨淇，浙江象山人，1927年4月加入中国共产党，后任中共定海独立支部书记，不久在宁波被捕，解往杭州陆军监狱。","origin":"《张雪痕(1910-？)》，《今日普陀》第4版，2025年4月16日","originUrl":"http://paper.cztvcloud.com/jrpt/pc/content/202504/16/content_543923.html"},
      {"text":"他初判无期徒刑，1932年改判8年，1940年获释。","origin":"《张雪痕(1910-？)》，《今日普陀》第4版，2025年4月16日","originUrl":"http://paper.cztvcloud.com/jrpt/pc/content/202504/16/content_543923.html"}
    ],
    "summaryEn": [
      {
        "text": "Named in the documentary-literature book The Army Prison: Survivor of the Army Prison interviewed by the author.",
        "origin": "Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 364 (MDL-LIT-001)"
      },
      {"text":"Born Zhang Hengqi in Xiangshan, Zhang Xuehen joined the Communist Party in April 1927, led its independent branch in Dinghai, and was soon arrested in Ningbo and sent to the army prison in Hangzhou.","origin":"“Zhang Xuehen (1910–?)”, Jinri Putuo newspaper, p. 4, 16 April 2025","originUrl":"http://paper.cztvcloud.com/jrpt/pc/content/202504/16/content_543923.html"},
      {"text":"Sentenced to life, he had the term reduced on appeal to eight years in 1932 and was released in 1940.","origin":"“Zhang Xuehen (1910–?)”, Jinri Putuo newspaper, p. 4, 16 April 2025","originUrl":"http://paper.cztvcloud.com/jrpt/pc/content/202504/16/content_543923.html"}
    ],
    "externalLinks": []
  },
  {
    "slug": "fang-turen",
    "nameZh": "方土人",
    "nameEn": "Fang Turen",
    "group": "literature-record",
    "wikiStatus": "archive-only",
    "roleInArchiveZh": "陆军监狱幸存者，作者的受访者",
    "roleInArchiveEn": "Survivor of the Army Prison interviewed by the author",
    "archiveMentions": [
      {
        "archiveId": "MDL-LIT-001",
        "slugKey": "huang-renke-lujun-jianyu",
        "noteZh": "纪实文学《陆军监狱》记其人：陆军监狱幸存者，作者的受访者。",
        "noteEn": "Named in the documentary-literature book The Army Prison: Survivor of the Army Prison interviewed by the author."
      }
    ],
    "summaryZh": [
      {
        "text": "纪实文学《陆军监狱》记其人：陆军监狱幸存者，作者的受访者。",
        "origin": "黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第364页（MDL-LIT-001）"
      }
    ],
    "summaryEn": [
      {
        "text": "Named in the documentary-literature book The Army Prison: Survivor of the Army Prison interviewed by the author.",
        "origin": "Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 364 (MDL-LIT-001)"
      }
    ],
    "externalLinks": []
  },
  {
    "slug": "sha-wenwei",
    "nameZh": "沙文威",
    "nameEn": "Sha Wenwei",
    "group": "literature-record",
    "wikiStatus": 'reference',
    "roleInArchiveZh": "作者后记致谢的前辈",
    "roleInArchiveEn": "Elder thanked in the author’s afterword",
    "archiveMentions": [
      {
        "archiveId": "MDL-LIT-001",
        "slugKey": "huang-renke-lujun-jianyu",
        "noteZh": "纪实文学《陆军监狱》记其人：作者后记致谢的前辈。",
        "noteEn": "Named in the documentary-literature book The Army Prison: Elder thanked in the author’s afterword."
      }
    ],
    "summaryZh": [
      {
        "text": "纪实文学《陆军监狱》记其人：作者后记致谢的前辈。",
        "origin": "黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第364页（MDL-LIT-001）"
      },
      {"text":"沙文威后名史永，是书法家沙孟海的四弟，曾任全国政协副秘书长。","origin":"维基百科中文版“沙孟海”条目","originUrl":"https://zh.wikipedia.org/wiki/%E6%B2%99%E5%AD%9F%E6%B5%B7"}
    ],
    "summaryEn": [
      {
        "text": "Named in the documentary-literature book The Army Prison: Elder thanked in the author’s afterword.",
        "origin": "Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 364 (MDL-LIT-001)"
      },
      {"text":"Sha Wenwei, later known as Shi Yong, was the fourth brother of the calligrapher Sha Menghai and became a deputy secretary-general of the CPPCC National Committee.","origin":"Chinese Wikipedia, “沙孟海”","originUrl":"https://zh.wikipedia.org/wiki/%E6%B2%99%E5%AD%9F%E6%B5%B7"}
    ],
    "externalLinks": []
  },
  {
    "slug": "luo-xuezan",
    "nameZh": "罗学瓒",
    "nameEn": "Luo Xuezan",
    lifespanZh: "1893—1930",
    lifespanEn: "1893–1930",
    "group": "literature-record",
    "wikiStatus": 'wiki',
    "roleInArchiveZh": "烈士，其遗属协助作者",
    "roleInArchiveEn": "Martyr whose family helped the author",
    "archiveMentions": [
      {
        "archiveId": "MDL-LIT-001",
        "slugKey": "huang-renke-lujun-jianyu",
        "noteZh": "纪实文学《陆军监狱》记其人：烈士，其遗属协助作者。",
        "noteEn": "Named in the documentary-literature book The Army Prison: Martyr whose family helped the author."
      }
    ],
    "summaryZh": [
      {
        "text": "纪实文学《陆军监狱》记其人：烈士，其遗属协助作者。",
        "origin": "黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第364页（MDL-LIT-001）"
      },
      {"text":"罗学瓒是湖南湘潭人，新民学会会员，曾赴法勤工俭学，1929年到杭州任中共浙江省委宣传部部长、书记。","origin":"维基百科中文版“罗学瓒”条目","originUrl":"https://zh.wikipedia.org/wiki/%E7%BD%97%E5%AD%A6%E7%93%92"},
      {"text":"1930年8月27日，他在杭州被秘密处决。","origin":"维基百科中文版“罗学瓒”条目","originUrl":"https://zh.wikipedia.org/wiki/%E7%BD%97%E5%AD%A6%E7%93%92"}
    ],
    "summaryEn": [
      {
        "text": "Named in the documentary-literature book The Army Prison: Martyr whose family helped the author.",
        "origin": "Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 364 (MDL-LIT-001)"
      },
      {"text":"From Xiangtan in Hunan, a member of the New People’s Study Society and a work-study student in France, Luo Xuezan came to Hangzhou in 1929 and led the Zhejiang Provincial Committee, first as propaganda chief and then as secretary.","origin":"Chinese Wikipedia, “罗学瓒”","originUrl":"https://zh.wikipedia.org/wiki/%E7%BD%97%E5%AD%A6%E7%93%92"},
      {"text":"He was secretly executed in Hangzhou on 27 August 1930.","origin":"Chinese Wikipedia, “罗学瓒”","originUrl":"https://zh.wikipedia.org/wiki/%E7%BD%97%E5%AD%A6%E7%93%92"}
    ],
    "externalLinks": [
      {"labelZh":"维基百科：罗学瓒","labelEn":"Chinese Wikipedia: 罗学瓒","url":"https://zh.wikipedia.org/wiki/%E7%BD%97%E5%AD%A6%E7%93%92","kind":"wikipedia-zh"}
    ]
  },
  {
    "slug": "xu-ying",
    "nameZh": "徐英",
    "nameEn": "Xu Ying",
    lifespanZh: "1907—1930",
    lifespanEn: "1907–1930",
    "group": "literature-record",
    "wikiStatus": 'wiki',
    "roleInArchiveZh": "烈士，其遗属协助作者",
    "roleInArchiveEn": "Martyr whose family helped the author",
    "archiveMentions": [
      {
        "archiveId": "MDL-LIT-001",
        "slugKey": "huang-renke-lujun-jianyu",
        "noteZh": "纪实文学《陆军监狱》记其人：烈士，其遗属协助作者。",
        "noteEn": "Named in the documentary-literature book The Army Prison: Martyr whose family helped the author."
      }
    ],
    "summaryZh": [
      {
        "text": "纪实文学《陆军监狱》记其人：烈士，其遗属协助作者。",
        "origin": "黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第364页（MDL-LIT-001）"
      },
      {"text":"徐英原名胡连，浙江武义人，1929年1月任中共浙江省委书记。","origin":"维基百科中文版“徐英 (1907年)”条目","originUrl":"https://zh.wikipedia.org/wiki/%E5%BE%90%E8%8B%B1%20%281907%E5%B9%B4%29"},
      {"text":"他1929年12月在宁波被捕，1930年8月27日在浙江陆军监狱被处决。","origin":"维基百科中文版“徐英 (1907年)”条目","originUrl":"https://zh.wikipedia.org/wiki/%E5%BE%90%E8%8B%B1%20%281907%E5%B9%B4%29"}
    ],
    "summaryEn": [
      {
        "text": "Named in the documentary-literature book The Army Prison: Martyr whose family helped the author.",
        "origin": "Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 364 (MDL-LIT-001)"
      },
      {"text":"Born Hu Lian in Wuyi, Zhejiang, Xu Ying became secretary of the CCP Zhejiang Provincial Committee in January 1929.","origin":"Chinese Wikipedia, “徐英 (1907年)”","originUrl":"https://zh.wikipedia.org/wiki/%E5%BE%90%E8%8B%B1%20%281907%E5%B9%B4%29"},
      {"text":"Arrested in Ningbo in December 1929, he was executed in the Zhejiang Army Prison on 27 August 1930.","origin":"Chinese Wikipedia, “徐英 (1907年)”","originUrl":"https://zh.wikipedia.org/wiki/%E5%BE%90%E8%8B%B1%20%281907%E5%B9%B4%29"}
    ],
    "externalLinks": [
      {"labelZh":"维基百科：徐英 (1907年)","labelEn":"Chinese Wikipedia: 徐英 (1907年)","url":"https://zh.wikipedia.org/wiki/%E5%BE%90%E8%8B%B1%20%281907%E5%B9%B4%29","kind":"wikipedia-zh"}
    ]
  },
  {
    "slug": "xu-wei",
    "nameZh": "徐玮",
    "nameEn": "Xu Wei",
    lifespanZh: "1903—1928",
    lifespanEn: "1903–1928",
    "group": "literature-record",
    "wikiStatus": 'wiki',
    "roleInArchiveZh": "烈士，其遗属协助作者",
    "roleInArchiveEn": "Martyr whose family helped the author",
    "archiveMentions": [
      {
        "archiveId": "MDL-LIT-001",
        "slugKey": "huang-renke-lujun-jianyu",
        "noteZh": "纪实文学《陆军监狱》记其人：烈士，其遗属协助作者。",
        "noteEn": "Named in the documentary-literature book The Army Prison: Martyr whose family helped the author."
      }
    ],
    "summaryZh": [
      {
        "text": "纪实文学《陆军监狱》记其人：烈士，其遗属协助作者。",
        "origin": "黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第364页（MDL-LIT-001）"
      },
      {"text":"徐玮是江苏海门人，曾任共青团江浙区委书记，1927年到浙江主持团省委工作，同年11月被捕。","origin":"维基百科中文版“徐玮 (1903年)”条目","originUrl":"https://zh.wikipedia.org/wiki/%E5%BE%90%E7%8E%AE%20%281903%E5%B9%B4%29"},
      {"text":"1928年5月3日，他在浙江陆军监狱被处决。","origin":"维基百科中文版“徐玮 (1903年)”条目","originUrl":"https://zh.wikipedia.org/wiki/%E5%BE%90%E7%8E%AE%20%281903%E5%B9%B4%29"}
    ],
    "summaryEn": [
      {
        "text": "Named in the documentary-literature book The Army Prison: Martyr whose family helped the author.",
        "origin": "Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 364 (MDL-LIT-001)"
      },
      {"text":"From Haimen in Jiangsu, Xu Wei had been secretary of the Youth League’s Jiangsu–Zhejiang committee before taking charge of the League in Zhejiang in 1927; he was arrested that November.","origin":"Chinese Wikipedia, “徐玮 (1903年)”","originUrl":"https://zh.wikipedia.org/wiki/%E5%BE%90%E7%8E%AE%20%281903%E5%B9%B4%29"},
      {"text":"He was executed in the Zhejiang Army Prison on 3 May 1928.","origin":"Chinese Wikipedia, “徐玮 (1903年)”","originUrl":"https://zh.wikipedia.org/wiki/%E5%BE%90%E7%8E%AE%20%281903%E5%B9%B4%29"}
    ],
    "externalLinks": [
      {"labelZh":"维基百科：徐玮 (1903年)","labelEn":"Chinese Wikipedia: 徐玮 (1903年)","url":"https://zh.wikipedia.org/wiki/%E5%BE%90%E7%8E%AE%20%281903%E5%B9%B4%29","kind":"wikipedia-zh"}
    ]
  },
  {
    "slug": "fei-dezhao",
    "nameZh": "费德昭",
    "nameEn": "Fei Dezhao",
    "group": "literature-record",
    "wikiStatus": "archive-only",
    "roleInArchiveZh": "烈士，其遗属协助作者",
    "roleInArchiveEn": "Martyr whose family helped the author",
    "archiveMentions": [
      {
        "archiveId": "MDL-LIT-001",
        "slugKey": "huang-renke-lujun-jianyu",
        "noteZh": "纪实文学《陆军监狱》记其人：烈士，其遗属协助作者。",
        "noteEn": "Named in the documentary-literature book The Army Prison: Martyr whose family helped the author."
      }
    ],
    "summaryZh": [
      {
        "text": "纪实文学《陆军监狱》记其人：烈士，其遗属协助作者。",
        "origin": "黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第364页（MDL-LIT-001）"
      }
    ],
    "summaryEn": [
      {
        "text": "Named in the documentary-literature book The Army Prison: Martyr whose family helped the author.",
        "origin": "Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 364 (MDL-LIT-001)"
      }
    ],
    "externalLinks": []
  },
  {
    "slug": "zhao-huijun",
    "nameZh": "赵辉君",
    "nameEn": "Zhao Huijun",
    "group": "literature-record",
    "wikiStatus": "archive-only",
    "roleInArchiveZh": "杭州市文联领导，参与组织本书写作",
    "roleInArchiveEn": "Official of the Hangzhou literary federation who helped organize the book",
    "archiveMentions": [
      {
        "archiveId": "MDL-LIT-001",
        "slugKey": "huang-renke-lujun-jianyu",
        "noteZh": "纪实文学《陆军监狱》记其人：杭州市文联领导，参与组织本书写作。",
        "noteEn": "Named in the documentary-literature book The Army Prison: Official of the Hangzhou literary federation who helped organize the book."
      }
    ],
    "summaryZh": [
      {
        "text": "纪实文学《陆军监狱》记其人：杭州市文联领导，参与组织本书写作。",
        "origin": "黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第365页（MDL-LIT-001）"
      }
    ],
    "summaryEn": [
      {
        "text": "Named in the documentary-literature book The Army Prison: Official of the Hangzhou literary federation who helped organize the book.",
        "origin": "Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 365 (MDL-LIT-001)"
      }
    ],
    "externalLinks": []
  },
  {
    "slug": "dong-xiaochang",
    "nameZh": "董校昌",
    "nameEn": "Dong Xiaochang",
    "group": "literature-record",
    "wikiStatus": "archive-only",
    "roleInArchiveZh": "杭州市文联领导，参与组织本书写作",
    "roleInArchiveEn": "Official of the Hangzhou literary federation who helped organize the book",
    "archiveMentions": [
      {
        "archiveId": "MDL-LIT-001",
        "slugKey": "huang-renke-lujun-jianyu",
        "noteZh": "纪实文学《陆军监狱》记其人：杭州市文联领导，参与组织本书写作。",
        "noteEn": "Named in the documentary-literature book The Army Prison: Official of the Hangzhou literary federation who helped organize the book."
      }
    ],
    "summaryZh": [
      {
        "text": "纪实文学《陆军监狱》记其人：杭州市文联领导，参与组织本书写作。",
        "origin": "黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第365页（MDL-LIT-001）"
      }
    ],
    "summaryEn": [
      {
        "text": "Named in the documentary-literature book The Army Prison: Official of the Hangzhou literary federation who helped organize the book.",
        "origin": "Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 365 (MDL-LIT-001)"
      }
    ],
    "externalLinks": []
  },
  {
    "slug": "wei-deping",
    "nameZh": "魏德平",
    "nameEn": "Wei Deping",
    "group": "literature-record",
    "wikiStatus": "archive-only",
    "roleInArchiveZh": "参与组织本书采访写作",
    "roleInArchiveEn": "Helped organize the research for the book",
    "archiveMentions": [
      {
        "archiveId": "MDL-LIT-001",
        "slugKey": "huang-renke-lujun-jianyu",
        "noteZh": "纪实文学《陆军监狱》记其人：参与组织本书采访写作。",
        "noteEn": "Named in the documentary-literature book The Army Prison: Helped organize the research for the book."
      }
    ],
    "summaryZh": [
      {
        "text": "纪实文学《陆军监狱》记其人：参与组织本书采访写作。",
        "origin": "黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第365页（MDL-LIT-001）"
      }
    ],
    "summaryEn": [
      {
        "text": "Named in the documentary-literature book The Army Prison: Helped organize the research for the book.",
        "origin": "Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 365 (MDL-LIT-001)"
      }
    ],
    "externalLinks": []
  },
  {
    "slug": "sha-menghai",
    "nameZh": "沙孟海",
    "nameEn": "Sha Menghai",
    lifespanZh: "1900—1992",
    lifespanEn: "1900–1992",
    "group": "literature-record",
    "wikiStatus": 'wiki',
    "roleInArchiveZh": "为本书题写书名",
    "roleInArchiveEn": "Wrote the calligraphy of the book’s title",
    "archiveMentions": [
      {
        "archiveId": "MDL-LIT-001",
        "slugKey": "huang-renke-lujun-jianyu",
        "noteZh": "纪实文学《陆军监狱》记其人：为本书题写书名。",
        "noteEn": "Named in the documentary-literature book The Army Prison: Wrote the calligraphy of the book’s title."
      }
    ],
    "summaryZh": [
      {
        "text": "纪实文学《陆军监狱》记其人：为本书题写书名。",
        "origin": "黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第365页（MDL-LIT-001）"
      },
      {"text":"沙孟海原名沙文若，浙江鄞县人，书法家、篆刻家，曾任西泠印社社长。","origin":"维基百科中文版“沙孟海”条目","originUrl":"https://zh.wikipedia.org/wiki/%E6%B2%99%E5%AD%9F%E6%B5%B7"}
    ],
    "summaryEn": [
      {
        "text": "Named in the documentary-literature book The Army Prison: Wrote the calligraphy of the book’s title.",
        "origin": "Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 365 (MDL-LIT-001)"
      },
      {"text":"Born Sha Wenruo in Yin county, Zhejiang, Sha Menghai was a calligrapher and seal carver who became president of the Xiling Seal Art Society.","origin":"Chinese Wikipedia, “沙孟海”","originUrl":"https://zh.wikipedia.org/wiki/%E6%B2%99%E5%AD%9F%E6%B5%B7"}
    ],
    "externalLinks": [
      {"labelZh":"维基百科：沙孟海","labelEn":"Chinese Wikipedia: 沙孟海","url":"https://zh.wikipedia.org/wiki/%E6%B2%99%E5%AD%9F%E6%B5%B7","kind":"wikipedia-zh"}
    ]
  },
  {
    "slug": "wang-xufeng",
    "nameZh": "王旭烽",
    "nameEn": "Wang Xufeng",
    "group": "literature-record",
    "wikiStatus": "archive-only",
    "roleInArchiveZh": "作者的同行，提供资料和意见",
    "roleInArchiveEn": "The author’s colleague, who supplied material and advice",
    "archiveMentions": [
      {
        "archiveId": "MDL-LIT-001",
        "slugKey": "huang-renke-lujun-jianyu",
        "noteZh": "纪实文学《陆军监狱》记其人：作者的同行，提供资料和意见。",
        "noteEn": "Named in the documentary-literature book The Army Prison: The author’s colleague, who supplied material and advice."
      }
    ],
    "summaryZh": [
      {
        "text": "纪实文学《陆军监狱》记其人：作者的同行，提供资料和意见。",
        "origin": "黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第365页（MDL-LIT-001）"
      }
    ],
    "summaryEn": [
      {
        "text": "Named in the documentary-literature book The Army Prison: The author’s colleague, who supplied material and advice.",
        "origin": "Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 365 (MDL-LIT-001)"
      }
    ],
    "externalLinks": []
  },
  {
    "slug": "chen-yi-1883",
    "nameZh": "陈仪",
    "nameEn": "Chen Yi",
    "group": "northern-expedition",
    "wikiStatus": "wiki",
    "roleInArchiveZh": "浙江省长兼浙江陆军第一师师长（孙传芳部）；1926年12月投向北伐军",
    "roleInArchiveEn": "Governor of Zhejiang and commander of the Zhejiang First Division under Sun Chuanfang; went over to the Northern Expedition in December 1926",
    "archiveMentions": [
      {
        "archiveId": "MDL-LIT-001",
        "slugKey": "huang-renke-lujun-jianyu",
        "noteZh": "第5—6页记他通电就任第十九军军长。",
        "noteEn": "Pages 5–6 record his telegram taking command of the Nineteenth Army."
      }
    ],
    "summaryZh": [
      {
        "text": "陈仪字公侠，后改公洽；原为孙传芳部浙江陆军第一师师长。",
        "origin": "中文维基百科〈陈仪〉",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E9%99%88%E4%BB%AA"
      },
      {
        "text": "1926年10月夏超败亡后，孙传芳委他为浙江省长。",
        "origin": "黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第5—6页（MDL-LIT-001）"
      },
      {
        "text": "《陆军监狱》记1926年12月11日周凤岐率军回到衢州，通电就任国民革命军第二十六军军长；浙江陆军第一师师长陈仪同时通电就任第十九军军长。",
        "origin": "黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第5—6页（MDL-LIT-001）"
      },
      {
        "text": "中文维基百科记陈仪12月22日遭孙传芳部突袭被扣，押往南京，经蒋方震营救免死。",
        "origin": "中文维基百科〈陈仪〉",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E9%99%88%E4%BB%AA"
      }
    ],
    "summaryEn": [
      {
        "text": "Chen Yi, courtesy name Gongxia and later Gongqia, commanded the Zhejiang First Division under Sun Chuanfang.",
        "origin": "Chinese Wikipedia, “陈仪”",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E9%99%88%E4%BB%AA"
      },
      {
        "text": "After Xia Chao’s defeat in October 1926, Sun Chuanfang appointed him governor of Zhejiang.",
        "origin": "Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, pp. 5–6 (MDL-LIT-001)"
      },
      {
        "text": "The Army Prison says that on December 11, 1926 Zhou Fengqi brought his troops back to Quzhou and announced by telegram that he took command of the Twenty-sixth Army of the National Revolutionary Army, and that Chen Yi, commander of the Zhejiang First Division, announced at the same time as commander of the Nineteenth Army.",
        "origin": "Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, pp. 5–6 (MDL-LIT-001)"
      },
      {
        "text": "According to Chinese Wikipedia, on December 22 Sun Chuanfang’s forces raided Chen Yi, seized him and took him to Nanjing, where Jiang Fangzhen’s intercession saved his life.",
        "origin": "Chinese Wikipedia, “陈仪”",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E9%99%88%E4%BB%AA"
      }
    ],
    "externalLinks": [
      {
        "labelZh": "维基百科：陈仪",
        "labelEn": "Wikipedia (ZH): Chen Yi",
        "url": "https://zh.wikipedia.org/zh-hans/%E9%99%88%E4%BB%AA",
        "kind": "wikipedia-zh"
      }
    ]
  },
  {
    "slug": "jing-hengyi",
    "nameZh": "经亨颐",
    "nameEn": "Jing Hengyi",
    "group": "literature-record",
    "wikiStatus": "archive-only",
    "roleInArchiveZh": "1927年2月受指派为浙江省政务委员",
    "roleInArchiveEn": "Appointed to the Zhejiang government affairs committee, February 1927",
    "archiveMentions": [
      {
        "archiveId": "MDL-LIT-001",
        "slugKey": "huang-renke-lujun-jianyu",
        "noteZh": "《陆军监狱》记1927年2月23日受指派为浙江省政务委员。",
        "noteEn": "The Army Prison records that he was appointed a member of the Zhejiang government affairs committee on February 23, 1927."
      }
    ],
    "summaryZh": [
      {
        "text": "《陆军监狱》记1927年2月23日受指派为浙江省政务委员。",
        "origin": "黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第6页（MDL-LIT-001）"
      }
    ],
    "summaryEn": [
      {
        "text": "The Army Prison records that he was appointed a member of the Zhejiang government affairs committee on February 23, 1927.",
        "origin": "Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 6 (MDL-LIT-001)"
      }
    ],
    "externalLinks": []
  },
  {
    "slug": "dai-ren",
    "nameZh": "戴任",
    "nameEn": "Dai Ren",
    "group": "literature-record",
    "wikiStatus": "archive-only",
    "roleInArchiveZh": "1927年2月受指派为浙江省政务委员",
    "roleInArchiveEn": "Appointed to the Zhejiang government affairs committee, February 1927",
    "archiveMentions": [
      {
        "archiveId": "MDL-LIT-001",
        "slugKey": "huang-renke-lujun-jianyu",
        "noteZh": "《陆军监狱》记1927年2月23日受指派为浙江省政务委员。",
        "noteEn": "The Army Prison records that he was appointed a member of the Zhejiang government affairs committee on February 23, 1927."
      }
    ],
    "summaryZh": [
      {
        "text": "《陆军监狱》记1927年2月23日受指派为浙江省政务委员。",
        "origin": "黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第6页（MDL-LIT-001）"
      }
    ],
    "summaryEn": [
      {
        "text": "The Army Prison records that he was appointed a member of the Zhejiang government affairs committee on February 23, 1927.",
        "origin": "Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 6 (MDL-LIT-001)"
      }
    ],
    "externalLinks": []
  },
  {
    "slug": "wang-tingyang",
    "nameZh": "王廷扬",
    "nameEn": "Wang Tingyang",
    "group": "northern-expedition",
    "wikiStatus": "archive-only",
    "roleInArchiveZh": "1927年浙江临时政务委员会委员",
    "roleInArchiveEn": "Member of the Zhejiang provisional government affairs committee, 1927",
    "archiveMentions": [],
    "summaryZh": [
      {
        "text": "马叙伦回忆记他是浙江临时政务委员会委员，称之为浙江“名宿”。",
        "origin": "马叙伦《我在六十岁以前》（生活书店1947年版），第103页"
      }
    ],
    "summaryEn": [
      {
        "text": "Ma Xulun’s memoir records him as a member of the Zhejiang provisional government affairs committee and calls him one of the province’s elder notables.",
        "origin": "Ma Xulun, Wo zai liushi sui yiqian (Shenghuo Bookstore, 1947), p. 103"
      }
    ],
    "externalLinks": []
  },
];

export function getPeopleStats() {
  let wiki = 0;
  let reference = 0;
  let archiveOnly = 0;
  for (const p of PEOPLE) {
    if (p.wikiStatus === 'wiki') wiki += 1;
    else if (p.wikiStatus === 'reference') reference += 1;
    else archiveOnly += 1;
  }
  return { total: PEOPLE.length, wiki, reference, archiveOnly };
}
