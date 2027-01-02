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
          text: '家族资料与纪实文学《陆军监狱》均记，他原姓施，未满周岁父母双亡，由杭州亲戚马阿兴收为养子；《陆军监狱》称马阿兴是他的表伯，住在东山弄。',
          origin: '马东林孙女马平整理《我的爷爷马东林》（2026年1月25日定稿，MDL-MEM-001）；黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第96–97页（MDL-LIT-001）',
        },
        {
          text: '卓兰芳悼文则记，他出身破产的小资产阶级家庭，父亲早死，少时没有受过完全的小学教育，在家中自己种田。',
          origin: '卓兰芳〈悼马东林同志〉（1928年2月25日），第29—30页（MDL-BIO-001）',
        },
        {
          text: '悼文没有提到收养一事，所说的“父亲”是生父还是养父，原文未说明。',
          origin: '本馆据 MDL-BIO-001 与 MDL-MEM-001 比勘',
        },
        {
          text: '他的生年与籍贯见于1983年墓碑碑文，但碑文未注明依据，卓兰芳悼文等本馆所收1920年代史料也没有记载这两项。',
          origin: '本馆据 MDL-BIO-001 与 MDL-SITE-002 比勘',
        },
        {
          text: '家族资料与《陆军监狱》均记他字旭初；《陆军监狱》又记他化名施仁，1906年生于嵊县一个施姓农家，生年与籍贯同碑文相合。',
          origin: '马东林孙女马平整理《我的爷爷马东林》（2026年1月25日定稿，MDL-MEM-001）；黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第97页（MDL-LIT-001）',
        },
      ],
      [
        {
          text: '1926年，马东林因家庭与人涉讼而辍耕，开始努力读书。',
          origin: '卓兰芳〈悼马东林同志〉（1928年2月25日），第29—30页（MDL-BIO-001）',
        },
        {
          text: '仅一年，他的学业便进步很快，无论文言还是白话，都能自由抒写。',
          origin: '卓兰芳〈悼马东林同志〉（1928年2月25日），第29—30页（MDL-BIO-001）',
        },
      ],
      [
        {
          text: '关于马东林的家业和名望，1928年1月27日《时报》的被捕报道称，他是岳坟当地的坟山业主，“既富積蓄、尤爲地方上之著名人物”。',
          origin: '《时报》1928年1月27日第一张第二版〈西湖岳坟马东林等被捕〉（MDL-DOC-009）',
        },
        {
          text: '据家族记忆，这里的“坟山”指岳坟的后山。',
          origin: '马氏家族成员口述（本馆资料提供者转述）',
        },
        {
          text: '“地方上之著名人物”一语，可与悼文相互印证：悼文记他组织了几千名农民，农民听说他被捕，天天为他求神祷祝，听说他被枪决，都为他痛哭流涕。',
          origin: '《时报》1928年1月27日第一张第二版〈西湖岳坟马东林等被捕〉（MDL-DOC-009）；卓兰芳〈悼马东林同志〉（1928年2月25日），第29—30页（MDL-BIO-001）',
        },
        {
          text: '家业方面，悼文虽称他家已经“破產”，仍把它归入小资产阶级，并记他家曾与人涉讼，被捕者中又有两名雇工；由此推测，马家可能仍有一些产业，与坟山业主之说并不相悖。',
          origin: '卓兰芳〈悼马东林同志〉（1928年2月25日），第29—30页（MDL-BIO-001）；推测为本馆据 MDL-DOC-009 比勘',
        },
        {
          text: '不过，“破產”与“既富積蓄”仍有出入：悼文出自同志之手，报道则依据公安局一方的消息，实际家境尚待地契、税册等材料查证。',
          origin: '本馆据 MDL-BIO-001 与 MDL-DOC-009 比勘',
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
          text: 'Family material and the documentary-literature book The Army Prison both say that he was born with the surname Shi, lost both parents before the age of one and was adopted by Ma Axing, a relative in Hangzhou; The Army Prison calls Ma Axing an elder cousin of his father, living in Dongshan Lane.',
          origin: '“My Grandfather Ma Donglin,” compiled by Ma Ping, Ma Donglin’s granddaughter (Jan. 25, 2026; MDL-MEM-001); Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, pp. 96–97 (MDL-LIT-001)',
        },
        {
          text: 'Zhuo Lanfang’s memorial essay says that he came from a bankrupt petty-bourgeois family, that his father died early, and that he never completed primary school and worked the land at home.',
          origin: 'Zhuo Lanfang, “Mourning Comrade Ma Donglin” (Feb. 25, 1928), pp. 29–30 (MDL-BIO-001)',
        },
        {
          text: 'The essay does not mention the adoption, nor say whether “father” means his birth father or his adoptive father.',
          origin: 'MDL-BIO-001 compared with MDL-MEM-001',
        },
        {
          text: 'His birth year and native place come from the 1983 stele, which names no source; the 1920s sources held here, including the memorial essay, record neither.',
          origin: 'MDL-BIO-001 compared with MDL-SITE-002',
        },
        {
          text: 'Family material and The Army Prison both give his courtesy name as Xuchu; The Army Prison adds the alias Shi Ren and has him born in 1906 to a Shi peasant family in Sheng County, agreeing with the stele on year and county.',
          origin: '“My Grandfather Ma Donglin,” compiled by Ma Ping, Ma Donglin’s granddaughter (Jan. 25, 2026; MDL-MEM-001); Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 97 (MDL-LIT-001)',
        },
      ],
      [
        {
          text: 'In 1926 a family lawsuit led him to give up farming, and he began to study in earnest.',
          origin: 'Zhuo Lanfang, “Mourning Comrade Ma Donglin” (Feb. 25, 1928), pp. 29–30 (MDL-BIO-001)',
        },
        {
          text: 'Within a single year he made rapid progress and could write freely in both classical and vernacular Chinese.',
          origin: 'Zhuo Lanfang, “Mourning Comrade Ma Donglin” (Feb. 25, 1928), pp. 29–30 (MDL-BIO-001)',
        },
      ],
      [
        {
          text: 'On his property and standing, Shibao’s report of the arrest on January 27, 1928 calls him the owner of grave-hill land at Yuefen, a man “with ample savings, and moreover a well-known figure in the locality.”',
          origin: 'Shibao, Jan. 27, 1928, Sheet 1, p. 2, “Ma Donglin and Others of Yuefen, West Lake, Arrested” (MDL-DOC-009)',
        },
        {
          text: 'According to family memory, the “grave-hill” was the hill behind the Yue Fei tomb.',
          origin: 'Ma family members’ account, relayed by the archive’s contributor',
        },
        {
          text: 'On his being well known, the newspaper and the memorial essay support each other: the essay says that he organized several thousand peasants, who prayed for him every day after hearing of his arrest and wept bitterly when they heard he had been shot.',
          origin: 'Shibao, Jan. 27, 1928, Sheet 1, p. 2, “Ma Donglin and Others of Yuefen, West Lake, Arrested” (MDL-DOC-009); Zhuo Lanfang, “Mourning Comrade Ma Donglin” (Feb. 25, 1928), pp. 29–30 (MDL-BIO-001)',
        },
        {
          text: 'On property, the essay calls the family “bankrupt” but still petty-bourgeois, mentions its lawsuit with others, and lists two hired hands among those arrested; the family may therefore still have had some property, which would be compatible with owning the grave-hill.',
          origin: 'Zhuo Lanfang, “Mourning Comrade Ma Donglin” (Feb. 25, 1928), pp. 29–30 (MDL-BIO-001); archive inference from comparison with MDL-DOC-009',
        },
        {
          text: '“Bankrupt” and “ample savings” still do not agree: the essay was written by a comrade, while the newspaper relied on information from the police side, and the family’s real circumstances remain to be checked against land deeds or tax registers.',
          origin: 'MDL-BIO-001 compared with MDL-DOC-009',
        },
      ],
    ],
    relatedMaterials: [
      { archiveId: 'MDL-LIT-001', slugKey: 'huang-renke-lujun-jianyu' },
      { archiveId: 'MDL-MEM-001', slugKey: 'family-memory-ma-ping' },
      { archiveId: 'MDL-SITE-002', slugKey: 'nanshan-martyrs-cemetery-stele' },
      { archiveId: 'MDL-BIO-001', slugKey: '1928-02-25-lanfang-mourning-ma-donglin' },
      { archiveId: 'MDL-DOC-009', slugKey: '1928-01-27-shibao-arrest-report' },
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
          text: '1983年墓碑碑文、家族资料与《陆军监狱》均记马东林1926年加入中国共产党。',
          origin: '杭州南山烈士陵园马东林墓碑背面〈马东林烈士简历〉（杭州市人民政府1983年6月，MDL-SITE-002）；马东林孙女马平整理《我的爷爷马东林》（2026年1月25日定稿，MDL-MEM-001）；黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第97–98页（MDL-LIT-001）',
        },
        {
          text: '卓兰芳1928年2月所撰悼文未写入党年份，只说他“加入本党祇有一年多”，与1926年之说大体相合。',
          origin: '卓兰芳〈悼马东林同志〉（1928年2月25日），第29—30页（MDL-BIO-001）',
        },
        {
          text: '家族资料称他由卓兰芳、郦咸明介绍入党，主要在杭县一带领导农民开展革命运动。',
          origin: '马东林孙女马平整理《我的爷爷马东林》（2026年1月25日定稿，MDL-MEM-001）',
        },
        {
          text: '家族演讲稿与《陆军监狱》又记，他1924年已加入国民党；《陆军监狱》并记他入共产党后，在灵隐、玉泉一带发展党员，建立秘密党组织。',
          origin: '马平《我的爷爷马东林》演讲稿（2026年1月23日，MDL-MEM-001）；黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第97–98页（MDL-LIT-001）',
        },
        {
          text: '1926年冬，他发展鸭兰村青年马国华入党。',
          origin: '展板“中共鸭兰村支部成立”（照片见 MDL-MEM-001；展陈单位未显示）',
        },
        {
          text: '据悼文，马东林1927年开始参加革命工作，担任国民党杭县县党部农运主任。',
          origin: '卓兰芳〈悼马东林同志〉（1928年2月25日），第29—30页（MDL-BIO-001）',
        },
        {
          text: '此前，1926年10月浙江省长夏超宣言响应革命，旋即败退，浙江重为孙传芳部将孟昭月所据；同年12月，北伐军东路军攻占福建，随后向浙江推进。',
          origin: '李云汉《从容共到清党》第十章第三节（电子书，页码待核，MDL-HZ-001）',
        },
      ],
      [
        {
          text: '北伐军尚未到达杭州、孙传芳军队正在溃退之际，马东林领导西湖农民组织别动队，破坏孙军。',
          origin: '卓兰芳〈悼马东林同志〉（1928年2月25日），第29—30页（MDL-BIO-001）',
        },
        {
          text: '据李云汉《从容共到清党》，1927年2月18日东路军克复杭州，随后中央派张人杰、蔡元培、蒋尊簋、褚辅成等组织浙江临时政治会议，并成立临时政务委员会；政务委员会主席本为张人杰，因其无法分身，由褚辅成暂代。',
          origin: '李云汉《从容共到清党》第十章第三节（电子书，页码待核，MDL-HZ-001）',
        },
      ],
    ],
    paragraphsEn: [
      [
        {
          text: 'The 1983 stele, family material and The Army Prison all say that Ma Donglin joined the Chinese Communist Party in 1926.',
          origin: '“Life of Martyr Ma Donglin,” tomb stele, Nanshan Martyrs’ Cemetery (Hangzhou Municipal People’s Government, June 1983; MDL-SITE-002); “My Grandfather Ma Donglin,” compiled by Ma Ping, Ma Donglin’s granddaughter (Jan. 25, 2026; MDL-MEM-001); Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, pp. 97–98 (MDL-LIT-001)',
        },
        {
          text: 'Zhuo Lanfang’s essay of February 1928 gives no year, saying only that he had been in the Party “only a little over a year,” which broadly agrees with 1926.',
          origin: 'Zhuo Lanfang, “Mourning Comrade Ma Donglin” (Feb. 25, 1928), pp. 29–30 (MDL-BIO-001)',
        },
        {
          text: 'Family material says Zhuo Lanfang and Li Xianming sponsored him and that he led peasant work mainly around Hang County.',
          origin: '“My Grandfather Ma Donglin,” compiled by Ma Ping, Ma Donglin’s granddaughter (Jan. 25, 2026; MDL-MEM-001)',
        },
        {
          text: 'The family speech and The Army Prison also say that he had joined the Kuomintang in 1924; The Army Prison adds that, once a Communist, he recruited members and built a clandestine organization around Lingyin and Yuquan.',
          origin: 'Ma Ping, “My Grandfather Ma Donglin,” speech text (Jan. 23, 2026; MDL-MEM-001); Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, pp. 97–98 (MDL-LIT-001)',
        },
        {
          text: 'In the winter of 1926 he recruited Ma Guohua, a young man of Yalan village.',
          origin: 'Exhibition panel on the Yalan village branch (photograph in MDL-MEM-001; venue not shown)',
        },
        {
          text: 'According to the essay, Ma Donglin began revolutionary work in 1927 as peasant-movement director of the Kuomintang Hang County branch.',
          origin: 'Zhuo Lanfang, “Mourning Comrade Ma Donglin” (Feb. 25, 1928), pp. 29–30 (MDL-BIO-001)',
        },
        {
          text: 'Earlier, in October 1926, Governor Xia Chao of Zhejiang had declared for the revolution and was quickly defeated, leaving the province to Sun Chuanfang’s commander Meng Zhaoyue; in December the Northern Expedition’s Eastern Route Army captured Fujian and then advanced toward Zhejiang.',
          origin: 'Li Yunhan, From Admitting the Communists to the Party Purge, ch. 10 §3 (e-book, pagination pending, MDL-HZ-001)',
        },
      ],
      [
        {
          text: 'Before the Northern Expedition army reached Hangzhou, while Sun Chuanfang’s forces were retreating, Ma led West Lake peasants in an action corps to disrupt Sun’s troops.',
          origin: 'Zhuo Lanfang, “Mourning Comrade Ma Donglin” (Feb. 25, 1928), pp. 29–30 (MDL-BIO-001)',
        },
        {
          text: 'According to Li Yunhan’s study, the Eastern Route Army captured Hangzhou on February 18, 1927, after which the central authorities formed Zhejiang’s Provisional Political Conference and Provisional Administrative Committee; Zhang Renjie was the committee’s chairman, but as he could not attend, Chu Fucheng acted in his place.',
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
          text: '1927年3月下旬，杭州总工会与职工联合会的冲突骤然激化；职工联合会原为东阳工界同乡会，由杜震卿等人组织，李云汉称杜为“反共工人领袖”。',
          origin: '《时事新报》1927年4月3日第一张第四版（MDL-DOC-001）；李云汉《从容共到清党》第十章第三节（MDL-HZ-001）',
        },
        {
          text: '3月28日，省政府答复总工会代表，已令公安局解散职工联合会；29日，政务委员会又议决下令解散，职工联合会当天仍集会游行。',
          origin: '《时事新报》1927年4月2日（MDL-DOC-003）及4月3日（MDL-DOC-001）；李云汉《从容共到清党》第十章第三节（MDL-HZ-001）',
        },
        {
          text: '同在29日（电文署韵目“艳”），杭州总工会致电蒋总司令，欢迎他来浙视察。',
          origin: '《时事新报》1927年4月2日第二张第一版〈杭总工会电迎蒋总司令〉（MDL-DOC-003）',
        },
        {
          text: '3月30日，职工联合会的游行队伍与总工会纠察队发生冲突。',
          origin: '《时事新报》1927年4月3日第一张第四版（MDL-DOC-001）；李云汉《从容共到清党》第十章第三节（MDL-HZ-001）',
        },
        {
          text: '31日，总工会发动总同盟罢工，并召开市民大会，会后整队向省政府请愿；东路军总指挥部留守主任罗为雄与公安局长章烈所属军警鸣枪驱散队伍，并逮捕工人、学生。',
          origin: '《时事新报》1927年4月3日第一张第四版（MDL-DOC-001）；李云汉《从容共到清党》第十章第三节（MDL-HZ-001）',
        },
        {
          text: '杭州各团体代表梁子光、裘英等随后致电武汉国民政府，请求保护民众团体、惩办章烈。',
          origin: '《时事新报》1927年4月3日第一张第四版〈各团体致中央电〉（MDL-DOC-001）',
        },
      ],
      [
        {
          text: '关于冲突的责任与伤亡，当时各方说法不一：总工会一方称纠察队伤26人，另有1人性命垂危；大公通信社所发、接近职工联合会一方的报告称该会死6人、伤百数十人；日本东方社4月1日电则称死8人、伤七八十人。',
          origin: '《时事新报》1927年4月3日第一张第四版各稿与编者按（MDL-DOC-001）',
        },
        {
          text: '《时事新报》将前两种报告同版刊出，并在编者按中说明消息不免纷歧。',
          origin: '《时事新报》1927年4月3日第一张第四版各稿与编者按（MDL-DOC-001）',
        },
        {
          text: '赴沪代表称，职工会把持电报局，真相难以外传；3月31日当晚，马东林与杭州各界代表离杭赴沪。',
          origin: '《时事新报》1927年4月3日第一张第四版〈来沪代表之报告〉与〈代表上总司令文〉（MDL-DOC-001）',
        },
      ],
      [
        {
          text: '4月1日下午三时，代表团赴国民革命军总司令部谒见蒋总司令，请求撤换公安局长章烈，封闭职工联合会，并拘捕杜震卿（次日同报作“杜震乡”）等四人。',
          origin: '《时事新报》1927年4月2日第二张第一版〈杭州总工会代表来沪〉（MDL-DOC-003）；姓名据《时报》1927年4月3日',
        },
        {
          text: '蒋氏因军务繁忙，由“马秘书处长”代见，答应转达；原报未写其全名，《时报》4月3日记代见者为秘书长马文车。',
          origin: '《时事新报》1927年4月2日第二张第一版〈杭州总工会代表来沪〉（MDL-DOC-003）；姓名据《时报》1927年4月3日',
        },
        {
          text: '4月2日下午四时，代表团在上海总工会议事厅招待新闻记者，由梁子光陈述事变经过。',
          origin: '《时事新报》1927年4月3日第一张第四版〈来沪代表之报告〉与〈代表上总司令文〉（MDL-DOC-001）',
        },
        {
          text: '次日报纸刊出代表团致蒋总司令的联名呈文，马东林署名为“杭县农民协会马东林”。',
          origin: '《时事新报》1927年4月3日第一张第四版〈来沪代表之报告〉与〈代表上总司令文〉（MDL-DOC-001）',
        },
        {
          text: '据李云汉记载，第二十二师师长陈继承到杭后，与省党部、省政府、总工会议定办法；《时事新报》报道，4月2日杭州全城恢复原状，沪杭客车重新通行。',
          origin: '李云汉《从容共到清党》第十章第三节（MDL-HZ-001）；《时事新报》1927年4月3日〈杭州昨日已复业〉导语（MDL-DOC-001）',
        },
      ],
    ],
    paragraphsEn: [
      [
        {
          text: 'In late March 1927, conflict escalated sharply in Hangzhou between the General Labor Union and the rival Workers’ Federation, formerly the Dongyang workers’ native-place association; it was organized by Du Zhenqing and others, and Li Yunhan calls Du an “anti-Communist labor leader.”',
          origin: 'Shishi Xinbao, April 3, 1927, Sheet 1, p. 4 (MDL-DOC-001); Li Yunhan, ch. 10 §3 (MDL-HZ-001)',
        },
        {
          text: 'On March 28 the provincial government told union delegates that Public Security had been ordered to dissolve the Federation; on March 29 the Administrative Committee also resolved on dissolution, yet the Federation rallied and marched that day.',
          origin: 'Shishi Xinbao, April 2 (MDL-DOC-003) & April 3, 1927 (MDL-DOC-001); Li Yunhan, ch. 10 §3 (MDL-HZ-001)',
        },
        {
          text: 'Also on March 29 (the telegram is dated with the rhyme code “yan”), the General Labor Union telegraphed Chiang Kai-shek welcoming him to inspect Zhejiang.',
          origin: 'Shishi Xinbao, April 2, 1927, Sheet 2, p. 1 (MDL-DOC-003)',
        },
        {
          text: 'On March 30 the Federation’s marchers clashed with the union’s pickets.',
          origin: 'Shishi Xinbao, April 3, 1927, Sheet 1, p. 4 (MDL-DOC-001); Li Yunhan, ch. 10 §3 (MDL-HZ-001)',
        },
        {
          text: 'On March 31 the union began a general strike and held a mass meeting, after which the crowd set out to petition the provincial government; troops and police under Luo Weixiong, rear-headquarters director of the Eastern Route Army, and Public Security Director Zhang Lie fired to disperse it and arrested workers and students.',
          origin: 'Shishi Xinbao, April 3, 1927, Sheet 1, p. 4 (MDL-DOC-001); Li Yunhan, ch. 10 §3 (MDL-HZ-001)',
        },
        {
          text: 'Liang Ziguang, Qiu Ying and other delegates of Hangzhou organizations then telegraphed the National Government in Wuhan, asking it to protect popular organizations and punish Zhang Lie.',
          origin: 'Shishi Xinbao, April 3, 1927, Sheet 1, p. 4 (MDL-DOC-001)',
        },
      ],
      [
        {
          text: 'Contemporary accounts differed on blame and casualties: the union side counted 26 pickets wounded and one more in critical condition; a report from the Dagong News Agency, close to the Federation, claimed 6 dead and well over 100 injured on the Federation’s side; and a Japanese Oriental News Agency wire of April 1 gave 8 dead and 70–80 injured.',
          origin: 'Shishi Xinbao, April 3, 1927, Sheet 1, p. 4, including Editor’s Note (MDL-DOC-001)',
        },
        {
          text: 'Shishi Xinbao printed the first two reports on the same page, with an editor’s note that the news was bound to conflict.',
          origin: 'Shishi Xinbao, April 3, 1927, Sheet 1, p. 4, including Editor’s Note (MDL-DOC-001)',
        },
        {
          text: 'The delegates said that the Workers’ Federation controlled the telegraph office and kept the truth from getting out; on the evening of March 31, Ma Donglin left Hangzhou for Shanghai with the other civic delegates.',
          origin: 'Shishi Xinbao, April 3, 1927, Sheet 1, p. 4 (MDL-DOC-001)',
        },
      ],
      [
        {
          text: 'At 3:00 p.m. on April 1, the delegation called at General Headquarters in Shanghai to ask Chiang Kai-shek to dismiss Zhang Lie, close the Workers’ Federation, and arrest Du Zhenqing (printed “Du Zhenxiang” the next day) and three others.',
          origin: 'Shishi Xinbao, April 2, 1927, Sheet 2, p. 1 (MDL-DOC-003); name from Shibao, April 3, 1927',
        },
        {
          text: 'Chiang being occupied with military affairs, Secretariat Chief Ma received them and agreed to pass on their requests; the report gives no personal name, but Shibao of April 3 names the man who received them as Secretary-General Ma Wenche.',
          origin: 'Shishi Xinbao, April 2, 1927, Sheet 2, p. 1 (MDL-DOC-003); name from Shibao, April 3, 1927',
        },
        {
          text: 'At 4:00 p.m. on April 2, the delegates met the press at the Shanghai General Labor Union assembly hall, where Liang Ziguang described the events.',
          origin: 'Shishi Xinbao, April 3, 1927, Sheet 1, p. 4 (MDL-DOC-001)',
        },
        {
          text: 'The next day’s paper printed the delegation’s joint petition to Chiang, which Ma signed as “Hang County Peasant Association, Ma Donglin.”',
          origin: 'Shishi Xinbao, April 3, 1927, Sheet 1, p. 4 (MDL-DOC-001)',
        },
        {
          text: 'Li Yunhan records that 22nd Division commander Chen Jicheng, on reaching Hangzhou, agreed terms with the provincial Party branch, the provincial government and the union; Shishi Xinbao reported that the city returned to normal and Shanghai–Hangzhou passenger trains resumed on April 2.',
          origin: 'Li Yunhan, ch. 10 §3 (MDL-HZ-001); Shishi Xinbao, April 3, 1927 (MDL-DOC-001)',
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
          text: '赴沪请愿数日后，1927年4月9日，中国国民党中央监察委员邓泽如、黄绍雄、吴稚晖、李石曾、蔡元培、古应芬、张静江、陈果夫发出〈护党救国通电〉（署韵目“青”）；所附〈中央监察委员会举发之共党名单〉列有“马东林”，与同赴上海请愿的宓维琮、裘英、梁子光相邻。',
          origin: '《华北日报》1929年4月12日第七版重刊原电与名单（MDL-DOC-002）',
        },
        {
          text: '据李云汉记载，国民政府随后发出秘字第一号命令，通缉首批名单所列各人，其中四人的先后次序与《华北日报》所刊一致。',
          origin: '李云汉《从容共到清党》第十章第二节（电子书，页码待核，MDL-HZ-001）',
        },
        {
          text: '4月12日上海清党发动后，浙江清党主持者之一邵元冲于14日抵达杭州；据其日记，当晚即以政治会议浙江分会名义布告接办党政，褚辅成与沈钧儒被看守于行营，16日接收浙江省党部。',
          origin: '《邵元冲日记》（1927年4月14日、16日），第317—318页（MDL-HZ-002）',
        },
        {
          text: '李云汉又记，此后宁波总工会被解散，嘉兴县党部被毁；4月27日，杭州各界在欢迎李烈钧的大会上通过护党救国通电，他称浙江清党运动至此达于顶峰。',
          origin: '李云汉《从容共到清党》第十章第三节（电子书，页码待核，MDL-HZ-001）',
        },
      ],
      [
        {
          text: '马东林遭通缉后，转入秘密工作。',
          origin: '卓兰芳〈悼马东林同志〉（1928年2月25日），第29—30页（MDL-BIO-001）',
        },
        {
          text: '1927年6月中共浙江省委成立，他担任农民部秘书，并负责杭县农民运动。',
          origin: '卓兰芳〈悼马东林同志〉（1928年2月25日），第29—30页（MDL-BIO-001）',
        },
        {
          text: '卓兰芳在悼文中写道，杭州党所领导的农民运动由他一手创造；他组织了几千名农民，指导他们斗争，并在农民群众中建立了许多党支部。',
          origin: '卓兰芳〈悼马东林同志〉（1928年2月25日），第29—30页（MDL-BIO-001）',
        },
        {
          text: '据展板记述，“四一二”政变后，他到鸭兰村与马国华一起发展党员，6月在马九成家主持成立中共鸭兰村支部，由马国华任书记；展板称这是杭州市第一个村支部。',
          origin: '展板“中共鸭兰村支部成立”（照片见 MDL-MEM-001；展陈单位未显示）；中共杭州市委党史研究室复函（2022年1月25日，MDL-DOC-011）',
        },
        {
          text: '另一展板记，1927年9月中共杭县县委建立，他任县委委员，与马国华一起建立王家庄、林家兜、行宫塘三个党支部；10月，又与王家谟主持成立中共西镇区委。',
          origin: '展板“杭县党组织的发展壮大”（照片见 MDL-MEM-001；展陈单位未显示）',
        },
        {
          text: '悼文记，10月以后省委改组，他任候补委员，曾一度被派往湖州负责工作。',
          origin: '卓兰芳〈悼马东林同志〉（1928年2月25日），第29—30页（MDL-BIO-001）',
        },
        {
          text: '1983年墓碑碑文所列职务更多：中共杭县县委委员、组织部长、武装部长，西湖区区委书记，中共浙江省委委员和省委特派员，在杭州、湖州、衢州、金华一带从事农运工作。',
          origin: '杭州南山烈士陵园马东林墓碑背面〈马东林烈士简历〉（杭州市人民政府1983年6月，MDL-SITE-002）',
        },
        {
          text: '碑文所称“省委委员”，与悼文所记“候补委员”不同，本传以悼文为准。',
          origin: '本馆据 MDL-BIO-001 与 MDL-SITE-002 比勘',
        },
      ],
      [
        {
          text: '据《陆军监狱》，1927年7月马东林任中共浙江省委浙西特派员，前往金华、衢州执行任务，途经桐庐时，因当地一名警察报信而脱险。',
          origin: '黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第103页（MDL-LIT-001）',
        },
        {
          text: '家族演讲稿与《陆军监狱》均记，同年9月他在桐乡被捕，当夜由县长钱独罕放走；《陆军监狱》称钱独罕随后加入共产党，演讲稿则说他并非被策反，本来就是共产党员。',
          origin: '马平《我的爷爷马东林》演讲稿（2026年1月23日，MDL-MEM-001）；黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第103–104页（MDL-LIT-001）',
        },
      ],
      [
        {
          text: '家族演讲稿与《陆军监狱》均记，马东林受贝介夫之命组建“打狗队”，谋刺浙江省特种刑庭庭长钱西樵。',
          origin: '马平《我的爷爷马东林》演讲稿（2026年1月23日，MDL-MEM-001）；黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第97–99页（MDL-LIT-001）',
        },
        {
          text: '演讲稿又记，贝介夫遇难后，省委军事部指示打狗队务必消灭钱西樵，由马东林指挥。',
          origin: '马平《我的爷爷马东林》演讲稿（2026年1月23日，MDL-MEM-001）',
        },
        {
          text: '行刺经过，两种记载不同：演讲稿说，马东林率队守候，向乘黄包车经过的钱西樵连发数枪，子弹打穿车靠背而未击中，此后他被悬赏缉拿。',
          origin: '马平《我的爷爷马东林》演讲稿（2026年1月23日，MDL-MEM-001）',
        },
        {
          text: '《陆军监狱》则记行刺两次：第一次在1927年10月27日，马东林拉黄包车接应，由远房堂侄范希利开枪，因手枪保险未打开而未遂。',
          origin: '黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第97–99页（MDL-LIT-001）',
        },
        {
          text: '第二次由马东林本人连开三枪，第一枪打在黄包车的铁档上，钱西樵仍未中弹；《陆军监狱》将此事系于1928年1月25日，反而晚于该书所记的被捕日期，本传不采用这一日期。',
          origin: '黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第99–101页（MDL-LIT-001）',
        },
      ],
    ],
    paragraphsEn: [
      [
        {
          text: 'Days after the Shanghai petition, on April 9, 1927 (rhyme code “qing”), eight members of the Kuomintang Central Supervisory Committee issued a circular telegram; the attached list of denounced Communists named “Ma Donglin” beside his fellow delegates Mi Weicong, Qiu Ying, and Liang Ziguang.',
          origin: 'Huabei Ribao, April 12, 1929, p. 7 reprint (MDL-DOC-002)',
        },
        {
          text: 'According to Li Yunhan, the National Government then issued Secret Order No. 1 for the arrest of those on a first wanted list, where the four names appear in the same order as in Huabei Ribao.',
          origin: 'Li Yunhan, ch. 10 §2 (e-book, pagination pending, MDL-HZ-001)',
        },
        {
          text: 'After the April 12 purge began in Shanghai, Shao Yuanchong, one of the organizers of the purge in Zhejiang, reached Hangzhou on April 14; his diary records that a notice went out that evening, in the name of the Zhejiang branch of the Political Conference, taking over Party and government affairs, that Chu Fucheng and Shen Junru were held under guard at the field headquarters, and that he took over the provincial Party office on April 16.',
          origin: 'Shao Yuanchong Diary (Apr. 14 & 16, 1927), pp. 317–318 (MDL-HZ-002)',
        },
        {
          text: 'Li Yunhan also records that Ningbo’s General Labor Union was dissolved and Jiaxing’s county Party office wrecked, and that on April 27 a Hangzhou rally welcoming Li Liejun adopted a “protect the Party, save the nation” telegram calling for a campaign against Wuhan, which he describes as the peak of the purge in Zhejiang.',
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
          origin: 'Exhibition panel on the Yalan village branch (photograph in MDL-MEM-001; venue not shown); Reply of the CCP Hangzhou Municipal Committee Party History Research Office (Jan. 25, 2022; MDL-DOC-011)',
        },
        {
          text: 'A second panel records that he was a member of the Hang County Committee formed in September 1927, that he and Ma Guohua set up branches at Wangjiazhuang, Linjiadou and Xinggongtang, and that in October he and Wang Jiamo presided over the founding of the Xizhen District Committee.',
          origin: 'Exhibition panel on the Hang County Party organization (photograph in MDL-MEM-001; venue not shown)',
        },
        {
          text: 'The essay records that after the Provincial Committee was reorganized in October he became an alternate member and was sent for a time to lead work in Huzhou.',
          origin: 'Zhuo Lanfang, “Mourning Comrade Ma Donglin” (Feb. 25, 1928), pp. 29–30 (MDL-BIO-001)',
        },
        {
          text: 'The 1983 stele lists more posts: member of the CCP Hang County Committee, head of organization, head of armed affairs, West Lake District secretary, member of the Zhejiang Provincial Committee and its special commissioner, doing peasant work around Hangzhou, Huzhou, Quzhou and Jinhua.',
          origin: '“Life of Martyr Ma Donglin,” tomb stele, Nanshan Martyrs’ Cemetery (Hangzhou Municipal People’s Government, June 1983; MDL-SITE-002)',
        },
        {
          text: 'The stele’s “member of the Provincial Committee” differs from the essay’s “alternate member”; this biography follows the essay.',
          origin: 'MDL-BIO-001 compared with MDL-SITE-002',
        },
      ],
      [
        {
          text: 'According to The Army Prison, in July 1927 Ma became the provincial committee’s special commissioner for western Zhejiang and, passing through Tonglu on the way to Jinhua and Quzhou, escaped on a warning from a local policeman.',
          origin: 'Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 103 (MDL-LIT-001)',
        },
        {
          text: 'The family speech and The Army Prison both say that he was arrested in Tongxiang that September and released the same night by the county head, Qian Duhan; The Army Prison has Qian join the Communist Party afterward, while the speech says he had not been won over but was a Communist himself.',
          origin: 'Ma Ping, “My Grandfather Ma Donglin,” speech text (Jan. 23, 2026; MDL-MEM-001); Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, pp. 103–104 (MDL-LIT-001)',
        },
      ],
      [
        {
          text: 'The family speech and The Army Prison both say that, on Bei Jiefu’s orders, Ma formed an armed squad to kill Qian Xiqiao, head of the Zhejiang Special Criminal Court.',
          origin: 'Ma Ping, “My Grandfather Ma Donglin,” speech text (Jan. 23, 2026; MDL-MEM-001); Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, pp. 97–99 (MDL-LIT-001)',
        },
        {
          text: 'The speech adds that after Bei’s death the provincial military department ordered the squad to make sure of killing Qian, under Ma’s command.',
          origin: 'Ma Ping, “My Grandfather Ma Donglin,” speech text (Jan. 23, 2026; MDL-MEM-001)',
        },
        {
          text: 'The two accounts of the attempt differ: the speech says Ma lay in wait with the squad and fired several shots at Qian as he passed in a rickshaw; the bullets pierced the seat back but missed him, and a reward was then offered for Ma’s capture.',
          origin: 'Ma Ping, “My Grandfather Ma Donglin,” speech text (Jan. 23, 2026; MDL-MEM-001)',
        },
        {
          text: 'The Army Prison describes two attempts: in the first, on October 27, 1927, Ma pulled a rickshaw as the getaway while his distant nephew Fan Xili was to shoot, but the safety catch was still on and the gun did not fire.',
          origin: 'Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, pp. 97–99 (MDL-LIT-001)',
        },
        {
          text: 'In the second, Ma fired three shots himself, the first striking an iron bar of the rickshaw, and Qian again was not hit; The Army Prison dates this to January 25, 1928, later than its own date for Ma’s arrest, and that date is not adopted here.',
          origin: 'Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, pp. 99–101 (MDL-LIT-001)',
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
      { archiveId: 'MDL-DOC-011', slugKey: '2022-yalan-branch-reply' },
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
          text: '旧历丁卯年腊月二十八（1928年1月20日）晚上，因“反动同志”告密，他与妻子、两名雇工及一名友人同时被捕。',
          origin: '卓兰芳〈悼马东林同志〉（1928年2月25日），第29—30页（MDL-BIO-001）；公历日期据农历换算',
        },
        {
          text: '悼文称被捕在“抵家之一日晚上”，既可解作到家当天，也可解作到家后的某一天，本馆不作断定。',
          origin: '卓兰芳〈悼马东林同志〉（1928年2月25日），第29—30页（MDL-BIO-001）',
        },
        {
          text: '关于同时被捕的人，后出记载与悼文不尽相同：家族演讲稿记为妻子、当时两岁的儿子马烈诚和汤元炳；《陆军监狱》记为妻子、马东林的两个表兄和汤元炳（汤剑豪）。',
          origin: '马平《我的爷爷马东林》演讲稿（2026年1月23日，MDL-MEM-001）；黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第100–101页（MDL-LIT-001）',
        },
        {
          text: '演讲稿称汤元炳是马东林的警卫员，《陆军监狱》则记他是中共杭州地委人员，当时来找马东林商谈工作。',
          origin: '马平《我的爷爷马东林》演讲稿（2026年1月23日，MDL-MEM-001）；黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第100页（MDL-LIT-001）',
        },
        {
          text: '据演讲稿，汤元炳在陆军监狱关押五年，后来曾任浙江省副省长。',
          origin: '马平《我的爷爷马东林》演讲稿（2026年1月23日，MDL-MEM-001）',
        },
        {
          text: '《陆军监狱》引汤元炳的回忆：侦缉队包围马家，马东林躲入夹墙，邵宝康向侦缉队示意夹墙所在；马东林怕伤及在场的人，把枪扔出，随即被捕。',
          origin: '黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第100–101页（MDL-LIT-001）',
        },
        {
          text: '马东林妻子的姓名，家族记忆作“李素珍”，《陆军监狱》作“李舍珍”。',
          origin: '马氏家族成员口述（本馆资料提供者转述）；黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第100–101页（MDL-LIT-001）',
        },
        {
          text: '被捕日期也有异说：《陆军监狱》记在旧历大年三十，演讲稿也说在“除夕凌晨”，均与悼文所记腊月二十八晚不同；1983年墓碑碑文记1月20日，与悼文相合，本传以悼文为准。',
          origin: '黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第101页（MDL-LIT-001）；马平《我的爷爷马东林》演讲稿（2026年1月23日，MDL-MEM-001）；杭州南山烈士陵园马东林墓碑背面〈马东林烈士简历〉（杭州市人民政府1983年6月，MDL-SITE-002）；本馆 MDL-BIO-001 比勘',
        },
        {
          text: '1928年1月28日《民国日报》〈杭州短简〉也报道了此案：杭州市公安局长章烈据报，西湖岳坟马东林家设有共产党秘密机关，派队缉拿到局，“昨”（约1月27日）已解送特种刑庭讯办。',
          origin: '《民国日报》1928年1月28日第二张第三版〈杭州短简〉（MDL-DOC-004）；章烈关联见 MDL-DOC-001、MDL-DOC-003',
        },
        {
          text: '章烈正是1927年4月杭州代表团请求撤换的公安局长；这则短讯没有写明被捕者的姓名、人数和缉拿日期。',
          origin: '《民国日报》1928年1月28日第二张第三版〈杭州短简〉（MDL-DOC-004）；章烈关联见 MDL-DOC-001、MDL-DOC-003',
        },
        {
          text: '1月27日《时报》对抓捕经过记得更详细：二十日下午，公安局据密探报告，由局长章一定（即章烈）、侦探长金然派探员十名到岳坟，捕获马东林等三人，略加审讯后解送特种刑庭。',
          origin: '《时报》1928年1月27日第一张第二版〈西湖岳坟马东林等被捕〉（MDL-DOC-009）；章烈字一定，据〈黄埔军校第一二期步科考官章烈〉，抗日战争纪念网',
        },
        {
          text: '《时报》所记日期与悼文相合，时辰和人数则不同：悼文记在晚上，被捕五人；报道没有写明另外两人的姓名。',
          origin: '《时报》1928年1月27日第一张第二版〈西湖岳坟马东林等被捕〉（MDL-DOC-009）；本馆据 MDL-BIO-001 比勘',
        },
        {
          text: '《时报》又称马东林是当地坟山业主、地方上的著名人物，与悼文的比照见第一章。',
          origin: '《时报》1928年1月27日第一张第二版〈西湖岳坟马东林等被捕〉（MDL-DOC-009）',
        },
      ],
      [
        {
          text: '被押往侦探队途中，马东林自知必死，沿途高喊“共产党万岁”等口号。',
          origin: '卓兰芳〈悼马东林同志〉（1928年2月25日），第29—30页（MDL-BIO-001）',
        },
        {
          text: '被捕后，他始终没有供出任何同志的姓名和党的机关，党组织与同志未受丝毫影响。',
          origin: '卓兰芳〈悼马东林同志〉（1928年2月25日），第29—30页（MDL-BIO-001）',
        },
        {
          text: '家族资料称他在狱中写有《狱中咏怀》：“马放东林，摇尾嚼草。人囚西牢，卧薪尝胆。”',
          origin: '马东林孙女马平整理《我的爷爷马东林》（2026年1月25日定稿，MDL-MEM-001）；黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第104页（MDL-LIT-001）',
        },
        {
          text: '本馆目前所见这首诗的最早出处，是1993年出版的《陆军监狱》，但书中未交代诗句的来源。',
          origin: '黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第104页（MDL-LIT-001）',
        },
        {
          text: '《陆军监狱》引沈安波的回忆，称钱西樵以“网开一面”劝降，马东林只答“要杀就杀，何必罗嗦”。',
          origin: '黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第102–103页（MDL-LIT-001）',
        },
        {
          text: '1928年2月8日，马东林与张秋人、门启冲（即赵晋先）、沈芝田（即沈士莲）、叶天底同被国民党政府枪决，就刑时五人高呼“共产党万岁”。',
          origin: '卓兰芳〈悼马东林同志〉（1928年2月25日），第29—30页（MDL-BIO-001）',
        },
        {
          text: '悼文原文作“去年二月八日”，与文末1928年2月25日的署期不合，“去年”应为笔误。',
          origin: '本馆据 MDL-BIO-001 署期考订',
        },
        {
          text: '《陆军监狱》引沈安波的回忆，称临刑时马东林踢翻执刑官的桌子，张秋人抢过砚台砸向执刑官，刑场大乱。',
          origin: '黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第137–138页（MDL-LIT-001）',
        },
        {
          text: '悼文没有记载刑场；1983年墓碑碑文记他在岳坟东山弄家中被捕，在杭州浙江陆军监狱遇害。',
          origin: '杭州南山烈士陵园马东林墓碑背面〈马东林烈士简历〉（杭州市人民政府1983年6月，MDL-SITE-002）',
        },
        {
          text: '1928年2月10日《时报》也报道，五人于2月8日下午在陆军监狱被枪决，此前由特种刑庭庭长钱西樵呈请，经省政府委员会议议决照准。',
          origin: '《时报》1928年2月10日第一张第二版〈浙省鎗决共党五名〉（MDL-DOC-008）',
        },
        {
          text: '浙江陆军监狱原在钱塘路六号，遗留建筑1978年拆除，今立有旧址碑；照片提供者指认原址现为望湖宾馆。',
          origin: '浙江陆军监狱旧址碑碑文与照片提供者说明（MDL-SITE-003）',
          originUrl: '/archive/zhejiang-army-prison-site/',
        },
        {
          text: '《时报》所载特种刑庭布告称，马东林担任共产党农民运动，在史学章案内搜出的证据中被列为“在杭暴動之重要份子”，并曾容留钱独罕在家秘密活动；这是国民党当局的说法。',
          origin: '《时报》1928年2月10日第一张第二版〈浙省鎗决共党五名〉（MDL-DOC-008）',
        },
        {
          text: '《申报》同日也刊出这份布告，并记布告于2月9日宣布；从它的断句可知，“曾經通緝在逃”一语说的是马东林。',
          origin: '《申报》1928年2月10日第9版〈浙省又枪毙共党五名〉（MDL-DOC-010）；本馆据 MDL-DOC-008 比勘',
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
          text: 'On the evening of the 28th day of the 12th lunar month (January 20, 1928), he was betrayed by a “reactionary comrade” and arrested together with his wife, two hired hands, and a friend.',
          origin: 'Zhuo Lanfang, “Mourning Comrade Ma Donglin” (Feb. 25, 1928), pp. 29–30 (MDL-BIO-001); lunar-to-Gregorian conversion',
        },
        {
          text: 'The essay places the arrest on “the evening of a day after reaching home,” which may mean the day he arrived or some later day; the archive leaves this open.',
          origin: 'Zhuo Lanfang, “Mourning Comrade Ma Donglin” (Feb. 25, 1928), pp. 29–30 (MDL-BIO-001)',
        },
        {
          text: 'Later accounts of who was arrested with him differ from the essay: the family speech names his wife, his two-year-old son Ma Liecheng and Tang Yuanbing; The Army Prison names his wife, two of his cousins and Tang Yuanbing (Tang Jianhao).',
          origin: 'Ma Ping, “My Grandfather Ma Donglin,” speech text (Jan. 23, 2026; MDL-MEM-001); Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, pp. 100–101 (MDL-LIT-001)',
        },
        {
          text: 'The speech calls Tang his guard, while The Army Prison says he was a member of the CCP Hangzhou Local Committee who had come to discuss work.',
          origin: 'Ma Ping, “My Grandfather Ma Donglin,” speech text (Jan. 23, 2026; MDL-MEM-001); Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 100 (MDL-LIT-001)',
        },
        {
          text: 'According to the speech, Tang was held for five years in the Army Prison and later served as vice-governor of Zhejiang.',
          origin: 'Ma Ping, “My Grandfather Ma Donglin,” speech text (Jan. 23, 2026; MDL-MEM-001)',
        },
        {
          text: 'The Army Prison quotes Tang as recalling that detectives surrounded the house and Ma hid in a hollow wall; Shao Baokang signalled to the detectives where it was, and Ma, afraid that those present would be hurt, threw out his gun and was seized.',
          origin: 'Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, pp. 100–101 (MDL-LIT-001)',
        },
        {
          text: 'Family memory gives the name of Ma’s wife as Li Suzhen; The Army Prison calls her Li Shezhen.',
          origin: 'Ma family members’ account, relayed by the archive’s contributor; Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, pp. 100–101 (MDL-LIT-001)',
        },
        {
          text: 'The date is also disputed: The Army Prison puts the arrest on Lunar New Year’s Eve, and the speech likewise says “the early hours of New Year’s Eve,” against the essay’s evening of the 28th of the twelfth month; the 1983 stele’s January 20 agrees with the essay, which this biography follows.',
          origin: 'Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 101 (MDL-LIT-001); Ma Ping, “My Grandfather Ma Donglin,” speech text (Jan. 23, 2026; MDL-MEM-001); “Life of Martyr Ma Donglin,” tomb stele, Nanshan Martyrs’ Cemetery (Hangzhou Municipal People’s Government, June 1983; MDL-SITE-002); compared with MDL-BIO-001',
        },
        {
          text: 'Minguo Ribao’s “Hangzhou Briefs” of January 28, 1928 also reported the case: Public Security Director Zhang Lie, informed that a secret Communist office had been set up in Ma Donglin’s home at Yuefen, West Lake, sent men to make arrests, and the case was transferred to the Special Criminal Court “yesterday” (c. January 27).',
          origin: 'Minguo Ribao, January 28, 1928, Sheet 2, p. 3 (MDL-DOC-004); Zhang Lie cross-ref to MDL-DOC-001 & MDL-DOC-003',
        },
        {
          text: 'Zhang Lie was the very official whose dismissal the Hangzhou delegation had sought in April 1927; the brief gives no names or number of those arrested, nor the date of the raid.',
          origin: 'Minguo Ribao, January 28, 1928, Sheet 2, p. 3 (MDL-DOC-004); Zhang Lie cross-ref to MDL-DOC-001 & MDL-DOC-003',
        },
        {
          text: 'Shibao of January 27 describes the arrest more fully: on the afternoon of the 20th, acting on a secret agent’s report, police chief Zhang Yiding (Zhang Lie) and chief detective Jin Ran sent ten detectives to Yuefen, who seized Ma Donglin and two others; after brief questioning they were sent to the Special Criminal Court.',
          origin: 'Shibao, Jan. 27, 1928, Sheet 1, p. 2, “Ma Donglin and Others of Yuefen, West Lake, Arrested” (MDL-DOC-009); Yiding as Zhang Lie’s courtesy name from biography of Zhang Lie, Anti-Japanese War Memorial Net',
        },
        {
          text: 'The date agrees with the essay, but the hour and the number do not: the essay says evening and five people arrested, and the newspaper does not name the other two.',
          origin: 'Shibao, Jan. 27, 1928, Sheet 1, p. 2, “Ma Donglin and Others of Yuefen, West Lake, Arrested” (MDL-DOC-009); compared with MDL-BIO-001',
        },
        {
          text: 'Shibao also calls Ma the owner of grave-hill land there and a well-known local figure; Chapter I compares this with the essay.',
          origin: 'Shibao, Jan. 27, 1928, Sheet 1, p. 2, “Ma Donglin and Others of Yuefen, West Lake, Arrested” (MDL-DOC-009)',
        },
      ],
      [
        {
          text: 'On the way to the detective squad, certain that he would die, Ma shouted “Long live the Communist Party!” and other slogans.',
          origin: 'Zhuo Lanfang, “Mourning Comrade Ma Donglin” (Feb. 25, 1928), pp. 29–30 (MDL-BIO-001)',
        },
        {
          text: 'After his arrest he never gave up a comrade’s name or a Party office, and neither the Party nor his comrades were affected.',
          origin: 'Zhuo Lanfang, “Mourning Comrade Ma Donglin” (Feb. 25, 1928), pp. 29–30 (MDL-BIO-001)',
        },
        {
          text: 'Family material says he wrote a poem in prison: “A horse let loose in the eastern wood wags its tail and chews the grass; a man held in the western cell sleeps on brushwood and tastes gall.”',
          origin: '“My Grandfather Ma Donglin,” compiled by Ma Ping, Ma Donglin’s granddaughter (Jan. 25, 2026; MDL-MEM-001); Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 104 (MDL-LIT-001)',
        },
        {
          text: 'The earliest written record of the poem that the archive has seen is in The Army Prison, published in 1993, which does not say where the lines come from.',
          origin: 'Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 104 (MDL-LIT-001)',
        },
        {
          text: 'The Army Prison quotes Shen Anbo as recalling that Qian Xiqiao offered leniency and Ma answered only, “Kill me if you mean to; why all the talk?”',
          origin: 'Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, pp. 102–103 (MDL-LIT-001)',
        },
        {
          text: 'On February 8, 1928, the Kuomintang government shot Ma Donglin together with Zhang Qiuren, Men Qichong (Zhao Jinxian), Shen Zhitian (Shen Shilian), and Ye Tiandi; at the execution the five shouted “Long live the Communist Party!”',
          origin: 'Zhuo Lanfang, “Mourning Comrade Ma Donglin” (Feb. 25, 1928), pp. 29–30 (MDL-BIO-001)',
        },
        {
          text: 'The essay reads “February 8 of last year,” which does not fit its own date of February 25, 1928; “last year” is probably a slip.',
          origin: 'Archive’s reading, from the date of MDL-BIO-001',
        },
        {
          text: 'The Army Prison also quotes Shen Anbo as saying that at the execution Ma kicked over the executing officer’s table while Zhang Qiuren snatched up an inkstone and struck at the officer with it, throwing the ground into confusion.',
          origin: 'Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, pp. 137–138 (MDL-LIT-001)',
        },
        {
          text: 'The essay does not state the execution site; the 1983 stele records that he was arrested at home in Dongshan Lane, Yuefen, and killed at the Zhejiang Army Prison in Hangzhou.',
          origin: '“Life of Martyr Ma Donglin,” tomb stele, Nanshan Martyrs’ Cemetery (Hangzhou Municipal People’s Government, June 1983; MDL-SITE-002)',
        },
        {
          text: 'Shibao also reported on February 10, 1928 that the five were shot at the Army Prison on the afternoon of February 8, after the head of the Special Criminal Court, Qian Xiqiao, had applied to the provincial government and its committee had approved.',
          origin: 'Shibao, Feb. 10, 1928, Sheet 1, p. 2, “Five Communists Shot in Zhejiang” (MDL-DOC-008)',
        },
        {
          text: 'The Zhejiang Army Prison stood at 6 Qiantang Road; its remaining buildings were demolished in 1978 and a marker stele now stands there. The contributor of the photographs identifies the site as that of today’s Wanghu Hotel.',
          origin: 'Marker stele at the former Zhejiang Army Prison and the contributor’s note (MDL-SITE-003)',
          originUrl: '/en/archive/zhejiang-army-prison-site/',
        },
        {
          text: 'The court’s notice, as printed in Shibao, says that Ma ran the Communist peasant movement, that evidence seized in the case of Shi Xuezhang named him as an important figure in a planned Hangzhou uprising, and that he had sheltered Qian Duhan at his home; this is the Kuomintang authorities’ account.',
          origin: 'Shibao, Feb. 10, 1928, Sheet 1, p. 2, “Five Communists Shot in Zhejiang” (MDL-DOC-008)',
        },
        {
          text: 'Shenbao printed the same notice that day and says it was announced on February 9; its punctuation shows that the words “wanted and at large” refer to Ma.',
          origin: 'Shenbao, Feb. 10, 1928, p. 9, “Five More Communists Shot in Zhejiang” (MDL-DOC-010); compared with MDL-DOC-008',
        },
      ],
    ],
    relatedMaterials: [
      { archiveId: 'MDL-DOC-008', slugKey: '1928-02-10-shibao-execution-report' },
      { archiveId: 'MDL-DOC-009', slugKey: '1928-01-27-shibao-arrest-report' },
      { archiveId: 'MDL-DOC-010', slugKey: '1928-02-10-shenbao-execution-report' },
      { archiveId: 'MDL-LIT-001', slugKey: 'huang-renke-lujun-jianyu' },
      { archiveId: 'MDL-MEM-001', slugKey: 'family-memory-ma-ping' },
      { archiveId: 'MDL-DOC-006', slugKey: '1951-04-19-martyr-family-certificate' },
      { archiveId: 'MDL-SITE-002', slugKey: 'nanshan-martyrs-cemetery-stele' },
      { archiveId: 'MDL-BIO-001', slugKey: '1928-02-25-lanfang-mourning-ma-donglin' },
      { archiveId: 'MDL-DOC-004', slugKey: '1928-01-28-minguo-ribao-arrest-report' },
      { archiveId: 'MDL-DOC-001', slugKey: '1927-04-03-shishi-xinbao-shanghai-trip' },
      { archiveId: 'MDL-DOC-003', slugKey: '1927-04-02-shishi-xinbao-delegation-arrival' },
      { archiveId: 'MDL-SITE-003', slugKey: 'zhejiang-army-prison-site' },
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
          text: '据悼文记述，农民听说马东林被捕，天天为他求神祷祝；听说他被枪决，都为他痛哭流涕。',
          origin: '卓兰芳〈悼马东林同志〉（1928年2月25日），第29—30页（MDL-BIO-001）',
        },
        {
          text: '1928年2月25日，卓兰芳（署名“兰芳”）在杭州写成〈悼马东林同志〉时，马东林的妻子仍在狱中，家中只剩头发斑白的老母和牙牙学语的孩子。',
          origin: '卓兰芳〈悼马东林同志〉（1928年2月25日），第29—30页（MDL-BIO-001）',
        },
        {
          text: '这篇悼文的原刊较可能是《布尔塞维克》，卷期尚未核实。',
          origin: '本馆考订（见 MDL-MEM-001 校读说明）',
        },
        {
          text: '1951年4月19日，中国人民解放军华东军区向马东林之子马烈诚颁发革命烈士家属证明书。',
          origin: '《华东军区革命烈士家属证明书》烈字第107号（1951年4月19日，MDL-DOC-006）；父子关系据马氏家族成员口述（本馆资料提供者转述）',
        },
        {
          text: '关于最初的葬处，《陆军监狱》记其遗体先浮葬于清波门外，后由表兄换棺，移葬岳坟后山乌石峰下。',
          origin: '黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第138页（MDL-LIT-001）',
        },
        {
          text: '家族演讲稿所附资料则称，马东林墓原在东山弄，1982年民政部门通知办理迁墓，迁至杭州南山烈士陵园。',
          origin: '马平《我的爷爷马东林》演讲稿（2026年1月23日，MDL-MEM-001）；所引《杭州日报》2009年4月21日丁云川文本馆尚未查阅',
        },
        {
          text: '两张迁坟老照片摄于南山烈士陵园。',
          origin: '迁坟老照片（MDL-PHO-001）；地点据本馆资料提供者指认',
          originUrl: '/archive/ma-donglin-reburial-photographs/',
        },
        {
          text: '1983年2月，民政部颁发《革命烈士证明书》。',
          origin: '民政部《革命烈士证明书》（1983年，MDL-DOC-007）',
        },
        {
          text: '同年6月，杭州市人民政府署名的〈马东林烈士简历〉刻于南山烈士陵园马东林墓碑背面。',
          origin: '南山烈士陵园墓碑背面〈马东林烈士简历〉（1983年6月，MDL-SITE-002）',
        },
        {
          text: '2014年9月2日，民政部又颁发《烈士证明书》。',
          origin: '民政部《烈士证明书》（2014年9月2日，照片见 MDL-MEM-001）',
        },
      ],
      [
        {
          text: '本传主要依据九件当时史料（MDL-BIO-001、MDL-DOC-001 至 MDL-DOC-004、MDL-DOC-008 至 MDL-DOC-010、MDL-HZ-002；其中 MDL-DOC-002 为1929年重刊）与一种研究著作的节录（MDL-HZ-001），互相比勘写成。',
          origin: '本站馆藏目录与编纂体例（MDL-BIO-001、MDL-DOC-001 至 MDL-DOC-004、MDL-DOC-008 至 MDL-DOC-010、MDL-HZ-001、MDL-HZ-002）',
        },
        {
          text: '本传并参考1983年墓碑碑文（MDL-SITE-002）、烈士证明书（MDL-DOC-006、MDL-DOC-007）、家族资料（MDL-MEM-001）、党史部门复函（MDL-DOC-011）、旧址与迁坟照片（MDL-SITE-003、MDL-PHO-001）和纪实文学《陆军监狱》（MDL-LIT-001）等后出文字。',
          origin: '本站馆藏目录（MDL-SITE-002、MDL-DOC-006、MDL-DOC-007、MDL-DOC-011、MDL-MEM-001、MDL-LIT-001、MDL-PHO-001、MDL-SITE-003）',
        },
        {
          text: '各文献立场不同：大公通信社的报告接近职工联合会一方，邵元冲是浙江清党的主持者之一，日记节录也未提及马东林，李云汉的著作则站在清党一方，读者宜比照阅读。',
          origin: '本站编纂体例（MDL-DOC-001、MDL-HZ-001、MDL-HZ-002）',
        },
        {
          text: '各说不一时，本传以当时史料为准；家族记忆与纪实文学的内容均在句中标明，仅供参照。',
          origin: '本站编纂体例',
        },
        {
          text: '日后如有新的档案、报刊、回忆录或方志入藏，本传将据以补充修订。',
          origin: '本站编纂体例',
        },
      ],
    ],
    paragraphsEn: [
      [
        {
          text: 'According to the memorial essay, peasants prayed for Ma Donglin every day after hearing of his arrest and wept bitterly when they heard he had been shot.',
          origin: 'Zhuo Lanfang, “Mourning Comrade Ma Donglin” (Feb. 25, 1928), pp. 29–30 (MDL-BIO-001)',
        },
        {
          text: 'When Zhuo Lanfang (signing as “Lanfang”) wrote “Mourning Comrade Ma Donglin” in Hangzhou on February 25, 1928, Ma’s wife was still in prison, and only his gray-haired mother and a child just learning to talk were left at home.',
          origin: 'Zhuo Lanfang, “Mourning Comrade Ma Donglin” (Feb. 25, 1928), pp. 29–30 (MDL-BIO-001)',
        },
        {
          text: 'The essay probably first appeared in the CCP journal Bolshevik; the issue has not been verified.',
          origin: 'Archive’s assessment (see the notes in MDL-MEM-001)',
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
          text: 'Material appended to the family speech says Ma Donglin’s grave was originally in Dongshan Lane, and that in 1982 the civil affairs authorities gave notice to move it to the Nanshan Martyrs’ Cemetery.',
          origin: 'Ma Ping, “My Grandfather Ma Donglin,” speech text (Jan. 23, 2026; MDL-MEM-001); the text it cites by Ding Yunchuan (Hangzhou Daily, Apr. 21, 2009) has not been consulted by the archive',
        },
        {
          text: 'Two photographs of the moving of the grave were taken at the Nanshan Martyrs’ Cemetery.',
          origin: 'Reburial photographs (MDL-PHO-001); place as identified by the archive’s contributor',
          originUrl: '/en/archive/ma-donglin-reburial-photographs/',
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
          text: 'This biography rests mainly on nine contemporary sources (MDL-BIO-001, MDL-DOC-001 through MDL-DOC-004, MDL-DOC-008 through MDL-DOC-010, and MDL-HZ-002; MDL-DOC-002 is a 1929 reprint) and excerpts from one scholarly study (MDL-HZ-001), checked against one another.',
          origin: 'Archive catalog & editorial policy (MDL-BIO-001, MDL-DOC-001 to MDL-DOC-004, MDL-DOC-008 to MDL-DOC-010, MDL-HZ-001, MDL-HZ-002)',
        },
        {
          text: 'It also draws on later texts: the 1983 tomb stele (MDL-SITE-002), the martyr certificates (MDL-DOC-006, MDL-DOC-007), family material (MDL-MEM-001), the 2022 official reply (MDL-DOC-011), photographs of the prison site and the reburial (MDL-SITE-003, MDL-PHO-001) and the documentary-literature book The Army Prison (MDL-LIT-001).',
          origin: 'Archive catalog (MDL-SITE-002, MDL-DOC-006, MDL-DOC-007, MDL-DOC-011, MDL-MEM-001, MDL-LIT-001, MDL-PHO-001, MDL-SITE-003)',
        },
        {
          text: 'The sources take different sides: the Dagong News Agency report is close to the Workers’ Federation; Shao Yuanchong helped direct the purge in Zhejiang, and the diary excerpts do not mention Ma Donglin; Li Yunhan’s study sides with the purge. Readers should compare them.',
          origin: 'Archive editorial policy (MDL-DOC-001, MDL-HZ-001, MDL-HZ-002)',
        },
        {
          text: 'Where accounts differ, this biography follows the contemporary sources; family memory and documentary literature are identified as such in the sentence and given for comparison only.',
          origin: 'Archive editorial policy',
        },
        {
          text: 'As further archives, newspapers, memoirs, or local histories enter the collection, this biography will be revised accordingly.',
          origin: 'Archive editorial policy',
        },
      ],
    ],
    relatedMaterials: [
      { archiveId: 'MDL-DOC-008', slugKey: '1928-02-10-shibao-execution-report' },
      { archiveId: 'MDL-DOC-009', slugKey: '1928-01-27-shibao-arrest-report' },
      { archiveId: 'MDL-DOC-010', slugKey: '1928-02-10-shenbao-execution-report' },
      { archiveId: 'MDL-LIT-001', slugKey: 'huang-renke-lujun-jianyu' },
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
      { archiveId: 'MDL-PHO-001', slugKey: 'ma-donglin-reburial-photographs' },
      { archiveId: 'MDL-DOC-011', slugKey: '2022-yalan-branch-reply' },
      { archiveId: 'MDL-SITE-003', slugKey: 'zhejiang-army-prison-site' },
    ],
  },
];

