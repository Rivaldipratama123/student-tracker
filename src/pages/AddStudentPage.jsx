import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function AddStudentPage({ addStudent }) {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        jurusan: '',
        nim: '',
        status: 'Aktif'
    });

    const [errors, setErrors] = useState({});
    const [touched, setTouched] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });

        // Clear error when user starts typing
        if (errors[name]) {
            setErrors({
                ...errors,
                [name]: ''
            });
        }
    };

    const handleBlur = (field) => {
        setTouched({
            ...touched,
            [field]: true
        });
        validateField(field);
    };

    const validateField = (field) => {
        let newErrors = { ...errors };

        switch (field) {
            case 'name':
                if (!formData.name.trim()) {
                    newErrors.name = 'Name is required';
                } else if (formData.name.trim().length < 3) {
                    newErrors.name = 'Name must be at least 3 characters';
                } else {
                    delete newErrors.name;
                }
                break;
            case 'email':
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!formData.email.trim()) {
                    newErrors.email = 'Email is required';
                } else if (!emailRegex.test(formData.email)) {
                    newErrors.email = 'Please enter a valid email';
                } else {
                    delete newErrors.email;
                }
                break;
            case 'nim':
                if (!formData.nim.trim()) {
                    newErrors.nim = 'NIM is required';
                } else if (formData.nim.trim().length < 5) {
                    newErrors.nim = 'NIM must be at least 5 characters';
                } else {
                    delete newErrors.nim;
                }
                break;
            case 'jurusan':
                if (!formData.jurusan.trim()) {
                    newErrors.jurusan = 'Jurusan is required';
                } else {
                    delete newErrors.jurusan;
                }
                break;
            default:
                break;
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const validateForm = () => {
        const fields = ['name', 'email', 'nim', 'jurusan'];
        let isValid = true;

        fields.forEach(field => {
            if (!validateField(field)) {
                isValid = false;
            }
        });

        return isValid;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Mark all fields as touched
        setTouched({
            name: true,
            email: true,
            nim: true,
            jurusan: true
        });

        if (validateForm()) {
            addStudent(formData);
            navigate('/');
        }
    };

    const inputStyle = (fieldName) => ({
        width: '100%',
        padding: '14px 18px',
        fontSize: '16px',
        border: `2px solid ${errors[fieldName] && touched[fieldName] ? '#dc3545' : '#e0e0e0'}`,
        borderRadius: '10px',
        boxSizing: 'border-box',
        transition: 'all 0.3s ease',
        outline: 'none',
        background: '#fafafa'
    });

    return (
        <div style={{
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            padding: '40px 20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
        }}>
            <div style={{
                maxWidth: '700px',
                width: '100%',
                background: 'white',
                borderRadius: '20px',
                padding: '40px',
                boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
                animation: 'slideIn 0.4s ease-out'
            }}>
                {/* Header with Icon */}
                <div style={{
                    textAlign: 'center',
                    marginBottom: '40px'
                }}>
                    <div style={{
                        width: '80px',
                        height: '80px',
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        margin: '0 auto 20px',
                        fontSize: '40px',
                        boxShadow: '0 10px 30px rgba(102, 126, 234, 0.3)'
                    }}>
                        🎓
                    </div>
                    <h1 style={{
                        fontSize: '32px',
                        color: '#333',
                        margin: '0 0 10px 0',
                        fontWeight: '700'
                    }}>
                        Add New Student
                    </h1>
                    <p style={{
                        color: '#666',
                        fontSize: '16px',
                        margin: 0
                    }}>
                        Fill in the student information below
                    </p>
                </div>

                <form onSubmit={handleSubmit}>
                    {/* Name Field */}
                    <div style={{ marginBottom: '25px' }}>
                        <label style={{
                            display: 'block',
                            marginBottom: '10px',
                            fontWeight: '600',
                            color: '#333',
                            fontSize: '15px'
                        }}>
                            Name <span style={{ color: '#dc3545' }}>*</span>
                        </label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            onBlur={() => handleBlur('name')}
                            onFocus={(e) => e.target.style.borderColor = '#667eea'}
                            placeholder=""
                            style={inputStyle('name')}
                        />
                        {errors.name && touched.name && (
                            <div style={{
                                color: '#dc3545',
                                fontSize: '13px',
                                marginTop: '6px',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '5px'
                            }}>

                            </div>
                        )}
                    </div>

                    {/* Email Field */}
                    <div style={{ marginBottom: '25px' }}>
                        <label style={{
                            display: 'block',
                            marginBottom: '10px',
                            fontWeight: '600',
                            color: '#333',
                            fontSize: '15px'
                        }}>
                            Email Address <span style={{ color: '#dc3545' }}>*</span>
                        </label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            onBlur={() => handleBlur('email')}
                            onFocus={(e) => e.target.style.borderColor = '#667eea'}
                            placeholder=""
                            style={inputStyle('email')}
                        />
                        {errors.email && touched.email && (
                            <div style={{
                                color: '#dc3545',
                                fontSize: '13px',
                                marginTop: '6px',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '5px'
                            }}>

                            </div>
                        )}
                    </div>

                    {/* NIM and Jurusan in Grid */}
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: '20px',
                        marginBottom: '25px'
                    }}>
                        {/* NIM Field */}
                        <div>
                            <label style={{
                                display: 'block',
                                marginBottom: '10px',
                                fontWeight: '600',
                                color: '#333',
                                fontSize: '15px'
                            }}>
                                Student ID (NIM) <span style={{ color: '#dc3545' }}>*</span>
                            </label>
                            <input
                                type="text"
                                name="nim"
                                value={formData.nim}
                                onChange={handleChange}
                                onBlur={() => handleBlur('nim')}
                                onFocus={(e) => e.target.style.borderColor = '#667eea'}
                                placeholder=""
                                style={inputStyle('nim')}
                            />
                            {errors.nim && touched.nim && (
                                <div style={{
                                    color: '#dc3545',
                                    fontSize: '13px',
                                    marginTop: '6px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '5px'
                                }}>

                                </div>
                            )}
                        </div>

                        {/* Jurusan Field */}
                        <div>
                            <label style={{
                                display: 'block',
                                marginBottom: '10px',
                                fontWeight: '600',
                                color: '#333',
                                fontSize: '15px'
                            }}>
                                Jurusan <span style={{ color: '#dc3545' }}>*</span>
                            </label>
                            <input
                                type="text"
                                name="jurusan"
                                value={formData.jurusan}
                                onChange={handleChange}
                                onBlur={() => handleBlur('jurusan')}
                                onFocus={(e) => e.target.style.borderColor = '#667eea'}
                                placeholder=""
                                style={inputStyle('jurusan')}
                            />
                            {errors.jurusan && touched.jurusan && (
                                <div style={{
                                    color: '#dc3545',
                                    fontSize: '13px',
                                    marginTop: '6px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: '5px'
                                }}>

                                </div>
                            )}
                        </div>
                    </div>

                    {/* Status Field */}
                    <div style={{ marginBottom: '35px' }}>
                        <label style={{
                            display: 'block',
                            marginBottom: '10px',
                            fontWeight: '600',
                            color: '#333',
                            fontSize: '15px'
                        }}>
                            Status
                        </label>
                        <select
                            name="status"
                            value={formData.status}
                            onChange={handleChange}
                            onFocus={(e) => e.target.style.borderColor = '#667eea'}
                            style={{
                                width: '100%',
                                padding: '14px 18px',
                                fontSize: '16px',
                                border: '2px solid #e0e0e0',
                                borderRadius: '10px',
                                boxSizing: 'border-box',
                                cursor: 'pointer',
                                background: '#fafafa',
                                outline: 'none',
                                transition: 'all 0.3s ease'
                            }}
                        >
                            <option value="Aktif">✅ Active</option>
                            <option value="Lulus">🎓 Lulus</option>
                            <option value="Cuti">⏸️ Cuti</option>
                        </select>
                    </div>

                    {/* Buttons */}
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: '15px'
                    }}>
                        <button
                            type="submit"
                            style={{
                                padding: '16px',
                                fontSize: '17px',
                                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                color: 'white',
                                border: 'none',
                                borderRadius: '10px',
                                cursor: 'pointer',
                                fontWeight: '700',
                                transition: 'all 0.3s ease',
                                boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)'
                            }}
                            onMouseEnter={(e) => {
                                e.target.style.transform = 'translateY(-2px)';
                                e.target.style.boxShadow = '0 6px 20px rgba(102, 126, 234, 0.6)';
                            }}
                            onMouseLeave={(e) => {
                                e.target.style.transform = 'translateY(0)';
                                e.target.style.boxShadow = '0 4px 15px rgba(102, 126, 234, 0.4)';
                            }}
                        >
                            ✅ Add Student
                        </button>
                        <button
                            type="button"
                            onClick={() => navigate('/')}
                            style={{
                                padding: '16px',
                                fontSize: '17px',
                                background: '#fff',
                                color: '#666',
                                border: '2px solid #e0e0e0',
                                borderRadius: '10px',
                                cursor: 'pointer',
                                fontWeight: '600',
                                transition: 'all 0.3s ease'
                            }}
                            onMouseEnter={(e) => {
                                e.target.style.borderColor = '#999';
                                e.target.style.color = '#333';
                            }}
                            onMouseLeave={(e) => {
                                e.target.style.borderColor = '#e0e0e0';
                                e.target.style.color = '#666';
                            }}
                        >
                            ← Cancel
                        </button>
                    </div>
                </form>

                {/* Helper Text */}
                <div style={{
                    marginTop: '25px',
                    padding: '15px',
                    background: '#f0f4ff',
                    borderRadius: '10px',
                    borderLeft: '4px solid #667eea'
                }}>
                    <p style={{
                        margin: 0,
                        fontSize: '13px',
                        color: '#555',
                        lineHeight: '1.6'
                    }}>
                        💡 <strong>Tip:</strong> Make sure all required fields are filled correctly before submitting.
                    </p>
                </div>
            </div>

            <style>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
        </div>
    );
}

export default AddStudentPage;