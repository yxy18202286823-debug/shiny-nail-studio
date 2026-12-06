/* ===== 闪闪美甲屋 · 第 2 轮：美甲工作台 ===== */

// 发布站对静态资源做分享码鉴权，且不下发缓存头：
// ① 把当前页面 query（sharecode）带到图片 URL，SVG <image> 首次请求就不会被 403；
// ② 挂版本号，避免浏览器继续拿旧图 / 旧脚本缓存的旧资源。
// 本地调试页把图片内联成 data URI 时原样返回，不追加 query。
const ASSET_Q = (typeof location !== 'undefined' && location.search) ? location.search : '';
const assetURL = p => {
  if (p.indexOf('data:') === 0) return p;
  return p + ASSET_Q + (ASSET_Q ? '&' : '?') + 'v=20261205d';
};

// 图片素材路径
const IMG = {
  keeper: assetURL('assets/keeper_cutout.png'),
  lin:    assetURL('assets/lin_cutout.png'),
  su:     assetURL('assets/su_cutout.png'),
  tang:   assetURL('assets/tang_cutout.png'),
  chu:    assetURL('assets/chu_cutout.png'),
  yang:   assetURL('assets/yang_cutout.png')
};

// 5 位女生顾客
const customers = [
  {
    id: 'lin', name: '林小满', role: '插画师 · 22 岁',
    story: '明天要办人生第一场小画展。她带着画夹坐在咖啡馆角落画画，白色针织衫上绣着爱心，裙摆是马卡龙色的彩虹。想要一款清新又精致的美甲——像她画里那种温柔的裸粉与碎花。',
    outfit: '白色爱心针织上衣 + 马卡龙渐变百褶裙 + 玛丽珍鞋 + 画夹',
    hairDesc: '黑色及腰长直发',
    personality: '温柔活泼，心思细腻 · 清新气质风',
    tags: ['裸粉色', '小碎花', '简约精致', '低调温柔'],
    accent: '#e8919b', bg: '#fdeef0', img: IMG.lin, cutout: true
  },
  {
    id: 'su', name: '苏晴', role: '法律系女大学生 · 20 岁',
    story: '法学院大三学生，怀里总抱着厚厚的教科书，梦想有一天站上法庭。她温柔安静，做事认真，穿搭干净又时髦。想做一款既适合日常上课、又能在模拟法庭上撑场面的美甲——清透温柔，带一点气质感，不要太张扬。',
    outfit: '奶白针织开衫 + 藏青格纹百褶裙 + 白袜 + 厚底乐福鞋 + 帆布包',
    hairDesc: '深棕色长发微卷 + 空气刘海',
    personality: '温柔安静，认真努力 · 韩系学院风',
    tags: ['清透裸粉', '学院气质', '低调精致', '学院温柔'],
    accent: '#a98bb5', bg: '#f3edf6', img: IMG.su, cutout: true
  },
  {
    id: 'tang', name: '唐果', role: '甜品店店主 · 22 岁',
    story: '她自己开的小甜品店下周开业，正忙着试做新配方——手里总拿着刚做好的草莓纸杯蛋糕，笑起来眼睛弯弯。想做一款甜到发光的美甲：糖果色、小星星、小爱心，怎么可爱怎么来。',
    outfit: '奶油黄荷叶边蓬蓬裙 + 珍珠发夹 + 细项链 + 中跟玛丽珍鞋 + 手拿纸杯蛋糕',
    hairDesc: '奶茶棕长发 + 空气刘海',
    personality: '活泼开朗，甜美俏皮 · 糖果可爱风',
    tags: ['糖果色', '小星星', '爱心', '甜美俏皮'],
    accent: '#f5b942', bg: '#fff6e2', img: IMG.tang, cutout: true
  },
  {
    id: 'chu', name: '楚月', role: '校园乐队主唱 · 21 岁',
    story: '周末学校有场 live，她是校园乐队里人气很高的主唱。抱着电吉他、穿白色破洞纱裙，甜酷甜酷的，笑起来又有点酷又有点暖。想做一款有个性的美甲——深色系、几何图案、一点金属感，越有态度越好。',
    outfit: '白色挂脖纱质破洞层叠裙 + 白色堆堆袜 + 黑色厚底长靴 + 电吉他 + 耳饰项链',
    hairDesc: '黑色中长发 + 浅蓝挑染 + 三七分',
    personality: '甜酷独立，有态度又亲切 · 日系混搭风',
    tags: ['深色系', '几何图案', '金属光泽', '个性酷感'],
    accent: '#7b4fa8', bg: '#efe8f6', img: IMG.chu, cutout: true
  },
  {
    id: 'yang', name: '杨小咩', role: '应用统计女大学生 · 22 岁',
    story: '白羊座，热情又元气。平时最爱窝在宿舍追剧，今天难得被朋友拉出门玩，一路捧着刚买的椰子，笑得眼睛弯弯。想做一款清爽明亮的美甲——像周末的阳光和青草地，配得上这难得的外出。',
    outfit: '绿色碎花吊带 + 白色薄透罩衫 + 浅卡其阔腿长裤 + 厚底小白鞋 + 深蓝碎花腋下包 + 手捧椰子',
    hairDesc: '浅棕色长发 · 三七分 + 浅黄色大发卡',
    personality: '热情开朗，元气满满 · 清新休闲风（白羊座 · 爱看剧宅家）',
    tags: ['清新绿', '奶油白', '小碎花', '元气休闲'],
    accent: '#8aab6f', bg: '#eff5e8', img: IMG.yang, cutout: true
  }
];

let currentCustomer = null;

function renderCustomers() {
  const grid = document.getElementById('customer-grid');
  grid.innerHTML = customers.map((c, index) => `
    <div class="customer-card" style="--accent:${c.accent}" onclick="openModal(${index})">
      <div class="card-badge">✦</div>
      <div class="customer-figure" style="background:${c.bg}">
        <img src="${c.img}" alt="${c.name}的完整造型" class="${c.cutout ? 'cutout' : ''}" loading="lazy">
      </div>
      <h3>${c.name}</h3>
      <p class="customer-role">${c.role}</p>
      <p class="customer-outfit">${c.hairDesc}</p>
      <span class="tag-preview">${c.tags.slice(0,2).join(' · ')}</span>
    </div>
  `).join('');
}

function showSection(id) {
  document.querySelectorAll('.scene').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.toggle('active', b.dataset.target === id));
  if (id === 'gallery') renderGallery();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openModal(index) {
  currentCustomer = customers[index];
  const figure = document.getElementById('modal-figure');
  figure.innerHTML = `<img src="${currentCustomer.img}" alt="${currentCustomer.name}的完整造型" class="${currentCustomer.cutout ? 'cutout' : ''}">`;
  figure.style.background = currentCustomer.bg;
  document.getElementById('modal-name').textContent = currentCustomer.name;
  document.getElementById('modal-title').textContent = currentCustomer.role;
  document.getElementById('modal-outfit').textContent = currentCustomer.outfit;
  document.getElementById('modal-hair').textContent = currentCustomer.hairDesc;
  document.getElementById('modal-personality').textContent = currentCustomer.personality;
  document.getElementById('modal-tags').innerHTML = currentCustomer.tags.map(t => `<span>${t}</span>`).join('');
  const bubble = document.getElementById('modal-quote');
  bubble.textContent = '';
  typeWriter(bubble, currentCustomer.story);
  document.getElementById('customer-modal').classList.add('show');
}

function typeWriter(element, text) {
  let i = 0;
  element.textContent = '';
  const timer = setInterval(() => { element.textContent = text.slice(0, ++i); if (i >= text.length) clearInterval(timer); }, 22);
}

function closeModal(event) {
  if (event && event.target.id !== 'customer-modal') return;
  document.getElementById('customer-modal').classList.remove('show');
}

// 店主对话轮播
const keeperLines = ['欢迎光临呀～', '今天想做什么美甲？', '坐这边来吧 ♡', '慢慢挑，不急哦～'];
let lineIndex = 0;
function startKeeperTalk() {
  const bubble = document.getElementById('keeper-bubble');
  setInterval(() => {
    bubble.style.opacity = '0';
    setTimeout(() => {
      lineIndex = (lineIndex + 1) % keeperLines.length;
      bubble.textContent = keeperLines[lineIndex];
      bubble.style.opacity = '1';
    }, 260);
  }, 2800);
}

/* ============================================================
   美甲工作台
   ============================================================ */

const HAND_PATH = `M172 518
    C160 500 150 470 144 444
    C140 428 136 420 130 414
    C118 406 108 402 96 396
    C76 386 56 372 42 352
    C26 330 28 302 48 288
    C66 276 92 288 100 312
    C106 330 116 342 126 334
    C130 330 131 324 130 316
    C128 250 127 190 127 150
    C127 126 128 112 130 100
    C132 86 142 80 154 80
    C168 80 179 88 180 104
    C182 130 182 156 183 172
    C184 178 185 181 186 183
    C188 160 188 120 189 96
    C190 74 200 58 215 58
    C230 58 240 70 241 90
    C242 120 242 156 243 180
    C244 184 245 187 246 188
    C248 165 248 130 249 108
    C250 86 260 74 273 74
    C286 74 295 82 296 100
    C297 132 298 168 300 194
    C301 198 302 200 303 201
    C304 180 305 150 306 134
    C307 120 314 111 324 111
    C335 111 343 118 344 132
    C346 170 347 240 347 300
    C348 360 345 410 332 448
    C322 476 300 504 268 514
    C258 517 240 518 228 518
    Z`;

// 指甲锚点：在 1024×1536 坐标系里，对着照片逐指量的
// len = 甲床长度（游离缘→甲小皮），wid = 甲床宽度，rot = 指甲长轴相对竖直方向的倾角（顺时针为正）
// tip = 甲尖（游离缘）那一条的实测颜色，从左到右 5 点 —— 甲片就照这条色带往上接，
// 所以接缝处颜色是同一个像素值，不会出现一块"比本甲深/浅"的甲片。
const FINGERS = {
  // dyAdj：拇指侧视时甲片沿长轴再往甲根方向落一点（只有贴甲片才生效）。
  // 侧视让「指尖齐平」的基准整体偏在指尖外侧，往下落一点甲根、甲尖才都落在本甲上。
  thumb:  { cx: 158, cy: 700, len: 80, wid: 28, rot: -50,  sx: 0.74, hCap: 84, dyAdj: 7.2, label: '拇指',
            tip: ['#cdab96', '#e0c0af', '#f0d7ca', '#fdf0e8', '#fdeae1'] },
  index:  { cx: 417, cy: 245, len: 79, wid: 52, rot: -1.5, label: '食指',
            tip: ['#ddc0b0', '#ebcfbf', '#f5ded3', '#fff3ec', '#fdece3'] },
  middle: { cx: 544, cy: 181, len: 88, wid: 54, rot: -1,   label: '中指',
            tip: ['#e8c3b0', '#f5d2c0', '#ffece0', '#fff4eb', '#f8e7db'] },
  ring:   { cx: 661, cy: 247, len: 78, wid: 49, rot: -1.5, label: '无名指',
            tip: ['#e5c0ab', '#efcdb9', '#ffe6da', '#fff6ee', '#f9e8dd'] },
  pinky:  { cx: 770, cy: 400, len: 68, wid: 38, rot: -1,   label: '小指',
            tip: ['#efccb9', '#f9d8c9', '#ffe9dd', '#fee6d9', '#f6e4d8'] }
};
const FINGER_ORDER = ['thumb', 'index', 'middle', 'ring', 'pinky'];
const HAND_IMG = assetURL('assets/hand_natural.png');
// 手照 alpha 的实测外轮廓（1024×1536）：甲片一律裁进这条线，壳边不会飘到皮肤外
const HAND_SIL = 'M528 132L545.3 132L554.7 136L560 141.3L562.7 149.3L569.3 156L577.3 180L580 220L577.3 352L5' +
  '81.3 394.7L585.3 413.3L585.3 596L590.7 600L602.7 597.3L604 472L612 412L612 272L617.3 237.3' +
  'L624 222.7L632 216L630.7 214.7L636 206.7L646.7 202.7L658.7 202.7L670.7 206.7L676 212L677.3' +
  ' 217.3L685.3 228L690.7 241.3L689.3 244L693.3 257.3L696 341.3L693.3 356L692 408L696 485.3L6' +
  '93.3 504L693.3 533.3L689.3 568L689.3 590.7L686.7 608L686.7 638.7L689.3 657.3L694.7 661.3L7' +
  '02.7 661.3L706.7 650.7L712 606.7L713.3 574.7L724 514.7L724 450.7L728 425.3L728 410.7L734.7' +
  ' 386.7L738.7 378.7L748 370.7L748 368L752 364L761.3 360L773.3 361.3L778.7 364L782.7 370.7L7' +
  '82.7 376L789.3 386.7L794.7 410.7L793.3 418.7L796 426.7L794.7 437.3L797.3 452L797.3 478.7L7' +
  '93.3 496L793.3 510.7L790.7 524L792 581.3L786.7 621.3L785.3 662.7L782.7 681.3L788 772L785.3' +
  ' 800L781.3 816L781.3 832L777.3 854.7L777.3 876L773.3 898.7L773.3 917.3L769.3 937.3L769.3 9' +
  '50.7L765.3 965.3L761.3 997.3L753.3 1029.3L749.3 1036L749.3 1041.3L741.3 1065.3L717.3 1117.' +
  '3L709.3 1144L706.7 1162.7L708 1214.7L701.3 1250.7L700 1274.7L700 1317.3L704 1369.3L694.7 1' +
  '374.7L697.3 1376L697.3 1382.7L690.7 1385.3L689.3 1398.7L673.3 1400L673.3 1410.7L664 1412L6' +
  '64 1422.7L660 1426.7L654.7 1426.7L648 1417.3L634.7 1417.3L628 1413.3L596 1414.7L593.3 1410' +
  '.7L572 1406.7L572 1386.7L473.3 1385.3L446.7 1381.3L432 1381.3L418.7 1377.3L414.7 1378.7L39' +
  '8.7 1374.7L392 1370.7L392 1358.7L394.7 1350.7L404 1270.7L404 1202.7L406.7 1168L404 1149.3L' +
  '400 1137.3L388 1114.7L352 1074.7L340 1053.3L338.7 1046.7L326.7 1022.7L310.7 994.7L272 937.' +
  '3L265.3 920L260 885.3L248 846.7L234.7 820L220 798.7L208 772L173.3 732L144 713.3L124 696L12' +
  '4 685.3L132 678.7L136 672L145.3 664L162.7 657.3L194.7 657.3L208 660L237.3 672L238.7 674.7L' +
  '244 676L268 693.3L285.3 710.7L297.3 728L338.7 805.3L341.3 808L353.3 806.7L360 785.3L368 74' +
  '2.7L372 654.7L376 633.3L376 584L372 548L372 516L368 489.3L368 438.7L372 413.3L370.7 296L37' +
  '6 244L380 232L388 221.3L390.7 210.7L401.3 204L409.3 202.7L424 204L434.7 209.3L437.3 218.7L' +
  '441.3 221.3L449.3 236L449.3 241.3L453.3 250.7L457.3 293.3L457.3 342.7L454.7 360L454.7 389.' +
  '3L457.3 404L457.3 424L461.3 441.3L465.3 494.7L468 582.7L469.3 593.3L474.7 600L488 601.3L49' +
  '2 597.3L492 532L486.7 445.3L486.7 412L492 360L492 304L489.3 278.7L489.3 234.7L492 217.3L49' +
  '2 194.7L496 180L496 172L501.3 160L509.3 150.7L512 141.3L516 137.3L528 132Z';
// 页面一加载就预取手部底图：用户从首页点进工作台前图已解码完毕，
// 不会出现「甲片矢量先画出来、手图还在加载」的短暂孤立色块。
if (typeof Image !== 'undefined') {
  const handPreload = new Image();
  handPreload.src = HAND_IMG;
}
// 整只手：留一点边，构图接近参考图的竖幅
const HAND_VIEW = { x: 58, y: 86, w: 848, h: 1310 };
// 工作台里裁掉手腕，五指都在，指甲还能看清
const HAND_FOCUS = { x: 88, y: 104, w: 760, h: 900 };
// 叠加的甲面比照片里的自然甲长出的比例（要刚好盖住自由缘的白边）
const NAIL_COVER = 1.06;
// 建构弧面 / 甲片覆盖的本地调参口（probe 里给 window.__3D 才生效，线上走默认）：
//   dome  拱度倍率，1 = 标准，>1 更鼓；dx 甲片整体左右微调（1024 坐标）；widen 甲片宽度倍率
function tune3D() {
  return (typeof window !== 'undefined' && window.__3D) || {};
}
function domeK() {
  const v = tune3D().dome;
  return v == null ? 1 : +v;
}

const SHAPES = [
  { id: 'round',  name: '圆甲',   tip: '外缘整段是圆的，温柔百搭' },
  { id: 'square', name: '方圆甲', tip: '指尖平、两角圆润，干练显手长' },
  { id: 'almond', name: '杏仁甲', tip: '两侧收窄、顶端圆弧，显手指修长' }
];

// 甲片：none=不贴（本甲），short/mid/long=短/中/长
const EXTS = [
  { id: 'none',  name: '本甲', add: 0 },
  { id: 'short', name: '短款', add: 0.10 },
  { id: 'mid',   name: '中款', add: 0.20 },
  { id: 'long',  name: '长款', add: 0.32 }
];

const PALETTE = [
  { group: '裸粉', colors: [
    { hex: '#f7ddd6', name: '奶杏', fam: 'nude' },
    { hex: '#f2c6bd', name: '裸粉', fam: 'nude' },
    { hex: '#e8a79c', name: '豆沙', fam: 'nude' },
    { hex: '#d98c86', name: '玫瑰豆沙', fam: 'nude' }
  ]},
  { group: '糖果', colors: [
    { hex: '#eeb3c1', name: '樱粉', fam: 'candy' },
    { hex: '#e59ab0', name: '莓粉', fam: 'candy' },
    { hex: '#f0cd85', name: '柠檬黄', fam: 'candy' },
    { hex: '#eaa87e', name: '蜜橘', fam: 'candy' },
    { hex: '#b6d8bf', name: '薄荷', fam: 'candy' },
    { hex: '#a6c8e2', name: '童蓝', fam: 'candy' }
  ]},
  { group: '红调 · 由浅到深', colors: [
    { hex: '#fbe2e6', name: '樱粉白', fam: 'nude' },
    { hex: '#f8c7ce', name: '蜜桃粉', fam: 'candy' },
    { hex: '#f39ba6', name: '珊瑚红', fam: 'candy' },
    { hex: '#e8687b', name: '西瓜红', fam: 'candy' },
    { hex: '#e63950', name: '正红', fam: 'deep' },
    { hex: '#c81e3a', name: '复古红', fam: 'deep' },
    { hex: '#9b1230', name: '深酒红', fam: 'deep' },
    { hex: '#5e0d22', name: '暗酒红', fam: 'deep' }
  ]},
  { group: '蓝调 · 由浅到深', colors: [
    { hex: '#e6f1fb', name: '冰蓝', fam: 'nude' },
    { hex: '#b5d5ee', name: '天蓝', fam: 'candy' },
    { hex: '#8bbfe4', name: '晴空蓝', fam: 'candy' },
    { hex: '#5aa1d6', name: '海蓝', fam: 'candy' },
    { hex: '#2f7fc9', name: '宝蓝', fam: 'deep' },
    { hex: '#1d5aa6', name: '钴蓝', fam: 'deep' },
    { hex: '#123c73', name: '深藏蓝', fam: 'deep' },
    { hex: '#0b2340', name: '午夜蓝', fam: 'deep' }
  ]},
  { group: '黑白灰', colors: [
    { hex: '#ffffff', name: '纯白', fam: 'metal' },
    { hex: '#fbf7f0', name: '象牙白', fam: 'nude' },
    { hex: '#e6e2df', name: '米灰', fam: 'morandi' },
    { hex: '#b9b5b2', name: '烟灰', fam: 'morandi' },
    { hex: '#6f6b69', name: '炭灰', fam: 'deep' },
    { hex: '#2b2b2b', name: '墨黑', fam: 'deep' },
    { hex: '#000000', name: '纯黑', fam: 'deep' }
  ]},
  { group: '莫兰迪', colors: [
    { hex: '#cbb9c8', name: '藕灰', fam: 'morandi' },
    { hex: '#b3a6b8', name: '烟紫', fam: 'morandi' },
    { hex: '#a9b6a2', name: '灰绿', fam: 'morandi' },
    { hex: '#b8c4cf', name: '雾蓝', fam: 'morandi' },
    { hex: '#d8c8ad', name: '燕麦', fam: 'morandi' }
  ]},
  { group: '深色', colors: [
    { hex: '#5b3a6e', name: '茄紫', fam: 'deep' },
    { hex: '#3f2b52', name: '夜紫', fam: 'deep' },
    { hex: '#7a1f3d', name: '酒红', fam: 'deep' },
    { hex: '#2f4a5a', name: '藏蓝', fam: 'deep' },
    { hex: '#232323', name: '墨黑', fam: 'deep' }
  ]},
  { group: '金属', colors: [
    { hex: '#d4af37', name: '香槟金', fam: 'metal' },
    { hex: '#c9ccd6', name: '银灰', fam: 'metal' },
    { hex: '#b8c6d9', name: '月光', fam: 'metal' },
    { hex: '#e8c6a0', name: '裸金', fam: 'metal' }
  ]}
];
const GRAD = { hex: 'grad:#ffb3c9|#a06ab8', name: '渐变', fam: 'candy' };

