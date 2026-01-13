import React from "react";

const Page3 = () => {
  const projects = [
    {
      title: "Calculator",
      description: "Built using JavaScript and React.",
      link: "https://akshitaladdha27.github.io/Calculator/",
      image: "/calculator.png",
    },
    {
      title: "Weather App",
      description:
        "A weather application built using React and the OpenWeatherMap API.",
      link: "https://rococo-marigold-27920e.netlify.app/",
      image: "/weather-app.png",
    },
    {
      title: "URL-Shortener",
      description: "A URL Shortener built with Node.js, Express, MongoDB, and EJS.",
      link: "https://github.com/akshitaladdha27/URL-Shortener.git",
      image: "/urlshortener.png",
    },
    {
      title: "TodoContextLocal",
      description: "A weather application built using React and the OpenWeatherMap API.",
      link: "https://akshitaladdha27.github.io/Todocontextlocal/",
      image: "/todoapp.png",
    },
  ];

  return (
    <div className="h-screen p-5 bg-white">
      <div className="h-full w-full overflow-hidden bg-black rounded-[50px] relative">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover"
          src="/project-bg.mp4"
        ></video>
        <h1 className="font-[anzo] text-[12vw] text-white absolute uppercase top-0 left-1/2 -translate-x-1/2 z-10 text-center">
          Projects
        </h1>

        {/* Projects Grid */}
        <div className="relative z-20 mt-[30vh] px-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {projects.map((proj, index) => (
              <div
                key={index}
                className="bg-gray-200 shadow-lg rounded-xl overflow-hidden transform hover:scale-105 transition duration-300"
              >
                <img
                  src={proj.image}
                  alt={proj.title}
                  className="w-full h-60 object-cover"
                />
                <div className="p-3 flex flex-col justify-between h-[150px]">
                  <div className="text-center">
                    <h3 className="text-1xl font-bold mb-2">{proj.title}</h3>
                    <p className="text-gray-600 text-lg mb-2">
                      {proj.description}
                    </p>
                  </div>
                  <a
                    href={proj.link}
                    className="bg-blue-300 text-blue-900 text-lg font-bold px-1 py- rounded-lg hover:bg-blue-400 transition w-max mx-auto"
                  >
                    Check it out
                  </a>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a
              href="https://github.com/akshitaladdha27?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-white text-gray-600 font-bold text-xl px-8 py-3 rounded-full hover:bg-gray-300 transition-colors duration-300"
            >
              See More Projects
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page3;
