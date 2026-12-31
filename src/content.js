// Words of the hall: relations, tablets, couplets, dates.
export const STORE = 'linton.v1';

export const RELATIONS = [
  { id: 'fu', name: '父親', plaque: '德澤長存', couplet: 1, notice: '嚴制' },
  { id: 'mu', name: '母親', plaque: '永懷慈恩', couplet: 2, notice: '慈制' },
  { id: 'zufu', name: '祖父', plaque: '典範長存', couplet: 4, notice: '' },
  { id: 'zumu', name: '祖母', plaque: '音容宛在', couplet: 4, notice: '' },
  { id: 'waigong', name: '外公', plaque: '典範長存', couplet: 4, notice: '' },
  { id: 'waipo', name: '外婆', plaque: '音容宛在', couplet: 4, notice: '' },
  { id: 'zuxian', name: '歷代祖先', plaque: '慎終追遠', couplet: 3, notice: '' },
  { id: 'you', name: '親友', plaque: '音容宛在', couplet: 5, notice: '' },
  { id: 'mao', name: '毛孩', plaque: '長相憶', couplet: 6, notice: '' },
];

export const PLAQUES = ['音容宛在', '永懷慈恩', '德澤長存', '典範長存', '慎終追遠', '長相憶'];

export const COUPLETS = [
  ['守孝不知紅日落', '思親常望白雲飛'],
  ['椿影已隨雲氣散', '鵑聲猶帶月光寒'],
  ['慈竹當風空有影', '晚萱經雨不留芳'],
  ['祖德流芳思木本', '宗功浩大想水源'],
  ['一生儉樸留典範', '半世勤勞傳嘉風'],
  ['桃花流水杳然去', '朗月清風何處遊'],
  ['來時歡喜滿庭院', '去後相思入夢魂'],
];

export const NOTICES = ['', '嚴制', '慈制', '喪中'];

// 壁上掛的字：詩經．小雅．蓼莪
export const LIAOE = ['父兮生我母兮鞠我', '拊我畜我長我育我', '顧我復我出入腹我', '欲報之德昊天罔極'];

// 一個漢字算一字；毛孩的英文名字整個算一字。
export const units = (s) => String(s).match(/[\x21-\x7e\u00c0-\u024f]+|[^\s]/gu) || [];
// 牌位字數循「生老病死苦」，中行要落在「老」：除以五餘二。
export const isLao = (s) => units(s).length % 5 === 2;

function fit(parts) {
  // parts: [text] is fixed, [text, 1] may be left out, [[a, b], 1] offers alternatives.
  // Keep as many of the honorifics as possible while the count lands on 老.
  let rows = [''];
  for (const [t, opt] of parts) {
    const alts = Array.isArray(t) ? t : [t];
    rows = rows.flatMap((r) => [...alts.map((x) => r + x), ...(opt ? [r] : [])]);
  }
  const n = (s) => units(s).length;
  rows.sort((x, y) => n(y) - n(x));
  return rows.find(isLao) || rows.find((r) => n(r) % 5 === 1) || rows[0];                     // 湊不到「老」就退而求「生」
}

// ---- 姓名：只填一格，在這裡拆成姓與名
const TWO = ['歐陽', '司馬', '上官', '諸葛', '司徒', '東方', '皇甫', '尉遲', '公孫', '慕容', '令狐', '長孫', '宇文', '鍾離', '端木', '夏侯', '范姜', '張簡', '張廖'];
export function splitName(name, rel) {
  const s = String(name).trim(), c = [...s]; if (!s || rel === 'mao' || /[\x21-\x7e\u00b7\u2022\u2027\u30fb\uff0e]/.test(s)) return ['', s];   // 族名、外文名不拆
  const two = c.slice(0, 2).join(''); if (c.length > 2 && TWO.includes(two)) return [two, c.slice(2).join('')];
  if (SURNAMES.includes(c[0]) || rel === 'zuxian' || (c.length === 3 && !'阿小老大'.includes(c[0]))) return [c[0], c.slice(1).join('')];
  return ['', s];
}

