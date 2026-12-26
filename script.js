/* =========================================
   BLOOM — SHARED WEBSITE INTERACTIONS
   English / Arabic • Menu filters • Favourites
   Motion • Mobile navigation • Page transitions
========================================= */

(() => {
    "use strict";

    const STORAGE_KEYS = {
        language: "bloomLanguage",
        favourites: "bloomFavourites",
        entered: "bloomEntered"
    };

    const translations = {
        en: {
            announcement: "A LITTLE HAPPINESS IN EVERY CUP",
            brandHomeLabel: "BLOOM Café home", welcomeLabel: "Welcome to BLOOM", mainNavigation: "Main navigation", navOpen: "Open navigation", navClose: "Close navigation", filterMenuLabel: "Filter menu",
            heroImageAlt: "Warm, flower-filled café interior with coffee and desserts", locationArtLabel: "Decorative BLOOM café location illustration", aboutImageAlt: "Welcoming café interior", coffeeImageAlt: "Freshly prepared coffee",
            announcementSecond: "FRESHLY MADE, WITH LOVE",
            navHome: "Home", navMenu: "Our Menu", navAbout: "About Us", navContact: "Contact", navLocation: "Location",
            splashTag: "A LITTLE PLACE TO FEEL GOOD",
            splashCopy: "Coffee, flowers, sweet moments — all in one lovely place.",
            enterBloom: "STEP INTO BLOOM", splashBottom: "MADE WITH LOVE, ALWAYS",
            heroEyebrow: "YOUR NEW HAPPY PLACE", heroLineOne: "Good days", heroLineTwo: "start with", heroAccent: "good taste.",
            heroDescription: "Coffee dates, sweet escapes and little moments worth remembering. Welcome to your happy place.",
            exploreMenu: "EXPLORE OUR MENU", discoverUs: "Get to know us", heroNote: "FRESHLY BREWED. ALWAYS BLOOMING.",
            photoCaption: "YOUR LITTLE CORNER OF HAPPINESS", stickerMade: "MADE", stickerWith: "WITH", heroBottom: "A MOMENT TO YOURSELF",
            marqueeCoffee: "GOOD COFFEE", marqueeBakes: "FRESH BAKES", marqueeSweet: "SWEET MOMENTS", marqueeHappy: "HAPPY HEARTS",
            introKicker: "A LITTLE INTRODUCTION", introLineOne: "Not just a café.", introAccent: "It's a little feeling.",
            introDescription: "A place to slow down, catch up, treat yourself and make ordinary days feel extraordinary. That's the BLOOM kind of happiness.",
            menuTopline: "01 — THE GOOD STUFF", menuToplineRight: "MADE TO MAKE YOU SMILE", menuKicker: "A LITTLE SOMETHING DELICIOUS",
            menuHeadingOne: "A menu full of", menuHeadingAccent: "love.",
            menuDescription: "From your morning pick-me-up to your afternoon sweet treat, there's always something worth falling for.",
            badgeBestseller: "BEST SELLER", badgeClassic: "THE CLASSIC", badgePopular: "BLOOM FAVOURITE", badgeSweet: "A LITTLE INDULGENCE", badgeOven: "FRESH FROM THE OVEN", badgeFresh: "FRESH & LOVELY",
            categoryHot: "HOT COFFEE", categoryCold: "COLD DRINKS", categoryDessert: "DESSERTS", categoryFood: "FROM OUR KITCHEN", categoryBakery: "BAKERY",
            itemIcedLatte: "Iced Latte", descIcedLatte: "Espresso, silky milk and a little everyday magic.",
            itemCappuccino: "Cappuccino", descCappuccino: "Rich espresso under a cloud of soft milk foam.",
            itemChocolateCake: "Chocolate Cake", descChocolateCake: "Deep chocolate layers made for your sweetest mood.",
            itemCheesecake: "Lotus Cheesecake", descCheesecake: "Velvety cheesecake with a buttery biscuit crunch.",
            itemCroissant: "Butter Croissant", descCroissant: "Golden, flaky layers with a buttery heart.",
            itemAvocadoToast: "Avocado Toast", descAvocadoToast: "Creamy avocado, fresh herbs and crisp sourdough.",
            madeFresh: "MADE FRESH DAILY", madeWithLove: "MADE WITH LOVE", bakedFresh: "BAKED FRESH",
            fullMenuPrompt: "There's so much more waiting for you.", viewFullMenu: "VIEW THE FULL MENU",
            aboutStamp: "A PLACE<br>TO BLOOM ✿", aboutKicker: "02 — OUR LITTLE WORLD",
            aboutHeading: "We believe in the magic of little things.",
            aboutParagraphOne: "At BLOOM, a great cup of coffee can change your day, a lovely dessert can make you smile, and the right atmosphere can turn a simple visit into a beautiful memory.",
            aboutParagraphTwo: "Every detail is chosen with care. Every visit is a little chance to pause, breathe and bloom.",
            comeSayHello: "COME SAY HELLO", aboutSignature: "See you at BLOOM ♡",
            experienceKicker: "THE BLOOM EXPERIENCE", experienceHeadingOne: "Little things.", experienceHeadingAccent: "Big joy.",
            experienceCoffeeTitle: "Good Coffee", experienceCoffeeText: "Made fresh, just the way you love it.",
            experienceBakesTitle: "Fresh Bakes", experienceBakesText: "Golden, warm and made to be enjoyed.",
            experienceMoodTitle: "A Lovely Mood", experienceMoodText: "A warm little place to make lovely memories.",
            contactKicker: "03 — SAY HELLO", contactHeadingOne: "We'd love to", contactHeadingAccent: "hear from you.",
            contactDescription: "Have a question or just want to say hello? We would be so happy to hear from you.",
            contactEmailLabel: "DROP A LINE", contactEmailTitle: "Email Us", contactPhoneLabel: "GIVE US A CALL", contactPhoneTitle: "Say Hello",
            contactHoursLabel: "WHEN TO VISIT", contactHoursTitle: "Opening Hours", contactHoursText: "Every day · 10 AM – 12 AM",
            locationKicker: "04 — COME FIND US", locationHeadingOne: "Your happy place", locationHeadingAccent: "is waiting.",
            locationDescription: "Come in, get comfortable and enjoy your moment. We can't wait to welcome you to BLOOM.",
            addressLabel: "OUR LOCATION", addressPlaceholder: "Add your café address here", locationArtCaption: "A LITTLE PLACE FULL OF HAPPINESS",
            finalKicker: "ONE LAST LITTLE THING...", finalHeadingOne: "Make room for", finalHeadingAccent: "a little happiness.", finalButton: "FIND YOUR FAVOURITE",
            footerDescription: "Good coffee. Sweet moments.<br>Beautiful little memories.", footerMade: "Made with ♡", footerExplore: "EXPLORE",
            footerSayHello: "SAY HELLO", footerAddress: "Your café address here", footerFollow: "FOLLOW THE GOODNESS", footerBottom: "MADE FOR THE LOVE OF GOOD THINGS ✿",
            menuPageKicker: "A LITTLE SOMETHING FOR EVERY MOOD", menuPageHeadingOne: "Made with love.", menuPageHeadingAccent: "Picked by you.",
            menuPageDescription: "Find your new favourite sip, a sweet little treat, or something lovely from our kitchen.", browseMenu: "BROWSE THE MENU",
            stampFresh: "FRESH", stampDaily: "DAILY", fullMenuTopline: "THE BLOOM MENU", fullMenuToplineRight: "SOMETHING GOOD IS WAITING",
            fullMenuKicker: "MADE FRESH, JUST FOR YOU", fullMenuHeadingOne: "A little bit of", fullMenuHeadingAccent: "everything.",
            fullMenuDescription: "Take your time, explore all the lovely things, and find the treat that feels just right.",
            filterAll: "Everything", filterHot: "Hot Coffee", filterCold: "Cold Drinks", filterDesserts: "Desserts", filterFood: "Food & Bakery", filterFavorites: "My Favourites",
            emptyFavoritesTitle: "Your favourites will bloom here.", emptyFavoritesText: "Tap the little heart on anything you love and it will be saved here.",
            menuBottomNote: "SOMETHING DELICIOUS IS ALWAYS WAITING FOR YOU.", menuClosingText: "Found something lovely? We can't wait to see you.", visitBloom: "COME SAY HELLO",
            favoriteAdd: "Add to favourites", favoriteRemove: "Remove from favourites",
            categoryLabel: "Category", pageHomeTitle: "BLOOM Café | A Little Taste of Happiness", pageMenuTitle: "Our Menu | BLOOM Café",
            itemEspresso: "Espresso", descEspresso: "A short, bold shot with a beautiful crema.",
            itemFlatWhite: "Flat White", descFlatWhite: "Smooth espresso blended with silky microfoam.",
            itemCaramelLatte: "Caramel Latte", descCaramelLatte: "Espresso, warm milk and a swirl of caramel.",
            itemMocha: "Classic Mocha", descMocha: "Coffee and chocolate in one cosy cup.",
            itemHotChocolate: "Hot Chocolate", descHotChocolate: "Velvety chocolate topped with soft foam.",
            itemIcedAmericano: "Iced Americano", descIcedAmericano: "A refreshing espresso over ice, bright and bold.",
            itemColdBrew: "Slow Cold Brew", descColdBrew: "Slow-steeped coffee with a naturally smooth finish.",
            itemIcedMatcha: "Iced Matcha Latte", descIcedMatcha: "Earthy matcha and chilled milk over ice.",
            itemStrawberryCooler: "Strawberry Cooler", descStrawberryCooler: "A fruity, sparkling little afternoon escape.",
            itemLemonMint: "Lemon Mint", descLemonMint: "Fresh lemon, cool mint and a bright citrus finish.",
            itemBrownie: "Fudgy Brownie", descBrownie: "A rich, soft-centred chocolate square.",
            itemCinnamonRoll: "Cinnamon Roll", descCinnamonRoll: "Soft swirls of cinnamon with a sweet glaze.",
            itemPancakes: "Berry Pancakes", descPancakes: "Fluffy pancakes with berries and a little sweetness.",
            itemClubSandwich: "Classic Club Sandwich", descClubSandwich: "A café classic layered with fresh, tasty fillings.",
            itemChickenPanini: "Chicken Pesto Panini", descChickenPanini: "Toasted bread, tender chicken and herby pesto.",
            itemTurkeySandwich: "Turkey Sandwich", descTurkeySandwich: "A fresh, satisfying sandwich for any time of day."
        },

        ar: {
            announcement: "سعادة صغيرة في كل فنجان",
            brandHomeLabel: "الصفحة الرئيسية لكافيه بلوم",
            welcomeLabel: "مرحبًا بكم في بلوم",
            mainNavigation: "القائمة الرئيسية",
            navOpen: "فتح القائمة",
            navClose: "إغلاق القائمة",
            filterMenuLabel: "تصفية أصناف القائمة",

            heroImageAlt: "ديكور كافيه دافئ ومليء بالورود مع القهوة والحلويات",
            locationArtLabel: "رسم توضيحي لموقع كافيه بلوم",
            aboutImageAlt: "ديكور كافيه مريح ومرحب",
            coffeeImageAlt: "قهوة محضرة طازجًا",
            announcementSecond: "طازجة دائمًا ومحضرة بحب",

            navHome: "الرئيسية",
            navMenu: "القائمة",
            navAbout: "حكايتنا",
            navContact: "تواصل معنا",
            navLocation: "موقعنا",

            splashTag: "مساحة صغيرة للشعور بالسعادة",
            splashCopy: "قهوة وورود ولحظات جميلة — كل ذلك في مكان واحد.",
            enterBloom: "عالم بلوم بانتظاركم",
            splashBottom: "محبة في كل التفاصيل",

            heroEyebrow: "وجهة جديدة للسعادة",
            heroLineOne: "أيام جميلة",
            heroLineTwo: "تبدأ مع",
            heroAccent: "مذاق رائع.",
            heroDescription: "جلسات قهوة، وحلويات شهية، ولحظات صغيرة تستحق البقاء في الذاكرة. مرحبًا بكم في مكان السعادة.",
            exploreMenu: "استعراض القائمة",
            discoverUs: "حكايتنا",
            heroNote: "قهوة طازجة.. ومزاج رائع دائمًا.",

            photoCaption: "ركن صغير مليء بالسعادة",
            stickerMade: "صُنع",
            stickerWith: "بـ",
            heroBottom: "لحظة من الهدوء",

            marqueeCoffee: "قهوة رائعة",
            marqueeBakes: "مخبوزات طازجة",
            marqueeSweet: "لحظات حلوة",
            marqueeHappy: "قلوب سعيدة",

            introKicker: "مقدمة صغيرة",
            introLineOne: "ليس مجرد كافيه.",
            introAccent: "بل إحساس جميل.",
            introDescription: "مكان للهدوء، ولقاء الأحباب، والاستمتاع بلحظات خاصة. هنا تتحول الأيام العادية إلى لحظات مميزة. هذه هي سعادة بلوم.",

            menuTopline: "٠١ — أجمل الاختيارات",
            menuToplineRight: "تفاصيل صُنعت لتمنح السعادة",
            menuKicker: "شيء لذيذ لكل الأذواق",
            menuHeadingOne: "قائمة مليئة بـ",
            menuHeadingAccent: "الحب.",
            menuDescription: "من قهوة الصباح إلى حلوى ما بعد الظهيرة، دائمًا هناك ما يستحق التجربة.",

            badgeBestseller: "الأكثر طلبًا",
            badgeClassic: "كلاسيكي",
            badgePopular: "من اختيارات بلوم المفضلة",
            badgeSweet: "متعة لذيذة",
            badgeOven: "طازج من الفرن",
            badgeFresh: "طازج ولذيذ",

            categoryHot: "قهوة ساخنة",
            categoryCold: "مشروبات باردة",
            categoryDessert: "حلويات",
            categoryFood: "من مطبخنا",
            categoryBakery: "مخبوزات",

            itemIcedLatte: "آيس لاتيه",
            descIcedLatte: "إسبريسو وحليب ناعم ولمسة سعادة في كل رشفة.",
            itemCappuccino: "كابتشينو",
            descCappuccino: "إسبريسو غني مغطى بطبقة من رغوة الحليب الناعمة.",
            itemChocolateCake: "كيكة شوكولاتة",
            descChocolateCake: "طبقات شوكولاتة غنية لمذاق لا يُقاوم.",
            itemCheesecake: "تشيز كيك لوتس",
            descCheesecake: "تشيز كيك كريمي مع قرمشة بسكويت لذيذة.",
            itemCroissant: "كرواسون بالزبدة",
            descCroissant: "طبقات ذهبية مورقة بقلب غني بالزبدة.",
            itemAvocadoToast: "توست أفوكادو",
            descAvocadoToast: "أفوكادو كريمي وأعشاب طازجة وخبز محمص مقرمش.",

            madeFresh: "طازج كل يوم",
            madeWithLove: "محضر بحب",
            bakedFresh: "مخبوز طازج",

            fullMenuPrompt: "المزيد من الأصناف اللذيذة في انتظاركم.",
            viewFullMenu: "عرض القائمة كاملة",

            aboutStamp: "مساحة<br>للازدهار ✿",
            aboutKicker: "٠٢ — عالمنا الصغير",
            aboutHeading: "نؤمن بسحر التفاصيل الصغيرة.",
            aboutParagraphOne: "في بلوم، فنجان قهوة مُعد بعناية يمكنه تغيير اليوم، وقطعة حلوى شهية ترسم ابتسامة، والأجواء المناسبة تحول الزيارة البسيطة إلى ذكرى جميلة.",
            aboutParagraphTwo: "كل تفصيلة مختارة بعناية. وكل زيارة فرصة للتوقف قليلًا، والتقاط الأنفاس، والاستمتاع باللحظة.",
            comeSayHello: "يسعدنا التواصل معكم",
            aboutSignature: "بلوم بانتظاركم ♡",

            experienceKicker: "تجربة بلوم",
            experienceHeadingOne: "تفاصيل صغيرة.",
            experienceHeadingAccent: "فرحة كبيرة.",
            experienceCoffeeTitle: "قهوة مميزة",
            experienceCoffeeText: "تُحضّر طازجة بالطريقة التي تناسب مختلف الأذواق.",
            experienceBakesTitle: "مخبوزات طازجة",
            experienceBakesText: "دافئة وذهبية، جاهزة للاستمتاع بها.",
            experienceMoodTitle: "أجواء جميلة",
            experienceMoodText: "مكان دافئ لصناعة ذكريات جميلة.",

            contactKicker: "٠٣ — أهلًا بكم",
            contactHeadingOne: "يسعدنا",
            contactHeadingAccent: "سماع آرائكم.",
            contactDescription: "للاستفسارات أو لمجرد إلقاء التحية، يسعدنا استقبال رسائلكم والتواصل معكم.",
            contactEmailLabel: "إرسال رسالة",
            contactEmailTitle: "البريد الإلكتروني",
            contactPhoneLabel: "تواصل هاتفي",
            contactPhoneTitle: "الهاتف",
            contactHoursLabel: "مواعيد الزيارة",
            contactHoursTitle: "مواعيد العمل",
            contactHoursText: "كل يوم · ١٠ صباحًا – ١٢ منتصف الليل",

            locationKicker: "٠٤ — زورونا",
            locationHeadingOne: "مكان للسعادة",
            locationHeadingAccent: "بانتظاركم.",
            locationDescription: "أجواء مريحة، ولحظات هادئة، وتجربة تستحق الاستمتاع. يسعدنا استقبال زيارتكم في بلوم.",
            addressLabel: "موقعنا",
            addressPlaceholder: "عنوان الكافيه هنا",
            locationArtCaption: "مكان صغير مليء بالسعادة",

            finalKicker: "ولفتة أخيرة صغيرة...",
            finalHeadingOne: "مساحة صغيرة لـ",
            finalHeadingAccent: "المزيد من السعادة.",
            finalButton: "اختيارات تستحق التجربة",

            footerDescription: "قهوة رائعة. لحظات حلوة.<br>وذكريات صغيرة جميلة.",
            footerMade: "بكل حب ♡",
            footerExplore: "استكشاف",
            footerSayHello: "للتواصل معنا",
            footerAddress: "عنوان الكافيه هنا",
            footerFollow: "حساباتنا",
            footerBottom: "صُنع بحب لكل الأشياء الجميلة ✿",

            menuPageKicker: "اختيارات مميزة لكل الأذواق",
            menuPageHeadingOne: "محضرة بحب.",
            menuPageHeadingAccent: "نكهات تناسب ذوقكم.",
            menuPageDescription: "تشكيلة متنوعة من المشروبات المميزة والحلويات والأطباق الشهية من مطبخنا.",
            browseMenu: "استعراض القائمة",

            stampFresh: "طازج",
            stampDaily: "يوميًا",
            fullMenuTopline: "قائمة بلوم",
            fullMenuToplineRight: "في انتظاركم الكثير من النكهات اللذيذة",
            fullMenuKicker: "طازجة ومحضّرة بعناية",
            fullMenuHeadingOne: "تشكيلة من",
            fullMenuHeadingAccent: "كل شيء.",
            fullMenuDescription: "تشكيلة متنوعة من الأصناف، لتناسب مختلف الأذواق.",

            filterAll: "كل الأصناف",
            filterHot: "قهوة ساخنة",
            filterCold: "مشروبات باردة",
            filterDesserts: "حلويات",
            filterFood: "أطعمة ومخبوزات",
            filterFavorites: "المفضلة",

            emptyFavoritesTitle: "ستظهر الاختيارات المفضلة هنا.",
            emptyFavoritesText: "يمكن الضغط على علامة القلب بجوار أي صنف لإضافته إلى قائمة المفضلة.",

            menuBottomNote: "دائمًا هناك مذاق لذيذ في الانتظار.",
            menuClosingText: "هل وجدتم ما يعجبكم؟ يسعدنا استقبال زيارتكم.",
            visitBloom: "يسعدنا استقبال زيارتكم",

            favoriteAdd: "إضافة إلى المفضلة",
            favoriteRemove: "إزالة من المفضلة",

            categoryLabel: "القسم",
            pageHomeTitle: "بلوم كافيه | مذاق صغير من السعادة",
            pageMenuTitle: "القائمة | بلوم كافيه",

            itemEspresso: "إسبريسو",
            descEspresso: "جرعة قهوة مركزة وغنية بطبقة كريما جميلة.",
            itemFlatWhite: "فلات وايت",
            descFlatWhite: "إسبريسو ناعم ممزوج برغوة حليب حريرية.",
            itemCaramelLatte: "لاتيه كراميل",
            descCaramelLatte: "إسبريسو وحليب دافئ ولمسة كراميل حلوة.",
            itemMocha: "موكا كلاسيك",
            descMocha: "قهوة وشوكولاتة في فنجان دافئ ولذيذ.",
            itemHotChocolate: "هوت شوكليت",
            descHotChocolate: "شوكولاتة كريمية تعلوها رغوة ناعمة.",
            itemIcedAmericano: "آيس أمريكانو",
            descIcedAmericano: "إسبريسو منعش مع الثلج، بطعم قوي ومتوازن.",
            itemColdBrew: "كولد برو",
            descColdBrew: "قهوة محضرة على مهل بطعم ناعم ومنعش.",
            itemIcedMatcha: "آيس ماتشا لاتيه",
            descIcedMatcha: "ماتشا غنية وحليب بارد مع الثلج.",
            itemStrawberryCooler: "ستروبيري كولر",
            descStrawberryCooler: "مشروب فاكهي منعش بلمسة فراولة.",
            itemLemonMint: "ليمون بالنعناع",
            descLemonMint: "ليمون طازج ونعناع منعش ولمسة حمضيات لذيذة.",
            itemBrownie: "براونيز",
            descBrownie: "مكعب شوكولاتة غني وطري من الداخل.",
            itemCinnamonRoll: "سينابون",
            descCinnamonRoll: "لفائف قرفة طرية مع طبقة سكر لذيذة.",
            itemPancakes: "بان كيك بالتوت",
            descPancakes: "بان كيك هش مع التوت ولمسة حلاوة.",
            itemClubSandwich: "كلوب ساندوتش",
            descClubSandwich: "ساندوتش كلاسيكي بطبقات من الحشوات الطازجة.",
            itemChickenPanini: "بانيني دجاج بالبيستو",
            descChickenPanini: "خبز محمص ودجاج طري وبيستو بالأعشاب.",
            itemTurkeySandwich: "ساندوتش تركي",
            descTurkeySandwich: "ساندوتش طازج ومشبع يناسب أي وقت."
        }
    };

    let currentLanguage = "en";
    let favourites = new Set();
    let activeFilter = "all";

    function safeReadArray(key) {
        try {
            const parsed = JSON.parse(localStorage.getItem(key) || "[]");
            return Array.isArray(parsed) ? parsed.filter(value => typeof value === "string") : [];
        } catch (error) {
            console.warn(`BLOOM: Could not read ${key} from local storage.`, error);
            return [];
        }
    }

    function safeWrite(key, value) {
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch (error) {
            console.warn(`BLOOM: Could not save ${key} to local storage.`, error);
        }
    }

    function translatePage(language) {
        currentLanguage = language === "ar" ? "ar" : "en";
        const dictionary = translations[currentLanguage];
        const isArabic = currentLanguage === "ar";

        document.documentElement.lang = currentLanguage;
        document.documentElement.dir = isArabic ? "rtl" : "ltr";
        document.body.classList.toggle("is-rtl", isArabic);

        document.querySelectorAll("[data-i18n]").forEach(element => {
            const key = element.dataset.i18n;
            if (Object.prototype.hasOwnProperty.call(dictionary, key)) {
                element.textContent = dictionary[key];
            }
        });

        document.querySelectorAll("[data-i18n-html]").forEach(element => {
            const key = element.dataset.i18nHtml;
            if (Object.prototype.hasOwnProperty.call(dictionary, key)) {
                element.innerHTML = dictionary[key];
            }
        });

        document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {
            const key = element.dataset.i18nPlaceholder;
            if (Object.prototype.hasOwnProperty.call(dictionary, key)) {
                element.setAttribute("placeholder", dictionary[key]);
            }
        });

        document.querySelectorAll("[data-i18n-alt]").forEach(element => {
            const key = element.dataset.i18nAlt;
            if (Object.prototype.hasOwnProperty.call(dictionary, key)) {
                element.setAttribute("alt", dictionary[key]);
            }
        });

        document.querySelectorAll("[data-i18n-aria]").forEach(element => {
            const key = element.dataset.i18nAria;
            if (Object.prototype.hasOwnProperty.call(dictionary, key)) {
                element.setAttribute("aria-label", dictionary[key]);
            }
        });

        const navToggle = document.getElementById("menuToggle");
        const navIsOpen = Boolean(navToggle && navToggle.classList.contains("active"));
        if (navToggle) {
            navToggle.setAttribute("aria-label", navIsOpen ? dictionary.navClose : dictionary.navOpen);
        }

        const languageButton = document.getElementById("langBtn");
        if (languageButton) {
            languageButton.textContent = isArabic ? "English" : "عربي";
            languageButton.setAttribute("aria-label", isArabic ? "Switch to English" : "التبديل إلى العربية");
        }

        const page = document.body.dataset.page;
        document.title = page === "menu" ? dictionary.pageMenuTitle : dictionary.pageHomeTitle;

        safeWrite(STORAGE_KEYS.language, currentLanguage);
        updateFavouriteButtons();
        updateMenuFilter();
    }

    function updateFavouriteButtons() {
        document.querySelectorAll("[data-favorite-id]").forEach(button => {
            const productId = button.dataset.favoriteId;
            const isFavourite = favourites.has(productId);
            button.classList.toggle("is-favorite", isFavourite);
            button.setAttribute("aria-pressed", String(isFavourite));
            const dictionary = translations[currentLanguage];
            const card = button.closest("[data-product-id]");
            const heading = card ? card.querySelector("h3") : null;
            const itemName = heading ? heading.textContent.trim() : productId;
            const action = isFavourite ? dictionary.favoriteRemove : dictionary.favoriteAdd;
            button.setAttribute("aria-label", `${action}: ${itemName}`);
            const icon = button.querySelector("span");
            if (icon) icon.textContent = isFavourite ? "♥" : "♡";
        });
    }

    function updateMenuFilter() {
        const menuCards = Array.from(document.querySelectorAll(".menu-card"));
        const emptyState = document.getElementById("noFavorites");
        if (!menuCards.length) return;

        let visibleCount = 0;
        menuCards.forEach(card => {
            const productId = card.dataset.productId;
            const category = card.dataset.category;
            const isVisible = activeFilter === "all"
                || (activeFilter === "favorites" && favourites.has(productId))
                || category === activeFilter;
            card.hidden = !isVisible;
            if (isVisible) visibleCount += 1;
        });

        if (emptyState) {
            emptyState.hidden = !(activeFilter === "favorites" && visibleCount === 0);
        }

        document.querySelectorAll("[data-filter]").forEach(button => {
            const isActive = button.dataset.filter === activeFilter;
            button.classList.toggle("active", isActive);
            button.setAttribute("aria-pressed", String(isActive));
        });
    }

    function setupLanguage() {
        let savedLanguage = "en";
        try {
            savedLanguage = localStorage.getItem(STORAGE_KEYS.language) || "en";
        } catch (error) {
            console.warn("BLOOM: Language preference is unavailable.", error);
        }
        translatePage(savedLanguage);

        const languageButton = document.getElementById("langBtn");
        if (languageButton) {
            languageButton.addEventListener("click", () => {
                translatePage(currentLanguage === "en" ? "ar" : "en");
            });
        }
    }

    function setupMobileNavigation() {
        const toggle = document.getElementById("menuToggle");
        const nav = document.getElementById("navLinks");
        if (!toggle || !nav) return;

        toggle.addEventListener("click", () => {
            const isOpen = nav.classList.toggle("active");
            toggle.classList.toggle("active", isOpen);
            toggle.setAttribute("aria-expanded", String(isOpen));
            toggle.setAttribute("aria-label", isOpen ? translations[currentLanguage].navClose : translations[currentLanguage].navOpen);
        });

        nav.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                nav.classList.remove("active");
                toggle.classList.remove("active");
                toggle.setAttribute("aria-expanded", "false");
                toggle.setAttribute("aria-label", translations[currentLanguage].navOpen);
            });
        });

        document.addEventListener("click", event => {
            if (!nav.contains(event.target) && !toggle.contains(event.target)) {
                nav.classList.remove("active");
                toggle.classList.remove("active");
                toggle.setAttribute("aria-expanded", "false");
                toggle.setAttribute("aria-label", translations[currentLanguage].navOpen);
            }
        });
    }

    function setupFavourites() {
        favourites = new Set(safeReadArray(STORAGE_KEYS.favourites));
        updateFavouriteButtons();

        document.addEventListener("click", event => {
            const button = event.target.closest("[data-favorite-id]");
            if (!button) return;

            const productId = button.dataset.favoriteId;
            if (favourites.has(productId)) favourites.delete(productId);
            else favourites.add(productId);

            safeWrite(STORAGE_KEYS.favourites, Array.from(favourites));
            updateFavouriteButtons();
            updateMenuFilter();
        });
    }

    function setupFilters() {
        document.querySelectorAll("[data-filter]").forEach(button => {
            button.addEventListener("click", () => {
                activeFilter = button.dataset.filter || "all";
                updateMenuFilter();
            });
        });
        updateMenuFilter();
    }

    function setupRevealAnimations() {
        const revealItems = document.querySelectorAll(".reveal-on-scroll");
        if (!revealItems.length) return;

        if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            revealItems.forEach(element => element.classList.add("is-visible"));
            return;
        }

        document.body.classList.add("animations-ready");
        const observer = new IntersectionObserver((entries, currentObserver) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    currentObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

        revealItems.forEach(element => observer.observe(element));
    }

    function setupNavbarScroll() {
        const header = document.getElementById("siteHeader");
        if (!header) return;

        const update = () => header.classList.toggle("scrolled", window.scrollY > 25);
        update();
        window.addEventListener("scroll", update, { passive: true });
    }

    function setupPageTransitions() {
        const overlay = document.querySelector(".page-transition");
        if (!overlay) return;

        document.addEventListener("click", event => {
            const link = event.target.closest("a[data-transition]");
            if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            if (link.target === "_blank" || link.hasAttribute("download")) return;

            const destination = new URL(link.href, window.location.href);
            if (destination.origin !== window.location.origin) return;
            if (destination.pathname === window.location.pathname && destination.hash) return;

            event.preventDefault();
            overlay.classList.add("is-active");
            window.setTimeout(() => { window.location.href = destination.href; }, 430);
        });
    }

    function setupWelcomeScreen() {
        const screen = document.getElementById("introScreen");
        const enterButton = document.getElementById("enterSiteBtn");
        if (!screen || !enterButton) return;

        let alreadyEntered = false;
        try {
            alreadyEntered = sessionStorage.getItem(STORAGE_KEYS.entered) === "yes";
        } catch (error) {
            console.warn("BLOOM: Session preference is unavailable.", error);
        }

        if (alreadyEntered) {
            screen.hidden = true;
            return;
        }

        document.body.classList.add("intro-is-open");
        enterButton.addEventListener("click", () => {
            try { sessionStorage.setItem(STORAGE_KEYS.entered, "yes"); } catch (error) { /* visual transition still works */ }
            screen.classList.add("is-leaving");
            window.setTimeout(() => {
                screen.hidden = true;
                document.body.classList.remove("intro-is-open");
            }, 720);
        });
    }

    function start() {
        setupLanguage();
        setupMobileNavigation();
        setupFavourites();
        setupFilters();
        setupRevealAnimations();
        setupNavbarScroll();
        setupPageTransitions();
        setupWelcomeScreen();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", start, { once: true });
    } else {
        start();
    }
})();