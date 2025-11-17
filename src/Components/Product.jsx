import React from 'react';
import { Link, useLoaderData } from 'react-router';

const Product = () => {
    const products = useLoaderData()

    return (
        <div>
            <div>
                <h1 className='text-center foont-bold text-4xl my-5'>
                    Here Is Our Best Project
                </h1>
            </div>
            <div className='grid grid-cols-3 my-10 ml-18'>
                {
                    products.map((product) => <div>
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
                    </div>)
                }
            </div>
        </div>
    );
};

export default Product;