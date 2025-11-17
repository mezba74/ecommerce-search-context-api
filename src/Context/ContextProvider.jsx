import React, { useState } from 'react';
import { CartUpdateContext } from './CreateContext';

const ContextProvider = ({ children }) => {
    const [carts, setCarts] = useState([])
    const handleCartUpdate = (product) => {
        setCarts((prev) => {
            const exists = prev.some((item) => item.id === product.id)
            if (exists) {
                return prev.map((item) => item.id === product.id ? { ...item, cartQuantity: item.cartQuantity + 1 } : item)
            }
            else {
                return [...prev, { ...product, cartQuantity: 1 }]
            }
        })

    }

    const handleSearch = (e) => {
        e.preventDefault()
        const searchValue = e.target.search.value
        console.log(searchValue)
    }


    const obj = {
        handleCartUpdate,
        setCarts,
        carts,
        handleSearch


    }
    return (
        <CartUpdateContext value={obj}>
            {children}
        </CartUpdateContext>
    );
};

export default ContextProvider;