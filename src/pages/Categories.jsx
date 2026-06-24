import {useState} from 'react'
import {useNavigate} from 'react-router-dom'
import useStore from '../store/useStore'

const categoriesList = [
  'Action',
  'Drama',
  'Romance',
  'Thriller',
  'Western',
  'Horror',
  'Fantasy',
  'Music',
]

const Categories = () => {
  const navigate = useNavigate()

  const [selected, setSelected] = useState([])

  const setCategories = useStore(state => state.setCategories)

  const toggleCategory = category => {
    if (selected.includes(category)) {
      setSelected(selected.filter(each => each !== category))
    } else {
      setSelected([...selected, category])
    }
  }

  const onClickContinue = () => {
    setCategories(selected)
    navigate('/Dashboard')
  }

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
      }}
    >
      <h1>Select Categories</h1>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 150px)',
          gap: '20px',
          marginTop: '20px',
        }}
      >
        {categoriesList.map(category => (
          <button
            key={category}
            type="button"
            onClick={() => toggleCategory(category)}
            style={{
              padding: '10px',
              backgroundColor: selected.includes(category)
                ? 'lightgreen'
                : 'white',
            }}
          >
            {category}
          </button>
        ))}
      </div>

      <p>Selected: {selected.length}</p>

      <button
        type="button"
        onClick={onClickContinue}
        disabled={selected.length < 3}
        style={{
          marginTop: '30px',
          padding: '10px 20px',
          cursor: 'pointer',
        }}
      >
        Continue
      </button>
    </div>
  )
}

export default Categories