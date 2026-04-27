import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Zap, Brain, Activity } from 'lucide-react';
import { AxisDetail } from './AxisDetail';

interface StrategicAxesProps {
  onSelect?: (axis: string) => void;
  selectedAxisId: string | null;
  onSelectAxis: (id: string | null) => void;
}

export const StrategicAxes = ({ onSelect, selectedAxisId, onSelectAxis }: StrategicAxesProps) => {

  const axes = [
    {
      id: 'escuta',
      title: 'CAPTAR',
      subtitle: 'Cidade que escuta',
      desc: 'Infraestrutura de coleta inteligente',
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
      desc: 'Processamento de informações críticas',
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
      desc: 'Modernização da gestão municipal buscando processos inteligentes',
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
    <div className="flex flex-col items-center gap-16 w-full max-w-6xl mx-auto px-4">
      <motion.div
        initial={false}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center gap-4"
      >
        <h3 className="text-4xl md:text-6xl font-black italic tracking-tighter uppercase text-white leading-none">
          COMO?
        </h3>
        <div className="w-12 h-px bg-sjc-accent/40" />
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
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
            className={`group cursor-pointer relative ${selectedAxisId === axis.id ? 'z-50' : 'z-10'}`}
          >
            {/* Connection Line */}
            {index < axes.length - 1 && (
              <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-[1px] bg-white/10 z-0" />
            )}

            <div className={`glass-card p-8 md:p-10 flex flex-col items-center text-center gap-6 transition-all duration-500 overflow-hidden ${selectedAxisId === axis.id ? 'border-sjc-accent ring-1 ring-sjc-accent/20' : 'hover:border-sjc-accent/40'}`}>
              {/* Box Background Glow */}
              <div className="absolute inset-0 bg-gradient-to-b from-sjc-accent/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="relative z-10 space-y-2">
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

              <div className="relative z-10 p-4 rounded-full bg-white/[0.02] border border-white/5 text-gray-400 group-hover:text-sjc-accent group-hover:border-sjc-accent/20 transition-all">
                {axis.icon}
              </div>

              <p className="relative z-10 text-[9px] font-mono text-gray-500 uppercase tracking-widest mt-2 group-hover:text-gray-300">
                {axis.desc}
              </p>

              {/* Status Indicator */}
              <div className="relative z-10 flex items-center gap-2 pt-4">
                <div className="w-1 h-1 bg-sjc-accent rounded-full animate-pulse" />
                <span className="text-[7px] font-black uppercase text-sjc-accent/60 tracking-[0.4em]">Config_Ready</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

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
