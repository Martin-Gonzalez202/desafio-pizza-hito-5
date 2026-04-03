import Button from 'react-bootstrap/Button';
import { Link } from 'react-router-dom';
const Navbar = () =>{
    const total = 25000;
    const token = false;
    return(
        <>
            <div className="navbar">           
                <div className='botones-izquierda'>
                    <h2>"Pizzería Mamma Mia"</h2>
                    <Button variant="outline-light">
                        <Link className='link-navbar'
                        to="/"
                        >
                        Home    
                        </Link>
                    </Button>
                    {token == false ?(
                        <>
                            <Button variant="outline-light">
                                <Link className='link-navbar'
                                to="/login"
                                >
                                Login   
                                </Link>     
                            </Button>
                            <Button variant="outline-light">
                                <Link className='link-navbar'
                                to="/register"
                                >
                                Register  
                                </Link> 
                            </Button>
                        </>
                    ):(
                        <>
                            <Button variant="outline-light">
                                <Link className='link-navbar'
                                to="/profile"
                                >
                                Profile
                                </Link>   
                            </Button>
                            <Button variant="outline-light">Logout</Button>
                        </>
                    )
                    }
                </div>
                <Button className='boton-total' variant='outline-info'>
                <Link className='link-navbar'
                    to="/cart"
                    >
                    Total: ${total.toLocaleString()}
                    </Link> 
                </Button>
            </div>
        </>
    );
};

export default Navbar;