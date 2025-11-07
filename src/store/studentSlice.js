import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    students: [],
    searchQuery: '',
    filterStatus: 'all' // all, lulus, tidak-lulus
};

const studentSlice = createSlice({
    name: 'students',
    initialState,
    reducers: {
        addStudent: (state, action) => {
            state.students.push({
                ...action.payload,
                id: Date.now().toString(),
                createdAt: new Date().toISOString()
            });
        },

        updateStudent: (state, action) => {
            const index = state.students.findIndex(s => s.id === action.payload.id);
            if (index !== -1) {
                state.students[index] = action.payload;
            }
        },

        deleteStudent: (state, action) => {
            state.students = state.students.filter(s => s.id !== action.payload);
        },

        setSearchQuery: (state, action) => {
            state.searchQuery = action.payload;
        },

        setFilterStatus: (state, action) => {
            state.filterStatus = action.payload;
        }
    }
});

export const {
    addStudent,
    updateStudent,
    deleteStudent,
    setSearchQuery,
    setFilterStatus
} = studentSlice.actions;

export default studentSlice.reducer;