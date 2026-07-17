import React, { useEffect, useState } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Project from './components/Project';
import Navbar from "./components/Navbar";
import PreLoader from './components/PreLoader';
import imgVsc from '../public/aset/vcs.png';
import imgTailwind from '../public/aset/tailwindcss.png';
import imgReact from '../public/aset/react.png';
import imgLaravel from '../public/aset/laravel.png';
import imgProfile from '../public/aset/picture.dnd.png';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });

    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const myForm = e.target;
    const formData = new FormData(myForm);
    
    fetch("/", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams(formData).toString(),
    })
      .then(() => alert("Pesan berhasil dikirim ke Netlify!"))
      .catch((error) => alert("Gagal mengirim pesan: " + error));
  };

  if (isLoading) {
    return <PreLoader />;
  }

  return (
    <div className="bg-[#485a4d94] min-h-screen text-white w-full overflow-x-hidden">
      
      <div className="w-full bg-[#182e23] border-b border-zinc-800/50 sticky top-0 z-40">
        <Navbar />
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-10 py-12">
        
        {/* 1. HERO SECTION */}
        <div id="beranda" className="grid md:grid-cols-2 gap-12 items-center grid-cols-1 w-full" data-aos="fade-up">
          <div className="w-full">
            <div className="flex items-center gap-3 mb-6 bg-zinc-800/80 w-fit p-4 rounded-2xl border border-zinc-700/30">
              <q>Kode yang indah, lahir dari ketekunan. 😷</q>
            </div>

            <h1 className="text-5xl/tight font-bold mb-6">Hi, Saya Dinda Serly</h1>

            <p className="w-full text-justify text-sm md:text-base leading-relaxed opacity-80 break-words">
              Saat ini, saya adalah mahasiswa aktif semester 6 di program studi Teknik Informatika, Fakultas Sains dan Teknologi, Universitas Islam Raden Rahmat Malang.
              <br /><br />
              Dalam perjalanan dan keahlian pengembangan akademik, saya memiliki focus mendalam pada bidang Web Development, khususnya menggunakan ekosistem PHP, Laravel, dan Tailwind CSS. Tidak hanya itu, saat ini saya juga sedang aktif memperdalam pemahaman di bidang frontend modern menggunakan React JS, serta memiliki ketertarikan yang sangat kuat dalam merancang dan membangun aplikasi mobile yang interaktif.
            </p>

            <div className="mt-8 flex items-center gap-4">
              {/* PERUBAHAN UTAMA: Tautan diubah menggunakan format uc?export=download agar langsung memicu unduhan file PDF asli dari Google Drive bypass viewer internal browser */}
              <a 
                href="https://drive.google.com/file/d/1XeHro1QGjHclR52sHaJuWL8pvbqMvNlg/view?usp=sharing" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-[#31845d] text-black px-6 py-3 rounded-xl font-bold hover:bg-[#256447] transition-colors"
              >
                Download CV <i className="ri-arrow-down-line ri-lg"></i>
              </a>

              <a href="#proyek" className="bg-[#31845d] text-black px-6 py-3 rounded-xl font-bold hover:bg-[#256447] transition-colors">
                Lihat Project <i className="ri-arrow-down-line ri-lg"></i>
              </a>
            </div>
          </div>

          <div className="w-full max-w-[500px] h-[500px] md:ml-auto rounded-2xl bg-gradient-to-b from-teal-600 to-emerald-950 overflow-hidden flex items-end justify-center shadow-lg shadow-emerald-700/20">
            <img
              src={imgProfile}
              alt="Hero Image"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* 2. TENTANG SECTION */}
        <div id="tentang" className="mt-32 py-10" data-aos="fade-up">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-2 h-8 bg-[#31845d] rounded-full"></div>
            <h1 className="text-4xl font-bold tracking-tight">Tentang Saya</h1>
          </div>

          <div className="w-full p-8 bg-zinc-900/40 border border-zinc-850 rounded-2xl backdrop-blur-md shadow-xl shadow-black/20 grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
            <div className="lg:col-span-2">
              <p className="w-full text-justify text-sm md:text-base leading-relaxed text-zinc-300 break-words mb-6">
                Halo! Saya <span className="text-white font-semibold">Dinda Sely May Fitria</span>, mahasiswi Teknik Informatika yang tertarik di dunia *Web Development*. Setelah sebelumnya belajar menggunakan PHP dan Laravel, saat ini saya **fokus belajar dan ingin mendalami bidang *Frontend Developer*, khususnya dengan menekuni React JS dan Tailwind CSS untuk merancang antarmuka web yang interaktif and modern.
              </p>

              <div className="grid grid-cols-2 gap-4 pt-4 border-t border-zinc-800/60 text-sm">
                <div>
                  <span className="text-zinc-500 block mb-0.5">E-mail Resmi</span>
                  <span className="text-zinc-200 font-medium">dindaa6261@gmail.com</span>
                </div>
                <div>
                  <span className="text-zinc-500 block mb-0.5">Pendidikan</span>
                  <span className="text-zinc-200 font-medium text-xs md:text-sm">Teknik Informatika - UNIRA</span>
                </div>
                <div>
                  <span className="text-zinc-500 block mb-0.5">Akun LinkedIn</span>
                  <span className="text-zinc-200 font-medium">Dinda Serly May Fitria</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-4 items-center justify-center lg:border-l lg:border-zinc-800/60 lg:pl-8 h-full w-full">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-[#31845d] to-emerald-800 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-300"></div>
                <img
                  src={imgProfile}
                  alt="Dinda Profil"
                  className="relative w-24 h-24 object-cover rounded-full border-2 border-zinc-700 shadow-md"
                />
              </div>

              <div className="bg-zinc-800/50 border border-zinc-700/30 p-5 rounded-xl text-center w-full max-w-[200px] shadow-inner">
                <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-[#31845d] mb-1">
                  45<span className="text-[#31845d]">+</span>
                </h1>
                <p className="text-xs uppercase tracking-widest text-zinc-400 font-medium">Proyek Selesai</p>
              </div>
            </div>
          </div>
        </div>

        {/* 3. TOOLS SECTION */}
        <div id="tools" className="mt-32 text-white">
          <h1 className="text-4xl font-bold mb-3" data-aos="fade-up">Tools yang dipakai</h1>
          <p className="w-full text-sm md:text-base opacity-60 mb-14" data-aos="fade-up">
            Berikut ini beberapa tools yang biasa saya pakai untuk pembuatan Website.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { id: 1, name: "VS Code", desc: "Code Editor", icon: imgVsc },
              { id: 2, name: "Tailwind CSS", desc: "CSS Framework", icon: imgTailwind },
              { id: 3, name: "React JS", desc: "Frontend Library", icon: imgReact },
              { id: 4, name: "Laravel", desc: "Backend Framework", icon: imgLaravel },
            ].map((tool, index) => (
              <div
                className="flex items-center gap-3 p-3 border border-zinc-700/50 bg-zinc-900/40 rounded-xl hover:bg-zinc-850 hover:border-emerald-500/50 transition-all group"
                key={tool.id}
                data-aos="fade-up"
                data-aos-delay={index * 150}
              > 
                <img
                  src={tool.icon}
                  alt={tool.name}
                  className="w-14 h-14 object-contain bg-zinc-800 p-2 group-hover:bg-zinc-900 rounded-lg transition-colors"
                />
                <div>
                  <h4 className="font-semibold">{tool.name}</h4>
                  <p className="text-xs opacity-50">{tool.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 4. PROYEK SECTION */}
        <div id="proyek">
          <Project />
        </div>

        {/* 5. KONTAK SECTION */}
        <div id="kontak" className="mt-32 p-6 bg-zinc-900/30 border border-zinc-800/60 rounded-2xl" data-aos="fade-up">
          <h1 className="text-4xl mb-2 font-bold text-center">Kontak</h1>
          <p className="text-center mb-10 opacity-50 text-sm">
            Mari terhubung dengan saya.
          </p>

          <form name="contact" method="POST" data-netlify="true" onSubmit={handleSubmit}>
            <input type="hidden" name="form-name" value="contact" />

            <div className="flex flex-col gap-6 max-w-md mx-auto">
              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-zinc-300">Nama Lengkap</label>
                <input 
                  type="text" 
                  name="name" 
                  placeholder="Masukkan Nama..." 
                  className="border border-zinc-700 p-3 rounded-xl bg-zinc-800/80 text-white outline-none focus:border-emerald-500 transition-colors" 
                  required 
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-sm font-semibold text-zinc-300">Email</label>
                <input 
                  type="email" 
                  name="email" 
                  placeholder="Masukkan Email..." 
                  className="border border-zinc-700 p-3 rounded-xl bg-zinc-800/80 text-white outline-none focus:border-emerald-500 transition-colors" 
                  required 
                />
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="pesan" className="text-sm font-semibold text-zinc-300">Pesan</label>
                <textarea 
                  name="message" 
                  id="pesan" 
                  rows="6" 
                  placeholder="Ketik pesan Anda di sini..." 
                  className="border border-zinc-700 p-3 rounded-xl bg-zinc-800/80 text-white outline-none resize-none focus:border-emerald-500 transition-colors"
                  required
                ></textarea>
              </div>

              <div className="mt-2">
                <button 
                  type="submit" 
                  className="w-full bg-[#31845d] text-black font-bold py-3.5 px-6 rounded-xl hover:bg-[#256447] transition-colors cursor-pointer text-center"
                >
                  Kirim Pesan
                </button>
              </div>
            </div>
          </form>
        </div>

      </div>
    </div>
  );
}

export default App;