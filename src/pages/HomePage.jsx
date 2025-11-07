import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function HomePage({ students, deleteStudent }) {
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState('');
    const [filterStatus, setFilterStatus] = useState('all');

    const handleDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this student?')) {
            deleteStudent(id);
        }
    };

    // Filter students berdasarkan search dan status
    const filteredStudents = students.filter(student => {
        const matchesSearch =
            student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            student.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
            student.nim.toLowerCase().includes(searchQuery.toLowerCase()) ||
            student.jurusan.toLowerCase().includes(searchQuery.toLowerCase());

        const matchesStatus = filterStatus === 'all' || student.status === filterStatus;

        return matchesSearch && matchesStatus;
    });

    // Statistics
    const totalStudents = students.length;
    const activeStudents = students.filter(s => s.status === 'Aktif').length;
    const graduatedStudents = students.filter(s => s.status === 'Lulus').length;
    const onLeaveStudents = students.filter(s => s.status === 'Cuti').length;

    return (
        <div style={{
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            padding: '20px'
        }}>
            <div style={{
                maxWidth: '1200px',
                margin: '0 auto',
                background: 'white',
                borderRadius: '12px',
                padding: '30px',
                boxShadow: '0 10px 30px rgba(0,0,0,0.2)'
            }}>
                {/* Header */}
                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '30px'
                }}>
                    <h1 style={{
                        fontSize: '36px',
                        color: '#667eea',
                        margin: 0
                    }}>
                        🎓 Student Tracker
                    </h1>
                    <Link to="/add" style={{ textDecoration: 'none' }}>
                        <button style={{
                            padding: '12px 24px',
                            fontSize: '16px',
                            background: '#667eea',
                            color: 'white',
                            border: 'none',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            fontWeight: 'bold',
                            transition: 'transform 0.2s'
                        }}
                            onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'}
                            onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                        >
                            ➕ Add Student
                        </button>
                    </Link>
                </div>

                {/* Statistics Cards */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                    gap: '15px',
                    marginBottom: '30px'
                }}>
                    <div style={{
                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                        padding: '20px',
                        borderRadius: '12px',
                        color: 'white',
                        boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                    }}>
                        <div style={{ fontSize: '14px', opacity: 0.9, marginBottom: '5px' }}>Total Students</div>
                        <div style={{ fontSize: '32px', fontWeight: 'bold' }}>{totalStudents}</div>
                    </div>

                    <div style={{
                        background: 'linear-gradient(135deg, #11998e 0%, #38ef7d 100%)',
                        padding: '20px',
                        borderRadius: '12px',
                        color: 'white',
                        boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                    }}>
                        <div style={{ fontSize: '14px', opacity: 0.9, marginBottom: '5px' }}>Active</div>
                        <div style={{ fontSize: '32px', fontWeight: 'bold' }}>{activeStudents}</div>
                    </div>

                    <div style={{
                        background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                        padding: '20px',
                        borderRadius: '12px',
                        color: 'white',
                        boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                    }}>
                        <div style={{ fontSize: '14px', opacity: 0.9, marginBottom: '5px' }}>Graduated</div>
                        <div style={{ fontSize: '32px', fontWeight: 'bold' }}>{graduatedStudents}</div>
                    </div>

                    <div style={{
                        background: 'linear-gradient(135deg, #fad0c4 0%, #ffd1ff 100%)',
                        padding: '20px',
                        borderRadius: '12px',
                        color: '#333',
                        boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                    }}>
                        <div style={{ fontSize: '14px', opacity: 0.7, marginBottom: '5px' }}>On Leave</div>
                        <div style={{ fontSize: '32px', fontWeight: 'bold' }}>{onLeaveStudents}</div>
                    </div>
                </div>

                {/* Search & Filter */}
                <div style={{
                    display: 'flex',
                    gap: '15px',
                    marginBottom: '20px',
                    flexWrap: 'wrap'
                }}>
                    <input
                        type="text"
                        placeholder="🔍 Search by name, email, NIM, or jurusan..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        style={{
                            flex: 1,
                            minWidth: '250px',
                            padding: '12px 20px',
                            fontSize: '16px',
                            border: '2px solid #e0e0e0',
                            borderRadius: '8px',
                            outline: 'none'
                        }}
                    />

                    <select
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value)}
                        style={{
                            padding: '12px 20px',
                            fontSize: '16px',
                            border: '2px solid #e0e0e0',
                            borderRadius: '8px',
                            outline: 'none',
                            cursor: 'pointer',
                            background: 'white'
                        }}
                    >
                        <option value="all">All Status</option>
                        <option value="Aktif">Aktif</option>
                        <option value="Lulus">Lulus</option>
                        <option value="Cuti">Cuti</option>
                    </select>

                    {(searchQuery || filterStatus !== 'all') && (
                        <button
                            onClick={() => {
                                setSearchQuery('');
                                setFilterStatus('all');
                            }}
                            style={{
                                padding: '12px 20px',
                                background: '#6c757d',
                                color: 'white',
                                border: 'none',
                                borderRadius: '8px',
                                cursor: 'pointer',
                                fontSize: '16px',
                                fontWeight: 'bold'
                            }}
                        >
                            ❌ Clear
                        </button>
                    )}
                </div>

                {/* Results Info */}
                {(searchQuery || filterStatus !== 'all') && (
                    <div style={{
                        padding: '12px 20px',
                        background: '#e7f3ff',
                        borderRadius: '8px',
                        marginBottom: '20px',
                        color: '#004085',
                        fontSize: '14px'
                    }}>
                        Showing {filteredStudents.length} of {totalStudents} students
                    </div>
                )}

                {/* Student List */}
                {filteredStudents.length === 0 ? (
                    <div style={{
                        textAlign: 'center',
                        padding: '60px 20px',
                        background: '#f8f9fa',
                        borderRadius: '12px'
                    }}>
                        <div style={{ fontSize: '48px', marginBottom: '20px' }}>
                            {students.length === 0 ? '📚' : '🔍'}
                        </div>
                        <p style={{ fontSize: '20px', color: '#666', margin: 0 }}>
                            {students.length === 0
                                ? 'No students yet. Click "Add Student" to get started!'
                                : 'No students found matching your criteria.'}
                        </p>
                    </div>
                ) : (
                    <div style={{ display: 'grid', gap: '15px' }}>
                        {filteredStudents.map((student) => (
                            <div
                                key={student.id}
                                style={{
                                    background: 'white',
                                    border: '2px solid #e0e0e0',
                                    borderRadius: '12px',
                                    padding: '20px',
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    transition: 'all 0.3s ease',
                                    cursor: 'pointer'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.borderColor = '#667eea';
                                    e.currentTarget.style.transform = 'translateY(-2px)';
                                    e.currentTarget.style.boxShadow = '0 4px 12px rgba(102, 126, 234, 0.2)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.borderColor = '#e0e0e0';
                                    e.currentTarget.style.transform = 'translateY(0)';
                                    e.currentTarget.style.boxShadow = 'none';
                                }}
                                onClick={() => navigate(`/student/${student.id}`)}
                            >
                                <div>
                                    <h3 style={{ margin: '0 0 10px 0', color: '#333', fontSize: '22px' }}>
                                        {student.name}
                                    </h3>
                                    <p style={{ margin: '5px 0', color: '#666', fontSize: '15px' }}>
                                        📧 {student.email}
                                    </p>
                                    <p style={{ margin: '5px 0', color: '#666', fontSize: '15px' }}>
                                        🎓 {student.jurusan} | NIM: {student.nim}
                                    </p>
                                    <span style={{
                                        display: 'inline-block',
                                        padding: '6px 14px',
                                        borderRadius: '12px',
                                        fontSize: '14px',
                                        fontWeight: 'bold',
                                        marginTop: '10px',
                                        background: student.status === 'Lulus' ? '#d4edda' :
                                            student.status === 'Aktif' ? '#d1ecf1' : '#fff3cd',
                                        color: student.status === 'Lulus' ? '#155724' :
                                            student.status === 'Aktif' ? '#0c5460' : '#856404'
                                    }}>
                                        {student.status}
                                    </span>
                                </div>
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        handleDelete(student.id);
                                    }}
                                    style={{
                                        padding: '10px 20px',
                                        background: '#dc3545',
                                        color: 'white',
                                        border: 'none',
                                        borderRadius: '8px',
                                        cursor: 'pointer',
                                        fontSize: '14px',
                                        fontWeight: 'bold',
                                        transition: 'background 0.2s'
                                    }}
                                    onMouseEnter={(e) => e.target.style.background = '#c82333'}
                                    onMouseLeave={(e) => e.target.style.background = '#dc3545'}
                                >
                                    🗑️ Delete
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default HomePage;