const PATTERNS = [
  { id: 'none', name: '纯色' },
  { id: 'french', name: '法式' },
  { id: 'dots', name: '波点' },
  { id: 'check', name: '格纹' },
  { id: 'stars', name: '星星' },
  { id: 'cateye', name: '猫眼' },
  { id: 'marble', name: '大理石' }
];
// 图案预设色：奶白 → 黄 → 粉红 → 正红 → 酒红 → 浅蓝 → 宝蓝 → 深蓝 → 绿 → 灰黑 → 纯黑
const PATTERN_COLORS = [
  '#ffffff', '#fffdf8', '#f7d76b', '#ffb3c9', '#ff9ec4', '#f4667c', '#e63950', '#9b1230',
  '#bcdcf7', '#8fb7e0', '#5aa6e0', '#2f7fc9', '#123c73', '#8aab6f', '#b9b5b2',
  '#6f6b69', '#2b2b2b', '#000000', '#3a2b3a', '#d94f5c'
];

// 每种图案 / 每种装饰都有自己的默认颜色；用户改过的颜色按「图案 id / 装饰 id」记住，
// 切来切去不会互相覆盖（法式白、波点棕、星星金可以同时存在）。
const PATTERN_DEFAULT_COLORS = {
  french: '#fffdf8', dots: '#fffdf8', check: '#fffdf8',
  stars: '#f7d76b', cateye: '#ffffff', marble: '#fffdf8'
};
const DECO_DEFAULT_COLORS = {
  diamond: '#eaf3ff', pearl: '#fdfaf3', flower: '#ffffff', bow: '#e69cb0', moon: '#e8bf67'
};

const DECOS = [
  { id: 'diamond', name: '水钻' },
  { id: 'pearl', name: '珍珠' },
  { id: 'flower', name: '小花' },
  { id: 'bow', name: '蝴蝶结' },
  { id: 'moon', name: '月亮' }
];

const PREF = {
  lin:  { hues: ['nude', 'candy'],    patterns: ['french', 'dots', 'marble'], deco: 2, decoLike: ['flower', 'pearl'] },
  su:   { hues: ['nude', 'morandi'],  patterns: ['french', 'none'],          deco: 1, decoLike: ['pearl'] },
  tang: { hues: ['candy'],            patterns: ['stars', 'dots', 'check'],  deco: 3, decoLike: ['flower', 'bow'] },
  chu:  { hues: ['deep', 'metal'],    patterns: ['check', 'stars', 'cateye'],deco: 2, decoLike: ['diamond', 'moon'] },
  yang: { hues: ['candy', 'morandi'], patterns: ['dots', 'french', 'marble'],deco: 2, decoLike: ['flower', 'pearl'] }
};

const STEP_NAMES = ['修甲型', '涂底色', '画图案', '贴装饰', '照灯封层'];

// ---- 纯 SVG 生成 ----
// 三种甲型：外缘都是圆弧或圆角，没有尖角
//   round  圆甲   —— 指尖外缘是一个完整的半圆弧
//   square 方圆甲 —— 指尖平、两角圆润，侧边几乎平行
//   almond 杏仁甲 —— 两侧向内收窄，顶端仍是圆弧（不收成尖）
// 共同点：甲根略窄、往指尖逐渐变宽，甲缘是一条浅浅的微笑线
function nailPath(shape, w, h, opt) {
  const o = opt || {};
  const icon = !!o.icon;   // 小图标要把甲型特征画得更夸张才分得清
  const hw = w / 2, hh = h / 2;
  const top = -hh, bot = hh;
  const f = n => n.toFixed(2);
  const cut = h * 0.055;                      // 甲缘两端的高度（上收，不超出本甲）
  // 透明壳的甲床段会往外多包一点点（wrapK），那圈是「壳边」，裸甲时几乎看不见；
  // 但一旦涂实色，就会被填成颜色压到甲沟/甲上皮的皮肤上，像颜色涂出了指甲。
  // bedK 只收甲床段（甲根 bw / 最宽处 hb），游离线 ws 与延长段原样不动：
  // 颜色既贴合照片里的真指甲，又能涂满整截延长甲片。
  const bedK = typeof o.bedK === 'number' ? o.bedK : 1;
  const bw = hw * 0.80 * bedK;
  const hb = hw * (typeof o.wrapK === 'number' ? o.wrapK : 1) * bedK;
  // 甲根是向下凸的甲上皮弧，涂色时弧度加深一点，两角就不会盖住皮肤。
  const rootK = typeof o.rootK === 'number' ? o.rootK : 0.035;

  // 游离线：照片里真指甲的指尖位置。甲片就是从这条线开始往外长的。
  // 线以下（甲床）完全照真甲走：甲根 0.80 → 游离线 0.98，宽度和真甲一样；
  // 线以上才变甲型。这样甲片永远顺着本甲的宽度和方向延长，不会宽出一圈、也不会突然收窄。
  let yF = (typeof o.freeY === 'number') ? o.freeY : bot - h * 0.45;
  yF = Math.max(top + h * 0.05, Math.min(bot - h * 0.28, yF));
  // 真甲是「甲根略窄 → 甲床中部最宽 → 指尖略收」的形状。
  // 甲床段照这个走（ws = 照片里真甲指尖的半宽），延长段再从 ws 往指尖长，
  // 所以甲片既贴着本甲，又不会在指尖两侧鼓出一对"肩膀"。
  // 游离线处的半宽：按本甲甲尖的真实宽度走（外部传 wsK），
  // 太窄会在两侧留下斜切露边，太宽又会像套了个壳。
  const ws = hw * (icon ? 1 : (typeof o.wsK === 'number' ? o.wsK : 0.99));
  const yM = bot - (bot - yF) * 0.55;         // 甲床最宽处（甲床中部偏甲根一侧）
  const E = yF - top;                         // 延长段高度

  const sideUp = `M ${f(-bw)} ${f(bot - cut)}`
    + ` C ${f(-(bw + (hb - bw) * 0.85))} ${f(bot - cut)} ${f(-hb)} ${f(bot - (bot - yM) * 0.50)} ${f(-hb)} ${f(yM)}`
    + ` C ${f(-hb)} ${f(yM - (yM - yF) * 0.52)} ${f(-ws)} ${f(yF + (yM - yF) * 0.40)} ${f(-ws)} ${f(yF)}`;
  const sideDown = `C ${f(ws)} ${f(yF + (yM - yF) * 0.40)} ${f(hb)} ${f(yM - (yM - yF) * 0.52)} ${f(hb)} ${f(yM)}`
    + ` C ${f(hb)} ${f(bot - (bot - yM) * 0.50)} ${f(bw + (hb - bw) * 0.85)} ${f(bot - cut)} ${f(bw)} ${f(bot - cut)}`;
  const baseArc = `C ${f(bw * 0.5)} ${f(bot - h * rootK)} ${f(-bw * 0.5)} ${f(bot - h * rootK)} ${f(-bw)} ${f(bot - cut)} Z`;

  if (shape === 'square') {
    // 方圆甲（柔和版）：从游离线几乎直着上去，两角大圆角，指尖微微上拱
    const tw = ws * (icon ? 0.95 : 1.0);
    const rs = Math.min(tw * (icon ? 0.44 : 0.46), E * 0.66);
    const ya = top + rs;
    const crown = top - E * (icon ? 0 : 0.02);
    return `${sideUp}
      L ${f(-tw)} ${f(ya)}
      A ${f(rs)} ${f(rs)} 0 0 1 ${f(-tw + rs)} ${f(top)}
      Q 0 ${f(crown)} ${f(tw - rs)} ${f(top)}
      A ${f(rs)} ${f(rs)} 0 0 1 ${f(tw)} ${f(ya)}
      L ${f(ws)} ${f(yF)}
      ${sideDown} ${baseArc}`;
  }

  if (shape === 'almond') {
    // 杏仁甲：延长段半宽 w(t)=ws·(1−t²)^q，t 从游离线(0)到顶端(1)。
    // t=0 斜率 0（切线竖直，无缝接本甲侧壁）；t=1 切线水平（顶端圆润收尖，不出折角）。
    // q=0.54 是定稿档：比圆甲只略尖一点。
    const qK = 0.52;
    const N = icon ? 24 : 48;
    let d = sideUp;
    for (let i = 1; i <= N; i++) {
      const t = i / N;
      d += ` L ${f(-ws * Math.pow(1 - Math.pow(t, 2), qK))} ${f(yF - E * t)}`;
    }
    for (let i = N - 1; i >= 0; i--) {
      const t = i / N;
      d += ` L ${f(ws * Math.pow(1 - Math.pow(t, 2), qK))} ${f(yF - E * t)}`;
    }
    return `${d} ${sideDown} ${baseArc}`;
  }

  // 圆甲：顶端尽量用「真半圆」（rh = ws），多出来的长度用直侧壁补，
  // 不再用 ry=E 的竖椭圆（E>ws 时会被拉长成尖头）。
  const rh = Math.min(E, ws * (icon ? 1.06 : 1.0));
  const yArc = top + rh;
  // 延长段两侧微微外鼓：建构甲的两壁是甲面转下去的弧，不是两条直边 ——
  // 直边在视觉上永远是一块平板，鼓 4% 就够看出圆润，也不会压到甲沟。
  // 最宽点落在延长段中点，两端切线仍竖直，和本甲侧壁无缝接上。
  const bl = ws * 0.042;
  const ymE = (yF + yArc) / 2;
  return `${sideUp}
    Q ${f(-(ws + bl))} ${f(ymE)} ${f(-ws)} ${f(yArc)}
    A ${f(ws)} ${f(rh)} 0 0 1 ${f(ws)} ${f(yArc)}
    Q ${f(ws + bl)} ${f(ymE)} ${f(ws)} ${f(yF)}
    ${sideDown} ${baseArc}`;
}

// 涂色范围（参考图同款）：颜色只落在照片里那块真甲上，是一条独立的短椭圆轮廓。
// 甲根始终对齐甲片局部坐标 h/2（甲上皮位置），甲片贴多长都不会把颜色带到延长段上；
// 甲尖圆拱、甲根向下凸成甲上皮弧、两侧卡在甲沟里，不往皮肤多一圈。
function refOvalPath(w, h, o) {
  const H = o.bedH, W = o.bedW, shape = o.shape || 'round';
  const bot = h / 2, top = bot - H;
  const ws = W / 2 * 0.99, bw = W / 2 * 0.74;
  const arcH = Math.min(H * 0.48, ws * 1.18);
  const yArc = top + arcH, cut = H * 0.10;   // 甲根两侧收上去，中间向下凸成甲上皮弧
  const yMid = yArc + (bot - yArc) * 0.48;
  const f = n => n.toFixed(2);

  // 甲尖跟着甲型走，底色与甲片完全对应：
  // 方圆甲 = 平顶 + 两角圆弧（参考图3 的法式才是平头），
  // 杏仁甲 = 收窄的尖圆拱（参考图1），圆甲 = 饱满圆拱。
  let crown, after = '';
  if (shape === 'square') {
    const rs = Math.min(H * 0.20, ws * 0.42);
    crown = `L ${f(-ws)} ${f(top + rs)} A ${f(rs)} ${f(rs)} 0 0 1 ${f(-ws + rs)} ${f(top)}`
      + ` L ${f(ws - rs)} ${f(top)} A ${f(rs)} ${f(rs)} 0 0 1 ${f(ws)} ${f(top + rs)}`;
    after = `L ${f(ws)} ${f(yArc)}`;
  } else {
    const k = shape === 'almond' ? 0.38 : 0.55;
    const lift = shape === 'almond' ? 0.55 : 0.45;
    crown = `C ${f(-ws)} ${f(top + arcH * lift)} ${f(-ws * k)} ${f(top)} 0 ${f(top)}`
      + ` C ${f(ws * k)} ${f(top)} ${f(ws)} ${f(top + arcH * lift)} ${f(ws)} ${f(yArc)}`;
  }
  return `M ${f(-bw)} ${f(bot - cut)}
    C ${f(-W / 2 * 1.02)} ${f(bot - H * 0.17)} ${f(-ws)} ${f(yMid)} ${f(-ws)} ${f(yArc)}
    ${crown} ${after}
    C ${f(ws)} ${f(yMid)} ${f(W / 2 * 1.02)} ${f(bot - H * 0.17)} ${f(bw)} ${f(bot - cut)}
    C ${f(bw * 0.55)} ${f(bot - H * 0.005)} ${f(-bw * 0.55)} ${f(bot - H * 0.005)} ${f(-bw)} ${f(bot - cut)} Z`;
}

// 甲面命中测试：把路径挂到一个 1px 的隐形 svg 上，用 isPointInFill 精确判断
// 「这个点是否在涂色区域内」。只用一次节点，后续只换 d，不会往页面里堆元素。
let _paintProbe = null;
function paintHitTest(d) {
  if (typeof document === 'undefined' || !document.createElementNS || !document.body) {
    return () => true;
  }
  if (!_paintProbe) {
    const NS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(NS, 'svg');
    const pa = document.createElementNS(NS, 'path');
    svg.appendChild(pa);
    svg.setAttribute('style', 'position:absolute;left:0;top:0;width:1px;height:1px;opacity:0;pointer-events:none');
    svg.setAttribute('aria-hidden', 'true');
    document.body.appendChild(svg);
    _paintProbe = { svg, pa };
  }
  _paintProbe.pa.setAttribute('d', d);
  return (x, y) => {
    const pt = _paintProbe.svg.createSVGPoint();
    pt.x = x; pt.y = y;
    return _paintProbe.pa.isPointInFill(pt);
  };
}

// 从用户选的颜色派生亮/暗一档，用来画甲油厚度、高光和贴片描边（不再写死颜色）。
function normHex(c, fallback) {
  return /^#[0-9a-f]{6}$/i.test(c || '') ? c : (fallback || '#ffffff');
}
function shadeHex(hex, amt) {
  const m = /^#([0-9a-f]{6})$/i.exec(hex || '');
  if (!m) return hex || '#ffffff';
  const n = parseInt(m[1], 16);
  const ch = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map(v =>
    Math.max(0, Math.min(255, Math.round(amt >= 0 ? v + (255 - v) * amt : v * (1 + amt)))));
  return '#' + ch.map(v => v.toString(16).padStart(2, '0')).join('');
}

