import "server-only";
import type { Kategori } from "./types";
import { hadith, quran } from "./audit.ts";

/**
 * Doa harian.
 *
 * STATUS: seluruh lafaz Arab, transliterasi, dan terjemahan di berkas ini diketik AI dan
 * BELUM diverifikasi. Teks disimpan hanya sebagai jejak audit dan tidak ditampilkan
 * (lihat src/content/policy.ts). Jangan menyunting atau "memperbaiki" teks ini dengan AI;
 * teks pengganti harus disalin dari edisi sumber oleh peninjau, lalu dicatat di `verification.history`.
 *
 * Doa yang berupa ayat Al-Qur'an (`quran(...)`) mengambil teks dari sumber Al-Qur'an.
 */
const DUA_RIWAYAT = "Dua riwayat dirujuk sekaligus; tetapkan satu riwayat sebagai acuan lafaz dan penomoran.";

export const DOA: Kategori[] = [
  {
    id: "tidur",
    title: "Tidur dan bangun",
    items: [
      hadith({
        id: "sebelum-tidur",
        title: "Doa sebelum tidur",
        arabic: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا",
        transliteration: "Bismika Allāhumma amūtu wa aḥyā",
        translation: "Dengan nama-Mu ya Allah, aku mati dan aku hidup.",
        referenceText: "HR. Al-Bukhari no. 6324",
        sourceCollection: "Shahih al-Bukhari",
        hadithNumber: "6324",
      }),
      hadith({
        id: "bangun-tidur",
        title: "Doa bangun tidur",
        arabic: "الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ",
        transliteration: "Alḥamdu lillāhil-ladzī aḥyānā ba'da mā amātanā wa ilaihin-nusyūr",
        translation: "Segala puji bagi Allah yang menghidupkan kami setelah mematikan kami, dan kepada-Nya kami dibangkitkan.",
        referenceText: "HR. Al-Bukhari no. 6312",
        sourceCollection: "Shahih al-Bukhari",
        hadithNumber: "6312",
      }),
    ],
  },
  {
    id: "makan",
    title: "Makan dan minum",
    items: [
      hadith(
        {
          id: "sebelum-makan",
          title: "Doa sebelum makan",
          arabic: "بِسْمِ اللَّهِ",
          transliteration: "Bismillāh",
          translation: "Dengan nama Allah.",
          referenceText: "HR. Abu Dawud no. 3767, At-Tirmidzi no. 1858",
          sourceCollection: "Sunan Abu Dawud; Jami' at-Tirmidzi",
          hadithNumber: "3767; 1858",
          note: "Bila lupa di awal, ucapkan: بِسْمِ اللَّهِ أَوَّلَهُ وَآخِرَهُ (Bismillāhi awwalahu wa ākhirahu).",
        },
        [DUA_RIWAYAT, "Catatan memuat lafaz Arab kedua tanpa rujukan tersendiri; jadikan bacaan terpisah dengan metadata lengkap."],
      ),
      hadith(
        {
          id: "sesudah-makan",
          title: "Doa sesudah makan",
          arabic: "الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ",
          transliteration: "Alḥamdu lillāhil-ladzī aṭ'amanī hādzā wa razaqanīhi min ghairi ḥaulin minnī wa lā quwwah",
          translation: "Segala puji bagi Allah yang memberiku makanan ini dan merezekikannya kepadaku tanpa daya dan kekuatan dariku.",
          referenceText: "HR. Abu Dawud no. 4023, At-Tirmidzi no. 3458",
          sourceCollection: "Sunan Abu Dawud; Jami' at-Tirmidzi",
          hadithNumber: "4023; 3458",
        },
        [DUA_RIWAYAT],
      ),
    ],
  },
  {
    id: "rumah",
    title: "Masuk dan keluar rumah",
    items: [
      hadith(
        {
          id: "keluar-rumah",
          title: "Doa keluar rumah",
          arabic: "بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
          transliteration: "Bismillāhi tawakkaltu 'alallāh, wa lā ḥaula wa lā quwwata illā billāh",
          translation: "Dengan nama Allah, aku bertawakal kepada Allah. Tiada daya dan kekuatan kecuali dengan pertolongan Allah.",
          referenceText: "HR. Abu Dawud no. 5095, At-Tirmidzi no. 3426",
          sourceCollection: "Sunan Abu Dawud; Jami' at-Tirmidzi",
          hadithNumber: "5095; 3426",
        },
        [DUA_RIWAYAT],
      ),
      hadith({
        id: "masuk-rumah",
        title: "Doa masuk rumah",
        arabic: "بِسْمِ اللَّهِ وَلَجْنَا، وَبِسْمِ اللَّهِ خَرَجْنَا، وَعَلَى اللَّهِ رَبِّنَا تَوَكَّلْنَا",
        transliteration: "Bismillāhi walajnā, wa bismillāhi kharajnā, wa 'alallāhi rabbinā tawakkalnā",
        translation: "Dengan nama Allah kami masuk, dengan nama Allah kami keluar, dan kepada Allah Tuhan kami, kami bertawakal.",
        referenceText: "HR. Abu Dawud no. 5096",
        sourceCollection: "Sunan Abu Dawud",
        hadithNumber: "5096",
        note: "Lalu mengucapkan salam kepada penghuni rumah.",
      }),
    ],
  },
  {
    id: "bepergian",
    title: "Bepergian",
    items: [
      quran(
        {
          id: "naik-kendaraan",
          title: "Doa naik kendaraan",
          quran: { surah: 43, from: 13, to: 14 },
          referenceText: "QS. Az-Zukhruf 43:13–14; dibaca Nabi ﷺ saat safar (HR. Muslim no. 1342)",
        },
        ["Rujukan memuat klaim riwayat (HR. Muslim no. 1342) yang belum diperiksa; klaim ini tidak ditampilkan sampai diverifikasi."],
      ),
      hadith({
        id: "singgah",
        title: "Doa ketika singgah di suatu tempat",
        arabic: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ",
        transliteration: "A'ūdzu bikalimātillāhit-tāmmāti min syarri mā khalaq",
        translation: "Aku berlindung dengan kalimat-kalimat Allah yang sempurna dari kejahatan makhluk yang Dia ciptakan.",
        referenceText: "HR. Muslim no. 2708",
        sourceCollection: "Shahih Muslim",
        hadithNumber: "2708",
      }),
    ],
  },
  {
    id: "orang-tua",
    title: "Untuk orang tua",
    items: [
      quran({ id: "rabbirhamhuma", title: "Memohon rahmat untuk orang tua", quran: { surah: 17, from: 24, to: 24 }, referenceText: "QS. Al-Isra' 17:24" }),
      quran({ id: "ampunan-ortu", title: "Memohon ampunan untuk diri dan orang tua", quran: { surah: 71, from: 28, to: 28 }, referenceText: "QS. Nuh 71:28" }),
    ],
  },
  {
    id: "perlindungan",
    title: "Perlindungan",
    items: [
      hadith(
        {
          id: "la-yadhurru",
          title: "Doa perlindungan dari segala bahaya",
          arabic: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ",
          transliteration: "Bismillāhil-ladzī lā yaḍurru ma'asmihī syai'un fil-arḍi wa lā fis-samā', wa huwas-samī'ul-'alīm",
          translation: "Dengan nama Allah yang bersama nama-Nya tidak ada sesuatu pun di bumi dan di langit yang dapat membahayakan. Dialah Yang Maha Mendengar lagi Maha Mengetahui.",
          repetitionCount: 3,
          referenceText: "HR. Abu Dawud no. 5088, At-Tirmidzi no. 3388",
          sourceCollection: "Sunan Abu Dawud; Jami' at-Tirmidzi",
          hadithNumber: "5088; 3388",
        },
        [DUA_RIWAYAT, "Bacaan yang sama tersimpan dua kali (doa dan dzikir pagi/petang); satukan menjadi satu rekaman agar verifikasi tidak berbeda."],
      ),
    ],
  },
  {
    id: "masjid",
    title: "Masjid dan bersuci",
    items: [
      hadith({
        id: "masuk-masjid",
        title: "Doa masuk masjid",
        arabic: "اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ",
        transliteration: "Allāhummaftaḥ lī abwāba raḥmatik",
        translation: "Ya Allah, bukakanlah untukku pintu-pintu rahmat-Mu.",
        referenceText: "HR. Muslim no. 713",
        sourceCollection: "Shahih Muslim",
        hadithNumber: "713",
      }),
      hadith({
        id: "keluar-masjid",
        title: "Doa keluar masjid",
        arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ",
        transliteration: "Allāhumma innī as'aluka min faḍlik",
        translation: "Ya Allah, sesungguhnya aku memohon karunia-Mu.",
        referenceText: "HR. Muslim no. 713",
        sourceCollection: "Shahih Muslim",
        hadithNumber: "713",
      }),
      hadith(
        {
          id: "masuk-wc",
          title: "Doa masuk kamar mandi",
          arabic: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ",
          transliteration: "Allāhumma innī a'ūdzu bika minal-khubutsi wal-khabā'its",
          translation: "Ya Allah, aku berlindung kepada-Mu dari setan laki-laki dan setan perempuan.",
          referenceText: "HR. Al-Bukhari no. 142, Muslim no. 375",
          sourceCollection: "Shahih al-Bukhari; Shahih Muslim",
          hadithNumber: "142; 375",
        },
        [DUA_RIWAYAT],
      ),
      hadith(
        {
          id: "keluar-wc",
          title: "Doa keluar kamar mandi",
          arabic: "غُفْرَانَكَ",
          transliteration: "Ghufrānak",
          translation: "Aku memohon ampunan-Mu.",
          referenceText: "HR. Abu Dawud no. 30, At-Tirmidzi no. 7",
          sourceCollection: "Sunan Abu Dawud; Jami' at-Tirmidzi",
          hadithNumber: "30; 7",
        },
        [DUA_RIWAYAT],
      ),
    ],
  },
  {
    id: "lainnya",
    title: "Doa harian lainnya",
    items: [
      quran({ id: "sapu-jagat", title: "Kebaikan dunia dan akhirat", quran: { surah: 2, from: 201, to: 201 }, referenceText: "QS. Al-Baqarah 2:201" }),
      quran({ id: "ilmu", title: "Memohon tambahan ilmu", quran: { surah: 20, from: 114, to: 114 }, referenceText: "QS. Taha 20:114", note: "Doa ada di bagian akhir ayat." }),
      quran({ id: "keteguhan-hati", title: "Keteguhan hati", quran: { surah: 3, from: 8, to: 8 }, referenceText: "QS. Ali 'Imran 3:8" }),
    ],
  },
];
