import React, { useState } from "react";
import scss from "./header.module.scss";
import { CiHeart } from "react-icons/ci";
import { PiShoppingCartLight } from "react-icons/pi";
import { nav } from "../../../constants/common";
import { Link, useLocation } from "react-router-dom";
import {
  Avatar,
  IconButton,
  Menu,
  MenuItem,
  Tooltip,
  Typography,
} from "@mui/material";
import { useProduct } from "../../../context/ProductContext";
import { CiLogout } from "react-icons/ci";
import { MdOutlineAdminPanelSettings } from "react-icons/md";
import { CiUser } from "react-icons/ci";
import { PiShoppingBagOpenDuotone } from "react-icons/pi";

const pages = ["Products", "Pricing", "Blog"];
const settings = ["Profile", "Account", "Dashboard", "Logout"];

const Header = () => {
  const location = useLocation();
  const { user, logout } = useProduct();
  const [anchorElUser, setAnchorElUser] = useState(null);

  const handleOpenUserMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  return (
    <div className={scss.MainContainer}>
      <div className={scss.headerTop}>
        <div className={scss.headerText}>
          <p>
            Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!
          </p>
          <a href="#">ShopNow</a>
        </div>
        <div className={scss.language}>
          <p>English</p>
          <input type="checkbox" name="" id="" />
        </div>
      </div>
      <div className="container">
        <div className={scss.header}>
          <h3>Exclusive</h3>
          <nav className={scss.nav}>
            {nav.map((item, index) => (
              <Link key={index} to={item.link}>
                {item.name}
              </Link>
            ))}
          </nav>
          <div style={{ position: "relative" }} className={scss.haederIcons}>
            <input type="text" placeholder="What are you looking for?" />
            {location.pathname === "/sign-up" ||
            location.pathname === "/login" ? (
              <></>
            ) : (
              <>
                <CiHeart style={{ fontSize: "32px" }} />
                <PiShoppingCartLight style={{ fontSize: "32px" }} />
                {user ? (
                  user.email === "bajel8844@gmail.com" ? (
                    <Link to="/admin">
                      <MdOutlineAdminPanelSettings
                        style={{ fontSize: "32px", color: "#000" }}
                      />
                    </Link>
                  ) : (
                    ""
                  )
                ) : (
                  ""
                )}
              </>
            )}
            {user ? (
              <>
                <Tooltip title={user.displayName}>
                  <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
                    <Avatar alt={user.displayName} src={user.photoURL} />
                  </IconButton>
                </Tooltip>
                <Menu
                  className={scss.menu}
                  sx={{ mt: "45px" }}
                  id="menu-appbar"
                  anchorEl={anchorElUser}
                  anchorOrigin={{
                    vertical: "top",
                    horizontal: "right",
                  }}
                  keepMounted
                  transformOrigin={{
                    vertical: "top",
                    horizontal: "right",
                  }}
                  open={Boolean(anchorElUser)}
                  onClose={handleCloseUserMenu}
                >
                  <MenuItem
                    className={scss.menuItem}
                    onClick={handleCloseUserMenu}
                  >
                    <Typography
                      className={scss.typography}
                      onClick={() => logout()}
                      sx={{ textAlign: "center" }}
                    >
                      <CiLogout className={scss.logout} />
                      Logout
                    </Typography>
                  </MenuItem>
                </Menu>
              </>
            ) : (
              ""
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;
