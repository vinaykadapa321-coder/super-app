import {useState} from 'react'
import { useNavigate } from 'react-router-dom'
import useStore  from '../store/useStore'

const Register = () => {
    const navigate = useNavigate()

    const setUser = useStore(state => state.setUser)
  const [formData, setFormData] = useState({
    name: '',
    username: '',
    email: '',
    mobile: '',
  })

  const [errors, setErrors] = useState({})

  const validateForm = () => {
    const newErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
    }

    if (!formData.username.trim()) {
      newErrors.username = 'Username is required'
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(formData.email)) {
      newErrors.email = 'Enter valid email'
    }

    const mobilePattern = /^\d{10}$/

    if (!mobilePattern.test(formData.mobile)) {
      newErrors.mobile = 'Enter 10 digit mobile number'
    }

    setErrors(newErrors)

    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = e => {
    e.preventDefault()

    if (validateForm()) {
        setUser(formData)
      alert('Registration Successful')
      navigate("/Categories")
    }
  }

  const handleChange = e => {
    const {name, value} = e.target
    setFormData({
      ...formData,
      [name]: value,
    })
  }

  return (
    <div
    style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
    }}
    >

      <form onSubmit={handleSubmit}>
        <h1>Register</h1>
        <div>
          <label htmlFor='name'>Name</label>
          <br />
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />
          {errors.name && <p>{errors.name}</p>}
        </div>

        <br />

        <div>
          <label htmlFor='username'>Username</label>
          <br />
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
          />
          {errors.username && <p>{errors.username}</p>}
        </div>

        <br />

        <div>
          <label htmlFor='email'>Email</label>
          <br />
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
          {errors.email && <p>{errors.email}</p>}
        </div>

        <br />

        <div>
          <label htmlFor='mobile'>Mobile Number</label>
          <br />
          <input
            type="text"
            name="mobile"
            value={formData.mobile}
            onChange={handleChange}
          />
          {errors.mobile && <p>{errors.mobile}</p>}
        </div>

        <br />

        <button type="submit">Register</button>
      </form>
    </div>
  )
}

export default Register