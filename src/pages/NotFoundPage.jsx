import { Button, Container, Text, Title } from '@mantine/core'
import { Link } from 'react-router-dom'

const NotFoundPage = () => (
  <Container py="xl" ta="center">
    <Title order={1}>404</Title>
    <Text c="dimmed" my="md">Página no encontrada</Text>
    <Button component={Link} to="/">Ir a la página principal</Button>
  </Container>
)

export default NotFoundPage