export function tabletFor(rel, xing, ming) {
  const X = xing.trim(), M = ming.trim(), tail = [['之', 1], ['靈位']];
  if (rel === 'zuxian') return X ? fit([['堂上', 1], [X], ['姓', 1], ['歷代祖考妣'], ['之', 1], ['神位']]) : '歷代先人之靈位';
  if (!X && !M) return '歷代先人之靈位';
  const he = (pre) => (X ? fit([[pre], [X], ['公'], ['諱', 1], [M], [['府君', '老大人'], 1], ...tail]) : fit([[pre], [M], ['府君', 1], ...tail]));
  const she = (pre) => {
    const m = [...M]; if (!X) return fit([[pre], [M], ['孺人', 1], ...tail]);
    if (m.length === 3 && SURNAMES.includes(m[0])) return fit([[pre], [X], ['媽'], [m[0]], ['氏'], ['諱', 1], [m.slice(1).join('')], [['孺人', '老孺人'], 1], ...tail]);   // 冠夫姓的四字名
    return fit([[pre], [X], ['媽'], ['諱', 1], [M], [['孺人', '老孺人'], 1], ...tail]);
  };
  switch (rel) {
    case 'fu': return he('顯考');
    case 'mu': return she('顯妣');
    case 'zufu': return he('顯祖考');
    case 'zumu': return she('顯祖妣');
    case 'waigong': return he('外祖考');
    case 'waipo': return she('外祖妣');
    case 'mao': return fit([['毛孩', 1], ...(units(M || X).length === 1 && [...(M || X)].length === 1 ? [['小', 1]] : []), [M || X], ...tail]);
    case 'you': return fit([['故友', 1], [X + M], ['君', 1], ...tail]);
    default: return fit([[X + M], ['君', 1], ...tail]);
  }
}

export function gateFor(rel, xing, ming) {
  const X = xing.trim(), M = ming.trim();
  if (rel === 'zuxian' && X) return X + '氏宗祠';
  if (X) return X + '府靈堂';
  if (M && [...M].length <= 3) return (rel === 'mao' && [...M].length === 1 ? '小' : '') + M + '靈堂';
  return '賽博靈堂';
}

export const DEFAULT = {
  rel: '', xing: '', ming: '', tablet: '歷代先人之靈位', born: '', died: '',
  gate: '賽博靈堂', plaque: '音容宛在', up: '守孝不知紅日落', down: '思親常望白雲飛', notice: '', lantern: '奠',
};

// ---- dates
const DIG = '〇一二三四五六七八九';
export const lunarDay = (d) => (d === 10 ? '初十' : d === 20 ? '二十' : d === 30 ? '三十' : '初十廿'[Math.floor(d / 10)] + '一二三四五六七八九'[(d % 10) - 1]);
export function today(now = new Date()) {
  let out = '';
  try {
    const p = Object.fromEntries(new Intl.DateTimeFormat('zh-TW-u-ca-chinese', { year: 'numeric', month: 'long', day: 'numeric' }).formatToParts(now).map((x) => [x.type, x.value]));
    const day = parseInt(String(p.day).replace(/\D/g, ''), 10);
    const mon = String(p.month || '');
    const y = p.yearName || '';
    if (y && day && mon) out = `${y}年${mon}${lunarDay(day)}`;
  } catch { /* the calendar is not available: leave the date out */ }
  return out;
}
export const shichen = (now = new Date()) => '子丑寅卯辰巳午未申酉戌亥'[Math.floor(((now.getHours() + 1) % 24) / 2)] + '時';
export function cn(n) {
  if (n < 10) return DIG[n] === '〇' ? '零' : DIG[n];
  const t = Math.floor(n / 10), o = n % 10;
  return (t > 1 ? DIG[t] : '') + '十' + (o ? DIG[o] : '');
}

export const SURNAMES = '陳林黃張李王吳劉蔡楊許鄭謝洪郭邱曾廖賴徐周葉蘇莊呂江何蕭羅高潘簡朱鍾彭游詹胡施沈余盧梁趙顏柯翁魏孫戴方宋范鄧杜傅侯薛曹溫丁馬蔣唐藍石卓連姚馮康古董田湯姜汪白鄒尤巫黎涂龔嚴韓袁童金錢阮陸倪夏柳邵程任孔史段賀秦毛郝顧龐尹常武于喬萬雷戚包甘紀丘凌池曲桂閻歐鐘辛管祝左盛殷畢葛裴霍鄔褚衛樊聶焦岳齊單舒房駱麥藺冉談粘塗戎俞車';
