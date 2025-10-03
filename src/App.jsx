import Home from '../pages/Home'
import { Routes, Route } from 'react-router-dom'
import UserDetails from '../pages/UserDetails'
import AddUserForm from '../components/AddUserForm'

function App() {
  return (
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/user/:id' element={<UserDetails />} />
      <Route path='/new-user' element={<AddUserForm />} />
    </Routes>
  )
}

export default App