import React from 'react';
import "../assets/Style.css";
import virat1 from '../assets/virat1.jpg';
import virat2 from '../assets/virat2.jpg';
import virat3 from '../assets/virat3.jpg';
import virat4 from '../assets/virat4.jpg';
import virat5 from '../assets/virat5.jpg';
import virat6 from '../assets/virat6.jpg';

export const HeroGallery = () => {
    return (
        <>
            <div className="hero-gallery">
                <div className="scroll-container">
                    {/* Duplicate images for seamless infinite loop */}
                    <img src={virat1} alt="Virat Kohli 1" className="scroll-image" />
                    <img src={virat2} alt="Virat Kohli 2" className="scroll-image" />
                    <img src={virat3} alt="Virat Kohli 3" className="scroll-image" />
                    <img src={virat4} alt="Virat Kohli 4" className="scroll-image" />
                    <img src={virat5} alt="Virat Kohli 5" className="scroll-image" />
                    <img src={virat6} alt="Virat Kohli 6" className="scroll-image" />
                    {/* Repeat for seamless loop */}
                    <img src={virat1} alt="Virat Kohli 1" className="scroll-image" />
                    <img src={virat2} alt="Virat Kohli 2" className="scroll-image" />
                    <img src={virat3} alt="Virat Kohli 3" className="scroll-image" />
                    <img src={virat4} alt="Virat Kohli 4" className="scroll-image" />
                    <img src={virat5} alt="Virat Kohli 5" className="scroll-image" />
                    <img src={virat6} alt="Virat Kohli 6" className="scroll-image" />
                </div>
            </div>
        </>
    );
};