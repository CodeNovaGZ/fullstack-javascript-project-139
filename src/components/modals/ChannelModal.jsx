import { useEffect } from 'react'
import { Modal } from '@mantine/core'
import { useIsMutating } from '@tanstack/react-query'
import { channelMutationKey, useChannels } from '../../api/queries.js'
import useUiStore from '../../store/uiStore.js'
import AddChannelModal from './AddChannelModal.jsx'
import RemoveChannelModal from './RemoveChannelModal.jsx'
import RenameChannelModal from './RenameChannelModal.jsx'

const modals = {
  adding: { title: 'Añadir canal', Content: AddChannelModal },
  renaming: { title: 'Renombrar canal', Content: RenameChannelModal },
  removing: { title: 'Eliminar canal', Content: RemoveChannelModal },
}

const ChannelModal = () => {
  const { type, channelId } = useUiStore((state) => state.modal)
  const closeModal = useUiStore((state) => state.closeModal)
  const { data: channels = [] } = useChannels()
  const isPending = useIsMutating({ mutationKey: channelMutationKey }) > 0

  const channel = channels.find(({ id }) => id === channelId)
  // Otro usuario puede eliminar el canal con la ventana abierta
  const isChannelMissing = channelId !== null && !channel

  useEffect(() => {
    if (isChannelMissing) {
      closeModal()
    }
  }, [isChannelMissing, closeModal])

  // Al salir de la página (por ejemplo, si caduca la sesión) no debe quedar abierta
  useEffect(() => closeModal, [closeModal])

  const { title, Content } = modals[type] ?? {}
  const isOpen = Boolean(Content) && !isChannelMissing

  return (
    <Modal
      opened={isOpen}
      onClose={closeModal}
      title={title}
      centered
      // El foco al cerrar lo gestiona MessageForm
      returnFocus={false}
      transitionProps={{ duration: 0 }}
      closeOnEscape={!isPending}
      closeOnClickOutside={!isPending}
      closeButtonProps={{ disabled: isPending, 'aria-label': 'Cerrar' }}
    >
      {isOpen && <Content channel={channel} onClose={closeModal} />}
    </Modal>
  )
}

export default ChannelModal
