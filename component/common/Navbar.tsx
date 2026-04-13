"use client";
import Image from "next/image";
import logo from "@/public/logo.png";
import { AppBar, Toolbar, Box, Button, Container, Drawer } from "@mui/material";
import List from "@mui/material/List";
import Divider from "@mui/material/Divider";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import InboxIcon from "@mui/icons-material/MoveToInbox";
import MailIcon from "@mui/icons-material/Mail";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { useState } from "react";
import MenuIcon from "@mui/icons-material/Menu";
import HomeIcon from "@mui/icons-material/Home";
import CallIcon from "@mui/icons-material/Call";
import LocalOfferIcon from "@mui/icons-material/LocalOffer";
import SchoolIcon from "@mui/icons-material/School";
import GroupsIcon from "@mui/icons-material/Groups";
export default function Navbar() {
  const [open, setOpen] = useState<boolean>(false);
  const toggleDrawer = (newOpen: boolean) => () => {
    setOpen(newOpen);
  };

  const listcontent = [
    {
      text: "Home",
      icon: <HomeIcon />,
    },
    {
      text: "Courses",
      icon: <SchoolIcon />,
    },
    {
      text: "About Us",
      icon: <GroupsIcon />,
    },
    {
      text: "Pricing",
      icon: <LocalOfferIcon />,
    },
    {
      text: "Contact",
      icon: <CallIcon />,
    },
  ];

  const DrawerList = (
    <Box sx={{ width: 250 }} role="presentation" onClick={toggleDrawer(false)}>
      <List>
        {listcontent.map((list, index) => (
          <ListItem key={list.text} disablePadding>
            <ListItemButton>
              <ListItemIcon>{list.icon}</ListItemIcon>
              <ListItemText primary={list.text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );
  return (
    <>
      <AppBar
        position="fixed"
        sx={{
          bgcolor: "#F7F7F8",
          boxShadow: 0,
          px: {
            sm: 3,
            // md: 4,
          },
          pt: 2,
          color: "#262626",
          width: "100%",
        }}
      >
        {/* Top Bar */}
        <Box
          sx={{
            bgcolor: "#FF9500",
            color: "#fff",
            textAlign: "center",
            py: 1,
            fontSize: {
              xs: "12px",
              sm: "14px",
              md: "16px",
              lg: "18px",
            },
            fontWeight: 500,
            borderRadius: "10px",
            rowGap: "23px",
          }}
        >
          Free Courses 🔥 Sale Ends Soon, Get It Now
          <ArrowForwardIcon
            sx={{ fontSize: 16, ml: 1, verticalAlign: "middle" }}
          />
        </Box>

        <Container maxWidth="xl">
          <Toolbar
            disableGutters
            sx={{
              justifyContent: "space-between",
              minHeight: 70,
            }}
          >
            {/* Left */}
            <Box sx={{ display: "flex", alignItems: "center",  gap:3}}>
              <Box
                sx={{
                  bgcolor: "#FF9500",
                  p: 1,
                  borderRadius: 1,
                  display: "flex",
                }}
              >
                <Image src={logo} alt="logo" width={30} height={30} />
              </Box>

              <Box sx={{ gap: 3, display: { xs: "none", md: "flex" } }}>
                <Button color="inherit">Home</Button>
                <Button color="inherit">Courses</Button>
                <Button color="inherit">About Us</Button>
                <Button color="inherit">Pricing</Button>
                <Button color="inherit">Contact</Button>
              </Box>
            </Box>

            {/* Right */}
            <Box sx={{ display: "flex", alignItems: "center", gap: {
              xs:1 , md:2
            } , }}>
              <Button color="inherit" size="small" >Sign Up</Button>
              <Button
                variant="contained"
                sx={{
                  bgcolor: "#FF9500",
                  "&:hover": { bgcolor: "#d97706" },
                }}
              >
                Login
              </Button>
              <Button
                sx={{
                  display: {
                    sm: "block",
                    md: "none",
                  },
                  color: "black",
                }}
                onClick={toggleDrawer(true)}
              >
                <MenuIcon />
              </Button>
              <Drawer open={open} onClose={toggleDrawer(false)}>
                {DrawerList}
              </Drawer>
            </Box>
          </Toolbar>
        </Container>
      </AppBar>

      <Toolbar />
    </>
  );
}
