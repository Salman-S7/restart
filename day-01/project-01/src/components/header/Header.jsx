import { Link, NavLink } from "react-router-dom";
import "./header.css";
import { MdKeyboardArrowDown } from "react-icons/md";
import { HiArrowTrendingUp } from "react-icons/hi2";
import { RiGeminiLine } from "react-icons/ri";
import { useState } from "react";

const Header = () => {
  const [isOptionOpen, setIsOptionOpen] = useState(false);
  return (
    <header>
      <div className="header-left">
        <button
          className={`mobile-option ${isOptionOpen ? "" : "open"} `}
          onClick={() => setIsOptionOpen((prev) => !prev)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
        <Link to="/">
          <img src="/logo.svg" alt="Dribble logo" />
        </Link>
        <ul>
          <li>
            <NavLink to={""}>Explore</NavLink>
            <MdKeyboardArrowDown />
            <div className="explore-options">
              <ul>
                <li>
                  <HiArrowTrendingUp />
                  <Link to={""}>Popular</Link>
                </li>

                <li className="header-popular-link">
                  <RiGeminiLine />
                  <Link to={""}>New and Noteworthy</Link>
                </li>
              </ul>
              <ul className="explore-options-more-links">
                <li>
                  <Link to="">Product Design</Link>
                </li>
                <li>
                  <Link to="">Product Design</Link>
                </li>
                <li>
                  <Link to="">Product Design</Link>
                </li>
                <li>
                  <Link to="">Product Design</Link>
                </li>
                <li>
                  <Link to="">Product Design</Link>
                </li>
              </ul>
            </div>
          </li>

          <li>
            <NavLink to={""}>Find Talent</NavLink>
            <MdKeyboardArrowDown />
            <div className="explore-options">
              <ul>
                <li>
                  <HiArrowTrendingUp />
                  <Link to={""}>Popular</Link>
                </li>

                <li className="header-popular-link">
                  <RiGeminiLine />
                  <Link to={""}>New and Noteworthy</Link>
                </li>
              </ul>
              <ul className="explore-options-more-links">
                <li>
                  <Link to="">Product Design</Link>
                </li>
                <li>
                  <Link to="">Product Design</Link>
                </li>
                <li>
                  <Link to="">Product Design</Link>
                </li>
                <li>
                  <Link to="">Product Design</Link>
                </li>
                <li>
                  <Link to="">Product Design</Link>
                </li>
              </ul>
            </div>
          </li>

          <li>
            <NavLink to={""}>Get Hired</NavLink>
            <MdKeyboardArrowDown />
            <div className="explore-options">
              <ul>
                <li>
                  <HiArrowTrendingUp />
                  <Link to={""}>Popular</Link>
                </li>

                <li className="header-popular-link">
                  <RiGeminiLine />
                  <Link to={""}>New and Noteworthy</Link>
                </li>
              </ul>
              <ul className="explore-options-more-links">
                <li>
                  <Link to="">Product Design</Link>
                </li>
                <li>
                  <Link to="">Product Design</Link>
                </li>
                <li>
                  <Link to="">Product Design</Link>
                </li>
                <li>
                  <Link to="">Product Design</Link>
                </li>
                <li>
                  <Link to="">Product Design</Link>
                </li>
              </ul>
            </div>
          </li>

          <li>
            <NavLink to={""}>Blog</NavLink>
            {/* <MdKeyboardArrowDown /> */}
          </li>
        </ul>
      </div>

      <div className="header-right">
        <Link to={""}>Sign up</Link>
        <Link to={""}>Log in</Link>
      </div>
    </header>
  );
};

export default Header;
