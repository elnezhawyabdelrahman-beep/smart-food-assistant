const recipes=[
{id:1,name:"شكشوكة البيض",category:"فطور",emoji:"🍳",time:15,level:"سهل",desc:"بيض مع الطماطم والفلفل بتتبيلة شرقية.",ingredients:["بيض","طماطم","فلفل أخضر","بصل","زيت","ملح","فلفل أسود"],steps:["اغسل الطماطم والفلفل والبصل، ثم جففها وقطّعها مكعبات صغيرة حتى تتوزع بالتساوي في المقلاة.","سخّن الزيت في مقلاة واسعة على نار متوسطة، ثم أضف البصل وقلّبه 2 إلى 3 دقائق حتى يطرى دون أن يتحول إلى لون داكن.","أضف الفلفل الأخضر وقلّبه دقيقة، ثم أضف الطماطم واتركها 4 إلى 5 دقائق مع التقليب حتى تلين وتبدأ في إخراج عصارتها.","تبّل الخليط بالملح والفلفل الأسود، وقلّب جيدًا. إذا كانت الطماطم قليلة العصارة أضف ملعقة أو ملعقتين من الماء.","اصنع فراغات صغيرة في خليط الطماطم، واكسر البيض فيها بهدوء مع ترك مسافة بين كل بيضة وأخرى.","غطّ المقلاة واترك البيض على نار هادئة حتى يصل إلى درجة النضج المناسبة لك، ثم قدّم الشكشوكة ساخنة."]},
{id:2,name:"مكرونة بالصلصة",category:"غداء",emoji:"🍝",time:25,level:"سهل",desc:"وجبة منزلية سريعة بصوص الطماطم.",ingredients:["مكرونة","طماطم","ثوم","زيت","ملح","كمون"],steps:["املأ حلة كبيرة بالماء واتركه حتى يغلي، ثم أضف الملح والمكرونة وقلّبها في البداية حتى لا تلتصق.","اسلق المكرونة حسب الوقت المكتوب على العبوة، وجرّب قطعة للتأكد من أنها ناضجة مع احتفاظها بقوام متماسك.","في أثناء السلق، سخّن الزيت في قدر آخر وأضف الثوم المفروم وقلّبه سريعًا حتى تظهر رائحته دون أن يحترق.","أضف الطماطم المفرومة أو المبشورة، ثم الكمون والملح. اترك الصلصة على نار متوسطة 8 إلى 10 دقائق حتى يتركز قوامها.","احتفظ بنصف كوب من ماء سلق المكرونة، ثم صفِّ المكرونة وأضفها إلى الصلصة.","قلّب المكرونة على نار هادئة دقيقة أو دقيقتين. أضف قليلًا من ماء السلق إذا احتجت صلصة أكثر نعومة، ثم قدّمها."]},
{id:3,name:"سلطة خضراء",category:"سلطات",emoji:"🥗",time:10,level:"سهل",desc:"سلطة منعشة بالخضروات الطازجة.",ingredients:["خيار","طماطم","خس","ليمون","ملح"],steps:["افصل أوراق الخس وتخلّص من الأوراق التالفة، ثم اغسل الخس والخيار والطماطم جيدًا تحت ماء جارٍ.","جفف الخضروات بمنشفة نظيفة أو مصفاة حتى لا تصبح السلطة مائية.","قطّع الخيار إلى شرائح أو مكعبات، والطماطم إلى قطع متوسطة، ومزّق أوراق الخس إلى قطع مناسبة للأكل.","ضع الخضروات في وعاء واسع وقلّبها برفق حتى تتوزع الألوان والمكونات.","اعصر الليمون في وعاء صغير وأضف الملح، ثم قلّب التتبيلة حتى يذوب الملح.","أضف التتبيلة إلى السلطة قبل التقديم مباشرة، وقلّب مرة أخيرة ثم قدّمها باردة."]},
{id:4,name:"بطاطس بالفرن",category:"غداء",emoji:"🥔",time:40,level:"سهل",desc:"بطاطس متبلة ومحمرة في الفرن.",ingredients:["بطاطس","زيت زيتون","بابريكا","ثوم","ملح"],steps:["سخّن الفرن مسبقًا إلى 200 درجة مئوية، وجهّز صينية واسعة ويمكنك تغطيتها بورق خبز.","اغسل البطاطس جيدًا، وقشّرها إذا رغبت، ثم قطّعها مكعبات أو أصابع متقاربة الحجم لضمان نضجها بالتساوي.","جفف قطع البطاطس بمنشفة نظيفة؛ فالتخلص من الرطوبة الزائدة يساعد على تحميرها.","في وعاء كبير، اخلط البطاطس مع زيت الزيتون والبابريكا والثوم والملح حتى تتغطى القطع بالتتبيلة.","وزّع البطاطس في الصينية بطبقة واحدة مع ترك مسافة صغيرة بين القطع، ولا تكدّسها فوق بعضها.","اخبزها نحو 25 إلى 30 دقيقة، وقلّبها في منتصف الوقت، ثم أخرجها عندما تصبح ذهبية وطرية من الداخل."]},
{id:5,name:"بان كيك",category:"حلويات",emoji:"🥞",time:20,level:"متوسط",desc:"فطائر هشة مناسبة للفطور أو التحلية.",ingredients:["دقيق","بيض","لبن","سكر","بيكنج بودر"],steps:["انخل الدقيق في وعاء، ثم أضف السكر والبيكنج بودر وقلّب المكونات الجافة حتى تتوزع.","في وعاء آخر، اخفق البيض مع اللبن حتى يمتزجا، ثم اسكب الخليط السائل فوق المكونات الجافة.","قلّب بمضرب يدوي حتى يختفي معظم الدقيق الجاف. لا تفرط في الخلط؛ وجود تكتلات صغيرة أمر طبيعي.","اترك الخليط يرتاح نحو 5 دقائق، وسخّن مقلاة غير لاصقة على نار متوسطة منخفضة.","ادهن المقلاة بطبقة خفيفة جدًا من الزيت أو الزبدة، ثم اسكب مقدار ربع كوب تقريبًا لكل فطيرة.","عندما تظهر فقاعات على السطح وتتماسك الأطراف، اقلب الفطيرة واترك الوجه الآخر حتى يكتسب لونًا ذهبيًا، ثم كرر مع باقي الخليط."]},
{id:6,name:"شوربة عدس",category:"شوربات",emoji:"🍲",time:35,level:"سهل",desc:"شوربة دافئة ومشبعة بمكونات بسيطة.",ingredients:["عدس","جزر","بصل","ثوم","كمون","ماء","ملح"],steps:["اغسل العدس الأصفر جيدًا في مصفاة حتى يصبح ماء الغسل أوضح، وتخلّص من أي شوائب.","قشّر الجزر والبصل والثوم، وقطّعها قطعًا متوسطة؛ لا يشترط أن تكون متساوية تمامًا لأنها ستُخلط لاحقًا.","ضع العدس والخضروات في حلة، وأضف الماء حتى يغطي المكونات جيدًا مع ترك مساحة أعلى الحلة.","اترك الخليط حتى يغلي، ثم خفّف النار وغطِّ الحلة جزئيًا واتركه نحو 20 دقيقة أو حتى يطرى العدس والجزر تمامًا.","اترك الشوربة تهدأ قليلًا، ثم اخلطها بالخلاط اليدوي حتى يصبح قوامها ناعمًا. أضف ماءً ساخنًا تدريجيًا إذا كانت كثيفة.","أعد الشوربة إلى نار هادئة، وأضف الكمون والملح واضبط الطعم. قلّب دقيقة أو دقيقتين ثم قدّمها ساخنة."]}
,{id:7,name:"الكشري المصري",category:"غداء",emoji:"🍛",time:65,servings:4,level:"متوسط",desc:"كشري مصري بالأرز والمكرونة والشعرية والحمص والعدس مع الصلصة والدقة والبصل المقرمش.",ingredients:["أرز","مكرونة","شعرية","حمص مسلوق","عدس بني","بصل","طماطم","ثوم","خل","زيت","كمون","كزبرة جافة","ملح","شطة"],steps:["اغسل العدس البني واسلقه في ماء حتى يطرى مع احتفاظه بشكله، ثم صفّه واحتفظ بقليل من ماء السلق.","اغسل الأرز جيدًا. حمّر نصف كمية الشعرية في قليل من الزيت حتى تصبح ذهبية، ثم أضف الأرز وقلّب دقيقة. أضف الماء الساخن والملح واطهه على نار هادئة حتى ينضج.","اسلق المكرونة في ماء مغلي مملح حسب تعليمات العبوة، ثم صفّها وقلّبها بقطرات زيت حتى لا تلتصق.","قطّع البصل شرائح رفيعة وحمّره في زيت متوسط السخونة على دفعات حتى يصبح ذهبيًا ومقرمشًا، ثم ارفعه على ورق مطبخ.","لتحضير الصلصة: افرم الطماطم. سخّن ملعقة زيت وأضف الثوم المفروم، ثم الطماطم والملح والكمون والشطة. اتركها 12 إلى 15 دقيقة حتى تتسبك.","لتحضير الدقة: اخلط الثوم المهروس مع الخل والكمون والكزبرة الجافة ورشة ملح ونصف كوب ماء. سخّنها دقيقة حتى تفوح رائحتها.","سخّن الحمص المسلوق. إذا كان الحمص جافًا، يجب نقعه وسلقه حتى يطرى تمامًا قبل الاستخدام.","للتقديم، ضع طبقة أرز بالشعرية، ثم العدس، ثم المكرونة والحمص. أضف الصلصة والدقة حسب الرغبة، وزيّن بالبصل المقرمش."]}
];

/* Curated category and discovery metadata. Categories are stable keys so language changes never break filtering. */
const categoryCatalog=[
 {key:"main",ar:"أكلات رئيسية",en:"Main dishes",icon:"🍽️",descAr:"أطباق مشبعة للغداء والعشاء",descEn:"Hearty lunch and dinner dishes"},
 {key:"seafood",ar:"مأكولات بحرية",en:"Seafood",icon:"🐟",descAr:"أسماك وروبيان ووصفات البحر",descEn:"Fish, shrimp and seafood recipes"},
 {key:"chicken-meat",ar:"دجاج ولحوم",en:"Chicken & meat",icon:"🍗",descAr:"وصفات الدجاج واللحوم",descEn:"Chicken and meat recipes"},
 {key:"grills",ar:"مشويات",en:"Grills",icon:"🔥",descAr:"أفكار المشويات والتتبيلات",descEn:"Grilled dishes and marinades"},
 {key:"soups",ar:"شوربات",en:"Soups",icon:"🍲",descAr:"شوربات دافئة وخفيفة",descEn:"Warm and light soups"},
 {key:"salads",ar:"سلطات ومقبلات",en:"Salads & appetizers",icon:"🥗",descAr:"سلطات ومقبلات لكل الوجبات",descEn:"Salads and starters for every meal"},
 {key:"sandwiches",ar:"سندوتشات",en:"Sandwiches",icon:"🥪",descAr:"سندوتشات سهلة وسريعة",descEn:"Easy and quick sandwiches"},
 {key:"breakfast",ar:"فطور",en:"Breakfast",icon:"🍳",descAr:"أفكار لبداية يوم لذيذة",descEn:"Tasty ideas to start the day"},
 {key:"rice-pasta",ar:"أرز ومكرونة",en:"Rice & pasta",icon:"🍚",descAr:"أطباق الأرز والمكرونة",descEn:"Rice and pasta dishes"},
 {key:"baked",ar:"معجنات ومخبوزات",en:"Pastries & baked goods",icon:"🥐",descAr:"مخبوزات وفطائر منزلية",descEn:"Homemade pastries and bakes"},
 {key:"desserts",ar:"حلويات",en:"Desserts",icon:"🍰",descAr:"حلويات ومذاقات حلوة",descEn:"Sweet treats and desserts"},
 {key:"drinks",ar:"مشروبات",en:"Drinks",icon:"🥤",descAr:"مشروبات باردة وساخنة",descEn:"Hot and cold drinks"},
 {key:"fast-food",ar:"وجبات سريعة",en:"Quick meals",icon:"🍔",descAr:"وجبات عملية في وقت قصير",descEn:"Practical meals in less time"},
 {key:"healthy",ar:"أكلات صحية",en:"Healthy food",icon:"🥦",descAr:"اختيارات خفيفة ومتوازنة",descEn:"Lighter and balanced choices"},
 {key:"budget",ar:"وجبات اقتصادية",en:"Budget meals",icon:"💰",descAr:"وصفات بمكونات بسيطة وتكلفة مناسبة",descEn:"Simple recipes with budget-friendly ingredients"},
 {key:"variety",ar:"أكلات متنوعة",en:"More dishes",icon:"🍱",descAr:"أفكار ووصفات من مطابخ مختلفة",descEn:"Ideas from different cuisines"}
];
const recipeDiscovery={
 1:{categories:["breakfast","main","budget","fast-food"],meals:["breakfast"],cost:"budget",types:["vegetarian","quick"],ingredientTypes:["eggs","vegetables"]},
 2:{categories:["main","rice-pasta","fast-food","budget"],meals:["lunch","dinner"],cost:"budget",types:["quick"],ingredientTypes:["vegetables","pasta"]},
 3:{categories:["salads","healthy","budget"],meals:["lunch","dinner","snack"],cost:"budget",types:["healthy","vegetarian","quick"],ingredientTypes:["vegetables"]},
 4:{categories:["main","healthy","budget"],meals:["lunch","dinner","snack"],cost:"budget",types:["healthy","vegetarian"],ingredientTypes:["vegetables"]},
 5:{categories:["desserts","breakfast","baked"],meals:["breakfast","snack"],cost:"medium",types:["sweet"],ingredientTypes:["dairy","eggs","flour"]},
 6:{categories:["soups","healthy","budget"],meals:["lunch","dinner"],cost:"budget",types:["healthy","vegetarian"],ingredientTypes:["vegetables","legumes"]},
 7:{categories:["main","rice-pasta","budget"],meals:["lunch","dinner"],cost:"budget",types:["vegetarian"],ingredientTypes:["rice","pasta","legumes"]}
};

