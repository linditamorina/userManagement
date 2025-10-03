import userImg from '../src/assets/img/userImg.png'
import { useParams, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import SearchBar from '../components/SearchBar'
import { UserContext } from '../components/UserContext'
import { useContext } from 'react'

export default function UserDetails() {
    const { id } = useParams()
    const [user, setUser] = useState(null)
    const navigate = useNavigate()
    const { deleteUser } = useContext(UserContext)

    useEffect(() => {
        fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
            .then((res) => res.json())
            .then((data) => setUser(data))
            .catch((err) => console.error("Error fetching user:", err))
    }, [id])

    async function handleDeleteItem(id) {
        try {
            // setUser(null)
            deleteUser(id)
            await fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
                method: 'DELETE',
            })
            navigate("/")
        } catch (err) {
            console.error("Error deleting user:", err)
        }
    }

    if (!user) return <p>User details loading...</p>

    return (
        <>
            <SearchBar />
            <div className="container-card container-user-details">
                <div className="content-card content-user-details">
                    <h2>Details for <i>{user.name}</i></h2>
                    <div key={user.id} className="card card-user-details">
                        <div className="card-user-img">
                            <img src={userImg} alt="profile" className="card-img" />
                        </div>
                        <div className="card-userDetails">
                            <p><strong>Email: </strong>{user.email}</p>
                            <p><strong>Company: </strong>{user.company.name}</p>
                            <p><strong>Address: </strong>{user.address.street}, {user.address.city}</p>
                            <p><strong>Phone: </strong>{user.phone}</p>
                            <p><strong>Website: </strong>{user.website}</p>
                            <button onClick={() => handleDeleteItem(user.id)}>Delete</button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}