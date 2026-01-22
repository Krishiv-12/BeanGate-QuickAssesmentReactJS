import React from 'react';
function Landing() {
  return (
    <div className='w-full h-screen p-14 bg-slate-200'>
      <div className="navbar p-5 flex items-center justify-between rounded-full w-full md:w-[90vw] h-20 bg-white">

        <div className="center w-24 md:w-32">
          <img className='ml-5 md:ml-10' src="https://th.bing.com/th/id/OIP.RB0inWL6BB46X47aaRbZDQHaB6?rs=1&pid=ImgDetMain" alt="Logo" />
        </div>
        
        <div className="right flex items-center space-x-4 md:space-x-6">
          <a className='text-gray-800 hover:text-[#016D5A]' href="">Home</a>
          <a className='text-gray-800 hover:text-[#016D5A]' href="">About</a>
          <a className='text-gray-800 hover:text-[#016D5A]' href="">Our Academy</a>
          <a className='text-gray-800 hover:text-[#016D5A]' href="">Help</a>
          <a className='text-gray-800 hover:text-[#016D5A]' href="">Contact</a>
          <button className='text-white bg-[#016D5A] px-4 py-3 rounded-3xl'>Contact Us</button>
        </div>
      </div>

      <div className="center h-[70vh] flex items-center justify-center pt-20 gap-8 flex-col text-center">
        <button className='bg-slate-500 px-6 py-2 rounded-3xl text-sm md:text-base'>⚡ New features out now!</button>
        {/* Animated Heading */}
        <h1 className='text-4xl md:text-6xl text-[#016D5A] animate-fadeIn'>
          BeanGate Is a <span className='text-[#1FF277] animate-slideIn'>Fastest Growing</span> IT Company In India
        </h1>
        <p className='text-slate-500 text-lg md:text-[3vh]'>
          Beangates is a leading IT company in India committed to revolutionizing business landscapes through innovative solutions. Helmed by a team of seasoned professionals who specialize in a wide range of IT solutions, Beangates prides itself on being a trusted partner for resolving unique challenges of businesses and offering them tailored end-to-end solutions that drive growth and enhance overall productivity.
        </p>
        <button className='bg-[#016D5A] px-8 mt-6 py-4 text-lg md:text-2xl text-white rounded-full transition-all duration-200 ease-in-out transform hover:bg-[#014c3d] hover:scale-105 hover:shadow-lg'>
          Client Registration
        </button>
      </div>
    </div>
  );
}

export default Landing;

