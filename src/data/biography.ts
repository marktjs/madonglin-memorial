import type { CitedText } from '../i18n/ui';
import type { TimelineMaterialRef } from './timeline';

export interface BiographySection {
  id: string;
  numeralZh: string;
  numeralEn: string;
  headingZh: string;
  headingEn: string;
  paragraphsZh: CitedText[][];
  paragraphsEn: CitedText[][];
  relatedMaterials: TimelineMaterialRef[];
}

export const BIOGRAPHY_SECTIONS: BiographySection[] = [
  {
    id: 'sec-1',
    numeralZh: '一',
    numeralEn: 'I',
    headingZh: '家世与早年自学',
    headingEn: 'Family Background & Self-Education',
    paragraphsZh: [
      [
        {
          text: '马东林（1906—1928年2月8日），浙江嵊县人。',
          origin: '杭州南山烈士陵园马东林墓碑背面〈马东林烈士简历〉（杭州市人民政府1983年6月，MDL-SITE-002）；籍贯另据马氏家族成员口述（本馆资料提供者转述）',
        },
        {
          text: '家族资料与纪实文学《陆军监狱》均记，他原姓施，未满周岁父母双亡，由杭州亲戚马阿兴收为养子；该书称马阿兴是住在东山弄的表伯。',
          origin: '马东林孙女马平整理《我的爷爷马东林》（2026年1月25日定稿，MDL-MEM-001）；黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第96–97页（MDL-LIT-001）',
        },
        {
          text: '其家庭为破产的小资产阶级，父亲早死，少时未受完全的小学教育，在家中自己种田。',
          origin: '卓兰芳〈悼马东林同志〉（1928年2月25日），第29—30页（MDL-BIO-001）',
        },
        {
          text: '生年与籍贯出自1983年墓碑碑文；卓兰芳悼文等本馆所收1920年代史料未记这两项，碑文也未注明依据。',
          origin: '本馆据 MDL-BIO-001 与 MDL-SITE-002 比勘',
        },
        {
          text: '该书另记他字旭初、化名施仁，1906年生于嵊县一个施姓农家，生年与籍贯和碑文相合。',
          origin: '黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第96页（MDL-LIT-001）',
        },
      ],
      [
        {
          text: '1926年，因家庭与人涉讼，马东林不得不辍耕离田，转而发愤读书。',
          origin: '卓兰芳〈悼马东林同志〉（1928年2月25日），第29—30页（MDL-BIO-001）',
        },
        {
          text: '仅一年之间，其学业进步甚快，无论文言还是白话，均能自由表达思想感情。',
          origin: '卓兰芳〈悼马东林同志〉（1928年2月25日），第29—30页（MDL-BIO-001）',
        },
      ],
    ],
    paragraphsEn: [
      [
        {
          text: 'Ma Donglin (1906 – February 8, 1928) was a native of Sheng County, Zhejiang.',
          origin: '“Life of Martyr Ma Donglin,” tomb stele, Nanshan Martyrs’ Cemetery (Hangzhou Municipal People’s Government, June 1983; MDL-SITE-002); native place also from the Ma family members’ account, relayed by the archive’s contributor',
        },
        {
          text: 'Family material and the documentary-literature book The Army Prison both say that he was born with the surname Shi, lost both parents before the age of one and was adopted by Ma Axing, a relative in Hangzhou; the book calls Ma Axing his father’s elder cousin, of Dongshan Lane.',
          origin: '“My Grandfather Ma Donglin,” compiled by Ma Ping, Ma Donglin’s granddaughter (Jan. 25, 2026; MDL-MEM-001); Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, pp. 96–97 (MDL-LIT-001)',
        },
        {
          text: 'He came from a bankrupt petty-bourgeois family; his father died early, he did not complete primary school, and he worked the land at home.',
          origin: 'Zhuo Lanfang, “Mourning Comrade Ma Donglin” (Feb. 25, 1928), pp. 29–30 (MDL-BIO-001)',
        },
        {
          text: 'The birth year and native place come from the 1983 stele; the 1920s sources held here, including the memorial essay, record neither, and the stele names no source.',
          origin: 'MDL-BIO-001 compared with MDL-SITE-002',
        },
        {
          text: 'The book also gives his courtesy name as Xuchu and his alias as Shi Ren, and has him born in 1906 to a Shi peasant family in Sheng County, agreeing with the stele on year and county.',
          origin: 'Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 96 (MDL-LIT-001)',
        },
      ],
      [
        {
          text: 'In 1926, a family lawsuit forced him to leave farming, and he turned intently to self-study.',
          origin: 'Zhuo Lanfang, “Mourning Comrade Ma Donglin” (Feb. 25, 1928), pp. 29–30 (MDL-BIO-001)',
        },
        {
          text: 'Within a single year he made rapid progress, able to write freely in both classical and vernacular Chinese.',
          origin: 'Zhuo Lanfang, “Mourning Comrade Ma Donglin” (Feb. 25, 1928), pp. 29–30 (MDL-BIO-001)',
        },
      ],
    ],
    relatedMaterials: [
      { archiveId: 'MDL-LIT-001', slugKey: 'huang-renke-lujun-jianyu' },
      { archiveId: 'MDL-MEM-001', slugKey: 'family-memory-ma-ping' },
      { archiveId: 'MDL-SITE-002', slugKey: 'nanshan-martyrs-cemetery-stele' },
      { archiveId: 'MDL-BIO-001', slugKey: '1928-02-25-lanfang-mourning-ma-donglin' },
    ],
  },
  {
    id: 'sec-2',
    numeralZh: '二',
    numeralEn: 'II',
    headingZh: '入党与西湖农民别动队（1926年—1927年初）',
    headingEn: 'Joining the Party & the West Lake Action Corps (1926 – Early 1927)',
    paragraphsZh: [
      [
        {
          text: '家族资料与《陆军监狱》均记马东林1926年加入中国共产党。',
          origin: '马东林孙女马平整理《我的爷爷马东林》（2026年1月25日定稿，MDL-MEM-001）；黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第97–98页（MDL-LIT-001）',
        },
        {
          text: '家族资料称他由卓兰芳、郦咸明介绍入党，主要在杭县一带领导农民开展革命运动。',
          origin: '马东林孙女马平整理《我的爷爷马东林》（2026年1月25日定稿，MDL-MEM-001）',
        },
        {
          text: '《陆军监狱》则记他1924年先加入国民党，入共产党后在灵隐、玉泉一带发展党员、建立秘密党组织。',
          origin: '黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第97–98页（MDL-LIT-001）',
        },
        {
          text: '同年冬，他发展鸭兰村青年马国华入党。',
          origin: '展板“中共鸭兰村支部成立”（照片见 MDL-MEM-001；展陈单位未显示）',
        },
        {
          text: '1927年初，马东林开始参加革命工作，担任国民党杭县县党部农运主任。',
          origin: '卓兰芳〈悼马东林同志〉（1928年2月25日），第29—30页（MDL-BIO-001）',
        },
        {
          text: '彼时浙江刚经历1926年10月夏超宣言响应革命旋即败退的动荡，省城重为孙传芳部将孟昭月所据；同年12月北伐军东路军攻占福建后，正向浙江推进。',
          origin: '李云汉《从容共到清党》第十章第三节（电子书，页码待核，MDL-HZ-001）',
        },
      ],
      [
        {
          text: '就在北伐军尚未抵达杭州、孙传芳军队正在溃退之际，马东林领导西湖农民组织别动队，扰袭破坏孙军。',
          origin: '卓兰芳〈悼马东林同志〉（1928年2月25日），第29—30页（MDL-BIO-001）',
        },
        {
          text: '据二手研究著作记载，1927年2月18日东路军克复杭州，随后中央派张人杰、蔡元培、蒋尊簋、褚辅成等组织浙江临时政治会议及临时政务委员会，由褚辅成暂代主席。',
          origin: '李云汉《从容共到清党》第十章第三节（电子书，页码待核，MDL-HZ-001）',
        },
      ],
    ],
    paragraphsEn: [
      [
        {
          text: 'Family material and The Army Prison both say that Ma Donglin joined the Chinese Communist Party in 1926.',
          origin: '“My Grandfather Ma Donglin,” compiled by Ma Ping, Ma Donglin’s granddaughter (Jan. 25, 2026; MDL-MEM-001); Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, pp. 97–98 (MDL-LIT-001)',
        },
        {
          text: 'Family material says Zhuo Lanfang and Li Xianming sponsored him and that he led peasant work mainly around Hang County.',
          origin: '“My Grandfather Ma Donglin,” compiled by Ma Ping, Ma Donglin’s granddaughter (Jan. 25, 2026; MDL-MEM-001)',
        },
        {
          text: 'The Army Prison says he had joined the Kuomintang in 1924 and, once a Communist, recruited members and built a clandestine organization around Lingyin and Yuquan.',
          origin: 'Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, pp. 97–98 (MDL-LIT-001)',
        },
        {
          text: 'That winter he recruited Ma Guohua, a young man of Yalan village.',
          origin: 'Exhibition panel on the Yalan village branch (photograph in MDL-MEM-001; venue not shown)',
        },
        {
          text: 'In early 1927, Ma Donglin began revolutionary work as peasant-movement director of the Kuomintang Hang County branch.',
          origin: 'Zhuo Lanfang, “Mourning Comrade Ma Donglin” (Feb. 25, 1928), pp. 29–30 (MDL-BIO-001)',
        },
        {
          text: 'Zhejiang had recently weathered Governor Xia Chao’s brief October 1926 declaration for the revolution and subsequent defeat under Sun Chuanfang’s commander Meng Zhaoyue; by December 1926 the Northern Expedition’s Eastern Route Army had captured Fujian and was advancing toward Zhejiang.',
          origin: 'Li Yunhan, From Admitting the Communists to the Party Purge, ch. 10 §3 (e-book, pagination pending, MDL-HZ-001)',
        },
      ],
      [
        {
          text: 'Before the Northern Expedition army reached Hangzhou, while Sun Chuanfang’s forces were retreating, Ma led West Lake peasants in an action corps to disrupt Sun’s troops.',
          origin: 'Zhuo Lanfang, “Mourning Comrade Ma Donglin” (Feb. 25, 1928), pp. 29–30 (MDL-BIO-001)',
        },
        {
          text: 'According to secondary scholarship, the Eastern Route Army captured Hangzhou on February 18, 1927, after which the central authorities formed Zhejiang’s Provisional Political Conference and Administrative Committee with Chu Fucheng acting as chair.',
          origin: 'Li Yunhan, ch. 10 §3 (e-book, pagination pending, MDL-HZ-001)',
        },
      ],
    ],
    relatedMaterials: [
      { archiveId: 'MDL-LIT-001', slugKey: 'huang-renke-lujun-jianyu' },
      { archiveId: 'MDL-MEM-001', slugKey: 'family-memory-ma-ping' },
      { archiveId: 'MDL-BIO-001', slugKey: '1928-02-25-lanfang-mourning-ma-donglin' },
      { archiveId: 'MDL-HZ-001', slugKey: 'li-yunhan-qingdang-hangzhou' },
    ],
  },
  {
    id: 'sec-3',
    numeralZh: '三',
    numeralEn: 'III',
    headingZh: '杭州工潮与赴沪请愿（1927年3月底—4月初）',
    headingEn: 'The Hangzhou Labor Crisis & Petition in Shanghai (Mar.–Apr. 1927)',
    paragraphsZh: [
      [
        {
          text: '1927年3月下旬，杭州总工会与反共工人领袖杜震卿等组织的职工联合会（原东阳工界同乡会）冲突骤起。',
          origin: '《时事新报》1927年4月3日第一张第四版（MDL-DOC-001）；李云汉《从容共到清党》第十章第三节（MDL-HZ-001）',
        },
        {
          text: '3月28日省府答复将令公安局解散职工联合会，29日政务委员会多数议决下达解散令，但职工联合会仍集会游行；同日（韵目「艳」日）杭州总工会尚致电蒋总司令，欢迎其来浙视察。',
          origin: '《时事新报》1927年4月2日（MDL-DOC-003）及4月3日（MDL-DOC-001）；李云汉《从容共到清党》第十章第三节（MDL-HZ-001）',
        },
        {
          text: '3月30日，游行队伍与总工会纠察队爆发冲突，31日军警在留守主任罗为雄与公安局长章烈指挥下鸣枪驱散市民大会游行并捕人，杭州总工会随即发动总同盟罢工并致电武汉国民政府。',
          origin: '《时事新报》1927年4月3日第一张第四版（MDL-DOC-001）；李云汉《从容共到清党》第十章第三节（MDL-HZ-001）',
        },
      ],
      [
        {
          text: '关于此次冲突的责任与伤亡数字，当时各报所载亦存分歧：总工会一方报告纠察队伤26人、1人垂危，日本东方社4月1日电称死8人、伤七八十人，而《时事新报》编者按亦并刊接近职工联合会立场的大公通信社〈另一方面之报告〉以资对照。',
          origin: '《时事新报》1927年4月3日第一张第四版各稿与编者按（MDL-DOC-001）',
        },
        {
          text: '因称电报局受职工会把持、真相难达外间，3月31日晚马东林随杭州各界代表离杭赴上海。',
          origin: '《时事新报》1927年4月3日第一张第四版〈来沪代表之报告〉与〈代表上总司令文〉（MDL-DOC-001）',
        },
      ],
      [
        {
          text: '4月1日下午三时，代表团赴上海国民革命军总司令部晋谒蒋总司令，请愿撤换公安局长章烈、封闭职工联合会及拘捕杜震卿（次日同报异作「杜震乡」）等人；因蒋氏军务繁忙，由马秘书处长（原报未署全名，据1927年总司令部职官考订疑为马文车）代见并允转达。',
          origin: '《时事新报》1927年4月2日第二张第一版〈杭州总工会代表来沪〉（MDL-DOC-003）；职官考订据中文维基百科〈马文车〉',
        },
        {
          text: '4月2日下午四时，代表团在上海总工会议事厅招待新闻记者，由梁子光陈述事变经过，并发表联名呈文；马东林在呈文末尾署名为「杭县农民协会马东林」。',
          origin: '《时事新报》1927年4月3日第一张第四版〈来沪代表之报告〉与〈代表上总司令文〉（MDL-DOC-001）',
        },
        {
          text: '另据《时事新报》报道，经第二十二师师长陈继承等斡旋复工条件后，4月2日杭州全城恢复原状、沪杭客车重新通车。',
          origin: '《时事新报》1927年4月3日〈杭州昨日已复业〉导语（MDL-DOC-001）；李云汉《从容共到清党》第十章第三节（MDL-HZ-001）',
        },
      ],
    ],
    paragraphsEn: [
      [
        {
          text: 'In late March 1927, conflict escalated sharply in Hangzhou between the General Labor Union and the rival Workers’ Federation (formerly the Dongyang workers’ native-place association) led by Du Zhenqing.',
          origin: 'Shishi Xinbao, April 3, 1927, Sheet 1, p. 4 (MDL-DOC-001); Li Yunhan, ch. 10 §3 (MDL-HZ-001)',
        },
        {
          text: 'On March 28 the provincial government replied that it would order Public Security to dissolve the Federation, and on March 29 the Administrative Committee voted for dissolution, yet the Federation still rallied and marched; the same day (“yan”), the General Labor Union telegraphed Chiang Kai-shek welcoming him to inspect Zhejiang.',
          origin: 'Shishi Xinbao, April 2 (MDL-DOC-003) & April 3, 1927 (MDL-DOC-001); Li Yunhan, ch. 10 §3 (MDL-HZ-001)',
        },
        {
          text: 'On March 30 clashes broke out between marchers and union pickets, and on March 31 troops and police under garrison chief Luo Weixiong and Public Security Director Zhang Lie opened fire on the civic demonstration and made arrests, prompting a general strike and a telegram to Wuhan.',
          origin: 'Shishi Xinbao, April 3, 1927, Sheet 1, p. 4 (MDL-DOC-001); Li Yunhan, ch. 10 §3 (MDL-HZ-001)',
        },
      ],
      [
        {
          text: 'Contemporary accounts differed on blame and casualties: the union report counted 26 pickets wounded (1 critically), a Japanese Oriental News Agency wire of April 1 reported 8 dead and 70–80 injured, and Shishi Xinbao also printed the opposing Dagong News Agency account alongside it.',
          origin: 'Shishi Xinbao, April 3, 1927, Sheet 1, p. 4, including Editor’s Note (MDL-DOC-001)',
        },
        {
          text: 'Stating that the Workers’ Federation controlled the telegraph office and blocked news from leaving the city, Ma Donglin departed Hangzhou on the evening of March 31 with civic delegates for Shanghai.',
          origin: 'Shishi Xinbao, April 3, 1927, Sheet 1, p. 4 (MDL-DOC-001)',
        },
      ],
      [
        {
          text: 'At 3:00 p.m. on April 1, the delegation visited General Headquarters in Shanghai to petition Chiang Kai-shek for the dismissal of Zhang Lie, closure of the Workers’ Federation, and arrest of Du Zhenqing (spelled “Du Zhenxiang” the next day); Secretariat Chief Ma (given without personal name in the report, likely Ma Wenche based on 1927 NRA General Headquarters officeholders) received them on Chiang’s behalf.',
          origin: 'Shishi Xinbao, April 2, 1927, Sheet 2, p. 1 (MDL-DOC-003); identification cross-checked with Chinese Wikipedia (“马文车”)',
        },
        {
          text: 'At 4:00 p.m. on April 2, the delegates briefed the press at the Shanghai General Labor Union assembly hall (with Liang Ziguang presenting the events) and co-signed a formal petition, on which Ma signed as “Hang County Peasant Association, Ma Donglin.”',
          origin: 'Shishi Xinbao, April 3, 1927, Sheet 1, p. 4 (MDL-DOC-001)',
        },
        {
          text: 'Following mediation by 22nd Division commander Chen Jicheng, Shishi Xinbao reported that Hangzhou resumed work and Shanghai–Hangzhou rail service reopened on April 2.',
          origin: 'Shishi Xinbao, April 3, 1927 (MDL-DOC-001); Li Yunhan, ch. 10 §3 (MDL-HZ-001)',
        },
      ],
    ],
    relatedMaterials: [
      { archiveId: 'MDL-DOC-003', slugKey: '1927-04-02-shishi-xinbao-delegation-arrival' },
      { archiveId: 'MDL-DOC-001', slugKey: '1927-04-03-shishi-xinbao-shanghai-trip' },
      { archiveId: 'MDL-HZ-001', slugKey: 'li-yunhan-qingdang-hangzhou' },
    ],
  },
  {
    id: 'sec-4',
    numeralZh: '四',
    numeralEn: 'IV',
    headingZh: '列名清党通缉与转入地下农运（1927年4月—年底）',
    headingEn: 'Denounced in the Purge & Underground Peasant Work (Apr.–Late 1927)',
    paragraphsZh: [
      [
        {
          text: '赴沪请愿仅数日后，1927年4月9日中国国民党中央监察委员邓泽如、黄绍雄、吴稚晖、李石曾、蔡元培、古应芬、张静江、陈果夫发出〈护党救国通电〉（韵目「青」日），所附〈中央监察委员会举发之共党名单〉明确列有「马东林」，紧邻同样赴沪请愿的宓维琮、裘英与梁子光。',
          origin: '《华北日报》1929年4月12日第七版重刊原电与名单（MDL-DOC-002）',
        },
        {
          text: '据李云汉记载，国民政府随后发出秘字第一号命令公布首批通缉名单，四人顺序与《华北日报》所刊完全一致。',
          origin: '李云汉《从容共到清党》第十章第二节（电子书，页码待核，MDL-HZ-001）',
        },
        {
          text: '4月12日上海清党发动后，据浙江清党主持者之一邵元冲日记记载，其于4月14日抵杭以政治会议浙江分会名义布告接办党政，褚辅成与沈钧儒被看守于行营，4月16日接收浙江省党部。',
          origin: '《邵元冲日记》（1927年4月14日、16日），第317—318页（MDL-HZ-002）',
        },
        {
          text: '李云汉研究亦记，此后宁波总工会解散、嘉兴县党部被毁，4月27日杭州各界在欢迎李烈钧大会中通过护党救国通电，浙江清党达到顶峰。',
          origin: '李云汉《从容共到清党》第十章第三节（电子书，页码待核，MDL-HZ-001）',
        },
      ],
      [
        {
          text: '遭通缉后，马东林转入秘密工作。',
          origin: '卓兰芳〈悼马东林同志〉（1928年2月25日），第29—30页（MDL-BIO-001）',
        },
        {
          text: '1927年6月中共浙江省委组织成立，他出任农民部秘书，并主持杭县农民运动。',
          origin: '卓兰芳〈悼马东林同志〉（1928年2月25日），第29—30页（MDL-BIO-001）',
        },
        {
          text: '卓兰芳悼文追述，杭州党所领导的农民运动由他一手开创，先后组织了几千名农民，指导农民开展斗争，并在农民群众中建立了许多党的支部。',
          origin: '卓兰芳〈悼马东林同志〉（1928年2月25日），第29—30页（MDL-BIO-001）',
        },
        {
          text: '据展板记述，1927年“四一二”政变后，他到鸭兰村与马国华一起发展党员，同年6月在马九成家主持成立中共鸭兰村支部，马国华任书记；展板称这是杭州市第一个村支部。',
          origin: '展板“中共鸭兰村支部成立”（照片见 MDL-MEM-001；展陈单位未显示）',
        },
        {
          text: '另一展板记，1927年9月中共杭县县委建立，他任县委委员，与马国华建立王家庄、林家兜、行宫塘党支部；10月又与王家谟主持成立中共西镇区委。',
          origin: '展板“杭县党组织的发展壮大”（照片见 MDL-MEM-001；展陈单位未显示）',
        },
        {
          text: '同年10月以后省委改组，他担任候补委员，曾一度派往湖州负责工作。',
          origin: '卓兰芳〈悼马东林同志〉（1928年2月25日），第29—30页（MDL-BIO-001）',
        },
        {
          text: '另据1983年墓碑碑文，他1926年加入中国共产党，历任中共杭县县委委员、组织部长、武装部长、西湖区区委书记、中共浙江省委委员和省委特派员，在杭州、湖州、衢州、金华一带从事农运工作。',
          origin: '杭州南山烈士陵园马东林墓碑背面〈马东林烈士简历〉（杭州市人民政府1983年6月，MDL-SITE-002）',
        },
      ],
      [
        {
          text: '据《陆军监狱》，1927年7月马东林任中共浙江省委浙西特派员，赴金华、衢州执行任务，途经桐庐时得当地一名警察报信脱险。',
          origin: '黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第103页（MDL-LIT-001）',
        },
        {
          text: '《陆军监狱》又记他同年9月在桐乡被捕，当夜县长钱独罕将他放走，钱独罕随后加入共产党。',
          origin: '黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第103–104页（MDL-LIT-001）',
        },
      ],
      [
        {
          text: '家族演讲稿与《陆军监狱》均记，马东林受贝介夫之命组建“打狗队”，谋刺浙江省特种刑庭庭长钱西樵。',
          origin: '马平《我的爷爷马东林》演讲稿（2026年1月23日，MDL-MEM-001）；黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第97–99页（MDL-LIT-001）',
        },
        {
          text: '演讲稿记，贝介夫组织“红色恐怖团”时把组队任务交给马东林，贝遇难后省委军事部又指示打狗队消灭钱西樵，由马东林指挥。',
          origin: '马平《我的爷爷马东林》演讲稿（2026年1月23日，MDL-MEM-001）',
        },
        {
          text: '关于行刺经过，演讲稿记马东林率队守候，向乘黄包车经过的钱西樵连发数枪，子弹打穿车靠背而未击中，此后他被悬赏缉拿。',
          origin: '马平《我的爷爷马东林》演讲稿（2026年1月23日，MDL-MEM-001）',
        },
        {
          text: '《陆军监狱》则记行刺共两次：第一次由远房堂侄范希利扮车夫开枪，因手枪保险未打开而未遂。',
          origin: '黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第97–99页（MDL-LIT-001）',
        },
        {
          text: '第二次由马东林本人连开三枪，首枪打在黄包车的铁档上，钱西樵仍未中弹；《陆军监狱》所系日期与被捕时间相矛盾，本传不采。',
          origin: '黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第99–100页（MDL-LIT-001）',
        },
      ],
    ],
    paragraphsEn: [
      [
        {
          text: 'Days after the Shanghai delegation, the April 9, 1927 (“qing”) circular telegram issued by eight Kuomintang Central Supervisory Committee members attached a denounced list naming “Ma Donglin” directly beside fellow delegates Mi Weicong, Qiu Ying, and Liang Ziguang.',
          origin: 'Huabei Ribao, April 12, 1929, p. 7 reprint (MDL-DOC-002)',
        },
        {
          text: 'According to Li Yunhan, the National Government’s Secret Order No. 1 placed the same four names on its first wanted list in identical order.',
          origin: 'Li Yunhan, ch. 10 §2 (e-book, pagination pending, MDL-HZ-001)',
        },
        {
          text: 'Following the April 12 purge in Shanghai, the diary of Zhejiang purge organizer Shao Yuanchong records that he arrived in Hangzhou on April 14 to take over provincial Party and government affairs in the name of the Zhejiang Political Sub-Council, with Chu Fucheng and Shen Junru held under guard at the field headquarters, and took over the provincial Party office on April 16.',
          origin: 'Shao Yuanchong Diary (Apr. 14 & 16, 1927), pp. 317–318 (MDL-HZ-002)',
        },
        {
          text: 'Li Yunhan also records that Ningbo’s union was dissolved and Jiaxing’s county Party office wrecked, culminating in Hangzhou’s April 27 mass rally passing a circular calling for a campaign against Wuhan.',
          origin: 'Li Yunhan, ch. 10 §3 (e-book, pagination pending, MDL-HZ-001)',
        },
      ],
      [
        {
          text: 'Once wanted, Ma Donglin moved into underground work.',
          origin: 'Zhuo Lanfang, “Mourning Comrade Ma Donglin” (Feb. 25, 1928), pp. 29–30 (MDL-BIO-001)',
        },
        {
          text: 'When the CCP Zhejiang Provincial Committee was established in June 1927, he became secretary of its Peasant Department and led the Hang County peasant movement.',
          origin: 'Zhuo Lanfang, “Mourning Comrade Ma Donglin” (Feb. 25, 1928), pp. 29–30 (MDL-BIO-001)',
        },
        {
          text: 'Zhuo Lanfang’s memorial essay credits him with building Hangzhou’s Party-led peasant movement, organizing thousands of peasants, guiding their struggles, and establishing many Party branches in the countryside.',
          origin: 'Zhuo Lanfang, “Mourning Comrade Ma Donglin” (Feb. 25, 1928), pp. 29–30 (MDL-BIO-001)',
        },
        {
          text: 'An exhibition panel records that after the April 1927 purge he and Ma Guohua recruited members at Yalan village and that in June 1927 he chaired the founding of the branch there, the first village branch in Hangzhou according to the panel.',
          origin: 'Exhibition panel on the Yalan village branch (photograph in MDL-MEM-001; venue not shown)',
        },
        {
          text: 'A second panel records that as a member of the Hang County Committee formed in September 1927 he and Ma Guohua set up branches at Wangjiazhuang, Linjiadou and Xinggongtang, and in October helped Wang Jiamo found the Xizhen District Committee.',
          origin: 'Exhibition panel on the Hang County Party organization (photograph in MDL-MEM-001; venue not shown)',
        },
        {
          text: 'After the Provincial Committee was reorganized in October, he became an alternate member and was sent for a time to lead work in Huzhou.',
          origin: 'Zhuo Lanfang, “Mourning Comrade Ma Donglin” (Feb. 25, 1928), pp. 29–30 (MDL-BIO-001)',
        },
        {
          text: 'The 1983 stele further states that he joined the Communist Party in 1926 and served as member of the CCP Hang County Committee, head of organization, head of armed affairs, West Lake District secretary, member of the Zhejiang Provincial Committee and its special commissioner, doing peasant work around Hangzhou, Huzhou, Quzhou and Jinhua.',
          origin: '“Life of Martyr Ma Donglin,” tomb stele, Nanshan Martyrs’ Cemetery (Hangzhou Municipal People’s Government, June 1983; MDL-SITE-002)',
        },
      ],
      [
        {
          text: 'According to The Army Prison, in July 1927 Ma became the provincial committee’s special commissioner for western Zhejiang and, passing through Tonglu on the way to Jinhua and Quzhou, escaped on a warning from a local policeman.',
          origin: 'Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 103 (MDL-LIT-001)',
        },
        {
          text: 'The Army Prison also says he was arrested in Tongxiang that September and released the same night by the county head, Qian Duhan, who then joined the Communist Party.',
          origin: 'Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, pp. 103–104 (MDL-LIT-001)',
        },
      ],
      [
        {
          text: 'The family speech and The Army Prison both say that, on Bei Jiefu’s orders, Ma formed an armed squad to kill Qian Xiqiao, head of the Zhejiang Special Criminal Court.',
          origin: 'Ma Ping, “My Grandfather Ma Donglin,” speech text (Jan. 23, 2026; MDL-MEM-001); Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, pp. 97–99 (MDL-LIT-001)',
        },
        {
          text: 'According to the speech, Bei gave him the task when organizing the “Red Terror Corps,” and after Bei’s death the provincial military department again ordered the squad to kill Qian, under Ma’s command.',
          origin: 'Ma Ping, “My Grandfather Ma Donglin,” speech text (Jan. 23, 2026; MDL-MEM-001)',
        },
        {
          text: 'As for the attempt itself, the speech says Ma lay in wait and fired several shots at Qian as he passed in a rickshaw; the bullets pierced the seat back but missed him, and a reward was then offered for Ma’s capture.',
          origin: 'Ma Ping, “My Grandfather Ma Donglin,” speech text (Jan. 23, 2026; MDL-MEM-001)',
        },
        {
          text: 'The Army Prison instead describes two attempts: in the first, Ma’s distant nephew Fan Xili, posing as a rickshaw puller, was to shoot but failed because the safety catch was still on.',
          origin: 'Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, pp. 97–99 (MDL-LIT-001)',
        },
        {
          text: 'In the second, Ma fired three shots himself, the first striking an iron bar of the rickshaw, and Qian again was not hit; the date The Army Prison gives contradicts the date of the arrest and is not adopted here.',
          origin: 'Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, pp. 99–100 (MDL-LIT-001)',
        },
      ],
    ],
    relatedMaterials: [
      { archiveId: 'MDL-LIT-001', slugKey: 'huang-renke-lujun-jianyu' },
      { archiveId: 'MDL-MEM-001', slugKey: 'family-memory-ma-ping' },
      { archiveId: 'MDL-SITE-002', slugKey: 'nanshan-martyrs-cemetery-stele' },
      { archiveId: 'MDL-DOC-002', slugKey: '1929-04-12-huabei-ribao-qingdang-list' },
      { archiveId: 'MDL-HZ-002', slugKey: 'shao-yuanchong-diary-hangzhou-1927' },
      { archiveId: 'MDL-HZ-001', slugKey: 'li-yunhan-qingdang-hangzhou' },
      { archiveId: 'MDL-BIO-001', slugKey: '1928-02-25-lanfang-mourning-ma-donglin' },
    ],
  },
  {
    id: 'sec-5',
    numeralZh: '五',
    numeralEn: 'V',
    headingZh: '西湖岳坟被捕与慷慨就义（1928年1月—2月）',
    headingEn: 'Arrest at Yuefen & Execution (Jan.–Feb. 1928)',
    paragraphsZh: [
      [
        {
          text: '1928年1月，马东林自湖州回到杭州。',
          origin: '卓兰芳〈悼马东林同志〉（1928年2月25日），第29—30页（MDL-BIO-001）',
        },
        {
          text: '旧历丁卯年腊月二十八（公历1928年1月20日）晚上（原文「抵家之一日晚上」既可解作到家当天，也可解作到家后某日，本馆并存不强断），因反动同志告密，他与妻子、两名雇工及一名友人同时被捕。',
          origin: '卓兰芳〈悼马东林同志〉（1928年2月25日），第29—30页（MDL-BIO-001）；公历日期据农历换算',
        },
        {
          text: '家族演讲稿记，马东林与妻子、当时两岁的儿子马烈诚以及汤元炳一起被捕；汤元炳在陆军监狱关押五年，后曾任浙江省副省长。',
          origin: '马平《我的爷爷马东林》演讲稿（2026年1月23日，MDL-MEM-001）',
        },
        {
          text: '演讲稿称汤元炳是马东林的警卫员，《陆军监狱》则记他是来商谈工作的中共杭州地委人员。',
          origin: '马平《我的爷爷马东林》演讲稿（2026年1月23日，MDL-MEM-001）；黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第100页（MDL-LIT-001）',
        },
        {
          text: '《陆军监狱》引汤剑豪（元炳）的回忆：侦缉队包围马家后，邵宝康示意夹墙所在，马东林怕伤及家人，弃枪就捕。',
          origin: '黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第100–101页（MDL-LIT-001）',
        },
        {
          text: '马东林的妻子，家族记忆称名叫李素珍，《陆军监狱》作“李舍珍”。',
          origin: '马氏家族成员口述（本馆资料提供者转述）；黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第100–101页（MDL-LIT-001）',
        },
        {
          text: '卓兰芳悼文记同时被捕者为其妻、两名雇工和一名友人，两说人员不尽相同。',
          origin: '本馆据 MDL-BIO-001 与 MDL-MEM-001 比勘',
        },
        {
          text: '《陆军监狱》记抓捕在旧历大年三十，与卓兰芳所记腊月二十八晚不同，本传以1928年悼文为准。',
          origin: '黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第101页（MDL-LIT-001）',
        },
        {
          text: '1月28日《民国日报》〈杭州短简〉亦印证此案，称杭州市公安局长章烈（即1927年4月杭州代表团请愿要求撤换者）据报西湖岳坟马东林家设立共党秘密机关，派队缉拿到局，并于「昨」（约1月27日）解送特种刑庭讯办；但该短讯未列被捕者姓名、人数与具体缉拿日期。',
          origin: '《民国日报》1928年1月28日第二张第三版〈杭州短简〉（MDL-DOC-004）；章烈关联见 MDL-DOC-001、MDL-DOC-003',
        },
      ],
      [
        {
          text: '被捕解往侦探队途中，马东林自知必死，沿途高喊「共产党万岁」等口号。',
          origin: '卓兰芳〈悼马东林同志〉（1928年2月25日），第29—30页（MDL-BIO-001）',
        },
        {
          text: '入狱后他坚决未供出任何同志姓名与党的机关，使组织与同志未受丝毫牵连。',
          origin: '卓兰芳〈悼马东林同志〉（1928年2月25日），第29—30页（MDL-BIO-001）',
        },
        {
          text: '家族资料称他在狱中书有《狱中咏怀》：“马放东林，摇尾嚼草。人囚西牢，卧薪尝胆。”本馆所见较早的文字记载见于《陆军监狱》，但书中未交代诗句出处。',
          origin: '马东林孙女马平整理《我的爷爷马东林》（2026年1月25日定稿，MDL-MEM-001）；黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第104页（MDL-LIT-001）',
        },
        {
          text: '《陆军监狱》引沈安波回忆，记钱西樵以“网开一面”劝降，马东林只答“要杀就杀，何必罗嗦”。',
          origin: '黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第102–103页（MDL-LIT-001）',
        },
        {
          text: '1928年2月8日（悼文原文误作「去年二月八日」，本馆据署期考订），他与张秋人、门启冲（即赵晋先）、沈芝田（即沈士莲）、叶天底四位同志同被国民党政府枪决；就刑之际高呼「共产党万岁」。',
          origin: '卓兰芳〈悼马东林同志〉（1928年2月25日），第29—30页（MDL-BIO-001）',
        },
        {
          text: '《陆军监狱》引沈安波回忆称，就刑时马东林踢翻执刑官的桌子，张秋人抢起砚台砸向执刑官，刑场大乱。',
          origin: '黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第137–138页（MDL-LIT-001）',
        },
        {
          text: '悼文未记刑场；1983年墓碑碑文记他被捕于岳坟东山弄家中，1928年2月8日在杭州浙江陆军监狱遇害。',
          origin: '杭州南山烈士陵园马东林墓碑背面〈马东林烈士简历〉（杭州市人民政府1983年6月，MDL-SITE-002）',
        },
      ],
    ],
    paragraphsEn: [
      [
        {
          text: 'In January 1928, Ma Donglin returned from Huzhou to Hangzhou.',
          origin: 'Zhuo Lanfang, “Mourning Comrade Ma Donglin” (Feb. 25, 1928), pp. 29–30 (MDL-BIO-001)',
        },
        {
          text: 'On the evening of the 28th day of the 12th lunar month (January 20, 1928; the phrase “the evening of a day after reaching home” admits two readings and is left open), he was betrayed by an informer and arrested alongside his wife, two hired hands, and a friend.',
          origin: 'Zhuo Lanfang, “Mourning Comrade Ma Donglin” (Feb. 25, 1928), pp. 29–30 (MDL-BIO-001); lunar-to-Gregorian conversion',
        },
        {
          text: 'The family speech says Ma was arrested with his wife, his two-year-old son Ma Liecheng and Tang Yuanbing, who was held five years in the Army Prison and later served as vice-governor of Zhejiang.',
          origin: 'Ma Ping, “My Grandfather Ma Donglin,” speech text (Jan. 23, 2026; MDL-MEM-001)',
        },
        {
          text: 'The speech calls Tang his guard, while The Army Prison says he was a member of the CCP Hangzhou Local Committee who had come to discuss work.',
          origin: 'Ma Ping, “My Grandfather Ma Donglin,” speech text (Jan. 23, 2026; MDL-MEM-001); Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 100 (MDL-LIT-001)',
        },
        {
          text: 'The Army Prison quotes Tang Jianhao (Yuanbing) as recalling that, after detectives surrounded the house, Shao Baokang signalled where the hollow wall was, and Ma threw out his gun rather than see his family hurt.',
          origin: 'Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, pp. 100–101 (MDL-LIT-001)',
        },
        {
          text: 'Family memory gives the name of Ma’s wife as Li Suzhen; The Army Prison calls her Li Shezhen.',
          origin: 'Ma family members’ account, relayed by the archive’s contributor; Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, pp. 100–101 (MDL-LIT-001)',
        },
        {
          text: 'The 1928 essay instead names his wife, two hired hands and a friend; the two lists differ.',
          origin: 'MDL-BIO-001 compared with MDL-MEM-001',
        },
        {
          text: 'The Army Prison dates the arrest to Lunar New Year’s Eve, unlike Zhuo Lanfang’s evening of the 28th of the twelfth month; this biography follows the 1928 essay.',
          origin: 'Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 101 (MDL-LIT-001)',
        },
        {
          text: 'Minguo Ribao’s January 28 “Hangzhou Briefs” corroborated the raid, reporting that Public Security Director Zhang Lie—the very official the April 1927 delegation had sought to dismiss—raided Ma’s home at Yuefen, West Lake, and transferred the case to the Special Criminal Court “yesterday” (c. January 27), without listing detainees’ names, count, or exact raid date.',
          origin: 'Minguo Ribao, January 28, 1928, Sheet 2, p. 3 (MDL-DOC-004); Zhang Lie cross-ref to MDL-DOC-001 & MDL-DOC-003',
        },
      ],
      [
        {
          text: 'Knowing he faced death on the way to the detective squad, Ma shouted slogans including “Long live the Communist Party!”',
          origin: 'Zhuo Lanfang, “Mourning Comrade Ma Donglin” (Feb. 25, 1928), pp. 29–30 (MDL-BIO-001)',
        },
        {
          text: 'Under detention he refused to betray a single comrade’s name or Party office, leaving the organization and comrades untouched.',
          origin: 'Zhuo Lanfang, “Mourning Comrade Ma Donglin” (Feb. 25, 1928), pp. 29–30 (MDL-BIO-001)',
        },
        {
          text: 'Family material says he wrote a poem in prison: “A horse let loose in the eastern wood wags its tail and chews the grass; a man held in the western cell sleeps on brushwood and tastes gall.” The earliest written record the archive has seen is in The Army Prison, which does not say where the lines come from.',
          origin: '“My Grandfather Ma Donglin,” compiled by Ma Ping, Ma Donglin’s granddaughter (Jan. 25, 2026; MDL-MEM-001); Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 104 (MDL-LIT-001)',
        },
        {
          text: 'The Army Prison quotes Shen Anbo as recalling that Qian Xiqiao offered leniency and Ma answered only, “Kill me if you mean to; why all the talk?”',
          origin: 'Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, pp. 102–103 (MDL-LIT-001)',
        },
        {
          text: 'On February 8, 1928 (the essay reads “last year, February 8,” corrected from its February 25, 1928 dateline), the Kuomintang government executed him alongside Zhang Qiuren, Men Qichong (Zhao Jinxian), Shen Zhitian (Shen Shilian), and Ye Tiandi; at the execution ground they shouted “Long live the Communist Party!”',
          origin: 'Zhuo Lanfang, “Mourning Comrade Ma Donglin” (Feb. 25, 1928), pp. 29–30 (MDL-BIO-001)',
        },
        {
          text: 'The Army Prison further quotes Shen Anbo as saying that at the execution Ma kicked over the executing officer’s table while Zhang Qiuren flung the officer’s inkstone at him, throwing the ground into confusion.',
          origin: 'Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, pp. 137–138 (MDL-LIT-001)',
        },
        {
          text: 'The essay does not state the execution site; the 1983 stele records that he was arrested at home in Dongshan Lane, Yuefen, and killed at the Zhejiang Army Prison in Hangzhou on February 8, 1928.',
          origin: '“Life of Martyr Ma Donglin,” tomb stele, Nanshan Martyrs’ Cemetery (Hangzhou Municipal People’s Government, June 1983; MDL-SITE-002)',
        },
      ],
    ],
    relatedMaterials: [
      { archiveId: 'MDL-LIT-001', slugKey: 'huang-renke-lujun-jianyu' },
      { archiveId: 'MDL-MEM-001', slugKey: 'family-memory-ma-ping' },
      { archiveId: 'MDL-DOC-006', slugKey: '1951-04-19-martyr-family-certificate' },
      { archiveId: 'MDL-SITE-002', slugKey: 'nanshan-martyrs-cemetery-stele' },
      { archiveId: 'MDL-BIO-001', slugKey: '1928-02-25-lanfang-mourning-ma-donglin' },
      { archiveId: 'MDL-DOC-004', slugKey: '1928-01-28-minguo-ribao-arrest-report' },
      { archiveId: 'MDL-DOC-001', slugKey: '1927-04-03-shishi-xinbao-shanghai-trip' },
    ],
  },
  {
    id: 'sec-6',
    numeralZh: '六',
    numeralEn: 'VI',
    headingZh: '身后追悼与史料留存',
    headingEn: 'Commemoration & Surviving Sources',
    paragraphsZh: [
      [
        {
          text: '据悼文记述，农民听闻马东林被捕后天天为他求神祷祝，听闻他遭枪决后无不痛哭流涕。',
          origin: '卓兰芳〈悼马东林同志〉（1928年2月25日），第29—30页（MDL-BIO-001）',
        },
        {
          text: '1928年2月25日卓兰芳（署名「兰芳」）在杭州撰成〈悼马东林同志〉（原刊较可能是《布尔塞维克》，卷期尚未核实）时，马东林的妻子仍在狱中，家中仅余白发老母与幼儿。',
          origin: '卓兰芳〈悼马东林同志〉（1928年2月25日），第29—30页（MDL-BIO-001）',
        },
        {
          text: '1951年4月19日，中国人民解放军华东军区向马东林之子马烈诚颁发革命烈士家属证明书。',
          origin: '《华东军区革命烈士家属证明书》烈字第107号（1951年4月19日，MDL-DOC-006）；父子关系据马氏家族成员口述（本馆资料提供者转述）',
        },
        {
          text: '关于最初的葬处，《陆军监狱》记其遗体先浮葬清波门外，后经表兄换棺，葬于岳坟后山乌石峰下。',
          origin: '黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第138页（MDL-LIT-001）',
        },
        {
          text: '家族演讲稿则称马东林墓原在东山弄，1982年民政部门通知办理迁墓至杭州南山烈士陵园。',
          origin: '马平《我的爷爷马东林》演讲稿（2026年1月23日，MDL-MEM-001）；所引《杭州日报》2009年4月21日丁云川文本馆尚未查阅',
        },
        {
          text: '1983年2月，民政部颁发《革命烈士证明书》。',
          origin: '民政部《革命烈士证明书》（1983年，MDL-DOC-007）',
        },
        {
          text: '同年6月，杭州市人民政府署款的〈马东林烈士简历〉刻于南山烈士陵园墓碑背面。',
          origin: '南山烈士陵园墓碑背面〈马东林烈士简历〉（1983年6月，MDL-SITE-002）',
        },
        {
          text: '2014年9月2日，民政部又颁发《烈士证明书》。',
          origin: '民政部《烈士证明书》（2014年9月2日，照片见 MDL-MEM-001）',
        },
      ],
      [
        {
          text: '本传记述依据六件一手史料（MDL-BIO-001、MDL-DOC-001 至 MDL-DOC-004 及同时期杭州日记节录 MDL-HZ-002，其中 MDL-HZ-002 出自清党主持者视角且未提及马东林）与一则二手研究节录（MDL-HZ-001）交叉校勘而成，并参照1983年墓碑碑文（MDL-SITE-002）、烈士证明书与家族资料（MDL-DOC-006、MDL-DOC-007、MDL-MEM-001）等后人文字，所据内容均逐句注明，凡不同立场文献（如大公通信社〈另一方面之报告〉与立于清党一方的李云汉著作）均已注明来源与视角，供读者比读核验。',
          origin: '本站馆藏目录与编纂体例（MDL-BIO-001、MDL-DOC-001 至 MDL-DOC-004、MDL-HZ-001、MDL-HZ-002）',
        },
        {
          text: '各说不一时，本传以当时史料为准；家族记忆与纪实文学的内容在句中标明，仅供参照。',
          origin: '本站编纂体例',
        },
        {
          text: '后续若有新的档案、报刊、回忆录或方志材料入藏，本传将据实补充修订。',
          origin: '本站维护说明与动态计划政策（plan.md）',
        },
      ],
    ],
    paragraphsEn: [
      [
        {
          text: 'According to the memorial essay, local peasants prayed daily for Ma Donglin after his arrest and wept openly when news of his execution arrived.',
          origin: 'Zhuo Lanfang, “Mourning Comrade Ma Donglin” (Feb. 25, 1928), pp. 29–30 (MDL-BIO-001)',
        },
        {
          text: 'When Zhuo Lanfang (signing as “Lanfang”) wrote “Mourning Comrade Ma Donglin” in Hangzhou on February 25, 1928 (probably in the CCP journal Bolshevik; the issue is unverified), Ma’s wife remained in prison, leaving an aging mother and a young child at home.',
          origin: 'Zhuo Lanfang, “Mourning Comrade Ma Donglin” (Feb. 25, 1928), pp. 29–30 (MDL-BIO-001)',
        },
        {
          text: 'On April 19, 1951, the PLA East China Military Region issued a certificate for the family of a revolutionary martyr to Ma Donglin’s son, Ma Liecheng.',
          origin: 'PLA East China Military Region martyr’s family certificate, Lie no. 107 (April 19, 1951; MDL-DOC-006); relationship from the Ma family members’ account, relayed by the archive’s contributor',
        },
        {
          text: 'As for the first burial, The Army Prison says his body was given a shallow burial outside Qingbo Gate and was later re-coffined by a cousin and buried below Wushi Peak behind the Yue Fei tomb.',
          origin: 'Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 138 (MDL-LIT-001)',
        },
        {
          text: 'The family speech says Ma Donglin’s grave was originally in Dongshan Lane, and that in 1982 the civil affairs authorities gave notice to move it to the Nanshan Martyrs’ Cemetery.',
          origin: 'Ma Ping, “My Grandfather Ma Donglin,” speech text (Jan. 23, 2026; MDL-MEM-001); the text it cites by Ding Yunchuan (Hangzhou Daily, Apr. 21, 2009) has not been consulted by the archive',
        },
        {
          text: 'In February 1983 the Ministry of Civil Affairs issued a certificate of revolutionary martyr.',
          origin: 'Ministry of Civil Affairs certificate of revolutionary martyr (1983; MDL-DOC-007)',
        },
        {
          text: 'In June of that year a short life signed by the Hangzhou Municipal People’s Government was inscribed on his tomb stele at Nanshan Martyrs’ Cemetery.',
          origin: 'Tomb stele, Nanshan Martyrs’ Cemetery (June 1983; MDL-SITE-002)',
        },
        {
          text: 'On September 2, 2014 the Ministry issued a further martyr certificate.',
          origin: 'Ministry of Civil Affairs martyr certificate (Sept. 2, 2014; photograph in MDL-MEM-001)',
        },
      ],
      [
        {
          text: 'This biography is cross-checked against the six primary sources (MDL-BIO-001, MDL-DOC-001 through MDL-DOC-004, and the contemporary Hangzhou diary excerpt MDL-HZ-002, written from a purge organizer’s perspective and not mentioning Ma Donglin) and one secondary study excerpt (MDL-HZ-001) currently published in this archive, with reference to the 1983 tomb stele (MDL-SITE-002), the martyr certificates and family material (MDL-DOC-006, MDL-DOC-007, MDL-MEM-001), all later accounts cited sentence by sentence; sources written from opposing standpoints—such as the Dagong News Agency report and Li Yunhan’s pro-purge study—are explicitly identified so readers may compare perspectives.',
          origin: 'Archive catalog & editorial policy (MDL-BIO-001, MDL-DOC-001 to MDL-DOC-005, MDL-HZ-001, MDL-HZ-002)',
        },
        {
          text: 'Where accounts differ, this biography follows the contemporary sources; family memory and documentary literature are identified as such in the sentence and given for comparison only.',
          origin: 'Archive editorial policy',
        },
        {
          text: 'As additional archival records, newspapers, memoirs, or local histories enter the collection, this biography will be revised accordingly.',
          origin: 'Living plan policy (plan.md)',
        },
      ],
    ],
    relatedMaterials: [
      { archiveId: 'MDL-DOC-006', slugKey: '1951-04-19-martyr-family-certificate' },
      { archiveId: 'MDL-DOC-007', slugKey: '1983-martyr-certificate' },
      { archiveId: 'MDL-MEM-001', slugKey: 'family-memory-ma-ping' },
      { archiveId: 'MDL-BIO-001', slugKey: '1928-02-25-lanfang-mourning-ma-donglin' },
      { archiveId: 'MDL-DOC-001', slugKey: '1927-04-03-shishi-xinbao-shanghai-trip' },
      { archiveId: 'MDL-DOC-002', slugKey: '1929-04-12-huabei-ribao-qingdang-list' },
      { archiveId: 'MDL-DOC-003', slugKey: '1927-04-02-shishi-xinbao-delegation-arrival' },
      { archiveId: 'MDL-DOC-004', slugKey: '1928-01-28-minguo-ribao-arrest-report' },
      { archiveId: 'MDL-HZ-001', slugKey: 'li-yunhan-qingdang-hangzhou' },
      { archiveId: 'MDL-HZ-002', slugKey: 'shao-yuanchong-diary-hangzhou-1927' },
      { archiveId: 'MDL-SITE-002', slugKey: 'nanshan-martyrs-cemetery-stele' },
    ],
  },
];

