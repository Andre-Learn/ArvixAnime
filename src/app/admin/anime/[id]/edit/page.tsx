import AnimeForm from '@/components/admin/AnimeForm';
export default function EditAnimePage({ params }: { params: { id: string } }) {
  return <AnimeForm animeId={params.id} />;
}
