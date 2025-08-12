import React, { useState } from 'react';
import { TrendingUp, Download, Eye, Save, Target, DollarSign, Calendar, BarChart3 } from 'lucide-react';

interface MarketingGoal {
  id: string;
  objective: string;
  metric: string;
  target: string;
  timeframe: string;
}

interface CompetitorAnalysis {
  id: string;
  name: string;
  strengths: string;
  weaknesses: string;
  marketShare: string;
}

const MarketingStrategy: React.FC = () => {
  const [companyName, setCompanyName] = useState('');
  const [industry, setIndustry] = useState('');
  const [targetMarket, setTargetMarket] = useState('');
  const [budget, setBudget] = useState('');
  const [timeframe, setTimeframe] = useState('');
  
  const [goals, setGoals] = useState<MarketingGoal[]>([
    { id: '1', objective: '', metric: '', target: '', timeframe: '' }
  ]);

  const [competitors, setCompetitors] = useState<CompetitorAnalysis[]>([
    { id: '1', name: '', strengths: '', weaknesses: '', marketShare: '' }
  ]);

  const [swotStrengths, setSwotStrengths] = useState<string[]>(['']);
  const [swotWeaknesses, setSwotWeaknesses] = useState<string[]>(['']);
  const [swotOpportunities, setSwotOpportunities] = useState<string[]>(['']);
  const [swotThreats, setSwotThreats] = useState<string[]>(['']);

  const [channels, setChannels] = useState({
    digitalMarketing: false,
    socialMedia: false,
    emailMarketing: false,
    contentMarketing: false,
    paidAdvertising: false,
    seo: false,
    influencerMarketing: false,
    eventMarketing: false
  });

  const addGoal = () => {
    const newGoal: MarketingGoal = {
      id: Date.now().toString(),
      objective: '',
      metric: '',
      target: '',
      timeframe: ''
    };
    setGoals([...goals, newGoal]);
  };

  const removeGoal = (id: string) => {
    setGoals(goals.filter(goal => goal.id !== id));
  };

  const updateGoal = (id: string, field: keyof MarketingGoal, value: string) => {
    setGoals(goals.map(goal => 
      goal.id === id ? { ...goal, [field]: value } : goal
    ));
  };

  const addCompetitor = () => {
    const newCompetitor: CompetitorAnalysis = {
      id: Date.now().toString(),
      name: '',
      strengths: '',
      weaknesses: '',
      marketShare: ''
    };
    setCompetitors([...competitors, newCompetitor]);
  };

  const removeCompetitor = (id: string) => {
    setCompetitors(competitors.filter(comp => comp.id !== id));
  };

  const updateCompetitor = (id: string, field: keyof CompetitorAnalysis, value: string) => {
    setCompetitors(competitors.map(comp => 
      comp.id === id ? { ...comp, [field]: value } : comp
    ));
  };

  const updateSwotArray = (
    array: string[], 
    setArray: React.Dispatch<React.SetStateAction<string[]>>, 
    index: number, 
    value: string
  ) => {
    setArray(array.map((item, i) => i === index ? value : item));
  };

  const addSwotItem = (
    array: string[], 
    setArray: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    setArray([...array, '']);
  };

  const removeSwotItem = (
    array: string[], 
    setArray: React.Dispatch<React.SetStateAction<string[]>>, 
    index: number
  ) => {
    setArray(array.filter((_, i) => i !== index));
  };

  const generateStrategy = () => {
    alert('Funcionalidad de generación de estrategia en desarrollo. Se crearía un plan de marketing completo basado en la información proporcionada.');
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Estrategia de Marketing</h1>
          <p className="text-gray-600 mt-2">Desarrolla planes de marketing personalizados y efectivos</p>
        </div>
        <div className="flex space-x-3">
          <button className="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
            <Eye className="w-4 h-4" />
            <span>Vista previa</span>
          </button>
          <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
            <Save className="w-4 h-4" />
            <span>Guardar</span>
          </button>
          <button 
            onClick={generateStrategy}
            className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>Generar Estrategia</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form Section */}
        <div className="lg:col-span-2 space-y-6">
          {/* Company Information */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Información de la Empresa</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Nombre de la Empresa</label>
                <input
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="Ej: TechCorp Solutions"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Industria</label>
                <select
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Seleccionar industria</option>
                  <option value="technology">Tecnología</option>
                  <option value="healthcare">Salud</option>
                  <option value="finance">Finanzas</option>
                  <option value="retail">Retail</option>
                  <option value="education">Educación</option>
                  <option value="manufacturing">Manufactura</option>
                  <option value="services">Servicios</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">Mercado Objetivo</label>
                <textarea
                  value={targetMarket}
                  onChange={(e) => setTargetMarket(e.target.value)}
                  placeholder="Describe tu mercado objetivo: demografía, comportamientos, necesidades..."
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Presupuesto de Marketing</label>
                <input
                  type="text"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  placeholder="Ej: $50,000 USD"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Periodo de Tiempo</label>
                <select
                  value={timeframe}
                  onChange={(e) => setTimeframe(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Seleccionar periodo</option>
                  <option value="3months">3 meses</option>
                  <option value="6months">6 meses</option>
                  <option value="1year">1 año</option>
                  <option value="2years">2 años</option>
                </select>
              </div>
            </div>
          </div>

          {/* Marketing Goals */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Objetivos de Marketing</h3>
              <button
                onClick={addGoal}
                className="px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Agregar Objetivo
              </button>
            </div>
            <div className="space-y-4">
              {goals.map((goal, index) => (
                <div key={goal.id} className="grid grid-cols-1 md:grid-cols-4 gap-3 items-end">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Objetivo</label>
                    <input
                      type="text"
                      placeholder="Ej: Aumentar ventas"
                      value={goal.objective}
                      onChange={(e) => updateGoal(goal.id, 'objective', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Métrica</label>
                    <input
                      type="text"
                      placeholder="Ej: Ingresos"
                      value={goal.metric}
                      onChange={(e) => updateGoal(goal.id, 'metric', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Meta</label>
                    <input
                      type="text"
                      placeholder="Ej: 25%"
                      value={goal.target}
                      onChange={(e) => updateGoal(goal.id, 'target', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div className="flex space-x-2">
                    <input
                      type="text"
                      placeholder="Plazo"
                      value={goal.timeframe}
                      onChange={(e) => updateGoal(goal.id, 'timeframe', e.target.value)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <button
                      onClick={() => removeGoal(goal.id)}
                      className="px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      Eliminar
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Marketing Channels */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Canales de Marketing</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {Object.entries(channels).map(([key, value]) => (
                <label key={key} className="flex items-center space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={value}
                    onChange={(e) => setChannels({...channels, [key]: e.target.checked})}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700 capitalize">
                    {key.replace(/([A-Z])/g, ' $1').trim()}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* SWOT Analysis */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Análisis FODA</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Strengths */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-medium text-green-700">Fortalezas</h4>
                  <button
                    onClick={() => addSwotItem(swotStrengths, setSwotStrengths)}
                    className="text-sm px-2 py-1 bg-green-100 text-green-700 rounded hover:bg-green-200 transition-colors"
                  >
                    +
                  </button>
                </div>
                <div className="space-y-2">
                  {swotStrengths.map((strength, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <input
                        type="text"
                        placeholder="Fortaleza de la empresa"
                        value={strength}
                        onChange={(e) => updateSwotArray(swotStrengths, setSwotStrengths, index, e.target.value)}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm"
                      />
                      <button
                        onClick={() => removeSwotItem(swotStrengths, setSwotStrengths, index)}
                        className="text-red-600 hover:bg-red-50 p-1 rounded"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Weaknesses */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-medium text-red-700">Debilidades</h4>
                  <button
                    onClick={() => addSwotItem(swotWeaknesses, setSwotWeaknesses)}
                    className="text-sm px-2 py-1 bg-red-100 text-red-700 rounded hover:bg-red-200 transition-colors"
                  >
                    +
                  </button>
                </div>
                <div className="space-y-2">
                  {swotWeaknesses.map((weakness, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <input
                        type="text"
                        placeholder="Debilidad de la empresa"
                        value={weakness}
                        onChange={(e) => updateSwotArray(swotWeaknesses, setSwotWeaknesses, index, e.target.value)}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent text-sm"
                      />
                      <button
                        onClick={() => removeSwotItem(swotWeaknesses, setSwotWeaknesses, index)}
                        className="text-red-600 hover:bg-red-50 p-1 rounded"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Opportunities */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-medium text-blue-700">Oportunidades</h4>
                  <button
                    onClick={() => addSwotItem(swotOpportunities, setSwotOpportunities)}
                    className="text-sm px-2 py-1 bg-blue-100 text-blue-700 rounded hover:bg-blue-200 transition-colors"
                  >
                    +
                  </button>
                </div>
                <div className="space-y-2">
                  {swotOpportunities.map((opportunity, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <input
                        type="text"
                        placeholder="Oportunidad del mercado"
                        value={opportunity}
                        onChange={(e) => updateSwotArray(swotOpportunities, setSwotOpportunities, index, e.target.value)}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                      />
                      <button
                        onClick={() => removeSwotItem(swotOpportunities, setSwotOpportunities, index)}
                        className="text-red-600 hover:bg-red-50 p-1 rounded"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Threats */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-medium text-orange-700">Amenazas</h4>
                  <button
                    onClick={() => addSwotItem(swotThreats, setSwotThreats)}
                    className="text-sm px-2 py-1 bg-orange-100 text-orange-700 rounded hover:bg-orange-200 transition-colors"
                  >
                    +
                  </button>
                </div>
                <div className="space-y-2">
                  {swotThreats.map((threat, index) => (
                    <div key={index} className="flex items-center space-x-2">
                      <input
                        type="text"
                        placeholder="Amenaza del mercado"
                        value={threat}
                        onChange={(e) => updateSwotArray(swotThreats, setSwotThreats, index, e.target.value)}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent text-sm"
                      />
                      <button
                        onClick={() => removeSwotItem(swotThreats, setSwotThreats, index)}
                        className="text-red-600 hover:bg-red-50 p-1 rounded"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Competitor Analysis */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Análisis de Competencia</h3>
              <button
                onClick={addCompetitor}
                className="px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Agregar Competidor
              </button>
            </div>
            <div className="space-y-4">
              {competitors.map((competitor, index) => (
                <div key={competitor.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Nombre del Competidor</label>
                      <input
                        type="text"
                        placeholder="Ej: CompetitorXYZ"
                        value={competitor.name}
                        onChange={(e) => updateCompetitor(competitor.id, 'name', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Participación de Mercado</label>
                      <input
                        type="text"
                        placeholder="Ej: 15%"
                        value={competitor.marketShare}
                        onChange={(e) => updateCompetitor(competitor.id, 'marketShare', e.target.value)}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Fortalezas</label>
                      <textarea
                        placeholder="Principales fortalezas del competidor"
                        value={competitor.strengths}
                        onChange={(e) => updateCompetitor(competitor.id, 'strengths', e.target.value)}
                        rows={2}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Debilidades</label>
                      <textarea
                        placeholder="Principales debilidades del competidor"
                        value={competitor.weaknesses}
                        onChange={(e) => updateCompetitor(competitor.id, 'weaknesses', e.target.value)}
                        rows={2}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </div>
                  <div className="mt-4 flex justify-end">
                    <button
                      onClick={() => removeCompetitor(competitor.id)}
                      className="px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      Eliminar Competidor
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Summary Section */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Resumen de Estrategia</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Target className="w-5 h-5 text-blue-600" />
                <div>
                  <p className="font-medium text-gray-900">Objetivos</p>
                  <p className="text-sm text-gray-600">{goals.length} objetivos definidos</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <DollarSign className="w-5 h-5 text-green-600" />
                <div>
                  <p className="font-medium text-gray-900">Presupuesto</p>
                  <p className="text-sm text-gray-600">{budget || 'No definido'}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Calendar className="w-5 h-5 text-purple-600" />
                <div>
                  <p className="font-medium text-gray-900">Periodo</p>
                  <p className="text-sm text-gray-600">{timeframe || 'No definido'}</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <BarChart3 className="w-5 h-5 text-orange-600" />
                <div>
                  <p className="font-medium text-gray-900">Canales</p>
                  <p className="text-sm text-gray-600">
                    {Object.values(channels).filter(Boolean).length} canales seleccionados
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Próximos Pasos</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Completar información</p>
                  <p className="text-xs text-gray-600">Llena todos los campos requeridos</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-gray-300 rounded-full mt-2"></div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Generar estrategia</p>
                  <p className="text-xs text-gray-600">Crear el documento final</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <div className="w-2 h-2 bg-gray-300 rounded-full mt-2"></div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Implementar plan</p>
                  <p className="text-xs text-gray-600">Ejecutar las tácticas definidas</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketingStrategy;