import Footer from "@/components/footer/Footer";
import FooterBrand from "@/components/footer/FooterBrand";
import About from "@/components/home/About";
import Browse from "@/components/home/Browse";
import Fiction from "@/components/home/fiction/Fiction";
import BookShowcase from "@/components/home/hero/BookShowcase";
import NewBooks from "@/components/home/newbooks/NewBooks";
import Nonfiction from "@/components/home/nonfiction/Nonfiction";
import RotedBook from "@/components/home/rotedbook/RotedBook";
import React from "react";

const Home = () => {
  return (
    <div>
      <BookShowcase />
      <Browse />
      <Fiction />
      <Nonfiction/>
      <RotedBook/>
      <NewBooks/>
      <About/>
      <Footer/>
      <FooterBrand/>
    </div>
  );
};

export default Home;
