import { useEffect, useState } from 'react';
import { fetchResource } from '../api';

function Workouts() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    const loadWorkouts = async () => {
      try {
        const nextItems = await fetchResource('workouts');
        if (isMounted) {
          setItems(nextItems);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'Unable to load workouts.');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadWorkouts();

    return () => {
      isMounted = false;
    };
  }, []);

  if (loading) {
    return <div className="alert alert-light">Loading workouts…</div>;
  }

  if (error) {
    return <div className="alert alert-danger">{error}</div>;
  }

  return (
    <section>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <h2 className="h4 mb-1">Workouts</h2>
          <p className="text-muted mb-0">Suggested plans for every fitness level.</p>
        </div>
        <span className="badge bg-primary">{items.length} options</span>
      </div>

      <div className="row row-cols-1 g-3">
        {items.map((workout, index) => (
          <div className="col" key={workout.id || workout._id || `${workout.title}-${index}`}>
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-start gap-2">
                  <div>
                    <h3 className="h6 mb-1">{workout.title || 'Untitled workout'}</h3>
                    <p className="text-muted mb-0">{workout.category || 'General fitness'}</p>
                  </div>
                  <span className="badge bg-warning text-dark">{workout.difficulty || 'Beginner'}</span>
                </div>
                <p className="mt-3 mb-1">Duration: {workout.durationMinutes ?? 0} min</p>
                <p className="mb-1">Focus: {workout.focus || 'Balanced progress'}</p>
                <p className="mb-0">Equipment: {workout.equipment?.join(', ') || 'None'}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Workouts;
