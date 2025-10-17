import React, { useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import 'remixicon/fonts/remixicon.css'
const App = () => {
  const [showcontent, setshowcontent] = useState(false);
  useGSAP(() => {
    const tl = gsap.timeline();
    tl.to(".vi-mask-group", {
      rotate: 10,
      duration: 2,
      transformOrigin: "50% 50%",
      ease: "Power4.easeInOut"
    })
      .to(".vi-mask-group", {
        scale: 10,
        duration: 2,
        delay: -1.8,
        ease: "Expo.easeInOut",
        transformOrigin: "50% 50%",
        opacity: 0,
        onUpdate: function () {
          if (this.progress() >= .9) {
            document.querySelector(".svg").remove();
            setshowcontent(true);
            this.kill();
          }
        }
      })
  });

  useGSAP(() => {
    if (!showcontent) return;

    gsap.to(".main", {
      scale: 1,
      rotate: 0,
      duration: 2,
      delay: -1,
      ease: "Ease.easeInOut"
    });

    gsap.to(".sky", {
      scale: 1.3,
      rotate: 0,
      duration: 1.5,
      delay: -.8,
      ease: "Ease.easeInOut"
    });

    gsap.to(".bg", {
      scale: 1.3,
      rotate: 0,
      duration: 1.5,
      delay: -.8,
      ease: "Ease.easeInOut"
    });

    gsap.to(".character", {
      scale: 1.4,
      x: "-50%",
      bottom: "-25%",
      rotate: 0,
      duration: 1.5,
      delay: -.7,
      ease: "Ease.easeInOut"
    });

    gsap.to(".text", {
      scale: 1,
      rotate: 0,
      duration: 1.5,
      delay: -.8,
      ease: "Ease.easeInOut"
    });

    const scroll=document.querySelector(".icon");
    scroll.addEventListener("click",()=>{
      const divv=document.querySelector(".divv");
      divv.hidden=false;

    })
    const main = document.querySelector(".main");
    main?.addEventListener("mousemove", (e) => {
      const xMove = (e.clientX / window.innerWidth - 0.5) * 40;
      console.log(xMove)

      gsap.to(".imagediv .text", {
        x: `${xMove * 0.4}%`
      })
      gsap.to(".sky", {
        x: xMove
      })
      gsap.to(".bg", {
        x: xMove * 1.7
      })

    })
  }, [showcontent])



  return (
    <>
      <div className='svg flex items-center justify-center fixed top-0 left-0 z-[10] w-full h-screen overflow-hidden bg-black'>
        <svg viewBox="0 0 800 600" preserveAspectRatio='xMidYMid slice'>
          <defs>
            <mask id='viMask'>
              <rect width="100%" height="100%" fill='black' />
              <g className='vi-mask-group'>
                <text x="50%" y="50%" fontSize="250" textAnchor='middle' fill='white' dominantBaseline="middle" fontFamily='Arial Black'>
                  VI
                </text>
              </g>
            </mask>
          </defs>
          <image href='./bg.png' width="100%" height="100%" preserveAspectRatio='xMidYMid slice' mask='url(#viMask)' />
        </svg>
      </div>
      {showcontent && <div className='main w-full rotate-[-10deg] scale-[1.7]'>
        <div className='landing overflow-hidden relative w-full h-screen bg-black'>
          <div className='navbar w-full top-0 left-0 absolute z-[10] px-10 py-6 '>
            <div className='logo flex gap-7'>
              <div className='lines flex flex-col gap-1'>
                <div className='line w-10 h-1 bg-white'></div>
                <div className='line w-7 h-1 bg-white'></div>
                <div className='line w-4 h-1 bg-white'></div>
              </div>


              <h3 className='text-2xl -mt-[5px] leading-none text-white font-bold'>Rockstar</h3>
            </div>
          </div>
          <div className='imagediv relative overflow-hidden h-screen w-full'>
            <img className='sky absolute top-0 left-0 scale-[1.5] rotate-[-20deg] h-full w-full object-cover' src="./sky.png" alt="" />
            <img className='bg absolute top-0 left-0 h-full scale-[1.8] rotate-[-3deg] w-full object-cover' src="./bg.png" alt="" />
            <div className='text absolute text-white font-bold flex flex-col gap-3 top-0 left-1/2 scale-[1.4] rotate-[-20deg] -translate-x-1/2'>
              <h1 className='text-[8rem] leading-none -ml-40'>grand</h1>
              <h1 className='text-[8rem] leading-none ml-16'>theft</h1>
              <h1 className='text-[8rem] leading-none -ml-40'>auto</h1>
            </div>
            <img className='character object-cover absolute -bottom-[150%] left-1/2 -translate-x-1/2 h-[40vw] scale-[3] rotate-[-20deg]' src="./girlbg.png" alt="" />
          </div>
          <div className='btmbar text-white w-full bottom-0 left-0 absolute px-10 py-10 bg-gradient-to-t from-black to-transparent'>
            <div className='flex cursor-pointer items-center gap-4'>
              <i className="icon text-4xl ri-arrow-down-line"></i>
              <h3 className='text-xl font-semibold'>Scroll Down</h3>
            </div>
            <img className='absolute h-[40px] top-1/2 left-[45%] -tranlate-x-1/2 -translate-y-1/2' src="./ps5.png" alt="" />
          </div>
        </div>
        <div hidden className='divv w-full h-screen px-10 bg-black flex items-center justify-center'>
          <div className='cntr flex text-white w-full h-[80%] overflow-hidden'>
            <div className="limg relative h-full w-1/2 ">
              <img className='absolute top-1/2 h-[40vw] left-1/2 -translate-x-1/2 -translate-y-1/2' src="./imag.png " alt="" />
            </div>
            <div className="rg font-bold w-[40%]">
              <h1 className='text-4xl'>Still Hunting,</h1>
              <h1 className='text-4xl'>No Mercy!</h1>
              <p className='mt-10 text-xl font-semibold'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Sed odio voluptates at minus dolorum deleniti et tempore, accusantium, officiis cum eaque, doloremque consectetur?</p>
              <p className='mt-3 text-xl font-semibold'>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Laboriosam similique ea, eum et, harum provident officiis dignissimos in itaque saepe illum! Quod ullam animi illum magni tenetur excepturi adipisci, odit minus tempora, earum modi ratione.</p>
              <button className='cursor-pointer btn bg-yellow-500 px-6 py-6 mt-10 text-3xl text-black rounded-xs'>Download Now</button>
            </div>
          </div>

        </div>
      </div>}
    </>
  )
}

export default App
