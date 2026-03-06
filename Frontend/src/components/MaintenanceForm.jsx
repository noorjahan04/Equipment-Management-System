import React, { useState } from 'react';
import { Calendar, User, FileText } from 'lucide-react';
import api from '../services/api';

const MaintenanceForm = ({ equipmentId, onSuccess, onCancel }) => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    maintenanceDate: new Date().toISOString().split('T')[0],
    notes: '',
    performedBy: '',
  });
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    if (!formData.maintenanceDate) newErrors.maintenanceDate = 'Maintenance date is required';
    if (!formData.notes.trim()) newErrors.notes = 'Notes are required';
    if (!formData.performedBy.trim()) newErrors.performedBy = 'Performed by is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!equipmentId) {
      alert('Equipment ID is missing');
      return;
    }

    if (!validateForm()) return;

    setLoading(true);
    try {
      await api.post('/maintenance', {
        equipment: equipmentId,
        ...formData,
      });
      onSuccess();
    } catch (error) {
      alert(error.response?.data?.message || 'Error logging maintenance');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Maintenance Date Field */}
      <div>
        <label htmlFor="maintenanceDate" className="label">
          <span className="flex items-center gap-2">
            <Calendar className="w-4 h-4" /> Maintenance Date
          </span>
        </label>
        <input
          id="maintenanceDate"
          name="maintenanceDate"
          type="date"
          value={formData.maintenanceDate}
          onChange={handleChange}
          className={`input-field ${errors.maintenanceDate ? 'border-red-500 focus:ring-red-500' : ''}`}
        />
        {errors.maintenanceDate && (
          <p className="mt-1 text-sm text-red-600">{errors.maintenanceDate}</p>
        )}
      </div>

      {/* Notes Field */}
      <div>
        <label htmlFor="notes" className="label">
          <span className="flex items-center gap-2">
            <FileText className="w-4 h-4" /> Notes
          </span>
        </label>
        <textarea
          id="notes"
          name="notes"
          value={formData.notes}
          onChange={handleChange}
          rows="3"
          className={`input-field resize-none ${
            errors.notes ? 'border-red-500 focus:ring-red-500' : ''
          }`}
          placeholder="Enter maintenance notes..."
        />
        {errors.notes && (
          <p className="mt-1 text-sm text-red-600">{errors.notes}</p>
        )}
      </div>

      {/* Performed By Field */}
      <div>
        <label htmlFor="performedBy" className="label">
          <span className="flex items-center gap-2">
            <User className="w-4 h-4" /> Performed By
          </span>
        </label>
        <input
          id="performedBy"
          name="performedBy"
          type="text"
          value={formData.performedBy}
          onChange={handleChange}
          className={`input-field ${
            errors.performedBy ? 'border-red-500 focus:ring-red-500' : ''
          }`}
          placeholder="Enter technician name"
        />
        {errors.performedBy && (
          <p className="mt-1 text-sm text-red-600">{errors.performedBy}</p>
        )}
      </div>

      {/* Form Actions */}
      <div className="flex justify-end gap-3 pt-4 border-t border-gray-200">
        <button
          type="button"
          onClick={onCancel}
          className="btn-secondary"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={loading}
          className="btn-primary"
        >
          {loading ? (
            <div className="flex items-center gap-2">
              <div className="spinner"></div>
              <span>Logging...</span>
            </div>
          ) : (
            'Log Maintenance'
          )}
        </button>
      </div>
    </form>
  );
};

export default MaintenanceForm;