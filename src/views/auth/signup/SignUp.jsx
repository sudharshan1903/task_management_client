import React, { useEffect, useState } from 'react';
import { Card, Alert, Button, Spinner } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser, faEnvelope, faLock, faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';
import * as Yup from 'yup';
import { Formik } from 'formik';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { register } from '../../../StoreRedux/actions/AuthActions';

const SignUp = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const dispatch = useDispatch();
  const { isRegistered } = useSelector((state) => state.auth);

  useEffect(() => {

    if (isRegistered) {
      navigate('/auth/signin');
    }

  }, [[isRegistered, navigate]])


  const handleSignup = async (values, { setSubmitting, setErrors }) => {
    try {
      const { name, email, password } = values;
      const registerData = { name, email, password };

      dispatch(register(registerData));

    } catch (err) {
      setErrors({ submit: ' Please try again.' });
    }
  };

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
            maxWidth: '450px',
            borderRadius: '12px',
            border: 'none',
            boxShadow: '0 10px 40px rgba(0, 0, 0, 0.2)',
            backgroundColor: '#fff'
          }}
        >
          <Card.Body style={{ padding: '40px' }}>
            <div style={{ textAlign: 'center', marginBottom: '30px' }}>
              <h2 style={{ fontSize: '28px', fontWeight: '700', color: '#333', margin: '0 0 8px 0' }}>
                Create Account
              </h2>
              <p style={{ fontSize: '14px', color: '#666', margin: 0 }}>
                Join us to manage your tasks efficiently
              </p>
            </div>

            <Formik
              initialValues={{ name: '', email: '', password: '', submit: null }}
              validationSchema={Yup.object().shape({
                name: Yup.string().min(3, 'Name must be at least 3 characters').required('Name is required'),
                email: Yup.string().email('Invalid email').required('Email is required'),
                password: Yup.string().min(6, 'Password must be at least 6 characters').required('Password is required')
              })}
              onSubmit={handleSignup}
            >
              {({ errors, handleBlur, handleChange, handleSubmit, isSubmitting, touched, values }) => (
                <form onSubmit={handleSubmit}>
                  {/* Name Field */}
                  <div style={{ marginBottom: '18px', position: 'relative' }}>
                    <label style={{ fontSize: '13px', fontWeight: '600', marginBottom: '8px', display: 'block', color: '#333' }}>
                      Full Name
                    </label>
                    <div style={{ position: 'relative' }}>
                      <FontAwesomeIcon
                        icon={faUser}
                        style={{
                          position: 'absolute',
                          left: '15px',
                          top: '50%',
                          transform: 'translateY(-50%)',
                          color: '#6c757d',
                          fontSize: '16px'
                        }}
                      />
                      <input
                        type="text"
                        name="name"
                        placeholder="Enter your full name"
                        value={values.name}
                        onChange={handleChange}
                        onBlur={(e) => {
                          handleBlur(e);
                          e.target.style.backgroundColor = '#f9f9f9';
                        }}
                        style={{
                          width: '100%',
                          padding: '12px 15px 12px 45px',
                          border: touched.name && errors.name ? '2px solid #dc3545' : '1px solid #ddd',
                          borderRadius: '8px',
                          fontSize: '14px',
                          backgroundColor: '#f9f9f9',
                          transition: 'all 0.3s ease',
                          outline: 'none'
                        }}
                        onFocus={(e) => e.target.style.backgroundColor = '#fff'}
                      />
                    </div>
                    {touched.name && errors.name && (
                      <small style={{ color: '#dc3545', marginTop: '5px', display: 'block' }}>{errors.name}</small>
                    )}
                  </div>

                  {/* Email Field */}
                  <div style={{ marginBottom: '18px', position: 'relative' }}>
                    <label style={{ fontSize: '13px', fontWeight: '600', marginBottom: '8px', display: 'block', color: '#333' }}>
                      Email Address
                    </label>
                    <div style={{ position: 'relative' }}>
                      <FontAwesomeIcon
                        icon={faEnvelope}
                        style={{
                          position: 'absolute',
                          left: '15px',
                          top: '50%',
                          transform: 'translateY(-50%)',
                          color: '#6c757d',
                          fontSize: '16px'
                        }}
                      />
                      <input
                        type="email"
                        name="email"
                        placeholder="Enter your email"
                        value={values.email}
                        onChange={handleChange}
                        onBlur={(e) => {
                          handleBlur(e);
                          e.target.style.backgroundColor = '#f9f9f9';
                        }}
                        style={{
                          width: '100%',
                          padding: '12px 15px 12px 45px',
                          border: touched.email && errors.email ? '2px solid #dc3545' : '1px solid #ddd',
                          borderRadius: '8px',
                          fontSize: '14px',
                          backgroundColor: '#f9f9f9',
                          transition: 'all 0.3s ease',
                          outline: 'none'
                        }}
                        onFocus={(e) => e.target.style.backgroundColor = '#fff'}
                      />
                    </div>
                    {touched.email && errors.email && (
                      <small style={{ color: '#dc3545', marginTop: '5px', display: 'block' }}>{errors.email}</small>
                    )}
                  </div>

                  {/* Password Field */}
                  <div style={{ marginBottom: '18px', position: 'relative' }}>
                    <label style={{ fontSize: '13px', fontWeight: '600', marginBottom: '8px', display: 'block', color: '#333' }}>
                      Password
                    </label>
                    <div style={{ position: 'relative' }}>
                      <FontAwesomeIcon
                        icon={faLock}
                        style={{
                          position: 'absolute',
                          left: '15px',
                          top: '50%',
                          transform: 'translateY(-50%)',
                          color: '#6c757d',
                          fontSize: '16px'
                        }}
                      />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        name="password"
                        placeholder="Enter your password"
                        value={values.password}
                        onChange={handleChange}
                        onBlur={(e) => {
                          handleBlur(e);
                          e.target.style.backgroundColor = '#f9f9f9';
                        }}
                        style={{
                          width: '100%',
                          padding: '12px 45px 12px 45px',
                          border: touched.password && errors.password ? '2px solid #dc3545' : '1px solid #ddd',
                          borderRadius: '8px',
                          fontSize: '14px',
                          backgroundColor: '#f9f9f9',
                          transition: 'all 0.3s ease',
                          outline: 'none'
                        }}
                        onFocus={(e) => e.target.style.backgroundColor = '#fff'}
                      />
                      <FontAwesomeIcon
                        icon={showPassword ? faEyeSlash : faEye}
                        onClick={() => setShowPassword(!showPassword)}
                        style={{
                          position: 'absolute',
                          right: '15px',
                          top: '50%',
                          transform: 'translateY(-50%)',
                          color: '#6c757d',
                          cursor: 'pointer',
                          fontSize: '16px',
                          transition: 'color 0.2s'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.color = '#000'}
                        onMouseLeave={(e) => e.currentTarget.style.color = '#6c757d'}
                      />
                    </div>
                    {touched.password && errors.password && (
                      <small style={{ color: '#dc3545', marginTop: '5px', display: 'block' }}>{errors.password}</small>
                    )}
                  </div>

                  {/* Error Alert */}
                  {errors.submit && (
                    <Alert variant="danger" style={{ marginBottom: '20px', fontSize: '13px' }}>
                      {errors.submit}
                    </Alert>
                  )}

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    style={{
                      width: '100%',
                      padding: '12px',
                      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                      border: 'none',
                      borderRadius: '8px',
                      color: '#fff',
                      fontSize: '15px',
                      fontWeight: '600',
                      cursor: isSubmitting ? 'not-allowed' : 'pointer',
                      transition: 'all 0.3s ease',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px'
                    }}
                    onMouseEnter={(e) => {
                      if (!isSubmitting) e.target.style.transform = 'translateY(-2px)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.transform = 'translateY(0)';
                    }}
                  >
                    {isSubmitting && <Spinner animation="border" size="sm" />}
                    {isSubmitting ? 'Creating Account...' : 'Create Account'}
                  </Button>

                  {/* Login Link */}
                  <div style={{ textAlign: 'center', marginTop: '20px' }}>
                    <p style={{ fontSize: '13px', color: '#666', margin: 0 }}>
                      Already have an account?{' '}
                      <a
                        href="/auth/signin"
                        style={{ color: '#667eea', textDecoration: 'none', fontWeight: '600', cursor: 'pointer' }}
                        onMouseEnter={(e) => e.target.style.textDecoration = 'underline'}
                        onMouseLeave={(e) => e.target.style.textDecoration = 'none'}
                      >
                        Sign in here
                      </a>
                    </p>
                  </div>
                </form>
              )}
            </Formik>
          </Card.Body>
        </Card>
      </div>
    </React.Fragment>
  );
};

export default SignUp;