import type { Bacaan, Kategori } from "./types";

const istighfar3: Bacaan = {
  id: "istighfar",
  title: "Istighfar",
  arab: "أَسْتَغْفِرُ اللَّهَ",
  latin: "Astaghfirullāh",
  arti: "Aku memohon ampunan kepada Allah.",
  count: 3,
  ref: "HR. Muslim no. 591",
};

const laYadhurru: Bacaan = {
  id: "la-yadhurru",
  title: "Perlindungan dari bahaya",
  arab: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ",
  latin: "Bismillāhil-ladzī lā yaḍurru ma'asmihī syai'un fil-arḍi wa lā fis-samā', wa huwas-samī'ul-'alīm",
  arti: "Dengan nama Allah yang bersama nama-Nya tidak ada sesuatu pun di bumi dan di langit yang dapat membahayakan. Dialah Yang Maha Mendengar lagi Maha Mengetahui.",
  count: 3,
  ref: "HR. Abu Dawud no. 5088, At-Tirmidzi no. 3388",
};

const sayyidulIstighfar: Bacaan = {
  id: "sayyidul-istighfar",
  title: "Sayyidul istighfar",
  arab: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي، فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ",
  latin: "Allāhumma anta rabbī lā ilāha illā anta, khalaqtanī wa ana 'abduka, wa ana 'alā 'ahdika wa wa'dika mastaṭa'tu, a'ūdzu bika min syarri mā ṣana'tu, abū'u laka bini'matika 'alayya, wa abū'u bidzambī faghfir lī, fa innahu lā yaghfirudz-dzunūba illā anta",
  arti: "Ya Allah, Engkau Tuhanku, tiada tuhan selain Engkau. Engkau menciptakanku dan aku hamba-Mu. Aku berada di atas perjanjian dan janji-Mu semampuku. Aku berlindung kepada-Mu dari keburukan perbuatanku. Aku mengakui nikmat-Mu atasku dan mengakui dosaku, maka ampunilah aku. Sesungguhnya tiada yang mengampuni dosa selain Engkau.",
  count: 1,
  ref: "HR. Al-Bukhari no. 6306",
};

const radhitu: Bacaan = {
  id: "radhitu",
  title: "Rida kepada Allah, Islam, dan Nabi ﷺ",
  arab: "رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا",
  latin: "Raḍītu billāhi rabbā, wa bil-islāmi dīnā, wa bi Muḥammadin ṣallallāhu 'alaihi wa sallama nabiyyā",
  arti: "Aku rida Allah sebagai Tuhan, Islam sebagai agama, dan Muhammad ﷺ sebagai nabi.",
  count: 3,
  ref: "HR. Abu Dawud no. 5072",
};

const tasbihBihamdihi: Bacaan = {
  id: "subhanallah-wabihamdihi",
  title: "Tasbih dan tahmid",
  arab: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",
  latin: "Subḥānallāhi wa biḥamdih",
  arti: "Mahasuci Allah dan dengan memuji-Nya.",
  count: 100,
  ref: "HR. Muslim no. 2692",
};

const ayatKursi: Bacaan = { id: "ayat-kursi", title: "Ayat Kursi", quran: { surah: 2, from: 255, to: 255 }, count: 1, ref: "QS. Al-Baqarah 2:255" };
const muawwidzat: Bacaan[] = [
  { id: "al-ikhlas", title: "Surah Al-Ikhlas", quran: { surah: 112, from: 1, to: 4 }, count: 3, ref: "QS. Al-Ikhlas; anjuran: HR. Abu Dawud no. 5082" },
  { id: "al-falaq", title: "Surah Al-Falaq", quran: { surah: 113, from: 1, to: 5 }, count: 3, ref: "QS. Al-Falaq; anjuran: HR. Abu Dawud no. 5082" },
  { id: "an-nas", title: "Surah An-Nas", quran: { surah: 114, from: 1, to: 6 }, count: 3, ref: "QS. An-Nas; anjuran: HR. Abu Dawud no. 5082" },
];

