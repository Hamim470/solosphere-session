import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

const defaultSlides = [
  {
    id: 1,
    title: "Frontend Developer",
    company: "TechNova",
    location: "Remote",
    img: "https://images.unsplash.com/photo-1581090700227-1e37b190418e?w=1400&q=80&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "Backend Engineer",
    company: "CloudWorks",
    location: "Remote",
    img: "https://images.unsplash.com/photo-1556761175-4b46a572b786?w=1400&q=80&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "Full Stack Developer",
    company: "CodeFlow",
    location: "Remote",
    img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1400&q=80&auto=format&fit=crop",
  },
  {
    id: 4,
    title: "UI/UX Designer",
    company: "Designify",
    location: "Remote",
    img: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=1400&q=80&auto=format&fit=crop",
  },
  {
    id: 5,
    title: "React Developer",
    company: "NextGen Soft",
    location: "Remote",
    img: "https://miro.medium.com/v2/resize:fit:1020/1*RDN058L5gQ02Xy13OaxjnQ.jpeg",
  },
  {
    id: 6,
    title: "DevOps Engineer",
    company: "CloudBridge",
    location: "Remote",
    img: "https://images.unsplash.com/photo-1605902711622-cfb43c4437d9?w=1400&q=80&auto=format&fit=crop",
  },
  {
    id: 7,
    title: "Software Engineer",
    company: "AlgoWorks",
    location: "Remote",
    img: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1400&q=80&auto=format&fit=crop",
  },
  {
    id: 8,
    title: "Data Analyst",
    company: "InsightIQ",
    location: "Remote",
    img: "https://images.unsplash.com/photo-1556157382-97eda2d62296?w=1400&q=80&auto=format&fit=crop",
  },
  {
    id: 9,
    title: "Product Manager",
    company: "Visionary Labs",
    location: "Remote",
    img: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1400&q=80&auto=format&fit=crop",
  },
  {
    id: 10,
    title: "Mobile App Developer",
    company: "Appify",
    location: "Remote",
    img: "https://images.unsplash.com/photo-1517430816045-df4b7de11d1d?w=1400&q=80&auto=format&fit=crop",
  },
  {
    id: 11,
    title: "Python Developer",
    company: "CodeNest",
    location: "Remote",
    img: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1400&q=80&auto=format&fit=crop",
  },
  {
    id: 12,
    title: "Machine Learning Engineer",
    company: "DeepCore AI",
    location: "Remote",
    img: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1400&q=80&auto=format&fit=crop",
  },
  {
    id: 13,
    title: "Data Scientist",
    company: "PredictiveTech",
    location: "Remote",
    img: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=1400&q=80&auto=format&fit=crop",
  },
  {
    id: 14,
    title: "Content Writer",
    company: "WordSmith Co.",
    location: "Remote",
    img: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?w=1400&q=80&auto=format&fit=crop",
  },
  {
    id: 15,
    title: "SEO Specialist",
    company: "RankBoost",
    location: "Remote",
    img: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=1400&q=80&auto=format&fit=crop",
  },
  {
    id: 16,
    title: "Graphic Designer",
    company: "PixelWave",
    location: "Remote",
    img: "https://images.unsplash.com/photo-1503602642458-232111445657?w=1400&q=80&auto=format&fit=crop",
  },
  {
    id: 17,
    title: "QA Engineer",
    company: "BugFree Labs",
    location: "Remote",
    img: "https://images.unsplash.com/photo-1525182008055-f88b95ff7980?w=1400&q=80&auto=format&fit=crop",
  },
  {
    id: 18,
    title: "Technical Support Specialist",
    company: "HelpDeskPro",
    location: "Remote",
    img: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=1400&q=80&auto=format&fit=crop",
  },
  {
    id: 19,
    title: "Cybersecurity Analyst",
    company: "SecureLine",
    location: "Remote",
    img: "https://images.unsplash.com/photo-1605902711622-cfb43c4437d9?w=1400&q=80&auto=format&fit=crop",
  },
  {
    id: 20,
    title: "System Administrator",
    company: "InfraXpert",
    location: "Remote",
    img: "https://images.unsplash.com/photo-1556761175-4b46a572b786?w=1400&q=80&auto=format&fit=crop",
  },
  {
    id: 21,
    title: "Blockchain Developer",
    company: "ChainForge",
    location: "Remote",
    img: "https://images.unsplash.com/photo-1621570072736-b1d609d5a6b5?w=1400&q=80&auto=format&fit=crop",
  },
  {
    id: 22,
    title: "Cloud Architect",
    company: "Nimbus Tech",
    location: "Remote",
    img: "https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?w=1400&q=80&auto=format&fit=crop",
  },
  {
    id: 23,
    title: "Database Administrator",
    company: "DataSecure",
    location: "Remote",
    img: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=1400&q=80&auto=format&fit=crop",
  },
  {
    id: 24,
    title: "Project Manager",
    company: "AgileWorks",
    location: "Remote",
    img: "https://images.unsplash.com/photo-1560264418-c4445382edbc?w=1400&q=80&auto=format&fit=crop",
  },
  {
    id: 25,
    title: "Digital Marketing Manager",
    company: "AdverTech",
    location: "Remote",
    img: "https://images.unsplash.com/photo-1603988363607-e1e4a66962c7?w=1400&q=80&auto=format&fit=crop",
  }

];

export default function Carousel({ slides = defaultSlides }) {
  return (
    <div className="w-full max-w-6xl mx-auto">
      <Swiper
        spaceBetween={30}
        centeredSlides={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper"
      >
        {slides.map((s) => (
          <SwiperSlide key={s.id}>
            <div className="relative rounded-xl overflow-hidden shadow-lg bg-stone-50">
              <img
                src={s.img}
                className="w-full h-64 object-cover md:h-80 lg:h-72"
                alt={s.title}
              />

              {/* ✅ Stronger dark overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/60 to-transparent flex items-center justify-center">
                <div className="text-center text-white drop-shadow-lg p-4 md:p-6">
                  <h3 className="text-xl md:text-2xl font-bold mb-1">{s.title}</h3>
                  <p className="text-base md:text-lg font-medium opacity-90">{s.company}</p>
                  <p className="text-sm md:text-base text-gray-300">{s.location}</p>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
