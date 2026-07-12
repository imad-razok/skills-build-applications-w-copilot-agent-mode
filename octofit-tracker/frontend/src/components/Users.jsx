import { useEffect, useState } from 'react';
import { fetchResource } from '../api';

function Users() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    const loadUsers = async () => {
      try {
        const nextItems = await fetchResource('users');
        if (isMounted) {
          setItems(nextItems);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'Unable to load users.');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadUsers();

    return () => {
      isMounted = false;
    };
  }, []);

  if (loading) {
    return <div className="alert alert-light">Loading users…</div>;
  }

  if (error) {
    return <div className="alert alert-danger">{error}</div>;
  }

  return (
    <section>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <div>
          <h2 className="h4 mb-1">Users</h2>
          <p className="text-muted mb-0">Community members and fitness profiles.</p>
        </div>
        <span className="badge bg-primary">{items.length} users</span>
      </div>

      <div className="row row-cols-1 g-3">
        {items.map((user, index) => (
          <div className="col" key={user.id || user._id || `${user.email}-${index}`}>
            <div className="card shadow-sm border-0 h-100">
              <div className="card-body">
                <div className="d-flex justify-content-between align-items-start gap-2">
                  <div>
                    <h3 className="h6 mb-1">{user.name || 'Unnamed user'}</h3>
                    <p className="text-muted mb-0">{user.email || 'No email provided'}</p>
                  </div>
                  <span className="badge bg-success">{user.role || 'member'}</span>
                </div>
                <p className="mt-3 mb-1">Fitness level: {user.fitnessLevel || 'Not available'}</p>
                <p className="mb-0">Goals: {user.goals?.join(', ') || 'None listed'}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Users;
