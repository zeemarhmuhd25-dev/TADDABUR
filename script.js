// =========================
// Quran Page
// =========================

const surahGrid = document.querySelector(".surah-grid");

if (surahGrid) {

    let allSurahs = [];

    fetch("https://api.alquran.cloud/v1/surah")
        .then(response => response.json())
        .then(data => {

            allSurahs = data.data;
            displaySurahs(allSurahs);

        });

    function displaySurahs(surahs) {

        surahGrid.innerHTML = "";

        surahs.forEach(surah => {

            surahGrid.innerHTML += `

                <div class="surah-card" onclick="window.location.href='surah.html?id=${surah.number}'">

                    <div class="surah-number">
                        ${surah.number}
                    </div>

                    <h2>${surah.englishName}</h2>

                    <p>${surah.englishNameTranslation}</p>

                    <span>
                        ${surah.revelationType} • ${surah.numberOfAyahs} Ayahs
                    </span>

                </div>

            `;

        });

    }

    const searchInput = document.querySelector("#surahSearch");

    if (searchInput) {

       searchInput.addEventListener("input", function () {

    const search = this.value.toLowerCase();

    const filteredSurahs = allSurahs.filter(surah =>

        surah.englishName.toLowerCase().includes(search) ||

        surah.englishNameTranslation.toLowerCase().includes(search) ||

        surah.number.toString().includes(search)

    );

       displaySurahs(filteredSurahs);

});

}

// ← Add this one
}

// =========================
// Surah Page
// =========================

const surahContent = document.querySelector("#surah-content");
if (surahContent) '{'

    const params = new URLSearchParams(window.location.search);
    const surahNumber = params.get("id");

    Promise.all([

        fetch(`https://api.alquran.cloud/v1/surah/${surahNumber}/quran-uthmani`).then(res => res.json()),

        fetch(`https://api.alquran.cloud/v1/surah/${surahNumber}/en.asad`).then(res => res.json())

    ])

    .then(([arabicData, englishData]) => {

        surahContent.innerHTML = `

        <a href="quran-page.html" class="back-button">
    ← Back to The Qur'an
</a>

            <div class="surah-header">

    <h1 class="surah-arabic-name">
        ${arabicData.data.name}
    </h1>

    <h2 class="surah-english-name">
        ${englishData.data.englishName}
    </h2>

    <h3 class="surah-translation-name">
        ${englishData.data.englishNameTranslation}
    </h3>

    <p class="surah-info">
        ${englishData.data.revelationType}
        •
        ${englishData.data.numberOfAyahs} Ayahs
    </p>

</div>

<div class="divider">
    <span>۞</span>
</div>

<div id="ayahs"></div>

        `;

        const ayahsContainer = document.querySelector("#ayahs");

        arabicData.data.ayahs.forEach((ayah, index) => {

            ayahsContainer.innerHTML += `

                <div class="ayah-card">

                    <div class="ayah-number">
                        ${ayah.numberInSurah}
                    </div>

                    <p class="arabic-text">
                        ${ayah.text}
                    </p>

                    <p class="english-text">
                        ${englishData.data.ayahs[index].text}
                    </p>

                </div>

            `;

        });

    });

'}'

// =========================
// Names of Allah
// =========================

const nameContent = document.querySelector("#name-content");

if (nameContent) {

    
    const names = {

        rahman: {

            arabic: "الرَّحْمٰن",

            english: "Ar-Rahman",

            meaning: "The Entirely Merciful",

            ayahArabic: "ٱلرَّحْمَٰنُ • عَلَّمَ ٱلْقُرْءَانَ • خَلَقَ ٱلْإِنسَٰنَ • عَلَّمَهُ ٱلْبَيَانَ",

ayahTranslation: "The Most Merciful. Taught the Qur'an. Created mankind. Taught him eloquent speech.",

reference: "Surah Ar-Rahman (55:1–4)",
            dua: "Ya Rahman, shower me with Your mercy in this life and the next.",

            reflection: "Allah's mercy reaches all of His creation. Remembering this Name fills the heart with hope and trust."

        },

        razzaq: {

            arabic: "الرَّزَّاق",

            english: "Ar-Razzaq",

            meaning: "The Provider",

           ayahArabic: "إِنَّ ٱللَّهَ هُوَ ٱلرَّزَّاقُ ذُو ٱلْقُوَّةِ ٱلْمَتِينُ",

ayahTranslation: "Indeed, Allah is the Provider, the Possessor of Strength, the Firm.",

reference: "Surah Adh-Dhariyat (51:58)",

            dua: "Ya Razzaq, grant me lawful, pure and blessed provision.",

            reflection: "Every blessing and provision comes from Allah alone."

        },

       
       ghafur: {

    arabic: "ٱلْغَفُور",

    english: "Al-Ghafur",

    meaning: "The All-Forgiving",

    ayahArabic: "وَإِنِّى لَغَفَّارٌ لِّمَن تَابَ وَءَامَنَ وَعَمِلَ صَٰلِحًا ثُمَّ ٱهْتَدَىٰ",

    ayahTranslation: "Indeed, I am truly Most Forgiving to whoever repents, believes, does righteous deeds, and remains rightly guided.",

    reference: "Surah Taha (20:82)",

    dua: "Ya Ghafur, forgive my sins, conceal my faults, and purify my heart. Do not leave me to myself even for the blink of an eye.",

    reflection: "No sin is too great for Allah's forgiveness when a servant sincerely repents. Al-Ghafur reminds us to never lose hope in His mercy."

},

tawwab: {

    arabic: "ٱلتَّوَّاب",

    english: "At-Tawwab",

    meaning: "The Acceptor of Repentance",

    ayahArabic: "ثُمَّ تَابَ عَلَيْهِمْ لِيَتُوبُوا ۚ إِنَّ ٱللَّهَ هُوَ ٱلتَّوَّابُ ٱلرَّحِيمُ",

ayahTranslation: "Then He turned to them so that they could repent. Indeed, Allah is the Acceptor of Repentance, the Most Merciful.",

reference: "Surah At-Tawbah (9:118)",

dua: "Ya Tawwab, accept my repentance, purify my heart, and never let me become distant from You.",

reflection: "No matter how far a person has gone, the door of repentance remains open until their final breath. Allah loves those who sincerely return to Him."
},

kareem: {

    arabic: "ٱلْكَرِيم",

    english: "Al-Kareem",

    meaning: "The Most Generous",

   ayahArabic: "يَـٰٓأَيُّهَا ٱلْإِنسَٰنُ مَا غَرَّكَ بِرَبِّكَ ٱلْكَرِيمِ",

ayahTranslation: "O mankind, what has deceived you concerning your Most Generous Lord?",

reference: "Surah Al-Infitar (82:6)",

dua: "Ya Kareem, bless me from Your endless generosity and make me generous toward others.",

reflection: "Every blessing in your life is a gift from Al-Kareem. His generosity never runs out, even when we fall short."
},

aleem: {

    arabic: "ٱلْعَلِيم",

    english: "Al-'Aleem",

    meaning: "The All-Knowing",

   ayahArabic: "وَٱللَّهُ بِكُلِّ شَىْءٍ عَلِيمٌ",

ayahTranslation: "And Allah is Knowing of all things.",

reference: "Surah Al-Baqarah (2:282)",

dua: "Ya 'Aleem, grant me beneficial knowledge and allow me to act upon what I learn.",

reflection: "Allah knows every secret, every worry, every tear, and every prayer before it leaves your lips."
},

hakeem: {

    arabic: "ٱلْحَكِيم",

    english: "Al-Hakeem",

    meaning: "The Most Wise",

    ayahArabic: "وَٱللَّهُ عَزِيزٌ حَكِيمٌ",

ayahTranslation: "And Allah is Almighty, Most Wise.",

reference: "Surah An-Nisa (4:56)",

dua: "Ya Hakeem, grant me wisdom in my decisions and contentment with Your decree.",

reflection: "Even when life doesn't make sense to us, every decree of Allah is filled with wisdom that we may only understand much later."
},

mujeeb: {

    arabic: "ٱلْمُجِيب",

    english: "Al-Mujeeb",

    meaning: "The One Who Responds",

    ayahArabic: "إِنَّ رَبِّى قَرِيبٌ مُّجِيبٌ",

ayahTranslation: "Indeed, my Lord is Near and Responsive.",

reference: "Surah Hud (11:61)",

dua: "Ya Mujeeb, answer my prayers in the way that is best for me and bring me closer to You.",

reflection: "Allah hears every sincere dua. His response may come immediately, later, or in a better form than we imagined."
},

qawiyy: {

    arabic: "ٱلْقَوِيُّ",

    english: "Al-Qawiyy",

    meaning: "The All-Strong",

    ayahArabic: "إِنَّ ٱللَّهَ لَقَوِىٌّ عَزِيزٌ",

ayahTranslation: "Indeed, Allah is All-Strong, Almighty.",

reference: "Surah Al-Hajj (22:40)",

dua: "Ya Qawiyy, strengthen my faith, my heart, and my patience in every trial.",

reflection: "Whenever you feel weak, remember that true strength belongs to Allah. Seek your strength from Him before anyone else."
},

wadud: {

    arabic: "ٱلْوَدُود",

    english: "Al-Wadud",

    meaning: "The Most Loving",

    ayahArabic: "وَهُوَ ٱلْغَفُورُ ٱلْوَدُودُ",

ayahTranslation: "And He is the Most Forgiving, the Most Loving.",

reference: "Surah Al-Buruj (85:14)",

dua: "Ya Wadud, fill my heart with love for You and place love and mercy between me and those around me.",

reflection: "Allah's love is unlike any love we know. It is perfect, sincere, and never decreases for those who turn back to Him."
},

lateef: {

    arabic: "ٱللَّطِيف",

    english: "Al-Lateef",

    meaning: "The Most Gentle",

    ayahArabic: "إِنَّ رَبِّى لَطِيفٌ لِّمَا يَشَآءُ",

ayahTranslation: "Indeed, my Lord is Most Gentle in accomplishing what He wills.",

reference: "Surah Yusuf (12:100)",

dua: "Ya Lateef, be gentle with me in every affair and ease every hardship I face.",

reflection: "Allah's kindness often reaches us through things we only understand much later. His gentleness surrounds us even when we don't notice it."
},

hadi: {

    arabic: "ٱلْهَادِي",

    english: "Al-Hadi",

    meaning: "The Guide",

   ayahArabic: "وَٱللَّهُ يَهْدِى مَن يَشَآءُ إِلَىٰ صِرَٰطٍ مُّسْتَقِيمٍ",

ayahTranslation: "And Allah guides whom He wills to a straight path.",

reference: "Surah Al-Baqarah (2:213)",

dua: "Ya Hadi, guide my heart, my words, and my actions to what pleases You.",

reflection: "The greatest gift Allah can give a servant is guidance. Every step towards Him begins because He first guided your heart."
},

fattah: {

    arabic: "ٱلْفَتَّاح",

    english: "Al-Fattah",

    meaning: "The Opener",

    ayahArabic: "قُلْ يَجْمَعُ بَيْنَنَا رَبُّنَا ثُمَّ يَفْتَحُ بَيْنَنَا بِٱلْحَقِّ وَهُوَ ٱلْفَتَّاحُ ٱلْعَلِيمُ",

ayahTranslation: "Say, 'Our Lord will bring us together; then He will judge between us in truth. He is the Supreme Opener, the All-Knowing.'",

reference: "Surah Saba (34:26)",

dua: "Ya Fattah, open for me the doors of goodness, knowledge, guidance, and halal provision.",

reflection: "When every door appears closed, remember that Allah is Al-Fattah. He can open doors no one else can."
},

shakoor: {

    arabic: "ٱلشَّكُور",

    english: "Ash-Shakoor",

    meaning: "The Most Appreciative",

   ayahArabic: "إِنَّ ٱللَّهَ غَفُورٌ شَكُورٌ",

ayahTranslation: "Indeed, Allah is Most Forgiving and Most Appreciative.",

reference: "Surah Fatir (35:30)",

dua: "Ya Shakoor, accept my small deeds, increase me in gratitude, and reward me beyond what I deserve.",

reflection: "Allah appreciates even the smallest sincere act. A single good deed done purely for Him is never lost."
},
raheem: {

    arabic: "الرَّحِيم",

    english: "Ar-Raheem",

    meaning: "The Especially Merciful",

    ayahArabic: "وَكَانَ بِٱلْمُؤْمِنِينَ رَحِيمًا",

ayahTranslation: "And He is Ever Merciful to the believers.",

reference: "Surah Al-Ahzab (33:43)",

    dua: "Ya Raheem, shower me with Your special mercy, forgive my shortcomings, and keep my heart firm upon Your religion.",

reflection: "Allah's mercy reaches all of creation as Ar-Rahman, but Ar-Raheem reminds us of His special mercy reserved for those who believe and strive to obey Him."

},

malik: {

    arabic: "الْمَلِك",

    english: "Al-Malik",

    meaning: "The King",

    ayahArabic: "فَتَعَٰلَى ٱللَّهُ ٱلْمَلِكُ ٱلْحَقُّ",

ayahTranslation: "So exalted is Allah, the True King.",

reference: "Surah Taha (20:114)",

    dua: "Ya Malik, guide my affairs, bless my decisions, and make me among those who sincerely submit to Your rule.",

    reflection: "Everything we own is temporary. Remembering Al-Malik reminds us that the true Owner of everything is Allah alone."

},

quddus: {

    arabic: "الْقُدُّوس",

    english: "Al-Quddus",

    meaning: "The Most Holy",

    ayahArabic: "هُوَ ٱللَّهُ ٱلَّذِي لَآ إِلَٰهَ إِلَّا هُوَ ٱلْمَلِكُ ٱلْقُدُّوسُ",

ayahTranslation: "He is Allah. There is no deity except Him, the Sovereign, the Most Holy.",

reference: "Surah Al-Hashr (59:23)",

    dua: "Ya Quddus, purify my heart, my intentions, and my deeds for Your sake alone.",

    reflection: "Allah is absolutely perfect and free from every flaw. The closer we draw to Him, the more we strive to purify ourselves from sins and bad character."

},

salam: {

    arabic: "السَّلَام",

    english: "As-Salam",

    meaning: "The Source of Peace",

    ayahArabic: "هُوَ ٱللَّهُ ٱلَّذِي لَآ إِلَٰهَ إِلَّا هُوَ ٱلْمَلِكُ ٱلْقُدُّوسُ ٱلسَّلَامُ",

ayahTranslation: "He is Allah. There is no deity except Him, the Sovereign, the Most Holy, the Source of Peace.",

reference: "Surah Al-Hashr (59:23)",

    dua: "Ya Salam, grant peace to my heart, my home, and my life, and make me among the people of Jannah, the Home of Peace.",

    reflection: "True peace isn't found in wealth or comfort. It comes from remembering Allah and trusting Him completely."

},
    };

    const params = new URLSearchParams(window.location.search);

const nameId = params.get("id");

const selectedName = names[nameId];

    if (selectedName) {

   nameContent.innerHTML = `

<div class="name-container">

    <div class="main-name-card">

        <h1>${selectedName.arabic}</h1>

        <h2>${selectedName.english}</h2>

        <p class="meaning">${selectedName.meaning}</p>

    </div>

    <div class="info-card">

        <h3>📖 Qur'anic Reference</h3>

<p class="quran-arabic">
    ${selectedName.ayahArabic}
</p>

<p class="quran-translation">
    "${selectedName.ayahTranslation}"
</p>

<p class="quran-reference">
    ${selectedName.reference}
</p>

    </div>

    <div class="info-card">

        <h3>🤲 Make Dua With This Name</h3>

        <p>${selectedName.dua}</p>

    </div>

    <div class="info-card">

        <h3>🌿 Tadabbur</h3>

        <p>${selectedName.reflection}</p>

    </div>

    <div class="info-card">

        <h3>✨ Reflect Today</h3>

        <ul>

            <li>Remember this Name in your salah.</li>

            <li>Use this Name in your dua.</li>

            <li>Reflect on how this Name appears in your life.</li>

        </ul>

    </div>

</div>

`;
}

}


