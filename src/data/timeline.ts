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
    yearLabelZh: '时期一',
    yearLabelEn: 'Period I',
    dateZh: '待考 / 待补',
    dateEn: 'Dates TBD',
    titleZh: '早年经历（占位条目）',
    titleEn: 'Early Life (Placeholder)',
    locationZh: '地点待补',
    locationEn: 'Location TBD',
    sentencesZh: [
      {
        text: '此位置预留用于记录马东林早年生活与求学阶段的一手史料节点。',
        origin: '待补一手史料（占位条目）',
      },
      {
        text: '正式录入时，请在此补充确切日期、地点并逐句标注原始文献出处。',
        origin: '本站编纂体例',
      },
    ],
    sentencesEn: [
      {
        text: 'This slot is reserved for primary-source milestones covering Ma Donglin’s early life and schooling.',
        origin: 'Pending primary source (placeholder)',
      },
      {
        text: 'When adding verified materials, supply exact dates and locations and cite the origin of every sentence.',
        origin: 'Archive editorial policy',
      },
    ],
    relatedSlugKey: 'placeholder-biography',
  },
  {
    yearLabelZh: '时期二',
    yearLabelEn: 'Period II',
    dateZh: '待考 / 待补',
    dateEn: 'Dates TBD',
    titleZh: '农民运动与杭州活动（占位条目）',
    titleEn: 'Peasant Movement & Hangzhou Activities (Placeholder)',
    locationZh: '地点待补',
    locationEn: 'Location TBD',
    sentencesZh: [
      {
        text: '此位置预留用于记录马东林参与中国近代农民运动及在杭州地区活动的一手史料节点。',
        origin: '建站计划书（plan.md）及占位说明',
      },
      {
        text: '所有时间、职务与事件细节将在用户提供一手材料后核实录入并标明出处。',
        origin: '本站编纂体例',
      },
    ],
    sentencesEn: [
      {
        text: 'This slot is reserved for primary-source milestones on Ma Donglin’s leadership in the modern Chinese peasant movement and related Hangzhou history.',
        origin: 'Project brief (plan.md) & placeholder note',
      },
      {
        text: 'All dates, roles, and event details will be entered only after primary sources are provided and cited.',
        origin: 'Archive editorial policy',
      },
    ],
    relatedSlugKey: '1927-04-03-shishi-xinbao-shanghai-trip',
  },
  {
    yearLabelZh: '时期三',
    yearLabelEn: 'Period III',
    dateZh: '待考 / 待补',
    dateEn: 'Dates TBD',
    titleZh: '后续记录与纪念文献（占位条目）',
    titleEn: 'Later Records & Commemorative Sources (Placeholder)',
    locationZh: '地点待补',
    locationEn: 'Location TBD',
    sentencesZh: [
      {
        text: '此位置预留用于记录后续历史档案、战友或亲属回忆录以及相关纪念文献的节点。',
        origin: '待补一手史料（占位条目）',
      },
      {
        text: '每条新增记录均须附带档案编号、载体说明与逐句信息来源。',
        origin: '本站编纂体例',
      },
    ],
    sentencesEn: [
      {
        text: 'This slot is reserved for subsequent archival records, memoirs, and commemorative documents.',
        origin: 'Pending primary source (placeholder)',
      },
      {
        text: 'Each added record must include an archive ID, format description, and sentence-level origin citation.',
        origin: 'Archive editorial policy',
      },
    ],
    relatedSlugKey: 'placeholder-memoirs',
  },
];
