import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type ActiveSection = 'home' | 'cart' | 'product';

interface RouterState {
  activeSection: ActiveSection;
}

const initialState: RouterState = {
  activeSection: 'home',
};

const routerSlice = createSlice({
  name: 'router',
  initialState,
  reducers: {
    setActiveSection(state, action: PayloadAction<ActiveSection>) {
      state.activeSection = action.payload;
    },
  },
});

export const { setActiveSection } = routerSlice.actions;
export default routerSlice.reducer;
