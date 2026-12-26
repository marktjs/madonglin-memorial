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
