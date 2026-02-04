import { createSlice } from '@reduxjs/toolkit'
import type { RootState } from '../../../app/store';
import type { IUser } from '../model/user';

type UserState = IUser;

const initialState: UserState = {
  id: null,
  name: 'default name',
  nickname: 'default nickname'
}

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    
  },
})

// export const { increment, decrement, incrementByAmount } = userSlice.actions

export const selectUserNickname = (state: RootState) => state.user.nickname

export default userSlice.reducer