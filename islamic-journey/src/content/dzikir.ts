import "server-only";
import type { Bacaan, Kategori } from "./types";
import { hadith, quran } from "./audit.ts";

/**
 * Dzikir pagi, petang, dan setelah salat.
 *
 * STATUS: seluruh lafaz Arab, transliterasi, dan terjemahan di berkas ini diketik AI dan
 * BELUM diverifikasi. Teks disimpan hanya sebagai jejak audit dan tidak ditampilkan
 * (lihat src/content/policy.ts). Teks pengganti harus disalin dari edisi sumber oleh peninjau.
 */
const DUA_RIWAYAT = "Dua riwayat dirujuk sekaligus; tetapkan satu riwayat sebagai acuan lafaz dan penomoran.";

const istighfar3: Bacaan = hadith({
  id: "istighfar",
  title: "Istighfar",
  arabic: "أَسْتَغْفِرُ اللَّهَ",
  transliteration: "Astaghfirullāh",
  translation: "Aku memohon ampunan kepada Allah.",
  repetitionCount: 3,
  referenceText: "HR. Muslim no. 591",
  sourceCollection: "Shahih Muslim",
  hadithNumber: "591",
});

const laYadhurru: Bacaan = hadith(
  {
    id: "la-yadhurru",
    title: "Perlindungan dari bahaya",
    arabic: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ",
    transliteration: "Bismillāhil-ladzī lā yaḍurru ma'asmihī syai'un fil-arḍi wa lā fis-samā', wa huwas-samī'ul-'alīm",
    translation: "Dengan nama Allah yang bersama nama-Nya tidak ada sesuatu pun di bumi dan di langit yang dapat membahayakan. Dialah Yang Maha Mendengar lagi Maha Mengetahui.",
    repetitionCount: 3,
    referenceText: "HR. Abu Dawud no. 5088, At-Tirmidzi no. 3388",
    sourceCollection: "Sunan Abu Dawud; Jami' at-Tirmidzi",
    hadithNumber: "5088; 3388",
  },
  [DUA_RIWAYAT, "Bacaan yang sama tersimpan dua kali (doa dan dzikir pagi/petang); satukan menjadi satu rekaman agar verifikasi tidak berbeda."],
);

const sayyidulIstighfar: Bacaan = hadith({
  id: "sayyidul-istighfar",
  title: "Sayyidul istighfar",
  arabic: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي، فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ",
  transliteration: "Allāhumma anta rabbī lā ilāha illā anta, khalaqtanī wa ana 'abduka, wa ana 'alā 'ahdika wa wa'dika mastaṭa'tu, a'ūdzu bika min syarri mā ṣana'tu, abū'u laka bini'matika 'alayya, wa abū'u bidzambī faghfir lī, fa innahu lā yaghfirudz-dzunūba illā anta",
  translation: "Ya Allah, Engkau Tuhanku, tiada tuhan selain Engkau. Engkau menciptakanku dan aku hamba-Mu. Aku berada di atas perjanjian dan janji-Mu semampuku. Aku berlindung kepada-Mu dari keburukan perbuatanku. Aku mengakui nikmat-Mu atasku dan mengakui dosaku, maka ampunilah aku. Sesungguhnya tiada yang mengampuni dosa selain Engkau.",
  repetitionCount: 1,
  referenceText: "HR. Al-Bukhari no. 6306",
  sourceCollection: "Shahih al-Bukhari",
  hadithNumber: "6306",
});

const radhitu: Bacaan = hadith({
  id: "radhitu",
  title: "Rida kepada Allah, Islam, dan Nabi ﷺ",
  arabic: "رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا",
  transliteration: "Raḍītu billāhi rabbā, wa bil-islāmi dīnā, wa bi Muḥammadin ṣallallāhu 'alaihi wa sallama nabiyyā",
  translation: "Aku rida Allah sebagai Tuhan, Islam sebagai agama, dan Muhammad ﷺ sebagai nabi.",
  repetitionCount: 3,
  referenceText: "HR. Abu Dawud no. 5072",
  sourceCollection: "Sunan Abu Dawud",
  hadithNumber: "5072",
});

const tasbihBihamdihi: Bacaan = hadith({
  id: "subhanallah-wabihamdihi",
  title: "Tasbih dan tahmid",
  arabic: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",
  transliteration: "Subḥānallāhi wa biḥamdih",
  translation: "Mahasuci Allah dan dengan memuji-Nya.",
  repetitionCount: 100,
  referenceText: "HR. Muslim no. 2692",
  sourceCollection: "Shahih Muslim",
  hadithNumber: "2692",
});