function patternSVG(pattern, color, w, h, idp, shape) {
  const hw = w / 2, hh = h / 2;
  if (!pattern || pattern === 'none') return '';
  if (pattern === 'french') {
    // 上缘交给甲尖形状裁出，下缘（微笑线）是一条真正的正圆弧，两端超出的水平段会被裁掉。
    // 方圆甲 → 参考图3：平顶白边、微笑线是一条明显但平缓的圆弧；
    // 圆甲   → 经典圆弧法式；
    // 杏仁甲 → 参考图1：整条边倾斜，形成一侧宽、一侧收尖的斜月牙。
    // 微笑线的弧度朝甲尖方向拱起（中间高、两侧顺甲侧缘往下落），
    // 就像真甲甲的甲上皮带 —— 白边中间最薄、两侧略宽。
    const isSq = shape === 'square', isAl = shape === 'almond';
    const bh = h * (isSq ? 0.17 : 0.15);                    // 两侧边宽
    const sm = h * (isSq ? 0.062 : isAl ? 0.085 : 0.072);   // 微笑线拱起幅度
    const y0 = -hh + bh;
    const a = hw * 1.02;                       // 端点略出甲面：水平段全被裁掉，下缘从头到尾是圆弧
    const yE = y0 + sm * 0.70;                 // 两端往下（靠甲根），白边顺着甲侧缘放宽
    const yM = y0 - sm * 0.70;                 // 中间往甲尖拱起，形成向上弯的微笑线
    // 过 (-a,yE)、(0,yM)、(a,yE) 三点的正圆：圆心在中轴上，半径由三点解出。
    const cy = (yM * yM - yE * yE - a * a) / (2 * (yM - yE));
    const R = Math.abs(yM - cy);
    const f = n => n.toFixed(2);
    const gid = `french-${idp}`;
    // 白边不是一张平贴纸：甲尖最亮，靠近微笑线压一档，弧线上留一道极细的甲油厚度线。
    // 白边是一层「膏体」：纵向从甲尖亮到微笑线略暗之外，再叠一道横向弧面，
    // 并在微笑线下侧投一层淡影 —— 才不是一张平贴的白纸。
    const gid2 = `fgl-${idp}`;
    const grad = `<defs><linearGradient id="${gid}" gradientUnits="userSpaceOnUse" x1="0" y1="${f(-hh)}" x2="0" y2="${f(yM)}">
        <stop offset="0" stop-color="${shadeHex(color, 0.14)}"/>
        <stop offset="0.58" stop-color="${color}"/>
        <stop offset="1" stop-color="${shadeHex(color, -0.10)}"/>
      </linearGradient>
      <linearGradient id="${gid2}" gradientUnits="userSpaceOnUse" x1="${f(-hw)}" y1="0" x2="${f(hw)}" y2="0">
        <stop offset="0" stop-color="${shadeHex(color, -0.34)}" stop-opacity="0.34"/>
        <stop offset="0.16" stop-color="#ffffff" stop-opacity="0.14"/>
        <stop offset="0.40" stop-color="#ffffff" stop-opacity="0.34"/>
        <stop offset="0.60" stop-color="#ffffff" stop-opacity="0.05"/>
        <stop offset="0.84" stop-color="${shadeHex(color, -0.28)}" stop-opacity="0.14"/>
        <stop offset="1" stop-color="${shadeHex(color, -0.38)}" stop-opacity="0.28"/>
      </linearGradient></defs>`;
    const arc = `M ${f(-a)} ${f(yE)} A ${f(R)} ${f(R)} 0 0 1 ${f(a)} ${f(yE)}`;
    const bandD = `M ${f(-w)} ${f(yE)} L ${f(-a)} ${f(yE)}`
      + ` A ${f(R)} ${f(R)} 0 0 1 ${f(a)} ${f(yE)}`
      + ` L ${f(w)} ${f(yE)} L ${f(w)} ${f(-hh - h)} L ${f(-w)} ${f(-hh - h)} Z`;
    const castShadow = `<path d="${arc}" fill="none" stroke="${shadeHex(color, -0.55)}" stroke-opacity="0.17" stroke-width="2.6" transform="translate(0 2.0)"/>`;
    const band = castShadow
      + `<path d="${bandD}" fill="url(#${gid})"/>`
      + `<path d="${bandD}" fill="url(#${gid2})"/>`;
    const rim = `<path d="${arc}" fill="none" stroke="${shadeHex(color, -0.26)}" stroke-opacity="0.20" stroke-width="1.1"/>`
      + `<path d="${arc}" fill="none" stroke="#ffffff" stroke-opacity="0.26" stroke-width="0.9" transform="translate(0 -1.2)"/>`;
    const art = `${grad}${band}${rim}`;
    return isAl ? `<g transform="rotate(-24 0 ${f(-hh * 0.55)})">${art}</g>` : art;
  }
  if (pattern === 'dots') {
    // 参考图：手点波点 —— 一甲 4~5 颗，围成圆形的一小簇，不是行列网格。
    // 每颗点都按底色轮廓验一遍（甲尖圆拱 / 方圆平顶 / 甲根收窄），
    // 放不下整颗就整体收环或减一颗 —— 绝不会出现被甲缘切掉半个的点。
    const H = h, W = w;
    const bw = W / 2 * 0.74, ws = W / 2 * 0.99;
    const top = -H / 2, bot = H / 2;
    const arcH = Math.min(H * 0.48, ws * 1.18);
    const yArc = top + arcH, cut = H * 0.10;
    const yMid = yArc + (bot - yArc) * 0.48;
    const f = n => n.toFixed(2);
    // 直接照底色那条路径取样，得到「每一高度上的甲面半宽」。
    // 只按椭圆估会算宽：甲根那一截其实是往里收的，拇指偏短偏宽时尤其明显，
    // 结果就是边上的点被甲缘切掉半个 —— 所以这里逐个 y 取真实轮廓。
    const cubicPts = (p0, p1, p2, p3, n) => {
      const out = [];
      for (let i = 0; i <= n; i++) {
        const t = i / n, u = 1 - t;
        out.push([
          u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
          u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1]
        ]);
      }
      return out;
    };
    const prof = [];
    if (shape === 'square') {
      const rs = Math.min(H * 0.20, ws * 0.42);
      for (let y = top; y <= yArc; y += H * 0.008) {
        prof.push([y, y >= top + rs ? ws
          : ws - (rs - Math.sqrt(Math.max(0, rs * rs - (top + rs - y) * (top + rs - y))))]);
      }
    } else {
      const k = shape === 'almond' ? 0.38 : 0.55;
      const lift = shape === 'almond' ? 0.55 : 0.45;
      cubicPts([ws, yArc], [ws, top + arcH * lift], [ws * k, top], [0, top], 26)
        .forEach(p => prof.push([p[1], Math.abs(p[0])]));
    }
    cubicPts([ws, yArc], [ws, yMid], [W / 2 * 1.02, bot - H * 0.17], [bw, bot - cut], 26)
      .forEach(p => prof.push([p[1], Math.abs(p[0])]));
    prof.sort((a, b) => a[0] - b[0]);
    const halfW = y => {
      if (y <= prof[0][0]) return 0;
      for (let i = 1; i < prof.length; i++) {
        if (prof[i][0] >= y) {
          const a = prof[i - 1], b = prof[i];
          const t = (y - a[0]) / Math.max(0.001, b[0] - a[0]);
          return a[1] + (b[1] - a[1]) * t;
        }
      }
      // 甲根那一小段是向下凸的甲上皮弧：越靠底越窄，按椭圆收，
      // 不然底部的点会被甲缘切掉半个。
      const yb = bot - cut;
      const t = Math.min(1, (y - yb) / Math.max(0.001, bot - yb));
      return bw * Math.sqrt(Math.max(0, 1 - t * t));
    };

    const rBase = W * 0.150;      // 基准点半径
    let s = '';
    // 整颗点都在甲面里才放：沿圆周取 8 个点逐个验轮廓，
    // 只验圆心是不够的 —— 方圆甲的平顶转角、杏仁甲的收窄边都会切掉半颗。
    const fits = (x, y, rr) => {
      if (y - rr < top || y + rr > bot) return false;
      for (let a = 0; a < 8; a++) {
        const th = a * Math.PI / 4;
        const px = x + Math.cos(th) * rr * 1.02;
        const py = y + Math.sin(th) * rr * 1.02;
        if (Math.abs(px) > halfW(py)) return false;
      }
      return true;
    };
    // 4~6 颗，大小完全一样、间距处处相同。
    // 前半句是硬约束（同一个 r），后半句靠「等比缩放」保证：
    // 先在单位间距下摆出单双交替的错落排布，再整体放大到刚好装进甲面 ——
    // 放大是等比的，所以任意两颗的距离始终相同，不会一边密一边疏。
    const paintBot = bot - cut;
    const VAR = (typeof window !== 'undefined' && window.__DOTV) || 'auto';

    // 颗数：定版 4 颗（4 颗时半径最大、间距最松，看起来最像手点的）。
    // 不再按甲面面积自动升到 5/6 颗 —— 长短甲型统一 4 颗，视觉才稳定。
    // 探针仍可用 window.__DOTV = 'n5' / 'n6' 临时对比。
    const nDot = VAR === 'n5' ? 5 : VAR === 'n6' ? 6 : 4;
    const r = rBase * (nDot === 4 ? 1.18 : nDot === 5 ? 1.05 : 0.92);

    // 行结构：单、双交替 —— 斜向与横向都等于同一个 d，排出来是错落的一簇，不是方格
    const plan = nDot === 4 ? [1, 2, 1] : nDot === 5 ? [2, 1, 2] : [2, 1, 2, 1];
    const dyK = Math.sqrt(3) / 2;
    const cyy = (top + paintBot) / 2;
    const base = [];
    for (let i = 0; i < plan.length; i++) {
      const y = (i - (plan.length - 1) / 2) * dyK;
      if (plan[i] === 1) base.push([0, y]);
      else base.push([-0.5, y], [0.5, y]);
    }
    // 真正的边界判定交给 SVG 自己：把底色那条 path 挂到离屏 svg 上，
    // 用 isPointInFill 判断点上的 8 个方位是否都在甲面内 ——
    // 比用椭圆/贝塞尔近似靠谱，甲尖、平顶转角都不会误判。
    const shapeD = refOvalPath(w, h, { bedH: h, bedW: w, shape });
    const inPaint = paintHitTest(shapeD);
    const dotFits = (x, y, rr) => {
      for (let a = 0; a < 8; a++) {
        const th = a * Math.PI / 4;
        if (!inPaint(x + Math.cos(th) * rr, y + Math.sin(th) * rr)) return false;
      }
      return inPaint(x, y);
    };
    // 二分出「最大的等距间距 d」：所有点都完整落在甲面里
    const okD = dd => base.every(q => dotFits(q[0] * dd, cyy + q[1] * dd, r * 0.995));
    let lo = r * 1.15, hi = r * 5.6;
    for (let t = 0; t < 12; t++) {
      const mid = (lo + hi) / 2;
      if (okD(mid)) lo = mid; else hi = mid;
    }
    const d = lo;
    const pts = base.map(q => [q[0] * d, cyy + q[1] * d, 1]);
    // 不再抖动、不再随机改半径：等距、等大，看起来才像一整副做好的波点甲。
    pts.forEach((pt, j) => {
      const rr = r * pt[2];
      const x = pt[0], y2 = pt[1];
      // 波点是平涂的一层白：不鼓、不亮、不投影。
      // 0.90 的不透明度让底下的甲色透一点上来 —— 真甲油的白本来就是半透的，
      // 不透顶的纯白才像贴纸。
      s += `<circle cx="${f(x)}" cy="${f(y2)}" r="${f(rr)}" fill="${color}" opacity="0.92" filter="url(#dotSoft)"/>`;
    });
    return s;
  }
  if (pattern === 'check') {
    // 格纹不是三条平线：每条都有下缘落影、本体、靠上的一道亮脊 ——
    // 读起来才像压在甲面上的缎带，而不是马克笔画的两道。
    let s = '';
    const sw = Math.max(1.4, w * 0.055);
    const dk = shadeHex(color, -0.30), lt = shadeHex(color, 0.30);
    const stripe = (x1, y1, x2, y2) =>
      `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${dk}" stroke-opacity="0.34" stroke-width="${(sw * 1.18).toFixed(2)}" transform="translate(0 0.9)"/>`
      + `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${sw.toFixed(2)}"/>`
      + `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${lt}" stroke-opacity="0.55" stroke-width="${(sw * 0.26).toFixed(2)}" stroke-linecap="round" transform="translate(0 ${(-sw * 0.17).toFixed(2)})"/>`;
    for (let k = -1; k <= 1; k++) {
      s += stripe(-hw, k * hh * 0.5, hw, k * hh * 0.5);
      s += stripe(k * hw * 0.5, -hh, k * hw * 0.5, hh);
    }
    return s;
  }
  if (pattern === 'stars') {
    // 星星不是一块平色：尖角处往暗走、中间受光，外面一圈柔光，下面一点落影，
    // 才像贴上去的一颗颗小立体星。
    const dk = shadeHex(color, -0.30), lt = shadeHex(color, 0.34);
    const star = (cx, cy, R, k) => {
      let d = '';
      for (let i = 0; i < 10; i++) {
        const ang = -Math.PI / 2 + i * Math.PI / 5;
        const rad = i % 2 === 0 ? R : R * 0.45;
        d += (i ? 'L' : 'M') + (cx + Math.cos(ang) * rad).toFixed(1) + ' ' + (cy + Math.sin(ang) * rad).toFixed(1) + ' ';
      }
      const g1 = `star-${idp}-${k}`, g2 = `starg-${idp}-${k}`;
      return `<defs>
          <radialGradient id="${g1}" cx="0.38" cy="0.32" r="0.74">
            <stop offset="0" stop-color="${lt}"/>
            <stop offset="0.52" stop-color="${color}"/>
            <stop offset="1" stop-color="${dk}"/>
          </radialGradient>
          <radialGradient id="${g2}" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stop-color="#ffffff" stop-opacity="0.34"/>
            <stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
          </radialGradient>
        </defs>`
        + `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${(R * 1.75).toFixed(1)}" fill="url(#${g2})"/>`
        + `<ellipse cx="${cx.toFixed(1)}" cy="${(cy + R * 0.34).toFixed(1)}" rx="${(R * 0.78).toFixed(1)}" ry="${(R * 0.26).toFixed(1)}" fill="#3a1d16" opacity="0.10"/>`
        + `<path d="${d}Z" fill="url(#${g1})" stroke="${dk}" stroke-opacity="0.62" stroke-width="${Math.max(0.6, R * 0.11).toFixed(2)}" stroke-linejoin="round"/>`
        + `<circle cx="${(cx - R * 0.16).toFixed(1)}" cy="${(cy - R * 0.22).toFixed(1)}" r="${(R * 0.15).toFixed(2)}" fill="#ffffff" opacity="0.85"/>`;
    };
    return star(-hw * 0.26, -hh * 0.28, w * 0.20, 0) + star(hw * 0.30, hh * 0.10, w * 0.16, 1) + star(-hw * 0.06, hh * 0.46, w * 0.13, 2);
  }
  if (pattern === 'cateye') {
    return `<defs><linearGradient id="cateye-${idp}" x1="0" y1="1" x2="1" y2="0">
        <stop offset="0" stop-color="${color}" stop-opacity="0"/>
        <stop offset="0.48" stop-color="${color}" stop-opacity="0.15"/>
        <stop offset="0.62" stop-color="#ffffff" stop-opacity="0.85"/>
        <stop offset="0.72" stop-color="${color}" stop-opacity="0.15"/>
        <stop offset="1" stop-color="${color}" stop-opacity="0"/>
      </linearGradient></defs>
      <rect x="${-hw}" y="${-hh}" width="${w}" height="${h}" fill="url(#cateye-${idp})"/>`;
  }
  if (pattern === 'marble') {
    // 纹路也要有起伏：下面一层压暗当落影，中间本体，上面一道细亮线当石脉的高光。
    const d1 = `M ${-hw} ${hh * 0.4} C ${-hw * 0.4} ${hh * 0.1} ${-hw * 0.2} ${-hh * 0.4} ${hw * 0.2} ${-hh * 0.6} S ${hw * 0.7} ${-hh * 0.2} ${hw} ${-hh * 0.5}`;
    const d2 = `M ${-hw} ${-hh * 0.3} C ${-hw * 0.3} ${-hh * 0.5} ${-hw * 0.1} ${hh * 0.2} ${hw * 0.4} ${hh * 0.3} S ${hw * 0.8} ${hh * 0.5} ${hw} ${hh * 0.2}`;
    const sw = Math.max(1.2, w * 0.045), dk = shadeHex(color, -0.32);
    const vein = d => `<path d="${d}" stroke="${dk}" stroke-opacity="0.35" stroke-width="${(sw * 1.15).toFixed(2)}" transform="translate(0 1)"/>`
      + `<path d="${d}" stroke="${color}" stroke-width="${sw.toFixed(2)}" opacity="0.92"/>`
      + `<path d="${d}" stroke="#ffffff" stroke-opacity="0.26" stroke-width="${(sw * 0.30).toFixed(2)}" transform="translate(0 ${(-sw * 0.22).toFixed(2)})"/>`;
    return `<g fill="none" stroke-linecap="round">${vein(d1)}${vein(d2)}</g>`;
  }
  return '';
}

