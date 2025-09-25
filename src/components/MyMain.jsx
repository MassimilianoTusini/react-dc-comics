import NavbarMain from "./NavbarMain";
import comics from "./comics";
const MyMain = () => {
    return (
        <main>
            <div className="jumbotron"></div>
            <section>
                <h2 className="section-title">CURRENT SERIES</h2>
                <div className="card-container">
                    {comics.map((comic)=> (
                        <div className="comic-card" key={comic.id}>
                            <figure>
                                <img src={comic.thumb} alt={comic.title}/>
                            </figure>
                            <p>{comic.series.toUpperCase()}</p>
                        </div>
                    ))}
                </div>
            </section>
            <div className="btn">
                <button>LOAD MORE</button>
            </div>
                <NavbarMain/>
        </main>
    )
}

export default MyMain