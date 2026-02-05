import React from 'react';
import "../assets/Style.css";

export const About = () => {
    return (
        <>
            <section id="about" className="about-section" style={{
                textAlign: 'center',
                padding: '60px 5%',
                background: 'linear-gradient(to bottom, #1a1a2e, #0a0a0a)'
            }}>
                <h1 style={{ fontSize: '3rem', color: '#c1121f', marginBottom: '20px' }}>
                    About Virat Kohli – The King 👑
                </h1>
                <p style={{ maxWidth: '800px', margin: '0 auto 30px', fontSize: '1.2rem' }}>
                    Virat Kohli is one of the greatest cricketers of all time. Born on 5 November 1988 in Delhi, he is known for his aggressive batting, fitness dedication, and leadership.
                    As of 2026, he has 54 ODI centuries (most ever), retired from Tests in 2025, won the T20 World Cup 2024, Champions Trophy 2025, and led RCB to IPL glory in 2025.
                    Married to Anushka Sharma, father to Vamika and Akaay – he continues to inspire millions as the "Chase Master" and "King Kohli".
                </p>
                <p style={{ fontSize: '1.1rem', color: '#aaa' }}>
                    This fan portfolio celebrates his journey, achievements, and legacy. Jai Hind! 🇮🇳
                </p>
            </section>
        </>
    );
};