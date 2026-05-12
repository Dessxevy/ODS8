import { ArrowRight, ShieldCheck, TrendingUp, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import Card from '../components/ui/Card';

export default function Home() {
  return (
    <div className="pt-24 px-4 md:px-6 container mx-auto bg-[#ffffff]">
      <div className="grid grid-cols-12 gap-4 pb-12">

        {/* HERO */}
        <div className="col-span-12 lg:col-span-8 bg-linear-to-br from-[#A21942] to-[#310311] rounded-4xl p-8 md:p-12 relative overflow-hidden flex flex-col justify-center shadow-lg min-h-100">

          <div className="relative z-10 text-white">

            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-[#e7e9fc] text-[#A21942] text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-widest mb-6 inline-block"
            >
              ODS 8: Trabalho Digno
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-6xl font-extrabold leading-tight mb-6 max-w-2xl"
            >
              Trabalho Digno e <br />
              <span className="text-[#FCE7EF]">Crescimento Econômico</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-white/80 text-lg mb-8 max-w-lg font-medium"
            >
              Promover o crescimento econômico sustentado, inclusivo e o emprego digno e produtivo para todos.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap gap-4"
            >
              <Link
                to="/direitos"
                className="bg-[#FCE7EF] text-[#A21942] px-8 py-3.5 rounded-2xl font-extrabold text-sm shadow-xl hover:scale-105 transition-transform"
              >
                Conheça Seus Direitos
              </Link>
            </motion.div>

          </div>

          {/* ICONE BACKGROUND */}
          <div className="absolute -right-10 -bottom-10 opacity-10 pointer-events-none text-[#FCE7EF]">
            <TrendingUp size={400} />
          </div>

        </div>

        {/* SIDEBAR */}
        <div className="col-span-12 lg:col-span-4 bg-[#F8F4F5] rounded-4xl p-8 border border-[#A21942]/10 shadow-sm flex flex-col">

          <h3 className="text-[#A21942] font-extrabold text-lg mb-4 flex items-center gap-2">
            <span className="w-2 h-6 bg-[#A21942] rounded-full"></span>
            Impacto Social
          </h3>

          <p className="text-[#1A1A1A]/70 text-sm font-medium leading-relaxed mb-8">
            A ODS 8  tem como foco promover o crescimento econômico sustentável e a criação de empregos dignos,
            seguros e inclusivos para todas as pessoas.
          </p>
          
          <p className="text-[#1A1A1A]/70 text-sm font-medium leading-relaxed mb-8">
            Seu impacto social está diretamente ligado à valorização do trabalho humano como um direito fundamental,
            garantindo mais dignidade e qualidade de vida.
          </p>
          
          <p className="text-[#1A1A1A]/70 text-sm font-medium leading-relaxed mb-8">
            Um dos principais objetivos é o combate ao trabalho escravo, ao trabalho infantil e a outras formas de exploração laboral,
            que ainda afetam milhões de pessoas no mundo.
            Além disso, a ODS 8 busca assegurar condições de trabalho justas, seguras e saudáveis, com remuneração adequada
            e respeito aos direitos dos trabalhadores.
          </p>

          <div className="mt-auto space-y-4">

            <div className="bg-linear-to-br from-[#c04a6e] to-[#c78096] p-4 rounded-2xl border border-[#A21942]/10">
              <p className="text-[10px] font-extrabold text-shadow-white uppercase tracking-widest mb-1">
                Foco Principal
              </p>
              <p className="text-xl font-extrabold text-white">
                Redução da Pobreza
              </p>
            </div>

            <div className="bg-linear-to-br from-[#c04a6e] to-[#c78096] p-4 rounded-2xl border border-[#A21942]/10">
              <p className="text-[10px] font-extrabold text-shadow-white uppercase tracking-widest mb-1">
                Meta 2030
              </p>
              <p className="text-xl font-extrabold text-white">
                Pleno Emprego
              </p>
            </div>

          </div>

        </div>

        {/* CARDS */}
        <div className="col-span-12 md:col-span-4 h-full">
          <Card
            title="Proteção Integral"
            description="Leis que garantem segurança física e psicológica no trabalho."
            icon={ShieldCheck}
            variant="rose"
          />
        </div>

        <div className="col-span-12 md:col-span-4 h-full">
          <Card
            title="Ação Coletiva"
            description="Fortalecer sindicatos e garantir justiça no mercado de trabalho."
            icon={Users}
            variant="rose"
          />
        </div>
        {/* CTA */}
        <div className="col-span-12 md:col-span-4">

          <div className="bg-linear-to-br  from-[#A21942] to-[#310311]  text-white p-8 rounded-4xl shadow-sm flex flex-col justify-between h-full">

            <div>
              <h3 className="text-2xl font-extrabold mb-2 tracking-tight italic">
                Pronto para denunciar?
              </h3>
              <p className="text-white/80 text-sm font-medium">
                Não aceite menos do que a dignidade que você merece.
              </p>
            </div>

            <Link
              to="/denunciar"
              className="mt-6 inline-flex items-center gap-2 font-extrabold text-[#FCE7EF]"
            >
              Ir para o canal <ArrowRight size={20} />
            </Link>

          </div>

        </div>

      </div>
    </div>
  );
}