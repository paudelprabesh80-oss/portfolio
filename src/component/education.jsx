// // import { education } from "../constants"

// // const Education = ()=>
// // {
// //   return (
// // <section
// // id="education"
// // className="py-24 pb-24 px-[12vw] md:px-[7vw] lg:px-[16vw] font-sans bg-skills-gradient clip-path-custom-3"

// // >
// // <div className="text-center mb-16">
// //         <h2 className="text-4xl font-bold text-white">EDUCATION</h2>
// //         <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
// //         <p className="text-gray-400 mt-4 text-lg font-semibold">
// //           My education has been a journey of learning and development. Here are the details of my academic background
// //         </p>
// //       </div>


// // <div className="relative ">
// // <div className="absolute left-0 sm:left-1/2 transform -translate-x-1/2 sm:-translate-x-0 w-1 h-full bg-white">
// // </div>
// // {
// //   education.map((thing, index)=>
// //   (
// // <div key = {thing.id} className={`flex flex-col sm:flex-row mb-16 ${index % 2 === 0 ? "sm:justify-start": "sm:justify-end"}`}>

// // <div className="absolute sm:left-1/2 left-0 transform -translate-x-1/2 bg-gray-400 border-4 border-[#8245ec] w-12 h-12 sm:w-16 sm:h-16 rounded-full flex justify-center  z-10">
// //               <img
// //                 src={thing.img}
// //                 alt={thing.school}
// //                 className="w-full h-full object-cover rounded-full"
// //               />
// //             </div>

// // <div className={`w-full sm:max-w-md p-4 sm:p-8 rounded-2xl  border border-white bg-gray-900 backdrop-blur-md shadow-[0_0_20px_1px_rgba(130,69,236,0.3)] ${index % 2 === 0? "sm:ml-10" : "sm:mr-0"}
// //  ml-8 transform transition-transform duration-300 hover:scale-105
// // ` 


// // }>
// // <div className="flex flex-row space-x-4">

// // <div className="w-24 h-16 bg-white rounded-md overflow-hidden">
// // <img
// // src={thing.img}
// // alt={thing.school}
// // className="w-full h-full object-cover"
// // >
// // </img>


// // </div>
// // <div className="flex flex-col space-y-1">

// // <div >
// // <h1 className="text-2xl font-semibold text-white">{thing.degree}</h1>

// //   <h4 className="text-md sm:text-sm text-gray-300">
// //                       {thing.school}
// //                     </h4>

// //   <p className="text-sm text-gray-500 mt-2">{thing.date}</p>
// // </div>



// // </div>





// // </div>

// // <div className="mt-4 mb-4">
// // <p className="text-gray-500 text-1xl font-semibold">Grade:{thing.grade}</p>

// // </div>

// // <div className="mt-6">
// // <p className="text-gray-500 ">{thing.desc}</p>


// // </div>







// // </div>




// // </div>

// //   ))
// // }



// // </div>



// // </section>
// //   )
// // }
// // export default Education


// import { education } from "../constants"

// const Education = ()=>
// {
//   return (
// <section
//   id="education"
//   className="py-24 pb-24 px-[12vw] md:px-[7vw] lg:px-[16vw] font-sans bg-skills-gradient clip-path-custom-3"
// >
//   <div className="text-center mb-16">
//     <h2 className="text-4xl font-bold text-white">EDUCATION</h2>
//     <div className="w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
//     <p className="text-gray-400 mt-4 text-lg font-semibold">
//       My education has been a journey of learning and development. Here are the details of my academic background
//     </p>
//   </div>

//   <div className="relative">
//     {/* Vertical line */}
//     <div className="absolute left-0 md:left-1/2 transform -translate-x-1/2 md:-translate-x-0 w-1 h-full bg-white"></div>

