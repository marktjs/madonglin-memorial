import { PEOPLE } from '../data/people';

/** Published records. When one is added, update this and the lists that follow it; the build stops if it is wrong. */
export const RECORD_COUNT = 20;

export type Locale = 'zh' | 'en';

export type CategoryId =
  | 'biography'
  | 'documents'
  | 'secondary'
  | 'hangzhou'
  | 'photographs'
  | 'memoirs'
  | 'sites';

export interface CitedText {
  text: string;
  origin: string;
  originUrl?: string;
}

export interface CategoryMeta {
  id: CategoryId;
  numeralZh: string;
  numeralEn: string;
  name: Record<Locale, string>;
  shortName: Record<Locale, string>;
  description: Record<Locale, CitedText>;
  placeholderHint: Record<Locale, CitedText>;
}

export const PORTRAIT_SOURCE_URL = 'https://www.sohu.com/a/476615203_121123831';

/** The archive's own AI-compiled pages, listed in Series I after the historical records. */
export const SITE_WORKS_CATEGORY: CategoryId = 'biography';
export const SITE_WORKS = {
  zh: {
    label: '本站编撰',
    badge: 'AI 编撰',
    items: [
      { href: '/biography/', title: '《马东林传》', summary: '本站以 AI 依据馆藏史料编撰的六章传记，逐句标注来源；属后人整理，不是原始史料。', origin: '本站编撰说明' },
      { href: '/timeline/', title: '生平年表', summary: '本站以 AI 依据馆藏史料编排的双侧对照年表；属后人整理，不是原始史料。', origin: '本站编撰说明' },
    ],
  },
  en: {
    label: 'Site-compiled',
    badge: 'AI-compiled',
    items: [
      { href: '/biography/', title: 'Biography of Ma Donglin', summary: 'A six-chapter biography compiled by this site with AI from the archive’s records, cited sentence by sentence; a later synthesis, not a historical source.', origin: 'Editorial note' },
      { href: '/timeline/', title: 'Life Chronology', summary: 'A dual-track chronology arranged by this site with AI from the archive’s records; a later synthesis, not a historical source.', origin: 'Editorial note' },
    ],
  },
};

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'biography',
    numeralZh: '壹',
    numeralEn: 'I',
    name: {
      zh: '生平与年表',
      en: 'Biography & Chronology',
    },
    shortName: {
      zh: '生平',
      en: 'Biography',
    },
    description: {
      zh: {
        text: '收录记述马东林生平经历、家世与事迹的一手传记与悼念文献（现已录入 MDL-BIO-001），并附本站以 AI 编撰的《马东林传》与生平年表。',
        origin: '本站馆藏目录状态',
      },
      en: {
        text: 'Primary biographical records and memorial essays documenting Ma Donglin’s life and chronology (now holding MDL-BIO-001), with the site’s AI-compiled biography and chronology.',
        origin: 'Archive catalog status',
      },
    },
    placeholderHint: {
      zh: {
        text: '本卷目前仅含结构占位条目，正式生平文献将于后续录入并逐句标明来源。',
        origin: '本站建设状态说明',
      },
      en: {
        text: 'This series currently contains only a structural placeholder; verified biographical sources will be added later with per-sentence origins.',
        origin: 'Site build status note',
      },
    },
  },
  {
    id: 'documents',
    numeralZh: '贰',
    numeralEn: 'II',
    name: {
      zh: '一手文献',
      en: 'Primary Documents',
    },
    shortName: {
      zh: '文献',
      en: 'Documents',
    },
    description: {
      zh: {
        text: '存放书信、手稿、民国报刊影印及原始档案的扫描件与释文（现已录入 MDL-DOC-001 至 MDL-DOC-011）。',
        origin: '本站馆藏目录状态',
      },
      en: {
        text: 'Scans and transcriptions of letters, manuscripts, Republican-era newspapers, and archival records (now holding MDL-DOC-001 through MDL-DOC-011).',
        origin: 'Archive catalog status',
      },
    },
    placeholderHint: {
      zh: {
        text: '后续可将扫描件放入 public/images/materials/，并在 Markdown 中逐句注明来源。',
        origin: '本站维护说明（README.md）',
      },
      en: {
        text: 'Place future scans in public/images/materials/ and cite every sentence’s origin inside the Markdown entry.',
        origin: 'Authoring guide (README.md)',
      },
    },
  },
  {
    id: 'secondary',
    numeralZh: '叁',
    numeralEn: 'III',
    name: {
      zh: '二手史料',
      en: 'Secondary Sources',
    },
    shortName: {
      zh: '二手史料',
      en: 'Secondary',
    },
    description: {
      zh: {
        text: '收录后人研究著作、专题考证与史料汇编节录，用以对照印证马东林生平与同时期杭州时局（现已录入 MDL-HZ-001、MDL-LIT-001）。',
        origin: '本站馆藏目录状态',
      },
      en: {
        text: 'Post-event historical studies, scholarly monographs, and documentary compilations providing context on Ma Donglin and Hangzhou in his era (now holding MDL-HZ-001 and MDL-LIT-001).',
        origin: 'Archive catalog status',
      },
    },
    placeholderHint: {
      zh: {
        text: '后续新增二手研究著作或考证节录时，请注明作者、版本、立场与章节页码。',
        origin: '本站编纂体例',
      },
      en: {
        text: 'When adding secondary studies or excerpts, cite author, edition, standpoint, and chapter or page numbers.',
        origin: 'Archive editorial policy',
      },
    },
  },
  {
    id: 'hangzhou',
    numeralZh: '肆',
    numeralEn: 'IV',
    name: {
      zh: '同时期杭州',
      en: 'Hangzhou in His Era',
    },
    shortName: {
      zh: '杭州',
      en: 'Hangzhou',
    },
    description: {
      zh: {
        text: '收录记述马东林所处时代杭州历史的一手文献、日记与地方资料（现已录入 MDL-HZ-002）。',
        origin: '本站馆藏目录状态',
      },
      en: {
        text: 'Primary sources, diaries, and local materials describing Hangzhou during Ma Donglin’s era (now holding MDL-HZ-002).',
        origin: 'Archive catalog status',
      },
    },
    placeholderHint: {
      zh: {
        text: '本卷目前仅含占位模板，待后续补入经核实的杭州历史资料并标明出处。',
        origin: '本站建设状态说明',
      },
      en: {
        text: 'This series currently holds only a placeholder template awaiting verified Hangzhou historical records with full origins.',
        origin: 'Site build status note',
      },
    },
  },
  {
    id: 'photographs',
    numeralZh: '伍',
    numeralEn: 'V',
    name: {
      zh: '影像档案',
      en: 'Image Archive',
    },
    shortName: {
      zh: '影像',
      en: 'Images',
    },
    description: {
      zh: {
        text: '汇总全站的人物肖像、纪念场所与展陈照片及证书影像，支持放大检视（书报翻拍见各史料条目）。',
        origin: '本站馆藏目录状态',
      },
      en: {
        text: 'Every portrait, memorial-site and exhibition photograph and certificate on the site, all open to zoom inspection; book and newspaper scans stay with their records.',
        origin: 'Archive catalog status',
      },
    },
    placeholderHint: {
      zh: {
        text: '首页当前仅暂用一张公开网络历史肖像及其数字化上色版，正式馆藏影像待后续替换。',
        origin: '用户建站要求及首页肖像说明',
      },
      en: {
        text: 'The homepage temporarily displays one publicly circulated historical portrait and its digital colorization pending replacement with archival prints.',
        origin: 'User brief & portrait provenance note',
      },
    },
  },
  {
    id: 'memoirs',
    numeralZh: '陆',
    numeralEn: 'VI',
    name: {
      zh: '回忆与口述',
      en: 'Memoirs & Oral Histories',
    },
    shortName: {
      zh: '回忆',
      en: 'Memoirs',
    },
    description: {
      zh: {
        text: '收录战友追忆、亲属记录、口述访谈文字稿及家族整理资料（现已录入 MDL-MEM-001）。',
        origin: '本站馆藏目录状态',
      },
      en: {
        text: 'Recollections, family notes, oral history transcripts, and family compilations (now holding MDL-MEM-001).',
        origin: 'Archive catalog status',
      },
    },
    placeholderHint: {
      zh: {
        text: '后续录入口述或回忆材料时，请注明口述人、记录时间、地点及原始出处。',
        origin: '本站编纂体例',
      },
      en: {
        text: 'When adding memoirs or oral histories, record the narrator, date, location, and original source for every statement.',
        origin: 'Archive editorial policy',
      },
    },
  },
  {
    id: 'sites',
    numeralZh: '柒',
    numeralEn: 'VII',
    name: {
      zh: '纪念名胜',
      en: 'Memorial Sites',
    },
    shortName: {
      zh: '名胜',
      en: 'Sites',
    },
    description: {
      zh: {
        text: '收录今日各地纪念马东林的场所、展陈与铭刻的实景照片和文字转录（现已录入 MDL-SITE-001 至 MDL-SITE-003）。',
        origin: '本站馆藏目录状态',
      },
      en: {
        text: 'Photographs and transcriptions of places, displays, and inscriptions that commemorate Ma Donglin today (now holding MDL-SITE-001 through MDL-SITE-003).',
        origin: 'Archive catalog status',
      },
    },
    placeholderHint: {
      zh: {
        text: '新增纪念场所时，请注明地点、拍摄者与展陈所据资料。',
        origin: '本站编纂体例',
      },
      en: {
        text: 'For new memorial sites, record the location, photographer, and the sources behind the display.',
        origin: 'Archive editorial policy',
      },
    },
  },
];

