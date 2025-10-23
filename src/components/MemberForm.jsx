import { useState, useEffect } from 'react';
import './MemberForm.css';

function MemberForm({ onSubmit, editingMember, onCancel }) {
  const [formData, setFormData] = useState({
    insuranceId: '',
    lastName: '',
    firstName: '',
    middleName: '',
    birthdate: '',
    age: '',
    sex: '',
    address: '',
    email: '',
    contactNo: '',
    membershipPlan: ''
  });

  useEffect(() => {
    if (editingMember) {
      setFormData(editingMember);
    } else {
      resetForm();
    }
  }, [editingMember]);

  const resetForm = () => {
    setFormData({
      insuranceId: '',
      lastName: '',
      firstName: '',
      middleName: '',
      birthdate: '',
      age: '',
      sex: '',
      address: '',
      email: '',
      contactNo: '',
      membershipPlan: ''
    });
  };

  const calculateAge = (birthdate) => {
    if (!birthdate) return '';
    const today = new Date();
    const birth = new Date(birthdate);
    let age = today.getFullYear() - birth.getFullYear();
    const monthDiff = today.getMonth() - birth.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    return age;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
      ...(name === 'birthdate' && { age: calculateAge(value) })
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.lastName || !formData.firstName || !formData.birthdate || 
        !formData.sex || !formData.email || !formData.contactNo || !formData.membershipPlan) {
      alert('Please fill in all required fields');
      return;
    }

    onSubmit(formData);
    if (!editingMember) {
      resetForm();
    }
  };

  return (
    <div className="member-form-container">
      <h2>{editingMember ? 'Edit Member' : 'Add New Member'}</h2>
      <form onSubmit={handleSubmit} className="member-form">
        {editingMember && (
          <div className="form-group full-width">
            <label>Insurance ID</label>
            <input type="text" value={formData.insuranceId} disabled className="disabled-input" />
          </div>
        )}

        <div className="form-row">
          <div className="form-group">
            <label>Last Name *</label>
            <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} required placeholder="Enter last name" />
          </div>
          <div className="form-group">
            <label>First Name *</label>
            <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} required placeholder="Enter first name" />
          </div>
          <div className="form-group">
            <label>Middle Name</label>
            <input type="text" name="middleName" value={formData.middleName} onChange={handleChange} placeholder="Enter middle name" />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Birthdate *</label>
            <input type="date" name="birthdate" value={formData.birthdate} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Age</label>
            <input type="number" name="age" value={formData.age} readOnly className="disabled-input" placeholder="Auto-calculated" />
          </div>
          <div className="form-group">
            <label>Sex *</label>
            <select name="sex" value={formData.sex} onChange={handleChange} required>
              <option value="">Select</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Address *</label>
            <input type="text" name="address" value={formData.address} onChange={handleChange} required placeholder="Enter complete address" />
          </div>
          <div className="form-group">
            <label>Email Address *</label>
            <input type="email" name="email" value={formData.email} onChange={handleChange} required placeholder="example@email.com" />
          </div>
          <div className="form-group">
            <label>Contact No. *</label>
            <input type="tel" name="contactNo" value={formData.contactNo} onChange={handleChange} required placeholder="09XX XXX XXXX" />
          </div>
        </div>

        <div className="form-group full-width">
          <label>Membership Plan *</label>
          <select name="membershipPlan" value={formData.membershipPlan} onChange={handleChange} required>
            <option value="">Select Plan</option>
            <option value="Basic">Basic</option>
            <option value="Silver">Silver</option>
            <option value="Gold">Gold</option>
            <option value="Platinum">Platinum</option>
          </select>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            {editingMember ? 'Update Member' : 'Add Member'}
          </button>
          {editingMember && (
            <button type="button" className="btn btn-secondary" onClick={onCancel}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default MemberForm;
