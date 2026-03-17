import { createSlice } from "@reduxjs/toolkit";

export const authslice = createSlice({
    name: "auth",
    initialState: {
        loading: false,
        user:null,
        allappliedjob:[]

    },
    reducers: { // Corrected from 'reducer' to 'reducers'
        setloading: (state, action) => {
            state.loading = action.payload;
        },
        
        setuser:(state, action)=>{
            state.user = action.payload;
        },
        setallappliedjob:(state, action)=>{
            state.allappliedjob = action.payload;
        },

    }
});

export const { setloading, setuser,setallappliedjob} = authslice.actions;
export default authslice.reducer;