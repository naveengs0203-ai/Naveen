function Hero() {
  return (
    <section className="relative h-screen overflow-hidden bg-black">
      <div className="absolute top-16 bottom-0 right-0 left-0 z-0">
        <img
          src="/src/assets/img/appleIphoneIMages/hero__bdntboqignj6_xlarge.jpg"
          alt="Header da página escrito Iphone 17 Pro"
          className="w-full h-full object-cover object-top translate-y-10 opacity-90"
        />
        <div className="absolute inset-0 bg-linear-to-b from-black/30 via-transparent to-black/80"></div>
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-6 translate-y-58" data-aos="fade-up" data-aos-duration="1000">
          <button
            className=" bg-blue-700 hover:bg-blue-600 
                px-5 py-3 rounded-4xl 
                text-white font-bold text-xl 
                shadow-2xl transition hover:scale-105 cursor-pointer">
            Comprar
          </button>

          <p className="text-gray-300 text-lg tracking-wide">
            A partir de{" "}
            <span className="text-white font-semibold">R$ 958,25/mês</span> ou{" "}
            <span className="text-white font-semibold">R$ 11.499*</span>
          </p>
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 z-10 animate-bounce" >
        <a href="#intro">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2.1}
            stroke="currentColor"
            className="size-6 cursor-pointer"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m19.5 8.25-7.5 7.5-7.5-7.5"
            />
          </svg>
        </a>
      </div>
    </section>
  );
}

export default Hero;