export const CATEGORY_MAP: Record<CategoryId, CategoryMeta> = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c])
) as Record<CategoryId, CategoryMeta>;

export const UI_TEXT = {
  zh: {
    siteTitle: '马东林纪念史料馆',
    siteSubtitle: 'Ma Donglin Historical Archive',
    siteDescription: '用于保存马东林生平与同时期杭州一手与二手历史资料的双语数字史料馆，附据实编撰的《马东林传》、双侧对照生平年表与 1926–1983 年史料档案。',
    nav: {
      home: '首页',
      biography: '马东林传',
      archive: '史料分类',
      people: '人物',
      publications: '报刊',
      timeline: '生平年表',
      about: '关于本馆',
    },
    langSwitch: {
      zh: '中文',
      en: 'EN',
      label: '切换语言',
    },
    homeConstruction: {
      badge: '施工中…',
      message: {
        text: '本网站目前仍在施工建设中，尚未最终完成；当前所见版式、分类与内容均为暂时形态，将随史料整理持续完善更新。',
        origin: '本站建设状态说明',
      } as CitedText,
    },
    hero: {
      eyebrow: '历史人物与地方文献数字典藏',
      name: '马东林',
      courtesy: 'Ma Donglin',
      metaPrimary: {
        text: '现藏 1926–1983 年一手与二手史料 15 件 · 附《马东林传》与双侧年表',
        origin: '本站馆藏目录与编纂体例（MDL-BIO-001、MDL-DOC-001 至 MDL-DOC-011、MDL-HZ-001、MDL-HZ-002、MDL-LIT-001、MDL-MEM-001、MDL-PHO-001、MDL-SITE-001 至 MDL-SITE-003）',
      } as CitedText,
      leadSentences: [
        {
          text: '马东林（1906—1928年2月8日），浙江嵊县人，原姓施，幼年由杭州亲戚收养；中国近代农民运动领导人物之一，1926年加入中国共产党，曾任国民党杭县县党部农运主任、中共浙江省委农民部秘书及省委候补委员。',
          origin: '建站计划书（plan.md）；卓兰芳〈悼马东林同志〉（MDL-BIO-001）；生年据1983年墓碑碑文（MDL-SITE-002）；籍贯据墓碑碑文及马氏家族成员口述（本馆资料提供者转述）；身世与入党据家族资料（MDL-MEM-001）',
        },
        {
          text: '1927年初，他在北伐军入杭前组织西湖农民别动队，3月底随杭州各界代表赴沪请愿并遭清党通缉，此后转入地下，1927年6月在鸭兰村建立党支部、组织杭县农运并赴湖州工作；1928年1月在杭州西湖岳坟被捕，2月8日与张秋人等四位同志一同就义。',
          origin: '卓兰芳〈悼马东林同志〉（MDL-BIO-001）；《时事新报》《华北日报》《民国日报》（MDL-DOC-001 至 MDL-DOC-004）；鸭兰村支部据展板照片（MDL-MEM-001）',
        },
        {
          text: '本馆汇集关于马东林与同时期杭州的一手及二手历史资料（现藏 15 件），提供原件影印校录、人物与报刊索引、双侧对照年表及逐句溯源的《马东林传》。',
          origin: '本站馆藏目录与编纂体例（MDL-BIO-001、MDL-DOC-001 至 MDL-DOC-011、MDL-HZ-001、MDL-HZ-002、MDL-LIT-001、MDL-MEM-001、MDL-PHO-001、MDL-SITE-001 至 MDL-SITE-003）',
        },
      ] as CitedText[],
      biographyBtn: '阅读《马东林传》',
      browseBtn: '浏览史料馆藏',
      timelineBtn: '查看生平年表',
      portraitCaptionColor: {
        text: '马东林历史肖像（暂由公开网络黑白照片数字化上色，待替换为正式馆藏照片）。',
        origin: '搜狐公开文章历史照片（2021-07-10）及数字化上色处理',
        originUrl: PORTRAIT_SOURCE_URL,
      } as CitedText,
      portraitCaptionOriginal: {
        text: '马东林历史肖像（暂用公开网络黑白照片，待替换为正式馆藏照片）。',
        origin: '搜狐公开文章历史照片（2021-07-10）',
        originUrl: PORTRAIT_SOURCE_URL,
      } as CitedText,
      portraitToggleColor: '彩色修复',
      portraitToggleOriginal: '原始黑白',
      portraitZoomHint: '点击放大',
    },
    homeBiography: {
      eyebrow: '本馆编撰传记',
      title: '《马东林传》',
      summary: [
        {
          text: '基于九件一手史料（MDL-BIO-001、MDL-DOC-001 至 MDL-DOC-004、MDL-DOC-008 至 MDL-DOC-010 及杭州日记节录 MDL-HZ-002）与一则二手研究节录（MDL-HZ-001），并参照墓碑碑文、烈士证明书、家族资料、党史部门复函与旧址、迁坟照片（MDL-SITE-002、MDL-DOC-006、MDL-DOC-007、MDL-MEM-001、MDL-DOC-011、MDL-SITE-003、MDL-PHO-001），分六章记述马东林从身世与辍耕自学、入党、西湖农民别动队、杭州工潮赴沪请愿、列名清党转入地下，直至1928年1月被捕、2月8日就义及身后褒扬的生平始末。',
          origin: '本站馆藏目录（MDL-BIO-001、MDL-DOC-001 至 MDL-DOC-004、MDL-DOC-008 至 MDL-DOC-010、MDL-DOC-011、MDL-SITE-003、MDL-PHO-001、MDL-HZ-001、MDL-HZ-002）',
        },
        {
          text: '全篇逐句标明信息来源，对后人纪念文字所记内容、原文异文及「去年二月八日」等考订之处均如实注明，不作臆补。',
          origin: '本站编纂体例',
        },
      ] as CitedText[],
      cta: '阅读《马东林传》全文',
      timelineLink: '对照双侧生平年表',
    },
    biography: {
      eyebrow: '人物传记 · 逐句溯源',
      title: '马东林传',
      subtitle: {
        text: '本传以九件一手史料为主要依据，并参考一部研究著作、后人的纪念文字、家族资料、党史部门复函和实地照片，分六章讲述马东林的生平，以及当时杭州的局势。',
        origin: '本站馆藏目录（MDL-BIO-001、MDL-DOC-001 至 MDL-DOC-004、MDL-DOC-008 至 MDL-DOC-010、MDL-DOC-011、MDL-SITE-003、MDL-PHO-001、MDL-HZ-001、MDL-HZ-002）',
      } as CitedText,
      note: {
        text: '生年、籍贯、刑场等未见于本馆所收1920年代史料，出自1983年墓碑等后出文字，均注明出处；立场不同的报道、清党当事人的日记和后人研究著作，均注明来源与视角。各说不合时以当时史料为准，家族记忆与纪实文学的内容在句中标明。',
        origin: '本站编纂体例',
      } as CitedText,
      tocLabel: '章节目录',
      sourcesLabel: '本章依据史料',
      toTimeline: '查看双侧生平年表',
      toArchive: '浏览全部史料',
      toPersonProfile: '查看人物志条目',
    },
    directory: {
      eyebrow: '馆藏目录',
      title: '史料分类',
      subtitle: {
        text: '按文献性质分为生平与年表、一手文献、二手史料、同时期杭州、影像档案、回忆与口述、纪念名胜七类公开展示。',
        origin: '本站馆藏目录状态',
      } as CitedText,
      itemCount: (n: number) => `${n} 件录存`,
      enterCollection: '进入分卷',
    },
    featured: {
      eyebrow: '馆藏总目',
      title: '已录入史料总目',
      subtitle: {
        text: `目前已公开 ${RECORD_COUNT} 条史料：民国报纸报道七件、悼念文章一篇、清党呈文一篇、烈士证明书两件、党史部门复函一件、研究著作节录一种、日记节录一种、纪实文学节录一种、家族记忆资料一份、迁坟老照片一组、纪念场所记录三处（MDL-BIO-001、MDL-DOC-001 至 MDL-DOC-011、MDL-HZ-001、MDL-HZ-002、MDL-LIT-001、MDL-MEM-001、MDL-PHO-001、MDL-SITE-001 至 MDL-SITE-003），均附影印件、照片或段落截图，并逐句标注来源。`,
        origin: '本站馆藏目录（MDL-BIO-001、MDL-DOC-001 至 MDL-DOC-011、MDL-HZ-001、MDL-HZ-002、MDL-LIT-001、MDL-MEM-001、MDL-PHO-001、MDL-SITE-001 至 MDL-SITE-003）',
      } as CitedText,
      viewAll: '查看全部条目',
      placeholderTag: '占位模板',
    },
    archive: {
      eyebrow: '总目检索',
      title: '史料馆藏',
      subtitle: {
        text: '检索本馆已公开展示的全部一手与二手历史资料与原件档案。',
        origin: '本站馆藏目录状态',
      } as CitedText,
      allCategories: '全部',
      searchPlaceholder: '搜索标题、编号或摘要…',
      resultsCount: (shown: number, total: number) => `显示 ${shown} / ${total} 条记录`,
      emptyTitle: '暂无符合条件的记录',
      emptyDesc: {
        text: '请尝试更换检索词，或在 src/content/materials/zh/ 目录中新增正式条目。',
        origin: '本站维护说明（README.md）',
      } as CitedText,
      backToArchive: '返回史料总目',
      backToCollection: (name: string) => `返回「${name}」`,
      relatedItems: '同卷其他条目',
      switchLanguageNote: '查看英文版条目',
    },
    collection: {
      emptyTitle: '本卷暂未收录条目',
      emptyDesc: {
        text: '史料结构已就绪，可通过新增 Markdown 文件随时扩充本卷内容。',
        origin: '本站维护说明（README.md）',
      } as CitedText,
      allCollections: '其他分卷',
    },
    metadata: {
      heading: '档案著录',
      archiveId: '档号',
      date: '年代 / 日期',
      location: '地点',
      category: '所属分卷',
      materialType: '载体类型',
      source: '来源 / 馆藏说明',
      originPolicyNote: {
        text: '本馆所有正式条目均须逐句标注信息来源，未核实内容一律不予写入。',
        origin: '本站编纂体例',
      } as CitedText,
      placeholderBannerTitle: '占位模板（暂无正式史料）',
      placeholderBannerSentences: [
        {
          text: '此页面仅为预留的史料结构占位模板，目前不包含任何未提供的历史正文。',
          origin: '本站建设状态说明',
        },
        {
          text: '后续录入正式一手史料时，请替换对应 Markdown 文件、补充来源并将 isPlaceholder 设为 false。',
          origin: '本站维护说明（README.md）',
        },
      ] as CitedText[],
      zoomAction: '点击图像放大检视细节',
      printAction: '打印本页档案',
    },
    timeline: {
      eyebrow: '人物生平脉络',
      title: '生平年表',
      subtitle: {
        text: '采用双侧对照时间轴编排：左侧为马东林生平大事与身后纪念（1906—2014年），右侧为同时期杭州与浙江时局背景，全部事件均截取自本馆已录入史料并逐句标注来源。',
        origin: '本站馆藏目录（MDL-BIO-001、MDL-DOC-001 至 MDL-DOC-011、MDL-HZ-001、MDL-HZ-002、MDL-LIT-001、MDL-MEM-001、MDL-PHO-001、MDL-SITE-001 至 MDL-SITE-003）',
      } as CitedText,
      note: {
        text: '本页为生平年表，不同于按报刊出版年排列的史料目录：如 1929 年《华北日报》重刊的 1927 年 4 月 9 日通缉名单，已按事发时间归入 1927 年条目。',
        origin: '本站编纂体例',
      } as CitedText,
      trackAll: '全部对照',
      trackMa: '马东林生平',
      trackHangzhou: '杭州同时期背景',
      trackMaBadge: '马东林生平',
      trackHangzhouBadge: '杭州背景',
      viewMaterial: '依据史料',
    },
    homePeople: {
      eyebrow: '关联人物',
      title: '人物志',
      subtitle: {
        text: `汇集本馆已录入史料及报刊页面中提及的 ${PEOPLE.length} 位历史人物，并以不同颜色标示其维基百科词条与外部史料考证的收录状态。`,
        origin: '本站人物志目录与维基百科API检索',
      } as CitedText,
      cta: '浏览全部人物',
    },
    people: {
      eyebrow: '史料关联人物索引',
      title: '人物志',
      subtitle: {
        text: `收录本馆已公布史料及报刊页面中提及的 ${PEOPLE.length} 位人物，逐人摘要可信公开信息并附来源链接。`,
        origin: '本馆已公布史料及维基百科/权威网站检索',
      } as CitedText,
      legendTitle: '词条颜色图例（点击可筛选）',
      statusLabels: {
        wiki: '有维基百科词条',
        reference: '有外部史料考证（无维基）',
        'archive-only': '仅见本馆原件（暂缺词条）',
      },
      statusShortLabels: {
        wiki: '维基词条',
        reference: '外部考证',
        'archive-only': '仅见本馆',
      },
      allStatuses: '全部状态',
      allGroups: '全部关联',
      groupLabels: {
        'subject-martyrs': '纪念主体与同案烈士',
        'hangzhou-delegation': '杭州赴沪代表团',
        'officials-opponents': '军政人物与对立方面',
        'kmt-committee': '中监委署名委员',
        'qingdang-list': '清党名单邻列人物',
        publishers: '报刊与出版相关人物',
        'northern-expedition': '东路军与浙江时局人物',
        'martyr-certificate': '烈士证明书相关人物',
        'family-record': '家族记忆相关人物',
        'literature-record': '纪实文学所记人物',
        'source-authors': '史料作者',
      },
      searchPlaceholder: '搜索姓名、异写、身份或档号…',
      indexTitle: '姓名索引（按拼音）',
      indexAll: '全部',
      resultsCount: (shown: number, total: number) => `显示 ${shown} / ${total} 位人物`,
      emptyTitle: '暂无符合条件的人物',
      emptyDesc: {
        text: '请尝试更换关键词，或重置状态与分组筛选。',
        origin: '本站人物志检索说明',
      } as CitedText,
      archiveMentionsHeading: '本馆史料提及',
      externalLinksHeading: '外部百科与考证链接',
      noExternalLinks: {
        text: '暂未检索到可确认为本人的独立外部百科或权威传记链接，本页仅保留馆藏原件记载。',
        origin: '维基百科API与公开网页检索结果',
      } as CitedText,
      summaryHeading: '人物简介与考证',
      profileHeading: '人物著录',
      labelNameZh: '中文姓名',
      labelNameEn: '英文拼写',
      labelAliases: '异写 / 字号',
      labelLifespan: '生卒年份',
      labelGroup: '史料分组',
      labelStatus: '词条收录状态',
      labelRole: '本馆角色 / 身份',
      openProfile: '查看人物详情',
      backToPeople: '返回人物志',
      switchLanguageNote: '查看英文版人物志',
      openArchiveRecord: '查看原件档案',
      statusBannerDesc: {
        wiki: {
          text: '该人物在维基百科拥有独立传记词条，下方摘要依据公开词条及本馆史料核录。',
          origin: '维基百科API核验结果',
        } as CitedText,
        reference: {
          text: '维基百科尚无该人物的独立词条，但已检索到可靠的党史、报刊或百科参考资料，详见下方链接。',
          origin: '维基百科API与公开网页检索结果',
        } as CitedText,
        'archive-only': {
          text: '目前在维基百科及公开权威人物库中均暂未查得该人物独立词条，本页严格仅载本馆原件所记信息。',
          origin: '维基百科API与公开网页检索结果',
        } as CitedText,
      },
    },
    about: {
      eyebrow: '缘起与凡例',
      title: '关于本馆',
      subtitle: {
        text: '本站采用静态档案架构建设，严格执行逐句标注信息来源的编纂原则。',
        origin: '本站编纂体例',
      } as CitedText,
    },
    footer: {
      title: '马东林纪念史料馆',
      motto: {
        text: '史料贵真，句句有据。',
        origin: '本站编纂体例',
      } as CitedText,
      note: {
        text: `已公开 ${RECORD_COUNT} 条史料：民国报纸报道七件、悼念文章一篇、清党呈文一篇、烈士证明书两件、党史部门复函一件、研究著作节录一种、日记节录一种、纪实文学节录一种、家族记忆资料一份、迁坟老照片一组、纪念场所记录三处；并附《马东林传》，托管于 GitHub Pages。`,
        origin: '本站馆藏目录与部署说明',
      } as CitedText,
      domain: 'madonglin.syson.top',
      backToTop: '返回顶部',
    },
    lightbox: {
      close: '关闭',
      zoomIn: '放大原图',
      zoomFit: '适应屏幕',
      zoomHint: '点击放大或双指缩放 · 按 Esc 关闭',
    },
  },
  en: {
    siteTitle: 'Ma Donglin Historical Archive',
    siteSubtitle: '马东林纪念史料馆',
    siteDescription: 'A bilingual digital archive preserving first-hand and secondary historical materials on Ma Donglin and Hangzhou in his era, with a sourced biography, dual-track chronology, and 1926–1983 records.',
    nav: {
      home: 'Home',
      biography: 'Biography',
      archive: 'Collections',
      people: 'People',
      publications: 'Publications',
      timeline: 'Timeline',
      about: 'About',
    },
    langSwitch: {
      zh: '中文',
      en: 'EN',
      label: 'Switch language',
    },
    homeConstruction: {
      badge: 'Under Construction…',
      message: {
        text: 'This website is still under construction and not yet finalized; the current layout, categories, and entries are a temporary work-in-progress that will continue to evolve as materials are organized.',
        origin: 'Site build status note',
      } as CitedText,
    },
    hero: {
      eyebrow: 'Digital Memorial & Primary Source Archive',
      name: 'Ma Donglin',
      courtesy: '马东林',
      metaPrimary: {
        text: '15 cataloged primary & secondary records (1926–1983) · Editorial biography & dual-track chronology',
        origin: 'Archive catalog & editorial scope (MDL-BIO-001, MDL-DOC-001 through MDL-DOC-011, MDL-HZ-001, MDL-HZ-002, MDL-LIT-001, MDL-MEM-001, MDL-PHO-001 and MDL-SITE-001 through MDL-SITE-003)',
      } as CitedText,
      leadSentences: [
        {
          text: 'Ma Donglin (1906 – February 8, 1928), a native of Sheng County, Zhejiang, born with the surname Shi and adopted in childhood by a Hangzhou relative, was one of the leaders of the modern Chinese peasant movement; he joined the Communist Party in 1926 and served as KMT Hang County peasant-movement director, secretary of the CCP Zhejiang Provincial Committee Peasant Department, and alternate provincial committee member.',
          origin: 'Project brief (plan.md); Zhuo Lanfang, “Mourning Comrade Ma Donglin” (MDL-BIO-001); birth year from the 1983 tomb stele (MDL-SITE-002); native place from the stele and the Ma family members’ account, relayed by the archive’s contributor; adoption and Party entry from family material (MDL-MEM-001)',
        },
        {
          text: 'In early 1927 he organized the West Lake Peasant Action Corps before the Northern Expedition entered Hangzhou, traveled to Shanghai in late March with civic delegates to petition over the Hangzhou labor crisis, went underground after being denounced in the April purge, founded a Party branch at Yalan village in June 1927, and was arrested at Yuefen in January 1928 and executed on February 8 alongside Zhang Qiuren and three comrades.',
          origin: 'Zhuo Lanfang (MDL-BIO-001); Shishi Xinbao, Huabei Ribao & Minguo Ribao (MDL-DOC-001 to MDL-DOC-005); Yalan branch from a panel photograph (MDL-MEM-001)',
        },
        {
          text: 'This archive preserves 15 first-hand and secondary historical records on Ma Donglin and Hangzhou in his era—with scans, transcriptions, people and publication indexes, a dual-track chronology, and a sentence-cited biography.',
          origin: 'Archive catalog & editorial policy (MDL-BIO-001, MDL-DOC-001 through MDL-DOC-011, MDL-HZ-001, MDL-HZ-002, MDL-LIT-001, MDL-MEM-001, MDL-PHO-001 and MDL-SITE-001 through MDL-SITE-003)',
        },
      ] as CitedText[],
      biographyBtn: 'Read Biography',
      browseBtn: 'Browse Archive',
      timelineBtn: 'Life Chronology',
      portraitCaptionColor: {
        text: 'Historical portrait of Ma Donglin (temporarily colorized from a publicly circulated monochrome photo pending replacement with archival prints).',
        origin: 'Publicly circulated Sohu article photo (2021-07-10) & digital colorization',
        originUrl: PORTRAIT_SOURCE_URL,
      } as CitedText,
      portraitCaptionOriginal: {
        text: 'Historical portrait of Ma Donglin (temporarily sourced from a publicly circulated monochrome photo pending replacement with archival prints).',
        origin: 'Publicly circulated Sohu article photo (2021-07-10)',
        originUrl: PORTRAIT_SOURCE_URL,
      } as CitedText,
      portraitToggleColor: 'Colorized',
      portraitToggleOriginal: 'Original B&W',
      portraitZoomHint: 'Click to zoom',
    },
    homeBiography: {
      eyebrow: 'Editorial Biography',
      title: 'Biography of Ma Donglin',
      summary: [
        {
          text: 'Synthesized strictly from the nine published primary sources (MDL-BIO-001, MDL-DOC-001 through MDL-DOC-004, MDL-DOC-008 through MDL-DOC-010, and the Hangzhou diary excerpt MDL-HZ-002) and one secondary study excerpt (MDL-HZ-001), with reference to the tomb stele, martyr certificates, family material, a 2022 official reply and photographs of the prison site and the reburial (MDL-SITE-002, MDL-DOC-006, MDL-DOC-007, MDL-MEM-001, MDL-DOC-011, MDL-SITE-003, MDL-PHO-001), tracing six chapters from childhood, self-education, Party entry and the West Lake action corps through the Shanghai petition, the April purge, underground peasant organizing, arrest, execution on February 8, 1928, and later recognition.',
          origin: 'Archive catalog (MDL-BIO-001, MDL-DOC-001 through MDL-DOC-004, MDL-DOC-008 through MDL-DOC-010, MDL-DOC-011, MDL-SITE-003, MDL-PHO-001, MDL-HZ-001 and MDL-HZ-002)',
        },
        {
          text: 'Every sentence carries an inline origin tag, and details known only from later commemoration, textual variants, and the “last year, February 8” correction—are explicitly noted.',
          origin: 'Archive editorial policy',
        },
      ] as CitedText[],
      cta: 'Read Full Biography',
      timelineLink: 'Open Dual-Track Chronology',
    },
    biography: {
      eyebrow: 'Editorial Monograph · Sentence-Cited',
      title: 'Biography of Ma Donglin',
      subtitle: {
        text: 'A six-chapter biography based on nine primary sources and excerpts from one scholarly study, with reference to later commemorations, family material, a 2022 official reply and site photographs, situating Ma Donglin’s life within Hangzhou’s turbulent 1926–1928 history.',
        origin: 'Archive catalog (MDL-BIO-001, MDL-DOC-001 through MDL-DOC-011, MDL-HZ-001, MDL-HZ-002, MDL-LIT-001, MDL-MEM-001, MDL-PHO-001 and MDL-SITE-001 through MDL-SITE-003)',
      } as CitedText,
      note: {
        text: 'Birth year, native place and execution site are not recorded in the 1920s sources held here; they come from the 1983 tomb stele and other later texts and are cited as such; opposing newspaper accounts, a purge organizer’s diary, and secondary scholarship are labeled clearly by perspective; contemporary sources prevail, and family memory and documentary literature are identified in the sentence.',
        origin: 'Archive editorial policy',
      } as CitedText,
      tocLabel: 'Chapters',
      sourcesLabel: 'Chapter Sources',
      toTimeline: 'Dual-Track Chronology',
      toArchive: 'Browse Full Archive',
      toPersonProfile: 'People Index Profile',
    },
    directory: {
      eyebrow: 'Collections',
      title: 'Historical Materials',
      subtitle: {
        text: 'Currently displaying seven active archival series—Biography & Chronology, Primary Documents, Secondary Sources, Hangzhou in His Era, Image Archive, Memoirs & Oral Histories, and Memorial Sites.',
        origin: 'Archive catalog status',
      } as CitedText,
      itemCount: (n: number) => `${n} ${n === 1 ? 'record' : 'records'}`,
      enterCollection: 'Open series',
    },
    featured: {
      eyebrow: 'Catalog Index',
      title: 'Published Archive Records',
      subtitle: {
        text: `The archive now holds ${RECORD_COUNT} records: seven Republican-era newspaper records, one memorial essay, one 1927 petition, two martyr certificates (1951 and 1983), one official reply of 2022, one file of family memory, one set of reburial photographs, three records of memorial sites, and excerpts from one scholarly study, one diary and one work of documentary literature (MDL-BIO-001, MDL-DOC-001 through MDL-DOC-011, MDL-HZ-001, MDL-HZ-002, MDL-LIT-001, MDL-MEM-001, MDL-PHO-001 and MDL-SITE-001 through MDL-SITE-003), with scans, photographs or passage images and an origin for every sentence.`,
        origin: 'Archive catalog (MDL-BIO-001, MDL-DOC-001 through MDL-DOC-011, MDL-HZ-001, MDL-HZ-002, MDL-LIT-001, MDL-MEM-001, MDL-PHO-001 and MDL-SITE-001 through MDL-SITE-003)',
      } as CitedText,
      viewAll: 'View full catalog',
      placeholderTag: 'Placeholder',
    },
    archive: {
      eyebrow: 'Catalog Index',
      title: 'Archive Collection',
      subtitle: {
        text: 'Browse and search all published primary historical records in the archive.',
        origin: 'Archive catalog status',
      } as CitedText,
      allCategories: 'All',
      searchPlaceholder: 'Search by title, archive ID, or summary…',
      resultsCount: (shown: number, total: number) => `Showing ${shown} of ${total} records`,
      emptyTitle: 'No matching records found',
      emptyDesc: {
        text: 'Try another search term, or add new entries in src/content/materials/en/.',
        origin: 'Authoring guide (README.md)',
      } as CitedText,
      backToArchive: 'Back to Archive',
      backToCollection: (name: string) => `Back to ${name}`,
      relatedItems: 'Related in this series',
      switchLanguageNote: 'Read Chinese edition',
    },
    collection: {
      emptyTitle: 'No records in this series yet',
      emptyDesc: {
        text: 'The series structure is ready. Add Markdown files to populate this collection over time.',
        origin: 'Authoring guide (README.md)',
      } as CitedText,
      allCollections: 'Other series',
    },
    metadata: {
      heading: 'Archival Description',
      archiveId: 'Archive ID',
      date: 'Date / Period',
      location: 'Location',
      category: 'Series',
      materialType: 'Format',
      source: 'Provenance / Source',
      originPolicyNote: {
        text: 'Every sentence in this archive must cite the origin of its information; unverified claims are excluded.',
        origin: 'Archive editorial policy',
      } as CitedText,
      placeholderBannerTitle: 'Placeholder Template (No Material Provided Yet)',
      placeholderBannerSentences: [
        {
          text: 'This page is a structural placeholder template and intentionally contains no unprovided historical text.',
          origin: 'Site build status note',
        },
        {
          text: 'When adding verified primary sources, replace this Markdown file, record citations, and set isPlaceholder to false.',
          origin: 'Authoring guide (README.md)',
        },
      ] as CitedText[],
      zoomAction: 'Click image to inspect in full detail',
      printAction: 'Print archival sheet',
    },
    timeline: {
      eyebrow: 'Biographical Chronology',
      title: 'Life Chronology',
      subtitle: {
        text: 'A dual-sided chronological view placing Ma Donglin’s life and later commemoration on the left (1906–2014) opposite contemporary Hangzhou and Zhejiang background events on the right, each drawn from our published archive records.',
        origin: 'Archive catalog (MDL-BIO-001, MDL-DOC-001 through MDL-DOC-011, MDL-HZ-001, MDL-HZ-002, MDL-LIT-001, MDL-MEM-001, MDL-PHO-001 and MDL-SITE-001 through MDL-SITE-003)',
      } as CitedText,
      note: {
        text: 'Unlike a source-publication list, events are placed by event date—for example, the April 9, 1927 denounced list reprinted in 1929 by Huabei Ribao appears under 1927.',
        origin: 'Archive editorial policy',
      } as CitedText,
      trackAll: 'All Events',
      trackMa: 'Ma Donglin’s Life',
      trackHangzhou: 'Hangzhou Context',
      trackMaBadge: 'Ma Donglin',
      trackHangzhouBadge: 'Hangzhou Context',
      viewMaterial: 'Sources',
    },
    homePeople: {
      eyebrow: 'Historical Figures',
      title: 'People Index',
      subtitle: {
        text: `Catalogs ${PEOPLE.length} individuals named in the published primary sources and publication pages, color-coded by whether an independent Wikipedia article or external biographical reference exists.`,
        origin: 'Archive People Index & Wikipedia API check',
      } as CitedText,
      cta: 'Explore all people',
    },
    people: {
      eyebrow: 'Cross-Referenced Directory',
      title: 'Historical Figures',
      subtitle: {
        text: `${PEOPLE.length} individuals named in our published records and publication pages, with sourced summaries and verified external links.`,
        origin: 'Published archive records & Wikipedia / authoritative web search',
      } as CitedText,
      legendTitle: 'Wiki Coverage Color Legend (click to filter)',
      statusLabels: {
        wiki: 'Wikipedia Entry',
        reference: 'External Reference (No Wiki)',
        'archive-only': 'Archive Mention Only (No Wiki)',
      },
      statusShortLabels: {
        wiki: 'Wikipedia',
        reference: 'External Ref',
        'archive-only': 'Archive Only',
      },
      allStatuses: 'All statuses',
      allGroups: 'All groups',
      groupLabels: {
        'subject-martyrs': 'Subject, Author & Co-Martyrs',
        'hangzhou-delegation': 'Hangzhou Delegation to Shanghai',
        'officials-opponents': 'Officials, Military & Opponents',
        'kmt-committee': 'KMT Supervisory Signatories',
        'qingdang-list': 'Adjacent Qingdang List Names',
        publishers: 'Press & Publishing Figures',
        'northern-expedition': 'Eastern Route Army & Zhejiang Figures',
        'martyr-certificate': 'Named on the Martyr’s Certificate',
        'family-record': 'Named in the Family Record',
        'literature-record': 'Named in Documentary Literature',
        'source-authors': 'Source Authors',
      },
      searchPlaceholder: 'Search by name, alias, role, or archive ID…',
      indexTitle: 'Name index (by surname)',
      indexAll: 'All',
      resultsCount: (shown: number, total: number) => `Showing ${shown} of ${total} figures`,
      emptyTitle: 'No matching figures found',
      emptyDesc: {
        text: 'Try another search term or reset the status and group filters.',
        origin: 'People Index search note',
      } as CitedText,
      archiveMentionsHeading: 'Mentions in This Archive',
      externalLinksHeading: 'External Wiki & Reference Links',
      noExternalLinks: {
        text: 'No confirmed standalone Wikipedia or authoritative online biographical link was found; this profile strictly reflects mentions in our archive.',
        origin: 'Wikipedia API & web search check',
      } as CitedText,
      summaryHeading: 'Biographical Summary & Notes',
      profileHeading: 'Profile Summary',
      labelNameZh: 'Chinese Name',
      labelNameEn: 'English Name',
      labelAliases: 'Aliases / Variants',
      labelLifespan: 'Dates',
      labelGroup: 'Archive Group',
      labelStatus: 'Wiki Coverage',
      labelRole: 'Role in Archive',
      openProfile: 'Open profile',
      backToPeople: 'Back to People',
      switchLanguageNote: 'Read Chinese profile',
      openArchiveRecord: 'Open primary record',
      statusBannerDesc: {
        wiki: {
          text: 'An independent Wikipedia biography exists for this figure; the summary below cites both Wikipedia and our archive records.',
          origin: 'Wikipedia API verification',
        } as CitedText,
        reference: {
          text: 'No standalone Wikipedia biography exists yet, but credible party-history, newspaper, or encyclopedia references are linked below.',
          origin: 'Wikipedia API & web search check',
        } as CitedText,
        'archive-only': {
          text: 'No standalone Wikipedia article or authoritative biographical page was located online; this page records only what appears in our primary sources.',
          origin: 'Wikipedia API & web search check',
        } as CitedText,
      },
    },
    about: {
      eyebrow: 'Purpose & Editorial Notes',
      title: 'About the Archive',
      subtitle: {
        text: 'Built as a durable static archive enforcing explicit origin attribution for every sentence.',
        origin: 'Archive editorial policy',
      } as CitedText,
    },
    footer: {
      title: 'Ma Donglin Historical Archive',
      motto: {
        text: 'Every sentence grounded in a verifiable source.',
        origin: 'Archive editorial policy',
      } as CitedText,
      note: {
        text: `${RECORD_COUNT} records: seven Republican-era newspaper records, one memorial essay, one 1927 petition, two martyr certificates (1951 and 1983), one official reply of 2022, one file of family memory, one set of reburial photographs, three records of memorial sites, and excerpts from one scholarly study, one diary and one work of documentary literature; with an editorial biography, hosted on GitHub Pages.`,
        origin: 'Archive catalog & deployment documentation',
      } as CitedText,
      domain: 'madonglin.syson.top',
      backToTop: 'Back to top',
    },
    lightbox: {
      close: 'Close',
      zoomIn: 'Zoom in',
      zoomFit: 'Fit screen',
      zoomHint: 'Tap Zoom or pinch · Press Esc to close',
    },
  },
} as const;

