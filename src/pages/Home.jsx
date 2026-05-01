import React from 'react'
import ExclusiveOffers from '../components/ExclusiveOffers'
import FeaturedDestination from '../components/FeaturedDestination'
import Hero from '../components/Hero'
import NewsLetter from '../components/NewsLetter'
import Testimonail from '../components/Testimonail'

const Home = () => {
  return (
    <>
      <Hero></Hero>
      <FeaturedDestination></FeaturedDestination>
      <ExclusiveOffers></ExclusiveOffers>
      <Testimonail></Testimonail>
      <NewsLetter></NewsLetter>
      
    </>
  )
}

export default Home
