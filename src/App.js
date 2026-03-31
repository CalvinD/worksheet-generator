import React from 'react';
import { Link } from 'react-router-dom';

export default function App() {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Courier+Prime:wght@400;700&family=DM+Sans:wght@400;500;600;700&display=swap');
      `}</style>
      <div style={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #1a1510 0%, #2c2418 40%, #1a2d45 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 40,
      }}>
        <div style={{
          fontSize: 64,
          marginBottom: 16,
        }}>✏️</div>
        <h1 style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 36,
          fontWeight: 700,
          color: '#e8e0d4',
          letterSpacing: 2,
          marginBottom: 8,
          textAlign: 'center',
        }}>
          MATH WORKSHEET GENERATOR
        </h1>
        <p style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 15,
          color: '#8a8578',
          marginBottom: 48,
          letterSpacing: 0.5,
        }}>
          Create printable practice worksheets with adjustable parameters
        </p>

        <div style={{
          display: 'flex',
          gap: 32,
          flexWrap: 'wrap',
          justifyContent: 'center',
        }}>
          {/* Multiplication Card */}
          <Link to="/multiplication" style={{ textDecoration: 'none' }}>
            <div style={{
              width: 280,
              padding: '36px 32px',
              background: 'linear-gradient(135deg, #2c2418 0%, #3d3225 100%)',
              borderRadius: 12,
              border: '2px solid #c9a96e',
              cursor: 'pointer',
              transition: 'all 0.2s',
              textAlign: 'center',
            }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 12px 40px rgba(201,169,110,0.2)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <div style={{ fontSize: 48, marginBottom: 16 }}>×</div>
              <h2 style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 20,
                fontWeight: 700,
                color: '#c9a96e',
                letterSpacing: 1,
                marginBottom: 8,
              }}>MULTIPLICATION</h2>
              <p style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 13,
                color: '#8a7e6e',
                lineHeight: 1.5,
              }}>
                Customizable number ranges, problem count, sizes, and answer keys
              </p>
            </div>
          </Link>

          {/* Division Card */}
          <Link to="/division" style={{ textDecoration: 'none' }}>
            <div style={{
              width: 280,
              padding: '36px 32px',
              background: 'linear-gradient(135deg, #0f1c2e 0%, #1a2d45 100%)',
              borderRadius: 12,
              border: '2px solid #5b9bd5',
              cursor: 'pointer',
              transition: 'all 0.2s',
              textAlign: 'center',
            }}
              onMouseOver={(e) => {
                e.currentTarget.style.transform = 'translateY(-4px)';
                e.currentTarget.style.boxShadow = '0 12px 40px rgba(91,155,213,0.2)';
              }}
              onMouseOut={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <div style={{ fontSize: 48, marginBottom: 16 }}>÷</div>
              <h2 style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 20,
                fontWeight: 700,
                color: '#5b9bd5',
                letterSpacing: 1,
                marginBottom: 8,
              }}>DIVISION</h2>
              <p style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 13,
                color: '#6e7e8a',
                lineHeight: 1.5,
              }}>
                Whole-number answers, sortable dividends, dividend up to 100
              </p>
            </div>
          </Link>
        </div>
      </div>
    </>
  );
}
