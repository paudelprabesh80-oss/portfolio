import { useState } from "react";
import { FaLinkedin } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { CiMenuBurger } from "react-icons/ci";
import { RxCross2 } from "react-icons/rx";
import { useEffect } from "react";
const Navbar = ()=>
{
  const [linkcolor, selinkcolor] = useState('')

const [smallscreen, setsmallscreen] = useState(false)

const[isscrolled, setisscrolled] = useState(false)


useEffect(()=>
{
const handlescroll =()=>
{
  setisscrolled(window.scrollY > 50)
};
window.addEventListener("scroll", handlescroll)
return ()=>  window.removeEventListener("scroll", handlescroll);



},[])
const items = [
  {
    id:"about", label: "About"
  },
  {
    id:"skills", label: "Skills"
  },
  {
    id:"project", label: "Projects"
  }, 
   {
    id:"education", label: "Education"
  }, 
]
const handleclick =(sectionid)=>
{
selinkcolor(sectionid)


const section = document.getElementById(sectionid)

if(section)
{
  section.scrollIntoView({behavior: "smooth"})
}
setsmallscreen(false)
}


  return (
  
<nav
className={`fixed top-0 h-16 w-full z-50 transition duration-300 px-[7vw] md:px-[7vw] lg:px-[20vw] bg-transparent text-white  ${
        isscrolled ? "bg-[#050414] bg-opacity-50 backdrop-blur-md shadow-md" : "bg-transparent"
      }`}
  
>
<div className="flex justify-between  items-center h-full">

      <div className=" text-lg font-semibold cursor-pointer">

          <span className="text-[#8245ec]">&lt;</span>
          <span className="text-white">Prabesh</span>
          <span className="text-[#8245ec]">/</span>
          <span className="text-white">Paudel</span>
          <span className="text-[#8245ec]">&gt;</span>
        </div>



<ul className="hidden md:flex flex-row space-x-10 ">

{items.map((item, index)=>
(

<li key={index}
className={` cursor-pointer text-white hover:text-[#8245ec] ${linkcolor=== item.id ? "text-[#8245ec]": ""}`}

   >
    
    <button  onClick={() => handleclick(item.id)} >{item.label}</button>
    
    
    </li>
)
)}

</ul>

<div className=" hidden ml-4 md:flex flex-row items-center space-x-8">
  <span className="hover:text-[#8245ec] cursor-pointer"><FaLinkedin size={22} /></span>
  <span className="hover:text-[#8245ec] cursor-pointer"><FaGithub size={22} /></span>
</div>




<div className=" md:hidden ">

{smallscreen=== true?


<span className="cursor-pointer  " 
onClick={() => setsmallscreen(false)}
><RxCross2 size={25} /></span>
:
<span  className="cursor-pointer  "

onClick={() => setsmallscreen(true)}
><CiMenuBurger size={25} />
</span>

}
</div>
</div>

{
  smallscreen && (
   
    

<div className=" md:hidden flex  shadow-lg transition-all duration-300
flex-col  bg-[#050414]  mt-8  ml-14 rounded-lg w-4/5 items-center bg-opacity-70 backdrop-filter backdrop-blur-lg">

    <ul className=" space-y-6  p-4 ">

{items.map((item, index)=>
(

<li key={index}
className={` cursor-pointer text-white hover:text-[#8245ec] ${linkcolor=== item.id ? "text-[#8245ec]": ""}`}

   >
    
    <button  onClick={() => handleclick(item.id)} >{item.label}</button>
    
    
    </li>

)
)}

</ul>

<div className=" md:hidden  flex flex-row space-x-6 p-4">
  <span className="hover:text-[#8245ec] cursor-pointer"><FaLinkedin size={22} /></span>
  <span className="hover:text-[#8245ec] cursor-pointer"><FaGithub size={22} /></span>
</div>
</div>
  )
  
}

</nav>
  
  )
}
export default Navbar;