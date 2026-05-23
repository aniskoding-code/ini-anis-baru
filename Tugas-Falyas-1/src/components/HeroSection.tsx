import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="min-h-screen flex items-center justify-center pt-20">
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* Bingkai foto profil lingkaran */}
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden mx-auto mb-6 border-4 border-primary/20 shadow-lg bg-muted flex items-center justify-center">
              <img 
                src="/profile.png" // 👈 Sudah disesuaikan dengan file profile.png di folder public kamu
                alt="Foto Profil" 
                className="w-full h-full object-cover"
                onError={(e) => {
                  // Pengaman otomatis jika browser masih menyimpan cache error lama
                  e.currentTarget.src = "https://api.dicebear.com/7.x/bottts/svg?seed=Falyas";
                }}
              />
            </div>

            <motion.span
              className="inline-block px-4 py-2 rounded-full glass text-sm font-medium text-primary mb-4"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              👋 Selamat datang di portfolio saya
            </motion.span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="font-display text-4xl md:text-6xl lg:text-7xl font-bold mb-6"
          >
            Hallo 👋 Salam Kenal Ya
            <br />
            <span className="text-gradient"></span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-10"
          >
            Saya membangun aplikasi web yang indah dan fungsional, serta membagikan pengetahuan melalui konten yang inspiratif.
          </motion.p>

        </div>
      </div>
    </section>
  );
}