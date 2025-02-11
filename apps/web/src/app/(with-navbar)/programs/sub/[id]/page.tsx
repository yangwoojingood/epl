import { SubClassLists } from '@/components/ui/classes/SubClassList'

interface Props {
  params: Promise<{ id: string }>
}

export default async function Page({ params }: Props) {
  const { id } = await params

  return <SubClassLists id={id} />
}
