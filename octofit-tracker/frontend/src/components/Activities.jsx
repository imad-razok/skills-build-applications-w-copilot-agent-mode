import { useEffect, useState } from 'react';
import { fetchResource } from '../api';

function Activities() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    const loadActivities = async () => {
      try {
        const nextItems = await fetchResource('activities');
        if (isMounted) {
          setItems(nextItems);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'Unable to load activities.');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadActivities();

    return () => {
      isMounted = false;
    };
  }, []);

  if (loading) {
    return <div className="alert alert-light">Loading activities…</div>;
  }

  if (error) {
    return <div className="alert alert-danger">{error}</div>;
  }

  return (
    <section>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <h2 className="h4 mb-1">Activities</h2>
          <p className="text-muted mb-0">Recent movement logged by members.</p>
        </div>
        <span className="badge bg-primary">{items.length} records</span>
      </div>

      <div className="row row-cols-1 g-3">
        {items.map((activity, index) => (
          <div className="col" key={activity.id || activity._id || `${activity.type}-${index}`}>
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-start gap-3">
                  <div>
                    <h3 className="h6 mb-1">{activity.userName || 'Unknown user'}</h3>
                    <p className="text-muted mb-0">{activity.type || 'Activity'}</p>
                  </div>
                  <span className="badge bg-secondary">{activity.durationMinutes ?? 0} min</span>
                </div>
                <p className="mt-3 mb-1">Distance: {activity.distanceKm ?? 0} km</p>
                <p className="mb-1">Calories: {activity.calories ?? 0}</p>
                <p className="text-muted mb-0">
                  {activity.date ? new Date(activity.date).toLocaleDateString() : 'Date unavailable'}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Activities;
