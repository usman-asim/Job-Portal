import { createSlice } from "@reduxjs/toolkit";

export const application_slice=createSlice({
    name:"application",
    initialState:{
    allapplicants:""
    },reducers:{
        setallapplicants:(state,action)=>{
            state.allapplicants=action.payload
        }
    }
})
export  const {setallapplicants}=application_slice.actions
export default application_slice.reducer;