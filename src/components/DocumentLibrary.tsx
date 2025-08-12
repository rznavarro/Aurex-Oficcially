import React, { useState } from 'react';
import { FolderOpen, Search, Filter, Download, Eye, Edit, Trash2, FileText, Calculator, Info, TrendingUp, Calendar, User } from 'lucide-react';

interface Document {
  id: string;
  name: string;
  type: 'invoice' | 'product-info' | 'marketing' | 'other';
  createdAt: string;
  updatedAt: string;
  status: 'draft' | 'completed' | 'archived';
  size: string;
  author: string;
}

const DocumentLibrary: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');

  // Mock data - en una aplicación real, esto vendría de una API
  const documents: Document[] = [
    {
      id: '1',
      name: 'Factura - Empresa ABC S.A.',
      type: 'invoice',
      createdAt: '2024-01-15',
      updatedAt: '2024-01-15',
      status: 'completed',
      size: '245 KB',
      author: 'Usuario Demo'
    },
    {
      id: '2',
      name: 'Ficha Técnica - Smartphone Pro Max',
      type: 'product-info',
      createdAt: '2024-01-14',
      updatedAt: '2024-01-14',
      status: 'completed',
      size: '1.2 MB',
      author: 'Usuario Demo'
    },
    {
      id: '3',
      name: 'Estrategia Marketing Digital 2024',
      type: 'marketing',
      createdAt: '2024-01-13',
      updatedAt: '2024-01-14',
      status: 'draft',
      size: '890 KB',
      author: 'Usuario Demo'
    },
    {
      id: '4',
      name: 'Factura - StartupXYZ',
      type: 'invoice',
      createdAt: '2024-01-12',
      updatedAt: '2024-01-12',
      status: 'completed',
      size: '198 KB',
      author: 'Usuario Demo'
    },
    {
      id: '5',
      name: 'Catálogo de Productos Q1 2024',
      type: 'product-info',
      createdAt: '2024-01-10',
      updatedAt: '2024-01-11',
      status: 'completed',
      size: '3.4 MB',
      author: 'Usuario Demo'
    },
    {
      id: '6',
      name: 'Plan de Marketing - TechCorp',
      type: 'marketing',
      createdAt: '2024-01-08',
      updatedAt: '2024-01-09',
      status: 'archived',
      size: '1.1 MB',
      author: 'Usuario Demo'
    }
  ];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'invoice':
        return Calculator;
      case 'product-info':
        return Info;
      case 'marketing':
        return TrendingUp;
      default:
        return FileText;
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case 'invoice':
        return 'Factura';
      case 'product-info':
        return 'Info Producto';
      case 'marketing':
        return 'Marketing';
      default:
        return 'Documento';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'draft':
        return 'bg-yellow-100 text-yellow-800';
      case 'archived':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-blue-100 text-blue-800';
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case 'completed':
        return 'Completado';
      case 'draft':
        return 'Borrador';
      case 'archived':
        return 'Archivado';
      default:
        return 'Desconocido';
    }
  };

  const filteredDocuments = documents.filter(doc => {
    const matchesSearch = doc.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || doc.type === filterType;
    const matchesStatus = filterStatus === 'all' || doc.status === filterStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  const handleDownload = (doc: Document) => {
    alert(`Descargando: ${doc.name}`);
  };

  const handleView = (doc: Document) => {
    alert(`Abriendo vista previa de: ${doc.name}`);
  };

  const handleEdit = (doc: Document) => {
    alert(`Editando: ${doc.name}`);
  };

  const handleDelete = (doc: Document) => {
    if (confirm(`¿Estás seguro de que quieres eliminar "${doc.name}"?`)) {
      alert(`Documento eliminado: ${doc.name}`);
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Biblioteca de Documentos</h1>
          <p className="text-gray-600 mt-2">Gestiona todos tus documentos generados</p>
        </div>
        <div className="flex items-center space-x-3">
          <span className="text-sm text-gray-600">
            {filteredDocuments.length} de {documents.length} documentos
          </span>
        </div>
      </div>

      {/* Search and Filters */}
      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0 md:space-x-4">
          {/* Search */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar documentos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Filters */}
          <div className="flex space-x-3">
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">Todos los tipos</option>
              <option value="invoice">Facturas</option>
              <option value="product-info">Info Productos</option>
              <option value="marketing">Marketing</option>
            </select>

            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">Todos los estados</option>
              <option value="completed">Completados</option>
              <option value="draft">Borradores</option>
              <option value="archived">Archivados</option>
            </select>
          </div>
        </div>
      </div>

      {/* Documents Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDocuments.map((doc) => {
          const TypeIcon = getTypeIcon(doc.type);
          return (
            <div key={doc.id} className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
              {/* Document Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <TypeIcon className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(doc.status)}`}>
                      {getStatusLabel(doc.status)}
                    </span>
                  </div>
                </div>
                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                  {getTypeLabel(doc.type)}
                </span>
              </div>

              {/* Document Info */}
              <div className="mb-4">
                <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">{doc.name}</h3>
                <div className="space-y-1 text-sm text-gray-600">
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-4 h-4" />
                    <span>Creado: {new Date(doc.createdAt).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <User className="w-4 h-4" />
                    <span>{doc.author}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <FileText className="w-4 h-4" />
                    <span>{doc.size}</span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleView(doc)}
                    className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                    title="Ver documento"
                  >
                    <Eye className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleEdit(doc)}
                    className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                    title="Editar documento"
                  >
                    <Edit className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(doc)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title="Eliminar documento"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <button
                  onClick={() => handleDownload(doc)}
                  className="flex items-center space-x-2 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span className="text-sm">Descargar</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Empty State */}
      {filteredDocuments.length === 0 && (
        <div className="text-center py-12">
          <FolderOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No se encontraron documentos</h3>
          <p className="text-gray-600 mb-6">
            {searchTerm || filterType !== 'all' || filterStatus !== 'all'
              ? 'Intenta ajustar los filtros de búsqueda'
              : 'Comienza creando tu primer documento'}
          </p>
          {!searchTerm && filterType === 'all' && filterStatus === 'all' && (
            <button className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              Crear Documento
            </button>
          )}
        </div>
      )}

      {/* Statistics */}
      {documents.length > 0 && (
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Estadísticas</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">
                {documents.filter(d => d.type === 'invoice').length}
              </div>
              <div className="text-sm text-gray-600">Facturas</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                {documents.filter(d => d.type === 'product-info').length}
              </div>
              <div className="text-sm text-gray-600">Info Productos</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">
                {documents.filter(d => d.type === 'marketing').length}
              </div>
              <div className="text-sm text-gray-600">Marketing</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">
                {documents.filter(d => d.status === 'completed').length}
              </div>
              <div className="text-sm text-gray-600">Completados</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DocumentLibrary;