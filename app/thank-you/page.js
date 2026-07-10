'use client';
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import TopBar from '@/components/TopBar';

const ThankYouPage = () => {
  const router = useRouter();
  const [countdown, setCountdown] = useState(5);
  const [progress, setProgress] = useState(100);

  useEffect(() => {
    const totalTime = 5000;
    const intervalTime = 100;
    const steps = totalTime / intervalTime;
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const remaining = Math.max(0, 5 - Math.floor((currentStep * intervalTime) / 1000));
      setCountdown(remaining);
      setProgress(100 - (currentStep / steps) * 100);

      if (currentStep >= steps) {
        clearInterval(timer);
        router.push('/');
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [router]);

  return (
    <div className="home-three">
      <TopBar />
      <Header />
      <main className="thank-you-wrapper position-relative overflow-hidden" style={{ 
        minHeight: '85vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        background: '#f8fafd', // Light Premium Background
        padding: '80px 20px'
      }}>
        {/* Subtle Background Elements */}
        <div className="position-absolute w-100 h-100 top-0 start-0" style={{ zIndex: 0 }}>
          <div className="position-absolute top-0 end-0 p-5 opacity-05 rotate-12 d-none d-lg-block">
            <i className="fa-solid fa-truck-fast text-navy" style={{ fontSize: '25vw' }}></i>
          </div>
          <div className="position-absolute bottom-0 start-0 p-5 opacity-05 -rotate-12 d-none d-lg-block">
            <i className="fa-solid fa-box-archive text-navy" style={{ fontSize: '15vw' }}></i>
          </div>
          
          {/* Soft Glows */}
          <div style={{
            position: 'absolute',
            width: '600px',
            height: '600px',
            background: 'radial-gradient(circle, rgba(255, 106, 19, 0.05) 0%, transparent 70%)',
            top: '-10%',
            left: '-10%',
            borderRadius: '50%',
            filter: 'blur(80px)',
            animation: 'float-slow 10s infinite alternate'
          }}></div>
        </div>

        <div className="container position-relative" style={{ zIndex: 2 }}>
          <div className="row justify-content-center">
            <div className="col-lg-7">
              <div className="thank-you-card text-center" style={{
                background: '#ffffff',
                padding: '70px 50px',
                borderRadius: '40px',
                border: '1px solid rgba(0, 0, 0, 0.05)',
                boxShadow: '0 40px 100px -20px rgba(11, 42, 91, 0.12)',
                position: 'relative',
                overflow: 'hidden'
              }}>
                {/* Success Icon Section */}
                <div className="success-anim-container mb-5">
                  <div className="icon-circle" style={{
                    width: '140px',
                    height: '140px',
                    margin: '0 auto',
                    background: 'rgba(40, 167, 69, 0.08)',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '2px dashed rgba(40, 167, 69, 0.2)',
                    position: 'relative'
                  }}>
                    <div className="inner-circle" style={{
                      width: '100px',
                      height: '100px',
                      background: '#28a745',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: '0 15px 35px rgba(40, 167, 69, 0.3)',
                      animation: 'success-pop 0.6s cubic-bezier(0.34, 1.56, 0.64, 1)'
                    }}>
                      <i className="fa-solid fa-check text-white" style={{ fontSize: '50px' }}></i>
                    </div>
                  </div>
                </div>

                <div className="mp-hpill mx-auto mb-4" style={{ 
                  animationDelay: '0.2s', 
                  pointerEvents: 'none',
                  background: 'rgba(11, 42, 91, 0.05)',
                  border: '1px solid rgba(11, 42, 91, 0.1)',
                  color: 'var(--navy)'
                }}>
                  <span className="dot"></span> Request Successfully Submitted
                </div>
                
                <h1 className="display-2 fw-black text-navy mb-4 uppercase tracking-tighter" style={{ 
                  fontFamily: 'Barlow Condensed, sans-serif',
                  lineHeight: '0.9',
                  color: '#0B2A5B'
                }}>
                  THANK <span style={{ 
                    color: 'transparent', 
                    WebkitTextStroke: '1.5px #0B2A5B',
                  }}>YOU</span>
                </h1>
                
                <p className="h5 text-muted mb-5 fw-normal" style={{ lineHeight: '1.8', maxWidth: '520px', margin: '0 auto 50px' }}>
                  Your details are safe with us. A Safeline Express Packers And Movers specialist will analyze your requirements and call you shortly with a personalized quote.
                </p>

                <div className="action-zone d-flex flex-column align-items-center gap-4">
                  <div className="redirect-container" style={{ width: '240px' }}>
                    <div className="d-flex justify-content-between mb-2 px-1">
                      <span className="text-muted small fw-bold tracking-widest uppercase">Redirecting</span>
                      <span className="text-navy small fw-bold">{countdown}s</span>
                    </div>
                    <div className="progress-bar-wrap" style={{ 
                      height: '4px', 
                      background: 'rgba(11, 42, 91, 0.05)', 
                      borderRadius: '10px',
                      overflow: 'hidden'
                    }}>
                      <div style={{ 
                        width: `${progress}%`, 
                        height: '100%', 
                        background: '#FF6A13', // Brand Orange
                        transition: 'width 0.1s linear',
                        boxShadow: '0 0 10px rgba(255, 106, 19, 0.2)'
                      }}></div>
                    </div>
                  </div>

                  <button 
                    onClick={() => router.push('/')}
                    className="mp-hbtn"
                    style={{ padding: '18px 50px' }}
                  >
                    Return to Home <i className="fa-solid fa-house-chimney ms-2"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <style jsx>{`
          @keyframes success-pop {
            0% { transform: scale(0); }
            100% { transform: scale(1); }
          }
          @keyframes float-slow {
            from { transform: translate(0, 0); }
            to { transform: translate(20px, 30px); }
          }
          .opacity-05 { opacity: 0.05; }
          .text-navy { color: #0B2A5B !important; }
        `}</style>
      </main>
      <Footer />
    </div>
  );
};

export default ThankYouPage;
