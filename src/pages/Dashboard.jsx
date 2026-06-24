import useStore from '../store/useStore'
import NotesWidget from '../components/NotesWidget'
import TimerWidget from '../components/TimerWidget'
import WeatherWidget from '../components/WeatherWidget'
import NewsWidget from '../components/NewsWidget'

const Dashboard = () => {
  const user = useStore(state => state.user)
  const categories = useStore(state => state.categories)

  return (
    <div style={{ textAlign: 'center' }}>
      <h1>Dashboard Page</h1>

      <h2>User Information</h2>
      <p>Name: {user?.name}</p>
      <p>Username: {user?.username}</p>
      <p>Email: {user?.email}</p>
      <p>Mobile: {user?.mobile}</p>

      <h2>Selected Categories</h2>
      {categories?.map(category => (
        <p key={category}>{category}</p>
      ))}

      <div className="dashboard-container">
  <div className="widget">
    <NotesWidget />
  </div>

  <div className="widget">
    <TimerWidget />
  </div>

  <div className="widget">
    <WeatherWidget />
  </div>

  <div className="widget">
    <NewsWidget />
  </div>
</div>
    </div>
  )
}

export default Dashboard