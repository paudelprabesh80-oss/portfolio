import { useState } from "react"
import { projects } from "../constants"

const Projects = ()=>
{
const [data, setData]= useState(null)

const handleclick = (project)=>
{
setData(project)
}







  return (
<section
id="project"
className="py-24 pb-24 px-[12vw] md:px-[7vw] lg:px-[20vw] font-sans"
>
<div className="text-center mb-12">
<h1 className="text-4xl md:text-4xl text-gray-200 font-semibold">Projects</h1>
<div className= " w-24 h-1 bg-purple-500  mx-auto mt-4"  ></div>
<p className= "font-semibold  text-2xl sm:text-1xl text-gray-400 mx-auto mt-4 " >A showcase of the projects I have worked on, highlighting my skills and experience in various technologies</p>
</div>

<div className="grid grid-cols-1 md:grid-cols-2  justify-between md:gap-8">

{
projects.map((project)=>
(
  <div key={project.id}
  
  onClick={()=>
    handleclick(project)
  }
  
  className="backdrop-blur-md px-4 sm:px-9 py-1 sm:py-6 mb-10 w-full sm:w-[48%] md:w-full rounded-2xl border border-white bg-slate-600 md:py-2
  md:px-4 shadow-2xl overflow-hidden cursor-pointer hover:shadow-purple-500/50 hover:-translate-y-2 transition-transform duration-300">

<img src={project.image}  alt={project.title} className="w-full h-48 sm:w-full sm:h-48 rounded-xl object-cover" />

<div className="py-3 ">
<h1  className="text-white text-2xl font-semibold md:text-2xl ">{project.title}</h1>
</div>

<div className="py-3 ">
<p  className="text-gray-400 text-1xl font-semibold md:text-1xl line-clamp-3">{project.description}</p>
</div>

<div className="py-3"></div>

{project.tags.map((tag, index)=>
(

<span  key = {index} className="inline-block bg-[#251f38] text-xs font-semibold text-purple-500 rounded-full px-2 py-1 mr-2 mb-2">

{tag}
</span>



))}



  </div>







)
)

}



</div>


{
  data && (
<div className="bg-black flex  items-center justify-center bg-opacity-90 fixed inset-0 z-50 p-4">
<div className=" rounded-xl lg:w-full w-[90%] max-w-3xl relative overflow-hidden
bg-gray-900
shadow-2xl px-8 py-8
">
 <button
        onClick={() => setData(null)}
        className="absolute top-1 right-1 text-white bg-purple-600 hover:bg-purple-700 rounded-full w-8 h-8 flex items-center justify-center"
      >
        ✕
      </button>
<img
        src={data.image}
        alt={data.title}
        className="w-[95%] h-64 object-cover rounded-xl  bg-slate-900 mt-3 "
      />
 <h2 className="text-white text-1xl font-bold mb-3 mt-3">{data.title}</h2>

<p className="text-gray-500 text-1xl  font-light mb-3">{data.description}</p>

{data.tags.map((tag,index)=>
(
<span  key = {index} className="inline-block bg-[#251f38] text-xs font-semibold text-purple-500 rounded-full px-2 py-1 mr-2 mb-2">

{tag}
</span>


))}

<div className="flex flex-row gap-4 mt-2 ">
<a
                    href={data.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-1/2 bg-gray-800 hover:bg-purple-800 text-gray-400 lg:px-6 lg:py-2 px-2 py-1 rounded-xl lg:text-xl text-sm font-semibold text-center"
                  >
                    View Code
                  </a>
                  <a
                    href={data.webapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-1/2 bg-purple-600 hover:bg-purple-800 text-white lg:px-6 lg:py-2 px-2 py-1 rounded-xl lg:text-xl text-sm font-semibold text-center"
                  >
                    View Live
                  </a>



</div>




</div>


</div>
  )
}







</section>
  )
}
export default Projects