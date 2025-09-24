import React, { useEffect, useState } from 'react';
import Clock from'./Clock';

const Home = () => {
  const [greeting, setGreeting] = useState('');

  useEffect(() => {
    const hour = new Date().getHours();
    let message = '';

    if (hour >= 5 && hour < 12) {
      message = 'Good Morning!';
    } else if (hour >= 12 && hour < 17) {
      message = 'Good Afternoon!';
    } else if (hour >= 17 && hour < 21) {
      message = 'Good Evening!';
    } else {
      message = 'Good Night!';
    }

    setGreeting(message);
  }, []);

  return (
     <div className="chart col greeting-box">
        <div> <h1>{greeting}</h1></div>
        <div>Time: <strong><Clock /></strong></div>
      </div>
  );
};

export default Home;