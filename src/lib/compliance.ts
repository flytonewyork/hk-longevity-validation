export type ComplianceRule = 'UMAO' | 'MCHK' | 'TDO' | 'SIMPLIFIED_CHINESE';

export interface ComplianceViolation {
  rule: ComplianceRule;
  term: string;
  match: string;
}

export interface ComplianceCheckOptions {
  allowUmaoDisclaimer?: boolean;
  locale?: 'en' | 'zh-HK' | 'both';
}

export interface ComplianceCheckResult {
  ok: boolean;
  violations: ComplianceViolation[];
}

export const UMAO_PROHIBITED_EN = [
  'cancer',
  'carcinoma',
  'tumour',
  'tumor',
  'diabetes',
  'hypertension',
  'high blood pressure',
  'heart disease',
  'cardiovascular disease',
  'coronary',
  'stroke',
  'kidney disease',
  'renal failure',
  'liver disease',
  'cirrhosis',
  'hepatitis',
  'dementia',
  'alzheimer',
  'osteoporosis',
  'arthritis',
  'asthma',
  'tuberculosis',
  'hiv',
  'aids',
  'std',
  'sti',
  'depression',
  'anxiety disorder',
  'infertility',
  'impotence',
  'erectile dysfunction',
  'diagnose',
  'diagnosis',
  'prevent disease',
  'disease prevention',
  'treat',
  'treatment',
  'cure',
  'heal',
  'mitigate',
  'detect cancer',
  'cancer screening',
  'screen for',
  'medical advice',
  'prescribe',
  'clinical diagnosis',
] as const;

export const UMAO_PROHIBITED_ZH = [
  '癌症',
  '腫瘤',
  '惡性腫瘤',
  '糖尿病',
  '高血壓',
  '心臟病',
  '心血管疾病',
  '冠心病',
  '中風',
  '腎病',
  '肝病',
  '肝炎',
  '肝硬化',
  '腦退化',
  '阿茲海默',
  '骨質疏鬆症',
  '關節炎',
  '哮喘',
  '肺結核',
  '愛滋病',
  '性病',
  '抑鬱症',
  '焦慮症',
  '不育',
  '陽痿',
  '病變',
  '慢性病',
  '高膽固醇血症',
  '診斷',
  '確診',
  '預防疾病',
  '預防慢性病',
  '治癒',
  '治療',
  '醫治',
  '根治',
  '緩解病症',
  '抗衰老治療',
  '癌症篩查',
  '疾病篩檢',
  '篩查',
  '篩檢',
  '處方',
  '醫療意見',
] as const;

export const MCHK_PROHIBITED_EN: readonly RegExp[] = [
  /(?<![A-Za-z])Dr\.(?![a-z])/i,
  /\bDoctor\s+[A-Z][a-z]+/,
];

export const MCHK_PROHIBITED_ZH = ['醫生', '醫師', '註冊西醫'] as const;

export const TDO_PROHIBITED_EN: readonly RegExp[] = [
  /\bonly\s+\d+\s+spots?\s+left\b/i,
  /\b\d+\s+spots?\s+remaining\b/i,
  /\blimited\s+spots?\s+left\b/i,
  /\bhurry\b/i,
  /\bact\s+now\b/i,
  /\bends\s+in\s+\d+/i,
  /\bmost\s+popular\b/i,
  /\bguaranteed\s+results\b/i,
  /\b100%\s+effective\b/i,
];

export const TDO_PROHIBITED_ZH: readonly RegExp[] = [
  /僅餘\s*\d+\s*個?名額/,
  /最後\s*\d+\s*個?名額/,
  /名額即將爆滿/,
  /限時搶購/,
  /最多人選擇/,
  /保證見效/,
];