function getBasePrefix(): string {
  const raw = import.meta.env.BASE_URL || '/';
  return raw === '/' ? '' : raw.replace(/\/$/, '');
}

/**
 * Prefix a root-relative asset or page URL with Astro's configured `base` path.
 */
export function withBase(path: string): string {
  if (!path.startsWith('/') || path.startsWith('//')) {
    return path;
  }
  const prefix = getBasePrefix();
  if (!prefix) {
    return path;
  }
  if (path === prefix || path.startsWith(`${prefix}/`)) {
    return path;
  }
  return `${prefix}${path}`;
}

export const assetPath = withBase;

export function localePath(locale: Locale, path = '/'): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (locale === 'zh') {
    return withBase(clean);
  }
  if (clean === '/') {
    return withBase('/en/');
  }
  return withBase(`/en${clean}`);
}

export function switchLocalePath(currentPathname: string, targetLocale: Locale): string {
  const prefix = getBasePrefix();
  let normalized = currentPathname.startsWith('/') ? currentPathname : `/${currentPathname}`;
  if (prefix && (normalized === prefix || normalized.startsWith(`${prefix}/`))) {
    normalized = normalized.slice(prefix.length) || '/';
  }

  const withoutEn =
    normalized === '/en' || normalized === '/en/'
      ? '/'
      : normalized.startsWith('/en/')
        ? normalized.slice(3)
        : normalized;

  if (targetLocale === 'zh') {
    return withBase(withoutEn);
  }
  return withBase(withoutEn === '/' ? '/en/' : `/en${withoutEn}`);
}

/** The categories that hold material, numbered consecutively in display order. */
export function numberedCategories(present: Iterable<string>): CategoryMeta[] {
  const ids = new Set([...present, 'photographs']);
  return CATEGORIES.filter((c) => ids.has(c.id)).map((c, i) => ({
    ...c,
    numeralZh: '壹贰叁肆伍陆柒捌玖'[i],
    numeralEn: ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX'][i],
  }));
}
