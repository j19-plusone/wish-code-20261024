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

// ---------- DOM ----------
// v2.3.1: the top nav/cards and the "01 心愿预测" header above the logo are removed; the entry to the three
// sections is the row of 3 items directly below the wish input. #home is the 心愿预测 anchor.
home.id='home';
const predictNext=document.createElement('div');predictNext.className='ws-next';predictNext.id='predictNext';
predictNext.innerHTML='<a class="ws-btn" href="#purify" data-go="purify" data-ws="toPurify"></a>';
result.after(predictNext); // shown only while a reading is displayed

const wcNav=$('wcNav'),vstat=$('vstat'),reels=home.querySelector('.reels');
const three=document.createElement('nav');three.id='wsThree';three.setAttribute('aria-label','Wish Code');
// order below the input: voice status → 3 section items → 3 number reels → start button
if(wcNav)wcNav.hidden=true;
(vstat||home.querySelector('.wish')).after(three);
three.after(reels);
function renderThree(){
  const c=t();
  three.innerHTML=[['predict',c.np,'Wish Predict','✧','01'],['purify',c.nf,'Wish Purify','☯','02'],['fulfill',c.nl,'Wish Fulfill','✦','03']].map(x=>'<a href="#'+x[0]+'" data-go="'+x[0]+'" aria-label="'+esc(x[1])+' · '+x[2]+'"><i>'+x[3]+'</i><b>'+esc(x[1])+'</b><small'+(x[1]===x[2]?' hidden':'')+'>'+x[2]+'</small></a>').join('');
}

const purify=document.createElement('section');purify.id='purify';purify.setAttribute('aria-labelledby','purifyTitle');
purify.innerHTML='<header class="ws-head" style="margin-top:0"><h2 id="purifyTitle" data-ws="nf"></h2><span class="ws-en">Wish Purify</span><p data-ws="uTitle"></p></header>'
+'<img class="ws-mountain" src="tianchang/assets/mountain-path.webp" width="1200" height="600" loading="lazy" decoding="async" alt="三清山 · Sanqing Mountain">'
+'<p class="ws-sub" data-ws="uDesc" style="color:#d6e3d8;line-height:1.6"></p>'
+'<div class="ws-block"><label class="ws-sub" for="wsWorry" data-ws="wLbl" style="display:block"></label><textarea class="ws-field" id="wsWorry" maxlength="280" autocomplete="off"></textarea>'
+'<div class="ws-actions"><button type="button" class="ws-btn" id="wsRelease" data-ws="release"></button><button type="button" class="ws-btn ws-ghost" id="wsBreath" data-ws="breath"></button></div>'
+'<div id="wsWorryStage" aria-hidden="true"><span id="wsWorryText"></span><canvas id="wsMist"></canvas></div>'
+'<div class="ws-breath" id="wsBreathBox" hidden><div class="ws-orb" id="wsOrb"></div><div class="ws-breath-label" id="wsBreathLabel"></div></div>'
+'<p class="ws-status" id="wsPurifyStatus" role="status" aria-live="polite"></p>'
+'<p class="ws-note" data-ws="uPriv"></p></div>'
+'<div id="wsTempleSlot"></div>'
+'<div class="ws-next"><a class="ws-btn" href="#fulfill" data-go="fulfill" data-ws="toFulfill"></a></div>';

const fulfill=document.createElement('section');fulfill.id='fulfill';fulfill.setAttribute('aria-labelledby','fulfillTitle');
fulfill.innerHTML='<header class="ws-head" style="margin-top:0"><h2 id="fulfillTitle" data-ws="nl"></h2><span class="ws-en">Wish Fulfill</span><p data-ws="lTitle"></p></header>'
+'<p class="ws-sub" data-ws="lDesc" style="text-align:center;line-height:1.6"></p>'
+'<div class="ws-block"><label class="ws-sub" for="wsWish" data-ws="yourWish" style="display:block"></label><input class="ws-field" id="wsWish" maxlength="200" autocomplete="off">'
+'<div class="ws-actions"><button type="button" class="ws-btn" id="wsMake" data-ws="make"></button></div>'
+'<div id="wsPlan" hidden><ol id="wsSteps"></ol><div class="ws-progress" id="wsProgress"></div>'
+'<div class="ws-actions"><button type="button" class="ws-btn ws-ghost" id="wsDl" data-ws="dlSteps"></button></div><p class="ws-note" data-ws="planNote"></p></div></div>'
+'<div class="ws-block"><h3 data-ws="witTitle"></h3><p class="ws-sub" data-ws="witDesc"></p><div class="ws-actions"><button type="button" class="ws-btn" id="wsInvite" data-ws="invite"></button></div><div id="wsShareOut" role="status" aria-live="polite"></div></div>'
+'<div class="ws-block" id="wsPair"><h3><span data-ws="pairTitle"></span><span class="ws-soon" data-ws="soon"></span></h3><p class="ws-sub" data-ws="pairDesc"></p><div class="ws-pair-types" id="wsPairTypes"></div></div>'
+'<div class="ws-block" style="text-align:center"><h3 data-ws="vowTitle"></h3><p class="ws-sub" data-ws="vowDesc"></p><div class="ws-actions" style="justify-content:center"><button type="button" class="ws-btn" id="wsVow" data-ws="vow"></button></div></div>';

