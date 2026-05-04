
import { createSlice } from '@reduxjs/toolkit'

const userSlice = createSlice({
  name: 'user',
  initialState: {
    userdata: null,
  },
  reducers: {
    setuserData: (state, action) => {
      state.userdata = action.payload
    },
  },
})

export const { setuserData } = userSlice.actions
export default userSlice.reducer
