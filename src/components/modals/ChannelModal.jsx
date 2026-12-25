import { useEffect } from 'react'
import { Modal } from '@mantine/core'
import { useIsMutating } from '@tanstack/react-query'
import { useTranslation } from 'react-i18next'
import { channelMutationKey, useChannels } from '../../api/queries.js'
import useUiStore from '../../store/uiStore.js'
import AddChannelModal from './AddChannelModal.jsx'
import RemoveChannelModal from './RemoveChannelModal.jsx'
import RenameChannelModal from './RenameChannelModal.jsx'

const modals = {
  adding: { titleKey: 'modals.adding.title', Content: AddChannelModal },
  renaming: { titleKey: 'modals.renaming.title', Content: RenameChannelModal },
  removing: { titleKey: 'modals.removing.title', Content: RemoveChannelModal },
}

const ChannelModal = () => {
  const { t } = useTranslation()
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

  const { titleKey, Content } = modals[type] ?? {}
  const isOpen = Boolean(Content) && !isChannelMissing

  return (
    <Modal
      opened={isOpen}
      onClose={closeModal}
      title={titleKey && t(titleKey)}
      centered
      // El foco al cerrar lo gestiona MessageForm
      returnFocus={false}
      transitionProps={{ duration: 0 }}
      closeOnEscape={!isPending}
      closeOnClickOutside={!isPending}
      closeButtonProps={{ disabled: isPending, 'aria-label': t('modals.close') }}
    >
      {isOpen && <Content channel={channel} onClose={closeModal} />}
    </Modal>
  )
}

export default ChannelModal
