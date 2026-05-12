import { CheckCircle2, Info, Globe2, Target } from 'lucide-react';
import { motion } from 'motion/react';

export default function About() {
  return (
    <div className="pt-24 pb-16 bg-[#F8F4F5]]">
      <section className="py-10 md:py-12">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-4xl mx-auto">

            {/* HEADER */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-16"
            >
              <h1 className="text-4xl md:text-5xl font-bold mb-6 text-[#A21942]">
                O que é a ODS 8?
              </h1>

              <p className="text-xl text-[#1A1A1A]/70">
                Promover o crescimento econômico sustentado, inclusivo e sustentável,
                emprego pleno e produtivo e trabalho decente para todos.
              </p>
            </motion.div>

            {/* IMAGEM + TEXTO */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">

              <div>
                <img
                  src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800&h=600"
                  alt="Work Environment"
                  className="rounded-3xl shadow-2xl"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="space-y-6">

                {/* ITEM 1 */}
                <div className="flex gap-4">

                  <div className="mt-1 bg-[#A21942]/10 p-2 rounded-lg text-[#A21942] shrink-0">
                    <Globe2 size={24} />
                  </div>

                  <div>
                    <h3 className="text-xl font-bold mb-2 text-[#A21942]">
                      Visão Global
                    </h3>

                    <p className="text-[#1A1A1A]/70">
                      Cerca de metade da população mundial ainda vive com baixa renda,
                      e nem sempre ter emprego garante saída da pobreza.
                    </p>
                  </div>
                </div>

                {/* ITEM 2 */}
                <div className="flex gap-4">

                  <div className="mt-1 bg-[#F5B5C8]/30 p-2 rounded-lg text-[#A21942] shrink-0">
                    <Target size={24} />
                  </div>

                  <div>
                    <h3 className="text-xl font-bold mb-2 text-[#A21942]">
                      Metas Principais
                    </h3>

                    <p className="text-[#1A1A1A]/70">
                      Promover crescimento econômico, produtividade e políticas de desenvolvimento sustentável.
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* FINAL SECTION */}

            <div className="bg-linear-to-br from-[#A21942] to-[#310311] text-white p-10 md:p-16 rounded-[40px] shadow-xl overflow-hidden relative">

              <div className="relative z-10">

                <h2 className="text-3xl font-extrabold mb-8 italic tracking-tight">
                  Por que isso importa?
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                  {[
                    "Redução da pobreza através de renda justa.",
                    "Igualdade de oportunidades para todos.",
                    "Erradicação do trabalho escravo e infantil.",
                    "Ambientes de trabalho seguros e protegidos.",
                  ].map((item, idx) => (
                    <div key={idx} className="flex gap-3 items-start">
                      <CheckCircle2 className="shrink-0 text-[#FCE7EF]" />
                      <span className="text-lg font-medium text-white/90">
                        {item}
                      </span>
                    </div>
                  ))}

                </div>
              </div>

              {/* ICON BACKGROUND */}
              <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none text-[#FCE7EF]">
                <Info size={140} />
              </div>

            </div>

          </div>
        </div>
      </section>
    </div>
  );
}