function decoSVG(type, nx, ny, w, h, color, idp, baseCol) {
  // 每颗装饰都带自己贴上去时的颜色；亮/暗一档由它派生，保证换了颜色仍有立体感。
  // 尺寸按类型分开给：水钻 / 珍珠保持小颗，蝴蝶结 / 月亮要更显眼一点。
  const SIZE_K = { diamond: 0.505, pearl: 0.335, flower: 0.325, bow: 0.465, moon: 0.49 };
  const s = Math.min(w, h) * (SIZE_K[type] || 0.30);
  const x = nx * w, y = ny * h;
  const c = normHex(color, DECO_DEFAULT_COLORS[type] || '#ffffff');
  const lo = shadeHex(c, -0.24), hi = shadeHex(c, 0.32);
  const f = n => n.toFixed(2);
  // 描边宽度跟尺寸走，放大后不会变细
  const lw = Math.max(0.7, s * 0.045);
  const id = String(idp || (type + nx.toFixed(2) + ny.toFixed(2))).replace(/[^a-zA-Z0-9_-]/g, '');
  // 底色的明暗：透明水钻在深色甲上要靠白刻面才看得出，浅色甲上则靠暗刻面。
  const _b = normHex(baseCol, '#e6c6b6').slice(1);
  const _bn = parseInt(_b, 16);
  const baseLumi = (0.299 * ((_bn >> 16) & 255) + 0.587 * ((_bn >> 8) & 255) + 0.114 * (_bn & 255)) / 255;
  const darkBase = baseLumi < 0.42;
  // 投影两层：外圈大而散、内圈紧而实 —— 贴片才像「压在」甲面上，不是浮着的一块色。
  const shadow = `<ellipse cx="${f(s * 0.04)}" cy="${f(s * 0.24)}" rx="${f(s * 0.42)}" ry="${f(s * 0.12)}" fill="#40242c" opacity="0.07"/>`
    + `<ellipse cx="${f(s * 0.02)}" cy="${f(s * 0.19)}" rx="${f(s * 0.28)}" ry="${f(s * 0.075)}" fill="#3a1d24" opacity="0.13"/>`;
  const at = inner => `<g transform="translate(${f(x)} ${f(y)})">${shadow}${inner}</g>`;
  if (type === 'diamond' && (typeof window !== 'undefined' && window.__GEMVAR === 2)) {
    // 变体 B：钻石收分的冠部 —— 平顶、宽肩、往下收到一条窄底边（正好被甲面截住），
    // 保留钻石的梯形收分，又没有一截尖角插在甲上。
    const G = {
      tA: [-0.21, -0.50], tB: [0.21, -0.50],
      sR: [0.50, -0.22], sL: [-0.50, -0.22],
      bR: [0.19, 0.20], bL: [-0.19, 0.20],
      tbR: [0.19, -0.31], tbL: [-0.19, -0.31],
      bm: [0.00, 0.20]
    };
    const P = q => `${f(q[0] * s)} ${f(q[1] * s)}`;
    const poly = (pts, fill, op) => `<polygon points="${pts.map(P).join(' ')}" fill="${fill}" opacity="${op}"/>`;
    const line = (a, b2, col, op, wd) =>
      `<line x1="${f(a[0] * s)}" y1="${f(a[1] * s)}" x2="${f(b2[0] * s)}" y2="${f(b2[1] * s)}" stroke="${col}" stroke-opacity="${op}" stroke-width="${f(wd)}" stroke-linecap="round"/>`;
    const WH = '#ffffff';
    const gsh = `gsh-${id}`, glt = `glt-${id}`;
    const lwc = Math.max(0.55, s * 0.024);
    const outline = [G.tA, G.tB, G.sR, G.bR, G.bm, G.bL, G.sL];
    const ph = Math.abs((nx * 7 + ny * 5) % 2.6).toFixed(2);
    return `<g transform="translate(${f(x)} ${f(y)})">
      <ellipse cx="${f(s * 0.02)}" cy="${f(s * 0.22)}" rx="${f(s * 0.34)}" ry="${f(s * 0.10)}" fill="#40242c" opacity="0.16" filter="url(#nailDrop)"/>
      <defs>
        <linearGradient id="${gsh}" gradientUnits="userSpaceOnUse" x1="${f(-0.06 * s)}" y1="${f(-0.32 * s)}" x2="${f(0.40 * s)}" y2="${f(0.20 * s)}">
          <stop offset="0" stop-color="${darkBase ? '#ffffff' : '#9db0c4'}" stop-opacity="${darkBase ? 0.30 : 0.20}"/>
          <stop offset="0.50" stop-color="${darkBase ? '#d6e4f4' : '#5f748c'}" stop-opacity="${darkBase ? 0.24 : 0.48}"/>
          <stop offset="1" stop-color="${darkBase ? '#1e2b3a' : '#243342'}" stop-opacity="${darkBase ? 0.40 : 0.60}"/>
        </linearGradient>
        <linearGradient id="tb-${id}" gradientUnits="userSpaceOnUse" x1="${f(-0.21 * s)}" y1="${f(-0.50 * s)}" x2="${f(0.20 * s)}" y2="${f(-0.31 * s)}">
          <stop offset="0" stop-color="#ffffff" stop-opacity="${darkBase ? 0.96 : 0.92}"/>
          <stop offset="1" stop-color="#e2ecf7" stop-opacity="${darkBase ? 0.78 : 0.70}"/>
        </linearGradient>
        <linearGradient id="${glt}" gradientUnits="userSpaceOnUse" x1="${f(-0.52 * s)}" y1="${f(-0.50 * s)}" x2="${f(0.44 * s)}" y2="${f(0.20 * s)}">
          <stop offset="0" stop-color="#ffffff" stop-opacity="0.30"/>
          <stop offset="0.42" stop-color="#ffffff" stop-opacity="0.02"/>
          <stop offset="1" stop-color="${darkBase ? '#000000' : '#16222f'}" stop-opacity="${darkBase ? 0.22 : 0.16}"/>
        </linearGradient>
      </defs>
      ${poly(outline, darkBase ? '#e8f1fb' : '#f4f9ff', darkBase ? 0.24 : 0.05)}
      ${poly(outline, c, 0.05)}
      ${poly([G.tA, G.tB, G.tbR, G.tbL], `url(#tb-${id})`, 1)}
      ${poly([G.tA, G.tbL, G.sL], WH, darkBase ? 0.50 : 0.54)}
      ${poly([G.tB, G.sR, G.tbR], '#c6d8ea', darkBase ? 0.28 : 0.40)}
      ${poly([G.tbL, G.sL, G.bL, G.bm], WH, darkBase ? 0.24 : 0.30)}
      ${poly([G.tbR, G.sR, G.bR, G.bm], `url(#${gsh})`, darkBase ? 0.72 : 0.86)}
      ${poly(outline, `url(#${glt})`, 1)}
      <g stroke="${WH}" stroke-width="${f(lwc)}" stroke-linecap="round">
        ${line(G.tA, G.tbL, WH, darkBase ? 0.70 : 0.82, lwc)}
        ${line(G.tbL, G.tbR, WH, darkBase ? 0.70 : 0.82, lwc)}
        ${line(G.tbR, G.tB, WH, darkBase ? 0.70 : 0.82, lwc)}
        ${line(G.tbL, G.bm, WH, darkBase ? 0.54 : 0.62, lwc)}
        ${line(G.tbR, G.bm, WH, darkBase ? 0.54 : 0.62, lwc)}
        ${line(G.sL, G.bL, WH, darkBase ? 0.44 : 0.50, lwc)}
        ${line(G.sR, G.bR, WH, darkBase ? 0.44 : 0.50, lwc)}
      </g>
      <polygon points="${outline.map(P).join(' ')}" fill="none" stroke="${darkBase ? '#000000' : '#3a4d63'}" stroke-opacity="${darkBase ? 0.42 : 0.24}" stroke-width="${f(Math.max(0.5, s * 0.019))}" stroke-linejoin="round"/>
      <polygon points="${outline.map(P).join(' ')}" fill="none" stroke="${WH}" stroke-opacity="${darkBase ? 0.72 : 0.74}" stroke-width="${f(Math.max(0.6, s * 0.026))}" stroke-linejoin="round"/>
      <path d="M ${P(G.bL)} L ${P(G.bm)} L ${P(G.bR)}" fill="none" stroke="${darkBase ? '#000000' : '#33465c'}" stroke-opacity="${darkBase ? 0.46 : 0.30}" stroke-width="${f(Math.max(0.6, s * 0.026))}" stroke-linejoin="round" filter="url(#dotSoft)"/>
      <polygon points="${P([[-0.17, -0.485], [0.03, -0.485], [-0.05, -0.335], [-0.17, -0.35]])}" fill="${WH}" opacity="0.90"/>
      <polygon points="${P([[0.12, -0.495], [0.19, -0.495], [0.19, -0.42], [0.13, -0.428]])}" fill="${WH}" opacity="0.55"/>
      <path d="M ${P([[-0.30, -0.40], [-0.14, -0.36], [0.06, -0.44]])}" fill="none" stroke="${WH}" stroke-opacity="${darkBase ? 0.42 : 0.36}" stroke-width="${f(Math.max(0.55, s * 0.030))}" stroke-linecap="round" filter="url(#dotSoft)"/>
      <polygon points="${P([[0.20, -0.315], [0.47, -0.232], [0.26, -0.280]])}" fill="#8fe3ff" opacity="${darkBase ? 0.24 : 0.14}"/>
      <polygon points="${P([[-0.19, -0.312], [-0.47, -0.228], [-0.29, -0.276]])}" fill="#ff9ec4" opacity="${darkBase ? 0.20 : 0.12}"/>
      <circle cx="${f(s * 0.16)}" cy="${f(-s * 0.15)}" r="${f(Math.max(0.45, s * 0.024))}" fill="${WH}" opacity="0.66"/>
      <g transform="translate(${f(-s * 0.10)} ${f(-s * 0.31)})">
        <path d="M 0 ${f(-s * 0.16)} L ${f(s * 0.019)} ${f(-s * 0.023)} L ${f(s * 0.15)} 0 L ${f(s * 0.019)} ${f(s * 0.023)} L 0 ${f(s * 0.16)} L ${f(-s * 0.019)} ${f(s * 0.023)} L ${f(-s * 0.15)} 0 L ${f(-s * 0.019)} ${f(-s * 0.023)} Z"
          fill="${WH}" opacity="0.62">
          <animate attributeName="opacity" values="0.26;0.88;0.26" dur="3.6s" begin="${ph}s" repeatCount="indefinite"/>
        </path>
      </g>
    </g>`;
  }
  if (type === 'diamond') {
    // 镶在甲面上的水钻，只看得到冠部：中间一块平顶六边形台面 + 六块冠面 + 六条棱。
    // 六边形是最常见的水钻切形（边不多不少，小尺寸下仍读得出棱角），
    // 颜色是透明冷蓝，靠边缘暗角拱起来，靠每块冠面由内向外压深读出切面。
    const N = 6;
    const RX = 0.50 * s, RY = 0.47 * s;
    const TR = 0.46;
    // 平顶：顶边水平，左右各一个尖角
    const ang = i => (-90 + 180 / N + i * (360 / N)) * Math.PI / 180;
    const V = i => [RX * Math.cos(ang(i)), RY * Math.sin(ang(i))];
    const T = i => [RX * TR * Math.cos(ang(i)), RY * TR * Math.sin(ang(i))];
    const P = q => `${f(q[0])} ${f(q[1])}`;
    const WH = '#ffffff';
    const ph = Math.abs((nx * 7 + ny * 5) % 2.6).toFixed(2);
    const idx = [...Array(N).keys()];
    const outerPts = idx.map(i => P(V(i))).join(' ');
    const tablePts = idx.map(i => P(T(i))).join(' ');
    // 六块冠面按「朝光程度」连续排明暗：左上最亮，右下最沉
    const col = ['#ffffff', '#f4fcff', '#e2f3fe', '#cbe8fb', '#b2daf4', '#9cccec'];
    const opa = darkBase ? [0.46, 0.42, 0, 0, 0.34, 0.30] : [0.26, 0.23, 0, 0, 0.20, 0.17];
    // 只给受光面和背光面上色，中间两块留空 —— 越少层越透，叠多了就成一团雾
    let facets = '';
    for (let i = 0; i < N; i++) {
      const a0 = T(i), a1 = T((i + 1) % N), b0 = V(i), b1 = V((i + 1) % N);
      const mid = ang(i) + Math.PI / N;
      const bf = Math.cos(mid + Math.PI * 0.72);          // 1 = 正对光（左上）
      const k = Math.max(0, Math.min(N - 1, Math.round((1 - bf) / 2 * (N - 1))));
      if (k === 2 || k === 3) continue;
      const gid = `fct-${id}-${i}`;
      facets += `<defs><linearGradient id="${gid}" gradientUnits="userSpaceOnUse" x1="${f(a0[0])}" y1="${f(a0[1])}" x2="${f(b0[0])}" y2="${f(b0[1])}">
          <stop offset="0" stop-color="${col[k]}" stop-opacity="${opa[k]}"/>
          <stop offset="1" stop-color="${shadeHex(col[k], k > 3 ? -0.10 : -0.04)}" stop-opacity="${Math.max(0.10, opa[k] - 0.10)}"/>
        </linearGradient></defs>
        <polygon points="${[a0, a1, b1, b0].map(P).join(' ')}" fill="url(#${gid})"/>`;
    }
    return `<g transform="translate(${f(x)} ${f(y)})">
      <!-- 镶口影：钻嵌进甲面留下的那圈暗 -->
      <ellipse cx="${f(s * 0.04)}" cy="${f(s * 0.11)}" rx="${f(RX * 1.12)}" ry="${f(RY * 1.08)}" fill="#33191f" opacity="0.20" filter="url(#nailDrop)"/>
      <ellipse cx="${f(s * 0.01)}" cy="${f(s * 0.04)}" rx="${f(RX * 1.02)}" ry="${f(RY * 1.0)}" fill="#40242c" opacity="0.10" filter="url(#dotSoft)"/>
      <defs>
        <linearGradient id="tb-${id}" gradientUnits="userSpaceOnUse" x1="${f(-RX * TR)}" y1="${f(-RY * TR)}" x2="${f(RX * TR)}" y2="${f(RY * TR)}">
          <stop offset="0" stop-color="#ffffff" stop-opacity="${darkBase ? 0.70 : 0.56}"/>
          <stop offset="0.55" stop-color="#f4fbff" stop-opacity="${darkBase ? 0.60 : 0.44}"/>
          <stop offset="1" stop-color="#d8ecfc" stop-opacity="${darkBase ? 0.54 : 0.36}"/>
        </linearGradient>
        <!-- 边缘暗角：整颗像一块拱起的玻璃，没有这层就是一张平的蓝片 -->
        <!-- 斜向光照：左上亮、右下压深。用线性而不是径向 —— 径向在六边形里会读成一圈圆弧 -->
        <linearGradient id="vg-${id}" gradientUnits="userSpaceOnUse" x1="${f(-RX)}" y1="${f(-RY)}" x2="${f(RX)}" y2="${f(RY)}">
          <stop offset="0" stop-color="#ffffff" stop-opacity="${darkBase ? 0.16 : 0.12}"/>
          <stop offset="0.46" stop-color="#ffffff" stop-opacity="0"/>
          <stop offset="1" stop-color="#1d4a72" stop-opacity="${darkBase ? 0.26 : 0.15}"/>
        </linearGradient>
      </defs>
      <!-- 玻璃体：极淡一层冷蓝 + 自身色（保留「每颗装饰能自己改色」的约定） -->
      <polygon points="${outerPts}" fill="#dff1ff" opacity="${darkBase ? 0.16 : 0.10}"/>
      <polygon points="${outerPts}" fill="${c}" opacity="0.06"/>
      ${facets}
      <polygon points="${outerPts}" fill="url(#vg-${id})"/>
      <!-- 台面 -->
      <polygon points="${tablePts}" fill="url(#tb-${id})"/>
      <polygon points="${tablePts}" fill="none" stroke="${darkBase ? '#ffffff' : '#5c8cb8'}" stroke-opacity="${darkBase ? 0.44 : 0.52}" stroke-width="${f(Math.max(0.42, s * 0.014))}"/>
      <!-- 六条棱：台面角射向轮廓角 -->
      <g stroke="${WH}" stroke-opacity="${darkBase ? 0.50 : 0.56}" stroke-width="${f(Math.max(0.34, s * 0.010))}" stroke-linecap="round">
        ${idx.map(i => `<line x1="${f(T(i)[0])}" y1="${f(T(i)[1])}" x2="${f(V(i)[0])}" y2="${f(V(i)[1])}"/>`).join('')}
      </g>
      <!-- 外轮廓：暗边压形 + 亮线，左上腰缘再兜一线反光 -->
      <polygon points="${outerPts}" fill="none" stroke="${darkBase ? '#02121f' : '#4c7396'}" stroke-opacity="${darkBase ? 0.40 : 0.28}" stroke-width="${f(Math.max(0.4, s * 0.011))}"/>
      <polygon points="${outerPts}" fill="none" stroke="${WH}" stroke-opacity="${darkBase ? 0.52 : 0.50}" stroke-width="${f(Math.max(0.34, s * 0.011))}"/>
      <path d="M ${P(V(4))} L ${P(V(5))} L ${P(V(0))} L ${P(V(1))}" fill="none" stroke="#ffffff" stroke-opacity="${darkBase ? 0.34 : 0.40}" stroke-width="${f(Math.max(0.45, s * 0.014))}" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- 台面上的小块硬高光：清亮的一角，不用模糊，模糊会糊成雾 -->
      <polygon points="${[T(4), T(5), T(0)].map(P).join(' ')}" fill="#ffffff" opacity="${darkBase ? 0.30 : 0.26}"/>
      <polygon points="${[[-0.30, -0.14], [-0.08, -0.10], [-0.12, 0.04], [-0.28, 0.00]].map(q => P([q[0] * RX, q[1] * RY])).join(' ')}" fill="#ffffff" opacity="${darkBase ? 0.24 : 0.20}"/>
      <!-- 左上两块冠面里各切一小片近白的高光面：亮的地方要跳出来，但不能整片都亮 -->
      <polygon points="${[T(4), T(5), V(5), V(4)].map(P).join(' ')}" fill="#ffffff" opacity="${darkBase ? 0.26 : 0.20}" filter="url(#dotSoft)"/>
      <polygon points="${[T(5), T(0), V(0), V(5)].map(P).join(' ')}" fill="#ffffff" opacity="${darkBase ? 0.22 : 0.16}" filter="url(#dotSoft)"/>
      <!-- 右下那块冠面再压一层，六个面才有前后 -->
      <polygon points="${[T(1), T(2), V(2), V(1)].map(P).join(' ')}" fill="#3f6d9e" opacity="${darkBase ? 0.10 : 0.08}"/>
      <!-- 星芒：闪 -->
      <g transform="translate(${f(-s * 0.10)} ${f(-s * 0.06)})">
        <path d="M 0 ${f(-s * 0.26)} L ${f(s * 0.016)} ${f(-s * 0.020)} L ${f(s * 0.24)} 0 L ${f(s * 0.016)} ${f(s * 0.020)} L 0 ${f(s * 0.26)} L ${f(-s * 0.016)} ${f(s * 0.020)} L ${f(-s * 0.24)} 0 L ${f(-s * 0.016)} ${f(-s * 0.020)} Z"
          fill="${WH}" opacity="0.38">
          <animate attributeName="opacity" values="0.16;0.72;0.16" dur="3.6s" begin="${ph}s" repeatCount="indefinite"/>
        </path>
      </g>
    </g>`;
  }
  if (type === 'pearl') {
    // 珍珠是一个球：左上强光 → 中部本色 → 右下压暗 → 底缘一圈环境反光，
    // 再带一点极淡的粉 / 蓝晕彩，才不像一颗平贴的白圆片。
    const r = s * 0.50, g1 = `prl-${id}`, g2 = `prlv-${id}`;
    return at(`<defs>
        <radialGradient id="${g1}" cx="0.34" cy="0.28" r="0.82">
          <stop offset="0" stop-color="#ffffff" stop-opacity="0.96"/>
          <stop offset="0.07" stop-color="${shadeHex(c, 0.16)}"/>
          <stop offset="0.40" stop-color="${c}"/>
          <stop offset="0.72" stop-color="${shadeHex(c, -0.20)}"/>
          <stop offset="0.92" stop-color="${shadeHex(c, -0.36)}"/>
          <stop offset="1" stop-color="${shadeHex(c, -0.48)}"/>
        </radialGradient>
        <radialGradient id="${g2}" cx="0.72" cy="0.82" r="0.58">
          <stop offset="0" stop-color="#ffd9ee" stop-opacity="0.42"/>
          <stop offset="0.50" stop-color="#cfe0ff" stop-opacity="0.20"/>
          <stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <circle r="${f(r)}" fill="url(#${g1})"/>
      <circle r="${f(r)}" fill="url(#${g2})"/>
      <ellipse cx="${f(-r * 0.28)}" cy="${f(-r * 0.34)}" rx="${f(r * 0.30)}" ry="${f(r * 0.20)}" fill="#ffffff" opacity="0.95" transform="rotate(-22 ${f(-r * 0.28)} ${f(-r * 0.34)})"/>
      <circle cx="${f(-r * 0.34)}" cy="${f(-r * 0.38)}" r="${f(r * 0.09)}" fill="#ffffff"/>
      <path d="M ${f(-r * 0.62)} ${f(r * 0.46)} Q 0 ${f(r * 0.94)} ${f(r * 0.62)} ${f(r * 0.46)}" fill="none" stroke="#ffffff" stroke-opacity="0.32" stroke-width="${f(r * 0.10)}" stroke-linecap="round"/>
      <circle r="${f(r * 0.965)}" fill="none" stroke="${shadeHex(c, -0.44)}" stroke-opacity="0.20" stroke-width="${f(r * 0.08)}"/>`);
  }
  if (type === 'flower') {
    // 花瓣：靠花心那端压暗、边缘受光，每片都鼓起来；再沿瓣加一道亮脉，
    // 花蕊做成一颗小圆球 —— 五片花瓣才不是五个平椭圆。
    const g1 = `flw-${id}`, g2 = `flwc-${id}`;
    let p = '';
    for (let i = 0; i < 5; i++) {
      const a = i * Math.PI * 2 / 5 - Math.PI / 2;
      const px = Math.cos(a) * s * 0.30, py = Math.sin(a) * s * 0.30;
      p += `<ellipse cx="${f(px)}" cy="${f(py)}" rx="${f(s * 0.29)}" ry="${f(s * 0.35)}" fill="url(#${g1})" stroke="${lo}" stroke-opacity="0.48" stroke-width="${f(lw * 0.7)}" transform="rotate(${f(a * 180 / Math.PI + 90)} ${f(px)} ${f(py)})"/>`
        + `<path d="M ${f(px * 0.46)} ${f(py * 0.46)} L ${f(px * 1.46)} ${f(py * 1.46)}" stroke="#ffffff" stroke-opacity="0.34" stroke-width="${f(s * 0.045)}" stroke-linecap="round"/>`;
    }
    return at(`<defs>
        <radialGradient id="${g1}" cx="0.5" cy="0.5" r="0.56">
          <stop offset="0" stop-color="${shadeHex(c, -0.26)}"/>
          <stop offset="0.46" stop-color="${c}"/>
          <stop offset="1" stop-color="${shadeHex(c, 0.26)}"/>
        </radialGradient>
        <radialGradient id="${g2}" cx="0.36" cy="0.30" r="0.80">
          <stop offset="0" stop-color="#fff2bc"/>
          <stop offset="0.42" stop-color="#ffd66e"/>
          <stop offset="1" stop-color="#c8912f"/>
        </radialGradient>
      </defs>${p}<circle r="${f(s * 0.17)}" fill="url(#${g2})" stroke="#a97a26" stroke-opacity="0.55" stroke-width="${f(lw * 0.7)}"/>
      <circle cx="${f(-s * 0.055)}" cy="${f(-s * 0.06)}" r="${f(s * 0.052)}" fill="#ffffff" opacity="0.9"/>`);
  }
  if (type === 'bow') {
    // 蝴蝶结是四片叶 + 一颗球结：左上受光、右下入暗，上叶比下叶亮一档，
    // 叶与叶之间在结子处收进去 —— 这样才不是「两个平面三角形」。
    const g1 = `bwu-${id}`, g2 = `bwd-${id}`, g3 = `bwn-${id}`;
    const up = `M 0 0 C ${f(-s * 0.14)} ${f(-s * 0.26)} ${f(-s * 0.56)} ${f(-s * 0.48)} ${f(-s * 0.63)} ${f(-s * 0.22)}`
      + ` C ${f(-s * 0.68)} ${f(s * 0.02)} ${f(-s * 0.20)} ${f(s * 0.10)} 0 0 Z`;
    const dn = `M 0 0 C ${f(-s * 0.16)} ${f(s * 0.24)} ${f(-s * 0.56)} ${f(s * 0.46)} ${f(-s * 0.63)} ${f(s * 0.22)}`
      + ` C ${f(-s * 0.68)} ${f(-s * 0.02)} ${f(-s * 0.20)} ${f(-s * 0.10)} 0 0 Z`;
    const leaf = (d, fill, rot) =>
      `<path d="${d}" fill="url(#${fill})" stroke="${lo}" stroke-opacity="0.75" stroke-width="${f(lw * 0.85)}" stroke-linejoin="round"${rot ? ` transform="rotate(${rot})"` : ''}/>`;
    return at(`<defs>
        <linearGradient id="${g1}" x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0" stop-color="${shadeHex(c, 0.40)}"/>
          <stop offset="0.45" stop-color="${shadeHex(c, 0.10)}"/>
          <stop offset="1" stop-color="${shadeHex(c, -0.16)}"/>
        </linearGradient>
        <linearGradient id="${g2}" x1="0.1" y1="0" x2="0.9" y2="1">
          <stop offset="0" stop-color="${shadeHex(c, 0.02)}"/>
          <stop offset="0.5" stop-color="${shadeHex(c, -0.16)}"/>
          <stop offset="1" stop-color="${shadeHex(c, -0.34)}"/>
        </linearGradient>
        <radialGradient id="${g3}" cx="0.34" cy="0.28" r="0.82">
          <stop offset="0" stop-color="${shadeHex(c, 0.50)}"/>
          <stop offset="0.45" stop-color="${c}"/>
          <stop offset="1" stop-color="${shadeHex(c, -0.28)}"/>
        </radialGradient>
      </defs>
      ${leaf(up, g1)}${leaf(dn, g2)}
      <g transform="scale(-1 1)">${leaf(up, g1)}${leaf(dn, g2)}</g>
      <path d="M ${f(-s * 0.50)} ${f(-s * 0.24)} C ${f(-s * 0.58)} ${f(-s * 0.10)} ${f(-s * 0.56)} ${f(s * 0.06)} ${f(-s * 0.46)} ${f(s * 0.20)}"
        fill="none" stroke="#ffffff" stroke-opacity="0.34" stroke-width="${f(lw * 0.85)}" stroke-linecap="round"/>
      <path d="M ${f(s * 0.50)} ${f(-s * 0.24)} C ${f(s * 0.58)} ${f(-s * 0.10)} ${f(s * 0.56)} ${f(s * 0.06)} ${f(s * 0.46)} ${f(s * 0.20)}"
        fill="none" stroke="#ffffff" stroke-opacity="0.22" stroke-width="${f(lw * 0.8)}" stroke-linecap="round"/>
      <ellipse cx="0" cy="0" rx="${f(s * 0.16)}" ry="${f(s * 0.15)}" fill="url(#${g3})" stroke="${lo}" stroke-width="${f(lw * 0.8)}"/>
      <ellipse cx="${f(-s * 0.045)}" cy="${f(-s * 0.05)}" rx="${f(s * 0.046)}" ry="${f(s * 0.030)}" fill="#ffffff" opacity="0.78" transform="rotate(-20 ${f(-s * 0.045)} ${f(-s * 0.05)})"/>`);
  }
  if (type === 'moon') {
    // 月亮用遮罩挖：外圆减去一颗偏右的内圆，得到边缘饱满的月牙，
    // 面是斜向渐变（左上受光、右下入暗），内缘压亮边 —— 有厚度，不是一片扁色。
    const R = s * 0.50;
    const cutX = R * 0.36, cutR = R * 0.76;
    const g1 = `mn-${id}`, m1 = `mnm-${id}`, g2 = `mng-${id}`;
    return `<g transform="translate(${f(x)} ${f(y)})">
      <ellipse cx="${f(R * 0.04)}" cy="${f(R * 0.86)}" rx="${f(R * 0.74)}" ry="${f(R * 0.16)}" fill="#40242c" opacity="0.08"/>
      <ellipse cx="${f(-R * 0.04)}" cy="${f(R * 0.60)}" rx="${f(R * 0.58)}" ry="${f(R * 0.11)}" fill="#3a1d24" opacity="0.09"/>
      <defs>
        <linearGradient id="${g1}" x1="0.02" y1="0.06" x2="0.92" y2="0.96">
          <stop offset="0" stop-color="${shadeHex(c, 0.46)}"/>
          <stop offset="0.22" stop-color="${shadeHex(c, 0.20)}"/>
          <stop offset="0.52" stop-color="${c}"/>
          <stop offset="1" stop-color="${shadeHex(c, -0.38)}"/>
        </linearGradient>
        <radialGradient id="${g2}" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stop-color="#ffffff" stop-opacity="0.22"/>
          <stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
        </radialGradient>
        <mask id="${m1}">
          <rect x="${f(-R * 1.5)}" y="${f(-R * 1.5)}" width="${f(R * 3)}" height="${f(R * 3)}" fill="#ffffff"/>
          <circle cx="${f(cutX)}" cy="0" r="${f(cutR)}" fill="#000000"/>
        </mask>
      </defs>
      <circle r="${f(R * 1.5)}" fill="url(#${g2})"/>
      <g mask="url(#${m1})">
        <circle r="${f(R)}" fill="url(#${g1})"/>
        <circle r="${f(R * 0.985)}" fill="none" stroke="${shadeHex(c, -0.38)}" stroke-opacity="0.26" stroke-width="${f(R * 0.09)}"/>
        <!-- 边缘一圈亮线（被遮罩裁掉开口那半）：贴片的厚度反光 -->
        <circle r="${f(R * 0.972)}" fill="none" stroke="#ffffff" stroke-opacity="0.30" stroke-width="${f(R * 0.07)}"/>
      </g>
      <path d="M ${f(R * 0.06)} ${f(-R * 0.52)} L ${f(R * 0.14)} ${f(-R * 0.30)} L ${f(R * 0.40)} ${f(-R * 0.24)} L ${f(R * 0.14)} ${f(-R * 0.18)} L ${f(R * 0.06)} ${f(R * 0.04)} L ${f(-R * 0.02)} ${f(-R * 0.18)} L ${f(-R * 0.26)} ${f(-R * 0.24)} L ${f(-R * 0.02)} ${f(-R * 0.30)} Z"
        fill="#ffffff" opacity="0.92"/>
    </g>`;
  }
  return '';
}

// 甲面光影：建构出来的弧度
//   柱面渐变（中间一道反光脊、两侧收暗）+ 拱顶柔光 + 镜面窄高光
//   + 左右侧棱转折反光 + 甲尖厚边 + 甲根阴影 —— 一层层叠出立体，不是平涂
function nailSurface(w, h, strong) {
  const hw = w / 2, hh = h / 2;
  // 拱度倍率：只放大「明暗落差」，不改颜色本身 —— 加亮太多会像塑料，加暗才显得鼓
  const K = Math.min(1.8, Math.max(0.7, domeK()));
  const op = (strong ? 0.46 : 0.36) * K;
  const cx1 = (-w * 0.035).toFixed(2), cy1 = (-h * 0.04).toFixed(2);
  const cx2 = (-w * 0.19).toFixed(2), cy2 = (-h * 0.08).toFixed(2);
  // 侧棱：圆柱面翻到侧壁的那一线反光，两侧都有，弱到几乎看不出但一去掉就扁
  const side = (sx, rot) => {
    const sxp = (sx * hw * 0.76).toFixed(2);
    return `<ellipse cx="${sxp}" cy="${(h * 0.02).toFixed(2)}" rx="${(w * 0.075).toFixed(2)}" ry="${(h * 0.40).toFixed(2)}"
        fill="url(#apexGlow)" opacity="${((strong ? 0.22 : 0.14) * Math.min(K, 1.4)).toFixed(2)}" transform="rotate(${rot} ${sxp} ${(h * 0.02).toFixed(2)})"/>`;
  };
  // 建构的「脊」：中心凸起最高的一条，宽窄随甲片长度走，两端收细成尖 ——
  // 只用柱面渐变时中间是均匀的一片亮，看不出哪里最高；有了这条脊才有 apex。
  const ridge = (rx, ry, rot, o) =>
    `<ellipse cx="${(-w * 0.012).toFixed(2)}" cy="${(-h * 0.10).toFixed(2)}" rx="${(w * rx).toFixed(2)}" ry="${(h * ry).toFixed(2)}"
        fill="url(#apexGlow)" opacity="${((strong ? o * 1.35 : o) * Math.min(K, 1.5)).toFixed(2)}" transform="rotate(${rot} ${(-w * 0.012).toFixed(2)} ${(-h * 0.10).toFixed(2)})"/>`;
  return `<rect x="${(-hw).toFixed(2)}" y="${(-hh).toFixed(2)}" width="${w.toFixed(2)}" height="${h.toFixed(2)}" fill="url(#dome)" opacity="${((strong ? 1 : 0.85) * Math.min(K, 1.3)).toFixed(2)}"/>
    <rect x="${(-hw).toFixed(2)}" y="${(-hh).toFixed(2)}" width="${w.toFixed(2)}" height="${h.toFixed(2)}" fill="url(#buildCyl)" opacity="${op.toFixed(2)}"/>
    <rect x="${(-hw).toFixed(2)}" y="${(-hh).toFixed(2)}" width="${w.toFixed(2)}" height="${(h * 0.24).toFixed(2)}" fill="url(#edgeSheen)" opacity="${op.toFixed(2)}"/>
    <ellipse cx="0" cy="${(hh * 1.06).toFixed(2)}" rx="${(hw * 1.15).toFixed(2)}" ry="${(h * 0.26).toFixed(2)}" fill="url(#rootShade)" opacity="${(op * 1.05).toFixed(2)}"/>
    <ellipse cx="${cx1}" cy="${cy1}" rx="${(w * 0.20).toFixed(2)}" ry="${(h * 0.42).toFixed(2)}"
      fill="url(#apexGlow)" opacity="${((strong ? 0.34 : 0.22) * Math.min(K, 1.5)).toFixed(2)}" transform="rotate(-5 ${cx1} ${cy1})"/>
    ${ridge(0.125, 0.36, -2, 0.19)}${ridge(0.058, 0.26, -3, 0.16)}
    <!-- 镜面：沿甲面弧度走的一条亮线，两端收细，中间略弯 —— 建构甲最认这个 -->
    <path d="M ${(-w * 0.150).toFixed(2)} ${(-h * 0.38).toFixed(2)}
        C ${(-w * 0.210).toFixed(2)} ${(-h * 0.12).toFixed(2)} ${(-w * 0.190).toFixed(2)} ${(h * 0.06).toFixed(2)} ${(-w * 0.045).toFixed(2)} ${(h * 0.30).toFixed(2)}"
      fill="none" stroke="url(#specFade)" stroke-opacity="${((strong ? 0.58 : 0.46) * Math.min(K, 1.25)).toFixed(2)}" stroke-width="${(w * 0.042).toFixed(2)}"
      stroke-linecap="round" filter="url(#specSoft)"/>
    <!-- 镜面反光：真甲是随甲面弧度弯的一条，不是一根直白条 -->
    <path d="M ${(-w * 0.20).toFixed(2)} ${(-h * 0.40).toFixed(2)}
        C ${(-w * 0.31).toFixed(2)} ${(-h * 0.10).toFixed(2)} ${(-w * 0.30).toFixed(2)} ${(h * 0.08).toFixed(2)} ${(-w * 0.16).toFixed(2)} ${(h * 0.26).toFixed(2)}
        C ${(-w * 0.22).toFixed(2)} ${(h * 0.04).toFixed(2)} ${(-w * 0.24).toFixed(2)} ${(-h * 0.14).toFixed(2)} ${(-w * 0.14).toFixed(2)} ${(-h * 0.40).toFixed(2)} Z"
      fill="url(#apexGlow)" opacity="${((strong ? 0.34 : 0.24) * Math.min(K, 1.4)).toFixed(2)}"/>
    ${side(-1, -5)}${side(1, 5)}
    <rect x="${(-hw).toFixed(2)}" y="${(-hh).toFixed(2)}" width="${w.toFixed(2)}" height="${(h * 0.10).toFixed(2)}" fill="url(#tipLip)" opacity="${strong ? 0.62 : 0.44}"/>`;
}

// 没上色的甲片是「一片透明壳」：它几乎全透，立体感全靠折射 ——
// 中央的 apex 光脊、两侧翻下去的弧面暗边、甲尖那圈厚度亮边。
// 之前裸甲一个光影层都没画，等于只剩轮廓，所以才像一块平的塑料片。
function clearSurface(w, h, gloss) {
  const hw = w / 2, hh = h / 2;
  // 透明壳的「鼓」只能靠折射：中间透亮、两侧翻下去压暗、边缘一道急转折光。
  // k 上限卡住，再放大就发白像塑料。
  const k = Math.min(2.05, (gloss ? 1.25 : 1) * Math.min(1.75, Math.max(0.7, domeK())));
  const sideWall = (sgn, o) =>
    `<ellipse cx="${(sgn * hw * 0.845).toFixed(2)}" cy="${(h * 0.01).toFixed(2)}" rx="${(w * 0.086).toFixed(2)}" ry="${(h * 0.40).toFixed(2)}"
        fill="${sgn < 0 ? '#6b5044' : '#7a6053'}" opacity="${(o * k).toFixed(2)}" filter="url(#wallSoft)" transform="rotate(${sgn * 7} ${(sgn * hw * 0.845).toFixed(2)} ${(h * 0.01).toFixed(2)})"/>`;
  return `<rect x="${(-hw).toFixed(2)}" y="${(-hh).toFixed(2)}" width="${w.toFixed(2)}" height="${h.toFixed(2)}" fill="url(#dome)" opacity="${(0.26 * k).toFixed(2)}"/>
    <rect x="${(-hw).toFixed(2)}" y="${(-hh).toFixed(2)}" width="${w.toFixed(2)}" height="${h.toFixed(2)}" fill="url(#clearCyl)" opacity="${(0.62 * k).toFixed(2)}"/>
    <rect x="${(-hw).toFixed(2)}" y="${(-hh).toFixed(2)}" width="${w.toFixed(2)}" height="${h.toFixed(2)}" fill="url(#clearLong)" opacity="${(0.38 * k).toFixed(2)}"/>
    <!-- 中央的「窗光」高光带：建构甲认的就是这条从甲根往上走的宽反光，
         两端收、中间最亮 —— 只有它，甲面才不是一个均匀的浅色面 -->
    <ellipse cx="${(-w * 0.012).toFixed(2)}" cy="${(-h * 0.08).toFixed(2)}" rx="${(w * 0.150).toFixed(2)}" ry="${(h * 0.38).toFixed(2)}"
      fill="url(#apexGlow)" opacity="${(0.22 * k).toFixed(2)}" transform="rotate(-2 ${(-w * 0.012).toFixed(2)} ${(-h * 0.08).toFixed(2)})"/>
    <ellipse cx="${(-w * 0.008).toFixed(2)}" cy="${(-h * 0.08).toFixed(2)}" rx="${(w * 0.055).toFixed(2)}" ry="${(h * 0.26).toFixed(2)}"
      fill="url(#apexGlow)" opacity="${(0.36 * k).toFixed(2)}" transform="rotate(-3 ${(-w * 0.008).toFixed(2)} ${(-h * 0.08).toFixed(2)})"/>
    <path d="M ${(-w * 0.10).toFixed(2)} ${(-h * 0.34).toFixed(2)}
        C ${(-w * 0.15).toFixed(2)} ${(-h * 0.10).toFixed(2)} ${(-w * 0.14).toFixed(2)} ${(h * 0.06).toFixed(2)} ${(-w * 0.06).toFixed(2)} ${(h * 0.26).toFixed(2)}"
      fill="none" stroke="url(#specFade)" stroke-opacity="${(0.40 * k).toFixed(2)}" stroke-width="${(w * 0.044).toFixed(2)}"
      stroke-linecap="round" filter="url(#specSoft)"/>
    ${sideWall(-1, 0.16)}${sideWall(1, 0.16)}
    <rect x="${(-hw).toFixed(2)}" y="${(-hh).toFixed(2)}" width="${w.toFixed(2)}" height="${(h * 0.11).toFixed(2)}" fill="url(#tipLip)" opacity="${(0.42 * k).toFixed(2)}"/>
    <ellipse cx="0" cy="${(hh * 1.06).toFixed(2)}" rx="${(hw * 1.15).toFixed(2)}" ry="${(h * 0.28).toFixed(2)}" fill="url(#rootShade)" opacity="${(0.30 * k).toFixed(2)}"/>`;
}

// 同一页可能同时有工作台手图、成品卡、多张画廊缩略图。
// 裁剪/渐变 id 必须逐个唯一，否则浏览器会拿第一个 SVG 的 clipPath 去裁后面那张，
// 颜色就会画到不属于它的轮廓里（看起来像颜色露到指甲外面）。
let SVG_UID = 0;
function buildHandSVG(state, opt = {}) {
  const uid = 's' + (++SVG_UID) + '-';
  const interactive = !!opt.interactive;
  // 覆盖微调：每次渲染时读，probe 里能直接改 window.__3D 对比
  // 默认：整体再往左 1.8、宽度 +7% —— 像素实测甲片中心比本甲偏右约 1.8、
  // 且比本甲窄 5.6%，左边会露出一条本甲；加宽后左右各盖住一点点。
  const _t = tune3D();
  const FIT_DX = _t.dx == null ? -1.8 : +_t.dx;
  const FIT_WIDEN = _t.widen == null ? 1.07 : +_t.widen;
  const view = opt.focus ? HAND_FOCUS : HAND_VIEW;
  const showRing = !!opt.showRing;
  const sel = opt.selected || [true, true, true, true, true];
  const ext = state.ext || 'none';
  const extAdd = (EXTS.find(e => e.id === ext) || EXTS[0]).add;
  let defsGrad = '';
  let nails = '';

  FINGER_ORDER.forEach((key, idx) => {
    const f = FINGERS[key];
    const n = state.nails[key];
    // 甲床尺寸来自照片实测；甲片只往指尖方向加长，甲根位置不动
    const baseLen = f.len, baseWid = f.wid;
    const natural = NAIL_COVER;               // 盖住照片里自然甲的白色指尖（自由缘）
    let h = baseLen * natural * (1 + extAdd);
    // 拇指是侧视，指尖就在轮廓最外端：照常规加长，甲尖会在指尖上方悬出一截透明壳边。
    // 以短款实测值 hCap 为「与指尖齐平」的基准，三档按同一比例等比缩放 ——
    // 短款正好齐平，中款 / 长款缩掉同样比例的延长量，三档之间的长度差仍按原比例保留。
    // 甲根位置只由 baseLen 决定，收 h 不会把甲根往上带、露出本甲根部。
    // 本甲档不缩放：它本来就要盖到本甲自由缘（h ≈ 84.8），缩了会露出本甲甲尖。
    if (f.hCap && extAdd > 0) h *= f.hCap / (baseLen * natural * 1.10);
    // 拇指是侧视、又被手轮廓裁着，再加宽会从指尖侧面溢出去 —— 覆盖微调只给正面四指
    const w = baseWid * 1.045 * (key === 'thumb' ? 1 : FIT_WIDEN);
    // 沿指甲长轴向上（指尖方向）补偿一半；拇指侧视再按 dyAdj 往甲根落一点（本甲档不动）
    const dy = -(h - baseLen) / 2 + (extAdd > 0 && f.dyAdj ? f.dyAdj : 0);
    // 接缝（真甲游离线）在甲片局部坐标里的位置。
    // 贴甲片时要往下压 0.11 个甲床长：本甲甲尖本身是个圆弧，甲片从圆弧以下接出去，
    // 两侧才能对上本甲的侧壁，不会在甲尖两侧留一对"肩膀"。
    const seamY = h / 2 - baseLen * (extAdd > 0 ? 0.94 : 1);
    const freeY = Math.max(-h / 2 + h * 0.05, Math.min(h / 2 - h * 0.28, seamY));
    // 甲片在游离线处的真实半宽：渐变必须按这个宽度定位。
    // 之前用整个包围盒 ±w 铺 objectBoundingBox 渐变，而甲片只画到 ±ws，
    // 可见区域只吃到渐变中段 —— 这就是颜色/明暗一直对不上的根因。
    // 圆甲饱满、杏仁甲整体再收一点点：两者靠「半圆头 / 收窄曲线」+ 宽度差拉开区别。
    // 游离线半宽贴近本甲真实甲尖：甲片左右侧壁才包得住本甲，不会在两侧留斜切露边。
    const wsK = extAdd > 0 ? (state.shape === 'almond' ? 0.95 : 1.0) : 0.99;
    const wsL = (w / 2) * wsK;
    const wrapK = extAdd > 0 ? 1.01 : 1;   // 宽度已整体 +7%，这里不再额外外扩（否则压到甲沟）
    const d = nailPath(state.shape, w, h, { freeY, wsK, wrapK });
    // 涂色范围：底色跟着甲片走 —— 甲片贴多长，底色就涂多长。
    // 长度直接取甲片全长 h（不再按真甲长度固定），所以本甲档是参考图那种短椭圆，
    // 中款 / 长款会同步拉长，颜色边界始终落在甲片甲尖上，不会出现「甲片伸出去了、
    // 颜色还停在本甲」的错位。宽窄收 4% 留一圈壳边，甲尖圆拱、甲根向下凸成甲上皮弧，
    // 两侧不压甲沟皮肤；颜色、图案、装饰、壳边、选中虚线环一律裁在这条轮廓内。
    const bedH = h;
    const bedW = w * 1.0;
    const dPaint = refOvalPath(w, h, { bedH, bedW, shape: state.shape });
    const clipId = `${uid}clip-${idx}`;
    const paintClipId = `${uid}paintClip-${idx}`;
    const artClipId = `${uid}artClip-${idx}`;
    const painted = !!n.color;

    let fill = n.color;
    if (typeof n.color === 'string' && n.color.indexOf('grad:') === 0) {
      const parts = n.color.slice(5).split('|');
      defsGrad += `<linearGradient id="bg${uid}${idx}" x1="0" y1="0" x2="0.3" y2="1"><stop offset="0" stop-color="${parts[0]}"/><stop offset="1" stop-color="${parts[1] || parts[0]}"/></linearGradient>`;
      fill = `url(#bg${uid}${idx})`;
    }

    // 图案 / 装饰 / 高光按「颜色块」的尺寸作画，再整体平移到颜色块中心。
    // 若仍按整片甲片的 w,h 画，法式边会落在延长段上被整条裁掉、星星波点只剩半截。
    const patW = bedW, patH = bedH;
    // 每种图案有自己的颜色（按手指记），旧存档 / 画廊作品没有这个字段时回退到单色。
    const patColor = normHex(
      (n.patternColors && n.patternColors[n.pattern]) || n.patternColor,
      PATTERN_DEFAULT_COLORS[n.pattern] || '#fffdf8'
    );
    const pat = patternSVG(n.pattern, patColor, patW, patH, uid + idx, state.shape);
    // 每颗装饰带自己贴上去时的颜色，旧存档回退到该装饰的默认色。
    const decos = (n.decos || []).map((dec, j) =>
      decoSVG(dec.type, dec.nx, dec.ny, patW, patH, dec.color || DECO_DEFAULT_COLORS[dec.type], uid + idx + 'd' + j,
        (typeof n.color === 'string' && n.color.charAt(0) === '#' ? n.color : '#e6c6b6'))).join('');
    const extLen = h - baseLen * natural;     // 甲片伸出本甲的长度（兼容旧逻辑）
    // 甲片几何：甲根固定在 baseLen/2，照片甲床末端（游离线）在局部坐标 = h/2 - baseLen
    const bedTop = -h / 2;                    // 甲片最前端（局部坐标）
    const bedEnd = freeY;                     // 游离线位置：本甲甲床末端
    // 甲油不是一张纯色贴纸：甲尖受光略亮、靠近甲根压深，色块里才有「厚度」。
    // 幅度压在 ±10% 内 —— 颜色还是用户选的那一档，只是不再像卡通平涂。
    let fillPaint = fill;
    if (painted && typeof n.color === 'string' && n.color.charAt(0) === '#') {
      const pgid = `pol${uid}${idx}`;
      defsGrad += `<linearGradient id="${pgid}" gradientUnits="userSpaceOnUse" x1="0" y1="${bedTop.toFixed(2)}" x2="0" y2="${bedEnd.toFixed(2)}">
          <stop offset="0" stop-color="${shadeHex(fill, 0.06)}"/>
          <stop offset="0.32" stop-color="${shadeHex(fill, 0.02)}"/>
          <stop offset="0.74" stop-color="${fill}"/>
          <stop offset="1" stop-color="${shadeHex(fill, -0.06)}"/>
        </linearGradient>`;
      fillPaint = `url(#${pgid})`;
    }
    // 甲油压在本甲上会透一点甲床的血色上来（0.06~0.10），
    // 少了这层，颜色就是「一层贴在塑料片上的纯色」，这是最像插画的地方。
    let bedWarm = '';
    if (painted) {
      const m1 = `mot${uid}${idx}`, m2 = `mot2${uid}${idx}`, st = `streak${uid}${idx}`;
      defsGrad += `<radialGradient id="${m1}" cx="0.30" cy="0.28" r="0.62">
          <stop offset="0" stop-color="#ffffff" stop-opacity="0.055"/>
          <stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="${m2}" cx="0.74" cy="0.72" r="0.58">
          <stop offset="0" stop-color="${shadeHex(n.color, -0.30)}" stop-opacity="0.10"/>
          <stop offset="1" stop-color="${shadeHex(n.color, -0.30)}" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="${st}" gradientUnits="userSpaceOnUse" x1="${(-wsL * 0.55).toFixed(2)}" y1="0" x2="${(wsL * 0.55).toFixed(2)}" y2="0">
          <stop offset="0" stop-color="#ffffff" stop-opacity="0"/>
          <stop offset="0.34" stop-color="#ffffff" stop-opacity="0.05"/>
          <stop offset="0.46" stop-color="#ffffff" stop-opacity="0"/>
          <stop offset="0.58" stop-color="#1a0d09" stop-opacity="0.05"/>
          <stop offset="0.70" stop-color="#1a0d09" stop-opacity="0"/>
        </linearGradient>`;
      bedWarm = `<path d="${dPaint}" fill="#f0c9b4" opacity="0.085"/>
        <path d="${dPaint}" fill="url(#${m1})"/>
        <path d="${dPaint}" fill="url(#${m2})"/>
        <path d="${dPaint}" fill="url(#${st})"/>`;
    }
    // 底色之上再叠一层横向明暗：左中一道反光、两侧向甲沟收暗。
    // 图案 / 装饰画在它上面，所以颜色有弧度、图案仍然干净。
    let cylPaint = '';
    if (painted) {
      const cgid = `cylp${uid}${idx}`;
      // 两侧的暗部用「这颗甲色自己压暗」，不是叠一层深棕 ——
      // 否则粉色会被推向灰紫，深色又会发灰。
      const dk1 = (typeof n.color === 'string' && n.color.charAt(0) === '#') ? shadeHex(n.color, -0.34) : '#4a2418';
      const dk2 = (typeof n.color === 'string' && n.color.charAt(0) === '#') ? shadeHex(n.color, -0.18) : '#6b3a28';
      defsGrad += `<linearGradient id="${cgid}" gradientUnits="userSpaceOnUse" x1="${(-wsL).toFixed(2)}" y1="0" x2="${wsL.toFixed(2)}" y2="0">
          <stop offset="0" stop-color="${dk1}" stop-opacity="0.34"/>
          <stop offset="0.05" stop-color="#ffffff" stop-opacity="0.10"/>
          <stop offset="0.13" stop-color="#ffffff" stop-opacity="0.03"/>
          <stop offset="0.31" stop-color="#ffffff" stop-opacity="0.10"/>
          <stop offset="0.52" stop-color="#ffffff" stop-opacity="0.02"/>
          <stop offset="0.72" stop-color="${dk2}" stop-opacity="0.30"/>
          <stop offset="0.88" stop-color="${dk2}" stop-opacity="0.40"/>
          <stop offset="0.96" stop-color="#ffffff" stop-opacity="0.08"/>
          <stop offset="1" stop-color="${dk1}" stop-opacity="0.36"/>
        </linearGradient>`;
      cylPaint = `<path d="${dPaint}" fill="url(#${cgid})"/>`;
    }
    // 透明甲片：本甲原样透出，只从游离线往外铺一截同材质的甲。
    // 逐指实测的本甲甲尖 5 点色带，压暖一档后当作「透出来的甲色」；
    // 游离线处用甲床那档粉，往指尖逐档淡到透白，接缝才不会切成一条横带。
    // 横向剖面严格左右镜像，让甲片的中轴和本甲重合。
    const tipC = f.tip || ['#e8c8b8', '#f4d7c8', '#fbe3d6', '#fff1e8', '#fbe6da'];
    // 游离缘那一条比甲床白；延长段下面没有血色甲床，所以照它铺会显得盖了层白纱。
    // 整体压暖一档（G/B 各收一点），让甲片色贴近甲床，只保留微小的通透差。
    const warm = hx => {
      const n = parseInt(hx.slice(1), 16);
      const v = [Math.min(255, (n >> 16) + 1), Math.max(0, ((n >> 8) & 255) - 9), Math.max(0, (n & 255) - 12)];
      return '#' + v.map(x => x.toString(16).padStart(2, '0')).join('');
    };
    const tw = tipC.map(warm);
    // 中轴只留 ±5 级极淡起伏；两端不压暗，避免出现一圈深色甲沟（那样会像塑料贴片）。
    const lift = hx => {
      const n = parseInt(hx.slice(1), 16);
      const v = [Math.min(255, (n >> 16) + 2), Math.min(255, ((n >> 8) & 255) + 3), Math.min(255, (n & 255) + 3)];
      return '#' + v.map(x => x.toString(16).padStart(2, '0')).join('');
    };
    // 甲片是一片「透明壳」：从甲根到指尖把本甲整个罩住，本甲在壳里原样透出。
    // 壳面几乎全透（甲根 0.05）→ 游离线附近渐显甲色 → 指尖淡到透白；
    // 四周留一圈清晰折射边界定壳的轮廓，边缘不揉进甲沟的肉里。
    const base = tw[1], soft = lift(tw[1]);
    defsGrad += `<linearGradient id="bedExt${uid}${idx}" gradientUnits="userSpaceOnUse" x1="0" y1="${(bedEnd + h * 0.45).toFixed(2)}" x2="0" y2="${bedTop.toFixed(2)}">
        <stop offset="0" stop-color="${tw[1]}" stop-opacity="0.04"/>
        <stop offset="0.22" stop-color="${tw[1]}" stop-opacity="0.12"/>
        <stop offset="0.42" stop-color="${tw[1]}" stop-opacity="0.38"/>
        <stop offset="0.62" stop-color="${tw[2]}" stop-opacity="0.60"/>
        <stop offset="0.82" stop-color="${tw[3]}" stop-opacity="0.44"/>
        <stop offset="1" stop-color="#fffaf6" stop-opacity="0.32"/>
      </linearGradient>`;
    defsGrad += `<linearGradient id="cylExt${uid}${idx}" gradientUnits="userSpaceOnUse" x1="${(-wsL).toFixed(2)}" y1="0" x2="${wsL.toFixed(2)}" y2="0">
        <stop offset="0" stop-color="${tw[1]}" stop-opacity="0.30"/>
        <stop offset="0.20" stop-color="${base}" stop-opacity="0.24"/>
        <stop offset="0.38" stop-color="${soft}" stop-opacity="0.17"/>
        <stop offset="0.50" stop-color="${soft}" stop-opacity="0.17"/>
        <stop offset="0.62" stop-color="${soft}" stop-opacity="0.17"/>
        <stop offset="0.80" stop-color="${base}" stop-opacity="0.24"/>
        <stop offset="1" stop-color="${tw[1]}" stop-opacity="0.30"/>
      </linearGradient>`;
    const surface = nailSurface(patW, patH, state.gloss);
    // 选中虚线也裁在甲片轮廓内：一半描边画到轮廓外，会被看成「颜色漏出指甲」。
    // 涂色时跟着颜色那条轮廓走，避免虚线落在没上色的壳边上。
    const ringPath = painted ? dPaint : d;
    const ringClip = painted ? paintClipId : clipId;
    const ring = (showRing && sel[idx])
      ? `<g clip-path="url(#${ringClip})"><path d="${ringPath}" fill="none" stroke="#e5577f" stroke-width="4" stroke-dasharray="9 7" opacity="0.95"/></g>`
      : '';

    // 全站统一：不管裸甲还是涂色，都是同一片透明壳、同一圈折射边。
    // 之前涂色会换成「实心片 + 深色整圈描边」，那条硬边让涂色看起来像另一副指甲。
    // 现在涂色只是在同一片壳上上色，颜色、图案、装饰全部照旧。
    // 壳边只需画上半圈（甲根那段被甲上皮压着）；但涂色块要画完整一圈，
    // 否则描边被壳边的裁剪框在中间切断，两侧会留下两条竖线像接缝。
    const edgeOf = (pd, onPaint) => {
      const cid = onPaint ? paintClipId : `edge${uid}${idx}`;
      return `<g clip-path="url(#${cid})">
            <path d="${pd}" fill="none" stroke="#5d3320" stroke-opacity="${onPaint ? 0.05 : 0.05}" stroke-width="${onPaint ? 2.4 : 2.4}"/>
            <path d="${pd}" fill="none" stroke="${onPaint ? '#5d3320' : '#c9a190'}" stroke-opacity="${onPaint ? 0.11 : 0.24}" stroke-width="${onPaint ? 2.6 : 1.2}"/>
            <path d="${pd}" fill="none" stroke="#ffffff" stroke-opacity="${onPaint ? 0.02 : 0.15}" stroke-width="${onPaint ? 2.0 : 2.1}"/>
            <path d="${pd}" fill="none" stroke="#ffffff" stroke-opacity="${onPaint ? 0.05 : 0.0}" stroke-width="0.9" transform="scale(0.993)"/>
          </g>`;
    };
    const shellEdge = edgeOf(d, false);
    // 甲片压在皮肤上的一圈淡影：没有它，涂好的甲像一张贴纸浮在指头上
    const dropShadow = `<path d="${dPaint}" fill="#5a2f22" opacity="0.19" filter="url(#nailDrop)" transform="translate(0 1.8)"/>`;
    // 甲片厚度：把同一条轮廓往下错 2.6px 填成压暗的甲色，底色盖上后只在
    // 下缘 / 侧缘留出一道 2~3px 的「截面」—— 这是光疗甲看起来有厚度的地方。
    const thickC = painted
      ? (typeof n.color === 'string' && n.color.charAt(0) === '#' ? shadeHex(n.color, -0.30) : '#c98d89')
      : '#e0b8a6';
    // 只往甲尖方向错 1.3px：甲根那一段本来被甲上皮压住，看不到截面。
    const edgeThick = `<path d="${dPaint}" fill="${thickC}" opacity="${painted ? 0.50 : 0.42}" transform="translate(0 -2.0)"/>`;

    // 整片透明壳：本甲段几乎全透、延长段渐显甲色；壳的侧缘与指尖是一圈清晰折射边，
    // 与甲沟的肉明确分开 —— 是「包住本甲」，不是「和肉融合」。
    // 涂色时底色铺满整片甲片，仍保留壳的透光底色，但不再画壳边：外扩的壳边会
    // 在颜色块两侧露出两条竖直白线，看着像把指甲切成三段。
    // 壳什么时候画：只要不是「本甲档」就画。之前用 extLen>0.5 判断，
    // 短款与指尖齐平后 extLen≈0，壳整片消失 —— 等于没贴甲片，还谈什么建构。
    const shellOn = ext !== 'none';
    const shellRects = shellOn ? `
          <rect x="${(-w).toFixed(2)}" y="${(-h / 2 - 2).toFixed(2)}" width="${(w * 2).toFixed(2)}" height="${(h + 4).toFixed(2)}" fill="url(#bedExt${uid}${idx})"/>
          <rect x="${(-w).toFixed(2)}" y="${(-h / 2 - 2).toFixed(2)}" width="${(w * 2).toFixed(2)}" height="${(h + 4).toFixed(2)}" fill="url(#cylExt${uid}${idx})"/>` : '';
    const shellPaint = shellOn ? `<g clip-path="url(#${clipId})">${shellRects}</g>` : '';
    const shell = shellOn ? `<g clip-path="url(#${clipId})">${shellRects}${shellEdge}</g>` : '';
    // 侧壁（厚度）：光疗甲最立体的线索不是中间多亮，而是「边缘那一圈立面」——
    // 轮廓内侧一条压暗的窄带（甲面转向侧壁的阴影），紧贴边缘再补一线亮光（侧壁受光）。
    // 没有这两圈，甲面不管怎么加渐变都是平的。
    const hw = w / 2;
    const wallDk = painted
      ? (typeof n.color === 'string' && n.color.charAt(0) === '#' ? shadeHex(n.color, -0.46) : '#4a2418')
      : '#5b463c';
    // 只在左右两侧做，不做整圈：整圈描边会变成一条咖色卡通边（甲尖和甲根不该有）。
    const wall = `<ellipse cx="${(-hw * 0.88).toFixed(2)}" cy="0" rx="${(w * 0.12).toFixed(2)}" ry="${(h * 0.46).toFixed(2)}"
        fill="${wallDk}" opacity="${painted ? 0.24 : 0.17}" filter="url(#dotSoft)"/>
      <ellipse cx="${(hw * 0.88).toFixed(2)}" cy="0" rx="${(w * 0.12).toFixed(2)}" ry="${(h * 0.46).toFixed(2)}"
        fill="${wallDk}" opacity="${painted ? 0.19 : 0.13}" filter="url(#dotSoft)"/>
      <ellipse cx="${(-hw * 0.93).toFixed(2)}" cy="0" rx="${(w * 0.042).toFixed(2)}" ry="${(h * 0.44).toFixed(2)}"
        fill="#ffffff" opacity="${painted ? 0.15 : 0.30}" filter="url(#dotSoft)"/>
      <ellipse cx="${(hw * 0.93).toFixed(2)}" cy="0" rx="${(w * 0.036).toFixed(2)}" ry="${(h * 0.42).toFixed(2)}"
        fill="#ffffff" opacity="${painted ? 0.09 : 0.18}" filter="url(#dotSoft)"/>`;
    // 侧壁暗带：把甲片轮廓往里描一圈粗边、再模糊开 —— 它跟着甲型走（圆弧处也贴边），
    // 这是「甲面转到侧面」的那道阴影。比椭圆更服帖，也不会在甲尖留一道硬边。
    const sideWallBand = `<g clip-path="url(#band${uid}${idx})">
        <path d="${dPaint}" fill="none" stroke="${wallDk}" stroke-opacity="${painted ? 0.24 : 0.17}"
          stroke-width="${(w * 0.12).toFixed(2)}" filter="url(#wallSoft)"/>
      </g>`;
    let body = '';
    if (painted) {
      // 三层各管各的：底色铺满甲片轮廓；图案 / 装饰 / 甲面光影另用一条往里收 1.5% 的
      // 裁剪框，保证绝不会有一笔颜色或贴片压到甲沟皮肤、也不会越过甲尖；最后才是细边。
      body = shellPaint + `<g clip-path="url(#${paintClipId})">
          <path d="${dPaint}" fill="${fillPaint}"/>
          ${bedWarm}
          ${cylPaint}
        </g>
        <g clip-path="url(#${artClipId})">${pat}${decos}${surface}${sideWallBand}${wall}</g>
        ${edgeOf(dPaint, true)}
`;
    } else if (shellOn) {
      // 裸甲片：壳 + 一层弧面折射（apex 光脊 / 两侧翻边 / 甲尖厚边），
      // 与涂色版共用同一套轮廓裁剪，光影不会溢到皮肤上。
      body = shell + `<g clip-path="url(#${artClipId})">${clearSurface(patW, patH, state.gloss)}${sideWallBand}${wall}</g>`;
    } else {
      // 本甲：照片里的指甲本身已经够真（甲床、白边、反光都在），不再叠任何东西
      body = '';
    }

    // 甲片整体左移：像素实测甲片中心比照片本甲中心偏右约 1px；
    // 现在还要再往左贴一点（用户：甲片左边没盖满本甲），偏移量由 FIT_DX 微调后定值。
    const alignX = shellOn ? (-1 + (key === 'thumb' ? 0 : FIT_DX)) : 0;
    // 壳边只画到甲根上方就收住（甲根那段本来被甲上皮压着），不画成一整圈描边。
    // 边缘是清晰的一道光，不是被模糊进肉里的柔边 —— 本甲被「包」在壳里面。
    // 拇指是侧着的：指甲在横向被透视压扁，甲片必须一起压，否则就是一块正面的板贴在侧面。
    const sx = f.sx || 1;
    // 甲片全部裁进「手的外轮廓」里：照片上手是实拍的，指甲一定长在轮廓内，
    // 所以壳边、底色、图案都不可能再跑到皮肤外/白底上（这正是「悬空、没贴住」的来源）。
    // 唯一例外是延长段：把甲尖以外那截单独放行，延长才能伸出去。
    const cosR = Math.cos(f.rot * Math.PI / 180), sinR = Math.sin(f.rot * Math.PI / 180);
    const xf = (lx, ly) => {
      const X = sx * lx, Y = ly + dy;
      return [((f.cx + alignX) + X * cosR - Y * sinR).toFixed(2),
              (f.cy + X * sinR + Y * cosR).toFixed(2)];
    };
    // 只有拇指要这层裁剪：它是侧视，甲面窄、周围全是弧面，壳边最容易飘出去。
    // 其余四指正对镜头，本来就在轮廓内，套上反而会把甲尖切出硬边。
    const fitId = key === 'thumb' ? `fit${uid}${idx}` : '';
    let extPoly = '';
    if (fitId && extLen > 0.5) {
      const pad = 6, yA = seamY + 2, yB = -h / 2 - pad, xw = w * 0.78;
      extPoly = `<path d="M${xf(-xw, yB).join(' ')}L${xf(xw, yB).join(' ')}L${xf(xw, yA).join(' ')}L${xf(-xw, yA).join(' ')}Z"/>`;
    }
    if (fitId) defsGrad += `<clipPath id="${fitId}" clipPathUnits="userSpaceOnUse"><path d="${HAND_SIL}"/>${extPoly}</clipPath>`;
    nails += (fitId ? `<g clip-path="url(#${fitId})">` : '') + `<g transform="translate(${(f.cx + alignX).toFixed(2)} ${f.cy}) rotate(${f.rot}) scale(${sx} 1) translate(0 ${dy.toFixed(2)})">
      <defs>
        <clipPath id="${clipId}"><path d="${d}"/></clipPath>
        <clipPath id="${paintClipId}"><path d="${dPaint}"/></clipPath>
        <clipPath id="${artClipId}"><path d="${dPaint}" transform="scale(0.985)"/></clipPath>
        <clipPath id="edge${uid}${idx}"><rect x="${(-w - 10).toFixed(2)}" y="${(bedTop - 10).toFixed(2)}" width="${(w * 2 + 20).toFixed(2)}" height="${(bedEnd + h * 0.30 - bedTop + 10).toFixed(2)}"/></clipPath>
        <!-- 只留甲面中段：侧壁暗带只画左右两侧，不画甲尖和甲根（否则整圈描边像卡通勾边） -->
        <clipPath id="band${uid}${idx}"><rect x="${(-w).toFixed(2)}" y="${(-h * 0.33).toFixed(2)}" width="${(w * 2).toFixed(2)}" height="${(h * 0.66).toFixed(2)}"/></clipPath>
      </defs>
      ${dropShadow}${body}${ring}
      ${interactive ? `<ellipse cx="0" cy="0" rx="${Math.max(w * 0.85, 30)}" ry="${Math.max(h * 0.62, 34)}" fill="transparent" class="nail-hit" data-key="${key}" style="cursor:pointer"/>` : ''}
    </g>` + (fitId ? '</g>' : '');
  });

  return `<svg viewBox="${view.x} ${view.y} ${view.w} ${view.h}" class="hand-svg" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <!-- 建构：甲面的柱面弧度（反光脊偏左，两侧收暗） -->
      <linearGradient id="buildCyl" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#5b2f1e" stop-opacity="0.19"/>
        <stop offset="0.06" stop-color="#ffffff" stop-opacity="0.07"/>
        <stop offset="0.26" stop-color="#ffffff" stop-opacity="0.09"/>
        <stop offset="0.47" stop-color="#ffffff" stop-opacity="0.48"/>
        <stop offset="0.58" stop-color="#ffffff" stop-opacity="0.09"/>
        <stop offset="0.78" stop-color="#5b2f1e" stop-opacity="0.13"/>
        <stop offset="0.92" stop-color="#5b2f1e" stop-opacity="0.18"/>
        <stop offset="1" stop-color="#4c2818" stop-opacity="0.23"/>
      </linearGradient>
      <!-- 反光带沿长度两端淡出：一条两端齐平的白条会像记号笔画的 -->
      <linearGradient id="specFade" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffffff" stop-opacity="0"/>
        <stop offset="0.20" stop-color="#ffffff" stop-opacity="1"/>
        <stop offset="0.62" stop-color="#ffffff" stop-opacity="0.86"/>
        <stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
      </linearGradient>
      <filter id="specSoft" x="-40%" y="-20%" width="180%" height="140%">
        <feGaussianBlur stdDeviation="0.75"/>
      </filter>
      <!-- 甲面是一块「穹顶」，不是圆柱：横向弯、纵向也弯，最高点在甲面前 1/3（建构的 apex） -->
      <radialGradient id="dome" cx="0.50" cy="0.34" r="0.58">
        <stop offset="0" stop-color="#ffffff" stop-opacity="0.15"/>
        <stop offset="0.40" stop-color="#ffffff" stop-opacity="0.03"/>
        <stop offset="0.72" stop-color="#4a3428" stop-opacity="0.11"/>
        <stop offset="1" stop-color="#4a3428" stop-opacity="0.22"/>
      </radialGradient>
      <!-- 裸甲片（没上色）的横向弧面：两侧边缘是折射亮线，往中间翻下去 -->
      <linearGradient id="clearCyl" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#ffffff" stop-opacity="0.22"/>
        <stop offset="0.05" stop-color="#6f5a50" stop-opacity="0.21"/>
        <stop offset="0.12" stop-color="#ffffff" stop-opacity="0.05"/>
        <stop offset="0.34" stop-color="#ffffff" stop-opacity="0.02"/>
        <stop offset="0.42" stop-color="#ffffff" stop-opacity="0.12"/>
        <stop offset="0.46" stop-color="#ffffff" stop-opacity="0.50"/>
        <stop offset="0.54" stop-color="#ffffff" stop-opacity="0.44"/>
        <stop offset="0.60" stop-color="#ffffff" stop-opacity="0.07"/>
        <stop offset="0.68" stop-color="#ffffff" stop-opacity="0.01"/>
        <stop offset="0.66" stop-color="#6f5a50" stop-opacity="0.10"/>
        <stop offset="0.81" stop-color="#6f5a50" stop-opacity="0.17"/>
        <stop offset="0.90" stop-color="#6f5a50" stop-opacity="0.13"/>
        <stop offset="0.96" stop-color="#ffffff" stop-opacity="0.18"/>
        <stop offset="1" stop-color="#6f5a50" stop-opacity="0.21"/>
      </linearGradient>
      <!-- 裸甲片纵向：apex 在中前段最亮，甲尖带一圈厚度亮边，甲根压暗 -->
      <linearGradient id="clearLong" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffffff" stop-opacity="0.10"/>
        <stop offset="0.20" stop-color="#ffffff" stop-opacity="0.02"/>
        <stop offset="0.32" stop-color="#ffffff" stop-opacity="0.08"/>
        <stop offset="0.55" stop-color="#ffffff" stop-opacity="0.03"/>
        <stop offset="0.86" stop-color="#6f5a50" stop-opacity="0.08"/>
        <stop offset="1" stop-color="#6f5a50" stop-opacity="0.14"/>
      </linearGradient>
      <!-- 甲尖厚边：最后一道边缘的透光，让甲片有「厚度」而不是一张贴片 -->
      <linearGradient id="tipLip" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffffff" stop-opacity="0.22"/>
        <stop offset="0.5" stop-color="#ffffff" stop-opacity="0.08"/>
        <stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
      </linearGradient>
      <!-- 建构的 apex 反光：柔边，不是一条硬白条 -->
      <radialGradient id="apexGlow" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stop-color="#ffffff" stop-opacity="0.78"/>
        <stop offset="0.48" stop-color="#ffffff" stop-opacity="0.26"/>
        <stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
      </radialGradient>
      <!-- 指尖一截的透光（甲片有厚度，尖端会亮一点） -->
      <linearGradient id="edgeSheen" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffffff" stop-opacity="0.15"/>
        <stop offset="0.42" stop-color="#ffffff" stop-opacity="0.07"/>
        <stop offset="1" stop-color="#ffffff" stop-opacity="0"/>
      </linearGradient>
      <!-- 甲根被甲上皮压住的阴影 -->
      <linearGradient id="rootShade" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#5d2c1d" stop-opacity="0"/>
        <stop offset="0.55" stop-color="#5d2c1d" stop-opacity="0.08"/>
        <stop offset="1" stop-color="#5d2c1d" stop-opacity="0.42"/>
      </linearGradient>
      <filter id="nailDrop" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="1.6"/>
      </filter>
      <!-- 甲油表面的微颗粒：真胶面从来不是一块纯平的色，缩到正常尺寸也是靠它不像矢量图 -->
      <filter id="dotSoft" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="0.32"/>
      </filter>
      <!-- 侧壁暗带要柔：硬边会变成两条灰胶带，柔开才是弧面转下去的过渡 -->
      <filter id="wallSoft" x="-45%" y="-20%" width="190%" height="140%">
        <feGaussianBlur stdDeviation="2.2"/>
      </filter>
      <!-- 手部照片的肤色：整体提亮一点、去掉一点黄 → 更白更透，和甲片更协调 -->
      <filter id="skinTone" x="-2%" y="-2%" width="104%" height="104%" color-interpolation-filters="sRGB">
        <feColorMatrix type="saturate" values="0.88"/>
        <feColorMatrix type="matrix" values="1.06 0 0 0 0.013
                                             0 1.055 0 0 0.013
                                             0 0 1.05 0 0.016
                                             0 0 0 1 0"/>
      </filter>
      ${defsGrad}
    </defs>
    <image href="${HAND_IMG}" x="0" y="0" width="1024" height="1536" preserveAspectRatio="none" filter="url(#skinTone)"/>
    ${nails}

  </svg>`;
}

