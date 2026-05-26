import { useState, useEffect } from "react"
import { Routes, Route } from "react-router-dom"

import Header from "./components/Header"
import Home from "./pages/Home"
import Wishlist from "./pages/Wishlist"

function App() {

    const [wishlist, setWishlist] = useState([])
    console.log(wishlist)

    const addToWishlist = (quote) => {

        const alreadyExists = wishlist.find(
            wish => wish.id === quote.id
        )

        if (alreadyExists) {
            alert('Wish already added!')

            return
        }

        setWishlist([...wishlist, quote])
    }

    useEffect(() => {

        const savedWishlist = JSON.parse(localStorage.getItem('wishlist'))

        if (savedWishlist) {
            setWishlist(savedWishlist)
        }
    }, [])

    useEffect(() => {
        localStorage.setItem(
            'wishlist',
            JSON.stringify(wishlist)
        )
    }, [wishlist])

    return (
        <div>

            <Header count={wishlist.length} />

            <Routes>
                <Route
                    path="/"
                    element={
                        <Home addToWishlist={addToWishlist} />
                    }
                />

                <Route
                    path="/wishlist"
                    element={
                        <Wishlist wishlist={wishlist} />
                    }
                />
            </Routes>

        </div>
    )

}

export default App