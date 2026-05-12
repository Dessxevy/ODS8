import { useState, FormEvent } from 'react';
import { AlertCircle, CheckCircle2, ShieldAlert, Send } from 'lucide-react';
import { motion } from 'motion/react';

export default function Reports() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    type: 'Jornada Excessiva',
    description: '',
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    console.log('Enviando denúncia:', formData);
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <div className="pt-24 pb-16 min-h-screen flex items-center justify-center bg-light">

      <div className="container mx-auto px-4 md:px-6 flex flex-col items-center">

        <div className="max-w-2xl w-full">

          {/* HEADER */}
          <div className="text-center mb-10">

            <div className="inline-flex p-3 bg-wine/10 text-[#A21942] rounded-full mb-4">
              <ShieldAlert size={32} />
            </div>

            <h1 className="text-[#A21942] text-3xl font-serif font-bold mb-4">
              Portal de Denúncias
            </h1>

            <p className="text-black">
              Esta é uma simulação educacional. Em casos reais, procure o Ministério do Trabalho ou Disque 158.
            </p>

          </div>

          {/* CARD */}
          <motion.div
            className="bg-linear-to-br from-[#A21942] to-[#310311] p-8 md:p-12 rounded-[40px] shadow-sm border border-wine/10"
            animate={isSubmitted ? { scale: [1, 1.02, 1] } : {}}
          >

            {/* SUCCESS STATE */}
            {isSubmitted ? (
              <div className="text-center py-10">

                <CheckCircle2 size={64} className="mx-auto text-white mb-6" />

                <h3 className="text-2xl font-extrabold text-white mb-2">
                  Denúncia Recebida (Simulação)
                </h3>

                <p className="text-white font-medium">
                  Sua denúncia foi registrada na simulação educacional.
                </p>

                <button
                  onClick={() => setIsSubmitted(false)}
                  className="mt-8 text-white font-extrabold hover:underline"
                >
                  Fazer outra denúncia
                </button>

              </div>
            ) : (

              <form onSubmit={handleSubmit} className="space-y-6">

                {/* NAME + TYPE */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                  <div>
                    <label className="block text-[10px] font-extrabold text-white/80 uppercase tracking-widest mb-2 ml-1">
                      Nome (Opcional)
                    </label>

                    <input
                      type="text"
                      placeholder="Ex: João Silva"
                      className="w-full px-5 py-3.5 bg-light rounded-2xl border border-wine/10 focus:border-wine outline-none text-white/80 font-medium"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-extrabold text-white/80 uppercase tracking-widest mb-2 ml-1">
                      Tipo de Problema
                    </label>

                    <select
                      className="w-full px-5 py-3.5 bg-light rounded-2xl border border-wine/10 focus:border-wine outline-none text-white/80 font-medium"
                      value={formData.type}
                      onChange={(e) =>
                        setFormData({ ...formData, type: e.target.value })
                      }
                    >
                      <option className="text-black">Jornada Excessiva</option>
                      <option className="text-black">Ambiente Inseguro</option>
                      <option className="text-black">Assédio Moral/Sexual</option>
                      <option className="text-black">Salário Atrasado</option>
                      <option className="text-black">Outros</option>
                    </select>

                  </div>
                </div>

                {/* DESCRIPTION */}
                <div>
                  <label className="block text-[10px] font-extrabold text-white/80 uppercase tracking-widest mb-2 ml-1">
                    Descrição dos Fatos
                  </label>

                  <textarea
                    rows={4}
                    required
                    placeholder="Relate o ocorrido com detalhes..."
                    className="w-full px-5 py-4 bg-light rounded-2xl border border-wine/10 focus:border-wine outline-none resize-none text-white/80 font-medium"
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                  />
                </div>

                {/* INFO BOX */}
                <div className="bg-wine/5 border border-wine/10 p-4 rounded-2xl flex gap-3 text-white text-xs font-medium">

                  <AlertCircle size={18} className="shrink-0 text-wine" />

                  <p>
                    Lembre-se: denúncias reais são sigilosas. Esta é apenas uma interface educacional.{" "}
                    Para denúncias oficiais, acesse os{" "}
                    <a
                      href="https://www.gov.br/pt-br/servicos/realizar-denuncia-trabalhista"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white font-extrabold underline hover:opacity-80 transition"
                    >
                      canais oficiais do governo
                    </a>.
                  </p>

                </div>

                {/* BUTTON */}
                <button
                  type="submit"
              className="w-full bg-[#FCE7EF] text-[#A21942] py-4 rounded-2xl font-extrabold flex items-center justify-center gap-2 hover:bg-[#F5B5C8] shadow-md transition-colors"
                >
                  <Send size={18} />
                  Enviar Denúncia
                </button>

              </form>
            )}

          </motion.div>

        </div>
      </div>
    </div>
  );
}