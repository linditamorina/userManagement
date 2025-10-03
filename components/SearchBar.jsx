import { Link } from "react-router-dom"
import logo from '../src/assets/img/logoo.png'

export default function SearchBar({search, setSearch}) {
   
    return (
        <>
            <div className="container-card container-header">
                <div className="content-header">
                    <div className="content-header-logo">
                        <Link to='/'><img src={logo} alt="" className="logo" /></Link>
                    </div>
                    <div className="search-form">
                        <Link to='/'><h4>Home</h4></Link>
                        <Link to='/new-user'>Add new user</Link>
                        <form className="searchBox" onSubmit={(e) => e.preventDefault()}>
                            <input
                                type="text"
                                placeholder="Search for users"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                            <button type="submit">Submit</button>
                        </form>
                    </div>
                </div>
            </div>
        </>
    )
}