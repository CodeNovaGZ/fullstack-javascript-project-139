import { Alert, Button, Group, Text } from '@mantine/core'
import { useRemoveChannel } from '../../api/queries.js'

const RemoveChannelModal = ({ channel, onClose }) => {
  const { mutate, isPending, isError } = useRemoveChannel()

  const handleSubmit = (event) => {
    event.preventDefault()
    mutate({ id: channel.id }, { onSuccess: onClose })
  }

  return (
    <form onSubmit={handleSubmit}>
      <Text style={{ overflowWrap: 'anywhere' }}>
        {'¿Eliminar '}
        <b>{`# ${channel.name}`}</b>
        {' y todos sus mensajes? Esta acción no se puede deshacer.'}
      </Text>
      {isError && (
        <Alert color="red" variant="light" mt="md">
          No se pudo eliminar el canal. Revisa la conexión e inténtalo de nuevo
        </Alert>
      )}
      <Group justify="flex-end" mt="lg">
        <Button variant="default" disabled={isPending} onClick={onClose}>Cancelar</Button>
        <Button type="submit" color="red" loading={isPending} data-autofocus>Eliminar</Button>
      </Group>
    </form>
  )
}

export default RemoveChannelModal
