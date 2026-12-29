// Links every person and publication named in a page to its page on this site,
// and adds to each source tag links to the archive records it cites.
import { defineMiddleware } from 'astro:middleware';
import { PEOPLE } from './data/people';
import { PUBLICATIONS } from './data/publications';
import { sourcesIn } from './data/sources';
import { localePath, type Locale } from './i18n/ui';

const TRADITIONAL: Record<string, string> = {
  马: '馬', 东: '東', 兰: '蘭', 叶: '葉', 张: '張', 陈: '陳', 蒋: '蔣', 吴: '吳', 邓: '鄧',
  黄: '黃', 刘: '劉', 陆: '陸', 许: '許', 维: '維', 顺: '順', 华: '華', 罗: '羅', 赵: '趙',
  卢: '盧', 叙: '敘', 伦: '倫', 启: '啟', 伧: '傖', 陈德: '陳德', 鲲: '鯤', 侠: '俠', 广: '廣', 寿: '壽', 学: '學', 训: '訓', 钊: '釗', 独: '獨', 鲍: '鮑', 卫: '衛', 冯: '馮', 钮: '鈕', 铨: '銓', 农: '農', 贺: '賀', 济: '濟', 发: '發', 孙: '孫', 宁: '寧', 飞: '飛', 龙: '龍', 应: '應', 钦: '欽', 继: '繼', 辅: '輔', 毕: '畢', 庶: '庶', 烈: '烈', 钧: '鈞', 郑: '鄭', 异: '異', 体: '體', 诚: '誠', 宝: '寶', 韩: '韓', 驹: '駒', 岳: '嶽', 树: '樹', 庄: '莊', 杨: '楊', 棨: '棨', 葛: '葛', 绍: '紹', 静: '靜',
};
const toTraditional = (s: string) => [...s].map((c) => TRADITIONAL[c] ?? c).join('');

const targets = new Map<string, string>();
const add = (name: string, path: string) => {
  targets.set(name, path);
  if (/[\u4e00-\u9fff]/.test(name)) targets.set(toTraditional(name), path);
};
for (const person of PEOPLE) {
  const path = `/people/${person.slug}/`;
  add(person.nameZh, path);
  add(person.nameEn, path);
}
add('陈德征', '/people/chen-dezheng/');
add('H. H. Kung', '/people/kong-xiangxi/');
add('蒋总司令', '/people/chiang-kai-shek/');
for (const [n, s] of [['张人杰', 'zhang-jingjiang'], ['吴敬恒', 'wu-zhihui'], ['李煜瀛', 'li-shizeng']]) add(n, `/people/${s}/`);
add('薛岳', '/people/xue-yue/');
for (const [n, s] of [["夷初", "ma-xulun"], ["马夷初", "ma-xulun"], ["孑民", "cai-yuanpei"], ["静江", "zhang-jingjiang"], ["健生", "bai-chongxi"], ["梦麟", "jiang-menglin"], ["伯诚", "jiang-bocheng"], ["蔼士", "chen-qicai"], ["褚慧僧", "chu-fucheng"], ["沈衡山", "shen-junru"], ["肖铮", "xiao-zheng"], ["姜次烈", "jiang-cilie"], ["蒋中正", "chiang-kai-shek"], ["程振均", "cheng-zhenjun"], ["王小曼", "wang-jiamo"]]) add(n, `/people/${s}/`);
for (const [n, s] of [["楊委員銓", "yang-xingfo"], ["鈕委員永建", "niu-yongjian"], ["孫總理", "sun-yat-sen"], ["孫文", "sun-yat-sen"], ["列甯", "lenin"], ["吳稚暉", "wu-zhihui"], ["黃季寬", "huang-shaohong"]]) add(n, `/people/${s}/`);
add('兰芳', '/people/zhuo-lanfang/');
add('徐重平', '/people/xu-zhongping/');
for (const [n, s] of [['汤剑豪', 'tang-yuanbing'], ['Tang Jianhao', 'tang-yuanbing'], ['赵晋先', 'men-qichong'], ['沈似莲', 'shen-zhitian'], ['李舍珍', 'li-suzhen'], ['Li Shezhen', 'li-suzhen']]) add(n, `/people/${s}/`);
for (const n of ['马秘书处长', '馬秘書處長', '马秘书长', '马处长', '馬處長', '马文车', '馬文車', 'Secretariat Chief Ma', 'Chief Ma', 'Ma Wenche']) add(n, '/people/ma-wenche/');
for (const pub of PUBLICATIONS) {
  for (const alias of pub.aliases) add(alias, `/publications/${pub.slug}/`);
}

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const pattern = new RegExp(
  [...targets.keys()]
    .sort((a, b) => b.length - a.length)
    .map((n) => (/^[\x20-\x7e]+$/.test(n) ? `\\b${escape(n)}\\b` : escape(n)))
    .join('|'),
  'g'
);

// Text inside these elements is left alone (no nested or heading links).
const SKIP = new Set(['a', 'button', 'h1', 'script', 'style', 'option', 'textarea']);

function sourceLinks(citation: string, locale: Locale, pathname: string): string {
  const links = sourcesIn(citation)
    .map((source) => ({ source, href: localePath(locale, `/archive/${source.slug}/`) }))
    .filter(({ href }) => href !== pathname)
    .map(({ source, href }) => `<a class="source-link" href="${href}">${source[locale]} →</a>`);
  return links.length ? `<span class="source-links">${links.join(' ')}</span>` : '';
}

export function linkNames(html: string, locale: Locale, pathname: string): string {
  let inMain = false;
  let skipping = 0;
  let citation: string | null = null; // text of the source tag being read
  return html
    .split(/(<!--[\s\S]*?-->|<(?:"[^"]*"|'[^']*'|[^'">])*>)/)
    .map((part, i) => {
      if (i % 2) {
        const tag = /^<(\/?)([a-zA-Z0-9]+)/.exec(part);
        if (tag) {
          const [, close, name] = tag;
          const el = name.toLowerCase();
          if (el === 'main') inMain = !close;
          else if (SKIP.has(el) && !part.endsWith('/>')) skipping += close ? -1 : 1;
          if (el === 'cite') {
            if (!close) {
              citation = part.includes('origin-tag') ? '' : null;
              // The wrapper lets the page hide the text and keep only a numbered marker.
              if (citation !== null) return part + '<span class="origin-text">';
            }
            else if (citation !== null) {
              const links = skipping > 0 ? '' : sourceLinks(citation, locale, pathname);
              citation = null;
              return `${links}</span>${part}`;
            }
          }
        }
        return part;
      }
      if (citation !== null) citation += part;
      if (!inMain || skipping > 0) return part;
      return part.replace(pattern, (name) => {
        const href = localePath(locale, targets.get(name)!);
        return href === pathname ? name : `<a class="entity-link" href="${href}">${name}</a>`;
      });
    })
    .join('');
}

export const onRequest = defineMiddleware(async (context, next) => {
  const response = await next();
  if (!response.headers.get('content-type')?.includes('text/html')) return response;
  const { pathname } = context.url;
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const locale: Locale = pathname.slice(base.length).startsWith('/en/') ? 'en' : 'zh';
  return new Response(linkNames(await response.text(), locale, pathname), response);
});
