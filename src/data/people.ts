import type { CitedText } from '../i18n/ui';

export type WikiStatus = 'wiki' | 'reference' | 'archive-only';

export type PersonGroup =
  | 'subject-martyrs'
  | 'hangzhou-delegation'
  | 'officials-opponents'
  | 'kmt-committee'
  | 'qingdang-list'
  | 'publishers';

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
    aliasesZh: '原报繁体：馬東林；网传党史资料作字旭初、曾用名施仁',
    aliasesEn: 'Traditional: 馬東林; secondary sources note courtesy name Xuchu, alias Shi Ren',
    group: 'subject-martyrs',
    wikiStatus: 'reference',
    roleInArchiveZh: '本馆纪念主体 · 杭县农民协会代表、中共浙江省委农运干部',
    roleInArchiveEn: 'Archive subject · Hang County Peasant Association delegate & CCP Zhejiang peasant-movement organizer',
    archiveMentions: [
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
    ],
    summaryZh: [
      {
        text: '马东林为中国近代农民运动领导人物，截至目前主流中文与英文维基百科尚无其独立传记条目。',
        origin: '建站计划书（plan.md）及维基百科API检索结果',
      },
      {
        text: '据卓兰芳1928年2月25日悼文，他出身破产小资产阶级家庭、自修成材，1927年任国民党杭县县党部农运主任，6月任中共浙江省委农民部秘书，10月任省委候补委员并赴湖州工作，1928年1月回杭被捕、2月8日遇害。',
        origin: '卓兰芳〈悼马东林同志〉（MDL-BIO-001）',
      },
      {
        text: '公开网络党史文章另记其为浙江嵊州人、字旭初、曾用名施仁（生于1906年，就义日期另说1928年2月28日），与馆藏悼文记为“去年二月八日”（本馆据署期考订1928年2月8日）存在异说，留待后续原件核实。',
        origin: '公开网络文章（搜狐“青年话党史”，2021-07-10）与 MDL-BIO-001 比勘',
        originUrl: 'https://www.sohu.com/a/476615203_121123831',
      },
    ],
    summaryEn: [
      {
        text: 'Ma Donglin was a leader of the modern Chinese peasant movement; neither Chinese nor English Wikipedia currently has an independent biography entry for him.',
        origin: 'Project brief (plan.md) & Wikipedia API check',
      },
      {
        text: 'According to Zhuo Lanfang’s February 25, 1928 memorial essay, he came from a bankrupt petty-bourgeois family, educated himself, served in 1927 as KMT Hang County peasant-movement director, became secretary of the CCP Zhejiang Provincial Committee Peasant Department in June and an alternate provincial committee member in October, was arrested upon returning from Huzhou in January 1928, and was executed on February 8.',
        origin: 'Zhuo Lanfang, “Mourning Comrade Ma Donglin” (MDL-BIO-001)',
      },
      {
        text: 'Public online party-history articles additionally cite Zhejiang Shengzhou ancestry, courtesy name Xuchu, alias Shi Ren, birth year 1906, and an alternative execution date of February 28, 1928; because this differs from the February 8 date inferred from MDL-BIO-001, further primary verification is pending.',
        origin: 'Public Sohu party-history article (2021-07-10) compared with MDL-BIO-001',
        originUrl: 'https://www.sohu.com/a/476615203_121123831',
      },
    ],
    externalLinks: [
      {
        labelZh: '搜狐“青年话党史”相关介绍与肖像来源（2021-07-10）',
        labelEn: 'Sohu “Youth Talk Party History” article & portrait source (2021-07-10)',
        url: 'https://www.sohu.com/a/476615203_121123831',
        kind: 'reference',
      },
      QINGDANG_EVENT_LINK,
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
    ],
    externalLinks: [
      {
        labelZh: '中文维基百科：张秋人',
        labelEn: 'Wikipedia (ZH): Zhang Qiuren',
        url: 'https://zh.wikipedia.org/wiki/%E5%BC%A0%E7%A7%8B%E4%BA%BA',
        kind: 'wikipedia-zh',
      },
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
        origin: '中文维基百科〈中国共产党杭州市委员会〉及《中华读书报》（2012-12-19）',
        originUrl: 'https://epaper.gmw.cn/zhdsb/html/2012-12/19/nw.D110000zhdsb_20121219_1-15.htm',
      },
    ],
    summaryEn: [
      {
        text: 'Men Qichong (identified in MDL-BIO-001 as Zhao Jinxian) has no standalone Wikipedia biography, though Zhao Jinxian is documented in Chinese Wikipedia’s article on the CCP Hangzhou Municipal Committee and party-history research.',
        origin: 'Chinese Wikipedia (“中国共产党杭州市委员会”) & Guangming Daily / China Reading Weekly',
        originUrl: HANGZHOU_CCP_WIKI_URL,
      },
      {
        text: 'As a standing committee member of the CCP Hangzhou County Committee, Zhao was arrested during the December 10, 1927 raid on the West Lake Hotel meeting and executed in Hangzhou on February 8, 1928.',
        origin: 'Chinese Wikipedia & China Reading Weekly (2012-12-19)',
        originUrl: 'https://epaper.gmw.cn/zhdsb/html/2012-12/19/nw.D110000zhdsb_20121219_1-15.htm',
      },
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
        origin: '中文维基百科〈中国共产党杭州市委员会〉及《中华读书报》（2012-12-19）',
        originUrl: 'https://epaper.gmw.cn/zhdsb/html/2012-12/19/nw.D110000zhdsb_20121219_1-15.htm',
      },
    ],
    summaryEn: [
      {
        text: 'Shen Zhitian (identified in MDL-BIO-001 as Shen Shilian and often spelled Shen Zitian or Shen Silian in other sources) has no standalone Wikipedia biography, though his role is recorded in the CCP Hangzhou Municipal Committee article and party-history press reports.',
        origin: 'Chinese Wikipedia (“中国共产党杭州市委员会”) & Guangming Daily',
        originUrl: HANGZHOU_CCP_WIKI_URL,
      },
      {
        text: 'Serving as CCP Zhejiang Provincial Committee member and Hangzhou County Committee secretary, he rebuilt the county committee in December 1927, was arrested at the December 10 West Lake Hotel meeting, and was executed alongside Zhang Qiuren and Ma Donglin on February 8, 1928.',
        origin: 'Chinese Wikipedia & China Reading Weekly (2012-12-19)',
        originUrl: 'https://epaper.gmw.cn/zhdsb/html/2012-12/19/nw.D110000zhdsb_20121219_1-15.htm',
      },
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
        text: '相关资料记载，1927年“四一二”事变后沈干城等沪杭甬铁路总工会执委被捕受审期间，许重平亦受牵连，后经多方周旋获释脱险。',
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
        text: 'Those records indicate that during the 1927 arrests of Shanghai–Hangzhou–Ningbo Railway General Labor Union executives alongside Shen Gancheng, Xu Zhongping was implicated and later released.',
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
    aliasesZh: '原报繁体：章烈',
    aliasesEn: 'Traditional: 章烈',
    lifespanZh: '1889年—1945年',
    lifespanEn: '1889 – 1945',
    group: 'officials-opponents',
    wikiStatus: 'reference',
    roleInArchiveZh: '浙江省会公安局长（代表团请愿要求撤换对象）',
    roleInArchiveEn: 'Zhejiang Provincial Capital Public Security Director (target of dismissal petition)',
    archiveMentions: [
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
    slug: 'ma-wenche',
    nameZh: '马秘书处长（考：马文车）',
    nameEn: 'Chief of Secretariat Ma (Ma Wenche)',
    aliasesZh: '原报仅称「馬秘書處長 / 馬處長」；考订疑为马文车（号心竹）',
    aliasesEn: 'Report prints “馬秘書處長” without given name; identified contextually as Ma Wenche',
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
    wikiStatus: 'archive-only',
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
    ],
    externalLinks: [],
  },
  {
    slug: 'zhang-hao',
    nameZh: '张浩',
    nameEn: 'Zhang Hao',
    aliasesZh: '原报异文：〈总罢工决定办法〉作「張濠」，下文作「張浩」（注：非化名张浩的林育英）',
    aliasesEn: 'Also printed 張濠; distinct from CCP leader Lin Yuying (alias Zhang Hao)',
    group: 'officials-opponents',
    wikiStatus: 'archive-only',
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
    ],
    externalLinks: [],
  },
  {
    slug: 'zhao-bosu',
    nameZh: '赵伯素',
    nameEn: 'Zhao Bosu',
    aliasesZh: '原报繁体：趙伯素',
    aliasesEn: 'Traditional: 趙伯素',
    group: 'officials-opponents',
    wikiStatus: 'archive-only',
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
    ],
    externalLinks: [],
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
    ],
    summaryEn: [
      {
        text: 'Deng Zeru (March 19, 1869 – December 19, 1934), born Deng En in Jiangmen, Guangdong, was a Malaysian-Chinese revolutionary financier and senior Republic of China political figure.',
        origin: 'Chinese Wikipedia, “鄧澤如”',
        originUrl: 'https://zh.wikipedia.org/wiki/%E9%84%A7%E6%BE%A4%E5%A6%82',
      },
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
    ],
    summaryEn: [
      {
        text: 'Wu Zhihui (March 25, 1865 – October 30, 1953), born Wu Jingheng in Wujin, Jiangsu, was a Chinese linguist, anarchist thinker, and senior Kuomintang elder who played a central role in the 1927 purge.',
        origin: 'Chinese & English Wikipedia, “Wu Zhihui”',
        originUrl: 'https://en.wikipedia.org/wiki/Wu_Zhihui',
      },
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
    ],
    summaryEn: [
      {
        text: 'Li Shizeng (May 29, 1881 – September 30, 1973), born Li Yuying in Gaoyang, Hebei, was a prominent educator, co-founder of the Palace Museum and Sino-French University, and Kuomintang elder.',
        origin: 'Chinese & English Wikipedia, “Li Shizeng”',
        originUrl: 'https://en.wikipedia.org/wiki/Li_Shizeng',
      },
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
    ],
    summaryEn: [
      {
        text: 'Cai Yuanpei (January 11, 1868 – March 5, 1940), from Shaoxing, Zhejiang, was a leading modern Chinese educator, Republic of China’s first Minister of Education, president of Peking University (1916–1927), and KMT Central Supervisory Committee member.',
        origin: 'Chinese & English Wikipedia, “Cai Yuanpei”',
        originUrl: 'https://en.wikipedia.org/wiki/Cai_Yuanpei',
      },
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
    ],
    summaryEn: [
      {
        text: 'Gu Yingfen (1873 – October 28, 1931), from Panyu, Guangdong, was a Chinese revolutionary and senior Republic of China political figure.',
        origin: 'Chinese Wikipedia, “古应芬”',
        originUrl: 'https://zh.wikipedia.org/wiki/%E5%8F%A4%E5%BA%94%E8%8A%AC',
      },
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
    ],
    summaryEn: [
      {
        text: 'Zhang Jingjiang (September 19, 1877 – September 3, 1950), also known as Zhang Renjie, from Nanxun, Zhejiang, was one of the Four Elders of the Kuomintang and later chairman of the Zhejiang provincial government.',
        origin: 'Chinese & English Wikipedia, “Zhang Renjie”',
        originUrl: 'https://en.wikipedia.org/wiki/Zhang_Renjie',
      },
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
    ],
    summaryEn: [
      {
        text: 'Chen Guofu (October 27, 1892 – August 25, 1951), from Wuxing, Zhejiang, was a key right-wing Kuomintang leader who with his brother Chen Lifu controlled party organization (“CC Clique”).',
        origin: 'Chinese & English Wikipedia, “Chen Guofu”',
        originUrl: 'https://en.wikipedia.org/wiki/Chen_Guofu',
      },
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
    ],
    summaryEn: [
      {
        text: 'Liu Ersong (1899 – April 15, 1927), from Zijin, Guangdong, was a delegate to the Third National Congress of the CCP and an early party leader.',
        origin: 'Chinese Wikipedia, “刘尔崧”',
        originUrl: 'https://zh.wikipedia.org/wiki/%E5%88%98%E5%B0%94%E5%B4%A7',
      },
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
    ],
    summaryEn: [
      {
        text: 'Lu Chen (1900–1941), born Lu Bin in Huanggang, Hubei, was an early CCP leader active in the Anyuan labor movement and Hubei peasant movement.',
        origin: 'Chinese Wikipedia, “陆沉”',
        originUrl: 'https://zh.wikipedia.org/wiki/%E9%99%86%E6%B2%89',
      },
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
    wikiStatus: 'archive-only',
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
    ],
    summaryEn: [
      {
        text: 'No standalone Wikipedia or authoritative biographical entry for Li Huabai was found; he appears here as a name on the April 1927 denounced list.',
        origin: 'Wikipedia API check & archive record MDL-DOC-002',
      },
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
    wikiStatus: 'archive-only',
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
    ],
    summaryEn: [
      {
        text: 'No standalone Wikipedia or authoritative biographical entry for Li Guzhi (sometimes transcribed Li Mizhi) was located; he appears here on the April 1927 denounced list.',
        origin: 'Wikipedia API check & archive record MDL-DOC-002',
      },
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
    wikiStatus: 'archive-only',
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
    ],
    summaryEn: [
      {
        text: 'No standalone Wikipedia or authoritative biographical entry for Xu Guangwu was located; he appears here on the April 1927 denounced list.',
        origin: 'Wikipedia API check & archive record MDL-DOC-002',
      },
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
    wikiStatus: 'archive-only',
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
    ],
    summaryEn: [
      {
        text: 'No standalone Wikipedia or authoritative biographical entry for Hua Chong was located; he appears here on the April 1927 denounced list.',
        origin: 'Wikipedia API check & archive record MDL-DOC-002',
      },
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
    wikiStatus: 'archive-only',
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
    ],
    summaryEn: [
      {
        text: 'No modern biographical page exists for Wang Songshou (Wikipedia’s matching title refers to an unrelated 4th-century Western Qin official).',
        origin: 'Wikipedia API check & archive record MDL-DOC-002',
      },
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
    wikiStatus: 'archive-only',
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
    ],
    summaryEn: [
      {
        text: 'No standalone Wikipedia or authoritative biographical entry for Qiu Xuexun was located; he appears here directly above Mi Weicong on the April 1927 denounced list.',
        origin: 'Wikipedia API check & archive record MDL-DOC-002',
      },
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
    wikiStatus: 'archive-only',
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
    ],
    summaryEn: [
      {
        text: 'Wikipedia’s disambiguation page for Chen Dong lists only a Song-dynasty figure and modern individuals; no standalone biography exists for the Chen Dong on the 1927 denounced list.',
        origin: 'Wikipedia API check & archive record MDL-DOC-002',
      },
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
      {
        archiveId: 'MDL-HZ-001',
        slugKey: M_HZ_001,
        noteZh: '记其担任中央监察委员会会议记录。',
        noteEn: 'Recorded as taking the Central Supervisory Committee minutes.',
      },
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
      }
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
      }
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
      }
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
      }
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
      }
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
      }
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
      }
    ],
    "summaryEn": [
      {
        "text": "Zhang Zhuping took over Shishi Xinbao from August 1927; another account dates the ownership to winter 1928.",
        "origin": "Search summary of a Guizhou CPPCC article (page did not open); Chinese Wikipedia on the paper"
      },
      {
        "text": "The Chinese Wikipedia title for this name leads to a Ming-dynasty namesake, not this newspaperman.",
        "origin": "Archive link check"
      }
    ],
    "externalLinks": [
      {
        "labelZh": "贵州政协网《张竹平首创报业托拉斯》",
        "labelEn": "Guizhou CPPCC article on Zhang Zhuping",
        "url": "https://www.gzszx.gov.cn/wstd/wsmb/35530.shtml",
        "kind": "reference"
      }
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
      }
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
      }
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
      }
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
      }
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
      }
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
      }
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
      }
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
      }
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
      }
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
      }
    ],
    "externalLinks": [
      {
        "labelZh": "浦江县政府网《浦江百年人物系列：陈德徵》（检索所见，未能核读）",
        "labelEn": "Pujiang county biography (seen in search only)",
        "url": "http://www.pj.gov.cn/art/2020/12/3/art_1229397054_59057122.html",
        "kind": "reference"
      }
    ],
    "aliasesZh": "亦作「陈德征」，维基百科《民国日报》条目误作「陈德微」",
    "aliasesEn": "Also written 陈德征"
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
