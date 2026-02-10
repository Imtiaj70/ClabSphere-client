import React from 'react';
import Hero from './Hero';
import FeaturedClubs from './FeaturedClubs';
import HowItWork from './HowItWork';
import PopularCatagories from './PopularCatagories';
import UpcomingEvents from './UpcomingEvents';

const Home = () => {
  return (
    <div>
      <Hero></Hero>
      <FeaturedClubs></FeaturedClubs>
      <HowItWork></HowItWork>
      <PopularCatagories></PopularCatagories>
      <UpcomingEvents></UpcomingEvents>
    </div>
  );
};

export default Home;