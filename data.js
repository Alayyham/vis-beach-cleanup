// Shared event data + site geometry. Edit here, then run `node render.mjs` to rebuild every file.
window.VIS = {
  event: {
    nameAr: 'رؤيتنا شاطئٌ أنظف',
    nameEn: '',
    taglineAr: 'نظافة شواطئنا مسؤولية مشتركة',
    dateAr: 'السبت 12 ديسمبر 2026',
    dateEn: 'Saturday 12 December 2026',
    dayAr: 'عمل تطوعي بيئي',
    dayEn: '',
    placeAr: 'كورنيش حي الأندلس',
    placeEn: 'Hay Al-Andalus Corniche',
    // Still to confirm: leave as null and the print shows a highlighted blank.
    timeAr: 'التجمع 8:00 صباحاً · الانطلاق 8:30',
    meetAr: 'الشاطئ خلف مجسم «أنا أحب طرابلس»',
  },
  school: {
    ar: 'مدرسة ڤيجن الدولية', en: 'Vision International School',
    web: 'www.vis.ly', mail: 'info@vis.ly',
  },
  colors: {
    navy: '#24338A', deep: '#18235F', blue: '#2F6FDE', red: '#E8101A', gold: '#F2B92B',
    purple: '#8478B0', green: '#62B44F', orange: '#E56B2A', cyan: '#4BB8DE', lred: '#C8232B', yellow: '#F5C518',
  },
  // Site outline traced from the satellite view, in metres. +x = east, +y = north. Origin = middle of the site.
  // (Scale bar: 100 m ≈ 360 px on the marked screenshot.)
  site: (() => {
    const px = [[185,775],[240,742],[330,790],[450,850],[560,893],[660,905],[760,880],[860,830],[930,786],[972,798],[986,838],[905,905],[848,962],[806,1050],[796,1150],[800,1250],[808,1395],[790,1448],[752,1462],[722,1424],[690,1340],[640,1240],[580,1140],[522,1052],[440,962],[340,882],[252,833],[196,812]];
    const k = 1 / 3.6, cx = 650, cy = 1010;
    const m = ([x, y]) => [+((x - cx) * k).toFixed(1), +(-(y - cy) * k).toFixed(1)];
    return {
      outline: px.map(m),
      entry: m([522, 1050]),          // the one way in (red arrow)
      building: { c: m([675, 1100]), w: 22, d: 32 },
      armTips: { west: m([215, 785]), ne: m([960, 815]), south: m([772, 1440]) },
      exits: [m([700, 1350]), m([768, 1440])],   // side ways out along the south arm
      picnic: m([640, 950]),                      // centre-north, behind the cove beach
      road: [m([-150, 620]), m([0, 735]), m([200, 860]), m([380, 975]), m([470, 1060]), m([535, 1190]), m([600, 1370]), m([660, 1520]), m([800, 1625]), m([1050, 1770]), m([1250, 1880])],
    };
  })(),
};

// Zones: three arms + a picnic/base circle in the middle. Same geometry feeds the 3D model and the brochure map.
VIS.zones = (() => {
  const deg = Math.PI / 180;
  const wedge = (a0, a1, R = 400) => { const p = [[0, 0]]; for (let a = a0; a <= a1 + 0.01; a += 4) p.push([R * Math.cos(a * deg), R * Math.sin(a * deg)]); return p; };
  return [
    { id: 'A', ar: 'المنطقة أ', en: 'Zone A · West arm', color: '#4BB8DE', poly: wedge(92, 219), label: [-78, 38] },
    { id: 'B', ar: 'المنطقة ب', en: 'Zone B · North-east arm', color: '#62B44F', poly: wedge(-21, 92), label: [55, 32] },
    { id: 'C', ar: 'المنطقة ج', en: 'Zone C · South arm', color: '#E56B2A', poly: wedge(219, 339), label: [24, -78] },
  ];
})();
VIS.picnicR = 26;
