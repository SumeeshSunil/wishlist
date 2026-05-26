function Wishlist({ wishlist }) {

    return (

        <div className="container">

            <h2>My Wishlist</h2>

            {
                wishlist.length === 0
                 ? (
                    <p>No Wishlist items found!</p>
                 )
                 : (
                    <div className="quotes-grid">

                        {
                            wishlist.map((wish) => (
                                <div className="card"
                                key={wish.id}>

                                    <p className="quote-text">
                                        "{wish.quote}"
                                    </p>

                                    <h4 className="author">
                                        - {wish.author}
                                    </h4>
                                </div>
                            ))
                        }

                    </div>
                 )
            }

        </div>
    )
}

export default Wishlist