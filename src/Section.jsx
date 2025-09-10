import Pizza from './assets/Pizza_calabresa.jpg'

function Section() {
    return(
        <>
        <section>
            <div className="catalog">
                <div className="right">
                    <div className="itens-catalog">
                        <div className="title">
                            <h1>Calabresa Verità</h1>
                        </div>

                        <div className="description">
                            <p>Pizza de massa fina, calabresa curada, molho italiano e queijo derretido. Sabor autêntico, direto da tradição italiana.</p>
                        </div>
                    </div>
                    <div className="image-product">
                        <img src={Pizza}
                            alt="Pizza de calabresa"/>
                    </div>
                </div>

            </div>
        </section>
        
        </>
    )
}
    export default Section;