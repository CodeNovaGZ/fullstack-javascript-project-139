import { useRenameChannel } from '../../api/queries.js'
import ChannelNameForm from './ChannelNameForm.jsx'

const RenameChannelModal = ({ channel, onClose }) => {
  const { mutate, isPending, isError } = useRenameChannel()

  const handleSubmit = (name) => {
    if (name === channel.name) {
      onClose()
      return
    }
    mutate({ id: channel.id, name }, { onSuccess: onClose })
  }

  return (
    <ChannelNameForm
      channel={channel}
      submitLabel="Renombrar"
      isPending={isPending}
      isError={isError}
      onSubmit={handleSubmit}
      onCancel={onClose}
    />
  )
}

export default RenameChannelModal
