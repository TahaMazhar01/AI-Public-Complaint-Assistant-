/* ============================================================
   PORTAL STRINGS
   The citizen pages added when the site was split in two, and
   the staff admin. Kept apart from the core dictionaries so the
   split reads as one change; mounted on them as `portal`, so
   t.portal.* is typed and checked exactly like every other key.
   ============================================================ */

export const portalEn = {
  escalatedReason:
    "Raised to {p} ({label}) because {n} other people reported the same problem nearby.",

  nav: {
    report: "Report a problem",
    myComplaint: "My complaint",
    map: "Live map",
    help: "Help",
  },

  footer: {
    emergency: "Emergency? Call Rescue 1122 or Police 15 first. Awaaz is not an emergency service.",
    staff: "Staff sign-in",
    about: "Awaaz files complaints with Lahore's civic authorities on your behalf.",
  },

  lookup: {
    eyebrow: "My complaint",
    title: "Check on your complaint.",
    lead: "Enter the tracking number from your receipt. No account and no password: the number is all you need.",
    placeholder: "e.g. AWZ-LHR-2612-1001",
    submit: "Check",
    notFound: "No complaint has the number “{q}”.",
    notFoundHint: "Check each letter and digit against your receipt, or scan the code printed on it.",
    whereEyebrow: "Where to find your number",
    whereBody:
      "It is on the receipt shown the moment your complaint is filed, and inside the square code on it. Scanning that code opens your complaint directly.",
    recentEyebrow: "Recently fixed in Lahore",
    recentEmpty: "Nothing has been closed in the last few days.",
    fixedIn: "fixed in {n}h",
    reportNew: "Report a new problem",
  },

  case: {
    trackAnother: "Check another complaint",
    stepsEyebrow: "Where it stands",
    steps: {
      routed: "Sent to department",
      acknowledged: "Accepted",
      in_progress: "Team working",
      resolved: "Fixed",
    },
    rejected: "The department closed this complaint as outside its remit.",
    othersCount:
      "{n} other people reported the same problem here. All of these reports are handled together as one case.",
  },

  help: {
    eyebrow: "Help",
    title: "Help and helplines.",
    lead: "Awaaz takes civic complaints: water, sewerage, rubbish, roads, power, gas, lights and more. For danger to life, call a helpline first.",
    emergencyEyebrow: "In an emergency, call now",
    lines: {
      rescue: "Rescue: ambulance, fire, accident",
      police: "Police",
      fire: "Fire brigade",
      edhi: "Edhi ambulance",
      wasa: "WASA: water and sewerage",
      lesco: "LESCO: electricity",
      sngpl: "SNGPL: gas leaks and supply",
    },
    howEyebrow: "How it works",
    how: [
      {
        title: "Tell us",
        body: "Speak or type in Urdu, Roman Urdu or English. Add a photo or your location if you can.",
      },
      {
        title: "We file it",
        body: "Awaaz names the problem, sends it to the department responsible, and sets a deadline.",
      },
      {
        title: "Follow it",
        body: "Keep your tracking number. Check on it any time under “My complaint”.",
      },
    ],
    whatEyebrow: "What you can report",
    faqEyebrow: "Questions",
    faq: [
      {
        q: "Do I need an account?",
        a: "No. Nobody signs in to report a problem. You only need the tracking number to follow it.",
      },
      {
        q: "I cannot read or write well. Can I still complain?",
        a: "Yes. Press “Speak” and talk the way you would to a neighbour. Awaaz writes the formal complaint for you.",
      },
      {
        q: "How long will it take?",
        a: "Each problem has a service deadline, shown on your receipt. Urgent hazards get hours; minor faults get days.",
      },
      {
        q: "Someone else already reported the same problem.",
        a: "Report it anyway. Reports of the same problem in the same place are joined into one case, and more reporters raise its priority.",
      },
      {
        q: "I lost my tracking number.",
        a: "Report the problem again. If it matches the earlier report, both are joined to the same case.",
      },
    ],
  },

  auth: {
    eyebrow: "Staff only",
    title: "Staff sign-in",
    lead: "For officers of the departments that receive complaints. Citizens never need to sign in.",
    username: "Username",
    password: "Password",
    submit: "Sign in",
    invalid: "That username and password do not match.",
    locked: "Too many attempts. Try again in {n} minutes.",
    notConfigured:
      "Staff sign-in is not set up on this server. Set ADMIN_USERNAME and ADMIN_PASSWORD in the environment.",
    backToPublic: "Back to the public site",
    signOut: "Sign out",
  },

  admin: {
    title: "Admin",
    nav: {
      overview: "Overview",
      queue: "Dispatch queue",
      register: "Case register",
      authorities: "Authorities",
      map: "Live map",
    },
    overview: {
      heading: "Overview",
      attention: "Needs attention now",
      attentionEmpty: "Nothing critical or past deadline. Good.",
      viewQueue: "Open the dispatch queue",
      last7: "Reports received, last 7 days",
      byCategory: "Most reported problems",
      byStatus: "Cases by status",
      byAuthority: "Most overdue authorities",
      noOverdue: "No authority is past deadline.",
      reports: "{n} reports",
    },
    register: {
      heading: "Case register",
      lead: "Every report received, including those merged into another case.",
      status: "Status",
      priority: "Priority",
      authority: "Authority",
      any: "Any",
      open: "Open",
      includeMerged: "Include merged reports",
      apply: "Apply",
      reset: "Reset",
      count: "{n} of {total} reports",
      merged: "Merged",
      colFiled: "Filed",
      colStatus: "Status",
      empty: "No report matches these filters.",
    },
    authorities: {
      heading: "Authorities",
      lead: "How each department is keeping up with the complaints routed to it. Merged reports count once, on their case.",
      colAuthority: "Authority",
      colTotal: "Cases",
      colOpen: "Open",
      colOverdue: "Past deadline",
      colResolved: "Resolved",
      colMedian: "Median close",
      colOnTime: "Closed on time",
      queue: "Queue",
    },
  },
};

