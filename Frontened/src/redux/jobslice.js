import { createSlice } from '@reduxjs/toolkit'





export const JobSlice = createSlice({
  name: 'job',
  initialState:{
    alljobs:"",
    getsinglejob:"",
    alladminjobs:"",
    filteradminjob:"",
    searchqueryjobs:"",
    casoualqueryjob:"",

  },
  reducers: {
    setalljobs:(state,action)=>{
state.alljobs=action.payload
    }
    ,
    setgetsinglejob:(state,action)=>{
      state.getsinglejob=action.payload
    },
    setalladminjobs:(state,action)=>{
      state.alladminjobs=action.payload
    },
    setfilteradminjob:(state,action)=>{
      state.filteradminjob=action.payload
    },
    setsearchqueryjobs:(state,action)=>{
      state.searchqueryjobs=action.payload
    },
    setcasoualqueryjob:(state,action)=>{
      state.casoualqueryjob=action.payload
    },

  },
})

// Action creators are generated for each case reducer function
export const { setalljobs,setgetsinglejob ,setalladminjobs,setfilteradminjob,setsearchqueryjobs,setcasoualqueryjob} =JobSlice.actions

export default JobSlice.reducer