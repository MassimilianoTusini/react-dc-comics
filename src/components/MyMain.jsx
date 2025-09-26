import NavbarMain from "./NavbarMain";
import comics from "./comics";
import Card from "./Card";


const MyMain = () => {
    return (
        <main>
            <div className="jumbotron"></div>
            <section>
                <h2 className="section-title">CURRENT SERIES</h2>
                <div className="card-container">
                    {comics.map((comic)=> (
                        <Card
                        key={comic.id}
                        thumb={comic.thumb}
                        series={comic.series}
                        />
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