// ---- 状态 ----
let wbState = null;
let wbTarget = 'all';
let wbStep = 0;
let wbActiveDeco = null;
let wbPatternColor = '#fffdf8';     // 兼容旧存档：当前图案颜色
let wbPatternColors = Object.assign({}, PATTERN_DEFAULT_COLORS); // 每种图案各自的当前颜色
let wbDecoColors = Object.assign({}, DECO_DEFAULT_COLORS);       // 每种装饰各自的当前颜色
let wbSelectedDeco = null;          // {key, idx}：正在给某一颗已贴装饰单独改色
let wbCustomBase = '#e63950';       // 自定义底色取色器当前值
let wbCustomPattern = '#e63950';    // 自定义图案色取色器当前值
let wbCustomDeco = '#e63950';       // 自定义装饰色取色器当前值
let colorEditSnapshot = null;       // 拖动取色器前的一次状态快照，供撤销用
let wbHistory = [];
let lastFinish = null;
let wbCuring = false;

function defaultState() {
  const nails = {};
  // 默认就展示定稿的透明壳甲片：贴上中款、不涂色（实色会把透明壳盖住）。
  // 想看本甲原样，在第 ① 步点「本甲」即可；第 ② 步再选底色。
  FINGER_ORDER.forEach(k => { nails[k] = { color: null, fam: null, pattern: 'none', patternColor: '#fffdf8', patternColors: {}, decos: [] }; });
  return { shape: 'round', ext: 'mid', nails, gloss: false };
}

