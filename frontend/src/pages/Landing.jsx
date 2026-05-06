import React from 'react';
import { Link } from 'react-router-dom';

const Landing = () => {
  return (
    <div className="landing-page" style={{ fontFamily: 'Arial, sans-serif', backgroundColor: '#fff', minHeight: '100vh', overflowX: 'hidden' }}>
      
      {/* Top Bar */}
      <div style={{ display: 'flex', width: '100%', height: '40px', color: 'white', fontWeight: 'bold' }}>
        <div style={{ flex: 1, backgroundColor: '#1874a5', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ textDecoration: 'underline', cursor: 'pointer', fontSize: '14px' }}>EMERGENCY 0112 920 447</span>
        </div>
        <div style={{ flex: 1, backgroundColor: '#2dd49d', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ textDecoration: 'underline', cursor: 'pointer', fontSize: '14px' }}>MAKE AN APPOINTMENT</span>
        </div>
      </div>

      {/* Hero Section with Menu */}
      <div style={{ 
        position: 'relative', 
        background: 'linear-gradient(to right, #40c4d8, #a3e8e8)', 
        paddingBottom: '200px' 
      }}>
        {/* We need a background image here, but since we don't have one, we will use a gradient with some CSS shapes or just the gradient. Let's use a nice gradient similar to the image. */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, overflow: 'hidden', zIndex: 0 }}>
           <img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1920&q=80" alt="Hospital Background" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.3, mixBlendMode: 'multiply' }} />
        </div>

        <div style={{ position: 'relative', zIndex: 1 }}>
          {/* Main Navigation */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', padding: '15px 50px', gap: '30px', fontSize: '14px', fontWeight: '500', color: '#000' }}>
            <span style={{cursor: 'pointer'}}>About</span>
            <span style={{cursor: 'pointer'}}>Careers Sustainability</span>
            <span style={{cursor: 'pointer'}}>ESESS Group</span>
            <span style={{cursor: 'pointer'}}>Video galler</span>
            <span style={{cursor: 'pointer'}}>Contact us</span>
          </div>

          {/* Black Buttons Row */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', padding: '0 50px', gap: '10px', marginTop: '10px' }}>
            {['HOSPITALS', 'LAB NETWORK', "WHAT'S NEW", 'YOUR HEALTH', 'ASK A DOCTOR'].map(btn => (
              <div key={btn} style={{ backgroundColor: '#000', color: '#fff', padding: '8px 12px', fontSize: '12px', fontWeight: 'bold', cursor: 'pointer' }}>
                {btn}
              </div>
            ))}
          </div>

          {/* Hero Text */}
          <div style={{ padding: '50px 80px', color: '#fff', textShadow: '1px 1px 4px rgba(0,0,0,0.3)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                <div>
                    <h1 style={{ fontSize: '3.5rem', fontWeight: 'bold', margin: 0, lineHeight: '1', color: '#fff' }}>ESESS<br/>HOSPITAL</h1>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', margin: '10px 0 0 0', color: '#fff' }}>ENHANCING LIFE<br/>TRUSTED CARE</h2>
                </div>
            </div>
          </div>
        </div>

        {/* Curved White Bottom Overlay */}
        <div style={{
          position: 'absolute',
          bottom: '-2px',
          left: 0,
          right: 0,
          height: '250px',
          backgroundColor: '#fff',
          borderTopLeftRadius: '50% 100%',
          borderTopRightRadius: '50% 100%',
          zIndex: 1
        }}></div>
      </div>

      {/* 3 Boxes Section */}
      <div style={{ 
        position: 'relative', 
        zIndex: 2, 
        display: 'flex', 
        justifyContent: 'center', 
        gap: '40px', 
        marginTop: '-120px', 
        padding: '0 20px',
        backgroundColor: '#fff',
        flexWrap: 'wrap'
      }}>
        {/* Knowledge Base */}
        <div style={{ 
          backgroundColor: '#00b4d8', 
          border: '4px solid #b8860b', 
          width: '320px', 
          padding: '30px 20px', 
          textAlign: 'center', 
          color: '#fff',
          boxShadow: '0 10px 20px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ fontSize: '22px', fontWeight: 'normal', marginBottom: '20px' }}>KNOWLEDGE BASE</h2>
          <p style={{ fontSize: '14px', lineHeight: '1.4', marginBottom: '25px', minHeight: '80px' }}>
            Test information, Disease/Condition Information , Announcements , Customer Feedback and other information ...
          </p>
          <button style={{ backgroundColor: 'transparent', border: '2px solid #fff', color: '#fff', padding: '8px 24px', fontSize: '14px', cursor: 'pointer', fontWeight: 'bold' }}>
            Read more
          </button>
        </div>

        {/* Patient Login */}
        <div style={{ 
          backgroundColor: '#00b4d8', 
          border: '4px solid #b8860b', 
          width: '320px', 
          padding: '30px 20px', 
          textAlign: 'center', 
          color: '#fff',
          boxShadow: '0 10px 20px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ fontSize: '22px', fontWeight: 'normal', marginBottom: '20px' }}>PATIENT LOGIN</h2>
          <p style={{ fontSize: '14px', lineHeight: '1.4', marginBottom: '25px', minHeight: '80px' }}>
            Login for patient test managment portal. You can also connect with your doctor through a convenient, safe and secure environment.
          </p>
          <Link to="/login" style={{ textDecoration: 'none' }}>
            <button style={{ backgroundColor: 'transparent', border: '2px solid #fff', color: '#fff', padding: '8px 24px', fontSize: '14px', cursor: 'pointer', fontWeight: 'bold' }}>
              Login
            </button>
          </Link>
        </div>

        {/* Staff Login */}
        <div style={{ 
          backgroundColor: '#00b4d8', 
          border: '4px solid #b8860b', 
          width: '320px', 
          padding: '30px 20px', 
          textAlign: 'center', 
          color: '#fff',
          boxShadow: '0 10px 20px rgba(0,0,0,0.1)'
        }}>
          <h2 style={{ fontSize: '22px', fontWeight: 'normal', marginBottom: '20px' }}>STAFF LOGIN</h2>
          <p style={{ fontSize: '14px', lineHeight: '1.4', marginBottom: '25px', minHeight: '80px' }}>
            Doctors, Collecting Center, Laboratory Staff and administrators can access by loging in here
          </p>
          <Link to="/login" style={{ textDecoration: 'none' }}>
            <button style={{ backgroundColor: 'transparent', border: '2px solid #fff', color: '#fff', padding: '8px 24px', fontSize: '14px', cursor: 'pointer', fontWeight: 'bold' }}>
              Login
            </button>
          </Link>
        </div>
      </div>

      {/* Bottom Wave/Curve */}
      <div style={{
        marginTop: '80px',
        height: '120px',
        background: 'linear-gradient(to right, #79e0e8, #40c4d8)',
        borderTopLeftRadius: '100% 150px',
        borderTopRightRadius: '0',
      }}></div>
    </div>
  );
};

export default Landing;
