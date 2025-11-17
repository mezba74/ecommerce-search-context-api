import React, { useContext } from 'react';
import { CartUpdateContext } from '../Context/CreateContext';

const Carts = () => {
    const { carts } = useContext(CartUpdateContext)
    console.log(carts)
    return (
        <div>
            <div>
                {
                    carts.map((cart) => <div>
                        <div>
                            <div className="card bg-base-100 w-96 shadow-sm">
                                <figure>
                                    <img
                                        src={cart.image}
                                        alt="Shoes" />
                                </figure>
                                <div className="card-body">
                                    <h2 className="card-title">{cart.title}</h2>
                                    <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
                                </div>
                            </div>
                        </div>
                    </div>)
                }
            </div>
        </div>
    );
};

export default Carts;