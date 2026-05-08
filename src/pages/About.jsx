import React from 'react';

const About = () => {
  return (
    <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto', padding: '20px'}}>
      <h1>About Us</h1>
      <img 
        src="https://i.pinimg.com/736x/0d/37/7e/0d377e8e49df986439e89f3d835d1439.jpg" 
        alt="Team Collaboration" 
        style={{ borderRadius: '8px', marginBottom: '20px', width: '100%', maxHeight: '350px', objectFit: 'cover' }}
      />
      <div style={{ textAlign: 'justify', lineHeight: '1.6', fontSize: '16px' }}>
        <p>
          Welcome to our React Routing Application! This website is built as part of Assignment 11 to demonstrate the powerful capabilities of React Router DOM in creating seamless single-page applications.
        </p>
        <p>
          We are a fictional team of passionate Full Stack Developers dedicated to mastering modern web technologies. Our primary focus is on building user-friendly, responsive, and highly interactive web interfaces using React.
        </p>
        <p>
          This application showcases various routing techniques, including standard navigation, nested routes, dynamic routing with URL parameters, and programmatic navigation. It also implements active link highlighting and robust error handling with a custom 404 page.
        </p>
      </div>

      
      <div style={{ marginTop: '30px', padding: '20px', backgroundColor: '#f8f9fa', borderRadius: '8px' }}>
        <h3>Contact Information</h3>
        <p><strong>Email:</strong>router@gmail.com</p>
        <p><strong>Phone:</strong> +1 3424 546 656</p>
        
      </div>
      
    </div>
  );
};

export default About;