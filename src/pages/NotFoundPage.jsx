import { Button, Container, Text, Title } from '@mantine/core'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

const NotFoundPage = () => {
  const { t } = useTranslation()

  return (
    <Container py="xl" ta="center">
      <Title order={1}>{t('notFound.title')}</Title>
      <Text c="dimmed" my="md">{t('notFound.message')}</Text>
      <Button component={Link} to="/">{t('notFound.homeLink')}</Button>
    </Container>
  )
}

export default NotFoundPage
