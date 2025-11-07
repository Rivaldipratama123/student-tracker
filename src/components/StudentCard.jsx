import React from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { deleteStudent } from '../store/studentSlice';

function StudentCard({ student }) {
    const dispatch = useDispatch();

    const handleDelete = () => {
        if (window.confirm(`Yakin ingin menghapus data ${student.nama}?`)) {
            dispatch(deleteStudent(student.id));
        }
    };

    return (
        <div className="student-card">
            <div className="card-header">
                <h3>{student.nama}</h3>
                <span className={`status-badge ${student.status === 'Lulus' ? 'lulus' : 'tidak-lulus'}`}>
                    {student.status}
                </span>
            </div>

            <div className="card-body">
                <p><strong>NIM:</strong> {student.nim}</p>
                <p><strong>Jurusan:</strong> {student.jurusan}</p>
                <p><strong>Angkatan:</strong> {student.angkatan}</p>
                <p><strong>Rata-rata:</strong> {student.rataRata.toFixed(2)}</p>

                <div className="nilai-grid">
                    <div className="nilai-item">
                        <span>Matematika</span>
                        <strong>{student.nilaiMatematika}</strong>
                    </div>
                    <div className="nilai-item">
                        <span>Fisika</span>
                        <strong>{student.nilaiFisika}</strong>
                    </div>
                    <div className="nilai-item">
                        <span>Kimia</span>
                        <strong>{student.nilaiKimia}</strong>
                    </div>
                    <div className="nilai-item">
                        <span>Pemrograman</span>
                        <strong>{student.nilaiPemrograman}</strong>
                    </div>
                </div>
            </div>

            <div className="card-actions">
                <Link to={`/student/${student.id}`} className="btn btn-primary">
                    Detail
                </Link>
                <button onClick={handleDelete} className="btn btn-danger">
                    Hapus
                </button>
            </div>
        </div>
    );
}

export default StudentCard;