const ingredientQuantities={
1:[[4,"حبة"],[2,"حبة"],[1,"حبة"],[0.5,"حبة"],[1,"ملعقة كبيرة"],[0.5,"ملعقة صغيرة"],[0.25,"ملعقة صغيرة"]],
2:[[200,"جرام"],[3,"حبة"],[2,"فص"],[1,"ملعقة كبيرة"],[1,"ملعقة صغيرة"],[0.25,"ملعقة صغيرة"]],
3:[[1,"حبة"],[2,"حبة"],[4,"ورقة"],[1,"حبة"],[0.25,"ملعقة صغيرة"]],
4:[[500,"جرام"],[2,"ملعقة كبيرة"],[1,"ملعقة صغيرة"],[2,"فص"],[0.75,"ملعقة صغيرة"]],
5:[[150,"جرام"],[1,"حبة"],[180,"ملليلتر"],[2,"ملعقة كبيرة"],[1.5,"ملعقة صغيرة"]],
6:[[200,"جرام"],[1,"حبة"],[1,"حبة"],[2,"فص"],[1,"ملعقة صغيرة"],[1,"لتر"],[1,"ملعقة صغيرة"]],
7:[[1,"كوب"],[200,"جرام"],[0.5,"كوب"],[1,"كوب"],[1,"كوب"],[2,"حبة كبيرة"],[4,"حبة"],[5,"فص"],[3,"ملعقة كبيرة"],[5,"ملعقة كبيرة"],[2,"ملعقة صغيرة"],[1,"ملعقة صغيرة"],[2,"ملعقة صغيرة"],[0.5,"ملعقة صغيرة"]]
};
const recipeLinks={
1:[["BBC Good Food","https://www.bbcgoodfood.com/search?q=shakshuka"],["Allrecipes","https://www.allrecipes.com/search?q=shakshuka"]],
2:[["BBC Good Food","https://www.bbcgoodfood.com/search?q=tomato+pasta"],["Allrecipes","https://www.allrecipes.com/search?q=tomato+pasta"]],
3:[["BBC Good Food","https://www.bbcgoodfood.com/search?q=green+salad"],["Allrecipes","https://www.allrecipes.com/search?q=green+salad"]],
4:[["BBC Good Food","https://www.bbcgoodfood.com/search?q=roast+potatoes"],["Allrecipes","https://www.allrecipes.com/search?q=oven+roasted+potatoes"]],
5:[["BBC Good Food","https://www.bbcgoodfood.com/search?q=pancakes"],["Allrecipes","https://www.allrecipes.com/search?q=pancakes"]],
6:[["BBC Good Food","https://www.bbcgoodfood.com/search?q=lentil+soup"],["Allrecipes","https://www.allrecipes.com/search?q=lentil+soup"]],
7:[["BBC Good Food","https://www.bbcgoodfood.com/search?q=egyptian+koshari"],["Allrecipes","https://www.allrecipes.com/search?q=koshari"],["Food Network","https://www.foodnetwork.com/search/koshari-"]]
};
const recipeTips={1:["استخدم مقلاة واسعة حتى تتوزع البيضات.","لصلصة أكثر كثافة اترك الطماطم تتسبك قبل إضافة البيض."],2:["لا تغسل المكرونة بعد السلق؛ النشا يساعد الصلصة على الالتصاق.","احتفظ بقليل من ماء السلق لتعديل قوام الصلصة."],3:["أضف التتبيلة قبل التقديم مباشرة حتى لا تذبل الخضروات."],4:["جفف البطاطس جيدًا قبل تتبيلها.","اترك مسافات بين القطع حتى تتحمر بدلًا من أن تتبخر."],5:["لا تفرط في خلط عجينة البان كيك.","اقلب الفطيرة عندما تظهر فقاعات على سطحها."],6:["اخلط الشوربة بعد نضج العدس تمامًا.","أضف الماء الساخن تدريجيًا إذا كان القوام كثيفًا."],7:["حضّر العدس والحمص والصلصة مسبقًا لتقليل وقت التقديم.","قدّم الدقة بجانب الطبق ليضبط كل شخص النكهة."]};
const recipeGuides={
1:{prep:"5 دقائق",cook:"10 دقائق",equipment:"مقلاة واسعة بغطاء، سكين، لوح تقطيع",serving:"قدّم الشكشوكة ساخنة مع خبز بلدي وسلطة خفيفة.",storage:"الأفضل تناولها فور التحضير. يمكن حفظ الباقي مبردًا في وعاء مغلق لفترة قصيرة وإعادة تسخينه جيدًا.",before:"جهّز الخضروات وقطّعها بحجم متقارب. استخدم نارًا متوسطة حتى لا تحترق الطماطم.",finish:"أضف البيض في النهاية، واضبط مدة التسوية حسب درجة النضج التي تفضلها."},
2:{prep:"8 دقائق",cook:"17 دقيقة",equipment:"حلة للسلق، مصفاة، طاسة أو قدر للصلصة",serving:"زيّن ببقدونس مفروم أو جبن مبشور، وقدّم معها سلطة.",storage:"احفظ المكرونة والصلصة في وعاء محكم داخل الثلاجة، وسخّنها مع ملعقة ماء لتعود طرية.",before:"استخدم ماءً وفيرًا لسلق المكرونة، وقلّبها أول دقيقة حتى لا تلتصق.",finish:"اترك الصلصة تتسبك بهدوء، وأضف قليلًا من ماء سلق المكرونة إذا احتجت قوامًا أكثر نعومة."},
3:{prep:"8 دقائق",cook:"بدون طهي",equipment:"لوح تقطيع، سكين، وعاء تقديم",serving:"قدّمها بجانب الأرز أو المشويات أو كوجبة خفيفة.",storage:"احتفظ بالخضروات مقطعة دون تتبيلة، وأضف الليمون والملح قبل التقديم مباشرة.",before:"اغسل الخضروات تحت ماء جارٍ وجفف أوراق الخس جيدًا قبل التقطيع.",finish:"قطّع الخضروات بأحجام متقاربة ووازن الليمون والملح تدريجيًا."},
4:{prep:"10 دقائق",cook:"30 دقيقة",equipment:"صينية فرن، وعاء خلط، ورق خبز اختياري",serving:"قدّمها ساخنة مع صوص زبادي أو بجانب الدجاج والخضروات.",storage:"برّد البطاطس المتبقية واحفظها في وعاء مغلق، ثم أعد تسخينها في الفرن لاستعادة القرمشة.",before:"قطّع البطاطس إلى أحجام متساوية وجففها جيدًا بعد الغسل.",finish:"لا تكدّس القطع في الصينية؛ اترك مسافة بينها وقلّبها في منتصف وقت الخَبز."},
5:{prep:"7 دقائق",cook:"13 دقيقة",equipment:"وعاء خلط، مضرب يدوي، مقلاة غير لاصقة، ملعقة",serving:"قدّمها مع العسل أو الفاكهة أو الزبادي أو القليل من المكسرات.",storage:"يمكن حفظ الفطائر بعد أن تبرد في الثلاجة داخل علبة مغلقة، وتسخينها قبل التقديم.",before:"اترك الخليط يرتاح 5 دقائق بعد الخلط، ولا تقلّبه أكثر من اللازم.",finish:"اجعل حرارة المقلاة متوسطة، واقلب البان كيك عندما تظهر فقاعات ويبدأ الطرف في التماسك."},
6:{prep:"10 دقائق",cook:"25 دقيقة",equipment:"حلة متوسطة، خلاط يدوي أو كهربائي، مغرفة",serving:"قدّمها ساخنة مع عصرة ليمون وخبز محمص.",storage:"احفظ الشوربة بعد أن تبرد في وعاء محكم داخل الثلاجة، وأضف قليلًا من الماء عند إعادة التسخين إذا كثفت.",before:"اغسل العدس ونظّف الخضروات وقطّعها قطعًا متقاربة لتستوي بالتساوي.",finish:"اخلط الشوربة بعد التأكد من نضج العدس والخضروات، ثم اضبط الملح والكمون."},
7:{prep:"25 دقيقة",cook:"40 دقيقة",equipment:"حلتان، قدر للمكرونة، مقلاة للبصل، مصفاة، خلاط أو مبشرة للصلصة",serving:"قدّم مكونات الكشري في طبقات، واترك الصلصة والدقة والشطة بجانب الطبق ليختار كل شخص الكمية المناسبة.",storage:"الأفضل حفظ الأرز والعدس والمكرونة والصلصة كلٌّ في وعاء منفصل داخل الثلاجة، وإعادة تسخين كل جزء جيدًا قبل التجميع.",before:"اسلق الحمص والعدس مسبقًا، وجهّز الصلصة والدقة قبل بدء تجميع الطبق لتسهيل العمل.",finish:"رتّب الطبقات وقت التقديم فقط، وأضف البصل المقرمش في النهاية حتى يحتفظ بقوامه."}
};
function fmtQty(n){if(Math.abs(n-Math.round(n))<0.001)return String(Math.round(n));const f=[[0.25,"¼"],[0.33,"⅓"],[0.5,"½"],[0.67,"⅔"],[0.75,"¾"]],w=Math.floor(n),d=n-w,near=f.find(x=>Math.abs(x[0]-d)<0.035);return (w?w+" ":"")+(near?near[1]:String(Number(n.toFixed(2))))}