const ayatKursi: Bacaan = quran({ id: "ayat-kursi", title: "Ayat Kursi", quran: { surah: 2, from: 255, to: 255 }, repetitionCount: 1, referenceText: "QS. Al-Baqarah 2:255" });
const ANJURAN_MUAWWIDZAT = "Rujukan memuat klaim anjuran dan jumlah pengulangan (HR. Abu Dawud no. 5082) yang belum diperiksa; klaim ini tidak ditampilkan sampai diverifikasi.";
const muawwidzat: Bacaan[] = [
  quran({ id: "al-ikhlas", title: "Surah Al-Ikhlas", quran: { surah: 112, from: 1, to: 4 }, repetitionCount: 3, referenceText: "QS. Al-Ikhlas; anjuran: HR. Abu Dawud no. 5082" }, [ANJURAN_MUAWWIDZAT]),
  quran({ id: "al-falaq", title: "Surah Al-Falaq", quran: { surah: 113, from: 1, to: 5 }, repetitionCount: 3, referenceText: "QS. Al-Falaq; anjuran: HR. Abu Dawud no. 5082" }, [ANJURAN_MUAWWIDZAT]),
  quran({ id: "an-nas", title: "Surah An-Nas", quran: { surah: 114, from: 1, to: 6 }, repetitionCount: 3, referenceText: "QS. An-Nas; anjuran: HR. Abu Dawud no. 5082" }, [ANJURAN_MUAWWIDZAT]),
];

const SATU_NOMOR = "Bacaan pagi dan petang yang lafaznya berbeda merujuk nomor hadis yang sama; pastikan lafaz masing-masing sesuai riwayat.";

export const DZIKIR: Kategori[] = [
  {
    id: "pagi",
    title: "Dzikir pagi",
    items: [
      ayatKursi,
      ...muawwidzat,
      hadith(
        {
          id: "bika-asbahna",
          title: "Dengan-Mu kami memasuki pagi",
          arabic: "اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ",
          transliteration: "Allāhumma bika aṣbaḥnā, wa bika amsainā, wa bika naḥyā, wa bika namūtu, wa ilaikan-nusyūr",
          translation: "Ya Allah, dengan-Mu kami memasuki pagi dan petang, dengan-Mu kami hidup dan mati, dan kepada-Mu kami dibangkitkan.",
          repetitionCount: 1,
          referenceText: "HR. At-Tirmidzi no. 3391",
          sourceCollection: "Jami' at-Tirmidzi",
          hadithNumber: "3391",
        },
        [SATU_NOMOR],
      ),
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
      hadith(
        {
          id: "bika-amsaina",
          title: "Dengan-Mu kami memasuki petang",
          arabic: "اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ",
          transliteration: "Allāhumma bika amsainā, wa bika aṣbaḥnā, wa bika naḥyā, wa bika namūtu, wa ilaikal-maṣīr",
          translation: "Ya Allah, dengan-Mu kami memasuki petang dan pagi, dengan-Mu kami hidup dan mati, dan kepada-Mu tempat kembali.",
          repetitionCount: 1,
          referenceText: "HR. At-Tirmidzi no. 3391",
          sourceCollection: "Jami' at-Tirmidzi",
          hadithNumber: "3391",
        },
        [SATU_NOMOR],
      ),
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
      hadith({
        id: "antas-salam",
        title: "Engkaulah As-Salam",
        arabic: "اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ، تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ",
        transliteration: "Allāhumma antas-salām wa minkas-salām, tabārakta yā dzal-jalāli wal-ikrām",
        translation: "Ya Allah, Engkaulah As-Salam, dari-Mu keselamatan. Mahaberkah Engkau, wahai Pemilik keagungan dan kemuliaan.",
        repetitionCount: 1,
        referenceText: "HR. Muslim no. 591",
        sourceCollection: "Shahih Muslim",
        hadithNumber: "591",
      }),
      ayatKursi,
      hadith({ id: "tasbih-33", title: "Tasbih", arabic: "سُبْحَانَ اللَّهِ", transliteration: "Subḥānallāh", translation: "Mahasuci Allah.", repetitionCount: 33, referenceText: "HR. Muslim no. 597", sourceCollection: "Shahih Muslim", hadithNumber: "597" }),
      hadith({ id: "tahmid-33", title: "Tahmid", arabic: "الْحَمْدُ لِلَّهِ", transliteration: "Alḥamdulillāh", translation: "Segala puji bagi Allah.", repetitionCount: 33, referenceText: "HR. Muslim no. 597", sourceCollection: "Shahih Muslim", hadithNumber: "597" }),
      hadith({ id: "takbir-33", title: "Takbir", arabic: "اللَّهُ أَكْبَرُ", transliteration: "Allāhu akbar", translation: "Allah Mahabesar.", repetitionCount: 33, referenceText: "HR. Muslim no. 597", sourceCollection: "Shahih Muslim", hadithNumber: "597" }),
      hadith({
        id: "tahlil-penutup",
        title: "Penyempurna seratus",
        arabic: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ، وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
        transliteration: "Lā ilāha illallāhu waḥdahū lā syarīka lah, lahul-mulku wa lahul-ḥamdu, wa huwa 'alā kulli syai'in qadīr",
        translation: "Tiada tuhan selain Allah semata, tiada sekutu bagi-Nya. Milik-Nya kerajaan dan pujian, dan Dia Mahakuasa atas segala sesuatu.",
        repetitionCount: 1,
        referenceText: "HR. Muslim no. 597",
        sourceCollection: "Shahih Muslim",
        hadithNumber: "597",
      }),
    ],
  },
];
