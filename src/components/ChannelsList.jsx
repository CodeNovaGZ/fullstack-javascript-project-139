import { useEffect, useRef } from 'react'
import {
  ActionIcon, Group, Menu, NavLink, ScrollArea, Title,
} from '@mantine/core'
import { useChannels } from '../api/queries.js'
import useCurrentChannel from '../hooks/useCurrentChannel.js'
import useUiStore from '../store/uiStore.js'

const ChannelMenu = ({ id, name }) => {
  const openModal = useUiStore((state) => state.openModal)

  return (
    // returnFocus={false}: el foco lo toma la ventana modal
    <Menu position="bottom-end" returnFocus={false}>
      <Menu.Target>
        <ActionIcon variant="subtle" color="gray" aria-label={`Gestionar canal ${name}`}>
          ⋮
        </ActionIcon>
      </Menu.Target>
      <Menu.Dropdown>
        <Menu.Item onClick={() => openModal('renaming', id)}>Renombrar</Menu.Item>
        <Menu.Item color="red" onClick={() => openModal('removing', id)}>Eliminar</Menu.Item>
      </Menu.Dropdown>
    </Menu>
  )
}

const ChannelsList = () => {
  const { data: channels = [] } = useChannels()
  const currentChannelId = useCurrentChannel()?.id
  const setCurrentChannel = useUiStore((state) => state.setCurrentChannel)
  const openModal = useUiStore((state) => state.openModal)
  const activeRef = useRef(null)

  // Un canal recién creado aparece al final: puede quedar fuera de la vista
  useEffect(() => {
    activeRef.current?.scrollIntoView({ block: 'nearest' })
  }, [currentChannelId])

  return (
    <>
      <Group justify="space-between" wrap="nowrap" mb="sm">
        <Title order={4}>Canales</Title>
        <ActionIcon variant="light" aria-label="Añadir canal" onClick={() => openModal('adding')}>
          +
        </ActionIcon>
      </Group>
      <ScrollArea flex={1} mih={0} scrollbars="y">
        {channels.map(({ id, name, removable }) => (
          <Group key={id} gap={4} wrap="nowrap" ref={id === currentChannelId ? activeRef : null}>
            <NavLink
              component="button"
              flex={1}
              miw={0}
              noWrap
              label={`# ${name}`}
              title={name}
              active={id === currentChannelId}
              onClick={() => setCurrentChannel(id)}
            />
            {removable && <ChannelMenu id={id} name={name} />}
          </Group>
        ))}
      </ScrollArea>
    </>
  )
}

export default ChannelsList