const $=id=>document.getElementById(id);
const safeRead=(key,fallback)=>{try{const value=JSON.parse(localStorage.getItem(key));return value??fallback}catch{return fallback}};
const save=(key,value)=>localStorage.setItem(key,JSON.stringify(value));
const esc=value=>String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let favorites=safeRead("sfa-favorites",[]), plans=safeRead("sfa-meal-plan",[]), settings=Object.assign({dark:false,reduceMotion:false,fontSize:"normal",sound:true,voiceLanguage:"ar-EG"},safeRead("sfa-settings",{})), currentServings=2, recording=null, activeCategory="الكل", searchTerm="", previousView="recipes", currentRecipe=null, cookStep=0;
let categories=["الكل",...categoryCatalog.map(c=>c.ar)];
function toast(message){const el=$("toast");el.textContent=message;el.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove("show"),2400)}
const recipeImages={"1":"https://images.unsplash.com/photo-1525351484163-7529414344d8?w=900&q=85","2":"https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=900&q=85","3":"https://images.unsplash.com/photo-1547592180-85f173990554?w=900&q=85","4":"https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=900&q=85","5":"https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=900&q=85","6":"https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=900&q=85","7":"https://images.unsplash.com/photo-1512058564366-18510be2db19?w=900&q=85"};
function recipeCard(r){
 const saved=favorites.includes(r.id),photo=recipeImages[r.id];
 return '<article class="recipe-card" data-open="'+r.id+'" tabindex="0" role="button" aria-label="افتح وصفة '+esc(r.name)+'"><div class="recipe-art">'+(photo?'<img src="'+photo+'" alt="'+esc(r.name)+'" loading="lazy">':'<span>'+r.emoji+'</span>')+'<span class="tag">'+esc(r.category)+'</span><button class="favorite-btn '+(saved?"on":"")+'" data-fav="'+r.id+'" aria-label="'+(saved?"إزالة من":"إضافة إلى")+' المفضلة">'+(saved?"♥":"♡")+'</button><span class="photo-shade"></span></div><div class="recipe-info"><h3>'+esc(r.name)+'</h3><p>'+esc(r.desc)+'</p><div class="recipe-meta"><span>◷ '+r.time+' دقيقة</span><span>'+esc(r.level)+'</span></div><span class="card-discover">اكتشف الوصفة <b>←</b></span></div></article>'
}
function categoryCard(c,home=false){
 const count=recipes.filter(r=>(recipeDiscovery[r.id]?.categories||[]).includes(c.key)).length;
 const active=activeCategory===c.key;
 const title=settings.appLanguage==="en"?c.en:c.ar,desc=settings.appLanguage==="en"?c.descEn:c.descAr;
 return '<button type="button" class="category-card '+(active?"active":"")+(home?" home-category-card":"")+'" data-category="'+esc(c.key)+'" aria-label="'+esc(title)+'"><span class="category-card-icon">'+c.icon+'</span><span class="category-card-copy"><b>'+esc(title)+'</b><small>'+esc(desc)+'</small></span><span class="category-card-count">'+count+' '+v7Text("recipes","وصفة")+'</span></button>';
}
function renderCategories(){
 const allLabel=v7Text("All recipes","كل الوصفات"),allCount=recipes.length;
 $("categories").innerHTML='<button type="button" class="category-card all-category-card '+(activeCategory==="الكل"||activeCategory==="All"?"active":"")+'" data-category="الكل"><span class="category-card-icon">📚</span><span class="category-card-copy"><b>'+allLabel+'</b><small>'+v7Text("Browse the complete recipe library","تصفح مكتبة الوصفات بالكامل")+'</small></span><span class="category-card-count">'+allCount+' '+v7Text("recipes","وصفة")+'</span></button>'+categoryCatalog.map(c=>categoryCard(c)).join("");
}
function renderHomeCategories(){
 const target=$("home-categories");if(target)target.innerHTML=categoryCatalog.slice(0,8).map(c=>categoryCard(c,true)).join("");
}
function applyRecipeFilters(){
 const meal=$("filter-meal")?.value||"all",time=$("filter-time")?.value||"all",difficulty=$("filter-difficulty")?.value||"all",type=$("filter-type")?.value||"all",cost=$("filter-cost")?.value||"all";
 return recipes.filter(r=>{
  const meta=recipeDiscovery[r.id]||{categories:[],meals:[],types:[],cost:""};
  const categoryMatch=activeCategory==="الكل"||activeCategory==="All"||meta.categories.includes(activeCategory);
  const queryMatch=(r.name+" "+r.desc+" "+r.ingredients.join(" ")).toLocaleLowerCase("ar").includes(searchTerm);
  const mealMatch=meal==="all"||meta.meals.includes(meal);
  const timeMatch=time==="all"||(time==="15"&&r.time<=15)||(time==="30"&&r.time>15&&r.time<=30)||(time==="60"&&r.time>30&&r.time<=60)||(time==="over60"&&r.time>60);
  const level=r.level.toLowerCase(),difficultyMatch=difficulty==="all"||(difficulty==="easy"&&/سهل|easy/.test(level))||(difficulty==="medium"&&/متوسط|medium/.test(level))||(difficulty==="hard"&&/صعب|hard/.test(level));
  const typeMatch=type==="all"||meta.types.includes(type);
  const costMatch=cost==="all"||meta.cost===cost;
  return categoryMatch&&queryMatch&&mealMatch&&timeMatch&&difficultyMatch&&typeMatch&&costMatch;
 });
}
function renderRecipes(){
 renderCategories();
 const list=applyRecipeFilters();
 $("recipe-grid").innerHTML=list.length?list.map(recipeCard).join(""):'<div class="empty-state">'+v7Text("No recipes match these filters. Try changing your search or filters.","لا توجد وصفات مطابقة للاختيارات دي. جرّب تغيير البحث أو الفلاتر.")+'</div>';
 $("recipe-count").textContent=list.length+" "+v7Text("recipes","وصفة");
}
function renderFavorites(){const fav=recipes.filter(r=>favorites.includes(r.id));$("favorites-grid").innerHTML=fav.length?fav.map(recipeCard).join(""):'<div class="empty-state">لم تضف وصفات للمفضلة بعد.<br>اضغط على ♡ في أي وصفة لإضافتها هنا.</div>';$("fav-count").textContent=favorites.length;$("dialog-fav-count").textContent=favorites.length;$("home-fav-count").textContent=favorites.length}
function renderHome(){renderHomeCategories();$("home-featured").innerHTML=recipes.slice(0,3).map(recipeCard).join("");$("home-recipe-count").textContent=recipes.length;$("home-plan-count").textContent=plans.length}
function renderPlanner(){$("plan-recipe").innerHTML=recipes.map(r=>'<option value="'+r.id+'">'+esc(r.name)+'</option>').join("");$("meal-plan").innerHTML=plans.length?plans.map((p,i)=>{const r=recipes.find(x=>x.id===p.recipeId);return r?'<div class="plan-item"><span class="plan-emoji">'+r.emoji+'</span><div><b>'+esc(r.name)+'</b><small>'+esc(p.day)+' · '+esc(p.meal)+'</small></div><button class="delete-plan" data-delete-plan="'+i+'">حذف</button></div>':""}).join(""):'<div class="empty-state">لم تضف وجبات إلى خطتك بعد.</div>';$("home-plan-count").textContent=plans.length}
function showView(name){document.querySelectorAll(".view").forEach(v=>v.classList.remove("active"));const target=$("view-"+name);if(target)target.classList.add("active");document.querySelectorAll("[data-view]").forEach(a=>a.classList.toggle("current",a.dataset.view===name));window.scrollTo({top:0,behavior:"smooth"})}
function openRecipe(id){const r=recipes.find(x=>x.id===id);if(!r)return;if($("favorites-dialog").open)$("favorites-dialog").close();currentRecipe=r;currentServings=(r.id===7?4:2);previousView=document.querySelector(".view.active")?.id.replace("view-","")||"recipes";cookStep=0;location.hash="recipe/"+id;renderRecipePage(r);showView("recipe")}
function renderRecipePage(r){
 const base=r.servings||2;currentServings=currentServings||base;
 const saved=favorites.includes(r.id),amounts=ingredientQuantities[r.id]||[],guide=recipeGuides[r.id]||recipeGuides[1];
 $("recipe-page").innerHTML='<article class="recipe-detail-page"><section class="recipe-detail-hero"><div class="detail-visual">'+(recipeImages[r.id]?'<img src="'+recipeImages[r.id]+'" alt="'+esc(r.name)+'">' : r.emoji)+'<span class="detail-image-label">وصفة مختارة من مطبخك</span></div><div class="detail-title"><span class="eyebrow">'+esc(r.category)+' · وصفة منزلية</span><h1>'+esc(r.name)+'</h1><p>'+esc(r.desc)+'</p><div class="detail-badges"><span>◷ '+r.time+' دقيقة</span><span>المستوى: '+esc(r.level)+'</span><span>تكفي '+base+' أشخاص أساسًا</span></div><div class="detail-actions"><button class="primary-btn" id="start-cooking">ابدأ وضع الطهي</button><button class="outline-btn" id="detail-favorite">'+(saved?"♥ في المفضلة":"♡ أضف للمفضلة")+'</button><button class="outline-btn" id="read-recipe">🔊 اقرأ الخطوات</button></div></div></section><section class="servings-panel"><div><b>عدد الأشخاص / الحصص</b><small>المقادير تتغير تلقائيًا حسب العدد</small></div><div class="serving-controls"><button data-serving="-1">−</button><strong id="servings-value">'+currentServings+'</strong><button data-serving="1">+</button><button class="serving-reset" id="serving-reset">إعادة الأصلية</button></div></section><section class="recipe-overview-grid"><div><span>⏱️</span><small>التحضير</small><b>'+guide.prep+'</b></div><div><span>🍳</span><small>الطهي</small><b>'+guide.cook+'</b></div><div><span>🧰</span><small>الأدوات</small><b>'+guide.equipment+'</b></div></section><section class="recipe-content-grid"><div class="content-panel"><h2>المكونات والمقادير</h2><ul class="ingredient-list" id="ingredient-list">'+r.ingredients.map((x,i)=>{const q=amounts[i];return '<li><input type="checkbox" id="ing-'+i+'"><label for="ing-'+i+'">'+(q?'<b>'+fmtQty(q[0]*currentServings/base)+' '+esc(q[1])+'</b> ':'')+esc(x)+'</label></li>'}).join("")+'</ul></div><div class="content-panel"><h2>طريقة التحضير بالتفصيل</h2><ol class="steps-list">'+r.steps.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ol></div></section><section class="recipe-guide-grid"><article class="content-panel"><h2>قبل ما تبدأ</h2><p>'+guide.before+'</p><h2>اللمسة الأخيرة</h2><p>'+guide.finish+'</p></article><article class="content-panel"><h2>التقديم والحفظ</h2><p><b>اقتراح تقديم:</b> '+guide.serving+'</p><p><b>الحفظ:</b> '+guide.storage+'</p></article></section><section class="content-panel recipe-extra"><h2>نصائح لنجاح الوصفة</h2><ul>'+(recipeTips[r.id]||[]).map(x=>'<li>'+esc(x)+'</li>').join("")+'</ul><h2>معلومات مهمة</h2><p>وقت التحضير والطهي تقديري وقد يختلف حسب الأدوات وحجم المكونات ودرجة الحرارة. تأكد من نضج الطعام جيدًا قبل التقديم.</p><h2>مصادر خارجية للوصفة</h2><p class="muted">الروابط التالية تفتح نتائج بحث عن نفس الوصفة داخل مواقع وصفات معروفة، وقد تختلف وصفاتهم عن المقادير الموجودة هنا.</p><div class="source-links">'+(recipeLinks[r.id]||[]).map(x=>'<a href="'+esc(x[1])+'" target="_blank" rel="noopener noreferrer">'+esc(x[0])+' ↗</a>').join("")+'</div></section><section class="cook-mode" id="cook-mode" hidden><h2>👨‍🍳 وضع الطهي</h2><p id="cook-step-text"></p><div class="cook-controls"><button id="cook-prev">الخطوة السابقة</button><button id="cook-next">الخطوة التالية</button><button id="cook-speak">🔊 استمع للخطوة</button><button id="cook-exit">إنهاء وضع الطهي</button></div><small id="cook-progress"></small></section></article>';
}
function updateCookMode(){const r=currentRecipe;if(!r)return;$("cook-step-text").textContent=r.steps[cookStep];$("cook-progress").textContent="الخطوة "+(cookStep+1)+" من "+r.steps.length;$("cook-prev").disabled=cookStep===0;$("cook-next").textContent=cookStep===r.steps.length-1?"إنهاء":"الخطوة التالية"}
function toggleFavorite(id){favorites=favorites.includes(id)?favorites.filter(x=>x!==id):[...favorites,id];save("sfa-favorites",favorites);renderFavorites();renderRecipes();renderHome();if(currentRecipe?.id===id)renderRecipePage(currentRecipe);toast(favorites.includes(id)?"أُضيفت الوصفة إلى المفضلة":"أُزيلت الوصفة من المفضلة")}
function findKitchen(){
 const words=detectIngredients($("ingredients").value);
 if(!words.length){toast("اكتب المكونات بوضوح، مثل رز ومكرونة وحمص");return}
 const matches=recipes.map(r=>({r:r,matched:r.ingredients.filter(i=>words.some(w=>normalize(i).includes(normalize(w))||normalize(w).includes(normalize(i))))})).filter(x=>x.matched.length).sort((a,b)=>b.matched.length-a.matched.length);
 $("kitchen-results").innerHTML=matches.length?matches.map(x=>'<div class="match-wrap">'+recipeCard(x.r)+'<p class="match-note">يتوفر لديك '+x.matched.length+' من '+x.r.ingredients.length+' مكوّنات أساسية: '+esc(x.matched.join("، "))+'</p></div>').join(""):'<div class="empty-state">لم أجد وصفة مناسبة في المكتبة الحالية. جرّب مكونات أخرى.</div>';
}
function normalizeFood(s){return String(s).toLocaleLowerCase("ar").replace(/[ًٌٍَُِّْـ]/g,"").replace(/[أإآ]/g,"ا").replace(/ة/g,"ه").replace(/ى/g,"ي").trim()}
function detectIngredients(text){
 const q=normalizeFood(text);
 if(settings.appLanguage==="en"){const d=[["eggs","Eggs"],["egg","Eggs"],["tomatoes","Tomatoes"],["tomato","Tomatoes"],["green pepper","Green pepper"],["onion","Onion"],["pasta","Pasta"],["garlic","Garlic"],["cucumber","Cucumber"],["lettuce","Lettuce"],["lemon","Lemon"],["potatoes","Potatoes"],["potato","Potatoes"],["olive oil","Olive oil"],["paprika","Paprika"],["flour","Flour"],["milk","Milk"],["sugar","Sugar"],["baking powder","Baking powder"],["lentils","Lentils"],["carrot","Carrot"],["rice","Rice"],["vermicelli","Vermicelli"],["chickpeas","Cooked chickpeas"],["brown lentils","Brown lentils"]];return [...new Set(d.filter(x=>q.includes(normalizeFood(x[0]))).map(x=>x[1]))]}
 const dict=[["رز","أرز"],["ارز","أرز"],["مكرونه","مكرونة"],["مكرونة","مكرونة"],["شعريه","شعرية"],["شعرية","شعرية"],["حمص","حمص مسلوق"],["عدس","عدس بني"],["طماطم","طماطم"],["بندوره","طماطم"],["بصل","بصل"],["ثوم","ثوم"],["بطاطس","بطاطس"],["بيض","بيض"],["لبن","لبن"],["دقيق","دقيق"],["خيار","خيار"],["جزر","جزر"],["خس","خس"],["ليمون","ليمون"],["فلفل","فلفل"]];
 return [...new Set(dict.filter(x=>q.includes(normalizeFood(x[0]))).map(x=>x[1]))]
}
function assistantReply(text){
 const q=normalizeFood(text),words=detectIngredients(text);
 if(words.length){
  const matches=recipes.map(r=>({r:r,matched:r.ingredients.filter(i=>words.some(w=>normalizeFood(i).includes(normalizeFood(w))||normalizeFood(w).includes(normalizeFood(i))))})).filter(x=>x.matched.length).sort((a,b)=>b.matched.length-a.matched.length);
  if(matches.length)return "من المكونات اللي قلتها ("+words.join("، ")+")، تقدر تعمل:\n"+matches.slice(0,4).map((x,i)=>(i+1)+". "+x.r.name+" — عندك "+x.matched.length+" مكوّن من مكوناتها الأساسية.").join("\n")+"\n\nأقرب اقتراح: "+matches[0].r.name+". هتحتاج كمان: "+matches[0].r.ingredients.filter(i=>!xHas(i,matches[0].matched)).slice(0,7).join("، ")+". افتح الوصفة عشان تشوف المقادير والخطوات.";
 }
 if(/سريع|مستعجل|وقت قليل/.test(q))return "لوجبة سريعة أرشح لك "+recipes.filter(r=>r.time<=20).map(r=>r.name+" ("+r.time+" دقيقة)").join("، ")+".";
 if(/فطور|غداء|عشاء|حلويات|حلو/.test(q)){const key=/فطور/.test(q)?"فطور":/حلويات|حلو/.test(q)?"حلويات":"غداء";const a=recipes.filter(r=>r.category===key);return a.length?"اقتراحاتي: "+a.map(r=>r.name).join("، ")+".":"لسه بنضيف وصفات أكتر للقسم ده."}
 return "اكتب أسماء المكونات نفسها، مثل: رز ومكرونة وشعرية وحمص، وأنا هقارنها بمكونات الوصفات وأقول لك تقدر تعمل إيه وإيه الناقص.";
}
function xHas(item,matched){return matched.some(x=>normalizeFood(x)===normalizeFood(item)||normalizeFood(item).includes(normalizeFood(x))||normalizeFood(x).includes(normalizeFood(item)))}
function addMessage(text,type){const node=document.createElement("div");node.className="message "+type;node.textContent=text;$("assistant-messages").appendChild(node);$("assistant-messages").scrollTop=$("assistant-messages").scrollHeight}
document.addEventListener("click",e=>{
 const category=e.target.closest("[data-category]");if(category){activeCategory=category.dataset.category;showView("recipes");renderRecipes();return}
 const fav=e.target.closest("[data-fav]");if(fav){e.stopPropagation();toggleFavorite(Number(fav.dataset.fav));return}
 const item=e.target.closest("[data-open]");if(item){openRecipe(Number(item.dataset.open));return}
 const del=e.target.closest("[data-delete-plan]");if(del){plans.splice(Number(del.dataset.deletePlan),1);save("sfa-meal-plan",plans);renderPlanner();toast("تم حذف الوجبة من خطتك")}
});
document.querySelectorAll("[data-view]").forEach(a=>a.addEventListener("click",()=>{const name=a.dataset.view;setTimeout(()=>showView(name),0)}));
$("open-favorites").addEventListener("click",()=>{renderFavorites();$("favorites-dialog").showModal()});
$("close-favorites").addEventListener("click",()=>$("favorites-dialog").close());
$("favorites-dialog").addEventListener("click",e=>{if(e.target===$("favorites-dialog"))$("favorites-dialog").close()});
$("search").addEventListener("input",e=>{searchTerm=e.target.value.trim().toLocaleLowerCase("ar");renderRecipes()});
["filter-meal","filter-time","filter-difficulty","filter-type","filter-cost"].forEach(id=>$(id)?.addEventListener("change",renderRecipes));
$("reset-recipe-filters")?.addEventListener("click",()=>{activeCategory="الكل";searchTerm="";$("search").value="";["filter-meal","filter-time","filter-difficulty","filter-type","filter-cost"].forEach(id=>{if($(id))$(id).value="all"});renderRecipes()});
$("find-recipes").addEventListener("click",findKitchen);
$("add-plan").addEventListener("click",()=>{plans.push({recipeId:Number($("plan-recipe").value),day:$("plan-day").value,meal:$("plan-meal").value});save("sfa-meal-plan",plans);renderPlanner();toast("تمت إضافة الوجبة إلى خطتك")});
$("back-recipes").addEventListener("click",()=>{location.hash=previousView==="recipe"?"recipes":previousView;showView(previousView==="recipe"?"recipes":previousView)});
$("recipe-page").addEventListener("click",e=>{
 if(e.target.id==="detail-favorite"&&currentRecipe)toggleFavorite(currentRecipe.id);
 if(e.target.id==="start-cooking"){$("cook-mode").hidden=false;updateCookMode();$("cook-mode").scrollIntoView({behavior:"smooth",block:"center"})}
 if(e.target.id==="cook-prev"){cookStep=Math.max(0,cookStep-1);updateCookMode()}
 if(e.target.id==="cook-next"){if(cookStep<currentRecipe.steps.length-1){cookStep++;updateCookMode()}else{$("cook-mode").hidden=true;toast("أحسنت! انتهيت من خطوات الوصفة")}}
 if(e.target.id==="cook-exit")$("cook-mode").hidden=true;
 if(e.target.id==="cook-speak"){if("speechSynthesis"in window){speechSynthesis.cancel();speechSynthesis.speak(new SpeechSynthesisUtterance(currentRecipe.steps[cookStep]))}else toast("القراءة الصوتية غير مدعومة في هذا المتصفح")}
 if(e.target.id==="read-recipe"){if("speechSynthesis"in window){speechSynthesis.cancel();speechSynthesis.speak(new SpeechSynthesisUtterance(currentRecipe.steps.join(" ثم "))) }else toast("القراءة الصوتية غير مدعومة في هذا المتصفح")}
});
$("assistant-form").addEventListener("submit",e=>{e.preventDefault();const value=$("assistant-input").value.trim();if(!value)return;addMessage(value,"user");addMessage(assistantReply(value),"bot");const words=detectIngredients(value);if(words.length){const ranked=recipes.map(r=>{return {r:r,n:r.ingredients.filter(i=>words.some(w=>normalizeFood(i).includes(normalizeFood(w))||normalizeFood(w).includes(normalizeFood(i)))).length}}).sort((a,b)=>b.n-a.n);if(ranked[0]&&ranked[0].n){const btn=document.createElement("button");btn.className="assistant-recipe-link";btn.textContent="افتح وصفة "+ranked[0].r.name;btn.addEventListener("click",()=>openRecipe(ranked[0].r.id));$("assistant-messages").appendChild(btn)}}$("assistant-input").value=""});
$("voice-input").addEventListener("click",()=>{const Recognition=window.SpeechRecognition||window.webkitSpeechRecognition;if(!Recognition){toast("التسجيل الصوتي غير مدعوم هنا. جرّب Chrome على Android وافتح الموقع عبر HTTPS.");return}if(recording){recording.stop();return}try{recording=new Recognition();recording.lang=settings.voiceLanguage||"ar-EG";recording.interimResults=true;recording.onresult=e=>{$("assistant-input").value=Array.from(e.results).map(x=>x[0].transcript).join(" ")};recording.onerror=e=>toast(e.error==="not-allowed"?"اسمح للمتصفح باستخدام الميكروفون من إعدادات الموقع.":e.error==="no-speech"?"لم نسمع صوتًا واضحًا. حاول مرة أخرى.":"حدثت مشكلة في التسجيل الصوتي.");recording.onend=()=>{recording=null;$("voice-input").classList.remove("recording");$("voice-input").textContent="🎙️"};recording.start();$("voice-input").classList.add("recording");$("voice-input").textContent="⏹";toast("اتكلم الآن…")}catch(e){recording=null;toast("تعذر تشغيل الميكروفون. راجع أذونات الموقع.")}});

