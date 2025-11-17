import React, { useContext } from 'react';
import { Link, useLoaderData } from 'react-router';
import { CartUpdateContext } from '../Context/CreateContext';

const ProductDetails = () => {
    const product = useLoaderData()
    const { handleCartUpdate } = useContext(CartUpdateContext)
    return (
        <div>
            <div className='flex gap-30 my-10'>
                <div>
                    <img className='w-[700px]' src={product.image} alt="" />
                </div>
                <div>
                    <h1>{product.title}</h1>
                    <p>{product.price}</p>
                    <div className='mt-5 flex gap-5'>
                        <Link onClick={() => handleCartUpdate(product)} className='btn btn-primary' to={'/carts'}>Add Cart</Link>
                        <Link className='btn btn-secondary' to={'/buy'}>Buy Now</Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetails;