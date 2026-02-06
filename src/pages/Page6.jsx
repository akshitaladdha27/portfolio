import React from "react";

const experiences = [
  {
    id: 1,
    company: "ProEducator (Remote)",
    role: "Full-Stack Developer Internship",
    duration: "3 Months June 2025 - Sept 2025",
    period: "",
    status: "completed",
    description:
      "Completed an internship focused on advanced software development practices, system architecture, and leading development initiatives.",
    technologies: [
      "TypeScript",
      "JavaScript",
      "Next.js",
      "Animation using Framer and GSAP",
      "Tools like Pandadoc, Hubspot, CourseFinder",
    ],
    achievements: [],
    color: "from-purple-500 to-pink-500",
    position: 0,
  },
];

const Page6 = () => {
  const currentExperience = experiences[0];

  return (
    <div className="min-h-screen p-5">
      <div className="h-full w-full overflow-hidden rounded-[50px] relative border border-white/10">

        {/* Background */}
        <div className="h-full w-full overflow-hidden rounded-[50px] relative">
          <div
            className="absolute top-0 left-0 w-full h-full bg-cover bg-center
                       max-[768px]:bg-scroll"
            style={{
              backgroundImage: "url('experience-bg.jpg')",
              backgroundAttachment: "fixed",
            }}
          />

          {/* Header */}
          <div className="relative z-10 text-center pt-12 pb-6 max-[640px]:pt-8 max-[640px]:pb-4">
            <span className="text-white/60 text-sm font-mono tracking-wider">
              PROFESSIONAL JOURNEY
            </span>

            <h1
              className="
                text-4xl md:text-6xl
                max-[640px]:text-3xl
                font-bold text-transparent bg-clip-text
                bg-gradient-to-r from-white via-blue-200 to-purple-200
                mb-3
              "
            >
              EXPERIENCE
            </h1>

            <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto rounded-full" />

            <p className="text-white/70 mt-4 text-base max-[640px]:text-sm max-w-2xl mx-auto">
              3 months of dedicated Full- Stack Developer experience
            </p>
          </div>

          {/* Content */}
          <div
            className="
              relative z-10 flex items-center justify-center px-8
              h-[calc(100vh-280px)]
              max-[768px]:h-auto
              max-[768px]:pb-10
            "
          >
            <div className="max-w-2xl w-full">
              <div className="relative bg-black/40 backdrop-blur-lg border border-white/20 rounded-2xl p-6 max-[640px]:p-4 shadow-2xl">

                {/* Company */}
                <div className="mb-5">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-2xl max-[640px]:text-lg font-bold text-white">
                      {currentExperience.company}
                    </h3>

                    <span
                      className="px-3 py-1 rounded-full text-xs font-semibold
                                 bg-blue-500/20 text-blue-400 border border-blue-500/30"
                    >
                      COMPLETED
                    </span>
                  </div>

                  <p className="text-xl max-[640px]:text-base text-white/90 mb-2">
                    {currentExperience.role}
                  </p>

                  <div className="flex flex-wrap gap-2 text-white/60 text-sm">
                    <span className="flex items-center">
                      <div className="w-2 h-2 bg-purple-400 rounded-full mr-2" />
                      {currentExperience.duration}
                    </span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-white/80 mb-5 leading-relaxed max-[640px]:text-sm">
                  {currentExperience.description}
                </p>

                {/* Tech */}
                <div className="mb-5">
                  <h4 className="text-white/90 font-semibold mb-3">
                    Technologies Used
                  </h4>

                  <div className="flex flex-wrap gap-2">
                    {currentExperience.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-white/10 text-white/80 rounded-full text-xs md:text-sm border border-white/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Hover overlay (unchanged) */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/0 to-white/5 opacity-0 hover:opacity-100 transition-opacity rounded-2xl pointer-events-none" />
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Page6;
