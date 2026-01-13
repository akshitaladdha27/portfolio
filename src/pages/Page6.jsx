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
    achievements: [
      "Led the refactoring of a major feature, improving performance by 20%.",
      "Mentored junior interns on best practices for code quality and review.",
      "Implemented a CI/CD pipeline for automated testing and deployment.",
    ],
    color: "from-purple-500 to-pink-500",
    position: 0,
  },
];

const Page6 = () => {
  // Since there is no timeline, we directly select the first (and only) experience.
  const currentExperience = experiences[0];

  return (
    <div className="h-screen p-5 ">
      <div className="h-full w-full overflow-hidden rounded-[50px] relative border border-white/10">
        {/* Animated Background */}
        <div className="h-full w-full overflow-hidden rounded-[50px] relative">
          {/* Background Image */}
          <div
            className="absolute top-0 left-0 w-full h-full bg-cover bg-center"
            style={{
              backgroundImage: "url('experience-bg.jpg')",
              backgroundAttachment: "fixed",
            }}
          ></div>

          {/* Header Section */}
          <div className="relative z-10 text-center pt-12 pb-6">
            <div className="mb-3">
              <span className="text-white/60 text-sm font-mono tracking-wider">
                PROFESSIONAL JOURNEY
              </span>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-200 to-purple-200 mb-3">
              EXPERIENCE
            </h1>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-400 mx-auto rounded-full" />
            <p className="text-white/70 mt-4 text-base max-w-2xl mx-auto">
              3 months of dedicated Full- Stack Developer experience
            </p>
          </div>

          {/* Main Content Area */}
          <div className="relative z-10 flex items-center justify-center px-8 h-[calc(100vh-280px)]">
            {/* Experience Card is now the only item, so it will be centered */}
            <div className="max-w-2xl">
              <div className="transform transition-all duration-500 ease-out">
                <div className="relative bg-black/40 backdrop-blur-lg border border-white/20 rounded-2xl p-6 hover:scale-[1.02] transition-all duration-300 hover:border-white/40 shadow-2xl">
                  {/* Company & Role */}
                  <div className="mb-5">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-2xl font-bold text-white">
                        {currentExperience.company}
                      </h3>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          currentExperience.status === "ongoing"
                            ? "bg-green-500/20 text-green-400 border border-green-500/30"
                            : "bg-blue-500/20 text-blue-400 border border-blue-500/30"
                        }`}
                      >
                        {currentExperience.status === "ongoing"
                          ? "CURRENT"
                          : "COMPLETED"}
                      </span>
                    </div>
                    <p className="text-xl text-white/90 mb-2">
                      {currentExperience.role}
                    </p>
                    <div className="flex items-center space-x-3 text-white/60 text-sm">
                      <span className="flex items-center">
                        <div className="w-2 h-2 bg-purple-400 rounded-full mr-2" />
                        {currentExperience.duration}
                      </span>
                      {/* <span>•</span> */}
                      <span>{currentExperience.period}</span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-white/80 mb-5 leading-relaxed">
                    {currentExperience.description}
                  </p>

                  {/* Technologies */}
                  <div className="mb-5">
                    <h4 className="text-white/90 font-semibold mb-3">
                      Technologies Used
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {currentExperience.technologies.map(
                        (tech, techIndex) => (
                          <span
                            key={techIndex}
                            className="px-3 py-1 bg-white/10 text-white/80 rounded-full text-sm border border-white/20 hover:bg-white/20 transition-colors hover:scale-105 transform duration-200"
                          >
                            {tech}
                          </span>
                        )
                      )}
                    </div>
                  </div>

                  {/* Hover Effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-white/0 to-white/5 opacity-0 hover:opacity-100 transition-opacity rounded-2xl pointer-events-none" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* The progress indicator has been removed */}
      </div>
    </div>
  );
};

export default Page6;