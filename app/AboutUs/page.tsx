export default function AboutUs() {
    return (
        <div className="px-[70px] py-[50px] flex">
            <div className="flex md:flex-row flex-col">
                <div className="md:w-1/3 w-full flex justify-center items-center">
                    <img src={"../img/logob2.png"} className="w-[500px] h-[500px]"></img>
                </div>
                <div className="md:w-2/3 w-full">
                    <p className="text-[50px] font-bold text-center mb-[10px]">MoraluNews</p>
                    <div className="flex flex-col gap-[30px] text-[25px] font-medium bg-[#292929]/10 p-[20px] rounded-[20px] shadow-[7px_7px_25px_rgb(150,150,150)]">
                        <p>MoraluNews adalah portal media berita independen yang berdedikasi untuk menghadirkan informasi terkini dan akurat seputar peristiwa lokal, nasional, dan internasional. Kami percaya bahwa masyarakat berhak mendapatkan berita yang jelas, tidak bias, dan mudah dipahami. Dengan tim jurnalis yang berdedikasi dan profesional, kami menyajikan laporan yang mendalam namun tetap relevan dengan kebutuhan pembaca zaman sekarang.</p>
                        <p>Visi kami adalah menjadi sumber berita tepercaya yang memperkuat literasi media dan stimulasi dialog publik. Melalui MoraluNews, kami ingin membuka ruang bagi diskusi konstruktif serta analisis kritis tentang isu-isu penting, dari politik, ekonomi, hingga sosial dan lingkungan. Kami juga berupaya menyeimbangkan kecepatan peliputan dengan verifikasi fakta agar berita yang disajikan tidak hanya cepat, tetapi juga dapat dipertanggungjawabkan.</p>
                        <p>Dalam menjalankan misi kami, MoraluNews menerapkan standar jurnalistik tinggi, menjunjung etika publik, dan menghormati keragaman suara. Kami terbuka terhadap kolaborasi dengan kontributor lokal maupun internasional. Selain itu, kami mendorong keterlibatan pembaca melalui kolom komentar, tanggapan artikel, dan laporan warga (citizen reporting), agar suara masyarakat dapat terwakili dan informasi tetap hidup serta dinamis.</p>
                    </div>
                </div>
            </div>
        </div>
    );
}