function initWorkbench(cust) {
  if (!cust) cust = currentCustomer || customers[0];
  currentCustomer = cust;
  wbState = defaultState();
  wbTarget = 'all';
  wbStep = 0;
  wbActiveDeco = null;
  wbPatternColor = '#fffdf8';
  wbPatternColors = Object.assign({}, PATTERN_DEFAULT_COLORS);
  wbDecoColors = Object.assign({}, DECO_DEFAULT_COLORS);
  wbSelectedDeco = null;
  colorEditSnapshot = null;
  wbHistory = [];
  renderWorkbench();
  showSection('workbench');
}

function startManicure() {
  closeModal();
  initWorkbench(currentCustomer);
}

function leaveWorkbench() { showSection('customers'); }

function pushHistory() {
  wbHistory.push(JSON.stringify(wbState));
  if (wbHistory.length > 60) wbHistory.shift();
}

function wbUndo() {
  if (!wbHistory.length) { toast('没有可以撤销的操作啦'); return; }
  wbState = JSON.parse(wbHistory.pop());
  renderHand();
  renderPanel();
}

// ---- 渲染 ----
function renderWorkbench() {
  if (!currentCustomer) currentCustomer = customers[0];
  const cust = currentCustomer;
  document.getElementById('wb-cust').innerHTML = `
    <img src="${cust.img}" alt="${cust.name}">
    <div><div class="wc-name">${cust.name}</div><div class="wc-tags">${cust.tags.join(' · ')}</div></div>`;
  renderSteps();
  renderHand();
  renderPanel();
  updateNav();
}

