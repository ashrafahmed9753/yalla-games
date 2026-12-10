import{j as s,r as R,c as say,s as shuffle,k as sndOk,g as sndNo}from"./index-89a90853.js";
const AR=n=>String(n).replace(/\d/g,d=>"٠١٢٣٤٥٦٧٨٩"[d]);
const PRAISE=["أَحْسَنْتَ!","رَائِعٌ!"],PRAISE_CLIP=["pr_ahsan","pr_raie"];
const TRY=["حَاوِلْ مَرَّةً أُخْرَى","قَرِيبٌ! حَاوِلْ مَرَّةً أُخْرَى"],TRY_CLIP=["rt_1","rt_2"];
const PER_ROUND=8;
const MAPS={};
const SECTIONS=[{"id": "home", "name": "الْبَيْت", "color": "#0e7490", "items": [{"s": "التكييف شغال قوي وإنت بردان", "o": [{"t": "أوطّي التكييف شوية", "k": "good", "r": "بتدفى من غير ما تقفله وترجع تتعب تاني."}, {"t": "أقفله خلاص", "k": "bad", "r": "الأوضة هتسخن بسرعة."}, {"t": "أفتح الشباك وأنا بردان", "k": "bad", "r": "الهوا برة مش هيدفّيك والتكييف لسه شغال."}], "lvl": 1}, {"s": "الجو حر وإنت بتعرق", "o": [{"t": "أشغّل المروحة أو التكييف", "k": "good", "r": "الهوا بيسحب العرق وبيخليك أهدى."}, {"t": "أقعد ساكت وأستحمل", "k": "bad", "r": "الحرارة بتتعبك وممكن تدوّخ."}, {"t": "أقفل الشباك وأقعد جوّه", "k": "bad", "r": "الأوضة المقفولة بتسخن أكتر."}], "lvl": 1}, {"s": "النور قوي ومضايق عينك", "o": [{"t": "أقلّل الإضاءة أو أطفي اللمبة القريبة", "k": "good", "r": "عينك بترتاح لما النور يبقى أقل."}, {"t": "أغطّي عيني بإيدي وأكمّل", "k": "bad", "r": "إيدك مش هتحمي عينك من النور القوي."}, {"t": "أقرّب من اللمبة", "k": "bad", "r": "القرب بيزود الضيق على عينك."}], "lvl": 1}, {"s": "الأودة ضلمة ومش شايف", "o": [{"t": "أشغّل النور", "k": "good", "r": "النور بيخليك تشوف وما تخبطش في حاجة."}, {"t": "أمشي وأنا بلمس الحيط", "k": "bad", "r": "ممكن تخبط في حاجة أو تقع."}, {"t": "أفتح الباب وأستنى", "k": "bad", "r": "الضلمة لسه جوّه، ومش هتشوف حاجتك."}], "lvl": 1}, {"s": "إنت جعان قبل الغدا بشوية", "o": [{"t": "آكل حاجة خفيفة زي فاكهة أو خبز", "k": "good", "r": "بيسدّ الجوع شوية من غير ما يفسد الغدا."}, {"t": "آكل حلويات كتير", "k": "bad", "r": "الحلويات بتشبعك وتمنعك تاكل الغدا."}, {"t": "أستنى وأنا جعان جدًا", "k": "bad", "r": "الجوع الشديد بيخليك متضايق وما تركزش."}], "lvl": 1}, {"s": "إنت نعسان ولسه بتذاكر", "o": [{"t": "أنام بدري وأراجع الصبح", "k": "good", "r": "النوم بيرجّع تركيزك، والمراجعة الصبح بتثبّت."}, {"t": "أفضل صاحي لحد ٢ بالليل", "k": "bad", "r": "السهر بيخليك مش فاهم حاجة بكرة."}, {"t": "أذاكر وأنا في السرير", "k": "bad", "r": "مخك بيربط السرير بالنوم، ومش هتحفظ."}], "lvl": 2}, {"s": "حد بيخبط عليك الباب في البيت وإنت لوحدك", "o": [{"t": "ما أفتحش وأتصل بأمي أو أبوي", "k": "good", "r": "الكبير بيقرر، وإنت مش مسؤول تفتح لحد غريب."}, {"t": "أفتح وأشوف مين", "k": "bad", "r": "لو حد غريب، إنت في خطر."}, {"t": "أسكت وأقعد جنب الباب", "k": "bad", "r": "الأول إن حد كبير يعرف إن فيه حد على الباب."}], "lvl": 4}]}, {"id": "school", "name": "الْمَدْرَسَة", "color": "#7c3aed", "items": [{"s": "المعلّم بيشرح وإنت مش فاهم", "o": [{"t": "أرفع إيدي وأسأل «مش فاهم، ممكن تشرح تاني؟»", "k": "good", "r": "السؤال بيوصلك الشرح، والسكوت بيسيب الغلط."}, {"t": "أسكت وأستنى", "k": "bad", "r": "الدرس بيكمل، وإنت لسه مش فاهم."}, {"t": "أتكلم مع اللي جنبي", "k": "bad", "r": "بتضيع الشرح، وممكن تتعاقب."}], "lvl": 2}, {"s": "المعلّم قال «اسكتوا» والفصل لسه بيتكلم", "o": [{"t": "أسكت حالًا وأبصّ للمعلّم", "k": "good", "r": "السماع بيوقف الكلام، والمعلّم بيعرف إنك سامع."}, {"t": "أكمّل كلامي بصوت واطي", "k": "bad", "r": "الصوت الواطي لسه مسموع، والمشكلة بتكبر."}, {"t": "أضحك على اللي جنبي", "k": "bad", "r": "الضحك بيخلّي المعلّم يبصّ عليك إنت."}], "lvl": 1}, {"s": "إنت في الطابور وواحد دخل قدامك", "o": [{"t": "أقف مكاني وأقول «أنا كنت قبلك» بهدوء", "k": "good", "r": "الكلام الهادي بيرجّع دورك من غير خناق."}, {"t": "أزقّه وأرجع بالقوة", "k": "bad", "r": "الزق بيجرّ خناق، وحد ممكن يتأذى."}, {"t": "أسكت وأمشي آخر الطابور", "k": "bad", "r": "بتخسر دورك وإنت مش غلطان."}], "lvl": 2}, {"s": "زميلك بياخد قلمك من غير ما يقول", "o": [{"t": "أقول له «ممكن ترجّعه، أنا محتاجه»", "k": "good", "r": "الطلب الواضح بيرجّع حقك من غير خناق."}, {"t": "أخطفه من إيده", "k": "bad", "r": "الخطف بيبدأ خناق."}, {"t": "أسكت وأستنى", "k": "bad", "r": "ممكن ما يرجّعهوش، وإنت محتاج القلم."}], "lvl": 2}, {"s": "زميلك بيضحك عليك", "o": [{"t": "أقول له «بس، مش عاجبني» وأبعد", "k": "good", "r": "الكلام الواضح والبعد بيوقف الضحك."}, {"t": "أضحك معاه وأنا متضايق", "k": "bad", "r": "الضحك بيشجّعه يكمّل."}, {"t": "أضربه", "k": "bad", "r": "ده بيأذيه، وإنت اللي هتتعاقب."}], "lvl": 3}, {"s": "الواجب كتير وإنت مش عارف تبدأ منين", "o": [{"t": "أقسّمه لأجزاء صغيرة وأبدأ بأسهل واحد", "k": "good", "r": "الجزء الصغير بتخلصه بسرعة، وبتكمّل."}, {"t": "أبدأ بالصعب وأقعد ساعة", "k": "bad", "r": "بتتعب وبتزهق قبل ما تخلص."}, {"t": "أستنى آخر الليل", "k": "bad", "r": "التعب بيخلي الغلط أكتر."}], "lvl": 2}, {"s": "المعلّم سأل سؤال وإنت تعرف الجواب", "o": [{"t": "أرفع إيدي وأجاوب", "k": "good", "r": "المشاركة بتخلي المعلّم يعرف إنك فاهم."}, {"t": "أقول الجواب من غير ما أرفع إيدي", "k": "bad", "r": "الصوت وسط الفصل بيلخبط الحصة."}, {"t": "أسكت وأنا عارف", "k": "bad", "r": "المعلّم مش هيعرف إنك فاهم."}], "lvl": 1}]}, {"id": "street", "name": "الشَّارِع", "color": "#b45309", "items": [{"s": "عربية جاية وإنت بتعدّي", "o": [{"t": "أرجع على الرصيف وأستنى", "k": "good", "r": "الرجوع على الرصيف بيحفظك، والعربية بتعدّي."}, {"t": "أجري بسرعة وأعدّي", "k": "bad", "r": "الجري بيمنعك تشوف، والعربية أسرع منك."}, {"t": "أقف مكاني في نص الطريق", "k": "bad", "r": "الوقوف في الطريق خطر كبير."}], "lvl": 2}, {"s": "الإشارة حمراء وإنت مستعجل", "o": [{"t": "أستنى لحد ما تبقى خضراء", "k": "good", "r": "الإشارة بتنظّم الطريق، والأحمر معناه استنى."}, {"t": "أعدّي بسرعة لو مفيش عربيات", "k": "bad", "r": "ممكن عربية تيجي بسرعة في نفس اللحظة."}, {"t": "أعدّي مع الناس التانيين", "k": "bad", "r": "لو الناس غلط، الغلط بيفضل غلط."}], "lvl": 2}, {"s": "راجل غريب بيقول لك «تعالى أوريك حاجة في العربية»", "o": [{"t": "أبعد وأروح لمكان فيه ناس وأقول لحد كبير", "k": "good", "r": "البعد والسؤال بيمنعوك من الخطر."}, {"t": "أروح أشوف وأنا قريب", "k": "bad", "r": "القرب من عربية غريبة خطر."}, {"t": "أسكت وأمشي بسرعة", "k": "bad", "r": "المشي بيسيبه يعرف إنك لوحدك."}], "lvl": 3}, {"s": "إنت في السوق ومش شايف أمك", "o": [{"t": "أقف مكاني وأقول للي بيشتغل في المحل إني توهت", "k": "good", "r": "المكان الثابت والموظف بيساعدوك تلاقي أمك."}, {"t": "أجري أدوّر في كل مكان", "k": "bad", "r": "الجري بيبعّدك، وأمك مش هتلاقيك."}, {"t": "أخرج للسوق لوحدي", "k": "bad", "r": "الخروج لوحدك في مكان كبير خطر."}], "lvl": 3}, {"s": "عربية واقفة وسواقها بيقول «اركب أوديك»", "o": [{"t": "أقول «لأ شكرًا» وأبعد لمكان فيه ناس", "k": "good", "r": "مش بتركب مع حد ما تعرفهوش، والمكان اللي فيه ناس أأمن."}, {"t": "أركب لو كان يبصّ طيب", "k": "bad", "r": "الشكل مش دليل، والخطر مش بيتوقّع."}, {"t": "أقف وأتكلم معاه", "k": "bad", "r": "الكلام بيخليه يفضل جنبك."}], "lvl": 3}, {"s": "إنت ماشي في شارع مظلم وحد بيمشي وراك", "o": [{"t": "أمشي في مكان فيه ناس ونور وأتصل بحد من أهلي", "k": "good", "r": "النور والناس بيبعدوا الخطر، والمكالمة بتخلي حد يعرف مكانك."}, {"t": "أجري في شارع فاضي", "k": "bad", "r": "الشارع الفاضي بيسيبك لوحدك."}, {"t": "أقف وأستنى أشوف هو مين", "k": "bad", "r": "الوقوف بيسيبه يقرب منك."}], "lvl": 3}, {"s": "إنت راكب العربية ورا ومش رابط الحزام", "o": [{"t": "أربط الحزام وأنا قاعد", "k": "good", "r": "الحزام بيمنعك تتخبط لو العربية وقفت فجأة."}, {"t": "أربطه لما العربية تمشي", "k": "bad", "r": "الوقفة المفاجئة بتحصل قبل ما تلحق."}, {"t": "أخليه وأنا ماسك في الكرسي", "k": "bad", "r": "إيدك مش بتحميك زي الحزام."}], "lvl": 1}]}, {"id": "body", "name": "الْجِسْمُ وَالصِّحَّة", "color": "#be123c", "items": [{"s": "إنت تعبان وحاسس إن جسمك سخن", "o": [{"t": "أقول لأمي أو أبوي على طول", "k": "good", "r": "الكبير بيشوف لو محتاج دوا أو دكتور."}, {"t": "أستحمل وأنام", "k": "bad", "r": "الحرارة ممكن تزيد وإنت نايم."}, {"t": "آخد دوا لوحدي", "k": "bad", "r": "الدوا من غير وصفة ممكن يأذيك."}], "lvl": 2}, {"s": "إنت عطشان جدًا وإيدك بترتجف", "o": [{"t": "أشرب مية وأقعد شوية", "k": "good", "r": "المية بترجّع الجسم، والقعاد بيريّح."}, {"t": "أكمل لعب وأنا عطشان", "k": "bad", "r": "العطش بيضعف الجسم أكتر."}, {"t": "أشرب مية كتير مرة واحدة", "k": "bad", "r": "الشرب السريع بيوجع البطن."}], "lvl": 1}, {"s": "إنت محتاج الحمام وإنت في المدرسة", "o": [{"t": "أرفع إيدي وأستأذن المعلّم، ولو ما ردّش أقول لحد كبير تاني", "k": "good", "r": "الاستئذان بيسيبك تروح، والكبير التاني بيساعدك لو المعلّم مشغول."}, {"t": "أخرج من غير ما أستأذن", "k": "bad", "r": "الخروج من غير إذن بيتحسب غلط."}, {"t": "أستحمل لحد الفسحة", "k": "bad", "r": "الاستحمال بيوجعك، وممكن يحصل مشكلة."}], "lvl": 2}, {"s": "إيدك وسخة قبل الأكل", "o": [{"t": "أغسلها بالصابون", "k": "good", "r": "الصابون بيشيل الجراثيم قبل ما تاكل."}, {"t": "أمسحها في التيشيرت", "k": "bad", "r": "التيشيرت بيتوسخ، وإيدك لسه وسخة."}, {"t": "آكل على طول", "k": "bad", "r": "الجراثيم بتوصل للاكل."}], "lvl": 1}, {"s": "إنت بردان وبتعرق في نفس الوقت", "o": [{"t": "أقول لأمي إني حاسس بتعب", "k": "good", "r": "العَرَق مع البرودة معناه إن جسمك مش مضبوط."}, {"t": "أغطّي نفسي كويس وأنام", "k": "bad", "r": "ممكن تكون حرارة، ومحتاج حد كبير يعرف."}, {"t": "أفتح التكييف", "k": "bad", "r": "البرودة الزيادة بتتعبك أكتر."}], "lvl": 3}, {"s": "سنّك بيوجعك وإنت في المدرسة", "o": [{"t": "أقول للمعلّم وأتصل بأمي", "k": "good", "r": "الكبير بياخدك للدكتور، والوجع بيهدى."}, {"t": "أستحمل لحد البيت", "k": "bad", "r": "الوجع بيكبر، وممكن السن يبقى أسوأ."}, {"t": "آخد مسكّن من صاحبي", "k": "bad", "r": "دوا حد تاني مش دواك."}], "lvl": 2}, {"s": "إنت في الشمس وإنت بتعرق كتير", "o": [{"t": "أروح مكان فيه ضل وأشرب مية", "k": "good", "r": "الضل والمية بيرجّعوا جسمك."}, {"t": "أكمل لعب في الشمس", "k": "bad", "r": "الحرارة بتدوّخك."}, {"t": "أقعد في الشمس وأستنى", "k": "bad", "r": "الاستنى في الشمس بيسوّح الطاقة."}], "lvl": 1}]}, {"id": "money", "name": "الْفُلُوسُ وَالشِّرَاء", "color": "#a16207", "items": [{"s": "في إيدك ريال وعايز حاجتين", "o": [{"t": "أشوف الأسعار وأختار حاجة واحدة", "k": "good", "r": "بتاخد في حدود فلوسك."}, {"t": "آخد الاتنين", "k": "bad", "r": "الفلوس مش كفاية وهترجّع واحدة وإنت محرج."}, {"t": "آخد الأغلى", "k": "bad", "r": "ممكن ما يبقاش معاك باقي."}], "lvl": 2}, {"s": "البائع رجّع لك زيادة", "o": [{"t": "أرجّع له الزيادة", "k": "good", "r": "الصراحة بتحفظ حق حد تاني."}, {"t": "أسكت وآخدها", "k": "bad", "r": "ده مش من حقك."}, {"t": "أشتري بيها حاجة", "k": "bad", "r": "بتاخد فلوس مش بتاعتك."}], "lvl": 3}, {"s": "صاحبك بيقول «خد الحاجة من غير ما تدفع»", "o": [{"t": "أقول «لأ، لازم ندفع»", "k": "good", "r": "الكلام الهادي بيوقف الغلط."}, {"t": "آخدها وأمشي", "k": "bad", "r": "ده سرقة، وممكن حد يمسكك."}, {"t": "أسكت وأمشي", "k": "bad", "r": "السكوت بيسيبه يكمّل."}], "lvl": 3}, {"s": "أبوك سألك «صرفت الفلوس في إيه؟»", "o": [{"t": "أقول له بالظبط اشتريت إيه", "k": "good", "r": "الصدق بيخليه يثق فيك."}, {"t": "أقول «ما فاكرش»", "k": "bad", "r": "النسيان بيسيب شك."}, {"t": "أقول «ما صرفتش»", "k": "bad", "r": "الكذب بيبان."}], "lvl": 1}, {"s": "حاجة عجبتك في المحل وسعرها مش مكتوب", "o": [{"t": "أسأل «بكم ده؟»", "k": "good", "r": "السؤال بيخليك تعرف قبل ما تدفع."}, {"t": "آخدها وأدفع وأنا مش عارف", "k": "bad", "r": "ممكن السعر يطلع أكتر من اللي معاك."}, {"t": "أحسبها في دماغي", "k": "bad", "r": "التقدير ممكن يطلع غلط."}], "lvl": 2}, {"s": "أمك أعطتك فلوس لأكلك وصاحبك بيطلب منك تشتري له", "o": [{"t": "أقول له «الفلوس دي لأكلي»", "k": "good", "r": "الفلوس مسؤولية، والكلام الواضح بيحل الموقف."}, {"t": "أشتري له وأفضل أنا جعان", "k": "bad", "r": "بتخسر أكلك على حاجة مش أساسية."}, {"t": "أقسّم الفلوس نصين", "k": "bad", "r": "ممكن ما يبقاش معاك حق أكلك."}], "lvl": 2}]}, {"id": "safe", "name": "الْأَمَان", "color": "#b91c1c", "items": [{"s": "سلك الكهربا مكشوف وإنت قريب منه", "o": [{"t": "أبعد وما ألمسش وأقول لحد كبير", "k": "good", "r": "الكهربا خطرة، والكبير بيعرف يعمل إيه."}, {"t": "أشدّ السلك", "k": "bad", "r": "ممكن تتكهرب."}, {"t": "أحاول أصلّحه لوحدي", "k": "bad", "r": "الإصلاح من غير خبرة خطر."}], "lvl": 4}, {"s": "فيشة في الأرض ومية جانبها", "o": [{"t": "أبعد وما ألمسش وأقول لحد كبير", "k": "good", "r": "المية والكهربا مع بعض خطر كبير."}, {"t": "أشيل الفيشة بإيدي", "k": "bad", "r": "ممكن تتكهرب."}, {"t": "أمسح المية وأنا واقف", "k": "bad", "r": "المية ممكن توصل للكهربا."}], "lvl": 4}, {"s": "ريحة غاز في المطبخ", "o": [{"t": "أطلع برّه الأول، وبعدين أتصل ٩٩٩٩ وأقول لحد كبير", "k": "good", "r": "الخروج الأول بيحفظ حياتك، والاتصال بعد ما تطلع."}, {"t": "أشغّل اللمبة أو المروحة", "k": "bad", "r": "أي شرارة ممكن تولّع الغاز."}, {"t": "أدوّر على مصدر الريحة بالولّاعة", "k": "bad", "r": "النار جنب الغاز خطر كبير."}], "lvl": 4}, {"s": "حاجة ولعت في المطبخ", "o": [{"t": "أطلع برّه الأول، وبعدين أتصل ٩٩٩٩ وأقول لحد كبير", "k": "good", "r": "الخروج الأول بيحفظ حياتك، والاتصال بعد ما تطلع."}, {"t": "أجيب مية وأطفي", "k": "bad", "r": "المية مع الزيت أو الكهربا بتكبّر الحريق."}, {"t": "أستخبى في أوضة تانية", "k": "bad", "r": "الاستخباء بيمنعك تطلع."}], "lvl": 4}, {"s": "إيدك على سكينة حادة", "o": [{"t": "أستخدمها على الطربيزة بعيد عن إيدي وأرجّعها مكانها", "k": "good", "r": "الاستخدام الصح بيمنع الجرح."}, {"t": "أجري بيها وأنا ماشي", "k": "bad", "r": "ممكن تقع وتجرح نفسك."}, {"t": "أقطّع وأنا ببصّ بعيد", "k": "bad", "r": "لازم تبصّ على اللي بتقطعه."}], "lvl": 3}, {"s": "فيشة سلكها مقطوع وعايز تستخدمها", "o": [{"t": "ما أستخدمهاش وأقول لحد كبير", "k": "good", "r": "السلك المقطوع خطر، والكبير بيصلّحه أو يغيّره."}, {"t": "ألفّه بشريط وأستخدمه", "k": "bad", "r": "الشريط مش بيحمي، وممكن يولّع."}, {"t": "أشغّله وأنا ماسك السلك", "k": "bad", "r": "ممكن تتكهرب."}], "lvl": 4}]}];
const BANDS=["الْكُل", "سَهْل", "مُتَوَسِّط", "صَعْب", "صَعْبٌ جِدًّا"];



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
  const[missed,setMissed]=R.useState([]);
  const[band,setBand]=R.useState(0);
  const start=lv=>{
    const qs=(lv.items||[]).slice();
    setLevel({id:lv.id,name:lv.name,color:lv.color});setRound(qs);setI(0);setPick(null);setScore(0);setMsg("");setShake(null);setDone(false);setLearn(false);setLst(null);setMissed([]);
  };
  const openTopic=lv=>{setLevel(lv);setLearn(true);setLst(null);setDone(false);};
  const answer=j=>{
    if(pick!==null)return;
    const q=round[i];const o=q.o[j];if(!o)return;
    setPick(j);
    if(o.k==="good"){
      if(missed.indexOf(i)<0)setScore(v=>v+1);
      setMsg("✅ "+o.r);
      try{sndOk()}catch(e){}
    }else{
      setMissed(m=>m.indexOf(i)<0?m.concat([i]):m);
      setMsg("❌ "+o.r);
      setShake(j);
      setTimeout(()=>setShake(null),450);
      try{sndNo()}catch(e){}
    }
  };
  const retry=()=>{setPick(null);setMsg("");};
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
      s.jsx("div",{style:{display:"flex",gap:6,justifyContent:"center",flexWrap:"wrap",margin:"12px 0 4px"},children:BANDS.map((b,bi)=>s.jsx("button",{type:"button",onClick:()=>setBand(bi),style:{fontSize:13,fontWeight:700,padding:"6px 11px",borderRadius:999,border:"2px solid "+(band===bi?"#0f172a":"#cbd5e1"),background:band===bi?"#0f172a":"#fff",color:band===bi?"#fff":"#475569"},children:b},bi))}),
      SECTIONS.map(sec=>{
        const its=sec.items.filter(it=>band===0||it.lvl===band);
        if(!its.length)return null;
        return s.jsxs("div",{children:[
          s.jsx("h3",{style:{margin:"16px 0 8px",fontSize:15,fontWeight:700,color:"#64748b",textAlign:"center",letterSpacing:.2},children:sec.name}),
          s.jsx("div",{className:"k-menu",children:its.map((it,ix)=>s.jsx("button",{type:"button",className:"k-tile",style:{background:sec.color,fontSize:15,lineHeight:1.45,padding:"12px 8px",minHeight:84},onClick:()=>start({id:sec.id+"-"+ix,name:sec.name,color:sec.color,items:its}),children:it.s},ix))})
        ]},sec.id);
      }),
      s.jsxs("div",{className:"k-menu",style:{display:"none"},children:[

        s.jsx("div",{style:{marginTop:18,textAlign:"center",fontSize:11,color:"#94a3b8",letterSpacing:.5,direction:"ltr"},children:"build "+(window.BUILD||"?")}),
      ]})
    ]});
  }
  if(done){
    const perfect=score===round.length;
    return s.jsxs("div",{className:"k-final",children:[
      s.jsx("div",{className:"k-confetti",children:perfect?"🎉🎉🎉":"👏"}),
      s.jsx("h2",{children:perfect?"مُمْتَاز!":"أَحْسَنْتَ!"}),
      s.jsxs("p",{className:"k-sub",children:["قَرَارَاتٌ صَحِيحَةٌ مِنْ أَوَّلِ مَرَّة: ",AR(score)," مِنْ ",AR(round.length)]}),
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
      s.jsx("div",{className:"k-prompt",children:s.jsx("div",{className:"k-ask",style:{fontSize:22,lineHeight:1.6},children:q.s})}),
      s.jsx("div",{className:"k-opts col",children:q.o.map((o,j)=>{
        const chosen=pick===j;
        const isRight=chosen&&o.k==="good";
        const isWrong=chosen&&o.k!=="good";
        return s.jsxs("button",{type:"button",onClick:()=>answer(j),disabled:pick!==null,style:{fontSize:18,lineHeight:1.45,minHeight:84,padding:"12px 10px"},className:`k-opt${isRight?" right":""}${isWrong?" wrong":""}${shake===j?" shake":""}`,children:[
          s.jsx("span",{className:"k-opt-label",children:o.t}),
          chosen&&s.jsx("span",{className:"k-check","aria-hidden":!0,children:isRight?"✔":"✕"})
        ]},j);
      })}),
      s.jsxs("div",{className:"k-nav",children:[
        s.jsx("button",{type:"button",className:"k-btn k-prev","aria-label":"السؤال السابق",onClick:prev,disabled:i===0,children:"➜"}),
        pick!==null
          ?(q.o[pick]&&q.o[pick].k!=="good"
            ?s.jsx("button",{type:"button",className:"k-btn k-btn-main k-next",style:{background:level.color},onClick:retry,children:"🔄 جَرِّبْ تَانِي"})
            :s.jsx("button",{type:"button",className:"k-btn k-btn-main k-next",style:{background:level.color},onClick:next,children:i+1>=round.length?"خَلَّصْنَا 🎉":"التَّالِي ◀"}))
          :s.jsxs(s.Fragment,{children:[s.jsx("span",{className:"k-next-ph"}),s.jsx("button",{type:"button",className:"k-btn k-prev k-skip","aria-label":"تخطي",onClick:next,children:s.jsx("span",{className:"k-flip",children:"➜"})})]})
      ]}),
      s.jsx("div",{className:"k-msg",style:{fontSize:17,lineHeight:1.6,color:pick!==null&&q.o[pick]&&q.o[pick].k==="good"?"#0f766e":"#b45309"},role:"status","aria-live":"polite",children:msg||" "})
    ]})
  ]});
}
export{Problems};
/*ch:Pr0b1ems*/