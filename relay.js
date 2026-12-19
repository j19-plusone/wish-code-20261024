/* Wish Code v2.3.0 · three sections 心愿预测 → 心愿净化 → 心愿实现 → 还愿 → 新心愿.
   Client-side only: nothing typed here is stored or sent. */
(()=>{
const T={
zh:{np:'心愿预测',nf:'心愿净化',nl:'心愿实现',flow:['预测','净化','实现','还愿','新心愿'],
 pd:'写下心愿，以易经、梅花易数与星象推演心愿与运势。',fd:'进入三清山天长观，放下杂念、负面与焦虑。',ld:'把心愿拆成小步，邀请见证，完成后还愿。',
 pTitle:'许下心愿，看见它的走向',pDesc:'易经 · 梅花易数 · 星象学 —— 预测心愿与运势',toPurify:'下一步：心愿净化 →',
 uTitle:'进入三清山 · 天长观',uDesc:'一处放下杂念、负面与焦虑的静地。写下此刻困扰你的念头，看它随云雾散去。（正念放松体验，仅供娱乐）',
 wLbl:'此刻的杂念、负面或焦虑',wPh:'写下让你分心或不安的念头……',release:'净化 · 让它散去',breath:'静心呼吸',bIn:'缓缓吸气……',bOut:'轻轻呼气……',bStop:'结束呼吸',
 released:'它已经随云雾散去。心，轻了一点。',empty:'先写下一点困扰你的念头，或直接开始静心呼吸。',again:'再净化一个念头',
 uPriv:'写下的内容只在此页面显示，净化后即消失；不会被保存，也不会发送到任何地方。',enter:'进入天长观 · 三清山',toFulfill:'下一步：心愿实现 →',
 lTitle:'把心愿变成行动',lDesc:'把心愿拆成几个小步骤，一步步打卡；邀请朋友见证；完成后还愿，再许下一个心愿。',
 yourWish:'你的心愿',wishPh:'写下你想实现的心愿……',make:'生成行动清单',
 steps:['把心愿写清楚：我想要的是什么，为什么重要。','迈出今天就能完成的第一小步（15 分钟以内）。','找出一位可以支持或见证你的人，告诉他你的心愿。','为这个心愿安排一个固定的时间，每周至少一次。','回顾进展，调整下一步；完成时，记得还愿与感恩。'],
 progress:'已完成 {d} / {n} 步',dlSteps:'下载行动清单',fileTitle:'Wish Code · 心愿实现 · 行动清单',
 witTitle:'邀请朋友作见证',witDesc:'把邀请分享给一位朋友，请他见证你的心愿与行动。',invite:'邀请朋友见证',
 shareText:'我在 Wish Code 许下了一个心愿，邀请你做我的见证，陪我一步步实现它。',copied:'邀请链接已复制。',shareFail:'无法分享，请手动复制链接：',
 pairTitle:'心愿配对',soon:'即将推出',pairDesc:'让许愿的人与能帮助实现心愿的人、或有相同心愿的伙伴相遇。',pair:['朋友见证','同愿伙伴','助愿人'],
 vowTitle:'还愿 · 新心愿',vowDesc:'心愿完成后，在这里还愿感恩，然后回到心愿预测，许下一个新心愿。',vow:'还愿 · 许下新心愿',vowDone:'感恩还愿。愿你的下一个心愿也如愿以偿。',
 planNote:'清单只保存在当前页面，离开或刷新即清除；可下载保存。'},
en:{np:'Wish Predict',nf:'Wish Purify',nl:'Wish Fulfill',flow:['Predict','Purify','Fulfill','Give thanks','New wish'],
 pd:'Write your wish; the I Ching, Meihua Yishu and astrology read your wish and fortune.',fd:'Enter Tianchang Temple on Sanqing Mountain and let go of distracting thoughts, negativity and anxiety.',ld:'Turn your wish into small steps, invite a witness, and give thanks when it comes true.',
 pTitle:'Make a wish and see where it leads',pDesc:'I Ching · Meihua Yishu · Astrology — predicting your wish and fortune',toPurify:'Next: Wish Purify →',
 uTitle:'Enter Sanqing Mountain · Tianchang Temple',uDesc:'A quiet sanctuary to let go of distracting thoughts, negativity and anxiety. Write down what is weighing on you and watch it dissolve into mist. (A mindfulness moment, for entertainment.)',
 wLbl:'A distracting thought, negativity or anxiety',wPh:'Write the thought that unsettles you…',release:'Purify · let it go',breath:'Calm breathing',bIn:'Breathe in slowly…',bOut:'Breathe out gently…',bStop:'End breathing',
 released:'It has dissolved into the mist. Your mind feels a little lighter.',empty:'Write down a thought first, or simply start calm breathing.',again:'Purify another thought',
 uPriv:'What you write appears only on this page and disappears once purified; it is never saved or sent anywhere.',enter:'Enter Tianchang Temple · Sanqing Mountain',toFulfill:'Next: Wish Fulfill →',
 lTitle:'Turn your wish into action',lDesc:'Break your wish into a few small steps and check them off; invite a friend as witness; when it is done, give thanks and make a new wish.',
 yourWish:'Your wish',wishPh:'Write the wish you want to fulfil…',make:'Create action list',
 steps:['Write your wish clearly: what do I want, and why does it matter?','Take the first small step you can finish today (within 15 minutes).','Find someone who can support or witness you, and tell them your wish.','Set a regular time for this wish, at least once a week.','Review your progress and adjust the next step; when it is done, give thanks.'],
 progress:'{d} of {n} steps done',dlSteps:'Download action list',fileTitle:'Wish Code · Wish Fulfill · Action list',
 witTitle:'Invite a friend as witness',witDesc:'Share the invitation with a friend and ask them to witness your wish and your steps.',invite:'Invite a friend as witness',
 shareText:'I made a wish on Wish Code and invite you to be my witness as I bring it to life, step by step.',copied:'Invitation link copied.',shareFail:'Could not share; please copy the link:',
 pairTitle:'Wish pairing',soon:'Coming soon',pairDesc:'Connecting people who make a wish with those who can help fulfil it, or with companions who share the same wish.',pair:['Friend witness','Same-wish companion','Wish helper'],
 vowTitle:'Give thanks · New wish',vowDesc:'When your wish comes true, give thanks here, then return to Wish Predict to make a new wish.',vow:'Give thanks · Make a new wish',vowDone:'Thank you, and well done. May your next wish come true too.',
 planNote:'The list stays on this page only and is cleared when you leave or reload; download it to keep it.'},
de:{np:'Wunsch-Deutung',nf:'Wunsch-Klärung',nl:'Wunsch-Erfüllung',flow:['Deutung','Klärung','Erfüllung','Danken','Neuer Wunsch'],
 pd:'Schreib deinen Wunsch; I Ging, Meihua Yishu und Astrologie deuten Wunsch und Glück.',fd:'Betritt den Tianchang-Tempel auf dem Sanqing-Berg und lass Grübeln, Negatives und Ängste los.',ld:'Mach aus deinem Wunsch kleine Schritte, lade einen Zeugen ein und danke, wenn er wahr wird.',
 pTitle:'Wünsch dir etwas und sieh, wohin es führt',pDesc:'I Ging · Meihua Yishu · Astrologie – Deutung von Wunsch und Glück',toPurify:'Weiter: Wunsch-Klärung →',
 uTitle:'Betritt den Sanqing-Berg · Tianchang-Tempel',uDesc:'Ein stiller Ort, um Grübeln, Negatives und Ängste loszulassen. Schreib auf, was dich belastet, und sieh zu, wie es sich im Nebel auflöst. (Ein Moment der Achtsamkeit, zur Unterhaltung.)',
 wLbl:'Ein störender Gedanke, Negatives oder Angst',wPh:'Schreib den Gedanken auf, der dich beunruhigt …',release:'Klären · loslassen',breath:'Ruhiges Atmen',bIn:'Langsam einatmen …',bOut:'Sanft ausatmen …',bStop:'Atmen beenden',
 released:'Es hat sich im Nebel aufgelöst. Dein Geist fühlt sich etwas leichter an.',empty:'Schreib zuerst einen Gedanken auf oder beginne einfach mit dem ruhigen Atmen.',again:'Einen weiteren Gedanken klären',
 uPriv:'Was du schreibst, erscheint nur auf dieser Seite und verschwindet nach der Klärung; es wird nie gespeichert oder gesendet.',enter:'Tianchang-Tempel betreten · Sanqing-Berg',toFulfill:'Weiter: Wunsch-Erfüllung →',
 lTitle:'Mach aus deinem Wunsch Taten',lDesc:'Teile deinen Wunsch in kleine Schritte und hake sie ab; lade einen Freund als Zeugen ein; ist er erfüllt, danke und wünsch dir etwas Neues.',
 yourWish:'Dein Wunsch',wishPh:'Schreib den Wunsch, den du erfüllen möchtest …',make:'Aktionsliste erstellen',
 steps:['Formuliere deinen Wunsch klar: Was möchte ich, und warum ist es mir wichtig?','Mach heute den ersten kleinen Schritt (in höchstens 15 Minuten).','Finde jemanden, der dich unterstützt oder bezeugt, und erzähl ihm von deinem Wunsch.','Plane eine feste Zeit für diesen Wunsch ein, mindestens einmal pro Woche.','Prüfe deinen Fortschritt und passe den nächsten Schritt an; wenn er erfüllt ist, danke.'],
 progress:'{d} von {n} Schritten erledigt',dlSteps:'Aktionsliste herunterladen',fileTitle:'Wish Code · Wunsch-Erfüllung · Aktionsliste',
 witTitle:'Einen Freund als Zeugen einladen',witDesc:'Teile die Einladung mit einem Freund und bitte ihn, deinen Wunsch und deine Schritte zu bezeugen.',invite:'Freund als Zeugen einladen',
 shareText:'Ich habe bei Wish Code einen Wunsch geäußert und lade dich ein, mein Zeuge zu sein, während ich ihn Schritt für Schritt verwirkliche.',copied:'Einladungslink kopiert.',shareFail:'Teilen nicht möglich; bitte kopiere den Link:',
 pairTitle:'Wunsch-Matching',soon:'Demnächst',pairDesc:'Menschen mit einem Wunsch treffen auf Menschen, die helfen können, ihn zu erfüllen, oder auf Gefährten mit demselben Wunsch.',pair:['Freund als Zeuge','Gefährte mit gleichem Wunsch','Wunschhelfer'],
 vowTitle:'Danken · Neuer Wunsch',vowDesc:'Wenn dein Wunsch wahr wird, danke hier und kehre zur Wunsch-Deutung zurück, um dir etwas Neues zu wünschen.',vow:'Danken · Neuen Wunsch äußern',vowDone:'Danke und gut gemacht. Möge auch dein nächster Wunsch wahr werden.',
 planNote:'Die Liste bleibt nur auf dieser Seite und wird beim Verlassen oder Neuladen gelöscht; lade sie herunter, um sie zu behalten.'},
fr:{np:'Prédiction du vœu',nf:'Purification du vœu',nl:'Réalisation du vœu',flow:['Prédire','Purifier','Réaliser','Remercier','Nouveau vœu'],
 pd:'Écrivez votre vœu ; le Yi Jing, le Mei Hua Yi Shu et l’astrologie lisent votre vœu et votre fortune.',fd:'Entrez au temple Tianchang sur la montagne Sanqing et laissez partir pensées parasites, négativité et anxiété.',ld:'Transformez votre vœu en petites étapes, invitez un témoin et remerciez lorsqu’il se réalise.',
 pTitle:'Faites un vœu et voyez où il mène',pDesc:'Yi Jing · Mei Hua Yi Shu · Astrologie — prédire votre vœu et votre fortune',toPurify:'Suivant : Purification du vœu →',
 uTitle:'Entrez sur la montagne Sanqing · Temple Tianchang',uDesc:'Un sanctuaire paisible pour laisser partir pensées parasites, négativité et anxiété. Écrivez ce qui vous pèse et regardez-le se dissoudre dans la brume. (Un moment de pleine conscience, à titre de divertissement.)',
 wLbl:'Une pensée parasite, de la négativité ou de l’anxiété',wPh:'Écrivez la pensée qui vous trouble…',release:'Purifier · laisser partir',breath:'Respiration calme',bIn:'Inspirez lentement…',bOut:'Expirez doucement…',bStop:'Terminer la respiration',
 released:'Elle s’est dissoute dans la brume. Votre esprit est un peu plus léger.',empty:'Écrivez d’abord une pensée, ou commencez simplement la respiration calme.',again:'Purifier une autre pensée',
 uPriv:'Ce que vous écrivez n’apparaît que sur cette page et disparaît après la purification ; rien n’est enregistré ni envoyé.',enter:'Entrer au temple Tianchang · Montagne Sanqing',toFulfill:'Suivant : Réalisation du vœu →',
 lTitle:'Transformez votre vœu en action',lDesc:'Divisez votre vœu en petites étapes et cochez-les ; invitez un ami comme témoin ; une fois réalisé, remerciez et faites un nouveau vœu.',
 yourWish:'Votre vœu',wishPh:'Écrivez le vœu que vous voulez réaliser…',make:'Créer la liste d’actions',
 steps:['Formulez clairement votre vœu : que veux-je, et pourquoi est-ce important ?','Faites aujourd’hui un premier petit pas (en 15 minutes maximum).','Trouvez une personne qui peut vous soutenir ou être témoin, et parlez-lui de votre vœu.','Réservez un moment régulier à ce vœu, au moins une fois par semaine.','Faites le point et ajustez l’étape suivante ; une fois réalisé, remerciez.'],
 progress:'{d} étapes sur {n} terminées',dlSteps:'Télécharger la liste d’actions',fileTitle:'Wish Code · Réalisation du vœu · Liste d’actions',
 witTitle:'Inviter un ami comme témoin',witDesc:'Partagez l’invitation avec un ami et demandez-lui d’être témoin de votre vœu et de vos étapes.',invite:'Inviter un ami comme témoin',
 shareText:'J’ai fait un vœu sur Wish Code et je t’invite à être mon témoin pendant que je le réalise, étape par étape.',copied:'Lien d’invitation copié.',shareFail:'Partage impossible ; copiez le lien :',
 pairTitle:'Jumelage de vœux',soon:'Bientôt',pairDesc:'Relier les personnes qui font un vœu à celles qui peuvent aider à le réaliser, ou à des compagnons partageant le même vœu.',pair:['Ami témoin','Compagnon du même vœu','Aide au vœu'],
 vowTitle:'Remercier · Nouveau vœu',vowDesc:'Quand votre vœu se réalise, remerciez ici, puis revenez à la Prédiction du vœu pour faire un nouveau vœu.',vow:'Remercier · Faire un nouveau vœu',vowDone:'Merci et bravo. Que votre prochain vœu se réalise aussi.',
 planNote:'La liste reste uniquement sur cette page et disparaît si vous quittez ou rechargez ; téléchargez-la pour la garder.'},
it:{np:'Predizione del desiderio',nf:'Purificazione del desiderio',nl:'Realizzazione del desiderio',flow:['Predire','Purificare','Realizzare','Ringraziare','Nuovo desiderio'],
 pd:'Scrivi il tuo desiderio; I Ching, Meihua Yishu e astrologia leggono il desiderio e la fortuna.',fd:'Entra nel tempio Tianchang sul monte Sanqing e lascia andare pensieri distratti, negatività e ansia.',ld:'Trasforma il desiderio in piccoli passi, invita un testimone e ringrazia quando si avvera.',
 pTitle:'Esprimi un desiderio e scopri dove porta',pDesc:'I Ching · Meihua Yishu · Astrologia — predire il desiderio e la fortuna',toPurify:'Avanti: Purificazione del desiderio →',
 uTitle:'Entra sul monte Sanqing · Tempio Tianchang',uDesc:'Un santuario tranquillo per lasciare andare pensieri distratti, negatività e ansia. Scrivi ciò che ti pesa e guardalo dissolversi nella nebbia. (Un momento di consapevolezza, a scopo di intrattenimento.)',
 wLbl:'Un pensiero distratto, negatività o ansia',wPh:'Scrivi il pensiero che ti inquieta…',release:'Purifica · lascia andare',breath:'Respiro calmo',bIn:'Inspira lentamente…',bOut:'Espira dolcemente…',bStop:'Termina il respiro',
 released:'Si è dissolto nella nebbia. La mente è un po’ più leggera.',empty:'Scrivi prima un pensiero, oppure inizia semplicemente il respiro calmo.',again:'Purifica un altro pensiero',
 uPriv:'Ciò che scrivi appare solo su questa pagina e scompare dopo la purificazione; non viene mai salvato né inviato.',enter:'Entra nel tempio Tianchang · Monte Sanqing',toFulfill:'Avanti: Realizzazione del desiderio →',
 lTitle:'Trasforma il desiderio in azione',lDesc:'Dividi il desiderio in piccoli passi e spuntali; invita un amico come testimone; quando si avvera, ringrazia ed esprimi un nuovo desiderio.',
 yourWish:'Il tuo desiderio',wishPh:'Scrivi il desiderio che vuoi realizzare…',make:'Crea la lista delle azioni',
 steps:['Scrivi chiaramente il desiderio: cosa voglio e perché è importante?','Fai oggi il primo piccolo passo (entro 15 minuti).','Trova qualcuno che possa sostenerti o farti da testimone e raccontagli il tuo desiderio.','Dedica un momento fisso a questo desiderio, almeno una volta a settimana.','Rivedi i progressi e adatta il passo successivo; quando si avvera, ringrazia.'],
 progress:'{d} passi su {n} completati',dlSteps:'Scarica la lista delle azioni',fileTitle:'Wish Code · Realizzazione del desiderio · Lista delle azioni',
 witTitle:'Invita un amico come testimone',witDesc:'Condividi l’invito con un amico e chiedigli di essere testimone del tuo desiderio e dei tuoi passi.',invite:'Invita un amico come testimone',
 shareText:'Ho espresso un desiderio su Wish Code e ti invito a essere il mio testimone mentre lo realizzo, passo dopo passo.',copied:'Link di invito copiato.',shareFail:'Condivisione non riuscita; copia il link:',
 pairTitle:'Abbinamento di desideri',soon:'Prossimamente',pairDesc:'Collegare chi esprime un desiderio con chi può aiutare a realizzarlo, o con compagni che hanno lo stesso desiderio.',pair:['Amico testimone','Compagno dello stesso desiderio','Aiutante del desiderio'],
 vowTitle:'Ringrazia · Nuovo desiderio',vowDesc:'Quando il tuo desiderio si avvera, ringrazia qui, poi torna alla Predizione del desiderio per esprimere un nuovo desiderio.',vow:'Ringrazia · Esprimi un nuovo desiderio',vowDone:'Grazie e complimenti. Che anche il tuo prossimo desiderio si avveri.',
 planNote:'La lista resta solo su questa pagina e viene cancellata quando esci o ricarichi; scaricala per conservarla.'},
es:{np:'Predicción del deseo',nf:'Purificación del deseo',nl:'Cumplimiento del deseo',flow:['Predecir','Purificar','Cumplir','Agradecer','Nuevo deseo'],
 pd:'Escribe tu deseo; el I Ching, el Meihua Yishu y la astrología leen tu deseo y tu fortuna.',fd:'Entra en el templo Tianchang del monte Sanqing y deja ir pensamientos dispersos, negatividad y ansiedad.',ld:'Convierte tu deseo en pequeños pasos, invita a un testigo y agradece cuando se cumpla.',
 pTitle:'Pide un deseo y mira adónde te lleva',pDesc:'I Ching · Meihua Yishu · Astrología: predicción del deseo y la fortuna',toPurify:'Siguiente: Purificación del deseo →',
 uTitle:'Entra en el monte Sanqing · Templo Tianchang',uDesc:'Un santuario tranquilo para dejar ir pensamientos dispersos, negatividad y ansiedad. Escribe lo que te pesa y mira cómo se disuelve en la niebla. (Un momento de atención plena, con fines de entretenimiento.)',
 wLbl:'Un pensamiento disperso, negatividad o ansiedad',wPh:'Escribe el pensamiento que te inquieta…',release:'Purificar · dejar ir',breath:'Respiración calmada',bIn:'Inhala despacio…',bOut:'Exhala suavemente…',bStop:'Terminar la respiración',
 released:'Se ha disuelto en la niebla. Tu mente se siente un poco más ligera.',empty:'Escribe primero un pensamiento, o simplemente empieza la respiración calmada.',again:'Purificar otro pensamiento',
 uPriv:'Lo que escribes solo aparece en esta página y desaparece al purificarse; nunca se guarda ni se envía.',enter:'Entrar en el templo Tianchang · Monte Sanqing',toFulfill:'Siguiente: Cumplimiento del deseo →',
 lTitle:'Convierte tu deseo en acción',lDesc:'Divide tu deseo en pequeños pasos y márcalos; invita a un amigo como testigo; cuando se cumpla, agradece y pide un nuevo deseo.',
 yourWish:'Tu deseo',wishPh:'Escribe el deseo que quieres cumplir…',make:'Crear lista de acciones',
 steps:['Escribe tu deseo con claridad: ¿qué quiero y por qué es importante?','Da hoy el primer pequeño paso (en 15 minutos como máximo).','Encuentra a alguien que pueda apoyarte o ser tu testigo y cuéntale tu deseo.','Reserva un momento fijo para este deseo, al menos una vez por semana.','Revisa tu avance y ajusta el siguiente paso; cuando se cumpla, agradece.'],
 progress:'{d} de {n} pasos completados',dlSteps:'Descargar lista de acciones',fileTitle:'Wish Code · Cumplimiento del deseo · Lista de acciones',
 witTitle:'Invita a un amigo como testigo',witDesc:'Comparte la invitación con un amigo y pídele que sea testigo de tu deseo y tus pasos.',invite:'Invitar a un amigo como testigo',
 shareText:'Pedí un deseo en Wish Code y te invito a ser mi testigo mientras lo hago realidad, paso a paso.',copied:'Enlace de invitación copiado.',shareFail:'No se pudo compartir; copia el enlace:',
 pairTitle:'Emparejamiento de deseos',soon:'Próximamente',pairDesc:'Conectar a quienes piden un deseo con quienes pueden ayudar a cumplirlo, o con compañeros que tienen el mismo deseo.',pair:['Amigo testigo','Compañero del mismo deseo','Ayudante del deseo'],
 vowTitle:'Agradecer · Nuevo deseo',vowDesc:'Cuando tu deseo se cumpla, agradece aquí y vuelve a la Predicción del deseo para pedir uno nuevo.',vow:'Agradecer · Pedir un nuevo deseo',vowDone:'Gracias y enhorabuena. Que tu próximo deseo también se cumpla.',
 planNote:'La lista solo permanece en esta página y se borra al salir o recargar; descárgala para conservarla.'},
pt:{np:'Previsão do desejo',nf:'Purificação do desejo',nl:'Realização do desejo',flow:['Prever','Purificar','Realizar','Agradecer','Novo desejo'],
 pd:'Escreve o teu desejo; o I Ching, o Meihua Yishu e a astrologia leem o teu desejo e a tua sorte.',fd:'Entra no templo Tianchang no monte Sanqing e larga pensamentos dispersos, negatividade e ansiedade.',ld:'Transforma o desejo em pequenos passos, convida uma testemunha e agradece quando se realizar.',
 pTitle:'Faz um pedido e vê onde ele te leva',pDesc:'I Ching · Meihua Yishu · Astrologia — previsão do desejo e da sorte',toPurify:'Seguinte: Purificação do desejo →',
 uTitle:'Entra no monte Sanqing · Templo Tianchang',uDesc:'Um santuário tranquilo para largar pensamentos dispersos, negatividade e ansiedade. Escreve o que te pesa e vê-o dissipar-se na névoa. (Um momento de atenção plena, para entretenimento.)',
 wLbl:'Um pensamento disperso, negatividade ou ansiedade',wPh:'Escreve o pensamento que te inquieta…',release:'Purificar · largar',breath:'Respiração calma',bIn:'Inspira devagar…',bOut:'Expira suavemente…',bStop:'Terminar a respiração',
 released:'Dissipou-se na névoa. A tua mente sente-se um pouco mais leve.',empty:'Escreve primeiro um pensamento, ou começa simplesmente a respiração calma.',again:'Purificar outro pensamento',
 uPriv:'O que escreves aparece apenas nesta página e desaparece após a purificação; nunca é guardado nem enviado.',enter:'Entrar no templo Tianchang · Monte Sanqing',toFulfill:'Seguinte: Realização do desejo →',
 lTitle:'Transforma o desejo em ação',lDesc:'Divide o desejo em pequenos passos e marca-os; convida um amigo como testemunha; quando se realizar, agradece e faz um novo pedido.',
 yourWish:'O teu desejo',wishPh:'Escreve o desejo que queres realizar…',make:'Criar lista de ações',
 steps:['Escreve o desejo com clareza: o que quero e porque é importante?','Dá hoje o primeiro pequeno passo (em até 15 minutos).','Encontra alguém que te possa apoiar ou testemunhar e conta-lhe o teu desejo.','Reserva um momento fixo para este desejo, pelo menos uma vez por semana.','Revê o progresso e ajusta o próximo passo; quando se realizar, agradece.'],
 progress:'{d} de {n} passos concluídos',dlSteps:'Descarregar lista de ações',fileTitle:'Wish Code · Realização do desejo · Lista de ações',
 witTitle:'Convidar um amigo como testemunha',witDesc:'Partilha o convite com um amigo e pede-lhe que testemunhe o teu desejo e os teus passos.',invite:'Convidar um amigo como testemunha',
 shareText:'Fiz um pedido no Wish Code e convido-te a ser a minha testemunha enquanto o realizo, passo a passo.',copied:'Link de convite copiado.',shareFail:'Não foi possível partilhar; copia o link:',
 pairTitle:'Correspondência de desejos',soon:'Em breve',pairDesc:'Ligar quem faz um pedido a quem pode ajudar a realizá-lo, ou a companheiros com o mesmo desejo.',pair:['Amigo testemunha','Companheiro do mesmo desejo','Ajudante do desejo'],
 vowTitle:'Agradecer · Novo desejo',vowDesc:'Quando o teu desejo se realizar, agradece aqui e volta à Previsão do desejo para fazer um novo pedido.',vow:'Agradecer · Fazer um novo pedido',vowDone:'Obrigado e parabéns. Que o teu próximo desejo também se realize.',
 planNote:'A lista fica apenas nesta página e é apagada ao sair ou recarregar; descarrega-a para a guardar.'},
sv:{np:'Önsketolkning',nf:'Önskerening',nl:'Önskeuppfyllelse',flow:['Tolka','Rena','Uppfylla','Tacka','Ny önskan'],
 pd:'Skriv din önskan; I Ching, Meihua Yishu och astrologi tolkar din önskan och lycka.',fd:'Gå in i Tianchang-templet på Sanqing-berget och släpp distraherande tankar, negativitet och oro.',ld:'Gör din önskan till små steg, bjud in ett vittne och tacka när den går i uppfyllelse.',
 pTitle:'Önska dig något och se vart det leder',pDesc:'I Ching · Meihua Yishu · Astrologi – tolkning av önskan och lycka',toPurify:'Nästa: Önskerening →',
 uTitle:'Gå in på Sanqing-berget · Tianchang-templet',uDesc:'En stilla plats för att släppa distraherande tankar, negativitet och oro. Skriv ner det som tynger dig och se det lösas upp i dimman. (Ett ögonblick av mindfulness, för underhållning.)',
 wLbl:'En distraherande tanke, negativitet eller oro',wPh:'Skriv tanken som oroar dig…',release:'Rena · släpp taget',breath:'Lugn andning',bIn:'Andas in långsamt…',bOut:'Andas ut mjukt…',bStop:'Avsluta andningen',
 released:'Den har lösts upp i dimman. Sinnet känns lite lättare.',empty:'Skriv först ner en tanke, eller börja bara med lugn andning.',again:'Rena en tanke till',
 uPriv:'Det du skriver visas bara på denna sida och försvinner när det renats; det sparas eller skickas aldrig.',enter:'Gå in i Tianchang-templet · Sanqing-berget',toFulfill:'Nästa: Önskeuppfyllelse →',
 lTitle:'Gör din önskan till handling',lDesc:'Dela upp din önskan i små steg och bocka av dem; bjud in en vän som vittne; när den är uppfylld, tacka och önska dig något nytt.',
 yourWish:'Din önskan',wishPh:'Skriv önskan du vill uppfylla…',make:'Skapa handlingslista',
 steps:['Skriv din önskan tydligt: vad vill jag, och varför är det viktigt?','Ta idag det första lilla steget (inom 15 minuter).','Hitta någon som kan stötta dig eller vara vittne och berätta om din önskan.','Avsätt en fast tid för önskan, minst en gång i veckan.','Se över framstegen och justera nästa steg; när den är uppfylld, tacka.'],
 progress:'{d} av {n} steg klara',dlSteps:'Ladda ner handlingslistan',fileTitle:'Wish Code · Önskeuppfyllelse · Handlingslista',
 witTitle:'Bjud in en vän som vittne',witDesc:'Dela inbjudan med en vän och be hen vara vittne till din önskan och dina steg.',invite:'Bjud in en vän som vittne',
 shareText:'Jag önskade mig något på Wish Code och bjuder in dig att vara mitt vittne medan jag förverkligar det, steg för steg.',copied:'Inbjudningslänken kopierad.',shareFail:'Kunde inte dela; kopiera länken:',
 pairTitle:'Önskematchning',soon:'Kommer snart',pairDesc:'Att koppla ihop den som önskar med den som kan hjälpa till att uppfylla önskan, eller med följeslagare med samma önskan.',pair:['Vän som vittne','Följeslagare med samma önskan','Önskehjälpare'],
 vowTitle:'Tacka · Ny önskan',vowDesc:'När din önskan gått i uppfyllelse, tacka här och gå sedan tillbaka till Önsketolkning för att önska något nytt.',vow:'Tacka · Önska något nytt',vowDone:'Tack och bra gjort. Må även din nästa önskan gå i uppfyllelse.',
 planNote:'Listan finns bara på denna sida och rensas när du lämnar eller laddar om; ladda ner den för att behålla den.'},
fi:{np:'Toiveen ennustus',nf:'Toiveen puhdistus',nl:'Toiveen toteutus',flow:['Ennusta','Puhdista','Toteuta','Kiitä','Uusi toive'],
 pd:'Kirjoita toiveesi; Yijing, Meihua Yishu ja astrologia tulkitsevat toiveesi ja onnesi.',fd:'Astu Sanqing-vuoren Tianchang-temppeliin ja päästä irti häiritsevistä ajatuksista, kielteisyydestä ja ahdistuksesta.',ld:'Muuta toive pieniksi askeliksi, kutsu todistaja ja kiitä, kun se toteutuu.',
 pTitle:'Esitä toive ja katso, minne se johtaa',pDesc:'Yijing · Meihua Yishu · Astrologia – toiveen ja onnen ennustus',toPurify:'Seuraavaksi: Toiveen puhdistus →',
 uTitle:'Astu Sanqing-vuorelle · Tianchang-temppeli',uDesc:'Rauhallinen paikka päästää irti häiritsevistä ajatuksista, kielteisyydestä ja ahdistuksesta. Kirjoita, mikä painaa mieltäsi, ja katso sen haihtuvan usvaan. (Tietoisen läsnäolon hetki, viihteeksi.)',
 wLbl:'Häiritsevä ajatus, kielteisyys tai ahdistus',wPh:'Kirjoita ajatus, joka huolestuttaa sinua…',release:'Puhdista · päästä irti',breath:'Rauhallinen hengitys',bIn:'Hengitä hitaasti sisään…',bOut:'Hengitä kevyesti ulos…',bStop:'Lopeta hengitys',
 released:'Se haihtui usvaan. Mielesi tuntuu hieman kevyemmältä.',empty:'Kirjoita ensin ajatus tai aloita suoraan rauhallinen hengitys.',again:'Puhdista toinen ajatus',
 uPriv:'Kirjoittamasi näkyy vain tällä sivulla ja katoaa puhdistuksen jälkeen; sitä ei tallenneta eikä lähetetä minnekään.',enter:'Astu Tianchang-temppeliin · Sanqing-vuori',toFulfill:'Seuraavaksi: Toiveen toteutus →',
 lTitle:'Muuta toive teoiksi',lDesc:'Jaa toive pieniin askeliin ja merkitse ne tehdyiksi; kutsu ystävä todistajaksi; kun toive toteutuu, kiitä ja esitä uusi toive.',
 yourWish:'Toiveesi',wishPh:'Kirjoita toive, jonka haluat toteuttaa…',make:'Luo toimintalista',
 steps:['Kirjoita toiveesi selvästi: mitä haluan ja miksi se on tärkeää?','Ota tänään ensimmäinen pieni askel (enintään 15 minuutissa).','Etsi joku, joka voi tukea sinua tai toimia todistajana, ja kerro hänelle toiveestasi.','Varaa toiveelle säännöllinen aika, vähintään kerran viikossa.','Katso edistymistä ja muokkaa seuraavaa askelta; kun toive toteutuu, kiitä.'],
 progress:'{d} / {n} askelta tehty',dlSteps:'Lataa toimintalista',fileTitle:'Wish Code · Toiveen toteutus · Toimintalista',
 witTitle:'Kutsu ystävä todistajaksi',witDesc:'Jaa kutsu ystävälle ja pyydä häntä todistamaan toiveesi ja askeleesi.',invite:'Kutsu ystävä todistajaksi',
 shareText:'Esitin toiveen Wish Codessa ja kutsun sinut todistajakseni, kun toteutan sen askel askeleelta.',copied:'Kutsulinkki kopioitu.',shareFail:'Jakaminen ei onnistunut; kopioi linkki:',
 pairTitle:'Toiveiden yhdistäminen',soon:'Tulossa pian',pairDesc:'Yhdistetään toiveen esittäjät niihin, jotka voivat auttaa toteuttamaan sen, tai kumppaneihin, joilla on sama toive.',pair:['Ystävä todistajana','Saman toiveen kumppani','Toiveen auttaja'],
 vowTitle:'Kiitä · Uusi toive',vowDesc:'Kun toiveesi toteutuu, kiitä tässä ja palaa Toiveen ennustukseen esittämään uusi toive.',vow:'Kiitä · Esitä uusi toive',vowDone:'Kiitos ja hienoa. Toteutukoon myös seuraava toiveesi.',
 planNote:'Lista pysyy vain tällä sivulla ja tyhjenee, kun poistut tai lataat sivun uudelleen; lataa se talteen.'},
ko:{np:'소원 예측',nf:'소원 정화',nl:'소원 실현',flow:['예측','정화','실현','감사','새 소원'],
 pd:'소원을 적으면 주역, 매화역수, 점성술이 소원과 운세를 읽어 드립니다.',fd:'삼청산 천장관에 들어가 잡념, 부정적인 마음, 불안을 내려놓으세요.',ld:'소원을 작은 단계로 나누고, 증인을 초대하고, 이루어지면 감사하세요.',
 pTitle:'소원을 빌고 그 흐름을 살펴보세요',pDesc:'주역 · 매화역수 · 점성술 — 소원과 운세 예측',toPurify:'다음: 소원 정화 →',
 uTitle:'삼청산에 들어서다 · 천장관',uDesc:'잡념, 부정적인 마음, 불안을 내려놓는 고요한 공간입니다. 지금 마음을 무겁게 하는 생각을 적고 안개 속으로 사라지는 모습을 지켜보세요. (마음챙김 체험, 오락용)',
 wLbl:'잡념, 부정적인 마음 또는 불안',wPh:'마음을 불안하게 하는 생각을 적어 보세요…',release:'정화 · 놓아주기',breath:'편안한 호흡',bIn:'천천히 들이쉬세요…',bOut:'부드럽게 내쉬세요…',bStop:'호흡 마치기',
 released:'안개 속으로 사라졌습니다. 마음이 조금 가벼워졌습니다.',empty:'먼저 생각을 적거나, 바로 편안한 호흡을 시작하세요.',again:'다른 생각 정화하기',
 uPriv:'적은 내용은 이 페이지에만 표시되고 정화 후 사라집니다. 저장되거나 어디로도 전송되지 않습니다.',enter:'천장관 들어가기 · 삼청산',toFulfill:'다음: 소원 실현 →',
 lTitle:'소원을 행동으로 옮기기',lDesc:'소원을 몇 가지 작은 단계로 나누어 체크하고, 친구를 증인으로 초대하세요. 이루어지면 감사하고 새 소원을 비세요.',
 yourWish:'나의 소원',wishPh:'이루고 싶은 소원을 적어 보세요…',make:'행동 목록 만들기',
 steps:['소원을 분명하게 적기: 나는 무엇을 원하고, 왜 중요한가?','오늘 끝낼 수 있는 첫 번째 작은 단계 시작하기(15분 이내).','나를 응원하거나 지켜봐 줄 사람을 찾아 소원을 이야기하기.','이 소원을 위해 정해진 시간을 일주일에 한 번 이상 마련하기.','진행 상황을 돌아보고 다음 단계를 조정하기. 이루어지면 감사하기.'],
 progress:'{n}단계 중 {d}단계 완료',dlSteps:'행동 목록 다운로드',fileTitle:'Wish Code · 소원 실현 · 행동 목록',
 witTitle:'친구를 증인으로 초대',witDesc:'친구에게 초대를 보내 나의 소원과 행동을 지켜봐 달라고 부탁하세요.',invite:'친구를 증인으로 초대',
 shareText:'Wish Code에서 소원을 빌었어요. 제가 한 걸음씩 이루어 가는 과정을 함께 지켜봐 주세요.',copied:'초대 링크가 복사되었습니다.',shareFail:'공유할 수 없습니다. 링크를 복사해 주세요:',
 pairTitle:'소원 매칭',soon:'곧 제공 예정',pairDesc:'소원을 빈 사람과 그 소원을 이루도록 도울 수 있는 사람, 또는 같은 소원을 가진 동료를 연결합니다.',pair:['친구 증인','같은 소원의 동료','소원 도우미'],
 vowTitle:'감사 · 새 소원',vowDesc:'소원이 이루어지면 여기에서 감사하고, 소원 예측으로 돌아가 새 소원을 비세요.',vow:'감사하고 새 소원 빌기',vowDone:'감사합니다. 다음 소원도 꼭 이루어지길 바랍니다.',
 planNote:'목록은 이 페이지에만 있으며 나가거나 새로고침하면 지워집니다. 보관하려면 다운로드하세요.'},
ja:{np:'願いの予測',nf:'願いの浄化',nl:'願いの実現',flow:['予測','浄化','実現','感謝','新しい願い'],
 pd:'願いを書くと、易経・梅花易数・占星術が願いと運勢を読み解きます。',fd:'三清山の天長観に入り、雑念・ネガティブ・不安を手放しましょう。',ld:'願いを小さなステップに分け、証人を招き、叶ったら感謝します。',
 pTitle:'願いを込めて、その行方を見る',pDesc:'易経 · 梅花易数 · 占星術 — 願いと運勢の予測',toPurify:'次へ：願いの浄化 →',
 uTitle:'三清山へ · 天長観',uDesc:'雑念・ネガティブ・不安を手放す静かな場所です。今心にかかっていることを書き、霧の中へ消えていくのを見守りましょう。（マインドフルネス体験・娯楽目的）',
 wLbl:'雑念・ネガティブ・不安',wPh:'心を乱す思いを書いてください…',release:'浄化 · 手放す',breath:'落ち着いた呼吸',bIn:'ゆっくり吸って…',bOut:'やさしく吐いて…',bStop:'呼吸を終える',
 released:'霧の中へ消えていきました。心が少し軽くなりました。',empty:'まず思いを書くか、そのまま落ち着いた呼吸を始めてください。',again:'別の思いを浄化する',
 uPriv:'書いた内容はこのページにだけ表示され、浄化すると消えます。保存されたり送信されたりすることはありません。',enter:'天長観に入る · 三清山',toFulfill:'次へ：願いの実現 →',
 lTitle:'願いを行動に変える',lDesc:'願いをいくつかの小さなステップに分けてチェックし、友人を証人として招きましょう。叶ったら感謝して、新しい願いを込めます。',
 yourWish:'あなたの願い',wishPh:'叶えたい願いを書いてください…',make:'行動リストを作る',
 steps:['願いをはっきり書く：何を望んでいるのか、なぜ大切なのか。','今日終えられる最初の小さな一歩を踏み出す（15分以内）。','支えてくれる人、見守ってくれる人を見つけ、願いを伝える。','この願いのために、週に一度以上の決まった時間を取る。','進み具合を振り返り、次の一歩を調整する。叶ったら感謝する。'],
 progress:'{n} ステップ中 {d} 完了',dlSteps:'行動リストをダウンロード',fileTitle:'Wish Code · 願いの実現 · 行動リスト',
 witTitle:'友人を証人として招く',witDesc:'友人に招待を送り、あなたの願いと歩みを見守ってもらいましょう。',invite:'友人を証人として招く',
 shareText:'Wish Code で願いを込めました。一歩ずつ叶えていくのを、証人として見守っていただけませんか。',copied:'招待リンクをコピーしました。',shareFail:'共有できませんでした。リンクをコピーしてください：',
 pairTitle:'願いのマッチング',soon:'近日公開',pairDesc:'願いを込めた人と、その実現を助けられる人、または同じ願いを持つ仲間をつなぎます。',pair:['友人の証人','同じ願いの仲間','願いのサポーター'],
 vowTitle:'感謝 · 新しい願い',vowDesc:'願いが叶ったらここで感謝し、願いの予測に戻って新しい願いを込めましょう。',vow:'感謝して新しい願いを込める',vowDone:'感謝します。次の願いも叶いますように。',
 planNote:'リストはこのページにだけ残り、離れるか再読み込みすると消えます。残したい場合はダウンロードしてください。'},
th:{np:'ทำนายความปรารถนา',nf:'ชำระใจสู่ความปรารถนา',nl:'ทำให้ความปรารถนาเป็นจริง',flow:['ทำนาย','ชำระใจ','ทำให้จริง','ขอบคุณ','ความปรารถนาใหม่'],
 pd:'เขียนความปรารถนาของคุณ อี้จิง เหมยฮวาอี้ซู่ และโหราศาสตร์จะอ่านความปรารถนาและดวงชะตา',fd:'เข้าสู่เทียนฉางกวนบนเขาซานชิง ปล่อยวางความคิดฟุ้งซ่าน ความคิดลบ และความวิตกกังวล',ld:'แบ่งความปรารถนาเป็นขั้นตอนเล็ก ๆ เชิญพยาน และขอบคุณเมื่อเป็นจริง',
 pTitle:'อธิษฐานแล้วดูว่าจะนำไปสู่ที่ใด',pDesc:'อี้จิง · เหมยฮวาอี้ซู่ · โหราศาสตร์ — ทำนายความปรารถนาและดวงชะตา',toPurify:'ถัดไป: ชำระใจ →',
 uTitle:'เข้าสู่เขาซานชิง · เทียนฉางกวน',uDesc:'สถานที่สงบสำหรับปล่อยวางความคิดฟุ้งซ่าน ความคิดลบ และความวิตกกังวล เขียนสิ่งที่หนักใจแล้วดูมันสลายไปในสายหมอก (ช่วงเวลาแห่งสติ เพื่อความบันเทิง)',
 wLbl:'ความคิดฟุ้งซ่าน ความคิดลบ หรือความวิตกกังวล',wPh:'เขียนความคิดที่ทำให้คุณไม่สบายใจ…',release:'ชำระใจ · ปล่อยวาง',breath:'หายใจอย่างสงบ',bIn:'หายใจเข้าช้า ๆ…',bOut:'หายใจออกเบา ๆ…',bStop:'จบการหายใจ',
 released:'มันสลายไปในสายหมอกแล้ว จิตใจของคุณเบาขึ้นเล็กน้อย',empty:'เขียนความคิดก่อน หรือเริ่มหายใจอย่างสงบได้เลย',again:'ชำระความคิดอื่น',
 uPriv:'สิ่งที่คุณเขียนจะแสดงเฉพาะบนหน้านี้และหายไปหลังการชำระ จะไม่ถูกบันทึกหรือส่งไปที่ใด',enter:'เข้าสู่เทียนฉางกวน · เขาซานชิง',toFulfill:'ถัดไป: ทำให้ความปรารถนาเป็นจริง →',
 lTitle:'เปลี่ยนความปรารถนาเป็นการลงมือทำ',lDesc:'แบ่งความปรารถนาเป็นขั้นตอนเล็ก ๆ แล้วติ๊กเมื่อทำเสร็จ เชิญเพื่อนมาเป็นพยาน เมื่อสำเร็จแล้ว ขอบคุณและอธิษฐานใหม่',
 yourWish:'ความปรารถนาของคุณ',wishPh:'เขียนความปรารถนาที่คุณอยากให้เป็นจริง…',make:'สร้างรายการขั้นตอน',
 steps:['เขียนความปรารถนาให้ชัดเจน: ฉันต้องการอะไร และทำไมจึงสำคัญ','เริ่มก้าวเล็ก ๆ แรกที่ทำเสร็จได้วันนี้ (ภายใน 15 นาที)','หาคนที่สนับสนุนหรือเป็นพยานให้คุณ แล้วเล่าความปรารถนาให้เขาฟัง','จัดเวลาประจำสำหรับความปรารถนานี้ อย่างน้อยสัปดาห์ละครั้ง','ทบทวนความคืบหน้าและปรับขั้นตอนถัดไป เมื่อสำเร็จแล้ว ขอบคุณ'],
 progress:'ทำแล้ว {d} จาก {n} ขั้นตอน',dlSteps:'ดาวน์โหลดรายการขั้นตอน',fileTitle:'Wish Code · ทำให้ความปรารถนาเป็นจริง · รายการขั้นตอน',
 witTitle:'เชิญเพื่อนมาเป็นพยาน',witDesc:'ส่งคำเชิญให้เพื่อน และขอให้เขาเป็นพยานความปรารถนาและก้าวของคุณ',invite:'เชิญเพื่อนมาเป็นพยาน',
 shareText:'ฉันอธิษฐานใน Wish Code และขอเชิญคุณมาเป็นพยาน ขณะที่ฉันทำให้เป็นจริงทีละก้าว',copied:'คัดลอกลิงก์คำเชิญแล้ว',shareFail:'แชร์ไม่ได้ กรุณาคัดลอกลิงก์:',
 pairTitle:'จับคู่ความปรารถนา',soon:'เร็ว ๆ นี้',pairDesc:'เชื่อมผู้ที่อธิษฐานกับผู้ที่ช่วยให้เป็นจริงได้ หรือกับเพื่อนร่วมปรารถนาเดียวกัน',pair:['เพื่อนผู้เป็นพยาน','เพื่อนร่วมปรารถนาเดียวกัน','ผู้ช่วยความปรารถนา'],
 vowTitle:'ขอบคุณ · ความปรารถนาใหม่',vowDesc:'เมื่อความปรารถนาเป็นจริง ขอบคุณที่นี่ แล้วกลับไปที่การทำนายเพื่ออธิษฐานใหม่',vow:'ขอบคุณ · อธิษฐานใหม่',vowDone:'ขอบคุณและยินดีด้วย ขอให้ความปรารถนาครั้งต่อไปเป็นจริงเช่นกัน',
 planNote:'รายการอยู่บนหน้านี้เท่านั้น และจะถูกล้างเมื่อออกหรือโหลดหน้าใหม่ ดาวน์โหลดเพื่อเก็บไว้'},
ar:{np:'توقّع الأمنية',nf:'تنقية الأمنية',nl:'تحقيق الأمنية',flow:['توقّع','تنقية','تحقيق','شكر','أمنية جديدة'],
 pd:'اكتب أمنيتك؛ يقرأ كتاب التحولات (آي تشينغ) وميهوا يي شو وعلم الفلك أمنيتك وحظك.',fd:'ادخل معبد تيانتشانغ على جبل سانتشينغ ودع الأفكار المشتتة والسلبية والقلق.',ld:'حوّل أمنيتك إلى خطوات صغيرة، وادعُ شاهدًا، واشكر عندما تتحقق.',
 pTitle:'تمنَّ أمنية وانظر إلى أين تقود',pDesc:'آي تشينغ · ميهوا يي شو · علم الفلك — توقّع الأمنية والحظ',toPurify:'التالي: تنقية الأمنية ←',
 uTitle:'ادخل جبل سانتشينغ · معبد تيانتشانغ',uDesc:'ملاذ هادئ لترك الأفكار المشتتة والسلبية والقلق. اكتب ما يثقلك وشاهده يذوب في الضباب. (لحظة تأمل، للترفيه.)',
 wLbl:'فكرة مشتتة أو سلبية أو قلق',wPh:'اكتب الفكرة التي تقلقك…',release:'تنقية · ترك',breath:'تنفس هادئ',bIn:'خذ شهيقًا ببطء…',bOut:'أخرج الزفير بلطف…',bStop:'إنهاء التنفس',
 released:'لقد ذابت في الضباب. أصبح ذهنك أخف قليلًا.',empty:'اكتب فكرة أولًا، أو ابدأ التنفس الهادئ مباشرة.',again:'تنقية فكرة أخرى',
 uPriv:'ما تكتبه يظهر في هذه الصفحة فقط ويختفي بعد التنقية؛ لا يُحفظ ولا يُرسل إلى أي مكان.',enter:'ادخل معبد تيانتشانغ · جبل سانتشينغ',toFulfill:'التالي: تحقيق الأمنية ←',
 lTitle:'حوّل أمنيتك إلى فعل',lDesc:'قسّم أمنيتك إلى خطوات صغيرة وضع علامة عليها؛ ادعُ صديقًا ليكون شاهدًا؛ وعندما تتحقق، اشكر وتمنَّ أمنية جديدة.',
 yourWish:'أمنيتك',wishPh:'اكتب الأمنية التي تريد تحقيقها…',make:'إنشاء قائمة الخطوات',
 steps:['اكتب أمنيتك بوضوح: ماذا أريد، ولماذا يهمني ذلك؟','ابدأ اليوم بأول خطوة صغيرة يمكن إنهاؤها (خلال 15 دقيقة).','ابحث عن شخص يدعمك أو يشهد لك، وأخبره بأمنيتك.','خصص وقتًا ثابتًا لهذه الأمنية، مرة واحدة على الأقل أسبوعيًا.','راجع تقدمك وعدّل الخطوة التالية؛ وعندما تتحقق، اشكر.'],
 progress:'اكتملت {d} من {n} خطوات',dlSteps:'تنزيل قائمة الخطوات',fileTitle:'Wish Code · تحقيق الأمنية · قائمة الخطوات',
 witTitle:'ادعُ صديقًا ليكون شاهدًا',witDesc:'شارك الدعوة مع صديق واطلب منه أن يشهد أمنيتك وخطواتك.',invite:'ادعُ صديقًا ليكون شاهدًا',
 shareText:'تمنيت أمنية على Wish Code وأدعوك لتكون شاهدي وأنا أحققها خطوة بخطوة.',copied:'تم نسخ رابط الدعوة.',shareFail:'تعذرت المشاركة؛ يرجى نسخ الرابط:',
 pairTitle:'مطابقة الأمنيات',soon:'قريبًا',pairDesc:'ربط من يتمنى أمنية بمن يمكنه المساعدة في تحقيقها، أو برفاق لديهم الأمنية نفسها.',pair:['صديق شاهد','رفيق الأمنية نفسها','مساعد الأمنية'],
 vowTitle:'شكر · أمنية جديدة',vowDesc:'عندما تتحقق أمنيتك، اشكر هنا ثم عد إلى توقّع الأمنية لتتمنى أمنية جديدة.',vow:'اشكر · تمنَّ أمنية جديدة',vowDone:'شكرًا وأحسنت. لتتحقق أمنيتك القادمة أيضًا.',
 planNote:'تبقى القائمة في هذه الصفحة فقط وتُمسح عند المغادرة أو إعادة التحميل؛ نزّلها للاحتفاظ بها.'},
fa:{np:'پیش‌بینی آرزو',nf:'پالایش آرزو',nl:'تحقق آرزو',flow:['پیش‌بینی','پالایش','تحقق','سپاس','آرزوی تازه'],
 pd:'آرزویتان را بنویسید؛ ای‌چینگ، میهوا یی‌شو و ستاره‌شناسی آرزو و بخت شما را می‌خوانند.',fd:'به معبد تیان‌چانگ در کوه سان‌چینگ وارد شوید و افکار پراکنده، منفی‌بافی و اضطراب را رها کنید.',ld:'آرزو را به گام‌های کوچک تبدیل کنید، شاهدی دعوت کنید و پس از تحقق سپاس بگزارید.',
 pTitle:'آرزویی کنید و ببینید به کجا می‌رسد',pDesc:'ای‌چینگ · میهوا یی‌شو · ستاره‌شناسی — پیش‌بینی آرزو و بخت',toPurify:'بعدی: پالایش آرزو ←',
 uTitle:'ورود به کوه سان‌چینگ · معبد تیان‌چانگ',uDesc:'پناهگاهی آرام برای رها کردن افکار پراکنده، منفی‌بافی و اضطراب. آنچه بر دلتان سنگینی می‌کند بنویسید و ببینید چگونه در مه محو می‌شود. (لحظه‌ای از ذهن‌آگاهی، برای سرگرمی.)',
 wLbl:'فکر پراکنده، منفی‌بافی یا اضطراب',wPh:'فکری را که ناآرامتان می‌کند بنویسید…',release:'پالایش · رها کردن',breath:'تنفس آرام',bIn:'آهسته دم بگیرید…',bOut:'به‌نرمی بازدم کنید…',bStop:'پایان تنفس',
 released:'در مه محو شد. ذهنتان کمی سبک‌تر شده است.',empty:'ابتدا فکری بنویسید یا مستقیم تنفس آرام را شروع کنید.',again:'پالایش فکری دیگر',
 uPriv:'آنچه می‌نویسید فقط در همین صفحه نمایش داده می‌شود و پس از پالایش ناپدید می‌شود؛ هرگز ذخیره یا ارسال نمی‌شود.',enter:'ورود به معبد تیان‌چانگ · کوه سان‌چینگ',toFulfill:'بعدی: تحقق آرزو ←',
 lTitle:'آرزو را به عمل تبدیل کنید',lDesc:'آرزو را به چند گام کوچک تقسیم و علامت بزنید؛ دوستی را به‌عنوان شاهد دعوت کنید؛ پس از تحقق، سپاس بگزارید و آرزوی تازه‌ای کنید.',
 yourWish:'آرزوی شما',wishPh:'آرزویی را که می‌خواهید محقق شود بنویسید…',make:'ساخت فهرست کارها',
 steps:['آرزویتان را روشن بنویسید: چه می‌خواهم و چرا مهم است؟','امروز اولین گام کوچک را بردارید (حداکثر ۱۵ دقیقه).','کسی را پیدا کنید که از شما حمایت کند یا شاهدتان باشد و آرزویتان را با او در میان بگذارید.','برای این آرزو زمانی ثابت، دست‌کم هفته‌ای یک بار، در نظر بگیرید.','پیشرفت را مرور کنید و گام بعدی را تنظیم کنید؛ پس از تحقق، سپاس بگزارید.'],
 progress:'{d} از {n} گام انجام شد',dlSteps:'دانلود فهرست کارها',fileTitle:'Wish Code · تحقق آرزو · فهرست کارها',
 witTitle:'دعوت از یک دوست به‌عنوان شاهد',witDesc:'دعوت را با دوستی به اشتراک بگذارید و از او بخواهید شاهد آرزو و گام‌های شما باشد.',invite:'دعوت از دوست به‌عنوان شاهد',
 shareText:'در Wish Code آرزویی کرده‌ام و از تو دعوت می‌کنم شاهد من باشی تا آن را گام‌به‌گام محقق کنم.',copied:'پیوند دعوت کپی شد.',shareFail:'اشتراک‌گذاری ممکن نشد؛ لطفاً پیوند را کپی کنید:',
 pairTitle:'همسان‌سازی آرزوها',soon:'به‌زودی',pairDesc:'پیوند دادن آرزومندان با کسانی که می‌توانند به تحقق آرزو کمک کنند، یا با همراهانی با همان آرزو.',pair:['دوست شاهد','همراه هم‌آرزو','یاور آرزو'],
 vowTitle:'سپاس · آرزوی تازه',vowDesc:'وقتی آرزویتان محقق شد، اینجا سپاس بگزارید و سپس به پیش‌بینی آرزو بازگردید و آرزوی تازه‌ای کنید.',vow:'سپاس · آرزوی تازه',vowDone:'سپاس و آفرین. آرزوی بعدی‌تان هم برآورده شود.',
 planNote:'فهرست فقط در همین صفحه می‌ماند و با خروج یا بارگذاری دوباره پاک می‌شود؛ برای نگه داشتن آن را دانلود کنید.'}
};
const sel=document.getElementById('langSel');
const curLang=()=>{const v=(sel&&sel.value)||(document.documentElement.lang||'en').split('-')[0];return T[v]?v:'en'};
const t=()=>T[curLang()];
const $=id=>document.getElementById(id);
const home=$('home'),result=$('result'),temple=$('tianchangEntry');
if(!home||!result||!sel)return;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

// ---------- v2.4.0 relay config ----------
const WC_CONTACT='info@wishcode.ch'; // contact address for 领愿 / public-wish requests (mailbox being set up)
const WC_DATA='./wishes.json';

// ---------- v2.4.0 homepage strings (14 languages) ----------
const R={
zh:{make:'许愿',claim:'领愿',ret:'回愿',makeEn:'Make a Wish',claimEn:'Claim a Wish',retEn:'Return the Vow',
 hint:'领愿人 点击心愿 助力实现',
 priv:'🔒 隐私心愿（默认）：解读阅后自焚，不保存、不发送。',pub:'公开心愿 · 即将推出，请联系 '+WC_CONTACT,
 listT:'公开心愿',listS:'许愿人主动选择公开的心愿。点击查看详情，或领取心愿、助力实现。',open:'查看详情 →',claimBtn:'领愿 · 助力实现',
 dWisher:'许愿人',dLoc:'地点',dWish:'愿望',dGender:'性别',dDate:'发布日期',publicTag:'公开心愿',
 claimMail:'领愿 · I can help',share:'分享心愿',copy:'复制链接',copied:'链接已复制。',shareFail:'无法分享，请手动复制链接：',back:'← 返回 Wish Code',
 relay:'心愿实现后，来天长观回愿，并帮助别人实现心愿，形成心愿接力。',notFound:'没有找到这个心愿。',loading:'加载中…',
 mailSubject:'领愿 Claim: ',mailBody:'你好，我想领取这个心愿并助力实现：\n\n心愿编号：{id}\n\n姓名：\n我可以如何帮助：\n联系方式：\n',
 floatLabel:'公开心愿：'},
en:{make:'Make a Wish',claim:'Claim a Wish',ret:'Return the Vow',makeEn:'',claimEn:'',retEn:'',
 hint:'Wish helpers: tap a floating wish to help make it come true',
 priv:'🔒 Private wish (default): the reading is burn-after-reading, never saved or sent.',pub:'Publish a public wish — coming soon, contact '+WC_CONTACT,
 listT:'Public wishes',listS:'Wishes their wishers chose to make public. Open one to see the details, or claim it and help make it come true.',open:'View details →',claimBtn:'Claim · help fulfil',
 dWisher:'Wisher',dLoc:'Location',dWish:'Wish',dGender:'Gender',dDate:'Published',publicTag:'Public wish',
 claimMail:'领愿 · I can help',share:'Share wish',copy:'Copy link',copied:'Link copied.',shareFail:'Could not share; please copy the link:',back:'← Back to Wish Code',
 relay:'When a wish comes true, come to Tianchang Temple to return the vow, and help others fulfil their wishes: a wish relay.',notFound:'This wish could not be found.',loading:'Loading…',
 mailSubject:'领愿 Claim: ',mailBody:'Hello, I would like to claim this wish and help make it come true:\n\nWish ID: {id}\n\nName:\nHow I can help:\nContact:\n',
 floatLabel:'Public wish: '},
de:{make:'Wunsch äußern',claim:'Wunsch übernehmen',ret:'Gelübde einlösen',makeEn:'Make a Wish',claimEn:'Claim a Wish',retEn:'Return the Vow',
 hint:'Wunscherfüller: Tippe auf einen schwebenden Wunsch, um ihn wahr werden zu lassen',
 priv:'🔒 Privater Wunsch (Standard): Die Deutung wird nach dem Lesen gelöscht, nie gespeichert oder gesendet.',pub:'Öffentlichen Wunsch veröffentlichen – demnächst, Kontakt: '+WC_CONTACT,
 listT:'Öffentliche Wünsche',listS:'Wünsche, die ihre Urheber öffentlich gemacht haben. Öffne einen Wunsch für Details oder übernimm ihn und hilf, ihn zu erfüllen.',open:'Details ansehen →',claimBtn:'Übernehmen · helfen',
 dWisher:'Wünschende Person',dLoc:'Ort',dWish:'Wunsch',dGender:'Geschlecht',dDate:'Veröffentlicht',publicTag:'Öffentlicher Wunsch',
 claimMail:'领愿 · I can help',share:'Wunsch teilen',copy:'Link kopieren',copied:'Link kopiert.',shareFail:'Teilen nicht möglich; bitte kopiere den Link:',back:'← Zurück zu Wish Code',
 relay:'Wenn ein Wunsch wahr geworden ist, komm in den Tianchang-Tempel, um das Gelübde einzulösen, und hilf anderen, ihre Wünsche zu erfüllen: eine Wunscherfüllungs-Staffel.',notFound:'Dieser Wunsch wurde nicht gefunden.',loading:'Wird geladen …',
 mailSubject:'领愿 Claim: ',mailBody:'Hallo, ich möchte diesen Wunsch übernehmen und helfen, ihn zu erfüllen:\n\nWunsch-ID: {id}\n\nName:\nWie ich helfen kann:\nKontakt:\n',
 floatLabel:'Öffentlicher Wunsch: '},
fr:{make:'Faire un vœu',claim:'Prendre un vœu',ret:'Rendre le vœu',makeEn:'Make a Wish',claimEn:'Claim a Wish',retEn:'Return the Vow',
 hint:'Parrains de vœux : touchez un vœu flottant pour aider à le réaliser',
 priv:'🔒 Vœu privé (par défaut) : la lecture disparaît après lecture, jamais enregistrée ni envoyée.',pub:'Publier un vœu public — bientôt, contact : '+WC_CONTACT,
 listT:'Vœux publics',listS:'Des vœux que leurs auteurs ont choisi de rendre publics. Ouvrez-en un pour voir les détails, ou prenez-le pour aider à le réaliser.',open:'Voir les détails →',claimBtn:'Prendre · aider',
 dWisher:'Auteur du vœu',dLoc:'Lieu',dWish:'Vœu',dGender:'Genre',dDate:'Publié le',publicTag:'Vœu public',
 claimMail:'领愿 · I can help',share:'Partager le vœu',copy:'Copier le lien',copied:'Lien copié.',shareFail:'Partage impossible ; copiez le lien :',back:'← Retour à Wish Code',
 relay:'Quand un vœu se réalise, venez au temple Tianchang pour rendre le vœu, et aidez d’autres à réaliser le leur : un relais de vœux.',notFound:'Ce vœu est introuvable.',loading:'Chargement…',
 mailSubject:'领愿 Claim: ',mailBody:'Bonjour, je souhaite prendre ce vœu et aider à le réaliser :\n\nID du vœu : {id}\n\nNom :\nComment je peux aider :\nContact :\n',
 floatLabel:'Vœu public : '},
it:{make:'Esprimi un desiderio',claim:'Prendi un desiderio',ret:'Sciogli il voto',makeEn:'Make a Wish',claimEn:'Claim a Wish',retEn:'Return the Vow',
 hint:'Aiutanti dei desideri: tocca un desiderio fluttuante per aiutare a realizzarlo',
 priv:'🔒 Desiderio privato (predefinito): la lettura si cancella dopo la lettura, mai salvata né inviata.',pub:'Pubblicare un desiderio pubblico — prossimamente, contatto: '+WC_CONTACT,
 listT:'Desideri pubblici',listS:'Desideri che chi li ha espressi ha scelto di rendere pubblici. Aprine uno per vedere i dettagli, o prendilo per aiutare a realizzarlo.',open:'Vedi dettagli →',claimBtn:'Prendi · aiuta',
 dWisher:'Autore del desiderio',dLoc:'Luogo',dWish:'Desiderio',dGender:'Genere',dDate:'Pubblicato',publicTag:'Desiderio pubblico',
 claimMail:'领愿 · I can help',share:'Condividi desiderio',copy:'Copia link',copied:'Link copiato.',shareFail:'Condivisione non riuscita; copia il link:',back:'← Torna a Wish Code',
 relay:'Quando un desiderio si avvera, vieni al tempio Tianchang per sciogliere il voto e aiuta altri a realizzare i loro desideri: una staffetta dei desideri.',notFound:'Desiderio non trovato.',loading:'Caricamento…',
 mailSubject:'领愿 Claim: ',mailBody:'Buongiorno, vorrei prendere questo desiderio e aiutare a realizzarlo:\n\nID desiderio: {id}\n\nNome:\nCome posso aiutare:\nContatto:\n',
 floatLabel:'Desiderio pubblico: '},
es:{make:'Pedir un deseo',claim:'Tomar un deseo',ret:'Cumplir la promesa',makeEn:'Make a Wish',claimEn:'Claim a Wish',retEn:'Return the Vow',
 hint:'Ayudantes de deseos: toca un deseo flotante para ayudar a hacerlo realidad',
 priv:'🔒 Deseo privado (por defecto): la lectura se borra después de leerla, nunca se guarda ni se envía.',pub:'Publicar un deseo público — próximamente, contacto: '+WC_CONTACT,
 listT:'Deseos públicos',listS:'Deseos que sus autores decidieron hacer públicos. Abre uno para ver los detalles, o tómalo para ayudar a hacerlo realidad.',open:'Ver detalles →',claimBtn:'Tomar · ayudar',
 dWisher:'Autor del deseo',dLoc:'Lugar',dWish:'Deseo',dGender:'Género',dDate:'Publicado',publicTag:'Deseo público',
 claimMail:'领愿 · I can help',share:'Compartir deseo',copy:'Copiar enlace',copied:'Enlace copiado.',shareFail:'No se pudo compartir; copia el enlace:',back:'← Volver a Wish Code',
 relay:'Cuando un deseo se cumple, ven al templo Tianchang para cumplir la promesa y ayuda a otros a cumplir los suyos: un relevo de deseos.',notFound:'No se encontró este deseo.',loading:'Cargando…',
 mailSubject:'领愿 Claim: ',mailBody:'Hola, me gustaría tomar este deseo y ayudar a hacerlo realidad:\n\nID del deseo: {id}\n\nNombre:\nCómo puedo ayudar:\nContacto:\n',
 floatLabel:'Deseo público: '},
pt:{make:'Fazer um pedido',claim:'Assumir um desejo',ret:'Cumprir a promessa',makeEn:'Make a Wish',claimEn:'Claim a Wish',retEn:'Return the Vow',
 hint:'Ajudantes de desejos: toca num desejo flutuante para ajudar a realizá-lo',
 priv:'🔒 Desejo privado (predefinição): a leitura é apagada depois de lida, nunca guardada nem enviada.',pub:'Publicar um desejo público — em breve, contacto: '+WC_CONTACT,
 listT:'Desejos públicos',listS:'Desejos que os seus autores escolheram tornar públicos. Abre um para ver os detalhes, ou assume-o para ajudar a realizá-lo.',open:'Ver detalhes →',claimBtn:'Assumir · ajudar',
 dWisher:'Autor do desejo',dLoc:'Local',dWish:'Desejo',dGender:'Género',dDate:'Publicado',publicTag:'Desejo público',
 claimMail:'领愿 · I can help',share:'Partilhar desejo',copy:'Copiar link',copied:'Link copiado.',shareFail:'Não foi possível partilhar; copia o link:',back:'← Voltar ao Wish Code',
 relay:'Quando um desejo se realiza, vem ao templo Tianchang cumprir a promessa e ajuda outros a realizar os seus: um testemunho de desejos.',notFound:'Este desejo não foi encontrado.',loading:'A carregar…',
 mailSubject:'领愿 Claim: ',mailBody:'Olá, gostaria de assumir este desejo e ajudar a realizá-lo:\n\nID do desejo: {id}\n\nNome:\nComo posso ajudar:\nContacto:\n',
 floatLabel:'Desejo público: '},
sv:{make:'Önska',claim:'Ta emot en önskan',ret:'Infria löftet',makeEn:'Make a Wish',claimEn:'Claim a Wish',retEn:'Return the Vow',
 hint:'Önskehjälpare: tryck på en svävande önskan för att hjälpa den att gå i uppfyllelse',
 priv:'🔒 Privat önskan (standard): tolkningen raderas efter läsning och sparas eller skickas aldrig.',pub:'Publicera en offentlig önskan – kommer snart, kontakt: '+WC_CONTACT,
 listT:'Offentliga önskningar',listS:'Önskningar som den som önskat valt att göra offentliga. Öppna en för att se detaljer, eller ta emot den och hjälp den att gå i uppfyllelse.',open:'Visa detaljer →',claimBtn:'Ta emot · hjälp',
 dWisher:'Önskande',dLoc:'Plats',dWish:'Önskan',dGender:'Kön',dDate:'Publicerad',publicTag:'Offentlig önskan',
 claimMail:'领愿 · I can help',share:'Dela önskan',copy:'Kopiera länk',copied:'Länken kopierad.',shareFail:'Kunde inte dela; kopiera länken:',back:'← Tillbaka till Wish Code',
 relay:'När en önskan gått i uppfyllelse, kom till Tianchang-templet för att infria löftet och hjälp andra att uppfylla sina önskningar: ett önskestafettlopp.',notFound:'Önskan kunde inte hittas.',loading:'Laddar…',
 mailSubject:'领愿 Claim: ',mailBody:'Hej, jag vill ta emot denna önskan och hjälpa den att gå i uppfyllelse:\n\nÖnske-ID: {id}\n\nNamn:\nHur jag kan hjälpa:\nKontakt:\n',
 floatLabel:'Offentlig önskan: '},
fi:{make:'Esitä toive',claim:'Ota toive',ret:'Täytä lupaus',makeEn:'Make a Wish',claimEn:'Claim a Wish',retEn:'Return the Vow',
 hint:'Toiveiden auttajat: napauta leijuvaa toivetta auttaaksesi sen toteutumisessa',
 priv:'🔒 Yksityinen toive (oletus): tulkinta poistetaan lukemisen jälkeen, eikä sitä tallenneta tai lähetetä.',pub:'Julkaise julkinen toive — tulossa pian, ota yhteyttä: '+WC_CONTACT,
 listT:'Julkiset toiveet',listS:'Toiveita, jotka niiden esittäjät ovat päättäneet julkaista. Avaa toive nähdäksesi tiedot tai ota se auttaaksesi sen toteuttamisessa.',open:'Näytä tiedot →',claimBtn:'Ota · auta',
 dWisher:'Toiveen esittäjä',dLoc:'Paikka',dWish:'Toive',dGender:'Sukupuoli',dDate:'Julkaistu',publicTag:'Julkinen toive',
 claimMail:'领愿 · I can help',share:'Jaa toive',copy:'Kopioi linkki',copied:'Linkki kopioitu.',shareFail:'Jakaminen ei onnistunut; kopioi linkki:',back:'← Takaisin Wish Codeen',
 relay:'Kun toive toteutuu, tule Tianchang-temppeliin täyttämään lupaus ja auta muita toteuttamaan toiveensa: toiveiden viesti.',notFound:'Toivetta ei löytynyt.',loading:'Ladataan…',
 mailSubject:'领愿 Claim: ',mailBody:'Hei, haluaisin ottaa tämän toiveen ja auttaa sen toteuttamisessa:\n\nToiveen tunnus: {id}\n\nNimi:\nMiten voin auttaa:\nYhteystiedot:\n',
 floatLabel:'Julkinen toive: '},
ko:{make:'소원 빌기',claim:'소원 받기',ret:'소원 갚기',makeEn:'Make a Wish',claimEn:'Claim a Wish',retEn:'Return the Vow',
 hint:'소원 도우미: 떠다니는 소원을 눌러 이루어지도록 도와주세요',
 priv:'🔒 비공개 소원(기본): 해석은 읽고 나면 사라지며 저장되거나 전송되지 않습니다.',pub:'공개 소원 게시 — 곧 제공 예정, 문의: '+WC_CONTACT,
 listT:'공개 소원',listS:'소원을 빈 사람이 공개하기로 한 소원입니다. 눌러서 자세한 내용을 보거나, 소원을 받아 이루어지도록 도와주세요.',open:'자세히 보기 →',claimBtn:'소원 받기 · 돕기',
 dWisher:'소원을 빈 사람',dLoc:'장소',dWish:'소원',dGender:'성별',dDate:'게시일',publicTag:'공개 소원',
 claimMail:'领愿 · I can help',share:'소원 공유',copy:'링크 복사',copied:'링크가 복사되었습니다.',shareFail:'공유할 수 없습니다. 링크를 복사해 주세요:',back:'← Wish Code로 돌아가기',
 relay:'소원이 이루어지면 천장관에 와서 소원을 갚고, 다른 사람의 소원이 이루어지도록 도와주세요. 이것이 소원 릴레이입니다.',notFound:'소원을 찾을 수 없습니다.',loading:'불러오는 중…',
 mailSubject:'领愿 Claim: ',mailBody:'안녕하세요, 이 소원을 받아 이루어지도록 돕고 싶습니다:\n\n소원 ID: {id}\n\n이름:\n어떻게 도울 수 있는지:\n연락처:\n',
 floatLabel:'공개 소원: '},
ja:{make:'願いを込める',claim:'願いを受け取る',ret:'願いを返す',makeEn:'Make a Wish',claimEn:'Claim a Wish',retEn:'Return the Vow',
 hint:'願いのサポーター：浮かぶ願いをタップして、叶うお手伝いを',
 priv:'🔒 非公開の願い（初期設定）：読み終えると消え、保存も送信もされません。',pub:'公開の願いを掲載 — 近日公開、お問い合わせ：'+WC_CONTACT,
 listT:'公開の願い',listS:'願いを込めた人が公開を選んだ願いです。タップして詳細を見るか、願いを受け取って叶うお手伝いをしてください。',open:'詳細を見る →',claimBtn:'願いを受け取る · 手伝う',
 dWisher:'願いを込めた人',dLoc:'場所',dWish:'願い',dGender:'性別',dDate:'公開日',publicTag:'公開の願い',
 claimMail:'领愿 · I can help',share:'願いを共有',copy:'リンクをコピー',copied:'リンクをコピーしました。',shareFail:'共有できませんでした。リンクをコピーしてください：',back:'← Wish Code に戻る',
 relay:'願いが叶ったら天長観へ来て願いを返し、ほかの人の願いが叶うよう手伝ってください。それが願いのリレーです。',notFound:'この願いは見つかりませんでした。',loading:'読み込み中…',
 mailSubject:'领愿 Claim: ',mailBody:'こんにちは。この願いを受け取り、叶うお手伝いをしたいです：\n\n願いID：{id}\n\nお名前：\nどのようにお手伝いできるか：\n連絡先：\n',
 floatLabel:'公開の願い：'},
th:{make:'อธิษฐาน',claim:'รับความปรารถนา',ret:'แก้บน',makeEn:'Make a Wish',claimEn:'Claim a Wish',retEn:'Return the Vow',
 hint:'ผู้ช่วยความปรารถนา: แตะความปรารถนาที่ลอยอยู่เพื่อช่วยให้เป็นจริง',
 priv:'🔒 ความปรารถนาส่วนตัว (ค่าเริ่มต้น): คำทำนายจะหายไปหลังอ่าน ไม่ถูกบันทึกหรือส่งไปที่ใด',pub:'เผยแพร่ความปรารถนาสาธารณะ — เร็ว ๆ นี้ ติดต่อ: '+WC_CONTACT,
 listT:'ความปรารถนาสาธารณะ',listS:'ความปรารถนาที่ผู้อธิษฐานเลือกเปิดเผย แตะเพื่อดูรายละเอียด หรือรับไปช่วยให้เป็นจริง',open:'ดูรายละเอียด →',claimBtn:'รับ · ช่วยให้เป็นจริง',
 dWisher:'ผู้อธิษฐาน',dLoc:'สถานที่',dWish:'ความปรารถนา',dGender:'เพศ',dDate:'เผยแพร่เมื่อ',publicTag:'ความปรารถนาสาธารณะ',
 claimMail:'领愿 · I can help',share:'แชร์ความปรารถนา',copy:'คัดลอกลิงก์',copied:'คัดลอกลิงก์แล้ว',shareFail:'แชร์ไม่ได้ กรุณาคัดลอกลิงก์:',back:'← กลับไป Wish Code',
 relay:'เมื่อความปรารถนาเป็นจริง มาที่เทียนฉางกวนเพื่อแก้บน และช่วยให้ความปรารถนาของผู้อื่นเป็นจริง เกิดเป็นการส่งต่อความปรารถนา',notFound:'ไม่พบความปรารถนานี้',loading:'กำลังโหลด…',
 mailSubject:'领愿 Claim: ',mailBody:'สวัสดี ฉันต้องการรับความปรารถนานี้และช่วยให้เป็นจริง:\n\nรหัสความปรารถนา: {id}\n\nชื่อ:\nฉันช่วยได้อย่างไร:\nช่องทางติดต่อ:\n',
 floatLabel:'ความปรารถนาสาธารณะ: '},
ar:{make:'تمنَّ أمنية',claim:'تولَّ أمنية',ret:'أوفِ النذر',makeEn:'Make a Wish',claimEn:'Claim a Wish',retEn:'Return the Vow',
 hint:'مساعدو الأمنيات: انقر على أمنية عائمة لتساعد في تحقيقها',
 priv:'🔒 أمنية خاصة (افتراضيًا): تُحذف القراءة بعد قراءتها ولا تُحفظ أو تُرسل أبدًا.',pub:'نشر أمنية عامة — قريبًا، للتواصل: '+WC_CONTACT,
 listT:'الأمنيات العامة',listS:'أمنيات اختار أصحابها نشرها. افتح أمنية لرؤية التفاصيل، أو تولَّها وساعد في تحقيقها.',open:'عرض التفاصيل ←',claimBtn:'تولَّ · ساعد في التحقيق',
 dWisher:'صاحب الأمنية',dLoc:'المكان',dWish:'الأمنية',dGender:'الجنس',dDate:'تاريخ النشر',publicTag:'أمنية عامة',
 claimMail:'领愿 · I can help',share:'مشاركة الأمنية',copy:'نسخ الرابط',copied:'تم نسخ الرابط.',shareFail:'تعذرت المشاركة؛ يرجى نسخ الرابط:',back:'→ العودة إلى Wish Code',
 relay:'عندما تتحقق أمنية، تعال إلى معبد تيانتشانغ لتوفي النذر، وساعد الآخرين على تحقيق أمنياتهم: إنها سلسلة الأمنيات.',notFound:'لم يتم العثور على هذه الأمنية.',loading:'جارٍ التحميل…',
 mailSubject:'领愿 Claim: ',mailBody:'مرحبًا، أود تولي هذه الأمنية والمساعدة في تحقيقها:\n\nمعرّف الأمنية: {id}\n\nالاسم:\nكيف يمكنني المساعدة:\nوسيلة التواصل:\n',
 floatLabel:'أمنية عامة: '},
fa:{make:'آرزو کن',claim:'آرزویی را برعهده بگیر',ret:'ادای نذر',makeEn:'Make a Wish',claimEn:'Claim a Wish',retEn:'Return the Vow',
 hint:'یاوران آرزو: روی یک آرزوی شناور بزنید تا به تحقق آن کمک کنید',
 priv:'🔒 آرزوی خصوصی (پیش‌فرض): تفسیر پس از خواندن پاک می‌شود و هرگز ذخیره یا ارسال نمی‌شود.',pub:'انتشار آرزوی عمومی — به‌زودی، تماس: '+WC_CONTACT,
 listT:'آرزوهای عمومی',listS:'آرزوهایی که صاحبانشان انتشار آن‌ها را انتخاب کرده‌اند. برای دیدن جزئیات یکی را باز کنید، یا آن را برعهده بگیرید و به تحققش کمک کنید.',open:'دیدن جزئیات ←',claimBtn:'برعهده گرفتن · کمک',
 dWisher:'آرزوکننده',dLoc:'مکان',dWish:'آرزو',dGender:'جنسیت',dDate:'تاریخ انتشار',publicTag:'آرزوی عمومی',
 claimMail:'领愿 · I can help',share:'اشتراک آرزو',copy:'کپی پیوند',copied:'پیوند کپی شد.',shareFail:'اشتراک‌گذاری ممکن نشد؛ لطفاً پیوند را کپی کنید:',back:'→ بازگشت به Wish Code',
 relay:'وقتی آرزویی محقق شد، به معبد تیان‌چانگ بیایید تا نذر را ادا کنید و به دیگران کمک کنید آرزوهایشان محقق شود: این زنجیرهٔ آرزوهاست.',notFound:'این آرزو پیدا نشد.',loading:'در حال بارگذاری…',
 mailSubject:'领愿 Claim: ',mailBody:'سلام، می‌خواهم این آرزو را برعهده بگیرم و به تحققش کمک کنم:\n\nشناسه آرزو: {id}\n\nنام:\nچگونه می‌توانم کمک کنم:\nراه ارتباطی:\n',
 floatLabel:'آرزوی عمومی: '}
};
const rr=()=>R[curLang()]||R.en;
const loc=(o,L)=>o?(o[L]||o.en||o.zh||''):'';
const wishUrl=id=>new URL('w/'+encodeURIComponent(id)+'/',location.origin+'/').href+(curLang()!=='zh'?'?lang='+curLang():'');
let WDATA=null;
async function loadWishes(){
  if(WDATA)return WDATA;
  try{const res=await fetch(WC_DATA,{cache:'no-cache'});const d=await res.json();d.wishes=(d.wishes||[]).filter(w=>w&&w.type==='public'&&/^[\w-]+$/.test(w.id));WDATA=d;return d}
  catch(e){WDATA={wishes:[],examples:[]};return WDATA}
}
function mailtoFor(id){const c=rr();return 'mailto:'+WC_CONTACT+'?subject='+encodeURIComponent(c.mailSubject+id)+'&body='+encodeURIComponent(c.mailBody.replace('{id}',id))}
// ---------- v2.4.0 homepage: 许愿 · 领愿 · 回愿 ----------
const PAGE=document.body.dataset.page||'home';
if(PAGE==='home'){
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// the 天长观 entry moves to temple.html (回愿)
if(temple)temple.remove();
const wcNav=$('wcNav'),vstat=$('vstat'),reels=home.querySelector('.reels');
if(wcNav)wcNav.hidden=true;
const three=document.createElement('nav');three.id='wsThree';three.className='ws-three-aligned';three.setAttribute('aria-label','Wish Code');
(vstat||home.querySelector('.wish')).after(three);
three.after(reels);
// privacy / public note under the wish area
const pp=document.createElement('p');pp.id='wcPrivacyNote';pp.className='wc-ppnote';
home.querySelector('.wish').after(pp);
// helper hint under the Start button
const hint=document.createElement('p');hint.id='wcHelperHint';hint.className='wc-helperhint';
home.querySelector('.btns').after(hint);
// public wish list (领愿)
const list=document.createElement('section');list.id='wishes';list.className='wc-wishlist';list.setAttribute('aria-labelledby','wcListTitle');
list.innerHTML='<h2 id="wcListTitle"></h2><p class="wc-listsub"></p><div class="wc-cards" id="wcWishCards"></div><p class="wc-relay"></p>';
result.after(list);
// floating wishes layer in the starry background
const layer=document.createElement('div');layer.id='wcFloat';layer.setAttribute('aria-hidden','false');
document.body.append(layer);
// v2.4.0: sky band under the Start hint; on narrow screens the floating wishes drift inside it
const band=document.createElement('div');band.id='wcSkyBand';hint.after(band);
const skyL=document.createElement('div');skyL.id='wcSkyTop';skyL.className='wc-skytop wc-skytop-l';skyL.setAttribute('aria-hidden','true');
const skyR=document.createElement('div');skyR.id='wcSkyTopR';skyR.className='wc-skytop wc-skytop-r';skyR.setAttribute('aria-hidden','true');
document.body.append(skyL,skyR);
function placeSky(){if(!inBand())return;const logo=document.querySelector('.logo-hero');if(!logo)return;const lr=logo.getBoundingClientRect(),wr=document.querySelector('.wrap').getBoundingClientRect();
  [[skyL,wr.left,lr.left-6],[skyR,lr.right+6,wr.right]].forEach(([el,a,b])=>{el.style.left=(a+scrollX)+'px';const tp=document.querySelector('.top').getBoundingClientRect();const t0=Math.max(lr.top+6,tp.bottom+8);el.style.top=(t0+scrollY)+'px';el.style.width=Math.max(0,b-a)+'px';el.style.height=Math.max(0,lr.bottom-6-t0)+'px'});}
addEventListener('load',()=>setTimeout(()=>{placeSky();layoutFloat()},50));
const inBand=()=>innerWidth<700;
function placeLayer(){const want=inBand()?band:document.body;if(layer.parentNode!==want)want.append(layer)}
placeLayer();

const readingShown=()=>result.style.display!=='none'&&result.innerHTML.trim();
function renderThree(){
  const c=rr();
  three.innerHTML=[['make',c.make,c.makeEn,'✧','#wish'],['claim',c.claim,c.claimEn,'♡','#wishes'],['return',c.ret,c.retEn,'☯','temple']].map(x=>{
    const href=x[0]==='return'?'./temple.html?lang='+curLang():x[4];
    return '<a href="'+href+'" data-act="'+x[0]+'" aria-label="'+esc(x[1]+(x[2]?' · '+x[2]:''))+'"><i>'+x[3]+'</i><b>'+esc(x[1])+'</b>'+(x[2]?'<small>'+x[2]+'</small>':'')+'</a>'}).join('');
}
function renderList(){
  const c=rr(),L=curLang();
  $('wcListTitle').textContent=c.listT;list.querySelector('.wc-listsub').textContent=c.listS;
  list.querySelector('.wc-relay').innerHTML='<a href="./temple.html?lang='+L+'">'+esc(c.relay)+'</a>';
  const box=$('wcWishCards');box.innerHTML='';
  (WDATA?WDATA.wishes:[]).forEach(w=>{
    const a=document.createElement('a');a.className='wc-wishcard';a.href=wishUrl(w.id);a.dataset.wish=w.id;
    a.innerHTML='<span class="wc-tag">'+esc(c.publicTag)+'</span><p class="wc-wishtext">'+esc(loc(w.wish,L))+'</p><p class="wc-wishmeta">'+esc(c.dWisher)+': '+esc(w.wisher)+' · '+esc(c.dLoc)+': '+esc(loc(w.location,L))+' · '+esc(c.dGender)+': '+esc(loc(w.gender,L))+'</p><span class="wc-open">'+esc(c.open)+'</span>';
    box.append(a);
  });
}
function render(){
  const c=rr();
  renderThree();
  pp.innerHTML='<span>'+esc(c.priv)+'</span> <span class="wc-pp-pub">'+esc(c.pub)+'</span>';
  hint.textContent=c.hint;
  renderList();renderFloat();
  const d=WDATA;if(!d)loadWishes().then(()=>{renderList();renderFloat()});
}

// ---------- navigation ----------
three.addEventListener('click',e=>{
  const a=e.target.closest('a[data-act]');if(!a)return;
  const act=a.dataset.act;
  if(act==='return')return; // normal link to temple.html
  e.preventDefault();
  if(act==='make'){
    const el=readingShown()?result:home;history.replaceState(null,'',location.pathname+location.search);
    if(!readingShown())scrollTo({top:0,behavior:'smooth'});else el.scrollIntoView({behavior:'smooth',block:'start'});
    if(!readingShown())setTimeout(()=>$('wishIn').focus({preventScroll:true}),400);
  }else if(act==='claim'){
    history.replaceState(null,'',location.pathname+location.search+'#wishes');
    list.scrollIntoView({behavior:'smooth',block:'start'});
  }
});

// ---------- floating wishes ----------
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let floatItems=[];
function renderFloat(){
  if(!WDATA)return;
  const c=rr(),L=curLang();
  layer.innerHTML='';skyL.innerHTML='';skyR.innerHTML='';floatItems=[];
  const items=[];
  WDATA.wishes.forEach(w=>items.push({real:true,id:w.id,text:loc(w.short,L)||loc(w.wish,L)}));
  (WDATA.examples||[]).forEach(x=>items.push({real:false,text:loc(x,L)}));
  // spread: real wishes first, examples interleaved
  const order=[];const reals=items.filter(i=>i.real),ex=items.filter(i=>!i.real);
  reals.forEach((r,i)=>{order.push(r);ex.slice(i*3,i*3+3).forEach(e=>order.push(e))});
  ex.slice(reals.length*3).forEach(e=>order.push(e));
  order.forEach((it,i)=>{
    const el=document.createElement(it.real?'a':'span');
    el.className='wc-fw'+(it.real?' wc-fw-real':' wc-fw-deco');
    el.textContent=(it.real?'✦ ':'')+it.text;
    if(it.real){el.href=wishUrl(it.id);el.setAttribute('aria-label',c.floatLabel+it.text);el.dataset.wish=it.id}
    else el.setAttribute('aria-hidden','true');
    layer.append(el);
    floatItems.push({el,i,n:order.length});
    if(it.real){el.dataset.real='1'} else if(inBand()){
      const side=document.createElement('span');side.className='wc-fw wc-fw-deco wc-fw-side';side.setAttribute('aria-hidden','true');side.textContent=it.text;
      (floatItems.filter(f=>f.side).length%2===0?skyL:skyR).append(side);
      floatItems.push({el:side,i,n:order.length,side:true});
    }
  });
  layoutFloat();
}
function layoutFloat(){
  placeLayer();placeSky();
  const W=innerWidth,H=innerHeight,mobile=W<700;
  floatItems.forEach((f,k)=>{
    const el=f.el,w=el.offsetWidth||120;
    if(f.side){
      const par=el.parentNode,pw=par.clientWidth,ph=par.clientHeight;
      const sib=[...par.children].indexOf(el),cnt=par.children.length;
      el.style.whiteSpace='normal';el.style.maxWidth=Math.max(40,pw-4)+'px';el.style.textAlign='center';
      el.style.width=Math.max(40,pw-4)+'px';el.style.left='2px';
      // stack side wishes with even gaps; hide them if they do not fit beside the logo
      const hs=[...par.children].map(c=>c.offsetHeight),sum=hs.reduce((a,b)=>a+b,0);
      const gap=cnt>1?(ph-sum)/(cnt-1):0;
      let yy=0;for(let q=0;q<sib;q++)yy+=hs[q]+Math.max(6,gap);
      if(cnt===1)yy=(ph-hs[0])/2;
      el.style.top=yy.toFixed(0)+'px';
      par.classList.toggle('wc-skytop-nofit',gap<6&&cnt>1);
      el.style.animation='none';
      if(!reduce){el.style.animation='wcBob '+(7+sib*1.5)+'s ease-in-out infinite alternate'}
      return;
    }
    el.style.left='';el.style.top='';
    let x,y,dx,dur;
    if(mobile){
      const BH=band.clientHeight||220;
      y=((k+0.5)/floatItems.length)*(BH-30)+2;
      x=-w-20-((k*37)%160);
      dx=W+w+60+((k*37)%160);
    }else{
      const left=k%2===0;
      y=((k+0.5)/floatItems.length)*H;
      x=left?-w-30-((k*53)%200):W+30+((k*53)%200);
      dx=left?(W+w+80):-(W+w+80);
    }
    el.style.top=y.toFixed(0)+'px';
    el.style.setProperty('--x0',x+'px');
    el.style.setProperty('--dx',dx+'px');
    dur=(mobile?34:60)+(k%4)*(mobile?5:9);
    el.style.animationDuration=dur+'s';
    el.style.animationDelay=(-((k*dur)/floatItems.length)).toFixed(1)+'s';
    if(reduce){
      const left=k%2===0;
      if(mobile){
        // static rows inside the band, alternating alignment, wrapping allowed
        el.style.left=(left?6:Math.max(6,Math.round(W/2-10)))+'px';
        el.style.maxWidth=Math.round(W/2-16)+'px';
        el.style.whiteSpace='normal';
      }else{
        el.style.left=(left?Math.max(8,(W-760)/4-w/2):Math.min(W-w-8,W-(W-760)/4-w/2))+'px';
      }
      el.style.top=(((k+0.5)/floatItems.length)*((mobile?band.clientHeight:H)-60)+20).toFixed(0)+'px';
    }
  });
}
addEventListener('resize',()=>layoutFloat());
new MutationObserver(()=>requestAnimationFrame(layoutFloat)).observe(result,{attributes:true,attributeFilter:['style']});
// fade floating wishes while they pass over interactive content (input, items, reels, buttons)
function shield(){
  if(!floatItems.length){requestAnimationFrame(shield);return}
  const zones=['.wish','#wcPrivacyNote','#wsThree','.reels','.btns','#wcHelperHint','.top','#result','.logo-hero','#home h1','#home .sub','.wc-wishlist','.disc','#wishFounder','.hint','.skyp'].map(s=>document.querySelector(s)).filter(Boolean).map(z=>z.getBoundingClientRect()).filter(r=>r.width&&r.height);
  floatItems.forEach(f=>{
    const r=f.el.getBoundingClientRect();
    const hit=zones.some(z=>!(r.right<z.left-6||r.left>z.right+6||r.bottom<z.top-6||r.top>z.bottom+6));
    f.el.classList.toggle('wc-fw-hide',hit&&!inBand());
  });
  requestAnimationFrame(shield);
}
requestAnimationFrame(shield);

// language changes
let renderLang=curLang();
sel.addEventListener('change',()=>setTimeout(()=>{renderLang=curLang();render()},0));
new MutationObserver(()=>setTimeout(()=>{if(curLang()!==renderLang){renderLang=curLang();render()}},0)).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
render();
function initialNav(){
  const h=location.hash.replace('#','');
  if(h==='wishes'||h==='claim')setTimeout(()=>list.scrollIntoView({block:'start'}),80);
  else if(readingShown())setTimeout(()=>result.scrollIntoView({block:'start'}),80);
}
if(document.readyState==='complete')initialNav();else addEventListener('load',initialNav);
window.WishRelay={contact:WC_CONTACT};
}
const readingShown=()=>result.style.display!=='none'&&result.innerHTML.trim();
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
// ---------- v2.3.1: ambient rolling of the 3 number-code reels ----------
// While idle (no reading running, no result shown) the reels roll continuously. Starting a reading hands the
// reels over to the existing start()/stop() logic, which produces the result exactly as before.
(()=>{
  const rs=[0,1,2].map(i=>$('r'+i));if(rs.some(r=>!r))return;
  const spinBtn=$('spinBtn');
  let amb=null;
  const idle=()=>!(typeof spinning!=='undefined'&&spinning)&&!(typeof stopping!=='undefined'&&stopping)&&!readingShown()&&home.style.display!=='none';
  function tick(){rs.forEach(r=>{r.firstChild.textContent=String(1+Math.floor(Math.random()*99)).padStart(2,'0')})}
  function sync(){
    if(idle()){if(!amb){rs.forEach(r=>r.classList.add('spin','ws-ambient'));tick();amb=setInterval(tick,reduce?1400:90)}}
    else if(amb){clearInterval(amb);amb=null;rs.forEach(r=>r.classList.remove('ws-ambient'))}
  }
  // capture phase: runs before the button's own handler, so the ambient loop never competes with a reading
  spinBtn.addEventListener('click',()=>{if(amb&&!(typeof spinning!=='undefined'&&spinning)){clearInterval(amb);amb=null;rs.forEach(r=>r.classList.remove('ws-ambient'))}},true);
  spinBtn.addEventListener('click',()=>setTimeout(sync,0));
  new MutationObserver(sync).observe(result,{attributes:true,attributeFilter:['style'],childList:true});
  new MutationObserver(sync).observe(home,{attributes:true,attributeFilter:['style']});
  document.addEventListener('click',e=>{if(e.target.closest('#again'))setTimeout(sync,0)});
  setInterval(sync,1000);
  sync();
  try{window.WishSections.ambient=()=>!!amb}catch(e){}
})();
window.WishSections={langs:Object.keys(T)};
})();