$("assistant-launcher").addEventListener("click",()=>{const p=$("assistant-popover");p.hidden=!p.hidden;if(!p.hidden)$("assistant-input").focus()});
$("assistant-close").addEventListener("click",()=>$("assistant-popover").hidden=true);
$("recipe-page").addEventListener("click",e=>{if(e.target.dataset.serving){currentServings=Math.max(1,Math.min(30,currentServings+Number(e.target.dataset.serving)));renderRecipePage(currentRecipe)}if(e.target.id==="serving-reset"&&currentRecipe){currentServings=currentRecipe.servings||2;renderRecipePage(currentRecipe)}});
function applySettings(){document.body.classList.toggle("dark-theme",!!settings.dark);document.body.classList.toggle("reduce-motion",!!settings.reduceMotion);document.body.dataset.font=settings.fontSize||"normal";$("dark-mode").checked=!!settings.dark;$("reduce-motion").checked=!!settings.reduceMotion;$("font-size").value=settings.fontSize||"normal";$("sound-effects").checked=settings.sound!==false;$("voice-language").value=settings.voiceLanguage||"ar-EG"}
function saveSettings(){save("sfa-settings",settings);applySettings()}
$("dark-mode").addEventListener("change",e=>{settings.dark=e.target.checked;saveSettings()});
$("reduce-motion").addEventListener("change",e=>{settings.reduceMotion=e.target.checked;saveSettings()});
$("font-size").addEventListener("change",e=>{settings.fontSize=e.target.value;saveSettings()});
$("sound-effects").addEventListener("change",e=>{settings.sound=e.target.checked;saveSettings()});
$("voice-language").addEventListener("change",e=>{settings.voiceLanguage=e.target.value;saveSettings()});
$("export-data").addEventListener("click",()=>{const blob=new Blob([JSON.stringify({favorites:favorites,plans:plans,settings:settings},null,2)],{type:"application/json"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="smart-food-assistant-backup.json";a.click();URL.revokeObjectURL(url)});
$("import-data").addEventListener("change",async e=>{const f=e.target.files[0];if(!f)return;try{const d=JSON.parse(await f.text());favorites=Array.isArray(d.favorites)?d.favorites:[];plans=Array.isArray(d.plans)?d.plans:[];settings=Object.assign(settings,d.settings||{});save("sfa-favorites",favorites);save("sfa-meal-plan",plans);saveSettings();renderFavorites();renderHome();renderPlanner();renderRecipes();toast("تم استيراد النسخة الاحتياطية")}catch(err){toast("ملف النسخة الاحتياطية غير صالح")}e.target.value=""});

window.addEventListener("hashchange",()=>{const hash=location.hash.slice(1);if(hash.startsWith("recipe/")){const id=Number(hash.split("/")[1]);const r=recipes.find(x=>x.id===id);if(r){currentRecipe=r;currentServings=(r.id===7?4:2);renderRecipePage(r);showView("recipe")}}else if(hash){const name=hash.split("/")[0];if(["home","recipes","kitchen","planner","settings"].includes(name))showView(name)}});

/* v6 cooking experience, voice controls, language and stable assistant launcher */
let cookRecognition=null, cookTimerHandle=null, cookTimerEnd=0;
const originalRenderRecipePage=renderRecipePage;
renderRecipePage=function(r){
  originalRenderRecipePage(r);
  const mode=$("cook-mode");
  if(mode){
    mode.innerHTML='<div class="cook-mode-top"><span class="cook-mode-kicker">👨‍🍳 وضع الطبخ التفاعلي</span><button id="cook-show-full" class="cook-small-btn">عرض الوصفة كاملة</button></div><div class="cook-step-card"><small id="cook-progress"></small><p id="cook-step-text"></p></div><div class="cook-controls"><button id="cook-prev">السابق</button><button id="cook-next">التالي</button><button id="cook-speak">🔊 اقرأ الخطوة</button><button id="cook-repeat">↻ إعادة</button></div><div class="cook-voice-row"><button id="cook-voice" class="outline-btn">🎙️ الأوامر الصوتية</button><span id="cook-voice-status">قل: التالي، السابق، كرر الخطوة</span></div><div class="cook-tools"><label>مؤقت الخطوة (دقائق) <input id="step-timer-minutes" type="number" min="1" max="180" placeholder="اختياري"></label><button id="start-step-timer" class="outline-btn">ابدأ المؤقت</button><b id="step-timer-display"></b><button id="cook-shopping" class="outline-btn">🛒 قائمة التسوق</button></div>';
  }
  const detail=$("recipe-page").querySelector(".recipe-detail-page");
  const memo=safeRead("sfa-recipe-note-"+r.id,{note:"",rating:""});
  detail.insertAdjacentHTML("beforeend",'<section class="content-panel personal-recipe-note"><h2>ملاحظاتي وتقييمي</h2><label>تقييم الوصفة <select id="recipe-rating"><option value="">بدون تقييم</option><option value="5">★★★★★</option><option value="4">★★★★</option><option value="3">★★★</option><option value="2">★★</option><option value="1">★</option></select></label><label>ملاحظاتك الخاصة <textarea id="recipe-note" rows="3" placeholder="اكتب ملاحظاتك أو التعديلات التي تفضلها..."></textarea></label><button id="save-recipe-note" class="outline-btn">حفظ الملاحظات</button></section>');
  $("recipe-rating").value=memo.rating||"";$("recipe-note").value=memo.note||"";
  $("save-recipe-note").addEventListener("click",()=>{save("sfa-recipe-note-"+r.id,{rating:$("recipe-rating").value,note:$("recipe-note").value});toast("تم حفظ ملاحظات الوصفة وتقييمك")});
  const savedStep=safeRead("sfa-cook-step-"+r.id,0);
  cookStep=Math.max(0,Math.min(r.steps.length-1,Number(savedStep)||0));
};
function stopCookRecognition(){if(cookRecognition){try{cookRecognition.stop()}catch{}cookRecognition=null}const b=$("cook-voice");if(b)b.classList.remove("recording")}
function speakCurrentStep(){if(!currentRecipe)return;if(!("speechSynthesis"in window)){toast("القراءة الصوتية غير مدعومة في هذا المتصفح");return}speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(currentRecipe.steps[cookStep]);u.lang=settings.appLanguage==="en"?"en-US":(settings.voiceLanguage||"ar-EG");speechSynthesis.speak(u)}
function changeCookStep(delta){if(!currentRecipe)return;cookStep=Math.max(0,Math.min(currentRecipe.steps.length-1,cookStep+delta));save("sfa-cook-step-"+currentRecipe.id,cookStep);updateCookMode();if(settings.readStepsAloud)speakCurrentStep()}
function handleCookVoice(text){
 const q=normalizeFood(text).toLowerCase();
 if(/التالي|الخطوه التاليه|الخطوة التالية|next step|next/.test(q)){changeCookStep(1);return "انتقلت للخطوة التالية."}
 if(/السابق|الخطوه السابقه|الخطوة السابقة|previous step|go back|back/.test(q)){changeCookStep(-1);return "رجعنا للخطوة السابقة."}
 if(/كرر|اعاده|اعد الخطوه|repeat|again/.test(q)){speakCurrentStep();return "بعيد قراءة الخطوة الحالية."}
 if(/اقرا|اقرأ|اقرأ الخطوه|read step|read it/.test(q)){speakCurrentStep();return "بقرأ الخطوة الحالية."}
 if(/الوصفه كامله|عرض الوصفه|كامل|full recipe|show recipe/.test(q)){showFullRecipe();return "عرضت الوصفة كاملة."}
 if(/انهاء|اغلاق|exit|finish/.test(q)){ $("cook-mode").hidden=true;stopCookRecognition();return "تم إنهاء وضع الطبخ."}
 return "لم أفهم الأمر. جرّب: التالي، السابق، كرر الخطوة، اقرأ الخطوة، أو اعرض الوصفة كاملة.";
}
function startCookVoice(){
 const Recognition=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!Recognition){toast("الأوامر الصوتية غير مدعومة في هذا المتصفح. استخدم Chrome واسمح بالميكروفون.");return}
 if(cookRecognition){stopCookRecognition();$("cook-voice-status").textContent="تم إيقاف الأوامر الصوتية";return}
 try{
  cookRecognition=new Recognition();cookRecognition.lang=settings.appLanguage==="en"?"en-US":(settings.voiceLanguage||"ar-EG");cookRecognition.interimResults=false;cookRecognition.continuous=true;cookRecognition.maxAlternatives=1;
  cookRecognition.onresult=e=>{const spoken=e.results[e.results.length-1][0].transcript;const reply=handleCookVoice(spoken);$("cook-voice-status").textContent=spoken+" — "+reply};
  cookRecognition.onerror=e=>{$("cook-voice-status").textContent=e.error==="not-allowed"?"اسمح باستخدام الميكروفون من إعدادات الموقع.":"لم يتم التقاط الأمر، حاول مرة أخرى."};
  cookRecognition.onend=()=>{const b=$("cook-voice");if(b)b.classList.remove("recording");cookRecognition=null};
  cookRecognition.start();$("cook-voice").classList.add("recording");$("cook-voice-status").textContent="استمع الآن… قل الأمر بوضوح.";
 }catch{$("cook-voice-status").textContent="تعذر تشغيل الميكروفون."}
}
function showFullRecipe(){if($("cook-mode"))$("cook-mode").hidden=true;const content=document.querySelector(".recipe-content-grid");if(content){content.hidden=false;content.scrollIntoView({behavior:"smooth",block:"start"});content.classList.add("full-recipe-focus");setTimeout(()=>content.classList.remove("full-recipe-focus"),1200)}stopCookRecognition()}
function createShoppingList(){
 if(!currentRecipe)return;
 const list=currentRecipe.ingredients.map(x=>"<li>"+esc(x)+"</li>").join("");
 let d=$("shopping-dialog");if(!d){d=document.createElement("dialog");d.id="shopping-dialog";d.className="favorites-dialog";document.body.appendChild(d)}
 d.innerHTML='<div class="dialog-head"><div><span class="eyebrow">قائمة المشتريات</span><h2>مكونات '+esc(currentRecipe.name)+'</h2></div><button class="dialog-close" id="shopping-close">×</button></div><ul class="shopping-list">'+list+'</ul><button class="primary-btn" id="shopping-copy">نسخ القائمة</button>';
 d.showModal();$("shopping-close").onclick=()=>d.close();$("shopping-copy").onclick=()=>{const t=currentRecipe.ingredients.join("\n");if(navigator.clipboard?.writeText)navigator.clipboard.writeText(t).then(()=>toast("تم نسخ قائمة المكونات")).catch(()=>toast("تعذر النسخ على هذا المتصفح"));else toast("النسخ غير مدعوم هنا")};
}
function startStepTimer(){
 const n=Number($("step-timer-minutes")?.value);if(!n||n<1||n>180){toast("اكتب مدة من دقيقة إلى 180 دقيقة");return}
 clearInterval(cookTimerHandle);cookTimerEnd=Date.now()+n*60000;
 const tick=()=>{const left=Math.max(0,cookTimerEnd-Date.now()),m=Math.floor(left/60000),s=Math.floor(left%60000/1000);$("step-timer-display").textContent=m+":"+String(s).padStart(2,"0");if(!left){clearInterval(cookTimerHandle);$("step-timer-display").textContent="انتهى الوقت!";toast("انتهى مؤقت الخطوة")}};
 tick();cookTimerHandle=setInterval(tick,1000);
}
function voiceToField(targetId,buttonId){
 const Recognition=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!Recognition){toast("الإدخال الصوتي غير مدعوم. جرّب Chrome على Android.");return}
 try{const rec=new Recognition();rec.lang=settings.appLanguage==="en"?"en-US":(settings.voiceLanguage||"ar-EG");rec.interimResults=true;buttonId&&$(buttonId).classList.add("recording");rec.onresult=e=>{$(targetId).value=Array.from(e.results).map(x=>x[0].transcript).join(" ")};rec.onerror=()=>toast("تعذر التقاط الصوت. راجع إذن الميكروفون.");rec.onend=()=>buttonId&&$(buttonId).classList.remove("recording");rec.start();toast("اتكلم الآن…")}catch{toast("تعذر تشغيل الميكروفون")}
}
const EN_TEXT={
"الرئيسية":"Home","الوصفات":"Recipes","ماذا في مطبخي؟":"What's in my kitchen?","مخطط الوجبات":"Meal planner","الإعدادات":"Settings","اكتشف وصفات جديدة":"Discover recipes","مكتبة المطبخ":"Recipe library","ابحث عن وصفة أو مكوّن...":"Search recipes or ingredients...","كل الوصفات":"All recipes","اعرض الوصفات المناسبة":"Find matching recipes","المكونات المتوفرة":"Available ingredients","مثال: بيض، طماطم، بطاطس، جبنة":"e.g. eggs, tomatoes, potatoes, cheese","نظّم أسبوعك":"Plan your week","خلّي التطبيق على ذوقك":"Make the app yours","المظهر والتصميم":"Appearance","الوضع الداكن":"Dark mode","ألوان مريحة في الإضاءة المنخفضة":"Comfortable colors in low light","تقليل الحركة":"Reduce motion","إيقاف الحركات والانتقالات الزائدة":"Reduce animations and transitions","حجم الخط":"Font size","عادي":"Normal","كبير":"Large","أكبر":"Larger","الصوت واللغة":"Sound & language","لغة التطبيق":"App language","العربية أو English":"Arabic or English","أصوات التفاعل":"Interface sounds","لغة التسجيل الصوتي":"Voice input language","البيانات والخصوصية":"Data & privacy","تصدير نسخة احتياطية":"Export backup","استيراد نسخة احتياطية":"Import backup","عن التطبيق":"About the app","وصفات تستحق التجربة":"Recipes worth trying","عرض كل الوصفات ←":"View all recipes →","ابدأ وضع الطهي":"Start cooking mode","الخطوة السابقة":"Previous step","الخطوة التالية":"Next step","السابق":"Previous","التالي":"Next","عرض الوصفة كاملة":"Show full recipe","الأوامر الصوتية":"Voice commands","قائمة التسوق":"Shopping list","مؤقت الخطوة (دقائق)":"Step timer (minutes)","ابدأ المؤقت":"Start timer","اقرأ الخطوة":"Read step","أحسنت! انتهيت من خطوات الوصفة":"Great! You finished the recipe steps.","إنهاء وضع الطهي":"Exit cooking mode","أضف للمفضلة":"Add to favorites","الوصفات المفضلة":"Favorites","الرجوع للوصفات":"Back to recipes","فطور":"Breakfast","غداء":"Lunch","سلطات":"Salads","حلويات":"Desserts","شوربات":"Soups","سهل":"Easy","متوسط":"Medium",
"خطط وجباتك… واطبخ بثقة":"Plan your meals… cook with confidence","مطبخك… أفكار بلا حدود":"Your kitchen… endless ideas","كل يوم أكلة":"A new meal every day","تستاهل التجربة":"Worth trying","اكتشف الوصفات ←":"Explore recipes →","ماذا أطبخ اليوم؟":"What should I cook today?","وصفات ألذ":"Better recipes","كل يوم ✨":"Every day ✨","وصفات جديدة كل يوم":"New recipes every day","أفكار ذكية من مكونات مطبخك":"Smart ideas from your kitchen ingredients","مقادير مضبوطة لكل أفراد الأسرة":"Accurate portions for the whole family","خطّط وجبات أسبوعك بسهولة":"Plan your weekly meals easily","وصفات متاحة حاليًا":"Available recipes","وصفاتك المفضلة":"Your favorite recipes","وجبات في خطتك":"Meals in your plan","اختياراتنا لك":"Picked for you","وصفات تستحق التجربة":"Recipes worth trying","اكتب مكوناتك واكتشف أفكارًا مناسبة":"Enter your ingredients and discover ideas","رتّب وجباتك مسبقًا في مكان واحد":"Organize your meals in one place","ابحث بالاسم أو بالمكونات، واختر التصنيف المناسب.":"Search by name or ingredients and choose a category.","استغل الموجود عندك":"Make use of what you have","اكتب المكونات المتاحة لديك، وسنرتّب الوصفات حسب المكونات المشتركة.":"Enter your available ingredients and we’ll rank recipes by matching ingredients.","الاقتراحات تعتمد على المكونات المسجلة داخل التطبيق حاليًا.":"Suggestions are based on recipes currently stored in the app.","اختر وصفة وحدد اليوم والوجبة، وسيتم حفظ خطتك على هذا الجهاز.":"Choose a recipe, day and meal. Your plan is saved on this device.","الوصفة":"Recipe","اليوم":"Day","نوع الوجبة":"Meal type","أضف إلى الخطة":"Add to plan","كل تفصيلة تقدر تتحكم فيها علشان تجربتك تبقى أسهل وأجمل.":"Customize every detail to make your experience easier and better.","تشغيل أو إيقاف تنبيهات الواجهة":"Turn interface sounds on or off","لغة التعرف على كلامك":"Speech recognition language","المفضلة وخطة الوجبات والإعدادات محفوظة على هذا الجهاز.":"Favorites, meal plans and settings are saved on this device.","مساعد الطعام الذكي يساعدك على اكتشاف الوصفات وتنظيم الوجبات وحساب المقادير. المساعد الحالي يعتمد على مكتبة محلية وليس خدمة ذكاء اصطناعي متصلة.":"Smart Food Assistant helps you discover recipes, organize meals and adjust portions. The assistant currently uses a local recipe library and is not connected to an online AI service.","وصفة مختارة من مطبخك":"A recipe picked for your kitchen","وصفة منزلية":"Homemade recipe","المستوى:":"Difficulty:","تكفي":"Serves","أشخاص أساسًا":"people by default","عدد الأشخاص / الحصص":"Servings","المقادير تتغير تلقائيًا حسب العدد":"Ingredients update automatically","إعادة الأصلية":"Reset","المكونات والمقادير":"Ingredients","طريقة التحضير بالتفصيل":"Full preparation steps","قبل ما تبدأ":"Before you start","اللمسة الأخيرة":"Final touch","التقديم والحفظ":"Serving & storage","اقتراح تقديم:":"Serving idea:","الحفظ:":"Storage:","نصائح لنجاح الوصفة":"Tips for success","معلومات مهمة":"Important information","وقت التحضير والطهي تقديري وقد يختلف حسب الأدوات وحجم المكونات ودرجة الحرارة. تأكد من نضج الطعام جيدًا قبل التقديم.":"Preparation and cooking times are estimates and may vary. Make sure food is thoroughly cooked before serving.","مصادر خارجية للوصفة":"External recipe sources","الروابط التالية تفتح نتائج بحث عن نفس الوصفة داخل مواقع وصفات معروفة، وقد تختلف وصفاتهم عن المقادير الموجودة هنا.":"These links open search results for this recipe; their ingredients may differ from this app’s version.","الكل":"All","أدخل المكونات بالصوت":"Enter ingredients by voice","ابحث صوتيًا":"Voice search","المساعد الحالي يقترح من مكتبة الوصفات المحلية.":"The assistant suggests recipes from the local library.","أهلًا بك! اكتب المكونات الموجودة عندك مثل رز ومكرونة وشعرية وحمص، وسأقترح وصفات مناسبة.":"Welcome! Enter your ingredients and I’ll suggest matching recipes.","إرسال":"Send","تسجيل صوتي":"Voice input","المفضلة":"Favorites","خطوة":"Step","الخطوات":"Steps","ملاحظاتي وتقييمي":"My notes & rating","تقييم الوصفة":"Recipe rating","بدون تقييم":"Not rated","ملاحظاتك الخاصة":"Your notes","اكتب ملاحظاتك أو التعديلات التي تفضلها...":"Write your notes or preferred changes...","حفظ الملاحظات":"Save notes"
};
const EN_RECIPE={
1:{name:"Egg Shakshuka",category:"Breakfast",level:"Easy",desc:"Eggs simmered with tomatoes and green pepper in an eastern-style sauce.",ingredients:["Eggs","Tomatoes","Green pepper","Onion","Oil","Salt","Black pepper"],steps:["Wash and dry the tomatoes, pepper and onion, then dice them into small, even pieces.","Heat the oil in a wide pan over medium heat. Add the onion and cook for 2–3 minutes until softened.","Add the green pepper and cook for one minute. Add the tomatoes and cook for 4–5 minutes, stirring until softened.","Season with salt and black pepper. If the tomatoes are not juicy, add one or two tablespoons of water.","Make small spaces in the tomato mixture and carefully crack an egg into each space.","Cover the pan and cook over low heat until the eggs reach your preferred doneness. Serve hot."]},
2:{name:"Tomato Pasta",category:"Lunch",level:"Easy",desc:"A quick homemade meal with tomato sauce.",ingredients:["Pasta","Tomatoes","Garlic","Oil","Salt","Cumin"],steps:["Bring a large pot of water to a boil. Add salt and pasta, stirring at first so it does not stick.","Cook the pasta according to the package directions. Taste a piece to check that it is tender but firm.","Meanwhile, heat oil in another pan. Add chopped garlic and stir briefly until fragrant without browning.","Add chopped or grated tomatoes, cumin and salt. Simmer for 8–10 minutes until the sauce thickens.","Save half a cup of pasta water, drain the pasta and add it to the sauce.","Toss over low heat for one or two minutes. Add a little pasta water if needed, then serve."]},
3:{name:"Green Salad",category:"Salads",level:"Easy",desc:"A refreshing salad made with fresh vegetables.",ingredients:["Cucumber","Tomatoes","Lettuce","Lemon","Salt"],steps:["Separate the lettuce leaves and remove damaged ones. Wash the lettuce, cucumber and tomatoes under running water.","Dry the vegetables with a clean towel or in a colander so the salad does not become watery.","Slice or dice the cucumber, cut the tomatoes into medium pieces and tear the lettuce into bite-sized pieces.","Place the vegetables in a large bowl and toss gently.","Squeeze the lemon into a small bowl, add salt and stir until the salt dissolves.","Add the dressing just before serving, toss once more and serve chilled."]},
4:{name:"Oven-Roasted Potatoes",category:"Lunch",level:"Easy",desc:"Seasoned potato pieces roasted until golden.",ingredients:["Potatoes","Olive oil","Paprika","Garlic","Salt"],steps:["Preheat the oven to 200°C and prepare a wide baking tray, optionally lined with baking paper.","Wash the potatoes, peel if desired, and cut into evenly sized cubes or wedges.","Dry the potato pieces with a clean towel; removing excess moisture helps them brown.","In a large bowl, toss the potatoes with olive oil, paprika, garlic and salt.","Spread the potatoes in a single layer with a little space between pieces. Do not overcrowd the tray.","Bake for about 25–30 minutes, turning halfway, until golden and tender inside."]},
5:{name:"Pancakes",category:"Desserts",level:"Medium",desc:"Fluffy pancakes for breakfast or dessert.",ingredients:["Flour","Egg","Milk","Sugar","Baking powder"],steps:["Sift the flour into a bowl. Add the sugar and baking powder, then mix the dry ingredients.","In another bowl, whisk the egg and milk together, then pour into the dry ingredients.","Whisk until most dry flour disappears. Do not overmix; a few small lumps are fine.","Let the batter rest for about 5 minutes. Heat a non-stick pan over medium-low heat.","Lightly grease the pan and pour about a quarter cup of batter for each pancake.","When bubbles appear and the edges set, flip and cook the other side until golden. Repeat with the remaining batter."]},
6:{name:"Lentil Soup",category:"Soups",level:"Easy",desc:"A warm, filling soup made with simple ingredients.",ingredients:["Lentils","Carrot","Onion","Garlic","Cumin","Water","Salt"],steps:["Rinse the yellow lentils in a strainer and remove any debris.","Peel the carrot, onion and garlic, then cut them into medium pieces.","Put the lentils and vegetables in a pot. Add enough water to cover them, leaving room at the top.","Bring to a boil, then lower the heat, partially cover and simmer for about 20 minutes until tender.","Let the soup cool slightly, then blend until smooth. Add hot water gradually if it is too thick.","Return to low heat, add cumin and salt, adjust the seasoning, stir for one or two minutes and serve hot."]},
7:{name:"Egyptian Koshari",category:"Lunch",level:"Medium",desc:"Egyptian koshari with rice, pasta, vermicelli, chickpeas and lentils, served with tomato sauce and crispy onions.",ingredients:["Rice","Pasta","Vermicelli","Cooked chickpeas","Brown lentils","Onion","Tomatoes","Garlic","Vinegar","Oil","Cumin","Ground coriander","Salt","Chili"],steps:["Rinse the brown lentils and simmer in water until tender but still holding their shape. Drain and reserve a little cooking water.","Rinse the rice. Toast half the vermicelli in a little oil until golden, add the rice and stir for one minute. Add hot water and salt, then cook covered over low heat until tender.","Boil the pasta in salted water according to the package directions. Drain and toss with a few drops of oil to prevent sticking.","Slice the onion thinly and fry until crisp and deep golden. Drain on paper towel.","Prepare the tomato sauce by cooking tomatoes with garlic and seasoning until thick. Prepare the vinegar-garlic dressing separately.","Cook the remaining vermicelli until golden. Assemble rice, lentils, pasta and chickpeas in layers, then add sauce and crispy onions."]}
};
const originalRecipeValues=recipes.map(r=>({id:r.id,name:r.name,category:r.category,level:r.level,desc:r.desc,ingredients:[...r.ingredients],steps:[...r.steps]}));

