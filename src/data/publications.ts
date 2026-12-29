import type { CitedText } from '../i18n/ui';

export interface Publication {
  slug: string;
  name: { zh: string; en: string };
  aliases: string[];
  records: string[];
  people: string[];
  zh: CitedText[];
  en: CitedText[];
  links: { label: string; labelEn?: string; url: string }[];
}

export const PUBLICATIONS: Publication[] = [
  {
    "slug": "shishi-xinbao",
    "name": {
      "zh": "《时事新报》",
      "en": "Shishi Xinbao (The China Times)"
    },
    "aliases": [
      "时事新报",
      "時事新報",
      "Shishi Xinbao"
    ],
    "records": [
      "1927-04-02-shishi-xinbao-delegation-arrival",
      "1927-04-03-shishi-xinbao-shanghai-trip"
    ],
    "people": [
      "ma-donglin",
      "liang-ziguang",
      "qiu-ying",
      "huang-qun",
      "liang-qichao",
      "zhang-zhuping",
      "kong-xiangxi"
    ],
    "zh": [
      {
        "text": "1927年4月本馆所藏两期刊行时，该报属研究系，社长为黄群。",
        "origin": "研究论文检索摘要（原文未能核读）",
        "originUrl": "https://core.ac.uk/download/648083811.pdf"
      },
      {
        "text": "1915年起黄群受梁启超委托主持该报。",
        "origin": "维基百科《黄群》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E9%BB%84%E7%BE%A4"
      },
      {
        "text": "研究系是由梁启超一派进步党人演变而来的政治派系。",
        "origin": "本馆编者说明"
      },
      {
        "text": "该报1911年5月18日起以《时事新报》为名。",
        "origin": "维基百科《时事新报》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E6%97%B6%E4%BA%8B%E6%96%B0%E6%8A%A5_(%E4%B8%AD%E5%9B%BD)"
      },
      {
        "text": "1927年8月起由张竹平等人接办，另有1928年冬取得产权之说。",
        "origin": "贵州政协网文章检索摘要",
        "originUrl": "https://www.gzszx.gov.cn/wstd/wsmb/35530.shtml"
      },
      {
        "text": "1935年产权转给孔祥熙财团，1949年5月27日停刊。",
        "origin": "维基百科《时事新报》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E6%97%B6%E4%BA%8B%E6%96%B0%E6%8A%A5_(%E4%B8%AD%E5%9B%BD)"
      },
      {"text":"该报前身是1907年12月创刊的《时事报》，1911年与《舆论日报》合并后改用今名。","origin":"维基百科《时事新报》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E6%97%B6%E4%BA%8B%E6%96%B0%E6%8A%A5_(%E4%B8%AD%E5%9B%BD)"},
      {"text":"1918年3月创办的副刊《学灯》是该报影响最深远的副刊之一。","origin":"维基百科《时事新报》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E6%97%B6%E4%BA%8B%E6%96%B0%E6%8A%A5_(%E4%B8%AD%E5%9B%BD)"},
      {"text":"1937年11月该报迁重庆出版，1945年9月在上海复刊。","origin":"维基百科《时事新报》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E6%97%B6%E4%BA%8B%E6%96%B0%E6%8A%A5_(%E4%B8%AD%E5%9B%BD)"}
    ],
    "en": [
      {
        "text": "When the April 1927 issues in this archive appeared, the paper belonged to the Research Clique, with Huang Qun as president.",
        "origin": "Search summary of a research paper (full text not checked)",
        "originUrl": "https://core.ac.uk/download/648083811.pdf"
      },
      {
        "text": "From 1915 Huang Qun ran the paper at Liang Qichao’s request.",
        "origin": "Chinese Wikipedia article on Huang Qun",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E9%BB%84%E7%BE%A4"
      },
      {
        "text": "The Research Clique was the political group descended from Liang Qichao’s Progressive Party.",
        "origin": "Archive editorial note"
      },
      {
        "text": "The paper took the name Shishi Xinbao on May 18, 1911.",
        "origin": "Chinese Wikipedia, “Shishi Xinbao”",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E6%97%B6%E4%BA%8B%E6%96%B0%E6%8A%A5_(%E4%B8%AD%E5%9B%BD)"
      },
      {
        "text": "Zhang Zhuping and partners took it over from August 1927; another account dates their ownership to winter 1928.",
        "origin": "Search summary of a Guizhou CPPCC article",
        "originUrl": "https://www.gzszx.gov.cn/wstd/wsmb/35530.shtml"
      },
      {
        "text": "It passed to H. H. Kung’s group in 1935 and closed on May 27, 1949.",
        "origin": "Chinese Wikipedia, “Shishi Xinbao”",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E6%97%B6%E4%BA%8B%E6%96%B0%E6%8A%A5_(%E4%B8%AD%E5%9B%BD)"
      },
      {"text":"It grew out of the Shishi Bao, founded in December 1907, which merged with the Yulun Ribao in 1911 under the new name.","origin":"Chinese Wikipedia, “Shishi Xinbao”","originUrl":"https://zh.wikipedia.org/zh-hans/%E6%97%B6%E4%BA%8B%E6%96%B0%E6%8A%A5_(%E4%B8%AD%E5%9B%BD)"},
      {"text":"Its supplement Xuedeng (Lamp of Learning), begun in March 1918, was among its most influential.","origin":"Chinese Wikipedia, “Shishi Xinbao”","originUrl":"https://zh.wikipedia.org/zh-hans/%E6%97%B6%E4%BA%8B%E6%96%B0%E6%8A%A5_(%E4%B8%AD%E5%9B%BD)"},
      {"text":"It moved to Chongqing in November 1937 and resumed in Shanghai in September 1945.","origin":"Chinese Wikipedia, “Shishi Xinbao”","originUrl":"https://zh.wikipedia.org/zh-hans/%E6%97%B6%E4%BA%8B%E6%96%B0%E6%8A%A5_(%E4%B8%AD%E5%9B%BD)"}
    ],
    "links": [
      {
        "label": "维基百科《时事新报》",
        "url": "https://zh.wikipedia.org/zh-hans/%E6%97%B6%E4%BA%8B%E6%96%B0%E6%8A%A5_(%E4%B8%AD%E5%9B%BD)"
      },
      {
        "label": "贵州政协网《张竹平首创报业托拉斯》",
        "url": "https://www.gzszx.gov.cn/wstd/wsmb/35530.shtml"
      },
      {
        "label": "研究论文 PDF",
        "url": "https://core.ac.uk/download/648083811.pdf"
      }
    ]
  },
  {
    "slug": "minguo-ribao",
    "name": {
      "zh": "《民国日报》（上海）",
      "en": "Minguo Ribao (Republican Daily News, Shanghai)"
    },
    "aliases": [
      "民国日报",
      "民國日報",
      "Minguo Ribao"
    ],
    "records": [
      "1928-01-28-minguo-ribao-arrest-report"
    ],
    "people": [
      "ma-donglin",
      "zhang-lie",
      "chen-qimei",
      "ye-chucang",
      "shao-lizi",
      "chen-dezheng"
    ],
    "zh": [
      {
        "text": "该报1916年1月由陈其美等创办于上海，叶楚伧、邵力子主持，后为国民党党报。",
        "origin": "维基百科《民国日报》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E6%B0%91%E5%9B%BD%E6%97%A5%E6%8A%A5"
      },
      {
        "text": "1927年3月复刊后，国民党上海特别市党部和东路军指挥部宣布其为机关报。",
        "origin": "维基百科《民国日报》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E6%B0%91%E5%9B%BD%E6%97%A5%E6%8A%A5"
      },
      {
        "text": "四一二之后由陈德徵任总主笔，实际负总责。",
        "origin": "维基百科《民国日报》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E6%B0%91%E5%9B%BD%E6%97%A5%E6%8A%A5"
      },
      {
        "text": "因此本馆所藏1928年1月28日的报道代表当权一方的立场。",
        "origin": "本馆编者说明"
      },
      {"text":"其副刊《觉悟》1919年6月创刊，由邵力子主编，是新文化运动四大副刊之一。","origin":"维基百科《民国日报》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E6%B0%91%E5%9B%BD%E6%97%A5%E6%8A%A5"},
      {"text":"1932年1月该报因日方抗议被上海公共租界当局查封，1947年1月31日最终停刊。","origin":"维基百科《民国日报》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E6%B0%91%E5%9B%BD%E6%97%A5%E6%8A%A5"}
    ],
    "en": [
      {
        "text": "Founded in Shanghai in January 1916 by Chen Qimei and others and run by Ye Chucang and Shao Lizi, it became a Kuomintang party paper.",
        "origin": "Chinese Wikipedia, “Minguo Ribao”",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E6%B0%91%E5%9B%BD%E6%97%A5%E6%8A%A5"
      },
      {
        "text": "On resuming in March 1927 it was declared the organ of the Kuomintang’s Shanghai headquarters and the Eastern Route Army command.",
        "origin": "Chinese Wikipedia, “Minguo Ribao”",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E6%B0%91%E5%9B%BD%E6%97%A5%E6%8A%A5"
      },
      {
        "text": "After the April 1927 purge Chen Dezheng ran it as chief editor.",
        "origin": "Chinese Wikipedia, “Minguo Ribao”",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E6%B0%91%E5%9B%BD%E6%97%A5%E6%8A%A5"
      },
      {
        "text": "Its report of January 28, 1928 therefore states the authorities’ position.",
        "origin": "Archive editorial note"
      },
      {"text":"Its supplement Juewu (Awakening), launched in June 1919 under Shao Lizi, was one of the four great supplements of the New Culture Movement.","origin":"Chinese Wikipedia, “Minguo Ribao”","originUrl":"https://zh.wikipedia.org/zh-hans/%E6%B0%91%E5%9B%BD%E6%97%A5%E6%8A%A5"},
      {"text":"The International Settlement authorities closed it in January 1932 after a Japanese protest, and it ceased for good on January 31, 1947.","origin":"Chinese Wikipedia, “Minguo Ribao”","originUrl":"https://zh.wikipedia.org/zh-hans/%E6%B0%91%E5%9B%BD%E6%97%A5%E6%8A%A5"}
    ],
    "links": [
      {
        "label": "维基百科《民国日报》",
        "url": "https://zh.wikipedia.org/zh-hans/%E6%B0%91%E5%9B%BD%E6%97%A5%E6%8A%A5"
      }
    ]
  },
  {
    "slug": "huabei-ribao",
    "name": {
      "zh": "《华北日报》（北平）",
      "en": "Huabei Ribao (North China Daily, Beiping)"
    },
    "aliases": [
      "华北日报",
      "華北日報",
      "Huabei Ribao"
    ],
    "records": [
      "1929-04-12-huabei-ribao-qingdang-list"
    ],
    "people": [
      "ma-donglin",
      "li-shizeng"
    ],
    "zh": [
      {
        "text": "该报1929年元旦在北平创刊，是国民党中央宣传部直属党报。",
        "origin": "维基百科《华北日报》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E5%8D%8E%E5%8C%97%E6%97%A5%E6%8A%A5"
      },
      {
        "text": "创刊时社长为李石曾。",
        "origin": "维基百科《华北日报》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E5%8D%8E%E5%8C%97%E6%97%A5%E6%8A%A5"
      },
      {
        "text": "李石曾也是该版重刊的1927年通电的八位署名监察委员之一。",
        "origin": "本馆 MDL-DOC-002 原件"
      },
      {
        "text": "1949年2月1日停刊。",
        "origin": "维基百科《华北日报》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E5%8D%8E%E5%8C%97%E6%97%A5%E6%8A%A5"
      },
      {"text":"1930年中原大战期间该报一度被阎锡山派军队查封；1945年10月复刊。","origin":"维基百科《华北日报》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E5%8D%8E%E5%8C%97%E6%97%A5%E6%8A%A5"},
      {"text":"1949年2月报社被接管，改出《人民日报》北平版。","origin":"维基百科《华北日报》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E5%8D%8E%E5%8C%97%E6%97%A5%E6%8A%A5"}
    ],
    "en": [
      {
        "text": "Founded in Beiping on New Year’s Day 1929, it was run directly by the Kuomintang’s Central Propaganda Department.",
        "origin": "Chinese Wikipedia, “Huabei Ribao”",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E5%8D%8E%E5%8C%97%E6%97%A5%E6%8A%A5"
      },
      {
        "text": "Li Shizeng was its president at the founding.",
        "origin": "Chinese Wikipedia, “Huabei Ribao”",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E5%8D%8E%E5%8C%97%E6%97%A5%E6%8A%A5"
      },
      {
        "text": "Li Shizeng was also one of the eight signatories of the 1927 telegram reprinted on that page.",
        "origin": "Archive record MDL-DOC-002"
      },
      {
        "text": "It closed on February 1, 1949.",
        "origin": "Chinese Wikipedia, “Huabei Ribao”",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E5%8D%8E%E5%8C%97%E6%97%A5%E6%8A%A5"
      },
      {"text":"Troops sent by Yan Xishan shut it for a time during the Central Plains War of 1930; it resumed after the Japanese war in October 1945.","origin":"Chinese Wikipedia, “Huabei Ribao”","originUrl":"https://zh.wikipedia.org/zh-hans/%E5%8D%8E%E5%8C%97%E6%97%A5%E6%8A%A5"},
      {"text":"In February 1949 its offices were taken over to publish the Beiping edition of the People’s Daily.","origin":"Chinese Wikipedia, “Huabei Ribao”","originUrl":"https://zh.wikipedia.org/zh-hans/%E5%8D%8E%E5%8C%97%E6%97%A5%E6%8A%A5"}
    ],
    "links": [
      {
        "label": "维基百科《华北日报》",
        "url": "https://zh.wikipedia.org/zh-hans/%E5%8D%8E%E5%8C%97%E6%97%A5%E6%8A%A5"
      }
    ]
  },
  {
    "slug": "wo-men-de-si-zhe",
    "name": {
      "zh": "〈我们的死者〉所在刊物",
      "en": "The publication carrying “Our Dead”"
    },
    "aliases": [
      "我们的死者",
      "我們的死者"
    ],
    "records": [
      "1928-02-25-lanfang-mourning-ma-donglin"
    ],
    "people": [
      "ma-donglin",
      "zhuo-lanfang"
    ],
    "zh": [
      {
        "text": "刊名尚未查明，因此不能确定出版者。",
        "origin": "本馆原件照片"
      },
      {
        "text": "文章称“本党浙江省委”，据此推断出自中国共产党一方的出版物。",
        "origin": "本馆据正文推断"
      },
      {
        "text": "中共中央刊物《布尔塞维克》设有同名栏目，但无证据表明本页出自该刊。",
        "origin": "人民网《〈布尔塞维克〉编辑部故事》检索摘要",
        "originUrl": "http://dangshi.people.com.cn/n1/2018/0608/c85037-30045805.html"
      }
    ],
    "en": [
      {
        "text": "The publication has not been identified, so its publisher cannot be stated.",
        "origin": "Archive source photograph"
      },
      {
        "text": "The essay speaks of “our Party’s Zhejiang Provincial Committee,” from which the archive infers a Communist Party publication.",
        "origin": "Archive inference from the text"
      },
      {
        "text": "The Communist journal Bolshevik ran a column of the same name, but nothing shows these pages come from it.",
        "origin": "Search summary of a People’s Daily Online article",
        "originUrl": "http://dangshi.people.com.cn/n1/2018/0608/c85037-30045805.html"
      }
    ],
    "links": [
      {
        "label": "搜狐“青年话党史”（作者佐证）",
        "url": "https://www.sohu.com/a/476615203_121123831"
      },
      {
        "label": "人民网《〈布尔塞维克〉编辑部故事》",
        "url": "http://dangshi.people.com.cn/n1/2018/0608/c85037-30045805.html"
      }
    ]
  },
  {
    "slug": "shenghuo-bookstore",
    "name": {
      "zh": "生活书店与《我在六十岁以前》",
      "en": "Shenghuo Bookstore and Ma Xulun’s memoir"
    },
    "aliases": [
      "生活书店",
      "生活書店",
      "Shenghuo Bookstore"
    ],
    "records": [],
    "people": [
      "ma-xulun"
    ],
    "zh": [
      {
        "text": "马叙伦回忆录《我在六十岁以前》1947年7月由上海生活书店初版。",
        "origin": "百度百科检索摘要；扫描本〈校后记〉"
      },
      {
        "text": "生活书店是受中国共产党领导和影响的进步出版机构。",
        "origin": "民进网《生活书店是怎样接受党的南方局领导的》",
        "originUrl": "https://www.mj.org.cn/mjzt/jnxbxdc100year/xbxzs_1/200504/t20050411_24224.htm"
      },
      {
        "text": "该书是事隔二十年的个人回忆，作者出版时已站在反对国民党政府的一方。",
        "origin": "本馆编者说明"
      },
      {"text":"生活书店1932年7月由邹韬奋在上海创办，1948年10月与另两家出版机构合并为生活·读书·新知三联书店。","origin":"维基百科《生活书店》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E7%94%9F%E6%B4%BB%E4%B9%A6%E5%BA%97"}
    ],
    "en": [
      {
        "text": "Ma Xulun’s memoir was first published by Shenghuo Bookstore in Shanghai in July 1947.",
        "origin": "Search summary of Baidu Baike; afterword in the scanned copy"
      },
      {
        "text": "Shenghuo Bookstore was a progressive press led and influenced by the Chinese Communist Party.",
        "origin": "China Association for Promoting Democracy website article",
        "originUrl": "https://www.mj.org.cn/mjzt/jnxbxdc100year/xbxzs_1/200504/t20050411_24224.htm"
      },
      {
        "text": "The book is a recollection written twenty years later by an author who by then opposed the Kuomintang government.",
        "origin": "Archive editorial note"
      },
      {"text":"Zou Taofen founded the bookstore in Shanghai in July 1932; in October 1948 it merged with two other publishers into the SDX Joint Publishing Company.","origin":"Chinese Wikipedia, “Shenghuo Bookstore”","originUrl":"https://zh.wikipedia.org/zh-hans/%E7%94%9F%E6%B4%BB%E4%B9%A6%E5%BA%97"}
    ],
    "links": [
      {
        "label": "澎湃《生活书店与民进的渊源》",
        "url": "https://m.thepaper.cn/baijiahao_15675755"
      },
      {
        "label": "民进网《生活书店是怎样接受党的南方局领导的》",
        "url": "https://www.mj.org.cn/mjzt/jnxbxdc100year/xbxzs_1/200504/t20050411_24224.htm"
      },
      {"label":"维基百科《生活书店》","labelEn":"Chinese Wikipedia, “Shenghuo Bookstore”","url":"https://zh.wikipedia.org/zh-hans/%E7%94%9F%E6%B4%BB%E4%B9%A6%E5%BA%97"}
    ]
  },
  {
    "slug": "cong-rong-gong-dao-qing-dang",
    "name": {
      "zh": "《从容共到清党》",
      "en": "From Admitting the Communists to the Party Purge"
    },
    "aliases": [
      "从容共到清党",
      "從容共到清黨",
      "From Admitting the Communists to the Party Purge"
    ],
    "records": [
      "li-yunhan-qingdang-hangzhou"
    ],
    "people": [
      "li-yunhan"
    ],
    "zh": [
      {
        "text": "李云汉著，是记述国民党容共至清党经过的后人研究著作。",
        "origin": "本馆编者说明"
      },
      {
        "text": "本书叙述立场在清党一方，本馆作为二手文献使用。",
        "origin": "本馆编者说明"
      },
      {
        "text": "本馆所用为简体转排电子书；初版年份与出版者尚未核实。",
        "origin": "本馆编者说明"
      },
      {"text":"本书1966年5月由台北中国学术著作奖助委员会出版，分上下两册，列入该会丛书。","origin":"CiNii Books书目（日本国立情报学研究所）","originUrl":"https://ci.nii.ac.jp/ncid/BA57936217?l=en"}
    ],
    "en": [
      {
        "text": "A later study by Li Yunhan of the Kuomintang’s course from admitting Communists to purging them.",
        "origin": "Archive editorial note"
      },
      {
        "text": "It is written from the side of the purge, and the archive uses it as a secondary source.",
        "origin": "Archive editorial note"
      },
      {
        "text": "The archive uses a simplified-character e-book; the first edition’s year and publisher are not yet verified.",
        "origin": "Archive editorial note"
      },
      {"text":"It was published in two volumes in Taipei in May 1966 by the China Committee for Publication Aid and Prize Awards, in the committee’s own series.","origin":"CiNii Books record (National Institute of Informatics, Japan)","originUrl":"https://ci.nii.ac.jp/ncid/BA57936217?l=en"}
    ],
    "links": [
      {"label":"CiNii Books书目","labelEn":"CiNii Books record","url":"https://ci.nii.ac.jp/ncid/BA57936217?l=en"}
    ]
  },
  {
    "slug": "geming-wenxian",
    "name": {
      "zh": "《革命文献》",
      "en": "Geming Wenxian (Documents of the Revolution)"
    },
    "aliases": [
      "革命文献",
      "革命文獻",
      "Geming Wenxian"
    ],
    "records": [
      "li-yunhan-qingdang-hangzhou"
    ],
    "people": [],
    "zh": [
      {
        "text": "李云汉书中注明，国民政府秘字第一号命令出自《革命文献》第十六辑总第2825页，全部通缉名单见第2826页。",
        "origin": "李云汉《从容共到清党》第十章注（电子书）"
      },
      {
        "text": "本馆尚未见到该书原文，其编者与出版者亦未核实。",
        "origin": "本馆编者说明"
      },
      {"text":"该丛书由罗家伦主编、中国国民党中央委员会党史史料编纂委员会编，在台北出版。","origin":"CiNii Books书目（日本国立情报学研究所）","originUrl":"https://ci.nii.ac.jp/ncid/BN04172659"},
      {"text":"中山学术资料库著录第十六至十八辑合订本，出版年为1965年。","origin":"中山学术资料库书目","originUrl":"https://sunology.yatsen.gov.tw/detail/cf6dec1e58e966276c9f6b48054610f1/"}
    ],
    "en": [
      {
        "text": "Li Yunhan cites Geming Wenxian, vol. 16, p. 2825 for the National Government’s Secret Order No. 1, with the full wanted list on p. 2826.",
        "origin": "Li Yunhan, ch. 10 note (e-book)"
      },
      {
        "text": "The archive has not seen the volume itself; its editor and publisher are also unverified.",
        "origin": "Archive editorial note"
      },
      {"text":"The series was edited by Luo Jialun and compiled in Taipei by the Kuomintang Central Committee’s commission on party history.","origin":"CiNii Books record (National Institute of Informatics, Japan)","originUrl":"https://ci.nii.ac.jp/ncid/BN04172659"},
      {"text":"The Sun Yat-sen studies database lists a combined volume of vols. 16–18 dated 1965.","origin":"Sun Yat-sen Academic Database record","originUrl":"https://sunology.yatsen.gov.tw/detail/cf6dec1e58e966276c9f6b48054610f1/"}
    ],
    "links": [
      {"label":"CiNii Books书目","labelEn":"CiNii Books record","url":"https://ci.nii.ac.jp/ncid/BN04172659"},
      {"label":"中山学术资料库","labelEn":"Sun Yat-sen Academic Database","url":"https://sunology.yatsen.gov.tw/detail/cf6dec1e58e966276c9f6b48054610f1/"}
    ]
  },
  {
    "slug": "shao-yuanchong-riji",
    "name": {
      "zh": "《邵元冲日记》",
      "en": "Shao Yuanchong Diary"
    },
    "aliases": [
      "邵元冲日记",
      "邵元冲日記",
      "Shao Yuanchong Diary",
      "上海人民出版社",
      "Shanghai People’s Publishing House"
    ],
    "records": [
      "shao-yuanchong-diary-hangzhou-1927"
    ],
    "people": [
      "shao-yuanchong",
      "wang-yangqing",
      "xu-yinghu"
    ],
    "zh": [
      {
        "text": "本书收1924年至1936年日记，王仰清、许映湖标注，上海人民出版社1990年出版，版权页注“内部发行”。",
        "origin": "本书版权页与标注说明"
      },
      {
        "text": "标注者称作者政治立场“是反动的”，但为保存原貌，涉及政治的内容全文照录。",
        "origin": "本书标注说明"
      },
      {
        "text": "上海人民出版社成立于1951年，前身华东人民出版社隶属中共中央华东局宣传部，现为上海世纪出版集团成员单位。",
        "origin": "维基百科《上海人民出版社》条目",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E4%B8%8A%E6%B5%B7%E4%BA%BA%E6%B0%91%E5%87%BA%E7%89%88%E7%A4%BE"
      },
      {"text":"1990年版全书约1446页。","origin":"Google图书书目","originUrl":"https://books.google.com/books/about/%E9%82%B5%E5%85%83%E5%86%B2%E6%97%A5%E8%A8%98.html?id=CX-wAAAAIAAJ"}
    ],
    "en": [
      {
        "text": "The diary for 1924–1936, annotated by Wang Yangqing and Xu Yinghu, was published by Shanghai People’s Publishing House in 1990, marked for internal circulation.",
        "origin": "Copyright page and preface of the book"
      },
      {
        "text": "The annotators call the author’s politics reactionary but say they reproduce the political content in full.",
        "origin": "Annotators’ preface"
      },
      {
        "text": "The publisher was founded in 1951; its predecessor belonged to the propaganda department of the CCP East China Bureau, and it is now part of Shanghai Century Publishing Group.",
        "origin": "Chinese Wikipedia article on the publisher",
        "originUrl": "https://zh.wikipedia.org/zh-hans/%E4%B8%8A%E6%B5%B7%E4%BA%BA%E6%B0%91%E5%87%BA%E7%89%88%E7%A4%BE"
      },
      {"text":"The 1990 edition runs to 1,446 pages.","origin":"Google Books record","originUrl":"https://books.google.com/books/about/%E9%82%B5%E5%85%83%E5%86%B2%E6%97%A5%E8%A8%98.html?id=CX-wAAAAIAAJ"}
    ],
    "links": [
      {
        "label": "维基百科：上海人民出版社",
        "url": "https://zh.wikipedia.org/zh-hans/%E4%B8%8A%E6%B5%B7%E4%BA%BA%E6%B0%91%E5%87%BA%E7%89%88%E7%A4%BE"
      },
      {"label":"Google图书书目","labelEn":"Google Books record","url":"https://books.google.com/books/about/%E9%82%B5%E5%85%83%E5%86%B2%E6%97%A5%E8%A8%98.html?id=CX-wAAAAIAAJ"}
    ]
  },
  {
    "slug": "hangzhou-minguo-ribao",
    "name": {
      "zh": "《民国日报》（杭州）",
      "en": "Minguo Ribao (Republican Daily News, Hangzhou)"
    },
    "aliases": [
      "杭州《民国日报》",
      "Hangzhou Minguo Ribao"
    ],
    "records": [
      "shao-yuanchong-diary-hangzhou-1927"
    ],
    "people": [
      "shao-yuanchong",
      "chen-bojun",
      "zheng-binggeng"
    ],
    "zh": [
      {
        "text": "1927年4月22日，浙江省党部宣传部长邵元冲接洽接收该报，派陈伯君为总编辑、郑炳庚为总经理。",
        "origin": "《邵元冲日记》（上海人民出版社1990年版），第318、320页"
      },
      {
        "text": "此报与上海《民国日报》分别立页；本馆尚未核实其创刊与停刊年份。",
        "origin": "本馆编者说明"
      },
      {"text":"该报1927年3月12日由国民党浙江省党部在杭州创办，中共党员宣中华兼任社务委员会主任。","origin":"维基百科《东南日报》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E4%B8%9C%E5%8D%97%E6%97%A5%E6%8A%A5"},
      {"text":"1927年4月“清党”中该报停刊并被强行改组，4月14日在国民党右派控制下复刊。","origin":"维基百科《东南日报》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E4%B8%9C%E5%8D%97%E6%97%A5%E6%8A%A5"},
      {"text":"1934年6月该报更名为《东南日报》。","origin":"维基百科《东南日报》条目","originUrl":"https://zh.wikipedia.org/zh-hans/%E4%B8%9C%E5%8D%97%E6%97%A5%E6%8A%A5"}
    ],
    "en": [
      {
        "text": "On April 22, 1927 Shao Yuanchong, the provincial party’s propaganda head, arranged the takeover of the paper and named Chen Bojun chief editor and Zheng Binggeng general manager.",
        "origin": "Shao Yuanchong Diary (Shanghai People’s Publishing House, 1990), p. 318, 320"
      },
      {
        "text": "It has its own page, separate from the Shanghai paper of the same name; its founding and closing years are not yet verified.",
        "origin": "Archive editorial note"
      },
      {"text":"The Kuomintang’s Zhejiang provincial headquarters founded it in Hangzhou on March 12, 1927, with Communist Xuan Zhonghua chairing its management committee.","origin":"Chinese Wikipedia, “Dongnan Ribao”","originUrl":"https://zh.wikipedia.org/zh-hans/%E4%B8%9C%E5%8D%97%E6%97%A5%E6%8A%A5"},
      {"text":"During the April 1927 purge it was suspended and forcibly reorganized, resuming on April 14 under the Kuomintang right.","origin":"Chinese Wikipedia, “Dongnan Ribao”","originUrl":"https://zh.wikipedia.org/zh-hans/%E4%B8%9C%E5%8D%97%E6%97%A5%E6%8A%A5"},
      {"text":"In June 1934 it was renamed Dongnan Ribao (Southeast Daily).","origin":"Chinese Wikipedia, “Dongnan Ribao”","originUrl":"https://zh.wikipedia.org/zh-hans/%E4%B8%9C%E5%8D%97%E6%97%A5%E6%8A%A5"}
    ],
    "links": [
      {"label":"维基百科《东南日报》","labelEn":"Chinese Wikipedia, “Dongnan Ribao”","url":"https://zh.wikipedia.org/zh-hans/%E4%B8%9C%E5%8D%97%E6%97%A5%E6%8A%A5"}
    ]
  },
  {
    "slug": "wu-zhihui-fangong-wenhui",
    "name": {
      "zh": "《吴稚晖反共文汇》",
      "en": "Wu Zhihui fangong wenhui (Collected Anti-Communist Writings of Wu Zhihui)"
    },
    "aliases": [
      "吴稚晖反共文汇",
      "吳稚暉反共文匯",
      "待旦书社",
      "Wu Zhihui fangong wenhui"
    ],
    "records": [
      "wu-zhihui-1927-petition"
    ],
    "people": [
      "wu-zhihui",
      "wang-jingwei",
      "chen-duxiu"
    ],
    "zh": [
      {
        "text": "本书汇集吴稚晖1927年前后的反共文章，目录首篇为〈呈国民党监察委员会文〉。",
        "origin": "本书目次"
      },
      {
        "text": "封面题“待旦书社印行”；本馆所见版本无版权页，出版年份、主持者均未核实。",
        "origin": "本馆编者说明"
      }
    ],
    "en": [
      {
        "text": "The book collects Wu Zhihui’s anti-Communist writings of around 1927; the petition opens its contents.",
        "origin": "Table of contents of the book"
      },
      {
        "text": "The title page names the Daidan Book Society; the copy seen has no copyright page, and the year and who ran the publisher are unverified.",
        "origin": "Archive editorial note"
      }
    ],
    "links": []
  },
  {
    "slug": "buersaiweike",
    "name": {
      "zh": "《布尔塞维克》",
      "en": "Bolshevik"
    },
    "aliases": [
      "《布尔塞维克》",
      "《布尔什维克》"
    ],
    "records": [
      "huang-renke-lujun-jianyu",
      "family-memory-ma-ping"
    ],
    "people": [
      "ma-donglin",
      "ma-ping"
    ],
    "zh": [
      {
        "text": "中共中央机关刊物，1927年10月创刊，设有“我们的死者”专栏。",
        "origin": "人民网〈《布尔塞维克》编辑部故事〉（搜索摘要）",
        "originUrl": "http://dangshi.people.com.cn/n1/2018/0608/c85037-30045805.html"
      },
      {"text":"首任主编瞿秋白；刊物在上海秘密发行，1932年7月停刊，共出5卷52期。","origin":"人民网党史频道《〈布尔塞维克〉编辑部故事》","originUrl":"http://dangshi.people.com.cn/n1/2018/0608/c85037-30045805.html"},
      {"text":"为躲避查禁，1929年起改用《中央半月刊》《虹》等伪装刊头。","origin":"人民网党史频道《〈布尔塞维克〉编辑部故事》","originUrl":"http://dangshi.people.com.cn/n1/2018/0608/c85037-30045805.html"}
    ],
    "en": [
      {
        "text": "CCP Central Committee journal founded in October 1927, with a column titled “Our Dead.”",
        "origin": "People’s Daily Online on the Bolshevik editorial office (search summary)",
        "originUrl": "http://dangshi.people.com.cn/n1/2018/0608/c85037-30045805.html"
      },
      {"text":"Qu Qiubai was its first chief editor; published secretly in Shanghai, it ran to 52 issues in five volumes and ended in July 1932.","origin":"People’s Daily Online, party history channel, “The Story of the Bolshevik Editorial Office”","originUrl":"http://dangshi.people.com.cn/n1/2018/0608/c85037-30045805.html"},
      {"text":"To evade censors it appeared from 1929 under disguised titles such as Central Fortnightly and Rainbow.","origin":"People’s Daily Online, party history channel, “The Story of the Bolshevik Editorial Office”","originUrl":"http://dangshi.people.com.cn/n1/2018/0608/c85037-30045805.html"}
    ],
    "links": [
      {
        "label": "人民网",
        "url": "http://dangshi.people.com.cn/n1/2018/0608/c85037-30045805.html"
      }
    ]
  },
  {
    "slug": "hongqi-zhoukan",
    "name": {
      "zh": "《红旗》周刊",
      "en": "Hongqi (Red Flag) weekly"
    },
    "aliases": [
      "《红旗》"
    ],
    "records": [
      "family-memory-ma-ping"
    ],
    "people": [
      "ma-donglin",
      "ma-ping"
    ],
    "zh": [
      {
        "text": "中共中央在上海出版的周刊，1928年11月创刊，晚于1928年2月的马东林悼文。",
        "origin": "本馆编者说明（通行史料记载，本馆尚未核对原刊）"
      },
      {"text":"《红旗》1928年11月20日创刊，由中共中央宣传部负责，第24期起由周刊改为三日刊。","origin":"中国共产党新闻网《早期中共中央机关报刊回眸》","originUrl":"http://cpc.people.com.cn/n1/2023/1116/c443712-40119289.html"},
      {"text":"1930年8月2日出至第126期，8月15日与《上海报》合并为《红旗日报》。","origin":"中国共产党新闻网《早期中共中央机关报刊回眸》","originUrl":"http://cpc.people.com.cn/n1/2023/1116/c443712-40119289.html"}
    ],
    "en": [
      {
        "text": "CCP weekly published in Shanghai from November 1928, after the February 1928 essay on Ma Donglin.",
        "origin": "Archive editorial note (standard accounts; originals not checked)"
      },
      {"text":"Launched on November 20, 1928 under the Central Propaganda Department, it changed from a weekly to an every-three-days paper with issue 24.","origin":"CPC News (People’s Daily Online), review of early Central Committee periodicals","originUrl":"http://cpc.people.com.cn/n1/2023/1116/c443712-40119289.html"},
      {"text":"After issue 126 on August 2, 1930, it merged with the Shanghai Bao on August 15 to form the Red Flag Daily.","origin":"CPC News (People’s Daily Online), review of early Central Committee periodicals","originUrl":"http://cpc.people.com.cn/n1/2023/1116/c443712-40119289.html"}
    ],
    "links": [
      {"label":"中国共产党新闻网","labelEn":"CPC News","url":"http://cpc.people.com.cn/n1/2023/1116/c443712-40119289.html"}
    ]
  },
  {
    "slug": "xin-qingnian",
    "name": {
      "zh": "《新青年》",
      "en": "New Youth"
    },
    "aliases": [
      "《新青年》"
    ],
    "records": [
      "family-memory-ma-ping"
    ],
    "people": [
      "ma-donglin",
      "ma-ping"
    ],
    "zh": [
      {
        "text": "1915年9月陈独秀在上海创办，后成为中国共产党机关刊物。",
        "origin": "维基百科《新青年》条目",
        "originUrl": "https://zh.wikipedia.org/wiki/%E6%96%B0%E9%9D%92%E5%B9%B4"
      },
      {"text":"创刊时名《青年杂志》，由上海群益书社出版，1916年改名《新青年》。","origin":"维基百科《新青年》条目","originUrl":"https://zh.wikipedia.org/wiki/%E6%96%B0%E9%9D%92%E5%B9%B4"},
      {"text":"1926年7月终刊，共出9卷54号。","origin":"维基百科《新青年》条目","originUrl":"https://zh.wikipedia.org/wiki/%E6%96%B0%E9%9D%92%E5%B9%B4"}
    ],
    "en": [
      {
        "text": "Founded by Chen Duxiu in Shanghai in September 1915; later an organ of the Communist Party.",
        "origin": "Chinese Wikipedia",
        "originUrl": "https://zh.wikipedia.org/wiki/%E6%96%B0%E9%9D%92%E5%B9%B4"
      },
      {"text":"It began as Qingnian Zazhi (Youth Magazine), published by the Qunyi Book Company of Shanghai, and was renamed in 1916.","origin":"Chinese Wikipedia, “New Youth”","originUrl":"https://zh.wikipedia.org/wiki/%E6%96%B0%E9%9D%92%E5%B9%B4"},
      {"text":"It ended in July 1926 after 54 issues in nine volumes.","origin":"Chinese Wikipedia, “New Youth”","originUrl":"https://zh.wikipedia.org/wiki/%E6%96%B0%E9%9D%92%E5%B9%B4"}
    ],
    "links": [
      {
        "label": "维基百科：《新青年》",
        "url": "https://zh.wikipedia.org/wiki/%E6%96%B0%E9%9D%92%E5%B9%B4"
      }
    ]
  },
  {
    "slug": "shibao",
    "name": {
      "zh": "《时报》",
      "en": "Eastern Times (Shibao)"
    },
    "aliases": [
      "《时报》",
      "Shibao"
    ],
    "records": [
      "1928-01-27-shibao-arrest-report",
      "1928-02-10-shibao-execution-report",
      "huang-renke-lujun-jianyu",
      "family-memory-ma-ping"
    ],
    "people": [
      "ma-donglin",
      "zhang-qiuren",
      "ye-tiandi",
      "men-qichong",
      "shen-zhitian",
      "qian-xiqiao",
      "zhang-lie",
      "jin-ran",
      "ma-ping"
    ],
    "zh": [
      {
        "text": "1904年6月12日创刊于上海的中文日报。",
        "origin": "维基百科《时报》条目",
        "originUrl": "https://zh.wikipedia.org/wiki/%E6%97%B6%E6%8A%A5%20%28%E4%B8%8A%E6%B5%B7%29"
      },
      {"text":"该报由狄楚青主持创办，以每日短评“时评”栏著称。","origin":"维基百科《时报》条目","originUrl":"https://zh.wikipedia.org/wiki/%E6%97%B6%E6%8A%A5%20%28%E4%B8%8A%E6%B5%B7%29"},
      {"text":"1939年停刊。","origin":"维基百科《时报》条目","originUrl":"https://zh.wikipedia.org/wiki/%E6%97%B6%E6%8A%A5%20%28%E4%B8%8A%E6%B5%B7%29"}
    ],
    "en": [
      {
        "text": "A Chinese daily founded in Shanghai on June 12, 1904.",
        "origin": "Chinese Wikipedia",
        "originUrl": "https://zh.wikipedia.org/wiki/%E6%97%B6%E6%8A%A5%20%28%E4%B8%8A%E6%B5%B7%29"
      },
      {"text":"Di Chuqing led its founding, and it was known for its short daily commentary column, Shiping.","origin":"Chinese Wikipedia, “Shibao”","originUrl":"https://zh.wikipedia.org/wiki/%E6%97%B6%E6%8A%A5%20%28%E4%B8%8A%E6%B5%B7%29"},
      {"text":"It closed in 1939.","origin":"Chinese Wikipedia, “Shibao”","originUrl":"https://zh.wikipedia.org/wiki/%E6%97%B6%E6%8A%A5%20%28%E4%B8%8A%E6%B5%B7%29"}
    ],
    "links": [
      {
        "label": "维基百科：《时报》",
        "url": "https://zh.wikipedia.org/wiki/%E6%97%B6%E6%8A%A5%20%28%E4%B8%8A%E6%B5%B7%29"
      }
    ]
  },
  {
    "slug": "shenbao",
    "name": {
      "zh": "《申报》",
      "en": "Shenbao (Shun Pao)"
    },
    "aliases": [
      "《申报》",
      "Shenbao"
    ],
    "records": [
      "1928-02-10-shenbao-execution-report"
    ],
    "people": [
      "ma-donglin",
      "zhang-qiuren",
      "ye-tiandi",
      "men-qichong",
      "shen-zhitian",
      "qian-xiqiao"
    ],
    "zh": [
      {"text":"1872年4月30日创刊于上海，原名《申江新报》，创办人为英国商人安纳斯脱·美查。","origin":"维基百科《申报》条目","originUrl":"https://zh.wikipedia.org/wiki/%E7%94%B3%E6%8A%A5"},
      {"text":"1912年转售予史量才等人，1915年起由史量才独资经营。","origin":"维基百科《申报》条目","originUrl":"https://zh.wikipedia.org/wiki/%E7%94%B3%E6%8A%A5"},
      {"text":"1949年5月27日停刊，共出25599号。","origin":"维基百科《申报》条目","originUrl":"https://zh.wikipedia.org/wiki/%E7%94%B3%E6%8A%A5"}
    ],
    "en": [
      {"text":"Founded in Shanghai on April 30, 1872 by the British merchant Ernest Major, originally as Shenjiang Xinbao.","origin":"Chinese Wikipedia, “Shenbao”","originUrl":"https://zh.wikipedia.org/wiki/%E7%94%B3%E6%8A%A5"},
      {"text":"It was sold to Shi Liangcai and partners in 1912, and Shi was sole owner from 1915.","origin":"Chinese Wikipedia, “Shenbao”","originUrl":"https://zh.wikipedia.org/wiki/%E7%94%B3%E6%8A%A5"},
      {"text":"It ceased publication on May 27, 1949, with issue no. 25,599.","origin":"Chinese Wikipedia, “Shenbao”","originUrl":"https://zh.wikipedia.org/wiki/%E7%94%B3%E6%8A%A5"}
    ],
    "links": [
      {
        "label": "维基百科：《申报》",
        "url": "https://zh.wikipedia.org/wiki/%E7%94%B3%E6%8A%A5"
      }
    ]
  },
  {
    "slug": "hangzhou-ribao",
    "name": {
      "zh": "《杭州日报》",
      "en": "Hangzhou Daily"
    },
    "aliases": [
      "《杭州日报》"
    ],
    "records": [
      "family-memory-ma-ping"
    ],
    "people": [
      "ma-donglin",
      "ma-ping"
    ],
    "zh": [
      {
        "text": "1955年11月1日创刊，中共杭州市委机关报。",
        "origin": "维基百科《杭州日报》条目",
        "originUrl": "https://zh.wikipedia.org/wiki/%E6%9D%AD%E5%B7%9E%E6%97%A5%E6%8A%A5"
      },
      {"text":"该报1968年9月一度停刊，同年12月复刊。","origin":"维基百科《杭州日报》条目","originUrl":"https://zh.wikipedia.org/wiki/%E6%9D%AD%E5%B7%9E%E6%97%A5%E6%8A%A5"},
      {"text":"现由杭州日报报业集团主办出版。","origin":"维基百科《杭州日报》条目","originUrl":"https://zh.wikipedia.org/wiki/%E6%9D%AD%E5%B7%9E%E6%97%A5%E6%8A%A5"}
    ],
    "en": [
      {
        "text": "Founded November 1, 1955; organ of the CCP Hangzhou Municipal Committee.",
        "origin": "Chinese Wikipedia",
        "originUrl": "https://zh.wikipedia.org/wiki/%E6%9D%AD%E5%B7%9E%E6%97%A5%E6%8A%A5"
      },
      {"text":"It was suspended in September 1968 and resumed that December.","origin":"Chinese Wikipedia, “Hangzhou Daily”","originUrl":"https://zh.wikipedia.org/wiki/%E6%9D%AD%E5%B7%9E%E6%97%A5%E6%8A%A5"},
      {"text":"It is now published by the Hangzhou Daily Press Group.","origin":"Chinese Wikipedia, “Hangzhou Daily”","originUrl":"https://zh.wikipedia.org/wiki/%E6%9D%AD%E5%B7%9E%E6%97%A5%E6%8A%A5"}
    ],
    "links": [
      {
        "label": "维基百科：《杭州日报》",
        "url": "https://zh.wikipedia.org/wiki/%E6%9D%AD%E5%B7%9E%E6%97%A5%E6%8A%A5"
      }
    ]
  },
  {
    "slug": "qianjiang-wanbao",
    "name": {
      "zh": "《钱江晚报》",
      "en": "Qianjiang Evening News"
    },
    "aliases": [
      "《钱江晚报》"
    ],
    "records": [
      "family-memory-ma-ping"
    ],
    "people": [
      "ma-donglin",
      "ma-ping"
    ],
    "zh": [
      {
        "text": "1987年元旦在杭州创刊，现由浙江日报报业集团主办。",
        "origin": "维基百科《钱江晚报》条目",
        "originUrl": "https://zh.wikipedia.org/wiki/%E9%92%B1%E6%B1%9F%E6%99%9A%E6%8A%A5"
      },
      {"text":"2003年该报由下午出版改为上午出版。","origin":"维基百科《钱江晚报》条目","originUrl":"https://zh.wikipedia.org/wiki/%E9%92%B1%E6%B1%9F%E6%99%9A%E6%8A%A5"}
    ],
    "en": [
      {
        "text": "Founded in Hangzhou on January 1, 1987; run by the Zhejiang Daily Press Group.",
        "origin": "Chinese Wikipedia",
        "originUrl": "https://zh.wikipedia.org/wiki/%E9%92%B1%E6%B1%9F%E6%99%9A%E6%8A%A5"
      },
      {"text":"In 2003 it switched from afternoon to morning publication.","origin":"Chinese Wikipedia, “Qianjiang Evening News”","originUrl":"https://zh.wikipedia.org/wiki/%E9%92%B1%E6%B1%9F%E6%99%9A%E6%8A%A5"}
    ],
    "links": [
      {
        "label": "维基百科：《钱江晚报》",
        "url": "https://zh.wikipedia.org/wiki/%E9%92%B1%E6%B1%9F%E6%99%9A%E6%8A%A5"
      }
    ]
  },
  {
    "slug": "zhejiang-pinglun",
    "name": {
      "zh": "《浙江评论》",
      "en": "Zhejiang Review"
    },
    "aliases": [
      "《浙江评论》"
    ],
    "records": [
      "family-memory-ma-ping"
    ],
    "people": [
      "ma-donglin",
      "ma-ping"
    ],
    "zh": [
      {
        "text": "演讲稿记马东林青年时期阅读的进步刊物之一；本馆尚未查得其创办情况。",
        "origin": "马平《我的爷爷马东林》演讲稿（文末署2026年1月23日）"
      }
    ],
    "en": [
      {
        "text": "Named in the speech among the progressive journals Ma read; the archive has not traced its publication details.",
        "origin": "Ma Ping, “My Grandfather Ma Donglin,” speech text (dated January 23, 2026)"
      }
    ],
    "links": []
  },
  {
    "slug": "lujun-jianyu",
    "name": {
      "zh": "《陆军监狱》",
      "en": "The Army Prison (Lujun Jianyu)"
    },
    "aliases": [
      "《陆军监狱》",
      "The Army Prison"
    ],
    "records": [
      "huang-renke-lujun-jianyu"
    ],
    "people": [
      "ma-donglin",
      "huang-renke",
      "fan-xili",
      "li-suzhen",
      "shao-baokang"
    ],
    "zh": [
      {
        "text": "黄仁柯著，中共中央党校出版社1993年9月第1版，属纪实文学。",
        "origin": "黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学）版权页（MDL-LIT-001）"
      },
      {
        "text": "纪实文学《陆军监狱》记述国民党浙江陆军监狱及其关押的共产党人。",
        "origin": "黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第364–365页（MDL-LIT-001）"
      },
      {"text":"作者黄仁柯1943年生，湖南澧县人，笔名黄河，曾任浙江省作家协会创作联络部门负责人，1994年加入中国作家协会。","origin":"中国作家网会员介绍《黄仁柯》","originUrl":"http://www.chinawriter.com.cn/n1/2016/0627/c404935-28488430.html"}
    ],
    "en": [
      {
        "text": "By Huang Renke; first edition, CCP Central Party School Press, September 1993; catalogued as documentary literature.",
        "origin": "Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, copyright page (MDL-LIT-001)"
      },
      {
        "text": "The documentary-literature book The Army Prison recounts the Kuomintang’s Zhejiang Army Prison and the Communists held there.",
        "origin": "Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, pp. 364–365 (MDL-LIT-001)"
      },
      {"text":"The author, Huang Renke (born 1943 in Li County, Hunan; pen name Huang He), headed a department of the Zhejiang Writers Association and joined the China Writers Association in 1994.","origin":"China Writers Association website, member profile of Huang Renke","originUrl":"http://www.chinawriter.com.cn/n1/2016/0627/c404935-28488430.html"}
    ],
    "links": [
      {"label":"中国作家网《黄仁柯》","labelEn":"China Writers Association profile","url":"http://www.chinawriter.com.cn/n1/2016/0627/c404935-28488430.html"}
    ]
  },
  {
    "slug": "shehui-jinhuashi-lun",
    "name": {
      "zh": "《社会进化史论》",
      "en": "On the History of Social Evolution"
    },
    "aliases": [
      "《社会进化史论》"
    ],
    "records": [
      "huang-renke-lujun-jianyu"
    ],
    "people": [
      "gong-huizhen",
      "dai-xuenan"
    ],
    "zh": [
      {
        "text": "纪实文学《陆军监狱》记龚惠珍因探监时递送此书被捕。",
        "origin": "黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第166页（MDL-LIT-001）"
      }
    ],
    "en": [
      {
        "text": "The documentary-literature book The Army Prison says Gong Huizhen was arrested for passing this book to a prisoner.",
        "origin": "Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 166 (MDL-LIT-001)"
      }
    ],
    "links": []
  },
  {
    "slug": "gao-qingnian-xuesheng-shu",
    "name": {
      "zh": "《告青年学生书》",
      "en": "To Young Students"
    },
    "aliases": [
      "《告青年学生书》"
    ],
    "records": [
      "huang-renke-lujun-jianyu"
    ],
    "people": [
      "qian-yingying",
      "qian-xiqiao"
    ],
    "zh": [
      {
        "text": "纪实文学《陆军监狱》记此为杭州市学联印发的小册子。",
        "origin": "黄仁柯《陆军监狱》（中共中央党校出版社1993年版，纪实文学），第58页（MDL-LIT-001）"
      }
    ],
    "en": [
      {
        "text": "The documentary-literature book The Army Prison calls this a pamphlet issued by the Hangzhou students’ union.",
        "origin": "Huang Renke, The Army Prison (Lujun Jianyu; CCP Central Party School Press, 1993), documentary literature, p. 58 (MDL-LIT-001)"
      }
    ],
    "links": []
  },
];
