import React from 'react'

function Hero() {
  return (
 

<div class="relative flex flex-col items-center justify-center text-sm px-4 md:px-16 lg:px-24 xl:px-32 bg-black text-white">
    <div class="absolute top-28 -z-1 left-1/4 size-72 bg-purple-600 blur-[300px]"></div>
    <a href="https://prebuiltui.com" class="group flex items-center gap-2 rounded-full p-1 pr-3 mt-44 text-purple-100 bg-purple-200/15">
        <span class="bg-purple-800 text-white text-xs px-3.5 py-1 rounded-full">
            NEW
        </span>
        <p class="flex items-center gap-1">
            <span>Try 30 days free trial option </span>
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-chevron-right-icon lucide-chevron-right group-hover:translate-x-0.5 transition duration-300"><path d="m9 18 6-6-6-6"/></svg>
        </p>
    </a>




    <h1 class="text-5xl leading-[68px] md:text-6xl md:leading-[84px] font-medium max-w-2xl text-center">
        Free template to start your  
        <span class="mx-3 bg-gradient-to-r from-purple-500 to-purple-300 px-3 rounded-xl text-nowrap"> Every  in the default </span>
    </h1>
    <p class="text-base text-center text-slate-200 max-w-lg mt-6">
        No complexity. No noise. Just clean, reliable automation to boost your team’s efficiency.</p>
    <div class="flex items-center gap-4 mt-8">

<div class="relative inline-block p-0.5 rounded-full overflow-hidden hover:scale-105 transition duration-300 active:scale-100 before:content-[''] before:absolute before:inset-0 before:bg-[conic-gradient(from_0deg,_#9333EA,_#9333EA30,_#9333EA)] button-wrapper">
    <button class="relative z-10 bg-black text-white rounded-full px-8 py-3 font-medium text-sm">Click Me</button>
</div>


        <button class="bg-purple-600 hover:bg-purple-700 text-white rounded-full px-7 h-11">
            Get started
        </button>
        <button class="flex items-center gap-2 border border-purple-900 hover:bg-purple-950/50 transition rounded-full px-6 h-11 ">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-video-icon lucide-video"><path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5"/><rect x="2" y="6" width="14" height="12" rx="2"/></svg>
            <span>Watch demo</span>
        </button>
    </div>
    <div class="flex flex-wrap justify-center items-center gap-4 md:gap-14 mt-12">
        <p class="flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check-icon lucide-check size-5 text-purple-600"><path d="M20 6 9 17l-5-5"/></svg>
            <span class="text-slate-400">No credit card</span>
        </p>
        <p class="flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check-icon lucide-check size-5 text-purple-600"><path d="M20 6 9 17l-5-5"/></svg>
            <span class="text-slate-400">30 days free trial</span>
        </p>
        <p class="flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check-icon lucide-check size-5 text-purple-600"><path d="M20 6 9 17l-5-5"/></svg>
            <span class="text-slate-400">Setup in 10 minutes</span>
        </p>
    </div>
    <img src="https://data.textstudio.com/output/sample/animated/1/5/0/9/zainab-11-29051.gif"
        class="w-full rounded-[15px] max-w-4xl mt-16"
        alt="hero section showcase"
    />
    
</div>


  )
}

export default Hero
