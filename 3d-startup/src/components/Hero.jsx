import "boxicons/css/boxicons.min.css";
import Spline from "@splinetool/react-spline";

const Hero = () => {
  return (
    // min-h-screen memastikan hero mengambil tinggi penuh layar
    <main className="flex flex-col lg:flex-row items-center justify-between min-h-[90vh] px-6 lg:px-20 py-10">
      {/* KOLOM KIRI: Konten Teks */}
      <div className="flex-1 flex flex-col items-start gap-6 z-10 text-center lg:text-left">
        {/* Text Box with Gradient Border Style */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gray-700 bg-gray-900/50 text-sm tracking-widest text-gray-300">
          <i className="bx bx-diamond text-blue-400"></i>
          INTRODUCING ASHVERS
        </div>

        <h2 className="text-5xl md:text-7xl font-bold leading-tight">
          Next Gen <span className="text-gray-500">Digital</span> Solution.
        </h2>

        <p className="text-gray-400 text-lg max-w-lg">
          Elevate your workflow with our cutting-edge platform designed for
          scale and speed.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mt-4 w-full lg:w-auto">
          <button className="bg-white text-black px-8 py-4 rounded-full font-bold hover:bg-gray-200 transition-all">
            GET STARTED
          </button>
          <button className="border border-gray-600 px-8 py-4 rounded-full font-bold hover:bg-gray-800 transition-all">
            LEARN MORE
          </button>
        </div>
      </div>

      {/* KOLOM KANAN: Gambar atau Elemen Visual */}
      <div className="flex-1 w-full mt-12 lg:mt-0 flex justify-center items-center relative">
        {/* Lingkaran Dekorasi/Glow background (Opsional) */}
        <div className="absolute w-64 h-64 bg-blue-500/20 blur-[100px] rounded-full"></div>

        {/* Placeholder untuk Gambar/Asset */}
        <div className="w-full max-w-md flex items-center justify-center">
          <Spline scene="https://prod.spline.design/Xl18h7vwcQ8BkShP/scene.splinecode" />
        </div>
      </div>
    </main>
  );
};

export default Hero;
