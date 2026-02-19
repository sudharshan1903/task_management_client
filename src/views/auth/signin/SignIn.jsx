import React from 'react';
import { Card } from 'react-bootstrap';
import AuthLogin from './JWTLogin';

const Signin = () => {
  return (
    <React.Fragment>
      <div
        style={{
          minHeight: '100vh',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px'
        }}
      >
        <Card
          style={{
            width: '100%',
            maxWidth: '420px',
            borderRadius: '12px',
            border: 'none',
            boxShadow: '0 10px 40px rgba(0, 0, 0, 0.2)',
            backgroundColor: '#fff'
          }}
        >
          <Card.Body style={{ padding: '40px' }}>
            <div style={{ textAlign: 'center', marginBottom: '30px' }}>
              <h2 style={{ fontSize: '28px', fontWeight: '700', color: '#333', margin: '0 0 8px 0' }}>
                Welcome Back
              </h2>
              <p style={{ fontSize: '14px', color: '#666', margin: 0 }}>
                Sign in to access your task management dashboard
              </p>
            </div>

            <AuthLogin />

            <div style={{ textAlign: 'center', marginTop: '20px' }}>
              <p style={{ fontSize: '13px', color: '#666', margin: 0 }}>
                Don't have an account?{' '}
                <a
                  href="/auth/signup"
                  style={{ color: '#667eea', textDecoration: 'none', fontWeight: '600', cursor: 'pointer' }}
                  onMouseEnter={(e) => e.target.style.textDecoration = 'underline'}
                  onMouseLeave={(e) => e.target.style.textDecoration = 'none'}
                >
                  Sign up here
                </a>
              </p>
            </div>
          </Card.Body>
        </Card>
      </div>
    </React.Fragment>
  );
};

export default Signin;