export type PortalDictionary = typeof portalEn;

/* اردو */
export const portalUr: PortalDictionary = {
  escalatedReason:
    "ترجیح بڑھا کر {p} ({label}) کر دی گئی کیونکہ قریب ہی {n} اور لوگوں نے یہی مسئلہ رپورٹ کیا ہے۔",

  nav: {
    report: "شکایت درج کریں",
    myComplaint: "میری شکایت",
    map: "لائیو نقشہ",
    help: "مدد",
  },

  footer: {
    emergency: "ہنگامی صورتحال؟ پہلے ریسکیو 1122 یا پولیس 15 پر کال کریں۔ آواز ہنگامی سروس نہیں ہے۔",
    staff: "عملے کا لاگ اِن",
    about: "آواز آپ کی طرف سے لاہور کے شہری اداروں میں شکایت درج کرتا ہے۔",
  },

  lookup: {
    eyebrow: "میری شکایت",
    title: "اپنی شکایت کا حال دیکھیں۔",
    lead: "اپنی رسید پر لکھا ٹریکنگ نمبر درج کریں۔ نہ اکاؤنٹ چاہیے نہ پاس ورڈ، بس نمبر کافی ہے۔",
    placeholder: "مثلاً AWZ-LHR-2612-1001",
    submit: "دیکھیں",
    notFound: "«{q}» نمبر کی کوئی شکایت نہیں ملی۔",
    notFoundHint: "اپنی رسید سے ہر حرف اور ہندسہ ملا لیں، یا اس پر چھپا کوڈ اسکین کریں۔",
    whereEyebrow: "نمبر کہاں ملے گا",
    whereBody:
      "شکایت درج ہوتے ہی جو رسید دکھائی جاتی ہے، نمبر اسی پر ہے، اور اس پر بنے چوکور کوڈ میں بھی۔ کوڈ اسکین کرنے سے آپ کی شکایت سیدھی کھل جاتی ہے۔",
    recentEyebrow: "لاہور میں حال ہی میں حل ہونے والے مسائل",
    recentEmpty: "پچھلے چند دنوں میں کوئی کیس بند نہیں ہوا۔",
    fixedIn: "{n} گھنٹے میں حل",
    reportNew: "نیا مسئلہ درج کریں",
  },

  case: {
    trackAnother: "کوئی اور شکایت دیکھیں",
    stepsEyebrow: "شکایت کس مرحلے پر ہے",
    steps: {
      routed: "محکمے کو بھیج دی گئی",
      acknowledged: "قبول کر لی گئی",
      in_progress: "ٹیم کام کر رہی ہے",
      resolved: "حل ہو گیا",
    },
    rejected: "محکمے نے یہ شکایت اپنے دائرۂ کار سے باہر قرار دے کر بند کر دی۔",
    othersCount:
      "{n} اور لوگوں نے یہاں یہی مسئلہ رپورٹ کیا ہے۔ یہ سب رپورٹیں ایک ہی کیس کے طور پر نمٹائی جا رہی ہیں۔",
  },

  help: {
    eyebrow: "مدد",
    title: "مدد اور ہیلپ لائنز۔",
    lead: "آواز شہری شکایات لیتا ہے: پانی، سیوریج، کوڑا، سڑکیں، بجلی، گیس، اسٹریٹ لائٹس وغیرہ۔ جان کو خطرہ ہو تو پہلے ہیلپ لائن پر کال کریں۔",
    emergencyEyebrow: "ہنگامی صورتحال میں ابھی کال کریں",
    lines: {
      rescue: "ریسکیو: ایمبولینس، آگ، حادثہ",
      police: "پولیس",
      fire: "فائر بریگیڈ",
      edhi: "ایدھی ایمبولینس",
      wasa: "واسا: پانی اور سیوریج",
      lesco: "لیسکو: بجلی",
      sngpl: "سوئی گیس: لیکیج اور فراہمی",
    },
    howEyebrow: "یہ کیسے کام کرتا ہے",
    how: [
      {
        title: "ہمیں بتائیں",
        body: "اردو، رومن اردو یا انگریزی میں بولیں یا لکھیں۔ ہو سکے تو تصویر یا اپنا مقام بھی شامل کریں۔",
      },
      {
        title: "ہم درج کرتے ہیں",
        body: "آواز مسئلہ پہچانتا ہے، ذمہ دار محکمے کو بھیجتا ہے اور اس کے لیے مدت مقرر کرتا ہے۔",
      },
      {
        title: "پیروی کریں",
        body: "اپنا ٹریکنگ نمبر سنبھال کر رکھیں۔ «میری شکایت» میں کسی بھی وقت حال دیکھیں۔",
      },
    ],
    whatEyebrow: "آپ کیا رپورٹ کر سکتے ہیں",
    faqEyebrow: "سوالات",
    faq: [
      {
        q: "کیا اکاؤنٹ بنانا ضروری ہے؟",
        a: "نہیں۔ مسئلہ رپورٹ کرنے کے لیے کسی کو لاگ اِن نہیں کرنا پڑتا۔ پیروی کے لیے صرف ٹریکنگ نمبر چاہیے۔",
      },
      {
        q: "میں اچھی طرح پڑھ لکھ نہیں سکتا۔ کیا پھر بھی شکایت کر سکتا ہوں؟",
        a: "جی ہاں۔ «بولیں» دبائیں اور ایسے بات کریں جیسے پڑوسی سے کرتے ہیں۔ باقاعدہ شکایت آواز خود لکھتا ہے۔",
      },
      {
        q: "کتنا وقت لگے گا؟",
        a: "ہر مسئلے کی ایک مقررہ مدت ہے جو آپ کی رسید پر لکھی ہوتی ہے۔ فوری خطرے کے لیے گھنٹے، معمولی خرابی کے لیے دن۔",
      },
      {
        q: "یہی مسئلہ کوئی اور پہلے ہی رپورٹ کر چکا ہے۔",
        a: "پھر بھی رپورٹ کریں۔ ایک ہی جگہ کے ایک جیسے مسئلے کی رپورٹیں ایک کیس میں جوڑ دی جاتی ہیں، اور زیادہ رپورٹیں اس کی ترجیح بڑھاتی ہیں۔",
      },
      {
        q: "میرا ٹریکنگ نمبر گم ہو گیا۔",
        a: "مسئلہ دوبارہ رپورٹ کریں۔ اگر یہ پچھلی رپورٹ سے ملتا ہے تو دونوں ایک ہی کیس میں جوڑ دی جائیں گی۔",
      },
    ],
  },

  auth: {
    eyebrow: "صرف عملے کے لیے",
    title: "عملے کا لاگ اِن",
    lead: "ان محکموں کے افسران کے لیے جو شکایات وصول کرتے ہیں۔ شہریوں کو کبھی لاگ اِن نہیں کرنا پڑتا۔",
    username: "یوزر نیم",
    password: "پاس ورڈ",
    submit: "لاگ اِن کریں",
    invalid: "یوزر نیم اور پاس ورڈ میل نہیں کھاتے۔",
    locked: "بہت زیادہ کوششیں ہو گئیں۔ {n} منٹ بعد دوبارہ کوشش کریں۔",
    notConfigured:
      "اس سرور پر عملے کا لاگ اِن ترتیب نہیں دیا گیا۔ ماحول میں ADMIN_USERNAME اور ADMIN_PASSWORD مقرر کریں۔",
    backToPublic: "عوامی ویب سائٹ پر واپس",
    signOut: "لاگ آؤٹ",
  },

  admin: {
    title: "ایڈمن",
    nav: {
      overview: "جائزہ",
      queue: "کارروائی کی قطار",
      register: "کیس رجسٹر",
      authorities: "ادارے",
      map: "لائیو نقشہ",
    },
    overview: {
      heading: "جائزہ",
      attention: "فوری توجہ طلب",
      attentionEmpty: "کوئی نازک یا مدت گزرا کیس نہیں۔ بہت خوب۔",
      viewQueue: "کارروائی کی قطار کھولیں",
      last7: "پچھلے 7 دن میں موصول رپورٹیں",
      byCategory: "سب سے زیادہ رپورٹ ہونے والے مسائل",
      byStatus: "کیس بلحاظ حیثیت",
      byAuthority: "سب سے زیادہ تاخیر والے ادارے",
      noOverdue: "کسی ادارے کی مدت نہیں گزری۔",
      reports: "{n} رپورٹیں",
    },
    register: {
      heading: "کیس رجسٹر",
      lead: "ہر موصول رپورٹ، بشمول وہ جو کسی اور کیس میں ضم ہو چکی ہیں۔",
      status: "حیثیت",
      priority: "ترجیح",
      authority: "ادارہ",
      any: "کوئی بھی",
      open: "زیرِ التوا",
      includeMerged: "ضم شدہ رپورٹیں بھی دکھائیں",
      apply: "لاگو کریں",
      reset: "صاف کریں",
      count: "{total} میں سے {n} رپورٹیں",
      merged: "ضم شدہ",
      colFiled: "درج",
      colStatus: "حیثیت",
      empty: "ان فلٹرز سے کوئی رپورٹ نہیں ملتی۔",
    },
    authorities: {
      heading: "ادارے",
      lead: "ہر محکمہ اپنی طرف بھیجی گئی شکایات کو کس رفتار سے نمٹا رہا ہے۔ ضم شدہ رپورٹیں اپنے کیس میں ایک بار گنی جاتی ہیں۔",
      colAuthority: "ادارہ",
      colTotal: "کیس",
      colOpen: "زیرِ التوا",
      colOverdue: "مدت گزر چکی",
      colResolved: "حل شدہ",
      colMedian: "اوسط وقتِ حل",
      colOnTime: "وقت پر بند",
      queue: "قطار",
    },
  },
};

