import React from 'react'
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className='grid' style={{ textAlign: 'center', marginTop: '50px' }}>
      <div>
        <img
          src="https://i.pinimg.com/736x/fb/38/bd/fb38bd414a5564834b9f4e4fadc2f626.jpg"
          alt="404 Not Found"
          style={{ maxWidth: '400px', width: '100%', marginBottom: '20px' }}
        />
      </div>
      <div>
        <h2>Oops! Page Not Found</h2>
        <p>The page you are looking for does not exist or has been moved.</p>
        <br />
        <Link to="/">
          <button className="btn">Return to Home</button>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;