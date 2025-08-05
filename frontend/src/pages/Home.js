import React from 'react'
import CategoryList from '../components/CategoryList'
import BannerProduct from '../components/BannerProduct'
import HorizontalCardProduct from '../components/HorizontalCardProduct'
import VerticalCardProduct from '../components/VerticalCardProduct'

const Home = () => {
  return (
    <div>
      <CategoryList/>
      <BannerProduct/>


      <HorizontalCardProduct category={"premimum"} heading={"premimum"}/>

      <VerticalCardProduct category={"collab"} heading={"collab"}/>

      {/* <HorizontalCardProduct category={"most-selling"} heading={"most-selling"}/> */}


      <VerticalCardProduct category={"Fresh"} heading={"Fresh"}/>
      <VerticalCardProduct category={"Aquatic"} heading={"Aquatic"}/>
      <VerticalCardProduct category={"Spicy"} heading={"Spicy"}/>
      <VerticalCardProduct category={"Amber"} heading={"Amber"}/>
      <VerticalCardProduct category={"Woody"} heading={"Woody"}/>
      <VerticalCardProduct category={"Fruity"} heading={"Fruity"}/>
      <VerticalCardProduct category={"Floral"} heading={"Floral"}/>
      <VerticalCardProduct category={"Leather"} heading={"Leather"}/>
      {/* <VerticalCardProduct category={"collab"} heading={"collab"}/> */}
    </div>
  )
}

export default Home