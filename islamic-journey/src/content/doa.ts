import type { Kategori } from "./types";

/**
 * Doa harian. Teks Arab hadis mengikuti Hisnul Muslim (Sa'id bin Ali al-Qahthani)
 * dan kitab hadis yang dirujuk. Doa yang berupa ayat Al-Qur'an diambil dari sumber Al-Qur'an.
 */
export const DOA: Kategori[] = [
  {
    id: "tidur",
    title: "Tidur dan bangun",
    items: [
      {
        id: "sebelum-tidur",
        title: "Doa sebelum tidur",
        arab: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا",
        latin: "Bismika Allāhumma amūtu wa aḥyā",
        arti: "Dengan nama-Mu ya Allah, aku mati dan aku hidup.",
        ref: "HR. Al-Bukhari no. 6324",
      },
      {
        id: "bangun-tidur",
        title: "Doa bangun tidur",
        arab: "الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ",
        latin: "Alḥamdu lillāhil-ladzī aḥyānā ba'da mā amātanā wa ilaihin-nusyūr",
        arti: "Segala puji bagi Allah yang menghidupkan kami setelah mematikan kami, dan kepada-Nya kami dibangkitkan.",
        ref: "HR. Al-Bukhari no. 6312",
      },
    ],
  },
  {
    id: "makan",
    title: "Makan dan minum",
    items: [
      {
        id: "sebelum-makan",
        title: "Doa sebelum makan",
        arab: "بِسْمِ اللَّهِ",
        latin: "Bismillāh",
        arti: "Dengan nama Allah.",
        ref: "HR. Abu Dawud no. 3767, At-Tirmidzi no. 1858",
        note: "Bila lupa di awal, ucapkan: بِسْمِ اللَّهِ أَوَّلَهُ وَآخِرَهُ (Bismillāhi awwalahu wa ākhirahu).",
      },
      {
        id: "sesudah-makan",
        title: "Doa sesudah makan",
        arab: "الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ",
        latin: "Alḥamdu lillāhil-ladzī aṭ'amanī hādzā wa razaqanīhi min ghairi ḥaulin minnī wa lā quwwah",
        arti: "Segala puji bagi Allah yang memberiku makanan ini dan merezekikannya kepadaku tanpa daya dan kekuatan dariku.",
        ref: "HR. Abu Dawud no. 4023, At-Tirmidzi no. 3458",
      },
    ],
  },
  {
    id: "rumah",
    title: "Masuk dan keluar rumah",
    items: [
      {
        id: "keluar-rumah",
        title: "Doa keluar rumah",
        arab: "بِسْمِ اللَّهِ تَوَكَّلْتُ عَلَى اللَّهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
        latin: "Bismillāhi tawakkaltu 'alallāh, wa lā ḥaula wa lā quwwata illā billāh",
        arti: "Dengan nama Allah, aku bertawakal kepada Allah. Tiada daya dan kekuatan kecuali dengan pertolongan Allah.",
        ref: "HR. Abu Dawud no. 5095, At-Tirmidzi no. 3426",
      },
      {
        id: "masuk-rumah",
        title: "Doa masuk rumah",
        arab: "بِسْمِ اللَّهِ وَلَجْنَا، وَبِسْمِ اللَّهِ خَرَجْنَا، وَعَلَى اللَّهِ رَبِّنَا تَوَكَّلْنَا",
        latin: "Bismillāhi walajnā, wa bismillāhi kharajnā, wa 'alallāhi rabbinā tawakkalnā",
        arti: "Dengan nama Allah kami masuk, dengan nama Allah kami keluar, dan kepada Allah Tuhan kami, kami bertawakal.",
        ref: "HR. Abu Dawud no. 5096",
        note: "Lalu mengucapkan salam kepada penghuni rumah.",
      },
    ],
  },
  {
    id: "bepergian",
    title: "Bepergian",
    items: [
      {
        id: "naik-kendaraan",
        title: "Doa naik kendaraan",
        quran: { surah: 43, from: 13, to: 14 },
        ref: "QS. Az-Zukhruf 43:13–14; dibaca Nabi ﷺ saat safar (HR. Muslim no. 1342)",
      },
      {
        id: "singgah",
        title: "Doa ketika singgah di suatu tempat",
        arab: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ",
        latin: "A'ūdzu bikalimātillāhit-tāmmāti min syarri mā khalaq",
        arti: "Aku berlindung dengan kalimat-kalimat Allah yang sempurna dari kejahatan makhluk yang Dia ciptakan.",
        ref: "HR. Muslim no. 2708",
      },
    ],
  },
  {
    id: "orang-tua",
    title: "Untuk orang tua",
    items: [
      { id: "rabbirhamhuma", title: "Memohon rahmat untuk orang tua", quran: { surah: 17, from: 24, to: 24 }, ref: "QS. Al-Isra' 17:24" },
      { id: "ampunan-ortu", title: "Memohon ampunan untuk diri dan orang tua", quran: { surah: 71, from: 28, to: 28 }, ref: "QS. Nuh 71:28" },
    ],
  },
  {
    id: "perlindungan",
    title: "Perlindungan",
    items: [
      {
        id: "la-yadhurru",
        title: "Doa perlindungan dari segala bahaya",
        arab: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ",
        latin: "Bismillāhil-ladzī lā yaḍurru ma'asmihī syai'un fil-arḍi wa lā fis-samā', wa huwas-samī'ul-'alīm",
        arti: "Dengan nama Allah yang bersama nama-Nya tidak ada sesuatu pun di bumi dan di langit yang dapat membahayakan. Dialah Yang Maha Mendengar lagi Maha Mengetahui.",
        count: 3,
        ref: "HR. Abu Dawud no. 5088, At-Tirmidzi no. 3388",
      },
    ],
  },
  {
    id: "masjid",
    title: "Masjid dan bersuci",
    items: [
      {
        id: "masuk-masjid",
        title: "Doa masuk masjid",
        arab: "اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ",
        latin: "Allāhummaftaḥ lī abwāba raḥmatik",
        arti: "Ya Allah, bukakanlah untukku pintu-pintu rahmat-Mu.",
        ref: "HR. Muslim no. 713",
      },
      {
        id: "keluar-masjid",
        title: "Doa keluar masjid",
        arab: "اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ",
        latin: "Allāhumma innī as'aluka min faḍlik",
        arti: "Ya Allah, sesungguhnya aku memohon karunia-Mu.",
        ref: "HR. Muslim no. 713",
      },
      {
        id: "masuk-wc",
        title: "Doa masuk kamar mandi",
        arab: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْخُبُثِ وَالْخَبَائِثِ",
        latin: "Allāhumma innī a'ūdzu bika minal-khubutsi wal-khabā'its",
        arti: "Ya Allah, aku berlindung kepada-Mu dari setan laki-laki dan setan perempuan.",
        ref: "HR. Al-Bukhari no. 142, Muslim no. 375",
      },
      {
        id: "keluar-wc",
        title: "Doa keluar kamar mandi",
        arab: "غُفْرَانَكَ",
        latin: "Ghufrānak",
        arti: "Aku memohon ampunan-Mu.",
        ref: "HR. Abu Dawud no. 30, At-Tirmidzi no. 7",
      },
    ],
  },
  {
    id: "lainnya",
    title: "Doa harian lainnya",
    items: [
      { id: "sapu-jagat", title: "Kebaikan dunia dan akhirat", quran: { surah: 2, from: 201, to: 201 }, ref: "QS. Al-Baqarah 2:201" },
      { id: "ilmu", title: "Memohon tambahan ilmu", quran: { surah: 20, from: 114, to: 114 }, ref: "QS. Taha 20:114", note: "Doa ada di bagian akhir ayat." },
      { id: "keteguhan-hati", title: "Keteguhan hati", quran: { surah: 3, from: 8, to: 8 }, ref: "QS. Ali 'Imran 3:8" },
    ],
  },
];
