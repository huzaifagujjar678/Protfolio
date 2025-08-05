import {
  Box,
  styled,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import { Link, useLocation } from "react-router-dom";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import { useState } from "react";

// Container
const NavCont = styled(Box)`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 14px 50px;
  color: white;
  background-color: transparent;

  @media (max-width: 768px) {
    padding: 14px 20px;
  }
`;

// Logo / Name
const Name = styled(Box)`
  font-size: 26px;
  font-weight: bold;
  font-family: "Bebas Neue", sans-serif;
  letter-spacing: 1px;
`;

// Nav list for desktop
const NavList = styled(Box)`
  display: flex;
  gap: 24px;

  @media (max-width: 768px) {
    display: none;
  }
`;

// Styled Nav link (desktop)
const NavItem = styled(Link)(({ selected }) => ({
  fontSize: "14px",
  fontFamily: "sans-serif",
  color: "white",
  textDecoration: "none",
  position: "relative",
  paddingBottom: "2px",
  transition: "color 0.2s ease-in-out",

  "&:hover": {
    color: "#d3e97a",
  },

  ...(selected && {
    borderBottom: "2px solid #d3e97a",
  }),
}));

// Hamburger icon
const MobileMenuIcon = styled(IconButton)`
  display: none;
  color: white;

  @media (max-width: 768px) {
    display: block;
  }
`;

// Drawer link styles (mobile)
const DrawerLink = styled(Link)(({ selected }) => ({
  fontSize: "17px",
  color: selected ? "#d3e97a" : "#c7c7c7",
  fontFamily: "sans-serif",
  textDecoration: "none",
  width: "100%",
  display: "block",
  padding: "10px 0",
  borderBottom: selected ? "1px solid #d3e97a" : "none",

  "&:hover": {
    color: "#d3e97a",
  },
}));

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const currentPath = location.pathname;

  return (
    <>
      <NavCont>
        <Name>ALI HUZAIFA</Name>
        <NavList>
          <NavItem to="/" selected={currentPath === "/"}>Home</NavItem>
          <NavItem to="/about" selected={currentPath === "/about"}>About</NavItem>
          <NavItem to="/project" selected={currentPath === "/project"}>Project</NavItem>
        </NavList>

        <MobileMenuIcon onClick={() => setOpen(true)}>
          <MenuIcon />
        </MobileMenuIcon>
      </NavCont>

      {/* Mobile Drawer Menu */}
      <Drawer
        anchor="left"
        open={open}
        onClose={() => setOpen(false)}
        sx={{
          "& .MuiDrawer-paper": {
            backgroundColor: "#0A0A0A",
            color: "#C7C7C7",
            width: 250,
            padding: "20px",
            borderRight: "1px solid #1f1f1f",
          },
        }}
      >
        {/* Drawer content */}
        <Box display="flex" justifyContent="flex-end">
          <IconButton onClick={() => setOpen(false)} sx={{ color: "#C7C7C7" }}>
            <CloseIcon />
          </IconButton>
        </Box>

        <List>
          <ListItem disablePadding>
            <DrawerLink to="/" selected={currentPath === "/"} onClick={() => setOpen(false)}>
              <ListItemText primary="Home" />
            </DrawerLink>
          </ListItem>

          <ListItem disablePadding>
            <DrawerLink to="/about" selected={currentPath === "/about"} onClick={() => setOpen(false)}>
              <ListItemText primary="About" />
            </DrawerLink>
          </ListItem>

          <ListItem disablePadding>
            <DrawerLink to="/project" selected={currentPath === "/project"} onClick={() => setOpen(false)}>
              <ListItemText primary="Project" />
            </DrawerLink>
          </ListItem>
        </List>
      </Drawer>
    </>
  );
}
