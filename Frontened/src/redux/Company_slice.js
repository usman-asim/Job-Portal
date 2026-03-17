import { createSlice } from "@reduxjs/toolkit";
 export const comapny_slice=createSlice({
    name:'company',
    initialState:{
        singlecompany:[],
        allcompanies:[],
        filtercompany:[]
    },
    reducers:{
        setsinglecompany:(state,action)=>{
            state.singlecompany=action.payload
                }
    ,
    setallcompanies:(state,action)=>{
        state.allcompanies=action.payload
    },
    setfiltercompany:(state,action)=>{
        state.filtercompany=action.payload
    }
    }
 })
 export const {setsinglecompany,setallcompanies,setfiltercompany}=comapny_slice.actions
 export default comapny_slice.reducer      