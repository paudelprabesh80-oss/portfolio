import { Typewriter } from 'react-simple-typewriter';
import myphoto from '../assets/myphoto.jpg';
const Section = () => {
  return (
    <section 
    id='about'
    className="flex flex-col md:flex-row items-center mt-6 md:mt-28 md:px-[7vw]">
      <div className="md:w-1/2 mt-8 text-center md:text-left md:ml-28 ">
        <h1 className="text-base md:text-4xl font-bold text-white">Hi, I am</h1>
        <h2 className="text-4xl sm:text-5xl md:text-5xl font-bold text-white mb-4 leading-tight">
          Prabesh Paudel
        </h2>
        <h3 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-4 text-[#8245ec] leading-tight">
          <span className="text-white">I am a </span>
          <Typewriter
            words={['Frontend Developer'
               
               , 'Coder']}
            loop={0} // 0 = infinite loop
            cursor
            cursorStyle="_"
            typeSpeed={100}
            deleteSpeed={50}
            delaySpeed={2000}
          />
        </h3>
        <p className="text-gray-300 font-light text-lg sm:text-xl md:text-1xl leading-relaxed md:font-light max-w-md mx-auto md:mx-0">
  I am a passionate developer with strong expertise in frontend technologies including HTML, CSS, JavaScript, and modern frameworks like React. Additionally, I possess solid knowledge of SQL databases, allowing me to design, query, and manage relational data effectively, and integrate backend data seamlessly into frontend applications. This combination of frontend skills and database understanding enables me to create full-featured, data-driven web applications.
</p>
<a href="./cv"
className='text-white bg-[#8245ec] px-8 py-3 rounded-full cursor-pointer hover:bg-[#9b5df5] transition duration-300 mt-10 text-lg font-bold inline-block'
 style={{
              background: 'linear-gradient(90deg, #8245ec, #a855f7)',
              boxShadow: '0 0 2px #8245ec, 0 0 2px #8245ec, 0 0 40px #8245ec',
            }}
>
Download CV
</a>



      </div>


<div className="md:w-1/2 mt-8 ">

<img src={myphoto} alt='prabeshpaudel' className='rounded-full w-[100px] h-[90px]'/>







</div>






    </section>
  );
};

export default Section;