/* 中文 */
export const portalZh: PortalDictionary = {
  escalatedReason: "附近另有 {n} 人报告了同一问题，优先级已提升至 {p}（{label}）。",

  nav: {
    report: "报告问题",
    myComplaint: "我的投诉",
    map: "实时地图",
    help: "帮助",
  },

  footer: {
    emergency: "紧急情况？请先拨打救援 1122 或警察 15。Awaaz 不是紧急服务。",
    staff: "工作人员登录",
    about: "Awaaz 代您向拉合尔市政部门提交投诉。",
  },

  lookup: {
    eyebrow: "我的投诉",
    title: "查看您的投诉。",
    lead: "输入回执上的追踪编号。无需账号和密码，只需编号。",
    placeholder: "例如 AWZ-LHR-2612-1001",
    submit: "查询",
    notFound: "没有编号为“{q}”的投诉。",
    notFoundHint: "请对照回执逐一核对字母和数字，或扫描回执上的二维码。",
    whereEyebrow: "编号在哪里",
    whereBody: "投诉提交后显示的回执上就有编号，回执上的二维码里也有。扫描二维码即可直接打开您的投诉。",
    recentEyebrow: "拉合尔近期已修复",
    recentEmpty: "最近几天没有结案的案件。",
    fixedIn: "{n} 小时内修复",
    reportNew: "报告新问题",
  },

  case: {
    trackAnother: "查看其他投诉",
    stepsEyebrow: "当前进度",
    steps: {
      routed: "已转交部门",
      acknowledged: "已受理",
      in_progress: "正在处理",
      resolved: "已修复",
    },
    rejected: "该部门认为此投诉不在其职责范围内，已结案。",
    othersCount: "另有 {n} 人在此报告了同一问题。这些报告作为同一案件一并处理。",
  },

  help: {
    eyebrow: "帮助",
    title: "帮助与热线。",
    lead: "Awaaz 受理市政投诉：供水、污水、垃圾、道路、电力、燃气、路灯等。如有生命危险，请先拨打热线。",
    emergencyEyebrow: "紧急情况请立即拨打",
    lines: {
      rescue: "救援：救护车、火灾、事故",
      police: "警察",
      fire: "消防队",
      edhi: "Edhi 救护车",
      wasa: "WASA：供水与污水",
      lesco: "LESCO：电力",
      sngpl: "SNGPL：燃气泄漏与供应",
    },
    howEyebrow: "如何运作",
    how: [
      { title: "告诉我们", body: "用乌尔都语、罗马乌尔都语或英语说出或写下问题。如可能，请附上照片或位置。" },
      { title: "我们提交", body: "Awaaz 识别问题，转交负责部门，并设定处理时限。" },
      { title: "跟进进度", body: "保存好追踪编号，随时在“我的投诉”中查看。" },
    ],
    whatEyebrow: "可以报告什么",
    faqEyebrow: "常见问题",
    faq: [
      { q: "需要注册账号吗？", a: "不需要。报告问题无需登录，跟进只需追踪编号。" },
      { q: "我读写不太好，也能投诉吗？", a: "可以。按“语音”，像跟邻居聊天一样说就行。正式投诉由 Awaaz 代您撰写。" },
      { q: "需要多长时间？", a: "每类问题都有服务时限，写在您的回执上。紧急隐患以小时计，轻微故障以天计。" },
      { q: "别人已经报告过同一个问题。", a: "仍然请您报告。同一地点的同一问题会合并为一个案件，报告人越多，优先级越高。" },
      { q: "我的追踪编号丢了。", a: "请重新报告该问题。如果与之前的报告相符，两者会合并到同一案件。" },
    ],
  },

  auth: {
    eyebrow: "仅限工作人员",
    title: "工作人员登录",
    lead: "供接收投诉的部门官员使用。市民无需登录。",
    username: "用户名",
    password: "密码",
    submit: "登录",
    invalid: "用户名和密码不匹配。",
    locked: "尝试次数过多，请在 {n} 分钟后重试。",
    notConfigured: "此服务器尚未设置工作人员登录。请在环境中设置 ADMIN_USERNAME 和 ADMIN_PASSWORD。",
    backToPublic: "返回公共网站",
    signOut: "退出登录",
  },

  admin: {
    title: "管理",
    nav: {
      overview: "概览",
      queue: "派单队列",
      register: "案件登记",
      authorities: "部门",
      map: "实时地图",
    },
    overview: {
      heading: "概览",
      attention: "需立即处理",
      attentionEmpty: "没有紧急或逾期案件。很好。",
      viewQueue: "打开派单队列",
      last7: "近 7 天收到的报告",
      byCategory: "报告最多的问题",
      byStatus: "按状态统计",
      byAuthority: "逾期最多的部门",
      noOverdue: "没有部门逾期。",
      reports: "{n} 份报告",
    },
    register: {
      heading: "案件登记",
      lead: "收到的每一份报告，包括已合并到其他案件的报告。",
      status: "状态",
      priority: "优先级",
      authority: "部门",
      any: "全部",
      open: "未结",
      includeMerged: "包含已合并的报告",
      apply: "应用",
      reset: "重置",
      count: "{total} 份中的 {n} 份",
      merged: "已合并",
      colFiled: "提交时间",
      colStatus: "状态",
      empty: "没有符合筛选条件的报告。",
    },
    authorities: {
      heading: "部门",
      lead: "各部门处理转交投诉的情况。合并的报告只在其案件中计一次。",
      colAuthority: "部门",
      colTotal: "案件",
      colOpen: "未结",
      colOverdue: "逾期",
      colResolved: "已解决",
      colMedian: "处理中位时间",
      colOnTime: "按时结案",
      queue: "队列",
    },
  },
};
