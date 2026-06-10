function Intro() {
  const specs = [
    { value: "6.3", label: "Display Super Retina XDR", color: "text-blue-600" },
    { value: "A18 Pro", label: "Chip mais rápido", color: "text-orange-500" },
    { value: "48MP", label: "Sistema de câmera", color: "text-blue-600" },
    { value: "29h", label: "Bateria", color: "text-orange-500" },
  ];

  return (
    <section className="bg-black py-20 px-6">
        <div id="intro" className="-mt-38 pt-38 mb-20" ></div>
      <div className="max-w-5xl mx-auto text-center" id="intro" data-aos="fade-up" data-aos-duration="1000">
        <h1 className="text-6xl md:text-8xl font-bold mb-6 ">iPhone 17 Pro</h1>
        <p
          className="
                text-2xl md:text-4xl lg:text-5xl 
                mb-8 font-bold tracking-tight 
                bg-clip-text text-transparent
                bg-linear-to-r from-cyan-400 via-purple-500 to-pink-500
                bg-size-200
                animate-gradient-x
                "
        >
          Titânio. Tão forte. Tão leve. Tão pro.
        </p>
        <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-3xl mx-auto">
          O design mais refinado que já criamos. Titânio de grau aeroespacial.
          Chip A18 pro.
        </p>
      </div>

      <div data-aos="fade-up" data-aos-duration="1000" className="flex flex-col md:flex-row gap-4 justify-center items-center mb-16" >
        <button className="glow-bottom-rainbow relative bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-full text-lg font-medium transition-all duration-300 shadow-lg shadow-blue-500/50 cursor-pointer">
          Compre agora
        </button>
        <button className="glow-bottom-rainbow relative border-2 border-white rounded-full hover:bg-white hover:text-black text-white px-8 py-4 text-lg font-medium  transition-all duration-300 hover: scale-105 shadow-lg shadow-blue-500/50 cursor-pointer">
          Saiba Mais
        </button>
      </div>

      <div data-aos="fade-up" data-aos-duration="1000" className="grid grid-cols-2 md:grid-cols-4 gap-6 cursor-pointer mx-auto max-w-5xl">
        {specs.map((spec, index) => (
          <div
            key={index}
            className="bg-gray-900 rounded-2xl p-6 hover:bg-gray-700 transition-all duration-300 hover:scale-105"
          >
            <p className={`text-3xl font-bold ${spec.color}`}>{spec.value}</p>
            <p>{spec.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Intro;
