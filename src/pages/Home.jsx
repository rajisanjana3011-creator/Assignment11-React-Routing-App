import React from'react'
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div>
      <section className="hero">
        <img src="https://i.pinimg.com/736x/4d/db/da/4ddbda12a5746cf6f8d5fa19e6c63291.jpg" alt="" style={{ borderRadius: '8px', marginBottom: '20px', width: '100%', maxHeight: '350px', objectFit: 'cover' }} />
        <h1 className='font-bold text-xl text-center mt-6'>Welcome to Our React Application</h1>
        <p className='font-semibold text-sm mb-6'>This multi-page application demonstrates React Router features.</p>
        <br />
        <button className="btn" onClick={() => navigate('/users')}>
          Explore Users List
        </button>
      </section>
      
      <div className='text-center font-bold bg-gray-300 px-6 py-6'>
        <img src="https://i.pinimg.com/736x/2f/3b/08/2f3b0886b8e75f47f2850c7bd00aaf25.jpg" alt="" style={{ borderRadius: '8px', marginBottom: '20px', width: '100%', maxHeight: '350px', objectFit: 'cover' }} />
        <h2>Featured Content</h2>
        <p>This is a sample project for Assignment 11 focusing on Router setup, navigation hooks, and dynamic routing.</p>
      </div>
    </div>
  );
};

export default Home;