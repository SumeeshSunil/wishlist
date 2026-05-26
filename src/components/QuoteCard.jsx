function QuoteCard({ quote, addToWishlist }) {

  return (

    <div className="card">

      <p className="quote-text">
        "{quote.quote}"
      </p>

      <h4 className="author">
        - {quote.author}
      </h4>

      <button onClick={() => addToWishlist(quote)}>
        Add To Wishlist
      </button>

    </div>

  )

}

export default QuoteCard