import { Link } from "react-router-dom"

function Header({ count }) {

    return (

        <header className="header">

            <h1>Quotes App</h1>

            <Link
                to="/wishlist"
                className="wishlist-link"
            >
                Wishlist({count})
            </Link>

        </header>
    )
}

export default Header