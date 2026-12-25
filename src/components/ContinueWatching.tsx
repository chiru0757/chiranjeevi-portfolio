import { sectionMeta, type SectionId } from '../data/portfolio';
import { useWatchProgress } from '../hooks/sectionProgress';

export default function ContinueWatching({ order, onGo }: { order: SectionId[]; onGo: (id: string) => void }) {
  const progress = useWatchProgress();
  return (
    <nav aria-label="All sections">
      <p className="eyebrow">Continue exploring</p>
      {order.map((id) => (
        <button key={id} onClick={() => onGo(id)}>
          {sectionMeta[id].nav}
          <span className="progress">
            <i style={{ width: (progress[id] ?? 0) * 100 + '%' }} />
          </span>
        </button>
      ))}
    </nav>
  );
}
