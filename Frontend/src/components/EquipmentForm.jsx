import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import api from '../services/api';

const EquipmentForm = ({ equipment, onSuccess, onCancel }) => {
  const [types, setTypes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: equipment?.name || '',
    type: equipment?.type?._id || '',
    status: equipment?.status || 'Active',
    lastCleanedDate: equipment?.lastCleanedDate 
      ? new Date(equipment.lastCleanedDate).toISOString().split('T')[0] 
      : new Date().toISOString().split('T')[0],
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    fetchTypes();
  }, []);

  const fetchTypes = async () => {
    try {
      // Try to get from equipment-types endpoint
      try {
        const response = await api.get('/equipment-types');
        setTypes(response.data.data);
      } catch (error) {
        // Fallback to getting from equipment
        const response = await api.get('/equipment');
        const typeMap = new Map();
        response.data.data.forEach(item => {
          if (item.type && item.type._id) {
            typeMap.set(item.type._id, item.type);
          }
        });
        setTypes(Array.from(typeMap.values()));
      }
    } catch (error) {
      console.error('Error fetching types:', error);
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.type) newErrors.type = 'Type is required';
    if (!formData.lastCleanedDate) newErrors.lastCleanedDate = 'Last cleaned date is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setLoading(true);
    try {
      if (equipment) {
        await api.put(`/equipment/${equipment._id}`, formData);
      } else {
        await api.post('/equipment', formData);
      }
      onSuccess();
    } catch (error) {
      alert(error.response?.data?.message || 'Error saving equipment');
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
      {/* Name Field */}
      <div>
        <label htmlFor="name" className="label">
          Equipment Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          value={formData.name}
          onChange={handleChange}
          className={`input-field ${errors.name ? 'border-red-500 focus:ring-red-500' : ''}`}
          placeholder="Enter equipment name"
        />
        {errors.name && (
          <p className="mt-1 text-sm text-red-600">{errors.name}</p>
        )}
      </div>

      {/* Type Field */}
      <div>
        <label htmlFor="type" className="label">
          Equipment Type
        </label>
        <select
          id="type"
          name="type"
          value={formData.type}
          onChange={handleChange}
          className={`select-field ${errors.type ? 'border-red-500 focus:ring-red-500' : ''}`}
        >
          <option value="">Select a type</option>
          {types.map(type => (
            <option key={type._id} value={type._id}>
              {type.name}
            </option>
          ))}
        </select>
        {errors.type && (
          <p className="mt-1 text-sm text-red-600">{errors.type}</p>
        )}
      </div>

      {/* Status Field */}
      <div>
        <label htmlFor="status" className="label">
          Status
        </label>
        <select
          id="status"
          name="status"
          value={formData.status}
          onChange={handleChange}
          className="select-field"
        >
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
          <option value="Under Maintenance">Under Maintenance</option>
        </select>
      </div>

      {/* Last Cleaned Date Field */}
      <div>
        <label htmlFor="lastCleanedDate" className="label">
          Last Cleaned Date
        </label>
        <input
          id="lastCleanedDate"
          name="lastCleanedDate"
          type="date"
          value={formData.lastCleanedDate}
          onChange={handleChange}
          className={`input-field ${errors.lastCleanedDate ? 'border-red-500 focus:ring-red-500' : ''}`}
        />
        {errors.lastCleanedDate && (
          <p className="mt-1 text-sm text-red-600">{errors.lastCleanedDate}</p>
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
              <span>Saving...</span>
            </div>
          ) : (
            equipment ? 'Update Equipment' : 'Create Equipment'
          )}
        </button>
      </div>
    </form>
  );
};

export default EquipmentForm;