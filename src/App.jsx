import React from 'react';
import Layout from './components/Layout';
import Hero from './components/Hero';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Stats from './components/Stats';
import Testimonials from './components/Testimonials';

function App() {
  return (
    <Layout>
      <Hero />
      <Services />
      <Stats />
      <Portfolio />
      <Testimonials />
    </Layout>
  );
}

export default App;