const duas = {

    rabbana1: {

        title: "Rabbana Atina",

        arabic: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",

        translation: "Our Lord, grant us good in this world and good in the Hereafter, and protect us from the punishment of the Fire.",

        reference: "Surah Al-Baqarah (2:201)",

        context: "This is one of the most comprehensive supplications in the Qur'an. It asks Allah for goodness in this life and the Hereafter.",

        reflection: "This dua teaches us to seek balance between this world and the next.",

        reflectAndMake: "This dua may be recited at any time and was frequently recited by the Prophet ﷺ."

    },

    rabbana2: {

title: "Rabbana La Tuzigh Qulubana",

arabic: "رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِن لَّدُنكَ رَحْمَةً ۚ إِنَّكَ أَنتَ الْوَهَّابُ",

translation: "Our Lord, do not let our hearts deviate after You have guided us. Grant us mercy from Yourself. Indeed, You are the Bestower.",

reference: "Surah Aal 'Imran (3:8)",

context: "This dua was taught in the Qur'an as a prayer for steadfastness after receiving guidance.",

reflection: "True success isn't just finding guidance—it's remaining firm upon it until we meet Allah.",

reflectAndMake: "Recite this whenever you ask Allah to keep your heart firm upon Islam."

},

rabbana3: {

title: "Rabbana Afrigh 'Alayna Sabran",

arabic: "رَبَّنَا أَفْرِغْ عَلَيْنَا صَبْرًا وَثَبِّتْ أَقْدَامَنَا وَٱنصُرْنَا عَلَى ٱلْقَوْمِ ٱلْكَافِرِينَ",

translation: "Our Lord, pour upon us patience, make our feet firm, and grant us victory over the disbelieving people.",

reference: "Surah Al-Baqarah (2:250)",

context: "This was the sincere prayer of the believers before facing a difficult battle.",

reflection: "Before asking for victory, they asked Allah for patience. Patience is often the first step toward every success.",

reflectAndMake: "Recite during times of hardship, challenges, or whenever you need patience and strength."

},

rabbana4: {

title: "Rabbana Hablana Min Azwajina",

arabic: "رَبَّنَا هَبْ لَنَا مِنْ أَزْوَاجِنَا وَذُرِّيَّاتِنَا قُرَّةَ أَعْيُنٍ وَاجْعَلْنَا لِلْمُتَّقِينَ إِمَامًا",

translation: "Our Lord, grant us from among our spouses and our offspring comfort to our eyes and make us leaders for the righteous.",

reference: "Surah Al-Furqan (25:74)",

context: "This is the prayer of the servants of the Most Merciful ('Ibad ar-Rahman), asking Allah for righteous families and lives that please Him.",

reflection: "A successful family is not measured by wealth or status, but by faith, love, and helping one another reach Jannah.",

reflectAndMake: "Recite this dua for a righteous spouse, righteous children, and a home filled with faith."

},

rabbana5: {

title: "Rabbana Ighfir Li Wa Liwalidayya",

arabic: "رَبَّنَا ٱغْفِرْ لِى وَلِوَٰلِدَىَّ وَلِلْمُؤْمِنِينَ يَوْمَ يَقُومُ ٱلْحِسَابُ",

translation: "Our Lord, forgive me, my parents, and the believers on the Day the account is established.",

reference: "Surah Ibrahim (14:41)",

context: "This is part of Prophet Ibrahim's beautiful supplication, asking Allah's forgiveness not only for himself but also for his parents and all believers.",

reflection: "One of the greatest acts of gratitude is remembering your parents in your dua. This supplication also teaches us to pray for the whole Ummah.",

reflectAndMake: "Recite this often, especially when making dua for your parents and fellow believers."

},

rabbana6: {

title: "Rabbana Atim Lana Nurana Waghfir Lana",

arabic: "رَبَّنَا أَتْمِمْ لَنَا نُورَنَا وَاغْفِرْ لَنَا ۖ إِنَّكَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ",

translation: "Our Lord, perfect for us our light and forgive us. Indeed, You are over all things competent.",

reference: "Surah At-Tahrim (66:8)",

context: "This is the dua of the believers on the Day of Judgment, when they ask Allah to complete their light and grant them forgiveness. Their light represents the guidance and faith Allah blessed them with.",

reflection: "The believers do not rely only on their deeds. They continue asking Allah for mercy, forgiveness, and completion of His blessings until they reach Him.",

reflectAndMake: "Ask Allah to strengthen your faith, complete the light of guidance in your heart, and forgive your shortcomings."

},

rabbana7: {

title: "Rabbana Ma Khalaqta Hatha Batila",

arabic: "رَبَّنَا مَا خَلَقْتَ هَٰذَا بَاطِلًا سُبْحَانَكَ فَقِنَا عَذَابَ النَّارِ",

translation: "Our Lord, You did not create this without purpose. Glory be to You, so protect us from the punishment of the Fire.",

reference: "Surah Ali 'Imran (3:191)",

context: "This dua comes from those who remember Allah while reflecting upon the creation of the heavens and the earth. Their reflection leads them to recognize Allah's wisdom and greatness.",

reflection: "The believer sees meaning in Allah's creation. The world is not random; every sign points back to the Creator and calls us closer to Him.",

reflectAndMake: "Reflect on the signs around you today and ask Allah to increase your awareness of His wisdom and purpose."

},

rabbana8: {

title: "Rabbana Innana Sami'na Munadiyan",

arabic: "رَبَّنَا إِنَّنَا سَمِعْنَا مُنَادِيًا يُنَادِي لِلْإِيمَانِ أَنْ آمِنُوا بِرَبِّكُمْ فَآمَنَّا ۚ رَبَّنَا فَاغْفِرْ لَنَا ذُنُوبَنَا وَكَفِّرْ عَنَّا سَيِّئَاتِنَا وَتَوَفَّنَا مَعَ الْأَبْرَارِ",

translation: "Our Lord, indeed we have heard a caller calling to faith, saying, 'Believe in your Lord,' and we have believed. Our Lord, forgive us our sins, remove from us our misdeeds, and cause us to die with the righteous.",

reference: "Surah Ali 'Imran (3:193)",

context: "The believers respond to the call of faith by accepting Allah's message. They ask for forgiveness, purification from sins, and a place among the righteous.",

reflection: "True faith is not only hearing the truth, but responding to it. The believer asks Allah to keep their heart firm until the end.",

reflectAndMake: "Ask Allah to keep your heart connected to faith, forgive your mistakes, and allow you to live and die among the righteous."

},

rabbana9: {

title: "Rabbana Innaka Man Tudkhilin Nar",

arabic: "رَبَّنَا إِنَّكَ مَنْ تُدْخِلِ النَّارَ فَقَدْ أَخْزَيْتَهُ ۖ وَمَا لِلظَّالِمِينَ مِنْ أَنْصَارٍ",

translation: "Our Lord, indeed whoever You admit into the Fire, You have disgraced, and for the wrongdoers there are no helpers.",

reference: "Surah Ali 'Imran (3:192)",

context: "The believers recognize the seriousness of the Hereafter and turn to Allah seeking His protection. They understand that true success is being saved by Allah's mercy.",

reflection: "This dua teaches humility. No one is free from needing Allah's protection and forgiveness.",

reflectAndMake: "Ask Allah for His mercy and protection, and remember that the greatest success is being saved in the Hereafter."

},

rabbana10: {

title: "Rabbana La Tu'akhidhna In Nasina Aw Akhta'na",

arabic: "رَبَّنَا لَا تُؤَاخِذْنَا إِن نَّسِينَا أَوْ أَخْطَأْنَا ۚ رَبَّنَا وَلَا تَحْمِلْ عَلَيْنَا إِصْرًا كَمَا حَمَلْتَهُ عَلَى الَّذِينَ مِن قَبْلِنَا ۚ رَبَّنَا وَلَا تُحَمِّلْنَا مَا لَا طَاقَةَ لَنَا بِهِ ۖ وَاعْفُ عَنَّا وَاغْفِرْ لَنَا وَارْحَمْنَا ۚ أَنتَ مَوْلَانَا فَانصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ",

translation: "Our Lord, do not hold us accountable if we forget or make a mistake. Our Lord, do not place upon us a burden like that which You placed upon those before us. Our Lord, do not burden us with what we cannot bear. Pardon us, forgive us, and have mercy upon us. You are our Protector, so help us against those who disbelieve.",

reference: "Surah Al-Baqarah (2:286)",

context: "This is one of the final verses of Surah Al-Baqarah, where the believers ask Allah for mercy, forgiveness, and ease. It reflects their complete dependence on Allah.",

reflection: "This dua teaches us that Allah knows our weakness. We turn to Him not because we are perfect, but because His mercy is greater than our shortcomings.",

reflectAndMake: "Turn to Allah with your worries and mistakes today, trusting in His forgiveness, mercy, and care."

},

prophetDua1: {

    title: "Rabbi Inni Lima Anzalta Ilayya Min Khayrin Faqir",

    arabic: "رَبِّ إِنِّي لِمَا أَنْزَلْتَ إِلَيَّ مِنْ خَيْرٍ فَقِيرٌ",

    translation: "My Lord, indeed I am in need of whatever good You send down to me.",

    reference: "Surah Al-Qasas (28:24)",

    context: "Prophet Musa (peace be upon him) made this dua after leaving Egypt and arriving in Madyan. He was in a difficult situation with no wealth or support, but he turned to Allah and recognized that every blessing comes from Him.",

    reflection: "This dua teaches us humility and reliance upon Allah. We may not always know what we need, but Allah knows and provides what is best for us.",

    when: "Make this dua when you are seeking Allah's help, provision, guidance, or when you feel in need of His blessings."

},

prophetDua2: {

    title: "Rabbi Ishrah Li Sadri Wa Yassir Li Amri",

    arabic: "رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي",

    translation: "My Lord, expand for me my chest and make my task easy for me.",

    reference: "Surah Ta-Ha (20:25-26)",

    context: "Prophet Musa عليه السلام made this dua before facing Pharaoh and delivering Allah's message. He asked Allah for confidence, ease, and help in carrying such a difficult responsibility.",

    reflection: "This dua teaches us that even the strongest believers ask Allah for help. Success comes from Allah, not only from our own ability.",

    when: "Make this dua before important tasks, difficult conversations, exams, learning, or anything that feels overwhelming."

},

prophetDua3: {

    title: "La Ilaha Illa Anta Subhanaka Inni Kuntu Minaz-Zalimin",

    arabic: "لَا إِلَٰهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ",

    translation: "There is no deity except You; glory be to You. Indeed, I have been among the wrongdoers.",

    reference: "Surah Al-Anbiya (21:87)",

    context: "Prophet Yunus عليه السلام made this dua after leaving his people and facing a great trial. In that moment, he turned completely back to Allah, declaring His perfection and acknowledging his own weakness.",

    reflection: "This dua teaches us the power of returning to Allah. A believer recognizes that Allah is perfect, while we are always in need of His mercy and forgiveness.",

    when: "Make this dua during times of difficulty, regret, worry, or when seeking Allah's forgiveness."

},
prophetDua4: {

    title: "Rabbi Anni Massaniyad-Durru Wa Anta Arhamur Rahimin",

    arabic: "رَبِّي أَنِّي مَسَّنِيَ الضُّرُّ وَأَنْتَ أَرْحَمُ الرَّاحِمِينَ",

    translation: "My Lord, indeed adversity has touched me, and You are the Most Merciful of the merciful.",

    reference: "Surah Al-Anbiya (21:83)",

    context: "Prophet Ayyub عليه السلام was tested with great hardship. Despite his long trial, he remained patient and continued to turn to Allah. When he called upon Allah, he did not complain against Him, but beautifully recognized Allah's mercy.",

    reflection: "Prophet Ayyub's dua teaches us that patience does not mean we never feel difficulty. It means that even in our hardest moments, our hearts remain connected to Allah. He did not demand an answer or question Allah's wisdom. He simply placed his pain before the One who understands every hidden struggle. This dua reminds us that Allah's mercy is greater than any hardship we face.",

    when: "Make this dua when you are facing hardship, feeling overwhelmed, or seeking Allah's mercy during difficult times."

},
prophetDua5: {

    title: "Rabbi La Tadharni Fardan Wa Anta Khayrul Warithin",

    arabic: "رَبِّ لَا تَذَرْنِي فَرْدًا وَأَنْتَ خَيْرُ الْوَارِثِينَ",

    translation: "My Lord, do not leave me alone, though You are the Best of Inheritors.",

    reference: "Surah Al-Anbiya (21:89)",

    prophet: "Prophet Zakariya عليه السلام",

    context: "Prophet Zakariya عليه السلام had reached old age, and his wife was unable to have children. Even though the situation seemed impossible, he never lost hope in Allah's power and mercy. He turned to Allah with sincerity, and Allah blessed him with Prophet Yahya عليه السلام.",

    reflection: "This dua reminds us that hope does not expire with time. What seems impossible to us is effortless for Allah. Zakariya عليه السلام teaches us to keep making dua, even when every worldly reason tells us to stop. Faith means believing that Allah's ability is never limited by our circumstances.",

    when: "Make this dua when waiting for something your heart deeply longs for, trusting that Allah's timing is always perfect."

},

prophetDua6: {

    title: "Rabbi Hab Li Minas-Salihin",

    arabic: "رَبِّ هَبْ لِي مِنَ الصَّالِحِينَ",

    translation: "My Lord, grant me righteous offspring.",

    reference: "Surah As-Saffat (37:100)",

    prophet: "Prophet Ibrahim عليه السلام",

    context: "Prophet Ibrahim عليه السلام longed for a child, but more than simply asking for offspring, he asked for a child who would be righteous and devoted to Allah. Allah answered his dua by blessing him with Isma'il عليه السلام.",

    reflection: "This dua teaches us to look beyond worldly blessings and ask for what truly benefits us. Ibrahim عليه السلام did not ask only for a child, but for righteousness. The greatest gifts are those that bring us closer to Allah, not just happiness in this world.",

    when: "Make this dua when asking Allah for righteous children or for righteousness within your family."

},

prophetDua7: {

    title: "Rabbi Hab Li Hukman Wa Alhiqni Bis-Salihin",

    arabic: "رَبِّ هَبْ لِي حُكْمًا وَأَلْحِقْنِي بِالصَّالِحِينَ",

    translation: "My Lord, grant me wisdom and join me with the righteous.",

    reference: "Surah Ash-Shu'ara (26:83)",

    prophet: "Prophet Ibrahim عليه السلام",

    context: "After years of calling people to worship Allah alone, Prophet Ibrahim عليه السلام continued asking Allah for wisdom and righteous companionship. His humility remained even after becoming one of the greatest Prophets.",

    reflection: "No matter how much knowledge we gain or good we accomplish, we never outgrow our need for Allah. Ibrahim عليه السلام teaches us that true success is not only becoming righteous ourselves, but being counted among the righteous until the very end.",

    when: "Make this dua when seeking wisdom, good judgment, and steadfastness upon righteousness."

},

prophetDua8: {

    title: "Rabbi Inni Maghloobun Fantasir",

    arabic: "رَبِّ إِنِّي مَغْلُوبٌ فَانْتَصِرْ",

    translation: "My Lord, I have been overcome, so help me.",

    reference: "Surah Al-Qamar (54:10)",

    prophet: "Prophet Nuh عليه السلام",

    context: "For centuries, Prophet Nuh عليه السلام patiently called his people to worship Allah. Despite his unwavering efforts, most rejected his message and mocked him. After exhausting every means of guidance, he turned to Allah and asked for His help.",

    reflection: "This dua reminds us that asking Allah for help is not a sign of weakness. Nuh عليه السلام did everything within his ability before placing the outcome entirely in Allah's hands. We are responsible for our efforts, but the results always belong to Allah.",

    reflectAndMake: "Think about a burden you've been carrying for a long time. Entrust it to Allah today, knowing that His help comes at the perfect time."

},

prophetDua9: {

    title: "Rabbi Inni Zalamtu Nafsi Faghfir Li",

    arabic: "رَبِّ إِنِّي ظَلَمْتُ نَفْسِي فَاغْفِرْ لِي",

    translation: "My Lord, indeed I have wronged myself, so forgive me.",

    reference: "Surah Al-Qasas (28:16)",

    prophet: "Prophet Musa عليه السلام",

    context: "After unintentionally causing the death of a man, Prophet Musa عليه السلام immediately turned to Allah in sincere repentance. He did not make excuses or delay seeking forgiveness.",

    reflection: "One of the signs of a sincere believer is not that they never make mistakes, but that they return to Allah without arrogance. Admitting our faults is not a defeat; it is the beginning of healing and drawing closer to Allah.",

    reflectAndMake: "Take a moment to ask Allah for forgiveness today. He loves those who return to Him with sincere hearts."

},

prophetDua10: {

    title: "Rabbi Zidni Ilma",

    arabic: "رَبِّ زِدْنِي عِلْمًا",

    translation: "My Lord, increase me in knowledge.",

    reference: "Surah Ta-Ha (20:114)",

    prophet: "Prophet Muhammad ﷺ",

    context: "Allah instructed Prophet Muhammad ﷺ to make this dua, showing that even the Messenger of Allah was taught to continually seek beneficial knowledge. This highlights the honor and lifelong pursuit of learning in Islam.",

    reflection: "Knowledge is not only about how much we know, but about how much it transforms us. The most beneficial knowledge increases humility, strengthens faith, and inspires righteous action. Every step taken to learn for Allah's sake is a step closer to Him.",

    reflectAndMake: "Ask Allah to increase you in beneficial knowledge that brings you closer to Him and helps you live by the Qur'an."

},


    
};

