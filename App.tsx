
import React, { useState } from 'react';
import { MILESTONES, TIMELINE, SUCCESS_STORIES } from './constants';
import { 
  ChevronRight, 
  ChevronLeft, 
  Target, 
  Rocket, 
  Search, 
  CheckCircle2, 
  TrendingUp, 
  GraduationCap
} from 'lucide-react';

const App: React.FC = () => {
  const [activeSlide, setActiveSlide] = useState(0);

  const slides = [
    <HeroSlide key="hero" />,
    <PurposeSlide key="purpose" />,
    <MilestonesSlide key="milestones" />,
    <SpecializationSlide key="specialization" />,
    <TimelineSlide key="timeline" />,
    <SuccessStoriesSlide key="success" />
  ];

  const nextSlide = () => setActiveSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col overflow-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-200 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full fyo-gradient flex items-center justify-center text-white font-bold">f</div>
            <span className="font-bold text-xl tracking-tight text-slate-800">fyo <span className="text-violet-600 font-medium">TALENTOS</span></span>
        </div>
        <div className="hidden md:flex items-center gap-8">
            <div className="flex h-2 w-48 bg-slate-200 rounded-full overflow-hidden">
                <div 
                    className="h-full fyo-gradient transition-all duration-500" 
                    style={{ width: `${((activeSlide + 1) / slides.length) * 100}%` }}
                />
            </div>
            <span className="text-sm font-medium text-slate-500">{activeSlide + 1} / {slides.length}</span>
        </div>
      </nav>

      {/* Slide Container */}
      <main className="flex-grow flex items-center justify-center pt-24 pb-32 px-4">
        <div className="w-full max-w-6xl transition-all duration-500 ease-in-out transform">
          {slides[activeSlide]}
        </div>
      </main>

      {/* Controls */}
      <div className="fixed bottom-8 left-0 right-0 flex justify-center items-center gap-4 z-50">
        <button 
          onClick={prevSlide}
          className="p-4 rounded-full bg-white shadow-lg border border-slate-200 text-slate-600 hover:text-violet-600 hover:scale-110 transition-all active:scale-95 disabled:opacity-50"
          disabled={activeSlide === 0}
        >
          <ChevronLeft size={24} />
        </button>
        <button 
          onClick={nextSlide}
          className="px-8 py-4 rounded-full fyo-gradient text-white font-bold shadow-xl hover:shadow-violet-200 flex items-center gap-2 hover:scale-105 transition-all active:scale-95"
        >
          {activeSlide === slides.length - 1 ? 'Reiniciar' : 'Siguiente'}
          <ChevronRight size={20} />
        </button>
      </div>
    </div>
  );
};

// --- Slide Components ---

const HeroSlide = () => (
  <div className="text-center space-y-8 animate-in fade-in zoom-in duration-700">
    <div className="inline-block px-4 py-1 rounded-full bg-violet-100 text-violet-700 text-sm font-bold tracking-widest uppercase mb-4">
      Ecosistema de Talentos
    </div>
    <h1 className="text-6xl md:text-8xl font-black text-slate-900 leading-tight">
      PLAN DE <br />
      <span className="fyo-text-gradient">DESARROLLO</span>
    </h1>
    <div className="flex justify-center gap-4 pt-4">
        <div className="flex -space-x-4">
            {[1, 2, 3, 4, 5].map(i => (
                <img key={i} className="w-12 h-12 rounded-full border-4 border-white object-cover" src={`https://picsum.photos/id/${10 + i}/100/100`} alt="Team" />
            ))}
        </div>
        <div className="text-left">
            <div className="font-bold text-slate-800">+380 Talentos</div>
            <div className="text-xs text-slate-500">Creciendo juntos en fyo</div>
        </div>
    </div>
  </div>
);

const PurposeSlide = () => (
  <div className="grid md:grid-cols-3 gap-8 animate-in slide-in-from-right duration-700">
    <div className="md:col-span-3 text-center mb-8">
        <h2 className="text-4xl font-bold text-slate-800 mb-2">¿Qué es el Plan de Desarrollo?</h2>
        <div className="w-20 h-1.5 fyo-gradient mx-auto rounded-full"></div>
    </div>
    
    {[
      { icon: <Target className="text-blue-600" size={32} />, title: "¿Qué es?", desc: "Conjunto de objetivos and acciones diseñadas para acompañarte a crecer profesionalmente dentro de fyo." },
      { icon: <TrendingUp className="text-blue-600" size={32} />, title: "Objetivo", desc: "Mejorar tus habilidades y competencias para alcanzar metas individuales y contribuir al éxito de la organización." },
      { icon: <Rocket className="text-blue-600" size={32} />, title: "¿Por qué?", desc: "Para dar visibilidad a las promociones internas y asegurar que cada talento tenga un camino claro de ascenso." }
    ].map((item, i) => (
      <div key={i} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
        <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-6">
          {item.icon}
        </div>
        <h3 className="text-2xl font-bold text-slate-800 mb-4">{item.title}</h3>
        <p className="text-slate-600 leading-relaxed">{item.desc}</p>
      </div>
    ))}

    <div className="md:col-span-3 mt-12 bg-blue-900 text-white p-10 rounded-3xl flex flex-col items-center justify-center gap-6 shadow-2xl text-center">
        <div className="text-2xl font-light italic flex-1">
            "Es una herramienta estratégica creada para apalancar el ecosistema de talento y contribuir al éxito de fyo."
        </div>
    </div>
  </div>
);

