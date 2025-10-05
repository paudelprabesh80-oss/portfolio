import { SkillsInfo } from "../constants"
import Tilt from "react-parallax-tilt";
const Skills =()=>
{
  return (
<section
id="skills"
className="py-24 pb-24 px-[12vw] md:px-[7vw] lg:px-[20vw] font-sans bg-skills-gradient clip-path-custom"
>

<div className=" text-center  mb-14">

<h2 className="text-white font-bold text-3xl">SKILLS</h2>

<div className= " w-24 h-1 bg-gray-800  mx-auto mt-2"  ></div>

<p className= "font-semibold  text-2xl sm:text-1xl text-gray-300 mx-auto mt-2 " >A collection of my technical skills and expertise honed through various projects and experiences</p>


</div>

<div className="flex flex-wrap justify-between gap-1">

{
  SkillsInfo.map((item)=>
  (


<div key={item.title} className="bg-gray-900 backdrop-blur-md px-5 sm:px-10 py-4 sm:py-6 mb-10 w-full sm:w-[48%] rounded-2xl border border-white 
          shadow-[0_0_20px_1px_rgba(130,69,236,0.3)] min-h-[370px]">

<h1 className="text-gray-400 font-semibold text-2xl md:text-2xl text-center mb-4">{item.title}</h1>


 <Tilt
            key={item.title}
            tiltMaxAngleX={20}
            tiltMaxAngleY={20}
            perspective={1000}
            scale={1.05}
            transitionSpeed={1000}
            gyroscope={true}
          >
<div className="px-1 gap-3 md:px-2  md:gap-3 mt-2 grid grid-cols-2 md:grid-cols-3" >
{
item.skills.map((skill)=>
(

<div key={skill.name} className="  py-3 border-2 border-gray-600   rounded-3xl space-x-2 bg-transparent  
items-center flex justify-center  gap-2">

 <img
                    src={skill.logo}
                    alt={`${skill.name} logo`}
                    className="w-6 h-6 sm:w-8 sm:h-8"
                  />
<span className="text-gray-300 text-xs md:text-xs ">
{skill.name}
</span>


</div>


))


}




</div>

</Tilt>





</div>


  ))

}





</div>











</section>






  )
}
export default Skills