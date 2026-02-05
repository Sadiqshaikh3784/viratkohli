import React from 'react';
import { HeroGallery } from './HeroGallery';
import "../assets/Style.css";

export const Index = () => {
  return (
    <>
      <HeroGallery />
      <div className='cards-container'>
        <div className='card1'><br />
          <h2>Personal Details</h2><br /><hr /><br />
          <h5>Name : Virat Kohli</h5>
          <h5>Nickname : Chiku</h5>
          <h5>Jersey Number: 18</h5>
          <h5>DOB : 5-Nov-1988</h5>
          <h5>age : 35</h5>
          <h5>Religion: Hinduism</h5>
          <h5>Height: 5 ft 9 in (175 cm)</h5>
          <h5>Weight: Approx. 69 kg</h5>
          <h5>Profession: International Cricketer</h5>
          <h5>Batting Style: Right-handed batsman</h5>
          <h5>Marital Status: Married</h5>
          <h5>Wife: Anushka Sharma</h5>
          <h5>Children: Vamika Kohli, Akaay Kohli</h5><br />
        </div>
        <div className='card2'>
          <br />
          <h2>Achievements</h2><br/><hr /><br />
          <h3>Batting Records</h3><br />
            <h5>🔥 Fastest player to score 8,000 – 13,000 ODI runs</h5>
            <h5>💯 Most centuries in ODI cricket (50+)</h5>
            <h5>📈 Highest ICC ODI Rating (911 points)</h5>
            <h5>⚡ Only player to score 3 double centuries as Test captain</h5><br />
        
          <h3>International Cricket</h3><br />
        
          <h5>🏅 ICC Cricketer of the Year: 2017, 2018</h5>
          <h5>🏏 ICC ODI Player of the Year: 2012, 2017, 2018</h5>
          <h5>🏆 ICC Test Player of the Year: 2018</h5>
          <h5>👑 Former Captain of Indian Cricket Team (All Formats)</h5><br />
        
          <h3>National Honors</h3><br />
          <h5>🇮🇳 Arjuna Award: 2013</h5>
          <h5>🇮🇳 Padma Shri: 2017</h5>
          <h5>🇮🇳 Major Dhyan Chand Khel Ratna: 2018</h5><br /><br />
        </div>
       
        <div className='card3'>
          <br />
          <h2>Career Timeline</h2><br /><hr />
          <ul className='un'><br />
            <li>2008 – India ke liye ODI debut (Sri Lanka ke against)</li>
            <li>2009 – Test debut (West Indies)</li>
            <li>2011 – ICC Cricket World Cup Winner 🏆</li>
            <li>2013 – ICC Champions Trophy Winner 🏆</li>
            <li>2014 – T20 World Cup me Most Runs</li>
            <li>2016 – Best Year: 973 IPL runs + T20 WC star ⭐</li>
            <li>2017 – Padma Shri Award 🇮🇳</li>
            <li>2018 – ICC Cricketer of the Year + Khel Ratna</li>
            <li>2019 – Fastest 11,000 ODI runs</li>
            <li>2022 – 71st International Century (Asia Cup)</li>
            <li>2023 – World Cup me Most Runs (Player of the Tournament)</li>
            <li>2024 – ICC T20 World Cup Winner 🏆</li>
            <br />
          </ul>
        </div>
      </div>
    </>
  );
};