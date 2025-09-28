import DataImage from "../data";
import Tools from "./Tools";

const Tentang = () => {
  return (
    <div>
      <div className="tentang mt-32 py-10" id="tentang">
        <div
          className="xl:w-2/3 lg:w-3/4 w-full mx-auto p-7 bg-zinc-800 rounded-lg"
          data-aos="fade-up"
          data-aos-duration="1000"
          data-aos-once="true"
        >
          <img
            src={DataImage.HeroImage}
            alt=""
            className="w-12 rounded-md mb-10 sm:hidden"
            loading="lazy"
          />
          <p className="text-base/loose mb-10">
            Saya seorang Full-Stack Developer yang berfokus pada pengembangan
            aplikasi web end-to-end, mulai dari perancangan antarmuka pengguna
            hingga arsitektur server dan database. Dengan pengalaman lebih dari
            4 tahun di industri pengembangan web, saya menguasai teknologi
            JavaScript, React atau Next.js, Node.js, Golang serta pengelolaan
            database MySQL, PostgreSQL, dan MongoDB.
          </p>
          <p className="text-base/loose mb-10">
            Saya berkomitmen pada clean code, best practice, dan kolaborasi
            lintas tim agar setiap produk dapat dikembangkan jangka panjang dan
            memberikan pengalaman terbaik bagi pengguna. Ketika tidak sedang
            menulis kode, saya senang mempelajari teknologi baru, berkontribusi
            pada proyek open-source, dan berbagi pengetahuan melalui tulisan
            atau workshop.
          </p>
          <div className="flex items-center justify-between">
            <img
              className="w-12 rounded-md sm:block hidden"
              src={DataImage.HeroImage}
              alt="Hero"
              loading="lazy"
            />
            <div className="flex items-center gap-6">
              <div>
                <h1 className="text-4xl mb-1">
                  10<span className="text-blue-500">+</span>
                </h1>
                <p>Proyek Selesai</p>
              </div>
              <div>
                <h1 className="text-4xl mb-1">
                  4<span className="text-blue-500">+</span>
                </h1>
                Tahun Pengalaman
              </div>
            </div>
          </div>
        </div>

        {/* Tools */}
        <Tools />
        {/* Tools */}
      </div>
    </div>
  );
};

export default Tentang;
