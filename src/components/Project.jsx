import React from 'react';

export default function Project() {

  const projects = [
    {
      title: "Perpus Go",
      description: "Pengembangan aplikasi Mobile Library System...",
      image: "./aset/perpus.png",
      tags: ["Flutter", "Dart", "Android APK"]
    },
    {
      title: "WEB Bendahara",
      description: "Pengembangan aplikasi manajemen administrasi keuangan...",
      image: "./aset/w-bendahara.png",
      tags: ["Laravel", "PHP", "MySQL", "Tailwind CSS"]
    },
    {
      title: "DevLog Pencatatan Tugas",
      description: "Platform web log aplikasi tracking akademik...",
      image: "./aset/devlog.png",
      tags: ["Flutter", "Firebase", "Git"]
    }
  ];

  return (
    <div className="proyek mt-32 py-10 text-white">
      {/* Judul Polos Besar tanpa ada tag link nyasar */}
      <h1 className="text-4xl font-bold mb-2">Proyek</h1>
      <p className="text-base/loose opacity-50 mb-14">
        Berikut ini beberapa proyek aplikasi dan platform yang telah saya buat.
      </p>

      {/* Grid Layout Card Proyek */}
      <div className="proyek-box grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto px-4">
        {projects.map((project, index) => (
          <div
            key={index}
            className="bg-zinc-900 rounded-2xl border border-zinc-700/50 hover:border-emerald-500 transition-all group flex flex-col justify-between overflow-hidden"
          >
            {/* Bagian Gambar/Logo Proyek */}
            <div className="w-full h-48 bg-zinc-800 flex items-center justify-center overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-contain scale-120 transition-transform duration-300 group-hover:scale-90"
              />
            </div>

            {/* Bagian Konten Teks */}
            <div className="p-5 flex-grow flex flex-col justify-between">
              <div>
                {/* Judul Proyek */}
                <h3 className="text-xl font-bold mb-2 group-hover:text-emerald-400 transition-colors">
                  {project.title}
                </h3>
                {/* Deskripsi Proyek */}
                <p className="text-sm opacity-60 leading-relaxed mb-4">
                  {project.description}
                </p>
              </div>

              {/* Tempat Tag & Tombol */}
              <div>
                {/* Bagian Badge Tools/Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="text-xs bg-zinc-800 border border-zinc-700 px-2.5 py-1 rounded-md font-medium text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Tombol Lihat Website */}
                <div className="text-center">
                  <a href="#" className="bg-[#31845d] text-black font-bold p-3 rounded-lg block border border-zinc-600 hover:bg-[#256447] transition-colors">
                    lihat website
                  </a>
                </div>
              </div>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}