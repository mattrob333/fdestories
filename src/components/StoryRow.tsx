import { Bookmark, CircleCheck } from 'lucide-react';
import type { ExplorerStory } from '../lib/filter';
import type { Mark } from '../lib/marks';
import { formatDate } from '../lib/text';
import TierBadge from './TierBadge';

export interface StoryRowProps {
  story: ExplorerStory;
  labels: Record<string, string>;
  marks?: Mark;                       // explorer only
  onToggle?: (id: string, key: 'saved' | 'studied') => void;
}

const MAX_SOFTWARE = 4;

/** One story as an index row. Static on hubs, interactive inside the explorer. */
export default function StoryRow({ story, labels, marks, onToggle }: StoryRowProps) {
  const date = story.date ? formatDate(story.date) : 'Undated';
  const industry = story.industries[0];
  const software = story.software.slice(0, MAX_SOFTWARE);
  const extra = story.software.length - software.length;
  return (
    <li className="row">
      <div className="row-main">
        <h3 className="row-title">
          <a href={`/stories/${story.id}`} data-row-link>{story.title}</a>
        </h3>
        <p className="row-summary">{story.summary}</p>
        <p className="row-meta">
          <span>{story.org}</span>
          <span className="only-narrow sep nums nowrap">{date}</span>
          <span className="only-narrow sep nowrap"><TierBadge tier={story.tier} /></span>
          {industry && <span className="sep">{labels[industry] ?? industry}</span>}
        </p>
        {software.length > 0 && (
          <ul className="row-tags tag-list" aria-label="Software">
            {software.map((slug) => (
              <li key={slug} className="tag">{labels[slug] ?? slug}</li>
            ))}
            {extra > 0 && <li className="tag">+{extra}</li>}
          </ul>
        )}
      </div>
      <div className="row-col muted nums">{date}</div>
      <div className="row-col"><TierBadge tier={story.tier} /></div>
      {onToggle && (
        <div className="row-marks">
          <button
            type="button"
            className="mark-btn is-saved"
            aria-pressed={!!marks?.saved}
            aria-label={`Save: ${story.title}`}
            title={marks?.saved ? 'Saved' : 'Save'}
            onClick={() => onToggle(story.id, 'saved')}
          >
            <Bookmark aria-hidden="true" fill={marks?.saved ? 'currentColor' : 'none'} />
          </button>
          <button
            type="button"
            className="mark-btn is-studied"
            aria-pressed={!!marks?.studied}
            aria-label={`Mark as studied: ${story.title}`}
            title={marks?.studied ? 'Studied' : 'Mark as studied'}
            onClick={() => onToggle(story.id, 'studied')}
          >
            <CircleCheck aria-hidden="true" />
          </button>
        </div>
      )}
    </li>
  );
}
