import EpisodeForm from '@/components/admin/EpisodeForm';
export default function EditEpisodePage({ params }: { params: { id: string } }) {
  return <EpisodeForm episodeId={params.id} />;
}
