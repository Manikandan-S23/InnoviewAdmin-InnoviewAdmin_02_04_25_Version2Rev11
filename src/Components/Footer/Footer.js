import { Input } from "@mantine/core";
import React from "react";
import "./Footer.css";
import { Link } from "react-router-dom";
import StickyFooter from "./StickyFooter";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import YouTubeIcon from "@mui/icons-material/YouTube";
import { Button } from "@mui/material";

const Footer = () => {
  return (
    <div className="footer-container">
      <div className="footer-wrapper">
        <div className=" footer-section subscribe w-full px-4 py-2 ">
          <div className="footer-titles">UPDATE</div>
          <p className="text-[#000000] mt-2 mb-2">
            Subscribe to newsletter & be the first to know about exclusive & new
            launches.
          </p>
          <input
            type="email"
            placeholder="email address"
            className="footer-input"
          />
          <Button
            variant="contained"
            sx={{
              mt: 2,
              px: 3,
              py: 1.5,
              fontSize: "1.25rem",
              backgroundColor: "#3A2E2E",
              color: "#FFF",
              borderRadius: "8px",
              "&:hover": {
                backgroundColor: "#2C2525", // Darker shade on hover
                transform: "scale(0.95)", // Scale effect on hover
                transition: "transform 0.3s ease-in-out",
              },
            }}
          >
            Subscribe
          </Button>
        </div>
        <span className="w-[1px] h-56 border-[1px] border-[#d3dce4] hidden sm:flex md:border-transparent md:hidden lg:hidden xl:hidden"></span>
        <div className="social-media-icons-container">
          <div className="footer-titles">CONNECT WITH US</div>
          <div className="social-media-icons">
            <Link
              className="social-link-tag"
              to="https://www.facebook.com/InnotratLabs"
              target="_blank"
            >
              <FacebookIcon sx={{ fontSize: 40, color: "#4267B2" }} /> Facebook
            </Link>
            <Link
              className="social-link-tag"
              to="https://www.instagram.com/innotrat.labs/"
              target="_blank"
            >
              <InstagramIcon sx={{ fontSize: 40, color: "#E1306C" }} />{" "}
              Instagram
            </Link>
            <Link
              className="social-link-tag"
              to="https://www.linkedin.com/company/innotrat-labs/"
              target="_blank"
            >
              <LinkedInIcon sx={{ fontSize: 40, color: "#0077B5" }} /> LinkedIn
            </Link>
            <Link
              className="social-link-tag"
              to="https://www.youtube.com/channel/UCZqSqrzbG0xudobdxRkMP3g"
              target="_blank"
            >
              <YouTubeIcon sx={{ fontSize: 40, color: "#FF0000" }} /> YouTube
            </Link>
          </div>
        </div>
        <span className="w-[1px] h-56 border-[1px] border-[#d3dce4] hidden sm:flex md:border-transparent md:hidden lg:hidden xl:hidden"></span>
        <div className=" footer-section">
          <div className="footer-titles">CUSTOMER SERVICE</div>
          <div className="text-[#000000] text-lg  ">My Account</div>
          <div className="text-[#000000] text-lg">Privacy Policy</div>
          <div className="text-[#000000] text-lg">Contact Us</div>
        </div>
        <span className="w-[1px] h-56 border-[1px] border-[#d3dce4] hidden sm:flex md:border-transparent md:hidden lg:hidden xl:hidden"></span>
        <div className="  footer-section">
          <div className="footer-titles">INFORMATION</div>
          <div className="text-[#000000] text-lg  ">About Us</div>
          <div className="text-[#000000] text-lg  ">Blogs</div>
          <div className="text-[#000000] text-lg  ">Location</div>
        </div>
      </div>

      <StickyFooter />
    </div>
  );
};

export default Footer;
