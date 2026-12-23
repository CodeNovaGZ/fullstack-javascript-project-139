import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import request from './client.js'
import useAuthStore from '../store/authStore.js'

// Las keys identifican los datos en el caché de TanStack Query;
// los eventos del socket actualizarán estas mismas keys con setQueryData
export const queryKeys = {
  channels: ['channels'],
  messages: ['messages'],
}

export const useChannels = () => useQuery({
  queryKey: queryKeys.channels,
  queryFn: () => request('GET', '/channels'),
})

// El servidor devuelve los mensajes de todos los canales: se filtran en el cliente
export const useMessages = () => useQuery({
  queryKey: queryKeys.messages,
  queryFn: () => request('GET', '/messages'),
})

// Descarta la carga en curso (su respuesta puede ser antigua) y pide los datos de nuevo.
// Hace falta cancelar a mano: invalidateQueries no reinicia una carga inicial
export const refreshQuery = async (queryClient, queryKey) => {
  await queryClient.cancelQueries({ queryKey })
  await queryClient.invalidateQueries({ queryKey })
}

// Aplica al caché un cambio confirmado por el servidor. Si hay una carga en curso,
// su respuesta podría no incluirlo: se piden los datos de nuevo
const updateList = (queryClient, queryKey, update) => {
  if (queryClient.isFetching({ queryKey }) > 0) {
    refreshQuery(queryClient, queryKey)
    return
  }

  queryClient.setQueryData(queryKey, (items) => items && update(items))
}

// El autor recibe cada cambio dos veces (respuesta HTTP y socket): se compara el id
const appendUnique = (item) => (items) => (
  items.some(({ id }) => id === item.id) ? items : [...items, item]
)

export const addMessage = (queryClient, message) => {
  updateList(queryClient, queryKeys.messages, appendUnique(message))
}

export const addChannel = (queryClient, channel) => {
  updateList(queryClient, queryKeys.channels, appendUnique(channel))
}

export const renameChannel = (queryClient, { id, name }) => {
  updateList(queryClient, queryKeys.channels, (channels) => channels.map(
    (channel) => (channel.id === id ? { ...channel, name } : channel),
  ))
}

// El servidor borra también los mensajes del canal, sin avisar de cada uno
export const removeChannel = (queryClient, { id }) => {
  updateList(queryClient, queryKeys.channels, (channels) => channels.filter(
    (channel) => channel.id !== id,
  ))
  updateList(queryClient, queryKeys.messages, (messages) => messages.filter(
    ({ channelId }) => channelId !== id,
  ))
}

export const useSendMessage = () => {
  const queryClient = useQueryClient()
  const username = useAuthStore((state) => state.username)

  return useMutation({
    mutationFn: ({ body, channelId }) => request('POST', '/messages', { body, channelId, username }),
    // Sin conexión falla enseguida, en lugar de quedar en pausa.
    // No se reintenta solo: podría duplicar un mensaje que el servidor ya guardó
    networkMode: 'always',
    onSuccess: (message) => addMessage(queryClient, message),
  })
}

// Mutación que ignora un nuevo envío mientras haya otro en curso con la misma key
const useSingleMutation = (options) => {
  const queryClient = useQueryClient()
  const mutation = useMutation({ networkMode: 'always', ...options })

  // isPending llega con el siguiente render: un doble Enter rápido enviaría dos
  // peticiones, así que se consulta el caché de mutaciones, que es inmediato
  const mutate = (...args) => {
    if (queryClient.isMutating({ mutationKey: options.mutationKey }) === 0) {
      mutation.mutate(...args)
    }
  }

  return { ...mutation, mutate }
}

export const useSignUp = () => useSingleMutation({
  mutationKey: ['signup'],
  mutationFn: ({ username, password }) => request('POST', '/signup', { username, password }),
})

// Identifica las mutaciones de canales para saber si hay alguna en curso
export const channelMutationKey = ['channels']

const useChannelMutation = (mutationFn, updateCache) => {
  const queryClient = useQueryClient()

  return useSingleMutation({
    mutationKey: channelMutationKey,
    mutationFn,
    onSuccess: (channel) => updateCache(queryClient, channel),
  })
}

export const useAddChannel = () => useChannelMutation(
  ({ name }) => request('POST', '/channels', { name }),
  addChannel,
)

export const useRenameChannel = () => useChannelMutation(
  ({ id, name }) => request('PATCH', `/channels/${id}`, { name }),
  renameChannel,
)

export const useRemoveChannel = () => useChannelMutation(
  ({ id }) => request('DELETE', `/channels/${id}`),
  removeChannel,
)
