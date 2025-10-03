import UserCard from "./UserCard"
import { useState } from "react";
import SearchBar from "./SearchBar";
import { useContext } from "react";
import { UserContext } from "./UserContext";

const UserList = () => {
    const [search, setSearch] = useState('')
    const {users} = useContext(UserContext)

    if (users.length===0) return <p>No users available.</p>
    const searchedUser = users.filter(user =>
        user.name.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <>
            <div className="userList">
                <SearchBar search={search} setSearch={setSearch} />
                {searchedUser.map(user => (
                    <UserCard key={user.id} user={user} />
                ))}
            </div>
        </>
    )
}

export default UserList