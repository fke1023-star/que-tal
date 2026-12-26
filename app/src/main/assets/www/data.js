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
"id": "cine",
"es": "En la cola del cine",
"zh": "选电影",
"ic": "1F3A5",
"who": "Pablo",
"goal": "商量看什么、说喜好",
"t": [
{
"es": "¿Cuál vemos, la de miedo o la de risa?",
"zh": "我们看哪部，恐怖片还是喜剧？",
"en": "Which one shall we see, the scary one or the funny one?"
},
{
"es": "La de risa. Las de miedo no me dejan dormir.",
"zh": "喜剧。看了恐怖片我睡不着。",
"w": [
[
"El de risa. Los de miedo no me dejan dormir.",
"说的是 la película，用 la de…, las de…"
],
[
"La de risa. Las de miedo no me dejan durmiendo.",
"dejar + 动词原形：no me dejan dormir。"
]
],
"en": "The funny one. Scary ones keep me awake."
},
{
"es": "Vale. ¿Dónde nos sentamos, delante o detrás?",
"zh": "好。我们坐前面还是后面？",
"en": "OK. Where shall we sit, at the front or the back?"
},
{
"es": "Por el medio, si quedan sitios.",
"zh": "中间吧，如果还有位子的话。",
"w": [
[
"Por el miedo, si quedan sitios.",
"miedo 是“害怕”，“中间”是 medio！"
],
[
"Por el medio, si queda sitios.",
"sitios 是复数：quedan。"
]
],
"en": "Around the middle, if there are seats left."
},
{
"es": "Quedan dos. ¿Compramos palomitas?",
"zh": "还有两个。买爆米花吗？",
"en": "There are two left. Shall we buy popcorn?"
},
{
"es": "Sí, unas grandes para los dos, que salen más baratas.",
"zh": "好，买份大的两个人吃，更划算。",
"w": [
[
"Sí, unas grandes para los dos, que salen más baratos.",
"palomitas 是阴性：baratas。"
],
[
"Sí, unas grandes para las dos horas, que salen más baratas.",
"这成了“给两个小时吃”，“给我们俩”是 para los dos。"
]
],
"en": "Yes, a big one for both of us, it works out cheaper."
},
{
"es": "Hecho. ¡Date prisa, que empieza ya!",
"zh": "好。快点，要开始了！",
"en": "Done. Hurry up, it's about to start!"
},
{
"es": "Voy. Pon el móvil en silencio, anda.",
"zh": "来了。把手机调成静音吧。",
"w": [
[
"Voy. Pones el móvil en silencio, anda.",
"叫朋友做事用命令式：pon。"
],
[
"Voy. Pon el móvil en silla, anda.",
"silla 是椅子，静音是 en silencio。"
]
],
"en": "Coming. Go on, put your phone on silent."
}
],
"lv": "B1",
"e": [
[
"¿Cuál vemos?",
"我们看哪个？",
"Which one shall we see?"
],
[
"Sale más barato.",
"这样更划算。",
"It works out cheaper."
],
[
"Si quedan sitios.",
"如果还有位子。",
"If there are seats left."
],
[
"¡Que empieza ya!",
"要开始了！",
"It's about to start!"
]
],
"q": [
[
"¿Qué película has visto últimamente? ¿Te gustó?",
"你最近看了什么电影？喜欢吗？",
"What film have you seen lately? Did you like it?"
],
[
"¿Prefieres ver películas en casa o en el cine? ¿Por qué?",
"你喜欢在家看电影还是去电影院？为什么？",
"Do you prefer watching films at home or at the cinema? Why?"
]
],
"note": "说过的名词不用重复：la película de miedo → la de miedo。注意 medio（中间）和 miedo（害怕）只差一点点。"
},
{
"id": "piscina",
"es": "En la piscina",
"zh": "去游泳池",
"ic": "1F3CA",
"who": "Pablo",
"goal": "催朋友、鼓励、提醒安全",
"t": [
{
"es": "¡Venga, métete ya! ¡El agua está buenísima!",
"zh": "快下来吧！水可舒服了！",
"en": "Come on, get in! The water's lovely!"
},
{
"es": "Espera, que todavía no me he puesto las gafas.",
"zh": "等等，我还没戴泳镜呢。",
"w": [
[
"Espera, que ya no me he puesto las gafas.",
"“还没有”是 todavía no，ya no 是“不再”。"
],
[
"Espera, que todavía no me he puesto los vasos.",
"vasos 是杯子，眼镜/泳镜是 gafas。"
]
],
"en": "Wait, I haven't put my goggles on yet."
},
{
"es": "¿Te atreves a tirarte de cabeza?",
"zh": "你敢头朝下跳吗？",
"en": "Do you dare to dive in head first?"
},
{
"es": "Uf, me da un poco de miedo. Mejor me tiro de pie.",
"zh": "唉，我有点怕。我还是脚朝下跳吧。",
"w": [
[
"Uf, me hace un poco de miedo. Mejor me tiro de pie.",
"“让我害怕”是 me da miedo。"
],
[
"Uf, me da un poco de miedo. Mejor tiro el pie.",
"这是“把脚扔出去”！"
]
],
"en": "Phew, I'm a bit scared. I'd rather jump in feet first."
},
{
"es": "Vale. ¡Una carrera hasta el otro lado!",
"zh": "好。比赛游到对面！",
"en": "OK. Race you to the other side!"
},
{
"es": "¡El último invita a un helado!",
"zh": "最后一名请吃冰淇淋！",
"w": [
[
"¡El último invita un helado!",
"请人吃东西：invitar a algo。"
],
[
"¡El último es invitado a un helado!",
"这样最后一名反而有冰淇淋吃了。"
]
],
"en": "Last one buys the ice creams!"
},
{
"es": "¡Eh, no corras, que resbala!",
"zh": "喂，别跑，地滑！",
"en": "Hey, don't run, it's slippery!"
},
{
"es": "Es verdad, casi me caigo. Gracias por avisar.",
"zh": "真的，我差点摔倒。谢谢提醒。",
"w": [
[
"Es verdad, casi me caigo. Gracias para avisar.",
"感谢的原因用 por。"
],
[
"Es verdad, casi me caigo bien. Gracias por avisar.",
"caer bien 是“招人喜欢”，不是“摔倒”。"
]
],
"en": "You're right, I nearly fell. Thanks for the warning."
}
],
"lv": "B1",
"e": [
[
"¿Te atreves a…?",
"你敢……吗？",
"Do you dare to…?"
],
[
"Me da un poco de miedo.",
"我有点怕。",
"I'm a bit scared."
],
[
"¡Una carrera hasta…!",
"比赛看谁先到……！",
"Race you to…!"
],
[
"Casi me caigo.",
"我差点摔倒。",
"I nearly fell."
]
],
"q": [
[
"¿Hay algo que te da miedo? ¿Qué haces para superarlo?",
"有什么让你害怕吗？你怎么克服？",
"Is there something that scares you? What do you do to get over it?"
],
[
"¿Qué normas hay en una piscina? Di al menos tres.",
"游泳池有哪些规定？至少说三条。",
"What rules are there at a swimming pool? Say at least three."
]
],
"note": "me da miedo, me da vergüenza, me da pena：“某事让我害怕、害羞、难过”，都用 dar。"
},
{
"id": "museo",
"es": "En el museo",
"zh": "参观博物馆",
"ic": "1F5BC",
"who": "El guía",
"goal": "问问题、说感受",
"t": [
{
"es": "¿Alguna pregunta sobre este cuadro?",
"zh": "关于这幅画有什么问题吗？",
"en": "Any questions about this painting?"
},
{
"es": "Sí. ¿Quién es la niña que está en el centro?",
"zh": "有。中间那个小女孩是谁？",
"w": [
[
"Sí. ¿Quién es la niña quien está en el centro?",
"连接描述时用 que：la niña que…"
],
[
"Sí. ¿Qué es la niña que está en el centro?",
"问人是谁用 quién。"
]
],
"en": "Yes. Who is the girl in the centre?"
},
{
"es": "Es una princesa. Y el pintor también sale en el cuadro.",
"zh": "是一位公主。画家自己也在画里。",
"en": "She's a princess. And the painter is in the painting too."
},
{
"es": "¡Anda! ¿Y por qué se pintó a sí mismo?",
"zh": "哇！他为什么把自己也画进去？",
"w": [
[
"¡Anda! ¿Y porque se pintó a sí mismo?",
"提问用 por qué，porque 是“因为”。"
],
[
"¡Anda! ¿Y por qué me pintó a sí mismo?",
"“画他自己”是 se pintó。"
]
],
"en": "Wow! And why did he paint himself?"
},
{
"es": "Hay varias teorías. ¿Tú qué piensas?",
"zh": "有好几种说法。你觉得呢？",
"en": "There are several theories. What do you think?"
},
{
"es": "A lo mejor quería demostrar que era importante.",
"zh": "也许他想证明自己很重要。",
"w": [
[
"A lo mejor quisiera demostrar que era importante.",
"a lo mejor 后面用普通式：quería。"
],
[
"A la mejor quería demostrar que era importante.",
"“也许”是固定说法 a lo mejor。"
]
],
"en": "Maybe he wanted to show that he was important."
},
{
"es": "Muy buena idea. Muchos expertos opinan lo mismo.",
"zh": "想得很好。很多专家也这么认为。",
"en": "Very good idea. Many experts think the same."
},
{
"es": "¿Se pueden hacer fotos sin flash?",
"zh": "可以不开闪光灯拍照吗？",
"w": [
[
"¿Se pueden hacer fotos sin permiso?",
"你想问的是“不开闪光灯”：sin flash。"
],
[
"¿Se pueden sacar las fotos de la pared?",
"这是问能不能把画从墙上拿走！"
]
],
"en": "Can you take photos without flash?"
}
],
"lv": "B1",
"e": [
[
"A lo mejor…",
"也许……",
"Maybe…"
],
[
"¿Se pueden hacer fotos?",
"可以拍照吗？",
"Can you take photos?"
],
[
"Me llama la atención…",
"……引起了我的注意",
"… catches my eye"
],
[
"¿Quién lo pintó?",
"这是谁画的？",
"Who painted it?"
]
],
"q": [
[
"Describe un cuadro o un dibujo que te guste.",
"描述一幅你喜欢的画。",
"Describe a painting or drawing that you like."
],
[
"Si pudieras tener un objeto de un museo, ¿cuál elegirías?",
"如果能拥有博物馆里的一件东西，你选什么？",
"If you could have one object from a museum, which would you choose?"
]
],
"note": "“也许”有好几种：a lo mejor + 普通式；puede que / quizás + 虚拟式更常见。最省心的是 a lo mejor。"
},
{
"id": "atracciones",
"es": "El parque de atracciones",
"zh": "坐过山车",
"ic": "1F3A2",
"who": "Pablo",
"goal": "鼓励、犹豫、说感受",
"t": [
{
"es": "¡Mira qué montaña rusa! ¿Subimos?",
"zh": "看那个过山车！我们去坐吧？",
"en": "Look at that roller coaster! Shall we go on it?"
},
{
"es": "¡Ni hablar! Bueno, si te sientas a mi lado, me lo pienso.",
"zh": "打死也不去。好吧，你坐我旁边的话，我考虑一下。",
"w": [
[
"¡Ni hablar! Bueno, si te sentarás a mi lado, me lo pienso.",
"si（如果）后面用现在时：te sientas。"
],
[
"¡Ni hablar! Bueno, si te sientas a mi lado, me lo peso.",
"pesar 是“称重”，“考虑”是 pensar。"
]
],
"en": "No way! Well, if you sit next to me, I'll think about it."
},
{
"es": "Hay que medir más de un metro cuarenta.",
"zh": "身高要超过一米四。",
"en": "You have to be over one metre forty."
},
{
"es": "Entonces puedo subir. He crecido mucho este año.",
"zh": "那我可以坐。我今年长高了很多。",
"w": [
[
"Entonces puedo subir. He crecido muy este año.",
"修饰动词用 mucho，不用 muy。"
],
[
"Entonces puedo subir. Crezco mucho el año pasado.",
"说这一年的变化用 he crecido。"
]
],
"en": "Then I can go on. I've grown a lot this year."
},
{
"es": "¿Qué tal? ¡Tienes la cara blanca!",
"zh": "怎么样？你脸都白了！",
"en": "How was it? Your face is white!"
},
{
"es": "¡Ha sido increíble! Pero me tiemblan las piernas.",
"zh": "太刺激了！不过我腿在发抖。",
"w": [
[
"¡Ha sido increíble! Pero me tiembla las piernas.",
"piernas 是复数：me tiemblan。"
],
[
"¡Ha sido increíble! Pero me tiemblan los pianos.",
"发抖的是腿 piernas，不是钢琴！"
]
],
"en": "It was amazing! But my legs are shaking."
},
{
"es": "¿Repetimos?",
"zh": "再来一次？",
"en": "Shall we go again?"
},
{
"es": "Dentro de un rato. Primero necesito sentarme.",
"zh": "过一会儿吧。我得先坐下歇歇。",
"w": [
[
"Hace un rato. Primero necesito sentarme.",
"hace un rato 是“刚才”，“过一会儿”是 dentro de un rato。"
],
[
"Dentro de un rato. Primero necesito sentarse.",
"是“我”坐下：sentarme。"
]
],
"en": "In a little while. First I need to sit down."
}
],
"lv": "B1",
"e": [
[
"¡Ni hablar!",
"想都别想！",
"No way!"
],
[
"Me lo pienso.",
"我考虑一下。",
"I'll think about it."
],
[
"¡Ha sido increíble!",
"太棒了！",
"It was amazing!"
],
[
"Dentro de un rato.",
"过一会儿。",
"In a little while."
]
],
"q": [
[
"¿Qué es lo más emocionante que has hecho?",
"你做过最刺激的事是什么？",
"What's the most exciting thing you've ever done?"
],
[
"Inventa una atracción nueva y descríbela.",
"发明一个新的游乐项目，描述一下。",
"Invent a new ride and describe it."
]
],
"note": "“过山车”在西班牙语里叫 montaña rusa，字面是“俄罗斯山”。¡Ni hablar! 是“想都别想！”，语气很坚决。"
},
{
"id": "acampada",
"es": "De acampada",
"zh": "去露营",
"ic": "26FA",
"who": "Pablo",
"goal": "分工、应付小麻烦",
"t": [
{
"es": "¿Me ayudas a montar la tienda?",
"zh": "能帮我搭帐篷吗？",
"en": "Can you help me put up the tent?"
},
{
"es": "Claro. Sujeta tú este lado mientras yo clavo este.",
"zh": "当然。你扶住这边，我来钉这边。",
"w": [
[
"Claro. Sujetas tú este lado mientras yo clavé este.",
"两件事同时做，都用现在：mientras yo clavo。"
],
[
"Claro. Sujétate tú mientras yo clavo este.",
"sujétate 是“你自己抓稳”，这里要说“扶住这边”。"
]
],
"en": "Sure. You hold this side while I fix this one down."
},
{
"es": "¡Uy! Creo que hemos olvidado la linterna.",
"zh": "哎呀！我们好像忘带手电筒了。",
"en": "Oops! I think we've forgotten the torch."
},
{
"es": "No te preocupes, podemos usar la del móvil.",
"zh": "别担心，可以用手机上的。",
"w": [
[
"No te preocupes, podemos usar el del móvil.",
"说的是 la linterna，用 la del móvil。"
],
[
"No te preocupas, podemos usar la del móvil.",
"否定命令：no te preocupes。"
]
],
"en": "Don't worry, we can use the one on the phone."
},
{
"es": "¿Qué ha sido ese ruido?",
"zh": "那是什么声音？",
"en": "What was that noise?"
},
{
"es": "Será el viento. O un búho, ¿no?",
"zh": "大概是风吧。或者是猫头鹰？",
"w": [
[
"Será el viente. O un búho, ¿no?",
"风是 viento。"
],
[
"Seré el viento. O un búho, ¿no?",
"seré 是“我将是”，“大概是风”是 será。"
]
],
"en": "It must be the wind. Or an owl, right?"
},
{
"es": "Tengo un poco de miedo. ¿Cuentas algo?",
"zh": "我有点怕。你讲点什么吧？",
"en": "I'm a bit scared. Will you tell me something?"
},
{
"es": "Vale, pero que no sea una historia de fantasmas.",
"zh": "好，不过别讲鬼故事。",
"w": [
[
"Vale, pero que no es una historia de fantasmas.",
"表达要求用虚拟式：que no sea。"
],
[
"Vale, pero que no sea una historia de fantasías.",
"fantasmas 才是鬼，fantasías 是幻想。"
]
],
"en": "OK, but not a ghost story."
}
],
"lv": "B1",
"e": [
[
"¿Me ayudas a…?",
"能帮我……吗？",
"Can you help me…?"
],
[
"Será el viento.",
"大概是风吧。",
"It must be the wind."
],
[
"Hemos olvidado…",
"我们忘带了……",
"We've forgotten…"
],
[
"¿Qué ha sido eso?",
"那是什么？",
"What was that?"
]
],
"q": [
[
"¿Qué llevarías a una acampada de dos días?",
"去露营两天，你会带什么？",
"What would you take on a two-day camping trip?"
],
[
"Cuéntame una historia corta que dé un poco de miedo.",
"给我讲一个有点吓人的小故事。",
"Tell me a short story that's a bit scary."
]
],
"note": "西班牙语用将来时来猜现在：Será el viento（大概是风吧），¿Qué hora será?（现在大概几点了？）。非常地道！"
},
{
"id": "patines",
"es": "Aprender a patinar",
"zh": "学滑旱冰",
"ic": "1F6FC",
"who": "Pablo",
"goal": "教别人、鼓励、不放弃",
"t": [
{
"es": "Dobla un poco las rodillas y mira hacia delante.",
"zh": "膝盖弯一点，眼睛看前面。",
"en": "Bend your knees a little and look ahead."
},
{
"es": "Es más difícil de lo que parece.",
"zh": "比看起来难多了。",
"w": [
[
"Es más difícil que lo parece.",
"“比看起来……”是 más… de lo que parece。"
],
[
"Es más difícil de lo que parezco.",
"这是说“比我看起来”，主语错了。"
]
],
"en": "It's harder than it looks."
},
{
"es": "Tranquilidad. Al principio, todos nos caemos.",
"zh": "别急。刚开始大家都会摔。",
"en": "Take it easy. At first, we all fall over."
},
{
"es": "¿Cuánto tardaste tú en aprender?",
"zh": "你学了多久？",
"w": [
[
"¿Cuánto tardaste tú de aprender?",
"tardar en + 动词原形。"
],
[
"¿Cuánto tarde aprendiste tú?",
"“花多长时间”用 tardar。"
]
],
"en": "How long did it take you to learn?"
},
{
"es": "Un par de semanas. ¿Lo intentas sin ayuda?",
"zh": "两三个星期。你自己试试？",
"en": "A couple of weeks. Do you want to try on your own?"
},
{
"es": "Vale, pero no me sueltes todavía.",
"zh": "好，不过先别松手。",
"w": [
[
"Vale, pero no me sueltas todavía.",
"否定命令用虚拟式：no me sueltes。"
],
[
"Vale, pero no me saltes todavía.",
"saltar 是“跳”，“松手”是 soltar。"
]
],
"en": "OK, but don't let go of me yet."
},
{
"es": "¡Si ya vas sin manos! ¡Te he soltado hace un rato!",
"zh": "你已经自己在滑了！我早就松手啦！",
"en": "You're already going without me! I let go a while ago!"
},
{
"es": "¿En serio? ¡Lo he conseguido!",
"zh": "真的吗？我成功了！",
"w": [
[
"¿En serie? ¡Lo he conseguido!",
"serie 是剧集，“真的吗”是 en serio。"
],
[
"¿En serio? ¡Lo he conocido!",
"conocer 是“认识”，“做到”是 conseguir。"
]
],
"en": "Seriously? I did it!"
}
],
"lv": "B1",
"e": [
[
"Es más difícil de lo que parece.",
"比看起来难。",
"It's harder than it looks."
],
[
"¿Cuánto tardaste en…?",
"你……花了多久？",
"How long did it take you to…?"
],
[
"¡No me sueltes!",
"别松手！",
"Don't let go!"
],
[
"¡Lo he conseguido!",
"我成功了！",
"I did it!"
]
],
"q": [
[
"¿Qué has aprendido a hacer este año? ¿Fue difícil?",
"今年你学会了什么？难吗？",
"What have you learned to do this year? Was it hard?"
],
[
"Enséñame a hacer algo que se te da bien.",
"教我做一件你擅长的事。",
"Teach me to do something you're good at."
]
],
"note": "¿En serio? 是最常用的“真的吗？”。不要和 en serie 弄混，serie 是电视剧。"
},
{
"id": "fotos",
"es": "Hacer una foto",
"zh": "请人拍照",
"ic": "1F4F7",
"who": "Un turista",
"goal": "帮人拍照、给出指示",
"t": [
{
"es": "Perdona, ¿nos puedes hacer una foto?",
"zh": "不好意思，能帮我们拍张照吗？",
"en": "Excuse me, could you take a photo of us?"
},
{
"es": "Claro. ¿Quieren que salga la estatua?",
"zh": "当然。要把雕像拍进去吗？",
"w": [
[
"Claro. ¿Quieren que sale la estatua?",
"querer que + 虚拟式：salga。"
],
[
"Claro. ¿Quieren salir a la estatua?",
"这是问“你们想出去到雕像那儿吗”。"
]
],
"en": "Sure. Do you want the statue in it?"
},
{
"es": "Sí, por favor. ¿Dónde nos ponemos?",
"zh": "好的，谢谢。我们站哪儿？",
"en": "Yes, please. Where shall we stand?"
},
{
"es": "Un poco más a la izquierda. Ahí, no se muevan.",
"zh": "再往左一点。就那儿，别动。",
"w": [
[
"Un poco más a la izquierda. Ahí, no se mueven.",
"对多位长辈的否定命令：no se muevan。"
],
[
"Un poco más a la izquierda. Ahí, no se mueran.",
"这是“你们别死”！“别动”是 no se muevan。"
]
],
"en": "A little more to the left. There, don't move."
},
{
"es": "¿Ha salido bien?",
"zh": "拍得好吗？",
"en": "Did it come out well?"
},
{
"es": "Creo que alguien ha cerrado los ojos. ¿Hago otra?",
"zh": "好像有人闭眼了。我再拍一张？",
"w": [
[
"Creo que alguien han cerrado los ojos. ¿Hago otra?",
"alguien 是单数：ha cerrado。"
],
[
"Creo que alguien ha cerrado los oídos. ¿Hago otra?",
"oídos 是耳朵，眼睛是 ojos。"
]
],
"en": "I think someone closed their eyes. Shall I take another one?"
},
{
"es": "¡Qué amable! Sí, por favor.",
"zh": "你真好！好的，麻烦了。",
"en": "How kind! Yes, please."
},
{
"es": "Ya está. Esta ha quedado mucho mejor.",
"zh": "好了。这张好多了。",
"w": [
[
"Ya está. Esta ha quedado muy mejor.",
"mejor 前面用 mucho，不用 muy。"
],
[
"Ya está. Esta ha quedado más mejor.",
"mejor 本身就是“更好”，不用再加 más。"
]
],
"en": "There you go. This one's come out much better."
}
],
"lv": "B1",
"e": [
[
"¿Nos puedes hacer una foto?",
"能帮我们拍张照吗？",
"Could you take a photo of us?"
],
[
"Un poco más a la izquierda.",
"再往左一点。",
"A little more to the left."
],
[
"Ha salido borrosa.",
"拍糊了。",
"It's come out blurry."
],
[
"¿Hago otra?",
"我再拍一张？",
"Shall I take another one?"
]
],
"q": [
[
"Describe tu foto favorita. ¿Quién sale y dónde estabais?",
"描述你最喜欢的一张照片。上面有谁？在哪儿？",
"Describe your favourite photo. Who's in it and where were you?"
],
[
"¿Te gusta salir en las fotos? ¿Por qué?",
"你喜欢被拍照吗？为什么？",
"Do you like being in photos? Why?"
]
],
"note": "“比较级”里要说 mucho mejor, mucho peor, mucho más grande，不能说 muy mejor。照片“拍出来”用 salir：ha salido bien。"
},
{
"id": "escape",
"es": "La sala de escape",
"zh": "玩密室逃脱",
"ic": "1F50D",
"who": "Pablo",
"goal": "一起推理、催促、出主意",
"t": [
{
"es": "Solo nos quedan diez minutos. ¿Has encontrado algo?",
"zh": "只剩十分钟了。你找到什么了吗？",
"en": "We've only got ten minutes left. Have you found anything?"
},
{
"es": "Sí, detrás del espejo hay unos números escritos.",
"zh": "找到了，镜子后面写着几个数字。",
"w": [
[
"Sí, detrás del espejo hay unos números escribidos.",
"escribir 的分词不规则：escrito。"
],
[
"Sí, detrás del espejo están unos números escritos.",
"“有”用 hay。"
]
],
"en": "Yes, there are some numbers written behind the mirror."
},
{
"es": "¡Genial! ¿Será el código de la caja?",
"zh": "太棒了！会不会是箱子的密码？",
"en": "Brilliant! Could it be the code for the box?"
},
{
"es": "Puede ser. Vamos a probar, a ver si se abre.",
"zh": "有可能。我们试试看能不能打开。",
"w": [
[
"Puede ser. Vamos a probar, a ver si abrimos se.",
"代词放在前面：si se abre。"
],
[
"Puede ser. Vamos a provocar, a ver si se abre.",
"provocar 是“惹、引起”，“试”是 probar。"
]
],
"en": "Could be. Let's try it and see if it opens."
},
{
"es": "No funciona. ¡Qué raro!",
"zh": "打不开。好奇怪！",
"en": "It doesn't work. How strange!"
},
{
"es": "¿Y si los leemos al revés?",
"zh": "要不我们倒着念？",
"w": [
[
"¿Y si los leemos al través?",
"“倒过来”是 al revés。"
],
[
"¿Y si los leyéramos ayer?",
"提建议说现在：¿y si los leemos…?"
]
],
"en": "What if we read them backwards?"
},
{
"es": "¡Se ha abierto! Hay una llave dentro.",
"zh": "打开了！里面有把钥匙。",
"en": "It's opened! There's a key inside."
},
{
"es": "¡Corre, la puerta! ¡Lo hemos logrado!",
"zh": "快，去开门！我们成功了！",
"w": [
[
"¡Corre, la puerta! ¡Lo hemos llegado!",
"llegar 是“到达”，“做到”是 lograr。"
],
[
"¡Corre, la puerta! ¡Lo hemos llorado!",
"llorar 是“哭”，成功了应该笑呀！"
]
],
"en": "Quick, the door! We've made it!"
}
],
"lv": "B1",
"e": [
[
"Puede ser.",
"有可能。",
"Could be."
],
[
"¿Y si lo hacemos al revés?",
"要不我们反过来做？",
"What if we do it the other way round?"
],
[
"¡Qué raro!",
"好奇怪！",
"How strange!"
],
[
"¡Lo hemos logrado!",
"我们成功了！",
"We've made it!"
]
],
"q": [
[
"Inventa una pista para una sala de escape.",
"为密室逃脱想一条线索。",
"Invent a clue for an escape room."
],
[
"¿Qué se te da mejor, encontrar cosas o resolver problemas?",
"你更擅长找东西还是解难题？",
"What are you better at, finding things or solving problems?"
]
],
"note": "几个不规则分词要记住：escrito（写）、abierto（打开）、visto（看）、hecho（做）、roto（打破）、puesto（放）。"
},
{
"id": "pizza",
"es": "Pedir una pizza",
"zh": "打电话点披萨",
"ic": "1F355",
"who": "El empleado",
"goal": "电话点餐、报地址",
"t": [
{
"es": "Pizzería Roma, ¿dígame?",
"zh": "罗马披萨店，您好？",
"en": "Roma Pizzeria, hello?"
},
{
"es": "Hola, quería pedir dos pizzas para llevar a casa.",
"zh": "您好，我想点两个披萨送到家。",
"w": [
[
"Hola, quería preguntar dos pizzas para llevar a casa.",
"“点餐”是 pedir，preguntar 是提问。"
],
[
"Hola, quería perder dos pizzas para llevar a casa.",
"perder 是“丢失”，“点”是 pedir！"
]
],
"en": "Hello, I'd like to order two pizzas for delivery."
},
{
"es": "Muy bien. ¿De qué las quieres?",
"zh": "好的。要什么口味？",
"en": "Very good. What kind would you like?"
},
{
"es": "Una de jamón y queso, y la otra, mitad y mitad.",
"zh": "一个火腿奶酪的，另一个一半一半。",
"w": [
[
"Una de jamón y queso, y la otra, medio y medio.",
"“一半一半”是 mitad y mitad。"
],
[
"Uno de jamón y queso, y el otro, mitad y mitad.",
"pizza 是阴性：una, la otra。"
]
],
"en": "One ham and cheese, and the other one half and half."
},
{
"es": "Perfecto. ¿Me dices la dirección?",
"zh": "好。告诉我地址？",
"en": "Perfect. Can you tell me the address?"
},
{
"es": "Calle Mayor, siete, tercero izquierda. El timbre no funciona.",
"zh": "市长街七号，三楼左边。门铃坏了。",
"w": [
[
"Calle Mayor, siete, tres izquierda. El timbre no funciona.",
"楼层用序数：tercero。"
],
[
"Calle Mayor, siete, tercero izquierda. El tiempo no funciona.",
"门铃是 timbre，tiempo 是时间。"
]
],
"en": "Seven Mayor Street, third floor on the left. The bell doesn't work."
},
{
"es": "Tardaremos unos cuarenta minutos.",
"zh": "大概要四十分钟。",
"en": "It'll take about forty minutes."
},
{
"es": "De acuerdo. ¿Podrían llamarme cuando lleguen?",
"zh": "好的。到了能给我打个电话吗？",
"w": [
[
"De acuerdo. ¿Podrían llamarme cuando llegan?",
"将来的“等到……时”：cuando lleguen。"
],
[
"De acuerdo. ¿Podrían llamarse cuando lleguen?",
"给“我”打电话：llamarme。"
]
],
"en": "OK. Could you call me when you get here?"
}
],
"lv": "B1",
"e": [
[
"Quería pedir…",
"我想点……",
"I'd like to order…"
],
[
"Mitad y mitad.",
"一半一半。",
"Half and half."
],
[
"¿Cuánto tardan?",
"要多久？",
"How long will it take?"
],
[
"El timbre no funciona.",
"门铃坏了。",
"The bell doesn't work."
]
],
"q": [
[
"Inventa tu pizza ideal. ¿Qué lleva?",
"设计你理想的披萨。上面有什么？",
"Invent your ideal pizza. What's on it?"
],
[
"¿Te cuesta hablar por teléfono en español? ¿Por qué?",
"用西班牙语打电话你觉得难吗？为什么？",
"Do you find it hard to talk on the phone in Spanish? Why?"
]
],
"note": "西班牙地址的说法：街名 + 门牌号 + 楼层 + 左右或门号，比如 Calle Mayor, 7, 3.º izquierda。店家接电话常说 ¿Dígame?"
},
{
"id": "fruta",
"es": "En la frutería",
"zh": "在水果店",
"ic": "1F34E",
"who": "El frutero",
"goal": "挑水果、说数量、问价格",
"t": [
{
"es": "¿Quién va ahora?",
"zh": "轮到谁了？",
"en": "Who's next?"
},
{
"es": "Me toca a mí. Póngame un kilo de tomates maduros.",
"zh": "轮到我了。请给我来一公斤熟番茄。",
"w": [
[
"Me toco a mí. Póngame un kilo de tomates maduros.",
"“轮到我”主语不是我：me toca。"
],
[
"Me toca a mí. Póngase un kilo de tomates maduros.",
"póngase 是“您穿上”，“给我来”是 póngame。"
]
],
"en": "It's my turn. Give me a kilo of ripe tomatoes, please."
},
{
"es": "¿Te sirven estos?",
"zh": "这些可以吗？",
"en": "Will these do?"
},
{
"es": "Están un poco verdes. ¿No tiene otros más rojos?",
"zh": "有点生。有没有更红一点的？",
"w": [
[
"Son un poco verdes. ¿No tiene otros más rojos?",
"说水果“还没熟”用 estar：están verdes。"
],
[
"Están un poco viejos. ¿No tiene otros más rojos?",
"viejos 是“老的”，“没熟”是 verdes。"
]
],
"en": "They're a bit green. Haven't you got any redder ones?"
},
{
"es": "Toma, prueba este melocotón. Es de aquí.",
"zh": "来，尝尝这个桃子，本地的。",
"en": "Here, try this peach. It's local."
},
{
"es": "¡Está riquísimo! Póngame media docena.",
"zh": "太好吃了！给我来半打。",
"w": [
[
"¡Está riquísimo! Póngame medio docena.",
"docena 是阴性：media docena。"
],
[
"¡Está riquísimo! Póngame una docena y media naranja.",
"media naranja 是“另一半（伴侣）”，买桃子别说错了！"
]
],
"en": "It's delicious! Give me half a dozen."
},
{
"es": "Son cuatro con ochenta. ¿Te lo pongo todo junto?",
"zh": "四欧八。都装一起吗？",
"en": "That's four eighty. Shall I put it all together?"
},
{
"es": "No, los tomates aparte, para que no se aplasten.",
"zh": "不，番茄分开装，免得压坏。",
"w": [
[
"No, los tomates aparte, para que no se aplastan.",
"para que + 虚拟式：aplasten。"
],
[
"No, los tomates aparte, para que se aplasten.",
"少了 no，这成了“好把它们压坏”。"
]
],
"en": "No, the tomatoes separately, so they don't get squashed."
}
],
"lv": "B1",
"e": [
[
"Póngame…, por favor.",
"请给我来……",
"Give me…, please."
],
[
"Están un poco verdes.",
"有点生。",
"They're a bit green."
],
[
"¿A cuánto están?",
"多少钱（一公斤）？",
"How much are they?"
],
[
"¡Está riquísimo!",
"太好吃了！",
"It's delicious!"
]
],
"q": [
[
"¿Qué frutas hay en tu país que no hay en España?",
"你们国家有哪些西班牙没有的水果？",
"What fruits are there in your country that you don't find in Spain?"
],
[
"Vas a hacer una macedonia. ¿Qué compras y cuánto?",
"你要做水果沙拉。买什么？买多少？",
"You're going to make a fruit salad. What do you buy, and how much?"
]
],
"note": "verde 不只是“绿色”，还可以说水果“没熟”：está verde。问每天变动的价格，用 ¿A cuánto están? 特别地道。"
},
{
"id": "tortilla",
"es": "Hacer una tortilla",
"zh": "学做土豆蛋饼",
"ic": "1F95A",
"who": "El abuelo",
"goal": "听懂做菜步骤、问做法",
"t": [
{
"es": "Hoy vas a cocinar tú. Primero, pela las patatas.",
"zh": "今天你来做饭。先削土豆。",
"en": "Today you're going to cook. First, peel the potatoes."
},
{
"es": "¿Así? ¿O las corto más finas?",
"zh": "这样吗？还是切薄一点？",
"w": [
[
"¿Así? ¿O los corto más finos?",
"patatas 是阴性：las… finas。"
],
[
"¿Así? ¿O las corto más fines?",
"fines 是“末尾”，“薄的”是 finas。"
]
],
"en": "Like this? Or shall I cut them thinner?"
},
{
"es": "Así, perfecto. Ahora, fríelas a fuego lento.",
"zh": "就这样，很好。现在小火炸。",
"en": "Like that, perfect. Now fry them over a low heat."
},
{
"es": "¿Cómo sé cuándo están hechas?",
"zh": "我怎么知道什么时候熟了？",
"w": [
[
"¿Cómo sé cuándo son hechas?",
"说“熟了”的状态用 estar。"
],
[
"¿Cómo sabe cuándo están hechas?",
"“我怎么知道”是 cómo sé。"
]
],
"en": "How do I know when they're done?"
},
{
"es": "Pínchalas: tienen que estar blandas. Luego, bate los huevos.",
"zh": "用叉子扎一下，要软的。然后打鸡蛋。",
"en": "Prick them: they have to be soft. Then beat the eggs."
},
{
"es": "¿Cuántos huevos echo? ¿Y le pongo cebolla?",
"zh": "放几个鸡蛋？要放洋葱吗？",
"w": [
[
"¿Cuántas huevos echo? ¿Y le pongo cebolla?",
"huevo 是阳性：cuántos。"
],
[
"¿Cuántos huevos hecho? ¿Y le pongo cebolla?",
"听起来一样，但“我放”写作 echo（echar），没有 h。"
]
],
"en": "How many eggs do I add? And do I put onion in it?"
},
{
"es": "¡Con cebolla, siempre! Y ahora, a darle la vuelta.",
"zh": "当然要放洋葱！现在翻面。",
"en": "With onion, always! And now, time to flip it."
},
{
"es": "¡Ay, que se me cae! ¿Me ayudas con el plato?",
"zh": "哎呀，要掉了！帮我拿盘子好吗？",
"w": [
[
"¡Ay, que me caigo! ¿Me ayudas con el plato?",
"这是说“我要摔倒了”，掉的是蛋饼：se me cae。"
],
[
"¡Ay, que se me calla! ¿Me ayudas con el plato?",
"callarse 是“闭嘴”，“掉下来”是 caerse。"
]
],
"en": "Oh no, I'm dropping it! Will you help me with the plate?"
}
],
"lv": "B1",
"e": [
[
"¿Cómo sé cuándo está hecho?",
"我怎么知道什么时候熟了？",
"How do I know when it's done?"
],
[
"A fuego lento.",
"用小火。",
"Over a low heat."
],
[
"¿Cuánto echo?",
"放多少？",
"How much do I add?"
],
[
"¡Se me cae!",
"要掉了！",
"I'm dropping it!"
]
],
"q": [
[
"Explica paso a paso cómo se hace tu plato favorito.",
"一步一步讲你最喜欢的菜怎么做。",
"Explain step by step how to make your favourite dish."
],
[
"¿Quién cocina mejor en tu familia? ¿Qué prepara?",
"你家谁做饭最好？做什么？",
"Who's the best cook in your family? What do they make?"
]
],
"note": "土豆蛋饼要不要放洋葱（con cebolla o sin cebolla），是西班牙人永远吵不完的话题。做菜用刀和热油时，记得要有大人在旁边。"
},
{
"id": "bocadillo",
"es": "La merienda",
"zh": "放学买点心",
"ic": "1F96A",
"who": "El dependiente",
"goal": "点三明治、改配料",
"t": [
{
"es": "¿Qué te preparo?",
"zh": "给你做点什么？",
"en": "What can I make you?"
},
{
"es": "Un bocadillo de jamón, pero sin mantequilla.",
"zh": "一个火腿三明治，不要黄油。",
"w": [
[
"Un bocadillo de jabón, pero sin mantequilla.",
"jabón 是肥皂！火腿是 jamón。"
],
[
"Un bocadillo de jamón, pero sin mantel.",
"mantel 是桌布，黄油是 mantequilla。"
]
],
"en": "A ham sandwich, but without butter."
},
{
"es": "¿Le pongo un poco de tomate?",
"zh": "放点番茄吗？",
"en": "Shall I put a bit of tomato in it?"
},
{
"es": "Sí, y échele también aceite, si no le importa.",
"zh": "好，麻烦再加点橄榄油。",
"w": [
[
"Sí, y échale también aceite, si no le importa.",
"后面用了 usted 的 le，前面也要用 usted：échele。"
],
[
"Sí, y échese también aceite, si no le importa.",
"échese 是让他往自己身上倒油！"
]
],
"en": "Yes, and add some oil too, if you don't mind."
},
{
"es": "¿Para tomar aquí o para llevar?",
"zh": "在这儿吃还是带走？",
"en": "To eat in or take away?"
},
{
"es": "Para llevar. ¿Me lo puede partir por la mitad?",
"zh": "带走。能帮我切成两半吗？",
"w": [
[
"Para llevar. ¿Me la puede partir por la mitad?",
"bocadillo 是阳性：lo。"
],
[
"Para llevar. ¿Me lo puede compartir por la mitad?",
"compartir 是“分享”，“切开”是 partir。"
]
],
"en": "To take away. Could you cut it in half for me?"
},
{
"es": "Aquí tienes. ¿Vas a pagar en efectivo?",
"zh": "给你。付现金吗？",
"en": "Here you are. Are you paying in cash?"
},
{
"es": "Sí, pero solo llevo un billete de veinte. ¿Tiene cambio?",
"zh": "对，不过我只有一张二十的。您找得开吗？",
"w": [
[
"Sí, pero solo llevo un billete de veinte. ¿Tiene cambiado?",
"“零钱”是 cambio。"
],
[
"Sí, pero solo llevo un boleto de veinte. ¿Tiene cambio?",
"钞票是 billete。"
]
],
"en": "Yes, but I only have a twenty. Do you have change?"
}
],
"lv": "B1",
"e": [
[
"Sin mantequilla, por favor.",
"不要黄油，谢谢。",
"Without butter, please."
],
[
"¿Para tomar aquí o para llevar?",
"在这儿吃还是带走？",
"To eat in or take away?"
],
[
"¿Tiene cambio?",
"您找得开吗？",
"Do you have change?"
],
[
"¿Me lo puede partir por la mitad?",
"能帮我切成两半吗？",
"Could you cut it in half for me?"
]
],
"q": [
[
"¿Qué meriendas normalmente? ¿Y qué merendabas de pequeño?",
"你平常下午吃什么点心？小时候呢？",
"What do you usually have as an afternoon snack? And when you were little?"
],
[
"Inventa un bocadillo raro pero rico.",
"发明一个奇怪但好吃的三明治。",
"Invent a strange but tasty sandwich."
]
],
"note": "merienda 是西班牙孩子放学后五六点吃的点心，因为晚饭要九点左右才吃。jamón（火腿）和 jabón（肥皂）千万别说错！"
},
{
"id": "excursion",
"es": "La excursión del cole",
"zh": "学校出游",
"ic": "1F68C",
"who": "El profesor",
"goal": "问安排、确认要带什么",
"t": [
{
"es": "Mañana salimos a las ocho en punto. No lleguéis tarde.",
"zh": "明天八点整出发，别迟到。",
"en": "Tomorrow we leave at eight on the dot. Don't be late."
},
{
"es": "¿Tenemos que llevar comida o comemos allí?",
"zh": "要自己带吃的，还是在那儿吃？",
"w": [
[
"¿Tenemos que llevar comida o comimos allí?",
"说明天的事，不能用过去时 comimos。"
],
[
"¿Tenemos que llegar comida o comemos allí?",
"llegar 是“到达”，“带”是 llevar。"
]
],
"en": "Do we have to bring food or are we eating there?"
},
{
"es": "Llevad un bocadillo y agua. ¿Has traído la autorización?",
"zh": "带三明治和水。你带同意书了吗？",
"en": "Bring a sandwich and water. Have you brought the permission slip?"
},
{
"es": "Se me ha olvidado. ¿Puedo traerla mañana?",
"zh": "我忘了。明天带来可以吗？",
"w": [
[
"Me he olvidado la en casa. ¿Puedo traerla mañana?",
"代词位置不对，直接说 se me ha olvidado。"
],
[
"Se me ha olvidado. ¿Puedo llevarla ayer?",
"ayer 是昨天，来不及啦！"
]
],
"en": "I forgot it. Can I bring it tomorrow?"
},
{
"es": "Sí, pero sin ella no puedes subir al autocar.",
"zh": "可以，但没有它不能上车。",
"en": "Yes, but without it you can't get on the coach."
},
{
"es": "Vale, la meto en la mochila esta noche para que no se me olvide.",
"zh": "好，我今晚就放进书包，免得忘了。",
"w": [
[
"Vale, la meto en la mochila esta noche para que no se me olvida.",
"para que + 虚拟式：olvide。"
],
[
"Vale, la meto en la mochila esta noche para no recordarla.",
"这是“好让我不记得它”，意思反了。"
]
],
"en": "OK, I'll put it in my backpack tonight so I don't forget."
},
{
"es": "Muy bien. ¿Te mareas en los viajes?",
"zh": "很好。你坐车会晕吗？",
"en": "Very good. Do you get travel sick?"
},
{
"es": "Un poco. ¿Podría sentarme delante?",
"zh": "有一点。我可以坐前面吗？",
"w": [
[
"Un poco. ¿Podría sentirme delante?",
"sentirse 是“感觉”，“坐”是 sentarse。"
],
[
"Un poco. ¿Podría sentarse delante?",
"是“我”坐：sentarme。"
]
],
"en": "A bit. Could I sit at the front?"
}
],
"lv": "B1",
"e": [
[
"¿Qué tenemos que llevar?",
"我们要带什么？",
"What do we have to bring?"
],
[
"Se me ha olvidado.",
"我忘了。",
"I forgot."
],
[
"Me mareo en el autobús.",
"我坐公交车会晕。",
"I get sick on the bus."
],
[
"¿A qué hora volvemos?",
"我们几点回来？",
"What time do we get back?"
]
],
"q": [
[
"¿A dónde te gustaría ir de excursión con tu clase?",
"你想和全班去哪儿出游？",
"Where would you like to go on a trip with your class?"
],
[
"Cuenta la mejor excursión que has hecho.",
"讲讲你最棒的一次出游。",
"Tell me about the best trip you've been on."
]
],
"note": "se me ha olvidado 字面是“它自己被我忘了”，听上去不像是故意的，所以大家都爱这么说。长途大巴在西班牙叫 autocar。"
},
{
"id": "delegado",
"es": "Elegir delegado",
"zh": "竞选班长",
"ic": "1F5F3",
"who": "Pablo",
"goal": "介绍计划、争取支持",
"t": [
{
"es": "¿Te vas a presentar a delegado?",
"zh": "你要竞选班长吗？",
"en": "Are you going to stand for class rep?"
},
{
"es": "Me lo estoy pensando. ¿Tú me votarías?",
"zh": "我在考虑。你会投我吗？",
"w": [
[
"Me lo estoy pensado. ¿Tú me votarías?",
"estar + -ndo：estoy pensando。"
],
[
"Me lo estoy pesando. ¿Tú me votarías?",
"pesar 是“称重”，“考虑”是 pensar。"
]
],
"en": "I'm thinking about it. Would you vote for me?"
},
{
"es": "Depende. ¿Qué piensas hacer por la clase?",
"zh": "看情况。你打算为班里做什么？",
"en": "It depends. What do you plan to do for the class?"
},
{
"es": "Me gustaría que tuviéramos más tiempo de recreo.",
"zh": "我希望我们有更长的课间。",
"w": [
[
"Me gustaría que tenemos más tiempo de recreo.",
"me gustaría que + 虚拟式过去时：tuviéramos。"
],
[
"Me gustaría que tuviéramos menos tiempo de recreo.",
"这样可拉不到票！"
]
],
"en": "I'd like us to have more break time."
},
{
"es": "Eso prometen todos, y luego nada.",
"zh": "大家都这么承诺，最后什么也没有。",
"en": "Everyone promises that, and then nothing happens."
},
{
"es": "Ya, pero yo hablaría con el director en serio.",
"zh": "我知道，不过我会认真去找校长谈。",
"w": [
[
"Ya, pero yo hablaría con el director en broma.",
"en broma 是“开玩笑”，“认真”是 en serio。"
],
[
"Ya, pero yo hablaría al director en serie.",
"“认真”是 en serio，serie 是电视剧。"
]
],
"en": "I know, but I'd really talk to the head teacher."
},
{
"es": "Bueno, me has convencido. Cuenta con mi voto.",
"zh": "好吧，你说服我了。我投你。",
"en": "Well, you've convinced me. You can count on my vote."
},
{
"es": "¡Gracias! Pase lo que pase, lo haré lo mejor posible.",
"zh": "谢谢！不管结果怎样，我都会尽力。",
"w": [
[
"¡Gracias! Pasa lo que pasa, lo haré lo mejor posible.",
"“不管发生什么”是固定说法 pase lo que pase。"
],
[
"¡Gracias! Pase lo que pase, lo haré lo mejor imposible.",
"imposible 是“不可能”，“尽力”是 lo mejor posible。"
]
],
"en": "Thanks! Whatever happens, I'll do my best."
}
],
"lv": "B1",
"e": [
[
"Me lo estoy pensando.",
"我在考虑。",
"I'm thinking about it."
],
[
"Cuenta con mi voto.",
"我投你一票。",
"You can count on my vote."
],
[
"Pase lo que pase…",
"不管怎样……",
"Whatever happens…"
],
[
"Lo haré lo mejor posible.",
"我会尽力做到最好。",
"I'll do my best."
]
],
"q": [
[
"Quieres ser delegado. Convence a tu clase en un minuto.",
"你想当班长。用一分钟说服全班。",
"You want to be class rep. Convince your class in one minute."
],
[
"¿Cómo es un buen líder para ti?",
"你觉得好的领导者是什么样的？",
"What makes a good leader, in your opinion?"
]
],
"note": "delegado（女生是 delegada）相当于班长，由全班投票选出。pase lo que pase 是很漂亮的固定句型，还有 sea como sea（无论如何）。"
},
{
"id": "habitacion",
"es": "Ordenar la habitación",
"zh": "收拾房间",
"ic": "1F9F9",
"who": "Papá",
"goal": "找理由、讨价还价、答应",
"t": [
{
"es": "¿Pero has visto cómo está tu habitación?",
"zh": "你看看你的房间成什么样了？",
"en": "Have you seen the state of your room?"
},
{
"es": "Ya la ordeno luego, es que estoy acabando los deberes.",
"zh": "我待会儿收拾，我正在写完作业呢。",
"w": [
[
"Ya lo ordeno luego, es que estoy acabando los deberes.",
"habitación 是阴性：la ordeno。"
],
[
"Ya la ordeno luego, es que estoy acabado los deberes.",
"正在做用 -ndo：acabando。"
]
],
"en": "I'll tidy it later, I'm just finishing my homework."
},
{
"es": "Eso me dijiste ayer. ¡No se puede ni entrar!",
"zh": "你昨天就这么说。都没法进门了！",
"en": "That's what you told me yesterday. You can't even get in!"
},
{
"es": "Tampoco está tan mal… Solo hay un poco de ropa por el suelo.",
"zh": "也没那么糟吧……只是地上有几件衣服。",
"w": [
[
"También no está tan mal… Solo hay un poco de ropa por el suelo.",
"“也不”是 tampoco。"
],
[
"Tampoco está tan mal… Solo hay un poco de ropa por el cielo.",
"cielo 是天空，地上是 suelo。"
]
],
"en": "It's not that bad… There's just a bit of clothing on the floor."
},
{
"es": "¿Un poco? Quiero que esté todo recogido antes de cenar.",
"zh": "几件？晚饭前全部收拾好。",
"en": "A bit? I want everything tidied up before dinner."
},
{
"es": "Vale, vale. ¿Dónde guardo los libros que no caben?",
"zh": "好啦好啦。放不下的书放哪儿？",
"w": [
[
"Vale, vale. ¿Dónde guardo los libros que no cabe?",
"libros 是复数：caben。"
],
[
"Vale, vale. ¿Dónde guardo los libros que no saben?",
"saben 是“知道”，“放得下”是 caber。"
]
],
"en": "OK, OK. Where do I put the books that don't fit?"
},
{
"es": "En la caja de debajo de la cama.",
"zh": "放床底下的箱子里。",
"en": "In the box under the bed."
},
{
"es": "¡Anda, mira! ¡Si aquí estaba mi otro calcetín!",
"zh": "哎呀，看！原来我另一只袜子在这儿！",
"w": [
[
"¡Anda, mira! ¡Si aquí estaba mi otra calcetín!",
"calcetín 是阳性：mi otro calcetín。"
],
[
"¡Anda, mira! ¡Si aquí estuvo mi otro calcetín!",
"一直在那儿的状态用 estaba。"
]
],
"en": "Oh, look! So this is where my other sock was!"
}
],
"lv": "B1",
"e": [
[
"Ya lo hago luego.",
"我待会儿做。",
"I'll do it later."
],
[
"Tampoco está tan mal.",
"也没那么糟吧。",
"It's not that bad."
],
[
"¿Dónde guardo esto?",
"这个放哪儿？",
"Where do I put this?"
],
[
"No cabe.",
"放不下。",
"It doesn't fit."
]
],
"q": [
[
"Describe tu habitación. ¿Está ordenada ahora mismo?",
"描述你的房间。现在整齐吗？",
"Describe your room. Is it tidy right now?"
],
[
"¿Qué tareas haces en casa? ¿Cuál te gusta menos?",
"你在家做什么家务？最不喜欢哪个？",
"What chores do you do at home? Which one do you like least?"
]
],
"note": "tampoco 是“也不”，también 是“也”。口语里 Tampoco es para tanto 的意思是“也没那么严重吧”，很好用！"
},
{
"id": "hermano",
"es": "Pelea por el mando",
"zh": "和弟弟抢遥控器",
"ic": "1F4FA",
"who": "El hermano",
"goal": "争论、讲公平、妥协",
"t": [
{
"es": "¡Eh! ¡Devuélveme el mando! ¡Lo estaba usando yo!",
"zh": "喂！遥控器还我！我正在用呢！",
"en": "Hey! Give me back the remote! I was using it!"
},
{
"es": "Llevas toda la tarde viendo la tele. Ahora me toca a mí.",
"zh": "你看了一下午电视了。现在该我了。",
"w": [
[
"Llevas toda la tarde ver la tele. Ahora me toca a mí.",
"llevar + 时间 + -ndo：viendo。"
],
[
"Llevas toda la tarde viendo la tela. Ahora me toca a mí.",
"tela 是布料，电视是 tele。"
]
],
"en": "You've been watching TV all afternoon. Now it's my turn."
},
{
"es": "¡Pero si está a punto de acabar!",
"zh": "可是马上就要结束了！",
"en": "But it's just about to finish!"
},
{
"es": "Siempre dices lo mismo. ¿Cuánto le falta?",
"zh": "你每次都这么说。还有多久？",
"w": [
[
"Siempre dices el mismo. ¿Cuánto le falta?",
"“同样的话”是 lo mismo。"
],
[
"Siempre dices lo mismo. ¿Cuánto le hace falta comer?",
"你想问的是节目还剩多久：¿cuánto le falta?"
]
],
"en": "You always say the same thing. How much is left?"
},
{
"es": "Diez minutos. Te lo juro.",
"zh": "十分钟。我发誓。",
"en": "Ten minutes. I swear."
},
{
"es": "Está bien. Pero luego elijo yo, y sin quejarte.",
"zh": "行。不过之后我来选，你不许抱怨。",
"w": [
[
"Está bien. Pero luego elijo yo, y sin te quejar.",
"代词连在动词原形后面：sin quejarte。"
],
[
"Está bien. Pero luego eligió yo, y sin quejarte.",
"“我选”是 elijo。"
]
],
"en": "All right. But then I choose, and no complaining."
},
{
"es": "¿Y si vemos algo que nos guste a los dos?",
"zh": "要不看个我们俩都喜欢的？",
"en": "What if we watch something we both like?"
},
{
"es": "Eso sí que es una buena idea. ¡Haz sitio en el sofá!",
"zh": "这才是好主意嘛。沙发上给我让个位！",
"w": [
[
"Eso sí que es una buena idea. ¡Haz sitio en la sopa!",
"sopa 是汤，沙发是 sofá！"
],
[
"Eso si que es una buena idea. ¡Hazte sitio al sofá!",
"“让出位置”是 haz sitio；sí 要有重音。"
]
],
"en": "Now that's a good idea. Make room on the sofa!"
}
],
"lv": "B1",
"e": [
[
"¡Me toca a mí!",
"该我了！",
"It's my turn!"
],
[
"Siempre dices lo mismo.",
"你每次都这么说。",
"You always say the same thing."
],
[
"¿Cuánto le falta?",
"还剩多久？",
"How much is left?"
],
[
"¡Haz sitio!",
"让个位！",
"Make room!"
]
],
"q": [
[
"¿Por qué cosas discutes con tus hermanos o amigos?",
"你和兄弟姐妹或朋友为什么事吵架？",
"What do you argue about with your siblings or friends?"
],
[
"Inventa tres reglas para compartir la tele.",
"为大家共用电视定三条规则。",
"Invent three rules for sharing the TV."
]
],
"note": "estar a punto de + 动词原形 = 马上就要……：está a punto de acabar。Eso sí que… 用来强调：“这才是……嘛！”"
},
{
"id": "perro",
"es": "¡Quiero un perro!",
"zh": "说服家人养狗",
"ic": "1F415",
"who": "Papá",
"goal": "说服、保证、回应担心",
"t": [
{
"es": "¿Otra vez con lo del perro?",
"zh": "又提养狗的事？",
"en": "The dog thing again?"
},
{
"es": "Es que todos mis amigos tienen una mascota menos yo.",
"zh": "因为我的朋友都有宠物，只有我没有。",
"w": [
[
"Es que todos mis amigos tienen una mascota menos mí.",
"menos 后面用 yo。"
],
[
"Es que todos mis amigos tienen una máscara menos yo.",
"máscara 是面具，宠物是 mascota。"
]
],
"en": "It's just that all my friends have a pet except me."
},
{
"es": "Un perro da mucho trabajo. ¿Quién lo va a sacar?",
"zh": "养狗很费事。谁去遛？",
"en": "A dog is a lot of work. Who's going to walk it?"
},
{
"es": "Lo sacaría yo todos los días, aunque lloviera.",
"zh": "我每天去遛，就算下雨也去。",
"w": [
[
"Lo sacaría yo todos los días, aunque llovió.",
"“就算下雨”是假设：aunque lloviera。"
],
[
"Lo secaría yo todos los días, aunque lloviera.",
"secar 是“弄干”，“遛（带出去）”是 sacar。"
]
],
"en": "I'd walk it every day, even if it rained."
},
{
"es": "¿Y en vacaciones? ¿Con quién lo dejamos?",
"zh": "那放假呢？交给谁？",
"en": "And in the holidays? Who do we leave it with?"
},
{
"es": "Podríamos llevárnoslo. Hay hoteles que los admiten.",
"zh": "我们可以带上它。有些酒店允许带狗。",
"w": [
[
"Podríamos llevarnos lo. Hay hoteles que los admiten.",
"代词要连写：llevárnoslo。"
],
[
"Podríamos llevárnoslo. Hay hoteles que los admiran.",
"admirar 是“欣赏”，“允许”是 admitir。"
]
],
"en": "We could take it with us. There are hotels that accept them."
},
{
"es": "Bueno… Lo hablaré con tu madre, pero no te prometo nada.",
"zh": "好吧……我和你妈妈商量，但不保证。",
"en": "Well… I'll talk to your mother about it, but I'm not promising anything."
},
{
"es": "¡Eres el mejor! ¿Y si adoptamos uno de la protectora?",
"zh": "你最好了！要不我们从救助站领养一只？",
"w": [
[
"¡Eres el mejor! ¿Y si adaptamos uno de la protectora?",
"adaptar 是“改编、适应”，领养是 adoptar。"
],
[
"¡Eres lo mejor! ¿Y si adoptamos uno del protector solar?",
"protector solar 是防晒霜！救助站是 protectora。"
]
],
"en": "You're the best! What if we adopt one from the shelter?"
}
],
"lv": "B1",
"e": [
[
"Es que…",
"因为……",
"It's just that…"
],
[
"Lo haría yo todos los días.",
"我每天都会做。",
"I'd do it every day."
],
[
"Aunque lloviera.",
"就算下雨也一样。",
"Even if it rained."
],
[
"No te prometo nada.",
"我不保证。",
"I'm not promising anything."
]
],
"q": [
[
"¿Qué animal te gustaría tener? Convence a tu familia.",
"你想养什么动物？说服你的家人。",
"What animal would you like to have? Convince your family."
],
[
"¿Es mejor comprar un animal o adoptarlo? ¿Por qué?",
"买动物好还是领养好？为什么？",
"Is it better to buy an animal or adopt one? Why?"
]
],
"note": "“遛狗”说 sacar al perro（带狗出去）。Lo del perro 是“关于狗的那件事”，lo de… 在口语里非常常用。"
},
{
"id": "enfermo",
"es": "Malo en casa",
"zh": "生病在家",
"ic": "1F912",
"who": "Papá",
"goal": "说症状、谈怎么补课",
"t": [
{
"es": "¿Qué tal has dormido? Todavía tienes mala cara.",
"zh": "睡得怎么样？你脸色还是不好。",
"en": "How did you sleep? You still don't look well."
},
{
"es": "Fatal. He estado tosiendo toda la noche.",
"zh": "糟透了。我咳了一整夜。",
"w": [
[
"Fatal. He estado tosido toda la noche.",
"一直在做用 -ndo：tosiendo。"
],
[
"Fatal. He estado toreando toda la noche.",
"torear 是斗牛！咳嗽是 toser。"
]
],
"en": "Awful. I was coughing all night."
},
{
"es": "Entonces hoy te quedas en casa.",
"zh": "那今天你待在家里。",
"en": "Then you're staying at home today."
},
{
"es": "¡Pero hoy tenía que exponer mi trabajo!",
"zh": "可是今天我本来要做报告的！",
"w": [
[
"¡Pero hoy tenía que explotar mi trabajo!",
"explotar 是“爆炸”，“做报告”是 exponer。"
],
[
"¡Pero hoy tuve exponer mi trabajo!",
"“本来得……”是 tenía que + 动词原形。"
]
],
"en": "But I was supposed to present my project today!"
},
{
"es": "Llamaré al cole. Seguro que puedes hacerlo otro día.",
"zh": "我给学校打电话。你肯定可以改天做。",
"en": "I'll call the school. I'm sure you can do it another day."
},
{
"es": "Vale. ¿Le puedes pedir a Pablo que me pase los deberes?",
"zh": "好。你能请 Pablo 把作业发给我吗？",
"w": [
[
"Vale. ¿Le puedes pedir a Pablo que me pasa los deberes?",
"pedir que + 虚拟式：pase。"
],
[
"Vale. ¿Le puedes pedir a Pablo que me pise los deberes?",
"pisar 是“踩”，“传给我”是 pasar。"
]
],
"en": "OK. Can you ask Pablo to send me the homework?"
},
{
"es": "Claro. ¿Te apetece un caldo calentito?",
"zh": "当然。想喝点热汤吗？",
"en": "Of course. Do you fancy some nice hot broth?"
},
{
"es": "Ahora no tengo hambre. Prefiero dormir un rato.",
"zh": "现在不饿。我想睡一会儿。",
"w": [
[
"Ahora no soy hambre. Prefiero dormir un rato.",
"“饿”用 tener：tengo hambre。"
],
[
"Ahora no tengo hombre. Prefiero dormir un rato.",
"hombre 是男人，饿是 hambre！"
]
],
"en": "I'm not hungry now. I'd rather sleep for a while."
}
],
"lv": "B1",
"e": [
[
"Tengo mala cara.",
"我脸色不好。",
"I don't look well."
],
[
"He estado tosiendo.",
"我一直在咳嗽。",
"I've been coughing."
],
[
"No me apetece.",
"我不想要。",
"I don't feel like it."
],
[
"Prefiero dormir un rato.",
"我想睡一会儿。",
"I'd rather sleep for a while."
]
],
"q": [
[
"¿Qué haces cuando te quedas malo en casa?",
"生病在家的时候你做什么？",
"What do you do when you're off sick at home?"
],
[
"¿Quién te cuida mejor cuando estás enfermo? ¿Cómo?",
"生病时谁最会照顾你？怎么照顾？",
"Who looks after you best when you're ill? How?"
]
],
"note": "口语里“生病”常说 estar malo / estar mala，注意 ser malo 是“人坏”。¿Te apetece…? 是“你想不想……？”，在西班牙天天能听到。"
},
{
"id": "llamar",
"es": "Llamar al abuelo",
"zh": "给爷爷打电话",
"ic": "1F4DE",
"who": "El abuelo",
"goal": "关心长辈、讲近况",
"t": [
{
"es": "¡Qué sorpresa! ¿Cómo va todo, cariño?",
"zh": "真是惊喜！一切都好吗，宝贝？",
"en": "What a surprise! How's everything going, sweetheart?"
},
{
"es": "Muy bien. Te llamaba para ver cómo estabas.",
"zh": "很好。我打电话来看看你好不好。",
"w": [
[
"Muy bien. Te llamaba para ver cómo eras.",
"问身体近况用 estar：cómo estabas。"
],
[
"Muy bien. Te llamabas para ver cómo estabas.",
"te llamabas 是“你（以前）叫……”，“我给你打电话”是 te llamaba。"
]
],
"en": "Very well. I was calling to see how you were."
},
{
"es": "Pues mucho mejor desde que oigo tu voz.",
"zh": "听到你的声音就好多了。",
"en": "Much better now that I hear your voice."
},
{
"es": "¿Ya se te ha curado la rodilla?",
"zh": "你的膝盖好了吗？",
"w": [
[
"¿Ya se te ha cocido la rodilla?",
"cocer 是“煮”，“治好”是 curar。"
],
[
"¿Ya te has curado de la rosquilla?",
"rosquilla 是甜甜圈，膝盖是 rodilla。"
]
],
"en": "Has your knee got better?"
},
{
"es": "Casi. El médico dice que tengo que andar cada día.",
"zh": "差不多了。医生说我每天得走走路。",
"en": "Nearly. The doctor says I have to walk every day."
},
{
"es": "Cuando vaya a verte, saldremos a pasear juntos.",
"zh": "等我去看你，我们一起去散步。",
"w": [
[
"Cuando voy a verte, saldremos a pasear juntos.",
"将来的“等到……时”：cuando vaya。"
],
[
"Cuando vaya a verte, saliremos a pasear juntos.",
"salir 的将来时不规则：saldremos。"
]
],
"en": "When I come to see you, we'll go for a walk together."
},
{
"es": "¡Qué ganas tengo! ¿Cuándo venís?",
"zh": "我好期待！你们什么时候来？",
"en": "I can't wait! When are you all coming?"
},
{
"es": "En cuanto acabe el curso. ¡Un beso muy fuerte!",
"zh": "学期一结束就来。大大的亲亲！",
"w": [
[
"En cuanto acaba el curso. ¡Un beso muy fuerte!",
"还没发生，en cuanto + 虚拟式：acabe。"
],
[
"En cuanto acabe el curso. ¡Un peso muy fuerte!",
"peso 是“重量”，亲亲是 beso！"
]
],
"en": "As soon as the school year ends. A big kiss!"
}
],
"lv": "B1",
"e": [
[
"Te llamaba para…",
"我打电话是想……",
"I was calling to…"
],
[
"¿Cómo va todo?",
"一切都好吗？",
"How's everything going?"
],
[
"¡Qué ganas tengo!",
"我好期待！",
"I can't wait!"
],
[
"¡Un beso muy fuerte!",
"大大的亲亲！",
"A big kiss!"
]
],
"q": [
[
"Llama a tu abuelo o a tu abuela y cuéntale tu semana.",
"打电话给爷爷或奶奶，讲讲你这一周。",
"Call your grandfather or grandmother and tell them about your week."
],
[
"¿Qué has aprendido de tus abuelos?",
"你从爷爷奶奶那里学到了什么？",
"What have you learned from your grandparents?"
]
],
"note": "西班牙人和家人打电话，结尾常说 Un beso（一个吻）或 Un abrazo（一个拥抱）。口语里 Te llamaba para… 比 Te llamo para… 更委婉。"
},
{
"id": "paquete",
"es": "Llega un paquete",
"zh": "收快递",
"ic": "1F4E6",
"who": "El repartidor",
"goal": "开门、签收、传话",
"t": [
{
"es": "¡Hola! Traigo un paquete para la familia García.",
"zh": "您好！我有一个 García 家的包裹。",
"en": "Hello! I've got a parcel for the García family."
},
{
"es": "Se ha equivocado. Los García viven en el piso de arriba.",
"zh": "您弄错了。García 家住楼上。",
"w": [
[
"Se ha equivocado. Los García viven en el piso arriba de.",
"“楼上那层”是 el piso de arriba。"
],
[
"Me he equivocado. Los García viven en el piso de arriba.",
"弄错的是他，不是你：se ha equivocado。"
]
],
"en": "You've got the wrong flat. The Garcías live upstairs."
},
{
"es": "Es que no contesta nadie. ¿Se lo puedes dar tú?",
"zh": "可是没人应门。你能转交吗？",
"en": "The thing is, nobody's answering. Can you give it to them?"
},
{
"es": "Un momento, que se lo pregunto a mi padre.",
"zh": "等一下，我问问我爸爸。",
"w": [
[
"Un momento, que lo pido a mi padre.",
"“问”是 preguntar，pedir 是“要、请求”。"
],
[
"Un momento, que se lo pregunto mi padre.",
"“问我爸爸”要加 a：a mi padre。"
]
],
"en": "One moment, I'll ask my father."
},
{
"es": "Gracias. Solo necesito una firma y un nombre.",
"zh": "谢谢。我只需要签名和姓名。",
"en": "Thanks. I just need a signature and a name."
},
{
"es": "Dice que sí. ¿Dónde hay que firmar?",
"zh": "他说可以。在哪儿签？",
"w": [
[
"Dice que si. ¿Dónde hay que firmar?",
"“可以、是”要有重音：sí。"
],
[
"Dice que sí. ¿Dónde hay que afirmar?",
"afirmar 是“肯定”，签名是 firmar。"
]
],
"en": "He says yes. Where do you have to sign?"
},
{
"es": "Aquí abajo. ¡Muchas gracias, me has salvado!",
"zh": "在下面这里。太谢谢了，你救了我！",
"en": "Down here. Thank you so much, you've saved me!"
},
{
"es": "De nada. Se lo doy en cuanto lleguen.",
"zh": "不客气。他们一到我就转交。",
"w": [
[
"De nada. Le lo doy en cuanto lleguen.",
"le + lo 变成 se lo。"
],
[
"De nada. Se lo doy en cuanto llegaron.",
"还没发生：en cuanto lleguen。"
]
],
"en": "You're welcome. I'll give it to them as soon as they arrive."
}
],
"lv": "B1",
"e": [
[
"Se ha equivocado.",
"您弄错了。",
"You've got the wrong one."
],
[
"Un momento, por favor.",
"请等一下。",
"One moment, please."
],
[
"¿Dónde hay que firmar?",
"在哪儿签？",
"Where do you have to sign?"
],
[
"Se lo doy en cuanto lleguen.",
"他们一到我就给他们。",
"I'll give it to them as soon as they arrive."
]
],
"q": [
[
"¿Cuál es el mejor regalo que has recibido? ¿Quién te lo dio?",
"你收到过最棒的礼物是什么？谁送的？",
"What's the best present you've ever received? Who gave it to you?"
],
[
"¿Qué normas tenéis en casa cuando llaman a la puerta?",
"有人敲门时，你们家有什么规矩？",
"What rules do you have at home when someone knocks on the door?"
]
],
"note": "有陌生人敲门时，孩子应该先叫大人，就像对话里那样。姓氏前面加 los 表示“一家人”：los García。"
},
{
"id": "taxi",
"es": "En el taxi",
"zh": "坐出租车",
"ic": "1F695",
"who": "El taxista",
"goal": "说地址、赶时间、付钱",
"t": [
{
"es": "Buenas. ¿A dónde vamos?",
"zh": "你好。去哪儿？",
"en": "Hello. Where to?"
},
{
"es": "A la calle Goya, por favor. Vamos con un poco de prisa.",
"zh": "去戈雅街，谢谢。我们有点赶时间。",
"w": [
[
"A la calle Goya, por favor. Vamos con un poco de pizza.",
"赶时间是 prisa，披萨是 pizza！"
],
[
"A la calle Goya, por favor. Estamos un poco prisa.",
"“赶时间”是 ir con prisa 或 tener prisa。"
]
],
"en": "To Goya Street, please. We're in a bit of a hurry."
},
{
"es": "A esta hora hay mucho tráfico. Lo intentaré.",
"zh": "这个时间很堵。我尽量。",
"en": "There's a lot of traffic at this time. I'll try."
},
{
"es": "¿Cuánto cree que tardaremos?",
"zh": "您觉得要多久？",
"w": [
[
"¿Cuánto cree que tardemos?",
"creer que（肯定）后面用普通式：tardaremos。"
],
[
"¿Cuánto cree que tarde es?",
"问需要多久用 tardar。"
]
],
"en": "How long do you think we'll take?"
},
{
"es": "Unos veinte minutos. ¿Os molesta la música?",
"zh": "大概二十分钟。音乐吵到你们吗？",
"en": "About twenty minutes. Does the music bother you?"
},
{
"es": "No, al contrario. ¿Podría bajar un poco la ventanilla?",
"zh": "不会，正相反。能把车窗开一点吗？",
"w": [
[
"No, al contrario. ¿Podría bajar un poco de la ventanilla?",
"这是“从车窗下去一点”！"
],
[
"No, al contrario. ¿Podría bajar un poco la ventaja?",
"ventaja 是“优势”，车窗是 ventanilla。"
]
],
"en": "No, quite the opposite. Could you open the window a little?"
},
{
"es": "Claro. Ya hemos llegado. Son once con cincuenta.",
"zh": "当然。到了。十一欧五十分。",
"en": "Of course. Here we are. That's eleven fifty."
},
{
"es": "¿Se puede pagar con tarjeta?",
"zh": "可以刷卡吗？",
"w": [
[
"¿Se puede pagar con tarta?",
"tarta 是蛋糕！刷卡是 con tarjeta。"
],
[
"¿Se puede pegar con tarjeta?",
"pegar 是“打、粘”，付钱是 pagar。"
]
],
"en": "Can I pay by card?"
}
],
"lv": "B1",
"e": [
[
"Vamos con prisa.",
"我们赶时间。",
"We're in a hurry."
],
[
"¿Cuánto tardaremos?",
"我们要多久？",
"How long will we take?"
],
[
"¿Se puede pagar con tarjeta?",
"可以刷卡吗？",
"Can I pay by card?"
],
[
"Déjenos aquí, por favor.",
"请让我们在这儿下车。",
"Drop us off here, please."
]
],
"q": [
[
"Llegas tarde a un sitio importante. ¿Qué haces?",
"你去重要的地方要迟到了。怎么办？",
"You're late for something important. What do you do?"
],
[
"¿Cómo serán los coches dentro de cincuenta años?",
"五十年后的汽车会是什么样？",
"What will cars be like in fifty years?"
]
],
"note": "汽车、火车、飞机的“小窗”叫 ventanilla，家里的窗户叫 ventana。al contrario 是“正相反”，回答时很有用。"
},
{
"id": "avion",
"es": "En el aeropuerto",
"zh": "在机场",
"ic": "2708",
"who": "El empleado",
"goal": "托运、过安检、问登机口",
"t": [
{
"es": "Buenos días. ¿Vais a facturar alguna maleta?",
"zh": "早上好。你们要托运行李吗？",
"en": "Good morning. Are you checking in any bags?"
},
{
"es": "Sí, esta grande. La pequeña la llevamos con nosotros.",
"zh": "要，这个大的。小的我们随身带。",
"w": [
[
"Sí, esta grande. La pequeña la llevamos con nos.",
"介词后面用 nosotros。"
],
[
"Sí, este grande. El pequeño lo llevamos con nosotros.",
"maleta 是阴性：esta, la pequeña。"
]
],
"en": "Yes, this big one. We're taking the small one with us."
},
{
"es": "¿Lleváis líquidos o algo que corte?",
"zh": "有没有带液体或尖锐物品？",
"en": "Are you carrying any liquids or anything sharp?"
},
{
"es": "No, solo un libro y algo de comer para el viaje.",
"zh": "没有，只有一本书和路上吃的东西。",
"w": [
[
"No, solo un libro y nada de comer para el viaje.",
"后面说“带了吃的”，要用 algo。"
],
[
"No, solo un libro y algo de comer para el viejo.",
"viejo 是“老人”，旅途是 viaje。"
]
],
"en": "No, just a book and something to eat on the journey."
},
{
"es": "Muy bien. ¿Queréis ventanilla o pasillo?",
"zh": "很好。要靠窗还是靠过道？",
"en": "Very good. Would you like a window or an aisle seat?"
},
{
"es": "Ventanilla, si puede ser. Me encanta ver las nubes.",
"zh": "靠窗，如果可以的话。我最喜欢看云了。",
"w": [
[
"Ventanilla, si puede ser. Me encantan ver las nubes.",
"喜欢做某事，用单数 me encanta。"
],
[
"Ventanilla, si puede ser. Me encanta ver las nueves.",
"nueve 是九，云是 nubes。"
]
],
"en": "Window, if possible. I love looking at the clouds."
},
{
"es": "Aquí tenéis las tarjetas. Embarcáis a las diez por la puerta seis.",
"zh": "这是登机牌。十点在六号门登机。",
"en": "Here are your boarding passes. You board at ten at gate six."
},
{
"es": "Gracias. ¿Hay que pasar antes el control?",
"zh": "谢谢。要先过安检吗？",
"w": [
[
"Gracias. ¿Hay que pasear antes el control?",
"pasear 是“散步”，“通过”是 pasar。"
],
[
"Gracias. ¿Hay pasar antes el control?",
"“必须”是 hay que + 动词原形。"
]
],
"en": "Thank you. Do we have to go through security first?"
}
],
"lv": "B1",
"e": [
[
"¿Por qué puerta sale?",
"从几号门出发？",
"Which gate does it leave from?"
],
[
"Ventanilla, por favor.",
"靠窗，谢谢。",
"Window, please."
],
[
"El vuelo lleva retraso.",
"航班晚点了。",
"The flight is delayed."
],
[
"¿Hay que facturar esta maleta?",
"这个行李要托运吗？",
"Do we have to check in this bag?"
]
],
"q": [
[
"¿Qué metes siempre en tu mochila cuando viajas?",
"旅行时你书包里一定会放什么？",
"What do you always put in your backpack when you travel?"
],
[
"Tu vuelo sale con cinco horas de retraso. ¿Qué haces?",
"你的航班晚点五个小时。你做什么？",
"Your flight is delayed by five hours. What do you do?"
]
],
"note": "“托运行李”是 facturar，“登机”是 embarcar。Me encanta + 动词原形，永远用单数：me encanta ver, me encanta viajar。"
},
{
"id": "hotel",
"es": "En el hotel",
"zh": "住酒店",
"ic": "1F3E8",
"who": "El recepcionista",
"goal": "办入住、反映问题",
"t": [
{
"es": "Bienvenidos. ¿Tenéis una reserva?",
"zh": "欢迎光临。你们有预订吗？",
"en": "Welcome. Do you have a booking?"
},
{
"es": "Sí, a nombre de mi madre, que está aparcando.",
"zh": "有，用我妈妈的名字订的，她在停车。",
"w": [
[
"Sí, al nombre a mi madre, que está aparcando.",
"“以……的名义”是 a nombre de。"
],
[
"Sí, a nombre de mi madre, que está apagando.",
"apagar 是“关掉”，停车是 aparcar。"
]
],
"en": "Yes, in my mother's name. She's parking the car."
},
{
"es": "Aquí está: dos noches, habitación doscientos cinco.",
"zh": "找到了：两晚，二〇五房间。",
"en": "Here it is: two nights, room two hundred and five."
},
{
"es": "Perdone, ¿a qué hora se sirve el desayuno?",
"zh": "请问早餐几点供应？",
"w": [
[
"Perdone, ¿a qué hora se sirva el desayuno?",
"普通问句用 se sirve。"
],
[
"Perdone, ¿a qué hora se sirve el disfraz?",
"disfraz 是化装服，早餐是 desayuno。"
]
],
"en": "Excuse me, what time is breakfast served?"
},
{
"es": "De siete a diez. ¿Todo bien con la habitación?",
"zh": "七点到十点。房间还好吗？",
"en": "From seven to ten. Is everything all right with the room?"
},
{
"es": "La verdad es que no. No sale agua caliente.",
"zh": "说实话，不太好。没有热水。",
"w": [
[
"La verdad es que no. No sale agua caliento.",
"“热的”是 caliente，阴阳性一样。"
],
[
"La verdad es que no. No salta agua caliente.",
"saltar 是“跳”，水“出来”是 salir。"
]
],
"en": "Actually, no. There's no hot water."
},
{
"es": "¡Vaya! Ahora mismo sube alguien a mirarlo.",
"zh": "哎呀！马上派人上去看看。",
"en": "Oh dear! Someone will come up to look at it right away."
},
{
"es": "Gracias. Por cierto, ¿cuál es la contraseña del wifi?",
"zh": "谢谢。对了，无线网密码是多少？",
"w": [
[
"Gracias. Por cierto, ¿qué es la contraseña del wifi?",
"问“是哪个、是多少”用 cuál es。"
],
[
"Gracias. Por ciento, ¿cuál es la contraseña del wifi?",
"por ciento 是“百分之”，“对了”是 por cierto。"
]
],
"en": "Thanks. By the way, what's the wifi password?"
}
],
"lv": "B1",
"e": [
[
"Tengo una reserva a nombre de…",
"我有预订，名字是……",
"I have a booking in the name of…"
],
[
"No funciona…",
"……坏了。",
"… doesn't work."
],
[
"Por cierto…",
"对了……",
"By the way…"
],
[
"¿Cuál es la contraseña del wifi?",
"无线网密码是多少？",
"What's the wifi password?"
]
],
"q": [
[
"Describe el hotel de tus sueños.",
"描述你梦想中的酒店。",
"Describe the hotel of your dreams."
],
[
"En tu habitación hay mucho ruido. ¿Qué dices en recepción?",
"你的房间很吵。你对前台怎么说？",
"Your room is very noisy. What do you say at reception?"
]
],
"note": "por cierto 是“对了、顺便说一句”，用来换话题。问答案是“某一个”的东西用 ¿cuál es…?：电话、地址、密码、名字都一样。"
},
{
"id": "autobus",
"es": "En la parada",
"zh": "等公交车",
"ic": "1F68F",
"who": "Un señor",
"goal": "问车次、让座、聊天",
"t": [
{
"es": "Perdona, ¿sabes si ha pasado ya el veintisiete?",
"zh": "请问，二十七路过去了吗？",
"en": "Excuse me, do you know if the twenty-seven has already gone?"
},
{
"es": "Acaba de irse, pero pasan cada diez minutos.",
"zh": "刚走，不过每十分钟有一班。",
"w": [
[
"Acaba de se ir, pero pasan cada diez minutos.",
"代词连在后面：irse。"
],
[
"Acaba de irse, pero pesan cada diez minutos.",
"pesar 是“称重”，“经过”是 pasar。"
]
],
"en": "It's just left, but they come every ten minutes."
},
{
"es": "Uf, y con lo que pesa la compra…",
"zh": "唉，买的东西又这么重……",
"en": "Phew, and the shopping is so heavy…"
},
{
"es": "Siéntese aquí, por favor. Yo puedo esperar de pie.",
"zh": "您坐这儿吧。我可以站着等。",
"w": [
[
"Siéntate aquí, por favor. Yo puedo esperar de pie.",
"对不认识的老人用 usted：siéntese。"
],
[
"Siéntese aquí, por favor. Yo puedo esperar a pie.",
"“站着”是 de pie，a pie 是“步行”。"
]
],
"en": "Please sit here. I can wait standing up."
},
{
"es": "¡Qué educación! Ya no se ve mucho.",
"zh": "真有礼貌！现在不多见了。",
"en": "What good manners! You don't see that much any more."
},
{
"es": "No es nada. ¿Quiere que le ayude a subir las bolsas?",
"zh": "没什么。要我帮您把袋子拿上车吗？",
"w": [
[
"No es nada. ¿Quiere que le ayudo a subir las bolsas?",
"querer que + 虚拟式：ayude。"
],
[
"No es nada. ¿Quiere que le ayude a subir las bolas?",
"bolas 是球，袋子是 bolsas。"
]
],
"en": "It's nothing. Would you like me to help you get your bags on?"
},
{
"es": "Te lo agradezco mucho. Mira, ahí viene.",
"zh": "太感谢你了。看，车来了。",
"en": "I really appreciate it. Look, here it comes."
},
{
"es": "Pase usted primero. ¡Cuidado con el escalón!",
"zh": "您先上。小心台阶！",
"w": [
[
"Pasa usted primero. ¡Cuidado con el escalón!",
"usted 的命令式：pase。"
],
[
"Pase usted primero. ¡Cuidado con el escolar!",
"escolar 是“学生的”，台阶是 escalón。"
]
],
"en": "After you. Mind the step!"
}
],
"lv": "B1",
"e": [
[
"Acaba de irse.",
"刚走。",
"It's just left."
],
[
"Siéntese, por favor.",
"您请坐。",
"Please, sit down."
],
[
"¿Quiere que le ayude?",
"要我帮您吗？",
"Would you like me to help you?"
],
[
"¡Cuidado con el escalón!",
"小心台阶！",
"Mind the step!"
]
],
"q": [
[
"¿Has ayudado alguna vez a un desconocido? ¿Qué pasó?",
"你帮助过陌生人吗？发生了什么？",
"Have you ever helped a stranger? What happened?"
],
[
"¿Qué es ser educado para ti? Pon ejemplos.",
"你觉得什么是有礼貌？举几个例子。",
"What does being polite mean to you? Give examples."
]
],
"note": "对不认识的长辈用 usted：siéntese, pase usted。“帮您”是 le ayudo；对女士也常说 la ayudo。"
},
{
"id": "ropa",
"es": "Comprar ropa",
"zh": "买衣服试尺码",
"ic": "1F455",
"who": "El dependiente",
"goal": "说款式、试穿、做决定",
"t": [
{
"es": "¿Te ayudo a buscar algo?",
"zh": "需要帮你找什么吗？",
"en": "Can I help you find something?"
},
{
"es": "Buscaba una sudadera con capucha, que abrigue bastante.",
"zh": "我想找一件带帽子的卫衣，要暖和一点的。",
"w": [
[
"Buscaba una sudadera con capucha, que abrigara bastantes.",
"修饰动词的 bastante 不变，要找的东西用 que abrigue。"
],
[
"Buscaba una sudadera con cuchara, que abrigue bastante.",
"cuchara 是勺子！帽兜是 capucha。"
]
],
"en": "I was looking for a hoodie, one that's quite warm."
},
{
"es": "Tenemos estas. ¿Las prefieres lisas o con dibujos?",
"zh": "有这些。你喜欢纯色还是有图案的？",
"en": "We've got these. Do you prefer plain ones or ones with a design?"
},
{
"es": "Lisa, que combina con todo. ¿Me la puedo probar?",
"zh": "纯色的，好搭配。我可以试试吗？",
"w": [
[
"Lisa, que combina con todo. ¿Me la puedo aprobar?",
"aprobar 是“通过考试”，“试穿”是 probarse。"
],
[
"Liso, que combina con todo. ¿Me lo puedo probar?",
"sudadera 是阴性：lisa… la。"
]
],
"en": "Plain, it goes with everything. Can I try it on?"
},
{
"es": "Claro. ¿Cómo te queda?",
"zh": "当然。穿着怎么样？",
"en": "Of course. How does it fit?"
},
{
"es": "Me aprieta un poco de los hombros.",
"zh": "肩膀有点紧。",
"w": [
[
"Me aprieto un poco de los hombros.",
"“衣服勒我”，主语是衣服：me aprieta。"
],
[
"Me aprieta un poco de los hombres.",
"hombres 是男人们，肩膀是 hombros！"
]
],
"en": "It's a bit tight on the shoulders."
},
{
"es": "Te traigo una talla más. ¿La quieres en otro color?",
"zh": "我给你拿大一号的。要别的颜色吗？",
"en": "I'll bring you one size up. Do you want it in another colour?"
},
{
"es": "No, en este mismo. ¿Está rebajada?",
"zh": "不用，就这个颜色。打折吗？",
"w": [
[
"No, en este mismo. ¿Está rebanada?",
"rebanada 是“切片（面包）”，打折是 rebajada。"
],
[
"No, en esta misma. ¿Es rebajado?",
"color 是阳性：este mismo；衣服是阴性：está rebajada。"
]
],
"en": "No, in this same one. Is it reduced?"
}
],
"lv": "B1",
"e": [
[
"¿Me lo puedo probar?",
"我可以试试吗？",
"Can I try it on?"
],
[
"Me aprieta un poco.",
"有点紧。",
"It's a bit tight."
],
[
"Combina con todo.",
"很好搭配。",
"It goes with everything."
],
[
"¿Está rebajado?",
"打折吗？",
"Is it reduced?"
]
],
"q": [
[
"¿Qué ropa te pones para sentirte bien?",
"你穿什么衣服感觉最自在？",
"What clothes do you wear to feel good?"
],
[
"¿Es buena idea llevar uniforme en el cole? ¿Por qué?",
"上学穿校服是好主意吗？为什么？",
"Is it a good idea to wear a school uniform? Why?"
]
],
"note": "说“我想找一件……的”而还没看到时，用虚拟式：una sudadera que abrigue。商店打折季叫 las rebajas。"
},
{
"id": "farmacia",
"es": "En la farmacia",
"zh": "去药店",
"ic": "1F48A",
"who": "El farmacéutico",
"goal": "替家人说明情况、听懂建议",
"t": [
{
"es": "Hola. ¿Qué necesitas?",
"zh": "你好。需要什么？",
"en": "Hello. What do you need?"
},
{
"es": "Vengo con mi padre. Me ha picado un bicho en el brazo.",
"zh": "我和爸爸一起来的。我胳膊被虫子咬了。",
"w": [
[
"Vengo con mi padre. He picado un bicho en el brazo.",
"是虫子咬你：me ha picado un bicho。"
],
[
"Vengo con mi padre. Me ha pintado un bicho en el brazo.",
"pintar 是“画”，“叮咬”是 picar。"
]
],
"en": "I'm here with my father. An insect has bitten me on the arm."
},
{
"es": "A ver… Está un poco hinchado. ¿Te pica mucho?",
"zh": "我看看……有点肿。很痒吗？",
"en": "Let's see… It's a bit swollen. Does it itch a lot?"
},
{
"es": "Sí, no puedo dejar de rascarme.",
"zh": "很痒，我忍不住一直挠。",
"w": [
[
"Sí, no puedo dejar rascarme.",
"“停止做”是 dejar de + 动词原形。"
],
[
"Sí, no puedo dejar de rascarse.",
"是“我”挠：rascarme。"
]
],
"en": "Yes, I can't stop scratching."
},
{
"es": "Intenta no tocarlo. ¿Tienes alguna alergia?",
"zh": "尽量别碰它。你对什么过敏吗？",
"en": "Try not to touch it. Do you have any allergies?"
},
{
"es": "Que yo sepa, no. ¿Es grave?",
"zh": "据我所知没有。严重吗？",
"w": [
[
"Que yo sé, no. ¿Es grave?",
"“据我所知”是固定说法 que yo sepa。"
],
[
"Que yo sepa, no. ¿Es graso?",
"graso 是“油腻的”，严重是 grave。"
]
],
"en": "Not that I know of. Is it serious?"
},
{
"es": "No parece, pero si empeora, id al médico.",
"zh": "看起来不严重，但如果变糟，就去看医生。",
"en": "It doesn't look like it, but if it gets worse, go to the doctor."
},
{
"es": "De acuerdo. ¿Me lo puede explicar otra vez, por si acaso?",
"zh": "好的。能再解释一遍吗，以防万一？",
"w": [
[
"De acuerdo. ¿Me lo puede explicar otra vez, por si caso?",
"“以防万一”是 por si acaso。"
],
[
"De acuerdo. ¿Me lo puede aplicar otra vez, por si acaso?",
"aplicar 是“涂抹、应用”，解释是 explicar。"
]
],
"en": "All right. Could you explain it to me again, just in case?"
}
],
"lv": "B1",
"e": [
[
"Me ha picado un bicho.",
"我被虫子咬了。",
"An insect has bitten me."
],
[
"Que yo sepa, no.",
"据我所知没有。",
"Not that I know of."
],
[
"Por si acaso.",
"以防万一。",
"Just in case."
],
[
"¿Es grave?",
"严重吗？",
"Is it serious?"
]
],
"q": [
[
"¿Qué llevarías en un botiquín de viaje?",
"你会在旅行急救包里放什么？",
"What would you put in a travel first-aid kit?"
],
[
"Cuenta una vez que te picó o te mordió un animal.",
"讲一次你被动物咬或叮的经历。",
"Tell me about a time an animal bit or stung you."
]
],
"note": "picar 有两个意思：“叮咬”和“发痒”：Me ha picado un bicho y me pica。这段只练语言，真的不舒服一定要告诉大人。"
},
{
"id": "correos",
"es": "En Correos",
"zh": "寄明信片",
"ic": "2709",
"who": "El empleado",
"goal": "寄东西、问时间和价钱",
"t": [
{
"es": "¿Qué querías enviar?",
"zh": "你想寄什么？",
"en": "What did you want to send?"
},
{
"es": "Esta postal a China y este paquete a Barcelona.",
"zh": "这张明信片寄到中国，这个包裹寄到巴塞罗那。",
"w": [
[
"Este postal a China y este paquete a Barcelona.",
"postal 是阴性：esta postal。"
],
[
"Esta postal a China y este paquete en Barcelona.",
"寄“到”某地用 a。"
]
],
"en": "This postcard to China and this parcel to Barcelona."
},
{
"es": "Para el paquete, rellena este papel.",
"zh": "包裹要填这张单子。",
"en": "For the parcel, fill in this form."
},
{
"es": "¿Aquí pongo mi dirección o la de mi amigo?",
"zh": "这里写我的地址还是我朋友的？",
"w": [
[
"¿Aquí pongo mi dirección o lo de mi amigo?",
"代替 la dirección：la de mi amigo。"
],
[
"¿Aquí pongo mi diversión o la de mi amigo?",
"diversión 是“娱乐”，地址是 dirección。"
]
],
"en": "Do I put my address here, or my friend's?"
},
{
"es": "Arriba, la de tu amigo. Detrás, la tuya.",
"zh": "上面写你朋友的，背面写你的。",
"en": "Your friend's at the top. Yours on the back."
},
{
"es": "¿Cuánto tardará en llegar la postal?",
"zh": "明信片要多久才能到？",
"w": [
[
"¿Cuánto tardará llegar la postal?",
"tardar en + 动词原形。"
],
[
"¿Cuánto tardará en llevar la postal?",
"“到达”是 llegar，llevar 是“带”。"
]
],
"en": "How long will the postcard take to arrive?"
},
{
"es": "Un par de semanas, más o menos.",
"zh": "两个星期左右。",
"en": "A couple of weeks, more or less."
},
{
"es": "Perfecto. Así llega justo antes de su cumpleaños.",
"zh": "太好了。正好在他生日前到。",
"w": [
[
"Perfecto. Así llega justo antes su cumpleaños.",
"“在……之前”是 antes de。"
],
[
"Perfecto. Así llegó justo antes de su cumpleaños.",
"还没到呢，不能用 llegó。"
]
],
"en": "Perfect. That way it'll arrive just before his birthday."
}
],
"lv": "B1",
"e": [
[
"Quería enviar esto a…",
"我想把这个寄到……",
"I'd like to send this to…"
],
[
"¿Cuánto tarda en llegar?",
"要多久才能到？",
"How long does it take to arrive?"
],
[
"Más o menos.",
"差不多、左右。",
"More or less."
],
[
"¿Dónde pongo la dirección?",
"地址写在哪儿？",
"Where do I put the address?"
]
],
"q": [
[
"Escribe una postal en voz alta a un amigo de España.",
"口头“写”一张明信片给西班牙的朋友。",
"“Write” a postcard out loud to a friend in Spain."
],
[
"¿Prefieres recibir una carta o un mensaje? ¿Por qué?",
"你喜欢收到信还是手机消息？为什么？",
"Do you prefer getting a letter or a message? Why?"
]
],
"note": "西班牙的邮局叫 Correos，标志是黄色的。un par de semanas 字面是“一对星期”，就是两个星期左右。"
},
{
"id": "peluqueria",
"es": "En la peluquería",
"zh": "剪头发",
"ic": "1F487",
"who": "El peluquero",
"goal": "说想剪什么样、表达满意",
"t": [
{
"es": "Siéntate. ¿Cómo lo quieres?",
"zh": "请坐。想剪成什么样？",
"en": "Have a seat. How would you like it?"
},
{
"es": "Corto por los lados y un poco más largo por arriba.",
"zh": "两边短，上面稍微长一点。",
"w": [
[
"Corto por las ladas y un poco más largo por arriba.",
"“两边”是 los lados。"
],
[
"Corto por los lagos y un poco más largo por arriba.",
"lagos 是湖！两边是 lados。"
]
],
"en": "Short at the sides and a bit longer on top."
},
{
"es": "¿Así de corto está bien?",
"zh": "这么短可以吗？",
"en": "Is this short enough?"
},
{
"es": "Un poco menos, que luego mi pelo parece un erizo.",
"zh": "别那么短，不然我的头发像刺猬。",
"w": [
[
"Un poco menos, que luego mi pelo parecen un erizo.",
"mi pelo 是单数：parece。"
],
[
"Un poco menos, que luego mi pelo aparece un erizo.",
"aparecer 是“出现”，“看起来像”是 parecer。"
]
],
"en": "A bit less, otherwise my hair looks like a hedgehog."
},
{
"es": "¡Ja, ja! No te muevas, que ya casi está.",
"zh": "哈哈！别动，马上就好。",
"en": "Ha, ha! Don't move, it's nearly done."
},
{
"es": "Es que me hace cosquillas en el cuello.",
"zh": "因为脖子好痒。",
"w": [
[
"Es que me hace cuchillos en el cuello.",
"cuchillos 是刀！“痒痒”是 cosquillas。"
],
[
"Es que me hago cosquillas en el cuello.",
"是它让你痒：me hace cosquillas。"
]
],
"en": "It's just that it tickles my neck."
},
{
"es": "Listo. ¿Qué te parece?",
"zh": "好了。你觉得怎么样？",
"en": "All done. What do you think?"
},
{
"es": "Me encanta. Es justo lo que quería.",
"zh": "太喜欢了。正是我想要的。",
"w": [
[
"Me encanta. Es justo que quería.",
"“我想要的东西”是 lo que quería。"
],
[
"Me encanta. Es injusto lo que quería.",
"injusto 是“不公平”，“正好”是 justo。"
]
],
"en": "I love it. It's exactly what I wanted."
}
],
"lv": "B1",
"e": [
[
"Corto por los lados.",
"两边短一点。",
"Short at the sides."
],
[
"No tan corto, por favor.",
"不要那么短，谢谢。",
"Not so short, please."
],
[
"Me hace cosquillas.",
"好痒。",
"It tickles."
],
[
"Es justo lo que quería.",
"正是我想要的。",
"It's exactly what I wanted."
]
],
"q": [
[
"¿Cómo has llevado el pelo en los últimos años?",
"这几年你的发型是什么样的？",
"How have you worn your hair over the last few years?"
],
[
"Si pudieras cambiar tu pelo un día, ¿cómo lo llevarías?",
"如果能换一天发型，你想要什么样的？",
"If you could change your hair for a day, how would you wear it?"
]
],
"note": "说发型用 llevar：Llevo el pelo corto。parecer（看起来像）和 aparecer（出现）很容易弄混。"
},
{
"id": "cumple",
"es": "Preparar una fiesta sorpresa",
"zh": "准备惊喜派对",
"ic": "1F382",
"who": "Pablo",
"goal": "保密、分工、商量礼物",
"t": [
{
"es": "¡Chis! Que Lucía no se entere de nada.",
"zh": "嘘！别让 Lucía 知道。",
"en": "Shh! Don't let Lucía find out anything."
},
{
"es": "Tranqui, no he dicho ni una palabra.",
"zh": "放心，我一个字都没说。",
"w": [
[
"Tranqui, no he decido ni una palabra.",
"decir 的分词是 dicho。"
],
[
"Tranqui, he dicho ni una palabra.",
"ni una palabra 前面要有 no。"
]
],
"en": "Relax, I haven't said a word."
},
{
"es": "Bien. ¿Quién se encarga de la tarta?",
"zh": "好。谁负责蛋糕？",
"en": "Good. Who's in charge of the cake?"
},
{
"es": "Yo la traigo, con tal de que tú pongas la música.",
"zh": "我带来，只要你负责音乐。",
"w": [
[
"Yo la traigo, con tal de que tú pones la música.",
"con tal de que（只要）+ 虚拟式：pongas。"
],
[
"Yo lo traigo, con tal de que tú pongas la música.",
"tarta 是阴性：la traigo。"
]
],
"en": "I'll bring it, as long as you do the music."
},
{
"es": "Trato hecho. ¿Y el regalo?",
"zh": "成交。那礼物呢？",
"en": "Deal. And the present?"
},
{
"es": "Si ponemos cinco euros cada uno, le compramos algo chulo.",
"zh": "每人出五欧元，就能给她买个好东西。",
"w": [
[
"Si pondremos cinco euros cada uno, le compramos algo chulo.",
"si 后面用现在时：ponemos。"
],
[
"Si ponemos cinco euros cada uno, la compramos algo chulo.",
"“给她买”用 le。"
]
],
"en": "If we each put in five euros, we can get her something cool."
},
{
"es": "¡Que viene, que viene! ¡Apagad la luz!",
"zh": "来了，来了！关灯！",
"en": "She's coming, she's coming! Turn off the light!"
},
{
"es": "¡Todos escondidos! Una, dos y tres… ¡Sorpresa!",
"zh": "大家都藏好！一、二、三……惊喜！",
"w": [
[
"¡Todos escondidos! Una, dos y tres… ¡Sospecha!",
"sospecha 是“怀疑”，惊喜是 sorpresa。"
],
[
"¡Todos encendidos! Una, dos y tres… ¡Sorpresa!",
"encendido 是“开着的（灯）”，躲好是 escondidos。"
]
],
"en": "Everybody hide! One, two, three… Surprise!"
}
],
"lv": "B1",
"e": [
[
"Que no se entere.",
"别让他（她）知道。",
"Don't let him (her) find out."
],
[
"¿Quién se encarga de…?",
"谁负责……？",
"Who's in charge of…?"
],
[
"Con tal de que…",
"只要……",
"As long as…"
],
[
"¡Sorpresa!",
"惊喜！",
"Surprise!"
]
],
"q": [
[
"Organiza una fiesta sorpresa. ¿Qué haces primero?",
"组织一次惊喜派对。你先做什么？",
"Organise a surprise party. What do you do first?"
],
[
"¿Te gustan las sorpresas o prefieres saberlo todo antes?",
"你喜欢惊喜，还是喜欢提前知道？",
"Do you like surprises or do you prefer to know everything beforehand?"
]
],
"note": "tranqui 是 tranquilo / tranquila 的口语缩短版。enterarse 是“得知、发现”：¿Te has enterado?（你听说了吗？）"
},
{
"id": "uvas",
"es": "Las doce uvas",
"zh": "跨年吃葡萄",
"ic": "1F347",
"who": "El tío",
"goal": "了解习俗、说愿望",
"t": [
{
"es": "¿Tienes ya tus doce uvas? Faltan dos minutos.",
"zh": "你的十二颗葡萄准备好了吗？还有两分钟。",
"en": "Have you got your twelve grapes? Two minutes to go."
},
{
"es": "Sí, pero las he pelado para que sea más fácil.",
"zh": "好了，不过我剥了皮，这样容易一点。",
"w": [
[
"Sí, pero las he pelado para que es más fácil.",
"para que + 虚拟式：sea。"
],
[
"Sí, pero las he peleado para que sea más fácil.",
"pelear 是“打架”，剥皮是 pelar。"
]
],
"en": "Yes, but I've peeled them to make it easier."
},
{
"es": "¡Eso es trampa! Bueno, una con cada campanada.",
"zh": "这是作弊！好吧，每敲一下钟吃一颗。",
"en": "That's cheating! Well, one with each chime."
},
{
"es": "¿Y qué pasa si no me da tiempo a comérmelas todas?",
"zh": "要是来不及全吃完怎么办？",
"w": [
[
"¿Y qué pasa si no me da tiempo comérmelas todas?",
"me da tiempo a + 动词原形。"
],
[
"¿Y qué pasa si no me hace tiempo a comérmelas todas?",
"“来得及”是 me da tiempo。"
]
],
"en": "And what happens if I don't have time to eat them all?"
},
{
"es": "Dicen que trae mala suerte, ¡pero nadie lo consigue!",
"zh": "据说会倒霉，不过谁也做不到！",
"en": "They say it's bad luck, but nobody manages it!"
},
{
"es": "¡Ya empiezan! ¡Mmm, no puedo hablar!",
"zh": "开始了！唔，我说不了话！",
"w": [
[
"¡Ya empezaron ayer! ¡Mmm, no puedo hablar!",
"现在开始了：ya empiezan。"
],
[
"¡Ya empiezan! ¡Mmm, no puedo volar!",
"volar 是“飞”，说话是 hablar。"
]
],
"en": "They're starting! Mmm, I can't talk!"
},
{
"es": "¡Feliz Año Nuevo! ¿Qué deseo has pedido?",
"zh": "新年快乐！你许了什么愿？",
"en": "Happy New Year! What did you wish for?"
},
{
"es": "Si lo digo, no se cumple. ¡Feliz año!",
"zh": "说出来就不灵了。新年快乐！",
"w": [
[
"Si lo digo, no se cumplen. ¡Feliz año!",
"一个愿望，单数：no se cumple。"
],
[
"Si lo diré, no se cumple. ¡Feliz año!",
"si 后面用现在时：digo。"
]
],
"en": "If I tell you, it won't come true. Happy New Year!"
}
],
"lv": "B1",
"e": [
[
"¡Feliz Año Nuevo!",
"新年快乐！",
"Happy New Year!"
],
[
"No me da tiempo.",
"我来不及。",
"I don't have time."
],
[
"Trae buena suerte.",
"会带来好运。",
"It brings good luck."
],
[
"He pedido un deseo.",
"我许了个愿。",
"I've made a wish."
]
],
"q": [
[
"¿Cómo celebras el Año Nuevo con tu familia?",
"你和家人怎么过新年？",
"How do you celebrate New Year with your family?"
],
[
"¿Qué propósitos tienes para el año que viene?",
"你明年有什么目标？",
"What are your resolutions for next year?"
]
],
"note": "十二月三十一日半夜，西班牙人跟着马德里太阳门的钟声，每响一下吃一颗葡萄，一共十二颗。吃的时候要小心，慢慢嚼，别噎着。"
},
{
"id": "reyes",
"es": "Los Reyes Magos",
"zh": "三王节",
"ic": "1F451",
"who": "Pablo",
"goal": "聊习俗、讲收到的礼物",
"t": [
{
"es": "¿Ya has escrito la carta a los Reyes?",
"zh": "你给三王写信了吗？",
"en": "Have you written your letter to the Three Kings yet?"
},
{
"es": "Sí, aunque este año he pedido pocas cosas.",
"zh": "写了，不过今年我要的东西不多。",
"w": [
[
"Sí, aunque este año he perdido pocas cosas.",
"perdido 是“丢了”，“要了”是 pedido。"
],
[
"Sí, aunque este año he pedido poco cosas.",
"cosas 是阴性复数：pocas。"
]
],
"en": "Yes, although this year I've asked for just a few things."
},
{
"es": "¿Vas a ir a la cabalgata esta tarde?",
"zh": "今天下午你去看游行吗？",
"en": "Are you going to the parade this afternoon?"
},
{
"es": "¡Claro! El año pasado cogí un montón de caramelos.",
"zh": "当然！去年我捡了一大堆糖。",
"w": [
[
"¡Claro! El año pasado cogí una montaña rusa de caramelos.",
"montaña rusa 是过山车，“一大堆”是 un montón de。"
],
[
"¡Claro! El año pasado cojo un montón de caramelos.",
"去年的事用过去时：cogí。"
]
],
"en": "Of course! Last year I got loads of sweets."
},
{
"es": "Yo siempre dejo leche para los camellos.",
"zh": "我总是给骆驼留牛奶。",
"en": "I always leave milk for the camels."
},
{
"es": "Mi hermana antes también lo hacía. ¡Y por la mañana no quedaba nada!",
"zh": "我妹妹以前也这样。早上就一点不剩了！",
"w": [
[
"Mi hermana antes también lo hizo. ¡Y por la mañana no quedaba nada!",
"以前常做的事用 hacía。"
],
[
"Mi hermana antes también lo hacía. ¡Y por la mañana no quedaba algo!",
"否定句用 nada。"
]
],
"en": "My sister used to do that too. And in the morning there was nothing left!"
},
{
"es": "¡Qué bueno! ¿Y cuándo coméis el roscón?",
"zh": "真有意思！你们什么时候吃三王蛋糕？",
"en": "That's great! And when do you eat the roscón?"
},
{
"es": "El día seis. A quien le toca la figurita, lleva la corona.",
"zh": "六号。谁吃到小人偶，谁就戴王冠。",
"w": [
[
"El día seis. A quien le toca la figurita, llora la corona.",
"llorar 是“哭”，戴是 llevar。"
],
[
"El día seis. A quien se toca la figurita, lleva la corona.",
"“轮到谁、谁得到”是 a quien le toca。"
]
],
"en": "On the sixth. Whoever gets the little figure wears the crown."
}
],
"lv": "B1",
"e": [
[
"He pedido…",
"我要了……",
"I've asked for…"
],
[
"Un montón de…",
"一大堆……",
"Loads of…"
],
[
"No quedaba nada.",
"什么都不剩了。",
"There was nothing left."
],
[
"¿Qué te han traído los Reyes?",
"三王给你带来了什么？",
"What did the Three Kings bring you?"
]
],
"q": [
[
"Escribe en voz alta tu carta a los Reyes Magos.",
"口头“写”一封给三王的信。",
"“Write” your letter to the Three Kings out loud."
],
[
"Explica una fiesta de tu país a un amigo español.",
"给西班牙朋友讲一个你们国家的节日。",
"Explain a festival from your country to a Spanish friend."
]
],
"note": "一月五日晚上有三王游行（la cabalgata），六日孩子们收礼物，吃环形蛋糕 roscón de Reyes，里面藏着一个小人偶。"
},
{
"id": "carnaval",
"es": "El disfraz de carnaval",
"zh": "准备化装服",
"ic": "1F3AD",
"who": "Pablo",
"goal": "想点子、描述服装",
"t": [
{
"es": "¿De qué te vas a disfrazar este año?",
"zh": "今年你要扮成什么？",
"en": "What are you dressing up as this year?"
},
{
"es": "Todavía no lo tengo claro. Quizás de dragón.",
"zh": "我还没想好。也许扮成龙。",
"w": [
[
"Todavía no lo tengo clara. Quizás de dragón.",
"固定说法是 tenerlo claro。"
],
[
"Todavía no lo tengo claro. Quizás a dragón.",
"“扮成”是 disfrazarse de。"
]
],
"en": "I'm not sure yet. Maybe as a dragon."
},
{
"es": "¡Mola! ¿Lo compras o lo haces tú?",
"zh": "真酷！买的还是自己做？",
"en": "Cool! Are you buying it or making it yourself?"
},
{
"es": "Lo hago yo, con cartón y tela verde.",
"zh": "我自己做，用纸板和绿布。",
"w": [
[
"Lo hago yo, con cartero y tela verde.",
"cartero 是邮递员，纸板是 cartón。"
],
[
"Lo hago mí, con cartón y tela verde.",
"强调主语用 yo。"
]
],
"en": "I'm making it myself, with cardboard and green fabric."
},
{
"es": "¿Y cómo vas a hacer las alas?",
"zh": "翅膀怎么做？",
"en": "And how are you going to make the wings?"
},
{
"es": "Ni idea. ¿Se te ocurre algo?",
"zh": "不知道。你有什么主意吗？",
"w": [
[
"Ni idea. ¿Te ocurres algo?",
"主意“冒出来”：se te ocurre。"
],
[
"Ni idea. ¿Se te ocurre nada?",
"这样问用 algo。"
]
],
"en": "No idea. Can you think of anything?"
},
{
"es": "Con dos paraguas viejos quedarían geniales.",
"zh": "用两把旧雨伞，效果会很棒。",
"en": "With two old umbrellas they'd look great."
},
{
"es": "¡Eres un genio! No se me habría ocurrido nunca.",
"zh": "你真是天才！我绝对想不到。",
"w": [
[
"¡Eres un genio! No se me había ocurrir nunca.",
"“本来不会想到”是 no se me habría ocurrido。"
],
[
"¡Tienes mal genio! No se me habría ocurrido nunca.",
"tener mal genio 是“脾气坏”！"
]
],
"en": "You're a genius! I'd never have thought of that."
}
],
"lv": "B1",
"e": [
[
"¡Mola!",
"真酷！",
"Cool!"
],
[
"No lo tengo claro.",
"我还没想好。",
"I'm not sure."
],
[
"¿Se te ocurre algo?",
"你有什么主意吗？",
"Can you think of anything?"
],
[
"¡Eres un genio!",
"你真是天才！",
"You're a genius!"
]
],
"q": [
[
"¿De qué te disfrazarías si pudieras elegir cualquier cosa?",
"如果什么都可以选，你想扮成什么？",
"What would you dress up as if you could choose anything?"
],
[
"Explica cómo hacer un disfraz con cosas que hay en casa.",
"讲讲怎么用家里的东西做一套化装服。",
"Explain how to make a costume with things you have at home."
]
],
"note": "¡Mola! 或 ¡Cómo mola! 是西班牙孩子说“真酷！”的方式。se me ocurre 表示“我想到”，主语是点子，不是我。"
},
{
"id": "verbena",
"es": "Las fiestas del barrio",
"zh": "街区节日",
"ic": "1F3A1",
"who": "Pablo",
"goal": "约见面、玩游戏、按时回家",
"t": [
{
"es": "¡Qué ambiente! ¿Por dónde empezamos?",
"zh": "好热闹！从哪儿开始玩？",
"en": "What an atmosphere! Where do we start?"
},
{
"es": "Por la noria, que desde arriba se ve todo.",
"zh": "先坐摩天轮，从上面什么都看得到。",
"w": [
[
"Por la novia, que desde arriba se ve todo.",
"novia 是女朋友、新娘，摩天轮是 noria！"
],
[
"Por la noria, que desde arriba ve todo.",
"“能看到”是 se ve。"
]
],
"en": "With the big wheel, you can see everything from the top."
},
{
"es": "Hay una cola enorme. ¿Probamos primero la puntería?",
"zh": "队太长了。先去玩打靶？",
"en": "There's a huge queue. Shall we try the shooting game first?"
},
{
"es": "Venga. ¡A que consigo el peluche grande!",
"zh": "走。我赌我能赢到大玩偶！",
"w": [
[
"Venga. ¡A que consigo el peluquero grande!",
"peluquero 是理发师，毛绒玩具是 peluche。"
],
[
"Venga. ¡A que conseguí el peluche grande!",
"还没赢呢：a que consigo。"
]
],
"en": "Come on. I bet I can win the big cuddly toy!"
},
{
"es": "¡Casi! Has fallado por muy poco.",
"zh": "差一点！就差那么一点点。",
"en": "So close! You only just missed."
},
{
"es": "Da igual, me lo he pasado bomba.",
"zh": "没关系，我玩得超开心。",
"w": [
[
"Da igual, me lo he pasado bombero.",
"bombero 是消防员，“玩得超开心”是 pasarlo bomba。"
],
[
"Da igual, lo he pasado me bomba.",
"代词顺序：me lo he pasado。"
]
],
"en": "Never mind, I've had a blast."
},
{
"es": "Oye, ¿hasta qué hora te dejan quedarte?",
"zh": "喂，你可以待到几点？",
"en": "Hey, how late are you allowed to stay?"
},
{
"es": "Hasta los fuegos artificiales. Luego me recogen.",
"zh": "待到放烟花。之后家里人来接我。",
"w": [
[
"Hasta los juegos artificiales. Luego me recogen.",
"烟花是 fuegos，juegos 是游戏。"
],
[
"Hasta los fuegos artificiales. Luego me cojo.",
"“来接我”是 me recogen。"
]
],
"en": "Until the fireworks. Then they're picking me up."
}
],
"lv": "B1",
"e": [
[
"¡Qué ambiente!",
"好热闹！",
"What an atmosphere!"
],
[
"Me lo he pasado bomba.",
"我玩得超开心。",
"I've had a blast."
],
[
"¡A que sí!",
"对吧！我就说嘛！",
"I bet! / Right?"
],
[
"¿Hasta qué hora te dejan?",
"你可以待到几点？",
"How late are you allowed to stay?"
]
],
"q": [
[
"¿Qué fiesta te gusta más de tu ciudad?",
"你最喜欢你们城市的哪个节日？",
"Which festival in your city do you like most?"
],
[
"Cuenta un día en el que te lo pasaste bomba.",
"讲讲你玩得超开心的一天。",
"Tell me about a day when you had a blast."
]
],
"note": "马德里每年五月有圣伊西德罗节（San Isidro），街区里有音乐、小吃和游乐设施。¡A que…! 是“我敢打赌……！”"
},
{
"id": "inocentes",
"es": "Una broma",
"zh": "西班牙的愚人节",
"ic": "1F921",
"who": "Pablo",
"goal": "开玩笑、发现上当",
"t": [
{
"es": "¿Has oído? ¡Mañana no hay cole porque va a nevar!",
"zh": "你听说了吗？明天下雪，不上学！",
"en": "Have you heard? There's no school tomorrow because it's going to snow!"
},
{
"es": "¡Venga ya! Me estás tomando el pelo.",
"zh": "得了吧！你在逗我。",
"w": [
[
"¡Venga ya! Me estás tomando el perro.",
"“逗我”是 tomar el pelo（抓头发），不是狗！"
],
[
"¡Venga ya! Me estás comiendo el pelo.",
"固定说法是 tomar el pelo。"
]
],
"en": "Come off it! You're pulling my leg."
},
{
"es": "Que no, que lo han dicho en la tele.",
"zh": "没有，电视上说的。",
"en": "No, really, they said it on TV."
},
{
"es": "Un momento… ¿Qué día es hoy? ¡Veintiocho de diciembre!",
"zh": "等等……今天几号？十二月二十八号！",
"w": [
[
"Un momento… ¿Qué hora es hoy? ¡Veintiocho de diciembre!",
"问日期用 qué día es。"
],
[
"Un momento… ¿Qué día es hoy? ¡Veintiocho del diciembre!",
"日期说 de diciembre，不用 del。"
]
],
"en": "Hang on… What's the date today? The twenty-eighth of December!"
},
{
"es": "¡Inocente, inocente! ¡Casi te lo crees!",
"zh": "愚人节快乐！你差点就信了！",
"en": "Gotcha! You nearly believed it!"
},
{
"es": "¡Qué va! Te he pillado enseguida.",
"zh": "才没有！我马上就识破了。",
"w": [
[
"¡Qué va! Te he pillado en seguro.",
"“马上”是 enseguida。"
],
[
"¡Qué va! Me he pillado enseguida.",
"是你识破了他：te he pillado。"
]
],
"en": "No way! I caught you straight away."
},
{
"es": "¿Ah, sí? ¿Y qué llevas pegado en la espalda?",
"zh": "是吗？那你背上贴着什么？",
"en": "Oh, really? And what's that stuck on your back?"
},
{
"es": "¿Cómo? ¡Un muñeco de papel! Esta me la pagas.",
"zh": "什么？一个纸人！我会报复回来的！",
"w": [
[
"¿Cómo? ¡Un muñeco de papel! Esta me la pegas.",
"pegar 是“贴、打”，“这笔账你得还”是 me la pagas。"
],
[
"¿Cómo? ¡Un muñeco de papa! Esta me la pagas.",
"纸是 papel，papa 是土豆（拉美）或教皇。"
]
],
"en": "What? A paper man! I'll get you back for this."
}
],
"lv": "B1",
"e": [
[
"Me estás tomando el pelo.",
"你在逗我。",
"You're pulling my leg."
],
[
"¡Venga ya!",
"得了吧！",
"Come off it!"
],
[
"Es broma.",
"开玩笑的。",
"I'm joking."
],
[
"¡Te he pillado!",
"被我发现了！",
"Caught you!"
]
],
"q": [
[
"¿Qué broma le gastarías a un amigo sin que se enfade?",
"你会跟朋友开什么玩笑，又不让他生气？",
"What joke would you play on a friend without making them angry?"
],
[
"¿Cuándo deja de tener gracia una broma?",
"什么时候玩笑就不好笑了？",
"When does a joke stop being funny?"
]
],
"note": "西班牙的愚人节不是四月一日，而是十二月二十八日（Día de los Inocentes）。孩子们会偷偷把纸人贴在别人背上，再喊 ¡Inocente, inocente!"
},
{
"id": "torneo",
"es": "El torneo",
"zh": "参加比赛",
"ic": "1F3C6",
"who": "El entrenador",
"goal": "紧张、听指导、面对输赢",
"t": [
{
"es": "¿Cómo llevas los nervios?",
"zh": "紧张吗？",
"en": "How are the nerves?"
},
{
"es": "Tengo un nudo en el estómago. ¿Y si lo hago mal?",
"zh": "我紧张得胃都打结了。要是我表现不好怎么办？",
"w": [
[
"Tengo un nido en el estómago. ¿Y si lo hago mal?",
"nido 是鸟窝，“结”是 nudo。"
],
[
"Tengo un nudo en el estómago. ¿Y si lo haré mal?",
"¿y si…? 后面用现在时：hago。"
]
],
"en": "I've got butterflies in my stomach. What if I do badly?"
},
{
"es": "Es normal. Respira hondo y disfruta.",
"zh": "很正常。深呼吸，好好享受。",
"en": "That's normal. Take a deep breath and enjoy it."
},
{
"es": "Lo intentaré. ¿Algún consejo de última hora?",
"zh": "我尽量。最后还有什么建议吗？",
"w": [
[
"Lo intentaré. ¿Algún conejo de última hora?",
"conejo 是兔子！建议是 consejo。"
],
[
"Lo intentaré. ¿Alguno consejo de última hora?",
"阳性名词前用 algún。"
]
],
"en": "I'll try. Any last-minute advice?"
},
{
"es": "Sí: piensa solo en el siguiente punto… Bueno, ¿cómo ha ido?",
"zh": "有：只想下一分……好了，比得怎么样？",
"en": "Yes: think only about the next point… So, how did it go?"
},
{
"es": "Hemos perdido por un solo punto. ¡Qué rabia!",
"zh": "我们只差一分输了。真气人！",
"w": [
[
"Hemos perdido para un solo punto. ¡Qué rabia!",
"“以一分之差”用 por。"
],
[
"Hemos perdido por un solo punto. ¡Qué alegría!",
"输了应该不会高兴吧：qué rabia。"
]
],
"en": "We lost by just one point. How annoying!"
},
{
"es": "Habéis jugado de maravilla. Estoy muy orgulloso.",
"zh": "你们打得棒极了。我很骄傲。",
"en": "You played wonderfully. I'm very proud."
},
{
"es": "Gracias. La próxima vez ganaremos, ya verás.",
"zh": "谢谢。下次我们会赢的，你看着吧。",
"w": [
[
"Gracias. La próxima vez ganamos ayer, ya verás.",
"下次是将来：ganaremos。"
],
[
"Gracias. La próxima vez ganaremos, ya veías.",
"“你等着瞧”是 ya verás。"
]
],
"en": "Thanks. Next time we'll win, you'll see."
}
],
"lv": "B1",
"e": [
[
"Tengo un nudo en el estómago.",
"我紧张得不行。",
"I've got butterflies in my stomach."
],
[
"Respira hondo.",
"深呼吸。",
"Take a deep breath."
],
[
"Hemos perdido por un punto.",
"我们输了一分。",
"We lost by one point."
],
[
"Ya verás.",
"你看着吧。",
"You'll see."
]
],
"q": [
[
"¿Qué haces para calmarte cuando estás nervioso?",
"紧张的时候你怎么让自己平静下来？",
"What do you do to calm down when you're nervous?"
],
[
"¿Qué se aprende cuando se pierde?",
"输了能学到什么？",
"What do you learn when you lose?"
]
],
"note": "tener un nudo en el estómago 是“胃里打了个结”，就是很紧张。安慰人的好话：Lo importante es participar（重要的是参与）。"
},
{
"id": "teatro",
"es": "La obra de teatro",
"zh": "学校演出",
"ic": "1F39F",
"who": "El director",
"goal": "排练、忘词、上台",
"t": [
{
"es": "Cinco minutos y salimos a escena. ¿Todo el mundo está listo?",
"zh": "五分钟后上台。大家都准备好了吗？",
"en": "Five minutes and we're on stage. Is everybody ready?"
},
{
"es": "Falta Pablo. Se está cambiando de ropa.",
"zh": "还差 Pablo。他在换衣服。",
"w": [
[
"Falta Pablo. Está se cambiando de ropa.",
"代词放在 está 前面：se está cambiando。"
],
[
"Falta Pablo. Se está cansando de ropa.",
"cansarse 是“累了”，换衣服是 cambiarse。"
]
],
"en": "Pablo's not here yet. He's getting changed."
},
{
"es": "Bien. ¿Te sabes bien tu papel?",
"zh": "好。你的台词记熟了吗？",
"en": "Good. Do you know your part well?"
},
{
"es": "Sí, pero me da miedo quedarme en blanco.",
"zh": "记熟了，可是我怕脑子一片空白。",
"w": [
[
"Sí, pero me da miedo quedarme de blanco.",
"“脑子一片空白”是 quedarse en blanco。"
],
[
"Sí, pero me da miedo quedarme en banco.",
"banco 是银行、长椅！"
]
],
"en": "Yes, but I'm afraid of my mind going blank."
},
{
"es": "Si te pasa, improvisa. El público no se dará cuenta.",
"zh": "要是忘了，就即兴发挥。观众看不出来的。",
"en": "If it happens, improvise. The audience won't notice."
},
{
"es": "Tienes razón. Además, yo siempre salgo del paso.",
"zh": "你说得对。而且我总能应付过去。",
"w": [
[
"Eres razón. Además, yo siempre salgo del paso.",
"“你说得对”是 tienes razón。"
],
[
"Tienes razón. Además, yo siempre salgo de paseo.",
"salir de paseo 是“出去散步”，“应付过去”是 salir del paso。"
]
],
"en": "You're right. Besides, I always manage somehow."
},
{
"es": "¡Así me gusta! ¡Mucha suerte a todos!",
"zh": "这就对了！祝大家好运！",
"en": "That's the spirit! Good luck, everyone!"
},
{
"es": "¡Escuchad cómo aplauden! ¡Vamos allá!",
"zh": "听，他们在鼓掌！我们上！",
"w": [
[
"¡Escuchad cómo explotan! ¡Vamos allá!",
"explotar 是“爆炸”，鼓掌是 aplaudir。"
],
[
"¡Escuchad cómo aplaudan! ¡Vamos allá!",
"说正在发生的事用 aplauden。"
]
],
"en": "Listen to them clapping! Here we go!"
}
],
"lv": "B1",
"e": [
[
"Me he quedado en blanco.",
"我脑子一片空白。",
"My mind's gone blank."
],
[
"¡Vamos allá!",
"我们上！",
"Here we go!"
],
[
"Me sé el papel de memoria.",
"台词我背下来了。",
"I know my part by heart."
],
[
"Tienes razón.",
"你说得对。",
"You're right."
]
],
"q": [
[
"¿Has hablado o actuado alguna vez delante de mucha gente? ¿Cómo te sentiste?",
"你在很多人面前说过话或表演过吗？感觉怎么样？",
"Have you ever spoken or performed in front of a lot of people? How did you feel?"
],
[
"Inventa el final de un cuento que conozcas.",
"给你知道的一个故事编个新结尾。",
"Invent a new ending for a story you know."
]
],
"note": "quedarse en blanco 是“脑子一片空白”，考试和演出时都会用到。saberse algo de memoria 是“背下来”。"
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
