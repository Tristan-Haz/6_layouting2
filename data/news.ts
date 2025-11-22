export interface NewsItems {
    id: number;
    title: string;
    thumbnail: string;
    image: string;
    date: string;
    description: string;
    news: string;
}

export const arrayNews: NewsItems[] = [
    {
        id: 1,
        title: "Australia dan Indonesia Tandatangani Traktat Keamanan Bersejarah",
        thumbnail: "../img/News1.png",
        image: "../img/News1Full.png",
        date: "11-11-2025",
        description: "Hubungan bilateral Australia–Indonesia meningkat dengan ditandatanganinya traktat keamanan strategis.",
        news: "Kedua negara sepakat memperkuat kerja sama di bidang pertahanan, intelijen, dan keamanan maritim. Traktat ini menegaskan pentingnya stabilitas kawasan Indo-Pasifik di tengah meningkatnya ketegangan global.",
    },
    {
        id: 4,
        title: "Indonesia Perkuat Integritas Pasar Karbon Global Lewat Kolaborasi Internasional",
        thumbnail: "../img/News4.png",
        image: "../img/News4Full.png",
        date: "10-11-2025",
        description: "Indonesia menegaskan integritas pasar karbon melalui kolaborasi global yang transparan.",
        news: "Kementerian LHK menandatangani kesepakatan kerja sama dengan beberapa negara untuk mengembangkan sistem MRV (Measurement, Reporting, Verification) sesuai standar internasional, demi memastikan pasar karbon bebas manipulasi data.",
    },
    {
        id: 2,
        title: "Indonesia Bangun 100 Gudang Baru untuk Serap Panen Padi dan Jagung",
        thumbnail: "../img/News2.png",
        image: "../img/News2Full.png",
        date: "9-11-2025",
        description: "Pemerintah memperkuat ketahanan pangan nasional lewat pembangunan gudang modern di berbagai provinsi.",
        news: "Sebanyak 100 gudang akan dibangun oleh Perum Bulog di seluruh Indonesia untuk menampung hasil panen padi dan jagung. Langkah ini bertujuan menjaga harga agar tetap stabil dan menekan impor bahan pangan.",
    },
    {
        id: 3,
        title: "Indonesia Siap Menjadi “Green Bridge” Dunia Lewat Pasar Karbon di COP30",
        thumbnail: "../img/News3.png",
        image: "../img/News3Full.png",
        date: "8-11-2025",
        description: "Indonesia mengambil posisi strategis dalam mendukung perdagangan karbon global yang berkelanjutan.",
        news: "Dalam forum COP30 di Brasil, Indonesia menegaskan perannya sebagai “jembatan hijau” dengan memperkuat regulasi perdagangan karbon dan memperluas kolaborasi lingkungan dengan negara maju.",
    },
    {
        id: 5,
        title: "Indonesia Akan Terapkan Campuran Bioetanol 10% untuk Kurangi Ketergantungan Impor BBM",
        thumbnail: "../img/News5.png",
        image: "../img/News5Full.png",
        date: "7-10-2025",
        description: "Pemerintah menyiapkan kebijakan bioetanol 10% untuk mengurangi ketergantungan impor bahan bakar fosil.",
        news: "Kementerian ESDM menargetkan penerapan bahan bakar bioetanol campuran 10% di seluruh SPBU mulai 2026, untuk mempercepat transisi energi bersih dan menekan subsidi energi.",
    }
]