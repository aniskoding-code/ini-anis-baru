import { motion } from "framer-motion";

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        
        <div className="text-center mb-16">
          <span className="text-xs font-semibold tracking-wider text-primary uppercase bg-primary/10 px-3 py-1 rounded-full">
            Tentang Saya
          </span>
          <h2 className="text-3xl md:text-4xl font-bold font-display mt-3">
            Mengenal Lebih Dekat
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center max-w-5xl mx-auto">
          
          {/* BAGIAN FOTO YANG TADI PECAH */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative w-72 h-80 md:w-80 md:h-96 rounded-2xl overflow-hidden border border-border bg-muted shadow-md"
            >
              <img
                src="/profile.png" // 👈 Menggunakan file profile.png yang sama, tidak perlu buat file baru!
                alt="Foto Falyas Thatanis"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                onError={(e) => {
                  // Pengaman otomatis jika browser masih menyimpan cache error lama
                  e.currentTarget.src = "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=400&q=80";
                }}
              />
              <div className="absolute bottom-4 left-4">
                <span className="px-3 py-1.5 bg-primary text-primary-foreground text-xs font-medium rounded-xl shadow-lg">
                  Tech Enthusiast
                </span>
              </div>
            </motion.div>
          </div>

          {/* KONTEN TEKS */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-2xl font-bold">Hai 👋 Salam Kenal</h3>
            <p className="text-muted-foreground leading-relaxed">
              Saya adalah <strong className="text-foreground">Falyas Thatanis</strong>, seorang pelajar yang saat ini sedang menempuh pendidikan di kelas X-8 di <strong className="text-foreground">MAN 1 Model Banda Aceh</strong>. Lahir di Banda Aceh, Lueng Bata pada tanggal 22 Juli 2010, saya memiliki ketertarikan yang besar dalam dunia teknologi, pemrograman, dan pengembangan digital.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Fokus saya saat ini adalah mengasah kemampuan *problem-solving* dan logika melalui koding, sembari aktif mengikuti kegiatan akademik di sekolah. Saya percaya bahwa integrasi antara ilmu pengetahuan dan teknologi adalah kunci untuk menciptakan inovasi yang berdampak positif di masa depan.
            </p>

            {/* STATISTIK MINI */}
            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="p-4 bg-card rounded-xl border border-border">
                <h4 className="text-2xl font-bold text-primary">10+</h4>
                <p className="text-xs text-muted-foreground mt-1">Mini Projects</p>
              </div>
              <div className="p-4 bg-card rounded-xl border border-border">
                <h4 className="text-2xl font-bold text-primary">X-8</h4>
                <p className="text-xs text-muted-foreground mt-1">Kelas</p>
              </div>
              <div className="p-4 bg-card rounded-xl border border-border">
                <h4 className="text-2xl font-bold text-primary">2010</h4>
                <p className="text-xs text-muted-foreground mt-1">Tahun Lahir</p>
              </div>
              <div className="p-4 bg-card rounded-xl border border-border">
                <h4 className="text-2xl font-bold text-primary">MAN 1</h4>
                <p className="text-xs text-muted-foreground mt-1">Asal Sekolah</p>
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}