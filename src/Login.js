// src/Login.js
import React from 'react';

const Login = () => {
  return React.createElement('div', { 
    className: 'login-container',
    style: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '100vh',
      backgroundColor: '#f3f4f6',
      padding: '20px'
    }
  }, 
    React.createElement('div', { 
      style: {
        backgroundColor: 'white',
        padding: '2rem',
        borderRadius: '8px',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
        width: '100%',
        maxWidth: '400px'
      }
    },
      React.createElement('h2', { 
        style: {
          textAlign: 'center',
          marginBottom: '1.5rem',
          color: '#1f2937',
          fontSize: '1.5rem',
          fontWeight: 'bold'
        }
      }, 'Login Form'),
      
      React.createElement('form', { 
        style: {
          display: 'flex',
          flexDirection: 'column',
          gap: '1rem'
        }
      },
        React.createElement('div', { 
          style: {
            display: 'flex',
            flexDirection: 'column',
            gap: '0.5rem'
          }
        },
          React.createElement('label', { 
            htmlFor: 'username',
            style: {
              fontWeight: '500',
              color: '#374151',
              fontSize: '0.875rem'
            }
          }, 'Username'),
          React.createElement('input', { 
            type: 'text', 
            id: 'username',
            style: {
              padding: '0.5rem',
              border: '1px solid #d1d5db',
              borderRadius: '4px',
              fontSize: '1rem',
              outline: 'none',
              transition: 'border-color 0.2s'
            },
            onFocus: (e) => {
              e.target.style.borderColor = '#3b82f6';
              e.target.style.boxShadow = '0 0 0 3px rgba(59, 130, 246, 0.1)';
            },
            onBlur: (e) => {
              e.target.style.borderColor = '#d1d5db';
              e.target.style.boxShadow = 'none';
            }
          })
        ),
        
        React.createElement('div', { 
          style: {
            display: 'flex',
            flexDirection: 'column',
            gap: '0.5rem'
          }
        },
          React.createElement('label', { 
            htmlFor: 'password',
            style: {
              fontWeight: '500',
              color: '#374151',
              fontSize: '0.875rem'
            }
          }, 'Password'),
          React.createElement('input', { 
            type: 'password', 
            id: 'password',
            style: {
              padding: '0.5rem',
              border: '1px solid #d1d5db',
              borderRadius: '4px',
              fontSize: '1rem',
              outline: 'none',
              transition: 'border-color 0.2s'
            },
            onFocus: (e) => {
              e.target.style.borderColor = '#3b82f6';
              e.target.style.boxShadow = '0 0 0 3px rgba(59, 130, 246, 0.1)';
            },
            onBlur: (e) => {
              e.target.style.borderColor = '#d1d5db';
              e.target.style.boxShadow = 'none';
            }
          })
        ),
        
        React.createElement('button', { 
          type: 'submit',
          style: {
            backgroundColor: '#3b82f6',
            color: 'white',
            padding: '0.75rem',
            border: 'none',
            borderRadius: '4px',
            fontSize: '1rem',
            fontWeight: '600',
            cursor: 'pointer',
            transition: 'background-color 0.2s',
            marginTop: '0.5rem'
          },
          onMouseEnter: (e) => {
            e.target.style.backgroundColor = '#2563eb';
          },
          onMouseLeave: (e) => {
            e.target.style.backgroundColor = '#3b82f6';
          }
        }, 'Submit')
      )
    )
  );
};

export default Login;