// order: predict → result → purify (with 天长观) → fulfill → founder
result.after(purify);
if(temple)$('wsTempleSlot').append(temple);
purify.after(fulfill);
// v2.4.0: on temple.html (回愿) the page supplies its own hero; add relay copy + links there
const TEMPLE_PAGE=document.body.dataset.page==='temple';
if(TEMPLE_PAGE){
  const tp=document.createElement('div');tp.id='tpLinks';tp.className='ws-next';
  tp.innerHTML='<a class="ws-btn" id="tpEnter" href="./tianchang/?enter=1"></a><a class="ws-btn ws-ghost" id="tpWishes" href="./#wishes"></a><a class="ws-btn ws-ghost" id="tpHome" href="./"></a>';
  fulfill.after(tp);
}

// v2.4.0 回愿 page strings
const RR2={zh:{ret:'回愿',relay:'心愿实现后，来天长观回愿，并帮助别人实现心愿，形成心愿接力。',list:'查看公开心愿',back:'← 返回 Wish Code'},en:{ret:'Return the Vow',relay:'When a wish comes true, come to Tianchang Temple to return the vow, and help others fulfil their wishes: a wish relay.',list:'See public wishes',back:'← Back to Wish Code'},de:{ret:'Gelübde einlösen',relay:'Wenn ein Wunsch wahr geworden ist, komm in den Tianchang-Tempel, um das Gelübde einzulösen, und hilf anderen, ihre Wünsche zu erfüllen: eine Wunsch-Staffel.',list:'Öffentliche Wünsche ansehen',back:'← Zurück zu Wish Code'},fr:{ret:'Rendre le vœu',relay:'Quand un vœu se réalise, venez au temple Tianchang pour rendre le vœu, et aidez d’autres à réaliser le leur : un relais de vœux.',list:'Voir les vœux publics',back:'← Retour à Wish Code'},it:{ret:'Sciogli il voto',relay:'Quando un desiderio si avvera, vieni al tempio Tianchang per sciogliere il voto e aiuta altri a realizzare i loro desideri: una staffetta dei desideri.',list:'Vedi i desideri pubblici',back:'← Torna a Wish Code'},es:{ret:'Cumplir la promesa',relay:'Cuando un deseo se cumple, ven al templo Tianchang para cumplir la promesa y ayuda a otros a cumplir los suyos: un relevo de deseos.',list:'Ver deseos públicos',back:'← Volver a Wish Code'},pt:{ret:'Cumprir a promessa',relay:'Quando um desejo se realiza, vem ao templo Tianchang cumprir a promessa e ajuda outros a realizar os seus: um testemunho de desejos.',list:'Ver desejos públicos',back:'← Voltar ao Wish Code'},sv:{ret:'Infria löftet',relay:'När en önskan gått i uppfyllelse, kom till Tianchang-templet för att infria löftet och hjälp andra att uppfylla sina: ett önskestafett.',list:'Se offentliga önskningar',back:'← Tillbaka till Wish Code'},fi:{ret:'Täytä lupaus',relay:'Kun toive toteutuu, tule Tianchang-temppeliin täyttämään lupaus ja auta muita toteuttamaan toiveensa: toiveiden viesti.',list:'Katso julkiset toiveet',back:'← Takaisin Wish Codeen'},ko:{ret:'소원 갚기',relay:'소원이 이루어지면 천장관에 와서 소원을 갚고, 다른 사람의 소원이 이루어지도록 도와주세요. 이것이 소원 릴레이입니다.',list:'공개 소원 보기',back:'← Wish Code로 돌아가기'},ja:{ret:'願いを返す',relay:'願いが叶ったら天長観へ来て願いを返し、ほかの人の願いが叶うお手伝いをしてください。それが願いのリレーです。',list:'公開の願いを見る',back:'← Wish Code に戻る'},th:{ret:'แก้บน',relay:'เมื่อความปรารถนาเป็นจริง มาที่เทียนฉางกวนเพื่อแก้บน และช่วยให้ความปรารถนาของผู้อื่นเป็นจริง เกิดเป็นการส่งต่อความปรารถนา',list:'ดูความปรารถนาสาธารณะ',back:'← กลับไป Wish Code'},ar:{ret:'أوفِ النذر',relay:'عندما تتحقق أمنية، تعال إلى معبد تيانتشانغ لتوفي النذر، وساعد الآخرين على تحقيق أمنياتهم: إنها سلسلة الأمنيات.',list:'عرض الأمنيات العامة',back:'→ العودة إلى Wish Code'},fa:{ret:'ادای نذر',relay:'وقتی آرزویی محقق شد، به معبد تیان‌چانگ بیایید تا نذر را ادا کنید و به دیگران کمک کنید آرزوهایشان محقق شود: این زنجیرهٔ آرزوهاست.',list:'دیدن آرزوهای عمومی',back:'→ بازگشت به Wish Code'}};
const rr2=()=>RR2[curLang()]||RR2.en;
// ---------- localization ----------
let stepsMade=false,done=[],breathing=false;
function render(){
  const c=t(),L=curLang();
  document.querySelectorAll('[data-ws]').forEach(e=>{e.textContent=c[e.dataset.ws]});
  $('wsWorry').placeholder=c.wPh;$('wsWish').placeholder=c.wishPh;
  renderThree();
  const arrow=['ar','fa'].includes(L)?'←':'→';
  if($('wsNav'))$('wsNav').innerHTML=[['predict',c.np,'Wish Predict','01'],['purify',c.nf,'Wish Purify','02'],['fulfill',c.nl,'Wish Fulfill','03']].map(x=>'<a href="#'+x[0]+'" data-go="'+x[0]+'"><i>'+x[3]+'</i><b>'+esc(x[1])+'</b><small>'+x[2]+'</small></a>').join('');
  if($('wsFlow'))$('wsFlow').innerHTML=c.flow.map(s=>'<span>'+esc(s)+'</span>').join('<em>'+arrow+'</em>')+'<em>↺</em>';
  if($('wsCards'))$('wsCards').innerHTML=[['predict',c.np,'Wish Predict','01',c.pd,'ws-predict'],['purify',c.nf,'Wish Purify','02',c.fd,'ws-purify'],['fulfill',c.nl,'Wish Fulfill','03',c.ld,'ws-fulfill']].map(x=>'<a class="ws-card '+x[5]+'" href="#'+x[0]+'" data-go="'+x[0]+'"><span class="ws-num">'+x[3]+'</span><strong>'+esc(x[1])+'</strong><span class="ws-en">'+x[2]+'</span><p>'+esc(x[4])+'</p></a>').join('');
  $('wsPairTypes').innerHTML=c.pair.map(p=>'<div>'+esc(p)+'</div>').join('');
  if(temple){const tt=temple.querySelector('.tc-entry-title');if(tt&&tt.firstChild&&tt.firstChild.nodeType===3)tt.firstChild.nodeValue=c.enter+' '}
  if(TEMPLE_PAGE){const q=rr2();$('tpTitle').textContent=q.ret;$('tpRelay').textContent=q.relay;$('tpEnter').textContent=c.enter;$('tpWishes').textContent=q.list;$('tpHome').textContent=q.back;
    $('tpEnter').href='./tianchang/?enter=1&lang='+curLang();$('tpWishes').href='./?lang='+curLang()+'#wishes';$('tpHome').href='./?lang='+curLang();
    const nx=document.querySelector('#purify .ws-next a[data-go="fulfill"]');if(nx)nx.closest('.ws-next').hidden=true;}
  $('wsRelease').textContent=c.release;$('wsBreath').textContent=breathing?c.bStop:c.breath;
  if(stepsMade)renderSteps();
  if(breathing)breathLabel();
}
function placeNext(){predictNext.hidden=!(result.style.display!=='none'&&result.innerHTML.trim())}