export const ALL_BIOGRAPHY_REFS: TimelineMaterialRef[] = [
  { archiveId: 'MDL-BIO-001', slugKey: '1928-02-25-lanfang-mourning-ma-donglin' },
  { archiveId: 'MDL-DOC-001', slugKey: '1927-04-03-shishi-xinbao-shanghai-trip' },
  { archiveId: 'MDL-DOC-002', slugKey: '1929-04-12-huabei-ribao-qingdang-list' },
  { archiveId: 'MDL-DOC-003', slugKey: '1927-04-02-shishi-xinbao-delegation-arrival' },
  { archiveId: 'MDL-DOC-004', slugKey: '1928-01-28-minguo-ribao-arrest-report' },
  { archiveId: 'MDL-HZ-001', slugKey: 'li-yunhan-qingdang-hangzhou' },
  { archiveId: 'MDL-HZ-002', slugKey: 'shao-yuanchong-diary-hangzhou-1927' },
  { archiveId: 'MDL-SITE-002', slugKey: 'nanshan-martyrs-cemetery-stele' },
  { archiveId: 'MDL-DOC-006', slugKey: '1951-04-19-martyr-family-certificate' },
  { archiveId: 'MDL-MEM-001', slugKey: 'family-memory-ma-ping' },
  { archiveId: 'MDL-DOC-007', slugKey: '1983-martyr-certificate' },
];
