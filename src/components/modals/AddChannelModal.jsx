import { useAddChannel } from '../../api/queries.js'
import useUiStore from '../../store/uiStore.js'
import ChannelNameForm from './ChannelNameForm.jsx'

const AddChannelModal = ({ onClose }) => {
  const { mutate, isPending, isError } = useAddChannel()
  const setCurrentChannel = useUiStore((state) => state.setCurrentChannel)

  // Solo el creador pasa al canal nuevo; los demás lo reciben por el socket
  const handleSubmit = (name) => mutate({ name }, {
    onSuccess: ({ id }) => {
      setCurrentChannel(id)
      onClose()
    },
  })

  return (
    <ChannelNameForm
      submitLabel="Añadir"
      isPending={isPending}
      isError={isError}
      onSubmit={handleSubmit}
      onCancel={onClose}
    />
  )
}

export default AddChannelModal
