import { useRef, useState } from "react"
import emailjs from "@emailjs/browser";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
const Contact = ()=>
{

const form = useRef();
const [isent, setissent]= useState(false)


const sendemail = (e)=>
{
e.preventDefault();

emailjs

.sendForm(
  "service_1s3uv4g",
  "template_ibw5bjr",
  form.current,
  "R61odZxuPTVymQ82f"
)
.then(
  ()=>{
    setissent(true)
    form.current.reset()
       toast.success("Message sent successfully! ✅", {
            position: "top-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            theme: "dark",
          });
  },
  (error) => {
          console.error("Error sending message:", error);
          toast.error("Failed to send message. Please try again.", {
            position: "top-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            theme: "dark",
          });
        }
)



}






  return (
<section
id="contact"
className=" flex justify-center flex-col items-center py-24 pb-24 px-[12vw] md:px-[7vw] lg:px-[20vw] font-sans"


>
      <ToastContainer />
  <div className=" text-center mb-1g">

<h1 className="text-4xl font-bold text-white">Contact</h1>
  </div>
<div className= " w-28 h-1 bg-purple-500  mx-auto mt-3"  ></div>

<p className= "font-semibold text-center text-1xl sm:text-1xl text-gray-400 mx-auto mt-4 " >I’d love to hear from you—reach out for any opportunities or questions!</p>



<div className="w-full md:max-w-md p-6 bg-[#0d081f] border border-neutral-500  rounded-lg shadow-lg mt-8">
<div className=" text-center relative" >
<h1 className="text-2xl font-semibold text-white ">Connect with me</h1>
<span className="absolute right-20 top-1">🚀</span>
</div>

<form ref={form} onSubmit={sendemail}
className="flex flex-col space-y-4 mt-3"

>
<input
type="email"
  name="user_email"
className="w-full p-3 bg-slate-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-purple-500"
placeholder="Your Email"
/>
<input
type="text"
   name="user_name"
className="w-full p-3 bg-slate-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-purple-500"
placeholder="Your Name"
/>
<input
type="text"
     name="subject"
className="w-full p-3 bg-slate-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-purple-500"
placeholder="Subject"
/>
<textarea
type="Message"
   name="message"
rows= "4"
required
className="w-full p-3 bg-slate-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:border-purple-500 "
placeholder="Message"
/>
     <button
            type="submit"
            className="w-full bg-gradient-to-r from-purple-600 to-pink-500 py-3 text-white font-semibold rounded-md hover:opacity-90 transition"
          >
            Send
          </button>




</form>







</div>





</section>
  )
}
export default Contact