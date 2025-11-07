import React, { useState, useEffect } from 'react';

function StudentForm({ onSubmit, initialData = null }) {
    const [formData, setFormData] = useState({
        nama: '',
        nim: '',
        jurusan: '',
        angkatan: '',
        nilaiMatematika: '',
        nilaiFisika: '',
        nilaiKimia: '',
        nilaiPemrograman: ''
    });

    useEffect(() => {
        if (initialData) {
            setFormData(initialData);
        }
    }, [initialData]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const calculateStatus = (data) => {
        const nilai = [
            parseFloat(data.nilaiMatematika) || 0,
            parseFloat(data.nilaiFisika) || 0,
            parseFloat(data.nilaiKimia) || 0,
            parseFloat(data.nilaiPemrograman) || 0
        ];

        const rataRata = nilai.reduce((a, b) => a + b, 0) / nilai.length;
        return rataRata >= 70 ? 'Lulus' : 'Tidak Lulus';
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const studentData = {
            ...formData,
            rataRata: (
                (parseFloat(formData.nilaiMatematika) || 0) +
                (parseFloat(formData.nilaiFisika) || 0) +
                (parseFloat(formData.nilaiKimia) || 0) +
                (parseFloat(formData.nilaiPemrograman) || 0)
            ) / 4,
            status: calculateStatus(formData)
        };

        onSubmit(studentData);
    };

    return (
        <form onSubmit={handleSubmit} className="student-form">
            <div className="form-grid">
                <div className="form-group">
                    <label>Nama Lengkap *</label>
                    <input
                        type="text"
                        name="nama"
                        value={formData.nama}
                        onChange={handleChange}
                        required
                        placeholder="Masukkan nama lengkap"
                    />
                </div>

                <div className="form-group">
                    <label>NIM *</label>
                    <input
                        type="text"
                        name="nim"
                        value={formData.nim}
                        onChange={handleChange}
                        required
                        placeholder="Contoh: 123456789"
                    />
                </div>

                <div className="form-group">
                    <label>Jurusan *</label>
                    <input
                        type="text"
                        name="jurusan"
                        value={formData.jurusan}
                        onChange={handleChange}
                        required
                        placeholder="Contoh: Teknik Informatika"
                    />
                </div>

                <div className="form-group">
                    <label>Angkatan *</label>
                    <input
                        type="text"
                        name="angkatan"
                        value={formData.angkatan}
                        onChange={handleChange}
                        required
                        placeholder="Contoh: 2021"
                    />
                </div>

                <div className="form-group">
                    <label>Nilai Matematika *</label>
                    <input
                        type="number"
                        name="nilaiMatematika"
                        value={formData.nilaiMatematika}
                        onChange={handleChange}
                        required
                        min="0"
                        max="100"
                        step="0.01"
                        placeholder="0-100"
                    />
                </div>

                <div className="form-group">
                    <label>Nilai Fisika *</label>
                    <input
                        type="number"
                        name="nilaiFisika"
                        value={formData.nilaiFisika}
                        onChange={handleChange}
                        required
                        min="0"
                        max="100"
                        step="0.01"
                        placeholder="0-100"
                    />
                </div>

                <div className="form-group">
                    <label>Nilai Kimia *</label>
                    <input
                        type="number"
                        name="nilaiKimia"
                        value={formData.nilaiKimia}
                        onChange={handleChange}
                        required
                        min="0"
                        max="100"
                        step="0.01"
                        placeholder="0-100"
                    />
                </div>

                <div className="form-group">
                    <label>Nilai Pemrograman *</label>
                    <input
                        type="number"
                        name="nilaiPemrograman"
                        value={formData.nilaiPemrograman}
                        onChange={handleChange}
                        required
                        min="0"
                        max="100"
                        step="0.01"
                        placeholder="0-100"
                    />
                </div>
            </div>

            <button type="submit" className="btn btn-primary">
                {initialData ? 'Update Data' : 'Tambah Mahasiswa'}
            </button>
        </form>
    );
}

export default StudentForm;