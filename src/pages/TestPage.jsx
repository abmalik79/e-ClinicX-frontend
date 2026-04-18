// src/pages/TestPage.jsx
import React from 'react';
import Layout from '../Components/Layout';

const TestPage = () => {
  console.log('TestPage rendering');
  return (
    <Layout>
      <div className="container py-5 text-center">
        <h1>Test Page</h1>
        <p>If you see this with header/footer, everything works!</p>
      </div>
    </Layout>
  );
};

export default TestPage;