const MilestonesSlide = () => {
  const tableRows = [
    { label: "Tiempo", junior: "1-3 años", semi: "3-5 años", sr: "+5 años", spec: "Sujeto a Vacante", type: 'preferente' },
    { label: "Formación", junior: "Estudiante", semi: "Graduado", sr: "Graduado", spec: "Postgrado", type: 'preferente' },
    { label: "Performance", junior: "3.0+", semi: "3.2+", sr: "3.4+", spec: "3.5+", type: 'excluyente' },
  ];

  const renderCellWithIcon = (value: string, type: string) => (
    <div className="flex items-center gap-2">
      <span className="text-slate-600">{value}</span>
      {type === 'preferente' && (
        <Search size={14} className="text-orange-500 shrink-0" />
      )}
      {type === 'excluyente' && (
        <CheckCircle2 size={14} className="text-rose-500 shrink-0" />
      )}
    </div>
  );

  return (
    <div className="animate-in slide-in-from-right duration-700">
      <div className="text-center mb-10">
        <h2 className="text-4xl font-bold text-slate-800 mb-4">Hitos de Transición de Equipo</h2>
        <p className="text-slate-500">¿Qué necesitas para dar el siguiente paso en tu carrera?</p>
      </div>
      
      <div className="overflow-x-auto bg-white rounded-3xl shadow-xl border border-slate-100">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50">
              <th className="p-6 text-slate-400 font-medium uppercase text-xs tracking-wider border-b border-slate-100">Categoría</th>
              <th className="p-6 text-slate-800 font-bold border-b border-slate-100">Junior</th>
              <th className="p-6 text-slate-800 font-bold border-b border-slate-100">Semi-Sr</th>
              <th className="p-6 text-slate-800 font-bold border-b border-slate-100">Senior</th>
              <th className="p-6 text-slate-800 font-bold border-b border-slate-100">Especialista</th>
            </tr>
          </thead>
          <tbody>
            {tableRows.map((row, idx) => (
              <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                <td className="p-6 font-semibold text-slate-700 border-b border-slate-100">{row.label}</td>
                <td className="p-6 border-b border-slate-100">{renderCellWithIcon(row.junior, row.type)}</td>
                <td className="p-6 border-b border-slate-100">{renderCellWithIcon(row.semi, row.type)}</td>
                <td className="p-6 border-b border-slate-100">{renderCellWithIcon(row.sr, row.type)}</td>
                <td className="p-6 border-b border-slate-100 font-medium text-blue-600">{renderCellWithIcon(row.spec, row.type)}</td>
              </tr>
            ))}
            <tr>
              <td className="p-6 font-semibold text-slate-700">Cumplimiento</td>
              <td colSpan={4} className="p-6 text-slate-500 italic text-sm">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={14} className="text-rose-500" />
                    <span>* El cumplimiento de objetivos debe ser del 100% según la descripción del puesto actual.</span>
                  </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="mt-8 flex gap-4">
          <div className="bg-orange-50 border border-orange-200 p-4 rounded-2xl flex gap-3 flex-1">
              <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 shrink-0">
                  <Search size={20} />
              </div>
              <div>
                  <div className="font-bold text-orange-800 text-sm">Preferente</div>
                  <p className="text-orange-700 text-xs">Tiempo y formación son guías flexibles basadas en resultados.</p>
              </div>
          </div>
          <div className="bg-rose-50 border border-rose-200 p-4 rounded-2xl flex gap-3 flex-1">
              <div className="w-10 h-10 bg-rose-100 rounded-full flex items-center justify-center text-rose-600 shrink-0">
                  <CheckCircle2 size={20} />
              </div>
              <div>
                  <div className="font-bold text-rose-800 text-sm">Excluyente</div>
                  <p className="text-rose-700 text-xs">El resultado de evaluación de desempeño y objetivos son mandatorios.</p>
              </div>
          </div>
      </div>
    </div>
  );
};