function renderSteps() {
  document.getElementById('wb-steps').innerHTML = STEP_NAMES.map((name, i) => {
    const cls = i === wbStep ? 'active' : (i < wbStep ? 'done' : '');
    return `<div class="wb-step ${cls}"><b>${i + 1}</b>${name}</div>`;
  }).join('');
}

function renderHand() {
  const sel = FINGER_ORDER.map(k => wbTarget === 'all' || k === wbTarget);
  const showRing = wbTarget !== 'all' && (wbStep === 1 || wbStep === 2);
  const interactive = wbStep >= 1 && wbStep <= 3;
  document.getElementById('wb-hand').innerHTML = buildHandSVG(wbState, { interactive, showRing, selected: sel, focus: true });
  document.querySelectorAll('#wb-hand .nail-hit').forEach(el => {
    el.addEventListener('click', () => {
      const key = el.dataset.key;
      if (wbStep === 3) placeDeco(key);
      else setTarget(key);
    });
  });
}

function targetRow() {
  const parts = [`<button class="tbtn ${wbTarget === 'all' ? 'active' : ''}" onclick="setTarget('all')">全部</button>`];
  FINGER_ORDER.forEach(k => {
    parts.push(`<button class="tbtn ${wbTarget === k ? 'active' : ''}" onclick="setTarget('${k}')">${FINGERS[k].label}</button>`);
  });
  return `<div class="target-row">${parts.join('')}</div>`;
}

function shapeIcon(shape) {
  const d = nailPath(shape, 30, 36, { icon: true });
  return `<svg viewBox="-19 -22 38 44" width="34" height="40"><path d="${d}" fill="#f3bcc6" stroke="#c98f78" stroke-width="1.1"/></svg>`;
}

function renderPanel() {
  const panel = document.getElementById('wb-panel');
  const cust = currentCustomer;

  if (wbStep === 0) {
    panel.innerHTML = `
      <h3>① 修甲型</h3>
      <p class="p-sub">先挑甲型，再决定要不要贴甲片、贴多长。甲型决定指尖的轮廓，甲片决定长度。</p>
      <div class="shape-chips">
        ${SHAPES.map(s => `<button class="shape-chip ${wbState.shape === s.id ? 'active' : ''}" onclick="pickShape('${s.id}')">${shapeIcon(s.id)}${s.name}</button>`).join('')}
      </div>
      <p class="p-sub" style="margin-top:16px">指甲长度</p>
      <div class="ext-chips">
        ${EXTS.map(e => `<button class="ext-chip ${(wbState.ext || 'none') === e.id ? 'active' : ''}" onclick="pickExt('${e.id}')">${e.name}</button>`).join('')}
      </div>
      <div class="deco-note">💡 店主提示：${shapeTip()}${extTip()}</div>`;
    updateNav();
    return;
  }

  if (wbStep === 1) {
    panel.innerHTML = `
      <h3>② 涂底色</h3>
      <p class="p-sub">选一个底色。默认五指一起涂，点指甲可以只改那一颗。</p>
      ${targetRow()}
      ${PALETTE.map(g => `
        <div class="pal-group"><span>${g.group}</span><div class="swatches">
          ${g.colors.map(c => `<div class="swatch ${isColorActive(c.hex) ? 'active' : ''}" style="background:${c.hex}" title="${c.name}" onclick="pickColor('${c.hex}','${c.fam}')"></div>`).join('')}
        </div></div>`).join('')}
      <div class="pal-group"><span>渐变</span><div class="swatches">
        <div class="swatch grad ${isColorActive(GRAD.hex) ? 'active' : ''}" title="渐变" onclick="pickColor('${GRAD.hex}','${GRAD.fam}')"></div>
      </div></div>
      <div class="pal-group"><span>自定义底色 · 任意颜色</span>
        <div class="custom-color">
          <input type="color" value="${wbCustomBase}" aria-label="自定义底色"
            onfocus="colorEditSnapshot = null;"
            oninput="liveCustomColor(this.value, 'base')"
            onchange="endCustomColor(this.value, 'base')">
          <span>点色块调出取色器，选完立刻涂到${wbTarget === 'all' ? '全部指甲' : '选中的那一颗'}。</span>
        </div>
      </div>`;
    updateNav();
    return;
  }

  if (wbStep === 2) {
    const pid = currentPatternId();
    const pname = (PATTERNS.find(p => p.id === pid) || {}).name || '图案';
    const cur = activePatternColor();
    panel.innerHTML = `
      <h3>③ 画图案</h3>
      <p class="p-sub">先选图案，再给<b>这个图案</b>挑颜色。每种图案的颜色各自记着，切回来不会丢。</p>
      ${targetRow()}
      <div class="chips" style="margin-bottom:16px">
        ${PATTERNS.map(p => `<button class="chip ${isPatternActive(p.id) ? 'active' : ''}" onclick="pickPattern('${p.id}')">${p.name}</button>`).join('')}
      </div>
      <div class="pal-group"><span>「${pname}」的颜色 · 白 / 黄 / 粉红 / 红 / 蓝 / 绿 / 灰黑 / 纯黑</span><div class="swatches">
        ${PATTERN_COLORS.map(c => `<div class="swatch ${cur.toLowerCase() === c.toLowerCase() ? 'active' : ''}" style="background:${c}" onclick="pickPatternColor('${c}')"></div>`).join('')}
      </div></div>
      <div class="pal-group"><span>自定义颜色 · 任意颜色</span>
        <div class="custom-color">
          <input type="color" value="${cur}" aria-label="自定义图案颜色"
            onfocus="colorEditSnapshot = null;"
            oninput="liveCustomColor(this.value, 'pattern')"
            onchange="endCustomColor(this.value, 'pattern')">
          <span>只改「${pname}」，涂到${wbTarget === 'all' ? '全部指甲' : '选中的那一颗'}；换别的图案还能再选别的色。</span>
        </div>
      </div>
      <div class="deco-note">💡 ${patternTip()}<br>图案全部裁在指甲里面，不会画到皮肤或甲片外面。</div>`;
    updateNav();
    return;
  }

  if (wbStep === 3) {
    const dtype = wbActiveDeco || DECOS[0].id;
    const dname = (DECOS.find(d => d.id === dtype) || {}).name || '装饰';
    const cur = activeDecoColor();
    panel.innerHTML = `
      <h3>④ 贴装饰</h3>
      <p class="p-sub">选装饰 → 挑它的颜色 → 点指甲贴上。每颗都记住自己贴上去时的颜色，可以先贴红的、换个色再贴蓝的。</p>
      <div class="chips">
        ${DECOS.map(d => `<button class="chip ${wbActiveDeco === d.id ? 'active' : ''}" onclick="pickDeco('${d.id}')">${d.name}</button>`).join('')}
      </div>
      ${targetRow()}
      <div class="pal-group"><span>${wbSelectedDeco ? '选中那颗装饰' : '「' + dname + '」'}的颜色 · 白 / 黄 / 粉红 / 红 / 蓝 / 绿 / 灰黑 / 纯黑</span><div class="swatches">
        ${PATTERN_COLORS.map(c => `<div class="swatch ${cur.toLowerCase() === c.toLowerCase() ? 'active' : ''}" style="background:${c}" onclick="pickDecoColor('${c}')"></div>`).join('')}
      </div></div>
      <div class="pal-group"><span>自定义装饰颜色 · 任意颜色</span>
        <div class="custom-color">
          <input type="color" value="${cur}" aria-label="自定义装饰颜色"
            onfocus="colorEditSnapshot = null;"
            oninput="liveCustomColor(this.value, 'deco')"
            onchange="endCustomColor(this.value, 'deco')">
          <span>${wbSelectedDeco ? '只改选中的这一颗' : '改新贴的，以及' + (wbTarget === 'all' ? '全部指甲上' : '这颗指甲上') + '已贴的同款装饰'}。</span>
        </div>
      </div>
      ${decoChips()}
      <div class="deco-note">💡 点上面已贴的小圆点可以单独给那一颗换色；装饰也裁在指甲里，不会贴到皮肤上。当前已贴 <b>${totalDecos()}</b> 颗。</div>`;
    updateNav();
    return;
  }

  // step 4
  panel.innerHTML = `
    <h3>⑤ 照灯封层</h3>
    <p class="p-sub">最后一步，把做好的美甲放进光疗灯里照一照，让甲油彻底干透、亮起来。</p>
    <div class="cure-box">
      <div class="lamp-art">💡</div>
      <p>照灯后指甲会变得透亮有光泽，<br>然后就能看到作品成品卡啦。</p>
      <button class="big-btn" onclick="cure()">照灯封层 ✨</button>
      <div class="cure-hint">不满意？可以先点「上一步」回去改。</div>
    </div>`;
  updateNav();
}

