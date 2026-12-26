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
"no se preocupe",
"don't worry (formal)",
"您别担心"
]
];
