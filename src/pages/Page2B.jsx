// import { useGSAP } from "@gsap/react";
// import gsap from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";


//  gsap.registerPlugin(ScrollTrigger);
// const Page2B = () => {
//   const animateRotateText = (sectionId) => {
//     const texts = gsap.utils.toArray(`${sectionId} .rotateText h1`);

//     gsap.set(texts, {
//       rotateX: 80,
//       opacity: 0,
//       transformOrigin: "center bottom",
//     });

//     const tl = gsap.timeline({
//       scrollTrigger: {
//         trigger: sectionId,
//         start: "top top",
//         end: () => `+=${texts.length * 120}%`,
//         scrub: 1,
//         pin: true,
//         anticipatePin: 1,
//       },
//     });

//     texts.forEach((el) => {
//       tl.to(el, {
//         rotateX: 0,
//         opacity: 1,
//         duration: 1,
//         ease: "power3.out",
//       });
//     });
//   };

//   useGSAP(() => {
//     animateRotateText("#section2B"); 
//   });

//   return (
//     <div
//       id="section2B"
//       className="min-h-screen w-full bg-white flex flex-col items-center justify-center text-center"
//       style={{ perspective: "1200px" }}
//     >
//       {["NOT JUST", "LOOKS", "GOOD"].map((text, i) => (
//         <div className="rotateText overflow-hidden" key={i}>
//           <h1 className="text-[20vw] leading-[18vw] font-[anzo] uppercase text-black">
//             {text}
//           </h1>
//         </div>
//       ))}

//       <img
//         src="/the_pro_educator.png"
//         alt="company-logo"
//         className="w-40 mt-20"
//       />
//     </div>
//   );
// };

// export default Page2B;
