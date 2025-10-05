import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram, FaYoutube } from "react-icons/fa";
const Footer = ()=>
{


const  handlescroll = (sectionid)=>
{
const section = document.getElementById(sectionid)
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }

}







return (
<footer
className="py-24 pb-24 px-[12vw] md:px-[7vw] lg:px-[16vw] "
>

<div className="text-white text-center mx-auto">
 <h1 className="text-2xl font-bold text-purple-500">Prabesh Paudel</h1> 

<nav className="flex flex-wrap justify-center space-x-5 md:space-x-6 mt-4">
{[

    { name: "About", id: "about" },
            { name: "Skills", id: "skills" },
            { name: "Projects", id: "project" },
            { name: "Education", id: "education" },

].map((item, index) => (
<button
key={index}
onClick={()=>
  handlescroll(item.id)
}
className="hover:text-purple-500 text-sm sm:text-base my-1 font-bold"
>
{item.name}
</button>


))}




</nav>

 <div className="flex flex-wrap justify-center space-x-4 mt-6">
          {[
            { icon: <FaFacebook />, link: "https://www.facebook.com/prabesh.poudel.220620" },
           
            { icon: <FaLinkedin />, link: "https://www.linkedin.com/in/prabesh-paudel-70b800377/" },
            { icon: <FaInstagram />, link: "https://www.instagram.com/prabesh7485/" },
           
            
          ].map((item, index) => (
            <a
              key={index}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xl hover:text-purple-500 transition-transform transform hover:scale-110"
            >
              {item.icon}
            </a>
          ))}
        </div>

        {/* Copyright Text */}
        <p className="text-sm text-gray-400 mt-6">
          © 2025 Prabesh Paudel. All rights reserved.
        </p>
</div>






</footer>







)

}
export default Footer