function shapeTip() {
  const map = {
    round: '圆甲最百搭，外缘整段是圆的，温柔又好打理。',
    square: '方圆甲指尖是平的、两角圆润，干净利落，显手整洁。',
    almond: '杏仁甲两侧收窄、顶端圆弧，显手指修长，优雅不老气。'
  };
  return map[wbState.shape];
}

function patternTip() {
  const pref = PREF[currentCustomer.id];
  const nice = pref.patterns.map(id => (PATTERNS.find(p => p.id === id) || {}).name).filter(Boolean);
  return `我觉得${currentCustomer.name}会喜欢 ${nice.join('、')} 这类感觉～`;
}

function isColorActive(hex) {
  const keys = wbTarget === 'all' ? FINGER_ORDER : [wbTarget];
  return keys.every(k => wbState.nails[k].color === hex);
}
function isPatternActive(id) {
  const keys = wbTarget === 'all' ? FINGER_ORDER : [wbTarget];
  return keys.every(k => wbState.nails[k].pattern === id);
}
function totalDecos() {
  return FINGER_ORDER.reduce((a, k) => a + wbState.nails[k].decos.length, 0);
}

// 「当前图案」以作用目标为准：全部时看中指，单指时看选中的那一颗。
function activeFingerKey() { return wbTarget === 'all' ? FINGER_ORDER[2] : wbTarget; }
function currentPatternId() {
  const n = wbState.nails[activeFingerKey()];
  return (n && n.pattern) || 'none';
}
function activePatternColor() {
  const n = wbState.nails[activeFingerKey()], pid = currentPatternId();
  return normHex((n.patternColors && n.patternColors[pid]) || n.patternColor,
                 PATTERN_DEFAULT_COLORS[pid] || '#fffdf8');
}
function activeDecoColor() {
  if (wbSelectedDeco) {
    const d = (wbState.nails[wbSelectedDeco.key].decos || [])[wbSelectedDeco.idx];
    if (d) return normHex(d.color, DECO_DEFAULT_COLORS[d.type] || '#ffffff');
  }
  const t = wbActiveDeco || DECOS[0].id;
  return normHex(wbDecoColors[t], DECO_DEFAULT_COLORS[t]);
}
// 已贴装饰列表：点一颗就单独给那一颗改色，颜色小圆点显示它自己的颜色。
function decoChips() {
  const items = [];
  FINGER_ORDER.forEach(k => {
    (wbState.nails[k].decos || []).forEach((d, i) => {
      if (items.length >= 18) return;
      const name = (DECOS.find(x => x.id === d.type) || {}).name || d.type;
      const col = normHex(d.color, DECO_DEFAULT_COLORS[d.type] || '#ffffff');
      const sel = wbSelectedDeco && wbSelectedDeco.key === k && wbSelectedDeco.idx === i;
      items.push(`<button class="chip ${sel ? 'active' : ''}" title="${FINGERS[k].label} · ${name}" onclick="selectDeco('${k}',${i})"><i style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${col};border:1px solid #e6c9d4;margin-right:5px;vertical-align:-1px"></i>${name}</button>`);
    });
  });
  if (!items.length && !wbSelectedDeco) return '';
  if (wbSelectedDeco) items.unshift('<button class="chip" onclick="clearSelectedDeco()">取消选中</button>');
  return `<div class="pal-group"><span>已贴装饰 · 点一颗单独换色（共 ${totalDecos()} 颗）</span><div class="chips">${items.join('')}</div></div>`;
}

// ---- 操作 ----
function setTarget(key) {
  wbTarget = key;
  renderHand();
  renderPanel();
}

function pickShape(id) { pushHistory(); wbState.shape = id; renderHand(); renderPanel(); }
function pickExt(id) { pushHistory(); wbState.ext = id; renderHand(); renderPanel(); }
function extTip() {
  const m = {
    none: ' 你现在是本甲，最自然、打字最方便。',
    short: ' 短款甲片只延长一点点，日常也不碍事。',
    mid: ' 中款长度刚刚好，显手长又不夸张。',
    long: ' 长款很出片，但要小心别磕到哦。'
  };
  return m[wbState.ext || 'none'];
}

function pickColor(hex, fam) {
  pushHistory();
  const keys = wbTarget === 'all' ? FINGER_ORDER : [wbTarget];
  keys.forEach(k => { wbState.nails[k].color = hex; wbState.nails[k].fam = fam; });
  renderHand();
  renderPanel();
}

function pickPattern(id) {
  pushHistory();
  const keys = wbTarget === 'all' ? FINGER_ORDER : [wbTarget];
  keys.forEach(k => {
    const n = wbState.nails[k];
    if (!n.patternColors) n.patternColors = {};
    n.pattern = id;
    // 切回这个图案时恢复它上次的颜色，没设过就用该图案的当前默认色。
    n.patternColor = n.patternColors[id] || wbPatternColors[id] || PATTERN_DEFAULT_COLORS[id] || '#fffdf8';
  });
  wbCustomPattern = activePatternColor();
  renderHand();
  renderPanel();
}

function pickPatternColor(c) {
  pushHistory();
  const pid = currentPatternId();
  wbPatternColors[pid] = c;
  wbPatternColor = c;
  wbCustomPattern = c;
  const keys = wbTarget === 'all' ? FINGER_ORDER : [wbTarget];
  keys.forEach(k => {
    const n = wbState.nails[k];
    if (!n.patternColors) n.patternColors = {};
    n.patternColors[pid] = c;
    n.patternColor = c;
  });
  renderHand();
  renderPanel();
}

// 自定义取色器：拖动时实时改手图但不重绘面板（否则取色器会失焦），
// 编辑结束时把「编辑前」的快照压入历史，撤销一次就能退回。
function colorFam(hex) {
  const r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
  const lum = 0.299 * r + 0.587 * g + 0.114 * b;
  if (lum < 95) return 'deep';
  if (lum > 205) return 'nude';
  return 'candy';
}
function liveCustomColor(hex, which) {
  if (!colorEditSnapshot) colorEditSnapshot = JSON.stringify(wbState);
  if (which === 'base') wbCustomBase = hex;
  else if (which === 'deco') wbCustomDeco = hex;
  else wbCustomPattern = hex;
  const keys = wbTarget === 'all' ? FINGER_ORDER : [wbTarget];
  keys.forEach(k => {
    const n = wbState.nails[k];
    if (which === 'base') {
      n.color = hex;
      n.fam = colorFam(hex);
    } else if (which === 'pattern') {
      if (!n.patternColors) n.patternColors = {};
      n.patternColors[n.pattern] = hex;
      n.patternColor = hex;
    }
  });
  if (which === 'pattern') { wbPatternColors[currentPatternId()] = hex; wbPatternColor = hex; }
  if (which === 'deco') applyDecoColor(hex);
  renderHand();
}
function endCustomColor(hex, which) {
  liveCustomColor(hex, which);
  if (colorEditSnapshot) {
    wbHistory.push(colorEditSnapshot);
    if (wbHistory.length > 60) wbHistory.shift();
    colorEditSnapshot = null;
  }
  renderPanel();
}

function pickDeco(id) {
  wbActiveDeco = id;
  wbSelectedDeco = null;
  wbCustomDeco = wbDecoColors[id] || DECO_DEFAULT_COLORS[id];
  renderPanel();
}
function pickDecoColor(c) {
  pushHistory();
  wbCustomDeco = c;
  applyDecoColor(c);
  renderHand();
  renderPanel();
}
// 改色范围：选中某一颗 → 只改它；否则改「当前装饰类型」的预设，并同步已贴的同款。
function applyDecoColor(hex) {
  if (wbSelectedDeco) {
    const d = (wbState.nails[wbSelectedDeco.key].decos || [])[wbSelectedDeco.idx];
    if (d) d.color = hex;
    return;
  }
  const type = wbActiveDeco || DECOS[0].id;
  wbDecoColors[type] = hex;
  const keys = wbTarget === 'all' ? FINGER_ORDER : [wbTarget];
  keys.forEach(k => (wbState.nails[k].decos || []).forEach(d => {
    if (d.type === type) d.color = hex;
  }));
}
function selectDeco(key, idx) {
  const d = (wbState.nails[key].decos || [])[idx];
  wbSelectedDeco = { key, idx };
  wbTarget = key;
  if (d) {
    wbActiveDeco = d.type;
    wbCustomDeco = normHex(d.color, DECO_DEFAULT_COLORS[d.type]);
  }
  renderHand();
  renderPanel();
}
function clearSelectedDeco() { wbSelectedDeco = null; renderPanel(); }

function placeDeco(key) {
  if (!wbActiveDeco) { toast('先在右边选一个装饰哦'); return; }
  const n = wbState.nails[key];
  if (n.decos.length >= 6) { toast('这颗指甲贴满啦'); return; }
  pushHistory();
  // 装饰放大后预设点之间要拉开：上中一颗、左右各一颗、下中一颗，错开摆放，
  // 不会两颗叠在一起，也都留在甲面中段（甲根弧、甲尖圆拱都切不到）。
  const presets = [[0, -0.17], [-0.18, 0.06], [0.18, 0.09], [0, 0.22], [-0.17, -0.25], [0.17, -0.23], [0, 0.01]];
  const p = presets[Math.min(n.decos.length, presets.length - 1)];
  n.decos.push({
    type: wbActiveDeco, nx: p[0], ny: p[1],
    color: normHex(wbDecoColors[wbActiveDeco], DECO_DEFAULT_COLORS[wbActiveDeco])
  });
  renderHand();
  renderPanel();
}

function wbNext() {
  if (wbCuring) return;
  if (wbStep < 4) { wbStep++; wbTarget = 'all'; wbSelectedDeco = null; renderSteps(); renderHand(); renderPanel(); }
  else cure();
}
function wbPrev() {
  if (wbCuring) return;
  if (wbStep > 0) { wbStep--; wbTarget = 'all'; wbSelectedDeco = null; renderSteps(); renderHand(); renderPanel(); }
  else leaveWorkbench();
}
function updateNav() {
  const next = document.getElementById('wb-next');
  const prev = document.getElementById('wb-prev');
  if (!next) return;
  next.textContent = wbStep === 4 ? '照灯封层 ✨' : '下一步 →';
  prev.textContent = wbStep === 0 ? '← 返回' : '上一步';
}

// ---- 照灯 + 成品 ----
function cure() {
  if (wbCuring) return;
  wbCuring = true;
  const lamp = document.getElementById('wb-lamp');
  lamp.classList.add('show');
  setTimeout(() => {
    lamp.classList.remove('show');
    wbState.gloss = true;
    renderHand();
    openFinish();
    wbCuring = false;
  }, 1500);
}

function computeScore() {
  const pref = PREF[currentCustomer.id];
  const fams = FINGER_ORDER.map(k => wbState.nails[k].fam);
  const uniq = [...new Set(fams)];
  const pat = wbState.nails[FINGER_ORDER[2]].pattern; // 以中指为准
  const decoCount = totalDecos();
  const decoTypes = [...new Set(FINGER_ORDER.flatMap(k => wbState.nails[k].decos.map(d => d.type)))];

  let s = 0;
  if (uniq.some(f => pref.hues.includes(f))) s += 2;
  if (pref.hues.includes(fams[2])) s += 1;
  if (pref.patterns.includes(pat)) s += 2;
  if (decoCount > 0) { if (decoCount <= pref.deco) s += 1; else s -= 1; }
  if (decoTypes.some(t => pref.decoLike.includes(t))) s += 1;

  const stars = s >= 5 ? 3 : (s >= 3 ? 2 : 1);
  return { stars, s, pat, uniq, decoCount, decoTypes };
}

function designName(res) {
  const famName = { nude: '奶杏', candy: '糖彩', morandi: '雾霭', deep: '夜色', metal: '星河' };
  const patName = { none: '纯色', french: '法式', dots: '波点', check: '格纹', stars: '星语', cateye: '猫眼', marble: '大理石' };
  const domFam = wbState.nails[FINGER_ORDER[2]].fam;
  return `「${famName[domFam] || '温柔'}${patName[res.pat] || ''}」`;
}

function finishComment(res) {
  const pref = PREF[currentCustomer.id];
  const cust = currentCustomer;
  const colorMatch = res.uniq.some(f => pref.hues.includes(f));
  const patMatch = pref.patterns.includes(res.pat);
  if (res.stars >= 3) {
    return `太懂${cust.name}了！这款${colorMatch ? '配色' : ''}${patMatch ? '图案' : ''}完全贴合她「${cust.tags[0]}」的气质，她会开心到转圈～`;
  }
  if (res.stars === 2) {
    return `挺不错的！${colorMatch ? '颜色很衬她。' : '颜色可以再贴近她一点。'}${patMatch ? '图案也对味。' : '图案还能更贴合她的风格。'}再微调一下就更完美啦。`;
  }
  return `嗯…这款好像不太像${cust.name}的菜。她喜欢的是「${cust.tags.join('、')}」，要不参考一下重新调调？`;
}

function openFinish() {
  const res = computeScore();
  const name = designName(res);
  const starsHtml = [0, 1, 2].map(i => `<span class="${i < res.stars ? '' : 'off'}">★</span>`).join('');
  document.getElementById('finish-stars').innerHTML = starsHtml;
  document.getElementById('finish-name').textContent = name;
  document.getElementById('finish-sub').textContent = `${currentCustomer.name} · ${currentCustomer.role}`;
  document.getElementById('finish-comment').textContent = finishComment(res);
  document.getElementById('finish-preview').innerHTML = buildHandSVG(
    Object.assign({}, wbState, { gloss: true }),
    { selected: [false, false, false, false, false] }
  );
  lastFinish = {
    id: 'w' + Date.now() + Math.floor(Math.random() * 1000),
    customerId: currentCustomer.id,
    customerName: currentCustomer.name,
    role: currentCustomer.role,
    name,
    stars: res.stars,
    shape: wbState.shape,
    pat: res.pat,
    date: new Date().toLocaleDateString('zh-CN'),
    state: JSON.parse(JSON.stringify(wbState))
  };
  document.getElementById('finish-modal').classList.add('show');
}

function closeFinish(event) {
  if (event && event.target.id !== 'finish-modal') return;
  document.getElementById('finish-modal').classList.remove('show');
}

/* ============================================================
   作品画廊（localStorage）
   ============================================================ */
const GAL_KEY = 'shinyNailGallery_v1';

function loadGallery() {
  try { return JSON.parse(localStorage.getItem(GAL_KEY) || '[]'); }
  catch (e) { return []; }
}
function saveGallery(list) {
  try { localStorage.setItem(GAL_KEY, JSON.stringify(list)); }
  catch (e) { toast('保存失败，存储空间可能满了'); }
}

function saveToGallery() {
  if (!lastFinish) return;
  const list = loadGallery();
  list.unshift(lastFinish);
  saveGallery(list);
  document.getElementById('finish-modal').classList.remove('show');
  toast('已收入作品画廊 ♡');
}

function deleteWork(id) {
  const list = loadGallery().filter(x => x.id !== id);
  saveGallery(list);
  renderGallery();
}

function renderGallery() {
  const grid = document.getElementById('gallery-grid');
  const list = loadGallery();
  if (!list.length) {
    grid.innerHTML = `<div class="gal-empty" style="grid-column:1/-1"><span class="ge-icon">🖼️</span>画廊还是空的<br>去「今日客人」里为一位客人做款美甲吧～</div>`;
    return;
  }
  grid.innerHTML = list.map(item => `
    <div class="gal-card">
      <button class="gal-del" onclick="deleteWork('${item.id}')" title="删除">✕</button>
      <div class="gal-hand">${buildHandSVG(item.state, { selected: [false, false, false, false, false] })}</div>
      <h4>${item.name}</h4>
      <div class="gal-who">为 ${item.customerName} 设计</div>
      <div class="gal-stars">${'★'.repeat(item.stars)}${'☆'.repeat(3 - item.stars)}</div>
      <div class="gal-date">${item.date}</div>
    </div>`).join('');
}

/* ---- 轻提示 ---- */
let toastTimer = null;
function toast(msg) {
  let el = document.querySelector('.toast');
  if (!el) { el = document.createElement('div'); el.className = 'toast'; document.body.appendChild(el); }
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 1800);
}

/* ---- 启动 ---- */
renderCustomers();
startKeeperTalk();
document.querySelectorAll('.nav-btn').forEach(b => b.addEventListener('click', () => showSection(b.dataset.target)));
