import useStore from '../store/useStore'

const movieData = {
  Action: [
    'Avengers Endgame',
    'The Dark Knight',
    'John Wick',
  ],
  Drama: [
    'The Shawshank Redemption',
    'Forrest Gump',
    'The Pursuit of Happyness',
  ],
  Romance: [
    'Titanic',
    'The Notebook',
    'La La Land',
  ],
  Thriller: [
    'Inception',
    'Se7en',
    'Shutter Island',
  ],
  Western: [
    'Django Unchained',
    'The Good, The Bad and The Ugly',
    'True Grit',
  ],
  Horror: [
    'The Conjuring',
    'Insidious',
    'The Nun',
  ],
}

const Movies = () => {
  const categories = useStore(state => state.categories)

  const recommendedMovies = categories.flatMap(
    category => movieData[category] || []
  )

  return (
    <div
      style={{
        minHeight: '100vh',
        padding: '30px',
        backgroundColor: '#f5f5f5',
        textAlign: 'center',
      }}
    >
      <h1>🎬 Recommended Movies</h1>

      {recommendedMovies.length === 0 ? (
        <p>No movies available</p>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '20px',
            marginTop: '30px',
          }}
        >
          {recommendedMovies.map((movie, index) => (
            <div
              key={index}
              style={{
                background: '#fff',
                padding: '20px',
                borderRadius: '10px',
                boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
              }}
            >
              <h3>{movie}</h3>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Movies