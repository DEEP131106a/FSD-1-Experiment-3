import React from 'react';
import ProductCard from './components/ProductCard';
import './App.css';

function App() {
  const products = [
    {
      id: 1,
      title: "Wireless Headphones",
      price: 129.99,
      image: "https://placehold.co/200/e2e8f0/1e293b?text=Headphones",
      inStock: true
    },
    {
      id: 2,
      title: "Mechanical Keyboard",
      price: 89.99,
      image: "https://placehold.co/200/e2e8f0/1e293b?text=Keyboard",
      inStock: false
    },
    {
      id: 3,
      title: "Smart Watch",
      price: 199.99,
      image: "https://placehold.co/200/e2e8f0/1e293b?text=Watch",
      inStock: true
    }
  ];

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Featured Products</h1>
        <p>Experiment 3.1 - Product Card Component</p>
      </header>
      <div className="product-grid">
        {products.map(product => (
          <ProductCard
            key={product.id}
            title={product.title}
            price={product.price}
            image={product.image}
            inStock={product.inStock}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
