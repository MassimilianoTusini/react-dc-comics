import NavbarMain from "./NavbarMain";
import comics from "./comics";
const MyMain = () => {
    return (
        <main>
            <h2 className="section-title"></h2>
            <div className="card-container">
                {comics.map((comic)=> (
                    <div className="comic-card" key={comic.id}>
                        <figure>
                            <img src={comic.thumb} alt={comic.title}/>
                        </figure>
                        <h3>{comic.series}</h3>
                    </div>
                ))}
            </div>
            <div className="btn">
                <button>LOAD MORE</button>
            </div>
            <h2>--&gt; Content goes here &lt;--</h2>
            <NavbarMain/>
        </main>
    )
}

export default MyMain