const assistantReplyBase=assistantReply;
assistantReply=function(text){
 const q=normalizeFood(text);
 const english=settings.appLanguage==="en";
 const substitution=[
  {keys:["بديل البيض","بديل للبيض","بدون بيض","egg substitute"],answer:english?"For pancakes, mashed banana or unsweetened applesauce can sometimes replace egg, but the texture changes. For shakshuka, eggs are the main ingredient, so choose another recipe instead.":"في البان كيك ممكن تستخدم موزة مهروسة أو صوص تفاح غير محلى بدل البيض، لكن القوام هيتغير. أما الشكشوكة فالبيض مكوّن أساسي، فالأفضل تختار وصفة تانية."},
  {keys:["بديل اللبن","بدون لبن","milk substitute"],answer:english?"For pancakes, unsweetened soy or oat drink can work instead of milk.":"للبان كيك ممكن تستخدم مشروب الصويا أو الشوفان غير المحلى بدل اللبن."},
  {keys:["بديل الزبده","بديل الزيت","oil substitute"],answer:english?"In many simple cakes and pancakes, a similar amount of neutral oil can replace melted butter, though the flavor changes.":"في بعض وصفات البان كيك والمخبوزات البسيطة ممكن تستبدل الزبدة السايحة بزيت نباتي بكمية قريبة، لكن الطعم هيختلف."}
 ];
 const sub=substitution.find(x=>x.keys.some(k=>q.includes(normalizeFood(k))));
 if(sub)return sub.answer;
 if(/مساعده|تقدر تعمل ايه|بتعمل ايه|help|what can you do/.test(q))return english?"I can match your ingredients with saved recipes, explain recipe steps, suggest simple substitutions, help adjust servings, and guide you through cooking by voice. I work with the recipes stored in this app; I am not connected to an online AI service.":"أقدر أطابق المكونات اللي عندك مع الوصفات، وأشرح الخطوات، وأقترح بدائل بسيطة، وأساعدك تغيّر عدد الحصص، وأمشي معاك في الطبخ بالأوامر الصوتية. أنا شغال بمكتبة الوصفات الموجودة داخل التطبيق ومش متصل حاليًا بخدمة ذكاء اصطناعي على الإنترنت.";
 if(/وقت|مده|دقيقه|how long|time/.test(q)){const r=currentRecipe||recipes.find(x=>q.includes(normalizeFood(x.name)));if(r)return english?"The estimated total time for "+r.name+" is about "+r.time+" minutes.":"الوقت التقديري لوصفة "+r.name+" حوالي "+r.time+" دقيقة."}
 if(/مقادير|مكونات|ingredients/.test(q)&&currentRecipe)return english?"Ingredients for "+currentRecipe.name+": "+currentRecipe.ingredients.join(", "):"مكونات "+currentRecipe.name+": "+currentRecipe.ingredients.join("، ");
 if(/خطوات|طريقه التحضير|steps|how to make/.test(q)&&currentRecipe)return english?currentRecipe.steps.map((x,i)=>(i+1)+". "+x).join("\n"):currentRecipe.steps.map((x,i)=>(i+1)+". "+x).join("\n");
 if(english){const words=detectIngredients(text);if(words.length){const matches=recipes.map(r=>({r,matched:r.ingredients.filter(i=>words.some(w=>normalizeFood(i).includes(normalizeFood(w))||normalizeFood(w).includes(normalizeFood(i))))})).filter(x=>x.matched.length).sort((a,b)=>b.matched.length-a.matched.length);if(matches.length)return "Based on your ingredients ("+words.join(", ")+"), you could make: "+matches.slice(0,4).map(x=>x.r.name+" ("+x.matched.length+" matching ingredients)").join("; ")+". The closest match is "+matches[0].r.name+"."}return "Tell me the ingredients you have, or ask about a recipe, cooking time, ingredients, or a simple substitution."}
 return assistantReplyBase(text);
};

