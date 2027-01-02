// The archive records a source tag can point to. `match` recognizes a citation that
// names the material without giving its archive number.
export const SOURCES = [
  { id: 'MDL-BIO-001', slug: '1928-02-25-lanfang-mourning-ma-donglin', zh: '卓兰芳悼文', en: 'Zhuo Lanfang’s memorial essay', match: /悼马东林|Mourning Comrade Ma Donglin/ },
  { id: 'MDL-DOC-001', slug: '1927-04-03-shishi-xinbao-shanghai-trip', zh: '《时事新报》4月3日', en: 'Shishi Xinbao, April 3', match: /时事新报[^；]*(4月3日|四月三日)|Shishi Xinbao[^;]*(April|Apr\.) 3/ },
  { id: 'MDL-DOC-002', slug: '1929-04-12-huabei-ribao-qingdang-list', zh: '《华北日报》清党名单', en: 'Huabei Ribao purge list', match: /华北日报|Huabei Ribao/ },
  { id: 'MDL-DOC-003', slug: '1927-04-02-shishi-xinbao-delegation-arrival', zh: '《时事新报》4月2日', en: 'Shishi Xinbao, April 2', match: /时事新报[^；]*(4月2日|四月二日)|Shishi Xinbao[^;]*(April|Apr\.) 2\b/ },
  { id: 'MDL-DOC-004', slug: '1928-01-28-minguo-ribao-arrest-report', zh: '《民国日报》被捕报道', en: 'Minguo Ribao arrest report', match: /民国日报[^；]*(1月28日|一月二十八日)|Minguo Ribao[^;]*(January|Jan\.) 28/ },
  { id: 'MDL-DOC-005', slug: 'wu-zhihui-1927-petition', zh: '《吴稚晖反共文汇》节录', en: 'Wu Zhihui anti-Communist collection', match: /反共文汇|[Ff]angong [Ww]enhui/ },
  { id: 'MDL-DOC-006', slug: '1951-04-19-martyr-family-certificate', zh: '1951年烈属证明书', en: '1951 martyr-family certificate', match: /烈士家属证明书|family of a revolutionary martyr/ },
  { id: 'MDL-DOC-007', slug: '1983-martyr-certificate', zh: '1983年烈士证明书', en: '1983 martyr certificate', match: /《革命烈士证明书》|certificate of revolutionary martyr/i },
  { id: 'MDL-DOC-008', slug: '1928-02-10-shibao-execution-report', zh: '《时报》处决报道', en: 'Shibao execution report', match: /《时报》[^；]*2月10日|Shibao[^;]*(February|Feb\.) 10/ },
  { id: 'MDL-DOC-009', slug: '1928-01-27-shibao-arrest-report', zh: '《时报》被捕报道', en: 'Shibao arrest report', match: /《时报》[^；]*1月27日|Shibao[^;]*(January|Jan\.) 27/ },
  { id: 'MDL-DOC-010', slug: '1928-02-10-shenbao-execution-report', zh: '《申报》处决报道', en: 'Shenbao execution report', match: /《申报》[^；]*2月10日|Shenbao[^;]*(February|Feb\.) 10/ },
  { id: 'MDL-DOC-011', slug: '2022-yalan-branch-reply', zh: '党史研究室复函', en: '2022 Party history office reply', match: /党史研究室[^；]*复函|Party History Research Office/ },
  { id: 'MDL-HZ-001', slug: 'li-yunhan-qingdang-hangzhou', zh: '李云汉著作节录', en: 'Li Yunhan excerpts', match: /李云汉|Li Yunhan/ },
  { id: 'MDL-HZ-002', slug: 'shao-yuanchong-diary-hangzhou-1927', zh: '《邵元冲日记》节录', en: 'Shao Yuanchong diary excerpts', match: /邵元冲日记|Shao Yuanchong Diary/i },
  { id: 'MDL-LIT-001', slug: 'huang-renke-lujun-jianyu', zh: '纪实文学《陆军监狱》', en: 'The Army Prison (documentary literature)', match: /《陆军监狱》|黄仁柯|Huang Renke/ },
  { id: 'MDL-MEM-001', slug: 'family-memory-ma-ping', zh: '家族记忆资料', en: 'Family memory file', match: /马平|展板|Ma Ping|[Ee]xhibition panel/ },
  { id: 'MDL-SITE-001', slug: 'qingzhiwu-corridor-plaque', zh: '青芝坞长廊纪念文字', en: 'Qingzhiwu corridor plaque', match: /长廊|corridor/ },
  { id: 'MDL-SITE-002', slug: 'nanshan-martyrs-cemetery-stele', zh: '南山墓碑', en: 'Nanshan tomb stele', match: /墓碑|(?<![Mm]arker )stele/ },
  { id: 'MDL-SITE-003', slug: 'zhejiang-army-prison-site', zh: '陆军监狱旧址', en: 'Army Prison site', match: /旧址碑|[Mm]arker stele/ },
  { id: 'MDL-PHO-001', slug: 'ma-donglin-reburial-photographs', zh: '迁坟老照片', en: 'Reburial photographs', match: /迁坟老照片|[Rr]eburial photographs/ },
];

/** Records named in a citation, by archive number (including "A 至 B" and "A through B" ranges) or by title. */
export function sourcesIn(citation: string) {
  const ranged = citation.replace(
    /(MDL-[A-Z]+-)(\d{3})\s*(?:至|to|through)\s*MDL-[A-Z]+-(\d{3})/g,
    (_, prefix, from, to) =>
      Array.from({ length: Number(to) - Number(from) + 1 }, (_v, i) => prefix + String(Number(from) + i).padStart(3, '0')).join(' ')
  );
  return SOURCES.filter((s) => ranged.includes(s.id) || s.match.test(citation));
}
