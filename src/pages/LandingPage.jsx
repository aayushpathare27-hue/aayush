import React, { useState } from 'react';
import styled from 'styled-components';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import ProductCard from '../components/ProductCard';
import Footer from '../components/Footer';

const PageWrapper = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: #ffffff;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
`;

const ContentContainer = styled.main`
  padding: 60px 80px;
  flex: 1;
`;

const SectionDivider = styled.h2`
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 3px;
  text-transform: uppercase;
  margin: 40px 0 24px 0;
  color: #000;
  border-bottom: 2px solid #000;
  padding-bottom: 8px;
  width: fit-content;
`;

const GridContainer = styled.section`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1px;
  background-color: #e5e5e5;
  padding: 1px;
  width: 100%;

  @media (max-width: 1024px) { grid-template-columns: repeat(2, 1fr); }
  @media (max-width: 680px) { grid-template-columns: 1fr; }
`;

// Central baseline default product database setup tracking
const initialProducts = [
  { id: 1, ref: 'P1', category: 'Audio', title: 'Quantum Wireless Earbuds', price: 199.00, freeShipping: true, imgUrl: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500' },
  { id: 2, ref: 'P2', category: 'Peripherals', title: 'K3 Mechanical Keyboard', price: 149.00, freeShipping: true, imgUrl: 'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=500' },
  { id: 3, ref: 'P3', category: 'Photography', title: 'X-T4 Mirrorless Camera', price: 1299.00, freeShipping: true, imgUrl: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=500' },
  { id: 4, ref: 'P4', category: 'Wearables', title: 'Horizon Smartwatch', price: 299.00, freeShipping: true, imgUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500' },
  { id: 5, ref: 'P5', category: 'Audio', title: 'Aura Portable Speaker', price: 129.00, freeShipping: true, imgUrl: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?w=500' },
  { id: 6, ref: 'P6', category: 'Computing', title: 'Slate Minimalist Tablet', price: 599.00, freeShipping: true, imgUrl: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=500' }
];

export default function LandingPage() {
  const [products, setProducts] = useState(initialProducts);

  // Appends newly inputted custom items into active application display state
  const handleAddNewItem = (newItem) => {
    setProducts((prevItems) => [...prevItems, newItem]);
  };

  return (
    <PageWrapper>
      <Navbar onAddItem={handleAddNewItem} />
      <ContentContainer>
        <HeroSection />
        <SectionDivider>Our Catalog</SectionDivider>
        <GridContainer>
          {products.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </GridContainer>
      </ContentContainer>
      <Footer />
    </PageWrapper>
  );
}