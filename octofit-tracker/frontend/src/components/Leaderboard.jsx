import { useEffect, useState } from 'react';
import { fetchResource } from '../api';

function Leaderboard() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    const loadLeaderboard = async () => {
      try {
        const nextItems = await fetchResource('leaderboard');
        if (isMounted) {
          setItems(nextItems);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'Unable to load leaderboard.');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadLeaderboard();

    return () => {
      isMounted = false;
    };
  }, []);

  if (loading) {
    return <div className="alert alert-light">Loading leaderboard…</div>;
  }

  if (error) {
    return <div className="alert alert-danger">{error}</div>;
  }

  return (
    <section>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <h2 className="h4 mb-1">Leaderboard</h2>
          <p className="text-muted mb-0">Top performers and streaks.</p>
        </div>
        <span className="badge bg-primary">{items.length} ranked members</span>
      </div>

      <div className="list-group">
        {items.map((entry, index) => (
          <div className="list-group-item d-flex justify-content-between align-items-start" key={entry.id || entry._id || `${entry.name}-${index}`}>
            <div>
              <div className="fw-semibold">#{index + 1} {entry.name || 'Anonymous'}</div>
              <div className="text-muted">{entry.highlight || 'Ready for the next challenge'}</div>
            </div>
            <div className="text-end">
              <div className="fw-semibold">{entry.score ?? 0} pts</div>
              <div className="text-muted">{entry.streak ?? 0} day streak</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Leaderboard;
