import React from "react";
import Header from "../Component/header";
import Hero from "../Component/heroSelection";
import image from "../images/tree.png";
import Image from "../images/doctor.jpeg";
import Button from "../Component/button";
import Body from "../Component/body";
import image2 from "../images/images 1.jpeg";
import image3 from "../images/images 2.jpeg";
import Input from "../Component/input";
import { Link } from "react-router-dom";
import image4 from "../images/images.png";
export default function Homepage() {
  return (
    <div className="header">
      <div className="logo1">
        <img className="logo" src={image} alt="logo" />
        <Header headText="visito" />
      </div>

      <div className="head">
        <Link to="/">home</Link>
        <Link to="/">Find Doctor</Link>
        <Link to="/">About Us</Link>
        <Link to="/">Contact Us</Link>
        <Link to="/">Find Doctor</Link>

        {/* <Header  headText='Contact Us'/> */}
        <Button btnText="Resgister" />
      </div>

      <div className="top">
        <Hero />
        <img className="doc" src={Image} alt="doctormage" />
        <div>
          <div className="input">
            <h5>Find your Doctor</h5>

            <div style={{ display: "flex" }}>
              <Input
                className="input2"
                placeholder_text={"your city"}
                input_type="text"
              />
              <Input
                className="input2"
                placeholder_text={"circle"}
                input_type="text"
              />
              <Input
                className="input2"
                placeholder_text={"category"}
                input_type="text"
              />
              <img className="search" src={image4} alt="search" />
            </div>
          </div>
        </div>
      </div>

      <div>
        <Body bodytext="find top specialist doctor here" />
        <div className="display">
          <div className="component">
            <Header headText="cardiovascular" />
            <img className="heart" src={image3} alt="heart" />
            <img className="sick" src={image2} alt="sickchild" />
          </div>
          <div className="component">
            <Header headText="orthopedist" />
            <img className="heart" src={image3} alt="heart" />
            <img className="sick" src={image2} alt="sickchild" />
          </div>
          <div className="component">
            <Header headText="pulmonologist" />
            <img className="heart" src={image3} alt="heart" />
            <img className="sick" src={image2} alt="sickchild" />
          </div>
          <div className="component">
            <Header headText="internist" />
            <img className="heart" src={image3} alt="heart" />
            <img className="sick" src={image2} alt="sickchild" />
          </div>
        </div>
      </div>
      
    </div>
  );
}
