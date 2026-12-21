import { create } from 'zustand'

// Estado de la interfaz (no se persiste): canal actual y ventana modal abierta.
// Los datos del servidor (canales, mensajes) viven en el caché de TanStack Query.
const useUiStore = create((set) => ({
  currentChannelId: null,
  setCurrentChannel: (id) => set({ currentChannelId: id }),

  // type: 'adding' | 'renaming' | 'removing' | null
  modal: { type: null, channelId: null },
  openModal: (type, channelId = null) => set({ modal: { type, channelId } }),
  closeModal: () => set({ modal: { type: null, channelId: null } }),
}))

export default useUiStore
