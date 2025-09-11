function Section({title, description, image}) {
    return(
        <>
        <section>
            <div className="catalog">
                <div className="right">
                    <div className="itens-catalog">
                        <div className="title">
                            <h1>{title}</h1>
                        </div>

                        <div className="description">
                            <p>{description}</p>
                        </div>
                    </div>
                    <div className="image-product">
                        <img src={image}
                            alt="Pizza de calabresa"/>
                    </div>
                </div>

            </div>
        </section>
        
        </>
    )
}
    export default Section;