// ---------- navigation ----------
const readingShown=()=>result.style.display!=='none'&&result.innerHTML.trim();
function go(target,opts={}){
  let el;
  if(target==='predict'){el=readingShown()?result:home}
  else el=$(target);
  if(!el)return;
  el.scrollIntoView({behavior:opts.instant?'auto':'smooth',block:'start'});
  if(opts.focus&&target!=='predict'){const f=target==='purify'?$('wsWorry'):$('wsWish');setTimeout(()=>f.focus({preventScroll:true}),450)}
  if(opts.focus&&target==='predict'&&!readingShown())setTimeout(()=>$('wishIn').focus({preventScroll:true}),450);
}
document.addEventListener('click',e=>{
  const a=e.target.closest('a[data-go]');if(!a)return;
  e.preventDefault();const h=a.dataset.go;history.replaceState(null,'',location.pathname+location.search+'#'+h);go(h,{focus:true});
});

// ---------- 02 purify ----------
const worry=$('wsWorry'),stage=$('wsWorryText'),status=$('wsPurifyStatus');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let mistRaf=0;
function mist(){
  if(reduce)return;
  const cv=$('wsMist'),box=$('wsWorryStage'),w=box.clientWidth,h=Math.max(box.clientHeight,90);
  cv.width=w*devicePixelRatio;cv.height=h*devicePixelRatio;cv.style.height=h+'px';
  const ctx=cv.getContext('2d');ctx.scale(devicePixelRatio,devicePixelRatio);
  const ps=Array.from({length:46},()=>({x:w/2+(Math.random()-.5)*Math.min(w*.8,320),y:h*.55+Math.random()*20,r:6+Math.random()*16,vx:(Math.random()-.5)*.5,vy:-.3-Math.random()*.7,a:.35+Math.random()*.3}));
  const st=performance.now();cancelAnimationFrame(mistRaf);
  (function f(n){const k=(n-st)/2800;ctx.clearRect(0,0,w,h);if(k>=1)return;
    ps.forEach(p=>{p.x+=p.vx;p.y+=p.vy;const al=p.a*(1-k);const g=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r*(1+k));g.addColorStop(0,'rgba(225,215,255,'+al+')');g.addColorStop(1,'rgba(225,215,255,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(p.x,p.y,p.r*(1+k),0,Math.PI*2);ctx.fill()});
    mistRaf=requestAnimationFrame(f)})(st);
}
let dissolveTimer=0;
$('wsRelease').onclick=()=>{
  const v=worry.value.trim(),c=t();
  if(!v){status.textContent=c.empty;worry.focus();return}
  clearTimeout(dissolveTimer);
  stage.textContent=v;stage.classList.remove('ws-dissolve');stage.style.display='inline-block';
  worry.value='';status.textContent='';
  void stage.offsetWidth;
  requestAnimationFrame(()=>{stage.classList.add('ws-dissolve');mist()});
  dissolveTimer=setTimeout(()=>{stage.textContent='';stage.style.display='none';stage.classList.remove('ws-dissolve');status.textContent=t().released;$('wsRelease').textContent=t().again},reduce?500:2800);
};
let breathTimer=0,breathPhase=0;
function breathLabel(){$('wsBreathLabel').textContent=breathPhase?t().bOut:t().bIn}
function breathStep(){const orb=$('wsOrb');breathLabel();orb.classList.remove('in','out');orb.classList.add(breathPhase?'out':'in');breathTimer=setTimeout(()=>{breathPhase=1-breathPhase;breathStep()},breathPhase?6000:4000)}
$('wsBreath').onclick=()=>{
  breathing=!breathing;const box=$('wsBreathBox');
  if(breathing){box.hidden=false;breathPhase=0;breathStep();$('wsBreath').textContent=t().bStop}
  else{box.hidden=true;clearTimeout(breathTimer);$('wsOrb').classList.remove('in','out');$('wsBreathLabel').textContent='';$('wsBreath').textContent=t().breath}
};

// ---------- 03 fulfill ----------
function currentWish(){return ($('wsWish').value||'').trim()}
function renderSteps(){
  const c=t(),ol=$('wsSteps');ol.innerHTML='';
  c.steps.forEach((s,i)=>{const li=document.createElement('li');if(done[i])li.className='done';const cb=document.createElement('input');cb.type='checkbox';cb.checked=!!done[i];cb.id='wsStep'+i;const lb=document.createElement('label');lb.htmlFor=cb.id;const sp=document.createElement('span');sp.textContent=s;lb.append(sp);lb.style.cursor='pointer';
    cb.onchange=()=>{done[i]=cb.checked;li.classList.toggle('done',cb.checked);progress()};li.append(cb,lb);ol.append(li)});
  progress();
}
function progress(){const c=t();$('wsProgress').textContent=c.progress.replace('{d}',done.filter(Boolean).length).replace('{n}',c.steps.length)}
$('wsMake').onclick=()=>{if(!currentWish()){$('wsWish').focus();return}if(!stepsMade||done.length!==t().steps.length)done=t().steps.map(()=>false);stepsMade=true;renderSteps();$('wsPlan').hidden=false};
$('wsWish').addEventListener('focus',()=>{if(!$('wsWish').value&&$('wishIn').value.trim())$('wsWish').value=$('wishIn').value.trim()});
function stamp(){const n=new Date(),z=x=>String(x).padStart(2,'0');return n.getFullYear()+z(n.getMonth()+1)+z(n.getDate())+'_'+z(n.getHours())+z(n.getMinutes())}
$('wsDl').onclick=()=>{
  const c=t(),w=currentWish(),lines=[c.fileTitle,'='.repeat(32),c.yourWish+': '+w,''];
  c.steps.forEach((s,i)=>lines.push((done[i]?'[x] ':'[ ] ')+(i+1)+'. '+s));
  lines.push('',c.progress.replace('{d}',done.filter(Boolean).length).replace('{n}',c.steps.length));
  const url=URL.createObjectURL(new Blob(['\ufeff'+lines.join('\n')],{type:'text/plain;charset=utf-8'})),a=document.createElement('a');
  a.href=url;a.download='WishCode_ActionPlan_'+stamp()+'.txt';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),4000);
};
$('wsInvite').onclick=async()=>{
  const c=t(),url=location.origin+'/',out=$('wsShareOut');out.textContent='';
  if(navigator.share){try{await navigator.share({title:'Wish Code · '+c.witTitle,text:c.shareText,url});return}catch(e){if(e&&e.name==='AbortError')return}}
  try{await navigator.clipboard.writeText(c.shareText+' '+url);out.textContent=c.copied}catch(e){out.textContent=c.shareFail+' '+url}
};
$('wsVow').onclick=()=>{
  // 还愿: clear everything typed on this page, then return to section 1 for a new wish
  worry.value='';stage.textContent='';status.textContent='';$('wsWish').value='';done=[];stepsMade=false;$('wsSteps').innerHTML='';$('wsPlan').hidden=true;$('wsShareOut').textContent='';
  const again=$('again');
  if(again)again.click();else{$('wishIn').value='';result.innerHTML='';result.style.display='none';home.style.display='block'}
  placeNext();
  let s=$('wsNewWishNote');if(!s){s=document.createElement('p');s.className='ws-status';s.id='wsNewWishNote';home.querySelector('.sub').after(s)}
  s.textContent=t().vowDone;
  if(TEMPLE_PAGE){location.href='./?lang='+curLang();return}
  history.replaceState(null,'',location.pathname+location.search+'#predict');
  home.scrollIntoView({behavior:'smooth',block:'start'});
  setTimeout(()=>$('wishIn').focus({preventScroll:true}),500);
};

// ---------- keep layout in sync ----------
new MutationObserver(placeNext).observe(result,{attributes:true,attributeFilter:['style'],childList:true});
new MutationObserver(placeNext).observe(home,{attributes:true,attributeFilter:['style']});
let renderLang=curLang();
sel.addEventListener('change',()=>setTimeout(()=>{renderLang=curLang();render()},0));
new MutationObserver(()=>setTimeout(()=>{if(curLang()!==renderLang){renderLang=curLang();render()}},0)).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
render();placeNext();
if(readingShown())
function initialNav(){
  const h=location.hash.replace('#','');
  if(readingShown())
  if(['predict','purify','fulfill'].includes(h))setTimeout(()=>go(h,{instant:true}),80);
  else if(readingShown())setTimeout(()=>result.scrollIntoView({block:'start'}),80);
}
if(document.readyState==='complete')initialNav();else addEventListener('load',initialNav);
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
window.WishSections={go,langs:Object.keys(T)};
})();
