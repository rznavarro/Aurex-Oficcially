import React from 'react';
import { Calculator, Info, TrendingUp, FolderOpen, FileText, Users, DollarSign, BarChart3 } from 'lucide-react';
import { ViewType } from '../App';

interface DashboardProps {
  onNavigate: (view: ViewType) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  const stats = [
    { label: 'Documentos Generados', value: '247', icon: FileText, color: 'bg-blue-500' },
    { label: 'Facturas Creadas', value: '89', icon: Calculator, color: 'bg-green-500' },
    { label: 'Estrategias Activas', value: '12', icon: TrendingUp, color: 'bg-purple-500' },
    { label: 'Clientes Activos', value: '156', icon: Users, color: 'bg-orange-500' },
  ];

  const quickActions = [
    {
      id: 'invoice' as ViewType,
      title: 'Generar Factura',
      description: 'Crea facturas profesionales con cálculos automáticos',
      icon: Calculator,
      color: 'bg-green-500',
      hoverColor: 'hover:bg-green-600'
    },
    {
      id: 'product-info' as ViewType,
      title: 'Documento de Producto',
      description: 'Genera fichas técnicas y catálogos de productos',
      icon: Info,
      color: 'bg-blue-500',
      hoverColor: 'hover:bg-blue-600'
    },
    {
      id: 'marketing' as ViewType,
      title: 'Estrategia de Marketing',
      description: 'Desarrolla planes de marketing personalizados',
      icon: TrendingUp,
      color: 'bg-purple-500',
      hoverColor: 'hover:bg-purple-600'
    },
    {
      id: 'documents' as ViewType,
      title: 'Biblioteca de Documentos',
      description: 'Accede a todos tus documentos generados',
      icon: FolderOpen,
      color: 'bg-orange-500',
      hoverColor: 'hover:bg-orange-600'
    }
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl p-8 text-white">
        <h1 className="text-3xl font-bold mb-2">¡Bienvenido a Aurex!</h1>
        <p className="text-blue-100 text-lg">
          Tu asistente inteligente para la generación automática de documentos empresariales
        </p>
        <div className="mt-6 flex flex-wrap gap-4">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg px-4 py-2">
            <span className="text-sm font-medium">✨ Generación automática</span>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg px-4 py-2">
            <span className="text-sm font-medium">📊 Cálculos precisos</span>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg px-4 py-2">
            <span className="text-sm font-medium">🎨 Diseño profesional</span>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.label}</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
                </div>
                <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Acciones Rápidas</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.id}
                onClick={() => onNavigate(action.id)}
                className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-lg transition-all duration-200 text-left group"
              >
                <div className="flex items-start space-x-4">
                  <div className={`w-12 h-12 ${action.color} ${action.hoverColor} rounded-lg flex items-center justify-center transition-colors group-hover:scale-110 transform duration-200`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{action.title}</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">{action.description}</p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Actividad Reciente</h3>
        <div className="space-y-4">
          {[
            { action: 'Factura generada', client: 'Empresa ABC S.A.', time: 'Hace 2 horas', status: 'Completado' },
            { action: 'Estrategia de marketing', client: 'StartupXYZ', time: 'Hace 5 horas', status: 'En progreso' },
            { action: 'Documento de producto', client: 'TechCorp Ltd.', time: 'Ayer', status: 'Completado' },
          ].map((item, index) => (
            <div key={index} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-b-0">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <div>
                  <p className="font-medium text-gray-900">{item.action}</p>
                  <p className="text-sm text-gray-600">{item.client}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-500">{item.time}</p>
                <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                  item.status === 'Completado' 
                    ? 'bg-green-100 text-green-800' 
                    : 'bg-yellow-100 text-yellow-800'
                }`}>
                  {item.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;