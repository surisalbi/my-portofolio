import DataImage from "../data";

const Hero = () => {
  return (
    <div>
      <div className="hero grid md:grid-cols-2 items-center pt-10 xl:gap-0 gap-6 grid-c">
        <div className="animate__animated animate__fadeInUp animate__delay-3s">
          <div className="flex items-center gap-3 mb-6 bg-zinc-800 w-fit p-4 rounded-2xl">
            <img
              src={DataImage.HeroImage}
              alt="Hero Image"
              className="w-10 rounded-md"
              loading="lazy"
            />
            <q>Nikmat tuhan mana lagi yang kau dustakan 🙏🏼</q>
          </div>
          <h1 className="text-5xl/tight font-bold mb-6">
            Hi, Saya Rifqi Rifaldi
          </h1>
          <p className="text-base/loose mb-6 opacity-50">
            Seorang Full-Stack Developer yang menyukai tantangan membangun
            aplikasi web modern dan scalable. Berpengalaman membuat API,
            mengintegrasikan layanan pihak ketiga, dan merancang UI/UX yang
            responsif. Saya percaya kombinasi kreativitas di sisi front-end dan
            ketelitian di sisi back-end adalah kunci aplikasi yang sukses.
          </p>
          <div className="flex items-center sm:gap-4 gap-2">
            <a
              href=""
              className="bg-blue-600 p-4 rounded-2xl hover:bg-blue-500"
            >
              <i className="ri-download-line"></i> Download CV
            </a>
            <a
              href="#proyek"
              className="bg-zinc-700 p-4 rounded-2xl hover:bg-zinc-600"
            >
              <i className="ri-arrow-down-line"></i> Proyek Saya
            </a>
          </div>
        </div>
        <img
          src={DataImage.HeroImage}
          alt="Hero Image"
          className="w-[500px] md:ml-auto animate__animated animate__fadeInUp animate__delay-4s"
          loading="lazy"
        />
      </div>
    </div>
  );
};

export default Hero;
