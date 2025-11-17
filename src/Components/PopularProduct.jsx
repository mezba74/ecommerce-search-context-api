import React from 'react';
import { Link } from 'react-router';

const PopularProduct = ({ product }) => {
    return (
        <div>
            <div>
                <div className="card bg-base-100 w-96 shadow-sm">
                    <figure>
                        <img
                            src={product.image}
                            alt="Shoes" />
                    </figure>
                    <div className="card-body">
                        <h2 className="card-title">{product.title}</h2>
                        <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
                    </div>
                    <Link className='w-full btn btn-primary' to={`/products-details/${product.id}`}> View Details</Link>
                </div>
            </div>
        </div >
    );
};

export default PopularProduct;