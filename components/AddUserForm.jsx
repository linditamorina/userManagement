import { useContext, useState } from "react";
import SearchBar from "./SearchBar";
import { useNavigate } from "react-router-dom";
import { UserContext } from "./UserContext";


export default function AddUserForm() {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [address, setAddress] = useState('')
    const [phone, setPhone] = useState('')
    const [website, setWebsite] = useState('')
    const navigate = useNavigate();
    const {addUser} = useContext(UserContext)

    const handleSubmit = (e) => {
        e.preventDefault();
        if (name.length === 0 || email.length === 0) {
            alert('Name and email are required.')
            return
        }

        const newUser = {
            name,
            email,
            address,
            phone,
            website,
        }
        console.log("ADDING: ", newUser)
        addUser(newUser)
        navigate('/')
        setName('')
        setEmail('')
        setAddress('')
        setPhone('')
        setWebsite('')
    }

    return (
        <>
            <SearchBar />
            <form onSubmit={handleSubmit} className="container-card addUserForm">
                <h3>Add New User</h3>
                <input
                    type="text"
                    placeholder="Enter name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <input
                    type="email"
                    placeholder="Enter email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
                <input
                    type="text"
                    placeholder="Enter address"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                />
                <input
                    type="tel"
                    placeholder="Enter phone"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                />
                <input
                    type="text"
                    placeholder="Enter website"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                />
                <button type="submit" onChange={(e) => setWebsite(e.target.value)} >Add User</button>
            </form>
        </>
    )
}