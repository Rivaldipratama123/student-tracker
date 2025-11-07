import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setSearchQuery, setFilterStatus } from '../store/studentSlice';
import StudentCard from './StudentCard';

function StudentList() {
    const dispatch = useDispatch();
    const { students, searchQuery, filterStatus } = useSelector(state => state.students);

    const filteredStudents = students.filter(student => {
        const matchesSearch = student.nama.toLowerCase().includes(searchQuery.toLowerCase()) ||
            student.nim.includes(searchQuery);

        const matchesFilter = filterStatus === 'all' ||
            student.status.toLowerCase() === filterStatus;

        return matchesSearch && matchesFilter;
    });

    return (
        <div className="student-list">
            <div className="filters">
                <input
                    type="text"
                    placeholder="Cari berdasarkan nama atau NIM..."
                    value={searchQuery}
                    onChange={(e) => dispatch(setSearchQuery(e.target.value))}
                    className="search-input"
                />

                <select
                    value={filterStatus}
                    onChange={(e) => dispatch(setFilterStatus(e.target.value))}
                    className="filter-select"
                >
                    <option value="all">Semua Status</option>
                    <option value="lulus">Lulus</option>
                    <option value="tidak lulus">Tidak Lulus</option>
                </select>
            </div>

            <div className="stats">
                <p>Total Mahasiswa: <strong>{filteredStudents.length}</strong></p>
            </div>

            {filteredStudents.length === 0 ? (
                <div className="empty-state">
                    <p>Tidak ada data mahasiswa yang ditemukan.</p>
                </div>
            ) : (
                <div className="cards-grid">
                    {filteredStudents.map(student => (
                        <StudentCard key={student.id} student={student} />
                    ))}
                </div>
            )}
        </div>
    );
}

export default StudentList;