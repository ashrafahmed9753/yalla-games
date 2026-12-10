import{j as s,r as R,c as say,s as shuffle,k as sndOk,g as sndNo}from"./index-cbd4ca35.js";
const AR=n=>String(n).replace(/\d/g,d=>"٠١٢٣٤٥٦٧٨٩"[d]);
const PRAISE=["أَحْسَنْتَ!","رَائِعٌ!"],PRAISE_CLIP=["pr_ahsan","pr_raie"];
const TRY=["حَاوِلْ مَرَّةً أُخْرَى","قَرِيبٌ! حَاوِلْ مَرَّةً أُخْرَى"],TRY_CLIP=["rt_1","rt_2"];
const PER_ROUND=8;
const MAPS={"change": {"core": "أَنَامُ وَأَنْتَقِلُ بِهُدُوء", "list": null, "branches": [{"t": "الْمَوْقِف", "i": ["وقت اللعب خلص", "أو لازم أروح مكان تاني", "وأنا لسه في نص اللعبة"]}, {"t": "خُطُوَاتِي", "i": ["أعرف قبلها بخمس دقايق إن الوقت بيخلص", "أخلّص اللي في إيدي وأحط اللعبة مكانها", "أقول «تمام» وأروح للحاجة اللي بعدها"]}, {"t": "كَلِمَاتِي", "i": ["«خمس دقايق وأخلص»", "«بكمّل بعدين»"]}]}, "wait": {"core": "دَوْرِي يِيجِي بِهُدُوء", "list": null, "branches": [{"t": "الْمَوْقِف", "i": ["ناس كتير واقفين في طابور", "دوري بعد الناس", "وأنا مستعجل"]}, {"t": "خُطُوَاتِي", "i": ["أعدّ للعشرة في سرّي", "أشوف اللي قبلي وأستعد لدوري", "أقف مكاني وما أزحّمش"]}, {"t": "كَلِمَاتِي", "i": ["«أقدر أستنى»", "«دوري بعدك»"]}]}, "crowd": {"core": "أَهْدَى نَفْسِي فِي الزِّحَام", "list": null, "branches": [{"t": "الْمَوْقِف", "i": ["صوت عالي جدًا", "ناس كتير حواليا", "وأنا مش مرتاح"]}, {"t": "خُطُوَاتِي", "i": ["آخد نفس عميق وأعده للثلاثة", "أمسك إيد اللي معايا وأبقى جنبه", "أطلب مكان أهدى لو أقدر"]}, {"t": "كَلِمَاتِي", "i": ["«الصوت عالي، عايز أطلع شوية»", "«امسك إيدي»"]}]}, "tease": {"core": "أَقِفُ لِنَفْسِي بِهُدُوء", "list": null, "branches": [{"t": "الْمَوْقِف", "i": ["حد بيضحك عليّ", "أو بيقول كلام بيزعّلني", "وأنا مش عاجبني"]}, {"t": "خُطُوَاتِي", "i": ["أقول «بس، مش عاجبني» بصوت واضح", "أبعد عن المكان", "أحكي لشخص كبير أثق فيه"]}, {"t": "كَلِمَاتِي", "i": ["«بس كفاية»", "«مش هرد عليك»"]}]}, "help": {"core": "أَسْأَلُ فَيَهُونُ الأَمْر", "list": null, "branches": [{"t": "الْمَوْقِف", "i": ["محتاج حاجة ومش قادر", "أو مش فاهم حاجة", "وأنا ساكت"]}, {"t": "خُطُوَاتِي", "i": ["أوقف وأقول إيش المشكلة بالظبط", "أختار شخص كبير مناسب", "أقول له بالظبط إيش محتاج"]}, {"t": "كَلِمَاتِي", "i": ["«ممكن تساعدني؟»", "«مش فاهم دي»"]}]}, "lose": {"core": "أَخْسَرُ وَأُحَاوِلُ تَانِي", "list": null, "branches": [{"t": "الْمَوْقِف", "i": ["لعبت وخسرت", "واللي قصادي كسب", "وأنا زعلان"]}, {"t": "خُطُوَاتِي", "i": ["آخد نفس وأعده للثلاثة", "أقول «مبروك» للفايز", "أفكر في حاجة واحدة أتعلّمها وألعب تاني"]}, {"t": "كَلِمَاتِي", "i": ["«مبروك»", "«ألعب تاني؟»"]}]}, "follow": {"core": "أَسْمَعُ ثُمَّ أَعْمَل", "list": null, "branches": [{"t": "الْمَوْقِف", "i": ["حد كبير أعطاني تعليمات", "وأنا لازم أعملها", "وأحيانًا مش واضحة"]}, {"t": "خُطُوَاتِي", "i": ["أسمع للآخر وما أقطعش الكلام", "أعيد التعليمات بكلامي", "أسأل لو حاجة مش واضحة"]}, {"t": "كَلِمَاتِي", "i": ["«يعني أعمل كذا؟»", "«ممكن تعيد تاني؟»"]}]}, "money": {"core": "أَعْرِفُ السِّعْرَ قَبْلَ الشِّرَاء", "list": null, "branches": [{"t": "الْمَوْقِف", "i": ["عندي فلوس", "وعايز أشتري حاجة", "وأشوف السعر الأول"]}, {"t": "خُطُوَاتِي", "i": ["أسأل «بكام ده؟»", "أعدّ فلوسي وأشوف كفاية ولا لأ", "لو مش كفاية أستنى وأجمّع"]}, {"t": "كَلِمَاتِي", "i": ["«بكام ده؟»", "«مش كفاية، هستنى»"]}]}, "road": {"core": "أَبُصُّ ثُمَّ أَعْبُر", "list": null, "branches": [{"t": "الْمَوْقِف", "i": ["طريق فيه عربيات", "وأنا عايز أعدّي", "ولازم أكون حريص"]}, {"t": "خُطُوَاتِي", "i": ["أمسك إيد شخص كبير", "أبص يمين وشمال وأسمع", "أعدّي من المكان المخصص"]}, {"t": "كَلِمَاتِي", "i": ["«استنى، في عربية»", "«امسك إيدي»"]}]}, "clean": {"core": "نَظَافَتِي تَحْمِينِي", "list": null, "branches": [{"t": "الْمَوْقِف", "i": ["إيديّ وجسمي", "وحاجتي", "وأنا مسؤول عنهم"]}, {"t": "خُطُوَاتِي", "i": ["أغسل إيديّ بالماء والصابون", "أفرش أسناني مرتين في اليوم", "أرتّب حاجتي في مكانها"]}, {"t": "كَلِمَاتِي", "i": ["«هغسل إيديّ الأول»", "«حاجتي في مكانها»"]}]}};
const LISTS={};
const LEVELS=[{"id": "change", "name": "التَّغْيِيرُ وَالِانْتِقَال", "color": "#0e7490", "qs": [{"q": "إيش أحسن حاجة تعملها قبل ما يخلص وقت اللعب؟", "a": "أعرف إن الوقت بيخلص قبلها بخمس دقايق", "o": ["أستنى لحد ما حد يزعّق", "أعرف إن الوقت بيخلص قبلها بخمس دقايق", "أخبّي اللعبة"], "c": 1}, {"q": "لو حد قالك «خلص الوقت»، إيش أحسن رد؟", "a": "«تمام، بكمّل بعدين»", "o": ["«لأ، لسه»", "«تمام، بكمّل بعدين»", "أسيب المكان وأنا زعلان"], "c": 1}, {"q": "ليه نحط اللعبة مكانها لما نخلص؟", "a": "عشان نلاقيها بعدين وما تضيع", "o": ["عشان نلاقيها بعدين وما تضيع", "عشان حد تاني يلمّها", "عشان نخلص بسرعة"], "c": 0}], "qs2": [{"q": "كنت في نص اللعبة وما خلصتش، وإيدك على القطعة الأخيرة. إيش أسوي؟", "a": "أطلب دقيقة أخلّص الحركة اللي في إيدي، وبعدين أحطها مكانها", "o": ["أرمي القطع وأمشي", "أطلب دقيقة أخلّص الحركة اللي في إيدي، وبعدين أحطها مكانها", "أكمل وأنا ساكت لحد ما حد يزعّق"], "c": 1}, {"q": "ليه الصراخ لما يخلص الوقت ما بيساعدش؟", "a": "لأنه ما بيطوّلش الوقت وبيزعّل اللي حواليا", "o": ["لأنه بيخلّي الوقت يطول", "لأنه ما بيطوّلش الوقت وبيزعّل اللي حواليا", "لأنه بيخلّي اللعبة أحلى"], "c": 1}]}, {"id": "wait", "name": "الِانْتِظَارُ وَالدَّوْر", "color": "#7c3aed", "qs": [{"q": "إيش تعمل وإنت مستني دورك؟", "a": "أقف مكاني وأستنى بهدوء", "o": ["أزحّم اللي قدامي", "أقف مكاني وأستنى بهدوء", "أمشي وأسيبه"], "c": 1}, {"q": "لو حد سبقك بالغلط في الطابور، إيش تقول؟", "a": "«دوري بعدك، أنا كنت قبلك» بهدوء", "o": ["«إنت غشاش!»", "«دوري بعدك، أنا كنت قبلك» بهدوء", "أسكت وأزعل"], "c": 1}, {"q": "إيش نسوي عشان نصبر وإحنا مستنيين؟", "a": "نعدّ للعشرة في سرّنا", "o": ["نعدّ للعشرة في سرّنا", "نزعّق على اللي قدامنا", "نمشي ونيجي بعدين"], "c": 0}], "qs2": [{"q": "ليه الدور بالعدل أحسن من إن كل واحد ياخد حق نفسه؟", "a": "لأنه بيخلّي كل الناس تاخد فرصتها من غير خناق", "o": ["لأنه أسرع", "لأنه بيخلّي كل الناس تاخد فرصتها من غير خناق", "لأنه بيخلّي الطابور يطول"], "c": 1}, {"q": "حد سبقك بالغلط واتأسف. إيش أحسن تصرف؟", "a": "أقبل وأكمّل مكاني بهدوء", "o": ["أزعّق عشان يتعلّم", "أقبل وأكمّل مكاني بهدوء", "أخرج من الطابور"], "c": 1}]}, {"id": "crowd", "name": "الْأَمَاكِنُ الصَّاخِبَةُ وَالزِّحَام", "color": "#b45309", "qs": [{"q": "إيش أول حاجة تعملها لو الصوت عالي ومش مرتاح؟", "a": "آخد نفس عميق وأعده للثلاثة", "o": ["أجري في كل مكان", "آخد نفس عميق وأعده للثلاثة", "أصرخ أنا كمان"], "c": 1}, {"q": "لو ضعت وسط الزحمة، إيش تعمل؟", "a": "أقف مكاني وأمسك إيد أقرب شخص كبير وأقول له إني ضعت", "o": ["أجري أدوّر على أهلي", "أقف مكاني وأمسك إيد أقرب شخص كبير وأقول له إني ضعت", "أقعد على الأرض وأعيط"], "c": 1}, {"q": "إيش تمسك وإنت في مكان زحمة؟", "a": "إيد اللي معايا", "o": ["إيد اللي معايا", "شنطة أي حد", "ما أمسكش حاجة"], "c": 0}], "qs2": [{"q": "ليه الوقوف في مكان واحد أحسن من الجري في الزحمة؟", "a": "لأن اللي بيدوّر عليّ بيلاقيني أسرع", "o": ["لأن الجري أسرع", "لأن اللي بيدوّر عليّ بيلاقيني أسرع", "لأن الوقوف أدفى"], "c": 1}, {"q": "حسّيت إن الصوت تعبك. إيش أحسن حاجة تقولها للي معاك؟", "a": "«الصوت عالي، ممكن نطلع شوية برة؟»", "o": ["أسكت وأستحمل", "«الصوت عالي، ممكن نطلع شوية برة؟»", "أصرخ عليهم"], "c": 1}]}, {"id": "tease", "name": "لَمَّا حَد يِضَايِقْنِي", "color": "#b91c1c", "qs": [{"q": "حد ضايقك بكلام. إيش أحسن حاجة تقولها؟", "a": "«بس كفاية، مش عاجبني»", "o": ["«إنت غبي»", "«بس كفاية، مش عاجبني»", "أسكت وما أقولش حاجة"], "c": 1}, {"q": "قلت له «بس» وما وقفش. إيش تعمل؟", "a": "أبعد عن المكان وأحكي لشخص كبير أثق فيه", "o": ["أضربه", "أبعد عن المكان وأحكي لشخص كبير أثق فيه", "أضحك وأستحمل"], "c": 1}, {"q": "مين ينفع تحكي له لو حد ضايقك؟", "a": "شخص كبير أثق فيه، زي ماما أو بابا أو المعلّم", "o": ["أي حد في الشارع", "شخص كبير أثق فيه، زي ماما أو بابا أو المعلّم", "ما حدش"], "c": 1}], "qs2": [{"q": "ليه الضرب ردّ غلط لما حد يضايقك؟", "a": "لأنه بيحوّل الكلام لمشكلة أكبر وبيأذيني أنا كمان", "o": ["لأنه بيخلّيه يسكت على طول", "لأنه بيحوّل الكلام لمشكلة أكبر وبيأذيني أنا كمان", "لأنه مسموح"], "c": 1}, {"q": "حد ضايقك مرة وبعدها بقى يسلّم عليك. إيش أحسن حاجة؟", "a": "أسلّم عادي وأبقى حريص، ولو رجع يضايقني أحكي تاني", "o": ["أزعّق عليه قدام الناس", "أسلّم عادي وأبقى حريص، ولو رجع يضايقني أحكي تاني", "أضربه عشان ما يعملهاش تاني"], "c": 1}]}, {"id": "help", "name": "أَطْلُبُ الْمُسَاعَدَة", "color": "#15803d", "qs": [{"q": "محتاج مساعدة. إيش تقول؟", "a": "«ممكن تساعدني؟»", "o": ["«مش عارف» وأسكت", "«ممكن تساعدني؟»", "أستنى حد يسألني"], "c": 1}, {"q": "مش فاهم درس في المدرسة. مين تسأل؟", "a": "المعلّم", "o": ["زميلك اللي جنبك بس", "المعلّم", "ما تسألش حد"], "c": 1}, {"q": "قبل ما تسأل، إيش تحدد؟", "a": "إيش المشكلة بالظبط", "o": ["إيش المشكلة بالظبط", "مين السبب", "إمتى خلص الوقت"], "c": 0}], "qs2": [{"q": "ليه السؤال أحسن من السكوت؟", "a": "لأن اللي بيسأل بيتعلّم أسرع وبيخلص المشكلة", "o": ["لأن السؤال بيعطّل", "لأن اللي بيسأل بيتعلّم أسرع وبيخلص المشكلة", "لأن السكوت أهدى"], "c": 1}, {"q": "لو اللي سألته ما عرفش يساعدك، إيش تعمل؟", "a": "أشكره وأسأل شخص كبير تاني", "o": ["أزعل منه", "أشكره وأسأل شخص كبير تاني", "أسكت خلاص"], "c": 1}]}, {"id": "lose", "name": "لَمَّا أَخْسَرُ اللُّعْبَة", "color": "#0369a1", "qs": [{"q": "خسرت اللعبة. إيش تقول للفايز؟", "a": "«مبروك»", "o": ["«إنت غشّيت»", "«مبروك»", "أسيب المكان"], "c": 1}, {"q": "زعلت من الخسارة. إيش أحسن حاجة تعملها؟", "a": "آخد نفس وأقول هحاول تاني", "o": ["أرمي اللعبة", "آخد نفس وأقول هحاول تاني", "أزعّق على الكل"], "c": 1}, {"q": "إيش نفكر فيه بعد ما نخسر؟", "a": "حاجة واحدة نتعلّمها ونعملها أحسن المرة الجاية", "o": ["حاجة واحدة نتعلّمها ونعملها أحسن المرة الجاية", "مين السبب", "إن اللعبة وحشة"], "c": 0}], "qs2": [{"q": "ليه الخسارة مفيدة أحيانًا؟", "a": "لأنها بتورّينا إيش نحسّن في المرة الجاية", "o": ["لأنها بتزعّل", "لأنها بتورّينا إيش نحسّن في المرة الجاية", "لأنها بتخلّينا نسيب اللعب"], "c": 1}, {"q": "صاحبك خسر وزعل. إيش أحسن حاجة تعملها؟", "a": "أقول له «لعبت حلو، نلعب تاني؟»", "o": ["أضحك عليه", "أقول له «لعبت حلو، نلعب تاني؟»", "أسيبه لوحده"], "c": 1}]}, {"id": "follow", "name": "اتِّبَاعُ التَّعْلِيمَات", "color": "#6d28d9", "qs": [{"q": "حد بيعطيك تعليمات. إيش أول حاجة تعملها؟", "a": "أسمع للآخر", "o": ["أسمع للآخر", "أقطع كلامه", "أمشي وأنا بسمع"], "c": 0}, {"q": "التعليمات مش واضحة. إيش تعمل؟", "a": "أسأل وأعيدها بكلامي", "o": ["أسأل وأعيدها بكلامي", "أعمل أي حاجة", "أسكت"], "c": 0}, {"q": "إيش معنى «أعيد التعليمات بكلامي»؟", "a": "أقولها بطريقتي عشان أتأكد إني فهمت", "o": ["أقولها بطريقتي عشان أتأكد إني فهمت", "أكتبها", "أسمعها تاني"], "c": 0}], "qs2": [{"q": "ليه إعادة التعليمات بكلامك بتساعدك؟", "a": "لأنك بتعرف إنت فهمت صح ولا لأ قبل ما تبدأ", "o": ["لأنها بتطوّل الوقت", "لأنك بتعرف إنت فهمت صح ولا لأ قبل ما تبدأ", "لأنها بتخلّي اللي بيكلّمك يسكت"], "c": 1}, {"q": "التعليمات طويلة (ثلاث حاجات). إيش أحسن حاجة تعملها؟", "a": "أقسمها خطوات وأعمل حاجة حاجة", "o": ["أعمل أول حاجة وأنسى الباقي", "أقسمها خطوات وأعمل حاجة حاجة", "أقول مش فاهم"], "c": 1}]}, {"id": "money", "name": "الْفُلُوسُ وَالشِّرَاء", "color": "#a16207", "qs": [{"q": "قبل ما تشتري حاجة، إيش تسأل؟", "a": "«بكام ده؟»", "o": ["«مين صنعها؟»", "«بكام ده؟»", "«في منها لون تاني؟»"], "c": 1}, {"q": "الفلوس مش كفاية. إيش تعمل؟", "a": "أستنى وأجمّع الباقي", "o": ["أطلب من أي حد فلوس", "أستنى وأجمّع الباقي", "أخدها وأمشي"], "c": 1}, {"q": "إيش نعدّ قبل الشراء؟", "a": "فلوسنا", "o": ["فلوسنا", "اللي معانا من أغراض", "عدد الناس"], "c": 0}], "qs2": [{"q": "إيش الفرق بين «محتاجه» و«عاجبني»؟", "a": "المحتاجه بستخدمه في حاجة مهمة، والعاجبني بحبه بس", "o": ["ما فيش فرق", "المحتاجه بستخدمه في حاجة مهمة، والعاجبني بحبه بس", "المحتاجه أغلى"], "c": 1}, {"q": "معاك فلوس لجاجة واحدة وفي حاجتين عاجبينك. إيش أحسن حاجة؟", "a": "أفكر إيهما أهم وأشتري واحد وأستنى التاني", "o": ["أشتري الاتنين وأخلص فلوسي", "أفكر إيهما أهم وأشتري واحد وأستنى التاني", "أشتري الأغلى"], "c": 1}]}, {"id": "road", "name": "السَّلَامَةُ عَلَى الطَّرِيق", "color": "#c2410c", "qs": [{"q": "قبل ما تعدّي الشارع، إيش تعمل؟", "a": "أبص يمين وشمال وأسمع", "o": ["أجري بسرعة", "أبص يمين وشمال وأسمع", "أبص في التليفون"], "c": 1}, {"q": "مين تمسك إيده وإنت على الطريق؟", "a": "شخص كبير معايا", "o": ["صاحبك", "شخص كبير معايا", "ما أمسكش حد"], "c": 1}, {"q": "منين نعدّي الشارع؟", "a": "من المكان المخصص للعدّي", "o": ["من أي مكان", "من المكان المخصص للعدّي", "من ورا عربية واقفة"], "c": 1}], "qs2": [{"q": "ليه الجري على الطريق خطر؟", "a": "لأن السواق مش بيلحق يشوفك ويوقف", "o": ["لأنه بيتعب", "لأن السواق مش بيلحق يشوفك ويوقف", "لأنه ممنوع بس"], "c": 1}, {"q": "عربية واقفة على جنب الطريق. إيه أخطر حاجة فيها؟", "a": "إني أعدّي من قدامها لأني ما بشوفش العربيات الجاية", "o": ["إنها بتاخد مكان", "إني أعدّي من قدامها لأني ما بشوفش العربيات الجاية", "إنها صوتها عالي"], "c": 1}]}, {"id": "clean", "name": "النَّظَافَةُ وَالْعِنَايَةُ بِنَفْسِي", "color": "#0f766e", "qs": [{"q": "قبل ما تاكل، إيش تعمل؟", "a": "أغسل إيديّ بالماء والصابون", "o": ["أغسل إيديّ بالماء والصابون", "أمسحهم في هدومي", "ما أعملش حاجة"], "c": 0}, {"q": "كم مرة تفرش أسنانك في اليوم؟", "a": "مرتين", "o": ["مرة", "مرتين", "لما أفتكر"], "c": 1}, {"q": "إيش نعمل بحاجتنا بعد ما نستخدمها؟", "a": "نرتّبها في مكانها", "o": ["نسيبها في أي مكان", "نرتّبها في مكانها", "نرميها"], "c": 1}], "qs2": [{"q": "ليه نغسل إيدينا بالماء والصابون؟", "a": "عشان نشيل الجراثيم اللي مش بتتشاف", "o": ["عشان إيدينا تبقى ناعمة", "عشان نشيل الجراثيم اللي مش بتتشاف", "عشان المية تحلى"], "c": 1}, {"q": "لعبت برة وإيديك وسخة والأكل جاهز. إيش أحسن حاجة؟", "a": "أغسل إيديّ الأول وبعدين آكل", "o": ["آكل بسرعة", "أغسل إيديّ الأول وبعدين آكل", "أمسحهم بمناديل وأكل"], "c": 1}]}];


