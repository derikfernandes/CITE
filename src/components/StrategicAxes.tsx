import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Zap, Brain, Activity, ChevronDown, Radio, Cpu, Users, X, Map } from 'lucide-react';
import { AxisDetail } from './AxisDetail';

interface StrategicAxesProps {
  onSelect?: (axis: string) => void;
  selectedAxisId: string | null;
  onSelectAxis: (id: string | null) => void;
}

const entendePassos = ['Integração', 'Indicadores', 'Níveis'];
const executaItens = ['Alerta', 'Protocolo de ação', 'Transparência e comunicação'];
const metodologiaNiveisUrl = 'https://i.ibb.co/sJRnWdsh/8ee0195e-9a69-451f-975c-baf02f09fa3e.png';
const mapaCiteUrl = 'https://i.ibb.co/C5Kzyn92/Mapa-CITE.png';

const escutaItens = [
  {
    id: 'sensores',
    label: 'Sensores',
    icon: Radio,
    stats: [
      { value: '1691', label: 'câmeras' },
      { value: '42', label: 'estações meteorológicas' },
      { value: '199', label: 'Semáforos inteligentes' },
      { value: '142', label: 'radares de velocidade' },
    ],
  },
  {
    id: 'sistemas',
    label: 'Sistemas',
    icon: Cpu,
    stats: [
      { value: '187', label: 'sistemas' },
    ],
  },
  {
    id: 'pessoas',
    label: 'Pessoas',
    icon: Users,
    stats: [
      { value: '1,4 milhão', label: 'de ligações/ano' },
    ],
  },
];