export const SIMPLIFIED_ONLY_CHARS =
  '爱备贝笔毕边宾参仓产长尝车尘衬称诚迟齿冲虫筹处触创辞聪从错达带单胆导灯敌递点电垫东冻动栋断对队吨夺儿飞费纷风凤肤妇复该盖赶个给构顾关观馆广归规国过汉号轰红护华划话怀坏欢环还换挥汇会绘获击机积极际继价驾坚间简见将奖讲酱胶阶节洁结仅进经惊竞旧举剧据觉开恳库夸块宽矿亏扩腊蜡来兰览懒烂劳乐类离礼历丽励联莲连怜练炼恋两疗辽猎临邻龄灵岭领刘龙楼卢陆录驴绿虑伦论罗逻妈马买卖迈满么门梦灭鸣铭谋亩难脑恼拟酿鸟宁农浓诺欧盘庞赔喷鹏骗飘频评凭泼颇扑铺齐启气弃迁签潜钱浅枪墙抢桥侨翘窃亲轻倾请庆穷区趋躯驱权劝确让饶扰热认荣绒锐闰润洒赛伞丧扫涩杀晒伤赏烧绍设摄审渗声胜师狮湿诗时实识驶势释适寿兽书属术树数双谁税顺说丝饲耸讼诵苏诉肃虽随岁损缩锁态谈叹汤涛讨腾体条贴铁听厅头图涂团网伪纬卫谓闻稳问窝乌污无吴务误习袭戏虾狭吓显现宪县献乡响项萧销晓协写泄谢兴悬选学寻讯训迅压亚烟严盐颜验厌艳杨扬阳养痒样尧摇遥药页业医仪遗亿义艺议异译阴银饮隐应营赢拥涌优邮犹诱鱼与语预誉渊员园圆远愿约跃阅运杂灾载赞暂脏责择则泽赠诈债战张涨账赵这针侦诊镇阵争证郑织职执纸质钟终种肿众诸猪筑专转赚装壮状资总纵组钻';

const SIMPLIFIED_CHAR_SET = new Set([...SIMPLIFIED_ONLY_CHARS]);

function escapeRegex(term: string): string {
  return term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function stripUmaoDisclaimer(input: string): string {
  return input.replace(
    /<([a-zA-Z0-9-]+)[^>]*\bdata-disclaimer=["']umao["'][^>]*>[\s\S]*?<\/\1>/gi,
    ' '
  );
}

export function findSimplifiedChineseChars(text: string): string[] {
  const found = new Set<string>();
  for (const ch of text) {
    if (SIMPLIFIED_CHAR_SET.has(ch)) {
      found.add(ch);
    }
  }
  return [...found];
}

export function checkCompliance(
  text: string,
  options: ComplianceCheckOptions = {}
): ComplianceCheckResult {
  const { allowUmaoDisclaimer = false, locale = 'both' } = options;
  const violations: ComplianceViolation[] = [];
  const textForUmao = allowUmaoDisclaimer ? stripUmaoDisclaimer(text) : text;

  const checkEn = locale === 'en' || locale === 'both';
  const checkZh = locale === 'zh-HK' || locale === 'both';

  if (checkEn) {
    for (const term of UMAO_PROHIBITED_EN) {
      const regex = new RegExp(`\\b${escapeRegex(term)}\\b`, 'i');
      const match = textForUmao.match(regex);
      if (match) {
        violations.push({ rule: 'UMAO', term, match: match[0] });
      }
    }

    for (const regex of MCHK_PROHIBITED_EN) {
      const match = text.match(regex);
      if (match) {
        violations.push({ rule: 'MCHK', term: regex.source, match: match[0] });
      }
    }

    for (const regex of TDO_PROHIBITED_EN) {
      const match = text.match(regex);
      if (match) {
        violations.push({ rule: 'TDO', term: regex.source, match: match[0] });
      }
    }
  }

  if (checkZh) {
    for (const term of UMAO_PROHIBITED_ZH) {
      if (textForUmao.includes(term)) {
        violations.push({ rule: 'UMAO', term, match: term });
      }
    }

    for (const term of MCHK_PROHIBITED_ZH) {
      if (text.includes(term)) {
        violations.push({ rule: 'MCHK', term, match: term });
      }
    }

    for (const regex of TDO_PROHIBITED_ZH) {
      const match = text.match(regex);
      if (match) {
        violations.push({ rule: 'TDO', term: regex.source, match: match[0] });
      }
    }

    const simplified = findSimplifiedChineseChars(text);
    for (const ch of simplified) {
      violations.push({ rule: 'SIMPLIFIED_CHINESE', term: ch, match: ch });
    }
  }

  return {
    ok: violations.length === 0,
    violations,
  };
}