function Problems({onExit}){
  const[level,setLevel]=R.useState(null);
  const[round,setRound]=R.useState([]);
  const[i,setI]=R.useState(0);
  const[pick,setPick]=R.useState(null);
  const[score,setScore]=R.useState(0);
  const[msg,setMsg]=R.useState("");
  const[shake,setShake]=R.useState(null);
  const[done,setDone]=R.useState(false);
  const[learn,setLearn]=R.useState(false);
  const[lst,setLst]=R.useState(null);
  const start=(lv,lvl)=>{
    const bank=(lvl==="2"?lv.qs2:lv.qs)||[];
    const qs=shuffle(bank.slice()).slice(0,Math.min(PER_ROUND,bank.length));
    setLevel({id:lv.id,name:lv.name,color:lv.color,qs:bank});setRound(qs);setI(0);setPick(null);setScore(0);setMsg("");setShake(null);setDone(false);setLearn(false);setLst(null);
  };
  const openTopic=lv=>{setLevel(lv);setLearn(true);setLst(null);setDone(false);};
  const answer=j=>{
    if(pick!==null)return;
    const q=round[i];
    setPick(j);
    const k=Math.floor(Math.random()*2);
    if(j===q.c){
      setScore(v=>v+1);
      setMsg(PRAISE[k]+" ⭐");
      try{sndOk()}catch(e){}
      setTimeout(()=>{try{say([PRAISE_CLIP[k]])}catch(e){}},250);
    }else{
      setMsg(TRY[k]);
      setShake(j);
      setTimeout(()=>setShake(null),450);
      try{sndNo()}catch(e){}
      setTimeout(()=>{try{say([TRY_CLIP[k]])}catch(e){}},200);
    }
  };
  const next=()=>{
    if(i+1>=round.length){setDone(true);return;}
    setI(i+1);setPick(null);setMsg("");
  };
  const prev=()=>{
    if(i===0)return;
    setI(i-1);setPick(null);setMsg("");
  };
  if(level&&lst){
    const L=LISTS[lst];
    return s.jsxs("div",{children:[
      s.jsx("button",{type:"button",className:"k-back",onClick:()=>setLst(null),children:"↩ رُجُوعٌ"}),
      s.jsxs("div",{className:"k-card",children:[
        s.jsx("h2",{children:L.title}),
        s.jsx("div",{className:"k-list",children:L.rows.map((r,ri)=>s.jsxs("div",{className:"k-list-row"+(L.col?" col":""),children:[
          s.jsx("span",{children:r[0]}),
          s.jsx("span",{className:"sub",children:r[1]})
        ]},ri))})
      ]}),
      s.jsx("button",{type:"button",className:"k-btn k-btn-main",style:{background:level.color},onClick:()=>start(level),children:"📝 اِبْدَأِ الْأَسْئِلَةَ"})
    ]});
  }
  if(level&&learn){
    const M=MAPS[level.id]||{core:level.name,branches:[]};
    return s.jsxs("div",{children:[
      s.jsx("button",{type:"button",className:"k-back",onClick:()=>{setLearn(false);setLevel(null)},children:"↩ رُجُوعٌ"}),
      s.jsxs("div",{className:"k-card",children:[
        s.jsx("div",{className:"k-map-core",style:{borderColor:level.color,color:level.color},children:M.core}),
        s.jsx("p",{className:"k-sub",children:"خَرِيطَةٌ ذِهْنِيَّةٌ · اِقْرَأْ ثُمَّ أَجِبْ"}),
        s.jsx("div",{className:"k-map",children:M.branches.map((b,bi)=>s.jsxs("div",{className:"k-map-branch",style:{borderColor:level.color},children:[
          s.jsx("h4",{style:{color:level.color},children:b.t}),
          s.jsx("div",{className:"k-map-items",children:b.i.map((x,xi)=>s.jsx("span",{className:"k-map-item",style:{borderColor:level.color},children:x},xi))})
        ]},bi))})
      ]}),
      M.list?s.jsx("button",{type:"button",className:"k-btn",onClick:()=>setLst(M.list),children:"📖 "+LISTS[M.list].title}):null,
      s.jsx("button",{type:"button",className:"k-btn k-btn-main",style:{background:level.color},onClick:()=>start(level,"1"),children:"📝 الْمُسْتَوَى الْأَوَّل ("+AR(level.qs.length)+")"}),
      (level.qs2&&level.qs2.length)?s.jsx("button",{type:"button",className:"k-btn k-btn-main",style:{background:"#fff",color:level.color,border:"3px solid "+level.color},onClick:()=>start(level,"2"),children:"🚀 الْمُسْتَوَى الْأَعْلَى ("+AR(level.qs2.length)+")"}):null,
      s.jsx("button",{type:"button",className:"k-btn",onClick:()=>{setLearn(false);setLevel(null)},children:"↩ الْمُسْتَوَيَاتُ"})
    ]});
  }
  if(!level){
    return s.jsxs("div",{children:[
      s.jsxs("div",{className:"k-card",children:[
        s.jsx("h2",{children:"حَلُّ الْمُشْكِلَاتِ"}),
        s.jsx("p",{className:"k-sub",children:"اِخْتَرْ مُشْكِلَةً، اِقْرَأِ الْخُطُوَاتِ، ثُمَّ أَجِبْ"})
      ]}),
      s.jsx("h3",{className:"k-hard",children:"⭐ اِخْتَرْ مُشْكِلَةً"}),
      s.jsxs("div",{className:"k-menu",children:[
        LEVELS.map(l=>s.jsx("button",{type:"button",className:"k-tile",style:{background:l.color},onClick:()=>openTopic(l),children:l.name},l.id)),
        s.jsx("div",{style:{gridColumn:"1 / -1",marginTop:4,paddingTop:10,borderTop:"2px dashed #cbd5e1",textAlign:"center",fontWeight:700,fontSize:15,color:"#475569",lineHeight:1.4},children:"أَوْ اِخْتَبِرْ نَفْسَكَ فِي كُلِّ الْمُشْكِلَاتِ مَعًا"}),
        s.jsx("button",{type:"button",className:"k-tile",style:{background:"#fff",color:"#be123c",border:"3px dashed #be123c",boxShadow:"none",fontSize:20},onClick:()=>start({id:"all",name:"كُلُّ الْأَسْئِلَةِ",color:"#be123c",qs:LEVELS.reduce((a,l)=>a.concat(l.qs),[])},null),children:"🎯 كُلُّ الْمُسْتَوَى الْأَوَّل"}),
        s.jsx("button",{type:"button",className:"k-tile",style:{background:"#fff",color:"#be123c",border:"3px dashed #be123c",boxShadow:"none",fontSize:20},onClick:()=>start({id:"all2",name:"الْمُسْتَوَى الْأَعْلَى",color:"#be123c",qs:LEVELS.reduce((a,l)=>a.concat(l.qs2||[]),[])},null),children:"🚀 كُلُّ الْمُسْتَوَى الْأَعْلَى"}),
        s.jsx("div",{style:{marginTop:18,textAlign:"center",fontSize:11,color:"#94a3b8",letterSpacing:.5,direction:"ltr"},children:"build "+(window.BUILD||"?")}),
      ]})
    ]});
  }
  if(done){
    const perfect=score===round.length;
    return s.jsxs("div",{className:"k-final",children:[
      s.jsx("div",{className:"k-confetti",children:perfect?"🎉🎉🎉":"👏"}),
      s.jsx("h2",{children:perfect?"مُمْتَاز!":"أَحْسَنْتَ!"}),
      s.jsxs("p",{className:"k-sub",children:["أَجَبْتَ ",AR(score)," مِنْ ",AR(round.length)," صَحِيحًا"]}),
      s.jsxs("div",{className:"k-row",children:[
        s.jsx("button",{type:"button",className:"k-btn k-btn-main",style:{background:level.color},onClick:()=>start(level),children:"🔁 نَلْعَبُ مَرَّةً أُخْرَى"}),
        s.jsx("button",{type:"button",className:"k-btn",onClick:()=>setLevel(null),children:"↩ الْمُسْتَوَيَاتُ"})
      ]}),
      s.jsx("button",{type:"button",className:"k-btn",onClick:onExit,children:"🏠 الرئيسية"})
    ]});
  }
  const q=round[i];
  return s.jsxs("div",{children:[
    s.jsx("button",{type:"button",className:"k-back",onClick:()=>setLevel(null),children:"↩ رُجُوعٌ"}),
    s.jsx("div",{className:"k-progress","aria-label":`سؤال ${i+1} من ${round.length}`,children:round.map((e,a)=>s.jsx("span",{className:a<i?"done":a===i?"cur":"",style:a<=i?{background:level.color}:void 0},a))}),
    s.jsxs("div",{className:"k-card",children:[
      s.jsxs("div",{className:"k-qhead",children:[
        s.jsx("h2",{children:level.name}),
        s.jsx("span",{className:"k-chip",style:{borderColor:level.color,color:level.color,background:"#fff",flex:"0 0 auto",alignSelf:"center",whiteSpace:"nowrap",lineHeight:"1",minHeight:"auto"},children:"⭐ "+AR(score)})
      ]}),
      s.jsx("div",{className:"k-prompt",children:s.jsx("div",{className:"k-ask",children:q.q})}),
      s.jsx("div",{className:"k-opts col",children:q.o.map((o,j)=>{
        const isRight=pick!==null&&j===q.c;
        const isWrong=pick!==null&&j===pick&&j!==q.c;
        return s.jsxs("button",{type:"button",onClick:()=>answer(j),disabled:pick!==null&&!isRight,className:`k-opt${isRight?" right":""}${isWrong?" wrong":""}${shake===j?" shake":""}`,children:[
          s.jsx("span",{className:"k-opt-label",children:o}),
          isRight&&s.jsx("span",{className:"k-check","aria-hidden":!0,children:"✔"})
        ]},j);
      })}),
      s.jsxs("div",{className:"k-nav",children:[
        s.jsx("button",{type:"button",className:"k-btn k-prev","aria-label":"السؤال السابق",onClick:prev,disabled:i===0,children:"➜"}),
        pick!==null
          ?s.jsx("button",{type:"button",className:"k-btn k-btn-main k-next",style:{background:level.color},onClick:next,children:i+1>=round.length?"انْتَهَيْنَا 🎉":"التَّالِي ◀"})
          :s.jsxs(s.Fragment,{children:[s.jsx("span",{className:"k-next-ph"}),s.jsx("button",{type:"button",className:"k-btn k-prev k-skip","aria-label":"تخطي السؤال",onClick:next,children:s.jsx("span",{className:"k-flip",children:"➜"})})]})
      ]}),
      s.jsx("div",{className:`k-msg${pick!==null&&pick===q.c?" good":""}`,role:"status","aria-live":"polite",children:msg||" "})
    ]})
  ]});
}
export{Problems};
/*ch:Pr0b1ems*/