const prophets = {

    nuh: {

        name: "Prophet Nuh عليه السلام",

        subtitle: "One of the Ulul 'Azm min ar-Rusul",

        about: `Prophet Nuh عليه السلام was among the earliest messengers sent by Allah after people had turned away from worshipping Him alone. He patiently called his people back to tawhid for many centuries despite constant rejection and ridicule. His story is one of perseverance, sincerity, and complete trust in Allah.`,

        story: `

        <h3>🌿 A People Who Turned Away</h3>

        <p>
        Generations after the righteous people had passed away, people slowly abandoned the worship of Allah and began worshipping idols. Allah chose Nuh عليه السلام to call them back to Him.
        </p>

        <div class="verse-box">

            <p class="quran-arabic">

            إِنَّا أَرْسَلْنَا نُوحًا إِلَىٰ قَوْمِهِ أَنْ أَنْذِرْ قَوْمَكَ مِنْ قَبْلِ أَنْ يَأْتِيَهُمْ عَذَابٌ أَلِيمٌ

            </p>

            <p class="quran-translation">

            "Indeed, We sent Nuh to his people, saying, 'Warn your people before there comes to them a painful punishment.'"

            </p>

            <p class="quran-reference">

            Surah Nuh (71:1)

            </p>

        </div>

        <p>
        Nuh عليه السلام began calling his people to worship Allah alone, warning them of His punishment and inviting them to seek His forgiveness.
        </p>
<h3>🌿 A People Who Turned Away</h3>

<p>

After generations had passed, the people gradually drifted away from the worship of Allah. What had once been a community upon tawhid slowly fell into shirk. They began venerating righteous men who had lived before them. Over time, statues were erected in their memory, and eventually those statues became objects of worship. Among the idols they worshipped were Wadd, Suwa', Yaghuth, Ya'uq, and Nasr.

As corruption spread across the land, Allah chose Nuh عليه السلام as a messenger to call his people back to the truth. His mission was clear: to remind them that none has the right to be worshipped except Allah.

</p>

<div class="verse-box">

<p class="quran-arabic">

إِنَّا أَرْسَلْنَا نُوحًا إِلَىٰ قَوْمِهِ أَنْ أَنْذِرْ قَوْمَكَ مِنْ قَبْلِ أَنْ يَأْتِيَهُمْ عَذَابٌ أَلِيمٌ

</p>

<p class="quran-translation">

"Indeed, We sent Nuh to his people, saying, 'Warn your people before there comes to them a painful punishment.'"

</p>

<p class="quran-reference">

Surah Nuh (71:1)

</p>

</div>

<p>

Nuh عليه السلام stood before his people with compassion, calling them to worship Allah alone. He urged them to fear their Lord, obey His messenger, and seek His forgiveness. He promised that if they turned back to Allah sincerely, He would send abundant rain upon them, increase them in wealth and children, and bless them with flourishing gardens and flowing rivers. But instead of listening, many turned away from the message they had been given.

</p>

<h3>🌿 Calling Them Day and Night</h3>

<p>

Nuh عليه السلام did not give up after his first call. He continued inviting his people to Allah with remarkable patience. He spoke to them during the day and throughout the night. Sometimes he addressed them publicly before the whole community, while at other times he spoke to individuals in private, hoping that a sincere conversation might soften their hearts.

For years, then decades, and eventually centuries, he remained devoted to his mission. His concern was never for himself, but that his people might return to Allah before His punishment came upon them.

</p>

<div class="verse-box">

<p class="quran-arabic">

قَالَ رَبِّ إِنِّي دَعَوْتُ قَوْمِي لَيْلًا وَنَهَارًا ۝ فَلَمْ يَزِدْهُمْ دُعَائِي إِلَّا فِرَارًا

</p>

<p class="quran-translation">

"He said, 'My Lord, indeed I invited my people night and day, but my invitation only increased them in flight.'"

</p>

<p class="quran-reference">

Surah Nuh (71:5–6)

</p>

</div>

<p>

Whenever Nuh عليه السلام called them towards forgiveness, many covered their ears, wrapped themselves in their garments, and stubbornly persisted in disbelief. Pride prevented them from accepting the truth, even though they knew the sincerity of the one who stood before them.

</p>

<div class="verse-box">

<p class="quran-arabic">

وَإِنِّي كُلَّمَا دَعَوْتُهُمْ لِتَغْفِرَ لَهُمْ جَعَلُوا أَصَابِعَهُمْ فِي آذَانِهِمْ وَاسْتَغْشَوْا ثِيَابَهُمْ وَأَصَرُّوا وَاسْتَكْبَرُوا اسْتِكْبَارًا

</p>

<p class="quran-translation">

"And indeed, every time I invited them that You might forgive them, they put their fingers in their ears, covered themselves with their garments, persisted in their disbelief, and were arrogant with great arrogance."

</p>

<p class="quran-reference">

Surah Nuh (71:7)

</p>

</div>

<p>

Still, Nuh عليه السلام continued his mission. He never grew tired of calling them to Allah, giving them every opportunity to repent and return before it was too late.

</p>

<h3>🌿 The Rejection of His People</h3>

<p>

As the years passed, only a small number of people believed in Nuh عليه السلام. The leaders of his people refused to accept his message and looked down upon those who followed him. They argued that if Nuh were truly sent by Allah, then the wealthy and influential would have been the first to believe in him. Instead, they mocked the believers, calling them the lowest among society.

Nuh عليه السلام never judged people by their wealth or status. He knew that honour belongs to Allah alone, and that faith is what truly elevates a person. He refused to drive away those who believed simply to satisfy the demands of the arrogant.

</p>

<div class="verse-box">

<p class="quran-arabic">

قَالُوا أَنُؤْمِنُ لَكَ وَاتَّبَعَكَ الْأَرْذَلُونَ ۝ قَالَ وَمَا عِلْمِي بِمَا كَانُوا يَعْمَلُونَ ۝ إِنْ حِسَابُهُمْ إِلَّا عَلَىٰ رَبِّي لَوْ تَشْعُرُونَ ۝ وَمَا أَنَا بِطَارِدِ الْمُؤْمِنِينَ

</p>

<p class="quran-translation">

"They said, 'Should we believe you while the lowest among us follow you?' He replied, 'I have no knowledge of what they used to do. Their account is only with my Lord, if only you perceived. And I will never drive away the believers.'"

</p>

<p class="quran-reference">

Surah Ash-Shu'ara (26:111–114)

</p>

</div>

<p>

Despite every reminder, the leaders encouraged one another to remain firm upon their false gods. They warned their people not to abandon the idols that their forefathers had worshipped, choosing tradition over the truth that stood before them.

</p>

<div class="verse-box">

<p class="quran-arabic">

وَقَالُوا لَا تَذَرُنَّ آلِهَتَكُمْ وَلَا تَذَرُنَّ وَدًّا وَلَا سُوَاعًا وَلَا يَغُوثَ وَيَعُوقَ وَنَسْرًا

</p>

<p class="quran-translation">

"And they said, 'Never abandon your gods. Never abandon Wadd, nor Suwa', nor Yaghuth, Ya'uq, and Nasr.'"

</p>

<p class="quran-reference">

Surah Nuh (71:23)

</p>

</div>

<p>

After centuries of calling his people with patience and compassion, Nuh عليه السلام turned to Allah. He had delivered the message faithfully, but the hearts of his people remained closed. Allah then informed him that no one else from his people would believe except those who had already accepted faith.

</p>

<div class="verse-box">

<p class="quran-arabic">

وَأُوحِيَ إِلَىٰ نُوحٍ أَنَّهُ لَن يُؤْمِنَ مِن قَوْمِكَ إِلَّا مَن قَدْ آمَنَ فَلَا تَبْتَئِسْ بِمَا كَانُوا يَفْعَلُونَ

</p>

<p class="quran-translation">

"And it was revealed to Nuh, 'None of your people will believe except those who have already believed, so do not grieve over what they have been doing.'"

</p>

<p class="quran-reference">

Surah Hud (11:36)

</p>

</div>

<h3>🌿 Building the Ark</h3>

<p>

After centuries of calling his people with patience, Allah informed Nuh عليه السلام that no one else from his nation would believe besides those who had already accepted the truth. With that, Allah commanded him to begin preparing for what was to come. He was instructed to build an ark under Allah's guidance and protection.

</p>

<div class="verse-box">

<p class="quran-arabic">

وَاصْنَعِ الْفُلْكَ بِأَعْيُنِنَا وَوَحْيِنَا وَلَا تُخَاطِبْنِي فِي الَّذِينَ ظَلَمُوا ۚ إِنَّهُم مُّغْرَقُونَ

</p>

<p class="quran-translation">

"And construct the Ark under Our observation and by Our revelation, and do not address Me concerning those who have wronged. Indeed, they are to be drowned."

</p>

<p class="quran-reference">

Surah Hud (11:37)

</p>

</div>

<p>

As Nuh عليه السلام worked on the Ark, the leaders of his people passed by and mocked him. They laughed at the sight of a ship being built far from the sea and ridiculed him for what they believed was foolishness. But Nuh remained focused on the task Allah had given him.

</p>

<div class="verse-box">

<p class="quran-arabic">

وَيَصْنَعُ الْفُلْكَ وَكُلَّمَا مَرَّ عَلَيْهِ مَلَأٌ مِّن قَوْمِهِ سَخِرُوا مِنْهُ ۚ قَالَ إِن تَسْخَرُوا مِنَّا فَإِنَّا نَسْخَرُ مِنكُمْ كَمَا تَسْخَرُونَ ۝ فَسَوْفَ تَعْلَمُونَ مَن يَأْتِيهِ عَذَابٌ يُخْزِيهِ وَيَحِلُّ عَلَيْهِ عَذَابٌ مُّقِيمٌ

</p>

<p class="quran-translation">

"And he constructed the Ark, and whenever an assembly of his people passed by him, they ridiculed him. He said, 'If you ridicule us, then we will surely ridicule you just as you ridicule us. And you are going to know who will be visited by a punishment that will disgrace him and upon whom a lasting punishment will descend.'"

</p>

<p class="quran-reference">

Surah Hud (11:38–39)

</p>

</div>

<p>

The time appointed by Allah was drawing near. The Ark stood ready, and soon the sign that Allah had promised would appear.

</p>

<h3>🌊 The Flood Begins</h3>

<p>

When Allah's command came, Nuh عليه السلام gathered the believers and those whom Allah had instructed him to take aboard the Ark. As they prepared to embark, he reminded them that their journey would begin and end only by the will of Allah.

</p>

<div class="verse-box">

<p class="quran-arabic">

وَقَالَ ارْكَبُوا فِيهَا بِسْمِ اللَّهِ مَجْرَاهَا وَمُرْسَاهَا ۚ إِنَّ رَبِّي لَغَفُورٌ رَّحِيمٌ

</p>

<p class="quran-translation">

"And he said, 'Board it. In the Name of Allah will be its course and its anchorage. Indeed, my Lord is All-Forgiving, Most Merciful.'"

</p>

<p class="quran-reference">

Surah Hud (11:41)

</p>

</div>

<p>

The Ark began to sail as water poured from the earth and rain descended from the sky. Waves rose like towering mountains, carrying the Ark and all those aboard according to Allah's command.

</p>

<div class="verse-box">

<p class="quran-arabic">

وَهِيَ تَجْرِي بِهِمْ فِي مَوْجٍ كَالْجِبَالِ

</p>

<p class="quran-translation">

"And it sailed with them through waves like mountains."

</p>

<p class="quran-reference">

Surah Hud (11:42)

</p>

</div>

<h3>🌿 A Father's Final Call</h3>

<p>

As the Ark sailed through waves like mountains, Nuh عليه السلام caught sight of one of his sons standing apart from the believers. Though his son had refused to accept the message, Nuh still called to him with the love and concern of a father, hoping he would board the Ark before it was too late.

</p>

<div class="verse-box">

<p class="quran-arabic">

وَنَادَىٰ نُوحٌ ابْنَهُ وَكَانَ فِي مَعْزِلٍ يَا بُنَيَّ ارْكَب مَّعَنَا وَلَا تَكُن مَّعَ الْكَافِرِينَ ۝ قَالَ سَآوِي إِلَىٰ جَبَلٍ يَعْصِمُنِي مِنَ الْمَاءِ ۚ قَالَ لَا عَاصِمَ الْيَوْمَ مِنْ أَمْرِ اللَّهِ إِلَّا مَن رَّحِمَ ۚ وَحَالَ بَيْنَهُمَا الْمَوْجُ فَكَانَ مِنَ الْمُغْرَقِينَ

</p>

<p class="quran-translation">

"And Nuh called to his son, who had separated himself, 'O my dear son, come aboard with us and do not be among the disbelievers.' He replied, 'I will take refuge on a mountain that will protect me from the water.' Nuh said, 'Today there is no protector from the decree of Allah except for whom He has mercy.' Then the waves came between them, and he was among those who drowned."

</p>

<p class="quran-reference">

Surah Hud (11:42–43)

</p>

</div>

<p>

The flood continued until Allah's decree had been fulfilled. Every promise that Allah had made came to pass exactly as He had willed.

</p>

<h3>🌿 A New Beginning</h3>

<p>

When Allah willed for the flood to end, He commanded the earth to absorb its water and the sky to withhold its rain. The waters gradually receded, and the Ark came to rest upon Mount Judi. The trial had come to an end, and a new beginning awaited those who had believed.

</p>

<div class="verse-box">

<p class="quran-arabic">

وَقِيلَ يَا أَرْضُ ابْلَعِي مَاءَكِ وَيَا سَمَاءُ أَقْلِعِي وَغِيضَ الْمَاءُ وَقُضِيَ الْأَمْرُ وَاسْتَوَتْ عَلَى الْجُودِيِّ ۖ وَقِيلَ بُعْدًا لِّلْقَوْمِ الظَّالِمِينَ

</p>

<p class="quran-translation">

"And it was said, 'O earth, swallow your water, and O sky, withhold your rain.' The water subsided, the decree was fulfilled, and the Ark came to rest upon al-Judi. And it was said, 'Away with the wrongdoing people.'"

</p>

<p class="quran-reference">

Surah Hud (11:44)

</p>

</div>

<p>

After the flood had ended, Allah addressed Nuh عليه السلام, granting him peace and blessings as he stepped onto the earth once more. From those who were with him, Allah would allow future generations to flourish, while reminding mankind that every nation would ultimately be accountable to Him.

</p>

<div class="verse-box">

<p class="quran-arabic">

قِيلَ يَا نُوحُ اهْبِطْ بِسَلَامٍ مِّنَّا وَبَرَكَاتٍ عَلَيْكَ وَعَلَىٰ أُمَمٍ مِّمَّن مَّعَكَ ۚ وَأُمَمٌ سَنُمَتِّعُهُمْ ثُمَّ يَمَسُّهُم مِّنَّا عَذَابٌ أَلِيمٌ

</p>

<p class="quran-translation">

"It was said, 'O Nuh, disembark with peace from Us and with blessings upon you and upon the communities that will descend from those with you. As for other communities, We will grant them enjoyment for a time, then a painful punishment from Us will touch them.'"

</p>

<p class="quran-reference">

Surah Hud (11:48)

</p>

</div>

<p>

Thus ended the mission of Nuh عليه السلام. He had conveyed Allah's message faithfully, remained patient through centuries of rejection, and witnessed the fulfillment of Allah's promise. His story would remain in the Qur'an as a reminder for every generation that guidance belongs to Allah, and that His promises are always true.

</p>
        `,
        

        taddabur: `

<p>
Nuh عليه السلام spent centuries calling his people to Allah. He did not change his message to gain acceptance, nor did he abandon his mission when only a few believed. He continued because he knew that success is not measured by how many people respond, but by remaining faithful to what Allah has commanded.
</p>

<p>
His story also reminds us that guidance is a gift from Allah alone. Even the heartfelt plea of a prophet could not benefit someone who chose to reject the truth. This teaches us to make sincere efforts, whether in advising others, raising a family, or improving ourselves, while entrusting the outcome to Allah.
</p>

<p>
When we read the story of Nuh عليه السلام, we are reminded that every trial has an appointed end, every promise of Allah is true, and every act of sincere obedience, no matter how small it may seem, is known to Him.
</p>

`
    },
    ibrahim: {

    name: "Prophet Ibrahim عليه السلام",

    subtitle: "One of the Ulul 'Azm min ar-Rusul",

    about: `Prophet Ibrahim عليه السلام is known as Khalilullah, the Close Friend of Allah. He was chosen by Allah to call his people away from idol worship and towards pure tawhid. Throughout his life, he faced immense trials, yet every test only strengthened his faith and submission to Allah. His unwavering trust, remarkable patience, and complete obedience made him a model for all believers and the father of many prophets who came after him.`,

    story: `

<h3>🌿 A Young Man Searching for the Truth</h3>

<p>

Prophet Ibrahim عليه السلام was born into a society immersed in idol worship. His own father devoted himself to making and caring for idols, while the people around him believed that these lifeless statues possessed power to benefit or harm them.

From a young age, however, Ibrahim was not content to follow the beliefs of those around him without reflection. Allah blessed him with wisdom, insight, and a heart that sincerely sought the truth. While others accepted the customs of their forefathers without question, Ibrahim looked at the world around him and asked the questions that no one else dared to ask.

</p>

<div class="verse-box">

<p class="quran-arabic">

وَإِذْ قَالَ إِبْرَاهِيمُ لِأَبِيهِ آزَرَ أَتَتَّخِذُ أَصْنَامًا آلِهَةً ۖ إِنِّي أَرَاكَ وَقَوْمَكَ فِي ضَلَالٍ مُّبِينٍ

</p>

<p class="quran-translation">

"And when Ibrahim said to his father Azar, 'Do you take idols as gods? Indeed, I see you and your people in clear error.'"

</p>

<p class="quran-reference">

Surah Al-An'am (6:74)

</p>

</div>

<p>

To demonstrate the falsehood of worshipping created things, Allah mentions how Ibrahim reflected upon the signs in the heavens. As night fell, he observed a brilliant star and considered how people might be tempted to worship something so magnificent. But when it disappeared, he realized that what sets cannot be worthy of worship.

He then looked at the moon as it rose, larger and brighter than the stars. Yet when it too disappeared, he understood that it also could not be the Lord.

Finally, he witnessed the sun rising in all its brilliance. It was greater than both the star and the moon, but when it also set beneath the horizon, Ibrahim declared his complete devotion to Allah alone.

</p>

<div class="verse-box">

<p class="quran-arabic">

فَلَمَّا جَنَّ عَلَيْهِ اللَّيْلُ رَأَىٰ كَوْكَبًا ۖ قَالَ هَٰذَا رَبِّي ۖ فَلَمَّا أَفَلَ قَالَ لَا أُحِبُّ الْآفِلِينَ

</p>

<p class="quran-translation">

"When the night covered him, he saw a star and said, 'This is my lord.' But when it set, he said, 'I do not love those that disappear.'"

</p>

<p class="quran-reference">

Surah Al-An'am (6:76)

</p>

</div>

<div class="verse-box">

<p class="quran-arabic">

إِنِّي وَجَّهْتُ وَجْهِيَ لِلَّذِي فَطَرَ السَّمَاوَاتِ وَالْأَرْضَ حَنِيفًا وَمَا أَنَا مِنَ الْمُشْرِكِينَ

</p>

<p class="quran-translation">

"Indeed, I have turned my face toward the One who created the heavens and the earth, inclining toward truth, and I am not among those who associate partners with Allah."

</p>

<p class="quran-reference">

Surah Al-An'am (6:79)

</p>

</div>

<p>

From that moment, Ibrahim عليه السلام devoted his life to calling people back to the worship of Allah alone. His journey would not be easy, but every step he took would bring him closer to his Lord.

</p>

<h3>🌿 Calling His People to the Truth</h3>

<p>

Having recognized that Allah alone is worthy of worship, Ibrahim عليه السلام could no longer remain silent. With wisdom and compassion, he began calling his father and his people away from the idols they had devoted themselves to. Rather than insulting them, he invited them to reflect upon a simple question: how could they worship objects that neither hear, nor see, nor possess the ability to benefit or harm anyone?

</p>

<div class="verse-box">

<p class="quran-arabic">

إِذْ قَالَ لِأَبِيهِ وَقَوْمِهِ مَا هَـٰذِهِ التَّمَاثِيلُ الَّتِي أَنتُمْ لَهَا عَاكِفُونَ

</p>

<p class="quran-translation">

"When he said to his father and his people, 'What are these statues to which you are so devoted?'"

</p>

<p class="quran-reference">

Surah Al-Anbiya (21:52)

</p>

</div>

<p>

Instead of considering his words, they replied that they were merely following the traditions of their forefathers. For them, the customs they had inherited were reason enough to continue worshipping idols.

</p>

<div class="verse-box">

<p class="quran-arabic">

قَالُوا وَجَدْنَا آبَاءَنَا لَهَا عَابِدِينَ

</p>

<p class="quran-translation">

"They said, 'We found our forefathers worshipping them.'"

</p>

<p class="quran-reference">

Surah Al-Anbiya (21:53)

</p>

</div>

<p>

Ibrahim عليه السلام gently exposed the weakness of their argument. Truth is not determined by tradition, but by revelation from Allah. Even if an entire nation follows a path, it does not make that path correct.

</p>

<div class="verse-box">

<p class="quran-arabic">

قَالَ لَقَدْ كُنتُمْ أَنتُمْ وَآبَاؤُكُمْ فِي ضَلَالٍ مُّبِينٍ

</p>

<p class="quran-translation">

"He said, 'Indeed, you and your forefathers have been in clear error.'"

</p>

<p class="quran-reference">

Surah Al-Anbiya (21:54)

</p>

</div>

<p>

The people were astonished by his confidence. Unsure whether he was serious or simply mocking their beliefs, they questioned him further. Ibrahim replied that their true Lord was not an idol carved by human hands, but the Lord of the heavens and the earth, the One who created everything that exists.

</p>

<div class="verse-box">

<p class="quran-arabic">

قَالَ بَل رَّبُّكُمْ رَبُّ السَّمَاوَاتِ وَالْأَرْضِ الَّذِي فَطَرَهُنَّ وَأَنَا عَلَىٰ ذَٰلِكُم مِّنَ الشَّاهِدِينَ

</p>

<p class="quran-translation">

"He said, 'Rather, your Lord is the Lord of the heavens and the earth, who created them, and I am among those who bear witness to that.'"

</p>

<p class="quran-reference">

Surah Al-Anbiya (21:56)

</p>

</div>

<p>

When his people continued to reject the truth, Ibrahim عليه السلام resolved to demonstrate the helplessness of their idols in a way they would never forget.

</p>

<h3>🌿 The Breaking of the Idols</h3>

<p>

Although Ibrahim عليه السلام had repeatedly called his people to worship Allah alone, they continued to cling stubbornly to their idols. Their hearts had become attached to statues carved by human hands, believing they possessed powers that belonged only to Allah.

One day, the people gathered to leave for one of their festivals outside the city. They invited Ibrahim to join them, but he remained behind. When the city had become quiet and the temple stood empty, Ibrahim walked towards the place where the idols were kept.

</p>

<div class="verse-box">

<p class="quran-arabic">

فَنَظَرَ نَظْرَةً فِي النُّجُومِ ۝ فَقَالَ إِنِّي سَقِيمٌ ۝ فَتَوَلَّوْا عَنْهُ مُدْبِرِينَ

</p>

<p class="quran-translation">

"Then he cast a glance at the stars and said, 'Indeed, I am unwell.' So they turned away from him and departed."

</p>

<p class="quran-reference">

Surah As-Saffat (37:88–90)

</p>

</div>

<p>

Now alone, Ibrahim entered the temple. Before him stood rows of idols that his people revered day and night. Offerings of food had been placed before them, yet the idols remained silent and motionless.

Ibrahim addressed them, exposing their helplessness.

</p>

<div class="verse-box">

<p class="quran-arabic">

فَرَاغَ إِلَىٰ آلِهَتِهِمْ فَقَالَ أَلَا تَأْكُلُونَ ۝ مَا لَكُمْ لَا تَنطِقُونَ

</p>

<p class="quran-translation">

"So he slipped away to their gods and said, 'Will you not eat? What is the matter with you that you do not speak?'"

</p>

<p class="quran-reference">

Surah As-Saffat (37:91–92)

</p>

</div>

<p>

Of course, there was no response. They could neither hear his words nor answer him, for they were nothing more than lifeless stone.

Then Ibrahim عليه السلام carried out a plan that would force his people to confront the truth. He struck the idols one after another until they lay shattered across the floor. Only the largest idol was left standing, and upon it he placed the axe.

</p>

<div class="verse-box">

<p class="quran-arabic">

فَجَعَلَهُمْ جُذَاذًا إِلَّا كَبِيرًا لَّهُمْ لَعَلَّهُمْ إِلَيْهِ يَرْجِعُونَ

</p>

<p class="quran-translation">

"So he reduced them to fragments, except for the largest of them, so that they might return to it."

</p>

<p class="quran-reference">

Surah Al-Anbiya (21:58)

</p>

</div>

<p>

When the people returned from their festival, they were horrified. The idols they had worshipped for generations lay broken before their eyes. Shock quickly turned to anger as they demanded to know who could have committed such an act.

</p>

<div class="verse-box">

<p class="quran-arabic">

قَالُوا مَن فَعَلَ هَٰذَا بِآلِهَتِنَا إِنَّهُ لَمِنَ الظَّالِمِينَ

</p>

<p class="quran-translation">

"They said, 'Who has done this to our gods? Surely he is one of the wrongdoers.'"

</p>

<p class="quran-reference">

Surah Al-Anbiya (21:59)

</p>

</div>

<p>

Some among them remembered a young man who had spoken openly against the idols. His name was Ibrahim.

They brought him before the people to answer for what had happened.

</p>

<div class="verse-box">

<p class="quran-arabic">

قَالُوا سَمِعْنَا فَتًى يَذْكُرُهُمْ يُقَالُ لَهُ إِبْرَاهِيمُ

</p>

<p class="quran-translation">

"They said, 'We heard a young man speaking against them. He is called Ibrahim.'"

</p>

<p class="quran-reference">

Surah Al-Anbiya (21:60)

</p>

</div>

<p>

Standing before his people, Ibrahim did not respond with fear. Instead, he directed them to the only idol left standing and invited them to think for themselves.

</p>

<h3>🌿 Before His People</h3>

<p>

Ibrahim عليه السلام was brought before the people. The one who had spoken against their idols now stood before an entire nation demanding answers. They questioned him directly, asking whether he was responsible for destroying their gods.

</p>

<div class="verse-box">

<p class="quran-arabic">

قَالُوا أَأَنتَ فَعَلْتَ هَٰذَا بِآلِهَتِنَا يَا إِبْرَاهِيمُ

</p>

<p class="quran-translation">

"They said, 'Was it you who did this to our gods, O Ibrahim?'"

</p>

<p class="quran-reference">

Surah Al-Anbiya (21:62)

</p>

</div>

<p>

Rather than answering in a way they expected, Ibrahim directed their attention to the only idol that remained standing. His response exposed the contradiction in their beliefs and invited them to think for themselves.

</p>

<div class="verse-box">

<p class="quran-arabic">

قَالَ بَلْ فَعَلَهُ كَبِيرُهُمْ هَٰذَا فَاسْأَلُوهُمْ إِن كَانُوا يَنطِقُونَ

</p>

<p class="quran-translation">

"He said, 'Rather, this largest one did it. So ask them, if they are able to speak.'"

</p>

<p class="quran-reference">

Surah Al-Anbiya (21:63)

</p>

</div>

<p>

For a brief moment, silence filled the gathering.

The people knew the truth. The idols could not speak. They could not defend themselves. They could not answer even the simplest question. Ibrahim had not merely broken their statues; he had shattered the false beliefs upon which their worship was built.

The Qur'an tells us that they turned to one another, admitting what they already knew deep inside.

</p>

<div class="verse-box">

<p class="quran-arabic">

فَرَجَعُوا إِلَىٰ أَنفُسِهِمْ فَقَالُوا إِنَّكُمْ أَنتُمُ الظَّالِمُونَ

</p>

<p class="quran-translation">

"So they turned to one another and said, 'Indeed, it is you yourselves who are the wrongdoers.'"

</p>

<p class="quran-reference">

Surah Al-Anbiya (21:64)

</p>

</div>

<p>

It was a remarkable moment. For an instant, they recognized the weakness of their own arguments. They realized that idols which could neither speak nor defend themselves could never deserve worship.

But instead of accepting the truth, pride overcame them.

</p>

<div class="verse-box">

<p class="quran-arabic">

ثُمَّ نُكِسُوا عَلَىٰ رُءُوسِهِمْ لَقَدْ عَلِمْتَ مَا هَٰؤُلَاءِ يَنطِقُونَ

</p>

<p class="quran-translation">

"Then they reverted to their old way of thinking and said, 'You already know that these idols cannot speak.'"

</p>

<p class="quran-reference">

Surah Al-Anbiya (21:65)

</p>

</div>

<p>

Ibrahim seized the opportunity to remind them of the obvious truth. If the idols could neither speak, nor hear, nor benefit anyone, why were they worshipping them instead of Allah?

</p>

<div class="verse-box">

<p class="quran-arabic">

قَالَ أَفَتَعْبُدُونَ مِن دُونِ اللَّهِ مَا لَا يَنفَعُكُمْ شَيْئًا وَلَا يَضُرُّكُمْ ۝ أُفٍّ لَّكُمْ وَلِمَا تَعْبُدُونَ مِن دُونِ اللَّهِ ۖ أَفَلَا تَعْقِلُونَ

</p>

<p class="quran-translation">

"He said, 'Do you then worship, instead of Allah, that which can neither benefit nor harm you? Shame upon you and upon what you worship besides Allah. Will you not then use your reason?'"

</p>

<p class="quran-reference">

Surah Al-Anbiya (21:66–67)

</p>

</div>

<p>

Unable to answer Ibrahim's clear proof, the people chose force over reason. Rather than reflecting upon the truth, they decided that the only way to silence him was to destroy him.

Their next decision would become one of the most unforgettable moments in the Qur'an.

</p>

<h3>🌿 The Fire That Could Not Burn</h3>

<p>

Unable to refute Ibrahim's arguments, his people abandoned reason altogether. Rather than accepting the truth, they resolved to silence him forever. They gathered wood in enormous quantities and prepared a blazing fire unlike anything they had made before. Their intention was not merely to punish Ibrahim, but to make him an example for anyone who dared oppose their false gods.

</p>

<div class="verse-box">

<p class="quran-arabic">

قَالُوا حَرِّقُوهُ وَانصُرُوا آلِهَتَكُمْ إِن كُنتُمْ فَاعِلِينَ

</p>

<p class="quran-translation">

"They said, 'Burn him and support your gods, if you are going to act.'"

</p>

<p class="quran-reference">

Surah Al-Anbiya (21:68)

</p>

</div>

<p>

The fire grew so intense that the people could not even approach it. They placed Ibrahim عليه السلام into a catapult and hurled him towards the flames, believing that this would be the end of the man who had challenged their beliefs.

But Ibrahim was never alone. His trust was not in his own strength, nor in any means of escape. His trust was entirely in Allah, the Lord of the heavens and the earth.

Then came one of the most powerful commands in the entire Qur'an.

</p>

<div class="verse-box">

<p class="quran-arabic">

قُلْنَا يَا نَارُ كُونِي بَرْدًا وَسَلَامًا عَلَىٰ إِبْرَاهِيمَ

</p>

<p class="quran-translation">

"We said, 'O fire, be coolness and safety upon Ibrahim.'"

</p>

<p class="quran-reference">

Surah Al-Anbiya (21:69)

</p>

</div>

<p>

The same fire that burns everything by Allah's permission was commanded not only to become cool, but also to be safe. Allah protected His prophet completely. What the people intended as a public humiliation became one of the greatest signs of Allah's power.

Their plan failed, while Allah's promise prevailed.

</p>

<div class="verse-box">

<p class="quran-arabic">

وَأَرَادُوا بِهِ كَيْدًا فَجَعَلْنَاهُمُ الْأَخْسَرِينَ

</p>

<p class="quran-translation">

"They intended to harm him, but We made them the greatest losers."

</p>

<p class="quran-reference">

Surah Al-Anbiya (21:70)

</p>

</div>

<p>

After witnessing Allah's protection, Ibrahim عليه السلام continued upon his mission. The rejection of his people did not weaken his resolve. Instead, it marked the beginning of a new chapter in his life, one that would take him far from his homeland in complete reliance upon Allah.

</p>

<h3>🌿 A Journey of Complete Trust</h3>

<p>

After Allah saved Ibrahim عليه السلام from the fire, he remained steadfast upon the truth. Although many among his people rejected his message, Ibrahim never doubted the promise of his Lord. Leaving behind his homeland, he set out solely for the sake of Allah, placing his trust entirely in Him.

</p>

<div class="verse-box">

<p class="quran-arabic">

وَقَالَ إِنِّي ذَاهِبٌ إِلَىٰ رَبِّي سَيَهْدِينِ

</p>

<p class="quran-translation">

"And he said, 'Indeed, I am going to my Lord. He will guide me.'"

</p>

<p class="quran-reference">

Surah As-Saffat (37:99)

</p>

</div>

<p>

As the years passed, Ibrahim عليه السلام made a heartfelt supplication to Allah, asking for a righteous child. Though he had grown old, he never lost hope in the mercy of his Lord.

</p>

<div class="verse-box">

<p class="quran-arabic">

رَبِّ هَبْ لِي مِنَ الصَّالِحِينَ

</p>

<p class="quran-translation">

"My Lord, grant me a righteous child."

</p>

<p class="quran-reference">

Surah As-Saffat (37:100)

</p>

</div>

<p>

Allah answered his prayer with glad tidings of a forbearing son. It was a gift that Ibrahim had long hoped for, yet this blessing would one day become one of the greatest tests of his life.

</p>

<div class="verse-box">

<p class="quran-arabic">

فَبَشَّرْنَاهُ بِغُلَامٍ حَلِيمٍ

</p>

<p class="quran-translation">

"So We gave him good news of a forbearing boy."

</p>

<p class="quran-reference">

Surah As-Saffat (37:101)

</p>

</div>

<p>

<p>

Some time later, Allah commanded Ibrahim عليه السلام to take his wife Hajar and their infant son Isma'il to a barren valley unlike any other. It was a place with no rivers, no crops, and no people. To anyone looking with worldly eyes, it seemed impossible that life could exist there.

Yet Ibrahim did not question the command of his Lord. Trusting completely in Allah, he journeyed with his family until he reached the valley where the Sacred House would one day stand.

After leaving a small supply of dates and water, Ibrahim turned to leave. Hajar followed him, calling out, "O Ibrahim! Where are you going, leaving us in this valley where there is no one and nothing?"

He did not answer.

She asked again and again until finally she said,

"Has Allah commanded you to do this?"

Ibrahim simply replied,

"Yes."

At that moment, her heart became tranquil. She said,

"Then Allah will never abandon us."

As Ibrahim walked away, he turned towards the Sacred House's location and raised his hands in supplication. Allah preserved this beautiful du'a forever in the Qur'an.

</p>

<div class="verse-box">

<p class="quran-arabic">

رَّبَّنَا إِنِّي أَسْكَنتُ مِن ذُرِّيَّتِي بِوَادٍ غَيْرِ ذِي زَرْعٍ عِندَ بَيْتِكَ الْمُحَرَّمِ رَبَّنَا لِيُقِيمُوا الصَّلَاةَ فَاجْعَلْ أَفْئِدَةً مِّنَ النَّاسِ تَهْوِي إِلَيْهِمْ وَارْزُقْهُم مِّنَ الثَّمَرَاتِ لَعَلَّهُمْ يَشْكُرُونَ

</p>

<p class="quran-translation">

"Our Lord, I have settled some of my descendants in an uncultivated valley near Your Sacred House, our Lord, so that they may establish prayer. So make the hearts of people incline toward them, and provide them with fruits so that they may be grateful."

</p>

<p class="quran-reference">

Surah Ibrahim (14:37)

</p>

</div>

<p>

This supplication reveals the true purpose behind Ibrahim's journey. He did not leave his family in Makkah to seek comfort or worldly gain. His greatest concern was that they would remain devoted to the worship of Allah. Before asking for provision, he first asked that they establish prayer, teaching us that our relationship with Allah must always come before our worldly needs.

He then prayed that the hearts of people would be drawn to this valley and that Allah would provide its people with sustenance. Looking at Makkah today, we witness the fulfillment of this prayer. Millions of believers long to visit the Sacred House each year, and despite being surrounded by barren mountains, Allah has continued to provide for its people throughout history.

</p>

<p>

Soon, the small supply of food and water was exhausted. As baby Isma'il grew thirsty, Hajar searched desperately for water. She ran between the hills of Safa and Marwah seven times, hoping to find help or a passing traveller, but the valley remained silent.

Then Allah sent Jibril عليه السلام. He struck the ground near the feet of the infant Isma'il, and by Allah's permission, pure water burst forth from the earth. Hajar hurried to gather the flowing water around it, saying, "Zam, Zam," meaning, "Gather, gather."

That blessed spring became known as Zamzam. It has continued to flow for thousands of years, nourishing millions of people and remaining one of Allah's greatest signs.

As travellers discovered the spring, families began settling in the valley. What was once an empty desert became the city of Makkah, the home of the Ka'bah and the destination toward which Muslims around the world turn in every prayer.

</p>
<h3>🌿 The Greatest Test</h3>

<p>

Years passed, and Isma'il عليه السلام grew into a righteous young man. He worked alongside his father, shared in his faith, and became a source of joy after years of longing.

Then came a test unlike any Ibrahim عليه السلام had faced before.

Allah showed him in a dream that he was sacrificing his beloved son. The dreams of the prophets are revelation, so Ibrahim knew this was a command from Allah. The very son he had prayed for, the son through whom Allah had blessed him, was now the one he was commanded to sacrifice.

Yet Ibrahim did not hesitate in obeying his Lord.

</p>

<div class="verse-box">

<p class="quran-arabic">

فَلَمَّا بَلَغَ مَعَهُ السَّعْيَ قَالَ يَا بُنَيَّ إِنِّي أَرَىٰ فِي الْمَنَامِ أَنِّي أَذْبَحُكَ فَانظُرْ مَاذَا تَرَىٰ

</p>

<p class="quran-translation">

"Then, when he was old enough to work with him, Ibrahim said, 'O my dear son, indeed I have seen in a dream that I must sacrifice you, so consider what you think.'"

</p>

<p class="quran-reference">

Surah As-Saffat (37:102)</p>

</div>

<p>

What followed is one of the most remarkable responses recorded in the Qur'an.

Instead of fear, anger, or hesitation, Isma'il عليه السلام answered with complete trust in Allah. His words reflected the same faith that filled his father's heart.

</p>

<div class="verse-box">

<p class="quran-arabic">

قَالَ يَا أَبَتِ افْعَلْ مَا تُؤْمَرُ ۖ سَتَجِدُنِي إِن شَاءَ اللَّهُ مِنَ الصَّابِرِينَ

</p>

<p class="quran-translation">

"He said, 'O my dear father, do as you have been commanded. If Allah wills, you will find me among the patient.'"

</p>

<p class="quran-reference">

Surah As-Saffat (37:102)</p>

</div>

<p>

Father and son walked together, each submitting to the command of Allah with hearts full of certainty. Neither questioned Allah's wisdom, for they knew that whatever Allah commands is always best.

When they reached the place of sacrifice, Ibrahim prepared to carry out the command he had been given. This was not a test of love for his son, but a test of whether anything in his heart was dearer to him than obedience to Allah.

</p>

<div class="verse-box">

<p class="quran-arabic">

فَلَمَّا أَسْلَمَا وَتَلَّهُ لِلْجَبِينِ

</p>

<p class="quran-translation">

"Then, when they had both submitted, and Ibrahim laid him down upon his forehead..."

</p>

<p class="quran-reference">

Surah As-Saffat (37:103)</p>

</div>

<p>

At that very moment, after Ibrahim had shown complete obedience and Isma'il had shown complete submission, Allah called out to His beloved prophet.

</p>

<div class="verse-box">

<p class="quran-arabic">

وَنَادَيْنَاهُ أَن يَا إِبْرَاهِيمُ ۝ قَدْ صَدَّقْتَ الرُّؤْيَا ۚ إِنَّا كَذَٰلِكَ نَجْزِي الْمُحْسِنِينَ

</p>

<p class="quran-translation">

"We called out to him, 'O Ibrahim! You have fulfilled the vision.' Indeed, this is how We reward those who excel in doing good."

</p>

<p class="quran-reference">

Surah As-Saffat (37:104–105)</p>

</div>

<p>

The test had never been about taking Isma'il's life. It was about proving the sincerity of Ibrahim's faith. Once that sincerity had been made clear, Allah replaced Isma'il with a magnificent sacrifice.

</p>

<div class="verse-box">

<p class="quran-arabic">

وَفَدَيْنَاهُ بِذِبْحٍ عَظِيمٍ

</p>

<p class="quran-translation">

"And We ransomed him with a great sacrifice."

</p>

<p class="quran-reference">

Surah As-Saffat (37:107)</p>

</div>

<p>

Through this event, Allah established a legacy that believers continue to remember every year during Eid al-Adha. It remains a lasting reminder that true submission is to place Allah above everything else, trusting that whatever He decrees is filled with wisdom and mercy.

</p>

<h3>🕋 Raising the Foundations of the Ka'bah</h3>

<p>

Many years after the great test, Allah reunited Ibrahim عليه السلام and his son Isma'il عليه السلام for one of the greatest honors ever given to mankind. Allah commanded them to raise the foundations of His Sacred House, the Ka'bah, so that it would become a place where people would worship Him alone until the end of time.

Father and son worked together with complete humility. Although they had been entrusted with such an honorable task, they did not assume their efforts would automatically be accepted. Instead, with every stone they raised, they turned to Allah in supplication.

</p>

<div class="verse-box">

<p class="quran-arabic">

وَإِذْ يَرْفَعُ إِبْرَاهِيمُ الْقَوَاعِدَ مِنَ الْبَيْتِ وَإِسْمَاعِيلُ رَبَّنَا تَقَبَّلْ مِنَّا ۖ إِنَّكَ أَنتَ السَّمِيعُ الْعَلِيمُ

</p>

<p class="quran-translation">

"And as Ibrahim and Isma'il raised the foundations of the House, they prayed, 'Our Lord, accept this from us. Indeed, You alone are the All-Hearing, the All-Knowing.'"

</p>

<p class="quran-reference">

Surah Al-Baqarah (2:127)

</p>

</div>

<p>

Even while carrying out Allah's command, their hearts remained filled with humility. They understood that the value of any deed lies not only in performing it, but in Allah accepting it.

Their supplications continued, asking Allah to keep them firm upon submission and to make generations after them devoted to His worship.

</p>

<div class="verse-box">

<p class="quran-arabic">

رَبَّنَا وَاجْعَلْنَا مُسْلِمَيْنِ لَكَ وَمِن ذُرِّيَّتِنَا أُمَّةً مُّسْلِمَةً لَّكَ وَأَرِنَا مَنَاسِكَنَا وَتُبْ عَلَيْنَا ۖ إِنَّكَ أَنتَ التَّوَّابُ الرَّحِيمُ

</p>

<p class="quran-translation">

"Our Lord, make us submissive to You, and from our descendants raise a nation submissive to You. Show us our rites of worship and accept our repentance. Indeed, You are the Accepting of Repentance, the Most Merciful."

</p>

<p class="quran-reference">

Surah Al-Baqarah (2:128)

</p>

</div>

<p>

Then Ibrahim عليه السلام made a remarkable supplication. He asked Allah to send, from among his descendants, a messenger who would recite Allah's verses, teach the Book and wisdom, and purify the people.

Centuries later, Allah answered this prayer through the sending of Prophet Muhammad ﷺ.

</p>

<div class="verse-box">

<p class="quran-arabic">

رَبَّنَا وَابْعَثْ فِيهِمْ رَسُولًا مِّنْهُمْ يَتْلُو عَلَيْهِمْ آيَاتِكَ وَيُعَلِّمُهُمُ الْكِتَابَ وَالْحِكْمَةَ وَيُزَكِّيهِمْ ۚ إِنَّكَ أَنتَ الْعَزِيزُ الْحَكِيمُ

</p>

<p class="quran-translation">

"Our Lord, send among them a messenger from themselves who will recite to them Your verses, teach them the Book and wisdom, and purify them. Indeed, You are the Almighty, the All-Wise."

</p>

<p class="quran-reference">

Surah Al-Baqarah (2:129)

</p>

</div>

<p>

The Ka'bah that Ibrahim and Isma'il built still stands today as the heart of the Muslim world. Five times each day, millions of believers turn towards it in prayer, and every year countless pilgrims gather around it during Hajj, answering the call that Allah commanded Ibrahim to proclaim to mankind.

The legacy of Ibrahim عليه السلام did not end with his lifetime. It lives on in every sincere act of worship directed to Allah alone.

</p>

`,

    taddabur: `

<p>

The life of Ibrahim عليه السلام teaches us that submission to Allah is not a single moment but a lifelong journey. Again and again, he was tested: he stood against the beliefs of his people, endured the fire, left his homeland, entrusted his family to Allah in a barren valley, and was even willing to sacrifice the son he loved most. Every test became another opportunity to place Allah above everything else.

</p>

<p>

One of the most beautiful lessons from Ibrahim's story is his humility. Even while building the Ka'bah, one of the greatest acts of worship in history, he did not rely on his own efforts. Instead, he prayed, "Our Lord, accept this from us." It reminds us that no matter how many good deeds we perform, our hearts should always seek Allah's acceptance rather than admiration from people.

</p>

<p>

The story of Ibrahim عليه السلام invites each of us to ask ourselves: What am I holding onto more tightly than my trust in Allah? Like Ibrahim, true success is found in surrendering our hearts completely to our Lord, knowing that every command of Allah is rooted in perfect wisdom, mercy, and love for His servants.

</p>

`

},

musa: {

    name: "Prophet Musa عليه السلام",

    subtitle: "One of the Ulul 'Azm min ar-Rusul",

    about: `Prophet Musa عليه السلام was one of the greatest messengers of Allah and among the Ulul 'Azm min ar-Rusul. Allah chose him to deliver the Children of Israel from the oppression of Fir'awn and honored him by speaking to him directly. From his miraculous rescue as an infant to the parting of the sea and the revelation of the Tawrah, his life was filled with extraordinary signs of Allah's power. More than any other prophet, Musa's story is repeated throughout the Qur'an, teaching timeless lessons of faith, patience, courage, repentance, and complete reliance upon Allah in the face of even the greatest trials.`,

    story: `

<h3>🌿 A Child Destined for Greatness</h3>

<p>

Long before Musa عليه السلام was born, the Children of Israel lived under the rule of Fir'awn in Egypt. What had once begun as a place of refuge had become a land of oppression. Fir'awn divided the people into classes, exalting himself while humiliating the Children of Israel. He enslaved them, burdened them with hardship, and ruled with arrogance and tyranny.

Fearing that a boy from among the Children of Israel would one day become the cause of his downfall, Fir'awn ordered that every newborn male child be killed, while the girls were spared. Mothers lived in constant fear, knowing that the birth of a son could mean heartbreak before they even had the chance to hold him.

The Qur'an introduces this chapter of Musa's life by describing the corruption that had spread throughout the land.

</p>

<div class="verse-box">

<p class="quran-arabic">

إِنَّ فِرْعَوْنَ عَلَا فِي الْأَرْضِ وَجَعَلَ أَهْلَهَا شِيَعًا يَسْتَضْعِفُ طَائِفَةً مِّنْهُمْ يُذَبِّحُ أَبْنَاءَهُمْ وَيَسْتَحْيِي نِسَاءَهُمْ ۚ إِنَّهُ كَانَ مِنَ الْمُفْسِدِينَ

</p>

<p class="quran-translation">

"Indeed, Fir'awn exalted himself in the land and divided its people into groups, oppressing one group among them, slaughtering their sons while sparing their women. Indeed, he was one of the corrupters."

</p>

<p class="quran-reference">

Surah Al-Qasas (28:4)

</p>

</div>

<p>

But while Fir'awn believed that his power could determine the future, Allah had already decreed a plan that no king could prevent. The very child whose birth Fir'awn feared was about to enter the world, not outside his reach, but under Allah's complete protection.

Allah declares His intention immediately after describing Fir'awn's oppression.

</p>

<div class="verse-box">

<p class="quran-arabic">

وَنُرِيدُ أَن نَّمُنَّ عَلَى الَّذِينَ اسْتُضْعِفُوا فِي الْأَرْضِ وَنَجْعَلَهُمْ أَئِمَّةً وَنَجْعَلَهُمُ الْوَارِثِينَ ۝ وَنُمَكِّنَ لَهُمْ فِي الْأَرْضِ وَنُرِيَ فِرْعَوْنَ وَهَامَانَ وَجُنُودَهُمَا مِنْهُم مَّا كَانُوا يَحْذَرُونَ

</p>

<p class="quran-translation">

"But We intended to show favor to those who were oppressed in the land, to make them leaders and heirs, to establish them in the land, and to show Fir'awn, Haman, and their soldiers the very thing they feared."

</p>

<p class="quran-reference">

Surah Al-Qasas (28:5–6)

</p>

</div>

<p>

Soon after, Musa عليه السلام was born.

To his mother, he was a beloved child. To Fir'awn, he would have been another infant marked for death. But to Allah, he was a prophet chosen for a great mission.

As the danger grew, Allah inspired Musa's mother with instructions unlike anything she could have imagined. They required immense faith, for they went against every instinct of a mother's heart.

</p>

<div class="verse-box">

<p class="quran-arabic">

وَأَوْحَيْنَا إِلَىٰ أُمِّ مُوسَىٰ أَنْ أَرْضِعِيهِ ۖ فَإِذَا خِفْتِ عَلَيْهِ فَأَلْقِيهِ فِي الْيَمِّ وَلَا تَخَافِي وَلَا تَحْزَنِي ۖ إِنَّا رَادُّوهُ إِلَيْكِ وَجَاعِلُوهُ مِنَ الْمُرْسَلِينَ

</p>

<p class="quran-translation">

"And We inspired the mother of Musa, 'Nurse him. But when you fear for him, cast him into the river, and do not fear nor grieve. Indeed, We shall return him to you and make him one of the messengers.'"

</p>

<p class="quran-reference">

Surah Al-Qasas (28:7)

</p>

</div>

<p>

Every mother seeks to protect her child by holding them close. Yet Allah commanded Musa's mother to place her infant into the river. What appeared to be the greatest risk was, in reality, the safest place for him, because he was under the care and protection of Allah.

Trusting her Lord completely, she obeyed. The river carried the small chest downstream until it reached the household of the very man who had ordered the killing of boys like Musa.

There, Allah's plan unfolded in a way that no human being could have imagined.

</p>

<h3>🌿 Allah's Promise Fulfilled</h3>

<p>

After placing her infant into the river, Musa's mother returned home with a heart filled with both faith and sorrow. She trusted Allah's promise, yet the pain of being separated from her child was unlike anything she had ever experienced.

Allah describes the state of her heart in the Qur'an. She was so overcome with emotion that she almost revealed the truth about her son, had Allah not strengthened her heart and made her steadfast.

</p>

<div class="verse-box">

<p class="quran-arabic">

وَأَصْبَحَ فُؤَادُ أُمِّ مُوسَىٰ فَارِغًا ۖ إِن كَادَتْ لَتُبْدِي بِهِ لَوْلَا أَن رَّبَطْنَا عَلَىٰ قَلْبِهَا لِتَكُونَ مِنَ الْمُؤْمِنِينَ

</p>

<p class="quran-translation">

"And the heart of Musa's mother became empty. She was about to disclose his identity had We not strengthened her heart so that she would remain among the believers."

</p>

<p class="quran-reference">

Surah Al-Qasas (28:10)

</p>

</div>

<p>

Wanting to know what had become of her son, she asked Musa's sister to quietly follow the basket while remaining unnoticed.

</p>

<div class="verse-box">

<p class="quran-arabic">

وَقَالَتْ لِأُخْتِهِ قُصِّيهِ ۖ فَبَصُرَتْ بِهِ عَن جُنُبٍ وَهُمْ لَا يَشْعُرُونَ

</p>

<p class="quran-translation">

"And she said to his sister, 'Follow him.' So she watched him from a distance while they were unaware."

</p>

<p class="quran-reference">

Surah Al-Qasas (28:11)

</p>

</div>

<p>

Meanwhile, the basket reached the palace of Fir'awn. The child whom Fir'awn feared most had arrived at his own doorstep.

When the infant was brought before Fir'awn, it was his wife, Asiyah, whose heart was moved with compassion. She pleaded that the child be spared, hoping he might become a comfort to them.

</p>

<div class="verse-box">

<p class="quran-arabic">

وَقَالَتِ امْرَأَتُ فِرْعَوْنَ قُرَّةُ عَيْنٍ لِّي وَلَكَ ۖ لَا تَقْتُلُوهُ عَسَىٰ أَن يَنفَعَنَا أَوْ نَتَّخِذَهُ وَلَدًا وَهُمْ لَا يَشْعُرُونَ

</p>

<p class="quran-translation">

"And the wife of Fir'awn said, 'He will be a comfort to my eyes and yours. Do not kill him. Perhaps he may benefit us, or we may adopt him as a son.' But they did not perceive what Allah had planned."

</p>

<p class="quran-reference">

Surah Al-Qasas (28:9)

</p>

</div>

<p>

Although Musa was now safe inside the palace, Allah had not yet completed His promise. The infant refused every woman brought to nurse him. No matter who they tried, he would not drink.

This too was part of Allah's perfect plan.

</p>

<div class="verse-box">

<p class="quran-arabic">

وَحَرَّمْنَا عَلَيْهِ الْمَرَاضِعَ مِن قَبْلُ

</p>

<p class="quran-translation">

"And We had already prevented him from accepting any nursing mother."

</p>

<p class="quran-reference">

Surah Al-Qasas (28:12)

</p>

</div>

<p>

Seeing the concern within the palace, Musa's sister stepped forward with wisdom. Without revealing who she was, she suggested a household that would care for the child sincerely and nurse him well.

The people of the palace agreed, unaware that she was speaking of Musa's own mother.

Soon, the very woman who had tearfully placed her son into the river was invited into Fir'awn's palace to care for him. Allah not only reunited her with her child but allowed her to raise him while he remained under the protection of the palace itself.

</p>

<div class="verse-box">

<p class="quran-arabic">

فَرَدَدْنَاهُ إِلَىٰ أُمِّهِ كَيْ تَقَرَّ عَيْنُهَا وَلَا تَحْزَنَ وَلِتَعْلَمَ أَنَّ وَعْدَ اللَّهِ حَقٌّ وَلَٰكِنَّ أَكْثَرَهُمْ لَا يَعْلَمُونَ

</p>

<p class="quran-translation">

"So We returned him to his mother, that her eyes might be comforted, that she would not grieve, and that she would know that the promise of Allah is true. But most people do not know."

</p>

<p class="quran-reference">

Surah Al-Qasas (28:13)

</p>

</div>

<p>

What seemed like the most frightening command a mother could receive became the very means by which Allah fulfilled His promise. Musa was protected from Fir'awn, returned safely to his mother, and raised under circumstances that only Allah could have arranged.

Long before Musa would stand before Fir'awn as a prophet, Allah was already preparing every step of his journey.

</p>

<h3>🌿 A Journey Begins</h3>

<p>

Years passed, and Musa عليه السلام grew from a protected child into a strong and capable young man. Raised within the household of Fir'awn, he witnessed both the luxury of the palace and the suffering of the Children of Israel. Though he lived among the Egyptians, his heart remained connected to the people from whom he came.

Allah nurtured Musa throughout these years, preparing him for a mission that neither he nor those around him yet knew. Every experience, every challenge, and every blessing was part of Allah's perfect plan.

When Musa reached maturity, Allah blessed him with wisdom, sound judgment, and knowledge.

</p>

<div class="verse-box">

<p class="quran-arabic">

وَلَمَّا بَلَغَ أَشُدَّهُ وَاسْتَوَىٰ آتَيْنَاهُ حُكْمًا وَعِلْمًا ۚ وَكَذَٰلِكَ نَجْزِي الْمُحْسِنِينَ

</p>

<p class="quran-translation">

"And when he reached his full strength and maturity, We granted him wisdom and knowledge. Thus do We reward those who excel in doing good."

</p>

<p class="quran-reference">

Surah Al-Qasas (28:14)

</p>

</div>

<p>

One day, Musa entered the city at a time when its people were unaware and the streets were relatively quiet. There he found two men fighting. One was from the Children of Israel, while the other was an Egyptian from Fir'awn's people.

The man from the Children of Israel recognized Musa and cried out for his help against the Egyptian.

Without intending to take a life, Musa stepped forward and struck the Egyptian with a single blow to stop the fight.

</p>

<div class="verse-box">

<p class="quran-arabic">

فَوَكَزَهُ مُوسَىٰ فَقَضَىٰ عَلَيْهِ ۖ قَالَ هَٰذَا مِنْ عَمَلِ الشَّيْطَانِ ۖ إِنَّهُ عَدُوٌّ مُّضِلٌّ مُّبِينٌ

</p>

<p class="quran-translation">

"So Musa struck him and unintentionally caused his death. Musa said, 'This is from the work of Shaytan. Indeed, he is a clear enemy who leads people astray.'"

</p>

<p class="quran-reference">

Surah Al-Qasas (28:15)

</p>

</div>

<p>

The moment Musa realized what had happened, he did not make excuses for himself or blame others. He immediately turned to Allah in sincere repentance, recognizing his mistake and seeking his Lord's forgiveness.

</p>
<p>

Filled with regret, Musa عليه السلام realized the gravity of what had happened. Although he had not intended to kill the man, a life had been lost because of his action.

Rather than trying to defend himself or place the blame on someone else, Musa immediately acknowledged his mistake before Allah. He knew that the door of repentance is always open for the one who returns sincerely to his Lord.

So he raised his hands and made a heartfelt supplication.

</p>

<div class="verse-box">

<p class="quran-arabic">

قَالَ رَبِّ إِنِّي ظَلَمْتُ نَفْسِي فَاغْفِرْ لِي ۖ فَغَفَرَ لَهُ ۚ إِنَّهُ هُوَ الْغَفُورُ الرَّحِيمُ

</p>

<p class="quran-translation">

"He said, 'My Lord, indeed I have wronged myself, so forgive me.' So Allah forgave him. Indeed, He is the All-Forgiving, the Most Merciful."

</p>

<p class="quran-reference">

Surah Al-Qasas (28:16)

</p>

</div>

<p>

Allah accepted Musa's repentance immediately. This moment teaches us one of the greatest lessons in the Qur'an: no matter how serious our mistakes may be, sincere repentance is always met with Allah's mercy.

Having experienced Allah's forgiveness, Musa made a firm promise to his Lord.

</p>

<div class="verse-box">

<p class="quran-arabic">

قَالَ رَبِّ بِمَا أَنْعَمْتَ عَلَيَّ فَلَنْ أَكُونَ ظَهِيرًا لِّلْمُجْرِمِينَ

</p>

<p class="quran-translation">

"He said, 'My Lord, because You have bestowed Your favor upon me, I will never again support the wrongdoing people.'"

</p>

<p class="quran-reference">

Surah Al-Qasas (28:17)

</p>

</div>

<p>

The following morning, Musa entered the city cautiously, aware that news of the previous day's incident could spread at any moment. As he walked through the streets, he suddenly saw the same man from the Children of Israel calling out to him once again, this time involved in another dispute.

Realizing that the man was repeatedly getting himself into trouble, Musa rebuked him.

</p>

<div class="verse-box">

<p class="quran-arabic">

فَلَمَّا أَنْ أَرَادَ أَن يَبْطِشَ بِالَّذِي هُوَ عَدُوٌّ لَّهُمَا قَالَ يَا مُوسَىٰ أَتُرِيدُ أَن تَقْتُلَنِي كَمَا قَتَلْتَ نَفْسًا بِالْأَمْسِ ۖ إِن تُرِيدُ إِلَّا أَن تَكُونَ جَبَّارًا فِي الْأَرْضِ وَمَا تُرِيدُ أَن تَكُونَ مِنَ الْمُصْلِحِينَ

</p>

<p class="quran-translation">

"But when Musa intended to confront the one who was an enemy to them both, the man cried out, 'O Musa! Do you intend to kill me as you killed a man yesterday? You only wish to become a tyrant in the land and do not wish to be among those who make peace.'"

</p>

<p class="quran-reference">

Surah Al-Qasas (28:19)

</p>

</div>

<p>

With those words, the incident that Musa had hoped would remain hidden quickly became known. News spread through the city, and before long, the authorities learned what had happened.

Musa's life was now in danger, and the next stage of Allah's plan was about to unfold.

</p>

<h3>🌿 Leaving Egypt</h3>

<p>

As news of the incident spread throughout the city, the leaders of Fir'awn's kingdom began plotting against Musa عليه السلام. The accidental killing of the Egyptian had become known, and those in authority decided that Musa should be put to death.

Before they could carry out their plan, Allah sent help through a courageous believer. A man came rushing from the far side of the city, sincerely concerned for Musa's safety. He warned him that the chiefs were already gathering and consulting one another about his execution.

</p>

<div class="verse-box">

<p class="quran-arabic">

وَجَاءَ رَجُلٌ مِّنْ أَقْصَى الْمَدِينَةِ يَسْعَىٰ قَالَ يَا مُوسَىٰ إِنَّ الْمَلَأَ يَأْتَمِرُونَ بِكَ لِيَقْتُلُوكَ فَاخْرُجْ إِنِّي لَكَ مِنَ النَّاصِحِينَ

</p>

<p class="quran-translation">

"And a man came running from the farthest part of the city. He said, 'O Musa! The chiefs are plotting against you in order to kill you, so leave at once. Indeed, I am giving you sincere advice.'"

</p>

<p class="quran-reference">

Surah Al-Qasas (28:20)

</p>

</div>

<p>

Without delay, Musa left Egypt. He had no army to protect him, no wealth to sustain him, and no clear destination before him. The palace in which he had been raised was now behind him, and the only certainty ahead was that Allah would guide him.

The Qur'an beautifully captures the state of his heart as he departed.

</p>

<div class="verse-box">

<p class="quran-arabic">

فَخَرَجَ مِنْهَا خَائِفًا يَتَرَقَّبُ ۖ قَالَ رَبِّ نَجِّنِي مِنَ الْقَوْمِ الظَّالِمِينَ

</p>

<p class="quran-translation">

"So he left the city, fearful and looking around cautiously. He prayed, 'My Lord, save me from the wrongdoing people.'"

</p>

<p class="quran-reference">

Surah Al-Qasas (28:21)

</p>

</div>

<p>

Musa travelled alone through unfamiliar lands, placing his complete trust in Allah. He did not know where his journey would end, but he knew that the One who had protected him as an infant would never abandon him now.

As he turned his face towards the land of Madyan, he made another heartfelt supplication.

</p>

<div class="verse-box">

<p class="quran-arabic">

وَلَمَّا تَوَجَّهَ تِلْقَاءَ مَدْيَنَ قَالَ عَسَىٰ رَبِّي أَن يَهْدِيَنِي سَوَاءَ السَّبِيلِ

</p>

<p class="quran-translation">

"And when he set out toward Madyan, he said, 'Perhaps my Lord will guide me to the right way.'"

</p>

<p class="quran-reference">

Surah Al-Qasas (28:22)

</p>

</div>

<p>

With nothing but hope in Allah and the prayer upon his lips, Musa continued his journey through the desert until he finally arrived at Madyan.

He had escaped the oppression of Fir'awn, but he had no home, no family nearby, no wealth, and no knowledge of what awaited him next.

Yet Allah was leading him exactly where he needed to be.

</p>

<p>

When Musa arrived at the wells of Madyan, he found a large crowd of shepherds watering their flocks. Standing apart from them were two women holding back their sheep, waiting patiently.

Seeing them, Musa approached and asked them why they remained at a distance.

</p>

<div class="verse-box">

<p class="quran-arabic">

وَلَمَّا وَرَدَ مَاءَ مَدْيَنَ وَجَدَ عَلَيْهِ أُمَّةً مِّنَ النَّاسِ يَسْقُونَ وَوَجَدَ مِن دُونِهِمُ امْرَأَتَيْنِ تَذُودَانِ ۖ قَالَ مَا خَطْبُكُمَا ۖ قَالَتَا لَا نَسْقِي حَتَّىٰ يُصْدِرَ الرِّعَاءُ ۖ وَأَبُونَا شَيْخٌ كَبِيرٌ

</p>

<p class="quran-translation">

"And when he arrived at the water of Madyan, he found there a crowd of people watering their flocks, and besides them he found two women holding back their sheep. He said, 'What is your situation?' They replied, 'We cannot water our flock until the shepherds have finished, and our father is an elderly man.'"

</p>

<p class="quran-reference">

Surah Al-Qasas (28:23)

</p>

</div>

<p>

Although Musa himself was exhausted from his long journey, hungry, and alone in a strange land, he did not turn away. Without asking for anything in return, he stepped forward and watered their flock for them.

After helping them, Musa withdrew from the crowd and sat beneath the shade of a tree. He had no home, no wealth, and no certainty about what would come next. In that quiet moment, he turned to Allah with complete humility.

</p>

<div class="verse-box">

<p class="quran-arabic">

فَسَقَىٰ لَهُمَا ثُمَّ تَوَلَّىٰ إِلَى الظِّلِّ فَقَالَ رَبِّ إِنِّي لِمَا أَنزَلْتَ إِلَيَّ مِنْ خَيْرٍ فَقِيرٌ

</p>

<p class="quran-translation">

"So he watered their flock for them, then withdrew into the shade and said, 'My Lord, indeed I am in need of whatever good You send down to me.'"

</p>

<p class="quran-reference">

Surah Al-Qasas (28:24)

</p>

</div>

<p>

This beautiful supplication came from a heart that had placed its complete trust in Allah. Musa did not specify what he wanted. He simply admitted his need before his Lord, knowing that Allah understood his circumstances better than he did himself.

Allah's response came sooner than Musa could have imagined.

Not long afterward, one of the two women returned, walking modestly towards him with a message from her father.

</p>

<div class="verse-box">

<p class="quran-arabic">

فَجَاءَتْهُ إِحْدَاهُمَا تَمْشِي عَلَى اسْتِحْيَاءٍ قَالَتْ إِنَّ أَبِي يَدْعُوكَ لِيَجْزِيَكَ أَجْرَ مَا سَقَيْتَ لَنَا

</p>

<p class="quran-translation">

"Then one of the two women came to him, walking with modesty. She said, 'Indeed, my father invites you so that he may reward you for watering our flock for us.'"

</p>

<p class="quran-reference">

Surah Al-Qasas (28:25)

</p>

</div>

<p>

Musa accepted the invitation and met their elderly father. He told him the story of everything that had happened in Egypt: the accidental killing, the plot against him, and his escape from Fir'awn.

After listening to Musa's account, the old man comforted him with reassuring words.

</p>

<div class="verse-box">

<p class="quran-arabic">

فَلَمَّا جَاءَهُ وَقَصَّ عَلَيْهِ الْقَصَصَ قَالَ لَا تَخَفْ ۖ نَجَوْتَ مِنَ الْقَوْمِ الظَّالِمِينَ

</p>

<p class="quran-translation">

"So when Musa came to him and related his story, he said, 'Do not be afraid. You have escaped from the wrongdoing people.'"

</p>

<p class="quran-reference">

Surah Al-Qasas (28:25)

</p>

</div>

<p>

As the conversation continued, one of the daughters spoke to her father with wisdom and insight. Having observed Musa's character and strength, she suggested that he would be an excellent person to employ.

</p>

<div class="verse-box">

<p class="quran-arabic">

قَالَتْ إِحْدَاهُمَا يَا أَبَتِ اسْتَأْجِرْهُ ۖ إِنَّ خَيْرَ مَنِ اسْتَأْجَرْتَ الْقَوِيُّ الْأَمِينُ

</p>

<p class="quran-translation">

"One of the women said, 'O my father, hire him. Indeed, the best person you can hire is the one who is strong and trustworthy.'"

</p>

<p class="quran-reference">

Surah Al-Qasas (28:26)

</p>

</div>

<p>

The elderly man then offered Musa an honorable proposal. He would marry one of his daughters on the condition that Musa work for him for eight years, and if he completed ten, it would be by his own choice.

Musa gladly accepted the agreement, grateful for the security and kindness that Allah had provided after a period of fear and uncertainty.

What had begun as a lonely journey through the desert had, by Allah's mercy, become the beginning of a new chapter in his life. The refugee who had left Egypt with nothing now had a home, a family, and years ahead in which Allah would prepare him for the mission that was yet to come.

</p>

<h3>🌿 The Sacred Valley of Ṭuwa</h3>

<p>

After completing the agreed years in Madyan, Musa عليه السلام set out with his family to return towards Egypt. The years of fear and uncertainty had passed, and a new chapter of his life was about to begin. Unknown to Musa, Allah had chosen this very journey as the moment in which he would receive prophethood.

As they travelled through the wilderness, darkness fell upon them. In the distance, Musa noticed a fire burning on the side of a mountain.

Hoping to find warmth or someone who could direct them along the road, he turned to his family and asked them to remain where they were while he went towards the fire.

</p>

<div class="verse-box">

<p class="quran-arabic">

إِذْ رَأَىٰ نَارًا فَقَالَ لِأَهْلِهِ امْكُثُوا إِنِّي آنَسْتُ نَارًا لَّعَلِّي آتِيكُم مِّنْهَا بِخَبَرٍ أَوْ جَذْوَةٍ مِّنَ النَّارِ لَعَلَّكُمْ تَصْطَلُونَ

</p>

<p class="quran-translation">

"When he saw a fire, he said to his family, 'Stay here. Indeed, I have seen a fire. Perhaps I can bring you some news from it, or a burning branch so that you may warm yourselves.'"

</p>

<p class="quran-reference">

Surah Al-Qasas (28:29)

</p>

</div>

<p>

As Musa approached, he expected to find an ordinary fire. Instead, he reached one of the most sacred moments in human history.

From the blessed side of the valley, near a tree, Allah called to him.

</p>

<div class="verse-box">

<p class="quran-arabic">

فَلَمَّا أَتَاهَا نُودِيَ مِن شَاطِئِ الْوَادِ الْأَيْمَنِ فِي الْبُقْعَةِ الْمُبَارَكَةِ مِنَ الشَّجَرَةِ أَن يَا مُوسَىٰ إِنِّي أَنَا اللَّهُ رَبُّ الْعَالَمِينَ

</p>

<p class="quran-translation">

"But when he came to it, he was called from the right side of the valley, in the blessed place, from the tree, 'O Musa! Indeed, I am Allah, the Lord of all the worlds.'"

</p>

<p class="quran-reference">

Surah Al-Qasas (28:30)

</p>

</div>

<p>

This was the moment that changed Musa's life forever. The shepherd from Madyan was now being chosen as a messenger of Allah.

Allah then commanded Musa to remove his sandals, for he had entered the sacred valley of Ṭuwa.

</p>

<div class="verse-box">

<p class="quran-arabic">

إِنِّي أَنَا رَبُّكَ فَاخْلَعْ نَعْلَيْكَ ۖ إِنَّكَ بِالْوَادِ الْمُقَدَّسِ طُوًى ۝ وَأَنَا اخْتَرْتُكَ فَاسْتَمِعْ لِمَا يُوحَىٰ

</p>

<p class="quran-translation">

"Indeed, I am your Lord, so remove your sandals. You are in the sacred valley of Ṭuwa. And I have chosen you, so listen to what is revealed."

</p>

<p class="quran-reference">

Surah Ta-Ha (20:12–13)

</p>

</div>

<p>

In that sacred valley, Allah reminded Musa of the greatest reality: that He alone deserves to be worshipped.

Before commanding him to confront Fir'awn, Allah first established the foundation of every prophet's message, the worship of Allah alone.

</p>

<div class="verse-box">

<p class="quran-arabic">

إِنَّنِي أَنَا اللَّهُ لَا إِلَٰهَ إِلَّا أَنَا فَاعْبُدْنِي وَأَقِمِ الصَّلَاةَ لِذِكْرِي

</p>

<p class="quran-translation">

"Indeed, I am Allah. There is no deity except Me, so worship Me and establish prayer for My remembrance."

</p>

<p class="quran-reference">

Surah Ta-Ha (20:14)

</p>

</div>

<p>

The One who had protected Musa as an infant, guided him through exile, provided him with a home in Madyan, and answered his supplications was now speaking to him directly. Every stage of his life had been preparing him for this very moment.

</p>

<h3>🌿 Signs of Prophethood</h3>

<p>

After choosing Musa عليه السلام as His messenger and reminding him that He alone deserves worship, Allah began preparing him for the mission that lay ahead. Before standing before Fir'awn, Musa would witness clear signs that would strengthen his own heart and serve as undeniable proofs of Allah's power.

Allah first drew Musa's attention to something familiar: the staff he had carried for years as a shepherd.

</p>

<div class="verse-box">

<p class="quran-arabic">

وَمَا تِلْكَ بِيَمِينِكَ يَا مُوسَىٰ

</p>

<p class="quran-translation">

"And what is that in your right hand, O Musa?"

</p>

<p class="quran-reference">

Surah Ta-Ha (20:17)

</p>

</div>

<p>

Musa replied by describing the ordinary uses of his staff. He leaned upon it during his travels, used it to shake leaves from trees for his flock, and relied upon it in many other daily tasks. To Musa, it was simply a walking stick.

</p>

<div class="verse-box">

<p class="quran-arabic">

قَالَ هِيَ عَصَايَ أَتَوَكَّأُ عَلَيْهَا وَأَهُشُّ بِهَا عَلَىٰ غَنَمِي وَلِيَ فِيهَا مَآرِبُ أُخْرَىٰ

</p>

<p class="quran-translation">

"He said, 'It is my staff. I lean upon it, bring down leaves for my sheep with it, and I have other uses for it as well.'"

</p>

<p class="quran-reference">

Surah Ta-Ha (20:18)

</p>

</div>

<p>

Then Allah commanded Musa to cast it to the ground.

</p>

<div class="verse-box">

<p class="quran-arabic">

قَالَ أَلْقِهَا يَا مُوسَىٰ ۝ فَأَلْقَاهَا فَإِذَا هِيَ حَيَّةٌ تَسْعَىٰ

</p>

<p class="quran-translation">

"Allah said, 'Throw it down, O Musa.' So he threw it down, and suddenly it became a serpent moving swiftly."

</p>

<p class="quran-reference">

Surah Ta-Ha (20:19–20)

</p>

</div>

<p>

The staff that had accompanied Musa throughout his years as a shepherd was transformed before his very eyes into a living serpent. Witnessing such an extraordinary miracle, Musa instinctively stepped back in fear.

But Allah immediately reassured him, reminding him that there was nothing to fear when Allah Himself was protecting him.

</p>

<div class="verse-box">

<p class="quran-arabic">

قَالَ خُذْهَا وَلَا تَخَفْ ۖ سَنُعِيدُهَا سِيرَتَهَا الْأُولَىٰ

</p>

<p class="quran-translation">

"Allah said, 'Take hold of it and do not be afraid. We shall return it to its former state.'"

</p>

<p class="quran-reference">

Surah Ta-Ha (20:21)

</p>

</div>

<p>

Musa obeyed without hesitation. The serpent returned to being the same staff he had always known. Through this sign, Allah strengthened His prophet's heart before sending him to face one of the mightiest rulers on earth.

Then Allah granted Musa another miracle.

</p>

<div class="verse-box">

<p class="quran-arabic">

وَاضْمُمْ يَدَكَ إِلَىٰ جَنَاحِكَ تَخْرُجْ بَيْضَاءَ مِنْ غَيْرِ سُوءٍ آيَةً أُخْرَىٰ

</p>

<p class="quran-translation">

"And place your hand under your arm; it will come out shining white without any illness, as another sign."

</p>

<p class="quran-reference">

Surah Ta-Ha (20:22)

</p>

</div>

<p>

When Musa placed his hand beneath his arm and brought it out again, it shone with a brilliant light, yet it was free from any harm or disease. This was another miracle granted by Allah, demonstrating His absolute power over His creation.

These signs were not merely miracles to amaze people. They were clear proofs that Allah would place in the hands of His messenger, preparing him for the immense responsibility that was about to begin.

</p>

<p>

Then Allah revealed Musa's mission.

He was to return to Egypt and stand before the very man from whom he had once fled. Fir'awn had become even more arrogant, claiming lordship over his people and leading them further into disbelief.

Allah commanded Musa with words that would change the course of history.

</p>

<div class="verse-box">

<p class="quran-arabic">

اذْهَبْ إِلَىٰ فِرْعَوْنَ إِنَّهُ طَغَىٰ

</p>

<p class="quran-translation">

"Go to Fir'awn. Indeed, he has transgressed all bounds."

</p>

<p class="quran-reference">

Surah Ta-Ha (20:24)

</p>

</div>

<p>

The mission before Musa was unlike anything he had ever faced. He was being commanded to confront the most powerful ruler of his time, armed not with an army or worldly strength, but with revelation, faith, and the signs Allah had entrusted to him.

Realizing the enormity of this responsibility, Musa turned immediately to Allah in one of the most beautiful supplications recorded in the Qur'an.

</p>

<h3>🌿 Before Fir'awn</h3>

<p>

The command to confront Fir'awn weighed heavily upon Musa عليه السلام. He was being sent back to the very ruler from whom he had fled years earlier. He knew Fir'awn's arrogance, his cruelty, and the danger that awaited him.

Rather than relying upon his own strength, Musa immediately turned to Allah in one of the most beloved supplications found in the Qur'an.

</p>

<div class="verse-box">

<p class="quran-arabic">

قَالَ رَبِّ اشْرَحْ لِي صَدْرِي ۝ وَيَسِّرْ لِي أَمْرِي ۝ وَاحْلُلْ عُقْدَةً مِّن لِّسَانِي ۝ يَفْقَهُوا قَوْلِي ۝ وَاجْعَل لِّي وَزِيرًا مِّنْ أَهْلِي ۝ هَارُونَ أَخِي ۝ اشْدُدْ بِهِ أَزْرِي ۝ وَأَشْرِكْهُ فِي أَمْرِي

</p>

<p class="quran-translation">

"He said, 'My Lord, expand my chest, ease my task for me, untie the knot from my tongue so that they may understand my speech, and appoint for me a helper from my family, Harun my brother. Strengthen me through him and let him share in my mission.'"

</p>

<p class="quran-reference">

Surah Ta-Ha (20:25–32)

</p>

</div>

<p>

Allah accepted Musa's supplication and granted him everything he had asked for. Harun عليه السلام was appointed as a prophet alongside his brother, and together they were commanded to go to Fir'awn.

Although Fir'awn had claimed lordship over his people, Allah instructed His messengers to begin with wisdom and gentleness.

</p>

<div class="verse-box">

<p class="quran-arabic">

فَقُولَا لَهُ قَوْلًا لَّيِّنًا لَّعَلَّهُ يَتَذَكَّرُ أَوْ يَخْشَىٰ

</p>

<p class="quran-translation">

"Speak to him gently. Perhaps he may take heed or fear Allah."

</p>

<p class="quran-reference">

Surah Ta-Ha (20:44)

</p>

</div>

<p>

Musa and Harun entered the court of Fir'awn and called him to worship Allah alone. They reminded him that true honor belongs to Allah, not to worldly power, and they warned him of the punishment awaiting those who reject the truth.

Fir'awn, however, refused to believe. Arrogance had blinded his heart. Instead of reflecting upon their message, he demanded proof that Musa had truly been sent by the Lord of the worlds.

In response, Musa cast down his staff before the court.

By Allah's permission, it became a mighty serpent, and when Musa drew out his hand, it shone brilliantly without any trace of illness.

Though the signs were clear, Fir'awn dismissed them as magic and gathered the finest magicians in Egypt, hoping to defeat Musa before the people.

The greatest public confrontation between truth and falsehood was about to begin.

</p>

<h3>🌿 The Day of the Magicians</h3>

<p>

Fir'awn was determined to preserve his authority. Rather than accepting the clear signs that Allah had sent through Musa عليه السلام, he accused him of being nothing more than a skilled magician seeking to drive the people from their land.

To challenge Musa publicly, Fir'awn gathered the most skilled magicians from across Egypt. A great festival was chosen so that the largest possible crowd could witness the contest. Fir'awn hoped that if his magicians defeated Musa before the people, his claim to power would remain unshaken.

Before the contest began, Musa addressed the magicians with sincere advice. He warned them not to fabricate lies against Allah, reminding them that success built upon falsehood can never last.

</p>

<div class="verse-box">

<p class="quran-arabic">

قَالَ لَهُم مُّوسَىٰ وَيْلَكُمْ لَا تَفْتَرُوا عَلَى اللَّهِ كَذِبًا فَيُسْحِتَكُم بِعَذَابٍ ۖ وَقَدْ خَابَ مَنِ افْتَرَىٰ

</p>

<p class="quran-translation">

"Musa said to them, 'Woe to you! Do not invent lies against Allah, lest He destroy you with a punishment. Whoever fabricates lies has certainly failed.'"

</p>

<p class="quran-reference">

Surah Ta-Ha (20:61)

</p>

</div>

<p>

The magicians paid little attention to Musa's warning. Confident in their abilities, they prepared their ropes and staffs before the gathered crowd.

Musa gave them the honor of making the first move.

</p>

<div class="verse-box">

<p class="quran-arabic">

قَالُوا يَا مُوسَىٰ إِمَّا أَن تُلْقِيَ وَإِمَّا أَن نَّكُونَ أَوَّلَ مَنْ أَلْقَىٰ ۝ قَالَ بَلْ أَلْقُوا

</p>

<p class="quran-translation">

"They said, 'O Musa, either you throw first or let us be the first to throw.' He replied, 'Rather, you throw first.'"

</p>

<p class="quran-reference">

Surah Ta-Ha (20:65–66)

</p>

</div>

<p>

When they cast their ropes and staffs, the people watching were amazed. Through their magic, they made them appear as though they were slithering across the ground like living snakes. The sight was so convincing that even Musa felt a natural fear within himself.

But Allah immediately reassured His prophet.

</p>

<div class="verse-box">

<p class="quran-arabic">

قُلْنَا لَا تَخَفْ إِنَّكَ أَنتَ الْأَعْلَىٰ

</p>

<p class="quran-translation">

"We said, 'Do not fear. Surely, you will have the upper hand.'"

</p>

<p class="quran-reference">

Surah Ta-Ha (20:68)

</p>

</div>

<p>

Allah then commanded Musa to throw down his staff.

The moment it struck the ground, it became a mighty serpent that swallowed everything the magicians had produced. What they had created through illusion disappeared completely before the miracle granted by Allah.

The magicians immediately understood what had happened.

They were experts in magic. They knew every trick, every deception, and every illusion. What they had just witnessed was not magic. It was a miracle from the Lord of the worlds.

Without hesitation, they fell into prostration before Allah.

</p>

<div class="verse-box">

<p class="quran-arabic">

فَأُلْقِيَ السَّحَرَةُ سُجَّدًا قَالُوا آمَنَّا بِرَبِّ هَارُونَ وَمُوسَىٰ

</p>

<p class="quran-translation">

"So the magicians fell down in prostration. They said, 'We believe in the Lord of Harun and Musa.'"

</p>

<p class="quran-reference">

Surah Ta-Ha (20:70)

</p>

</div>

<p>

Fir'awn was furious. Before the eyes of the entire nation, the very people he had trusted to defend his claim had instead become believers.

He threatened them with the most severe punishment, warning that he would cut off their hands and feet on opposite sides and crucify them upon the trunks of palm trees.

Yet their faith had already taken root in their hearts.

</p>

<div class="verse-box">

<p class="quran-arabic">

قَالُوا لَن نُّؤْثِرَكَ عَلَىٰ مَا جَاءَنَا مِنَ الْبَيِّنَاتِ وَالَّذِي فَطَرَنَا ۖ فَاقْضِ مَا أَنتَ قَاضٍ ۖ إِنَّمَا تَقْضِي هَٰذِهِ الْحَيَاةَ الدُّنْيَا

</p>

<p class="quran-translation">

"They said, 'We will never prefer you over the clear signs that have come to us, nor over the One who created us. So decide whatever you wish. You can only judge concerning this worldly life.'"

</p>

<p class="quran-reference">

Surah Ta-Ha (20:72)

</p>

</div>

<p>

Only moments earlier, these men had stood beside Fir'awn seeking worldly reward. Now they stood firm upon faith, willing to sacrifice everything for the sake of Allah.

Their transformation remains one of the greatest examples in the Qur'an of how guidance can change a heart in an instant. The contest that Fir'awn hoped would strengthen his rule instead became a public victory for the truth.

Yet despite witnessing undeniable signs, Fir'awn only grew more arrogant. His oppression intensified, and Allah revealed to Musa that the time had come to lead the Children of Israel out of Egypt.

</p>
<h3>🌿 The Sea Was Parted</h3>

<p>

Despite witnessing miracle after miracle, Fir'awn refused to humble himself before Allah. Instead, his arrogance only increased, and he continued to oppress the Children of Israel.

At last, Allah commanded Musa عليه السلام to lead the believers out of Egypt under the cover of night. Quietly, they left their homes and began their journey, hoping to escape the tyranny that had ruled over them for so many years.

When morning came, Fir'awn discovered that they had fled. Enraged, he gathered his armies and set out in pursuit, determined to bring them back by force.

Eventually, the Children of Israel reached the shore of the sea. Before them stretched the water, and behind them the army of Fir'awn drew nearer with every passing moment.

Fear spread among the people. They believed there was no escape.

</p>

<div class="verse-box">

<p class="quran-arabic">

فَلَمَّا تَرَاءَى الْجَمْعَانِ قَالَ أَصْحَابُ مُوسَىٰ إِنَّا لَمُدْرَكُونَ

</p>

<p class="quran-translation">

"When the two groups came within sight of one another, the companions of Musa cried out, 'Indeed, we are sure to be overtaken!'"

</p>

<p class="quran-reference">

Surah Ash-Shu'ara (26:61)

</p>

</div>

<p>

To everyone else, the situation seemed impossible. The sea blocked their path, while Fir'awn's army approached from behind.

But Musa's certainty in Allah never wavered. He answered his people with words that have comforted believers for generations.

</p>

<div class="verse-box">

<p class="quran-arabic">

قَالَ كَلَّا ۖ إِنَّ مَعِيَ رَبِّي سَيَهْدِينِ

</p>

<p class="quran-translation">

"He said, 'No! Indeed, my Lord is with me. He will guide me.'"

</p>

<p class="quran-reference">

Surah Ash-Shu'ara (26:62)

</p>

</div>

<p>

Allah then revealed His command to Musa.

</p>

<div class="verse-box">

<p class="quran-arabic">

فَأَوْحَيْنَا إِلَىٰ مُوسَىٰ أَنِ اضْرِب بِّعَصَاكَ الْبَحْرَ ۖ فَانفَلَقَ فَكَانَ كُلُّ فِرْقٍ كَالطَّوْدِ الْعَظِيمِ

</p>

<p class="quran-translation">

"So We inspired Musa, 'Strike the sea with your staff.' Then it parted, and each part became like a great towering mountain."

</p>

<p class="quran-reference">

Surah Ash-Shu'ara (26:63)

</p>

</div>

<p>

By Allah's command, the sea split apart, forming dry pathways between towering walls of water. Musa led the Children of Israel safely across, while Fir'awn and his soldiers pursued them into the sea, blinded by arrogance and convinced that they would still prevail.

When the last of the believers had crossed safely, Allah caused the waters to return.

The sea closed over Fir'awn and his army, and the ruler who had claimed to be the highest lord found himself powerless before the command of the true Lord of the worlds.

As the waves overwhelmed him and death became certain, Fir'awn finally admitted the truth that he had denied for so many years.

</p>

<div class="verse-box">

<p class="quran-arabic">

حَتَّىٰ إِذَا أَدْرَكَهُ الْغَرَقُ قَالَ آمَنتُ أَنَّهُ لَا إِلَٰهَ إِلَّا الَّذِي آمَنَتْ بِهِ بَنُو إِسْرَائِيلَ وَأَنَا مِنَ الْمُسْلِمِينَ

</p>

<p class="quran-translation">

"Until, when drowning overtook him, he said, 'I believe that there is no deity except the One in whom the Children of Israel believe, and I am among those who submit.'"

</p>

<p class="quran-reference">

Surah Yunus (10:90)

</p>

</div>

<p>

But faith that comes only after seeing the punishment is of no benefit.

Allah replied that Fir'awn's declaration had come too late, after a lifetime of arrogance, oppression, and corruption.

Yet Allah decreed that Fir'awn's body would be preserved as a sign for future generations.

</p>

<div class="verse-box">

<p class="quran-arabic">

فَالْيَوْمَ نُنَجِّيكَ بِبَدَنِكَ لِتَكُونَ لِمَنْ خَلْفَكَ آيَةً ۚ وَإِنَّ كَثِيرًا مِّنَ النَّاسِ عَنْ آيَاتِنَا لَغَافِلُونَ

</p>

<p class="quran-translation">

"So today We will preserve your body so that you may become a sign for those who come after you. Yet many people are heedless of Our signs."

</p>

<p class="quran-reference">

Surah Yunus (10:92)

</p>

</div>

<p>

The believers crossed the sea safely, witnessing one of the greatest miracles ever granted to a prophet. The tyranny of Fir'awn had come to an end, and Allah had fulfilled His promise to rescue His servants.

Yet their greatest tests were not behind them.

The journey through the desert would reveal that escaping oppression is easier than removing its traces from the heart. Ahead lay new trials, the revelation of the Tawrah, and lessons that would shape the Children of Israel for generations to come.

</p>

<h3>🌿 The Mountain and the Calf</h3>

<p>

After Allah rescued the Children of Israel from Fir'awn and brought them safely across the sea, He honored Musa عليه السلام with a special appointment. Musa was summoned to Mount Sinai to receive the Tawrah, a revelation that would guide his people.

Before leaving, Musa entrusted the leadership of the Children of Israel to his brother, Harun عليه السلام, asking him to guide them with wisdom until he returned.

Allah called Musa to the mountain, where He spoke to him directly, an honor granted to no other prophet in the same manner. Filled with love for his Lord after hearing His speech, Musa longed for something even greater.

He asked Allah for the greatest blessing imaginable.

</p>

<div class="verse-box">

<p class="quran-arabic">

وَلَمَّا جَاءَ مُوسَىٰ لِمِيقَاتِنَا وَكَلَّمَهُ رَبُّهُ قَالَ رَبِّ أَرِنِي أَنظُرْ إِلَيْكَ

</p>

<p class="quran-translation">

"And when Musa came at the appointed time and his Lord spoke to him, he said, 'My Lord, let me look upon You.'"

</p>

<p class="quran-reference">

Surah Al-A'raf (7:143)

</p>

</div>

<p>

Allah informed Musa that no human being could bear to see Him in this worldly life. Instead, Allah directed Musa's attention to a nearby mountain.

</p>

<div class="verse-box">

<p class="quran-arabic">

قَالَ لَن تَرَانِي وَلَٰكِنِ انظُرْ إِلَى الْجَبَلِ فَإِنِ اسْتَقَرَّ مَكَانَهُ فَسَوْفَ تَرَانِي

</p>

<p class="quran-translation">

"Allah said, 'You cannot see Me. But look at the mountain. If it remains in its place, then you will see Me.'"

</p>

<p class="quran-reference">

Surah Al-A'raf (7:143)

</p>

</div>

<p>

When Allah manifested a glimpse of His majesty to the mountain, it crumbled into dust, and Musa fell unconscious in awe.

When he regained consciousness, he immediately glorified Allah and repented for asking what was beyond human ability.

</p>

<div class="verse-box">

<p class="quran-arabic">

فَلَمَّا أَفَاقَ قَالَ سُبْحَانَكَ تُبْتُ إِلَيْكَ وَأَنَا أَوَّلُ الْمُؤْمِنِينَ

</p>

<p class="quran-translation">

"When he recovered, he said, 'Glory be to You! I turn to You in repentance, and I am the first of the believers.'"

</p>

<p class="quran-reference">

Surah Al-A'raf (7:143)

</p>

</div>

<p>

While Musa remained on the mountain, another trial unfolded among the Children of Israel.

A man known as As-Samiri gathered the people's jewelry and fashioned a calf from it. Through Allah's test, it produced a sound, and many among the Children of Israel were deceived into worshipping it.

Harun tried his best to stop them and reminded them that their Lord was Allah alone, but many refused to listen.

</p>

<div class="verse-box">

<p class="quran-arabic">

وَقَالَ هَارُونُ يَا قَوْمِ إِنَّمَا فُتِنتُم بِهِ ۖ وَإِنَّ رَبَّكُمُ الرَّحْمَٰنُ فَاتَّبِعُونِي وَأَطِيعُوا أَمْرِي

</p>

<p class="quran-translation">

"Harun said, 'O my people! You are only being tested by this calf. Indeed, your Lord is the Most Merciful, so follow me and obey my command.'"

</p>

<p class="quran-reference">

Surah Ta-Ha (20:90)

</p>

</div>

<p>

When Musa returned carrying the tablets, he was deeply saddened by what he saw. The very people whom Allah had rescued from Fir'awn had fallen into idol worship within a short time.

Overcome with grief for his people, Musa questioned Harun. Harun explained that he had done everything within his ability but feared that forcing the people would divide them further.

Realizing his brother's sincerity, Musa turned to Allah and prayed for mercy.

</p>

<div class="verse-box">

<p class="quran-arabic">

قَالَ رَبِّ اغْفِرْ لِي وَلِأَخِي وَأَدْخِلْنَا فِي رَحْمَتِكَ ۖ وَأَنتَ أَرْحَمُ الرَّاحِمِينَ

</p>

<p class="quran-translation">

"He said, 'My Lord, forgive me and my brother, and admit us into Your mercy. You are the Most Merciful of those who show mercy.'"

</p>

<p class="quran-reference">

Surah Al-A'raf (7:151)

</p>

</div>

<p>

Musa then confronted As-Samiri for leading the people astray and destroyed the calf that had become the object of their worship. Once again, he reminded the Children of Israel that true guidance lies only in worshipping Allah alone.

These events taught the believers that miracles alone are not enough to keep a heart firm. A person must constantly renew their faith, obey Allah sincerely, and guard themselves against temptation.

Yet even after receiving revelation, speaking directly with Allah, and leading his people through countless miracles, Musa would soon learn one final lesson: that Allah's knowledge encompasses what human beings cannot always understand.

</p>

<h3>🌿 Musa and Al-Khidr</h3>

<p>

One day, after delivering a sermon to the Children of Israel, Musa عليه السلام was asked whether anyone on earth possessed greater knowledge than him.

Believing that Allah had honored him with revelation and direct speech, Musa replied that he did not know of anyone more knowledgeable.

Allah then revealed to Musa that there was one of His righteous servants who had been granted knowledge that Musa himself had not been given.

Wanting to learn from him, Musa humbly asked Allah to guide him to this servant.

Allah informed Musa that he would find him at the place where the two seas met and instructed him to carry a fish as a sign. Wherever the fish disappeared, that would be the place of their meeting.

After a long journey, Musa finally met the servant of Allah, whom the Prophet ﷺ later identified as Al-Khidr.

Musa approached him with humility and asked permission to accompany him.

</p>

<div class="verse-box">

<p class="quran-arabic">

قَالَ لَهُ مُوسَىٰ هَلْ أَتَّبِعُكَ عَلَىٰ أَن تُعَلِّمَنِ مِمَّا عُلِّمْتَ رُشْدًا

</p>

<p class="quran-translation">

"Musa said to him, 'May I follow you so that you may teach me some of the guidance you have been taught?'"

</p>

<p class="quran-reference">

Surah Al-Kahf (18:66)

</p>

</div>

<p>

Al-Khidr agreed, but with one condition.

He warned Musa that he would witness things he would not understand, and he instructed him not to question anything until the proper time.

Musa promised that he would remain patient.

Their journey soon began.

</p>

<p>

The first event took place when they boarded a small boat belonging to poor fishermen who had generously carried them across the water.

To Musa's surprise, Al-Khidr damaged the boat by making a hole in it.

Unable to understand such an action, Musa immediately objected.

</p>

<div class="verse-box">

<p class="quran-arabic">

قَالَ أَخَرَقْتَهَا لِتُغْرِقَ أَهْلَهَا ۖ لَقَدْ جِئْتَ شَيْئًا إِمْرًا

</p>

<p class="quran-translation">

"Musa said, 'Have you damaged it to drown its people? You have certainly done a terrible thing.'"

</p>

<p class="quran-reference">

Surah Al-Kahf (18:71)

</p>

</div>

<p>

Al-Khidr gently reminded Musa of their agreement, and Musa apologized, asking not to be blamed for forgetting.

They continued on their journey.

Soon afterward, they encountered a young boy.

To Musa's astonishment, Al-Khidr took the boy's life.

Once again, Musa could not remain silent.

</p>

<div class="verse-box">

<p class="quran-arabic">

قَالَ أَقَتَلْتَ نَفْسًا زَكِيَّةً بِغَيْرِ نَفْسٍ ۖ لَّقَدْ جِئْتَ شَيْئًا نُّكْرًا

</p>

<p class="quran-translation">

"Musa said, 'Have you killed a pure soul who had killed no one? You have certainly done a dreadful thing.'"

</p>

<p class="quran-reference">

Surah Al-Kahf (18:74)

</p>

</div>

<p>

Al-Khidr reminded him once more of the agreement.

Musa promised that if he questioned him again, they would part company.

Their journey continued until they reached a town whose people refused to offer them any hospitality.

Despite this unkindness, Al-Khidr noticed a wall that was about to collapse and repaired it without asking for any payment.

Musa, unable to understand why someone would help people who had treated them so poorly, suggested that at least they could have accepted some compensation.

This was the third question.

Al-Khidr then informed Musa that the time had come for them to separate.

Before leaving, he explained the wisdom behind each event.

The damaged boat belonged to poor fishermen. A tyrant king ahead was seizing every sound vessel by force, so the slight damage saved it from being taken.

The young boy would have grown to become a source of immense hardship and disbelief for his believing parents. Allah intended to replace him with a child who would be purer and more righteous.

As for the wall, beneath it was a treasure belonging to two orphan boys. Their father had been a righteous man, and Allah wished for the treasure to remain hidden until the boys reached maturity.

Everything Al-Khidr had done was by Allah's command, not his own choice.

</p>

<div class="verse-box">

<p class="quran-arabic">

ذَٰلِكَ تَأْوِيلُ مَا لَمْ تَسْطِعْ عَلَيْهِ صَبْرًا

</p>

<p class="quran-translation">

"That is the explanation of what you could not bear patiently."

</p>

<p class="quran-reference">

Surah Al-Kahf (18:82)

</p>

</div>

<p>

Through this remarkable journey, Allah taught Musa that even the greatest of prophets do not possess all knowledge. Human beings see only a small part of Allah's wisdom, while Allah knows the unseen, the future, and the outcome of every matter.

The story of Musa عليه السلام closes with a profound lesson: when we cannot understand Allah's decree, we remember that His knowledge is perfect, His wisdom is complete, and His plan is always better than our own.

</p>

`,

    taddabur: `

<p>

The life of Musa عليه السلام reminds us that Allah's plan is always greater than our fears. From the day he was placed into the river as an infant until the day Allah parted the sea before him, every stage of his journey shows that when Allah promises something, nothing can prevent it from coming to pass.

</p>

<p>

Musa faced many trials throughout his life. He experienced fear, exile, rejection, and immense responsibility, yet he repeatedly turned back to Allah in du'a and sought His guidance. His story teaches us that true strength is not found in never struggling, but in relying upon Allah through every hardship and continuing to obey Him with sincerity.

</p>

<p>

When we reflect upon the story of Musa عليه السلام, we are reminded that Allah is always in control, even when we cannot see His wisdom. The believer places their trust in Allah, remains patient during trials, seeks His forgiveness after mistakes, and knows that His promise is always true.

</p>

`

},
isa: {

    name: "Prophet Isa عليه السلام",

    subtitle: "One of the Ulul 'Azm min ar-Rusul",

    about: `Prophet Isa عليه السلام was one of the greatest messengers of Allah and among the Ulul 'Azm min ar-Rusul. Born miraculously to Maryam عليها السلام without a father, his very birth was a sign of Allah's limitless power. Allah revealed to him the Injil and sent him to the Children of Israel, calling them back to the worship of Allah alone with wisdom, mercy, and compassion. Throughout his life, Allah supported him with extraordinary miracles performed only by His permission. Though many rejected his message and plotted against him, Allah protected him and raised him to Himself. His story reminds us that guidance comes from Allah alone, that truth remains firm despite opposition, and that Allah's promise always prevails.`,

    story: `
<h3>🌿 A Woman Chosen Above All Women</h3>

<p>

Long before the birth of Isa عليه السلام, Allah had already begun preparing the events that would lead to one of the greatest miracles in history.

In the family of 'Imran lived a righteous woman who sincerely devoted herself to Allah. While she was pregnant, she made a heartfelt vow that her child would be dedicated to the worship and service of Allah.

She prayed that Allah would accept this offering from her.

</p>

<div class="verse-box">

<p class="quran-arabic">

إِذْ قَالَتِ ٱمْرَأَتُ عِمْرَٰنَ رَبِّ إِنِّى نَذَرْتُ لَكَ مَا فِى بَطْنِى مُحَرَّرًۭا فَتَقَبَّلْ مِنِّى ۖ إِنَّكَ أَنتَ ٱلسَّمِيعُ ٱلْعَلِيمُ

</p>

<p class="quran-translation">

"When the wife of 'Imran said, 'My Lord, I have vowed to You what is in my womb, dedicated to Your service, so accept it from me. Indeed, You are the All-Hearing, the All-Knowing.'"

</p>

<p class="quran-reference">

Surah Aal 'Imran (3:35)

</p>

</div>

<p>

When the child was born, she found that Allah had blessed her with a daughter instead of the son she had expected. She named her Maryam and asked Allah to protect her and her descendants from Shaytan.

Allah accepted her prayer and caused Maryam to grow up under His special care. She was placed under the guardianship of the Prophet Zakariyya عليه السلام, who watched over her as she devoted herself to worship.

Whenever Zakariyya entered her place of worship, he found provisions that no one had brought to her.

Amazed, he asked where they had come from.

</p>

<div class="verse-box">

<p class="quran-arabic">

كُلَّمَا دَخَلَ عَلَيْهَا زَكَرِيَّا ٱلْمِحْرَابَ وَجَدَ عِندَهَا رِزْقًۭا ۖ قَالَ يَٰمَرْيَمُ أَنَّىٰ لَكِ هَٰذَا ۖ قَالَتْ هُوَ مِنْ عِندِ ٱللَّهِ ۖ إِنَّ ٱللَّهَ يَرْزُقُ مَن يَشَآءُ بِغَيْرِ حِسَابٍ

</p>

<p class="quran-translation">

"Whenever Zakariyya entered her sanctuary, he found provisions with her. He said, 'O Maryam, where has this come from?' She replied, 'It is from Allah. Indeed, Allah provides for whom He wills without measure.'"

</p>

<p class="quran-reference">

Surah Aal 'Imran (3:37)

</p>

</div>

<p>

Maryam became known for her purity, devotion, and constant worship. She spent her days remembering Allah, and He chose her for an honor that no other woman would receive.

Then came the moment that would change her life forever.

The angels brought Maryam astonishing news from her Lord.

</p>

<div class="verse-box">

<p class="quran-arabic">

وَإِذْ قَالَتِ ٱلْمَلَٰٓئِكَةُ يَٰمَرْيَمُ إِنَّ ٱللَّهَ ٱصْطَفَىٰكِ وَطَهَّرَكِ وَٱصْطَفَىٰكِ عَلَىٰ نِسَآءِ ٱلْعَٰلَمِينَ

</p>

<p class="quran-translation">

"And when the angels said, 'O Maryam, indeed Allah has chosen you, purified you, and chosen you above the women of the worlds.'"

</p>

<p class="quran-reference">

Surah Aal 'Imran (3:42)

</p>

</div>

<p>

Soon after, Jibril عليه السلام came to Maryam in the form of a man while she had withdrawn from her family for worship.

Frightened by his sudden appearance, she sought refuge with Allah, believing he was an ordinary stranger.

Jibril reassured her that he had not come to harm her.

Instead, he had come with a message from her Lord: she would be blessed with a pure son.

Maryam was astonished.

She had never been married, nor had she ever committed any wrongdoing.

How could she possibly have a child?

</p>

<div class="verse-box">

<p class="quran-arabic">

قَالَتْ أَنَّىٰ يَكُونُ لِى غُلَٰمٌۭ وَلَمْ يَمْسَسْنِى بَشَرٌۭ وَلَمْ أَكُ بَغِيًّۭا

</p>

<p class="quran-translation">

"She said, 'How can I have a son when no man has touched me, nor have I ever been unchaste?'"

</p>

<p class="quran-reference">

Surah Maryam (19:20)

</p>

</div>

<p>

Jibril replied that this was simply the decree of Allah.

The One who created Adam without a father or a mother was fully capable of creating Isa without a father.

This miraculous birth would become one of Allah's greatest signs for humanity and a mercy for the people.

</p>

<h3>🌿 A Miraculous Birth</h3>

<p>

After receiving the glad tidings from Jibril عليه السلام, Maryam withdrew from her family to a distant place as the time of childbirth drew near.

Alone, without family or companions to comfort her, she experienced the pains of labor beneath the trunk of a date palm.

The burden of the moment became so overwhelming that she wished she had died before facing the accusations she knew would come from her people.

</p>

<div class="verse-box">

<p class="quran-arabic">

فَأَجَاءَهَا الْمَخَاضُ إِلَىٰ جِذْعِ النَّخْلَةِ قَالَتْ يَا لَيْتَنِي مِتُّ قَبْلَ هَٰذَا وَكُنتُ نَسْيًا مَّنسِيًّا

</p>

<p class="quran-translation">

"Then the pains of childbirth drove her to the trunk of a palm tree. She said, 'Would that I had died before this and had become a thing forgotten entirely.'"

</p>

<p class="quran-reference">

Surah Maryam (19:23)

</p>

</div>

<p>

At that very moment, Allah comforted His devoted servant.

She was told not to despair. Allah had provided a stream beneath her, and although she had just given birth, she was instructed to gently shake the trunk of the palm tree. By Allah's command, fresh ripe dates fell for her to eat.

</p>

<div class="verse-box">

<p class="quran-arabic">

وَهُزِّي إِلَيْكِ بِجِذْعِ النَّخْلَةِ تُسَاقِطْ عَلَيْكِ رُطَبًا جَنِيًّا ۝ فَكُلِي وَاشْرَبِي وَقَرِّي عَيْنًا

</p>

<p class="quran-translation">

"And shake the trunk of the palm tree toward you; it will drop upon you fresh ripe dates. So eat, drink, and be comforted."

</p>

<p class="quran-reference">

Surah Maryam (19:25–26)

</p>

</div>

<p>

Allah also instructed Maryam that if anyone questioned her, she should not argue or try to defend herself. Instead, she was to remain silent, trusting that Allah Himself would make the truth known.

Holding her newborn son in her arms, Maryam returned to her people.

When they saw her carrying a baby, they were shocked. Knowing her purity and righteousness, they could hardly believe what they were seeing.

They accused her of bringing something unimaginable.

</p>

<div class="verse-box">

<p class="quran-arabic">

قَالُوا يَا مَرْيَمُ لَقَدْ جِئْتِ شَيْئًا فَرِيًّا

</p>

<p class="quran-translation">

"They said, 'O Maryam, you have certainly done an astonishing thing.'"

</p>

<p class="quran-reference">

Surah Maryam (19:27)

</p>

</div>

<p>

Remembering Allah's command, Maryam did not answer a single accusation.

Instead, she simply pointed toward the infant in her arms.

The people were confused.

How could they speak to a baby still lying in a cradle?

</p>

<div class="verse-box">

<p class="quran-arabic">

فَأَشَارَتْ إِلَيْهِ ۖ قَالُوا كَيْفَ نُكَلِّمُ مَن كَانَ فِي الْمَهْدِ صَبِيًّا

</p>

<p class="quran-translation">

"So she pointed toward him. They said, 'How can we speak to one who is still an infant in the cradle?'"

</p>

<p class="quran-reference">

Surah Maryam (19:29)

</p>

</div>

<p>

Then, by Allah's permission, the newborn Isa عليه السلام spoke.

His very first words were not about himself or his mother. They were a declaration of complete servitude to Allah, clearing his mother's name and announcing the mission for which he had been sent.

</p>

<div class="verse-box">

<p class="quran-arabic">

قَالَ إِنِّي عَبْدُ اللَّهِ آتَانِيَ الْكِتَابَ وَجَعَلَنِي نَبِيًّا ۝ وَجَعَلَنِي مُبَارَكًا أَيْنَ مَا كُنتُ وَأَوْصَانِي بِالصَّلَاةِ وَالزَّكَاةِ مَا دُمْتُ حَيًّا ۝ وَبَرًّا بِوَالِدَتِي وَلَمْ يَجْعَلْنِي جَبَّارًا شَقِيًّا ۝ وَالسَّلَامُ عَلَيَّ يَوْمَ وُلِدتُّ وَيَوْمَ أَمُوتُ وَيَوْمَ أُبْعَثُ حَيًّا

</p>

<p class="quran-translation">

"He said, 'Indeed, I am the servant of Allah. He has given me the Scripture and made me a prophet. He has made me blessed wherever I may be and has enjoined upon me prayer and zakah as long as I live, and He has made me dutiful to my mother and has not made me arrogant or miserable. Peace is upon me the day I was born, the day I die, and the day I am raised alive.'"

</p>

<p class="quran-reference">

Surah Maryam (19:30–33)

</p>

</div>

<p>

With these miraculous words, Allah cleared Maryam of every false accusation. The infant who had spoken from the cradle was none other than Isa عليه السلام, a prophet chosen by Allah from the moment of his birth.

His miraculous arrival was not a sign that he was divine, but a sign of Allah's unlimited power. Just as Allah created Adam without a father or a mother, He created Isa without a father, showing that He creates whatever He wills.

The child who had defended his mother from the cradle would grow to become one of the greatest messengers sent to the Children of Israel.

</p>

<h3>🌿 A Prophet Among His People</h3>

<p>

As Isa عليه السلام grew older, Allah chose him as one of His mighty messengers and revealed to him the Injil as guidance and light for the Children of Israel.

He did not come with a new religion. Rather, he came confirming the truth of the Tawrah that had been revealed before him, calling his people back to the sincere worship of Allah alone and reminding them to obey their Lord.

Allah says:

</p>

<div class="verse-box">

<p class="quran-arabic">

وَقَفَّيْنَا عَلَىٰ آثَارِهِم بِعِيسَى ابْنِ مَرْيَمَ مُصَدِّقًا لِّمَا بَيْنَ يَدَيْهِ مِنَ التَّوْرَاةِ ۖ وَآتَيْنَاهُ الْإِنجِيلَ فِيهِ هُدًى وَنُورٌ

</p>

<p class="quran-translation">

"And We sent, following in their footsteps, Isa, the son of Maryam, confirming what came before him of the Tawrah. And We gave him the Injil, in which was guidance and light."

</p>

<p class="quran-reference">

Surah Al-Ma'idah (5:46)

</p>

</div>

<p>

Isa traveled among the Children of Israel, teaching them wisdom, encouraging righteousness, and calling them back to tawhid. He reminded them that true success lies in worshipping Allah alone and obeying His commands.

He also informed them that another messenger would come after him, whose name would be Ahmad.

</p>

<div class="verse-box">

<p class="quran-arabic">

وَإِذْ قَالَ عِيسَى ابْنُ مَرْيَمَ يَا بَنِي إِسْرَائِيلَ إِنِّي رَسُولُ اللَّهِ إِلَيْكُم مُّصَدِّقًا لِّمَا بَيْنَ يَدَيَّ مِنَ التَّوْرَاةِ وَمُبَشِّرًا بِرَسُولٍ يَأْتِي مِن بَعْدِي اسْمُهُ أَحْمَدُ

</p>

<p class="quran-translation">

"And when Isa, the son of Maryam, said, 'O Children of Israel, indeed I am the Messenger of Allah to you, confirming what came before me of the Tawrah and giving glad tidings of a Messenger who will come after me, whose name is Ahmad.'"

</p>

<p class="quran-reference">

Surah As-Saff (61:6)

</p>

</div>

<p>

Like the prophets before him, Isa faced both believers and those who rejected his message. Some accepted the truth with sincere hearts, while others refused to believe despite the clear signs Allah had given them.

Allah strengthened Isa with miracles unlike those granted to any prophet before him. These miracles were never performed through his own power. Every one of them was by the permission of Allah, proving that he was a servant and messenger of his Lord.

The miracles that followed amazed the people and became clear signs of Allah's power for those who believed.

</p>

<h3>🌿 Signs from Allah</h3>

<p>

To strengthen the message of His prophet, Allah supported Isa عليه السلام with extraordinary miracles. These were not performed through Isa's own power. Rather, each miracle was a sign from Allah, demonstrating His absolute power and confirming the truth of Isa's prophethood.

Allah reminded Isa of these blessings, saying:

</p>

<div class="verse-box">

<p class="quran-arabic">

إِذْ قَالَ اللَّهُ يَا عِيسَى ابْنَ مَرْيَمَ اذْكُرْ نِعْمَتِي عَلَيْكَ وَعَلَىٰ وَالِدَتِكَ ۖ إِذْ أَيَّدتُّكَ بِرُوحِ الْقُدُسِ تُكَلِّمُ النَّاسَ فِي الْمَهْدِ وَكَهْلًا

</p>

<p class="quran-translation">

"When Allah will say, 'O Isa, son of Maryam, remember My favor upon you and upon your mother, when I supported you with the Holy Spirit, and you spoke to the people in the cradle and in maturity.'"

</p>

<p class="quran-reference">

Surah Al-Ma'idah (5:110)

</p>

</div>

<p>

Among the miracles Allah granted Isa was the ability to fashion the shape of a bird from clay. By Allah's permission, he would breathe into it, and it would become a living bird.

</p>

<div class="verse-box">

<p class="quran-arabic">

وَإِذْ تَخْلُقُ مِنَ الطِّينِ كَهَيْئَةِ الطَّيْرِ بِإِذْنِي فَتَنفُخُ فِيهَا فَتَكُونُ طَيْرًا بِإِذْنِي

</p>

<p class="quran-translation">

"And when you fashioned from clay the form of a bird by My permission, then you breathed into it and it became a bird by My permission."

</p>

<p class="quran-reference">

Surah Al-Ma'idah (5:110)

</p>

</div>

<p>

Allah also enabled Isa to heal those who had been born blind and those afflicted with leprosy. Diseases that people could not cure were removed by Allah through His prophet.

He even brought the dead back to life, not through any power of his own, but solely by the permission of Allah.

</p>

<div class="verse-box">

<p class="quran-arabic">

وَتُبْرِئُ الْأَكْمَهَ وَالْأَبْرَصَ بِإِذْنِي ۖ وَإِذْ تُخْرِجُ الْمَوْتَىٰ بِإِذْنِي

</p>

<p class="quran-translation">

"And you healed the one born blind and the leper by My permission, and when you brought forth the dead by My permission."

</p>

<p class="quran-reference">

Surah Al-Ma'idah (5:110)

</p>

</div>

<p>

Allah also gave Isa knowledge of matters hidden from ordinary people. By Allah's permission, he informed the Children of Israel of what they ate and what they stored within their homes, providing yet another clear sign that he was truly a messenger from Allah.

</p>

<div class="verse-box">

<p class="quran-arabic">

وَأُنَبِّئُكُم بِمَا تَأْكُلُونَ وَمَا تَدَّخِرُونَ فِي بُيُوتِكُمْ ۚ إِنَّ فِي ذَٰلِكَ لَآيَةً لَّكُمْ إِن كُنتُم مُّؤْمِنِينَ

</p>

<p class="quran-translation">

"And I inform you of what you eat and what you store in your houses. Surely in that is a sign for you, if you are believers."

</p>

<p class="quran-reference">

Surah Aal 'Imran (3:49)

</p>

</div>

<p>

These miracles amazed many people and strengthened the faith of those who believed. Yet for others, no miracle was ever enough. Rather than accepting the truth, some accused Isa of sorcery and remained stubborn in their disbelief.

Despite witnessing signs that no ordinary human being could perform, they chose to reject the messenger instead of reflecting upon the One who had sent him.

As Isa continued calling his people to Allah, a group of sincere believers gathered around him. They became known as the Hawariyyun, the devoted disciples who supported him in his mission and remained steadfast upon faith.

Soon, they would witness another remarkable sign from Allah, one that came in response to their sincere request.

</p>

<h3>🌿 The Table Spread from Heaven</h3>

<p>

Among those who believed in Isa عليه السلام was a group of sincere followers known as the Hawariyyun, the disciples. They believed in Allah and supported His messenger, striving to remain steadfast upon the truth despite the opposition surrounding them.

One day, they asked Isa if he would supplicate to Allah to send down a table spread with food from heaven. Their request was not out of arrogance, but so that their hearts would find greater reassurance and they would witness yet another sign from their Lord.

Isa first reminded them to have taqwa and place their trust in Allah if they were truly believers.

</p>

<div class="verse-box">

<p class="quran-arabic">

إِذْ قَالَ الْحَوَارِيُّونَ يَا عِيسَى ابْنَ مَرْيَمَ هَلْ يَسْتَطِيعُ رَبُّكَ أَن يُنَزِّلَ عَلَيْنَا مَائِدَةً مِّنَ السَّمَاءِ ۖ قَالَ اتَّقُوا اللَّهَ إِن كُنتُم مُّؤْمِنِينَ

</p>

<p class="quran-translation">

"When the disciples said, 'O Isa, son of Maryam, can your Lord send down to us a table spread with food from heaven?' He replied, 'Fear Allah, if you are truly believers.'"

</p>

<p class="quran-reference">

Surah Al-Ma'idah (5:112)

</p>

</div>

<p>

The disciples explained that they wished to eat from it, to reassure their hearts, to know with even greater certainty that Isa had spoken the truth, and to become witnesses to this miracle.

So Isa turned to Allah in sincere supplication.

</p>

<div class="verse-box">

<p class="quran-arabic">

اللَّهُمَّ رَبَّنَا أَنزِلْ عَلَيْنَا مَائِدَةً مِّنَ السَّمَاءِ تَكُونُ لَنَا عِيدًا لِّأَوَّلِنَا وَآخِرِنَا وَآيَةً مِّنكَ وَارْزُقْنَا وَأَنتَ خَيْرُ الرَّازِقِينَ

</p>

<p class="quran-translation">

"Allah, our Lord! Send down to us a table spread with food from heaven to be for us a festival for the first of us and the last of us, and a sign from You. And provide for us, for You are the Best of Providers."

</p>

<p class="quran-reference">

Surah Al-Ma'idah (5:114)

</p>

</div>

<p>

Allah answered Isa's supplication and promised to send down the table. At the same time, He gave a solemn warning that whoever disbelieved after witnessing such a clear sign would face a punishment unlike that given to anyone else among the worlds.

</p>

<div class="verse-box">

<p class="quran-arabic">

قَالَ اللَّهُ إِنِّي مُنَزِّلُهَا عَلَيْكُمْ ۖ فَمَن يَكْفُرْ بَعْدُ مِنكُمْ فَإِنِّي أُعَذِّبُهُ عَذَابًا لَّا أُعَذِّبُهُ أَحَدًا مِّنَ الْعَالَمِينَ

</p>

<p class="quran-translation">

"Allah said, 'Indeed, I will send it down to you. But whoever disbelieves afterward, I will punish with a punishment that I have not inflicted upon anyone among the worlds.'"

</p>

<p class="quran-reference">

Surah Al-Ma'idah (5:115)

</p>

</div>

<p>

The table spread from heaven became yet another clear sign of Allah's mercy and power. It also reminded the believers that every blessing carries responsibility. The clearer the evidence Allah gives a person, the greater their duty to remain grateful, obedient, and steadfast upon the truth.

Despite all the signs that Allah granted Isa عليه السلام, many among his people still chose rejection over faith. Their opposition grew stronger, and before long they began plotting against the messenger of Allah himself.

</p>

<h3>🌿 The Plot Against Isa</h3>

<p>

As Isa عليه السلام continued calling the Children of Israel to worship Allah alone, many sincere people believed in him. However, the leaders among his people grew increasingly hostile. Instead of accepting the clear signs that Allah had sent, they became determined to silence the messenger.

Their jealousy and arrogance led them to devise a plan to kill Isa.

But no plan can overcome the decree of Allah.

Allah says:

</p>

<div class="verse-box">

<p class="quran-arabic">

وَمَكَرُوا وَمَكَرَ اللَّهُ ۖ وَاللَّهُ خَيْرُ الْمَاكِرِينَ

</p>

<p class="quran-translation">

"They planned, and Allah planned. And Allah is the best of planners."

</p>

<p class="quran-reference">

Surah Aal 'Imran (3:54)

</p>

</div>

<p>

As their plot unfolded, Allah revealed to Isa that He would protect him from those who intended him harm.

</p>

<div class="verse-box">

<p class="quran-arabic">

إِذْ قَالَ اللَّهُ يَا عِيسَىٰ إِنِّي مُتَوَفِّيكَ وَرَافِعُكَ إِلَيَّ وَمُطَهِّرُكَ مِنَ الَّذِينَ كَفَرُوا

</p>

<p class="quran-translation">

"When Allah said, 'O Isa, indeed I will take you and raise you to Myself and purify you from those who disbelieve.'"

</p>

<p class="quran-reference">

Surah Aal 'Imran (3:55)

</p>

</div>

<p>

The disbelievers believed they had succeeded in carrying out their plan. Yet Allah makes the truth clear in the Qur'an.

Isa was neither killed nor crucified.

Rather, Allah saved His prophet and raised him to Himself.

</p>

<div class="verse-box">

<p class="quran-arabic">

وَقَوْلِهِمْ إِنَّا قَتَلْنَا الْمَسِيحَ عِيسَى ابْنَ مَرْيَمَ رَسُولَ اللَّهِ ۖ وَمَا قَتَلُوهُ وَمَا صَلَبُوهُ وَلَٰكِن شُبِّهَ لَهُمْ

</p>

<p class="quran-translation">

"And for their claim, 'We killed the Messiah, Isa son of Maryam, the Messenger of Allah.' But they neither killed him nor crucified him; rather, it was made to appear so to them."

</p>

<p class="quran-reference">

Surah An-Nisa (4:157)

</p>

</div>

<p>

Allah then declares with certainty what truly happened.

</p>

<div class="verse-box">

<p class="quran-arabic">

بَل رَّفَعَهُ اللَّهُ إِلَيْهِ ۚ وَكَانَ اللَّهُ عَزِيزًا حَكِيمًا

</p>

<p class="quran-translation">

"Rather, Allah raised him to Himself. And Allah is Ever-Mighty, All-Wise."

</p>

<p class="quran-reference">

Surah An-Nisa (4:158)

</p>

</div>

<p>

According to the authentic teachings of the Prophet ﷺ, Isa عليه السلام was raised alive by Allah and will return before the Day of Judgment. He will establish justice, break the cross, kill the false messiah (Ad-Dajjal), and call people once again to the worship of Allah alone.

His return will not be as a new prophet bringing a new revelation, but as a follower of the final Messenger, Muhammad ﷺ, ruling according to the guidance that Allah has perfected.

Thus, the story of Isa عليه السلام does not end with defeat, nor with death at the hands of his enemies. It ends with Allah's protection, His promise fulfilled, and the certainty that His messenger will return at the time Allah has decreed.

The life of Isa عليه السلام stands as a testimony to Allah's limitless power. He was born without a father by Allah's command, supported throughout his mission with remarkable miracles by Allah's permission, and protected from those who sought to harm him by Allah's perfect plan.

Every stage of his journey points to the same truth that he himself preached throughout his life: worship Allah alone, for He alone is the Lord of the heavens and the earth.

</p>
`,

    taddabur: `

<p>

The life of Isa عليه السلام reminds us that miracles alone do not guide hearts. He was granted signs unlike those of any other prophet: he spoke as an infant, healed the sick by Allah's permission, gave sight to the blind, raised the dead by Allah's permission, and was supported with revelation. Yet many still chose to reject him. This teaches us that guidance is not simply a matter of seeing miracles, but of having a heart that is sincere before Allah.

</p>

<p>

His story also teaches us the importance of mercy, humility, and complete reliance upon Allah. Isa never called people to worship himself. Instead, he constantly directed them to worship Allah alone, making it clear that every miracle he performed was only by Allah's permission. Even when people plotted against him, Allah's plan prevailed over theirs, reminding us that no one can overcome the decree of Allah.

</p>

<p>

When we reflect upon the journey of Isa عليه السلام, we are reminded to remain steadfast upon tawhid, to trust Allah during times of hardship, and to remember that truth does not depend on how many people accept it. Allah's promise is always true, and those who remain sincere to Him will never be abandoned.

</p>

`

},

muhammad: {

    name: "Prophet Muhammad ﷺ",

    subtitle: "The Seal of the Prophets (Khatam an-Nabiyyin)",

    about: `Prophet Muhammad ﷺ is the final messenger of Allah and the Seal of the Prophets. Through him, Allah completed His guidance for humanity and revealed the Noble Qur'an as a mercy and guidance until the Day of Judgment. His life is the greatest example of faith, patience, mercy, justice, humility, and devotion to Allah. Every aspect of his character reflected the teachings he conveyed, making him the perfect role model for all believers. His mission was not limited to one nation or one era, but was sent as a mercy for all people until the end of time.`,

    disclaimer: `While the Qur'an mentions many key moments from the life of Prophet Muhammad ﷺ, much of this chronological narrative is drawn from authentic hadith and reliable books of Seerah.`,

    story: `
    <h3>🌿 Born Under Allah's Care</h3>

<p>

Around the year known as the Year of the Elephant, Allah blessed the city of Makkah with the birth of the final messenger, Muhammad ﷺ.

Long before revelation descended in the Cave of Hira, Allah had already begun preparing His beloved Messenger for the greatest mission ever entrusted to a human being.

Even before his birth, Muhammad ﷺ experienced the decree of Allah in a way that would shape his life. His father, Abdullah ibn Abdul Muttalib, passed away while he was still in his mother's womb, leaving him to enter this world as an orphan.

His mother, Aminah bint Wahb, lovingly cared for him during his earliest years. According to the custom of the Arabs, she entrusted him to Halimah As-Sa'diyyah from the tribe of Banu Sa'd, who nursed him and raised him in the open desert, where children grew up strong in body and eloquent in speech.

From the moment Muhammad ﷺ entered Halimah's home, she and her family witnessed remarkable blessings. Their animals, which had once produced little milk, became full, their provisions increased, and their difficult circumstances began to improve. Halimah recognized that this young child carried immense barakah from Allah.

</p>

<p>

After spending several years with Halimah, Muhammad ﷺ returned to his mother in Makkah.

When he was six years old, Aminah took him on a journey to Madinah to visit his relatives and the grave of his father. On their return journey, however, she became ill and passed away at a place called Al-Abwa'.

At only six years old, Muhammad ﷺ had lost both of his parents.

He was then placed under the loving care of his grandfather, Abdul Muttalib, who cherished him deeply and kept him close wherever he went. Yet only two years later, Abdul Muttalib also passed away.

Before his death, he entrusted Muhammad ﷺ to the care of his son, Abu Talib. Although Abu Talib never accepted Islam, he loved his nephew dearly and spent the rest of his life protecting him from the harm of Quraysh.

</p>

<div class="verse-box">

<p class="quran-arabic">

أَلَمْ يَجِدْكَ يَتِيمًا فَآوَىٰ

</p>

<p class="quran-translation">

"Did He not find you an orphan and give you shelter?"

</p>

<p class="quran-reference">

Surah Ad-Duha (93:6)

</p>

</div>

<p>

Allah later reminded His Prophet ﷺ of this blessing in Surah Ad-Duha. Though he grew up without his parents, he was never without the care and protection of his Lord.

Every stage of his childhood was preparing him for the responsibility that lay ahead. Through loss, Allah taught him compassion. Through hardship, He nurtured patience. Through being an orphan, He gave him a heart that would care deeply for the weak, the poor, and those who had no one to support them.

The orphan boy who grew up under Allah's care would one day become the final Messenger and a mercy to all of creation.

</p>

<h3>🌿 The Trustworthy Young Man</h3>

<p>

As Muhammad ﷺ grew into adulthood, he became known throughout Makkah for his honesty, integrity, and noble character. Long before he received revelation, the people gave him the title <strong>Al-Amin</strong>, meaning "The Trustworthy," because they knew they could rely on his truthfulness and fairness.

In his youth, Muhammad ﷺ worked as a shepherd, a profession shared by many prophets before him. The Prophet ﷺ later said:

</p>

<blockquote>

"There was no prophet except that he shepherded sheep."

</blockquote>

<p>

Caring for the flock taught him patience, humility, responsibility, and compassion, qualities that would prepare him to lead an entire nation.

As he grew older, he also worked as a merchant. His honesty in trade became well known, and his excellent reputation reached Khadijah bint Khuwaylid رضي الله عنها, a respected and successful businesswoman in Makkah.

She entrusted Muhammad ﷺ with her trade caravan to Ash-Sham. When he returned, his honesty, wisdom, and exceptional character impressed her greatly. Soon afterward, Khadijah proposed marriage, and Muhammad ﷺ accepted. Their marriage became one of love, tranquility, and unwavering support. Khadijah would later become the very first person to believe in his prophethood.

</p>

<p>

Several years before revelation, the Quraysh rebuilt the Ka'bah after it had been damaged by floods. When the time came to place the Black Stone back in its position, a dispute arose among the tribes, each wanting the honor for themselves. The disagreement became so severe that it nearly led to bloodshed.

They agreed that the next person to enter the Sacred Mosque would judge between them.

The first person to enter was Muhammad ﷺ.

Seeing him, they exclaimed, "Al-Amin! We are pleased with his judgment."

Muhammad ﷺ wisely placed the Black Stone on a cloth and asked the leaders of each tribe to hold its edges together. Together they lifted the stone, and Muhammad ﷺ placed it in its rightful place with his own hands.

His wisdom ended the dispute peacefully and further strengthened the trust people had in him.

</p>

<p>

Although he was respected by his people, Muhammad ﷺ was deeply troubled by the widespread idolatry and injustice that surrounded him. He often withdrew from the busy life of Makkah to the Cave of Hira, where he spent long periods in worship and reflection, seeking closeness to Allah.

It was there, in the quiet of that mountain, that his life, and the course of human history, would change forever.

</p>

<h3>🌿 The First Revelation</h3>

<p>

As Muhammad ﷺ approached the age of forty, he increasingly sought solitude away from the noise and idol worship of Makkah. He would spend days at a time in the Cave of Hira, a small cave on Jabal al-Nur overlooking the city.

There, he devoted himself to worship, reflection, and contemplation. Although he had never worshipped idols like his people, his heart longed for the guidance of Allah and for the truth.

Then, during one of the nights in the month of Ramadan, the moment arrived that would change the course of history forever.

While Muhammad ﷺ was alone in the cave, the angel Jibril عليه السلام suddenly appeared before him.

The angel embraced him firmly and said,

</p>

<div class="verse-box">

<p class="quran-arabic">

اقْرَأْ

</p>

<p class="quran-translation">

"Read."

</p>

</div>

<p>

Muhammad ﷺ replied,

"I am not one who can read."

Jibril embraced him a second time until it became difficult for him, then released him and again commanded,

"Read."

Once more, Muhammad ﷺ replied that he could not read.

The angel embraced him a third time before reciting the first words ever revealed from the Noble Qur'an.

</p>

<div class="verse-box">

<p class="quran-arabic">

اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ ۝ خَلَقَ الْإِنسَانَ مِنْ عَلَقٍ ۝ اقْرَأْ وَرَبُّكَ الْأَكْرَمُ ۝ الَّذِي عَلَّمَ بِالْقَلَمِ ۝ عَلَّمَ الْإِنسَانَ مَا لَمْ يَعْلَمْ

</p>

<p class="quran-translation">

"Read in the Name of your Lord who created; created man from a clinging clot. Read! And your Lord is the Most Generous, who taught by the pen, taught mankind that which they knew not."

</p>

<p class="quran-reference">

Surah Al-'Alaq (96:1–5)

</p>

</div>

<p>

These were the first verses of the Qur'an ever revealed, marking the beginning of Muhammad's ﷺ prophethood and the final revelation that would guide humanity until the Day of Judgment.

Overwhelmed by what he had experienced, Muhammad ﷺ descended from the mountain with his heart trembling.

</p>

<p>

Filled with awe and fear after his encounter with Jibril عليه السلام, Muhammad ﷺ hurried down from the Cave of Hira and returned home.

His heart was trembling from the weight of what he had witnessed.

As soon as he entered the house, he called out to his wife,

</p>

<blockquote>

"Cover me! Cover me!"

</blockquote>

<p>

Khadijah رضي الله عنها immediately wrapped him in a cloak until his fear subsided.

After he had calmed down, he told her everything that had happened in the cave and said,

"I feared for myself."

Khadijah listened with complete confidence and reassured her husband with words that have been remembered throughout history.

She said,

</p>

<blockquote>

"By Allah, Allah will never disgrace you. You maintain family ties, you speak the truth, you help those in need, you honor your guests, and you assist those afflicted by hardship."

</blockquote>

<p>

Khadijah understood that a man of such noble character would never be abandoned by Allah. Her unwavering faith and support brought comfort to the Prophet ﷺ during one of the most overwhelming moments of his life.

She then took Muhammad ﷺ to her elderly cousin, Waraqah ibn Nawfal, who was knowledgeable in the previous scriptures and had remained upon the belief in one God.

After hearing the account of what had happened in the cave, Waraqah immediately recognized the significance of the event.

He said,

</p>

<blockquote>

"This is the same Namus (Jibril) whom Allah sent to Musa. I wish I were young when your people drive you out."

</blockquote>

<p>

Surprised, Muhammad ﷺ asked,

"Will they really drive me out?"

Waraqah replied that no prophet had ever come with a message like his except that he faced opposition from his people.

Though these words foretold the trials that lay ahead, they also confirmed that Muhammad ﷺ had truly been chosen as the final Messenger of Allah.

Not long after this meeting, revelation paused for a period, allowing the Prophet ﷺ time to reflect upon the immense responsibility that had been placed upon him.

Then Allah revealed words that would mark the beginning of his public mission.

</p>

<div class="verse-box">

<p class="quran-arabic">

يَا أَيُّهَا الْمُدَّثِّرُ ۝ قُمْ فَأَنذِرْ ۝ وَرَبَّكَ فَكَبِّرْ ۝ وَثِيَابَكَ فَطَهِّرْ

</p>

<p class="quran-translation">

"O you who are wrapped up, arise and warn, and glorify your Lord, and purify your garments."

</p>

<p class="quran-reference">

Surah Al-Muddaththir (74:1–4)

</p>

</div>

<p>

With these verses, the Prophet ﷺ was commanded to rise and begin calling humanity to the worship of Allah alone. The quiet years of reflection in the Cave of Hira had come to an end.

A mission that would transform the world had now begun.

</p>

<h3>🌿 Years of Persecution</h3>

<p>

As the message of Islam spread through Makkah, the leaders of Quraysh grew increasingly hostile. They feared that the call to worship Allah alone would threaten their status, wealth, and traditions. Unable to deny the truthfulness of Muhammad ﷺ, they turned instead to mockery, persecution, and violence.

The Prophet ﷺ remained patient, but his companions faced severe hardship. Some were beaten, imprisoned, and deprived of food and water simply because they believed in Allah.

Among them was Bilal ibn Rabah رضي الله عنه. His master tortured him beneath the scorching sun of Makkah, placing a massive stone upon his chest and demanding that he abandon Islam. Yet Bilal repeated only one word:

</p>

<blockquote>

"Ahad... Ahad..."

<br>

"One... One."

</blockquote>

<p>

His unwavering faith became a lasting symbol of steadfastness in the face of oppression.

Another early believer, Sumayyah bint Khayyat رضي الله عنها, endured terrible persecution alongside her family. She refused to renounce her faith and became the first martyr in Islam, giving her life for the sake of Allah.

As the persecution intensified, the Prophet ﷺ permitted some of his companions to migrate to Abyssinia, where they found refuge under the protection of a just Christian king, An-Najashi.

</p>

<p>

When Quraysh realized that they could not stop the message through violence alone, they imposed a harsh boycott upon the Prophet ﷺ, his family, and those who supported him. For nearly three years, they were isolated in the valley of Abu Talib, cut off from trade, food, and social ties. Hunger became so severe that cries of children could be heard throughout the valley.

Despite these hardships, the Prophet ﷺ remained firm, trusting in Allah and continuing to call people to the truth.

</p>

<p>

Not long after the boycott ended, the Prophet ﷺ experienced one of the most difficult years of his life.

His beloved wife, Khadijah رضي الله عنها, who had stood beside him from the very beginning of his mission, passed away.

Soon afterward, his uncle Abu Talib also passed away. Although Abu Talib never embraced Islam, he had protected his nephew from the hostility of Quraysh for many years.

These two great losses came so close together that this period became known as <strong>The Year of Sorrow</strong>.

</p>

<p>

Seeking new hearts that might accept the message of Islam, the Prophet ﷺ traveled to the nearby city of Ta'if.

Instead of welcoming him, its leaders rejected him and encouraged the people to mock and drive him away. Children and crowds followed him through the streets, throwing stones until his blessed feet bled.

Taking shelter in an orchard, the Prophet ﷺ turned to Allah in one of the most moving supplications of the Seerah. He did not complain about the people. Instead, he complained only of his own weakness before his Lord and sought Allah's mercy and pleasure above all else.

Though the people of Ta'if rejected him, Allah had not abandoned His Messenger.

After one of the most painful moments of his mission, Allah would soon honor him with one of the greatest miracles ever granted to any prophet.

</p>

<h3>🌿 Al-Isra' wal-Mi'raj</h3>

<p>

After the Year of Sorrow and the painful rejection at Ta'if, Allah honored His beloved Messenger ﷺ with one of the greatest miracles in history.

During the night, Allah took Muhammad ﷺ from Al-Masjid Al-Haram in Makkah to Al-Masjid Al-Aqsa in Jerusalem, a journey known as Al-Isra'.

Allah says:

</p>

<div class="verse-box">

<p class="quran-arabic">

سُبْحَانَ الَّذِي أَسْرَىٰ بِعَبْدِهِ لَيْلًا مِّنَ الْمَسْجِدِ الْحَرَامِ إِلَى الْمَسْجِدِ الْأَقْصَى الَّذِي بَارَكْنَا حَوْلَهُ لِنُرِيَهُ مِنْ آيَاتِنَا ۚ إِنَّهُ هُوَ السَّمِيعُ الْبَصِيرُ

</p>

<p class="quran-translation">

"Glory be to Him who took His servant by night from Al-Masjid Al-Haram to Al-Masjid Al-Aqsa, whose surroundings We have blessed, so that We might show him some of Our signs. Indeed, He alone is the All-Hearing, the All-Seeing."

</p>

<p class="quran-reference">

Surah Al-Isra (17:1)

</p>

</div>

<p>

From Al-Masjid Al-Aqsa, the Prophet ﷺ led the previous prophets in prayer, symbolizing that he had come as the final messenger in the same chain of prophethood.

He was then raised through the heavens during Al-Mi'raj, where Allah showed him many of His magnificent signs. During this blessed journey, Allah prescribed the five daily prayers for the Muslim Ummah.

Originally, fifty prayers were ordained each day. After the advice of Prophet Musa عليه السلام and by Allah's mercy, the obligation was reduced to five daily prayers while retaining the reward of fifty.

This miraculous journey strengthened the Prophet ﷺ after years of hardship and reminded the believers that after every difficulty comes relief through the mercy of Allah.

Not long afterward, Allah opened a new path for Islam. A group of people from Yathrib accepted the message, paving the way for one of the greatest turning points in Islamic history: the Hijrah to Madinah.

</p>

<h3>🌿 The Hijrah to Madinah</h3>

<p>

As the persecution of the Muslims in Makkah continued, Allah prepared a new home for His religion.

A group of people from Yathrib, later known as Madinah, embraced Islam after meeting the Prophet ﷺ during the pilgrimage season. They pledged their loyalty to him and invited him to their city, promising to protect him just as they protected their own families.

When the Quraysh realized that Islam was spreading beyond Makkah, they gathered to devise a final plan. They agreed that young men from every tribe would attack the Prophet ﷺ together so that no single tribe could be held responsible for his death.

But Allah informed His Messenger of their plot and commanded him to migrate.

On the night of the planned attack, the Prophet ﷺ instructed Ali ibn Abi Talib رضي الله عنه to sleep in his bed while he quietly left his home with his closest companion, Abu Bakr As-Siddiq رضي الله عنه.

Together they sought refuge in the Cave of Thawr, where they remained hidden for three nights while Quraysh searched desperately for them.

When the pursuers reached the entrance of the cave, Abu Bakr feared they would be discovered. But the Prophet ﷺ reassured him with words that continue to comfort believers until today.

</p>

<div class="verse-box">

<p class="quran-arabic">

لَا تَحْزَنْ إِنَّ اللَّهَ مَعَنَا

</p>

<p class="quran-translation">

"Do not grieve. Indeed, Allah is with us."

</p>

<p class="quran-reference">

Surah At-Tawbah (9:40)

</p>

</div>

<p>

Allah protected His Messenger, and after the danger had passed, the Prophet ﷺ and Abu Bakr continued their journey toward Madinah.

When they finally arrived, the people of Madinah welcomed them with immense joy. The city that had once been called Yathrib became Al-Madinah Al-Munawwarah, the Illuminated City, and from there the Muslim community began to flourish.

The Prophet ﷺ established Masjid An-Nabawi as the heart of the new community, united the Muhajirun (the emigrants from Makkah) with the Ansar (the helpers of Madinah), and laid the foundations of a society built upon faith, justice, mercy, and brotherhood.

Although the Muslims had finally found a place where they could worship freely, the Quraysh had not abandoned their hostility.

Soon, the believers would be tested on the battlefield, where Allah would grant them victories, teach them lessons, and strengthen the Ummah through trials.

</p>

<h3>🌿 Trials, Victory, and the Growth of Islam</h3>

<p>

After settling in Madinah, the Muslims were finally able to worship Allah openly. Yet the Quraysh of Makkah remained determined to destroy the growing Muslim community.

Over the coming years, the believers would face a series of battles that tested their faith, patience, and obedience. Through every victory and every hardship, Allah revealed verses that strengthened their hearts and taught lessons that continue to guide Muslims today.

</p>

<h4>⚔️ The Battle of Badr</h4>

<p>

The Battle of Badr was the first major battle between the Muslims and Quraysh. Although the Muslims were greatly outnumbered and possessed far fewer weapons, they placed their trust in Allah.

Allah granted them a remarkable victory, reminding them that success comes only from Him, not from numbers or strength.

</p>

<div class="verse-box">

<p class="quran-arabic">

وَلَقَدْ نَصَرَكُمُ اللَّهُ بِبَدْرٍ وَأَنتُمْ أَذِلَّةٌ ۖ فَاتَّقُوا اللَّهَ لَعَلَّكُمْ تَشْكُرُونَ

</p>

<p class="quran-translation">

"And Allah had already given you victory at Badr while you were few in number. So fear Allah that you may be grateful."

</p>

<p class="quran-reference">

Surah Aal 'Imran (3:123)

</p>

</div>

<p>

Allah also sent angels to strengthen the believers, demonstrating that true victory belongs to Him alone.

</p>

<div class="verse-box">

<p class="quran-arabic">

إِذْ تَسْتَغِيثُونَ رَبَّكُمْ فَاسْتَجَابَ لَكُمْ أَنِّي مُمِدُّكُم بِأَلْفٍ مِّنَ الْمَلَائِكَةِ مُرْدِفِينَ

</p>

<p class="quran-translation">

"When you sought help from your Lord, He answered you: 'Indeed, I will reinforce you with a thousand angels following one another.'"

</p>

<p class="quran-reference">

Surah Al-Anfal (8:9)

</p>

</div>

<h4>⚔️ The Battle of Uhud</h4>

<p>

One year later, the Muslims faced Quraysh again at the Battle of Uhud. At first, the believers gained the upper hand. However, when some of the archers disobeyed the Prophet's ﷺ command and left their positions, the battle changed dramatically.

Many Muslims were injured, and the Prophet ﷺ himself was wounded.

Allah revealed verses reminding the believers that obedience to His Messenger is essential and that trials are part of strengthening faith.

</p>

<div class="verse-box">

<p class="quran-arabic">

وَلَا تَهِنُوا وَلَا تَحْزَنُوا وَأَنتُمُ الْأَعْلَوْنَ إِن كُنتُم مُّؤْمِنِينَ

</p>

<p class="quran-translation">

"So do not lose heart and do not grieve, for you will be superior if you are true believers."

</p>

<p class="quran-reference">

Surah Aal 'Imran (3:139)

</p>

</div>

<h4>⚔️ The Battle of the Trench (Al-Khandaq)</h4>

<p>

When a coalition of tribes marched toward Madinah, the Muslims dug a trench around the city to defend themselves. As fear spread through the community, Allah protected the believers by sending a powerful wind and unseen forces that scattered the enemy without a decisive battle taking place.

</p>

<div class="verse-box">

<p class="quran-arabic">

يَا أَيُّهَا الَّذِينَ آمَنُوا اذْكُرُوا نِعْمَةَ اللَّهِ عَلَيْكُمْ إِذْ جَاءَتْكُمْ جُنُودٌ فَأَرْسَلْنَا عَلَيْهِمْ رِيحًا وَجُنُودًا لَّمْ تَرَوْهَا

</p>

<p class="quran-translation">

"O you who believe, remember the favor of Allah upon you when armies came against you, and We sent against them a wind and forces that you did not see."

</p>

<p class="quran-reference">

Surah Al-Ahzab (33:9)

</p>

</div>

<h4>🤝 The Treaty of Hudaybiyyah</h4>

<p>

Several years later, the Prophet ﷺ and the Muslims set out intending only to perform 'Umrah. Although they were prevented from entering Makkah, a peace treaty was agreed upon at Hudaybiyyah.

Many companions found the terms difficult to accept, but Allah described this treaty as a clear victory because it opened the way for Islam to spread peacefully across Arabia.

</p>

<div class="verse-box">

<p class="quran-arabic">

إِنَّا فَتَحْنَا لَكَ فَتْحًا مُّبِينًا

</p>

<p class="quran-translation">

"Indeed, We have granted you a clear victory."

</p>

<p class="quran-reference">

Surah Al-Fath (48:1)

</p>

</div>

<p>

These events taught the believers that victory is not always immediate or obvious. Sometimes Allah grants success through patience, steadfastness, and trust in His perfect wisdom.

Not long after the Treaty of Hudaybiyyah, Quraysh violated its terms. Their actions would lead to one of the greatest moments in Islamic history: the peaceful conquest of Makkah, where the Prophet ﷺ returned to the city from which he had once been forced to flee.

</p>

<h3>🕋 The Conquest of Makkah</h3>

<p>

Only two years after the Treaty of Hudaybiyyah, one of Quraysh's allies violated the agreement by attacking a tribe that was under the protection of the Muslims. By breaking the treaty, Quraysh had broken the peace that had been established.

The Prophet ﷺ prepared an army of ten thousand Muslims and set out toward Makkah. He instructed his companions not to seek bloodshed, hoping that the city would surrender peacefully.

When the Muslims entered Makkah, there was very little resistance. The city that had once persecuted the Prophet ﷺ now lay before him, not through arrogance or oppression, but through the victory that Allah had promised.

Allah says:

</p>

<div class="verse-box">

<p class="quran-arabic">

إِذَا جَاءَ نَصْرُ اللَّهِ وَالْفَتْحُ ۝ وَرَأَيْتَ النَّاسَ يَدْخُلُونَ فِي دِينِ اللَّهِ أَفْوَاجًا

</p>

<p class="quran-translation">

"When the help of Allah comes and the victory, and you see people entering the religion of Allah in multitudes."

</p>

<p class="quran-reference">

Surah An-Nasr (110:1–2)

</p>

</div>

<p>

As the Prophet ﷺ entered Makkah, he lowered his head in humility before Allah. Although this was one of the greatest victories in history, he did not enter with pride or boastfulness. Instead, he entered grateful to the One who had fulfilled His promise.

He made his way to the Ka'bah, which had long been surrounded by idols worshipped besides Allah.

Holding a bow in his hand, he pointed toward the idols one by one, reciting the words of Allah:

</p>

<div class="verse-box">

<p class="quran-arabic">

وَقُلْ جَاءَ الْحَقُّ وَزَهَقَ الْبَاطِلُ ۚ إِنَّ الْبَاطِلَ كَانَ زَهُوقًا

</p>

<p class="quran-translation">

"And say, 'Truth has come, and falsehood has vanished. Indeed, falsehood is bound to vanish.'"

</p>

<p class="quran-reference">

Surah Al-Isra (17:81)

</p>

</div>

<p>

As he recited these words, the idols fell one after another until the Ka'bah was purified for the worship of Allah alone, just as Prophet Ibrahim and Prophet Ismail عليهما السلام had built it.

The sanctuary that had once been filled with shirk once again became the House dedicated solely to tawhid.

</p>

<p>

The people of Quraysh gathered before the Prophet ﷺ, expecting that he would seek revenge for the years of persecution, torture, exile, and war that they had inflicted upon him and his followers.

Instead, he asked them,

</p>

<blockquote>

"What do you think I will do with you?"

</blockquote>

<p>

They replied,

</p>

<blockquote>

"You are a noble brother and the son of a noble brother."

</blockquote>

<p>

The Prophet ﷺ then spoke words that remain among the greatest examples of mercy in human history:

</p>

<blockquote>

"There is no blame upon you today. Go, for you are free."

</blockquote>

<p>

With these words, he forgave those who had once driven him from his homeland and shown him years of hostility.

Many hearts were softened by his mercy, and people embraced Islam in great numbers.

The conquest of Makkah was not simply a military victory. It was the triumph of faith over idolatry, mercy over revenge, and truth over falsehood.

</p>

<h3>🌿 The Farewell Pilgrimage & Returning to His Lord</h3>

<p>

In the tenth year after the Hijrah, the Prophet Muhammad ﷺ performed his first and only Hajj after the conquest of Makkah. More than one hundred thousand Muslims gathered with him, eager to learn how to worship Allah and to hear his final guidance.

During this pilgrimage, the Prophet ﷺ delivered his Farewell Sermon, reminding the believers of the sanctity of life, wealth, and honor. He urged them to uphold justice, fulfill trusts, treat women with kindness, and hold firmly to the guidance of Allah.

While the Prophet ﷺ stood on the plain of 'Arafah, Allah revealed one of the final verses of the Qur'an.

</p>

<div class="verse-box">

<p class="quran-arabic">

الْيَوْمَ أَكْمَلْتُ لَكُمْ دِينَكُمْ وَأَتْمَمْتُ عَلَيْكُمْ نِعْمَتِي وَرَضِيتُ لَكُمُ الْإِسْلَامَ دِينًا

</p>

<p class="quran-translation">

"This day I have perfected for you your religion, completed My favor upon you, and have chosen for you Islam as your religion."

</p>

<p class="quran-reference">

Surah Al-Ma'idah (5:3)

</p>

</div>

<p>

With this verse, Allah announced that the religion of Islam had been completed. The message that began in the Cave of Hira had now reached its perfection, and the Prophet ﷺ had faithfully conveyed everything that his Lord had entrusted to him.

After returning to Madinah, the Prophet ﷺ fell ill. As his illness became more severe, he continued to advise his companions, encouraging them to remain steadfast in prayer and to fear Allah.

When his final moments approached, he returned to his Lord after completing the mission for which he had been sent.

His passing brought immense grief to the Muslims. Many were overwhelmed, unable to believe that the Messenger of Allah ﷺ had died.

Then Abu Bakr As-Siddiq رضي الله عنه stood before the people and reminded them with words that strengthened their hearts.

</p>

<blockquote>

"Whoever worshipped Muhammad, then Muhammad has died. But whoever worships Allah, then Allah is Ever-Living and never dies."

</blockquote>

<p>

He then recited the words of Allah:

</p>

<div class="verse-box">

<p class="quran-arabic">

وَمَا مُحَمَّدٌ إِلَّا رَسُولٌ قَدْ خَلَتْ مِن قَبْلِهِ الرُّسُلُ ۚ أَفَإِن مَّاتَ أَوْ قُتِلَ انقَلَبْتُمْ عَلَىٰ أَعْقَابِكُمْ

</p>

<p class="quran-translation">

"Muhammad is no more than a messenger. Messengers have passed away before him. So if he dies or is killed, will you turn back on your heels?"

</p>

<p class="quran-reference">

Surah Aal 'Imran (3:144)

</p>

</div>

<p>

Although the Prophet ﷺ returned to his Lord, the light of the Qur'an and his Sunnah remained. His message continued to spread across the world, guiding generation after generation to the worship of Allah alone.

Allah beautifully summarizes the purpose of His beloved Messenger in one verse:

</p>

<div class="verse-box">

<p class="quran-arabic">

وَمَا أَرْسَلْنَاكَ إِلَّا رَحْمَةً لِّلْعَالَمِينَ

</p>

<p class="quran-translation">

"And We have not sent you except as a mercy to the worlds."

</p>

<p class="quran-reference">

Surah Al-Anbiya (21:107)

</p>

</div>

<p>

The life of Prophet Muhammad ﷺ was the fulfillment of Allah's promise to humanity. Through him, the Qur'an was revealed, the religion was perfected, and the path to Allah was made clear.

Though his earthly mission came to an end, his example continues to illuminate the hearts of believers. Every prayer we perform, every verse we recite, and every act of worship we strive to perfect bears the legacy of the Messenger who faithfully conveyed Allah's message.

May Allah's peace and blessings be upon our beloved Prophet Muhammad ﷺ, his family, his companions, and all those who follow his guidance until the Last Day.

</p>



`,

    taddabur: `

<p>

The life of Prophet Muhammad ﷺ teaches us that guidance is not merely something to admire, but something to live by. Allah did not send His Messenger ﷺ only to be loved or remembered. He sent him to be followed.

Every stage of his life reflects complete submission to Allah. In hardship, he showed patience. In victory, he showed humility. When harmed, he forgave. When blessed, he remained grateful. His character was a living example of the Qur'an, demonstrating what it truly means to worship Allah in every aspect of life.

</p>

<div class="verse-box">

<p class="quran-arabic">

قُلْ إِن كُنتُمْ تُحِبُّونَ اللَّهَ فَاتَّبِعُونِي يُحْبِبْكُمُ اللَّهُ وَيَغْفِرْ لَكُمْ ذُنُوبَكُمْ ۗ وَاللَّهُ غَفُورٌ رَّحِيمٌ

</p>

<p class="quran-translation">

"Say, 'If you love Allah, then follow me. Allah will love you and forgive your sins. And Allah is All-Forgiving, Most Merciful.'"

</p>

<p class="quran-reference">

Surah Aal 'Imran (3:31)

</p>

</div>

<p>

The greatest way to honor the Messenger of Allah ﷺ is not through words alone, but by striving to follow his Sunnah with sincerity. Every act of kindness, every truthful word, every prayer offered with devotion, and every moment of patience is an opportunity to walk in the footsteps of the one whom Allah chose as a mercy for all creation.

His Seerah reminds us that no matter how difficult life becomes, the path to Allah is always illuminated by revelation, patience, and trust in Him. Just as the Prophet ﷺ remained steadfast through every trial, we too are called to remain firm upon faith, knowing that Allah never allows the efforts of the believers to go to waste.

</p>

<div class="verse-box">

<p class="quran-arabic">

لَّقَدْ كَانَ لَكُمْ فِي رَسُولِ اللَّهِ أُسْوَةٌ حَسَنَةٌ لِّمَن كَانَ يَرْجُو اللَّهَ وَالْيَوْمَ الْآخِرَ وَذَكَرَ اللَّهَ كَثِيرًا

</p>

<p class="quran-translation">

"Indeed, in the Messenger of Allah you have an excellent example for whoever hopes in Allah and the Last Day and remembers Allah often."

</p>

<p class="quran-reference">

Surah Al-Ahzab (33:21)

</p>

</div>

<p>

As we close the stories of the prophets, we remember that they all called to the same message: worship Allah alone, obey Him sincerely, and prepare for the meeting with Him. Their lives were different, but their mission was one.

May Allah allow us to benefit from their stories, strengthen our faith through His Book, and make the Qur'an the light of our hearts and the guide for our lives.

آمين.

</p>

`

}


};