export const DZIKIR: Kategori[] = [
  {
    id: "pagi",
    title: "Dzikir pagi",
    items: [
      ayatKursi,
      ...muawwidzat,
      {
        id: "bika-asbahna",
        title: "Dengan-Mu kami memasuki pagi",
        arab: "اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ",
        latin: "Allāhumma bika aṣbaḥnā, wa bika amsainā, wa bika naḥyā, wa bika namūtu, wa ilaikan-nusyūr",
        arti: "Ya Allah, dengan-Mu kami memasuki pagi dan petang, dengan-Mu kami hidup dan mati, dan kepada-Mu kami dibangkitkan.",
        count: 1,
        ref: "HR. At-Tirmidzi no. 3391",
      },
      sayyidulIstighfar,
      radhitu,
      laYadhurru,
      tasbihBihamdihi,
    ],
  },
  {
    id: "petang",
    title: "Dzikir petang",
    items: [
      ayatKursi,
      ...muawwidzat,
      {
        id: "bika-amsaina",
        title: "Dengan-Mu kami memasuki petang",
        arab: "اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ",
        latin: "Allāhumma bika amsainā, wa bika aṣbaḥnā, wa bika naḥyā, wa bika namūtu, wa ilaikal-maṣīr",
        arti: "Ya Allah, dengan-Mu kami memasuki petang dan pagi, dengan-Mu kami hidup dan mati, dan kepada-Mu tempat kembali.",
        count: 1,
        ref: "HR. At-Tirmidzi no. 3391",
      },
      sayyidulIstighfar,
      radhitu,
      laYadhurru,
      tasbihBihamdihi,
    ],
  },
  {
    id: "setelah-salat",
    title: "Dzikir setelah salat",
    items: [
      istighfar3,
      {
        id: "antas-salam",
        title: "Engkaulah As-Salam",
        arab: "اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ",
        latin: "Allāhumma antas-salām wa minkas-salām, tabārakta yā dzal-jalāli wal-ikrām",
        arti: "Ya Allah, Engkaulah As-Salam, dari-Mu keselamatan. Mahaberkah Engkau, wahai Pemilik keagungan dan kemuliaan.",
        count: 1,
        ref: "HR. Muslim no. 591",
      },
      ayatKursi,
      { id: "tasbih-33", title: "Tasbih", arab: "سُبْحَانَ اللَّهِ", latin: "Subḥānallāh", arti: "Mahasuci Allah.", count: 33, ref: "HR. Muslim no. 597" },
      { id: "tahmid-33", title: "Tahmid", arab: "الْحَمْدُ لِلَّهِ", latin: "Alḥamdulillāh", arti: "Segala puji bagi Allah.", count: 33, ref: "HR. Muslim no. 597" },
      { id: "takbir-33", title: "Takbir", arab: "اللَّهُ أَكْبَرُ", latin: "Allāhu akbar", arti: "Allah Mahabesar.", count: 33, ref: "HR. Muslim no. 597" },
      {
        id: "tahlil-penutup",
        title: "Penyempurna seratus",
        arab: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
        latin: "Lā ilāha illallāhu waḥdahū lā syarīka lah, lahul-mulku wa lahul-ḥamdu, wa huwa 'alā kulli syai'in qadīr",
        arti: "Tiada tuhan selain Allah semata, tiada sekutu bagi-Nya. Milik-Nya kerajaan dan pujian, dan Dia Mahakuasa atas segala sesuatu.",
        count: 1,
        ref: "HR. Muslim no. 597",
      },
    ],
  },
];

/** Pilihan cepat untuk tasbih digital. */
export const TASBIH_PRESETS = [
  { label: "Subhanallah", target: 33 },
  { label: "Alhamdulillah", target: 33 },
  { label: "Allahu akbar", target: 33 },
  { label: "Astaghfirullah", target: 100 },
  { label: "La ilaha illallah", target: 100 },
  { label: "Shalawat", target: 100 },
];
