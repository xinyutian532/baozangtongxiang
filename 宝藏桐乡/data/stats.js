window.STATS_DATA = [
  { value: 86.5, suffix: "万", label: "常住人口", decimal: true },
  { value: 1200, suffix: "+", label: "年建县历史", decimal: false },
  { value: 8, suffix: "", label: "桐乡八宝", decimal: false },
  { value: 15, suffix: "", label: "非遗项目", decimal: false },
  { value: 200, suffix: "亿", label: "年文旅收入", decimal: false },
  { value: 85, suffix: "%", label: "数字化覆盖率", decimal: false }
];

window.MAP_PINS = [
  { id: "wuzhen", label: "乌镇", top: 28, left: 42, treasureId: "wuzhen" },
  { id: "pucao", label: "濮院", top: 22, left: 58, treasureId: "pucao" },
  { id: "shimen", label: "石门", top: 48, left: 28, treasureId: "juhua" },
  { id: "zhouquan", label: "洲泉", top: 52, left: 52, treasureId: "lanhua" },
  { id: "chongfu", label: "崇福", top: 38, left: 68, treasureId: "huagu" }
];

window.AI_RESPONSES = {
  default: "您好！我是桐乡数字导览员「小桐」。您可以问我关于桐乡八宝、乌镇互联网大会、乡村振兴成果等问题。",
  wuzhen: "乌镇自2014年起成为世界互联网大会永久举办地。这座千年水乡古镇，因"乌镇峰会"而成为全球互联网界的焦点，实现了传统文化与数字文明的完美融合。",
  pucao: "濮院镇是中国最大的羊毛衫生产基地，被誉为"中国羊毛衫第一镇"。全镇拥有完整的毛针织产业链，年产羊毛衫超过7亿件，产品远销全球100多个国家和地区。",
  juhua: "桐乡杭白菊是石门镇的标志性特产，具有300余年栽培历史，是国家地理标志产品。杭白菊具有疏风清热、平肝明目的功效，是桐乡"八宝"中的养生瑰宝。",
  lanhua: "蓝印花布是桐乡国家级非物质文化遗产，以靛蓝为色、白底蓝花，图案多取吉祥寓意。在乌镇和洲泉仍保留着活态传承的印染工坊。",
  maodun: "茅盾（1896-1981）是中国现代文学奠基人，桐乡乌镇是其故里。代表作《子夜》《林家铺子》等，茅盾文学奖是中国文学最高荣誉之一。",
  fengzi: "丰子恺（1898-1975）是桐乡石门人，中国现代漫画先驱。他创造了"漫画"一词，作品以童心视角和哲思意境著称，缘缘堂是其代表性建筑。",
  huagu: "桐乡花鼓戏是流行于崇福、洲泉一带的地方传统戏曲，2011年列入浙江省非物质文化遗产名录，是研究江南民间文化的重要载体。",
  can: "桐乡自古"桑茂蚕壮"，是杭嘉湖蚕桑丝绸核心产区。从养蚕、缫丝到织绸，完整的丝绸产业链传承千年，"丝绸之府"美誉流传至今。",
  xiangzhen: "桐乡位于浙江省嘉兴市，杭嘉湖平原腹地，京杭大运河穿境而过。全市面积727平方公里，下辖8个镇3个街道，是中国羊毛衫之都、文豪茅盾故乡。",
  zhenxing: "桐乡在乡村振兴实践中，以数字赋能、文化引领、产业兴旺为核心路径。2024年入选浙江省数字乡村试点县，农村居民人均可支配收入达4.8万元，位列全国县域前列。"
};

window.AI_KEYWORDS = [
  { keys: ["乌镇", "互联网", "峰会"], reply: "wuzhen" },
  { keys: ["濮院", "羊毛衫", "针织"], reply: "pucao" },
  { keys: ["杭白菊", "菊花", "石门"], reply: "juhua" },
  { keys: ["蓝印花布", "印染", "非遗"], reply: "lanhua" },
  { keys: ["茅盾", "文学", "子夜"], reply: "maodun" },
  { keys: ["丰子恺", "漫画", "缘缘堂"], reply: "fengzi" },
  { keys: ["花鼓戏", "戏曲", "崇福"], reply: "huagu" },
  { keys: ["桑蚕", "丝绸", "养蚕"], reply: "can" },
  { keys: ["桐乡", "介绍", "概况"], reply: "xiangzhen" },
  { keys: ["乡村振兴", "成果", "数字乡村"], reply: "zhenxing" }
];