const SpecializationSlide = () => (
  <div className="animate-in slide-in-from-right duration-700">
    <div className="flex flex-col md:flex-row gap-12 items-center">
        <div className="flex-1 space-y-6">
            <div className="w-16 h-16 bg-violet-100 rounded-2xl flex items-center justify-center text-violet-600">
                <GraduationCap size={32} />
            </div>
            <h2 className="text-4xl font-bold text-slate-800">U-fyo Especialización: <span className="text-blue-600 italic">Comercial Cross</span></h2>
            
            <div className="space-y-4">
                {['Granos', 'Logística', 'Insumos'].map(cat => (
                    <div key={cat} className="flex items-center gap-4 p-4 bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                        <div className="w-4 h-4 rounded-full bg-blue-600"></div>
                        <span className="font-bold text-slate-800">{cat}</span>
                    </div>
                ))}
            </div>
        </div>

        <div className="flex-1 w-full">
            <div className="bg-white p-8 rounded-[2.5rem] shadow-2xl space-y-8 border border-slate-100 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-violet-50 rounded-full -mr-16 -mt-16 blur-3xl opacity-50"></div>
                <h3 className="text-xl font-bold text-slate-800 border-l-4 border-violet-600 pl-4">Habilidades Personales (Soft Skills)</h3>
                <div className="grid grid-cols-1 gap-4">
                    {[
                        { level: 'Junior', skill: 'Manejo del tiempo, oratoria y presentaciones efectivas.' },
                        { level: 'Semi-Sr', skill: 'Dar y recibir feedback. Comunicación asertiva.' },
                        { level: 'Senior', skill: 'Formador de formadores y negociación avanzada.' },
                    ].map((item, i) => (
                        <div key={i} className="flex flex-col gap-1 p-4 bg-slate-50 rounded-2xl">
                            <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">{item.level}</span>
                            <span className="text-slate-800 font-medium">{item.skill}</span>
                        </div>
                    ))}
                </div>
                <div className="p-4 bg-blue-600 text-white rounded-2xl flex items-center justify-between shadow-lg shadow-blue-200">
                    <span className="font-bold uppercase text-xs tracking-tighter">Mindset Digital</span>
                    <span className="text-sm font-light">Transformación 2025/26</span>
                </div>
            </div>
        </div>
    </div>
  </div>
);

const TimelineSlide = () => (
  <div className="animate-in slide-in-from-right duration-700">
    <div className="text-center mb-12">
      <h2 className="text-4xl font-bold text-slate-800 mb-2">Cronograma Anual de Talentos</h2>
      <p className="text-slate-500 italic">Estandarizando etapas para tu crecimiento constante.</p>
    </div>
    
    <div className="relative">
      <div className="absolute top-1/2 left-0 w-full h-1 fyo-gradient -translate-y-1/2 rounded-full opacity-20 hidden md:block"></div>
      <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
        {TIMELINE.map((item, i) => (
          <div key={i} className="relative z-10 group">
            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-4 transition-all duration-300 md:h-64 flex flex-col items-center text-center justify-between">
              <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-blue-600 mb-4 group-hover:bg-violet-600 group-hover:text-white transition-colors duration-300">
                <span className="font-bold text-sm">{i+1}</span>
              </div>
              <div className="mb-4">
                <div className="text-xs font-bold text-violet-600 uppercase tracking-widest mb-1">{item.month}</div>
                <div className="text-sm font-bold text-slate-800 leading-tight">{item.title}</div>
              </div>
              <p className="text-xs text-slate-500 line-clamp-3">{item.description}</p>
            </div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-white border-2 border-blue-600 rounded-full hidden md:block shadow-md"></div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const SuccessStoriesSlide = () => (
  <div className="animate-in slide-in-from-right duration-700">
    <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-slate-800 mb-2">Casos de Éxito</h2>
        <p className="text-slate-500">Inspiración real de compañeros que crecieron con nosotros.</p>
    </div>
    <div className="grid md:grid-cols-3 gap-8">
        {SUCCESS_STORIES.map((story) => (
            <div key={story.id} className="bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all border border-slate-100">
                <div className="h-48 overflow-hidden relative">
                    <img src={story.image} className="w-full h-full object-cover" alt={story.name} />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    <div className="absolute bottom-4 left-4 text-white">
                        <div className="font-bold">{story.name}</div>
                        <div className="text-xs font-light">{story.currentRole}</div>
                    </div>
                </div>
                <div className="p-8 space-y-4">
                    <div className="flex justify-between items-center text-xs">
                        <span className="px-2 py-1 bg-violet-50 text-violet-700 rounded-lg font-bold">Inició: {story.startRole}</span>
                        <span className="text-slate-400 font-bold">{story.years} años en fyo</span>
                    </div>
                    <p className="text-slate-600 italic text-sm line-clamp-4">"{story.quote}"</p>
                    <button className="w-full py-3 text-blue-600 font-bold border-2 border-violet-50 rounded-xl hover:bg-violet-50 transition-colors">Ver su Trayectoria</button>
                </div>
            </div>
        ))}
    </div>
  </div>
);

export default App;
