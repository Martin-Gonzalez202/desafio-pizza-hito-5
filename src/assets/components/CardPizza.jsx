import Button from 'react-bootstrap/Button';


var CardPizza = ({img,name, price, ingredients, desc, id}) =>{
    return(
        <>
            <div className='card'>
                <img src={img} alt={name}></img>
                <h2 className='borde'>{name}</h2>
                <div className='ingredientes, borde'>
                    <p>Ingredientes: </p>
                    <ul className='list'>
                        {ingredients.map(ingredient=> <li key={ingredient}>{ingredient}</li>)}   
                    </ul>
                </div>
                <div className='precios'>
                    <h3>Precio: ${price.toLocaleString('es-CL')}</h3>  
                    <div className='botones-card'>
                        <Button variant='light'>Ver más</Button>
                        <Button variant='dark'>Añadir</Button>
                    </div>
                </div>
            </div>
        </>   
    );
};

export default CardPizza;