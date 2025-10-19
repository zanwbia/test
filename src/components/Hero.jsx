import React from 'react';

function Hero() {
  return (
    <div className="relative flex flex-col items-center justify-center text-sm px-4 md:px-16 lg:px-24 xl:px-32 bg-black text-white min-h-screen text-center overflow-hidden">

      {/* الخلفية الضبابية */}
      <div className="absolute top-28 -z-10 left-1/4 w-72 h-72 bg-purple-600 blur-[300px]" />

      {/* شارة التجربة */}
      <a
        href="https://prebuiltui.com"
        className="group flex items-center gap-2 rounded-full p-1 pr-3 mt-32 md:mt-44 text-purple-100 bg-purple-200/15"
      >
        <span className="bg-purple-800 text-white text-xs px-3.5 py-1 rounded-full">
          NEW
        </span>
        <p className="flex items-center gap-1 text-xs md:text-sm">
          <span>Try 30 days free trial option</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="group-hover:translate-x-0.5 transition duration-300"
          >
            <path d="m9 18 6-6-6-6" />
          </svg>
        </p>
      </a>

      {/* العنوان */}
      <h1 className="mt-6 text-3xl leading-tight sm:text-4xl md:text-5xl md:leading-[68px] lg:text-6xl lg:leading-[84px] font-medium max-w-2xl">
        Free template to start your
        <span className="mx-2 bg-gradient-to-r from-purple-500 to-purple-300 px-3 rounded-xl inline-block text-nowrap">
          Every in the default
        </span>
      </h1>

      {/* الوصف */}
      <p className="text-base text-slate-300 max-w-lg mt-6 px-4">
        No complexity. No noise. Just clean, reliable automation to boost your team’s efficiency.
      </p>

      {/* الأزرار */}
      <div className="flex flex-col sm:flex-row items-center gap-4 mt-8">
        <div className="relative inline-block p-0.5 rounded-full overflow-hidden hover:scale-105 transition duration-300 active:scale-100 before:content-[''] before:absolute before:inset-0 before:bg-[conic-gradient(from_0deg,_#9333EA,_#9333EA30,_#9333EA)]">
          <button className="relative z-10 bg-black text-white rounded-full px-8 py-3 font-medium text-sm w-full sm:w-auto">
            Click Me
          </button>
        </div>

        <button className="bg-purple-600 hover:bg-purple-700 text-white rounded-full px-7 h-11 w-full sm:w-auto">
          Get started
        </button>

        <button className="flex items-center justify-center gap-2 border border-purple-900 hover:bg-purple-950/50 transition rounded-full px-6 h-11 w-full sm:w-auto">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="22"
            height="22"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5" />
            <rect x="2" y="6" width="14" height="12" rx="2" />
          </svg>
          <span>Watch demo</span>
        </button>
      </div>

      {/* المميزات */}
      <div className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-3 sm:gap-6 md:gap-10 mt-12 text-xs md:text-sm">
        <p className="flex items-center gap-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-purple-600"
          >
            <path d="M20 6 9 17l-5-5" />
          </svg>
          <span className="text-slate-400">No credit card</span>
        </p>
        <p className="flex items-center gap-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-purple-600"
          >
            <path d="M20 6 9 17l-5-5" />
          </svg>
          <span className="text-slate-400">30 days free trial</span>
        </p>
        <p className="flex items-center gap-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-purple-600"
          >
            <path d="M20 6 9 17l-5-5" />
          </svg>
          <span className="text-slate-400">Setup in 10 minutes</span>
        </p>
      </div>

      {/* الصورة */}
      <img
        src="https://data.textstudio.com/output/sample/animated/1/5/0/9/zainab-11-29051.gif"
        className="w-full rounded-[15px] max-w-3xl mt-12 sm:mt-16"
        alt="hero section showcase"
      />
    </div>
  );
}

export default Hero;
