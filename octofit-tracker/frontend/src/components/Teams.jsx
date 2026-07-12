import { useEffect, useState } from 'react';
import { fetchResource } from '../api';

function Teams() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    const loadTeams = async () => {
      try {
        const nextItems = await fetchResource('teams');
        if (isMounted) {
          setItems(nextItems);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'Unable to load teams.');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadTeams();

    return () => {
      isMounted = false;
    };
  }, []);

  if (loading) {
    return <div className="alert alert-light">Loading teams…</div>;
  }

  if (error) {
    return <div className="alert alert-danger">{error}</div>;
  }

  return (
    <section>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <h2 className="h4 mb-1">Teams</h2>
          <p className="text-muted mb-0">Collaborative groups and shared goals.</p>
        </div>
        <span className="badge bg-primary">{items.length} teams</span>
      </div>

      <div className="row row-cols-1 g-3">
        {items.map((team, index) => (
          <div className="col" key={team.id || team._id || `${team.name}-${index}`}>
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-start gap-2">
                  <div>
                    <h3 className="h6 mb-1">{team.name || 'Unnamed team'}</h3>
                    <p className="text-muted mb-0">{team.focus || 'Shared goals'}</p>
                  </div>
                  <span className="badge bg-info text-dark">{team.members?.length || 0} members</span>
                </div>
                <p className="mt-3 mb-1">{team.description || 'No description yet.'}</p>
                <p className="mb-0">Goal: {team.goal || 'Keep moving together.'}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Teams;
