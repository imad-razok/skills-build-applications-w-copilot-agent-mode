import './App.css'

function App() {
  return (
    <main className="container py-5">
      <section className="row align-items-center g-5">
        <div className="col-lg-7">
          <p className="text-primary fw-semibold text-uppercase">OctoFit Tracker</p>
          <h1 className="display-4 fw-bold mb-3">Build stronger habits with a modern fitness hub.</h1>
          <p className="lead text-muted mb-4">
            Track workouts, grow your team, and stay motivated with personalized challenges and leaderboards.
          </p>
          <div className="d-flex gap-3">
            <a className="btn btn-primary btn-lg" href="#">Get started</a>
            <a className="btn btn-outline-secondary btn-lg" href="#">Explore features</a>
          </div>
        </div>
        <div className="col-lg-5">
          <div className="card shadow-sm border-0">
            <div className="card-body p-4">
              <h2 className="h4 fw-semibold mb-3">What’s included</h2>
              <ul className="list-group list-group-flush">
                <li className="list-group-item px-0">Activity logging and progress insights</li>
                <li className="list-group-item px-0">Team creation and shared goals</li>
                <li className="list-group-item px-0">Competitive leaderboard tracking</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default App