function applyAppLanguage(){
 const lang=settings.appLanguage||"ar",english=lang==="en";
 document.documentElement.lang=english?"en":"ar";document.documentElement.dir=english?"ltr":"rtl";document.body.classList.toggle("english-ui",english);
 $("app-language").value=lang;
 const dict=english?EN_TEXT:null;
 const walk=node=>{if(node.nodeType===Node.TEXT_NODE){const raw=node.nodeValue.trim();if(dict&&dict[raw])node.nodeValue=node.nodeValue.replace(raw,dict[raw]);else if(!dict){for(const [ar,en] of Object.entries(EN_TEXT))if(node.nodeValue.includes(en))node.nodeValue=node.nodeValue.replace(en,ar)}}else if(node.nodeType===Node.ELEMENT_NODE&&!["SCRIPT","STYLE","TEXTAREA","INPUT"].includes(node.tagName)){for(const child of node.childNodes)walk(child)}};
 // Restore Arabic baseline by refreshing views before translating, so language switching is reversible.
 if(!english){recipes.forEach((r,i)=>Object.assign(r,originalRecipeValues[i]));renderRecipes();renderHome();renderPlanner();if(currentRecipe)renderRecipePage(currentRecipe)}
 else {recipes.forEach(r=>{const e=EN_RECIPE[r.id];if(e)Object.assign(r,e)});renderRecipes();renderHome();renderPlanner();if(currentRecipe){currentRecipe=recipes.find(x=>x.id===currentRecipe.id);renderRecipePage(currentRecipe)}}
 categories.splice(0,categories.length,english?"All":"الكل",...categoryCatalog.map(c=>english?c.en:c.ar));activeCategory=english?"All":"الكل";renderRecipes();renderHomeCategories();
 document.querySelectorAll("body *").forEach(el=>{if(el.children.length===0){const raw=el.textContent.trim();if(english&&EN_TEXT[raw])el.textContent=EN_TEXT[raw];else if(!english){const pair=Object.entries(EN_TEXT).find(([ar,en])=>en===raw);if(pair)el.textContent=pair[0]}}});
 document.querySelectorAll("[placeholder]").forEach(el=>{const v=el.getAttribute("placeholder");if(english&&EN_TEXT[v])el.setAttribute("placeholder",EN_TEXT[v]);else if(!english){const pair=Object.entries(EN_TEXT).find(([ar,en])=>en===v);if(pair)el.setAttribute("placeholder",pair[0])}});
 walk(document.body);
 const nav=document.querySelector(".nav");if(nav)nav.setAttribute("aria-label",english?"Main navigation":"التنقل الرئيسي");
}
const observer=new MutationObserver(()=>{if(settings.appLanguage==="en")walk(document.body)});
observer.observe(document.body,{childList:true,subtree:true});
$("app-language").addEventListener("change",e=>{settings.appLanguage=e.target.value;save("sfa-settings",settings);applyAppLanguage();applySettings();toast(settings.appLanguage==="en"?"Language changed to English":"تم تغيير لغة التطبيق إلى العربية")});
$("kitchen-voice").addEventListener("click",()=>voiceToField("ingredients","kitchen-voice"));
$("search-voice").addEventListener("click",()=>voiceToField("search","search-voice"));
$("recipe-page").addEventListener("click",e=>{
 if(e.target.id==="cook-repeat")speakCurrentStep();
 if(e.target.id==="cook-exit"){const full=document.querySelector(".recipe-content-grid");if(full)full.hidden=false;stopCookRecognition()}
 if(e.target.id==="cook-voice")startCookVoice();
 if(e.target.id==="cook-show-full")showFullRecipe();
 if(e.target.id==="cook-shopping")createShoppingList();
 if(e.target.id==="start-step-timer")startStepTimer();
 if(e.target.id==="start-cooking"){const mode=$("cook-mode");mode.hidden=false;const content=document.querySelector(".recipe-content-grid");if(content)content.hidden=true;updateCookMode();mode.scrollIntoView({behavior:"smooth",block:"center"})}
 if(e.target.id==="cook-exit"){stopCookRecognition();$("cook-mode").hidden=true;const content=document.querySelector(".recipe-content-grid");if(content)content.hidden=false}
});
const oldUpdateCookMode=updateCookMode;
updateCookMode=function(){oldUpdateCookMode();if(currentRecipe){$("cook-step-text").textContent=currentRecipe.steps[cookStep];$("cook-progress").textContent=(settings.appLanguage==="en"?"Step ":"الخطوة ")+(cookStep+1)+(settings.appLanguage==="en"?" of ":" من ")+currentRecipe.steps.length;$("cook-prev").disabled=cookStep===0;$("cook-next").textContent=cookStep===currentRecipe.steps.length-1?(settings.appLanguage==="en"?"Finish":"إنهاء"):(settings.appLanguage==="en"?"Next":"التالي")}};
applySettings();settings.appLanguage=settings.appLanguage||"ar";applyAppLanguage();

renderRecipes();renderFavorites();renderHome();renderPlanner();applySettings();applyAppLanguage();
let heroSlideIndex=0;
setInterval(()=>{const slides=[...document.querySelectorAll(".hero-slide")];if(slides.length){slides[heroSlideIndex].classList.remove("active");heroSlideIndex=(heroSlideIndex+1)%slides.length;slides[heroSlideIndex].classList.add("active")}},6000);
let promoIndex=0;setInterval(()=>{const items=[...document.querySelectorAll(".promo-item")];if(items.length){items[promoIndex].classList.remove("active");promoIndex=(promoIndex+1)%items.length;items[promoIndex].classList.add("active")}},5000);
if(location.hash.startsWith("#recipe/")){const id=Number(location.hash.split("/")[1]);const r=recipes.find(x=>x.id===id);if(r){currentRecipe=r;currentServings=(r.id===7?4:2);renderRecipePage(r);showView("recipe")}}


/* v7 functional layer: structured ingredient matching, notes, theme palettes, localization controls and global voice navigation */
const V7_ORIGINAL_RECIPE_RENDER = originalRenderRecipePage;
const V7_LEGACY_ASSISTANT_REPLY = assistantReply;
const v7NotesKey = "sfa-notes";
let v7Notes = safeRead(v7NotesKey, []);
if (!Array.isArray(v7Notes)) v7Notes = [];
function v7Now(){return new Date().toISOString()}
function v7Text(en,ar){return settings.appLanguage==="en"?en:ar}
function v7Normalize(s){return normalizeFood(String(s||"")).replace(/[^a-z0-9\u0600-\u06ff]+/gi," ").trim()}
function v7MatchIngredients(input){
 const detected=detectIngredients(input);
 const aliases={
  "ارز":["رز","ارز"],"مكرونة":["مكرونه","مكرونة","pasta"],"شعرية":["شعريه","شعرية","vermicelli"],
  "حمص مسلوق":["حمص","chickpeas"],"عدس بني":["عدس","lentils"],"بيض":["بيض","egg","eggs"],
  "طماطم":["طماطم","بندوره","tomato","tomatoes"],"بصل":["بصل","onion"],"ثوم":["ثوم","garlic"],
  "بطاطس":["بطاطس","بطاطا","potato","potatoes"],"لبن":["لبن","حليب","milk"],"دقيق":["دقيق","طحين","flour"],
  "خيار":["خيار","cucumber"],"جزر":["جزر","carrot"],"خس":["خس","lettuce"],"ليمون":["ليمون","lemon"],
  "فلفل أخضر":["فلفل","فلفل اخضر","green pepper"],"زيت زيتون":["زيت زيتون","olive oil"]
 };
 const expanded=[...new Set(detected.flatMap(x=>aliases[x]||[x]).map(v7Normalize))];
 const allWords=String(input||"").split(/[,،\n;؛]+/).map(v7Normalize).filter(Boolean);
 const terms=[...new Set([...expanded,...allWords])];
 const isMatch=item=>{const n=v7Normalize(item);return terms.some(t=>t===n||t.length>2&&(n.includes(t)||t.includes(n)))};
 return recipes.map(r=>{
  const matched=r.ingredients.filter(isMatch);
  const missing=r.ingredients.filter(i=>!matched.includes(i));
  const score=matched.length/Math.max(1,r.ingredients.length);
  return {recipe:r,matched,missing,score};
 }).filter(x=>x.matched.length>0).sort((a,b)=>b.score-a.score||b.matched.length-a.matched.length||a.missing.length-b.missing.length);
}
function v7RenderMatchCards(target,results,assistantMode=false){
 if(!target)return;
 if(!results.length){target.innerHTML='<div class="note-empty">'+v7Text("No matching recipes were found in the current recipe library. Try adding other ingredients.","لم أجد وصفات مطابقة في مكتبة التطبيق الحالية. جرّب إضافة مكونات أخرى.")+'</div>';return}
 target.innerHTML=results.slice(0,8).map((x,i)=>{
  const r=x.recipe, pct=Math.round(x.score*100);
  return '<article class="'+(assistantMode?"assistant-match-card":"match-result-card")+'">'+(assistantMode?"":'<div class="match-result-emoji">'+esc(r.emoji||"🍽️")+'</div>')+'<div><div class="match-score">'+(i+1)+'. '+pct+'% '+v7Text("ingredient match","تطابق المكونات")+'</div><h3>'+esc(r.name)+'</h3><p class="match-good"><b>'+v7Text("Available: ","الموجود عندك: ")+'</b>'+esc(x.matched.join(settings.appLanguage==="en"?", ":"، "))+'</p><p class="match-missing"><b>'+v7Text("Missing: ","الناقص: ")+'</b>'+esc(x.missing.length?x.missing.join(settings.appLanguage==="en"?", ":"، "):v7Text("Nothing essential","لا توجد مكونات أساسية ناقصة"))+'</p>'+(assistantMode?'<small>'+x.matched.length+' / '+r.ingredients.length+' '+v7Text("ingredients","مكونات")+'</small>':"")+'<button type="button" data-open="'+r.id+'">'+v7Text("Open recipe","عرض الوصفة")+'</button></div></article>';
 }).join("");
}
findKitchen=function(){
 const raw=$("ingredients").value.trim(),target=$("kitchen-results");
 target.classList.add("match-results");
 if(!raw){target.innerHTML='<div class="note-empty">'+v7Text("Enter at least one ingredient first.","اكتب مكوّنًا واحدًا على الأقل الأول.")+'</div>';return}
 const results=v7MatchIngredients(raw);
 v7RenderMatchCards(target,results,false);
 if(results.length)toast(v7Text(results.length+" matching recipes found","تم العثور على "+results.length+" وصفات مناسبة"));
};
function v7AddAssistantMessage(value,type){
 const node=document.createElement("div");node.className="message "+type;node.textContent=value;$("assistant-messages").appendChild(node);$("assistant-messages").scrollTop=$("assistant-messages").scrollHeight;return node;
}

function v7RenderSimpleRecipeCards(target,list,kind){
 target.innerHTML=list.map(r=>'<article class="assistant-match-card"><b>'+esc(r.name)+'</b><small>'+(kind==="quick"?r.time+" "+v7Text("minutes","دقيقة")+" · ":"")+esc(r.category)+" · "+esc(r.level)+'</small><button type="button" data-open="'+r.id+'">'+v7Text("Open recipe","عرض الوصفة")+'</button></article>').join("");
}