export const StrategicAxes = ({ onSelect, selectedAxisId, onSelectAxis }: StrategicAxesProps) => {
  const [escutaOpen, setEscutaOpen] = useState(false);
  const [entendeOpen, setEntendeOpen] = useState(false);
  const [executaOpen, setExecutaOpen] = useState(false);
  const [metodologiaAberta, setMetodologiaAberta] = useState(false);
  const [videoAberto, setVideoAberto] = useState(false);
  const [mapaAberto, setMapaAberto] = useState(false);
  const [openEscutaItem, setOpenEscutaItem] = useState<string | null>(null);
  const escutaSelecionado = escutaItens.find((item) => item.id === openEscutaItem);
  const IconeEscuta = escutaSelecionado?.icon;

  useEffect(() => {
    if (!escutaOpen) return;
    const timer = window.setTimeout(() => {
      document.getElementById('escuta-itens')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 180);
    return () => window.clearTimeout(timer);
  }, [escutaOpen]);

  useEffect(() => {
    if (!entendeOpen) return;
    const timer = window.setTimeout(() => {
      document.getElementById('entende-passos')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 180);
    return () => window.clearTimeout(timer);
  }, [entendeOpen]);

  useEffect(() => {
    if (!executaOpen) return;
    const timer = window.setTimeout(() => {
      document.getElementById('executa-itens')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 180);
    return () => window.clearTimeout(timer);
  }, [executaOpen]);

  const axes = [
    {
      id: 'escuta',
      title: 'CAPTAR',
      subtitle: 'Cidade que escuta',
      desc: 'Como escutamos, vemos e sentimos nossa cidade',
      icon: <Activity size={24} />,
      content: {
        done: {
          text: "Ouve o cidadão e transforma em dado",
          media: [
            { 
              type: 'image' as const, 
              url: 'https://i.ibb.co/xSgFFMx2/Sr-Jose3.png', 
              thumbnail: 'https://i.ibb.co/xSgFFMx2/Sr-Jose3.png',
              caption: 'Seu José: Humanização e Atendimento',
              details: {
                title: 'WhatsApp 156: O Seu José',
                items: [
                  'Uso de Inteligência Artificial e Chatbot especializado',
                  'Cadastramento de protocolos com envio de fotos pelo cidadão',
                  'Transição fluida para atendimento humano quando necessário',
                  'Disponibilidade 24/7 para registro de ocorrências'
                ]
              }
            },
            { 
              type: 'image' as const, 
              url: 'https://i.ibb.co/zWjz6Y6t/term-metro-do-156.png', 
              thumbnail: 'https://i.ibb.co/zWjz6Y6t/term-metro-do-156.png',
              caption: 'Termômetro do 156: Monitoramento de Satisfação',
              details: {
                title: 'Termômetro do 156',
                items: [
                  'Acompanhamento diário dos assuntos mais citados pela população',
                  'Monitoramento georreferenciado por região, bairro e endereço',
                  'Análise de tendências e produção de relatórios semanais'
                ],
                dashboardUrl: 'https://datastudio.google.com/reporting/347de84c-3304-4d05-bfc0-a9fe28916b0f/page/p_oixeu6ohyd'
              }
            },
            { 
              type: 'image' as const, 
              url: 'https://i.ibb.co/dsNQf3jy/156-tempo.jpg', 
              thumbnail: 'https://i.ibb.co/dsNQf3jy/156-tempo.jpg',
              caption: 'Melhoria de Procedimentos: Eficiência e Gestão',
              details: {
                title: 'Melhoria de Procedimentos 156',
                items: [
                  'Inclusão de novas URAs para otimização do fluxo',
                  'Acompanhamento diário do tempo médio de atendimento',
                  'Revisão contínua de procedimentos operacionais',
                  'Acompanhamento mensal da assertividade no agendamento de consultas e exames'
                ]
              }
            }
          ]
        },
        todo: {
          text: "1- Meta 100 serviços no Seu José\n2- Implementação de Previsão de dados",
          media: [
            {
              type: 'image' as const,
              url: 'https://i.ibb.co/xSgFFMx2/Sr-Jose3.png',
              thumbnail: 'https://i.ibb.co/xSgFFMx2/Sr-Jose3.png',
              caption: 'Seu José 2.0: Expansão e IA',
              details: {
                title: 'Meta: 100 Serviços Digitalizados',
                items: [
                  'Trazer protocolos do aplicativo São José Viva',
                  'IA + Treinamento: Responder protocolos com maior precisão e velocidade',
                  'IA para análise de fotos e realização de perguntas necessárias/complementares'
                ]
              }
            },
            {
              type: 'image' as const,
              url: 'https://i.ibb.co/zWjz6Y6t/term-metro-do-156.png',
              thumbnail: 'https://i.ibb.co/zWjz6Y6t/term-metro-do-156.png',
              caption: 'Termômetro 156: Inteligência de Campo',
              details: {
                title: 'Integração e Geolocalização',
                items: [
                  'Trabalho conjunto com SMC: Vincular protocolos por endereço e responder em lote',
                  'Lei da Inovação: Instituto Foton - Algoritmos quânticos para previsão'
                ]
              }
            }
          ]
        }
      }
    },
    {
      id: 'entende',
      title: 'ENTENDER',
      subtitle: 'Cidade que entende',
      desc: 'Como entendemos tudo que escutamos',
      icon: <Brain size={24} />,
      content: {
        done: {
          text: "Modernização da gestão municipal buscando processos inteligentes",
          media: [
            {
              type: 'image' as const,
              url: 'https://firebasestorage.googleapis.com/v0/b/criasai.appspot.com/o/Cidade%20inteligente%2FCite%20-16.png?alt=media&token=8a1a7aac-2ce0-4874-9532-412e039e2378',
              thumbnail: 'https://firebasestorage.googleapis.com/v0/b/criasai.appspot.com/o/Cidade%20inteligente%2FCite%20-16.png?alt=media&token=8a1a7aac-2ce0-4874-9532-412e039e2378',
              caption: 'Processos Inteligentes: Eficiência Máxima',
              details: {
                title: 'Processos Inteligentes',
                items: [
                  'Metodologia Própria: Criação de processos inteligentes',
                  {
                    text: 'Lei da Inovação: Plataforma APROVA para automatização',
                    type: 'gallery',
                    galleryImages: [
                      'https://i.ibb.co/8L87ySMF/Aprova-1.png',
                      'https://i.ibb.co/20TPKyZw/Aprova-2.png',
                      'https://i.ibb.co/ZzdWn467/Aprova-3.png'
                    ]
                  },
                  'Lei SandBox: Projeto dr. Licita'
                ]
              }
            },
            {
              type: 'custom' as const,
              url: 'animation',
              caption: 'Controladoria Moderna: Governança e Transparência',
              details: {
                title: 'Controladoria Moderna',
                items: [
                  'Painel da controladoria: Controle moderno e por dados e focado na prevenção',
                  'Ciclo de visitas: Análise de problemas complexos de políticas públicas'
                ],
                dashboardUrl: 'https://datastudio.google.com/u/0/reporting/347de84c-3304-4d05-bfc0-a9fe28916b0f/page/p_d4jj6wl0cd'
              }
            }
          ]
        },
        todo: {
          text: "Encontrar 20 processos críticos, e transformar em processos inteligentes",
          media: [
            {
              type: 'image' as const,
              url: 'https://firebasestorage.googleapis.com/v0/b/criasai.appspot.com/o/Cidade%20inteligente%2FCite%20-16.png?alt=media&token=8a1a7aac-2ce0-4874-9532-412e039e2378',
              thumbnail: 'https://firebasestorage.googleapis.com/v0/b/criasai.appspot.com/o/Cidade%20inteligente%2FCite%20-16.png?alt=media&token=8a1a7aac-2ce0-4874-9532-412e039e2378',
              caption: 'Foco em Eficiência Operacional',
              details: {
                title: 'Processos Inteligentes',
                items: [
                  'Aplicar metodologia estratégica',
                  'Entender gargalos operacionais',
                  'Gerar eficiência sistêmica',
                  'Automatizar fluxos de trabalho',
                  'Acompanhar indicadores de eficiência'
                ]
              }
            }
          ]
        }
      }
    },
    {
      id: 'executa',
      title: 'AGIR',
      subtitle: 'Cidade que executa',
      desc: 'Como executamos os problemas que entendemos que estão acontecendo',
      icon: <Zap size={24} />,
      content: {
        done: {
          text: "Acompanhamento em tempo real das operações da cidade",
          media: [
            { 
              type: 'image' as const, 
              url: 'https://firebasestorage.googleapis.com/v0/b/criasai.appspot.com/o/Cidade%20inteligente%2FCITE%20-1.png?alt=media&token=70dcaebf-0325-411a-b1bc-6ebcda269bbb',
              thumbnail: 'https://firebasestorage.googleapis.com/v0/b/criasai.appspot.com/o/Cidade%20inteligente%2FCITE%20-1.png?alt=media&token=70dcaebf-0325-411a-b1bc-6ebcda269bbb',
              caption: '',
              details: {
                title: '',
                items: [
                  {
                    text: 'Metodologia',
                    type: 'gallery',
                    galleryImages: [
                      'https://firebasestorage.googleapis.com/v0/b/criasai.appspot.com/o/Cidade%20inteligente%2FCITE%20-2.png?alt=media&token=20e325e9-e8ae-4a4d-9bc6-2d161f5cfb21',
                      'https://firebasestorage.googleapis.com/v0/b/criasai.appspot.com/o/Cidade%20inteligente%2FCITE%20-3.png?alt=media&token=e9dfdaaf-fec1-4766-8483-8b282022c443'
                    ]
                  },
                  {
                    text: 'Lei da Inovação (CITEHUB)',
                    type: 'gallery',
                    galleryImages: [
                      'https://firebasestorage.googleapis.com/v0/b/criasai.appspot.com/o/Cidade%20inteligente%2FCITE%20-4.jpg?alt=media&token=2f92286a-52f9-45d0-9677-6853bf545f56',
                      'https://firebasestorage.googleapis.com/v0/b/criasai.appspot.com/o/Cidade%20inteligente%2FCITE%20-5.png?alt=media&token=2e62fbce-dbac-4709-a67b-9d16f41fdf1a'
                    ]
                  },
                  {
                    text: 'CITE Saúde',
                    type: 'gallery',
                    galleryImages: [
                      'https://firebasestorage.googleapis.com/v0/b/criasai.appspot.com/o/Cidade%20inteligente%2FCITE%20-6.png?alt=media&token=f93baae3-d422-4c0f-bca4-fffe45f73066'
                    ]
                  },
                  {
                    text: 'CITE SMC',
                    type: 'gallery',
                    galleryImages: [
                      'https://firebasestorage.googleapis.com/v0/b/criasai.appspot.com/o/Cidade%20inteligente%2FCITE%20-7.png?alt=media&token=f84ea16b-8372-4f18-8fb6-6334d497d628',
                      'https://firebasestorage.googleapis.com/v0/b/criasai.appspot.com/o/Cidade%20inteligente%2FCITE%20-8.png?alt=media&token=1ae5c0fe-fcf8-4c56-a59b-e858ccf050e7',
                      'https://firebasestorage.googleapis.com/v0/b/criasai.appspot.com/o/Cidade%20inteligente%2FCITE%20-9.png?alt=media&token=fb13e712-3341-4ee0-b500-640d1b159217'
                    ]
                  },
                  {
                    text: 'PMI (CITE PSR)',
                    type: 'gallery',
                    galleryImages: [
                      'https://firebasestorage.googleapis.com/v0/b/criasai.appspot.com/o/Cidade%20inteligente%2FCITE%20-10.png?alt=media&token=63261856-0c6e-4ae3-8435-0bf5c548aa81',
                      'https://firebasestorage.googleapis.com/v0/b/criasai.appspot.com/o/Cidade%20inteligente%2FCITE%20-11.jpeg?alt=media&token=e94027bc-7863-4477-815a-759aaea17aef'
                    ]
                  },
                  {
                    text: 'CITE SEMOB',
                    type: 'gallery',
                    galleryImages: [
                      'https://firebasestorage.googleapis.com/v0/b/criasai.appspot.com/o/Cidade%20inteligente%2FCITE%20-12.png?alt=media&token=e7828ead-fc83-4329-adf6-4ccf2302cf8a',
                      'https://www.youtube.com/watch?v=BtPnoV_gxiA',
                      'https://firebasestorage.googleapis.com/v0/b/criasai.appspot.com/o/Cidade%20inteligente%2FCITE%20-13.png?alt=media&token=7478739b-f822-422c-a3c6-ea3029a0bee0',
                      'https://www.youtube.com/watch?v=nuSGEKX_MPc&feature=youtu.be'
                    ]
                  }
                ]
              }
            }
          ]
        },
        todo: {
          text: "Deixar a operação da cidade no piloto automático",
          media: [
            { 
              type: 'image' as const, 
              url: 'https://firebasestorage.googleapis.com/v0/b/criasai.appspot.com/o/Cidade%20inteligente%2FCITE%20-1.png?alt=media&token=70dcaebf-0325-411a-b1bc-6ebcda269bbb',
              thumbnail: 'https://firebasestorage.googleapis.com/v0/b/criasai.appspot.com/o/Cidade%20inteligente%2FCITE%20-1.png?alt=media&token=70dcaebf-0325-411a-b1bc-6ebcda269bbb',
              caption: '',
              details: {
                title: '',
                items: [
                  'Implementar CITE para 10 áreas e cruzar dados de diferentes áreas',
                  {
                    text: 'Automatizar o acionamento dos alertas e protocolos',
                    type: 'gallery',
                    galleryImages: [
                      'https://firebasestorage.googleapis.com/v0/b/criasai.appspot.com/o/Cidade%20inteligente%2FCITE%20-14.png?alt=media&token=d3b603da-5d6d-4122-bc18-56bf16d713ba',
                      'https://firebasestorage.googleapis.com/v0/b/criasai.appspot.com/o/Cidade%20inteligente%2FCITE%20-15.png?alt=media&token=c55aa5d3-4634-47ce-9fbe-e00c137f44ce'
                    ]
                  }
                ]
              }
            }
          ]
        }
      }
    }
  ];

  const selectedAxis = axes.find(a => a.id === selectedAxisId);

  return (
    <div className="flex flex-col items-center gap-8 w-full max-w-6xl mx-auto px-4">
      <motion.div
        initial={false}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center gap-4"
      >
        <h3 className="text-4xl md:text-5xl font-black italic tracking-tighter uppercase text-white leading-none">
          COMO?
        </h3>
        <div className="w-12 h-px bg-sjc-accent/40" />
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full items-start">
        {axes.map((axis, index) => (
          <motion.div
            key={axis.id}
            initial={{ opacity: 0, y: 40 }}
            animate={{ 
              opacity: 1, 
              y: selectedAxisId === axis.id ? -40 : 0,
              scale: selectedAxisId && selectedAxisId !== axis.id ? 0.9 : 1
            }}
            transition={{ delay: index * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => {
              e.stopPropagation();
              onSelectAxis(axis.id);
              onSelect?.(axis.id);
            }}
            className={`group cursor-pointer relative flex flex-col items-center ${selectedAxisId === axis.id ? 'z-50' : 'z-10'}`}
          >
            <div className="relative w-full">
            {/* Connection Line */}
            {index < axes.length - 1 && (
              <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-[1px] bg-white/10 z-0" />
            )}

            <div className={`glass-card relative h-64 w-full p-6 flex flex-col items-center justify-between text-center transition-all duration-500 overflow-hidden ${selectedAxisId === axis.id ? 'border-sjc-accent ring-1 ring-sjc-accent/20' : 'hover:border-sjc-accent/40'}`}>
              {/* Box Background Glow */}
              <div className="absolute inset-0 bg-gradient-to-b from-sjc-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="relative z-10 flex h-16 flex-col items-center justify-center space-y-2">
                <motion.span 
                  layoutId={`axis-badge-${axis.id}`}
                  className="text-[10px] font-mono text-sjc-accent uppercase tracking-[0.4em] block opacity-80 group-hover:opacity-100 transition-all font-bold"
                >
                  {axis.title}
                </motion.span>
                <motion.h4 
                  layoutId={`axis-title-${axis.id}`}
                  className="text-2xl md:text-3xl font-black text-white uppercase tracking-tighter leading-tight"
                >
                  {axis.subtitle}
                </motion.h4>
              </div>

              <div className="relative z-10 p-3 rounded-full bg-white/[0.02] border border-white/5 text-gray-400 group-hover:text-sjc-accent group-hover:border-sjc-accent/20 transition-all">
                {axis.icon}
              </div>

              <p className="relative z-10 min-h-10 px-1 text-xs leading-snug text-gray-400 group-hover:text-gray-200">
                {axis.desc}
              </p>

              {/* Status Indicator */}
              <div className="relative z-10 flex items-center gap-2 pt-1">
                <div className="w-1 h-1 bg-sjc-accent rounded-full animate-pulse" />
                <span className="text-[7px] font-black uppercase text-sjc-accent/60 tracking-[0.4em]">Config_Ready</span>
              </div>

              {axis.id === 'executa' && (
                <button
                  type="button"
                  aria-label="Abrir mapa do CITE"
                  onClick={(e) => {
                    e.stopPropagation();
                    setMapaAberto(true);
                  }}
                  className="absolute top-3 right-3 z-20 flex items-center gap-1 rounded-full border border-white/15 bg-black/35 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white hover:border-white/40 hover:bg-black/55"
                >
                  <Map size={12} />
                  Mapa
                </button>
              )}
            </div>
            </div>

            {axis.id === 'escuta' && (
              <>
                <button
                  type="button"
                  aria-expanded={escutaOpen}
                  aria-controls="escuta-itens"
                  aria-label={escutaOpen ? 'Fechar Sensores, Sistemas e Pessoas' : 'Abrir Sensores, Sistemas e Pessoas'}
                  onClick={(e) => {
                    e.stopPropagation();
                    setEscutaOpen((open) => !open);
                    setOpenEscutaItem(null);
                  }}
                  className={`relative z-20 mt-3 flex h-9 w-9 items-center justify-center rounded-full border transition-all ${
                    escutaOpen
                      ? 'border-sjc-accent bg-white/10 text-white'
                      : 'border-white/15 bg-white/[0.03] text-gray-300 hover:border-white/40 hover:text-white'
                  }`}
                >
                  <ChevronDown
                    size={18}
                    className={`transition-transform duration-300 ${escutaOpen ? 'rotate-180' : ''}`}
                  />
                </button>

                <AnimatePresence>
                  {escutaOpen && (
                    <motion.div
                      id="escuta-itens"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                      onClick={(e) => e.stopPropagation()}
                      className="w-full overflow-hidden"
                    >
                      <div className="flex flex-col gap-2.5 w-full pt-3">
                        {escutaItens.map((item, itemIndex) => {
                          const Icon = item.icon;
                          const aberto = openEscutaItem === item.id;
                          return (
                            <motion.button
                              key={item.id}
                              type="button"
                              aria-expanded={aberto}
                              initial={{ opacity: 0, y: 18 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: itemIndex * 0.08, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                              onClick={() => setOpenEscutaItem(aberto ? null : item.id)}
                              className={`glass-card h-14 w-full px-4 flex items-center justify-center gap-2.5 transition-all ${aberto ? 'border-white/30 ring-1 ring-white/10' : 'hover:border-white/20'}`}
                            >
                              <Icon size={16} className="shrink-0 text-white" />
                              <span className="text-sm font-black uppercase tracking-tighter text-white">
                                {item.label}
                              </span>
                            </motion.button>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </>
            )}

            {axis.id === 'entende' && (
              <>
                <button
                  type="button"
                  aria-expanded={entendeOpen}
                  aria-controls="entende-passos"
                  aria-label={entendeOpen ? 'Fechar Integração, Indicadores e Níveis' : 'Abrir Integração, Indicadores e Níveis'}
                  onClick={(e) => {
                    e.stopPropagation();
                    setEntendeOpen((open) => !open);
                  }}
                  className={`relative z-20 mt-3 flex h-9 w-9 items-center justify-center rounded-full border transition-all ${
                    entendeOpen
                      ? 'border-sjc-accent bg-white/10 text-white'
                      : 'border-white/15 bg-white/[0.03] text-gray-300 hover:border-white/40 hover:text-white'
                  }`}
                >
                  <ChevronDown
                    size={18}
                    className={`transition-transform duration-300 ${entendeOpen ? 'rotate-180' : ''}`}
                  />
                </button>

                <AnimatePresence>
                  {entendeOpen && (
                    <motion.div
                      id="entende-passos"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                      onClick={(e) => e.stopPropagation()}
                      className="w-full overflow-hidden"
                    >
                      <ol className="flex w-full flex-col gap-2.5 pt-3">
                        {entendePassos.map((passo, index) => {
                          const ehNiveis = passo === 'Níveis';
                          return (
                          <li key={passo} className="relative w-full">
                            <motion.div
                              role={ehNiveis ? 'button' : undefined}
                              tabIndex={ehNiveis ? 0 : undefined}
                              title={ehNiveis ? 'Ver metodologia' : undefined}
                              initial={{ opacity: 0, y: 12 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: index * 0.08, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                              onClick={ehNiveis ? () => setMetodologiaAberta(true) : undefined}
                              onKeyDown={ehNiveis ? (event) => {
                                if (event.key === 'Enter' || event.key === ' ') {
                                  event.preventDefault();
                                  setMetodologiaAberta(true);
                                }
                              } : undefined}
                              className={`glass-card flex h-14 w-full items-center justify-center gap-2 px-4 ${ehNiveis ? 'cursor-pointer hover:border-white/30' : ''}`}
                            >
                              <span className="text-xs font-mono text-gray-400">
                                {index + 1}
                              </span>
                              <span className="text-sm font-black uppercase tracking-tighter text-white">
                                {passo}
                              </span>
                            </motion.div>
                            {index < entendePassos.length - 1 && (
                              <ChevronDown size={14} aria-hidden="true" className="absolute left-1/2 top-full z-10 -translate-x-1/2 -translate-y-1/2 text-white/45" />
                            )}
                          </li>
                          );
                        })}
                      </ol>
                    </motion.div>
                  )}
                </AnimatePresence>
              </>
            )}

            {axis.id === 'executa' && (
              <>
                <button
                  type="button"
                  aria-expanded={executaOpen}
                  aria-controls="executa-itens"
                  aria-label={executaOpen ? 'Fechar Alerta, Protocolo de ação e Transparência e comunicação' : 'Abrir Alerta, Protocolo de ação e Transparência e comunicação'}
                  onClick={(e) => {
                    e.stopPropagation();
                    setExecutaOpen((open) => !open);
                  }}
                  className={`relative z-20 mt-3 flex h-9 w-9 items-center justify-center rounded-full border transition-all ${
                    executaOpen
                      ? 'border-sjc-accent bg-white/10 text-white'
                      : 'border-white/15 bg-white/[0.03] text-gray-300 hover:border-white/40 hover:text-white'
                  }`}
                >
                  <ChevronDown
                    size={18}
                    className={`transition-transform duration-300 ${executaOpen ? 'rotate-180' : ''}`}
                  />
                </button>

                <AnimatePresence>
                  {executaOpen && (
                    <motion.div
                      id="executa-itens"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                      onClick={(e) => e.stopPropagation()}
                      className="w-full overflow-hidden"
                    >
                      <div className="flex w-full flex-col gap-2.5 pt-3">
                        {executaItens.map((item, index) => (
                          <motion.button
                            key={item}
                            type="button"
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.08, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                            onClick={() => setVideoAberto(true)}
                            className="glass-card flex h-14 w-full cursor-pointer items-center justify-center px-4 hover:border-white/30"
                          >
                            <span className="text-center text-sm font-black uppercase leading-tight tracking-tighter text-white">
                              {item}
                            </span>
                          </motion.button>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </>
            )}
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {escutaSelecionado && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[120] flex items-center justify-center p-6 bg-black/75 backdrop-blur-md"
            onClick={() => setOpenEscutaItem(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="escuta-dado-titulo"
              initial={{ opacity: 0, y: 28, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl rounded-[2rem] border border-white/10 bg-[#070b12] px-8 py-10 shadow-[0_40px_120px_-30px_rgba(0,0,0,0.85)]"
            >
              <button
                type="button"
                aria-label="Fechar"
                onClick={() => setOpenEscutaItem(null)}
                className="absolute top-5 right-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-gray-300 hover:text-white hover:border-white/30"
              >
                <X size={16} />
              </button>

              <div className="flex flex-col items-center gap-3">
                <div className="p-4 rounded-full bg-white/[0.04] border border-white/10 text-white">
                  {IconeEscuta && <IconeEscuta size={22} />}
                </div>
                <h3 id="escuta-dado-titulo" className="text-3xl font-black uppercase tracking-tighter text-white">
                  {escutaSelecionado.label}
                </h3>
              </div>

              <ul className={`mt-10 w-full ${escutaSelecionado.stats.length > 1 ? 'grid grid-cols-2 gap-x-8 gap-y-10' : 'flex flex-col items-center'}`}>
                {escutaSelecionado.stats.map((stat) => (
                  <li key={stat.label} className="flex flex-col items-center text-center">
                    <span className={`font-black tracking-tighter text-white leading-none tabular-nums ${stat.value.length > 4 ? 'text-4xl md:text-5xl' : 'text-5xl md:text-6xl'}`}>
                      {stat.value}
                    </span>
                    <span className="mt-3 text-xs font-medium uppercase tracking-[0.18em] text-gray-300">
                      {stat.label}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {metodologiaAberta && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[120] flex items-center justify-center p-4 md:p-8 bg-black/80 backdrop-blur-md"
            onClick={() => setMetodologiaAberta(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Metodologia dos níveis"
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#161616] shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9)]"
            >
              <button
                type="button"
                aria-label="Fechar"
                onClick={() => setMetodologiaAberta(false)}
                className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-black/45 text-white backdrop-blur-md hover:bg-black/70"
              >
                <X size={16} />
              </button>
              <img
                src={metodologiaNiveisUrl}
                alt="Metodologia dos níveis cascateados da cidade, com zeladoria, segurança, saúde e mobilidade"
                className="block w-full h-auto max-h-[82vh] object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {videoAberto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[120] flex items-center justify-center p-4 md:p-8 bg-black/80 backdrop-blur-md"
            onClick={() => setVideoAberto(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Vídeo"
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-7xl overflow-hidden rounded-[1.75rem] border border-white/10 bg-black shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9)]"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
                <p className="text-xs font-black uppercase tracking-[0.18em] text-white">Cidade que executa</p>
                <button
                  type="button"
                  aria-label="Fechar"
                  onClick={() => setVideoAberto(false)}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-white hover:bg-white/10"
                >
                  <X size={16} />
                </button>
              </div>
              <div className="flex max-h-[82vh] flex-col lg:flex-row">
                <div className="aspect-video w-full bg-black lg:min-w-0 lg:flex-[1.35]">
                  <iframe
                    src="https://www.youtube.com/embed/KYx9adRCfiQ?autoplay=1"
                    title="Vídeo de Cidade que executa"
                    className="h-full w-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
                <div className="flex w-full flex-col bg-[#f7f8fa] p-4 lg:w-[42%] lg:max-w-[520px] lg:shrink-0">
                  <span className="mb-3 text-[10px] font-black uppercase tracking-[0.18em] text-gray-500">Mapa do CITE</span>
                  <img
                    src={mapaCiteUrl}
                    alt="Mapa do CITE, com entrada, showcase, briefing center, centro de operações e videowall"
                    className="mx-auto max-h-[36vh] w-full object-contain lg:max-h-[62vh]"
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {mapaAberto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[120] flex items-center justify-center p-4 md:p-8 bg-black/80 backdrop-blur-md"
            onClick={() => setMapaAberto(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Mapa do CITE"
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#0b0f16] shadow-[0_40px_120px_-30px_rgba(0,0,0,0.9)]"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
                <div className="flex items-center gap-2 text-white">
                  <Map size={16} />
                  <h3 className="text-sm font-black uppercase tracking-[0.18em]">Mapa do CITE</h3>
                </div>
                <button
                  type="button"
                  aria-label="Fechar"
                  onClick={() => setMapaAberto(false)}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white hover:bg-white/10"
                >
                  <X size={16} />
                </button>
              </div>
              <div className="bg-[#f7f8fa] p-4 md:p-6">
                <img
                  src={mapaCiteUrl}
                  alt="Mapa do CITE, com entrada, showcase, briefing center, centro de operações e videowall"
                  className="mx-auto block max-h-[72vh] w-full object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {selectedAxisId && selectedAxis && (
          <AxisDetail 
            axisId={selectedAxis.id}
            title={selectedAxis.title}
            subtitle={selectedAxis.subtitle}
            content={selectedAxis.content}
            onClose={() => onSelectAxis(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};
