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
},
{
"id": "llamadazaa",
"b": "llamada",
"es": "La videollamada",
"zh": "和老朋友视频",
"ic": "1F4BB",
"who": "Pablo",
"goal": "打招呼、问好",
"lv": "A1",
"t": [
{
"es": "¡Hola! ¿Qué tal?",
"zh": "你好！你好吗？",
"en": "Hi! How are you?"
},
{
"es": "Muy bien, gracias. ¿Y tú?",
"zh": "很好，谢谢。你呢？",
"en": "Very well, thank you. And you?",
"w": [
[
"Muy buena, gracias. ¿Y tú?",
"“我很好”说 muy bien。"
],
[
"Muy bien, gracias. ¿Y yo?",
"问对方用 tú。"
]
]
},
{
"es": "Bien. ¿Dónde estás?",
"zh": "很好。你在哪儿？",
"en": "Fine. Where are you?"
},
{
"es": "Estoy en casa.",
"zh": "我在家。",
"en": "I'm at home.",
"w": [
[
"Soy en casa.",
"说在哪里，用 estar：estoy。"
],
[
"Está en casa.",
"está 是“他/她在”，“我在”是 estoy。"
]
]
},
{
"es": "¿Estás con tu hermana?",
"zh": "你和姐姐在一起吗？",
"en": "Are you with your sister?"
},
{
"es": "Sí, y con mi gato.",
"zh": "对，还有我的猫。",
"en": "Yes, and with my cat.",
"w": [
[
"Sí, y con me gato.",
"“我的”是 mi。"
],
[
"Sí, y con mi gata Pablo.",
"gata 是母猫，Pablo 是男孩名字。"
]
]
},
{
"es": "¡Qué bonito! Hasta mañana.",
"zh": "好可爱！明天见。",
"en": "How cute! See you tomorrow."
},
{
"es": "¡Adiós! Hasta mañana.",
"zh": "再见！明天见。",
"en": "Bye! See you tomorrow.",
"w": [
[
"¡Hola! Hasta mañana.",
"告别用 adiós，不是 hola。"
],
[
"¡Adiós! Hasta ayer.",
"ayer 是昨天。"
]
]
}
],
"e": [
[
"¿Qué tal?",
"你好吗？",
"How are you?"
],
[
"Estoy en casa.",
"我在家。",
"I'm at home."
],
[
"Hasta mañana.",
"明天见。",
"See you tomorrow."
],
[
"¿Dónde estás?",
"你在哪儿？",
"Where are you?"
]
],
"q": [
[
"¿Qué tal estás hoy?",
"你今天好吗？",
"How are you today?"
],
[
"¿Quién es tu mejor amigo o amiga?",
"谁是你最好的朋友？",
"Who is your best friend?"
]
],
"note": "说“在哪里”用 estar：estoy en casa。说“我是谁”用 ser：soy Alex。"
},
{
"id": "consejozaa",
"b": "consejo",
"es": "Un amigo triste",
"zh": "安慰难过的朋友",
"ic": "1F91D",
"who": "Pablo",
"goal": "说心情",
"lv": "A1",
"t": [
{
"es": "Hoy estoy triste.",
"zh": "我今天很难过。",
"en": "I'm sad today."
},
{
"es": "¿Por qué? ¿Qué te pasa?",
"zh": "为什么？你怎么了？",
"en": "Why? What's wrong?",
"w": [
[
"¿Porque? ¿Qué te pasa?",
"提问用 por qué，分开写。"
],
[
"¿Quién? ¿Qué te pasa?",
"quién 是“谁”。"
]
]
},
{
"es": "Mi perro está malo.",
"zh": "我的狗生病了。",
"en": "My dog is ill."
},
{
"es": "Lo siento mucho.",
"zh": "我很难过（听到这个）。",
"en": "I'm very sorry.",
"w": [
[
"Lo siento muy.",
"muy 后面要有别的词，这里用 mucho。"
],
[
"Me gusta mucho.",
"这是“我很喜欢”！"
]
]
},
{
"es": "Gracias. Eres muy amable.",
"zh": "谢谢，你真好。",
"en": "Thank you. You're very kind."
},
{
"es": "¿Quieres un abrazo?",
"zh": "要抱一下吗？",
"en": "Do you want a hug?",
"w": [
[
"¿Quiero un abrazo?",
"问对方用 quieres。"
],
[
"¿Quieres una abrazo?",
"abrazo 是阳性：un。"
]
]
},
{
"es": "Sí, gracias, amigo.",
"zh": "要，谢谢你，朋友。",
"en": "Yes, thank you, my friend."
},
{
"es": "De nada. Somos amigos.",
"zh": "不客气。我们是朋友。",
"en": "You're welcome. We're friends.",
"w": [
[
"De nada. Estamos amigos.",
"“是朋友”用 ser：somos。"
],
[
"De nada. Somos amigo.",
"“我们”是复数：amigos。"
]
]
}
],
"e": [
[
"¿Qué te pasa?",
"你怎么了？",
"What's wrong?"
],
[
"Lo siento.",
"我很抱歉。",
"I'm sorry."
],
[
"Estoy triste.",
"我很难过。",
"I'm sad."
],
[
"Estoy bien.",
"我很好。",
"I'm fine."
]
],
"q": [
[
"¿Estás contento hoy? ¿Por qué?",
"你今天开心吗？为什么？",
"Are you happy today? Why?"
],
[
"¿Qué haces cuando estás triste?",
"难过的时候你做什么？",
"What do you do when you're sad?"
]
],
"note": "心情用 estar：estoy triste, estoy contento（女孩说 contenta）。"
},
{
"id": "partidozaa",
"b": "partido",
"es": "Hablar de fútbol",
"zh": "聊足球",
"ic": "1F3DF",
"who": "Pablo",
"goal": "说喜欢的运动",
"lv": "A1",
"t": [
{
"es": "¿Te gusta el fútbol?",
"zh": "你喜欢足球吗？",
"en": "Do you like football?"
},
{
"es": "Sí, me gusta mucho.",
"zh": "喜欢，很喜欢。",
"en": "Yes, I like it a lot.",
"w": [
[
"Sí, yo gusta mucho.",
"“我喜欢”是 me gusta。"
],
[
"Sí, me gusta muy.",
"“很喜欢”用 mucho。"
]
]
},
{
"es": "¿Cuál es tu equipo?",
"zh": "你支持哪个队？",
"en": "What's your team?"
},
{
"es": "Mi equipo es rojo y blanco.",
"zh": "我的球队是红白色的。",
"en": "My team is red and white.",
"w": [
[
"Mi equipo es rojo y blanca.",
"equipo 是阳性：blanco。"
],
[
"Mi equipo tiene rojo y blanco.",
"说颜色用 es。"
]
]
},
{
"es": "¿Juegas al fútbol?",
"zh": "你踢足球吗？",
"en": "Do you play football?"
},
{
"es": "Sí, los sábados.",
"zh": "踢，每个星期六。",
"en": "Yes, on Saturdays.",
"w": [
[
"Sí, los sábado.",
"“每个星期六”是 los sábados。"
],
[
"Sí, en sábados.",
"说星期几用 los。"
]
]
},
{
"es": "¿Con quién juegas?",
"zh": "你和谁一起踢？",
"en": "Who do you play with?"
},
{
"es": "Juego con mis amigos.",
"zh": "我和朋友们踢。",
"en": "I play with my friends.",
"w": [
[
"Juega con mis amigos.",
"“我踢”是 juego。"
],
[
"Juego con mi amigos.",
"amigos 是复数：mis。"
]
]
}
],
"e": [
[
"Me gusta el fútbol.",
"我喜欢足球。",
"I like football."
],
[
"No me gusta.",
"我不喜欢。",
"I don't like it."
],
[
"Juego los sábados.",
"我每个星期六踢球。",
"I play on Saturdays."
],
[
"¿Con quién juegas?",
"你和谁玩？",
"Who do you play with?"
]
],
"q": [
[
"¿Qué deporte te gusta?",
"你喜欢什么运动？",
"What sport do you like?"
],
[
"¿Cuándo juegas y con quién?",
"你什么时候玩？和谁？",
"When do you play and who with?"
]
],
"note": "me gusta el fútbol：字面是“足球让我喜欢”，所以前面用 me，不用 yo。"
},
{
"id": "juegozaa",
"b": "juego",
"es": "Un juego nuevo",
"zh": "一起玩新游戏",
"ic": "1F579",
"who": "Pablo",
"goal": "一起玩游戏",
"lv": "A1",
"t": [
{
"es": "¿Jugamos?",
"zh": "我们玩吧？",
"en": "Shall we play?"
},
{
"es": "¡Vale! ¿A qué jugamos?",
"zh": "好！玩什么？",
"en": "OK! What shall we play?",
"w": [
[
"¡Vale! ¿A qué juegas nosotros?",
"“我们玩”是 jugamos。"
],
[
"¡Vale! ¿A quién jugamos?",
"quién 是“谁”，“什么”是 qué。"
]
]
},
{
"es": "A este juego nuevo.",
"zh": "玩这个新游戏。",
"en": "This new game."
},
{
"es": "¿Es difícil?",
"zh": "难吗？",
"en": "Is it difficult?",
"w": [
[
"¿Está difícil?",
"说游戏难不难（特点）用 es。"
],
[
"¿Es difíciles?",
"一个游戏，用单数 difícil。"
]
]
},
{
"es": "No, es muy fácil.",
"zh": "不难，很容易。",
"en": "No, it's very easy."
},
{
"es": "Yo soy el azul.",
"zh": "我是蓝色的。",
"en": "I'm the blue one.",
"w": [
[
"Yo es el azul.",
"yo 配 soy。"
],
[
"Yo soy el azules.",
"一个，用单数 azul。"
]
]
},
{
"es": "Y yo, el rojo. ¡Empieza tú!",
"zh": "我是红色的。你先！",
"en": "And I'm the red one. You start!"
},
{
"es": "¡Uno, dos, tres! ¡Ya!",
"zh": "一、二、三！开始！",
"en": "One, two, three! Go!",
"w": [
[
"¡Uno, tres, dos! ¡Ya!",
"顺序不对：uno, dos, tres。"
],
[
"¡Un, dos, tren! ¡Ya!",
"tren 是火车，三是 tres！"
]
]
}
],
"e": [
[
"¿Jugamos?",
"我们玩吧？",
"Shall we play?"
],
[
"Empiezo yo.",
"我先来。",
"I'll start."
],
[
"Es muy fácil.",
"很容易。",
"It's very easy."
],
[
"¡He ganado!",
"我赢了！",
"I won!"
]
],
"q": [
[
"¿Cuál es tu juego favorito?",
"你最喜欢什么游戏？",
"What's your favourite game?"
],
[
"¿Juegas con tus padres?",
"你和爸爸妈妈玩吗？",
"Do you play with your parents?"
]
],
"note": "常用颜色：rojo 红、azul 蓝、verde 绿、amarillo 黄、blanco 白、negro 黑。"
},
{
"id": "findezaa",
"b": "finde",
"es": "El reencuentro",
"zh": "聊聊周末",
"ic": "1F6B2",
"who": "Pablo",
"goal": "说周末做什么",
"lv": "A1",
"t": [
{
"es": "¿Qué haces los sábados?",
"zh": "你星期六做什么？",
"en": "What do you do on Saturdays?"
},
{
"es": "Voy al parque con mi familia.",
"zh": "我和家人去公园。",
"en": "I go to the park with my family.",
"w": [
[
"Voy a el parque con mi familia.",
"a + el 要合成 al。"
],
[
"Va al parque con mi familia.",
"“我去”是 voy。"
]
]
},
{
"es": "¿Y los domingos?",
"zh": "那星期天呢？",
"en": "And on Sundays?"
},
{
"es": "Los domingos como con mis abuelos.",
"zh": "星期天我和爷爷奶奶吃饭。",
"en": "On Sundays I eat with my grandparents.",
"w": [
[
"Los domingos come con mis abuelos.",
"“我吃”是 como。"
],
[
"Los domingos como con mi abuelos.",
"abuelos 是复数：mis。"
]
]
},
{
"es": "¿Montas en bici?",
"zh": "你骑自行车吗？",
"en": "Do you ride a bike?"
},
{
"es": "Sí, tengo una bici verde.",
"zh": "骑，我有一辆绿色的自行车。",
"en": "Yes, I have a green bike.",
"w": [
[
"Sí, tengo un bici verde.",
"bici 是阴性：una。"
],
[
"Sí, soy una bici verde.",
"这是“我是一辆自行车”！"
]
]
},
{
"es": "¡Qué bien! Yo también.",
"zh": "真好！我也有。",
"en": "Great! Me too."
},
{
"es": "¿Vamos juntos?",
"zh": "我们一起去吧？",
"en": "Shall we go together?",
"w": [
[
"¿Vamos junto?",
"“我们”是复数：juntos。"
],
[
"¿Van juntos?",
"“我们去”是 vamos。"
]
]
}
],
"e": [
[
"Los sábados…",
"每个星期六……",
"On Saturdays…"
],
[
"Los domingos…",
"每个星期天……",
"On Sundays…"
],
[
"Voy al parque.",
"我去公园。",
"I go to the park."
],
[
"Yo también.",
"我也是。",
"Me too."
]
],
"q": [
[
"¿Qué haces los domingos?",
"你星期天做什么？",
"What do you do on Sundays?"
],
[
"¿Con quién vas al parque?",
"你和谁去公园？",
"Who do you go to the park with?"
]
],
"note": "星期：lunes, martes, miércoles, jueves, viernes, sábado, domingo。说“每个星期六”用 los sábados。"
},
{
"id": "enfadozaa",
"b": "enfado",
"es": "Lo siento",
"zh": "对不起，没关系",
"ic": "1F494",
"who": "Pablo",
"goal": "说对不起",
"lv": "A1",
"t": [
{
"es": "¡Ay! ¡Mi pie!",
"zh": "哎哟！我的脚！",
"en": "Ouch! My foot!"
},
{
"es": "¡Perdón! ¿Estás bien?",
"zh": "对不起！你没事吧？",
"en": "Sorry! Are you OK?",
"w": [
[
"¡Perdón! ¿Eres bien?",
"问状态用 estás。"
],
[
"¡Gracias! ¿Estás bien?",
"踩到别人要说 perdón。"
]
]
},
{
"es": "Sí, no pasa nada.",
"zh": "没事，没关系。",
"en": "Yes, it's fine."
},
{
"es": "Lo siento mucho.",
"zh": "真的很对不起。",
"en": "I'm really sorry.",
"w": [
[
"Lo siento mucha.",
"这里用 mucho，不变。"
],
[
"Lo siente mucho.",
"“我”是 siento。"
]
]
},
{
"es": "Vale. ¿Jugamos otra vez?",
"zh": "好的。再玩一次？",
"en": "OK. Shall we play again?"
},
{
"es": "Sí. ¿Somos amigos?",
"zh": "好。我们还是朋友吧？",
"en": "Yes. Are we friends?",
"w": [
[
"Sí. ¿Son amigos?",
"“我们是”用 somos。"
],
[
"Sí. ¿Somos amigo?",
"“我们”是复数：amigos。"
]
]
},
{
"es": "¡Claro! Toma, una galleta.",
"zh": "当然！给你，一块饼干。",
"en": "Of course! Here, a cookie."
},
{
"es": "¡Gracias! Está muy buena.",
"zh": "谢谢！真好吃。",
"en": "Thanks! It's very tasty.",
"w": [
[
"¡Gracias! Está muy bueno.",
"galleta 是阴性：buena。"
],
[
"¡Gracias! Está mucho buena.",
"形容词前面用 muy。"
]
]
}
],
"e": [
[
"¡Perdón!",
"对不起！",
"Sorry!"
],
[
"No pasa nada.",
"没关系。",
"It's OK."
],
[
"¿Estás bien?",
"你没事吧？",
"Are you OK?"
],
[
"¿Somos amigos?",
"我们是朋友吧？",
"Are we friends?"
]
],
"q": [
[
"¿Cómo se llama tu amigo o tu amiga?",
"你的朋友叫什么名字？",
"What's your friend's name?"
],
[
"¿Qué te gusta hacer con tus amigos?",
"你喜欢和朋友做什么？",
"What do you like doing with your friends?"
]
],
"note": "不小心碰到别人说 perdón，更认真的道歉说 lo siento。对方会回答 no pasa nada。"
},
{
"id": "planeszaa",
"b": "planes",
"es": "Cambio de planes",
"zh": "约朋友去公园",
"ic": "1F4F1",
"who": "Pablo",
"goal": "约时间",
"lv": "A1",
"t": [
{
"es": "¿Vienes al parque?",
"zh": "你来公园吗？",
"en": "Are you coming to the park?"
},
{
"es": "¿Cuándo? ¿Hoy?",
"zh": "什么时候？今天吗？",
"en": "When? Today?",
"w": [
[
"¿Dónde? ¿Hoy?",
"问时间用 cuándo。"
],
[
"¿Cuánto? ¿Hoy?",
"cuánto 是“多少”。"
]
]
},
{
"es": "Sí, a las cinco.",
"zh": "对，五点。",
"en": "Yes, at five."
},
{
"es": "Hoy no puedo. Tengo deberes.",
"zh": "今天不行，我有作业。",
"en": "I can't today. I have homework.",
"w": [
[
"Hoy no puede. Tengo deberes.",
"“我能”是 puedo。"
],
[
"Hoy no puedo. Soy deberes.",
"“有作业”用 tengo。"
]
]
},
{
"es": "¿Y mañana?",
"zh": "那明天呢？",
"en": "And tomorrow?"
},
{
"es": "Mañana sí. ¿A qué hora?",
"zh": "明天可以。几点？",
"en": "Tomorrow, yes. What time?",
"w": [
[
"Mañana sí. ¿A qué horas?",
"问几点用单数：a qué hora。"
],
[
"Mañana sí. ¿Qué es hora?",
"约时间说 ¿a qué hora?"
]
]
},
{
"es": "A las cuatro.",
"zh": "四点。",
"en": "At four."
},
{
"es": "Perfecto. Hasta mañana.",
"zh": "太好了。明天见。",
"en": "Perfect. See you tomorrow.",
"w": [
[
"Perfecto. Hasta luego ayer.",
"ayer 是昨天。"
],
[
"Perfecto. Buenos días mañana.",
"告别说 hasta mañana。"
]
]
}
],
"e": [
[
"¿A qué hora?",
"几点？",
"What time?"
],
[
"A las cinco.",
"五点。",
"At five."
],
[
"Hoy no puedo.",
"我今天不行。",
"I can't today."
],
[
"Tengo deberes.",
"我有作业。",
"I have homework."
]
],
"q": [
[
"¿A qué hora vas al colegio?",
"你几点上学？",
"What time do you go to school?"
],
[
"¿Qué haces hoy por la tarde?",
"你今天下午做什么？",
"What are you doing this afternoon?"
]
],
"note": "说几点用 a las：a las cinco。只有一点钟用 a la una。"
},
{
"id": "palabrazaa",
"b": "palabra",
"es": "No me sale la palabra",
"zh": "忘了词怎么说",
"ic": "1F4AD",
"who": "Pablo",
"goal": "问单词怎么说",
"lv": "A1",
"t": [
{
"es": "¿Qué es esto?",
"zh": "这是什么？",
"en": "What's this?"
},
{
"es": "Es un lápiz.",
"zh": "这是一支铅笔。",
"en": "It's a pencil.",
"w": [
[
"Es una lápiz.",
"lápiz 是阳性：un。"
],
[
"Son un lápiz.",
"一个东西用 es。"
]
]
},
{
"es": "Muy bien. ¿Y esto?",
"zh": "很好。那这个呢？",
"en": "Very good. And this?"
},
{
"es": "No sé. ¿Cómo se dice?",
"zh": "我不知道。怎么说？",
"en": "I don't know. How do you say it?",
"w": [
[
"No soy. ¿Cómo se dice?",
"“我不知道”是 no sé。"
],
[
"No sé. ¿Cómo te llamas?",
"这是问人的名字。"
]
]
},
{
"es": "Es una goma.",
"zh": "这是一块橡皮。",
"en": "It's a rubber."
},
{
"es": "¿Puedes repetir, por favor?",
"zh": "能再说一遍吗？",
"en": "Can you repeat that, please?",
"w": [
[
"¿Puedo repetir, por favor?",
"请对方重复：puedes。"
],
[
"¿Puedes repite, por favor?",
"puedes 后面用原形：repetir。"
]
]
},
{
"es": "Claro. Es una goma.",
"zh": "当然。这是一块橡皮。",
"en": "Of course. It's a rubber."
},
{
"es": "Gracias. Ahora lo entiendo.",
"zh": "谢谢，现在我懂了。",
"en": "Thank you. I understand now.",
"w": [
[
"Gracias. Ahora lo entiende.",
"“我懂”是 entiendo。"
],
[
"Gracias. Ahora lo como.",
"como 是“我吃”！"
]
]
}
],
"e": [
[
"¿Qué es esto?",
"这是什么？",
"What's this?"
],
[
"¿Cómo se dice…?",
"……怎么说？",
"How do you say…?"
],
[
"No lo sé.",
"我不知道。",
"I don't know."
],
[
"¿Puedes repetir?",
"能再说一遍吗？",
"Can you repeat that?"
]
],
"q": [
[
"¿Qué hay en tu mochila?",
"你的书包里有什么？",
"What's in your backpack?"
],
[
"Di cinco cosas de tu clase.",
"说出教室里的五样东西。",
"Say five things in your classroom."
]
],
"note": "不会的时候就说 No lo sé，再问 ¿Cómo se dice…? 这两句最有用。"
},
{
"id": "cinezaa",
"b": "cine",
"es": "En la cola del cine",
"zh": "买电影票",
"ic": "1F3A5",
"who": "El taquillero",
"goal": "买电影票",
"lv": "A1",
"t": [
{
"es": "Hola. ¿Cuántas entradas?",
"zh": "你好，几张票？",
"en": "Hello. How many tickets?"
},
{
"es": "Dos, por favor.",
"zh": "两张，谢谢。",
"en": "Two, please.",
"w": [
[
"Doce, por favor.",
"doce 是十二，两张是 dos。"
],
[
"Dos, de nada.",
"de nada 是“不客气”。"
]
]
},
{
"es": "Son diez euros.",
"zh": "十欧元。",
"en": "That's ten euros."
},
{
"es": "Aquí tiene.",
"zh": "给您。",
"en": "Here you are.",
"w": [
[
"Aquí tengo.",
"给别人时说 aquí tiene。"
],
[
"Allí tiene.",
"递到手里用 aquí。"
]
]
},
{
"es": "La sala es la número tres.",
"zh": "是三号厅。",
"en": "It's screen number three."
},
{
"es": "¿Dónde está la sala tres?",
"zh": "三号厅在哪儿？",
"en": "Where is screen three?",
"w": [
[
"¿Dónde es la sala tres?",
"问地点用 está。"
],
[
"¿Quién está la sala tres?",
"quién 是“谁”。"
]
]
},
{
"es": "Allí, a la derecha.",
"zh": "那边，右边。",
"en": "Over there, on the right."
},
{
"es": "Gracias. ¡Me gusta el cine!",
"zh": "谢谢。我喜欢看电影！",
"en": "Thanks. I like the cinema!",
"w": [
[
"Gracias. ¡Me gustan el cine!",
"cine 是单数：me gusta。"
],
[
"Gracias. ¡Yo gusto el cine!",
"“我喜欢”是 me gusta。"
]
]
}
],
"e": [
[
"Dos entradas, por favor.",
"两张票，谢谢。",
"Two tickets, please."
],
[
"¿Dónde está…?",
"……在哪儿？",
"Where is…?"
],
[
"A la derecha.",
"在右边。",
"On the right."
],
[
"Aquí tiene.",
"给您。",
"Here you are."
]
],
"q": [
[
"¿Te gusta el cine?",
"你喜欢看电影吗？",
"Do you like the cinema?"
],
[
"¿Cuál es tu película favorita?",
"你最喜欢哪部电影？",
"What's your favourite film?"
]
],
"note": "数字一到十：uno, dos, tres, cuatro, cinco, seis, siete, ocho, nueve, diez。"
},
{
"id": "piscinazaa",
"b": "piscina",
"es": "En la piscina",
"zh": "去游泳池",
"ic": "1F3CA",
"who": "Pablo",
"goal": "说会不会游泳",
"lv": "A1",
"t": [
{
"es": "¿Sabes nadar?",
"zh": "你会游泳吗？",
"en": "Can you swim?"
},
{
"es": "Sí, pero no muy bien.",
"zh": "会，但不太好。",
"en": "Yes, but not very well.",
"w": [
[
"Sí, pero no muy buena.",
"说“做得好”用 bien。"
],
[
"Sí, pero no mucho bien.",
"bien 前面用 muy。"
]
]
},
{
"es": "El agua está fría.",
"zh": "水很凉。",
"en": "The water is cold."
},
{
"es": "¡Uy! ¡Tengo frío!",
"zh": "哎呀！我好冷！",
"en": "Oh! I'm cold!",
"w": [
[
"¡Uy! ¡Soy frío!",
"“我冷”用 tener：tengo frío。"
],
[
"¡Uy! ¡Tengo calor!",
"calor 是“热”。"
]
]
},
{
"es": "¿Tienes gafas?",
"zh": "你有泳镜吗？",
"en": "Do you have goggles?"
},
{
"es": "Sí, son azules.",
"zh": "有，是蓝色的。",
"en": "Yes, they're blue.",
"w": [
[
"Sí, es azul.",
"gafas 是复数：son azules。"
],
[
"Sí, son azul.",
"复数：azules。"
]
]
},
{
"es": "¡Una, dos y tres!",
"zh": "一、二、三！",
"en": "One, two and three!"
},
{
"es": "¡Al agua!",
"zh": "下水啦！",
"en": "Into the water!",
"w": [
[
"¡A la agua!",
"固定说法是 ¡al agua!"
],
[
"¡Al aire!",
"aire 是空气。"
]
]
}
],
"e": [
[
"Sé nadar.",
"我会游泳。",
"I can swim."
],
[
"Tengo frío.",
"我冷。",
"I'm cold."
],
[
"Tengo calor.",
"我热。",
"I'm hot."
],
[
"¡Al agua!",
"下水啦！",
"Into the water!"
]
],
"q": [
[
"¿Sabes nadar?",
"你会游泳吗？",
"Can you swim?"
],
[
"¿Qué sabes hacer muy bien?",
"你什么做得特别好？",
"What can you do very well?"
]
],
"note": "会做某事用 saber：sé nadar。冷、热、饿、渴都用 tener：tengo frío, tengo hambre。"
},
{
"id": "museozaa",
"b": "museo",
"es": "En el museo",
"zh": "参观博物馆",
"ic": "1F5BC",
"who": "El guía",
"goal": "说看到什么",
"lv": "A1",
"t": [
{
"es": "Mira este cuadro.",
"zh": "看这幅画。",
"en": "Look at this painting."
},
{
"es": "¡Qué grande! ¿Quién es?",
"zh": "好大！这是谁？",
"en": "It's so big! Who is it?",
"w": [
[
"¡Qué grande! ¿Qué es él?",
"问人是谁用 quién。"
],
[
"¡Qué grandes! ¿Quién es?",
"一幅画：grande。"
]
]
},
{
"es": "Es una niña. Se llama Margarita.",
"zh": "是个小女孩，叫 Margarita。",
"en": "It's a girl. Her name is Margarita."
},
{
"es": "¿Cuántos años tiene?",
"zh": "她几岁？",
"en": "How old is she?",
"w": [
[
"¿Cuántos años es?",
"年龄用 tener。"
],
[
"¿Cuánto años tiene?",
"años 是复数：cuántos。"
]
]
},
{
"es": "Tiene cinco años.",
"zh": "五岁。",
"en": "She's five."
},
{
"es": "¡Hay un perro también!",
"zh": "还有一只狗！",
"en": "There's a dog too!",
"w": [
[
"¡Está un perro también!",
"“有”用 hay。"
],
[
"¡Hay una perro también!",
"perro 是阳性：un。"
]
]
},
{
"es": "Sí, es muy grande.",
"zh": "对，很大。",
"en": "Yes, it's very big."
},
{
"es": "Me gusta este cuadro.",
"zh": "我喜欢这幅画。",
"en": "I like this painting.",
"w": [
[
"Me gusta esta cuadro.",
"cuadro 是阳性：este。"
],
[
"Me gustas este cuadro.",
"cuadro 是单数：me gusta。"
]
]
}
],
"e": [
[
"¿Quién es?",
"这是谁？",
"Who is it?"
],
[
"Hay un perro.",
"有一只狗。",
"There's a dog."
],
[
"Es muy grande.",
"很大。",
"It's very big."
],
[
"Me gusta este.",
"我喜欢这个。",
"I like this one."
]
],
"q": [
[
"¿Qué dibujas tú?",
"你画什么？",
"What do you draw?"
],
[
"Mira tu habitación. ¿Qué hay?",
"看看你的房间。有什么？",
"Look at your room. What is there?"
]
],
"note": "hay 是“有”，一个、很多个都用 hay：hay un perro, hay dos perros。"
},
{
"id": "atraccioneszaa",
"b": "atracciones",
"es": "El parque de atracciones",
"zh": "坐过山车",
"ic": "1F3A2",
"who": "Pablo",
"goal": "说害怕和喜欢",
"lv": "A1",
"t": [
{
"es": "¡Mira! ¡Es muy alto!",
"zh": "看！好高啊！",
"en": "Look! It's very tall!"
},
{
"es": "Uf, tengo miedo.",
"zh": "唉，我害怕。",
"en": "Phew, I'm scared.",
"w": [
[
"Uf, soy miedo.",
"“害怕”用 tener：tengo miedo。"
],
[
"Uf, tengo medio.",
"medio 是“一半”，害怕是 miedo。"
]
]
},
{
"es": "¿Subimos juntos?",
"zh": "我们一起上去？",
"en": "Shall we go on together?"
},
{
"es": "Vale, pero contigo.",
"zh": "好，不过要和你一起。",
"en": "OK, but with you.",
"w": [
[
"Vale, pero con tú.",
"“和你”是 contigo。"
],
[
"Vale, pero con ti.",
"“和你”是一个词：contigo。"
]
]
},
{
"es": "¡Qué rápido!",
"zh": "好快！",
"en": "So fast!"
},
{
"es": "¡Es muy divertido!",
"zh": "真好玩！",
"en": "It's great fun!",
"w": [
[
"¡Es mucho divertido!",
"形容词前用 muy。"
],
[
"¡Es muy divorciado!",
"divorciado 是“离婚的”，好玩是 divertido。"
]
]
},
{
"es": "¿Otra vez?",
"zh": "再来一次？",
"en": "Again?"
},
{
"es": "¡Sí, otra vez!",
"zh": "好，再来一次！",
"en": "Yes, again!",
"w": [
[
"¡Sí, otro vez!",
"vez 是阴性：otra。"
],
[
"¡Sí, otras vez!",
"一次：otra vez。"
]
]
}
],
"e": [
[
"Tengo miedo.",
"我害怕。",
"I'm scared."
],
[
"¡Qué divertido!",
"真好玩！",
"What fun!"
],
[
"¡Otra vez!",
"再来一次！",
"Again!"
],
[
"Es muy alto.",
"很高。",
"It's very tall."
]
],
"q": [
[
"¿De qué tienes miedo?",
"你怕什么？",
"What are you afraid of?"
],
[
"¿Qué es divertido para ti?",
"你觉得什么好玩？",
"What is fun for you?"
]
],
"note": "“害怕”是 tener miedo，字面是“有害怕”，不用 ser。"
},
{
"id": "acampadazaa",
"b": "acampada",
"es": "De acampada",
"zh": "去露营",
"ic": "26FA",
"who": "Pablo",
"goal": "说东西在哪里",
"lv": "A1",
"t": [
{
"es": "¿Dónde está la linterna?",
"zh": "手电筒在哪儿？",
"en": "Where's the torch?"
},
{
"es": "Está en la mochila.",
"zh": "在书包里。",
"en": "It's in the backpack.",
"w": [
[
"Es en la mochila.",
"说在哪里用 está。"
],
[
"Está en el mochila.",
"mochila 是阴性：la。"
]
]
},
{
"es": "¿Y el agua?",
"zh": "水呢？",
"en": "And the water?"
},
{
"es": "Está aquí, en la mesa.",
"zh": "在这儿，桌子上。",
"en": "It's here, on the table.",
"w": [
[
"Está aquí, en la mes.",
"mes 是“月”，桌子是 mesa。"
],
[
"Están aquí, en la mesa.",
"水是单数：está。"
]
]
},
{
"es": "Es de noche. Hay muchas estrellas.",
"zh": "天黑了。有好多星星。",
"en": "It's night. There are lots of stars."
},
{
"es": "¡Qué bonitas!",
"zh": "好漂亮！",
"en": "How beautiful!",
"w": [
[
"¡Qué bonitos!",
"estrellas 是阴性：bonitas。"
],
[
"¡Qué bonita estrellas!",
"复数：bonitas。"
]
]
},
{
"es": "Tengo sueño.",
"zh": "我困了。",
"en": "I'm sleepy."
},
{
"es": "Yo también. Buenas noches.",
"zh": "我也是。晚安。",
"en": "Me too. Good night.",
"w": [
[
"Yo también. Buenas tardes.",
"睡觉前说 buenas noches。"
],
[
"Yo tampoco. Buenas noches.",
"“我也困”用 también。"
]
]
}
],
"e": [
[
"Está en la mochila.",
"在书包里。",
"It's in the backpack."
],
[
"Tengo sueño.",
"我困了。",
"I'm sleepy."
],
[
"Buenas noches.",
"晚安。",
"Good night."
],
[
"Hay muchas estrellas.",
"有很多星星。",
"There are lots of stars."
]
],
"q": [
[
"¿A qué hora duermes?",
"你几点睡觉？",
"What time do you go to sleep?"
],
[
"¿Dónde está tu mochila ahora?",
"你的书包现在在哪儿？",
"Where is your backpack now?"
]
],
"note": "buenos días 早上好，buenas tardes 下午好，buenas noches 晚上好、晚安。"
},
{
"id": "patineszaa",
"b": "patines",
"es": "Aprender a patinar",
"zh": "学滑旱冰",
"ic": "1F6FC",
"who": "Pablo",
"goal": "说能不能做到",
"lv": "A1",
"t": [
{
"es": "¿Tienes patines?",
"zh": "你有旱冰鞋吗？",
"en": "Do you have skates?"
},
{
"es": "Sí, son nuevos.",
"zh": "有，是新的。",
"en": "Yes, they're new.",
"w": [
[
"Sí, es nuevo.",
"patines 是复数：son nuevos。"
],
[
"Sí, son nueve.",
"nueve 是数字九！"
]
]
},
{
"es": "¡Qué bonitos! ¿Sabes patinar?",
"zh": "真漂亮！你会滑吗？",
"en": "They're nice! Can you skate?"
},
{
"es": "No. ¿Me ayudas?",
"zh": "不会。你能帮我吗？",
"en": "No. Can you help me?",
"w": [
[
"No. ¿Te ayudas?",
"帮“我”：me。"
],
[
"No. ¿Me ayudo?",
"请对方帮：ayudas。"
]
]
},
{
"es": "Claro. Dame la mano.",
"zh": "当然。把手给我。",
"en": "Of course. Give me your hand."
},
{
"es": "¡Ay! ¡Es difícil!",
"zh": "哎呀！好难！",
"en": "Oh! It's hard!",
"w": [
[
"¡Ay! ¡Es difíciles!",
"单数：difícil。"
],
[
"¡Ay! ¡Eres difícil!",
"eres 是说“你”，这里用 es。"
]
]
},
{
"es": "Un poco más. ¡Muy bien!",
"zh": "再来一点。很好！",
"en": "A little more. Very good!"
},
{
"es": "¡Mira, puedo!",
"zh": "看，我会了！",
"en": "Look, I can do it!",
"w": [
[
"¡Mira, puede!",
"“我能”是 puedo。"
],
[
"¡Mira, puedes!",
"“我能”是 puedo。"
]
]
}
],
"e": [
[
"¿Me ayudas?",
"你能帮我吗？",
"Can you help me?"
],
[
"Es difícil.",
"很难。",
"It's hard."
],
[
"¡Puedo!",
"我可以！",
"I can!"
],
[
"Dame la mano.",
"把手给我。",
"Give me your hand."
]
],
"q": [
[
"¿Sabes patinar o montar en bici?",
"你会滑旱冰或骑车吗？",
"Can you skate or ride a bike?"
],
[
"¿Quién te ayuda en casa?",
"在家谁帮助你？",
"Who helps you at home?"
]
],
"note": "帮助我 me ayudas，帮助你 te ayudo。小词 me、te 放在动词前面。"
},
{
"id": "fotoszaa",
"b": "fotos",
"es": "La foto de familia",
"zh": "看照片，说家人",
"ic": "1F4F7",
"who": "Pablo",
"goal": "拍照、说家人",
"lv": "A1",
"t": [
{
"es": "¿Quién es ella?",
"zh": "她是谁？",
"en": "Who is she?"
},
{
"es": "Es mi madre.",
"zh": "是我妈妈。",
"en": "She's my mother.",
"w": [
[
"Es me madre.",
"“我的”是 mi。"
],
[
"Está mi madre.",
"说是谁用 es。"
]
]
},
{
"es": "¿Y él?",
"zh": "他呢？",
"en": "And him?"
},
{
"es": "Es mi hermano mayor.",
"zh": "是我哥哥。",
"en": "He's my older brother.",
"w": [
[
"Es mi hermana mayor.",
"él 是男的：hermano。"
],
[
"Es mi hermano grande mayor.",
"“哥哥”说 hermano mayor 就够了。"
]
]
},
{
"es": "¿Cuántos sois en tu familia?",
"zh": "你们家几口人？",
"en": "How many are you in your family?"
},
{
"es": "Somos cuatro.",
"zh": "我们四口人。",
"en": "There are four of us.",
"w": [
[
"Son cuatro.",
"说自己家用 somos。"
],
[
"Somos cuarto.",
"cuarto 是“第四”，四是 cuatro。"
]
]
},
{
"es": "¡Una foto! ¡Sonríe!",
"zh": "拍照啦！笑一笑！",
"en": "A photo! Smile!"
},
{
"es": "¡Patata!",
"zh": "茄子！",
"en": "Cheese!",
"w": [
[
"¡Queso!",
"西班牙人拍照喊 patata（土豆）。"
],
[
"¡Tomate!",
"西班牙人拍照喊 patata。"
]
]
}
],
"e": [
[
"Es mi madre.",
"这是我妈妈。",
"This is my mother."
],
[
"Somos cuatro.",
"我们四口人。",
"There are four of us."
],
[
"Tengo un hermano.",
"我有一个哥哥（弟弟）。",
"I have a brother."
],
[
"¿Quién es él?",
"他是谁？",
"Who is he?"
]
],
"q": [
[
"¿Cuántos sois en tu familia?",
"你们家几口人？",
"How many are you in your family?"
],
[
"¿Cómo se llama tu madre? ¿Y tu padre?",
"你妈妈叫什么？爸爸呢？",
"What's your mother's name? And your father's?"
]
],
"note": "西班牙人拍照时喊 ¡Patata!（土豆），就像我们喊“茄子”。"
},
{
"id": "escapezaa",
"b": "escape",
"es": "La sala de escape",
"zh": "玩密室逃脱",
"ic": "1F50D",
"who": "Pablo",
"goal": "数字和找东西",
"lv": "A1",
"t": [
{
"es": "¿Qué ves?",
"zh": "你看到什么？",
"en": "What do you see?"
},
{
"es": "Veo una puerta y una llave.",
"zh": "我看到一扇门和一把钥匙。",
"en": "I see a door and a key.",
"w": [
[
"Ve una puerta y una llave.",
"“我看到”是 veo。"
],
[
"Veo un puerta y una llave.",
"puerta 是阴性：una。"
]
]
},
{
"es": "¿De qué color es la llave?",
"zh": "钥匙是什么颜色？",
"en": "What colour is the key?"
},
{
"es": "Es amarilla.",
"zh": "黄色的。",
"en": "It's yellow.",
"w": [
[
"Es amarillo.",
"llave 是阴性：amarilla。"
],
[
"Está color amarilla.",
"说颜色用 es。"
]
]
},
{
"es": "¡Abre la puerta!",
"zh": "把门打开！",
"en": "Open the door!"
},
{
"es": "Hay un número: siete.",
"zh": "有个数字：七。",
"en": "There's a number: seven.",
"w": [
[
"Está un número: siete.",
"“有”用 hay。"
],
[
"Hay un número: sesenta siete.",
"只有七：siete。"
]
]
},
{
"es": "Siete… ¡La caja número siete!",
"zh": "七……七号箱子！",
"en": "Seven… Box number seven!"
},
{
"es": "¡Está abierta! ¡Muy bien!",
"zh": "打开了！太棒了！",
"en": "It's open! Well done!",
"w": [
[
"¡Está abierto! ¡Muy bien!",
"caja 是阴性：abierta。"
],
[
"¡Es abierta! ¡Muy bien!",
"状态用 está。"
]
]
}
],
"e": [
[
"Veo una puerta.",
"我看到一扇门。",
"I see a door."
],
[
"¿De qué color es?",
"是什么颜色？",
"What colour is it?"
],
[
"¡Está abierta!",
"开着！",
"It's open!"
],
[
"Está cerrada.",
"关着。",
"It's closed."
]
],
"q": [
[
"¿Cuál es tu número favorito?",
"你最喜欢哪个数字？",
"What's your favourite number?"
],
[
"¿De qué color es tu casa?",
"你家是什么颜色的？",
"What colour is your house?"
]
],
"note": "颜色要跟东西一起变：el coche rojo, la llave roja。azul 和 verde 阴阳性一样。"
},
{
"id": "retirozaa",
"b": "retiro",
"es": "Una tarde en el Retiro",
"zh": "公园里玩什么",
"ic": "1F6F6",
"who": "Pablo",
"goal": "说公园里有什么",
"lv": "A1",
"t": [
{
"es": "¿Qué hay en el parque?",
"zh": "公园里有什么？",
"en": "What's in the park?"
},
{
"es": "Hay árboles y un lago.",
"zh": "有树和一个湖。",
"en": "There are trees and a lake.",
"w": [
[
"Hay árboles y una lago.",
"lago 是阳性：un。"
],
[
"Están árboles y un lago.",
"“有”用 hay。"
]
]
},
{
"es": "¿Hay barcas?",
"zh": "有小船吗？",
"en": "Are there boats?"
},
{
"es": "Sí, hay muchas barcas.",
"zh": "有，有很多小船。",
"en": "Yes, there are lots of boats.",
"w": [
[
"Sí, hay muchos barcas.",
"barcas 是阴性：muchas。"
],
[
"Sí, hay muy barcas.",
"“很多”是 muchas。"
]
]
},
{
"es": "Tengo sed.",
"zh": "我渴了。",
"en": "I'm thirsty."
},
{
"es": "Toma, tengo agua.",
"zh": "给你，我有水。",
"en": "Here, I have water.",
"w": [
[
"Toma, soy agua.",
"“我有”是 tengo。"
],
[
"Toma, tiene agua.",
"“我有”是 tengo。"
]
]
},
{
"es": "¡Gracias! ¿Corremos?",
"zh": "谢谢！我们跑吧？",
"en": "Thanks! Shall we run?"
},
{
"es": "¡Sí! ¡Hasta el árbol grande!",
"zh": "好！跑到那棵大树！",
"en": "Yes! To the big tree!",
"w": [
[
"¡Sí! ¡Hasta el árbol grandes!",
"一棵树：grande。"
],
[
"¡Sí! ¡Hasta la árbol grande!",
"árbol 是阳性：el。"
]
]
}
],
"e": [
[
"Hay muchos árboles.",
"有很多树。",
"There are lots of trees."
],
[
"Tengo sed.",
"我渴了。",
"I'm thirsty."
],
[
"¿Corremos?",
"我们跑吧？",
"Shall we run?"
],
[
"Hay un lago.",
"有一个湖。",
"There's a lake."
]
],
"q": [
[
"¿Qué hay en tu parque favorito?",
"你最喜欢的公园里有什么？",
"What's in your favourite park?"
],
[
"¿Hay muchos árboles en tu calle?",
"你们街上树多吗？",
"Are there many trees on your street?"
]
],
"note": "mucho 要跟着变：mucha agua, muchos árboles, muchas barcas。"
},
{
"id": "menuzaa",
"b": "menu",
"es": "El menú del día",
"zh": "餐厅点餐",
"ic": "1F958",
"who": "El camarero",
"goal": "点最简单的菜",
"lv": "A1",
"t": [
{
"es": "Hola. ¿Qué quieres comer?",
"zh": "你好，想吃什么？",
"en": "Hello. What would you like to eat?"
},
{
"es": "Quiero pollo con arroz.",
"zh": "我想要鸡肉配米饭。",
"en": "I want chicken with rice.",
"w": [
[
"Quiere pollo con arroz.",
"“我想要”是 quiero。"
],
[
"Quiero polo con arroz.",
"polo 是冰棍，鸡肉是 pollo。"
]
]
},
{
"es": "¿Y para beber?",
"zh": "喝什么？",
"en": "And to drink?"
},
{
"es": "Agua, por favor.",
"zh": "水，谢谢。",
"en": "Water, please.",
"w": [
[
"Agua, perdón.",
"请求用 por favor。"
],
[
"Aguas, por favor.",
"说“水”用 agua。"
]
]
},
{
"es": "¿Quieres pan?",
"zh": "要面包吗？",
"en": "Do you want bread?"
},
{
"es": "Sí, un poco.",
"zh": "要，一点点。",
"en": "Yes, a little.",
"w": [
[
"Sí, un poca.",
"固定说法：un poco。"
],
[
"Sí, un pico.",
"pico 是鸟嘴，“一点”是 poco。"
]
]
},
{
"es": "Aquí tienes. ¡Buen provecho!",
"zh": "给你。祝你好胃口！",
"en": "Here you are. Enjoy your meal!"
},
{
"es": "Gracias. Está muy rico.",
"zh": "谢谢。很好吃。",
"en": "Thank you. It's delicious.",
"w": [
[
"Gracias. Está muy rica.",
"pollo 是阳性：rico。"
],
[
"Gracias. Está mucho rico.",
"形容词前用 muy。"
]
]
}
],
"e": [
[
"Quiero pollo.",
"我想要鸡肉。",
"I want chicken."
],
[
"Agua, por favor.",
"水，谢谢。",
"Water, please."
],
[
"Está muy rico.",
"很好吃。",
"It's delicious."
],
[
"¡Buen provecho!",
"祝你好胃口！",
"Enjoy your meal!"
]
],
"q": [
[
"¿Qué te gusta comer?",
"你喜欢吃什么？",
"What do you like to eat?"
],
[
"¿Qué comes en el colegio?",
"你在学校吃什么？",
"What do you eat at school?"
]
],
"note": "吃饭前西班牙人说 ¡Buen provecho! 或 ¡Que aproveche!，祝大家吃得好。"
},
{
"id": "churroszaa",
"b": "churros",
"es": "Chocolate con churros",
"zh": "吃热巧克力和油条",
"ic": "2615",
"who": "El camarero",
"goal": "点早餐",
"lv": "A1",
"t": [
{
"es": "Buenos días. ¿Qué quieres?",
"zh": "早上好。想要什么？",
"en": "Good morning. What would you like?"
},
{
"es": "Un chocolate, por favor.",
"zh": "一杯热巧克力，谢谢。",
"en": "A hot chocolate, please.",
"w": [
[
"Una chocolate, por favor.",
"chocolate 是阳性：un。"
],
[
"Un chocolate, buenas noches.",
"请求时说 por favor。"
]
]
},
{
"es": "¿Con churros?",
"zh": "配油条吗？",
"en": "With churros?"
},
{
"es": "Sí, con tres churros.",
"zh": "对，配三根油条。",
"en": "Yes, with three churros.",
"w": [
[
"Sí, con tres churro.",
"三根是复数：churros。"
],
[
"Sí, con treinta churro.",
"treinta 是三十，三根是 tres churros。"
]
]
},
{
"es": "Cuidado, está caliente.",
"zh": "小心，很烫。",
"en": "Careful, it's hot."
},
{
"es": "¡Uy, sí! ¡Muy caliente!",
"zh": "哎呀，是的！好烫！",
"en": "Oh yes! Very hot!",
"w": [
[
"¡Uy, sí! ¡Muy calor!",
"东西烫用 caliente。"
],
[
"¡Uy, sí! ¡Mucho caliente!",
"形容词前用 muy。"
]
]
},
{
"es": "¿Está bueno?",
"zh": "好吃吗？",
"en": "Is it good?"
},
{
"es": "Sí, me gusta mucho.",
"zh": "好吃，我很喜欢。",
"en": "Yes, I like it a lot.",
"w": [
[
"Sí, me gusto mucho.",
"这是“我喜欢我自己”！"
],
[
"Sí, me gusta muy.",
"“很喜欢”用 mucho。"
]
]
}
],
"e": [
[
"Está caliente.",
"很烫。",
"It's hot."
],
[
"Está frío.",
"是凉的。",
"It's cold."
],
[
"Con leche, por favor.",
"加牛奶，谢谢。",
"With milk, please."
],
[
"Sin azúcar.",
"不加糖。",
"Without sugar."
]
],
"q": [
[
"¿Qué desayunas?",
"你早餐吃什么？",
"What do you have for breakfast?"
],
[
"¿Te gusta el chocolate?",
"你喜欢巧克力吗？",
"Do you like chocolate?"
]
],
"note": "con 是“加、配”，sin 是“不加”：con leche, sin azúcar。"
},
{
"id": "restaurantezaa",
"b": "restaurante",
"es": "En el restaurante",
"zh": "在餐厅点菜",
"ic": "1F37D",
"who": "El camarero",
"goal": "说要什么、不要什么",
"lv": "A1",
"t": [
{
"es": "¿Qué quieres?",
"zh": "你想要什么？",
"en": "What would you like?"
},
{
"es": "Una hamburguesa, por favor.",
"zh": "一个汉堡，谢谢。",
"en": "A hamburger, please.",
"w": [
[
"Un hamburguesa, por favor.",
"hamburguesa 是阴性：una。"
],
[
"Una hamburguesa, lo siento.",
"请求时说 por favor。"
]
]
},
{
"es": "¿Con queso?",
"zh": "加奶酪吗？",
"en": "With cheese?"
},
{
"es": "No, sin queso.",
"zh": "不，不要奶酪。",
"en": "No, without cheese.",
"w": [
[
"No, con queso.",
"“不加”是 sin。"
],
[
"No, sin queso y con queso.",
"不要奶酪只说 sin queso。"
]
]
},
{
"es": "¿Y patatas?",
"zh": "要薯条吗？",
"en": "And chips?"
},
{
"es": "Sí, me gustan las patatas.",
"zh": "要，我喜欢薯条。",
"en": "Yes, I like chips.",
"w": [
[
"Sí, me gusta las patatas.",
"patatas 是复数：gustan。"
],
[
"Sí, me gustan los patatas.",
"patatas 是阴性：las。"
]
]
},
{
"es": "Son ocho euros.",
"zh": "八欧元。",
"en": "That's eight euros."
},
{
"es": "Aquí tiene. Gracias.",
"zh": "给您。谢谢。",
"en": "Here you are. Thank you.",
"w": [
[
"Aquí tiene. De nada.",
"先说谢谢：gracias。"
],
[
"Aquí está tú. Gracias.",
"给东西说 aquí tiene。"
]
]
}
],
"e": [
[
"Con queso.",
"加奶酪。",
"With cheese."
],
[
"Sin queso.",
"不加奶酪。",
"Without cheese."
],
[
"Me gustan las patatas.",
"我喜欢薯条。",
"I like chips."
],
[
"¿Cuánto es?",
"多少钱？",
"How much is it?"
]
],
"q": [
[
"¿Qué comida no te gusta?",
"你不喜欢吃什么？",
"What food don't you like?"
],
[
"¿Prefieres pasta o arroz?",
"你更喜欢意面还是米饭？",
"Do you prefer pasta or rice?"
]
],
"note": "喜欢一样东西：me gusta el queso。喜欢很多个：me gustan las patatas。"
},
{
"id": "heladozaa",
"b": "helado",
"es": "En la heladería",
"zh": "买冰淇淋",
"ic": "1F366",
"who": "El heladero",
"goal": "选冰淇淋",
"lv": "A1",
"t": [
{
"es": "Hola. ¿Qué helado quieres?",
"zh": "你好，要什么冰淇淋？",
"en": "Hello. Which ice cream do you want?"
},
{
"es": "De fresa, por favor.",
"zh": "草莓的，谢谢。",
"en": "Strawberry, please.",
"w": [
[
"De fresco, por favor.",
"fresco 是“新鲜”，草莓是 fresa。"
],
[
"En fresa, por favor.",
"口味用 de。"
]
]
},
{
"es": "¿Grande o pequeño?",
"zh": "大的还是小的？",
"en": "Big or small?"
},
{
"es": "Pequeño.",
"zh": "小的。",
"en": "Small.",
"w": [
[
"Pequeña.",
"helado 是阳性：pequeño。"
],
[
"Pocos.",
"说大小用 pequeño。"
]
]
},
{
"es": "Dos euros.",
"zh": "两欧元。",
"en": "Two euros."
},
{
"es": "Tengo un euro… y otro.",
"zh": "我有一欧……还有一欧。",
"en": "I have one euro… and another one.",
"w": [
[
"Tengo una euro… y otra.",
"euro 是阳性：un, otro。"
],
[
"Tiene un euro… y otro.",
"“我有”是 tengo。"
]
]
},
{
"es": "¡Perfecto! Toma.",
"zh": "正好！给你。",
"en": "Perfect! Here you are."
},
{
"es": "¡Gracias! ¡Qué rico!",
"zh": "谢谢！真好吃！",
"en": "Thanks! Yummy!",
"w": [
[
"¡Gracias! ¡Qué rica!",
"helado 是阳性：rico。"
],
[
"¡Gracias! ¡Quién rico!",
"感叹用 qué。"
]
]
}
],
"e": [
[
"De chocolate.",
"巧克力的。",
"Chocolate."
],
[
"Grande o pequeño.",
"大的或小的。",
"Big or small."
],
[
"¡Qué rico!",
"真好吃！",
"Yummy!"
],
[
"Tengo dos euros.",
"我有两欧元。",
"I have two euros."
]
],
"q": [
[
"¿Qué helado te gusta?",
"你喜欢什么冰淇淋？",
"What ice cream do you like?"
],
[
"¿Comes helado en invierno?",
"你冬天吃冰淇淋吗？",
"Do you eat ice cream in winter?"
]
],
"note": "¡Qué + 形容词! 表示感叹：¡Qué rico! 真好吃！¡Qué bonito! 真漂亮！"
},
{
"id": "pizzazaa",
"b": "pizza",
"es": "Pizza con amigos",
"zh": "一起吃披萨",
"ic": "1F355",
"who": "Pablo",
"goal": "说披萨上有什么",
"lv": "A1",
"t": [
{
"es": "¿Quieres pizza?",
"zh": "你想吃披萨吗？",
"en": "Do you want pizza?"
},
{
"es": "¡Sí! Tengo mucha hambre.",
"zh": "想！我很饿。",
"en": "Yes! I'm very hungry.",
"w": [
[
"¡Sí! Tengo mucho hambre.",
"这里说 mucha hambre。"
],
[
"¡Sí! Estoy mucha hambre.",
"“饿”用 tener。"
]
]
},
{
"es": "¿Con jamón o con atún?",
"zh": "火腿的还是金枪鱼的？",
"en": "With ham or with tuna?"
},
{
"es": "Con jamón y queso.",
"zh": "火腿和奶酪的。",
"en": "With ham and cheese.",
"w": [
[
"Con jamón e queso.",
"y 只在 i 音前变成 e。"
],
[
"Con jabón y queso.",
"jabón 是肥皂！"
]
]
},
{
"es": "¿Cuántos trozos quieres?",
"zh": "要几块？",
"en": "How many pieces do you want?"
},
{
"es": "Dos trozos.",
"zh": "两块。",
"en": "Two pieces.",
"w": [
[
"Dos trozo.",
"两块是复数：trozos。"
],
[
"Dos troncos.",
"troncos 是树干。"
]
]
},
{
"es": "Toma. ¿Está buena?",
"zh": "给你。好吃吗？",
"en": "Here. Is it good?"
},
{
"es": "¡Está buenísima!",
"zh": "太好吃了！",
"en": "It's delicious!",
"w": [
[
"¡Está buenísimo!",
"pizza 是阴性：buenísima。"
],
[
"¡Estás buenísima!",
"说披萨用 está。"
]
]
}
],
"e": [
[
"Tengo hambre.",
"我饿了。",
"I'm hungry."
],
[
"Dos trozos, por favor.",
"两块，谢谢。",
"Two pieces, please."
],
[
"Con jamón y queso.",
"火腿和奶酪的。",
"With ham and cheese."
],
[
"¡Está buenísima!",
"太好吃了！",
"It's delicious!"
]
],
"q": [
[
"¿Qué lleva tu pizza favorita?",
"你最喜欢的披萨上有什么？",
"What's on your favourite pizza?"
],
[
"¿Qué comes cuando tienes hambre?",
"饿的时候你吃什么？",
"What do you eat when you're hungry?"
]
],
"note": "饿和渴：tengo hambre, tengo sed。“很饿”说 tengo mucha hambre。"
},
{
"id": "frutazaa",
"b": "fruta",
"es": "En la frutería",
"zh": "在水果店",
"ic": "1F34E",
"who": "El frutero",
"goal": "买水果",
"lv": "A1",
"t": [
{
"es": "Hola. ¿Qué quieres?",
"zh": "你好，要什么？",
"en": "Hello. What would you like?"
},
{
"es": "Cuatro manzanas, por favor.",
"zh": "四个苹果，谢谢。",
"en": "Four apples, please.",
"w": [
[
"Cuatro manzana, por favor.",
"四个是复数：manzanas。"
],
[
"Cuatro mañanas, por favor.",
"mañanas 是早上，苹果是 manzanas。"
]
]
},
{
"es": "¿Rojas o verdes?",
"zh": "红的还是绿的？",
"en": "Red or green ones?"
},
{
"es": "Rojas.",
"zh": "红的。",
"en": "Red.",
"w": [
[
"Rojos.",
"manzanas 是阴性：rojas。"
],
[
"Roja.",
"好几个：rojas。"
]
]
},
{
"es": "¿Algo más?",
"zh": "还要别的吗？",
"en": "Anything else?"
},
{
"es": "Sí, un plátano.",
"zh": "要，一根香蕉。",
"en": "Yes, a banana.",
"w": [
[
"Sí, una plátano.",
"plátano 是阳性：un。"
],
[
"Sí, un plato.",
"plato 是盘子。"
]
]
},
{
"es": "Son tres euros.",
"zh": "三欧元。",
"en": "That's three euros."
},
{
"es": "Aquí tiene. Adiós.",
"zh": "给您。再见。",
"en": "Here you are. Goodbye.",
"w": [
[
"Aquí tiene. Hola.",
"离开时说 adiós。"
],
[
"Aquí tiene. Hasta ayer.",
"ayer 是昨天，说 adiós。"
]
]
}
],
"e": [
[
"¿Algo más?",
"还要别的吗？",
"Anything else?"
],
[
"Nada más, gracias.",
"不用了，谢谢。",
"Nothing else, thank you."
],
[
"Cuatro manzanas.",
"四个苹果。",
"Four apples."
],
[
"¿Cuánto cuesta?",
"多少钱？",
"How much does it cost?"
]
],
"q": [
[
"¿Qué fruta te gusta?",
"你喜欢什么水果？",
"What fruit do you like?"
],
[
"¿De qué color es tu fruta favorita?",
"你最喜欢的水果是什么颜色？",
"What colour is your favourite fruit?"
]
],
"note": "两个以上要加 s：una manzana, dos manzanas。"
},
{
"id": "tortillazaa",
"b": "tortilla",
"es": "Hacer una tortilla",
"zh": "学做土豆蛋饼",
"ic": "1F95A",
"who": "El abuelo",
"goal": "说需要什么材料",
"lv": "A1",
"t": [
{
"es": "Hoy cocinamos. ¿Qué hay?",
"zh": "今天我们做饭。有什么？",
"en": "We're cooking today. What is there?"
},
{
"es": "Hay huevos y patatas.",
"zh": "有鸡蛋和土豆。",
"en": "There are eggs and potatoes.",
"w": [
[
"Hay huevo y patata.",
"很多个要加 s：huevos y patatas。"
],
[
"Están huevos y patatas.",
"“有”用 hay。"
]
]
},
{
"es": "¿Cuántos huevos hay?",
"zh": "有几个鸡蛋？",
"en": "How many eggs are there?"
},
{
"es": "Hay seis.",
"zh": "六个。",
"en": "There are six.",
"w": [
[
"Hay seis huevo.",
"六个是复数：huevos。"
],
[
"Hay sesenta.",
"sesenta 是六十，六是 seis。"
]
]
},
{
"es": "Muy bien. Dame la sal.",
"zh": "很好。把盐给我。",
"en": "Very good. Give me the salt."
},
{
"es": "Toma, abuelo.",
"zh": "给你，爷爷。",
"en": "Here, Grandpa.",
"w": [
[
"Toma, abuela.",
"爷爷是 abuelo。"
],
[
"Tomo, abuelo.",
"“给你”是 toma。"
]
]
},
{
"es": "Gracias. ¡A la mesa!",
"zh": "谢谢。开饭啦！",
"en": "Thank you. Dinner's ready!"
},
{
"es": "¡Qué bien! Me encanta.",
"zh": "太好了！我最喜欢了。",
"en": "Great! I love it.",
"w": [
[
"¡Qué bien! Me encanto.",
"说喜欢这个：me encanta。"
],
[
"¡Qué bueno mal! Me encanta.",
"说 ¡qué bien!"
]
]
}
],
"e": [
[
"Hay huevos.",
"有鸡蛋。",
"There are eggs."
],
[
"Dame la sal.",
"把盐给我。",
"Give me the salt."
],
[
"¡A la mesa!",
"开饭啦！",
"Dinner's ready!"
],
[
"Me encanta.",
"我非常喜欢。",
"I love it."
]
],
"q": [
[
"¿Qué hay en tu cocina?",
"你家厨房里有什么？",
"What's in your kitchen?"
],
[
"¿Te gustan los huevos?",
"你喜欢鸡蛋吗？",
"Do you like eggs?"
]
],
"note": "me gusta 是喜欢，me encanta 是非常喜欢。"
},
{
"id": "bocadillozaa",
"b": "bocadillo",
"es": "La merienda",
"zh": "放学买点心",
"ic": "1F96A",
"who": "El dependiente",
"goal": "点三明治",
"lv": "A1",
"t": [
{
"es": "Hola. ¿Un bocadillo?",
"zh": "你好，要三明治吗？",
"en": "Hello. A sandwich?"
},
{
"es": "Sí, de jamón.",
"zh": "要，火腿的。",
"en": "Yes, ham.",
"w": [
[
"Sí, a jamón.",
"说馅料用 de。"
],
[
"Sí, de jabón.",
"jabón 是肥皂！"
]
]
},
{
"es": "¿Con tomate?",
"zh": "加番茄吗？",
"en": "With tomato?"
},
{
"es": "Sí, con tomate.",
"zh": "加番茄。",
"en": "Yes, with tomato.",
"w": [
[
"Sí, sin tomate.",
"“加”是 con，sin 是“不加”。"
],
[
"Sí, con tomate mucha.",
"只说 con tomate 就好。"
]
]
},
{
"es": "¿Quieres un zumo?",
"zh": "要果汁吗？",
"en": "Do you want a juice?"
},
{
"es": "No, gracias. Tengo agua.",
"zh": "不用，谢谢。我有水。",
"en": "No, thank you. I have water.",
"w": [
[
"No, por favor. Tengo agua.",
"拒绝时说 no, gracias。"
],
[
"No, gracias. Hay sed agua.",
"“我有水”：tengo agua。"
]
]
},
{
"es": "Son tres euros.",
"zh": "三欧元。",
"en": "That's three euros."
},
{
"es": "Gracias. ¡Hasta luego!",
"zh": "谢谢。再见！",
"en": "Thanks. See you later!",
"w": [
[
"Gracias. ¡Hasta ayer!",
"ayer 是昨天。"
],
[
"Gracias. ¡Desde luego!",
"desde luego 是“当然”，再见是 hasta luego。"
]
]
}
],
"e": [
[
"No, gracias.",
"不用，谢谢。",
"No, thank you."
],
[
"Hasta luego.",
"回头见。",
"See you later."
],
[
"Un zumo, por favor.",
"一杯果汁，谢谢。",
"A juice, please."
],
[
"De jamón.",
"火腿的。",
"Ham."
]
],
"q": [
[
"¿Qué comes por la tarde?",
"你下午吃什么？",
"What do you eat in the afternoon?"
],
[
"¿Te gusta el zumo de naranja?",
"你喜欢橙汁吗？",
"Do you like orange juice?"
]
],
"note": "de 说明是什么做的：bocadillo de jamón, zumo de naranja。"
},
{
"id": "vueltazaa",
"b": "vuelta",
"es": "De vuelta al cole",
"zh": "回到西班牙的学校",
"ic": "1F3EB",
"who": "El profesor",
"goal": "自我介绍",
"lv": "A1",
"t": [
{
"es": "Hola. ¿Cómo te llamas?",
"zh": "你好，你叫什么名字？",
"en": "Hello. What's your name?"
},
{
"es": "Me llamo Alex.",
"zh": "我叫 Alex。",
"en": "My name is Alex.",
"w": [
[
"Me llama Alex.",
"“我叫”是 me llamo。"
],
[
"Mi llamo Alex.",
"是 me llamo，不是 mi。"
]
]
},
{
"es": "¿Cuántos años tienes?",
"zh": "你几岁？",
"en": "How old are you?"
},
{
"es": "Tengo diez años.",
"zh": "我十岁。",
"en": "I'm ten.",
"w": [
[
"Soy diez años.",
"年龄用 tener。"
],
[
"Tengo diez anos.",
"años 要写 ñ，不然意思很尴尬！"
]
]
},
{
"es": "¿De dónde eres?",
"zh": "你是哪里人？",
"en": "Where are you from?"
},
{
"es": "Soy de China.",
"zh": "我是中国人。",
"en": "I'm from China.",
"w": [
[
"Estoy de China.",
"说来自哪里用 ser。"
],
[
"Soy en China.",
"“来自”用 de。"
]
]
},
{
"es": "¡Muy bien! Siéntate aquí.",
"zh": "很好！坐这儿吧。",
"en": "Very good! Sit here."
},
{
"es": "Gracias, profe.",
"zh": "谢谢老师。",
"en": "Thank you, sir.",
"w": [
[
"Gracias, padre.",
"padre 是爸爸，老师是 profe。"
],
[
"Gracia, profe.",
"“谢谢”是 gracias。"
]
]
}
],
"e": [
[
"Me llamo…",
"我叫……",
"My name is…"
],
[
"Tengo diez años.",
"我十岁。",
"I'm ten."
],
[
"Soy de…",
"我来自……",
"I'm from…"
],
[
"¿Cómo te llamas?",
"你叫什么名字？",
"What's your name?"
]
],
"q": [
[
"¿Cómo te llamas y cuántos años tienes?",
"你叫什么？几岁？",
"What's your name and how old are you?"
],
[
"¿De dónde eres? ¿Dónde vives?",
"你是哪里人？住在哪儿？",
"Where are you from? Where do you live?"
]
],
"note": "自我介绍三句话：Me llamo… Tengo… años. Soy de…"
},
{
"id": "examenzaa",
"b": "examen",
"es": "Antes del examen",
"zh": "考试前问同学",
"ic": "1F4DD",
"who": "Pablo",
"goal": "问作业",
"lv": "A1",
"t": [
{
"es": "¿Tienes los deberes?",
"zh": "你有作业吗？",
"en": "Do you have the homework?"
},
{
"es": "Sí, están en mi cuaderno.",
"zh": "有，在我的本子里。",
"en": "Yes, they're in my notebook.",
"w": [
[
"Sí, están en mí cuaderno.",
"“我的”是 mi，没有重音。"
],
[
"Sí, son en mi cuaderno.",
"说在哪里用 estar。"
]
]
},
{
"es": "¿Qué día es el examen?",
"zh": "考试是哪天？",
"en": "What day is the exam?"
},
{
"es": "El lunes.",
"zh": "星期一。",
"en": "On Monday.",
"w": [
[
"El luna.",
"luna 是月亮，星期一是 lunes。"
],
[
"En lunes.",
"说哪天用 el。"
]
]
},
{
"es": "¿Es de matemáticas?",
"zh": "是数学吗？",
"en": "Is it maths?"
},
{
"es": "No, es de inglés.",
"zh": "不，是英语。",
"en": "No, it's English.",
"w": [
[
"No, es de Inglaterra.",
"Inglaterra 是英国，英语是 inglés。"
],
[
"No, está de inglés.",
"说是什么用 es。"
]
]
},
{
"es": "Uf. ¿Estudiamos juntos?",
"zh": "唉。一起学习吧？",
"en": "Phew. Shall we study together?"
},
{
"es": "Sí, en la biblioteca.",
"zh": "好，在图书馆。",
"en": "Yes, in the library.",
"w": [
[
"Sí, en la biblioteco.",
"图书馆是 biblioteca。"
],
[
"Sí, en la librería de casa.",
"librería 是书店。"
]
]
}
],
"e": [
[
"¿Qué día es?",
"是哪天？",
"What day is it?"
],
[
"El lunes.",
"星期一。",
"On Monday."
],
[
"¿Estudiamos juntos?",
"一起学习吧？",
"Shall we study together?"
],
[
"En la biblioteca.",
"在图书馆。",
"In the library."
]
],
"q": [
[
"¿Qué asignatura te gusta?",
"你喜欢哪门课？",
"Which school subject do you like?"
],
[
"¿Qué día es hoy?",
"今天星期几？",
"What day is it today?"
]
],
"note": "“在星期一”说 el lunes，不用 en。"
},
{
"id": "excursionzaa",
"b": "excursion",
"es": "La excursión del cole",
"zh": "学校出游",
"ic": "1F68C",
"who": "El profesor",
"goal": "说带什么",
"lv": "A1",
"t": [
{
"es": "Mañana vamos al zoo.",
"zh": "明天我们去动物园。",
"en": "Tomorrow we're going to the zoo."
},
{
"es": "¡Qué bien! ¿A qué hora?",
"zh": "太好了！几点？",
"en": "Great! What time?",
"w": [
[
"¡Qué bien! ¿A quién hora?",
"quién 是“谁”。"
],
[
"¡Qué bien! ¿A qué ahora?",
"ahora 是“现在”，时间是 hora。"
]
]
},
{
"es": "A las nueve.",
"zh": "九点。",
"en": "At nine."
},
{
"es": "¿Vamos en autobús?",
"zh": "我们坐公交车去吗？",
"en": "Are we going by bus?",
"w": [
[
"¿Vamos con autobús?",
"坐车用 en。"
],
[
"¿Vamos en a pie?",
"坐车：en autobús。"
]
]
},
{
"es": "Sí. ¿Tienes gorra?",
"zh": "对。你有帽子吗？",
"en": "Yes. Do you have a cap?"
},
{
"es": "Sí, tengo una gorra roja.",
"zh": "有，我有一顶红帽子。",
"en": "Yes, I have a red cap.",
"w": [
[
"Sí, tengo una gorra rojo.",
"gorra 是阴性：roja。"
],
[
"Sí, tengo una goma roja.",
"goma 是橡皮。"
]
]
},
{
"es": "Muy bien. Trae también agua.",
"zh": "很好。也带上水。",
"en": "Very good. Bring water too."
},
{
"es": "Vale, profe.",
"zh": "好的，老师。",
"en": "OK, sir.",
"w": [
[
"Vale, profes todos.",
"对一位老师说 profe。"
],
[
"Vela, profe.",
"vela 是蜡烛，“好的”是 vale。"
]
]
}
],
"e": [
[
"Vamos en autobús.",
"我们坐公交车去。",
"We're going by bus."
],
[
"Tengo una gorra.",
"我有一顶帽子。",
"I have a cap."
],
[
"¡Qué bien!",
"太好了！",
"Great!"
],
[
"Mañana vamos al zoo.",
"明天我们去动物园。",
"Tomorrow we're going to the zoo."
]
],
"q": [
[
"¿Cómo vas al colegio?",
"你怎么去学校？",
"How do you get to school?"
],
[
"¿Qué animales hay en el zoo?",
"动物园里有什么动物？",
"What animals are there in the zoo?"
]
],
"note": "坐车：en autobús, en coche, en metro。走路：a pie。"
},
{
"id": "delegadozaa",
"b": "delegado",
"es": "Elegir delegado",
"zh": "选班长",
"ic": "1F5F3",
"who": "Pablo",
"goal": "说自己擅长什么",
"lv": "A1",
"t": [
{
"es": "¿Quién quiere ser delegado?",
"zh": "谁想当班长？",
"en": "Who wants to be class rep?"
},
{
"es": "¡Yo! ¡Yo quiero!",
"zh": "我！我想！",
"en": "Me! I want to!",
"w": [
[
"¡Mí! ¡Yo quiero!",
"回答“我”用 yo。"
],
[
"¡Yo! ¡Yo quiere!",
"“我想”是 quiero。"
]
]
},
{
"es": "¿Por qué?",
"zh": "为什么？",
"en": "Why?"
},
{
"es": "Porque me gusta ayudar.",
"zh": "因为我喜欢帮助别人。",
"en": "Because I like helping.",
"w": [
[
"Por qué me gusta ayudar.",
"回答用 porque。"
],
[
"Porque me gusta ayudo.",
"gusta 后面用原形：ayudar。"
]
]
},
{
"es": "Muy bien. ¿Eres simpático?",
"zh": "很好。你好相处吗？",
"en": "Very good. Are you friendly?"
},
{
"es": "Sí, y tengo muchos amigos.",
"zh": "是的，我有很多朋友。",
"en": "Yes, and I have lots of friends.",
"w": [
[
"Sí, y tengo mucho amigos.",
"amigos 是复数：muchos。"
],
[
"Sí, y soy muchos amigos.",
"“有”用 tengo。"
]
]
},
{
"es": "Yo te voto.",
"zh": "我投你。",
"en": "I'll vote for you."
},
{
"es": "¡Muchas gracias!",
"zh": "非常感谢！",
"en": "Thank you very much!",
"w": [
[
"¡Mucho gracias!",
"gracias 是阴性复数：muchas。"
],
[
"¡Muy gracias!",
"“非常感谢”是 muchas gracias。"
]
]
}
],
"e": [
[
"Porque…",
"因为……",
"Because…"
],
[
"Me gusta ayudar.",
"我喜欢帮助别人。",
"I like helping."
],
[
"¡Muchas gracias!",
"非常感谢！",
"Thank you very much!"
],
[
"Quiero ser…",
"我想当……",
"I want to be…"
]
],
"q": [
[
"¿Qué quieres ser de mayor?",
"你长大想当什么？",
"What do you want to be when you grow up?"
],
[
"¿Cómo eres?",
"你是什么样的人？",
"What are you like?"
]
],
"note": "问：¿Por qué?（分开写，有重音）答：Porque…（连写，没有重音）。"
},
{
"id": "debatezaa",
"b": "debate",
"es": "Un debate en clase",
"zh": "课堂上聊手机",
"ic": "1F4F5",
"who": "El profesor",
"goal": "说同意不同意",
"lv": "A1",
"t": [
{
"es": "¿Te gustan los móviles?",
"zh": "你喜欢手机吗？",
"en": "Do you like mobile phones?"
},
{
"es": "Sí, pero no en clase.",
"zh": "喜欢，但上课不用。",
"en": "Yes, but not in class.",
"w": [
[
"Sí, pero no en clases la.",
"说 en clase。"
],
[
"Sí, perro no en clase.",
"perro 是狗，“但是”是 pero！"
]
]
},
{
"es": "¿Por qué no?",
"zh": "为什么不用？",
"en": "Why not?"
},
{
"es": "Porque en clase estudiamos.",
"zh": "因为上课我们要学习。",
"en": "Because in class we study.",
"w": [
[
"Porque en clase estudian.",
"“我们”是 estudiamos。"
],
[
"Porque en clase estudio nosotros.",
"“我们”是 estudiamos。"
]
]
},
{
"es": "¿Y en el recreo?",
"zh": "课间呢？",
"en": "And at break time?"
},
{
"es": "En el recreo jugamos.",
"zh": "课间我们玩。",
"en": "At break time we play.",
"w": [
[
"En el recreo juegamos.",
"“我们玩”是 jugamos。"
],
[
"En la recreo jugamos.",
"recreo 是阳性：el。"
]
]
},
{
"es": "Muy bien. Tienes razón.",
"zh": "很好。你说得对。",
"en": "Very good. You're right."
},
{
"es": "Gracias, profe.",
"zh": "谢谢老师。",
"en": "Thank you, sir.",
"w": [
[
"Gracias, prefiero.",
"prefiero 是“我更喜欢”，老师是 profe。"
],
[
"De nada, profe.",
"被夸奖时说 gracias。"
]
]
}
],
"e": [
[
"Tienes razón.",
"你说得对。",
"You're right."
],
[
"Sí, pero…",
"对，但是……",
"Yes, but…"
],
[
"En el recreo.",
"课间的时候。",
"At break time."
],
[
"¿Por qué no?",
"为什么不？",
"Why not?"
]
],
"q": [
[
"¿Tienes móvil?",
"你有手机吗？",
"Do you have a mobile phone?"
],
[
"¿Qué haces en el recreo?",
"课间你做什么？",
"What do you do at break time?"
]
],
"note": "pero（但是）和 perro（狗）只差一个 r！rr 要弹舌头。"
},
{
"id": "revistazaa",
"b": "revista",
"es": "La entrevista",
"zh": "接受校刊采访",
"ic": "1F4F0",
"who": "El periodista",
"goal": "回答简单采访",
"lv": "A1",
"t": [
{
"es": "Hola. ¿Cómo te llamas?",
"zh": "你好，你叫什么？",
"en": "Hello. What's your name?"
},
{
"es": "Me llamo Alex y tengo diez años.",
"zh": "我叫 Alex，十岁。",
"en": "My name is Alex and I'm ten.",
"w": [
[
"Me llamo Alex y soy diez años.",
"年龄用 tener。"
],
[
"Me llamo Alex y tengo diez año.",
"十年是复数：años。"
]
]
},
{
"es": "¿Qué te gusta?",
"zh": "你喜欢什么？",
"en": "What do you like?"
},
{
"es": "Me gusta leer.",
"zh": "我喜欢看书。",
"en": "I like reading.",
"w": [
[
"Me gusta leo.",
"后面用原形：leer。"
],
[
"Me gusta lee.",
"后面用原形：leer。"
]
]
},
{
"es": "¿Cuál es tu animal favorito?",
"zh": "你最喜欢什么动物？",
"en": "What's your favourite animal?"
},
{
"es": "El gato.",
"zh": "猫。",
"en": "The cat.",
"w": [
[
"El gata.",
"gata 是母猫：la gata。"
],
[
"Es gato él.",
"说 el gato 就行。"
]
]
},
{
"es": "¿Tienes hermanos?",
"zh": "你有兄弟姐妹吗？",
"en": "Do you have any brothers or sisters?"
},
{
"es": "Sí, tengo una hermana.",
"zh": "有，我有一个姐妹。",
"en": "Yes, I have a sister.",
"w": [
[
"Sí, tengo un hermana.",
"hermana 是阴性：una。"
],
[
"Sí, soy una hermana.",
"“有”用 tengo。"
]
]
}
],
"e": [
[
"Me gusta leer.",
"我喜欢看书。",
"I like reading."
],
[
"Mi animal favorito es…",
"我最喜欢的动物是……",
"My favourite animal is…"
],
[
"Tengo una hermana.",
"我有一个姐妹。",
"I have a sister."
],
[
"No tengo hermanos.",
"我没有兄弟姐妹。",
"I don't have any brothers or sisters."
]
],
"q": [
[
"¿Qué te gusta hacer?",
"你喜欢做什么？",
"What do you like doing?"
],
[
"¿Cuál es tu color favorito?",
"你最喜欢什么颜色？",
"What's your favourite colour?"
]
],
"note": "me gusta + 动词原形：me gusta leer, me gusta jugar。"
},
{
"id": "teatrozaa",
"b": "teatro",
"es": "La obra de teatro",
"zh": "学校演出",
"ic": "1F39F",
"who": "El director",
"goal": "说身体和动作",
"lv": "A1",
"t": [
{
"es": "Tú eres el león.",
"zh": "你演狮子。",
"en": "You're the lion."
},
{
"es": "¡Mira! ¡Soy un león!",
"zh": "看！我是狮子！",
"en": "Look! I'm a lion!",
"w": [
[
"¡Mira! ¡Estoy un león!",
"“我是”用 soy。"
],
[
"¡Mira! ¡Soy una león!",
"león 是阳性：un。"
]
]
},
{
"es": "¡Muy bien! Abre la boca.",
"zh": "很好！张开嘴。",
"en": "Very good! Open your mouth."
},
{
"es": "¿Así?",
"zh": "这样吗？",
"en": "Like this?",
"w": [
[
"¿Allí?",
"allí 是“那里”，“这样”是 así。"
],
[
"¿Aquí?",
"aquí 是“这里”，“这样”是 así。"
]
]
},
{
"es": "Sí. Ahora levanta las manos.",
"zh": "对。现在把手举起来。",
"en": "Yes. Now raise your hands."
},
{
"es": "Tengo las manos grandes.",
"zh": "我的手很大。",
"en": "I have big hands.",
"w": [
[
"Tengo las manos grande.",
"manos 是复数：grandes。"
],
[
"Tengo los manos grandes.",
"mano 是阴性：las manos。"
]
]
},
{
"es": "¡Genial! ¡Empezamos!",
"zh": "太棒了！我们开始！",
"en": "Brilliant! Let's start!"
},
{
"es": "¡Estoy listo!",
"zh": "我准备好了！",
"en": "I'm ready!",
"w": [
[
"¡Soy listo!",
"soy listo 是“我很聪明”，准备好是 estoy listo。"
],
[
"¡Estás listo!",
"“我”是 estoy。"
]
]
}
],
"e": [
[
"¿Así?",
"这样吗？",
"Like this?"
],
[
"¡Empezamos!",
"我们开始！",
"Let's start!"
],
[
"Abre la boca.",
"张开嘴。",
"Open your mouth."
],
[
"Levanta las manos.",
"举起手。",
"Raise your hands."
]
],
"q": [
[
"¿Qué animal quieres ser?",
"你想当什么动物？",
"What animal do you want to be?"
],
[
"Di cinco partes del cuerpo.",
"说出身体的五个部位。",
"Say five parts of the body."
]
],
"note": "la mano 虽然以 o 结尾，却是阴性：la mano, las manos。女孩说 estoy lista。"
},
{
"id": "cenazaa",
"b": "cena",
"es": "Cena en casa de un amigo",
"zh": "去朋友家吃饭",
"ic": "1F373",
"who": "El padre de Pablo",
"goal": "做客的礼貌话",
"lv": "A1",
"t": [
{
"es": "¡Hola! Pasa, pasa.",
"zh": "你好！请进。",
"en": "Hello! Come in, come in."
},
{
"es": "Buenas noches.",
"zh": "晚上好。",
"en": "Good evening.",
"w": [
[
"Buenos noches.",
"noches 是阴性：buenas。"
],
[
"Buenas días.",
"晚上说 buenas noches。"
]
]
},
{
"es": "¿Tienes hambre?",
"zh": "你饿吗？",
"en": "Are you hungry?"
},
{
"es": "Sí, mucha.",
"zh": "饿，很饿。",
"en": "Yes, very.",
"w": [
[
"Sí, mucho.",
"hambre 用 mucha。"
],
[
"Sí, muy.",
"单独回答用 mucha。"
]
]
},
{
"es": "Hay sopa y pescado.",
"zh": "有汤和鱼。",
"en": "There's soup and fish."
},
{
"es": "Me gusta la sopa.",
"zh": "我喜欢汤。",
"en": "I like soup.",
"w": [
[
"Me gusta la sofá.",
"sofá 是沙发，汤是 sopa。"
],
[
"Me gusta el sopa.",
"sopa 是阴性：la。"
]
]
},
{
"es": "Toma. ¿Está rica?",
"zh": "给你。好喝吗？",
"en": "Here. Is it good?"
},
{
"es": "Sí, muy rica. Gracias.",
"zh": "很好喝，谢谢。",
"en": "Yes, delicious. Thank you.",
"w": [
[
"Sí, muy rico. Gracias.",
"sopa 是阴性：rica。"
],
[
"Sí, mucho rica. Gracias.",
"形容词前用 muy。"
]
]
}
],
"e": [
[
"Buenas noches.",
"晚上好。",
"Good evening."
],
[
"Hay sopa.",
"有汤。",
"There's soup."
],
[
"Está muy rica.",
"很好喝。",
"It's delicious."
],
[
"Gracias por la cena.",
"谢谢你们的晚餐。",
"Thank you for dinner."
]
],
"q": [
[
"¿A qué hora cenas?",
"你几点吃晚饭？",
"What time do you have dinner?"
],
[
"¿Con quién cenas?",
"你和谁吃晚饭？",
"Who do you have dinner with?"
]
],
"note": "天黑以后见面和告别都可以说 buenas noches。"
},
{
"id": "pantallaszaa",
"b": "pantallas",
"es": "Negociar en casa",
"zh": "和爸爸讲条件",
"ic": "1F3AE",
"who": "Papá",
"goal": "请求许可",
"lv": "A1",
"t": [
{
"es": "¿Qué haces?",
"zh": "你在做什么？",
"en": "What are you doing?"
},
{
"es": "Juego en el ordenador.",
"zh": "我在玩电脑。",
"en": "I'm playing on the computer.",
"w": [
[
"Juega en el ordenador.",
"“我玩”是 juego。"
],
[
"Juego en la ordenador.",
"ordenador 是阳性：el。"
]
]
},
{
"es": "¿Y los deberes?",
"zh": "作业呢？",
"en": "And your homework?"
},
{
"es": "Después, papá.",
"zh": "等一下，爸爸。",
"en": "Later, Dad.",
"w": [
[
"Antes, papá.",
"antes 是“之前”，“待会儿”是 después。"
],
[
"Después, patata.",
"爸爸是 papá，重音在后面！"
]
]
},
{
"es": "No. Ahora.",
"zh": "不行。现在。",
"en": "No. Now."
},
{
"es": "¿Cinco minutos más?",
"zh": "再玩五分钟？",
"en": "Five more minutes?",
"w": [
[
"¿Cinco minuto más?",
"五分钟是复数：minutos。"
],
[
"¿Cinco minutos mas menos?",
"“再多”是 más。"
]
]
},
{
"es": "Vale, cinco minutos.",
"zh": "好，五分钟。",
"en": "OK, five minutes."
},
{
"es": "¡Gracias, papá!",
"zh": "谢谢爸爸！",
"en": "Thanks, Dad!",
"w": [
[
"¡Gracias, papa!",
"papa 没有重音是“教皇”或“土豆”！"
],
[
"¡De nada, papá!",
"说谢谢是 gracias。"
]
]
}
],
"e": [
[
"Cinco minutos más.",
"再来五分钟。",
"Five more minutes."
],
[
"Después.",
"待会儿。",
"Later."
],
[
"Ahora.",
"现在。",
"Now."
],
[
"¿Puedo jugar?",
"我可以玩吗？",
"Can I play?"
]
],
"q": [
[
"¿Juegas en el ordenador?",
"你玩电脑吗？",
"Do you play on the computer?"
],
[
"¿Cuándo haces los deberes?",
"你什么时候做作业？",
"When do you do your homework?"
]
],
"note": "papá（爸爸）重音在最后。没有重音的 papa 是别的意思。"
},
{
"id": "habitacionzaa",
"b": "habitacion",
"es": "Ordenar la habitación",
"zh": "收拾房间",
"ic": "1F9F9",
"who": "Papá",
"goal": "说房间里的东西",
"lv": "A1",
"t": [
{
"es": "¿Dónde están tus zapatos?",
"zh": "你的鞋在哪儿？",
"en": "Where are your shoes?"
},
{
"es": "Están debajo de la cama.",
"zh": "在床底下。",
"en": "They're under the bed.",
"w": [
[
"Está debajo de la cama.",
"zapatos 是复数：están。"
],
[
"Están debajo la cama.",
"“在……下面”是 debajo de。"
]
]
},
{
"es": "¿Y los libros?",
"zh": "书呢？",
"en": "And the books?"
},
{
"es": "Están en la mesa.",
"zh": "在桌子上。",
"en": "They're on the table.",
"w": [
[
"Son en la mesa.",
"位置用 estar。"
],
[
"Están en la misa.",
"misa 是弥撒，桌子是 mesa。"
]
]
},
{
"es": "¿Y este calcetín?",
"zh": "那这只袜子呢？",
"en": "And this sock?"
},
{
"es": "¡Es mío!",
"zh": "是我的！",
"en": "It's mine!",
"w": [
[
"¡Es mi!",
"单独说“我的”是 mío。"
],
[
"¡Es mía!",
"calcetín 是阳性：mío。"
]
]
},
{
"es": "Tu habitación es bonita.",
"zh": "你的房间很漂亮。",
"en": "Your room is nice."
},
{
"es": "Sí, y es grande.",
"zh": "对，而且很大。",
"en": "Yes, and it's big.",
"w": [
[
"Sí, y está grande.",
"说特点用 es。"
],
[
"Sí, y es grandes.",
"一个房间：grande。"
]
]
}
],
"e": [
[
"Debajo de la cama.",
"在床底下。",
"Under the bed."
],
[
"En la mesa.",
"在桌子上。",
"On the table."
],
[
"¡Es mío!",
"是我的！",
"It's mine!"
],
[
"¿Dónde están mis zapatos?",
"我的鞋在哪儿？",
"Where are my shoes?"
]
],
"q": [
[
"¿Qué hay en tu habitación?",
"你的房间里有什么？",
"What's in your room?"
],
[
"¿Dónde están tus libros?",
"你的书在哪儿？",
"Where are your books?"
]
],
"note": "一个东西 está，很多东西 están：el libro está…, los libros están…"
},
{
"id": "hermanozaa",
"b": "hermano",
"es": "Pelea por el mando",
"zh": "和弟弟抢遥控器",
"ic": "1F4FA",
"who": "El hermano",
"goal": "说“我的、你的”",
"lv": "A1",
"t": [
{
"es": "¡Es mi mando!",
"zh": "这是我的遥控器！",
"en": "It's my remote!"
},
{
"es": "No, es de los dos.",
"zh": "不，是我们俩的。",
"en": "No, it's for both of us.",
"w": [
[
"No, es de los doce.",
"doce 是十二，两个是 dos。"
],
[
"No, es de las dos y media.",
"这是在说时间。"
]
]
},
{
"es": "Quiero ver el fútbol.",
"zh": "我想看足球。",
"en": "I want to watch football."
},
{
"es": "Yo quiero ver dibujos.",
"zh": "我想看动画片。",
"en": "I want to watch cartoons.",
"w": [
[
"Yo quiero veo dibujos.",
"quiero 后面用原形：ver。"
],
[
"Yo quiere ver dibujos.",
"“我想”是 quiero。"
]
]
},
{
"es": "Primero tú, después yo.",
"zh": "你先，然后我。",
"en": "You first, then me."
},
{
"es": "Vale. ¡Gracias!",
"zh": "好。谢谢！",
"en": "OK. Thanks!",
"w": [
[
"Vale. ¡De nada!",
"道谢说 gracias。"
],
[
"Bale. ¡Gracias!",
"“好的”写作 vale，用 v。"
]
]
},
{
"es": "¿Quieres palomitas?",
"zh": "要爆米花吗？",
"en": "Do you want popcorn?"
},
{
"es": "¡Sí, muchas!",
"zh": "要，多多的！",
"en": "Yes, lots!",
"w": [
[
"¡Sí, muchos!",
"palomitas 是阴性：muchas。"
],
[
"¡Sí, mucha!",
"复数：muchas。"
]
]
}
],
"e": [
[
"Quiero ver…",
"我想看……",
"I want to watch…"
],
[
"Primero tú.",
"你先。",
"You first."
],
[
"Después yo.",
"然后我。",
"Then me."
],
[
"Es mi libro.",
"这是我的书。",
"It's my book."
]
],
"q": [
[
"¿Qué ves en la tele?",
"你看什么电视？",
"What do you watch on TV?"
],
[
"¿Qué haces con tu hermano o tu hermana?",
"你和兄弟姐妹做什么？",
"What do you do with your brother or sister?"
]
],
"note": "dibujos 是“画”，也是“动画片”。quiero 后面直接用动词原形。"
},
{
"id": "perrozaa",
"b": "perro",
"es": "El perro",
"zh": "聊聊小狗",
"ic": "1F415",
"who": "Papá",
"goal": "说宠物",
"lv": "A1",
"t": [
{
"es": "¿Te gustan los perros?",
"zh": "你喜欢狗吗？",
"en": "Do you like dogs?"
},
{
"es": "¡Sí! ¡Quiero un perro!",
"zh": "喜欢！我想要一只狗！",
"en": "Yes! I want a dog!",
"w": [
[
"¡Sí! ¡Quiero un pero!",
"pero 是“但是”，狗是 perro。"
],
[
"¡Sí! ¡Soy un perro!",
"soy 是“我是”！"
]
]
},
{
"es": "¿Grande o pequeño?",
"zh": "大的还是小的？",
"en": "Big or small?"
},
{
"es": "Pequeño y blanco.",
"zh": "小的，白色的。",
"en": "Small and white.",
"w": [
[
"Pequeña y blanco.",
"perro 是阳性：pequeño。"
],
[
"Pequeño y banco.",
"banco 是银行或长椅，白色是 blanco。"
]
]
},
{
"es": "¿Cómo se llama?",
"zh": "它叫什么？",
"en": "What's its name?"
},
{
"es": "Se llama Luna.",
"zh": "叫 Luna。",
"en": "Its name is Luna.",
"w": [
[
"Te llama Luna.",
"“它叫”是 se llama。"
],
[
"Se llamo Luna.",
"“它叫”是 se llama。"
]
]
},
{
"es": "Los perros comen mucho.",
"zh": "狗吃得很多。",
"en": "Dogs eat a lot."
},
{
"es": "Y juegan mucho.",
"zh": "也玩得很多。",
"en": "And they play a lot.",
"w": [
[
"Y juega mucho.",
"“它们”是 juegan。"
],
[
"Y juegan muy.",
"动词后面用 mucho。"
]
]
}
],
"e": [
[
"Quiero un perro.",
"我想要一只狗。",
"I want a dog."
],
[
"Se llama…",
"它叫……",
"Its name is…"
],
[
"Es pequeño y blanco.",
"它又小又白。",
"It's small and white."
],
[
"Tengo un gato.",
"我有一只猫。",
"I have a cat."
]
],
"q": [
[
"¿Tienes una mascota? ¿Cómo se llama?",
"你有宠物吗？叫什么？",
"Do you have a pet? What's its name?"
],
[
"¿Qué animal te gusta más?",
"你最喜欢什么动物？",
"Which animal do you like most?"
]
],
"note": "我叫 me llamo，你叫 te llamas，他/她/它叫 se llama。"
},
{
"id": "enfermozaa",
"b": "enfermo",
"es": "Malo en casa",
"zh": "生病在家",
"ic": "1F912",
"who": "Papá",
"goal": "说哪里不舒服",
"lv": "A1",
"t": [
{
"es": "¿Qué te pasa?",
"zh": "你怎么了？",
"en": "What's wrong?"
},
{
"es": "Estoy malo, papá.",
"zh": "爸爸，我生病了。",
"en": "I'm ill, Dad.",
"w": [
[
"Soy malo, papá.",
"soy malo 是“我是坏人”！"
],
[
"Estoy mal día, papá.",
"“生病”说 estoy malo。"
]
]
},
{
"es": "¿Te duele la cabeza?",
"zh": "头疼吗？",
"en": "Does your head hurt?"
},
{
"es": "Sí, y la garganta.",
"zh": "疼，嗓子也疼。",
"en": "Yes, and my throat.",
"w": [
[
"Sí, y el garganta.",
"garganta 是阴性：la。"
],
[
"Sí, y la cabaña.",
"cabaña 是小木屋。"
]
]
},
{
"es": "¿Tienes frío?",
"zh": "你冷吗？",
"en": "Are you cold?"
},
{
"es": "Sí, tengo frío y sueño.",
"zh": "冷，又冷又困。",
"en": "Yes, I'm cold and sleepy.",
"w": [
[
"Sí, soy frío y sueño.",
"冷和困都用 tengo。"
],
[
"Sí, tengo fría y sueño.",
"固定说法：tengo frío。"
]
]
},
{
"es": "A la cama, cariño.",
"zh": "上床休息吧，宝贝。",
"en": "Off to bed, sweetheart."
},
{
"es": "Vale. Buenas noches.",
"zh": "好。晚安。",
"en": "OK. Good night.",
"w": [
[
"Vale. Buenos noches.",
"noches 是阴性：buenas。"
],
[
"Vale. Buen viaje.",
"这是“旅途愉快”。"
]
]
}
],
"e": [
[
"Estoy malo.",
"我生病了。",
"I'm ill."
],
[
"Me duele la cabeza.",
"我头疼。",
"My head hurts."
],
[
"Tengo sueño.",
"我困了。",
"I'm sleepy."
],
[
"¿Qué te pasa?",
"你怎么了？",
"What's wrong?"
]
],
"q": [
[
"¿Qué haces cuando estás malo?",
"生病的时候你做什么？",
"What do you do when you're ill?"
],
[
"¿A qué hora vas a la cama?",
"你几点上床？",
"What time do you go to bed?"
]
],
"note": "estar malo 是“生病”，ser malo 是“坏”。女孩说 estoy mala。"
},
{
"id": "llamarzaa",
"b": "llamar",
"es": "Llamar al abuelo",
"zh": "给爷爷打电话",
"ic": "1F4DE",
"who": "El abuelo",
"goal": "和爷爷说话",
"lv": "A1",
"t": [
{
"es": "¿Sí? ¿Quién es?",
"zh": "喂？哪位？",
"en": "Hello? Who is it?"
},
{
"es": "Hola, abuelo. Soy yo.",
"zh": "爷爷好，是我。",
"en": "Hello, Grandpa. It's me.",
"w": [
[
"Hola, abuelo. Estoy yo.",
"“是我”用 soy yo。"
],
[
"Hola, abuelo. Es yo.",
"yo 配 soy。"
]
]
},
{
"es": "¡Hola, cariño! ¿Cómo estás?",
"zh": "宝贝你好！你好吗？",
"en": "Hello, sweetheart! How are you?"
},
{
"es": "Muy bien. ¿Y tú, abuelo?",
"zh": "很好。爷爷你呢？",
"en": "Very well. And you, Grandpa?",
"w": [
[
"Muy bien. ¿Y tu, abuelo?",
"“你”要有重音：tú。"
],
[
"Muy bueno. ¿Y tú, abuelo?",
"“很好”说 muy bien。"
]
]
},
{
"es": "Bien. ¿Qué tiempo hace?",
"zh": "很好。天气怎么样？",
"en": "Fine. What's the weather like?"
},
{
"es": "Hace sol y calor.",
"zh": "出太阳，很热。",
"en": "It's sunny and hot.",
"w": [
[
"Es sol y calor.",
"天气用 hace。"
],
[
"Hace sal y calor.",
"sal 是盐，太阳是 sol。"
]
]
},
{
"es": "Aquí llueve.",
"zh": "这儿在下雨。",
"en": "It's raining here."
},
{
"es": "Un beso, abuelo.",
"zh": "亲亲，爷爷。",
"en": "A kiss, Grandpa.",
"w": [
[
"Un queso, abuelo.",
"queso 是奶酪，亲亲是 beso！"
],
[
"Una beso, abuelo.",
"beso 是阳性：un。"
]
]
}
],
"e": [
[
"Soy yo.",
"是我。",
"It's me."
],
[
"Hace sol.",
"出太阳。",
"It's sunny."
],
[
"Llueve.",
"下雨。",
"It's raining."
],
[
"Un beso.",
"亲亲。",
"A kiss."
]
],
"q": [
[
"¿Qué tiempo hace hoy?",
"今天天气怎么样？",
"What's the weather like today?"
],
[
"¿Cómo se llaman tus abuelos?",
"你的爷爷奶奶叫什么？",
"What are your grandparents' names?"
]
],
"note": "天气用 hace：hace sol, hace frío, hace calor。下雨、下雪是 llueve, nieva。"
},
{
"id": "paquetezaa",
"b": "paquete",
"es": "Llega un paquete",
"zh": "收快递",
"ic": "1F4E6",
"who": "El repartidor",
"goal": "开门、简单回答",
"lv": "A1",
"t": [
{
"es": "¡Hola! ¿Está tu madre?",
"zh": "你好！你妈妈在吗？",
"en": "Hello! Is your mother in?"
},
{
"es": "No, está en el trabajo.",
"zh": "不在，她在上班。",
"en": "No, she's at work.",
"w": [
[
"No, es en el trabajo.",
"在哪里用 está。"
],
[
"No, está en el trabaja.",
"名词是 trabajo。"
]
]
},
{
"es": "¿Y tu padre?",
"zh": "爸爸呢？",
"en": "And your father?"
},
{
"es": "Sí, un momento. ¡Papá!",
"zh": "在，等一下。爸爸！",
"en": "Yes, one moment. Dad!",
"w": [
[
"Sí, una momento. ¡Papá!",
"momento 是阳性：un。"
],
[
"Sí, un monumento. ¡Papá!",
"monumento 是纪念碑！"
]
]
},
{
"es": "Es un paquete para él.",
"zh": "有他的包裹。",
"en": "It's a parcel for him."
},
{
"es": "¡Es muy grande!",
"zh": "好大啊！",
"en": "It's very big!",
"w": [
[
"¡Es mucho grande!",
"形容词前用 muy。"
],
[
"¡Es muy grandes!",
"一个包裹：grande。"
]
]
},
{
"es": "Sí. ¡Adiós!",
"zh": "是啊。再见！",
"en": "Yes. Goodbye!"
},
{
"es": "Adiós, gracias.",
"zh": "再见，谢谢。",
"en": "Goodbye, thank you.",
"w": [
[
"Adiós, perdón.",
"收到东西说 gracias。"
],
[
"Hola, gracias.",
"告别说 adiós。"
]
]
}
],
"e": [
[
"Un momento, por favor.",
"请等一下。",
"One moment, please."
],
[
"No está.",
"他（她）不在。",
"He (she) isn't here."
],
[
"Es para mi padre.",
"是给我爸爸的。",
"It's for my father."
],
[
"¡Es muy grande!",
"好大！",
"It's very big!"
]
],
"q": [
[
"¿Dónde trabaja tu padre o tu madre?",
"你爸爸或妈妈在哪儿工作？",
"Where does your father or mother work?"
],
[
"¿Qué regalo quieres?",
"你想要什么礼物？",
"What present do you want?"
]
],
"note": "陌生人敲门时要叫大人来。para 是“给”：para mi padre。"
},
{
"id": "metrozaa",
"b": "metro",
"es": "En el metro de Madrid",
"zh": "坐地铁",
"ic": "1F687",
"who": "El empleado",
"goal": "问站名和方向",
"lv": "A1",
"t": [
{
"es": "Hola. ¿Adónde vas?",
"zh": "你好，你去哪儿？",
"en": "Hello. Where are you going?"
},
{
"es": "Voy a Sol.",
"zh": "我去太阳门。",
"en": "I'm going to Sol.",
"w": [
[
"Voy en Sol.",
"“去”用 a。"
],
[
"Va a Sol.",
"“我去”是 voy。"
]
]
},
{
"es": "Es la línea uno.",
"zh": "是一号线。",
"en": "It's line one."
},
{
"es": "¿Es la línea azul?",
"zh": "是蓝色那条吗？",
"en": "Is it the blue line?",
"w": [
[
"¿Es el línea azul?",
"línea 是阴性：la。"
],
[
"¿Es la línea azules?",
"一条：azul。"
]
]
},
{
"es": "Sí, la azul.",
"zh": "对，蓝色的。",
"en": "Yes, the blue one."
},
{
"es": "¿Cuántas paradas son?",
"zh": "一共几站？",
"en": "How many stops is it?",
"w": [
[
"¿Cuántos paradas son?",
"paradas 是阴性：cuántas。"
],
[
"¿Cuánto paradas es?",
"复数：cuántas… son。"
]
]
},
{
"es": "Son tres paradas.",
"zh": "三站。",
"en": "It's three stops."
},
{
"es": "Muchas gracias. Adiós.",
"zh": "非常感谢。再见。",
"en": "Thank you very much. Goodbye.",
"w": [
[
"Muchos gracias. Adiós.",
"gracias 用 muchas。"
],
[
"Muchas gracias. A dos.",
"再见是 adiós。"
]
]
}
],
"e": [
[
"Voy a…",
"我去……",
"I'm going to…"
],
[
"¿Cuántas paradas son?",
"几站？",
"How many stops is it?"
],
[
"La línea uno.",
"一号线。",
"Line one."
],
[
"¿Dónde está el metro?",
"地铁在哪儿？",
"Where's the metro?"
]
],
"q": [
[
"¿Vas en metro o en autobús?",
"你坐地铁还是公交车？",
"Do you go by metro or by bus?"
],
[
"¿Adónde vas los sábados?",
"你星期六去哪儿？",
"Where do you go on Saturdays?"
]
],
"note": "去某地用 a：voy a Sol。在某地用 en：estoy en Sol。"
},
{
"id": "trenzaa",
"b": "tren",
"es": "La estación",
"zh": "买火车票",
"ic": "1F686",
"who": "El empleado",
"goal": "买火车票",
"lv": "A1",
"t": [
{
"es": "Hola. ¿Adónde vas?",
"zh": "你好，去哪儿？",
"en": "Hello. Where are you going?"
},
{
"es": "A Toledo. Dos billetes.",
"zh": "去托莱多，两张票。",
"en": "To Toledo. Two tickets.",
"w": [
[
"En Toledo. Dos billetes.",
"去哪儿用 a。"
],
[
"A Toledo. Dos billete.",
"两张：billetes。"
]
]
},
{
"es": "¿Para hoy?",
"zh": "今天的吗？",
"en": "For today?"
},
{
"es": "Sí, para hoy.",
"zh": "对，今天的。",
"en": "Yes, for today.",
"w": [
[
"Sí, para ayer.",
"昨天的票买不到了！"
],
[
"Sí, por hoy es.",
"说 para hoy。"
]
]
},
{
"es": "El tren sale a las once.",
"zh": "火车十一点开。",
"en": "The train leaves at eleven."
},
{
"es": "¿Qué hora es ahora?",
"zh": "现在几点？",
"en": "What time is it now?",
"w": [
[
"¿Qué hora está ahora?",
"问时间用 es。"
],
[
"¿Cuánto hora es ahora?",
"固定说法：¿qué hora es?"
]
]
},
{
"es": "Son las diez y media.",
"zh": "十点半。",
"en": "It's half past ten."
},
{
"es": "Perfecto. ¡Gracias!",
"zh": "太好了，谢谢！",
"en": "Perfect. Thank you!",
"w": [
[
"Perfecta. ¡Gracias!",
"固定说 perfecto。"
],
[
"Perfecto. ¡Por favor!",
"道谢说 gracias。"
]
]
}
],
"e": [
[
"Dos billetes, por favor.",
"两张票，谢谢。",
"Two tickets, please."
],
[
"¿Qué hora es?",
"几点了？",
"What time is it?"
],
[
"Son las diez.",
"十点。",
"It's ten o'clock."
],
[
"El tren sale a las once.",
"火车十一点开。",
"The train leaves at eleven."
]
],
"q": [
[
"¿Qué hora es ahora?",
"现在几点？",
"What time is it now?"
],
[
"¿Te gusta el tren? ¿Por qué?",
"你喜欢火车吗？为什么？",
"Do you like trains? Why?"
]
],
"note": "问时间：¿Qué hora es? 答：Son las dos. 只有一点钟说 Es la una."
},
{
"id": "callezaa",
"b": "calle",
"es": "Preguntar el camino",
"zh": "问路",
"ic": "1F5FA",
"who": "Un señor",
"goal": "问路最基本的话",
"lv": "A1",
"t": [
{
"es": "Hola. ¿Te ayudo?",
"zh": "你好，要帮忙吗？",
"en": "Hello. Can I help you?"
},
{
"es": "Sí. ¿Dónde está el parque?",
"zh": "要。公园在哪儿？",
"en": "Yes. Where is the park?",
"w": [
[
"Sí. ¿Dónde es el parque?",
"位置用 está。"
],
[
"Sí. ¿Cuándo está el parque?",
"“哪儿”是 dónde。"
]
]
},
{
"es": "Allí, a la izquierda.",
"zh": "那边，左边。",
"en": "Over there, on the left."
},
{
"es": "¿Está cerca?",
"zh": "近吗？",
"en": "Is it near?",
"w": [
[
"¿Es cerca?",
"远近用 estar。"
],
[
"¿Está cerco?",
"“近”是 cerca，不变。"
]
]
},
{
"es": "Sí, muy cerca.",
"zh": "对，很近。",
"en": "Yes, very near."
},
{
"es": "¡Ah, sí! ¡Lo veo!",
"zh": "啊，对！我看到了！",
"en": "Oh yes! I see it!",
"w": [
[
"¡Ah, sí! ¡Lo ve!",
"“我看到”是 veo。"
],
[
"¡Ah, sí! ¡La veo!",
"parque 是阳性：lo。"
]
]
},
{
"es": "Muy bien. Adiós.",
"zh": "很好。再见。",
"en": "Very good. Goodbye."
},
{
"es": "Muchas gracias, señor.",
"zh": "非常感谢，先生。",
"en": "Thank you very much, sir.",
"w": [
[
"Muchas gracias, señora.",
"先生是 señor。"
],
[
"Muchas gracias, señal.",
"señal 是标志。"
]
]
}
],
"e": [
[
"¿Dónde está el parque?",
"公园在哪儿？",
"Where is the park?"
],
[
"A la izquierda.",
"在左边。",
"On the left."
],
[
"Está cerca.",
"很近。",
"It's near."
],
[
"Está lejos.",
"很远。",
"It's far."
]
],
"q": [
[
"¿Qué hay cerca de tu casa?",
"你家附近有什么？",
"What is there near your home?"
],
[
"¿Tu colegio está lejos o cerca?",
"你的学校远还是近？",
"Is your school far or near?"
]
],
"note": "derecha 右，izquierda 左，cerca 近，lejos 远。"
},
{
"id": "taxizaa",
"b": "taxi",
"es": "En el taxi",
"zh": "坐出租车",
"ic": "1F695",
"who": "El taxista",
"goal": "说地址",
"lv": "A1",
"t": [
{
"es": "Hola. ¿Adónde?",
"zh": "你好，去哪儿？",
"en": "Hello. Where to?"
},
{
"es": "Al hotel Goya, por favor.",
"zh": "去戈雅酒店，谢谢。",
"en": "To the Goya Hotel, please.",
"w": [
[
"A el hotel Goya, por favor.",
"a + el = al。"
],
[
"Al hospital Goya hotel, por favor.",
"hospital 是医院。"
]
]
},
{
"es": "¿Eres de aquí?",
"zh": "你是本地人吗？",
"en": "Are you from here?"
},
{
"es": "No, soy de otro país.",
"zh": "不，我是外国人。",
"en": "No, I'm from another country.",
"w": [
[
"No, soy de otra país.",
"país 是阳性：otro。"
],
[
"No, estoy de otro país.",
"来自哪里用 ser。"
]
]
},
{
"es": "¿Te gusta Madrid?",
"zh": "你喜欢马德里吗？",
"en": "Do you like Madrid?"
},
{
"es": "Sí, es muy bonita.",
"zh": "喜欢，很漂亮。",
"en": "Yes, it's very pretty.",
"w": [
[
"Sí, está muy bonita.",
"城市的特点用 es。"
],
[
"Sí, es mucho bonita.",
"形容词前用 muy。"
]
]
},
{
"es": "Aquí es. Nueve euros.",
"zh": "到了。九欧元。",
"en": "Here we are. Nine euros."
},
{
"es": "Tome, diez euros.",
"zh": "给您，十欧元。",
"en": "Here, ten euros.",
"w": [
[
"Tome, diez euro.",
"十欧：euros。"
],
[
"Come, diez euros.",
"come 是“吃”，“给您”是 tome。"
]
]
}
],
"e": [
[
"Al hotel, por favor.",
"去酒店，谢谢。",
"To the hotel, please."
],
[
"Es muy bonita.",
"很漂亮。",
"It's very pretty."
],
[
"¿Cuánto es?",
"多少钱？",
"How much is it?"
],
[
"Aquí, por favor.",
"就在这儿，谢谢。",
"Here, please."
]
],
"q": [
[
"¿Te gusta tu ciudad? ¿Por qué?",
"你喜欢你的城市吗？为什么？",
"Do you like your city? Why?"
],
[
"¿Cómo es tu ciudad?",
"你的城市是什么样的？",
"What's your city like?"
]
],
"note": "a + el 一定要合成 al，de + el 要合成 del。"
},
{
"id": "avionzaa",
"b": "avion",
"es": "En el aeropuerto",
"zh": "在机场",
"ic": "2708",
"who": "El empleado",
"goal": "说行李",
"lv": "A1",
"t": [
{
"es": "Hola. ¿Cuántas maletas?",
"zh": "你好，几件行李？",
"en": "Hello. How many suitcases?"
},
{
"es": "Dos maletas y una mochila.",
"zh": "两个箱子和一个背包。",
"en": "Two suitcases and a backpack.",
"w": [
[
"Dos maleta y una mochila.",
"两个：maletas。"
],
[
"Dos maletas y un mochila.",
"mochila 是阴性：una。"
]
]
},
{
"es": "¿Es tu primer viaje en avión?",
"zh": "这是你第一次坐飞机吗？",
"en": "Is this your first plane trip?"
},
{
"es": "No, es el tercero.",
"zh": "不，第三次。",
"en": "No, it's my third.",
"w": [
[
"No, es el tres.",
"说第几次用 tercero。"
],
[
"No, es la tercera avión.",
"avión 和 viaje 都是阳性。"
]
]
},
{
"es": "Tu asiento es el doce A.",
"zh": "你的座位是十二 A。",
"en": "Your seat is twelve A."
},
{
"es": "¿Está en la ventana?",
"zh": "是靠窗的吗？",
"en": "Is it by the window?",
"w": [
[
"¿Es en la ventana?",
"位置用 está。"
],
[
"¿Está en el ventana?",
"ventana 是阴性：la。"
]
]
},
{
"es": "Sí. ¡Buen viaje!",
"zh": "对。旅途愉快！",
"en": "Yes. Have a good trip!"
},
{
"es": "¡Gracias! ¡Adiós!",
"zh": "谢谢！再见！",
"en": "Thank you! Goodbye!",
"w": [
[
"¡Gracias! ¡Buen provecho!",
"这是吃饭时说的。"
],
[
"¡Gracias! ¡Hola!",
"告别说 adiós。"
]
]
}
],
"e": [
[
"¡Buen viaje!",
"旅途愉快！",
"Have a good trip!"
],
[
"Una maleta grande.",
"一个大箱子。",
"A big suitcase."
],
[
"Mi asiento es…",
"我的座位是……",
"My seat is…"
],
[
"En la ventana.",
"靠窗。",
"By the window."
]
],
"q": [
[
"¿Te gustan los aviones?",
"你喜欢飞机吗？",
"Do you like planes?"
],
[
"¿Qué hay en tu maleta?",
"你的箱子里有什么？",
"What's in your suitcase?"
]
],
"note": "第一 primero，第二 segundo，第三 tercero。放在阳性名词前要说 primer, tercer。"
},
{
"id": "hotelzaa",
"b": "hotel",
"es": "En el hotel",
"zh": "住酒店",
"ic": "1F3E8",
"who": "El recepcionista",
"goal": "说名字和房间",
"lv": "A1",
"t": [
{
"es": "Buenas tardes. ¿Tu nombre?",
"zh": "下午好。你的名字？",
"en": "Good afternoon. Your name?"
},
{
"es": "Me llamo Alex López.",
"zh": "我叫 Alex López。",
"en": "My name is Alex López.",
"w": [
[
"Me llamas Alex López.",
"“我叫”是 me llamo。"
],
[
"Mi nombre López llamo.",
"说 me llamo…"
]
]
},
{
"es": "Habitación veinte.",
"zh": "二十号房。",
"en": "Room twenty."
},
{
"es": "¿Hay piscina?",
"zh": "有游泳池吗？",
"en": "Is there a pool?",
"w": [
[
"¿Está piscina?",
"问“有没有”用 hay。"
],
[
"¿Hay pistola?",
"pistola 是手枪！游泳池是 piscina。"
]
]
},
{
"es": "Sí, está abajo.",
"zh": "有，在楼下。",
"en": "Yes, it's downstairs."
},
{
"es": "¡Genial! ¿A qué hora abre?",
"zh": "太棒了！几点开？",
"en": "Great! What time does it open?",
"w": [
[
"¡Genial! ¿A qué hora abro?",
"游泳池“它开”：abre。"
],
[
"¡Genial! ¿A qué hora habla?",
"habla 是“说话”，“开”是 abre。"
]
]
},
{
"es": "A las diez.",
"zh": "十点。",
"en": "At ten."
},
{
"es": "Muchas gracias.",
"zh": "非常感谢。",
"en": "Thank you very much.",
"w": [
[
"Mucha gracias.",
"复数：muchas。"
],
[
"Muchas grasas.",
"grasas 是“油脂”！"
]
]
}
],
"e": [
[
"¿Hay piscina?",
"有游泳池吗？",
"Is there a pool?"
],
[
"¿A qué hora abre?",
"几点开？",
"What time does it open?"
],
[
"Está abajo.",
"在楼下。",
"It's downstairs."
],
[
"Está arriba.",
"在楼上。",
"It's upstairs."
]
],
"q": [
[
"¿Qué te gusta de los hoteles?",
"你喜欢酒店的什么？",
"What do you like about hotels?"
],
[
"¿A qué hora abre tu colegio?",
"你的学校几点开门？",
"What time does your school open?"
]
],
"note": "abre 开，cierra 关，arriba 上面，abajo 下面。"
},
{
"id": "autobuszaa",
"b": "autobus",
"es": "En la parada",
"zh": "等公交车",
"ic": "1F68F",
"who": "Un señor",
"goal": "等车时聊天",
"lv": "A1",
"t": [
{
"es": "Hola. ¿Qué autobús es?",
"zh": "你好，这是几路车？",
"en": "Hello. Which bus is this?"
},
{
"es": "Es el quince.",
"zh": "是十五路。",
"en": "It's the fifteen.",
"w": [
[
"Es la quince.",
"autobús 是阳性：el。"
],
[
"Es el cinco diez.",
"十五是 quince。"
]
]
},
{
"es": "Gracias. ¿Vas al colegio?",
"zh": "谢谢。你去学校吗？",
"en": "Thank you. Are you going to school?"
},
{
"es": "Sí, voy al colegio.",
"zh": "对，我去学校。",
"en": "Yes, I'm going to school.",
"w": [
[
"Sí, vas al colegio.",
"“我去”是 voy。"
],
[
"Sí, voy a la colegio.",
"colegio 是阳性：al。"
]
]
},
{
"es": "¿Es grande tu colegio?",
"zh": "你的学校大吗？",
"en": "Is your school big?"
},
{
"es": "No, es pequeño.",
"zh": "不大，很小。",
"en": "No, it's small.",
"w": [
[
"No, es pequeña.",
"colegio 是阳性：pequeño。"
],
[
"No, está pequeño.",
"特点用 es。"
]
]
},
{
"es": "¡Mira, el autobús!",
"zh": "看，车来了！",
"en": "Look, the bus!"
},
{
"es": "¡Vamos!",
"zh": "走吧！",
"en": "Let's go!",
"w": [
[
"¡Vamos ayer!",
"现在就走：¡vamos!"
],
[
"¡Vemos!",
"vemos 是“我们看”，“走吧”是 vamos。"
]
]
}
],
"e": [
[
"¿Qué autobús es?",
"几路车？",
"Which bus is it?"
],
[
"Es el quince.",
"十五路。",
"It's the fifteen."
],
[
"¡Vamos!",
"走吧！",
"Let's go!"
],
[
"Voy al colegio.",
"我去学校。",
"I'm going to school."
]
],
"q": [
[
"¿Cómo es tu colegio?",
"你的学校什么样？",
"What's your school like?"
],
[
"Cuenta del diez al veinte.",
"从十数到二十。",
"Count from ten to twenty."
]
],
"note": "十一到十五：once, doce, trece, catorce, quince。"
},
{
"id": "perdidozaa",
"b": "perdido",
"es": "Objetos perdidos",
"zh": "东西丢了",
"ic": "1F392",
"who": "El conserje",
"goal": "说丢了什么",
"lv": "A1",
"t": [
{
"es": "Hola. ¿Qué buscas?",
"zh": "你好，你找什么？",
"en": "Hello. What are you looking for?"
},
{
"es": "Busco mi mochila.",
"zh": "我找我的书包。",
"en": "I'm looking for my backpack.",
"w": [
[
"Busca mi mochila.",
"“我找”是 busco。"
],
[
"Busco a mi mochila.",
"东西前面不用 a。"
]
]
},
{
"es": "¿De qué color es?",
"zh": "什么颜色？",
"en": "What colour is it?"
},
{
"es": "Es negra y roja.",
"zh": "黑色和红色的。",
"en": "It's black and red.",
"w": [
[
"Es negro y rojo.",
"mochila 是阴性：negra y roja。"
],
[
"Es negra y roto.",
"roto 是“坏的”，红色是 roja。"
]
]
},
{
"es": "¿Es esta?",
"zh": "是这个吗？",
"en": "Is it this one?"
},
{
"es": "No, es más grande.",
"zh": "不是，更大一点。",
"en": "No, it's bigger.",
"w": [
[
"No, es más grandes.",
"一个：grande。"
],
[
"No, es muy más grande.",
"“更大”是 más grande。"
]
]
},
{
"es": "¿Y esta?",
"zh": "那这个呢？",
"en": "And this one?"
},
{
"es": "¡Sí! ¡Es mi mochila!",
"zh": "对！是我的书包！",
"en": "Yes! It's my backpack!",
"w": [
[
"¡Sí! ¡Es tu mochila!",
"“我的”是 mi。"
],
[
"¡Sí! ¡Está mi mochila!",
"说是什么用 es。"
]
]
}
],
"e": [
[
"Busco mi mochila.",
"我找我的书包。",
"I'm looking for my backpack."
],
[
"Es negra.",
"是黑色的。",
"It's black."
],
[
"Es más grande.",
"更大。",
"It's bigger."
],
[
"¿Es esta?",
"是这个吗？",
"Is it this one?"
]
],
"q": [
[
"¿De qué color es tu mochila?",
"你的书包是什么颜色？",
"What colour is your backpack?"
],
[
"¿Qué buscas siempre en casa?",
"你在家总是找什么？",
"What are you always looking for at home?"
]
],
"note": "más grande 更大，más pequeño 更小，más bonito 更漂亮。"
},
{
"id": "devolverzaa",
"b": "devolver",
"es": "Devolver una compra",
"zh": "退换东西",
"ic": "1F45F",
"who": "El dependiente",
"goal": "说大小不合适",
"lv": "A1",
"t": [
{
"es": "Hola. ¿Qué pasa?",
"zh": "你好，怎么了？",
"en": "Hello. What's the matter?"
},
{
"es": "Es pequeño. Quiero otro.",
"zh": "太小了，我想换一个。",
"en": "It's small. I want another one.",
"w": [
[
"Es pequeño. Quiero otra.",
"保持一致：otro。"
],
[
"Es pequeño. Quiere otro.",
"“我想要”是 quiero。"
]
]
},
{
"es": "¿Más grande?",
"zh": "更大的？",
"en": "Bigger?"
},
{
"es": "Sí, más grande, por favor.",
"zh": "对，大一点的，谢谢。",
"en": "Yes, bigger, please.",
"w": [
[
"Sí, mas grande, por favor.",
"“更”要有重音：más。"
],
[
"Sí, muy más, por favor.",
"说 más grande。"
]
]
},
{
"es": "Este es grande.",
"zh": "这个是大的。",
"en": "This one is big."
},
{
"es": "¡Este está bien!",
"zh": "这个正好！",
"en": "This one is fine!",
"w": [
[
"¡Este está bueno!",
"说合适用 bien。"
],
[
"¡Esta está bien!",
"保持一致：este。"
]
]
},
{
"es": "Perfecto.",
"zh": "太好了。",
"en": "Perfect."
},
{
"es": "Gracias. Buenas tardes.",
"zh": "谢谢。下午好（再见）。",
"en": "Thank you. Good afternoon.",
"w": [
[
"Gracias. Buenos tardes.",
"tardes 是阴性：buenas。"
],
[
"Gracias. Buenas tarde.",
"固定说复数：buenas tardes。"
]
]
}
],
"e": [
[
"Es pequeño.",
"太小了。",
"It's small."
],
[
"Más grande, por favor.",
"大一点的，谢谢。",
"Bigger, please."
],
[
"Quiero otro.",
"我想要另一个。",
"I want another one."
],
[
"Está bien.",
"可以、正好。",
"It's fine."
]
],
"q": [
[
"¿Qué ropa llevas hoy?",
"你今天穿什么？",
"What are you wearing today?"
],
[
"¿De qué color son tus zapatos?",
"你的鞋是什么颜色？",
"What colour are your shoes?"
]
],
"note": "otro / otra 是“另一个”，前面不加 un：quiero otro。"
},
{
"id": "medicozaa",
"b": "medico",
"es": "En el médico",
"zh": "告诉医生哪里疼",
"ic": "1FA79",
"who": "El médico",
"goal": "告诉医生哪里疼",
"lv": "A1",
"t": [
{
"es": "Hola. ¿Qué te duele?",
"zh": "你好，哪里疼？",
"en": "Hello. What hurts?"
},
{
"es": "Me duele la pierna.",
"zh": "我腿疼。",
"en": "My leg hurts.",
"w": [
[
"Me duele el pierna.",
"pierna 是阴性：la。"
],
[
"Yo duele la pierna.",
"“我疼”是 me duele。"
]
]
},
{
"es": "¿Esta o esta?",
"zh": "这条还是这条？",
"en": "This one or this one?"
},
{
"es": "Esta, la derecha.",
"zh": "这条，右腿。",
"en": "This one, the right one.",
"w": [
[
"Este, el derecho.",
"pierna 是阴性：esta, la derecha。"
],
[
"Esta, la dirección.",
"dirección 是地址，右边是 derecha。"
]
]
},
{
"es": "¿Te duele mucho?",
"zh": "很疼吗？",
"en": "Does it hurt a lot?"
},
{
"es": "No, un poco.",
"zh": "不，一点点。",
"en": "No, a little.",
"w": [
[
"No, una poca.",
"固定说 un poco。"
],
[
"No, un loco.",
"loco 是“疯子”，一点点是 un poco！"
]
]
},
{
"es": "Bien. Hoy no corres, ¿vale?",
"zh": "好。今天不跑步，好吗？",
"en": "Good. No running today, OK?"
},
{
"es": "Vale. Gracias, doctor.",
"zh": "好的。谢谢医生。",
"en": "OK. Thank you, doctor.",
"w": [
[
"Vale. Gracias, director.",
"director 是校长。"
],
[
"Vale. Gracias, dolor.",
"dolor 是“疼痛”。"
]
]
}
],
"e": [
[
"Me duele la pierna.",
"我腿疼。",
"My leg hurts."
],
[
"Un poco.",
"一点点。",
"A little."
],
[
"Mucho.",
"很（疼）。",
"A lot."
],
[
"Me duele aquí.",
"我这儿疼。",
"It hurts here."
]
],
"q": [
[
"¿Te duele algo hoy?",
"你今天哪里疼吗？",
"Does anything hurt today?"
],
[
"¿Te gusta ir al médico?",
"你喜欢看医生吗？",
"Do you like going to the doctor?"
]
],
"note": "身体：cabeza 头，mano 手，pie 脚，pierna 腿，barriga 肚子。真的不舒服要告诉大人。"
},
{
"id": "libroszaa",
"b": "libros",
"es": "En la biblioteca",
"zh": "借一本书",
"ic": "1F409",
"who": "El bibliotecario",
"goal": "借书",
"lv": "A1",
"t": [
{
"es": "Hola. ¿Te gusta leer?",
"zh": "你好，你喜欢看书吗？",
"en": "Hello. Do you like reading?"
},
{
"es": "Sí, me gustan los libros de animales.",
"zh": "喜欢，我喜欢讲动物的书。",
"en": "Yes, I like books about animals.",
"w": [
[
"Sí, me gusta los libros de animales.",
"libros 是复数：gustan。"
],
[
"Sí, me gustan los libras de animales.",
"书是 libros。"
]
]
},
{
"es": "Tenemos este, de dragones.",
"zh": "我们有这本，讲龙的。",
"en": "We have this one, about dragons."
},
{
"es": "¡Qué bonito! ¿Es largo?",
"zh": "好漂亮！很长吗？",
"en": "It's nice! Is it long?",
"w": [
[
"¡Qué bonito! ¿Está largo?",
"书的特点用 es。"
],
[
"¡Qué bonito! ¿Es lago?",
"lago 是湖，“长”是 largo。"
]
]
},
{
"es": "No, tiene treinta páginas.",
"zh": "不长，三十页。",
"en": "No, it has thirty pages."
},
{
"es": "Me gusta. Lo quiero.",
"zh": "我喜欢。我要这本。",
"en": "I like it. I want it.",
"w": [
[
"Me gusta. La quiero.",
"libro 是阳性：lo。"
],
[
"Me gusta. Lo quiere.",
"“我想要”是 quiero。"
]
]
},
{
"es": "Son dos semanas.",
"zh": "可以借两个星期。",
"en": "It's for two weeks."
},
{
"es": "Vale, hasta luego.",
"zh": "好的，再见。",
"en": "OK, see you later.",
"w": [
[
"Vale, hasta lugar.",
"lugar 是“地方”，再见是 hasta luego。"
],
[
"Vale, hola luego.",
"告别说 hasta luego。"
]
]
}
],
"e": [
[
"Me gusta leer.",
"我喜欢看书。",
"I like reading."
],
[
"Un libro de animales.",
"一本讲动物的书。",
"A book about animals."
],
[
"¿Es largo?",
"很长吗？",
"Is it long?"
],
[
"Lo quiero.",
"我要这个。",
"I want it."
]
],
"q": [
[
"¿Qué libro lees ahora?",
"你现在看什么书？",
"What book are you reading now?"
],
[
"¿Te gustan los libros de animales?",
"你喜欢讲动物的书吗？",
"Do you like books about animals?"
]
],
"note": "libro 书，librería 书店，biblioteca 图书馆。"
},
{
"id": "mascotazaa",
"b": "mascota",
"es": "Pedir un favor",
"zh": "请邻居帮忙",
"ic": "1F422",
"who": "Un vecino",
"goal": "说动物有什么",
"lv": "A1",
"t": [
{
"es": "¡Hola! ¿Qué animal es?",
"zh": "你好！这是什么动物？",
"en": "Hello! What animal is it?"
},
{
"es": "Es una tortuga.",
"zh": "是一只乌龟。",
"en": "It's a turtle.",
"w": [
[
"Es un tortuga.",
"tortuga 是阴性：una。"
],
[
"Es una tortilla.",
"tortilla 是蛋饼，乌龟是 tortuga！"
]
]
},
{
"es": "¿Cómo se llama?",
"zh": "它叫什么？",
"en": "What's its name?"
},
{
"es": "Se llama Verdi.",
"zh": "叫 Verdi。",
"en": "Its name is Verdi.",
"w": [
[
"Me llamo Verdi.",
"说它的名字用 se llama。"
],
[
"Se llaman Verdi.",
"一只：se llama。"
]
]
},
{
"es": "¿Qué come?",
"zh": "它吃什么？",
"en": "What does it eat?"
},
{
"es": "Come lechuga y fruta.",
"zh": "吃生菜和水果。",
"en": "It eats lettuce and fruit.",
"w": [
[
"Como lechuga y fruta.",
"como 是“我吃”。"
],
[
"Come leche y fruta.",
"leche 是牛奶，生菜是 lechuga。"
]
]
},
{
"es": "¡Es muy lenta!",
"zh": "它好慢！",
"en": "It's very slow!"
},
{
"es": "Sí, pero es muy guapa.",
"zh": "对，但它很漂亮。",
"en": "Yes, but it's very pretty.",
"w": [
[
"Sí, pero es muy guapo.",
"tortuga 是阴性：guapa。"
],
[
"Sí, perro es muy guapa.",
"“但是”是 pero。"
]
]
}
],
"e": [
[
"Es una tortuga.",
"这是一只乌龟。",
"It's a turtle."
],
[
"Come lechuga.",
"它吃生菜。",
"It eats lettuce."
],
[
"Es muy lenta.",
"它很慢。",
"It's very slow."
],
[
"¿Qué come?",
"它吃什么？",
"What does it eat?"
]
],
"q": [
[
"¿Qué come tu animal favorito?",
"你最喜欢的动物吃什么？",
"What does your favourite animal eat?"
],
[
"Describe un gato.",
"描述一只猫。",
"Describe a cat."
]
],
"note": "我吃 como，你吃 comes，它吃 come，它们吃 comen。"
},
{
"id": "ropazaa",
"b": "ropa",
"es": "Comprar ropa",
"zh": "买衣服试尺码",
"ic": "1F455",
"who": "El dependiente",
"goal": "说颜色和衣服",
"lv": "A1",
"t": [
{
"es": "Hola. ¿Qué quieres?",
"zh": "你好，想要什么？",
"en": "Hello. What would you like?"
},
{
"es": "Una camiseta azul.",
"zh": "一件蓝色 T 恤。",
"en": "A blue T-shirt.",
"w": [
[
"Un camiseta azul.",
"camiseta 是阴性：una。"
],
[
"Una camiseta azula.",
"azul 不变。"
]
]
},
{
"es": "¿Te gusta esta?",
"zh": "喜欢这件吗？",
"en": "Do you like this one?"
},
{
"es": "Sí, es muy bonita.",
"zh": "喜欢，很漂亮。",
"en": "Yes, it's very nice.",
"w": [
[
"Sí, es muy bonito.",
"camiseta 是阴性：bonita。"
],
[
"Sí, es muy bonitas.",
"一件：bonita。"
]
]
},
{
"es": "¿Quieres también unos pantalones?",
"zh": "也要一条裤子吗？",
"en": "Do you want some trousers too?"
},
{
"es": "No, gracias. ¿Cuánto cuesta?",
"zh": "不用，谢谢。多少钱？",
"en": "No, thank you. How much is it?",
"w": [
[
"No, gracias. ¿Cuántos cuesta?",
"问价钱用 cuánto。"
],
[
"No, gracias. ¿Cuánto cuento?",
"cuento 是故事，“值多少”是 cuesta。"
]
]
},
{
"es": "Cuesta diez euros.",
"zh": "十欧元。",
"en": "It's ten euros."
},
{
"es": "Muy bien. Aquí tiene.",
"zh": "好的。给您。",
"en": "Very good. Here you are.",
"w": [
[
"Muy bien. Aquí tienes usted.",
"对 usted 说 tiene。"
],
[
"Muy buena. Aquí tiene.",
"“好的”说 muy bien。"
]
]
}
],
"e": [
[
"Una camiseta azul.",
"一件蓝色 T 恤。",
"A blue T-shirt."
],
[
"¿Cuánto cuesta?",
"多少钱？",
"How much is it?"
],
[
"Es muy bonita.",
"很漂亮。",
"It's very nice."
],
[
"Unos pantalones negros.",
"一条黑裤子。",
"Some black trousers."
]
],
"q": [
[
"¿Cuál es tu ropa favorita?",
"你最喜欢哪件衣服？",
"What are your favourite clothes?"
],
[
"¿Qué ropa llevas en invierno?",
"冬天你穿什么？",
"What do you wear in winter?"
]
],
"note": "camiseta T恤，pantalones 裤子，zapatos 鞋，gorra 帽子，abrigo 大衣。"
},
{
"id": "farmaciazaa",
"b": "farmacia",
"es": "En la farmacia",
"zh": "去药店",
"ic": "1F48A",
"who": "El farmacéutico",
"goal": "买简单的东西",
"lv": "A1",
"t": [
{
"es": "Hola. ¿Qué necesitas?",
"zh": "你好，需要什么？",
"en": "Hello. What do you need?"
},
{
"es": "Tiritas, por favor.",
"zh": "创可贴，谢谢。",
"en": "Plasters, please.",
"w": [
[
"Tijeras, por favor.",
"tijeras 是剪刀，创可贴是 tiritas。"
],
[
"Tirita, por favores.",
"固定说 por favor。"
]
]
},
{
"es": "¿Para ti?",
"zh": "是给你用的吗？",
"en": "For you?"
},
{
"es": "Sí, para mi dedo.",
"zh": "对，给我的手指。",
"en": "Yes, for my finger.",
"w": [
[
"Sí, para mí dedo.",
"“我的”是 mi，没有重音。"
],
[
"Sí, para mi dado.",
"dado 是骰子，手指是 dedo。"
]
]
},
{
"es": "¿Estás con tus padres?",
"zh": "你和爸妈在一起吗？",
"en": "Are you with your parents?"
},
{
"es": "Sí, mi madre está allí.",
"zh": "对，妈妈在那儿。",
"en": "Yes, my mother is over there.",
"w": [
[
"Sí, mi madre es allí.",
"位置用 está。"
],
[
"Sí, mi madre están allí.",
"一个人：está。"
]
]
},
{
"es": "Muy bien. Dos euros.",
"zh": "很好。两欧元。",
"en": "Very good. Two euros."
},
{
"es": "Gracias. Adiós.",
"zh": "谢谢。再见。",
"en": "Thank you. Goodbye.",
"w": [
[
"Gracias. Hola.",
"告别说 adiós。"
],
[
"Gracia. Adiós.",
"谢谢是 gracias。"
]
]
}
],
"e": [
[
"Necesito tiritas.",
"我需要创可贴。",
"I need plasters."
],
[
"Me duele el dedo.",
"我手指疼。",
"My finger hurts."
],
[
"Estoy con mi madre.",
"我和妈妈在一起。",
"I'm with my mother."
],
[
"¿Dónde está la farmacia?",
"药店在哪儿？",
"Where's the pharmacy?"
]
],
"q": [
[
"¿Hay una farmacia en tu calle?",
"你们街上有药店吗？",
"Is there a pharmacy on your street?"
],
[
"¿Cuántos dedos tienes?",
"你有几根手指？",
"How many fingers do you have?"
]
],
"note": "买药一定要和大人一起去。necesito 是“我需要”。"
},
{
"id": "correoszaa",
"b": "correos",
"es": "En Correos",
"zh": "寄信",
"ic": "2709",
"who": "El empleado",
"goal": "寄卡片",
"lv": "A1",
"t": [
{
"es": "Hola. ¿Es una carta?",
"zh": "你好，是信吗？",
"en": "Hello. Is it a letter?"
},
{
"es": "Sí, para mi amiga.",
"zh": "对，给我的朋友。",
"en": "Yes, for my friend.",
"w": [
[
"Sí, para me amiga.",
"“我的”是 mi。"
],
[
"Sí, por mi amiga.",
"“给”用 para。"
]
]
},
{
"es": "¿Dónde vive?",
"zh": "她住在哪儿？",
"en": "Where does she live?"
},
{
"es": "Vive en Madrid.",
"zh": "她住在马德里。",
"en": "She lives in Madrid.",
"w": [
[
"Vivo en Madrid.",
"vivo 是“我住”。"
],
[
"Vive a Madrid.",
"“住在”用 en。"
]
]
},
{
"es": "¿Cómo se llama la calle?",
"zh": "街道叫什么？",
"en": "What's the street called?"
},
{
"es": "Calle Luna, número tres.",
"zh": "月亮街三号。",
"en": "Number three, Luna Street.",
"w": [
[
"Calla Luna, número tres.",
"calla 是“闭嘴”，街是 calle！"
],
[
"Calle Luna, tres número.",
"顺序是 número tres。"
]
]
},
{
"es": "Un euro.",
"zh": "一欧元。",
"en": "One euro."
},
{
"es": "Tome. Muchas gracias.",
"zh": "给您。非常感谢。",
"en": "Here you are. Thank you very much.",
"w": [
[
"Tome. Mucho gracias.",
"muchas gracias。"
],
[
"Tomo. Muchas gracias.",
"“给您”是 tome。"
]
]
}
],
"e": [
[
"Vive en Madrid.",
"他（她）住在马德里。",
"He (she) lives in Madrid."
],
[
"Es para mi amiga.",
"是给我朋友的。",
"It's for my friend."
],
[
"Una carta.",
"一封信。",
"A letter."
],
[
"Vivo en la calle…",
"我住在……街。",
"I live on … Street."
]
],
"q": [
[
"¿Dónde vives?",
"你住在哪儿？",
"Where do you live?"
],
[
"¿Dónde vive tu mejor amigo?",
"你最好的朋友住在哪儿？",
"Where does your best friend live?"
]
],
"note": "我住 vivo，你住 vives，他/她住 vive。"
},
{
"id": "cumplezaa",
"b": "cumple",
"es": "El cumpleaños",
"zh": "过生日",
"ic": "1F382",
"who": "Pablo",
"goal": "祝生日快乐",
"lv": "A1",
"t": [
{
"es": "¡Hoy es mi cumpleaños!",
"zh": "今天是我的生日！",
"en": "Today is my birthday!"
},
{
"es": "¡Feliz cumpleaños!",
"zh": "生日快乐！",
"en": "Happy birthday!",
"w": [
[
"¡Feliz cumpleaño!",
"固定说 cumpleaños。"
],
[
"¡Feliz Navidad!",
"这是圣诞快乐。"
]
]
},
{
"es": "Gracias. Tengo once años.",
"zh": "谢谢。我十一岁了。",
"en": "Thank you. I'm eleven."
},
{
"es": "Este regalo es para ti.",
"zh": "这个礼物送给你。",
"en": "This present is for you.",
"w": [
[
"Este regalo es para tú.",
"para 后面用 ti。"
],
[
"Esta regalo es para ti.",
"regalo 是阳性：este。"
]
]
},
{
"es": "¡Un balón! ¡Gracias!",
"zh": "一个球！谢谢！",
"en": "A ball! Thank you!"
},
{
"es": "¿Dónde está la tarta?",
"zh": "蛋糕在哪儿？",
"en": "Where's the cake?",
"w": [
[
"¿Dónde está la tarde?",
"tarde 是下午，蛋糕是 tarta。"
],
[
"¿Dónde es la tarta?",
"位置用 está。"
]
]
},
{
"es": "¡Aquí! Es de chocolate.",
"zh": "在这儿！是巧克力的。",
"en": "Here! It's chocolate."
},
{
"es": "¡Mmm! ¡Qué rica!",
"zh": "嗯！真好吃！",
"en": "Mmm! Yummy!",
"w": [
[
"¡Mmm! ¡Qué rico!",
"tarta 是阴性：rica。"
],
[
"¡Mmm! ¡Qué ricas!",
"一个：rica。"
]
]
}
],
"e": [
[
"¡Feliz cumpleaños!",
"生日快乐！",
"Happy birthday!"
],
[
"Es para ti.",
"送给你的。",
"It's for you."
],
[
"Mi cumpleaños es en mayo.",
"我的生日在五月。",
"My birthday is in May."
],
[
"¡Qué rica!",
"真好吃！",
"Yummy!"
]
],
"q": [
[
"¿Cuándo es tu cumpleaños?",
"你的生日是什么时候？",
"When is your birthday?"
],
[
"¿Qué regalo quieres para tu cumpleaños?",
"生日你想要什么礼物？",
"What present do you want for your birthday?"
]
],
"note": "月份：enero, febrero, marzo, abril, mayo, junio, julio, agosto, septiembre, octubre, noviembre, diciembre。"
},
{
"id": "uvaszaa",
"b": "uvas",
"es": "Las doce uvas",
"zh": "跨年吃葡萄",
"ic": "1F347",
"who": "El tío",
"goal": "数到十二",
"lv": "A1",
"t": [
{
"es": "¿Tienes las uvas?",
"zh": "你有葡萄吗？",
"en": "Do you have the grapes?"
},
{
"es": "Sí, tengo doce.",
"zh": "有，十二颗。",
"en": "Yes, I have twelve.",
"w": [
[
"Sí, tengo dos.",
"要十二颗：doce。"
],
[
"Sí, soy doce.",
"“我有”是 tengo。"
]
]
},
{
"es": "¡Vamos a contar!",
"zh": "我们来数！",
"en": "Let's count!"
},
{
"es": "Uno, dos, tres, cuatro…",
"zh": "一、二、三、四……",
"en": "One, two, three, four…",
"w": [
[
"Uno, dos, cuatro, tres…",
"顺序是 tres, cuatro。"
],
[
"Uno, doce, tres, cuatro…",
"二是 dos。"
]
]
},
{
"es": "¡Más rápido!",
"zh": "再快点！",
"en": "Faster!"
},
{
"es": "¡Once y doce!",
"zh": "十一、十二！",
"en": "Eleven and twelve!",
"w": [
[
"¡Doce y once!",
"先十一，再十二。"
],
[
"¡Onza y doce!",
"十一是 once。"
]
]
},
{
"es": "¡Feliz Año Nuevo!",
"zh": "新年快乐！",
"en": "Happy New Year!"
},
{
"es": "¡Feliz año, tío!",
"zh": "新年快乐，叔叔！",
"en": "Happy New Year, Uncle!",
"w": [
[
"¡Feliz años, tío!",
"一年：año。"
],
[
"¡Feliz año, tía!",
"叔叔是 tío。"
]
]
}
],
"e": [
[
"¡Feliz Año Nuevo!",
"新年快乐！",
"Happy New Year!"
],
[
"Tengo doce uvas.",
"我有十二颗葡萄。",
"I have twelve grapes."
],
[
"¡Más rápido!",
"再快点！",
"Faster!"
],
[
"¡Vamos a contar!",
"我们来数！",
"Let's count!"
]
],
"q": [
[
"Cuenta del uno al doce.",
"从一数到十二。",
"Count from one to twelve."
],
[
"¿Qué comes en Año Nuevo?",
"新年你吃什么？",
"What do you eat at New Year?"
]
],
"note": "新年夜，西班牙人跟着钟声吃十二颗葡萄。要慢慢嚼，别噎着。"
},
{
"id": "reyeszaa",
"b": "reyes",
"es": "Los Reyes Magos",
"zh": "三王节",
"ic": "1F451",
"who": "Pablo",
"goal": "说想要的礼物",
"lv": "A1",
"t": [
{
"es": "¿Qué quieres para Reyes?",
"zh": "三王节你想要什么？",
"en": "What do you want for Three Kings' Day?"
},
{
"es": "Quiero un libro y una pelota.",
"zh": "我想要一本书和一个球。",
"en": "I want a book and a ball.",
"w": [
[
"Quiero una libro y una pelota.",
"libro 是阳性：un。"
],
[
"Quiero un libro y un pelo.",
"pelo 是头发，球是 pelota。"
]
]
},
{
"es": "Los Reyes son tres.",
"zh": "三王有三位。",
"en": "There are three Kings."
},
{
"es": "¿Cómo se llaman?",
"zh": "他们叫什么名字？",
"en": "What are their names?",
"w": [
[
"¿Cómo se llama?",
"三个人：se llaman。"
],
[
"¿Cómo os llamáis?",
"说“他们”用 se llaman。"
]
]
},
{
"es": "Melchor, Gaspar y Baltasar.",
"zh": "梅尔乔、加斯帕和巴尔塔萨。",
"en": "Melchior, Caspar and Balthazar."
},
{
"es": "¿Tienen caballos?",
"zh": "他们有马吗？",
"en": "Do they have horses?",
"w": [
[
"¿Tiene caballos?",
"“他们有”是 tienen。"
],
[
"¿Tienen cabellos?",
"cabellos 是头发，马是 caballos。"
]
]
},
{
"es": "No, tienen camellos.",
"zh": "不，他们有骆驼。",
"en": "No, they have camels."
},
{
"es": "¡Qué divertido!",
"zh": "真有意思！",
"en": "What fun!",
"w": [
[
"¡Qué divertidos!",
"说这件事：divertido。"
],
[
"¡Qué dormido!",
"dormido 是“睡着的”。"
]
]
}
],
"e": [
[
"Quiero un libro.",
"我想要一本书。",
"I want a book."
],
[
"¿Cómo se llaman?",
"他们叫什么？",
"What are their names?"
],
[
"Son tres.",
"有三位。",
"There are three."
],
[
"Tienen camellos.",
"他们有骆驼。",
"They have camels."
]
],
"q": [
[
"¿Qué regalos te gustan?",
"你喜欢什么礼物？",
"What presents do you like?"
],
[
"¿Qué fiesta te gusta más?",
"你最喜欢哪个节日？",
"Which holiday do you like most?"
]
],
"note": "一月六日是三王节，西班牙的孩子这天早上收到礼物。"
},
{
"id": "carnavalzaa",
"b": "carnaval",
"es": "El disfraz de carnaval",
"zh": "准备化装服",
"ic": "1F3AD",
"who": "Pablo",
"goal": "说扮成什么",
"lv": "A1",
"t": [
{
"es": "¿Qué eres tú?",
"zh": "你扮的是什么？",
"en": "What are you?"
},
{
"es": "Soy un gato negro.",
"zh": "我是一只黑猫。",
"en": "I'm a black cat.",
"w": [
[
"Estoy un gato negro.",
"说是什么用 soy。"
],
[
"Soy un gato negra.",
"gato 是阳性：negro。"
]
]
},
{
"es": "¡Qué orejas tan grandes!",
"zh": "好大的耳朵！",
"en": "What big ears!"
},
{
"es": "Sí, y tengo una cola larga.",
"zh": "对，我还有一条长尾巴。",
"en": "Yes, and I have a long tail.",
"w": [
[
"Sí, y tengo una cola largo.",
"cola 是阴性：larga。"
],
[
"Sí, y tengo un cola larga.",
"cola 是阴性：una。"
]
]
},
{
"es": "Yo soy un pirata.",
"zh": "我是海盗。",
"en": "I'm a pirate."
},
{
"es": "¡Me gusta tu sombrero!",
"zh": "我喜欢你的帽子！",
"en": "I like your hat!",
"w": [
[
"¡Me gusta tú sombrero!",
"“你的”是 tu，没有重音。"
],
[
"¡Me gustan tu sombrero!",
"一顶帽子：gusta。"
]
]
},
{
"es": "¿Bailamos?",
"zh": "我们跳舞吧？",
"en": "Shall we dance?"
},
{
"es": "¡Sí, vamos!",
"zh": "好，走！",
"en": "Yes, let's go!",
"w": [
[
"¡Sí, vengo ayer!",
"说“走吧”：vamos。"
],
[
"¡Sí, vas!",
"“我们走”是 vamos。"
]
]
}
],
"e": [
[
"Soy un gato.",
"我是一只猫。",
"I'm a cat."
],
[
"Soy un pirata.",
"我是海盗。",
"I'm a pirate."
],
[
"¿Bailamos?",
"我们跳舞吧？",
"Shall we dance?"
],
[
"Me gusta tu sombrero.",
"我喜欢你的帽子。",
"I like your hat."
]
],
"q": [
[
"¿Qué quieres ser en carnaval?",
"狂欢节你想扮成什么？",
"What do you want to be at carnival?"
],
[
"¿Te gusta bailar?",
"你喜欢跳舞吗？",
"Do you like dancing?"
]
],
"note": "狂欢节 carnaval 在二月或三月，大家穿上有趣的衣服。"
},
{
"id": "verbenazaa",
"b": "verbena",
"es": "Las fiestas del barrio",
"zh": "街区节日",
"ic": "1F3A1",
"who": "Pablo",
"goal": "在集市上玩",
"lv": "A1",
"t": [
{
"es": "¡Cuánta gente!",
"zh": "好多人啊！",
"en": "So many people!"
},
{
"es": "Sí, y hay música.",
"zh": "对，还有音乐。",
"en": "Yes, and there's music.",
"w": [
[
"Sí, y está música.",
"“有”用 hay。"
],
[
"Sí, y hay músico.",
"músico 是音乐家，音乐是 música。"
]
]
},
{
"es": "¿Quieres un algodón de azúcar?",
"zh": "想要棉花糖吗？",
"en": "Do you want candyfloss?"
},
{
"es": "¡Sí! Me gusta el rosa.",
"zh": "想！我喜欢粉色的。",
"en": "Yes! I like the pink one.",
"w": [
[
"¡Sí! Me gusta la rosa.",
"说颜色“粉色”：el rosa。"
],
[
"¡Sí! Me gusta el ruso.",
"ruso 是俄罗斯的。"
]
]
},
{
"es": "Son dos euros.",
"zh": "两欧元。",
"en": "It's two euros."
},
{
"es": "Mamá, ¿tienes dos euros?",
"zh": "妈妈，你有两欧元吗？",
"en": "Mum, do you have two euros?",
"w": [
[
"Mamá, ¿tengo dos euros?",
"问妈妈：tienes。"
],
[
"Mamá, ¿tienes dos euro?",
"两欧：euros。"
]
]
},
{
"es": "Toma. ¡Está muy dulce!",
"zh": "给你。很甜！",
"en": "Here. It's very sweet!"
},
{
"es": "¡Me encanta la fiesta!",
"zh": "我太喜欢这个节日了！",
"en": "I love the party!",
"w": [
[
"¡Me encanta el fiesta!",
"fiesta 是阴性：la。"
],
[
"¡Me encantan la fiesta!",
"一个：encanta。"
]
]
}
],
"e": [
[
"Hay mucha gente.",
"有很多人。",
"There are lots of people."
],
[
"Hay música.",
"有音乐。",
"There's music."
],
[
"¡Me encanta!",
"我太喜欢了！",
"I love it!"
],
[
"Está muy dulce.",
"很甜。",
"It's very sweet."
]
],
"q": [
[
"¿Qué música te gusta?",
"你喜欢什么音乐？",
"What music do you like?"
],
[
"¿Qué hay en una fiesta?",
"派对上有什么？",
"What is there at a party?"
]
],
"note": "gente（人们）在西班牙语里是单数：hay mucha gente。"
},
{
"id": "inocenteszaa",
"b": "inocentes",
"es": "Una broma",
"zh": "西班牙的愚人节",
"ic": "1F921",
"who": "Pablo",
"goal": "简单的玩笑",
"lv": "A1",
"t": [
{
"es": "¡Mira! ¡Un león!",
"zh": "看！一只狮子！",
"en": "Look! A lion!"
},
{
"es": "¿Dónde? ¡No lo veo!",
"zh": "哪儿？我没看到！",
"en": "Where? I can't see it!",
"w": [
[
"¿Cuándo? ¡No lo veo!",
"“哪儿”是 dónde。"
],
[
"¿Dónde? ¡No lo ve!",
"“我看到”是 veo。"
]
]
},
{
"es": "¡Es una broma!",
"zh": "开玩笑的！",
"en": "It's a joke!"
},
{
"es": "¡Ja, ja! ¡Muy bien!",
"zh": "哈哈！真行！",
"en": "Ha, ha! Good one!",
"w": [
[
"¡Ja, ja! ¡Muy bueno día!",
"说 ¡muy bien! 就好。"
],
[
"¡Ja, ja! ¡Muy buen!",
"说 muy bien。"
]
]
},
{
"es": "Ahora tú.",
"zh": "现在你来。",
"en": "Now you."
},
{
"es": "Tienes una araña en la cabeza.",
"zh": "你头上有一只蜘蛛。",
"en": "You have a spider on your head.",
"w": [
[
"Tienes un araña en la cabeza.",
"araña 是阴性：una。"
],
[
"Tienes una araña en la cerveza.",
"cerveza 是啤酒，头是 cabeza。"
]
]
},
{
"es": "¡Aaah! ¿Es verdad?",
"zh": "啊！真的吗？",
"en": "Aaah! Is it true?"
},
{
"es": "¡No! ¡Inocente!",
"zh": "假的！上当啦！",
"en": "No! Gotcha!",
"w": [
[
"¡No! ¡Importante!",
"上当啦是 inocente。"
],
[
"¡No! ¡Internet!",
"上当啦是 inocente。"
]
]
}
],
"e": [
[
"Es una broma.",
"开玩笑的。",
"It's a joke."
],
[
"¿Es verdad?",
"真的吗？",
"Is it true?"
],
[
"No es verdad.",
"不是真的。",
"It's not true."
],
[
"¡Mira!",
"看！",
"Look!"
]
],
"q": [
[
"¿Te gustan las bromas?",
"你喜欢开玩笑吗？",
"Do you like jokes?"
],
[
"¿Quién es muy divertido en tu clase?",
"你们班谁最好笑？",
"Who is very funny in your class?"
]
],
"note": "西班牙的愚人节是十二月二十八日，骗到人就喊 ¡Inocente!"
},
{
"id": "torneozaa",
"b": "torneo",
"es": "El torneo",
"zh": "参加比赛",
"ic": "1F3C6",
"who": "El entrenador",
"goal": "比赛加油",
"lv": "A1",
"t": [
{
"es": "¿Estás listo?",
"zh": "准备好了吗？",
"en": "Are you ready?"
},
{
"es": "Sí, estoy listo.",
"zh": "准备好了。",
"en": "Yes, I'm ready.",
"w": [
[
"Sí, soy listo.",
"soy listo 是“我很聪明”。"
],
[
"Sí, estás listo.",
"“我”是 estoy。"
]
]
},
{
"es": "¡Vamos, equipo!",
"zh": "加油，我们队！",
"en": "Come on, team!"
},
{
"es": "¡Vamos! ¡Somos los mejores!",
"zh": "加油！我们最棒！",
"en": "Come on! We're the best!",
"w": [
[
"¡Vamos! ¡Somos los mejor!",
"我们是复数：mejores。"
],
[
"¡Vamos! ¡Son los mejores!",
"“我们”是 somos。"
]
]
},
{
"es": "¡Tres a dos! ¡Hemos ganado!",
"zh": "三比二！我们赢了！",
"en": "Three two! We've won!"
},
{
"es": "¡Bien! ¡Estoy muy contento!",
"zh": "太好了！我很开心！",
"en": "Yes! I'm very happy!",
"w": [
[
"¡Bien! ¡Soy muy contento!",
"心情用 estoy。"
],
[
"¡Bien! ¡Estoy mucho contento!",
"形容词前用 muy。"
]
]
},
{
"es": "Y yo. Toma agua.",
"zh": "我也是。喝点水。",
"en": "Me too. Have some water."
},
{
"es": "Gracias. Tengo mucha sed.",
"zh": "谢谢。我好渴。",
"en": "Thank you. I'm very thirsty.",
"w": [
[
"Gracias. Tengo mucho sed.",
"sed 是阴性：mucha。"
],
[
"Gracias. Tengo mucha ser.",
"“渴”是 sed。"
]
]
}
],
"e": [
[
"¡Vamos!",
"加油！",
"Come on!"
],
[
"¡Somos los mejores!",
"我们最棒！",
"We're the best!"
],
[
"Estoy muy contento.",
"我很开心。",
"I'm very happy."
],
[
"Tengo mucha sed.",
"我好渴。",
"I'm very thirsty."
]
],
"q": [
[
"¿Qué deporte haces?",
"你做什么运动？",
"What sport do you do?"
],
[
"¿Cómo estás cuando ganas?",
"赢的时候你心情怎么样？",
"How do you feel when you win?"
]
],
"note": "男孩说 estoy listo, contento；女孩说 estoy lista, contenta。"
},
{
"id": "peluqueriazaa",
"b": "peluqueria",
"es": "En la peluquería",
"zh": "剪头发",
"ic": "1F487",
"who": "El peluquero",
"goal": "说头发",
"lv": "A1",
"t": [
{
"es": "Hola. Siéntate aquí.",
"zh": "你好，坐这儿。",
"en": "Hello. Sit here."
},
{
"es": "Gracias. Quiero el pelo corto.",
"zh": "谢谢。我想要短发。",
"en": "Thank you. I want short hair.",
"w": [
[
"Gracias. Quiero el pelo corta.",
"pelo 是阳性：corto。"
],
[
"Gracias. Quiero el perro corto.",
"perro 是狗，头发是 pelo！"
]
]
},
{
"es": "¿Muy corto?",
"zh": "很短吗？",
"en": "Very short?"
},
{
"es": "No, un poco.",
"zh": "不，短一点就行。",
"en": "No, a little.",
"w": [
[
"No, un pollo.",
"pollo 是鸡，“一点”是 poco。"
],
[
"No, una poco.",
"固定说 un poco。"
]
]
},
{
"es": "¿Así está bien?",
"zh": "这样可以吗？",
"en": "Is this OK?"
},
{
"es": "Sí, así está bien.",
"zh": "可以，这样很好。",
"en": "Yes, that's fine.",
"w": [
[
"Sí, así es buen.",
"说 está bien。"
],
[
"Sí, así estás bien.",
"说头发：está bien。"
]
]
},
{
"es": "¡Qué guapo!",
"zh": "真帅！",
"en": "How handsome!"
},
{
"es": "¡Gracias! Me gusta.",
"zh": "谢谢！我喜欢。",
"en": "Thank you! I like it.",
"w": [
[
"¡Gracias! Me gustas.",
"这是“我喜欢你”！"
],
[
"¡Gracias! Mi gusta.",
"“我喜欢”是 me gusta。"
]
]
}
],
"e": [
[
"El pelo corto.",
"短发。",
"Short hair."
],
[
"El pelo largo.",
"长发。",
"Long hair."
],
[
"Así está bien.",
"这样就好。",
"That's fine."
],
[
"Un poco más.",
"再多一点。",
"A little more."
]
],
"q": [
[
"¿Cómo es tu pelo?",
"你的头发什么样？",
"What's your hair like?"
],
[
"¿De qué color son tus ojos?",
"你的眼睛是什么颜色？",
"What colour are your eyes?"
]
],
"note": "Me gusta 是“我喜欢（这个）”，Me gustas 是“我喜欢你”，别说错！"
},
{
"id": "grupozaa",
"b": "grupo",
"es": "El trabajo en grupo",
"zh": "小组作业",
"ic": "1F30B",
"who": "Pablo",
"goal": "分工做手工",
"lv": "A1",
"t": [
{
"es": "Vamos a hacer un dibujo.",
"zh": "我们来画画。",
"en": "Let's do a drawing."
},
{
"es": "¡Vale! ¿Qué dibujamos?",
"zh": "好！画什么？",
"en": "OK! What shall we draw?",
"w": [
[
"¡Vale! ¿Qué dibujas nosotros?",
"“我们画”是 dibujamos。"
],
[
"¡Vale! ¿Quién dibujamos?",
"“什么”是 qué。"
]
]
},
{
"es": "Un volcán. ¿Tienes colores?",
"zh": "画火山。你有彩笔吗？",
"en": "A volcano. Do you have coloured pencils?"
},
{
"es": "Sí, tengo rojo y negro.",
"zh": "有，我有红色和黑色。",
"en": "Yes, I have red and black.",
"w": [
[
"Sí, soy rojo y negro.",
"“有”用 tengo。"
],
[
"Sí, tengo rojo e negro.",
"“和”是 y。"
]
]
},
{
"es": "Perfecto. Yo hago la montaña.",
"zh": "太好了。我画山。",
"en": "Perfect. I'll do the mountain."
},
{
"es": "Y yo hago el fuego.",
"zh": "我画火。",
"en": "And I'll do the fire.",
"w": [
[
"Y yo hace el fuego.",
"“我做”是 hago。"
],
[
"Y yo hago el juego.",
"juego 是游戏，火是 fuego。"
]
]
},
{
"es": "¡Qué bonito!",
"zh": "真漂亮！",
"en": "How nice!"
},
{
"es": "¡Somos un buen equipo!",
"zh": "我们是个好团队！",
"en": "We're a good team!",
"w": [
[
"¡Estamos un buen equipo!",
"“是”用 somos。"
],
[
"¡Somos un bueno equipo!",
"阳性名词前用 buen。"
]
]
}
],
"e": [
[
"¿Qué dibujamos?",
"画什么？",
"What shall we draw?"
],
[
"Yo hago esto.",
"我做这个。",
"I'll do this."
],
[
"¿Tienes colores?",
"你有彩笔吗？",
"Do you have coloured pencils?"
],
[
"Somos un equipo.",
"我们是一个团队。",
"We're a team."
]
],
"q": [
[
"¿Te gusta dibujar? ¿Qué dibujas?",
"你喜欢画画吗？画什么？",
"Do you like drawing? What do you draw?"
],
[
"¿Con quién trabajas en clase?",
"你在班上和谁一起做作业？",
"Who do you work with in class?"
]
],
"note": "我做 hago，你做 haces，他做 hace，我们做 hacemos。"
},
{
"id": "llamadazab",
"b": "llamada",
"es": "La videollamada",
"zh": "和老朋友视频",
"ic": "1F4BB",
"who": "Pablo",
"goal": "说近况、约见面",
"lv": "A2",
"t": [
{
"es": "¡Hola! ¿Qué tal estás? ¡Cuánto tiempo!",
"zh": "你好！你怎么样？好久不见！",
"en": "Hi! How are you? It's been ages!"
},
{
"es": "Muy bien. Ahora vivo en otra ciudad.",
"zh": "很好。我现在住在另一个城市。",
"en": "Very well. I live in another city now.",
"w": [
[
"Muy bien. Ahora vive en otra ciudad.",
"“我住”是 vivo。"
],
[
"Muy bien. Ahora vivo en otro ciudad.",
"ciudad 是阴性：otra。"
]
]
},
{
"es": "¿Y te gusta tu nuevo colegio?",
"zh": "你喜欢新学校吗？",
"en": "And do you like your new school?"
},
{
"es": "Sí, pero mis amigos de antes son más divertidos.",
"zh": "喜欢，不过以前的朋友更有趣。",
"en": "Yes, but my old friends are more fun.",
"w": [
[
"Sí, pero mis amigos de antes son muy más divertidos.",
"“更”只用 más。"
],
[
"Sí, pero mis amigos de antes son más divertido.",
"amigos 是复数：divertidos。"
]
]
},
{
"es": "¡Gracias! ¿Vas a venir en verano?",
"zh": "谢谢！你夏天要来吗？",
"en": "Thanks! Are you going to come in the summer?"
},
{
"es": "Sí, voy a ir en julio con mis padres.",
"zh": "要，我七月和爸妈一起去。",
"en": "Yes, I'm going to go in July with my parents.",
"w": [
[
"Sí, voy ir en julio con mis padres.",
"“打算做”是 voy a + 动词原形。"
],
[
"Sí, fui en julio con mis padres.",
"fui 是已经去过了。"
]
]
},
{
"es": "¡Qué bien! Te voy a enseñar mi perro.",
"zh": "太好了！我给你看我的狗。",
"en": "Great! I'm going to show you my dog."
},
{
"es": "¡Genial! Tengo muchas ganas de verte.",
"zh": "太棒了！我很想见你。",
"en": "Brilliant! I can't wait to see you.",
"w": [
[
"¡Genial! Tengo muchas ganas de verme.",
"想见“你”：verte。"
],
[
"¡Genial! Soy muchas ganas de verte.",
"固定说法：tener ganas de。"
]
]
}
],
"e": [
[
"Ahora vivo en…",
"我现在住在……",
"I live in … now."
],
[
"Voy a ir en julio.",
"我打算七月去。",
"I'm going to go in July."
],
[
"Tengo muchas ganas.",
"我很期待。",
"I can't wait."
],
[
"¡Cuánto tiempo!",
"好久不见！",
"It's been ages!"
]
],
"q": [
[
"¿Qué vas a hacer este verano?",
"今年夏天你打算做什么？",
"What are you going to do this summer?"
],
[
"¿Cómo es tu colegio? ¿Qué te gusta de él?",
"你的学校怎么样？你喜欢它的什么？",
"What's your school like? What do you like about it?"
]
],
"note": "“打算做某事”：voy a, vas a, va a, vamos a… + 动词原形。"
},
{
"id": "consejozab",
"b": "consejo",
"es": "Un amigo con un problema",
"zh": "给朋友出主意",
"ic": "1F91D",
"who": "Pablo",
"goal": "安慰朋友",
"lv": "A2",
"t": [
{
"es": "Estoy triste. He sacado un tres en Matemáticas.",
"zh": "我很难过。我数学只得了三分。",
"en": "I'm sad. I got a three in maths."
},
{
"es": "Vaya, qué pena. ¿Has estudiado mucho?",
"zh": "哎呀，真可惜。你有好好复习吗？",
"en": "Oh, what a shame. Did you study a lot?",
"w": [
[
"Vaya, qué pena. ¿Has estudiar mucho?",
"has 后面用过去分词：estudiado。"
],
[
"Vaya, qué pena. ¿He estudiado mucho?",
"问“你”用 has。"
]
]
},
{
"es": "No mucho. Estos ejercicios son muy difíciles.",
"zh": "不太多。这些题很难。",
"en": "Not much. These exercises are very hard."
},
{
"es": "Si quieres, te ayudo esta tarde.",
"zh": "你愿意的话，我今天下午帮你。",
"en": "If you want, I'll help you this afternoon.",
"w": [
[
"Si quieres, me ayudo esta tarde.",
"帮“你”：te ayudo。"
],
[
"Sí quieres, te ayudo esta tarde.",
"“如果”是 si，没有重音。"
]
]
},
{
"es": "¿De verdad? ¿No tienes fútbol?",
"zh": "真的吗？你不用踢球吗？",
"en": "Really? Don't you have football?"
},
{
"es": "Hoy no. Puedo ir a tu casa a las cinco.",
"zh": "今天不用。我可以五点去你家。",
"en": "Not today. I can go to your house at five.",
"w": [
[
"Hoy no. Puedo voy a tu casa a las cinco.",
"puedo 后面用动词原形：ir。"
],
[
"Hoy no. Puedo ir a tu casa en las cinco.",
"几点用 a las。"
]
]
},
{
"es": "¡Muchas gracias! Eres genial.",
"zh": "太谢谢了！你真棒。",
"en": "Thank you so much! You're great."
},
{
"es": "No es nada. Los amigos se ayudan.",
"zh": "没什么。朋友就该互相帮助。",
"en": "It's nothing. Friends help each other.",
"w": [
[
"No es nada. Los amigos se ayuda.",
"amigos 是复数：se ayudan。"
],
[
"No es nada. Los amigos me ayudan.",
"“互相”用 se。"
]
]
}
],
"e": [
[
"¡Qué pena!",
"真可惜！",
"What a shame!"
],
[
"Si quieres, te ayudo.",
"你愿意的话我帮你。",
"If you want, I'll help you."
],
[
"No es nada.",
"没什么。",
"It's nothing."
],
[
"¿De verdad?",
"真的吗？",
"Really?"
]
],
"q": [
[
"¿En qué asignatura necesitas ayuda?",
"你哪门课需要帮助？",
"Which subject do you need help with?"
],
[
"¿A quién has ayudado esta semana?",
"这个星期你帮助了谁？",
"Who have you helped this week?"
]
],
"note": "西班牙学校的分数从零到十，五分才及格。所以 un tres 是不及格。"
},
{
"id": "partidozab",
"b": "partido",
"es": "Hablar del partido",
"zh": "聊昨晚的球赛",
"ic": "1F3DF",
"who": "Pablo",
"goal": "说昨天的比赛",
"lv": "A2",
"t": [
{
"es": "¿Viste el partido ayer?",
"zh": "昨天的比赛你看了吗？",
"en": "Did you watch the match yesterday?"
},
{
"es": "Sí, lo vi con mi padre.",
"zh": "看了，我和爸爸一起看的。",
"en": "Yes, I watched it with my dad.",
"w": [
[
"Sí, la vi con mi padre.",
"partido 是阳性：lo。"
],
[
"Sí, lo veo con mi padre.",
"昨天的事：vi。"
]
]
},
{
"es": "¿Quién ganó? Yo me dormí.",
"zh": "谁赢了？我睡着了。",
"en": "Who won? I fell asleep."
},
{
"es": "Ganó el Madrid, dos a uno.",
"zh": "马德里队赢了，二比一。",
"en": "Madrid won, two one.",
"w": [
[
"Ganó el Madrid, dos y uno.",
"比分用 a：dos a uno。"
],
[
"Gana el Madrid ayer, dos a uno.",
"昨天：ganó。"
]
]
},
{
"es": "¿Fue un buen partido?",
"zh": "比赛好看吗？",
"en": "Was it a good match?"
},
{
"es": "Sí, muy emocionante. El segundo gol fue increíble.",
"zh": "好看，很刺激。第二个球太精彩了。",
"en": "Yes, very exciting. The second goal was amazing.",
"w": [
[
"Sí, muy emocionante. El segunda gol fue increíble.",
"gol 是阳性：segundo。"
],
[
"Sí, muy emocionante. El dos gol fue increíble.",
"“第二个”是 segundo。"
]
]
},
{
"es": "¡Qué rabia! ¿Cuándo juegan otra vez?",
"zh": "真气人！他们什么时候再比？",
"en": "How annoying! When do they play again?"
},
{
"es": "El domingo a las ocho. ¿Lo vemos juntos?",
"zh": "星期天八点。我们一起看吧？",
"en": "On Sunday at eight. Shall we watch it together?",
"w": [
[
"En domingo a las ocho. ¿Lo vemos juntos?",
"说星期几用 el。"
],
[
"El domingo a las ocho. ¿Lo vimos juntos?",
"还没看呢：vemos。"
]
]
}
],
"e": [
[
"¿Quién ganó?",
"谁赢了？",
"Who won?"
],
[
"Dos a uno.",
"二比一。",
"Two one."
],
[
"Fue increíble.",
"太精彩了。",
"It was amazing."
],
[
"¿Lo vemos juntos?",
"我们一起看吧？",
"Shall we watch it together?"
]
],
"q": [
[
"¿Qué viste ayer en la tele?",
"你昨天看了什么电视？",
"What did you watch on TV yesterday?"
],
[
"¿Prefieres ver o jugar? ¿Por qué?",
"你喜欢看还是玩？为什么？",
"Do you prefer watching or playing? Why?"
]
],
"note": "比分用 a：dos a uno。平局说 empate：Empataron a cero（零比零平）。"
},
{
"id": "juegozab",
"b": "juego",
"es": "Un juego de mesa",
"zh": "玩桌游",
"ic": "1F579",
"who": "Pablo",
"goal": "教别人规则",
"lv": "A2",
"t": [
{
"es": "¿Cómo se juega a esto?",
"zh": "这个怎么玩？",
"en": "How do you play this?"
},
{
"es": "Es fácil. Tiras el dado y mueves tu ficha.",
"zh": "很简单。掷骰子，然后走你的棋子。",
"en": "It's easy. You roll the dice and move your counter.",
"w": [
[
"Es fácil. Tiras el dedo y mueves tu ficha.",
"dedo 是手指，骰子是 dado！"
],
[
"Es fácil. Tiras el dado y mueves tu fecha.",
"fecha 是日期，棋子是 ficha。"
]
]
},
{
"es": "¿Y si saco un seis?",
"zh": "要是掷到六呢？",
"en": "And if I get a six?"
},
{
"es": "Si sacas un seis, tiras otra vez.",
"zh": "掷到六就再掷一次。",
"en": "If you get a six, you roll again.",
"w": [
[
"Si sacas un seis, tiras otra veces.",
"“再一次”是 otra vez。"
],
[
"Si sacarás un seis, tiras otra vez.",
"si 后面用现在时：sacas。"
]
]
},
{
"es": "¡Un seis! ¡Toma!",
"zh": "六！耶！",
"en": "A six! Yes!"
},
{
"es": "¡Qué suerte tienes! Yo siempre saco un uno.",
"zh": "你运气真好！我总是掷到一。",
"en": "You're so lucky! I always get a one.",
"w": [
[
"¡Qué suerte eres! Yo siempre saco un uno.",
"“运气好”用 tener。"
],
[
"¡Qué suerte tienes! Yo nunca saco un uno siempre.",
"nunca 和 siempre 不能一起用。"
]
]
},
{
"es": "He llegado a la meta. ¡He ganado!",
"zh": "我到终点了。我赢了！",
"en": "I've reached the finish. I've won!"
},
{
"es": "¡Oh, no! Quiero la revancha.",
"zh": "哦不！我要再比一次。",
"en": "Oh no! I want a rematch.",
"w": [
[
"¡Oh, no! Quiero la venganza.",
"venganza 是“报仇”，太严重了。"
],
[
"¡Oh, no! Quieres la revancha.",
"“我想要”是 quiero。"
]
]
}
],
"e": [
[
"Tiras el dado.",
"掷骰子。",
"You roll the dice."
],
[
"¡Qué suerte!",
"运气真好！",
"What luck!"
],
[
"Me toca.",
"轮到我了。",
"It's my turn."
],
[
"Quiero la revancha.",
"我要再比一次。",
"I want a rematch."
]
],
"q": [
[
"Explica un juego de mesa muy fácil.",
"讲讲一个很简单的桌游。",
"Explain a very easy board game."
],
[
"¿Con quién jugaste la última vez? ¿Quién ganó?",
"上次你和谁玩？谁赢了？",
"Who did you play with last time? Who won?"
]
],
"note": "掷到几点用 sacar：he sacado un seis。考试得几分也用 sacar：he sacado un diez。"
},
{
"id": "findezab",
"b": "finde",
"es": "El reencuentro",
"zh": "聊聊周末",
"ic": "1F6B2",
"who": "Pablo",
"goal": "说上个周末",
"lv": "A2",
"t": [
{
"es": "¿Qué hiciste el sábado?",
"zh": "你星期六做了什么？",
"en": "What did you do on Saturday?"
},
{
"es": "Fui a la playa con mis primos.",
"zh": "我和表兄弟姐妹去了海边。",
"en": "I went to the beach with my cousins.",
"w": [
[
"Voy a la playa con mis primos.",
"已经过去了：fui。"
],
[
"Fui a la playa con mi primos.",
"primos 是复数：mis。"
]
]
},
{
"es": "¡Qué suerte! ¿Hizo buen tiempo?",
"zh": "真幸运！天气好吗？",
"en": "Lucky you! Was the weather good?"
},
{
"es": "Sí, hizo mucho sol y nos bañamos.",
"zh": "好，太阳很大，我们下水游泳了。",
"en": "Yes, it was very sunny and we went swimming.",
"w": [
[
"Sí, fue mucho sol y nos bañamos.",
"天气用 hacer：hizo sol。"
],
[
"Sí, hizo muy sol y nos bañamos.",
"名词前用 mucho。"
]
]
},
{
"es": "¿Y qué comisteis?",
"zh": "你们吃了什么？",
"en": "And what did you eat?"
},
{
"es": "Comimos bocadillos y sandía.",
"zh": "我们吃了三明治和西瓜。",
"en": "We ate sandwiches and watermelon.",
"w": [
[
"Comieron bocadillos y sandía.",
"“我们吃了”是 comimos。"
],
[
"Comemos bocadillos y sandía ayer.",
"过去的事：comimos。"
]
]
},
{
"es": "Yo me quedé en casa. ¡Qué aburrido!",
"zh": "我待在家里。好无聊！",
"en": "I stayed at home. So boring!"
},
{
"es": "El próximo sábado puedes venir con nosotros.",
"zh": "下个星期六你可以和我们一起来。",
"en": "Next Saturday you can come with us.",
"w": [
[
"El próximo sábado puedes viniste con nosotros.",
"puedes 后面用原形：venir。"
],
[
"El próximo sábado puedes venir con nos.",
"“和我们”是 con nosotros。"
]
]
}
],
"e": [
[
"Fui a…",
"我去了……",
"I went to…"
],
[
"Hizo mucho sol.",
"太阳很大。",
"It was very sunny."
],
[
"Me quedé en casa.",
"我待在家里。",
"I stayed at home."
],
[
"Puedes venir con nosotros.",
"你可以和我们一起来。",
"You can come with us."
]
],
"q": [
[
"¿Qué hiciste el sábado pasado?",
"上个星期六你做了什么？",
"What did you do last Saturday?"
],
[
"¿Qué tiempo hizo ayer?",
"昨天天气怎么样？",
"What was the weather like yesterday?"
]
],
"note": "最常用的过去时：fui 我去了，hice 我做了，comí 我吃了，vi 我看了。"
},
{
"id": "enfadozab",
"b": "enfado",
"es": "El malentendido",
"zh": "误会与和好",
"ic": "1F494",
"who": "Pablo",
"goal": "解释并道歉",
"lv": "A2",
"t": [
{
"es": "¿Por qué no viniste ayer?",
"zh": "你昨天为什么没来？",
"en": "Why didn't you come yesterday?"
},
{
"es": "Lo siento. Tuve que ir al dentista.",
"zh": "对不起。我得去看牙医。",
"en": "I'm sorry. I had to go to the dentist.",
"w": [
[
"Lo siento. Tuve ir al dentista.",
"“必须”是 tener que：tuve que ir。"
],
[
"Lo siento. Tengo que ir al dentista ayer.",
"昨天：tuve que。"
]
]
},
{
"es": "Te esperé media hora.",
"zh": "我等了你半小时。",
"en": "I waited half an hour for you."
},
{
"es": "Es verdad. Olvidé llamarte. Perdona.",
"zh": "是我不对，忘了给你打电话。对不起。",
"en": "You're right. I forgot to call you. Sorry.",
"w": [
[
"Es verdad. Olvidé llamarme. Perdona.",
"给“你”打电话：llamarte。"
],
[
"Es verdad. Olvidé de llamarte. Perdona.",
"olvidar 直接接动词，不要 de。"
]
]
},
{
"es": "Bueno, no pasa nada. ¿Te duele la boca?",
"zh": "好吧，没关系。你嘴疼吗？",
"en": "Well, never mind. Does your mouth hurt?"
},
{
"es": "Un poco. No puedo comer chuches.",
"zh": "有一点。我不能吃糖。",
"en": "A bit. I can't eat sweets.",
"w": [
[
"Un poco. No puedo comer coches.",
"coches 是汽车，糖是 chuches！"
],
[
"Un poco. No puedo como chuches.",
"puedo 后面用原形：comer。"
]
]
},
{
"es": "¡Pobre! ¿Jugamos hoy?",
"zh": "真可怜！今天玩吗？",
"en": "Poor you! Shall we play today?"
},
{
"es": "Sí, y hoy no llego tarde.",
"zh": "玩，今天我不会迟到。",
"en": "Yes, and today I won't be late.",
"w": [
[
"Sí, y hoy no llego tardes.",
"“迟到”是 llegar tarde，不变。"
],
[
"Sí, y hoy no llevo tarde.",
"llevar 是“带”，“到”是 llegar。"
]
]
}
],
"e": [
[
"Tuve que…",
"我（当时）得……",
"I had to…"
],
[
"Olvidé llamarte.",
"我忘了给你打电话。",
"I forgot to call you."
],
[
"Perdona.",
"对不起。",
"Sorry."
],
[
"Llego tarde.",
"我迟到了。",
"I'm late."
]
],
"q": [
[
"¿Llegas tarde a veces? ¿Por qué?",
"你有时候迟到吗？为什么？",
"Are you sometimes late? Why?"
],
[
"¿Qué tuviste que hacer ayer?",
"昨天你必须做什么？",
"What did you have to do yesterday?"
]
],
"note": "tengo que 是“我得……”，过去说 tuve que：Tuve que ir al dentista。"
},
{
"id": "planeszab",
"b": "planes",
"es": "Cambio de planes",
"zh": "改约时间",
"ic": "1F4F1",
"who": "Pablo",
"goal": "改时间",
"lv": "A2",
"t": [
{
"es": "¿Quedamos mañana en el parque?",
"zh": "我们明天在公园见吗？",
"en": "Shall we meet at the park tomorrow?"
},
{
"es": "Mañana no puedo, tengo clase de piano.",
"zh": "明天不行，我有钢琴课。",
"en": "I can't tomorrow, I have a piano lesson.",
"w": [
[
"Mañana no puedo, soy clase de piano.",
"“有课”用 tengo。"
],
[
"Mañana no puedo, tengo clase en piano.",
"“钢琴课”是 clase de piano。"
]
]
},
{
"es": "¿A qué hora terminas?",
"zh": "你几点结束？",
"en": "What time do you finish?"
},
{
"es": "A las seis. Es un poco tarde.",
"zh": "六点。有点晚了。",
"en": "At six. It's a bit late.",
"w": [
[
"A las seis. Es una poco tarde.",
"固定说 un poco。"
],
[
"A las seis. Está un poco tarde.",
"说时间早晚用 es。"
]
]
},
{
"es": "¿Y el jueves?",
"zh": "那星期四呢？",
"en": "And Thursday?"
},
{
"es": "El jueves es mejor. No tengo nada.",
"zh": "星期四更好。我什么事也没有。",
"en": "Thursday is better. I've got nothing on.",
"w": [
[
"El jueves es más bueno. No tengo nada.",
"“更好”是 mejor。"
],
[
"El jueves es mejor. No tengo algo.",
"否定句用 nada。"
]
]
},
{
"es": "Vale, el jueves a las cinco y media.",
"zh": "好，星期四五点半。",
"en": "OK, Thursday at half past five."
},
{
"es": "Perfecto. Llevo yo la pelota.",
"zh": "太好了。我来带球。",
"en": "Perfect. I'll bring the ball.",
"w": [
[
"Perfecto. Llevo yo el pelota.",
"pelota 是阴性：la。"
],
[
"Perfecto. Lleva yo la pelota.",
"“我带”是 llevo。"
]
]
}
],
"e": [
[
"Mañana no puedo.",
"我明天不行。",
"I can't tomorrow."
],
[
"El jueves es mejor.",
"星期四更好。",
"Thursday is better."
],
[
"A las cinco y media.",
"五点半。",
"At half past five."
],
[
"Llevo yo la pelota.",
"我来带球。",
"I'll bring the ball."
]
],
"q": [
[
"¿Qué actividades tienes durante la semana?",
"这个星期你有哪些活动？",
"What activities do you have during the week?"
],
[
"Queda con un amigo: di el día, la hora y el lugar.",
"约一个朋友：说出日期、时间和地点。",
"Arrange to meet a friend: say the day, the time and the place."
]
],
"note": "“好”变“更好”：bueno → mejor。“坏”变“更坏”：malo → peor。"
},
{
"id": "palabrazab",
"b": "palabra",
"es": "No me sale la palabra",
"zh": "忘了词怎么说",
"ic": "1F4AD",
"who": "Pablo",
"goal": "描述不会说的东西",
"lv": "A2",
"t": [
{
"es": "¿Qué necesitas?",
"zh": "你需要什么？",
"en": "What do you need?"
},
{
"es": "Necesito una cosa para cortar papel.",
"zh": "我需要一个剪纸用的东西。",
"en": "I need a thing for cutting paper.",
"w": [
[
"Necesito una cosa por cortar papel.",
"用途用 para。"
],
[
"Necesito un cosa para cortar papel.",
"cosa 是阴性：una。"
]
]
},
{
"es": "¡Ah, unas tijeras!",
"zh": "哦，剪刀！",
"en": "Oh, scissors!"
},
{
"es": "¡Eso! No sabía la palabra.",
"zh": "对！我不知道这个词。",
"en": "That's it! I didn't know the word.",
"w": [
[
"¡Eso! No conocía a la palabra.",
"a 只用在人前面。"
],
[
"¡Eso! No sabe la palabra.",
"“我（刚才）不知道”是 no sabía。"
]
]
},
{
"es": "¿Y cómo es lo otro?",
"zh": "另一样是什么样的？",
"en": "And what's the other thing like?"
},
{
"es": "Es blanco, pequeño y borra el lápiz.",
"zh": "白色的，小小的，能擦掉铅笔字。",
"en": "It's white, small, and rubs out pencil.",
"w": [
[
"Es blanco, pequeño y barre el lápiz.",
"barrer 是扫地，“擦掉”是 borrar。"
],
[
"Es blanca, pequeño y borra el lápiz.",
"前后要一致：blanco, pequeño。"
]
]
},
{
"es": "Una goma. Hablas muy bien.",
"zh": "橡皮。你说得很好。",
"en": "A rubber. You speak very well."
},
{
"es": "Gracias. Estoy aprendiendo mucho.",
"zh": "谢谢。我正在学很多东西。",
"en": "Thank you. I'm learning a lot.",
"w": [
[
"Gracias. Estoy aprender mucho.",
"estoy + -ndo：aprendiendo。"
],
[
"Gracias. Soy aprendiendo mucho.",
"“正在”用 estoy。"
]
]
}
],
"e": [
[
"Es una cosa para…",
"是用来……的东西。",
"It's a thing for…"
],
[
"No sé la palabra.",
"我不知道这个词。",
"I don't know the word."
],
[
"Es pequeño y blanco.",
"又小又白。",
"It's small and white."
],
[
"¿Cómo se escribe?",
"怎么写？",
"How do you spell it?"
]
],
"q": [
[
"Describe tres cosas de tu mochila sin decir el nombre.",
"描述书包里的三样东西，不说名字。",
"Describe three things in your backpack without saying their names."
],
[
"¿Qué palabra nueva has aprendido hoy?",
"你今天学了哪个新词？",
"What new word have you learned today?"
]
],
"note": "不会说的时候，先说 una cosa para…（用来……的东西），再说颜色和大小。"
},
{
"id": "cinezab",
"b": "cine",
"es": "En la cola del cine",
"zh": "选电影",
"ic": "1F3A5",
"who": "Pablo",
"goal": "选电影",
"lv": "A2",
"t": [
{
"es": "¿Qué película quieres ver?",
"zh": "你想看哪部电影？",
"en": "Which film do you want to see?"
},
{
"es": "La de animales. Dicen que es muy buena.",
"zh": "动物那部。听说很好看。",
"en": "The animal one. They say it's very good.",
"w": [
[
"El de animales. Dicen que es muy bueno.",
"película 是阴性：la… buena。"
],
[
"La de animales. Dice que es muy buena.",
"“大家说”是 dicen。"
]
]
},
{
"es": "Empieza a las seis y dura dos horas.",
"zh": "六点开始，两个小时。",
"en": "It starts at six and lasts two hours."
},
{
"es": "Entonces terminamos a las ocho. ¡Perfecto!",
"zh": "那我们八点结束。正好！",
"en": "Then we finish at eight. Perfect!",
"w": [
[
"Entonces terminamos a la ocho. ¡Perfecto!",
"八点：a las ocho。"
],
[
"Entonces termina nosotros a las ocho. ¡Perfecto!",
"“我们”是 terminamos。"
]
]
},
{
"es": "¿Compramos palomitas?",
"zh": "买爆米花吗？",
"en": "Shall we buy popcorn?"
},
{
"es": "Sí, y yo quiero también un refresco.",
"zh": "买，我还想要一杯汽水。",
"en": "Yes, and I want a soft drink too.",
"w": [
[
"Sí, y yo quiero tampoco un refresco.",
"“也”是 también。"
],
[
"Sí, y yo quiero también una refresco.",
"refresco 是阳性：un。"
]
]
},
{
"es": "¡Chis! Ya empieza.",
"zh": "嘘，开始了。",
"en": "Shh, it's starting."
},
{
"es": "No veo nada. ¿Cambiamos de sitio?",
"zh": "我什么都看不到。换个位子好吗？",
"en": "I can't see anything. Shall we change seats?",
"w": [
[
"No veo algo. ¿Cambiamos de sitio?",
"否定句用 nada。"
],
[
"No veo nada. ¿Cambiamos en sitio?",
"“换位子”是 cambiar de sitio。"
]
]
}
],
"e": [
[
"¿Qué película quieres ver?",
"你想看哪部电影？",
"Which film do you want to see?"
],
[
"Empieza a las seis.",
"六点开始。",
"It starts at six."
],
[
"No veo nada.",
"我什么都看不到。",
"I can't see anything."
],
[
"Dura dos horas.",
"有两个小时。",
"It lasts two hours."
]
],
"q": [
[
"¿Cuál es la última película que has visto?",
"你最近看的一部电影是什么？",
"What's the last film you've seen?"
],
[
"¿Qué te gusta comer en el cine?",
"你在电影院喜欢吃什么？",
"What do you like to eat at the cinema?"
]
],
"note": "开始 empezar → empieza，结束 terminar → termina，持续 durar → dura。"
},
{
"id": "piscinazab",
"b": "piscina",
"es": "En la piscina",
"zh": "去游泳池",
"ic": "1F3CA",
"who": "Pablo",
"goal": "说规则",
"lv": "A2",
"t": [
{
"es": "¡Hola! ¿Entramos en el agua?",
"zh": "你好！我们下水吗？",
"en": "Hi! Shall we get in the water?"
},
{
"es": "Primero tenemos que ducharnos.",
"zh": "我们得先冲澡。",
"en": "First we have to shower.",
"w": [
[
"Primero tenemos ducharnos.",
"“必须”是 tener que。"
],
[
"Primero tenemos que ducharse.",
"“我们”自己冲澡：ducharnos。"
]
]
},
{
"es": "Es verdad. ¿Has traído el gorro?",
"zh": "对。你带泳帽了吗？",
"en": "That's right. Have you brought your cap?"
},
{
"es": "Sí, lo tengo en la bolsa.",
"zh": "带了，在袋子里。",
"en": "Yes, I've got it in my bag.",
"w": [
[
"Sí, la tengo en la bolsa.",
"gorro 是阳性：lo。"
],
[
"Sí, tengo lo en la bolsa.",
"代词放在动词前面。"
]
]
},
{
"es": "¡Vamos a correr hasta el agua!",
"zh": "我们跑到水边吧！",
"en": "Let's run to the water!"
},
{
"es": "No se puede correr. Está prohibido.",
"zh": "不能跑。这是禁止的。",
"en": "You can't run. It's not allowed.",
"w": [
[
"No se puede corre. Está prohibido.",
"puede 后面用原形：correr。"
],
[
"No se puede correr. Está permitido.",
"permitido 是“允许的”，意思反了。"
]
]
},
{
"es": "Tienes razón. ¿Nadamos diez minutos?",
"zh": "你说得对。我们游十分钟？",
"en": "You're right. Shall we swim for ten minutes?"
},
{
"es": "Vale. Yo nado más rápido que tú.",
"zh": "好。我游得比你快。",
"en": "OK. I swim faster than you.",
"w": [
[
"Vale. Yo nado más rápido de tú.",
"“比”用 que。"
],
[
"Vale. Yo nado más rápido que ti.",
"que 后面用 tú。"
]
]
}
],
"e": [
[
"Está prohibido.",
"禁止。",
"It's not allowed."
],
[
"No se puede correr.",
"不能跑。",
"You can't run."
],
[
"Más rápido que tú.",
"比你快。",
"Faster than you."
],
[
"Tenemos que…",
"我们得……",
"We have to…"
]
],
"q": [
[
"¿Qué está prohibido en tu colegio?",
"你们学校禁止什么？",
"What's not allowed at your school?"
],
[
"¿Qué haces mejor que tus amigos?",
"你什么比朋友做得好？",
"What do you do better than your friends?"
]
],
"note": "比较：más… que（比……更），menos… que（不如……），tan… como（和……一样）。"
},
{
"id": "museozab",
"b": "museo",
"es": "En el museo",
"zh": "参观博物馆",
"ic": "1F5BC",
"who": "El guía",
"goal": "问展品",
"lv": "A2",
"t": [
{
"es": "Este vestido es del siglo quince.",
"zh": "这条裙子是十五世纪的。",
"en": "This dress is from the fifteenth century."
},
{
"es": "¡Qué antiguo! ¿Quién lo llevó?",
"zh": "好古老！谁穿过它？",
"en": "It's so old! Who wore it?",
"w": [
[
"¡Qué antiguo! ¿Quién la llevó?",
"vestido 是阳性：lo。"
],
[
"¡Qué antiguo! ¿Quién lo lleva hace siglos?",
"过去的事：llevó。"
]
]
},
{
"es": "Una reina. Vivió en este palacio.",
"zh": "一位王后。她住在这座宫殿里。",
"en": "A queen. She lived in this palace."
},
{
"es": "¿Y era joven?",
"zh": "她年轻吗？",
"en": "And was she young?",
"w": [
[
"¿Y es joven?",
"说以前的人：era。"
],
[
"¿Y era jóvenes?",
"一个人：joven。"
]
]
},
{
"es": "Sí, se casó con quince años.",
"zh": "对，她十五岁就结婚了。",
"en": "Yes, she got married at fifteen."
},
{
"es": "¡Solo tenía cuatro años más que yo!",
"zh": "她只比我大四岁！",
"en": "She was only four years older than me!",
"w": [
[
"¡Solo era cuatro años más que yo!",
"年龄用 tener：tenía。"
],
[
"¡Solo tenía cuatro años más que mí!",
"que 后面用 yo。"
]
]
},
{
"es": "La siguiente sala es la de los caballeros.",
"zh": "下一个厅是骑士厅。",
"en": "The next room is the one with the knights."
},
{
"es": "¡Me encantan las espadas! ¿Vamos?",
"zh": "我最喜欢剑了！走吧？",
"en": "I love swords! Shall we go?",
"w": [
[
"¡Me encanta las espadas! ¿Vamos?",
"espadas 是复数：encantan。"
],
[
"¡Me encantan las espaldas! ¿Vamos?",
"espaldas 是后背，剑是 espadas！"
]
]
}
],
"e": [
[
"¿De qué siglo es?",
"是哪个世纪的？",
"What century is it from?"
],
[
"Es muy antiguo.",
"很古老。",
"It's very old."
],
[
"Vivió aquí.",
"他（她）住在这里。",
"He (she) lived here."
],
[
"¿Vamos a la siguiente sala?",
"去下一个厅吗？",
"Shall we go to the next room?"
]
],
"q": [
[
"¿Has ido a un museo este año? ¿Qué viste?",
"你今年去过博物馆吗？看到了什么？",
"Have you been to a museum this year? What did you see?"
],
[
"¿Qué museo te gusta más: de arte, de ciencia o de animales?",
"你最喜欢哪种博物馆：艺术、科学还是动物？",
"Which museum do you like most: art, science or animals?"
]
],
"note": "siglo 是“世纪”：el siglo quince 十五世纪。antiguo 是“古老的”，viejo 是“旧的、老的”。"
},
{
"id": "atraccioneszab",
"b": "atracciones",
"es": "El parque de atracciones",
"zh": "去游乐园玩",
"ic": "1F3A2",
"who": "Pablo",
"goal": "选项目、比较",
"lv": "A2",
"t": [
{
"es": "¿A dónde vamos primero?",
"zh": "我们先去哪儿？",
"en": "Where shall we go first?"
},
{
"es": "A los coches de choque. Son mis favoritos.",
"zh": "去玩碰碰车。我最喜欢了。",
"en": "To the dodgems. They're my favourite.",
"w": [
[
"A los coches de chocolate. Son mis favoritos.",
"碰碰车是 coches de choque！"
],
[
"A los coches de choque. Son mi favoritos.",
"复数：mis favoritos。"
]
]
},
{
"es": "Hay mucha cola. ¿Esperamos?",
"zh": "队很长。我们等吗？",
"en": "There's a long queue. Shall we wait?"
},
{
"es": "Sí, solo son quince minutos.",
"zh": "等，只要十五分钟。",
"en": "Yes, it's only fifteen minutes.",
"w": [
[
"Sí, solo es quince minutos.",
"十五分钟是复数：son。"
],
[
"Sí, sola son quince minutos.",
"“只”是 solo，不变。"
]
]
},
{
"es": "¿Te gustó la noria?",
"zh": "你喜欢摩天轮吗？",
"en": "Did you like the big wheel?"
},
{
"es": "Sí, pero la montaña rusa me gustó más.",
"zh": "喜欢，不过我更喜欢过山车。",
"en": "Yes, but I liked the roller coaster more.",
"w": [
[
"Sí, pero la montaña rusa me gusté más.",
"说过山车让我喜欢：gustó。"
],
[
"Sí, pero la montaña rusa me gustó muy.",
"“更”是 más。"
]
]
},
{
"es": "Uf, qué cansancio. ¿Nos sentamos?",
"zh": "唉，好累。坐一下？",
"en": "Phew, I'm tired. Shall we sit down?"
},
{
"es": "Vale. Voy a comprar agua para los dos.",
"zh": "好。我去给我们俩买水。",
"en": "OK. I'm going to buy water for both of us.",
"w": [
[
"Vale. Voy comprar agua para los dos.",
"“去做”是 voy a comprar。"
],
[
"Vale. Voy a compré agua para los dos.",
"voy a 后面用原形。"
]
]
}
],
"e": [
[
"Hay mucha cola.",
"队很长。",
"There's a long queue."
],
[
"Me gustó más.",
"我更喜欢（那个）。",
"I liked it more."
],
[
"Estoy cansado. Estoy cansada.",
"我累了。（男孩／女孩）",
"I'm tired."
],
[
"¿Esperamos?",
"我们等吗？",
"Shall we wait?"
]
],
"q": [
[
"¿Qué te gusta más: la noria o la montaña rusa?",
"你更喜欢摩天轮还是过山车？",
"Which do you like more: the big wheel or the roller coaster?"
],
[
"Cuenta un día divertido con tu familia.",
"讲讲和家人一起的开心一天。",
"Tell me about a fun day with your family."
]
],
"note": "过去说喜欢：me gustó（一个），me gustaron（多个）。"
},
{
"id": "acampadazab",
"b": "acampada",
"es": "De acampada",
"zh": "去露营",
"ic": "26FA",
"who": "Pablo",
"goal": "分配任务",
"lv": "A2",
"t": [
{
"es": "Ya hemos llegado. ¿Qué hacemos primero?",
"zh": "我们到了。先做什么？",
"en": "We're here. What shall we do first?"
},
{
"es": "Tú pones la tienda y yo busco agua.",
"zh": "你搭帐篷，我去找水。",
"en": "You put up the tent and I'll look for water.",
"w": [
[
"Tú pone la tienda y yo busco agua.",
"“你”是 pones。"
],
[
"Tú pones la tienda y yo busca agua.",
"“我”是 busco。"
]
]
},
{
"es": "¿Dónde has puesto la comida?",
"zh": "你把吃的放哪儿了？",
"en": "Where have you put the food?"
},
{
"es": "La he dejado dentro del coche.",
"zh": "我放在车里了。",
"en": "I left it in the car.",
"w": [
[
"Lo he dejado dentro del coche.",
"comida 是阴性：la。"
],
[
"La he dejar dentro del coche.",
"he 后面用过去分词：dejado。"
]
]
},
{
"es": "¿Has oído eso? ¡Hay un animal!",
"zh": "你听到了吗？有动物！",
"en": "Did you hear that? There's an animal!"
},
{
"es": "No te preocupes, es solo una rana.",
"zh": "别担心，只是一只青蛙。",
"en": "Don't worry, it's only a frog.",
"w": [
[
"No te preocupas, es solo una rana.",
"“别担心”是 no te preocupes。"
],
[
"No te preocupes, es solo un rana.",
"rana 是阴性：una。"
]
]
},
{
"es": "Mañana quiero ver salir el sol.",
"zh": "明天我想看日出。",
"en": "Tomorrow I want to see the sunrise."
},
{
"es": "Entonces tenemos que levantarnos a las seis.",
"zh": "那我们得六点起床。",
"en": "Then we have to get up at six.",
"w": [
[
"Entonces tenemos que levantarse a las seis.",
"“我们”起床：levantarnos。"
],
[
"Entonces tenemos levantarnos a las seis.",
"少了 que。"
]
]
}
],
"e": [
[
"Ya hemos llegado.",
"我们到了。",
"We're here."
],
[
"No te preocupes.",
"别担心。",
"Don't worry."
],
[
"Tenemos que levantarnos.",
"我们得起床。",
"We have to get up."
],
[
"Dentro del coche.",
"在车里。",
"In the car."
]
],
"q": [
[
"¿Has dormido alguna vez en una tienda?",
"你在帐篷里睡过吗？",
"Have you ever slept in a tent?"
],
[
"¿A qué hora te levantas los sábados?",
"星期六你几点起床？",
"What time do you get up on Saturdays?"
]
],
"note": "自己做的事带小代词：me levanto, te levantas, se levanta, nos levantamos。"
},
{
"id": "patineszab",
"b": "patines",
"es": "Aprender a patinar",
"zh": "学滑旱冰",
"ic": "1F6FC",
"who": "Pablo",
"goal": "说受伤和鼓励",
"lv": "A2",
"t": [
{
"es": "¡Cuidado! ¿Te has caído?",
"zh": "小心！你摔了？",
"en": "Careful! Did you fall?"
},
{
"es": "Sí, pero no me he hecho daño.",
"zh": "摔了，但没受伤。",
"en": "Yes, but I didn't hurt myself.",
"w": [
[
"Sí, pero no he me hecho daño.",
"me 放在 he 前面。"
],
[
"Sí, pero no me he hacido daño.",
"hacer 的分词是 hecho。"
]
]
},
{
"es": "Llevas casco, ¡muy bien!",
"zh": "你戴了头盔，很好！",
"en": "You're wearing a helmet, well done!"
},
{
"es": "Sí, mi madre siempre me lo dice.",
"zh": "对，妈妈总是提醒我。",
"en": "Yes, my mum always tells me to.",
"w": [
[
"Sí, mi madre siempre lo me dice.",
"顺序是 me lo。"
],
[
"Sí, mi madre nunca me lo dice.",
"nunca 是“从不”，意思反了。"
]
]
},
{
"es": "¿Quieres descansar un poco?",
"zh": "想休息一下吗？",
"en": "Do you want to rest a bit?"
},
{
"es": "No, quiero intentarlo otra vez.",
"zh": "不，我想再试一次。",
"en": "No, I want to try again.",
"w": [
[
"No, quiero intento otra vez.",
"quiero 后面用原形。"
],
[
"No, quiero intentarlo otro vez.",
"vez 是阴性：otra。"
]
]
},
{
"es": "¡Muy bien! ¡Ya lo haces mejor!",
"zh": "很好！你已经做得更好了！",
"en": "Very good! You're already doing better!"
},
{
"es": "Es que hoy tengo un buen profesor.",
"zh": "因为今天我有个好老师。",
"en": "It's because I have a good teacher today.",
"w": [
[
"Es que hoy tengo un bueno profesor.",
"阳性名词前用 buen。"
],
[
"Es que hoy soy un buen profesor.",
"“我有”是 tengo。"
]
]
}
],
"e": [
[
"Me he caído.",
"我摔倒了。",
"I fell over."
],
[
"No me he hecho daño.",
"我没受伤。",
"I didn't hurt myself."
],
[
"Quiero intentarlo otra vez.",
"我想再试一次。",
"I want to try again."
],
[
"Lo haces muy bien.",
"你做得很好。",
"You're doing very well."
]
],
"q": [
[
"¿Te has caído alguna vez de la bici?",
"你从自行车上摔下来过吗？",
"Have you ever fallen off your bike?"
],
[
"¿Quién te enseñó a nadar o a montar en bici?",
"谁教你游泳或骑车的？",
"Who taught you to swim or ride a bike?"
]
],
"note": "滑旱冰、骑车一定要戴头盔（casco）。hacerse daño 是“弄伤自己”。"
},
{
"id": "fotoszab",
"b": "fotos",
"es": "Las fotos del viaje",
"zh": "看旅行照片",
"ic": "1F4F7",
"who": "Pablo",
"goal": "描述照片",
"lv": "A2",
"t": [
{
"es": "¿Me enseñas las fotos del viaje?",
"zh": "给我看看旅行的照片好吗？",
"en": "Will you show me the photos of the trip?"
},
{
"es": "Claro. En esta estamos en la montaña.",
"zh": "当然。这张我们在山上。",
"en": "Of course. In this one we're in the mountains.",
"w": [
[
"Claro. En este estamos en la montaña.",
"foto 是阴性：esta。"
],
[
"Claro. En esta somos en la montaña.",
"在哪里用 estamos。"
]
]
},
{
"es": "¿Quién es la chica del sombrero?",
"zh": "戴帽子的女孩是谁？",
"en": "Who's the girl with the hat?"
},
{
"es": "Es mi prima. Es mayor que yo.",
"zh": "是我表姐。她比我大。",
"en": "She's my cousin. She's older than me.",
"w": [
[
"Es mi prima. Es más mayor de yo.",
"“比我大”：mayor que yo。"
],
[
"Es mi primo. Es mayor que yo.",
"女孩：prima。"
]
]
},
{
"es": "¡Tú tienes los ojos cerrados!",
"zh": "你的眼睛是闭着的！",
"en": "Your eyes are closed!"
},
{
"es": "Es que había mucho sol.",
"zh": "因为太阳太大了。",
"en": "It's because it was very sunny.",
"w": [
[
"Es que había mucha sol.",
"sol 是阳性：mucho。"
],
[
"Es que hay mucho sol.",
"当时的情况：había。"
]
]
},
{
"es": "Esta es la mejor foto.",
"zh": "这张最好。",
"en": "This is the best photo."
},
{
"es": "Sí, todos estamos riendo.",
"zh": "对，大家都在笑。",
"en": "Yes, we're all laughing.",
"w": [
[
"Sí, todos estamos reír.",
"estamos + -ndo：riendo。"
],
[
"Sí, todos estamos río.",
"río 是河，“在笑”是 riendo。"
]
]
}
],
"e": [
[
"Es mayor que yo.",
"他（她）比我大。",
"He (she) is older than me."
],
[
"La chica del sombrero.",
"戴帽子的女孩。",
"The girl with the hat."
],
[
"En esta foto…",
"在这张照片里……",
"In this photo…"
],
[
"Tienes los ojos cerrados.",
"你的眼睛闭着。",
"Your eyes are closed."
]
],
"q": [
[
"Describe a una persona de tu familia.",
"描述一位家人。",
"Describe someone in your family."
],
[
"¿Eres mayor o menor que tus primos?",
"你比表（堂）兄弟姐妹大还是小？",
"Are you older or younger than your cousins?"
]
],
"note": "mayor 年纪大，menor 年纪小：Mi hermana es menor que yo。"
},
{
"id": "escapezab",
"b": "escape",
"es": "La sala de escape",
"zh": "玩密室逃脱",
"ic": "1F50D",
"who": "Pablo",
"goal": "找线索",
"lv": "A2",
"t": [
{
"es": "Aquí hay una caja cerrada.",
"zh": "这里有个锁着的箱子。",
"en": "There's a locked box here."
},
{
"es": "Necesitamos una llave. ¿Has mirado en la mesa?",
"zh": "我们需要钥匙。你看过桌子上吗？",
"en": "We need a key. Have you looked on the table?",
"w": [
[
"Necesitamos una llave. ¿Has mirar en la mesa?",
"has 后面用分词：mirado。"
],
[
"Necesitamos una lluvia. ¿Has mirado en la mesa?",
"lluvia 是雨，钥匙是 llave。"
]
]
},
{
"es": "Sí, y no hay nada.",
"zh": "看过了，什么都没有。",
"en": "Yes, and there's nothing."
},
{
"es": "Mira debajo de la alfombra.",
"zh": "看看地毯下面。",
"en": "Look under the carpet.",
"w": [
[
"Mira debajo la alfombra.",
"“在……下面”是 debajo de。"
],
[
"Miras debajo de la alfombra.",
"叫人做事：mira。"
]
]
},
{
"es": "¡He encontrado un papel!",
"zh": "我找到一张纸！",
"en": "I've found a piece of paper!"
},
{
"es": "Dice: «Busca donde hace frío». ¡La nevera!",
"zh": "上面写着：“去冷的地方找。”冰箱！",
"en": "It says: “Look where it's cold.” The fridge!",
"w": [
[
"Dice: «Busca donde hace frío». ¡La nieve!",
"nieve 是雪，冰箱是 nevera。"
],
[
"Digo: «Busca donde hace frío». ¡La nevera!",
"纸上写着：dice。"
]
]
},
{
"es": "¡Sí! ¡Aquí está la llave!",
"zh": "对！钥匙在这儿！",
"en": "Yes! Here's the key!"
},
{
"es": "Ábrela rápido, faltan dos minutos.",
"zh": "快打开，还剩两分钟。",
"en": "Open it quickly, there are two minutes left.",
"w": [
[
"Ábrelo rápido, faltan dos minutos.",
"caja 是阴性：ábrela。"
],
[
"Ábrela rápido, falta dos minutos.",
"两分钟：faltan。"
]
]
}
],
"e": [
[
"¿Has mirado aquí?",
"你看过这里吗？",
"Have you looked here?"
],
[
"Debajo de la alfombra.",
"在地毯下面。",
"Under the carpet."
],
[
"¡He encontrado algo!",
"我找到东西了！",
"I've found something!"
],
[
"Faltan dos minutos.",
"还剩两分钟。",
"There are two minutes left."
]
],
"q": [
[
"¿Qué has perdido y luego has encontrado?",
"你丢过什么又找到了？",
"What have you lost and then found?"
],
[
"Esconde una cosa y di dónde está con pistas.",
"藏一样东西，用线索说出它在哪里。",
"Hide something and say where it is using clues."
]
],
"note": "位置：encima de 在上面，debajo de 在下面，detrás de 在后面，delante de 在前面。"
},
{
"id": "retirozab",
"b": "retiro",
"es": "Una tarde en el Retiro",
"zh": "公园里玩什么",
"ic": "1F6F6",
"who": "Pablo",
"goal": "选活动",
"lv": "A2",
"t": [
{
"es": "Hace muy buen tiempo. ¿Qué hacemos?",
"zh": "天气真好。我们做什么？",
"en": "The weather's lovely. What shall we do?"
},
{
"es": "Podemos dar de comer a los patos.",
"zh": "我们可以喂鸭子。",
"en": "We can feed the ducks.",
"w": [
[
"Podemos comer a los patos.",
"这是“我们可以吃鸭子”！"
],
[
"Podemos dar de comer a los platos.",
"platos 是盘子，鸭子是 patos。"
]
]
},
{
"es": "No, está prohibido. ¿Alquilamos bicis?",
"zh": "不行，那是禁止的。我们租自行车？",
"en": "No, it's not allowed. Shall we hire bikes?"
},
{
"es": "¿Cuánto cuesta una hora?",
"zh": "一个小时多少钱？",
"en": "How much is an hour?",
"w": [
[
"¿Cuánto cuestan una hora?",
"一小时：cuesta。"
],
[
"¿Cuánta cuesta una hora?",
"问价钱用 cuánto。"
]
]
},
{
"es": "Cinco euros. Tengo diez.",
"zh": "五欧元。我有十欧元。",
"en": "Five euros. I have ten."
},
{
"es": "¡Qué bien! Yo te invito al helado.",
"zh": "太好了！那我请你吃冰淇淋。",
"en": "Great! Then I'll buy you an ice cream.",
"w": [
[
"¡Qué bien! Yo me invito al helado.",
"请“你”：te invito。"
],
[
"¡Qué bien! Yo te invito el helado.",
"invitar a：al helado。"
]
]
},
{
"es": "¡Trato hecho! ¿Vamos por allí?",
"zh": "成交！我们走那边？",
"en": "Deal! Shall we go that way?"
},
{
"es": "Sí, por el camino del lago.",
"zh": "好，走湖边那条路。",
"en": "Yes, along the path by the lake.",
"w": [
[
"Sí, por el camino de el lago.",
"de + el = del。"
],
[
"Sí, por la camino del lago.",
"camino 是阳性：el。"
]
]
}
],
"e": [
[
"Hace buen tiempo.",
"天气很好。",
"The weather's nice."
],
[
"Podemos…",
"我们可以……",
"We can…"
],
[
"Te invito.",
"我请你。",
"It's on me."
],
[
"¿Vamos por allí?",
"我们走那边？",
"Shall we go that way?"
]
],
"q": [
[
"¿Qué se puede hacer en tu parque?",
"在你们那儿的公园可以做什么？",
"What can you do in your park?"
],
[
"¿Qué haces cuando hace buen tiempo?",
"天气好的时候你做什么？",
"What do you do when the weather's nice?"
]
],
"note": "天气：hace buen tiempo 天气好，hace mal tiempo 天气不好，hace viento 刮风。"
},
{
"id": "menuzab",
"b": "menu",
"es": "El menú del día",
"zh": "餐厅点餐",
"ic": "1F958",
"who": "El camarero",
"goal": "问菜、说喜好",
"lv": "A2",
"t": [
{
"es": "¿Qué van a tomar de primero?",
"zh": "第一道菜要什么？",
"en": "What will you have to start?"
},
{
"es": "Para mí, sopa de pollo.",
"zh": "我要鸡汤。",
"en": "For me, chicken soup.",
"w": [
[
"Para yo, sopa de pollo.",
"para 后面用 mí。"
],
[
"Para mí, sopa en pollo.",
"鸡汤是 sopa de pollo。"
]
]
},
{
"es": "¿Y de segundo?",
"zh": "第二道呢？",
"en": "And for the main course?"
},
{
"es": "¿El pescado lleva salsa?",
"zh": "鱼里有酱汁吗？",
"en": "Does the fish come with sauce?",
"w": [
[
"¿El pescado lleva saltar?",
"saltar 是跳，酱汁是 salsa。"
],
[
"¿El pescado llevo salsa?",
"鱼“它有”：lleva。"
]
]
},
{
"es": "Sí, salsa de tomate.",
"zh": "有，番茄酱汁。",
"en": "Yes, tomato sauce."
},
{
"es": "Muy bien. Me gusta más que la carne.",
"zh": "很好。我喜欢它胜过肉。",
"en": "Very good. I like it more than meat.",
"w": [
[
"Muy bien. Me gusta más de la carne.",
"“比”用 que。"
],
[
"Muy bien. Me gusta más que la cárcel.",
"cárcel 是监狱，肉是 carne！"
]
]
},
{
"es": "¿Algo más?",
"zh": "还要别的吗？",
"en": "Anything else?"
},
{
"es": "¿Puede traer un poco más de pan?",
"zh": "能再拿点面包吗？",
"en": "Could you bring a bit more bread?",
"w": [
[
"¿Puede trae un poco más de pan?",
"puede 后面用原形：traer。"
],
[
"¿Puedo traer un poco más de pan?",
"请服务员拿：puede。"
]
]
}
],
"e": [
[
"Para mí, sopa.",
"我要汤。",
"For me, soup."
],
[
"¿Qué lleva?",
"里面有什么？",
"What's in it?"
],
[
"Un poco más de pan.",
"再来一点面包。",
"A bit more bread."
],
[
"¿Puede traer…?",
"能拿……来吗？",
"Could you bring…?"
]
],
"q": [
[
"¿Qué comiste ayer?",
"你昨天吃了什么？",
"What did you eat yesterday?"
],
[
"¿Qué te gusta más: la carne o el pescado?",
"你更喜欢肉还是鱼？",
"Which do you like more: meat or fish?"
]
],
"note": "para mí 是“给我、我要”。对服务员客气一点：¿Puede…?"
},
{
"id": "churroszab",
"b": "churros",
"es": "Chocolate con churros",
"zh": "替大家点单",
"ic": "2615",
"who": "El camarero",
"goal": "给几个人点单",
"lv": "A2",
"t": [
{
"es": "Buenos días. ¿Qué os pongo?",
"zh": "早上好。你们要点什么？",
"en": "Good morning. What can I get you?"
},
{
"es": "Tres chocolates y una docena de churros.",
"zh": "三杯热巧克力和一打油条。",
"en": "Three hot chocolates and a dozen churros.",
"w": [
[
"Tres chocolates y una doce de churros.",
"“一打”是 docena。"
],
[
"Tres chocolate y una docena de churros.",
"三杯：chocolates。"
]
]
},
{
"es": "¿Los chocolates, grandes o pequeños?",
"zh": "巧克力要大杯还是小杯？",
"en": "Large or small hot chocolates?"
},
{
"es": "Dos grandes y uno pequeño.",
"zh": "两大一小。",
"en": "Two large and one small.",
"w": [
[
"Dos grande y uno pequeño.",
"两杯：grandes。"
],
[
"Dos grandes y uno pequeños.",
"一杯：pequeño。"
]
]
},
{
"es": "Enseguida. ¿Os sentáis dentro?",
"zh": "马上来。你们坐里面吗？",
"en": "Right away. Are you sitting inside?"
},
{
"es": "No, fuera. Hoy hace sol.",
"zh": "不，外面。今天有太阳。",
"en": "No, outside. It's sunny today.",
"w": [
[
"No, dentro. Hoy hace sol.",
"dentro 是里面，外面是 fuera。"
],
[
"No, fuera. Hoy está sol.",
"天气用 hace。"
]
]
},
{
"es": "Son doce euros.",
"zh": "十二欧元。",
"en": "That's twelve euros."
},
{
"es": "Aquí tiene veinte. ¿Me da el cambio?",
"zh": "给您二十。请找我零钱？",
"en": "Here's twenty. Can I have the change?",
"w": [
[
"Aquí tiene veinte. ¿Me das el cambio usted?",
"对 usted：da。"
],
[
"Aquí tiene veinte. ¿Te da el cambio?",
"给“我”：me da。"
]
]
}
],
"e": [
[
"Una docena de churros.",
"一打油条。",
"A dozen churros."
],
[
"Dos grandes y uno pequeño.",
"两大一小。",
"Two large and one small."
],
[
"Dentro. Fuera.",
"里面。外面。",
"Inside. Outside."
],
[
"El cambio.",
"零钱。",
"The change."
]
],
"q": [
[
"¿Dónde te gusta desayunar los domingos?",
"星期天你喜欢在哪儿吃早餐？",
"Where do you like to have breakfast on Sundays?"
],
[
"Pide el desayuno para toda tu familia.",
"给全家点一份早餐。",
"Order breakfast for your whole family."
]
],
"note": "os 是“给你们”：¿Qué os pongo? 是店员问好几个人要什么。"
},
{
"id": "restaurantezab",
"b": "restaurante",
"es": "En el restaurante",
"zh": "汤是凉的",
"ic": "1F37D",
"who": "El camarero",
"goal": "说哪里不对",
"lv": "A2",
"t": [
{
"es": "¿Todo bien?",
"zh": "一切都好吗？",
"en": "Is everything all right?"
},
{
"es": "Perdone, la sopa está fría.",
"zh": "不好意思，汤是凉的。",
"en": "Excuse me, the soup is cold.",
"w": [
[
"Perdone, la sopa es fría.",
"现在的状态用 está。"
],
[
"Perdone, la sopa está frío.",
"sopa 是阴性：fría。"
]
]
},
{
"es": "Lo siento. La caliento ahora mismo.",
"zh": "对不起，我马上热一下。",
"en": "I'm sorry. I'll heat it up right now."
},
{
"es": "Gracias. También necesito una cuchara.",
"zh": "谢谢。我还需要一把勺子。",
"en": "Thank you. I also need a spoon.",
"w": [
[
"Gracias. También necesito una cucaracha.",
"cucaracha 是蟑螂！勺子是 cuchara。"
],
[
"Gracias. También necesito un cuchara.",
"cuchara 是阴性：una。"
]
]
},
{
"es": "Aquí tienes. ¿Quieres postre?",
"zh": "给你。要甜点吗？",
"en": "Here you are. Would you like dessert?"
},
{
"es": "¿Qué hay de postre?",
"zh": "甜点有什么？",
"en": "What is there for dessert?",
"w": [
[
"¿Qué está de postre?",
"问“有什么”用 hay。"
],
[
"¿Qué hay de poste?",
"poste 是柱子，甜点是 postre。"
]
]
},
{
"es": "Fruta, flan o tarta de queso.",
"zh": "水果、布丁或奶酪蛋糕。",
"en": "Fruit, crème caramel or cheesecake."
},
{
"es": "La tarta de queso, por favor. Es la más rica.",
"zh": "奶酪蛋糕，谢谢。它最好吃。",
"en": "The cheesecake, please. It's the tastiest.",
"w": [
[
"La tarta de queso, por favor. Es la muy rica.",
"“最”是 la más。"
],
[
"La tarta de queso, por favor. Es el más rico.",
"tarta 是阴性：la más rica。"
]
]
}
],
"e": [
[
"La sopa está fría.",
"汤是凉的。",
"The soup is cold."
],
[
"Necesito una cuchara.",
"我需要一把勺子。",
"I need a spoon."
],
[
"¿Qué hay de postre?",
"甜点有什么？",
"What is there for dessert?"
],
[
"Es la más rica.",
"这个最好吃。",
"It's the tastiest."
]
],
"q": [
[
"¿Cuál es el mejor restaurante de tu ciudad?",
"你们城市最好的餐厅是哪家？",
"What's the best restaurant in your city?"
],
[
"¿Qué postre te gusta más?",
"你最喜欢什么甜点？",
"Which dessert do you like most?"
]
],
"note": "餐具：cuchara 勺子，tenedor 叉子，cuchillo 刀，vaso 杯子，plato 盘子。"
},
{
"id": "pizzazab",
"b": "pizza",
"es": "Pedir una pizza",
"zh": "打电话点披萨",
"ic": "1F355",
"who": "El empleado",
"goal": "点外卖",
"lv": "A2",
"t": [
{
"es": "Hola, ¿qué pizza quieres?",
"zh": "你好，要哪种披萨？",
"en": "Hello, which pizza do you want?"
},
{
"es": "Una grande con jamón y piña.",
"zh": "一个大的，火腿菠萝的。",
"en": "A large one with ham and pineapple.",
"w": [
[
"Una grande con jamón y pena.",
"pena 是遗憾，菠萝是 piña。"
],
[
"Un grande con jamón y piña.",
"pizza 是阴性：una。"
]
]
},
{
"es": "¿Dónde vives?",
"zh": "你住在哪儿？",
"en": "Where do you live?"
},
{
"es": "En la calle Mayor, número doce.",
"zh": "市长街十二号。",
"en": "At number twelve, Mayor Street.",
"w": [
[
"En el calle Mayor, número doce.",
"calle 是阴性：la。"
],
[
"A la calle Mayor, número doce.",
"“住在”用 en。"
]
]
},
{
"es": "¿Qué piso?",
"zh": "几楼？",
"en": "What floor?"
},
{
"es": "El segundo. Hay ascensor.",
"zh": "二楼。有电梯。",
"en": "The second. There's a lift.",
"w": [
[
"El dos. Hay ascensor.",
"楼层用 segundo。"
],
[
"El segundo. Está ascensor.",
"“有”用 hay。"
]
]
},
{
"es": "Llegamos en treinta minutos.",
"zh": "我们三十分钟到。",
"en": "We'll be there in thirty minutes."
},
{
"es": "Muy bien. Voy a poner la mesa.",
"zh": "很好。我去摆餐具。",
"en": "Very good. I'm going to lay the table.",
"w": [
[
"Muy bien. Voy a ponerme la mesa.",
"ponerse 是“穿上”！"
],
[
"Muy bien. Voy a pongo la mesa.",
"voy a 后面用原形。"
]
]
}
],
"e": [
[
"Una pizza grande.",
"一个大披萨。",
"A large pizza."
],
[
"El segundo piso.",
"二楼。",
"The second floor."
],
[
"Hay ascensor.",
"有电梯。",
"There's a lift."
],
[
"Voy a poner la mesa.",
"我去摆餐具。",
"I'm going to lay the table."
]
],
"q": [
[
"¿En qué piso vives?",
"你住几楼？",
"What floor do you live on?"
],
[
"¿Qué pides cuando no cocináis en casa?",
"家里不做饭时你点什么？",
"What do you order when you don't cook at home?"
]
],
"note": "西班牙的“一楼”叫 planta baja，primero 是我们说的二楼。所以 segundo 要多爬一层！"
},
{
"id": "frutazab",
"b": "fruta",
"es": "En la frutería",
"zh": "在水果店",
"ic": "1F34E",
"who": "El frutero",
"goal": "说数量和价钱",
"lv": "A2",
"t": [
{
"es": "Buenos días. ¿Qué te pongo?",
"zh": "早上好。要点什么？",
"en": "Good morning. What can I get you?"
},
{
"es": "Un kilo de naranjas y medio de uvas.",
"zh": "一公斤橙子，半公斤葡萄。",
"en": "A kilo of oranges and half a kilo of grapes.",
"w": [
[
"Un kilo de naranjas y media de uvas.",
"kilo 是阳性：medio。"
],
[
"Un kilo naranjas y medio de uvas.",
"数量后面要加 de。"
]
]
},
{
"es": "¿Estas naranjas?",
"zh": "这些橙子？",
"en": "These oranges?"
},
{
"es": "No, aquellas. Son más grandes.",
"zh": "不，那些。那些更大。",
"en": "No, those. They're bigger.",
"w": [
[
"No, aquellos. Son más grandes.",
"naranjas 是阴性：aquellas。"
],
[
"No, aquellas. Es más grande.",
"复数：son más grandes。"
]
]
},
{
"es": "¿Quieres probar una cereza?",
"zh": "想尝颗樱桃吗？",
"en": "Do you want to try a cherry?"
},
{
"es": "¡Sí! Está muy dulce. Póngame también.",
"zh": "想！很甜。也给我来点。",
"en": "Yes! It's very sweet. I'll have some too.",
"w": [
[
"¡Sí! Es muy dulce ahora. Póngame también.",
"尝到的味道用 está。"
],
[
"¡Sí! Está muy dulce. Póngase también.",
"póngase 是“您穿上”。"
]
]
},
{
"es": "En total, seis euros.",
"zh": "一共六欧元。",
"en": "Six euros in total."
},
{
"es": "Mi madre me ha dado diez.",
"zh": "妈妈给了我十欧元。",
"en": "My mum gave me ten.",
"w": [
[
"Mi madre me ha dar diez.",
"ha 后面用分词：dado。"
],
[
"Mi madre te ha dado diez.",
"给“我”：me。"
]
]
}
],
"e": [
[
"Un kilo de naranjas.",
"一公斤橙子。",
"A kilo of oranges."
],
[
"Medio kilo.",
"半公斤。",
"Half a kilo."
],
[
"Está muy dulce.",
"很甜。",
"It's very sweet."
],
[
"¿Cuánto es en total?",
"一共多少钱？",
"How much is it in total?"
]
],
"q": [
[
"¿Qué fruta compráis en tu casa?",
"你们家买什么水果？",
"What fruit do you buy at home?"
],
[
"¿Qué fruta es más dulce: la uva o el limón?",
"葡萄和柠檬哪个更甜？",
"Which fruit is sweeter: grapes or lemons?"
]
],
"note": "这个 este，那个 ese，远处那个 aquel。复数阴性：estas, esas, aquellas。"
},
{
"id": "tortillazab",
"b": "tortilla",
"es": "Hacer una tortilla",
"zh": "学做土豆蛋饼",
"ic": "1F95A",
"who": "El abuelo",
"goal": "跟着做菜",
"lv": "A2",
"t": [
{
"es": "¿Has lavado las patatas?",
"zh": "土豆洗了吗？",
"en": "Have you washed the potatoes?"
},
{
"es": "Sí, ya están limpias.",
"zh": "洗了，已经干净了。",
"en": "Yes, they're clean now.",
"w": [
[
"Sí, ya están limpios.",
"patatas 是阴性：limpias。"
],
[
"Sí, ya son limpias.",
"结果状态用 están。"
]
]
},
{
"es": "Ahora hay que cortarlas.",
"zh": "现在要把它们切开。",
"en": "Now you have to cut them."
},
{
"es": "¿Me ayudas? El cuchillo es muy grande.",
"zh": "你能帮我吗？刀太大了。",
"en": "Can you help me? The knife is very big.",
"w": [
[
"¿Me ayudas? El cuchara es muy grande.",
"cuchara 是勺子，刀是 cuchillo。"
],
[
"¿Te ayudas? El cuchillo es muy grande.",
"帮“我”：me。"
]
]
},
{
"es": "Claro. Tú mezcla los huevos.",
"zh": "当然。你来搅鸡蛋。",
"en": "Of course. You mix the eggs."
},
{
"es": "¿Cuánta sal pongo?",
"zh": "放多少盐？",
"en": "How much salt do I put in?",
"w": [
[
"¿Cuánto sal pongo?",
"sal 是阴性：cuánta。"
],
[
"¿Cuántas sal pongo?",
"盐不可数：cuánta。"
]
]
},
{
"es": "Un poco. ¡Ya huele bien!",
"zh": "一点点。已经很香了！",
"en": "A little. It smells good already!"
},
{
"es": "¡Es la primera tortilla que hago!",
"zh": "这是我做的第一个蛋饼！",
"en": "It's the first omelette I've made!",
"w": [
[
"¡Es el primer tortilla que hago!",
"tortilla 是阴性：la primera。"
],
[
"¡Es la primera tortilla que hace!",
"“我做”是 hago。"
]
]
}
],
"e": [
[
"Hay que cortarlas.",
"要把它们切开。",
"You have to cut them."
],
[
"¿Cuánta sal pongo?",
"放多少盐？",
"How much salt do I put in?"
],
[
"Un poco de sal.",
"一点盐。",
"A little salt."
],
[
"¡Huele bien!",
"好香！",
"It smells good!"
]
],
"q": [
[
"¿Qué sabes cocinar?",
"你会做什么菜？",
"What can you cook?"
],
[
"¿Ayudas en la cocina? ¿Qué haces?",
"你在厨房帮忙吗？做什么？",
"Do you help in the kitchen? What do you do?"
]
],
"note": "hay que + 动词原形：大家都“得做”的事。用刀和热油一定要有大人在旁边。"
},
{
"id": "bocadillozab",
"b": "bocadillo",
"es": "La merienda",
"zh": "放学买点心",
"ic": "1F96A",
"who": "El dependiente",
"goal": "选馅料",
"lv": "A2",
"t": [
{
"es": "¿De qué quieres el bocadillo?",
"zh": "你想要什么三明治？",
"en": "What would you like in your sandwich?"
},
{
"es": "De queso, tomate y lechuga.",
"zh": "奶酪、番茄和生菜。",
"en": "Cheese, tomato and lettuce.",
"w": [
[
"Con de queso, tomate y lechuga.",
"说馅料只用 de。"
],
[
"De quiso, tomate y lechuga.",
"quiso 是“他想要”，奶酪是 queso。"
]
]
},
{
"es": "¿El pan, caliente o frío?",
"zh": "面包要热的还是凉的？",
"en": "Hot or cold bread?"
},
{
"es": "Caliente, si es posible.",
"zh": "热的，可以的话。",
"en": "Hot, if possible.",
"w": [
[
"Calienta, si es posible.",
"形容词是 caliente。"
],
[
"Caliente, si está posible.",
"固定说 si es posible。"
]
]
},
{
"es": "¿Has merendado ya?",
"zh": "你已经吃过点心了吗？",
"en": "Have you had your snack yet?"
},
{
"es": "No, todavía no. Tengo un hambre…",
"zh": "没有，还没呢。我饿坏了……",
"en": "No, not yet. I'm so hungry…",
"w": [
[
"No, ya no. Tengo un hambre…",
"“还没”是 todavía no。"
],
[
"No, todavía sí. Tengo un hambre…",
"“还没”是 todavía no。"
]
]
},
{
"es": "¿Lo quieres entero o cortado?",
"zh": "要整个还是切开？",
"en": "Do you want it whole or cut?"
},
{
"es": "Cortado en dos, por favor.",
"zh": "切成两块，谢谢。",
"en": "Cut in two, please.",
"w": [
[
"Cortada en dos, por favor.",
"bocadillo 是阳性：cortado。"
],
[
"Contado en dos, por favor.",
"contado 是“讲过的、数过的”。"
]
]
}
],
"e": [
[
"Todavía no.",
"还没有。",
"Not yet."
],
[
"Ya.",
"已经。",
"Already."
],
[
"Cortado en dos.",
"切成两块。",
"Cut in two."
],
[
"Si es posible.",
"可以的话。",
"If possible."
]
],
"q": [
[
"¿A qué hora meriendas? ¿Qué comes?",
"你几点吃点心？吃什么？",
"What time do you have your snack? What do you eat?"
],
[
"Explica cómo haces tu bocadillo favorito.",
"讲讲你怎么做最喜欢的三明治。",
"Explain how you make your favourite sandwich."
]
],
"note": "ya 是“已经”，todavía no 是“还没”。¿Has comido ya? — No, todavía no."
},
{
"id": "vueltazab",
"b": "vuelta",
"es": "De vuelta al cole",
"zh": "第一天认识同学",
"ic": "1F3EB",
"who": "Pablo",
"goal": "第一天认识同学",
"lv": "A2",
"t": [
{
"es": "Hola. Eres de la clase nueva, ¿verdad?",
"zh": "你好。你是新来的，对吧？",
"en": "Hello. You're new in the class, right?"
},
{
"es": "Sí, he llegado esta semana.",
"zh": "对，我这个星期刚来。",
"en": "Yes, I arrived this week.",
"w": [
[
"Sí, he llegar esta semana.",
"he 后面用分词：llegado。"
],
[
"Sí, he llevado esta semana.",
"llevado 是“带过”，“到了”是 llegado。"
]
]
},
{
"es": "¿Y cómo hablas español tan bien?",
"zh": "你西班牙语怎么说得这么好？",
"en": "And how come you speak Spanish so well?"
},
{
"es": "Porque viví en Madrid hace años.",
"zh": "因为我几年前住在马德里。",
"en": "Because I lived in Madrid years ago.",
"w": [
[
"Porque vivo en Madrid hace años.",
"过去的事：viví。"
],
[
"Porque vivió en Madrid hace años.",
"“我住过”是 viví。"
]
]
},
{
"es": "¡Qué guay! ¿Dónde te sientas?",
"zh": "真酷！你坐哪儿？",
"en": "Cool! Where do you sit?"
},
{
"es": "Al lado de la ventana.",
"zh": "窗户旁边。",
"en": "Next to the window.",
"w": [
[
"Al lado la ventana.",
"“在……旁边”是 al lado de。"
],
[
"A lado de la ventana.",
"固定说 al lado de。"
]
]
},
{
"es": "Yo me siento detrás de ti.",
"zh": "我坐在你后面。",
"en": "I sit behind you."
},
{
"es": "¿Me puedes decir dónde está el comedor?",
"zh": "你能告诉我食堂在哪儿吗？",
"en": "Can you tell me where the canteen is?",
"w": [
[
"¿Me puedes dices dónde está el comedor?",
"puedes 后面用原形：decir。"
],
[
"¿Me puedes decir dónde está el corredor?",
"corredor 是走廊，食堂是 comedor。"
]
]
}
],
"e": [
[
"He llegado esta semana.",
"我这个星期刚来。",
"I arrived this week."
],
[
"Viví en Madrid.",
"我在马德里住过。",
"I lived in Madrid."
],
[
"Al lado de la ventana.",
"在窗户旁边。",
"Next to the window."
],
[
"¿Me puedes decir…?",
"你能告诉我……吗？",
"Can you tell me…?"
]
],
"q": [
[
"¿Quién se sienta a tu lado en clase?",
"上课谁坐在你旁边？",
"Who sits next to you in class?"
],
[
"¿En qué lugares has vivido?",
"你在哪些地方住过？",
"What places have you lived in?"
]
],
"note": "hace años 是“几年前”。he + 分词 说最近发生的事，viví 说很久以前的事。"
},
{
"id": "examenzab",
"b": "examen",
"es": "Antes del examen",
"zh": "考试前问同学",
"ic": "1F4DD",
"who": "Pablo",
"goal": "互相提问",
"lv": "A2",
"t": [
{
"es": "¿Has hecho los ejercicios de Lengua?",
"zh": "语文练习你做了吗？",
"en": "Have you done the language exercises?"
},
{
"es": "Sí, pero el tres es muy difícil.",
"zh": "做了，不过第三题很难。",
"en": "Yes, but number three is very hard.",
"w": [
[
"Sí, pero la tres es muy difícil.",
"ejercicio 是阳性：el。"
],
[
"Sí, pero el tres está muy difícil.",
"题目难不难用 es。"
]
]
},
{
"es": "Yo tampoco lo entiendo.",
"zh": "我也不懂。",
"en": "I don't understand it either."
},
{
"es": "¿Preguntamos a la profesora?",
"zh": "我们问老师吧？",
"en": "Shall we ask the teacher?",
"w": [
[
"¿Preguntamos la profesora?",
"“问某人”要加 a。"
],
[
"¿Pedimos a la profesora?",
"提问用 preguntar。"
]
]
},
{
"es": "Buena idea. ¿Qué entra en el examen?",
"zh": "好主意。考试考什么？",
"en": "Good idea. What's in the exam?"
},
{
"es": "Los temas uno, dos y tres.",
"zh": "第一、二、三单元。",
"en": "Units one, two and three.",
"w": [
[
"Las temas uno, dos y tres.",
"tema 是阳性：los temas。"
],
[
"Los tomates uno, dos y tres.",
"tomates 是番茄，单元是 temas！"
]
]
},
{
"es": "¡Uf! Voy a estudiar toda la tarde.",
"zh": "唉！我要学一整个下午。",
"en": "Phew! I'm going to study all afternoon."
},
{
"es": "Yo también. ¡Mucha suerte!",
"zh": "我也是。祝你好运！",
"en": "Me too. Good luck!",
"w": [
[
"Yo también. ¡Mucho suerte!",
"suerte 是阴性：mucha。"
],
[
"Yo tampoco. ¡Mucha suerte!",
"“也要”用 también。"
]
]
}
],
"e": [
[
"No lo entiendo.",
"我不懂。",
"I don't understand it."
],
[
"Yo tampoco.",
"我也不（懂）。",
"Me neither."
],
[
"Voy a estudiar.",
"我要去学习。",
"I'm going to study."
],
[
"¡Mucha suerte!",
"祝你好运！",
"Good luck!"
]
],
"q": [
[
"¿Qué asignatura es más difícil para ti?",
"哪门课对你来说更难？",
"Which subject is harder for you?"
],
[
"¿Cuándo es tu próximo examen?",
"你下次考试是什么时候？",
"When is your next exam?"
]
],
"note": "对方说“是”，你也是：Yo también。对方说“不”，你也不：Yo tampoco。"
},
{
"id": "excursionzab",
"b": "excursion",
"es": "La excursión del cole",
"zh": "聊聊动物园",
"ic": "1F68C",
"who": "El profesor",
"goal": "说看到了什么",
"lv": "A2",
"t": [
{
"es": "¿Qué tal la excursión al zoo?",
"zh": "动物园好玩吗？",
"en": "How was the trip to the zoo?"
},
{
"es": "¡Muy bien! Vimos leones y monos.",
"zh": "很好玩！我们看到了狮子和猴子。",
"en": "Great! We saw lions and monkeys.",
"w": [
[
"¡Muy bien! Vemos leones y monos.",
"已经看过了：vimos。"
],
[
"¡Muy bien! Vimos leones y manos.",
"manos 是手，猴子是 monos。"
]
]
},
{
"es": "¿Cuál te gustó más?",
"zh": "你最喜欢哪个？",
"en": "Which did you like most?"
},
{
"es": "El mono pequeño. Me robó la gorra.",
"zh": "小猴子。它偷了我的帽子。",
"en": "The little monkey. It stole my cap.",
"w": [
[
"El mono pequeño. Me robé la gorra.",
"猴子偷的：robó。"
],
[
"El mono pequeño. Te robó la gorra.",
"“我的”帽子：me robó。"
]
]
},
{
"es": "¡Ja, ja! ¿Y qué hiciste?",
"zh": "哈哈！那你怎么办？",
"en": "Ha, ha! And what did you do?"
},
{
"es": "Le di un plátano y me la devolvió.",
"zh": "我给了它一根香蕉，它就还给我了。",
"en": "I gave it a banana and it gave it back to me.",
"w": [
[
"Le di un plátano y me lo devolvió.",
"gorra 是阴性：la。"
],
[
"Lo di un plátano y me la devolvió.",
"“给它”用 le。"
]
]
},
{
"es": "¡Qué listo! ¿Hiciste fotos?",
"zh": "真聪明！你拍照了吗？",
"en": "So clever! Did you take photos?"
},
{
"es": "Sí, muchas. Mañana te las enseño.",
"zh": "拍了很多。明天给你看。",
"en": "Yes, lots. I'll show you tomorrow.",
"w": [
[
"Sí, muchas. Mañana te los enseño.",
"fotos 是阴性：las。"
],
[
"Sí, muchas. Ayer te las enseño.",
"还没给他看：mañana。"
]
]
}
],
"e": [
[
"Vimos leones.",
"我们看到了狮子。",
"We saw lions."
],
[
"¿Cuál te gustó más?",
"你最喜欢哪个？",
"Which did you like most?"
],
[
"Te las enseño mañana.",
"明天给你看。",
"I'll show you tomorrow."
],
[
"¡Qué listo!",
"真聪明！",
"So clever!"
]
],
"q": [
[
"¿Cuál fue tu última excursión? ¿Qué viste?",
"你上次出游去了哪儿？看到了什么？",
"What was your last trip? What did you see?"
],
[
"¿Qué animal del zoo te gusta más y por qué?",
"动物园里你最喜欢什么动物？为什么？",
"Which zoo animal do you like most, and why?"
]
],
"note": "la foto 是 la fotografía 的缩写，虽然以 o 结尾，却是阴性。"
},
{
"id": "grupozab",
"b": "grupo",
"es": "El trabajo en grupo",
"zh": "小组作业",
"ic": "1F30B",
"who": "Pablo",
"goal": "分任务",
"lv": "A2",
"t": [
{
"es": "Tenemos que hacer un cartel.",
"zh": "我们得做一张海报。",
"en": "We have to make a poster."
},
{
"es": "Yo puedo escribir el título.",
"zh": "我可以写标题。",
"en": "I can write the title.",
"w": [
[
"Yo puedo escribo el título.",
"puedo 后面用原形。"
],
[
"Yo puede escribir el título.",
"“我能”是 puedo。"
]
]
},
{
"es": "Vale. ¿Quién pega las fotos?",
"zh": "好。谁贴照片？",
"en": "OK. Who's sticking on the photos?"
},
{
"es": "Tú, porque eres más cuidadoso que yo.",
"zh": "你来，因为你比我细心。",
"en": "You, because you're more careful than me.",
"w": [
[
"Tú, porque eres más cuidadoso de yo.",
"“比”用 que。"
],
[
"Tú, porque estás más cuidadoso que yo.",
"性格用 eres。"
]
]
},
{
"es": "¿Tienes pegamento?",
"zh": "你有胶水吗？",
"en": "Do you have glue?"
},
{
"es": "Sí, pero está casi vacío.",
"zh": "有，不过快用完了。",
"en": "Yes, but it's almost empty.",
"w": [
[
"Sí, pero es casi vacío.",
"状态用 está。"
],
[
"Sí, pero está casi vacía.",
"pegamento 是阳性：vacío。"
]
]
},
{
"es": "No importa. ¿Terminamos hoy?",
"zh": "没关系。今天做完吗？",
"en": "Never mind. Shall we finish today?"
},
{
"es": "Sí, así mañana podemos jugar.",
"zh": "好，这样明天就可以玩了。",
"en": "Yes, then we can play tomorrow.",
"w": [
[
"Sí, así mañana podemos jugamos.",
"podemos 后面用原形。"
],
[
"Sí, así ayer podemos jugar.",
"是明天：mañana。"
]
]
}
],
"e": [
[
"Yo puedo escribir.",
"我可以写。",
"I can write."
],
[
"¿Quién hace esto?",
"谁做这个？",
"Who's doing this?"
],
[
"No importa.",
"没关系。",
"Never mind."
],
[
"Está casi vacío.",
"快用完了。",
"It's almost empty."
]
],
"q": [
[
"¿Qué haces mejor: escribir, dibujar o hablar?",
"你更擅长写、画还是说？",
"What are you best at: writing, drawing or talking?"
],
[
"Cuenta un trabajo de clase que te gustó.",
"讲一个你喜欢的课堂作业。",
"Tell me about a school project you liked."
]
],
"note": "poder + 动词原形：puedo escribir, puedes pegar, podemos jugar。"
},
{
"id": "delegadozab",
"b": "delegado",
"es": "Elegir delegado",
"zh": "竞选班长",
"ic": "1F5F3",
"who": "Pablo",
"goal": "说自己的想法",
"lv": "A2",
"t": [
{
"es": "¿Por qué quieres ser delegado?",
"zh": "你为什么想当班长？",
"en": "Why do you want to be class rep?"
},
{
"es": "Porque quiero mejorar el recreo.",
"zh": "因为我想改善课间。",
"en": "Because I want to improve break time.",
"w": [
[
"Porque quiero mejor el recreo.",
"动词是 mejorar。"
],
[
"Porque quiero mejoro el recreo.",
"quiero 后面用原形。"
]
]
},
{
"es": "¿Cómo?",
"zh": "怎么改？",
"en": "How?"
},
{
"es": "Voy a pedir más pelotas y más juegos.",
"zh": "我要申请更多的球和游戏。",
"en": "I'm going to ask for more balls and more games.",
"w": [
[
"Voy a preguntar más pelotas y más juegos.",
"“要东西”是 pedir。"
],
[
"Voy a perder más pelotas y más juegos.",
"perder 是“弄丢”！"
]
]
},
{
"es": "Me gusta. ¿Y qué más?",
"zh": "我喜欢。还有呢？",
"en": "I like it. And what else?"
},
{
"es": "Voy a escuchar a todos los compañeros.",
"zh": "我会听每个同学的意见。",
"en": "I'm going to listen to all my classmates.",
"w": [
[
"Voy a escuchar todos los compañeros.",
"听“人”要加 a。"
],
[
"Voy a escucho a todos los compañeros.",
"voy a 后面用原形。"
]
]
},
{
"es": "Muy bien. Tienes mi voto.",
"zh": "很好。我投你一票。",
"en": "Very good. You have my vote."
},
{
"es": "¡Gracias! Voy a trabajar mucho.",
"zh": "谢谢！我会很努力的。",
"en": "Thank you! I'm going to work hard.",
"w": [
[
"¡Gracias! Voy a trabajar muy.",
"动词后面用 mucho。"
],
[
"¡Gracias! Voy trabajar mucho.",
"少了 a：voy a。"
]
]
}
],
"e": [
[
"Porque quiero…",
"因为我想……",
"Because I want to…"
],
[
"Voy a pedir…",
"我要申请……",
"I'm going to ask for…"
],
[
"¿Y qué más?",
"还有呢？",
"And what else?"
],
[
"Tienes mi voto.",
"我投你。",
"You have my vote."
]
],
"q": [
[
"¿Qué quieres cambiar en tu colegio?",
"你想改变学校的什么？",
"What do you want to change at your school?"
],
[
"¿Quién es el delegado o la delegada de tu clase?",
"你们班的班长是谁？",
"Who's the class rep in your class?"
]
],
"note": "女生说 ser delegada。听音乐是 escuchar música，听某个人是 escuchar a alguien。"
},
{
"id": "debatezab",
"b": "debate",
"es": "¿Libro o tableta?",
"zh": "书好还是平板好",
"ic": "1F4F5",
"who": "El profesor",
"goal": "说喜欢哪一个",
"lv": "A2",
"t": [
{
"es": "¿Es mejor el libro o la tableta?",
"zh": "书好还是平板好？",
"en": "Which is better, a book or a tablet?"
},
{
"es": "Para mí, el libro es mejor.",
"zh": "我觉得书更好。",
"en": "For me, a book is better.",
"w": [
[
"Para mí, el libro es más bueno.",
"“更好”是 mejor。"
],
[
"Para yo, el libro es mejor.",
"para 后面用 mí。"
]
]
},
{
"es": "¿Por qué lo piensas?",
"zh": "你为什么这么想？",
"en": "Why do you think so?"
},
{
"es": "Porque no necesita batería.",
"zh": "因为它不需要电。",
"en": "Because it doesn't need a battery.",
"w": [
[
"Porque no necesito batería.",
"书“它需要”：necesita。"
],
[
"Porque no necesita bañera.",
"bañera 是浴缸，电池是 batería！"
]
]
},
{
"es": "Pero la tableta pesa menos.",
"zh": "可是平板更轻。",
"en": "But a tablet weighs less."
},
{
"es": "Es verdad, pero también es más cara.",
"zh": "对，但也更贵。",
"en": "That's true, but it's also more expensive.",
"w": [
[
"Es verdad, pero también es muy más cara.",
"“更”只用 más。"
],
[
"Es verdad, pero también es más caro.",
"tableta 是阴性：cara。"
]
]
},
{
"es": "Las dos cosas son útiles.",
"zh": "两样都有用。",
"en": "Both things are useful."
},
{
"es": "Sí, estoy de acuerdo.",
"zh": "对，我同意。",
"en": "Yes, I agree.",
"w": [
[
"Sí, soy de acuerdo.",
"固定说法用 estar：estoy de acuerdo。"
],
[
"Sí, estoy del acuerdo.",
"固定说 de acuerdo。"
]
]
}
],
"e": [
[
"Para mí, es mejor…",
"我觉得……更好。",
"For me, … is better."
],
[
"Estoy de acuerdo.",
"我同意。",
"I agree."
],
[
"No estoy de acuerdo.",
"我不同意。",
"I don't agree."
],
[
"Es más caro.",
"更贵。",
"It's more expensive."
]
],
"q": [
[
"¿Qué es mejor: el verano o el invierno?",
"夏天好还是冬天好？",
"Which is better: summer or winter?"
],
[
"¿Es mejor vivir en una casa o en un piso?",
"住独栋房好还是公寓好？",
"Is it better to live in a house or a flat?"
]
],
"note": "表达看法的三种开头：Para mí…, Creo que…, Pienso que…"
},
{
"id": "revistazab",
"b": "revista",
"es": "La entrevista",
"zh": "接受校刊采访",
"ic": "1F4F0",
"who": "El periodista",
"goal": "谈自己的爱好",
"lv": "A2",
"t": [
{
"es": "Hola. ¿Cuándo empezaste a tocar el piano?",
"zh": "你好。你什么时候开始弹钢琴的？",
"en": "Hello. When did you start playing the piano?"
},
{
"es": "Empecé con siete años.",
"zh": "我七岁开始的。",
"en": "I started when I was seven.",
"w": [
[
"Empezó con siete años.",
"“我开始”是 empecé。"
],
[
"Empecé en siete años.",
"“几岁的时候”用 con 或 a los。"
]
]
},
{
"es": "¿Cuántas horas tocas?",
"zh": "你弹几个小时？",
"en": "How many hours do you play?"
},
{
"es": "Toco una hora cada día.",
"zh": "我每天弹一小时。",
"en": "I play one hour every day.",
"w": [
[
"Juego una hora cada día.",
"弹乐器用 tocar。"
],
[
"Toco una hora cada días.",
"cada 后面用单数：día。"
]
]
},
{
"es": "¿Has dado conciertos?",
"zh": "你开过音乐会吗？",
"en": "Have you given concerts?"
},
{
"es": "Sí, toqué en el colegio en Navidad.",
"zh": "开过，圣诞节在学校弹过。",
"en": "Yes, I played at school at Christmas.",
"w": [
[
"Sí, tocó en el colegio en Navidad.",
"“我弹了”是 toqué。"
],
[
"Sí, toco en el colegio la Navidad pasada.",
"过去的事：toqué。"
]
]
},
{
"es": "¿Y qué quieres ser de mayor?",
"zh": "你长大想做什么？",
"en": "And what do you want to be when you grow up?"
},
{
"es": "Quiero ser músico o cocinero.",
"zh": "我想当音乐家或厨师。",
"en": "I want to be a musician or a cook.",
"w": [
[
"Quiero estar músico o cocinero.",
"说职业用 ser。"
],
[
"Quiero ser música o cocina.",
"música 是音乐，cocina 是厨房。"
]
]
}
],
"e": [
[
"Empecé con siete años.",
"我七岁开始的。",
"I started when I was seven."
],
[
"Cada día.",
"每天。",
"Every day."
],
[
"De mayor quiero ser…",
"长大我想当……",
"When I grow up I want to be…"
],
[
"Toco el piano.",
"我弹钢琴。",
"I play the piano."
]
],
"q": [
[
"¿Qué aficiones tienes? ¿Cuándo empezaste?",
"你有什么爱好？什么时候开始的？",
"What hobbies do you have? When did you start?"
],
[
"¿Qué quieres ser de mayor? ¿Por qué?",
"你长大想当什么？为什么？",
"What do you want to be when you grow up? Why?"
]
],
"note": "玩球和游戏用 jugar a，弹乐器用 tocar：juego al tenis, toco el piano。"
},
{
"id": "teatrozab",
"b": "teatro",
"es": "La obra de teatro",
"zh": "学校演出",
"ic": "1F39F",
"who": "El director",
"goal": "准备演出",
"lv": "A2",
"t": [
{
"es": "¿Qué papel tienes en la obra?",
"zh": "你在剧里演什么？",
"en": "What part do you have in the play?"
},
{
"es": "Soy el lobo. Es el papel más divertido.",
"zh": "我演狼。这是最好玩的角色。",
"en": "I'm the wolf. It's the most fun part.",
"w": [
[
"Soy el lobo. Es la papel más divertida.",
"papel 是阳性：el。"
],
[
"Soy el globo. Es el papel más divertido.",
"globo 是气球，狼是 lobo！"
]
]
},
{
"es": "¿Te sabes el texto?",
"zh": "台词会背了吗？",
"en": "Do you know your lines?"
},
{
"es": "Casi todo. Lo practico cada noche.",
"zh": "差不多了。我每天晚上练。",
"en": "Almost all of it. I practise it every night.",
"w": [
[
"Casi todo. La practico cada noche.",
"texto 是阳性：lo。"
],
[
"Casi todo. Lo practico cada noches.",
"cada 后面用单数。"
]
]
},
{
"es": "¿Quién va a venir a verte?",
"zh": "谁会来看你？",
"en": "Who's going to come and see you?"
},
{
"es": "Toda mi familia. ¡Qué nervios!",
"zh": "全家人。好紧张！",
"en": "My whole family. I'm so nervous!",
"w": [
[
"Todo mi familia. ¡Qué nervios!",
"familia 是阴性：toda。"
],
[
"Toda mi familia. ¡Qué nieves!",
"nieves 是雪，紧张是 nervios。"
]
]
},
{
"es": "Calma, lo vas a hacer genial.",
"zh": "别紧张，你会演得很棒的。",
"en": "Relax, you're going to be great."
},
{
"es": "Gracias. ¿Me ayudas con la máscara?",
"zh": "谢谢。能帮我戴面具吗？",
"en": "Thank you. Can you help me with the mask?",
"w": [
[
"Gracias. ¿Me ayudas con la mascota?",
"mascota 是宠物，面具是 máscara。"
],
[
"Gracias. ¿Me ayudas con el máscara?",
"máscara 是阴性：la。"
]
]
}
],
"e": [
[
"Soy el lobo.",
"我演狼。",
"I'm the wolf."
],
[
"¡Qué nervios!",
"好紧张！",
"I'm so nervous!"
],
[
"Lo practico cada noche.",
"我每天晚上练。",
"I practise it every night."
],
[
"Lo vas a hacer genial.",
"你会做得很棒。",
"You're going to be great."
]
],
"q": [
[
"¿Te pones nervioso cuando hablas en público?",
"当众说话你会紧张吗？",
"Do you get nervous when you speak in public?"
],
[
"¿Qué personaje de cuento quieres ser?",
"你想演哪个童话人物？",
"Which fairy-tale character do you want to be?"
]
],
"note": "el papel 有两个意思：“纸”和“角色”。"
},
{
"id": "cenazab",
"b": "cena",
"es": "Cena en casa de un amigo",
"zh": "去朋友家吃饭",
"ic": "1F373",
"who": "El padre de Pablo",
"goal": "做客吃饭",
"lv": "A2",
"t": [
{
"es": "¿Has probado el gazpacho alguna vez?",
"zh": "你尝过西班牙冷汤吗？",
"en": "Have you ever tried gazpacho?"
},
{
"es": "No, nunca. ¿Qué es?",
"zh": "没有，从来没有。是什么？",
"en": "No, never. What is it?",
"w": [
[
"No, siempre. ¿Qué es?",
"“从来没有”是 nunca。"
],
[
"No, nunca. ¿Quién es?",
"问东西用 qué。"
]
]
},
{
"es": "Es una sopa fría de tomate.",
"zh": "是一种番茄冷汤。",
"en": "It's a cold tomato soup."
},
{
"es": "¡Qué curioso! En mi casa la sopa es caliente.",
"zh": "真有意思！我家的汤是热的。",
"en": "How interesting! At home soup is hot.",
"w": [
[
"¡Qué curioso! En mi casa la sopa es calor.",
"形容词是 caliente。"
],
[
"¡Qué curiosa! En mi casa el sopa es caliente.",
"sopa 是阴性：la。"
]
]
},
{
"es": "Pruébalo. ¿Te gusta?",
"zh": "尝尝。喜欢吗？",
"en": "Try it. Do you like it?"
},
{
"es": "Sí, está más bueno que el zumo de tomate.",
"zh": "喜欢，比番茄汁好喝。",
"en": "Yes, it's nicer than tomato juice.",
"w": [
[
"Sí, está más bueno de el zumo de tomate.",
"“比”用 que。"
],
[
"Sí, es más buena que el zumo de tomate.",
"说味道用 está bueno。"
]
]
},
{
"es": "¿Quieres un poco más?",
"zh": "再来一点吗？",
"en": "Do you want a bit more?"
},
{
"es": "No, gracias. Ya he comido mucho.",
"zh": "不用，谢谢。我已经吃了很多了。",
"en": "No, thank you. I've already eaten a lot.",
"w": [
[
"No, gracias. Ya he comida mucho.",
"he 后面的分词不变：comido。"
],
[
"No, gracias. Ya he comido muy.",
"动词后面用 mucho。"
]
]
}
],
"e": [
[
"¿Has probado…?",
"你尝过……吗？",
"Have you tried…?"
],
[
"Nunca.",
"从来没有。",
"Never."
],
[
"Está muy bueno.",
"很好吃。",
"It's very nice."
],
[
"Ya he comido mucho.",
"我已经吃了很多了。",
"I've already eaten a lot."
]
],
"q": [
[
"¿Qué comida rara has probado?",
"你尝过什么奇怪的食物？",
"What strange food have you tried?"
],
[
"¿Qué comida de tu país quieres enseñar a un amigo?",
"你想给朋友介绍你们国家的什么菜？",
"What food from your country do you want to show a friend?"
]
],
"note": "gazpacho 是夏天喝的番茄冷汤，放在冰箱里冰过才好喝。"
},
{
"id": "pantallaszab",
"b": "pantallas",
"es": "Negociar en casa",
"zh": "和爸爸讲条件",
"ic": "1F3AE",
"who": "Papá",
"goal": "讨价还价",
"lv": "A2",
"t": [
{
"es": "Apaga la tele, que es tarde.",
"zh": "把电视关了，很晚了。",
"en": "Turn off the TV, it's late."
},
{
"es": "Espera, papá, está terminando.",
"zh": "等一下，爸爸，快完了。",
"en": "Wait, Dad, it's finishing.",
"w": [
[
"Espera, papá, está terminar.",
"está + -ndo：terminando。"
],
[
"Espera, papá, es terminando.",
"“正在”用 está。"
]
]
},
{
"es": "¿Cuántos capítulos has visto?",
"zh": "你看了几集？",
"en": "How many episodes have you watched?"
},
{
"es": "Solo dos. Son muy cortos.",
"zh": "只有两集。很短的。",
"en": "Only two. They're very short.",
"w": [
[
"Solo dos. Son muy cortas.",
"capítulos 是阳性：cortos。"
],
[
"Sola dos. Son muy cortos.",
"“只”是 solo。"
]
]
},
{
"es": "Mañana hay colegio.",
"zh": "明天要上学。",
"en": "There's school tomorrow."
},
{
"es": "Ya lo sé. ¿Puedo leer un poco en la cama?",
"zh": "我知道。我可以在床上看会儿书吗？",
"en": "I know. Can I read in bed for a bit?",
"w": [
[
"Ya lo conozco. ¿Puedo leer un poco en la cama?",
"“我知道”是 lo sé。"
],
[
"Ya lo sé. ¿Puedo leo un poco en la cama?",
"puedo 后面用原形。"
]
]
},
{
"es": "Eso sí. Quince minutos.",
"zh": "这个可以。十五分钟。",
"en": "That's fine. Fifteen minutes."
},
{
"es": "Gracias. Buenas noches, papá.",
"zh": "谢谢。晚安，爸爸。",
"en": "Thanks. Good night, Dad.",
"w": [
[
"Gracias. Buenas noche, papá.",
"固定说复数：buenas noches。"
],
[
"Gracias. Buenos días, papá.",
"睡觉前说 buenas noches。"
]
]
}
],
"e": [
[
"Está terminando.",
"快结束了。",
"It's finishing."
],
[
"Ya lo sé.",
"我知道。",
"I know."
],
[
"¿Puedo leer un poco?",
"我可以看会儿书吗？",
"Can I read for a bit?"
],
[
"Solo dos.",
"只有两个。",
"Only two."
]
],
"q": [
[
"¿Cuántas horas ves la tele al día?",
"你每天看几小时电视？",
"How many hours a day do you watch TV?"
],
[
"¿Qué haces antes de dormir?",
"睡觉前你做什么？",
"What do you do before you go to sleep?"
]
],
"note": "estar + -ndo 是“正在做”：estoy leyendo, estás viendo, está terminando。"
},
{
"id": "habitacionzab",
"b": "habitacion",
"es": "Ordenar la habitación",
"zh": "收拾房间",
"ic": "1F9F9",
"who": "Papá",
"goal": "整理东西",
"lv": "A2",
"t": [
{
"es": "¿Has ordenado tu habitación?",
"zh": "你收拾房间了吗？",
"en": "Have you tidied your room?"
},
{
"es": "Sí, he guardado toda la ropa.",
"zh": "收拾了，我把衣服都放好了。",
"en": "Yes, I've put away all my clothes.",
"w": [
[
"Sí, he guardado todo la ropa.",
"ropa 是阴性：toda。"
],
[
"Sí, he guardar toda la ropa.",
"he 后面用分词。"
]
]
},
{
"es": "¿Y qué hace esta caja aquí?",
"zh": "那这个箱子怎么在这儿？",
"en": "And what's this box doing here?"
},
{
"es": "Son juguetes viejos. Ya no los uso.",
"zh": "是旧玩具，我不玩了。",
"en": "They're old toys. I don't use them any more.",
"w": [
[
"Son juguetes viejos. Todavía no los uso.",
"“不再”是 ya no。"
],
[
"Son juguetes viejos. Ya no las uso.",
"juguetes 是阳性：los。"
]
]
},
{
"es": "Podemos dárselos a tu primo.",
"zh": "我们可以给你表弟。",
"en": "We can give them to your cousin."
},
{
"es": "Buena idea. A él le van a gustar.",
"zh": "好主意。他会喜欢的。",
"en": "Good idea. He's going to like them.",
"w": [
[
"Buena idea. A él lo van a gustar.",
"gustar 用 le。"
],
[
"Buena idea. A él le va a gustar los juguetes.",
"复数：le van a gustar。"
]
]
},
{
"es": "¿Este oso también?",
"zh": "这只熊也给？",
"en": "This teddy bear too?"
},
{
"es": "¡No! El oso duerme conmigo.",
"zh": "不行！熊要和我睡。",
"en": "No! The bear sleeps with me.",
"w": [
[
"¡No! El oso duerme con mí.",
"“和我”是 conmigo。"
],
[
"¡No! El oso duermo conmigo.",
"熊“它睡”：duerme。"
]
]
}
],
"e": [
[
"Ya no los uso.",
"我不用了。",
"I don't use them any more."
],
[
"He guardado la ropa.",
"我把衣服放好了。",
"I've put away my clothes."
],
[
"Buena idea.",
"好主意。",
"Good idea."
],
[
"Duerme conmigo.",
"和我一起睡。",
"It sleeps with me."
]
],
"q": [
[
"¿Qué juguetes ya no usas?",
"哪些玩具你不玩了？",
"Which toys don't you use any more?"
],
[
"¿Con qué frecuencia ordenas tu habitación?",
"你多久收拾一次房间？",
"How often do you tidy your room?"
]
],
"note": "和我 conmigo，和你 contigo，和他/她 con él, con ella。"
},
{
"id": "hermanozab",
"b": "hermano",
"es": "¿Dónde está mi pelota?",
"zh": "弟弟的球不见了",
"ic": "1F4FA",
"who": "El hermano",
"goal": "分东西、讲道理",
"lv": "A2",
"t": [
{
"es": "¿Has cogido mi pelota?",
"zh": "你拿了我的球吗？",
"en": "Have you taken my ball?"
},
{
"es": "No, yo no la he visto.",
"zh": "没有，我没看见。",
"en": "No, I haven't seen it.",
"w": [
[
"No, yo no lo he visto.",
"pelota 是阴性：la。"
],
[
"No, yo no la he veído.",
"ver 的分词是 visto。"
]
]
},
{
"es": "¡Está en tu habitación!",
"zh": "在你的房间里！",
"en": "It's in your room!"
},
{
"es": "¡Ah, sí! La usé ayer. Perdona.",
"zh": "啊，对！我昨天用过。对不起。",
"en": "Oh, yes! I used it yesterday. Sorry.",
"w": [
[
"¡Ah, sí! La usó ayer. Perdona.",
"“我用了”是 usé。"
],
[
"¡Ah, sí! La uso ayer. Perdona.",
"昨天：usé。"
]
]
},
{
"es": "La próxima vez, pregunta antes.",
"zh": "下次先问我。",
"en": "Next time, ask first."
},
{
"es": "Vale. ¿Jugamos juntos ahora?",
"zh": "好。我们现在一起玩吧？",
"en": "OK. Shall we play together now?",
"w": [
[
"Vale. ¿Jugamos junto ahora?",
"两个人：juntos。"
],
[
"Vale. ¿Jugamos juntos ayer?",
"现在：ahora。"
]
]
},
{
"es": "Bueno, pero yo soy el portero.",
"zh": "行，不过我当守门员。",
"en": "All right, but I'm the goalkeeper."
},
{
"es": "Está bien. Yo tiro mejor que tú.",
"zh": "好。我射门比你厉害。",
"en": "Fine. I shoot better than you.",
"w": [
[
"Está bien. Yo tiro más bien que tú.",
"“更好”是 mejor。"
],
[
"Está bien. Yo tiro mejor que te.",
"que 后面用 tú。"
]
]
}
],
"e": [
[
"No la he visto.",
"我没看见它。",
"I haven't seen it."
],
[
"La próxima vez…",
"下次……",
"Next time…"
],
[
"Pregunta antes.",
"先问一下。",
"Ask first."
],
[
"Soy el portero.",
"我当守门员。",
"I'm the goalkeeper."
]
],
"q": [
[
"¿Qué cosas compartes en casa?",
"在家你和别人分享什么？",
"What things do you share at home?"
],
[
"¿Quién es mayor en tu familia, tú o tus hermanos?",
"你们家谁大，你还是兄弟姐妹？",
"Who's older in your family, you or your brothers and sisters?"
]
],
"note": "la próxima vez 下一次，la última vez 上一次，otra vez 再一次。"
},
{
"id": "perrozab",
"b": "perro",
"es": "Cuidar al perro",
"zh": "照顾小狗",
"ic": "1F415",
"who": "Papá",
"goal": "照顾宠物",
"lv": "A2",
"t": [
{
"es": "¿Quién saca al perro hoy?",
"zh": "今天谁去遛狗？",
"en": "Who's walking the dog today?"
},
{
"es": "Yo lo saqué esta mañana.",
"zh": "我今天早上遛过了。",
"en": "I walked it this morning.",
"w": [
[
"Yo lo sacó esta mañana.",
"“我”是 saqué。"
],
[
"Yo la saqué esta mañana.",
"perro 是阳性：lo。"
]
]
},
{
"es": "¿Ha comido ya?",
"zh": "它吃了吗？",
"en": "Has it eaten yet?"
},
{
"es": "No, su plato está vacío.",
"zh": "没有，它的盘子是空的。",
"en": "No, its bowl is empty.",
"w": [
[
"No, su plato está vacía.",
"plato 是阳性：vacío。"
],
[
"No, su plato es vacío.",
"状态用 está。"
]
]
},
{
"es": "¿Le das tú la comida?",
"zh": "你给它喂食好吗？",
"en": "Will you give it its food?"
},
{
"es": "Sí. ¿Dónde está la bolsa del pienso?",
"zh": "好。狗粮袋在哪儿？",
"en": "Yes. Where's the bag of dog food?",
"w": [
[
"Sí. ¿Dónde está el bolsa del pienso?",
"bolsa 是阴性：la。"
],
[
"Sí. ¿Dónde es la bolsa del pienso?",
"位置用 está。"
]
]
},
{
"es": "En el armario de la cocina.",
"zh": "在厨房柜子里。",
"en": "In the kitchen cupboard."
},
{
"es": "¡Mira qué contento está! Mueve la cola.",
"zh": "看它多高兴！在摇尾巴。",
"en": "Look how happy it is! It's wagging its tail.",
"w": [
[
"¡Mira qué contento es! Mueve la cola.",
"心情用 está。"
],
[
"¡Mira qué contento está! Mueve el cola.",
"cola 是阴性：la。"
]
]
}
],
"e": [
[
"Sacar al perro.",
"遛狗。",
"To walk the dog."
],
[
"¿Ha comido ya?",
"它吃了吗？",
"Has it eaten yet?"
],
[
"Mueve la cola.",
"它在摇尾巴。",
"It's wagging its tail."
],
[
"Está muy contento.",
"它很高兴。",
"It's very happy."
]
],
"q": [
[
"¿Qué hay que hacer para cuidar a un perro?",
"照顾一只狗要做什么？",
"What do you have to do to look after a dog?"
],
[
"¿Prefieres los perros o los gatos? ¿Por qué?",
"你喜欢狗还是猫？为什么？",
"Do you prefer dogs or cats? Why?"
]
],
"note": "pienso 有两个意思：“我想”和“宠物饲料”。"
},
{
"id": "enfermozab",
"b": "enfermo",
"es": "Malo en casa",
"zh": "生病在家",
"ic": "1F912",
"who": "Papá",
"goal": "说症状",
"lv": "A2",
"t": [
{
"es": "¿Cómo estás hoy?",
"zh": "你今天怎么样？",
"en": "How are you today?"
},
{
"es": "Un poco mejor, pero todavía tengo tos.",
"zh": "好一点，但还在咳嗽。",
"en": "A bit better, but I still have a cough.",
"w": [
[
"Un poco mejor, pero ya no tengo tos.",
"“还有”是 todavía。"
],
[
"Un poco mejor, pero todavía soy tos.",
"“咳嗽”用 tengo tos。"
]
]
},
{
"es": "¿Has dormido bien?",
"zh": "睡得好吗？",
"en": "Did you sleep well?"
},
{
"es": "No, me desperté tres veces.",
"zh": "不好，我醒了三次。",
"en": "No, I woke up three times.",
"w": [
[
"No, me despertó tres veces.",
"“我醒了”是 me desperté。"
],
[
"No, me desperté tres vez.",
"三次：veces。"
]
]
},
{
"es": "Hoy no vas a ir al colegio.",
"zh": "今天你不去上学了。",
"en": "You're not going to school today."
},
{
"es": "¿Puedo ver una película en el sofá?",
"zh": "我可以在沙发上看电影吗？",
"en": "Can I watch a film on the sofa?",
"w": [
[
"¿Puedo ver una película en la sopa?",
"sopa 是汤，沙发是 sofá！"
],
[
"¿Puedo veo una película en el sofá?",
"puedo 后面用原形。"
]
]
},
{
"es": "Sí, pero primero bebe esta infusión.",
"zh": "可以，但先把这杯热茶喝了。",
"en": "Yes, but first drink this herbal tea."
},
{
"es": "Está muy caliente. Voy a esperar un poco.",
"zh": "好烫。我等一会儿。",
"en": "It's very hot. I'm going to wait a bit.",
"w": [
[
"Está muy caliente. Voy a espero un poco.",
"voy a 后面用原形。"
],
[
"Es muy caliente ahora. Voy a esperar un poco.",
"现在的状态用 está。"
]
]
}
],
"e": [
[
"Tengo tos.",
"我咳嗽。",
"I have a cough."
],
[
"Estoy mejor.",
"我好一点了。",
"I'm better."
],
[
"Todavía…",
"还……",
"Still…"
],
[
"Me desperté tres veces.",
"我醒了三次。",
"I woke up three times."
]
],
"q": [
[
"¿Cuándo estuviste malo la última vez?",
"你上次生病是什么时候？",
"When were you last ill?"
],
[
"¿Qué bebes o comes cuando estás malo?",
"生病时你喝什么、吃什么？",
"What do you drink or eat when you're ill?"
]
],
"note": "生病：tengo tos 咳嗽，tengo fiebre 发烧，tengo mocos 流鼻涕。不舒服要告诉大人。"
},
{
"id": "llamarzab",
"b": "llamar",
"es": "Llamar al abuelo",
"zh": "给爷爷打电话",
"ic": "1F4DE",
"who": "El abuelo",
"goal": "讲这个星期",
"lv": "A2",
"t": [
{
"es": "¡Hola, cariño! ¿Qué has hecho esta semana?",
"zh": "宝贝你好！这个星期做了什么？",
"en": "Hello, sweetheart! What have you done this week?"
},
{
"es": "He ganado un partido de bádminton.",
"zh": "我赢了一场羽毛球比赛。",
"en": "I won a badminton match.",
"w": [
[
"He gané un partido de bádminton.",
"he 后面用分词：ganado。"
],
[
"Ha ganado un partido de bádminton.",
"“我”是 he。"
]
]
},
{
"es": "¡Enhorabuena! ¿Y el colegio?",
"zh": "恭喜！学校呢？",
"en": "Congratulations! And school?"
},
{
"es": "Bien. He sacado un nueve en Ciencias.",
"zh": "很好。科学得了九分。",
"en": "Good. I got a nine in science.",
"w": [
[
"Bien. He sacado un nuevo en Ciencias.",
"nuevo 是“新的”，九是 nueve。"
],
[
"Bien. He sacado una nueve en Ciencias.",
"分数用阳性：un nueve。"
]
]
},
{
"es": "¡Qué orgulloso estoy!",
"zh": "我真为你骄傲！",
"en": "I'm so proud!"
},
{
"es": "¿Y tú, abuelo? ¿Has salido a pasear?",
"zh": "爷爷你呢？出去散步了吗？",
"en": "And you, Grandpa? Have you been out for a walk?",
"w": [
[
"¿Y tú, abuelo? ¿Has salir a pasear?",
"has 后面用分词：salido。"
],
[
"¿Y tú, abuelo? ¿Has salido a pescar?",
"pescar 是钓鱼，散步是 pasear。"
]
]
},
{
"es": "Sí, todos los días.",
"zh": "对，每天都去。",
"en": "Yes, every day."
},
{
"es": "Muy bien. Te llamo el domingo.",
"zh": "很好。我星期天给你打电话。",
"en": "Very good. I'll call you on Sunday.",
"w": [
[
"Muy bien. Me llamo el domingo.",
"me llamo 是“我叫（名字）”！"
],
[
"Muy bien. Te llamo en domingo.",
"说哪天用 el。"
]
]
}
],
"e": [
[
"Esta semana he…",
"这个星期我……了",
"This week I have…"
],
[
"He sacado un nueve.",
"我得了九分。",
"I got a nine."
],
[
"¡Enhorabuena!",
"恭喜！",
"Congratulations!"
],
[
"Te llamo el domingo.",
"我星期天给你打电话。",
"I'll call you on Sunday."
]
],
"q": [
[
"¿Qué has hecho esta semana?",
"这个星期你做了什么？",
"What have you done this week?"
],
[
"¿Con qué frecuencia hablas con tus abuelos?",
"你多久和爷爷奶奶说一次话？",
"How often do you talk to your grandparents?"
]
],
"note": "esta semana, hoy, este año 常和 he + 分词 一起用；ayer 用 hice, fui, gané。"
},
{
"id": "paquetezab",
"b": "paquete",
"es": "Llega un paquete",
"zh": "收快递",
"ic": "1F4E6",
"who": "El repartidor",
"goal": "收包裹、转告",
"lv": "A2",
"t": [
{
"es": "Buenos días. ¿Vive aquí la señora López?",
"zh": "早上好。López 女士住这儿吗？",
"en": "Good morning. Does Mrs López live here?"
},
{
"es": "Sí, es mi madre, pero ha salido.",
"zh": "对，是我妈妈，不过她出去了。",
"en": "Yes, she's my mother, but she's gone out.",
"w": [
[
"Sí, es mi madre, pero ha salida.",
"分词不变：salido。"
],
[
"Sí, es mi madre, pero he salido.",
"说妈妈：ha。"
]
]
},
{
"es": "¿A qué hora vuelve?",
"zh": "她几点回来？",
"en": "What time is she back?"
},
{
"es": "A las dos. Pero mi padre está en casa.",
"zh": "两点。不过我爸爸在家。",
"en": "At two. But my dad's at home.",
"w": [
[
"A las dos. Pero mi padre es en casa.",
"在哪里用 está。"
],
[
"A la dos. Pero mi padre está en casa.",
"两点：a las dos。"
]
]
},
{
"es": "¿Lo puedes llamar?",
"zh": "你能叫他吗？",
"en": "Can you call him?"
},
{
"es": "Claro. ¡Papá, es el cartero!",
"zh": "当然。爸爸，是邮递员！",
"en": "Of course. Dad, it's the postman!",
"w": [
[
"Claro. ¡Papá, es la cartera!",
"la cartera 是钱包或女邮递员。"
],
[
"Claro. ¡Papá, es el carnicero!",
"carnicero 是卖肉的。"
]
]
},
{
"es": "Gracias. Tiene que firmar aquí.",
"zh": "谢谢。请他在这儿签名。",
"en": "Thank you. He has to sign here."
},
{
"es": "¡Creo que es mi regalo de cumpleaños!",
"zh": "我觉得这是我的生日礼物！",
"en": "I think it's my birthday present!",
"w": [
[
"¡Creo que está mi regalo de cumpleaños!",
"说是什么用 es。"
],
[
"¡Creo que es mi regalo en cumpleaños!",
"生日礼物是 regalo de cumpleaños。"
]
]
}
],
"e": [
[
"Ha salido.",
"他（她）出去了。",
"He (she) has gone out."
],
[
"Vuelve a las dos.",
"两点回来。",
"He (she) is back at two."
],
[
"Un momento, lo llamo.",
"等一下，我叫他。",
"One moment, I'll call him."
],
[
"Tiene que firmar aquí.",
"他得在这儿签名。",
"He has to sign here."
]
],
"q": [
[
"¿Qué haces cuando llaman a la puerta?",
"有人敲门时你怎么做？",
"What do you do when someone knocks at the door?"
],
[
"¿Qué regalo de cumpleaños te gustó más?",
"你最喜欢哪个生日礼物？",
"Which birthday present did you like most?"
]
],
"note": "陌生人敲门时，先叫大人来。salir 出去，volver 回来，entrar 进来。"
},
{
"id": "metrozab",
"b": "metro",
"es": "En el metro de Madrid",
"zh": "看地铁图",
"ic": "1F687",
"who": "Pablo",
"goal": "看地铁图",
"lv": "A2",
"t": [
{
"es": "¿Sabes ir al zoo en metro?",
"zh": "你知道坐地铁怎么去动物园吗？",
"en": "Do you know how to get to the zoo by metro?"
},
{
"es": "Creo que sí. Vamos a mirar el plano.",
"zh": "我想知道。我们看看地图。",
"en": "I think so. Let's look at the map.",
"w": [
[
"Creo que si. Vamos a mirar el plano.",
"“是”要有重音：sí。"
],
[
"Creo que sí. Vamos a mirar la plancha.",
"plancha 是熨斗，地图是 plano。"
]
]
},
{
"es": "Estamos en Sol, línea tres.",
"zh": "我们在太阳门，三号线。",
"en": "We're at Sol, line three."
},
{
"es": "Tenemos que cambiar en Plaza de España.",
"zh": "我们得在西班牙广场换乘。",
"en": "We have to change at Plaza de España.",
"w": [
[
"Tenemos cambiar en Plaza de España.",
"“得”是 tenemos que。"
],
[
"Tenemos que cambiamos en Plaza de España.",
"后面用原形：cambiar。"
]
]
},
{
"es": "¿Y después?",
"zh": "然后呢？",
"en": "And then?"
},
{
"es": "Después cogemos la línea diez hasta Casa de Campo.",
"zh": "然后坐十号线到 Casa de Campo。",
"en": "Then we take line ten to Casa de Campo.",
"w": [
[
"Después cogemos la línea diez desde Casa de Campo.",
"“坐到”是 hasta。"
],
[
"Después cogimos la línea diez hasta Casa de Campo.",
"还没坐：cogemos。"
]
]
},
{
"es": "¡Qué bien lees el plano!",
"zh": "你真会看地图！",
"en": "You read the map so well!"
},
{
"es": "Gracias. En el metro nunca me pierdo.",
"zh": "谢谢。坐地铁我从不迷路。",
"en": "Thanks. I never get lost on the metro.",
"w": [
[
"Gracias. En el metro nunca me pierde.",
"“我迷路”是 me pierdo。"
],
[
"Gracias. En el metro nunca pierdo.",
"“迷路”要有 me。"
]
]
}
],
"e": [
[
"Creo que sí.",
"我想是的。",
"I think so."
],
[
"Creo que no.",
"我想不是。",
"I don't think so."
],
[
"Tenemos que cambiar.",
"我们得换乘。",
"We have to change."
],
[
"Hasta… Desde…",
"到……从……",
"To… From…"
]
],
"q": [
[
"¿Cómo vas a casa de tu mejor amigo?",
"你怎么去最好朋友的家？",
"How do you get to your best friend's house?"
],
[
"¿Te has perdido alguna vez?",
"你迷过路吗？",
"Have you ever got lost?"
]
],
"note": "先后顺序：primero 首先，después 然后，luego 接着，al final 最后。"
},
{
"id": "trenzab",
"b": "tren",
"es": "La estación",
"zh": "买去塞维利亚的票",
"ic": "1F686",
"who": "El empleado",
"goal": "买票、问时间",
"lv": "A2",
"t": [
{
"es": "Buenos días. ¿En qué puedo ayudarte?",
"zh": "早上好。需要什么帮助？",
"en": "Good morning. How can I help you?"
},
{
"es": "Quería dos billetes para Sevilla.",
"zh": "我想要两张去塞维利亚的票。",
"en": "I'd like two tickets to Seville.",
"w": [
[
"Quería dos billetes por Sevilla.",
"目的地用 para。"
],
[
"Quería dos billetes para Servilleta.",
"servilleta 是餐巾纸！"
]
]
},
{
"es": "¿De ida y vuelta?",
"zh": "往返票吗？",
"en": "Return tickets?"
},
{
"es": "No, solo de ida.",
"zh": "不，只要单程。",
"en": "No, just one way.",
"w": [
[
"No, solo de vida.",
"vida 是生活，单程是 ida。"
],
[
"No, sola de ida.",
"“只”是 solo。"
]
]
},
{
"es": "Hay uno a las diez y otro a las doce.",
"zh": "十点有一班，十二点有一班。",
"en": "There's one at ten and another at twelve."
},
{
"es": "¿Cuál es más barato?",
"zh": "哪个更便宜？",
"en": "Which is cheaper?",
"w": [
[
"¿Cuál es más barata?",
"tren 是阳性：barato。"
],
[
"¿Cuál es muy barato que otro?",
"“更便宜”是 más barato。"
]
]
},
{
"es": "El de las doce cuesta menos.",
"zh": "十二点那班便宜。",
"en": "The twelve o'clock one costs less."
},
{
"es": "Entonces, ese. ¿De qué vía sale?",
"zh": "那就那班。从几号站台出发？",
"en": "Then that one. Which platform does it leave from?",
"w": [
[
"Entonces, esa. ¿De qué vía sale?",
"tren 是阳性：ese。"
],
[
"Entonces, ese. ¿De qué vía salgo?",
"火车“它出发”：sale。"
]
]
}
],
"e": [
[
"De ida y vuelta.",
"往返。",
"Return."
],
[
"Solo de ida.",
"单程。",
"One way."
],
[
"¿Cuál es más barato?",
"哪个更便宜？",
"Which is cheaper?"
],
[
"¿De qué vía sale?",
"从几号站台出发？",
"Which platform does it leave from?"
]
],
"q": [
[
"¿Qué ciudades de España conoces?",
"你知道西班牙哪些城市？",
"What Spanish cities do you know?"
],
[
"¿Qué es más rápido: el tren o el autobús?",
"火车和公交车哪个更快？",
"Which is faster: the train or the bus?"
]
],
"note": "便宜 barato，贵 caro。más barato que 比……便宜。"
},
{
"id": "taxizab",
"b": "taxi",
"es": "En el taxi",
"zh": "坐出租车",
"ic": "1F695",
"who": "El taxista",
"goal": "聊天、说地址",
"lv": "A2",
"t": [
{
"es": "¡Buenas! ¿A dónde os llevo?",
"zh": "你们好！送你们去哪儿？",
"en": "Hello! Where can I take you?"
},
{
"es": "Al estadio, por favor. Vamos a un partido.",
"zh": "去体育场，谢谢。我们去看比赛。",
"en": "To the stadium, please. We're going to a match.",
"w": [
[
"Al estado, por favor. Vamos a un partido.",
"estado 是“状态、州”，体育场是 estadio。"
],
[
"A la estadio, por favor. Vamos a un partido.",
"estadio 是阳性：al。"
]
]
},
{
"es": "¡Qué bien! ¿Es la primera vez?",
"zh": "太好了！是第一次吗？",
"en": "Great! Is it your first time?"
},
{
"es": "No, ya fui el año pasado.",
"zh": "不是，我去年去过了。",
"en": "No, I went last year.",
"w": [
[
"No, ya voy el año pasado.",
"去年：fui。"
],
[
"No, ya fui el año que viene.",
"el año que viene 是明年。"
]
]
},
{
"es": "Hoy hay muchos coches.",
"zh": "今天车很多。",
"en": "There are a lot of cars today."
},
{
"es": "¿Vamos a llegar a tiempo?",
"zh": "我们能准时到吗？",
"en": "Are we going to get there on time?",
"w": [
[
"¿Vamos a llegar al tiempo?",
"“准时”是 a tiempo。"
],
[
"¿Vamos a llegamos a tiempo?",
"vamos a 后面用原形。"
]
]
},
{
"es": "Sí, no os preocupéis.",
"zh": "能，别担心。",
"en": "Yes, don't worry."
},
{
"es": "Pare aquí, por favor. Ya veo la puerta.",
"zh": "请停在这儿。我看到大门了。",
"en": "Stop here, please. I can see the gate.",
"w": [
[
"Para aquí, por favor. Ya veo la puerta.",
"对司机客气地说：pare。"
],
[
"Pare aquí, por favor. Ya veo la puerto.",
"puerto 是港口，门是 puerta。"
]
]
}
],
"e": [
[
"Vamos a llegar a tiempo.",
"我们会准时到。",
"We're going to get there on time."
],
[
"Pare aquí, por favor.",
"请停在这儿。",
"Stop here, please."
],
[
"El año pasado.",
"去年。",
"Last year."
],
[
"Hay muchos coches.",
"车很多。",
"There are a lot of cars."
]
],
"q": [
[
"¿Cuándo fuiste en taxi la última vez?",
"你上次坐出租车是什么时候？",
"When did you last go by taxi?"
],
[
"¿Has estado en un estadio? ¿Cómo es?",
"你去过体育场吗？是什么样的？",
"Have you been to a stadium? What's it like?"
]
],
"note": "el año pasado 去年，este año 今年，el año que viene 明年。"
},
{
"id": "avionzab",
"b": "avion",
"es": "En el aeropuerto",
"zh": "在机场",
"ic": "2708",
"who": "El tío",
"goal": "坐飞机",
"lv": "A2",
"t": [
{
"es": "¿Es tu maleta esta?",
"zh": "这是你的箱子吗？",
"en": "Is this your suitcase?"
},
{
"es": "No, la mía es la azul.",
"zh": "不是，我的是蓝色的。",
"en": "No, mine is the blue one.",
"w": [
[
"No, la mi es la azul.",
"单独说“我的”：la mía。"
],
[
"No, el mío es el azul.",
"maleta 是阴性：la mía。"
]
]
},
{
"es": "Pesa mucho. ¿Qué llevas dentro?",
"zh": "好重。里面装了什么？",
"en": "It's very heavy. What have you got in it?"
},
{
"es": "Regalos para mis abuelos y algunos libros.",
"zh": "给爷爷奶奶的礼物和几本书。",
"en": "Presents for my grandparents and some books.",
"w": [
[
"Regalos para mis abuelos y algunas libros.",
"libros 是阳性：algunos。"
],
[
"Regalas para mis abuelos y algunos libros.",
"礼物是 regalos。"
]
]
},
{
"es": "Tu avión sale a las cuatro.",
"zh": "你的飞机四点起飞。",
"en": "Your plane leaves at four."
},
{
"es": "Entonces tenemos dos horas. ¿Comemos algo?",
"zh": "那我们有两个小时。吃点东西吧？",
"en": "Then we have two hours. Shall we eat something?",
"w": [
[
"Entonces tenemos dos horas. ¿Comemos nada?",
"这里用 algo。"
],
[
"Entonces tenemos dos horas. ¿Comimos algo?",
"现在提议：comemos。"
]
]
},
{
"es": "Buena idea. ¿Tienes tu pasaporte?",
"zh": "好主意。护照带了吗？",
"en": "Good idea. Do you have your passport?"
},
{
"es": "Sí, lo tiene mi madre en el bolso.",
"zh": "带了，在妈妈包里。",
"en": "Yes, my mum has it in her bag.",
"w": [
[
"Sí, la tiene mi madre en el bolso.",
"pasaporte 是阳性：lo。"
],
[
"Sí, lo tengo mi madre en el bolso.",
"妈妈“她有”：tiene。"
]
]
}
],
"e": [
[
"La mía es la azul.",
"我的是蓝色的。",
"Mine is the blue one."
],
[
"Pesa mucho.",
"很重。",
"It's very heavy."
],
[
"¿Comemos algo?",
"吃点东西吧？",
"Shall we eat something?"
],
[
"Sale a las cuatro.",
"四点出发。",
"It leaves at four."
]
],
"q": [
[
"¿Qué llevas en la maleta cuando viajas?",
"旅行时你箱子里带什么？",
"What do you take in your suitcase when you travel?"
],
[
"¿A qué país quieres viajar? ¿Por qué?",
"你想去哪个国家旅行？为什么？",
"What country do you want to travel to? Why?"
]
],
"note": "单独说“我的”：el mío, la mía；“你的”：el tuyo, la tuya。"
},
{
"id": "hotelzab",
"b": "hotel",
"es": "En el hotel",
"zh": "住酒店",
"ic": "1F3E8",
"who": "El recepcionista",
"goal": "住酒店的问题",
"lv": "A2",
"t": [
{
"es": "Buenas tardes. ¿Algún problema?",
"zh": "下午好。有什么问题吗？",
"en": "Good afternoon. Any problems?"
},
{
"es": "Sí, la luz del baño no funciona.",
"zh": "有，浴室的灯坏了。",
"en": "Yes, the bathroom light doesn't work.",
"w": [
[
"Sí, el luz del baño no funciona.",
"luz 是阴性：la。"
],
[
"Sí, la luz del baño no trabaja.",
"机器“工作”用 funcionar。"
]
]
},
{
"es": "¿Cuál es tu habitación?",
"zh": "你是哪个房间？",
"en": "Which is your room?"
},
{
"es": "La ciento cinco, en el primer piso.",
"zh": "一〇五，在一楼（二层）。",
"en": "One hundred and five, on the first floor.",
"w": [
[
"La ciento cinco, en el primero piso.",
"阳性名词前用 primer。"
],
[
"La cien cinco, en el primer piso.",
"一百零五：ciento cinco。"
]
]
},
{
"es": "Lo arreglamos enseguida.",
"zh": "我们马上修。",
"en": "We'll fix it right away."
},
{
"es": "Gracias. ¿Hay toallas para la piscina?",
"zh": "谢谢。有泳池用的毛巾吗？",
"en": "Thank you. Are there towels for the pool?",
"w": [
[
"Gracias. ¿Hay tortillas para la piscina?",
"tortillas 是蛋饼，毛巾是 toallas！"
],
[
"Gracias. ¿Están toallas para la piscina?",
"“有没有”用 hay。"
]
]
},
{
"es": "Sí, puedes cogerlas aquí.",
"zh": "有，在这儿拿。",
"en": "Yes, you can get them here."
},
{
"es": "Perfecto. Este hotel me gusta mucho.",
"zh": "太好了。我很喜欢这家酒店。",
"en": "Perfect. I like this hotel a lot.",
"w": [
[
"Perfecto. Esta hotel me gusta mucho.",
"hotel 是阳性：este。"
],
[
"Perfecto. Este hotel me gusto mucho.",
"喜欢它：me gusta。"
]
]
}
],
"e": [
[
"La luz no funciona.",
"灯坏了。",
"The light doesn't work."
],
[
"En el primer piso.",
"在一楼（二层）。",
"On the first floor."
],
[
"¿Hay toallas?",
"有毛巾吗？",
"Are there towels?"
],
[
"Enseguida.",
"马上。",
"Right away."
]
],
"q": [
[
"¿En qué hotel has dormido? ¿Qué te gustó?",
"你住过哪家酒店？喜欢什么？",
"What hotel have you slept in? What did you like?"
],
[
"¿Qué prefieres: un hotel con piscina o en la playa?",
"你喜欢有泳池的酒店还是海边的？",
"What do you prefer: a hotel with a pool or on the beach?"
]
],
"note": "机器坏了说 no funciona，不能说 no trabaja（人不工作）。"
},
{
"id": "autobuszab",
"b": "autobus",
"es": "En la parada",
"zh": "告诉别人坐哪路车",
"ic": "1F68F",
"who": "Un señor",
"goal": "问车、帮别人",
"lv": "A2",
"t": [
{
"es": "Perdona, ¿este autobús va al hospital?",
"zh": "请问，这辆车去医院吗？",
"en": "Excuse me, does this bus go to the hospital?"
},
{
"es": "No, tiene que coger el siete.",
"zh": "不去，您得坐七路。",
"en": "No, you have to take the seven.",
"w": [
[
"No, tiene que cojo el siete.",
"后面用原形：coger。"
],
[
"No, tiene coger el siete.",
"“得”是 tiene que。"
]
]
},
{
"es": "¿Y dónde para?",
"zh": "在哪儿停？",
"en": "And where does it stop?"
},
{
"es": "Enfrente, al otro lado de la calle.",
"zh": "对面，街的另一边。",
"en": "Opposite, on the other side of the street.",
"w": [
[
"Enfrente, al otra lado de la calle.",
"lado 是阳性：otro。"
],
[
"Enfrente, al otro lado del calle.",
"calle 是阴性：de la。"
]
]
},
{
"es": "¿Tarda mucho?",
"zh": "要等很久吗？",
"en": "Does it take long?"
},
{
"es": "No, pasa cada quince minutos.",
"zh": "不久，每十五分钟一班。",
"en": "No, it comes every fifteen minutes.",
"w": [
[
"No, pasa cada quince minuto.",
"十五分钟：minutos。"
],
[
"No, pesa cada quince minutos.",
"pesar 是称重，经过是 pasar。"
]
]
},
{
"es": "Muchas gracias por tu ayuda.",
"zh": "谢谢你的帮助。",
"en": "Thank you very much for your help."
},
{
"es": "De nada. ¡Que tenga un buen día!",
"zh": "不客气。祝您今天愉快！",
"en": "You're welcome. Have a nice day!",
"w": [
[
"De nada. ¡Que tiene un buen día!",
"祝福用固定说法：que tenga。"
],
[
"De nada. ¡Que tenga una buena día!",
"día 是阳性：un buen día。"
]
]
}
],
"e": [
[
"Tiene que coger el siete.",
"您得坐七路。",
"You have to take the seven."
],
[
"Al otro lado de la calle.",
"在街的另一边。",
"On the other side of the street."
],
[
"Cada quince minutos.",
"每十五分钟。",
"Every fifteen minutes."
],
[
"¡Que tenga un buen día!",
"祝您今天愉快！",
"Have a nice day!"
]
],
"q": [
[
"¿Qué autobús pasa por tu casa? ¿A dónde va?",
"哪路车经过你家？去哪儿？",
"Which bus goes past your home? Where does it go?"
],
[
"Explica a un señor cómo ir a la farmacia.",
"告诉一位先生怎么去药店。",
"Explain to a man how to get to the pharmacy."
]
],
"note": "对不认识的大人用 usted：tiene que…；对朋友用 tú：tienes que…"
},
{
"id": "perdidozab",
"b": "perdido",
"es": "Objetos perdidos",
"zh": "东西丢了",
"ic": "1F392",
"who": "El conserje",
"goal": "描述丢的东西",
"lv": "A2",
"t": [
{
"es": "Hola. ¿Qué has perdido?",
"zh": "你好。你丢了什么？",
"en": "Hello. What have you lost?"
},
{
"es": "He perdido mi chaqueta verde.",
"zh": "我丢了绿色外套。",
"en": "I've lost my green jacket.",
"w": [
[
"He perder mi chaqueta verde.",
"he 后面用分词：perdido。"
],
[
"He perdido mi chaqueta verda.",
"verde 不变。"
]
]
},
{
"es": "¿Cuándo la perdiste?",
"zh": "什么时候丢的？",
"en": "When did you lose it?"
},
{
"es": "Ayer por la tarde, en el patio.",
"zh": "昨天下午，在操场上。",
"en": "Yesterday afternoon, in the playground.",
"w": [
[
"Ayer por el tarde, en el patio.",
"tarde 是阴性：la。"
],
[
"Mañana por la tarde, en el patio.",
"mañana 是明天。"
]
]
},
{
"es": "¿Tiene algo especial?",
"zh": "有什么特别的吗？",
"en": "Is there anything special about it?"
},
{
"es": "Sí, tiene un botón rojo y mi nombre dentro.",
"zh": "有，有一颗红扣子，里面写着我的名字。",
"en": "Yes, it has a red button and my name inside.",
"w": [
[
"Sí, tiene un botón roja y mi nombre dentro.",
"botón 是阳性：rojo。"
],
[
"Sí, tiene un balón rojo y mi nombre dentro.",
"balón 是球，扣子是 botón。"
]
]
},
{
"es": "¡Creo que está aquí!",
"zh": "我想在这儿！",
"en": "I think it's here!"
},
{
"es": "¡Es esa! Muchas gracias. Hace mucho frío.",
"zh": "就是那件！非常感谢。天好冷。",
"en": "That's the one! Thank you so much. It's very cold.",
"w": [
[
"¡Es ese! Muchas gracias. Hace mucho frío.",
"chaqueta 是阴性：esa。"
],
[
"¡Es esa! Muchas gracias. Es mucho frío.",
"天气用 hace。"
]
]
}
],
"e": [
[
"He perdido…",
"我丢了……",
"I've lost…"
],
[
"Ayer por la tarde.",
"昨天下午。",
"Yesterday afternoon."
],
[
"Tiene mi nombre dentro.",
"里面有我的名字。",
"It has my name inside."
],
[
"¡Es esa!",
"就是那个！",
"That's the one!"
]
],
"q": [
[
"¿Qué ropa llevas hoy? Descríbela.",
"你今天穿什么？描述一下。",
"What are you wearing today? Describe it."
],
[
"¿Cuál es la última cosa que perdiste?",
"你最近丢的东西是什么？",
"What's the last thing you lost?"
]
],
"note": "por la mañana 早上，por la tarde 下午，por la noche 晚上。"
},
{
"id": "devolverzab",
"b": "devolver",
"es": "Devolver una compra",
"zh": "退换东西",
"ic": "1F45F",
"who": "El dependiente",
"goal": "换东西",
"lv": "A2",
"t": [
{
"es": "Hola. ¿Te puedo ayudar?",
"zh": "你好。需要帮忙吗？",
"en": "Hello. Can I help you?"
},
{
"es": "Sí. Ayer compré este juego y no funciona.",
"zh": "是的。我昨天买的这个游戏坏了。",
"en": "Yes. I bought this game yesterday and it doesn't work.",
"w": [
[
"Sí. Ayer compro este juego y no funciona.",
"昨天：compré。"
],
[
"Sí. Ayer compré esta juego y no funciona.",
"juego 是阳性：este。"
]
]
},
{
"es": "Vaya. ¿Tienes el tique?",
"zh": "哎呀。有小票吗？",
"en": "Oh dear. Do you have the receipt?"
},
{
"es": "Sí, está dentro de la caja.",
"zh": "有，在盒子里。",
"en": "Yes, it's in the box.",
"w": [
[
"Sí, está dentro la caja.",
"“在……里面”是 dentro de。"
],
[
"Sí, está dentro de la casa.",
"casa 是房子，盒子是 caja。"
]
]
},
{
"es": "¿Quieres otro igual o el dinero?",
"zh": "想要一个一样的还是退钱？",
"en": "Do you want another one the same, or the money?"
},
{
"es": "Otro igual, por favor. Me gusta mucho.",
"zh": "一样的，谢谢。我很喜欢。",
"en": "Another one the same, please. I like it a lot.",
"w": [
[
"Otra igual, por favor. Me gusta mucho.",
"juego 是阳性：otro。"
],
[
"Otro iguales, por favor. Me gusta mucho.",
"一个：igual。"
]
]
},
{
"es": "Aquí tienes. Este sí funciona.",
"zh": "给你。这个是好的。",
"en": "Here you are. This one does work."
},
{
"es": "Gracias. ¡Voy a jugar esta tarde!",
"zh": "谢谢。我今天下午就要玩！",
"en": "Thank you. I'm going to play this afternoon!",
"w": [
[
"Gracias. ¡Voy a juego esta tarde!",
"voy a 后面用原形。"
],
[
"Gracias. ¡Voy a jugar este tarde!",
"tarde 是阴性：esta。"
]
]
}
],
"e": [
[
"No funciona.",
"坏了。",
"It doesn't work."
],
[
"Lo compré ayer.",
"我昨天买的。",
"I bought it yesterday."
],
[
"Otro igual.",
"一个一样的。",
"Another one the same."
],
[
"Dentro de la caja.",
"在盒子里。",
"In the box."
]
],
"q": [
[
"¿Qué compraste la última vez? ¿Cuánto costó?",
"你上次买了什么？多少钱？",
"What did you buy last time? How much was it?"
],
[
"¿Dónde te gusta comprar?",
"你喜欢在哪儿买东西？",
"Where do you like to shop?"
]
],
"note": "买东西要留好小票（tique），坏了才能换。"
},
{
"id": "medicozab",
"b": "medico",
"es": "En el médico",
"zh": "嗓子疼，看医生",
"ic": "1FA79",
"who": "El médico",
"goal": "看医生",
"lv": "A2",
"t": [
{
"es": "¿Desde cuándo te duele la garganta?",
"zh": "嗓子从什么时候开始疼的？",
"en": "How long has your throat been hurting?"
},
{
"es": "Desde ayer. Y también tengo tos.",
"zh": "从昨天。我还咳嗽。",
"en": "Since yesterday. And I have a cough too.",
"w": [
[
"Hasta ayer. Y también tengo tos.",
"“从……开始”是 desde。"
],
[
"Desde ayer. Y también soy tos.",
"“咳嗽”用 tengo tos。"
]
]
},
{
"es": "Abre la boca y di «aaa».",
"zh": "张开嘴，说“啊”。",
"en": "Open your mouth and say “aaah”."
},
{
"es": "Aaa… ¿Está muy roja?",
"zh": "啊……很红吗？",
"en": "Aaah… Is it very red?",
"w": [
[
"Aaa… ¿Es muy roja?",
"现在的状态用 está。"
],
[
"Aaa… ¿Está muy rojo?",
"garganta 是阴性：roja。"
]
]
},
{
"es": "Un poco. Tienes que beber mucha agua.",
"zh": "有一点。你得多喝水。",
"en": "A little. You have to drink lots of water."
},
{
"es": "¿Puedo ir a la piscina mañana?",
"zh": "我明天可以去游泳吗？",
"en": "Can I go to the pool tomorrow?",
"w": [
[
"¿Puedo voy a la piscina mañana?",
"puedo 后面用原形：ir。"
],
[
"¿Puedo ir a la piscina ayer?",
"是明天：mañana。"
]
]
},
{
"es": "No, mejor la semana que viene.",
"zh": "不行，最好下个星期。",
"en": "No, better next week."
},
{
"es": "Vale. Hoy me quedo en casa.",
"zh": "好。我今天待在家里。",
"en": "OK. I'll stay at home today.",
"w": [
[
"Vale. Hoy me queda en casa.",
"“我留下”是 me quedo。"
],
[
"Vale. Hoy me quedo a casa.",
"“在家”是 en casa。"
]
]
}
],
"e": [
[
"Desde ayer.",
"从昨天开始。",
"Since yesterday."
],
[
"Tengo tos.",
"我咳嗽。",
"I have a cough."
],
[
"La semana que viene.",
"下个星期。",
"Next week."
],
[
"Me quedo en casa.",
"我待在家里。",
"I'm staying at home."
]
],
"q": [
[
"¿Qué te dijo el médico la última vez?",
"上次医生对你说了什么？",
"What did the doctor tell you last time?"
],
[
"¿Qué tienes que hacer para estar sano?",
"为了健康你得做什么？",
"What do you have to do to be healthy?"
]
],
"note": "从 desde，到 hasta：desde ayer hasta hoy。这里只练语言，不舒服要告诉大人。"
},
{
"id": "libroszab",
"b": "libros",
"es": "Recomendar un libro",
"zh": "推荐一本书",
"ic": "1F409",
"who": "El bibliotecario",
"goal": "推荐书",
"lv": "A2",
"t": [
{
"es": "¿Has terminado el libro?",
"zh": "书看完了吗？",
"en": "Have you finished the book?"
},
{
"es": "Sí, lo terminé anoche. ¡Es genial!",
"zh": "看完了，昨晚看完的。太棒了！",
"en": "Yes, I finished it last night. It's great!",
"w": [
[
"Sí, lo terminó anoche. ¡Es genial!",
"“我看完了”是 terminé。"
],
[
"Sí, la terminé anoche. ¡Es genial!",
"libro 是阳性：lo。"
]
]
},
{
"es": "¿De qué trata?",
"zh": "讲的是什么？",
"en": "What's it about?"
},
{
"es": "De un niño que habla con los animales.",
"zh": "讲一个会和动物说话的男孩。",
"en": "A boy who talks to animals.",
"w": [
[
"De un niño quien habla con los animales.",
"这里用 que。"
],
[
"De un niño que hablo con los animales.",
"男孩“他说”：habla。"
]
]
},
{
"es": "¿Es más corto que este?",
"zh": "比这本短吗？",
"en": "Is it shorter than this one?"
},
{
"es": "Sí, y tiene más dibujos.",
"zh": "对，而且图画更多。",
"en": "Yes, and it has more pictures.",
"w": [
[
"Sí, y tiene mas dibujos.",
"“更多”要有重音：más。"
],
[
"Sí, y tiene muy dibujos.",
"“更多”是 más。"
]
]
},
{
"es": "¿Quieres llevarte otro?",
"zh": "想再借一本吗？",
"en": "Do you want to take another one?"
},
{
"es": "Sí, el segundo de la serie, por favor.",
"zh": "想，这个系列的第二本，谢谢。",
"en": "Yes, the second in the series, please.",
"w": [
[
"Sí, la segunda de la serie, por favor.",
"libro 是阳性：el segundo。"
],
[
"Sí, el según de la serie, por favor.",
"según 是“根据”，第二是 segundo。"
]
]
}
],
"e": [
[
"Lo terminé anoche.",
"我昨晚看完的。",
"I finished it last night."
],
[
"Trata de un niño que…",
"讲的是一个……的男孩",
"It's about a boy who…"
],
[
"Tiene muchos dibujos.",
"有很多图画。",
"It has lots of pictures."
],
[
"El segundo de la serie.",
"系列的第二本。",
"The second in the series."
]
],
"q": [
[
"¿Qué libro has leído este mes?",
"这个月你读了什么书？",
"What book have you read this month?"
],
[
"¿De qué trata tu libro favorito?",
"你最喜欢的书讲什么？",
"What's your favourite book about?"
]
],
"note": "“讲的是……”用 trata de。un niño que habla：que 把两句话连起来。"
},
{
"id": "mascotazab",
"b": "mascota",
"es": "Pedir un favor",
"zh": "请邻居帮忙",
"ic": "1F422",
"who": "Un vecino",
"goal": "请人帮忙照顾",
"lv": "A2",
"t": [
{
"es": "Hola. ¿Os vais de vacaciones?",
"zh": "你好。你们要去度假吗？",
"en": "Hello. Are you going on holiday?"
},
{
"es": "Sí, nos vamos mañana a la playa.",
"zh": "对，我们明天去海边。",
"en": "Yes, we're leaving for the beach tomorrow.",
"w": [
[
"Sí, se vamos mañana a la playa.",
"“我们”是 nos vamos。"
],
[
"Sí, nos vamos mañana en la playa.",
"“去”用 a。"
]
]
},
{
"es": "¿Y las tortugas?",
"zh": "那乌龟呢？",
"en": "And the turtles?"
},
{
"es": "¿Puede darles de comer usted?",
"zh": "您能喂它们吗？",
"en": "Could you feed them?",
"w": [
[
"¿Puede darle de comer usted?",
"两只乌龟：les。"
],
[
"¿Puede comerlas usted?",
"这是请他吃掉乌龟！"
]
]
},
{
"es": "Claro. ¿Cuántas veces al día?",
"zh": "当然。一天几次？",
"en": "Of course. How many times a day?"
},
{
"es": "Solo una vez, por la mañana.",
"zh": "只要一次，早上。",
"en": "Just once, in the morning.",
"w": [
[
"Solo un vez, por la mañana.",
"vez 是阴性：una。"
],
[
"Solo una veces, por la mañana.",
"一次：vez。"
]
]
},
{
"es": "Muy fácil. ¿Dónde está la comida?",
"zh": "很简单。吃的在哪儿？",
"en": "Very easy. Where's the food?"
},
{
"es": "Se la traigo ahora mismo.",
"zh": "我马上给您拿来。",
"en": "I'll bring it to you right now.",
"w": [
[
"Le la traigo ahora mismo.",
"le + la 变成 se la。"
],
[
"Se lo traigo ahora mismo.",
"comida 是阴性：la。"
]
]
}
],
"e": [
[
"Nos vamos mañana.",
"我们明天走。",
"We're leaving tomorrow."
],
[
"Una vez al día.",
"一天一次。",
"Once a day."
],
[
"Dos veces al día.",
"一天两次。",
"Twice a day."
],
[
"Ahora mismo.",
"马上。",
"Right now."
]
],
"q": [
[
"¿Cuántas veces al día comes?",
"你一天吃几顿？",
"How many times a day do you eat?"
],
[
"¿Quién cuida de tu casa cuando viajas?",
"你们旅行时谁照看家？",
"Who looks after your home when you travel?"
]
],
"note": "一次 una vez，两次 dos veces，三次 tres veces，很多次 muchas veces。"
},
{
"id": "ropazab",
"b": "ropa",
"es": "Comprar ropa",
"zh": "买衣服试尺码",
"ic": "1F455",
"who": "El dependiente",
"goal": "试衣服",
"lv": "A2",
"t": [
{
"es": "¿Te gusta esta sudadera?",
"zh": "喜欢这件卫衣吗？",
"en": "Do you like this sweatshirt?"
},
{
"es": "Sí, pero prefiero la gris.",
"zh": "喜欢，不过我更喜欢灰色那件。",
"en": "Yes, but I prefer the grey one.",
"w": [
[
"Sí, pero prefiero el gris.",
"sudadera 是阴性：la。"
],
[
"Sí, pero prefiere la gris.",
"“我更喜欢”是 prefiero。"
]
]
},
{
"es": "¿Qué talla tienes?",
"zh": "你穿几号？",
"en": "What size are you?"
},
{
"es": "Creo que la doce. ¿Me la puedo probar?",
"zh": "我想是十二号。可以试试吗？",
"en": "I think a twelve. Can I try it on?",
"w": [
[
"Creo que la doce. ¿Me lo puedo probar?",
"sudadera 是阴性：la。"
],
[
"Creo que la doce. ¿Me la puedo pruebo?",
"puedo 后面用原形。"
]
]
},
{
"es": "Claro. ¿Cómo te queda?",
"zh": "当然。合身吗？",
"en": "Of course. How does it fit?"
},
{
"es": "Me queda un poco grande.",
"zh": "有点大。",
"en": "It's a bit big on me.",
"w": [
[
"Me quedo un poco grande.",
"说衣服：me queda。"
],
[
"Me queda una poco grande.",
"固定说 un poco。"
]
]
},
{
"es": "Aquí tienes la diez.",
"zh": "这是十号。",
"en": "Here's a ten."
},
{
"es": "Esta me queda perfecta. ¡Me la llevo!",
"zh": "这件正合适。我要了！",
"en": "This one fits perfectly. I'll take it!",
"w": [
[
"Esta me queda perfecto. ¡Me la llevo!",
"阴性：perfecta。"
],
[
"Esta me queda perfecta. ¡Me la llamo!",
"llamo 是“叫”，“买走”是 me la llevo。"
]
]
}
],
"e": [
[
"Me queda grande.",
"我穿着大。",
"It's too big for me."
],
[
"Me queda pequeño.",
"我穿着小。",
"It's too small for me."
],
[
"¿Me la puedo probar?",
"我可以试试吗？",
"Can I try it on?"
],
[
"¡Me la llevo!",
"我要了！",
"I'll take it!"
]
],
"q": [
[
"¿Qué ropa compraste la última vez?",
"你上次买了什么衣服？",
"What clothes did you buy last time?"
],
[
"¿Qué te pones para una fiesta?",
"去派对你穿什么？",
"What do you wear to a party?"
]
],
"note": "Me lo llevo（阳性）、Me la llevo（阴性）：买东西决定时说的“我要了”。"
},
{
"id": "farmaciazab",
"b": "farmacia",
"es": "En la farmacia",
"zh": "去药店",
"ic": "1F48A",
"who": "El farmacéutico",
"goal": "买创可贴",
"lv": "A2",
"t": [
{
"es": "Hola. ¿Qué te ha pasado?",
"zh": "你好。你怎么了？",
"en": "Hello. What's happened to you?"
},
{
"es": "Me he cortado el dedo con un papel.",
"zh": "我被纸割破了手指。",
"en": "I've cut my finger on a piece of paper.",
"w": [
[
"Me he cortado mi dedo con un papel.",
"身体部位用 el：el dedo。"
],
[
"Me he cortado el dado con un papel.",
"dado 是骰子，手指是 dedo。"
]
]
},
{
"es": "¿Lo has lavado con agua?",
"zh": "用水洗过吗？",
"en": "Have you washed it with water?"
},
{
"es": "Sí, y ya no sale sangre.",
"zh": "洗了，已经不流血了。",
"en": "Yes, and it's not bleeding any more.",
"w": [
[
"Sí, y todavía no sale sangre.",
"“不再”是 ya no。"
],
[
"Sí, y ya no salgo sangre.",
"血“它流出”：sale。"
]
]
},
{
"es": "Muy bien. ¿Grandes o pequeñas, las tiritas?",
"zh": "很好。创可贴要大的还是小的？",
"en": "Very good. Large or small plasters?"
},
{
"es": "Pequeñas. ¿Las hay de colores?",
"zh": "小的。有彩色的吗？",
"en": "Small. Are there coloured ones?",
"w": [
[
"Pequeños. ¿Las hay de colores?",
"tiritas 是阴性：pequeñas。"
],
[
"Pequeñas. ¿Las son de colores?",
"“有”用 hay。"
]
]
},
{
"es": "Sí, estas tienen animales.",
"zh": "有，这些上面有动物。",
"en": "Yes, these have animals on them."
},
{
"es": "¡Qué chulas! Mi madre paga ahora.",
"zh": "真好看！我妈妈来付钱。",
"en": "They're cool! My mum's going to pay.",
"w": [
[
"¡Qué chulos! Mi madre paga ahora.",
"tiritas 是阴性：chulas。"
],
[
"¡Qué chulas! Mi madre pega ahora.",
"pegar 是打或粘，付钱是 pagar。"
]
]
}
],
"e": [
[
"Me he cortado.",
"我割伤了。",
"I've cut myself."
],
[
"Ya no sale sangre.",
"已经不流血了。",
"It's not bleeding any more."
],
[
"Una caja de tiritas.",
"一盒创可贴。",
"A box of plasters."
],
[
"¡Qué chulas!",
"真好看！",
"They're cool!"
]
],
"q": [
[
"¿Qué haces si te cortas un dedo?",
"割破手指你怎么办？",
"What do you do if you cut your finger?"
],
[
"¿Qué cosas se venden en una farmacia?",
"药店卖什么东西？",
"What things are sold in a pharmacy?"
]
],
"note": "去药店要和大人一起。me duele el dedo：身体部位前用 el / la，不用 mi。"
},
{
"id": "correoszab",
"b": "correos",
"es": "En Correos",
"zh": "寄信",
"ic": "2709",
"who": "El empleado",
"goal": "寄信",
"lv": "A2",
"t": [
{
"es": "Buenos días. ¿Es para España?",
"zh": "早上好。是寄国内（西班牙）的吗？",
"en": "Good morning. Is it for Spain?"
},
{
"es": "No, es para mis tíos de China.",
"zh": "不，寄给我在中国的叔叔阿姨。",
"en": "No, it's for my aunt and uncle in China.",
"w": [
[
"No, es por mis tíos de China.",
"“给”用 para。"
],
[
"No, es para mi tíos de China.",
"tíos 是复数：mis。"
]
]
},
{
"es": "Tienes que poner un sello.",
"zh": "你得贴一张邮票。",
"en": "You have to put a stamp on it."
},
{
"es": "¿Dónde lo pongo?",
"zh": "贴在哪儿？",
"en": "Where do I put it?",
"w": [
[
"¿Dónde la pongo?",
"sello 是阳性：lo。"
],
[
"¿Dónde lo pone?",
"“我贴”是 pongo。"
]
]
},
{
"es": "Arriba, a la derecha.",
"zh": "右上角。",
"en": "At the top, on the right."
},
{
"es": "¿Y la dirección va aquí abajo?",
"zh": "地址写在下面这里吗？",
"en": "And does the address go down here?",
"w": [
[
"¿Y el dirección va aquí abajo?",
"dirección 是阴性：la。"
],
[
"¿Y la dirección voy aquí abajo?",
"地址“它写在”：va。"
]
]
},
{
"es": "Exacto. Tarda unos diez días.",
"zh": "对。大概要十天。",
"en": "Exactly. It takes about ten days."
},
{
"es": "Muy bien. Es una sorpresa para mi tía.",
"zh": "很好。这是给我阿姨的惊喜。",
"en": "Very good. It's a surprise for my aunt.",
"w": [
[
"Muy bien. Es una sorpresa para mi tío.",
"阿姨是 tía。"
],
[
"Muy bien. Es un sorpresa para mi tía.",
"sorpresa 是阴性：una。"
]
]
}
],
"e": [
[
"Un sello, por favor.",
"一张邮票，谢谢。",
"A stamp, please."
],
[
"Arriba. Abajo.",
"上面。下面。",
"At the top. At the bottom."
],
[
"Tarda diez días.",
"要十天。",
"It takes ten days."
],
[
"Es una sorpresa.",
"是个惊喜。",
"It's a surprise."
]
],
"q": [
[
"¿A quién quieres escribir una carta?",
"你想给谁写信？",
"Who do you want to write a letter to?"
],
[
"Di tu dirección en español.",
"用西班牙语说你的地址。",
"Say your address in Spanish."
]
],
"note": "tardar 是“花时间”：Tarda diez días。¿Cuánto tarda? 要多久？"
},
{
"id": "cumplezab",
"b": "cumple",
"es": "La fiesta de cumpleaños",
"zh": "生日派对的邀请",
"ic": "1F382",
"who": "Pablo",
"goal": "邀请和送礼",
"lv": "A2",
"t": [
{
"es": "¿Vas a venir a mi fiesta el sábado?",
"zh": "星期六你来我的派对吗？",
"en": "Are you going to come to my party on Saturday?"
},
{
"es": "¡Claro! ¿A qué hora empieza?",
"zh": "当然！几点开始？",
"en": "Of course! What time does it start?",
"w": [
[
"¡Claro! ¿A qué hora empiezo?",
"派对“它开始”：empieza。"
],
[
"¡Claro! ¿A qué horas empieza?",
"问几点：a qué hora。"
]
]
},
{
"es": "A las cinco, en mi casa.",
"zh": "五点，在我家。",
"en": "At five, at my house."
},
{
"es": "¿Qué te gustaría de regalo?",
"zh": "你想要什么礼物？",
"en": "What would you like as a present?",
"w": [
[
"¿Qué te gustaría en regalo?",
"固定说 de regalo。"
],
[
"¿Qué te gustarías de regalo?",
"说 te gustaría。"
]
]
},
{
"es": "No hace falta, pero me gustan los puzles.",
"zh": "不用，不过我喜欢拼图。",
"en": "There's no need, but I like puzzles."
},
{
"es": "¡Perfecto! Ya sé qué voy a comprar.",
"zh": "太好了！我知道买什么了。",
"en": "Perfect! Now I know what I'm going to buy.",
"w": [
[
"¡Perfecto! Ya conozco qué voy a comprar.",
"“知道”是 sé。"
],
[
"¡Perfecto! Ya sé qué voy a compro.",
"voy a 后面用原形。"
]
]
},
{
"es": "Van a venir quince amigos.",
"zh": "会来十五个朋友。",
"en": "Fifteen friends are coming."
},
{
"es": "¡Cuántos! Va a ser muy divertido.",
"zh": "这么多！一定很好玩。",
"en": "So many! It's going to be great fun.",
"w": [
[
"¡Cuántas! Va a ser muy divertido.",
"amigos 是阳性：cuántos。"
],
[
"¡Cuántos! Va a estar muy divertida.",
"说派对会怎样：va a ser divertido。"
]
]
}
],
"e": [
[
"¿A qué hora empieza?",
"几点开始？",
"What time does it start?"
],
[
"¿Qué te gustaría?",
"你想要什么？",
"What would you like?"
],
[
"Voy a ir.",
"我会去。",
"I'm going to go."
],
[
"Va a ser divertido.",
"会很好玩。",
"It's going to be fun."
]
],
"q": [
[
"¿Cómo fue tu última fiesta de cumpleaños?",
"你上次的生日派对怎么样？",
"How was your last birthday party?"
],
[
"Invita a un amigo a tu fiesta: día, hora y lugar.",
"邀请朋友来派对：日期、时间、地点。",
"Invite a friend to your party: day, time and place."
]
],
"note": "me gustaría 是“我想要”（客气），me gusta 是“我喜欢”。"
},
{
"id": "uvaszab",
"b": "uvas",
"es": "Las doce uvas",
"zh": "跨年吃葡萄",
"ic": "1F347",
"who": "El tío",
"goal": "讲新年计划",
"lv": "A2",
"t": [
{
"es": "¿Qué hiciste en Nochevieja?",
"zh": "除夕夜你做了什么？",
"en": "What did you do on New Year's Eve?"
},
{
"es": "Comí las uvas con toda la familia.",
"zh": "我和全家人一起吃了葡萄。",
"en": "I ate the grapes with the whole family.",
"w": [
[
"Comió las uvas con toda la familia.",
"“我吃了”是 comí。"
],
[
"Comí las uvas con todo la familia.",
"familia 是阴性：toda。"
]
]
},
{
"es": "¿Te comiste las doce?",
"zh": "十二颗都吃了吗？",
"en": "Did you eat all twelve?"
},
{
"es": "No, solo ocho. ¡Eran muy grandes!",
"zh": "没有，只吃了八颗。太大了！",
"en": "No, only eight. They were very big!",
"w": [
[
"No, solo ocho. ¡Era muy grande!",
"葡萄是复数：eran grandes。"
],
[
"No, solo ocho. ¡Son muy grandes ayer!",
"说过去：eran。"
]
]
},
{
"es": "¿A qué hora te acostaste?",
"zh": "你几点睡的？",
"en": "What time did you go to bed?"
},
{
"es": "A la una. Tenía mucho sueño.",
"zh": "一点。我好困。",
"en": "At one. I was very sleepy.",
"w": [
[
"A las una. Tenía mucho sueño.",
"一点钟：a la una。"
],
[
"A la una. Era mucho sueño.",
"“困”用 tener：tenía sueño。"
]
]
},
{
"es": "¿Y qué quieres hacer este año?",
"zh": "今年你想做什么？",
"en": "And what do you want to do this year?"
},
{
"es": "Quiero aprender a tocar la guitarra.",
"zh": "我想学弹吉他。",
"en": "I want to learn to play the guitar.",
"w": [
[
"Quiero aprender tocar la guitarra.",
"“学做”是 aprender a。"
],
[
"Quiero aprender a jugar la guitarra.",
"弹乐器用 tocar。"
]
]
}
],
"e": [
[
"Me acosté a la una.",
"我一点睡的。",
"I went to bed at one."
],
[
"Este año quiero…",
"今年我想……",
"This year I want to…"
],
[
"Aprender a…",
"学会……",
"Learn to…"
],
[
"Con toda la familia.",
"和全家人。",
"With the whole family."
]
],
"q": [
[
"¿A qué hora te acostaste ayer?",
"你昨天几点睡的？",
"What time did you go to bed yesterday?"
],
[
"¿Qué quieres aprender este año?",
"今年你想学什么？",
"What do you want to learn this year?"
]
],
"note": "Nochevieja 是十二月三十一日晚上，Año Nuevo 是一月一日。"
},
{
"id": "reyeszab",
"b": "reyes",
"es": "Los Reyes Magos",
"zh": "三王节",
"ic": "1F451",
"who": "Pablo",
"goal": "说收到的礼物",
"lv": "A2",
"t": [
{
"es": "¿Qué te han traído los Reyes?",
"zh": "三王给你带了什么？",
"en": "What did the Three Kings bring you?"
},
{
"es": "Un juego de mesa y unos guantes.",
"zh": "一个桌游和一副手套。",
"en": "A board game and some gloves.",
"w": [
[
"Un juego de mes y unos guantes.",
"mes 是月份，桌游是 juego de mesa。"
],
[
"Un juego de mesa y unas guantes.",
"guantes 是阳性：unos。"
]
]
},
{
"es": "¿Dejaste los zapatos en la ventana?",
"zh": "你把鞋放在窗边了吗？",
"en": "Did you leave your shoes by the window?"
},
{
"es": "Sí, y también agua para los camellos.",
"zh": "放了，还给骆驼放了水。",
"en": "Yes, and water for the camels too.",
"w": [
[
"Sí, y tampoco agua para los camellos.",
"“也”是 también。"
],
[
"Sí, y también agua para los cabellos.",
"cabellos 是头发，骆驼是 camellos！"
]
]
},
{
"es": "¿Y se la bebieron?",
"zh": "它们喝了吗？",
"en": "And did they drink it?"
},
{
"es": "¡Sí! El vaso estaba vacío.",
"zh": "喝了！杯子是空的。",
"en": "Yes! The glass was empty.",
"w": [
[
"¡Sí! El vaso era vacío.",
"状态用 estaba。"
],
[
"¡Sí! El vaso estaba vacía.",
"vaso 是阳性：vacío。"
]
]
},
{
"es": "¿Has comido roscón?",
"zh": "你吃三王蛋糕了吗？",
"en": "Have you eaten roscón?"
},
{
"es": "Sí, y encontré la figurita. ¡Soy el rey!",
"zh": "吃了，我找到了小人偶。我是国王！",
"en": "Yes, and I found the little figure. I'm the king!",
"w": [
[
"Sí, y encontró la figurita. ¡Soy el rey!",
"“我找到”是 encontré。"
],
[
"Sí, y encontré la figurita. ¡Estoy el rey!",
"“是”用 soy。"
]
]
}
],
"e": [
[
"Me han traído…",
"他们给我带来了……",
"They brought me…"
],
[
"Un juego de mesa.",
"一个桌游。",
"A board game."
],
[
"El vaso estaba vacío.",
"杯子是空的。",
"The glass was empty."
],
[
"¡Lo encontré!",
"我找到了！",
"I found it!"
]
],
"q": [
[
"¿Qué regalos te dieron este año?",
"今年你收到了什么礼物？",
"What presents did you get this year?"
],
[
"¿Qué regalo hiciste tú a tu familia?",
"你送了家人什么礼物？",
"What present did you give your family?"
]
],
"note": "三王夜，西班牙孩子把鞋放在窗边，再给骆驼留水或牛奶。女孩说 ¡Soy la reina!"
},
{
"id": "carnavalzab",
"b": "carnaval",
"es": "El disfraz de carnaval",
"zh": "准备化装服",
"ic": "1F3AD",
"who": "Pablo",
"goal": "做服装",
"lv": "A2",
"t": [
{
"es": "¿Has pensado ya tu disfraz?",
"zh": "你想好扮什么了吗？",
"en": "Have you thought about your costume yet?"
},
{
"es": "Sí, voy a ser un robot.",
"zh": "想好了，我要扮机器人。",
"en": "Yes, I'm going to be a robot.",
"w": [
[
"Sí, voy a estar un robot.",
"扮成什么用 ser。"
],
[
"Sí, voy a soy un robot.",
"voy a 后面用原形。"
]
]
},
{
"es": "¿Lo vas a comprar?",
"zh": "你要买吗？",
"en": "Are you going to buy it?"
},
{
"es": "No, lo voy a hacer con cajas.",
"zh": "不，我要用盒子做。",
"en": "No, I'm going to make it out of boxes.",
"w": [
[
"No, lo voy a hacer con casas.",
"casas 是房子，盒子是 cajas。"
],
[
"No, la voy a hacer con cajas.",
"disfraz 是阳性：lo。"
]
]
},
{
"es": "¡Qué original! ¿Quién te ayuda?",
"zh": "真有创意！谁帮你？",
"en": "How original! Who's helping you?"
},
{
"es": "Mi abuela. Ella cose muy bien.",
"zh": "我奶奶。她缝得很好。",
"en": "My grandmother. She sews very well.",
"w": [
[
"Mi abuela. Ella cose muy buena.",
"修饰动词用 bien。"
],
[
"Mi abuela. Ella coche muy bien.",
"coche 是汽车，“缝”是 cose。"
]
]
},
{
"es": "Yo voy a ir de pirata.",
"zh": "我要扮海盗。",
"en": "I'm going as a pirate."
},
{
"es": "¡Un robot y un pirata! ¡Qué equipo!",
"zh": "机器人和海盗！好组合！",
"en": "A robot and a pirate! What a team!",
"w": [
[
"¡Un robot e un pirata! ¡Qué equipo!",
"这里用 y。"
],
[
"¡Un robot y una pirata! ¡Qué quipo!",
"队伍是 equipo。"
]
]
}
],
"e": [
[
"Voy a ir de pirata.",
"我要扮海盗。",
"I'm going as a pirate."
],
[
"Lo voy a hacer con cajas.",
"我要用盒子做。",
"I'm going to make it out of boxes."
],
[
"¡Qué original!",
"真有创意！",
"How original!"
],
[
"Mi abuela me ayuda.",
"我奶奶帮我。",
"My grandmother helps me."
]
],
"q": [
[
"¿De qué te disfrazaste la última vez?",
"你上次扮成了什么？",
"What did you dress up as last time?"
],
[
"¿Qué disfraz se puede hacer con una sábana?",
"用一张床单可以做什么装扮？",
"What costume can you make with a sheet?"
]
],
"note": "“扮成”用 ir de：voy de pirata, voy de robot。"
},
{
"id": "verbenazab",
"b": "verbena",
"es": "Las fiestas del barrio",
"zh": "街区节日",
"ic": "1F3A1",
"who": "Pablo",
"goal": "玩游戏、赢奖品",
"lv": "A2",
"t": [
{
"es": "¿Jugamos a los aros?",
"zh": "我们玩套圈吧？",
"en": "Shall we play hoopla?"
},
{
"es": "Vale. ¿Cuántas veces podemos tirar?",
"zh": "好。可以扔几次？",
"en": "OK. How many times can we throw?",
"w": [
[
"Vale. ¿Cuántos veces podemos tirar?",
"veces 是阴性：cuántas。"
],
[
"Vale. ¿Cuántas veces podemos tiramos?",
"podemos 后面用原形。"
]
]
},
{
"es": "Tres por un euro.",
"zh": "一欧元三次。",
"en": "Three for a euro."
},
{
"es": "¡He ganado un pez!",
"zh": "我赢了一条鱼！",
"en": "I've won a fish!",
"w": [
[
"¡He ganado un pescado!",
"pescado 是吃的鱼，活的鱼是 pez。"
],
[
"¡He ganado una pez!",
"pez 是阳性：un。"
]
]
},
{
"es": "¡Qué suerte! ¿Cómo lo vas a llamar?",
"zh": "运气真好！你叫它什么？",
"en": "Lucky you! What are you going to call it?"
},
{
"es": "Burbuja. Es muy pequeño y naranja.",
"zh": "泡泡。它又小又橘。",
"en": "Bubble. It's very small and orange.",
"w": [
[
"Burbuja. Es muy pequeña y naranja.",
"pez 是阳性：pequeño。"
],
[
"Burbuja. Está muy pequeño y naranja.",
"特点用 es。"
]
]
},
{
"es": "Van a empezar los fuegos.",
"zh": "烟花要开始了。",
"en": "The fireworks are about to start."
},
{
"es": "Vamos allí, se ve mejor.",
"zh": "我们去那边，看得更清楚。",
"en": "Let's go over there, you can see better.",
"w": [
[
"Vamos allí, se ve más bien.",
"“更好”是 mejor。"
],
[
"Vamos allí, se veo mejor.",
"“看得见”是 se ve。"
]
]
}
],
"e": [
[
"¿Cuántas veces?",
"几次？",
"How many times?"
],
[
"¡He ganado!",
"我赢了！",
"I've won!"
],
[
"Se ve mejor desde allí.",
"从那边看得更清楚。",
"You can see better from over there."
],
[
"¡Qué suerte!",
"运气真好！",
"Lucky you!"
]
],
"q": [
[
"¿Has ganado algo en un juego? ¿Qué?",
"你在游戏里赢过什么吗？",
"Have you ever won something in a game? What?"
],
[
"¿Qué nombre le pondrías a un pez?",
"你会给鱼起什么名字？",
"What name would you give a fish?"
]
],
"note": "pez 是活的鱼，pescado 是做成菜的鱼。"
},
{
"id": "inocenteszab",
"b": "inocentes",
"es": "Una broma",
"zh": "西班牙的愚人节",
"ic": "1F921",
"who": "Pablo",
"goal": "讲一个玩笑",
"lv": "A2",
"t": [
{
"es": "¿Por qué te ríes?",
"zh": "你笑什么？",
"en": "Why are you laughing?"
},
{
"es": "Porque he puesto sal en el azúcar.",
"zh": "因为我把盐放进糖里了。",
"en": "Because I've put salt in the sugar.",
"w": [
[
"Porque he ponido sal en el azúcar.",
"poner 的分词是 puesto。"
],
[
"Porque he puesto sol en el azúcar.",
"sol 是太阳，盐是 sal。"
]
]
},
{
"es": "¡Oh, no! ¿Quién ha tomado café?",
"zh": "哦不！谁喝咖啡了？",
"en": "Oh no! Who's had coffee?"
},
{
"es": "Mi tío. ¡Puso una cara muy rara!",
"zh": "我叔叔。他的表情好奇怪！",
"en": "My uncle. He pulled a very strange face!",
"w": [
[
"Mi tío. ¡Puse una cara muy rara!",
"叔叔的表情：puso。"
],
[
"Mi tío. ¡Puso una cara muy raro!",
"cara 是阴性：rara。"
]
]
},
{
"es": "¿Se enfadó?",
"zh": "他生气了吗？",
"en": "Did he get angry?"
},
{
"es": "No, se rio mucho. Él también hace bromas.",
"zh": "没有，他大笑。他也爱开玩笑。",
"en": "No, he laughed a lot. He plays jokes too.",
"w": [
[
"No, se rio mucha. Él también hace bromas.",
"动词后面用 mucho。"
],
[
"No, me reí mucho. Él también hace bromas.",
"说叔叔：se rio。"
]
]
},
{
"es": "¿Qué te hizo él?",
"zh": "他对你做了什么？",
"en": "What did he do to you?"
},
{
"es": "Escondió todos mis zapatos.",
"zh": "他把我的鞋都藏起来了。",
"en": "He hid all my shoes.",
"w": [
[
"Escondí todos mis zapatos.",
"是他藏的：escondió。"
],
[
"Escondió todos mis zapatas.",
"鞋是 zapatos。"
]
]
}
],
"e": [
[
"He puesto sal en…",
"我把盐放进……",
"I've put salt in…"
],
[
"Se rio mucho.",
"他大笑。",
"He laughed a lot."
],
[
"¿Se enfadó?",
"他生气了吗？",
"Did he get angry?"
],
[
"Fue una broma.",
"那是个玩笑。",
"It was a joke."
]
],
"q": [
[
"¿Te han hecho una broma alguna vez?",
"有人对你开过玩笑吗？",
"Has anyone ever played a joke on you?"
],
[
"¿Qué te hace reír mucho?",
"什么会让你大笑？",
"What makes you laugh a lot?"
]
],
"note": "不规则分词：puesto（放）、hecho（做）、visto（看）、escrito（写）、roto（弄坏）。"
},
{
"id": "torneozab",
"b": "torneo",
"es": "El torneo",
"zh": "参加比赛",
"ic": "1F3C6",
"who": "El entrenador",
"goal": "比赛前后",
"lv": "A2",
"t": [
{
"es": "¿A qué hora jugáis?",
"zh": "你们几点比赛？",
"en": "What time do you play?"
},
{
"es": "A las once, contra el colegio San José.",
"zh": "十一点，对圣何塞学校。",
"en": "At eleven, against San José school.",
"w": [
[
"A las once, contra al colegio San José.",
"contra 后面直接说 el。"
],
[
"A las once, entre el colegio San José.",
"“对”是 contra。"
]
]
},
{
"es": "¿Son buenos?",
"zh": "他们厉害吗？",
"en": "Are they good?"
},
{
"es": "Sí, ganaron el año pasado.",
"zh": "厉害，他们去年赢了。",
"en": "Yes, they won last year.",
"w": [
[
"Sí, ganan el año pasado.",
"去年：ganaron。"
],
[
"Sí, ganó el año pasado.",
"他们：ganaron。"
]
]
},
{
"es": "Vosotros también habéis entrenado mucho.",
"zh": "你们也练得很多。",
"en": "You've trained a lot too."
},
{
"es": "Es verdad. Hoy vamos a jugar mejor.",
"zh": "是的。今天我们会打得更好。",
"en": "That's true. We're going to play better today.",
"w": [
[
"Es verdad. Hoy vamos a jugar más bueno.",
"“更好”是 mejor。"
],
[
"Es verdad. Hoy vamos a jugamos mejor.",
"vamos a 后面用原形。"
]
]
},
{
"es": "¿Cómo quedasteis?",
"zh": "结果怎么样？",
"en": "How did you do?"
},
{
"es": "Segundos. ¡Nos dieron una medalla!",
"zh": "第二名。我们得了奖牌！",
"en": "Second. They gave us a medal!",
"w": [
[
"Segundo. ¡Nos dieron una medalla!",
"我们是复数：segundos。"
],
[
"Segundos. ¡Nos dieron una medusa!",
"medusa 是水母，奖牌是 medalla！"
]
]
}
],
"e": [
[
"Contra…",
"对……（队）",
"Against…"
],
[
"Hemos entrenado mucho.",
"我们练了很多。",
"We've trained a lot."
],
[
"Quedamos segundos.",
"我们得了第二名。",
"We came second."
],
[
"Nos dieron una medalla.",
"我们得了奖牌。",
"They gave us a medal."
]
],
"q": [
[
"¿Has ganado alguna medalla? ¿De qué?",
"你得过奖牌吗？什么的？",
"Have you ever won a medal? What for?"
],
[
"¿Qué comes antes de hacer deporte?",
"运动前你吃什么？",
"What do you eat before doing sport?"
]
],
"note": "名次：primero 第一，segundo 第二，tercero 第三，último 最后。"
},
{
"id": "peluqueriazab",
"b": "peluqueria",
"es": "En la peluquería",
"zh": "剪头发",
"ic": "1F487",
"who": "El peluquero",
"goal": "说发型",
"lv": "A2",
"t": [
{
"es": "¿Cómo quieres el pelo hoy?",
"zh": "今天想剪什么样的？",
"en": "How do you want your hair today?"
},
{
"es": "Un poco más corto que ahora.",
"zh": "比现在短一点。",
"en": "A bit shorter than now.",
"w": [
[
"Un poco más corto de ahora.",
"“比”用 que。"
],
[
"Una poco más corto que ahora.",
"固定说 un poco。"
]
]
},
{
"es": "¿Te lavo el pelo primero?",
"zh": "先洗头吗？",
"en": "Shall I wash your hair first?"
},
{
"es": "No, ya me lo he lavado en casa.",
"zh": "不用，我在家洗过了。",
"en": "No, I've already washed it at home.",
"w": [
[
"No, ya me la he lavado en casa.",
"pelo 是阳性：lo。"
],
[
"No, ya lo me he lavado en casa.",
"顺序是 me lo。"
]
]
},
{
"es": "Muy bien. ¿Te corto las puntas?",
"zh": "很好。发梢剪一下？",
"en": "Very good. Shall I trim the ends?"
},
{
"es": "Sí, y el flequillo también.",
"zh": "好，刘海也剪。",
"en": "Yes, and the fringe too.",
"w": [
[
"Sí, y el flequillo tampoco.",
"“也”是 también。"
],
[
"Sí, y la flequillo también.",
"flequillo 是阳性：el。"
]
]
},
{
"es": "Ya está. ¿Te gusta?",
"zh": "好了。喜欢吗？",
"en": "All done. Do you like it?"
},
{
"es": "Sí, ahora parezco mayor.",
"zh": "喜欢，现在我看起来大一点。",
"en": "Yes, now I look older.",
"w": [
[
"Sí, ahora aparezco mayor.",
"aparecer 是“出现”，“看起来”是 parecer。"
],
[
"Sí, ahora parece mayor.",
"“我看起来”是 parezco。"
]
]
}
],
"e": [
[
"Más corto que ahora.",
"比现在短。",
"Shorter than now."
],
[
"Solo las puntas.",
"只剪发梢。",
"Just the ends."
],
[
"El flequillo.",
"刘海。",
"The fringe."
],
[
"Parezco mayor.",
"我看起来大一点。",
"I look older."
]
],
"q": [
[
"¿Quién te corta el pelo?",
"谁给你剪头发？",
"Who cuts your hair?"
],
[
"¿Cómo tenías el pelo cuando eras pequeño?",
"你小时候头发什么样？",
"What was your hair like when you were little?"
]
],
"note": "corto 有两个意思：“短的”和“我剪”。parecer：parezco, pareces, parece。"
},
{
"id": "heladozac",
"b": "helado",
"es": "En la heladería",
"zh": "冰淇淋新口味",
"ic": "1F366",
"who": "El heladero",
"goal": "说服店员、开玩笑",
"lv": "B2",
"t": [
{
"es": "Lo siento, el de pistacho se ha acabado hace un minuto.",
"zh": "抱歉，开心果味的一分钟前刚卖完。",
"en": "Sorry, the pistachio ran out a minute ago."
},
{
"es": "¡No me diga! Si hubiera llegado antes, me habría tocado a mí.",
"zh": "不会吧！要是我早点到，就轮到我了。",
"en": "You're kidding! If I'd got here earlier, I'd have got it.",
"w": [
[
"¡No me diga! Si habría llegado antes, me habría tocado a mí.",
"si 后面用 hubiera。"
],
[
"¡No me diga! Si hubiera llegado antes, me haya tocado a mí.",
"结果用 habría。"
]
]
},
{
"es": "Tengo uno nuevo de aceite de oliva. Suena raro, ya lo sé.",
"zh": "我有个新口味，橄榄油的。我知道听着奇怪。",
"en": "I've got a new one, olive oil. I know it sounds strange."
},
{
"es": "¿Me dejaría probarlo antes de que me decida?",
"zh": "在我决定之前，能让我尝一下吗？",
"en": "Would you let me try it before I decide?",
"w": [
[
"¿Me dejaría probarlo antes de que me decido?",
"antes de que 后面用虚拟式：decida。"
],
[
"¿Me dejaría lo probar antes de que me decida?",
"代词连在原形后面：probarlo。"
]
]
},
{
"es": "Por supuesto. A ver qué cara pones.",
"zh": "当然。看看你什么表情。",
"en": "Of course. Let's see your face."
},
{
"es": "Pues está mucho mejor de lo que esperaba.",
"zh": "比我预想的好吃多了。",
"en": "Well, it's much better than I expected.",
"w": [
[
"Pues está mucho mejor de que esperaba.",
"“比我预想的”：de lo que esperaba。"
],
[
"Pues está muy mejor de lo que esperaba.",
"“……得多”：mucho mejor。"
]
]
},
{
"es": "Todos dicen lo mismo. ¿Te pongo una tarrina?",
"zh": "大家都这么说。给你来一杯？",
"en": "Everyone says the same. Shall I give you a tub?"
},
{
"es": "Sí, y como sea tan bueno entero, mañana traigo a mis amigos.",
"zh": "好，要是整杯都这么好吃，我明天带朋友来。",
"en": "Yes, and if a whole one is this good, I'll bring my friends tomorrow.",
"w": [
[
"Sí, y como sea tan bueno entero, mañana traigo mis amigos.",
"带“人”要加 a。"
],
[
"Sí, y como sea tan bueno entero, mañana traiga a mis amigos.",
"主句用陈述式：traigo。"
]
]
}
],
"e": [
[
"¡No me diga!",
"不会吧！",
"You're kidding!"
],
[
"Está mejor de lo que esperaba.",
"比我预想的好。",
"It's better than I expected."
],
[
"Si hubiera llegado antes…",
"要是我早点到……",
"If I'd got here earlier…"
],
[
"¿Me dejaría probarlo?",
"能让我尝尝吗？",
"Would you let me try it?"
]
],
"q": [
[
"¿Has probado algo que sonaba mal y te gustó?",
"你尝过听着怪、吃着却不错的东西吗？",
"Have you tried something that sounded bad but you liked?"
],
[
"Inventa un sabor de helado y convence al heladero de que lo haga.",
"发明一种冰淇淋口味，说服店员做出来。",
"Invent an ice cream flavour and convince the seller to make it."
]
],
"note": "“比我想的……”：mejor de lo que esperaba, más difícil de lo que pensaba。"
},
{
"id": "callezac",
"b": "calle",
"es": "Preguntar el camino",
"zh": "路封了怎么走",
"ic": "1F5FA",
"who": "Un señor",
"goal": "绕路、转述",
"lv": "B2",
"t": [
{
"es": "Perdona, me han dicho que por aquí hay un mercadillo.",
"zh": "请问，有人跟我说这附近有个跳蚤市场。",
"en": "Excuse me, I was told there's a street market around here."
},
{
"es": "Sí, pero hoy está cortada la calle por las obras.",
"zh": "有，不过今天因为施工，路封了。",
"en": "Yes, but the street is closed today because of roadworks.",
"w": [
[
"Sí, pero hoy está cortado la calle por las obras.",
"calle 是阴性：cortada。"
],
[
"Sí, pero hoy es cortada la calle por las obras.",
"结果状态用 estar。"
]
]
},
{
"es": "Vaya, y mi mujer me espera allí. ¿Hay otra forma de llegar?",
"zh": "哎呀，我太太在那儿等我。还有别的走法吗？",
"en": "Oh dear, and my wife's waiting for me there. Is there another way?"
},
{
"es": "Puede rodear la plaza. Tardará un poco más, pero no tiene pérdida.",
"zh": "您可以绕过广场。会多花点时间，但不会走错。",
"en": "You can go round the square. It'll take a bit longer, but you can't miss it.",
"w": [
[
"Puede rodear la plaza. Tardará un poco más, pero no tiene perdido.",
"固定说法：no tiene pérdida。"
],
[
"Puede rodear la plaza. Tardara un poco más, pero no tiene pérdida.",
"将来时：tardará。"
]
]
},
{
"es": "¿Y si me pierdo?",
"zh": "要是我走丢了呢？",
"en": "And if I get lost?"
},
{
"es": "Pregunte por la iglesia. Cualquiera que viva aquí la conoce.",
"zh": "您就问教堂。住这儿的人都知道。",
"en": "Ask for the church. Anyone who lives here knows it.",
"w": [
[
"Pregunte por la iglesia. Cualquiera que vive aquí la conozca.",
"cualquiera que 用虚拟式：viva；主句用 conoce。"
],
[
"Pida por la iglesia. Cualquiera que viva aquí la conoce.",
"问路用 preguntar por。"
]
]
},
{
"es": "Qué amable. Ojalá todos los jóvenes fueran así.",
"zh": "你真好。要是年轻人都这样就好了。",
"en": "How kind. I wish all young people were like that."
},
{
"es": "No es para tanto. Dese prisa, no vaya a ser que se enfade su mujer.",
"zh": "没那么夸张。您快点吧，免得太太生气。",
"en": "It's nothing special. Hurry up, or your wife might get cross.",
"w": [
[
"No es para tanto. Dese prisa, no vaya a ser que se enfada su mujer.",
"no vaya a ser que 用虚拟式：enfade。"
],
[
"No es por tanto. Dese prisa, no vaya a ser que se enfade su mujer.",
"固定说：no es para tanto。"
]
]
}
],
"e": [
[
"No tiene pérdida.",
"不会走错的。",
"You can't miss it."
],
[
"La calle está cortada.",
"路封了。",
"The street is closed."
],
[
"No es para tanto.",
"没那么夸张。",
"It's not a big deal."
],
[
"Me han dicho que…",
"有人告诉我……",
"I've been told that…"
]
],
"q": [
[
"Explica un camino alternativo desde tu casa al colegio.",
"讲讲从你家到学校的另一条路。",
"Explain an alternative route from your home to school."
],
[
"¿Alguna vez te han indicado mal el camino? ¿Qué pasó?",
"有人给你指错过路吗？后来怎样？",
"Has anyone ever given you wrong directions? What happened?"
]
],
"note": "no vaya a ser que… 是“免得、万一”，后面用虚拟式。"
},
{
"id": "llamadazac",
"b": "llamada",
"es": "La videollamada",
"zh": "和老朋友视频",
"ic": "1F4BB",
"who": "Pablo",
"goal": "聊变化、怀念",
"lv": "B2",
"t": [
{
"es": "Se te nota el acento distinto, ¿sabes?",
"zh": "你知道吗，你的口音听着不一样了。",
"en": "Your accent sounds different, you know?"
},
{
"es": "Es que llevo tres años sin hablarlo a diario.",
"zh": "因为我三年没有天天说了。",
"en": "It's because I haven't spoken it daily for three years.",
"w": [
[
"Es que llevo tres años sin hablándolo a diario.",
"sin 后面用原形。"
],
[
"Es que llevo tres años no hablarlo a diario.",
"“没有做”：llevar… sin + 原形。"
]
]
},
{
"es": "Pues yo te entiendo todo. ¿Echas de menos el barrio?",
"zh": "可我全听得懂。你想念咱们小区吗？",
"en": "Well, I understand everything. Do you miss the neighbourhood?"
},
{
"es": "Más de lo que imaginaba, sobre todo las tardes en la plaza.",
"zh": "比我想的还要想，尤其是在广场上的下午。",
"en": "More than I imagined, especially the afternoons in the square.",
"w": [
[
"Más que imaginaba, sobre todo las tardes en la plaza.",
"要说 más de lo que。"
],
[
"Más de lo que imaginaba, sobretodo las tardes en la plaza.",
"“尤其”分开写：sobre todo（sobretodo 是大衣）。"
]
]
},
{
"es": "La plaza ya no es lo que era. Han quitado los columpios.",
"zh": "广场不是从前那样了。秋千拆了。",
"en": "The square isn't what it was. They've taken away the swings."
},
{
"es": "¡Qué lástima que los hayan quitado! Allí nos conocimos.",
"zh": "拆掉了真可惜！我们就是在那儿认识的。",
"en": "What a pity they've taken them away! That's where we met.",
"w": [
[
"¡Qué lástima que los han quitado! Allí nos conocimos.",
"qué lástima que 用虚拟式：hayan。"
],
[
"¡Qué lástima que los hayan quitado! Allí nos sabíamos.",
"“认识”用 conocerse。"
]
]
},
{
"es": "Mi madre dice que te quedes en casa cuando vengas.",
"zh": "我妈说你来的时候住我家。",
"en": "My mum says you should stay with us when you come."
},
{
"es": "Dile que muchas gracias y que no hace falta que prepare nada.",
"zh": "替我谢谢她，跟她说什么都不用准备。",
"en": "Tell her thank you very much and that she needn't prepare anything.",
"w": [
[
"Dile que muchas gracias y que no hace falta que prepara nada.",
"no hace falta que 用虚拟式。"
],
[
"Dile que muchas gracias y que no haga falta que prepare nada.",
"这里是陈述：no hace falta。"
]
]
}
],
"e": [
[
"Llevo tres años sin…",
"我三年没有……了",
"I haven't … for three years."
],
[
"Echo de menos el barrio.",
"我想念那个小区。",
"I miss the neighbourhood."
],
[
"Ya no es lo que era.",
"不是从前的样子了。",
"It isn't what it was."
],
[
"No hace falta que…",
"不用……",
"There's no need to…"
]
],
"q": [
[
"¿Qué cosas han cambiado en tu vida en los últimos tres años?",
"这三年你的生活有什么变化？",
"What has changed in your life in the last three years?"
],
[
"¿A quién echas de menos y por qué?",
"你想念谁？为什么？",
"Who do you miss, and why?"
]
],
"note": "转述别人的要求用虚拟式：Mi madre dice que te quedes（她叫你留下）。"
},
{
"id": "consejozac",
"b": "consejo",
"es": "Un amigo con un problema",
"zh": "给朋友出主意",
"ic": "1F91D",
"who": "Pablo",
"goal": "帮朋友想办法",
"lv": "B2",
"t": [
{
"es": "Me he enterado de que Leo va contando mi secreto por ahí.",
"zh": "我听说 Leo 到处讲我的秘密。",
"en": "I've found out Leo's going around telling my secret."
},
{
"es": "¿Estás seguro de que ha sido él? A lo mejor es un rumor.",
"zh": "你确定是他吗？也许只是谣言。",
"en": "Are you sure it was him? Maybe it's a rumour.",
"w": [
[
"¿Estás seguro de que ha sido él? A lo mejor sea un rumor.",
"a lo mejor 用陈述式：es。"
],
[
"¿Estás seguro de que ha sido él? A lo mejor es una rumor.",
"rumor 是阳性：un。"
]
]
},
{
"es": "Me lo ha dicho Marta, que lo oyó en el comedor.",
"zh": "是 Marta 告诉我的，她在食堂听到的。",
"en": "Marta told me, she heard it in the canteen."
},
{
"es": "Yo que tú, hablaría con él antes de enfadarme.",
"zh": "我要是你，会先和他谈谈再生气。",
"en": "If I were you, I'd talk to him before getting angry.",
"w": [
[
"Yo que tú, hablara con él antes de enfadarme.",
"给建议用条件式：hablaría。"
],
[
"Yo que ti, hablaría con él antes de enfadarme.",
"固定说法：yo que tú。"
]
]
},
{
"es": "¿Y si me miente a la cara?",
"zh": "要是他当面撒谎呢？",
"en": "And what if he lies to my face?"
},
{
"es": "Por lo menos sabrás a qué atenerte.",
"zh": "至少你心里就有数了。",
"en": "At least you'll know where you stand.",
"w": [
[
"Por lo menos supieras a qué atenerte.",
"将来的结果：sabrás。"
],
[
"Por lo menos sabrás a qué atenderte.",
"atender 是“接待”，这里是 atenerse。"
]
]
},
{
"es": "Tienes razón. Pero me da corte ir solo.",
"zh": "你说得对。可我一个人去有点不好意思。",
"en": "You're right. But I feel awkward going alone."
},
{
"es": "Te acompaño, siempre y cuando no acabéis a gritos.",
"zh": "我陪你，只要你们别吵起来。",
"en": "I'll go with you, as long as you two don't end up shouting.",
"w": [
[
"Te acompaño, siempre y cuando no acabáis a gritos.",
"siempre y cuando 用虚拟式：acabéis。"
],
[
"Te acompaño, siempre y cuando no acabéis en grito.",
"固定说：a gritos。"
]
]
}
],
"e": [
[
"Yo que tú…",
"我要是你……",
"If I were you…"
],
[
"A lo mejor es un rumor.",
"也许只是谣言。",
"Maybe it's a rumour."
],
[
"Me da corte.",
"我不好意思。",
"I feel awkward."
],
[
"Siempre y cuando…",
"只要……",
"As long as…"
]
],
"q": [
[
"¿Qué harías si un amigo contara tu secreto?",
"朋友说出你的秘密，你会怎么做？",
"What would you do if a friend told your secret?"
],
[
"¿Cuándo es correcto contar un secreto de otra persona?",
"什么时候可以说出别人的秘密？",
"When is it right to tell someone else's secret?"
]
],
"note": "有人受伤害的秘密要告诉信任的大人，这不算“告密”。"
},
{
"id": "partidozac",
"b": "partido",
"es": "Hablar del partido",
"zh": "争论一个点球",
"ic": "1F3DF",
"who": "Pablo",
"goal": "分析比赛",
"lv": "B2",
"t": [
{
"es": "¡Menudo robo! Ese penalti no lo pita nadie.",
"zh": "太离谱了！那个点球谁都不会判。",
"en": "What a robbery! Nobody would give that penalty."
},
{
"es": "Hombre, yo diría que lo tocó un poco.",
"zh": "哎，我觉得他还是碰到了一点。",
"en": "Well, I'd say he did touch him a bit.",
"w": [
[
"Hombre, yo dijera que lo tocó un poco.",
"委婉地说看法：yo diría。"
],
[
"Hombre, yo diría que lo toque un poco.",
"说事实用陈述式：tocó。"
]
]
},
{
"es": "¡Pero si se tiró él solo!",
"zh": "明明是他自己倒的！",
"en": "But he dived all by himself!"
},
{
"es": "Aunque se tirara, el portero no debió salir así.",
"zh": "就算他假摔，守门员也不该那样冲出来。",
"en": "Even if he dived, the keeper shouldn't have come out like that.",
"w": [
[
"Aunque se tirara, el portero no debió salió así.",
"debió 后面用原形。"
],
[
"Aunque se tirará, el portero no debió salir así.",
"aunque + 假设：tirara，不是将来时。"
]
]
},
{
"es": "En eso te doy la razón. Estuvo fatal toda la noche.",
"zh": "这点我同意。他整晚都很糟。",
"en": "I'll give you that. He was awful all night."
},
{
"es": "Si hubieran jugado así desde el principio, habrían ganado.",
"zh": "要是一开始就这么踢，他们就赢了。",
"en": "If they'd played like that from the start, they'd have won.",
"w": [
[
"Si habrían jugado así desde el principio, habrían ganado.",
"si 后面不用 habrían。"
],
[
"Si hubieran jugado así desde el principio, han ganado.",
"没发生的结果：habrían ganado。"
]
]
},
{
"es": "En fin, el año que viene será.",
"zh": "算了，明年再说吧。",
"en": "Oh well, there's always next year."
},
{
"es": "Eso dijiste el año pasado, y mira cómo acabamos.",
"zh": "你去年也这么说，看看我们成什么样了。",
"en": "You said that last year, and look how we ended up.",
"w": [
[
"Eso dices el año pasado, y mira cómo acabamos.",
"去年：dijiste。"
],
[
"Eso dijiste el año pasado, y mira cómo acabemos.",
"事实用陈述式：acabamos。"
]
]
}
],
"e": [
[
"¡Menudo robo!",
"太离谱了！",
"What a robbery!"
],
[
"Yo diría que…",
"我觉得……（委婉）",
"I'd say that…"
],
[
"Te doy la razón.",
"我同意你。",
"I agree with you there."
],
[
"En fin…",
"算了……",
"Oh well…"
]
],
"q": [
[
"¿Es justo culpar al árbitro cuando tu equipo pierde?",
"自己的队输了就怪裁判，公平吗？",
"Is it fair to blame the referee when your team loses?"
],
[
"Cuenta una derrota que te dolió y qué aprendiste.",
"讲一次让你难过的失败，你学到了什么？",
"Tell me about a defeat that hurt and what you learned."
]
],
"note": "menudo + 名词表示感叹：¡Menudo partido!（什么比赛啊！）好坏都能用。"
},
{
"id": "juegozac",
"b": "juego",
"es": "¿Hace trampas?",
"zh": "朋友作弊了吗",
"ic": "1F579",
"who": "Pablo",
"goal": "定规则、解决作弊",
"lv": "B2",
"t": [
{
"es": "Oye, ¿tú crees que Hugo hace trampas?",
"zh": "喂，你觉得 Hugo 作弊吗？",
"en": "Hey, do you think Hugo cheats?"
},
{
"es": "No creo que las haga, pero gana demasiado.",
"zh": "我不觉得他作弊，但他赢得太多了。",
"en": "I don't think he does, but he wins too much.",
"w": [
[
"No creo que las hace, pero gana demasiado.",
"no creo que 用虚拟式：haga。"
],
[
"No creo que los haga, pero gana demasiado.",
"trampas 是阴性：las。"
]
]
},
{
"es": "Podríamos ponerle a prueba.",
"zh": "我们可以考验他一下。",
"en": "We could put him to the test."
},
{
"es": "Mejor le preguntamos directamente, sin acusarlo de nada.",
"zh": "最好直接问他，不要指责他。",
"en": "We'd better ask him directly, without accusing him of anything.",
"w": [
[
"Mejor le preguntamos directamente, sin acusando de nada.",
"sin + 原形：acusarlo。"
],
[
"Mejor le preguntamos directamente, sin acusarlo por nada.",
"指控用 acusar de。"
]
]
},
{
"es": "¿Y si se lo toma a mal?",
"zh": "要是他不高兴呢？",
"en": "What if he takes it badly?"
},
{
"es": "Le diremos que nos enseñe el truco, y ya está.",
"zh": "就说请他教我们诀窍，不就行了。",
"en": "We'll tell him to teach us the trick, and that's it.",
"w": [
[
"Le diremos que nos enseña el truco, y ya está.",
"“叫他教”用虚拟式：enseñe。"
],
[
"Le diremos que nos enseñe el truco, y ya es.",
"固定说：y ya está。"
]
]
},
{
"es": "Anda, cuánta diplomacia.",
"zh": "哟，真会说话。",
"en": "Wow, how diplomatic."
},
{
"es": "Ya ves. Prefiero perder una partida a perder un amigo.",
"zh": "是啊。我宁可输一局，也不想丢一个朋友。",
"en": "You see. I'd rather lose a game than lose a friend.",
"w": [
[
"Ya ves. Prefiero perder una partida de perder un amigo.",
"preferir A a B。"
],
[
"Ya ves. Prefiero pierdo una partida a perder un amigo.",
"prefiero + 原形。"
]
]
}
],
"e": [
[
"Hacer trampas.",
"作弊。",
"To cheat."
],
[
"Y ya está.",
"这样就行了。",
"And that's it."
],
[
"Se lo ha tomado a mal.",
"他不高兴了。",
"He took it badly."
],
[
"Prefiero perder a…",
"我宁可输也不……",
"I'd rather lose than…"
]
],
"q": [
[
"¿Qué harías si un amigo hiciera trampas en un juego?",
"朋友玩游戏作弊你会怎么办？",
"What would you do if a friend cheated in a game?"
],
[
"¿Es tan importante ganar? Da tu opinión.",
"赢有那么重要吗？说说看法。",
"Is winning so important? Give your opinion."
]
],
"note": "la partida 是下棋、打牌、电子游戏的一局；el partido 是球赛。"
},
{
"id": "findezac",
"b": "finde",
"es": "El reencuentro",
"zh": "停电的周末",
"ic": "1F6B2",
"who": "Pablo",
"goal": "讲一次意外经历",
"lv": "B2",
"t": [
{
"es": "¿Qué tal la casa rural? Tienes cara de no haber dormido.",
"zh": "乡间民宿怎么样？你看着像没睡觉。",
"en": "How was the country house? You look like you haven't slept."
},
{
"es": "Ni te lo imaginas. En cuanto llegamos, se fue la luz.",
"zh": "你都想不到。我们刚到就停电了。",
"en": "You can't imagine. As soon as we arrived, the power went out.",
"w": [
[
"Ni te lo imaginas. En cuanto llegáramos, se fue la luz.",
"过去的事实用陈述式：llegamos。"
],
[
"Ni te lo imaginas. En cuanto llegamos, se iba la luz.",
"突然发生：se fue。"
]
]
},
{
"es": "¡No fastidies! ¿Y qué hicisteis?",
"zh": "不会吧！那你们怎么办？",
"en": "No way! And what did you do?"
},
{
"es": "Cenamos a la luz de las velas mientras mi tío contaba historias de miedo.",
"zh": "我们点蜡烛吃晚饭，叔叔讲鬼故事。",
"en": "We had dinner by candlelight while my uncle told scary stories.",
"w": [
[
"Cenamos a la luz de las velas mientras mi tío cuente historias de miedo.",
"过去的背景：contaba。"
],
[
"Cenamos a la luz de las velas durante mi tío contaba historias de miedo.",
"后面有句子用 mientras。"
]
]
},
{
"es": "Seguro que no pegaste ojo.",
"zh": "你肯定一夜没合眼。",
"en": "I bet you didn't sleep a wink."
},
{
"es": "Estaba a punto de dormirme cuando algo arañó la puerta.",
"zh": "我快要睡着的时候，有东西抓了门。",
"en": "I was about to fall asleep when something scratched the door.",
"w": [
[
"Estaba a punto de dormirme cuando algo arañaba la puerta.",
"打断的动作用 arañó。"
],
[
"Estaba en punto de dormirme cuando algo arañó la puerta.",
"“快要”是 a punto de。"
]
]
},
{
"es": "¡Ay, madre! ¿Qué era?",
"zh": "天哪！是什么？",
"en": "Oh my! What was it?"
},
{
"es": "Un gato que se había quedado fuera. ¡Casi me da algo!",
"zh": "一只被关在外面的猫。差点吓死我！",
"en": "A cat that had been left outside. I nearly had a fit!",
"w": [
[
"Un gato que se habrá quedado fuera. ¡Casi me da algo!",
"更早发生的事：se había quedado。"
],
[
"Un gato que se había quedar fuera. ¡Casi me da algo!",
"había 后面用分词：quedado。"
]
]
}
],
"e": [
[
"Ni te lo imaginas.",
"你都想不到。",
"You can't imagine."
],
[
"No pegué ojo.",
"我一夜没合眼。",
"I didn't sleep a wink."
],
[
"Estaba a punto de…",
"我正要……",
"I was about to…"
],
[
"¡Casi me da algo!",
"差点吓死我！",
"I nearly had a fit!"
]
],
"q": [
[
"Cuenta un fin de semana en el que todo salió mal.",
"讲一个事事不顺的周末。",
"Tell me about a weekend when everything went wrong."
],
[
"Empieza una historia de miedo con «Estaba a punto de dormirme cuando…».",
"用这句话开头讲个恐怖故事。",
"Start a scary story with “I was about to fall asleep when…”."
]
],
"note": "讲故事三种过去时：había quedado 更早，estaba 背景，arañó 突然发生。"
},
{
"id": "enfadozac",
"b": "enfado",
"es": "El malentendido",
"zh": "误会与和好",
"ic": "1F494",
"who": "Pablo",
"goal": "把话说开",
"lv": "B2",
"t": [
{
"es": "Mira, no quiero que esto se quede así.",
"zh": "听着，我不想事情就这么僵着。",
"en": "Look, I don't want to leave it like this."
},
{
"es": "Yo tampoco. Me dolió que no me lo dijeras tú.",
"zh": "我也不想。你没亲口告诉我，我很难受。",
"en": "Neither do I. It hurt that you didn't tell me yourself.",
"w": [
[
"Yo tampoco. Me dolió que no me lo dijiste tú.",
"me dolió que 用虚拟式：dijeras。"
],
[
"Yo también. Me dolió que no me lo dijeras tú.",
"对方说“不”，用 tampoco。"
]
]
},
{
"es": "Pensé que te lo tomarías peor si te lo contaba.",
"zh": "我以为告诉你，你会更难过。",
"en": "I thought you'd take it worse if I told you."
},
{
"es": "Al contrario. Enterarme por otros fue lo peor.",
"zh": "正好相反。从别人那儿听说才最糟。",
"en": "On the contrary. Finding out from others was the worst part.",
"w": [
[
"Al contrario. Enterarme por otros fue el peor.",
"“最糟的事”：lo peor。"
],
[
"Al contrario. Enterándome por otros fue lo peor.",
"当主语用原形：enterarme。"
]
]
},
{
"es": "Tienes toda la razón. Metí la pata hasta el fondo.",
"zh": "你说得完全对。我大错特错。",
"en": "You're completely right. I really put my foot in it."
},
{
"es": "Bueno, yo también exageré. No debería haberte gritado.",
"zh": "算了，我也有点过分。我不该吼你。",
"en": "Well, I overreacted too. I shouldn't have shouted at you.",
"w": [
[
"Bueno, yo también exageré. No debería haberte grité.",
"haber 后面用分词：gritado。"
],
[
"Bueno, yo también exageré. No debería haber te gritado.",
"代词连在 haber 后面。"
]
]
},
{
"es": "¿Hacemos las paces, entonces?",
"zh": "那我们和好？",
"en": "So shall we make up?"
},
{
"es": "Hechas. Pero la próxima vez, me lo dices a la cara.",
"zh": "和好了。不过下次你要当面告诉我。",
"en": "Done. But next time, tell me to my face.",
"w": [
[
"Hechos. Pero la próxima vez, me lo dices a la cara.",
"paces 是阴性复数：hechas。"
],
[
"Hechas. Pero la próxima vez, me lo dices a la carta.",
"“当面”是 a la cara。"
]
]
}
],
"e": [
[
"Metí la pata.",
"我搞砸了。",
"I put my foot in it."
],
[
"Me dolió que…",
"……让我难受",
"It hurt that…"
],
[
"Hacemos las paces.",
"我们和好。",
"We make up."
],
[
"No debería haberte gritado.",
"我不该吼你。",
"I shouldn't have shouted at you."
]
],
"q": [
[
"¿Es mejor hablar enseguida o esperar a calmarse?",
"马上谈好，还是冷静后再谈？",
"Is it better to talk right away or wait until you calm down?"
],
[
"¿Cómo se pide perdón de verdad?",
"怎样才算真心道歉？",
"How do you really apologise?"
]
],
"note": "meter la pata 字面是“把脚伸进去”，意思是说错话、办错事。"
},
{
"id": "planeszac",
"b": "planes",
"es": "Cambio de planes",
"zh": "不想放朋友鸽子",
"ic": "1F4F1",
"who": "Pablo",
"goal": "委婉拒绝、协商",
"lv": "B2",
"t": [
{
"es": "Al final no me has dicho si vienes el sábado.",
"zh": "你到底还没告诉我星期六来不来。",
"en": "You still haven't told me if you're coming on Saturday."
},
{
"es": "Es que no quería decirte que sí y luego dejarte tirado.",
"zh": "因为我不想答应了又放你鸽子。",
"en": "It's that I didn't want to say yes and then let you down.",
"w": [
[
"Es que no quería decirte que sí y luego dejarte tirando.",
"固定说：dejar tirado。"
],
[
"Es que no quería decirte que sí y luego te dejar tirado.",
"代词连在原形后面：dejarte。"
]
]
},
{
"es": "Ya. ¿Es por el examen del lunes?",
"zh": "明白。是因为星期一的考试？",
"en": "I see. Is it because of Monday's exam?"
},
{
"es": "En parte. Depende de si termino el trabajo antes.",
"zh": "一部分是。看我能不能先写完作业。",
"en": "Partly. It depends on whether I finish my project first.",
"w": [
[
"En parte. Depende en si termino el trabajo antes.",
"固定搭配：depende de。"
],
[
"En parte. Depende de si termine el trabajo antes.",
"de si 用陈述式：termino。"
]
]
},
{
"es": "¿Y si lo dejamos para el domingo por la tarde?",
"zh": "那改到星期天下午呢？",
"en": "What if we leave it till Sunday afternoon?"
},
{
"es": "Me vendría de maravilla, con tal de que no sea muy tarde.",
"zh": "那太合适了，只要别太晚。",
"en": "That would suit me perfectly, as long as it's not too late.",
"w": [
[
"Me vendría de maravilla, con tal de que no es muy tarde.",
"con tal de que 用虚拟式：sea。"
],
[
"Me vendría en maravilla, con tal de que no sea muy tarde.",
"固定说：de maravilla。"
]
]
},
{
"es": "Hecho. Aviso yo a los demás.",
"zh": "就这么定。我通知其他人。",
"en": "Done. I'll let the others know."
},
{
"es": "Gracias por entenderlo. Te debo una.",
"zh": "谢谢你理解。我欠你一次。",
"en": "Thanks for understanding. I owe you one.",
"w": [
[
"Gracias para entenderlo. Te debo una.",
"“为……谢谢”用 por。"
],
[
"Gracias por entenderlo. Te debo uno.",
"固定说：te debo una。"
]
]
}
],
"e": [
[
"Te debo una.",
"我欠你一次。",
"I owe you one."
],
[
"Depende de si…",
"要看……",
"It depends on whether…"
],
[
"Me viene de maravilla.",
"对我正合适。",
"It suits me perfectly."
],
[
"No quiero dejarte tirado.",
"我不想放你鸽子。",
"I don't want to let you down."
]
],
"q": [
[
"Rechaza una invitación sin herir a tu amigo.",
"婉拒一个邀请，别伤朋友的心。",
"Turn down an invitation without hurting your friend."
],
[
"¿Qué haces cuando dos planes coinciden?",
"两个安排撞在一起你怎么办？",
"What do you do when two plans clash?"
]
],
"note": "“只要……”的三种说法：con tal de que, siempre que, siempre y cuando，后面都用虚拟式。"
},
{
"id": "palabrazac",
"b": "palabra",
"es": "Frases hechas",
"zh": "解释有意思的说法",
"ic": "1F4AD",
"who": "Pablo",
"goal": "解释一个说法",
"lv": "B2",
"t": [
{
"es": "¿Cómo que «llueve a cántaros»? ¿Qué es un cántaro?",
"zh": "“瓢泼大雨”？cántaro 是什么？",
"en": "What do you mean “it's raining pitchers”? What's a “cántaro”?"
},
{
"es": "Es una especie de jarra grande, de las que se usaban antes.",
"zh": "是一种大罐子，从前用的那种。",
"en": "It's a kind of big jug, like the ones they used in the past.",
"w": [
[
"Es un especie de jarra grande, de las que se usaban antes.",
"especie 是阴性：una。"
],
[
"Es una especie de jarra grande, de los que se usaban antes.",
"jarra 是阴性：de las que。"
]
]
},
{
"es": "Ah, o sea, que llueve muchísimo. En chino, ¿cómo se dice?",
"zh": "哦，就是说雨下得很大。中文怎么说？",
"en": "Ah, so it's raining very hard. How do you say it in Chinese?"
},
{
"es": "Decimos algo parecido a «lluvia de palangana volcada».",
"zh": "我们说类似“倾盆大雨”的话。",
"en": "We say something like “overturned basin rain”.",
"w": [
[
"Decimos algo parecido de «lluvia de palangana volcada».",
"“和……相似”：parecido a。"
],
[
"Decimos algo parecido a «lluvia de palangana volcado».",
"palangana 是阴性：volcada。"
]
]
},
{
"es": "¡Qué bueno! La idea es la misma.",
"zh": "真妙！意思一样。",
"en": "Brilliant! It's the same idea."
},
{
"es": "Sí, aunque no todas las expresiones se pueden traducir al pie de la letra.",
"zh": "对，不过不是所有说法都能逐字翻译。",
"en": "Yes, although not all expressions can be translated word for word.",
"w": [
[
"Sí, aunque no todas las expresiones se puede traducir al pie de la letra.",
"expresiones 是复数：pueden。"
],
[
"Sí, aunque no todas las expresiones se pueden traducir a la letra del pie.",
"固定说：al pie de la letra。"
]
]
},
{
"es": "Enséñame otra, que me encantan.",
"zh": "再教我一个，我太喜欢了。",
"en": "Teach me another one, I love them."
},
{
"es": "Con mucho gusto, pero me tienes que prometer que la usarás.",
"zh": "很乐意，不过你得保证会用。",
"en": "With pleasure, but you have to promise me you'll use it.",
"w": [
[
"Con mucho gusto, pero me tienes que prometer que lo usarás.",
"expresión 是阴性：la。"
],
[
"Con mucho gusto, pero me tienes que prometer la usarás.",
"少了 que。"
]
]
}
],
"e": [
[
"Es una especie de…",
"是一种……",
"It's a kind of…"
],
[
"Llueve a cántaros.",
"下着瓢泼大雨。",
"It's pouring."
],
[
"Al pie de la letra.",
"逐字地。",
"Word for word."
],
[
"O sea…",
"也就是说……",
"In other words…"
]
],
"q": [
[
"Explica en español un refrán chino.",
"用西班牙语解释一句中文俗语。",
"Explain a Chinese saying in Spanish."
],
[
"¿Qué palabra de tu idioma no tiene traducción exacta?",
"你的语言里哪个词没法准确翻译？",
"Which word in your language has no exact translation?"
]
],
"note": "有意思的说法：estar en las nubes（走神）、ser pan comido（小菜一碟）。"
},
{
"id": "cinezac",
"b": "cine",
"es": "Al salir del cine",
"zh": "聊刚看完的电影",
"ic": "1F3A5",
"who": "Pablo",
"goal": "评电影",
"lv": "B2",
"t": [
{
"es": "Pues a mí me ha parecido un rollo, qué quieres que te diga.",
"zh": "我觉得挺闷的，怎么说呢。",
"en": "Well, I found it boring, what can I say."
},
{
"es": "¿Un rollo? ¡Si me he pasado la mitad llorando!",
"zh": "闷？我可是哭了半场！",
"en": "Boring? I spent half of it crying!",
"w": [
[
"¿Un rollo? ¡Si me he pasado la mitad llorar!",
"pasarse + 时间 + -ndo。"
],
[
"¿Un rollo? ¡Si me he pasado el mitad llorando!",
"mitad 是阴性：la。"
]
]
},
{
"es": "El final se veía venir desde el principio.",
"zh": "结局从一开始就猜得到。",
"en": "You could see the ending coming from the start."
},
{
"es": "Puede que fuera previsible, pero los actores estuvieron increíbles.",
"zh": "也许能猜到，但演员演得太棒了。",
"en": "It may have been predictable, but the actors were incredible.",
"w": [
[
"Puede que era previsible, pero los actores estuvieron increíbles.",
"puede que 用虚拟式：fuera。"
],
[
"Puede que fuera previsible, pero los actores estuvieran increíbles.",
"肯定的事实用陈述式：estuvieron。"
]
]
},
{
"es": "Eso sí. La que hace de abuela se merece un premio.",
"zh": "这倒是。演奶奶的那位该得奖。",
"en": "That's true. The one who plays the grandmother deserves a prize."
},
{
"es": "Dicen que está basada en hechos reales.",
"zh": "听说是根据真事改编的。",
"en": "They say it's based on real events.",
"w": [
[
"Dicen que está basado en hechos reales.",
"película 是阴性：basada。"
],
[
"Dicen que está basada de hechos reales.",
"“根据”是 basada en。"
]
]
},
{
"es": "¿En serio? Entonces cambia la cosa.",
"zh": "真的？那就不一样了。",
"en": "Really? That changes things."
},
{
"es": "¿Ves? Si lo hubieras sabido, te habría gustado más.",
"zh": "看吧？你要是早知道，会更喜欢的。",
"en": "See? If you'd known, you'd have liked it more.",
"w": [
[
"¿Ves? Si lo habías sabido, te habría gustado más.",
"假设用 hubieras。"
],
[
"¿Ves? Si lo hubieras sabido, te habrías gustado más.",
"电影让你喜欢：te habría gustado。"
]
]
}
],
"e": [
[
"Es un rollo.",
"真无聊。",
"It's boring."
],
[
"Se veía venir.",
"早就看得出来。",
"You could see it coming."
],
[
"Basada en hechos reales.",
"根据真事改编。",
"Based on real events."
],
[
"Eso cambia la cosa.",
"那就不一样了。",
"That changes things."
]
],
"q": [
[
"Defiende una película que a los demás no les gusta.",
"为一部别人不喜欢的电影辩护。",
"Defend a film other people don't like."
],
[
"¿Prefieres los finales felices o los finales abiertos?",
"你喜欢圆满结局还是开放结局？",
"Do you prefer happy endings or open endings?"
]
],
"note": "hacer de… 是“扮演”：La que hace de abuela（演奶奶的那位）。"
},
{
"id": "piscinazac",
"b": "piscina",
"es": "En la piscina",
"zh": "劝朋友别冒险",
"ic": "1F3CA",
"who": "Pablo",
"goal": "劝阻危险的事",
"lv": "B2",
"t": [
{
"es": "¿A que no te atreves a tirarte de cabeza desde ahí?",
"zh": "你敢从那儿头朝下跳吗？",
"en": "I bet you don't dare dive in from there!"
},
{
"es": "Ni hablar. Ahí no cubre, podrías romperte el cuello.",
"zh": "没门儿。那儿水浅，可能摔断脖子。",
"en": "No way. It's shallow there, you could break your neck.",
"w": [
[
"Ni hablar. Ahí no cubre, podrías te romper el cuello.",
"代词连在原形后面：romperte。"
],
[
"Ni hablar. Ahí no cubra, podrías romperte el cuello.",
"事实用陈述式：cubre。"
]
]
},
{
"es": "Bah, el otro día lo hizo mi primo y no le pasó nada.",
"zh": "嗨，那天我表哥跳了，什么事都没有。",
"en": "Bah, my cousin did it the other day and nothing happened."
},
{
"es": "Que tuviera suerte una vez no significa que sea seguro.",
"zh": "他幸运了一次，不代表就安全。",
"en": "Just because he was lucky once doesn't mean it's safe.",
"w": [
[
"Que tuviera suerte una vez no significa que es seguro.",
"no significa que 用虚拟式：sea。"
],
[
"Que tuviera suerte una vez no signifique que sea seguro.",
"主句是陈述：significa。"
]
]
},
{
"es": "Eres igualito que mi madre.",
"zh": "你跟我妈一模一样。",
"en": "You're just like my mum."
},
{
"es": "Me lo tomaré como un cumplido. ¿Vamos al trampolín?",
"zh": "我就当是夸奖了。去跳板那边？",
"en": "I'll take that as a compliment. Shall we go to the diving board?",
"w": [
[
"Me lo tomaré como un cumpleaños. ¿Vamos al trampolín?",
"cumpleaños 是生日，夸奖是 cumplido。"
],
[
"Me lo tomaré como una cumplida. ¿Vamos al trampolín?",
"夸奖是 un cumplido。"
]
]
},
{
"es": "¡Venga! El último invita a patatas.",
"zh": "走！最后到的请吃薯片！",
"en": "Come on! Last one buys the crisps."
},
{
"es": "Trato hecho, pero sin correr, que está mojado.",
"zh": "一言为定，不过别跑，地上湿。",
"en": "Deal, but no running, it's wet.",
"w": [
[
"Trato hecho, pero sin corro, que está mojado.",
"sin 后面用原形。"
],
[
"Trato hecho, pero sin corriendo, que está mojado.",
"sin 后面用原形。"
]
]
}
],
"e": [
[
"¿A que no te atreves?",
"你敢吗？",
"I bet you don't dare!"
],
[
"Ni hablar.",
"没门儿。",
"No way."
],
[
"Ahí no cubre.",
"那儿水浅。",
"It's shallow there."
],
[
"Me lo tomo como un cumplido.",
"我就当是夸奖。",
"I'll take that as a compliment."
]
],
"q": [
[
"¿Cómo dices que no cuando te presionan tus amigos?",
"朋友怂恿你时，你怎么拒绝？",
"How do you say no when friends pressure you?"
],
[
"¿Has hecho algo peligroso por quedar bien?",
"你为了面子做过危险的事吗？",
"Have you ever done something dangerous to look good?"
]
],
"note": "no cubre 是说水没不过人（水浅）；cubre 是水深、踩不到底。"
},
{
"id": "museozac",
"b": "museo",
"es": "En el museo",
"zh": "聊一幅名画",
"ic": "1F5BC",
"who": "El guía",
"goal": "讨论艺术",
"lv": "B2",
"t": [
{
"es": "¿Qué os transmite este cuadro?",
"zh": "这幅画给你们什么感觉？",
"en": "What does this painting convey to you?"
},
{
"es": "Me da la sensación de que el pintor estaba enfadado.",
"zh": "我觉得画家当时很愤怒。",
"en": "I get the feeling the painter was angry.",
"w": [
[
"Me da la sensación de que el pintor estuviera enfadado.",
"da la sensación de que 用陈述式。"
],
[
"Me da la sensación de que el pintor era enfadado.",
"当时的情绪用 estaba。"
]
]
},
{
"es": "Vas bien encaminado. Lo pintó tras el bombardeo de un pueblo.",
"zh": "你想对路了。他是在一个小镇被轰炸后画的。",
"en": "You're on the right track. He painted it after a town was bombed."
},
{
"es": "Por eso no usó colores, ¿no? Para que resultara más triste.",
"zh": "所以他没用颜色，对吧？为了显得更悲伤。",
"en": "That's why he didn't use colours, right? To make it sadder.",
"w": [
[
"Por eso no usó colores, ¿no? Para que resultó más triste.",
"para que 用虚拟式：resultara。"
],
[
"Por eso no usó colores, ¿no? Por que resultara más triste.",
"表示目的：para que。"
]
]
},
{
"es": "Es una interpretación muy buena. ¿Y el caballo?",
"zh": "这个理解很好。那匹马呢？",
"en": "That's a very good interpretation. And the horse?"
},
{
"es": "Parece que grita. Yo diría que representa a la gente.",
"zh": "它好像在喊叫。我想它代表人民。",
"en": "It looks as if it's screaming. I'd say it represents the people.",
"w": [
[
"Parece que grite. Yo diría que representa a la gente.",
"parece que 用陈述式：grita。"
],
[
"Parece que grita. Yo diría que representa la gente.",
"指“人”要加 a。"
]
]
},
{
"es": "Hay quien dice que simboliza el sufrimiento.",
"zh": "有人说它象征苦难。",
"en": "Some say it symbolises suffering."
},
{
"es": "¿Y el pintor nunca explicó lo que quería decir?",
"zh": "画家从来没解释过他的意思吗？",
"en": "And did the painter never explain what he meant?",
"w": [
[
"¿Y el pintor nunca explicó el que quería decir?",
"“他的意思”：lo que quería decir。"
],
[
"¿Y el pintor nunca no explicó lo que quería decir?",
"nunca 在前面就不要 no。"
]
]
}
],
"e": [
[
"Me da la sensación de que…",
"我觉得好像……",
"I get the feeling that…"
],
[
"Representa…",
"它代表……",
"It represents…"
],
[
"Lo que quería decir.",
"他想表达的意思。",
"What he meant."
],
[
"Hay quien dice que…",
"有人说……",
"Some people say that…"
]
],
"q": [
[
"Describe un cuadro o una foto que te haya emocionado.",
"描述一幅打动过你的画或照片。",
"Describe a painting or photo that moved you."
],
[
"¿El arte tiene que ser bonito? ¿Por qué?",
"艺术一定要美吗？为什么？",
"Does art have to be beautiful? Why?"
]
],
"note": "他们说的是毕加索的《格尔尼卡》，在马德里的索菲亚王后博物馆。"
},
{
"id": "atraccioneszac",
"b": "atracciones",
"es": "El parque de atracciones",
"zh": "陪害怕的朋友",
"ic": "1F3A2",
"who": "Pablo",
"goal": "劝人又尊重人",
"lv": "B2",
"t": [
{
"es": "Me tiemblan las piernas solo de verlo.",
"zh": "光是看着我腿就发抖。",
"en": "My legs shake just looking at it."
},
{
"es": "Nadie te obliga. Si no te apetece, nos montamos en otra cosa.",
"zh": "没人逼你。不想坐，我们就玩别的。",
"en": "Nobody's forcing you. If you don't feel like it, we'll go on something else.",
"w": [
[
"Nadie te obliga. Si no te apetezca, nos montamos en otra cosa.",
"si 后面用陈述式：apetece。"
],
[
"Nadie no te obliga. Si no te apetece, nos montamos en otra cosa.",
"nadie 在前面就不要 no。"
]
]
},
{
"es": "Es que luego me arrepentiré de no haberlo intentado.",
"zh": "可是以后我会后悔没试过。",
"en": "But I'll regret not having tried it later."
},
{
"es": "Entonces vamos a la última fila, que dicen que impresiona menos.",
"zh": "那我们坐最后一排，听说没那么吓人。",
"en": "Then let's go in the back row, they say it's less scary.",
"w": [
[
"Entonces vamos a la última fila, que dicen que impresione menos.",
"dicen que 用陈述式。"
],
[
"Entonces vamos a la último fila, que dicen que impresiona menos.",
"fila 是阴性：última。"
]
]
},
{
"es": "¿Tú la primera vez también tenías miedo?",
"zh": "你第一次也害怕吗？",
"en": "Were you scared the first time too?"
},
{
"es": "Muchísimo. Cerré los ojos y no me enteré de nada.",
"zh": "怕极了。我闭着眼，什么都不知道。",
"en": "Terrified. I closed my eyes and missed the whole thing.",
"w": [
[
"Muchísimo. Cerré los ojos y no me enteré nada.",
"enterarse de：de nada。"
],
[
"Muchísimo. Cerré los ojos y no me enteró de nada.",
"“我”：me enteré。"
]
]
},
{
"es": "Vale. Pero si grito, no se lo cuentes a nadie.",
"zh": "好吧。不过我要是叫了，别告诉别人。",
"en": "OK. But if I scream, don't tell anyone."
},
{
"es": "Te lo prometo, por mucho que grites.",
"zh": "我保证，不管你叫得多大声。",
"en": "I promise, however much you scream.",
"w": [
[
"Te lo prometo, por mucho que gritas.",
"por mucho que 用虚拟式：grites。"
],
[
"Te lo prometo, por muy que grites.",
"动词前用 por mucho que。"
]
]
}
],
"e": [
[
"Nadie te obliga.",
"没人逼你。",
"Nobody's forcing you."
],
[
"Me arrepentiré.",
"我会后悔的。",
"I'll regret it."
],
[
"Por mucho que grites.",
"不管你怎么喊。",
"However much you scream."
],
[
"¿Te apetece?",
"你想吗？",
"Do you feel like it?"
]
],
"q": [
[
"¿De qué te arrepientes de no haber hecho?",
"你后悔没做什么事？",
"What do you regret not having done?"
],
[
"¿Cómo animas a alguien sin presionarlo?",
"怎样鼓励人又不给压力？",
"How do you encourage someone without pressuring them?"
]
],
"note": "arrepentirse de + haber + 分词：me arrepiento de no haber ido（后悔没去）。"
},
{
"id": "acampadazac",
"b": "acampada",
"es": "De acampada",
"zh": "去露营",
"ic": "26FA",
"who": "Pablo",
"goal": "应付天气变化",
"lv": "B2",
"t": [
{
"es": "Esas nubes no me gustan un pelo.",
"zh": "那些云我一点都不喜欢。",
"en": "I don't like the look of those clouds at all."
},
{
"es": "Habrá que recoger antes de que nos pille la tormenta.",
"zh": "得在暴风雨来之前收拾好。",
"en": "We'll have to pack up before the storm catches us.",
"w": [
[
"Habrá que recoger antes de que nos pilla la tormenta.",
"antes de que 用虚拟式：pille。"
],
[
"Habrá que recojamos antes de que nos pille la tormenta.",
"habrá que + 原形。"
]
]
},
{
"es": "¿Y si nos metemos debajo de ese árbol?",
"zh": "我们躲到那棵树下吧？",
"en": "What if we get under that tree?"
},
{
"es": "¡Ni se te ocurra! Los rayos caen en los árboles altos.",
"zh": "想都别想！闪电会劈高树。",
"en": "Don't even think about it! Lightning strikes tall trees.",
"w": [
[
"¡Ni se te ocurre! Los rayos caen en los árboles altos.",
"禁止别人：ni se te ocurra。"
],
[
"¡Ni te ocurras! Los rayos caen en los árboles altos.",
"固定说：ni se te ocurra。"
]
]
},
{
"es": "Entonces, al coche. ¿Has apagado bien el fuego?",
"zh": "那就去车里。火灭好了吗？",
"en": "To the car, then. Did you put the fire out properly?"
},
{
"es": "Sí, le he echado agua hasta que ha dejado de salir humo.",
"zh": "灭了，我浇水浇到不冒烟。",
"en": "Yes, I poured water on it until it stopped smoking.",
"w": [
[
"Sí, le he echado agua hasta que ha dejado salir humo.",
"“停止做”：dejar de。"
],
[
"Sí, le he hecho agua hasta que ha dejado de salir humo.",
"浇水是 echar agua：echado。"
]
]
},
{
"es": "Menos mal que has pensado en todo.",
"zh": "幸好你什么都想到了。",
"en": "Good thing you thought of everything."
},
{
"es": "En todo no: me he dejado las botas fuera.",
"zh": "没有全想到：我把靴子忘在外面了。",
"en": "Not everything: I've left my boots outside.",
"w": [
[
"En todo no: me he dejado las botes fuera.",
"botes 是罐子，靴子是 botas。"
],
[
"En todo no: me he dejada las botas fuera.",
"haber 后面分词不变：dejado。"
]
]
}
],
"e": [
[
"¡Ni se te ocurra!",
"想都别想！",
"Don't even think about it!"
],
[
"Menos mal que…",
"幸好……",
"Good thing…"
],
[
"Habrá que recoger.",
"得收拾了。",
"We'll have to pack up."
],
[
"Ha dejado de llover.",
"雨停了。",
"It's stopped raining."
]
],
"q": [
[
"¿Qué hay que hacer si te pilla una tormenta en la montaña?",
"在山里遇到暴风雨该怎么办？",
"What should you do if a storm catches you in the mountains?"
],
[
"Cuenta un plan que tuviste que cambiar por el tiempo.",
"讲一个因为天气改变的计划。",
"Tell me about a plan you had to change because of the weather."
]
],
"note": "打雷时不要躲在大树下，也不要在水边，到车里或房子里最安全。"
},
{
"id": "patineszac",
"b": "patines",
"es": "Aprender a patinar",
"zh": "学滑旱冰",
"ic": "1F6FC",
"who": "Pablo",
"goal": "教人不放弃",
"lv": "B2",
"t": [
{
"es": "Lo dejo. Esto no es lo mío.",
"zh": "我不学了，这不适合我。",
"en": "I give up. This isn't my thing."
},
{
"es": "Si te rindes ahora, no sabrás de lo que eres capaz.",
"zh": "现在放弃，你就不知道自己有多大本事。",
"en": "If you give up now, you won't know what you're capable of.",
"w": [
[
"Si te rindas ahora, no sabrás de lo que eres capaz.",
"si 后面用陈述式：rindes。"
],
[
"Si te rindes ahora, no sabrás lo que eres capaz.",
"capaz de：de lo que。"
]
]
},
{
"es": "Llevo una hora cayéndome. ¡Una hora!",
"zh": "我摔了一个小时了。一个小时！",
"en": "I've been falling for an hour. An hour!"
},
{
"es": "Ya, pero al principio te caías cada dos metros y ahora no.",
"zh": "是，可是开始你两米摔一次，现在不会了。",
"en": "Yes, but at first you fell every two metres and now you don't.",
"w": [
[
"Ya, pero al principio te caíste cada dos metros y ahora no.",
"反复发生的过去：caías。"
],
[
"Ya, pero al principio te caías cada dos metro y ahora no.",
"两米：metros。"
]
]
},
{
"es": "Bueno, visto así…",
"zh": "这么说的话……",
"en": "Well, if you look at it like that…"
},
{
"es": "Dobla más las rodillas, como si fueras a sentarte.",
"zh": "膝盖再弯一点，好像要坐下一样。",
"en": "Bend your knees more, as if you were going to sit down.",
"w": [
[
"Dobla más las rodillas, como si vas a sentarte.",
"como si 用过去虚拟式：fueras。"
],
[
"Dobla más las rodillas, como si seas a sentarte.",
"como si 用 fueras。"
]
]
},
{
"es": "¡Oye, pues funciona! ¿Quién te enseñó a ti?",
"zh": "嘿，真管用！谁教你的？",
"en": "Hey, it works! Who taught you?"
},
{
"es": "Mi abuelo, y mira que él no sabe patinar.",
"zh": "我爷爷，而且他自己还不会滑呢。",
"en": "My grandfather, and he can't even skate.",
"w": [
[
"Mi abuelo, y mira que él no sepa patinar.",
"事实用陈述式：sabe。"
],
[
"Mi abuelo, y mira que él no conoce patinar.",
"“会做”用 saber。"
]
]
}
],
"e": [
[
"Esto no es lo mío.",
"这不适合我。",
"This isn't my thing."
],
[
"Como si fueras a sentarte.",
"好像要坐下一样。",
"As if you were going to sit down."
],
[
"No te rindas.",
"别放弃。",
"Don't give up."
],
[
"Visto así…",
"这么看的话……",
"If you look at it like that…"
]
],
"q": [
[
"¿Qué has estado a punto de abandonar? ¿Por qué seguiste?",
"你差点放弃过什么？为什么坚持了？",
"What did you nearly give up? Why did you carry on?"
],
[
"Enseña a alguien a hacer algo con «como si…».",
"用“好像……”教别人做一件事。",
"Teach someone to do something using “as if…”."
]
],
"note": "como si 后面永远用过去虚拟式：como si fueras, como si tuvieras, como si supieras。"
},
{
"id": "fotoszac",
"b": "fotos",
"es": "Hacer una foto",
"zh": "照片能不能发",
"ic": "1F4F7",
"who": "Un turista",
"goal": "隐私和发照片",
"lv": "B2",
"t": [
{
"es": "¿Te importaría que subiera esta foto a internet? Sales tú al fondo.",
"zh": "我把这张照片发到网上你介意吗？你在背景里。",
"en": "Would you mind if I posted this photo online? You're in the background."
},
{
"es": "Pues la verdad es que preferiría que no lo hiciera.",
"zh": "说实话，我希望您别发。",
"en": "Actually, I'd rather you didn't.",
"w": [
[
"Pues la verdad es que preferiría que no lo hace.",
"preferiría que 用过去虚拟式：hiciera。"
],
[
"Pues la verdad es que preferiría que no lo hará.",
"preferiría que 后面不用将来时。"
]
]
},
{
"es": "Claro, claro. ¿Quieres que la borre?",
"zh": "当然当然。要我删掉吗？",
"en": "Of course. Do you want me to delete it?"
},
{
"es": "No hace falta. Basta con que me tape la cara.",
"zh": "不用。把我的脸遮住就行。",
"en": "No need. It's enough if you cover my face.",
"w": [
[
"No hace falta. Basta con que me tapa la cara.",
"basta con que 用虚拟式：tape。"
],
[
"No hace falta. Basta con que me tape el cara.",
"cara 是阴性：la。"
]
]
},
{
"es": "Mira, te he puesto un sol encima. ¿Así?",
"zh": "看，我给你加了个太阳。这样行吗？",
"en": "Look, I've put a sun over you. Like this?"
},
{
"es": "Perfecto. Así nadie sabrá quién soy.",
"zh": "太好了。这样没人知道我是谁。",
"en": "Perfect. That way nobody will know who I am.",
"w": [
[
"Perfecto. Así nadie sabrá quien soy.",
"间接疑问要重音：quién。"
],
[
"Perfecto. Así nadie no sabrá quién soy.",
"nadie 在前面就不要 no。"
]
]
},
{
"es": "Haces bien en tener cuidado.",
"zh": "你小心点是对的。",
"en": "You're right to be careful."
},
{
"es": "Mis padres me han enseñado que lo que se sube, se queda.",
"zh": "爸妈教过我：发上去的东西，就留在网上了。",
"en": "My parents taught me that what goes online stays online.",
"w": [
[
"Mis padres me han enseñado que lo que se sube, se quede.",
"事实用陈述式：queda。"
],
[
"Mis padres me han enseñado que el que se sube, se queda.",
"“……的东西”：lo que。"
]
]
}
],
"e": [
[
"Preferiría que no.",
"我希望不要。",
"I'd rather not."
],
[
"¿Te importaría que…?",
"你介意……吗？",
"Would you mind if…?"
],
[
"Basta con que…",
"只要……就够了",
"It's enough if…"
],
[
"¿Quieres que la borre?",
"要我删掉吗？",
"Do you want me to delete it?"
]
],
"q": [
[
"¿Qué fotos no deberían subirse nunca a internet?",
"哪些照片永远不该发到网上？",
"What photos should never be posted online?"
],
[
"¿Qué haces si alguien sube una foto tuya sin permiso?",
"有人没经你同意发你的照片怎么办？",
"What do you do if someone posts your photo without permission?"
]
],
"note": "别人没问就发你的照片，你有权请他删掉，也可以请大人帮忙。"
},
{
"id": "escapezac",
"b": "escape",
"es": "La sala de escape",
"zh": "玩密室逃脱",
"ic": "1F50D",
"who": "Pablo",
"goal": "推理、排除",
"lv": "B2",
"t": [
{
"es": "Nos quedan cinco minutos y seguimos atascados.",
"zh": "只剩五分钟，我们还卡着。",
"en": "We've got five minutes left and we're still stuck."
},
{
"es": "Repasemos: si el reloj está parado a las tres, será por algo.",
"zh": "理一理：钟停在三点，一定有原因。",
"en": "Let's go over it: if the clock stopped at three, there must be a reason.",
"w": [
[
"Repasemos: si el reloj esté parado a las tres, será por algo.",
"si 后面用陈述式：está。"
],
[
"Repasemos: si el reloj está parado a las tres, será para algo.",
"说原因用 por。"
]
]
},
{
"es": "Puede que sea una cifra del candado.",
"zh": "也许是密码锁的一个数字。",
"en": "It might be one digit of the padlock."
},
{
"es": "Exacto. Y el cuadro torcido debe de esconder otra.",
"zh": "没错。那幅歪的画后面应该藏着另一个。",
"en": "Exactly. And the crooked painting must be hiding another.",
"w": [
[
"Exacto. Y el cuadro torcido debe de esconda otra.",
"deber de + 原形。"
],
[
"Exacto. Y el cuadro torcido debe de esconder otro.",
"cifra 是阴性：otra。"
]
]
},
{
"es": "¡Un siete! Falta la última.",
"zh": "是七！还差最后一个。",
"en": "A seven! The last one's missing."
},
{
"es": "A no ser que las velas también cuenten. Hay cuatro.",
"zh": "除非蜡烛也算。有四根。",
"en": "Unless the candles count too. There are four.",
"w": [
[
"A no ser que las velas también cuentan. Hay cuatro.",
"a no ser que 用虚拟式：cuenten。"
],
[
"A no ser que las velas también cuenten. Están cuatro.",
"“有”用 hay。"
]
]
},
{
"es": "Tres, siete, cuatro… ¡Se ha abierto! ¡Eres un genio!",
"zh": "三、七、四……打开了！你是天才！",
"en": "Three, seven, four… It's open! You're a genius!"
},
{
"es": "Qué va. Lo hemos resuelto entre los dos.",
"zh": "哪里。是我们俩一起解开的。",
"en": "Not at all. We solved it together.",
"w": [
[
"Qué va. Lo hemos resolvido entre los dos.",
"resolver 的分词是 resuelto。"
],
[
"Qué va. Lo hemos resuelto entre los de dos.",
"“我们俩一起”：entre los dos。"
]
]
}
],
"e": [
[
"Debe de ser…",
"应该是……",
"It must be…"
],
[
"Puede que sea…",
"也许是……",
"It might be…"
],
[
"A no ser que…",
"除非……",
"Unless…"
],
[
"¡Qué va!",
"哪里！",
"Not at all!"
]
],
"q": [
[
"Inventa un enigma para que lo resuelva un amigo.",
"编一个谜题让朋友来解。",
"Make up a riddle for a friend to solve."
],
[
"¿Prefieres resolver problemas en grupo o a solas?",
"你喜欢和大家一起还是一个人解决问题？",
"Do you prefer solving problems in a group or alone?"
]
],
"note": "推测的说法：debe de ser（应该是），será（大概是），puede que sea（也许是）。"
},
{
"id": "retirozac",
"b": "retiro",
"es": "Una tarde en el Retiro",
"zh": "公园里的垃圾",
"ic": "1F6F6",
"who": "Pablo",
"goal": "环保小争论",
"lv": "B2",
"t": [
{
"es": "Déjalo ahí, ya lo recogerán los del ayuntamiento.",
"zh": "放那儿吧，市政府的人会来捡的。",
"en": "Leave it there, the council people will pick it up."
},
{
"es": "Si todos pensáramos así, esto sería un vertedero.",
"zh": "要是人人都这么想，这里就成垃圾场了。",
"en": "If we all thought like that, this would be a rubbish dump.",
"w": [
[
"Si todos pensaríamos así, esto sería un vertedero.",
"si 后面不用条件式：pensáramos。"
],
[
"Si todos pensáramos así, esto será un vertedero.",
"假设的结果：sería。"
]
]
},
{
"es": "Pero si es un papelito de nada.",
"zh": "就一张小纸片嘛。",
"en": "But it's only a tiny bit of paper."
},
{
"es": "Ya, y las tortugas del lago se lo comen creyendo que es comida.",
"zh": "是啊，湖里的乌龟会以为是食物吃下去。",
"en": "Right, and the turtles in the lake eat it thinking it's food.",
"w": [
[
"Ya, y las tortugas del lago se lo comen creando que es comida.",
"creando 是“创造”，“以为”是 creyendo。"
],
[
"Ya, y las tortugas del lago se lo comen creyendo que sea comida.",
"creer 肯定句用陈述式：es。"
]
]
},
{
"es": "Vale, vale, me has convencido. Dame la bolsa.",
"zh": "好好好，你说服我了。袋子给我。",
"en": "OK, OK, you've convinced me. Give me the bag."
},
{
"es": "Así me gusta. Cuanto antes acabemos, antes jugamos.",
"zh": "这就对了。越早弄完，越早去玩。",
"en": "That's more like it. The sooner we finish, the sooner we play.",
"w": [
[
"Así me gusta. Cuanto antes acabaremos, antes jugamos.",
"cuanto antes + 虚拟式：acabemos。"
],
[
"Así me gusta. Cuando antes acabemos, antes jugamos.",
"“越……越……”：cuanto。"
]
]
},
{
"es": "¡Mira, he encontrado una moneda! La basura da premio.",
"zh": "看，我捡到一枚硬币！捡垃圾有奖。",
"en": "Look, I've found a coin! Rubbish pays."
},
{
"es": "¿Lo ves? Hacer lo correcto siempre compensa.",
"zh": "看见了吧？做对的事总是值得的。",
"en": "You see? Doing the right thing always pays off.",
"w": [
[
"¿Lo ves? Haciendo lo correcto siempre compensa.",
"当主语用原形：hacer。"
],
[
"¿Lo ves? Hacer el correcto siempre compensa.",
"“对的事”：lo correcto。"
]
]
}
],
"e": [
[
"Me has convencido.",
"你说服我了。",
"You've convinced me."
],
[
"Cuanto antes, mejor.",
"越早越好。",
"The sooner the better."
],
[
"Si todos pensáramos así…",
"要是人人都这么想……",
"If we all thought like that…"
],
[
"Hacer lo correcto.",
"做对的事。",
"To do the right thing."
]
],
"q": [
[
"¿Qué harías para que tu ciudad estuviera más limpia?",
"怎样让你的城市更干净？",
"What would you do to make your city cleaner?"
],
[
"¿Le dirías algo a un desconocido que tira basura?",
"看到陌生人扔垃圾，你会说什么吗？",
"Would you say something to a stranger who drops litter?"
]
],
"note": "“越……越……”：Cuanto más leo, más aprendo（读得越多，学得越多）。"
},
{
"id": "menuzac",
"b": "menu",
"es": "El menú del día",
"zh": "餐厅点餐",
"ic": "1F958",
"who": "El camarero",
"goal": "替有特别要求的家人问",
"lv": "B2",
"t": [
{
"es": "¿Ya saben lo que van a tomar?",
"zh": "几位想好点什么了吗？",
"en": "Do you know what you're having yet?"
},
{
"es": "Casi. ¿Nos recomienda algo que no lleve carne?",
"zh": "差不多了。您能推荐不含肉的菜吗？",
"en": "Almost. Can you recommend something without meat?",
"w": [
[
"Casi. ¿Nos recomienda algo que no llevar carne?",
"que 后面要变位：lleve。"
],
[
"Casi. ¿Nos recomiende algo que no lleve carne?",
"提问用陈述式：recomienda。"
]
]
},
{
"es": "Las berenjenas al horno son la especialidad de la casa.",
"zh": "烤茄子是本店招牌。",
"en": "The baked aubergines are the house speciality."
},
{
"es": "Suena muy bien. ¿Son para compartir o es un plato individual?",
"zh": "听着不错。是大家分着吃的，还是一人份？",
"en": "Sounds great. Are they for sharing or is it a single portion?",
"w": [
[
"Suena muy bueno. ¿Son para compartir o es un plato individual?",
"“听着不错”：suena bien。"
],
[
"Suena muy bien. ¿Son por compartir o es un plato individual?",
"用途用 para。"
]
]
},
{
"es": "La ración da para dos personas, más o menos.",
"zh": "一份差不多够两个人。",
"en": "A portion is enough for about two people."
},
{
"es": "Entonces pediremos dos y, si nos quedamos con hambre, ya veremos.",
"zh": "那我们点两份，要是没吃饱再说。",
"en": "Then we'll order two and, if we're still hungry, we'll see.",
"w": [
[
"Entonces pediremos dos y, si nos quedaremos con hambre, ya veremos.",
"si 后面不用将来时。"
],
[
"Entonces pediremos dos y, si nos quedemos con hambre, ya veremos.",
"si 后面用陈述式：quedamos。"
]
]
},
{
"es": "Muy bien pensado. Hoy la gente pide de más y luego sobra.",
"zh": "想得周到。现在人们点太多，最后剩下。",
"en": "Good thinking. People order too much these days and there's food left over."
},
{
"es": "Si sobrara algo, ¿nos lo podría poner para llevar?",
"zh": "万一有剩的，可以给我们打包吗？",
"en": "If there were any left, could you pack it for us to take away?",
"w": [
[
"Si sobraría algo, ¿nos lo podría poner para llevar?",
"si 后面不用条件式：sobrara。"
],
[
"Si sobrara algo, ¿nos lo podría poner por llevar?",
"“打包”：para llevar。"
]
]
}
],
"e": [
[
"¿Qué nos recomienda?",
"您推荐什么？",
"What do you recommend?"
],
[
"Algo que no lleve carne.",
"不含肉的东西。",
"Something without meat."
],
[
"Para compartir.",
"分着吃。",
"For sharing."
],
[
"¿Nos lo pone para llevar?",
"能给我们打包吗？",
"Could you pack it to take away?"
]
],
"q": [
[
"¿Qué se puede hacer para no tirar comida?",
"怎样才能不浪费食物？",
"What can we do to avoid wasting food?"
],
[
"Recomienda un plato a alguien que no come carne.",
"给不吃肉的人推荐一道菜。",
"Recommend a dish to someone who doesn't eat meat."
]
],
"note": "找“还不确定有没有”的东西，后面用虚拟式：algo que no lleve carne。"
},
{
"id": "churroszac",
"b": "churros",
"es": "Chocolate con churros",
"zh": "有人插队",
"ic": "2615",
"who": "El camarero",
"goal": "排队插队",
"lv": "B2",
"t": [
{
"es": "¡El siguiente! ¿Quién va ahora?",
"zh": "下一位！现在到谁了？",
"en": "Next! Who's next?"
},
{
"es": "Disculpe, creo que esa señora se ha colado sin querer.",
"zh": "不好意思，那位女士好像不小心插队了。",
"en": "Excuse me, I think that lady has jumped the queue by accident.",
"w": [
[
"Disculpe, creo que esa señora se haya colado sin querer.",
"creo que 用陈述式：ha。"
],
[
"Disculpe, creo que esa señora se ha colada sin querer.",
"haber 后面分词不变：colado。"
]
]
},
{
"es": "Ah, no me había dado cuenta. Pues dime, joven.",
"zh": "啊，我没注意到。那你说吧，小朋友。",
"en": "Ah, I hadn't noticed. Go on then, young one."
},
{
"es": "No importa, si tiene prisa puede pasar ella antes.",
"zh": "没关系，她要是急，可以先来。",
"en": "It doesn't matter, if she's in a hurry she can go first.",
"w": [
[
"No importa, si tenga prisa puede pasar ella antes.",
"si 后面用陈述式：tiene。"
],
[
"No importa, si es prisa puede pasar ella antes.",
"“着急”：tener prisa。"
]
]
},
{
"es": "¡Qué educación! Así da gusto.",
"zh": "真有礼貌！真让人高兴。",
"en": "What manners! It's a pleasure."
},
{
"es": "¿Me pondría seis porras bien hechas y tres chocolates?",
"zh": "能给我六根炸透的粗油条和三杯热巧克力吗？",
"en": "Could I have six well-done porras and three hot chocolates?",
"w": [
[
"¿Me pondría seis porras bien hechos y tres chocolates?",
"porras 是阴性：hechas。"
],
[
"¿Me pusiera seis porras bien hechas y tres chocolates?",
"客气的请求：pondría。"
]
]
},
{
"es": "Marchando. Y dos de regalo, por la paciencia.",
"zh": "马上来。再送两根，奖励你的耐心。",
"en": "Coming up. And two on the house, for your patience."
},
{
"es": "¡Muchísimas gracias! No me lo esperaba.",
"zh": "太谢谢了！真没想到。",
"en": "Thank you so much! I wasn't expecting that.",
"w": [
[
"¡Muchísimas gracias! No lo me esperaba.",
"顺序：me lo。"
],
[
"¡Muchísimas gracias! No me lo esperara.",
"说事实：esperaba。"
]
]
}
],
"e": [
[
"Se ha colado.",
"他（她）插队了。",
"He (she) jumped the queue."
],
[
"Sin querer.",
"不是故意的。",
"By accident."
],
[
"Así da gusto.",
"真让人高兴。",
"It's a pleasure."
],
[
"No me lo esperaba.",
"我没想到。",
"I wasn't expecting it."
]
],
"q": [
[
"¿Qué dices cuando alguien se cuela?",
"有人插队时你说什么？",
"What do you say when someone jumps the queue?"
],
[
"¿Has cedido tu turno alguna vez? ¿A quién?",
"你让过别人先来吗？让给谁？",
"Have you ever given up your turn? To whom?"
]
],
"note": "porras 是比 churros 粗的油条。¡Marchando! 是服务员说的“马上来！”"
},
{
"id": "restaurantezac",
"b": "restaurante",
"es": "En el restaurante",
"zh": "菜上错了",
"ic": "1F37D",
"who": "El camarero",
"goal": "冷静地投诉",
"lv": "B2",
"t": [
{
"es": "¿Hay algún problema con la comida?",
"zh": "菜有什么问题吗？",
"en": "Is there a problem with the food?"
},
{
"es": "Verá, llevamos cuarenta minutos esperando y esto no es lo que pedimos.",
"zh": "是这样，我们等了四十分钟，而且这不是我们点的。",
"en": "You see, we've been waiting forty minutes and this isn't what we ordered.",
"w": [
[
"Verá, llevamos cuarenta minutos esperar y esto no es lo que pedimos.",
"llevar + 时间 + -ndo。"
],
[
"Verá, llevamos cuarenta minutos esperando y esto no es que pedimos.",
"“我们点的东西”：lo que pedimos。"
]
]
},
{
"es": "Le pido disculpas. Hoy nos falta personal.",
"zh": "非常抱歉。今天我们人手不够。",
"en": "I apologise. We're short of staff today."
},
{
"es": "Lo entiendo, pero mi hermana tiene alergia y podría haber sido grave.",
"zh": "我理解，可是我妹妹过敏，本来可能很严重。",
"en": "I understand, but my sister has an allergy and it could have been serious.",
"w": [
[
"Lo entiendo, pero mi hermana es alergia y podría haber sido grave.",
"“过敏”：tener alergia。"
],
[
"Lo entiendo, pero mi hermana tiene alergia y podría ha sido grave.",
"podría + haber。"
]
]
},
{
"es": "Tiene toda la razón. Se lo cambio inmediatamente, sin coste.",
"zh": "您说得对。我马上换，不收钱。",
"en": "You're absolutely right. I'll change it immediately, at no charge."
},
{
"es": "Se lo agradezco. Y asegúrese de que no lleve frutos secos, por favor.",
"zh": "谢谢您。请务必确认里面没有坚果。",
"en": "I appreciate it. And please make sure it has no nuts.",
"w": [
[
"Se lo agradezco. Y asegúrate de que no lleve frutos secos, por favor.",
"对 usted：asegúrese。"
],
[
"Se lo agradezco. Y asegúrese de que no lleve frutas secas, por favor.",
"坚果是 frutos secos；frutas secas 是果干。"
]
]
},
{
"es": "Hablaré yo mismo con la cocina.",
"zh": "我亲自去跟厨房说。",
"en": "I'll speak to the kitchen myself."
},
{
"es": "Gracias. Así nos quedamos más tranquilos.",
"zh": "谢谢，这样我们就放心了。",
"en": "Thank you. That puts our minds at rest.",
"w": [
[
"Gracias. Así nos quedamos más tranquilo.",
"我们是复数：tranquilos。"
],
[
"Gracias. Así nos quedamos más tranquilamente.",
"quedarse + 形容词：tranquilos。"
]
]
}
],
"e": [
[
"Esto no es lo que pedimos.",
"这不是我们点的。",
"This isn't what we ordered."
],
[
"Llevamos cuarenta minutos esperando.",
"我们等了四十分钟了。",
"We've been waiting forty minutes."
],
[
"Tiene alergia a los frutos secos.",
"他（她）对坚果过敏。",
"He (she) is allergic to nuts."
],
[
"Se lo agradezco.",
"谢谢您。",
"I appreciate it."
]
],
"q": [
[
"¿Cómo se puede protestar sin ser maleducado?",
"怎样投诉又不失礼貌？",
"How can you complain without being rude?"
],
[
"Cuenta una vez que te trataron mal en una tienda o un bar.",
"讲一次在店里受到不好对待的经历。",
"Tell me about a time you were treated badly in a shop or café."
]
],
"note": "过敏可能很危险，一定要提前告诉服务员，并且让大人知道。"
},
{
"id": "pizzazac",
"b": "pizza",
"es": "Pedir una pizza",
"zh": "披萨没送到",
"ic": "1F355",
"who": "El empleado",
"goal": "电话里解决问题",
"lv": "B2",
"t": [
{
"es": "Pizzería Roma, buenas noches. ¿Dígame?",
"zh": "罗马披萨店，晚上好。请讲。",
"en": "Pizzería Roma, good evening. How can I help?"
},
{
"es": "Hola, he pedido hace una hora y todavía no ha llegado nada.",
"zh": "你好，我一小时前点的，还什么都没到。",
"en": "Hi, I ordered an hour ago and nothing has arrived yet.",
"w": [
[
"Hola, he pedido desde hace una hora y todavía no ha llegado nada.",
"“一小时前”：hace una hora。"
],
[
"Hola, he pedido hace una hora y todavía no ha llegado algo.",
"否定句用 nada。"
]
]
},
{
"es": "Me consta que el repartidor salió hace rato. ¿Me confirma la calle?",
"zh": "我这边显示外卖员早就出发了。能确认一下街道吗？",
"en": "My records show the driver left a while ago. Can you confirm the street?"
},
{
"es": "Calle del Olmo, dieciséis. No me extrañaría que hubiera ido al sesenta.",
"zh": "榆树街十六号。他要是去了六十号，我也不奇怪。",
"en": "Sixteen, Olmo Street. I wouldn't be surprised if he'd gone to number sixty.",
"w": [
[
"Calle del Olmo, dieciséis. No me extrañaría que había ido al sesenta.",
"no me extrañaría que 用 hubiera。"
],
[
"Calle del Olmo, dieciséis. No me extrañaría que iría al sesenta.",
"从句不用条件式。"
]
]
},
{
"es": "¡Efectivamente! Tengo apuntado el sesenta. Fallo mío.",
"zh": "果然！我记成六十号了。是我的错。",
"en": "Indeed! I've got sixty written down. My mistake."
},
{
"es": "Suele pasar, se confunden mucho por teléfono.",
"zh": "常有的事，电话里很容易听混。",
"en": "It often happens, they get mixed up a lot on the phone.",
"w": [
[
"Suele pasa, se confunden mucho por teléfono.",
"soler + 原形。"
],
[
"Suele pasar, se confunde muchos por teléfono.",
"两个数字：se confunden mucho。"
]
]
},
{
"es": "En diez minutos la tiene ahí, y le regalamos el postre.",
"zh": "十分钟就到，另外送您甜点。",
"en": "You'll have it in ten minutes, and dessert's on us."
},
{
"es": "Genial. Con tal de que llegue caliente, nos conformamos.",
"zh": "太好了。只要是热的，我们就满意了。",
"en": "Great. As long as it arrives hot, we're happy.",
"w": [
[
"Genial. Con tal de que llega caliente, nos conformamos.",
"con tal de que 用虚拟式：llegue。"
],
[
"Genial. Con tal de que llegue caliente, nos conformemos.",
"主句用陈述式。"
]
]
}
],
"e": [
[
"Todavía no ha llegado.",
"还没到。",
"It hasn't arrived yet."
],
[
"Suele pasar.",
"常有的事。",
"It often happens."
],
[
"Fallo mío.",
"我的错。",
"My mistake."
],
[
"Con tal de que llegue caliente.",
"只要是热的。",
"As long as it arrives hot."
]
],
"q": [
[
"¿Te resulta difícil hablar por teléfono en otro idioma? ¿Por qué?",
"用外语打电话对你来说难吗？为什么？",
"Do you find it hard to talk on the phone in another language? Why?"
],
[
"Llama para reclamar un paquete que no ha llegado.",
"打电话询问一个没到的包裹。",
"Phone to complain about a parcel that hasn't arrived."
]
],
"note": "dieciséis（16）和 sesenta（60）、doce（12）和 dos（2）在电话里很容易听错，可以一个数字一个数字地说。"
},
{
"id": "frutazac",
"b": "fruta",
"es": "En la frutería",
"zh": "水果涨价了",
"ic": "1F34E",
"who": "El frutero",
"goal": "谈季节和产地",
"lv": "B2",
"t": [
{
"es": "Las cerezas están por las nubes este año, te lo advierto.",
"zh": "先说好，今年樱桃贵得离谱。",
"en": "I warn you, cherries are sky-high this year."
},
{
"es": "¿Y eso? ¿Es que ha habido mala cosecha?",
"zh": "怎么回事？是收成不好吗？",
"en": "How come? Has there been a bad harvest?",
"w": [
[
"¿Y eso? ¿Es que ha estado mala cosecha?",
"“有过”：ha habido。"
],
[
"¿Y eso? ¿Es que ha habido malo cosecha?",
"cosecha 是阴性：mala。"
]
]
},
{
"es": "Granizó en mayo y se perdió casi la mitad.",
"zh": "五月下了冰雹，损失了将近一半。",
"en": "It hailed in May and almost half was lost."
},
{
"es": "Pobres agricultores. ¿Qué me aconseja, entonces?",
"zh": "农民真可怜。那您建议买什么？",
"en": "Poor farmers. What do you advise, then?",
"w": [
[
"Pobres agricultores. ¿Qué me aconseje, entonces?",
"提问用陈述式：aconseja。"
],
[
"Agricultores pobres. ¿Qué me aconseja, entonces?",
"放后面是“没钱的”，表示同情放前面。"
]
]
},
{
"es": "El melocotón, que es de aquí al lado y está en su punto.",
"zh": "桃子，就是附近产的，正当熟。",
"en": "The peaches: they're from just down the road and perfectly ripe."
},
{
"es": "Mejor, así no viene en avión desde la otra punta del mundo.",
"zh": "那更好，不用从世界另一头坐飞机来。",
"en": "Even better, so it doesn't come by plane from the other end of the world.",
"w": [
[
"Mejor, así no venga en avión desde la otra punta del mundo.",
"así + 结果用陈述式：viene。"
],
[
"Mejor, así no viene en avión desde el otro punto del mundo.",
"固定说：la otra punta。"
]
]
},
{
"es": "Así se habla. ¿Cuántos te pongo?",
"zh": "说得好。给你几个？",
"en": "Well said. How many shall I give you?"
},
{
"es": "Seis, pero que no estén demasiado maduros, que son para el jueves.",
"zh": "六个，别太熟，是星期四吃的。",
"en": "Six, but not too ripe, they're for Thursday.",
"w": [
[
"Seis, pero que no están demasiado maduros, que son para el jueves.",
"提要求用虚拟式：estén。"
],
[
"Seis, pero que no estén demasiado maduros, que son por el jueves.",
"期限用 para。"
]
]
}
],
"e": [
[
"Están por las nubes.",
"贵得离谱。",
"They're sky-high."
],
[
"Está en su punto.",
"正合适、正当熟。",
"It's just right."
],
[
"¿Y eso?",
"怎么回事？",
"How come?"
],
[
"¿Qué me aconseja?",
"您建议什么？",
"What do you advise?"
]
],
"q": [
[
"¿Por qué es bueno comprar fruta de temporada?",
"为什么买当季水果好？",
"Why is it good to buy seasonal fruit?"
],
[
"¿Qué productos vienen de muy lejos en tu cocina?",
"你家厨房里什么东西是从很远来的？",
"Which products in your kitchen come from far away?"
]
],
"note": "estar por las nubes（在云上）是“价格很高”；estar en las nubes（在云里）是“走神”。"
},
{
"id": "tortillazac",
"b": "tortilla",
"es": "Hacer una tortilla",
"zh": "学做土豆蛋饼",
"ic": "1F95A",
"who": "El abuelo",
"goal": "关于家庭口味的玩笑争论",
"lv": "B2",
"t": [
{
"es": "A ver, la pregunta del millón: ¿con cebolla o sin cebolla?",
"zh": "来，终极问题：放洋葱还是不放？",
"en": "Right, the million-dollar question: with onion or without?"
},
{
"es": "Con cebolla, por supuesto. Sin ella queda sosa.",
"zh": "当然放。不放就没味道。",
"en": "With onion, of course. Without it, it's bland.",
"w": [
[
"Con cebolla, por supuesto. Sin ella queda soso.",
"tortilla 是阴性：sosa。"
],
[
"Con cebolla, por supuesto. Sin la queda sosa.",
"介词后用 ella。"
]
]
},
{
"es": "Tu abuela diría que eso es un delito.",
"zh": "你奶奶会说这是犯罪。",
"en": "Your grandmother would say that's a crime."
},
{
"es": "Pues si la abuela no se entera, no pasa nada.",
"zh": "只要奶奶不知道，就没事。",
"en": "Well, if Grandma doesn't find out, it's fine.",
"w": [
[
"Pues si la abuela no se entere, no pasa nada.",
"si 后面用陈述式：entera。"
],
[
"Pues si la abuela no entera, no pasa nada.",
"要有 se：enterarse。"
]
]
},
{
"es": "Venga, dale la vuelta tú. Sin miedo.",
"zh": "来，你来翻面。别怕。",
"en": "Go on, you flip it. Don't be afraid."
},
{
"es": "¿Y si se me cae al suelo?",
"zh": "要是我掉地上怎么办？",
"en": "What if I drop it on the floor?",
"w": [
[
"¿Y si me caigo al suelo?",
"这是“我摔倒”，弄掉东西：se me cae。"
],
[
"¿Y si se me caiga al suelo?",
"si 后面用陈述式：cae。"
]
]
},
{
"es": "Entonces cenaremos bocadillos. ¡A la de tres!",
"zh": "那我们就吃三明治。数到三！",
"en": "Then we'll have sandwiches. On three!"
},
{
"es": "¡Toma! Ha salido redonda. Ya puedo abrir un restaurante.",
"zh": "哈！圆圆的。我可以开餐厅了。",
"en": "Yes! It's come out perfectly round. Now I can open a restaurant.",
"w": [
[
"¡Toma! Ha salido redondo. Ya puedo abrir un restaurante.",
"tortilla 是阴性：redonda。"
],
[
"¡Toma! Ha salido redonda. Ya puedo abierto un restaurante.",
"puedo + 原形。"
]
]
}
],
"e": [
[
"Está sosa.",
"没味道。",
"It's bland."
],
[
"Se me ha caído.",
"我不小心弄掉了。",
"I've dropped it."
],
[
"Dale la vuelta.",
"把它翻过来。",
"Turn it over."
],
[
"¡A la de tres!",
"数到三！",
"On three!"
]
],
"q": [
[
"¿Qué plato provoca discusiones en tu familia?",
"你们家对哪道菜有争论？",
"Which dish causes arguments in your family?"
],
[
"Defiende la tortilla con o sin cebolla.",
"为“放洋葱”或“不放洋葱”辩护。",
"Defend omelette with or without onion."
]
],
"note": "“不小心”的说法：se me ha caído（掉了）、se me ha olvidado（忘了）、se me ha roto（碎了）。"
},
{
"id": "bocadillozac",
"b": "bocadillo",
"es": "La merienda",
"zh": "还差五十分",
"ic": "1F96A",
"who": "El dependiente",
"goal": "钱不够怎么办",
"lv": "B2",
"t": [
{
"es": "Son cuatro con cincuenta.",
"zh": "四块五。",
"en": "That's four fifty."
},
{
"es": "Uy, qué apuro. Me faltan cincuenta céntimos.",
"zh": "哎呀，好尴尬。我差五十分。",
"en": "Oops, how embarrassing. I'm fifty cents short.",
"w": [
[
"Uy, qué apuro. Me falta cincuenta céntimos.",
"五十分是复数：faltan。"
],
[
"Uy, qué apuro. Falto cincuenta céntimos.",
"“我缺”：me faltan。"
]
]
},
{
"es": "No te preocupes, ya me los darás otro día.",
"zh": "没关系，改天给我就行。",
"en": "Don't worry, you can give them to me another day."
},
{
"es": "¿De verdad? Se los traigo mañana sin falta.",
"zh": "真的？我明天一定拿来。",
"en": "Really? I'll bring them tomorrow without fail.",
"w": [
[
"¿De verdad? Se los traigo mañana sin faltar.",
"固定说：sin falta。"
],
[
"¿De verdad? Le los traigo mañana sin falta.",
"le + los 变成 se los。"
]
]
},
{
"es": "Me fío de ti. Tu hermano también viene por aquí, ¿no?",
"zh": "我信得过你。你哥哥也常来，对吧？",
"en": "I trust you. Your brother comes here too, doesn't he?"
},
{
"es": "Sí, y como se entere, se va a reír de mí un mes.",
"zh": "对，他要是知道了，会笑我一个月。",
"en": "Yes, and if he finds out, he'll laugh at me for a month.",
"w": [
[
"Sí, y como se entera, se va a reír de mí un mes.",
"como + 虚拟式表示“万一”：entere。"
],
[
"Sí, y como se entere, se va a reír a mí un mes.",
"“笑某人”：reírse de。"
]
]
},
{
"es": "Será nuestro secreto, entonces.",
"zh": "那就是我们的秘密。",
"en": "It'll be our secret, then."
},
{
"es": "Es usted un sol. Hasta mañana.",
"zh": "您真好。明天见。",
"en": "You're a star. See you tomorrow.",
"w": [
[
"Está usted un sol. Hasta mañana.",
"夸人用 ser un sol。"
],
[
"Es usted una sol. Hasta mañana.",
"sol 是阳性：un sol。"
]
]
}
],
"e": [
[
"Me faltan cincuenta céntimos.",
"我差五十分。",
"I'm fifty cents short."
],
[
"Sin falta.",
"一定。",
"Without fail."
],
[
"¡Qué apuro!",
"好尴尬！",
"How embarrassing!"
],
[
"Es usted un sol.",
"您真好。",
"You're a star."
]
],
"q": [
[
"¿Te ha pasado algo así al pagar? ¿Qué hiciste?",
"付钱时你遇到过这种事吗？怎么办的？",
"Has something like this happened to you when paying? What did you do?"
],
[
"¿En quién confías y por qué?",
"你信任谁？为什么？",
"Who do you trust, and why?"
]
],
"note": "fiarse de alguien = 信任某人。ser un sol（是个太阳）是夸人好。"
},
{
"id": "vueltazac",
"b": "vuelta",
"es": "De vuelta al cole",
"zh": "适应新学校",
"ic": "1F3EB",
"who": "El profesor",
"goal": "谈适应新环境",
"lv": "B2",
"t": [
{
"es": "¿Qué tal te estás adaptando? Tus compañeros hablan muy bien de ti.",
"zh": "你适应得怎么样？同学们都夸你。",
"en": "How are you settling in? Your classmates speak very well of you."
},
{
"es": "Mejor de lo que pensaba, aunque me cuesta seguir las bromas.",
"zh": "比我想的好，不过跟上玩笑有点难。",
"en": "Better than I thought, though I find it hard to follow the jokes.",
"w": [
[
"Mejor de lo que pensaba, aunque cuesto seguir las bromas.",
"“对我来说难”：me cuesta。"
],
[
"Mejor que pensaba, aunque me cuesta seguir las bromas.",
"要说 mejor de lo que。"
]
]
},
{
"es": "Es lo último que se aprende en un idioma. Date tiempo.",
"zh": "这是学语言时最后才学会的。给自己点时间。",
"en": "It's the last thing you learn in a language. Give yourself time."
},
{
"es": "A veces me río sin haber entendido nada.",
"zh": "有时候我什么都没听懂也跟着笑。",
"en": "Sometimes I laugh without having understood anything.",
"w": [
[
"A veces me río sin haber entendido algo.",
"sin… nada。"
],
[
"A veces me río sin había entendido nada.",
"sin + haber。"
]
]
},
{
"es": "¡Eso lo hacemos todos! ¿Hay algo que pueda hacer por ti?",
"zh": "我们都这样！有什么我能帮你的吗？",
"en": "We all do that! Is there anything I can do for you?"
},
{
"es": "Me ayudaría que explicara las palabras nuevas en la pizarra.",
"zh": "您要是能把生词写在黑板上讲讲，会对我有帮助。",
"en": "It would help me if you explained the new words on the board.",
"w": [
[
"Me ayudaría que explica las palabras nuevas en la pizarra.",
"me ayudaría que 用 explicara。"
],
[
"Me ayudaría que explicará las palabras nuevas en la pizarra.",
"从句不用将来时。"
]
]
},
{
"es": "Cuenta con ello. Le vendrá bien a toda la clase.",
"zh": "包在我身上。对全班都有好处。",
"en": "You can count on it. It'll be good for the whole class."
},
{
"es": "Gracias, profe. Me siento mucho más a gusto ahora.",
"zh": "谢谢老师。我现在自在多了。",
"en": "Thanks, sir. I feel much more at ease now.",
"w": [
[
"Gracias, profe. Me siento mucho más de gusto ahora.",
"固定说：a gusto。"
],
[
"Gracias, profe. Me siento muy más a gusto ahora.",
"“……得多”：mucho más。"
]
]
}
],
"e": [
[
"Me cuesta seguir las bromas.",
"我很难跟上玩笑。",
"I find it hard to follow the jokes."
],
[
"Mejor de lo que pensaba.",
"比我想的好。",
"Better than I thought."
],
[
"Me siento a gusto.",
"我觉得自在。",
"I feel at ease."
],
[
"Cuenta con ello.",
"包在我身上。",
"You can count on it."
]
],
"q": [
[
"¿Qué consejo le darías a alguien que llega nuevo a tu país?",
"你会给刚到你们国家的人什么建议？",
"What advice would you give someone new to your country?"
],
[
"¿Cuándo te has sentido fuera de lugar?",
"你什么时候觉得自己格格不入？",
"When have you felt out of place?"
]
],
"note": "costar 除了“值多少钱”，还表示“觉得难”：Me cuesta levantarme temprano。"
},
{
"id": "examenzac",
"b": "examen",
"es": "Antes del examen",
"zh": "考试前问同学",
"ic": "1F4DD",
"who": "Pablo",
"goal": "谈学习方法和诚实",
"lv": "B2",
"t": [
{
"es": "Oye, ¿me dejas copiarte mañana? Voy fatal.",
"zh": "喂，明天让我抄你的行吗？我完蛋了。",
"en": "Hey, can I copy from you tomorrow? I'm doing terribly."
},
{
"es": "No me pongas en ese compromiso, que nos la jugamos los dos.",
"zh": "别让我为难，那样我们俩都要冒险。",
"en": "Don't put me in that position, we'd both be taking a risk.",
"w": [
[
"No me pones en ese compromiso, que nos la jugamos los dos.",
"否定命令用虚拟式：no me pongas。"
],
[
"No me pongas en esa compromiso, que nos la jugamos los dos.",
"compromiso 是阳性：ese。"
]
]
},
{
"es": "Es que no me ha dado tiempo a estudiar.",
"zh": "可是我没时间复习。",
"en": "But I haven't had time to study."
},
{
"es": "Todavía estás a tiempo. Te resumo lo más importante.",
"zh": "现在还来得及。我给你总结重点。",
"en": "There's still time. I'll sum up the most important things for you.",
"w": [
[
"Todavía eres a tiempo. Te resumo lo más importante.",
"固定说：estar a tiempo。"
],
[
"Todavía estás a tiempo. Te resumo el más importante.",
"“重点”：lo más importante。"
]
]
},
{
"es": "¿Harías eso por mí?",
"zh": "你愿意为我这么做？",
"en": "You'd do that for me?"
},
{
"es": "Claro, pero apaga el móvil, que así no hay quien se concentre.",
"zh": "当然，不过关掉手机，这样谁能专心啊。",
"en": "Sure, but turn off your phone, nobody can concentrate like this.",
"w": [
[
"Claro, pero apaga el móvil, que así no hay quien se concentra.",
"no hay quien 用虚拟式：concentre。"
],
[
"Claro, pero apague el móvil, que así no hay quien se concentre.",
"对朋友用 tú：apaga。"
]
]
},
{
"es": "Apagado. ¿Por dónde empezamos?",
"zh": "关了。从哪儿开始？",
"en": "It's off. Where do we start?"
},
{
"es": "Por lo que peor lleves. Lo fácil, para el final.",
"zh": "从你最不会的开始。简单的留到最后。",
"en": "With whatever you're worst at. The easy stuff last.",
"w": [
[
"Por lo que más peor lleves. Lo fácil, para el final.",
"peor 前不加 más。"
],
[
"Por lo que peor lleves. El fácil, para el final.",
"“简单的部分”：lo fácil。"
]
]
}
],
"e": [
[
"Todavía estás a tiempo.",
"现在还来得及。",
"There's still time."
],
[
"No me pongas en un compromiso.",
"别让我为难。",
"Don't put me in an awkward position."
],
[
"Lo más importante.",
"最重要的。",
"The most important thing."
],
[
"¿Por dónde empezamos?",
"从哪儿开始？",
"Where do we start?"
]
],
"q": [
[
"¿Dejarías que un amigo te copiara? ¿Por qué?",
"你会让朋友抄你的吗？为什么？",
"Would you let a friend copy from you? Why?"
],
[
"¿Cuál es tu mejor truco para memorizar?",
"你记东西最好的诀窍是什么？",
"What's your best trick for memorising?"
]
],
"note": "lo + 形容词 = “……的部分”：lo fácil（简单的）、lo difícil（难的）、lo mejor（最好的）。"
},
{
"id": "excursionzac",
"b": "excursion",
"es": "La excursión del cole",
"zh": "有人走丢了",
"ic": "1F68C",
"who": "El profesor",
"goal": "出了小状况",
"lv": "B2",
"t": [
{
"es": "Falta alguien. ¿Habéis visto a Nico?",
"zh": "少了一个人。你们看到 Nico 了吗？",
"en": "Someone's missing. Have you seen Nico?"
},
{
"es": "La última vez que lo vi estaba comprando un imán.",
"zh": "我最后一次看见他，他在买冰箱贴。",
"en": "The last time I saw him he was buying a magnet.",
"w": [
[
"La última vez que lo veía estaba comprando un imán.",
"某一次：vi。"
],
[
"La última vez que lo vi estuviera comprando un imán.",
"说事实：estaba。"
]
]
},
{
"es": "El autobús sale en diez minutos. No os mováis de aquí.",
"zh": "车还有十分钟开。你们别离开这儿。",
"en": "The bus leaves in ten minutes. Don't move from here."
},
{
"es": "¿Y si lo llamamos? Creo que Marta tiene su número.",
"zh": "给他打电话吧？Marta 好像有他的号码。",
"en": "What if we call him? I think Marta has his number.",
"w": [
[
"¿Y si lo llamemos? Creo que Marta tiene su número.",
"y si + 陈述式：llamamos。"
],
[
"¿Y si lo llamamos? Creo que Marta tenga su número.",
"creo que 用陈述式：tiene。"
]
]
},
{
"es": "Buena idea… Dice que se ha quedado encerrado en el baño.",
"zh": "好主意……他说他被锁在厕所里了。",
"en": "Good idea… He says he's got locked in the toilet."
},
{
"es": "¡Pobre! Avise al guardia para que le abra.",
"zh": "真可怜！请告诉保安去给他开门。",
"en": "Poor thing! Tell the guard so he can open the door.",
"w": [
[
"¡Pobre! Avise al guardia para que le abre.",
"para que 用虚拟式：abra。"
],
[
"¡Pobre! Avise el guardia para que le abra.",
"“通知某人”：al guardia。"
]
]
},
{
"es": "Voy ahora mismo. Tú, encárgate de que nadie se mueva.",
"zh": "我马上去。你负责让大家别动。",
"en": "I'm going right now. You make sure nobody moves."
},
{
"es": "Descuide, los cuento cada minuto si hace falta.",
"zh": "放心吧，需要的话我每分钟数一次。",
"en": "Don't worry, I'll count them every minute if necessary.",
"w": [
[
"Descuide, los cuento cada minuto si haga falta.",
"si 后面用陈述式：hace。"
],
[
"Descuida, los cuento cada minuto si hace falta.",
"对老师用 usted：descuide。"
]
]
}
],
"e": [
[
"Falta alguien.",
"少了一个人。",
"Someone's missing."
],
[
"La última vez que lo vi…",
"我最后一次看见他……",
"The last time I saw him…"
],
[
"Si hace falta.",
"需要的话。",
"If necessary."
],
[
"Descuide.",
"您放心。",
"Don't worry."
]
],
"q": [
[
"¿Qué harías si te quedaras encerrado en un baño?",
"你被锁在厕所里会怎么做？",
"What would you do if you got locked in a toilet?"
],
[
"Cuenta una anécdota divertida de una excursión.",
"讲一件出游时的趣事。",
"Tell a funny story from a school trip."
]
],
"note": "走散时，留在原地等，或者找穿制服的工作人员帮忙。"
},
{
"id": "grupozac",
"b": "grupo",
"es": "El trabajo en grupo",
"zh": "小组作业",
"ic": "1F30B",
"who": "Pablo",
"goal": "处理不干活的组员",
"lv": "B2",
"t": [
{
"es": "Aquí el único que trabaja eres tú. No es justo.",
"zh": "这儿就你一个人在干活。不公平。",
"en": "You're the only one working here. It's not fair."
},
{
"es": "Tampoco es eso, pero agradecería que repartiéramos mejor las tareas.",
"zh": "也不至于，不过要是分工合理些，我会很感激。",
"en": "It's not that bad, but I'd appreciate it if we shared out the tasks better.",
"w": [
[
"Tampoco es eso, pero agradecería que repartimos mejor las tareas.",
"agradecería que 用 repartiéramos。"
],
[
"También no es eso, pero agradecería que repartiéramos mejor las tareas.",
"否定用 tampoco。"
]
]
},
{
"es": "Marcos ni siquiera ha contestado a los mensajes.",
"zh": "Marcos 连消息都没回。",
"en": "Marcos hasn't even answered the messages."
},
{
"es": "A lo mejor le pasa algo. Antes de quejarnos, preguntémosle.",
"zh": "也许他有什么事。抱怨之前先问问他。",
"en": "Maybe something's wrong. Before we complain, let's ask him.",
"w": [
[
"A lo mejor le pase algo. Antes de quejarnos, preguntémosle.",
"a lo mejor 用陈述式：pasa。"
],
[
"A lo mejor le pasa algo. Antes de quejamos, preguntémosle.",
"antes de + 原形：quejarnos。"
]
]
},
{
"es": "¿Y si resulta que pasa de todo?",
"zh": "要是他就是什么都不管呢？",
"en": "What if it turns out he just doesn't care?"
},
{
"es": "En ese caso, se lo decimos a la profe, pero como último recurso.",
"zh": "那样的话我们就告诉老师，但那是最后的办法。",
"en": "In that case, we'll tell the teacher, but as a last resort.",
"w": [
[
"En ese caso, se lo digamos a la profe, pero como último recurso.",
"打算用陈述式：decimos。"
],
[
"En ese caso, le lo decimos a la profe, pero como último recurso.",
"le + lo 变成 se lo。"
]
]
},
{
"es": "Me parece justo. ¿Le escribes tú?",
"zh": "我觉得公平。你给他写？",
"en": "Sounds fair. Will you write to him?"
},
{
"es": "Sí, y le propondré que haga la parte de los dibujos, que se le da genial.",
"zh": "好，我会建议他画图，他很擅长。",
"en": "Yes, and I'll suggest he does the drawings, he's great at it.",
"w": [
[
"Sí, y le propondré que hace la parte de los dibujos, que se le da genial.",
"proponer que 用虚拟式：haga。"
],
[
"Sí, y le propondré que haga la parte de los dibujos, que se da genial.",
"“他擅长”：se le da genial。"
]
]
}
],
"e": [
[
"Como último recurso.",
"作为最后的办法。",
"As a last resort."
],
[
"Repartir las tareas.",
"分配任务。",
"To share out the tasks."
],
[
"Se le da genial.",
"他很擅长。",
"He's great at it."
],
[
"Me parece justo.",
"我觉得公平。",
"Sounds fair."
]
],
"q": [
[
"¿Qué haces cuando un compañero no colabora?",
"组员不合作时你怎么办？",
"What do you do when a team-mate doesn't help?"
],
[
"¿Qué se te da bien y qué se te da mal?",
"你擅长什么、不擅长什么？",
"What are you good at and bad at?"
]
],
"note": "se me da bien = 我擅长；se me da mal = 我不擅长：Se me da bien dibujar。"
},
{
"id": "delegadozac",
"b": "delegado",
"es": "Elegir delegado",
"zh": "竞选班长",
"ic": "1F5F3",
"who": "Pablo",
"goal": "竞选演讲和质疑",
"lv": "B2",
"t": [
{
"es": "Todos prometéis mucho y luego no cumplís nada.",
"zh": "你们都承诺很多，最后什么都不做。",
"en": "You all promise a lot and then don't deliver."
},
{
"es": "Por eso solo prometo lo que está en mi mano.",
"zh": "所以我只承诺我能做到的。",
"en": "That's why I only promise what's in my power.",
"w": [
[
"Por eso solo prometo lo que es en mi mano.",
"固定说：está en mi mano。"
],
[
"Por eso solo prometo el que está en mi mano.",
"“……的事”：lo que。"
]
]
},
{
"es": "¿Como por ejemplo?",
"zh": "比如说呢？",
"en": "Such as?"
},
{
"es": "Un buzón para que cada uno deje sus quejas sin dar el nombre.",
"zh": "一个信箱，让每个人都能匿名提意见。",
"en": "A box where everyone can leave their complaints without giving their name.",
"w": [
[
"Un buzón para que cada uno deja sus quejas sin dar el nombre.",
"para que 用虚拟式：deje。"
],
[
"Un buzón para que cada uno deje sus quejas sin dando el nombre.",
"sin + 原形。"
]
]
},
{
"es": "¿Y quién nos garantiza que las vas a leer?",
"zh": "谁保证你会看呢？",
"en": "And who guarantees you'll read them?"
},
{
"es": "Las leeré en voz alta cada viernes, me gusten o no.",
"zh": "我每个星期五都会大声读出来，不管我喜不喜欢。",
"en": "I'll read them aloud every Friday, whether I like them or not.",
"w": [
[
"Las leeré en voz alta cada viernes, me gustan o no.",
"“不管……”用虚拟式：gusten。"
],
[
"Las leeré a voz alta cada viernes, me gusten o no.",
"固定说：en voz alta。"
]
]
},
{
"es": "Oye, eso no se le había ocurrido a nadie.",
"zh": "哎，这个还没人想到过。",
"en": "Hey, nobody had thought of that."
},
{
"es": "Pues ya sabes: si quieres que algo cambie, vota.",
"zh": "那你知道了：想要改变，就投票。",
"en": "Well, now you know: if you want something to change, vote.",
"w": [
[
"Pues ya sabes: si quieres que algo cambia, vota.",
"querer que 用虚拟式：cambie。"
],
[
"Pues ya sabes: si quieras que algo cambie, vota.",
"si 后面用陈述式：quieres。"
]
]
}
],
"e": [
[
"En voz alta.",
"大声地。",
"Out loud."
],
[
"No está en mi mano.",
"这不由我决定。",
"It's not in my power."
],
[
"Se me ha ocurrido una idea.",
"我想到一个主意。",
"I've had an idea."
],
[
"Me gusten o no.",
"不管我喜不喜欢。",
"Whether I like them or not."
]
],
"q": [
[
"Haz un discurso de un minuto para ser delegado o delegada.",
"做一分钟竞选班长的演讲。",
"Give a one-minute speech to become class rep."
],
[
"¿Qué cualidades debe tener un buen líder?",
"好的领导者应该有什么品质？",
"What qualities should a good leader have?"
]
],
"note": "cumplir una promesa = 兑现承诺；romper una promesa = 不守承诺。"
},
{
"id": "teatrozac",
"b": "teatro",
"es": "La obra de teatro",
"zh": "女主角失声了",
"ic": "1F39F",
"who": "El director",
"goal": "临场应变",
"lv": "B2",
"t": [
{
"es": "¡Catástrofe! La actriz principal se ha quedado sin voz.",
"zh": "大灾难！女主角失声了。",
"en": "Disaster! The leading actress has lost her voice."
},
{
"es": "¿Y si ella actúa y otra persona dice el texto desde detrás?",
"zh": "要不她来演，另一个人在后面念台词？",
"en": "What if she acts and someone else says the lines from behind?",
"w": [
[
"¿Y si ella actúe y otra persona dice el texto desde detrás?",
"y si + 陈述式：actúa。"
],
[
"¿Y si ella actúa y otra persona diga el texto desde detrás?",
"也用陈述式：dice。"
]
]
},
{
"es": "Mmm, puede quedar hasta original. ¿Quién se lo sabe entero?",
"zh": "嗯，说不定还挺新颖。谁全背下来了？",
"en": "Mmm, it might even be original. Who knows it all?"
},
{
"es": "Yo me lo sé de tanto oírlo en los ensayos.",
"zh": "排练时听多了，我会背。",
"en": "I know it from hearing it so often in rehearsals.",
"w": [
[
"Yo me lo conozco de tanto oírlo en los ensayos.",
"“会背”：saberse。"
],
[
"Yo me lo sé de tanto oído en los ensayos.",
"de tanto + 原形。"
]
]
},
{
"es": "¿Te atreves, a una hora del estreno?",
"zh": "还有一小时就首演，你敢吗？",
"en": "Do you dare, an hour before opening night?"
},
{
"es": "Me muero de nervios, pero por supuesto que me atrevo.",
"zh": "我紧张死了，但我当然敢。",
"en": "I'm dying of nerves, but of course I dare.",
"w": [
[
"Me muero en nervios, pero por supuesto que me atrevo.",
"固定说：morirse de。"
],
[
"Me muero de nervios, pero por supuesto que me atreva.",
"por supuesto que 用陈述式。"
]
]
},
{
"es": "¡Nos has salvado! Ponte detrás de la cortina.",
"zh": "你救了我们！站到幕布后面去。",
"en": "You've saved us! Get behind the curtain."
},
{
"es": "Voy volando. ¡Que se abra el telón y que sea lo que tenga que ser!",
"zh": "马上来。拉开大幕，该怎样就怎样！",
"en": "On my way. Let the curtain rise, and what will be will be!",
"w": [
[
"Voy volando. ¡Que se abre el telón y que sea lo que tenga que ser!",
"que + 虚拟式：abra。"
],
[
"Voy volando. ¡Que se abra el telón y que es lo que tenga que ser!",
"表示愿望用 sea。"
]
]
}
],
"e": [
[
"Me lo sé de memoria.",
"我会背。",
"I know it by heart."
],
[
"Me muero de nervios.",
"我紧张死了。",
"I'm dying of nerves."
],
[
"¿Te atreves?",
"你敢吗？",
"Do you dare?"
],
[
"Se ha quedado sin voz.",
"他（她）失声了。",
"He (she) has lost his (her) voice."
]
],
"q": [
[
"¿Qué harías si olvidaras el texto en el escenario?",
"在台上忘词你会怎么办？",
"What would you do if you forgot your lines on stage?"
],
[
"¿Cómo controlas los nervios?",
"你怎么控制紧张？",
"How do you control your nerves?"
]
],
"note": "que + 虚拟式表示“让……吧”：¡Que empiece la función!（演出开始吧！）"
},
{
"id": "cenazac",
"b": "cena",
"es": "Cena en casa de un amigo",
"zh": "去朋友家吃饭",
"ic": "1F373",
"who": "El padre de Pablo",
"goal": "餐桌上聊文化差异",
"lv": "B2",
"t": [
{
"es": "Come sin miedo, que aquí nadie cuenta las croquetas.",
"zh": "放心吃，这儿没人数你吃了几个炸丸子。",
"en": "Eat up, nobody's counting croquettes here."
},
{
"es": "Están de muerte. En mi casa se cena mucho antes, ¿sabe?",
"zh": "好吃得不得了。您知道吗，我家吃晚饭早得多。",
"en": "They're to die for. We have dinner much earlier at home, you know.",
"w": [
[
"Son de muerte. En mi casa se cena mucho antes, ¿sabe?",
"说味道用 estar。"
],
[
"Están de muerte. En mi casa se cenan mucho antes, ¿sabe?",
"泛指用单数：se cena。"
]
]
},
{
"es": "¿A qué hora? Aquí hasta las nueve y media no hay quien cene.",
"zh": "几点？这儿九点半以前没人吃晚饭。",
"en": "What time? Nobody has dinner here before half past nine."
},
{
"es": "Sobre las seis y media. Al principio pasaba un hambre…",
"zh": "六点半左右。刚来的时候我饿得……",
"en": "Around half past six. At first I was so hungry…",
"w": [
[
"Sobre las seis y media. Al principio era un hambre…",
"“挨饿”：pasar hambre。"
],
[
"Sobre las seis y medio. Al principio pasaba un hambre…",
"“半点”：y media。"
]
]
},
{
"es": "¡Me lo imagino! ¿Y hay algo de aquí que te siga chocando?",
"zh": "可以想象！这儿还有什么让你觉得奇怪的吗？",
"en": "I can imagine! Is there anything here that still surprises you?"
},
{
"es": "Que la gente se quede hablando dos horas después de comer.",
"zh": "大家吃完饭还能坐着聊两个小时。",
"en": "That people stay talking for two hours after eating.",
"w": [
[
"Que la gente se quedan hablando dos horas después de comer.",
"gente 是单数：se quede。"
],
[
"Que la gente se quede hablar dos horas después de comer.",
"quedarse + -ndo。"
]
]
},
{
"es": "Eso es la sobremesa, y es sagrada.",
"zh": "那叫“饭后聊天”，神圣不可侵犯。",
"en": "That's the “sobremesa”, and it's sacred."
},
{
"es": "Ya le he cogido el gusto. De hecho, ahora la echo de menos.",
"zh": "我已经喜欢上了。其实我现在还挺想念的。",
"en": "I've got a taste for it. In fact, now I miss it.",
"w": [
[
"Ya le he cogido el gusto. De hecho, ahora lo echo de menos.",
"sobremesa 是阴性：la。"
],
[
"Ya le he cogido el gusto. De hecho, ahora la hecho de menos.",
"想念是 echar：echo，没有 h。"
]
]
}
],
"e": [
[
"Están de muerte.",
"好吃得不得了。",
"They're to die for."
],
[
"Le he cogido el gusto.",
"我喜欢上它了。",
"I've got a taste for it."
],
[
"De hecho…",
"其实……",
"In fact…"
],
[
"Me choca que…",
"……让我觉得奇怪",
"It surprises me that…"
]
],
"q": [
[
"¿Qué costumbre de otro país te sorprendió?",
"别国的什么习惯让你吃惊？",
"What custom from another country surprised you?"
],
[
"¿Qué costumbre española te gustaría tener en casa?",
"你想把西班牙的什么习惯带回家？",
"Which Spanish custom would you like to have at home?"
]
],
"note": "la sobremesa 是吃完饭继续坐着聊天的时间，中文和英文里都没有完全对应的词。"
},
{
"id": "pantallaszac",
"b": "pantallas",
"es": "Negociar en casa",
"zh": "和爸爸讲条件",
"ic": "1F3AE",
"who": "Papá",
"goal": "谈判、立规矩",
"lv": "B2",
"t": [
{
"es": "Me han dicho que has estado con el móvil a las once de la noche.",
"zh": "听说你晚上十一点还在玩手机。",
"en": "I hear you were on your phone at eleven at night."
},
{
"es": "Vale, me has pillado. Pero déjame que te lo explique.",
"zh": "好吧，被你抓到了。但让我解释一下。",
"en": "OK, you've caught me. But let me explain.",
"w": [
[
"Vale, me has pillado. Pero déjame que te lo explico.",
"déjame que 用虚拟式：explique。"
],
[
"Vale, me has pillada. Pero déjame que te lo explique.",
"haber 后面分词不变。"
]
]
},
{
"es": "Soy todo oídos.",
"zh": "我洗耳恭听。",
"en": "I'm all ears."
},
{
"es": "Estaba ayudando a Pablo, que no entendía los deberes.",
"zh": "我在帮 Pablo，他看不懂作业。",
"en": "I was helping Pablo, who didn't understand the homework.",
"w": [
[
"Estaba ayudando a Pablo, que no entienda los deberes.",
"说事实：entendía。"
],
[
"Estaba ayudando Pablo, que no entendía los deberes.",
"“帮助某人”：a Pablo。"
]
]
},
{
"es": "Eso te honra, pero a esas horas tendrías que estar durmiendo.",
"zh": "这是好事，但那个点你应该在睡觉。",
"en": "That's good of you, but you should be asleep at that time."
},
{
"es": "¿Y si lo dejo cargando en la cocina a partir de las diez?",
"zh": "要不十点以后我把手机放厨房充电？",
"en": "What if I leave it charging in the kitchen from ten o'clock?",
"w": [
[
"¿Y si lo deje cargando en la cocina a partir de las diez?",
"y si + 陈述式：dejo。"
],
[
"¿Y si lo dejo cargar en la cocina a partir de las diez?",
"“让它充着电”：cargando。"
]
]
},
{
"es": "Me parece una propuesta muy madura.",
"zh": "这个提议很成熟。",
"en": "That's a very mature suggestion."
},
{
"es": "Eso sí, vosotros también tendríais que dar ejemplo.",
"zh": "不过，你们也得以身作则。",
"en": "Mind you, you two should set an example too.",
"w": [
[
"Eso sí, vosotros también tendrían que dar ejemplo.",
"vosotros：tendríais。"
],
[
"Eso sí, vosotros también tendríais que hacer ejemplo.",
"固定说：dar ejemplo。"
]
]
}
],
"e": [
[
"Me has pillado.",
"被你抓到了。",
"You've caught me."
],
[
"Soy todo oídos.",
"我洗耳恭听。",
"I'm all ears."
],
[
"A partir de las diez.",
"十点以后。",
"From ten o'clock on."
],
[
"Dar ejemplo.",
"以身作则。",
"To set an example."
]
],
"q": [
[
"¿Qué normas sobre pantallas pondrías si fueras padre o madre?",
"如果你是父母，会定什么屏幕规矩？",
"What screen rules would you set if you were a parent?"
],
[
"¿Los adultos dan buen ejemplo con el móvil?",
"大人用手机起到好榜样了吗？",
"Do adults set a good example with their phones?"
]
],
"note": "eso sí 用来加一个条件：“不过有一点”。"
},
{
"id": "habitacionzac",
"b": "habitacion",
"es": "Ordenar la habitación",
"zh": "收拾房间",
"ic": "1F9F9",
"who": "Papá",
"goal": "扔还是不扔",
"lv": "B2",
"t": [
{
"es": "Aquí huele raro. ¿Qué escondes debajo de la cama?",
"zh": "这儿有股怪味。床底下藏了什么？",
"en": "It smells funny in here. What are you hiding under the bed?"
},
{
"es": "Nada que no hayas visto antes. Bueno… puede que un plátano.",
"zh": "都是你见过的。嗯……可能有根香蕉。",
"en": "Nothing you haven't seen before. Well… maybe a banana.",
"w": [
[
"Nada que no has visto antes. Bueno… puede que un plátano.",
"nada que 用虚拟式：hayas visto。"
],
[
"Nada que no hayas veído antes. Bueno… puede que un plátano.",
"ver 的分词是 visto。"
]
]
},
{
"es": "¡Madre mía! Esto ya tiene vida propia.",
"zh": "我的天！这东西都长出生命了。",
"en": "Good heavens! This has a life of its own."
},
{
"es": "No sé cómo ha llegado ahí, te lo juro.",
"zh": "我发誓，我不知道它怎么到那儿的。",
"en": "I don't know how it got there, I swear.",
"w": [
[
"No sé como ha llegado ahí, te lo juro.",
"间接疑问要重音：cómo。"
],
[
"No sé cómo haya llegado ahí, te lo juro.",
"no sé cómo 用陈述式：ha。"
]
]
},
{
"es": "¿Y toda esta caja de trastos? Va directa a la basura.",
"zh": "这一箱破烂呢？直接进垃圾桶。",
"en": "And this whole box of junk? Straight in the bin."
},
{
"es": "¡Ni se te ocurra! Cada cosa tiene su historia.",
"zh": "想都别想！每样东西都有故事。",
"en": "Don't you dare! Everything in there has its story.",
"w": [
[
"¡Ni se te ocurra! Cada cosas tiene su historia.",
"cada + 单数：cosa。"
],
[
"¡Ni se te ocurra! Cada cosa tienen su historia.",
"cada cosa 是单数：tiene。"
]
]
},
{
"es": "A ver, elige diez. Lo demás lo donamos.",
"zh": "这样，挑十件。其他的捐掉。",
"en": "OK, choose ten. We'll donate the rest."
},
{
"es": "¿Quince? Hazlo por los viejos tiempos.",
"zh": "十五件？看在往日情分上。",
"en": "Fifteen? Do it for old times' sake.",
"w": [
[
"¿Quince? Hágalo por los viejos tiempos.",
"对爸爸用 tú：hazlo。"
],
[
"¿Quince? Hazlo para los viejos tiempos.",
"“看在……份上”：por。"
]
]
}
],
"e": [
[
"Te lo juro.",
"我发誓。",
"I swear."
],
[
"Lo demás.",
"其余的。",
"The rest."
],
[
"Por los viejos tiempos.",
"看在往日情分上。",
"For old times' sake."
],
[
"Huele raro.",
"有股怪味。",
"It smells funny."
]
],
"q": [
[
"¿Qué objeto no tirarías nunca y por qué?",
"什么东西你永远不会扔？为什么？",
"What object would you never throw away, and why?"
],
[
"¿Eres más de ordenar o de amontonar?",
"你是爱收拾还是爱堆东西？",
"Are you a tidier or a piler?"
]
],
"note": "los trastos 是“破烂、杂物”。donar = 捐赠。"
},
{
"id": "hermanozac",
"b": "hermano",
"es": "Pelea por el mando",
"zh": "哄弟弟",
"ic": "1F4FA",
"who": "El hermano",
"goal": "哄弟弟妹妹",
"lv": "B2",
"t": [
{
"es": "¡Siempre eliges tú! ¡No es justo!",
"zh": "总是你选！不公平！",
"en": "You always choose! It's not fair!"
},
{
"es": "Lo echamos a suertes, ¿quieres? Así nadie puede quejarse.",
"zh": "我们抽签决定，好吗？这样谁都不能抱怨。",
"en": "Let's draw lots, OK? That way nobody can complain.",
"w": [
[
"Lo echamos a suertes, ¿quieres? Así nadie no puede quejarse.",
"nadie 后面不加 no。"
],
[
"Lo echamos a suertes, ¿quieres? Así nadie pueda quejarse.",
"así + 结果用陈述式：puede。"
]
]
},
{
"es": "Vale. ¡Cara! ¡He ganado! Quiero los dinosaurios.",
"zh": "好。正面！我赢了！我要看恐龙。",
"en": "OK. Heads! I've won! I want the dinosaurs."
},
{
"es": "¿Otra vez? Si la hemos visto por lo menos veinte veces.",
"zh": "又看？我们至少看过二十遍了。",
"en": "Again? We've seen it at least twenty times.",
"w": [
[
"¿Otra vez? Si la hayamos visto por lo menos veinte veces.",
"这里 si 是强调，用陈述式。"
],
[
"¿Otra vez? Si la hemos visto por lo menor veinte veces.",
"“至少”：por lo menos。"
]
]
},
{
"es": "Pero me gusta que el pequeño salve a todos.",
"zh": "可我喜欢小的那个救了大家。",
"en": "But I like it that the little one saves everyone."
},
{
"es": "Anda, ponla. Pero mañana me toca a mí, no lo olvides.",
"zh": "好吧，放吧。不过明天轮到我，别忘了。",
"en": "Go on, put it on. But tomorrow it's my turn, don't forget.",
"w": [
[
"Anda, ponla. Pero mañana me toca a mí, no lo olvidas.",
"否定命令：no lo olvides。"
],
[
"Anda, póngala. Pero mañana me toca a mí, no lo olvides.",
"对弟弟用 tú：ponla。"
]
]
},
{
"es": "¿Me haces palomitas?",
"zh": "你给我做爆米花好吗？",
"en": "Will you make me popcorn?"
},
{
"es": "¡Qué morro tienes! Menos mal que eres mi hermano.",
"zh": "你脸皮真厚！幸好你是我弟弟。",
"en": "You've got a cheek! Good thing you're my brother.",
"w": [
[
"¡Qué morro eres! Menos mal que eres mi hermano.",
"“脸皮厚”：tener morro。"
],
[
"¡Qué morro tienes! Menos mal que seas mi hermano.",
"menos mal que 用陈述式：eres。"
]
]
}
],
"e": [
[
"Lo echamos a suertes.",
"我们抽签决定。",
"Let's draw lots."
],
[
"¿Cara o cruz?",
"正面还是反面？",
"Heads or tails?"
],
[
"¡Qué morro tienes!",
"你脸皮真厚！",
"You've got a cheek!"
],
[
"Me toca a mí.",
"轮到我了。",
"It's my turn."
]
],
"q": [
[
"¿Cómo resolvéis las peleas en tu casa?",
"你们家怎么解决争吵？",
"How do you settle fights at home?"
],
[
"¿Qué ventajas tiene ser el mayor o el pequeño?",
"当老大或老小有什么好处？",
"What are the advantages of being the oldest or youngest?"
]
],
"note": "西班牙人抛硬币说 cara（人头，正面）o cruz（反面）。"
},
{
"id": "perrozac",
"b": "perro",
"es": "¡Quiero un perro!",
"zh": "认真谈养狗",
"ic": "1F415",
"who": "Papá",
"goal": "认真谈责任",
"lv": "B2",
"t": [
{
"es": "Un perro no es un juguete. Son quince años de responsabilidad.",
"zh": "狗不是玩具。那是十五年的责任。",
"en": "A dog isn't a toy. It's fifteen years of responsibility."
},
{
"es": "Lo sé, y por eso quiero que lo adoptemos en vez de comprarlo.",
"zh": "我知道，所以我希望我们领养，而不是买。",
"en": "I know, and that's why I want us to adopt it instead of buying it.",
"w": [
[
"Lo sé, y por eso quiero que lo adoptamos en vez de comprarlo.",
"querer que 用虚拟式：adoptemos。"
],
[
"Lo sé, y por eso quiero que lo adoptemos en vez de comprándolo.",
"en vez de + 原形。"
]
]
},
{
"es": "¿Has pensado qué pasará cuando nos vayamos de viaje?",
"zh": "你想过我们旅行时怎么办吗？",
"en": "Have you thought about what will happen when we go travelling?"
},
{
"es": "Sí, la vecina se ha ofrecido a cuidarlo.",
"zh": "想过，邻居主动说可以照顾它。",
"en": "Yes, the neighbour has offered to look after it.",
"w": [
[
"Sí, la vecina se ha ofrecido de cuidarlo.",
"ofrecerse a + 原形。"
],
[
"Sí, la vecina se ha ofrecida a cuidarlo.",
"haber 后面分词不变：ofrecido。"
]
]
},
{
"es": "¿Y a las siete de la mañana, lloviendo?",
"zh": "早上七点，下着雨呢？",
"en": "And at seven in the morning, in the rain?"
},
{
"es": "Lo sacaré aunque caigan chuzos de punta.",
"zh": "就算下刀子我也去遛它。",
"en": "I'll take it out even if it's raining cats and dogs.",
"w": [
[
"Lo sacaré aunque caerán chuzos de punta.",
"aunque + 假设用虚拟式：caigan。"
],
[
"Lo sacara aunque caigan chuzos de punta.",
"承诺用将来时：sacaré。"
]
]
},
{
"es": "Hagamos una cosa: un mes de prueba paseando al del vecino.",
"zh": "这样吧：试一个月，先帮邻居遛狗。",
"en": "Let's do this: a month's trial walking the neighbour's dog."
},
{
"es": "¡Acepto! No te vas a arrepentir, papá.",
"zh": "我接受！你不会后悔的，爸爸。",
"en": "I accept! You won't regret it, Dad.",
"w": [
[
"¡Acepto! No te vas a arrepientes, papá.",
"vas a + 原形：arrepentir。"
],
[
"¡Acepto! No vas a arrepentir, papá.",
"要有代词：arrepentirse。"
]
]
}
],
"e": [
[
"En vez de comprarlo.",
"而不是买。",
"Instead of buying it."
],
[
"Aunque llueva.",
"就算下雨。",
"Even if it rains."
],
[
"No te vas a arrepentir.",
"你不会后悔的。",
"You won't regret it."
],
[
"Un mes de prueba.",
"试一个月。",
"A month's trial."
]
],
"q": [
[
"¿Por qué es mejor adoptar que comprar un animal?",
"为什么领养动物比买更好？",
"Why is it better to adopt than to buy an animal?"
],
[
"Haz una lista de responsabilidades para convencer a tus padres.",
"列出你会负责的事，说服爸妈。",
"List your responsibilities to convince your parents."
]
],
"note": "caer chuzos de punta 字面是“天上掉尖棍子”，形容雨下得特别大。"
},
{
"id": "enfermozac",
"b": "enfermo",
"es": "Malo en casa",
"zh": "是真病还是怕考试",
"ic": "1F912",
"who": "Papá",
"goal": "装病还是真病",
"lv": "B2",
"t": [
{
"es": "A ver el termómetro… treinta y seis y medio. Qué curioso.",
"zh": "看看体温计……三十六度五。真有意思。",
"en": "Let's see the thermometer… thirty-six and a half. How curious."
},
{
"es": "Te prometo que hace un rato me encontraba fatal.",
"zh": "我保证，刚才我难受极了。",
"en": "I promise I felt awful a while ago.",
"w": [
[
"Te prometo que hace un rato me encontrara fatal.",
"说事实：encontraba。"
],
[
"Te prometo que hace un rato me encontraba fatalmente.",
"感觉很差：encontrarse fatal。"
]
]
},
{
"es": "¿No tendrá algo que ver con el examen de hoy?",
"zh": "不会和今天的考试有关吧？",
"en": "It wouldn't have anything to do with today's exam, would it?"
},
{
"es": "Puede que un poco… Es que me da miedo suspender.",
"zh": "可能有一点……我是怕不及格。",
"en": "Maybe a little… I'm just afraid of failing.",
"w": [
[
"Puede que un poco… Es que me doy miedo suspender.",
"“让我害怕”：me da miedo。"
],
[
"Puede que un poco… Es que me da miedo suspendo.",
"dar miedo + 原形。"
]
]
},
{
"es": "¿Por qué no me lo dijiste ayer? Habríamos repasado juntos.",
"zh": "昨天怎么不告诉我？我们可以一起复习的。",
"en": "Why didn't you tell me yesterday? We could have revised together."
},
{
"es": "Porque pensé que te enfadarías conmigo.",
"zh": "因为我以为你会生我的气。",
"en": "Because I thought you'd be angry with me.",
"w": [
[
"Porque pensé que te enfadaras conmigo.",
"pensé que + 条件式：enfadarías。"
],
[
"Porque pensé que te enfadarías con mí.",
"“和我”：conmigo。"
]
]
},
{
"es": "Me enfadaría más que me mintieras. Anda, vístete.",
"zh": "你骗我我才更生气。好了，去穿衣服。",
"en": "I'd be angrier if you lied to me. Go on, get dressed."
},
{
"es": "Tienes razón. Pase lo que pase, iré.",
"zh": "你说得对。不管怎样，我都会去。",
"en": "You're right. Whatever happens, I'll go.",
"w": [
[
"Tienes razón. Pasa lo que pasa, iré.",
"“不管发生什么”：pase lo que pase。"
],
[
"Tienes razón. Pase el que pase, iré.",
"固定说：lo que。"
]
]
}
],
"e": [
[
"Pase lo que pase.",
"不管发生什么。",
"Whatever happens."
],
[
"Me encontraba fatal.",
"我难受极了。",
"I felt awful."
],
[
"Me da miedo suspender.",
"我怕不及格。",
"I'm afraid of failing."
],
[
"¿Tiene algo que ver con…?",
"和……有关吗？",
"Does it have anything to do with…?"
]
],
"q": [
[
"¿Qué te da miedo y cómo lo afrontas?",
"你怕什么？怎么面对？",
"What scares you, and how do you deal with it?"
],
[
"¿Es peor suspender o mentir? Razona tu respuesta.",
"不及格和撒谎哪个更糟？说明理由。",
"Which is worse: failing or lying? Give reasons."
]
],
"note": "同样的句型：digan lo que digan（不管别人说什么）、sea como sea（不管怎样）。"
},
{
"id": "llamarzac",
"b": "llamar",
"es": "Llamar al abuelo",
"zh": "听爷爷讲过去",
"ic": "1F4DE",
"who": "El abuelo",
"goal": "听爷爷讲过去",
"lv": "B2",
"t": [
{
"es": "A tu edad, yo cruzaba el río a nado para ir a la escuela.",
"zh": "我像你这么大时，游泳过河去上学。",
"en": "At your age, I used to swim across the river to go to school."
},
{
"es": "¡Anda ya! No me lo creo. ¿Y los libros?",
"zh": "得了吧！我不信。书怎么办？",
"en": "Come off it! I don't believe it. What about your books?",
"w": [
[
"¡Anda ya! No me lo crea. ¿Y los libros?",
"“我不信”：no me lo creo。"
],
[
"¡Anda ya! No lo me creo. ¿Y los libros?",
"顺序：me lo。"
]
]
},
{
"es": "Bueno, quizá haya exagerado un poquito. Había un puente.",
"zh": "嗯，可能夸张了一点点。有座桥。",
"en": "Well, perhaps I exaggerated a tiny bit. There was a bridge."
},
{
"es": "¡Lo sabía! Pero cuéntame una que sea verdad.",
"zh": "我就知道！那给我讲一个真的。",
"en": "I knew it! But tell me one that's true.",
"w": [
[
"¡Lo supiera! Pero cuéntame una que sea verdad.",
"“我早知道”：lo sabía。"
],
[
"¡Lo sabía! Pero cuéntame una que esté verdad.",
"“是真的”：ser verdad。"
]
]
},
{
"es": "Conocí a tu abuela porque me equivoqué de tren.",
"zh": "我认识你奶奶，是因为坐错了火车。",
"en": "I met your grandmother because I got on the wrong train."
},
{
"es": "¿En serio? O sea, que si no te hubieras equivocado, yo no existiría.",
"zh": "真的？那就是说，要是你没坐错，就没有我了。",
"en": "Really? So if you hadn't got it wrong, I wouldn't exist.",
"w": [
[
"¿En serio? O sea, que si no te hubieras equivocado, yo no exista.",
"假设的结果用条件式：existiría。"
],
[
"¿En serio? O sea, que si no te habrías equivocado, yo no existiría.",
"si 后面用 hubieras。"
]
]
},
{
"es": "Ya ves. A veces los errores son lo mejor que nos pasa.",
"zh": "你看。有时候错误是最好的事。",
"en": "You see. Sometimes mistakes are the best thing that happens to us."
},
{
"es": "Deberíamos grabar tus historias para que no se pierdan.",
"zh": "我们该把你的故事录下来，免得失传。",
"en": "We should record your stories so they don't get lost.",
"w": [
[
"Deberíamos grabar tus historias para que no se pierden.",
"para que 用虚拟式：pierdan。"
],
[
"Deberíamos grabamos tus historias para que no se pierdan.",
"deberíamos + 原形。"
]
]
}
],
"e": [
[
"¡Anda ya!",
"得了吧！",
"Come off it!"
],
[
"¡Lo sabía!",
"我就知道！",
"I knew it!"
],
[
"Me equivoqué de tren.",
"我坐错了火车。",
"I got on the wrong train."
],
[
"Para que no se pierdan.",
"免得丢失。",
"So they don't get lost."
]
],
"q": [
[
"Pregunta a tus abuelos cómo se conocieron y cuéntalo.",
"问问爷爷奶奶怎么认识的，讲出来。",
"Ask your grandparents how they met and tell the story."
],
[
"¿Qué error tuyo acabó bien?",
"你的哪个错误最后变成了好事？",
"Which mistake of yours turned out well?"
]
],
"note": "equivocarse de + 名词 = 搞错：equivocarse de tren, de número, de puerta（坐错车、拨错号、走错门）。"
},
{
"id": "paquetezac",
"b": "paquete",
"es": "Llega un paquete",
"zh": "可疑的包裹",
"ic": "1F4E6",
"who": "El repartidor",
"goal": "拒绝不明包裹",
"lv": "B2",
"t": [
{
"es": "Traigo un paquete contra reembolso. Son treinta euros.",
"zh": "有个货到付款的包裹，三十欧元。",
"en": "I have a cash-on-delivery parcel. That's thirty euros."
},
{
"es": "¿Está seguro? Nadie me ha avisado de que tuviéramos que pagar nada.",
"zh": "您确定吗？没人告诉我们要付钱。",
"en": "Are you sure? Nobody told me we had to pay anything.",
"w": [
[
"¿Está seguro? Alguien me ha avisado de que tuviéramos que pagar nada.",
"“没有人”：nadie。"
],
[
"¿Está seguro? Nadie no me ha avisado de que tuviéramos que pagar nada.",
"nadie 在前面就不要 no。"
]
]
},
{
"es": "Aquí pone vuestra dirección, así que será vuestro.",
"zh": "这儿写着你们的地址，应该是你们的。",
"en": "It has your address here, so it must be yours."
},
{
"es": "¿Le importaría decirme quién lo envía?",
"zh": "您能告诉我是谁寄的吗？",
"en": "Would you mind telling me who sent it?",
"w": [
[
"¿Le importaría decirme quien lo envía?",
"间接疑问要重音：quién。"
],
[
"¿Le importaría dígame quién lo envía?",
"importaría + 原形：decirme。"
]
]
},
{
"es": "No viene remitente. ¿Lo aceptas o no?",
"zh": "没有寄件人。你收不收？",
"en": "There's no sender. Do you accept it or not?"
},
{
"es": "Lo siento, pero sin hablar con mis padres no puedo aceptarlo.",
"zh": "抱歉，没跟爸妈说之前我不能收。",
"en": "I'm sorry, but I can't accept it without talking to my parents.",
"w": [
[
"Lo siento, pero sin hablo con mis padres no puedo aceptarlo.",
"sin + 原形。"
],
[
"Lo siento, pero sin hablar con mis padres no puedo lo aceptar.",
"代词连在原形后面。"
]
]
},
{
"es": "Pues tendréis que ir a buscarlo a la oficina.",
"zh": "那你们得去网点取。",
"en": "Then you'll have to collect it from the office."
},
{
"es": "De acuerdo. Déjeme el aviso y lo llamarán ellos.",
"zh": "好的。请留个通知单，他们会联系您。",
"en": "All right. Leave me the notice and they'll call you.",
"w": [
[
"De acuerdo. Me deje el aviso y lo llamarán ellos.",
"肯定命令，代词连在后面：déjeme。"
],
[
"De acuerdo. Déjeme el aviso y lo llamaran ellos.",
"将来时：llamarán。"
]
]
}
],
"e": [
[
"¿Quién lo envía?",
"是谁寄的？",
"Who sent it?"
],
[
"No puedo aceptarlo.",
"我不能收。",
"I can't accept it."
],
[
"¿Le importaría…?",
"您介意……吗？",
"Would you mind…?"
],
[
"Déjeme el aviso.",
"请留个通知单。",
"Leave me the notice."
]
],
"q": [
[
"¿Por qué hizo bien en no aceptar el paquete?",
"为什么不收包裹是对的？",
"Why was it right not to accept the parcel?"
],
[
"¿Qué normas tenéis en casa para abrir la puerta?",
"你们家对开门有什么规矩？",
"What rules do you have at home about opening the door?"
]
],
"note": "有人冒充快递骗钱。没人告诉过你的货到付款，不要付，先问大人。"
},
{
"id": "metrozac",
"b": "metro",
"es": "En el metro de Madrid",
"zh": "地铁罢工",
"ic": "1F687",
"who": "El empleado",
"goal": "罢工、改路线",
"lv": "B2",
"t": [
{
"es": "Atención: por la huelga, los trenes pasan cada veinte minutos.",
"zh": "请注意：因为罢工，地铁二十分钟一班。",
"en": "Attention: because of the strike, trains run every twenty minutes."
},
{
"es": "Perdone, ¿sabe si habrá servicio hasta última hora?",
"zh": "请问，您知道会一直运行到末班吗？",
"en": "Excuse me, do you know if there'll be service until closing time?",
"w": [
[
"Perdone, ¿sabe si haya servicio hasta última hora?",
"sabe si + 陈述式：habrá。"
],
[
"Perdone, ¿sabe si habrá servicio hasta último hora?",
"hora 是阴性：última。"
]
]
},
{
"es": "Solo servicios mínimos. Yo que tú volvería antes de las diez.",
"zh": "只有最低限度的班次。我要是你，就十点前回去。",
"en": "Only minimum service. If I were you I'd be back before ten."
},
{
"es": "¿Y habría alguna alternativa en caso de que lo perdiera?",
"zh": "万一没赶上，还有别的办法吗？",
"en": "And would there be an alternative in case I missed it?",
"w": [
[
"¿Y habría alguna alternativa en caso de que lo perdería?",
"en caso de que 用虚拟式：perdiera。"
],
[
"¿Y habría alguna alternativa en caso de lo perdiera?",
"固定说：en caso de que。"
]
]
},
{
"es": "El autobús nocturno sale de Cibeles cada media hora.",
"zh": "夜班车从西贝莱斯广场出发，半小时一班。",
"en": "The night bus leaves from Cibeles every half hour."
},
{
"es": "Pues casi prefiero ir andando y no jugármela.",
"zh": "那我还是宁愿走路，不冒这个险。",
"en": "Then I'd almost rather walk and not risk it.",
"w": [
[
"Pues casi prefiero ir andar y no jugármela.",
"走路去：ir andando。"
],
[
"Pues casi prefiero ir andando y no jugármelo.",
"固定说：jugársela。"
]
]
},
{
"es": "También es una opción, si no vas muy lejos.",
"zh": "这也行，如果你去的地方不远。",
"en": "That's an option too, if you're not going far."
},
{
"es": "A veinte minutos. Así de paso me da el aire.",
"zh": "二十分钟。正好顺便透透气。",
"en": "Twenty minutes away. I'll get some fresh air at the same time.",
"w": [
[
"A veinte minutos. Así de paso me dé el aire.",
"así + 结果用陈述式：da。"
],
[
"A veinte minutos. Así de paseo me da el aire.",
"“顺便”是 de paso；de paseo 是散步。"
]
]
}
],
"e": [
[
"Hay huelga de metro.",
"地铁罢工。",
"There's a metro strike."
],
[
"Yo que tú volvería antes.",
"我要是你就早点回去。",
"If I were you I'd go back earlier."
],
[
"De paso.",
"顺便。",
"At the same time."
],
[
"En caso de que…",
"万一……",
"In case…"
]
],
"q": [
[
"¿Crees que las huelgas son necesarias? ¿Por qué?",
"你觉得罢工有必要吗？为什么？",
"Do you think strikes are necessary? Why?"
],
[
"¿Cómo irías al colegio si no hubiera transporte?",
"如果没有交通工具你怎么上学？",
"How would you get to school if there were no transport?"
]
],
"note": "de paso = 顺便；jugársela = 冒险。"
},
{
"id": "trenzac",
"b": "tren",
"es": "La estación",
"zh": "火车晚点",
"ic": "1F686",
"who": "El empleado",
"goal": "赔偿和改签",
"lv": "B2",
"t": [
{
"es": "Su tren lleva una hora de retraso. Les pedimos disculpas.",
"zh": "您的火车晚点一小时。我们深表歉意。",
"en": "Your train is an hour late. We apologise."
},
{
"es": "¿Tenemos derecho a que nos devuelvan el dinero?",
"zh": "我们有权要求退款吗？",
"en": "Are we entitled to our money back?",
"w": [
[
"¿Tenemos derecho a que nos devuelven el dinero?",
"derecho a que 用虚拟式：devuelvan。"
],
[
"¿Tenemos derecha a que nos devuelvan el dinero?",
"derecha 是右边，权利是 derecho。"
]
]
},
{
"es": "La mitad del billete, si el retraso supera los sesenta minutos.",
"zh": "晚点超过六十分钟，退一半票价。",
"en": "Half the ticket, if the delay is over sixty minutes."
},
{
"es": "O sea, que por un minuto no nos corresponde nada.",
"zh": "就是说，差一分钟就什么都没有。",
"en": "So for the sake of one minute we get nothing.",
"w": [
[
"O sea, que por un minuto no nos corresponda nada.",
"说事实：corresponde。"
],
[
"O sea, que para un minuto no nos corresponde nada.",
"“因为差一分钟”：por。"
]
]
},
{
"es": "Todavía no ha llegado, así que tenga paciencia.",
"zh": "车还没到，请耐心等等。",
"en": "It hasn't arrived yet, so be patient."
},
{
"es": "Nunca pensé que desearía que un tren tardara más.",
"zh": "我从没想过，会希望火车再晚一点。",
"en": "I never thought I'd wish for a train to take longer.",
"w": [
[
"Nunca pensé que desearía que un tren tardaba más.",
"desear que 用虚拟式：tardara。"
],
[
"Nunca pensé que desearía que un tren tardaría más.",
"从句用 tardara。"
]
]
},
{
"es": "Je, je. Mientras tanto, les invitamos a un refresco.",
"zh": "呵呵。等的时候，我们请你们喝汽水。",
"en": "Heh heh. In the meantime, have a soft drink on us."
},
{
"es": "Eso sí que es un buen servicio. Se agradece.",
"zh": "这服务可真不错。多谢。",
"en": "Now that's good service. Much appreciated.",
"w": [
[
"Eso sí que está un buen servicio. Se agradece.",
"说是什么用 ser。"
],
[
"Eso sí que es un bueno servicio. Se agradece.",
"阳性名词前用 buen。"
]
]
}
],
"e": [
[
"Lleva una hora de retraso.",
"晚点一小时。",
"It's an hour late."
],
[
"Tenemos derecho a…",
"我们有权……",
"We're entitled to…"
],
[
"Mientras tanto…",
"与此同时……",
"In the meantime…"
],
[
"Se agradece.",
"多谢。",
"Much appreciated."
]
],
"q": [
[
"¿Qué haces para no aburrirte en una espera larga?",
"等很久时你怎么打发时间？",
"What do you do to avoid getting bored during a long wait?"
],
[
"Reclama con educación por un servicio malo.",
"有礼貌地投诉一次糟糕的服务。",
"Complain politely about bad service."
]
],
"note": "不同铁路公司的退款规定不一样，要看车票上的说明。"
},
{
"id": "taxizac",
"b": "taxi",
"es": "En el taxi",
"zh": "和司机聊城市",
"ic": "1F695",
"who": "El taxista",
"goal": "和司机聊城市变化",
"lv": "B2",
"t": [
{
"es": "Esta zona no la reconoce ni su madre. Antes era todo campo.",
"zh": "这片地方亲妈都认不出来了。以前全是田野。",
"en": "You wouldn't recognise this area. It used to be all fields."
},
{
"es": "¿Y le parece que ha cambiado para bien o para mal?",
"zh": "您觉得是变好了还是变坏了？",
"en": "And do you think it's changed for better or worse?",
"w": [
[
"¿Y le parece que haya cambiado para bien o para mal?",
"parece que 用陈述式：ha。"
],
[
"¿Y le parece que ha cambiado por bueno o por malo?",
"固定说：para bien o para mal。"
]
]
},
{
"es": "De todo un poco. Hay más luz, pero nadie se saluda.",
"zh": "好坏都有。灯更亮了，可没人打招呼。",
"en": "A bit of both. There's more light, but nobody says hello."
},
{
"es": "En mi edificio pasa lo mismo: ni conocemos a los de enfrente.",
"zh": "我们楼也一样：连对门都不认识。",
"en": "It's the same in my building: we don't even know the people opposite.",
"w": [
[
"En mi edificio pasa el mismo: ni conocemos a los de enfrente.",
"“同样的事”：lo mismo。"
],
[
"En mi edificio pasa lo mismo: ni conocemos los de enfrente.",
"“认识人”：a los。"
]
]
},
{
"es": "Pues un día llamad a su puerta con un bizcocho. Verás.",
"zh": "哪天带着蛋糕去敲敲门。你看着吧。",
"en": "Well, one day knock on their door with a sponge cake. You'll see."
},
{
"es": "No es mala idea. Aunque a lo mejor piensan que estamos locos.",
"zh": "这主意不错。不过他们可能以为我们疯了。",
"en": "Not a bad idea. Although they might think we're mad.",
"w": [
[
"No es mala idea. Aunque a lo mejor piensen que estamos locos.",
"a lo mejor 用陈述式：piensan。"
],
[
"No es mal idea. Aunque a lo mejor piensan que estamos locos.",
"idea 是阴性：mala。"
]
]
},
{
"es": "Al principio sí. Luego os pedirán la receta.",
"zh": "开始会，后来就会找你们要做法了。",
"en": "At first, yes. Then they'll ask you for the recipe."
},
{
"es": "Ja, ja. Si funciona, le guardaremos un trozo.",
"zh": "哈哈。要是成功，给您留一块。",
"en": "Ha ha. If it works, we'll save you a slice.",
"w": [
[
"Ja, ja. Si funcionará, le guardaremos un trozo.",
"si 后面不用将来时。"
],
[
"Ja, ja. Si funcione, le guardaremos un trozo.",
"si 后面用陈述式：funciona。"
]
]
}
],
"e": [
[
"Para bien o para mal.",
"是好是坏。",
"For better or worse."
],
[
"De todo un poco.",
"什么都有一点。",
"A bit of everything."
],
[
"Pasa lo mismo.",
"也是一样。",
"It's the same."
],
[
"No es mala idea.",
"这主意不错。",
"Not a bad idea."
]
],
"q": [
[
"¿Conoces a tus vecinos? Háblanos de alguno.",
"你认识邻居吗？说说其中一位。",
"Do you know your neighbours? Tell us about one."
],
[
"¿Cómo será tu barrio dentro de veinte años?",
"二十年后你们小区会是什么样？",
"What will your neighbourhood be like in twenty years?"
]
],
"note": "no lo reconoce ni su madre（连他妈都认不出）是夸张的说法，表示变化很大。"
},
{
"id": "avionzac",
"b": "avion",
"es": "En el aeropuerto",
"zh": "行李超重",
"ic": "2708",
"who": "El empleado",
"goal": "超重、解释",
"lv": "B2",
"t": [
{
"es": "Llevas dos kilos de más. Tendrás que sacar algo o pagar.",
"zh": "超了两公斤。你得拿出点东西，或者付钱。",
"en": "You're two kilos over. You'll have to take something out or pay."
},
{
"es": "¿Y si me pongo el abrigo y me meto los libros en los bolsillos?",
"zh": "那我把大衣穿上，把书塞进口袋呢？",
"en": "What if I put my coat on and stick the books in my pockets?",
"w": [
[
"¿Y si me ponga el abrigo y me meto los libros en los bolsillos?",
"y si + 陈述式：pongo。"
],
[
"¿Y si me pongo el abrigo y me meto los libros en los bolsos?",
"bolsos 是手提包，口袋是 bolsillos。"
]
]
},
{
"es": "Ja, ja. No sería la primera vez que lo veo.",
"zh": "哈哈。这种事我不是第一次见。",
"en": "Ha ha. It wouldn't be the first time I've seen that."
},
{
"es": "Es que son regalos y me daría pena dejarlos.",
"zh": "都是礼物，丢下我会舍不得。",
"en": "It's just that they're presents and I'd be sad to leave them.",
"w": [
[
"Es que son regalos y me daría pena los dejar.",
"代词连在原形后面：dejarlos。"
],
[
"Es que son regalos y me daría pena déjalos.",
"daría pena + 原形。"
]
]
},
{
"es": "Venga, a ver cuánto pesa ahora… Clavado.",
"zh": "来，看看现在多重……正好。",
"en": "Go on, let's see what it weighs now… Spot on."
},
{
"es": "¡Uf, por los pelos! Me voy a asar de calor.",
"zh": "呼，差一点！我要热死了。",
"en": "Phew, just made it! I'm going to roast.",
"w": [
[
"¡Uf, por los pelos! Me voy a asar en calor.",
"固定说：asarse de calor。"
],
[
"¡Uf, por el pelo! Me voy a asar de calor.",
"固定说：por los pelos。"
]
]
},
{
"es": "En cuanto embarques, te lo quitas y listo.",
"zh": "一上飞机脱掉就行了。",
"en": "As soon as you board, take it off and that's it."
},
{
"es": "Eso haré. Gracias por no ponérmelo difícil.",
"zh": "我就这么办。谢谢您没为难我。",
"en": "I'll do that. Thanks for not making it hard for me.",
"w": [
[
"Eso haré. Gracias por no me lo poner difícil.",
"代词连在原形后面：ponérmelo。"
],
[
"Eso haré. Gracias por no ponérmelo difícilmente.",
"这里用形容词：difícil。"
]
]
}
],
"e": [
[
"Por los pelos.",
"差一点（刚刚好）。",
"By the skin of your teeth."
],
[
"Me daría pena dejarlos.",
"丢下我会舍不得。",
"I'd be sad to leave them."
],
[
"Dos kilos de más.",
"超了两公斤。",
"Two kilos over."
],
[
"En cuanto embarques…",
"一登机……",
"As soon as you board…"
]
],
"q": [
[
"¿Qué tres cosas salvarías si tu maleta pesara demasiado?",
"箱子超重，你会留下哪三样？",
"What three things would you save if your suitcase were too heavy?"
],
[
"Cuenta algo que conseguiste por los pelos.",
"讲一件你差一点没做成的事。",
"Tell me about something you only just managed."
]
],
"note": "por los pelos 字面是“靠头发丝”，意思是“差一点点”。"
},
{
"id": "hotelzac",
"b": "hotel",
"es": "En el hotel",
"zh": "酒店太吵",
"ic": "1F3E8",
"who": "El recepcionista",
"goal": "要求换房",
"lv": "B2",
"t": [
{
"es": "¿Qué tal la primera noche? ¿Han descansado?",
"zh": "第一晚怎么样？休息好了吗？",
"en": "How was your first night? Did you rest well?"
},
{
"es": "Si le digo la verdad, apenas hemos dormido por el ruido.",
"zh": "说实话，因为太吵，我们几乎没睡。",
"en": "To be honest, we hardly slept because of the noise.",
"w": [
[
"Si le diga la verdad, apenas hemos dormido por el ruido.",
"si 后面用陈述式：digo。"
],
[
"Si le digo la verdad, apenas no hemos dormido por el ruido.",
"apenas 已经是“几乎不”，不要 no。"
]
]
},
{
"es": "Vaya, será el bar de abajo. Cierra tarde los viernes.",
"zh": "哎呀，应该是楼下的酒吧。星期五关门晚。",
"en": "Oh dear, it must be the bar downstairs. It closes late on Fridays."
},
{
"es": "¿Sería posible que nos cambiaran a una habitación interior?",
"zh": "能给我们换到靠里的房间吗？",
"en": "Would it be possible to move us to an inside room?",
"w": [
[
"¿Sería posible que nos cambian a una habitación interior?",
"sería posible que 用 cambiaran。"
],
[
"¿Sería posible que nos cambiaran a una habitación interiora?",
"interior 阴阳性一样。"
]
]
},
{
"es": "Déjeme que mire… Me queda una, pero sin vistas.",
"zh": "我看看……还有一间，不过没有景观。",
"en": "Let me look… I've got one left, but with no view."
},
{
"es": "Las vistas nos dan igual, con tal de poder dormir.",
"zh": "没景观无所谓，能睡觉就行。",
"en": "We don't mind about the view, as long as we can sleep.",
"w": [
[
"Las vistas nos da igual, con tal de poder dormir.",
"vistas 是复数：dan。"
],
[
"Las vistas nos dan igual, con tal de podamos dormir.",
"con tal de + 原形，或 con tal de que + 虚拟式。"
]
]
},
{
"es": "Entonces la tendrán lista a mediodía. ¿Algo más?",
"zh": "那中午就能准备好。还有别的吗？",
"en": "Then it'll be ready at midday. Anything else?"
},
{
"es": "Nada más. Le agradezco que lo haya solucionado tan rápido.",
"zh": "没有了。谢谢您这么快解决。",
"en": "That's all. Thank you for sorting it out so quickly.",
"w": [
[
"Nada más. Le agradezco que lo ha solucionado tan rápido.",
"agradecer que 用虚拟式：haya。"
],
[
"Nada más. Le agradezco que lo haya solucionado tanto rápido.",
"形容词、副词前用 tan。"
]
]
}
],
"e": [
[
"Apenas hemos dormido.",
"我们几乎没睡。",
"We hardly slept."
],
[
"Nos da igual.",
"我们无所谓。",
"We don't mind."
],
[
"¿Sería posible que…?",
"能不能……？",
"Would it be possible to…?"
],
[
"Con tal de poder dormir.",
"能睡觉就行。",
"As long as we can sleep."
]
],
"q": [
[
"¿Qué es imprescindible para ti en un hotel?",
"对你来说酒店什么最不能少？",
"What's essential for you in a hotel?"
],
[
"Pide un cambio con mucha educación.",
"非常礼貌地要求更换一样东西。",
"Ask for a change very politely."
]
],
"note": "越客气的请求，越常用 -ría 和过去虚拟式：¿Sería posible que nos cambiaran…?"
},
{
"id": "autobuszac",
"b": "autobus",
"es": "En la parada",
"zh": "让座",
"ic": "1F68F",
"who": "Un señor",
"goal": "让座、聊代沟",
"lv": "B2",
"t": [
{
"es": "Los jóvenes de ahora no levantáis la vista del móvil.",
"zh": "现在的年轻人眼睛都不离开手机。",
"en": "Young people today never look up from their phones."
},
{
"es": "Hay de todo, señor. ¿Quiere sentarse usted aquí?",
"zh": "什么样的都有，先生。您坐这儿吧？",
"en": "There are all sorts, sir. Would you like to sit here?",
"w": [
[
"Hay de todos, señor. ¿Quiere sentarse usted aquí?",
"固定说：hay de todo。"
],
[
"Hay de todo, señor. ¿Quiere sentarte usted aquí?",
"对 usted：sentarse。"
]
]
},
{
"es": "Hombre, muchas gracias. Retiro lo dicho.",
"zh": "哎呀，谢谢你。我收回刚才的话。",
"en": "Well, thank you very much. I take back what I said."
},
{
"es": "No pasa nada. Mi abuela dice lo mismo que usted.",
"zh": "没关系。我奶奶和您说的一样。",
"en": "No problem. My grandmother says the same as you.",
"w": [
[
"No pasa nada. Mi abuela dice el mismo que usted.",
"“同样的话”：lo mismo。"
],
[
"No pasa nada. Mi abuela dice lo mismo de usted.",
"“和……一样”：lo mismo que。"
]
]
},
{
"es": "¿Y qué le contestas tú?",
"zh": "那你怎么回答她？",
"en": "And what do you answer?"
},
{
"es": "Que gracias al móvil podemos vernos aunque estemos lejos.",
"zh": "我说，多亏手机，虽然离得远，我们也能见面。",
"en": "That thanks to the phone we can see each other even though we're far apart.",
"w": [
[
"Que gracias a el móvil podemos vernos aunque estemos lejos.",
"a + el = al。"
],
[
"Que gracias al móvil podemos vemos aunque estemos lejos.",
"podemos + 原形：vernos。"
]
]
},
{
"es": "Mira, en eso tienes más razón que un santo.",
"zh": "嗯，这点你说得太对了。",
"en": "Well, you're absolutely right about that."
},
{
"es": "Bueno, me bajo aquí. Ha sido un placer.",
"zh": "好了，我在这儿下车。很高兴和您聊天。",
"en": "Well, this is my stop. It's been a pleasure.",
"w": [
[
"Bueno, bajo me aquí. Ha sido un placer.",
"代词放在动词前面。"
],
[
"Bueno, me bajo aquí. Ha estado un placer.",
"固定说：ha sido un placer。"
]
]
}
],
"e": [
[
"Hay de todo.",
"什么样的都有。",
"There are all sorts."
],
[
"Retiro lo dicho.",
"我收回刚才的话。",
"I take back what I said."
],
[
"Ha sido un placer.",
"很高兴认识您。",
"It's been a pleasure."
],
[
"Gracias al móvil…",
"多亏手机……",
"Thanks to the phone…"
]
],
"q": [
[
"¿Qué piensan los mayores de los jóvenes? ¿Tienen razón?",
"老人怎么看年轻人？他们说得对吗？",
"What do older people think of the young? Are they right?"
],
[
"¿Qué pueden aprender los jóvenes de los mayores, y al revés?",
"年轻人和老人能互相学到什么？",
"What can the young learn from the old, and vice versa?"
]
],
"note": "tener más razón que un santo（比圣人还有理）= 说得太对了。"
},
{
"id": "perdidozac",
"b": "perdido",
"es": "Objetos perdidos",
"zh": "东西丢了",
"ic": "1F392",
"who": "El conserje",
"goal": "怀疑和澄清",
"lv": "B2",
"t": [
{
"es": "¿Dices que la mochila estaba aquí y ha desaparecido?",
"zh": "你说书包原来在这儿，现在不见了？",
"en": "You say the backpack was here and it's disappeared?"
},
{
"es": "Sí, la dejé un momento mientras iba al baño.",
"zh": "对，我去厕所时放了一会儿。",
"en": "Yes, I left it for a moment while I went to the toilet.",
"w": [
[
"Sí, la dejé un momento mientras fuera al baño.",
"说事实：iba。"
],
[
"Sí, la dejaba un momento mientras iba al baño.",
"一次性的动作：dejé。"
]
]
},
{
"es": "¿Sospechas de alguien?",
"zh": "你怀疑谁吗？",
"en": "Do you suspect anyone?"
},
{
"es": "No quiero acusar a nadie sin pruebas.",
"zh": "没有证据我不想指责任何人。",
"en": "I don't want to accuse anyone without proof.",
"w": [
[
"No quiero acusar a alguien sin pruebas.",
"否定句用 nadie。"
],
[
"No quiero acusar nadie sin pruebas.",
"对象是人，要加 a。"
]
]
},
{
"es": "Haces bien. Déjame que revise las cámaras… Vaya, vaya.",
"zh": "你做得对。我看看监控……哎哟哟。",
"en": "Quite right. Let me check the cameras… Well, well."
},
{
"es": "¿Qué pasa? No me diga que se la han llevado.",
"zh": "怎么了？别告诉我被人拿走了。",
"en": "What is it? Don't tell me someone's taken it.",
"w": [
[
"¿Qué pasa? No me dice que se la han llevado.",
"否定命令：no me diga。"
],
[
"¿Qué pasa? No me diga que se lo han llevado.",
"mochila 是阴性：la。"
]
]
},
{
"es": "La recogió la señora de la limpieza para que no la pisaran.",
"zh": "保洁阿姨收起来了，怕被人踩到。",
"en": "The cleaning lady picked it up so nobody would step on it."
},
{
"es": "¡Qué alivio! Menos mal que no dije nada de nadie.",
"zh": "松了口气！幸好我没说谁的坏话。",
"en": "What a relief! Good thing I didn't say anything about anyone.",
"w": [
[
"¡Qué alivio! Menos mal que no diga nada de nadie.",
"过去的事实：dije。"
],
[
"¡Qué alivio! Menos mal que no dije algo de alguien.",
"否定句：nada, nadie。"
]
]
}
],
"e": [
[
"¡Qué alivio!",
"松了口气！",
"What a relief!"
],
[
"Sin pruebas.",
"没有证据。",
"Without proof."
],
[
"No me diga que…",
"别告诉我……",
"Don't tell me…"
],
[
"Ha desaparecido.",
"不见了。",
"It's disappeared."
]
],
"q": [
[
"¿Has acusado a alguien injustamente? ¿Qué pasó?",
"你冤枉过别人吗？后来呢？",
"Have you ever wrongly accused someone? What happened?"
],
[
"¿Qué harías si encontraras una cartera con dinero?",
"捡到有钱的钱包你会怎么做？",
"What would you do if you found a wallet with money in it?"
]
],
"note": "证据是 prueba，也是“考试、测试”的意思。"
},
{
"id": "devolverzac",
"b": "devolver",
"es": "Devolver una compra",
"zh": "没有小票",
"ic": "1F45F",
"who": "El dependiente",
"goal": "坚持自己的权利",
"lv": "B2",
"t": [
{
"es": "Sin tique no puedo hacer nada, lo siento.",
"zh": "没有小票我没办法，抱歉。",
"en": "Without a receipt there's nothing I can do, sorry."
},
{
"es": "Pagamos con tarjeta. ¿No bastaría con el recibo del banco?",
"zh": "我们刷的卡。银行单据不行吗？",
"en": "We paid by card. Wouldn't the bank statement be enough?",
"w": [
[
"Pagamos con tarjeta. ¿No bastará que el recibo del banco?",
"“有……就够”：bastar con。"
],
[
"Pagamos en tarjeta. ¿No bastaría con el recibo del banco?",
"“刷卡”：con tarjeta。"
]
]
},
{
"es": "Es que la norma de la tienda es muy clara.",
"zh": "可是店里的规定很清楚。",
"en": "But the shop's rules are very clear."
},
{
"es": "Lo comprendo, pero vino roto de fábrica; no lo hemos roto nosotros.",
"zh": "我明白，但它出厂就是坏的，不是我们弄坏的。",
"en": "I understand, but it was faulty when we got it; we didn't break it.",
"w": [
[
"Lo comprendo, pero vino rompido de fábrica; no lo hemos roto nosotros.",
"romper 的分词是 roto。"
],
[
"Lo comprendo, pero vino roto de fábrica; no lo hemos roto nos.",
"“我们”作主语：nosotros。"
]
]
},
{
"es": "Déjame que consulte a la encargada… Dice que sí, pero en vale.",
"zh": "我问问经理……她说可以，不过只能给代金券。",
"en": "Let me ask the manager… She says yes, but as a voucher."
},
{
"es": "Preferiríamos que nos dieran otro igual, si puede ser.",
"zh": "可以的话，我们希望换一个一样的。",
"en": "We'd prefer to be given another one the same, if possible.",
"w": [
[
"Preferiríamos que nos dan otro igual, si puede ser.",
"preferiríamos que 用 dieran。"
],
[
"Preferiríamos que nos dieran otro igual, si puede estar.",
"固定说：si puede ser。"
]
]
},
{
"es": "Mira, queda uno. Asunto resuelto.",
"zh": "看，还剩一个。问题解决了。",
"en": "Look, there's one left. Problem solved."
},
{
"es": "Estupendo. ¿Le importaría que lo probáramos aquí mismo?",
"zh": "太好了。介意我们就在这儿试一下吗？",
"en": "Great. Would you mind if we tried it right here?",
"w": [
[
"Estupendo. ¿Le importaría que lo probamos aquí mismo?",
"importaría que 用 probáramos。"
],
[
"Estupendo. ¿Le importaría que lo probaríamos aquí mismo?",
"从句不用条件式。"
]
]
}
],
"e": [
[
"Vino roto de fábrica.",
"出厂就是坏的。",
"It was faulty when we got it."
],
[
"Si puede ser.",
"可以的话。",
"If possible."
],
[
"¿No bastaría con…?",
"……不行吗？",
"Wouldn't … be enough?"
],
[
"Asunto resuelto.",
"问题解决了。",
"Problem solved."
]
],
"q": [
[
"¿Cómo convencerías a un vendedor que no quiere cambiarte algo?",
"店员不肯换，你怎么说服他？",
"How would you persuade a seller who won't exchange something?"
],
[
"¿Prefieres comprar en tiendas o por internet?",
"你喜欢在商店买还是网上买？",
"Do you prefer shopping in stores or online?"
]
],
"note": "el vale 是代金券；¡vale! 是“好的”。"
},
{
"id": "medicozac",
"b": "medico",
"es": "En el médico",
"zh": "听检查结果",
"ic": "1FA79",
"who": "El médico",
"goal": "询问检查结果",
"lv": "B2",
"t": [
{
"es": "La radiografía está bien: no hay nada roto, solo un esguince.",
"zh": "X 光片没问题：没骨折，只是扭伤。",
"en": "The X-ray is fine: nothing broken, just a sprain."
},
{
"es": "¡Menos mal! ¿Cuánto tiempo tendré que llevar la venda?",
"zh": "太好了！绷带要绑多久？",
"en": "Thank goodness! How long will I have to wear the bandage?",
"w": [
[
"¡Menos mal! ¿Cuánto tiempo tenga que llevar la venda?",
"提问用将来时：tendré。"
],
[
"¡Menos mal! ¿Cuánto tiempo tendré que llevar la tienda?",
"tienda 是商店，绷带是 venda。"
]
]
},
{
"es": "Unas dos semanas. Y nada de saltar hasta que yo te avise.",
"zh": "大约两周。我通知你之前不许跳。",
"en": "About two weeks. And no jumping until I tell you."
},
{
"es": "¿Y si para entonces ya no me duele?",
"zh": "要是到时候已经不疼了呢？",
"en": "And what if it doesn't hurt by then?",
"w": [
[
"¿Y si para entonces ya no me duela?",
"si 后面用陈述式：duele。"
],
[
"¿Y si para entonces ya no me duelo?",
"“让我疼”：me duele。"
]
]
},
{
"es": "Aunque no te duela, por dentro sigue curándose.",
"zh": "就算不疼，里面还在恢复。",
"en": "Even if it doesn't hurt, it's still healing inside."
},
{
"es": "Entendido. ¿Podría hacerme un justificante para el colegio?",
"zh": "明白了。能给我开个请假证明吗？",
"en": "Understood. Could you write me a note for school?",
"w": [
[
"Entendido. ¿Podría hacerme un justificado para el colegio?",
"证明是 justificante。"
],
[
"Entendido. ¿Podría me hacer un justificante para el colegio?",
"代词连在原形后面：hacerme。"
]
]
},
{
"es": "Claro. ¿Algo más que te preocupe?",
"zh": "当然。还有什么担心的吗？",
"en": "Of course. Anything else worrying you?"
},
{
"es": "Sí: el torneo es dentro de tres semanas. ¿Llegaré a tiempo?",
"zh": "有：三周后有比赛。我来得及吗？",
"en": "Yes: the tournament is in three weeks. Will I be ready in time?",
"w": [
[
"Sí: el torneo es hace tres semanas. ¿Llegaré a tiempo?",
"hace 是“以前”，“三周后”：dentro de。"
],
[
"Sí: el torneo está dentro de tres semanas. ¿Llegaré a tiempo?",
"活动举行用 ser。"
]
]
}
],
"e": [
[
"No hay nada roto.",
"没有骨折。",
"Nothing's broken."
],
[
"Dentro de tres semanas.",
"三周后。",
"In three weeks' time."
],
[
"Hasta que yo te avise.",
"直到我通知你。",
"Until I tell you."
],
[
"¿Llegaré a tiempo?",
"我来得及吗？",
"Will I be ready in time?"
]
],
"q": [
[
"¿Te has perdido algo importante por una lesión?",
"你因为受伤错过重要的事吗？",
"Have you missed something important because of an injury?"
],
[
"¿Por qué hay que hacer caso al médico aunque ya no duela?",
"为什么不疼了也要听医生的？",
"Why should you listen to the doctor even when it stops hurting?"
]
],
"note": "这里只练语言。真的受伤了，要听自己医生的话。"
},
{
"id": "libroszac",
"b": "libros",
"es": "El club de lectura",
"zh": "聊一本书的结局",
"ic": "1F409",
"who": "El bibliotecario",
"goal": "谈读书感受",
"lv": "B2",
"t": [
{
"es": "¿Qué te pareció el final? Hay lectores que lo odian.",
"zh": "你觉得结局怎么样？有些读者很讨厌。",
"en": "What did you think of the ending? Some readers hate it."
},
{
"es": "Me dejó sin palabras, pero no podía acabar de otra manera.",
"zh": "我说不出话来，但也只能这样结束。",
"en": "It left me speechless, but it couldn't have ended any other way.",
"w": [
[
"Me dejó sin palabra, pero no podía acabar de otra manera.",
"固定说：sin palabras。"
],
[
"Me dejó sin palabras, pero no podía acabar en otra manera.",
"固定说：de otra manera。"
]
]
},
{
"es": "Interesante. ¿Por qué lo dices?",
"zh": "有意思。为什么这么说？",
"en": "Interesting. Why do you say that?"
},
{
"es": "Porque si se hubieran salvado todos, no habría sido creíble.",
"zh": "因为要是所有人都得救，就不可信了。",
"en": "Because if they'd all been saved, it wouldn't have been believable.",
"w": [
[
"Porque si se habrían salvado todos, no habría sido creíble.",
"si 后面用 hubieran。"
],
[
"Porque si se hubieran salvado todos, no habría sido creyente.",
"creyente 是“信教的”，可信是 creíble。"
]
]
},
{
"es": "Tendrías que apuntarte a nuestro club de lectura.",
"zh": "你应该参加我们的读书会。",
"en": "You should join our reading club."
},
{
"es": "Me encantaría, aunque me da vergüenza hablar delante de todos.",
"zh": "我很想去，不过当着大家说话我会害羞。",
"en": "I'd love to, though I'm shy about speaking in front of everyone.",
"w": [
[
"Me encantaría, aunque me doy vergüenza hablar delante de todos.",
"“让我害羞”：me da vergüenza。"
],
[
"Me encantaría, aunque me da vergüenza hablar adelante de todos.",
"“在……面前”：delante de。"
]
]
},
{
"es": "Al principio basta con escuchar. Somos seis gatos.",
"zh": "开始只听就行。我们就几个人。",
"en": "At first it's enough just to listen. There are only a handful of us."
},
{
"es": "Pues apúnteme, a ver si así se me quita la vergüenza.",
"zh": "那给我报名吧，看能不能治好我的害羞。",
"en": "Then sign me up, maybe it'll cure my shyness.",
"w": [
[
"Pues apúnteme, a ver si así se me quite la vergüenza.",
"a ver si + 陈述式：quita。"
],
[
"Pues me apunte, a ver si así se me quita la vergüenza.",
"肯定命令，代词连在后面：apúnteme。"
]
]
}
],
"e": [
[
"Me da vergüenza.",
"我会害羞。",
"I feel shy."
],
[
"No podía acabar de otra manera.",
"只能这样结束。",
"It couldn't have ended any other way."
],
[
"Apúnteme.",
"给我报名吧。",
"Sign me up."
],
[
"¿Qué te pareció?",
"你觉得怎么样？",
"What did you think of it?"
]
],
"q": [
[
"¿Qué final cambiarías de un libro o película?",
"你想改哪本书或哪部电影的结局？",
"What book or film ending would you change?"
],
[
"¿Qué hace que un libro te enganche?",
"什么样的书让你放不下？",
"What makes a book grip you?"
]
],
"note": "cuatro gatos / seis gatos（四只猫、六只猫）= 人很少。"
},
{
"id": "mascotazac",
"b": "mascota",
"es": "Ladridos",
"zh": "邻居来反映狗叫",
"ic": "1F422",
"who": "Un vecino",
"goal": "处理邻里矛盾",
"lv": "B2",
"t": [
{
"es": "Vengo a hablar contigo de los ladridos de vuestro perro.",
"zh": "我来跟你谈谈你们家狗叫的事。",
"en": "I've come to talk to you about your dog's barking."
},
{
"es": "Ay, no sabía que se oyera tanto. ¿Le ha molestado mucho?",
"zh": "哎呀，我不知道声音这么大。很打扰您吗？",
"en": "Oh, I didn't know you could hear it so much. Has it bothered you a lot?",
"w": [
[
"Ay, no sabía que se oirá tanto. ¿Le ha molestado mucho?",
"no sabía que + oyera 或 oía，不用将来时。"
],
[
"Ay, no sabía que se oyera tanto. ¿Le ha molestado muchos?",
"动词后用 mucho。"
]
]
},
{
"es": "Trabajo de noche y no consigo dormir por las mañanas.",
"zh": "我上夜班，早上睡不着。",
"en": "I work nights and I can't sleep in the mornings."
},
{
"es": "Lo siento de verdad. Ladra porque se queda solo.",
"zh": "真的很抱歉。它叫是因为自己在家。",
"en": "I'm really sorry. It barks because it's left alone.",
"w": [
[
"Lo siento de verdad. Ladra porque se queda sola.",
"perro 是阳性：solo。"
],
[
"Lo siento de verdad. Ladre porque se queda solo.",
"说事实：ladra。"
]
]
},
{
"es": "Me lo imaginaba. ¿Y si me lo dejáis a mí un rato?",
"zh": "我猜到了。要不把它放我这儿一会儿？",
"en": "I thought so. What if you leave it with me for a while?"
},
{
"es": "¿Lo dice en serio? ¿No le daría más trabajo?",
"zh": "您是说真的？不会给您添麻烦吗？",
"en": "Do you mean it? Wouldn't it be more work for you?",
"w": [
[
"¿Lo dice en serio? ¿No le diera más trabajo?",
"委婉地问：daría。"
],
[
"¿Lo dice en seria? ¿No le daría más trabajo?",
"固定说：en serio。"
]
]
},
{
"es": "Al contrario, dormimos la siesta los dos y todos contentos.",
"zh": "不会，我们俩一起睡午觉，皆大欢喜。",
"en": "On the contrary, we'll both have a nap and everyone's happy."
},
{
"es": "Es la mejor solución que podía imaginar. ¡Gracias!",
"zh": "这是我能想到的最好办法。谢谢！",
"en": "It's the best solution I could imagine. Thank you!",
"w": [
[
"Es la más mejor solución que podía imaginar. ¡Gracias!",
"mejor 前不加 más。"
],
[
"Es la mejor solución de podía imaginar. ¡Gracias!",
"连接从句用 que。"
]
]
}
],
"e": [
[
"¿Lo dice en serio?",
"您是说真的？",
"Do you mean it?"
],
[
"Todos contentos.",
"皆大欢喜。",
"Everyone's happy."
],
[
"Me lo imaginaba.",
"我猜到了。",
"I thought so."
],
[
"Lo siento de verdad.",
"真的很抱歉。",
"I'm really sorry."
]
],
"q": [
[
"¿Qué problemas puede haber entre vecinos? ¿Cómo se solucionan?",
"邻居之间会有什么问题？怎么解决？",
"What problems can there be between neighbours? How are they solved?"
],
[
"Discúlpate con un vecino por el ruido.",
"为噪音向邻居道歉。",
"Apologise to a neighbour for noise."
]
],
"note": "en serio = 认真地、说真的；en broma = 开玩笑。"
},
{
"id": "ropazac",
"b": "ropa",
"es": "Comprar ropa",
"zh": "要不要多买",
"ic": "1F455",
"who": "El dependiente",
"goal": "理性消费",
"lv": "B2",
"t": [
{
"es": "Si te llevas tres, la tercera te sale gratis.",
"zh": "买三件，第三件免费。",
"en": "If you take three, the third one's free."
},
{
"es": "Ya, pero es que yo solo necesito una.",
"zh": "嗯，可我只需要一件。",
"en": "Right, but I only need one.",
"w": [
[
"Ya, pero es que yo solo necesite una.",
"说事实：necesito。"
],
[
"Ya, pero es que yo solo necesito uno.",
"camiseta 是阴性：una。"
]
]
},
{
"es": "A este precio no las vas a encontrar en ningún sitio.",
"zh": "这个价别处找不到。",
"en": "You won't find them at this price anywhere."
},
{
"es": "¿Y cómo es que son tan baratas? ¿Dónde se fabrican?",
"zh": "怎么这么便宜？在哪儿生产的？",
"en": "And how come they're so cheap? Where are they made?",
"w": [
[
"¿Y cómo es que son tanto baratas? ¿Dónde se fabrican?",
"形容词前用 tan。"
],
[
"¿Y cómo es que son tan baratas? ¿Dónde se fabrica?",
"复数：fabrican。"
]
]
},
{
"es": "Uf, me has pillado. Lo pondrá en la etiqueta.",
"zh": "呃，你问住我了。标签上应该有写。",
"en": "Ooh, you've got me there. It'll say on the label."
},
{
"es": "Es que hemos estudiado que hay fábricas donde trabajan niños.",
"zh": "因为我们学过，有些工厂有童工。",
"en": "It's because we've learned there are factories where children work.",
"w": [
[
"Es que hemos estudiado que hay fábricas donde trabaja niños.",
"niños 是复数：trabajan。"
],
[
"Es que hemos estudiado que hay fábricas que trabajan niños.",
"“在那里”：donde。"
]
]
},
{
"es": "Pues mira, estas de aquí son de algodón reciclado.",
"zh": "那你看，这几件是再生棉的。",
"en": "Well look, these ones here are recycled cotton."
},
{
"es": "Cuestan algo más, pero me quedo con esta. Me durará años.",
"zh": "贵一点，不过我要这件。能穿好几年。",
"en": "They cost a bit more, but I'll take this one. It'll last me years.",
"w": [
[
"Cuestan algo más, pero me quedo a esta. Me durará años.",
"“选这件”：quedarse con。"
],
[
"Cuesto algo más, pero me quedo con esta. Me durará años.",
"衣服“它们花钱”：cuestan。"
]
]
}
],
"e": [
[
"Me quedo con esta.",
"我要这件。",
"I'll take this one."
],
[
"¿Cómo es que…?",
"怎么会……？",
"How come…?"
],
[
"Lo pone en la etiqueta.",
"标签上写着。",
"It says so on the label."
],
[
"Me sale gratis.",
"对我来说免费。",
"I get it free."
]
],
"q": [
[
"¿Cuánta ropa de tu armario no te pones nunca?",
"你衣柜里有多少衣服从来不穿？",
"How many clothes in your wardrobe do you never wear?"
],
[
"¿Pagarías más por algo justo y ecológico?",
"你愿意为公平、环保的东西多付钱吗？",
"Would you pay more for something fair and eco-friendly?"
]
],
"note": "quedarse con algo = 选定、要了某样东西。"
},
{
"id": "farmaciazac",
"b": "farmacia",
"es": "En la farmacia",
"zh": "去药店",
"ic": "1F48A",
"who": "El farmacéutico",
"goal": "听懂说明、复述",
"lv": "B2",
"t": [
{
"es": "Es para tu abuela, ¿verdad? Te explico y se lo repites.",
"zh": "是给你奶奶的，对吧？我讲给你听，你再转告她。",
"en": "It's for your grandmother, right? I'll explain and you repeat it to her."
},
{
"es": "Espere, que lo apunto, no vaya a ser que me líe.",
"zh": "等一下，我记下来，免得弄混。",
"en": "Wait, let me write it down, so I don't get mixed up.",
"w": [
[
"Espere, que lo apunto, no vaya a ser que me lío.",
"no vaya a ser que 用虚拟式：líe。"
],
[
"Espere, que lo apunte, no vaya a ser que me líe.",
"“我来记”：apunto。"
]
]
},
{
"es": "Que lea bien el prospecto y que no lo mezcle con otros medicamentos.",
"zh": "让她仔细看说明书，不要和别的药一起吃。",
"en": "She should read the leaflet carefully and not mix it with other medicines."
},
{
"es": "¿Y si está tomando algo que le recetó el médico?",
"zh": "要是她在吃医生开的药呢？",
"en": "And if she's taking something the doctor prescribed?",
"w": [
[
"¿Y si esté tomando algo que le recetó el médico?",
"si 后面用陈述式：está。"
],
[
"¿Y si está tomando algo que le recitó el médico?",
"recitar 是朗诵，开药是 recetar。"
]
]
},
{
"es": "Buena pregunta. En ese caso, que me llame antes de tomarlo.",
"zh": "问得好。那样的话，让她吃之前给我打电话。",
"en": "Good question. In that case, have her call me before taking it."
},
{
"es": "Se lo diré. Entonces, primero llama y luego lo toma, ¿correcto?",
"zh": "我会告诉她。那就是先打电话再吃，对吗？",
"en": "I'll tell her. So first she calls and then she takes it, correct?",
"w": [
[
"Se lo diré. Entonces, primero llama y luego la toma, ¿correcto?",
"medicamento 是阳性：lo。"
],
[
"Le lo diré. Entonces, primero llama y luego lo toma, ¿correcto?",
"le + lo 变成 se lo。"
]
]
},
{
"es": "Eso es. Da gusto con gente tan responsable.",
"zh": "没错。和这么负责的人打交道真好。",
"en": "That's it. It's a pleasure dealing with someone so responsible."
},
{
"es": "Con las medicinas toda precaución es poca.",
"zh": "吃药的事，再小心也不为过。",
"en": "You can't be too careful with medicines.",
"w": [
[
"Con las medicinas toda precaución es poco.",
"precaución 是阴性：poca。"
],
[
"Con las medicinas todo precaución es poca.",
"precaución 是阴性：toda。"
]
]
}
],
"e": [
[
"Espere, que lo apunto.",
"等一下，我记下来。",
"Wait, let me write it down."
],
[
"Me he liado.",
"我弄混了。",
"I've got mixed up."
],
[
"Que me llame.",
"让他（她）给我打电话。",
"Have him (her) call me."
],
[
"Toda precaución es poca.",
"再小心也不为过。",
"You can't be too careful."
]
],
"q": [
[
"¿Por qué es peligroso tomar medicinas sin preguntar?",
"为什么不问就吃药很危险？",
"Why is it dangerous to take medicines without asking?"
],
[
"Transmite a tu abuela las instrucciones del farmacéutico.",
"把药剂师的话转告给奶奶。",
"Pass on the pharmacist's instructions to your grandmother."
]
],
"note": "que + 虚拟式 = “让他/她……”：Que me llame. Que descanse. Que entre。"
},
{
"id": "correoszac",
"b": "correos",
"es": "En Correos",
"zh": "包裹去哪儿了",
"ic": "2709",
"who": "El empleado",
"goal": "包裹丢了",
"lv": "B2",
"t": [
{
"es": "Según el sistema, su envío se entregó el martes.",
"zh": "系统显示，您的包裹星期二已送达。",
"en": "According to the system, your parcel was delivered on Tuesday."
},
{
"es": "Pues será en otra casa, porque aquí no ha llegado nada.",
"zh": "那大概是送到别家了，这儿什么都没收到。",
"en": "Then it must have been another house, because nothing has arrived here.",
"w": [
[
"Pues sea en otra casa, porque aquí no ha llegado nada.",
"推测用将来时：será。"
],
[
"Pues será en otra casa, porque aquí ha llegado nada.",
"nada 在后面要加 no。"
]
]
},
{
"es": "¿Tiene el número de seguimiento?",
"zh": "您有追踪号码吗？",
"en": "Do you have the tracking number?"
},
{
"es": "Aquí lo tiene. Es un regalo de cumpleaños, por eso me urge tanto.",
"zh": "给您。是生日礼物，所以我这么急。",
"en": "Here you are. It's a birthday present, that's why it's so urgent.",
"w": [
[
"Aquí lo tiene. Es un regalo de cumpleaños, por eso me urjo tanto.",
"事情“催”我：me urge。"
],
[
"Aquí lo tiene. Es un regalo de cumpleaños, por eso me urge tan.",
"动词后用 tanto。"
]
]
},
{
"es": "Hum, lo firmó un tal García. ¿Le suena?",
"zh": "嗯，是一位姓 García 的签收的。您认识吗？",
"en": "Hm, it was signed for by someone called García. Does that ring a bell?"
},
{
"es": "¡Es el portero! Se le habrá olvidado decírnoslo.",
"zh": "是门卫！他大概忘了告诉我们。",
"en": "It's the caretaker! He must have forgotten to tell us.",
"w": [
[
"¡Es el portero! Se le haya olvidado decírnoslo.",
"推测过去：habrá olvidado。"
],
[
"¡Es el portero! Se le habrá olvidado nos lo decir.",
"代词连在原形后面：decírnoslo。"
]
]
},
{
"es": "Misterio resuelto. ¿Algo más?",
"zh": "谜团解开了。还有别的吗？",
"en": "Mystery solved. Anything else?"
},
{
"es": "Nada más, y perdone por haberle hecho perder el tiempo.",
"zh": "没有了，抱歉耽误了您的时间。",
"en": "That's all, and sorry for wasting your time.",
"w": [
[
"Nada más, y perdone por haberle hacido perder el tiempo.",
"hacer 的分词是 hecho。"
],
[
"Nada más, y perdone para haberle hecho perder el tiempo.",
"“因为……抱歉”：por。"
]
]
}
],
"e": [
[
"¿Le suena?",
"您有印象吗？",
"Does it ring a bell?"
],
[
"Se le habrá olvidado.",
"他大概忘了。",
"He must have forgotten."
],
[
"Me urge.",
"我很急。",
"It's urgent for me."
],
[
"Misterio resuelto.",
"谜团解开了。",
"Mystery solved."
]
],
"q": [
[
"¿Recuerdas algún misterio de tu casa que tuvo una explicación tonta?",
"你家有过什么“谜团”，结果原因很傻？",
"Do you remember a mystery at home with a silly explanation?"
],
[
"¿Por qué ya casi nadie escribe cartas? ¿Es una pena?",
"为什么现在几乎没人写信了？可惜吗？",
"Why does hardly anyone write letters any more? Is it a shame?"
]
],
"note": "un tal García = “一个叫 García 的人”（我不认识他）。el portero 既是门卫，也是守门员。"
},
{
"id": "cumplezac",
"b": "cumple",
"es": "Preparar una fiesta sorpresa",
"zh": "惊喜差点败露",
"ic": "1F382",
"who": "Pablo",
"goal": "惊喜差点败露",
"lv": "B2",
"t": [
{
"es": "¡Que viene, que viene! ¿Qué le decimos?",
"zh": "来了来了！跟她说什么？",
"en": "She's coming, she's coming! What do we tell her?"
},
{
"es": "Disimula. Haz como que estamos hablando de los deberes.",
"zh": "装一下。假装我们在聊作业。",
"en": "Act natural. Pretend we're talking about homework.",
"w": [
[
"Disimula. Haz como que estar hablando de los deberes.",
"que 后面要变位：estamos。"
],
[
"Disimule. Haz como que estamos hablando de los deberes.",
"对朋友用 tú：disimula。"
]
]
},
{
"es": "Me ha preguntado por qué todos susurramos.",
"zh": "她问我为什么大家都在小声说话。",
"en": "She asked me why we're all whispering."
},
{
"es": "¿Y no se te habrá escapado nada, verdad?",
"zh": "你没说漏嘴吧？",
"en": "You didn't let anything slip, did you?",
"w": [
[
"¿Y no se te haya escapado nada, verdad?",
"推测用将来时：habrá。"
],
[
"¿Y no te habrás escapado nada, verdad?",
"“说漏嘴”：se te escapa。"
]
]
},
{
"es": "Tranqui, le dije que preparábamos un examen.",
"zh": "放心，我说我们在准备考试。",
"en": "Relax, I told her we were preparing for an exam."
},
{
"es": "Bien hecho. Solo falta que Marta la entretenga hasta las seis.",
"zh": "干得好。就差 Marta 拖住她到六点了。",
"en": "Well done. Now Marta just has to keep her busy till six.",
"w": [
[
"Bien hecho. Solo falta que Marta la entretiene hasta las seis.",
"falta que 用虚拟式：entretenga。"
],
[
"Bien hecho. Solo falta que Marta la entretenga desde las seis.",
"“到六点”：hasta。"
]
]
},
{
"es": "¿Y si se enfada porque nadie la ha felicitado?",
"zh": "要是她因为没人祝她生日快乐而生气呢？",
"en": "What if she gets angry because nobody's wished her a happy birthday?"
},
{
"es": "Mejor: cuanto más triste esté ahora, más ilusión le hará luego.",
"zh": "那更好：现在越难过，等会儿越惊喜。",
"en": "Even better: the sadder she is now, the happier she'll be later.",
"w": [
[
"Mejor: cuanto más triste esté ahora, más ilusión le haga luego.",
"结果用将来时：hará。"
],
[
"Mejor: cuando más triste esté ahora, más ilusión le hará luego.",
"“越……越……”：cuanto。"
]
]
}
],
"e": [
[
"Disimula.",
"装一下。",
"Act natural."
],
[
"Se me ha escapado.",
"我说漏嘴了。",
"I let it slip."
],
[
"Me hace mucha ilusión.",
"我特别期待、开心。",
"I'm really excited about it."
],
[
"¡Bien hecho!",
"干得好！",
"Well done!"
]
],
"q": [
[
"¿Has guardado un secreto difícil? ¿Cómo lo conseguiste?",
"你守过很难守的秘密吗？怎么做到的？",
"Have you ever kept a hard secret? How did you manage it?"
],
[
"Planea una sorpresa para alguien de tu familia.",
"给家人策划一个惊喜。",
"Plan a surprise for someone in your family."
]
],
"note": "hacer ilusión = 让人又期待又高兴：Me hace ilusión verte。"
},
{
"id": "uvaszac",
"b": "uvas",
"es": "Las doce uvas",
"zh": "跨年时回顾一年",
"ic": "1F347",
"who": "El tío",
"goal": "回顾一年",
"lv": "B2",
"t": [
{
"es": "Bueno, balance del año: ¿lo mejor y lo peor?",
"zh": "好，年终总结：最好的和最糟的？",
"en": "Right, the year in review: the best and the worst?"
},
{
"es": "Lo mejor, haber hecho amigos nuevos sin perder a los de siempre.",
"zh": "最好的是交了新朋友，又没丢掉老朋友。",
"en": "The best was making new friends without losing the old ones.",
"w": [
[
"Lo mejor, haber hacido amigos nuevos sin perder a los de siempre.",
"hacer 的分词是 hecho。"
],
[
"El mejor, haber hecho amigos nuevos sin perder a los de siempre.",
"“最好的事”：lo mejor。"
]
]
},
{
"es": "Eso no tiene precio. ¿Y lo peor?",
"zh": "那是无价之宝。最糟的呢？",
"en": "That's priceless. And the worst?"
},
{
"es": "Que se me rompiera el móvil el primer día de vacaciones.",
"zh": "放假第一天手机就摔坏了。",
"en": "Breaking my phone on the first day of the holidays.",
"w": [
[
"Que me rompiera el móvil el primer día de vacaciones.",
"不小心弄坏：se me rompiera。"
],
[
"Que se me rompería el móvil el primer día de vacaciones.",
"que 从句不用条件式。"
]
]
},
{
"es": "Ja, ja. ¿Cumpliste los propósitos del año pasado?",
"zh": "哈哈。去年的计划实现了吗？",
"en": "Ha ha. Did you keep last year's resolutions?"
},
{
"es": "Uno de cinco. Por eso este año solo voy a hacer dos.",
"zh": "五个里做到一个。所以今年只定两个。",
"en": "One out of five. So this year I'm only making two.",
"w": [
[
"Uno en cinco. Por eso este año solo voy a hacer dos.",
"“五个里的一个”：uno de cinco。"
],
[
"Uno de cinco. Porque este año solo voy a hacer dos.",
"“所以”：por eso。"
]
]
},
{
"es": "Bien pensado. ¡Que empiezan los cuartos! ¿Tienes las uvas?",
"zh": "想得好。要敲钟了！葡萄拿好了吗？",
"en": "Good thinking. The chimes are starting! Have you got your grapes?"
},
{
"es": "Peladas y contadas. ¡Que el año que viene sea aún mejor!",
"zh": "剥好数好了。愿明年更好！",
"en": "Peeled and counted. May next year be even better!",
"w": [
[
"Peladas y contadas. ¡Que el año que viene es aún mejor!",
"祝愿用虚拟式：sea。"
],
[
"Pelados y contados. ¡Que el año que viene sea aún mejor!",
"uvas 是阴性：peladas。"
]
]
}
],
"e": [
[
"Lo mejor y lo peor.",
"最好的和最糟的。",
"The best and the worst."
],
[
"Se me rompió el móvil.",
"我的手机摔坏了。",
"My phone broke."
],
[
"¡Que sea un gran año!",
"愿今年是美好的一年！",
"May it be a great year!"
],
[
"Uno de cinco.",
"五个里的一个。",
"One out of five."
]
],
"q": [
[
"¿Qué ha sido lo mejor y lo peor de tu año?",
"你这一年最好和最糟的是什么？",
"What were the best and worst things of your year?"
],
[
"¿Por qué es tan difícil cumplir los propósitos?",
"为什么新年计划那么难实现？",
"Why is it so hard to keep resolutions?"
]
],
"note": "los cuartos 是十二点前的四声预备钟，千万别听到它们就开始吃葡萄！"
},
{
"id": "reyeszac",
"b": "reyes",
"es": "Los Reyes Magos",
"zh": "不花钱的礼物",
"ic": "1F451",
"who": "Pablo",
"goal": "送礼的意义",
"lv": "B2",
"t": [
{
"es": "Este año en casa solo nos hacemos un regalo cada uno.",
"zh": "今年我们家每人只送一份礼物。",
"en": "This year at home we're only giving one present each."
},
{
"es": "¿Y no te da pena? Con la ilusión que hacen los paquetes.",
"zh": "你不觉得可惜吗？拆礼物多开心啊。",
"en": "Doesn't that make you sad? Parcels are so exciting.",
"w": [
[
"¿Y no te da pena? Con la ilusión que hace los paquetes.",
"paquetes 是复数：hacen。"
],
[
"¿Y no te das pena? Con la ilusión que hacen los paquetes.",
"“让你难过”：te da pena。"
]
]
},
{
"es": "Al principio sí, pero así lo pensamos más. Y tiene que ser hecho a mano.",
"zh": "开始会，但这样我们更用心。而且必须是手工做的。",
"en": "At first, yes, but this way we think about it more. And it has to be handmade."
},
{
"es": "¡Qué original! ¿Y si alguien es un desastre con las manualidades?",
"zh": "真有创意！要是有人手工很差呢？",
"en": "How original! And what if someone's hopeless at crafts?",
"w": [
[
"¡Qué original! ¿Y si alguien está un desastre con las manualidades?",
"“笨手笨脚”：ser un desastre。"
],
[
"¡Qué original! ¿Y si alguien sea un desastre con las manualidades?",
"si 后面用陈述式：es。"
]
]
},
{
"es": "Mi padre me hizo un vale por diez desayunos en la cama.",
"zh": "我爸给我做了一张券：十次床上早餐。",
"en": "My dad made me a voucher for ten breakfasts in bed."
},
{
"es": "Eso es mucho mejor que cualquier cosa que se pueda comprar.",
"zh": "这比能买到的任何东西都好。",
"en": "That's much better than anything you can buy.",
"w": [
[
"Eso es mucho mejor de cualquier cosa que se pueda comprar.",
"“比”用 que。"
],
[
"Eso es muy mejor que cualquier cosa que se pueda comprar.",
"“好得多”：mucho mejor。"
]
]
},
{
"es": "Ya he gastado ocho. ¿Os animáis a hacerlo?",
"zh": "我已经用掉八次了。你们也试试？",
"en": "I've already used eight. Do you fancy doing it?"
},
{
"es": "Se lo propondré a mis padres en cuanto llegue a casa.",
"zh": "我一到家就跟爸妈提。",
"en": "I'll suggest it to my parents as soon as I get home.",
"w": [
[
"Se lo propondré a mis padres en cuanto llego a casa.",
"将来的事 en cuanto 用虚拟式：llegue。"
],
[
"Se lo proponeré a mis padres en cuanto llegue a casa.",
"不规则将来时：propondré。"
]
]
}
],
"e": [
[
"Hecho a mano.",
"手工做的。",
"Handmade."
],
[
"Soy un desastre.",
"我真是笨手笨脚。",
"I'm hopeless."
],
[
"En cuanto llegue a casa.",
"我一到家就……",
"As soon as I get home."
],
[
"¿Os animáis?",
"你们也来试试？",
"Do you fancy it?"
]
],
"q": [
[
"¿Cuál es el mejor regalo que no costó dinero?",
"你收到过最好的、不花钱的礼物是什么？",
"What's the best present you've had that cost nothing?"
],
[
"¿Reciben los niños demasiados regalos hoy en día?",
"现在的孩子收到太多礼物了吗？",
"Do children get too many presents these days?"
]
],
"note": "ser un desastre（是场灾难）是开玩笑说自己或别人笨手笨脚、乱糟糟。"
},
{
"id": "carnavalzac",
"b": "carnaval",
"es": "El disfraz de carnaval",
"zh": "披风破了",
"ic": "1F3AD",
"who": "Pablo",
"goal": "临时改造服装",
"lv": "B2",
"t": [
{
"es": "¡Se me ha roto la capa a una hora de la fiesta!",
"zh": "离派对还有一小时，我的披风破了！",
"en": "My cape's torn an hour before the party!"
},
{
"es": "Que no cunda el pánico. ¿Tienes cinta y tijeras?",
"zh": "别慌。你有胶带和剪刀吗？",
"en": "Don't panic. Have you got tape and scissors?",
"w": [
[
"Que no cunde el pánico. ¿Tienes cinta y tijeras?",
"固定说：que no cunda el pánico。"
],
[
"Que no cunda la pánica. ¿Tienes cinta y tijeras?",
"pánico 是阳性：el。"
]
]
},
{
"es": "Sí, pero se va a notar un montón.",
"zh": "有，可是会很明显。",
"en": "Yes, but it'll really show."
},
{
"es": "¿Y si en vez de un vampiro eres un vampiro al que ha atacado un gato?",
"zh": "要不你别扮普通吸血鬼，扮个被猫抓过的吸血鬼？",
"en": "What if, instead of a vampire, you're a vampire who's been attacked by a cat?",
"w": [
[
"¿Y si en vez de un vampiro eres un vampiro al que he atacado un gato?",
"猫抓的：ha。"
],
[
"¿Y si en vez de un vampiro seas un vampiro al que ha atacado un gato?",
"y si + 陈述式：eres。"
]
]
},
{
"es": "¡Me parto! Eso no lo lleva nadie.",
"zh": "笑死我了！没人会扮这个。",
"en": "I'm cracking up! Nobody else will have that."
},
{
"es": "Pues venga, te pinto unos arañazos y listo.",
"zh": "那来吧，我给你画几道抓痕就好了。",
"en": "Come on then, I'll paint some scratches on you and you're done.",
"w": [
[
"Pues venga, te pinto unas arañazos y listo.",
"arañazos 是阳性：unos。"
],
[
"Pues venga, te pinto unas arañas y listo.",
"arañas 是蜘蛛，抓痕是 arañazos。"
]
]
},
{
"es": "Eres un crack. ¿Y tú de qué vas?",
"zh": "你太厉害了。你扮什么？",
"en": "You're a star. And what are you going as?"
},
{
"es": "Del gato, ¿de qué si no?",
"zh": "扮那只猫啊，不然呢？",
"en": "As the cat, what else?",
"w": [
[
"Del gato, ¿de qué sino?",
"“不然”分开写：si no。"
],
[
"De el gato, ¿de qué si no?",
"de + el = del。"
]
]
}
],
"e": [
[
"Que no cunda el pánico.",
"别慌。",
"Don't panic."
],
[
"Y listo.",
"就好了。",
"And that's it."
],
[
"¡Me parto!",
"笑死我了！",
"I'm cracking up!"
],
[
"Eres un crack.",
"你太厉害了。",
"You're a star."
]
],
"q": [
[
"¿Cómo has arreglado algo en el último momento?",
"你怎么在最后一刻补救过什么？",
"How have you fixed something at the last minute?"
],
[
"Inventa un disfraz con tres cosas de tu habitación.",
"用房间里的三样东西发明一套装扮。",
"Invent a costume with three things from your room."
]
],
"note": "¡Me parto!（我要裂开了）= 笑死我了。un crack 是“高手”。"
},
{
"id": "verbenazac",
"b": "verbena",
"es": "Las fiestas del barrio",
"zh": "人山人海的节日",
"ic": "1F3A1",
"who": "Pablo",
"goal": "人群里的安全",
"lv": "B2",
"t": [
{
"es": "¡No cabe ni un alfiler! Como nos separemos, no nos encontramos.",
"zh": "人山人海！要是走散了就找不到了。",
"en": "It's packed! If we get separated, we'll never find each other."
},
{
"es": "Quedemos en un sitio por si acaso: debajo del reloj.",
"zh": "约个地方以防万一：大钟下面。",
"en": "Let's agree on a place just in case: under the clock.",
"w": [
[
"Quedemos en un sitio por si acaso: debajo el reloj.",
"“在……下面”：debajo de。"
],
[
"Quedemos en un sitio por si caso: debajo del reloj.",
"固定说：por si acaso。"
]
]
},
{
"es": "Hecho. ¿Has visto qué precios? ¡Seis euros un algodón!",
"zh": "好。你看这价钱！棉花糖六欧元！",
"en": "Done. Have you seen the prices? Six euros for candyfloss!"
},
{
"es": "Es un timo. Ni que fuera de oro.",
"zh": "太坑人了。又不是金子做的。",
"en": "It's a rip-off. It's not as if it were made of gold.",
"w": [
[
"Es un timo. Ni que es de oro.",
"ni que 用过去虚拟式：fuera。"
],
[
"Es un tomo. Ni que fuera de oro.",
"tomo 是一册书，坑人是 timo。"
]
]
},
{
"es": "¿Compartimos uno? Así nos sale a tres.",
"zh": "我们分一个？这样每人三欧。",
"en": "Shall we share one? That's three each."
},
{
"es": "Vale, siempre que no te comas las tres cuartas partes, como el año pasado.",
"zh": "行，只要你别像去年那样吃掉四分之三。",
"en": "OK, as long as you don't eat three quarters of it, like last year.",
"w": [
[
"Vale, siempre que no te comes las tres cuartas partes, como el año pasado.",
"siempre que（条件）用虚拟式：comas。"
],
[
"Vale, siempre que no te comas los tres cuartas partes, como el año pasado.",
"partes 是阴性：las。"
]
]
},
{
"es": "¡Eso es mentira! Fue la mitad… y un poquito.",
"zh": "瞎说！是一半……多一点点。",
"en": "That's a lie! It was half… and a bit."
},
{
"es": "Ya, ya. Lo tengo grabado en vídeo, por si lo dudas.",
"zh": "是是是。你要是不信，我有录像。",
"en": "Yeah, right. I've got it on video, in case you doubt it.",
"w": [
[
"Ya, ya. Lo tengo grabando en vídeo, por si lo dudas.",
"“录好了”：tengo grabado。"
],
[
"Ya, ya. Lo tengo grabado en vídeo, por si la dudas.",
"说整件事用 lo。"
]
]
}
],
"e": [
[
"Por si acaso.",
"以防万一。",
"Just in case."
],
[
"Es un timo.",
"太坑人了。",
"It's a rip-off."
],
[
"Ni que fuera de oro.",
"又不是金子做的。",
"It's not as if it were made of gold."
],
[
"Nos sale a tres euros.",
"每人三欧元。",
"It works out at three euros each."
]
],
"q": [
[
"¿Qué hacéis en tu familia para no perderos entre la gente?",
"人多时你们家怎么避免走散？",
"What does your family do to avoid getting lost in a crowd?"
],
[
"¿En qué te han timado o has pagado demasiado?",
"你买什么被坑过、付多了？",
"When have you been ripped off or paid too much?"
]
],
"note": "人多的地方，先说好走散了在哪儿集合，手机可能没电。"
},
{
"id": "inocenteszac",
"b": "inocentes",
"es": "¿Verdad o mentira?",
"zh": "分清真假新闻",
"ic": "1F921",
"who": "Pablo",
"goal": "分清真假新闻",
"lv": "B2",
"t": [
{
"es": "¡Han dicho en la tele que quitan los deberes para siempre!",
"zh": "电视上说永远取消作业了！",
"en": "They said on TV they're abolishing homework for ever!"
},
{
"es": "¿Hoy, veintiocho de diciembre? Qué casualidad.",
"zh": "今天，十二月二十八号？真巧啊。",
"en": "Today, the twenty-eighth of December? What a coincidence.",
"w": [
[
"¿Hoy, veintiocho de diciembre? Qué causalidad.",
"causalidad 是因果关系，巧合是 casualidad。"
],
[
"¿Hoy, veintiocho en diciembre? Qué casualidad.",
"日期用 de。"
]
]
},
{
"es": "Anda, es verdad… ¡Y yo que ya había tirado la agenda!",
"zh": "哎呀，对啊……我都把记事本扔了！",
"en": "Oh, you're right… And I'd already thrown away my planner!"
},
{
"es": "Si suena demasiado bien para ser verdad, suele ser mentira.",
"zh": "好得不像真的，通常就是假的。",
"en": "If it sounds too good to be true, it's usually a lie.",
"w": [
[
"Si suena demasiado bien por ser verdad, suele ser mentira.",
"“太……不可能……”：demasiado… para。"
],
[
"Si suena demasiado bien para ser verdad, suele es mentira.",
"soler + 原形。"
]
]
},
{
"es": "¿Y cómo sé yo cuándo algo es falso?",
"zh": "那我怎么知道什么是假的？",
"en": "And how do I know when something's false?"
},
{
"es": "Mira quién lo publica y búscalo en otra fuente antes de compartirlo.",
"zh": "看看是谁发的，转发前在别处查一查。",
"en": "See who published it and check another source before sharing it.",
"w": [
[
"Mira quién lo publica y búscalo en otro fuente antes de compartirlo.",
"fuente 是阴性：otra。"
],
[
"Mira quién lo publica y búscalo en otra fuente antes que compartirlo.",
"antes de + 原形。"
]
]
},
{
"es": "Vale, aprendido. Por cierto, tienes algo pegado en la espalda.",
"zh": "好，学到了。对了，你背后贴着东西。",
"en": "OK, lesson learned. By the way, you've got something stuck to your back."
},
{
"es": "¡No cuela! Esa me la hiciste el año pasado.",
"zh": "骗不了我！你去年就用过这招。",
"en": "Not falling for that! You did that one to me last year.",
"w": [
[
"¡No cuelo! Esa me la hiciste el año pasado.",
"“骗不过”：no cuela。"
],
[
"¡No cuela! Esa me lo hiciste el año pasado.",
"broma 是阴性：la。"
]
]
}
],
"e": [
[
"¡Qué casualidad!",
"真巧啊！",
"What a coincidence!"
],
[
"¡No cuela!",
"骗不了我！",
"Not falling for that!"
],
[
"Por cierto…",
"对了……",
"By the way…"
],
[
"Suena demasiado bien para ser verdad.",
"好得不像真的。",
"It sounds too good to be true."
]
],
"q": [
[
"¿Has creído una noticia falsa? ¿Cómo te diste cuenta?",
"你信过假新闻吗？怎么发现的？",
"Have you ever believed fake news? How did you realise?"
],
[
"Inventa una noticia creíble pero falsa.",
"编一条可信但是假的新闻。",
"Invent a believable but fake news story."
]
],
"note": "十二月二十八日是西班牙的“愚人节”，连报纸和电视都会登假新闻。"
},
{
"id": "torneozac",
"b": "torneo",
"es": "El torneo",
"zh": "输了比赛以后",
"ic": "1F3C6",
"who": "El entrenador",
"goal": "面对失败",
"lv": "B2",
"t": [
{
"es": "Habéis perdido, sí, pero habéis competido como nunca.",
"zh": "你们是输了，但你们打得比任何时候都好。",
"en": "You lost, yes, but you competed like never before."
},
{
"es": "Ya, pero si yo no hubiera fallado el último punto…",
"zh": "可是，要是我没丢最后一分……",
"en": "Yes, but if I hadn't missed the last point…",
"w": [
[
"Ya, pero si yo no habría fallado el último punto…",
"si 后面用 hubiera。"
],
[
"Ya, pero si yo no hubiera faltado el último punto…",
"faltar 是缺席，失误是 fallar。"
]
]
},
{
"es": "Un partido no se pierde en un punto. Ni se te ocurra culparte.",
"zh": "比赛不是输在一分上。别怪自己。",
"en": "A match isn't lost on one point. Don't you dare blame yourself."
},
{
"es": "Es que siento que he decepcionado al equipo.",
"zh": "可我觉得我让全队失望了。",
"en": "I just feel I've let the team down.",
"w": [
[
"Es que siento que he decepcionar al equipo.",
"he + 分词：decepcionado。"
],
[
"Es que siento que he decepcionado el equipo.",
"对象是人：al equipo。"
]
]
},
{
"es": "Pregúntales a ellos. ¿Alguno te ha dicho algo malo?",
"zh": "你去问问他们。有谁说你不好了吗？",
"en": "Ask them. Has any of them said anything bad to you?"
},
{
"es": "No, al revés: han venido todos a abrazarme.",
"zh": "没有，正相反：他们都来抱我。",
"en": "No, quite the opposite: they all came to hug me.",
"w": [
[
"No, al revés: han venido todos a abrazándome.",
"venir a + 原形。"
],
[
"No, al revés: ha venido todos a abrazarme.",
"todos 是复数：han。"
]
]
},
{
"es": "Pues ahí tienes la respuesta. ¿Qué has aprendido hoy?",
"zh": "那就是答案。今天你学到了什么？",
"en": "There's your answer. What have you learned today?"
},
{
"es": "Que se puede perder y aun así salir con la cabeza alta.",
"zh": "输了，也可以昂着头离开。",
"en": "That you can lose and still leave with your head held high.",
"w": [
[
"Que se puede perder y aunque así salir con la cabeza alta.",
"“仍然”：aun así。"
],
[
"Que se puede perder y aun así salir con la cabeza alto.",
"cabeza 是阴性：alta。"
]
]
}
],
"e": [
[
"Como nunca.",
"前所未有地。",
"Like never before."
],
[
"Al revés.",
"正相反。",
"Quite the opposite."
],
[
"Aun así.",
"即使这样。",
"Even so."
],
[
"Con la cabeza alta.",
"昂着头。",
"With your head held high."
]
],
"q": [
[
"Cuenta una derrota de la que aprendiste algo.",
"讲一次让你学到东西的失败。",
"Tell me about a defeat you learned something from."
],
[
"¿Qué le dirías a un compañero que ha fallado?",
"队友失误时你会对他说什么？",
"What would you say to a team-mate who made a mistake?"
]
],
"note": "estar orgulloso de = 为……骄傲（好）；ser orgulloso = 傲慢（不好）。"
},
{
"id": "peluqueriazac",
"b": "peluqueria",
"es": "En la peluquería",
"zh": "头发剪坏了",
"ic": "1F487",
"who": "El peluquero",
"goal": "剪坏了怎么说",
"lv": "B2",
"t": [
{
"es": "Bueno, ¿qué te parece? Ha quedado moderno, ¿eh?",
"zh": "好了，你觉得怎么样？挺时髦吧？",
"en": "Well, what do you think? Looks modern, eh?"
},
{
"es": "Uf… No sé cómo decirlo sin que se ofenda.",
"zh": "呃……我不知道怎么说才不会让您不高兴。",
"en": "Ooh… I don't know how to say this without offending you.",
"w": [
[
"Uf… No sé cómo decirlo sin que se ofende.",
"sin que 用虚拟式：ofenda。"
],
[
"Uf… No sé como decirlo sin que se ofenda.",
"间接疑问要重音：cómo。"
]
]
},
{
"es": "Suéltalo, que llevo veinte años en esto.",
"zh": "说吧，我干这行二十年了。",
"en": "Out with it, I've been doing this for twenty years."
},
{
"es": "Es que me lo imaginaba bastante más largo por delante.",
"zh": "我以为前面会长很多。",
"en": "It's just that I imagined it quite a bit longer at the front.",
"w": [
[
"Es que me lo imaginara bastante más largo por delante.",
"说事实：imaginaba。"
],
[
"Es que me la imaginaba bastante más largo por delante.",
"pelo 是阳性：lo。"
]
]
},
{
"es": "Vaya, te entendí mal. Tiene arreglo, no te preocupes.",
"zh": "哎呀，我听错了。能补救，别担心。",
"en": "Oh dear, I misunderstood you. It can be fixed, don't worry."
},
{
"es": "¿Seguro? Mañana es la foto de clase y no quiero salir así.",
"zh": "真的？明天拍班级合影，我不想这样出镜。",
"en": "Are you sure? It's the class photo tomorrow and I don't want to look like this.",
"w": [
[
"¿Seguro? Mañana está la foto de clase y no quiero salir así.",
"说活动用 ser。"
],
[
"¿Seguro? Mañana es la foto de clase y no quiero salgo así.",
"quiero + 原形：salir。"
]
]
},
{
"es": "Te lo peino hacia un lado… ¡Mira qué cambio!",
"zh": "我给你往一边梳……看，变化多大！",
"en": "I'll comb it to one side… Look at the difference!"
},
{
"es": "Hala, pues sí. Al final hasta me gusta y todo.",
"zh": "哇，还真是。最后我居然还挺喜欢。",
"en": "Wow, it is. In the end I even quite like it.",
"w": [
[
"Hala, pues sí. Al final hasta me gusto y todo.",
"发型让我喜欢：me gusta。"
],
[
"Hala, pues sí. Al final hacia me gusta y todo.",
"“居然、甚至”：hasta。"
]
]
}
],
"e": [
[
"Tiene arreglo.",
"能补救。",
"It can be fixed."
],
[
"Te entendí mal.",
"我听错了。",
"I misunderstood you."
],
[
"Sin que se ofenda.",
"不让您不高兴。",
"Without offending you."
],
[
"Al final me gusta.",
"最后我还挺喜欢。",
"In the end I like it."
]
],
"q": [
[
"¿Cómo dices a alguien que no te gusta lo que ha hecho?",
"怎么告诉别人你不喜欢他做的东西？",
"How do you tell someone you don't like what they've done?"
],
[
"¿Te importa mucho tu aspecto? ¿Por qué?",
"你很在意外表吗？为什么？",
"Do you care a lot about your appearance? Why?"
]
],
"note": "委婉表达不满：Me lo imaginaba más…（我以为会更……），比 No me gusta 客气。"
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
},
{
"id": "0004",
"es": "La cabra, el perro y la vaca",
"zh": "山羊、小狗和奶牛",
"lv": "8 页",
"by": "文 Fabian Wakholi · 图 Marleen Visser, Ingrid Schechter · 译 Karina Vásquez",
"q": [
"¿Con cuál de los tres animales te identificas más? ¿Por qué?",
"三个动物里，你觉得自己最像哪一个？为什么？",
"Which of the three animals are you most like? Why?"
],
"seg": [
[
"La cabra, el perro y la vaca eran muy buenos amigos. Un día decidieron hacer un viaje en taxi.",
"山羊、小狗和奶牛是很要好的朋友。有一天，他们决定坐出租车去旅行。",
"The goat, the dog and the cow were very good friends. One day they decided to go on a trip by taxi."
],
[
"Al final del viaje, el conductor les pidió que pagaran. La vaca pagó su billete enseguida.",
"到了目的地，司机请他们付钱。奶牛马上付了自己的车费。",
"At the end of the trip, the driver asked them to pay. The cow paid her fare right away."
],
[
"El perro pagó un poco más, porque no llevaba el dinero justo.",
"小狗多付了一点，因为他没带正好的零钱。",
"The dog paid a little more, because he didn't have the exact money."
],
[
"El conductor iba a darle el cambio cuando, de repente, la cabra salió corriendo sin pagar.",
"司机正要给他找钱，山羊突然没付钱就跑掉了。",
"The driver was about to give him his change when, suddenly, the goat ran off without paying."
],
[
"El conductor se enfadó tanto que se marchó sin darle el cambio al perro.",
"司机气得没给小狗找钱就开走了。",
"The driver got so angry that he drove off without giving the dog his change."
],
[
"Por eso, todavía hoy, el perro corre detrás de los coches: busca al conductor que le debe dinero.",
"所以直到今天，小狗还追着汽车跑：他在找那个欠他钱的司机。",
"That's why, even today, the dog runs after cars: he's looking for the driver who owes him money."
],
[
"La cabra, en cambio, huye en cuanto oye un motor. Tiene miedo de que la obliguen a pagar.",
"山羊却相反，一听到发动机的声音就逃。她怕别人让她付钱。",
"The goat, on the other hand, runs away as soon as she hears an engine. She's afraid they'll make her pay."
],
[
"¿Y la vaca? La vaca cruza la carretera sin ninguna prisa, porque sabe que ella sí pagó.",
"那奶牛呢？奶牛不慌不忙地过马路，因为她知道自己付过钱。",
"And the cow? The cow crosses the road in no hurry at all, because she knows that she did pay."
]
]
},
{
"id": "0095",
"es": "¡Zama es genial!",
"zh": "赞玛很棒！",
"lv": "10 页",
"by": "文 Michael Oguttu · 图 Vusi Malindi · 译 Karina Vásquez",
"q": [
"¿Por qué eres genial tú? Cuenta tres cosas que haces bien.",
"你为什么很棒？说三件你做得好的事。",
"Why are you great? Tell me three things you do well."
],
"seg": [
[
"Mi hermano pequeño se despierta muy tarde. Yo, en cambio, me levanto temprano, ¡porque soy genial!",
"我弟弟总是睡到很晚。我却很早起床，因为我很棒！",
"My little brother wakes up very late. I, on the other hand, get up early, because I'm great!"
],
[
"Soy yo quien abre la puerta para que entre la luz del sol.",
"是我打开门，让阳光照进来。",
"I'm the one who opens the door to let the sunlight in."
],
[
"«Eres mi estrella de la mañana», me dice mamá.",
"妈妈对我说：“你是我的晨星。”",
"“You're my morning star,” Mum says to me."
],
[
"Mamá me recuerda que me lave los dientes. «¡Nunca se me olvida!», le contesto.",
"妈妈提醒我刷牙。我回答：“我从来不会忘！”",
"Mum reminds me to brush my teeth. “I never forget!” I answer."
],
[
"Después saludo a mi abuelo y a mi tía y les deseo un buen día.",
"然后我向爷爷和姑妈问好，祝他们一天愉快。",
"Then I say hello to my grandfather and my aunt and wish them a good day."
],
[
"Luego me visto sin ayuda. «Ya soy mayor, mamá», le digo.",
"接着我自己穿好衣服。“妈妈，我已经长大了。”我说。",
"Then I get dressed without help. “I'm grown up now, Mum,” I tell her."
],
[
"Sé abrocharme los botones y atarme los zapatos.",
"我会自己扣扣子、系鞋带。",
"I know how to do up my buttons and tie my shoes."
],
[
"De camino al cole, le cuento a mi hermano todas las novedades.",
"上学的路上，我把所有新鲜事讲给弟弟听。",
"On the way to school, I tell my brother all the news."
],
[
"En clase, siempre intento hacerlo lo mejor posible.",
"上课的时候，我总是努力做到最好。",
"In class, I always try to do my best."
],
[
"Hago todas estas cosas buenas cada día. Pero lo que más me gusta es ¡jugar, jugar y jugar!",
"这些好事我每天都做。可是我最喜欢的还是玩、玩、玩！",
"I do all these good things every day. But what I like most is playing, playing and playing!"
]
]
},
{
"id": "0296",
"es": "Tom, el vendedor de plátanos",
"zh": "卖香蕉的汤姆",
"lv": "10 页",
"by": "文 Humphreys Odunga · 图 Zablon Alex Nguku · 译 Karina Vásquez",
"q": [
"¿Crees que hay trabajos solo de hombres o solo de mujeres? Explícalo.",
"你觉得有只属于男人或只属于女人的工作吗？说说看。",
"Do you think there are jobs only for men or only for women? Explain."
],
"seg": [
[
"Tom lleva sobre la cabeza una cesta llena de plátanos maduros.",
"汤姆头上顶着满满一篮熟香蕉。",
"Tom is carrying a basket full of ripe bananas on his head."
],
[
"Va al mercado, como cada semana, para vender su fruta.",
"他像每个星期一样，去集市卖水果。",
"He's going to the market, as he does every week, to sell his fruit."
],
[
"Hay mucha gente comprando, pero nadie se acerca al puesto de Tom.",
"买东西的人很多，却没有人走近汤姆的摊位。",
"There are lots of people shopping, but nobody comes near Tom's stall."
],
[
"«Aquí la fruta siempre la han vendido las mujeres», comentan algunos. «¿Qué hace un hombre vendiendo plátanos?».",
"有人议论说：“我们这儿水果一直是女人卖的。一个男人卖什么香蕉？”",
"“Here it's always been women who sell fruit,” some people remark. “What's a man doing selling bananas?”"
],
[
"Pero Tom no se rinde. «¡Compren mis plátanos! ¡Dulces y maduros!», grita.",
"但是汤姆没有放弃。他大喊：“快来买我的香蕉！又甜又熟！”",
"But Tom doesn't give up. “Buy my bananas! Sweet and ripe!” he shouts."
],
[
"Por fin, una mujer coge un plátano y lo mira con atención.",
"终于，一位妇女拿起一根香蕉，仔细看了看。",
"At last, a woman picks up a banana and looks at it carefully."
],
[
"Lo prueba, sonríe y compra un montón. Al verla, otras personas se acercan también.",
"她尝了尝，笑了，买了一大堆。别人看到她，也走了过来。",
"She tries it, smiles and buys a whole bunch. When they see her, other people come over too."
],
[
"Al poco rato, la cesta está vacía. Tom cuenta el dinero, muy contento.",
"不一会儿，篮子就空了。汤姆高高兴兴地数钱。",
"Before long, the basket is empty. Tom counts the money, very happy."
],
[
"Con lo que ha ganado, compra jabón, azúcar y pan.",
"他用赚来的钱买了肥皂、糖和面包。",
"With what he has earned, he buys soap, sugar and bread."
],
[
"Luego vuelve a casa pensando que ha valido la pena insistir.",
"然后他一边回家一边想，坚持下来真值得。",
"Then he goes home thinking that it was worth keeping at it."
]
]
},
{
"id": "0006",
"es": "Anansi y la sabiduría",
"zh": "阿南西和智慧",
"lv": "6 页",
"by": "加纳民间故事 · 图 Wiehan de Jager · 译 Felipe Bañados Schwerter",
"q": [
"¿Qué has aprendido de alguien más pequeño que tú?",
"你从比你小的人那里学到过什么？",
"What have you learned from someone younger than you?"
],
"seg": [
[
"Hace muchísimo tiempo, la gente no sabía cultivar la tierra ni fabricar herramientas. Toda la sabiduría del mundo la tenía el dios del cielo, guardada en una vasija de barro.",
"很久很久以前，人们不会种地，也不会做工具。世界上所有的智慧都在天神那里，装在一个陶罐里。",
"A very long time ago, people didn't know how to farm the land or make tools. All the wisdom in the world belonged to the sky god, who kept it in a clay pot."
],
[
"Un día, el dios decidió regalarle la vasija a Anansi, la araña. Cada vez que Anansi miraba dentro, aprendía algo nuevo. ¡Era increíble!",
"有一天，天神决定把陶罐送给蜘蛛阿南西。阿南西每次往里看，都能学到新东西。真是不可思议！",
"One day, the god decided to give the pot to Anansi, the spider. Every time Anansi looked inside, he learned something new. It was incredible!"
],
[
"Pero Anansi era muy egoísta. «La esconderé en lo alto de un árbol, para que sea solo mía», pensó. Se ató la vasija a la barriga y empezó a trepar, pero le golpeaba las rodillas todo el rato.",
"可是阿南西很自私。他想：“我要把它藏到树顶上，只归我一个人。”他把陶罐绑在肚子上往上爬，可是陶罐老是撞他的膝盖。",
"But Anansi was very selfish. “I'll hide it at the top of a tree, so that it's only mine,” he thought. He tied the pot to his belly and began to climb, but it kept hitting his knees."
],
[
"Su hijo pequeño lo miraba desde abajo. «Papá, ¿no sería más fácil si te la ataras a la espalda?». Anansi lo intentó y, efectivamente, era mucho más fácil.",
"他的小儿子在下面看着。“爸爸，绑在背上不是更容易吗？”阿南西试了试，果然容易多了。",
"His little son was watching from below. “Dad, wouldn't it be easier if you tied it to your back?” Anansi tried it and, indeed, it was much easier."
],
[
"Al llegar arriba, se quedó pensando: «Se supone que yo tengo toda la sabiduría, ¡pero mi hijo ha sido más listo que yo!». Se enfadó tanto que tiró la vasija al suelo.",
"到了树顶，他想：“按说所有智慧都在我这儿，可是我儿子比我还聪明！”他气得把陶罐扔到了地上。",
"When he got to the top, he started thinking: “I'm supposed to have all the wisdom, but my son was cleverer than me!” He got so angry that he threw the pot to the ground."
],
[
"La vasija se rompió en mil pedazos y la sabiduría se repartió por todas partes. Por eso, hoy todos sabemos algo, pero nadie lo sabe todo.",
"陶罐摔得粉碎，智慧散落到各个地方。所以今天，每个人都懂一点，但没有人什么都懂。",
"The pot broke into a thousand pieces and the wisdom spread everywhere. That's why today we all know something, but nobody knows everything."
]
]
},
{
"id": "0027",
"es": "La decisión",
"zh": "决定",
"lv": "9 页",
"by": "文 Ursula Nafula · 图 Vusi Malindi · 译 Karina Vásquez",
"q": [
"¿Qué te gustaría mejorar en tu barrio? ¿Cómo lo harías?",
"你想改善你们小区的什么？怎么做？",
"What would you like to improve in your neighbourhood? How would you do it?"
],
"seg": [
[
"En mi pueblo teníamos muchos problemas. Para conseguir agua, había que hacer una cola larguísima.",
"我们村子有很多问题。为了打水，要排很长的队。",
"In my village we had a lot of problems. To get water, you had to stand in a very long queue."
],
[
"Muchos niños dejaban la escuela y los jóvenes no encontraban trabajo.",
"很多孩子不上学了，年轻人也找不到工作。",
"Many children left school and the young people couldn't find work."
],
[
"Cuando soplaba el viento, la basura volaba por todas partes y se quedaba en los árboles.",
"刮风的时候，垃圾到处飞，挂在树上。",
"When the wind blew, the rubbish flew everywhere and got stuck in the trees."
],
[
"Hasta que un día abrimos el grifo y no salió ni una gota.",
"直到有一天，我们打开水龙头，一滴水也没有。",
"Until one day we turned on the tap and not a single drop came out."
],
[
"Mi padre fue de casa en casa para pedir a los vecinos que vinieran a una reunión.",
"我爸爸挨家挨户地请邻居来开会。",
"My father went from house to house to ask the neighbours to come to a meeting."
],
[
"Nos sentamos todos debajo de un árbol enorme. «Si no trabajamos juntos, nada va a cambiar», dijo mi padre.",
"大家坐在一棵大树下。爸爸说：“如果我们不一起努力，什么都不会改变。”",
"We all sat under an enormous tree. “If we don't work together, nothing is going to change,” said my father."
],
[
"Entonces Juma, que solo tenía ocho años, gritó: «¡Yo puedo ayudar a limpiar!».",
"这时，只有八岁的 Juma 喊道：“我可以帮忙打扫！”",
"Then Juma, who was only eight, shouted: “I can help clean up!”"
],
[
"Una mujer propuso cultivar verduras. Un hombre se ofreció a construir un pozo.",
"一位妇女提议种蔬菜，一个男人主动说要挖一口井。",
"A woman suggested growing vegetables. A man offered to build a well."
],
[
"Aquel día tomamos una decisión: cambiar nuestra vida entre todos. Y así empezó todo.",
"那天我们做了一个决定：大家一起改变生活。一切就这样开始了。",
"That day we made a decision: to change our lives together. And that's how it all began."
]
]
},
{
"id": "0066",
"es": "Nozibele y los tres pelos",
"zh": "诺孜贝儿和三根头发",
"lv": "10 页",
"by": "文 Tessa Welch · 图 Wiehan de Jager · 译 Karina Vásquez",
"q": [
"¿Qué habrías hecho tú para escapar de la casa del perro?",
"如果是你，你会怎么从狗的房子里逃出来？",
"What would you have done to escape from the dog's house?"
],
"seg": [
[
"Hace mucho tiempo, tres amigas fueron a buscar leña. Como hacía calor, se bañaron en el río y jugaron un buen rato.",
"很久以前，三个好朋友去捡柴。因为天热，她们在河里游泳，玩了好一会儿。",
"A long time ago, three friends went to look for firewood. Since it was hot, they swam in the river and played for a good while."
],
[
"De repente, se dieron cuenta de que era muy tarde y volvieron corriendo al pueblo.",
"突然，她们发现已经很晚了，就跑回村子。",
"Suddenly, they realised it was very late and ran back to the village."
],
[
"Cerca de casa, Nozibele se tocó el cuello. ¡Había olvidado su collar! Sus amigas no quisieron acompañarla, así que volvió sola al río.",
"快到家时，诺孜贝儿摸了摸脖子。她忘了拿项链！朋友们不愿陪她去，她只好一个人回到河边。",
"Near home, Nozibele touched her neck. She had forgotten her necklace! Her friends didn't want to go with her, so she went back to the river alone."
],
[
"Encontró el collar, pero se perdió en la oscuridad. A lo lejos vio la luz de una casa y corrió hacia ella.",
"她找到了项链，却在黑暗中迷了路。她看到远处有一座房子的灯光，就跑了过去。",
"She found the necklace, but got lost in the dark. In the distance she saw the light of a house and ran towards it."
],
[
"Para su sorpresa, abrió la puerta un perro. «¿Qué quieres?», preguntó. «Me he perdido y necesito un sitio para dormir». «¡Entra, o te muerdo!», dijo el perro.",
"让她吃惊的是，开门的是一只狗。“你要干什么？”它问。“我迷路了，需要一个地方睡觉。”“进来，不然我咬你！”狗说。",
"To her surprise, a dog opened the door. “What do you want?” it asked. “I'm lost and I need somewhere to sleep.” “Come in, or I'll bite you!” said the dog."
],
[
"El perro la obligó a cocinar, a limpiar y a hacerle la cama, un día tras otro.",
"狗逼她做饭、打扫、铺床，一天又一天。",
"The dog made her cook, clean and make its bed, day after day."
],
[
"Una mañana, el perro salió a visitar a unos amigos. «Quiero que todo esté limpio cuando vuelva», le ordenó.",
"一天早上，狗要出门看朋友。它命令说：“我回来时，一切都要干干净净。”",
"One morning, the dog went out to visit some friends. “I want everything to be clean when I come back,” it ordered."
],
[
"En cuanto se fue, Nozibele se arrancó tres pelos. Puso uno debajo de la cama, otro detrás de la puerta y otro en el patio. Luego echó a correr.",
"狗一走，诺孜贝儿就拔下三根头发，一根放在床下，一根放在门后，一根放在院子里。然后她拔腿就跑。",
"As soon as it left, Nozibele pulled out three hairs. She put one under the bed, another behind the door and another in the yard. Then she started running."
],
[
"Cuando el perro volvió, la llamó. «¡Estoy debajo de la cama!», dijo un pelo. «¡No, detrás de la puerta!», dijo otro. «¡Estoy en el patio!», gritó el tercero.",
"狗回来后，喊她的名字。一根头发说：“我在床底下！”另一根说：“不，在门后面！”第三根喊：“我在院子里！”",
"When the dog came back, it called her. “I'm under the bed!” said one hair. “No, behind the door!” said another. “I'm in the yard!” shouted the third."
],
[
"El perro comprendió que lo había engañado y corrió hasta el pueblo. Pero allí lo esperaban los hermanos de Nozibele. El perro dio media vuelta y nadie volvió a verlo jamás.",
"狗明白自己上当了，一直追到村子。可是诺孜贝儿的哥哥们在那儿等着它。狗转身就跑，再也没有人见过它。",
"The dog understood that she had tricked it and ran all the way to the village. But Nozibele's brothers were waiting for it there. The dog turned round and nobody ever saw it again."
]
]
},
{
"id": "0072",
"es": "La venganza del pájaro de la miel",
"zh": "指蜜鸟的复仇",
"lv": "9 页",
"by": "祖鲁民间故事 · 图 Wiehan de Jager · 译 Karina Vásquez",
"q": [
"¿Te parece justa la venganza del pájaro? ¿Qué habrías hecho tú en su lugar?",
"你觉得小鸟的复仇公平吗？换成你会怎么做？",
"Do you think the bird's revenge was fair? What would you have done in its place?"
],
"seg": [
[
"Ngede es un pájaro muy especial: sabe dónde está la miel. Un día, un joven llamado Gingile oyó su canto y, con la boca hecha agua, decidió seguirlo.",
"恩格德是一只很特别的鸟：它知道哪里有蜂蜜。有一天，一个叫金吉勒的年轻人听到它的歌声，馋得流口水，就跟着它走。",
"Ngede is a very special bird: it knows where the honey is. One day, a young man called Gingile heard its song and, with his mouth watering, decided to follow it."
],
[
"Después de media hora, llegaron a un árbol gigante. «¡Aquí es! ¿Por qué tardas tanto?», parecía decir el pájaro.",
"半小时后，他们来到一棵巨大的树前。小鸟好像在说：“就是这儿！你怎么这么慢？”",
"After half an hour, they came to a giant tree. “This is it! What's taking you so long?” the bird seemed to say."
],
[
"Gingile hizo un pequeño fuego y encendió un palo que echaba mucho humo. Luego trepó al árbol con el palo entre los dientes.",
"金吉勒生了一小堆火，点着一根冒浓烟的木棍，然后用牙咬着它爬上树。",
"Gingile made a small fire and lit a stick that gave off a lot of smoke. Then he climbed the tree with the stick between his teeth."
],
[
"Las abejas odian el humo, así que salieron volando muy enfadadas, no sin antes picarle varias veces. Gingile metió la mano y sacó la miel.",
"蜜蜂讨厌烟，气呼呼地飞走了，走之前还蜇了他好几下。金吉勒伸手取出了蜂蜜。",
"Bees hate smoke, so they flew away very angry, though not before stinging him several times. Gingile put his hand in and took out the honey."
],
[
"Ngede lo miraba todo desde una rama. Esperaba su parte, como manda la tradición.",
"恩格德在树枝上看着这一切。它在等自己的那一份，这是传统。",
"Ngede watched everything from a branch. It was waiting for its share, as tradition demands."
],
[
"Pero Gingile se echó a reír: «¿Tú quieres miel? ¡Si todo el trabajo lo he hecho yo!». Y se marchó sin darle nada. Ngede no lo olvidó.",
"可是金吉勒大笑起来：“你想要蜂蜜？活儿全是我干的！”他什么也没给就走了。恩格德记住了这件事。",
"But Gingile burst out laughing: “You want honey? I did all the work!” And he went off without giving it anything. Ngede did not forget."
],
[
"Unas semanas más tarde, el joven volvió a oír el canto. Siguió al pájaro hasta otro árbol y empezó a trepar, muy seguro de sí mismo.",
"几个星期后，年轻人又听到了那歌声。他跟着鸟来到另一棵树下，信心满满地往上爬。",
"A few weeks later, the young man heard the song again. He followed the bird to another tree and began to climb, very sure of himself."
],
[
"«¡Qué raro! No se oye ninguna abeja», pensó. Y entonces se encontró cara a cara con un leopardo, que se despertó de muy mal humor.",
"他想：“真奇怪！怎么听不到蜜蜂的声音？”就在这时，他和一只豹子撞了个面对面，豹子被吵醒了，心情很坏。",
"“How strange! I can't hear any bees,” he thought. And then he found himself face to face with a leopard, which woke up in a very bad mood."
],
[
"Gingile bajó tan deprisa que se cayó y se torció el tobillo, pero consiguió escapar. Desde aquel día, sus hijos y sus nietos siempre dejan el trozo más grande de miel para el pájaro.",
"金吉勒下来得太快，摔了一跤，扭伤了脚踝，不过总算逃掉了。从那天起，他的儿孙们总是把最大的一块蜂蜜留给那只鸟。",
"Gingile came down so fast that he fell and twisted his ankle, but he managed to escape. Since that day, his children and grandchildren always leave the biggest piece of honey for the bird."
]
]
},
{
"id": "0089",
"es": "Khalai habla con las plantas",
"zh": "和植物聊天的卡莱",
"lv": "8 页",
"by": "文 Ursula Nafula · 图 Jesse Pietersen · 译 Karina Vásquez",
"q": [
"Si las plantas pudieran hablar, ¿qué crees que nos dirían?",
"如果植物会说话，你觉得它们会对我们说什么？",
"If plants could talk, what do you think they would say to us?"
],
"seg": [
[
"Esta es Khalai. Tiene siete años y su nombre significa «la que es buena» en su idioma.",
"这是卡莱。她七岁，她的名字在她的语言里是“善良的人”。",
"This is Khalai. She is seven and her name means “the good one” in her language."
],
[
"Cada mañana, Khalai habla con el naranjo: «Por favor, crece mucho y danos naranjas dulces».",
"每天早上，卡莱都和橙子树说话：“请你长得高高的，给我们甜甜的橙子。”",
"Every morning, Khalai talks to the orange tree: “Please grow big and give us sweet oranges.”"
],
[
"De camino al colegio, habla con la hierba: «Por favor, crece muy verde y no te seques nunca».",
"上学的路上，她和小草说话：“请你长得绿绿的，永远不要干枯。”",
"On the way to school, she talks to the grass: “Please grow very green and never dry up.”"
],
[
"Luego saluda a las flores: «Por favor, no dejéis de florecer, para que pueda ponerme una en el pelo».",
"然后她向花儿问好：“请你们一直开花，好让我戴一朵在头发上。”",
"Then she says hello to the flowers: “Please don't stop blooming, so that I can wear one in my hair.”"
],
[
"En el colegio hay un árbol en medio del patio. Khalai le dice: «Ojalá tengas ramas muy grandes, para que podamos leer a tu sombra».",
"学校操场中间有一棵树。卡莱对它说：“希望你长出大大的树枝，让我们能在你的树荫下读书。”",
"At school there's a tree in the middle of the playground. Khalai says to it: “I hope you grow very big branches, so that we can read in your shade.”"
],
[
"También habla con los arbustos que rodean la escuela: «Creced fuertes y cuidad de nosotros».",
"她还和围着学校的灌木说话：“你们要长得壮壮的，保护我们。”",
"She also talks to the bushes that surround the school: “Grow strong and take care of us.”"
],
[
"Por la tarde, al volver a casa, le pregunta al naranjo: «¿Ya están maduras tus naranjas?».",
"下午回到家，她问橙子树：“你的橙子熟了吗？”",
"In the afternoon, when she gets home, she asks the orange tree: “Are your oranges ripe yet?”"
],
[
"«Todavía están verdes», dice Khalai suspirando. «Hasta mañana, naranjo. ¡A lo mejor mañana tienes una naranja madura para mí!».",
"“还是绿的呢。”卡莱叹了口气说，“明天见，橙子树。也许明天你就有一个熟橙子给我了！”",
"“They're still green,” says Khalai with a sigh. “See you tomorrow, orange tree. Maybe tomorrow you'll have a ripe orange for me!”"
]
]
},
{
"id": "0110",
"es": "Una pequeña semilla: Wangari Maathai",
"zh": "一粒小种子：旺加里·马塔伊",
"lv": "11 页",
"by": "文 Nicola Rijsdijk · 图 Maya Marshak · 译 Karina Vásquez",
"q": [
"¿Qué idea pequeña podría cambiar tu colegio o tu ciudad?",
"什么小小的主意可以改变你的学校或城市？",
"What small idea could change your school or your city?"
],
"seg": [
[
"En un pueblo de Kenia, en África, una niña llamada Wangari trabajaba en el campo con su madre.",
"在非洲肯尼亚的一个村庄里，有个叫旺加里的小女孩和妈妈一起在田里干活。",
"In a village in Kenya, in Africa, a girl called Wangari worked in the fields with her mother."
],
[
"Le encantaba estar al aire libre y plantar semillas en la tierra templada.",
"她很喜欢待在户外，把种子种进温暖的泥土里。",
"She loved being outdoors and planting seeds in the warm earth."
],
[
"Wangari quería ir a la escuela, pero sus padres necesitaban su ayuda. Cuando cumplió siete años, su hermano mayor los convenció para que la dejaran estudiar.",
"旺加里想上学，可是父母需要她帮忙。她七岁时，哥哥说服了父母让她读书。",
"Wangari wanted to go to school, but her parents needed her help. When she turned seven, her older brother convinced them to let her study."
],
[
"Aprendía muy deprisa. Le fue tan bien que la invitaron a estudiar en Estados Unidos.",
"她学得很快，成绩好到被邀请去美国留学。",
"She learned very quickly. She did so well that she was invited to study in the United States."
],
[
"En la universidad estudió cómo crecen las plantas, y se acordaba de los bosques donde jugaba de pequeña.",
"她在大学里研究植物怎么生长，也常想起小时候玩耍的森林。",
"At university she studied how plants grow, and she remembered the forests where she used to play as a child."
],
[
"Cuanto más aprendía, más echaba de menos su país y a su gente.",
"她学得越多，就越想念自己的国家和人民。",
"The more she learned, the more she missed her country and its people."
],
[
"Al volver a Kenia, casi no lo reconoció. Habían cortado muchísimos árboles y la gente pasaba hambre.",
"回到肯尼亚，她几乎认不出来了。大量树木被砍掉，人们在挨饿。",
"When she returned to Kenya, she hardly recognised it. A huge number of trees had been cut down and people were going hungry."
],
[
"Wangari sabía qué hacer. Enseñó a las mujeres a plantar árboles, y con el dinero que ganaban podían cuidar de sus familias.",
"旺加里知道该做什么。她教妇女们种树，她们用赚来的钱照顾家人。",
"Wangari knew what to do. She taught the women to plant trees, and with the money they earned they could take care of their families."
],
[
"Con el tiempo, los árboles se convirtieron en bosques y los ríos volvieron a llevar agua. Hoy hay millones de árboles que nacieron de aquella idea.",
"慢慢地，树变成了森林，河里又有了水。今天有几百万棵树都来自当年的那个想法。",
"Over time, the trees turned into forests and the rivers ran with water again. Today there are millions of trees that came from that idea."
],
[
"En 2004, Wangari recibió el Premio Nobel de la Paz. Fue la primera mujer africana en conseguirlo.",
"2004 年，旺加里获得了诺贝尔和平奖。她是第一位得到这个奖的非洲女性。",
"In 2004, Wangari received the Nobel Peace Prize. She was the first African woman to win it."
],
[
"Murió en 2011, pero podemos recordarla cada vez que vemos un árbol bonito.",
"她在 2011 年去世，但每当我们看到一棵美丽的树，都可以想起她。",
"She died in 2011, but we can remember her every time we see a beautiful tree."
]
]
},
{
"id": "0111",
"es": "¿Por qué los hipopótamos no tienen pelo?",
"zh": "为什么河马没有毛？",
"lv": "8 页",
"by": "文 Basilio Gimo, David Ker · 图 Carol Liddiment · 译 Karina Vásquez",
"q": [
"Inventa otra explicación: ¿por qué tienen el cuello tan largo las jirafas?",
"再编一个解释：为什么长颈鹿的脖子那么长？",
"Invent another explanation: why do giraffes have such long necks?"
],
"seg": [
[
"Un día, un conejo paseaba tranquilamente por la orilla del río.",
"有一天，一只兔子在河边悠闲地散步。",
"One day, a rabbit was walking calmly along the river bank."
],
[
"Allí estaba también el hipopótamo, comiendo hierba fresca. En aquella época tenía un pelo precioso.",
"河马也在那儿吃着新鲜的草。那时候，他有一身漂亮的毛。",
"The hippopotamus was there too, eating fresh grass. At that time he had beautiful hair."
],
[
"Sin querer, el hipopótamo le pisó una pata al conejo. «¡Ay! ¿Es que no miras por dónde vas?», gritó el conejo.",
"河马不小心踩了兔子的脚。“哎哟！你走路不看路吗？”兔子大叫。",
"By accident, the hippopotamus stepped on the rabbit's foot. “Ouch! Don't you look where you're going?” shouted the rabbit."
],
[
"«Perdóname, no te había visto», se disculpó el hipopótamo. Pero el conejo no lo creyó: «¡Lo has hecho a propósito! ¡Me las pagarás!».",
"“对不起，我没看见你。”河马道歉说。可是兔子不信：“你是故意的！我会跟你算账的！”",
"“Forgive me, I hadn't seen you,” the hippopotamus apologised. But the rabbit didn't believe him: “You did it on purpose! You'll pay for this!”"
],
[
"El conejo fue a hablar con el fuego y le pidió que quemara al hipopótamo la próxima vez que saliera del agua.",
"兔子去找火，请它等河马下次上岸时烧他。",
"The rabbit went to talk to the fire and asked it to burn the hippopotamus the next time he came out of the water."
],
[
"Al día siguiente, mientras el hipopótamo comía lejos del río, el fuego lo rodeó y le quemó todo el pelo.",
"第二天，河马在离河很远的地方吃草，火把他围住，烧光了他的毛。",
"The next day, while the hippopotamus was eating far from the river, the fire surrounded him and burned off all his hair."
],
[
"El pobre animal corrió hasta el agua llorando: «¡Mi pelo! ¡Mi precioso pelo!».",
"可怜的河马哭着跑进水里：“我的毛！我漂亮的毛！”",
"The poor animal ran to the water crying: “My hair! My beautiful hair!”"
],
[
"Desde entonces, el hipopótamo no tiene pelo y, por miedo al fuego, nunca se aleja mucho del agua.",
"从那以后，河马就没有毛了。因为怕火，他从来不离开水太远。",
"Since then, the hippopotamus has had no hair and, for fear of fire, he never goes far from the water."
]
]
},
{
"id": "0141",
"es": "El pollo y el milpiés",
"zh": "鸡和千足虫",
"lv": "11 页",
"by": "文 Winny Asara · 图 Magriet Brink · 译 Karina Vásquez",
"q": [
"¿Sabes perder? Cuenta una vez que perdiste y cómo reaccionaste.",
"你输得起吗？讲一次你输了的经历，你是什么反应。",
"Are you a good loser? Tell me about a time you lost and how you reacted."
],
"seg": [
[
"El pollo y el milpiés eran amigos, pero siempre estaban compitiendo. Un día decidieron jugar al fútbol para ver quién era mejor.",
"鸡和千足虫是朋友，但总是比来比去。有一天，他们决定踢足球，看谁更厉害。",
"The chicken and the millipede were friends, but they were always competing. One day they decided to play football to see who was better."
],
[
"El pollo era rápido, pero el milpiés era más rápido todavía. El pollo chutaba lejos, pero el milpiés chutaba más lejos aún.",
"鸡跑得快，千足虫却更快。鸡踢得远，千足虫踢得更远。",
"The chicken was fast, but the millipede was even faster. The chicken kicked the ball far, but the millipede kicked it even further."
],
[
"«Vamos a tirar penaltis», propuso el pollo. Primero se puso de portero el milpiés, y el pollo solo metió un gol.",
"“我们来罚点球吧。”鸡提议说。千足虫先当守门员，鸡只进了一个球。",
"“Let's take penalties,” suggested the chicken. First the millipede was goalkeeper, and the chicken only scored one goal."
],
[
"Luego le tocó al milpiés: con el pie, con la cabeza, de lado… ¡Metió cinco!",
"然后轮到千足虫：用脚、用头、从侧面……他进了五个！",
"Then it was the millipede's turn: with his foot, with his head, from the side… He scored five!"
],
[
"El pollo no sabía perder. Estaba furioso, y a su amigo le dio la risa.",
"鸡输不起，气坏了，他的朋友却笑了起来。",
"The chicken was a bad loser. He was furious, and his friend got the giggles."
],
[
"Entonces, sin pensarlo, el pollo abrió el pico y… ¡se tragó al milpiés!",
"这时，鸡想都没想，张开嘴……一口把千足虫吞了下去！",
"Then, without thinking, the chicken opened his beak and… swallowed the millipede!"
],
[
"De camino a casa se encontró con la madre del milpiés. «¿Has visto a mi hijo?», le preguntó. El pollo no contestó.",
"回家的路上，他遇到了千足虫妈妈。“你看见我儿子了吗？”她问。鸡没有回答。",
"On the way home he met the millipede's mother. “Have you seen my son?” she asked him. The chicken didn't answer."
],
[
"De pronto se oyó una vocecita: «¡Mamá, ayúdame!». ¡Venía de dentro del pollo!",
"突然传来一个细小的声音：“妈妈，救我！”声音是从鸡的肚子里传来的！",
"Suddenly a tiny voice was heard: “Mum, help me!” It was coming from inside the chicken!"
],
[
"«¡Usa tu poder especial, hijo!», gritó la madre. Los milpiés pueden echar un olor y un sabor horribles. El pollo empezó a encontrarse fatal.",
"“用你的特殊本领，儿子！”妈妈喊道。千足虫能放出很难闻、很难吃的东西。鸡开始觉得难受极了。",
"“Use your special power, son!” shouted the mother. Millipedes can give off a horrible smell and taste. The chicken began to feel awful."
],
[
"Tosió, estornudó y volvió a toser, hasta que el milpiés salió volando.",
"他咳嗽，打喷嚏，又咳嗽，直到千足虫飞了出来。",
"He coughed, sneezed and coughed again, until the millipede came flying out."
],
[
"Desde aquel día, los milpiés se esconden en los árboles, y los pollos y ellos ya no son amigos.",
"从那天起，千足虫都躲在树上，鸡和他们再也不是朋友了。",
"Since that day, millipedes hide in the trees, and they and the chickens are no longer friends."
]
]
},
{
"id": "0243",
"es": "De vacaciones con la abuela",
"zh": "和奶奶一起过暑假",
"lv": "11 页",
"by": "文 Violet Otieno · 图 Catherine Groenewald · 译 Karina Vásquez",
"q": [
"¿Prefieres vivir en una ciudad o en un pueblo? Da tres razones.",
"你喜欢住在城市还是乡村？说三个理由。",
"Would you rather live in a city or a village? Give three reasons."
],
"seg": [
[
"Odongo y Apiyo vivían en la ciudad con su padre. Estaban deseando que llegaran las vacaciones para ir a ver a su abuela, que vivía en un pueblo junto a un gran lago.",
"奥东戈和阿皮约跟爸爸住在城里。他们盼着放假，好去看奶奶，奶奶住在一个大湖边的村子里。",
"Odongo and Apiyo lived in the city with their father. They were looking forward to the holidays so they could go and see their grandmother, who lived in a village by a big lake."
],
[
"La noche antes del viaje hicieron las maletas, pero estaban tan emocionados que no pudieron dormir.",
"出发前一晚，他们收拾好行李，兴奋得睡不着。",
"The night before the trip they packed their bags, but they were so excited that they couldn't sleep."
],
[
"Salieron muy temprano en el coche de su padre. Por el camino vieron montañas y animales salvajes, y cantaron hasta quedarse dormidos.",
"他们一大早就坐爸爸的车出发。一路上看到了高山和野生动物，唱着歌睡着了。",
"They left very early in their father's car. On the way they saw mountains and wild animals, and they sang until they fell asleep."
],
[
"Cuando llegaron, la abuela estaba descansando debajo de un árbol. Al verlos, se levantó y se puso a bailar de alegría.",
"他们到的时候，奶奶正在树下休息。一看到他们，她就站起来，高兴得跳起了舞。",
"When they arrived, their grandmother was resting under a tree. When she saw them, she got up and started dancing for joy."
],
[
"Los niños le habían traído regalos. «¡Abre primero el mío!», dijo Odongo. «¡No, el mío!», dijo Apiyo.",
"孩子们给她带了礼物。“先打开我的！”奥东戈说。“不，先开我的！”阿皮约说。",
"The children had brought her presents. “Open mine first!” said Odongo. “No, mine!” said Apiyo."
],
[
"Pasaban los días subiendo a los árboles y bañándose en el lago. Por la noche estaban tan cansados que se dormían antes de terminar la cena.",
"他们每天爬树、在湖里游泳。到了晚上，累得晚饭没吃完就睡着了。",
"They spent the days climbing trees and swimming in the lake. At night they were so tired that they fell asleep before finishing dinner."
],
[
"La abuela les enseñó a cocinar pescado con arroz y coco.",
"奶奶教他们用米饭和椰子做鱼。",
"Their grandmother taught them to cook fish with rice and coconut."
],
[
"Un día, Odongo llevó las vacas a comer, pero se despistó y las vacas se metieron en el campo del vecino. ¡Menudo enfado!",
"有一天，奥东戈带牛去吃草，一不留神，牛跑进了邻居的田里。邻居可气坏了！",
"One day, Odongo took the cows out to eat, but he got distracted and the cows went into the neighbour's field. He was so angry!"
],
[
"Otro día ayudaron a la abuela en el mercado. Apiyo decía los precios y Odongo preparaba las bolsas.",
"还有一天，他们在集市上帮奶奶的忙。阿皮约报价钱，奥东戈装袋子。",
"Another day they helped their grandmother at the market. Apiyo said the prices and Odongo packed the bags."
],
[
"Pero las vacaciones pasaron volando. «Ven con nosotros a la ciudad», le pidieron. Ella sonrió: «Ya soy muy mayor para la ciudad. Aquí os esperaré siempre».",
"可是假期过得飞快。“跟我们去城里吧。”他们请求说。奶奶笑了：“我年纪大了，不适合城里。我会一直在这儿等你们。”",
"But the holidays flew by. “Come to the city with us,” they asked her. She smiled: “I'm too old for the city now. I'll always be waiting for you here.”"
],
[
"De vuelta en el colegio, contaron todo a sus amigos. Unos preferían la ciudad y otros el pueblo, pero todos estaban de acuerdo en una cosa: ¡qué abuela tan maravillosa!",
"回到学校，他们把一切讲给朋友听。有人喜欢城市，有人喜欢乡村，但大家都同意一点：多好的奶奶啊！",
"Back at school, they told their friends everything. Some preferred the city and others the village, but they all agreed on one thing: what a wonderful grandmother!"
]
]
},
{
"id": "pulpo",
"ic": "1F419",
"es": "El pulpo, un genio del mar",
"zh": "章鱼，海里的天才",
"lv": "5 页",
"by": "本应用原创短文",
"q": [
"Si pudieras tener una habilidad del pulpo, ¿cuál elegirías y para qué la usarías?",
"如果能拥有章鱼的一种本领，你选哪个？用来做什么？",
"If you could have one of the octopus's abilities, which would you choose and what would you use it for?"
],
"seg": [
[
"¿Sabías que el pulpo tiene tres corazones y la sangre azul? Parece un animal inventado, pero vive en casi todos los mares del mundo.",
"你知道章鱼有三颗心脏、血是蓝色的吗？它看起来像虚构的动物，却生活在世界上几乎所有的海里。",
"Did you know that the octopus has three hearts and blue blood? It seems like a made-up animal, but it lives in almost all the seas in the world."
],
[
"Su cuerpo no tiene huesos. Por eso, aunque sea grande, puede pasar por un agujero muy pequeño. Lo único duro que tiene es la boca, que se parece al pico de un loro.",
"它身上没有骨头，所以就算个头很大，也能钻过很小的洞。它唯一坚硬的地方是嘴，长得像鹦鹉的喙。",
"Its body has no bones. That's why, even if it's big, it can get through a very small hole. The only hard part it has is its mouth, which looks like a parrot's beak."
],
[
"Cuando está en peligro, cambia de color en menos de un segundo y se confunde con las rocas. Si eso no funciona, echa una nube de tinta negra y escapa.",
"遇到危险时，它不到一秒就能变色，和岩石混在一起。如果不管用，它就喷出一团黑色的墨汁逃走。",
"When it's in danger, it changes colour in less than a second and blends in with the rocks. If that doesn't work, it squirts a cloud of black ink and escapes."
],
[
"También es muy inteligente. En algunos acuarios, los pulpos han aprendido a abrir botes para sacar la comida. ¡Y alguno se ha escapado por la noche!",
"它还非常聪明。在一些水族馆里，章鱼学会了打开罐子拿食物。有的甚至在夜里逃跑过！",
"It's also very intelligent. In some aquariums, octopuses have learned to open jars to get the food out. And one or two have escaped at night!"
],
[
"Lo más curioso es que gran parte de sus neuronas está en los brazos. Es como si cada brazo pudiera pensar por su cuenta.",
"最奇妙的是，它的神经细胞有很大一部分在腕足里，就好像每条腕足都能自己思考。",
"The most curious thing is that a large part of its neurons are in its arms. It's as if each arm could think for itself."
]
]
},
{
"id": "lince",
"ic": "1F43E",
"es": "El regreso del lince",
"zh": "猞猁回来了",
"lv": "5 页",
"by": "本应用原创短文",
"q": [
"¿Qué animal en peligro protegerías tú? ¿Qué harías?",
"你会保护哪种濒危动物？你会怎么做？",
"Which endangered animal would you protect? What would you do?"
],
"seg": [
[
"El lince ibérico es un gato salvaje que solo vive en España y Portugal. Tiene las orejas acabadas en punta, una especie de barba y unos ojos amarillos preciosos.",
"伊比利亚猞猁是一种野猫，只生活在西班牙和葡萄牙。它耳朵尖尖的，好像长着胡子，还有一双漂亮的黄眼睛。",
"The Iberian lynx is a wild cat that only lives in Spain and Portugal. It has pointed ears, a kind of beard and beautiful yellow eyes."
],
[
"Hace unos veinte años estuvo a punto de desaparecer: quedaban menos de cien. Había dos problemas. El lince come sobre todo conejos, y los conejos se estaban muriendo por una enfermedad. Además, muchos linces morían atropellados.",
"大约二十年前，它差点灭绝：只剩不到一百只。当时有两个问题。猞猁主要吃兔子，而兔子因为生病大量死亡。另外，很多猞猁被汽车撞死。",
"About twenty years ago it nearly disappeared: there were fewer than a hundred left. There were two problems. The lynx mainly eats rabbits, and the rabbits were dying from a disease. What's more, many lynxes were killed by cars."
],
[
"Entonces, científicos, agricultores y vecinos decidieron trabajar juntos. Criaron linces en centros especiales, les enseñaron a cazar y los soltaron en el campo.",
"于是，科学家、农民和当地居民决定一起行动。他们在专门的中心养大猞猁，教它们捕猎，再把它们放回野外。",
"Then scientists, farmers and local people decided to work together. They raised lynxes in special centres, taught them to hunt and released them into the countryside."
],
[
"También construyeron pasos por debajo de las carreteras para que pudieran cruzar sin peligro.",
"他们还在公路下面修了通道，让猞猁安全通过。",
"They also built passages under the roads so that they could cross safely."
],
[
"Hoy hay más de dos mil linces. Todavía hay que protegerlos, pero su historia demuestra que, a veces, llegamos a tiempo.",
"今天有两千多只猞猁。它们仍然需要保护，但这个故事说明，有时候我们还来得及。",
"Today there are more than two thousand lynxes. They still need protecting, but their story shows that, sometimes, we get there in time."
]
]
},
{
"id": "abejas",
"ic": "1F41D",
"es": "El baile de las abejas",
"zh": "蜜蜂的舞蹈",
"lv": "5 页",
"by": "本应用原创短文",
"q": [
"Explica con gestos y palabras cómo llegar a tu lugar favorito.",
"用动作和语言说明怎么去你最喜欢的地方。",
"Explain with gestures and words how to get to your favourite place."
],
"seg": [
[
"Imagina que encuentras la mejor heladería de la ciudad y quieres decírselo a tus amigos, pero no puedes hablar ni usar el móvil. ¿Cómo lo harías? Las abejas tienen una solución: bailar.",
"想象一下，你发现了城里最好的冰淇淋店，想告诉朋友，但不能说话，也不能用手机。你怎么办？蜜蜂有个办法：跳舞。",
"Imagine you find the best ice cream shop in the city and want to tell your friends, but you can't talk or use your phone. How would you do it? Bees have a solution: dancing."
],
[
"Cuando una abeja descubre un campo de flores, vuelve a la colmena y empieza a moverse dibujando una especie de ocho. Las demás se acercan y la siguen con mucha atención.",
"一只蜜蜂发现花田后，会回到蜂巢，开始走一个“8”字。其他蜜蜂围过来，认真地跟着它。",
"When a bee discovers a field of flowers, it goes back to the hive and starts moving in a kind of figure of eight. The others come closer and follow it very carefully."
],
[
"La dirección del baile indica hacia dónde hay que volar, tomando el sol como guía. Y cuanto más dura el movimiento, más lejos están las flores.",
"舞蹈的方向说明该往哪儿飞，用太阳当向导。动作持续得越久，花就越远。",
"The direction of the dance shows which way to fly, using the sun as a guide. And the longer the movement lasts, the further away the flowers are."
],
[
"Este lenguaje lo descubrió un científico que pasó años observando colmenas. Al principio, mucha gente no lo creía, pero al final recibió el Premio Nobel.",
"发现这种语言的科学家花了很多年观察蜂巢。起初很多人不相信他，但他最后得了诺贝尔奖。",
"This language was discovered by a scientist who spent years observing hives. At first, many people didn't believe him, but in the end he received the Nobel Prize."
],
[
"Las abejas no solo hacen miel. Al ir de flor en flor, ayudan a que nazcan muchas de las frutas y verduras que comemos. Una sola abeja produce menos de una cucharadita de miel en toda su vida, así que ¡no la desperdicies!",
"蜜蜂不只是酿蜜。它们从一朵花飞到另一朵花，帮助长出很多我们吃的水果和蔬菜。一只蜜蜂一辈子酿的蜜还不到一小勺，所以别浪费哦！",
"Bees don't only make honey. By going from flower to flower, they help many of the fruits and vegetables we eat to grow. A single bee makes less than a teaspoon of honey in its whole life, so don't waste it!"
]
]
},
{
"id": "bostezo",
"ic": "1F971",
"es": "¿Por qué se pegan los bostezos?",
"zh": "打哈欠为什么会传染？",
"lv": "5 页",
"by": "本应用原创短文",
"q": [
"¿Qué otras cosas se contagian entre amigos? Pon ejemplos.",
"朋友之间还有什么会互相“传染”？举几个例子。",
"What other things are contagious between friends? Give examples."
],
"seg": [
[
"Vas en el autobús, el señor de enfrente bosteza y, sin darte cuenta, tú también abres la boca. ¿Te suena? Incluso es posible que estés bostezando ahora mismo, solo por leer esto.",
"你坐在公交车上，对面的先生打了个哈欠，你不知不觉也张开了嘴。熟悉吗？说不定你现在光是读到这里，就已经在打哈欠了。",
"You're on the bus, the man opposite yawns and, without realising it, you open your mouth too. Sound familiar? You may even be yawning right now, just from reading this."
],
[
"Antes se pensaba que bostezábamos porque nos faltaba oxígeno, pero los experimentos demostraron que no era verdad.",
"以前人们以为打哈欠是因为缺氧，但实验证明并不是这样。",
"People used to think we yawned because we lacked oxygen, but experiments showed that this wasn't true."
],
[
"Algunos científicos creen que sirve para enfriar el cerebro, igual que el ventilador de un ordenador. Otros piensan que nos ayuda a estar más despiertos. La verdad es que todavía no se sabe seguro.",
"有些科学家认为，打哈欠是为了给大脑降温，就像电脑的风扇一样。另一些人认为它能让我们更清醒。其实现在还没有确定的答案。",
"Some scientists believe it serves to cool the brain, just like a computer's fan. Others think it helps us to be more awake. The truth is that nobody knows for sure yet."
],
[
"Lo que sí se sabe es que se contagia, sobre todo entre personas que se quieren. Se nos pega antes el bostezo de un amigo que el de un desconocido.",
"可以确定的是，哈欠会传染，特别是在亲近的人之间。比起陌生人，朋友的哈欠更容易传给我们。",
"What we do know is that it's contagious, especially between people who are close. We catch a friend's yawn more easily than a stranger's."
],
[
"Y no solo nos pasa a nosotros: algunos perros bostezan cuando ven bostezar a su dueño. Haz la prueba… ¡si no te duermes antes!",
"而且不只是我们会这样：有些狗看到主人打哈欠，也会跟着打。你试试看……如果你没先睡着的话！",
"And it doesn't only happen to us: some dogs yawn when they see their owner yawn. Try it… if you don't fall asleep first!"
]
]
},
{
"id": "cielo",
"ic": "1F308",
"es": "¿Por qué el cielo es azul?",
"zh": "天空为什么是蓝色的？",
"lv": "5 页",
"by": "本应用原创短文",
"q": [
"¿Qué pregunta de ciencias te gustaría que alguien te explicara?",
"你希望有人给你解释哪个科学问题？",
"What science question would you like someone to explain to you?"
],
"seg": [
[
"Es una de las preguntas que más hacen los niños, y muchos adultos no saben contestarla. Vamos a intentarlo.",
"这是孩子们最常问的问题之一，很多大人都答不上来。我们来试一试。",
"It's one of the questions children ask most, and many adults don't know how to answer it. Let's give it a try."
],
[
"La luz del sol parece blanca, pero en realidad es una mezcla de todos los colores. Lo puedes comprobar cuando sale el arcoíris: las gotas de agua separan la luz y vemos los colores uno al lado del otro.",
"阳光看起来是白色的，其实是所有颜色的混合。彩虹出现时你就能看到：水滴把光分开，颜色一个挨着一个。",
"Sunlight looks white, but in fact it's a mixture of all the colours. You can check this when a rainbow comes out: the drops of water separate the light and we see the colours side by side."
],
[
"Cuando esa luz atraviesa el aire, choca con partículas pequeñísimas. La luz roja pasa casi sin desviarse. La azul, en cambio, rebota en todas direcciones.",
"这些光穿过空气时，会撞上非常小的微粒。红光几乎不拐弯就过去了，蓝光却向四面八方弹开。",
"When that light passes through the air, it hits extremely small particles. Red light goes through almost without changing direction. Blue light, on the other hand, bounces in all directions."
],
[
"Por eso, miremos donde miremos, nos llega luz azul.",
"所以不管往哪儿看，都有蓝光照到我们眼里。",
"That's why, wherever we look, blue light reaches us."
],
[
"¿Y por la tarde? El sol está más bajo y su luz tiene que cruzar mucho más aire. La azul se pierde por el camino y solo nos llegan los rojos y los naranjas. Así que un atardecer es, en realidad, la luz que ha hecho el viaje más largo.",
"那傍晚呢？太阳更低，光要穿过更多的空气。蓝光在路上散掉了，只剩下红色和橙色照到我们。所以晚霞其实是走了最长路程的光。",
"And in the evening? The sun is lower and its light has to cross much more air. The blue gets lost on the way and only the reds and oranges reach us. So a sunset is really the light that has made the longest journey."
]
]
},
{
"id": "luna",
"ic": "1F319",
"es": "Huellas en la Luna",
"zh": "月球上的脚印",
"lv": "5 页",
"by": "本应用原创短文",
"q": [
"¿Qué objeto dejarías tú en la Luna? ¿Por qué?",
"你会在月球上留下什么东西？为什么？",
"What object would you leave on the Moon? Why?"
],
"seg": [
[
"Si dejas una huella en la playa, el mar la borra en unos minutos. En la Luna, en cambio, las huellas de los astronautas siguen allí más de cincuenta años después.",
"如果你在沙滩上留下脚印，海水几分钟就把它冲掉了。可是在月球上，宇航员的脚印五十多年后还在那里。",
"If you leave a footprint on the beach, the sea wipes it away in a few minutes. On the Moon, however, the astronauts' footprints are still there more than fifty years later."
],
[
"La razón es sencilla: en la Luna no hay viento ni lluvia que las borre. Podrían durar millones de años.",
"原因很简单：月球上没有风，也没有雨来把它们抹掉。它们可能会保留几百万年。",
"The reason is simple: on the Moon there's no wind or rain to wipe them away. They could last for millions of years."
],
[
"Entre 1969 y 1972, doce personas caminaron por la Luna. Allí todo pesa seis veces menos que en la Tierra. Si aquí saltas medio metro, ¡imagina hasta dónde llegarías allí!",
"1969 年到 1972 年，有十二个人在月球上走过。那里的东西比地球上轻六倍。如果你在这里能跳半米高，想象一下在那里能跳多高！",
"Between 1969 and 1972, twelve people walked on the Moon. There, everything weighs six times less than on Earth. If you can jump half a metre here, imagine how high you'd get there!"
],
[
"Los astronautas trajeron casi cuatrocientos kilos de piedras para estudiarlas. También dejaron cosas: banderas, aparatos, botas… e incluso una foto de familia.",
"宇航员带回了将近四百公斤石头来研究。他们也留下了一些东西：旗子、仪器、靴子……甚至还有一张全家福。",
"The astronauts brought back almost four hundred kilos of rocks to study. They also left things behind: flags, instruments, boots… and even a family photo."
],
[
"Y un último dato: la Luna se aleja de nosotros unos cuatro centímetros cada año. No hay prisa, pero ¡despídete bien esta noche!",
"最后一个小知识：月球每年离我们远大约四厘米。不用着急，不过今晚好好跟它说声再见吧！",
"And one last fact: the Moon moves about four centimetres away from us every year. There's no hurry, but say goodbye properly tonight!"
]
]
},
{
"id": "cacao",
"ic": "1F36B",
"es": "El viaje del chocolate",
"zh": "巧克力的旅行",
"lv": "5 页",
"by": "本应用原创短文",
"q": [
"Imagina que inventas un chocolate nuevo. ¿A qué sabe y cómo se llama?",
"想象你发明了一种新巧克力。它是什么味道？叫什么名字？",
"Imagine you invent a new chocolate. What does it taste like and what is it called?"
],
"seg": [
[
"Hoy el chocolate es dulce y se come en cualquier parte, pero durante siglos fue una bebida amarga, con agua y a veces con picante.",
"今天的巧克力是甜的，到处都能吃到。可是几百年里，它一直是一种苦味的饮料，用水冲，有时还加辣椒。",
"Today chocolate is sweet and is eaten everywhere, but for centuries it was a bitter drink, made with water and sometimes with chilli."
],
[
"Los pueblos de México y Centroamérica cultivaban el cacao hace miles de años. Para los aztecas era tan valioso que usaban las semillas como dinero.",
"墨西哥和中美洲的人们几千年前就种可可。对阿兹特克人来说，它非常珍贵，可可豆甚至当钱用。",
"The peoples of Mexico and Central America were growing cacao thousands of years ago. For the Aztecs it was so valuable that they used the seeds as money."
],
[
"En el siglo dieciséis, los españoles lo llevaron a Europa. Allí le añadieron azúcar, y se puso de moda entre los ricos. Durante un tiempo, España intentó guardar el secreto.",
"十六世纪，西班牙人把它带到欧洲，在里面加了糖，很快在有钱人中流行起来。有一段时间，西班牙还想保守这个秘密。",
"In the sixteenth century, the Spanish took it to Europe. There they added sugar to it, and it became fashionable among the rich. For a while, Spain tried to keep the secret."
],
[
"La tableta que conocemos hoy es mucho más moderna: se inventó en el siglo diecinueve, en Inglaterra.",
"我们今天熟悉的巧克力板要现代得多：它是十九世纪在英国发明的。",
"The chocolate bar we know today is much more modern: it was invented in the nineteenth century, in England."
],
[
"En Madrid todavía se toma el chocolate a la antigua: caliente, muy espeso y con churros. Eso sí, por suerte, ¡con azúcar!",
"在马德里，人们现在还按老办法喝巧克力：热的，很浓，配油条。不过幸好，加了糖！",
"In Madrid people still drink chocolate the old-fashioned way: hot, very thick and with churros. But luckily, with sugar!"
]
]
},
{
"id": "arabe",
"ic": "1F4DC",
"es": "Palabras viajeras",
"zh": "会旅行的单词",
"lv": "5 页",
"by": "本应用原创短文",
"q": [
"¿Qué palabra de otro idioma te gusta mucho? Explica por qué.",
"你特别喜欢哪个外语单词？说说为什么。",
"Which word from another language do you really like? Explain why."
],
"seg": [
[
"Cada vez que pides azúcar, te comes una naranja o apoyas la cabeza en la almohada, estás usando palabras que vienen del árabe.",
"每次你要糖、吃橙子，或者把头靠在枕头上，你用的都是来自阿拉伯语的单词。",
"Every time you ask for sugar, eat an orange or rest your head on the pillow, you're using words that come from Arabic."
],
[
"¿Cómo llegaron al español? En el año 711, los musulmanes entraron en la península ibérica, y se quedaron casi ochocientos años. Durante ese tiempo convivieron personas que hablaban lenguas distintas, y las palabras pasaban de unas a otras.",
"它们是怎么进入西班牙语的？公元 711 年，穆斯林来到伊比利亚半岛，待了将近八百年。那时，说不同语言的人生活在一起，单词就从一种语言传到另一种。",
"How did they get into Spanish? In the year 711, Muslims entered the Iberian Peninsula, and they stayed for almost eight hundred years. During that time people who spoke different languages lived side by side, and words passed from one to another."
],
[
"Hay un truco para reconocerlas: muchas empiezan por «al», que en árabe significa «el» o «la». Por ejemplo: alfombra, algodón, alcalde o almohada.",
"有个小窍门可以认出它们：很多词以 al 开头，在阿拉伯语里就是“这个”的意思。比如 alfombra（地毯）、algodón（棉花）、alcalde（市长）和 almohada（枕头）。",
"There's a trick for recognising them: many begin with “al”, which in Arabic means “the”. For example: alfombra (carpet), algodón (cotton), alcalde (mayor) or almohada (pillow)."
],
[
"Mi favorita es «ojalá». Viene de una expresión que significaba «si Dios quiere». Hoy la usamos para hablar de lo que deseamos: ¡ojalá no haya examen!",
"我最喜欢的是 ojalá（但愿）。它来自一句意思是“如果真主愿意”的话。今天我们用它来说自己的愿望：但愿不考试！",
"My favourite is “ojalá”. It comes from an expression that meant “if God wills”. Today we use it to talk about what we wish for: I hope there's no exam!"
],
[
"Los idiomas son así: viajan, se mezclan y cambian. Seguro que tú también mezclas palabras de vez en cuando.",
"语言就是这样：会旅行，会混合，会变化。你肯定有时候也会把单词混着用。",
"Languages are like that: they travel, they mix and they change. I'm sure you mix words sometimes too."
]
]
},
{
"id": "ajedrez",
"ic": "265F",
"es": "La reina que aprendió a correr",
"zh": "学会奔跑的王后",
"lv": "5 页",
"by": "本应用原创短文",
"q": [
"Si pudieras añadir una pieza nueva al ajedrez, ¿cómo se movería?",
"如果能给国际象棋加一个新棋子，它怎么走？",
"If you could add a new piece to chess, how would it move?"
],
"seg": [
[
"El ajedrez nació en la India hace unos mil quinientos años. De allí pasó a Persia, y los árabes lo trajeron a España.",
"国际象棋大约一千五百年前诞生在印度，后来传到波斯，又由阿拉伯人带到了西班牙。",
"Chess was born in India about one thousand five hundred years ago. From there it passed to Persia, and the Arabs brought it to Spain."
],
[
"Cuando ganas, dices «jaque mate». Viene de una expresión persa que quiere decir, más o menos, «el rey no puede escapar».",
"赢的时候你会说“将死”（jaque mate）。它来自波斯语，大意是“国王逃不掉了”。",
"When you win, you say “checkmate”. It comes from a Persian expression that means, more or less, “the king cannot escape”."
],
[
"Al principio, la reina no existía. En su lugar había un consejero que solo podía moverse una casilla. ¡Las partidas duraban muchísimo!",
"一开始并没有王后。那个位置是一位顾问，每次只能走一格。一盘棋要下很久很久！",
"At first, the queen didn't exist. In her place there was an adviser who could only move one square. Games lasted for ages!"
],
[
"Todo cambió a finales del siglo quince. En Valencia, unos jugadores escribieron un poema con reglas nuevas, y la reina se convirtió en la pieza más poderosa del tablero.",
"十五世纪末，一切都变了。在瓦伦西亚，几位棋手写了一首介绍新规则的诗，王后从此成了棋盘上最厉害的棋子。",
"Everything changed at the end of the fifteenth century. In Valencia, some players wrote a poem with new rules, and the queen became the most powerful piece on the board."
],
[
"Mucha gente cree que esa reina tan fuerte estaba inspirada en Isabel la Católica, que mandaba en aquella época. No se sabe seguro, pero es una buena historia.",
"很多人认为，这个强大的王后是受当时执政的伊莎贝拉女王启发的。这并不确定，不过是个好故事。",
"Many people believe that this strong queen was inspired by Queen Isabella, who ruled at that time. It isn't certain, but it's a good story."
]
]
},
{
"id": "volante",
"ic": "1F3F8",
"es": "El deporte más rápido",
"zh": "最快的运动",
"lv": "5 页",
"by": "本应用原创短文",
"q": [
"Explica las reglas de tu deporte favorito a alguien que no lo conoce.",
"给一个不了解的人讲讲你最喜欢的运动的规则。",
"Explain the rules of your favourite sport to someone who doesn't know it."
],
"seg": [
[
"¿Cuál es el deporte de raqueta más rápido del mundo? No es el tenis: es el bádminton. En un buen remate, el volante puede superar los cuatrocientos kilómetros por hora.",
"世界上最快的球拍运动是什么？不是网球，是羽毛球。一记好的扣杀，球速能超过每小时四百公里。",
"What's the fastest racket sport in the world? It isn't tennis: it's badminton. In a good smash, the shuttlecock can go over four hundred kilometres an hour."
],
[
"Eso sí, pierde velocidad enseguida, porque las plumas lo frenan. Los volantes de competición llevan dieciséis plumas, casi siempre de ganso.",
"不过它很快就会慢下来，因为羽毛会产生阻力。比赛用球有十六根羽毛，几乎都是鹅毛。",
"However, it slows down right away, because the feathers brake it. Competition shuttlecocks have sixteen feathers, almost always goose feathers."
],
[
"El juego moderno nació en la India, donde lo practicaban los soldados británicos. Al volver a su país, lo presentaron en una casa de campo llamada Badminton House, y de ahí viene el nombre.",
"现代羽毛球起源于印度，英国士兵在那里玩。他们回国后，在一座叫 Badminton House 的庄园里介绍了这种运动，名字就是这么来的。",
"The modern game was born in India, where British soldiers played it. When they returned to their country, they introduced it at a country house called Badminton House, and that's where the name comes from."
],
[
"Es deporte olímpico desde los Juegos de Barcelona de 1992. Durante años, casi todas las medallas fueron para países de Asia. Por eso fue una gran sorpresa que en 2016 ganara el oro una española, Carolina Marín.",
"从 1992 年巴塞罗那奥运会起，它成为正式奥运项目。多年来，奖牌几乎都归亚洲国家。所以 2016 年西班牙选手卡罗琳娜·马林夺得金牌时，大家都很惊讶。",
"It has been an Olympic sport since the 1992 Barcelona Games. For years, almost all the medals went to Asian countries. That's why it was a big surprise when a Spanish player, Carolina Marín, won gold in 2016."
],
[
"Lo mejor es que para empezar no hace falta mucho: dos raquetas, un volante y un amigo con ganas de correr.",
"最棒的是，开始玩并不需要很多东西：两只球拍、一个球，还有一个愿意跑的朋友。",
"The best thing is that you don't need much to start: two rackets, a shuttlecock and a friend who feels like running."
]
]
},
{
"id": "camino",
"ic": "1F97E",
"es": "Siguiendo las flechas amarillas",
"zh": "跟着黄色箭头走",
"lv": "5 页",
"by": "本应用原创短文",
"q": [
"¿Harías un viaje de un mes andando? ¿Con quién irías?",
"你愿意走一个月的路吗？和谁一起去？",
"Would you go on a month-long journey on foot? Who would you go with?"
],
"seg": [
[
"Si viajas por el norte de España, verás flechas amarillas pintadas en árboles, piedras y paredes. Todas señalan el mismo lugar: Santiago de Compostela.",
"如果你在西班牙北部旅行，会看到树上、石头上和墙上画着黄色箭头。它们都指向同一个地方：圣地亚哥-德孔波斯特拉。",
"If you travel through northern Spain, you'll see yellow arrows painted on trees, stones and walls. They all point to the same place: Santiago de Compostela."
],
[
"Desde hace más de mil años, miles de personas caminan hasta esa ciudad. Antes lo hacían por motivos religiosos. Ahora hay quien va por deporte, por la naturaleza o para pensar con calma.",
"一千多年来，成千上万的人徒步走到那座城市。以前大多是因为宗教。现在有人是为了运动、为了大自然，或者为了静静地想一想。",
"For more than a thousand years, thousands of people have walked to that city. In the past they did it for religious reasons. Now some people go for the exercise, for nature or to think in peace."
],
[
"La ruta más famosa tiene casi ochocientos kilómetros. Se tarda más o menos un mes en hacerla entera, aunque mucha gente solo camina la última semana.",
"最有名的路线将近八百公里，走完全程大约要一个月，不过很多人只走最后一个星期。",
"The most famous route is almost eight hundred kilometres long. It takes about a month to do the whole thing, although many people only walk the last week."
],
[
"Los peregrinos llevan una concha en la mochila y duermen en albergues sencillos. Cada día conocen a gente de todo el mundo, y es costumbre saludarse diciendo «¡Buen camino!».",
"朝圣者的背包上挂着一个贝壳，住在简单的旅舍里。他们每天都会认识来自世界各地的人，见面时习惯说一声“一路顺利！”",
"Pilgrims carry a shell on their backpack and sleep in simple hostels. Every day they meet people from all over the world, and it's the custom to greet each other by saying “¡Buen camino!”"
],
[
"Muchos dicen que lo más difícil no son las piernas, sino la cabeza: los días de lluvia dan ganas de abandonar. Pero al llegar a la plaza, casi todos lloran o se abrazan.",
"很多人说，最难的不是腿，而是心：下雨天真想放弃。可是走到广场的那一刻，几乎每个人都会流泪或拥抱。",
"Many say that the hardest part isn't the legs but the mind: rainy days make you want to give up. But on reaching the square, almost everyone cries or hugs."
]
]
},
{
"id": "gaudi",
"ic": "26EA",
"es": "El arquitecto que copiaba a los árboles",
"zh": "向大树学习的建筑师",
"lv": "5 页",
"by": "本应用原创短文",
"q": [
"Diseña un edificio inspirado en un animal o una planta. ¿Cómo es?",
"设计一座灵感来自动物或植物的建筑。它是什么样的？",
"Design a building inspired by an animal or a plant. What is it like?"
],
"seg": [
[
"Antoni Gaudí era un niño que pasaba mucho tiempo enfermo y no podía correr con los demás. Así que se sentaba en el campo y observaba: las hojas, los caracoles, las ramas.",
"安东尼·高迪小时候常常生病，不能和别的孩子一起跑。于是他坐在田野里观察：树叶、蜗牛、树枝。",
"Antoni Gaudí was a child who was often ill and couldn't run with the others. So he used to sit in the countryside and observe: the leaves, the snails, the branches."
],
[
"De mayor fue arquitecto, y decía que su maestro era un árbol. En sus edificios casi no hay líneas rectas, porque en la naturaleza tampoco las hay.",
"长大后他成了建筑师，他说自己的老师是一棵树。他的建筑里几乎没有直线，因为大自然里也没有。",
"As an adult he was an architect, and he used to say that his teacher was a tree. In his buildings there are hardly any straight lines, because there aren't any in nature either."
],
[
"También reciclaba. Para decorar bancos y techos usaba trozos de platos y azulejos rotos. En el Parque Güell, en Barcelona, hay un dragón de colores hecho así.",
"他还会废物利用，用打碎的盘子和瓷砖来装饰长椅和屋顶。巴塞罗那的桂尔公园里，有一条彩色的龙就是这样做的。",
"He also recycled. To decorate benches and ceilings he used pieces of broken plates and tiles. In Park Güell, in Barcelona, there's a colourful dragon made like this."
],
[
"Su obra más famosa es la Sagrada Familia. Las columnas parecen árboles gigantes y, cuando entra el sol, da la sensación de estar en un bosque.",
"他最有名的作品是圣家堂。柱子像巨大的树，阳光照进来时，感觉就像在森林里。",
"His most famous work is the Sagrada Familia. The columns look like giant trees and, when the sun comes in, it feels like being in a forest."
],
[
"Las obras empezaron en 1882, y Gaudí sabía que no la vería terminada. Cuando le preguntaban por qué tardaba tanto, contestaba con humor que su cliente no tenía prisa. Se refería a Dios.",
"工程从 1882 年开始，高迪知道自己看不到它完工。别人问他为什么这么慢，他幽默地回答说，他的客户不着急。他指的是上帝。",
"The work began in 1882, and Gaudí knew he wouldn't see it finished. When people asked him why it was taking so long, he answered with humour that his client was in no hurry. He was referring to God."
]
]
},
{
"id": "horario",
"ic": "1F558",
"es": "¿Por qué cenan tan tarde los españoles?",
"zh": "西班牙人为什么这么晚吃晚饭？",
"lv": "5 页",
"by": "本应用原创短文",
"q": [
"Compara el horario de tu familia con el de una familia española.",
"比较一下你们家和西班牙家庭的作息时间。",
"Compare your family's daily schedule with that of a Spanish family."
],
"seg": [
[
"A las siete de la tarde, en muchos países ya están cenando. En España, a esa hora, algunos niños acaban de merendar y todavía están en el parque.",
"晚上七点，很多国家的人已经在吃晚饭了。而在西班牙，这个时候有些孩子刚吃完下午点心，还在公园里玩。",
"At seven in the evening, in many countries people are already having dinner. In Spain, at that time, some children have just had their afternoon snack and are still in the park."
],
[
"Normalmente se come entre las dos y las tres, y se cena entre las nueve y las diez. A los turistas les sorprende encontrar los restaurantes cerrados a las seis.",
"通常午饭在两点到三点之间，晚饭在九点到十点之间。游客发现餐厅六点还关着门，都很惊讶。",
"People usually have lunch between two and three, and dinner between nine and ten. Tourists are surprised to find restaurants closed at six."
],
[
"Una de las razones es el reloj. En 1940, España adelantó una hora para tener la misma que Alemania, y nunca volvió a cambiarla. Según el sol, los españoles no cenan tan tarde: es el reloj el que va adelantado.",
"原因之一是时钟。1940 年，西班牙把时间拨快一小时，和德国一样，后来再也没有改回来。按太阳来算，西班牙人吃晚饭并不晚，是钟走快了。",
"One of the reasons is the clock. In 1940, Spain moved an hour ahead to have the same time as Germany, and never changed it back. Going by the sun, the Spanish don't have dinner so late: it's the clock that's running fast."
],
[
"¿Y la siesta? Es verdad que existe, sobre todo en verano y los fines de semana, pero la mayoría de la gente no la duerme cada día. ¡Ya les gustaría!",
"那午睡呢？确实有，特别是在夏天和周末，不过大多数人并不是每天都睡。他们倒是想呢！",
"And the siesta? It's true that it exists, especially in summer and at weekends, but most people don't have one every day. They wish!"
],
[
"Lo que no cambia es la costumbre de quedarse hablando en la mesa después de comer. Tiene hasta nombre propio: la sobremesa. A veces dura más que la comida.",
"不变的是饭后留在桌边聊天的习惯。它还有个专门的名字：sobremesa。有时候聊得比吃饭的时间还长。",
"What doesn't change is the custom of staying at the table to talk after eating. It even has its own name: la sobremesa. Sometimes it lasts longer than the meal."
]
]
},
{
"id": "carta",
"ic": "1F48C",
"es": "Una carta desde Madrid",
"zh": "来自马德里的信",
"lv": "5 页",
"by": "本应用原创短文，人物为虚构",
"q": [
"Contesta a Lucía. Cuéntale cómo es tu vida ahora.",
"给 Lucía 回信。告诉她你现在的生活。",
"Reply to Lucía. Tell her what your life is like now."
],
"seg": [
[
"¡Hola! ¿Qué tal todo por allí? Me puse muy contenta cuando vi tu carta en el buzón. ¡Ya nadie escribe cartas de papel! La he leído tres veces.",
"你好！你那边一切都好吗？在信箱里看到你的信，我特别开心。现在没人写纸质信啦！我读了三遍。",
"Hi! How's everything over there? I was so happy when I saw your letter in the letterbox. Nobody writes paper letters any more! I've read it three times."
],
[
"Por aquí han cambiado muchas cosas desde que te fuiste. Han arreglado el patio del cole y ahora hay una pista de baloncesto nueva. La tienda de chuches de la esquina ha cerrado, qué pena. ¿Te acuerdas de cuando nos gastábamos allí toda la paga?",
"你走以后，这里变了很多。学校的操场修好了，现在有个新篮球场。街角的糖果店关门了，真可惜。你还记得我们把零花钱全花在那里吗？",
"A lot of things have changed here since you left. They've done up the school playground and now there's a new basketball court. The sweet shop on the corner has closed, what a shame. Do you remember when we used to spend all our pocket money there?"
],
[
"Pablo sigue igual de bromista. La semana pasada le puso sal al bizcocho en lugar de azúcar. Nadie se atrevía a decir nada, hasta que el profesor lo probó. ¡Tenías que haber visto su cara!",
"Pablo 还是那么爱开玩笑。上个星期他在蛋糕里放了盐，没放糖。谁都不敢说话，直到老师尝了一口。你真该看看他的表情！",
"Pablo is still just as much of a joker. Last week he put salt in the cake instead of sugar. Nobody dared to say anything, until the teacher tried it. You should have seen his face!"
],
[
"Mi madre dice que, si vienes en verano, puedes quedarte en casa. Podríamos ir a la piscina por las mañanas y al Retiro por las tardes. No hace falta que hables perfecto, ¿eh? Nos entenderemos como siempre.",
"我妈妈说，如果你夏天来，可以住在我们家。我们可以上午去游泳，下午去 Retiro 公园。你不用说得很完美，知道吗？我们会像以前一样互相听得懂的。",
"My mum says that if you come in the summer, you can stay at our house. We could go to the pool in the mornings and to the Retiro in the afternoons. You don't need to speak perfectly, OK? We'll understand each other like always."
],
[
"Escríbeme pronto y cuéntame cómo es tu colegio. Te mando un abrazo enorme. Tu amiga, Lucía. P. D.: Todavía guardo la pulsera que me regalaste.",
"快点给我写信，告诉我你的学校是什么样的。给你一个大大的拥抱。你的朋友 Lucía。又及：你送我的手链我还留着。",
"Write to me soon and tell me what your school is like. I'm sending you a huge hug. Your friend, Lucía. P.S.: I still have the bracelet you gave me."
]
]
},
{
"id": "sinmovil",
"ic": "1F4F5",
"es": "Un día sin pantallas",
"zh": "没有屏幕的一天",
"lv": "5 页",
"by": "本应用原创短文",
"q": [
"¿Qué harías tú en un día entero sin pantallas?",
"如果一整天没有屏幕，你会做什么？",
"What would you do on a whole day without screens?"
],
"seg": [
[
"Todo empezó con una apuesta. «No eres capaz de pasar un día entero sin pantallas», me dijo mi hermana. «Claro que sí», contesté. A los cinco minutos ya me había arrepentido.",
"一切都是从一个赌开始的。“你不可能一整天不看屏幕。”姐姐对我说。“当然可能。”我回答。五分钟后我就后悔了。",
"It all started with a bet. “You can't go a whole day without screens,” my sister told me. “Of course I can,” I answered. Five minutes later I already regretted it."
],
[
"Por la mañana fue horrible. Cada dos por tres metía la mano en el bolsillo buscando el móvil. En el autobús no sabía qué hacer, así que miré por la ventanilla. Descubrí que en mi calle hay una casa con un gallo de metal en el tejado. ¡Llevo años viviendo allí y nunca lo había visto!",
"早上太难熬了。我动不动就把手伸进口袋找手机。在公交车上不知道做什么，只好看窗外。我发现我们街上有座房子，屋顶上有只金属公鸡。我在那儿住了好多年，从来没看到过！",
"The morning was horrible. Every five minutes I put my hand in my pocket looking for my phone. On the bus I didn't know what to do, so I looked out of the window. I discovered that on my street there's a house with a metal cockerel on the roof. I've been living there for years and I'd never seen it!"
],
[
"Después de comer me aburrí muchísimo. Tanto, que acabé jugando a las cartas con mi abuelo. Resulta que hace trampas, y que cuenta unas historias divertidísimas de cuando era joven.",
"午饭后我无聊透了，无聊到最后和爷爷打起了牌。原来他会耍赖，还会讲年轻时特别好笑的故事。",
"After lunch I got extremely bored. So bored that I ended up playing cards with my grandfather. It turns out that he cheats, and that he tells really funny stories about when he was young."
],
[
"Por la noche, mi hermana me devolvió el móvil. Tenía ochenta y tres mensajes. Los leí todos en cuatro minutos. ¿Sabes cuántos eran importantes? Uno.",
"晚上，姐姐把手机还给我。有八十三条消息，我四分钟就全看完了。你知道有几条是重要的吗？一条。",
"In the evening, my sister gave me back my phone. I had eighty-three messages. I read them all in four minutes. Do you know how many were important? One."
],
[
"No voy a decir que ahora odio las pantallas, porque sería mentira. Pero he apuntado una idea en mi agenda: los domingos, cartas con el abuelo.",
"我不会说现在讨厌屏幕了，那是骗人的。不过我在记事本上写下了一个主意：每个星期天，和爷爷打牌。",
"I'm not going to say that I hate screens now, because that would be a lie. But I've written down an idea in my diary: on Sundays, cards with Grandpa."
]
]
},
{
"id": "ladron",
"ic": "1F575",
"es": "El ladrón de bocadillos",
"zh": "三明治小偷",
"lv": "5 页",
"by": "本应用原创短文，人物为虚构",
"q": [
"Inventa otro caso para estos detectives. ¿Qué desaparece y quién es el culpable?",
"给这几位小侦探编一个新案子。什么东西不见了？谁干的？",
"Invent another case for these detectives. What disappears and who's to blame?"
],
"seg": [
[
"El lunes desapareció el bocadillo de Marta. El martes, el de Pablo. El miércoles, el mío, que era de tortilla. Aquello ya era grave: en la clase de sexto había un ladrón.",
"星期一，Marta 的三明治不见了。星期二，Pablo 的。星期三，轮到我的，还是土豆蛋饼馅的。这下可严重了：六年级教室里有小偷。",
"On Monday Marta's sandwich disappeared. On Tuesday, Pablo's. On Wednesday, mine, which was a tortilla one. This was serious now: there was a thief in the Year 6 classroom."
],
[
"Decidimos investigar. Marta hizo una lista de sospechosos, Pablo buscó huellas y yo dibujé un plano de la clase. Había tres pistas: migas en el suelo, la ventana entreabierta y un ruido raro durante la clase de música.",
"我们决定调查。Marta 列了嫌疑人名单，Pablo 找脚印，我画了教室的平面图。一共有三条线索：地上的面包屑、半开的窗户，还有音乐课时的奇怪声音。",
"We decided to investigate. Marta made a list of suspects, Pablo looked for footprints and I drew a plan of the classroom. There were three clues: crumbs on the floor, the half-open window and a strange noise during music class."
],
[
"El jueves pusimos una trampa. Dejamos un bocadillo de jamón encima de la mesa y nos escondimos en el armario. Pasaron diez minutos. A Pablo le entró la risa. «¡Chis!», dijo Marta.",
"星期四，我们设了个陷阱。我们把火腿三明治放在桌上，躲进柜子里。十分钟过去了，Pablo 忍不住要笑。“嘘！”Marta 说。",
"On Thursday we set a trap. We left a ham sandwich on the table and hid in the cupboard. Ten minutes went by. Pablo got the giggles. “Shh!” said Marta."
],
[
"De repente, la ventana se movió. Apareció una pata. Luego otra. Y después, un gato gordísimo de color naranja, que cruzó la clase tan tranquilo, cogió el bocadillo y se marchó por donde había venido.",
"突然，窗户动了。出现了一只爪子，又一只。接着，一只胖乎乎的橘猫不慌不忙地穿过教室，叼起三明治，原路走了。",
"Suddenly, the window moved. A paw appeared. Then another. And then a very fat orange cat, which crossed the classroom as calm as anything, took the sandwich and left the way it had come."
],
[
"Lo seguimos hasta el jardín. Detrás de un arbusto había cuatro gatitos muertos de hambre. Nos miramos sin decir nada. Desde aquel día, en la clase de sexto siempre sobra, qué casualidad, un bocadillo.",
"我们跟着它来到花园。灌木丛后面有四只饿坏了的小猫。我们互相看了看，什么也没说。从那天起，六年级教室里总是“碰巧”多出一个三明治。",
"We followed it to the garden. Behind a bush there were four starving kittens. We looked at each other without saying a word. Since that day, in the Year 6 classroom there's always, what a coincidence, one sandwich too many."
]
]
},
{
"id": "0158zaa",
"b": "0158",
"es": "La gallina y el águila",
"zh": "母鸡和老鹰",
"by": "文 Ann Nduku · 图 Wiehan de Jager · 译 Karina Vásquez / Vicky Liu",
"cl": "A1",
"seg": [
[
"La gallina y el águila son amigas. No vuelan.",
"母鸡和老鹰是朋友。她们不会飞。",
"The hen and the eagle are friends. They don't fly."
],
[
"La gallina tiene muchas plumas. Tiene una idea: ¡hacer alas!",
"母鸡有很多羽毛。她有个主意：做翅膀！",
"The hen has lots of feathers. She has an idea: make wings!"
],
[
"El águila tiene una aguja. Ahora tiene alas y vuela muy alto.",
"老鹰有一根针。现在她有翅膀了，飞得很高。",
"The eagle has a needle. Now she has wings and flies very high."
],
[
"La gallina busca la aguja. No está en casa. No está en el patio.",
"母鸡找针。不在家里，也不在院子里。",
"The hen looks for the needle. It isn't at home. It isn't in the yard."
],
[
"El águila está enfadada. La gallina todavía busca la aguja en la tierra.",
"老鹰很生气。母鸡到现在还在地上找针。",
"The eagle is angry. The hen is still looking for the needle in the ground."
]
],
"q": [
"¿Qué animales vuelan?",
"哪些动物会飞？",
"Which animals fly?"
],
"pg": [
0,
2,
3,
6,
8
],
"lv": "5 页"
},
{
"id": "0294zaa",
"b": "0294",
"es": "Los plátanos de mi abuela",
"zh": "奶奶的香蕉",
"by": "文 Ursula Nafula · 图 Catherine Groenewald · 译 Karina Vásquez / Vicky Liu",
"cl": "A1",
"seg": [
[
"Mi abuela tiene muchos plátanos. Son muy dulces.",
"我奶奶有很多香蕉，很甜。",
"My grandmother has lots of bananas. They're very sweet."
],
[
"La abuela tiene una cesta mágica. ¿Dónde está?",
"奶奶有一个神奇的篮子。它在哪儿？",
"Grandma has a magic basket. Where is it?"
],
[
"¡Está en su habitación! Yo veo los plátanos.",
"在她的房间里！我看到了香蕉。",
"It's in her room! I see the bananas."
],
[
"Tengo hambre. Como un plátano. ¡Qué rico! La abuela no lo sabe.",
"我饿了，吃了一根香蕉。真好吃！奶奶不知道。",
"I'm hungry. I eat a banana. Yummy! Grandma doesn't know."
],
[
"Pero la abuela lo sabe todo. Yo digo: «Lo siento, abuela».",
"可是奶奶什么都知道。我说：“对不起，奶奶。”",
"But Grandma knows everything. I say: “I'm sorry, Grandma.”"
]
],
"q": [
"¿Qué fruta te gusta más?",
"你最喜欢什么水果？",
"Which fruit do you like most?"
],
"pg": [
0,
1,
4,
6,
9
],
"lv": "5 页"
},
{
"id": "0004zaa",
"b": "0004",
"es": "La cabra, el perro y la vaca",
"zh": "山羊、小狗和奶牛",
"by": "文 Fabian Wakholi · 图 Marleen Visser, Ingrid Schechter · 译 Karina Vásquez",
"cl": "A1",
"seg": [
[
"La cabra, el perro y la vaca van en taxi.",
"山羊、小狗和奶牛坐出租车。",
"The goat, the dog and the cow go by taxi."
],
[
"La vaca paga. El perro paga mucho.",
"奶牛付钱。小狗付了很多。",
"The cow pays. The dog pays a lot."
],
[
"La cabra no paga. ¡Corre, corre!",
"山羊不付钱。跑啊跑！",
"The goat doesn't pay. Run, run!"
],
[
"El perro busca el taxi. Quiere su dinero.",
"小狗找那辆出租车。他想要回他的钱。",
"The dog looks for the taxi. He wants his money."
],
[
"La vaca está tranquila. Ella sí paga.",
"奶牛很平静。她付钱了。",
"The cow is calm. She does pay."
]
],
"q": [
"¿Cuál te gusta más: la cabra, el perro o la vaca?",
"你最喜欢哪一个：山羊、小狗还是奶牛？",
"Which do you like most: the goat, the dog or the cow?"
],
"pg": [
0,
1,
3,
5,
7
],
"lv": "5 页"
},
{
"id": "0095zaa",
"b": "0095",
"es": "¡Zama es genial!",
"zh": "赞玛很棒！",
"by": "文 Michael Oguttu · 图 Vusi Malindi · 译 Karina Vásquez",
"cl": "A1",
"seg": [
[
"Me llamo Zama. Mi hermano duerme mucho. Yo no.",
"我叫赞玛。我弟弟很能睡，我不。",
"My name is Zama. My brother sleeps a lot. I don't."
],
[
"Abro la puerta. ¡Buenos días, sol!",
"我打开门。太阳，早上好！",
"I open the door. Good morning, sun!"
],
[
"Me lavo los dientes.",
"我刷牙。",
"I brush my teeth."
],
[
"Me pongo la ropa. No necesito ayuda.",
"我穿衣服，不需要帮忙。",
"I put on my clothes. I don't need help."
],
[
"Voy al colegio con mi hermano.",
"我和弟弟去上学。",
"I go to school with my brother."
],
[
"En el colegio juego mucho. ¡Soy genial!",
"在学校我玩得很开心。我很棒！",
"At school I play a lot. I'm great!"
]
],
"q": [
"¿Qué haces por la mañana?",
"你早上做什么？",
"What do you do in the morning?"
],
"pg": [
0,
1,
3,
5,
7,
9
],
"lv": "6 页"
},
{
"id": "0296zaa",
"b": "0296",
"es": "Tom, el vendedor de plátanos",
"zh": "卖香蕉的汤姆",
"by": "文 Humphreys Odunga · 图 Zablon Alex Nguku · 译 Karina Vásquez",
"cl": "A1",
"seg": [
[
"Tom tiene muchos plátanos.",
"汤姆有很多香蕉。",
"Tom has lots of bananas."
],
[
"Va al mercado.",
"他去市场。",
"He goes to the market."
],
[
"«¡Plátanos! ¡Plátanos dulces!», dice Tom.",
"“香蕉！甜甜的香蕉！”汤姆说。",
"“Bananas! Sweet bananas!” says Tom."
],
[
"Una mujer compra plátanos. ¡Están muy ricos!",
"一位妇女买香蕉。真好吃！",
"A woman buys bananas. They're delicious!"
],
[
"Ahora Tom tiene dinero. Compra pan y azúcar.",
"现在汤姆有钱了。他买面包和糖。",
"Now Tom has money. He buys bread and sugar."
]
],
"q": [
"¿Qué compras tú en el mercado?",
"你在市场买什么？",
"What do you buy at the market?"
],
"pg": [
0,
1,
3,
6,
8
],
"lv": "5 页"
},
{
"id": "0006zaa",
"b": "0006",
"es": "Anansi y la sabiduría",
"zh": "阿南西和智慧",
"by": "加纳民间故事 · 图 Wiehan de Jager · 译 Felipe Bañados Schwerter",
"cl": "A1",
"seg": [
[
"La gente no sabe nada. El dios del cielo lo sabe todo.",
"人们什么都不知道。天神什么都知道。",
"The people don't know anything. The sky god knows everything."
],
[
"Anansi es una araña. Tiene la vasija de la sabiduría.",
"阿南西是一只蜘蛛。他有智慧的罐子。",
"Anansi is a spider. He has the pot of wisdom."
],
[
"Anansi sube a un árbol con la vasija. Es muy difícil.",
"阿南西带着罐子爬树。很难。",
"Anansi climbs a tree with the pot. It's very hard."
],
[
"Su hijo dice: «Papá, ponla en la espalda». ¡Buena idea!",
"他儿子说：“爸爸，放在背上。”好主意！",
"His son says: “Dad, put it on your back.” Good idea!"
],
[
"La vasija cae y se rompe. Ahora todos sabemos algo.",
"罐子掉下来，碎了。现在每个人都懂一点东西。",
"The pot falls and breaks. Now we all know something."
]
],
"q": [
"¿Qué sabes hacer tú?",
"你会做什么？",
"What can you do?"
],
"pg": [
0,
1,
2,
3,
5
],
"lv": "5 页"
},
{
"id": "0027zaa",
"b": "0027",
"es": "La decisión",
"zh": "决定",
"by": "文 Ursula Nafula · 图 Vusi Malindi · 译 Karina Vásquez",
"cl": "A1",
"seg": [
[
"En mi pueblo no hay agua.",
"我们村子里没有水。",
"In my village there's no water."
],
[
"La gente está triste.",
"人们很难过。",
"The people are sad."
],
[
"Mi padre habla con todos debajo de un árbol.",
"我爸爸在树下和大家说话。",
"My father talks to everyone under a tree."
],
[
"Un niño dice: «¡Yo ayudo!». Una mujer dice: «¡Yo también!».",
"一个男孩说：“我来帮忙！”一位妇女说：“我也来！”",
"A boy says: “I'll help!” A woman says: “Me too!”"
],
[
"Ahora trabajamos juntos. ¡Hay agua y verduras!",
"现在我们一起干活。有水，也有蔬菜了！",
"Now we work together. There's water and vegetables!"
]
],
"q": [
"¿A quién ayudas tú?",
"你帮助谁？",
"Who do you help?"
],
"pg": [
0,
3,
5,
6,
8
],
"lv": "5 页"
},
{
"id": "0066zaa",
"b": "0066",
"es": "Nozibele y los tres pelos",
"zh": "诺孜贝儿和三根头发",
"by": "文 Tessa Welch · 图 Wiehan de Jager · 译 Karina Vásquez",
"cl": "A1",
"seg": [
[
"Nozibele está en el río con dos amigas.",
"诺孜贝儿和两个朋友在河边。",
"Nozibele is at the river with two friends."
],
[
"Es de noche. Nozibele no sabe dónde está.",
"天黑了。诺孜贝儿不知道自己在哪儿。",
"It's night. Nozibele doesn't know where she is."
],
[
"Ve una casa. En la casa vive un perro muy malo.",
"她看到一座房子。里面住着一只很坏的狗。",
"She sees a house. A very bad dog lives in the house."
],
[
"El perro sale. Nozibele pone tres pelos en la casa y corre.",
"狗出去了。诺孜贝儿在屋里放了三根头发，然后跑了。",
"The dog goes out. Nozibele puts three hairs in the house and runs."
],
[
"«¿Dónde estás?», dice el perro. «¡Aquí!», dice un pelo. Nozibele ya está en casa.",
"“你在哪儿？”狗说。“在这儿！”一根头发说。诺孜贝儿已经到家了。",
"“Where are you?” says the dog. “Here!” says a hair. Nozibele is already home."
]
],
"q": [
"¿Tienes miedo por la noche?",
"你晚上害怕吗？",
"Are you afraid at night?"
],
"pg": [
0,
2,
4,
7,
9
],
"lv": "5 页"
},
{
"id": "0072zaa",
"b": "0072",
"es": "La venganza del pájaro de la miel",
"zh": "指蜜鸟的复仇",
"by": "祖鲁民间故事 · 图 Wiehan de Jager · 译 Karina Vásquez",
"cl": "A1",
"seg": [
[
"Ngede es un pájaro. Sabe dónde está la miel.",
"恩格德是一只鸟。它知道蜂蜜在哪儿。",
"Ngede is a bird. It knows where the honey is."
],
[
"Gingile quiere la miel. Hace fuego.",
"金吉勒想要蜂蜜。他生了火。",
"Gingile wants the honey. He makes a fire."
],
[
"Las abejas se van. ¡Hay mucha miel!",
"蜜蜂飞走了。有好多蜂蜜！",
"The bees go away. There's lots of honey!"
],
[
"El pájaro también quiere miel, pero Gingile dice que no.",
"小鸟也想要蜂蜜，可是金吉勒说不行。",
"The bird wants honey too, but Gingile says no."
],
[
"Otro día, Gingile sube a un árbol. No hay miel. ¡Hay un leopardo!",
"另一天，金吉勒爬上一棵树。没有蜂蜜，有一只豹子！",
"Another day, Gingile climbs a tree. There's no honey. There's a leopard!"
]
],
"q": [
"¿Te gusta la miel?",
"你喜欢蜂蜜吗？",
"Do you like honey?"
],
"pg": [
0,
2,
3,
4,
7
],
"lv": "5 页"
},
{
"id": "0089zaa",
"b": "0089",
"es": "Khalai habla con las plantas",
"zh": "和植物聊天的卡莱",
"by": "文 Ursula Nafula · 图 Jesse Pietersen · 译 Karina Vásquez",
"cl": "A1",
"seg": [
[
"Khalai tiene siete años. Le gustan las plantas.",
"卡莱七岁。她喜欢植物。",
"Khalai is seven. She likes plants."
],
[
"«Hola, naranjo. Quiero naranjas dulces», dice Khalai.",
"“你好，橙子树。我想要甜甜的橙子。”卡莱说。",
"“Hello, orange tree. I want sweet oranges,” says Khalai."
],
[
"«Hola, hierba. Eres muy verde».",
"“你好，小草。你真绿。”",
"“Hello, grass. You're very green.”"
],
[
"«Hola, árbol. Eres muy grande».",
"“你好，大树。你真大。”",
"“Hello, tree. You're very big.”"
],
[
"Las naranjas están verdes. «¡Hasta mañana, naranjo!».",
"橙子还没熟。“明天见，橙子树！”",
"The oranges are green. “See you tomorrow, orange tree!”"
]
],
"q": [
"¿Hay plantas en tu casa?",
"你家有植物吗？",
"Are there plants in your home?"
],
"pg": [
0,
1,
2,
4,
7
],
"lv": "5 页"
},
{
"id": "0110zaa",
"b": "0110",
"es": "Una pequeña semilla: Wangari Maathai",
"zh": "一粒小种子：旺加里·马塔伊",
"by": "文 Nicola Rijsdijk · 图 Maya Marshak · 译 Karina Vásquez",
"cl": "A1",
"seg": [
[
"Wangari es una niña de Kenia, en África.",
"旺加里是非洲肯尼亚的一个小女孩。",
"Wangari is a girl from Kenya, in Africa."
],
[
"Le gustan los árboles y las plantas.",
"她喜欢树和植物。",
"She likes trees and plants."
],
[
"Wangari estudia mucho. Va a la universidad.",
"旺加里学习很努力。她上了大学。",
"Wangari studies a lot. She goes to university."
],
[
"En su país ya no hay muchos árboles. Wangari planta árboles con otras mujeres.",
"她的国家已经没有很多树了。旺加里和别的妇女一起种树。",
"In her country there aren't many trees any more. Wangari plants trees with other women."
],
[
"Hoy hay millones de árboles. ¡Gracias, Wangari!",
"今天有几百万棵树。谢谢你，旺加里！",
"Today there are millions of trees. Thank you, Wangari!"
]
],
"q": [
"¿Te gustan los árboles?",
"你喜欢树吗？",
"Do you like trees?"
],
"pg": [
0,
1,
3,
7,
10
],
"lv": "5 页"
},
{
"id": "0111zaa",
"b": "0111",
"es": "¿Por qué los hipopótamos no tienen pelo?",
"zh": "为什么河马没有毛？",
"by": "文 Basilio Gimo, David Ker · 图 Carol Liddiment · 译 Karina Vásquez",
"cl": "A1",
"seg": [
[
"El conejo está en el río.",
"兔子在河边。",
"The rabbit is at the river."
],
[
"El hipopótamo también. Tiene un pelo muy bonito.",
"河马也在。他有很漂亮的毛。",
"The hippopotamus is there too. He has very nice hair."
],
[
"«¡Ay! ¡Mi pie!», dice el conejo. El conejo está muy enfadado.",
"“哎哟！我的脚！”兔子说。兔子很生气。",
"“Ouch! My foot!” says the rabbit. The rabbit is very angry."
],
[
"El conejo habla con el fuego. ¡El fuego quema el pelo del hipopótamo!",
"兔子去找火说话。火烧了河马的毛！",
"The rabbit talks to the fire. The fire burns the hippopotamus's hair!"
],
[
"El hipopótamo corre al agua. Ahora no tiene pelo y vive en el río.",
"河马跑进水里。现在他没有毛，住在河里。",
"The hippopotamus runs to the water. Now he has no hair and lives in the river."
]
],
"q": [
"¿Qué animales viven en el agua?",
"哪些动物住在水里？",
"Which animals live in the water?"
],
"pg": [
0,
1,
2,
5,
6
],
"lv": "5 页"
},
{
"id": "0141zaa",
"b": "0141",
"es": "El pollo y el milpiés",
"zh": "鸡和千足虫",
"by": "文 Winny Asara · 图 Magriet Brink · 译 Karina Vásquez",
"cl": "A1",
"seg": [
[
"El pollo y el milpiés son amigos. Juegan al fútbol.",
"鸡和千足虫是朋友。他们踢足球。",
"The chicken and the millipede are friends. They play football."
],
[
"El pollo es rápido. El milpiés es más rápido.",
"鸡很快，千足虫更快。",
"The chicken is fast. The millipede is faster."
],
[
"¡El milpiés mete cinco goles!",
"千足虫进了五个球！",
"The millipede scores five goals!"
],
[
"El pollo está muy enfadado. ¡Se come al milpiés!",
"鸡很生气。他把千足虫吃了！",
"The chicken is very angry. He eats the millipede!"
],
[
"El pollo tose y tose. ¡El milpiés sale!",
"鸡咳个不停。千足虫出来了！",
"The chicken coughs and coughs. The millipede comes out!"
]
],
"q": [
"¿Juegas al fútbol?",
"你踢足球吗？",
"Do you play football?"
],
"pg": [
0,
1,
3,
5,
9
],
"lv": "5 页"
},
{
"id": "0243zaa",
"b": "0243",
"es": "De vacaciones con la abuela",
"zh": "和奶奶一起过暑假",
"by": "文 Violet Otieno · 图 Catherine Groenewald · 译 Karina Vásquez",
"cl": "A1",
"seg": [
[
"Vamos a casa de la abuela. ¡Qué bien!",
"我们去奶奶家。太好了！",
"We're going to Grandma's house. Great!"
],
[
"Vamos en coche. Vemos muchos animales.",
"我们坐车去。看到很多动物。",
"We go by car. We see lots of animals."
],
[
"La abuela está muy contenta. Baila y canta.",
"奶奶很高兴，又唱又跳。",
"Grandma is very happy. She dances and sings."
],
[
"Jugamos en los árboles y en el lago.",
"我们在树上和湖里玩。",
"We play in the trees and in the lake."
],
[
"Vamos al mercado con la abuela.",
"我们和奶奶去市场。",
"We go to the market with Grandma."
],
[
"Ahora estamos en el colegio. ¡Nuestra abuela es la mejor!",
"现在我们在学校。我们的奶奶最好！",
"Now we're at school. Our grandma is the best!"
]
],
"q": [
"¿Dónde viven tus abuelos?",
"你的爷爷奶奶住在哪儿？",
"Where do your grandparents live?"
],
"pg": [
1,
2,
3,
5,
8,
10
],
"lv": "6 页"
},
{
"id": "pulpozaa",
"b": "pulpo",
"es": "El pulpo, un genio del mar",
"zh": "章鱼，海里的天才",
"by": "本应用原创短文",
"cl": "A1",
"seg": [
[
"El pulpo vive en el mar.",
"章鱼住在海里。",
"The octopus lives in the sea."
],
[
"Tiene ocho brazos y tres corazones.",
"它有八条腕足和三颗心脏。",
"It has eight arms and three hearts."
],
[
"Su sangre es azul. ¡No tiene huesos!",
"它的血是蓝色的。它没有骨头！",
"Its blood is blue. It has no bones!"
],
[
"Cambia de color: ahora es rojo, ahora es marrón.",
"它会变颜色：一会儿红，一会儿棕。",
"It changes colour: now it's red, now it's brown."
],
[
"El pulpo es muy inteligente.",
"章鱼非常聪明。",
"The octopus is very intelligent."
]
],
"q": [
"¿Qué animales del mar conoces?",
"你知道哪些海洋动物？",
"What sea animals do you know?"
],
"ic": "1F419",
"lv": "5 页"
},
{
"id": "lincezaa",
"b": "lince",
"es": "El regreso del lince",
"zh": "猞猁回来了",
"by": "本应用原创短文",
"cl": "A1",
"seg": [
[
"El lince es un gato grande.",
"猞猁是一种大猫。",
"The lynx is a big cat."
],
[
"Vive en España y en Portugal.",
"它生活在西班牙和葡萄牙。",
"It lives in Spain and Portugal."
],
[
"Tiene los ojos amarillos y las orejas largas.",
"它有黄色的眼睛和长长的耳朵。",
"It has yellow eyes and long ears."
],
[
"Come conejos.",
"它吃兔子。",
"It eats rabbits."
],
[
"Hoy hay más de dos mil linces. ¡Qué bien!",
"今天有两千多只猞猁。真好！",
"Today there are more than two thousand lynxes. Great!"
]
],
"q": [
"¿Te gustan los gatos?",
"你喜欢猫吗？",
"Do you like cats?"
],
"ic": "1F43E",
"lv": "5 页"
},
{
"id": "abejaszaa",
"b": "abejas",
"es": "El baile de las abejas",
"zh": "蜜蜂的舞蹈",
"by": "本应用原创短文",
"cl": "A1",
"seg": [
[
"Las abejas son pequeñas. Son amarillas y negras.",
"蜜蜂很小，黄黑相间。",
"Bees are small. They're yellow and black."
],
[
"Viven juntas en una casa. Se llama colmena.",
"它们一起住在一个家里，叫蜂巢。",
"They live together in a house. It's called a hive."
],
[
"Van de flor en flor y hacen miel.",
"它们从一朵花飞到另一朵花，酿蜂蜜。",
"They go from flower to flower and make honey."
],
[
"Las abejas no hablan. ¡Bailan!",
"蜜蜂不说话。它们跳舞！",
"Bees don't talk. They dance!"
],
[
"Con el baile dicen: «Las flores están allí».",
"它们用舞蹈说：“花在那边。”",
"With the dance they say: “The flowers are over there.”"
]
],
"q": [
"¿Sabes bailar?",
"你会跳舞吗？",
"Can you dance?"
],
"ic": "1F41D",
"lv": "5 页"
},
{
"id": "bostezozaa",
"b": "bostezo",
"es": "¿Por qué se pegan los bostezos?",
"zh": "打哈欠为什么会传染？",
"by": "本应用原创短文",
"cl": "A1",
"seg": [
[
"Abres la boca. ¡Aaah! Es un bostezo.",
"你张开嘴。啊——！这是哈欠。",
"You open your mouth. Aaah! It's a yawn."
],
[
"Tu amigo te mira. ¡Él también bosteza!",
"你的朋友看着你。他也打哈欠了！",
"Your friend looks at you. He yawns too!"
],
[
"Los perros también bostezan.",
"狗也会打哈欠。",
"Dogs yawn too."
],
[
"¿Por qué? No lo sabemos bien.",
"为什么？我们还不太清楚。",
"Why? We don't really know."
],
[
"¿Y tú? ¿Tienes sueño ahora?",
"你呢？你现在困吗？",
"And you? Are you sleepy now?"
]
],
"q": [
"¿A qué hora tienes sueño?",
"你几点会困？",
"What time do you get sleepy?"
],
"ic": "1F971",
"lv": "5 页"
},
{
"id": "cielozaa",
"b": "cielo",
"es": "¿Por qué el cielo es azul?",
"zh": "天空为什么是蓝色的？",
"by": "本应用原创短文",
"cl": "A1",
"seg": [
[
"Por el día, el cielo es azul.",
"白天，天空是蓝色的。",
"During the day, the sky is blue."
],
[
"Por la tarde, es rojo y naranja.",
"傍晚，是红色和橙色的。",
"In the evening, it's red and orange."
],
[
"Por la noche, es negro. Vemos la luna.",
"晚上，是黑色的。我们看到月亮。",
"At night, it's black. We see the moon."
],
[
"La luz del sol tiene muchos colores.",
"阳光里有很多颜色。",
"Sunlight has lots of colours."
],
[
"Con lluvia y sol, ¡sale el arcoíris!",
"又下雨又出太阳，彩虹就出来了！",
"With rain and sun, the rainbow comes out!"
]
],
"q": [
"¿De qué color es el cielo ahora?",
"现在天空是什么颜色？",
"What colour is the sky now?"
],
"ic": "1F308",
"lv": "5 页"
},
{
"id": "lunazaa",
"b": "luna",
"es": "Huellas en la Luna",
"zh": "月球上的脚印",
"by": "本应用原创短文",
"cl": "A1",
"seg": [
[
"La luna está en el cielo. Está lejos.",
"月亮在天上，很远。",
"The moon is in the sky. It's far away."
],
[
"En la luna no hay agua y no hay viento.",
"月球上没有水，也没有风。",
"On the moon there's no water and no wind."
],
[
"No hay animales. No hay árboles.",
"没有动物，没有树。",
"There are no animals. There are no trees."
],
[
"Hay huellas de personas. ¡Son de los astronautas!",
"有人的脚印。是宇航员的！",
"There are people's footprints. They're the astronauts'!"
],
[
"Yo quiero ir a la luna. ¿Y tú?",
"我想去月球。你呢？",
"I want to go to the moon. And you?"
]
],
"q": [
"¿Quieres ir a la luna? ¿Con quién?",
"你想去月球吗？和谁去？",
"Do you want to go to the moon? Who with?"
],
"ic": "1F319",
"lv": "5 页"
},
{
"id": "cacaozaa",
"b": "cacao",
"es": "El viaje del chocolate",
"zh": "巧克力的旅行",
"by": "本应用原创短文",
"cl": "A1",
"seg": [
[
"El chocolate es dulce. A mucha gente le gusta.",
"巧克力很甜，很多人喜欢。",
"Chocolate is sweet. Lots of people like it."
],
[
"El chocolate sale de una planta: el cacao.",
"巧克力来自一种植物：可可。",
"Chocolate comes from a plant: cacao."
],
[
"El cacao es amargo. Con azúcar está rico.",
"可可是苦的。加糖就好吃了。",
"Cacao is bitter. With sugar it's tasty."
],
[
"En Madrid tomamos chocolate caliente.",
"在马德里我们喝热巧克力。",
"In Madrid we drink hot chocolate."
],
[
"¡Y con churros! ¡Mmm!",
"还配油条！嗯！",
"And with churros! Mmm!"
]
],
"q": [
"¿Te gusta el chocolate? ¿Con leche o sin leche?",
"你喜欢巧克力吗？加牛奶还是不加？",
"Do you like chocolate? With milk or without?"
],
"ic": "1F36B",
"lv": "5 页"
},
{
"id": "arabezaa",
"b": "arabe",
"es": "Palabras viajeras",
"zh": "会旅行的单词",
"by": "本应用原创短文",
"cl": "A1",
"seg": [
[
"Azúcar. Naranja. Almohada.",
"糖。橙子。枕头。",
"Sugar. Orange. Pillow."
],
[
"Son palabras españolas, pero vienen del árabe.",
"它们是西班牙语单词，但来自阿拉伯语。",
"They're Spanish words, but they come from Arabic."
],
[
"Muchas palabras empiezan por «al»: alfombra, algodón, almohada.",
"很多单词以 al 开头：地毯、棉花、枕头。",
"Many words begin with “al”: carpet, cotton, pillow."
],
[
"¡Las palabras viajan!",
"单词会旅行！",
"Words travel!"
],
[
"En chino también hay palabras de otros idiomas.",
"中文里也有来自别的语言的词。",
"In Chinese there are words from other languages too."
]
],
"q": [
"¿Qué idiomas hablas?",
"你说什么语言？",
"What languages do you speak?"
],
"ic": "1F4DC",
"lv": "5 页"
},
{
"id": "ajedrezzaa",
"b": "ajedrez",
"es": "La reina que aprendió a correr",
"zh": "学会奔跑的王后",
"by": "本应用原创短文",
"cl": "A1",
"seg": [
[
"El ajedrez es un juego para dos personas.",
"国际象棋是两个人玩的游戏。",
"Chess is a game for two people."
],
[
"Hay piezas blancas y piezas negras.",
"有白棋子和黑棋子。",
"There are white pieces and black pieces."
],
[
"Hay un rey y una reina. La reina es muy fuerte.",
"有一个国王和一个王后。王后很厉害。",
"There's a king and a queen. The queen is very strong."
],
[
"También hay caballos. ¡Los caballos saltan!",
"还有马。马会跳！",
"There are horses too. The horses jump!"
],
[
"El rey no puede escapar: «¡Jaque mate!».",
"国王跑不掉了：“将死！”",
"The king can't escape: “Checkmate!”"
]
],
"q": [
"¿Sabes jugar al ajedrez?",
"你会下国际象棋吗？",
"Can you play chess?"
],
"ic": "265F",
"lv": "5 页"
},
{
"id": "volantezaa",
"b": "volante",
"es": "El deporte más rápido",
"zh": "最快的运动",
"by": "本应用原创短文",
"cl": "A1",
"seg": [
[
"Me gusta el bádminton. Es muy rápido.",
"我喜欢羽毛球。它很快。",
"I like badminton. It's very fast."
],
[
"Necesitas dos raquetas y un volante.",
"你需要两只球拍和一个球。",
"You need two rackets and a shuttlecock."
],
[
"El volante tiene dieciséis plumas blancas.",
"羽毛球有十六根白色的羽毛。",
"The shuttlecock has sixteen white feathers."
],
[
"Jugamos dos personas o cuatro.",
"两个人或四个人玩。",
"Two or four people play."
],
[
"¡Uno, dos, tres! ¡Corre!",
"一、二、三！跑！",
"One, two, three! Run!"
]
],
"q": [
"¿Con quién juegas al bádminton?",
"你和谁打羽毛球？",
"Who do you play badminton with?"
],
"ic": "1F3F8",
"lv": "5 页"
},
{
"id": "caminozaa",
"b": "camino",
"es": "Siguiendo las flechas amarillas",
"zh": "跟着黄色箭头走",
"by": "本应用原创短文",
"cl": "A1",
"seg": [
[
"En España hay un camino muy largo.",
"西班牙有一条很长的路。",
"In Spain there's a very long path."
],
[
"Hay flechas amarillas en los árboles y en las casas.",
"树上和房子上有黄色的箭头。",
"There are yellow arrows on the trees and on the houses."
],
[
"La gente camina muchos días.",
"人们走很多天。",
"People walk for many days."
],
[
"Llevan una mochila y una concha.",
"他们带着背包和一个贝壳。",
"They carry a backpack and a shell."
],
[
"Todos dicen: «¡Buen camino!».",
"大家都说：“一路顺利！”",
"Everyone says: “Buen camino!”"
]
],
"q": [
"¿Te gusta caminar?",
"你喜欢走路吗？",
"Do you like walking?"
],
"ic": "1F97E",
"lv": "5 页"
},
{
"id": "gaudizaa",
"b": "gaudi",
"es": "El arquitecto que copiaba a los árboles",
"zh": "向大树学习的建筑师",
"by": "本应用原创短文",
"cl": "A1",
"seg": [
[
"Gaudí es un arquitecto de Barcelona.",
"高迪是巴塞罗那的建筑师。",
"Gaudí is an architect from Barcelona."
],
[
"Le gustan los árboles y los animales.",
"他喜欢树和动物。",
"He likes trees and animals."
],
[
"Sus casas tienen muchos colores.",
"他的房子有很多颜色。",
"His houses have lots of colours."
],
[
"En el parque hay un dragón. ¡No tengas miedo!",
"公园里有一条龙。别害怕！",
"In the park there's a dragon. Don't be scared!"
],
[
"Su iglesia es muy alta. Se llama Sagrada Familia.",
"他的教堂很高，叫圣家堂。",
"His church is very tall. It's called the Sagrada Familia."
]
],
"q": [
"¿Cómo es la casa de tus sueños?",
"你梦想中的房子是什么样的？",
"What's your dream house like?"
],
"ic": "26EA",
"lv": "5 页"
},
{
"id": "horariozaa",
"b": "horario",
"es": "¿Por qué cenan tan tarde los españoles?",
"zh": "西班牙人为什么这么晚吃晚饭？",
"by": "本应用原创短文",
"cl": "A1",
"seg": [
[
"Son las siete de la mañana. Desayuno leche y pan.",
"早上七点。我吃牛奶和面包。",
"It's seven in the morning. I have milk and bread for breakfast."
],
[
"A las nueve voy al colegio.",
"九点我去上学。",
"At nine I go to school."
],
[
"En España comemos a las dos.",
"在西班牙，我们两点吃午饭。",
"In Spain we have lunch at two."
],
[
"A las cinco tomo un bocadillo en el parque.",
"五点我在公园吃三明治。",
"At five I have a sandwich in the park."
],
[
"Cenamos a las nueve. ¡Es muy tarde!",
"我们九点吃晚饭。好晚啊！",
"We have dinner at nine. It's very late!"
]
],
"q": [
"¿A qué hora comes tú?",
"你几点吃午饭？",
"What time do you have lunch?"
],
"ic": "1F558",
"lv": "5 页"
},
{
"id": "cartazaa",
"b": "carta",
"es": "Una carta desde Madrid",
"zh": "来自马德里的信",
"by": "本应用原创短文，人物为虚构",
"cl": "A1",
"seg": [
[
"¡Hola! Soy Lucía. Vivo en Madrid.",
"你好！我是 Lucía，住在马德里。",
"Hi! I'm Lucía. I live in Madrid."
],
[
"Tengo once años. Tengo un hermano pequeño.",
"我十一岁，有一个弟弟。",
"I'm eleven. I have a little brother."
],
[
"Me gusta nadar y leer. No me gusta el pescado.",
"我喜欢游泳和看书，不喜欢吃鱼。",
"I like swimming and reading. I don't like fish."
],
[
"En mi cole hay un patio muy grande.",
"我的学校有一个很大的操场。",
"At my school there's a very big playground."
],
[
"¿Y tú? ¿Cómo eres? ¡Un beso!",
"你呢？你是什么样的人？亲亲！",
"And you? What are you like? A kiss!"
]
],
"q": [
"Contesta a Lucía: ¿cómo te llamas y qué te gusta?",
"回答 Lucía：你叫什么？喜欢什么？",
"Answer Lucía: what's your name and what do you like?"
],
"ic": "1F48C",
"lv": "5 页"
},
{
"id": "sinmovilzaa",
"b": "sinmovil",
"es": "Un día sin pantallas",
"zh": "没有屏幕的一天",
"by": "本应用原创短文",
"cl": "A1",
"seg": [
[
"Hoy no hay móvil. No hay tele.",
"今天没有手机，没有电视。",
"Today there's no phone. There's no TV."
],
[
"¿Qué hago? Miro por la ventana.",
"我做什么呢？我看着窗外。",
"What do I do? I look out of the window."
],
[
"Veo un gato en una casa.",
"我看到一座房子上有一只猫。",
"I see a cat on a house."
],
[
"Juego a las cartas con mi abuelo. ¡Es muy divertido!",
"我和爷爷打牌。真好玩！",
"I play cards with my grandfather. It's great fun!"
],
[
"Ahora el domingo es el día del abuelo.",
"现在星期天是爷爷日。",
"Now Sunday is Grandpa's day."
]
],
"q": [
"¿Qué haces sin móvil?",
"没有手机你做什么？",
"What do you do without a phone?"
],
"ic": "1F4F5",
"lv": "5 页"
},
{
"id": "ladronzaa",
"b": "ladron",
"es": "El ladrón de bocadillos",
"zh": "三明治小偷",
"by": "本应用原创短文，人物为虚构",
"cl": "A1",
"seg": [
[
"El lunes no está el bocadillo de Marta.",
"星期一，Marta 的三明治不见了。",
"On Monday Marta's sandwich isn't there."
],
[
"El martes no está el bocadillo de Pablo.",
"星期二，Pablo 的三明治不见了。",
"On Tuesday Pablo's sandwich isn't there."
],
[
"Miramos en la clase. La ventana está abierta.",
"我们在教室里看。窗户开着。",
"We look in the classroom. The window is open."
],
[
"¡Es un gato! Es grande y naranja. Tiene hambre.",
"是一只猫！又大又橘。它饿了。",
"It's a cat! It's big and orange. It's hungry."
],
[
"El gato tiene cuatro gatitos. ¡Qué bonitos!",
"猫有四只小猫。真可爱！",
"The cat has four kittens. So cute!"
]
],
"q": [
"¿Qué comes en el recreo?",
"课间你吃什么？",
"What do you eat at break time?"
],
"ic": "1F575",
"lv": "5 页"
},
{
"id": "0158zab",
"b": "0158",
"es": "La gallina y el águila",
"zh": "母鸡和老鹰",
"by": "文 Ann Nduku · 图 Wiehan de Jager · 译 Karina Vásquez / Vicky Liu",
"cl": "A2",
"seg": [
[
"La gallina y el águila eran muy buenas amigas. No sabían volar.",
"母鸡和老鹰是非常要好的朋友。她们不会飞。",
"The hen and the eagle were very good friends. They couldn't fly."
],
[
"Un día, el águila caminó muchas horas para buscar comida. Volvió muy cansada.",
"有一天，老鹰走了好几个小时找食物，回来时很累。",
"One day, the eagle walked for many hours to look for food. She came back very tired."
],
[
"La gallina tuvo una idea: «Vamos a hacer alas con plumas».",
"母鸡有了主意：“我们用羽毛做翅膀吧。”",
"The hen had an idea: “Let's make wings with feathers.”"
],
[
"El águila cosió sus alas con una aguja y voló muy alto.",
"老鹰用针缝好翅膀，飞得很高。",
"The eagle sewed her wings with a needle and flew very high."
],
[
"Después, todos los pájaros usaron la aguja y aprendieron a volar.",
"后来，所有的鸟都用了这根针，学会了飞。",
"Then all the birds used the needle and learned to fly."
],
[
"Pero los pollitos perdieron la aguja en la tierra. «Tienes un día para encontrarla», dijo el águila.",
"可是小鸡们把针弄丢在地上了。“你有一天时间找到它。”老鹰说。",
"But the chicks lost the needle in the ground. “You have one day to find it,” said the eagle."
],
[
"La gallina no la encontró. Por eso, hoy todavía busca en la tierra.",
"母鸡没有找到。所以直到今天，她还在地上找。",
"The hen didn't find it. That's why she's still looking in the ground today."
]
],
"q": [
"¿Has perdido algo de un amigo? ¿Qué hiciste?",
"你弄丢过朋友的东西吗？你怎么办的？",
"Have you ever lost something that belonged to a friend? What did you do?"
],
"pg": [
0,
1,
2,
3,
4,
7,
8
],
"lv": "7 页"
},
{
"id": "0294zab",
"b": "0294",
"es": "Los plátanos de mi abuela",
"zh": "奶奶的香蕉",
"by": "文 Ursula Nafula · 图 Catherine Groenewald · 译 Karina Vásquez / Vicky Liu",
"cl": "A2",
"seg": [
[
"Mi abuela tenía un huerto con muchos plátanos. Yo la visitaba todos los días.",
"我奶奶有个菜园，里面有很多香蕉。我每天都去看她。",
"My grandmother had a garden with lots of bananas. I visited her every day."
],
[
"Un día vi una cesta grande. «Es mi cesta mágica», dijo la abuela.",
"有一天我看到一个大篮子。“这是我的神奇篮子。”奶奶说。",
"One day I saw a big basket. “It's my magic basket,” said Grandma."
],
[
"Yo quería mirar, pero ella me mandó a casa.",
"我想看，可是她让我回家。",
"I wanted to look, but she sent me home."
],
[
"Dos días después, abrí la puerta de su habitación. ¡Allí estaba la cesta, con los plátanos!",
"两天后，我打开她房间的门。篮子就在那儿，里面有香蕉！",
"Two days later, I opened the door of her room. There was the basket, with the bananas!"
],
[
"Cuando la abuela salió, comí un plátano. Era muy dulce. Al día siguiente comí cuatro más.",
"奶奶出去时，我吃了一根香蕉，很甜。第二天又吃了四根。",
"When Grandma went out, I ate a banana. It was very sweet. The next day I ate four more."
],
[
"El día del mercado, la abuela contó los plátanos. ¡Faltaban cinco!",
"赶集那天，奶奶数了数香蕉。少了五根！",
"On market day, Grandma counted the bananas. Five were missing!"
],
[
"Por la noche, le dije la verdad y le pedí perdón. Ahora siempre pregunto antes.",
"晚上，我告诉她实话，向她道歉。现在我总是先问。",
"That night, I told her the truth and said sorry. Now I always ask first."
]
],
"q": [
"¿Has comido algo sin preguntar? ¿Qué pasó?",
"你有没有没问就吃了什么东西？后来怎么样？",
"Have you ever eaten something without asking? What happened?"
],
"pg": [
0,
1,
2,
4,
5,
6,
9
],
"lv": "7 页"
},
{
"id": "0004zab",
"b": "0004",
"es": "La cabra, el perro y la vaca",
"zh": "山羊、小狗和奶牛",
"by": "文 Fabian Wakholi · 图 Marleen Visser, Ingrid Schechter · 译 Karina Vásquez",
"cl": "A2",
"seg": [
[
"La cabra, el perro y la vaca eran amigos. Un día viajaron en taxi.",
"山羊、小狗和奶牛是朋友。有一天，他们坐出租车旅行。",
"The goat, the dog and the cow were friends. One day they travelled by taxi."
],
[
"Cuando llegaron, la vaca pagó su billete.",
"到了以后，奶牛付了自己的车费。",
"When they arrived, the cow paid her fare."
],
[
"El perro no tenía cambio y pagó con un billete grande.",
"小狗没有零钱，付了一张大钞票。",
"The dog had no change and paid with a big note."
],
[
"La cabra no tenía dinero. ¡Salió corriendo!",
"山羊没有钱，跑掉了！",
"The goat had no money. She ran away!"
],
[
"El conductor se enfadó y se fue. ¡No le dio el cambio al perro! Por eso el perro corre detrás de los coches.",
"司机很生气，开走了，没有给小狗找钱！所以小狗追着汽车跑。",
"The driver got angry and left. He didn't give the dog his change! That's why the dog runs after cars."
],
[
"La vaca no tiene prisa cuando cruza la calle, porque pagó su billete.",
"奶牛过马路时不着急，因为她付了车费。",
"The cow isn't in a hurry when she crosses the road, because she paid her fare."
]
],
"q": [
"¿Quién hizo mal: la cabra, el perro o el conductor?",
"谁做错了：山羊、小狗还是司机？",
"Who did something wrong: the goat, the dog or the driver?"
],
"pg": [
0,
1,
2,
3,
5,
7
],
"lv": "6 页"
},
{
"id": "0095zab",
"b": "0095",
"es": "¡Zama es genial!",
"zh": "赞玛很棒！",
"by": "文 Michael Oguttu · 图 Vusi Malindi · 译 Karina Vásquez",
"cl": "A2",
"seg": [
[
"Me llamo Zama y me levanto temprano. Mi hermano pequeño siempre se levanta tarde.",
"我叫赞玛，我很早起床。我弟弟总是起得晚。",
"My name is Zama and I get up early. My little brother always gets up late."
],
[
"Yo abro la puerta y entra el sol. Mi madre me dice: «Buenos días, estrella».",
"我打开门，阳光照进来。妈妈对我说：“早上好，小星星。”",
"I open the door and the sun comes in. My mother says to me: “Good morning, star.”"
],
[
"Me lavo la cara y los dientes. No necesito ayuda.",
"我洗脸、刷牙，不需要帮忙。",
"I wash my face and brush my teeth. I don't need help."
],
[
"Digo buenos días a mi abuelo y a mi tía.",
"我对爷爷和姑妈说早上好。",
"I say good morning to my grandfather and my aunt."
],
[
"Después me visto. Ya sé hacerlo sin ayuda.",
"然后我穿衣服，我已经会自己穿了。",
"Then I get dressed. I can already do it by myself."
],
[
"Voy al colegio con mi hermano y le cuento cosas divertidas.",
"我和弟弟去上学，给他讲有趣的事。",
"I go to school with my brother and tell him funny things."
],
[
"En clase trabajo mucho, pero en el recreo ¡me gusta jugar!",
"上课时我很努力，不过课间我喜欢玩！",
"In class I work hard, but at break time I like to play!"
]
],
"q": [
"¿Qué haces tú desde las siete hasta las nueve de la mañana?",
"早上七点到九点你做什么？",
"What do you do from seven to nine in the morning?"
],
"pg": [
0,
1,
3,
4,
5,
7,
9
],
"lv": "7 页"
},
{
"id": "0296zab",
"b": "0296",
"es": "Tom, el vendedor de plátanos",
"zh": "卖香蕉的汤姆",
"by": "文 Humphreys Odunga · 图 Zablon Alex Nguku · 译 Karina Vásquez",
"cl": "A2",
"seg": [
[
"Tom tiene una cesta con plátanos maduros. Son amarillos y muy dulces.",
"汤姆有一篮熟香蕉，黄黄的，很甜。",
"Tom has a basket of ripe bananas. They're yellow and very sweet."
],
[
"Hoy va al mercado para venderlos.",
"今天他去市场卖香蕉。",
"Today he's going to the market to sell them."
],
[
"En el mercado hay mucha gente, pero nadie compra los plátanos de Tom.",
"市场里有很多人，可是没有人买汤姆的香蕉。",
"There are lots of people at the market, but nobody buys Tom's bananas."
],
[
"Tom no está triste. Grita más fuerte: «¡Plátanos dulces!».",
"汤姆不难过。他喊得更大声：“甜香蕉！”",
"Tom isn't sad. He shouts louder: “Sweet bananas!”"
],
[
"Una mujer mira los plátanos y prueba uno. ¡Está buenísimo!",
"一位妇女看了看香蕉，尝了一根。太好吃了！",
"A woman looks at the bananas and tries one. It's delicious!"
],
[
"Después viene más gente. Al final, la cesta está vacía.",
"后来来了更多人。最后，篮子空了。",
"Then more people come. In the end, the basket is empty."
],
[
"Tom compra jabón, pan y azúcar para su familia y vuelve a casa muy contento.",
"汤姆给家人买了肥皂、面包和糖，高高兴兴地回家了。",
"Tom buys soap, bread and sugar for his family and goes home very happy."
]
],
"q": [
"¿Qué te gustaría vender en un mercado? ¿Por qué?",
"你想在市场上卖什么？为什么？",
"What would you like to sell at a market? Why?"
],
"pg": [
0,
1,
2,
4,
5,
6,
8
],
"lv": "7 页"
},
{
"id": "0006zab",
"b": "0006",
"es": "Anansi y la sabiduría",
"zh": "阿南西和智慧",
"by": "加纳民间故事 · 图 Wiehan de Jager · 译 Felipe Bañados Schwerter",
"cl": "A2",
"seg": [
[
"Hace mucho tiempo, la gente no sabía hacer casas ni ropa. Solo el dios del cielo lo sabía todo.",
"很久以前，人们不会造房子，也不会做衣服。只有天神什么都懂。",
"A long time ago, people didn't know how to make houses or clothes. Only the sky god knew everything."
],
[
"El dios le dio a Anansi, la araña, una vasija con toda la sabiduría.",
"天神给了蜘蛛阿南西一个装满智慧的罐子。",
"The god gave Anansi, the spider, a pot with all the wisdom."
],
[
"Anansi quería la vasija solo para él. Empezó a subir a un árbol muy alto.",
"阿南西想自己独占罐子。他开始爬一棵很高的树。",
"Anansi wanted the pot only for himself. He started to climb a very tall tree."
],
[
"Llevaba la vasija delante y no podía subir. Su hijo le dijo: «Papá, es mejor ponerla en la espalda».",
"罐子放在前面，他爬不上去。儿子对他说：“爸爸，背在背上更好。”",
"He was carrying the pot in front and couldn't climb. His son said: “Dad, it's better to put it on your back.”"
],
[
"Anansi pensó: «¡Mi hijo es más listo que yo!». Se enfadó y tiró la vasija.",
"阿南西想：“我儿子比我还聪明！”他生气了，把罐子扔了下去。",
"Anansi thought: “My son is cleverer than me!” He got angry and threw the pot."
],
[
"La vasija se rompió y la sabiduría llegó a todas las personas.",
"罐子碎了，智慧传到了每个人那里。",
"The pot broke and the wisdom reached everybody."
]
],
"q": [
"¿Quién te ha dado un buen consejo? ¿Qué te dijo?",
"谁给过你好的建议？说了什么？",
"Who has given you good advice? What did they say?"
],
"pg": [
0,
1,
2,
3,
4,
5
],
"lv": "6 页"
},
{
"id": "0027zab",
"b": "0027",
"es": "La decisión",
"zh": "决定",
"by": "文 Ursula Nafula · 图 Vusi Malindi · 译 Karina Vásquez",
"cl": "A2",
"seg": [
[
"En mi pueblo teníamos problemas. Había poca agua y mucha basura.",
"我们村子有很多问题：水很少，垃圾很多。",
"In my village we had problems. There was little water and a lot of rubbish."
],
[
"Cuando hacía viento, los papeles volaban por todas partes.",
"刮风的时候，纸片到处飞。",
"When it was windy, papers flew everywhere."
],
[
"Un día no salió agua del grifo. ¡Ni una gota!",
"有一天，水龙头里没有水了。一滴也没有！",
"One day no water came out of the tap. Not a drop!"
],
[
"Mi padre visitó todas las casas y habló con los vecinos.",
"我爸爸去了每一家，和邻居们说话。",
"My father visited all the houses and talked to the neighbours."
],
[
"Todos se sentaron debajo de un árbol grande para hablar.",
"大家坐在一棵大树下商量。",
"Everyone sat under a big tree to talk."
],
[
"Juma, un niño de ocho años, dijo: «Yo puedo limpiar la calle».",
"八岁的 Juma 说：“我可以打扫街道。”",
"Juma, an eight-year-old boy, said: “I can clean the street.”"
],
[
"Una mujer dijo: «Nosotras podemos plantar verduras». Un hombre dijo: «Nosotros vamos a hacer un pozo».",
"一位妇女说：“我们可以种菜。”一个男人说：“我们来挖一口井。”",
"A woman said: “We can plant vegetables.” A man said: “We're going to make a well.”"
],
[
"Desde ese día trabajamos juntos, y el pueblo es mucho mejor.",
"从那天起，我们一起干活，村子好多了。",
"Since that day we've worked together, and the village is much better."
]
],
"q": [
"¿Qué puedes hacer tú para ayudar en tu barrio?",
"你可以为你们小区做什么？",
"What can you do to help in your neighbourhood?"
],
"pg": [
0,
2,
3,
4,
5,
6,
7,
8
],
"lv": "8 页"
},
{
"id": "0066zab",
"b": "0066",
"es": "Nozibele y los tres pelos",
"zh": "诺孜贝儿和三根头发",
"by": "文 Tessa Welch · 图 Wiehan de Jager · 译 Karina Vásquez",
"cl": "A2",
"seg": [
[
"Tres amigas fueron al río y nadaron toda la tarde.",
"三个朋友去了河边，游了一下午的泳。",
"Three friends went to the river and swam all afternoon."
],
[
"Cuando volvían a casa, Nozibele dijo: «¡Mi collar! Está en el río».",
"回家的路上，诺孜贝儿说：“我的项链！还在河边。”",
"On the way home, Nozibele said: “My necklace! It's at the river.”"
],
[
"Volvió sola y lo encontró, pero ya era de noche. Vio una casa con luz.",
"她一个人回去，找到了项链，可是天已经黑了。她看到一座亮着灯的房子。",
"She went back alone and found it, but it was already night. She saw a house with a light."
],
[
"En la casa vivía un perro muy malo. «¡Entra o te muerdo!», le dijo.",
"房子里住着一只很坏的狗。“进来，不然我咬你！”它说。",
"A very bad dog lived in the house. “Come in or I'll bite you!” it said."
],
[
"Nozibele tuvo que cocinar y limpiar para él todos los días.",
"诺孜贝儿得每天给它做饭、打扫。",
"Nozibele had to cook and clean for it every day."
],
[
"Un día, el perro salió. Nozibele puso un pelo debajo de la cama, otro detrás de la puerta y otro en el patio. Después corrió a casa.",
"有一天，狗出门了。诺孜贝儿把一根头发放在床下，一根放在门后，一根放在院子里，然后跑回家。",
"One day, the dog went out. Nozibele put one hair under the bed, another behind the door and another in the yard. Then she ran home."
],
[
"El perro volvió y la llamó. Los tres pelos contestaban: «¡Estoy aquí!», «¡No, aquí!».",
"狗回来叫她。三根头发回答：“我在这儿！”“不，在这儿！”",
"The dog came back and called her. The three hairs answered: “I'm here!” “No, here!”"
],
[
"Cuando el perro lo entendió, Nozibele ya estaba con sus hermanos.",
"等狗明白过来，诺孜贝儿已经和哥哥们在一起了。",
"When the dog understood, Nozibele was already with her brothers."
]
],
"q": [
"¿Qué haces si te pierdes en la calle?",
"如果你在街上迷路了，你怎么办？",
"What do you do if you get lost in the street?"
],
"pg": [
0,
2,
3,
4,
5,
7,
8,
9
],
"lv": "8 页"
},
{
"id": "0072zab",
"b": "0072",
"es": "La venganza del pájaro de la miel",
"zh": "指蜜鸟的复仇",
"by": "祖鲁民间故事 · 图 Wiehan de Jager · 译 Karina Vásquez",
"cl": "A2",
"seg": [
[
"Ngede es un pájaro pequeño. Le gusta mucho la miel y siempre sabe dónde está.",
"恩格德是一只小鸟。它很喜欢蜂蜜，总是知道哪里有。",
"Ngede is a small bird. It loves honey and always knows where it is."
],
[
"Un día, un chico, Gingile, siguió al pájaro hasta un árbol muy grande.",
"有一天，一个叫金吉勒的男孩跟着小鸟来到一棵大树前。",
"One day, a boy called Gingile followed the bird to a very big tree."
],
[
"Gingile hizo un fuego y subió al árbol con un palo.",
"金吉勒生了火，拿着木棍爬上树。",
"Gingile made a fire and climbed the tree with a stick."
],
[
"Las abejas salieron por el humo, y él cogió toda la miel.",
"蜜蜂因为烟飞走了，他拿走了所有的蜂蜜。",
"The bees came out because of the smoke, and he took all the honey."
],
[
"Ngede esperaba su parte. «No, la miel es mía», dijo Gingile.",
"恩格德等着自己的那份。“不行，蜂蜜是我的。”金吉勒说。",
"Ngede was waiting for its share. “No, the honey is mine,” said Gingile."
],
[
"Unas semanas después, Gingile oyó otra vez al pájaro. ¡Más miel!, pensó, y lo siguió.",
"几个星期后，金吉勒又听到了小鸟的声音。他想：又有蜂蜜了！就跟着它走。",
"A few weeks later, Gingile heard the bird again. More honey!, he thought, and he followed it."
],
[
"Pero en el árbol no había abejas. ¡Había un leopardo muy enfadado!",
"可是树上没有蜜蜂，只有一只很生气的豹子！",
"But there were no bees in the tree. There was a very angry leopard!"
],
[
"Gingile corrió a casa. Ahora siempre deja miel para el pájaro.",
"金吉勒跑回家。现在他总是给小鸟留蜂蜜。",
"Gingile ran home. Now he always leaves honey for the bird."
]
],
"q": [
"¿Compartes tus cosas con tus amigos? ¿Qué compartes?",
"你和朋友分享东西吗？分享什么？",
"Do you share your things with your friends? What do you share?"
],
"pg": [
0,
1,
2,
3,
5,
6,
7,
8
],
"lv": "8 页"
},
{
"id": "0089zab",
"b": "0089",
"es": "Khalai habla con las plantas",
"zh": "和植物聊天的卡莱",
"by": "文 Ursula Nafula · 图 Jesse Pietersen · 译 Karina Vásquez",
"cl": "A2",
"seg": [
[
"Khalai tiene siete años y habla con las plantas todos los días.",
"卡莱七岁，每天都和植物说话。",
"Khalai is seven and talks to the plants every day."
],
[
"Por la mañana le dice al naranjo: «Tienes que crecer mucho y darnos naranjas».",
"早上她对橙子树说：“你要长得高高的，给我们橙子。”",
"In the morning she says to the orange tree: “You have to grow a lot and give us oranges.”"
],
[
"Cuando va al colegio, le dice a la hierba: «¡Qué verde estás hoy!».",
"上学的路上，她对小草说：“你今天好绿啊！”",
"When she goes to school, she says to the grass: “You're so green today!”"
],
[
"A las flores les dice: «Sois muy bonitas. Quiero una para mi pelo».",
"她对花儿说：“你们真漂亮。我想戴一朵在头发上。”",
"To the flowers she says: “You're very pretty. I want one for my hair.”"
],
[
"En el colegio hay un árbol joven. «Cuando seas grande, vamos a leer aquí», le dice.",
"学校里有一棵小树。她对它说：“等你长大了，我们要在这里看书。”",
"At school there's a young tree. “When you're big, we're going to read here,” she tells it."
],
[
"Por la tarde vuelve a casa y mira las naranjas. Todavía están verdes.",
"下午她回到家，看看橙子。还是绿的。",
"In the afternoon she goes home and looks at the oranges. They're still green."
],
[
"«No importa», dice Khalai. «Puedo esperar hasta mañana».",
"“没关系。”卡莱说，“我可以等到明天。”",
"“It doesn't matter,” says Khalai. “I can wait until tomorrow.”"
]
],
"q": [
"¿Has plantado algo alguna vez? ¿Creció?",
"你种过东西吗？它长大了吗？",
"Have you ever planted something? Did it grow?"
],
"pg": [
0,
1,
2,
3,
4,
5,
7
],
"lv": "7 页"
},
{
"id": "0110zab",
"b": "0110",
"es": "Una pequeña semilla: Wangari Maathai",
"zh": "一粒小种子：旺加里·马塔伊",
"by": "文 Nicola Rijsdijk · 图 Maya Marshak · 译 Karina Vásquez",
"cl": "A2",
"seg": [
[
"Wangari nació en un pueblo de Kenia. Vivía cerca de un bosque.",
"旺加里出生在肯尼亚的一个村庄，住在森林附近。",
"Wangari was born in a village in Kenya. She lived near a forest."
],
[
"Le gustaba plantar semillas y mirar los ríos.",
"她喜欢种种子，看河流。",
"She liked planting seeds and watching the rivers."
],
[
"Muchas niñas no iban a la escuela, pero ella sí fue. Su hermano la ayudó.",
"很多女孩不上学，但她去了。是哥哥帮了她。",
"Many girls didn't go to school, but she did. Her brother helped her."
],
[
"Estudió mucho y fue a la universidad en Estados Unidos.",
"她学习很努力，去美国上了大学。",
"She studied hard and went to university in the United States."
],
[
"Cuando volvió a Kenia, había menos árboles y los ríos no tenían agua.",
"回到肯尼亚时，树变少了，河里没有水。",
"When she went back to Kenya, there were fewer trees and the rivers had no water."
],
[
"Wangari empezó a plantar árboles con las mujeres de los pueblos.",
"旺加里开始和村里的妇女们一起种树。",
"Wangari started planting trees with the women from the villages."
],
[
"Plantaron miles y miles. Poco a poco, el bosque volvió.",
"她们种了成千上万棵。慢慢地，森林又回来了。",
"They planted thousands and thousands. Little by little, the forest came back."
],
[
"En 2004 ganó un premio muy importante: el Nobel de la Paz.",
"2004 年，她得了一个很重要的奖：诺贝尔和平奖。",
"In 2004 she won a very important prize: the Nobel Peace Prize."
]
],
"q": [
"¿Por qué son importantes los árboles? Di tres razones.",
"树为什么重要？说三个理由。",
"Why are trees important? Give three reasons."
],
"pg": [
0,
1,
2,
4,
6,
7,
8,
9
],
"lv": "8 页"
},
{
"id": "0111zab",
"b": "0111",
"es": "¿Por qué los hipopótamos no tienen pelo?",
"zh": "为什么河马没有毛？",
"by": "文 Basilio Gimo, David Ker · 图 Carol Liddiment · 译 Karina Vásquez",
"cl": "A2",
"seg": [
[
"Un conejo paseaba por el río una mañana.",
"一天早上，一只兔子在河边散步。",
"A rabbit was walking by the river one morning."
],
[
"Allí estaba el hipopótamo. Entonces tenía un pelo largo y bonito.",
"河马也在那儿。那时候，他有一身又长又漂亮的毛。",
"The hippopotamus was there. Back then he had long, beautiful hair."
],
[
"El hipopótamo no vio al conejo y le pisó el pie.",
"河马没看见兔子，踩了他的脚。",
"The hippopotamus didn't see the rabbit and stepped on his foot."
],
[
"«Perdón, no te vi», dijo el hipopótamo. Pero el conejo no quiso escuchar.",
"“对不起，我没看见你。”河马说。可是兔子不想听。",
"“Sorry, I didn't see you,” said the hippopotamus. But the rabbit wouldn't listen."
],
[
"El conejo habló con el fuego: «Quema a ese animal, por favor».",
"兔子对火说：“请烧那个动物。”",
"The rabbit talked to the fire: “Burn that animal, please.”"
],
[
"El hipopótamo estaba comiendo hierba cuando llegó el fuego. ¡Perdió todo el pelo!",
"河马正在吃草，火就来了。他的毛全没了！",
"The hippopotamus was eating grass when the fire came. He lost all his hair!"
],
[
"Corrió al agua y lloró mucho.",
"他跑进水里，哭得很伤心。",
"He ran to the water and cried a lot."
],
[
"Desde ese día vive en el río, porque tiene miedo del fuego.",
"从那天起他就住在河里，因为他怕火。",
"Since that day he has lived in the river, because he's afraid of fire."
]
],
"q": [
"¿Fue justo el conejo? ¿Qué puede hacer un amigo cuando está enfadado?",
"兔子公平吗？生气的时候，朋友可以怎么做？",
"Was the rabbit fair? What can a friend do when they're angry?"
],
"pg": [
0,
1,
2,
3,
4,
5,
6,
7
],
"lv": "8 页"
},
{
"id": "0141zab",
"b": "0141",
"es": "El pollo y el milpiés",
"zh": "鸡和千足虫",
"by": "文 Winny Asara · 图 Magriet Brink · 译 Karina Vásquez",
"cl": "A2",
"seg": [
[
"El pollo y el milpiés eran amigos, pero los dos querían ser el mejor.",
"鸡和千足虫是朋友，但两个都想当第一。",
"The chicken and the millipede were friends, but they both wanted to be the best."
],
[
"Un día jugaron un partido de fútbol. El milpiés corría más rápido.",
"有一天，他们踢了一场足球赛。千足虫跑得更快。",
"One day they played a football match. The millipede ran faster."
],
[
"El pollo fue portero, pero no paró ningún balón.",
"鸡当守门员，可是一个球也没挡住。",
"The chicken was goalkeeper, but he didn't stop a single ball."
],
[
"¡Cinco a uno! El milpiés ganó el partido.",
"五比一！千足虫赢了比赛。",
"Five one! The millipede won the match."
],
[
"El milpiés se reía y el pollo estaba cada vez más enfadado.",
"千足虫哈哈笑，鸡越来越生气。",
"The millipede was laughing and the chicken was getting angrier and angrier."
],
[
"Entonces abrió la boca y se comió a su amigo. ¡Qué horror!",
"然后他张开嘴，把朋友吃了下去。太可怕了！",
"Then he opened his mouth and ate his friend. How awful!"
],
[
"La madre del milpiés oyó una voz: «¡Mamá, estoy aquí dentro!».",
"千足虫妈妈听到一个声音：“妈妈，我在里面！”",
"The millipede's mother heard a voice: “Mum, I'm in here!”"
],
[
"El milpiés usó su olor horrible y el pollo empezó a toser.",
"千足虫放出难闻的气味，鸡开始咳嗽。",
"The millipede used its horrible smell and the chicken started coughing."
],
[
"El milpiés salió y subió a un árbol con su madre. Desde entonces no juega con pollos.",
"千足虫出来了，和妈妈爬上了树。从那以后，他不再和鸡玩了。",
"The millipede came out and climbed a tree with his mother. Since then he doesn't play with chickens."
]
],
"q": [
"¿Te enfadas cuando pierdes? ¿Qué haces?",
"输的时候你会生气吗？你怎么办？",
"Do you get angry when you lose? What do you do?"
],
"pg": [
0,
1,
2,
3,
4,
5,
6,
8,
9
],
"lv": "9 页"
},
{
"id": "0243zab",
"b": "0243",
"es": "De vacaciones con la abuela",
"zh": "和奶奶一起过暑假",
"by": "文 Violet Otieno · 图 Catherine Groenewald · 译 Karina Vásquez",
"cl": "A2",
"seg": [
[
"Odongo y Apiyo viven en la ciudad. Hoy empiezan las vacaciones.",
"奥东戈和阿皮约住在城里。今天开始放假了。",
"Odongo and Apiyo live in the city. The holidays start today."
],
[
"Preparan sus maletas para ir al pueblo de la abuela.",
"他们收拾行李，要去奶奶的村子。",
"They pack their suitcases to go to Grandma's village."
],
[
"Viajan en coche con su padre. Ven montañas, árboles y animales.",
"他们和爸爸坐车去，看到高山、树木和动物。",
"They travel by car with their father. They see mountains, trees and animals."
],
[
"La abuela los espera debajo de un árbol. ¡Baila de alegría!",
"奶奶在树下等他们，高兴得跳起舞来！",
"Grandma is waiting for them under a tree. She dances for joy!"
],
[
"Los niños le dan sus regalos. «¡El mío primero!», dicen los dos.",
"孩子们把礼物给她。“先看我的！”两个人都说。",
"The children give her their presents. “Mine first!” they both say."
],
[
"Por el día juegan en el lago y por la noche duermen muy bien.",
"白天他们在湖里玩，晚上睡得很香。",
"During the day they play in the lake and at night they sleep very well."
],
[
"La abuela les enseña a cocinar arroz con pescado.",
"奶奶教他们做鱼和米饭。",
"Grandma teaches them to cook rice with fish."
],
[
"Un día van al mercado y ayudan a vender verduras.",
"有一天他们去市场，帮忙卖蔬菜。",
"One day they go to the market and help to sell vegetables."
],
[
"El último día están tristes. «Voy a esperaros aquí», dice la abuela.",
"最后一天他们很难过。“我会在这儿等你们。”奶奶说。",
"On the last day they're sad. “I'm going to wait for you here,” says Grandma."
],
[
"En el colegio cuentan todo a sus amigos: «¡Fueron las mejores vacaciones!».",
"在学校，他们把一切讲给朋友听：“这是最棒的假期！”",
"At school they tell their friends everything: “They were the best holidays!”"
]
],
"q": [
"¿Cuáles fueron tus mejores vacaciones? ¿Dónde fuiste?",
"你最棒的假期是哪次？你去了哪儿？",
"What were your best holidays? Where did you go?"
],
"pg": [
0,
1,
2,
3,
4,
5,
6,
8,
9,
10
],
"lv": "10 页"
},
{
"id": "pulpozab",
"b": "pulpo",
"es": "El pulpo, un genio del mar",
"zh": "章鱼，海里的天才",
"by": "本应用原创短文",
"cl": "A2",
"seg": [
[
"El pulpo es un animal muy especial. Tiene ocho brazos, tres corazones y la sangre azul.",
"章鱼是一种很特别的动物。它有八条腕足、三颗心脏，血是蓝色的。",
"The octopus is a very special animal. It has eight arms, three hearts and blue blood."
],
[
"No tiene huesos, así que puede entrar en sitios muy pequeños.",
"它没有骨头，所以能钻进很小的地方。",
"It has no bones, so it can get into very small places."
],
[
"Cuando tiene miedo, cambia de color. También puede echar tinta negra.",
"害怕的时候它会变颜色，还能喷出黑色的墨汁。",
"When it's scared, it changes colour. It can also squirt black ink."
],
[
"Come cangrejos y peces pequeños. Los busca por la noche.",
"它吃螃蟹和小鱼，晚上出来找。",
"It eats crabs and small fish. It looks for them at night."
],
[
"Es muy listo: ¡puede abrir un bote para coger la comida!",
"它很聪明：能打开罐子拿食物！",
"It's very clever: it can open a jar to get the food!"
]
],
"q": [
"¿Qué animal te parece más listo? ¿Por qué?",
"你觉得什么动物最聪明？为什么？",
"Which animal do you think is the cleverest? Why?"
],
"ic": "1F419",
"lv": "5 页"
},
{
"id": "lincezab",
"b": "lince",
"es": "El regreso del lince",
"zh": "猞猁回来了",
"by": "本应用原创短文",
"cl": "A2",
"seg": [
[
"El lince ibérico es más grande que un gato y más pequeño que un tigre.",
"伊比利亚猞猁比猫大，比老虎小。",
"The Iberian lynx is bigger than a cat and smaller than a tiger."
],
[
"Vive en el campo, en el sur de España y en Portugal.",
"它生活在西班牙南部和葡萄牙的野外。",
"It lives in the countryside, in the south of Spain and in Portugal."
],
[
"Duerme por el día y caza conejos por la noche.",
"它白天睡觉，晚上抓兔子。",
"It sleeps during the day and hunts rabbits at night."
],
[
"Hace veinte años había muy pocos linces. Los coches y las enfermedades eran un problema.",
"二十年前，猞猁非常少。汽车和疾病是大问题。",
"Twenty years ago there were very few lynxes. Cars and diseases were a problem."
],
[
"Mucha gente trabajó para ayudarlos. Hoy hay más de dos mil.",
"很多人努力帮助它们。今天有两千多只。",
"Many people worked to help them. Today there are more than two thousand."
]
],
"q": [
"¿Qué animales están en peligro en tu país?",
"你们国家有哪些动物有危险？",
"Which animals are in danger in your country?"
],
"ic": "1F43E",
"lv": "5 页"
},
{
"id": "abejaszab",
"b": "abejas",
"es": "El baile de las abejas",
"zh": "蜜蜂的舞蹈",
"by": "本应用原创短文",
"cl": "A2",
"seg": [
[
"En una colmena viven miles de abejas. Todas tienen un trabajo.",
"一个蜂巢里住着几千只蜜蜂，每只都有工作。",
"Thousands of bees live in a hive. They all have a job."
],
[
"La reina pone huevos. Otras abejas limpian la casa y cuidan a los bebés.",
"蜂后产卵，别的蜜蜂打扫房子、照顾宝宝。",
"The queen lays eggs. Other bees clean the house and look after the babies."
],
[
"Las abejas mayores salen a buscar flores.",
"年纪大的蜜蜂出去找花。",
"The older bees go out to look for flowers."
],
[
"Cuando encuentran un buen sitio, vuelven y bailan. El baile explica el camino.",
"找到好地方后，它们回来跳舞。舞蹈会说明怎么走。",
"When they find a good place, they go back and dance. The dance explains the way."
],
[
"Gracias a las abejas tenemos miel, manzanas, fresas y muchas flores.",
"多亏蜜蜂，我们才有蜂蜜、苹果、草莓和很多花。",
"Thanks to bees we have honey, apples, strawberries and lots of flowers."
]
],
"q": [
"¿Qué trabajos hay en tu casa? ¿Quién los hace?",
"你家有哪些家务？谁来做？",
"What jobs are there in your home? Who does them?"
],
"ic": "1F41D",
"lv": "5 页"
},
{
"id": "bostezozab",
"b": "bostezo",
"es": "¿Por qué se pegan los bostezos?",
"zh": "打哈欠为什么会传染？",
"by": "本应用原创短文",
"cl": "A2",
"seg": [
[
"Todos bostezamos: los niños, los mayores y también muchos animales.",
"我们都会打哈欠：孩子、大人，还有很多动物。",
"We all yawn: children, adults and many animals too."
],
[
"Los bebés bostezan antes de nacer.",
"宝宝出生前就会打哈欠。",
"Babies yawn before they're born."
],
[
"Bostezamos cuando tenemos sueño, pero también cuando estamos aburridos.",
"我们困的时候打哈欠，无聊的时候也打。",
"We yawn when we're sleepy, but also when we're bored."
],
[
"Si tu amigo bosteza, tú también vas a bostezar. ¡Es muy difícil no hacerlo!",
"如果你朋友打哈欠，你也会打。很难忍住！",
"If your friend yawns, you're going to yawn too. It's very hard not to!"
],
[
"Los científicos todavía estudian por qué pasa esto.",
"科学家还在研究为什么会这样。",
"Scientists are still studying why this happens."
]
],
"q": [
"¿Cuándo te aburres? ¿Qué haces entonces?",
"你什么时候会无聊？那时你做什么？",
"When do you get bored? What do you do then?"
],
"ic": "1F971",
"lv": "5 页"
},
{
"id": "cielozab",
"b": "cielo",
"es": "¿Por qué el cielo es azul?",
"zh": "天空为什么是蓝色的？",
"by": "本应用原创短文",
"cl": "A2",
"seg": [
[
"La luz del sol parece blanca, pero tiene muchos colores dentro.",
"阳光看起来是白色的，但里面有很多颜色。",
"Sunlight looks white, but it has many colours inside."
],
[
"Cuando llueve y hace sol, vemos el arcoíris: rojo, naranja, amarillo, verde, azul y violeta.",
"又下雨又出太阳时，我们会看到彩虹：红、橙、黄、绿、蓝、紫。",
"When it's raining and sunny, we see the rainbow: red, orange, yellow, green, blue and violet."
],
[
"La luz azul se mueve por todo el cielo. Por eso el cielo es azul.",
"蓝光在整个天空里跑来跑去，所以天空是蓝色的。",
"Blue light moves all over the sky. That's why the sky is blue."
],
[
"Por la tarde el sol está muy bajo, y vemos más el rojo.",
"傍晚太阳很低，我们看到更多红色。",
"In the evening the sun is very low, and we see more red."
],
[
"En la luna no hay aire. ¡Allí el cielo es siempre negro!",
"月球上没有空气，那里的天空永远是黑色的！",
"On the moon there's no air. There the sky is always black!"
]
],
"q": [
"¿Has visto un arcoíris? ¿Dónde estabas?",
"你见过彩虹吗？当时你在哪儿？",
"Have you ever seen a rainbow? Where were you?"
],
"ic": "1F308",
"lv": "5 页"
},
{
"id": "lunazab",
"b": "luna",
"es": "Huellas en la Luna",
"zh": "月球上的脚印",
"by": "本应用原创短文",
"cl": "A2",
"seg": [
[
"La primera persona llegó a la luna en 1969. Fue un viaje de cuatro días.",
"1969 年，第一个人登上了月球。那次旅程用了四天。",
"The first person reached the moon in 1969. It was a four-day trip."
],
[
"Los astronautas caminaron, saltaron y cogieron piedras.",
"宇航员在上面走路、跳跃、捡石头。",
"The astronauts walked, jumped and picked up rocks."
],
[
"En la luna pesas mucho menos que aquí. ¡Puedes saltar muy alto!",
"在月球上，你比在这里轻得多，可以跳得很高！",
"On the moon you weigh much less than here. You can jump very high!"
],
[
"Sus huellas todavía están allí, porque no hay viento ni lluvia.",
"他们的脚印现在还在，因为那里没有风也没有雨。",
"Their footprints are still there, because there's no wind or rain."
],
[
"Un día va a ir más gente. Quizás tú.",
"将来会有更多人去。也许就是你。",
"One day more people are going to go. Maybe you."
]
],
"q": [
"¿Qué llevarías en una maleta para ir a la luna?",
"去月球你会在箱子里带什么？",
"What would you take in a suitcase to go to the moon?"
],
"ic": "1F319",
"lv": "5 页"
},
{
"id": "cacaozab",
"b": "cacao",
"es": "El viaje del chocolate",
"zh": "巧克力的旅行",
"by": "本应用原创短文",
"cl": "A2",
"seg": [
[
"Hace muchos años, en México bebían chocolate, pero no era dulce.",
"很多年前，墨西哥人就喝巧克力，但那时不甜。",
"Many years ago, in Mexico people drank chocolate, but it wasn't sweet."
],
[
"El cacao era muy importante: ¡lo usaban como dinero!",
"可可非常重要，人们把它当钱用！",
"Cacao was very important: they used it as money!"
],
[
"Los españoles lo llevaron a España y le pusieron azúcar.",
"西班牙人把它带回西班牙，加了糖。",
"The Spanish took it to Spain and put sugar in it."
],
[
"Primero solo lo tomaban los ricos. Hoy lo come todo el mundo.",
"开始只有有钱人喝。今天大家都吃。",
"At first only rich people had it. Today everybody eats it."
],
[
"En invierno, muchas familias de Madrid desayunan chocolate con churros.",
"冬天，马德里很多家庭早餐吃巧克力配油条。",
"In winter, many families in Madrid have chocolate and churros for breakfast."
]
],
"q": [
"¿Qué bebes en invierno? ¿Y en verano?",
"冬天你喝什么？夏天呢？",
"What do you drink in winter? And in summer?"
],
"ic": "1F36B",
"lv": "5 页"
},
{
"id": "arabezab",
"b": "arabe",
"es": "Palabras viajeras",
"zh": "会旅行的单词",
"by": "本应用原创短文",
"cl": "A2",
"seg": [
[
"¿Sabes qué tienen en común el azúcar, la naranja y el arroz? ¡Sus nombres vienen del árabe!",
"你知道糖、橙子和大米有什么共同点吗？它们的名字都来自阿拉伯语！",
"Do you know what sugar, oranges and rice have in common? Their names come from Arabic!"
],
[
"Hace muchos siglos, en España vivía gente que hablaba árabe.",
"很多个世纪以前，西班牙住着说阿拉伯语的人。",
"Many centuries ago, people who spoke Arabic lived in Spain."
],
[
"Trajeron plantas nuevas, juegos y muchas palabras.",
"他们带来了新的植物、游戏和很多单词。",
"They brought new plants, games and many words."
],
[
"Algunas empiezan por «al», como almohada o alfombra.",
"有些以 al 开头，比如枕头和地毯。",
"Some begin with “al”, like almohada or alfombra."
],
[
"Hoy el español tiene también palabras del inglés: fútbol, champú o tableta.",
"今天西班牙语里也有来自英语的词：足球、洗发水、平板。",
"Today Spanish also has words from English: football, shampoo or tablet."
]
],
"q": [
"¿Qué palabras son iguales o parecidas en dos idiomas que hablas?",
"你会说的两种语言里，哪些词一样或很像？",
"Which words are the same or similar in two languages you speak?"
],
"ic": "1F4DC",
"lv": "5 页"
},
{
"id": "ajedrezzab",
"b": "ajedrez",
"es": "La reina que aprendió a correr",
"zh": "学会奔跑的王后",
"by": "本应用原创短文",
"cl": "A2",
"seg": [
[
"El ajedrez nació en la India hace más de mil años.",
"国际象棋一千多年前诞生在印度。",
"Chess was born in India more than a thousand years ago."
],
[
"Cada jugador tiene dieciséis piezas: un rey, una reina, torres, caballos y más.",
"每位棋手有十六个棋子：国王、王后、车、马等等。",
"Each player has sixteen pieces: a king, a queen, rooks, knights and more."
],
[
"Las piezas se mueven de formas diferentes. El caballo es el único que salta.",
"棋子走法不一样，只有马能跳。",
"The pieces move in different ways. The knight is the only one that jumps."
],
[
"Antes la reina era muy débil. En Valencia cambiaron las reglas y ahora es la más fuerte.",
"以前王后很弱。后来在瓦伦西亚改了规则，现在她最厉害。",
"Before, the queen was very weak. In Valencia they changed the rules and now she's the strongest."
],
[
"Cuando el rey no puede escapar, dices «jaque mate» y ganas.",
"国王逃不掉的时候，你说“将死”，就赢了。",
"When the king can't escape, you say “checkmate” and you win."
]
],
"q": [
"¿A qué juegos de mesa sabes jugar?",
"你会玩哪些桌上游戏？",
"What board games can you play?"
],
"ic": "265F",
"lv": "5 页"
},
{
"id": "volantezab",
"b": "volante",
"es": "El deporte más rápido",
"zh": "最快的运动",
"by": "本应用原创短文",
"cl": "A2",
"seg": [
[
"El bádminton es el deporte de raqueta más rápido del mundo.",
"羽毛球是世界上最快的球拍运动。",
"Badminton is the fastest racket sport in the world."
],
[
"Se juega dentro, porque el viento mueve mucho el volante.",
"要在室内打，因为风会把球吹跑。",
"It's played indoors, because the wind moves the shuttlecock a lot."
],
[
"El volante lleva dieciséis plumas y pesa muy poco: unos cinco gramos.",
"羽毛球有十六根羽毛，很轻，大约五克。",
"The shuttlecock has sixteen feathers and weighs very little: about five grams."
],
[
"Para ganar un juego necesitas veintiún puntos.",
"赢一局需要二十一分。",
"To win a game you need twenty-one points."
],
[
"Mucha gente juega en Asia, pero en España también hay una campeona olímpica: Carolina Marín.",
"亚洲很多人打羽毛球，不过西班牙也有一位奥运冠军：卡罗琳娜·马林。",
"Many people play in Asia, but Spain also has an Olympic champion: Carolina Marín."
]
],
"q": [
"¿Qué necesitas para tu deporte favorito?",
"你最喜欢的运动需要什么？",
"What do you need for your favourite sport?"
],
"ic": "1F3F8",
"lv": "5 页"
},
{
"id": "caminozab",
"b": "camino",
"es": "Siguiendo las flechas amarillas",
"zh": "跟着黄色箭头走",
"by": "本应用原创短文",
"cl": "A2",
"seg": [
[
"El Camino de Santiago es muy famoso. Termina en una ciudad del norte: Santiago de Compostela.",
"圣地亚哥之路很有名，终点是北部的一座城市：圣地亚哥-德孔波斯特拉。",
"The Camino de Santiago is very famous. It ends in a city in the north: Santiago de Compostela."
],
[
"Hay muchos caminos. El más conocido tiene casi ochocientos kilómetros.",
"有很多条路线，最有名的将近八百公里。",
"There are many routes. The best known is almost eight hundred kilometres long."
],
[
"Para no perderte, tienes que seguir las flechas amarillas.",
"要想不迷路，就得跟着黄色箭头走。",
"So as not to get lost, you have to follow the yellow arrows."
],
[
"La gente anda unas seis horas al día y duerme en albergues.",
"人们每天走大约六个小时，住在旅舍里。",
"People walk about six hours a day and sleep in hostels."
],
[
"Algunos van a pie, otros en bici y otros a caballo.",
"有人走路，有人骑车，还有人骑马。",
"Some go on foot, others by bike and others on horseback."
]
],
"q": [
"¿Cuál es el viaje más largo que has hecho?",
"你走过的最长的旅行是哪次？",
"What's the longest trip you've ever done?"
],
"ic": "1F97E",
"lv": "5 页"
},
{
"id": "gaudizab",
"b": "gaudi",
"es": "El arquitecto que copiaba a los árboles",
"zh": "向大树学习的建筑师",
"by": "本应用原创短文",
"cl": "A2",
"seg": [
[
"Antoni Gaudí nació en 1852. De pequeño estaba muchas veces enfermo.",
"安东尼·高迪出生于 1852 年，小时候经常生病。",
"Antoni Gaudí was born in 1852. As a child he was often ill."
],
[
"Como no podía correr, miraba las plantas y los animales.",
"因为不能跑，他就看植物和动物。",
"Since he couldn't run, he looked at plants and animals."
],
[
"De mayor hizo casas muy diferentes, con muchos colores y sin líneas rectas.",
"长大后他建了很特别的房子，有很多颜色，没有直线。",
"As an adult he made very different houses, with lots of colours and no straight lines."
],
[
"En Barcelona hizo un parque con bancos y un dragón de trozos de platos.",
"他在巴塞罗那建了一个公园，里面有长椅和一条用碎盘子做的龙。",
"In Barcelona he made a park with benches and a dragon made of pieces of plates."
],
[
"Su iglesia, la Sagrada Familia, empezó en 1882. ¡Más de un siglo de trabajo!",
"他的教堂圣家堂从 1882 年开始建造，用了一百多年！",
"His church, the Sagrada Familia, was started in 1882. More than a century of work!"
]
],
"q": [
"¿Cómo es el edificio más bonito de tu ciudad?",
"你们城市最漂亮的建筑是什么样的？",
"What's the most beautiful building in your city like?"
],
"ic": "26EA",
"lv": "5 页"
},
{
"id": "horariozab",
"b": "horario",
"es": "¿Por qué cenan tan tarde los españoles?",
"zh": "西班牙人为什么这么晚吃晚饭？",
"by": "本应用原创短文",
"cl": "A2",
"seg": [
[
"Me llamo Hugo y vivo en Madrid. Me levanto a las siete y media.",
"我叫 Hugo，住在马德里。我七点半起床。",
"My name is Hugo and I live in Madrid. I get up at half past seven."
],
[
"El colegio empieza a las nueve. A media mañana comemos un bocadillo pequeño.",
"学校九点开始。上午中间我们吃一个小三明治。",
"School starts at nine. In the middle of the morning we eat a small sandwich."
],
[
"Comemos a las dos: primero, segundo y postre. ¡Es la comida más grande del día!",
"两点吃午饭：头盘、主菜和甜点。这是一天里最丰盛的一餐！",
"We have lunch at two: starter, main course and dessert. It's the biggest meal of the day!"
],
[
"Por la tarde meriendo, hago los deberes y juego en el parque hasta las ocho.",
"下午我吃点心、做作业，在公园玩到八点。",
"In the afternoon I have a snack, do my homework and play in the park until eight."
],
[
"Cenamos a las nueve y me acuesto a las diez. Mi prima de Alemania dice que es muy tarde.",
"我们九点吃晚饭，我十点睡觉。我德国的表姐说太晚了。",
"We have dinner at nine and I go to bed at ten. My cousin from Germany says it's very late."
]
],
"q": [
"Cuenta tu día: desde que te levantas hasta que te acuestas.",
"讲讲你的一天：从起床到睡觉。",
"Tell me about your day: from when you get up until you go to bed."
],
"ic": "1F558",
"lv": "5 页"
},
{
"id": "cartazab",
"b": "carta",
"es": "Una carta desde Madrid",
"zh": "来自马德里的信",
"by": "本应用原创短文，人物为虚构",
"cl": "A2",
"seg": [
[
"¡Hola! ¿Cómo estás? Soy Lucía, tu amiga de Madrid. Te escribo desde mi habitación nueva.",
"你好！你好吗？我是你马德里的朋友 Lucía。我在新房间里给你写信。",
"Hi! How are you? I'm Lucía, your friend from Madrid. I'm writing to you from my new room."
],
[
"Hemos cambiado de casa. Ahora vivo cerca del parque y tengo una ventana muy grande.",
"我们搬家了。现在我住在公园附近，有一扇很大的窗户。",
"We've moved house. Now I live near the park and have a very big window."
],
[
"La semana pasada fuimos a la piscina con la clase. Pablo perdió el gorro y nos reímos mucho.",
"上个星期我们全班去游泳。Pablo 把泳帽弄丢了，我们笑坏了。",
"Last week we went to the pool with the class. Pablo lost his cap and we laughed a lot."
],
[
"Este verano voy a ir a la playa. ¿Y tú? ¿Vas a venir a España?",
"今年夏天我要去海边。你呢？你要来西班牙吗？",
"This summer I'm going to go to the beach. And you? Are you going to come to Spain?"
],
[
"Escríbeme pronto, por favor. Un abrazo muy fuerte, Lucía.",
"请快点给我写信。大大的拥抱，Lucía。",
"Write to me soon, please. A very big hug, Lucía."
]
],
"q": [
"Escribe a Lucía: ¿qué hiciste la semana pasada?",
"给 Lucía 写信：你上个星期做了什么？",
"Write to Lucía: what did you do last week?"
],
"ic": "1F48C",
"lv": "5 页"
},
{
"id": "sinmovilzab",
"b": "sinmovil",
"es": "Un día sin pantallas",
"zh": "没有屏幕的一天",
"by": "本应用原创短文",
"cl": "A2",
"seg": [
[
"Mi hermana me dijo: «Tú no puedes estar un día sin móvil». Yo dije: «¡Sí puedo!».",
"姐姐对我说：“你不可能一天不用手机。”我说：“我可以！”",
"My sister said to me: “You can't go a day without your phone.” I said: “Yes, I can!”"
],
[
"Por la mañana estaba muy nervioso. En el autobús miré por la ventana y vi cosas nuevas.",
"早上我很不自在。在公交车上我看着窗外，发现了新东西。",
"In the morning I was very nervous. On the bus I looked out of the window and saw new things."
],
[
"En el recreo jugué con mis compañeros. Fue muy divertido.",
"课间我和同学们玩，很开心。",
"At break time I played with my classmates. It was great fun."
],
[
"Por la tarde jugué a las cartas con mi abuelo. ¡Me ganó tres veces!",
"下午我和爷爷打牌。他赢了我三次！",
"In the afternoon I played cards with my grandfather. He beat me three times!"
],
[
"Por la noche cogí el móvil. Tenía muchos mensajes, pero solo uno era importante.",
"晚上我拿起手机。有很多消息，但只有一条是重要的。",
"In the evening I picked up my phone. I had lots of messages, but only one was important."
]
],
"q": [
"¿Qué hiciste ayer sin pantallas?",
"昨天不看屏幕的时候你做了什么？",
"What did you do yesterday without screens?"
],
"ic": "1F4F5",
"lv": "5 页"
},
{
"id": "ladronzab",
"b": "ladron",
"es": "El ladrón de bocadillos",
"zh": "三明治小偷",
"by": "本应用原创短文，人物为虚构",
"cl": "A2",
"seg": [
[
"Esta semana ha pasado algo raro en mi clase. El lunes desapareció el bocadillo de Marta.",
"这个星期班上发生了怪事。星期一，Marta 的三明治不见了。",
"Something strange has happened in my class this week. On Monday Marta's sandwich disappeared."
],
[
"El martes desapareció el de Pablo y el miércoles, el mío. ¿Quién era el ladrón?",
"星期二是 Pablo 的，星期三是我的。谁是小偷？",
"On Tuesday Pablo's disappeared, and on Wednesday, mine. Who was the thief?"
],
[
"Buscamos pistas. Había pan en el suelo y la ventana estaba abierta.",
"我们找线索。地上有面包屑，窗户开着。",
"We looked for clues. There was bread on the floor and the window was open."
],
[
"El jueves pusimos un bocadillo en la mesa y nos escondimos en el armario.",
"星期四，我们在桌上放了一个三明治，躲进柜子里。",
"On Thursday we put a sandwich on the table and hid in the cupboard."
],
[
"¡Entró un gato naranja! Cogió el bocadillo y salió al jardín.",
"进来了一只橘猫！它叼起三明治，去了花园。",
"An orange cat came in! It took the sandwich and went out to the garden."
],
[
"Allí tenía cuatro gatitos muy pequeños. Desde ese día, siempre traemos comida para ellos.",
"那儿有四只很小的小猫。从那天起，我们总是给它们带吃的。",
"There it had four tiny kittens. Since that day, we always bring food for them."
]
],
"q": [
"¿Has encontrado un animal en la calle? ¿Qué hiciste?",
"你在街上遇到过小动物吗？你怎么做的？",
"Have you ever found an animal in the street? What did you do?"
],
"ic": "1F575",
"lv": "6 页"
},
{
"id": "0158zac",
"b": "0158",
"es": "La gallina y el águila",
"zh": "母鸡和老鹰",
"by": "文 Ann Nduku · 图 Wiehan de Jager · 译 Karina Vásquez / Vicky Liu",
"cl": "B2",
"seg": [
[
"Cuentan que, hace muchísimo tiempo, la gallina y el águila eran inseparables, a pesar de que ninguna de las dos sabía volar.",
"相传很久很久以前，母鸡和老鹰形影不离，尽管她们俩都不会飞。",
"They say that, a very long time ago, the hen and the eagle were inseparable, even though neither of them could fly."
],
[
"Un año en que la comida escaseaba, el águila tuvo que recorrer una distancia enorme y volvió agotada. «Tiene que haber una manera más cómoda de viajar», suspiró.",
"有一年食物很缺，老鹰不得不走很远的路，回来时筋疲力尽。“一定有更轻松的出行办法。”她叹了口气。",
"One year when food was scarce, the eagle had to cover a huge distance and came back exhausted. “There must be a more comfortable way to travel,” she sighed."
],
[
"Fue entonces cuando a la gallina se le ocurrió que, si juntaban las plumas que se les caían a sus amigas, quizá podrían fabricarse unas alas.",
"就在那时，母鸡想到：要是把朋友们掉的羽毛收集起来，也许能做出翅膀。",
"That was when it occurred to the hen that, if they gathered the feathers their friends had shed, perhaps they could make themselves wings."
],
[
"Como era la única que tenía una aguja, el águila cosió primero las suyas y se elevó por encima de las nubes. La gallina, cansada de coser, lo dejó para más tarde.",
"因为只有老鹰有针，她先缝好自己的翅膀，飞到了云上。母鸡缝累了，就把活儿留到以后。",
"As she was the only one with a needle, the eagle sewed hers first and rose above the clouds. The hen, tired of sewing, left it for later."
],
[
"La aguja pasó de mano en mano y, en poco tiempo, no quedó pájaro que no supiera volar.",
"那根针传来传去，没过多久，就没有哪只鸟不会飞了。",
"The needle was passed around and, before long, there was no bird left that couldn't fly."
],
[
"Hasta que un día los pollitos la perdieron jugando. «Si no la encontráis antes de mañana», advirtió el águila, «me llevaré a uno de vosotros».",
"直到有一天，小鸡们玩耍时把它弄丢了。“如果明天之前找不到，”老鹰警告说，“我就带走你们中的一个。”",
"Until one day the chicks lost it while playing. “If you don't find it before tomorrow,” warned the eagle, “I'll take one of you away.”"
],
[
"Por mucho que escarbó, la gallina jamás dio con ella. De ahí que todavía remueva la tierra y avise a sus hijos en cuanto ve una sombra en el cielo.",
"母鸡怎么刨也没找到。所以她至今还在翻土，一看见天上有影子就提醒孩子们。",
"However much she scratched, the hen never found it. That's why she still turns over the soil and warns her children as soon as she sees a shadow in the sky."
]
],
"q": [
"¿Fue justo el castigo del águila? ¿Qué habrías hecho tú en su lugar?",
"老鹰的惩罚公平吗？换作你会怎么做？",
"Was the eagle's punishment fair? What would you have done in her place?"
],
"pg": [
0,
1,
2,
3,
4,
7,
8
],
"lv": "7 页"
},
{
"id": "0294zac",
"b": "0294",
"es": "Los plátanos de mi abuela",
"zh": "奶奶的香蕉",
"by": "文 Ursula Nafula · 图 Catherine Groenewald · 译 Karina Vásquez / Vicky Liu",
"cl": "B2",
"seg": [
[
"El huerto de mi abuela era maravilloso, pero lo que más me gustaba eran sus plátanos. Aunque ella tenía muchos nietos, yo sospechaba que era su preferida.",
"奶奶的菜园棒极了，但我最喜欢的是她的香蕉。虽然她有很多孙子孙女，我暗自觉得自己是她最疼的那个。",
"My grandmother's garden was wonderful, but what I liked best were her bananas. Although she had many grandchildren, I suspected I was her favourite."
],
[
"Una tarde me la encontré colocando hojas en una cesta enorme. Cuando le pregunté para qué servía, se limitó a contestar: «Es mi cesta mágica».",
"一天下午，我碰见她往一个大篮子里铺叶子。我问那是做什么用的，她只回答：“这是我的神奇篮子。”",
"One afternoon I found her arranging leaves in a huge basket. When I asked what it was for, she just answered: “It's my magic basket.”"
],
[
"Me moría de curiosidad, pero en cuanto me acerqué me mandó a por agua. Estaba claro que no quería que descubriera su secreto.",
"我好奇得要命，可我一靠近，她就打发我去打水。显然她不想让我发现她的秘密。",
"I was dying of curiosity, but as soon as I came close she sent me for water. Clearly she didn't want me to discover her secret."
],
[
"Dos días más tarde, aprovechando que ella no estaba, me colé en su habitación. El olor me guio hasta la cesta: ¡dentro maduraban los plátanos!",
"两天后，我趁她不在，溜进她的房间。香味把我引到篮子前：香蕉正在里面变熟！",
"Two days later, taking advantage of her absence, I slipped into her room. The smell led me to the basket: inside, the bananas were ripening!"
],
[
"Cogí uno, convencida de que no lo notaría. Era el plátano más dulce que había probado nunca, así que al día siguiente volví a por más.",
"我拿了一根，以为她不会发现。那是我吃过最甜的香蕉，所以第二天我又回去拿。",
"I took one, convinced she wouldn't notice. It was the sweetest banana I'd ever tasted, so the next day I went back for more."
],
[
"El día del mercado, por más prisa que me daba en ayudarla, no fui capaz de mirarla a los ojos. Ella sabía perfectamente lo que había pasado.",
"赶集那天，不管我多殷勤地帮忙，都不敢看她的眼睛。她完全知道发生了什么。",
"On market day, however quickly I rushed to help her, I couldn't look her in the eye. She knew perfectly well what had happened."
],
[
"Aquella noche confesé. Esperaba un castigo, pero lo que más me dolió fue su silencio. Desde entonces prefiero pedir las cosas a tener que ocultarlas.",
"那天晚上我承认了。我以为会受罚，但最让我难受的是她的沉默。从那以后，我宁愿开口要，也不愿意偷偷藏着。",
"That night I confessed. I was expecting a punishment, but what hurt most was her silence. Since then I'd rather ask for things than have to hide them."
]
],
"q": [
"¿Por qué a veces duele más el silencio que un castigo?",
"为什么有时候沉默比惩罚更让人难受？",
"Why does silence sometimes hurt more than a punishment?"
],
"pg": [
0,
1,
2,
4,
5,
6,
9
],
"lv": "7 页"
},
{
"id": "0004zac",
"b": "0004",
"es": "La cabra, el perro y la vaca",
"zh": "山羊、小狗和奶牛",
"by": "文 Fabian Wakholi · 图 Marleen Visser, Ingrid Schechter · 译 Karina Vásquez",
"cl": "B2",
"seg": [
[
"Hace años, una cabra, un perro y una vaca compartieron un taxi. Ninguno se imaginaba que aquel viaje iba a cambiar las costumbres de sus familias para siempre.",
"多年前，一只山羊、一只狗和一头奶牛合坐了一辆出租车。谁都没想到，那次旅行会永远改变他们家族的习惯。",
"Years ago, a goat, a dog and a cow shared a taxi. None of them imagined that the trip would change their families' habits for ever."
],
[
"Al llegar, el conductor les pidió que le pagaran. La vaca, que llevaba el dinero preparado, abonó su parte sin rechistar.",
"到达后，司机请他们付钱。奶牛早就准备好了钱，二话不说付了自己那份。",
"On arrival, the driver asked them to pay. The cow, who had her money ready, paid her share without a murmur."
],
[
"El perro solo tenía un billete grande, de modo que se quedó esperando a que le devolvieran lo que sobraba.",
"小狗只有一张大钞票，于是在那儿等着找零。",
"The dog only had a large note, so he stood waiting to be given his change."
],
[
"La cabra, en cambio, no había avisado de que no tenía ni un céntimo. En cuanto se abrió la puerta, echó a correr como si la persiguiera un león.",
"山羊却没有事先说自己身无分文。门一开，她就跑了，好像后面有狮子追她。",
"The goat, on the other hand, hadn't mentioned that she didn't have a penny. As soon as the door opened, she ran off as if a lion were chasing her."
],
[
"Furioso, el conductor arrancó sin acordarse del cambio. Desde entonces, los perros persiguen los coches con la esperanza de recuperar lo que es suyo.",
"司机气坏了，开车就走，忘了找零。从那以后，狗就追着汽车跑，希望要回属于自己的钱。",
"Furious, the driver drove off without remembering the change. Since then, dogs chase cars in the hope of getting back what's theirs."
],
[
"¿Y las vacas? Cruzan la carretera con toda la calma del mundo. Al fin y al cabo, quien no debe nada no tiene por qué huir.",
"那奶牛呢？她们过马路时悠闲得很。毕竟，不欠账的人没必要逃跑。",
"And the cows? They cross the road as calmly as can be. After all, those who owe nothing have no reason to run away."
]
],
"q": [
"Inventa otra historia que explique por qué un animal se comporta como lo hace.",
"编一个故事，解释某种动物为什么会有那样的习惯。",
"Make up another story that explains why an animal behaves the way it does."
],
"pg": [
0,
1,
2,
3,
5,
7
],
"lv": "6 页"
},
{
"id": "0095zac",
"b": "0095",
"es": "¡Zama es genial!",
"zh": "赞玛很棒！",
"by": "文 Michael Oguttu · 图 Vusi Malindi · 译 Karina Vásquez",
"cl": "B2",
"seg": [
[
"Dicen que madrugar es de valientes. Yo, desde luego, me despierto antes de que suene ningún despertador, mientras mi hermano sigue durmiendo como un tronco.",
"都说早起的人勇敢。反正我总在闹钟响之前醒来，而弟弟还睡得像木头一样。",
"They say that getting up early takes courage. I, for one, wake up before any alarm goes off, while my brother is still sleeping like a log."
],
[
"Me encanta ser quien deja entrar la primera luz del día. «No sé qué haríamos sin ti», me dice siempre mi madre.",
"我喜欢由我来迎进第一缕阳光。妈妈总对我说：“没有你，我们可怎么办。”",
"I love being the one who lets in the first light of day. “I don't know what we'd do without you,” my mother always says."
],
[
"Hace tiempo que nadie tiene que recordarme que me lave ni que me peine. Eso sí, el agua está tan fría que se me escapa algún grito.",
"早就不用别人提醒我洗脸梳头了。不过水太凉，我有时会叫出声来。",
"It's been a long time since anyone had to remind me to wash or comb my hair. Mind you, the water's so cold that I let out the odd shriek."
],
[
"Antes de desayunar doy los buenos días a toda la familia. Mi abuelo asegura que, si no lo hiciera, el día no empezaría bien.",
"早餐前我向全家人问好。爷爷说，要是我没问好，这一天就开始得不好。",
"Before breakfast I say good morning to the whole family. My grandfather insists that, if I didn't, the day wouldn't start well."
],
[
"Elegir la ropa me lleva más tiempo del que me gustaría reconocer, pero al menos ya no me abrocho mal los botones.",
"挑衣服花的时间，比我愿意承认的要多，不过至少我不再扣错扣子了。",
"Choosing my clothes takes me longer than I'd like to admit, but at least I no longer do my buttons up wrong."
],
[
"De camino al colegio le cuento a mi hermano historias inventadas para que se le pase el sueño. Cuanto más absurdas son, mejor funcionan.",
"上学路上，我给弟弟讲自己编的故事，让他清醒。越荒唐，越管用。",
"On the way to school I tell my brother made-up stories to wake him up. The more absurd they are, the better they work."
],
[
"En clase intento hacerlo todo lo mejor posible. Aun así, confieso que el momento que espero con más ganas es el recreo.",
"上课时我尽力做到最好。不过我承认，我最盼望的还是课间。",
"In class I try to do everything as well as I can. Even so, I confess that the moment I most look forward to is break time."
]
],
"q": [
"¿Crees que es importante tener una rutina? ¿Qué cambiarías de la tuya?",
"你觉得有固定的作息重要吗？你想改变自己作息中的什么？",
"Do you think it's important to have a routine? What would you change about yours?"
],
"pg": [
0,
1,
3,
4,
5,
7,
9
],
"lv": "7 页"
},
{
"id": "0296zac",
"b": "0296",
"es": "Tom, el vendedor de plátanos",
"zh": "卖香蕉的汤姆",
"by": "文 Humphreys Odunga · 图 Zablon Alex Nguku · 译 Karina Vásquez",
"cl": "B2",
"seg": [
[
"Tom había recogido los plátanos cuando todavía estaban verdes y había esperado con paciencia a que maduraran. Ahora no podían tener mejor aspecto.",
"汤姆在香蕉还青的时候就摘了下来，耐心等它们变熟。现在它们的样子好得不能再好了。",
"Tom had picked the bananas while they were still green and had waited patiently for them to ripen. Now they couldn't look better."
],
[
"Con la cesta sobre la cabeza, salió hacia el mercado calculando cuánto ganaría si lograba venderlos todos.",
"他把篮子顶在头上，往市场走去，一路算着要是全卖掉能赚多少。",
"With the basket on his head, he set off for the market, working out how much he'd earn if he managed to sell them all."
],
[
"Sin embargo, la gente pasaba de largo como si fuera invisible. Unos buscaban tomates; otros, simplemente, iban con prisa.",
"可是人们径直走过，好像看不见他。有的要买番茄，有的只是赶时间。",
"However, people walked straight past as if he were invisible. Some were looking for tomatoes; others were simply in a hurry."
],
[
"En vez de rendirse, Tom pensó que quizá el problema no fueran los plátanos, sino que nadie sabía lo buenos que estaban. Así que empezó a gritar más alto que nadie.",
"汤姆没有放弃。他想，问题也许不在香蕉，而在没人知道它们有多好吃。于是他喊得比谁都响。",
"Instead of giving up, Tom thought that perhaps the problem wasn't the bananas, but that nobody knew how good they were. So he began to shout louder than anyone."
],
[
"Una mujer se detuvo, examinó la cesta y frunció el ceño. «Pruebe uno, y si no le gusta, no me debe nada», le propuso él.",
"一位妇女停下来，看了看篮子，皱起眉头。“您尝一根，不喜欢就不用给钱。”他提议。",
"A woman stopped, examined the basket and frowned. “Try one, and if you don't like it, you owe me nothing,” he suggested."
],
[
"Bastó con que ella sonriera para que se formara una cola. Antes del mediodía no le quedaba ni uno.",
"她一笑，马上就排起了队。不到中午，香蕉一根不剩。",
"All it took was her smile for a queue to form. Before midday he didn't have a single one left."
],
[
"De vuelta a casa, con el jabón, el pan y el azúcar, Tom ya le daba vueltas a una idea: ¿y si la próxima vez llevara también zumo?",
"回家的路上，汤姆带着肥皂、面包和糖，心里已经在琢磨：下次要不要也带上果汁？",
"On the way home, with the soap, bread and sugar, Tom was already turning over an idea: what if he brought juice too next time?"
]
],
"q": [
"¿Qué estrategia usarías para vender algo que nadie quiere?",
"你会用什么办法去卖一样没人想要的东西？",
"What strategy would you use to sell something nobody wants?"
],
"pg": [
0,
1,
2,
4,
5,
6,
8
],
"lv": "7 页"
},
{
"id": "0006zac",
"b": "0006",
"es": "Anansi y la sabiduría",
"zh": "阿南西和智慧",
"by": "加纳民间故事 · 图 Wiehan de Jager · 译 Felipe Bañados Schwerter",
"cl": "B2",
"seg": [
[
"En un principio, los seres humanos no sabían ni cultivar la tierra ni tejer. Toda la sabiduría del mundo la guardaba Nyame, el dios del cielo, en una vasija de barro.",
"起初，人类既不会种地，也不会织布。世上所有的智慧，都被天神尼亚美藏在一个陶罐里。",
"In the beginning, human beings knew neither how to farm the land nor how to weave. All the wisdom in the world was kept by Nyame, the sky god, in a clay pot."
],
[
"Un buen día decidió entregársela a Anansi, la araña. Cada vez que él se asomaba al interior, aprendía algo que lo dejaba con la boca abierta.",
"有一天，他决定把罐子交给蜘蛛阿南西。阿南西每往里看一次，都会学到让他目瞪口呆的东西。",
"One fine day he decided to hand it over to Anansi, the spider. Every time he peered inside, he learned something that left him open-mouthed."
],
[
"Pero la avaricia pudo más que él. «Si la escondo en lo alto del árbol, nadie más podrá aprovecharla», se dijo, y se la ató a la barriga.",
"可是贪心战胜了他。“如果我把它藏在树顶，别人就用不上了。”他自言自语，把罐子绑在肚子上。",
"But greed got the better of him. “If I hide it at the top of the tree, nobody else will be able to use it,” he told himself, and tied it to his belly."
],
[
"La vasija le golpeaba las rodillas y no había manera de subir. Su hijo, que lo observaba desde abajo, le preguntó: «¿No sería más fácil si te la ataras a la espalda?».",
"罐子老撞他的膝盖，怎么也爬不上去。儿子在下面看着，问他：“绑在背上不是更容易吗？”",
"The pot kept banging his knees and there was no way to climb. His son, who was watching from below, asked: “Wouldn't it be easier if you tied it to your back?”"
],
[
"En un instante estaba arriba. Sin embargo, en lugar de alegrarse, comprendió algo muy incómodo: teniendo toda la sabiduría, había necesitado el consejo de un niño.",
"他一下子就到了树顶。可他没有高兴，反而明白了一件很不自在的事：他拥有全部智慧，却还需要一个孩子的建议。",
"In an instant he was at the top. However, instead of being pleased, he realised something very uncomfortable: with all the wisdom, he had needed a child's advice."
],
[
"De pura rabia la lanzó al suelo, donde se hizo añicos. Y así fue como la sabiduría se repartió: nadie la tiene toda, pero todos tenemos un pedacito.",
"他一气之下把罐子扔到地上，摔得粉碎。智慧就这样分散开来：没有人拥有全部，但人人都有一小块。",
"Out of sheer rage he threw it to the ground, where it smashed to pieces. And that's how wisdom was shared out: nobody has it all, but we all have a little piece."
]
],
"q": [
"¿Qué sabes tú que podrías enseñar a un adulto?",
"你知道什么，可以教给一个大人？",
"What do you know that you could teach an adult?"
],
"pg": [
0,
1,
2,
3,
4,
5
],
"lv": "6 页"
},
{
"id": "0027zac",
"b": "0027",
"es": "La decisión",
"zh": "决定",
"by": "文 Ursula Nafula · 图 Vusi Malindi · 译 Karina Vásquez",
"cl": "B2",
"seg": [
[
"Durante años, los vecinos de mi pueblo nos quejamos de lo mismo: de las colas para conseguir agua y de la basura que nadie recogía.",
"很多年来，我们村的人一直抱怨同样的事：打水要排队，垃圾没人收。",
"For years, the people in my village complained about the same things: the queues for water and the rubbish nobody collected."
],
[
"Cada uno esperaba que lo resolviera otro. Mientras tanto, el viento repartía bolsas y papeles por todas partes.",
"每个人都等着别人来解决。与此同时，风把袋子和纸片吹得到处都是。",
"Everyone was waiting for someone else to sort it out. Meanwhile, the wind scattered bags and papers everywhere."
],
[
"La situación se volvió insostenible el día en que del único grifo no salió ni una gota.",
"直到有一天，唯一的水龙头一滴水也不出，情况再也撑不下去了。",
"The situation became impossible the day the only tap didn't give a single drop."
],
[
"Entonces mi padre fue de puerta en puerta para convocar una reunión. Muchos le dijeron que no serviría de nada, pero vinieron igualmente.",
"于是我爸爸挨家挨户去召集开会。很多人说没用，不过还是来了。",
"So my father went from door to door to call a meeting. Many told him it would be no use, but they came anyway."
],
[
"Bajo el árbol grande, todos hablaban a la vez hasta que alguien pidió la palabra. Era Juma, que apenas tenía ocho años.",
"在大树下，大家七嘴八舌，直到有人要求发言。是 Juma，他才八岁。",
"Under the big tree, everyone was talking at once until someone asked to speak. It was Juma, who was barely eight."
],
[
"«Yo no puedo hacer un pozo, pero sí limpiar», dijo. Se hizo un silencio largo. De pronto, a los mayores ya no les quedaban excusas.",
"“我不会挖井，但我可以打扫。”他说。大家沉默了很久。突然，大人们再也没有借口了。",
"“I can't dig a well, but I can clean,” he said. There was a long silence. Suddenly, the adults had no excuses left."
],
[
"Una vecina propuso que las mujeres se encargaran de un huerto; los hombres se comprometieron a excavar el pozo antes de que acabara el mes.",
"一位邻居提议由妇女们负责菜园；男人们答应在月底前挖好井。",
"One neighbour suggested that the women take charge of a garden; the men promised to dig the well before the end of the month."
],
[
"No voy a decir que ahora todo sea perfecto. Pero cuando algo se estropea, ya nadie pregunta quién lo va a arreglar, sino a qué hora quedamos.",
"我不会说现在一切都完美。但有东西坏了的时候，没人再问谁来修，而是问几点集合。",
"I won't say everything's perfect now. But when something breaks, nobody asks who's going to fix it any more; they ask what time we're meeting."
]
],
"q": [
"¿De qué se queja la gente en tu barrio? ¿Quién podría dar el primer paso?",
"你们小区的人抱怨什么？谁可以迈出第一步？",
"What do people complain about in your neighbourhood? Who could take the first step?"
],
"pg": [
0,
2,
3,
4,
5,
6,
7,
8
],
"lv": "8 页"
},
{
"id": "0066zac",
"b": "0066",
"es": "Nozibele y los tres pelos",
"zh": "诺孜贝儿和三根头发",
"by": "文 Tessa Welch · 图 Wiehan de Jager · 译 Karina Vásquez",
"cl": "B2",
"seg": [
[
"Nozibele y sus dos amigas se habían pasado la tarde en el río, sin darse cuenta de lo tarde que se estaba haciendo.",
"诺孜贝儿和两个朋友在河边玩了一下午，没注意天色已晚。",
"Nozibele and her two friends had spent the afternoon at the river without noticing how late it was getting."
],
[
"Ya casi habían llegado al pueblo cuando se llevó la mano al cuello. ¡Se había dejado el collar! Les rogó que la acompañaran, pero ellas prefirieron no arriesgarse.",
"快到村子时，她摸了摸脖子。项链落下了！她求朋友陪她去，可她们不想冒险。",
"They had almost reached the village when she put her hand to her neck. She had left her necklace behind! She begged them to go with her, but they preferred not to risk it."
],
[
"Lo encontró, sí, pero la noche se le echó encima. A lo lejos distinguió la luz de una cabaña y llamó, convencida de que allí la ayudarían.",
"项链是找到了，可夜幕也降临了。她远远看见一间小屋的灯光，就去敲门，以为那里有人会帮她。",
"She did find it, but night closed in on her. In the distance she made out the light of a hut and knocked, convinced that they would help her there."
],
[
"Cuál fue su sorpresa cuando le abrió un perro que hablaba. «Prepárame la cena», le ordenó, «y no se te ocurra escapar».",
"让她吃惊的是，开门的是一只会说话的狗。“给我做晚饭，”它命令道，“别想逃跑。”",
"Imagine her surprise when a talking dog opened the door. “Make my dinner,” it ordered, “and don't even think of running away.”"
],
[
"Los días pasaban, y Nozibele obedecía sin protestar. Pero mientras barría, no dejaba de pensar en cómo salir de allí.",
"日子一天天过去，诺孜贝儿乖乖听话。可她一边扫地，一边不停地想怎么离开。",
"The days went by, and Nozibele obeyed without protest. But while she swept, she never stopped thinking about how to get out."
],
[
"Por fin, una mañana el perro se fue a visitar a unos amigos. Ella se arrancó tres pelos y los escondió: uno bajo la cama, otro tras la puerta y otro en el corral.",
"终于有一天早上，狗出门去看朋友。她拔下三根头发藏起来：一根在床下，一根在门后，一根在院子里。",
"At last, one morning the dog went to visit some friends. She pulled out three hairs and hid them: one under the bed, one behind the door and one in the yard."
],
[
"Cuando el perro volvió y la llamó, los pelos fueron respondiendo por turnos. Para cuando descubrió el engaño, Nozibele le llevaba ya una gran ventaja.",
"狗回来叫她时，头发一根接一根地回答。等它发现上当，诺孜贝儿已经跑出很远了。",
"When the dog returned and called her, the hairs answered one after another. By the time it discovered the trick, Nozibele already had a big head start."
],
[
"La persiguió hasta la aldea, pero allí la esperaban sus hermanos. Dicen que el perro huyó, y que ella jamás volvió a quitarse el collar para nadar.",
"它一直追到村里，可她的哥哥们正等在那儿。据说狗逃走了，而她游泳时再也没有摘过项链。",
"It chased her to the village, but there her brothers were waiting. They say the dog fled, and that she never again took off her necklace to swim."
]
],
"q": [
"¿Hicieron bien sus amigas en no acompañarla? ¿Qué habrías hecho tú?",
"朋友们不陪她去，做得对吗？你会怎么做？",
"Were her friends right not to go with her? What would you have done?"
],
"pg": [
0,
2,
3,
4,
5,
7,
8,
9
],
"lv": "8 页"
},
{
"id": "0072zac",
"b": "0072",
"es": "La venganza del pájaro de la miel",
"zh": "指蜜鸟的复仇",
"by": "祖鲁民间故事 · 图 Wiehan de Jager · 译 Karina Vásquez",
"cl": "B2",
"seg": [
[
"Hay pájaros que cantan para presumir; Ngede, en cambio, canta para guiar. Si alguien sabe escucharlo, lo conduce hasta la miel, siempre que después la comparta.",
"有的鸟唱歌是为了炫耀，恩格德唱歌却是为了带路。谁懂得听，它就把谁带到蜂蜜那儿，只要事后分它一份。",
"Some birds sing to show off; Ngede, however, sings to guide. If anyone knows how to listen, it leads them to honey, provided they share it afterwards."
],
[
"Gingile, un joven cazador, lo sabía de sobra. Por eso, en cuanto oyó su canto, dejó lo que estaba haciendo y lo siguió entre los árboles.",
"年轻的猎人金吉勒对此再清楚不过。所以一听到它的歌声，他就放下手里的事，跟着它穿过树林。",
"Gingile, a young hunter, knew this full well. So as soon as he heard its song, he dropped what he was doing and followed it through the trees."
],
[
"Al dar con el panal, encendió un fuego para que el humo adormeciera a las abejas y trepó con un palo entre los dientes.",
"找到蜂巢后，他生了火，用烟把蜜蜂熏得昏昏沉沉，咬着木棍爬上树。",
"When he found the honeycomb, he lit a fire so the smoke would make the bees drowsy and climbed up with a stick between his teeth."
],
[
"Bajó cargado de miel y con algún que otro picotazo. Ngede revoloteaba a su alrededor, esperando que le dejara al menos un trocito.",
"他带着满满的蜂蜜下来，也被蜇了几下。恩格德在他身边飞来飞去，等着他至少留一小块。",
"He came down loaded with honey and with the odd sting. Ngede fluttered around him, waiting for him to leave at least a little piece."
],
[
"«¿Por qué iba a darte nada, si todo el trabajo lo he hecho yo?», se burló Gingile, y se marchó chupándose los dedos.",
"“活儿都是我干的，凭什么给你？”金吉勒嘲笑道，舔着手指走了。",
"“Why should I give you anything, when I did all the work?” mocked Gingile, and he left licking his fingers."
],
[
"Semanas más tarde volvió a oír aquel canto inconfundible. Ni siquiera se le pasó por la cabeza que el pájaro pudiera guardarle rencor.",
"几个星期后，他又听到了那熟悉的歌声。他压根没想到，小鸟会记仇。",
"Weeks later he heard that unmistakable song again. It didn't even cross his mind that the bird might bear him a grudge."
],
[
"Trepó deprisa, preguntándose por qué no se oía ningún zumbido. Lo que encontró no fueron abejas, sino los ojos amarillos de un leopardo al que acababa de despertar.",
"他飞快地爬上去，纳闷怎么听不到嗡嗡声。他看到的不是蜜蜂，而是一双黄眼睛：一只刚被他吵醒的豹子。",
"He climbed quickly, wondering why there was no buzzing to be heard. What he found was not bees, but the yellow eyes of a leopard he had just woken up."
],
[
"Escapó de milagro. Desde aquel día, en su familia nadie prueba la miel sin apartar antes la parte más grande para el pájaro.",
"他奇迹般地逃脱了。从那天起，他们家没有人在给小鸟留出最大一份之前先尝蜂蜜。",
"He escaped by a miracle. Since that day, nobody in his family tastes honey without first setting aside the biggest share for the bird."
]
],
"q": [
"¿Fue justa la venganza del pájaro o se pasó? Defiende tu opinión.",
"小鸟的报复合理还是过分？为你的看法辩护。",
"Was the bird's revenge fair or did it go too far? Defend your opinion."
],
"pg": [
0,
1,
2,
3,
5,
6,
7,
8
],
"lv": "8 页"
},
{
"id": "0089zac",
"b": "0089",
"es": "Khalai habla con las plantas",
"zh": "和植物聊天的卡莱",
"by": "文 Ursula Nafula · 图 Jesse Pietersen · 译 Karina Vásquez",
"cl": "B2",
"seg": [
[
"Hay quien cree que hablar con las plantas es una tontería. A Khalai, que tiene siete años, le da exactamente igual lo que opinen los demás.",
"有人认为和植物说话很傻。七岁的卡莱完全不在乎别人怎么想。",
"Some people think talking to plants is silly. Khalai, who is seven, doesn't care in the least what others think."
],
[
"Todas las mañanas se acerca al naranjo y le dice: «Ojalá crezcas mucho y nos des naranjas bien maduras».",
"每天早上她走到橙子树旁说：“愿你长得高高的，给我们结熟透的橙子。”",
"Every morning she goes up to the orange tree and says: “I hope you grow a lot and give us nice ripe oranges.”"
],
[
"Camino del colegio le pide a la hierba que no se seque, aunque lleve semanas sin llover.",
"上学路上，她请求小草不要枯萎，虽然好几个星期没下雨了。",
"On the way to school she asks the grass not to dry up, even though it hasn't rained for weeks."
],
[
"A las flores silvestres las felicita, no vaya a ser que se sientan ignoradas. «Seguid así», les susurra, «y me pondré una en el pelo».",
"她还夸奖野花，免得它们觉得被冷落。“继续保持哦，”她悄声说，“我会戴一朵在头发上。”",
"She compliments the wild flowers, in case they feel ignored. “Keep it up,” she whispers, “and I'll put one in my hair.”"
],
[
"En el patio del colegio le ha prometido al árbol más pequeño que lo cuidará hasta que dé sombra suficiente para toda la clase.",
"在学校操场上，她向最小的那棵树保证，会一直照顾它，直到它的树荫够全班乘凉。",
"In the school playground she has promised the smallest tree that she'll look after it until it gives enough shade for the whole class."
],
[
"Por la tarde vuelve corriendo a ver si las naranjas han cambiado de color. Siguen verdes, y a cualquier otro le habría decepcionado.",
"下午她跑回来，看橙子变色了没有。还是绿的，换作别人早就失望了。",
"In the afternoon she runs back to see whether the oranges have changed colour. They're still green, and anyone else would have been disappointed."
],
[
"Ella sonríe. «No tengáis prisa», les dice. «Las cosas buenas llegan cuando uno menos se lo espera».",
"她却笑了。“别着急，”她对它们说，“好东西总在你最没想到的时候到来。”",
"She smiles. “Take your time,” she tells them. “Good things come when you least expect them.”"
]
],
"q": [
"¿Eres una persona paciente? ¿Qué es lo que más te cuesta esperar?",
"你有耐心吗？你最难等待的是什么？",
"Are you a patient person? What do you find hardest to wait for?"
],
"pg": [
0,
1,
2,
3,
4,
5,
7
],
"lv": "7 页"
},
{
"id": "0110zac",
"b": "0110",
"es": "Una pequeña semilla: Wangari Maathai",
"zh": "一粒小种子：旺加里·马塔伊",
"by": "文 Nicola Rijsdijk · 图 Maya Marshak · 译 Karina Vásquez",
"cl": "B2",
"seg": [
[
"Wangari Maathai nació en 1940 en una aldea de Kenia rodeada de bosques. De niña ayudaba a su madre en el campo, y allí aprendió a respetar la tierra.",
"旺加里·马塔伊 1940 年出生在肯尼亚一个被森林环绕的村庄。小时候她帮妈妈种地，在那里学会了尊重土地。",
"Wangari Maathai was born in 1940 in a village in Kenya surrounded by forests. As a girl she helped her mother in the fields, and there she learned to respect the land."
],
[
"Nada la hacía más feliz que ver cómo brotaban las semillas que ella misma había enterrado.",
"没有什么比看着自己亲手埋下的种子发芽更让她开心。",
"Nothing made her happier than watching the seeds she had buried herself sprout."
],
[
"En aquella época no era habitual que las niñas estudiaran. Si su hermano mayor no hubiera insistido, probablemente nunca habría pisado una escuela.",
"那时候，女孩上学并不常见。要不是哥哥坚持，她可能永远进不了学校。",
"In those days it wasn't usual for girls to study. If her older brother hadn't insisted, she would probably never have set foot in a school."
],
[
"Demostró ser una alumna brillante, y consiguió una beca para estudiar en Estados Unidos. Cuanto más aprendía, más echaba de menos su país.",
"她证明自己是个出色的学生，拿到奖学金去美国读书。学得越多，她越想念祖国。",
"She proved to be a brilliant student and won a grant to study in the United States. The more she learned, the more she missed her country."
],
[
"A su regreso apenas reconoció el paisaje. Se habían talado los árboles para hacer sitio a grandes plantaciones, y las mujeres tenían que caminar kilómetros para conseguir leña.",
"回国后，她几乎认不出家乡的风景。树被砍掉，给大种植园让路，妇女们得走好几公里才能找到柴火。",
"On her return she barely recognised the landscape. The trees had been felled to make room for large plantations, and women had to walk kilometres to get firewood."
],
[
"Su solución era tan sencilla que muchos se rieron: plantar árboles. En 1977 fundó un movimiento en el que miles de mujeres cobraban algo de dinero por cada árbol que sobrevivía.",
"她的办法简单得让很多人发笑：种树。1977 年她发起了一个运动，成千上万的妇女每种活一棵树就能得到一点报酬。",
"Her solution was so simple that many people laughed: planting trees. In 1977 she founded a movement in which thousands of women earned a little money for every tree that survived."
],
[
"Defender los bosques le trajo problemas con gente poderosa, e incluso llegó a estar en la cárcel. Aun así, nunca dejó de alzar la voz.",
"保护森林让她得罪了有权势的人，甚至坐过牢。即使这样，她从未停止发声。",
"Defending the forests got her into trouble with powerful people, and she even spent time in prison. Even so, she never stopped speaking up."
],
[
"En 2004 se convirtió en la primera mujer africana que recibía el Nobel de la Paz. Murió en 2011, pero sus árboles, que son millones, siguen creciendo.",
"2004 年，她成为第一位获得诺贝尔和平奖的非洲女性。她于 2011 年去世，但她种下的数百万棵树还在生长。",
"In 2004 she became the first African woman to receive the Nobel Peace Prize. She died in 2011, but her trees, millions of them, are still growing."
]
],
"q": [
"¿Qué idea sencilla podría cambiar algo importante en tu ciudad?",
"什么简单的主意可以改变你们城市的一件重要的事？",
"What simple idea could change something important in your city?"
],
"pg": [
0,
1,
2,
4,
6,
7,
8,
9
],
"lv": "8 页"
},
{
"id": "0111zac",
"b": "0111",
"es": "¿Por qué los hipopótamos no tienen pelo?",
"zh": "为什么河马没有毛？",
"by": "文 Basilio Gimo, David Ker · 图 Carol Liddiment · 译 Karina Vásquez",
"cl": "B2",
"seg": [
[
"Érase una vez un conejo muy orgulloso que solía pasear por la orilla del río como si fuera el dueño del lugar.",
"从前有一只很骄傲的兔子，常常在河边散步，好像那里是他的地盘。",
"Once upon a time there was a very proud rabbit who used to stroll along the river bank as if he owned the place."
],
[
"Aquel día también andaba por allí el hipopótamo, que en aquellos tiempos lucía un pelo castaño del que estaba más que satisfecho.",
"那天河马也在那儿。那时候他有一身漂亮的棕毛，自己非常得意。",
"That day the hippopotamus was around too; in those days he had a chestnut coat with which he was more than pleased."
],
[
"Iba tan distraído que le dio un pisotón al conejo. «¡A ver si miras por dónde vas!», chilló este, rojo de ira.",
"他走神了，踩了兔子一脚。“走路看着点！”兔子气得满脸通红，尖叫起来。",
"He was so distracted that he trod on the rabbit's foot. “Look where you're going!” shrieked the rabbit, red with anger."
],
[
"De nada sirvió que el hipopótamo se disculpara. «Te arrepentirás de esto», murmuró el conejo, y se fue a planear su venganza.",
"河马怎么道歉都没用。“你会后悔的。”兔子嘟囔着，去计划报复了。",
"It was no use the hippopotamus apologising. “You'll be sorry for this,” muttered the rabbit, and went off to plan his revenge."
],
[
"Buscó al fuego y le contó una versión de los hechos bastante exagerada. El fuego, que era impulsivo por naturaleza, no se paró a comprobar si era cierta.",
"他去找火，把事情添油加醋地讲了一遍。火天生冲动，没有停下来查证是不是真的。",
"He looked for the fire and told it a rather exaggerated version of events. The fire, impulsive by nature, didn't stop to check whether it was true."
],
[
"El hipopótamo pastaba tranquilamente cuando se vio rodeado por las llamas. En cuestión de segundos se quedó sin un solo pelo.",
"河马正悠闲地吃草，突然被火焰包围。几秒钟工夫，他一根毛都不剩了。",
"The hippopotamus was grazing peacefully when he found himself surrounded by flames. In a matter of seconds he was left without a single hair."
],
[
"Corrió a meterse en el agua, llorando más de vergüenza que de dolor. El conejo se rio al principio, pero esa noche no consiguió pegar ojo.",
"他跑进水里，哭了，与其说是疼，不如说是羞。兔子起初还笑，可那天晚上他一夜没合眼。",
"He ran into the water, crying more from shame than from pain. The rabbit laughed at first, but that night he couldn't sleep a wink."
],
[
"Desde entonces el hipopótamo apenas se aleja del río. Y el conejo, cuando pasa por allí, baja la mirada, porque sabe que una disculpa a tiempo lo habría evitado todo.",
"从此，河马很少离开河边。而兔子经过那里时，总是低下头，因为他知道，当初接受道歉，一切都不会发生。",
"Since then the hippopotamus hardly strays from the river. And the rabbit, when he passes by, lowers his eyes, because he knows that accepting an apology in time would have prevented it all."
]
],
"q": [
"¿Has contado alguna vez una historia exagerada? ¿Qué consecuencias tuvo?",
"你有没有夸大其词地讲过一件事？结果怎样？",
"Have you ever told an exaggerated story? What were the consequences?"
],
"pg": [
0,
1,
2,
3,
4,
5,
6,
7
],
"lv": "8 页"
},
{
"id": "0141zac",
"b": "0141",
"es": "El pollo y el milpiés",
"zh": "鸡和千足虫",
"by": "文 Winny Asara · 图 Magriet Brink · 译 Karina Vásquez",
"cl": "B2",
"seg": [
[
"El pollo y el milpiés se llevaban de maravilla, con una única excepción: ninguno soportaba perder.",
"鸡和千足虫相处得非常好，只有一点例外：谁都受不了输。",
"The chicken and the millipede got on wonderfully, with one exception: neither could bear losing."
],
[
"«A que no me ganas al fútbol», lo retó un día el pollo. Le parecía imposible que un bicho tan pequeño pudiera hacerle sombra.",
"“你踢足球肯定赢不了我。”有一天鸡向他挑战。他觉得这么小的虫子不可能比得过自己。",
"“I bet you can't beat me at football,” the chicken challenged him one day. It seemed impossible to him that such a tiny creature could outshine him."
],
[
"No contaba con que su rival tenía cientos de patas, y con cualquiera de ellas podía sorprenderlo.",
"他没有想到，对手有几百只脚，每一只都能让他措手不及。",
"He hadn't reckoned on his rival having hundreds of legs, any of which could take him by surprise."
],
[
"Por más que se tiraba a un lado y a otro, no paró ni un solo disparo. El partido acabó cinco a uno.",
"不管他怎么左扑右扑，一个球也没挡住。比赛以五比一结束。",
"However much he dived from side to side, he didn't stop a single shot. The match ended five one."
],
[
"El milpiés se echó a reír, sin mala intención, pero al pollo le sentó fatal. Notó que la rabia le subía desde las patas hasta el pico.",
"千足虫笑了起来，并没有恶意，可是鸡心里很不是滋味。他感到怒火从脚爪一直冲到嘴尖。",
"The millipede burst out laughing, meaning no harm, but the chicken took it very badly. He felt the rage rising from his feet to his beak."
],
[
"Y, sin pensar en lo que hacía, abrió el pico y se lo tragó entero.",
"他不假思索，张开嘴，把朋友整个吞了下去。",
"And, without thinking about what he was doing, he opened his beak and swallowed him whole."
],
[
"Al rato apareció la madre del milpiés preguntando por su hijo. Antes de que el pollo pudiera inventar una excusa, se oyó una vocecita: «¡Mamá, sácame de aquí!».",
"过了一会儿，千足虫妈妈来找儿子。鸡还没来得及编借口，就听到一个小小的声音：“妈妈，把我弄出去！”",
"A while later the millipede's mother turned up asking for her son. Before the chicken could invent an excuse, a little voice was heard: “Mum, get me out of here!”"
],
[
"Recordando un viejo truco familiar, el milpiés soltó un olor tan repugnante que al pollo se le revolvió el estómago y empezó a toser.",
"千足虫想起家传的老办法，放出一股恶心的气味，鸡胃里翻江倒海，咳了起来。",
"Remembering an old family trick, the millipede released a smell so disgusting that the chicken's stomach turned and he started coughing."
],
[
"Salió disparado y no paró hasta lo más alto de un árbol. El pollo le pidió perdón mil veces, pero hay enfados que cuestan una amistad.",
"他飞了出来，一口气爬到树顶。鸡道歉了上千次，但有些怒气会让人失去一段友谊。",
"He shot out and didn't stop until he reached the top of a tree. The chicken apologised a thousand times, but some fits of anger cost you a friendship."
]
],
"q": [
"¿Qué haces para calmarte cuando estás muy enfadado?",
"你很生气的时候怎么让自己冷静？",
"What do you do to calm down when you're very angry?"
],
"pg": [
0,
1,
2,
3,
4,
5,
6,
8,
9
],
"lv": "9 页"
},
{
"id": "0243zac",
"b": "0243",
"es": "De vacaciones con la abuela",
"zh": "和奶奶一起过暑假",
"by": "文 Violet Otieno · 图 Catherine Groenewald · 译 Karina Vásquez",
"cl": "B2",
"seg": [
[
"Odongo y Apiyo llevaban semanas contando los días que faltaban para las vacaciones. En la ciudad apenas veían el cielo entre los edificios.",
"奥东戈和阿皮约好几个星期来一直数着离放假还有几天。在城里，楼房之间几乎看不到天空。",
"Odongo and Apiyo had been counting the days until the holidays for weeks. In the city they could barely see the sky between the buildings."
],
[
"La noche anterior al viaje estaban tan emocionados que ninguno de los dos fue capaz de dormir. Se la pasaron hablando de la casa de la abuela.",
"出发前一晚，他们兴奋得谁也睡不着，一直在聊奶奶家。",
"The night before the trip they were so excited that neither of them could sleep. They spent it talking about their grandmother's house."
],
[
"A medida que se alejaban de la ciudad, el paisaje iba cambiando. Se pusieron a contar vacas, hasta que el sueño los venció.",
"离城市越来越远，风景也慢慢变了。他们开始数牛，直到困得睡着了。",
"As they left the city behind, the landscape gradually changed. They started counting cows, until sleep overcame them."
],
[
"«¡Despertad, que ya hemos llegado!», anunció su padre. La abuela, que los esperaba bajo un árbol, se levantó como si le hubieran quitado veinte años de encima.",
"“醒醒，我们到了！”爸爸宣布。在树下等候的奶奶站了起来，好像一下子年轻了二十岁。",
"“Wake up, we're here!” announced their father. Their grandmother, who was waiting under a tree, got up as if twenty years had been lifted from her."
],
[
"Los dos querían ser los primeros en darle su regalo. Ella abrió ambos a la vez para que ninguno se sintiera menos importante.",
"两个人都想第一个送礼物。她把两份同时打开，免得谁觉得自己不重要。",
"They both wanted to be the first to give her a present. She opened both at once so that neither would feel less important."
],
[
"Nadaron, treparon y persiguieron mariposas. Por la noche se quedaban dormidos antes de que terminara el cuento.",
"他们游泳、爬树、追蝴蝶。晚上故事还没讲完就睡着了。",
"They swam, climbed and chased butterflies. At night they fell asleep before the story ended."
],
[
"La abuela les enseñó a preparar los platos que ella había aprendido de su propia abuela. «Mientras alguien los cocine, no se perderán», les explicó.",
"奶奶教他们做自己从奶奶那儿学来的菜。“只要有人做，就不会失传。”她解释说。",
"Their grandmother taught them to prepare the dishes she had learned from her own grandmother. “As long as someone cooks them, they won't be lost,” she explained."
],
[
"En el mercado, la gente la saludaba por su nombre y le preguntaba por sus nietos. Nunca se habían sentido tan orgullosos.",
"在市场上，人们叫着奶奶的名字打招呼，问起她的孙子孙女。他们从来没有这么自豪过。",
"At the market, people greeted her by name and asked about her grandchildren. They had never felt so proud."
],
[
"El día de la despedida le propusieron que se fuera a vivir con ellos. «En la ciudad me faltaría el aire», contestó, «pero os estaré esperando, pase lo que pase».",
"告别那天，他们提议让奶奶跟他们一起住。“在城里我会喘不过气，”她回答，“不过不管怎样，我都会等着你们。”",
"On the day they left they suggested she come and live with them. “In the city I couldn't breathe,” she answered, “but I'll be waiting for you, whatever happens.”"
],
[
"De vuelta en clase, unos compañeros defendían la vida en la ciudad y otros la del campo. Solo estaban de acuerdo en una cosa: Odongo y Apiyo tenían una abuela extraordinaria.",
"回到班上，有的同学说城里好，有的说乡下好。只有一件事大家都同意：奥东戈和阿皮约有一位了不起的奶奶。",
"Back in class, some classmates defended life in the city and others life in the country. They only agreed on one thing: Odongo and Apiyo had an extraordinary grandmother."
]
],
"q": [
"¿Preferirías vivir en la ciudad o en el campo? Compara las ventajas de cada sitio.",
"你更想住在城里还是乡下？比较各自的好处。",
"Would you rather live in the city or in the country? Compare the advantages of each."
],
"pg": [
0,
1,
2,
3,
4,
5,
6,
8,
9,
10
],
"lv": "10 页"
},
{
"id": "pulpozac",
"b": "pulpo",
"es": "El pulpo, un genio del mar",
"zh": "章鱼，海里的天才",
"by": "本应用原创短文",
"cl": "B2",
"seg": [
[
"Si te dijeran que existe un animal con tres corazones, sangre azul y un cerebro que se extiende por los brazos, quizá pensarías que se trata de un extraterrestre. Sin embargo, vive en nuestros mares.",
"要是有人告诉你，有一种动物有三颗心脏、蓝色的血，大脑还延伸到腕足里，你也许会以为是外星人。可它就生活在我们的海里。",
"If someone told you there's an animal with three hearts, blue blood and a brain that spreads into its arms, you might think it was an alien. Yet it lives in our seas."
],
[
"La mayoría de sus neuronas no están en la cabeza, sino en los brazos. Por eso cada uno puede explorar y probar lo que toca casi sin esperar órdenes.",
"它的大部分神经元不在头部，而在腕足里。所以每条腕足几乎不用等命令，就能探索和品尝它碰到的东西。",
"Most of its neurons aren't in its head but in its arms. That's why each one can explore and taste what it touches almost without waiting for orders."
],
[
"Al no tener huesos, es capaz de colarse por cualquier agujero por el que quepa su pico, que es la única parte dura de su cuerpo.",
"因为没有骨头，只要嘴能通过的洞，它都能钻过去。嘴是它身上唯一坚硬的部分。",
"As it has no bones, it can squeeze through any hole its beak fits through, the beak being the only hard part of its body."
],
[
"En los acuarios se ha visto a pulpos abrir frascos, reconocer a sus cuidadores e incluso escaparse por la noche.",
"在水族馆里，人们见过章鱼打开罐子、认出饲养员，甚至半夜逃跑。",
"In aquariums, octopuses have been seen opening jars, recognising their keepers and even escaping at night."
],
[
"Lo más sorprendente es que apenas viven unos pocos años y no aprenden de sus padres. Todo lo que saben lo descubren por su cuenta.",
"最令人惊讶的是，它们只活短短几年，也不向父母学习。它们懂的一切都是自己发现的。",
"Most surprising of all, they live only a few years and don't learn from their parents. Everything they know they discover on their own."
]
],
"q": [
"Si los pulpos son tan inteligentes, ¿deberíamos tratarlos de otra manera?",
"如果章鱼这么聪明，我们应该换一种方式对待它们吗？",
"If octopuses are so intelligent, should we treat them differently?"
],
"ic": "1F419",
"lv": "5 页"
},
{
"id": "lincezac",
"b": "lince",
"es": "El regreso del lince",
"zh": "猞猁回来了",
"by": "本应用原创短文",
"cl": "B2",
"seg": [
[
"A principios de este siglo quedaban menos de cien linces ibéricos en libertad. Muchos expertos temían que desapareciera para siempre el felino más amenazado del planeta.",
"本世纪初，野外的伊比利亚猞猁不到一百只。许多专家担心，这种全球最濒危的猫科动物会永远消失。",
"At the beginning of this century there were fewer than a hundred Iberian lynxes left in the wild. Many experts feared that the most endangered feline on the planet would disappear for ever."
],
[
"Las causas eran varias: los conejos, de los que se alimenta, habían enfermado; las carreteras atravesaban su territorio, y todavía había quien los cazaba.",
"原因有好几个：它们赖以为生的兔子得了病；公路穿过它们的领地；还有人猎杀它们。",
"There were several causes: the rabbits it feeds on had fallen ill; roads cut through its territory; and there were still people who hunted it."
],
[
"Se creó entonces un programa de cría en cautividad. A los cachorros se les enseñaba a cazar sin que vieran a las personas, para que no perdieran el miedo.",
"于是人们建立了人工繁育计划。教幼崽捕猎时，不让它们看见人，以免失去对人的戒心。",
"A captive breeding programme was then created. The cubs were taught to hunt without seeing people, so that they wouldn't lose their fear."
],
[
"Antes de soltarlos había que convencer también a los ganaderos y construir pasos por debajo de las carreteras.",
"放归之前，还得说服牧民，并在公路下面修建通道。",
"Before releasing them, farmers also had to be convinced and passages built under the roads."
],
[
"Hoy ya son más de dos mil y han dejado de estar «en peligro» para pasar a ser «vulnerables». Es una gran noticia, siempre que no bajemos la guardia.",
"如今它们已超过两千只，从“濒危”降为“易危”。这是大好消息，只要我们不放松警惕。",
"Today there are more than two thousand and they've gone from “endangered” to “vulnerable”. It's great news, as long as we don't let our guard down."
]
],
"q": [
"¿Merece la pena gastar tanto dinero en salvar una especie? ¿Por qué?",
"花这么多钱拯救一个物种值得吗？为什么？",
"Is it worth spending so much money on saving a species? Why?"
],
"ic": "1F43E",
"lv": "5 页"
},
{
"id": "abejaszac",
"b": "abejas",
"es": "El baile de las abejas",
"zh": "蜜蜂的舞蹈",
"by": "本应用原创短文",
"cl": "B2",
"seg": [
[
"Imagina que tuvieras que explicar a tus amigos dónde hay una heladería sin hablar, sin mapas y en completa oscuridad. Las abejas lo consiguen a diario.",
"想象一下，你要告诉朋友哪里有冰淇淋店，却不能说话、没有地图，还一片漆黑。蜜蜂每天都能做到。",
"Imagine you had to explain to your friends where there's an ice cream shop without speaking, without maps and in complete darkness. Bees manage it every day."
],
[
"Cuando una de ellas descubre flores, regresa a la colmena y baila formando un ocho. El ángulo indica la dirección respecto al sol, y la duración, la distancia.",
"一只蜜蜂发现花以后，会回到蜂巢跳“8”字舞。角度表示相对太阳的方向，时间长短表示距离。",
"When one of them discovers flowers, it returns to the hive and dances in a figure of eight. The angle shows the direction relative to the sun, and the length, the distance."
],
[
"El científico que descifró este lenguaje, Karl von Frisch, recibió el Nobel en 1973, después de que muchos colegas dudaran de él.",
"破解这种语言的科学家卡尔·冯·弗里施，在被许多同行质疑之后，于 1973 年获得诺贝尔奖。",
"The scientist who deciphered this language, Karl von Frisch, received the Nobel Prize in 1973, after many colleagues had doubted him."
],
[
"Pero su verdadera importancia no está en la miel. Al ir de flor en flor transportan polen, y sin él no tendríamos buena parte de las frutas y verduras.",
"但它们真正的重要性不在蜂蜜。它们在花间飞来飞去，搬运花粉；没有花粉，我们就没有大部分水果和蔬菜。",
"But their real importance doesn't lie in honey. As they go from flower to flower they carry pollen, and without it we wouldn't have a good part of our fruit and vegetables."
],
[
"Los pesticidas y la falta de flores las están debilitando. Bastaría con que cada balcón tuviera una maceta para que encontraran algo de comida en la ciudad.",
"农药和花的减少正在削弱它们。只要每个阳台都有一盆花，它们在城里就能找到一些食物。",
"Pesticides and the lack of flowers are weakening them. It would be enough for every balcony to have a flowerpot for them to find some food in the city."
]
],
"q": [
"¿Qué podrías hacer en tu casa o en tu colegio para ayudar a las abejas?",
"你在家或学校可以怎样帮助蜜蜂？",
"What could you do at home or at school to help bees?"
],
"ic": "1F41D",
"lv": "5 页"
},
{
"id": "bostezozac",
"b": "bostezo",
"es": "¿Por qué se pegan los bostezos?",
"zh": "打哈欠为什么会传染？",
"by": "本应用原创短文",
"cl": "B2",
"seg": [
[
"Es posible que bosteces antes de terminar esta página, aunque no tengas ni pizca de sueño. No te preocupes: no significa que el texto sea aburrido.",
"你可能还没读完这一页就会打哈欠，即使一点都不困。别担心，这不代表文章无聊。",
"You may well yawn before you finish this page, even if you're not the least bit sleepy. Don't worry: it doesn't mean the text is boring."
],
[
"Basta con ver, oír o incluso leer sobre un bostezo para que nos entren ganas de imitarlo. A los niños menores de cuatro años, en cambio, casi nunca se les contagia.",
"只要看到、听到，甚至读到打哈欠，我们就想跟着打。而四岁以下的孩子几乎不会被传染。",
"Seeing, hearing or even reading about a yawn is enough to make us want to copy it. Children under four, on the other hand, hardly ever catch it."
],
[
"Hay quien sostiene que tiene que ver con la empatía, ya que se nos pega más el de un familiar que el de un desconocido. Otros científicos no lo ven tan claro.",
"有人认为这和同理心有关，因为家人的哈欠比陌生人的更容易传染。也有科学家觉得没那么肯定。",
"Some maintain that it has to do with empathy, since we catch a relative's more easily than a stranger's. Other scientists aren't so sure."
],
[
"Durante mucho tiempo se pensó que servía para tomar más oxígeno, pero los experimentos lo desmintieron. Una hipótesis más reciente es que ayuda a refrescar el cerebro.",
"很长时间里，人们以为它是为了吸入更多氧气，但实验否定了这一点。较新的假说是：它有助于给大脑降温。",
"For a long time it was thought to help us take in more oxygen, but experiments disproved this. A more recent hypothesis is that it helps to cool the brain."
],
[
"Resulta curioso que algo tan cotidiano siga siendo un misterio. ¿Cuántas veces has bostezado ya?",
"这么平常的事，至今仍是个谜，真有意思。你已经打了几个哈欠？",
"It's curious that something so ordinary is still a mystery. How many times have you yawned so far?"
]
],
"q": [
"¿Qué otras cosas se contagian de una persona a otra, además de los bostezos?",
"除了哈欠，还有什么会从一个人传给另一个人？",
"What else spreads from one person to another, besides yawns?"
],
"ic": "1F971",
"lv": "5 页"
},
{
"id": "cielozac",
"b": "cielo",
"es": "¿Por qué el cielo es azul?",
"zh": "天空为什么是蓝色的？",
"by": "本应用原创短文",
"cl": "B2",
"seg": [
[
"Si preguntas por qué el cielo es azul, mucha gente te contestará que porque refleja el mar. Suena bien, pero es justo al revés.",
"你要是问天空为什么是蓝的，很多人会说，因为它映着大海。听着有道理，其实正好相反。",
"If you ask why the sky is blue, many people will tell you it's because it reflects the sea. It sounds good, but it's just the other way round."
],
[
"La luz del sol, aunque nos parezca blanca, es una mezcla de todos los colores. Al entrar en la atmósfera, choca con las moléculas del aire.",
"阳光虽然看起来是白的，却是所有颜色的混合。进入大气层时，它会撞上空气分子。",
"Sunlight, although it looks white to us, is a mixture of all the colours. On entering the atmosphere, it bumps into air molecules."
],
[
"Los colores de onda corta, como el azul, se dispersan mucho más que el rojo. De ahí que, miremos adonde miremos, nos llegue luz azul.",
"波长短的颜色，比如蓝色，比红色散射得厉害得多。所以不管往哪儿看，进入我们眼睛的都是蓝光。",
"Colours with short wavelengths, like blue, scatter much more than red. That's why, wherever we look, blue light reaches us."
],
[
"Entonces, ¿por qué no lo vemos violeta, que tiene una onda aún más corta? Porque el sol emite menos luz violeta y nuestros ojos la perciben peor.",
"那为什么我们看到的不是波长更短的紫色呢？因为太阳发出的紫光较少，我们的眼睛也不太敏感。",
"Then why don't we see it as violet, which has an even shorter wavelength? Because the sun gives off less violet light and our eyes perceive it less well."
],
[
"Al atardecer, la luz atraviesa mucho más aire y el azul se pierde por el camino. En Marte ocurre lo contrario: allí las puestas de sol son azuladas.",
"傍晚，阳光要穿过更多空气，蓝光在路上就散失了。火星上正好相反：那里的日落带着蓝色。",
"At dusk, the light passes through much more air and the blue is lost on the way. On Mars the opposite happens: there, sunsets are bluish."
]
],
"q": [
"¿Qué explicación falsa has creído durante mucho tiempo?",
"你长期相信过什么错误的解释？",
"What false explanation did you believe for a long time?"
],
"ic": "1F308",
"lv": "5 页"
},
{
"id": "lunazac",
"b": "luna",
"es": "Huellas en la Luna",
"zh": "月球上的脚印",
"by": "本应用原创短文",
"cl": "B2",
"seg": [
[
"Cuando Neil Armstrong bajó del módulo lunar en julio de 1969, unos seiscientos millones de personas contuvieron la respiración delante del televisor.",
"1969 年 7 月，当尼尔·阿姆斯特朗走下登月舱时，大约六亿人在电视机前屏住了呼吸。",
"When Neil Armstrong climbed down from the lunar module in July 1969, some six hundred million people held their breath in front of the television."
],
[
"Lo que casi nadie sabía es que habían estado a punto de quedarse sin combustible: aterrizaron con apenas unos segundos de margen.",
"几乎没人知道，他们差点用完燃料：着陆时只剩几十秒的余量。",
"What hardly anyone knew was that they had almost run out of fuel: they landed with only seconds to spare."
],
[
"Un ordenador miles de veces menos potente que tu móvil los guio hasta allí. Su programa lo había dirigido una ingeniera de treinta y dos años, Margaret Hamilton.",
"一台性能比你手机弱几千倍的电脑把他们带到了那里。软件由三十二岁的女工程师玛格丽特·汉密尔顿负责。",
"A computer thousands of times less powerful than your phone guided them there. Its program had been led by a thirty-two-year-old engineer, Margaret Hamilton."
],
[
"Hay quien todavía duda de que el viaje fuera real. Sin embargo, se trajeron cientos de kilos de rocas, que han analizado científicos de todo el mundo, incluso de países rivales.",
"至今还有人怀疑登月是不是真的。但他们带回了几百公斤岩石，全世界的科学家都分析过，包括对手国家的。",
"Some people still doubt that the trip was real. However, hundreds of kilos of rocks were brought back, and scientists from all over the world have analysed them, even from rival countries."
],
[
"Las huellas siguen intactas, puesto que allí no sopla el viento. Si un día volviéramos al mismo lugar, las encontraríamos como si fueran de ayer.",
"脚印至今完好，因为那里没有风。如果有一天我们回到原地，它们会像昨天留下的一样。",
"The footprints are still intact, since no wind blows there. If one day we went back to the same place, we'd find them as if they were from yesterday."
]
],
"q": [
"¿Cómo convencerías a alguien que no cree que el ser humano llegó a la Luna?",
"你怎么说服一个不相信人类登月的人？",
"How would you convince someone who doesn't believe humans reached the Moon?"
],
"ic": "1F319",
"lv": "5 页"
},
{
"id": "cacaozac",
"b": "cacao",
"es": "El viaje del chocolate",
"zh": "巧克力的旅行",
"by": "本应用原创短文",
"cl": "B2",
"seg": [
[
"De no ser por los mayas y los aztecas, hoy no existirían ni las tabletas ni los bombones. Eso sí, si probaras su chocolate, probablemente no te gustaría nada.",
"要不是玛雅人和阿兹特克人，今天就没有巧克力块和夹心巧克力。不过，你要是尝了他们的巧克力，大概一点都不会喜欢。",
"If it weren't for the Maya and the Aztecs, neither chocolate bars nor bonbons would exist today. Mind you, if you tried their chocolate, you probably wouldn't like it at all."
],
[
"Lo tomaban frío, amargo y con chile, y lo reservaban para guerreros y nobles. Las semillas valían tanto que se usaban como monedas, y hasta había quien las falsificaba.",
"他们喝冷的、苦的，还放辣椒，专供武士和贵族。可可豆非常值钱，被当作货币，甚至有人造假。",
"They drank it cold, bitter and with chilli, and kept it for warriors and nobles. The seeds were worth so much that they were used as coins, and there were even people who forged them."
],
[
"En el siglo dieciséis llegó a España, donde a alguien se le ocurrió añadirle azúcar y canela. Los españoles lo mantuvieron casi en secreto durante décadas.",
"十六世纪它传到西班牙，有人想到加糖和肉桂。西班牙人几乎保密了几十年。",
"In the sixteenth century it reached Spain, where someone had the idea of adding sugar and cinnamon. The Spanish kept it almost a secret for decades."
],
[
"Más adelante, las fábricas lo abarataron y dejó de ser un lujo. Pero su historia también tiene un lado amargo.",
"后来，工厂让它变便宜，不再是奢侈品。但它的历史也有苦涩的一面。",
"Later on, factories made it cheaper and it stopped being a luxury. But its history also has a bitter side."
],
[
"Hoy, gran parte del cacao se cultiva en África occidental, a menudo por familias que ganan muy poco. Por eso cada vez más gente busca chocolate de comercio justo.",
"今天，大部分可可产自西非，种植的家庭往往收入很低。所以越来越多人选择公平贸易的巧克力。",
"Today, much of the world's cacao is grown in West Africa, often by families who earn very little. That's why more and more people look for fair-trade chocolate."
]
],
"q": [
"¿Te fijas en de dónde viene lo que comes? ¿Debería ponerlo más claro en las etiquetas?",
"你会注意食物从哪里来吗？标签上应该写得更清楚吗？",
"Do you notice where your food comes from? Should labels make it clearer?"
],
"ic": "1F36B",
"lv": "5 页"
},
{
"id": "arabezac",
"b": "arabe",
"es": "Palabras viajeras",
"zh": "会旅行的单词",
"by": "本应用原创短文",
"cl": "B2",
"seg": [
[
"Cada vez que pides un zumo de naranja con azúcar, estás hablando un poco de árabe sin saberlo.",
"每次你点一杯加糖的橙汁，都在不知不觉中说着一点阿拉伯语。",
"Every time you ask for an orange juice with sugar, you're speaking a little Arabic without knowing it."
],
[
"Durante casi ocho siglos, buena parte de la península ibérica se llamó Al-Ándalus. En ciudades como Córdoba convivieron musulmanes, cristianos y judíos, no siempre en paz.",
"将近八个世纪里，伊比利亚半岛大部分地区叫安达卢斯。在科尔多瓦这样的城市，穆斯林、基督徒和犹太人共同生活，虽然并不总是和平。",
"For almost eight centuries, much of the Iberian Peninsula was called Al-Andalus. In cities like Cordoba, Muslims, Christians and Jews lived side by side, not always in peace."
],
[
"Trajeron nuevos cultivos y técnicas de riego, y con ellos las palabras: «acequia», «aceituna», «algodón». Se calcula que el español conserva unas cuatro mil.",
"他们带来了新作物和灌溉技术，也带来了词语：“水渠”“橄榄”“棉花”。据估计，西班牙语保留了大约四千个。",
"They brought new crops and irrigation techniques, and with them the words: “irrigation channel”, “olive”, “cotton”. Spanish is thought to preserve around four thousand of them."
],
[
"Muchas empiezan por «al» porque es el artículo árabe: decir «el alcalde» equivale, en cierto modo, a decir «el el juez».",
"很多词以 al 开头，因为那是阿拉伯语的冠词：说 el alcalde（市长），在某种意义上等于说“这个这个法官”。",
"Many begin with “al” because it's the Arabic article: saying “el alcalde” is, in a way, like saying “the the judge”."
],
[
"Incluso «ojalá» procede de una expresión que significa «si Dios quiere». Las lenguas, como las personas, guardan recuerdos de todos con quienes han convivido.",
"就连“但愿”（ojalá）也来自一个意思是“如果真主愿意”的说法。语言和人一样，保存着所有相处过的人的记忆。",
"Even “ojalá” comes from an expression meaning “God willing”. Languages, like people, keep memories of everyone they've lived with."
]
],
"q": [
"¿Qué palabras de otros idiomas usas a diario? ¿Te parece bien o mal?",
"你每天用哪些外来词？你觉得好还是不好？",
"What words from other languages do you use every day? Do you think it's a good or a bad thing?"
],
"ic": "1F4DC",
"lv": "5 页"
},
{
"id": "ajedrezzac",
"b": "ajedrez",
"es": "La reina que aprendió a correr",
"zh": "学会奔跑的王后",
"by": "本应用原创短文",
"cl": "B2",
"seg": [
[
"Según una leyenda, el inventor del ajedrez pidió al rey un grano de trigo por la primera casilla, dos por la segunda, cuatro por la tercera, y así sucesivamente.",
"传说，国际象棋的发明者向国王要求：第一格放一粒麦子，第二格两粒，第三格四粒，以此类推。",
"According to a legend, the inventor of chess asked the king for one grain of wheat for the first square, two for the second, four for the third, and so on."
],
[
"El rey se echó a reír ante una petición tan modesta, hasta que sus matemáticos le advirtieron de que no habría trigo suficiente en todo el reino.",
"国王笑这个要求太小，直到他的数学家警告说，全国的麦子都不够。",
"The king laughed at such a modest request, until his mathematicians warned him that there wouldn't be enough wheat in the whole kingdom."
],
[
"Sea cierta o no, lo que sí sabemos es que el juego nació en la India y viajó por Persia y el mundo árabe hasta llegar a Europa.",
"不管是真是假，我们确实知道，这个游戏诞生在印度，经波斯和阿拉伯世界传到欧洲。",
"Whether it's true or not, what we do know is that the game was born in India and travelled through Persia and the Arab world before reaching Europe."
],
[
"A finales del siglo quince, en Valencia, la reina, que hasta entonces apenas se movía, se convirtió en la pieza más poderosa. Quizá influyera que en Castilla gobernaba una reina de verdad.",
"十五世纪末，在瓦伦西亚，原本几乎不能动的王后成了最强的棋子。也许因为当时卡斯蒂利亚真有一位女王在统治。",
"At the end of the fifteenth century, in Valencia, the queen, who until then could hardly move, became the most powerful piece. Perhaps it helped that a real queen ruled Castile."
],
[
"En 1997 un ordenador venció al campeón del mundo. Muchos creyeron que sería el final del ajedrez, y sin embargo nunca se había jugado tanto como ahora.",
"1997 年，一台电脑战胜了世界冠军。很多人以为这是国际象棋的终结，可现在下棋的人比以往任何时候都多。",
"In 1997 a computer beat the world champion. Many thought it would be the end of chess, and yet it has never been played as much as now."
]
],
"q": [
"¿Tiene sentido seguir jugando a algo en lo que las máquinas nos ganan?",
"机器已经赢了我们的游戏，继续玩还有意义吗？",
"Does it make sense to keep playing something machines beat us at?"
],
"ic": "265F",
"lv": "5 页"
},
{
"id": "volantezac",
"b": "volante",
"es": "El deporte más rápido",
"zh": "最快的运动",
"by": "本应用原创短文",
"cl": "B2",
"seg": [
[
"Si te preguntaran cuál es el deporte de raqueta más rápido, seguramente dirías que el tenis. Pues no: un volante de bádminton puede superar los cuatrocientos kilómetros por hora.",
"要是问你最快的球拍运动是什么，你大概会说网球。其实不是：羽毛球的速度可以超过每小时四百公里。",
"If you were asked what the fastest racket sport is, you'd probably say tennis. Well, no: a badminton shuttlecock can exceed four hundred kilometres an hour."
],
[
"La clave está en su forma. Sale disparado, pero las plumas lo frenan de golpe, de manera que el rival tiene que calcular dos velocidades en una.",
"关键在于它的形状。它飞速射出，羽毛又让它突然减速，所以对手得在一个球里计算两种速度。",
"The key is its shape. It shoots off, but the feathers slow it down suddenly, so your opponent has to work out two speeds in one."
],
[
"En la alta competición se usan plumas de ganso o de pato, siempre de la misma ala, para que gire en el sentido correcto. En un solo partido pueden gastarse más de diez volantes.",
"高水平比赛用鹅毛或鸭毛，而且总是取自同一侧翅膀，好让球朝正确方向旋转。一场比赛可能用掉十几个球。",
"At top level, goose or duck feathers are used, always from the same wing, so that it spins the right way. A single match can use up more than ten shuttlecocks."
],
[
"Hasta hace poco, casi todas las medallas se las llevaban países asiáticos. Por eso fue tan sorprendente que en 2016 una chica de Huelva, Carolina Marín, ganara el oro olímpico.",
"直到不久前，奖牌几乎都被亚洲国家拿走。所以 2016 年，来自韦尔瓦的女孩卡罗琳娜·马林赢得奥运金牌时，大家都非常惊讶。",
"Until recently, almost all the medals went to Asian countries. That's why it was so surprising that in 2016 a girl from Huelva, Carolina Marín, won Olympic gold."
],
[
"Había empezado de niña por casualidad, porque una amiga la invitó a probar, y dejó las clases de flamenco. A veces las grandes historias dependen de un «¿te vienes?».",
"她小时候是偶然开始的：朋友邀请她试试，她就放弃了弗拉门戈舞课。有时候，伟大的故事始于一句“你来吗？”",
"She had started as a child by chance, because a friend invited her to try it, and she gave up flamenco lessons. Sometimes great stories depend on a “Want to come?”."
]
],
"q": [
"¿Qué has descubierto gracias a la invitación de un amigo?",
"因为朋友的邀请，你发现了什么？",
"What have you discovered thanks to a friend's invitation?"
],
"ic": "1F3F8",
"lv": "5 页"
},
{
"id": "caminozac",
"b": "camino",
"es": "Siguiendo las flechas amarillas",
"zh": "跟着黄色箭头走",
"by": "本应用原创短文",
"cl": "B2",
"seg": [
[
"Cada año, cientos de miles de personas de todo el mundo se ponen una mochila y echan a andar hacia Santiago de Compostela, aunque podrían llegar en avión en un par de horas.",
"每年，世界各地有几十万人背上背包，徒步走向圣地亚哥-德孔波斯特拉，虽然坐飞机几个小时就能到。",
"Every year, hundreds of thousands of people from all over the world put on a backpack and set off walking to Santiago de Compostela, although they could get there by plane in a couple of hours."
],
[
"La tradición surgió en el siglo nueve, cuando se dijo que allí se había encontrado la tumba del apóstol Santiago. Para muchos peregrinos medievales era el viaje de su vida, y no todos regresaban.",
"这个传统始于九世纪，据说在那里发现了使徒圣雅各的墓。对许多中世纪朝圣者来说，这是一生中最重要的旅程，而且不是人人都能回来。",
"The tradition arose in the ninth century, when it was said that the tomb of the apostle James had been found there. For many medieval pilgrims it was the journey of a lifetime, and not all of them returned."
],
[
"Hoy unos lo hacen por fe, otros por deporte y otros porque necesitan pensar. Lo que todos comparten son las ampollas y el saludo: «¡Buen Camino!».",
"今天，有人为了信仰，有人为了运动，还有人需要静静思考。大家共有的是脚上的水泡和那句问候：“一路顺利！”",
"Today some do it out of faith, others for sport and others because they need to think. What they all share are the blisters and the greeting: “Buen Camino!”."
],
[
"En los albergues duermen en la misma sala un jubilado coreano, una estudiante mexicana y un cocinero de Bilbao, que quizá no vuelvan a verse jamás.",
"在旅舍里，一位韩国退休老人、一位墨西哥女学生和一位毕尔巴鄂厨师睡在同一间屋，也许此生不会再见。",
"In the hostels a Korean pensioner, a Mexican student and a cook from Bilbao sleep in the same room, and may never see each other again."
],
[
"Quienes lo terminan suelen decir algo curioso: que lo importante no fue llegar, sino todo lo que les pasó mientras tanto.",
"走完的人常说一句有意思的话：重要的不是到达，而是一路上发生的一切。",
"Those who finish it often say something curious: that the important thing wasn't arriving, but everything that happened to them in the meantime."
]
],
"q": [
"¿Te apuntarías a caminar durante un mes? ¿Con quién irías y qué no llevarías?",
"你愿意徒步一个月吗？和谁去？不带什么？",
"Would you sign up to walk for a month? Who would you go with and what wouldn't you take?"
],
"ic": "1F97E",
"lv": "5 页"
},
{
"id": "gaudizac",
"b": "gaudi",
"es": "El arquitecto que copiaba a los árboles",
"zh": "向大树学习的建筑师",
"by": "本应用原创短文",
"cl": "B2",
"seg": [
[
"En junio de 1926, un tranvía atropelló en Barcelona a un anciano mal vestido. Como parecía un mendigo, tardaron en atenderlo. Era Antoni Gaudí, el arquitecto más famoso de la ciudad.",
"1926 年 6 月，巴塞罗那一辆电车撞倒了一位衣着破旧的老人。因为他看着像乞丐，很久才有人救治。他就是城里最有名的建筑师安东尼·高迪。",
"In June 1926, a tram knocked down a badly dressed old man in Barcelona. As he looked like a beggar, it took a while before he was treated. He was Antoni Gaudí, the city's most famous architect."
],
[
"De niño, las enfermedades le impedían jugar como los demás, así que se entretenía observando caracoles, huesos y árboles. «Mi maestro es la naturaleza», diría más tarde.",
"小时候，疾病让他不能像别人那样玩，他就观察蜗牛、骨头和树木来打发时间。后来他说，大自然就是他的老师。",
"As a boy, illness prevented him from playing like the others, so he amused himself watching snails, bones and trees. Nature, he would later say, was his teacher."
],
[
"Sus columnas se ramifican como troncos y sus balcones parecen máscaras. En una época en la que se valoraba la línea recta, muchos se burlaron de él.",
"他的柱子像树干一样分叉，阳台像面具。在那个推崇直线的年代，很多人嘲笑他。",
"His columns branch like tree trunks and his balconies look like masks. At a time when straight lines were prized, many people made fun of him."
],
[
"Dedicó los últimos años de su vida por completo a la Sagrada Familia, a sabiendas de que no la vería terminada. Cuando le metían prisa, respondía que su cliente no la tenía.",
"他把生命最后的岁月完全献给圣家堂，明知自己看不到它完工。别人催他时，他就说：我的客户不着急。",
"He devoted the last years of his life entirely to the Sagrada Familia, knowing that he wouldn't see it finished. When people hurried him, he replied that his client was in no rush."
],
[
"Más de un siglo después, arquitectos con ordenadores han seguido interpretando sus maquetas. Pocas personas han dejado un trabajo que haya ocupado a tantas generaciones.",
"一个多世纪后，建筑师们用电脑继续解读他的模型。很少有人留下的工作，能让这么多代人忙碌。",
"More than a century later, architects with computers have gone on interpreting his models. Few people have left behind a job that has occupied so many generations."
]
],
"q": [
"¿Empezarías un proyecto sabiendo que no lo verías acabado? ¿Por qué?",
"明知看不到完工，你还会开始一个项目吗？为什么？",
"Would you start a project knowing you wouldn't see it finished? Why?"
],
"ic": "26EA",
"lv": "5 页"
},
{
"id": "horariozac",
"b": "horario",
"es": "¿Por qué cenan tan tarde los españoles?",
"zh": "西班牙人为什么这么晚吃晚饭？",
"by": "本应用原创短文",
"cl": "B2",
"seg": [
[
"A mi prima Lena, que vive en Berlín, los horarios españoles le parecen de locos. «¿Cómo podéis cenar a la hora a la que yo me acuesto?», me preguntó el verano pasado.",
"我表姐 Lena 住在柏林，她觉得西班牙的作息简直疯了。“我睡觉的时候你们才吃晚饭，怎么受得了？”去年夏天她问我。",
"My cousin Lena, who lives in Berlin, thinks Spanish timetables are crazy. “How can you have dinner at the time I go to bed?” she asked me last summer."
],
[
"Lo que casi nadie sabe es que España tiene una hora que no le corresponde. Por su posición, debería compartirla con Londres, pero en 1940 se adelantaron los relojes y nunca se corrigió.",
"几乎没人知道，西班牙用的时间其实不对。按地理位置，它应该和伦敦同一时间，但 1940 年把钟拨快了，之后再没改回来。",
"What hardly anyone knows is that Spain is on a time that isn't really its own. Given its position, it should share London's, but in 1940 the clocks were put forward and it was never corrected."
],
[
"Así que, según el sol, no comemos a las dos, sino más bien a la una. No es que seamos tan raros: son nuestros relojes los que van adelantados.",
"所以按太阳来算，我们不是两点吃午饭，而更像是一点。不是我们怪，是我们的钟走快了。",
"So, going by the sun, we don't have lunch at two, but more like one. It's not that we're so strange: it's our clocks that are fast."
],
[
"Aun así, tiene sus inconvenientes. Mis padres llegan tarde del trabajo y, entre unas cosas y otras, dormimos menos de lo que deberíamos.",
"不过这也有坏处。爸妈下班晚，这样那样的事一多，我们睡得比该睡的少。",
"Even so, it has its drawbacks. My parents get home late from work and, what with one thing and another, we sleep less than we should."
],
[
"Al final de sus vacaciones, a Lena le costó volver a cenar a las seis. «Lo malo de acostumbrarse a las noches de verano», me escribió, «es que luego las echas de menos».",
"假期结束时，Lena 很难再习惯六点吃晚饭。“习惯了夏天的夜晚，坏处就是，”她写信给我，“以后会想念它们。”",
"At the end of her holidays, Lena found it hard to go back to having dinner at six. “The trouble with getting used to summer nights,” she wrote, “is that you miss them afterwards.”"
]
],
"q": [
"¿Qué horario te parece más sano, el español o el de tu país? Justifica tu respuesta.",
"你觉得西班牙的作息和你们国家的，哪个更健康？说明理由。",
"Which timetable do you think is healthier, the Spanish one or your country's? Justify your answer."
],
"ic": "1F558",
"lv": "5 页"
},
{
"id": "cartazac",
"b": "carta",
"es": "Una carta desde Madrid",
"zh": "来自马德里的信",
"by": "本应用原创短文，人物为虚构",
"cl": "B2",
"seg": [
[
"Querida amiga: Ya sé que hoy en día nadie escribe cartas, pero quería que tuvieras algo que no se pudiera borrar con un dedo.",
"亲爱的朋友：我知道现在没人写信了，但我想让你拥有一样手指一划删不掉的东西。",
"Dear friend: I know nobody writes letters nowadays, but I wanted you to have something that couldn't be deleted with a finger."
],
[
"El barrio sigue más o menos igual, aunque han cerrado la papelería de don Julián. Al pasar por delante me acordé de cuando nos gastábamos allí toda la paga en pegatinas.",
"小区还是老样子，不过胡利安先生的文具店关门了。路过的时候，我想起我们把零花钱全花在那儿买贴纸的日子。",
"The neighbourhood's more or less the same, although Don Julián's stationery shop has closed. Walking past, I remembered when we used to spend all our pocket money there on stickers."
],
[
"Te confieso que al principio me enfadé contigo por marcharte, como si hubieras podido elegir. Ahora entiendo que para ti tuvo que ser mucho más difícil.",
"我得承认，一开始我气你离开，好像你有得选似的。现在我明白，对你来说一定难得多。",
"I confess that at first I was angry with you for leaving, as if you'd had any choice. Now I understand that it must have been much harder for you."
],
[
"En clase hay un chico nuevo que no conoce a nadie. El otro día me senté a su lado, porque pensé que a ti te habría gustado que alguien hiciera lo mismo.",
"班里来了个新同学，谁都不认识。那天我坐到了他旁边，因为我想，当初你也会希望有人这样做。",
"There's a new boy in class who doesn't know anyone. The other day I sat next to him, because I thought you would have liked someone to do the same."
],
[
"Ojalá puedas venir en verano. Y si no puede ser, da igual cuánto tiempo pase: cuando nos veamos, seguiremos la conversación justo donde la dejamos. Un abrazo enorme, Lucía.",
"但愿你夏天能来。要是不行，过多久都没关系：见面的时候，我们会从上次停下的地方接着聊。大大的拥抱，Lucía。",
"I hope you can come in the summer. And if it's not possible, it doesn't matter how much time goes by: when we meet, we'll pick up the conversation right where we left it. A huge hug, Lucía."
]
],
"q": [
"Escribe una carta a alguien que se fue o a quien dejaste atrás.",
"给一个离开的人，或者你离开时告别的人写封信。",
"Write a letter to someone who left or whom you left behind."
],
"ic": "1F48C",
"lv": "5 页"
},
{
"id": "sinmovilzac",
"b": "sinmovil",
"es": "Un día sin pantallas",
"zh": "没有屏幕的一天",
"by": "本应用原创短文",
"cl": "B2",
"seg": [
[
"«Te apuesto diez euros a que no aguantas un día entero sin el móvil», me soltó mi hermana. Tendría que haberme callado, pero soy incapaz de rechazar un reto.",
"“我赌十欧元，你一整天不用手机肯定受不了。”姐姐对我说。我本该闭嘴，可我就是没法拒绝挑战。",
"“I bet you ten euros you can't last a whole day without your phone,” my sister blurted out. I should have kept quiet, but I'm incapable of turning down a challenge."
],
[
"A la media hora ya me había llevado la mano al bolsillo siete veces. Era como si me faltara un trozo de mí mismo, y eso, la verdad, me asustó un poco.",
"才半小时，我的手已经摸了七次口袋。好像身体缺了一块，说实话，这让我有点害怕。",
"Within half an hour I'd already put my hand in my pocket seven times. It was as if a piece of me were missing, and that, to be honest, scared me a little."
],
[
"En el autobús no tuve más remedio que mirar por la ventanilla. Llevaba dos años haciendo ese recorrido y jamás había visto el mural que hay frente a la biblioteca.",
"在公交车上，我只好看窗外。这条路我走了两年，从来没注意过图书馆对面的壁画。",
"On the bus I had no choice but to look out of the window. I'd been doing that journey for two years and had never seen the mural opposite the library."
],
[
"Por la tarde, a falta de vídeos, acabé ayudando a mi abuelo con el huerto. Me contó cosas de mi padre que él seguramente preferiría que yo no supiera.",
"下午没有视频可看，我就去帮爷爷种菜。他讲了些爸爸的事，爸爸大概不希望我知道。",
"In the afternoon, for lack of videos, I ended up helping my grandfather with the garden. He told me things about my father that he'd surely rather I didn't know."
],
[
"Gané los diez euros. Al encender el móvil tenía ciento doce mensajes, y me di cuenta de que no me había perdido absolutamente nada.",
"我赢了十欧元。打开手机，有一百一十二条消息，我发现自己什么都没有错过。",
"I won the ten euros. When I switched on my phone I had a hundred and twelve messages, and I realised that I hadn't missed anything at all."
]
],
"q": [
"¿Usamos el móvil o nos usa él a nosotros? Argumenta tu respuesta.",
"是我们在用手机，还是手机在用我们？说说你的理由。",
"Do we use our phones, or do they use us? Give reasons for your answer."
],
"ic": "1F4F5",
"lv": "5 页"
},
{
"id": "ladronzac",
"b": "ladron",
"es": "El ladrón de bocadillos",
"zh": "三明治小偷",
"by": "本应用原创短文，人物为虚构",
"cl": "B2",
"seg": [
[
"Que desaparezca un bocadillo puede ser un despiste. Que desaparezcan tres en una semana, siempre a la misma hora, ya empieza a oler a delito.",
"一个三明治不见了，可能是疏忽。一个星期不见三个，还总在同一时间，就有点像犯罪了。",
"One missing sandwich may be an oversight. Three missing in a week, always at the same time, starts to smell of crime."
],
[
"Las sospechas recayeron en Bruno, que siempre tiene hambre. Él juraba que no había sido, pero cuanto más lo negaba, menos lo creíamos.",
"大家怀疑布鲁诺，因为他总是饿。他发誓不是自己，可他越否认，我们越不信。",
"Suspicion fell on Bruno, who's always hungry. He swore it wasn't him, but the more he denied it, the less we believed him."
],
[
"A mí algo no me cuadraba: ¿por qué iba a dejar el ladrón la servilleta mordida? Propuse que montáramos guardia antes de acusar a nadie.",
"我觉得有点不对劲：小偷为什么要留下咬过的餐巾纸？我提议在指责任何人之前先守着看看。",
"Something didn't add up for me: why would the thief leave the napkin chewed? I suggested we keep watch before accusing anyone."
],
[
"El jueves, escondidos en el armario y conteniendo la risa, oímos un ruido en la ventana. Unas patas naranjas aterrizaron sobre la mesa con una elegancia envidiable.",
"星期四，我们躲在柜子里憋着笑，听到窗边有动静。几只橘色的爪子优雅地落在桌上，令人羡慕。",
"On Thursday, hidden in the cupboard and holding back our laughter, we heard a noise at the window. Some orange paws landed on the table with enviable elegance."
],
[
"La gata agarró el botín y saltó al jardín. La seguimos a cierta distancia hasta un arbusto, bajo el cual la esperaban cuatro gatitos hambrientos.",
"母猫叼起战利品跳进花园。我们远远跟着，来到一丛灌木前，下面有四只饿着肚子的小猫在等她。",
"The cat grabbed the loot and jumped into the garden. We followed her at a distance to a bush, beneath which four hungry kittens were waiting for her."
],
[
"Ahora la clase entera se turna para darles de comer. Pero lo más difícil no fue resolver el caso, sino mirar a Bruno a la cara y decirle: «Perdona, nos equivocamos».",
"现在全班轮流喂它们。不过最难的不是破案，而是看着布鲁诺的脸说：“对不起，我们弄错了。”",
"Now the whole class takes turns to feed them. But the hardest thing wasn't solving the case; it was looking Bruno in the face and saying: “Sorry, we got it wrong.”"
]
],
"q": [
"¿Por qué acusamos tan rápido a los demás? ¿Te ha pasado alguna vez?",
"我们为什么这么快就指责别人？你遇到过这种事吗？",
"Why are we so quick to accuse others? Has it ever happened to you?"
],
"ic": "1F575",
"lv": "6 页"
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
},
{
"l": "A1",
"s": "pas",
"q": "Hoy ___ mucho calor.",
"o": [
"hace",
"hizo",
"haces"
],
"es": "Hoy hace mucho calor.",
"zh": "今天很热。",
"en": "It's very hot today.",
"y": "说今天的天气用 hace。"
},
{
"l": "A1",
"s": "pas",
"q": "Ahora ___ en casa.",
"o": [
"estoy",
"estaba",
"estuve"
],
"es": "Ahora estoy en casa.",
"zh": "现在我在家。",
"en": "I'm at home now.",
"y": "ahora（现在）用现在时 estoy。"
},
{
"l": "A1",
"s": "pas",
"q": "Todos los días ___ leche.",
"o": [
"bebo",
"bebió",
"beber"
],
"es": "Todos los días bebo leche.",
"zh": "我每天喝牛奶。",
"en": "I drink milk every day.",
"y": "每天做的事用现在时：bebo。"
},
{
"l": "A1",
"s": "pas",
"q": "Hoy es lunes. Ayer fue ___.",
"o": [
"domingo",
"martes",
"jueves"
],
"es": "Hoy es lunes. Ayer fue domingo.",
"zh": "今天是星期一。昨天是星期天。",
"en": "Today is Monday. Yesterday was Sunday.",
"y": "星期一的前一天是 domingo。"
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
},
{
"l": "A1",
"s": "subj",
"q": "¡___ aquí, por favor!",
"o": [
"Ven",
"Vienes",
"Venir"
],
"es": "¡Ven aquí, por favor!",
"zh": "请到这儿来！",
"en": "Come here, please!",
"y": "叫人做事用命令式：ven。"
},
{
"l": "A1",
"s": "subj",
"q": "¡___ la puerta!",
"o": [
"Abre",
"Abres",
"Abrir"
],
"es": "¡Abre la puerta!",
"zh": "把门打开！",
"en": "Open the door!",
"y": "命令式：abre。"
},
{
"l": "A1",
"s": "subj",
"q": "Niños, ¡___ el libro!",
"o": [
"abrid",
"abre",
"abro"
],
"es": "Niños, ¡abrid el libro!",
"zh": "孩子们，打开书！",
"en": "Children, open the book!",
"y": "对好几个人说，用 abrid。"
},
{
"l": "A1",
"s": "subj",
"q": "¡___, un coche!",
"o": [
"Cuidado",
"Cuatro",
"Cuando"
],
"es": "¡Cuidado, un coche!",
"zh": "小心，有车！",
"en": "Careful, a car!",
"y": "提醒危险说 ¡cuidado!"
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
},
{
"l": "A1",
"s": "pron",
"q": "___ llamo Ana.",
"o": [
"Me",
"Mi",
"Yo"
],
"es": "Me llamo Ana.",
"zh": "我叫 Ana。",
"en": "My name is Ana.",
"y": "“我叫”是固定说法 me llamo。"
},
{
"l": "A1",
"s": "pron",
"q": "¿Cómo ___ llamas?",
"o": [
"te",
"tú",
"se"
],
"es": "¿Cómo te llamas?",
"zh": "你叫什么名字？",
"en": "What's your name?",
"y": "问对方用 te llamas。"
},
{
"l": "A1",
"s": "pron",
"q": "___ gustan los perros.",
"o": [
"Me",
"Yo",
"Mis"
],
"es": "Me gustan los perros.",
"zh": "我喜欢狗。",
"en": "I like dogs.",
"y": "“我喜欢”前面用 me。"
},
{
"l": "A1",
"s": "pron",
"q": "Este es ___ hermano.",
"o": [
"mi",
"me",
"mis"
],
"es": "Este es mi hermano.",
"zh": "这是我的哥哥（弟弟）。",
"en": "This is my brother.",
"y": "一个人，“我的”是 mi。"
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
},
{
"l": "A1",
"s": "ser",
"q": "Yo ___ de China.",
"o": [
"soy",
"estoy",
"es"
],
"es": "Yo soy de China.",
"zh": "我是中国人。",
"en": "I'm from China.",
"y": "来自哪里用 ser：soy。"
},
{
"l": "A1",
"s": "ser",
"q": "El libro ___ en la mesa.",
"o": [
"está",
"es",
"hay"
],
"es": "El libro está en la mesa.",
"zh": "书在桌子上。",
"en": "The book is on the table.",
"y": "东西在哪里用 estar：está。"
},
{
"l": "A1",
"s": "ser",
"q": "¿___ un parque aquí?",
"o": [
"Hay",
"Está",
"Es"
],
"es": "¿Hay un parque aquí?",
"zh": "这里有公园吗？",
"en": "Is there a park here?",
"y": "问“有没有”用 hay。"
},
{
"l": "A1",
"s": "ser",
"q": "Mi madre ___ muy guapa.",
"o": [
"es",
"están",
"son"
],
"es": "Mi madre es muy guapa.",
"zh": "我妈妈很漂亮。",
"en": "My mother is very pretty.",
"y": "人的特点用 ser：es。"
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
},
{
"l": "A1",
"s": "cond",
"q": "Mañana voy a ___ al fútbol.",
"o": [
"jugar",
"juego",
"juega"
],
"es": "Mañana voy a jugar al fútbol.",
"zh": "明天我要踢足球。",
"en": "Tomorrow I'm going to play football.",
"y": "ir a 后面用动词原形。"
},
{
"l": "A1",
"s": "cond",
"q": "¿___ un zumo?",
"o": [
"Quieres",
"Quiero",
"Querer"
],
"es": "¿Quieres un zumo?",
"zh": "你想要果汁吗？",
"en": "Do you want a juice?",
"y": "问对方“你想要”：quieres。"
},
{
"l": "A1",
"s": "cond",
"q": "Tengo sed. Quiero ___ agua.",
"o": [
"beber",
"bebo",
"bebe"
],
"es": "Tengo sed. Quiero beber agua.",
"zh": "我渴了，想喝水。",
"en": "I'm thirsty. I want to drink water.",
"y": "quiero 后面用动词原形。"
},
{
"l": "A1",
"s": "cond",
"q": "El sábado ___ al cine.",
"o": [
"vamos",
"vais",
"ir"
],
"es": "El sábado vamos al cine.",
"zh": "星期六我们去看电影。",
"en": "On Saturday we're going to the cinema.",
"y": "“我们去”是 vamos。"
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
},
{
"l": "A1",
"s": "habla",
"q": "早上见到老师，你说：",
"o": [
"¡Buenos días!",
"¡Buenas noches!",
"¡Adiós!"
],
"es": "¡Buenos días!",
"zh": "早上好！",
"en": "Good morning!",
"y": "早上用 buenos días。"
},
{
"l": "A1",
"s": "habla",
"q": "别人给你一个礼物，你说：",
"o": [
"¡Muchas gracias!",
"¡De nada!",
"¡Perdón!"
],
"es": "¡Muchas gracias!",
"zh": "非常感谢！",
"en": "Thank you very much!",
"y": "道谢用 gracias；de nada 是回答别人的感谢。"
},
{
"l": "A1",
"s": "habla",
"q": "服务员问你想喝什么，你说：",
"o": [
"Agua, por favor.",
"Tengo diez años.",
"Me llamo Ana."
],
"es": "Agua, por favor.",
"zh": "水，谢谢。",
"en": "Water, please.",
"y": "请求时加上 por favor。"
},
{
"l": "A1",
"s": "habla",
"q": "朋友问：«¿Qué tal?» 你说：",
"o": [
"Muy bien, ¿y tú?",
"A las cinco.",
"En casa."
],
"es": "Muy bien, ¿y tú?",
"zh": "很好，你呢？",
"en": "Very well, and you?",
"y": "qué tal 是“你好吗”，回答后再问对方。"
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
},
{
"l": "A1",
"s": "oido",
"q": "听一听，她几岁？",
"o": [
"十一岁",
"十二岁",
"两岁"
],
"es": "Mi hermana tiene once años.",
"zh": "我姐姐（妹妹）十一岁。",
"en": "My sister is eleven.",
"y": "once 是十一，doce 是十二。"
},
{
"l": "A1",
"s": "oido",
"q": "听一听，猫在哪里？",
"o": [
"在床上",
"在床下",
"在桌上"
],
"es": "El gato está en la cama.",
"zh": "猫在床上。",
"en": "The cat is on the bed.",
"y": "en la cama 是在床上。"
},
{
"l": "A1",
"s": "oido",
"q": "听一听，他想要什么？",
"o": [
"水",
"牛奶",
"果汁"
],
"es": "Quiero un vaso de agua.",
"zh": "我想要一杯水。",
"en": "I want a glass of water.",
"y": "agua 是水，leche 是牛奶，zumo 是果汁。"
},
{
"l": "A1",
"s": "oido",
"q": "听一听，几点上学？",
"o": [
"九点",
"七点",
"十点"
],
"es": "Voy al colegio a las nueve.",
"zh": "我九点去上学。",
"en": "I go to school at nine.",
"y": "nueve 是九，siete 是七，diez 是十。"
}
]
};