function v7HandleAssistant(value){
 const q=v7Normalize(value), results=v7MatchIngredients(value);
 if(results.length && (detectIngredients(value).length||/رز|ارز|مكرونه|مكرونة|طماطم|بطاطس|بيض|دقيق|pasta|tomato|potato|egg|rice|ingredients/.test(q))){
  v7AddAssistantMessage(v7Text("I compared your ingredients with the saved recipes. Here are the closest matches, from strongest to weakest:","قارنت المكونات اللي كتبتها بكل الوصفات المسجلة. دي أفضل النتائج مرتبة من أعلى تطابق لأقل تطابق:"),"bot");
  const box=document.createElement("div");box.className="assistant-match-list";$("assistant-messages").appendChild(box);v7RenderMatchCards(box,results,true);$("assistant-messages").scrollTop=$("assistant-messages").scrollHeight;return;
 }
 if(/سريع|مستعجل|وقت قليل|quick|under \d+ minutes/.test(q)){
  const quick=recipes.filter(r=>r.time<=20).sort((a,b)=>a.time-b.time);
  v7AddAssistantMessage(v7Text("Here are the quickest recipes in the library:","دي أسرع الوصفات الموجودة في المكتبة:"),"bot");
  const box=document.createElement("div");box.className="assistant-match-list";$("assistant-messages").appendChild(box);
  v7RenderSimpleRecipeCards(box,quick,"quick");return;
 }
 if(/فطور|غداء|عشاء|حلويات|حلو|breakfast|lunch|dinner|dessert/.test(q)){
  const key=/فطور|breakfast/.test(q)?"فطور":/حلويات|حلو|dessert/.test(q)?"حلويات":/عشاء|dinner/.test(q)?"عشاء":"غداء";
  const categoryRecipes=recipes.filter(r=>r.category===key||(settings.appLanguage==="en"&&r.category===(key==="فطور"?"Breakfast":key==="غداء"?"Lunch":key==="حلويات"?"Desserts":"Dinner")));
  if(categoryRecipes.length){v7AddAssistantMessage(v7Text("Here are recipes for that meal:","دي الوصفات المناسبة للوجبة دي:"),"bot");const box=document.createElement("div");box.className="assistant-match-list";$("assistant-messages").appendChild(box);v7RenderSimpleRecipeCards(box,categoryRecipes,"category");return}
 }
 if(/بديل|استبدل|substitute|instead of/.test(q)){
  v7AddAssistantMessage(V7_LEGACY_ASSISTANT_REPLY(value),"bot");return;
 }
 const reply=V7_LEGACY_ASSISTANT_REPLY(value);
 v7AddAssistantMessage(reply,"bot");
}
const oldAssistantForm=$("assistant-form"),newAssistantForm=oldAssistantForm.cloneNode(true);
oldAssistantForm.replaceWith(newAssistantForm);
newAssistantForm.addEventListener("submit",e=>{e.preventDefault();const input=$("assistant-input"),value=input.value.trim();if(!value)return;v7AddAssistantMessage(value,"user");v7HandleAssistant(value);input.value=""});
$("voice-input").addEventListener("click",()=>voiceToField("assistant-input","voice-input"));
$("find-recipes").removeEventListener?.("click",findKitchen);
$("find-recipes").addEventListener("click",findKitchen);
$("ingredients").addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();findKitchen()}});
/* Dedicated notes workspace */
function v7MigrateOldNotes(){
 recipes.forEach(r=>{const old=safeRead("sfa-recipe-note-"+r.id,null);if(old&&(old.note||old.rating)&&!v7Notes.some(n=>n.legacyRecipeId===r.id)){v7Notes.push({id:"legacy-"+r.id,title:v7Text("Notes for ","ملاحظات وصفة ")+r.name,content:old.note||"",recipeId:r.id,category:"وصفات",rating:old.rating||"",pinned:false,createdAt:v7Now(),updatedAt:v7Now(),legacyRecipeId:r.id})}});
 save(v7NotesKey,v7Notes);
}
function v7ResetNoteForm(){ $("note-id").value="";$("note-title").value="";$("note-recipe").value="";$("note-category").value="عام";$("note-rating").value="";$("note-content").value="";localStorage.removeItem("sfa-note-draft")}
function v7RenderNotes(){
 if(!$("notes-list"))return;
 const select=$("note-recipe");select.innerHTML='<option value="">'+v7Text("General note","ملاحظة عامة")+'</option>'+recipes.map(r=>'<option value="'+r.id+'">'+esc(r.name)+'</option>').join("");
 const query=v7Normalize($("notes-search").value),cat=$("notes-filter").value;
 const items=v7Notes.filter(n=>(!cat||n.category===cat)&&(!query||v7Normalize(n.title+" "+n.content).includes(query))).sort((a,b)=>Number(!!b.pinned)-Number(!!a.pinned)||new Date(b.updatedAt)-new Date(a.updatedAt));
 $("notes-list").innerHTML=items.length?items.map(n=>'<article class="note-card" data-note-card="'+esc(n.id)+'"><div class="note-card-head"><div><h3>'+esc(n.title||v7Text("Untitled note","ملاحظة بدون عنوان"))+'</h3><div class="note-meta"><span>'+esc(n.category||"عام")+'</span><span>'+(n.recipeId?(recipes.find(r=>r.id===Number(n.recipeId))?.name||""):"")+'</span><span>'+new Date(n.updatedAt||n.createdAt).toLocaleString(settings.appLanguage==="en"?"en-US":"ar-EG")+'</span></div></div>'+(n.pinned?'<span class="note-pin">★</span>':"")+'</div><p>'+esc(n.content||"")+(n.rating?'\\n'+v7Text("Rating: ","التقييم: ")+n.rating+"/5":"")+'</p><div class="note-card-actions"><button data-note-edit="'+esc(n.id)+'">'+v7Text("Edit","تعديل")+'</button><button data-note-pin="'+esc(n.id)+'">'+(n.pinned?v7Text("Unpin","إلغاء التثبيت"):v7Text("Pin","تثبيت"))+'</button><button data-note-delete="'+esc(n.id)+'">'+v7Text("Delete","حذف")+'</button></div></article>').join(""):'<div class="note-empty">'+v7Text("No notes yet. Create your first note.","لا توجد ملاحظات بعد. اكتب أول ملاحظة ليك.")+'</div>';
}
if($("note-form")){
 v7MigrateOldNotes();v7RenderNotes();

function v7SaveNoteDraft(){
 const draft={id:$("note-id").value,title:$("note-title").value,recipeId:$("note-recipe").value,category:$("note-category").value,rating:$("note-rating").value,content:$("note-content").value};
 localStorage.setItem("sfa-note-draft",JSON.stringify(draft));
}
["note-title","note-recipe","note-category","note-rating","note-content"].forEach(id=>$(id).addEventListener("input",v7SaveNoteDraft));
const v7SavedDraft=safeRead("sfa-note-draft",null);
if(v7SavedDraft&&!$("note-id").value){$("note-title").value=v7SavedDraft.title||"";$("note-recipe").value=v7SavedDraft.recipeId||"";$("note-category").value=v7SavedDraft.category||"عام";$("note-rating").value=v7SavedDraft.rating||"";$("note-content").value=v7SavedDraft.content||""}

 $("note-form").addEventListener("submit",e=>{e.preventDefault();const title=$("note-title").value.trim(),content=$("note-content").value.trim();if(!title&&!content){toast(v7Text("Write a title or note first.","اكتب عنوانًا أو محتوى للملاحظة أولًا."));return}const id=$("note-id").value,now=v7Now(),existing=v7Notes.find(n=>n.id===id);const item={id:id||"note-"+Date.now(),title:title||v7Text("Untitled note","ملاحظة بدون عنوان"),content,recipeId:$("note-recipe").value||null,category:$("note-category").value,rating:$("note-rating").value||"",createdAt:existing?.createdAt||now,updatedAt:now,pinned:existing?.pinned||false};if(existing)Object.assign(existing,item);else v7Notes.unshift(item);save(v7NotesKey,v7Notes);v7ResetNoteForm();v7RenderNotes();toast(v7Text("Note saved on this device","تم حفظ الملاحظة على هذا الجهاز"))});
 $("note-reset").addEventListener("click",v7ResetNoteForm);
 $("notes-search").addEventListener("input",v7RenderNotes);$("notes-filter").addEventListener("change",v7RenderNotes);
 $("notes-list").addEventListener("click",e=>{
  const edit=e.target.closest("[data-note-edit]"),pin=e.target.closest("[data-note-pin]"),del=e.target.closest("[data-note-delete]");
  if(edit){const n=v7Notes.find(x=>x.id===edit.dataset.noteEdit);if(!n)return;$("note-id").value=n.id;$("note-title").value=n.title;$("note-content").value=n.content;$("note-recipe").value=n.recipeId||"";$("note-category").value=n.category||"عام";$("note-rating").value=n.rating||"";$("note-title").focus();return}
  if(pin){const n=v7Notes.find(x=>x.id===pin.dataset.notePin);if(n){n.pinned=!n.pinned;n.updatedAt=v7Now();save(v7NotesKey,v7Notes);v7RenderNotes()}return}
  if(del){v7Notes=v7Notes.filter(x=>x.id!==del.dataset.noteDelete);save(v7NotesKey,v7Notes);v7RenderNotes();toast(v7Text("Note deleted","تم حذف الملاحظة"))}
 });
}
/* Remove the old oversized notes/rating panel from every recipe page, keep optional cook mode. */
renderRecipePage=function(r){
 V7_ORIGINAL_RECIPE_RENDER(r);
 const detail=$("recipe-page").querySelector(".recipe-detail-page");
 if(detail&&!detail.querySelector(".v7-discovery-links")){
  const q=encodeURIComponent(r.name+" recipe");
  const ingredientsQ=encodeURIComponent(r.ingredients.join(" "));
  const related=recipes.filter(x=>x.id!==r.id&&x.category===r.category).slice(0,3);
  const links=[
   ["▶ "+v7Text("Video tutorials","فيديوهات شرح"),"https://www.youtube.com/results?search_query="+q],
   ["🥕 "+v7Text("Ingredient guide","معلومات عن المكونات"),"https://www.google.com/search?q="+ingredientsQ+" ingredients guide"],
   ["♻ "+v7Text("Ingredient substitutions","بدائل المكونات"),"https://www.google.com/search?q="+q+" ingredient substitutions"],
   ["🍳 "+v7Text("Cooking techniques","تقنيات الطهي"),"https://www.google.com/search?q="+q+" cooking techniques"],
   ["🥗 "+v7Text("Side dishes","أطباق جانبية"),"https://www.google.com/search?q="+q+" side dishes"]
  ];
  const relatedHtml=related.length?'<div class="related-recipe-links"><b>'+v7Text("Similar recipes in this app","وصفات مشابهة داخل التطبيق")+'</b>'+related.map(x=>'<button type="button" data-open="'+x.id+'">'+esc(x.name)+' ←</button>').join("")+'</div>':"";
  detail.insertAdjacentHTML("beforeend",'<section class="content-panel v7-discovery-links"><h2>'+v7Text("Explore more about this recipe","اكتشف المزيد عن الوصفة")+'</h2><p class="muted">'+v7Text("Useful learning links and related ideas","روابط مفيدة للتعلم وأفكار مرتبطة بالوصفة")+'</p><div class="source-links">'+links.map(x=>'<a href="'+esc(x[1])+'" target="_blank" rel="noopener noreferrer">'+esc(x[0])+' ↗</a>').join("")+'</div>'+relatedHtml+'</section>');
 }

 if(detail)detail.querySelectorAll(".personal-recipe-note").forEach(n=>n.remove());
 const mode=$("cook-mode");
 if(mode)mode.innerHTML='<div class="cook-mode-top"><span class="cook-mode-kicker">👨‍🍳 '+v7Text("Cooking mode","وضع الطبخ التفاعلي")+'</span><button id="cook-show-full" class="cook-small-btn">'+v7Text("Show full recipe","عرض الوصفة كاملة")+'</button></div><div class="cook-step-card"><small id="cook-progress"></small><p id="cook-step-text"></p></div><div class="cook-controls"><button id="cook-prev">'+v7Text("Previous","السابق")+'</button><button id="cook-next">'+v7Text("Next","التالي")+'</button><button id="cook-speak">🔊 '+v7Text("Read step","اقرأ الخطوة")+'</button><button id="cook-repeat">↻ '+v7Text("Repeat","إعادة")+'</button></div><div class="cook-voice-row"><button id="cook-voice" class="outline-btn">🎙️ '+v7Text("Voice commands","الأوامر الصوتية")+'</button><span id="cook-voice-status">'+v7Text("Say: next, previous, repeat step","قل: التالي، السابق، كرر الخطوة")+'</span></div><div class="cook-tools"><label>'+v7Text("Step timer (minutes)","مؤقت الخطوة (دقائق)")+' <input id="step-timer-minutes" type="number" min="1" max="180" placeholder="'+v7Text("Optional","اختياري")+'"></label><button id="start-step-timer" class="outline-btn">'+v7Text("Start timer","ابدأ المؤقت")+'</button><b id="step-timer-display"></b><button id="cook-shopping" class="outline-btn">🛒 '+v7Text("Shopping list","قائمة التسوق")+'</button></div>';
 const saved=safeRead("sfa-cook-step-"+r.id,0);cookStep=Math.max(0,Math.min(r.steps.length-1,Number(saved)||0));
};
$("recipe-page").addEventListener("click",e=>{
 if(e.target.id==="cook-repeat")speakCurrentStep();
 if(e.target.id==="cook-show-full")showFullRecipe();
 if(e.target.id==="cook-voice")startCookVoice();
 if(e.target.id==="cook-shopping")createShoppingList();
 if(e.target.id==="start-step-timer")startStepTimer();
});
/* Theme settings: a selectable palette and a redesigned charcoal-green dark mode. */
function v7HexRgb(hex){
 const raw=String(hex||"").replace("#","");
 if(!/^[0-9a-f]{6}$/i.test(raw))return null;
 return [0,2,4].map(i=>parseInt(raw.slice(i,i+2),16)/255).map(v=>v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2.4));
}
function v7ContrastRatio(a,b){
 const x=v7HexRgb(a),y=v7HexRgb(b);if(!x||!y)return 0;
 const lum=c=>.2126*c[0]+.7152*c[1]+.0722*c[2];
 const l1=lum(x),l2=lum(y);return (Math.max(l1,l2)+.05)/(Math.min(l1,l2)+.05);
}
function v7EnsureReadableColors(){
 const bg=settings.appBackground||(settings.dark?"#17243b":"#ffffff");
 const chosen=settings.mainTextColor||"#202b26";
 if(v7ContrastRatio(bg,chosen)<4.5){
  const dark="#17243b",light="#f4f5f7";
  settings.mainTextColor=v7ContrastRatio(bg,dark)>=v7ContrastRatio(bg,light)?dark:light;
 }
}
function applySettings(){
 v7EnsureReadableColors();
 document.body.classList.toggle("dark-theme",!!settings.dark);
 document.body.classList.toggle("reduce-motion",!!settings.reduceMotion);
 document.body.dataset.font=settings.fontSize||"normal";
 document.body.dataset.accent=settings.accentPalette||"forest";
 document.body.style.setProperty("--user-app-bg",settings.appBackground||"");
 document.body.style.setProperty("--user-main-text",settings.mainTextColor||"");
 if($("dark-mode"))$("dark-mode").checked=!!settings.dark;
 if($("reduce-motion"))$("reduce-motion").checked=!!settings.reduceMotion;
 if($("font-size"))$("font-size").value=settings.fontSize||"normal";
 if($("sound-effects"))$("sound-effects").checked=settings.sound!==false;
 if($("voice-language"))$("voice-language").value=settings.voiceLanguage||"ar-EG";
 if($("accent-palette"))$("accent-palette").value=settings.accentPalette||"forest";
 document.querySelectorAll(".color-swatch").forEach(b=>{const selected=b.dataset.colorType==="background"?settings.appBackground:settings.mainTextColor;b.classList.toggle("selected",!!selected&&b.dataset.color===selected)});
}
if($("accent-palette"))$("accent-palette").addEventListener("change",e=>{settings.accentPalette=e.target.value;saveSettings();toast(v7Text("Theme color updated","تم تغيير لون التطبيق"))});
/* Header language picker. Keep the existing settings selector synchronized. */
function v7UpdateHeaderLanguage(){if($("language-current"))$("language-current").textContent=settings.appLanguage==="en"?"ENG":"عربي"}
$("language-toggle").addEventListener("click",()=>{const menu=$("language-menu"),open=menu.hidden;menu.hidden=!open;$("language-toggle").setAttribute("aria-expanded",String(open))});
$("language-menu").addEventListener("click",e=>{const b=e.target.closest("[data-language]");if(!b)return;settings.appLanguage=b.dataset.language;save("sfa-settings",settings);$("app-language").value=settings.appLanguage;applyAppLanguage();applySettings();v7UpdateHeaderLanguage();$("language-menu").hidden=true;$("language-toggle").setAttribute("aria-expanded","false");v7RenderNotes();toast(v7Text("Language changed","تم تغيير اللغة"))});
document.addEventListener("click",e=>{if(!e.target.closest(".language-control")){$("language-menu").hidden=true;$("language-toggle").setAttribute("aria-expanded","false")}});
const oldLanguageSelect=$("app-language");
oldLanguageSelect.addEventListener("change",e=>{settings.appLanguage=e.target.value;save("sfa-settings",settings);v7UpdateHeaderLanguage();v7RenderNotes()});
/* Global voice navigation. Browser microphone access starts only after a deliberate tap. */
let v7GlobalRecognition=null;
function v7StopGlobalVoice(){if(v7GlobalRecognition){try{v7GlobalRecognition.stop()}catch{}v7GlobalRecognition=null}const b=$("global-voice");if(b){b.classList.remove("recording");$("global-voice-label").textContent=v7Text("Speak","تحدث")}}
function v7RunVoiceCommand(spoken){
 let q=v7Normalize(spoken).replace(/يا مساعد|hey assistant|hello assistant|مساعد الطعام الذكي/g,"").trim();
 if(/افتح|ادخل|روح|اذهب|open|go to|show/.test(q)){
  if(/مفضله|المفضله|favorites/.test(q)){renderFavorites();$("favorites-dialog").showModal();return v7Text("Opening favorites","بفتح المفضلة")}
  if(/اعدادات|الاعدادات|settings/.test(q)){location.hash="settings";showView("settings");return v7Text("Opening settings","بفتح الإعدادات")}
  if(/ملاحظات|ملاحظاتي|notes/.test(q)){location.hash="notes";showView("notes");return v7Text("Opening notes","بفتح ملاحظاتي")}
  if(/مطبخي|مطبخ|kitchen/.test(q)){location.hash="kitchen";showView("kitchen");return v7Text("Opening What's in my kitchen","بفتح ماذا في مطبخي")}
  if(/وصفات|recipes/.test(q)){location.hash="recipes";showView("recipes");return v7Text("Opening recipes","بفتح الوصفات")}
  if(/مخطط|وجبات|planner|meal plan/.test(q)){location.hash="planner";showView("planner");return v7Text("Opening meal planner","بفتح مخطط الوجبات")}
  if(/الرئيسيه|home/.test(q)){location.hash="home";showView("home");return v7Text("Opening home","بفتح الرئيسية")}
  const found=recipes.find(r=>v7Normalize(r.name).includes(q.replace(/افتح|ادخل|روح|اذهب|open|go to|show/g,"").trim())||q.includes(v7Normalize(r.name)));
  if(found){openRecipe(found.id);return v7Text("Opening "+found.name,"بفتح وصفة "+found.name)}
 }
 $("assistant-input").value=spoken;
 if(!$("assistant-popover").hidden){}else $("assistant-popover").hidden=false;
 $("assistant-form").requestSubmit();
 return v7Text("I sent that to the food assistant","حوّلت طلبك للمساعد الذكي");
}
function v7StartGlobalVoice(){
 const Recognition=window.SpeechRecognition||window.webkitSpeechRecognition;
 if(!Recognition){toast(v7Text("Voice recognition is not supported in this browser. Try Chrome on HTTPS.","التعرف على الصوت غير مدعوم في المتصفح ده. جرّب Chrome وافتح التطبيق عبر HTTPS."));return}
 if(v7GlobalRecognition){v7StopGlobalVoice();return}
 try{
  v7GlobalRecognition=new Recognition();v7GlobalRecognition.lang=settings.appLanguage==="en"?"en-US":(settings.voiceLanguage||"ar-EG");v7GlobalRecognition.continuous=true;v7GlobalRecognition.interimResults=false;
  v7GlobalRecognition.onresult=e=>{const heard=e.results[e.results.length-1][0].transcript;const reply=v7RunVoiceCommand(heard);toast(heard+" — "+reply)};
  v7GlobalRecognition.onerror=e=>{toast(e.error==="not-allowed"?v7Text("Allow microphone access in browser settings.","اسمح باستخدام الميكروفون من إعدادات المتصفح."):v7Text("Voice recognition stopped.","توقف التعرف على الصوت."));v7StopGlobalVoice()};
  v7GlobalRecognition.onend=()=>{if(v7GlobalRecognition){v7GlobalRecognition=null;$("global-voice").classList.remove("recording");$("global-voice-label").textContent=v7Text("Speak","تحدث")}};
  v7GlobalRecognition.start();$("global-voice").classList.add("recording");$("global-voice-label").textContent=v7Text("Listening…","بيسمعك…");toast(v7Text("Listening. Say a command or start with “Hey assistant”.","بدأ الاستماع. قل الأمر أو ابدأ بـ يا مساعد."));
 }catch{v7StopGlobalVoice();toast(v7Text("Could not start the microphone.","تعذر تشغيل الميكروفون."))}
}
$("global-voice").addEventListener("click",v7StartGlobalVoice);

