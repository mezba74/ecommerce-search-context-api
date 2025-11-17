import React, { useState } from 'react';
import { CartUpdateContext } from './CreateContext';

const ContextProvider = ({ children }) => {
    const [carts, setCarts] = useState([])
    const handleCartUpdate = (product) => {
        setCarts((prev) => [...prev, product])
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