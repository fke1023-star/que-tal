const SCENES=[
{
"id": "helado",
"es": "En la heladería",
"zh": "买冰淇淋",
"ic": "1F366",
"who": "El heladero",
"goal": "点单、选口味、付钱",
"t": [
{
"es": "¡Hola! ¿Qué te pongo?",
"zh": "你好！要点什么？",
"en": "Hi! What can I get you?"
},
{
"es": "Hola. Quería un helado de chocolate, por favor.",
"zh": "你好。我想要一个巧克力冰淇淋，谢谢。",
"w": [
[
"Hola. Me pongo un helado de chocolate, por favor.",
"ponerse 是“穿上、戴上”，你可不想把冰淇淋穿在身上！"
],
[
"Hola. Quería una helado de chocolate, por favor.",
"helado 是阳性：un helado。"
]
],
"en": "Hi. I'd like a chocolate ice cream, please."
},
{
"es": "¿Lo quieres en cucurucho o en tarrina?",
"zh": "要甜筒还是杯装？",
"en": "Do you want it in a cone or in a tub?"
},
{
"es": "En cucurucho, y con dos bolas, si puede ser.",
"zh": "甜筒，要两个球，可以的话。",
"w": [
[
"En cucurucho, y con dos pelotas, si puede ser.",
"pelota 是玩的球，冰淇淋球叫 bola。"
],
[
"Sí, lo quiero.",
"他问的是“甜筒还是杯装”，要二选一。"
]
],
"en": "In a cone, and with two scoops, if that's possible."
},
{
"es": "Muy bien. ¿De qué sabor quieres la segunda bola?",
"zh": "好的。第二个球要什么口味？",
"en": "Very good. What flavour would you like for the second scoop?"
},
{
"es": "De fresa. ¿Cuánto es todo?",
"zh": "草莓味。一共多少钱？",
"w": [
[
"De fresa. ¿Cuánto son todo?",
"todo 是单数，用 es。"
],
[
"A las fresas. ¿Cuánto es todo?",
"说口味用 de：de fresa。"
]
],
"en": "Strawberry. How much is it altogether?"
},
{
"es": "Son tres euros con veinte.",
"zh": "三欧元二十分。",
"en": "It's three euros twenty."
},
{
"es": "Aquí tiene, cinco euros. ¿Me da una servilleta, por favor?",
"zh": "给您，五欧元。能给我一张餐巾纸吗？",
"w": [
[
"Aquí tiene, cinco euros. ¿Me doy una servilleta, por favor?",
"请别人给你，主语是对方：¿me da…?"
],
[
"Aquí tiene, tres euros justos. Muchas gracias.",
"三欧元二十分，钱没给够！"
]
],
"en": "Here you are, five euros. Could you give me a napkin, please?"
}
],
"lv": "A2",
"e": [
[
"Quería…, por favor.",
"我想要……，谢谢。",
"I'd like…, please."
],
[
"¿Cuánto es todo?",
"一共多少钱？",
"How much is it altogether?"
],
[
"Si puede ser.",
"可以的话。",
"If that's possible."
],
[
"Aquí tiene.",
"给您。",
"Here you are."
]
],
"q": [
[
"¿Cuál es tu helado favorito? ¿Cuándo lo comes?",
"你最喜欢什么冰淇淋？什么时候吃？",
"What's your favourite ice cream? When do you eat it?"
],
[
"¿Qué te gusta comprar con tu dinero?",
"你喜欢用自己的钱买什么？",
"What do you like to buy with your own money?"
]
],
"note": "¿Qué te pongo? 字面是“我给你放什么？”，西班牙小店里天天能听到。点东西时用 quería 比 quiero 更客气。"
},
{
"id": "calle",
"es": "Preguntar el camino",
"zh": "问路",
"ic": "1F5FA",
"who": "Un señor",
"goal": "问路、听懂方向",
"t": [
{
"es": "Hola, ¿te puedo ayudar?",
"zh": "你好，需要帮忙吗？",
"en": "Hello, can I help you?"
},
{
"es": "Sí, por favor. ¿Sabe dónde está la estación?",
"zh": "需要，请问您知道车站在哪儿吗？",
"w": [
[
"Sí, por favor. ¿Sabe dónde es la estación?",
"说地点在哪儿用 estar：dónde está。"
],
[
"Sí, por favor. ¿Conoce dónde está la estación?",
"“知道”某个信息用 saber，conocer 是“认识、熟悉”。"
]
],
"en": "Yes, please. Do you know where the station is?"
},
{
"es": "Sí. Sigue todo recto y gira en la segunda calle a la derecha.",
"zh": "知道。一直往前走，在第二条街右转。",
"en": "Yes. Go straight on and turn right at the second street."
},
{
"es": "Perdone, ¿puede repetirlo más despacio?",
"zh": "不好意思，您能再慢点说一遍吗？",
"w": [
[
"Perdone, ¿puede repetirlo más rápido?",
"没听清的话，应该请他慢一点：más despacio。"
],
[
"Perdone, ¿puede repetirme más despacio?",
"要重复的是“这句话”，不是“我”：repetirlo。"
]
],
"en": "Excuse me, could you repeat that more slowly?"
},
{
"es": "Claro. Todo recto, y la segunda a la derecha.",
"zh": "当然。一直走，第二条街右转。",
"en": "Of course. Straight on, and the second street on the right."
},
{
"es": "Vale. ¿Está lejos o puedo ir andando?",
"zh": "好的。远吗，还是可以走着去？",
"w": [
[
"Vale. ¿Está largo o puedo ir andando?",
"largo 是“长”，“远”是 lejos。"
],
[
"Vale. ¿Está lejos o puedo ir andar?",
"“走着去”是 ir andando。"
]
],
"en": "OK. Is it far or can I walk there?"
},
{
"es": "Está muy cerca, a cinco minutos.",
"zh": "很近，五分钟。",
"en": "It's very close, five minutes away."
},
{
"es": "¡Qué bien! Muchas gracias por su ayuda.",
"zh": "太好了！谢谢您的帮助。",
"w": [
[
"¡Qué bien! Muchas gracias para su ayuda.",
"感谢的原因用 por：gracias por。"
],
[
"¡Qué lástima! Muchas gracias por su ayuda.",
"qué lástima 是“真可惜”，很近是好事呀。"
]
],
"en": "Great! Thank you very much for your help."
}
],
"lv": "A2",
"e": [
[
"¿Sabe dónde está…?",
"您知道……在哪儿吗？",
"Do you know where… is?"
],
[
"¿Puede repetirlo, por favor?",
"您能再说一遍吗？",
"Could you repeat that, please?"
],
[
"Todo recto.",
"一直往前走。",
"Straight on."
],
[
"A la derecha. A la izquierda.",
"往右。往左。",
"To the right. To the left."
]
],
"q": [
[
"¿Cómo vas de tu casa al colegio?",
"你从家怎么去学校？",
"How do you get from your home to school?"
],
[
"¿Qué lugares hay cerca de tu casa?",
"你家附近有什么地方？",
"What places are there near your home?"
]
],
"note": "没听清时别只说 ¿Qué?，说 Perdone, ¿puede repetirlo? 更有礼貌。derecha 是右边，todo recto 是一直走。"
},
{
"id": "finde",
"es": "El reencuentro",
"zh": "聊聊周末",
"ic": "1F6B2",
"who": "Pablo",
"goal": "讲过去的事：做了什么、发生了什么",
"t": [
{
"es": "¡Hombre, cuánto tiempo! ¿Qué tal el finde?",
"zh": "哎呀，好久不见！周末过得怎么样？",
"en": "Hey, long time no see! How was your weekend?"
},
{
"es": "Genial. El sábado fui a la sierra con mi familia.",
"zh": "特别棒。星期六我和家人去山里了。",
"w": [
[
"Genial. El sábado voy a la sierra con mi familia.",
"他问的是已经过去的周末，要用过去时 fui。"
],
[
"Genial. El sábado iba a la sierra cuando era pequeño.",
"iba… cuando era pequeño 说的是小时候的习惯，不是这个周末。"
]
],
"en": "Great. On Saturday I went to the mountains with my family."
},
{
"es": "¡Qué envidia! ¿Y qué hicisteis allí?",
"zh": "真羡慕！你们在那儿做了什么？",
"en": "I'm so jealous! And what did you do there?"
},
{
"es": "Hicimos una ruta en bici, pero de repente empezó a llover.",
"zh": "我们骑车走了一条路线，可是突然下起雨来。",
"w": [
[
"Hacíamos una ruta en bici todos los veranos.",
"这是说以前每年夏天的习惯，没有回答“这次做了什么”。"
],
[
"Haremos una ruta en bici si no llueve.",
"haremos 是将来时，周末已经过去了。"
]
],
"en": "We went on a bike route, but suddenly it started to rain."
},
{
"es": "¡No me digas! ¿Y qué pasó al final?",
"zh": "不会吧！最后怎么样了？",
"en": "No way! And what happened in the end?"
},
{
"es": "Nos refugiamos en un bar y tomamos chocolate caliente.",
"zh": "我们躲进一家小酒馆，喝了热巧克力。",
"w": [
[
"Nos refugiábamos en un bar cada vez que llueve.",
"“最后怎么了”问的是一次性的结果，用 nos refugiamos；而且这句前后时态也不搭。"
],
[
"Al final del bar había una puerta azul.",
"al final 在这里是“结果、最后”，不是“尽头”。"
]
],
"en": "We took shelter in a café and had hot chocolate."
},
{
"es": "Suena divertido. La próxima vez, ¡avísame!",
"zh": "听起来真好玩。下次叫上我啊！",
"en": "Sounds fun. Next time, let me know!"
},
{
"es": "Vale, te aviso con tiempo. ¡Seguro que te encanta!",
"zh": "好，我提前告诉你。你肯定会喜欢！",
"w": [
[
"Vale, te avisé con tiempo. ¡Seguro que te encantó!",
"他说的是下一次，不能用过去时。"
],
[
"Vale, avísame tú cuando vuelvas de la sierra.",
"是他想让你通知他，不是反过来。"
]
],
"en": "OK, I'll tell you in good time. I'm sure you'll love it!"
}
],
"lv": "B1",
"e": [
[
"De repente…",
"突然……",
"Suddenly…"
],
[
"Al final…",
"最后、结果……",
"In the end…"
],
[
"¡No me digas!",
"不会吧！真的吗？",
"No way! / You don't say!"
],
[
"Lo pasamos genial.",
"我们玩得特别开心。",
"We had a great time."
]
],
"q": [
[
"¿Qué hiciste el fin de semana pasado? Cuéntamelo todo.",
"上个周末你做了什么？从头到尾讲给我听。",
"What did you do last weekend? Tell me everything."
],
[
"¿Alguna vez te ha salido mal un plan? ¿Qué pasó?",
"你有没有计划泡汤的经历？发生了什么？",
"Has a plan ever gone wrong for you? What happened?"
]
],
"note": "讲故事的两种过去时：做完的、一件接一件的事用 fui, hicimos, empezó；当时的背景和习惯用 era, hacía, llovía。de repente（突然）后面几乎总是 empezó 这一类。"
},
{
"id": "pantallas",
"es": "Negociar en casa",
"zh": "和爸爸讲条件",
"ic": "1F3AE",
"who": "Papá",
"goal": "说服别人、讲条件、做承诺",
"t": [
{
"es": "Alex, apaga ya la consola. Llevas dos horas jugando.",
"zh": "Alex，把游戏机关了。你已经玩了两个小时了。",
"en": "Alex, turn off the console now. You've been playing for two hours."
},
{
"es": "Papá, déjame terminar esta partida, por favor.",
"zh": "爸爸，让我打完这一局吧，求你了。",
"w": [
[
"Papá, dejo terminar esta partida, por favor.",
"请求别人“让我……”要用命令式加代词：déjame。"
],
[
"Papá, llevo dos horas terminar esta partida.",
"llevar + 时间后面要接 -ndo：llevo dos horas jugando。"
]
],
"en": "Dad, let me finish this game, please."
},
{
"es": "¿Y los deberes? ¿Ya los has hecho?",
"zh": "作业呢？已经做完了吗？",
"en": "And your homework? Have you done it yet?"
},
{
"es": "He hecho los de mates, pero me falta la redacción.",
"zh": "数学的做完了，还差一篇作文。",
"w": [
[
"He hecho los de mates, pero me sobra la redacción.",
"me sobra 是“多出来”，“还差”要说 me falta。"
],
[
"Los haré hechos cuando los he terminado.",
"时态乱了，而且没说清楚做了没有。"
]
],
"en": "I've done the maths, but I still have the essay to do."
},
{
"es": "Entonces, primero la redacción. Luego ya veremos.",
"zh": "那就先写作文，之后再说。",
"en": "Then the essay first. After that, we'll see."
},
{
"es": "Si la termino antes de cenar, ¿me dejas jugar media hora más?",
"zh": "如果我晚饭前写完，可以让我再玩半小时吗？",
"w": [
[
"Si la terminaré antes de cenar, ¿me dejas jugar media hora más?",
"si 后面不能直接用将来时，要用现在时：si la termino。"
],
[
"Si no la termino nunca, ¿me compras otra consola?",
"这样讲条件，爸爸可不会答应！"
]
],
"en": "If I finish it before dinner, will you let me play for another half an hour?"
},
{
"es": "Mmm… Media hora, ni un minuto más. ¿Trato hecho?",
"zh": "嗯……半小时，一分钟也不能多。成交？",
"en": "Hmm… Half an hour, not a minute more. Deal?"
},
{
"es": "¡Trato hecho! Te prometo que apago cuando me digas.",
"zh": "成交！我保证，你一说我就关。",
"w": [
[
"¡Trato hecho! Te prometo que apago cuando me dices ayer.",
"说将来的“当……时”，cuando 后面用虚拟式：cuando me digas。"
],
[
"¡De ninguna manera! Muchas gracias, papá.",
"de ninguna manera 是“绝对不行”，等于拒绝了爸爸的好意。"
]
],
"en": "Deal! I promise I'll turn it off when you tell me to."
}
],
"lv": "B1",
"e": [
[
"Déjame…, por favor.",
"让我……吧，求你了。",
"Let me…, please."
],
[
"Si…, ¿me dejas…?",
"如果……，可以让我……吗？",
"If…, will you let me…?"
],
[
"Te prometo que…",
"我向你保证……",
"I promise you that…"
],
[
"No es justo, porque…",
"这不公平，因为……",
"It's not fair, because…"
]
],
"q": [
[
"¿Cuánto tiempo deberían jugar los niños al día? ¿Por qué?",
"你觉得孩子每天应该玩多久游戏？为什么？",
"How long should children play each day? Why?"
],
[
"Convence a tus padres de que te dejen acostarte más tarde.",
"说服爸爸妈妈让你晚点睡觉。",
"Convince your parents to let you go to bed later."
]
],
"note": "讲条件的句型：Si + 现在时, … 。千万别说 si terminaré。谈将来的“等到……时”，cuando 后面用虚拟式：cuando termine, cuando me digas。"
},
{
"id": "grupo",
"es": "El trabajo en grupo",
"zh": "小组作业",
"ic": "1F30B",
"who": "Pablo",
"goal": "提建议、表达同意和不同意、分工",
"t": [
{
"es": "Tenemos que elegir un tema para el trabajo. ¿Alguna idea?",
"zh": "我们得给作业选个主题。有什么想法吗？",
"en": "We have to choose a topic for the project. Any ideas?"
},
{
"es": "¿Y si lo hacemos sobre los volcanes? A mí me parecen muy interesantes.",
"zh": "要不我们做火山？我觉得很有意思。",
"w": [
[
"¿Y si lo hacemos sobre los volcanes? A mí me parece muy interesantes.",
"volcanes 是复数，要说 me parecen。"
],
[
"Yo elijo el tema y tú te callas.",
"意思很清楚，但太不礼貌了！提建议可以说 ¿Y si…?"
]
],
"en": "What if we do it on volcanoes? I find them very interesting."
},
{
"es": "No sé… Creo que es un poco difícil, ¿no?",
"zh": "不知道……我觉得有点难，不是吗？",
"en": "I don't know… I think it's a bit difficult, isn't it?"
},
{
"es": "No creo que sea tan difícil. Hay muchos vídeos sobre el tema.",
"zh": "我不觉得有那么难。有很多相关的视频。",
"w": [
[
"No creo que es tan difícil. Hay muchos vídeos sobre el tema.",
"no creo que 后面要用虚拟式：no creo que sea。"
],
[
"Sí, es dificilísimo. Por eso lo he elegido yo.",
"你想说服他，这么说反而更吓人。"
]
],
"en": "I don't think it's that difficult. There are lots of videos on the topic."
},
{
"es": "Bueno, tienes razón. ¿Cómo nos repartimos el trabajo?",
"zh": "好吧，你说得对。我们怎么分工？",
"en": "Well, you're right. How shall we split the work?"
},
{
"es": "Tú podrías hacer los dibujos y yo busco la información.",
"zh": "你可以画图，我来查资料。",
"w": [
[
"Tú podrías hacer los dibujos y yo buscaba la información.",
"现在分配任务，用现在时 busco；buscaba 是过去。"
],
[
"Tú haces todo y yo pongo mi nombre.",
"这可不叫分工！"
]
],
"en": "You could do the drawings and I'll look for the information."
},
{
"es": "Perfecto. ¿Y cuándo lo presentamos?",
"zh": "太好了。那我们什么时候展示？",
"en": "Perfect. And when do we present it?"
},
{
"es": "El jueves. Es mejor que ensayemos antes, ¿no crees?",
"zh": "星期四。我们最好提前排练一下，你觉得呢？",
"w": [
[
"El jueves. Es mejor que ensayamos antes, ¿no crees?",
"es mejor que 后面用虚拟式：ensayemos。"
],
[
"El jueves pasado. Nos salió muy bien.",
"他问的是还没发生的展示，不是上周四。"
]
],
"en": "On Thursday. We'd better rehearse first, don't you think?"
}
],
"lv": "B1",
"e": [
[
"¿Y si…?",
"要不我们……？",
"What if…?"
],
[
"No creo que sea…",
"我不觉得是……",
"I don't think it's…"
],
[
"Tienes razón, pero…",
"你说得对，不过……",
"You're right, but…"
],
[
"Podríamos…",
"我们可以……",
"We could…"
]
],
"q": [
[
"¿Prefieres trabajar solo o en grupo? ¿Por qué?",
"你喜欢一个人做作业还是小组合作？为什么？",
"Do you prefer working alone or in a group? Why?"
],
[
"¿Qué tema elegirías tú para una presentación? Explícalo.",
"如果让你做展示，你会选什么主题？说说看。",
"What topic would you choose for a presentation? Explain it."
]
],
"note": "说“我觉得”用 creo que + 普通式：creo que es fácil。变成否定，“我不觉得”就要换成虚拟式：no creo que sea fácil。这是 B1 最重要的句型之一。"
},
{
"id": "enfado",
"es": "El malentendido",
"zh": "误会与和好",
"ic": "1F494",
"who": "Pablo",
"goal": "道歉、解释、和好",
"t": [
{
"es": "Oye, ¿por qué no me contestaste ayer? Te esperé una hora.",
"zh": "喂，你昨天为什么不回我？我等了你一个小时。",
"en": "Hey, why didn't you answer me yesterday? I waited an hour for you."
},
{
"es": "Lo siento mucho. Me quedé sin batería y no pude avisarte.",
"zh": "真的对不起。我手机没电了，没法通知你。",
"w": [
[
"Lo siento mucho. Me quedo sin batería y no puedo avisarte.",
"说的是昨天，要用过去时：me quedé, no pude。"
],
[
"No es mi culpa. Haber llamado tú.",
"推给对方只会让他更生气。先道歉，再解释。"
]
],
"en": "I'm so sorry. My battery died and I couldn't let you know."
},
{
"es": "Pues me enfadé bastante. Pensaba que no querías venir.",
"zh": "我可挺生气的。我还以为你不想来呢。",
"en": "Well, I got pretty angry. I thought you didn't want to come."
},
{
"es": "¡Qué va! Tenía muchas ganas de ir. Fue un malentendido.",
"zh": "才不是！我特别想去。那是个误会。",
"w": [
[
"¡Qué va! Tengo ganas de ir ayer. Fue un malentendido.",
"昨天的心情要用过去时：tenía ganas。"
],
[
"Exacto. No quería ir. Fue un malentendido.",
"这等于承认你不想去，他会更伤心。"
]
],
"en": "Not at all! I really wanted to go. It was a misunderstanding."
},
{
"es": "Vale… Pero la próxima vez avísame, ¿eh?",
"zh": "好吧……不过下次要告诉我啊。",
"en": "OK… But next time let me know, all right?"
},
{
"es": "Te lo prometo. ¿Me perdonas?",
"zh": "我保证。你原谅我了吗？",
"w": [
[
"Te lo prometo. ¿Te perdono?",
"主语反了：该请对方原谅你，¿me perdonas?"
],
[
"Me lo prometes. ¿Me perdonas?",
"要做保证的是你，不是他：te lo prometo。"
]
],
"en": "I promise. Do you forgive me?"
},
{
"es": "Claro que sí. ¿Quedamos esta tarde?",
"zh": "当然啦。今天下午见吗？",
"en": "Of course. Shall we meet up this afternoon?"
},
{
"es": "Sí, y para compensarte, te invito a un helado.",
"zh": "好，为了补偿你，我请你吃冰淇淋。",
"w": [
[
"Sí, y para compensarte, me invitas a un helado.",
"补偿他的话，应该是你请客：te invito。"
],
[
"Sí, y para que te compenso, te invito a un helado.",
"para que 后面用虚拟式；这里同一个主语，直接用 para + 动词原形。"
]
],
"en": "Yes, and to make it up to you, I'll buy you an ice cream."
}
],
"lv": "B1",
"e": [
[
"Lo siento mucho, de verdad.",
"真的非常对不起。",
"I'm really, truly sorry."
],
[
"Fue sin querer.",
"我不是故意的。",
"I didn't mean to."
],
[
"Ha sido un malentendido.",
"这是个误会。",
"It was a misunderstanding."
],
[
"¿Hacemos las paces?",
"我们和好吧？",
"Shall we make up?"
]
],
"q": [
[
"¿Te has enfadado alguna vez con un amigo? ¿Cómo lo arreglasteis?",
"你和朋友生过气吗？后来怎么和好的？",
"Have you ever been angry with a friend? How did you sort it out?"
],
[
"¿Qué le dirías a un amigo que ha roto tu juego favorito sin querer?",
"如果朋友不小心弄坏了你最爱的游戏，你会对他说什么？",
"What would you say to a friend who broke your favourite game by accident?"
]
],
"note": "好的道歉分三步：Lo siento（道歉）→ 解释原因 → 提出补偿：para compensarte, te invito…。¡Qué va! 是口语里的“才不是呢！”。"
},
{
"id": "restaurante",
"es": "En el restaurante",
"zh": "菜上错了",
"ic": "1F37D",
"who": "El camarero",
"goal": "礼貌地投诉、说明过敏、提要求",
"t": [
{
"es": "Aquí tenéis. La hamburguesa con queso es para ti, ¿verdad?",
"zh": "菜来了。芝士汉堡是你的，对吧？",
"en": "Here you are. The cheeseburger is for you, right?"
},
{
"es": "Perdone, creo que ha habido un error. Yo pedí el pollo.",
"zh": "不好意思，我想可能弄错了。我点的是鸡肉。",
"w": [
[
"Perdone, creo que ha habido un error. Yo pido el pollo mañana.",
"点菜已经发生了，要说 pedí。"
],
[
"¡Oiga, esto está mal! ¡Traiga el pollo ya!",
"语法没错，但太凶了。用 Perdone, creo que… 更有礼貌。"
]
],
"en": "Excuse me, I think there's been a mistake. I ordered the chicken."
},
{
"es": "Uy, lo siento muchísimo. Ahora mismo te lo cambio.",
"zh": "哎呀，非常抱歉。我马上给你换。",
"en": "Oh, I'm terribly sorry. I'll change it for you right away."
},
{
"es": "No se preocupe. ¿Me podría decir si lleva frutos secos?",
"zh": "没关系。您能告诉我里面有没有坚果吗？",
"w": [
[
"No te preocupas. ¿Me podría decir si lleva frutos secos?",
"否定命令要用虚拟式；对服务员用 usted：no se preocupe。"
],
[
"No se preocupe. ¿Me podría decir quién lleva la mesa?",
"你想问的是菜里有什么，不是谁管这桌。"
]
],
"en": "Don't worry. Could you tell me if it has nuts in it?"
},
{
"es": "La salsa lleva almendras. ¿Tienes alergia?",
"zh": "酱汁里有杏仁。你过敏吗？",
"en": "The sauce has almonds. Do you have an allergy?"
},
{
"es": "Sí, tengo alergia. ¿Me lo puede traer sin salsa?",
"zh": "对，我过敏。能给我上不加酱的吗？",
"w": [
[
"Sí, tengo alergia. ¿Me lo puede traer con mucha salsa?",
"酱里有杏仁，这可危险了！"
],
[
"Sí, estoy alergia. ¿Me lo puede traer sin salsa?",
"alergia 是名词，要说 tengo alergia。"
]
],
"en": "Yes, I have an allergy. Could you bring it to me without sauce?"
},
{
"es": "Por supuesto. Se lo digo al cocinero. ¿Algo más?",
"zh": "当然。我去跟厨师说。还需要什么吗？",
"en": "Of course. I'll tell the cook. Anything else?"
},
{
"es": "Nada más, gracias. Bueno, y la cuenta cuando pueda.",
"zh": "没有了，谢谢。哦，方便的时候请买单。",
"w": [
[
"Nada más, gracias. Bueno, y la cuenta cuando puede.",
"说的是等一会儿，cuando 后面用虚拟式：cuando pueda。"
],
[
"Nada más, gracias. Bueno, y el cuento cuando pueda.",
"el cuento 是“故事”，账单是 la cuenta！"
]
],
"en": "Nothing else, thank you. Oh, and the bill when you have a moment."
}
],
"lv": "B1",
"e": [
[
"Perdone, creo que ha habido un error.",
"不好意思，我想可能弄错了。",
"Excuse me, I think there's been a mistake."
],
[
"¿Me podría traer…?",
"您能给我拿……吗？",
"Could you bring me…?"
],
[
"¿Qué lleva este plato?",
"这道菜里有什么？",
"What's in this dish?"
],
[
"La cuenta, cuando pueda.",
"方便的时候请买单。",
"The bill, when you have a moment."
]
],
"q": [
[
"¿Cuál es el mejor plato que has probado en tu vida? Descríbelo.",
"你这辈子吃过最好吃的菜是什么？描述一下。",
"What's the best dish you've ever tried? Describe it."
],
[
"Tu sopa está fría y tiene una mosca. ¿Qué le dices al camarero?",
"你的汤是凉的，里面还有一只苍蝇。你怎么跟服务员说？",
"Your soup is cold and there's a fly in it. What do you say to the waiter?"
]
],
"note": "¿Me podría…? 比 ¿Me puede…? 更客气。“我过敏”除了 tengo alergia，还可以说 soy alérgico（男孩）或 soy alérgica（女孩）。注意 frutos secos 是坚果，不是果干！"
},
{
"id": "devolver",
"es": "Devolver una compra",
"zh": "退换东西",
"ic": "1F45F",
"who": "El dependiente",
"goal": "说明问题、要求退换",
"t": [
{
"es": "Buenas tardes. ¿En qué puedo ayudarte?",
"zh": "下午好。有什么可以帮你的？",
"en": "Good afternoon. How can I help you?"
},
{
"es": "Compré estas zapatillas ayer y me gustaría cambiarlas.",
"zh": "我昨天买了这双运动鞋，想换一下。",
"w": [
[
"Compré estas zapatillas ayer y me gustaría cambiarlos.",
"zapatillas 是阴性复数，代词用 las：cambiarlas。"
],
[
"Compro estas zapatillas ayer y me gustaría cambiarlas.",
"ayer（昨天）要配过去时 compré。"
]
],
"en": "I bought these trainers yesterday and I'd like to exchange them."
},
{
"es": "¿Qué problema tienen las zapatillas?",
"zh": "有什么问题吗？",
"en": "What's wrong with the trainers?"
},
{
"es": "Me quedan pequeñas y, además, una está rota.",
"zh": "我穿着小了，而且有一只是坏的。",
"w": [
[
"Me quedo pequeñas y, además, una está rota.",
"“鞋我穿着……”主语是鞋：me quedan。"
],
[
"Me quedan pequeñas y, sin embargo, una está rota.",
"两个问题是叠加的，用 además（而且），不是 sin embargo（然而）。"
]
],
"en": "They're too small for me and, what's more, one is damaged."
},
{
"es": "Vaya, es verdad. ¿Has traído el tique?",
"zh": "哎呀，确实。你带小票了吗？",
"en": "Oh dear, you're right. Have you brought the receipt?"
},
{
"es": "Sí, aquí lo tiene. ¿Le quedan en un número más?",
"zh": "带了，给您。还有大一号的吗？",
"w": [
[
"Sí, aquí la tiene. ¿Le quedan en un número más?",
"tique 是阳性：aquí lo tiene。"
],
[
"Sí, lo perdí ayer. ¿Le quedan en un número más?",
"说了“带了”又说“弄丢了”，自相矛盾。"
]
],
"en": "Yes, here it is. Do you have any left in the next size up?"
},
{
"es": "Déjame mirar… No, lo siento, están agotadas.",
"zh": "我看看……没有了，抱歉，卖完了。",
"en": "Let me look… No, I'm sorry, they're sold out."
},
{
"es": "Entonces, preferiría que me devolviera el dinero.",
"zh": "那样的话，我希望您能把钱退给我。",
"w": [
[
"Entonces, preferiría que me devuelve el dinero.",
"preferiría que 后面用虚拟式过去时：devolviera。"
],
[
"Entonces, preferiría devolverle el dinero.",
"这成了你把钱还给他！"
]
],
"en": "In that case, I'd prefer you to give me my money back."
}
],
"lv": "B1",
"e": [
[
"Me gustaría cambiar…",
"我想换一下……",
"I'd like to exchange…"
],
[
"Me queda grande.",
"我穿着大了。",
"It's too big for me."
],
[
"¿Ha traído el tique?",
"您带小票了吗？",
"Have you brought the receipt?"
],
[
"Preferiría que me devolviera el dinero.",
"我希望您能退钱给我。",
"I'd prefer you to give me my money back."
]
],
"q": [
[
"¿Alguna vez has comprado algo que no funcionaba? ¿Qué hiciste?",
"你买过坏的东西吗？当时怎么办的？",
"Have you ever bought something that didn't work? What did you do?"
],
[
"¿Prefieres comprar en una tienda o por internet? ¿Por qué?",
"你更喜欢在商店买还是网上买？为什么？",
"Do you prefer buying in a shop or online? Why?"
]
],
"note": "preferiría que me devolviera… 是很地道、很客气的说法，会用它，店员一定刮目相看。先背下整句，以后再学规则也不迟。"
},
{
"id": "medico",
"es": "En el médico",
"zh": "讲讲怎么受伤的",
"ic": "1FA79",
"who": "El médico",
"goal": "描述事故和症状、听懂建议",
"t": [
{
"es": "A ver, cuéntame. ¿Cómo te has hecho daño?",
"zh": "来，说说看。你是怎么受伤的？",
"en": "Let's see, tell me. How did you hurt yourself?"
},
{
"es": "Estaba jugando al bádminton y me caí.",
"zh": "我正在打羽毛球，然后摔倒了。",
"w": [
[
"Estuve jugando al bádminton y me caía.",
"背景用 estaba jugando，突然发生的事用 me caí，正好反了。"
],
[
"Estoy jugando al bádminton y me caigo.",
"已经发生的事故要用过去时。"
]
],
"en": "I was playing badminton and I fell over."
},
{
"es": "¿Te duele cuando apoyas el pie?",
"zh": "脚着地的时候疼吗？",
"en": "Does it hurt when you put weight on your foot?"
},
{
"es": "Sí, sobre todo aquí. Se me ha hinchado el tobillo.",
"zh": "疼，特别是这里。我脚踝肿了。",
"w": [
[
"Sí, sobre todo aquí. Me he hinchado el tobillo.",
"身体自己肿起来，要说 se me ha hinchado。"
],
[
"Sí, sobre todo aquí. Se me ha hinchado la cama.",
"cama 是床，脚踝是 tobillo！"
]
],
"en": "Yes, especially here. My ankle has swollen up."
},
{
"es": "No parece roto, pero es mejor que descanses unos días.",
"zh": "看起来没有骨折，不过最好休息几天。",
"en": "It doesn't look broken, but you'd better rest for a few days."
},
{
"es": "¿Cuánto tiempo tengo que estar sin hacer deporte?",
"zh": "我要多久不能运动？",
"w": [
[
"¿Cuánto tiempo hace que haces deporte?",
"这是在问医生运动多久了。"
],
[
"¿Cuánto tiempo tengo que estar sin hago deporte?",
"sin 后面用动词原形：sin hacer。"
]
],
"en": "How long do I have to go without doing sport?"
},
{
"es": "Una semana. Y ponte hielo tres veces al día.",
"zh": "一个星期。还要每天冰敷三次。",
"en": "A week. And put ice on it three times a day."
},
{
"es": "De acuerdo. ¿Y si me sigue doliendo?",
"zh": "好的。那要是还一直疼呢？",
"w": [
[
"De acuerdo. ¿Y si me sigue doler?",
"seguir + -ndo：me sigue doliendo。"
],
[
"De acuerdo. ¿Y si me siguió doliendo?",
"说的是以后的可能，si 后面用现在时。"
]
],
"en": "All right. And what if it keeps hurting?"
}
],
"lv": "B1",
"e": [
[
"Me duele cuando…",
"我……的时候疼。",
"It hurts when…"
],
[
"Me he torcido el tobillo.",
"我扭到脚踝了。",
"I've twisted my ankle."
],
[
"Me encuentro mal.",
"我不舒服。",
"I don't feel well."
],
[
"¿Y si me sigue doliendo?",
"要是还一直疼呢？",
"And what if it keeps hurting?"
]
],
"q": [
[
"¿Te has hecho daño alguna vez? Explica cómo pasó.",
"你受过伤吗？讲讲是怎么发生的。",
"Have you ever hurt yourself? Explain how it happened."
],
[
"¿Qué consejos le darías a alguien que está resfriado?",
"你会给感冒的人什么建议？",
"What advice would you give to someone who has a cold?"
]
],
"note": "讲事故的黄金句型：Estaba + -ndo（当时正在……） y + 简单过去时（突然……）：Estaba corriendo y me caí. 这个 App 的对话只用来练语言，真的不舒服要告诉大人。"
},
{
"id": "tren",
"es": "La estación",
"zh": "错过火车",
"ic": "1F686",
"who": "El empleado",
"goal": "说明情况、问解决办法",
"t": [
{
"es": "Hola. ¿Necesitas ayuda?",
"zh": "你好。需要帮忙吗？",
"en": "Hello. Do you need help?"
},
{
"es": "Sí, acabo de perder el tren a Toledo. ¿Qué puedo hacer?",
"zh": "是的，我刚刚错过了去托莱多的火车。我该怎么办？",
"w": [
[
"Sí, acabo de perdido el tren a Toledo. ¿Qué puedo hacer?",
"acabar de 后面用动词原形：acabo de perder。"
],
[
"Sí, acabo con el tren a Toledo. ¿Qué puedo hacer?",
"acabar con 是“消灭、干掉”，你把火车怎么了？"
]
],
"en": "Yes, I've just missed the train to Toledo. What can I do?"
},
{
"es": "Tranquilidad. El siguiente sale dentro de una hora.",
"zh": "别着急。下一班一小时后发车。",
"en": "Don't worry. The next one leaves in an hour."
},
{
"es": "¿Me sirve este billete o tengo que comprar otro?",
"zh": "这张票还能用吗，还是得再买一张？",
"w": [
[
"¿Me sirvo este billete o tengo que comprar otro?",
"“对我有用”主语是票：me sirve。"
],
[
"¿Me sirve este billete o tengo comprar otro?",
"“必须”是 tener que + 原形，少了 que。"
]
],
"en": "Is this ticket still valid or do I have to buy another one?"
},
{
"es": "Tienes que cambiarlo en la taquilla. ¿Viajas solo?",
"zh": "你得去售票窗口改签。你一个人出行吗？",
"en": "You have to change it at the ticket office. Are you travelling alone?"
},
{
"es": "No, voy con mi madre, que ha ido a preguntar al andén.",
"zh": "不，我和妈妈一起，她去站台问了。",
"w": [
[
"No, voy con mi madre, quien va a preguntar ayer.",
"ayer 是昨天，不能和 va a 一起用。"
],
[
"No, voy a mi madre, que ha ido a preguntar al andén.",
"“和……一起”是 con，不是 a。"
]
],
"en": "No, I'm with my mother, who has gone to ask on the platform."
},
{
"es": "Muy bien. El tren sale de la vía cuatro. ¡No lleguéis tarde!",
"zh": "很好。火车从四号站台出发。别迟到。",
"en": "Very good. The train leaves from track four. Don't be late!"
},
{
"es": "Perfecto. ¿Podría avisarnos si hay algún cambio?",
"zh": "太好了。如果有变动，您能通知我们吗？",
"w": [
[
"Perfecto. ¿Podría avisarnos si habrá algún cambio?",
"表示条件的 si（如果）后面不用将来时：si hay。"
],
[
"Perfecto. ¿Podría avisaros si hay algún cambio?",
"通知“我们”是 avisarnos，avisaros 是通知“你们”。"
]
],
"en": "Perfect. Could you let us know if anything changes?"
}
],
"lv": "B1",
"e": [
[
"Acabo de perder el tren.",
"我刚刚错过了火车。",
"I've just missed the train."
],
[
"¿De qué vía sale?",
"从几号站台出发？",
"Which track does it leave from?"
],
[
"¿Cuánto falta para…?",
"离……还有多久？",
"How long is it until…?"
],
[
"El tren lleva retraso.",
"火车晚点了。",
"The train is running late."
]
],
"q": [
[
"Cuenta un viaje en el que tuviste un problema.",
"讲一次遇到麻烦的旅行。",
"Tell me about a trip where you had a problem."
],
[
"Si pudieras viajar a cualquier lugar, ¿a dónde irías y por qué?",
"如果可以去任何地方，你会去哪里？为什么？",
"If you could travel anywhere, where would you go and why?"
]
],
"note": "acabar de + 动词原形 = 刚刚做了……，超级实用：Acabo de llegar（我刚到）。dentro de una hora 是“一小时以后”。"
},
{
"id": "planes",
"es": "Cambio de planes",
"zh": "改约时间",
"ic": "1F4F1",
"who": "Pablo",
"goal": "拒绝、说理由、另约时间",
"t": [
{
"es": "¡Hola! Al final, ¿vienes al cine esta tarde?",
"zh": "嗨！你今天下午到底来不来看电影？",
"en": "Hi! So, are you coming to the cinema this afternoon?"
},
{
"es": "¡Ay, me encantaría, pero no puedo! Tengo que cuidar a mi hermana.",
"zh": "哎呀，我很想去，可是不行！我得照顾妹妹。",
"w": [
[
"¡Ay, me encanta, pero no puedo! Tengo que cuidar a mi hermana.",
"“很想去但不行”用条件式：me encantaría。"
],
[
"No quiero. Adiós.",
"太冷淡了，朋友会难过。先表示很想去，再说理由。"
]
],
"en": "Oh, I'd love to, but I can't! I have to look after my sister."
},
{
"es": "¡Qué pena! ¿Y no puede quedarse con tu padre?",
"zh": "真可惜！她不能和你爸爸待着吗？",
"en": "What a pity! Can't she stay with your father?"
},
{
"es": "Es que hoy trabaja hasta tarde.",
"zh": "是这样，他今天要工作到很晚。",
"w": [
[
"Es que hoy trabaje hasta tarde.",
"es que 说原因，用普通式：trabaja。"
],
[
"Es que hoy trabaja desde tarde.",
"“到很晚”是 hasta tarde。"
]
],
"en": "The thing is, he's working late today."
},
{
"es": "Bueno, entonces podemos dejarlo para otro día.",
"zh": "好吧，那我们可以改天。",
"en": "Well, then we can leave it for another day."
},
{
"es": "¿Qué te parece si vamos el sábado por la mañana?",
"zh": "我们星期六上午去怎么样？",
"w": [
[
"¿Qué te pareces si vamos el sábado por la mañana?",
"固定说法是 ¿qué te parece…?"
],
[
"¿Qué te pareció si vamos el sábado por la mañana?",
"提建议用现在时：¿qué te parece si…?"
]
],
"en": "How about we go on Saturday morning?"
},
{
"es": "El sábado tengo partido, pero por la tarde estoy libre.",
"zh": "星期六我有比赛，不过下午有空。",
"en": "On Saturday I have a match, but I'm free in the afternoon."
},
{
"es": "Perfecto, pues quedamos a las cinco en la puerta del cine.",
"zh": "太好了，那我们五点在电影院门口见。",
"w": [
[
"Perfecto, pues quedamos a las once de la mañana.",
"他上午有比赛，下午才有空。"
],
[
"Perfecto, pues nos quedamos a las cinco en casa del cine.",
"quedar 是约见面，quedarse 是待在某处。"
]
],
"en": "Perfect, then let's meet at five at the cinema entrance."
}
],
"lv": "B1",
"e": [
[
"Me encantaría, pero…",
"我很想，可是……",
"I'd love to, but…"
],
[
"Es que…",
"是这样，因为……",
"The thing is…"
],
[
"¿Qué te parece si…?",
"……你觉得怎么样？",
"How about if…?"
],
[
"¿Lo dejamos para otro día?",
"我们改天吧？",
"Shall we leave it for another day?"
]
],
"q": [
[
"Un amigo te invita a su casa, pero no puedes ir. ¿Qué le dices?",
"朋友请你去他家，但你去不了。你怎么说？",
"A friend invites you over, but you can't go. What do you say?"
],
[
"¿Cuál sería tu plan perfecto para un sábado?",
"你心目中完美的星期六是什么样的？",
"What would your perfect Saturday plan be?"
]
],
"note": "西班牙人拒绝时很少只说 no。常见的三步：Me encantaría, pero…（很想）→ Es que…（原因）→ ¿Qué te parece si…?（新建议）。"
},
{
"id": "libros",
"es": "Recomendar un libro",
"zh": "推荐一本书",
"ic": "1F409",
"who": "El bibliotecario",
"goal": "讲故事梗概、说看法、推荐",
"t": [
{
"es": "Veo que te gusta leer. ¿Qué libro estás leyendo ahora?",
"zh": "看来你喜欢读书。你现在在读什么？",
"en": "I see you like reading. What book are you reading now?"
},
{
"es": "Uno de fantasía que trata de unos dragones que van a la guerra.",
"zh": "一本奇幻小说，讲的是一群要去打仗的龙。",
"w": [
[
"Uno de fantasía que se trata unos dragones que van a la guerra.",
"“讲的是……”用 trata de，少了 de。"
],
[
"Uno de fantasía que intenta de unos dragones que van a la guerra.",
"intentar 是“尝试”，“讲的是”用 tratar de。"
]
],
"en": "A fantasy one about some dragons who go to war."
},
{
"es": "¡Qué interesante! ¿Y qué es lo que más te gusta?",
"zh": "真有意思！你最喜欢的是什么？",
"en": "How interesting! And what do you like most?"
},
{
"es": "Que los personajes no son ni buenos ni malos del todo.",
"zh": "我喜欢里面的人物，不是完全的好，也不是完全的坏。",
"w": [
[
"Que los personajes son ni buenos ni malos del todo.",
"ni… ni… 放在动词后面时，动词前要有 no。"
],
[
"Lo que más me gusta es que no me gusta nada.",
"说了“最喜欢”，又说什么都不喜欢，矛盾了。"
]
],
"en": "That the characters aren't completely good or completely bad."
},
{
"es": "¿Se lo recomendarías a alguien de tu edad?",
"zh": "你会推荐给同龄人吗？",
"en": "Would you recommend it to someone your age?"
},
{
"es": "Sin duda, aunque es un poco largo, engancha muchísimo.",
"zh": "当然，虽然有点长，但特别吸引人。",
"w": [
[
"Sin duda, porque es un poco largo, engancha muchísimo.",
"长是缺点，要用“虽然” aunque，不是“因为” porque。"
],
[
"Sin duda, se los recomendé mañana.",
"mañana（明天）不能配过去时。"
]
],
"en": "Definitely. Although it's a bit long, it really hooks you."
},
{
"es": "Me has convencido. ¿Tú buscas algo más para leer?",
"zh": "你说服我了。你还想找别的书看吗？",
"en": "You've convinced me. Are you looking for anything else to read?"
},
{
"es": "Sí, busco un libro que tenga misterio y que no dé mucho miedo.",
"zh": "对，我想找一本有悬疑、又不太吓人的书。",
"w": [
[
"Sí, busco un libro que tiene misterio y que no da mucho miedo.",
"还不知道有没有这样一本书，用虚拟式：que tenga, que no dé。"
],
[
"Sí, busco un libro que tenga misterio y que no tenga páginas.",
"没有书页的书可不好找！"
]
],
"en": "Yes, I'm looking for a book that has some mystery and isn't too scary."
}
],
"lv": "B1",
"e": [
[
"Trata de…",
"（故事）讲的是……",
"It's about…"
],
[
"Lo que más me gusta es…",
"我最喜欢的是……",
"What I like most is…"
],
[
"Te lo recomiendo porque…",
"我推荐给你，因为……",
"I recommend it to you because…"
],
[
"Me enganchó desde el principio.",
"它从一开始就吸引了我。",
"It hooked me from the start."
]
],
"q": [
[
"Recomiéndame un libro, una serie o un videojuego. ¿De qué trata?",
"给我推荐一本书、一部剧或一个游戏。讲的是什么？",
"Recommend me a book, a series or a video game. What is it about?"
],
[
"¿Qué personaje te gustaría ser y por qué?",
"你想成为哪个角色？为什么？",
"Which character would you like to be, and why?"
]
],
"note": "busco un libro que tenga… 用虚拟式，因为你还不知道那本书是否存在。如果你要找的是一本确定的书，就用普通式：busco el libro que tiene un dragón en la portada."
},
{
"id": "perdido",
"es": "Objetos perdidos",
"zh": "东西丢了",
"ic": "1F392",
"who": "El conserje",
"goal": "描述物品、回忆经过、做推测",
"t": [
{
"es": "Buenas. ¿Qué has perdido?",
"zh": "你好。你丢了什么？",
"en": "Hello. What have you lost?"
},
{
"es": "Una mochila gris con un llavero en forma de tortuga.",
"zh": "一个灰色书包，上面有个乌龟形状的钥匙扣。",
"w": [
[
"Una mochila gris que está perdiendo una tortuga.",
"这成了“书包正在弄丢一只乌龟”。"
],
[
"Un mochila gris con una llavero en forma de tortuga.",
"mochila 是阴性，llavero 是阳性：una mochila, un llavero。"
]
],
"en": "A grey backpack with a turtle-shaped keyring."
},
{
"es": "¿Recuerdas dónde la viste por última vez?",
"zh": "你记得最后一次看到它是在哪儿吗？",
"en": "Do you remember where you last saw it?"
},
{
"es": "La dejé en un banco mientras hablaba con mis amigos.",
"zh": "我和朋友聊天的时候，把它放在长椅上了。",
"w": [
[
"La dejaba en un banco mientras hablé con mis amigos.",
"正好反了：一下子的动作用 dejé，持续的背景用 hablaba。"
],
[
"Lo dejé en un banco mientras hablaba con mis amigos.",
"mochila 是阴性，代词用 la。"
]
],
"en": "I left it on a bench while I was talking to my friends."
},
{
"es": "¿Y llevaba algo importante dentro?",
"zh": "里面有什么重要的东西吗？",
"en": "And was there anything important inside?"
},
{
"es": "Sí, mi estuche, las llaves de casa y un cuaderno de clase.",
"zh": "有，笔袋、家里的钥匙，还有一本课堂笔记。",
"w": [
[
"Sí, lleva puesta una chaqueta azul.",
"llevar puesto 是“穿着”，他问的是包里装着什么。"
],
[
"No, nada. Solo las llaves de casa.",
"钥匙可是很重要的，说“没什么”会让人误会。"
]
],
"en": "Yes, my pencil case, my house keys and a class notebook."
},
{
"es": "Espera… ¿Puede que sea esta de aquí?",
"zh": "等等……会不会是这儿的这一个？",
"en": "Wait… Could it be this one here?"
},
{
"es": "¡Sí, es la mía! ¡Menos mal! Muchísimas gracias.",
"zh": "对，是我的！太好了，松了一口气！非常感谢。",
"w": [
[
"¡Sí, es el mío! ¡Menos mal! Muchísimas gracias.",
"mochila 是阴性：la mía。"
],
[
"¡Sí, es la mía! ¡Qué lástima! Muchísimas gracias.",
"qué lástima 是“真可惜”，找到了应该说 ¡menos mal!"
]
],
"en": "Yes, it's mine! What a relief! Thank you so much."
}
],
"lv": "B1",
"e": [
[
"¡Menos mal!",
"还好、松了一口气！",
"What a relief! / Thank goodness!"
],
[
"La última vez que lo vi…",
"我最后一次看到它……",
"The last time I saw it…"
],
[
"Puede que esté en…",
"它可能在……",
"It might be in…"
],
[
"Es de color… y tiene…",
"它是……色的，有……",
"It's (colour)… and it has…"
]
],
"q": [
[
"Describe tu mochila para que yo pueda encontrarla.",
"描述一下你的书包，让我能找到它。",
"Describe your backpack so that I can find it."
],
[
"¿Qué objeto te daría más pena perder? ¿Por qué?",
"丢了哪样东西你会最难过？为什么？",
"What object would you be saddest to lose? Why?"
]
],
"note": "puede que（可能）后面永远用虚拟式：puede que sea, puede que esté。mientras + hablaba 说的是“在……的过程中”。"
},
{
"id": "mascota",
"es": "Pedir un favor",
"zh": "请邻居帮忙",
"ic": "1F422",
"who": "Un vecino",
"goal": "请人帮忙、给出指示、道谢",
"t": [
{
"es": "¡Hombre, Alex! ¿Qué querías?",
"zh": "哟，Alex！有什么事吗？",
"en": "Well, hello, Alex! What can I do for you?"
},
{
"es": "Quería pedirle un favor. Nos vamos de viaje una semana.",
"zh": "我想请您帮个忙。我们要出门旅行一个星期。",
"w": [
[
"Quería preguntarle un favor. Nos vamos de viaje una semana.",
"请人帮忙是 pedir un favor；preguntar 只用来“提问”。"
],
[
"Quiero que me hace un favor. Nos vamos de viaje una semana.",
"querer que 后面用虚拟式：que me haga。"
]
],
"en": "I wanted to ask you a favour. We're going away for a week."
},
{
"es": "Dime, dime. ¿Qué necesitas?",
"zh": "说吧，需要什么？",
"en": "Go on, tell me. What do you need?"
},
{
"es": "¿Le importaría dar de comer a mis tortugas?",
"zh": "您介意帮我喂一下乌龟吗？",
"w": [
[
"¿Le importaría comer a mis tortugas?",
"天哪，这是请他把乌龟吃掉！喂食是 dar de comer。"
],
[
"¿Le importaría que da de comer a mis tortugas?",
"同一个人做，直接用动词原形：¿le importaría dar…?"
]
],
"en": "Would you mind feeding my turtles?"
},
{
"es": "¡Claro que no! ¿Qué tengo que hacer exactamente?",
"zh": "当然不介意！我具体要做什么呢？",
"en": "Of course not! What do I have to do exactly?"
},
{
"es": "Basta con que les dé un poco de comida cada mañana.",
"zh": "每天早上给它们一点吃的就行。",
"w": [
[
"Basta con que les da un poco de comida cada mañana.",
"basta con que 后面用虚拟式：les dé。"
],
[
"Basta con que la dé un poco de comida cada mañana.",
"“给它们”是复数间接宾语：les。"
]
],
"en": "You just need to give them a little food every morning."
},
{
"es": "Eso está hecho. ¿Y si se escapan?",
"zh": "包在我身上。那要是它们跑了呢？",
"en": "Consider it done. And what if they escape?"
},
{
"es": "No creo que se escapen, ¡son lentísimas! Muchas gracias por todo.",
"zh": "我觉得不会，它们慢极了！谢谢您帮忙。",
"w": [
[
"No creo que se escapan, ¡son lentísimas! Muchas gracias por todo.",
"no creo que 后面用虚拟式：se escapen。"
],
[
"No creo que se escapen, ¡son rapidísimas! Muchas gracias por todo.",
"跑得快，不就更容易逃走了吗？"
]
],
"en": "I don't think they'll escape, they're so slow! Thank you for everything."
}
],
"lv": "B1",
"e": [
[
"Quería pedirle un favor.",
"我想请您帮个忙。",
"I wanted to ask you a favour."
],
[
"¿Le importaría…?",
"您介意……吗？",
"Would you mind…?"
],
[
"Basta con que…",
"只要……就行。",
"It's enough to… / You just need to…"
],
[
"Muchas gracias por todo.",
"谢谢您做的一切。",
"Thank you for everything."
]
],
"q": [
[
"Explícame cómo se cuida a tu animal favorito.",
"给我讲讲怎么照顾你最喜欢的动物。",
"Explain to me how to look after your favourite animal."
],
[
"¿Crees que los animales deberían vivir en casa? ¿Por qué?",
"你觉得动物应该养在家里吗？为什么？",
"Do you think animals should live in our homes? Why?"
]
],
"note": "¿Le importaría…? 字面是“您会介意吗？”，所以对方答应时说的是 No, claro que no（不介意）。对长辈邻居用 usted：le；对朋友说 ¿Te importaría…?"
},
{
"id": "menu",
"es": "El menú del día",
"zh": "餐厅点餐",
"ic": "1F958",
"who": "El camarero",
"goal": "问菜、点头盘主菜、提小要求",
"t": [
{
"es": "Buenas tardes. ¿Ya sabéis qué vais a tomar?",
"zh": "下午好。你们想好吃什么了吗？",
"en": "Good afternoon. Do you know what you're going to have?"
},
{
"es": "Casi. ¿Qué lleva la ensalada de la casa?",
"zh": "差不多了。招牌沙拉里有什么？",
"w": [
[
"Casi. ¿Qué lleva puesto la ensalada de la casa?",
"llevar puesto 是“穿着”，沙拉可不穿衣服！"
],
[
"Casi. ¿Quién lleva la ensalada de la casa?",
"这是问“谁端沙拉”，问里面有什么用 qué lleva。"
]
],
"en": "Almost. What's in the house salad?"
},
{
"es": "Lechuga, tomate, atún y huevo. ¿La quieres de primero?",
"zh": "生菜、番茄、金枪鱼和鸡蛋。头盘要这个吗？",
"en": "Lettuce, tomato, tuna and egg. Would you like it as a starter?"
},
{
"es": "No, de primero prefiero las lentejas, y de segundo, la merluza.",
"zh": "不，头盘我想要炖小扁豆，主菜要鳕鱼。",
"w": [
[
"No, de primero prefiero a las lentejas, y de segundo, la merluza.",
"只有人（和宠物）做宾语时才加 a。"
],
[
"No, de primero prefiero las lentejas que la merluza.",
"头盘和主菜要分开点：de primero…, de segundo…"
]
],
"en": "No, for my starter I'd rather have the lentils, and for my main course, the hake."
},
{
"es": "Estupendo. ¿La merluza, con patatas o con verduras?",
"zh": "好极了。鳕鱼配土豆还是蔬菜？",
"en": "Great. The hake, with potatoes or with vegetables?"
},
{
"es": "Con patatas, pero ¿me las podría poner aparte?",
"zh": "配土豆，不过能帮我分开放吗？",
"w": [
[
"Con patatas, pero ¿me la podría poner aparte?",
"patatas 是复数，代词用 las。"
],
[
"Con patatas, pero ¿me las podría poner en parte?",
"en parte 是“部分地”，“分开放”是 aparte。"
]
],
"en": "With potatoes, but could you put them on the side for me?"
},
{
"es": "Claro. ¿Y para beber?",
"zh": "当然。喝点什么？",
"en": "Of course. And to drink?"
},
{
"es": "Agua del tiempo, por favor. Y de postre, ¿qué hay?",
"zh": "常温水，谢谢。甜点有什么？",
"w": [
[
"Agua de la hora, por favor. Y de postre, ¿qué hay?",
"常温水的固定说法是 agua del tiempo。"
],
[
"Agua del tiempo, por favor. Y de postre, ¿qué están?",
"问“有什么”用 hay。"
]
],
"en": "Room-temperature water, please. And what is there for dessert?"
}
],
"lv": "B1",
"e": [
[
"¿Qué nos recomienda?",
"您给我们推荐什么？",
"What do you recommend?"
],
[
"De primero…, y de segundo…",
"头盘要……，主菜要……",
"For my starter…, and for my main course…"
],
[
"¿Me lo podría poner aparte?",
"能帮我分开放吗？",
"Could you put it on the side for me?"
],
[
"¿Qué hay de postre?",
"甜点有什么？",
"What is there for dessert?"
]
],
"q": [
[
"Estás en tu restaurante favorito. Pide primero, segundo, bebida y postre.",
"你在最喜欢的餐厅。点一份头盘、主菜、饮料和甜点。",
"You're in your favourite restaurant. Order a starter, a main course, a drink and a dessert."
],
[
"Explícale a un amigo español cómo es un plato típico de tu familia.",
"给西班牙朋友讲讲你们家的一道拿手菜。",
"Explain to a Spanish friend what a typical dish in your family is like."
]
],
"note": "menú del día 是西班牙餐厅中午的套餐：头盘、主菜、饮料、面包，加甜点或咖啡。点菜时说 de primero…, de segundo…，服务员一听就明白。"
},
{
"id": "churros",
"es": "Chocolate con churros",
"zh": "替大家点单",
"ic": "2615",
"who": "El camarero",
"goal": "替几个人点单、分着吃、付钱",
"t": [
{
"es": "¡Hola, chicos! ¿Qué os pongo?",
"zh": "孩子们好！要点什么？",
"en": "Hi, guys! What can I get you?"
},
{
"es": "Dos chocolates con churros y un zumo de naranja, por favor.",
"zh": "两份热巧克力配油条，还有一杯橙汁，谢谢。",
"w": [
[
"Nos ponemos dos chocolates con churros y un zumo de naranja.",
"nos ponemos 是“我们穿上”。直接说要什么，或者说 ¿nos pone…?"
],
[
"Dos chocolates con churros y un sumo de naranja, por favor.",
"sumo 是相扑，果汁是 zumo，z 要咬舌头。"
]
],
"en": "Two hot chocolates with churros and an orange juice, please."
},
{
"es": "¿Una ración de churros para cada uno?",
"zh": "油条每人一份吗？",
"en": "One portion of churros each?"
},
{
"es": "No, con una ración para los tres nos sobra.",
"zh": "不用，我们三个人一份就够了，还有多。",
"w": [
[
"No, con una ración para los tres nos falta.",
"nos falta 是“不够”，那就该多点一份了。"
],
[
"No, con una ración para los tres sobramos.",
"这是说“我们几个是多余的”。"
]
],
"en": "No, one portion for the three of us is more than enough."
},
{
"es": "Muy bien. ¿Os quedáis en la barra o en la terraza?",
"zh": "好的。你们坐吧台还是露天座？",
"en": "Very good. Are you staying at the bar or on the terrace?"
},
{
"es": "En la terraza, si queda alguna mesa libre.",
"zh": "露天座，如果还有空桌子的话。",
"w": [
[
"En la terraza, si queda ninguna mesa libre.",
"肯定句用 alguna，ninguna 要和 no 一起用。"
],
[
"En la terraza, si quedará alguna mesa libre.",
"表示条件的 si 后面不用将来时。"
]
],
"en": "On the terrace, if there's a free table left."
},
{
"es": "Queda una al fondo. Ahora os lo llevo.",
"zh": "最里面还有一张。我马上给你们送过去。",
"en": "There's one left at the back. I'll bring it over to you now."
},
{
"es": "Gracias. ¿Pagamos ya o cuando terminemos?",
"zh": "谢谢。我们现在付钱，还是吃完再付？",
"w": [
[
"Gracias. ¿Pagamos ya o cuando terminamos?",
"还没发生的“等……时”，cuando + 虚拟式：terminemos。"
],
[
"Gracias. ¿Paga usted ya o cuando terminemos?",
"怎么变成让服务员付钱了？"
]
],
"en": "Thanks. Do we pay now or when we finish?"
}
],
"lv": "B1",
"e": [
[
"¿Nos pone…, por favor?",
"请给我们来……",
"Could we have…, please?"
],
[
"Es para compartir.",
"这个是大家分着吃的。",
"It's to share."
],
[
"¿Cuánto le debo?",
"我该付您多少钱？",
"How much do I owe you?"
],
[
"Con esto nos sobra.",
"这些就够了，还有多。",
"This is more than enough for us."
]
],
"q": [
[
"¿Qué desayunas los fines de semana? Compáralo con un desayuno español.",
"周末你早餐吃什么？和西班牙的早餐比一比。",
"What do you have for breakfast at weekends? Compare it with a Spanish breakfast."
],
[
"Si abrieras una cafetería, ¿cómo sería y qué venderías?",
"如果你开一家咖啡馆，它会是什么样？卖什么？",
"If you opened a café, what would it be like and what would you sell?"
]
],
"note": "热巧克力配油条在马德里不只是早餐，很多人下午或过节时也会去吃。西班牙的热巧克力很浓，是用来蘸的。"
},
{
"id": "llamada",
"es": "La videollamada",
"zh": "和老朋友视频",
"ic": "1F4BB",
"who": "Pablo",
"goal": "叙旧、聊回忆、约见面",
"t": [
{
"es": "¡Qué ilusión verte! ¡Cuánto has cambiado!",
"zh": "见到你太开心了！你变化好大！",
"en": "It's so great to see you! You've changed so much!"
},
{
"es": "¡Tú también! Te echaba mucho de menos.",
"zh": "你也是！我好想你。",
"w": [
[
"¡Tú también! Te echaba mucho menos.",
"少了 de：echar de menos 才是“想念”。"
],
[
"¡Tú también! Me echabas mucho de menos.",
"这是说“你很想我”，主语反了。"
]
],
"en": "So have you! I really missed you."
},
{
"es": "Y yo a ti. ¿Te acuerdas de cuando jugábamos en el patio?",
"zh": "我也想你。还记得我们在操场上玩的时候吗？",
"en": "And I missed you. Do you remember when we used to play in the playground?"
},
{
"es": "¡Cómo no! Siempre nos escondíamos detrás de la fuente.",
"zh": "怎么会不记得！我们总是躲在喷泉后面。",
"w": [
[
"¡Cómo no! Siempre nos escondimos detrás de la fuente.",
"以前经常做的事用 escondíamos。"
],
[
"¡Cómo no! No me acuerdo de nada.",
"cómo no 是“当然啦”，后面不能说不记得。"
]
],
"en": "Of course! We always used to hide behind the fountain."
},
{
"es": "¡Es verdad! ¿Y se te ha olvidado el español?",
"zh": "真的！那你西班牙语忘了吗？",
"en": "That's right! And have you forgotten your Spanish?"
},
{
"es": "Un poco, pero en cuanto hablo contigo, me vuelve enseguida.",
"zh": "忘了一点，不过一和你说话，马上就回来了。",
"w": [
[
"Un poco, pero en cuanto hablo contigo, me devuelve enseguida.",
"devolver 是“归还”，“回来”是 volver。"
],
[
"Un poco, pero cuanto hablo contigo, me vuelve enseguida.",
"“一……就……”是 en cuanto，少了 en。"
]
],
"en": "A little, but as soon as I talk to you, it comes right back."
},
{
"es": "¡Pero si hablas genial! ¿Cuándo vienes a Madrid?",
"zh": "你明明说得很棒！你什么时候来马德里？",
"en": "But you speak brilliantly! When are you coming to Madrid?"
},
{
"es": "Ojalá pueda ir este verano. Te aviso en cuanto lo sepa.",
"zh": "希望今年夏天能去。我一知道就告诉你。",
"w": [
[
"Ojalá puedo ir este verano. Te aviso en cuanto lo sepa.",
"ojalá 后面一定用虚拟式：pueda。"
],
[
"Ojalá pueda ir este verano. Te aviso en cuanto lo sé.",
"还不知道的将来，en cuanto + 虚拟式：lo sepa。"
]
],
"en": "I hope I can go this summer. I'll tell you as soon as I know."
}
],
"lv": "B1",
"e": [
[
"Te echo de menos.",
"我想你。",
"I miss you."
],
[
"¿Te acuerdas de cuando…?",
"你还记得……的时候吗？",
"Do you remember when…?"
],
[
"¡Cuánto has cambiado!",
"你变化好大！",
"You've changed so much!"
],
[
"Ojalá pueda ir.",
"希望我能去。",
"I hope I can go."
]
],
"q": [
[
"¿A qué amigo echas de menos? ¿Qué hacíais juntos?",
"你想念哪个朋友？你们以前一起做什么？",
"Which friend do you miss? What did you use to do together?"
],
[
"¿Qué recuerdas de cuando eras más pequeño? Cuéntame un día especial.",
"小时候的事你记得什么？讲讲特别的一天。",
"What do you remember from when you were younger? Tell me about a special day."
]
],
"note": "讲童年回忆几乎全用 -aba 和 -ía：jugábamos, nos escondíamos, vivía。只有讲“某一天发生的一件事”时，才换成 fui, vi, pasó。"
},
{
"id": "retiro",
"es": "Una tarde en el Retiro",
"zh": "公园里玩什么",
"ic": "1F6F6",
"who": "Pablo",
"goal": "提议、改主意、约时间",
"t": [
{
"es": "¿Qué hacemos? ¿Alquilamos una barca o jugamos al escondite?",
"zh": "我们玩什么？租条小船，还是玩捉迷藏？",
"en": "What shall we do? Shall we hire a boat or play hide-and-seek?"
},
{
"es": "Yo prefiero la barca. Nunca me he montado en una.",
"zh": "我更想划船。我从来没坐过。",
"w": [
[
"Yo prefiero la barca. Nunca he me montado en una.",
"代词放在 he 前面：me he montado。"
],
[
"Yo prefiero la barca. Siempre me he montado en ninguna.",
"siempre 和 ninguna 不能这样搭，“从来没有”用 nunca。"
]
],
"en": "I'd rather do the boat. I've never been on one."
},
{
"es": "Vale, pero hay una cola larguísima.",
"zh": "好，可是队排得好长。",
"en": "OK, but there's a really long queue."
},
{
"es": "Pues vamos primero a por un helado y luego volvemos.",
"zh": "那我们先去买冰淇淋，然后再回来。",
"w": [
[
"Pues fuimos primero a por un helado y luego volvemos.",
"还没做的事，用 vamos。"
],
[
"Pues vamos primero a por un helado y luego devolvemos.",
"devolver 是“归还”，“回来”是 volver。"
]
],
"en": "Then let's go and get an ice cream first and come back later."
},
{
"es": "Buena idea. ¿Y si luego está cerrado?",
"zh": "好主意。那要是待会儿关了呢？",
"en": "Good idea. And what if it's closed later?"
},
{
"es": "En ese caso, podemos ir a ver los títeres.",
"zh": "那样的话，我们可以去看木偶戏。",
"w": [
[
"En ese caso, podemos ir ver los títeres.",
"“去做某事”是 ir a + 动词原形。"
],
[
"En esa casa, podemos ir a ver a los títeres.",
"en ese caso 是“那样的话”，casa 是房子。"
]
],
"en": "In that case, we can go and see the puppets."
},
{
"es": "¡Me apunto! ¿A qué hora tienes que volver?",
"zh": "算我一个！你几点得回家？",
"en": "I'm in! What time do you have to be back?"
},
{
"es": "Le he dicho a mi madre que volvería antes de las ocho.",
"zh": "我跟妈妈说了八点前回去。",
"w": [
[
"Le he dicho a mi madre que volvería antes las ocho.",
"“在……之前”是 antes de。"
],
[
"Le he dicho a mi madre que volví antes de las ocho.",
"还没回家呢，不能用 volví。"
]
],
"en": "I told my mum I'd be back before eight."
}
],
"lv": "B1",
"e": [
[
"¡Me apunto!",
"算我一个！",
"I'm in! / Count me in!"
],
[
"En ese caso…",
"那样的话……",
"In that case…"
],
[
"Nunca he…",
"我从来没……过。",
"I've never…"
],
[
"¿Vamos a por…?",
"我们去买（拿）……吧？",
"Shall we go and get…?"
]
],
"q": [
[
"Un amigo viene a tu ciudad un día. ¿Qué plan le propones?",
"朋友来你的城市玩一天。你给他安排什么？",
"A friend is coming to your city for a day. What plan do you suggest?"
],
[
"¿A qué jugabas en el parque cuando eras más pequeño?",
"小时候你在公园里玩什么？",
"What did you use to play in the park when you were younger?"
]
],
"note": "马德里的 Retiro 公园里有个大湖，可以租小船划。¡Me apunto! 是小朋友之间常用的“算我一个！”。ir a por algo 是“去买、去拿某样东西”。"
},
{
"id": "consejo",
"es": "Un amigo con un problema",
"zh": "给朋友出主意",
"ic": "1F91D",
"who": "Pablo",
"goal": "安慰朋友、给建议",
"t": [
{
"es": "Estoy fatal. He discutido con Lucía y no me habla.",
"zh": "我难受死了。我和 Lucía 吵架了，她不理我。",
"en": "I feel awful. I've had an argument with Lucía and she won't talk to me."
},
{
"es": "Vaya, lo siento. ¿Qué ha pasado?",
"zh": "哎呀，真难过。发生什么事了？",
"w": [
[
"¡Enhorabuena! ¿Qué ha pasado?",
"enhorabuena 是“恭喜”！"
],
[
"Vaya, lo siento. ¿Qué está pasado?",
"说已经发生的事用 ha pasado。"
]
],
"en": "Oh no, I'm sorry. What happened?"
},
{
"es": "Le conté su secreto a otra persona, sin querer.",
"zh": "我不小心把她的秘密告诉了别人。",
"en": "I told her secret to someone else, by accident."
},
{
"es": "Uf, normal que se enfade. Yo en tu lugar le pediría perdón.",
"zh": "唉，难怪她生气。我要是你，就向她道歉。",
"w": [
[
"Uf, normal que se enfade. Yo en tu lugar le preguntaría perdón.",
"“请求原谅”是 pedir perdón，preguntar 只用来提问。"
],
[
"Uf, normal que se enfade. Yo en tu lugar te pediría perdón.",
"该向她道歉，不是向 Pablo：le。"
]
],
"en": "Oof, no wonder she's angry. If I were you, I'd say sorry to her."
},
{
"es": "Ya lo he intentado, pero no contesta a mis mensajes.",
"zh": "我试过了，可是她不回我的消息。",
"en": "I've already tried, but she doesn't answer my messages."
},
{
"es": "Habla con ella en persona. Te aconsejo que no esperes mucho.",
"zh": "当面和她谈谈。我建议你别等太久。",
"w": [
[
"Habla con ella en persona. Te aconsejo que no esperas mucho.",
"aconsejar que 后面用虚拟式：no esperes。"
],
[
"Habla con ella en persona. Te aconsejo no esperes mucho.",
"少了 que：te aconsejo que…"
]
],
"en": "Talk to her in person. I advise you not to wait too long."
},
{
"es": "¿Y si no quiere escucharme?",
"zh": "那要是她不想听我说呢？",
"en": "And what if she doesn't want to listen to me?"
},
{
"es": "Dale un poco de tiempo. Seguro que se le pasa.",
"zh": "给她一点时间。她肯定会消气的。",
"w": [
[
"Dale un poco de tiempo. Seguro que se lo pasa.",
"pasárselo 是“玩得……”；“消气、过去了”是 se le pasa。"
],
[
"Dile un poco de tiempo. Seguro que se le pasa.",
"“给她”是 dale（dar），dile 是“告诉她”。"
]
],
"en": "Give her a bit of time. I'm sure she'll get over it."
}
],
"lv": "B1",
"e": [
[
"¿Quieres hablar de ello?",
"你想聊聊这件事吗？",
"Do you want to talk about it?"
],
[
"Yo en tu lugar…",
"我要是你的话……",
"If I were you…"
],
[
"Te aconsejo que…",
"我建议你……",
"I advise you to…"
],
[
"Seguro que se le pasa.",
"她（他）肯定会消气的。",
"I'm sure she'll (he'll) get over it."
]
],
"q": [
[
"¿Qué haces tú cuando un amigo está triste?",
"朋友难过的时候你会怎么做？",
"What do you do when a friend is sad?"
],
[
"Tu mejor amigo ha contado un secreto tuyo. ¿Qué le dices?",
"你最好的朋友说出了你的秘密。你会对他说什么？",
"Your best friend has told a secret of yours. What do you say to them?"
]
],
"note": "给建议的三种说法，从轻到重：¿Por qué no hablas con ella? → Yo en tu lugar hablaría con ella → Te aconsejo que hables con ella。"
},
{
"id": "partido",
"es": "Hablar del partido",
"zh": "聊昨晚的球赛",
"ic": "1F3DF",
"who": "Pablo",
"goal": "讲精彩时刻、表示惊讶、做预测",
"t": [
{
"es": "¿Viste el partido anoche? ¡Qué final!",
"zh": "昨晚的比赛你看了吗？结尾太精彩了！",
"en": "Did you see the match last night? What an ending!"
},
{
"es": "Solo la segunda parte, porque estaba cenando con mis padres.",
"zh": "只看了下半场，因为我当时在和爸妈吃晚饭。",
"w": [
[
"Solo la segunda parte, porque estoy cenando con mis padres.",
"说的是昨晚，用 estaba cenando。"
],
[
"Solo el segundo parte, porque estaba cenando con mis padres.",
"parte 是阴性：la segunda parte。"
]
],
"en": "Only the second half, because I was having dinner with my parents."
},
{
"es": "Te perdiste lo mejor. Marcaron en el último minuto.",
"zh": "你错过了最精彩的。最后一分钟进球了。",
"en": "You missed the best part. They scored in the last minute."
},
{
"es": "¡Qué rabia! ¿Y quién metió el gol?",
"zh": "气死我了！谁进的球？",
"w": [
[
"¡Qué suerte! ¿Y quién metió el gol?",
"错过了精彩的部分，应该说 qué rabia（真气人）。"
],
[
"¡Qué rabia! ¿Y quién metía el gol?",
"进球是一下子的事，用 metió。"
]
],
"en": "How annoying! And who scored the goal?"
},
{
"es": "El portero, ¿te lo puedes creer? ¡De cabeza!",
"zh": "守门员，你敢信吗？还是头球！",
"en": "The goalkeeper, can you believe it? With a header!"
},
{
"es": "¡Anda ya! Tengo que ver la repetición.",
"zh": "不会吧！我得看回放。",
"w": [
[
"¡Anda ya! Tengo ver la repetición.",
"“必须”是 tener que + 动词原形。"
],
[
"¡Anda ya! Tengo que ver la repetida.",
"“回放”是 la repetición。"
]
],
"en": "No way! I have to see the replay."
},
{
"es": "¿Crees que ganarán la liga?",
"zh": "你觉得他们会赢联赛吗？",
"en": "Do you think they'll win the league?"
},
{
"es": "Depende. Si siguen jugando así, tienen muchas posibilidades.",
"zh": "看情况。如果一直这样踢，机会很大。",
"w": [
[
"Depende. Si siguen jugar así, tienen muchas posibilidades.",
"seguir + -ndo：siguen jugando。"
],
[
"Depende. Si seguirán jugando así, tienen muchas posibilidades.",
"si（如果）后面不用将来时。"
]
],
"en": "It depends. If they keep playing like that, they have a good chance."
}
],
"lv": "B1",
"e": [
[
"¡Qué rabia!",
"真气人！",
"How annoying!"
],
[
"¡Anda ya!",
"不会吧！骗人！",
"No way! / Come off it!"
],
[
"Te perdiste lo mejor.",
"你错过了最精彩的部分。",
"You missed the best part."
],
[
"Depende.",
"看情况。",
"It depends."
]
],
"q": [
[
"Cuéntame un partido o una competición emocionante.",
"给我讲一场激动人心的比赛。",
"Tell me about an exciting match or competition."
],
[
"¿Prefieres ver deporte o practicarlo? ¿Por qué?",
"你喜欢看比赛还是自己运动？为什么？",
"Do you prefer watching sport or doing it? Why?"
]
],
"note": "¡Anda ya! 是西班牙人表示“我才不信呢！”的说法，语气很地道，朋友之间用。perderse algo 是“错过”，不是“弄丢”。"
},
{
"id": "juego",
"es": "Jugar en línea",
"zh": "联机打游戏",
"ic": "1F579",
"who": "Pablo",
"goal": "配合、提醒、边玩边说",
"t": [
{
"es": "¿Me oyes? Se te corta el micro.",
"zh": "听得到吗？你的麦断断续续的。",
"en": "Can you hear me? Your mic is cutting out."
},
{
"es": "Ahora sí. Perdona, es que se me ha ido la conexión.",
"zh": "现在可以了。不好意思，我刚才断网了。",
"w": [
[
"Ahora sí. Perdona, es que me he ido la conexión.",
"网络“自己断了”：se me ha ido。"
],
[
"Ahora sí. Perdona, es que se me ha ido la luz del sol.",
"断的是网络：la conexión。"
]
],
"en": "I can now. Sorry, I lost my connection."
},
{
"es": "No pasa nada. ¿Atacamos o defendemos?",
"zh": "没事。我们进攻还是防守？",
"en": "No problem. Do we attack or defend?"
},
{
"es": "Tú cúbreme mientras yo busco las llaves.",
"zh": "你掩护我，我去找钥匙。",
"w": [
[
"Tú cubrirme mientras yo busco las llaves.",
"叫朋友做事用命令式：cúbreme。"
],
[
"Tú cúbrete mientras yo busco las llaves.",
"cúbrete 是“掩护你自己”。"
]
],
"en": "You cover me while I look for the keys."
},
{
"es": "Hecho. ¡Cuidado, detrás de ti!",
"zh": "好。小心，在你后面！",
"en": "Done. Watch out, behind you!"
},
{
"es": "¡Uy, por poco! Menos mal que me has avisado.",
"zh": "哎呀，好险！还好你提醒了我。",
"w": [
[
"¡Uy, un poco! Menos mal que me has avisado.",
"“差一点、好险”是 por poco。"
],
[
"¡Uy, por poco! Menos mal que no me has avisado.",
"他提醒了你，你才没事呀。"
]
],
"en": "Phew, that was close! Good thing you warned me."
},
{
"es": "¡Toma! ¡Hemos ganado! ¿Echamos otra?",
"zh": "耶！我们赢了！再来一局？",
"en": "Yes! We won! Shall we play another one?"
},
{
"es": "Vale, pero la última, que mañana madrugo.",
"zh": "好，不过是最后一局，我明天要早起。",
"w": [
[
"Vale, pero el último, que mañana madrugo.",
"“局”是 la partida，阴性：la última。"
],
[
"Vale, pero la última, que mañana madrugaba.",
"明天的事不能用过去时。"
]
],
"en": "OK, but it's the last one, because I'm getting up early tomorrow."
}
],
"lv": "B1",
"e": [
[
"¡Por poco!",
"好险！差一点！",
"That was close!"
],
[
"Me toca a mí.",
"轮到我了。",
"It's my turn."
],
[
"¿Echamos otra?",
"再来一局？",
"Shall we play another one?"
],
[
"Se me ha ido la conexión.",
"我断网了。",
"I lost my connection."
]
],
"q": [
[
"Explícame las reglas de tu juego favorito.",
"给我讲讲你最喜欢的游戏的规则。",
"Explain the rules of your favourite game to me."
],
[
"¿Es mejor jugar en línea o en persona? ¿Por qué?",
"联机玩好还是面对面玩好？为什么？",
"Is it better to play online or in person? Why?"
]
],
"note": "¡Toma! 本来是“拿着”，赢了的时候喊出来就是“耶！太棒了！”。…, que mañana madrugo 里的 que 是口语里的“因为”。"
},
{
"id": "vuelta",
"es": "De vuelta al cole",
"zh": "回到西班牙的学校",
"ic": "1F3EB",
"who": "El profesor",
"goal": "说明自己的情况、请老师帮忙",
"t": [
{
"es": "¡Qué alegría tenerte en clase! ¿Ya habías estudiado en España?",
"zh": "很高兴你来我们班！你以前在西班牙上过学吗？",
"en": "How lovely to have you in class! Had you studied in Spain before?"
},
{
"es": "Sí, hace unos años, pero he perdido un poco la práctica.",
"zh": "上过，几年前，不过有点生疏了。",
"w": [
[
"Sí, hacen unos años, pero he perdido un poco la práctica.",
"表示“多久以前”，永远用单数 hace。"
],
[
"Sí, hace unos años, pero he perdido un poco las prácticas.",
"“生疏了”的固定说法是 perder la práctica。"
]
],
"en": "Yes, a few years ago, but I'm a bit out of practice."
},
{
"es": "La recuperarás enseguida. ¿Qué es lo que más te cuesta?",
"zh": "很快就会恢复的。你觉得最难的是什么？",
"en": "You'll soon get it back. What do you find hardest?"
},
{
"es": "Me cuesta escribir sin faltas, pero entiendo casi todo.",
"zh": "写东西不出错有点难，不过我几乎都听得懂。",
"w": [
[
"Me cuesto escribir sin faltas, pero entiendo casi todo.",
"和 gustar 一样：me cuesta。"
],
[
"Me cuesta escribir sin faltas, así que entiendo casi todo.",
"这两件事是转折，用 pero，不是“所以”。"
]
],
"en": "I find it hard to write without mistakes, but I understand almost everything."
},
{
"es": "Eso se arregla practicando. ¿Necesitas algo más?",
"zh": "多练就好了。你还需要什么吗？",
"en": "Practice will fix that. Do you need anything else?"
},
{
"es": "Sí, que me corrija si cometo algún error, por favor.",
"zh": "需要，如果我说错了，请您纠正我。",
"w": [
[
"Sí, que me corrige si cometo algún error, por favor.",
"请别人做事，que + 虚拟式：me corrija。"
],
[
"Sí, que me corrija si cometo algún terror, por favor.",
"terror 是“恐怖”，错误是 error！"
]
],
"en": "Yes, for you to correct me if I make a mistake, please."
},
{
"es": "Cuenta con ello. ¿Te sientas al lado de Pablo?",
"zh": "没问题。你坐 Pablo 旁边好吗？",
"en": "You can count on it. Will you sit next to Pablo?"
},
{
"es": "Vale. A ver si me pone al día.",
"zh": "好的。看看他能不能帮我跟上进度。",
"w": [
[
"Vale. A ver si me pone el día.",
"“让我跟上进度”是 ponerme al día。"
],
[
"Vale. Haber si me pone al día.",
"听起来一样，但要写成 a ver。很多西班牙孩子也会写错！"
]
],
"en": "OK. Let's see if he can bring me up to date."
}
],
"lv": "B1",
"e": [
[
"He perdido un poco la práctica.",
"我有点生疏了。",
"I'm a bit out of practice."
],
[
"Me cuesta…",
"……对我来说有点难。",
"I find it hard to…"
],
[
"¿Me puede corregir?",
"您能纠正我吗？",
"Can you correct me?"
],
[
"¿Me pones al día?",
"你帮我补一下进度好吗？",
"Can you bring me up to date?"
]
],
"q": [
[
"¿Qué es lo que más te cuesta del español? ¿Y lo más fácil?",
"西班牙语里你觉得最难的是什么？最容易的呢？",
"What do you find hardest about Spanish? And easiest?"
],
[
"Compara tu colegio de ahora con un colegio español.",
"把你现在的学校和西班牙的学校比一比。",
"Compare your school now with a Spanish school."
]
],
"note": "离开一段时间，听得懂却说不出来是很正常的，多开口就会回来。大方地说 He perdido un poco la práctica，大家都会愿意等你慢慢说。"
},
{
"id": "examen",
"es": "Antes del examen",
"zh": "考试前问同学",
"ic": "1F4DD",
"who": "Pablo",
"goal": "借笔记、问范围、一起复习",
"t": [
{
"es": "¿Has estudiado para el examen de mañana?",
"zh": "明天的考试你复习了吗？",
"en": "Have you studied for tomorrow's exam?"
},
{
"es": "¿Mañana? ¡Creía que era el viernes!",
"zh": "明天？我还以为是星期五！",
"w": [
[
"¿Mañana? ¡Creo que era el viernes!",
"“我还以为”（其实错了）用过去的 creía。"
],
[
"¿Mañana? ¡Creía que fuera el viernes!",
"creía que 后面用普通式：era。"
]
],
"en": "Tomorrow? I thought it was on Friday!"
},
{
"es": "No, lo han adelantado. Entran tres temas.",
"zh": "不是，提前了。考三个单元。",
"en": "No, they've brought it forward. It covers three units."
},
{
"es": "¡Madre mía! ¿Me dejas tus apuntes?",
"zh": "天哪！能借我你的笔记吗？",
"w": [
[
"¡Madre mía! ¿Te dejo tus apuntes?",
"是他借给你：me dejas。"
],
[
"¡Madre mía! ¿Me dejas tus apuestas?",
"apuestas 是“赌注”，笔记是 apuntes。"
]
],
"en": "Oh my goodness! Can I borrow your notes?"
},
{
"es": "Claro, pero los necesito esta noche.",
"zh": "当然，不过我今晚要用。",
"en": "Of course, but I need them tonight."
},
{
"es": "Les hago una foto y te los devuelvo ahora mismo.",
"zh": "我拍张照，马上还给你。",
"w": [
[
"Les hago una foto y te los vuelvo ahora mismo.",
"“归还”是 devolver，volver 是“回来”。"
],
[
"Les hago una foto y te las devuelvo ahora mismo.",
"apuntes 是阳性，用 los。"
]
],
"en": "I'll take a photo of them and give them back to you right now."
},
{
"es": "¿Quieres que repasemos juntos después de clase?",
"zh": "放学后想一起复习吗？",
"en": "Do you want us to revise together after school?"
},
{
"es": "Sí, porfa. Hay una parte que no acabo de entender.",
"zh": "好呀，拜托啦。有一部分我还是不太懂。",
"w": [
[
"Sí, porfa. Hay una parte que acabo de entender.",
"acabo de 是“刚刚懂了”，no acabo de 才是“还不太懂”。"
],
[
"Sí, porfa. Hay una parte que no acabo entender.",
"少了 de：no acabo de entender。"
]
],
"en": "Yes, please. There's one part I don't quite understand."
}
],
"lv": "B1",
"e": [
[
"¿Me dejas…?",
"能借我……吗？",
"Can I borrow…?"
],
[
"¿Qué entra en el examen?",
"考试考什么？",
"What's in the exam?"
],
[
"No acabo de entenderlo.",
"我还是不太懂。",
"I don't quite understand it."
],
[
"¿Repasamos juntos?",
"我们一起复习吧？",
"Shall we revise together?"
]
],
"q": [
[
"¿Cómo te preparas para un examen? Dame tres consejos.",
"你怎么准备考试？给我三个建议。",
"How do you prepare for an exam? Give me three tips."
],
[
"Si pudieras inventar una asignatura, ¿cuál sería?",
"如果你能发明一门课，会是什么？",
"If you could invent a school subject, what would it be?"
]
],
"note": "porfa 是 por favor 的口语缩短版，只对朋友和家人说。acabo de + 动词是“刚刚……”，no acabo de + 动词是“总觉得还没……”，差很多！"
},
{
"id": "palabra",
"es": "No me sale la palabra",
"zh": "忘了词怎么说",
"ic": "1F4AD",
"who": "Pablo",
"goal": "不知道单词时绕着说清楚",
"t": [
{
"es": "¿Qué buscas?",
"zh": "你在找什么？",
"en": "What are you looking for?"
},
{
"es": "Una cosa que sirve para sacar punta al lápiz. No me sale la palabra.",
"zh": "一个用来削铅笔的东西。我想不起来那个词了。",
"w": [
[
"Una cosa que sirve por sacar punta al lápiz. No me sale la palabra.",
"表示用途用 para。"
],
[
"Una cosa que sirve para sacar punta al lápiz. No me salgo la palabra.",
"“词想不起来”，主语是词：no me sale。"
]
],
"en": "A thing that's used to sharpen a pencil. I can't think of the word."
},
{
"es": "¡Ah, un sacapuntas! Toma.",
"zh": "哦，卷笔刀！给你。",
"en": "Ah, a pencil sharpener! Here you go."
},
{
"es": "¡Eso es! Lo tenía en la punta de la lengua.",
"zh": "就是这个！刚才就在嘴边。",
"w": [
[
"¡Eso es! Lo tenía en la punta de la nariz.",
"西班牙语和中文差不多，是“在舌尖上”：la lengua。"
],
[
"¡Eso es! Lo tenía en el punto de la lengua.",
"“尖”是 la punta，el punto 是“点”。"
]
],
"en": "That's it! It was on the tip of my tongue."
},
{
"es": "A mí también me pasa. ¿Y qué más necesitas?",
"zh": "我也会这样。你还需要什么？",
"en": "It happens to me too. And what else do you need?"
},
{
"es": "Algo parecido a una chaqueta, pero sin mangas. ¿Cómo se dice?",
"zh": "像外套一样的东西，但没有袖子。怎么说来着？",
"w": [
[
"Algo parecido a una chaqueta, pero sin magas. ¿Cómo se dice?",
"magas 是“女魔法师”，袖子是 mangas。"
],
[
"Algo parecido con una chaqueta, pero sin mangas. ¿Cómo se dice?",
"“和……相似”是 parecido a。"
]
],
"en": "Something like a jacket, but without sleeves. How do you say it?"
},
{
"es": "Un chaleco. ¡Lo has explicado genial!",
"zh": "马甲。你解释得太棒了！",
"en": "A waistcoat. You explained it brilliantly!"
},
{
"es": "Gracias. Cuando no sé una palabra, la explico con otras.",
"zh": "谢谢。我不知道一个词的时候，就用别的词来解释。",
"w": [
[
"Gracias. Cuando no sepa una palabra, la explico con otras.",
"说的是平时的习惯，用普通式：no sé。"
],
[
"Gracias. Cuando no conozco a una palabra, la explico con otras.",
"a 只加在人前面。"
]
],
"en": "Thanks. When I don't know a word, I explain it with other words."
}
],
"lv": "B1",
"e": [
[
"No me sale la palabra.",
"我想不起来那个词了。",
"I can't think of the word."
],
[
"Es una cosa que sirve para…",
"是一个用来……的东西。",
"It's a thing that's used to…"
],
[
"Es parecido a…, pero…",
"像……，不过……",
"It's similar to…, but…"
],
[
"¿Cómo se dice…?",
"……怎么说？",
"How do you say…?"
]
],
"q": [
[
"Explica tres cosas de la cocina sin decir su nombre.",
"解释厨房里的三样东西，但不能说出名字。",
"Explain three things from the kitchen without saying their names."
],
[
"Describe un objeto de tu habitación para que alguien lo adivine.",
"描述你房间里的一样东西，让别人来猜。",
"Describe an object in your room so that someone can guess it."
]
],
"note": "忘词时不要停下来，也不用换成中文或英文。记住三招：说用途（sirve para…），说像什么（es parecido a…），说区别（pero sin…）。"
},
{
"id": "cena",
"es": "Cena en casa de un amigo",
"zh": "去朋友家吃饭",
"ic": "1F373",
"who": "El padre de Pablo",
"goal": "做客的礼貌、帮忙、夸饭菜",
"t": [
{
"es": "¡Pasa, pasa! Estás en tu casa. ¿Tienes hambre?",
"zh": "快进来！别客气，就当自己家。饿了吗？",
"en": "Come in, come in! Make yourself at home. Are you hungry?"
},
{
"es": "Un poco, la verdad. ¡Qué bien huele!",
"zh": "说实话，有一点。好香啊！",
"w": [
[
"Un poco, la verdad. ¡Qué bien hueles!",
"这是说“你好香”！说饭菜香用 huele。"
],
[
"Un poco, la verdad. ¡Qué bueno huele!",
"修饰动词用 bien：qué bien huele。"
]
],
"en": "A little, to be honest. It smells so good!"
},
{
"es": "Es tortilla de patatas. Está casi lista.",
"zh": "是土豆蛋饼，快好了。",
"en": "It's Spanish potato omelette. It's nearly ready."
},
{
"es": "¿Le ayudo a poner la mesa?",
"zh": "我帮您摆餐具好吗？",
"w": [
[
"¿Le ayudo poner la mesa?",
"ayudar a + 动词原形。"
],
[
"¿Le ayudo a ponerse la mesa?",
"ponerse 是“穿上”，摆餐具是 poner la mesa。"
]
],
"en": "Shall I help you lay the table?"
},
{
"es": "¡Qué detalle! Los vasos están en ese armario.",
"zh": "你真贴心！杯子在那个柜子里。",
"en": "How thoughtful! The glasses are in that cupboard."
},
{
"es": "Vale. ¿Hace falta algo más?",
"zh": "好的。还需要别的吗？",
"w": [
[
"Vale. ¿Hago falta algo más?",
"“需要某样东西”是 hace falta。"
],
[
"Vale. ¿Hace falta nada más?",
"这样问用 algo，nada 要和 no 一起用。"
]
],
"en": "OK. Do we need anything else?"
},
{
"es": "Con eso está. Y ahora, ¿quieres otro trozo?",
"zh": "这样就行了。来，再吃一块？",
"en": "That's everything. And now, would you like another piece?"
},
{
"es": "No, gracias, no puedo más. ¡Estaba buenísima!",
"zh": "不了，谢谢，我吃不下了。太好吃了！",
"w": [
[
"No, gracias, no puedo más. ¡Era buenísima!",
"说吃过的东西味道好，用 estaba。"
],
[
"No, gracias, no quiero más. ¡No me ha gustado!",
"做客时这么说很伤人。吃不下可以说 no puedo más。"
]
],
"en": "No, thank you, I'm full. It was delicious!"
}
],
"lv": "B1",
"e": [
[
"¡Qué bien huele!",
"好香啊！",
"It smells so good!"
],
[
"¿Le ayudo a…?",
"我帮您……好吗？",
"Shall I help you to…?"
],
[
"¡Estaba buenísimo!",
"太好吃了！",
"It was delicious!"
],
[
"No puedo más, gracias.",
"我吃不下了，谢谢。",
"I'm full, thank you."
]
],
"q": [
[
"¿Qué normas hay en tu casa a la hora de comer?",
"你们家吃饭时有什么规矩？",
"What rules do you have at home at mealtimes?"
],
[
"Cuéntame una comida especial con tu familia o tus amigos.",
"讲一次和家人或朋友的特别聚餐。",
"Tell me about a special meal with your family or friends."
]
],
"note": "Estás en tu casa 是西班牙人的客气话：“就当自己家”。西班牙晚饭通常在九点左右，去朋友家吃晚饭别饿着肚子等！"
},
{
"id": "metro",
"es": "En el metro de Madrid",
"zh": "坐地铁换乘",
"ic": "1F687",
"who": "El empleado",
"goal": "充值、问换乘、确认路线",
"t": [
{
"es": "¿Te ayudo con la máquina?",
"zh": "要我帮你用机器吗？",
"en": "Shall I help you with the machine?"
},
{
"es": "Sí, quería recargar la tarjeta, pero no me deja.",
"zh": "好的，我想给卡充值，可是充不了。",
"w": [
[
"Sí, quería recargar la tarjeta, pero no me dejo.",
"是机器“不让我”：no me deja。"
],
[
"Sí, quería descargar la tarjeta, pero no me deja.",
"descargar 是“下载、卸载”，充值是 recargar。"
]
],
"en": "Yes, I wanted to top up my card, but it won't let me."
},
{
"es": "A ver… Ya está. ¿A dónde vas?",
"zh": "我看看……好了。你去哪儿？",
"en": "Let's see… There you go. Where are you going?"
},
{
"es": "A Sol. ¿Tengo que hacer transbordo?",
"zh": "去太阳门。我要换乘吗？",
"w": [
[
"A Sol. ¿Tengo hacer transbordo?",
"“必须”是 tener que。"
],
[
"Al sol. ¿Tengo que hacer transbordo?",
"al sol 是“到太阳底下”，站名直接说 a Sol。"
]
],
"en": "To Sol. Do I have to change lines?"
},
{
"es": "Sí. Coge la línea diez y cambia en Tribunal.",
"zh": "要。坐十号线，在 Tribunal 站换乘。",
"en": "Yes. Take line ten and change at Tribunal."
},
{
"es": "O sea, la diez hasta Tribunal y luego la uno, ¿no?",
"zh": "就是说，十号线坐到 Tribunal，再换一号线，对吧？",
"w": [
[
"O sea, la diez desde Tribunal y luego la uno, ¿no?",
"“坐到”是 hasta，desde 是“从”。"
],
[
"O sea, el diez hasta Tribunal y luego el uno, ¿no?",
"说的是 la línea，用 la diez, la uno。"
]
],
"en": "So, line ten to Tribunal and then line one, right?"
},
{
"es": "Eso es. Y desde allí, son dos paradas.",
"zh": "没错。从那里再坐两站。",
"en": "That's it. And from there, it's two stops."
},
{
"es": "Perfecto. Menos mal que he preguntado, porque me habría perdido.",
"zh": "太好了。还好我问了，不然就迷路了。",
"w": [
[
"Perfecto. Menos mal que he preguntado, porque habría perdido.",
"少了 me：perderse 才是“迷路”。"
],
[
"Perfecto. Menos mal que no he preguntado, porque me habría perdido.",
"你问了，所以才没迷路。"
]
],
"en": "Perfect. Good thing I asked, because I would have got lost."
}
],
"lv": "B1",
"e": [
[
"¿Qué línea tengo que coger?",
"我该坐几号线？",
"Which line do I have to take?"
],
[
"¿Tengo que hacer transbordo?",
"我要换乘吗？",
"Do I have to change lines?"
],
[
"¿En qué parada me bajo?",
"我在哪站下车？",
"Which stop do I get off at?"
],
[
"O sea, …",
"就是说，……",
"In other words, … / So, …"
]
],
"q": [
[
"Explícame cómo se va de tu casa a un sitio que te gusta.",
"给我讲讲从你家怎么去一个你喜欢的地方。",
"Explain to me how to get from your home to a place you like."
],
[
"¿Prefieres el metro, el autobús o la bici? ¿Por qué?",
"你喜欢坐地铁、公交还是骑车？为什么？",
"Do you prefer the metro, the bus or the bike? Why?"
]
],
"note": "听完路线后，用 O sea, …, ¿no? 重复一遍，是最稳妥的办法。在西班牙“坐车”说 coger el metro，很自然；到拉丁美洲就要改说 tomar。"
},
{
"id": "debate",
"es": "Un debate en clase",
"zh": "该不该禁手机",
"ic": "1F4F5",
"who": "El profesor",
"goal": "表达看法、反驳、提出方案",
"t": [
{
"es": "Algunos padres quieren que se prohíban los móviles en el recreo. ¿Qué opinas?",
"zh": "有些家长希望课间禁止用手机。你怎么看？",
"en": "Some parents want mobile phones to be banned at break time. What do you think?"
},
{
"es": "Me parece exagerado que los prohíban del todo.",
"zh": "我觉得完全禁止有点过头了。",
"w": [
[
"Me parece exagerado que los prohíben del todo.",
"me parece + 形容词 + que 后面用虚拟式：prohíban。"
],
[
"Me parezco exagerado que los prohíban del todo.",
"parecerse 是“长得像”；表达看法是 me parece。"
]
],
"en": "I think banning them completely is over the top."
},
{
"es": "Pero si todos miran la pantalla, nadie juega, ¿no?",
"zh": "可是如果大家都盯着屏幕，就没人玩了，不是吗？",
"en": "But if everyone is looking at a screen, nobody plays, do they?"
},
{
"es": "Es cierto, pero si hubiera más juegos, usaríamos menos el móvil.",
"zh": "确实，不过如果有更多游戏设施，我们就会少用手机。",
"w": [
[
"Es cierto, pero si habría más juegos, usaríamos menos el móvil.",
"假设句 si 后面用虚拟式过去时：hubiera，不能用条件式。"
],
[
"Es cierto, pero si hubiera más juegos, usáramos menos el móvil.",
"结果部分用条件式：usaríamos。"
]
],
"en": "That's true, but if there were more games, we'd use our phones less."
},
{
"es": "Interesante. ¿Y qué propones tú?",
"zh": "有意思。那你有什么建议？",
"en": "Interesting. And what do you suggest?"
},
{
"es": "Que se permitan dos días a la semana, a no ser que haya un problema.",
"zh": "每周允许两天，除非出现问题。",
"w": [
[
"Que se permitan dos días a la semana, a no ser que hay un problema.",
"a no ser que（除非）后面用虚拟式：haya。"
],
[
"Que se permitan dos días a la semana, para que haya un problema.",
"para que 是“为了让……”，成了故意制造问题！"
]
],
"en": "That they be allowed two days a week, unless there's a problem."
},
{
"es": "No está mal. ¿Crees que los demás estarían de acuerdo?",
"zh": "不错。你觉得其他人会同意吗？",
"en": "Not bad. Do you think the others would agree?"
},
{
"es": "Puede que no, pero aunque no les guste, vale la pena probarlo.",
"zh": "可能不会，不过就算他们不喜欢，也值得试试。",
"w": [
[
"Puede que no, pero aunque no les guste, vale la pena de probarlo.",
"vale la pena 后面直接接动词原形，不要 de。"
],
[
"Puede que no, pero como no les gusta, vale la pena probarlo.",
"“因为不喜欢，所以值得试”说不通，要用 aunque（就算）。"
]
],
"en": "Maybe not, but even if they don't like it, it's worth trying."
}
],
"lv": "B2",
"e": [
[
"Me parece exagerado que…",
"我觉得……太过头了。",
"I think it's over the top to…"
],
[
"Desde mi punto de vista…",
"在我看来……",
"From my point of view…"
],
[
"A no ser que…",
"除非……",
"Unless…"
],
[
"Vale la pena probarlo.",
"值得一试。",
"It's worth a try."
]
],
"q": [
[
"¿Deberían prohibirse los móviles en los colegios? Defiende tu opinión.",
"学校应该禁止手机吗？为你的观点辩护。",
"Should mobile phones be banned in schools? Defend your opinion."
],
[
"Si fueras director de tu colegio, ¿qué cambiarías?",
"如果你是校长，你会改变什么？",
"If you were the head of your school, what would you change?"
]
],
"note": "辩论的小窍门：先承认对方有道理（Es cierto, pero…），再说自己的看法，听起来更有说服力。假设句型：Si + hubiera…, + 条件式。"
},
{
"id": "revista",
"es": "La entrevista",
"zh": "接受校刊采访",
"ic": "1F4F0",
"who": "El periodista",
"goal": "讲经历、说假设、给建议",
"t": [
{
"es": "Enhorabuena por ganar el concurso de ciencias. ¿Te lo esperabas?",
"zh": "恭喜你赢得科学比赛。你想到过吗？",
"en": "Congratulations on winning the science competition. Were you expecting it?"
},
{
"es": "¡Para nada! De haberlo sabido, habría preparado un discurso.",
"zh": "完全没有！早知道的话，我就准备一段发言了。",
"w": [
[
"¡Para nada! De haberlo sabido, había preparado un discurso.",
"没发生的结果用 habría + 过去分词。"
],
[
"¡Para nada! Sabía perfectamente que iba a ganar.",
"前面说“完全没想到”，后面又说“早就知道”，矛盾了。"
]
],
"en": "Not at all! If I'd known, I would have prepared a speech."
},
{
"es": "¿Y cómo se te ocurrió la idea?",
"zh": "你是怎么想到这个点子的？",
"en": "And how did you come up with the idea?"
},
{
"es": "Se me ocurrió mientras veía a mi abuelo regar las plantas.",
"zh": "我是在看爷爷浇花的时候想到的。",
"w": [
[
"Me ocurrí mientras veía a mi abuelo regar las plantas.",
"点子“冒出来”，主语是点子：se me ocurrió。"
],
[
"Se me ocurría mientras vi a mi abuelo regar las plantas.",
"正好反了：突然想到用 ocurrió，当时的背景用 veía。"
]
],
"en": "It came to me while I was watching my grandfather water the plants."
},
{
"es": "¿Hubo algún momento en que quisieras rendirte?",
"zh": "有没有哪一刻你想放弃？",
"en": "Was there a moment when you wanted to give up?"
},
{
"es": "Sí, llevaba semanas trabajando sin resultados, pero no tiré la toalla.",
"zh": "有，我忙了好几个星期都没有结果，但我没有放弃。",
"w": [
[
"Sí, llevaba semanas trabajar sin resultados, pero no tiré la toalla.",
"llevar + 时间 + -ndo：trabajando。"
],
[
"Sí, llevaba semanas trabajando sin resultados, y por suerte tiré la toalla.",
"tirar la toalla 是“放弃”（像拳击手扔毛巾），你可没有放弃！"
]
],
"en": "Yes, I'd been working for weeks without results, but I didn't throw in the towel."
},
{
"es": "¿Qué le dirías a alguien que quiera participar el año que viene?",
"zh": "你会对明年想参加的人说什么？",
"en": "What would you say to someone who wants to take part next year?"
},
{
"es": "Le diría que no tuviera miedo a equivocarse.",
"zh": "我会告诉他，不要害怕犯错。",
"w": [
[
"Le diría que no tiene miedo a equivocarse.",
"这是说“他不害怕”；劝别人要用虚拟式：que no tuviera。"
],
[
"Le dije que no tuviera miedo el año que viene.",
"dije 是过去已经说了，这里是假设：diría。"
]
],
"en": "I'd tell them not to be afraid of making mistakes."
}
],
"lv": "B2",
"e": [
[
"De haberlo sabido…",
"早知道的话……",
"If I'd known…"
],
[
"Se me ocurrió que…",
"我突然想到……",
"It occurred to me that…"
],
[
"No tiré la toalla.",
"我没有放弃。",
"I didn't throw in the towel."
],
[
"Yo en tu lugar…",
"我要是你的话……",
"If I were you…"
]
],
"q": [
[
"Cuenta algo que te costó mucho conseguir.",
"讲一件你费了很大劲才做到的事。",
"Tell me about something that was very hard for you to achieve."
],
[
"¿Qué habrías hecho de otra manera este año?",
"今年有什么事你本来可以换一种做法？",
"What would you have done differently this year?"
]
],
"note": "De haberlo sabido = Si lo hubiera sabido，意思是“早知道的话”，更简短也更地道。tirar la toalla（扔毛巾）来自拳击，意思是放弃。"
}
];
const STORIES=[
{
"id": "0158",
"es": "La gallina y el águila",
"zh": "母鸡和老鹰",
"lv": "10 页",
"by": "文 Ann Nduku · 图 Wiehan de Jager · 译 Karina Vásquez / Vicky Liu",
"q": [
"¿Crees que el águila fue justa con la gallina? ¿Por qué?",
"你觉得老鹰对母鸡公平吗？为什么？",
"Do you think the eagle was fair to the hen? Why?"
],
"seg": [
[
"Hace mucho tiempo, la gallina y el águila eran amigas. Vivían en paz con las demás aves. Ninguna de ellas podía volar.",
"很久很久以前，母鸡和老鹰是好朋友。她们和其他鸟儿和睦相处，但是谁都不会飞。",
"A long time ago, the hen and the eagle were friends. They lived in peace with the other birds. None of them could fly."
],
[
"Un día llegó el hambre a la región, y el águila tuvo que caminar muy lejos para buscar comida. Volvió agotada. «¡Tiene que haber una forma más fácil de viajar!», dijo.",
"有一天，这里闹起了饥荒，老鹰要走很远去找食物，回来时筋疲力尽。她说：“肯定有更省力的办法！”",
"One day hunger came to the region, and the eagle had to walk very far to look for food. She came back exhausted. “There must be an easier way to travel!” she said."
],
[
"Después de dormir bien, la gallina tuvo una idea brillante. Empezó a recoger las plumas que perdían sus amigas. «Vamos a coserlas encima de las nuestras», dijo. «Quizás así sea más fácil viajar».",
"母鸡睡了一个好觉，想到了好主意。她开始收集朋友们掉下的羽毛，说：“我们把它们缝在自己的羽毛上吧，也许这样出门就容易多了。”",
"After a good sleep, the hen had a brilliant idea. She began to collect the feathers her friends had dropped. “Let's sew them on top of our own,” she said. “Perhaps then it will be easier to travel.”"
],
[
"El águila era la única que tenía una aguja, así que cosió primero. Se hizo unas alas preciosas y voló muy alto. La gallina le pidió la aguja, pero pronto se cansó de coser. La dejó en el armario y se fue a preparar la comida de sus pollitos.",
"只有老鹰有一根针，所以她先缝。她给自己做了一双漂亮的翅膀，飞得很高。母鸡向她借了针，但很快就缝累了。她把针放在柜子上，去给小鸡们做饭了。",
"The eagle was the only one who had a needle, so she sewed first. She made herself some beautiful wings and flew very high. The hen asked her for the needle, but she soon got tired of sewing. She left it in the cupboard and went to prepare food for her chicks."
],
[
"Las otras aves habían visto volar al águila y le pidieron la aguja a la gallina. Poco después, el cielo estaba lleno de pájaros.",
"其他鸟儿看到老鹰飞走了，就向母鸡借针。不久，天上满是飞翔的鸟儿。",
"The other birds had seen the eagle fly, and they asked the hen for the needle. Soon afterwards, the sky was full of birds."
],
[
"Cuando la última ave devolvió la aguja, la gallina no estaba en casa. Sus hijos la cogieron para jugar y, cuando se cansaron, la dejaron en la arena.",
"最后一只鸟来还针时，母鸡不在家。她的孩子们拿针去玩，玩腻了就把它丢在沙地里。",
"When the last bird returned the needle, the hen wasn't at home. Her children took it to play with and, when they got tired of it, they left it in the sand."
],
[
"Por la tarde volvió el águila. Quería la aguja para arreglar unas plumas. La gallina buscó en el armario, en la cocina y en el patio, pero no la encontró en ninguna parte.",
"下午，老鹰回来了，她想用针修补几根羽毛。母鸡找了柜子、厨房和院子，哪儿都找不到。",
"In the afternoon the eagle came back. She wanted the needle to repair some feathers. The hen looked in the cupboard, in the kitchen and in the yard, but she couldn't find it anywhere."
],
[
"«Dame solo un día para encontrarla», le rogó la gallina. «Un día», contestó el águila. «Pero si no la encuentras, tendrás que darme uno de tus pollitos».",
"“只要给我一天去找。”母鸡恳求道。老鹰回答：“就一天。如果你找不到，就得给我一只小鸡。”",
"“Give me just one day to find it,” the hen begged her. “One day,” answered the eagle. “But if you don't find it, you'll have to give me one of your chicks.”"
],
[
"Al día siguiente, la gallina seguía escarbando en la arena, pero la aguja no aparecía. Entonces el águila bajó muy rápido y se llevó un pollito. Desde aquel día, la gallina siempre escarba en la tierra buscando la aguja.",
"第二天，母鸡还在沙地里刨，可是针还是没有出现。于是老鹰飞快地冲下来，抓走了一只小鸡。从那天起，母鸡总是在地上刨来刨去，寻找那根针。",
"The next day, the hen was still scratching in the sand, but the needle didn't turn up. Then the eagle swooped down very fast and took a chick away. Since that day, the hen has always scratched the ground, looking for the needle."
],
[
"Cuando la sombra del águila aparece en el suelo, la gallina avisa a sus pollitos: «¡Salid de ahí, escondeos!». Y ellos contestan: «No somos tontos. ¡Ya corremos!».",
"当老鹰的影子出现在地上时，母鸡就提醒小鸡们：“快离开那儿，躲起来！”小鸡们回答：“我们又不傻，这就跑！”",
"When the eagle's shadow appears on the ground, the hen warns her chicks: “Get out of there, hide!” And they answer: “We're not silly. We're already running!”"
]
]
},
{
"id": "0294",
"es": "Los plátanos de mi abuela",
"zh": "奶奶的香蕉",
"lv": "10 页",
"by": "文 Ursula Nafula · 图 Catherine Groenewald · 译 Karina Vásquez / Vicky Liu",
"q": [
"¿Qué crees que le dijeron sus padres y su abuela aquella noche?",
"你觉得那天晚上，爸爸妈妈和奶奶对她说了什么？",
"What do you think her parents and her grandmother said to her that night?"
],
"seg": [
[
"El huerto de mi abuela era maravilloso, pero lo mejor de todo eran los plátanos. Mi abuela tenía muchos nietos, aunque yo sabía que era su favorita. Me contaba muchos secretos, excepto uno: dónde maduraba los plátanos.",
"奶奶的菜园美极了，其中最棒的是香蕉。奶奶有很多孙辈，不过我知道她最喜欢我。她告诉我很多秘密，只有一个没说：她在哪儿催熟香蕉。",
"My grandmother's garden was wonderful, but best of all were the bananas. My grandmother had many grandchildren, although I knew I was her favourite. She told me many secrets, except one: where she ripened the bananas."
],
[
"Un día vi una gran cesta de paja al sol. «Es mi cesta mágica», me dijo la abuela. Al lado había unas hojas de plátano. «¿Para qué son las hojas, abuela?», le pregunté. «Son mis hojas mágicas», contestó.",
"有一天，我看到一个大草篮放在太阳底下。奶奶说：“这是我的神奇篮子。”旁边还有几片香蕉叶。我问：“奶奶，叶子是做什么的？”她回答：“那是我的神奇叶子。”",
"One day I saw a big straw basket in the sun. “It's my magic basket,” Grandma told me. Next to it were some banana leaves. “What are the leaves for, Grandma?” I asked her. “They're my magic leaves,” she answered."
],
[
"Yo quería quedarme a mirar, pero la abuela me mandó a casa de mi madre. «Abuela, por favor, déjame ver cómo lo preparas…». «No seas cabezota, niña. Haz lo que te digo», insistió. Me fui corriendo.",
"我想留下来看，可是奶奶叫我去妈妈那儿。“奶奶，求你了，让我看看你怎么弄……”“别那么倔，孩子，听我的话。”她坚持说。我只好跑开了。",
"I wanted to stay and watch, but Grandma sent me to my mother's house. “Grandma, please, let me see how you prepare it…” “Don't be stubborn, child. Do as I tell you,” she insisted. I ran off."
],
[
"Cuando volví, la abuela estaba sentada fuera, pero no había ni cesta ni plátanos. «Abuela, ¿dónde están los plátanos?». Y ella solo me respondió: «Están en mi lugar mágico». ¡Qué decepción!",
"我回来时，奶奶坐在外面，篮子和香蕉都不见了。“奶奶，香蕉在哪儿？”她只回答：“在我的神奇地方。”真让人失望！",
"When I came back, Grandma was sitting outside, but there was no basket and no bananas. “Grandma, where are the bananas?” And she only answered: “They're in my magic place.” How disappointing!"
],
[
"Dos días después, la abuela me pidió que fuera a su habitación a por su bastón. Al abrir la puerta, noté un olor muy fuerte a plátano maduro. ¡Allí estaba la cesta mágica, escondida debajo de una manta vieja!",
"两天后，奶奶让我去她房间拿拐杖。一开门，我就闻到浓浓的熟香蕉味。神奇篮子就在那儿，藏在一条旧毯子下面！",
"Two days later, Grandma asked me to go to her room to fetch her walking stick. When I opened the door, I noticed a very strong smell of ripe bananas. There was the magic basket, hidden under an old blanket!"
],
[
"De repente oí la voz de la abuela: «¿Qué estás haciendo? ¡Date prisa y tráeme el bastón!». Se lo llevé corriendo. «¿Por qué sonríes?», me preguntó. Entonces me di cuenta de que todavía estaba sonriendo.",
"突然我听到奶奶的声音：“你在干什么？快把拐杖拿来！”我赶紧跑着送过去。“你笑什么？”她问。这时我才发现自己还在笑。",
"Suddenly I heard Grandma's voice: “What are you doing? Hurry up and bring me the stick!” I ran to take it to her. “Why are you smiling?” she asked me. Then I realised that I was still smiling."
],
[
"Al día siguiente, la abuela vino a visitar a mi madre, y yo corrí a su casa. Cogí un plátano, lo escondí en mi vestido y me lo comí detrás de la casa. Era el plátano más dulce que había probado en mi vida.",
"第二天，奶奶来看我妈妈，我就跑到她家。我拿了一根香蕉，藏在裙子里，在屋后吃掉了。那是我这辈子尝过的最甜的香蕉。",
"The next day, Grandma came to visit my mother, and I ran to her house. I took a banana, hid it in my dress and ate it behind the house. It was the sweetest banana I had ever tasted."
],
[
"Un día más tarde, mientras la abuela recogía verduras, entré de puntillas y cogí cuatro plátanos más. Al salir, la oí toser. Escondí los plátanos debajo del vestido y pasé a su lado como si nada.",
"又过了一天，趁奶奶在摘菜，我踮着脚溜进去，又拿了四根香蕉。出来时，我听到她咳嗽。我把香蕉藏在裙子下，若无其事地从她身边走过。",
"A day later, while Grandma was picking vegetables, I tiptoed in and took four more bananas. On my way out, I heard her cough. I hid the bananas under my dress and walked past her as if nothing had happened."
],
[
"El día siguiente era día de mercado. La abuela siempre vendía allí sus plátanos maduros. Ese día no tuve prisa por visitarla, pero sabía que no podía evitarla para siempre.",
"接下来那天是赶集的日子。奶奶总是把熟香蕉拿去卖。那天我一点也不急着去看她，但我知道，不可能永远躲着她。",
"The following day was market day. Grandma always sold her ripe bananas there. That day I was in no hurry to visit her, but I knew I couldn't avoid her for ever."
],
[
"Aquella noche me llamaron mis padres y mi abuela. Yo sabía por qué. Cuando me fui a dormir, ya había aprendido que nunca más volvería a robar: ni a mi abuela, ni a mis padres, ni a nadie.",
"那天晚上，爸妈和奶奶把我叫了过去。我知道为什么。睡觉的时候，我已经明白，我再也不会偷东西了：不偷奶奶的，不偷爸妈的，也不偷任何人的。",
"That night my parents and my grandmother called me. I knew why. By the time I went to sleep, I had learned that I would never steal again: not from my grandmother, not from my parents, not from anyone."
]
]
}
];
const TEST=[
{
"l": "A1",
"s": "ser",
"q": "Hola, ___ Pablo y tengo diez años.",
"o": [
"soy",
"estoy",
"es"
],
"es": "Hola, soy Pablo y tengo diez años.",
"zh": "你好，我是 Pablo，我十岁。",
"en": "Hi, I'm Pablo and I'm ten.",
"y": "介绍自己是谁，用 ser：yo soy。"
},
{
"l": "A1",
"s": "pron",
"q": "A mí ___ gusta mucho el chocolate.",
"o": [
"me",
"yo",
"mi"
],
"es": "A mí me gusta mucho el chocolate.",
"zh": "我很喜欢巧克力。",
"en": "I like chocolate a lot.",
"y": "“我喜欢”是固定的 me gusta。"
},
{
"l": "A1",
"s": "habla",
"q": "服务员问：«¿Qué quieres beber?» 你回答：",
"o": [
"Un zumo, por favor.",
"Tengo doce años.",
"Muy bien, ¿y tú?"
],
"es": "Un zumo, por favor.",
"zh": "一杯果汁，谢谢。",
"en": "A juice, please.",
"y": "他问你想喝什么，直接说饮料名字加 por favor。"
},
{
"l": "A1",
"s": "oido",
"q": "听一听，现在几点？",
"o": [
"3:30",
"2:30",
"3:15"
],
"es": "Son las tres y media.",
"zh": "现在三点半。",
"en": "It's half past three.",
"y": "y media 是“半”。"
},
{
"l": "A2",
"s": "pas",
"q": "Ayer ___ al cine con mis primos.",
"o": [
"fui",
"voy",
"iré"
],
"es": "Ayer fui al cine con mis primos.",
"zh": "昨天我和表兄弟姐妹去看电影了。",
"en": "Yesterday I went to the cinema with my cousins.",
"y": "ayer（昨天）要用过去时 fui。"
},
{
"l": "A2",
"s": "pron",
"q": "¿Los deberes? Ya ___ he hecho.",
"o": [
"los",
"les",
"las"
],
"es": "¿Los deberes? Ya los he hecho.",
"zh": "作业？我已经做完了。",
"en": "Homework? I've already done it.",
"y": "los deberes 是阳性复数，直接宾语代词用 los。"
},
{
"l": "A2",
"s": "ser",
"q": "Mi madre ___ en la cocina ahora.",
"o": [
"está",
"es",
"hay"
],
"es": "Mi madre está en la cocina ahora.",
"zh": "我妈妈现在在厨房。",
"en": "My mother is in the kitchen now.",
"y": "说人或东西在哪里，用 estar。"
},
{
"l": "A2",
"s": "cond",
"q": "Mañana ___ a visitar a mis abuelos.",
"o": [
"vamos",
"fuimos",
"íbamos"
],
"es": "Mañana vamos a visitar a mis abuelos.",
"zh": "明天我们要去看爷爷奶奶。",
"en": "Tomorrow we're going to visit my grandparents.",
"y": "ir a + 动词原形表示将要做的事；mañana 不能配过去时。"
},
{
"l": "A2",
"s": "oido",
"q": "听一听，火车几点开？",
"o": [
"4:45",
"5:15",
"5:45"
],
"es": "El tren sale a las cinco menos cuarto de la vía dos.",
"zh": "火车四点四十五分从二号轨道出发。",
"en": "The train leaves at quarter to five from track two.",
"y": "las cinco menos cuarto 是差一刻五点。"
},
{
"l": "B1",
"s": "pas",
"q": "Cuando llegué a casa, mi hermano ___ la tele.",
"o": [
"estaba viendo",
"ve",
"ha visto"
],
"es": "Cuando llegué a casa, mi hermano estaba viendo la tele.",
"zh": "我到家时，哥哥正在看电视。",
"en": "When I got home, my brother was watching TV.",
"y": "另一件事发生时“正在进行”的背景，用 estaba + -ndo。"
},
{
"l": "B1",
"s": "subj",
"q": "No creo que Marta ___ hoy.",
"o": [
"venga",
"viene",
"vendrá"
],
"es": "No creo que Marta venga hoy.",
"zh": "我觉得 Marta 今天不会来。",
"en": "I don't think Marta is coming today.",
"y": "no creo que 后面用虚拟式。"
},
{
"l": "B1",
"s": "cond",
"q": "Si ___ tiempo, iremos a la playa.",
"o": [
"tenemos",
"tendremos",
"tengamos"
],
"es": "Si tenemos tiempo, iremos a la playa.",
"zh": "如果有时间，我们就去海边。",
"en": "If we have time, we'll go to the beach.",
"y": "可能发生的条件：si + 现在时，后面用将来时。"
},
{
"l": "B1",
"s": "pron",
"q": "¿Le has dado el libro a Ana? Sí, ya ___ he dado.",
"o": [
"se lo",
"le lo",
"se la"
],
"es": "¿Le has dado el libro a Ana? Sí, ya se lo he dado.",
"zh": "你把书给 Ana 了吗？给了，我已经给她了。",
"en": "Have you given Ana the book? Yes, I've already given it to her.",
"y": "le 遇到 lo 要变成 se：se lo；libro 是阳性。"
},
{
"l": "B1",
"s": "habla",
"q": "朋友请你去玩，你想去但去不了。最自然的说法是：",
"o": [
"Me encantaría, pero hoy no puedo.",
"No quiero ir a tu casa.",
"Me encanta, pero hoy no podía."
],
"es": "Me encantaría, pero hoy no puedo.",
"zh": "我很想去，可是今天不行。",
"en": "I'd love to, but I can't today.",
"y": "先用 me encantaría 表示很想去，再说原因，既礼貌又自然。"
},
{
"l": "B1",
"s": "oido",
"q": "听一听，他们最后做了什么？",
"o": [
"在家玩牌",
"去了游泳池",
"在雨里散步"
],
"es": "Quería ir a la piscina, pero como llovía, al final nos quedamos en casa jugando a las cartas.",
"zh": "我本来想去游泳池，但是下雨了，最后我们待在家里玩牌。",
"en": "I wanted to go to the pool, but since it was raining, in the end we stayed at home playing cards.",
"y": "关键在 al final（最后）：nos quedamos en casa。"
},
{
"l": "B2",
"s": "pas",
"q": "Ayer, cuando llegamos al cine, la película ya ___.",
"o": [
"había empezado",
"ha empezado",
"empieza"
],
"es": "Ayer, cuando llegamos al cine, la película ya había empezado.",
"zh": "昨天我们到电影院时，电影已经开始了。",
"en": "Yesterday, when we got to the cinema, the film had already started.",
"y": "比过去还要早的事，用 había + 过去分词。"
},
{
"l": "B2",
"s": "subj",
"q": "Me pidió que le ___ a buscar al perro.",
"o": [
"ayudara",
"ayudaría",
"ayudaba"
],
"es": "Me pidió que le ayudara a buscar al perro.",
"zh": "他请我帮他找狗。",
"en": "He asked me to help him look for the dog.",
"y": "pidió 是过去时，后面的虚拟式也用过去：ayudara。"
},
{
"l": "B2",
"s": "cond",
"q": "Si lo hubiera sabido, no ___ venido.",
"o": [
"habría",
"había",
"haya"
],
"es": "Si lo hubiera sabido, no habría venido.",
"zh": "早知道的话，我就不来了。",
"en": "If I'd known, I wouldn't have come.",
"y": "过去没有发生的假设：Si hubiera…, habría…"
},
{
"l": "B2",
"s": "ser",
"q": "La puerta ya ___ cerrada cuando llegamos.",
"o": [
"estaba",
"era",
"fue"
],
"es": "La puerta ya estaba cerrada cuando llegamos.",
"zh": "我们到的时候，门已经关着了。",
"en": "The door was already closed when we arrived.",
"y": "说动作完成后的状态，用 estar + 过去分词。"
},
{
"l": "B2",
"s": "habla",
"q": "朋友说：«Se me pasó llamarte.» 意思是：",
"o": [
"他忘了给你打电话",
"他经过了你家门口",
"他正在给你打电话"
],
"es": "Se me pasó llamarte.",
"zh": "我忘了给你打电话。",
"en": "I forgot to call you.",
"y": "se me pasó + 动词原形，口语里表示“我忘了做……”。"
}
];
const DRILLS={
"pas": [
{
"l": "A2",
"s": "pas",
"q": "El verano pasado ___ a Valencia en tren.",
"o": [
"fuimos",
"vamos",
"iremos"
],
"es": "El verano pasado fuimos a Valencia en tren.",
"zh": "去年夏天我们坐火车去了瓦伦西亚。",
"en": "Last summer we went to Valencia by train.",
"y": "el verano pasado 是已经过去的时间，用 fuimos。"
},
{
"l": "A2",
"s": "pas",
"q": "Anoche ___ una pizza muy grande.",
"o": [
"comí",
"como",
"comeré"
],
"es": "Anoche comí una pizza muy grande.",
"zh": "昨晚我吃了一个很大的披萨。",
"en": "Last night I ate a very big pizza.",
"y": "anoche（昨晚）配简单过去时。"
},
{
"l": "A2",
"s": "pas",
"q": "Hoy yo ___ mis deberes muy rápido.",
"o": [
"he hecho",
"hizo",
"haciendo"
],
"es": "Hoy yo he hecho mis deberes muy rápido.",
"zh": "今天我很快就做完了作业。",
"en": "Today I've done my homework very quickly.",
"y": "今天之内的事，西班牙人常用 he + 过去分词；hacer 的分词是 hecho。"
},
{
"l": "A2",
"s": "pas",
"q": "De pequeño, Luis siempre ___ con sus coches.",
"o": [
"jugaba",
"jugará",
"jugar"
],
"es": "De pequeño, Luis siempre jugaba con sus coches.",
"zh": "Luis 小时候总是玩小汽车。",
"en": "When he was little, Luis always played with his cars.",
"y": "小时候的习惯用 -aba / -ía：jugaba。"
},
{
"l": "B1",
"s": "pas",
"q": "Estaba durmiendo cuando ___ el teléfono.",
"o": [
"sonó",
"sonaba",
"suena"
],
"es": "Estaba durmiendo cuando sonó el teléfono.",
"zh": "我正在睡觉，电话突然响了。",
"en": "I was sleeping when the phone rang.",
"y": "打断背景的突发事件，用简单过去时 sonó。"
},
{
"l": "B1",
"s": "pas",
"q": "Antes ___ en un pueblo, pero ahora vivimos en la ciudad.",
"o": [
"vivíamos",
"vivamos",
"viviremos"
],
"es": "Antes vivíamos en un pueblo, pero ahora vivimos en la ciudad.",
"zh": "以前我们住在村子里，现在住在城里。",
"en": "We used to live in a village, but now we live in the city.",
"y": "antes 说的是以前长期的情况，用 vivíamos。"
},
{
"l": "B1",
"s": "pas",
"q": "Todavía no ___ nunca en avión.",
"o": [
"he viajado",
"viajaba",
"viajaré"
],
"es": "Todavía no he viajado nunca en avión.",
"zh": "我还从没坐过飞机。",
"en": "I've never travelled by plane yet.",
"y": "到现在为止的经历，用 he + 过去分词。"
},
{
"l": "B1",
"s": "pas",
"q": "Como ___ mucho frío, nos volvimos a casa.",
"o": [
"hacía",
"haga",
"hará"
],
"es": "Como hacía mucho frío, nos volvimos a casa.",
"zh": "因为天气很冷，我们就回家了。",
"en": "Since it was very cold, we went back home.",
"y": "天气是背景，用 hacía；做出的决定用 volvimos。"
},
{
"l": "B2",
"s": "pas",
"q": "No tenía hambre porque ya ___.",
"o": [
"había comido",
"he comido",
"comería"
],
"es": "No tenía hambre porque ya había comido.",
"zh": "我不饿，因为已经吃过了。",
"en": "I wasn't hungry because I had already eaten.",
"y": "吃饭发生在“不饿”之前，用 había comido。"
},
{
"l": "B2",
"s": "pas",
"q": "Me dijo que ___ al día siguiente.",
"o": [
"vendría",
"vendré",
"ha venido"
],
"es": "Me dijo que vendría al día siguiente.",
"zh": "他告诉我第二天会来。",
"en": "He told me he would come the next day.",
"y": "转述过去说的“将来”，用条件式 vendría。"
},
{
"l": "B2",
"s": "pas",
"q": "Mientras yo ___ la mesa, él fregaba los platos.",
"o": [
"ponía",
"puse",
"he puesto"
],
"es": "Mientras yo ponía la mesa, él fregaba los platos.",
"zh": "我摆餐具的时候，他在洗碗。",
"en": "While I was laying the table, he was washing the dishes.",
"y": "两件事同时持续，两边都用 -ía / -aba。"
},
{
"l": "B2",
"s": "pas",
"q": "Era la primera vez que ___ el mar.",
"o": [
"veía",
"veré",
"haya visto"
],
"es": "Era la primera vez que veía el mar.",
"zh": "那是我第一次看到大海。",
"en": "It was the first time I had seen the sea.",
"y": "era la primera vez que 后面用 veía 或 había visto。"
}
],
"subj": [
{
"l": "A2",
"s": "subj",
"q": "Quiero que me ___ al parque.",
"o": [
"lleves",
"llevas",
"llevar"
],
"es": "Quiero que me lleves al parque.",
"zh": "我想让你带我去公园。",
"en": "I want you to take me to the park.",
"y": "想让“别人”做事：querer que + 虚拟式。"
},
{
"l": "A2",
"s": "subj",
"q": "¡Que ___ un buen día!",
"o": [
"tengas",
"tienes",
"tener"
],
"es": "¡Que tengas un buen día!",
"zh": "祝你今天愉快！",
"en": "Have a nice day!",
"y": "祝福的话用 que + 虚拟式。"
},
{
"l": "A2",
"s": "subj",
"q": "No ___ tarde, por favor.",
"o": [
"llegues",
"llegas",
"llegar"
],
"es": "No llegues tarde, por favor.",
"zh": "请不要迟到。",
"en": "Don't be late, please.",
"y": "否定命令用虚拟式：no llegues。"
},
{
"l": "A2",
"s": "subj",
"q": "Quiero ___ al cine contigo.",
"o": [
"ir",
"que voy",
"vaya"
],
"es": "Quiero ir al cine contigo.",
"zh": "我想和你一起去看电影。",
"en": "I want to go to the cinema with you.",
"y": "自己想自己做，直接用动词原形，不要 que。"
},
{
"l": "B1",
"s": "subj",
"q": "Es importante que ___ mucha agua.",
"o": [
"bebas",
"bebes",
"beberás"
],
"es": "Es importante que bebas mucha agua.",
"zh": "多喝水很重要。",
"en": "It's important that you drink a lot of water.",
"y": "es importante que 后面用虚拟式。"
},
{
"l": "B1",
"s": "subj",
"q": "Cuando ___ mayor, quiero ser piloto.",
"o": [
"sea",
"soy",
"seré"
],
"es": "Cuando sea mayor, quiero ser piloto.",
"zh": "等我长大了，我想当飞行员。",
"en": "When I grow up, I want to be a pilot.",
"y": "将来的“等到……时”，cuando + 虚拟式。"
},
{
"l": "B1",
"s": "subj",
"q": "Te lo explico para que lo ___ mejor.",
"o": [
"entiendas",
"entiendes",
"entender"
],
"es": "Te lo explico para que lo entiendas mejor.",
"zh": "我给你解释，好让你更明白。",
"en": "I'll explain it to you so that you understand it better.",
"y": "para que 后面永远用虚拟式。"
},
{
"l": "B1",
"s": "subj",
"q": "Me alegro de que ___ aquí.",
"o": [
"estés",
"estás",
"estar"
],
"es": "Me alegro de que estés aquí.",
"zh": "很高兴你在这里。",
"en": "I'm glad you're here.",
"y": "对别人的事表达感情，用虚拟式。"
},
{
"l": "B2",
"s": "subj",
"q": "Quería que me ___ la verdad.",
"o": [
"dijeras",
"digas",
"decías"
],
"es": "Quería que me dijeras la verdad.",
"zh": "我当时想让你告诉我实话。",
"en": "I wanted you to tell me the truth.",
"y": "主句是过去时，虚拟式也用过去：dijeras。"
},
{
"l": "B2",
"s": "subj",
"q": "Aunque ___ mañana, iremos de excursión.",
"o": [
"llueva",
"llover",
"llovería"
],
"es": "Aunque llueva mañana, iremos de excursión.",
"zh": "就算明天下雨，我们也去郊游。",
"en": "Even if it rains tomorrow, we'll go on the trip.",
"y": "“就算……”还不确定的事，aunque + 虚拟式。"
},
{
"l": "B2",
"s": "subj",
"q": "No conozco a nadie que ___ cinco idiomas.",
"o": [
"hable",
"habla",
"hablará"
],
"es": "No conozco a nadie que hable cinco idiomas.",
"zh": "我不认识会说五种语言的人。",
"en": "I don't know anyone who speaks five languages.",
"y": "描述不存在或不确定的人，用虚拟式。"
},
{
"l": "B2",
"s": "subj",
"q": "¡Ojalá ___ más vacaciones!",
"o": [
"tuviéramos",
"tenemos",
"tendríamos"
],
"es": "¡Ojalá tuviéramos más vacaciones!",
"zh": "要是假期再多一点就好了！",
"en": "If only we had more holidays!",
"y": "ojalá + tuviéramos 表示很难实现的愿望。"
}
],
"pron": [
{
"l": "A2",
"s": "pron",
"q": "A mis hermanos ___ gusta el fútbol.",
"o": [
"les",
"los",
"se"
],
"es": "A mis hermanos les gusta el fútbol.",
"zh": "我的兄弟们喜欢足球。",
"en": "My brothers like football.",
"y": "“他们喜欢”是 les gusta。"
},
{
"l": "A2",
"s": "pron",
"q": "¿La mochila? No ___ encuentro.",
"o": [
"la",
"lo",
"le"
],
"es": "¿La mochila? No la encuentro.",
"zh": "书包？我找不到。",
"en": "My backpack? I can't find it.",
"y": "mochila 是阴性单数，用 la。"
},
{
"l": "A2",
"s": "pron",
"q": "Me ___ las películas de dragones.",
"o": [
"gustan",
"gusta",
"gusto"
],
"es": "Me gustan las películas de dragones.",
"zh": "我喜欢有龙的电影。",
"en": "I like films about dragons.",
"y": "películas 是复数，用 gustan。"
},
{
"l": "A2",
"s": "pron",
"q": "Esta tarde ___ llamo por teléfono, ¿vale?",
"o": [
"te",
"tú",
"ti"
],
"es": "Esta tarde te llamo por teléfono, ¿vale?",
"zh": "今天下午我给你打电话，好吗？",
"en": "I'll call you this afternoon, OK?",
"y": "动词前面用 te；ti 只跟在介词后面。"
},
{
"l": "B1",
"s": "pron",
"q": "¿Me dejas tu boli? Claro, ___ dejo.",
"o": [
"te lo",
"lo te",
"te la"
],
"es": "¿Me dejas tu boli? Claro, te lo dejo.",
"zh": "能借我你的圆珠笔吗？当然，借给你。",
"en": "Will you lend me your pen? Sure, I'll lend it to you.",
"y": "顺序是“给谁 + 什么”：te lo；boli 是阳性。"
},
{
"l": "B1",
"s": "pron",
"q": "Quiero comprar esos zapatos. Quiero ___ hoy.",
"o": [
"comprarlos",
"los comprar",
"comprarles"
],
"es": "Quiero comprar esos zapatos. Quiero comprarlos hoy.",
"zh": "我想买那双鞋。我想今天就买。",
"en": "I want to buy those shoes. I want to buy them today.",
"y": "代词可以连在动词原形后面：comprarlos。"
},
{
"l": "B1",
"s": "pron",
"q": "A Lucía ___ duelen los pies.",
"o": [
"le",
"la",
"se"
],
"es": "A Lucía le duelen los pies.",
"zh": "Lucía 脚疼。",
"en": "Lucía's feet hurt.",
"y": "doler 和 gustar 一样：le duelen。"
},
{
"l": "B1",
"s": "pron",
"q": "¡Cuidado! El plato quema: no ___ toques.",
"o": [
"lo",
"le",
"la"
],
"es": "¡Cuidado! El plato quema: no lo toques.",
"zh": "小心！盘子很烫，别碰它。",
"en": "Careful! The plate is hot: don't touch it.",
"y": "plato 是阳性；否定命令里代词放在动词前。"
},
{
"l": "B2",
"s": "pron",
"q": "Se ___ cayó el vaso de las manos.",
"o": [
"me",
"yo",
"mi"
],
"es": "Se me cayó el vaso de las manos.",
"zh": "杯子从我手里掉了下去。",
"en": "The glass slipped out of my hands.",
"y": "se me cayó 表示“不小心掉了”，不是故意的。"
},
{
"l": "B2",
"s": "pron",
"q": "A Pedro el regalo ___ di ayer.",
"o": [
"se lo",
"le lo",
"lo le"
],
"es": "A Pedro el regalo se lo di ayer.",
"zh": "那个礼物我昨天给 Pedro 了。",
"en": "I gave Pedro the present yesterday.",
"y": "le + lo 要变成 se lo。"
},
{
"l": "B2",
"s": "pron",
"q": "Lo ___ más me gusta es leer.",
"o": [
"que",
"cual",
"quien"
],
"es": "Lo que más me gusta es leer.",
"zh": "我最喜欢的事是读书。",
"en": "What I like most is reading.",
"y": "“……的事”是 lo que。"
},
{
"l": "B2",
"s": "pron",
"q": "Ese es el chico con ___ juego al bádminton.",
"o": [
"el que",
"que él",
"cual"
],
"es": "Ese es el chico con el que juego al bádminton.",
"zh": "那就是和我一起打羽毛球的男孩。",
"en": "That's the boy I play badminton with.",
"y": "介词 con 后面用 el que 或 quien。"
}
],
"ser": [
{
"l": "A2",
"s": "ser",
"q": "La sopa ___ muy caliente. ¡Cuidado!",
"o": [
"está",
"es",
"hay"
],
"es": "La sopa está muy caliente. ¡Cuidado!",
"zh": "汤很烫，小心！",
"en": "The soup is very hot. Careful!",
"y": "现在的状态用 estar。"
},
{
"l": "A2",
"s": "ser",
"q": "Mi profesora ___ muy simpática.",
"o": [
"es",
"está",
"tiene"
],
"es": "Mi profesora es muy simpática.",
"zh": "我的老师人很好。",
"en": "My teacher is very nice.",
"y": "人的性格用 ser。"
},
{
"l": "A2",
"s": "ser",
"q": "En mi calle ___ dos parques.",
"o": [
"hay",
"están",
"son"
],
"es": "En mi calle hay dos parques.",
"zh": "我家那条街有两个公园。",
"en": "There are two parks on my street.",
"y": "“有”某样东西，用 hay。"
},
{
"l": "A2",
"s": "ser",
"q": "Voy al colegio ___ autobús.",
"o": [
"en",
"con",
"por"
],
"es": "Voy al colegio en autobús.",
"zh": "我坐公交车去学校。",
"en": "I go to school by bus.",
"y": "坐交通工具用 en。"
},
{
"l": "B1",
"s": "ser",
"q": "Este regalo es ___ mi abuela.",
"o": [
"para",
"por",
"a"
],
"es": "Este regalo es para mi abuela.",
"zh": "这个礼物是给奶奶的。",
"en": "This present is for my grandmother.",
"y": "“给谁的”用 para。"
},
{
"l": "B1",
"s": "ser",
"q": "Gracias ___ invitarme a tu fiesta.",
"o": [
"por",
"para",
"de"
],
"es": "Gracias por invitarme a tu fiesta.",
"zh": "谢谢你请我参加派对。",
"en": "Thank you for inviting me to your party.",
"y": "感谢的原因用 por。"
},
{
"l": "B1",
"s": "ser",
"q": "El concierto ___ en el teatro del colegio.",
"o": [
"es",
"está",
"hay"
],
"es": "El concierto es en el teatro del colegio.",
"zh": "音乐会在学校剧场举行。",
"en": "The concert is in the school theatre.",
"y": "活动“在哪儿举行”用 ser，这是个特别的例外！"
},
{
"l": "B1",
"s": "ser",
"q": "¿Estáis ___? Nos vamos ya.",
"o": [
"listos",
"listo",
"inteligentes"
],
"es": "¿Estáis listos? Nos vamos ya.",
"zh": "你们准备好了吗？我们要走了。",
"en": "Are you ready? We're leaving now.",
"y": "estar listo 是“准备好了”，ser listo 是“聪明”。"
},
{
"l": "B2",
"s": "ser",
"q": "El puente ___ construido hace cien años.",
"o": [
"fue",
"estuvo",
"estaba"
],
"es": "El puente fue construido hace cien años.",
"zh": "这座桥是一百年前建的。",
"en": "The bridge was built a hundred years ago.",
"y": "被动的动作用 ser + 过去分词。"
},
{
"l": "B2",
"s": "ser",
"q": "Caminamos ___ el bosque durante dos horas.",
"o": [
"por",
"para",
"a"
],
"es": "Caminamos por el bosque durante dos horas.",
"zh": "我们在森林里走了两个小时。",
"en": "We walked through the forest for two hours.",
"y": "在一个地方穿行，用 por。"
},
{
"l": "B2",
"s": "ser",
"q": "___ ser tan joven, sabe muchísimo.",
"o": [
"Para",
"Por",
"A"
],
"es": "Para ser tan joven, sabe muchísimo.",
"zh": "他年纪这么小，懂得真多。",
"en": "For someone so young, he knows a lot.",
"y": "para ser… 表示“就……来说”。"
},
{
"l": "B2",
"s": "ser",
"q": "Los trabajos ya ___ corregidos.",
"o": [
"están",
"son",
"hay"
],
"es": "Los trabajos ya están corregidos.",
"zh": "作业已经批改好了。",
"en": "The assignments are already marked.",
"y": "已经完成的结果，用 estar + 过去分词。"
}
],
"cond": [
{
"l": "A2",
"s": "cond",
"q": "El sábado que viene ___ a jugar al tenis.",
"o": [
"voy",
"fui",
"vaya"
],
"es": "El sábado que viene voy a jugar al tenis.",
"zh": "下星期六我要去打网球。",
"en": "Next Saturday I'm going to play tennis.",
"y": "ir a + 动词原形表示计划。"
},
{
"l": "A2",
"s": "cond",
"q": "Si llueve, ___ en casa.",
"o": [
"nos quedamos",
"nos quedábamos",
"nos quedáramos"
],
"es": "Si llueve, nos quedamos en casa.",
"zh": "如果下雨，我们就待在家里。",
"en": "If it rains, we stay at home.",
"y": "si + 现在时，后面也可以用现在时。"
},
{
"l": "A2",
"s": "cond",
"q": "Creo que mañana ___ sol.",
"o": [
"hará",
"hizo",
"hacer"
],
"es": "Creo que mañana hará sol.",
"zh": "我觉得明天会出太阳。",
"en": "I think it will be sunny tomorrow.",
"y": "说预测用将来时：hará sol。"
},
{
"l": "A2",
"s": "cond",
"q": "¿Te ___ venir conmigo?",
"o": [
"gustaría",
"gustas",
"gustar"
],
"es": "¿Te gustaría venir conmigo?",
"zh": "你想和我一起去吗？",
"en": "Would you like to come with me?",
"y": "有礼貌的邀请：¿te gustaría…?"
},
{
"l": "B1",
"s": "cond",
"q": "Si estudias un poco cada día, ___ el examen.",
"o": [
"aprobarás",
"aprobabas",
"aprobaras"
],
"es": "Si estudias un poco cada día, aprobarás el examen.",
"zh": "如果你每天学一点，就会通过考试。",
"en": "If you study a little every day, you'll pass the exam.",
"y": "si + 现在时，结果用将来时。"
},
{
"l": "B1",
"s": "cond",
"q": "Yo en tu lugar ___ con ella.",
"o": [
"hablaría",
"hable",
"hablé"
],
"es": "Yo en tu lugar hablaría con ella.",
"zh": "我要是你，就会和她谈谈。",
"en": "If I were you, I'd talk to her.",
"y": "给建议用条件式：hablaría。"
},
{
"l": "B1",
"s": "cond",
"q": "¿___ abrir la ventana, por favor?",
"o": [
"Podrías",
"Pudiste",
"Puedas"
],
"es": "¿Podrías abrir la ventana, por favor?",
"zh": "你能开一下窗吗？",
"en": "Could you open the window, please?",
"y": "客气的请求用 podrías。"
},
{
"l": "B1",
"s": "cond",
"q": "Si no te das prisa, ___ el autobús.",
"o": [
"perderás",
"perdías",
"perdieras"
],
"es": "Si no te das prisa, perderás el autobús.",
"zh": "你再不快点，就赶不上公交车了。",
"en": "If you don't hurry, you'll miss the bus.",
"y": "警告也是条件句：si + 现在时，+ 将来时。"
},
{
"l": "B2",
"s": "cond",
"q": "Si ___ alas, volaría a tu casa.",
"o": [
"tuviera",
"tengo",
"tendría"
],
"es": "Si tuviera alas, volaría a tu casa.",
"zh": "如果我有翅膀，就飞到你家去。",
"en": "If I had wings, I'd fly to your house.",
"y": "不真实的假设：si + tuviera，结果用条件式。"
},
{
"l": "B2",
"s": "cond",
"q": "Si hubieras venido, te ___ divertido.",
"o": [
"habrías",
"habías",
"hayas"
],
"es": "Si hubieras venido, te habrías divertido.",
"zh": "你要是来了，一定会玩得很开心。",
"en": "If you had come, you would have had fun.",
"y": "过去没有发生的事：Si hubieras…, habrías…"
},
{
"l": "B2",
"s": "cond",
"q": "¿Qué ___ si te tocara la lotería?",
"o": [
"harías",
"harás",
"hiciste"
],
"es": "¿Qué harías si te tocara la lotería?",
"zh": "如果你中了彩票，会做什么？",
"en": "What would you do if you won the lottery?",
"y": "tocara 是不真实的假设，问句用条件式 harías。"
},
{
"l": "B2",
"s": "cond",
"q": "Llévate el paraguas por si ___.",
"o": [
"llueve",
"lloverá",
"llover"
],
"es": "Llévate el paraguas por si llueve.",
"zh": "带上雨伞，以防下雨。",
"en": "Take the umbrella in case it rains.",
"y": "por si（以防）后面用现在时。"
}
],
"habla": [
{
"l": "A2",
"s": "habla",
"q": "你不小心踩了别人的脚，说：",
"o": [
"¡Perdón! ¿Estás bien?",
"¡De nada!",
"¡Salud!"
],
"es": "¡Perdón! ¿Estás bien?",
"zh": "对不起！你没事吧？",
"en": "Sorry! Are you OK?",
"y": "道歉用 perdón 或 lo siento；salud 是别人打喷嚏时说的。"
},
{
"l": "A2",
"s": "habla",
"q": "朋友说：«¿Quedamos a las cinco?» 你同意：",
"o": [
"Vale, nos vemos allí.",
"Son las cinco.",
"Tengo cinco."
],
"es": "Vale, nos vemos allí.",
"zh": "好，到时候见。",
"en": "OK, see you there.",
"y": "vale 就是“好的”。"
},
{
"l": "A2",
"s": "habla",
"q": "你没听懂老师的话，说：",
"o": [
"Perdón, no lo he entendido.",
"No me gusta.",
"No, gracias."
],
"es": "Perdón, no lo he entendido.",
"zh": "不好意思，我没听懂。",
"en": "Sorry, I didn't understand that.",
"y": "直接说没听懂，老师会很乐意再讲一遍。"
},
{
"l": "A2",
"s": "habla",
"q": "同学明天有考试，你对他说：",
"o": [
"¡Mucha suerte!",
"¡Buen provecho!",
"¡Felicidades!"
],
"es": "¡Mucha suerte!",
"zh": "祝你好运！",
"en": "Good luck!",
"y": "buen provecho 是吃饭时说的，felicidades 是祝贺。"
},
{
"l": "B1",
"s": "habla",
"q": "朋友说他的狗丢了，你说：",
"o": [
"¡Qué pena! ¿Puedo ayudarte a buscarlo?",
"¡Qué guay! ¿Y cómo se llama?",
"Me da igual."
],
"es": "¡Qué pena! ¿Puedo ayudarte a buscarlo?",
"zh": "太遗憾了！我可以帮你找吗？",
"en": "What a shame! Can I help you look for him?",
"y": "先表示同情，再主动帮忙。"
},
{
"l": "B1",
"s": "habla",
"q": "你不同意朋友的看法，礼貌地说：",
"o": [
"Ya, pero yo lo veo de otra manera.",
"Estás loco.",
"Sí, exactamente."
],
"es": "Ya, pero yo lo veo de otra manera.",
"zh": "嗯，不过我的看法不一样。",
"en": "Right, but I see it differently.",
"y": "ya, pero… 先表示听到了，再说不同意见。"
},
{
"l": "B1",
"s": "habla",
"q": "你想打断大人说话，先说：",
"o": [
"Perdona que te interrumpa, pero…",
"¡Cállate un momento!",
"¿Qué haces aquí?"
],
"es": "Perdona que te interrumpa, pero es importante.",
"zh": "抱歉打断你，不过这很重要。",
"en": "Sorry to interrupt you, but it's important.",
"y": "perdona que + 虚拟式，是打断别人的礼貌说法。"
},
{
"l": "B1",
"s": "habla",
"q": "朋友一直犹豫选哪部电影，你都可以，说：",
"o": [
"Me da igual, elige tú.",
"No me gusta nada.",
"Me da miedo, elige tú."
],
"es": "Me da igual, elige tú.",
"zh": "我都行，你选吧。",
"en": "I don't mind, you choose.",
"y": "me da igual 是“我无所谓”，me da miedo 是“我害怕”。"
},
{
"l": "B2",
"s": "habla",
"q": "«Está lloviendo a cántaros» 的意思是：",
"o": [
"下着倾盆大雨",
"只下了几滴雨",
"雨刚刚停了"
],
"es": "Está lloviendo a cántaros.",
"zh": "正下着倾盆大雨。",
"en": "It's pouring with rain.",
"y": "cántaro 是大水罐，雨像从水罐里倒出来一样。"
},
{
"l": "B2",
"s": "habla",
"q": "«Me has pillado» 的意思是：",
"o": [
"被你发现了",
"你帮了我",
"你弄疼我了"
],
"es": "Me has pillado.",
"zh": "被你发现了。",
"en": "You've caught me.",
"y": "pillar 是“抓住”，做小动作被看到时就这么说。"
},
{
"l": "B2",
"s": "habla",
"q": "«Se me hace la boca agua» 是在说：",
"o": [
"看起来太好吃了",
"我口渴得不行",
"我不想说话"
],
"es": "Se me hace la boca agua.",
"zh": "我都流口水了。",
"en": "My mouth is watering.",
"y": "字面是“嘴里变成水”，就是馋得流口水。"
},
{
"l": "B2",
"s": "habla",
"q": "朋友说 «No te cortes»，他想让你：",
"o": [
"别不好意思",
"别受伤",
"别剪头发"
],
"es": "No te cortes, coge otro trozo.",
"zh": "别不好意思，再拿一块。",
"en": "Don't be shy, have another piece.",
"y": "cortarse 在口语里是“害羞、不好意思”。"
}
],
"oido": [
{
"l": "A2",
"s": "oido",
"q": "听一听，他想买什么？",
"o": [
"两公斤苹果",
"两公斤橙子",
"十二个苹果"
],
"es": "Quería dos kilos de manzanas, por favor.",
"zh": "我想要两公斤苹果。",
"en": "I'd like two kilos of apples, please.",
"y": "dos kilos 是两公斤，manzanas 是苹果。"
},
{
"l": "A2",
"s": "oido",
"q": "听一听，图书馆在哪儿？",
"o": [
"银行对面",
"银行旁边",
"银行后面"
],
"es": "La biblioteca está enfrente del banco.",
"zh": "图书馆在银行对面。",
"en": "The library is opposite the bank.",
"y": "enfrente de 是“对面”，al lado de 才是“旁边”。"
},
{
"l": "A2",
"s": "oido",
"q": "听一听，生日是哪天？",
"o": [
"6 月 15 日",
"7 月 15 日",
"6 月 5 日"
],
"es": "Mi cumpleaños es el quince de junio.",
"zh": "我的生日是六月十五日。",
"en": "My birthday is on the fifteenth of June.",
"y": "junio 是六月，julio 是七月，很容易听混。"
},
{
"l": "A2",
"s": "oido",
"q": "听一听，她为什么不去？",
"o": [
"要学习",
"生病了",
"没有钱"
],
"es": "No puedo ir al parque porque tengo que estudiar.",
"zh": "我不能去公园，因为得学习。",
"en": "I can't go to the park because I have to study.",
"y": "注意 porque 后面的原因。"
},
{
"l": "B1",
"s": "oido",
"q": "听一听，谁做的蛋糕？",
"o": [
"奶奶",
"妈妈",
"他自己"
],
"es": "Mi madre quería comprar la tarta, pero al final la hizo mi abuela.",
"zh": "妈妈本来想买蛋糕，最后是奶奶做的。",
"en": "My mother wanted to buy the cake, but in the end my grandmother made it.",
"y": "quería 只是想过，al final 后面才是真正发生的事。"
},
{
"l": "B1",
"s": "oido",
"q": "听一听，应该先做什么？",
"o": [
"洗手",
"摆餐具",
"叫爸爸"
],
"es": "Antes de poner la mesa, lávate las manos y luego llama a papá.",
"zh": "摆餐具之前先洗手，然后叫爸爸。",
"en": "Before laying the table, wash your hands and then call Dad.",
"y": "antes de 是“在……之前”，所以洗手最先。"
},
{
"l": "B1",
"s": "oido",
"q": "听一听，他觉得电影怎么样？",
"o": [
"开头无聊，结尾很好",
"一直很无聊",
"开头好，结尾差"
],
"es": "La película empieza un poco aburrida, pero el final me encantó.",
"zh": "电影开头有点无聊，但结尾我特别喜欢。",
"en": "The film starts off a bit boring, but I loved the ending.",
"y": "听到 pero，后面往往才是重点。"
},
{
"l": "B1",
"s": "oido",
"q": "听一听，几点见面？",
"o": [
"六点半",
"六点",
"七点"
],
"es": "Habíamos quedado a las seis, pero mejor nos vemos media hora más tarde.",
"zh": "我们本来约了六点，不过还是晚半小时见吧。",
"en": "We'd arranged to meet at six, but let's meet half an hour later instead.",
"y": "六点再加 media hora，就是六点半。"
},
{
"l": "B2",
"s": "oido",
"q": "听一听，他真的去了海边吗？",
"o": [
"没去",
"去了一天",
"正在路上"
],
"es": "Si no hubiera estado enfermo, habría ido a la playa con vosotros.",
"zh": "要不是生病，我就和你们去海边了。",
"en": "If I hadn't been ill, I would have gone to the beach with you.",
"y": "si hubiera… habría… 说的是没有发生的事。"
},
{
"l": "B2",
"s": "oido",
"q": "听一听，说话的人什么态度？",
"o": [
"不太相信",
"非常高兴",
"很生气"
],
"es": "Dice que ha terminado todo en diez minutos, pero me extraña.",
"zh": "他说十分钟就全做完了，可我觉得奇怪。",
"en": "He says he finished everything in ten minutes, but I find that odd.",
"y": "me extraña 是“我觉得奇怪、不太信”。"
},
{
"l": "B2",
"s": "oido",
"q": "听一听，会议怎么了？",
"o": [
"推迟到星期四",
"取消了",
"提前到星期二"
],
"es": "La reunión del martes se ha aplazado hasta el jueves.",
"zh": "星期二的会议推迟到了星期四。",
"en": "Tuesday's meeting has been postponed until Thursday.",
"y": "aplazar 是推迟，cancelar 才是取消。"
},
{
"l": "B2",
"s": "oido",
"q": "听一听，谁没有来？",
"o": [
"只有 Marta",
"所有人",
"除了 Marta 的所有人"
],
"es": "Vinieron todos menos Marta, que se había quedado dormida.",
"zh": "除了 Marta 大家都来了，她睡过头了。",
"en": "Everyone came except Marta, who had overslept.",
"y": "menos 在这里是“除了”。"
}
]
};
