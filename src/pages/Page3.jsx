import React from "react";

const Page3 = () => {
  return (
    <div className="h-screen p-5 bg-white">
      <div className="h-full w-full overflow-hidden bg-black rounded-[50px] relative">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover opacity-60"
          src="/about-bg.mp4"
        />

        <div className="absolute left-1/4 top-1/2 transform -translate-x-1/2 -translate-y-1/2 z-10">
          <div className="w-[500px] h-[800px] rounded-3xl overflow-hidden shadow-2xl">
            <img
              src="/Adobe Express - file.png"
              alt="Akshita Laddha"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Right side - Content */}
        <div className="absolute left-1/2 top-1/2 transform -translate-y-1/2 -ml-16 z-10 max-w-2xl">
          {/* Name section */}
          <div className="mb-8">
            <h2 className="text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              I'm Akshita Laddha
            </h2>
            <div className="flex flex-wrap gap-4 mb-8">
              <span className="px-6 py-3 text-xl bg-white/15 backdrop-blur-md rounded-full text-white font-medium border border-white/25 hover:bg-white/25 transition-all duration-300">
                Full-Stack Developer
              </span>
              <span className="px-6 py-3 text-xl bg-white/15 backdrop-blur-md rounded-full text-white font-medium border border-white/25 hover:bg-white/25 transition-all duration-300">
                Student
              </span>
            </div>
          </div>

          {/* Enhanced description with bigger text */}
          <div className="space-y-6 text-white">
            <p className="text-xl  font-light">
              I’m a final-year Computer Science engineering student with a
              strong interest in full-stack development. Over the past few
              years, I’ve built projects using React, Node.js, and MongoDB, and
              I’m eager to apply my skills to real-world applications while
              continuing to grow as a developer. I’m also currently learning
              Data Structures and Algorithms in Java, solving around 3 problems
              a day on LeetCode to strengthen my problem-solving skills. I enjoy
              turning ideas into functional applications and aspire to
              contribute as a software developer, creating solutions that make a
              real impact.
            </p>
          </div>

          {/* Enhanced decorative elements */}
          <div className="mt-12 flex items-center space-x-4">
            <div className="w-24 h-1 bg-gradient-to-r from-gray-400 to-transparent"></div>
            <div className="w-3 h-3 bg-gray-400 rounded-full animate-pulse"></div>
            <div className="w-16 h-1 bg-gradient-to-r from-gray-400/50 to-transparent"></div>
          </div>
        </div>

        {/* Improved right side decorative text */}
        {/* <div className="absolute right-8 sm:right-16 bottom-16 z-10 text-right">
          <div className="text-white/50 text-xs sm:text-xl uppercase tracking-wider mb-2 font-medium">
            Full Stack Experiences
          </div>
          <div className="text-white/30 text-xl tracking-wide">
            Code • Debug • Consistent
          </div>
        </div> */}

        {/* Enhanced floating elements */}
        <div className="absolute top-1/4 right-1/4 w-1.5 h-1.5 bg-blue-400/40 rounded-full animate-bounce delay-100"></div>
        <div className="absolute top-3/4 right-1/3 w-1 h-1 bg-green-400/30 rounded-full animate-ping delay-300"></div>
        <div className="absolute top-1/2 right-1/5 w-2 h-2 bg-purple-400/20 rounded-full animate-pulse delay-500"></div>
        <div className="absolute top-1/3 right-1/2 w-1 h-1 bg-yellow-400/25 rounded-full animate-bounce delay-700"></div>
      </div>
    </div>
  );
};

export default Page3;
