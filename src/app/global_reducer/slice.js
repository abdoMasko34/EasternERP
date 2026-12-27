import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  editingId: null, // id of the row currently being edited (optional)
  isEditModalOpen: false,
  globalLoading: false, // for global spinners
  notification: null, // { type: 'error'|'success', message: '' }
  // optionally:
  // optimisticEdits: {} // { [id]: partialEditedObject }  // use only if necessary
  editingItem: {},
};

const globalSlice = createSlice({
  name: "global",
  initialState,
  reducers: {
    setEditingItem(state, action) {
      state.editingItem = action.payload; // id or null
      // state.isEditModalOpen = true;
    },
    getEditingItem: (state, action) => {
      state.editingItem = action.payload;
    },
    closeEditModal(state) {
      state.editingId = null;
      state.isEditModalOpen = false;
    },
    setGlobalLoading(state, action) {
      state.globalLoading = action.payload;
    },
    setNotification(state, action) {
      state.notification = action.payload;
    },
    clearNotification(state) {
      state.notification = null;
    },
    // only if you need optimistic in-progress edits globally:
    setOptimisticEdit(state, action) {
      const { id, data } = action.payload;
      state.optimisticEdits = state.optimisticEdits || {};
      state.optimisticEdits[id] = data;
    },
    clearOptimisticEdit(state, action) {
      const id = action.payload;
      if (state.optimisticEdits) delete state.optimisticEdits[id];
    },
  },
});

export const {
  // setEditingId,
  setEditingItem,
  closeEditModal,
  getEditingItem,
  setGlobalLoading,
  setNotification,
  clearNotification,
  setOptimisticEdit,
  clearOptimisticEdit,
} = globalSlice.actions;

export default globalSlice.reducer;
