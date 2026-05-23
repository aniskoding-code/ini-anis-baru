import { motion } from "framer-motion";

// Daftar 5 proyek yang hanya memiliki gambar produk asli kamu
const projects = [
  {
    title: "E-Commerce Platform",
    description: "Platform e-commerce modern dengan fitur lengkap termasuk payment gateway, inventory management, dan sistem keranjang belanja.",
    image: "/produk1.jpg", 
    tags: ["React", "Node.js", "PostgreSQL", "Stripe"],
    codeUrl: "#",
    demoUrl: "#"
  },
  {
    title: "Social Media Dashboard",
    description: "Dashboard analytics untuk social media dengan real-time data visualization dan reporting otomatis.",
    image: "/produk5.jpg", 
    tags: ["React", "D3.js", "Firebase", "Tailwind"],
    codeUrl: "#",
    demoUrl: "#"
  },
  {
    title: "AI Content Generator",
    description: "Aplikasi kecerdasan buatan untuk membantu pembuatan konten teks dan gambar secara otomatis berbasis API AI.",
    image: "/produk2.webp", 
    tags: ["Next.js", "OpenAI API", "TailwindCSS"],
    codeUrl: "#",
    demoUrl: "#"
  },
  {
    title: "Video Editing Tutorial Site",
    description: "Platform kurasi video tutorial dan tempat berbagi aset editor video bagi para pemula.",
    image: "/produk6.jpg", 
    tags: ["React", "Firebase", "Vimeo API"],
    codeUrl: "#",
    demoUrl: "#"
  },
  {
    title: "Coding Tips & Tricks",
    description: "Blog teknologi minimalis tempat membagikan potongan kode koding harian dan tips performa web.",
    image: "/produk-4.jpg", 
    tags: ["Gatsby", "GraphQL", "MDX"],
    codeUrl: "#",
    demoUrl: "#"
  }
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-20 bg-background/50">
      <div className="container mx-auto px-4">
        
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">
            Project Pilihan
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Berikut adalah beberapa aplikasi dan sistem web yang telah saya bangun menggunakan teknologi modern.
          </p>
        </div>

        {/* Grid otomatis menyusun 5 kartu dengan rapi */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card rounded-2xl overflow-hidden border border-border hover:shadow-xl transition-all duration-300 flex flex-col h-full"
            >
              {/* Bagian Gambar Proyek */}
              <div className="relative h-48 overflow-hidden bg-muted flex items-center justify-center">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Bagian Konten Teks */}
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                <p className="text-muted-foreground text-sm mb-4 flex-grow">
                  {project.description}
                </p>

                {/* Bagian Tag Teknologi */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-2.5 py-0.5 bg-secondary text-secondary-foreground text-xs font-medium rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Tombol Aksi */}
                <div className="flex items-center gap-4 mt-auto">
                  <a
                    href={project.codeUrl}
                    className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <span>💻 Code</span>
                  </a>
                  <a
                    href={project.demoUrl}
                    className="flex items-center gap-2 text-sm font-medium px-4 py-2 bg-primary text-primary-foreground rounded-xl hover:bg-primary/90 transition-colors ml-auto"
                  >
                    <span>🚀 Demo</span>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}