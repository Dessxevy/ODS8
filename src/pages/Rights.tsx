import {Clock, Umbrella, HeartPulse, Wallet, Briefcase, ShieldCheck, ArrowRight} from 'lucide-react';
import Card from '../components/ui/Card';
import { motion } from 'motion/react';

const rights = [
  {
    title: "Salário Justo",
    description: "Todo trabalhador tem direito a uma remuneração que garanta suas necessidades básicas e de sua família.",
    icon: Wallet,
    details: "Mínimo fixado por lei e irredutibilidade salarial."
  },
  {
    title: "Jornada de Trabalho",
    description: "Limite de horas semanais para garantir descanso e saúde mental.",
    icon: Clock,
    details: "Máximo de 44 horas semanais com horas extras pagas."
  },
  {
    title: "Férias Remuneradas",
    description: "Direito ao descanso anual com remuneração adicional.",
    icon: Umbrella,
    details: "30 dias após 12 meses de trabalho."
  },
  {
    title: "Segurança e Saúde",
    description: "Ambiente de trabalho seguro com prevenção de riscos.",
    icon: HeartPulse,
    details: "Normas de proteção ao trabalhador."
  },
  {
    title: "Estabilidade e FGTS",
    description: "Proteção financeira e garantias em caso de demissão.",
    icon: ShieldCheck,
    details: "Reserva vinculada ao tempo de serviço."
  },
  {
    title: "Liberdade Sindical",
    description: "Direito de associação para defesa coletiva de interesses.",
    icon: Briefcase,
    details: "Proteção contra práticas antissindicais."
  }
];

export default function Rights() {
  return (
    <div className="pt-24 pb-16 bg-light">

      <section className="section-padding">

        <div className="container mx-auto px-4 md:px-6">

          {/* HEADER */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="max-w-3xl mx-auto text-center mb-20"
          >
            <h1 className="text-[#A21942] text-4xl md:text-5xl font-serif font-bold mb-6 text-dark">
              Seus Direitos Fundamentais
            </h1>

            <p className="text-xl text-dark/70">
              Conhecer a legislação trabalhista é sua maior proteção.
              Aqui estão os pilares de um trabalho digno.
            </p>
          </motion.div>

          {/* CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

            {rights.map((right, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
              >
                <Card
                  title={right.title}
                  description={right.description}
                  icon={right.icon}
                >
                  <div className="mt-4 pt-4 border-t border-wine/10 text-xs font-bold text-wine uppercase tracking-widest">
                    {right.details}
                  </div>
                </Card>
              </motion.div>
            ))}

          </div>

          {/* CTA FINAL */}
          <div className="mt-20 p-8 md:p-12 bg-[#FCE7EF] border-[#F5B5C8] rounded-3xl text-center">

            <h3 className="text-[#A21942] text-2xl font-bold mb-4 text-dark">
              Ainda com dúvidas?
            </h3>

            <p className="text-[#A21942] mb-8 max-w-2xl mx-auto">
              Recomendamos consultar um advogado ou sindicato para casos específicos.
            </p>

            <a
              href="https://www.guiatrabalhista.com.br/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#A21942] inline-flex items-center gap-2 text-wine font-bold hover:underline"
            >
              Ver guia completo da CLT <ArrowRight size={16} />

            </a>
          </div>
        </div>
      </section>
    </div>
  );
}