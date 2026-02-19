import React, { useState } from 'react';
import { Alert, Button, Spinner } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser, faLock, faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';
import * as Yup from 'yup';
import { Formik } from 'formik';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { login } from '../../../StoreRedux/actions/AuthActions';

const JWTLogin = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async (values, { setSubmitting, setErrors }) => {
    try {
      const { email, password } = values;

      const data = { email, password };

      dispatch(login(data));
    } catch (err) {
      setErrors({ submit: 'Login failed. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Formik
      initialValues={{ email: '', password: '', submit: null }}
      validationSchema={Yup.object().shape({
        email: Yup.string().email('Invalid email').required('Email is required'),
        password: Yup.string().min(6, 'Min 6 characters').required('Password is required')
      })}
      onSubmit={handleLogin}
    >
      {({ errors, handleBlur, handleChange, handleSubmit, isSubmitting, touched, values }) => (
        <form onSubmit={handleSubmit}>
          {/* Email Field */}
          <div style={{ marginBottom: '20px', position: 'relative' }}>
            <label style={{ fontSize: '13px', fontWeight: '600', marginBottom: '8px', display: 'block', color: '#333' }}>
              Email Address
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
                type="email"
                name="email"
                placeholder="Enter your email"
                value={values.email}
                onChange={handleChange}
                onBlur={handleBlur}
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
          <div style={{ marginBottom: '25px', position: 'relative' }}>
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
                onBlur={handleBlur}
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
            {isSubmitting ? 'Signing in...' : 'Sign In'}
          </Button>
        </form>
      )}
    </Formik>
  );
};

export default JWTLogin;
