





import './App.css'
import BlurBlob from './BlurBlob'
import Section from './component/about'
import Contact from './component/contact'
import Education from './component/education'
import Footer from './component/footer'
import Navbar from './component/navbar'
import Projects from './component/project'
import Skills from './component/skills'

function App() {


  return (
    <>
    <div className="bg-[#050414]">

         <BlurBlob position={{ top: '35%', left: '20%' }} size={{ width: '30%', height: '40%' }} />

      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
      
   <Navbar/>
   <div className=" pt-20">


   <Section/>
   <Skills/>
   <Projects/>
   <Education/>
   <Contact/>
   <Footer/>
   </div>
 


    </div>
    </>
  )
}

export default App

