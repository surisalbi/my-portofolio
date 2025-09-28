import HeroImage from "/assets/hero-img.webp";

const Image = {
  HeroImage,
};

export default Image;

import Tools1 from "/assets/tools/vscode.png";
import Tools2 from "/assets/tools/js.png";
import Tools3 from "/assets/tools/reactjs.png";
import Tools4 from "/assets/tools/tailwind.png";
import Tools5 from "/assets/tools/bootstrap.png";
import Tools6 from "/assets/tools/nodejs.png";
import Tools7 from "/assets/tools/nextjs.png";
import Tools8 from "/assets/tools/php.png";
import Tools9 from "/assets/tools/laravel.png";
import Tools10 from "/assets/tools/codeigniter.png";
import Tools11 from "/assets/tools/go.png";
import Tools12 from "/assets/tools/github.png";
import Tools13 from "/assets/tools/gitlab.png";
import Tools14 from "/assets/tools/docker.png";
import Tools15 from "/assets/tools/reactjs.png";
import Tools16 from "/assets/tools/mysql.png";
import Tools17 from "/assets/tools/postgres.png";
import Tools18 from "/assets/tools/mongodb.png";
import Tools19 from "/assets/tools/figma.png";
import Tools20 from "/assets/tools/adobexd.svg";

export const listTools = [
  {
    id: 1,
    gambar: Tools1,
    nama: "Visual Studio Code",
    ket: "Code Editor",
    dad: "100",
  },
  {
    id: 2,
    gambar: Tools2,
    nama: "Javascript",
    ket: "Language",
    dad: "200",
  },
  {
    id: 3,
    gambar: Tools3,
    nama: "React JS",
    ket: "Framework",
    dad: "300",
  },
  {
    id: 4,
    gambar: Tools4,
    nama: "Tailwind CSS",
    ket: "CSS Framework",
    dad: "400",
  },
  {
    id: 5,
    gambar: Tools5,
    nama: "Bootstrap",
    ket: "CSS Framework",
    dad: "500",
  },
  {
    id: 6,
    gambar: Tools6,
    nama: "Node JS",
    ket: "Javascript Runtime",
    dad: "600",
  },
  {
    id: 7,
    gambar: Tools7,
    nama: "Next JS",
    ket: "Framework",
    dad: "700",
  },
  {
    id: 8,
    gambar: Tools8,
    nama: "PHP",
    ket: "Language",
    dad: "800",
  },
  {
    id: 9,
    gambar: Tools9,
    nama: "Laravel",
    ket: "PHP Framework",
    dad: "900",
  },
  {
    id: 10,
    gambar: Tools10,
    nama: "Codeigniter",
    ket: "PHP Framework",
    dad: "1000",
  },
  {
    id: 11,
    gambar: Tools11,
    nama: "Golang",
    ket: "Language",
    dad: "1100",
  },
  {
    id: 12,
    gambar: Tools12,
    nama: "Github",
    ket: "Repository",
    dad: "1200",
  },
  {
    id: 13,
    gambar: Tools13,
    nama: "GitLab",
    ket: "Repository",
    dad: "1300",
  },
  {
    id: 14,
    gambar: Tools14,
    nama: "Docker",
    ket: "Container Management",
    dad: "1400",
  },
  {
    id: 15,
    gambar: Tools15,
    nama: "React Native",
    ket: "Mobile Development",
    dad: "1500",
  },
  {
    id: 16,
    gambar: Tools16,
    nama: "MySQL",
    ket: "Database Management",
    dad: "1600",
  },
  {
    id: 17,
    gambar: Tools17,
    nama: "PostgreSQL",
    ket: "Database Management",
    dad: "1700",
  },
  {
    id: 18,
    gambar: Tools18,
    nama: "MongoDB",
    ket: "Database Management",
    dad: "1800",
  },
  {
    id: 19,
    gambar: Tools19,
    nama: "Figma",
    ket: "UI/UX Design",
    dad: "1900",
  },
  {
    id: 20,
    gambar: Tools20,
    nama: "Adobe XD",
    ket: "UI/UX Design",
    dad: "2000",
  },
];

import Proyek1 from "/assets/proyek/Projek1.webp";
import Proyek2 from "/assets/proyek/Projek2.webp";
import Proyek3 from "/assets/proyek/Projek3.webp";
import Proyek4 from "/assets/proyek/Projek4.webp";
import Proyek5 from "/assets/proyek/Projek5.webp";
import Proyek6 from "/assets/proyek/Projek6.webp";

export const listProyek = [
  {
    id: 1,
    gambar: Proyek1,
    nama: "Website Fakultas",
    desk: "Sistem informasi berbasis website untuk Fakultas Teknologi dan Informatika UNMA Banten",
    tools: ["HTML", "CSS", "Javascript", "Bootstrap"],
    link: "https://ftiunmabanten.ac.id",
    dad: "200",
  },
  {
    id: 2,
    gambar: Proyek2,
    nama: "E-Surat Kampus",
    desk: "Manajemen pembuatan surat untuk mahasiswa dan akademik FTI UNMA Banten",
    tools: ["HTML", "CSS", "Javascript", "Codeigniter", "MySQL"],
    link: "https://esurat.ftiunmabanten.ac.id",
    dad: "300",
  },
  {
    id: 3,
    gambar: Proyek3,
    nama: "Web Booking Wisata",
    desk: "Booking penginapan dan tempat wisata melalui website dengan mudah wilayah Carita",
    tools: ["HTML", "CSS", "Javascript", "TailwindCSS"],
    link: "https://landaicarita.vercel.app",
    dad: "400",
  },
  {
    id: 4,
    gambar: Proyek4,
    nama: "Sistem Manajemen Cleaning Service",
    desk: "Manajemen proses booking cleaning service panggilan",
    tools: ["HTML", "CSS", "Javascript", "Codeigniter", "MySQL"],
    link: "https://dashboard.clebo.id",
    dad: "500",
  },
  {
    id: 5,
    gambar: Proyek5,
    nama: "Sistem Manajemen Absensi Kantor",
    desk: "Mengatur absensi karyawan di perusahaan dengan mudah dan efisien",
    tools: ["HTML", "CSS", "Javascript", "Codeigniter", "MySQL"],
    link: "https://github.com/surisalbi/attendance_system",
    dad: "600",
  },
  {
    id: 6,
    gambar: Proyek6,
    nama: "Sistem Manajemen On/Off TV",
    desk: "Atur waktu dengan mudah ketika anda memulai bisnis rental PS",
    tools: ["ReactJS", "TailwindCSS", "Golang"],
    link: "https://github.com/surisalbi/go-tv",
    dad: "700",
  },
];