/* Include the dedicated notes collection in portable backups. */
const v7ExportButton=$("export-data"),v7ExportClone=v7ExportButton.cloneNode(true);v7ExportButton.replaceWith(v7ExportClone);
v7ExportClone.addEventListener("click",()=>{
 const blob=new Blob([JSON.stringify({favorites:favorites,plans:plans,settings:settings,notes:v7Notes,version:7},null,2)],{type:"application/json"});
 const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="smart-food-assistant-backup.json";a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
});
const v7ImportInput=$("import-data"),v7ImportClone=v7ImportInput.cloneNode(true);v7ImportInput.replaceWith(v7ImportClone);
v7ImportClone.addEventListener("change",async e=>{
 const file=e.target.files?.[0];if(!file)return;
 try{
  const d=JSON.parse(await file.text());
  if(!d||typeof d!=="object")throw new Error("invalid backup");
  favorites=Array.isArray(d.favorites)?d.favorites:favorites;
  plans=Array.isArray(d.plans)?d.plans:plans;
  settings=Object.assign(settings,d.settings||{});
  if(Array.isArray(d.notes))v7Notes=d.notes;
  save("sfa-favorites",favorites);save("sfa-meal-plan",plans);save("sfa-settings",settings);save(v7NotesKey,v7Notes);
  applySettings();if(settings.appLanguage)applyAppLanguage();v7UpdateHeaderLanguage();renderFavorites();renderHome();renderPlanner();renderRecipes();v7RenderNotes();
  toast(v7Text("Backup restored successfully","تم استيراد النسخة الاحتياطية بنجاح"));
 }catch(err){toast(v7Text("This backup file is invalid","ملف النسخة الاحتياطية غير صالح"))}
 e.target.value="";
});
Object.assign(EN_TEXT,{
 "مساعد الطعام الذكي":"Smart Food Assistant","تقييم الوصفة (اختياري)":"Recipe rating (optional)","بدون تقييم":"Not rated","ملاحظاتي":"My notes","عربي":"Arabic","العربية":"Arabic","تحدث":"Speak",
 "اكتشف وصفات متنوعة، واستفد من المكونات الموجودة عندك، ونظّم وجبات الأسبوع بسهولة.":"Discover recipes, make use of the ingredients you have and organize your weekly meals with ease.",
 "✦ وصفات جديدة كل يوم":"✦ New recipes every day","✦ أفكار ذكية من مكونات مطبخك":"✦ Smart ideas from your kitchen ingredients","✦ مقادير مضبوطة لكل أفراد الأسرة":"✦ Portions for the whole family","✦ خطّط وجبات أسبوعك بسهولة":"✦ Plan your weekly meals with ease",
 "اكتشف وصفة جديدة كل يوم":"Discover a new recipe every day","أفكار متنوعة بمقادير واضحة وخطوات مفصلة":"Fresh ideas with clear quantities and detailed steps","ماذا يوجد في مطبخك؟":"What's in your kitchen?","حوّل المكونات المتاحة إلى وجبة لذيذة":"Turn available ingredients into a tasty meal","اضبط عدد الحصص بسهولة":"Adjust servings easily","المقادير تتغير تلقائيًا حسب عدد الأشخاص":"Quantities adjust automatically based on servings",
 "خطّط أسبوعك":"Plan your week","🎙️ أدخل المكونات بالصوت":"🎙️ Enter ingredients by voice","السبت":"Saturday","الأحد":"Sunday","الاثنين":"Monday","الثلاثاء":"Tuesday","الأربعاء":"Wednesday","الخميس":"Thursday","الجمعة":"Friday","عشاء":"Dinner","تحلية":"Dessert",
 "🎨 المظهر والتصميم":"🎨 Appearance & design","لوحة داكنة جديدة بدرجات أخضر فحمي":"A redesigned charcoal-green dark palette","لون التطبيق":"Accent color","اختر اللون الأساسي الذي يظهر في الأزرار والعناصر":"Choose the accent color used for buttons and highlights","أخضر الغابة":"Forest green","أزرق المحيط":"Ocean blue","موف هادئ":"Soft plum","طوبي دافئ":"Warm terracotta","تركواز":"Teal","وردي":"Rose","ذهبي":"Amber","تكبير النصوص":"Increase text size","🔊 الصوت واللغة":"🔊 Sound & language","العربية المصرية":"Egyptian Arabic","💾 البيانات والخصوصية":"💾 Data & privacy","ℹ️ عن التطبيق":"ℹ️ About the app","الإصدار التجريبي 0.4":"Preview version 0.4","مساحتك الخاصة":"Your personal space","احفظ أفكارك وتعديلاتك وملاحظات المطبخ في مكان واحد.":"Keep your ideas, recipe adjustments and kitchen notes in one place.","عنوان الملاحظة":"Note title","الوصفة المرتبطة":"Related recipe","ملاحظة عامة":"General note","التصنيف":"Category","عام":"General","وصفات":"Recipes","مكونات":"Ingredients","مكونات ومشتريات":"Ingredients & shopping","أفكار وتجارب":"Ideas & experiments","المحتوى":"Content","حفظ الملاحظة":"Save note","ملاحظة جديدة":"New note","يتم الحفظ على هذا الجهاز تلقائيًا عند الضغط على حفظ. صدّر نسخة احتياطية للاحتفاظ بها عند تغيير الجهاز.":"Notes are saved on this device when you press Save. Export a backup before changing devices.","كل التصنيفات":"All categories","→ الرجوع للوصفات":"→ Back to recipes","🍃 مساعد الطعام الذكي":"🍃 Smart Food Assistant","بياناتك محفوظة محليًا على جهازك.":"Your data is stored locally on this device.","قائمتك الخاصة":"Your personal list","اكتب مكوناتك أو اسأل عن وصفة":"Enter ingredients or ask about a recipe"
});
Object.assign(EN_TEXT,{"عام":"General","وصفات":"Recipes","مكونات":"Ingredients","مكونات ومشتريات":"Ingredients & shopping","أفكار":"Ideas","ملاحظة عامة":"General note","ملاحظة بدون عنوان":"Untitled note","تحدث":"Speak","بيسمعك…":"Listening…","مساحة خاصة":"Private space","مكونات متاحة":"Available ingredients"});

/* Voice commands can be handed to the assistant from the global microphone. */
const priorHashHandler=window.onhashchange;
window.addEventListener("hashchange",()=>{if(location.hash==="#notes")v7RenderNotes()});
/* Expand the English dictionary for the newly added interface and sync the header. */
Object.assign(EN_TEXT,{
 "ملاحظاتي":"My notes","العربية":"Arabic","الاستماع الآن…":"Listening now…","مساحتك الخاصة":"Your personal space","احفظ أفكارك وتعديلاتك وملاحظات المطبخ في مكان واحد.":"Save your ideas, recipe adjustments and kitchen notes in one place.","عنوان الملاحظة":"Note title","الوصفة المرتبطة":"Related recipe","ملاحظة عامة":"General note","التصنيف":"Category","مكونات ومشتريات":"Ingredients & shopping","أفكار وتجارب":"Ideas & experiments","المحتوى":"Content","اكتب ملاحظتك هنا...":"Write your note here...","حفظ الملاحظة":"Save note","ملاحظة جديدة":"New note","ابحث في ملاحظاتك...":"Search your notes...","كل التصنيفات":"All categories","لون التطبيق":"App accent color","اختر اللون الأساسي الذي يظهر في الأزرار والعناصر":"Choose the main color used for buttons and highlights","أخضر الغابة":"Forest green","أزرق المحيط":"Ocean blue","موف هادئ":"Soft plum","طوبي دافئ":"Warm terracotta","تركواز":"Teal","وردي":"Rose","ذهبي":"Amber","تحدث":"Speak","الاستماع":"Listening","التحكم الصوتي":"Voice control"
});
v7UpdateHeaderLanguage();
if(settings.appLanguage==="en")applyAppLanguage();
if(currentRecipe&&location.hash.startsWith("#recipe/"))renderRecipePage(currentRecipe);
if(location.hash==="#notes")showView("notes");

/* Responsive navigation: direction follows the selected language. */
(function(){
 const toggle=$("mobile-menu-toggle"),drawer=$("mobile-drawer");
 if(!toggle||!drawer)return;
 const close=()=>{document.body.classList.remove("mobile-menu-open");toggle.setAttribute("aria-expanded","false");toggle.setAttribute("aria-label",v7Text("Open menu","فتح القائمة"))};
 toggle.addEventListener("click",()=>{const opening=!document.body.classList.contains("mobile-menu-open");document.body.classList.toggle("mobile-menu-open",opening);toggle.setAttribute("aria-expanded",String(opening));toggle.setAttribute("aria-label",opening?v7Text("Close menu","إغلاق القائمة"):v7Text("Open menu","فتح القائمة"))});
 drawer.addEventListener("click",e=>{if(e.target.closest("[data-view]"))close();if(e.target.closest("#open-favorites"))close()});
 document.addEventListener("keydown",e=>{if(e.key==="Escape")close()});
 document.addEventListener("click",e=>{if(document.body.classList.contains("mobile-menu-open")&&!e.target.closest("#mobile-drawer")&&!e.target.closest("#mobile-menu-toggle"))close()});
 window.addEventListener("resize",()=>{if(window.innerWidth>850)close()});
})();
document.addEventListener("click",e=>{
 const swatch=e.target.closest(".color-swatch");if(!swatch)return;
 if(swatch.dataset.colorType==="background")settings.appBackground=swatch.dataset.color;
 if(swatch.dataset.colorType==="text")settings.mainTextColor=swatch.dataset.color;
 v7EnsureReadableColors();
 saveSettings();toast(v7Text("Color updated","تم تحديث اللون"));
});
Object.assign(EN_TEXT,{
 "افتح الوصفة":"Open recipe","لا توجد كلمات مطابقة، جرّب كلمة أخرى":"No matching words found. Try another word.",
 "لا توجد وصفات مطابقة. جرّب كلمة بحث أخرى.":"No matching recipes. Try another search term.",
 "لم أجد وصفة مناسبة في المكتبة الحالية. جرّب مكونات أخرى.":"No suitable recipe found in the current library. Try other ingredients.",
 "لم أجد وصفات مطابقة في مكتبة التطبيق الحالية. جرّب إضافة مكونات أخرى.":"No matching recipes were found in the current library. Try adding other ingredients.",
 "الإعدادات":"Settings","المفضلة":"Favorites","فتح المفضلة":"Open favorites","اختيار اللغة":"Choose language","إغلاق القائمة":"Close menu","فتح القائمة":"Open menu",
 "خلفية التطبيق بالكامل":"App background","اختار لون الخلفية الذي يظهر في كل صفحات التطبيق":"Choose the background color used throughout the app",
 "لون النص الأساسي":"Main text color","اختار لون النصوص الرئيسية في التطبيق":"Choose the main text color used throughout the app",
 "لون العناصر والأزرار":"Accent color","اللون المميز للأزرار والعناصر التفاعلية":"The accent color used for buttons and interactive elements",
 "تشغيل أو إيقاف الوضع الداكن المستقل":"Turn the separate dark mode on or off",
 "المظهر والألوان":"Appearance & colors","تم تحديث اللون":"Color updated","تم تغيير اللون":"Color updated",
 "الوضع الداكن":"Dark mode","اللغة":"Language","مخطط الوجبات":"Meal planner","وصفاتي":"My recipes",
 "عرض كل الوصفات ←":"View all recipes →","اكتشف الوصفة":"Open recipe","لا توجد كلمات مطابقة، جرّب كلمة أخرى":"No matching words found. Try another word."
});
v7UpdateHeaderLanguage();
applySettings();


Object.assign(EN_TEXT,{
 "كل الوصفات":"All recipes","تصفح مكتبة الوصفات بالكامل":"Browse the complete recipe library","وصفة":"recipes","وصفات":"recipes",
 "أكلات رئيسية":"Main dishes","مأكولات بحرية":"Seafood","دجاج ولحوم":"Chicken & meat","مشويات":"Grills","شوربات":"Soups","سلطات ومقبلات":"Salads & appetizers","سندوتشات":"Sandwiches","فطور":"Breakfast","أرز ومكرونة":"Rice & pasta","معجنات ومخبوزات":"Pastries & baked goods","حلويات":"Desserts","مشروبات":"Drinks","وجبات سريعة":"Quick meals","أكلات صحية":"Healthy food","وجبات اقتصادية":"Budget meals","أكلات متنوعة":"More dishes",
 "أطباق مشبعة للغداء والعشاء":"Hearty lunch and dinner dishes","أسماك وروبيان ووصفات البحر":"Fish, shrimp and seafood recipes","وصفات الدجاج واللحوم":"Chicken and meat recipes","أفكار المشويات والتتبيلات":"Grilled dishes and marinades","شوربات دافئة وخفيفة":"Warm and light soups","سلطات ومقبلات لكل الوجبات":"Salads and starters for every meal","سندوتشات سهلة وسريعة":"Easy and quick sandwiches","أفكار لبداية يوم لذيذة":"Tasty ideas to start the day","أطباق الأرز والمكرونة":"Rice and pasta dishes","مخبوزات وفطائر منزلية":"Homemade pastries and bakes","حلويات ومذاقات حلوة":"Sweet treats and desserts","مشروبات باردة وساخنة":"Hot and cold drinks","وجبات عملية في وقت قصير":"Practical meals in less time","اختيارات خفيفة ومتوازنة":"Lighter and balanced choices","وصفات بمكونات بسيطة وتكلفة مناسبة":"Simple recipes with budget-friendly ingredients","أفكار ووصفات من مطابخ مختلفة":"Ideas from different cuisines",
 "فلترة الوصفات":"Recipe filters","نوع الوجبة":"Meal","كل الوجبات":"All meals","فطور":"Breakfast","غداء":"Lunch","عشاء":"Dinner","سناك":"Snack","وقت التحضير":"Preparation time","كل الأوقات":"Any time","15 دقيقة أو أقل":"15 minutes or less","من 16 إلى 30 دقيقة":"16–30 minutes","من 31 إلى 60 دقيقة":"31–60 minutes","أكثر من ساعة":"Over 60 minutes","مستوى الصعوبة":"Difficulty","كل المستويات":"All levels","سهل":"Easy","متوسط":"Medium","صعب":"Hard","نوع الوصفة":"Recipe type","كل الأنواع":"All types","صحية":"Healthy","نباتية":"Vegetarian","سريعة":"Quick","حلو":"Sweet","التكلفة":"Cost","كل التكاليف":"All costs","اقتصادية":"Budget-friendly","متوسطة":"Moderate","إلغاء الفلاتر":"Reset filters",
 "لا توجد وصفات مطابقة للاختيارات دي. جرّب تغيير البحث أو الفلاتر.":"No recipes match these filters. Try changing your search or filters.",
 "أطباق مشبعة للغداء والعشاء":"Hearty lunch and dinner dishes"
});

renderRecipes();renderHomeCategories();applyAppLanguage();
