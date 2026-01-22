import React from 'react'

function Page2() {
  return (
    <div className='bg-slate-200 relative w-full h-screen'>
        <div className="text absolute left-[70vh]">
             <h1 className='text-[8vh] font-semibold uppercase text-[#016D5A]'>Efficiency Redefined</h1>
        <p className='ml-1 text-slate-500'>Unlock Opportunities and Revolutionize Productivity with No.1 IT Company in India</p>
        </div>

        <div className="container pl-[40vh] flex justify-between absolute top-[25vh]">
  <div className="one h-[40vh] w-[20vw] relative group">
    <img
      className="w-full h-full object-cover transition-all duration-300 ease-in-out"
      src="https://beangates.com/icons/build1.jpg"
      alt=""
    />
    <div className="absolute top-0 left-0 w-full h-full bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all duration-300 ease-in-out">
      <h2 className="text-white text-2xl font-bold cursor-pointer">Build Your Future</h2>
    </div>
  </div>

  <div className="two h-[40vh] w-[20vw] relative group">
    <img
      className="w-full h-full object-cover transition-all duration-300 ease-in-out"
      src="https://beangates.com/icons/generate.jpg"
      alt=""
    />
    <div className="absolute top-0 left-0 w-full h-full bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all duration-300 ease-in-out">
      <h2 className="text-white text-2xl font-bold cursor-pointer">Generate Success</h2>
    </div>
  </div>

  <div className="three h-[40vh] w-[20vw] relative group">
    <img
      className="w-full h-full object-cover transition-all duration-300 ease-in-out"
      src="https://beangates.com/icons/SurfCloud.jpg"
      alt=""
    />
    <div className="absolute top-0 left-0 w-full h-full bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all duration-300 ease-in-out">
      <h2 className="text-white text-2xl font-bold cursor-pointer">Explore the Cloud</h2>
    </div>
  </div>
</div>


        <div className="icon absolute top-[67vh] w-full h-[30vh]">

        <div className="box flex items-center justify-between p-16">
          <img className='mongo h-[15vh]' src="https://beangates.com/Technology/meanstack.png" alt="" />
          <img className='mongo h-[15vh]' src="https://beangates.com/Technology/mongoDB.png" alt="" />
          <img className='mongo h-[15vh]' src="https://beangates.com/Technology/python-logo.png" alt="" />
          <img className='mongo h-[15vh]' src="https://beangates.com/Technology/c-sharp.png" alt="" />
          <img className='mongo h-[15vh]' src="https://beangates.com/Technology/phplogo.png" alt="" />
          <img className='mongo h-[15vh]' src="https://beangates.com/Technology/swfit.png" alt="" />
          <img className='mongo h-[15vh]' src="https://beangates.com/Technology/NETLogo.png" alt="" />
          <img className='mongo h-[15vh]' src="https://beangates.com/Technology/java.png" alt="" />
          <img className='mongo h-[15vh]'  src="https://beangates.com/Technology/react-native.png" alt="" />
        </div>

        </div>
       
    </div>
  )
}

export default Page2