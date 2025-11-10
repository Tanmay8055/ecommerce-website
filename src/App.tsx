import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ChakraProvider } from '@chakra-ui/react';
import Header from './components/Layout/Header';
import Footer from './components/Layout/Footer';
import Navigation from './components/Layout/Navigation';
import Home from './pages/Home';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import { CartProvider } from './context/CartContext';

const App: React.FC = () => {
  return (
    <ChakraProvider>
      <CartProvider>
        <Router>
          <div className="app-container">
            <Header />
            <Navigation />
            <main>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/product/:id" element={<ProductDetails />} />
                <Route path="/cart" element={<Cart />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </Router>
      </CartProvider>
    </ChakraProvider>
  );
};



const { MongoClient } = require('mongodb');

const uri = 'mongodb+srv://<username>:<password>@<cluster-url>/<database>?retryWrites=true&w=majority';
const client = new MongoClient(uri, { useNewUrlParser: true, useUnifiedTopology: true });

async function connectToAtlas() {
  try {
    await client.connect();
    console.log('Connected to MongoDB Atlas');
    // You can now use the client to perform database operations
  } catch (error) {
    console.error('Error connecting to MongoDB Atlas:', error);
  }
}

connectToAtlas();

export default App;