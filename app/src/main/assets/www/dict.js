// word: [English, 中文, base form]. Written for the sentences in this app.
const DICT={
"a": ["to; at",
"到；向；在"
],
"abrieras": ["opened (if you…)",
"（如果你）开",
"abrir"
],
"abuelo": ["grandfather",
"爷爷；外公"
],
"acabo": ["(I) have just…; finish",
"刚刚……；结束",
"acabar"
],
"aconsejo": ["(I) advise",
"建议",
"aconsejar"
],
"acostarte": ["to go to bed",
"去睡觉",
"acostarse"
],
"acuerdas": ["(you) remember",
"记得",
"acordarse"
],
"acuerdo": ["agreement",
"同意；一致"
],
"adelantado": ["brought forward",
"提前了",
"adelantar"
],
"además": ["besides, what's more",
"而且"
],
"adivine": ["guess",
"猜",
"adivinar"
],
"agotadas": ["sold out",
"卖完的",
"agotado"
],
"agua": ["water",
"水"
],
"ah": ["ah",
"啊"
],
"ahora": ["now",
"现在"
],
"al": ["to the; at the",
"到（a + el）"
],
"alegría": ["joy, happiness",
"高兴"
],
"alergia": ["allergy",
"过敏"
],
"alex": ["Alex (a name)",
"Alex（人名）"
],
"algo": ["something; anything",
"某样东西；什么"
],
"alguien": ["someone",
"某人"
],
"algún": ["some, any",
"某个"
],
"alguna": ["some, any",
"某个；任何一个"
],
"algunos": ["some",
"一些"
],
"allí": ["there",
"那里"
],
"almendras": ["almonds",
"杏仁",
"almendra"
],
"alquilamos": ["we hire, we rent",
"我们租",
"alquilar"
],
"amigo": ["friend",
"朋友"
],
"amigos": ["friends",
"朋友们",
"amigo"
],
"anda": ["come on!; wow!",
"（感叹）哎呀；得了吧",
"andar"
],
"andando": ["walking, on foot",
"走着",
"andar"
],
"andén": ["platform",
"站台"
],
"animal": ["animal",
"动物"
],
"animales": ["animals",
"动物（复数）",
"animal"
],
"años": ["years",
"年；岁",
"año"
],
"año": ["year",
"年"
],
"anoche": ["last night",
"昨晚"
],
"antes": ["before",
"之前"
],
"apaga": ["turn off!",
"关掉",
"apagar"
],
"apago": ["(I) turn off",
"我关掉",
"apagar"
],
"aparte": ["separately, on the side",
"分开；另外"
],
"apoyas": ["(you) put weight on, lean",
"支撑；踩着",
"apoyar"
],
"apuntes": ["notes",
"笔记"
],
"apunto": ["(I) sign up, I'm in",
"算我一个",
"apuntarse"
],
"aquí": ["here",
"这里"
],
"armario": ["cupboard, wardrobe",
"柜子"
],
"arregla": ["(it) gets fixed",
"解决；修好",
"arreglar"
],
"arreglasteis": ["(you all) sorted out",
"你们解决了",
"arreglar"
],
"así": ["like this, so",
"这样"
],
"asignatura": ["school subject",
"科目"
],
"atacamos": ["we attack",
"我们进攻",
"atacar"
],
"atún": ["tuna",
"金枪鱼"
],
"aunque": ["although; even if",
"虽然；就算"
],
"autobús": ["bus",
"公交车"
],
"avisado": ["told, warned",
"通知了；提醒了",
"avisar"
],
"avísame": ["let me know!",
"告诉我一声",
"avisar"
],
"avisarnos": ["to let us know",
"通知我们",
"avisar"
],
"avisarte": ["to let you know",
"通知你",
"avisar"
],
"aviso": ["(I) let … know",
"我通知",
"avisar"
],
"ay": ["oh!, ouch!",
"哎呀"
],
"ayer": ["yesterday",
"昨天"
],
"ayuda": ["help",
"帮助"
],
"ayudar": ["to help",
"帮助"
],
"ayudarte": ["to help you",
"帮你",
"ayudar"
],
"ayudo": ["(I) help",
"我帮",
"ayudar"
],
"bádminton": ["badminton",
"羽毛球"
],
"bajo": ["(I) get off; low",
"我下（车）；低的",
"bajar"
],
"banco": ["bench; bank",
"长椅；银行"
],
"bar": ["bar, café",
"小酒馆"
],
"barca": ["small boat",
"小船"
],
"barra": ["bar, counter",
"吧台"
],
"basta": ["(it) is enough",
"足够",
"bastar"
],
"bastante": ["quite, rather",
"相当"
],
"batería": ["battery",
"电池；电量"
],
"beber": ["to drink",
"喝"
],
"bebida": ["drink",
"饮料"
],
"bici": ["bike",
"自行车"
],
"bien": ["well, good",
"好"
],
"billete": ["ticket",
"车票"
],
"bola": ["scoop; ball",
"（冰淇淋）球"
],
"bolas": ["scoops; balls",
"（冰淇淋）球（复数）",
"bola"
],
"buena": ["good",
"好的",
"bueno"
],
"buenas": ["good; hello",
"好的；你好",
"bueno"
],
"buenísima": ["delicious, really good",
"特别好（吃）",
"bueno"
],
"buenísimo": ["delicious, really good",
"特别好（吃）",
"bueno"
],
"bueno": ["good; well…",
"好的；好吧"
],
"buenos": ["good",
"好的",
"bueno"
],
"buscas": ["(you) look for",
"你找",
"buscar"
],
"busco": ["(I) look for",
"我找",
"buscar"
],
"cabeza": ["head",
"头"
],
"cada": ["each, every",
"每个"
],
"cafetería": ["café",
"咖啡馆"
],
"caí": ["(I) fell",
"我摔倒了",
"caer"
],
"caliente": ["hot",
"热的"
],
"calle": ["street",
"街"
],
"camarero": ["waiter",
"服务员"
],
"cambia": ["change!",
"换；换乘",
"cambiar"
],
"cambiado": ["changed",
"变了；换了",
"cambiar"
],
"cambiar": ["to change, to exchange",
"换；改变"
],
"cambiarías": ["(you) would change",
"你会改变",
"cambiar"
],
"cambiarlas": ["to exchange them",
"换掉它们",
"cambiar"
],
"cambiarlo": ["to change it",
"换掉它",
"cambiar"
],
"cambio": ["change; I change",
"变动；我换",
"cambiar"
],
"casa": ["house, home",
"家；房子"
],
"casi": ["almost",
"几乎；差不多"
],
"caso": ["case",
"情况"
],
"cenando": ["having dinner",
"正在吃晚饭",
"cenar"
],
"cenar": ["to have dinner",
"吃晚饭"
],
"cerca": ["near, close",
"近"
],
"cerrado": ["closed",
"关着的"
],
"chaleco": ["waistcoat, vest",
"马甲"
],
"chaqueta": ["jacket",
"外套"
],
"chicos": ["boys, guys",
"孩子们；大家",
"chico"
],
"chocolate": ["chocolate",
"巧克力"
],
"chocolates": ["(cups of) hot chocolate",
"热巧克力（几杯）",
"chocolate"
],
"churros": ["churros (fried dough)",
"西班牙油条"
],
"ciencias": ["science",
"科学",
"ciencia"
],
"cierto": ["true, certain",
"真的；没错"
],
"cinco": ["five",
"五"
],
"cine": ["cinema",
"电影院"
],
"ciudad": ["city",
"城市"
],
"claro": ["of course; clear",
"当然；清楚的"
],
"clase": ["class; classroom",
"课；班；教室"
],
"cocina": ["kitchen",
"厨房"
],
"cocinero": ["cook, chef",
"厨师"
],
"coge": ["take!, catch!",
"坐（车）；拿",
"coger"
],
"coger": ["to take, to catch",
"坐（车）；拿"
],
"cola": ["queue",
"队伍"
],
"colegio": ["school",
"学校"
],
"colegios": ["schools",
"学校（复数）",
"colegio"
],
"color": ["colour",
"颜色"
],
"comer": ["to eat",
"吃"
],
"comes": ["(you) eat",
"你吃",
"comer"
],
"cometo": ["(I) make (a mistake)",
"我犯（错）",
"cometer"
],
"comida": ["food; meal",
"食物；一餐"
],
"cómo": ["how",
"怎么；怎样"
],
"compara": ["compare!",
"比较",
"comparar"
],
"compáralo": ["compare it!",
"把它比较一下",
"comparar"
],
"compartir": ["to share",
"分享；分着吃"
],
"compensarte": ["to make it up to you",
"补偿你",
"compensar"
],
"competición": ["competition",
"比赛"
],
"comprado": ["bought",
"买了",
"comprar"
],
"comprar": ["to buy",
"买"
],
"compré": ["(I) bought",
"我买了",
"comprar"
],
"con": ["with",
"和；带着"
],
"concurso": ["competition, contest",
"竞赛"
],
"conexión": ["connection",
"连接；网络"
],
"conseguir": ["to achieve, to get",
"做到；得到"
],
"consejos": ["pieces of advice",
"建议（复数）",
"consejo"
],
"consola": ["games console",
"游戏机"
],
"contado": ["told",
"讲了；说出去了",
"contar"
],
"conté": ["(I) told",
"我讲了",
"contar"
],
"contesta": ["(he/she) answers",
"他/她回复",
"contestar"
],
"contestaste": ["(you) answered",
"你回复了",
"contestar"
],
"contigo": ["with you",
"和你"
],
"convence": ["convince!",
"说服",
"convencer"
],
"convencido": ["convinced",
"说服了",
"convencer"
],
"corregir": ["to correct",
"纠正"
],
"corrija": ["(that you) correct",
"纠正",
"corregir"
],
"corta": ["(it) cuts out",
"断；切",
"cortar"
],
"cosa": ["thing",
"东西；事情"
],
"cosas": ["things",
"东西；事情（复数）",
"cosa"
],
"costó": ["(it) was hard; cost",
"费劲；花费了",
"costar"
],
"creer": ["to believe",
"相信"
],
"crees": ["(you) think",
"你觉得",
"creer"
],
"creía": ["(I) thought",
"我原以为",
"creer"
],
"creo": ["(I) think",
"我觉得",
"creer"
],
"cuaderno": ["notebook",
"笔记本"
],
"cuál": ["which, what",
"哪个"
],
"cualquier": ["any",
"任何"
],
"cuando": ["when",
"当……的时候"
],
"cuándo": ["when?",
"什么时候"
],
"cuanto": ["as much as; (en cuanto) as soon as",
"一……就（en cuanto）"
],
"cuánto": ["how much",
"多少；多么"
],
"cuatro": ["four",
"四"
],
"cúbreme": ["cover me!",
"掩护我",
"cubrir"
],
"cucurucho": ["cone",
"甜筒"
],
"cuenta": ["bill; tell!; count",
"账单；讲；算",
"contar"
],
"cuéntame": ["tell me!",
"给我讲讲",
"contar"
],
"cuéntamelo": ["tell me about it!",
"把它讲给我听",
"contar"
],
"cuesta": ["(it) is hard for…; costs",
"……觉得难；花费",
"costar"
],
"cuida": ["(one) looks after",
"照顾",
"cuidar"
],
"cuidado": ["careful!; care",
"小心"
],
"cuidar": ["to look after",
"照顾"
],
"da": ["gives",
"给",
"dar"
],
"dale": ["give him/her!",
"给他/她",
"dar"
],
"dame": ["give me!",
"给我",
"dar"
],
"daño": ["harm, hurt",
"伤害；受伤"
],
"dar": ["to give",
"给"
],
"daría": ["(it) would give, cause",
"会给；会让人……",
"dar"
],
"darías": ["(you) would give",
"你会给",
"dar"
],
"de": ["of; from",
"……的；从"
],
"dé": ["(that you) give; (that it) causes",
"给；让人……",
"dar"
],
"deberes": ["homework",
"作业"
],
"deberían": ["(they) should",
"（他们）应该",
"deber"
],
"debo": ["(I) owe; I must",
"我欠；我应该",
"deber"
],
"decir": ["to say, to tell",
"说"
],
"defendemos": ["we defend",
"我们防守",
"defender"
],
"defiende": ["defend!",
"辩护；捍卫",
"defender"
],
"deja": ["(it) lets",
"让；允许",
"dejar"
],
"déjame": ["let me!",
"让我",
"dejar"
],
"dejamos": ["we leave",
"我们留；改到",
"dejar"
],
"dejarlo": ["to leave it",
"把它留到；算了",
"dejar"
],
"dejas": ["(you) let; lend",
"你让；你借给",
"dejar"
],
"dejé": ["(I) left",
"我放在；我留下了",
"dejar"
],
"dejen": ["(that they) let",
"让；允许",
"dejar"
],
"del": ["of the; from the",
"……的（de + el）"
],
"demás": ["the others, the rest",
"其他人"
],
"dentro": ["inside; within",
"里面；……之内"
],
"depende": ["it depends",
"看情况",
"depender"
],
"deporte": ["sport",
"运动"
],
"derecha": ["right",
"右边"
],
"desayunas": ["(you) have for breakfast",
"你早餐吃",
"desayunar"
],
"desayuno": ["breakfast",
"早餐"
],
"descanses": ["(that you) rest",
"休息",
"descansar"
],
"describe": ["describe!",
"描述",
"describir"
],
"descríbelo": ["describe it!",
"描述一下它",
"describir"
],
"desde": ["from, since",
"从"
],
"despacio": ["slowly",
"慢慢地"
],
"después": ["after, later",
"之后"
],
"detalle": ["detail; kind gesture",
"细节；贴心的举动"
],
"detrás": ["behind",
"后面"
],
"devolviera": ["(that you) gave back",
"退还",
"devolver"
],
"devuelvo": ["(I) give back",
"我归还",
"devolver"
],
"día": ["day",
"天；日"
],
"días": ["days",
"天（复数）",
"día"
],
"dibujos": ["drawings",
"画；图",
"dibujo"
],
"dice": ["says",
"说",
"decir"
],
"dices": ["(you) say",
"你说",
"decir"
],
"dicho": ["said, told",
"说了",
"decir"
],
"diez": ["ten",
"十"
],
"difícil": ["difficult",
"难的"
],
"digas": ["(that you) say",
"说",
"decir"
],
"digo": ["(I) say, tell",
"我说；我告诉",
"decir"
],
"dime": ["tell me!",
"告诉我",
"decir"
],
"dinero": ["money",
"钱"
],
"director": ["head teacher",
"校长"
],
"diría": ["(I) would say",
"我会说",
"decir"
],
"dirías": ["(you) would say",
"你会说",
"decir"
],
"discurso": ["speech",
"演讲；发言"
],
"discutido": ["argued",
"吵架了",
"discutir"
],
"divertido": ["fun",
"有趣的"
],
"doliendo": ["hurting",
"正在疼",
"doler"
],
"dónde": ["where",
"哪里"
],
"dos": ["two",
"二；两个"
],
"dragones": ["dragons",
"龙（复数）",
"dragón"
],
"duda": ["doubt",
"疑问"
],
"duele": ["(it) hurts",
"疼",
"doler"
],
"echaba": ["(I) missed (echar de menos)",
"（echar de menos）想念",
"echar"
],
"echamos": ["we play; we throw",
"我们玩（一局）；扔",
"echar"
],
"echas": ["(you) miss (echar de menos)",
"（echar de menos）你想念",
"echar"
],
"echo": ["(I) miss (echar de menos)",
"（echar de menos）我想念",
"echar"
],
"edad": ["age",
"年龄"
],
"eh": ["hey; OK?",
"喂；啊"
],
"el": ["the",
"（阳性定冠词）"
],
"él": ["he, him",
"他"
],
"elegir": ["to choose",
"选择"
],
"elegirías": ["(you) would choose",
"你会选",
"elegir"
],
"ella": ["she, her",
"她"
],
"ello": ["it, that",
"它；这件事"
],
"emocionante": ["exciting",
"激动人心的"
],
"empezó": ["(it) started",
"开始了",
"empezar"
],
"en": ["in, on, at",
"在……里/上"
],
"encanta": ["(I) love it",
"非常喜欢",
"encantar"
],
"encantaría": ["(I) would love to",
"很想；会很喜欢",
"encantar"
],
"encontrarla": ["to find it",
"找到它",
"encontrar"
],
"encuentro": ["(I) find",
"我找到",
"encontrar"
],
"enfadado": ["angry",
"生气的"
],
"enfade": ["(that she) gets angry",
"生气",
"enfadarse"
],
"enfadé": ["(I) got angry",
"我生气了",
"enfadarse"
],
"engancha": ["(it) hooks you",
"吸引人",
"enganchar"
],
"enganchó": ["(it) hooked",
"吸引住了",
"enganchar"
],
"enhorabuena": ["congratulations",
"恭喜"
],
"ensalada": ["salad",
"沙拉"
],
"ensayemos": ["(that we) rehearse",
"我们排练",
"ensayar"
],
"enseguida": ["right away",
"马上"
],
"entender": ["to understand",
"理解"
],
"entenderlo": ["to understand it",
"理解它",
"entender"
],
"entiendo": ["(I) understand",
"我明白",
"entender"
],
"entonces": ["then, so",
"那么；当时"
],
"entra": ["(it) is included; enters",
"（考试）包括；进入",
"entrar"
],
"entran": ["(they) are included; enter",
"（考试）包括；进入",
"entrar"
],
"envidia": ["envy",
"羡慕"
],
"equivocarse": ["to make a mistake",
"犯错"
],
"era": ["was; used to be",
"（过去）是",
"ser"
],
"eras": ["(you) were",
"你（过去）是",
"ser"
],
"error": ["mistake",
"错误"
],
"es": ["is",
"是",
"ser"
],
"escapan": ["(they) escape",
"逃跑",
"escapar"
],
"escapen": ["(that they) escape",
"逃跑",
"escapar"
],
"escondíamos": ["we used to hide",
"我们（以前）躲",
"esconder"
],
"escondite": ["hide-and-seek",
"捉迷藏"
],
"escribir": ["to write",
"写"
],
"escucharme": ["to listen to me",
"听我说",
"escuchar"
],
"ese": ["that",
"那个"
],
"eso": ["that",
"那个；那件事"
],
"españa": ["Spain",
"西班牙"
],
"español": ["Spanish",
"西班牙的；西班牙语"
],
"especial": ["special",
"特别的"
],
"espera": ["wait!",
"等等",
"esperar"
],
"esperabas": ["(you) expected",
"你预料",
"esperar"
],
"esperé": ["(I) waited",
"我等了",
"esperar"
],
"esperes": ["(that you) wait",
"等",
"esperar"
],
"esta": ["this",
"这个"
],
"está": ["is",
"在；处于（状态）",
"estar"
],
"estaba": ["was",
"（当时）在；处于",
"estar"
],
"estación": ["station",
"车站"
],
"están": ["(they) are",
"（他们）在；处于",
"estar"
],
"estar": ["to be",
"在；处于"
],
"estarían": ["(they) would be",
"他们会是",
"estar"
],
"estas": ["these",
"这些"
],
"estás": ["(you) are",
"你在；你处于",
"estar"
],
"este": ["this",
"这个"
],
"esté": ["(that it) is",
"在；处于",
"estar"
],
"esto": ["this",
"这个"
],
"estoy": ["(I) am",
"我在；我处于",
"estar"
],
"estuche": ["pencil case",
"笔袋"
],
"estudiado": ["studied",
"学习过",
"estudiar"
],
"estupendo": ["great, wonderful",
"好极了"
],
"euros": ["euros",
"欧元",
"euro"
],
"exactamente": ["exactly",
"确切地"
],
"exagerado": ["exaggerated, over the top",
"夸张的；过分的"
],
"examen": ["exam",
"考试"
],
"explica": ["explain!",
"解释",
"explicar"
],
"explicado": ["explained",
"解释了",
"explicar"
],
"explícale": ["explain to him/her!",
"给他/她解释",
"explicar"
],
"explícalo": ["explain it!",
"解释一下",
"explicar"
],
"explícame": ["explain to me!",
"给我解释",
"explicar"
],
"explico": ["(I) explain",
"我解释",
"explicar"
],
"fácil": ["easy",
"容易的"
],
"falta": ["lack; need",
"缺少；需要",
"faltar"
],
"faltas": ["(spelling) mistakes",
"（拼写）错误",
"falta"
],
"familia": ["family",
"家庭；家人"
],
"fantasía": ["fantasy",
"奇幻；幻想"
],
"fatal": ["awful",
"糟透了"
],
"favor": ["favour",
"帮忙；（por favor）请"
],
"favorito": ["favourite",
"最喜欢的"
],
"fin": ["end",
"结束；末尾"
],
"final": ["end, ending",
"结尾"
],
"finde": ["weekend (short)",
"周末（口语）"
],
"fines": ["ends (fines de semana)",
"末尾（fines de semana 周末）",
"fin"
],
"fondo": ["back, bottom",
"尽头；最里面"
],
"forma": ["shape; way",
"形状；方式"
],
"foto": ["photo",
"照片"
],
"fresa": ["strawberry",
"草莓"
],
"fría": ["cold",
"冷的",
"frío"
],
"frutos": ["fruits (frutos secos: nuts)",
"果实（frutos secos 坚果）",
"fruto"
],
"fue": ["was; went",
"是；去了",
"ser / ir"
],
"fuente": ["fountain",
"喷泉"
],
"fueras": ["(if you) were",
"（如果你）是",
"ser"
],
"fui": ["(I) went; was",
"我去了；我是",
"ir / ser"
],
"funcionaba": ["(it) worked",
"运转；好用",
"funcionar"
],
"ganado": ["won",
"赢了",
"ganar"
],
"ganar": ["to win",
"赢"
],
"ganarán": ["(they) will win",
"他们会赢",
"ganar"
],
"ganas": ["desire (tener ganas: to feel like)",
"愿望（tener ganas 很想）"
],
"genial": ["great, brilliant",
"棒极了"
],
"gira": ["turn!",
"转弯",
"girar"
],
"gol": ["goal",
"进球"
],
"gracias": ["thank you",
"谢谢"
],
"grande": ["big",
"大的"
],
"gris": ["grey",
"灰色的"
],
"grupo": ["group",
"小组"
],
"guerra": ["war",
"战争"
],
"gusta": ["(I) like (it pleases)",
"喜欢",
"gustar"
],
"gustaría": ["would like",
"想要；会喜欢",
"gustar"
],
"guste": ["(that it) pleases",
"喜欢",
"gustar"
],
"ha": ["has (done)",
"已经（助动词）",
"haber"
],
"haberlo": ["having … it",
"已经……它",
"haber"
],
"habías": ["(you) had (done)",
"你已经（过去）",
"haber"
],
"habido": ["there has been",
"有过",
"haber"
],
"habitación": ["room, bedroom",
"房间"
],
"habla": ["speak!; speaks",
"说；谈",
"hablar"
],
"hablaba": ["was talking",
"（当时）在说话",
"hablar"
],
"hablar": ["to speak, to talk",
"说话"
],
"hablas": ["(you) speak",
"你说",
"hablar"
],
"hablo": ["(I) speak",
"我说",
"hablar"
],
"habría": ["would have",
"本来会（助动词）",
"haber"
],
"habrías": ["(you) would have",
"你本来会",
"haber"
],
"hace": ["does, makes; … ago",
"做；……以前",
"hacer"
],
"hacemos": ["we do, we make",
"我们做",
"hacer"
],
"hacer": ["to do, to make",
"做"
],
"haces": ["(you) do",
"你做",
"hacer"
],
"hacíais": ["(you all) used to do",
"你们（以前）做",
"hacer"
],
"hago": ["(I) do, make",
"我做",
"hacer"
],
"hambre": ["hunger",
"饥饿"
],
"hamburguesa": ["hamburger",
"汉堡"
],
"han": ["(they) have (done)",
"他们已经（助动词）",
"haber"
],
"has": ["(you) have (done)",
"你已经（助动词）",
"haber"
],
"hasta": ["until, as far as",
"直到"
],
"hay": ["there is, there are",
"有",
"haber"
],
"haya": ["(that) there is",
"有；已经",
"haber"
],
"he": ["(I) have (done)",
"我已经（助动词）",
"haber"
],
"hecho": ["done, made",
"做了",
"hacer"
],
"helado": ["ice cream",
"冰淇淋"
],
"hemos": ["we have (done)",
"我们已经（助动词）",
"haber"
],
"hermana": ["sister",
"姐姐；妹妹"
],
"hicimos": ["we did",
"我们做了",
"hacer"
],
"hiciste": ["(you) did",
"你做了",
"hacer"
],
"hicisteis": ["(you all) did",
"你们做了",
"hacer"
],
"hielo": ["ice",
"冰"
],
"hinchado": ["swollen",
"肿了",
"hinchar"
],
"hola": ["hello",
"你好"
],
"hombre": ["man; hey!",
"男人；（感叹）哎呀"
],
"hora": ["hour; time",
"小时；时间"
],
"horas": ["hours",
"小时（复数）",
"hora"
],
"hoy": ["today",
"今天"
],
"hubiera": ["(if) there were; had",
"（假设）有",
"haber"
],
"hubo": ["there was",
"有过",
"haber"
],
"huele": ["(it) smells",
"闻起来",
"oler"
],
"huevo": ["egg",
"鸡蛋"
],
"idea": ["idea",
"主意"
],
"ido": ["gone",
"去了；没了",
"ir"
],
"ilusión": ["excitement, joy",
"惊喜；期待"
],
"importante": ["important",
"重要的"
],
"importaría": ["would (you) mind",
"会介意",
"importar"
],
"información": ["information",
"信息；资料"
],
"intentado": ["tried",
"试过",
"intentar"
],
"interesante": ["interesting",
"有趣的"
],
"interesantes": ["interesting",
"有趣的",
"interesante"
],
"internet": ["internet",
"互联网"
],
"inventar": ["to invent",
"发明"
],
"invita": ["(he/she) invites",
"他/她邀请",
"invitar"
],
"invito": ["(I) invite, treat",
"我邀请；我请客",
"invitar"
],
"ir": ["to go",
"去"
],
"irías": ["(you) would go",
"你会去",
"ir"
],
"izquierda": ["left",
"左边"
],
"juega": ["(he/she) plays",
"他/她玩",
"jugar"
],
"juego": ["game",
"游戏"
],
"juegos": ["games",
"游戏（复数）",
"juego"
],
"jueves": ["Thursday",
"星期四"
],
"jugábamos": ["we used to play",
"我们（以前）玩",
"jugar"
],
"jugabas": ["(you) used to play",
"你（以前）玩",
"jugar"
],
"jugamos": ["we play",
"我们玩",
"jugar"
],
"jugando": ["playing",
"正在玩",
"jugar"
],
"jugar": ["to play",
"玩"
],
"juntos": ["together",
"一起"
],
"justo": ["fair; just",
"公平的；正好"
],
"la": ["the; her, it",
"（阴性定冠词）；她；它"
],
"lado": ["side",
"旁边；侧"
],
"lápiz": ["pencil",
"铅笔"
],
"largo": ["long",
"长的"
],
"larguísima": ["very long",
"特别长的",
"largo"
],
"las": ["the; them",
"（阴性复数冠词）；它们"
],
"le": ["(to) him, her, you",
"给他/她/您"
],
"lechuga": ["lettuce",
"生菜"
],
"leer": ["to read",
"阅读"
],
"lejos": ["far",
"远"
],
"lengua": ["tongue; language",
"舌头；语言"
],
"lentejas": ["lentils",
"小扁豆",
"lenteja"
],
"lentísimas": ["very slow",
"特别慢的",
"lento"
],
"les": ["(to) them",
"给他们"
],
"leyendo": ["reading",
"正在读",
"leer"
],
"libre": ["free",
"空闲的；空着的"
],
"libro": ["book",
"书"
],
"liga": ["league",
"联赛"
],
"línea": ["line",
"线路；线"
],
"lista": ["ready",
"准备好的",
"listo"
],
"llavero": ["keyring",
"钥匙扣"
],
"llaves": ["keys",
"钥匙（复数）",
"llave"
],
"lleguéis": ["(that you all) arrive",
"你们到达",
"llegar"
],
"lleva": ["has (as ingredient); carries",
"含有；带着",
"llevar"
],
"llevaba": ["had been …; carried",
"（时间）已经；带着",
"llevar"
],
"llevas": ["(you) have been …",
"你已经（多久）；你带",
"llevar"
],
"llevo": ["(I) take, bring",
"我带；我送",
"llevar"
],
"llover": ["to rain",
"下雨"
],
"lo": ["it, him",
"它；他"
],
"los": ["the; them",
"（阳性复数冠词）；它们"
],
"lucía": ["Lucía (a name)",
"Lucía（人名）"
],
"luego": ["later, then",
"然后；待会儿"
],
"lugar": ["place",
"地方；位置"
],
"lugares": ["places",
"地方（复数）",
"lugar"
],
"madre": ["mother",
"妈妈"
],
"madrid": ["Madrid",
"马德里"
],
"madrugo": ["(I) get up early",
"我早起",
"madrugar"
],
"mal": ["badly, bad",
"坏；糟"
],
"malentendido": ["misunderstanding",
"误会"
],
"malos": ["bad",
"坏的",
"malo"
],
"manera": ["way",
"方式"
],
"mangas": ["sleeves",
"袖子（复数）",
"manga"
],
"mañana": ["tomorrow; morning",
"明天；早上"
],
"máquina": ["machine",
"机器"
],
"marcaron": ["(they) scored",
"他们进球了",
"marcar"
],
"más": ["more",
"更；更多"
],
"mates": ["maths (short)",
"数学（口语）"
],
"me": ["me, to me",
"我；给我"
],
"media": ["half",
"一半"
],
"mejor": ["better, best",
"更好；最好"
],
"menos": ["less; (echar de menos) to miss",
"更少；（echar de menos 想念）"
],
"mensajes": ["messages",
"消息（复数）",
"mensaje"
],
"merluza": ["hake",
"鳕鱼"
],
"mesa": ["table",
"桌子"
],
"metió": ["(he/she) scored; put in",
"进（球）了；放进",
"meter"
],
"metro": ["metro, underground",
"地铁"
],
"mi": ["my",
"我的"
],
"mí": ["me",
"我（介词后）"
],
"mía": ["mine",
"我的",
"mío"
],
"micro": ["mic",
"麦克风"
],
"miedo": ["fear",
"害怕"
],
"mientras": ["while",
"当……的时候"
],
"minuto": ["minute",
"分钟"
],
"minutos": ["minutes",
"分钟（复数）",
"minuto"
],
"miran": ["(they) look at",
"他们看",
"mirar"
],
"mirar": ["to look",
"看"
],
"mis": ["my",
"我的（复数）"
],
"mismo": ["same; (ahora mismo) right now",
"一样的；（ahora mismo 马上）"
],
"misterio": ["mystery",
"悬疑；神秘"
],
"mmm": ["hmm",
"嗯……"
],
"mochila": ["backpack",
"书包"
],
"momento": ["moment",
"时刻"
],
"montado": ["ridden, got on",
"坐过；骑过",
"montar"
],
"mosca": ["fly",
"苍蝇"
],
"móvil": ["mobile phone",
"手机"
],
"móviles": ["mobile phones",
"手机（复数）",
"móvil"
],
"muchas": ["many",
"许多",
"mucho"
],
"muchísimas": ["very many",
"非常多",
"mucho"
],
"muchísimo": ["very much",
"非常",
"mucho"
],
"mucho": ["a lot",
"很多；很"
],
"muchos": ["many",
"许多",
"mucho"
],
"muy": ["very",
"很"
],
"nada": ["nothing",
"什么都没有"
],
"nadie": ["nobody",
"没有人"
],
"naranja": ["orange",
"橙子"
],
"necesitas": ["(you) need",
"你需要",
"necesitar"
],
"necesito": ["(I) need",
"我需要",
"necesitar"
],
"ni": ["nor, not even",
"也不；连……也不"
],
"niños": ["children",
"孩子们",
"niño"
],
"no": ["no, not",
"不；没有"
],
"noche": ["night",
"夜晚"
],
"nombre": ["name",
"名字"
],
"normal": ["normal",
"正常的"
],
"normas": ["rules",
"规矩（复数）",
"norma"
],
"nos": ["us",
"我们"
],
"número": ["number; size",
"号码；尺码"
],
"nunca": ["never",
"从不"
],
"o": ["or",
"或者"
],
"objeto": ["object",
"物品"
],
"ocho": ["eight",
"八"
],
"ocurrió": ["(it) occurred to",
"想到了；发生了",
"ocurrir"
],
"ojalá": ["I hope, if only",
"但愿"
],
"olvidado": ["forgotten",
"忘了",
"olvidar"
],
"opinas": ["(you) think",
"你认为",
"opinar"
],
"opinión": ["opinion",
"看法"
],
"os": ["you all",
"你们"
],
"otra": ["another, other",
"另一个"
],
"otras": ["others",
"其他的"
],
"otro": ["another, other",
"另一个"
],
"oye": ["hey!, listen!",
"喂；听着",
"oír"
],
"oyes": ["(you) hear",
"你听见",
"oír"
],
"pablo": ["Pablo (a name)",
"Pablo（人名）"
],
"paces": ["peace (hacer las paces: make up)",
"和好（hacer las paces）",
"paz"
],
"padre": ["father",
"爸爸"
],
"padres": ["parents",
"父母",
"padre"
],
"pagamos": ["we pay",
"我们付钱",
"pagar"
],
"palabra": ["word",
"单词"
],
"pantalla": ["screen",
"屏幕"
],
"papá": ["dad",
"爸爸"
],
"para": ["for; in order to",
"为了；给"
],
"parada": ["stop",
"车站（停靠站）"
],
"paradas": ["stops",
"站（复数）",
"parada"
],
"parece": ["(it) seems",
"好像；觉得",
"parecer"
],
"parecen": ["(they) seem",
"好像；觉得",
"parecer"
],
"parecido": ["similar",
"相似的"
],
"parque": ["park",
"公园"
],
"parte": ["part, half",
"部分；半场"
],
"participar": ["to take part",
"参加"
],
"partida": ["game, round",
"一局"
],
"partido": ["match",
"比赛"
],
"pasa": ["happens; come in!",
"发生；进来",
"pasar"
],
"pasado": ["last, past; happened",
"过去的；发生了",
"pasar"
],
"pasamos": ["we spent (time)",
"我们度过",
"pasar"
],
"pasó": ["(it) happened",
"发生了",
"pasar"
],
"patatas": ["potatoes",
"土豆（复数）",
"patata"
],
"patio": ["playground, yard",
"操场；院子"
],
"pedí": ["(I) ordered, asked for",
"我点了；我请求了",
"pedir"
],
"pediría": ["(I) would ask for",
"我会请求",
"pedir"
],
"pedirle": ["to ask you/him/her for",
"向您/他请求",
"pedir"
],
"pena": ["pity, sadness",
"遗憾；难过"
],
"pensaba": ["(I) thought",
"我以为",
"pensar"
],
"pequeñas": ["small",
"小的",
"pequeño"
],
"pequeño": ["small, little",
"小的"
],
"perder": ["to lose; to miss",
"丢失；错过"
],
"perdido": ["lost; missed",
"丢了；错过了",
"perder"
],
"perdiste": ["(you) missed; lost",
"你错过了",
"perder"
],
"perdón": ["sorry; forgiveness",
"对不起；原谅"
],
"perdona": ["sorry, excuse me",
"不好意思",
"perdonar"
],
"perdonas": ["(you) forgive",
"你原谅",
"perdonar"
],
"perdone": ["excuse me (formal)",
"不好意思（对您）",
"perdonar"
],
"perfecto": ["perfect",
"太好了；完美"
],
"permitan": ["(that they) allow",
"允许",
"permitir"
],
"pero": ["but",
"但是"
],
"persona": ["person",
"人"
],
"personaje": ["character",
"（故事）角色"
],
"personajes": ["characters",
"角色（复数）",
"personaje"
],
"pide": ["ask for!, order!",
"点（菜）；请求",
"pedir"
],
"pie": ["foot",
"脚"
],
"plan": ["plan",
"计划"
],
"plantas": ["plants",
"植物（复数）",
"planta"
],
"plato": ["plate; dish",
"盘子；菜"
],
"poco": ["little, a bit",
"少；一点"
],
"podemos": ["we can",
"我们可以",
"poder"
],
"podría": ["could",
"能（客气）",
"poder"
],
"podríamos": ["we could",
"我们可以（建议）",
"poder"
],
"podrías": ["(you) could",
"你可以（建议）",
"poder"
],
"pollo": ["chicken",
"鸡肉"
],
"pone": ["puts; gives (serves)",
"放；给（上菜）",
"poner"
],
"poner": ["to put; (la mesa) to lay",
"放；摆（餐具）"
],
"pones": ["(you) put",
"你放；你让",
"poner"
],
"pongo": ["(I) put; serve",
"我放；给你上",
"poner"
],
"ponte": ["put on (yourself)!",
"给自己敷上；穿上",
"ponerse"
],
"por": ["for; by; through",
"因为；通过；为了"
],
"porfa": ["please (informal)",
"拜托（口语）"
],
"porque": ["because",
"因为"
],
"portero": ["goalkeeper",
"守门员"
],
"posibilidades": ["chances, possibilities",
"可能性；机会",
"posibilidad"
],
"postre": ["dessert",
"甜点"
],
"práctica": ["practice",
"练习；熟练"
],
"practicando": ["practising",
"正在练习",
"practicar"
],
"practicarlo": ["to do it, to practise it",
"从事它；练它",
"practicar"
],
"preferiría": ["(I) would prefer",
"我更希望",
"preferir"
],
"prefieres": ["(you) prefer",
"你更喜欢",
"preferir"
],
"prefiero": ["(I) prefer",
"我更喜欢",
"preferir"
],
"preguntado": ["asked",
"问了",
"preguntar"
],
"preguntar": ["to ask",
"问"
],
"preocupe": ["(don't) worry",
"担心",
"preocuparse"
],
"preparado": ["prepared",
"准备了",
"preparar"
],
"preparas": ["(you) prepare",
"你准备",
"preparar"
],
"presentación": ["presentation",
"展示；演讲"
],
"presentamos": ["we present",
"我们展示",
"presentar"
],
"primero": ["first",
"第一；首先"
],
"principio": ["beginning",
"开头"
],
"probado": ["tried, tasted",
"试过；尝过",
"probar"
],
"probarlo": ["to try it",
"试试它",
"probar"
],
"problema": ["problem",
"问题"
],
"prohíban": ["(that they) ban",
"禁止",
"prohibir"
],
"prohibirse": ["to be banned",
"被禁止",
"prohibir"
],
"prometo": ["(I) promise",
"我保证",
"prometer"
],
"propones": ["(you) suggest",
"你提议",
"proponer"
],
"próxima": ["next",
"下一个",
"próximo"
],
"pude": ["(I) could, managed to",
"我能（做到了）",
"poder"
],
"pudieras": ["(if you) could",
"（如果你）能",
"poder"
],
"pueda": ["(that I/you) can",
"能",
"poder"
],
"puede": ["can; (puede que) maybe",
"能；（puede que 可能）",
"poder"
],
"puedes": ["(you) can",
"你能",
"poder"
],
"puedo": ["(I) can",
"我能",
"poder"
],
"puerta": ["door, entrance",
"门；门口"
],
"pues": ["well, then",
"那么；嗯"
],
"punta": ["tip, point",
"尖"
],
"punto": ["point",
"点"
],
"que": ["that; which; than",
"（连词）；……的；比"
],
"qué": ["what; how…!",
"什么；多么"
],
"queda": ["(it) is left; fits",
"剩下；（衣服）合身",
"quedar"
],
"quedáis": ["(you all) stay",
"你们留在；你们坐",
"quedar"
],
"quedamos": ["we meet; we stay",
"我们约见；我们留下",
"quedar"
],
"quedan": ["(they) are left; fit",
"剩下；穿着……",
"quedar"
],
"quedarse": ["to stay",
"留下；待着"
],
"quedé": ["(I) ended up, was left",
"我变得；我剩下",
"quedarse"
],
"querer": ["to want",
"想要"
],
"quería": ["(I) wanted; would like",
"我想要（客气）",
"querer"
],
"querías": ["(you) wanted",
"你想要",
"querer"
],
"queso": ["cheese",
"奶酪"
],
"quién": ["who",
"谁"
],
"quiera": ["(who) wants",
"想要",
"querer"
],
"quiere": ["(he/she) wants",
"他/她想要",
"querer"
],
"quieren": ["(they) want",
"他们想要",
"querer"
],
"quieres": ["(you) want",
"你想要",
"querer"
],
"quisieras": ["(that you) wanted",
"你想要",
"querer"
],
"rabia": ["rage, annoyance",
"生气；懊恼"
],
"ración": ["portion",
"一份"
],
"razón": ["reason; (tener razón) to be right",
"道理；（tener razón 有理）"
],
"recargar": ["to top up, recharge",
"充值；充电"
],
"recomendarías": ["(you) would recommend",
"你会推荐",
"recomendar"
],
"recomienda": ["(he/she) recommends",
"他/她推荐",
"recomendar"
],
"recomiéndame": ["recommend me!",
"给我推荐",
"recomendar"
],
"recomiendo": ["(I) recommend",
"我推荐",
"recomendar"
],
"recreo": ["break time",
"课间休息"
],
"recto": ["straight",
"直的；一直"
],
"recuerdas": ["(you) remember",
"你记得",
"recordar"
],
"recuperarás": ["(you) will get back",
"你会恢复",
"recuperar"
],
"redacción": ["essay, composition",
"作文"
],
"refugiamos": ["(we) took shelter",
"我们躲（雨）",
"refugiarse"
],
"regar": ["to water",
"浇水"
],
"reglas": ["rules",
"规则（复数）",
"regla"
],
"rendirte": ["to give up",
"放弃",
"rendirse"
],
"repartimos": ["(we) share out",
"我们分配",
"repartir"
],
"repasamos": ["we revise",
"我们复习",
"repasar"
],
"repasemos": ["(that we) revise",
"我们复习",
"repasar"
],
"repente": ["(de repente) suddenly",
"（de repente）突然"
],
"repetición": ["replay, repetition",
"回放；重复"
],
"repetirlo": ["to repeat it",
"重复它",
"repetir"
],
"resfriado": ["having a cold",
"感冒的"
],
"restaurante": ["restaurant",
"餐厅"
],
"resultados": ["results",
"结果（复数）",
"resultado"
],
"retraso": ["delay",
"延误"
],
"rota": ["broken",
"坏的",
"roto"
],
"roto": ["broken",
"坏的；断的",
"romper"
],
"ruta": ["route, trail",
"路线"
],
"sábado": ["Saturday",
"星期六"
],
"sabe": ["(he/she) knows",
"他/她知道",
"saber"
],
"sabéis": ["(you all) know",
"你们知道",
"saber"
],
"sabido": ["known",
"知道",
"saber"
],
"sabor": ["flavour",
"味道；口味"
],
"sacapuntas": ["pencil sharpener",
"卷笔刀"
],
"sacar": ["to take out; (punta) to sharpen",
"拿出；削（铅笔）"
],
"sale": ["leaves, goes out; comes out",
"出发；出来",
"salir"
],
"salido": ["turned out; gone out",
"结果是；出去了",
"salir"
],
"salsa": ["sauce",
"酱汁"
],
"se": ["himself/herself/itself; one",
"自己；人们"
],
"sé": ["(I) know",
"我知道",
"saber"
],
"sea": ["(that it) is",
"是",
"ser"
],
"secos": ["dry",
"干的",
"seco"
],
"secreto": ["secret",
"秘密"
],
"segunda": ["second",
"第二",
"segundo"
],
"segundo": ["second; main course",
"第二；主菜"
],
"seguro": ["sure; surely",
"肯定"
],
"semana": ["week",
"星期"
],
"semanas": ["weeks",
"星期（复数）",
"semana"
],
"sepa": ["(that I) know",
"知道",
"saber"
],
"ser": ["to be",
"是"
],
"sería": ["would be",
"会是",
"ser"
],
"serie": ["series",
"剧集"
],
"servilleta": ["napkin",
"餐巾纸"
],
"si": ["if",
"如果"
],
"sí": ["yes",
"是的"
],
"sido": ["been",
"是（过去分词）",
"ser"
],
"siempre": ["always",
"总是"
],
"sientas": ["(you) sit",
"你坐",
"sentarse"
],
"siento": ["(lo siento) I'm sorry; I feel",
"（lo siento 对不起）；我感到",
"sentir"
],
"sierra": ["mountains",
"山区"
],
"sigue": ["keep going!; continues",
"继续；一直走",
"seguir"
],
"siguen": ["(they) keep, continue",
"他们继续",
"seguir"
],
"siguiente": ["next",
"下一个"
],
"sin": ["without",
"没有；不"
],
"sirve": ["(it) is useful, is valid",
"有用；能用",
"servir"
],
"sitio": ["place",
"地方"
],
"sobra": ["(there) is more than enough",
"多余；绰绰有余",
"sobrar"
],
"sobre": ["about; on",
"关于；在……上面"
],
"sol": ["sun; (Sol) a Madrid station",
"太阳；太阳门（站名）"
],
"solo": ["only; alone",
"只；独自"
],
"son": ["(they) are",
"（他们）是",
"ser"
],
"sopa": ["soup",
"汤"
],
"su": ["his, her, your",
"他的；她的；您的"
],
"suena": ["(it) sounds",
"听起来",
"sonar"
],
"supuesto": ["(por supuesto) of course",
"（por supuesto）当然"
],
"tal": ["such; (qué tal) how are…",
"这样的；（qué tal 怎么样）"
],
"también": ["also, too",
"也"
],
"tan": ["so",
"这么"
],
"taquilla": ["ticket office",
"售票处"
],
"tarde": ["afternoon; late",
"下午；晚"
],
"tardes": ["afternoons",
"下午（复数）",
"tarde"
],
"tarjeta": ["card",
"卡"
],
"tarrina": ["tub",
"杯装"
],
"te": ["you, to you",
"你；给你"
],
"tema": ["topic",
"主题"
],
"temas": ["topics, units",
"主题；单元（复数）",
"tema"
],
"tenéis": ["(you all) have",
"你们有",
"tener"
],
"tenemos": ["we have",
"我们有；（tenemos que）我们得",
"tener"
],
"tenerte": ["to have you",
"有你",
"tener"
],
"tenga": ["(that it) has",
"有",
"tener"
],
"tengo": ["(I) have",
"我有",
"tener"
],
"tenía": ["(I) had",
"我（当时）有",
"tener"
],
"terminar": ["to finish",
"完成"
],
"terminemos": ["(when we) finish",
"（等）我们结束",
"terminar"
],
"termino": ["(I) finish",
"我完成",
"terminar"
],
"terraza": ["terrace, outdoor tables",
"露天座"
],
"ti": ["you",
"你（介词后）"
],
"tiempo": ["time; weather",
"时间；天气"
],
"tienda": ["shop",
"商店"
],
"tiene": ["has",
"有",
"tener"
],
"tienen": ["(they) have",
"他们有",
"tener"
],
"tienes": ["(you) have",
"你有",
"tener"
],
"típico": ["typical",
"典型的；地道的"
],
"tique": ["receipt",
"小票"
],
"tiré": ["(I) threw",
"我扔了",
"tirar"
],
"títeres": ["puppets",
"木偶",
"títere"
],
"toalla": ["towel",
"毛巾"
],
"tobillo": ["ankle",
"脚踝"
],
"toca": ["(me toca) it's my turn",
"（me toca）轮到我",
"tocar"
],
"todo": ["everything, all",
"全部；一切"
],
"todos": ["everyone, all",
"所有人"
],
"toledo": ["Toledo (a city)",
"托莱多（城市）"
],
"toma": ["here you go!; take!; yes!",
"给你；拿着；耶",
"tomar"
],
"tomamos": ["we had (to eat/drink)",
"我们喝了；我们吃了",
"tomar"
],
"tomar": ["to have, to take",
"吃；喝；拿"
],
"tomate": ["tomato",
"番茄"
],
"torcido": ["twisted",
"扭伤了",
"torcer"
],
"tortilla": ["Spanish omelette",
"土豆蛋饼"
],
"tortuga": ["turtle",
"乌龟"
],
"tortugas": ["turtles",
"乌龟（复数）",
"tortuga"
],
"trabaja": ["(he/she) works",
"他/她工作",
"trabajar"
],
"trabajando": ["working",
"正在工作",
"trabajar"
],
"trabajar": ["to work",
"工作"
],
"trabajo": ["work, project",
"作业；工作"
],
"traer": ["to bring",
"带来"
],
"traído": ["brought",
"带来了",
"traer"
],
"tranquilidad": ["calm",
"别急；安静"
],
"transbordo": ["change (of trains)",
"换乘"
],
"trata": ["(tratar de) is about",
"（tratar de）讲的是",
"tratar"
],
"trato": ["deal",
"约定；成交"
],
"tren": ["train",
"火车"
],
"tres": ["three",
"三"
],
"tribunal": ["Tribunal (a metro station)",
"Tribunal（地铁站名）"
],
"triste": ["sad",
"难过的"
],
"trozo": ["piece",
"一块"
],
"tu": ["your",
"你的"
],
"tú": ["you",
"你"
],
"tus": ["your",
"你的（复数）"
],
"tuviera": ["(that he/she) had",
"有",
"tener"
],
"tuviste": ["(you) had",
"你有过",
"tener"
],
"tuyo": ["yours",
"你的"
],
"uf": ["phew, ugh",
"唉"
],
"última": ["last",
"最后的",
"último"
],
"último": ["last",
"最后的"
],
"un": ["a, an",
"一个"
],
"una": ["a, an; one",
"一个"
],
"uno": ["one",
"一"
],
"unos": ["some, a few",
"一些；几个"
],
"usaríamos": ["we would use",
"我们会用",
"usar"
],
"uy": ["oops, oh",
"哎呀"
],
"va": ["goes",
"去；进展",
"ir"
],
"vais": ["(you all) go",
"你们去",
"ir"
],
"vale": ["OK; (vale la pena) it's worth",
"好的；（vale la pena 值得）",
"valer"
],
"vamos": ["we go; let's go",
"我们去；走吧",
"ir"
],
"van": ["(they) go",
"他们去",
"ir"
],
"vas": ["(you) go",
"你去",
"ir"
],
"vasos": ["glasses",
"杯子（复数）",
"vaso"
],
"vaya": ["oh dear; well",
"哎呀"
],
"veces": ["times",
"次（复数）",
"vez"
],
"veía": ["(I) was watching",
"我（当时）在看",
"ver"
],
"veinte": ["twenty",
"二十"
],
"venderías": ["(you) would sell",
"你会卖",
"vender"
],
"venir": ["to come",
"来"
],
"veo": ["(I) see",
"我看见",
"ver"
],
"ver": ["to see, to watch",
"看"
],
"verano": ["summer",
"夏天"
],
"verdad": ["truth; right?",
"真相；对吧"
],
"verduras": ["vegetables",
"蔬菜（复数）",
"verdura"
],
"veremos": ["we'll see",
"我们看看再说",
"ver"
],
"verte": ["to see you",
"见到你",
"ver"
],
"vez": ["time, occasion",
"次"
],
"vi": ["(I) saw",
"我看见了",
"ver"
],
"vía": ["track, platform",
"站台；轨道"
],
"viajar": ["to travel",
"旅行"
],
"viajas": ["(you) travel",
"你旅行",
"viajar"
],
"viaje": ["trip, journey",
"旅行"
],
"vida": ["life",
"生活；一生"
],
"videojuego": ["video game",
"电子游戏"
],
"vídeos": ["videos",
"视频（复数）",
"vídeo"
],
"viene": ["comes; (te viene bien) suits you",
"来；（te viene bien 方便）",
"venir"
],
"vienes": ["(you) come",
"你来",
"venir"
],
"viernes": ["Friday",
"星期五"
],
"vista": ["sight; seen",
"视力；看见"
],
"viste": ["(you) saw",
"你看见了",
"ver"
],
"vivir": ["to live",
"生活；居住"
],
"volcanes": ["volcanoes",
"火山（复数）",
"volcán"
],
"volvemos": ["we come back",
"我们回来",
"volver"
],
"volver": ["to return",
"回来"
],
"volvería": ["(I) would come back",
"我会回来",
"volver"
],
"voy": ["(I) go",
"我去",
"ir"
],
"vuelve": ["(it) comes back",
"回来",
"volver"
],
"y": ["and",
"和"
],
"ya": ["already; now",
"已经；现在就"
],
"yo": ["I",
"我"
],
"zapatillas": ["trainers",
"运动鞋",
"zapatilla"
],
"zumo": ["juice",
"果汁"
],
"abrir": ["to open",
"打开"
],
"abuela": ["grandmother",
"奶奶；外婆"
],
"agotada": ["exhausted",
"筋疲力尽的",
"agotado"
],
"águila": ["eagle",
"老鹰"
],
"aguja": ["needle",
"针"
],
"ahí": ["there",
"那儿"
],
"alas": ["wings",
"翅膀（复数）",
"ala"
],
"alto": ["high, tall",
"高的"
],
"amigas": ["friends",
"朋友们（女）",
"amiga"
],
"aparece": ["(it) appears",
"出现",
"aparecer"
],
"aparecía": ["(it) was turning up",
"（一直）出现",
"aparecer"
],
"aprendido": ["learned",
"学会了",
"aprender"
],
"aquel": ["that",
"那个（远）"
],
"aquella": ["that",
"那个（远）"
],
"arena": ["sand",
"沙子"
],
"arreglar": ["to repair",
"修补"
],
"ave": ["bird",
"鸟"
],
"aves": ["birds",
"鸟（复数）",
"ave"
],
"avisa": ["(she) warns",
"她提醒",
"avisar"
],
"bajó": ["(she) came down",
"她降下来了",
"bajar"
],
"bastón": ["walking stick",
"拐杖"
],
"brillante": ["brilliant",
"绝妙的；闪亮的"
],
"buscando": ["looking for",
"正在找",
"buscar"
],
"buscar": ["to look for",
"找"
],
"buscó": ["(she) looked for",
"她找了",
"buscar"
],
"cabezota": ["stubborn",
"固执的"
],
"caminar": ["to walk",
"走路"
],
"cansaron": ["(they) got tired",
"他们厌倦了",
"cansarse"
],
"cansó": ["(she) got tired",
"她累了",
"cansarse"
],
"cesta": ["basket",
"篮子"
],
"cielo": ["sky",
"天空"
],
"cogí": ["(I) took",
"我拿了",
"coger"
],
"cogieron": ["(they) took",
"他们拿了",
"coger"
],
"comí": ["(I) ate",
"我吃了",
"comer"
],
"como": ["as, like; since",
"像；因为"
],
"contaba": ["(she) used to tell",
"她（常）讲",
"contar"
],
"contestan": ["(they) answer",
"他们回答",
"contestar"
],
"contestó": ["(she) answered",
"她回答了",
"contestar"
],
"corremos": ["we run",
"我们跑",
"correr"
],
"corrí": ["(I) ran",
"我跑了",
"correr"
],
"corriendo": ["running",
"跑着",
"correr"
],
"coser": ["to sew",
"缝"
],
"coserlas": ["to sew them",
"缝它们",
"coser"
],
"cosió": ["(she) sewed",
"她缝了",
"coser"
],
"darme": ["to give me",
"给我",
"dar"
],
"date": ["(date prisa) hurry up!",
"（date prisa）快点",
"dar"
],
"debajo": ["under",
"下面"
],
"decepción": ["disappointment",
"失望"
],
"dejaron": ["(they) left",
"他们留下了",
"dejar"
],
"dejó": ["(she) left",
"她放下了",
"dejar"
],
"devolvió": ["(it) returned",
"归还了",
"devolver"
],
"di": ["(me di cuenta) I realised; I gave",
"（me di cuenta 我意识到）；我给了",
"dar"
],
"dijeron": ["(they) said",
"他们说了",
"decir"
],
"dijo": ["(she) said",
"她说了",
"decir"
],
"dormir": ["to sleep",
"睡觉"
],
"dulce": ["sweet",
"甜的"
],
"ellas": ["they (female)",
"她们"
],
"ellos": ["they",
"他们"
],
"encima": ["on top",
"在上面"
],
"encontró": ["(she) found",
"她找到了",
"encontrar"
],
"encuentras": ["(you) find",
"你找到",
"encontrar"
],
"entré": ["(I) went in",
"我进去了",
"entrar"
],
"eran": ["(they) were",
"他们（过去）是",
"ser"
],
"escarba": ["(she) scratches, digs",
"她刨",
"escarbar"
],
"escarbando": ["scratching, digging",
"正在刨",
"escarbar"
],
"escondeos": ["hide!",
"你们躲起来",
"esconderse"
],
"escondí": ["(I) hid",
"我藏了",
"esconder"
],
"escondida": ["hidden",
"藏着的",
"esconder"
],
"evitarla": ["to avoid her",
"躲着她",
"evitar"
],
"excepto": ["except",
"除了"
],
"favorita": ["favourite",
"最喜欢的",
"favorito"
],
"fuera": ["outside; (that I) went",
"外面；去",
"ir / ser"
],
"fuerte": ["strong",
"强烈的；强壮的"
],
"gallina": ["hen",
"母鸡"
],
"gran": ["big, great",
"大的",
"grande"
],
"haber": ["(tiene que haber) there must be",
"（tiene que haber 肯定有）"
],
"había": ["there was; had (done)",
"有；已经（过去）",
"haber"
],
"habían": ["(they) had (done)",
"他们已经（过去）",
"haber"
],
"haciendo": ["doing",
"正在做",
"hacer"
],
"haz": ["do!",
"做",
"hacer"
],
"hijos": ["children",
"孩子们",
"hijo"
],
"hizo": ["(she) made, did",
"她做了",
"hacer"
],
"hojas": ["leaves",
"叶子（复数）",
"hoja"
],
"huerto": ["vegetable garden",
"菜园"
],
"insistió": ["(she) insisted",
"她坚持说",
"insistir"
],
"justa": ["fair",
"公平的",
"justo"
],
"llamaron": ["(they) called",
"他们叫了",
"llamar"
],
"llegó": ["(it) arrived, came",
"到了；来了",
"llegar"
],
"lleno": ["full",
"满的"
],
"llevé": ["(I) took",
"我带去了",
"llevar"
],
"llevó": ["(she) took away",
"她带走了",
"llevar"
],
"maduraba": ["(she) ripened",
"她催熟",
"madurar"
],
"maduro": ["ripe",
"熟的"
],
"maduros": ["ripe",
"熟的",
"maduro"
],
"mágica": ["magic",
"神奇的",
"mágico"
],
"mágicas": ["magic",
"神奇的",
"mágico"
],
"mágico": ["magic",
"神奇的"
],
"mandó": ["(she) sent, told",
"她派；她叫",
"mandar"
],
"manta": ["blanket",
"毯子"
],
"maravilloso": ["wonderful",
"美妙的"
],
"mercado": ["market",
"市场"
],
"nietos": ["grandchildren",
"孙辈",
"nieto"
],
"ninguna": ["none, not any",
"没有一个"
],
"niña": ["girl, child",
"女孩；孩子"
],
"noté": ["(I) noticed",
"我注意到了",
"notar"
],
"nuestras": ["our, ours",
"我们的",
"nuestro"
],
"oí": ["(I) heard",
"我听见了",
"oír"
],
"olor": ["smell",
"气味"
],
"paja": ["straw",
"草；麦秆"
],
"pájaros": ["birds",
"鸟（复数）",
"pájaro"
],
"pasé": ["(I) passed",
"我走过了",
"pasar"
],
"paz": ["peace",
"和平"
],
"perdían": ["(they) lost, dropped",
"她们掉落",
"perder"
],
"pidieron": ["(they) asked for",
"他们请求了",
"pedir"
],
"pidió": ["(she) asked for",
"她请求了",
"pedir"
],
"plátano": ["banana",
"香蕉"
],
"plátanos": ["bananas",
"香蕉（复数）",
"plátano"
],
"plumas": ["feathers",
"羽毛（复数）",
"pluma"
],
"podía": ["could",
"（当时）能",
"poder"
],
"pollito": ["chick",
"小鸡"
],
"pollitos": ["chicks",
"小鸡（复数）",
"pollito"
],
"preciosas": ["beautiful",
"漂亮的",
"precioso"
],
"pregunté": ["(I) asked",
"我问了",
"preguntar"
],
"preguntó": ["(she) asked",
"她问了",
"preguntar"
],
"preparar": ["to prepare",
"准备"
],
"prisa": ["hurry",
"匆忙"
],
"pronto": ["soon",
"很快"
],
"puntillas": ["(de puntillas) on tiptoe",
"（de puntillas）踮着脚"
],
"quedarme": ["to stay",
"留下",
"quedarse"
],
"quizás": ["perhaps",
"也许"
],
"rápido": ["fast, quickly",
"快"
],
"recoger": ["to pick up, collect",
"收集；捡"
],
"recogía": ["(she) was picking",
"她正在摘",
"recoger"
],
"región": ["region",
"地区"
],
"respondió": ["(she) replied",
"她回答了",
"responder"
],
"robar": ["to steal",
"偷"
],
"rogó": ["(she) begged",
"她恳求了",
"rogar"
],
"sabía": ["(I) knew",
"我（当时）知道",
"saber"
],
"salid": ["get out!",
"你们出来",
"salir"
],
"salir": ["to go out",
"出去"
],
"seas": ["(don't) be",
"（不要）是",
"ser"
],
"secretos": ["secrets",
"秘密（复数）",
"secreto"
],
"seguía": ["(she) kept on",
"她还在继续",
"seguir"
],
"sentada": ["sitting",
"坐着的",
"sentado"
],
"sombra": ["shadow",
"影子"
],
"somos": ["we are",
"我们是",
"ser"
],
"sonriendo": ["smiling",
"正在笑",
"sonreír"
],
"sonríes": ["(you) smile",
"你笑",
"sonreír"
],
"suelo": ["floor, ground",
"地面"
],
"sus": ["her, his, their",
"她的；他的；他们的（复数）"
],
"tendrás": ["(you) will have",
"你将得",
"tener"
],
"tierra": ["earth, ground",
"土地"
],
"todavía": ["still; yet",
"还；仍然"
],
"tontos": ["silly",
"傻的",
"tonto"
],
"toser": ["to cough",
"咳嗽"
],
"tráeme": ["bring me!",
"给我拿来",
"traer"
],
"tuve": ["(I) had",
"我有了",
"tener"
],
"tuvo": ["(she) had (to)",
"她（不得不）；有了",
"tener"
],
"unas": ["some",
"一些"
],
"única": ["only one",
"唯一的",
"único"
],
"vendía": ["(she) used to sell",
"她（以前常）卖",
"vender"
],
"vestido": ["dress",
"裙子"
],
"vieja": ["old",
"旧的；老的",
"viejo"
],
"vino": ["(she) came",
"她来了",
"venir"
],
"visitar": ["to visit",
"拜访"
],
"visitarla": ["to visit her",
"去看她",
"visitar"
],
"visto": ["seen",
"看见过",
"ver"
],
"vivían": ["(they) lived",
"她们（当时）生活",
"vivir"
],
"volar": ["to fly",
"飞"
],
"voló": ["(she) flew",
"她飞了",
"volar"
],
"volví": ["(I) came back",
"我回来了",
"volver"
],
"volvió": ["(she) came back",
"她回来了",
"volver"
],
"voz": ["voice",
"声音"
],
"abuelos": ["grandparents",
"爷爷奶奶",
"abuelo"
],
"aburrida": ["boring",
"无聊的",
"aburrido"
],
"alegro": ["(me alegro) I'm glad",
"（me alegro）我很高兴",
"alegrarse"
],
"ana": ["Ana (a name)",
"Ana（人名）"
],
"aplazado": ["postponed",
"推迟了",
"aplazar"
],
"aprobarás": ["(you) will pass",
"你会通过（考试）",
"aprobar"
],
"avión": ["plane",
"飞机"
],
"ayudara": ["(that I) helped",
"帮助",
"ayudar"
],
"bebas": ["(that you) drink",
"喝",
"beber"
],
"biblioteca": ["library",
"图书馆"
],
"boca": ["mouth",
"嘴"
],
"boli": ["pen",
"圆珠笔"
],
"bosque": ["forest",
"森林"
],
"buen": ["good",
"好的",
"bueno"
],
"buscarlo": ["to look for him/it",
"找他/它",
"buscar"
],
"caminamos": ["we walked",
"我们走了",
"caminar"
],
"cántaros": ["jugs (a cántaros: pouring)",
"水罐（a cántaros 倾盆）",
"cántaro"
],
"cartas": ["cards; letters",
"纸牌；信",
"carta"
],
"cayó": ["(it) fell",
"掉了",
"caer"
],
"cerrada": ["closed",
"关着的",
"cerrado"
],
"chico": ["boy",
"男孩"
],
"cien": ["a hundred",
"一百"
],
"coches": ["cars",
"汽车（复数）",
"coche"
],
"comido": ["eaten",
"吃了",
"comer"
],
"comprarlos": ["to buy them",
"买它们",
"comprar"
],
"concierto": ["concert",
"音乐会"
],
"conmigo": ["with me",
"和我"
],
"conozco": ["(I) know",
"我认识",
"conocer"
],
"construido": ["built",
"建造的",
"construir"
],
"corregidos": ["marked, corrected",
"批改好的",
"corregir"
],
"cortes": ["(no te cortes) don't be shy",
"（no te cortes）别不好意思",
"cortarse"
],
"cuarto": ["quarter; fourth",
"一刻钟；第四"
],
"cumpleaños": ["birthday",
"生日"
],
"dado": ["given",
"给了",
"dar"
],
"das": ["(you) give; (te das prisa) hurry",
"你给；（te das prisa 你赶快）",
"dar"
],
"dejo": ["(I) lend, leave",
"我借给；我留",
"dejar"
],
"dijeras": ["(that you) told",
"告诉；说",
"decir"
],
"dormida": ["asleep",
"睡着的",
"dormido"
],
"duelen": ["(they) hurt",
"疼",
"doler"
],
"durante": ["during, for",
"在……期间"
],
"durmiendo": ["sleeping",
"正在睡觉",
"dormir"
],
"elige": ["choose!",
"选",
"elegir"
],
"empezado": ["started",
"开始了",
"empezar"
],
"empieza": ["(it) starts",
"开始",
"empezar"
],
"encantó": ["(I) loved it",
"非常喜欢（过去）",
"encantar"
],
"enfermo": ["ill",
"生病的"
],
"enfrente": ["opposite",
"对面"
],
"entendido": ["understood",
"明白了",
"entender"
],
"entiendas": ["(that you) understand",
"明白",
"entender"
],
"esos": ["those",
"那些"
],
"estado": ["been",
"在（过去分词）",
"estar"
],
"estáis": ["(you all) are",
"你们在；你们处于",
"estar"
],
"estés": ["(that you) are",
"你在",
"estar"
],
"estudiar": ["to study",
"学习"
],
"estudias": ["(you) study",
"你学习",
"estudiar"
],
"excursión": ["trip, outing",
"郊游"
],
"extraña": ["(me extraña) I find it odd",
"（me extraña）我觉得奇怪",
"extrañar"
],
"fiesta": ["party",
"派对"
],
"fregaba": ["was washing (dishes)",
"（当时）在洗碗",
"fregar"
],
"frío": ["cold",
"冷"
],
"fuimos": ["we went",
"我们去了",
"ir"
],
"fútbol": ["football",
"足球"
],
"gustan": ["(I) like (them)",
"喜欢（复数）",
"gustar"
],
"habíamos": ["we had (done)",
"我们已经（过去）",
"haber"
],
"hablaría": ["(I) would talk",
"我会谈",
"hablar"
],
"hable": ["(who) speaks",
"说",
"hablar"
],
"hacía": ["(it) was (weather); did",
"（天气）是；做",
"hacer"
],
"hará": ["(it) will be (weather)",
"（天气）将会",
"hacer"
],
"harías": ["(you) would do",
"你会做",
"hacer"
],
"hermano": ["brother",
"哥哥；弟弟"
],
"hermanos": ["brothers; siblings",
"兄弟姐妹",
"hermano"
],
"hubieras": ["(if you) had",
"（如果你）已经",
"haber"
],
"idiomas": ["languages",
"语言（复数）",
"idioma"
],
"igual": ["same; (me da igual) I don't mind",
"一样；（me da igual 我无所谓）"
],
"interrumpa": ["(that I) interrupt",
"打断",
"interrumpir"
],
"invitarme": ["to invite me",
"邀请我",
"invitar"
],
"iremos": ["we will go",
"我们将去",
"ir"
],
"joven": ["young",
"年轻的"
],
"jugaba": ["used to play",
"（以前常）玩",
"jugar"
],
"junio": ["June",
"六月"
],
"kilos": ["kilos",
"公斤",
"kilo"
],
"lávate": ["wash (yourself)!",
"洗（自己的手）",
"lavarse"
],
"listos": ["ready",
"准备好的",
"listo"
],
"llama": ["call!",
"叫；打电话",
"llamar"
],
"llamarte": ["to call you",
"给你打电话",
"llamar"
],
"llamo": ["(I) call",
"我打电话",
"llamar"
],
"llegamos": ["we arrived",
"我们到了",
"llegar"
],
"llegué": ["(I) arrived",
"我到了",
"llegar"
],
"llegues": ["(don't) arrive",
"（不要）到",
"llegar"
],
"llévate": ["take with you!",
"带上",
"llevarse"
],
"lleves": ["(that you) take me",
"带（我）去",
"llevar"
],
"llovía": ["(it) was raining",
"（当时）下着雨",
"llover"
],
"lloviendo": ["raining",
"正在下雨",
"llover"
],
"llueva": ["(even if it) rains",
"下雨",
"llover"
],
"llueve": ["(it) rains",
"下雨",
"llover"
],
"lotería": ["lottery",
"彩票"
],
"luis": ["Luis (a name)",
"Luis（人名）"
],
"manos": ["hands",
"手（复数）",
"mano"
],
"manzanas": ["apples",
"苹果（复数）",
"manzana"
],
"mar": ["sea",
"大海"
],
"marta": ["Marta (a name)",
"Marta（人名）"
],
"martes": ["Tuesday",
"星期二"
],
"mayor": ["grown-up, older",
"长大的；年长的"
],
"mucha": ["a lot of",
"很多",
"mucho"
],
"paraguas": ["umbrella",
"雨伞"
],
"parques": ["parks",
"公园（复数）",
"parque"
],
"pedro": ["Pedro (a name)",
"Pedro（人名）"
],
"película": ["film",
"电影"
],
"películas": ["films",
"电影（复数）",
"película"
],
"perderás": ["(you) will miss",
"你会错过",
"perder"
],
"perro": ["dog",
"狗"
],
"pies": ["feet",
"脚（复数）",
"pie"
],
"pillado": ["caught",
"抓住了；发现了",
"pillar"
],
"piloto": ["pilot",
"飞行员"
],
"piscina": ["swimming pool",
"游泳池"
],
"pizza": ["pizza",
"披萨"
],
"platos": ["plates, dishes",
"盘子（复数）",
"plato"
],
"playa": ["beach",
"海滩"
],
"ponía": ["was putting; (la mesa) laying",
"（当时）在放；在摆",
"poner"
],
"primera": ["first",
"第一",
"primero"
],
"primos": ["cousins",
"表（堂）兄弟姐妹",
"primo"
],
"profesora": ["teacher (female)",
"女老师"
],
"pueblo": ["village",
"村子"
],
"puente": ["bridge",
"桥"
],
"quedado": ["arranged to meet; stayed",
"约好了；留下",
"quedar"
],
"quema": ["(it) is burning hot",
"烫",
"quemar"
],
"quiero": ["(I) want",
"我想要",
"querer"
],
"quince": ["fifteen",
"十五"
],
"regalo": ["present",
"礼物"
],
"reunión": ["meeting",
"会议"
],
"seis": ["six",
"六"
],
"simpática": ["nice, friendly",
"人很好的",
"simpático"
],
"sonó": ["(it) rang",
"响了",
"sonar"
],
"soy": ["(I) am",
"我是",
"ser"
],
"suerte": ["luck",
"运气"
],
"tarta": ["cake",
"蛋糕"
],
"teatro": ["theatre",
"剧场"
],
"tele": ["TV",
"电视（口语）"
],
"teléfono": ["telephone",
"电话"
],
"tengas": ["(that you) have",
"有",
"tener"
],
"tenis": ["tennis",
"网球"
],
"terminado": ["finished",
"完成了",
"terminar"
],
"tocara": ["(if you) won; touched",
"（如果）中（奖）；碰",
"tocar"
],
"toques": ["(don't) touch",
"（别）碰",
"tocar"
],
"trabajos": ["assignments, jobs",
"作业；工作（复数）",
"trabajo"
],
"tuviéramos": ["(if we) had",
"（要是我们）有",
"tener"
],
"vacaciones": ["holidays",
"假期"
],
"valencia": ["Valencia (a city)",
"瓦伦西亚（城市）"
],
"vaso": ["glass",
"杯子"
],
"vemos": ["we see (each other)",
"我们见面",
"ver"
],
"vendría": ["(he/she) would come",
"他/她会来",
"venir"
],
"venga": ["(that she) comes; come on!",
"来；快点",
"venir"
],
"venido": ["come",
"来了",
"venir"
],
"ventana": ["window",
"窗户"
],
"viajado": ["travelled",
"旅行过",
"viajar"
],
"viendo": ["watching",
"正在看",
"ver"
],
"vinieron": ["(they) came",
"他们来了",
"venir"
],
"vivíamos": ["we used to live",
"我们（以前）住",
"vivir"
],
"vivimos": ["we live",
"我们住",
"vivir"
],
"volaría": ["(I) would fly",
"我会飞",
"volar"
],
"volvimos": ["we went back",
"我们回去了",
"volver"
],
"vosotros": ["you all",
"你们"
],
"zapatos": ["shoes",
"鞋（复数）",
"zapato"
],
"abajo": ["below, down",
"下面"
],
"abierto": ["opened, open",
"打开了",
"abrir"
],
"abre": ["(it) opens",
"打开",
"abrir"
],
"abrigue": ["(that it) keeps warm",
"保暖",
"abrigar"
],
"acaba": ["(he/she/it) finishes; (acaba de) has just",
"结束；（acaba de 刚刚）",
"acabar"
],
"acabando": ["finishing",
"正在完成",
"acabar"
],
"acabar": ["to finish",
"结束"
],
"acabe": ["(when it) ends",
"（等）结束",
"acabar"
],
"acampada": ["camping trip",
"露营"
],
"acaso": ["(por si acaso) just in case",
"（por si acaso）以防万一"
],
"aceite": ["oil",
"油"
],
"actuado": ["performed",
"表演过",
"actuar"
],
"admiten": ["(they) accept",
"（他们）允许",
"admitir"
],
"adoptamos": ["we adopt",
"我们领养",
"adoptar"
],
"adoptarlo": ["to adopt it",
"领养它",
"adoptar"
],
"agradezco": ["(I) appreciate, thank",
"我感谢",
"agradecer"
],
"allá": ["there",
"那边"
],
"alta": ["high, tall",
"高的",
"alto"
],
"amable": ["kind",
"和善的；好心的"
],
"ambiente": ["atmosphere",
"气氛"
],
"andar": ["to walk",
"走路"
],
"apagad": ["turn off! (you all)",
"你们关掉",
"apagar"
],
"aparcando": ["parking",
"正在停车",
"aparcar"
],
"apetece": ["(me apetece) I fancy",
"（me apetece）我想要",
"apetecer"
],
"aplasten": ["(so they don't) get squashed",
"压坏",
"aplastar"
],
"aplauden": ["(they) clap",
"他们鼓掌",
"aplaudir"
],
"aprende": ["(one) learns",
"学到",
"aprender"
],
"aprender": ["to learn",
"学习；学会"
],
"aprieta": ["(it) is tight",
"（衣服）紧",
"apretar"
],
"arriba": ["up, at the top",
"上面"
],
"artificiales": ["artificial; (fuegos) fireworks",
"人造的；（fuegos artificiales 烟花）"
],
"atención": ["attention",
"注意"
],
"atracción": ["ride, attraction",
"游乐项目"
],
"atreves": ["(you) dare",
"你敢",
"atreverse"
],
"autocar": ["coach",
"大巴"
],
"autorización": ["permission slip",
"同意书"
],
"avisar": ["to warn, to tell",
"提醒；通知"
],
"ayudado": ["helped",
"帮助过",
"ayudar"
],
"ayudas": ["(you) help",
"你帮",
"ayudar"
],
"ayude": ["(that I) help",
"帮助",
"ayudar"
],
"bajar": ["to lower; to go down",
"放低；下来"
],
"baratas": ["cheap",
"便宜的",
"barato"
],
"barato": ["cheap",
"便宜的"
],
"barcelona": ["Barcelona (a city)",
"巴塞罗那（城市）"
],
"bate": ["beat! (eggs)",
"打（鸡蛋）",
"batir"
],
"beso": ["kiss",
"吻；亲亲"
],
"bicho": ["insect, bug",
"虫子"
],
"bienvenidos": ["welcome",
"欢迎"
],
"blanca": ["white",
"白的",
"blanco"
],
"blanco": ["white; blank",
"白色；空白"
],
"blandas": ["soft",
"软的",
"blando"
],
"bocadillo": ["sandwich (baguette)",
"（长面包）三明治"
],
"bolsas": ["bags",
"袋子（复数）",
"bolsa"
],
"bomba": ["bomb; (pasarlo bomba) have a blast",
"炸弹；（pasarlo bomba 玩得超开心）"
],
"borrosa": ["blurry",
"模糊的",
"borroso"
],
"botiquín": ["first-aid kit",
"急救包"
],
"brazo": ["arm",
"胳膊"
],
"broma": ["joke",
"玩笑"
],
"búho": ["owl",
"猫头鹰"
],
"buscaba": ["(I) was looking for",
"我在找",
"buscar"
],
"cabalgata": ["parade",
"游行"
],
"cabe": ["(it) fits",
"放得下",
"caber"
],
"caben": ["(they) fit",
"放得下（复数）",
"caber"
],
"cae": ["(se me cae) I'm dropping it; falls",
"（se me cae）要掉了；掉下",
"caer"
],
"caemos": ["we fall",
"我们摔倒",
"caer"
],
"caigo": ["(I) fall",
"我摔倒",
"caer"
],
"caja": ["box",
"箱子；盒子"
],
"calcetín": ["sock",
"袜子"
],
"caldo": ["broth",
"热汤；清汤"
],
"calentito": ["nice and warm",
"热乎乎的",
"caliente"
],
"calmarte": ["to calm down",
"让自己平静",
"calmar"
],
"cama": ["bed",
"床"
],
"cambiando": ["changing",
"正在换",
"cambiar"
],
"camellos": ["camels",
"骆驼（复数）",
"camello"
],
"campanada": ["chime",
"钟声"
],
"capucha": ["hood",
"帽兜"
],
"cara": ["face",
"脸"
],
"caramelos": ["sweets",
"糖果（复数）",
"caramelo"
],
"cariño": ["sweetheart, darling",
"宝贝；亲爱的"
],
"carrera": ["race",
"赛跑；比赛"
],
"carta": ["letter",
"信"
],
"cartón": ["cardboard",
"纸板"
],
"cebolla": ["onion",
"洋葱"
],
"celebras": ["(you) celebrate",
"你庆祝",
"celebrar"
],
"centro": ["centre",
"中间；中心"
],
"china": ["China",
"中国"
],
"chis": ["shh!",
"嘘！"
],
"chulo": ["cool, nice",
"很棒的；很酷的"
],
"cincuenta": ["fifty",
"五十"
],
"clavo": ["(I) fix down, nail",
"我钉",
"clavar"
],
"cocinar": ["to cook",
"做饭"
],
"código": ["code",
"密码；代码"
],
"cole": ["school (short)",
"学校（口语）"
],
"combina": ["(it) goes with",
"搭配",
"combinar"
],
"coméis": ["(you all) eat",
"你们吃",
"comer"
],
"comemos": ["we eat",
"我们吃",
"comer"
],
"comérmelas": ["to eat them all up",
"把它们吃完",
"comer"
],
"compra": ["shopping",
"买的东西"
],
"compramos": ["we buy",
"我们买",
"comprar"
],
"compras": ["(you) buy",
"你买",
"comprar"
],
"conozcas": ["(that you) know",
"你知道的",
"conocer"
],
"conseguido": ["achieved, managed",
"做到了",
"conseguir"
],
"consejo": ["piece of advice",
"建议"
],
"consigo": ["(I) manage, win",
"我做到；我赢得",
"conseguir"
],
"consigue": ["(he/she) manages",
"他/她做到",
"conseguir"
],
"contrario": ["opposite",
"相反"
],
"contraseña": ["password",
"密码"
],
"control": ["(security) check",
"安检；控制"
],
"corona": ["crown",
"王冠"
],
"corras": ["(don't) run",
"（别）跑",
"correr"
],
"corre": ["quick!, run!",
"快；跑",
"correr"
],
"corte": ["(that) cuts; is sharp",
"会割伤的；切",
"cortar"
],
"corto": ["short; (I) cut",
"短的；我切",
"cortar"
],
"cosquillas": ["tickles",
"痒痒"
],
"crecido": ["grown",
"长高了",
"crecer"
],
"cree": ["(you, formal) think",
"您觉得",
"creer"
],
"cuadro": ["painting",
"画"
],
"cuántos": ["how many",
"多少（个）",
"cuánto"
],
"cuarenta": ["forty",
"四十"
],
"cuello": ["neck",
"脖子"
],
"cuéntale": ["tell him/her!",
"给他/她讲",
"contar"
],
"cuentas": ["(you) tell",
"你讲",
"contar"
],
"cuento": ["story, tale",
"故事"
],
"cumple": ["(it) comes true",
"（愿望）实现",
"cumplirse"
],
"curado": ["healed, cured",
"好了；治好了",
"curar"
],
"curso": ["school year; course",
"学年；课程"
],
"dará": ["(se dará cuenta) will notice",
"（se dará cuenta）会发现",
"dar"
],
"darle": ["to give him/her/it",
"给他/她/它",
"dar"
],
"dejan": ["(they) let",
"他们让",
"dejar"
],
"dejar": ["to stop; to leave; to let",
"停止；留下；让"
],
"déjenos": ["drop us off! (formal)",
"（您）让我们下车",
"dejar"
],
"delante": ["in front, at the front",
"前面"
],
"delegado": ["class representative",
"班长"
],
"demostrar": ["to show, to prove",
"证明"
],
"desconocido": ["stranger",
"陌生人"
],
"descríbela": ["describe it!",
"描述它",
"describir"
],
"deseo": ["wish",
"愿望"
],
"devuélveme": ["give me back!",
"还给我",
"devolver"
],
"dibujo": ["drawing",
"画；图"
],
"dicen": ["(they) say",
"他们说",
"decir"
],
"diciembre": ["December",
"十二月"
],
"dígame": ["hello? (on the phone); tell me",
"（接电话）您好；请说",
"decir"
],
"dijiste": ["(you) said",
"你说了",
"decir"
],
"dio": ["(he/she) gave",
"他/她给了",
"dar"
],
"dirección": ["address",
"地址"
],
"discutes": ["(you) argue",
"你争吵",
"discutir"
],
"disfraz": ["costume",
"化装服"
],
"disfrazar": ["to dress up as",
"扮成",
"disfrazar"
],
"disfrazarías": ["(you) would dress up as",
"你会扮成",
"disfrazar"
],
"disfruta": ["enjoy!",
"享受",
"disfrutar"
],
"dobla": ["bend!",
"弯曲",
"doblar"
],
"doce": ["twelve",
"十二"
],
"docena": ["dozen",
"一打（十二个）"
],
"dormido": ["slept",
"睡了",
"dormir"
],
"doscientos": ["two hundred",
"二百"
],
"doy": ["(I) give",
"我给",
"dar"
],
"dragón": ["dragon",
"龙"
],
"échele": ["add to it! (formal)",
"（您）给它加上",
"echar"
],
"educación": ["manners; education",
"礼貌；教育"
],
"educado": ["polite",
"有礼貌的"
],
"efectivo": ["cash",
"现金"
],
"ejemplos": ["examples",
"例子（复数）",
"ejemplo"
],
"elijo": ["(I) choose",
"我选",
"elegir"
],
"embarcáis": ["(you all) board",
"你们登机",
"embarcar"
],
"empeora": ["(it) gets worse",
"变严重",
"empeorar"
],
"empezamos": ["we start",
"我们开始",
"empezar"
],
"empiezan": ["(they) start",
"（它们）开始",
"empezar"
],
"encarga": ["(se encarga) is in charge",
"（se encarga）负责",
"encargarse"
],
"encontrado": ["found",
"找到了",
"encontrar"
],
"encontrar": ["to find",
"找到"
],
"enorme": ["huge",
"巨大的"
],
"enséñame": ["teach me!",
"教我",
"enseñar"
],
"entere": ["(that she) finds out",
"得知；发现",
"enterarse"
],
"entrar": ["to go in",
"进去"
],
"enviar": ["to send",
"寄；发送"
],
"equivocado": ["mistaken, wrong",
"弄错了",
"equivocarse"
],
"eres": ["(you) are",
"你是",
"ser"
],
"erizo": ["hedgehog",
"刺猬"
],
"escalón": ["step",
"台阶"
],
"escape": ["escape",
"逃脱"
],
"escena": ["stage; scene",
"舞台；场景"
],
"escondidos": ["hidden",
"藏着的",
"esconder"
],
"escribe": ["write!",
"写",
"escribir"
],
"escrito": ["written",
"写了",
"escribir"
],
"escritos": ["written",
"写着的",
"escribir"
],
"escuchad": ["listen! (you all)",
"你们听",
"escuchar"
],
"espalda": ["back",
"背"
],
"espejo": ["mirror",
"镜子"
],
"esperar": ["to wait",
"等"
],
"estabais": ["(you all) were",
"你们（当时）在",
"estar"
],
"estabas": ["(you) were",
"你（当时）处于",
"estar"
],
"estatua": ["statue",
"雕像"
],
"estómago": ["stomach",
"胃"
],
"estos": ["these",
"这些"
],
"expertos": ["experts",
"专家（复数）",
"experto"
],
"explicar": ["to explain",
"解释"
],
"exponer": ["to present",
"做报告；展示"
],
"facturar": ["to check in (bags)",
"托运"
],
"fallado": ["missed, failed",
"没打中；失误了",
"fallar"
],
"faltan": ["(there) are … to go",
"还差；还有",
"faltar"
],
"fantasmas": ["ghosts",
"鬼（复数）",
"fantasma"
],
"feliz": ["happy",
"快乐的"
],
"figurita": ["little figure",
"小人偶",
"figura"
],
"finas": ["thin",
"薄的",
"fino"
],
"firma": ["signature",
"签名"
],
"firmar": ["to sign",
"签字"
],
"flash": ["flash",
"闪光灯"
],
"fotos": ["photos",
"照片（复数）",
"foto"
],
"fríelas": ["fry them!",
"炸它们",
"freír"
],
"frutas": ["fruits",
"水果（复数）",
"fruta"
],
"fuego": ["heat; fire",
"火"
],
"fuegos": ["(fuegos artificiales) fireworks",
"（fuegos artificiales）烟花",
"fuego"
],
"funciona": ["(it) works",
"运转；好用",
"funcionar"
],
"gafas": ["goggles; glasses",
"泳镜；眼镜"
],
"ganaremos": ["we will win",
"我们会赢",
"ganar"
],
"garcía": ["García (a surname)",
"García（姓）"
],
"gastarías": ["(you) would play (a joke)",
"你会开（玩笑）",
"gastar"
],
"geniales": ["great",
"极好的",
"genial"
],
"genio": ["genius",
"天才"
],
"gente": ["people",
"人们"
],
"goya": ["Goya (a street; a painter)",
"戈雅（街名；画家）"
],
"gracia": ["(tener gracia) to be funny",
"（tener gracia）好笑"
],
"grandes": ["big",
"大的",
"grande"
],
"grave": ["serious",
"严重的"
],
"guardo": ["(I) put away",
"我存放",
"guardar"
],
"gustó": ["(you) liked it",
"喜欢（过去）",
"gustar"
],
"habéis": ["(you all) have (done)",
"你们已经（助动词）",
"haber"
],
"hablado": ["spoken",
"说过话",
"hablar"
],
"hablaré": ["(I) will talk",
"我会谈",
"hablar"
],
"hacerlo": ["to do it",
"做它",
"hacer"
],
"hacia": ["towards",
"朝；向"
],
"haré": ["(I) will do",
"我会做",
"hacer"
],
"haría": ["(I) would do",
"我会做（假设）",
"hacer"
],
"hechas": ["done, cooked",
"熟了的；做好的",
"hacer"
],
"historia": ["story; history",
"故事；历史"
],
"hombros": ["shoulders",
"肩膀（复数）",
"hombro"
],
"hondo": ["deep, deeply",
"深；深深地"
],
"hotel": ["hotel",
"酒店"
],
"hoteles": ["hotels",
"酒店（复数）",
"hotel"
],
"huevos": ["eggs",
"鸡蛋（复数）",
"huevo"
],
"id": ["go! (you all)",
"你们去",
"ir"
],
"ideal": ["ideal",
"理想的"
],
"importa": ["(it) matters, (you) mind",
"介意；要紧",
"importar"
],
"improvisa": ["improvise!",
"即兴发挥",
"improvisar"
],
"increíble": ["incredible, amazing",
"难以置信的；太棒的"
],
"inocente": ["innocent; April fool!",
"天真的；（愚人节）上当啦"
],
"intenta": ["try!",
"试着",
"intentar"
],
"intentaré": ["(I) will try",
"我会试试",
"intentar"
],
"intentas": ["(you) try",
"你试",
"intentar"
],
"inventa": ["invent!",
"发明；想一个",
"inventar"
],
"irse": ["to leave",
"离开",
"irse"
],
"ja": ["ha!",
"哈"
],
"jamón": ["ham",
"火腿"
],
"jugado": ["played",
"打（比赛）了；玩了",
"jugar"
],
"junto": ["together",
"一起"
],
"juro": ["(I) swear",
"我发誓",
"jurar"
],
"kilo": ["kilo",
"公斤"
],
"lados": ["sides",
"两边",
"lado"
],
"leche": ["milk",
"牛奶"
],
"leemos": ["we read",
"我们读",
"leer"
],
"lento": ["slow; (a fuego lento) over a low heat",
"慢的；（a fuego lento 小火）"
],
"libros": ["books",
"书（复数）",
"libro"
],
"líder": ["leader",
"领导者"
],
"linterna": ["torch",
"手电筒"
],
"líquidos": ["liquids",
"液体（复数）",
"líquido"
],
"lisa": ["plain",
"纯色的",
"liso"
],
"lisas": ["plain",
"纯色的（复数）",
"liso"
],
"listo": ["ready, done",
"好了；准备好的"
],
"llamaba": ["(I) was calling",
"我打电话（来）",
"llamar"
],
"llaman": ["(they) knock; call",
"（有人）敲门；叫",
"llamar"
],
"llamaré": ["(I) will call",
"我会打电话",
"llamar"
],
"llamarme": ["to call me",
"给我打电话",
"llamar"
],
"llave": ["key",
"钥匙"
],
"llega": ["(it) arrives",
"到达",
"llegar"
],
"llegado": ["arrived",
"到了",
"llegar"
],
"llegar": ["to arrive",
"到达"
],
"llegas": ["(you) arrive",
"你到",
"llegar"
],
"lleguen": ["(when they) arrive",
"（等）他们到",
"llegar"
],
"llevad": ["bring! (you all)",
"你们带上",
"llevar"
],
"llevado": ["worn; taken",
"（发型）留过；带过",
"llevar"
],
"lleváis": ["(you all) are carrying",
"你们带着",
"llevar"
],
"llevamos": ["we take, carry",
"我们带",
"llevar"
],
"llevar": ["to take; to wear",
"带；穿戴"
],
"llevarías": ["(you) would take; wear",
"你会带；你会留（发型）",
"llevar"
],
"llevárnoslo": ["to take it with us",
"带上它一起走",
"llevarse"
],
"lloviera": ["(even if it) rained",
"（就算）下雨",
"llover"
],
"logrado": ["managed, achieved",
"做到了",
"lograr"
],
"luz": ["light",
"灯；光"
],
"macedonia": ["fruit salad",
"水果沙拉"
],
"magos": ["(Reyes Magos) the Three Kings",
"（Reyes Magos）东方三王",
"mago"
],
"mala": ["bad",
"坏的",
"malo"
],
"maleta": ["suitcase",
"行李箱"
],
"malo": ["bad; ill",
"坏的；生病的"
],
"mando": ["remote control",
"遥控器"
],
"mantequilla": ["butter",
"黄油"
],
"maravilla": ["(de maravilla) wonderfully",
"（de maravilla）棒极了"
],
"mareas": ["(te mareas) you get travel sick",
"（te mareas）你晕车",
"marearse"
],
"mareo": ["(me mareo) I get travel sick",
"（me mareo）我晕车",
"marearse"
],
"mascota": ["pet",
"宠物"
],
"médico": ["doctor",
"医生"
],
"medio": ["middle; half",
"中间；一半"
],
"medir": ["to measure, be … tall",
"身高有；测量"
],
"melocotón": ["peach",
"桃子"
],
"memoria": ["memory",
"记忆；（de memoria 背下来）"
],
"mensaje": ["message",
"消息"
],
"merendabas": ["(you) used to have as a snack",
"你（以前）吃点心",
"merendar"
],
"meriendas": ["(you) have as a snack",
"你吃点心",
"merendar"
],
"metes": ["(you) put in",
"你放进",
"meter"
],
"métete": ["get in!",
"下水；进来",
"meterse"
],
"meto": ["(I) put in",
"我放进",
"meter"
],
"mira": ["look!",
"看",
"mirar"
],
"mirarlo": ["to look at it",
"看看它",
"mirar"
],
"mitad": ["half",
"一半"
],
"mola": ["cool!",
"真酷（口语）",
"molar"
],
"molesta": ["(it) bothers",
"打扰；吵到",
"molestar"
],
"montaña": ["mountain; (rusa) roller coaster",
"山；（montaña rusa 过山车）"
],
"montar": ["to put up; to ride",
"搭；骑"
],
"montón": ["pile; (un montón de) loads of",
"一堆；（un montón de 一大堆）"
],
"mordió": ["(it) bit",
"咬了",
"morder"
],
"muevan": ["(don't) move",
"（你们别）动",
"moverse"
],
"muevas": ["(don't) move",
"（你别）动",
"moverse"
],
"mundo": ["world; (todo el mundo) everybody",
"世界；（todo el mundo 大家）"
],
"muñeco": ["doll, figure",
"人偶"
],
"museo": ["museum",
"博物馆"
],
"música": ["music",
"音乐"
],
"nervios": ["nerves",
"紧张",
"nervio"
],
"nervioso": ["nervous",
"紧张的"
],
"nevar": ["to snow",
"下雪"
],
"noches": ["nights",
"晚（复数）",
"noche"
],
"noria": ["big wheel",
"摩天轮"
],
"normalmente": ["normally",
"通常"
],
"nosotros": ["we, us",
"我们"
],
"nubes": ["clouds",
"云（复数）",
"nube"
],
"nudo": ["knot",
"结"
],
"nueva": ["new",
"新的",
"nuevo"
],
"nuevo": ["new",
"新的"
],
"números": ["numbers",
"数字（复数）",
"número"
],
"ochenta": ["eighty",
"八十"
],
"ocurre": ["(se te ocurre) you can think of",
"（se te ocurre）你想到",
"ocurrir"
],
"ocurrido": ["occurred",
"想到了；发生了",
"ocurrir"
],
"oído": ["heard",
"听说了",
"oír"
],
"oigo": ["(I) hear",
"我听见",
"oír"
],
"ojos": ["eyes",
"眼睛（复数）",
"ojo"
],
"olvide": ["(so I don't) forget",
"忘记",
"olvidar"
],
"once": ["eleven",
"十一"
],
"opinan": ["(they) think",
"他们认为",
"opinar"
],
"ordenada": ["tidy",
"整齐的",
"ordenado"
],
"ordeno": ["(I) tidy",
"我收拾",
"ordenar"
],
"organiza": ["organise!",
"组织",
"organizar"
],
"orgulloso": ["proud",
"骄傲的"
],
"otros": ["others, other",
"其他的",
"otro"
],
"pagar": ["to pay",
"付钱"
],
"pagas": ["(me la pagas) I'll get you back",
"（me la pagas）我会报复的",
"pagar"
],
"país": ["country",
"国家"
],
"palomitas": ["popcorn",
"爆米花"
],
"papel": ["paper; part, role",
"纸；角色"
],
"paquete": ["parcel",
"包裹"
],
"par": ["couple, pair",
"两个；一对"
],
"partir": ["to cut, divide",
"切开"
],
"pasan": ["(they) go by, come",
"经过；（车）来",
"pasar"
],
"pasar": ["to go through; to happen",
"通过；发生"
],
"pasaste": ["(you) had (a time)",
"你度过",
"pasar"
],
"pase": ["go ahead! (formal); whatever happens",
"（您）请；（不管）发生",
"pasar"
],
"pasear": ["to go for a walk",
"散步"
],
"pasillo": ["aisle; corridor",
"过道；走廊"
],
"paso": ["step; (paso a paso) step by step",
"步；（paso a paso 一步一步）"
],
"pedido": ["asked for",
"要了；请求了",
"pedir"
],
"pedir": ["to order; to ask for",
"点（餐）；请求"
],
"pegado": ["stuck",
"贴着的",
"pegar"
],
"pela": ["peel!",
"削皮",
"pelar"
],
"pelado": ["peeled",
"剥了皮",
"pelar"
],
"pelo": ["hair",
"头发"
],
"peluche": ["cuddly toy",
"毛绒玩具"
],
"pensando": ["thinking",
"正在考虑",
"pensar"
],
"pequeña": ["small",
"小的",
"pequeño"
],
"pesa": ["(it) weighs, is heavy",
"重",
"pesar"
],
"pica": ["(it) itches",
"发痒",
"picar"
],
"picado": ["bitten, stung",
"叮咬了",
"picar"
],
"picó": ["(it) stung, bit",
"叮了",
"picar"
],
"piensa": ["think!",
"想",
"pensar"
],
"piensas": ["(you) think; plan",
"你想；你打算",
"pensar"
],
"pienso": ["(me lo pienso) I'll think about it",
"（me lo pienso）我考虑一下",
"pensar"
],
"pierde": ["(one) loses",
"输；丢失",
"perder"
],
"piernas": ["legs",
"腿（复数）",
"pierna"
],
"pínchalas": ["prick them!",
"扎一下它们",
"pinchar"
],
"pintó": ["(he) painted",
"他画了",
"pintar"
],
"pintor": ["painter",
"画家"
],
"piso": ["floor; flat",
"楼层；公寓"
],
"pista": ["clue",
"线索"
],
"pizzas": ["pizzas",
"披萨（复数）",
"pizza"
],
"pizzería": ["pizzeria",
"披萨店"
],
"pocas": ["few",
"很少的",
"poco"
],
"podrían": ["(they) could",
"他们能（客气）",
"poder"
],
"pon": ["put!",
"放；调成",
"poner"
],
"ponemos": ["we put",
"我们放；我们出（钱）",
"poner"
],
"póngame": ["give me! (formal)",
"请给我来",
"poner"
],
"pongas": ["(that you) put",
"你放",
"poner"
],
"posible": ["possible",
"可能的"
],
"postal": ["postcard",
"明信片"
],
"pregunta": ["question",
"问题"
],
"pregunto": ["(I) ask",
"我问",
"preguntar"
],
"preocupes": ["(don't) worry",
"（别）担心",
"preocuparse"
],
"prepara": ["(he/she) prepares",
"他/她准备；做",
"preparar"
],
"preparo": ["(I) prepare",
"我准备；我做",
"preparar"
],
"presentar": ["(presentarse) to stand for; to present",
"（presentarse）参选；展示"
],
"princesa": ["princess",
"公主"
],
"probamos": ["we try",
"我们试试",
"probar"
],
"probar": ["to try",
"试"
],
"problemas": ["problems",
"问题（复数）",
"problema"
],
"prometen": ["(they) promise",
"他们承诺",
"prometer"
],
"propósitos": ["resolutions",
"目标；决心",
"propósito"
],
"protectora": ["animal shelter",
"动物救助站"
],
"prueba": ["try!, taste!",
"尝尝；试试",
"probar"
],
"público": ["audience",
"观众"
],
"pueden": ["(they) can",
"他们能；可以",
"poder"
],
"puesto": ["put on",
"戴上了；放了",
"poner"
],
"puntería": ["aim, shooting game",
"瞄准；打靶"
],
"quedaba": ["(there) was left",
"（当时）剩下",
"quedar"
],
"quedarían": ["(they) would look",
"效果会",
"quedar"
],
"quedarte": ["to stay",
"（你）留下",
"quedarse"
],
"quedas": ["(you) stay",
"你待着",
"quedarse"
],
"quejarte": ["to complain",
"（你）抱怨",
"quejarse"
],
"queréis": ["(you all) want",
"你们想要",
"querer"
],
"quien": ["who, whoever",
"谁；……的人"
],
"raro": ["strange",
"奇怪的"
],
"rascarme": ["to scratch (myself)",
"（我）挠",
"rascarse"
],
"rato": ["while",
"一会儿"
],
"rebajada": ["reduced",
"打折的",
"rebajado"
],
"rebajado": ["reduced",
"打折的"
],
"recepción": ["reception",
"前台"
],
"recibido": ["received",
"收到了",
"recibir"
],
"recibir": ["to receive",
"收到"
],
"recogen": ["(they) pick up",
"他们来接",
"recoger"
],
"recogido": ["tidied up",
"收拾好的",
"recoger"
],
"rellena": ["fill in!",
"填写",
"rellenar"
],
"repetimos": ["we go again, repeat",
"我们再来一次",
"repetir"
],
"resbala": ["(it) is slippery",
"滑",
"resbalar"
],
"reserva": ["booking",
"预订"
],
"resolver": ["to solve",
"解决"
],
"respira": ["breathe!",
"呼吸",
"respirar"
],
"revés": ["(al revés) backwards",
"（al revés）反过来"
],
"reyes": ["kings",
"国王（复数）；三王",
"rey"
],
"rico": ["tasty; rich",
"好吃的；富有的"
],
"riquísimo": ["delicious",
"特别好吃的",
"rico"
],
"risa": ["laughter; (de risa) funny",
"笑；（de risa 搞笑的）"
],
"rodilla": ["knee",
"膝盖"
],
"rodillas": ["knees",
"膝盖（复数）",
"rodilla"
],
"rojos": ["red",
"红的",
"rojo"
],
"roma": ["Rome",
"罗马"
],
"ropa": ["clothes",
"衣服"
],
"roscón": ["ring-shaped cake",
"环形蛋糕"
],
"ruido": ["noise",
"声音；噪音"
],
"rusa": ["Russian",
"俄罗斯的",
"ruso"
],
"saberlo": ["to know it",
"知道它",
"saber"
],
"sabes": ["(you) know",
"你知道",
"saber"
],
"sacaría": ["(I) would take out",
"我会带出去（遛）",
"sacar"
],
"sala": ["room",
"房间；厅"
],
"saldremos": ["we will go out",
"我们会出去",
"salir"
],
"salen": ["(they) work out; come out",
"算下来；出来",
"salir"
],
"salga": ["(that it) is in the photo; goes out",
"（照片里）拍到；出去",
"salir"
],
"salgo": ["(I) go out; (del paso) manage",
"我出去；（del paso 应付过去）",
"salir"
],
"salimos": ["we leave",
"我们出发",
"salir"
],
"salvado": ["saved",
"救了",
"salvar"
],
"sentamos": ["(nos sentamos) we sit",
"（nos sentamos）我们坐",
"sentarse"
],
"sentarme": ["to sit down",
"（我）坐下",
"sentarse"
],
"sentirte": ["to feel",
"（你）感觉",
"sentirse"
],
"sentiste": ["(you) felt",
"你感觉（过去）",
"sentirse"
],
"será": ["(it) must be; will be",
"大概是；将是",
"ser"
],
"serán": ["(they) will be",
"他们将是",
"ser"
],
"serio": ["serious; (en serio) seriously",
"认真的；（en serio 真的）"
],
"siéntate": ["sit down!",
"坐下",
"sentarse"
],
"siéntese": ["sit down! (formal)",
"您请坐",
"sentarse"
],
"siete": ["seven",
"七"
],
"silencio": ["silence",
"安静；静音"
],
"sirven": ["(they) will do, are useful",
"可以用；合适",
"servir"
],
"sitios": ["seats; places",
"位子；地方（复数）",
"sitio"
],
"sofá": ["sofa",
"沙发"
],
"soltado": ["let go",
"松开了",
"soltar"
],
"sorpresa": ["surprise",
"惊喜"
],
"sorpresas": ["surprises",
"惊喜（复数）",
"sorpresa"
],
"sube": ["(he/she) goes up",
"上去",
"subir"
],
"subimos": ["we go on, go up",
"我们上去；坐",
"subir"
],
"subir": ["to go up, to get on",
"上去；上车"
],
"sudadera": ["sweatshirt, hoodie",
"卫衣"
],
"sueltes": ["(don't) let go",
"（别）松手",
"soltar"
],
"sueños": ["dreams",
"梦（复数）",
"sueño"
],
"sujeta": ["hold!",
"扶住",
"sujetar"
],
"superarlo": ["to get over it",
"克服它",
"superar"
],
"talla": ["size",
"尺码"
],
"tampoco": ["not … either, neither",
"也不"
],
"tarda": ["(it) takes (time)",
"花（时间）",
"tardar"
],
"tardan": ["(they) take (time)",
"他们花（时间）",
"tardar"
],
"tardará": ["(it) will take (time)",
"将花（时间）",
"tardar"
],
"tardaremos": ["we will take (time)",
"我们将花（时间）",
"tardar"
],
"tardaste": ["(you) took (time)",
"你花了（时间）",
"tardar"
],
"tareas": ["chores, tasks",
"家务；任务",
"tarea"
],
"tarjetas": ["cards; (boarding) passes",
"卡；登机牌",
"tarjeta"
],
"tela": ["fabric",
"布"
],
"tener": ["to have",
"有"
],
"teorías": ["theories",
"说法；理论",
"teoría"
],
"tercero": ["third",
"第三"
],
"tiemblan": ["(they) shake",
"发抖",
"temblar"
],
"timbre": ["doorbell",
"门铃"
],
"tirarte": ["to jump in, throw yourself",
"（你）跳下去",
"tirarse"
],
"tiro": ["(me tiro) I jump in",
"（me tiro）我跳下去",
"tirarse"
],
"tocarlo": ["to touch it",
"碰它",
"tocar"
],
"toda": ["all, whole",
"整个的；全部的",
"todo"
],
"todas": ["all",
"所有的",
"todo"
],
"tomando": ["(tomando el pelo) pulling my leg; taking",
"（tomando el pelo）逗我；拿",
"tomar"
],
"tomates": ["tomatoes",
"番茄（复数）",
"tomate"
],
"tosiendo": ["coughing",
"正在咳嗽",
"toser"
],
"trae": ["(it) brings",
"带来",
"traer"
],
"traerla": ["to bring it",
"带来它",
"traer"
],
"tráfico": ["traffic",
"交通；车流"
],
"traigo": ["(I) bring",
"我带来",
"traer"
],
"trampa": ["cheating; trap",
"作弊；陷阱"
],
"tranqui": ["relax! (informal)",
"放心（口语）"
],
"tuya": ["yours",
"你的",
"tuyo"
],
"últimamente": ["lately",
"最近"
],
"últimos": ["last",
"最近的；最后的",
"último"
],
"uniforme": ["uniform",
"校服；制服"
],
"usando": ["using",
"正在用",
"usar"
],
"usar": ["to use",
"使用"
],
"usted": ["you (formal)",
"您"
],
"uvas": ["grapes",
"葡萄（复数）",
"uva"
],
"varias": ["several",
"好几个",
"vario"
],
"ve": ["(se ve) you can see",
"（se ve）看得到",
"ver"
],
"veintiocho": ["twenty-eight",
"二十八"
],
"veintisiete": ["twenty-seven",
"二十七"
],
"vengo": ["(I) come",
"我来",
"venir"
],
"venís": ["(you all) come",
"你们来",
"venir"
],
"ventanilla": ["(car/plane) window",
"车窗；舷窗"
],
"verás": ["(you) will see",
"你会看到",
"ver"
],
"verde": ["green; unripe",
"绿色；没熟的"
],
"verdes": ["unripe; green",
"没熟的；绿的",
"verde"
],
"viajes": ["journeys, trips",
"旅行（复数）",
"viaje"
],
"viejos": ["old",
"旧的；老的",
"viejo"
],
"viento": ["wind",
"风"
],
"viven": ["(they) live",
"他们住",
"vivir"
],
"votarías": ["(you) would vote",
"你会投票",
"votar"
],
"voto": ["vote",
"选票"
],
"vuelo": ["flight",
"航班"
],
"vuelta": ["turn; (dar la vuelta) to flip",
"转；（dar la vuelta 翻面）"
],
"wifi": ["wifi",
"无线网"
],
"abandonar": ["to give up, to abandon",
"放弃"
],
"abeja": ["bee",
"蜜蜂"
],
"abejas": ["bees",
"蜜蜂（复数）",
"abeja"
],
"abrazan": ["(they) hug",
"他们拥抱",
"abrazar"
],
"abrazo": ["hug",
"拥抱"
],
"abres": ["(you) open",
"你打开",
"abrir"
],
"abrimos": ["we opened",
"我们打开",
"abrir"
],
"abrió": ["(he/she) opened",
"他/她打开了",
"abrir"
],
"abrocharme": ["to do up (my buttons)",
"（给自己）扣上",
"abrocharse"
],
"aburrí": ["(me aburrí) I got bored",
"（me aburrí）我无聊了",
"aburrirse"
],
"acabadas": ["ending in; finished",
"末端是……的；完成的",
"acabado"
],
"acaban": ["(acaban de) have just",
"（acaban de）刚刚",
"acabar"
],
"acabé": ["(I) ended up",
"我最后（做了）",
"acabar"
],
"acerca": ["(se acerca) comes close",
"（se acerca）走近",
"acercarse"
],
"acercan": ["(se acercan) come close",
"（se acercan）他们走近",
"acercarse"
],
"acompañarla": ["to go with her",
"陪她",
"acompañar"
],
"acordaba": ["(se acordaba) remembered",
"（se acordaba）想起",
"acordarse"
],
"acuarios": ["aquariums",
"水族馆（复数）",
"acuario"
],
"adelantó": ["(it) moved forward",
"拨快了；提前了",
"adelantar"
],
"adultos": ["adults",
"大人（复数）",
"adulto"
],
"áfrica": ["Africa",
"非洲"
],
"africana": ["African",
"非洲的",
"africano"
],
"agenda": ["diary",
"记事本"
],
"agricultores": ["farmers",
"农民（复数）",
"agricultor"
],
"agujero": ["hole",
"洞"
],
"aire": ["air",
"空气"
],
"ajedrez": ["chess",
"国际象棋"
],
"albergues": ["hostels",
"旅舍（复数）",
"albergue"
],
"alcalde": ["mayor",
"市长"
],
"aleja": ["(se aleja) moves away",
"（se aleja）远离",
"alejarse"
],
"alemania": ["Germany",
"德国"
],
"alfombra": ["carpet",
"地毯"
],
"algodón": ["cotton",
"棉花"
],
"alguno": ["one, some",
"某一个"
],
"almohada": ["pillow",
"枕头"
],
"amarga": ["bitter",
"苦的",
"amargo"
],
"amarillas": ["yellow",
"黄色的",
"amarillo"
],
"amarillos": ["yellow",
"黄色的",
"amarillo"
],
"amiga": ["friend (female)",
"朋友（女）"
],
"anansi": ["Anansi (a name)",
"Anansi（故事人物）"
],
"antigua": ["(a la antigua) the old-fashioned way",
"（a la antigua）按老办法；古老的"
],
"antoni": ["Antoni (a name)",
"Antoni（人名）"
],
"añadieron": ["(they) added",
"他们加了",
"añadir"
],
"añadir": ["to add",
"加"
],
"aparatos": ["devices, instruments",
"仪器（复数）",
"aparato"
],
"apareció": ["(it) appeared",
"出现了",
"aparecer"
],
"apiyo": ["Apiyo (a name)",
"Apiyo（人名）"
],
"aprendía": ["(he/she) learned",
"他/她（一直）学到",
"aprender"
],
"apuesta": ["bet",
"打赌"
],
"apuntado": ["written down",
"记下了",
"apuntar"
],
"aquello": ["that",
"那件事"
],
"árabe": ["Arabic, Arab",
"阿拉伯语；阿拉伯的"
],
"árabes": ["Arabs",
"阿拉伯人（复数）",
"árabe"
],
"araña": ["spider",
"蜘蛛"
],
"árbol": ["tree",
"树"
],
"árboles": ["trees",
"树（复数）",
"árbol"
],
"arbusto": ["bush",
"灌木"
],
"arbustos": ["bushes",
"灌木（复数）",
"arbusto"
],
"arcoíris": ["rainbow",
"彩虹"
],
"arquitecto": ["architect",
"建筑师"
],
"arrancó": ["(se arrancó) pulled out",
"（se arrancó）拔下",
"arrancar"
],
"arreglado": ["repaired, done up",
"修好了",
"arreglar"
],
"arrepentido": ["regretted",
"后悔了",
"arrepentirse"
],
"arroz": ["rice",
"米饭；大米"
],
"asia": ["Asia",
"亚洲"
],
"astronautas": ["astronauts",
"宇航员（复数）",
"astronauta"
],
"ataras": ["(if you) tied",
"（如果你）绑",
"atar"
],
"atardecer": ["sunset",
"傍晚；日落"
],
"atarme": ["to tie (my shoes)",
"（给自己）系",
"atarse"
],
"ató": ["(he) tied",
"他绑了",
"atar"
],
"atraviesa": ["(it) goes through",
"穿过",
"atravesar"
],
"atrevía": ["(se atrevía) dared",
"（se atrevía）敢",
"atreverse"
],
"atropellados": ["run over (by cars)",
"被车撞的",
"atropellado"
],
"aún": ["still, even",
"还；更"
],
"ayúdame": ["help me!",
"帮帮我",
"ayudar"
],
"ayudan": ["(they) help",
"他们帮助",
"ayudar"
],
"ayudaron": ["(they) helped",
"他们帮了",
"ayudar"
],
"aztecas": ["Aztecs",
"阿兹特克人",
"azteca"
],
"azúcar": ["sugar",
"糖"
],
"azul": ["blue",
"蓝色的"
],
"azulejos": ["tiles",
"瓷砖（复数）",
"azulejo"
],
"badminton": ["Badminton (an English house)",
"Badminton（英国庄园名）"
],
"bailar": ["to dance",
"跳舞"
],
"baile": ["dance",
"舞蹈"
],
"baloncesto": ["basketball",
"篮球"
],
"bancos": ["benches",
"长椅（复数）",
"banco"
],
"banderas": ["flags",
"旗子（复数）",
"bandera"
],
"bañándose": ["swimming, bathing",
"正在游泳；洗澡",
"bañarse"
],
"bañaron": ["(se bañaron) swam",
"（se bañaron）她们游泳了",
"bañarse"
],
"barba": ["beard",
"胡子"
],
"barriga": ["belly",
"肚子"
],
"barrio": ["neighbourhood",
"街区；小区"
],
"barro": ["clay, mud",
"陶土；泥"
],
"basura": ["rubbish",
"垃圾"
],
"bizcocho": ["sponge cake",
"蛋糕"
],
"bolsillo": ["pocket",
"口袋"
],
"bonito": ["pretty",
"漂亮的"
],
"borra": ["(it) erases",
"抹掉",
"borrar"
],
"borre": ["(that) erases",
"抹掉",
"borrar"
],
"bosques": ["forests",
"森林（复数）",
"bosque"
],
"bosteza": ["(he/she) yawns",
"他/她打哈欠",
"bostezar"
],
"bostezábamos": ["we yawned",
"我们打哈欠",
"bostezar"
],
"bostezan": ["(they) yawn",
"它们打哈欠",
"bostezar"
],
"bostezando": ["yawning",
"正在打哈欠",
"bostezar"
],
"bostezar": ["to yawn",
"打哈欠"
],
"bostezo": ["yawn",
"哈欠"
],
"botas": ["boots",
"靴子（复数）",
"bota"
],
"botes": ["jars",
"罐子（复数）",
"bote"
],
"botones": ["buttons",
"扣子（复数）",
"botón"
],
"brazos": ["arms",
"手臂；腕足（复数）",
"brazo"
],
"británicos": ["British",
"英国的",
"británico"
],
"bromista": ["joker",
"爱开玩笑的"
],
"busca": ["(he/she) looks for",
"他/她找",
"buscar"
],
"buzón": ["letterbox",
"信箱"
],
"cabra": ["goat",
"山羊"
],
"cacao": ["cacao, cocoa",
"可可"
],
"calma": ["calm",
"平静"
],
"calor": ["heat",
"热"
],
"cambian": ["(they) change",
"它们变化",
"cambiar"
],
"cambiarla": ["to change it",
"改变它",
"cambiar"
],
"cambió": ["(it) changed",
"变了",
"cambiar"
],
"camina": ["(he/she) walks",
"他/她走路",
"caminar"
],
"caminan": ["(they) walk",
"他们走路",
"caminar"
],
"caminaron": ["(they) walked",
"他们走过",
"caminar"
],
"camino": ["way, path",
"路"
],
"campo": ["field, countryside",
"田野；农村"
],
"cansados": ["tired",
"累的",
"cansado"
],
"cantaron": ["(they) sang",
"他们唱了",
"cantar"
],
"canto": ["song, singing",
"歌声"
],
"capaz": ["able, capable",
"能够的"
],
"caracoles": ["snails",
"蜗牛（复数）",
"caracol"
],
"carolina": ["Carolina (a name)",
"Carolina（人名）"
],
"carretera": ["road",
"公路"
],
"carreteras": ["roads",
"公路（复数）",
"carretera"
],
"casilla": ["square (on a board)",
"（棋盘）格子"
],
"casualidad": ["coincidence",
"巧合"
],
"católica": ["Catholic",
"天主教的",
"católico"
],
"cazar": ["to hunt",
"捕猎"
],
"cena": ["dinner",
"晚饭"
],
"cenan": ["(they) have dinner",
"他们吃晚饭",
"cenar"
],
"centímetros": ["centimetres",
"厘米",
"centímetro"
],
"centroamérica": ["Central America",
"中美洲"
],
"centros": ["centres",
"中心（复数）",
"centro"
],
"cerebro": ["brain",
"大脑"
],
"cerrados": ["closed",
"关着的",
"cerrado"
],
"choca": ["(it) hits, collides",
"撞上",
"chocar"
],
"chuches": ["sweets (informal)",
"糖果（口语）"
],
"chutaba": ["(he) kicked",
"他踢（球）",
"chutar"
],
"científico": ["scientist; scientific",
"科学家；科学的"
],
"científicos": ["scientists",
"科学家（复数）",
"científico"
],
"cliente": ["client, customer",
"客户；顾客"
],
"coche": ["car",
"汽车"
],
"coco": ["coconut",
"椰子"
],
"cogió": ["(he/she) took",
"他/她拿了",
"coger"
],
"collar": ["necklace",
"项链"
],
"colmena": ["beehive",
"蜂巢"
],
"colmenas": ["beehives",
"蜂巢（复数）",
"colmena"
],
"colores": ["colours",
"颜色（复数）",
"color"
],
"columnas": ["columns",
"柱子（复数）",
"columna"
],
"come": ["(he/she) eats",
"他/她吃",
"comer"
],
"comentan": ["(they) remark",
"他们议论",
"comentar"
],
"comía": ["(he) was eating",
"他正在吃",
"comer"
],
"comiendo": ["eating",
"正在吃",
"comer"
],
"compitiendo": ["competing",
"正在比赛",
"competir"
],
"compostela": ["(Santiago de) Compostela, a city",
"孔波斯特拉（城市）"
],
"comprando": ["buying, shopping",
"正在买",
"comprar"
],
"compren": ["buy! (formal)",
"（请大家）买",
"comprar"
],
"comprendió": ["(he) understood",
"他明白了",
"comprender"
],
"comprobar": ["to check",
"验证"
],
"concha": ["shell",
"贝壳"
],
"conductor": ["driver",
"司机"
],
"conejo": ["rabbit",
"兔子"
],
"conejos": ["rabbits",
"兔子（复数）",
"conejo"
],
"confunde": ["(se confunde) blends in",
"（se confunde）混在一起",
"confundirse"
],
"conoce": ["(he/she) knows",
"他/她认识；了解",
"conocer"
],
"conocemos": ["we know",
"我们认识",
"conocer"
],
"conocen": ["(they) meet, know",
"他们认识",
"conocer"
],
"conseguirlo": ["to achieve it",
"做到；得到它",
"conseguir"
],
"consejero": ["adviser",
"顾问"
],
"consiguió": ["(he) managed",
"他做到了",
"conseguir"
],
"construir": ["to build",
"建造"
],
"construyeron": ["(they) built",
"他们建了",
"construir"
],
"contagia": ["(se contagia) is contagious",
"（se contagia）会传染",
"contagiar"
],
"contagian": ["(se contagian) are contagious",
"（se contagian）会传染",
"contagiar"
],
"contaron": ["(they) told",
"他们讲了",
"contar"
],
"contenta": ["happy",
"高兴的",
"contento"
],
"contento": ["happy",
"高兴的"
],
"contestaba": ["(he) used to answer",
"他（常）回答",
"contestar"
],
"contestarla": ["to answer it",
"回答它",
"contestar"
],
"contesté": ["(I) answered",
"我回答了",
"contestar"
],
"contesto": ["(I) answer",
"我回答",
"contestar"
],
"convenció": ["(he) convinced",
"他说服了",
"convencer"
],
"convirtieron": ["(se convirtieron en) turned into",
"（se convirtieron en）变成了",
"convertirse"
],
"convirtió": ["(se convirtió en) became",
"（se convirtió en）变成了",
"convertirse"
],
"convivieron": ["(they) lived side by side",
"他们共同生活",
"convivir"
],
"corazones": ["hearts",
"心脏（复数）",
"corazón"
],
"correr": ["to run",
"跑"
],
"corrió": ["(he/she) ran",
"他/她跑了",
"correr"
],
"cortado": ["cut",
"砍掉了；切了",
"cortar"
],
"costumbre": ["custom, habit",
"习惯"
],
"crece": ["(it) grows; grow!",
"生长",
"crecer"
],
"creced": ["grow! (you all)",
"你们长大",
"crecer"
],
"crecen": ["(they) grow",
"它们生长",
"crecer"
],
"creen": ["(they) believe",
"他们认为",
"creer"
],
"creyó": ["(he) believed",
"他相信了",
"creer"
],
"criaron": ["(they) raised",
"他们养大了",
"criar"
],
"cruza": ["(he/she) crosses",
"他/她穿过",
"cruzar"
],
"cruzar": ["to cross",
"穿过"
],
"cruzó": ["(it) crossed",
"穿过了",
"cruzar"
],
"cuatrocientos": ["four hundred",
"四百"
],
"cucharadita": ["teaspoonful",
"一小勺"
],
"cuerpo": ["body",
"身体"
],
"cuidad": ["take care! (you all)",
"你们照顾",
"cuidar"
],
"culpable": ["guilty (one)",
"有罪的；罪魁祸首"
],
"cultivaban": ["(they) grew, farmed",
"他们（以前）种",
"cultivar"
],
"cultivar": ["to grow, to farm",
"种植"
],
"cumplió": ["(cumplió siete años) turned seven",
"（cumplió siete años）满七岁",
"cumplir"
],
"curioso": ["curious, strange",
"奇妙的"
],
"d": ["(P. D.) P.S.",
"（P. D.）又及"
],
"dan": ["(they) give; (dan ganas) make you want to",
"他们给；（dan ganas 让人想）",
"dar"
],
"danos": ["give us!",
"给我们",
"dar"
],
"darte": ["(sin darte cuenta) without realising",
"（sin darte cuenta）不知不觉",
"dar"
],
"dato": ["fact",
"事实；知识点"
],
"debe": ["(he/she) owes, must",
"他/她欠；应该",
"deber"
],
"decía": ["(he/she) used to say",
"他/她（常）说",
"decir"
],
"decidieron": ["(they) decided",
"他们决定了",
"decidir"
],
"decidimos": ["we decided",
"我们决定了",
"decidir"
],
"decidió": ["(he/she) decided",
"他/她决定了",
"decidir"
],
"decírselo": ["to tell them",
"告诉他们",
"decir"
],
"decisión": ["decision",
"决定"
],
"decorar": ["to decorate",
"装饰"
],
"dejaban": ["(they) left, dropped out",
"他们放弃；离开",
"dejar"
],
"dejaran": ["(that they) let",
"让；允许",
"dejar"
],
"dejarías": ["(you) would leave",
"你会留下",
"dejar"
],
"dejéis": ["(no dejéis de) don't stop",
"（no dejéis de）你们别停止",
"dejar"
],
"demostraron": ["(they) showed, proved",
"证明了",
"demostrar"
],
"demuestra": ["(it) shows, proves",
"说明；证明",
"demostrar"
],
"deprisa": ["fast",
"快"
],
"desaparece": ["(it) disappears",
"消失",
"desaparecer"
],
"desaparecer": ["to disappear",
"消失"
],
"desapareció": ["(it) disappeared",
"不见了",
"desaparecer"
],
"descansando": ["resting",
"正在休息",
"descansar"
],
"descubre": ["(it) discovers",
"发现",
"descubrir"
],
"descubrí": ["(I) discovered",
"我发现了",
"descubrir"
],
"descubrió": ["(he) discovered",
"他发现了",
"descubrir"
],
"deseamos": ["we wish for",
"我们希望",
"desear"
],
"deseando": ["(estaban deseando) were looking forward to",
"（estaban deseando）盼着",
"desear"
],
"desperdicies": ["(don't) waste",
"（别）浪费",
"desperdiciar"
],
"despertó": ["(se despertó) woke up",
"（se despertó）醒了",
"despertarse"
],
"despídete": ["say goodbye!",
"告别",
"despedirse"
],
"despierta": ["(se despierta) wakes up",
"（se despierta）醒来",
"despertarse"
],
"despiertos": ["awake",
"清醒的",
"despierto"
],
"despistó": ["(se despistó) got distracted",
"（se despistó）走神了",
"despistarse"
],
"desviarse": ["to change direction",
"偏离方向"
],
"detectives": ["detectives",
"侦探（复数）",
"detective"
],
"dibujando": ["drawing",
"正在画",
"dibujar"
],
"dibujé": ["(I) drew",
"我画了",
"dibujar"
],
"diciendo": ["saying",
"说着",
"decir"
],
"diecinueve": ["nineteen(th)",
"十九"
],
"dieciséis": ["sixteen(th)",
"十六"
],
"dientes": ["teeth",
"牙齿（复数）",
"diente"
],
"dieron": ["(se dieron cuenta) realised",
"（se dieron cuenta）她们意识到",
"dar"
],
"dios": ["god",
"神；上帝"
],
"direcciones": ["directions",
"方向（复数）",
"dirección"
],
"dirían": ["(they) would say",
"它们会说",
"decir"
],
"disculpó": ["(se disculpó) apologised",
"（se disculpó）道歉了",
"disculparse"
],
"diseña": ["design!",
"设计",
"diseñar"
],
"distintas": ["different",
"不同的",
"distinto"
],
"divertidísimas": ["really funny",
"特别好笑的",
"divertido"
],
"domingos": ["Sundays",
"星期天（复数）",
"domingo"
],
"donde": ["where",
"……的地方"
],
"dormían": ["(se dormían) fell asleep",
"（se dormían）他们睡着",
"dormirse"
],
"dormidos": ["asleep",
"睡着的",
"dormido"
],
"dueño": ["owner",
"主人"
],
"duerme": ["(he/she) sleeps",
"他/她睡",
"dormir"
],
"duermen": ["(they) sleep",
"他们睡",
"dormir"
],
"duermes": ["(te duermes) you fall asleep",
"（te duermes）你睡着",
"dormirse"
],
"dulces": ["sweet",
"甜的",
"dulce"
],
"dura": ["(it) lasts",
"持续",
"durar"
],
"duraban": ["(they) lasted",
"（过去）持续",
"durar"
],
"durar": ["to last",
"持续"
],
"duro": ["hard",
"硬的"
],
"e": ["and (before i-)",
"和（用在 i 音前）"
],
"echa": ["(it) squirts, throws out",
"喷出；扔",
"echar"
],
"echar": ["to give off; to throw",
"放出；扔"
],
"echó": ["(se echó a reír) burst out laughing; (echó a correr) started running",
"（se echó a reír）大笑起来；（echó a correr）跑起来",
"echar"
],
"edificio": ["building",
"建筑"
],
"edificios": ["buildings",
"建筑（复数）",
"edificio"
],
"efectivamente": ["indeed",
"果然"
],
"egoísta": ["selfish",
"自私的"
],
"ejemplo": ["example",
"例子"
],
"emocionados": ["excited",
"兴奋的",
"emocionado"
],
"empezar": ["to start",
"开始"
],
"empezaron": ["(they) started",
"开始了",
"empezar"
],
"encantaba": ["(le encantaba) she loved",
"（le encantaba）她很喜欢",
"encantar"
],
"encendió": ["(he) lit",
"他点燃了",
"encender"
],
"encontraban": ["(they) found",
"他们（当时）找到",
"encontrar"
],
"encontrarse": ["to feel; to meet",
"感觉；遇见"
],
"enfadadas": ["angry",
"生气的",
"enfadado"
],
"enfado": ["anger",
"生气"
],
"enfadó": ["(se enfadó) got angry",
"（se enfadó）生气了",
"enfadarse"
],
"enfermedad": ["illness, disease",
"疾病"
],
"enfriar": ["to cool",
"降温"
],
"engañado": ["tricked",
"骗了",
"engañar"
],
"enseñaron": ["(they) taught",
"他们教了",
"enseñar"
],
"enseñó": ["(she) taught",
"她教了",
"enseñar"
],
"entenderemos": ["(nos entenderemos) we'll understand each other",
"（nos entenderemos）我们会互相理解",
"entender"
],
"entera": ["whole",
"整个的",
"entero"
],
"entero": ["whole",
"整个的"
],
"entraron": ["(they) came in",
"他们进来了",
"entrar"
],
"entre": ["between, among; (that it) comes in",
"在……之间；进来",
"entre / entrar"
],
"entreabierta": ["half open",
"半开的",
"entreabierto"
],
"entró": ["(le entró la risa) got the giggles",
"（le entró la risa）忍不住笑",
"entrar"
],
"época": ["time, era",
"时代"
],
"esa": ["that",
"那个"
],
"escapa": ["(it) escapes",
"逃走",
"escapar"
],
"escapado": ["escaped",
"逃走了",
"escapar"
],
"escapar": ["to escape",
"逃走"
],
"esconden": ["(se esconden) hide",
"（se esconden）躲起来",
"esconderse"
],
"esconderé": ["(I) will hide",
"我会藏",
"esconder"
],
"escondimos": ["(nos escondimos) we hid",
"（nos escondimos）我们躲起来了",
"esconderse"
],
"escríbeme": ["write to me!",
"给我写信",
"escribir"
],
"escribieron": ["(they) wrote",
"他们写了",
"escribir"
],
"escuela": ["school",
"学校"
],
"española": ["Spanish (woman)",
"西班牙的；西班牙女人",
"español"
],
"españoles": ["Spanish people",
"西班牙人（复数）",
"español"
],
"especiales": ["special",
"特别的",
"especial"
],
"especie": ["kind; species",
"种类；物种"
],
"esperaba": ["(he/it) was waiting for",
"（当时）在等",
"esperar"
],
"esperaban": ["(they) were waiting",
"他们在等",
"esperar"
],
"esperaré": ["(I) will wait",
"我会等",
"esperar"
],
"espeso": ["thick",
"浓稠的"
],
"esquina": ["corner",
"街角"
],
"estaban": ["(they) were",
"他们（当时）在",
"estar"
],
"estados": ["states; (Estados Unidos) the USA",
"州；（Estados Unidos 美国）",
"estado"
],
"estornudó": ["(he) sneezed",
"他打喷嚏了",
"estornudar"
],
"estrella": ["star",
"星星"
],
"estudiarlas": ["to study them",
"研究它们",
"estudiar"
],
"estudió": ["(she) studied",
"她研究了",
"estudiar"
],
"estuvo": ["(it) was",
"（过去）处于",
"estar"
],
"europa": ["Europe",
"欧洲"
],
"existe": ["(it) exists",
"存在",
"existir"
],
"existía": ["(it) existed",
"（过去）存在",
"existir"
],
"experimentos": ["experiments",
"实验（复数）",
"experimento"
],
"explicación": ["explanation",
"解释"
],
"explicara": ["(that someone) explained",
"解释",
"explicar"
],
"expresión": ["expression",
"说法；表达"
],
"fabricar": ["to make",
"制造"
],
"faltaba": ["(nos faltaba) we lacked",
"（nos faltaba）我们缺少",
"faltar"
],
"familias": ["families",
"家庭（复数）",
"familia"
],
"famosa": ["famous",
"有名的",
"famoso"
],
"finales": ["(a finales de) at the end of",
"（a finales de）……末",
"final"
],
"flechas": ["arrows",
"箭头（复数）",
"flecha"
],
"flor": ["flower",
"花"
],
"florecer": ["to bloom",
"开花"
],
"flores": ["flowers",
"花（复数）",
"flor"
],
"frenan": ["(they) brake",
"（它们）减慢",
"frenar"
],
"fresca": ["fresh",
"新鲜的",
"fresco"
],
"fruta": ["fruit",
"水果"
],
"fueron": ["(they) went; were",
"他们去了；是",
"ir / ser"
],
"fuertes": ["strong",
"强壮的",
"fuerte"
],
"fuiste": ["(te fuiste) you left",
"（te fuiste）你离开了",
"irse"
],
"furioso": ["furious",
"气坏的"
],
"gallo": ["cockerel",
"公鸡"
],
"ganaban": ["(they) earned",
"她们挣",
"ganar"
],
"ganara": ["(that she) won",
"赢得",
"ganar"
],
"ganso": ["goose",
"鹅"
],
"gastábamos": ["we used to spend",
"我们（以前）花（钱）",
"gastar"
],
"gatitos": ["kittens",
"小猫（复数）",
"gatito"
],
"gato": ["cat",
"猫"
],
"gaudí": ["Gaudí (an architect)",
"高迪（建筑师）"
],
"gestos": ["gestures",
"手势；动作（复数）",
"gesto"
],
"gigante": ["giant",
"巨大的"
],
"gigantes": ["giant",
"巨大的",
"gigante"
],
"gingile": ["Gingile (a name)",
"Gingile（人名）"
],
"golpeaba": ["(it) hit",
"（不停地）撞",
"golpear"
],
"gordísimo": ["very fat",
"特别胖的",
"gordo"
],
"gota": ["drop",
"滴"
],
"gotas": ["drops",
"滴（复数）",
"gota"
],
"grifo": ["tap",
"水龙头"
],
"grita": ["(he) shouts",
"他喊",
"gritar"
],
"gritó": ["(he/she) shouted",
"他/她喊了",
"gritar"
],
"guardada": ["kept, stored",
"收藏着的",
"guardado"
],
"guardar": ["to keep",
"保存；保守"
],
"güell": ["Güell (a surname)",
"Güell（姓；公园名）"
],
"guía": ["guide",
"向导"
],
"habilidad": ["ability, skill",
"本领"
],
"hablaban": ["(they) spoke",
"他们（当时）说",
"hablar"
],
"hablando": ["talking",
"正在聊天",
"hablar"
],
"hables": ["(that you) speak",
"你说",
"hablar"
],
"hacen": ["(they) make, do; ask (questions)",
"他们做；提（问）",
"hacer"
],
"hacerla": ["to do it",
"做它；走完它",
"hacer"
],
"hacerle": ["to make (for him)",
"给他做",
"hacer"
],
"hacían": ["(they) did",
"他们（以前）做",
"hacer"
],
"hecha": ["made; (la boca hecha agua) mouth watering",
"做的；（la boca hecha agua 流口水）",
"hecho"
],
"heladería": ["ice cream shop",
"冰淇淋店"
],
"herramientas": ["tools",
"工具（复数）",
"herramienta"
],
"hicieron": ["(hicieron las maletas) packed",
"（hicieron las maletas）收拾行李；做了",
"hacer"
],
"hierba": ["grass",
"草"
],
"hijo": ["son",
"儿子"
],
"hipopótamo": ["hippopotamus",
"河马"
],
"hipopótamos": ["hippopotamuses",
"河马（复数）",
"hipopótamo"
],
"historias": ["stories",
"故事（复数）",
"historia"
],
"hombres": ["men",
"男人（复数）",
"hombre"
],
"horario": ["timetable, schedule",
"作息时间"
],
"horrible": ["horrible",
"糟糕的"
],
"horribles": ["horrible",
"难闻的；糟糕的",
"horrible"
],
"house": ["(English) house",
"（英语）房子"
],
"huella": ["footprint",
"脚印"
],
"huellas": ["footprints",
"脚印（复数）",
"huella"
],
"huesos": ["bones",
"骨头（复数）",
"hueso"
],
"humo": ["smoke",
"烟"
],
"humor": ["mood; humour",
"心情；幽默"
],
"huye": ["(she) runs away",
"她逃走",
"huir"
],
"iba": ["(iba a) was about to; was going",
"（iba a）正要；去",
"ir"
],
"ibérica": ["Iberian",
"伊比利亚的",
"ibérico"
],
"ibérico": ["Iberian",
"伊比利亚的"
],
"identificas": ["(te identificas) you identify with",
"（te identificas）你觉得自己像",
"identificarse"
],
"idioma": ["language",
"语言"
],
"imagina": ["imagine!",
"想象",
"imaginar"
],
"importantes": ["important",
"重要的",
"importante"
],
"incluso": ["even",
"甚至"
],
"india": ["India",
"印度"
],
"indica": ["(it) shows",
"指出",
"indicar"
],
"inglaterra": ["England",
"英国；英格兰"
],
"insistir": ["to insist, to keep at it",
"坚持"
],
"inspirada": ["inspired",
"受启发的",
"inspirado"
],
"inspirado": ["inspired",
"受启发的"
],
"inteligente": ["intelligent",
"聪明的"
],
"intentarlo": ["to try it",
"试一试",
"intentar"
],
"intento": ["(I) try",
"我努力；我试",
"intentar"
],
"intentó": ["(he) tried",
"他试了",
"intentar"
],
"inventado": ["made up",
"虚构的",
"inventar"
],
"inventas": ["(you) invent",
"你发明",
"inventar"
],
"inventó": ["(se inventó) was invented",
"（se inventó）被发明了",
"inventar"
],
"investigar": ["to investigate",
"调查"
],
"invitaron": ["(they) invited",
"他们邀请了",
"invitar"
],
"isabel": ["Isabella, Isabel",
"伊莎贝拉（人名）"
],
"jabón": ["soap",
"肥皂"
],
"jamás": ["never",
"从不"
],
"jaque": ["check (in chess)",
"（象棋）将军"
],
"jardín": ["garden",
"花园"
],
"jirafas": ["giraffes",
"长颈鹿（复数）",
"jirafa"
],
"jóvenes": ["young people",
"年轻人（复数）",
"joven"
],
"jugadores": ["players",
"选手（复数）",
"jugador"
],
"jugaron": ["(they) played",
"她们玩了",
"jugar"
],
"juma": ["Juma (a name)",
"Juma（人名）"
],
"kenia": ["Kenya",
"肯尼亚"
],
"khalai": ["Khalai (a name)",
"Khalai（人名）"
],
"kilómetros": ["kilometres",
"公里（复数）",
"kilómetro"
],
"ladrón": ["thief",
"小偷"
],
"lago": ["lake",
"湖"
],
"lave": ["(that I) wash",
"洗",
"lavar"
],
"leí": ["(I) read (past)",
"我读了",
"leer"
],
"leído": ["read (past)",
"读过了",
"leer"
],
"lenguaje": ["language",
"语言"
],
"lenguas": ["languages; tongues",
"语言（复数）；舌头",
"lengua"
],
"leña": ["firewood",
"柴"
],
"leopardo": ["leopard",
"豹子"
],
"levanto": ["(me levanto) I get up",
"（me levanto）我起床",
"levantarse"
],
"levantó": ["(se levantó) got up",
"（se levantó）站起来了",
"levantarse"
],
"limpiar": ["to clean",
"打扫"
],
"limpio": ["clean",
"干净的"
],
"lince": ["lynx",
"猞猁"
],
"linces": ["lynxes",
"猞猁（复数）",
"lince"
],
"líneas": ["lines",
"线（复数）",
"línea"
],
"llamada": ["called, named",
"名叫……的",
"llamado"
],
"llamado": ["called, named",
"名叫……的"
],
"llamó": ["(it) called",
"叫了",
"llamar"
],
"llegan": ["(they) reach, arrive",
"到达",
"llegar"
],
"llegaran": ["(that they) came",
"来；到",
"llegar"
],
"llegarías": ["(you) would reach",
"你会到达",
"llegar"
],
"llegaron": ["(they) arrived",
"他们到了",
"llegar"
],
"llena": ["full",
"满的",
"lleno"
],
"llevan": ["(they) carry, have",
"带着；有",
"llevar"
],
"llevaron": ["(they) took",
"他们带去了",
"llevar"
],
"lloran": ["(they) cry",
"他们哭",
"llorar"
],
"llorando": ["crying",
"正在哭",
"llorar"
],
"lluvia": ["rain",
"雨"
],
"loro": ["parrot",
"鹦鹉"
],
"luna": ["moon",
"月亮；月球"
],
"lunes": ["Monday",
"星期一"
],
"madura": ["ripe",
"熟的",
"maduro"
],
"maduras": ["ripe",
"熟的",
"maduro"
],
"maestro": ["teacher, master",
"老师"
],
"maletas": ["suitcases",
"行李箱（复数）",
"maleta"
],
"mamá": ["mum",
"妈妈"
],
"manda": ["(it) demands; sends",
"要求；派",
"mandar"
],
"mandaba": ["(she) ruled",
"她（当时）执政",
"mandar"
],
"mano": ["hand",
"手"
],
"mañanas": ["mornings",
"上午（复数）",
"mañana"
],
"maravillosa": ["wonderful",
"美妙的",
"maravilloso"
],
"marchó": ["(se marchó) left",
"（se marchó）离开了",
"marcharse"
],
"mares": ["seas",
"海（复数）",
"mar"
],
"marín": ["Marín (a surname)",
"Marín（姓）"
],
"mate": ["(jaque mate) checkmate",
"（jaque mate）将死"
],
"mayoría": ["majority, most",
"大多数"
],
"medallas": ["medals",
"奖牌（复数）",
"medalla"
],
"mejorar": ["to improve",
"改善"
],
"mentira": ["lie",
"谎话"
],
"menudo": ["what a…! (informal)",
"好大的……！（口语）"
],
"merendar": ["to have an afternoon snack",
"吃下午点心"
],
"mes": ["month",
"月"
],
"metal": ["metal",
"金属"
],
"metía": ["(I) kept putting in",
"我（不停地）伸进",
"meter"
],
"metieron": ["(se metieron) got into",
"（se metieron）跑进了",
"meterse"
],
"méxico": ["Mexico",
"墨西哥"
],
"mezcla": ["mixture",
"混合"
],
"mezclan": ["(se mezclan) mix",
"（se mezclan）混合",
"mezclarse"
],
"mezclas": ["(you) mix",
"你混合",
"mezclar"
],
"miel": ["honey",
"蜂蜜"
],
"miércoles": ["Wednesday",
"星期三"
],
"migas": ["crumbs",
"面包屑",
"miga"
],
"mil": ["a thousand",
"一千"
],
"miles": ["thousands",
"几千；成千上万",
"mil"
],
"millones": ["millions",
"几百万",
"millón"
],
"milpiés": ["millipede",
"千足虫"
],
"mío": ["mine",
"我的"
],
"miraba": ["(he/she) was watching",
"他/她在看",
"mirar"
],
"miramos": ["(nos miramos) we looked at each other",
"（nos miramos）我们互相看了看",
"mirar"
],
"miras": ["(you) look",
"你看",
"mirar"
],
"miré": ["(I) looked",
"我看了",
"mirar"
],
"miremos": ["(wherever) we look",
"（不管）我们往哪儿看",
"mirar"
],
"misma": ["same",
"一样的",
"mismo"
],
"moda": ["fashion",
"流行"
],
"moderna": ["modern",
"现代的",
"moderno"
],
"moderno": ["modern",
"现代的"
],
"montañas": ["mountains",
"山（复数）",
"montaña"
],
"morían": ["(they) died",
"（过去）死去",
"morir"
],
"motivos": ["reasons",
"原因（复数）",
"motivo"
],
"motor": ["engine",
"发动机"
],
"movería": ["(se movería) would move",
"（se movería）会移动",
"moverse"
],
"moverse": ["to move",
"移动"
],
"movimiento": ["movement",
"动作；移动"
],
"movió": ["(se movió) moved",
"（se movió）动了",
"moverse"
],
"muchísimos": ["very many",
"非常多",
"mucho"
],
"muerdo": ["(I) bite",
"我咬",
"morder"
],
"muertos": ["(muertos de hambre) starving; dead",
"（muertos de hambre）饿坏了；死的",
"muerto"
],
"mujer": ["woman",
"女人"
],
"mujeres": ["women",
"女人（复数）",
"mujer"
],
"muriendo": ["dying",
"正在死去",
"morir"
],
"murió": ["(she) died",
"她去世了",
"morir"
],
"musulmanes": ["Muslims",
"穆斯林（复数）",
"musulmán"
],
"nacieron": ["(they) were born, came",
"诞生了",
"nacer"
],
"nació": ["(it) was born",
"诞生了",
"nacer"
],
"naranjas": ["oranges",
"橙子（复数）",
"naranja"
],
"naranjo": ["orange tree",
"橙子树"
],
"naranjos": ["orange trees",
"橙子树（复数）",
"naranjo"
],
"naturaleza": ["nature",
"大自然"
],
"nazcan": ["(that they) grow, are born",
"长出；诞生",
"nacer"
],
"necesitaban": ["(they) needed",
"他们（当时）需要",
"necesitar"
],
"negra": ["black",
"黑色的",
"negro"
],
"neuronas": ["neurons",
"神经细胞（复数）",
"neurona"
],
"ngede": ["Ngede (a name)",
"Ngede（鸟的名字）"
],
"niño": ["child, boy",
"孩子；男孩"
],
"nobel": ["Nobel (prize)",
"诺贝尔（奖）"
],
"norte": ["north",
"北部；北方"
],
"novedades": ["news",
"新鲜事（复数）",
"novedad"
],
"nozibele": ["Nozibele (a name)",
"Nozibele（人名）"
],
"nube": ["cloud",
"云；一团"
],
"nuestra": ["our",
"我们的",
"nuestro"
],
"nuevas": ["new",
"新的",
"nuevo"
],
"nueve": ["nine",
"九"
],
"obligó": ["(it) forced",
"逼迫了",
"obligar"
],
"obliguen": ["(that they) force",
"逼迫",
"obligar"
],
"obra": ["work (of art)",
"作品"
],
"obras": ["building work; works",
"工程；作品（复数）",
"obra"
],
"observaba": ["(he) used to observe",
"他（常）观察",
"observar"
],
"observando": ["observing",
"观察着",
"observar"
],
"ochocientos": ["eight hundred",
"八百"
],
"odian": ["(they) hate",
"它们讨厌",
"odiar"
],
"odio": ["(I) hate",
"我讨厌",
"odiar"
],
"odongo": ["Odongo (a name)",
"Odongo（人名）"
],
"ofreció": ["(se ofreció) offered",
"（se ofreció）主动提出",
"ofrecerse"
],
"oír": ["to hear",
"听见"
],
"olímpico": ["Olympic",
"奥运会的"
],
"olvida": ["(se me olvida) I forget",
"（se me olvida）我忘记",
"olvidar"
],
"olvidó": ["(it) forgot",
"忘记了",
"olvidar"
],
"ordenador": ["computer",
"电脑"
],
"ordenó": ["(it) ordered",
"命令了",
"ordenar"
],
"orejas": ["ears",
"耳朵（复数）",
"oreja"
],
"orilla": ["bank, shore",
"岸边"
],
"oro": ["gold",
"金子；金牌"
],
"oscuridad": ["darkness",
"黑暗"
],
"oxígeno": ["oxygen",
"氧气"
],
"oyó": ["(he) heard",
"他听见了",
"oír"
],
"p": ["(P. D.) P.S.",
"（P. D.）又及"
],
"paga": ["pocket money",
"零花钱"
],
"pagaran": ["(that they) paid",
"付钱",
"pagar"
],
"pagarás": ["(you) will pay",
"你会付（代价）",
"pagar"
],
"pagó": ["(she) paid",
"她付了",
"pagar"
],
"países": ["countries",
"国家（复数）",
"país"
],
"pájaro": ["bird",
"鸟"
],
"palabras": ["words",
"单词；话（复数）",
"palabra"
],
"palo": ["stick",
"木棍"
],
"pan": ["bread",
"面包"
],
"pantallas": ["screens",
"屏幕（复数）",
"pantalla"
],
"parecía": ["(it) seemed",
"好像",
"parecer"
],
"paredes": ["walls",
"墙（复数）",
"pared"
],
"partes": ["(por todas partes) everywhere; parts",
"（por todas partes）到处；部分",
"parte"
],
"partículas": ["particles",
"微粒（复数）",
"partícula"
],
"partidas": ["games",
"（棋）局（复数）",
"partida"
],
"pasaba": ["(la gente pasaba hambre) went hungry",
"（pasaba hambre）挨饿；经过",
"pasar"
],
"pasaban": ["(they) spent; passed",
"他们度过；传",
"pasar"
],
"pasada": ["last, past",
"上一个的；过去的",
"pasado"
],
"pasaron": ["(they) passed, went by",
"过去了",
"pasar"
],
"paseaba": ["(it) was strolling",
"在散步",
"pasear"
],
"pasos": ["passages; steps",
"通道；步子（复数）",
"paso"
],
"pata": ["paw, leg (of animal)",
"爪子；（动物的）脚"
],
"pedazos": ["pieces",
"碎片（复数）",
"pedazo"
],
"pega": ["(se nos pega) we catch it",
"（se nos pega）传染给我们",
"pegarse"
],
"pegan": ["(se pegan) are catching",
"（se pegan）会传染",
"pegarse"
],
"peligro": ["danger",
"危险"
],
"pelos": ["hairs",
"毛发（复数）",
"pelo"
],
"penaltis": ["penalties",
"点球（复数）",
"penalti"
],
"península": ["peninsula",
"半岛"
],
"pensar": ["to think",
"思考"
],
"pensarlo": ["to think about it",
"想一想",
"pensar"
],
"pensó": ["(he/she) thought",
"他/她想",
"pensar"
],
"pequeñísimas": ["tiny",
"非常小的",
"pequeño"
],
"perdió": ["(se perdió) got lost",
"（se perdió）迷路了",
"perderse"
],
"perdóname": ["forgive me!",
"原谅我",
"perdonar"
],
"peregrinos": ["pilgrims",
"朝圣者（复数）",
"peregrino"
],
"perros": ["dogs",
"狗（复数）",
"perro"
],
"persa": ["Persian",
"波斯的；波斯语"
],
"persia": ["Persia",
"波斯"
],
"personas": ["people",
"人（复数）",
"persona"
],
"pescado": ["fish (food)",
"鱼（食物）"
],
"picante": ["spicy; chilli",
"辣的；辣椒"
],
"picarle": ["to sting him",
"蜇他",
"picar"
],
"pico": ["beak",
"喙；鸟嘴"
],
"pides": ["(you) ask for",
"你要；你请求",
"pedir"
],
"piedras": ["stones",
"石头（复数）",
"piedra"
],
"piensan": ["(they) think",
"他们认为",
"pensar"
],
"pieza": ["piece",
"棋子；零件"
],
"pintadas": ["painted",
"画着的",
"pintado"
],
"pisó": ["(he) stepped on",
"他踩了",
"pisar"
],
"pistas": ["clues",
"线索（复数）",
"pista"
],
"plano": ["plan, map",
"平面图"
],
"planta": ["plant",
"植物"
],
"plantar": ["to plant",
"种"
],
"plaza": ["square",
"广场"
],
"pobre": ["poor",
"可怜的；穷的"
],
"podamos": ["(that we) can",
"我们能",
"poder"
],
"poder": ["power; to be able",
"力量；能够"
],
"poderosa": ["powerful",
"强大的",
"poderoso"
],
"podían": ["(they) could",
"他们（当时）能",
"poder"
],
"poema": ["poem",
"诗"
],
"pollos": ["chickens",
"鸡（复数）",
"pollo"
],
"ponerme": ["to put on (myself)",
"（给自己）戴上",
"ponerse"
],
"portugal": ["Portugal",
"葡萄牙"
],
"pozo": ["well",
"井"
],
"practicaban": ["(they) practised, played",
"他们（当时）练；玩",
"practicar"
],
"precios": ["prices",
"价格（复数）",
"precio"
],
"precioso": ["beautiful",
"漂亮的"
],
"preciosos": ["beautiful",
"漂亮的",
"precioso"
],
"preferían": ["(they) preferred",
"他们更喜欢",
"preferir"
],
"preguntaban": ["(they) used to ask",
"他们（常）问",
"preguntar"
],
"preguntas": ["questions",
"问题（复数）",
"pregunta"
],
"premio": ["prize",
"奖"
],
"preparaba": ["(he) prepared",
"他（负责）准备",
"preparar"
],
"presentaron": ["(they) introduced",
"他们介绍了",
"presentar"
],
"probó": ["(he) tasted",
"他尝了",
"probar"
],
"produce": ["(it) produces",
"生产；酿",
"producir"
],
"profesor": ["teacher",
"老师"
],
"propio": ["own",
"自己的"
],
"propósito": ["(a propósito) on purpose",
"（a propósito）故意"
],
"propuso": ["(he/she) suggested",
"他/她提议了",
"proponer"
],
"protegerías": ["(you) would protect",
"你会保护",
"proteger"
],
"protegerlos": ["to protect them",
"保护它们",
"proteger"
],
"pudiera": ["(if it) could",
"（如果）能",
"poder"
],
"pudieran": ["(if they) could",
"（如果它们）能",
"poder"
],
"pudieron": ["(they) could",
"他们能（没能）",
"poder"
],
"pueblos": ["peoples; villages",
"民族；村庄（复数）",
"pueblo"
],
"pulpo": ["octopus",
"章鱼"
],
"pulpos": ["octopuses",
"章鱼（复数）",
"pulpo"
],
"pulsera": ["bracelet",
"手链"
],
"puse": ["(me puse) I became; I put",
"（me puse）我变得；我放了",
"ponerse"
],
"pusimos": ["we set, put",
"我们设了；放了",
"poner"
],
"puso": ["(she) put; (se puso a) started to",
"她放了；（se puso a 开始）",
"poner"
],
"quedaban": ["(there) were left",
"（当时）剩下",
"quedar"
],
"quedaron": ["(se quedaron) stayed",
"（se quedaron）他们留下了",
"quedarse"
],
"quedó": ["(se quedó pensando) was left thinking",
"（se quedó pensando）陷入思考",
"quedarse"
],
"quemara": ["(that it) burn",
"烧",
"quemar"
],
"quemó": ["(it) burned",
"烧了",
"quemar"
],
"quinientos": ["five hundred",
"五百"
],
"quisieron": ["(they) wanted",
"她们想（没想）",
"querer"
],
"rama": ["branch",
"树枝"
],
"ramas": ["branches",
"树枝（复数）",
"rama"
],
"raqueta": ["racket",
"球拍"
],
"raquetas": ["rackets",
"球拍（复数）",
"raqueta"
],
"razones": ["reasons",
"理由（复数）",
"razón"
],
"reaccionaste": ["(you) reacted",
"你反应",
"reaccionar"
],
"realidad": ["reality; (en realidad) actually",
"现实；（en realidad 其实）"
],
"rebota": ["(it) bounces",
"弹开",
"rebotar"
],
"recibió": ["(he/she) received",
"他/她得到了",
"recibir"
],
"reciclaba": ["(he) recycled",
"他（常）回收利用",
"reciclar"
],
"reconocerlas": ["to recognise them",
"认出它们",
"reconocer"
],
"reconoció": ["(she) recognised",
"她认出了",
"reconocer"
],
"recordarla": ["to remember her",
"记住她",
"recordar"
],
"rectas": ["straight",
"直的",
"recto"
],
"recuerda": ["(he/she) reminds; remembers",
"他/她提醒；记得",
"recordar"
],
"refería": ["(se refería a) meant",
"（se refería a）指的是",
"referirse"
],
"regalarle": ["to give (as a present) to him",
"送给他",
"regalar"
],
"regalaste": ["(you) gave (as a present)",
"你送了",
"regalar"
],
"regalos": ["presents",
"礼物（复数）",
"regalo"
],
"regreso": ["return",
"回归"
],
"reina": ["queen",
"王后；女王"
],
"reír": ["to laugh",
"笑"
],
"religiosos": ["religious",
"宗教的",
"religioso"
],
"reloj": ["clock, watch",
"钟；表"
],
"remate": ["smash",
"扣杀"
],
"repartió": ["(se repartió) spread",
"（se repartió）散开了",
"repartir"
],
"restaurantes": ["restaurants",
"餐厅（复数）",
"restaurante"
],
"resulta": ["(resulta que) it turns out that",
"（resulta que）原来",
"resultar"
],
"retiro": ["(El Retiro) a park in Madrid",
"（El Retiro）马德里的公园"
],
"rey": ["king",
"国王"
],
"ricos": ["rich people",
"有钱人（复数）",
"rico"
],
"rinde": ["(se rinde) gives up",
"（se rinde）放弃",
"rendirse"
],
"río": ["river",
"河"
],
"ríos": ["rivers",
"河（复数）",
"río"
],
"rocas": ["rocks",
"岩石（复数）",
"roca"
],
"rodean": ["(they) surround",
"围绕着",
"rodear"
],
"rodeó": ["(it) surrounded",
"围住了",
"rodear"
],
"roja": ["red",
"红的",
"rojo"
],
"rompió": ["(se rompió) broke",
"（se rompió）碎了",
"romperse"
],
"rotos": ["broken",
"打碎的",
"roto"
],
"sabemos": ["we know",
"我们知道",
"saber"
],
"saben": ["(they) know",
"他们知道",
"saber"
],
"sabías": ["(did you) know",
"你知道吗",
"saber"
],
"sabiduría": ["wisdom",
"智慧"
],
"sacó": ["(he) took out",
"他取出了",
"sacar"
],
"sagrada": ["holy",
"神圣的",
"sagrado"
],
"sal": ["salt",
"盐"
],
"saliera": ["(that he) came out",
"出来",
"salir"
],
"salieron": ["(they) went out, left",
"他们出去了",
"salir"
],
"salió": ["(it) came out",
"出来了",
"salir"
],
"saltas": ["(you) jump",
"你跳",
"saltar"
],
"saluda": ["(she) greets",
"她问好",
"saludar"
],
"saludarse": ["to greet each other",
"互相问好"
],
"saludo": ["(I) greet",
"我问好",
"saludar"
],
"salvaje": ["wild",
"野生的"
],
"salvajes": ["wild",
"野生的",
"salvaje"
],
"sangre": ["blood",
"血"
],
"santiago": ["Santiago (a city)",
"圣地亚哥（城市）"
],
"seguimos": ["we followed",
"我们跟着",
"seguir"
],
"seguirlo": ["to follow it",
"跟着它",
"seguir"
],
"según": ["according to",
"根据"
],
"semillas": ["seeds",
"种子（复数）",
"semilla"
],
"sencilla": ["simple",
"简单的",
"sencillo"
],
"sencillos": ["simple",
"简单的",
"sencillo"
],
"sensación": ["feeling",
"感觉"
],
"sentaba": ["(se sentaba) used to sit",
"（se sentaba）（常）坐",
"sentarse"
],
"señalan": ["(they) point to",
"指向",
"señalar"
],
"señor": ["man, gentleman",
"先生"
],
"separan": ["(they) separate",
"分开",
"separar"
],
"seques": ["(no te seques) don't dry up",
"（no te seques）别干枯",
"secarse"
],
"sexto": ["sixth",
"第六"
],
"siesta": ["afternoon nap",
"午睡"
],
"siglo": ["century",
"世纪"
],
"siglos": ["centuries",
"世纪（复数）",
"siglo"
],
"significa": ["(it) means",
"意思是",
"significar"
],
"significaba": ["(it) meant",
"（过去）意思是",
"significar"
],
"siguió": ["(he) followed",
"他跟着",
"seguir"
],
"sino": ["but (rather)",
"而是"
],
"sobremesa": ["after-meal chat",
"饭后聊天"
],
"sola": ["alone; only",
"独自；仅仅",
"solo"
],
"soldados": ["soldiers",
"士兵（复数）",
"soldado"
],
"soltaron": ["(they) released",
"他们放走了",
"soltar"
],
"solución": ["solution",
"解决办法"
],
"sonríe": ["(she) smiles",
"她微笑",
"sonreír"
],
"sonrió": ["(she) smiled",
"她笑了",
"sonreír"
],
"soplaba": ["(it) blew",
"（风）吹",
"soplar"
],
"sorprende": ["(it) surprises",
"使惊讶",
"sorprender"
],
"sospechosos": ["suspects",
"嫌疑人（复数）",
"sospechoso"
],
"subiendo": ["climbing",
"正在爬",
"subir"
],
"superar": ["to exceed",
"超过"
],
"supone": ["(se supone) it is supposed",
"（se supone）按说",
"suponer"
],
"suspirando": ["sighing",
"叹着气",
"suspirar"
],
"tablero": ["board",
"棋盘"
],
"tableta": ["bar (of chocolate)",
"（巧克力）板"
],
"tanto": ["so much",
"这么多"
],
"tardaba": ["(it) was taking (time)",
"花（时间）",
"tardar"
],
"tardas": ["(you) take (time)",
"你花（时间）；你磨蹭",
"tardar"
],
"taxi": ["taxi",
"出租车"
],
"techos": ["ceilings, roofs",
"屋顶；天花板（复数）",
"techo"
],
"tejado": ["roof",
"屋顶"
],
"templada": ["warm",
"温暖的",
"templado"
],
"temprano": ["early",
"早"
],
"teníamos": ["we had",
"我们（当时）有",
"tener"
],
"tenías": ["(tenías que haber visto) you should have seen",
"（tenías que haber visto）你真该看看",
"tener"
],
"terminada": ["finished",
"完成的",
"terminado"
],
"tía": ["aunt",
"姑妈；阿姨"
],
"tinta": ["ink",
"墨汁"
],
"tirar": ["to throw; (penaltis) to take",
"扔；罚（点球）"
],
"tiró": ["(he) threw",
"他扔了",
"tirar"
],
"tocó": ["(she) touched; (le tocó) was his turn",
"她摸了；（le tocó 轮到他）",
"tocar"
],
"tom": ["Tom (a name)",
"Tom（人名）"
],
"torció": ["(se torció) twisted",
"（se torció）扭伤了",
"torcer"
],
"tosió": ["(he) coughed",
"他咳嗽了",
"toser"
],
"trabajaba": ["(she) used to work",
"她（以前）干活",
"trabajar"
],
"trabajamos": ["we work",
"我们努力；工作",
"trabajar"
],
"tradición": ["tradition",
"传统"
],
"tragó": ["(se tragó) swallowed",
"（se tragó）吞下了",
"tragar"
],
"trajeron": ["(they) brought",
"他们带来了",
"traer"
],
"trampas": ["(hace trampas) he cheats; traps",
"（hace trampas）耍赖；陷阱",
"trampa"
],
"tranquilamente": ["calmly",
"悠闲地"
],
"tranquilo": ["calm",
"平静的；不慌不忙的"
],
"tras": ["after",
"在……之后"
],
"trepar": ["to climb",
"爬"
],
"trepó": ["(he) climbed",
"他爬了",
"trepar"
],
"trozos": ["pieces",
"块（复数）",
"trozo"
],
"truco": ["trick",
"窍门"
],
"turistas": ["tourists",
"游客（复数）",
"turista"
],
"único": ["only",
"唯一的"
],
"unidos": ["united; (Estados Unidos) the USA",
"联合的；（Estados Unidos 美国）",
"unido"
],
"universidad": ["university",
"大学"
],
"usa": ["use!",
"用",
"usar"
],
"usaba": ["(he) used",
"他（常）用",
"usar"
],
"usaban": ["(they) used",
"他们（当时）用",
"usar"
],
"usamos": ["we use",
"我们用",
"usar"
],
"usarías": ["(you) would use",
"你会用",
"usar"
],
"vaca": ["cow",
"奶牛"
],
"vacas": ["cows",
"奶牛（复数）",
"vaca"
],
"vacía": ["empty",
"空的",
"vacío"
],
"valido": ["(ha valido la pena) it was worth it",
"（ha valido la pena）值得",
"valer"
],
"valioso": ["valuable",
"珍贵的"
],
"vasija": ["pot",
"陶罐"
],
"vecino": ["neighbour",
"邻居"
],
"vecinos": ["neighbours",
"邻居（复数）",
"vecino"
],
"velocidad": ["speed",
"速度"
],
"ven": ["come!; (they) see",
"来；他们看见",
"venir / ver"
],
"vender": ["to sell",
"卖"
],
"vendido": ["sold",
"卖了",
"vender"
],
"vendiendo": ["selling",
"正在卖",
"vender"
],
"venganza": ["revenge",
"复仇"
],
"venía": ["(it) was coming",
"（当时）传来",
"venir"
],
"ventilador": ["fan",
"风扇"
],
"vería": ["(he) would see",
"他会看到",
"ver"
],
"verla": ["to see her",
"看见她",
"ver"
],
"verlo": ["to see him/it",
"看见他",
"ver"
],
"verlos": ["to see them",
"看见他们",
"ver"
],
"viajan": ["(they) travel",
"旅行",
"viajar"
],
"viajeras": ["travelling",
"旅行的",
"viajero"
],
"vienen": ["(they) come",
"来",
"venir"
],
"vieron": ["(they) saw",
"他们看见了",
"ver"
],
"vinieran": ["(that they) came",
"来",
"venir"
],
"vio": ["(she) saw",
"她看见了",
"ver"
],
"vive": ["(it) lives",
"生活",
"vivir"
],
"vivía": ["(she) lived",
"她（当时）住",
"vivir"
],
"viviendo": ["living",
"住着",
"vivir"
],
"vocecita": ["tiny voice",
"细小的声音",
"voz"
],
"volaba": ["(it) flew about",
"（到处）飞",
"volar"
],
"volando": ["flying",
"飞着",
"volar"
],
"volante": ["shuttlecock",
"羽毛球（球）"
],
"volantes": ["shuttlecocks",
"羽毛球（复数）",
"volante"
],
"volvieron": ["(they) returned; (volvieron a) again",
"回来了；（volvieron a 又）",
"volver"
],
"vuelva": ["(when I) come back",
"（等我）回来",
"volver"
],
"wangari": ["Wangari (a name)",
"Wangari（人名）"
],
"aaah": ["aaah!",
"啊！"
],
"abierta": ["open",
"开着的",
"abierto"
],
"abrid": ["open! (you all)",
"你们打开",
"abrir"
],
"abro": ["(I) open",
"我打开",
"abrir"
],
"adiós": ["goodbye",
"再见"
],
"adónde": ["where to",
"去哪儿"
],
"amargo": ["bitter",
"苦的"
],
"amarilla": ["yellow",
"黄色的",
"amarillo"
],
"asiento": ["seat",
"座位"
],
"aviones": ["planes",
"飞机（复数）",
"avión"
],
"azules": ["blue",
"蓝色的",
"azul"
],
"baila": ["(he/she) dances",
"他/她跳舞",
"bailar"
],
"bailamos": ["we dance; shall we dance?",
"我们跳舞",
"bailar"
],
"bailan": ["(they) dance",
"它们跳舞",
"bailar"
],
"balón": ["ball",
"球"
],
"baltasar": ["Balthazar (one of the Three Kings)",
"巴尔塔萨（三王之一）"
],
"barcas": ["small boats",
"小船（复数）",
"barca"
],
"bebo": ["(I) drink",
"我喝",
"beber"
],
"billetes": ["tickets",
"车票（复数）",
"billete"
],
"blancas": ["white",
"白色的",
"blanco"
],
"bonita": ["pretty",
"漂亮的",
"bonito"
],
"bonitas": ["pretty",
"漂亮的",
"bonito"
],
"bonitos": ["pretty",
"漂亮的",
"bonito"
],
"bromas": ["jokes",
"玩笑（复数）",
"broma"
],
"caballos": ["horses; (chess) knights",
"马（复数）",
"caballo"
],
"camiseta": ["T-shirt",
"T 恤"
],
"canta": ["(he/she) sings",
"他/她唱歌",
"cantar"
],
"carnaval": ["carnival",
"狂欢节"
],
"casas": ["houses",
"房子（复数）",
"casa"
],
"cenamos": ["we have dinner",
"我们吃晚饭",
"cenar"
],
"cenas": ["(you) have dinner",
"你吃晚饭",
"cenar"
],
"chino": ["Chinese",
"中文；中国的"
],
"cocinamos": ["we cook",
"我们做饭",
"cocinar"
],
"comen": ["(they) eat",
"它们吃",
"comer"
],
"conoces": ["(you) know",
"你认识；知道",
"conocer"
],
"contar": ["to count; to tell",
"数；讲"
],
"corres": ["(you) run",
"你跑",
"correr"
],
"cuánta": ["how much; so much…!",
"多少；好多",
"cuánto"
],
"cuántas": ["how many",
"多少（个）",
"cuánto"
],
"dedo": ["finger",
"手指"
],
"dedos": ["fingers",
"手指（复数）",
"dedo"
],
"dibujamos": ["we draw",
"我们画",
"dibujar"
],
"dibujar": ["to draw",
"画画"
],
"dibujas": ["(you) draw",
"你画",
"dibujar"
],
"doctor": ["doctor",
"医生"
],
"domingo": ["Sunday",
"星期天"
],
"empiezo": ["(I) start",
"我开始；我先来",
"empezar"
],
"enfadada": ["angry",
"生气的",
"enfadado"
],
"entradas": ["tickets (cinema)",
"入场票（复数）",
"entrada"
],
"equipo": ["team",
"球队；团队"
],
"españolas": ["Spanish",
"西班牙的",
"español"
],
"estamos": ["we are",
"我们在；处于",
"estar"
],
"estrellas": ["stars",
"星星（复数）",
"estrella"
],
"estudia": ["(she) studies",
"她学习",
"estudiar"
],
"estudiamos": ["we study",
"我们学习",
"estudiar"
],
"euro": ["euro",
"欧元"
],
"farmacia": ["pharmacy",
"药店"
],
"galleta": ["cookie, biscuit",
"饼干"
],
"garganta": ["throat",
"嗓子"
],
"gaspar": ["Caspar (one of the Three Kings)",
"加斯帕（三王之一）"
],
"gatos": ["cats",
"猫（复数）",
"gato"
],
"goles": ["goals",
"进球（复数）",
"gol"
],
"goma": ["rubber, eraser",
"橡皮"
],
"gorra": ["cap",
"帽子"
],
"guapa": ["pretty",
"漂亮的",
"guapo"
],
"guapo": ["handsome",
"帅的"
],
"hablan": ["(they) speak",
"它们说话",
"hablar"
],
"iglesia": ["church",
"教堂"
],
"inglés": ["English",
"英语"
],
"invierno": ["winter",
"冬天"
],
"juegan": ["(they) play",
"他们玩",
"jugar"
],
"juegas": ["(you) play",
"你玩",
"jugar"
],
"juntas": ["together",
"一起",
"junto"
],
"larga": ["long",
"长的",
"largo"
],
"largas": ["long",
"长的",
"largo"
],
"lavo": ["(me lavo) I wash",
"（me lavo）我洗",
"lavarse"
],
"lees": ["(you) read",
"你读",
"leer"
],
"lenta": ["slow",
"慢的",
"lento"
],
"león": ["lion",
"狮子"
],
"levanta": ["raise!",
"举起",
"levantar"
],
"llamas": ["(te llamas) your name is",
"（te llamas）你叫",
"llamarse"
],
"lópez": ["López (a surname)",
"López（姓）"
],
"margarita": ["Margarita (a name)",
"Margarita（人名）"
],
"marrón": ["brown",
"棕色的"
],
"matemáticas": ["maths",
"数学"
],
"mayo": ["May",
"五月"
],
"mejores": ["best",
"最好的（复数）",
"mejor"
],
"melchor": ["Melchior (one of the Three Kings)",
"梅尔乔（三王之一）"
],
"mete": ["(it) scores; puts in",
"进（球）；放进",
"meter"
],
"miro": ["(I) look",
"我看",
"mirar"
],
"montas": ["(you) ride",
"你骑",
"montar"
],
"nadar": ["to swim",
"游泳"
],
"negras": ["black",
"黑色的",
"negro"
],
"negro": ["black",
"黑色的"
],
"negros": ["black",
"黑色的",
"negro"
],
"nuevos": ["new",
"新的",
"nuevo"
],
"páginas": ["pages",
"页（复数）",
"página"
],
"pantalones": ["trousers",
"裤子"
],
"pasta": ["pasta",
"意面"
],
"patata": ["potato; “cheese!” (for photos)",
"土豆；（拍照）茄子"
],
"patinar": ["to skate",
"滑旱冰"
],
"patines": ["skates",
"旱冰鞋",
"patín"
],
"pelota": ["ball",
"球"
],
"pierna": ["leg",
"腿"
],
"piezas": ["pieces",
"棋子（复数）",
"pieza"
],
"pirata": ["pirate",
"海盗"
],
"ponla": ["put it!",
"把它放",
"poner"
],
"primer": ["first",
"第一",
"primero"
],
"profe": ["teacher (informal)",
"老师（口语）"
],
"provecho": ["(buen provecho) enjoy your meal",
"（buen provecho）祝你好胃口"
],
"repetir": ["to repeat",
"重复"
],
"rica": ["tasty",
"好吃的",
"rico"
],
"rojas": ["red",
"红色的",
"rojo"
],
"rojo": ["red",
"红色的"
],
"rompe": ["(se rompe) breaks",
"（se rompe）碎了",
"romperse"
],
"rosa": ["pink",
"粉色"
],
"sábados": ["Saturdays",
"星期六（复数）",
"sábado"
],
"saltan": ["(they) jump",
"它们跳",
"saltar"
],
"sed": ["thirst",
"口渴"
],
"simpático": ["friendly, nice",
"好相处的"
],
"sois": ["(you all) are",
"你们是",
"ser"
],
"sombrero": ["hat",
"帽子"
],
"sueño": ["sleepiness; dream",
"困；梦"
],
"tío": ["uncle",
"叔叔；舅舅"
],
"tiritas": ["plasters",
"创可贴（复数）",
"tirita"
],
"tome": ["here you are (formal)",
"给您",
"tomar"
],
"tomo": ["(I) have, drink",
"我吃；我喝",
"tomar"
],
"tose": ["(he) coughs",
"他咳嗽",
"toser"
],
"trabajas": ["(you) work",
"你工作；做作业",
"trabajar"
],
"tranquila": ["calm",
"平静的",
"tranquilo"
],
"treinta": ["thirty",
"三十"
],
"verdi": ["Verdi (a name)",
"Verdi（名字）"
],
"ves": ["(you) see",
"你看见",
"ver"
],
"vives": ["(you) live",
"你住",
"vivir"
],
"vivo": ["(I) live",
"我住",
"vivir"
],
"volcán": ["volcano",
"火山"
],
"vuela": ["(she) flies",
"她飞",
"volar"
],
"vuelan": ["(they) fly",
"它们飞",
"volar"
],
"zama": ["Zama (a name)",
"Zama（人名）"
],
"zoo": ["zoo",
"动物园"
],
"aaa": ["aaah",
"啊（张嘴声）"
],
"ábrela": ["open it",
"把它打开",
"abrir"
],
"abrí": ["I opened",
"我打开了",
"abrir"
],
"aburres": ["you get bored",
"你觉得无聊",
"aburrir"
],
"aburrido": ["bored, boring",
"无聊的"
],
"aburridos": ["bored",
"无聊的（复数）",
"aburrido"
],
"acostaste": ["you went to bed",
"你睡下了",
"acostar"
],
"acosté": ["I went to bed",
"我睡下了",
"acostar"
],
"actividades": ["activities",
"活动（复数）",
"actividad"
],
"acuestas": ["you go to bed",
"你上床睡觉",
"acostar"
],
"acuesto": ["I go to bed",
"我上床睡觉",
"acostar"
],
"aficiones": ["hobbies",
"爱好（复数）",
"afición"
],
"algunas": ["some",
"一些（阴性）",
"alguno"
],
"amarillo": ["yellow",
"黄色的"
],
"antiguo": ["old, ancient",
"古老的"
],
"aprendiendo": ["learning",
"正在学",
"aprender"
],
"aprendieron": ["they learned",
"他们学会了",
"aprender"
],
"aquellas": ["those (over there)",
"远处那些（阴性）",
"aquel"
],
"aros": ["rings, hoops",
"圈（复数）",
"aro"
],
"arreglamos": ["we fix",
"我们修理",
"arreglar"
],
"arte": ["art",
"艺术"
],
"ascensor": ["lift",
"电梯"
],
"ayudarlos": ["help them",
"帮助它们",
"ayudar"
],
"ayudó": ["he/she helped",
"他/她帮助了",
"ayudar"
],
"bañamos": ["we bathe, went in the water",
"我们下水游泳",
"bañar"
],
"baño": ["bathroom",
"浴室，厕所"
],
"bebe": ["drink; he/she drinks",
"喝；他/她喝",
"beber"
],
"bebes": ["you drink",
"你喝",
"beber"
],
"bebés": ["babies",
"宝宝（复数）",
"bebé"
],
"bebían": ["they used to drink",
"他们（以前）喝",
"beber"
],
"bebieron": ["they drank",
"他们喝了",
"beber"
],
"bicis": ["bikes",
"自行车（复数）",
"bici"
],
"bocadillos": ["sandwiches",
"长面包三明治（复数）",
"bocadillo"
],
"bolsa": ["bag",
"袋子"
],
"bolso": ["handbag",
"手提包"
],
"bostezamos": ["we yawn",
"我们打哈欠",
"bostezar"
],
"bote": ["jar",
"罐子"
],
"botón": ["button",
"扣子，按钮"
],
"burbuja": ["bubble",
"泡泡"
],
"buscamos": ["we look for",
"我们找",
"buscar"
],
"caballeros": ["knights",
"骑士（复数）",
"caballero"
],
"caballo": ["horse; knight (chess)",
"马"
],
"café": ["coffee",
"咖啡"
],
"caído": ["fallen",
"摔倒了",
"caer"
],
"cajas": ["boxes",
"盒子（复数）",
"caja"
],
"caliento": ["I heat",
"我加热",
"calentar"
],
"cambiamos": ["we change",
"我们换",
"cambiar"
],
"cambiaron": ["they changed",
"他们改变了",
"cambiar"
],
"caminó": ["he/she walked",
"他/她走了",
"caminar"
],
"caminos": ["paths, routes",
"路（复数）",
"camino"
],
"campeona": ["champion (woman)",
"女冠军",
"campeón"
],
"cangrejos": ["crabs",
"螃蟹（复数）",
"cangrejo"
],
"cansada": ["tired",
"累的（阴性）",
"cansado"
],
"cansado": ["tired",
"累的"
],
"cansancio": ["tiredness",
"疲劳"
],
"capítulos": ["episodes, chapters",
"集，章（复数）",
"capítulo"
],
"carne": ["meat",
"肉"
],
"caro": ["expensive",
"贵的"
],
"cartel": ["poster",
"海报"
],
"cartero": ["postman",
"邮递员"
],
"casco": ["helmet",
"头盔"
],
"casó": ["he/she got married",
"他/她结婚了",
"casar"
],
"caza": ["he/she hunts",
"它捕猎",
"cazar"
],
"cereza": ["cherry",
"樱桃"
],
"champú": ["shampoo",
"洗发水"
],
"chica": ["girl",
"女孩"
],
"choque": ["crash, bump",
"碰撞"
],
"chulas": ["cool, pretty",
"好看的，酷的（阴性复数）",
"chulo"
],
"ciencia": ["science",
"科学"
],
"ciento": ["hundred (and…)",
"一百（零几）"
],
"ciudades": ["cities",
"城市（复数）",
"ciudad"
],
"cocináis": ["you (all) cook",
"你们做饭",
"cocinar"
],
"cogemos": ["we take",
"我们坐（车），拿",
"coger"
],
"cogerlas": ["take them",
"拿它们",
"coger"
],
"cogido": ["taken",
"拿了",
"coger"
],
"comedor": ["dining room, canteen",
"食堂，餐厅"
],
"comimos": ["we ate",
"我们吃了",
"comer"
],
"comió": ["he/she ate",
"他/她吃了",
"comer"
],
"comiste": ["you ate",
"你吃了",
"comer"
],
"comisteis": ["you (all) ate",
"你们吃了",
"comer"
],
"compañeros": ["classmates",
"同学（复数）",
"compañero"
],
"compartes": ["you share",
"你分享",
"compartir"
],
"compráis": ["you (all) buy",
"你们买",
"comprar"
],
"compraste": ["you bought",
"你买了",
"comprar"
],
"común": ["common",
"共同的"
],
"conciertos": ["concerts",
"音乐会（复数）",
"concierto"
],
"conocido": ["known",
"有名的，认识的",
"conocer"
],
"contestaban": ["they were answering",
"它们回答",
"contestar"
],
"contó": ["he/she counted, told",
"他/她数了，讲了",
"contar"
],
"contra": ["against",
"对，反对"
],
"corría": ["he/she was running",
"他/她跑着",
"correr"
],
"cortar": ["to cut",
"剪，切"
],
"cortarlas": ["to cut them",
"把它们切开",
"cortar"
],
"cortas": ["you cut",
"你剪，你切到",
"cortar"
],
"cortos": ["short",
"短的（复数）",
"corto"
],
"cose": ["he/she sews",
"他/她缝",
"coser"
],
"crecer": ["to grow",
"长大"
],
"creció": ["it grew",
"它长大了",
"crecer"
],
"cuáles": ["which (ones)",
"哪些",
"cuál"
],
"cuchara": ["spoon",
"勺子"
],
"cuchillo": ["knife",
"刀"
],
"cuentan": ["they tell",
"他们讲",
"contar"
],
"cuidadoso": ["careful",
"细心的"
],
"cuidan": ["they look after",
"他们照顾",
"cuidar"
],
"darles": ["to give them",
"给他们",
"dar"
],
"darnos": ["to give us",
"给我们",
"dar"
],
"dárselos": ["to give them to him/her",
"把它们给他/她",
"dar"
],
"débil": ["weak",
"弱的"
],
"dejado": ["left",
"留下，放在",
"dejar"
],
"dejaste": ["you left",
"你留下了，你放了",
"dejar"
],
"delegada": ["class rep (girl)",
"班长（女）",
"delegado"
],
"dentista": ["dentist",
"牙医"
],
"desayunan": ["they have breakfast",
"他们吃早餐",
"desayunar"
],
"desayunar": ["to have breakfast",
"吃早餐"
],
"descansar": ["to rest",
"休息"
],
"desperté": ["I woke up",
"我醒了",
"despertar"
],
"diferentes": ["different",
"不同的（复数）",
"diferente"
],
"difíciles": ["difficult",
"难的（复数）",
"difícil"
],
"dije": ["I said",
"我说了",
"decir"
],
"disfrazaste": ["you dressed up",
"你化装了",
"disfrazar"
],
"divertidas": ["fun",
"好玩的（阴性复数）",
"divertido"
],
"divertidos": ["fun",
"好玩的（复数）",
"divertido"
],
"dormí": ["I slept, fell asleep",
"我睡（着）了",
"dormir"
],
"ducharnos": ["to shower (us)",
"（我们）洗澡",
"duchar"
],
"ejercicios": ["exercises",
"练习（复数）",
"ejercicio"
],
"empecé": ["I started",
"我开始了",
"empezar"
],
"empezaste": ["you started",
"你开始了",
"empezar"
],
"encantan": ["I love (them)",
"非常喜欢（复数）",
"encantar"
],
"encontré": ["I found",
"我找到了",
"encontrar"
],
"encuentran": ["they find",
"它们找到",
"encontrar"
],
"enfadas": ["you get angry",
"你生气",
"enfadar"
],
"enfermedades": ["diseases",
"疾病（复数）",
"enfermedad"
],
"enseña": ["he/she teaches, shows",
"他/她教，给看",
"enseñar"
],
"enseñar": ["to show, teach",
"给人看，教"
],
"enseñas": ["you show, teach",
"你给看，你教",
"enseñar"
],
"enseño": ["I show, teach",
"我给看，我教",
"enseñar"
],
"entendió": ["he/she understood",
"他/她明白了",
"entender"
],
"entramos": ["we go in",
"我们进去",
"entrar"
],
"entrenado": ["trained",
"训练过",
"entrenar"
],
"esconde": ["hide",
"藏",
"esconder"
],
"escondió": ["he/she hid",
"他/她藏了",
"esconder"
],
"escribo": ["I write",
"我写",
"escribir"
],
"escuchar": ["to listen",
"听"
],
"espadas": ["swords",
"剑（复数）",
"espada"
],
"esperamos": ["we wait",
"我们等",
"esperar"
],
"esperaros": ["to wait for you (all)",
"等你们",
"esperar"
],
"estadio": ["stadium",
"体育场"
],
"estudian": ["they study",
"他们学习，研究",
"estudiar"
],
"estuviste": ["you were",
"你（当时）在，是",
"estar"
],
"exacto": ["exactly",
"对，没错"
],
"faltaban": ["were missing",
"少了，缺了",
"faltar"
],
"famoso": ["famous",
"有名的"
],
"favoritos": ["favourite",
"最喜欢的（复数）",
"favorito"
],
"ficha": ["counter, piece",
"棋子"
],
"flan": ["crème caramel",
"焦糖布丁"
],
"flequillo": ["fringe",
"刘海"
],
"formas": ["ways, shapes",
"方式，形状（复数）",
"forma"
],
"frecuencia": ["frequency",
"频率"
],
"fresas": ["strawberries",
"草莓（复数）",
"fresa"
],
"ganaron": ["they won",
"他们赢了",
"ganar"
],
"ganó": ["he/she won",
"他/她赢了",
"ganar"
],
"gazpacho": ["cold tomato soup",
"西班牙番茄冷汤"
],
"gorro": ["cap, hat",
"帽子，泳帽"
],
"gramos": ["grams",
"克（复数）",
"gramo"
],
"guantes": ["gloves",
"手套（复数）",
"guante"
],
"guardado": ["put away",
"收好了",
"guardar"
],
"guay": ["cool",
"酷，棒"
],
"guitarra": ["guitar",
"吉他"
],
"gustaba": ["used to like",
"（以前）喜欢",
"gustar"
],
"gustar": ["to like",
"（让人）喜欢"
],
"habló": ["he/she spoke",
"他/她说了话",
"hablar"
],
"horror": ["horror",
"可怕"
],
"hospital": ["hospital",
"医院"
],
"hugo": ["Hugo (name)",
"Hugo（人名）"
],
"iban": ["they used to go",
"他们（以前）去",
"ir"
],
"ida": ["outward trip",
"去程"
],
"iguales": ["the same",
"一样的（复数）",
"igual"
],
"infusión": ["herbal tea",
"花草茶"
],
"josé": ["José (name)",
"José（人名）"
],
"jugador": ["player",
"玩家，球员"
],
"jugáis": ["you (all) play",
"你们玩，比赛",
"jugar"
],
"jugaste": ["you played",
"你玩了",
"jugar"
],
"jugué": ["I played",
"我玩了",
"jugar"
],
"juguetes": ["toys",
"玩具（复数）",
"juguete"
],
"julio": ["July",
"七月"
],
"lavado": ["washed",
"洗了",
"lavar"
],
"leones": ["lions",
"狮子（复数）",
"león"
],
"levantarnos": ["to get up (us)",
"（我们）起床",
"levantar"
],
"levantas": ["you get up",
"你起床",
"levantar"
],
"limón": ["lemon",
"柠檬"
],
"limpian": ["they clean",
"他们打扫",
"limpiar"
],
"limpias": ["clean",
"干净的（阴性复数）",
"limpio"
],
"llamar": ["to call",
"叫，打电话"
],
"llego": ["I arrive",
"我到",
"llegar"
],
"llevarte": ["to take (you)",
"你带走",
"llevar"
],
"lloró": ["he/she cried",
"他/她哭了",
"llorar"
],
"lobo": ["wolf",
"狼"
],
"máscara": ["mask",
"面具"
],
"mayores": ["older; grown-ups",
"年纪大的；大人",
"mayor"
],
"medalla": ["medal",
"奖牌"
],
"menor": ["younger, smaller",
"年纪小的"
],
"merendado": ["had a snack",
"吃过点心",
"merendar"
],
"meriendo": ["I have a snack",
"我吃点心",
"merendar"
],
"meta": ["finish line, goal",
"终点"
],
"mirado": ["looked",
"看过",
"mirar"
],
"mono": ["monkey",
"猴子"
],
"monos": ["monkeys",
"猴子（复数）",
"mono"
],
"mueve": ["it moves",
"它动",
"mover"
],
"mueven": ["they move",
"它们移动",
"mover"
],
"mueves": ["you move",
"你移动",
"mover"
],
"músico": ["musician",
"音乐家"
],
"nacer": ["to be born",
"出生"
],
"nadamos": ["we swim",
"我们游泳",
"nadar"
],
"nadaron": ["they swam",
"他们游泳了",
"nadar"
],
"nado": ["I swim",
"我游泳",
"nadar"
],
"navidad": ["Christmas",
"圣诞节"
],
"necesita": ["he/she needs",
"他/她需要",
"necesitar"
],
"necesitamos": ["we need",
"我们需要",
"necesitar"
],
"nevera": ["fridge",
"冰箱"
],
"ningún": ["not any",
"一个也没有",
"ninguno"
],
"niñas": ["girls",
"女孩（复数）",
"niña"
],
"nochevieja": ["New Year's Eve",
"除夕（12月31日）"
],
"nombres": ["names",
"名字（复数）",
"nombre"
],
"nosotras": ["we (girls)",
"我们（女）",
"nosotros"
],
"oh": ["oh",
"哦"
],
"olímpica": ["Olympic",
"奥运的（阴性）",
"olímpico"
],
"olvidé": ["I forgot",
"我忘了",
"olvidar"
],
"ordenado": ["tidied",
"整理好了",
"ordenar"
],
"ordenas": ["you tidy",
"你整理",
"ordenar"
],
"original": ["original",
"有创意的"
],
"oso": ["bear",
"熊"
],
"palacio": ["palace",
"宫殿"
],
"papeles": ["papers",
"纸（复数）",
"papel"
],
"pare": ["stop (polite)",
"请停",
"parar"
],
"parecidas": ["similar",
"相似的（阴性复数）",
"parecido"
],
"parezco": ["I look, seem",
"我看起来",
"parecer"
],
"paró": ["he/she stopped, saved",
"他/她停下，挡住了",
"parar"
],
"pasaporte": ["passport",
"护照"
],
"patos": ["ducks",
"鸭子（复数）",
"pato"
],
"peces": ["fish (plural)",
"鱼（复数）",
"pez"
],
"pegamento": ["glue",
"胶水"
],
"pelotas": ["balls",
"球（复数）",
"pelota"
],
"pensado": ["thought",
"想过",
"pensar"
],
"pequeños": ["small",
"小的（复数）",
"pequeño"
],
"perderte": ["to get lost (you)",
"你迷路",
"perder"
],
"perdieron": ["they lost",
"他们弄丢了，输了",
"perder"
],
"perfecta": ["perfect",
"完美的（阴性）",
"perfecto"
],
"pesas": ["you weigh",
"你重（多少）",
"pesar"
],
"pez": ["fish",
"鱼（活的）"
],
"piano": ["piano",
"钢琴"
],
"pierdes": ["you lose",
"你输，你丢",
"perder"
],
"pierdo": ["I lose",
"我丢，我输",
"perder"
],
"piña": ["pineapple",
"菠萝"
],
"plantado": ["planted",
"种过",
"plantar"
],
"plantaron": ["they planted",
"他们种了",
"plantar"
],
"poca": ["little",
"很少的（阴性）",
"poco"
],
"pocos": ["few",
"很少的（复数）",
"poco"
],
"pondrías": ["you would put",
"你会放，你会起（名）",
"poner"
],
"ponerla": ["to put it",
"把它放",
"poner"
],
"practico": ["I practise",
"我练习",
"practicar"
],
"preguntamos": ["we ask",
"我们问",
"preguntar"
],
"preocupéis": ["(don't) worry",
"（你们别）担心",
"preocupar"
],
"preparan": ["they prepare",
"他们准备",
"preparar"
],
"prima": ["cousin (girl)",
"表姐妹，堂姐妹",
"primo"
],
"primo": ["cousin (boy)",
"表兄弟，堂兄弟"
],
"prohibido": ["forbidden",
"禁止的"
],
"próximo": ["next",
"下一个"
],
"pruébalo": ["try it",
"尝尝它，试试",
"probar"
],
"puntas": ["tips, ends",
"末端，发梢（复数）",
"punta"
],
"puntos": ["points",
"分，点（复数）",
"punto"
],
"pusieron": ["they put",
"他们放了",
"poner"
],
"puzles": ["puzzles",
"拼图（复数）",
"puzle"
],
"quedasteis": ["you (all) came, met",
"你们得了（名次）",
"quedar"
],
"quedo": ["I stay",
"我留下",
"quedar"
],
"querían": ["they wanted",
"他们想",
"querer"
],
"quiso": ["he/she wanted",
"他/她想",
"querer"
],
"rana": ["frog",
"青蛙"
],
"rara": ["strange",
"奇怪的（阴性）",
"raro"
],
"refresco": ["soft drink",
"汽水"
],
"reía": ["he/she was laughing",
"他/她在笑",
"reír"
],
"reímos": ["we laugh(ed)",
"我们笑（了）",
"reír"
],
"revancha": ["rematch",
"再比一次"
],
"riendo": ["laughing",
"在笑",
"reír"
],
"ríes": ["you laugh",
"你笑",
"reír"
],
"rio": ["he/she laughed",
"他/她笑了",
"reír"
],
"robó": ["he/she stole",
"他/她偷了",
"robar"
],
"robot": ["robot",
"机器人"
],
"sábana": ["sheet",
"床单"
],
"sabían": ["they knew",
"他们知道，会",
"saber"
],
"saca": ["he/she takes out",
"他/她拿出，带出去",
"sacar"
],
"sacado": ["taken out, got",
"得到，拿出",
"sacar"
],
"sacas": ["you get, take out",
"你得到，拿出",
"sacar"
],
"saco": ["I get, take out",
"我得到，拿出",
"sacar"
],
"salta": ["it jumps",
"它跳",
"saltar"
],
"saltar": ["to jump",
"跳"
],
"saltaron": ["they jumped",
"他们跳了",
"saltar"
],
"san": ["Saint",
"圣（某某）"
],
"sandía": ["watermelon",
"西瓜"
],
"sano": ["healthy",
"健康的"
],
"saqué": ["I took out",
"我带出去了，得到了",
"sacar"
],
"seguir": ["to follow",
"跟着，继续"
],
"segundos": ["seconds; second",
"第二（复数）；秒",
"segundo"
],
"sello": ["stamp",
"邮票"
],
"sentáis": ["you (all) sit",
"你们坐",
"sentar"
],
"sentaron": ["they sat",
"他们坐下了",
"sentar"
],
"señora": ["lady, Mrs",
"女士，太太"
],
"sevilla": ["Seville",
"塞维利亚"
],
"sienta": ["he/she sits",
"他/她坐",
"sentar"
],
"subió": ["he/she climbed",
"他/她爬上去了",
"subir"
],
"sur": ["south",
"南方"
],
"tenían": ["they had",
"他们（当时）有",
"tener"
],
"termina": ["it finishes",
"它结束",
"terminar"
],
"terminamos": ["we finish",
"我们结束，做完",
"terminar"
],
"terminando": ["finishing",
"正在结束",
"terminar"
],
"terminas": ["you finish",
"你结束",
"terminar"
],
"terminé": ["I finished",
"我做完了",
"terminar"
],
"texto": ["text, lines",
"台词，课文"
],
"tigre": ["tiger",
"老虎"
],
"tijeras": ["scissors",
"剪刀"
],
"tíos": ["aunt and uncle",
"叔叔阿姨",
"tío"
],
"tiras": ["you throw",
"你扔，掷",
"tirar"
],
"título": ["title",
"标题"
],
"toallas": ["towels",
"毛巾（复数）",
"toalla"
],
"tocar": ["to play (music), touch",
"弹奏，摸"
],
"tocas": ["you play (music)",
"你弹奏",
"tocar"
],
"toco": ["I play (music)",
"我弹奏",
"tocar"
],
"tomaban": ["they used to have",
"他们（以前）喝，吃",
"tomar"
],
"tomado": ["had, taken",
"喝了，拿了",
"tomar"
],
"toqué": ["I played (music)",
"我弹奏了",
"tocar"
],
"torres": ["towers, rooks",
"塔，车（复数）",
"torre"
],
"tos": ["cough",
"咳嗽"
],
"total": ["total",
"总共"
],
"trabajó": ["he/she worked",
"他/她工作了",
"trabajar"
],
"traemos": ["we bring",
"我们带来",
"traer"
],
"tristes": ["sad",
"难过的（复数）",
"triste"
],
"usaron": ["they used",
"他们用了",
"usar"
],
"usas": ["you use",
"你用",
"usar"
],
"usé": ["I used",
"我用了",
"usar"
],
"uso": ["I use",
"我用",
"usar"
],
"usó": ["he/she used",
"他/她用了",
"usar"
],
"útiles": ["useful",
"有用的（复数）",
"útil"
],
"uva": ["grape",
"葡萄"
],
"vacío": ["empty",
"空的"
],
"veintiún": ["twenty-one",
"二十一"
],
"venden": ["they sell",
"他们卖",
"vender"
],
"venderlos": ["to sell them",
"卖它们",
"vender"
],
"viajaron": ["they travelled",
"他们旅行了",
"viajar"
],
"vimos": ["we saw",
"我们看到了",
"ver"
],
"viniste": ["you came",
"你来了",
"venir"
],
"violeta": ["violet",
"紫色"
],
"visitaba": ["he/she used to visit",
"我/他常去看望",
"visitar"
],
"visitó": ["he/she visited",
"他/她拜访了",
"visitar"
],
"viví": ["I lived",
"我住过",
"vivir"
],
"vivido": ["lived",
"住过",
"vivir"
],
"vivió": ["he/she lived",
"他/她住过",
"vivir"
],
"volaban": ["they were flying",
"它们飞着",
"volar"
],
"volvían": ["they were going back",
"她们往回走",
"volver"
],
"vuelven": ["they return",
"它们回来",
"volver"
],
"abiertos": ["open",
"开着的，开放的",
"abierto"
],
"abrigo": ["coat",
"大衣"
],
"absolutamente": ["absolutely",
"绝对，完全"
],
"absurdas": ["absurd",
"荒唐的",
"absurdo"
],
"aceituna": ["olive",
"橄榄"
],
"acento": ["accent",
"口音"
],
"acequia": ["irrigation channel",
"灌溉水渠"
],
"actores": ["actors",
"演员（复数）",
"actor"
],
"actriz": ["actress",
"女演员"
],
"adelante": ["forward; go ahead",
"向前；请进"
],
"adonde": ["where (to)",
"（去）哪里"
],
"adulto": ["adult",
"成年人"
],
"ala": ["wing",
"翅膀"
],
"aldea": ["small village",
"小村庄"
],
"alfiler": ["pin",
"大头针"
],
"alivio": ["relief",
"松一口气"
],
"alrededor": ["around",
"周围"
],
"alternativa": ["alternative",
"别的办法"
],
"alternativo": ["alternative",
"另一种的"
],
"altos": ["tall, high",
"高的（复数）",
"alto"
],
"alumna": ["pupil (girl)",
"女学生",
"alumno"
],
"ambos": ["both",
"两个都"
],
"amistad": ["friendship",
"友谊"
],
"ampollas": ["blisters",
"水泡（复数）",
"ampolla"
],
"anciano": ["old man",
"老人"
],
"ándalus": ["(Al-)Andalus, Muslim Spain",
"安达卢斯（穆斯林统治时的西班牙）"
],
"anécdota": ["funny story",
"趣事"
],
"ángulo": ["angle",
"角度"
],
"ante": ["before, faced with",
"在……面前"
],
"anterior": ["previous",
"前一个"
],
"añicos": ["tiny pieces",
"碎片"
],
"apenas": ["hardly",
"几乎不；才"
],
"apóstol": ["apostle",
"使徒"
],
"apuro": ["awkward moment",
"尴尬，为难"
],
"aquellos": ["those (back then)",
"那些"
],
"arañas": ["spiders",
"蜘蛛（复数）",
"araña"
],
"arañazos": ["scratches",
"抓痕（复数）",
"arañazo"
],
"árbitro": ["referee",
"裁判"
],
"armstrong": ["Armstrong (name)",
"阿姆斯特朗（人名）"
],
"arquitectos": ["architects",
"建筑师（复数）",
"arquitecto"
],
"arreglo": ["repair, fix",
"补救，修理"
],
"artículo": ["article",
"冠词；文章"
],
"asiáticos": ["Asian",
"亚洲的（复数）",
"asiático"
],
"aspecto": ["appearance",
"外表"
],
"asunto": ["matter",
"事情"
],
"atascados": ["stuck",
"卡住的（复数）",
"atascado"
],
"atmósfera": ["atmosphere",
"大气层"
],
"atrás": ["back, behind",
"后面"
],
"aun": ["even",
"即使"
],
"avaricia": ["greed",
"贪心"
],
"ayuntamiento": ["town hall",
"市政府"
],
"azuladas": ["bluish",
"带蓝色的",
"azulado"
],
"bah": ["bah",
"哼，嗨"
],
"balance": ["review (of the year)",
"总结"
],
"balcón": ["balcony",
"阳台"
],
"balcones": ["balconies",
"阳台（复数）",
"balcón"
],
"beca": ["grant",
"奖学金"
],
"berenjenas": ["aubergines",
"茄子（复数）",
"berenjena"
],
"berlín": ["Berlin",
"柏林"
],
"bilbao": ["Bilbao",
"毕尔巴鄂"
],
"bolsillos": ["pockets",
"口袋（复数）",
"bolsillo"
],
"bombardeo": ["bombing",
"轰炸"
],
"bombones": ["chocolates",
"夹心巧克力（复数）",
"bombón"
],
"bostezos": ["yawns",
"哈欠（复数）",
"bostezo"
],
"botín": ["loot",
"战利品"
],
"bruno": ["Bruno (name)",
"Bruno（人名）"
],
"cabaña": ["hut",
"小屋"
],
"cabo": ["end (al fin y al cabo: after all)",
"尽头（al fin y al cabo：毕竟）"
],
"cachorros": ["cubs, puppies",
"幼崽（复数）",
"cachorro"
],
"cámaras": ["cameras",
"摄像头（复数）",
"cámara"
],
"campeón": ["champion",
"冠军"
],
"candado": ["padlock",
"挂锁"
],
"canela": ["cinnamon",
"肉桂"
],
"cántaro": ["pitcher",
"大水罐"
],
"capa": ["cape",
"披风"
],
"cárcel": ["prison",
"监狱"
],
"cartera": ["wallet",
"钱包"
],
"castaño": ["chestnut brown",
"棕色的"
],
"castigo": ["punishment",
"惩罚"
],
"castilla": ["Castile",
"卡斯蒂利亚"
],
"catástrofe": ["disaster",
"灾难"
],
"causas": ["causes",
"原因（复数）",
"causa"
],
"cautividad": ["captivity",
"圈养"
],
"cazador": ["hunter",
"猎人"
],
"céntimo": ["cent",
"分（钱）"
],
"céntimos": ["cents",
"分（钱，复数）",
"céntimo"
],
"ceño": ["frown, brow",
"眉头"
],
"cerezas": ["cherries",
"樱桃（复数）",
"cereza"
],
"chile": ["chilli",
"辣椒"
],
"chuzos": ["pikes (caer chuzos de punta: to pour with rain)",
"尖棍（caer chuzos de punta：下大雨）",
"chuzo"
],
"cibeles": ["Cibeles (square in Madrid)",
"西贝莱斯（马德里的广场）"
],
"cientos": ["hundreds",
"几百",
"ciento"
],
"cierta": ["true; certain",
"真的；某个（阴性）",
"cierto"
],
"cifra": ["digit",
"数字"
],
"cinta": ["tape",
"胶带"
],
"clara": ["clear",
"清楚的（阴性）",
"claro"
],
"clases": ["lessons",
"课（复数）",
"clase"
],
"clavado": ["spot on",
"正好，一点不差"
],
"clave": ["key (to something)",
"关键"
],
"club": ["club",
"俱乐部"
],
"colas": ["queues",
"队伍（复数）",
"cola"
],
"colegas": ["colleagues",
"同行，伙伴（复数）",
"colega"
],
"columpios": ["swings",
"秋千（复数）",
"columpio"
],
"combustible": ["fuel",
"燃料"
],
"comercio": ["trade",
"贸易"
],
"cómoda": ["comfortable",
"舒服的，方便的（阴性）",
"cómodo"
],
"compañero": ["classmate, team-mate",
"同学，队友"
],
"completa": ["complete",
"完全的（阴性）",
"completo"
],
"completo": ["complete (por completo: entirely)",
"完全的（por completo：完全）"
],
"compromiso": ["awkward position; commitment",
"为难的处境；承诺"
],
"consecuencias": ["consequences",
"后果（复数）",
"consecuencia"
],
"contentos": ["happy",
"高兴的（复数）",
"contento"
],
"conversación": ["conversation",
"谈话"
],
"córdoba": ["Cordoba",
"科尔多瓦"
],
"coreano": ["Korean",
"韩国的"
],
"corral": ["yard",
"院子"
],
"correcto": ["correct",
"正确的"
],
"cortina": ["curtain",
"帘子，幕布"
],
"cosecha": ["harvest",
"收成"
],
"coste": ["cost",
"费用"
],
"costumbres": ["habits, customs",
"习惯，习俗（复数）",
"costumbre"
],
"cotidiano": ["everyday",
"日常的"
],
"crack": ["star, ace",
"高手"
],
"creíble": ["believable",
"可信的"
],
"cría": ["breeding",
"繁育"
],
"cristianos": ["Christians",
"基督徒（复数）",
"cristiano"
],
"croquetas": ["croquettes",
"炸丸子（复数）",
"croqueta"
],
"cruz": ["cross; tails (coin)",
"十字；硬币反面"
],
"cual": ["which",
"哪个；正如"
],
"cualidades": ["qualities",
"品质（复数）",
"cualidad"
],
"cualquiera": ["anyone; any",
"任何人；任何一个"
],
"cuartas": ["quarter (three quarters)",
"四分之……",
"cuarto"
],
"cuartos": ["quarters; chimes before midnight",
"四分之一；午夜前的预备钟声",
"cuarto"
],
"cuestión": ["matter, question",
"问题；（几秒）工夫"
],
"cuidadores": ["keepers",
"饲养员（复数）",
"cuidador"
],
"cultivos": ["crops",
"作物（复数）",
"cultivo"
],
"cumplido": ["compliment",
"夸奖"
],
"curiosidad": ["curiosity",
"好奇心"
],
"décadas": ["decades",
"几十年（复数）",
"década"
],
"delito": ["crime",
"犯罪"
],
"demasiado": ["too, too much",
"太，太多"
],
"demasiados": ["too many",
"太多（复数）",
"demasiado"
],
"derecho": ["right",
"权利"
],
"derrota": ["defeat",
"失败"
],
"desastre": ["disaster; hopeless",
"灾难；笨手笨脚的人"
],
"desayunos": ["breakfasts",
"早餐（复数）",
"desayuno"
],
"despedida": ["farewell",
"告别"
],
"despertador": ["alarm clock",
"闹钟"
],
"despiste": ["slip, absent-mindedness",
"疏忽"
],
"diario": ["daily (a diario: every day)",
"每天的（a diario：天天）"
],
"dinosaurios": ["dinosaurs",
"恐龙（复数）",
"dinosaurio"
],
"diplomacia": ["diplomacy, tact",
"会说话，外交手段"
],
"directa": ["direct, straight",
"直接的（阴性）",
"directo"
],
"directamente": ["directly",
"直接地"
],
"disculpa": ["apology",
"道歉"
],
"disculpas": ["apologies",
"歉意（复数）",
"disculpa"
],
"discusiones": ["arguments",
"争论（复数）",
"discusión"
],
"disparado": ["shot out, very fast",
"飞快地冲出"
],
"disparo": ["shot",
"射门"
],
"distancia": ["distance",
"距离"
],
"distinto": ["different",
"不一样的"
],
"distraído": ["distracted",
"走神的"
],
"divertida": ["fun",
"好玩的（阴性）",
"divertido"
],
"dolor": ["pain",
"疼痛"
],
"don": ["Mr (polite, with first name)",
"先生（放在名字前）"
],
"dudas": ["doubts; you doubt",
"疑问；你怀疑",
"duda"
],
"duración": ["length (time)",
"持续时间"
],
"ecológico": ["eco-friendly",
"环保的"
],
"elegancia": ["elegance",
"优雅"
],
"embargo": ["(sin embargo) however",
"（sin embargo）然而"
],
"empatía": ["empathy",
"同理心"
],
"encargada": ["manager (woman)",
"女经理，负责人",
"encargado"
],
"enfados": ["fits of anger",
"生气（复数）",
"enfado"
],
"engaño": ["trick",
"骗局"
],
"enigma": ["riddle",
"谜"
],
"ensayos": ["rehearsals",
"排练（复数）",
"ensayo"
],
"envidiable": ["enviable",
"令人羡慕的"
],
"envío": ["parcel, delivery",
"寄件，包裹"
],
"érase": ["once upon a time (érase una vez)",
"从前（érase una vez）",
"ser"
],
"errores": ["mistakes",
"错误（复数）",
"error"
],
"esas": ["those",
"那些（阴性）",
"ese"
],
"escenario": ["stage",
"舞台"
],
"esguince": ["sprain",
"扭伤"
],
"especialidad": ["speciality",
"招牌菜，专长"
],
"esperanza": ["hope",
"希望"
],
"estrategia": ["strategy",
"策略"
],
"estreno": ["opening night",
"首演"
],
"estudiante": ["student",
"学生"
],
"etiqueta": ["label",
"标签"
],
"etiquetas": ["labels",
"标签（复数）",
"etiqueta"
],
"exacta": ["exact",
"准确的（阴性）",
"exacto"
],
"exagerada": ["exaggerated",
"夸张的（阴性）",
"exagerado"
],
"excepción": ["exception",
"例外"
],
"excusa": ["excuse",
"借口"
],
"excusas": ["excuses",
"借口（复数）",
"excusa"
],
"expresiones": ["expressions",
"说法（复数）",
"expresión"
],
"extraordinaria": ["extraordinary",
"了不起的（阴性）",
"extraordinario"
],
"extraterrestre": ["alien",
"外星人"
],
"fábrica": ["factory",
"工厂"
],
"fábricas": ["factories",
"工厂（复数）",
"fábrica"
],
"fallo": ["mistake, fault",
"过错"
],
"falsa": ["false",
"假的（阴性）",
"falso"
],
"falso": ["false",
"假的"
],
"familiar": ["relative; of the family",
"亲戚；家庭的"
],
"farmacéutico": ["pharmacist",
"药剂师"
],
"fe": ["faith",
"信仰"
],
"felices": ["happy",
"幸福的（复数）",
"feliz"
],
"felino": ["feline",
"猫科动物"
],
"fijas": ["you notice (te fijas)",
"你注意（te fijas）",
"fijar"
],
"fila": ["row",
"排"
],
"flamenco": ["flamenco",
"弗拉门戈舞"
],
"frascos": ["jars",
"小瓶，罐子（复数）",
"frasco"
],
"frente": ["(frente a) opposite",
"（frente a）对面"
],
"frisch": ["Frisch (name)",
"弗里施（人名）"
],
"ganaderos": ["livestock farmers",
"牧民（复数）",
"ganadero"
],
"gata": ["cat (female)",
"母猫",
"gato"
],
"generaciones": ["generations",
"几代人（复数）",
"generación"
],
"golpe": ["blow (de golpe: suddenly)",
"撞击（de golpe：突然）"
],
"grano": ["grain",
"粒"
],
"gratis": ["free (no cost)",
"免费"
],
"grito": ["shout",
"叫声；我喊"
],
"gritos": ["shouts",
"叫声（复数）",
"grito"
],
"guardia": ["guard",
"保安；警惕"
],
"guerreros": ["warriors",
"武士（复数）",
"guerrero"
],
"guio": ["he/she guided",
"他/她带路了",
"guiar"
],
"gusto": ["pleasure, taste",
"乐意，喜好"
],
"habitual": ["usual",
"常见的"
],
"hala": ["wow",
"哇"
],
"hambrientos": ["hungry",
"饥饿的（复数）",
"hambriento"
],
"hamilton": ["Hamilton (name)",
"汉密尔顿（人名）"
],
"hechos": ["facts, events; done",
"事实；做好的（复数）",
"hecho"
],
"heladero": ["ice cream seller",
"冰淇淋店员"
],
"hipótesis": ["hypothesis",
"假说"
],
"horarios": ["timetables",
"作息，时间表（复数）",
"horario"
],
"horno": ["oven",
"烤箱"
],
"huelga": ["strike",
"罢工"
],
"huelgas": ["strikes",
"罢工（复数）",
"huelga"
],
"huelva": ["Huelva (city)",
"韦尔瓦（城市）"
],
"hum": ["hm",
"嗯"
],
"humano": ["human",
"人类的"
],
"humanos": ["human",
"人类的（复数）",
"humano"
],
"ibéricos": ["Iberian",
"伊比利亚的（复数）",
"ibérico"
],
"igualito": ["just like",
"一模一样的"
],
"igualmente": ["anyway; likewise",
"还是，照样"
],
"imán": ["magnet",
"磁铁，冰箱贴"
],
"importancia": ["importance",
"重要性"
],
"imposible": ["impossible",
"不可能的"
],
"imprescindible": ["essential",
"必不可少的"
],
"impulsivo": ["impulsive",
"冲动的"
],
"incapaz": ["incapable",
"没办法做到的"
],
"incómodo": ["uncomfortable",
"不自在的"
],
"inconfundible": ["unmistakable",
"一听就认得的"
],
"inconvenientes": ["drawbacks",
"坏处（复数）",
"inconveniente"
],
"increíbles": ["incredible",
"棒极了的（复数）",
"increíble"
],
"individual": ["for one person",
"一人份的"
],
"ingeniera": ["engineer (woman)",
"女工程师",
"ingeniero"
],
"injustamente": ["unfairly",
"不公平地"
],
"inmediatamente": ["immediately",
"马上"
],
"inseparables": ["inseparable",
"形影不离的"
],
"insostenible": ["impossible to go on with",
"撑不下去的"
],
"instante": ["instant",
"一瞬间"
],
"instrucciones": ["instructions",
"说明（复数）",
"instrucción"
],
"intactas": ["intact",
"完好的",
"intacto"
],
"inteligentes": ["intelligent",
"聪明的（复数）",
"inteligente"
],
"intención": ["intention",
"用意"
],
"interior": ["inside",
"里面的"
],
"interpretación": ["interpretation",
"理解，解读"
],
"inventadas": ["made-up",
"编出来的",
"inventado"
],
"inventor": ["inventor",
"发明者"
],
"invisible": ["invisible",
"看不见的"
],
"invitación": ["invitation",
"邀请"
],
"ira": ["anger",
"愤怒"
],
"jarra": ["jug",
"罐子，壶"
],
"je": ["heh",
"呵"
],
"jubilado": ["pensioner",
"退休的人"
],
"judíos": ["Jews",
"犹太人（复数）",
"judío"
],
"juez": ["judge",
"法官"
],
"juguete": ["toy",
"玩具"
],
"julián": ["Julián (name)",
"胡利安（人名）"
],
"justificante": ["written note, proof",
"证明，请假条"
],
"karl": ["Karl (name)",
"卡尔（人名）"
],
"ladridos": ["barking",
"狗叫声（复数）",
"ladrido"
],
"lástima": ["pity",
"可惜"
],
"lectores": ["readers",
"读者（复数）",
"lector"
],
"lectura": ["reading",
"阅读"
],
"lena": ["Lena (name)",
"Lena（人名）"
],
"leo": ["I read; Leo (name)",
"我读；Leo（人名）",
"leer"
],
"lesión": ["injury",
"伤"
],
"letra": ["letter",
"字母"
],
"leyenda": ["legend",
"传说"
],
"libertad": ["freedom (en libertad: in the wild)",
"自由（en libertad：野外）"
],
"limpia": ["clean",
"干净的（阴性）",
"limpio"
],
"limpieza": ["cleaning",
"清洁"
],
"locos": ["crazy",
"疯的（复数）",
"loco"
],
"londres": ["London",
"伦敦"
],
"lujo": ["luxury",
"奢侈品"
],
"lunar": ["lunar",
"月球的"
],
"maathai": ["Maathai (name)",
"马塔伊（人名）"
],
"maceta": ["flowerpot",
"花盆"
],
"maleducado": ["rude",
"没礼貌的"
],
"manualidades": ["crafts",
"手工（复数）",
"manualidad"
],
"mapas": ["maps",
"地图（复数）",
"mapa"
],
"maquetas": ["models",
"模型（复数）",
"maqueta"
],
"máquinas": ["machines",
"机器（复数）",
"máquina"
],
"marcos": ["Marcos (name)",
"Marcos（人名）"
],
"margaret": ["Margaret (name)",
"玛格丽特（人名）"
],
"margen": ["margin",
"余量"
],
"mariposas": ["butterflies",
"蝴蝶（复数）",
"mariposa"
],
"marte": ["Mars",
"火星"
],
"máscaras": ["masks",
"面具（复数）",
"máscara"
],
"matemáticos": ["mathematicians",
"数学家（复数）",
"matemático"
],
"mayas": ["Maya",
"玛雅人（复数）",
"maya"
],
"medicamentos": ["medicines",
"药（复数）",
"medicamento"
],
"medicinas": ["medicines",
"药（复数）",
"medicina"
],
"medida": ["(a medida que) as",
"（a medida que）随着"
],
"medievales": ["medieval",
"中世纪的（复数）",
"medieval"
],
"mediodía": ["midday",
"中午"
],
"mendigo": ["beggar",
"乞丐"
],
"menores": ["younger, under",
"年纪小的（复数）",
"menor"
],
"mercadillo": ["street market",
"跳蚤市场"
],
"metros": ["metres",
"米（复数）",
"metro"
],
"mexicana": ["Mexican",
"墨西哥的（阴性）",
"mexicano"
],
"milagro": ["miracle",
"奇迹"
],
"millón": ["million",
"百万"
],
"mínimos": ["minimum",
"最低限度的（复数）",
"mínimo"
],
"mirada": ["look, gaze",
"目光"
],
"modesta": ["modest",
"不高的，谦虚的（阴性）",
"modesto"
],
"modo": ["way",
"方式"
],
"módulo": ["module",
"舱"
],
"moléculas": ["molecules",
"分子（复数）",
"molécula"
],
"moneda": ["coin",
"硬币"
],
"monedas": ["coins",
"硬币（复数）",
"moneda"
],
"mordida": ["bitten",
"被咬过的（阴性）",
"morder"
],
"morro": ["cheek, nerve",
"厚脸皮"
],
"muerte": ["death",
"死亡（de muerte：好得不得了）"
],
"mural": ["mural",
"壁画"
],
"necesarias": ["necessary",
"必要的",
"necesario"
],
"neil": ["Neil (name)",
"尼尔（人名）"
],
"nico": ["Nico (name)",
"Nico（人名）"
],
"ninguno": ["none, neither",
"一个也没有"
],
"nobles": ["nobles",
"贵族（复数）",
"noble"
],
"nocturno": ["night",
"夜间的"
],
"norma": ["rule",
"规定"
],
"noticia": ["news",
"新闻"
],
"nuestro": ["our",
"我们的"
],
"nuestros": ["our",
"我们的（复数）",
"nuestro"
],
"nyame": ["Nyame (the sky god)",
"尼亚美（天神）"
],
"occidental": ["western",
"西部的"
],
"oficina": ["office",
"办公室，网点"
],
"oídos": ["ears",
"耳朵（复数）",
"oído"
],
"ojo": ["eye (no pegar ojo: not sleep a wink)",
"眼睛（no pegar ojo：没合眼）"
],
"oliva": ["olive",
"橄榄"
],
"olmo": ["elm",
"榆树"
],
"onda": ["wave",
"波"
],
"opción": ["option",
"选择"
],
"ordenadores": ["computers",
"电脑（复数）",
"ordenador"
],
"órdenes": ["orders",
"命令（复数）",
"orden"
],
"orgullosos": ["proud",
"自豪的（复数）",
"orgulloso"
],
"paciencia": ["patience",
"耐心"
],
"paciente": ["patient",
"有耐心的"
],
"página": ["page",
"页"
],
"paisaje": ["landscape",
"风景"
],
"palangana": ["basin",
"盆"
],
"panal": ["honeycomb",
"蜂巢"
],
"pánico": ["panic",
"恐慌"
],
"papelería": ["stationery shop",
"文具店"
],
"papelito": ["little piece of paper",
"小纸片"
],
"paquetes": ["parcels",
"包裹，礼包（复数）",
"paquete"
],
"patas": ["legs, paws",
"爪子，脚（复数）",
"pata"
],
"pato": ["duck",
"鸭子"
],
"pedacito": ["little piece",
"一小块"
],
"pegatinas": ["stickers",
"贴纸（复数）",
"pegatina"
],
"peladas": ["peeled",
"剥好皮的",
"pelar"
],
"peleas": ["fights",
"吵架（复数）",
"pelea"
],
"peligroso": ["dangerous",
"危险的"
],
"penalti": ["penalty",
"点球"
],
"peor": ["worse, worst",
"更糟，最糟"
],
"pérdida": ["loss (no tiene pérdida: you can't miss it)",
"丢失（no tiene pérdida：不会走错）"
],
"perfectamente": ["perfectly",
"完全，完美地"
],
"permiso": ["permission",
"许可"
],
"personal": ["staff",
"工作人员"
],
"pesar": ["(a pesar de) in spite of",
"（a pesar de）尽管"
],
"pesticidas": ["pesticides",
"农药（复数）",
"pesticida"
],
"petición": ["request",
"请求"
],
"picotazo": ["sting",
"蜇一下"
],
"pisotón": ["a stamp on the foot",
"踩一脚"
],
"pistacho": ["pistachio",
"开心果"
],
"pizarra": ["blackboard",
"黑板"
],
"pizca": ["a tiny bit",
"一点点"
],
"placer": ["pleasure",
"荣幸，高兴"
],
"planes": ["plans",
"计划（复数）",
"plan"
],
"planeta": ["planet",
"行星，地球"
],
"plantaciones": ["plantations",
"种植园（复数）",
"plantación"
],
"pobres": ["poor",
"可怜的，贫穷的（复数）",
"pobre"
],
"polen": ["pollen",
"花粉"
],
"poquito": ["a little bit",
"一点点"
],
"porras": ["thick churros",
"粗油条（复数）",
"porra"
],
"posición": ["position",
"位置"
],
"potente": ["powerful",
"强大的"
],
"precaución": ["caution",
"小心"
],
"precio": ["price",
"价格"
],
"preferida": ["favourite",
"最喜欢的（阴性）",
"preferido"
],
"previsible": ["predictable",
"能预料的"
],
"primeros": ["first",
"第一批（复数）",
"primero"
],
"principal": ["main",
"主要的"
],
"principios": ["beginning (a principios de)",
"初期（a principios de）",
"principio"
],
"probablemente": ["probably",
"大概"
],
"productos": ["products",
"产品（复数）",
"producto"
],
"programa": ["programme, software",
"计划，程序"
],
"propia": ["own",
"自己的（阴性）",
"propio"
],
"propuesta": ["suggestion",
"提议"
],
"prospecto": ["leaflet (with medicine)",
"药品说明书"
],
"proyecto": ["project",
"项目"
],
"pruebas": ["proof; tests",
"证据；考验（复数）",
"prueba"
],
"puestas": ["sunsets (puestas de sol)",
"（puestas de sol）日落",
"puesta"
],
"pura": ["pure",
"纯粹的（阴性）",
"puro"
],
"quejas": ["complaints",
"意见，抱怨（复数）",
"queja"
],
"querida": ["dear",
"亲爱的（阴性）",
"querido"
],
"quienes": ["those who",
"……的人们",
"quien"
],
"quizá": ["perhaps",
"也许"
],
"radiografía": ["X-ray",
"X 光片"
],
"raros": ["strange",
"奇怪的（复数）",
"raro"
],
"rayos": ["lightning; rays",
"闪电；光线（复数）",
"rayo"
],
"real": ["real",
"真的"
],
"reales": ["real",
"真的（复数）",
"real"
],
"receta": ["recipe",
"食谱，做法"
],
"recibo": ["receipt",
"单据"
],
"reciente": ["recent",
"最近的"
],
"recorrido": ["route, journey",
"路程"
],
"recta": ["straight",
"直的（阴性）",
"recto"
],
"recuerdos": ["memories",
"回忆（复数）",
"recuerdo"
],
"recurso": ["resort, resource",
"办法"
],
"redonda": ["round",
"圆的（阴性）",
"redondo"
],
"reembolso": ["(contra reembolso) cash on delivery",
"（contra reembolso）货到付款"
],
"refrán": ["saying",
"俗语"
],
"reino": ["kingdom",
"王国"
],
"relojes": ["clocks",
"钟表（复数）",
"reloj"
],
"remedio": ["remedy (no tener más remedio: have no choice)",
"办法（no tener más remedio：只好）"
],
"remitente": ["sender",
"寄件人"
],
"rencor": ["grudge",
"怨恨"
],
"repartidor": ["delivery person",
"快递员，外卖员"
],
"repugnante": ["disgusting",
"恶心的"
],
"respecto": ["(respecto a) with regard to",
"（respecto a）相对于"
],
"respiración": ["breath",
"呼吸"
],
"responsabilidad": ["responsibility",
"责任"
],
"responsabilidades": ["responsibilities",
"责任（复数）",
"responsabilidad"
],
"responsable": ["responsible",
"负责的"
],
"respuesta": ["answer",
"回答"
],
"resuelto": ["solved",
"解决了的",
"resolver"
],
"reto": ["challenge",
"挑战"
],
"riego": ["irrigation",
"灌溉"
],
"rival": ["opponent",
"对手"
],
"rivales": ["opponents",
"对手（复数）",
"rival"
],
"robo": ["robbery",
"抢劫，太坑人"
],
"rollo": ["bore; roll",
"无聊的东西；卷"
],
"rumor": ["rumour",
"谣言"
],
"rural": ["country",
"乡下的"
],
"rutina": ["routine",
"日常作息"
],
"sabiendas": ["(a sabiendas de) knowing",
"（a sabiendas de）明知"
],
"santo": ["saint",
"圣人"
],
"satisfecho": ["satisfied",
"满意的"
],
"seguimiento": ["tracking",
"追踪"
],
"seguramente": ["probably, surely",
"大概，肯定"
],
"seiscientos": ["six hundred",
"六百"
],
"sentido": ["sense; direction",
"意义；方向"
],
"seres": ["beings (seres humanos)",
"（seres humanos）人类",
"ser"
],
"servicio": ["service",
"服务，班次"
],
"servicios": ["services",
"服务（复数）",
"servicio"
],
"sesenta": ["sixty",
"六十"
],
"silvestres": ["wild",
"野生的（复数）",
"silvestre"
],
"simplemente": ["simply",
"只是"
],
"siquiera": ["(ni siquiera) not even",
"（ni siquiera）连……都不"
],
"sistema": ["system",
"系统"
],
"situación": ["situation",
"情况"
],
"solas": ["alone (a solas)",
"单独（a solas）",
"solo"
],
"sorprendente": ["surprising",
"惊人的"
],
"sosa": ["bland",
"没味道的（阴性）",
"soso"
],
"sospechas": ["suspicions; you suspect",
"嫌疑；你怀疑",
"sospecha"
],
"sucesivamente": ["(y así sucesivamente) and so on",
"（y así sucesivamente）以此类推"
],
"suertes": ["(a suertes) by drawing lots",
"（a suertes）抽签",
"suerte"
],
"suficiente": ["enough",
"足够的"
],
"sufrimiento": ["suffering",
"苦难"
],
"suyas": ["his, hers",
"他/她的（复数）",
"suyo"
],
"suyo": ["his, hers",
"他/她的"
],
"tabletas": ["bars; tablets",
"（巧克力）块；平板（复数）",
"tableta"
],
"tantas": ["so many",
"这么多",
"tanto"
],
"técnicas": ["techniques",
"技术（复数）",
"técnica"
],
"televisor": ["television set",
"电视机"
],
"telón": ["curtain (theatre)",
"大幕"
],
"temporada": ["season",
"季节"
],
"tercera": ["third",
"第三（阴性）",
"tercero"
],
"termómetro": ["thermometer",
"体温计"
],
"territorio": ["territory",
"领地"
],
"tiempos": ["times",
"时代，日子（复数）",
"tiempo"
],
"tiendas": ["shops",
"商店（复数）",
"tienda"
],
"timo": ["rip-off",
"骗局，坑人"
],
"tonta": ["silly",
"傻的（阴性）",
"tonto"
],
"tontería": ["nonsense",
"傻事"
],
"tormenta": ["storm",
"暴风雨"
],
"torneo": ["tournament",
"锦标赛，比赛"
],
"traducción": ["translation",
"翻译"
],
"trampolín": ["diving board",
"跳板"
],
"tranquilos": ["calm",
"放心的，安静的（复数）",
"tranquilo"
],
"transporte": ["transport",
"交通工具"
],
"tranvía": ["tram",
"有轨电车"
],
"trastos": ["junk",
"破烂（复数）",
"trasto"
],
"trenes": ["trains",
"火车（复数）",
"tren"
],
"trigo": ["wheat",
"麦子"
],
"trocito": ["little piece",
"一小块"
],
"tronco": ["log",
"木头，树干"
],
"troncos": ["trunks, logs",
"树干（复数）",
"tronco"
],
"tumba": ["tomb",
"坟墓"
],
"turno": ["turn",
"轮到的次序"
],
"turnos": ["turns",
"轮流（复数）",
"turno"
],
"valientes": ["brave",
"勇敢的（复数）",
"valiente"
],
"vampiro": ["vampire",
"吸血鬼"
],
"vecina": ["neighbour (woman)",
"女邻居",
"vecino"
],
"velas": ["candles",
"蜡烛（复数）",
"vela"
],
"velocidades": ["speeds",
"速度（复数）",
"velocidad"
],
"venda": ["bandage",
"绷带"
],
"vendedor": ["salesperson",
"店员，卖家"
],
"ventaja": ["advantage; head start",
"好处；领先"
],
"ventajas": ["advantages",
"好处（复数）",
"ventaja"
],
"verdadera": ["true",
"真正的（阴性）",
"verdadero"
],
"vergüenza": ["embarrassment",
"害羞，羞愧"
],
"versión": ["version",
"版本"
],
"vertedero": ["rubbish dump",
"垃圾场"
],
"vídeo": ["video",
"视频"
],
"viejo": ["old",
"老的，旧的"
],
"vistas": ["view",
"景观（复数）",
"vista"
],
"von": ["von (part of a German name)",
"冯（德国人名的一部分）"
],
"vueltas": ["turns (darle vueltas: think over)",
"圈（darle vueltas：反复想）",
"vuelta"
],
"vuestra": ["your (all)",
"你们的（阴性）",
"vuestro"
],
"vuestro": ["your (all)",
"你们的"
],
"vulnerables": ["vulnerable",
"易危的，脆弱的（复数）",
"vulnerable"
],
"zona": ["area",
"地区"
],
"zumbido": ["buzzing",
"嗡嗡声"
],
"amenazado": ["endangered, threatened",
"受威胁的"
],
"atrevo": ["I dare",
"我敢",
"atrever"
],
"basada": ["based",
"根据……的（阴性）",
"basado"
],
"convencida": ["convinced",
"确信的（阴性）",
"convencido"
],
"cortada": ["closed off, cut",
"封住的，切开的（阴性）",
"cortado"
],
"reciclado": ["recycled",
"再生的"
],
"volcada": ["overturned",
"打翻的（阴性）",
"volcado"
],
"abarataron": ["to make cheaper (they, past)",
"使便宜（过去时，一次性，他们）",
"abaratar"
],
"abonó": ["to pay (he/she, past)",
"付（钱）（过去时，一次性，他/她/您）",
"abonar"
],
"abra": ["to open (I/he/she, subjunctive)",
"打开（虚拟式，我／他/她/您）",
"abrir"
],
"abrazarme": ["to hug",
"拥抱（后面连着 me）",
"abrazar"
],
"abrocho": ["to button up (I)",
"扣（扣子）（现在时，我）",
"abrochar"
],
"aburrirte": ["to bore; to get bored",
"使无聊；觉得无聊（后面连着 te）",
"aburrir"
],
"acababa": ["to finish (I/he/she, past, ongoing)",
"结束；做完（过去时，持续或习惯，我／他/她/您）",
"acabar"
],
"acabado": ["to finish (past participle)",
"结束；做完（分词，已经）",
"acabar"
],
"acabamos": ["to finish (we; we, past)",
"结束；做完（现在时，我们；过去时，一次性，我们）",
"acabar"
],
"acabara": ["to finish (I/he/she, past subjunctive)",
"结束；做完（虚拟式过去时，我／他/她/您）",
"acabar"
],
"acabéis": ["to finish (you all, subjunctive)",
"结束；做完（虚拟式，你们）",
"acabar"
],
"acabemos": ["to finish (we, subjunctive)",
"结束；做完（虚拟式，我们）",
"acabar"
],
"acabó": ["to finish (he/she, past)",
"结束；做完（过去时，一次性，他/她/您）",
"acabar"
],
"aceptar": ["to accept",
"接受（原形）",
"aceptar"
],
"aceptarlo": ["to accept",
"接受（后面连着 lo）",
"aceptar"
],
"aceptas": ["to accept (you)",
"接受（现在时，你）",
"aceptar"
],
"acepto": ["to accept (I)",
"接受（现在时，我）",
"aceptar"
],
"acerqué": ["to bring near; to come closer (I, past)",
"靠近（过去时，一次性，我）",
"acercar"
],
"acompañaran": ["to go with (they, past subjunctive)",
"陪伴（虚拟式过去时，他们）",
"acompañar"
],
"acompaño": ["to go with (I)",
"陪伴（现在时，我）",
"acompañar"
],
"aconseja": ["to advise (he/she)",
"建议（现在时，他/她/您）",
"aconsejar"
],
"acordarse": ["to agree; to remember (acordarse)",
"约定；记得（acordarse）（后面连着 se）",
"acordar"
],
"acordé": ["to agree; to remember (acordarse) (I, past)",
"约定；记得（acordarse）（过去时，一次性，我）",
"acordar"
],
"acostumbrarse": ["to get used to",
"使习惯；习惯（后面连着 se）",
"acostumbrar"
],
"actúa": ["to act (he/she)",
"表演；行动（现在时，他/她/您）",
"actuar"
],
"acusado": ["to accuse (past participle)",
"指责；指控（分词，已经）",
"acusar"
],
"acusamos": ["to accuse (we; we, past)",
"指责；指控（现在时，我们；过去时，一次性，我们）",
"acusar"
],
"acusar": ["to accuse",
"指责；指控（原形）",
"acusar"
],
"acusarlo": ["to accuse",
"指责；指控（后面连着 lo）",
"acusar"
],
"adaptando": ["to adapt (-ing form)",
"适应（进行式，正在）",
"adaptar"
],
"adelantados": ["to move forward (past participle)",
"提前；拨快（分词，已经）",
"adelantar"
],
"adelantaron": ["to move forward (they, past)",
"提前；拨快（过去时，一次性，他们）",
"adelantar"
],
"adoptar": ["to adopt",
"领养（原形）",
"adoptar"
],
"adoptemos": ["to adopt (we, subjunctive)",
"领养（虚拟式，我们）",
"adoptar"
],
"adormeciera": ["to make sleepy (I/he/she, past subjunctive)",
"使昏昏欲睡（虚拟式过去时，我／他/她/您）",
"adormecer"
],
"advierto": ["to warn (I)",
"警告；提醒（现在时，我）",
"advertir"
],
"advirtieron": ["to warn (they, past)",
"警告；提醒（过去时，一次性，他们）",
"advertir"
],
"advirtió": ["to warn (he/she, past)",
"警告；提醒（过去时，一次性，他/她/您）",
"advertir"
],
"afrontas": ["to face (you)",
"面对（现在时，你）",
"afrontar"
],
"agarró": ["to grab (he/she, past)",
"抓住（过去时，一次性，他/她/您）",
"agarrar"
],
"agradece": ["to thank; to appreciate (he/she)",
"感谢（现在时，他/她/您）",
"agradecer"
],
"agradecería": ["to thank; to appreciate (I/he/she, would)",
"感谢（条件式，我／他/她/您）",
"agradecer"
],
"aguantas": ["to put up with; to last (you)",
"忍受；坚持（现在时，你）",
"aguantar"
],
"alegrarse": ["to make happy",
"使高兴（后面连着 se）",
"alegrar"
],
"alejaban": ["to move away (they, past, ongoing)",
"远离（过去时，持续或习惯，他们）",
"alejar"
],
"alimenta": ["to feed (he/she)",
"喂养；提供食物（现在时，他/她/您）",
"alimentar"
],
"alzar": ["to raise",
"抬高（原形）",
"alzar"
],
"amontonar": ["to pile up",
"堆起来（原形）",
"amontonar"
],
"analizado": ["to analyse (past participle)",
"分析（分词，已经）",
"analizar"
],
"andaba": ["to walk (I/he/she, past, ongoing)",
"走路（过去时，持续或习惯，我／他/她/您）",
"andar"
],
"animáis": ["to encourage; to feel like (you all)",
"鼓励；愿意试试（现在时，你们）",
"animar"
],
"animas": ["to encourage; to feel like (you)",
"鼓励；愿意试试（现在时，你）",
"animar"
],
"anunció": ["to announce (he/she, past)",
"宣布（过去时，一次性，他/她/您）",
"anunciar"
],
"añadirle": ["to add",
"加上（后面连着 le）",
"añadir"
],
"apagado": ["to turn off (past participle)",
"关掉；熄灭（分词，已经）",
"apagar"
],
"apartar": ["to set aside",
"挪开；留出（原形）",
"apartar"
],
"aprenden": ["to learn (they)",
"学习（现在时，他们）",
"aprender"
],
"aprendió": ["to learn (he/she, past)",
"学习（过去时，一次性，他/她/您）",
"aprender"
],
"aprendiste": ["to learn (you, past)",
"学习（过去时，一次性，你）",
"aprender"
],
"aprovechando": ["to make the most of (-ing form)",
"利用（进行式，正在）",
"aprovechar"
],
"aprovecharla": ["to make the most of",
"利用（后面连着 la）",
"aprovechar"
],
"apuesto": ["to bet (I)",
"打赌（现在时，我）",
"apostar"
],
"apuntarías": ["to write down; to sign up (you, would)",
"记下；报名（条件式，你）",
"apuntar"
],
"apuntarte": ["to write down; to sign up",
"记下；报名（后面连着 te）",
"apuntar"
],
"apúnteme": ["to write down; to sign up (he/she, command)",
"记下；报名（命令式，他/她/您，后面连着 me）",
"apuntar"
],
"arañó": ["to scratch (he/she, past)",
"抓；挠（过去时，一次性，他/她/您）",
"arañar"
],
"argumenta": ["to argue (he/she)",
"论证（现在时，他/她/您）",
"argumentar"
],
"arrepentir": ["to regret",
"后悔（原形）",
"arrepentir"
],
"arrepentirás": ["to regret (you, will)",
"后悔（将来时，你）",
"arrepentir"
],
"arrepentiré": ["to regret (I, will)",
"后悔（将来时，我）",
"arrepentir"
],
"arrepientes": ["to regret (you)",
"后悔（现在时，你）",
"arrepentir"
],
"arriesgarse": ["to risk",
"冒险（后面连着 se）",
"arriesgar"
],
"asar": ["to roast",
"烤（原形）",
"asar"
],
"asegura": ["to assure; to make sure (he/she)",
"保证；确认（现在时，他/她/您）",
"asegurar"
],
"asegúrese": ["to assure; to make sure (he/she, command)",
"保证；确认（命令式，他/她/您，后面连着 se）",
"asegurar"
],
"asomaba": ["to look out; to show (I/he/she, past, ongoing)",
"探出（过去时，持续或习惯，我／他/她/您）",
"asomar"
],
"asustó": ["to frighten (he/she, past)",
"吓唬（过去时，一次性，他/她/您）",
"asustar"
],
"atacado": ["to attack (past participle)",
"攻击（分词，已经）",
"atacar"
],
"atenderlo": ["to attend to",
"接待；照料（后面连着 lo）",
"atender"
],
"atenerte": ["to abide by",
"遵照（后面连着 te）",
"atener"
],
"aterrizaron": ["to land (they, past)",
"着陆（过去时，一次性，他们）",
"aterrizar"
],
"atravesaban": ["to cross (they, past, ongoing)",
"穿过（过去时，持续或习惯，他们）",
"atravesar"
],
"atropelló": ["to run over (he/she, past)",
"（车）撞倒（过去时，一次性，他/她/您）",
"atropellar"
],
"avise": ["to let know; to warn (I/he/she, subjunctive)",
"通知；提醒（虚拟式，我／他/她/您）",
"avisar"
],
"ayudaba": ["to help (I/he/she, past, ongoing)",
"帮助（过去时，持续或习惯，我／他/她/您）",
"ayudar"
],
"ayudando": ["to help (-ing form)",
"帮助（进行式，正在）",
"ayudar"
],
"ayudaría": ["to help (I/he/she, would)",
"帮助（条件式，我／他/她/您）",
"ayudar"
],
"ayudarían": ["to help (they, would)",
"帮助（条件式，他们）",
"ayudar"
],
"ayudarla": ["to help",
"帮助（后面连着 la）",
"ayudar"
],
"baja": ["to go down; to lower (he/she)",
"下来；降低（现在时，他/她/您）",
"bajar"
],
"bajemos": ["to go down; to lower (we, subjunctive)",
"下来；降低（虚拟式，我们）",
"bajar"
],
"barría": ["to sweep (I/he/she, past, ongoing)",
"扫地（过去时，持续或习惯，我／他/她/您）",
"barrer"
],
"bastaría": ["to be enough (I/he/she, would)",
"足够（条件式，我／他/她/您）",
"bastar"
],
"bastó": ["to be enough (he/she, past)",
"足够（过去时，一次性，他/她/您）",
"bastar"
],
"borrar": ["to delete; to rub out",
"删除；擦掉（原形）",
"borrar"
],
"bosteces": ["to yawn (you, subjunctive)",
"打哈欠（虚拟式，你）",
"bostezar"
],
"bostezado": ["to yawn (past participle)",
"打哈欠（分词，已经）",
"bostezar"
],
"brotaban": ["to sprout (they, past, ongoing)",
"发芽（过去时，持续或习惯，他们）",
"brotar"
],
"burlaron": ["to make fun of (they, past)",
"嘲笑（过去时，一次性，他们）",
"burlar"
],
"burló": ["to make fun of (he/she, past)",
"嘲笑（过去时，一次性，他/她/您）",
"burlar"
],
"buscaban": ["to look for (they, past, ongoing)",
"寻找（过去时，持续或习惯，他们）",
"buscar"
],
"búscalo": ["to look for (you, command)",
"寻找（命令式，你，后面连着 lo）",
"buscar"
],
"caen": ["to fall (they)",
"掉；摔倒（现在时，他们）",
"caer"
],
"caían": ["to fall (they, past, ongoing)",
"掉；摔倒（过去时，持续或习惯，他们）",
"caer"
],
"caías": ["to fall (you, past, ongoing)",
"掉；摔倒（过去时，持续或习惯，你）",
"caer"
],
"caigan": ["to fall (they, subjunctive)",
"掉；摔倒（虚拟式，他们）",
"caer"
],
"calcula": ["to work out (he/she)",
"计算（现在时，他/她/您）",
"calcular"
],
"calculando": ["to work out (-ing form)",
"计算（进行式，正在）",
"calcular"
],
"calcular": ["to work out",
"计算（原形）",
"calcular"
],
"callado": ["to be quiet (past participle)",
"不说话（分词，已经）",
"callar"
],
"calmarse": ["to calm down",
"使平静（后面连着 se）",
"calmar"
],
"cambiaran": ["to change (they, past subjunctive)",
"改变；交换（虚拟式过去时，他们）",
"cambiar"
],
"cambiarte": ["to change",
"改变；交换（后面连着 te）",
"cambiar"
],
"cambie": ["to change (I/he/she, subjunctive)",
"改变；交换（虚拟式，我／他/她/您）",
"cambiar"
],
"cantan": ["to sing (they)",
"唱歌（现在时，他们）",
"cantar"
],
"cargado": ["to load; to charge (past participle)",
"装载；充电（分词，已经）",
"cargar"
],
"cargando": ["to load; to charge (-ing form)",
"装载；充电（进行式，正在）",
"cargar"
],
"cayéndome": ["to fall (-ing form)",
"掉；摔倒（进行式，正在，后面连着 me）",
"caer"
],
"cazaba": ["to hunt (I/he/she, past, ongoing)",
"捕猎（过去时，持续或习惯，我／他/她/您）",
"cazar"
],
"cedido": ["to give up (a place) (past participle)",
"让出（分词，已经）",
"ceder"
],
"cenaremos": ["to have dinner (we, will)",
"吃晚饭（将来时，我们）",
"cenar"
],
"cene": ["to have dinner (I/he/she, subjunctive)",
"吃晚饭（虚拟式，我／他/她/您）",
"cenar"
],
"cerré": ["to close (I, past)",
"关上（过去时，一次性，我）",
"cerrar"
],
"chilló": ["to shriek (he/she, past)",
"尖叫（过去时，一次性，他/她/您）",
"chillar"
],
"chocando": ["to crash; to surprise (-ing form)",
"碰撞；使惊讶（进行式，正在）",
"chocar"
],
"chupándose": ["to lick; to suck (-ing form)",
"舔；吮（进行式，正在，后面连着 se）",
"chupar"
],
"cierra": ["to close (he/she)",
"关上（现在时，他/她/您）",
"cerrar"
],
"cobraban": ["to charge; to be paid (they, past, ongoing)",
"收钱；领钱（过去时，持续或习惯，他们）",
"cobrar"
],
"cocine": ["to cook (I/he/she, subjunctive)",
"做饭（虚拟式，我／他/她/您）",
"cocinar"
],
"coinciden": ["to coincide (they)",
"同时发生；一致（现在时，他们）",
"coincidir"
],
"colabora": ["to work together (he/she)",
"合作（现在时，他/她/您）",
"colaborar"
],
"colado": ["to slip in; to jump the queue (past participle)",
"溜进；插队（分词，已经）",
"colar"
],
"colarse": ["to slip in; to jump the queue",
"溜进；插队（后面连着 se）",
"colar"
],
"colé": ["to slip in; to jump the queue (I, past)",
"溜进；插队（过去时，一次性，我）",
"colar"
],
"colocando": ["to place (-ing form)",
"放置（进行式，正在）",
"colocar"
],
"comas": ["to eat (you, subjunctive)",
"吃（虚拟式，你）",
"comer"
],
"comparta": ["to share (I/he/she, subjunctive)",
"分享（虚拟式，我／他/她/您）",
"compartir"
],
"comparten": ["to share (they)",
"分享（现在时，他们）",
"compartir"
],
"compartieron": ["to share (they, past)",
"分享（过去时，一次性，他们）",
"compartir"
],
"compartimos": ["to share (we; we, past)",
"分享（现在时，我们；过去时，一次性，我们）",
"compartir"
],
"compartirla": ["to share",
"分享（后面连着 la）",
"compartir"
],
"compartirlo": ["to share",
"分享（后面连着 lo）",
"compartir"
],
"compensa": ["to be worth it (he/she)",
"值得；补偿（现在时，他/她/您）",
"compensar"
],
"competido": ["to compete (past participle)",
"竞争；比赛（分词，已经）",
"competir"
],
"comporta": ["to behave (he/she)",
"表现（现在时，他/她/您）",
"comportar"
],
"comprarlo": ["to buy",
"买（后面连着 lo）",
"comprar"
],
"comprendo": ["to understand (I)",
"理解（现在时，我）",
"comprender"
],
"comprometieron": ["to commit (they, past)",
"承诺（过去时，一次性，他们）",
"comprometer"
],
"concentre": ["to concentrate (I/he/she, subjunctive)",
"集中注意力（虚拟式，我／他/她/您）",
"concentrar"
],
"conduce": ["to drive; to lead (he/she)",
"开车；引导（现在时，他/她/您）",
"conducir"
],
"confesé": ["to confess (I, past)",
"承认（过去时，一次性，我）",
"confesar"
],
"confías": ["to trust (you)",
"信任（现在时，你）",
"confiar"
],
"confieso": ["to confess (I)",
"承认（现在时，我）",
"confesar"
],
"confirma": ["to confirm (he/she)",
"确认（现在时，他/她/您）",
"confirmar"
],
"conformamos": ["to be happy with (we; we, past)",
"满足于（现在时，我们；过去时，一次性，我们）",
"conformar"
],
"confunden": ["to confuse (they)",
"弄混（现在时，他们）",
"confundir"
],
"conocí": ["to know; to meet (I, past)",
"认识（过去时，一次性，我）",
"conocer"
],
"conocieron": ["to know; to meet (they, past)",
"认识（过去时，一次性，他们）",
"conocer"
],
"conocimos": ["to know; to meet (we, past)",
"认识（过去时，一次性，我们）",
"conocer"
],
"conseguiste": ["to get; to manage (you, past)",
"得到；做到（过去时，一次性，你）",
"conseguir"
],
"conserva": ["to keep (he/she)",
"保存（现在时，他/她/您）",
"conservar"
],
"consiguen": ["to get; to manage (they)",
"得到；做到（现在时，他们）",
"conseguir"
],
"consta": ["to be on record (he/she)",
"确知；有记录（现在时，他/她/您）",
"constar"
],
"consulte": ["to consult (I/he/she, subjunctive)",
"咨询（虚拟式，我／他/她/您）",
"consultar"
],
"contadas": ["to tell; to count (past participle)",
"讲述；数（分词，已经）",
"contar"
],
"contando": ["to tell; to count (-ing form)",
"讲述；数（进行式，正在）",
"contar"
],
"contara": ["to tell; to count (I/he/she, past subjunctive)",
"讲述；数（虚拟式过去时，我／他/她/您）",
"contar"
],
"conteniendo": ["to hold back (-ing form)",
"忍住；包含（进行式，正在）",
"contener"
],
"contestado": ["to answer (past participle)",
"回答（分词，已经）",
"contestar"
],
"contestar": ["to answer",
"回答（原形）",
"contestar"
],
"contestará": ["to answer (he/she, will)",
"回答（将来时，他/她/您）",
"contestar"
],
"contestas": ["to answer (you)",
"回答（现在时，你）",
"contestar"
],
"controlas": ["to control (you)",
"控制（现在时，你）",
"controlar"
],
"contuvieron": ["to hold back (they, past)",
"忍住；包含（过去时，一次性，他们）",
"contener"
],
"convencer": ["to convince",
"说服（原形）",
"convencer"
],
"convencerías": ["to convince (you, would)",
"说服（条件式，你）",
"convencer"
],
"convivido": ["to live together (past participle)",
"共同生活（分词，已经）",
"convivir"
],
"convocar": ["to call (a meeting)",
"召集（原形）",
"convocar"
],
"copiara": ["to copy (I/he/she, past subjunctive)",
"抄；复制（虚拟式过去时，我／他/她/您）",
"copiar"
],
"copiarte": ["to copy",
"抄；复制（后面连着 te）",
"copiar"
],
"corresponde": ["to be due; to correspond (he/she)",
"应得；对应（现在时，他/她/您）",
"corresponder"
],
"corrigió": ["to correct (he/she, past)",
"改正（过去时，一次性，他/她/您）",
"corregir"
],
"creciendo": ["to grow (-ing form)",
"成长（进行式，正在）",
"crecer"
],
"creíamos": ["to believe; to think (we, past, ongoing)",
"相信；认为（过去时，持续或习惯，我们）",
"creer"
],
"creído": ["to believe; to think (past participle)",
"相信；认为（分词，已经）",
"creer"
],
"creó": ["to create (he/she, past)",
"创造（过去时，一次性，他/她/您）",
"crear"
],
"creyendo": ["to believe; to think (-ing form)",
"相信；认为（进行式，正在）",
"creer"
],
"creyeron": ["to believe; to think (they, past)",
"相信；认为（过去时，一次性，他们）",
"creer"
],
"crezcas": ["to grow (you, subjunctive)",
"成长（虚拟式，你）",
"crecer"
],
"cruzaba": ["to cross (I/he/she, past, ongoing)",
"穿过（过去时，持续或习惯，我／他/她/您）",
"cruzar"
],
"cruzan": ["to cross (they)",
"穿过（现在时，他们）",
"cruzar"
],
"cuadraba": ["to fit; to add up (I/he/she, past, ongoing)",
"对得上（过去时，持续或习惯，我／他/她/您）",
"cuadrar"
],
"cubre": ["to cover; to be deep (he/she)",
"盖住；水没过人（现在时，他/她/您）",
"cubrir"
],
"cuela": ["to slip in; to jump the queue (he/she)",
"溜进；插队（现在时，他/她/您）",
"colar"
],
"cuéntalo": ["to tell; to count (you, command)",
"讲述；数（命令式，你，后面连着 lo）",
"contar"
],
"cuenten": ["to tell; to count (they, subjunctive)",
"讲述；数（虚拟式，他们）",
"contar"
],
"cuentes": ["to tell; to count (you, subjunctive)",
"讲述；数（虚拟式，你）",
"contar"
],
"cuestan": ["to cost; to be hard (they)",
"花费；觉得难（现在时，他们）",
"costar"
],
"cuidará": ["to look after (he/she, will)",
"照顾（将来时，他/她/您）",
"cuidar"
],
"cuidarlo": ["to look after",
"照顾（后面连着 lo）",
"cuidar"
],
"culpar": ["to blame",
"责怪（原形）",
"culpar"
],
"culparte": ["to blame",
"责怪（后面连着 te）",
"culpar"
],
"cultiva": ["to grow (crops) (he/she)",
"种植（现在时，他/她/您）",
"cultivar"
],
"cumplir": ["to keep (a promise)",
"实现；遵守（原形）",
"cumplir"
],
"cumplís": ["to keep (a promise) (you all)",
"实现；遵守（现在时，你们）",
"cumplir"
],
"cumpliste": ["to keep (a promise) (you, past)",
"实现；遵守（过去时，一次性，你）",
"cumplir"
],
"cunda": ["to spread (I/he/she, subjunctive)",
"蔓延（虚拟式，我／他/她/您）",
"cundir"
],
"curándose": ["to heal (-ing form)",
"治愈（进行式，正在，后面连着 se）",
"curar"
],
"daba": ["to give (I/he/she, past, ongoing)",
"给（过去时，持续或习惯，我／他/她/您）",
"dar"
],
"darás": ["to give (you, will)",
"给（将来时，你）",
"dar"
],
"darse": ["to give",
"给（后面连着 se）",
"dar"
],
"debería": ["to must; to owe (I/he/she, would)",
"应该；欠（条件式，我／他/她/您）",
"deber"
],
"deberíamos": ["to must; to owe (we, would)",
"应该；欠（条件式，我们）",
"deber"
],
"debilitando": ["to weaken (-ing form)",
"使变弱（进行式，正在）",
"debilitar"
],
"debió": ["to must; to owe (he/she, past)",
"应该；欠（过去时，一次性，他/她/您）",
"deber"
],
"decepcionado": ["to disappoint (past participle)",
"使失望（分词，已经）",
"decepcionar"
],
"decida": ["to decide (I/he/she, subjunctive)",
"决定（虚拟式，我／他/她/您）",
"decidir"
],
"decimos": ["to say (we)",
"说（现在时，我们）",
"decir"
],
"decirle": ["to say",
"说（后面连着 le）",
"decir"
],
"decirlo": ["to say",
"说（后面连着 lo）",
"decir"
],
"decirme": ["to say",
"说（后面连着 me）",
"decir"
],
"decírnoslo": ["to say",
"说（后面连着 nos lo）",
"decir"
],
"decirte": ["to say",
"说（后面连着 te）",
"decir"
],
"dedicó": ["to devote (he/she, past)",
"致力于（过去时，一次性，他/她/您）",
"dedicar"
],
"defender": ["to defend",
"保护；辩护（原形）",
"defender"
],
"defendían": ["to defend (they, past, ongoing)",
"保护；辩护（过去时，持续或习惯，他们）",
"defender"
],
"dejaba": ["to let; to leave (I/he/she, past, ongoing)",
"让；留下（过去时，持续或习惯，我／他/她/您）",
"dejar"
],
"dejáis": ["to let; to leave (you all)",
"让；留下（现在时，你们）",
"dejar"
],
"déjalo": ["to let; to leave (you, command)",
"让；留下（命令式，你，后面连着 lo）",
"dejar"
],
"dejara": ["to let; to leave (I/he/she, past subjunctive)",
"让；留下（虚拟式过去时，我／他/她/您）",
"dejar"
],
"dejaría": ["to let; to leave (I/he/she, would)",
"让；留下（条件式，我／他/她/您）",
"dejar"
],
"dejarlos": ["to let; to leave",
"让；留下（后面连着 los）",
"dejar"
],
"dejarte": ["to let; to leave",
"让；留下（后面连着 te）",
"dejar"
],
"deje": ["to let; to leave (I/he/she, subjunctive)",
"让；留下（虚拟式，我／他/她/您）",
"dejar"
],
"déjeme": ["to let; to leave (he/she, command)",
"让；留下（命令式，他/她/您，后面连着 me）",
"dejar"
],
"demostró": ["to prove (he/she, past)",
"证明（过去时，一次性，他/她/您）",
"demostrar"
],
"dependen": ["to depend (they)",
"取决于（现在时，他们）",
"depender"
],
"des": ["to give (you, subjunctive)",
"给（虚拟式，你）",
"dar"
],
"desaparecido": ["to disappear (past participle)",
"消失（分词，已经）",
"desaparecer"
],
"desapareciera": ["to disappear (I/he/she, past subjunctive)",
"消失（虚拟式过去时，我／他/她/您）",
"desaparecer"
],
"desaparezca": ["to disappear (I/he/she, subjunctive)",
"消失（虚拟式，我／他/她/您）",
"desaparecer"
],
"desaparezcan": ["to disappear (they, subjunctive)",
"消失（虚拟式，他们）",
"desaparecer"
],
"descansado": ["to rest (past participle)",
"休息（分词，已经）",
"descansar"
],
"descifró": ["to decipher (he/she, past)",
"破解（过去时，一次性，他/她/您）",
"descifrar"
],
"descubierto": ["to discover (past participle)",
"发现（分词，已经）",
"descubrir"
],
"descubren": ["to discover (they)",
"发现（现在时，他们）",
"descubrir"
],
"descubriera": ["to discover (I/he/she, past subjunctive)",
"发现（虚拟式过去时，我／他/她/您）",
"descubrir"
],
"descuide": ["to not worry; to neglect (I/he/she, subjunctive)",
"放心；忽视（虚拟式，我／他/她/您）",
"descuidar"
],
"dese": ["to give (he/she, command)",
"给（命令式，他/她/您，后面连着 se）",
"dar"
],
"desearía": ["to wish (I/he/she, would)",
"希望（条件式，我／他/她/您）",
"desear"
],
"desmintieron": ["to disprove (they, past)",
"否定（过去时，一次性，他们）",
"desmentir"
],
"despertad": ["to wake up (you all, command)",
"醒来（命令式，你们）",
"despertar"
],
"despertar": ["to wake up",
"醒来（原形）",
"despertar"
],
"despierto": ["to wake up (I)",
"醒来（现在时，我）",
"despertar"
],
"detuvo": ["to stop (he/she, past)",
"停下（过去时，一次性，他/她/您）",
"detener"
],
"devolvieran": ["to give back (they, past subjunctive)",
"还；退（虚拟式过去时，他们）",
"devolver"
],
"devuelvan": ["to give back (they, subjunctive)",
"还；退（虚拟式，他们）",
"devolver"
],
"dieran": ["to give (they, past subjunctive)",
"给（虚拟式过去时，他们）",
"dar"
],
"diga": ["to say (I/he/she, subjunctive)",
"说（虚拟式，我／他/她/您）",
"decir"
],
"dijeran": ["to say (they, past subjunctive)",
"说（虚拟式过去时，他们）",
"decir"
],
"dile": ["to say (you, command)",
"说（命令式，你，后面连着 le）",
"decir"
],
"diré": ["to say (I, will)",
"说（将来时，我）",
"decir"
],
"diremos": ["to say (we, will)",
"说（将来时，我们）",
"decir"
],
"dirigido": ["to run; to direct (past participle)",
"领导（分词，已经）",
"dirigir"
],
"disculpara": ["to excuse; to apologise (I/he/she, past subjunctive)",
"原谅；道歉（虚拟式过去时，我／他/她/您）",
"disculpar"
],
"discúlpate": ["to excuse; to apologise (you, command)",
"原谅；道歉（命令式，你，后面连着 te）",
"disculpar"
],
"disculpe": ["to excuse; to apologise (I/he/she, subjunctive)",
"原谅；道歉（虚拟式，我／他/她/您）",
"disculpar"
],
"disimula": ["to pretend (he/she)",
"装作没事（现在时，他/她/您）",
"disimular"
],
"dispersan": ["to scatter (they)",
"散开（现在时，他们）",
"dispersar"
],
"diste": ["to give (you, past)",
"给（过去时，一次性，你）",
"dar"
],
"distinguió": ["to make out (he/she, past)",
"分辨出（过去时，一次性，他/她/您）",
"distinguir"
],
"dolió": ["to hurt (he/she, past)",
"疼；使难受（过去时，一次性，他/她/您）",
"doler"
],
"donamos": ["to donate (we; we, past)",
"捐赠（现在时，我们；过去时，一次性，我们）",
"donar"
],
"dormimos": ["to sleep (we; we, past)",
"睡觉（现在时，我们；过去时，一次性，我们）",
"dormir"
],
"dormirme": ["to sleep",
"睡觉（后面连着 me）",
"dormir"
],
"dudaran": ["to doubt (they, past subjunctive)",
"怀疑（虚拟式过去时，他们）",
"dudar"
],
"duela": ["to hurt (I/he/she, subjunctive)",
"疼；使难受（虚拟式，我／他/她/您）",
"doler"
],
"durará": ["to last (he/she, will)",
"持续（将来时，他/她/您）",
"durar"
],
"echado": ["to throw; to pour (past participle)",
"扔；倒（分词，已经）",
"echar"
],
"echan": ["to throw; to pour (they)",
"扔；倒（现在时，他们）",
"echar"
],
"elevó": ["to raise; to rise (he/she, past)",
"升高（过去时，一次性，他/她/您）",
"elevar"
],
"eliges": ["to choose (you)",
"选择（现在时，你）",
"elegir"
],
"embarques": ["to board (you, subjunctive)",
"登机；上船（虚拟式，你）",
"embarcar"
],
"emite": ["to give off (he/she)",
"发出（现在时，他/她/您）",
"emitir"
],
"emocionado": ["to move; to excite (past participle)",
"感动；使激动（分词，已经）",
"emocionar"
],
"empezaría": ["to begin (I/he/she, would)",
"开始（条件式，我／他/她/您）",
"empezar"
],
"empezarías": ["to begin (you, would)",
"开始（条件式，你）",
"empezar"
],
"encaminado": ["to direct (past participle)",
"引导（分词，已经）",
"encaminar"
],
"encargaran": ["to be in charge; to order (they, past subjunctive)",
"负责；委托（虚拟式过去时，他们）",
"encargar"
],
"encárgate": ["to be in charge; to order (you, command)",
"负责；委托（命令式，你，后面连着 te）",
"encargar"
],
"encender": ["to light; to switch on",
"点燃；打开（原形）",
"encender"
],
"encerrado": ["to lock in (past participle)",
"关在里面（分词，已经）",
"encerrar"
],
"encontraba": ["to find (I/he/she, past, ongoing)",
"找到（过去时，持续或习惯，我／他/她/您）",
"encontrar"
],
"encontráis": ["to find (you all)",
"找到（现在时，你们）",
"encontrar"
],
"encontramos": ["to find (we; we, past)",
"找到（现在时，我们；过去时，一次性，我们）",
"encontrar"
],
"encontraran": ["to find (they, past subjunctive)",
"找到（虚拟式过去时，他们）",
"encontrar"
],
"encontraras": ["to find (you, past subjunctive)",
"找到（虚拟式过去时，你）",
"encontrar"
],
"encontraríamos": ["to find (we, would)",
"找到（条件式，我们）",
"encontrar"
],
"enfada": ["to make angry (he/she)",
"使生气；生气（现在时，他/她/您）",
"enfadar"
],
"enfadaría": ["to make angry (I/he/she, would)",
"使生气；生气（条件式，我／他/她/您）",
"enfadar"
],
"enfadarías": ["to make angry (you, would)",
"使生气；生气（条件式，你）",
"enfadar"
],
"enfadarme": ["to make angry",
"使生气；生气（后面连着 me）",
"enfadar"
],
"enfermado": ["to fall ill (past participle)",
"生病（分词，已经）",
"enfermar"
],
"enganche": ["to hook (I/he/she, subjunctive)",
"吸引住（虚拟式，我／他/她/您）",
"enganchar"
],
"enseñaba": ["to teach; to show (I/he/she, past, ongoing)",
"教；给看（过去时，持续或习惯，我／他/她/您）",
"enseñar"
],
"enseñado": ["to teach; to show (past participle)",
"教；给看（分词，已经）",
"enseñar"
],
"enseñe": ["to teach; to show (I/he/she, subjunctive)",
"教；给看（虚拟式，我／他/她/您）",
"enseñar"
],
"entendí": ["to understand (I, past)",
"明白（过去时，一次性，我）",
"entender"
],
"entendía": ["to understand (I/he/she, past, ongoing)",
"明白（过去时，持续或习惯，我／他/她/您）",
"entender"
],
"enterado": ["to find out (past participle)",
"得知（分词，已经）",
"enterar"
],
"enterarme": ["to find out",
"得知（后面连着 me）",
"enterar"
],
"enteré": ["to find out (I, past)",
"得知（过去时，一次性，我）",
"enterar"
],
"enterrado": ["to bury (past participle)",
"埋（分词，已经）",
"enterrar"
],
"entregársela": ["to hand over",
"交给（后面连着 se la）",
"entregar"
],
"entregó": ["to hand over (he/she, past)",
"交给（过去时，一次性，他/她/您）",
"entregar"
],
"entren": ["to enter (they, subjunctive)",
"进入（虚拟式，他们）",
"entrar"
],
"entretenga": ["to entertain; to keep busy (I/he/she, subjunctive)",
"使消遣；拖住（虚拟式，我／他/她/您）",
"entretener"
],
"entretenía": ["to entertain; to keep busy (I/he/she, past, ongoing)",
"使消遣；拖住（过去时，持续或习惯，我／他/她/您）",
"entretener"
],
"envía": ["to send (he/she)",
"寄；发送（现在时，他/她/您）",
"enviar"
],
"equivale": ["to be equal to (he/she)",
"等于（现在时，他/她/您）",
"equivaler"
],
"equivocamos": ["to get wrong (we; we, past)",
"弄错（现在时，我们；过去时，一次性，我们）",
"equivocar"
],
"equivoqué": ["to get wrong (I, past)",
"弄错（过去时，一次性，我）",
"equivocar"
],
"escaparse": ["to escape",
"逃跑；漏掉（后面连着 se）",
"escapar"
],
"escapó": ["to escape (he/she, past)",
"逃跑；漏掉（过去时，一次性，他/她/您）",
"escapar"
],
"escarbó": ["to scratch about (he/she, past)",
"刨土（过去时，一次性，他/她/您）",
"escarbar"
],
"escaseaba": ["to be scarce (I/he/she, past, ongoing)",
"缺乏（过去时，持续或习惯，我／他/她/您）",
"escasear"
],
"esconder": ["to hide",
"藏（原形）",
"esconder"
],
"escondes": ["to hide (you)",
"藏（现在时，你）",
"esconder"
],
"escondo": ["to hide (I)",
"藏（现在时，我）",
"esconder"
],
"escribes": ["to write (you)",
"写（现在时，你）",
"escribir"
],
"escribió": ["to write (he/she, past)",
"写（过去时，一次性，他/她/您）",
"escribir"
],
"escucharlo": ["to listen",
"听（后面连着 lo）",
"escuchar"
],
"esperado": ["to wait; to hope (past participle)",
"等；希望（分词，已经）",
"esperar"
],
"esperando": ["to wait; to hope (-ing form)",
"等；希望（进行式，正在）",
"esperar"
],
"espere": ["to wait; to hope (I/he/she, subjunctive)",
"等；希望（虚拟式，我／他/她/您）",
"esperar"
],
"espero": ["to wait; to hope (I)",
"等；希望（现在时，我）",
"esperar"
],
"estaré": ["to be (I, will)",
"在；是（状态）（将来时，我）",
"estar"
],
"estemos": ["to be (we, subjunctive)",
"在；是（状态）（虚拟式，我们）",
"estar"
],
"estén": ["to be (they, subjunctive)",
"在；是（状态）（虚拟式，他们）",
"estar"
],
"estropea": ["to spoil; to break down (he/she)",
"弄坏（现在时，他/她/您）",
"estropear"
],
"estudiaran": ["to study (they, past subjunctive)",
"学习（虚拟式过去时，他们）",
"estudiar"
],
"estuviera": ["to be (I/he/she, past subjunctive)",
"在；是（状态）（虚拟式过去时，我／他/她/您）",
"estar"
],
"estuvieron": ["to be (they, past)",
"在；是（状态）（过去时，一次性，他们）",
"estar"
],
"evitado": ["to avoid (past participle)",
"避免（分词，已经）",
"evitar"
],
"exageré": ["to exaggerate (I, past)",
"夸张（过去时，一次性，我）",
"exagerar"
],
"examinó": ["to examine (he/she, past)",
"检查（过去时，一次性，他/她/您）",
"examinar"
],
"excavar": ["to dig",
"挖（原形）",
"excavar"
],
"existiría": ["to exist (I/he/she, would)",
"存在（条件式，我／他/她/您）",
"existir"
],
"existirían": ["to exist (they, would)",
"存在（条件式，他们）",
"existir"
],
"explicó": ["to explain (he/she, past)",
"解释（过去时，一次性，他/她/您）",
"explicar"
],
"explique": ["to explain (I/he/she, subjunctive)",
"解释（虚拟式，我／他/她/您）",
"explicar"
],
"explorar": ["to explore",
"探索（原形）",
"explorar"
],
"extiende": ["to spread (he/she)",
"伸展（现在时，他/她/您）",
"extender"
],
"extrañaría": ["to surprise (I/he/she, would)",
"使奇怪（条件式，我／他/她/您）",
"extrañar"
],
"fabrican": ["to make (they)",
"制造（现在时，他们）",
"fabricar"
],
"fabricarse": ["to make",
"制造（后面连着 se）",
"fabricar"
],
"falsificaba": ["to forge (I/he/she, past, ongoing)",
"伪造（过去时，持续或习惯，我／他/她/您）",
"falsificar"
],
"faltara": ["to be missing (I/he/she, past subjunctive)",
"缺少（虚拟式过去时，我／他/她/您）",
"faltar"
],
"faltaría": ["to be missing (I/he/she, would)",
"缺少（条件式，我／他/她/您）",
"faltar"
],
"fastidies": ["to annoy (you, subjunctive)",
"使烦（虚拟式，你）",
"fastidiar"
],
"felicita": ["to congratulate (he/she)",
"祝贺（现在时，他/她/您）",
"felicitar"
],
"felicitado": ["to congratulate (past participle)",
"祝贺（分词，已经）",
"felicitar"
],
"fío": ["to trust (I)",
"信任（现在时，我）",
"fiar"
],
"firmó": ["to sign (he/she, past)",
"签名（过去时，一次性，他/她/您）",
"firmar"
],
"formando": ["to form (-ing form)",
"形成（进行式，正在）",
"formar"
],
"formara": ["to form (I/he/she, past subjunctive)",
"形成（虚拟式过去时，我／他/她/您）",
"formar"
],
"frunció": ["to frown (he/she, past)",
"皱（眉）（过去时，一次性，他/她/您）",
"fruncir"
],
"fueran": ["to go (they, past subjunctive)",
"去（虚拟式过去时，他们）",
"ir"
],
"funcionan": ["to work (function) (they)",
"运转；管用（现在时，他们）",
"funcionar"
],
"fundó": ["to found (he/she, past)",
"创立（过去时，一次性，他/她/您）",
"fundar"
],
"gana": ["to win; to earn (he/she)",
"赢；挣（现在时，他/她/您）",
"ganar"
],
"ganan": ["to win; to earn (they)",
"赢；挣（现在时，他们）",
"ganar"
],
"ganaría": ["to win; to earn (I/he/she, would)",
"赢；挣（条件式，我／他/她/您）",
"ganar"
],
"gané": ["to win; to earn (I, past)",
"赢；挣（过去时，一次性，我）",
"ganar"
],
"garantiza": ["to guarantee (he/she)",
"保证（现在时，他/她/您）",
"garantizar"
],
"gastado": ["to spend; to use up (past participle)",
"花（钱）；用掉（分词，已经）",
"gastar"
],
"gastar": ["to spend; to use up",
"花（钱）；用掉（原形）",
"gastar"
],
"gastarse": ["to spend; to use up",
"花（钱）；用掉（后面连着 se）",
"gastar"
],
"gire": ["to spin; to turn (I/he/she, subjunctive)",
"旋转；转弯（虚拟式，我／他/她/您）",
"girar"
],
"gobernaba": ["to rule (I/he/she, past, ongoing)",
"统治（过去时，持续或习惯，我／他/她/您）",
"gobernar"
],
"grabado": ["to record (past participle)",
"录制（分词，已经）",
"grabar"
],
"grabar": ["to record",
"录制（原形）",
"grabar"
],
"granizó": ["to hail (he/she, past)",
"下冰雹（过去时，一次性，他/她/您）",
"granizar"
],
"gritado": ["to shout (past participle)",
"喊叫（分词，已经）",
"gritar"
],
"gritar": ["to shout",
"喊叫（原形）",
"gritar"
],
"grites": ["to shout (you, subjunctive)",
"喊叫（虚拟式，你）",
"gritar"
],
"guardaba": ["to keep; to put away (I/he/she, past, ongoing)",
"保存；收好（过去时，持续或习惯，我／他/她/您）",
"guardar"
],
"guardan": ["to keep; to put away (they)",
"保存；收好（现在时，他们）",
"guardar"
],
"guardaremos": ["to keep; to put away (we, will)",
"保存；收好（将来时，我们）",
"guardar"
],
"guardarle": ["to keep; to put away",
"保存；收好（后面连着 le）",
"guardar"
],
"guiar": ["to guide",
"引导（原形）",
"guiar"
],
"gustado": ["to like (past participle)",
"（让人）喜欢（分词，已经）",
"gustar"
],
"gusten": ["to like (they, subjunctive)",
"（让人）喜欢（虚拟式，他们）",
"gustar"
],
"haberle": ["to have (done)",
"（助动词）已经（后面连着 le）",
"haber"
],
"haberme": ["to have (done)",
"（助动词）已经（后面连着 me）",
"haber"
],
"haberte": ["to have (done)",
"（助动词）已经（后面连着 te）",
"haber"
],
"háblanos": ["to speak (you, command)",
"说话（命令式，你，后面连着 nos）",
"hablar"
],
"hablarlo": ["to speak",
"说话（后面连着 lo）",
"hablar"
],
"habrá": ["to have (done) (he/she, will)",
"（助动词）已经（将来时，他/她/您）",
"haber"
],
"habríamos": ["to have (done) (we, would)",
"（助动词）已经（条件式，我们）",
"haber"
],
"habrían": ["to have (done) (they, would)",
"（助动词）已经（条件式，他们）",
"haber"
],
"hacéis": ["to do; to make (you all)",
"做（现在时，你们）",
"hacer"
],
"hacerme": ["to do; to make",
"做（后面连着 me）",
"hacer"
],
"haga": ["to do; to make (I/he/she, subjunctive)",
"做（虚拟式，我／他/她/您）",
"hacer"
],
"hagamos": ["to do; to make (we, subjunctive)",
"做（虚拟式，我们）",
"hacer"
],
"haríamos": ["to do; to make (we, would)",
"做（条件式，我们）",
"hacer"
],
"hayan": ["to have (done) (they, subjunctive)",
"（助动词）已经（虚拟式，他们）",
"haber"
],
"hayas": ["to have (done) (you, subjunctive)",
"（助动词）已经（虚拟式，你）",
"haber"
],
"hazlo": ["to do; to make (you, command)",
"做（命令式，你，后面连着 lo）",
"hacer"
],
"herir": ["to hurt",
"伤害（原形）",
"herir"
],
"hiciera": ["to do; to make (I/he/she, past subjunctive)",
"做（虚拟式过去时，我／他/她/您）",
"hacer"
],
"honra": ["to do credit to (he/she)",
"使光荣（现在时，他/她/您）",
"honrar"
],
"hubieran": ["to have (done) (they, past subjunctive)",
"（助动词）已经（虚拟式过去时，他们）",
"haber"
],
"huir": ["to flee",
"逃跑（原形）",
"huir"
],
"huyó": ["to flee (he/she, past)",
"逃跑（过去时，一次性，他/她/您）",
"huir"
],
"ignoradas": ["to ignore (past participle)",
"忽视（分词，已经）",
"ignorar"
],
"imaginaba": ["to imagine (I/he/she, past, ongoing)",
"想象（过去时，持续或习惯，我／他/她/您）",
"imaginar"
],
"imaginar": ["to imagine",
"想象（原形）",
"imaginar"
],
"imaginas": ["to imagine (you)",
"想象（现在时，你）",
"imaginar"
],
"imagino": ["to imagine (I)",
"想象（现在时，我）",
"imaginar"
],
"imitarlo": ["to imitate",
"模仿（后面连着 lo）",
"imitar"
],
"impedían": ["to prevent (they, past, ongoing)",
"阻止（过去时，持续或习惯，他们）",
"impedir"
],
"impresiona": ["to impress (he/she)",
"使印象深刻；吓人（现在时，他/她/您）",
"impresionar"
],
"indicado": ["to show; to point out (past participle)",
"指示（分词，已经）",
"indicar"
],
"influyera": ["to influence (I/he/she, past subjunctive)",
"影响（虚拟式过去时，我／他/她/您）",
"influir"
],
"insistido": ["to insist (past participle)",
"坚持（分词，已经）",
"insistir"
],
"interpretando": ["to interpret (-ing form)",
"解读（进行式，正在）",
"interpretar"
],
"invitamos": ["to invite; to treat (we; we, past)",
"邀请；请客（现在时，我们；过去时，一次性，我们）",
"invitar"
],
"invitó": ["to invite; to treat (he/she, past)",
"邀请；请客（过去时，一次性，他/她/您）",
"invitar"
],
"iré": ["to go (I, will)",
"去（将来时，我）",
"ir"
],
"jugármela": ["to play",
"玩（后面连着 me la）",
"jugar"
],
"juntaban": ["to gather (they, past, ongoing)",
"收集；合起来（过去时，持续或习惯，他们）",
"juntar"
],
"juraba": ["to swear (I/he/she, past, ongoing)",
"发誓（过去时，持续或习惯，我／他/她/您）",
"jurar"
],
"justifica": ["to justify (he/she)",
"说明理由（现在时，他/她/您）",
"justificar"
],
"ladra": ["to bark (he/she)",
"（狗）叫（现在时，他/她/您）",
"ladrar"
],
"lanzó": ["to throw (he/she, past)",
"投；扔（过去时，一次性，他/她/您）",
"lanzar"
],
"lea": ["to read (I/he/she, subjunctive)",
"读（虚拟式，我／他/她/您）",
"leer"
],
"leeré": ["to read (I, will)",
"读（将来时，我）",
"leer"
],
"levantáis": ["to lift; to get up (you all)",
"抬起；起床（现在时，你们）",
"levantar"
],
"liado": ["to mix up (past participle)",
"弄混；弄乱（分词，已经）",
"liar"
],
"líe": ["to mix up (I/he/she, subjunctive)",
"弄混；弄乱（虚拟式，我／他/她/您）",
"liar"
],
"limitó": ["to limit (he/she, past)",
"限制（过去时，一次性，他/她/您）",
"limitar"
],
"llamad": ["to call (you all, command)",
"叫；打电话（命令式，你们）",
"llamar"
],
"llamamos": ["to call (we; we, past)",
"叫；打电话（现在时，我们；过去时，一次性，我们）",
"llamar"
],
"llamarán": ["to call (they, will)",
"叫；打电话（将来时，他们）",
"llamar"
],
"llame": ["to call (I/he/she, subjunctive)",
"叫；打电话（虚拟式，我／他/她/您）",
"llamar"
],
"llegaré": ["to arrive (I, will)",
"到达（将来时，我）",
"llegar"
],
"llegue": ["to arrive (I/he/she, subjunctive)",
"到达（虚拟式，我／他/她/您）",
"llegar"
],
"llevaban": ["to take; to wear; to have been (they, past, ongoing)",
"带；穿；已经（多久）（过去时，持续或习惯，他们）",
"llevar"
],
"llevara": ["to take; to wear; to have been (I/he/she, past subjunctive)",
"带；穿；已经（多久）（虚拟式过去时，我／他/她/您）",
"llevar"
],
"llevaré": ["to take; to wear; to have been (I, will)",
"带；穿；已经（多久）（将来时，我）",
"llevar"
],
"lleve": ["to take; to wear; to have been (I/he/she, subjunctive)",
"带；穿；已经（多久）（虚拟式，我／他/她/您）",
"llevar"
],
"lograba": ["to manage (I/he/she, past, ongoing)",
"成功做到（过去时，持续或习惯，我／他/她/您）",
"lograr"
],
"madrugar": ["to get up early",
"早起（原形）",
"madrugar"
],
"maduraban": ["to ripen (they, past, ongoing)",
"成熟（过去时，持续或习惯，他们）",
"madurar"
],
"maduraran": ["to ripen (they, past subjunctive)",
"成熟（虚拟式过去时，他们）",
"madurar"
],
"mantuvieron": ["to keep (they, past)",
"保持（过去时，一次性，他们）",
"mantener"
],
"marchando": ["to leave; to go (-ing form)",
"离开；进行（进行式，正在）",
"marchar"
],
"marcharte": ["to leave; to go",
"离开；进行（后面连着 te）",
"marchar"
],
"memorizar": ["to memorise",
"记住（原形）",
"memorizar"
],
"mentir": ["to lie",
"说谎（原形）",
"mentir"
],
"merece": ["to deserve (he/she)",
"值得（现在时，他/她/您）",
"merecer"
],
"metemos": ["to put in (we)",
"放进（现在时，我们）",
"meter"
],
"meterse": ["to put in",
"放进（后面连着 se）",
"meter"
],
"metí": ["to put in (I, past)",
"放进（过去时，一次性，我）",
"meter"
],
"metían": ["to put in (they, past, ongoing)",
"放进（过去时，持续或习惯，他们）",
"meter"
],
"mezcle": ["to mix (I/he/she, subjunctive)",
"混合（虚拟式，我／他/她/您）",
"mezclar"
],
"miente": ["to lie (he/she)",
"说谎（现在时，他/她/您）",
"mentir"
],
"mintieras": ["to lie (you, past subjunctive)",
"说谎（虚拟式过去时，你）",
"mentir"
],
"mirarla": ["to look",
"看（后面连着 la）",
"mirar"
],
"mire": ["to look (I/he/she, subjunctive)",
"看（虚拟式，我／他/她/您）",
"mirar"
],
"mojado": ["to wet (past participle)",
"弄湿（分词，已经）",
"mojar"
],
"molestado": ["to bother (past participle)",
"打扰（分词，已经）",
"molestar"
],
"montamos": ["to ride; to set up (we; we, past)",
"骑；安排（现在时，我们；过去时，一次性，我们）",
"montar"
],
"montáramos": ["to ride; to set up (we, past subjunctive)",
"骑；安排（虚拟式过去时，我们）",
"montar"
],
"moría": ["to die (I/he/she, past, ongoing)",
"死；……得要命（过去时，持续或习惯，我／他/她/您）",
"morir"
],
"mováis": ["to move (you all, subjunctive)",
"移动（虚拟式，你们）",
"mover"
],
"movía": ["to move (I/he/she, past, ongoing)",
"移动（过去时，持续或习惯，我／他/她/您）",
"mover"
],
"muero": ["to die (I)",
"死；……得要命（现在时，我）",
"morir"
],
"mueva": ["to move (I/he/she, subjunctive)",
"移动（虚拟式，我／他/她/您）",
"mover"
],
"murmuró": ["to mutter (he/she, past)",
"嘟囔（过去时，一次性，他/她/您）",
"murmurar"
],
"necesitado": ["to need (past participle)",
"需要（分词，已经）",
"necesitar"
],
"necesitan": ["to need (they)",
"需要（现在时，他们）",
"necesitar"
],
"negaba": ["to deny (I/he/she, past, ongoing)",
"否认（过去时，持续或习惯，我／他/她/您）",
"negar"
],
"nota": ["to notice (he/she)",
"注意到（现在时，他/她/您）",
"notar"
],
"notar": ["to notice",
"注意到（原形）",
"notar"
],
"notaría": ["to notice (I/he/she, would)",
"注意到（条件式，我／他/她/您）",
"notar"
],
"notó": ["to notice (he/she, past)",
"注意到（过去时，一次性，他/她/您）",
"notar"
],
"obedecía": ["to obey (I/he/she, past, ongoing)",
"服从（过去时，持续或习惯，我／他/她/您）",
"obedecer"
],
"obliga": ["to force (he/she)",
"强迫（现在时，他/她/您）",
"obligar"
],
"ocultarlas": ["to hide",
"隐瞒（后面连着 las）",
"ocultar"
],
"ocupado": ["to occupy (past participle)",
"占用；使忙碌（分词，已经）",
"ocupar"
],
"ocurra": ["to happen; to occur to (I/he/she, subjunctive)",
"发生；想到（虚拟式，我／他/她/您）",
"ocurrir"
],
"ofenda": ["to offend (I/he/she, subjunctive)",
"冒犯（虚拟式，我／他/她/您）",
"ofender"
],
"ofrecido": ["to offer (past participle)",
"提供；主动提出（分词，已经）",
"ofrecer"
],
"oía": ["to hear (I/he/she, past, ongoing)",
"听见（过去时，持续或习惯，我／他/她/您）",
"oír"
],
"oímos": ["to hear (we; we, past)",
"听见（现在时，我们；过去时，一次性，我们）",
"oír"
],
"oírlo": ["to hear",
"听见（后面连着 lo）",
"oír"
],
"oler": ["to smell",
"闻起来（原形）",
"oler"
],
"olvidaras": ["to forget (you, past subjunctive)",
"忘记（虚拟式过去时，你）",
"olvidar"
],
"olvides": ["to forget (you, subjunctive)",
"忘记（虚拟式，你）",
"olvidar"
],
"opinen": ["to think (they, subjunctive)",
"认为（虚拟式，他们）",
"opinar"
],
"ordenar": ["to order; to tidy",
"命令；整理（原形）",
"ordenar"
],
"oyera": ["to hear (I/he/she, past subjunctive)",
"听见（虚拟式过去时，我／他/她/您）",
"oír"
],
"pagado": ["to pay (past participle)",
"付钱（分词，已经）",
"pagar"
],
"pagarías": ["to pay (you, would)",
"付钱（条件式，你）",
"pagar"
],
"parado": ["to stop; to save (a shot) (past participle)",
"停；挡住（分词，已经）",
"parar"
],
"pareció": ["to seem (he/she, past)",
"看起来（过去时，一次性，他/她/您）",
"parecer"
],
"parezca": ["to seem (I/he/she, subjunctive)",
"看起来（虚拟式，我／他/她/您）",
"parecer"
],
"parto": ["to split; to crack up (I)",
"分开；笑死（现在时，我）",
"partir"
],
"pasará": ["to happen; to spend; to pass (he/she, will)",
"发生；度过；经过（将来时，他/她/您）",
"pasar"
],
"paseando": ["to walk (-ing form)",
"散步（进行式，正在）",
"pasear"
],
"pastaba": ["to graze (I/he/she, past, ongoing)",
"吃草（过去时，持续或习惯，我／他/她/您）",
"pastar"
],
"pedimos": ["to ask for (we; we, past)",
"请求；点（菜）（现在时，我们；过去时，一次性，我们）",
"pedir"
],
"pedirán": ["to ask for (they, will)",
"请求；点（菜）（将来时，他们）",
"pedir"
],
"pediremos": ["to ask for (we, will)",
"请求；点（菜）（将来时，我们）",
"pedir"
],
"pegar": ["to stick; to hit",
"粘；打（原形）",
"pegar"
],
"pegaste": ["to stick; to hit (you, past)",
"粘；打（过去时，一次性，你）",
"pegar"
],
"pegué": ["to stick; to hit (I, past)",
"粘；打（过去时，一次性，我）",
"pegar"
],
"peine": ["to comb (I/he/she, subjunctive)",
"梳头（虚拟式，我／他/她/您）",
"peinar"
],
"peino": ["to comb (I)",
"梳头（现在时，我）",
"peinar"
],
"pensamos": ["to think (we; we, past)",
"想（现在时，我们；过去时，一次性，我们）",
"pensar"
],
"pensáramos": ["to think (we, past subjunctive)",
"想（虚拟式过去时，我们）",
"pensar"
],
"pensarías": ["to think (you, would)",
"想（条件式，你）",
"pensar"
],
"pensé": ["to think (I, past)",
"想（过去时，一次性，我）",
"pensar"
],
"perciben": ["to perceive (they)",
"感知（现在时，他们）",
"percibir"
],
"perderán": ["to lose (they, will)",
"丢；输（将来时，他们）",
"perder"
],
"perderos": ["to lose",
"丢；输（后面连着 os）",
"perder"
],
"perdiera": ["to lose (I/he/she, past subjunctive)",
"丢；输（虚拟式过去时，我／他/她/您）",
"perder"
],
"perdieran": ["to lose (they, past subjunctive)",
"丢；输（虚拟式过去时，他们）",
"perder"
],
"persiguen": ["to chase (they)",
"追赶（现在时，他们）",
"perseguir"
],
"persiguiera": ["to chase (I/he/she, past subjunctive)",
"追赶（虚拟式过去时，我／他/她/您）",
"perseguir"
],
"persiguieron": ["to chase (they, past)",
"追赶（过去时，一次性，他们）",
"perseguir"
],
"persiguió": ["to chase (he/she, past)",
"追赶（过去时，一次性，他/她/您）",
"perseguir"
],
"pesara": ["to weigh (I/he/she, past subjunctive)",
"重（多少）（虚拟式过去时，我／他/她/您）",
"pesar"
],
"pido": ["to ask for (I)",
"请求；点（菜）（现在时，我）",
"pedir"
],
"pierdan": ["to lose (they, subjunctive)",
"丢；输（虚拟式，他们）",
"perder"
],
"pilla": ["to catch (he/she)",
"抓到；赶上（现在时，他/她/您）",
"pillar"
],
"pille": ["to catch (I/he/she, subjunctive)",
"抓到；赶上（虚拟式，我／他/她/您）",
"pillar"
],
"pinto": ["to paint (I)",
"画（现在时，我）",
"pintar"
],
"pisado": ["to tread on (past participle)",
"踩（分词，已经）",
"pisar"
],
"pisaran": ["to tread on (they, past subjunctive)",
"踩（虚拟式过去时，他们）",
"pisar"
],
"pita": ["to whistle; to give (a penalty) (he/she)",
"吹哨；判罚（现在时，他/她/您）",
"pitar"
],
"planea": ["to plan (he/she)",
"计划（现在时，他/她/您）",
"planear"
],
"planear": ["to plan",
"计划（原形）",
"planear"
],
"podéis": ["to can (you all)",
"能；可以（现在时，你们）",
"poder"
],
"podido": ["to can (past participle)",
"能；可以（分词，已经）",
"poder"
],
"podrá": ["to can (he/she, will)",
"能；可以（将来时，他/她/您）",
"poder"
],
"pondrá": ["to put (he/she, will)",
"放（将来时，他/她/您）",
"poner"
],
"pondré": ["to put (I, will)",
"放（将来时，我）",
"poner"
],
"pondría": ["to put (I/he/she, would)",
"放（条件式，我／他/她/您）",
"poner"
],
"ponen": ["to put (they)",
"放（现在时，他们）",
"poner"
],
"ponerle": ["to put",
"放（后面连着 le）",
"poner"
],
"ponerlo": ["to put",
"放（后面连着 lo）",
"poner"
],
"ponérmelo": ["to put",
"放（后面连着 me lo）",
"poner"
],
"preferiríamos": ["to prefer (we, would)",
"更喜欢（条件式，我们）",
"preferir"
],
"preferirías": ["to prefer (you, would)",
"更喜欢（条件式，你）",
"preferir"
],
"prefirieron": ["to prefer (they, past)",
"更喜欢（过去时，一次性，他们）",
"preferir"
],
"preguntaba": ["to ask (I/he/she, past, ongoing)",
"问（过去时，持续或习惯，我／他/她/您）",
"preguntar"
],
"pregúntales": ["to ask (you, command)",
"问（命令式，你，后面连着 les）",
"preguntar"
],
"preguntando": ["to ask (-ing form)",
"问（进行式，正在）",
"preguntar"
],
"preguntándose": ["to ask (-ing form)",
"问（进行式，正在，后面连着 se）",
"preguntar"
],
"preguntaran": ["to ask (they, past subjunctive)",
"问（虚拟式过去时，他们）",
"preguntar"
],
"pregunte": ["to ask (I/he/she, subjunctive)",
"问（虚拟式，我／他/她/您）",
"preguntar"
],
"preguntémosle": ["to ask (we, command)",
"问（命令式，我们，后面连着 le）",
"preguntar"
],
"preparábamos": ["to prepare (we, past, ongoing)",
"准备（过去时，持续或习惯，我们）",
"preparar"
],
"prepárame": ["to prepare (you, command)",
"准备（命令式，你，后面连着 me）",
"preparar"
],
"prepare": ["to prepare (I/he/she, subjunctive)",
"准备（虚拟式，我／他/她/您）",
"preparar"
],
"presionan": ["to pressure (they)",
"施压（现在时，他们）",
"presionar"
],
"presionarlo": ["to pressure",
"施压（后面连着 lo）",
"presionar"
],
"presumir": ["to show off",
"炫耀（原形）",
"presumir"
],
"probáramos": ["to try; to taste (we, past subjunctive)",
"尝试；品尝（虚拟式过去时，我们）",
"probar"
],
"probaras": ["to try; to taste (you, past subjunctive)",
"尝试；品尝（虚拟式过去时，你）",
"probar"
],
"procede": ["to come from (he/she)",
"来自（现在时，他/她/您）",
"proceder"
],
"prometéis": ["to promise (you all)",
"保证；答应（现在时，你们）",
"prometer"
],
"prometer": ["to promise",
"保证；答应（原形）",
"prometer"
],
"prometido": ["to promise (past participle)",
"保证；答应（分词，已经）",
"prometer"
],
"propondré": ["to suggest (I, will)",
"提议（将来时，我）",
"proponer"
],
"propuse": ["to suggest (I, past)",
"提议（过去时，一次性，我）",
"proponer"
],
"propusieron": ["to suggest (they, past)",
"提议（过去时，一次性，他们）",
"proponer"
],
"protestar": ["to protest",
"抗议（原形）",
"protestar"
],
"provoca": ["to cause (he/she)",
"引起（现在时，他/她/您）",
"provocar"
],
"pruebe": ["to try; to taste (I/he/she, subjunctive)",
"尝试；品尝（虚拟式，我／他/她/您）",
"probar"
],
"publica": ["to publish (he/she)",
"发表（现在时，他/她/您）",
"publicar"
],
"pudo": ["to can (he/she, past)",
"能；可以（过去时，一次性，他/她/您）",
"poder"
],
"puedas": ["to can (you, subjunctive)",
"能；可以（虚拟式，你）",
"poder"
],
"quedar": ["to stay; to be left; to arrange to meet",
"留下；剩下；约见（原形）",
"quedar"
],
"quedaras": ["to stay; to be left; to arrange to meet (you, past subjunctive)",
"留下；剩下；约见（虚拟式过去时，你）",
"quedar"
],
"quede": ["to stay; to be left; to arrange to meet (I/he/she, subjunctive)",
"留下；剩下；约见（虚拟式，我／他/她/您）",
"quedar"
],
"quedemos": ["to stay; to be left; to arrange to meet (we, subjunctive)",
"留下；剩下；约见（虚拟式，我们）",
"quedar"
],
"quedes": ["to stay; to be left; to arrange to meet (you, subjunctive)",
"留下；剩下；约见（虚拟式，你）",
"quedar"
],
"queja": ["to complain (he/she)",
"抱怨（现在时，他/她/您）",
"quejar"
],
"quejamos": ["to complain (we; we, past)",
"抱怨（现在时，我们；过去时，一次性，我们）",
"quejar"
],
"quejarnos": ["to complain",
"抱怨（后面连着 nos）",
"quejar"
],
"quejarse": ["to complain",
"抱怨（后面连着 se）",
"quejar"
],
"quepa": ["to fit (I/he/she, subjunctive)",
"装得下（虚拟式，我／他/她/您）",
"caber"
],
"quita": ["to take away (he/she)",
"拿走；去掉（现在时，他/她/您）",
"quitar"
],
"quitado": ["to take away (past participle)",
"拿走；去掉（分词，已经）",
"quitar"
],
"quitan": ["to take away (they)",
"拿走；去掉（现在时，他们）",
"quitar"
],
"quitarse": ["to take away",
"拿走；去掉（后面连着 se）",
"quitar"
],
"quitas": ["to take away (you)",
"拿走；去掉（现在时，你）",
"quitar"
],
"ramifican": ["to branch (they)",
"分叉（现在时，他们）",
"ramificar"
],
"razona": ["to reason (he/she)",
"说明理由（现在时，他/她/您）",
"razonar"
],
"recayeron": ["to fall on (they, past)",
"落在（过去时，一次性，他们）",
"recaer"
],
"recetó": ["to prescribe (he/she, past)",
"开（药）（过去时，一次性，他/她/您）",
"recetar"
],
"rechaza": ["to turn down (he/she)",
"拒绝（现在时，他/她/您）",
"rechazar"
],
"rechazar": ["to turn down",
"拒绝（原形）",
"rechazar"
],
"rechistar": ["to grumble",
"顶嘴（原形）",
"rechistar"
],
"reciben": ["to receive (they)",
"收到（现在时，他们）",
"recibir"
],
"recibía": ["to receive (I/he/she, past, ongoing)",
"收到（过去时，持续或习惯，我／他/她/您）",
"recibir"
],
"reclama": ["to claim; to complain (he/she)",
"要求；投诉（现在时，他/她/您）",
"reclamar"
],
"reclamar": ["to claim; to complain",
"要求；投诉（原形）",
"reclamar"
],
"recogerán": ["to pick up; to tidy (they, will)",
"捡起；收拾（将来时，他们）",
"recoger"
],
"recogió": ["to pick up; to tidy (he/she, past)",
"捡起；收拾（过去时，一次性，他/她/您）",
"recoger"
],
"reconoce": ["to recognise; to admit (he/she)",
"认出；承认（现在时，他/她/您）",
"reconocer"
],
"reconocer": ["to recognise; to admit",
"认出；承认（原形）",
"reconocer"
],
"recordando": ["to remember; to remind (-ing form)",
"记得；提醒（进行式，正在）",
"recordar"
],
"recordarme": ["to remember; to remind",
"记得；提醒（后面连着 me）",
"recordar"
],
"recorrer": ["to travel through",
"走遍（原形）",
"recorrer"
],
"recuperar": ["to get back",
"找回（原形）",
"recuperar"
],
"refleja": ["to reflect (he/she)",
"反射（现在时，他/她/您）",
"reflejar"
],
"refrescar": ["to cool",
"使凉爽（原形）",
"refrescar"
],
"regalamos": ["to give (a present) (we; we, past)",
"赠送（现在时，我们；过去时，一次性，我们）",
"regalar"
],
"regresa": ["to return (he/she)",
"回来（现在时，他/她/您）",
"regresar"
],
"regresaban": ["to return (they, past, ongoing)",
"回来（过去时，持续或习惯，他们）",
"regresar"
],
"remueva": ["to stir; to turn over (I/he/she, subjunctive)",
"翻动（虚拟式，我／他/她/您）",
"remover"
],
"rendirse": ["to give up",
"放弃；投降（后面连着 se）",
"rendir"
],
"repartía": ["to share out (I/he/she, past, ongoing)",
"分配（过去时，持续或习惯，我／他/她/您）",
"repartir"
],
"repartiéramos": ["to share out (we, past subjunctive)",
"分配（虚拟式过去时，我们）",
"repartir"
],
"repartir": ["to share out",
"分配（原形）",
"repartir"
],
"repasado": ["to go over; to revise (past participle)",
"复习；检查（分词，已经）",
"repasar"
],
"repites": ["to repeat (you)",
"重复（现在时，你）",
"repetir"
],
"representa": ["to represent (he/she)",
"代表（现在时，他/她/您）",
"representar"
],
"reservaban": ["to reserve; to book (they, past, ongoing)",
"保留；预订（过去时，持续或习惯，他们）",
"reservar"
],
"resolvéis": ["to solve (you all)",
"解决（现在时，你们）",
"resolver"
],
"resolviera": ["to solve (I/he/she, past subjunctive)",
"解决（虚拟式过去时，我／他/她/您）",
"resolver"
],
"respetar": ["to respect",
"尊重（原形）",
"respetar"
],
"respondía": ["to answer (I/he/she, past, ongoing)",
"回答（过去时，持续或习惯，我／他/她/您）",
"responder"
],
"respondiendo": ["to answer (-ing form)",
"回答（进行式，正在）",
"responder"
],
"resuelva": ["to solve (I/he/she, subjunctive)",
"解决（虚拟式，我／他/她/您）",
"resolver"
],
"resultara": ["to turn out (I/he/she, past subjunctive)",
"结果是；显得（虚拟式过去时，我／他/她/您）",
"resultar"
],
"resumo": ["to sum up (I)",
"总结（现在时，我）",
"resumir"
],
"retó": ["to challenge (he/she, past)",
"挑战（过去时，一次性，他/她/您）",
"retar"
],
"revise": ["to check (I/he/she, subjunctive)",
"检查（虚拟式，我／他/她/您）",
"revisar"
],
"revoloteaba": ["to flutter (I/he/she, past, ongoing)",
"飞来飞去（过去时，持续或习惯，我／他/她/您）",
"revolotear"
],
"revolvió": ["to stir; to upset (he/she, past)",
"搅动（过去时，一次性，他/她/您）",
"revolver"
],
"rieron": ["to laugh (they, past)",
"笑（过去时，一次性，他们）",
"reír"
],
"rindas": ["to give up (you, subjunctive)",
"放弃；投降（虚拟式，你）",
"rendir"
],
"rindes": ["to give up (you)",
"放弃；投降（现在时，你）",
"rendir"
],
"rodeada": ["to go round; to surround (past participle)",
"绕过；围绕（分词，已经）",
"rodear"
],
"rodeado": ["to go round; to surround (past participle)",
"绕过；围绕（分词，已经）",
"rodear"
],
"rodear": ["to go round; to surround",
"绕过；围绕（原形）",
"rodear"
],
"romperte": ["to break",
"打破；弄坏（后面连着 te）",
"romper"
],
"rompiera": ["to break (I/he/she, past subjunctive)",
"打破；弄坏（虚拟式过去时，我／他/她/您）",
"romper"
],
"sabiendo": ["to know (-ing form)",
"知道；会（进行式，正在）",
"saber"
],
"sabrá": ["to know (he/she, will)",
"知道；会（将来时，他/她/您）",
"saber"
],
"sabrás": ["to know (you, will)",
"知道；会（将来时，你）",
"saber"
],
"sácame": ["to take out (you, command)",
"拿出（命令式，你，后面连着 me）",
"sacar"
],
"sacaré": ["to take out (I, will)",
"拿出（将来时，我）",
"sacar"
],
"sales": ["to go out; to turn out (you)",
"出去；结果（现在时，你）",
"salir"
],
"saltó": ["to jump (he/she, past)",
"跳（过去时，一次性，他/她/您）",
"saltar"
],
"saludaba": ["to greet (I/he/she, past, ongoing)",
"打招呼（过去时，持续或习惯，我／他/她/您）",
"saludar"
],
"salvar": ["to save",
"救（原形）",
"salvar"
],
"salvarías": ["to save (you, would)",
"救（条件式，你）",
"salvar"
],
"salve": ["to save (I/he/she, subjunctive)",
"救（虚拟式，我／他/她/您）",
"salvar"
],
"seamos": ["to be (we, subjunctive)",
"是（虚拟式，我们）",
"ser"
],
"seguid": ["to follow; to continue (you all, command)",
"跟着；继续（命令式，你们）",
"seguir"
],
"seguido": ["to follow; to continue (past participle)",
"跟着；继续（分词，已经）",
"seguir"
],
"seguiremos": ["to follow; to continue (we, will)",
"跟着；继续（将来时，我们）",
"seguir"
],
"seguiste": ["to follow; to continue (you, past)",
"跟着；继续（过去时，一次性，你）",
"seguir"
],
"sentarse": ["to sit; to suit",
"坐；（感觉）合适（后面连着 se）",
"sentar"
],
"sentarte": ["to sit; to suit",
"坐；（感觉）合适（后面连着 te）",
"sentar"
],
"senté": ["to sit; to suit (I, past)",
"坐；（感觉）合适（过去时，一次性，我）",
"sentar"
],
"sentó": ["to sit; to suit (he/she, past)",
"坐；（感觉）合适（过去时，一次性，他/她/您）",
"sentar"
],
"separemos": ["to separate (we, subjunctive)",
"分开（虚拟式，我们）",
"separar"
],
"seque": ["to dry (I/he/she, subjunctive)",
"弄干；枯萎（虚拟式，我／他/她/您）",
"secar"
],
"servía": ["to serve; to be useful (I/he/she, past, ongoing)",
"服务；有用（过去时，持续或习惯，我／他/她/您）",
"servir"
],
"serviría": ["to serve; to be useful (I/he/she, would)",
"服务；有用（条件式，我／他/她/您）",
"servir"
],
"siendo": ["to be (-ing form)",
"是（进行式，正在）",
"ser"
],
"sientan": ["to sit; to suit (they)",
"坐；（感觉）合适（现在时，他们）",
"sentar"
],
"siga": ["to follow; to continue (I/he/she, subjunctive)",
"跟着；继续（虚拟式，我／他/她/您）",
"seguir"
],
"simboliza": ["to symbolise (he/she)",
"象征（现在时，他/她/您）",
"simbolizar"
],
"sintiera": ["to feel; to be sorry (I/he/she, past subjunctive)",
"感觉；遗憾（虚拟式过去时，我／他/她/您）",
"sentir"
],
"sirvió": ["to serve; to be useful (he/she, past)",
"服务；有用（过去时，一次性，他/她/您）",
"servir"
],
"sobraba": ["to be left over (I/he/she, past, ongoing)",
"剩下（过去时，持续或习惯，我／他/她/您）",
"sobrar"
],
"sobrara": ["to be left over (I/he/she, past subjunctive)",
"剩下（虚拟式过去时，我／他/她/您）",
"sobrar"
],
"sobrevivía": ["to survive (I/he/she, past, ongoing)",
"存活（过去时，持续或习惯，我／他/她/您）",
"sobrevivir"
],
"solía": ["usually (do) (I/he/she, past, ongoing)",
"通常；常常（过去时，持续或习惯，我／他/她/您）",
"soler"
],
"soltarlos": ["to let go; to release",
"放开；放出（后面连着 los）",
"soltar"
],
"soltó": ["to let go; to release (he/she, past)",
"放开；放出（过去时，一次性，他/她/您）",
"soltar"
],
"solucionado": ["to solve (past participle)",
"解决（分词，已经）",
"solucionar"
],
"solucionan": ["to solve (they)",
"解决（现在时，他们）",
"solucionar"
],
"sonaba": ["to sound; to ring a bell (I/he/she, past, ongoing)",
"听起来；耳熟（过去时，持续或习惯，我／他/她/您）",
"sonar"
],
"sonriera": ["to smile (I/he/she, past subjunctive)",
"微笑（虚拟式过去时，我／他/她/您）",
"sonreír"
],
"sopla": ["to blow (he/she)",
"吹（现在时，他/她/您）",
"soplar"
],
"soportaba": ["to bear (I/he/she, past, ongoing)",
"忍受（过去时，持续或习惯，我／他/她/您）",
"soportar"
],
"sorprenderlo": ["to surprise",
"使惊讶（后面连着 lo）",
"sorprender"
],
"sorprendió": ["to surprise (he/she, past)",
"使惊讶（过去时，一次性，他/她/您）",
"sorprender"
],
"sospechaba": ["to suspect (I/he/she, past, ongoing)",
"怀疑（过去时，持续或习惯，我／他/她/您）",
"sospechar"
],
"sostiene": ["to maintain; to hold (he/she)",
"主张；支撑（现在时，他/她/您）",
"sostener"
],
"subía": ["to go up; to upload (I/he/she, past, ongoing)",
"上去；上传（过去时，持续或习惯，我／他/她/您）",
"subir"
],
"subiera": ["to go up; to upload (I/he/she, past subjunctive)",
"上去；上传（虚拟式过去时，我／他/她/您）",
"subir"
],
"subirse": ["to go up; to upload",
"上去；上传（后面连着 se）",
"subir"
],
"suele": ["usually (do) (he/she)",
"通常；常常（现在时，他/她/您）",
"soler"
],
"suelen": ["usually (do) (they)",
"通常；常常（现在时，他们）",
"soler"
],
"suéltalo": ["to let go; to release (you, command)",
"放开；放出（命令式，你，后面连着 lo）",
"soltar"
],
"suene": ["to sound; to ring a bell (I/he/she, subjunctive)",
"听起来；耳熟（虚拟式，我／他/她/您）",
"sonar"
],
"supera": ["to exceed; to get over (he/she)",
"超过；克服（现在时，他/她/您）",
"superar"
],
"supiera": ["to know (I/he/she, past subjunctive)",
"知道；会（虚拟式过去时，我／他/她/您）",
"saber"
],
"surgió": ["to arise (he/she, past)",
"出现（过去时，一次性，他/她/您）",
"surgir"
],
"suspender": ["to fail (an exam)",
"不及格（原形）",
"suspender"
],
"suspiró": ["to sigh (he/she, past)",
"叹气（过去时，一次性，他/她/您）",
"suspirar"
],
"susurra": ["to whisper (he/she)",
"小声说（现在时，他/她/您）",
"susurrar"
],
"susurramos": ["to whisper (we; we, past)",
"小声说（现在时，我们；过去时，一次性，我们）",
"susurrar"
],
"talado": ["to cut down (past participle)",
"砍伐（分词，已经）",
"talar"
],
"tape": ["to cover (I/he/she, subjunctive)",
"遮住（虚拟式，我／他/她/您）",
"tapar"
],
"tardara": ["to take (time) (I/he/she, past subjunctive)",
"花（时间）（虚拟式过去时，我／他/她/您）",
"tardar"
],
"tardaron": ["to take (time) (they, past)",
"花（时间）（过去时，一次性，他们）",
"tardar"
],
"tejer": ["to weave",
"编织（原形）",
"tejer"
],
"temían": ["to fear (they, past, ongoing)",
"害怕（过去时，持续或习惯，他们）",
"temer"
],
"tendrá": ["to have (he/she, will)",
"有（将来时，他/她/您）",
"tener"
],
"tendrán": ["to have (they, will)",
"有（将来时，他们）",
"tener"
],
"tendré": ["to have (I, will)",
"有（将来时，我）",
"tener"
],
"tendréis": ["to have (you all, will)",
"有（将来时，你们）",
"tener"
],
"tendría": ["to have (I/he/she, would)",
"有（条件式，我／他/她/您）",
"tener"
],
"tendríais": ["to have (you all, would)",
"有（条件式，你们）",
"tener"
],
"tendríamos": ["to have (we, would)",
"有（条件式，我们）",
"tener"
],
"tendrías": ["to have (you, would)",
"有（条件式，你）",
"tener"
],
"tengáis": ["to have (you all, subjunctive)",
"有（虚拟式，你们）",
"tener"
],
"teniendo": ["to have (-ing form)",
"有（进行式，正在）",
"tener"
],
"terminan": ["to finish (they)",
"结束（现在时，他们）",
"terminar"
],
"terminara": ["to finish (I/he/she, past subjunctive)",
"结束（虚拟式过去时，我／他/她/您）",
"terminar"
],
"timado": ["to rip off (past participle)",
"坑骗（分词，已经）",
"timar"
],
"tira": ["to throw; to dive (he/she)",
"扔；扑倒（现在时，他/她/您）",
"tirar"
],
"tiraba": ["to throw; to dive (I/he/she, past, ongoing)",
"扔；扑倒（过去时，持续或习惯，我／他/她/您）",
"tirar"
],
"tirado": ["to throw; to dive (past participle)",
"扔；扑倒（分词，已经）",
"tirar"
],
"tirara": ["to throw; to dive (I/he/she, past subjunctive)",
"扔；扑倒（虚拟式过去时，我／他/她/您）",
"tirar"
],
"tirarías": ["to throw; to dive (you, would)",
"扔；扑倒（条件式，你）",
"tirar"
],
"tocado": ["to touch; to play; to be one's turn (past participle)",
"碰；弹奏；轮到（分词，已经）",
"tocar"
],
"tomaré": ["to take; to have (food) (I, will)",
"拿；吃，喝（将来时，我）",
"tomar"
],
"tomarías": ["to take; to have (food) (you, would)",
"拿；吃，喝（条件式，你）",
"tomar"
],
"tomarlo": ["to take; to have (food)",
"拿；吃，喝（后面连着 lo）",
"tomar"
],
"trabajan": ["to work (they)",
"工作（现在时，他们）",
"trabajar"
],
"traducir": ["to translate",
"翻译（原形）",
"traducir"
],
"trajo": ["to bring (he/she, past)",
"带来（过去时，一次性，他/她/您）",
"traer"
],
"transmite": ["to convey; to pass on (he/she)",
"传达（现在时，他/她/您）",
"transmitir"
],
"transportan": ["to carry (they)",
"运送（现在时，他们）",
"transportar"
],
"tratarlos": ["to treat; to try",
"对待；讲的是（后面连着 los）",
"tratar"
],
"trataron": ["to treat; to try (they, past)",
"对待；讲的是（过去时，一次性，他们）",
"tratar"
],
"treparon": ["to climb (they, past)",
"爬（过去时，一次性，他们）",
"trepar"
],
"turna": ["to take turns (he/she)",
"轮流（现在时，他/她/您）",
"turnar"
],
"tuvieras": ["to have (you, past subjunctive)",
"有（虚拟式过去时，你）",
"tener"
],
"urge": ["to be urgent (he/she)",
"急需（现在时，他/她/您）",
"urgir"
],
"usan": ["to use (they)",
"用（现在时，他们）",
"usar"
],
"usarás": ["to use (you, will)",
"用（将来时，你）",
"usar"
],
"valían": ["to be worth (they, past, ongoing)",
"值（过去时，持续或习惯，他们）",
"valer"
],
"valoraba": ["to value (I/he/she, past, ongoing)",
"重视（过去时，持续或习惯，我／他/她/您）",
"valorar"
],
"vayamos": ["to go (we, subjunctive)",
"去（虚拟式，我们）",
"ir"
],
"veamos": ["to see (we, subjunctive)",
"看见（虚拟式，我们）",
"ver"
],
"veían": ["to see (they, past, ongoing)",
"看见（过去时，持续或习惯，他们）",
"ver"
],
"venció": ["to defeat (he/she, past)",
"战胜（过去时，一次性，他/她/您）",
"vencer"
],
"vendrá": ["to come (he/she, will)",
"来（将来时，他/她/您）",
"venir"
],
"vengas": ["to come (you, subjunctive)",
"来（虚拟式，你）",
"venir"
],
"verá": ["to see (he/she, will)",
"看见（将来时，他/她/您）",
"ver"
],
"verías": ["to see (you, would)",
"看见（条件式，你）",
"ver"
],
"vernos": ["to see",
"看见（后面连着 nos）",
"ver"
],
"verse": ["to see",
"看见（后面连着 se）",
"ver"
],
"viajó": ["to travel (he/she, past)",
"旅行（过去时，一次性，他/她/您）",
"viajar"
],
"vieran": ["to see (they, past subjunctive)",
"看见（虚拟式过去时，他们）",
"ver"
],
"vístete": ["to dress (you, command)",
"穿衣（命令式，你，后面连着 te）",
"vestir"
],
"viva": ["to live (I/he/she, subjunctive)",
"生活；住（虚拟式，我／他/她/您）",
"vivir"
],
"volviéramos": ["to return; to become (we, past subjunctive)",
"回来；变得（虚拟式过去时，我们）",
"volver"
],
"vota": ["to vote (he/she)",
"投票（现在时，他/她/您）",
"votar"
],
"vuelvan": ["to return; to become (they, subjunctive)",
"回来；变得（虚拟式，他们）",
"volver"
],
"absoluto": ["absolute (en absoluto: not at all)",
"绝对的（en absoluto：一点也不）"
],
"absurdo": ["absurd",
"荒唐的"
],
"aburrimiento": ["boredom",
"无聊"
],
"accesible": ["accessible",
"无障碍的"
],
"accidente": ["accident",
"意外，事故"
],
"acordeón": ["accordion",
"手风琴"
],
"acto": ["act (acto seguido: straight afterwards)",
"行为；幕（acto seguido：紧接着）"
],
"acueducto": ["aqueduct",
"引水渠"
],
"aerolínea": ["airline",
"航空公司"
],
"agente": ["officer",
"警官"
],
"agosto": ["August",
"八月"
],
"ajeno": ["someone else's",
"别人的"
],
"aleluya": ["hallelujah",
"谢天谢地"
],
"alma": ["soul",
"灵魂"
],
"aludido": ["(darse por aludido) to take the hint",
"（darse por aludido）听出是在说自己"
],
"américa": ["America",
"美洲"
],
"amor": ["love",
"爱"
],
"amplio": ["broad",
"大的，广泛的"
],
"anaranjado": ["orange-coloured",
"橘色的"
],
"anatomía": ["anatomy",
"解剖学"
],
"ánimo": ["mood; spirits",
"情绪；劲头"
],
"anticitera": ["Antikythera",
"安提基特拉"
],
"anuncio": ["advert",
"广告"
],
"aparato": ["device",
"装置"
],
"apellido": ["surname",
"姓"
],
"aposta": ["on purpose",
"故意"
],
"aproximadamente": ["approximately",
"大约"
],
"arce": ["maple",
"枫树"
],
"argel": ["Algiers",
"阿尔及尔"
],
"argumento": ["argument",
"论据，理由"
],
"arpón": ["harpoon",
"鱼叉"
],
"arranque": ["start, opening",
"开头"
],
"artificial": ["artificial",
"人工的"
],
"artista": ["artist",
"艺术家"
],
"asombroso": ["astonishing",
"惊人的"
],
"atajo": ["shortcut",
"捷径"
],
"atasco": ["traffic jam",
"堵车"
],
"atrevió": ["he/she dared",
"他/她敢于",
"atrever"
],
"aturdido": ["groggy",
"昏沉的"
],
"aurora": ["Aurora (name)",
"奥罗拉（人名）"
],
"ausencia": ["absence",
"缺少，不在"
],
"australia": ["Australia",
"澳大利亚"
],
"auténtico": ["genuine",
"真正的"
],
"autor": ["author",
"作者"
],
"aventura": ["adventure",
"冒险"
],
"avería": ["breakdown",
"故障"
],
"azar": ["chance (al azar: at random)",
"偶然（al azar：随手）"
],
"babilonio": ["Babylonian",
"巴比伦人"
],
"bajísimo": ["very low",
"极低的"
],
"baldosa": ["tile",
"瓷砖"
],
"balmis": ["Balmis (name)",
"巴尔米斯（人名）"
],
"balonazo": ["a hit with a ball",
"被球砸一下"
],
"bandada": ["flock",
"鸟群"
],
"bando": ["side, faction",
"一派"
],
"banquero": ["banker",
"银行家"
],
"bañador": ["swimsuit",
"泳衣"
],
"barco": ["ship",
"船"
],
"barranco": ["ravine",
"深谷"
],
"base": ["base (a base de: on the basis of)",
"基础（a base de：靠）"
],
"bastidores": ["(entre bastidores) backstage",
"（entre bastidores）后台"
],
"begoña": ["Begoña (name)",
"贝戈尼娅（人名）"
],
"belleza": ["beauty",
"美"
],
"bibliotecaria": ["librarian",
"图书管理员"
],
"biografía": ["life story",
"生平"
],
"bisonte": ["bison",
"野牛"
],
"bloque": ["block",
"块"
],
"bocina": ["horn",
"喇叭"
],
"boda": ["wedding",
"婚礼"
],
"bombo": ["bass drum",
"大鼓"
],
"borde": ["edge; rude person",
"边；没礼貌的人"
],
"brahmagupta": ["Brahmagupta (name)",
"婆罗摩笈多（人名）"
],
"brevedad": ["brevity",
"简短"
],
"breve": ["short",
"简短的"
],
"bronce": ["bronze",
"青铜"
],
"buceador": ["diver",
"潜水员"
],
"buey": ["ox",
"牛"
],
"bulo": ["hoax",
"假消息"
],
"caballería": ["chivalry (novelas de caballerías)",
"骑士（小说）"
],
"caballero": ["knight, gentleman",
"骑士；先生"
],
"cabezada": ["nap",
"打盹"
],
"cachivache": ["piece of junk",
"坛坛罐罐，小玩意儿"
],
"cajal": ["Cajal (name)",
"卡哈尔（人名）"
],
"cajón": ["drawer",
"抽屉"
],
"calendario": ["calendar",
"日历"
],
"cámara": ["camera",
"相机"
],
"camillo": ["Camillo (name)",
"卡米洛（人名）"
],
"caminata": ["long walk",
"长途步行"
],
"camisa": ["shirt",
"衬衫"
],
"campanario": ["bell tower",
"钟楼"
],
"canal": ["channel",
"频道"
],
"canario": ["Canary (from the Canary Islands)",
"加那利的"
],
"cantabria": ["Cantabria",
"坎塔布里亚"
],
"cañón": ["cannon",
"大炮"
],
"captura": ["screenshot; capture",
"截图"
],
"carece": ["he/she lacks",
"他/她缺少",
"carecer"
],
"caribe": ["Caribbean",
"加勒比"
],
"carpintero": ["carpenter",
"木匠"
],
"carrito": ["cart, pushchair",
"小车"
],
"cartailhac": ["Cartailhac (name)",
"卡尔塔亚克（人名）"
],
"cartógrafo": ["mapmaker",
"制图师"
],
"castaña": ["chestnut",
"栗子"
],
"casualmente": ["by coincidence",
"碰巧"
],
"catálogo": ["catalogue",
"目录"
],
"catorce": ["fourteen",
"十四"
],
"causa": ["cause",
"原因"
],
"cautivo": ["captive",
"俘虏"
],
"célebre": ["famous",
"著名的"
],
"célula": ["cell",
"细胞"
],
"ceremonia": ["ceremony",
"典礼"
],
"cero": ["zero",
"零"
],
"certeza": ["certainty",
"确信"
],
"cervantes": ["Cervantes (writer)",
"塞万提斯（作家）"
],
"chabris": ["Chabris (name)",
"查布利斯（人名）"
],
"chamusquina": ["singeing (oler a chamusquina: smell fishy)",
"焦味（oler a chamusquina：不对劲）"
],
"chasco": ["let-down",
"失望"
],
"chaval": ["kid",
"小孩，年轻人"
],
"chiste": ["joke",
"笑话"
],
"christopher": ["Christopher (name)",
"克里斯托弗（人名）"
],
"cicatriz": ["scar",
"疤"
],
"ciego": ["blind (a ciegas: blindly)",
"瞎的（a ciegas：摸黑）"
],
"cigüeña": ["stork",
"白鹳"
],
"cinturón": ["belt",
"带子，安全带"
],
"claqué": ["tap dancing",
"踢踏舞"
],
"clarito": ["nice and clear",
"清清楚楚的"
],
"clima": ["climate",
"气候"
],
"cobertura": ["signal, coverage",
"信号"
],
"cocido": ["stew",
"炖菜"
],
"codo": ["elbow (hablar por los codos: talk non-stop)",
"胳膊肘（hablar por los codos：话多）"
],
"colmo": ["(para colmo) to top it all",
"（para colmo）更糟的是"
],
"comedero": ["feeding bowl",
"喂食盆"
],
"comercial": ["commercial (centro comercial: shopping centre)",
"商业的（centro comercial：商场）"
],
"comerciante": ["merchant",
"商人"
],
"comienzo": ["beginning",
"开始"
],
"compañera": ["classmate (girl)",
"女同学"
],
"compañía": ["company",
"公司；剧团"
],
"comparación": ["comparison",
"比较，比喻"
],
"compensación": ["compensation",
"赔偿"
],
"conclusión": ["conclusion",
"结论"
],
"condición": ["condition",
"条件"
],
"confianza": ["trust",
"信任"
],
"confusión": ["confusion",
"误会，混淆"
],
"conocimiento": ["knowledge",
"知识"
],
"consciente": ["aware",
"意识到的"
],
"consonante": ["consonant",
"辅音"
],
"conspiranoico": ["conspiracy-minded",
"阴谋论的"
],
"constancia": ["perseverance",
"坚持"
],
"contexto": ["context",
"上下文"
],
"continuo": ["continuous",
"连续的"
],
"contradicción": ["contradiction",
"矛盾"
],
"contratiempo": ["setback",
"意外的麻烦"
],
"conversador": ["conversationalist",
"会聊天的人"
],
"copo": ["tuft of wool; flake",
"一团羊毛；一片"
],
"coqueto": ["cute, cosy",
"小巧可爱的"
],
"corazón": ["heart",
"心"
],
"cordón": ["cord",
"细绳"
],
"cordura": ["sanity",
"理智"
],
"correo": ["mail, email",
"邮件"
],
"corriente": ["electricity; current",
"电流"
],
"corroído": ["corroded",
"锈蚀的"
],
"cortesía": ["politeness",
"礼貌"
],
"coruña": ["(La) Coruña",
"拉科鲁尼亚"
],
"costa": ["coast; (a mi costa) at my expense",
"海岸；（a mi costa）靠我"
],
"costoso": ["costly, hard",
"费力的"
],
"creativo": ["creative",
"有创意的"
],
"cristal": ["glass",
"玻璃"
],
"crítica": ["criticism",
"批评"
],
"crítico": ["critic",
"批评者"
],
"cualidad": ["quality",
"品质"
],
"cuanta": ["the more",
"越……",
"cuanto"
],
"cubo": ["bin, bucket",
"桶"
],
"cuerdo": ["sane",
"神志清醒的"
],
"cueva": ["cave",
"洞窟"
],
"cultura": ["culture",
"文化"
],
"cuñado": ["brother-in-law",
"姐夫，妹夫，小舅子"
],
"cuyo": ["whose",
"……的（关系词）"
],
"dalí": ["Dalí (painter)",
"达利（画家）"
],
"daniel": ["Daniel (name)",
"丹尼尔（人名）"
],
"décima": ["tenth of a point",
"零点一分"
],
"defecto": ["flaw",
"缺点"
],
"defensiva": ["defensive",
"防御"
],
"delgado": ["thin",
"薄的，瘦的"
],
"dentado": ["toothed",
"有齿的"
],
"departamento": ["department",
"部门"
],
"descendiente": ["descendant",
"后代"
],
"desconcertante": ["baffling",
"令人困惑的"
],
"descubrimiento": ["discovery",
"发现"
],
"despisto": ["I throw off",
"我甩掉，骗过",
"despistar"
],
"desván": ["attic",
"阁楼"
],
"deuda": ["debt",
"债"
],
"diferencia": ["difference",
"区别"
],
"digno": ["worthy",
"值得的"
],
"dilema": ["dilemma",
"两难"
],
"discusión": ["argument",
"争论"
],
"diverso": ["various",
"各种各样的"
],
"documento": ["document",
"文档"
],
"dudoso": ["doubtful",
"不确定的"
],
"duende": ["spirit, magic (in art)",
"魂，打动人的力量"
],
"eclipse": ["eclipse",
"日食，月食"
],
"ecuador": ["equator",
"赤道"
],
"efecto": ["effect",
"效应"
],
"egipto": ["Egypt",
"埃及"
],
"ejem": ["ahem",
"咳咳"
],
"eladio": ["Eladio (name)",
"埃拉迪奥（人名）"
],
"eléctrico": ["electric",
"电动的"
],
"elizabeth": ["Elizabeth (name)",
"伊丽莎白（人名）"
],
"elogio": ["praise",
"赞美"
],
"elvira": ["Elvira (name)",
"埃尔维拉（人名）"
],
"embarazoso": ["embarrassing",
"令人尴尬的"
],
"émile": ["Émile (name)",
"埃米尔（人名）"
],
"emoción": ["emotion",
"感情"
],
"empedrado": ["paved",
"铺了石头的"
],
"empresario": ["businessman",
"商人，企业家"
],
"empresa": ["company",
"公司"
],
"energía": ["energy",
"力气，能量"
],
"enero": ["January",
"一月"
],
"enfermera": ["nurse",
"护士"
],
"engranaje": ["gear",
"齿轮"
],
"entrenador": ["coach",
"教练"
],
"entretanto": ["meanwhile",
"在此期间"
],
"enunciado": ["wording of a question",
"题目"
],
"envejecido": ["aged",
"变老的，过时的"
],
"eñe": ["the letter ñ",
"字母 ñ"
],
"escalera": ["stairs",
"楼梯"
],
"escalofrío": ["shiver",
"哆嗦"
],
"escaloncito": ["little step",
"小台阶"
],
"escoba": ["broom",
"扫帚"
],
"escritorio": ["desk",
"书桌"
],
"escudero": ["squire",
"侍从"
],
"escultura": ["sculpture",
"雕像"
],
"esfera": ["sphere",
"球体"
],
"esfuerzo": ["effort",
"努力"
],
"espacial": ["space (adj.)",
"太空的"
],
"espacio": ["space",
"空间；一段时间"
],
"espectáculo": ["show",
"表演"
],
"espectador": ["spectator",
"观众"
],
"espíritu": ["spirit",
"精神"
],
"estafador": ["swindler",
"骗子"
],
"estantería": ["bookcase",
"书架"
],
"estribillo": ["chorus (of a song)",
"副歌"
],
"estrictamente": ["strictly",
"严格地"
],
"expedición": ["expedition",
"远征队"
],
"experiencia": ["experience",
"经验"
],
"experimento": ["experiment",
"实验"
],
"experto": ["expert",
"专家"
],
"extinción": ["extinction",
"灭绝"
],
"extranjero": ["foreign",
"外国的"
],
"extremo": ["extreme",
"极端"
],
"facilísimo": ["very easy",
"特别容易的"
],
"factura": ["bill",
"账单"
],
"faena": ["nuisance; job",
"倒霉事；活儿"
],
"fantasma": ["ghost",
"鬼"
],
"faro": ["lighthouse",
"灯塔"
],
"fecha": ["date",
"日期"
],
"feo": ["ugly",
"丑的"
],
"fibra": ["fibre (tocar la fibra: touch deeply)",
"纤维（tocar la fibra：触动内心）"
],
"fidelidad": ["loyalty",
"忠诚"
],
"fiel": ["faithful",
"忠实的"
],
"filipinas": ["Philippines",
"菲律宾"
],
"filosofía": ["philosophy",
"哲学"
],
"filtro": ["filter",
"滤镜"
],
"fino": ["fine",
"精细的"
],
"flaco": ["skinny",
"瘦的"
],
"florencia": ["Florence",
"佛罗伦萨"
],
"folio": ["sheet of paper",
"一页纸"
],
"fórmula": ["formula",
"配方"
],
"fortuna": ["fortune",
"一大笔钱"
],
"francamente": ["frankly",
"实在，坦白地"
],
"francia": ["France",
"法国"
],
"francisco": ["Francisco (name)",
"弗朗西斯科（人名）"
],
"franqueza": ["frankness",
"坦率"
],
"frasco": ["jar",
"瓶子"
],
"frecuente": ["frequent",
"常见的"
],
"fresco": ["fresh",
"新鲜的"
],
"fuerza": ["strength",
"力气"
],
"función": ["performance; function",
"演出；作用"
],
"furgoneta": ["van",
"小货车"
],
"gabardina": ["raincoat",
"风衣"
],
"garabato": ["scrawl",
"乱涂乱画"
],
"gasolina": ["petrol",
"汽油"
],
"gasto": ["expense",
"费用"
],
"generación": ["generation",
"一代人"
],
"gerardus": ["Gerardus (name)",
"杰拉杜斯（人名）"
],
"gimnasio": ["gym",
"健身房"
],
"gn": ["the letters gn",
"字母 gn"
],
"golf": ["golf",
"高尔夫"
],
"golgi": ["Golgi (name)",
"高尔基（人名）"
],
"golondrina": ["swallow",
"燕子"
],
"gomera": ["(La) Gomera",
"戈梅拉岛"
],
"gorila": ["gorilla",
"大猩猩"
],
"goteo": ["dripping (riego por goteo)",
"滴（riego por goteo：滴灌）"
],
"gotera": ["leak",
"漏水"
],
"grabación": ["recording",
"录像"
],
"grado": ["degree",
"度"
],
"gráfico": ["vivid",
"形象的"
],
"griego": ["Greek",
"希腊的"
],
"groenlandia": ["Greenland",
"格陵兰"
],
"guiso": ["stew",
"炖菜"
],
"habitante": ["inhabitant",
"居民"
],
"hablante": ["speaker",
"说话人"
],
"hallazgo": ["find, stroke of genius",
"发现，妙笔"
],
"haylo": ["there is one (haberlo, haylo)",
"有的（haberlo, haylo）",
"haber"
],
"herencia": ["inheritance",
"遗产"
],
"hermoso": ["beautiful",
"美丽的"
],
"héroe": ["hero",
"英雄"
],
"herramienta": ["tool",
"工具"
],
"hidalgo": ["gentleman (of old Spain)",
"绅士（旧时）"
],
"hierbabuena": ["mint",
"薄荷"
],
"hierro": ["iron (quitar hierro: play down)",
"铁（quitar hierro：大事化小）"
],
"hoja": ["leaf; sheet",
"叶子；纸"
],
"homologado": ["certified",
"认证合格的"
],
"horroroso": ["hideous",
"丑极了的"
],
"hueco": ["gap",
"空位"
],
"huérfano": ["orphan",
"孤儿"
],
"humanidad": ["humanity",
"人类"
],
"humedad": ["damp",
"潮气"
],
"imagen": ["image",
"图像"
],
"imaginación": ["imagination",
"想象"
],
"imaginario": ["imaginary",
"想象的"
],
"impaciente": ["impatient",
"没耐心的"
],
"impecable": ["flawless",
"无可挑剔的"
],
"imprenta": ["printing",
"印刷"
],
"incendio": ["fire",
"火灾"
],
"incluido": ["included",
"包含的"
],
"incompleto": ["incomplete",
"不完整的"
],
"independiente": ["independent",
"独立的"
],
"indignado": ["outraged",
"气愤的"
],
"indignante": ["outrageous",
"气人的"
],
"indiscreción": ["indiscretion",
"冒昧"
],
"infiel": ["unfaithful",
"不忠实的"
],
"infinito": ["infinite",
"无限的"
],
"ingenioso": ["ingenious",
"巧妙的"
],
"injusto": ["unfair",
"不公平的"
],
"inmediato": ["immediate",
"马上的"
],
"inmejorable": ["unbeatable",
"再好不过的"
],
"inquietante": ["unsettling",
"令人不安的"
],
"inseguridad": ["insecurity",
"没把握"
],
"inspector": ["inspector",
"检查员"
],
"instituto": ["secondary school",
"中学"
],
"intacto": ["intact",
"完好的"
],
"inteligencia": ["intelligence",
"智能，聪明"
],
"interés": ["interest",
"兴趣；利息"
],
"intimidad": ["privacy",
"隐私"
],
"inútil": ["useless",
"没用的"
],
"investigador": ["researcher",
"研究人员"
],
"ironía": ["irony",
"反话，讽刺"
],
"isla": ["island",
"岛"
],
"jarrón": ["vase",
"花瓶"
],
"javier": ["Javier (name)",
"哈维尔（人名）"
],
"jefe": ["boss",
"老板"
],
"jersey": ["jumper",
"毛衣"
],
"jirafa": ["giraffe",
"长颈鹿"
],
"joya": ["jewel",
"珠宝，宝贝"
],
"justicia": ["justice",
"公道"
],
"labio": ["lip",
"嘴唇"
],
"lágrima": ["tear",
"眼泪"
],
"lamentablemente": ["unfortunately",
"很遗憾"
],
"lamento": ["I'm sorry",
"我很遗憾",
"lamentar"
],
"lastre": ["ballast, baggage",
"包袱"
],
"lata": ["tin",
"罐头"
],
"lavadora": ["washing machine",
"洗衣机"
],
"lección": ["lesson",
"教训，课"
],
"lector": ["reader",
"读者"
],
"lepanto": ["Lepanto",
"勒班陀"
],
"letrero": ["sign",
"招牌"
],
"ley": ["law",
"法律"
],
"liadísimo": ["snowed under",
"忙疯了的"
],
"libreta": ["notebook",
"本子"
],
"libretita": ["little notebook",
"小本子"
],
"licencia": ["licence, liberty",
"自由发挥"
],
"límite": ["limit",
"界限，局限"
],
"limonada": ["lemonade",
"柠檬水"
],
"lingüista": ["linguist",
"语言学家"
],
"líquido": ["liquid",
"液体"
],
"listón": ["bar, standard",
"标准，门槛"
],
"literalmente": ["literally",
"按字面"
],
"llanto": ["crying",
"哭声"
],
"local": ["premises",
"店铺"
],
"loco": ["mad",
"疯的"
],
"loftus": ["Loftus (name)",
"洛夫特斯（人名）"
],
"lomo": ["spine (of a book)",
"书脊"
],
"luminoso": ["bright",
"明亮的"
],
"lunario": ["“moonary” (a made-up word)",
"“月历子”（编出来的词）"
],
"magnífico": ["magnificent",
"极好的"
],
"maletín": ["briefcase",
"公文包"
],
"mancha": ["stain",
"污渍"
],
"manivela": ["handle, crank",
"手柄"
],
"manuel": ["Manuel (name)",
"曼努埃尔（人名）"
],
"mapa": ["map",
"地图"
],
"maquinista": ["train driver",
"火车司机"
],
"marcelino": ["Marcelino (name)",
"马塞利诺（人名）"
],
"maría": ["María (name)",
"玛丽亚（人名）"
],
"marinero": ["sailor; (tela marinera) something else",
"水手；（tela marinera）不得了"
],
"matiz": ["nuance",
"细微差别"
],
"mea": ["(mea culpa) my fault",
"（mea culpa）是我的错"
],
"mediador": ["mediator",
"调解人"
],
"melodía": ["melody",
"旋律"
],
"mente": ["mind",
"头脑"
],
"mercator": ["Mercator (name)",
"墨卡托（人名）"
],
"mérito": ["merit",
"功劳，本事"
],
"método": ["method",
"方法"
],
"mías": ["mine",
"我的（复数）",
"mío"
],
"microscopio": ["microscope",
"显微镜"
],
"mili": ["military service",
"兵役"
],
"mínimo": ["least",
"最少的"
],
"misterioso": ["mysterious",
"神秘的"
],
"modesto": ["modest",
"普通的，谦虚的"
],
"molestia": ["bother",
"麻烦"
],
"monstruo": ["monster",
"怪物"
],
"monumento": ["monument",
"名胜"
],
"mote": ["nickname",
"外号"
],
"motivo": ["reason",
"原因"
],
"moto": ["motorbike",
"摩托车"
],
"mudanza": ["move (of house)",
"搬家"
],
"muestra": ["sample",
"样本"
],
"murmullo": ["murmur",
"嘀咕声"
],
"muro": ["wall",
"墙"
],
"narrador": ["narrator",
"讲故事的人"
],
"navegación": ["sailing",
"航行"
],
"necesario": ["necessary",
"必要的"
],
"negativo": ["negative",
"否定的"
],
"neurociencia": ["neuroscience",
"神经科学"
],
"nh": ["the letters nh",
"字母 nh"
],
"novela": ["novel",
"小说"
],
"noventa": ["ninety",
"九十"
],
"obligatorio": ["compulsory",
"强制的"
],
"observación": ["observation",
"观察"
],
"octubre": ["October",
"十月"
],
"oferta": ["offer",
"优惠，提议"
],
"oficio": ["trade, craft",
"行当，手艺"
],
"olivo": ["olive tree",
"橄榄树"
],
"ópera": ["opera",
"歌剧"
],
"oportunamente": ["conveniently",
"恰好"
],
"optimista": ["optimist",
"乐观的"
],
"orbital": ["orbital",
"轨道的"
],
"orden": ["order",
"秩序"
],
"orfanato": ["orphanage",
"孤儿院"
],
"orientadora": ["school counsellor",
"辅导老师"
],
"origen": ["origin",
"来源"
],
"ostras": ["gosh, crikey",
"哎呀"
],
"otoño": ["autumn",
"秋天"
],
"oxidado": ["rusty",
"生锈的"
],
"oyente": ["listener",
"听众"
],
"pacífico": ["Pacific",
"太平洋"
],
"pacto": ["deal",
"约定"
],
"palencia": ["Palencia",
"帕伦西亚"
],
"pálido": ["pale",
"苍白的"
],
"paliza": ["beating; exhausting thing",
"一顿打；累人的事"
],
"panadero": ["baker",
"面包师"
],
"pantuflas": ["slippers",
"拖鞋（复数）",
"pantufla"
],
"paño": ["cloth",
"布"
],
"papeleo": ["paperwork",
"手续"
],
"paradójicamente": ["paradoxically",
"矛盾的是"
],
"pared": ["wall",
"墙"
],
"participante": ["participant",
"参与者"
],
"partidazo": ["great match",
"精彩比赛"
],
"pascuas": ["(y santas pascuas) and that's that",
"（y santas pascuas）就这么完了"
],
"patada": ["kick",
"一脚"
],
"patrimonio": ["heritage",
"遗产"
],
"pausa": ["pause",
"停顿"
],
"pecador": ["sinner",
"罪人"
],
"pecas": ["you are guilty of being (pecas de)",
"你有点过于（pecas de）",
"pecar"
],
"pecho": ["chest",
"胸口"
],
"pedal": ["pedal",
"脚踏板"
],
"pelearse": ["to fight",
"吵架",
"pelear"
],
"pensamiento": ["thought",
"想法"
],
"pereza": ["laziness",
"懒惰"
],
"perezoso": ["lazy",
"懒人"
],
"periodista": ["journalist",
"记者"
],
"perjuicio": ["harm (sin perjuicio de: without prejudice to)",
"损害（sin perjuicio de：不影响）"
],
"pescador": ["fisherman",
"渔民"
],
"piedra": ["stone",
"石头"
],
"piel": ["skin",
"皮"
],
"pintarrajeado": ["scribbled on",
"被乱涂的"
],
"pintura": ["painting; paint",
"画；颜料"
],
"pío": ["(no decir ni pío) not a word",
"（no decir ni pío）一声不吭"
],
"piropo": ["compliment",
"夸奖"
],
"placa": ["plaque",
"牌子"
],
"pleno": ["council meeting",
"市议会全体会议"
],
"poeta": ["poet",
"诗人"
],
"polar": ["polar",
"极地的"
],
"policía": ["police",
"警察"
],
"póliza": ["insurance policy",
"保险单"
],
"porqué": ["reason why",
"原因"
],
"portal": ["entrance hall",
"楼门口"
],
"posibilidad": ["possibility",
"可能性"
],
"postura": ["position",
"立场"
],
"precisamente": ["precisely",
"正是"
],
"prejuicio": ["prejudice",
"偏见"
],
"prensa": ["press",
"报刊；名声"
],
"prioridad": ["priority",
"优先"
],
"procedente": ["coming from",
"来自"
],
"prodigioso": ["marvellous",
"神奇的"
],
"producto": ["product",
"产品"
],
"progreso": ["progress",
"进步"
],
"prudente": ["cautious",
"谨慎的"
],
"psicólogo": ["psychologist",
"心理学家"
],
"publicidad": ["advertising",
"广告"
],
"puerto": ["harbour",
"港口"
],
"puñado": ["handful",
"一把"
],
"puño": ["fist (de mi puño y letra: in my own hand)",
"拳头（de mi puño y letra：亲笔）"
],
"quid": ["crux",
"关键"
],
"quiénes": ["who",
"谁（复数）",
"quién"
],
"quieto": ["still",
"不动的"
],
"quijote": ["Quixote",
"吉诃德"
],
"quinto": ["fifth",
"第五"
],
"rabo": ["tail",
"尾巴"
],
"ramita": ["sprig",
"小枝"
],
"ramón": ["Ramón (name)",
"拉蒙（人名）"
],
"rampa": ["ramp",
"坡道"
],
"rapidez": ["speed",
"快速"
],
"rastro": ["trail",
"痕迹"
],
"raya": ["line (pasarse de la raya: go too far)",
"线（pasarse de la raya：过分）"
],
"razonable": ["reasonable",
"合理的"
],
"rechoncho": ["tubby",
"圆滚滚的"
],
"recién": ["newly",
"刚刚"
],
"red": ["net, network",
"网"
],
"reencarnación": ["reincarnation",
"转世"
],
"regazo": ["lap",
"膝头"
],
"relato": ["story",
"叙述"
],
"reseña": ["review",
"评价"
],
"residencia": ["(old people's) home",
"养老院"
],
"resignación": ["resignation",
"无可奈何"
],
"respeto": ["respect",
"尊重"
],
"restaurador": ["restorer",
"修复师"
],
"resto": ["rest",
"其余"
],
"revisión": ["review",
"复查"
],
"ridículo": ["ridiculous (quedar en ridículo: look a fool)",
"可笑的（quedar en ridículo：出丑）"
],
"riman": ["they rhyme",
"它们押韵",
"rimar"
],
"risita": ["giggle",
"轻笑"
],
"rodeo": ["detour (andarse con rodeos: beat about the bush)",
"绕弯"
],
"romano": ["Roman",
"罗马的"
],
"rueda": ["wheel",
"轮子"
],
"ruedita": ["little wheel",
"小轮子"
],
"rumbo": ["course, bearing",
"航向"
],
"sabio": ["wise person",
"有智慧的人"
],
"salchicha": ["sausage",
"香肠"
],
"salón": ["living room",
"客厅"
],
"salvador": ["Salvador (name)",
"萨尔瓦多（人名）"
],
"sancho": ["Sancho (name)",
"桑丘（人名）"
],
"sanz": ["Sanz (name)",
"桑斯（人名）"
],
"sarpullido": ["rash",
"疹子"
],
"sautuola": ["Sautuola (name)",
"索图奥拉（人名）"
],
"seguidor": ["follower",
"粉丝"
],
"seguridad": ["safety",
"安全"
],
"sencillo": ["simple",
"简单的"
],
"séptimo": ["seventh",
"第七"
],
"seriedad": ["seriousness",
"严肃"
],
"sifr": ["sifr (Arabic: empty)",
"sifr（阿拉伯语：空）"
],
"signo": ["sign",
"符号"
],
"silbador": ["whistler",
"吹口哨的人"
],
"silla": ["chair",
"椅子"
],
"simbólico": ["token, symbolic",
"象征性的"
],
"símbolo": ["symbol",
"象征"
],
"similar": ["similar",
"相似的"
],
"simons": ["Simons (name)",
"西蒙斯（人名）"
],
"sinceridad": ["honesty",
"坦诚"
],
"sincero": ["sincere",
"真诚的"
],
"social": ["social",
"社会的"
],
"soldado": ["soldier",
"士兵"
],
"solemne": ["solemn",
"严肃的"
],
"sonido": ["sound",
"声音"
],
"sordina": ["mute (for instruments)",
"消音器"
],
"sospechoso": ["suspicious",
"可疑的"
],
"sótano": ["basement",
"地下室"
],
"sudor": ["sweat",
"汗"
],
"supermercado": ["supermarket",
"超市"
],
"suya": ["his, hers, yours, theirs",
"他/她/您的（阴性）",
"suyo"
],
"talento": ["talent",
"天赋"
],
"taller": ["workshop",
"修车铺，工作坊"
],
"tapia": ["wall",
"围墙"
],
"tarea": ["task",
"任务"
],
"taza": ["cup",
"杯子"
],
"techo": ["ceiling",
"天花板"
],
"teclado": ["keyboard",
"键盘"
],
"técnica": ["technique",
"技巧"
],
"tedio": ["tedium",
"乏味"
],
"tedioso": ["tedious",
"枯燥的"
],
"teletrabajo": ["working from home",
"在家办公"
],
"temblón": ["shaky",
"颤抖的"
],
"temblorosa": ["trembling",
"颤抖的",
"tembloroso"
],
"tendencia": ["trend",
"趋势"
],
"teoría": ["theory",
"理论"
],
"terminal": ["terminal",
"航站楼"
],
"terreno": ["ground (tantear el terreno: test the waters)",
"地面（tantear el terreno：探口风）"
],
"terror": ["horror",
"恐怖"
],
"tesoro": ["treasure",
"宝贝"
],
"testigo": ["witness",
"证人"
],
"tibio": ["lukewarm",
"温热的"
],
"tinción": ["staining",
"染色"
],
"tipo": ["type (aguantar el tipo: keep one's composure)",
"类型（aguantar el tipo：稳住）"
],
"tomás": ["Tomás (name)",
"托马斯（人名）"
],
"tono": ["tone",
"音调"
],
"tonto": ["silly",
"傻的"
],
"tope": ["cap, limit",
"上限"
],
"torpe": ["clumsy",
"笨拙的"
],
"touché": ["touché",
"说得对，算你赢"
],
"trasto": ["piece of junk",
"破烂"
],
"trecho": ["stretch, distance",
"一段距离"
],
"tremendo": ["tremendous",
"惊人的"
],
"tripa": ["tummy",
"肚子"
],
"tripulación": ["crew",
"机组"
],
"turista": ["tourist",
"游客"
],
"turístico": ["tourist (adj.)",
"旅游的"
],
"u": ["or (before o-, ho-)",
"或者（在 o-、ho- 前）",
"o"
],
"unanimidad": ["unanimity",
"一致通过"
],
"unesco": ["Unesco",
"联合国教科文组织"
],
"ustedes": ["you (all, polite)",
"您几位"
],
"valentía": ["bravery",
"勇敢"
],
"valiente": ["brave",
"勇敢的"
],
"vasito": ["little glass",
"小杯"
],
"veintidós": ["twenty-two",
"二十二"
],
"veintitrés": ["twenty-three",
"二十三"
],
"verso": ["line of poetry",
"诗句"
],
"vértigo": ["dizziness",
"眩晕，发怵"
],
"veterano": ["senior, veteran",
"资历最老的"
],
"viajero": ["traveller",
"旅客"
],
"viga": ["beam",
"房梁"
],
"villacana": ["Villacana (the town without its ñ)",
"维亚卡纳（没有 ñ 的镇名）"
],
"villacaña": ["Villacaña (invented town)",
"维亚卡尼亚（虚构的镇）"
],
"virtud": ["virtue",
"优点"
],
"viruela": ["smallpox",
"天花"
],
"vocación": ["vocation",
"志向"
],
"vocal": ["vowel",
"元音"
],
"volandas": ["(en volandas) lifted up",
"（en volandas）抬着"
],
"volumen": ["volume",
"音量；卷，册"
],
"voluntario": ["volunteer",
"志愿者"
],
"web": ["website",
"网站"
],
"x": ["X",
"X"
],
"zendal": ["Zendal (name)",
"森达尔（人名）"
],
"zorro": ["fox",
"狐狸"
],
"descuéntemelos": ["knock them off (the price) for me",
"请给我扣掉",
"descontar"
],
"caérsele": ["to fall from him/her",
"从他/她手里掉下",
"caer"
],
"cayéndosenos": ["falling on us",
"掉到我们头上",
"caer"
],
"apareciendo": ["appearing",
"出现",
"aparecer"
],
"critica": ["he/she criticises; criticise!",
"批评",
"criticar"
],
"genera": ["it generates",
"产生",
"generar"
],
"nacido": ["born",
"出生的",
"nacer"
],
"sucedido": ["happened",
"发生了",
"suceder"
],
"bebé": ["baby",
"宝宝"
],
"frase": ["sentence",
"句子"
],
"frases": ["sentences",
"句子（复数）",
"frase"
],
"intereses": ["interest (money)",
"利息",
"interés"
],
"refranes": ["proverbs",
"谚语（复数）",
"refrán"
],
"temblona": ["shaky",
"颤抖的",
"temblón"
],
"verdadero": ["true",
"真实的"
],
"abandonado": ["to abandon (past participle)",
"抛弃（分词，已经）",
"abandonar"
],
"abras": ["to open (you, subjunctive)",
"打开（虚拟式，你）",
"abrir"
],
"abrieron": ["to open (they, past)",
"打开（过去时，一次性，他们）",
"abrir"
],
"abrirlos": ["to open",
"打开（后面连着 los）",
"abrir"
],
"aburrías": ["to bore; to get bored (you, past, ongoing)",
"使无聊；觉得无聊（过去时，持续或习惯，你）",
"aburrir"
],
"aburrirme": ["to bore; to get bored",
"使无聊；觉得无聊（后面连着 me）",
"aburrir"
],
"aburriste": ["to bore; to get bored (you, past)",
"使无聊；觉得无聊（过去时，一次性，你）",
"aburrir"
],
"acabarán": ["to finish (they, will)",
"结束；做完（将来时，他们）",
"acabar"
],
"acabas": ["to finish (you)",
"结束；做完（现在时，你）",
"acabar"
],
"aceptarías": ["to accept (you, would)",
"接受（条件式，你）",
"aceptar"
],
"acercando": ["to bring near; to come closer (-ing form)",
"靠近（进行式，正在）",
"acercar"
],
"acertando": ["to get right (-ing form)",
"答对；猜中（进行式，正在）",
"acertar"
],
"achacarlo": ["to put down to",
"归咎于（后面连着 lo）",
"achacar"
],
"aclaró": ["to clear up (he/she, past)",
"弄清楚（过去时，一次性，他/她/您）",
"aclarar"
],
"aconsejaba": ["to advise (I/he/she, past, ongoing)",
"建议（过去时，持续或习惯，我／他/她/您）",
"aconsejar"
],
"acordamos": ["to agree; to remember (acordarse) (we; we, past)",
"约定；记得（acordarse）（现在时，我们；过去时，一次性，我们）",
"acordar"
],
"acorta": ["to shorten (he/she)",
"缩短（现在时，他/她/您）",
"acortar"
],
"acostábamos": ["to put to bed; to go to bed (we, past, ongoing)",
"让睡；上床睡觉（过去时，持续或习惯，我们）",
"acostar"
],
"activan": ["to activate (they)",
"激活（现在时，他们）",
"activar"
],
"actuaron": ["to act (they, past)",
"表演；行动（过去时，一次性，他们）",
"actuar"
],
"acudirías": ["to turn to (you, would)",
"求助于（条件式，你）",
"acudir"
],
"acusó": ["to accuse (he/she, past)",
"指责；指控（过去时，一次性，他/她/您）",
"acusar"
],
"admita": ["to admit; to allow (I/he/she, subjunctive)",
"承认；允许（虚拟式，我／他/她/您）",
"admitir"
],
"admite": ["to admit; to allow (he/she)",
"承认；允许（现在时，他/她/您）",
"admitir"
],
"afecta": ["to affect (he/she)",
"影响（现在时，他/她/您）",
"afectar"
],
"afinaba": ["to sharpen; to tune (I/he/she, past, ongoing)",
"使更灵敏；调音（过去时，持续或习惯，我／他/她/您）",
"afinar"
],
"afirmarlo": ["to claim",
"断言（后面连着 lo）",
"afirmar"
],
"agradecían": ["to thank; to appreciate (they, past, ongoing)",
"感谢（过去时，持续或习惯，他们）",
"agradecer"
],
"aguantáis": ["to put up with; to last (you all)",
"忍受；坚持（现在时，你们）",
"aguantar"
],
"aguantando": ["to put up with; to last (-ing form)",
"忍受；坚持（进行式，正在）",
"aguantar"
],
"aguantar": ["to put up with; to last",
"忍受；坚持（原形）",
"aguantar"
],
"aguante": ["to put up with; to last (I/he/she, subjunctive)",
"忍受；坚持（虚拟式，我／他/她/您）",
"aguantar"
],
"aguanté": ["to put up with; to last (I, past)",
"忍受；坚持（过去时，一次性，我）",
"aguantar"
],
"ahorcan": ["to hang (they)",
"绞死（现在时，他们）",
"ahorcar"
],
"ahorraba": ["to save (I/he/she, past, ongoing)",
"节省（过去时，持续或习惯，我／他/她/您）",
"ahorrar"
],
"ahorrado": ["to save (past participle)",
"节省（分词，已经）",
"ahorrar"
],
"ahorro": ["to save (I)",
"节省（现在时，我）",
"ahorrar"
],
"alegráis": ["to make happy (you all)",
"使高兴（现在时，你们）",
"alegrar"
],
"alzó": ["to raise (he/she, past)",
"抬高（过去时，一次性，他/她/您）",
"alzar"
],
"amanece": ["to dawn; to wake up (he/she)",
"天亮；醒来时（现在时，他/她/您）",
"amanecer"
],
"amaneció": ["to dawn; to wake up (he/she, past)",
"天亮；醒来时（过去时，一次性，他/她/您）",
"amanecer"
],
"andan": ["to walk (they)",
"走路（现在时，他们）",
"andar"
],
"andarme": ["to walk",
"走路（后面连着 me）",
"andar"
],
"andarse": ["to walk",
"走路（后面连着 se）",
"andar"
],
"ando": ["to walk (I)",
"走路（现在时，我）",
"andar"
],
"animar": ["to encourage; to feel like",
"鼓励；愿意试试（原形）",
"animar"
],
"anuncia": ["to announce (he/she)",
"宣布（现在时，他/她/您）",
"anunciar"
],
"anunciaba": ["to announce (I/he/she, past, ongoing)",
"宣布（过去时，持续或习惯，我／他/她/您）",
"anunciar"
],
"anunciaban": ["to announce (they, past, ongoing)",
"宣布（过去时，持续或习惯，他们）",
"anunciar"
],
"anunciar": ["to announce",
"宣布（原形）",
"anunciar"
],
"añadí": ["to add (I, past)",
"加上（过去时，一次性，我）",
"añadir"
],
"añadía": ["to add (I/he/she, past, ongoing)",
"加上（过去时，持续或习惯，我／他/她/您）",
"añadir"
],
"añadían": ["to add (they, past, ongoing)",
"加上（过去时，持续或习惯，他们）",
"añadir"
],
"apartado": ["to set aside (past participle)",
"挪开；留出（分词，已经）",
"apartar"
],
"aplastar": ["to flatten",
"压扁（原形）",
"aplastar"
],
"aplaudía": ["to clap (I/he/she, past, ongoing)",
"鼓掌（过去时，持续或习惯，我／他/她/您）",
"aplaudir"
],
"aplaudió": ["to clap (he/she, past)",
"鼓掌（过去时，一次性，他/她/您）",
"aplaudir"
],
"aplaudir": ["to clap",
"鼓掌（原形）",
"aplaudir"
],
"aportó": ["to contribute (he/she, past)",
"贡献（过去时，一次性，他/她/您）",
"aportar"
],
"aprendí": ["to learn (I, past)",
"学习（过去时，一次性，我）",
"aprender"
],
"apriete": ["to squeeze (I/he/she, subjunctive)",
"握紧；按（虚拟式，我／他/她/您）",
"apretar"
],
"aprobar": ["to pass (an exam)",
"及格（原形）",
"aprobar"
],
"aprovechado": ["to make the most of (past participle)",
"利用（分词，已经）",
"aprovechar"
],
"apuntaba": ["to write down; to sign up (I/he/she, past, ongoing)",
"记下；报名（过去时，持续或习惯，我／他/她/您）",
"apuntar"
],
"apuntan": ["to write down; to sign up (they)",
"记下；报名（现在时，他们）",
"apuntar"
],
"apuntar": ["to write down; to sign up",
"记下；报名（原形）",
"apuntar"
],
"apuntarse": ["to write down; to sign up",
"记下；报名（后面连着 se）",
"apuntar"
],
"apúntelo": ["to write down; to sign up (he/she, command)",
"记下；报名（命令式，他/她/您，后面连着 lo）",
"apuntar"
],
"archivar": ["to file away",
"存档（原形）",
"archivar"
],
"arreglada": ["to fix (past participle)",
"修理（分词，已经）",
"arreglar"
],
"arrepentiste": ["to regret (you, past)",
"后悔（过去时，一次性，你）",
"arrepentir"
],
"asa": ["to roast (he/she)",
"烤（现在时，他/她/您）",
"asar"
],
"asegurarlo": ["to assure; to make sure",
"保证；确认（后面连着 lo）",
"asegurar"
],
"asoma": ["to look out; to show (he/she)",
"探出（现在时，他/她/您）",
"asomar"
],
"asumo": ["to accept; to take on (I)",
"承担；接受（现在时，我）",
"asumir"
],
"asusten": ["to frighten (they, subjunctive)",
"吓唬（虚拟式，他们）",
"asustar"
],
"atada": ["to tie (past participle)",
"绑；系（分词，已经）",
"atar"
],
"atadas": ["to tie (past participle)",
"绑；系（分词，已经）",
"atar"
],
"atar": ["to tie",
"绑；系（原形）",
"atar"
],
"atara": ["to tie (I/he/she, past subjunctive)",
"绑；系（虚拟式过去时，我／他/她/您）",
"atar"
],
"atendiéndonos": ["to attend to (-ing form)",
"接待；照料（进行式，正在，后面连着 nos）",
"atender"
],
"atrevieron": ["to dare (they, past)",
"敢（过去时，一次性，他们）",
"atrever"
],
"automatizaron": ["to automate (they, past)",
"自动化（过去时，一次性，他们）",
"automatizar"
],
"avanzaba": ["to move forward (I/he/she, past, ongoing)",
"前进（过去时，持续或习惯，我／他/她/您）",
"avanzar"
],
"averiguar": ["to find out",
"查明（原形）",
"averiguar"
],
"avisan": ["to let know; to warn (they)",
"通知；提醒（现在时，他们）",
"avisar"
],
"ayudamos": ["to help (we; we, past)",
"帮助（现在时，我们；过去时，一次性，我们）",
"ayudar"
],
"bailado": ["to dance (past participle)",
"跳舞（分词，已经）",
"bailar"
],
"bajan": ["to go down; to lower (they)",
"下来；降低（现在时，他们）",
"bajar"
],
"bajaron": ["to go down; to lower (they, past)",
"下来；降低（过去时，一次性，他们）",
"bajar"
],
"bajé": ["to go down; to lower (I, past)",
"下来；降低（过去时，一次性，我）",
"bajar"
],
"bastaba": ["to be enough (I/he/she, past, ongoing)",
"足够（过去时，持续或习惯，我／他/她/您）",
"bastar"
],
"bloqueamos": ["to block; to freeze up (we; we, past)",
"拉黑；卡住（现在时，我们；过去时，一次性，我们）",
"bloquear"
],
"bloqueas": ["to block; to freeze up (you)",
"拉黑；卡住（现在时，你）",
"bloquear"
],
"borrarlo": ["to delete; to rub out",
"删除；擦掉（后面连着 lo）",
"borrar"
],
"borrarse": ["to delete; to rub out",
"删除；擦掉（后面连着 se）",
"borrar"
],
"buscado": ["to look for (past participle)",
"寻找（分词，已经）",
"buscar"
],
"cabéis": ["to fit (you all)",
"装得下（现在时，你们）",
"caber"
],
"cabría": ["to fit (I/he/she, would)",
"装得下（条件式，我／他/她/您）",
"caber"
],
"caerse": ["to fall",
"掉；摔倒（后面连着 se）",
"caer"
],
"caiga": ["to fall (I/he/she, subjunctive)",
"掉；摔倒（虚拟式，我／他/她/您）",
"caer"
],
"calado": ["to see through (past participle)",
"看穿（分词，已经）",
"calar"
],
"calificar": ["to mark",
"评分（原形）",
"calificar"
],
"callamos": ["to be quiet (we; we, past)",
"不说话（现在时，我们；过去时，一次性，我们）",
"callar"
],
"callan": ["to be quiet (they)",
"不说话（现在时，他们）",
"callar"
],
"callando": ["to be quiet (-ing form)",
"不说话（进行式，正在）",
"callar"
],
"callar": ["to be quiet",
"不说话（原形）",
"callar"
],
"callara": ["to be quiet (I/he/she, past subjunctive)",
"不说话（虚拟式过去时，我／他/她/您）",
"callar"
],
"callártelo": ["to be quiet",
"不说话（后面连着 te lo）",
"callar"
],
"calles": ["to be quiet (you, subjunctive)",
"不说话（虚拟式，你）",
"callar"
],
"callo": ["to be quiet (I)",
"不说话（现在时，我）",
"callar"
],
"cambiaré": ["to change (I, will)",
"改变；交换（将来时，我）",
"cambiar"
],
"cambiaría": ["to change (I/he/she, would)",
"改变；交换（条件式，我／他/她/您）",
"cambiar"
],
"cambias": ["to change (you)",
"改变；交换（现在时，你）",
"cambiar"
],
"cambié": ["to change (I, past)",
"改变；交换（过去时，一次性，我）",
"cambiar"
],
"cancelado": ["to cancel (past participle)",
"取消（分词，已经）",
"cancelar"
],
"cantando": ["to sing (-ing form)",
"唱歌（进行式，正在）",
"cantar"
],
"cargaba": ["to load; to charge (I/he/she, past, ongoing)",
"装载；充电（过去时，持续或习惯，我／他/她/您）",
"cargar"
],
"cargarían": ["to load; to charge (they, would)",
"装载；充电（条件式，他们）",
"cargar"
],
"cargo": ["to load; to charge (I)",
"装载；充电（现在时，我）",
"cargar"
],
"cayeron": ["to fall (they, past)",
"掉；摔倒（过去时，一次性，他们）",
"caer"
],
"cazan": ["to hunt (they)",
"捕猎（现在时，他们）",
"cazar"
],
"cerraba": ["to close (I/he/she, past, ongoing)",
"关上（过去时，持续或习惯，我／他/她/您）",
"cerrar"
],
"cerraras": ["to close (you, past subjunctive)",
"关上（虚拟式过去时，你）",
"cerrar"
],
"charla": ["to chat (he/she)",
"聊天（现在时，他/她/您）",
"charlar"
],
"charlar": ["to chat",
"聊天（原形）",
"charlar"
],
"chifla": ["to be mad about (he/she)",
"使着迷（现在时，他/她/您）",
"chiflar"
],
"chiflado": ["to be mad about (past participle)",
"使着迷（分词，已经）",
"chiflar"
],
"chirría": ["to squeak; to grate (he/she)",
"吱吱响；使不舒服（现在时，他/她/您）",
"chirriar"
],
"choquen": ["to crash; to surprise (they, subjunctive)",
"碰撞；使惊讶（虚拟式，他们）",
"chocar"
],
"clasificar": ["to sort",
"分类（原形）",
"clasificar"
],
"clavados": ["to nail; to get exactly right (past participle)",
"钉；做得正好（分词，已经）",
"clavar"
],
"cobran": ["to charge; to be paid (they)",
"收钱；领钱（现在时，他们）",
"cobrar"
],
"cogerle": ["to take",
"拿；坐（车）（后面连着 le）",
"coger"
],
"coincidimos": ["to coincide (we; we, past)",
"同时发生；一致（现在时，我们；过去时，一次性，我们）",
"coincidir"
],
"cojeaba": ["to limp (I/he/she, past, ongoing)",
"一瘸一拐（过去时，持续或习惯，我／他/她/您）",
"cojear"
],
"cojo": ["to take (I)",
"拿；坐（车）（现在时，我）",
"coger"
],
"coleccionar": ["to collect",
"收集（原形）",
"coleccionar"
],
"comenta": ["to mention; to comment (he/she)",
"提到；评论（现在时，他/她/您）",
"comentar"
],
"comentar": ["to mention; to comment",
"提到；评论（原形）",
"comentar"
],
"comentaré": ["to mention; to comment (I, will)",
"提到；评论（将来时，我）",
"comentar"
],
"comíamos": ["to eat (we, past, ongoing)",
"吃（过去时，持续或习惯，我们）",
"comer"
],
"compararse": ["to compare",
"比较（后面连着 se）",
"comparar"
],
"compárate": ["to compare (you, command)",
"比较（命令式，你，后面连着 te）",
"comparar"
],
"comparo": ["to compare (I)",
"比较（现在时，我）",
"comparar"
],
"compartió": ["to share (he/she, past)",
"分享（过去时，一次性，他/她/您）",
"compartir"
],
"compense": ["to be worth it (I/he/she, subjunctive)",
"值得；补偿（虚拟式，我／他/她/您）",
"compensar"
],
"comprarle": ["to buy",
"买（后面连着 le）",
"comprar"
],
"compraron": ["to buy (they, past)",
"买（过去时，一次性，他们）",
"comprar"
],
"comprobaba": ["to check (I/he/she, past, ongoing)",
"核实（过去时，持续或习惯，我／他/她/您）",
"comprobar"
],
"comprobado": ["to check (past participle)",
"核实（分词，已经）",
"comprobar"
],
"comprobarías": ["to check (you, would)",
"核实（条件式，你）",
"comprobar"
],
"comprometo": ["to commit (I)",
"承诺（现在时，我）",
"comprometer"
],
"comunican": ["to communicate (they)",
"沟通（现在时，他们）",
"comunicar"
],
"concentrado": ["to concentrate (past participle)",
"集中注意力（分词，已经）",
"concentrar"
],
"concluir": ["to conclude",
"得出结论（原形）",
"concluir"
],
"conectarnos": ["to connect; to log on",
"连接；上线（后面连着 nos）",
"conectar"
],
"confesando": ["to confess (-ing form)",
"承认（进行式，正在）",
"confesar"
],
"confesar": ["to confess",
"承认（原形）",
"confesar"
],
"confesó": ["to confess (he/she, past)",
"承认（过去时，一次性，他/她/您）",
"confesar"
],
"conmueves": ["to touch; to move (you)",
"感动（现在时，你）",
"conmover"
],
"conocer": ["to know; to meet",
"认识（原形）",
"conocer"
],
"conocíamos": ["to know; to meet (we, past, ongoing)",
"认识（过去时，持续或习惯，我们）",
"conocer"
],
"conocían": ["to know; to meet (they, past, ongoing)",
"认识（过去时，持续或习惯，他们）",
"conocer"
],
"conociera": ["to know; to meet (I/he/she, past subjunctive)",
"认识（虚拟式过去时，我／他/她/您）",
"conocer"
],
"conservaba": ["to keep (I/he/she, past, ongoing)",
"保存（过去时，持续或习惯，我／他/她/您）",
"conservar"
],
"conservara": ["to keep (I/he/she, past subjunctive)",
"保存（虚拟式过去时，我／他/她/您）",
"conservar"
],
"constaba": ["to be on record (I/he/she, past, ongoing)",
"确知；有记录（过去时，持续或习惯，我／他/她/您）",
"constar"
],
"conste": ["to be on record (I/he/she, subjunctive)",
"确知；有记录（虚拟式，我／他/她/您）",
"constar"
],
"construye": ["to build (he/she)",
"建造（现在时，他/她/您）",
"construir"
],
"consultaría": ["to consult (I/he/she, would)",
"咨询（条件式，我／他/她/您）",
"consultar"
],
"contad": ["to tell; to count (you all, command)",
"讲述；数（命令式，你们）",
"contar"
],
"contamos": ["to tell; to count (we; we, past)",
"讲述；数（现在时，我们；过去时，一次性，我们）",
"contar"
],
"contaras": ["to tell; to count (you, past subjunctive)",
"讲述；数（虚拟式过去时，你）",
"contar"
],
"contarle": ["to tell; to count",
"讲述；数（后面连着 le）",
"contar"
],
"contarles": ["to tell; to count",
"讲述；数（后面连着 les）",
"contar"
],
"contármelo": ["to tell; to count",
"讲述；数（后面连着 me lo）",
"contar"
],
"contestarías": ["to answer (you, would)",
"回答（条件式，你）",
"contestar"
],
"contestarles": ["to answer",
"回答（后面连着 les）",
"contestar"
],
"continuar": ["to continue",
"继续（原形）",
"continuar"
],
"contratado": ["to hire (past participle)",
"雇用（分词，已经）",
"contratar"
],
"controlar": ["to control",
"控制（原形）",
"controlar"
],
"controlo": ["to control (I)",
"控制（现在时，我）",
"controlar"
],
"convenga": ["to be advisable (I/he/she, subjunctive)",
"最好；合适（虚拟式，我／他/她/您）",
"convenir"
],
"convertido": ["to turn into (past participle)",
"变成（分词，已经）",
"convertir"
],
"convertirlo": ["to turn into",
"变成（后面连着 lo）",
"convertir"
],
"conviene": ["to be advisable (he/she)",
"最好；合适（现在时，他/她/您）",
"convenir"
],
"convierte": ["to turn into (he/she)",
"变成（现在时，他/她/您）",
"convertir"
],
"convocó": ["to call (a meeting) (he/she, past)",
"召集（过去时，一次性，他/她/您）",
"convocar"
],
"copiar": ["to copy",
"抄；复制（原形）",
"copiar"
],
"corran": ["to run (they, subjunctive)",
"跑（虚拟式，他们）",
"correr"
],
"corresponda": ["to be due; to correspond (I/he/she, subjunctive)",
"应得；对应（虚拟式，我／他/她/您）",
"corresponder"
],
"cortarles": ["to cut",
"切；剪（后面连着 les）",
"cortar"
],
"costado": ["to cost; to be hard (past participle)",
"花费；觉得难（分词，已经）",
"costar"
],
"costar": ["to cost; to be hard",
"花费；觉得难（原形）",
"costar"
],
"costaría": ["to cost; to be hard (I/he/she, would)",
"花费；觉得难（条件式，我／他/她/您）",
"costar"
],
"creas": ["to create (you)",
"创造（现在时，你）",
"crear"
],
"créeme": ["to create (he/she, command)",
"创造（命令式，他/她/您，后面连着 me）",
"crear"
],
"creí": ["to believe; to think (I, past)",
"相信；认为（过去时，一次性，我）",
"creer"
],
"criar": ["to raise",
"养育（原形）",
"criar"
],
"crío": ["to raise (I)",
"养育（现在时，我）",
"criar"
],
"crucemos": ["to cross (we, subjunctive)",
"穿过（虚拟式，我们）",
"cruzar"
],
"cruzas": ["to cross (you)",
"穿过（现在时，你）",
"cruzar"
],
"cuadra": ["to fit; to add up (he/she)",
"对得上（现在时，他/她/您）",
"cuadrar"
],
"cuelga": ["to hang up (he/she)",
"挂；挂断（现在时，他/她/您）",
"colgar"
],
"cuelgo": ["to hang up (I)",
"挂；挂断（现在时，我）",
"colgar"
],
"cuénteme": ["to tell; to count (he/she, command)",
"讲述；数（命令式，他/她/您，后面连着 me）",
"contar"
],
"cuidaba": ["to look after (I/he/she, past, ongoing)",
"照顾（过去时，持续或习惯，我／他/她/您）",
"cuidar"
],
"cuidarla": ["to look after",
"照顾（后面连着 la）",
"cuidar"
],
"culpa": ["to blame (he/she)",
"责怪（现在时，他/她/您）",
"culpar"
],
"cumpliera": ["to keep (a promise) (I/he/she, past subjunctive)",
"实现；遵守（虚拟式过去时，我／他/她/您）",
"cumplir"
],
"daban": ["to give (they, past, ongoing)",
"给（过去时，持续或习惯，他们）",
"dar"
],
"damos": ["to give (we)",
"给（现在时，我们）",
"dar"
],
"dándole": ["to give (-ing form)",
"给（进行式，正在，后面连着 le）",
"dar"
],
"dándonos": ["to give (-ing form)",
"给（进行式，正在，后面连着 nos）",
"dar"
],
"debate": ["to debate (he/she)",
"争论（现在时，他/她/您）",
"debatir"
],
"debatía": ["to debate (I/he/she, past, ongoing)",
"争论（过去时，持续或习惯，我／他/她/您）",
"debatir"
],
"debes": ["to must; to owe (you)",
"应该；欠（现在时，你）",
"deber"
],
"debía": ["to must; to owe (I/he/she, past, ongoing)",
"应该；欠（过去时，持续或习惯，我／他/她/您）",
"deber"
],
"debilita": ["to weaken (he/she)",
"使变弱（现在时，他/她/您）",
"debilitar"
],
"decepcionarlos": ["to disappoint",
"使失望（后面连着 los）",
"decepcionar"
],
"decían": ["to say (they, past, ongoing)",
"说（过去时，持续或习惯，他们）",
"decir"
],
"decide": ["to decide (he/she)",
"决定（现在时，他/她/您）",
"decidir"
],
"decides": ["to decide (you)",
"决定（现在时，你）",
"decidir"
],
"decidí": ["to decide (I, past)",
"决定（过去时，一次性，我）",
"decidir"
],
"decírtelo": ["to say",
"说（后面连着 te lo）",
"decir"
],
"declarado": ["to declare (past participle)",
"宣布（分词，已经）",
"declarar"
],
"declaró": ["to declare (he/she, past)",
"宣布（过去时，一次性，他/她/您）",
"declarar"
],
"deformarse": ["to distort",
"使变形（后面连着 se）",
"deformar"
],
"dejando": ["to let; to leave (-ing form)",
"让；留下（进行式，正在）",
"dejar"
],
"dejarnos": ["to let; to leave",
"让；留下（后面连着 nos）",
"dejar"
],
"delegar": ["to delegate",
"委派（原形）",
"delegar"
],
"demos": ["to give (we, subjunctive)",
"给（虚拟式，我们）",
"dar"
],
"demostrando": ["to prove (-ing form)",
"证明（进行式，正在）",
"demostrar"
],
"demostrarlo": ["to prove",
"证明（后面连着 lo）",
"demostrar"
],
"demuestre": ["to prove (I/he/she, subjunctive)",
"证明（虚拟式，我／他/她/您）",
"demostrar"
],
"denuncias": ["to report (you)",
"举报（现在时，你）",
"denunciar"
],
"depender": ["to depend",
"取决于（原形）",
"depender"
],
"desayunábamos": ["to have breakfast (we, past, ongoing)",
"吃早餐（过去时，持续或习惯，我们）",
"desayunar"
],
"descansaban": ["to rest (they, past, ongoing)",
"休息（过去时，持续或习惯，他们）",
"descansar"
],
"descansamos": ["to rest (we; we, past)",
"休息（现在时，我们；过去时，一次性，我们）",
"descansar"
],
"desconfiar": ["to distrust",
"不信任（原形）",
"desconfiar"
],
"descubriendo": ["to discover (-ing form)",
"发现（进行式，正在）",
"descubrir"
],
"descubrimos": ["to discover (we; we, past)",
"发现（现在时，我们；过去时，一次性，我们）",
"descubrir"
],
"descuido": ["to not worry; to neglect (I)",
"放心；忽视（现在时，我）",
"descuidar"
],
"desear": ["to wish",
"希望（原形）",
"desear"
],
"desfilando": ["to parade (-ing form)",
"列队走过（进行式，正在）",
"desfilar"
],
"desmontado": ["to take apart (past participle)",
"拆开；推翻（分词，已经）",
"desmontar"
],
"despedirte": ["to say goodbye",
"告别（后面连着 te）",
"despedir"
],
"despertaba": ["to wake up (I/he/she, past, ongoing)",
"醒来（过去时，持续或习惯，我／他/她/您）",
"despertar"
],
"destriparla": ["to spoil (a story)",
"剧透（后面连着 la）",
"destripar"
],
"destripártela": ["to spoil (a story)",
"剧透（后面连着 te la）",
"destripar"
],
"destrozar": ["to wreck",
"毁掉（原形）",
"destrozar"
],
"destrozarlo": ["to wreck",
"毁掉（后面连着 lo）",
"destrozar"
],
"devolver": ["to give back",
"还；退（原形）",
"devolver"
],
"devolverla": ["to give back",
"还；退（后面连着 la）",
"devolver"
],
"dibuja": ["to draw (he/she)",
"画（现在时，他/她/您）",
"dibujar"
],
"dibujaban": ["to draw (they, past, ongoing)",
"画（过去时，持续或习惯，他们）",
"dibujar"
],
"dibujara": ["to draw (I/he/she, past subjunctive)",
"画（虚拟式过去时，我／他/她/您）",
"dibujar"
],
"dígamelo": ["to say (he/she, command)",
"说（命令式，他/她/您，后面连着 me lo）",
"decir"
],
"digamos": ["to say (we, subjunctive)",
"说（虚拟式，我们）",
"decir"
],
"digan": ["to say (they, subjunctive)",
"说（虚拟式，他们）",
"decir"
],
"dijera": ["to say (I/he/she, past subjunctive)",
"说（虚拟式过去时，我／他/她/您）",
"decir"
],
"dirá": ["to say (he/she, will)",
"说（将来时，他/她/您）",
"decir"
],
"dirás": ["to say (you, will)",
"说（将来时，你）",
"decir"
],
"dirigieron": ["to run; to direct (they, past)",
"领导（过去时，一次性，他们）",
"dirigir"
],
"dirigirse": ["to run; to direct",
"领导（后面连着 se）",
"dirigir"
],
"disculpan": ["to excuse; to apologise (they)",
"原谅；道歉（现在时，他们）",
"disculpar"
],
"discutan": ["to argue (they, subjunctive)",
"争论（虚拟式，他们）",
"discutir"
],
"discutiendo": ["to argue (-ing form)",
"争论（进行式，正在）",
"discutir"
],
"discutir": ["to argue",
"争论（原形）",
"discutir"
],
"discuto": ["to argue (I)",
"争论（现在时，我）",
"discutir"
],
"díselo": ["to say (you, command)",
"说（命令式，你，后面连着 se lo）",
"decir"
],
"diseñado": ["to design (past participle)",
"设计（分词，已经）",
"diseñar"
],
"disfrazado": ["to dress up (past participle)",
"化装（分词，已经）",
"disfrazar"
],
"disimulas": ["to pretend (you)",
"装作没事（现在时，你）",
"disimular"
],
"dispara": ["to shoot; to race (he/she)",
"射；急剧加快（现在时，他/她/您）",
"disparar"
],
"distinga": ["to make out (I/he/she, subjunctive)",
"分辨出（虚拟式，我／他/她/您）",
"distinguir"
],
"distingue": ["to make out (he/she)",
"分辨出（现在时，他/她/您）",
"distinguir"
],
"divaga": ["to wander (he/she)",
"走神；漫想（现在时，他/她/您）",
"divagar"
],
"doblarla": ["to bend",
"弯；折（后面连着 la）",
"doblar"
],
"dolía": ["to hurt (I/he/she, past, ongoing)",
"疼；使难受（过去时，持续或习惯，我／他/她/您）",
"doler"
],
"domina": ["to master (he/she)",
"掌握（现在时，他/她/您）",
"dominar"
],
"dominó": ["to master (he/she, past)",
"掌握（过去时，一次性，他/她/您）",
"dominar"
],
"donarlo": ["to donate",
"捐赠（后面连着 lo）",
"donar"
],
"dormía": ["to sleep (I/he/she, past, ongoing)",
"睡觉（过去时，持续或习惯，我／他/她/您）",
"dormir"
],
"dudado": ["to doubt (past participle)",
"怀疑（分词，已经）",
"dudar"
],
"dudando": ["to doubt (-ing form)",
"怀疑（进行式，正在）",
"dudar"
],
"dudar": ["to doubt",
"怀疑（原形）",
"dudar"
],
"dudo": ["to doubt (I)",
"怀疑（现在时，我）",
"dudar"
],
"duraría": ["to last (I/he/she, would)",
"持续（条件式，我／他/她/您）",
"durar"
],
"durmió": ["to sleep (he/she, past)",
"睡觉（过去时，一次性，他/她/您）",
"dormir"
],
"echarle": ["to throw; to pour",
"扔；倒（后面连着 le）",
"echar"
],
"echen": ["to throw; to pour (they, subjunctive)",
"扔；倒（虚拟式，他们）",
"echar"
],
"embarcó": ["to board (he/she, past)",
"登机；上船（过去时，一次性，他/她/您）",
"embarcar"
],
"emociona": ["to move; to excite (he/she)",
"感动；使激动（现在时，他/她/您）",
"emocionar"
],
"empeñó": ["to insist (empeñarse) (he/she, past)",
"坚持（empeñarse）（过去时，一次性，他/她/您）",
"empeñar"
],
"empeoro": ["to make worse (I)",
"弄得更糟（现在时，我）",
"empeorar"
],
"empezaba": ["to begin (I/he/she, past, ongoing)",
"开始（过去时，持续或习惯，我／他/她/您）",
"empezar"
],
"empezando": ["to begin (-ing form)",
"开始（进行式，正在）",
"empezar"
],
"empezaré": ["to begin (I, will)",
"开始（将来时，我）",
"empezar"
],
"empuja": ["to push (he/she)",
"推（现在时，他/她/您）",
"empujar"
],
"empujaron": ["to push (they, past)",
"推（过去时，一次性，他们）",
"empujar"
],
"encajaban": ["to fit (they, past, ongoing)",
"吻合（过去时，持续或习惯，他们）",
"encajar"
],
"encanto": ["to love (I)",
"非常喜欢（现在时，我）",
"encantar"
],
"encargáramos": ["to be in charge; to order (we, past subjunctive)",
"负责；委托（虚拟式过去时，我们）",
"encargar"
],
"encargó": ["to be in charge; to order (he/she, past)",
"负责；委托（过去时，一次性，他/她/您）",
"encargar"
],
"encendida": ["to light; to switch on (past participle)",
"点燃；打开（分词，已经）",
"encender"
],
"encendiera": ["to light; to switch on (I/he/she, past subjunctive)",
"点燃；打开（虚拟式过去时，我／他/她/您）",
"encender"
],
"enciende": ["to light; to switch on (he/she)",
"点燃；打开（现在时，他/她/您）",
"encender"
],
"encontraron": ["to find (they, past)",
"找到（过去时，一次性，他们）",
"encontrar"
],
"encuentra": ["to find (he/she)",
"找到（现在时，他/她/您）",
"encontrar"
],
"enfermó": ["to fall ill (he/she, past)",
"生病（过去时，一次性，他/她/您）",
"enfermar"
],
"enganchado": ["to hook (past participle)",
"吸引住（分词，已经）",
"enganchar"
],
"engordaba": ["to get fat (I/he/she, past, ongoing)",
"变胖（过去时，持续或习惯，我／他/她/您）",
"engordar"
],
"ensaya": ["to rehearse (he/she)",
"排练（现在时，他/她/您）",
"ensayar"
],
"ensayamos": ["to rehearse (we; we, past)",
"排练（现在时，我们；过去时，一次性，我们）",
"ensayar"
],
"ensayo": ["to rehearse (I)",
"排练（现在时，我）",
"ensayar"
],
"enseñáis": ["to teach; to show (you all)",
"教；给看（现在时，你们）",
"enseñar"
],
"ensuciar": ["to dirty",
"弄脏（原形）",
"ensuciar"
],
"entenderás": ["to understand (you, will)",
"明白（将来时，你）",
"entender"
],
"enterar": ["to find out",
"得知（原形）",
"enterar"
],
"enteraríamos": ["to find out (we, would)",
"得知（条件式，我们）",
"enterar"
],
"enteras": ["to find out (you)",
"得知（现在时，你）",
"enterar"
],
"entiende": ["to understand (he/she)",
"明白（现在时，他/她/您）",
"entender"
],
"entiendes": ["to understand (you)",
"明白（现在时，你）",
"entender"
],
"entraba": ["to enter (I/he/she, past, ongoing)",
"进入（过去时，持续或习惯，我／他/她/您）",
"entrar"
],
"entrada": ["to enter (past participle)",
"进入（分词，已经）",
"entrar"
],
"entrado": ["to enter (past participle)",
"进入（分词，已经）",
"entrar"
],
"entras": ["to enter (you)",
"进入（现在时，你）",
"entrar"
],
"entregar": ["to hand over",
"交给（原形）",
"entregar"
],
"entretenemos": ["to entertain; to keep busy (we)",
"使消遣；拖住（现在时，我们）",
"entretener"
],
"entusiasmó": ["to thrill (he/she, past)",
"使兴奋（过去时，一次性，他/她/您）",
"entusiasmar"
],
"equivocándose": ["to get wrong (-ing form)",
"弄错（进行式，正在，后面连着 se）",
"equivocar"
],
"equivocarme": ["to get wrong",
"弄错（后面连着 me）",
"equivocar"
],
"equivoco": ["to get wrong (I)",
"弄错（现在时，我）",
"equivocar"
],
"equivoquen": ["to get wrong (they, subjunctive)",
"弄错（虚拟式，他们）",
"equivocar"
],
"éramos": ["to be (we, past, ongoing)",
"是（过去时，持续或习惯，我们）",
"ser"
],
"escogerte": ["to choose",
"选择（后面连着 te）",
"escoger"
],
"escriba": ["to write (I/he/she, subjunctive)",
"写（虚拟式，我／他/她/您）",
"escribir"
],
"escriben": ["to write (they)",
"写（现在时，他们）",
"escribir"
],
"escribí": ["to write (I, past)",
"写（过去时，一次性，我）",
"escribir"
],
"escribiéndonos": ["to write (-ing form)",
"写（进行式，正在，后面连着 nos）",
"escribir"
],
"escribirnos": ["to write",
"写（后面连着 nos）",
"escribir"
],
"escrita": ["to write (past participle)",
"写（分词，已经）",
"escribir"
],
"escucha": ["to listen (he/she)",
"听（现在时，他/她/您）",
"escuchar"
],
"escuchado": ["to listen (past participle)",
"听（分词，已经）",
"escuchar"
],
"escuchamos": ["to listen (we; we, past)",
"听（现在时，我们；过去时，一次性，我们）",
"escuchar"
],
"esfumado": ["to vanish (esfumarse) (past participle)",
"消失（esfumarse）（分词，已经）",
"esfumar"
],
"estafa": ["to swindle (he/she)",
"诈骗（现在时，他/她/您）",
"estafar"
],
"estafado": ["to swindle (past participle)",
"诈骗（分词，已经）",
"estafar"
],
"estaremos": ["to be (we, will)",
"在；是（状态）（将来时，我们）",
"estar"
],
"estaría": ["to be (I/he/she, would)",
"在；是（状态）（条件式，我／他/她/您）",
"estar"
],
"estira": ["to stretch (he/she)",
"拉长；伸（现在时，他/她/您）",
"estirar"
],
"estirar": ["to stretch",
"拉长；伸（原形）",
"estirar"
],
"estrenados": ["to premiere; to use for the first time (past participle)",
"首演；第一次用（分词，已经）",
"estrenar"
],
"estrenan": ["to premiere; to use for the first time (they)",
"首演；第一次用（现在时，他们）",
"estrenar"
],
"estrenarla": ["to premiere; to use for the first time",
"首演；第一次用（后面连着 la）",
"estrenar"
],
"estropeaba": ["to spoil; to break down (I/he/she, past, ongoing)",
"弄坏（过去时，持续或习惯，我／他/她/您）",
"estropear"
],
"estropeado": ["to spoil; to break down (past participle)",
"弄坏（分词，已经）",
"estropear"
],
"estropeen": ["to spoil; to break down (they, subjunctive)",
"弄坏（虚拟式，他们）",
"estropear"
],
"estudiara": ["to study (I/he/she, past subjunctive)",
"学习（虚拟式过去时，我／他/她/您）",
"estudiar"
],
"estudio": ["to study (I)",
"学习（现在时，我）",
"estudiar"
],
"estuvieras": ["to be (you, past subjunctive)",
"在；是（状态）（虚拟式过去时，你）",
"estar"
],
"exagerando": ["to exaggerate (-ing form)",
"夸张（进行式，正在）",
"exagerar"
],
"exagerar": ["to exaggerate",
"夸张（原形）",
"exagerar"
],
"exige": ["to demand (he/she)",
"要求（现在时，他/她/您）",
"exigir"
],
"existan": ["to exist (they, subjunctive)",
"存在（虚拟式，他们）",
"existir"
],
"existieron": ["to exist (they, past)",
"存在（过去时，一次性，他们）",
"existir"
],
"explicarlo": ["to explain",
"解释（后面连着 lo）",
"explicar"
],
"explicarse": ["to explain",
"解释（后面连着 se）",
"explicar"
],
"exploraba": ["to explore (I/he/she, past, ongoing)",
"探索（过去时，持续或习惯，我／他/她/您）",
"explorar"
],
"extrañada": ["to surprise (past participle)",
"使奇怪（分词，已经）",
"extrañar"
],
"fabricaba": ["to make (I/he/she, past, ongoing)",
"制造（过去时，持续或习惯，我／他/她/您）",
"fabricar"
],
"fallara": ["to miss; to fail (I/he/she, past subjunctive)",
"失误（虚拟式过去时，我／他/她/您）",
"fallar"
],
"falle": ["to miss; to fail (I/he/she, subjunctive)",
"失误（虚拟式，我／他/她/您）",
"fallar"
],
"falsificar": ["to forge",
"伪造（原形）",
"falsificar"
],
"faltar": ["to be missing",
"缺少（原形）",
"faltar"
],
"faltó": ["to be missing (he/she, past)",
"缺少（过去时，一次性，他/她/您）",
"faltar"
],
"fastidia": ["to annoy (he/she)",
"使烦（现在时，他/她/您）",
"fastidiar"
],
"fastidio": ["to annoy (I)",
"使烦（现在时，我）",
"fastidiar"
],
"felicitarse": ["to congratulate",
"祝贺（后面连着 se）",
"felicitar"
],
"fiarnos": ["to trust",
"信任（后面连着 nos）",
"fiar"
],
"figuran": ["to appear; to imagine (figurarse) (they)",
"出现在；想象（figurarse）（现在时，他们）",
"figurar"
],
"figuras": ["to appear; to imagine (figurarse) (you)",
"出现在；想象（figurarse）（现在时，你）",
"figurar"
],
"figuro": ["to appear; to imagine (figurarse) (I)",
"出现在；想象（figurarse）（现在时，我）",
"figurar"
],
"fíjate": ["to notice (you, command)",
"注意（命令式，你，后面连着 te）",
"fijar"
],
"firmarla": ["to sign",
"签名（后面连着 la）",
"firmar"
],
"firmas": ["to sign (you)",
"签名（现在时，你）",
"firmar"
],
"firme": ["to sign (I/he/she, subjunctive)",
"签名（虚拟式，我／他/她/您）",
"firmar"
],
"firmo": ["to sign (I)",
"签名（现在时，我）",
"firmar"
],
"formada": ["to form (past participle)",
"形成（分词，已经）",
"formar"
],
"formaron": ["to form (they, past)",
"形成（过去时，一次性，他们）",
"formar"
],
"frenar": ["to slow down; to brake",
"减速；刹车（原形）",
"frenar"
],
"fundirse": ["to merge; to melt",
"融合；融化（后面连着 se）",
"fundir"
],
"gasta": ["to spend; to use up (he/she)",
"花（钱）；用掉（现在时，他/她/您）",
"gastar"
],
"giraba": ["to spin; to turn (I/he/she, past, ongoing)",
"旋转；转弯（过去时，持续或习惯，我／他/她/您）",
"girar"
],
"girando": ["to spin; to turn (-ing form)",
"旋转；转弯（进行式，正在）",
"girar"
],
"girar": ["to spin; to turn",
"旋转；转弯（原形）",
"girar"
],
"giro": ["to spin; to turn (I)",
"旋转；转弯（现在时，我）",
"girar"
],
"golpea": ["to hit (he/she)",
"敲打（现在时，他/她/您）",
"golpear"
],
"graba": ["to record (he/she)",
"录制（现在时，他/她/您）",
"grabar"
],
"grabando": ["to record (-ing form)",
"录制（进行式，正在）",
"grabar"
],
"gritamos": ["to shout (we; we, past)",
"喊叫（现在时，我们；过去时，一次性，我们）",
"gritar"
],
"guarda": ["to keep; to put away (he/she)",
"保存；收好（现在时，他/她/您）",
"guardar"
],
"guardadnos": ["to keep; to put away (you all, command)",
"保存；收好（命令式，你们，后面连着 nos）",
"guardar"
],
"guardamos": ["to keep; to put away (we; we, past)",
"保存；收好（现在时，我们；过去时，一次性，我们）",
"guardar"
],
"guardarías": ["to keep; to put away (you, would)",
"保存；收好（条件式，你）",
"guardar"
],
"haberse": ["to have (done)",
"（助动词）已经（后面连着 se）",
"haber"
],
"hablamos": ["to speak (we; we, past)",
"说话（现在时，我们；过去时，一次性，我们）",
"hablar"
],
"hablarse": ["to speak",
"说话（后面连着 se）",
"hablar"
],
"hablé": ["to speak (I, past)",
"说话（过去时，一次性，我）",
"hablar"
],
"hablen": ["to speak (they, subjunctive)",
"说话（虚拟式，他们）",
"hablar"
],
"habrán": ["to have (done) (they, will)",
"（助动词）已经（将来时，他们）",
"haber"
],
"hacerse": ["to do; to make",
"做（后面连着 se）",
"hacer"
],
"hagan": ["to do; to make (they, subjunctive)",
"做（虚拟式，他们）",
"hacer"
],
"hallado": ["to find (past participle)",
"发现（分词，已经）",
"hallar"
],
"harté": ["to get fed up (hartarse) (I, past)",
"受够（hartarse）（过去时，一次性，我）",
"hartar"
],
"hazle": ["to do; to make (you, command)",
"做（命令式，你，后面连着 le）",
"hacer"
],
"hicieran": ["to do; to make (they, past subjunctive)",
"做（虚拟式过去时，他们）",
"hacer"
],
"hilaba": ["to spin (thread) (I/he/she, past, ongoing)",
"纺（线）（过去时，持续或习惯，我／他/她/您）",
"hilar"
],
"huimos": ["to flee (we; we, past)",
"逃跑（现在时，我们；过去时，一次性，我们）",
"huir"
],
"hundido": ["to sink (past participle)",
"沉没（分词，已经）",
"hundir"
],
"huyes": ["to flee (you)",
"逃跑（现在时，你）",
"huir"
],
"ideas": ["to devise (you)",
"想出（现在时，你）",
"idear"
],
"ideó": ["to devise (he/she, past)",
"想出（过去时，一次性，他/她/您）",
"idear"
],
"imaginó": ["to imagine (he/she, past)",
"想象（过去时，一次性，他/她/您）",
"imaginar"
],
"impide": ["to prevent (he/she)",
"阻止（现在时，他/她/您）",
"impedir"
],
"impones": ["to impose; to be intimidating (you)",
"强加；有威严（现在时，你）",
"imponer"
],
"importara": ["to matter; to mind (I/he/she, past subjunctive)",
"要紧；介意（虚拟式过去时，我／他/她/您）",
"importar"
],
"incluía": ["to include (I/he/she, past, ongoing)",
"包括（过去时，持续或习惯，我／他/她/您）",
"incluir"
],
"incluidos": ["to include (you all, command)",
"包括（命令式，你们，后面连着 os）",
"incluir"
],
"indican": ["to show; to point out (they)",
"指示（现在时，他们）",
"indicar"
],
"influyen": ["to influence (they)",
"影响（现在时，他们）",
"influir"
],
"informado": ["to inform (past participle)",
"告知（分词，已经）",
"informar"
],
"insinuando": ["to hint (-ing form)",
"暗示（进行式，正在）",
"insinuar"
],
"insinúo": ["to hint (I)",
"暗示（现在时，我）",
"insinuar"
],
"insiste": ["to insist (he/she)",
"坚持（现在时，他/她/您）",
"insistir"
],
"insulta": ["to insult (he/she)",
"辱骂（现在时，他/她/您）",
"insultar"
],
"insultar": ["to insult",
"辱骂（原形）",
"insultar"
],
"introdujo": ["to introduce (he/she, past)",
"引入（过去时，一次性，他/她/您）",
"introducir"
],
"inventabas": ["to invent; to make up (you, past, ongoing)",
"发明；编造（过去时，持续或习惯，你）",
"inventar"
],
"inventamos": ["to invent; to make up (we; we, past)",
"发明；编造（现在时，我们；过去时，一次性，我们）",
"inventar"
],
"inventarse": ["to invent; to make up",
"发明；编造（后面连着 se）",
"inventar"
],
"investiga": ["to research (he/she)",
"研究（现在时，他/她/您）",
"investigar"
],
"invite": ["to invite; to treat (I/he/she, subjunctive)",
"邀请；请客（虚拟式，我／他/她/您）",
"invitar"
],
"jugáramos": ["to play (we, past subjunctive)",
"玩（虚拟式过去时，我们）",
"jugar"
],
"jura": ["to swear (he/she)",
"发誓（现在时，他/她/您）",
"jurar"
],
"juramos": ["to swear (we; we, past)",
"发誓（现在时，我们；过去时，一次性，我们）",
"jurar"
],
"juran": ["to swear (they)",
"发誓（现在时，他们）",
"jurar"
],
"juraría": ["to swear (I/he/she, would)",
"发誓（条件式，我／他/她/您）",
"jurar"
],
"juré": ["to swear (I, past)",
"发誓（过去时，一次性，我）",
"jurar"
],
"justificarse": ["to justify",
"说明理由（后面连着 se）",
"justificar"
],
"justificarte": ["to justify",
"说明理由（后面连着 te）",
"justificar"
],
"lanzaba": ["to throw (I/he/she, past, ongoing)",
"投；扔（过去时，持续或习惯，我／他/她/您）",
"lanzar"
],
"lanzar": ["to throw",
"投；扔（原形）",
"lanzar"
],
"leería": ["to read (I/he/she, would)",
"读（条件式，我／他/她/您）",
"leer"
],
"levantada": ["to lift; to get up (past participle)",
"抬起；起床（分词，已经）",
"levantar"
],
"levantar": ["to lift; to get up",
"抬起；起床（原形）",
"levantar"
],
"levante": ["to lift; to get up (I/he/she, subjunctive)",
"抬起；起床（虚拟式，我／他/她/您）",
"levantar"
],
"limitaba": ["to limit (I/he/she, past, ongoing)",
"限制（过去时，持续或习惯，我／他/她/您）",
"limitar"
],
"lío": ["to mix up (I)",
"弄混；弄乱（现在时，我）",
"liar"
],
"llamarlo": ["to call",
"叫；打电话（后面连着 lo）",
"llamar"
],
"llegaba": ["to arrive (I/he/she, past, ongoing)",
"到达（过去时，持续或习惯，我／他/她/您）",
"llegar"
],
"llegada": ["to arrive (past participle)",
"到达（分词，已经）",
"llegar"
],
"llevarla": ["to take; to wear; to have been",
"带；穿；已经（多久）（后面连着 la）",
"llevar"
],
"llevarle": ["to take; to wear; to have been",
"带；穿；已经（多久）（后面连着 le）",
"llevar"
],
"llorar": ["to cry",
"哭（原形）",
"llorar"
],
"lloré": ["to cry (I, past)",
"哭（过去时，一次性，我）",
"llorar"
],
"localicé": ["to locate (I, past)",
"找到（过去时，一次性，我）",
"localizar"
],
"logró": ["to manage (he/she, past)",
"成功做到（过去时，一次性，他/她/您）",
"lograr"
],
"lucharías": ["to fight (you, would)",
"奋斗（条件式，你）",
"luchar"
],
"madruga": ["to get up early (he/she)",
"早起（现在时，他/她/您）",
"madrugar"
],
"madrugada": ["to get up early (past participle)",
"早起（分词，已经）",
"madrugar"
],
"mandado": ["to send; to order (past participle)",
"派；命令（分词，已经）",
"mandar"
],
"mandan": ["to send; to order (they)",
"派；命令（现在时，他们）",
"mandar"
],
"mandar": ["to send; to order",
"派；命令（原形）",
"mandar"
],
"mandaron": ["to send; to order (they, past)",
"派；命令（过去时，一次性，他们）",
"mandar"
],
"mantente": ["to keep (you, command)",
"保持（命令式，你，后面连着 te）",
"mantener"
],
"mantiene": ["to keep (he/she)",
"保持（现在时，他/她/您）",
"mantener"
],
"marcha": ["to leave; to go (he/she)",
"离开；进行（现在时，他/她/您）",
"marchar"
],
"mejora": ["to improve (he/she)",
"改进（现在时，他/她/您）",
"mejorar"
],
"mejorado": ["to improve (past participle)",
"改进（分词，已经）",
"mejorar"
],
"mejorando": ["to improve (-ing form)",
"改进（进行式，正在）",
"mejorar"
],
"mejoró": ["to improve (he/she, past)",
"改进（过去时，一次性，他/她/您）",
"mejorar"
],
"mentí": ["to lie (I, past)",
"说谎（过去时，一次性，我）",
"mentir"
],
"mentían": ["to lie (they, past, ongoing)",
"说谎（过去时，持续或习惯，他们）",
"mentir"
],
"meter": ["to put in",
"放进（原形）",
"meter"
],
"metido": ["to put in (past participle)",
"放进（分词，已经）",
"meter"
],
"metimos": ["to put in (we, past)",
"放进（过去时，一次性，我们）",
"meter"
],
"mezclarlo": ["to mix",
"混合（后面连着 lo）",
"mezclar"
],
"miento": ["to lie (I)",
"说谎（现在时，我）",
"mentir"
],
"mintiendo": ["to lie (-ing form)",
"说谎（进行式，正在）",
"mentir"
],
"mirando": ["to look (-ing form)",
"看（进行式，正在）",
"mirar"
],
"mirara": ["to look (I/he/she, past subjunctive)",
"看（虚拟式过去时，我／他/她/您）",
"mirar"
],
"miraron": ["to look (they, past)",
"看（过去时，一次性，他们）",
"mirar"
],
"miró": ["to look (he/she, past)",
"看（过去时，一次性，他/她/您）",
"mirar"
],
"moja": ["to wet (he/she)",
"弄湿（现在时，他/她/您）",
"mojar"
],
"molestar": ["to bother",
"打扰（原形）",
"molestar"
],
"mover": ["to move",
"移动（原形）",
"mover"
],
"muere": ["to die (he/she)",
"死；……得要命（现在时，他/她/您）",
"morir"
],
"mueren": ["to die (they)",
"死；……得要命（现在时，他们）",
"morir"
],
"muerto": ["to die (past participle)",
"死；……得要命（分词，已经）",
"morir"
],
"multiplicar": ["to multiply",
"乘（原形）",
"multiplicar"
],
"muriéndose": ["to die (-ing form)",
"死；……得要命（进行式，正在，后面连着 se）",
"morir"
],
"nace": ["to be born (he/she)",
"出生（现在时，他/她/您）",
"nacer"
],
"necesitaba": ["to need (I/he/she, past, ongoing)",
"需要（过去时，持续或习惯，我／他/她/您）",
"necesitar"
],
"negaron": ["to deny (they, past)",
"否认（过去时，一次性，他们）",
"negar"
],
"negocia": ["to negotiate (he/she)",
"谈判（现在时，他/她/您）",
"negociar"
],
"niega": ["to deny (he/she)",
"否认（现在时，他/她/您）",
"negar"
],
"niegues": ["to deny (you, subjunctive)",
"否认（虚拟式，你）",
"negar"
],
"notan": ["to notice (they)",
"注意到（现在时，他们）",
"notar"
],
"notas": ["to notice (you)",
"注意到（现在时，你）",
"notar"
],
"note": ["to notice (I/he/she, subjunctive)",
"注意到（虚拟式，我／他/她/您）",
"notar"
],
"obedecer": ["to obey",
"服从（原形）",
"obedecer"
],
"obligaba": ["to force (I/he/she, past, ongoing)",
"强迫（过去时，持续或习惯，我／他/她/您）",
"obligar"
],
"obligados": ["to force (past participle)",
"强迫（分词，已经）",
"obligar"
],
"ocupe": ["to occupy (I/he/she, subjunctive)",
"占用；使忙碌（虚拟式，我／他/她/您）",
"ocupar"
],
"ocurrir": ["to happen; to occur to",
"发生；想到（原形）",
"ocurrir"
],
"ofende": ["to offend (he/she)",
"冒犯（现在时，他/她/您）",
"ofender"
],
"ofender": ["to offend",
"冒犯（原形）",
"ofender"
],
"ofenderlo": ["to offend",
"冒犯（后面连着 lo）",
"ofender"
],
"ofendida": ["to offend (past participle)",
"冒犯（分词，已经）",
"ofender"
],
"ofendidas": ["to offend (past participle)",
"冒犯（分词，已经）",
"ofender"
],
"ofrecer": ["to offer",
"提供；主动提出（原形）",
"ofrecer"
],
"ofreciéramos": ["to offer (we, past subjunctive)",
"提供；主动提出（虚拟式过去时，我们）",
"ofrecer"
],
"oirán": ["to hear (they, will)",
"听见（将来时，他们）",
"oír"
],
"oís": ["to hear (you all)",
"听见（现在时，你们）",
"oír"
],
"olía": ["to smell (I/he/she, past, ongoing)",
"闻起来（过去时，持续或习惯，我／他/她/您）",
"oler"
],
"olvidar": ["to forget",
"忘记（原形）",
"olvidar"
],
"olvidara": ["to forget (I/he/she, past subjunctive)",
"忘记（虚拟式过去时，我／他/她/您）",
"olvidar"
],
"olvidaran": ["to forget (they, past subjunctive)",
"忘记（虚拟式过去时，他们）",
"olvidar"
],
"olvidaría": ["to forget (I/he/she, would)",
"忘记（条件式，我／他/她/您）",
"olvidar"
],
"optó": ["to choose (he/she, past)",
"选择（过去时，一次性，他/她/您）",
"optar"
],
"ordenadas": ["to order; to tidy (past participle)",
"命令；整理（分词，已经）",
"ordenar"
],
"oyen": ["to hear (they)",
"听见（现在时，他们）",
"oír"
],
"pagan": ["to pay (they)",
"付钱（现在时，他们）",
"pagar"
],
"pago": ["to pay (I)",
"付钱（现在时，我）",
"pagar"
],
"pague": ["to pay (I/he/she, subjunctive)",
"付钱（虚拟式，我／他/她/您）",
"pagar"
],
"parar": ["to stop; to save (a shot)",
"停；挡住（原形）",
"parar"
],
"pararle": ["to stop; to save (a shot)",
"停；挡住（后面连着 le）",
"parar"
],
"pararlo": ["to stop; to save (a shot)",
"停；挡住（后面连着 lo）",
"parar"
],
"pararse": ["to stop; to save (a shot)",
"停；挡住（后面连着 se）",
"parar"
],
"paras": ["to stop; to save (a shot) (you)",
"停；挡住（现在时，你）",
"parar"
],
"parecer": ["to seem",
"看起来（原形）",
"parecer"
],
"parecerme": ["to seem",
"看起来（后面连着 me）",
"parecer"
],
"pareciera": ["to seem (I/he/she, past subjunctive)",
"看起来（虚拟式过去时，我／他/她/您）",
"parecer"
],
"pares": ["to stop; to save (a shot) (you, subjunctive)",
"停；挡住（虚拟式，你）",
"parar"
],
"parezcan": ["to seem (they, subjunctive)",
"看起来（虚拟式，他们）",
"parecer"
],
"pasando": ["to happen; to spend; to pass (-ing form)",
"发生；度过；经过（进行式，正在）",
"pasar"
],
"pasándola": ["to happen; to spend; to pass (-ing form)",
"发生；度过；经过（进行式，正在，后面连着 la）",
"pasar"
],
"pasara": ["to happen; to spend; to pass (I/he/she, past subjunctive)",
"发生；度过；经过（虚拟式过去时，我／他/她/您）",
"pasar"
],
"pasaran": ["to happen; to spend; to pass (they, past subjunctive)",
"发生；度过；经过（虚拟式过去时，他们）",
"pasar"
],
"paseado": ["to walk (past participle)",
"散步（分词，已经）",
"pasear"
],
"pases": ["to happen; to spend; to pass (you, subjunctive)",
"发生；度过；经过（虚拟式，你）",
"pasar"
],
"pedían": ["to ask for (they, past, ongoing)",
"请求；点（菜）（过去时，持续或习惯，他们）",
"pedir"
],
"pediste": ["to ask for (you, past)",
"请求；点（菜）（过去时，一次性，你）",
"pedir"
],
"pegada": ["to stick; to hit (past participle)",
"粘；打（分词，已经）",
"pegar"
],
"pego": ["to stick; to hit (I)",
"粘；打（现在时，我）",
"pegar"
],
"pegue": ["to stick; to hit (I/he/she, subjunctive)",
"粘；打（虚拟式，我／他/她/您）",
"pegar"
],
"pélala": ["to peel (you, command)",
"剥皮（命令式，你，后面连着 la）",
"pelar"
],
"pelar": ["to peel",
"剥皮（原形）",
"pelar"
],
"pensara": ["to think (I/he/she, past subjunctive)",
"想（虚拟式过去时，我／他/她/您）",
"pensar"
],
"pensemos": ["to think (we, subjunctive)",
"想（虚拟式，我们）",
"pensar"
],
"perdemos": ["to lose (we)",
"丢；输（现在时，我们）",
"perder"
],
"perderá": ["to lose (he/she, will)",
"丢；输（将来时，他/她/您）",
"perder"
],
"perdería": ["to lose (I/he/she, would)",
"丢；输（条件式，我／他/她/您）",
"perder"
],
"perderme": ["to lose",
"丢；输（后面连着 me）",
"perder"
],
"perderse": ["to lose",
"丢；输（后面连着 se）",
"perder"
],
"perdonar": ["to forgive",
"原谅（原形）",
"perdonar"
],
"perfora": ["to bore through (he/she)",
"穿透（现在时，他/她/您）",
"perforar"
],
"perjudica": ["to harm (he/she)",
"损害（现在时，他/她/您）",
"perjudicar"
],
"peso": ["to weigh (I)",
"重（多少）（现在时，我）",
"pesar"
],
"picaba": ["to sting; to be spurred (by curiosity) (I/he/she, past, ongoing)",
"叮；激起（好奇）（过去时，持续或习惯，我／他/她/您）",
"picar"
],
"pida": ["to ask for (I/he/she, subjunctive)",
"请求；点（菜）（虚拟式，我／他/她/您）",
"pedir"
],
"pidieras": ["to ask for (you, past subjunctive)",
"请求；点（菜）（虚拟式过去时，你）",
"pedir"
],
"pierdas": ["to lose (you, subjunctive)",
"丢；输（虚拟式，你）",
"perder"
],
"pierden": ["to lose (they)",
"丢；输（现在时，他们）",
"perder"
],
"pillen": ["to catch (they, subjunctive)",
"抓到；赶上（虚拟式，他们）",
"pillar"
],
"pinta": ["to paint (he/she)",
"画（现在时，他/她/您）",
"pintar"
],
"pintaba": ["to paint (I/he/she, past, ongoing)",
"画（过去时，持续或习惯，我／他/她/您）",
"pintar"
],
"pintados": ["to paint (past participle)",
"画（分词，已经）",
"pintar"
],
"pintarían": ["to paint (they, would)",
"画（条件式，他们）",
"pintar"
],
"pisa": ["to tread on (he/she)",
"踩（现在时，他/她/您）",
"pisar"
],
"planto": ["to plant; to turn up (plantarse) (I)",
"种；到场（plantarse）（现在时，我）",
"plantar"
],
"ponerse": ["to put",
"放（后面连着 se）",
"poner"
],
"ponga": ["to put (I/he/she, subjunctive)",
"放（虚拟式，我／他/她/您）",
"poner"
],
"pongan": ["to put (they, subjunctive)",
"放（虚拟式，他们）",
"poner"
],
"poniendo": ["to put (-ing form)",
"放（进行式，正在）",
"poner"
],
"posadas": ["to pose; to perch (past participle)",
"摆姿势；停落（分词，已经）",
"posar"
],
"posamos": ["to pose; to perch (we; we, past)",
"摆姿势；停落（现在时，我们；过去时，一次性，我们）",
"posar"
],
"predecía": ["to predict (I/he/she, past, ongoing)",
"预测（过去时，持续或习惯，我／他/她/您）",
"predecir"
],
"preferimos": ["to prefer (we; we, past)",
"更喜欢（现在时，我们；过去时，一次性，我们）",
"preferir"
],
"preguntara": ["to ask (I/he/she, past subjunctive)",
"问（虚拟式过去时，我／他/她/您）",
"preguntar"
],
"preguntarías": ["to ask (you, would)",
"问（条件式，你）",
"preguntar"
],
"preguntarle": ["to ask",
"问（后面连着 le）",
"preguntar"
],
"preguntarse": ["to ask",
"问（后面连着 se）",
"preguntar"
],
"pregúntate": ["to ask (you, command)",
"问（命令式，你，后面连着 te）",
"preguntar"
],
"preocupa": ["to worry (he/she)",
"使担心（现在时，他/她/您）",
"preocupar"
],
"preocupaban": ["to worry (they, past, ongoing)",
"使担心（过去时，持续或习惯，他们）",
"preocupar"
],
"preocupado": ["to worry (past participle)",
"使担心（分词，已经）",
"preocupar"
],
"presentado": ["to present; to introduce (past participle)",
"展示；介绍（分词，已经）",
"presentar"
],
"preséntate": ["to present; to introduce (you, command)",
"展示；介绍（命令式，你，后面连着 te）",
"presentar"
],
"presta": ["to lend; to lend itself (prestarse) (he/she)",
"借；容易……（prestarse）（现在时，他/她/您）",
"prestar"
],
"prestamos": ["to lend; to lend itself (prestarse) (we; we, past)",
"借；容易……（prestarse）（现在时，我们；过去时，一次性，我们）",
"prestar"
],
"prestar": ["to lend; to lend itself (prestarse)",
"借；容易……（prestarse）（原形）",
"prestar"
],
"preste": ["to lend; to lend itself (prestarse) (I/he/she, subjunctive)",
"借；容易……（prestarse）（虚拟式，我／他/她/您）",
"prestar"
],
"presumo": ["to show off (I)",
"炫耀（现在时，我）",
"presumir"
],
"probando": ["to try; to taste (-ing form)",
"尝试；品尝（进行式，正在）",
"probar"
],
"procrastina": ["to procrastinate (he/she)",
"拖延（现在时，他/她/您）",
"procrastinar"
],
"prohibió": ["to forbid (he/she, past)",
"禁止（过去时，一次性，他/她/您）",
"prohibir"
],
"prométeme": ["to promise (you, command)",
"保证；答应（命令式，你，后面连着 me）",
"prometer"
],
"pronunciar": ["to pronounce",
"发音（原形）",
"pronunciar"
],
"propusiera": ["to suggest (I/he/she, past subjunctive)",
"提议（虚拟式过去时，我／他/她/您）",
"proponer"
],
"protesté": ["to protest (I, past)",
"抗议（过去时，一次性，我）",
"protestar"
],
"publicaron": ["to publish (they, past)",
"发表（过去时，一次性，他们）",
"publicar"
],
"publicó": ["to publish (he/she, past)",
"发表（过去时，一次性，他/她/您）",
"publicar"
],
"puedan": ["to can (they, subjunctive)",
"能；可以（虚拟式，他们）",
"poder"
],
"puesta": ["to put (past participle)",
"放（分词，已经）",
"poner"
],
"puestos": ["to put (past participle)",
"放（分词，已经）",
"poner"
],
"pulsado": ["to press (past participle)",
"按（分词，已经）",
"pulsar"
],
"pulsar": ["to press",
"按（原形）",
"pulsar"
],
"pusiste": ["to put (you, past)",
"放（过去时，一次性，你）",
"poner"
],
"quebró": ["to go bust (he/she, past)",
"破产（过去时，一次性，他/她/您）",
"quebrar"
],
"quedando": ["to stay; to be left; to arrange to meet (-ing form)",
"留下；剩下；约见（进行式，正在）",
"quedar"
],
"quedara": ["to stay; to be left; to arrange to meet (I/he/she, past subjunctive)",
"留下；剩下；约见（虚拟式过去时，我／他/她/您）",
"quedar"
],
"quédate": ["to stay; to be left; to arrange to meet (you, command)",
"留下；剩下；约见（命令式，你，后面连着 te）",
"quedar"
],
"quepamos": ["to fit (we, subjunctive)",
"装得下（虚拟式，我们）",
"caber"
],
"querido": ["to want; to love (past participle)",
"想要；爱（分词，已经）",
"querer"
],
"querrías": ["to want; to love (you, would)",
"想要；爱（条件式，你）",
"querer"
],
"quieras": ["to want; to love (you, subjunctive)",
"想要；爱（虚拟式，你）",
"querer"
],
"quise": ["to want; to love (I, past)",
"想要；爱（过去时，一次性，我）",
"querer"
],
"quisiera": ["to want; to love (I/he/she, past subjunctive)",
"想要；爱（虚拟式过去时，我／他/她/您）",
"querer"
],
"quitamos": ["to take away (we; we, past)",
"拿走；去掉（现在时，我们；过去时，一次性，我们）",
"quitar"
],
"quitando": ["to take away (-ing form)",
"拿走；去掉（进行式，正在）",
"quitar"
],
"quitarle": ["to take away",
"拿走；去掉（后面连着 le）",
"quitar"
],
"quiten": ["to take away (they, subjunctive)",
"拿走；去掉（虚拟式，他们）",
"quitar"
],
"quitó": ["to take away (he/she, past)",
"拿走；去掉（过去时，一次性，他/她/您）",
"quitar"
],
"reaccionar": ["to react",
"反应（原形）",
"reaccionar"
],
"rebajar": ["to lower",
"降低（原形）",
"rebajar"
],
"recibieron": ["to receive (they, past)",
"收到（过去时，一次性，他们）",
"recibir"
],
"recibirme": ["to receive",
"收到（后面连着 me）",
"recibir"
],
"reclamarlo": ["to claim; to complain",
"要求；投诉（后面连着 lo）",
"reclamar"
],
"recobra": ["to recover (he/she)",
"恢复（现在时，他/她/您）",
"recobrar"
],
"recogería": ["to pick up; to tidy (I/he/she, would)",
"捡起；收拾（条件式，我／他/她/您）",
"recoger"
],
"recogerla": ["to pick up; to tidy",
"捡起；收拾（后面连着 la）",
"recoger"
],
"recogerme": ["to pick up; to tidy",
"捡起；收拾（后面连着 me）",
"recoger"
],
"recomendaran": ["to recommend (they, past subjunctive)",
"推荐（虚拟式过去时，他们）",
"recomendar"
],
"reconcilian": ["to reconcile (they)",
"使和好（现在时，他们）",
"reconciliar"
],
"reconocen": ["to recognise; to admit (they)",
"认出；承认（现在时，他们）",
"reconocer"
],
"reconocerlo": ["to recognise; to admit",
"认出；承认（后面连着 lo）",
"reconocer"
],
"reconocí": ["to recognise; to admit (I, past)",
"认出；承认（过去时，一次性，我）",
"reconocer"
],
"reconozco": ["to recognise; to admit (I)",
"认出；承认（现在时，我）",
"reconocer"
],
"recordamos": ["to remember; to remind (we; we, past)",
"记得；提醒（现在时，我们；过去时，一次性，我们）",
"recordar"
],
"recordar": ["to remember; to remind",
"记得；提醒（原形）",
"recordar"
],
"recordara": ["to remember; to remind (I/he/she, past subjunctive)",
"记得；提醒（虚拟式过去时，我／他/她/您）",
"recordar"
],
"recordó": ["to remember; to remind (he/she, past)",
"记得；提醒（过去时，一次性，他/她/您）",
"recordar"
],
"recorre": ["to travel through (he/she)",
"走遍（现在时，他/她/您）",
"recorrer"
],
"recorrió": ["to travel through (he/she, past)",
"走遍（过去时，一次性，他/她/您）",
"recorrer"
],
"recortado": ["to cut out (past participle)",
"剪下（分词，已经）",
"recortar"
],
"rectificar": ["to correct",
"更正（原形）",
"rectificar"
],
"recuerdan": ["to remember; to remind (they)",
"记得；提醒（现在时，他们）",
"recordar"
],
"recuerdo": ["to remember; to remind (I)",
"记得；提醒（现在时，我）",
"recordar"
],
"recurrir": ["to resort to",
"求助于（原形）",
"recurrir"
],
"redacta": ["to write up (he/she)",
"撰写（现在时，他/她/您）",
"redactar"
],
"reducen": ["to reduce (they)",
"减少（现在时，他们）",
"reducir"
],
"reenviaros": ["to forward",
"转发（后面连着 os）",
"reenviar"
],
"reescribe": ["to rewrite (he/she)",
"重写（现在时，他/她/您）",
"reescribir"
],
"reescribirlo": ["to rewrite",
"重写（后面连着 lo）",
"reescribir"
],
"reescribo": ["to rewrite (I)",
"重写（现在时，我）",
"reescribir"
],
"reflejan": ["to reflect (they)",
"反射（现在时，他们）",
"reflejar"
],
"refuerza": ["to strengthen (he/she)",
"加强（现在时，他/她/您）",
"reforzar"
],
"regalando": ["to give (a present) (-ing form)",
"赠送（进行式，正在）",
"regalar"
],
"regalar": ["to give (a present)",
"赠送（原形）",
"regalar"
],
"regaña": ["to tell off (he/she)",
"责骂（现在时，他/她/您）",
"regañar"
],
"regatea": ["to haggle (he/she)",
"讲价（现在时，他/她/您）",
"regatear"
],
"regatear": ["to haggle",
"讲价（原形）",
"regatear"
],
"reíamos": ["to laugh (we, past, ongoing)",
"笑（过去时，持续或习惯，我们）",
"reír"
],
"reírse": ["to laugh",
"笑（后面连着 se）",
"reír"
],
"remover": ["to stir; to turn over",
"翻动（原形）",
"remover"
],
"rendido": ["to give up (past participle)",
"放弃；投降（分词，已经）",
"rendir"
],
"renunciar": ["to give up",
"放弃（原形）",
"renunciar"
],
"repara": ["to repair; to notice (he/she)",
"修理；注意到（现在时，他/她/您）",
"reparar"
],
"reparar": ["to repair; to notice",
"修理；注意到（原形）",
"reparar"
],
"reparé": ["to repair; to notice (I, past)",
"修理；注意到（过去时，一次性，我）",
"reparar"
],
"reparto": ["to share out (I)",
"分配（现在时，我）",
"repartir"
],
"repetirlos": ["to repeat",
"重复（后面连着 los）",
"repetir"
],
"repetirse": ["to repeat",
"重复（后面连着 se）",
"repetir"
],
"replantearan": ["to reconsider (they, past subjunctive)",
"重新考虑（虚拟式过去时，他们）",
"replantear"
],
"reproduce": ["to play back (he/she)",
"播放（现在时，他/她/您）",
"reproducir"
],
"reservas": ["to reserve; to book (you)",
"保留；预订（现在时，你）",
"reservar"
],
"respetan": ["to respect (they)",
"尊重（现在时，他们）",
"respetar"
],
"responder": ["to answer",
"回答（原形）",
"responder"
],
"restriegues": ["to rub in (you, subjunctive)",
"揉搓；往伤口撒盐（虚拟式，你）",
"restregar"
],
"resultaron": ["to turn out (they, past)",
"结果是；显得（过去时，一次性，他们）",
"resultar"
],
"retire": ["to take back (I/he/she, subjunctive)",
"收回（虚拟式，我／他/她/您）",
"retirar"
],
"retoca": ["to touch up (he/she)",
"修改（现在时，他/她/您）",
"retocar"
],
"reunido": ["to gather; to be in a meeting (past participle)",
"聚集；开会（分词，已经）",
"reunir"
],
"revela": ["to reveal (he/she)",
"揭示（现在时，他/她/您）",
"revelar"
],
"revisar": ["to check",
"检查（原形）",
"revisar"
],
"revisé": ["to check (I, past)",
"检查（过去时，一次性，我）",
"revisar"
],
"ríe": ["to laugh (he/she)",
"笑（现在时，他/她/您）",
"reír"
],
"ríen": ["to laugh (they)",
"笑（现在时，他们）",
"reír"
],
"ríete": ["to laugh (you, command)",
"笑（命令式，你，后面连着 te）",
"reír"
],
"robarte": ["to steal",
"偷（后面连着 te）",
"robar"
],
"rodearse": ["to go round; to surround",
"绕过；围绕（后面连着 se）",
"rodear"
],
"rogaban": ["to beg (they, past, ongoing)",
"恳求（过去时，持续或习惯，他们）",
"rogar"
],
"rompa": ["to break (I/he/she, subjunctive)",
"打破；弄坏（虚拟式，我／他/她/您）",
"romper"
],
"ronda": ["to go round; to be about (he/she)",
"萦绕；大约（现在时，他/她/您）",
"rondar"
],
"rondaba": ["to go round; to be about (I/he/she, past, ongoing)",
"萦绕；大约（过去时，持续或习惯，我／他/她/您）",
"rondar"
],
"ruego": ["to beg (I)",
"恳求（现在时，我）",
"rogar"
],
"saber": ["to know",
"知道；会（原形）",
"saber"
],
"saberse": ["to know",
"知道；会（后面连着 se）",
"saber"
],
"sabíamos": ["to know (we, past, ongoing)",
"知道；会（过去时，持续或习惯，我们）",
"saber"
],
"sabría": ["to know (I/he/she, would)",
"知道；会（条件式，我／他/她/您）",
"saber"
],
"sabríamos": ["to know (we, would)",
"知道；会（条件式，我们）",
"saber"
],
"sacáis": ["to take out (you all)",
"拿出（现在时，你们）",
"sacar"
],
"sacarlo": ["to take out",
"拿出（后面连着 lo）",
"sacar"
],
"sacaron": ["to take out (they, past)",
"拿出（过去时，一次性，他们）",
"sacar"
],
"saldemos": ["to settle (we, subjunctive)",
"结清（虚拟式，我们）",
"saldar"
],
"salidas": ["to go out; to turn out (past participle)",
"出去；结果（分词，已经）",
"salir"
],
"saltado": ["to jump (past participle)",
"跳（分词，已经）",
"saltar"
],
"salto": ["to jump (I)",
"跳（现在时，我）",
"saltar"
],
"saludar": ["to greet",
"打招呼（原形）",
"saludar"
],
"salvaron": ["to save (they, past)",
"救（过去时，一次性，他们）",
"salvar"
],
"salvo": ["to save (I)",
"救（现在时，我）",
"salvar"
],
"sean": ["to be (they, subjunctive)",
"是（虚拟式，他们）",
"ser"
],
"seca": ["to dry (he/she)",
"弄干；枯萎（现在时，他/她/您）",
"secar"
],
"seguidas": ["to follow; to continue (past participle)",
"跟着；继续（分词，已经）",
"seguir"
],
"sentado": ["to sit; to suit (past participle)",
"坐；（感觉）合适（分词，已经）",
"sentar"
],
"sentía": ["to feel; to be sorry (I/he/she, past, ongoing)",
"感觉；遗憾（过去时，持续或习惯，我／他/她/您）",
"sentir"
],
"sentimos": ["to feel; to be sorry (we; we, past)",
"感觉；遗憾（现在时，我们；过去时，一次性，我们）",
"sentir"
],
"sentir": ["to feel; to be sorry",
"感觉；遗憾（原形）",
"sentir"
],
"sentirnos": ["to feel; to be sorry",
"感觉；遗憾（后面连着 nos）",
"sentir"
],
"señales": ["to point to (you, subjunctive)",
"指向（虚拟式，你）",
"señalar"
],
"señaló": ["to point to (he/she, past)",
"指向（过去时，一次性，他/她/您）",
"señalar"
],
"separa": ["to separate (he/she)",
"分开（现在时，他/她/您）",
"separar"
],
"separando": ["to separate (-ing form)",
"分开（进行式，正在）",
"separar"
],
"sepas": ["to know (you, subjunctive)",
"知道；会（虚拟式，你）",
"saber"
],
"servido": ["to serve; to be useful (past participle)",
"服务；有用（分词，已经）",
"servir"
],
"siente": ["to sit; to suit (I/he/she, subjunctive)",
"坐；（感觉）合适（虚拟式，我／他/她/您）",
"sentar"
],
"sientes": ["to sit; to suit (you, subjunctive)",
"坐；（感觉）合适（虚拟式，你）",
"sentar"
],
"sigo": ["to follow; to continue (I)",
"跟着；继续（现在时，我）",
"seguir"
],
"sigues": ["to follow; to continue (you)",
"跟着；继续（现在时，你）",
"seguir"
],
"silbar": ["to whistle",
"吹口哨（原形）",
"silbar"
],
"sintió": ["to feel; to be sorry (he/she, past)",
"感觉；遗憾（过去时，一次性，他/她/您）",
"sentir"
],
"sirva": ["to serve; to be useful (I/he/she, subjunctive)",
"服务；有用（虚拟式，我／他/她/您）",
"servir"
],
"sobrevivió": ["to survive (he/she, past)",
"存活（过去时，一次性，他/她/您）",
"sobrevivir"
],
"solemos": ["usually (do) (we)",
"通常；常常（现在时，我们）",
"soler"
],
"soltar": ["to let go; to release",
"放开；放出（原形）",
"soltar"
],
"soñando": ["to dream (-ing form)",
"做梦（进行式，正在）",
"soñar"
],
"soportado": ["to bear (past participle)",
"忍受（分词，已经）",
"soportar"
],
"sorprendería": ["to surprise (I/he/she, would)",
"使惊讶（条件式，我／他/她/您）",
"sorprender"
],
"sorprendí": ["to surprise (I, past)",
"使惊讶（过去时，一次性，我）",
"sorprender"
],
"sospechamos": ["to suspect (we; we, past)",
"怀疑（现在时，我们；过去时，一次性，我们）",
"sospechar"
],
"sospechar": ["to suspect",
"怀疑（原形）",
"sospechar"
],
"sostenga": ["to maintain; to hold (I/he/she, subjunctive)",
"主张；支撑（虚拟式，我／他/她/您）",
"sostener"
],
"sostienen": ["to maintain; to hold (they)",
"主张；支撑（现在时，他们）",
"sostener"
],
"subí": ["to go up; to upload (I, past)",
"上去；上传（过去时，一次性，我）",
"subir"
],
"subirías": ["to go up; to upload (you, would)",
"上去；上传（条件式，你）",
"subir"
],
"subirla": ["to go up; to upload",
"上去；上传（后面连着 la）",
"subir"
],
"subo": ["to go up; to upload (I)",
"上去；上传（现在时，我）",
"subir"
],
"suelta": ["to let go; to release (he/she)",
"放开；放出（现在时，他/她/您）",
"soltar"
],
"sueltas": ["to let go; to release (you)",
"放开；放出（现在时，你）",
"soltar"
],
"sueñas": ["to dream (you)",
"做梦（现在时，你）",
"soñar"
],
"sugiere": ["to suggest (he/she)",
"让人想到；建议（现在时，他/她/您）",
"sugerir"
],
"sugirió": ["to suggest (he/she, past)",
"让人想到；建议（过去时，一次性，他/她/您）",
"sugerir"
],
"sujetara": ["to hold (I/he/she, past subjunctive)",
"抓住；管住（虚拟式过去时，我／他/她/您）",
"sujetar"
],
"sulfures": ["to get worked up (you, subjunctive)",
"上火（虚拟式，你）",
"sulfurar"
],
"supieran": ["to know (they, past subjunctive)",
"知道；会（虚拟式过去时，他们）",
"saber"
],
"supieras": ["to know (you, past subjunctive)",
"知道；会（虚拟式过去时，你）",
"saber"
],
"suplica": ["to beg (he/she)",
"哀求（现在时，他/她/您）",
"suplicar"
],
"suplicarles": ["to beg",
"哀求（后面连着 les）",
"suplicar"
],
"supones": ["to suppose (you)",
"假定（现在时，你）",
"suponer"
],
"suponía": ["to suppose (I/he/she, past, ongoing)",
"假定（过去时，持续或习惯，我／他/她/您）",
"suponer"
],
"surcada": ["to furrow (past participle)",
"布满沟壑（分词，已经）",
"surcar"
],
"suspirar": ["to sigh",
"叹气（原形）",
"suspirar"
],
"sustituirla": ["to replace",
"代替（后面连着 la）",
"sustituir"
],
"tachada": ["to cross out (past participle)",
"划掉（分词，已经）",
"tachar"
],
"tanteado": ["to test; to sound out (past participle)",
"试探（分词，已经）",
"tantear"
],
"tantear": ["to test; to sound out",
"试探（原形）",
"tantear"
],
"tapamos": ["to cover (we; we, past)",
"遮住（现在时，我们；过去时，一次性，我们）",
"tapar"
],
"tapas": ["to cover (you)",
"遮住（现在时，你）",
"tapar"
],
"tejió": ["to weave (he/she, past)",
"编织（过去时，一次性，他/她/您）",
"tejer"
],
"temo": ["to fear (I)",
"害怕（现在时，我）",
"temer"
],
"ten": ["to have (you, command)",
"有（命令式，你）",
"tener"
],
"tenerme": ["to have",
"有（后面连着 me）",
"tener"
],
"tenido": ["to have (past participle)",
"有（分词，已经）",
"tener"
],
"termines": ["to finish (you, subjunctive)",
"结束（虚拟式，你）",
"terminar"
],
"tiran": ["to throw; to dive (they)",
"扔；扑倒（现在时，他们）",
"tirar"
],
"titulaba": ["to be titled (I/he/she, past, ongoing)",
"题为（过去时，持续或习惯，我／他/她/您）",
"titular"
],
"titularía": ["to be titled (I/he/she, would)",
"题为（条件式，我／他/她/您）",
"titular"
],
"tocaba": ["to touch; to play; to be one's turn (I/he/she, past, ongoing)",
"碰；弹奏；轮到（过去时，持续或习惯，我／他/她/您）",
"tocar"
],
"tocaras": ["to touch; to play; to be one's turn (you, past subjunctive)",
"碰；弹奏；轮到（虚拟式过去时，你）",
"tocar"
],
"tomabas": ["to take; to have (food) (you, past, ongoing)",
"拿；吃，喝（过去时，持续或习惯，你）",
"tomar"
],
"tomada": ["to take; to have (food) (past participle)",
"拿；吃，喝（分词，已经）",
"tomar"
],
"toque": ["to touch; to play; to be one's turn (I/he/she, subjunctive)",
"碰；弹奏；轮到（虚拟式，我／他/她/您）",
"tocar"
],
"toquen": ["to touch; to play; to be one's turn (they, subjunctive)",
"碰；弹奏；轮到（虚拟式，他们）",
"tocar"
],
"traduce": ["to translate (he/she)",
"翻译（现在时，他/她/您）",
"traducir"
],
"traducido": ["to translate (past participle)",
"翻译（分词，已经）",
"traducir"
],
"traducirías": ["to translate (you, would)",
"翻译（条件式，你）",
"traducir"
],
"tragárselo": ["to swallow",
"吞下（后面连着 se lo）",
"tragar"
],
"trago": ["to swallow (I)",
"吞下（现在时，我）",
"tragar"
],
"tramite": ["to process (I/he/she, subjunctive)",
"办理（虚拟式，我／他/她/您）",
"tramitar"
],
"tratarlo": ["to treat; to try",
"对待；讲的是（后面连着 lo）",
"tratar"
],
"tratarse": ["to treat; to try",
"对待；讲的是（后面连着 se）",
"tratar"
],
"tuvierais": ["to have (you all, past subjunctive)",
"有（虚拟式过去时，你们）",
"tener"
],
"une": ["to join (he/she)",
"连接（现在时，他/她/您）",
"unir"
],
"usadla": ["to use (you all, command)",
"用（命令式，你们，后面连着 la）",
"usar"
],
"usado": ["to use (past participle)",
"用（分词，已经）",
"usar"
],
"vaciar": ["to empty",
"清空（原形）",
"vaciar"
],
"vacuna": ["to vaccinate (he/she)",
"接种疫苗（现在时，他/她/您）",
"vacunar"
],
"vacunadas": ["to vaccinate (past participle)",
"接种疫苗（分词，已经）",
"vacunar"
],
"valen": ["to be worth (they)",
"值（现在时，他们）",
"valer"
],
"valía": ["to be worth (I/he/she, past, ongoing)",
"值（过去时，持续或习惯，我／他/她/您）",
"valer"
],
"valiera": ["to be worth (I/he/she, past subjunctive)",
"值（虚拟式过去时，我／他/她/您）",
"valer"
],
"vayan": ["to go (they, subjunctive)",
"去（虚拟式，他们）",
"ir"
],
"vea": ["to see (I/he/she, subjunctive)",
"看见（虚拟式，我／他/她/您）",
"ver"
],
"vean": ["to see (they, subjunctive)",
"看见（虚拟式，他们）",
"ver"
],
"vende": ["to sell (he/she)",
"卖（现在时，他/她/您）",
"vender"
],
"verlas": ["to see",
"看见（后面连着 las）",
"ver"
],
"verle": ["to see",
"看见（后面连着 le）",
"ver"
],
"verme": ["to see",
"看见（后面连着 me）",
"ver"
],
"vete": ["to go (you, command)",
"去（命令式，你，后面连着 te）",
"ir"
],
"viajamos": ["to travel (we; we, past)",
"旅行（现在时，我们；过去时，一次性，我们）",
"viajar"
],
"viera": ["to see (I/he/she, past subjunctive)",
"看见（虚拟式过去时，我／他/她/您）",
"ver"
],
"viniendo": ["to come (-ing form)",
"来（进行式，正在）",
"venir"
],
"volverá": ["to return; to become (he/she, will)",
"回来；变得（将来时，他/她/您）",
"volver"
],
"volverías": ["to return; to become (you, would)",
"回来；变得（条件式，你）",
"volver"
],
"volverme": ["to return; to become",
"回来；变得（后面连着 me）",
"volver"
],
"volvía": ["to return; to become (I/he/she, past, ongoing)",
"回来；变得（过去时，持续或习惯，我／他/她/您）",
"volver"
],
"vuelto": ["to return; to become (past participle)",
"回来；变得（分词，已经）",
"volver"
],
"vuelvo": ["to return; to become (I)",
"回来；变得（现在时，我）",
"volver"
],
"zanjó": ["to settle (he/she, past)",
"一锤定音（过去时，一次性，他/她/您）",
"zanjar"
],
"zarpó": ["to set sail (he/she, past)",
"启航（过去时，一次性，他/她/您）",
"zarpar"
],
"absurda": ["absurd",
"荒唐的（阴性）",
"absurdo"
],
"accidentes": ["accident",
"意外，事故（复数）",
"accidente"
],
"acueductos": ["aqueduct",
"引水渠（复数）",
"acueducto"
],
"ajena": ["someone else's",
"别人的（阴性）",
"ajeno"
],
"ajenas": ["someone else's",
"别人的（阴性复数）",
"ajeno"
],
"ancianos": ["old man",
"老人（复数）",
"anciano"
],
"anteriores": ["previous",
"前一个（复数）",
"anterior"
],
"anuncios": ["advert",
"广告（复数）",
"anuncio"
],
"argumentos": ["argument",
"论据，理由（复数）",
"argumento"
],
"arpones": ["harpoon",
"鱼叉（复数）",
"arpón"
],
"artes": ["art",
"艺术（复数）",
"arte"
],
"asombrosa": ["astonishing",
"惊人的（阴性）",
"asombroso"
],
"ausencias": ["absence",
"缺少，不在（复数）",
"ausencia"
],
"aventuras": ["adventure",
"冒险（复数）",
"aventura"
],
"babilonios": ["Babylonian",
"巴比伦人（复数）",
"babilonio"
],
"bajísima": ["very low",
"极低的（阴性）",
"bajísimo"
],
"baldosas": ["tile",
"瓷砖（复数）",
"baldosa"
],
"bandos": ["side, faction",
"一派（复数）",
"bando"
],
"banqueros": ["banker",
"银行家（复数）",
"banquero"
],
"barrancos": ["ravine",
"深谷（复数）",
"barranco"
],
"bisontes": ["bison",
"野牛（复数）",
"bisonte"
],
"bocinas": ["horn",
"喇叭（复数）",
"bocina"
],
"bodas": ["wedding",
"婚礼（复数）",
"boda"
],
"breves": ["short",
"简短的（复数）",
"breve"
],
"bromistas": ["joker; playful",
"爱开玩笑的（复数）",
"bromista"
],
"buceadores": ["diver",
"潜水员（复数）",
"buceador"
],
"bueyes": ["ox",
"牛（复数）",
"buey"
],
"bulos": ["hoax",
"假消息（复数）",
"bulo"
],
"caballerías": ["chivalry (novelas de caballerías)",
"骑士（小说）（复数）",
"caballería"
],
"cabezas": ["head",
"头（复数）",
"cabeza"
],
"cabos": ["end; loose end (atar cabos)",
"线头（atar cabos：串起线索）（复数）",
"cabo"
],
"cabras": ["goat",
"山羊（复数）",
"cabra"
],
"cajones": ["drawer",
"抽屉（复数）",
"cajón"
],
"calientes": ["hot",
"热的（复数）",
"caliente"
],
"camareros": ["waiter",
"服务员（复数）",
"camarero"
],
"canales": ["channel",
"频道（复数）",
"canal"
],
"canaria": ["Canary (from the Canary Islands)",
"加那利的（阴性）",
"canario"
],
"cañones": ["cannon",
"大炮（复数）",
"cañón"
],
"carteles": ["poster, sign",
"海报，牌子（复数）",
"cartel"
],
"cartógrafos": ["mapmaker",
"制图师（复数）",
"cartógrafo"
],
"cascos": ["helmet; headphones (cascos)",
"头盔；耳机（cascos）（复数）",
"casco"
],
"casos": ["case",
"情况（复数）",
"caso"
],
"células": ["cell",
"细胞（复数）",
"célula"
],
"ceros": ["zero",
"零（复数）",
"cero"
],
"chavales": ["kid",
"小孩，年轻人（复数）",
"chaval"
],
"chinos": ["Chinese",
"中国的（复数）",
"chino"
],
"cicatrices": ["scar",
"疤（复数）",
"cicatriz"
],
"ciega": ["blind (a ciegas: blindly)",
"瞎的（a ciegas：摸黑）（阴性）",
"ciego"
],
"ciegas": ["blind (a ciegas: blindly)",
"瞎的（a ciegas：摸黑）（阴性复数）",
"ciego"
],
"ciertas": ["true; certain",
"真的；某个（阴性）（复数）",
"cierto"
],
"cigüeñas": ["stork",
"白鹳（复数）",
"cigüeña"
],
"codos": ["elbow (hablar por los codos: talk non-stop)",
"胳膊肘（hablar por los codos：话多）（复数）",
"codo"
],
"comerciantes": ["merchant",
"商人（复数）",
"comerciante"
],
"comienzos": ["beginning",
"开始（复数）",
"comienzo"
],
"conclusiones": ["conclusion",
"结论（复数）",
"conclusión"
],
"condiciones": ["condition",
"条件（复数）",
"condición"
],
"consonantes": ["consonant",
"辅音（复数）",
"consonante"
],
"conspiranoicas": ["conspiracy-minded",
"阴谋论的（阴性复数）",
"conspiranoico"
],
"continua": ["continuous",
"连续的（阴性）",
"continuo"
],
"contraria": ["opposite",
"相反的（阴性）",
"contrario"
],
"contraseñas": ["password",
"密码（复数）",
"contraseña"
],
"convencidos": ["convinced",
"确信的（复数）",
"convencido"
],
"conversaciones": ["conversation",
"谈话（复数）",
"conversación"
],
"cortinas": ["curtain",
"帘子，幕布（复数）",
"cortina"
],
"creativos": ["creative",
"有创意的（复数）",
"creativo"
],
"críticos": ["critic",
"批评者（复数）",
"crítico"
],
"cuentos": ["story, tale",
"故事（复数）",
"cuento"
],
"cuerdos": ["sane",
"神志清醒的（复数）",
"cuerdo"
],
"cuevas": ["cave",
"洞窟（复数）",
"cueva"
],
"culpables": ["guilty; culprit",
"有错的；肇事者（复数）",
"culpable"
],
"cuya": ["whose",
"……的（关系词）（阴性）",
"cuyo"
],
"datos": ["fact, data",
"数据（复数）",
"dato"
],
"décimas": ["tenth of a point",
"零点一分（复数）",
"décima"
],
"defectos": ["flaw",
"缺点（复数）",
"defecto"
],
"demasiada": ["too, too much",
"太，太多（阴性）",
"demasiado"
],
"dentada": ["toothed",
"有齿的（阴性）",
"dentado"
],
"descendientes": ["descendant",
"后代（复数）",
"descendiente"
],
"desconocidos": ["stranger",
"陌生人（复数）",
"desconocido"
],
"detalles": ["detail; kind gesture",
"细节；体贴（复数）",
"detalle"
],
"digna": ["worthy",
"值得的（阴性）",
"digno"
],
"directora": ["director, head",
"主任，馆长，导演（阴性）",
"director"
],
"distinta": ["different",
"不一样的（阴性）",
"distinto"
],
"diversas": ["various",
"各种各样的（阴性复数）",
"diverso"
],
"dueña": ["owner",
"主人（阴性）",
"dueño"
],
"duros": ["hard; old five-peseta coin",
"硬的，严厉的；旧硬币（复数）",
"duro"
],
"eclipses": ["eclipse",
"日食，月食（复数）",
"eclipse"
],
"empresas": ["company",
"公司（复数）",
"empresa"
],
"enfermeras": ["nurse",
"护士（复数）",
"enfermera"
],
"engranajes": ["gear",
"齿轮（复数）",
"engranaje"
],
"eñes": ["the letter ñ",
"字母 ñ（复数）",
"eñe"
],
"escaleras": ["stairs",
"楼梯（复数）",
"escalera"
],
"escalofríos": ["shiver",
"哆嗦（复数）",
"escalofrío"
],
"escalones": ["step",
"台阶（复数）",
"escalón"
],
"escuelas": ["school",
"学校（复数）",
"escuela"
],
"esculturas": ["sculpture",
"雕像（复数）",
"escultura"
],
"espacios": ["space",
"空间；一段时间（复数）",
"espacio"
],
"especies": ["species; kind",
"物种；种类（复数）",
"especie"
],
"espectáculos": ["show",
"表演（复数）",
"espectáculo"
],
"estaciones": ["station; season",
"车站；季节（复数）",
"estación"
],
"estafadores": ["swindler",
"骗子（复数）",
"estafador"
],
"estanterías": ["bookcase",
"书架（复数）",
"estantería"
],
"estupenda": ["great",
"极好的（阴性）",
"estupendo"
],
"fáciles": ["easy",
"容易的（复数）",
"fácil"
],
"farmacéutica": ["pharmacist",
"药剂师（阴性）",
"farmacéutico"
],
"fechas": ["date",
"日期（复数）",
"fecha"
],
"filtros": ["filter",
"滤镜（复数）",
"filtro"
],
"finos": ["fine",
"精细的（复数）",
"fino"
],
"folios": ["sheet of paper",
"一页纸（复数）",
"folio"
],
"fuerzas": ["strength",
"力气（复数）",
"fuerza"
],
"garabatos": ["scrawl",
"乱涂乱画（复数）",
"garabato"
],
"gargantas": ["throat",
"喉咙（复数）",
"garganta"
],
"gastos": ["expense",
"费用（复数）",
"gasto"
],
"golondrinas": ["swallow",
"燕子（复数）",
"golondrina"
],
"gorilas": ["gorilla",
"大猩猩（复数）",
"gorila"
],
"grados": ["degree",
"度（复数）",
"grado"
],
"graves": ["serious",
"严重的（复数）",
"grave"
],
"griegos": ["Greek",
"希腊的（复数）",
"griego"
],
"guardias": ["guard, duty",
"值班；警察（复数）",
"guardia"
],
"habitantes": ["inhabitant",
"居民（复数）",
"habitante"
],
"hablantes": ["speaker",
"说话人（复数）",
"hablante"
],
"helados": ["ice cream",
"冰淇淋（复数）",
"helado"
],
"hermosas": ["beautiful",
"美丽的（阴性复数）",
"hermoso"
],
"hija": ["son",
"儿子（阴性）",
"hijo"
],
"homologadas": ["certified",
"认证合格的（阴性复数）",
"homologado"
],
"huecos": ["gap",
"空位（复数）",
"hueco"
],
"huérfanos": ["orphan",
"孤儿（复数）",
"huérfano"
],
"imágenes": ["image",
"图像（复数）",
"imagen"
],
"imaginarias": ["imaginary",
"想象的（阴性复数）",
"imaginario"
],
"incendios": ["fire",
"火灾（复数）",
"incendio"
],
"incómoda": ["uncomfortable",
"不自在的（阴性）",
"incómodo"
],
"incompleta": ["incomplete",
"不完整的（阴性）",
"incompleto"
],
"independientes": ["independent",
"独立的（复数）",
"independiente"
],
"infinita": ["infinite",
"无限的（阴性）",
"infinito"
],
"infinitas": ["infinite",
"无限的（阴性复数）",
"infinito"
],
"ingeniosa": ["ingenious",
"巧妙的（阴性）",
"ingenioso"
],
"injusta": ["unfair",
"不公平的（阴性）",
"injusto"
],
"intacta": ["intact",
"完好的（阴性）",
"intacto"
],
"intenciones": ["intention",
"用意（复数）",
"intención"
],
"inútiles": ["useless",
"没用的（复数）",
"inútil"
],
"investigadores": ["researcher",
"研究人员（复数）",
"investigador"
],
"justos": ["fair; just",
"公平的；正好（复数）",
"justo"
],
"labios": ["lip",
"嘴唇（复数）",
"labio"
],
"lágrimas": ["tear",
"眼泪（复数）",
"lágrima"
],
"largos": ["long",
"长的（复数）",
"largo"
],
"latas": ["tin",
"罐头（复数）",
"lata"
],
"lecturas": ["reading",
"阅读（复数）",
"lectura"
],
"letras": ["letter; lyrics; handwriting",
"字母；歌词；字迹（复数）",
"letra"
],
"licencias": ["licence, liberty",
"自由发挥（复数）",
"licencia"
],
"límites": ["limit",
"界限，局限（复数）",
"límite"
],
"lingüistas": ["linguist",
"语言学家（复数）",
"lingüista"
],
"llenas": ["full",
"满的（复数）",
"lleno"
],
"lomos": ["spine (of a book)",
"书脊（复数）",
"lomo"
],
"magnífica": ["magnificent",
"极好的（阴性）",
"magnífico"
],
"malas": ["bad",
"坏的（复数）",
"malo"
],
"marinera": ["sailor; (tela marinera) something else",
"水手；（tela marinera）不得了（阴性）",
"marinero"
],
"marineros": ["sailor; (tela marinera) something else",
"水手；（tela marinera）不得了（复数）",
"marinero"
],
"matices": ["nuance",
"细微差别（复数）",
"matiz"
],
"memorias": ["memory",
"记忆；回忆录（复数）",
"memoria"
],
"mentiras": ["lie",
"谎话（复数）",
"mentira"
],
"menuda": ["tiny; (a menudo) often",
"娇小的；（a menudo）经常（阴性）",
"menudo"
],
"meses": ["month",
"月（复数）",
"mes"
],
"mismas": ["same",
"一样的（复数）",
"mismo"
],
"mismos": ["same",
"一样的（复数）",
"mismo"
],
"misteriosas": ["mysterious",
"神秘的（阴性复数）",
"misterioso"
],
"momentos": ["moment",
"时刻（复数）",
"momento"
],
"montones": ["pile",
"一堆（复数）",
"montón"
],
"mudanzas": ["move (of house)",
"搬家（复数）",
"mudanza"
],
"murmullos": ["murmur",
"嘀咕声（复数）",
"murmullo"
],
"museos": ["museum",
"博物馆（复数）",
"museo"
],
"negativa": ["negative",
"否定的（阴性）",
"negativo"
],
"nerviosa": ["nervous",
"紧张的（阴性）",
"nervioso"
],
"nocturnas": ["night",
"夜间的（阴性复数）",
"nocturno"
],
"normales": ["normal",
"正常的（复数）",
"normal"
],
"noticias": ["news",
"新闻（复数）",
"noticia"
],
"novelas": ["novel",
"小说（复数）",
"novela"
],
"objetos": ["object",
"东西（复数）",
"objeto"
],
"ofertas": ["offer",
"优惠，提议（复数）",
"oferta"
],
"olivos": ["olive tree",
"橄榄树（复数）",
"olivo"
],
"osos": ["bear",
"熊（复数）",
"oso"
],
"oxidadas": ["rusty",
"生锈的（阴性复数）",
"oxidado"
],
"oyentes": ["listener",
"听众（复数）",
"oyente"
],
"pálida": ["pale",
"苍白的（阴性）",
"pálido"
],
"paños": ["cloth",
"布（复数）",
"paño"
],
"participantes": ["participant",
"参与者（复数）",
"participante"
],
"patadas": ["kick",
"一脚（复数）",
"patada"
],
"pausas": ["pause",
"停顿（复数）",
"pausa"
],
"pecadores": ["sinner",
"罪人（复数）",
"pecador"
],
"pensamientos": ["thought",
"想法（复数）",
"pensamiento"
],
"pescadores": ["fisherman",
"渔民（复数）",
"pescador"
],
"pintarrajeada": ["scribbled on",
"被乱涂的（阴性）",
"pintarrajeado"
],
"pisos": ["flat; floor",
"公寓；楼层（复数）",
"piso"
],
"plana": ["flat",
"平的（阴性）",
"plano"
],
"polares": ["polar",
"极地的（复数）",
"polar"
],
"prejuicios": ["prejudice",
"偏见（复数）",
"prejuicio"
],
"premios": ["prize",
"奖（复数）",
"premio"
],
"propias": ["own",
"自己的（阴性）（复数）",
"propio"
],
"prudentes": ["cautious",
"谨慎的（复数）",
"prudente"
],
"psicólogos": ["psychologist",
"心理学家（复数）",
"psicólogo"
],
"públicos": ["public; audience",
"公共的；观众（复数）",
"público"
],
"puertas": ["door",
"门（复数）",
"puerta"
],
"quinta": ["fifth",
"第五（阴性）",
"quinto"
],
"redes": ["net, network",
"网（复数）",
"red"
],
"remedios": ["remedy",
"办法（复数）",
"remedio"
],
"reseñas": ["review",
"评价（复数）",
"reseña"
],
"respetos": ["respect",
"尊重（复数）",
"respeto"
],
"reuniones": ["meeting",
"会议（复数）",
"reunión"
],
"ridícula": ["ridiculous (quedar en ridículo: look a fool)",
"可笑的（quedar en ridículo：出丑）（阴性）",
"ridículo"
],
"rodeos": ["detour (andarse con rodeos: beat about the bush)",
"绕弯（复数）",
"rodeo"
],
"romanos": ["Roman",
"罗马的（复数）",
"romano"
],
"ruedas": ["wheel",
"轮子（复数）",
"rueda"
],
"rueditas": ["little wheel",
"小轮子（复数）",
"ruedita"
],
"rumbos": ["course, bearing",
"航向（复数）",
"rumbo"
],
"sabios": ["wise person",
"有智慧的人（复数）",
"sabio"
],
"santas": ["holy; saint",
"神圣的；圣人（阴性复数）",
"santo"
],
"seguidores": ["follower",
"粉丝（复数）",
"seguidor"
],
"sexta": ["sixth",
"第六（阴性）",
"sexto"
],
"silencios": ["silence",
"安静（复数）",
"silencio"
],
"simbólica": ["token, symbolic",
"象征性的（阴性）",
"simbólico"
],
"similares": ["similar",
"相似的（复数）",
"similar"
],
"sinceros": ["sincere",
"真诚的（复数）",
"sincero"
],
"situaciones": ["situation",
"情况（复数）",
"situación"
],
"sonidos": ["sound",
"声音（复数）",
"sonido"
],
"sospechosa": ["suspicious",
"可疑的（阴性）",
"sospechoso"
],
"tanta": ["so much",
"这么多（阴性）",
"tanto"
],
"tantos": ["so much",
"这么多（复数）",
"tanto"
],
"tapias": ["wall",
"围墙（复数）",
"tapia"
],
"teclados": ["keyboard",
"键盘（复数）",
"teclado"
],
"tediosa": ["tedious",
"枯燥的（阴性）",
"tedioso"
],
"temporadas": ["season",
"季（复数）",
"temporada"
],
"testigos": ["witness",
"证人（复数）",
"testigo"
],
"tibias": ["lukewarm",
"温热的（阴性复数）",
"tibio"
],
"títulos": ["title",
"标题（复数）",
"título"
],
"tonos": ["tone",
"音调（复数）",
"tono"
],
"tonterías": ["silly thing",
"傻话，小事（复数）",
"tontería"
],
"torpes": ["clumsy",
"笨拙的（复数）",
"torpe"
],
"tremenda": ["tremendous",
"惊人的（阴性）",
"tremendo"
],
"trucos": ["trick",
"诀窍（复数）",
"truco"
],
"turísticos": ["tourist (adj.)",
"旅游的（复数）",
"turístico"
],
"vacíos": ["empty",
"空的（复数）",
"vacío"
],
"verdaderas": ["true",
"真正的（阴性）（复数）",
"verdadero"
],
"veterana": ["senior, veteran",
"资历最老的（阴性）",
"veterano"
],
"viajeros": ["traveller",
"旅客（复数）",
"viajero"
],
"vigas": ["beam",
"房梁（复数）",
"viga"
],
"vocales": ["vowel",
"元音（复数）",
"vocal"
],
"voluntarios": ["volunteer",
"志愿者（复数）",
"voluntario"
],
"votos": ["vote",
"选票（复数）",
"voto"
],
"zonas": ["area",
"地区（复数）",
"zona"
],
"zoos": ["zoo",
"动物园（复数）",
"zoo"
],
"abanico": ["fan",
"扇子"
],
"abogado": ["lawyer",
"律师"
],
"absolución": ["acquittal",
"无罪判决"
],
"abundancia": ["abundance",
"丰富"
],
"académico": ["academy member, academic",
"院士，学者"
],
"acción": ["action",
"行动"
],
"acertijo": ["riddle",
"谜语"
],
"ácido": ["sour, acid",
"酸的"
],
"actor": ["actor",
"演员"
],
"actual": ["present-day",
"现在的"
],
"admirable": ["admirable",
"令人敬佩的"
],
"afinador": ["piano tuner",
"调音师"
],
"aguafiestas": ["killjoy",
"扫兴的人"
],
"aldana": ["Aldana (surname)",
"阿尔达纳（姓）"
],
"alfa": ["alpha; the donkey's name",
"阿尔法（驴的名字）"
],
"alféizar": ["windowsill",
"窗台"
],
"alumno": ["pupil",
"学生"
],
"annus": ["year (Latin)",
"年（拉丁语）"
],
"anochecer": ["nightfall",
"天黑"
],
"antelación": ["notice (con antelación: in advance)",
"提前（con antelación）"
],
"apetito": ["appetite",
"胃口"
],
"aplauso": ["applause",
"掌声"
],
"aprendiz": ["apprentice",
"学徒"
],
"arbitral": ["of the referee",
"裁判的"
],
"ardor": ["passion, heat",
"热情，激烈"
],
"argamasa": ["mortar",
"灰浆"
],
"arrebato": ["outburst, whim",
"一时冲动"
],
"artesano": ["craftsman",
"工匠"
],
"ático": ["penthouse, attic",
"顶楼"
],
"azorado": ["flustered",
"不好意思的"
],
"bacteria": ["bacterium",
"细菌"
],
"barandilla": ["railing",
"栏杆"
],
"batalla": ["battle",
"战斗"
],
"belladona": ["deadly nightshade",
"颠茄"
],
"benito": ["Benito (name)",
"贝尼托（人名）"
],
"beto": ["Beto (the other donkey)",
"贝托（另一头驴的名字）"
],
"biblioburro": ["donkey library",
"驴子图书馆"
],
"bienintencionado": ["well-meant",
"好心的"
],
"bienvenido": ["welcome",
"受欢迎的"
],
"bilingüe": ["bilingual",
"双语的"
],
"bisagra": ["hinge",
"合页"
],
"bofetada": ["slap",
"耳光"
],
"borroso": ["blurred",
"模糊的"
],
"brazalete": ["armband",
"袖标"
],
"brevemente": ["briefly",
"简短地"
],
"brindis": ["toast",
"祝酒"
],
"bruto": ["brute, rough",
"粗鲁的"
],
"burro": ["donkey",
"驴"
],
"cable": ["cable",
"电线"
],
"cacharro": ["gadget, thing",
"玩意儿"
],
"calcetines": ["socks",
"袜子（复数）",
"calcetín"
],
"camión": ["lorry",
"卡车"
],
"campana": ["bell",
"钟"
],
"cana": ["grey hair",
"白头发"
],
"canción": ["song",
"歌"
],
"cantidad": ["quantity",
"数量"
],
"capitanía": ["captaincy",
"队长职位"
],
"capítulo": ["chapter, episode",
"章，集"
],
"capricho": ["whim",
"一时兴起"
],
"carácter": ["character, personality",
"性格"
],
"caserío": ["hamlet",
"小村落"
],
"catalán": ["Catalan",
"加泰罗尼亚语"
],
"catedral": ["cathedral",
"大教堂"
],
"catedrático": ["professor",
"教授"
],
"cauto": ["cautious",
"谨慎的"
],
"ceniza": ["ash",
"灰"
],
"central": ["central; station",
"中央的；电站"
],
"cepa": ["vine",
"葡萄株"
],
"cerámica": ["pottery",
"陶器"
],
"chaparrón": ["downpour",
"阵雨"
],
"chef": ["chef",
"主厨"
],
"chisme": ["thingy; gossip",
"玩意儿；闲话"
],
"chispa": ["spark",
"火花，灵气"
],
"cima": ["top, peak",
"顶峰"
],
"circular": ["circulate",
"流传"
],
"ciudadano": ["citizen",
"市民"
],
"clásico": ["classic",
"经典的"
],
"colombia": ["Colombia",
"哥伦比亚"
],
"colombiano": ["Colombian",
"哥伦比亚的"
],
"comentario": ["remark",
"评论"
],
"comodidad": ["convenience, comfort",
"方便，舒适"
],
"comunes": ["common",
"普遍的（复数）",
"común"
],
"conciencia": ["conscience (a conciencia: thoroughly)",
"良心（a conciencia：认真地）"
],
"confidencia": ["confidence, secret",
"私下的话"
],
"consecuencia": ["consequence",
"结果"
],
"consenso": ["consensus",
"共识"
],
"conserje": ["caretaker",
"门卫"
],
"contraluz": ["against the light",
"逆光"
],
"copista": ["copyist",
"抄写员"
],
"corbata": ["tie",
"领带"
],
"corrector": ["proofreader",
"校对员"
],
"corteza": ["bark",
"树皮"
],
"cráter": ["crater",
"火山口"
],
"cromo": ["picture card",
"卡片"
],
"crónica": ["chronicle",
"史书，编年史"
],
"cuadriculado": ["rigid; squared",
"死板的；方格的"
],
"cuenco": ["bowl",
"碗"
],
"cuestionario": ["questionnaire",
"问卷"
],
"dama": ["lady, maid",
"女士，侍女"
],
"declaración": ["declaration, return",
"声明，申报"
],
"dedal": ["thimble",
"顶针"
],
"defensa": ["defence",
"辩护，保卫"
],
"defensor": ["defender",
"支持者"
],
"delicioso": ["delicious",
"美妙的"
],
"dentadura": ["set of teeth",
"牙齿"
],
"descendencia": ["offspring",
"后代"
],
"desgracia": ["misfortune",
"不幸"
],
"desierto": ["desert",
"沙漠"
],
"desorden": ["mess",
"混乱"
],
"destinatario": ["addressee",
"收信人"
],
"destino": ["fate; destination",
"命运；目的地"
],
"detractor": ["critic",
"反对者"
],
"diablo": ["devil",
"魔鬼"
],
"diagnóstico": ["diagnosis",
"诊断"
],
"diccionario": ["dictionary",
"词典"
],
"dictado": ["dictated",
"口授的"
],
"diego": ["Diego (name)",
"迭戈（人名）"
],
"diente": ["tooth",
"牙齿"
],
"dignidad": ["dignity",
"尊严"
],
"diluvio": ["flood, downpour",
"大雨"
],
"diminuto": ["tiny",
"极小的"
],
"doblaje": ["dubbing",
"配音"
],
"doña": ["title before a woman's first name",
"女士（放在名字前）"
],
"dramatismo": ["drama",
"夸张，戏剧性"
],
"duquesa": ["duchess",
"公爵夫人"
],
"eco": ["echo",
"回声"
],
"electricista": ["electrician",
"电工"
],
"elegante": ["elegant",
"优雅的"
],
"emilia": ["Emilia (name)",
"埃米利娅（人名）"
],
"empate": ["draw",
"平局"
],
"empleado": ["clerk, employee",
"职员"
],
"encantadísimo": ["absolutely delighted",
"高兴极了"
],
"encorvado": ["stooped",
"驼背的"
],
"encuesta": ["survey",
"民意调查"
],
"energúmeno": ["madman",
"发狂的人"
],
"engañoso": ["misleading",
"误导的"
],
"entendedor": ["one who understands",
"明白人"
],
"entorno": ["surroundings",
"环境"
],
"envuelto": ["wrapped",
"包着的",
"envolver"
],
"ergo": ["therefore (Latin)",
"所以（拉丁语）"
],
"erupción": ["eruption",
"喷发"
],
"escala": ["scale",
"音阶"
],
"escolar": ["school",
"学校的"
],
"escritor": ["writer",
"作家"
],
"escurridor": ["colander",
"沥水篮"
],
"espagne": ["Spain (French)",
"西班牙（法语）"
],
"espanha": ["Spain (Portuguese)",
"西班牙（葡萄牙语）"
],
"especialmente": ["especially",
"特别"
],
"espina": ["thorn (mala espina: bad feeling)",
"刺（mala espina：不祥的感觉）"
],
"estadísticamente": ["statistically",
"统计上"
],
"estanque": ["pond",
"池塘"
],
"estrecho": ["narrow",
"窄的"
],
"estricto": ["strict",
"严格的"
],
"eterno": ["eternal",
"永恒的"
],
"etimológico": ["etymological",
"词源的"
],
"eufemismo": ["euphemism",
"委婉语"
],
"evaristo": ["Evaristo (name)",
"埃瓦里斯托（人名）"
],
"evidente": ["obvious",
"明显的"
],
"evolución": ["evolution",
"进化"
],
"evolucionado": ["evolved",
"进化的"
],
"exclusiva": ["scoop",
"独家新闻"
],
"fabricante": ["manufacturer",
"厂商"
],
"facilidad": ["ease",
"容易，本领"
],
"fácilmente": ["easily",
"容易地"
],
"falda": ["skirt",
"裙子"
],
"fama": ["reputation, fame",
"名声"
],
"farola": ["street lamp",
"路灯"
],
"favorcillo": ["little favour",
"小忙"
],
"fermín": ["Fermín (name)",
"费尔明（人名）"
],
"fértil": ["fertile",
"肥沃的"
],
"fiable": ["reliable",
"可靠的"
],
"fideo": ["noodle",
"面条"
],
"filósofo": ["philosopher",
"哲学家"
],
"flecha": ["arrow",
"箭头"
],
"fondista": ["innkeeper",
"客栈老板"
],
"formalidad": ["reliability",
"守信用"
],
"fracaso": ["failure",
"失败"
],
"francés": ["French",
"法语，法国的"
],
"frito": ["fried",
"煎的，炸的"
],
"frontera": ["border",
"边界"
],
"futbolista": ["footballer",
"足球运动员"
],
"futuro": ["future",
"未来"
],
"galgo": ["greyhound",
"灵缇犬"
],
"gamba": ["prawn",
"虾"
],
"gasolinera": ["petrol station",
"加油站"
],
"general": ["general",
"将军"
],
"gesto": ["gesture, expression",
"举动，表情"
],
"gracioso": ["funny",
"好笑的"
],
"granito": ["granite",
"花岗岩"
],
"grieta": ["crack",
"裂痕"
],
"grúa": ["crane",
"起重机"
],
"guitarrista": ["guitarist",
"吉他手"
],
"halcón": ["falcon",
"猎鹰"
],
"hazaña": ["feat",
"壮举"
],
"hipnótico": ["hypnotic",
"让人着迷的"
],
"histórico": ["historical",
"历史的"
],
"homenaje": ["homage",
"致敬"
],
"honesto": ["honest",
"诚实的"
],
"horóscopo": ["horoscope",
"星座运势"
],
"hoyo": ["hole, hollow",
"坑"
],
"hueso": ["bone",
"骨头"
],
"huésped": ["guest",
"客人"
],
"humilde": ["humble",
"谦虚的"
],
"identidad": ["identity",
"身份，个性"
],
"ileso": ["unharmed",
"毫发无伤的"
],
"impar": ["odd (number)",
"单数的"
],
"impermeable": ["waterproof",
"防水的"
],
"imprudencia": ["recklessness",
"鲁莽"
],
"inauguración": ["opening",
"揭幕式"
],
"indescriptible": ["indescribable",
"难以形容的"
],
"indicativo": ["indicative",
"陈述式"
],
"infancia": ["childhood",
"童年"
],
"infanta": ["princess (of Spain)",
"（西班牙）公主"
],
"ingeniero": ["engineer",
"工程师"
],
"inicial": ["initial",
"名字缩写字母"
],
"inolvidable": ["unforgettable",
"难忘的"
],
"instrumento": ["instrument",
"乐器"
],
"interruptor": ["switch",
"开关"
],
"intraducible": ["untranslatable",
"无法翻译的"
],
"intrigante": ["intriguing",
"神秘的"
],
"irene": ["Irene (name)",
"伊雷内（人名）"
],
"irónico": ["ironic",
"讽刺的"
],
"irrenunciable": ["non-negotiable",
"不能放弃的"
],
"isleño": ["islander",
"岛上的人"
],
"italia": ["Italy",
"意大利"
],
"italiano": ["Italian",
"意大利语"
],
"jacinto": ["Jacinto (name)",
"哈辛托（人名）"
],
"japón": ["Japan",
"日本"
],
"jarabe": ["syrup",
"糖浆"
],
"jeroglífico": ["hieroglyphic",
"象形文字，天书"
],
"jugosidad": ["juiciness",
"多汁"
],
"juicio": ["trial; sense",
"审判；理智"
],
"kant": ["Kant (philosopher)",
"康德（哲学家）"
],
"kintsugi": ["kintsugi, mending with gold",
"金继（用金粉修陶器）"
],
"laca": ["lacquer",
"漆"
],
"ladrillo": ["brick",
"砖"
],
"lanzarote": ["Lanzarote (island)",
"兰萨罗特岛"
],
"larguísimo": ["very long",
"很长的"
],
"latín": ["Latin",
"拉丁语"
],
"librería": ["bookshop",
"书店"
],
"lienzo": ["canvas",
"画布"
],
"lindo": ["pretty (de lo lindo: a great deal)",
"漂亮的（de lo lindo：非常）"
],
"lógica": ["logic",
"逻辑"
],
"lógico": ["logical",
"合理的"
],
"lucas": ["Lucas (name)",
"卢卡斯（人名）"
],
"luciérnaga": ["firefly",
"萤火虫"
],
"lumbrera": ["genius",
"天才"
],
"madera": ["wood",
"木头"
],
"magia": ["magic",
"魔法"
],
"majestad": ["Majesty",
"陛下"
],
"manga": ["sleeve",
"袖子"
],
"mango": ["handle",
"柄"
],
"manía": ["odd dislike, craze",
"怪癖，反感"
],
"marca": ["brand",
"品牌"
],
"matasellos": ["postmark",
"邮戳"
],
"mediana": ["median",
"中位数"
],
"mediterráneo": ["Mediterranean",
"地中海的"
],
"menina": ["maid of honour",
"宫娥"
],
"mensajero": ["messenger",
"信使"
],
"mero": ["mere",
"仅仅的"
],
"metáfora": ["metaphor",
"比喻"
],
"meteorológico": ["weather",
"天气的"
],
"millonario": ["millionaire",
"百万富翁"
],
"modestia": ["modesty",
"谦虚"
],
"mostrador": ["counter",
"柜台"
],
"muchacho": ["lad",
"小伙子"
],
"muchacha": ["girl",
"姑娘"
],
"mueca": ["funny face",
"鬼脸"
],
"muela": ["back tooth",
"臼齿"
],
"muletilla": ["filler word",
"口头禅"
],
"municipal": ["municipal",
"市政的"
],
"nadia": ["Nadia (name)",
"纳迪娅（人名）"
],
"natural": ["natural",
"自然的"
],
"naturalmente": ["naturally",
"当然"
],
"náufrago": ["castaway",
"遇上海难的人"
],
"negrura": ["blackness",
"漆黑"
],
"noble": ["noble",
"高尚的"
],
"nogal": ["walnut tree",
"核桃树"
],
"nostalgia": ["nostalgia",
"怀旧"
],
"notario": ["notary",
"公证员"
],
"novedad": ["novelty",
"新鲜事"
],
"ny": ["the letters ny",
"字母 ny"
],
"obediente": ["obedient",
"听话的"
],
"objeción": ["objection",
"反对意见"
],
"objeciones": ["objections",
"反对意见（复数）",
"objeción"
],
"obstante": ["(no obstante: nevertheless)",
"（no obstante：然而）"
],
"olla": ["pot",
"锅"
],
"omiso": ["(hacer caso omiso: ignore)",
"（hacer caso omiso：不理会）"
],
"optimismo": ["optimism",
"乐观"
],
"orgullo": ["pride",
"骄傲，面子"
],
"ornamental": ["ornamental",
"观赏的"
],
"orquesta": ["orchestra",
"乐队"
],
"orzán": ["Orzán (valley)",
"奥尔桑（山谷名）"
],
"oscuras": ["(a oscuras: in the dark)",
"（a oscuras：黑暗中）"
],
"pajita": ["straw",
"吸管"
],
"palma": ["palm (La Palma: an island)",
"棕榈（La Palma：拉帕尔马岛）"
],
"panadería": ["baker's shop",
"面包店"
],
"pañuelo": ["handkerchief",
"手帕"
],
"paradoja": ["paradox",
"矛盾，悖论"
],
"páramo": ["moor",
"荒原"
],
"pareja": ["couple",
"夫妻，情侣"
],
"parentesco": ["kinship",
"亲属关系"
],
"parodia": ["parody",
"戏仿"
],
"partitura": ["score",
"乐谱"
],
"pasajero": ["passenger",
"乘客"
],
"patinete": ["scooter",
"滑板车"
],
"pecado": ["sinned; sin",
"犯错；罪过"
],
"peldaño": ["step, rung",
"梯级"
],
"pelea": ["fight",
"争吵"
],
"penumbra": ["half-light",
"微光"
],
"pepinillo": ["gherkin",
"腌黄瓜"
],
"perdiz": ["partridge",
"山鹑"
],
"pergamino": ["parchment",
"羊皮纸"
],
"periódico": ["newspaper",
"报纸"
],
"perrito": ["little dog",
"小狗"
],
"pértiga": ["pole",
"长杆"
],
"pesadilla": ["nightmare",
"噩梦"
],
"pestaña": ["eyelash",
"睫毛"
],
"piadoso": ["merciful (mentira piadosa: white lie)",
"仁慈的（mentira piadosa：善意的谎言）"
],
"picor": ["pepperiness, itch",
"辣感，痒"
],
"piedad": ["mercy",
"怜悯"
],
"pijama": ["pyjamas",
"睡衣"
],
"pila": ["battery",
"电池"
],
"píldora": ["pill",
"药丸"
],
"pincel": ["paintbrush",
"画笔"
],
"platanera": ["banana plant",
"香蕉树"
],
"poderoso": ["powerful",
"有权势的"
],
"polilla": ["moth",
"飞蛾"
],
"polvo": ["dust, powder",
"粉末，灰尘"
],
"poquísimo": ["very little",
"极少"
],
"portugués": ["Portuguese",
"葡萄牙语"
],
"práctico": ["practical",
"实用的"
],
"precisión": ["precision",
"精确"
],
"preciso": ["precise",
"准确的"
],
"preguntita": ["little question",
"小问题"
],
"prenda": ["garment",
"衣服"
],
"preocupante": ["worrying",
"令人担心的"
],
"prestigio": ["prestige",
"声望"
],
"presupuesto": ["budget, quote",
"预算，报价"
],
"probable": ["likely",
"可能的"
],
"procesión": ["procession",
"队伍"
],
"promesa": ["promise",
"诺言"
],
"puntualidad": ["punctuality",
"准时"
],
"pureza": ["purity",
"纯正"
],
"quienquiera": ["whoever",
"无论谁"
],
"quimera": ["pipe dream",
"空想"
],
"rasgo": ["trait",
"特征"
],
"rayita": ["little line",
"小线"
],
"recado": ["message",
"口信"
],
"recelo": ["suspicion",
"疑虑"
],
"recetario": ["cookery book",
"食谱"
],
"recodo": ["bend",
"弯"
],
"récord": ["record",
"纪录"
],
"reflexión": ["reflection",
"思考"
],
"regla": ["rule",
"规则"
],
"reinado": ["reign",
"统治时期"
],
"relojero": ["watchmaker",
"钟表匠"
],
"remite": ["return address",
"寄件地址"
],
"renta": ["income",
"收入"
],
"representante": ["representative",
"代表"
],
"repuesto": ["spare",
"备用"
],
"retranca": ["dry wit",
"话里藏针的幽默"
],
"retrato": ["portrait",
"肖像"
],
"reverso": ["back",
"背面"
],
"riesgo": ["risk",
"风险"
],
"ristre": ["(en ristre: at the ready)",
"（en ristre：拿好准备着）"
],
"ritmo": ["pace, rhythm",
"节奏"
],
"roca": ["rock",
"岩石"
],
"romero": ["rosemary",
"迷迭香"
],
"rosca": ["thread of a screw",
"螺纹"
],
"salario": ["salary",
"工资"
],
"samurái": ["samurai",
"（日本）武士"
],
"segovia": ["Segovia (city)",
"塞哥维亚（城市）"
],
"selección": ["selection",
"选择"
],
"selectivo": ["selective",
"有选择性的"
],
"semáforo": ["traffic light",
"红绿灯"
],
"semejante": ["such, similar",
"这样的，类似的"
],
"sensato": ["sensible",
"明智的"
],
"sentimental": ["sentimental",
"多愁善感的"
],
"señal": ["sign",
"信号，标志"
],
"seña": ["sign; address",
"记号；地址"
],
"señoría": ["Your Honour",
"法官大人"
],
"siestecita": ["little nap",
"小午睡"
],
"simultáneo": ["simultaneous",
"同时的"
],
"sinfonía": ["symphony",
"交响乐"
],
"soberbio": ["superb",
"极好的"
],
"soledad": ["loneliness",
"孤独"
],
"sonoro": ["loud, resounding",
"响亮的"
],
"sorbo": ["sip",
"一小口"
],
"sordo": ["deaf",
"聋的"
],
"soriano": ["Soriano (surname)",
"索里亚诺（姓）"
],
"subjuntivo": ["subjunctive",
"虚拟式"
],
"subtítulo": ["subtitle",
"字幕"
],
"sumo": ["(a lo sumo: at most)",
"（a lo sumo：顶多）"
],
"superficie": ["surface",
"表面"
],
"tablas": ["draw (chess); boards",
"和棋；木板"
],
"tacañería": ["stinginess",
"小气"
],
"tamaño": ["size",
"大小"
],
"tanque": ["tank",
"水箱"
],
"tecla": ["key",
"琴键"
],
"técnicamente": ["technically",
"严格说来"
],
"telediario": ["TV news",
"电视新闻"
],
"telepatía": ["telepathy",
"心灵感应"
],
"terminación": ["ending",
"词尾"
],
"terminaciones": ["endings",
"词尾（复数）",
"terminación"
],
"titular": ["headline",
"标题"
],
"tomadura": ["(tomadura de pelo: leg-pull)",
"（tomadura de pelo：耍人）"
],
"tornillo": ["screw",
"螺丝"
],
"torre": ["tower",
"塔"
],
"tostón": ["bore",
"无聊的东西"
],
"tozudo": ["stubborn",
"顽固的"
],
"tradicional": ["traditional",
"传统的"
],
"traductor": ["translator",
"翻译"
],
"trágico": ["tragic",
"悲惨的"
],
"transitable": ["passable",
"走得通的"
],
"trapo": ["rag, cloth",
"布"
],
"trescientos": ["three hundred",
"三百"
],
"tropiezo": ["stumble",
"磕绊"
],
"trueque": ["barter",
"以物换物"
],
"únicamente": ["only",
"仅仅"
],
"uña": ["nail, claw",
"指甲，爪子"
],
"urgente": ["urgent",
"紧急的"
],
"útil": ["useful",
"有用的"
],
"válido": ["valid",
"有效的"
],
"vara": ["stick, rod",
"杆子"
],
"velázquez": ["Velázquez (painter)",
"委拉斯开兹（画家）"
],
"venenoso": ["poisonous",
"有毒的"
],
"venia": ["permission",
"（法庭上的）许可"
],
"vestuario": ["dressing room",
"更衣室"
],
"víctima": ["victim",
"受害者"
],
"vid": ["vine",
"葡萄藤"
],
"vides": ["vines",
"葡萄藤（复数）",
"vid"
],
"villano": ["villain",
"反派"
],
"villarisueña": ["Villarisueña (invented village)",
"笑村（编造的村名）"
],
"xvi": ["16th",
"第十六"
],
"xviii": ["18th",
"第十八"
],
"xx": ["20th",
"第二十"
],
"zas": ["bang!",
"啪！"
],
"adora": ["he/she adores",
"喜爱（现在时，他/她/您）",
"adorar"
],
"ambas": ["both",
"两者都（阴性）",
"ambos"
],
"trescientas": ["three hundred",
"三百（阴性）",
"trescientos"
],
"acierto": ["success, right choice",
"正确的选择，成功"
],
"aprieto": ["tight spot",
"困境"
],
"asombro": ["astonishment",
"惊讶"
],
"asomo": ["(ni por asomo: not in the slightest)",
"（ni por asomo：一点也不）"
],
"comidas": ["meals",
"饭，聚餐（复数）",
"comida"
],
"correos": ["post office",
"邮局"
],
"crujido": ["crunching sound",
"嘎吱声"
],
"debido": ["due (como es debido: properly)",
"应有的（como es debido：像样地）"
],
"despedidas": ["goodbyes",
"告别（复数）",
"despedida"
],
"disparate": ["nonsense",
"胡话"
],
"doble": ["double",
"两倍"
],
"encaje": ["lace",
"花边"
],
"enterados": ["aware (darse por enterado: to acknowledge)",
"知道了的",
"enterar"
],
"entierro": ["funeral",
"葬礼"
],
"estrellado": ["starry",
"布满星星的"
],
"hilo": ["thread (un hilo de voz: a tiny voice)",
"线（un hilo de voz：很小的声音）"
],
"informe": ["report",
"报告"
],
"invento": ["invention",
"发明"
],
"lava": ["lava",
"熔岩"
],
"miradas": ["looks, gazes",
"目光（复数）",
"mirada"
],
"retoque": ["finishing touch",
"小修改"
],
"retratados": ["people portrayed",
"被画的人",
"retratar"
],
"salida": ["way out",
"出路，解决办法"
],
"sospecha": ["suspicion",
"怀疑，猜想"
],
"suspiro": ["sigh",
"叹息，一口气"
],
"tapa": ["lid",
"盖子"
],
"traje": ["suit",
"西装"
],
"valle": ["valley",
"山谷"
],
"vela": ["candle",
"蜡烛"
],
"visita": ["visit",
"拜访"
],
"visitas": ["visits",
"拜访（复数）",
"visita"
],
"acta": ["minutes of a meeting",
"会议记录"
],
"muda": ["mute, silent",
"沉默的，哑的（阴性）",
"mudo"
],
"estrellada": ["starry",
"布满星星的（阴性）",
"estrellado"
],
"abandono": ["to abandon (I)",
"抛弃（现在时，我）",
"abandonar"
],
"abolir": ["to abolish",
"废除（原形）",
"abolir"
],
"abrazaban": ["to hug (they, past, ongoing)",
"拥抱（过去时，持续或习惯，他们）",
"abrazar"
],
"abrazados": ["to hug (past participle)",
"拥抱（分词，已经）",
"abrazar"
],
"abren": ["to open (they)",
"打开（现在时，他们）",
"abrir"
],
"abriera": ["to open (I/he/she, past subjunctive)",
"打开（虚拟式过去时，我／他/她/您）",
"abrir"
],
"abrigan": ["to keep warm (they)",
"保暖（现在时，他们）",
"abrigar"
],
"abrochó": ["to button up (he/she, past)",
"扣（扣子）（过去时，一次性，他/她/您）",
"abrochar"
],
"abstengo": ["to abstain (I)",
"弃权（现在时，我）",
"abstener"
],
"abstenido": ["to abstain (past participle)",
"弃权（分词，已经）",
"abstener"
],
"abusa": ["to overuse, abuse (he/she)",
"滥用（现在时，他/她/您）",
"abusar"
],
"acabáramos": ["to finish (we, past subjunctive)",
"结束；做完（虚拟式过去时，我们）",
"acabar"
],
"acabaron": ["to finish (they, past)",
"结束；做完（过去时，一次性，他们）",
"acabar"
],
"acaben": ["to finish (they, subjunctive)",
"结束；做完（虚拟式，他们）",
"acabar"
],
"aceptado": ["to accept (past participle)",
"接受（分词，已经）",
"aceptar"
],
"acercarse": ["to bring near; to come closer",
"靠近（后面连着 se）",
"acercar"
],
"acerque": ["to bring near; to come closer (I/he/she, subjunctive)",
"靠近（虚拟式，我／他/她/您）",
"acercar"
],
"achaca": ["to put down to (he/she)",
"归咎于（现在时，他/她/您）",
"achacar"
],
"achacas": ["to put down to (you)",
"归咎于（现在时，你）",
"achacar"
],
"aclaran": ["to clear up (they)",
"弄清楚（现在时，他们）",
"aclarar"
],
"acompaña": ["to go with (he/she)",
"陪伴（现在时，他/她/您）",
"acompañar"
],
"acostumbrado": ["to get used to (past participle)",
"使习惯；习惯（分词，已经）",
"acostumbrar"
],
"activas": ["to activate (you)",
"激活（现在时，你）",
"activar"
],
"acude": ["to turn to (he/she)",
"求助于（现在时，他/她/您）",
"acudir"
],
"acuerda": ["to agree; to remember (acordarse) (he/she)",
"约定；记得（acordarse）（现在时，他/她/您）",
"acordar"
],
"acusa": ["to accuse (he/she)",
"指责；指控（现在时，他/她/您）",
"acusar"
],
"adelantaba": ["to move forward (I/he/she, past, ongoing)",
"提前；拨快（过去时，持续或习惯，我／他/她/您）",
"adelantar"
],
"adelántate": ["to move forward (you, command)",
"提前；拨快（命令式，你，后面连着 te）",
"adelantar"
],
"adivinan": ["to guess (they)",
"猜（现在时，他们）",
"adivinar"
],
"adivinar": ["to guess",
"猜（原形）",
"adivinar"
],
"admitir": ["to admit; to allow",
"承认；允许（原形）",
"admitir"
],
"admito": ["to admit; to allow (I)",
"承认；允许（现在时，我）",
"admitir"
],
"afinado": ["to sharpen; to tune (past participle)",
"使更灵敏；调音（分词，已经）",
"afinar"
],
"agota": ["to exhaust (he/she)",
"使疲惫；用尽（现在时，他/她/您）",
"agotar"
],
"agradecieras": ["to thank; to appreciate (you, past subjunctive)",
"感谢（虚拟式过去时，你）",
"agradecer"
],
"aguantándose": ["to put up with; to last (-ing form)",
"忍受；坚持（进行式，正在，后面连着 se）",
"aguantar"
],
"ahorraban": ["to save (they, past, ongoing)",
"节省（过去时，持续或习惯，他们）",
"ahorrar"
],
"alarga": ["to lengthen, drag on (he/she)",
"拖长（现在时，他/她/您）",
"alargar"
],
"alargada": ["to lengthen, drag on (past participle)",
"拖长（分词，已经）",
"alargar"
],
"alegar": ["to plead, argue",
"申辩（原形）",
"alegar"
],
"alegra": ["to make happy (he/she)",
"使高兴（现在时，他/她/您）",
"alegrar"
],
"alimento": ["to feed (I)",
"喂养；提供食物（现在时，我）",
"alimentar"
],
"aliñar": ["to dress (a salad)",
"调味，拌（沙拉）（原形）",
"aliñar"
],
"alterar": ["to disturb",
"扰乱（原形）",
"alterar"
],
"alumbren": ["to light, shine (they, subjunctive)",
"照亮（虚拟式，他们）",
"alumbrar"
],
"alzaba": ["to raise (I/he/she, past, ongoing)",
"抬高（过去时，持续或习惯，我／他/她/您）",
"alzar"
],
"amanecer": ["to dawn; to wake up",
"天亮；醒来时（原形）",
"amanecer"
],
"andes": ["to walk (you, subjunctive)",
"走路（虚拟式，你）",
"andar"
],
"anotaba": ["to note down (I/he/she, past, ongoing)",
"记下（过去时，持续或习惯，我／他/她/您）",
"anotar"
],
"añadió": ["to add (he/she, past)",
"加上（过去时，一次性，他/她/您）",
"añadir"
],
"apagar": ["to turn off",
"关掉；熄灭（原形）",
"apagar"
],
"apaguen": ["to turn off (they, subjunctive)",
"关掉；熄灭（虚拟式，他们）",
"apagar"
],
"apañaban": ["to manage, get by (they, past, ongoing)",
"凑合，应付（过去时，持续或习惯，他们）",
"apañar"
],
"apartarse": ["to set aside",
"挪开；留出（后面连着 se）",
"apartar"
],
"apearse": ["to get off, dismount",
"下车，下马（后面连着 se）",
"apear"
],
"aplacemos": ["to postpone (we, subjunctive)",
"推迟（虚拟式，我们）",
"aplazar"
],
"aplaudiré": ["to clap (I, will)",
"鼓掌（将来时，我）",
"aplaudir"
],
"apréndela": ["to learn (you, command)",
"学习（命令式，你，后面连着 la）",
"aprender"
],
"aprenderás": ["to learn (you, will)",
"学习（将来时，你）",
"aprender"
],
"aprendes": ["to learn (you)",
"学习（现在时，你）",
"aprender"
],
"aprendida": ["to learn (past participle)",
"学习（分词，已经）",
"aprender"
],
"aprobado": ["to pass (an exam) (past participle)",
"及格（分词，已经）",
"aprobar"
],
"apunta": ["to write down; to sign up (he/she)",
"记下；报名（现在时，他/她/您）",
"apuntar"
],
"apures": ["to worry, hurry (you, subjunctive)",
"使着急（虚拟式，你）",
"apurar"
],
"arranca": ["to start (he/she)",
"启动（现在时，他/她/您）",
"arrancar"
],
"arrancado": ["to start (past participle)",
"启动（分词，已经）",
"arrancar"
],
"arréglala": ["to fix (you, command)",
"修理（命令式，你，后面连着 la）",
"arreglar"
],
"arreglarlo": ["to fix",
"修理（后面连着 lo）",
"arreglar"
],
"arreglaste": ["to fix (you, past)",
"修理（过去时，一次性，你）",
"arreglar"
],
"arriesgar": ["to risk",
"冒险（原形）",
"arriesgar"
],
"arrullar": ["to lull",
"哄睡（原形）",
"arrullar"
],
"asegure": ["to assure; to make sure (I/he/she, subjunctive)",
"保证；确认（虚拟式，我／他/她/您）",
"asegurar"
],
"asintió": ["to nod, agree (he/she, past)",
"点头同意（过去时，一次性，他/她/您）",
"asentir"
],
"asombrarse": ["to amaze",
"使惊讶（后面连着 se）",
"asombrar"
],
"asumir": ["to accept; to take on",
"承担；接受（原形）",
"asumir"
],
"asusta": ["to frighten (he/she)",
"吓唬（现在时，他/她/您）",
"asustar"
],
"atardeció": ["to get dark (he/she, past)",
"天黑，傍晚来临（过去时，一次性，他/她/您）",
"atardecer"
],
"atento": ["to attend to (past participle)",
"接待；照料（分词，已经）",
"atender"
],
"aterriza": ["to land (he/she)",
"着陆（现在时，他/她/您）",
"aterrizar"
],
"atrasa": ["to run slow, delay (he/she)",
"走慢，推迟（现在时，他/她/您）",
"atrasar"
],
"avanzo": ["to move forward (I)",
"前进（现在时，我）",
"avanzar"
],
"avisaba": ["to let know; to warn (I/he/she, past, ongoing)",
"通知；提醒（过去时，持续或习惯，我／他/她/您）",
"avisar"
],
"avisaría": ["to let know; to warn (I/he/she, would)",
"通知；提醒（条件式，我／他/她/您）",
"avisar"
],
"barre": ["to sweep (he/she)",
"扫地（现在时，他/她/您）",
"barrer"
],
"barrer": ["to sweep",
"扫地（原形）",
"barrer"
],
"barriéndome": ["to sweep (-ing form)",
"扫地（进行式，正在，后面连着 me）",
"barrer"
],
"bastan": ["to be enough (they)",
"足够（现在时，他们）",
"bastar"
],
"baste": ["to be enough (I/he/she, subjunctive)",
"足够（虚拟式，我／他/她/您）",
"bastar"
],
"buscándolo": ["to look for (-ing form)",
"寻找（进行式，正在，后面连着 lo）",
"buscar"
],
"buscarle": ["to look for",
"寻找（后面连着 le）",
"buscar"
],
"busqué": ["to look for (I, past)",
"寻找（过去时，一次性，我）",
"buscar"
],
"caía": ["to fall (I/he/she, past, ongoing)",
"掉；摔倒（过去时，持续或习惯，我／他/她/您）",
"caer"
],
"calculó": ["to work out (he/she, past)",
"计算（过去时，一次性，他/她/您）",
"calcular"
],
"calla": ["to be quiet (he/she)",
"不说话（现在时，他/她/您）",
"callar"
],
"calmar": ["to calm down",
"使平静（原形）",
"calmar"
],
"cambiase": ["to change (you, command)",
"改变；交换（命令式，你，后面连着 se）",
"cambiar"
],
"cambies": ["to change (you, subjunctive)",
"改变；交换（虚拟式，你）",
"cambiar"
],
"cansa": ["to tire (he/she)",
"使疲倦（现在时，他/她/您）",
"cansar"
],
"carga": ["to load; to charge (he/she)",
"装载；充电（现在时，他/她/您）",
"cargar"
],
"cargar": ["to load; to charge",
"装载；充电（原形）",
"cargar"
],
"cargarte": ["to load; to charge",
"装载；充电（后面连着 te）",
"cargar"
],
"cargó": ["to load; to charge (he/she, past)",
"装载；充电（过去时，一次性，他/她/您）",
"cargar"
],
"cavan": ["to dig (they)",
"挖（现在时，他们）",
"cavar"
],
"cavar": ["to dig",
"挖（原形）",
"cavar"
],
"ceder": ["to give up (a place)",
"让出（原形）",
"ceder"
],
"cedo": ["to give up (a place) (I)",
"让出（现在时，我）",
"ceder"
],
"cerrar": ["to close",
"关上（原形）",
"cerrar"
],
"chafado": ["to spoil, crush (past participle)",
"弄糟，压扁（分词，已经）",
"chafar"
],
"chafarte": ["to spoil, crush",
"弄糟，压扁（后面连着 te）",
"chafar"
],
"chirríe": ["to squeak; to grate (I/he/she, subjunctive)",
"吱吱响；使不舒服（虚拟式，我／他/她/您）",
"chirriar"
],
"chocarle": ["to crash; to surprise",
"碰撞；使惊讶（后面连着 le）",
"chocar"
],
"cobra": ["to charge; to be paid (he/she)",
"收钱；领钱（现在时，他/她/您）",
"cobrar"
],
"cogía": ["to take (I/he/she, past, ongoing)",
"拿；坐（车）（过去时，持续或习惯，我／他/她/您）",
"coger"
],
"cogiera": ["to take (I/he/she, past subjunctive)",
"拿；坐（车）（虚拟式过去时，我／他/她/您）",
"coger"
],
"coincidan": ["to coincide (they, subjunctive)",
"同时发生；一致（虚拟式，他们）",
"coincidir"
],
"colando": ["to slip in; to jump the queue (-ing form)",
"溜进；插队（进行式，正在）",
"colar"
],
"colar": ["to slip in; to jump the queue",
"溜进；插队（原形）",
"colar"
],
"coleccionaba": ["to collect (I/he/she, past, ongoing)",
"收集（过去时，持续或习惯，我／他/她/您）",
"coleccionar"
],
"colgado": ["to hang up (past participle)",
"挂；挂断（分词，已经）",
"colgar"
],
"colgaría": ["to hang up (I/he/she, would)",
"挂；挂断（条件式，我／他/她/您）",
"colgar"
],
"colocar": ["to place",
"放置（原形）",
"colocar"
],
"comentarlo": ["to mention; to comment",
"提到；评论（后面连着 lo）",
"comentar"
],
"comeríamos": ["to eat (we, would)",
"吃（条件式，我们）",
"comer"
],
"comerse": ["to eat",
"吃（后面连着 se）",
"comer"
],
"compadecían": ["to pity (they, past, ongoing)",
"同情（过去时，持续或习惯，他们）",
"compadecer"
],
"compárense": ["to compare (they, command)",
"比较（命令式，他们，后面连着 se）",
"comparar"
],
"compartierais": ["to share (you all, past subjunctive)",
"分享（虚拟式过去时，你们）",
"compartir"
],
"compartirlas": ["to share",
"分享（后面连着 las）",
"compartir"
],
"complica": ["to complicate (he/she)",
"使复杂（现在时，他/她/您）",
"complicar"
],
"compraba": ["to buy (I/he/she, past, ongoing)",
"买（过去时，持续或习惯，我／他/她/您）",
"comprar"
],
"compraría": ["to buy (I/he/she, would)",
"买（条件式，我／他/她/您）",
"comprar"
],
"compre": ["to buy (I/he/she, subjunctive)",
"买（虚拟式，我／他/她/您）",
"comprar"
],
"compréndalo": ["to understand (he/she, command)",
"理解（命令式，他/她/您，后面连着 lo）",
"comprender"
],
"comprender": ["to understand",
"理解（原形）",
"comprender"
],
"comprobó": ["to check (he/she, past)",
"核实（过去时，一次性，他/她/您）",
"comprobar"
],
"comunica": ["to communicate (he/she)",
"沟通（现在时，他/她/您）",
"comunicar"
],
"concedido": ["to grant (past participle)",
"承认，给予（分词，已经）",
"conceder"
],
"concluyó": ["to conclude (he/she, past)",
"得出结论（过去时，一次性，他/她/您）",
"concluir"
],
"conformo": ["to be happy with (I)",
"满足于（现在时，我）",
"conformar"
],
"conseguimos": ["to get; to manage (we; we, past)",
"得到；做到（现在时，我们；过去时，一次性，我们）",
"conseguir"
],
"consiste": ["to consist (he/she)",
"在于（现在时，他/她/您）",
"consistir"
],
"consolar": ["to comfort",
"安慰（原形）",
"consolar"
],
"constan": ["to be on record (they)",
"确知；有记录（现在时，他们）",
"constar"
],
"constara": ["to be on record (I/he/she, past subjunctive)",
"确知；有记录（虚拟式过去时，我／他/她/您）",
"constar"
],
"construyó": ["to build (he/she, past)",
"建造（过去时，一次性，他/她/您）",
"construir"
],
"consuelo": ["to comfort (I)",
"安慰（现在时，我）",
"consolar"
],
"consultar": ["to consult",
"咨询（原形）",
"consultar"
],
"contada": ["to tell; to count (past participle)",
"讲述；数（分词，已经）",
"contar"
],
"contarán": ["to tell; to count (they, will)",
"讲述；数（将来时，他们）",
"contar"
],
"contarlo": ["to tell; to count",
"讲述；数（后面连着 lo）",
"contar"
],
"contárselo": ["to tell; to count",
"讲述；数（后面连着 se lo）",
"contar"
],
"conteste": ["to answer (I/he/she, subjunctive)",
"回答（虚拟式，我／他/她/您）",
"contestar"
],
"contradice": ["to contradict (he/she)",
"反驳，自相矛盾（现在时，他/她/您）",
"contradecir"
],
"contrató": ["to hire (he/she, past)",
"雇用（过去时，一次性，他/她/您）",
"contratar"
],
"convencen": ["to convince (they)",
"说服（现在时，他们）",
"convencer"
],
"convertir": ["to turn into",
"变成（原形）",
"convertir"
],
"convierto": ["to turn into (I)",
"变成（现在时，我）",
"convertir"
],
"conviniera": ["to be advisable (I/he/she, past subjunctive)",
"最好；合适（虚拟式过去时，我／他/她/您）",
"convenir"
],
"conviviendo": ["to live together (-ing form)",
"共同生活（进行式，正在）",
"convivir"
],
"copia": ["to copy (he/she)",
"抄；复制（现在时，他/她/您）",
"copiar"
],
"copiaban": ["to copy (they, past, ongoing)",
"抄；复制（过去时，持续或习惯，他们）",
"copiar"
],
"copiado": ["to copy (past participle)",
"抄；复制（分词，已经）",
"copiar"
],
"copie": ["to copy (I/he/she, subjunctive)",
"抄；复制（虚拟式，我／他/她/您）",
"copiar"
],
"corramos": ["to run (we, subjunctive)",
"跑（虚拟式，我们）",
"correr"
],
"correctos": ["to correct (past participle)",
"改正（分词，已经）",
"corregir"
],
"corroe": ["to corrode, eat away (he/she)",
"腐蚀，折磨（现在时，他/她/您）",
"corroer"
],
"crea": ["to create (he/she)",
"创造（现在时，他/她/您）",
"crear"
],
"creería": ["to believe; to think (I/he/she, would)",
"相信；认为（条件式，我／他/她/您）",
"creer"
],
"creerte": ["to believe; to think",
"相信；认为（后面连着 te）",
"creer"
],
"creías": ["to believe; to think (you, past, ongoing)",
"相信；认为（过去时，持续或习惯，你）",
"creer"
],
"crucen": ["to cross (they, subjunctive)",
"穿过（虚拟式，他们）",
"cruzar"
],
"cruzaron": ["to cross (they, past)",
"穿过（过去时，一次性，他们）",
"cruzar"
],
"cruzarse": ["to cross",
"穿过（后面连着 se）",
"cruzar"
],
"cuajada": ["to set (past participle)",
"凝固（分词，已经）",
"cuajar"
],
"cubriendo": ["to cover; to be deep (-ing form)",
"盖住；水没过人（进行式，正在）",
"cubrir"
],
"cuece": ["to cook, simmer (he/she)",
"煮（现在时，他/她/您）",
"cocer"
],
"cuele": ["to slip in; to jump the queue (I/he/she, subjunctive)",
"溜进；插队（虚拟式，我／他/她/您）",
"colar"
],
"cuéntala": ["to tell; to count (you, command)",
"讲述；数（命令式，你，后面连着 la）",
"contar"
],
"cuéntaselo": ["to tell; to count (you, command)",
"讲述；数（命令式，你，后面连着 se lo）",
"contar"
],
"cuente": ["to tell; to count (I/he/she, subjunctive)",
"讲述；数（虚拟式，我／他/她/您）",
"contar"
],
"culpes": ["to blame (you, subjunctive)",
"责怪（虚拟式，你）",
"culpar"
],
"cultivó": ["to grow (crops) (he/she, past)",
"种植（过去时，一次性，他/她/您）",
"cultivar"
],
"cundió": ["to spread (he/she, past)",
"蔓延（过去时，一次性，他/她/您）",
"cundir"
],
"dando": ["to give (-ing form)",
"给（进行式，正在）",
"dar"
],
"dándoles": ["to give (-ing form)",
"给（进行式，正在，后面连着 les）",
"dar"
],
"daré": ["to give (I, will)",
"给（将来时，我）",
"dar"
],
"deben": ["to must; to owe (they)",
"应该；欠（现在时，他们）",
"deber"
],
"debíamos": ["to must; to owe (we, past, ongoing)",
"应该；欠（过去时，持续或习惯，我们）",
"deber"
],
"debían": ["to must; to owe (they, past, ongoing)",
"应该；欠（过去时，持续或习惯，他们）",
"deber"
],
"decías": ["to say (you, past, ongoing)",
"说（过去时，持续或习惯，你）",
"decir"
],
"decidido": ["to decide (past participle)",
"决定（分词，已经）",
"decidir"
],
"decidir": ["to decide",
"决定（原形）",
"decidir"
],
"decidirlo": ["to decide",
"决定（后面连着 lo）",
"decidir"
],
"decidirse": ["to decide",
"决定（后面连着 se）",
"decidir"
],
"declara": ["to declare (he/she)",
"宣布（现在时，他/她/您）",
"declarar"
],
"deconstruido": ["to deconstruct (past participle)",
"解构（分词，已经）",
"deconstruir"
],
"defiendo": ["to defend (I)",
"保护；辩护（现在时，我）",
"defender"
],
"dejándote": ["to let; to leave (-ing form)",
"让；留下（进行式，正在，后面连着 te）",
"dejar"
],
"dejaré": ["to let; to leave (I, will)",
"让；留下（将来时，我）",
"dejar"
],
"dejarme": ["to let; to leave",
"让；留下（后面连着 me）",
"dejar"
],
"dejarse": ["to let; to leave",
"让；留下（后面连着 se）",
"dejar"
],
"deme": ["to give (he/she, command)",
"给（命令式，他/她/您，后面连着 me）",
"dar"
],
"demostrarías": ["to prove (you, would)",
"证明（条件式，你）",
"demostrar"
],
"derrame": ["to spill (I/he/she, subjunctive)",
"流出，洒（虚拟式，我／他/她/您）",
"derramar"
],
"desafinado": ["to be out of tune (past participle)",
"走音（分词，已经）",
"desafinar"
],
"desarmado": ["to disarm (past participle)",
"使无话可说；解除武装（分词，已经）",
"desarmar"
],
"descanse": ["to rest (I/he/she, subjunctive)",
"休息（虚拟式，我／他/她/您）",
"descansar"
],
"descarta": ["to rule out (he/she)",
"排除（现在时，他/她/您）",
"descartar"
],
"descarto": ["to rule out (I)",
"排除（现在时，我）",
"descartar"
],
"desconcierta": ["to bewilder (he/she)",
"使困惑（现在时，他/她/您）",
"desconcertar"
],
"desconfiáramos": ["to distrust (we, past subjunctive)",
"不信任（虚拟式过去时，我们）",
"desconfiar"
],
"describió": ["to describe (he/she, past)",
"描写（过去时，一次性，他/她/您）",
"describir"
],
"descubierta": ["to discover (past participle)",
"发现（分词，已经）",
"descubrir"
],
"descubra": ["to discover (I/he/she, subjunctive)",
"发现（虚拟式，我／他/她/您）",
"descubrir"
],
"descubramos": ["to discover (we, subjunctive)",
"发现（虚拟式，我们）",
"descubrir"
],
"descubrir": ["to discover",
"发现（原形）",
"descubrir"
],
"descubriste": ["to discover (you, past)",
"发现（过去时，一次性，你）",
"descubrir"
],
"descuento": ["to knock off (the price) (I)",
"扣除（现在时，我）",
"descontar"
],
"desea": ["to wish (he/she)",
"希望（现在时，他/她/您）",
"desear"
],
"desilusionarte": ["to disappoint",
"使失望（后面连着 te）",
"desilusionar"
],
"desmentirlo": ["to disprove",
"否定（后面连着 lo）",
"desmentir"
],
"desmontas": ["to take apart (you)",
"拆开；推翻（现在时，你）",
"desmontar"
],
"desordenados": ["to mess up (past participle)",
"弄乱（分词，已经）",
"desordenar"
],
"despedían": ["to say goodbye (they, past, ongoing)",
"告别（过去时，持续或习惯，他们）",
"despedir"
],
"despedirse": ["to say goodbye",
"告别（后面连着 se）",
"despedir"
],
"despidieron": ["to say goodbye (they, past)",
"告别（过去时，一次性，他们）",
"despedir"
],
"despiertan": ["to wake up (they)",
"醒来（现在时，他们）",
"despertar"
],
"despierte": ["to wake up (I/he/she, subjunctive)",
"醒来（虚拟式，我／他/她/您）",
"despertar"
],
"destaca": ["to stand out (he/she)",
"显眼（现在时，他/她/您）",
"destacar"
],
"destruirlas": ["to destroy",
"毁掉（后面连着 las）",
"destruir"
],
"destruye": ["to destroy (he/she)",
"毁掉（现在时，他/她/您）",
"destruir"
],
"detenía": ["to stop (I/he/she, past, ongoing)",
"停下（过去时，持续或习惯，我／他/她/您）",
"detener"
],
"detuvieron": ["to stop (they, past)",
"停下（过去时，一次性，他们）",
"detener"
],
"devolvía": ["to give back (I/he/she, past, ongoing)",
"还；退（过去时，持续或习惯，我／他/她/您）",
"devolver"
],
"devuelva": ["to give back (I/he/she, subjunctive)",
"还；退（虚拟式，我／他/她/您）",
"devolver"
],
"devuelves": ["to give back (you)",
"还；退（现在时，你）",
"devolver"
],
"dibujado": ["to draw (past participle)",
"画（分词，已经）",
"dibujar"
],
"diera": ["to give (I/he/she, past subjunctive)",
"给（虚拟式过去时，我／他/她/您）",
"dar"
],
"dieras": ["to give (you, past subjunctive)",
"给（虚拟式过去时，你）",
"dar"
],
"dilo": ["to say (you, command)",
"说（命令式，你，后面连着 lo）",
"decir"
],
"dirigida": ["to run; to direct (past participle)",
"领导（分词，已经）",
"dirigir"
],
"dirigidas": ["to run; to direct (past participle)",
"领导（分词，已经）",
"dirigir"
],
"dirija": ["to run; to direct (I/he/she, subjunctive)",
"领导（虚拟式，我／他/她/您）",
"dirigir"
],
"discute": ["to argue (he/she)",
"争论（现在时，他/她/您）",
"discutir"
],
"discutían": ["to argue (they, past, ongoing)",
"争论（过去时，持续或习惯，他们）",
"discutir"
],
"discutiéndolo": ["to argue (-ing form)",
"争论（进行式，正在，后面连着 lo）",
"discutir"
],
"discutimos": ["to argue (we; we, past)",
"争论（现在时，我们；过去时，一次性，我们）",
"discutir"
],
"diseccionar": ["to dissect",
"解剖（原形）",
"diseccionar"
],
"disfrutarla": ["to enjoy",
"享受（后面连着 la）",
"disfrutar"
],
"disimuladas": ["to pretend (past participle)",
"装作没事（分词，已经）",
"disimular"
],
"disputaban": ["to fight over, dispute (they, past, ongoing)",
"争夺（过去时，持续或习惯，他们）",
"disputar"
],
"distingues": ["to make out (you)",
"分辨出（现在时，你）",
"distinguir"
],
"distinguirlas": ["to make out",
"分辨出（后面连着 las）",
"distinguir"
],
"doblada": ["to bend (past participle)",
"弯；折（分词，已经）",
"doblar"
],
"doliera": ["to hurt (I/he/she, past subjunctive)",
"疼；使难受（虚拟式过去时，我／他/她/您）",
"doler"
],
"dorándome": ["to gild (-ing form)",
"镀金（进行式，正在，后面连着 me）",
"dorar"
],
"dorarme": ["to gild",
"镀金（后面连着 me）",
"dorar"
],
"dormíamos": ["to sleep (we, past, ongoing)",
"睡觉（过去时，持续或习惯，我们）",
"dormir"
],
"dudamos": ["to doubt (we; we, past)",
"怀疑（现在时，我们；过去时，一次性，我们）",
"dudar"
],
"dudara": ["to doubt (I/he/she, past subjunctive)",
"怀疑（虚拟式过去时，我／他/她/您）",
"dudar"
],
"durarían": ["to last (they, would)",
"持续（条件式，他们）",
"durar"
],
"duró": ["to last (he/she, past)",
"持续（过去时，一次性，他/她/您）",
"durar"
],
"échale": ["to throw; to pour (you, command)",
"扔；倒（命令式，你，后面连着 le）",
"echar"
],
"echándolo": ["to throw; to pour (-ing form)",
"扔；倒（进行式，正在，后面连着 lo）",
"echar"
],
"echarías": ["to throw; to pour (you, would)",
"扔；倒（条件式，你）",
"echar"
],
"echarlo": ["to throw; to pour",
"扔；倒（后面连着 lo）",
"echar"
],
"echaron": ["to throw; to pour (they, past)",
"扔；倒（过去时，一次性，他们）",
"echar"
],
"educar": ["to bring up, educate",
"教育（原形）",
"educar"
],
"educaron": ["to bring up, educate (they, past)",
"教育（过去时，一次性，他们）",
"educar"
],
"elogia": ["to praise (he/she)",
"赞美（现在时，他/她/您）",
"elogiar"
],
"elogiar": ["to praise",
"赞美（原形）",
"elogiar"
],
"emocione": ["to move; to excite (I/he/she, subjunctive)",
"感动；使激动（虚拟式，我／他/她/您）",
"emocionar"
],
"emparentaba": ["to be related (I/he/she, past, ongoing)",
"有亲属关系（过去时，持续或习惯，我／他/她/您）",
"emparentar"
],
"empiezas": ["to begin (you)",
"开始（现在时，你）",
"empezar"
],
"encajados": ["to fit (past participle)",
"吻合（分词，已经）",
"encajar"
],
"encajan": ["to fit (they)",
"吻合（现在时，他们）",
"encajar"
],
"encajar": ["to fit",
"吻合（原形）",
"encajar"
],
"encendía": ["to light; to switch on (I/he/she, past, ongoing)",
"点燃；打开（过去时，持续或习惯，我／他/她/您）",
"encender"
],
"encendiendo": ["to light; to switch on (-ing form)",
"点燃；打开（进行式，正在）",
"encender"
],
"encendieran": ["to light; to switch on (they, past subjunctive)",
"点燃；打开（虚拟式过去时，他们）",
"encender"
],
"encoge": ["to shrink (he/she)",
"缩紧（现在时，他/她/您）",
"encoger"
],
"encontraste": ["to find (you, past)",
"找到（过去时，一次性，你）",
"encontrar"
],
"enfadarán": ["to make angry (they, will)",
"使生气；生气（将来时，他们）",
"enfadar"
],
"engañara": ["to deceive (I/he/she, past subjunctive)",
"欺骗（虚拟式过去时，我／他/她/您）",
"engañar"
],
"enséñemela": ["to teach; to show (he/she, command)",
"教；给看（命令式，他/她/您，后面连着 me la）",
"enseñar"
],
"ensombreció": ["to darken (he/she, past)",
"使变暗（过去时，一次性，他/她/您）",
"ensombrecer"
],
"entendiste": ["to understand (you, past)",
"明白（过去时，一次性，你）",
"entender"
],
"entregado": ["to hand over (past participle)",
"交给（分词，已经）",
"entregar"
],
"entrena": ["to train (he/she)",
"训练（现在时，他/她/您）",
"entrenar"
],
"enviada": ["to send (past participle)",
"寄；发送（分词，已经）",
"enviar"
],
"envidiado": ["to envy (past participle)",
"羡慕，嫉妒（分词，已经）",
"envidiar"
],
"equivoque": ["to get wrong (I/he/she, subjunctive)",
"弄错（虚拟式，我／他/她/您）",
"equivocar"
],
"escribirías": ["to write (you, would)",
"写（条件式，你）",
"escribir"
],
"escribirlo": ["to write",
"写（后面连着 lo）",
"escribir"
],
"escuchan": ["to listen (they)",
"听（现在时，他们）",
"escuchar"
],
"escuchando": ["to listen (-ing form)",
"听（进行式，正在）",
"escuchar"
],
"esperándolo": ["to wait; to hope (-ing form)",
"等；希望（进行式，正在，后面连着 lo）",
"esperar"
],
"esperas": ["to wait; to hope (you)",
"等；希望（现在时，你）",
"esperar"
],
"estallar": ["to explode",
"爆炸（原形）",
"estallar"
],
"estará": ["to be (he/she, will)",
"在；是（状态）（将来时，他/她/您）",
"estar"
],
"estiró": ["to stretch (he/she, past)",
"拉长；伸（过去时，一次性，他/她/您）",
"estirar"
],
"estudiando": ["to study (-ing form)",
"学习（进行式，正在）",
"estudiar"
],
"estudien": ["to study (they, subjunctive)",
"学习（虚拟式，他们）",
"estudiar"
],
"estuve": ["to be (I, past)",
"在；是（状态）（过去时，一次性，我）",
"estar"
],
"evita": ["to avoid (he/she)",
"避免（现在时，他/她/您）",
"evitar"
],
"evitan": ["to avoid (they)",
"避免（现在时，他们）",
"evitar"
],
"evocar": ["to evoke",
"回想，唤起（原形）",
"evocar"
],
"exagera": ["to exaggerate (he/she)",
"夸张（现在时，他/她/您）",
"exagerar"
],
"exijo": ["to demand (I)",
"要求（现在时，我）",
"exigir"
],
"existiera": ["to exist (I/he/she, past subjunctive)",
"存在（虚拟式过去时，我／他/她/您）",
"existir"
],
"explicarías": ["to explain (you, would)",
"解释（条件式，你）",
"explicar"
],
"expulsada": ["to expel (past participle)",
"赶走（分词，已经）",
"expulsar"
],
"extinguió": ["to die out, put out (he/she, past)",
"熄灭，消失（过去时，一次性，他/她/您）",
"extinguir"
],
"fallarle": ["to miss; to fail",
"失误（后面连着 le）",
"fallar"
],
"favorecido": ["to favour (past participle)",
"对……有利（分词，已经）",
"favorecer"
],
"fijaos": ["to notice (you, command)",
"注意（命令式，你，后面连着 os）",
"fijar"
],
"fijar": ["to notice",
"注意（原形）",
"fijar"
],
"fingían": ["to pretend (they, past, ongoing)",
"假装（过去时，持续或习惯，他们）",
"fingir"
],
"firmaba": ["to sign (I/he/she, past, ongoing)",
"签名（过去时，持续或习惯，我／他/她/您）",
"firmar"
],
"formularía": ["to word, formulate (I/he/she, would)",
"表述（条件式，我／他/她/您）",
"formular"
],
"funcionarían": ["to work (function) (they, would)",
"运转；管用（条件式，他们）",
"funcionar"
],
"funcione": ["to work (function) (I/he/she, subjunctive)",
"运转；管用（虚拟式，我／他/她/您）",
"funcionar"
],
"funcionó": ["to work (function) (he/she, past)",
"运转；管用（过去时，一次性，他/她/您）",
"funcionar"
],
"gane": ["to win; to earn (I/he/she, subjunctive)",
"赢；挣（虚拟式，我／他/她/您）",
"ganar"
],
"gastan": ["to spend; to use up (they)",
"花（钱）；用掉（现在时，他们）",
"gastar"
],
"girado": ["to spin; to turn (past participle)",
"旋转；转弯（分词，已经）",
"girar"
],
"giramos": ["to spin; to turn (we; we, past)",
"旋转；转弯（现在时，我们；过去时，一次性，我们）",
"girar"
],
"girándolos": ["to spin; to turn (-ing form)",
"旋转；转弯（进行式，正在，后面连着 los）",
"girar"
],
"grabados": ["to record (past participle)",
"录制（分词，已经）",
"grabar"
],
"grabo": ["to record (I)",
"录制（现在时，我）",
"grabar"
],
"gratificará": ["to reward (he/she, will)",
"酬谢（将来时，他/她/您）",
"gratificar"
],
"gritabas": ["to shout (you, past, ongoing)",
"喊叫（过去时，持续或习惯，你）",
"gritar"
],
"gritando": ["to shout (-ing form)",
"喊叫（进行式，正在）",
"gritar"
],
"gritaron": ["to shout (they, past)",
"喊叫（过去时，一次性，他们）",
"gritar"
],
"guárdalo": ["to keep; to put away (you, command)",
"保存；收好（命令式，你，后面连着 lo）",
"guardar"
],
"guardándose": ["to keep; to put away (-ing form)",
"保存；收好（进行式，正在，后面连着 se）",
"guardar"
],
"guardarlo": ["to keep; to put away",
"保存；收好（后面连着 lo）",
"guardar"
],
"guiña": ["to wink (he/she)",
"眨眼（现在时，他/她/您）",
"guiñar"
],
"gustara": ["to like (I/he/she, past subjunctive)",
"（让人）喜欢（虚拟式过去时，我／他/她/您）",
"gustar"
],
"habérselo": ["to have (done)",
"（助动词）已经（后面连着 se lo）",
"haber"
],
"habitan": ["to inhabit (they)",
"居住（现在时，他们）",
"habitar"
],
"habláramos": ["to speak (we, past subjunctive)",
"说话（虚拟式过去时，我们）",
"hablar"
],
"habré": ["to have (done) (I, will)",
"（助动词）已经（将来时，我）",
"haber"
],
"haciéndome": ["to do; to make (-ing form)",
"做（进行式，正在，后面连着 me）",
"hacer"
],
"hallaron": ["to find (they, past)",
"发现（过去时，一次性，他们）",
"hallar"
],
"heredé": ["to inherit (I, past)",
"继承（过去时，一次性，我）",
"heredar"
],
"herida": ["to hurt (past participle)",
"伤害（分词，已经）",
"herir"
],
"hice": ["to do; to make (I, past)",
"做（过去时，一次性，我）",
"hacer"
],
"homenajea": ["to pay homage (he/she)",
"致敬（现在时，他/她/您）",
"homenajear"
],
"honrado": ["to do credit to (past participle)",
"使光荣（分词，已经）",
"honrar"
],
"hubiéramos": ["to have (done) (we, past subjunctive)",
"（助动词）已经（虚拟式过去时，我们）",
"haber"
],
"huelen": ["to smell (they)",
"闻起来（现在时，他们）",
"oler"
],
"íbamos": ["to go (we, past, ongoing)",
"去（过去时，持续或习惯，我们）",
"ir"
],
"iluminarse": ["to light up",
"照亮（后面连着 se）",
"iluminar"
],
"imaginarse": ["to imagine",
"想象（后面连着 se）",
"imaginar"
],
"imagínate": ["to imagine (you, command)",
"想象（命令式，你，后面连着 te）",
"imaginar"
],
"imaginemos": ["to imagine (we, subjunctive)",
"想象（虚拟式，我们）",
"imaginar"
],
"imitando": ["to imitate (-ing form)",
"模仿（进行式，正在）",
"imitar"
],
"importaba": ["to matter; to mind (I/he/she, past, ongoing)",
"要紧；介意（过去时，持续或习惯，我／他/她/您）",
"importar"
],
"inclinaba": ["to bend, bow (I/he/she, past, ongoing)",
"弯下，倾斜（过去时，持续或习惯，我／他/她/您）",
"inclinar"
],
"inclinado": ["to bend, bow (past participle)",
"弯下，倾斜（分词，已经）",
"inclinar"
],
"incumbe": ["to concern (he/she)",
"与……有关（现在时，他/她/您）",
"incumbir"
],
"influyó": ["to influence (he/she, past)",
"影响（过去时，一次性，他/她/您）",
"influir"
],
"infundo": ["to inspire (I)",
"引起（敬畏等）（现在时，我）",
"infundir"
],
"innovar": ["to innovate",
"创新（原形）",
"innovar"
],
"insinúas": ["to hint (you)",
"暗示（现在时，你）",
"insinuar"
],
"insistieras": ["to insist (you, past subjunctive)",
"坚持（虚拟式过去时，你）",
"insistir"
],
"instalado": ["to install (past participle)",
"安装（分词，已经）",
"instalar"
],
"insulto": ["to insult (I)",
"辱骂（现在时，我）",
"insultar"
],
"interesa": ["to interest (he/she)",
"使感兴趣（现在时，他/她/您）",
"interesar"
],
"invade": ["to invade (he/she)",
"侵袭（现在时，他/她/您）",
"invadir"
],
"inventaba": ["to invent; to make up (I/he/she, past, ongoing)",
"发明；编造（过去时，持续或习惯，我／他/她/您）",
"inventar"
],
"inventarías": ["to invent; to make up (you, would)",
"发明；编造（条件式，你）",
"inventar"
],
"irá": ["to go (he/she, will)",
"去（将来时，他/她/您）",
"ir"
],
"iría": ["to go (I/he/she, would)",
"去（条件式，我／他/她/您）",
"ir"
],
"jubiló": ["to retire (he/she, past)",
"退休（过去时，一次性，他/她/您）",
"jubilar"
],
"jugadas": ["to play (past participle)",
"玩（分词，已经）",
"jugar"
],
"jugó": ["to play (he/she, past)",
"玩（过去时，一次性，他/她/您）",
"jugar"
],
"júrame": ["to swear (you, command)",
"发誓（命令式，你，后面连着 me）",
"jurar"
],
"juraríamos": ["to swear (we, would)",
"发誓（条件式，我们）",
"jurar"
],
"juzgué": ["to judge (I, past)",
"判断（过去时，一次性，我）",
"juzgar"
],
"ladraban": ["to bark (they, past, ongoing)",
"（狗）叫（过去时，持续或习惯，他们）",
"ladrar"
],
"leamos": ["to read (we, subjunctive)",
"读（虚拟式，我们）",
"leer"
],
"leas": ["to read (you, subjunctive)",
"读（虚拟式，你）",
"leer"
],
"leen": ["to read (they)",
"读（现在时，他们）",
"leer"
],
"leerán": ["to read (they, will)",
"读（将来时，他们）",
"leer"
],
"leerías": ["to read (you, would)",
"读（条件式，你）",
"leer"
],
"leerla": ["to read",
"读（后面连着 la）",
"leer"
],
"leva": ["to rise (he/she)",
"（面团）发起（现在时，他/她/您）",
"levar"
],
"levantaron": ["to lift; to get up (they, past)",
"抬起；起床（过去时，一次性，他们）",
"levantar"
],
"leyó": ["to read (he/she, past)",
"读（过去时，一次性，他/她/您）",
"leer"
],
"líbreme": ["to free, deliver (he/she, command)",
"使摆脱（命令式，他/她/您，后面连着 me）",
"librar"
],
"limito": ["to limit (I)",
"限制（现在时，我）",
"limitar"
],
"llamaban": ["to call (they, past, ongoing)",
"叫；打电话（过去时，持续或习惯，他们）",
"llamar"
],
"llámala": ["to call (you, command)",
"叫；打电话（命令式，你，后面连着 la）",
"llamar"
],
"llamando": ["to call (-ing form)",
"叫；打电话（进行式，正在）",
"llamar"
],
"llamara": ["to call (I/he/she, past subjunctive)",
"叫；打电话（虚拟式过去时，我／他/她/您）",
"llamar"
],
"llegados": ["to arrive (past participle)",
"到达（分词，已经）",
"llegar"
],
"llegaremos": ["to arrive (we, will)",
"到达（将来时，我们）",
"llegar"
],
"lleguemos": ["to arrive (we, subjunctive)",
"到达（虚拟式，我们）",
"llegar"
],
"llenar": ["to fill",
"填满（原形）",
"llenar"
],
"llevabas": ["to take; to wear; to have been (you, past, ongoing)",
"带；穿；已经（多久）（过去时，持续或习惯，你）",
"llevar"
],
"llévame": ["to take; to wear; to have been (you, command)",
"带；穿；已经（多久）（命令式，你，后面连着 me）",
"llevar"
],
"llevarán": ["to take; to wear; to have been (they, will)",
"带；穿；已经（多久）（将来时，他们）",
"llevar"
],
"llevarme": ["to take; to wear; to have been",
"带；穿；已经（多久）（后面连着 me）",
"llevar"
],
"lloras": ["to cry (you)",
"哭（现在时，你）",
"llorar"
],
"llorase": ["to cry (you, command)",
"哭（命令式，你，后面连着 se）",
"llorar"
],
"logran": ["to manage (they)",
"成功做到（现在时，他们）",
"lograr"
],
"luces": ["to show off (you)",
"展示（现在时，你）",
"lucir"
],
"lucirlas": ["to show off",
"展示（后面连着 las）",
"lucir"
],
"madurar": ["to ripen",
"成熟（原形）",
"madurar"
],
"malinterpretes": ["to misinterpret (you, subjunctive)",
"误解（虚拟式，你）",
"malinterpretar"
],
"manche": ["to stain (I/he/she, subjunctive)",
"弄脏（虚拟式，我／他/她/您）",
"manchar"
],
"mandaban": ["to send; to order (they, past, ongoing)",
"派；命令（过去时，持续或习惯，他们）",
"mandar"
],
"manotear": ["to flap one's hands",
"挥手乱拍（原形）",
"manotear"
],
"mantenga": ["to keep (I/he/she, subjunctive)",
"保持（虚拟式，我／他/她/您）",
"mantener"
],
"marcharon": ["to leave; to go (they, past)",
"离开；进行（过去时，一次性，他们）",
"marchar"
],
"marcharse": ["to leave; to go",
"离开；进行（后面连着 se）",
"marchar"
],
"marear": ["to make dizzy",
"使头晕（原形）",
"marear"
],
"menciona": ["to mention (he/she)",
"提到（现在时，他/她/您）",
"mencionar"
],
"mentirías": ["to lie (you, would)",
"说谎（条件式，你）",
"mentir"
],
"merecían": ["to deserve (they, past, ongoing)",
"值得（过去时，持续或习惯，他们）",
"merecer"
],
"merecido": ["to deserve (past participle)",
"值得（分词，已经）",
"merecer"
],
"metidas": ["to put in (past participle)",
"放进（分词，已经）",
"meter"
],
"midió": ["to measure (he/she, past)",
"测量（过去时，一次性，他/她/您）",
"medir"
],
"mienta": ["to lie (I/he/she, subjunctive)",
"说谎（虚拟式，我／他/她/您）",
"mentir"
],
"mintiéramos": ["to lie (we, past subjunctive)",
"说谎（虚拟式过去时，我们）",
"mentir"
],
"mires": ["to look (you, subjunctive)",
"看（虚拟式，你）",
"mirar"
],
"molestaría": ["to bother (I/he/she, would)",
"打扰（条件式，我／他/她/您）",
"molestar"
],
"moleste": ["to bother (I/he/she, subjunctive)",
"打扰（虚拟式，我／他/她/您）",
"molestar"
],
"montaste": ["to ride; to set up (you, past)",
"骑；安排（过去时，一次性，你）",
"montar"
],
"moriríamos": ["to die (we, would)",
"死；……得要命（条件式，我们）",
"morir"
],
"mudado": ["to move house, change (past participle)",
"搬家，改变（分词，已经）",
"mudar"
],
"mude": ["to move house, change (I/he/she, subjunctive)",
"搬家，改变（虚拟式，我／他/她/您）",
"mudar"
],
"muera": ["to die (I/he/she, subjunctive)",
"死；……得要命（虚拟式，我／他/她/您）",
"morir"
],
"nacía": ["to be born (I/he/she, past, ongoing)",
"出生（过去时，持续或习惯，我／他/她/您）",
"nacer"
],
"necesitándola": ["to need (-ing form)",
"需要（进行式，正在，后面连着 la）",
"necesitar"
],
"necesitara": ["to need (I/he/she, past subjunctive)",
"需要（虚拟式过去时，我／他/她/您）",
"necesitar"
],
"necesitase": ["to need (you, command)",
"需要（命令式，你，后面连着 se）",
"necesitar"
],
"negarás": ["to deny (you, will)",
"否认（将来时，你）",
"negar"
],
"notemos": ["to notice (we, subjunctive)",
"注意到（虚拟式，我们）",
"notar"
],
"ocupa": ["to occupy (he/she)",
"占用；使忙碌（现在时，他/她/您）",
"ocupar"
],
"ocupaban": ["to occupy (they, past, ongoing)",
"占用；使忙碌（过去时，持续或习惯，他们）",
"ocupar"
],
"ofrécele": ["to offer (you, command)",
"提供；主动提出（命令式，你，后面连着 le）",
"ofrecer"
],
"ofrecería": ["to offer (I/he/she, would)",
"提供；主动提出（条件式，我／他/她/您）",
"ofrecer"
],
"oían": ["to hear (they, past, ongoing)",
"听见（过去时，持续或习惯，他们）",
"oír"
],
"oírla": ["to hear",
"听见（后面连着 la）",
"oír"
],
"oírlas": ["to hear",
"听见（后面连着 las）",
"oír"
],
"olvidada": ["to forget (past participle)",
"忘记（分词，已经）",
"olvidar"
],
"olvidan": ["to forget (they)",
"忘记（现在时，他们）",
"olvidar"
],
"opongo": ["to oppose (I)",
"反对（现在时，我）",
"oponer"
],
"opuestas": ["to oppose (past participle)",
"反对（分词，已经）",
"oponer"
],
"orientarse": ["to orient, guide",
"定方向，指引（后面连着 se）",
"orientar"
],
"oyeron": ["to hear (they, past)",
"听见（过去时，一次性，他们）",
"oír"
],
"pagaban": ["to pay (they, past, ongoing)",
"付钱（过去时，持续或习惯，他们）",
"pagar"
],
"parecerá": ["to seem (he/she, will)",
"看起来（将来时，他/她/您）",
"parecer"
],
"pareces": ["to seem (you)",
"看起来（现在时，你）",
"parecer"
],
"pásame": ["to happen; to spend; to pass (you, command)",
"发生；度过；经过（命令式，你，后面连着 me）",
"pasar"
],
"pasarías": ["to happen; to spend; to pass (you, would)",
"发生；度过；经过（条件式，你）",
"pasar"
],
"pasarlo": ["to happen; to spend; to pass",
"发生；度过；经过（后面连着 lo）",
"pasar"
],
"pasas": ["to happen; to spend; to pass (you)",
"发生；度过；经过（现在时，你）",
"pasar"
],
"pasen": ["to happen; to spend; to pass (they, subjunctive)",
"发生；度过；经过（虚拟式，他们）",
"pasar"
],
"pedirías": ["to ask for (you, would)",
"请求；点（菜）（条件式，你）",
"pedir"
],
"pedirla": ["to ask for",
"请求；点（菜）（后面连着 la）",
"pedir"
],
"pegados": ["to stick; to hit (past participle)",
"粘；打（分词，已经）",
"pegar"
],
"pegamos": ["to stick; to hit (we; we, past)",
"粘；打（现在时，我们；过去时，一次性，我们）",
"pegar"
],
"pensará": ["to think (he/she, will)",
"想（将来时，他/她/您）",
"pensar"
],
"pensaras": ["to think (you, past subjunctive)",
"想（虚拟式过去时，你）",
"pensar"
],
"perdida": ["to lose (past participle)",
"丢；输（分词，已经）",
"perder"
],
"perdidos": ["to lose (past participle)",
"丢；输（分词，已经）",
"perder"
],
"perdiendo": ["to lose (-ing form)",
"丢；输（进行式，正在）",
"perder"
],
"perdonaba": ["to forgive (I/he/she, past, ongoing)",
"原谅（过去时，持续或习惯，我／他/她/您）",
"perdonar"
],
"permanecen": ["to remain (they)",
"保持，留下（现在时，他们）",
"permanecer"
],
"permítanme": ["to allow (they, command)",
"允许（命令式，他们，后面连着 me）",
"permitir"
],
"permite": ["to allow (he/she)",
"允许（现在时，他/她/您）",
"permitir"
],
"perseguirla": ["to chase",
"追赶（后面连着 la）",
"perseguir"
],
"pidan": ["to ask for (they, subjunctive)",
"请求；点（菜）（虚拟式，他们）",
"pedir"
],
"pidiendo": ["to ask for (-ing form)",
"请求；点（菜）（进行式，正在）",
"pedir"
],
"piense": ["to think (I/he/she, subjunctive)",
"想（虚拟式，我／他/她/您）",
"pensar"
],
"pienses": ["to think (you, subjunctive)",
"想（虚拟式，你）",
"pensar"
],
"pierda": ["to lose (I/he/she, subjunctive)",
"丢；输（虚拟式，我／他/她/您）",
"perder"
],
"pillas": ["to catch (you)",
"抓到；赶上（现在时，你）",
"pillar"
],
"pinchar": ["to prick",
"扎（原形）",
"pinchar"
],
"pintando": ["to paint (-ing form)",
"画（进行式，正在）",
"pintar"
],
"plagia": ["to plagiarise (he/she)",
"抄袭（现在时，他/她/您）",
"plagiar"
],
"plantando": ["to plant; to turn up (plantarse) (-ing form)",
"种；到场（plantarse）（进行式，正在）",
"plantar"
],
"plantó": ["to plant; to turn up (plantarse) (he/she, past)",
"种；到场（plantarse）（过去时，一次性，他/她/您）",
"plantar"
],
"poliniza": ["to pollinate (he/she)",
"授粉（现在时，他/她/您）",
"polinizar"
],
"pondrían": ["to put (they, would)",
"放（条件式，他们）",
"poner"
],
"ponéis": ["to put (you all)",
"放（现在时，你们）",
"poner"
],
"ponerte": ["to put",
"放（后面连着 te）",
"poner"
],
"póngalo": ["to put (he/she, command)",
"放（命令式，他/她/您，后面连着 lo）",
"poner"
],
"ponían": ["to put (they, past, ongoing)",
"放（过去时，持续或习惯，他们）",
"poner"
],
"posada": ["to pose; to perch (past participle)",
"摆姿势；停落（分词，已经）",
"posar"
],
"posar": ["to pose; to perch",
"摆姿势；停落（原形）",
"posar"
],
"pregonándolo": ["to proclaim (-ing form)",
"到处宣扬（进行式，正在，后面连着 lo）",
"pregonar"
],
"preguntan": ["to ask (they)",
"问（现在时，他们）",
"preguntar"
],
"preguntaron": ["to ask (they, past)",
"问（过去时，一次性，他们）",
"preguntar"
],
"pregunten": ["to ask (they, subjunctive)",
"问（虚拟式，他们）",
"preguntar"
],
"presento": ["to present; to introduce (I)",
"展示；介绍（现在时，我）",
"presentar"
],
"prestada": ["to lend; to lend itself (prestarse) (past participle)",
"借；容易……（prestarse）（分词，已经）",
"prestar"
],
"prestarle": ["to lend; to lend itself (prestarse)",
"借；容易……（prestarse）（后面连着 le）",
"prestar"
],
"presté": ["to lend; to lend itself (prestarse) (I, past)",
"借；容易……（prestarse）（过去时，一次性，我）",
"prestar"
],
"prestó": ["to lend; to lend itself (prestarse) (he/she, past)",
"借；容易……（prestarse）（过去时，一次性，他/她/您）",
"prestar"
],
"pretendemos": ["to intend (we)",
"想要，企图（现在时，我们）",
"pretender"
],
"pretendieron": ["to intend (they, past)",
"想要，企图（过去时，一次性，他们）",
"pretender"
],
"probemos": ["to try; to taste (we, subjunctive)",
"尝试；品尝（虚拟式，我们）",
"probar"
],
"prohibiendo": ["to forbid (-ing form)",
"禁止（进行式，正在）",
"prohibir"
],
"promete": ["to promise (he/she)",
"保证；答应（现在时，他/她/您）",
"prometer"
],
"prometió": ["to promise (he/she, past)",
"保证；答应（过去时，一次性，他/她/您）",
"prometer"
],
"pronunciarla": ["to pronounce",
"发音（后面连着 la）",
"pronunciar"
],
"propón": ["to suggest (you, command)",
"提议（命令式，你）",
"proponer"
],
"propone": ["to suggest (he/she)",
"提议（现在时，他/她/您）",
"proponer"
],
"proponía": ["to suggest (I/he/she, past, ongoing)",
"提议（过去时，持续或习惯，我／他/她/您）",
"proponer"
],
"protege": ["to protect (he/she)",
"保护（现在时，他/她/您）",
"proteger"
],
"proteger": ["to protect",
"保护（原形）",
"proteger"
],
"protegida": ["to protect (past participle)",
"保护（分词，已经）",
"proteger"
],
"protegiendo": ["to protect (-ing form)",
"保护（进行式，正在）",
"proteger"
],
"proteste": ["to protest (I/he/she, subjunctive)",
"抗议（虚拟式，我／他/她/您）",
"protestar"
],
"provoque": ["to cause (I/he/she, subjunctive)",
"引起（虚拟式，我／他/她/您）",
"provocar"
],
"pulsó": ["to press (he/she, past)",
"按（过去时，一次性，他/她/您）",
"pulsar"
],
"quedaría": ["to stay; to be left; to arrange to meet (I/he/she, would)",
"留下；剩下；约见（条件式，我／他/她/您）",
"quedar"
],
"quedársela": ["to stay; to be left; to arrange to meet",
"留下；剩下；约见（后面连着 se la）",
"quedar"
],
"quédese": ["to stay; to be left; to arrange to meet (he/she, command)",
"留下；剩下；约见（命令式，他/她/您，后面连着 se）",
"quedar"
],
"quédeselo": ["to stay; to be left; to arrange to meet (he/she, command)",
"留下；剩下；约见（命令式，他/她/您，后面连着 se lo）",
"quedar"
],
"querernos": ["to want; to love",
"想要；爱（后面连着 nos）",
"querer"
],
"queriendo": ["to want; to love (-ing form)",
"想要；爱（进行式，正在）",
"querer"
],
"quitármela": ["to take away",
"拿走；去掉（后面连着 me la）",
"quitar"
],
"quites": ["to take away (you, subjunctive)",
"拿走；去掉（虚拟式，你）",
"quitar"
],
"quito": ["to take away (I)",
"拿走；去掉（现在时，我）",
"quitar"
],
"reaccione": ["to react (I/he/she, subjunctive)",
"反应（虚拟式，我／他/她/您）",
"reaccionar"
],
"rebañar": ["to mop up",
"用面包蘸干净（原形）",
"rebañar"
],
"rebañarlo": ["to mop up",
"用面包蘸干净（后面连着 lo）",
"rebañar"
],
"rechazarlo": ["to turn down",
"拒绝（后面连着 lo）",
"rechazar"
],
"recibe": ["to receive (he/she)",
"收到（现在时，他/她/您）",
"recibir"
],
"recibirlo": ["to receive",
"收到（后面连着 lo）",
"recibir"
],
"reclamado": ["to claim; to complain (past participle)",
"要求；投诉（分词，已经）",
"reclamar"
],
"recordaba": ["to remember; to remind (I/he/she, past, ongoing)",
"记得；提醒（过去时，持续或习惯，我／他/她/您）",
"recordar"
],
"recordará": ["to remember; to remind (he/she, will)",
"记得；提醒（将来时，他/她/您）",
"recordar"
],
"recordarlo": ["to remember; to remind",
"记得；提醒（后面连着 lo）",
"recordar"
],
"recuerde": ["to remember; to remind (I/he/she, subjunctive)",
"记得；提醒（虚拟式，我／他/她/您）",
"recordar"
],
"recuerden": ["to remember; to remind (they, subjunctive)",
"记得；提醒（虚拟式，他们）",
"recordar"
],
"recuperarla": ["to get back",
"找回（后面连着 la）",
"recuperar"
],
"redactado": ["to write up (past participle)",
"撰写（分词，已经）",
"redactar"
],
"redactando": ["to write up (-ing form)",
"撰写（进行式，正在）",
"redactar"
],
"reestructuraban": ["to restructure (they, past, ongoing)",
"重组（过去时，持续或习惯，他们）",
"reestructurar"
],
"refiero": ["to refer (I)",
"指的是（现在时，我）",
"referir"
],
"regalado": ["to give (a present) (past participle)",
"赠送（分词，已经）",
"regalar"
],
"regalarías": ["to give (a present) (you, would)",
"赠送（条件式，你）",
"regalar"
],
"regalen": ["to give (a present) (they, subjunctive)",
"赠送（虚拟式，他们）",
"regalar"
],
"relacionar": ["to connect, relate",
"联系起来（原形）",
"relacionar"
],
"rematamos": ["to finish off (we; we, past)",
"收尾（现在时，我们；过去时，一次性，我们）",
"rematar"
],
"renunciaría": ["to give up (I/he/she, would)",
"放弃（条件式，我／他/她/您）",
"renunciar"
],
"reparado": ["to repair; to notice (past participle)",
"修理；注意到（分词，已经）",
"reparar"
],
"repartida": ["to share out (past participle)",
"分配（分词，已经）",
"repartir"
],
"repartirlas": ["to share out",
"分配（后面连着 las）",
"repartir"
],
"repaso": ["to go over; to revise (I)",
"复习；检查（现在时，我）",
"repasar"
],
"repite": ["to repeat (he/she)",
"重复（现在时，他/她/您）",
"repetir"
],
"repitió": ["to repeat (he/she, past)",
"重复（过去时，一次性，他/她/您）",
"repetir"
],
"requiere": ["to require (he/she)",
"需要（现在时，他/她/您）",
"requerir"
],
"reservado": ["to reserve; to book (past participle)",
"保留；预订（分词，已经）",
"reservar"
],
"resolvió": ["to solve (he/she, past)",
"解决（过去时，一次性，他/她/您）",
"resolver"
],
"respeta": ["to respect (he/she)",
"尊重（现在时，他/她/您）",
"respetar"
],
"respiran": ["to breathe (they)",
"呼吸（现在时，他们）",
"respirar"
],
"responda": ["to answer (I/he/she, subjunctive)",
"回答（虚拟式，我／他/她/您）",
"responder"
],
"responde": ["to answer (he/she)",
"回答（现在时，他/她/您）",
"responder"
],
"responderías": ["to answer (you, would)",
"回答（条件式，你）",
"responder"
],
"resuelven": ["to solve (they)",
"解决（现在时，他们）",
"resolver"
],
"resultado": ["to turn out (past participle)",
"结果是；显得（分词，已经）",
"resultar"
],
"resulte": ["to turn out (I/he/she, subjunctive)",
"结果是；显得（虚拟式，我／他/她/您）",
"resultar"
],
"resultó": ["to turn out (he/she, past)",
"结果是；显得（过去时，一次性，他/她/您）",
"resultar"
],
"resumido": ["to sum up (past participle)",
"总结（分词，已经）",
"resumir"
],
"retiran": ["to take back (they)",
"收回（现在时，他们）",
"retirar"
],
"retrasaba": ["to delay (I/he/she, past, ongoing)",
"推迟（过去时，持续或习惯，我／他/她/您）",
"retrasar"
],
"romper": ["to break",
"打破；弄坏（原形）",
"romper"
],
"rumiando": ["to mull over (-ing form)",
"反复琢磨（进行式，正在）",
"rumiar"
],
"rumorea": ["to rumour (he/she)",
"传言（现在时，他/她/您）",
"rumorear"
],
"sabíais": ["to know (you all, past, ongoing)",
"知道；会（过去时，持续或习惯，你们）",
"saber"
],
"sacarle": ["to take out",
"拿出（后面连着 le）",
"sacar"
],
"salía": ["to go out; to turn out (I/he/she, past, ongoing)",
"出去；结果（过去时，持续或习惯，我／他/她/您）",
"salir"
],
"salían": ["to go out; to turn out (they, past, ongoing)",
"出去；结果（过去时，持续或习惯，他们）",
"salir"
],
"salirse": ["to go out; to turn out",
"出去；结果（后面连着 se）",
"salir"
],
"salpica": ["to splash (he/she)",
"溅（现在时，他/她/您）",
"salpicar"
],
"saludado": ["to greet (past participle)",
"打招呼（分词，已经）",
"saludar"
],
"saludarnos": ["to greet",
"打招呼（后面连着 nos）",
"saludar"
],
"secarse": ["to dry",
"弄干；枯萎（后面连着 se）",
"secar"
],
"secas": ["to dry (you)",
"弄干；枯萎（现在时，你）",
"secar"
],
"seguí": ["to follow; to continue (I, past)",
"跟着；继续（过去时，一次性，我）",
"seguir"
],
"seguiría": ["to follow; to continue (I/he/she, would)",
"跟着；继续（条件式，我／他/她/您）",
"seguir"
],
"seguirían": ["to follow; to continue (they, would)",
"跟着；继续（条件式，他们）",
"seguir"
],
"sellados": ["to seal (past participle)",
"封上（分词，已经）",
"sellar"
],
"sentirás": ["to feel; to be sorry (you, will)",
"感觉；遗憾（将来时，你）",
"sentir"
],
"señalar": ["to point to",
"指向（原形）",
"señalar"
],
"sepamos": ["to know (we, subjunctive)",
"知道；会（虚拟式，我们）",
"saber"
],
"serían": ["to be (they, would)",
"是（条件式，他们）",
"ser"
],
"serías": ["to be (you, would)",
"是（条件式，你）",
"ser"
],
"sigas": ["to follow; to continue (you, subjunctive)",
"跟着；继续（虚拟式，你）",
"seguir"
],
"siguieron": ["to follow; to continue (they, past)",
"跟着；继续（过去时，一次性，他们）",
"seguir"
],
"sobran": ["to be left over (they)",
"剩下（现在时，他们）",
"sobrar"
],
"sobrevive": ["to survive (he/she)",
"存活（现在时，他/她/您）",
"sobrevivir"
],
"solicito": ["to request (I)",
"请求（现在时，我）",
"solicitar"
],
"soñado": ["to dream (past participle)",
"做梦（分词，已经）",
"soñar"
],
"soñar": ["to dream",
"做梦（原形）",
"soñar"
],
"soñé": ["to dream (I, past)",
"做梦（过去时，一次性，我）",
"soñar"
],
"soplar": ["to blow",
"吹（原形）",
"soplar"
],
"soportar": ["to bear",
"忍受（原形）",
"soportar"
],
"sorpréndeme": ["to surprise (you, command)",
"使惊讶（命令式，你，后面连着 me）",
"sorprender"
],
"sorprendido": ["to surprise (past participle)",
"使惊讶（分词，已经）",
"sorprender"
],
"sospechado": ["to suspect (past participle)",
"怀疑（分词，已经）",
"sospechar"
],
"sostenía": ["to maintain; to hold (I/he/she, past, ongoing)",
"主张；支撑（过去时，持续或习惯，我／他/她/您）",
"sostener"
],
"sostuvo": ["to maintain; to hold (he/she, past)",
"主张；支撑（过去时，一次性，他/她/您）",
"sostener"
],
"suavizar": ["to soften",
"使柔和（原形）",
"suavizar"
],
"subido": ["to go up; to upload (past participle)",
"上去；上传（分词，已经）",
"subir"
],
"subraya": ["to underline (he/she)",
"画线强调（现在时，他/她/您）",
"subrayar"
],
"suelda": ["to knit together, weld (he/she)",
"愈合，焊接（现在时，他/她/您）",
"soldar"
],
"suelte": ["to let go; to release (I/he/she, subjunctive)",
"放开；放出（虚拟式，我／他/她/您）",
"soltar"
],
"sueña": ["to dream (he/she)",
"做梦（现在时，他/她/您）",
"soñar"
],
"sueñe": ["to dream (I/he/she, subjunctive)",
"做梦（虚拟式，我／他/她/您）",
"soñar"
],
"sugieren": ["to suggest (they)",
"让人想到；建议（现在时，他们）",
"sugerir"
],
"suponiendo": ["to suppose (-ing form)",
"假定（进行式，正在）",
"suponer"
],
"susurró": ["to whisper (he/she, past)",
"小声说（过去时，一次性，他/她/您）",
"susurrar"
],
"tápalo": ["to cover (you, command)",
"遮住（命令式，你，后面连着 lo）",
"tapar"
],
"taparme": ["to cover",
"遮住（后面连着 me）",
"tapar"
],
"tapen": ["to cover (they, subjunctive)",
"遮住（虚拟式，他们）",
"tapar"
],
"tardar": ["to take (time)",
"花（时间）（原形）",
"tardar"
],
"tardaré": ["to take (time) (I, will)",
"花（时间）（将来时，我）",
"tardar"
],
"tardé": ["to take (time) (I, past)",
"花（时间）（过去时，一次性，我）",
"tardar"
],
"tardó": ["to take (time) (he/she, past)",
"花（时间）（过去时，一次性，他/她/您）",
"tardar"
],
"tejido": ["to weave (past participle)",
"编织（分词，已经）",
"tejer"
],
"temblar": ["to tremble",
"发抖（原形）",
"temblar"
],
"tememos": ["to fear (we)",
"害怕（现在时，我们）",
"temer"
],
"tendida": ["to hold out, stretch (past participle)",
"伸出，铺开（分词，已经）",
"tender"
],
"tendió": ["to hold out, stretch (he/she, past)",
"伸出，铺开（过去时，一次性，他/她/您）",
"tender"
],
"tengamos": ["to have (we, subjunctive)",
"有（虚拟式，我们）",
"tener"
],
"teniéndola": ["to have (-ing form)",
"有（进行式，正在，后面连着 la）",
"tener"
],
"tienta": ["to tempt (he/she)",
"吸引，诱惑（现在时，他/她/您）",
"tentar"
],
"tientas": ["to tempt (you)",
"吸引，诱惑（现在时，你）",
"tentar"
],
"tiramos": ["to throw; to dive (we; we, past)",
"扔；扑倒（现在时，我们；过去时，一次性，我们）",
"tirar"
],
"tirando": ["to throw; to dive (-ing form)",
"扔；扑倒（进行式，正在）",
"tirar"
],
"tirarlo": ["to throw; to dive",
"扔；扑倒（后面连着 lo）",
"tirar"
],
"titubeas": ["to hesitate (you)",
"犹豫（现在时，你）",
"titubear"
],
"tocaría": ["to touch; to play; to be one's turn (I/he/she, would)",
"碰；弹奏；轮到（条件式，我／他/她/您）",
"tocar"
],
"tomara": ["to take; to have (food) (I/he/she, past subjunctive)",
"拿；吃，喝（虚拟式过去时，我／他/她/您）",
"tomar"
],
"tomarla": ["to take; to have (food)",
"拿；吃，喝（后面连着 la）",
"tomar"
],
"tomárselo": ["to take; to have (food)",
"拿；吃，喝（后面连着 se lo）",
"tomar"
],
"tomó": ["to take; to have (food) (he/she, past)",
"拿；吃，喝（过去时，一次性，他/她/您）",
"tomar"
],
"topado": ["to run into (past participle)",
"碰上（分词，已经）",
"topar"
],
"torcer": ["to twist, turn",
"扭，拐弯（原形）",
"torcer"
],
"traen": ["to bring (they)",
"带来（现在时，他们）",
"traer"
],
"traeré": ["to bring (I, will)",
"带来（将来时，我）",
"traer"
],
"traía": ["to bring (I/he/she, past, ongoing)",
"带来（过去时，持续或习惯，我／他/她/您）",
"traer"
],
"transmitiré": ["to convey; to pass on (I, will)",
"传达（将来时，我）",
"transmitir"
],
"trasnocha": ["to stay up late (he/she)",
"熬夜（现在时，他/她/您）",
"trasnochar"
],
"tratan": ["to treat; to try (they)",
"对待；讲的是（现在时，他们）",
"tratar"
],
"tratarías": ["to treat; to try (you, would)",
"对待；讲的是（条件式，你）",
"tratar"
],
"tratas": ["to treat; to try (you)",
"对待；讲的是（现在时，你）",
"tratar"
],
"turnan": ["to take turns (they)",
"轮流（现在时，他们）",
"turnar"
],
"tutéame": ["to address as tú (you, command)",
"用“你”称呼（命令式，你，后面连着 me）",
"tutear"
],
"tuteando": ["to address as tú (-ing form)",
"用“你”称呼（进行式，正在）",
"tutear"
],
"tuvieron": ["to have (they, past)",
"有（过去时，一次性，他们）",
"tener"
],
"usaran": ["to use (they, past subjunctive)",
"用（虚拟式过去时，他们）",
"usar"
],
"usarlo": ["to use",
"用（后面连着 lo）",
"usar"
],
"vacilar": ["to hesitate",
"犹豫（原形）",
"vacilar"
],
"valdría": ["to be worth (I/he/she, would)",
"值（条件式，我／他/她/您）",
"valer"
],
"valga": ["to be worth (I/he/she, subjunctive)",
"值（虚拟式，我／他/她/您）",
"valer"
],
"vayas": ["to go (you, subjunctive)",
"去（虚拟式，你）",
"ir"
],
"veas": ["to see (you, subjunctive)",
"看见（虚拟式，你）",
"ver"
],
"vetado": ["to veto, ban (past participle)",
"禁止（分词，已经）",
"vetar"
],
"viajara": ["to travel (I/he/she, past subjunctive)",
"旅行（虚拟式过去时，我／他/她/您）",
"viajar"
],
"viajarías": ["to travel (you, would)",
"旅行（条件式，你）",
"viajar"
],
"vigila": ["to watch, guard (he/she)",
"看守（现在时，他/她/您）",
"vigilar"
],
"vigilados": ["to watch, guard (past participle)",
"看守（分词，已经）",
"vigilar"
],
"vinimos": ["to come (we, past)",
"来（过去时，一次性，我们）",
"venir"
],
"viviera": ["to live (I/he/she, past subjunctive)",
"生活；住（虚拟式过去时，我／他/她/您）",
"vivir"
],
"vivirá": ["to live (he/she, will)",
"生活；住（将来时，他/她/您）",
"vivir"
],
"vivirías": ["to live (you, would)",
"生活；住（条件式，你）",
"vivir"
],
"vivirlos": ["to live",
"生活；住（后面连着 los）",
"vivir"
],
"volaron": ["to fly (they, past)",
"飞（过去时，一次性，他们）",
"volar"
],
"volvamos": ["to return; to become (we, subjunctive)",
"回来；变得（虚拟式，我们）",
"volver"
],
"volviera": ["to return; to become (I/he/she, past subjunctive)",
"回来；变得（虚拟式过去时，我／他/她/您）",
"volver"
],
"vuele": ["to fly (I/he/she, subjunctive)",
"飞（虚拟式，我／他/她/您）",
"volar"
],
"vuelvas": ["to return; to become (you, subjunctive)",
"回来；变得（虚拟式，你）",
"volver"
],
"vuelves": ["to return; to become (you)",
"回来；变得（现在时，你）",
"volver"
],
"yendo": ["to go (-ing form)",
"去（进行式，正在）",
"ir"
],
"académicos": ["academy member, academic",
"院士，学者（复数）",
"académico"
],
"acentos": ["accent",
"口音（复数）",
"acento"
],
"acertijos": ["riddle",
"谜语（复数）",
"acertijo"
],
"alivia": ["relief",
"松一口气（阴性）",
"alivio"
],
"alumnos": ["pupil",
"学生（复数）",
"alumno"
],
"aplausos": ["applause",
"掌声（复数）",
"aplauso"
],
"aprendices": ["apprentice",
"学徒（复数）",
"aprendiz"
],
"arbitrales": ["of the referee",
"裁判的（复数）",
"arbitral"
],
"artistas": ["artist",
"艺术家（复数）",
"artista"
],
"asuntos": ["matter",
"事情（复数）",
"asunto"
],
"atajos": ["shortcut",
"捷径（复数）",
"atajo"
],
"auténtica": ["genuine",
"真正的（阴性）",
"auténtico"
],
"averías": ["breakdown",
"故障（复数）",
"avería"
],
"batallas": ["battle",
"战斗（复数）",
"batalla"
],
"bienintencionadas": ["well-meant",
"好心的（阴性复数）",
"bienintencionado"
],
"bienvenida": ["welcome",
"受欢迎的（阴性）",
"bienvenido"
],
"bisagras": ["hinge",
"合页（复数）",
"bisagra"
],
"bloques": ["block",
"块（复数）",
"bloque"
],
"bordes": ["edge; rude person",
"边；没礼貌的人（复数）",
"borde"
],
"borrosos": ["blurred",
"模糊的（复数）",
"borroso"
],
"buenísimos": ["delicious, really good",
"特别好（吃）（复数）",
"bueno"
],
"burros": ["donkey",
"驴（复数）",
"burro"
],
"cables": ["cable",
"电线（复数）",
"cable"
],
"calienta": ["I heat",
"我加热（阴性）",
"calentar"
],
"cambios": ["change; I change",
"变动；我换（复数）",
"cambiar"
],
"canarias": ["Canary (from the Canary Islands)",
"加那利的（阴性）（复数）",
"canario"
],
"canas": ["grey hair",
"白头发（复数）",
"cana"
],
"caras": ["face",
"脸（复数）",
"cara"
],
"caseríos": ["hamlet",
"小村落（复数）",
"caserío"
],
"castañas": ["chestnut",
"栗子（复数）",
"castaña"
],
"cautos": ["cautious",
"谨慎的（复数）",
"cauto"
],
"chistes": ["joke",
"笑话（复数）",
"chiste"
],
"ciudadanos": ["citizen",
"市民（复数）",
"ciudadano"
],
"claros": ["of course; clear",
"当然；清楚的（复数）",
"claro"
],
"cocineros": ["cook, chef",
"厨师（复数）",
"cocinero"
],
"copistas": ["copyist",
"抄写员（复数）",
"copista"
],
"cristales": ["glass",
"玻璃（复数）",
"cristal"
],
"cromos": ["picture card",
"卡片（复数）",
"cromo"
],
"crónicas": ["chronicle",
"史书，编年史（复数）",
"crónica"
],
"cuantas": ["the more",
"越……（复数）",
"cuanto"
],
"cuencos": ["bowl",
"碗（复数）",
"cuenco"
],
"cuerda": ["sane",
"神志清醒的（阴性）",
"cuerdo"
],
"cuerdas": ["sane",
"神志清醒的（阴性复数）",
"cuerdo"
],
"culturas": ["culture",
"文化（复数）",
"cultura"
],
"damas": ["lady, maid",
"女士，侍女（复数）",
"dama"
],
"daña": ["harm, hurt",
"伤害；受伤（阴性）",
"daño"
],
"declaraciones": ["declaration, return",
"声明，申报（复数）",
"declaración"
],
"dedales": ["thimble",
"顶针（复数）",
"dedal"
],
"defensores": ["defender",
"支持者（复数）",
"defensor"
],
"deliciosa": ["delicious",
"美妙的（阴性）",
"delicioso"
],
"desconocida": ["stranger",
"陌生人（阴性）",
"desconocido"
],
"desiertos": ["desert",
"沙漠（复数）",
"desierto"
],
"despista": ["I throw off",
"我甩掉，骗过（阴性）",
"despistar"
],
"despistes": ["slip, absent-mindedness",
"疏忽（复数）",
"despiste"
],
"detractores": ["critic",
"反对者（复数）",
"detractor"
],
"diaria": ["daily (a diario: every day)",
"每天的（a diario：天天）（阴性）",
"diario"
],
"dictada": ["dictated",
"口授的（阴性）",
"dictado"
],
"diferencias": ["difference",
"区别（复数）",
"diferencia"
],
"diminutas": ["tiny",
"极小的（阴性复数）",
"diminuto"
],
"eléctrica": ["electric",
"电动的（阴性）",
"eléctrico"
],
"elogios": ["praise",
"赞美（复数）",
"elogio"
],
"encantadísima": ["absolutely delighted",
"高兴极了（阴性）",
"encantadísimo"
],
"encorvada": ["stooped",
"驼背的（阴性）",
"encorvado"
],
"encuestas": ["survey",
"民意调查（复数）",
"encuesta"
],
"enes": ["in, on, at",
"在……里/上（复数）",
"en"
],
"enormes": ["huge",
"巨大的（复数）",
"enorme"
],
"envueltos": ["wrapped",
"包着的（复数）",
"envolver"
],
"escritores": ["writer",
"作家（复数）",
"escritor"
],
"estricta": ["strict",
"严格的（阴性）",
"estricto"
],
"estudios": ["to study (I)",
"学习（现在时，我）（复数）",
"estudiar"
],
"eternos": ["eternal",
"永恒的（复数）",
"eterno"
],
"eufemismos": ["euphemism",
"委婉语（复数）",
"eufemismo"
],
"evolucionada": ["evolved",
"进化的（阴性）",
"evolucionado"
],
"excepciones": ["exception",
"例外（复数）",
"excepción"
],
"expertas": ["expert",
"专家（阴性复数）",
"experto"
],
"explicaciones": ["explanation",
"解释（复数）",
"explicación"
],
"fabricantes": ["manufacturer",
"厂商（复数）",
"fabricante"
],
"fallos": ["mistake, fault",
"过错（复数）",
"fallo"
],
"falsas": ["false",
"假的（阴性）（复数）",
"falso"
],
"familiares": ["relative; of the family",
"亲戚；家庭的（复数）",
"familiar"
],
"farolas": ["street lamp",
"路灯（复数）",
"farola"
],
"fiables": ["reliable",
"可靠的（复数）",
"fiable"
],
"fideos": ["noodle",
"面条（复数）",
"fideo"
],
"filósofos": ["philosopher",
"哲学家（复数）",
"filósofo"
],
"fonda": ["back, bottom",
"尽头；最里面（阴性）",
"fondo"
],
"furiosas": ["furious",
"气坏的（阴性复数）",
"furioso"
],
"galletas": ["cookie, biscuit",
"饼干（复数）",
"galleta"
],
"gambas": ["prawn",
"虾（复数）",
"gamba"
],
"genios": ["genius",
"天才（复数）",
"genio"
],
"graciosos": ["funny",
"好笑的（复数）",
"gracioso"
],
"grúas": ["crane",
"起重机（复数）",
"grúa"
],
"habitaciones": ["room, bedroom",
"房间（复数）",
"habitación"
],
"históricos": ["historical",
"历史的（复数）",
"histórico"
],
"horóscopos": ["horoscope",
"星座运势（复数）",
"horóscopo"
],
"hoyos": ["hole, hollow",
"坑（复数）",
"hoyo"
],
"ilesa": ["unharmed",
"毫发无伤的（阴性）",
"ileso"
],
"impares": ["odd (number)",
"单数的（复数）",
"impar"
],
"impermeables": ["waterproof",
"防水的（复数）",
"impermeable"
],
"imposibles": ["impossible",
"不可能的（复数）",
"imposible"
],
"infinitos": ["infinite",
"无限的（复数）",
"infinito"
],
"ingenieros": ["engineer",
"工程师（复数）",
"ingeniero"
],
"iniciales": ["initial",
"名字缩写字母（复数）",
"inicial"
],
"irónicas": ["ironic",
"讽刺的（阴性复数）",
"irónico"
],
"islas": ["island",
"岛（复数）",
"isla"
],
"isleños": ["islander",
"岛上的人（复数）",
"isleño"
],
"jeroglíficos": ["hieroglyphic",
"象形文字，天书（复数）",
"jeroglífico"
],
"ladrillos": ["brick",
"砖（复数）",
"ladrillo"
],
"larguísimos": ["very long",
"很长的（复数）",
"larguísimo"
],
"lecciones": ["lesson",
"教训，课（复数）",
"lección"
],
"librerías": ["bookshop",
"书店（复数）",
"librería"
],
"maestra": ["teacher, master",
"老师（阴性）",
"maestro"
],
"malentendidos": ["misunderstanding",
"误会（复数）",
"malentendido"
],
"maneras": ["way",
"方式（复数）",
"manera"
],
"medias": ["half",
"一半（复数）",
"media"
],
"medios": ["middle; half",
"中间；一半（复数）",
"medio"
],
"mediterránea": ["Mediterranean",
"地中海的（阴性）",
"mediterráneo"
],
"meninas": ["maid of honour",
"宫娥（复数）",
"menina"
],
"merienda": ["I have a snack",
"我吃点心（阴性）",
"merendar"
],
"mesas": ["table",
"桌子（复数）",
"mesa"
],
"mochilas": ["backpack",
"书包（复数）",
"mochila"
],
"muchísima": ["very much",
"非常（阴性）",
"mucho"
],
"muecas": ["funny face",
"鬼脸（复数）",
"mueca"
],
"muelas": ["back tooth",
"臼齿（复数）",
"muela"
],
"muletillas": ["filler word",
"口头禅（复数）",
"muletilla"
],
"nacidas": ["born",
"出生的（阴性复数）",
"nacer"
],
"narradores": ["narrator",
"讲故事的人（复数）",
"narrador"
],
"náufragos": ["castaway",
"遇上海难的人（复数）",
"náufrago"
],
"oficios": ["trade, craft",
"行当，手艺（复数）",
"oficio"
],
"palizas": ["beating; exhausting thing",
"一顿打；累人的事（复数）",
"paliza"
],
"pasajeros": ["passenger",
"乘客（复数）",
"pasajero"
],
"patinetes": ["scooter",
"滑板车（复数）",
"patinete"
],
"peligrosos": ["dangerous",
"危险的（复数）",
"peligroso"
],
"pepinillos": ["gherkin",
"腌黄瓜（复数）",
"pepinillo"
],
"periódicos": ["newspaper",
"报纸（复数）",
"periódico"
],
"pestañas": ["eyelash",
"睫毛（复数）",
"pestaña"
],
"piadosa": ["merciful (mentira piadosa: white lie)",
"仁慈的（mentira piadosa：善意的谎言）（阴性）",
"piadoso"
],
"pilas": ["battery",
"电池（复数）",
"pila"
],
"piscinas": ["swimming pool",
"游泳池（复数）",
"piscina"
],
"plataneras": ["banana plant",
"香蕉树（复数）",
"platanera"
],
"plazas": ["square",
"广场（复数）",
"plaza"
],
"postres": ["dessert",
"甜点（复数）",
"postre"
],
"prendas": ["garment",
"衣服（复数）",
"prenda"
],
"presupuestos": ["budget, quote",
"预算，报价（复数）",
"presupuesto"
],
"propios": ["own",
"自己的（复数）",
"propio"
],
"rápida": ["fast, quickly",
"快（阴性）",
"rápido"
],
"raras": ["strange",
"奇怪的（阴性）（复数）",
"raro"
],
"rasgos": ["trait",
"特征（复数）",
"rasgo"
],
"rayas": ["line (pasarse de la raya: go too far)",
"线（pasarse de la raya：过分）（复数）",
"raya"
],
"recados": ["message",
"口信（复数）",
"recado"
],
"recetarios": ["cookery book",
"食谱（复数）",
"recetario"
],
"retratos": ["portrait",
"肖像（复数）",
"retrato"
],
"risas": ["laughter; (de risa) funny",
"笑；（de risa 搞笑的）（复数）",
"risa"
],
"sacos": ["I get, take out",
"我得到，拿出（复数）",
"sacar"
],
"saludos": ["(I) greet",
"我问好（复数）",
"saludar"
],
"sana": ["healthy",
"健康的（阴性）",
"sano"
],
"segundas": ["second",
"第二（复数）",
"segundo"
],
"sellos": ["stamp",
"邮票（复数）",
"sello"
],
"semáforos": ["traffic light",
"红绿灯（复数）",
"semáforo"
],
"señas": ["sign; address",
"记号；地址（复数）",
"seña"
],
"simultánea": ["simultaneous",
"同时的（阴性）",
"simultáneo"
],
"soberbia": ["superb",
"极好的（阴性）",
"soberbio"
],
"sonora": ["loud, resounding",
"响亮的（阴性）",
"sonoro"
],
"subtítulos": ["subtitle",
"字幕（复数）",
"subtítulo"
],
"talleres": ["workshop",
"修车铺，工作坊（复数）",
"taller"
],
"telediarios": ["TV news",
"电视新闻（复数）",
"telediario"
],
"términos": ["(I) finish",
"我完成（复数）",
"terminar"
],
"titulares": ["headline",
"标题（复数）",
"titular"
],
"tornillos": ["screw",
"螺丝（复数）",
"tornillo"
],
"trágicos": ["tragic",
"悲惨的（复数）",
"trágico"
],
"trapos": ["rag, cloth",
"布（复数）",
"trapo"
],
"tropiezos": ["stumble",
"磕绊（复数）",
"tropiezo"
],
"uñas": ["nail, claw",
"指甲，爪子（复数）",
"uña"
],
"urgentes": ["urgent",
"紧急的（复数）",
"urgente"
],
"válida": ["valid",
"有效的（阴性）",
"válido"
],
"venenosa": ["poisonous",
"有毒的（阴性）",
"venenoso"
],
"veranos": ["summer",
"夏天（复数）",
"verano"
],
"verdades": ["truth; right?",
"真相；对吧（复数）",
"verdad"
],
"voces": ["voice",
"声音（复数）",
"voz"
]
};
const PHR=[
[
"echo de menos",
"I miss (someone)",
"想念"
],
[
"echaba mucho de menos",
"I missed (you) a lot",
"非常想念"
],
[
"echas de menos",
"you miss (someone)",
"你想念"
],
[
"por favor",
"please",
"请；谢谢"
],
[
"de repente",
"suddenly",
"突然"
],
[
"al final",
"in the end",
"最后；结果"
],
[
"no me digas",
"no way!, you don't say!",
"不会吧！"
],
[
"lo siento",
"I'm sorry",
"对不起"
],
[
"por supuesto",
"of course",
"当然"
],
[
"menos mal",
"thank goodness",
"还好；幸好"
],
[
"vale la pena",
"it's worth it",
"值得"
],
[
"en cuanto",
"as soon as",
"一……就"
],
[
"a no ser que",
"unless",
"除非"
],
[
"me da igual",
"I don't mind",
"我无所谓"
],
[
"me toca a mí",
"it's my turn",
"轮到我了"
],
[
"por poco",
"that was close!, almost",
"好险；差一点"
],
[
"hacemos las paces",
"we make up",
"我们和好"
],
[
"tenía muchas ganas de",
"I really wanted to",
"很想"
],
[
"tienes razón",
"you're right",
"你说得对"
],
[
"acabo de",
"I have just…",
"刚刚……"
],
[
"no acabo de",
"I don't quite…",
"总觉得还没……"
],
[
"de haberlo sabido",
"if I'd known",
"早知道的话"
],
[
"tiré la toalla",
"I gave up",
"放弃"
],
[
"yo en tu lugar",
"if I were you",
"我要是你"
],
[
"en ese caso",
"in that case",
"那样的话"
],
[
"frutos secos",
"nuts",
"坚果"
],
[
"qué va",
"not at all!",
"才不是呢！"
],
[
"anda ya",
"no way!, come off it!",
"才不信呢！"
],
[
"qué rabia",
"how annoying!",
"真气人！"
],
[
"qué ilusión",
"how exciting!",
"太开心了！"
],
[
"qué detalle",
"how thoughtful!",
"真贴心！"
],
[
"qué pena",
"what a pity!",
"真可惜！"
],
[
"cuánto tiempo",
"long time no see",
"好久不见"
],
[
"agua del tiempo",
"room-temperature water",
"常温水"
],
[
"de primero",
"as a starter",
"头盘；第一道菜"
],
[
"de segundo",
"as a main course",
"主菜；第二道菜"
],
[
"de postre",
"for dessert",
"甜点"
],
[
"pone al día",
"brings up to date",
"帮……跟上进度"
],
[
"pones al día",
"you bring up to date",
"帮……跟上进度"
],
[
"en la punta de la lengua",
"on the tip of my tongue",
"就在嘴边"
],
[
"no me sale",
"I can't think of it",
"想不起来；说不出来"
],
[
"cómo no",
"of course",
"当然啦"
],
[
"o sea",
"I mean, in other words",
"就是说"
],
[
"a ver",
"let's see",
"我看看；看看"
],
[
"por última vez",
"for the last time",
"最后一次"
],
[
"la última vez",
"the last time",
"上一次；最后一次"
],
[
"sin querer",
"by accident",
"不小心"
],
[
"para nada",
"not at all",
"完全没有"
],
[
"hace falta",
"is needed",
"需要"
],
[
"ahora mismo",
"right now",
"马上"
],
[
"en persona",
"in person",
"当面"
],
[
"se le pasa",
"she/he'll get over it",
"消气；过去了"
],
[
"puede que",
"maybe",
"可能"
],
[
"basta con que",
"it's enough to",
"只要……就行"
],
[
"trata de",
"is about",
"讲的是"
],
[
"sin duda",
"without a doubt",
"毫无疑问"
],
[
"del todo",
"completely",
"完全"
],
[
"a menudo",
"often",
"经常"
],
[
"ya veremos",
"we'll see",
"到时候再说"
],
[
"trato hecho",
"deal!",
"成交！"
],
[
"eso está hecho",
"consider it done",
"包在我身上"
],
[
"cuenta con ello",
"you can count on it",
"没问题，包在我身上"
],
[
"no puedo más",
"I can't manage any more",
"受不了了；吃不下了"
],
[
"estás en tu casa",
"make yourself at home",
"就当自己家"
],
[
"dar de comer a",
"to feed",
"喂"
],
[
"todo recto",
"straight on",
"一直往前"
],
[
"desde luego",
"of course",
"当然"
],
[
"me di cuenta",
"I realised",
"我意识到"
],
[
"como si nada",
"as if nothing had happened",
"若无其事"
],
[
"nunca más",
"never again",
"再也不"
],
[
"de puntillas",
"on tiptoe",
"踮着脚"
],
[
"en ninguna parte",
"nowhere",
"哪儿都没有"
],
[
"date prisa",
"hurry up!",
"快点！"
],
[
"te das prisa",
"you hurry",
"你赶快"
],
[
"se me hace la boca agua",
"my mouth is watering",
"我都流口水了"
],
[
"a cántaros",
"pouring (rain)",
"倾盆（大雨）"
],
[
"no te cortes",
"don't be shy",
"别不好意思"
],
[
"se había quedado dormida",
"she had overslept",
"她睡过头了"
],
[
"me extraña",
"I find it odd",
"我觉得奇怪"
],
[
"media hora",
"half an hour",
"半小时"
],
[
"fin de semana",
"weekend",
"周末"
],
[
"fines de semana",
"weekends",
"周末（复数）"
],
[
"desde mi punto de vista",
"from my point of view",
"在我看来"
],
[
"de acuerdo",
"agreed; OK",
"好的；同意"
],
[
"hacer transbordo",
"to change trains",
"换乘"
],
[
"poner la mesa",
"to lay the table",
"摆餐具"
],
[
"sacar punta",
"to sharpen",
"削（铅笔）"
],
[
"me gustaría",
"I would like",
"我想要"
],
[
"qué te parece",
"what do you think?",
"你觉得怎么样"
],
[
"es que",
"the thing is…",
"是这样……"
],
[
"lo que más",
"what … most",
"最……的"
],
[
"cada vez que",
"every time",
"每次"
],
[
"no pasa nada",
"it's OK, no problem",
"没关系"
],
[
"no te preocupes",
"don't worry",
"别担心"
],
[
"no se preocupe",
"don't worry (formal)",
"您别担心"
],
[
"a lo mejor",
"maybe",
"也许"
],
[
"montaña rusa",
"roller coaster",
"过山车"
],
[
"me lo pienso",
"I'll think about it",
"我考虑一下"
],
[
"dentro de un rato",
"in a little while",
"过一会儿"
],
[
"hace un rato",
"a while ago",
"刚才；一会儿前"
],
[
"de lo que parece",
"than it looks",
"比看起来"
],
[
"en serio",
"really?, seriously",
"真的；认真地"
],
[
"al revés",
"backwards, the other way round",
"反过来"
],
[
"mitad y mitad",
"half and half",
"一半一半"
],
[
"a fuego lento",
"over a low heat",
"用小火"
],
[
"darle la vuelta",
"to flip it",
"给它翻面"
],
[
"se me cae",
"I'm dropping it",
"（我手里的）要掉了"
],
[
"para llevar",
"to take away",
"带走；外带"
],
[
"en efectivo",
"in cash",
"用现金"
],
[
"en punto",
"on the dot",
"整（点）"
],
[
"se me ha olvidado",
"I forgot",
"我忘了"
],
[
"cuenta con",
"count on",
"可以指望"
],
[
"pase lo que pase",
"whatever happens",
"不管怎样"
],
[
"lo mejor posible",
"as well as possible",
"尽可能好"
],
[
"está a punto de",
"is about to",
"马上就要"
],
[
"lo mismo",
"the same thing",
"同样的话；同样的"
],
[
"haz sitio",
"make room",
"让个位"
],
[
"lo del perro",
"the dog thing",
"狗的事"
],
[
"tienes mala cara",
"you don't look well",
"你脸色不好"
],
[
"tengo mala cara",
"I don't look well",
"我脸色不好"
],
[
"te apetece",
"do you fancy?",
"你想不想"
],
[
"se ha equivocado",
"you've made a mistake (formal)",
"您弄错了"
],
[
"al contrario",
"quite the opposite",
"正相反"
],
[
"a nombre de",
"in the name of",
"以……的名字"
],
[
"por cierto",
"by the way",
"对了；顺便说一句"
],
[
"de pie",
"standing up",
"站着"
],
[
"que yo sepa",
"as far as I know",
"据我所知"
],
[
"por si acaso",
"just in case",
"以防万一"
],
[
"más o menos",
"more or less",
"差不多"
],
[
"un par de",
"a couple of",
"两三个"
],
[
"es justo lo que",
"it's exactly what",
"正是……的"
],
[
"me hace cosquillas",
"it tickles",
"让我发痒"
],
[
"con tal de que",
"as long as",
"只要"
],
[
"no me da tiempo",
"I don't have time",
"我来不及"
],
[
"un montón de",
"loads of",
"一大堆"
],
[
"lo tengo claro",
"I'm sure about it",
"我想好了"
],
[
"ni idea",
"no idea",
"不知道"
],
[
"se te ocurre",
"can you think of",
"你想到"
],
[
"se me habría ocurrido",
"I would have thought of",
"我会想到"
],
[
"me lo he pasado bomba",
"I've had a blast",
"我玩得超开心"
],
[
"lo pasaste bomba",
"you had a blast",
"你玩得超开心"
],
[
"fuegos artificiales",
"fireworks",
"烟花"
],
[
"venga ya",
"come off it!",
"得了吧！"
],
[
"tomando el pelo",
"pulling my leg",
"逗我"
],
[
"esta me la pagas",
"I'll get you back for this",
"我会报复回来的"
],
[
"un nudo en el estómago",
"butterflies in my stomach",
"紧张得胃打结"
],
[
"de última hora",
"last-minute",
"最后时刻的"
],
[
"de maravilla",
"wonderfully",
"棒极了"
],
[
"ya verás",
"you'll see",
"你看着吧"
],
[
"quedarme en blanco",
"for my mind to go blank",
"脑子一片空白"
],
[
"quedado en blanco",
"(my mind) went blank",
"脑子一片空白"
],
[
"salgo del paso",
"I manage somehow",
"我应付过去"
],
[
"se dará cuenta",
"will notice",
"会发现"
],
[
"vamos allá",
"here we go!",
"我们上！"
],
[
"todo el mundo",
"everybody",
"大家"
],
[
"de memoria",
"by heart",
"背下来"
],
[
"paso a paso",
"step by step",
"一步一步"
],
[
"reyes magos",
"the Three Kings",
"东方三王"
],
[
"ni hablar",
"no way!",
"想都别想！"
],
[
"da igual",
"never mind",
"没关系；无所谓"
],
[
"qué ganas tengo",
"I can't wait!",
"我好期待！"
],
[
"siempre dices lo mismo",
"you always say the same thing",
"你每次都这么说"
],
[
"de miedo",
"scary; (films) horror",
"吓人的"
],
[
"de risa",
"funny",
"搞笑的"
],
[
"merece la pena",
"it's worth it",
"值得"
],
[
"hay que",
"one has to",
"必须；得"
],
[
"tener que",
"to have to",
"必须"
],
[
"en cambio",
"on the other hand",
"却；相反"
],
[
"al final del",
"at the end of the",
"在……结束时"
],
[
"echó a correr",
"started running",
"拔腿就跑"
],
[
"se echó a reír",
"burst out laughing",
"大笑起来"
],
[
"le entró la risa",
"got the giggles",
"忍不住笑"
],
[
"le dio la risa",
"got the giggles",
"忍不住笑"
],
[
"la boca hecha agua",
"with his mouth watering",
"馋得流口水"
],
[
"cara a cara",
"face to face",
"面对面"
],
[
"al poco rato",
"before long",
"不一会儿"
],
[
"por todas partes",
"everywhere",
"到处"
],
[
"dio media vuelta",
"turned round",
"转身"
],
[
"a propósito",
"on purpose",
"故意"
],
[
"de camino a",
"on the way to",
"在去……的路上"
],
[
"pasaron volando",
"flew by",
"（时间）过得飞快"
],
[
"hicieron las maletas",
"packed their bags",
"收拾行李"
],
[
"al aire libre",
"outdoors",
"在户外"
],
[
"pasaba hambre",
"was going hungry",
"挨饿"
],
[
"cuanto más",
"the more",
"越……"
],
[
"en peligro",
"in danger",
"有危险"
],
[
"por su cuenta",
"on its own",
"自己；独立地"
],
[
"estuvo a punto de",
"nearly",
"差点"
],
[
"sobre todo",
"above all, mainly",
"主要；尤其"
],
[
"a tiempo",
"in time",
"来得及"
],
[
"sin darte cuenta",
"without realising",
"不知不觉"
],
[
"haz la prueba",
"try it",
"试试看"
],
[
"en realidad",
"actually",
"其实"
],
[
"por el camino",
"on the way",
"在路上"
],
[
"de moda",
"in fashion",
"流行"
],
[
"eso sí",
"mind you, however",
"不过"
],
[
"a la antigua",
"the old-fashioned way",
"按老办法"
],
[
"de vez en cuando",
"from time to time",
"有时候"
],
[
"quiere decir",
"means",
"意思是"
],
[
"jaque mate",
"checkmate",
"将死"
],
[
"por hora",
"per hour",
"每小时"
],
[
"dan ganas de",
"make you want to",
"让人想"
],
[
"de mayor",
"as an adult",
"长大后"
],
[
"acaban de",
"have just",
"刚刚"
],
[
"la mayoría de",
"most of",
"大多数"
],
[
"tenías que haber visto",
"you should have seen",
"你真该看看"
],
[
"cada dos por tres",
"every five minutes, all the time",
"动不动就"
],
[
"resulta que",
"it turns out that",
"原来"
],
[
"hace trampas",
"cheats",
"耍赖"
],
[
"muertos de hambre",
"starving",
"饿坏了"
],
[
"qué casualidad",
"what a coincidence",
"真巧"
],
[
"estados unidos",
"the United States",
"美国"
],
[
"se dieron cuenta de",
"realised",
"意识到"
],
[
"no sabía perder",
"was a bad loser",
"输不起"
],
[
"en lugar de",
"instead of",
"代替；而不是"
],
[
"menudo enfado",
"how angry he was!",
"可气坏了！"
],
[
"buen provecho",
"enjoy your meal",
"祝你好胃口"
],
[
"qué tal",
"how are you?",
"你好吗"
],
[
"otra vez",
"again",
"再一次"
],
[
"hasta luego",
"see you later",
"回头见"
],
[
"hasta mañana",
"see you tomorrow",
"明天见"
],
[
"de nada",
"you're welcome",
"不客气"
],
[
"un poco",
"a little",
"一点"
],
[
"me encanta",
"I love it",
"我非常喜欢"
],
[
"algodón de azúcar",
"candyfloss",
"棉花糖"
],
[
"buen viaje",
"have a good trip",
"旅途愉快"
],
[
"a fin de cuentas",
"when all's said and done",
"说到底"
],
[
"al fin y al cabo",
"after all",
"毕竟"
],
[
"en absoluto",
"not at all",
"一点也不"
],
[
"dar por hecho",
"take for granted",
"想当然"
],
[
"de todas formas",
"anyway",
"反正"
],
[
"a toda prisa",
"in a great hurry",
"飞快地"
],
[
"con todo",
"even so",
"即便如此"
],
[
"ni siquiera",
"not even",
"连……都不"
],
[
"acto seguido",
"straight afterwards",
"紧接着"
],
[
"de ahí que",
"which is why",
"所以"
],
[
"se me fue el santo al cielo",
"it went clean out of my head",
"我忘得一干二净"
],
[
"no hay excusa que valga",
"there's no excuse for it",
"没有借口可讲"
],
[
"darle la vuelta a la tortilla",
"to turn the tables",
"扭转局面"
],
[
"marear la perdiz",
"to beat about the bush",
"绕圈子"
],
[
"a mucha honra",
"and proud of it",
"以此为荣"
],
[
"tirar la toalla",
"to throw in the towel",
"认输，放弃"
],
[
"ni se te ocurra",
"don't even think of it",
"想都别想"
],
[
"ni por asomo",
"not in the slightest",
"一点也不"
],
[
"dicho sea de paso",
"by the way",
"顺便说一句"
],
[
"sin cuidado",
"(traer sin cuidado) I couldn't care less",
"不在乎"
],
[
"meter la pata",
"to put your foot in it",
"做错事，说错话"
],
[
"dar marcha atrás",
"to back down",
"反悔，回头"
],
[
"siempre y cuando",
"as long as",
"只要"
],
[
"a conciencia",
"thoroughly",
"认真地"
],
[
"ni de lejos",
"not by a long way",
"差得远"
],
[
"que ya es decir",
"and that's saying something",
"这话可不轻"
],
[
"salirse con la suya",
"to get his own way",
"如愿，得逞"
],
[
"en el alma",
"deeply",
"深深地，打心底"
],
[
"va a ser que no",
"I'm afraid that's a no",
"恐怕不行"
],
[
"dorándome la píldora",
"buttering me up",
"拍我马屁"
],
[
"pondrá el grito en el cielo",
"he'll hit the roof",
"他会气得跳脚"
],
[
"tres pies al gato",
"(buscarle) to overcomplicate things",
"没事找事，想得太复杂"
],
[
"no hay vuelta de hoja",
"and that's that",
"没有商量余地"
],
[
"qué mosca te ha picado",
"what's got into you?",
"你怎么突然这样"
],
[
"por cuenta de la casa",
"on the house",
"算店家请的"
],
[
"se le cruzan los cables",
"blows a fuse",
"一时失控"
],
[
"gato encerrado",
"something fishy",
"有名堂"
],
[
"el quid de la cuestión",
"the crux of the matter",
"问题的关键"
],
[
"contra su propio tejado",
"(tirar piedras) to shoot oneself in the foot",
"搬石头砸自己的脚"
],
[
"barre para casa",
"he looks after number one",
"替自己说话"
],
[
"leamos entre líneas",
"we read between the lines",
"读出言外之意"
],
[
"me había quedado en blanco",
"my mind had gone blank",
"脑子一片空白"
],
[
"con la miel en los labios",
"left wanting more",
"意犹未尽"
],
[
"no pegué ojo",
"I didn't sleep a wink",
"一夜没合眼"
],
[
"tomadura de pelo",
"leg-pull",
"耍人"
],
[
"dado vela en este entierro",
"(quién te ha…) who asked you?",
"关你什么事"
],
[
"qué pinta",
"what's … doing here?",
"跟这有什么关系"
],
[
"de cajón",
"obvious",
"明摆着的"
],
[
"la piel de gallina",
"goosebumps",
"鸡皮疙瘩"
],
[
"como es debido",
"properly",
"像样地"
],
[
"no vaya a ser que",
"in case",
"免得"
],
[
"por aludido",
"(darse) to take the hint",
"觉得是在说自己"
],
[
"me ha llegado al alma",
"it touched me deeply",
"我非常感动"
],
[
"voto de confianza",
"benefit of the doubt",
"信他一次"
],
[
"a lo sumo",
"at most",
"顶多"
],
[
"no obstante",
"nevertheless",
"然而"
]
];
