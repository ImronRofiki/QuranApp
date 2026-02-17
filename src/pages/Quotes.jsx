import { useState } from "react";

function Quotes() {
  const quotes = [
    "Allah tidak membebani seseorang melainkan sesuai dengan kesanggupannya.",
    "Sesungguhnya bersama kesulitan ada kemudahan.",
    "Barang siapa bertakwa kepada Allah, niscaya Dia akan mengadakan baginya jalan keluar.",
    "Dan bersabarlah, sesungguhnya Allah beserta orang-orang yang sabar.",
    "Ingatlah, hanya dengan mengingat Allah hati menjadi tenang.",
    // 🌙 Tentang Kehidupan & Kesabaran
    "Sesungguhnya bersama kesulitan ada kemudahan. (QS. Al-Insyirah : 6)",
    "Allah tidak membebani seseorang melainkan sesuai dengan kesanggupannya. (QS. Al-Baqarah: 286)",
    "Maka nikmat Tuhanmu yang manakah yang kamu dustakan? (QS. Ar-Rahman: 13)",
    "Dan bersabarlah, sesungguhnya Allah beserta orang-orang yang sabar. (QS. Al-Anfal: 46)",
    "Janganlah kamu bersikap lemah, dan janganlah pula kamu bersedih hati, padahal kamulah orang-orang yang paling tinggi derajatnya jika kamu beriman. (QS. Ali Imran: 139)",
    "Boleh jadi kamu membenci sesuatu, padahal ia amat baik bagimu, dan boleh jadi kamu menyukai sesuatu, padahal ia amat buruk bagimu. Allah mengetahui, sedang kamu tidak mengetahui. (QS. Al-Baqarah: 216)",
    "Dan hanya kepada Tuhanmulah hendaknya kamu berharap. (QS. Al-Insyirah: 8)",
    "Karena sesungguhnya sesudah kesulitan itu ada kemudahan. (QS. Al-Insyirah: 5)",
    "Dan barang siapa bertakwa kepada Allah, niscaya Dia akan mengadakan baginya jalan keluar. (QS. At-Talaq: 2)",
    "Dan barang siapa bertawakal kepada Allah, niscaya Allah akan mencukupkan keperluannya. (QS. At-Talaq: 3)",
    // 💖 Tentang Cinta & Kasih Sayang
    "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu istri-istri dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya di antaramu rasa kasih dan sayang. (QS. Ar-Rum: 21)",
    "Cintailah kekasihmu sekadarnya saja, siapa tahu nanti akan menjadi musuhmu. Dan bencilah musuhmu sekadarnya saja, siapa tahu nanti akan menjadi kekasihmu. (HR. Tirmidzi)",
    "Kamu tidak akan masuk surga hingga kamu beriman, dan kamu tidak akan beriman hingga kamu saling mencintai. (HR. Muslim)",
    "Orang yang paling sempurna imannya adalah yang paling baik akhlaknya, dan sebaik-baik kalian adalah yang paling baik terhadap istrinya. (HR. Tirmidzi)",
    "Kasih sayanglah kepada siapa pun yang ada di bumi, niscaya engkau akan dikasihi oleh yang ada di langit. (HR. Thabrani)",
    // 🤲 Tentang Doa & Harapan
    "Berdoalah kepada-Ku, niscaya akan Kuperkenankan bagimu. (QS. Al-Mu'min: 60)",
    "Dan Tuhanmu berfirman: 'Berdoalah kepada-Ku, niscaya akan Aku perkenankan bagimu'. (QS. Ghafir: 60)",
    "Doa adalah senjata orang mukmin, tiang agama, dan cahaya langit dan bumi. (HR. Hakim)",
    "Tidak ada yang bisa menolak takdir selain doa. (HR. Tirmidzi)",
    "Sesungguhnya doa seorang muslim untuk saudaranya yang tidak hadir adalah mustajab (dikabulkan). (HR. Muslim)",
    // 🕌 Tentang Sholat & Ibadah
    "Jadikanlah sabar dan shalat sebagai penolongmu. Dan sesungguhnya yang demikian itu sungguh berat, kecuali bagi orang-orang yang khusyu'. (QS. Al-Baqarah: 45)",
    "Sesungguhnya sholat itu mencegah dari perbuatan keji dan mungkar. (QS. Al-Ankabut: 45)",
    "Sholat adalah tiang agama, barang siapa mendirikannya maka sungguh ia telah menegakkan agama, dan barang siapa meninggalkannya maka sungguh ia telah merobohkan agama. (HR. Baihaqi)",
    "Sesungguhnya antara seseorang dengan kesyirikan dan kekafiran adalah meninggalkan sholat. (HR. Muslim)",
    "Duduk seseorang bersama orang shalih lebih baik daripada pahala ibadah setahun. (HR. Thabrani)",
    // 📖 Tentang Al-Qur'an
    "Sebaik-baik kalian adalah yang mempelajari Al-Qur'an dan mengajarkannya. (HR. Bukhari)",
    "Perumpamaan orang mukmin yang membaca Al-Qur'an adalah seperti buah utrujah, baunya harum dan rasanya enak. (HR. Bukhari Muslim)",
    "Bacalah Al-Qur'an, karena sesungguhnya ia akan datang pada hari kiamat sebagai pemberi syafaat bagi pembacanya. (HR. Muslim)",
    "Sesungguhnya Allah mengangkat derajat suatu kaum dengan kitab ini (Al-Qur'an) dan merendahkan yang lain dengannya. (HR. Muslim)",
    "Hiasilah Al-Qur'an dengan suaramu. (HR. Ahmad)",
    // 🌟 Tentang Akhlak & Kebaikan
    "Sesungguhnya aku diutus hanya untuk menyempurnakan akhlak yang mulia. (HR. Ahmad)",
    "Senyummu di hadapan saudaramu adalah sedekah. (HR. Tirmidzi)",
    "Janganlah kamu meremehkan kebaikan sedikit pun, meskipun hanya bertemu saudaramu dengan wajah yang berseri. (HR. Muslim)",
    "Orang mukmin yang paling sempurna imannya adalah yang paling baik akhlaknya. (HR. Abu Daud)",
    "Barang siapa yang beriman kepada Allah dan hari akhir, hendaklah ia berkata baik atau diam. (HR. Bukhari)",
    // 🤝 Tentang Silaturahmi & Persaudaraan
    "Tidak akan masuk surga orang yang memutuskan silaturahmi. (HR. Bukhari)",
    "Perumpamaan orang-orang beriman dalam hal saling mencintai dan mengasihi adalah seperti satu tubuh. (HR. Muslim)",
    "Janganlah kalian saling membenci, saling mendengki, dan saling membelakangi. Jadilah hamba-hamba Allah yang bersaudara. (HR. Muslim)",
    "Seorang mukmin terhadap mukmin yang lain seperti bangunan yang saling menguatkan. (HR. Bukhari)",
    "Tangan di atas lebih baik daripada tangan di bawah. (HR. Bukhari)",
    // 🌅 Tentang Waktu & Kehidupan
    "Demi masa. Sesungguhnya manusia itu benar-benar dalam kerugian, kecuali orang-orang yang beriman dan mengerjakan amal saleh. (QS. Al-Asr: 1-3)",
    "Manfaatkanlah lima perkara sebelum lima perkara: masa mudamu sebelum masa tuamu, sehatmu sebelum sakitmu, kayamu sebelum miskinmu, waktu luangmu sebelum sibukmu, dan hidupmu sebelum matimu. (HR. Hakim)",
    "Dunia adalah ladang akhirat. (Hadits)",
    "Janganlah engkau mencela waktu, karena sesungguhnya Allah adalah pengatur waktu. (HR. Muslim)",
    "Hiduplah engkau sesukamu, karena sesungguhnya engkau akan mati. (HR. Bukhari)",
    // 💎 Tentang Rezeki & Kekayaan
    "Dan tidak ada suatu binatang melata pun di bumi melainkan Allah-lah yang memberi rezekinya. (QS. Hud: 6)",
    "Kekayaan bukanlah dengan banyaknya harta, tetapi kekayaan adalah kaya hati. (HR. Bukhari)",
    "Sesungguhnya Allah Maha Pemberi rezeki, Yang mempunyai Kekuatan lagi sangat kokoh. (QS. Adz-Dzariyat: 58)",
    "Barang siapa bertakwa kepada Allah niscaya Dia akan membukakan jalan keluar baginya, dan memberinya rezeki dari arah yang tidak disangka-sangka. (QS. At-Talaq: 2-3)",
    "Janganlah kamu iri hati terhadap kelebihan yang diberikan Allah kepada sebagian kalian. (QS. An-Nisa: 32)",
    // 🌙 Tentang Malam & Istighfar
    "Mereka sedikit sekali tidur di waktu malam, dan di akhir malam mereka memohon ampun. (QS. Adz-Dzariyat: 17-18)",
    "Sesungguhnya pada malam hari ada suatu saat, tidaklah seorang muslim memohon kebaiban dunia dan akhirat kepada Allah bertepatan dengan saat itu, melainkan Allah akan mengabulkannya. (HR. Muslim)",
    "Rabbana, atina fid-dunya hasanah, wa fil-akhirati hasanah, wa qina 'adzaban-nar. (Ya Tuhan kami, berilah kami kebaikan di dunia dan kebaikan di akhirat, dan lindungilah kami dari siksa neraka)",
    "Astaghfirullahal 'adzim, alladzi la ilaha illa huwal hayyul qayyumu wa atubu ilaih. (Aku memohon ampun kepada Allah Yang Maha Agung, tidak ada Tuhan selain Dia Yang Maha Hidup lagi Maha Berdiri Sendiri, dan aku bertaubat kepada-Nya)",
    "Sesungguhnya orang-orang yang bertakwa apabila mereka dibayang-bayangi pikiran jahat dari setan, mereka pun segera ingat kepada Allah. (QS. Al-A'raf: 201)",
    // 🤲 Kumpulan Doa Pendek
    "Rabbish rahli sadri, wa yassir li amri. (Ya Tuhanku, lapangkanlah dadaku, dan mudahkanlah urusanku)",
    "Hasbunallah wa ni'mal wakil. (Cukuplah Allah menjadi penolong kami, dan Allah sebaik-baik pelindung)",
    "La hawla wa la quwwata illa billah. (Tidak ada daya dan kekuatan kecuali dengan pertolongan Allah)",
    "Inna lillahi wa inna ilaihi raji'un. (Sesungguhnya kami milik Allah dan kepada-Nya kami kembali)",
    "Allahumma inni as'alukal 'afwa wal 'afiyah fid-dunya wal akhirah. (Ya Allah, aku memohon ampunan dan keselamatan di dunia dan akhirat)",
    // 💫 Motivasi Islami
    "Jangan bersedih, sesungguhnya Allah bersama kita. (QS. At-Taubah: 40)",
    "Jika kamu menolong agama Allah, niscaya Dia akan menolongmu dan meneguhkan kedudukanmu. (QS. Muhammad: 7)",
    "Sesungguhnya Allah tidak akan mengubah keadaan suatu kaum hingga mereka mengubah keadaan yang ada pada diri mereka sendiri. (QS. Ar-Ra'd: 11)",
    "Jadilah seperti pohon kurma, tinggi, bermanfaat, dan selalu memberi meski dilempari batu.",
    "Iman itu bukan sekadar angan-angan, tetapi keyakinan yang meresap dalam hati dan dibuktikan dengan amal. (HR. Thabrani)",
    // 🌹 Tentang Ibu & Orang Tua
    "Surga itu di bawah telapak kaki ibu. (HR. Ahmad)",
    "Dan Tuhanmu telah memerintahkan agar kamu jangan menyembah selain Dia dan hendaklah berbuat baik kepada ibu bapak. (QS. Al-Isra: 23)",
    "Ridha Allah tergantung pada ridha orang tua, dan murka Allah tergantung pada murka orang tua. (HR. Tirmidzi)",
    "Seorang laki-laki datang kepada Rasulullah dan berkata, 'Wahai Rasulullah, siapakah orang yang paling berhak aku perlakukan dengan baik?' Beliau menjawab, 'Ibumu, lalu ibumu, lalu ibumu, lalu ayahmu'. (HR. Bukhari)",
    "Janganlah engkau mengatakan 'ah' kepada orang tuamu dan janganlah membentak mereka. (QS. Al-Isra: 23)",
    // 🕊️ Tentang Kematian & Akhirat
    "Perbanyaklah mengingat pemutus kelezatan, yaitu kematian. (HR. Tirmidzi)",
    "Setiap jiwa akan merasakan mati. (QS. Ali Imran: 185)",
    "Orang yang cerdas adalah yang mau mengintrospeksi dirinya dan beramal untuk kehidupan setelah kematian. (HR. Tirmidzi)",
    "Dunia adalah penjara bagi orang mukmin dan surga bagi orang kafir. (HR. Muslim)",
    "Apabila anak Adam meninggal, maka terputuslah amalnya kecuali tiga perkara: sedekah jariyah, ilmu yang bermanfaat, atau anak saleh yang mendoakannya. (HR. Muslim)",
    // 💎 Kata Mutiara Islami
    "Ilmu tanpa amal seperti pohon tanpa buah.",
    "Lebih baik duduk sendiri daripada duduk dengan orang jahat. Dan lebih baik duduk dengan orang baik daripada duduk sendiri.",
    "Hati yang bersih adalah surga di dunia.",
    "Sabar itu seperti nama pahit tapi buahnya manis.",
    "Jangan kau tunda taubatmu, karena kematian bisa datang kapan saja.",
    "Orang yang paling kuat bukanlah yang pandai bergulat, tetapi yang mampu menahan amarahnya. (HR. Bukhari",
    "Bukanlah orang miskin itu yang hanya tidak punya makanan, tetapi orang miskin adalah yang miskin hati.",
    "Senyum adalah sedekah yang paling mudah.",
    "Kebaikan sekecil apa pun akan dibalas, kejahatan sekecil apa pun akan diperhitungkan.",
    "Bersyukur saat diberi, bersabar saat diuji.",
    // 🌙 Doa & Dzikir
    "Subhanallah walhamdulillah wala ilaha illallah wallahu akbar. (Maha Suci Allah, segala puji bagi Allah, tidak ada Tuhan selain Allah, Allah Maha Besar)",
    "Allahumma shalli 'ala Muhammad wa 'ala ali Muhammad. (Ya Allah, limpahkanlah rahmat kepada Nabi Muhammad dan keluarganya)",
    "La ilaha illa anta subhanaka inni kuntu minaz-zalimin. (Tidak ada Tuhan selain Engkau, Maha Suci Engkau, sesungguhnya aku termasuk orang-orang yang zalim) - Doa Nabi Yunus)",
    "Rabbana la tuzigh qulubana ba'da idz hadaitana. (Ya Tuhan kami, janganlah Engkau condongkan hati kami kepada kesesatan setelah Engkau beri petunjuk)",
    "Allahumma inni a'udzu bika minal hammi wal hazan. (Ya Allah, aku berlindung kepada-Mu dari rasa sedih dan gelisah)",
    // 🌟 Penutup
    "Sesungguhnya shalatku, ibadahku, hidupku dan matiku hanyalah untuk Allah, Tuhan semesta alam. (QS. Al-An'am: 162)",
    "Wahai jiwa yang tenang, kembalilah kepada Tuhanmu dengan hati yang ridha dan diridhai. (QS. Al-Fajr: 27-28)",
    "Sesungguhnya Allah dan malaikat-malaikat-Nya bershalawat untuk Nabi. Hai orang-orang yang beriman, bershalawatlah kamu untuk Nabi dan ucapkanlah salam penghormatan kepadanya. (QS. Al-Ahzab: 56)",
    "Barang siapa mengerjakan kebaikan seberat zarrah, niscaya dia akan melihat balasannya. (QS. Az-Zalzalah: 7)",
    "Dan barang siapa mengerjakan kejahatan seberat zarrah, niscaya dia akan melihat balasannya. (QS. Az-Zalzalah: 8)",
    "Sesungguhnya orang-orang yang beriman dan beramal saleh, bagi mereka surga Firdaus menjadi tempat tinggal. (QS. Al-Kahfi: 107)",
    "Dan mintalah pertolongan dengan sabar dan shalat. Dan sesungguhnya yang demikian itu sungguh berat, kecuali bagi orang-orang yang khusyu. (QS. Al-Baqarah: 45)",
    "Janganlah kamu berputus asa dari rahmat Allah. Sesungguhnya tiada berputus asa dari rahmat Allah, melainkan kaum yang kafir. (QS. Yusuf: 87)",
    "Sesungguhnya Allah menyukai orang-orang yang bertaubat dan menyukai orang-orang yang mensucikan diri. (QS. Al-Baqarah: 222)",
    "Ya Allah, sesungguhnya Engkau Maha Pemaaf dan menyukai maaf, maka maafkanlah aku. (HR. Tirmidzi)",
    // 🌟 Tentang Keikhlasan
    "Sesungguhnya amal itu tergantung niatnya, dan setiap orang hanya mendapatkan sesuai niatnya. (HR. Bukhari & Muslim)",
    "Allah tidak melihat rupa dan harta kalian, tetapi Allah melihat hati dan amal kalian. (HR. Muslim)",
    "Ikhlaslah dalam beramal, karena Allah hanya menerima amal yang ikhlas karena-Nya.",
    "Sedekah yang paling utama adalah yang diberikan dengan hati yang ikhlas, meskipun hanya seteguk air.",
    "Janganlah engkau merusak amalmu dengan riya', seperti orang yang bersedekah karena ingin dipuji manusia.",
    // 🤲 Tentang Taubat
    "Setiap anak Adam pernah berbuat salah, dan sebaik-baik orang yang bersalah adalah yang segera bertaubat. (HR. Tirmidzi)",
    "Sesungguhnya Allah membentangkan tangan-Nya di malam hari untuk menerima taubat orang yang berbuat dosa di siang hari. (HR. Muslim)",
    "Wahai manusia, bertaubatlah kepada Allah, sungguh aku bertaubat kepada-Nya seratus kali dalam sehari. (HR. Muslim)",
    "Allah lebih bergembira dengan taubat hamba-Nya daripada kegembiraan seseorang yang menemukan untanya yang hilang di padang pasir. (HR. Bukhari)",
    "Taubat itu tidak diterima jika dilakukan saat nyawa sudah di tenggorokan atau saat matahari terbit dari barat.",
    // 💎 Tentang Ilmu
    "Barang siapa menempuh jalan untuk mencari ilmu, maka Allah akan memudahkan baginya jalan ke surga. (HR. Muslim)",
    "Tuntutlah ilmu dari buaian hingga liang lahat.",
    "Ulama adalah pewaris para nabi. (HR. Abu Daud, Tirmidzi)",
    "Satu jam belajar lebih baik daripada shalat malam setahun. (HR. Ibnu Abdil Barr)",
    "Janganlah kalian mencari ilmu untuk berbangga-banggaan, karena itu akan menjerumuskan ke neraka.",
    // 🕊️ Tentang Lidah & Perkataan
    "Barang siapa beriman kepada Allah dan hari akhir, hendaklah ia berkata baik atau diam. (HR. Bukhari)",
    "Keselamatan manusia tergantung pada kemampuannya menjaga lidah. (HR. Bukhari)",
    "Sesungguhnya seorang hamba mengucapkan kalimat tanpa dipikir, yang menyebabkan ia tergelincir ke neraka lebih jauh daripada jarak antara timur dan barat. (HR. Bukhari)",
    "Ghibah (menggunjing) itu lebih kejam daripada zina. (HR. Al-Baihaqi)",
    "Janganlah engkau menjadi pendusta dengan mengatakan 'kami berbuka puasa' padahal tidak.",
    // 🌹 Tentang Keluarga
    "Sebaik-baik kalian adalah yang paling baik terhadap keluarganya, dan aku adalah yang paling baik terhadap keluargaku. (HR. Tirmidzi)",
    "Dunia adalah perhiasan, dan sebaik-baik perhiasan dunia adalah wanita shalihah. (HR. Muslim)",
    "Saling memberi hadiahlah kalian, niscaya kalian akan saling mencintai. (HR. Bukhari)",
    "Janganlah engkau menikahi wanita hanya karena kecantikannya, karena bisa jadi kecantikan itu membinasakan. Dan janganlah menikah karena hartanya, karena bisa jadi harta itu membuatnya sombong.",
    "Cukuplah seseorang dikatakan baik jika ia sibuk memperbaiki diri sendiri daripada mencari-cari aib orang lain.",
    // 💫 Tentang Kehidupan Dunia
    "Jadilah engkau di dunia seperti orang asing atau seorang pengembara. (HR. Bukhari)",
    "Dunia adalah perniagaan, maka belilah akhiratmu dengan dunia. Jangan kau beli dunia dengan akhiratmu.",
    "Apa yang ada di sisiku akan lenyap, apa yang ada di sisi Allah akan kekal. (QS. An-Nahl: 96)",
    "Kehidupan dunia hanyalah kesenangan yang memperdaya. (QS. Ali Imran: 185)",
    "Perumpamaan kehidupan dunia ini seperti air hujan yang Kami turunkan dari langit, lalu tumbuhlah tanaman-tanaman bumi yang subur, kemudian menjadi kering dan diterbangkan angin. (QS. Al-Kahfi: 45)",
    // 🌙 Tentang Malam Lailatul Qadar
    "Lailatul Qadar lebih baik daripada seribu bulan. (QS. Al-Qadr: 3)",
    "Barang siapa menghidupkan malam Lailatul Qadar dengan iman dan harapan pahala, maka diampuni dosa-dosanya yang telah lalu. (HR. Bukhari)",
    "Carilah Lailatul Qadar di sepuluh malam terakhir Ramadan, terutama di malam-malam ganjil.",
    "Ya Allah, sesungguhnya Engkau Maha Pemaaf dan menyukai maaf, maka maafkanlah aku. (Doa malam Lailatul Qadar)",
    // 🤝 Tentang Tetangga
    "Barang siapa beriman kepada Allah dan hari akhir, hendaklah ia memuliakan tetangganya. (HR. Bukhari)",
    "Jibril terus mewasiatkan kepadaku tentang tetangga, sampai-sampai aku mengira tetangga akan mewarisi. (HR. Bukhari)",
    "Tidak beriman seseorang yang kenyang sementara tetangganya kelaparan. (HR. Al-Bazzar)",
    "Sebaik-baik teman di sisi Allah adalah yang terbaik terhadap temannya. Dan sebaik-baik tetangga adalah yang terbaik terhadap tetangganya. (HR. Tirmidzi)",
    // 💖 Tentang Cinta karena Allah
    "Tujuh golongan yang akan dinaungi Allah di hari yang tidak ada naungan selain naungan-Nya, di antaranya dua orang yang saling mencintai karena Allah. (HR. Bukhari)",
    "Seseorang akan bersama dengan orang yang dicintainya. (HR. Bukhari)",
    "Cintailah kekasihmu dengan biasa saja, siapa tahu suatu hari ia akan menjadi musuhmu. Dan bencilah musuhmu dengan biasa saja, siapa tahu suatu hari ia akan menjadi kekasihmu.",
    "Seorang mukmin itu cermin bagi mukmin lainnya. Jika melihat aib, ia segera memperbaikinya.",
    // 🕌 Tentang Masjid
    "Barang siapa membangun masjid karena Allah, maka Allah akan membangunkan baginya rumah di surga. (HR. Bukhari)",
    "Masjid adalah rumah orang bertakwa.",
    "Janganlah kalian mencegah wanita-wanita untuk pergi ke masjid, tetapi rumah mereka lebih baik bagi mereka. (HR. Abu Daud)",
    "Sesungguhnya masjid-masjid itu milik Allah, maka janganlah kamu menyembah seseorang pun di dalamnya. (QS. Al-Jin: 18)",
    // 🌅 Tentang Pagi dan Petang
    "Barang siapa mengucapkan di pagi hari: 'Bismillahilladzi la yadurru...', maka tidak ada yang membahayakannya hingga petang.",
    "Di setiap pagi, kedua lutut manusia bersaksi, 'Wahai manusia, gunakanlah aku untuk amal baik, karena aku adalah saksi bagimu di hari kiamat.'",
    "Ya Allah, berkatilah umatku di waktu paginya. (HR. Abu Daud)",
    "Tidaklah suatu kaum duduk berdzikir kepada Allah di pagi hari, melainkan mereka akan dikelilingi malaikat dan diliputi rahmat. (HR. Muslim)",
    // 🌸 Tentang Sabar dan Syukur
    "Sungguh menakjubkan urusan orang mukmin, semuanya baik. Jika mendapat nikmat ia bersyukur, itu baik baginya. Jika ditimpa musibah ia bersabar, itu juga baik baginya. (HR. Muslim)",
    "Sabar itu cahaya. (HR. Muslim)",
    "Sesungguhnya pahala orang yang sabar akan disempurnakan tanpa batas. (QS. Az-Zumar: 10)",
    "Syukur atas nikmat akan mendatangkan tambahan nikmat. Bersabarlah, karena setelah kesulitan pasti ada kemudahan.",
    // 💎 Tentang Jujur
    "Sesungguhnya kejujuran membawa kepada kebaikan, dan kebaikan membawa ke surga. (HR. Bukhari)",
    "Jauhilah dusta, karena dusta membawa kepada kejahatan, dan kejahatan membawa ke neraka. (HR. Bukhari)",
    "Tanda orang munafik itu tiga: jika bicara dusta, jika berjanji ingkar, jika dipercaya khianat. (HR. Bukhari)",
    "Jujurlah, meskipun kejujuran itu pahit.",
    // 🌙 Tentang Ramadhan
    "Barang siapa berpuasa Ramadhan dengan iman dan harapan pahala, maka diampuni dosa-dosanya yang telah lalu. (HR. Bukhari)",
    "Puasa adalah perisai dari api neraka.",
    "Di surga ada pintu yang disebut Ar-Rayyan, hanya orang yang berpuasa yang masuk melaluinya. (HR. Bukhari)",
    "Bau mulut orang yang berpuasa lebih wangi di sisi Allah daripada minyak kasturi. (HR. Bukhari)",
    // 🤲 Doa-doa Pilihan
    "Rabbana hablana min azwajina wa dzurriyatina qurrata a'yun. (Ya Tuhan, anugerahkanlah pasangan dan keturunan yang menyejukkan hati)",
    "Allahumma inni as'aluka hubbaka wa hubba man yuhibbuka. (Ya Allah, aku memohon cinta-Mu dan cinta orang yang mencintai-Mu)",
    "Rabbij'alni muqimash shalati wa min dzurriyati. (Ya Tuhanku, jadikanlah aku dan keturunanku orang yang tegak mendirikan shalat)",
    "Allahumma inni a'udzu bika minal Jubni wal bukhl. (Ya Allah, aku berlindung dari sifat pengecut dan kikir)",
    // 🌟 Penutup dengan Nasihat
    "Perbaiki hubunganmu dengan Allah, maka Allah akan memperbaiki hubunganmu dengan manusia.",
    "Jangan tinggalkan shalat karena urusan dunia, karena dunia tidak akan lari. Tapi ajal bisa menjemput kapan saja.",
    "Hidup ini singkat, jangan dipersingkat dengan maksiat. Hidup ini sempit, jangan dipersempit dengan dosa.",
    "Jadilah seperti lebah: makan yang baik, menghasilkan yang baik, dan tidak pernah merusak.",
    "Bukan kesalahan terbesar jika jatuh, tapi kesalahan terbesar adalah jika jatuh dan tidak mau bangkit lagi.",
    "Jangan bandingkan hidupmu dengan orang lain, karena kamu tidak tahu perjuangan di balik senyum mereka.",
    "Terkadang Allah tidak memberi apa yang kita minta, tapi memberi apa yang kita butuhkan.",
    "Jika Allah menjadikanmu mudah berbuat baik, itu tanda Dia meridaimu.",
    "Jangan tunda taubat, jangan tunda shalat, karena kematian tidak pernah menunda kedatangannya.",
    "Dunia hanya persinggahan, akhirat adalah tujuan. Bekalilah perjalananmu dengan amal shalih.",
    // Tambahan 5 quotes motivasi
    "Sesungguhnya Allah tidak akan menyia-nyiakan pahala orang-orang yang berbuat baik. (QS. At-Taubah: 120)",
    "Dan janganlah kamu berputus asa dari rahmat Allah. (QS. Yusuf: 87)",
    "Jika kamu bersyukur, pasti Aku akan menambah nikmat kepadamu. (QS. Ibrahim: 7)",
    "Sesungguhnya Allah bersama orang-orang yang bertakwa dan orang-orang yang berbuat kebaikan. (QS. An-Nahl: 128)",
    "Tidak ada kebaikan pada diri seseorang yang tidak mau belajar dan tidak mau mengajar.",
  ];

  const [currentQuote, setCurrentQuote] = useState("");
  const [loading, setLoading] = useState(false);

  const generateQuote = () => {
    setLoading(true);

    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * quotes.length);
      setCurrentQuote(quotes[randomIndex]);
      setLoading(false);
    }, 1200);
  };

  return (
    <div className="quotes-page">
      <div className="quote-box">
        {loading ? (
          <div className="loader"></div>
        ) : (
          <p className="fade-text">
            {currentQuote ||
              "Klik tombol di bawah untuk mendapatkan quotes Islami ✨"}
          </p>
        )}
      </div>

      <button className="quote-btn" onClick={generateQuote}>
        ✨ Tampilkan Quotes
      </button>
    </div>
  );
}

export default Quotes;
