import { useEffect, useState } from 'react'
import QuoteCard from '../components/QuoteCard'

function Home({ addToWishlist }) {

    const [quotes, setQuotes] = useState([])

    useEffect(() => {

        fetch('https://dummyjson.com/quotes')
            .then(res => res.json())
            .then(data => {

                console.log(data)

                setQuotes(data.quotes)
            })

    }, [])

    return (
        <div className="container">

            <h2>All Quotes</h2>
            <div className="quotes-grid">

                {
                    quotes.map((quote) => (
                        <QuoteCard
                            key={quote.id}
                            quote={quote} 
                            addToWishlist={addToWishlist}
                            />
                    ))

                }
            </div>

        </div>
    )

}

export default Home