const duaContent = document.getElementById("dua-content");

if (duaContent) {

    const duaId = new URLSearchParams(window.location.search).get("id");

    const selectedDua = duas[duaId];

    if (selectedDua) {

        duaContent.innerHTML = `

        <div class="reflection-card">

            <h1>${selectedDua.title}</h1>

            <p class="quran-arabic">
                ${selectedDua.arabic}
            </p>

            <p class="quran-translation">
                "${selectedDua.translation}"
            </p>

            <p class="quran-reference">
                ${selectedDua.reference}
            </p>

            <div class="reflection">
                <h3>🌿 Context</h3>
                <p>${selectedDua.context}</p>
            </div>

            <div class="reflection">
                <h3>✨ Reflection</h3>
                <p>${selectedDua.reflection}</p>
            </div>

            <div class="reflection">
                <h3>🤲 When to Recite</h3>
                <p>${selectedDua.reflectAndMake}</p>
            </div>

        </div>

        `;

    }

};

const prophetContent = document.getElementById("prophetContent");



if (prophetContent) {

    const prophetId = new URLSearchParams(window.location.search).get("id");

    const selectedProphet = prophets[prophetId];
    console.log(prophetId);
console.log(selectedProphet);

    if (selectedProphet) {

        prophetContent.innerHTML = `

        <div class="prophet-container">

            <h1>${selectedProphet.name}</h1>

            <p class="prophet-subtitle">
                ${selectedProphet.subtitle}
            </p>

            <div class="prophet-about">

                <h2>🌿 About</h2>

                <p>${selectedProphet.about}</p>

            </div>
            ${selectedProphet.disclaimer ? `
<div class="disclaimer-box">
    <h2>📖 Disclaimer</h2>
    <p>${selectedProphet.disclaimer}</p>
</div>
` : ""}

            <div class="prophet-story">

                <h2>📖 His Journey</h2>

                ${selectedProphet.story}

            </div>

            <div class="prophet-taddabur">

                <h2>💛 Taddabur</h2>

                ${selectedProphet.taddabur}

            </div>

        </div>

        `;

    }

    

}

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});