import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function StudentDetailPage({ students, updateStudent }) {
    const { id } = useParams();
    const navigate = useNavigate();
    const student = students.find(s => s.id === id);

    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        jurusan: '',
        nim: '',
        status: 'Aktif'
    });

    useEffect(() => {
        if (student) {
            setFormData({
                name: student.name,
                email: student.email,
                jurusan: student.jurusan,
                nim: student.nim,
                status: student.status
            });
        }
    }, [student]);

    if (!student) {
        return (
            <div style={{
                minHeight: '100vh',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
            }}>
                <div style={{
                    background: 'white',
                    padding: '40px',
                    borderRadius: '12px',
                    textAlign: 'center'
                }}>
                    <h2 style={{ color: '#dc3545', marginBottom: '20px' }}>Student Not Found</h2>
                    <button
                        onClick={() => navigate('/')}
                        style={{
                            padding: '12px 24px',
                            background: '#667eea',
                            color: 'white',
                            border: 'none',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            fontSize: '16px',
                            fontWeight: 'bold'
                        }}
                    >
                        Back to Home
                    </button>
                </div>
            </div>
        );
    }

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSave = () => {
        updateStudent({
            ...student,
            ...formData
        });
        setIsEditing(false);
        alert('Student updated successfully!');
    };

    return (
        <div style={{
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            padding: '20px'
        }}>
            <div style={{
                maxWidth: '800px',
                margin: '0 auto',
                background: 'white',
                borderRadius: '12px',
                padding: '30px',
                boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
            }}>
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '30px'
                }}>
                    <h1 style={{
                        fontSize: '32px',
                        color: '#667eea',
                        margin: 0
                    }}>
                        📋 Student Details
                    </h1>
                    <button
                        onClick={() => navigate('/')}
                        style={{
                            padding: '10px 20px',
                            background: '#6c757d',
                            color: 'white',
                            border: 'none',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            fontSize: '14px',
                            fontWeight: 'bold'
                        }}
                    >
                        ← Back
                    </button>
                </div>

                {!isEditing ? (
                    // VIEW MODE
                    <div>
                        <div style={{
                            background: '#f8f9fa',
                            padding: '30px',
                            borderRadius: '8px',
                            marginBottom: '20px'
                        }}>
                            <div style={{ marginBottom: '20px' }}>
                                <label style={{
                                    display: 'block',
                                    fontSize: '14px',
                                    color: '#666',
                                    marginBottom: '5px',
                                    fontWeight: 'bold'
                                }}>
                                    NAME
                                </label>
                                <p style={{
                                    fontSize: '20px',
                                    color: '#333',
                                    margin: 0,
                                    fontWeight: 'bold'
                                }}>
                                    {student.name}
                                </p>
                            </div>

                            <div style={{ marginBottom: '20px' }}>
                                <label style={{
                                    display: 'block',
                                    fontSize: '14px',
                                    color: '#666',
                                    marginBottom: '5px',
                                    fontWeight: 'bold'
                                }}>
                                    EMAIL
                                </label>
                                <p style={{
                                    fontSize: '18px',
                                    color: '#333',
                                    margin: 0
                                }}>
                                    📧 {student.email}
                                </p>
                            </div>

                            <div style={{ marginBottom: '20px' }}>
                                <label style={{
                                    display: 'block',
                                    fontSize: '14px',
                                    color: '#666',
                                    marginBottom: '5px',
                                    fontWeight: 'bold'
                                }}>
                                    NIM
                                </label>
                                <p style={{
                                    fontSize: '18px',
                                    color: '#333',
                                    margin: 0
                                }}>
                                    🎓 {student.nim}
                                </p>
                            </div>

                            <div style={{ marginBottom: '20px' }}>
                                <label style={{
                                    display: 'block',
                                    fontSize: '14px',
                                    color: '#666',
                                    marginBottom: '5px',
                                    fontWeight: 'bold'
                                }}>
                                    JURUSAN
                                </label>
                                <p style={{
                                    fontSize: '18px',
                                    color: '#333',
                                    margin: 0
                                }}>
                                    📚 {student.jurusan}
                                </p>
                            </div>

                            <div style={{ marginBottom: '20px' }}>
                                <label style={{
                                    display: 'block',
                                    fontSize: '14px',
                                    color: '#666',
                                    marginBottom: '5px',
                                    fontWeight: 'bold'
                                }}>
                                    STATUS
                                </label>
                                <span style={{
                                    display: 'inline-block',
                                    padding: '8px 16px',
                                    borderRadius: '12px',
                                    fontSize: '16px',
                                    fontWeight: 'bold',
                                    background: student.status === 'Lulus' ? '#d4edda' :
                                        student.status === 'Aktif' ? '#d1ecf1' : '#fff3cd',
                                    color: student.status === 'Lulus' ? '#155724' :
                                        student.status === 'Aktif' ? '#0c5460' : '#856404'
                                }}>
                                    {student.status}
                                </span>
                            </div>

                            <div>
                                <label style={{
                                    display: 'block',
                                    fontSize: '14px',
                                    color: '#666',
                                    marginBottom: '5px',
                                    fontWeight: 'bold'
                                }}>
                                    CREATED AT
                                </label>
                                <p style={{
                                    fontSize: '14px',
                                    color: '#999',
                                    margin: 0
                                }}>
                                    🕐 {new Date(student.createdAt).toLocaleString()}
                                </p>
                            </div>
                        </div>

                        <button
                            onClick={() => setIsEditing(true)}
                            style={{
                                width: '100%',
                                padding: '14px',
                                background: '#667eea',
                                color: 'white',
                                border: 'none',
                                borderRadius: '8px',
                                cursor: 'pointer',
                                fontSize: '16px',
                                fontWeight: 'bold'
                            }}
                        >
                            ✏️ Edit Student
                        </button>
                    </div>
                ) : (
                    // EDIT MODE
                    <div>
                        <div style={{ marginBottom: '20px' }}>
                            <label style={{
                                display: 'block',
                                marginBottom: '8px',
                                fontWeight: 'bold',
                                color: '#333'
                            }}>
                                Name *
                            </label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                style={{
                                    width: '100%',
                                    padding: '12px',
                                    fontSize: '16px',
                                    border: '2px solid #e0e0e0',
                                    borderRadius: '8px',
                                    boxSizing: 'border-box'
                                }}
                            />
                        </div>

                        <div style={{ marginBottom: '20px' }}>
                            <label style={{
                                display: 'block',
                                marginBottom: '8px',
                                fontWeight: 'bold',
                                color: '#333'
                            }}>
                                Email *
                            </label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                style={{
                                    width: '100%',
                                    padding: '12px',
                                    fontSize: '16px',
                                    border: '2px solid #e0e0e0',
                                    borderRadius: '8px',
                                    boxSizing: 'border-box'
                                }}
                            />
                        </div>

                        <div style={{ marginBottom: '20px' }}>
                            <label style={{
                                display: 'block',
                                marginBottom: '8px',
                                fontWeight: 'bold',
                                color: '#333'
                            }}>
                                NIM *
                            </label>
                            <input
                                type="text"
                                name="nim"
                                value={formData.nim}
                                onChange={handleChange}
                                style={{
                                    width: '100%',
                                    padding: '12px',
                                    fontSize: '16px',
                                    border: '2px solid #e0e0e0',
                                    borderRadius: '8px',
                                    boxSizing: 'border-box'
                                }}
                            />
                        </div>

                        <div style={{ marginBottom: '20px' }}>
                            <label style={{
                                display: 'block',
                                marginBottom: '8px',
                                fontWeight: 'bold',
                                color: '#333'
                            }}>
                                Jurusan *
                            </label>
                            <input
                                type="text"
                                name="jurusan"
                                value={formData.jurusan}
                                onChange={handleChange}
                                style={{
                                    width: '100%',
                                    padding: '12px',
                                    fontSize: '16px',
                                    border: '2px solid #e0e0e0',
                                    borderRadius: '8px',
                                    boxSizing: 'border-box'
                                }}
                            />
                        </div>

                        <div style={{ marginBottom: '30px' }}>
                            <label style={{
                                display: 'block',
                                marginBottom: '8px',
                                fontWeight: 'bold',
                                color: '#333'
                            }}>
                                Status
                            </label>
                            <select
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                                style={{
                                    width: '100%',
                                    padding: '12px',
                                    fontSize: '16px',
                                    border: '2px solid #e0e0e0',
                                    borderRadius: '8px',
                                    boxSizing: 'border-box'
                                }}
                            >
                                <option value="Aktif">Aktif</option>
                                <option value="Lulus">Lulus</option>
                                <option value="Cuti">Cuti</option>
                            </select>
                        </div>

                        <div style={{ display: 'flex', gap: '10px' }}>
                            <button
                                onClick={handleSave}
                                style={{
                                    flex: 1,
                                    padding: '12px',
                                    background: '#28a745',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '8px',
                                    cursor: 'pointer',
                                    fontSize: '16px',
                                    fontWeight: 'bold'
                                }}
                            >
                                💾 Save Changes
                            </button>
                            <button
                                onClick={() => setIsEditing(false)}
                                style={{
                                    flex: 1,
                                    padding: '12px',
                                    background: '#6c757d',
                                    color: 'white',
                                    border: 'none',
                                    borderRadius: '8px',
                                    cursor: 'pointer',
                                    fontSize: '16px',
                                    fontWeight: 'bold'
                                }}
                            >
                                ❌ Cancel
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

export default StudentDetailPage;