import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  Pencil, 
  Trash2, 
  History,
  ChevronLeft,
  ChevronRight,
  Package,
  Loader
} from 'lucide-react';
import EquipmentForm from './EquipmentForm';
import MaintenanceForm from './MaintenanceForm';
import MaintenanceHistory from './MaintenanceHistory';
import api from '../services/api';

const EquipmentTable = () => {
  const [equipment, setEquipment] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedEquipment, setSelectedEquipment] = useState(null);
  const [showEquipmentForm, setShowEquipmentForm] = useState(false);
  const [showMaintenanceForm, setShowMaintenanceForm] = useState(false);
  const [showMaintenanceHistory, setShowMaintenanceHistory] = useState(false);
  const [filters, setFilters] = useState({
    status: '',
    search: '',
  });
  const [sorting, setSorting] = useState({
    sortBy: 'createdAt',
    sortOrder: 'desc',
  });
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    pages: 0,
  });

  useEffect(() => {
    fetchEquipment();
  }, [filters.status, filters.search, sorting.sortBy, sorting.sortOrder, pagination.page]);

  const fetchEquipment = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page: pagination.page,
        limit: pagination.limit,
        sortBy: sorting.sortBy,
        sortOrder: sorting.sortOrder,
      });
      
      if (filters.status) {
        params.append('status', filters.status);
      }
      if (filters.search) {
        params.append('search', filters.search);
      }

      const response = await api.get(`/equipment?${params}`);
      setEquipment(response.data.data);
      setPagination(response.data.pagination);
    } catch (error) {
      console.error('Error fetching equipment:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this equipment?')) {
      try {
        await api.delete(`/equipment/${id}`);
        fetchEquipment();
      } catch (error) {
        alert(error.response?.data?.message || 'Error deleting equipment');
      }
    }
  };

  const handleSort = (column) => {
    setSorting(prev => ({
      sortBy: column,
      sortOrder: prev.sortBy === column && prev.sortOrder === 'asc' ? 'desc' : 'asc',
    }));
  };

  const formatDate = (date) => {
    if (!date) return 'N/A';
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Active':
        return <span className="badge-active">Active</span>;
      case 'Inactive':
        return <span className="badge-inactive">Inactive</span>;
      case 'Under Maintenance':
        return <span className="badge-maintenance">Under Maintenance</span>;
      default:
        return null;
    }
  };

  const SortIcon = ({ column }) => {
    if (sorting.sortBy !== column) return null;
    return <span className="ml-1">{sorting.sortOrder === 'asc' ? '↑' : '↓'}</span>;
  };

  return (
    <div className="space-y-6">
      {/* Filter Section */}
      <div className="filter-container">
        <div className="flex flex-wrap gap-4 flex-1">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search equipment..."
              value={filters.search}
              onChange={(e) => {
                setFilters(prev => ({ ...prev, search: e.target.value }));
                setPagination(prev => ({ ...prev, page: 1 }));
              }}
              className="input-field pl-10"
            />
          </div>
          
          <div className="relative min-w-[150px]">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <select
              value={filters.status}
              onChange={(e) => {
                setFilters(prev => ({ ...prev, status: e.target.value }));
                setPagination(prev => ({ ...prev, page: 1 }));
              }}
              className="select-field pl-10"
            >
              <option value="">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
              <option value="Under Maintenance">Under Maintenance</option>
            </select>
          </div>
        </div>
        
        <button
          onClick={() => {
            setSelectedEquipment(null);
            setShowEquipmentForm(true);
          }}
          className="btn-primary"
        >
          <Plus className="w-5 h-5" />
          <span>Add Equipment</span>
        </button>
      </div>

      {/* Equipment Table */}
      <div className="table-container">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader className="w-8 h-8 text-blue-600 animate-spin" />
          </div>
        ) : equipment.length === 0 ? (
          <div className="empty-state">
            <Package className="empty-state-icon" />
            <h3 className="empty-state-title">No equipment found</h3>
            <p className="empty-state-text">
              {filters.search || filters.status 
                ? 'Try adjusting your filters' 
                : 'Get started by adding your first equipment'}
            </p>
            {!filters.search && !filters.status && (
              <button
                onClick={() => {
                  setSelectedEquipment(null);
                  setShowEquipmentForm(true);
                }}
                className="btn-primary mt-4"
              >
                <Plus className="w-5 h-5" />
                <span>Add Equipment</span>
              </button>
            )}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr className="bg-gradient-to-r from-gray-50 to-gray-100/50">
                  <th className="table-header cursor-pointer" onClick={() => handleSort('name')}>
                    <span className="flex items-center">
                      Name <SortIcon column="name" />
                    </span>
                  </th>
                  <th className="table-header">Type</th>
                  <th className="table-header cursor-pointer" onClick={() => handleSort('status')}>
                    <span className="flex items-center">
                      Status <SortIcon column="status" />
                    </span>
                  </th>
                  <th className="table-header cursor-pointer" onClick={() => handleSort('lastCleanedDate')}>
                    <span className="flex items-center">
                      Last Cleaned <SortIcon column="lastCleanedDate" />
                    </span>
                  </th>
                  <th className="table-header">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {equipment.map((item) => (
                  <tr key={item._id} className="table-row">
                    <td className="table-cell font-medium">{item.name}</td>
                    <td className="table-cell">
                      <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">
                        {item.type?.name || 'N/A'}
                      </span>
                    </td>
                    <td className="table-cell">{getStatusBadge(item.status)}</td>
                    <td className="table-cell text-gray-600">{formatDate(item.lastCleanedDate)}</td>
                    <td className="table-cell">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            setSelectedEquipment(item);
                            setShowMaintenanceHistory(true);
                          }}
                          className="btn-icon group"
                          title="View History"
                        >
                          <History className="w-4 h-4 group-hover:text-blue-600" />
                        </button>
                        <button
                          onClick={() => {
                            setSelectedEquipment(item);
                            setShowMaintenanceForm(true);
                          }}
                          className="btn-icon group"
                          title="Log Maintenance"
                        >
                          <Plus className="w-4 h-4 group-hover:text-green-600" />
                        </button>
                        <button
                          onClick={() => {
                            setSelectedEquipment(item);
                            setShowEquipmentForm(true);
                          }}
                          className="btn-icon group"
                          title="Edit"
                        >
                          <Pencil className="w-4 h-4 group-hover:text-blue-600" />
                        </button>
                        <button
                          onClick={() => handleDelete(item._id)}
                          className="btn-icon group"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4 group-hover:text-red-600" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Pagination */}
      {pagination.pages > 1 && !loading && (
        <div className="flex items-center justify-between bg-white px-4 py-3 rounded-lg shadow-sm border border-gray-200">
          <div className="text-sm text-gray-700">
            Showing <span className="font-medium">{(pagination.page - 1) * pagination.limit + 1}</span> to{' '}
            <span className="font-medium">
              {Math.min(pagination.page * pagination.limit, pagination.total)}
            </span>{' '}
            of <span className="font-medium">{pagination.total}</span> results
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setPagination(prev => ({ ...prev, page: prev.page - 1 }))}
              disabled={pagination.page === 1}
              className="btn-secondary px-3 py-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="px-4 py-2 bg-blue-50 text-blue-600 rounded-lg font-medium">
              {pagination.page}
            </span>
            <button
              onClick={() => setPagination(prev => ({ ...prev, page: prev.page + 1 }))}
              disabled={pagination.page === pagination.pages}
              className="btn-secondary px-3 py-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Modals */}
      {showEquipmentForm && (
        <div className="modal-overlay" onClick={() => setShowEquipmentForm(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="text-xl font-bold text-gray-900">
                {selectedEquipment ? 'Edit Equipment' : 'Add Equipment'}
              </h2>
            </div>
            <div className="modal-body">
              <EquipmentForm
                equipment={selectedEquipment}
                onSuccess={() => {
                  setShowEquipmentForm(false);
                  fetchEquipment();
                }}
                onCancel={() => setShowEquipmentForm(false)}
              />
            </div>
          </div>
        </div>
      )}

      {showMaintenanceForm && selectedEquipment && (
        <div className="modal-overlay" onClick={() => setShowMaintenanceForm(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2 className="text-xl font-bold text-gray-900">
                Log Maintenance - {selectedEquipment.name}
              </h2>
            </div>
            <div className="modal-body">
              <MaintenanceForm
                equipmentId={selectedEquipment._id}
                onSuccess={() => {
                  setShowMaintenanceForm(false);
                  fetchEquipment();
                }}
                onCancel={() => setShowMaintenanceForm(false)}
              />
            </div>
          </div>
        </div>
      )}

      {showMaintenanceHistory && selectedEquipment && (
        <MaintenanceHistory
          equipment={selectedEquipment}
          open={showMaintenanceHistory}
          onClose={() => {
            setShowMaintenanceHistory(false);
            setSelectedEquipment(null);
          }}
        />
      )}
    </div>
  );
};

export default EquipmentTable;