//     {education.map((thing, index) => (
//       <div
//         key={thing.id}
//         className={`flex flex-col md:flex-row mb-16 ${
//           index % 2 === 0 ? "md:justify-end" : "md:justify-start"
//         }`}
//       >
//         {/* Circle on timeline */}
//         <div className="absolute md:left-1/2 left-0 transform -translate-x-1/2 bg-gray-400 border-4 border-[#8245ec] w-12 h-12 md:w-16 md:h-16 rounded-full flex justify-center z-10">
//           <img
//             src={thing.img}
//             alt={thing.school}
//             className="w-full h-full object-cover rounded-full"
//           />
//         </div>

//         {/* Card */}
//         <div
//           className={`w-full md:max-w-md p-4 md:p-8 rounded-2xl border border-white 
//           bg-gray-900 backdrop-blur-md shadow-[0_0_20px_1px_rgba(130,69,236,0.3)] 
//           transform transition-transform duration-300 hover:scale-105
//           ml-8`}
//         >
//           <div className="flex flex-row space-x-4">
//             <div className="w-24 h-16 bg-white rounded-md overflow-hidden">
//               <img
//                 src={thing.img}
//                 alt={thing.school}
//                 className="w-full h-full object-cover"
//               />
//             </div>
//             <div className="flex flex-col space-y-1">
//               <div>
//                 <h1 className="text-2xl font-semibold text-white">
//                   {thing.degree}
//                 </h1>
//                 <h4 className="text-md md:text-sm text-gray-300">
//                   {thing.school}
//                 </h4>
//                 <p className="text-sm text-gray-500 mt-2">{thing.date}</p>
//               </div>
//             </div>
//           </div>

//           <div className="mt-4 mb-4">
//             <p className="text-gray-500 text-1xl font-semibold">
//               Grade: {thing.grade}
//             </p>
//           </div>

//           <div className="mt-6">
//             <p className="text-gray-500">{thing.desc}</p>
//           </div>
//         </div>
//       </div>
//     ))}
//   </div>
// </section>
//   )
// }
// export default Education
import { education } from "../constants";

const Education = () => {
  return (
    <section
      id="education"
      className="py-24 px-[10vw] md:px-[7vw] lg:px-[16vw] font-sans text-white bg-gray-900"
    >
      {/* Heading */}
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold">EDUCATION</h2>
        <div className="w-24 h-1 bg-purple-500 mx-auto mt-3 rounded-full"></div>
        <p className="text-gray-300 mt-4 text-base md:text-lg font-medium max-w-2xl mx-auto">
          My education has been a journey of learning and development. Here are
          the details of my academic background.
        </p>
      </div>

      {/* Timeline container */}
      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-white/30 h-full hidden md:block"></div>

        {/* Cards */}
        {education.map((item, index) => (
          <div
            key={item.id}
            className={`flex flex-col md:flex-row items-center mb-16 ${
              index % 2 === 0
                ? "md:justify-start "
                : "md:justify-end "
            }`}
          >
            <div
              className={`relative md:w-1/2 w-full ${
                index % 2 === 0 ? "md:pr-12" : "md:pl-12"
              }`}
            >
              <div
                className="p-6 md:p-8 rounded-2xl border border-white/20 
                bg-gray-800/70 backdrop-blur-md shadow-[0_0_20px_rgba(255,255,255,0.1)]
                transition-transform transform hover:scale-105"
              >
                <h3 className="text-2xl font-semibold text-purple-300 mb-2">
                  {item.degree}
                </h3>
                <h4 className="text-lg text-gray-200 font-medium">
                  {item.school}
                </h4>
                <p className="text-sm text-gray-400 mt-1">{item.date}</p>
                <p className="text-sm text-gray-400 mt-3 font-semibold">
                  Grade: {item.grade}
                </p>
                <p className="text-gray-300 mt-4 leading-relaxed">
                  {item.desc}
                </p>
              </div>

              {/* Connector Dot */}
              <div
                className={`hidden md:block absolute top-1/2 transform -translate-y-1/2
                  w-6 h-6 bg-white rounded-full border-4 border-gray-900 shadow-md
                  ${
                    index % 2 === 0 ? "right-[-14px]" : "left-[-14px]"
                  }`}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Education;

