import React, { useContext } from 'react';
import { useLoaderData } from 'react-router';
import PopularProduct from './PopularProduct';
import { CartUpdateContext } from '../Context/CreateContext';

const Home = () => {
    const data = useLoaderData()
    const filterdProduct = data.filter((product) => product.isPopular)
    const {handleSearch}=useContext(CartUpdateContext)
    return (
        <div>
            <div className=''>
                <div className="hero bg-base-200 min-h-screen">
                    <div className="hero-content flex-col lg:flex-row-reverse">
                        <img
                            src="https://img.daisyui.com/images/stock/photo-1635805737707-575885ab0820.webp"
                            className="max-w-sm rounded-lg shadow-2xl"
                        />
                        <div>
                            <h1 className="text-5xl font-bold">Box Office News!</h1>
                            <p className="py-6">
                                Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi exercitationem
                                quasi. In deleniti eaque aut repudiandae et a id nisi.
                            </p>
                            <button className="btn btn-primary">Get Started</button>
                        </div>
                    </div>
                </div>
            </div>

            <div>
                <h1 className='text-4xl font-bold text-center my-10'>
                    Here is Our Top Project 🔥
                </h1>
            </div>
            <div>
                <form onSubmit={handleSearch}>
                    <div className='flex flex-col gap-5'>
                        <input className='border-3 w-[700px] rounded-xl ml-101' type="search" name="search" id="" />
                        <button className='btn btn-secondary w-30 ml-170'>Submit</button>
                    </div>
                </form>
            </div>
            <div className='grid grid-cols-3 my-10 ml-19'>
                {filterdProduct.map((product) => <PopularProduct product={product}></PopularProduct>)}
            </div>
        </div>
    );
};

export default Home;