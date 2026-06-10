function Highlights() {
  const cds = [
    {
      value: "48MP",
      label: "Principal",
      text: "Sensor quad-pixel com foco automático",
      color: "text-blue-600",
    },
    {
      value: "12MP",
      label: "Ultra Wide",
      text: "Campo de visão de 120º com modo noturno",
      color: "text-orange-500",
    },
    {
      value: "12MP",
      label: "Telefoto 5x",
      text: "Zoom óptico de 5x com estabilização",
      color: "text-blue-600",
    },
  ];
  return (
    <section className="bg-black py-20 px-6" id="design">
      <div id="intro" className="-mt-32 pt-32 mb-20" data-aos="fade-up" data-aos-duration="3000" />{" "}
      <div className="max-w-7xl mx-auto space-y-24">
        <div className="text-center" data-aos="fade-up" data-aos-duration="1000">
          <h2 className="text-5xl md:text-6xl font-bold text-white">
            Design revolucionário
          </h2>
          <p className="mt-4 text-xl text-gray-400">
            Cada detalhe foi pensado pra criar a melhor experiência
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12" data-aos="fade-up" data-aos-duration="1000">
          <div className="bg-gray-900 rounded-3xl overflow-hidden">
            <img
              src="/src/assets/img/appleIphoneIMages/highlights_design_endframe__flnga0hibmeu_large.jpg"
              alt="Titânio"
              className="w-full h-80 md:h-96 object-cover"
            />
            <div className="p-8">
              <h3 className="text-3xl font-bold text-white mb-3">
                Titânio Premium
              </h3>
              <p className="text-gray-300 leading-relaxed">
                Estrutura em titânio de grau aeroespacial. O smartphone mais
                forte e leve já criado.
              </p>
            </div>
          </div>

          <div className="bg-gray-900 rounded-3xl overflow-hidden">
            <img
              src="/src/assets/img/appleIphoneIMages/highlights_ios__empnwsdz698i_large.jpg"
              alt="iOS 26"
              className="w-full h-80 md:h-96 object-cover"
            />
            <div className="p-8">
              <h3 className="text-3xl font-bold text-white mb-3">iOS 26.1</h3>
              <p className="text-gray-300 leading-relaxed">
                O sistema operacional mais avançado do mundo com Apple
                Intelligence integrada.
              </p>
            </div>
          </div>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="bg-gray-900 rounded-3xl p-12 md:p-16" data-aos="fade-up" data-aos-duration="1000">
            <h3 className="text-5xl md:text-6xl font-black text-white mb-4">
              A18 Pro
            </h3>
            <p className="text-xl text-gray-400 mb-10">
              O chip mais poderoso já colocado em um smartphone
            </p>

            <img
              src="../../src/assets/img/appleIphoneIMages/iphone-17-pro-traseira-frente.jpg"
              alt="A18 Pro"
              className="w-full max-w-3xl mx-auto rounded-2xl mb-12"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-8 text-lg">
              <div className="flex items-center gap-4">
                <div className="w-2 h-2 bg-cyan-500 rounded-full" />
                <span className="text-gray-200">CPU até 20% mais rápida</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-2 h-2 bg-cyan-500 rounded-full" />
                <span className="text-gray-200">
                  GPU até 25% mais eficiente
                </span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-2 h-2 bg-cyan-500 rounded-full" />
                <span className="text-gray-200">
                  Neural Engine de 16 núcleos
                </span>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-2 h-2 bg-cyan-500 rounded-full" />
                <span className="text-gray-200">
                  Ray tracing acelerado por hardware
                </span>
              </div>
            </div>
          </div>
        </div>
        <div id="camera" className="text-center" data-aos="fade-up" data-aos-duration="1000">
          <h3 className="text-4xl font-bold mb-10">
            Sistema de câmera Pro avançado
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 cursor-pointer mx-auto max-w-5xl">
            {cds.map((cd, index) => (
              <div
                key={index}
                className="
        group relative
        bg-gray-900 rounded-2xl p-6 
        overflow-hidden
        transition-all duration-300 
        hover:scale-105 
        hover:shadow-2xl hover:shadow-cyan-500/20
      "
              >
                <div className="absolute inset-0 bg-linear-to-br from-cyan-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                <div className="relative z-10">
                  <p className={`text-3xl font-bold ${cd.color}`}>{cd.value}</p>
                  <p className="text-xl font-semibold">{cd.label}</p>
                  <p className="text-gray-300 mt-2">{cd.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Highlights;
