export type Locale = 'zh' | 'en';

export type CategoryId =
  | 'biography'
  | 'documents'
  | 'photographs'
  | 'hangzhou'
  | 'memoirs';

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
        text: '收录记述马东林生平经历、家世与事迹的一手传记与悼念文献（现已录入 MDL-BIO-001）。',
        origin: '本站馆藏目录状态',
      },
      en: {
        text: 'Primary biographical records and memorial essays documenting Ma Donglin’s life and chronology (now holding MDL-BIO-001).',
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
        text: '存放书信、手稿、民国报刊影印及原始档案的扫描件与释文（现已录入 MDL-DOC-001 至 MDL-DOC-004、MDL-HZ-001）。',
        origin: '本站馆藏目录状态',
      },
      en: {
        text: 'Scans and transcriptions of letters, manuscripts, Republican-era newspapers, and archival records (now holding MDL-DOC-001 through MDL-DOC-004 and MDL-HZ-001).',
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
    id: 'photographs',
    numeralZh: '叁',
    numeralEn: 'III',
    name: {
      zh: '历史影像',
      en: 'Archival Photographs',
    },
    shortName: {
      zh: '影像',
      en: 'Photographs',
    },
    description: {
      zh: {
        text: '预留用于存放人物肖像、旧址影像与文物照片，支持放大检视。',
        origin: '本站分卷占位结构',
      },
      en: {
        text: 'Reserved for portraits, historic site images, and artifact photographs with zoom inspection.',
        origin: 'Archive series structure',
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
        text: '预留用于存放记述马东林所处时代杭州历史的一手文献、地图与地方资料。',
        origin: '建站计划书（plan.md）与分卷占位结构',
      },
      en: {
        text: 'Reserved for primary documents, maps, and local sources describing Hangzhou during Ma Donglin’s era.',
        origin: 'Project brief (plan.md) & series structure',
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
    id: 'memoirs',
    numeralZh: '伍',
    numeralEn: 'V',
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
        text: '预留用于存放战友追忆、亲属记录、口述访谈文字稿及相关纪念文章。',
        origin: '本站分卷占位结构',
      },
      en: {
        text: 'Reserved for recollections, family notes, oral history transcripts, and commemorative writings.',
        origin: 'Archive series structure',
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
];

export const CATEGORY_MAP: Record<CategoryId, CategoryMeta> = Object.fromEntries(
  CATEGORIES.map((c) => [c.id, c])
) as Record<CategoryId, CategoryMeta>;

export const UI_TEXT = {
  zh: {
    siteTitle: '马东林纪念史料馆',
    siteSubtitle: 'Ma Donglin Historical Archive',
    siteDescription: '用于保存马东林生平与同时期杭州一手历史资料的双语数字史料馆，现已录入 1927–1929 年民国报刊原件档案。',
    nav: {
      home: '首页',
      archive: '史料馆藏',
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
    hero: {
      eyebrow: '历史人物与地方文献数字典藏',
      name: '马东林',
      courtesy: 'Ma Donglin',
      metaPrimary: {
        text: '现藏 1927–1929 年一手史料 6 件（MDL-BIO-001、MDL-DOC-001 至 MDL-DOC-004、MDL-HZ-001）',
        origin: '本站馆藏目录（MDL-BIO-001、MDL-DOC-001 至 MDL-DOC-004、MDL-HZ-001）',
      } as CitedText,
      leadSentences: [
        {
          text: '马东林是中国近代农民运动的领导人物。',
          origin: '建站计划书（plan.md）',
        },
        {
          text: '本网站用于保存记述马东林生平及同时期杭州历史的一手历史资料。',
          origin: '建站计划书（plan.md）',
        },
        {
          text: '目前公开展示 1927–1929 年四件民国报纸原件档案、一篇悼念文章与一部研究著作节录（MDL-BIO-001、MDL-DOC-001 至 MDL-DOC-004、MDL-HZ-001），全部条目均逐句标明来源。',
          origin: '本站馆藏目录（MDL-BIO-001、MDL-DOC-001 至 MDL-DOC-004、MDL-HZ-001）',
        },
      ] as CitedText[],
      browseBtn: '浏览史料馆藏',
      timelineBtn: '查看史料年表',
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
    directory: {
      eyebrow: '馆藏目录',
      title: '史料分类',
      subtitle: {
        text: '按文献类型编目，仅公开展示已录入一手史料的分卷；后续新增其他分卷材料后将自动显示。',
        origin: '本站馆藏目录状态',
      } as CitedText,
      itemCount: (n: number) => `${n} 件录存`,
      enterCollection: '进入分卷',
    },
    featured: {
      eyebrow: '馆藏总目',
      title: '已录入一手史料',
      subtitle: {
        text: '目前已公开展示四件民国报纸原件档案、一篇悼念文章与一部研究著作节录（MDL-BIO-001、MDL-DOC-001 至 MDL-DOC-004、MDL-HZ-001），全部提供影印扫描、原件 PDF 及逐句来源校录。',
        origin: '本站馆藏目录（MDL-BIO-001、MDL-DOC-001 至 MDL-DOC-004、MDL-HZ-001）',
      } as CitedText,
      viewAll: '查看全部条目',
      placeholderTag: '占位模板',
    },
    archive: {
      eyebrow: '总目检索',
      title: '史料馆藏',
      subtitle: {
        text: '检索本馆已公开展示的全部一手历史资料与原件档案。',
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
      eyebrow: '一手史料脉络',
      title: '史料年表',
      subtitle: {
        text: '严格依据本馆已录入的四件民国报纸原件、一篇悼念文章与一部研究著作节录（1927–1929 年）编排的时间节点。',
        origin: '本站馆藏目录（MDL-BIO-001、MDL-DOC-001 至 MDL-DOC-004、MDL-HZ-001）',
      } as CitedText,
      note: {
        text: '所有日期、地点与引述均直接取自原报影印件并逐句标明来源，不含任何未经文献证实的推测。',
        origin: '本站编纂体例',
      } as CitedText,
      viewMaterial: '查看对应一手档案',
    },
    homePeople: {
      eyebrow: '关联人物',
      title: '人物志',
      subtitle: {
        text: '汇集本馆已录入四件一手史料及报刊页面中提及的 51 位历史人物，并以不同颜色标示其维基百科词条与外部史料考证的收录状态。',
        origin: '本站人物志目录与维基百科API检索',
      } as CitedText,
      cta: '浏览全部人物',
    },
    people: {
      eyebrow: '史料关联人物索引',
      title: '人物志',
      subtitle: {
        text: '收录本馆已公布四件一手史料（MDL-BIO-001、MDL-DOC-001 至 MDL-DOC-003）及报刊页面中提及的 51 位人物，逐人摘要可信公开信息并附来源链接。',
        origin: '本馆四件已公布一手史料及维基百科/权威网站检索',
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
      },
      searchPlaceholder: '搜索姓名、异写、身份或档号…',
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
        text: '已公开展示 1927–1929 年四件民国报纸原件档案、一篇悼念文章与一部研究著作节录，托管于 GitHub Pages。',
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
    siteDescription: 'A bilingual digital archive preserving first-hand historical materials on Ma Donglin and Hangzhou in his era (1927–1929 Republican-era newspaper records).',
    nav: {
      home: 'Home',
      archive: 'Archive',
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
    hero: {
      eyebrow: 'Digital Memorial & Primary Source Archive',
      name: 'Ma Donglin',
      courtesy: '马东林',
      metaPrimary: {
        text: '6 cataloged records, 1927–1929 (MDL-BIO-001 and MDL-DOC-001 to MDL-DOC-004)',
        origin: 'Archive catalog (MDL-BIO-001 and MDL-DOC-001 through MDL-DOC-004 and MDL-HZ-001)',
      } as CitedText,
      leadSentences: [
        {
          text: 'Ma Donglin was a leader of the modern Chinese peasant movement.',
          origin: 'Project brief (plan.md)',
        },
        {
          text: 'This website preserves first-hand historical materials describing Ma Donglin’s life and the history of Hangzhou during his era.',
          origin: 'Project brief (plan.md)',
        },
        {
          text: 'Four Republican-era newspaper records, one memorial essay and excerpts from one study (1927–1929, MDL-BIO-001 and MDL-DOC-001 through MDL-DOC-004 and MDL-HZ-001) are currently published with per-sentence origin attribution.',
          origin: 'Archive catalog (MDL-BIO-001 and MDL-DOC-001 through MDL-DOC-004 and MDL-HZ-001)',
        },
      ] as CitedText[],
      browseBtn: 'Browse Archive',
      timelineBtn: 'View Chronology',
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
    directory: {
      eyebrow: 'Collections',
      title: 'Historical Materials',
      subtitle: {
        text: 'Showing archival series with published primary records; additional series appear automatically as verified materials are added.',
        origin: 'Archive catalog status',
      } as CitedText,
      itemCount: (n: number) => `${n} ${n === 1 ? 'record' : 'records'}`,
      enterCollection: 'Open series',
    },
    featured: {
      eyebrow: 'Catalog Index',
      title: 'Published Primary Records',
      subtitle: {
        text: 'Features four Republican-era newspaper records, one memorial essay and excerpts from one study (MDL-BIO-001 and MDL-DOC-001 through MDL-DOC-004 and MDL-HZ-001) with full-page scans, downloadable PDFs, and per-sentence origin citations.',
        origin: 'Archive catalog (MDL-BIO-001 and MDL-DOC-001 through MDL-DOC-004 and MDL-HZ-001)',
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
      eyebrow: 'Primary-Source Chronology',
      title: 'Chronology',
      subtitle: {
        text: 'Milestones drawn strictly from the four published Republican-era newspaper records, one memorial essay and excerpts from one study (1927–1929).',
        origin: 'Archive catalog (MDL-BIO-001 and MDL-DOC-001 through MDL-DOC-004 and MDL-HZ-001)',
      } as CitedText,
      note: {
        text: 'Every date, location, and summary statement cites the original newspaper scan with no unverified additions.',
        origin: 'Archive editorial policy',
      } as CitedText,
      viewMaterial: 'Open primary record',
    },
    homePeople: {
      eyebrow: 'Historical Figures',
      title: 'People Index',
      subtitle: {
        text: 'Catalogs 51 individuals named in the published primary sources and publication pages, color-coded by whether an independent Wikipedia article or external biographical reference exists.',
        origin: 'Archive People Index & Wikipedia API check',
      } as CitedText,
      cta: 'Explore all people',
    },
    people: {
      eyebrow: 'Cross-Referenced Directory',
      title: 'Historical Figures',
      subtitle: {
        text: '51 individuals named in our published primary sources and publication pages (MDL-BIO-001 and MDL-DOC-001 through MDL-DOC-003), with sourced summaries and verified external links.',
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
      },
      searchPlaceholder: 'Search by name, alias, role, or archive ID…',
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
        text: 'Four Republican-era newspaper records, one memorial essay and excerpts from one study (1927–1929), hosted on GitHub Pages.',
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