export const ALL_BIOGRAPHY_REFS: TimelineMaterialRef[] = [
  { archiveId: 'MDL-BIO-001', slugKey: '1928-02-25-lanfang-mourning-ma-donglin' },
  { archiveId: 'MDL-DOC-001', slugKey: '1927-04-03-shishi-xinbao-shanghai-trip' },
  { archiveId: 'MDL-DOC-002', slugKey: '1929-04-12-huabei-ribao-qingdang-list' },
  { archiveId: 'MDL-DOC-003', slugKey: '1927-04-02-shishi-xinbao-delegation-arrival' },
  { archiveId: 'MDL-DOC-004', slugKey: '1928-01-28-minguo-ribao-arrest-report' },
  { archiveId: 'MDL-DOC-008', slugKey: '1928-02-10-shibao-execution-report' },
  { archiveId: 'MDL-DOC-009', slugKey: '1928-01-27-shibao-arrest-report' },
  { archiveId: 'MDL-DOC-010', slugKey: '1928-02-10-shenbao-execution-report' },
  { archiveId: 'MDL-HZ-001', slugKey: 'li-yunhan-qingdang-hangzhou' },
  { archiveId: 'MDL-HZ-002', slugKey: 'shao-yuanchong-diary-hangzhou-1927' },
  { archiveId: 'MDL-SITE-002', slugKey: 'nanshan-martyrs-cemetery-stele' },
  { archiveId: 'MDL-DOC-006', slugKey: '1951-04-19-martyr-family-certificate' },
  { archiveId: 'MDL-MEM-001', slugKey: 'family-memory-ma-ping' },
  { archiveId: 'MDL-DOC-007', slugKey: '1983-martyr-certificate' },
];
