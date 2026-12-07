import {useState} from 'react';

interface ProductCounterProps {
    initialQuantity?: number;
}

 function ProductCounter({ initialQuantity }: ProductCounterProps) {
    const [quantity, setQuantity] = useState<number>(initialQuantity || 1);
    function handleIncrement() {
        setQuantity((prev) => prev + 1);
    }

    function handleDecrement() {
        setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
    }

    function handleReset() {
        setQuantity(1);
    }

    return (
        <div>
            <h2>Product Counter</h2>
            <p>Quantity: {quantity}</p>
            <button onClick={handleIncrement}>+</button>
            <button onClick={handleDecrement}>-</button>
            <button onClick={handleReset}>Reset</button>
        </div>
    );
}

export default ProductCounter;