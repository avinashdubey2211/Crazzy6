import React from "react";
import BannerSlider from "../../Pages/BannerSlider/BannerSlider";
// import BrandList from "../../Pages/BrandList/BrandList";
import { SendOtpFn } from "../../Service/Login";
import BrandList from "../../Pages/ BrandList/ BrandList";
import BookAndMore from "../../Pages/Book&More/BookAndMore";
import MobileTablet from "../../Pages/MobileTablet/MobileTablet";
import TvElectronics from "../../Pages/TvElectronics/TvElectronics";
import BannerImg from "../../Pages/BannerImg/BannerImg";
import Banner from "../../Pages/Banner/Banner";
import Laptop from "../../Pages/LaptopAccessories/Laptop";
import Banner2 from "../../Pages/ Banner2/ Banner2";
import Computer from "../../Pages/ComputerPeripherals/Computer";
import Banner3 from "../../Pages/Banner3/Banner3";
import Technology from "../../Pages/SmartTechnology/Technology";
import Banner4 from "../../Pages/ Banner4/ Banner";
import Mobile from "../../Pages/MobileAccessories/Mobile";
import Banner5 from "../../Pages/Banner5/Banner5";
import Fooder from "../../Shared/Fooder/Fooder";
import Best_Selling from "../../Pages/DressMatrial/Best_Selling";
import Login1 from "../../Pages/Login1/Login1";
import Header4 from "../../Shared/Header4/header4"
import Cutton_Silk_Sarees from "../../Pages/Cutton_Silk_Sarees/Cutton_Silk_Sarees";
import Dupattas from "../../Pages/ Dupattas/ Dupattas";
import Dress from "../../Pages/Dress/Dress";
import SoftAiryComfortable from "../../Pages/SoftAiryComfortable/SoftAiryComfortable";
import EternalBanarasee from "../../Pages/EternalBanarasee/EternalBanarasee";
import DressMaterialUnder2500 from "../../Pages/ DressMaterialUnder2500/ DressMaterialUnder2500.jsx";
import NewArrivals from "../../Pages/NewArrivals/NewArrivals.jsx";
import SellingBanarsee from "../../Pages/BestSellingBanarsee/SellingBanarsee.jsx";
const Index = () => {
  return (
    <>
      <BannerSlider />
      <BrandList />
      {/* <SendOtpFn/> */}
      <BookAndMore />
      <MobileTablet />
      <BannerImg/>
      <TvElectronics />
      <Banner />
      <Laptop />
      <Banner2 />
      <Computer />
      <Banner3 />
      <Technology />
      <Banner4 />
      <Mobile />
      <Banner5 />
      <Fooder />
      <Best_Selling />
      <Cutton_Silk_Sarees/>
      <Login1 />
      <Header4 />
      <Dupattas />
      <Dress />
      <SoftAiryComfortable />
      <EternalBanarasee />
      <DressMaterialUnder2500 />
      <NewArrivals />
      <SellingBanarsee/>
      
    </>
  );
};

export default Index;
