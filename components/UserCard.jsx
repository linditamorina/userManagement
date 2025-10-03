import userImg from '../src/assets/img/userImg.png'
import { Link } from 'react-router-dom'

export default function UserCard({ user }) {
    if(!user) return null
    return (
        <>
            <div className="container-card container">
                <div className="content-card card">
                    <img src={userImg} alt="profile" className="card-img" />
                    <p className="name">{user.name}</p>
                    <p className="email"><strong>Email: </strong>{user.email}</p>
                    <p className="company"><strong>Company: </strong>{user.company?.name}</p>
                    <Link to={`/user/${user.id}`}>
                        <button className='button-details'>More details</button>
                    </Link>
                </div>

            </div>
        
        </>
    )
}
