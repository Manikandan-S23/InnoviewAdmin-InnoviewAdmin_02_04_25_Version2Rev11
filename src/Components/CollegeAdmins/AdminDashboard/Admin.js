// import React, { useState } from "react";
// import { Sidebar, Menu, MenuItem } from "react-pro-sidebar";
// import "./Admin.css";
// import AdminDashboardContent from "../CandidateTable/CandidateTable";
// import JobSection from "../JobSection/JobSection";
// import UsersType from "../Users/UsersType";
// import PostedInterships from "../InternSection/PostedInternShips";
// import RejectedJob from "../../RejectedJobs/Rejectedjob";
// import AdvertismentDashboard from "../../advertisment/advertismentDashboard/AdvertisementDashboard";

// function AdminDashboard() {
//   const [activeTab, setActiveTab] = useState("dashboard"); // Single state to manage active tab

//   const handleTabClick = (tab) => {
//     setActiveTab(tab); // Set activeTab based on the clicked menu item
//   };
//   // Render content based on activeTab using a switch-case
//   const renderContent = () => {
//     switch (activeTab) {
//       case "dashboard":
//         return (
//           <div className="candidate-table">
//             <AdminDashboardContent />
//           </div>
//         );

//       case "jobs":
//         return (
//           <div className="candidate-post-lists">
//             <JobSection />
//           </div>
//         );

//       case "interns":
//         return <PostedInterships />;

//       case "users":
//         return <UsersType />;

//       case "rejected":
//         return <RejectedJob />;

//       case "advertisement":
//         return <AdvertismentDashboard />;

//       default:
//         return <div>Page Not Found</div>;
//     }
//   };

//   return (
//     <>
//       <div className="admin-dashboard-wrapper">
//         <div className="side-bar-wrapper-admin-dashboard">
//           <Sidebar>
//             <Menu
//               menuItemStyles={{
//                 button: ({ active }) => ({
//                   backgroundColor: active ? "#13395e" : "transparent", // Active tab background color
//                   color: active ? "#b6c8d9" : "#000", // Active tab text color
//                   "&:hover": {
//                     backgroundColor: "#1a456a", // Hover background color
//                     color: "#fff", // Hover text color
//                   },
//                 }),
//               }}
//             >
//               <MenuItem
//                 onClick={() => handleTabClick("dashboard")}
//                 active={activeTab === "dashboard"} // Dynamically add active prop
//               >
//                 Dashboard
//               </MenuItem>
//               <MenuItem
//                 onClick={() => handleTabClick("users")}
//                 active={activeTab === "users"}
//               >
//                 Users
//               </MenuItem>
//               <MenuItem
//                 onClick={() => handleTabClick("jobs")}
//                 active={activeTab === "jobs"}
//               >
//                 Posted Jobs
//               </MenuItem>
//               <MenuItem
//                 onClick={() => handleTabClick("interns")}
//                 active={activeTab === "interns"}
//               >
//                 Posted Internships
//               </MenuItem>
//               <MenuItem
//                 onClick={() => handleTabClick("rejected")}
//                 active={activeTab === "rejected"}
//               >
//                 Rejected Posts
//               </MenuItem>

//               <MenuItem
//                 onClick={() => handleTabClick("advertisement")}
//                 active={activeTab === "advertisement"}
//               >
//                 Posted Ads
//               </MenuItem>
//             </Menu>
//           </Sidebar>
//         </div>
//         <div className="admin-dashboard-conent-wrapper">{renderContent()}</div>
//       </div>
//     </>
//   );
// }

// export default AdminDashboard;

import React, { useState } from "react";
import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Paper,
  Avatar,
  Chip,
  Divider,
  IconButton,
  useTheme,
  alpha,
  AppBar,
  Toolbar,
  Badge,
} from "@mui/material";
import {
  Dashboard,
  People,
  Work,
  School,
  Block,
  Campaign,
  AdminPanelSettings,
  Menu,
  Notifications,
  Search,
  Settings,
} from "@mui/icons-material";
import AdminDashboardContent from "../CandidateTable/CandidateTable";
import JobSection from "../JobSection/JobSection";
import UsersType from "../Users/UsersType";
import PostedInterships from "../InternSection/PostedInternShips";
import RejectedJob from "../../RejectedJobs/Rejectedjob";
import AdvertismentDashboard from "../../advertisment/advertismentDashboard/AdvertisementDashboard";

const drawerWidth = 280;

function AdminDashboard() {
  const theme = useTheme();
  const [activeTab, setActiveTab] = useState("dashboard");
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleTabClick = (tab) => {
    setActiveTab(tab);
    setMobileOpen(false); // Close mobile drawer after selection
  };

  // Navigation items configuration
  const navigationItems = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: Dashboard,
      color: "#1976d2",
      badge: null,
    },
    {
      id: "users",
      label: "Users Management",
      icon: People,
      color: "#2e7d32",
      badge: "",
    },
    {
      id: "jobs",
      label: "Posted Jobs",
      icon: Work,
      color: "#ed6c02",
      badge: "",
    },
    {
      id: "interns",
      label: "Posted Internships",
      icon: School,
      color: "#9c27b0",
      badge: "",
    },
    {
      id: "rejected",
      label: "Rejected Posts",
      icon: Block,
      color: "#d32f2f",
      badge: "",
    },
    {
      id: "advertisement",
      label: "Posted Ads",
      icon: Campaign,
      color: "#f57c00",
      badge: "",
    },
  ];

  // Render content based on activeTab
  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <AdminDashboardContent />;
      case "jobs":
        return <JobSection />;
      case "interns":
        return <PostedInterships />;
      case "users":
        return <UsersType />;
      case "rejected":
        return <RejectedJob />;
      case "advertisement":
        return <AdvertismentDashboard />;
      default:
        return (
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              height: "50vh",
              flexDirection: "column",
            }}
          >
            <Typography variant="h4" color="text.secondary" gutterBottom>
              404
            </Typography>
            <Typography variant="h6" color="text.secondary">
              Page Not Found
            </Typography>
          </Box>
        );
    }
  };

  // Custom navigation item component
  const NavItem = ({ item, isActive }) => {
    const IconComponent = item.icon;

    return (
      <ListItem disablePadding sx={{ mb: 0.5 }}>
        <ListItemButton
          onClick={() => handleTabClick(item.id)}
          sx={{
            borderRadius: 2,
            mx: 2,
            mb: 0.5,
            minHeight: 48,
            backgroundColor: isActive ? alpha(item.color, 0.12) : "transparent",
            color: isActive ? item.color : theme.palette.text.primary,
            border: isActive
              ? `1px solid ${alpha(item.color, 0.2)}`
              : "1px solid transparent",
            "&:hover": {
              backgroundColor: isActive
                ? alpha(item.color, 0.16)
                : alpha(item.color, 0.04),
              borderColor: alpha(item.color, 0.2),
            },
            transition: theme.transitions.create(
              ["background-color", "color", "border-color"],
              {
                duration: theme.transitions.duration.short,
              }
            ),
          }}
        >
          <ListItemIcon
            sx={{
              minWidth: 44,
              color: "inherit",
            }}
          >
            <IconComponent />
          </ListItemIcon>
          <ListItemText
            primary={item.label}
            primaryTypographyProps={{
              fontSize: 14,
              fontWeight: isActive ? 600 : 500,
            }}
          />
          {item.badge && (
            <Chip
              label={item.badge}
              size="small"
              sx={{
                height: 20,
                fontSize: 11,
                fontWeight: 600,
                backgroundColor: alpha(item.color, 0.1),
                color: item.color,
                border: `1px solid ${alpha(item.color, 0.2)}`,
              }}
            />
          )}
        </ListItemButton>
      </ListItem>
    );
  };

  // Admin profile section
  const AdminProfile = () => (
    <Paper
      elevation={0}
      sx={{
        p: 3,
        m: 2,
        mb: 2,
        backgroundColor: alpha(theme.palette.primary.main, 0.04),
        borderRadius: 3,
        border: `1px solid ${alpha(theme.palette.primary.main, 0.08)}`,
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
        <Avatar
          sx={{
            width: 56,
            height: 56,
            mr: 2,
            backgroundColor: theme.palette.primary.main,
            border: `2px solid ${alpha(theme.palette.primary.main, 0.2)}`,
          }}
        >
          <AdminPanelSettings fontSize="large" />
        </Avatar>
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography
            variant="subtitle1"
            fontWeight={700}
            sx={{ color: theme.palette.text.primary, mb: 0.5 }}
          >
            Admin Panel
          </Typography>
          <Typography variant="caption" color="text.secondary">
            System Administrator
          </Typography>
          <Box sx={{ mt: 1 }}>
            <Chip
              label="Super Admin"
              size="small"
              variant="outlined"
              sx={{
                height: 20,
                fontSize: 10,
                fontWeight: 600,
                borderColor: theme.palette.primary.main,
                color: theme.palette.primary.main,
              }}
            />
          </Box>
        </Box>
      </Box>
    </Paper>
  );

  // Drawer content
  const drawer = (
    <Box sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
      {/* Admin Profile Section */}
      <AdminProfile />

      {/* Navigation Section */}
      <Box sx={{ flex: 1, overflow: "auto" }}>
        <Typography
          variant="overline"
          sx={{
            px: 3,
            py: 1,
            color: theme.palette.text.secondary,
            fontWeight: 700,
            letterSpacing: 1.5,
          }}
        >
          Admin Controls
        </Typography>

        <List disablePadding sx={{ px: 0 }}>
          {navigationItems.map((item) => (
            <NavItem
              key={item.id}
              item={item}
              isActive={activeTab === item.id}
            />
          ))}
        </List>
      </Box>

      {/* Bottom Section */}
      <Box sx={{ mt: "auto", p: 2 }}>
        <Divider sx={{ mb: 2 }} />
        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
          <IconButton size="small" color="primary">
            <Settings />
          </IconButton>
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ alignSelf: "center" }}
          >
            v2.1.0
          </Typography>
        </Box>
      </Box>
    </Box>
  );

  // Get current page info for header
  const currentPage = navigationItems.find((item) => item.id === activeTab);

  return (
    <Box sx={{ display: "flex", minHeight: "90vh" }}>
      {/* Top App Bar for Mobile */}
      <AppBar
        position="fixed"
        sx={{
          display: { sm: "none" },
          width: "100%",
          zIndex: theme.zIndex.drawer + 1,
          backgroundColor: theme.palette.background.paper,
          color: theme.palette.text.primary,
          boxShadow: `0 1px 3px ${alpha(theme.palette.common.black, 0.12)}`,
          borderBottom: `1px solid ${theme.palette.divider}`,
        }}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
          >
            <Menu />
          </IconButton>
          <Box sx={{ display: "flex", alignItems: "center", ml: 1 }}>
            {currentPage && (
              <>
                <currentPage.icon sx={{ mr: 1, color: currentPage.color }} />
                <Typography variant="h6" noWrap fontWeight={600}>
                  {currentPage.label}
                </Typography>
              </>
            )}
          </Box>
          <Box sx={{ flexGrow: 1 }} />
          <IconButton color="inherit">
            <Badge badgeContent={4} color="error">
              <Notifications />
            </Badge>
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* Desktop Drawer */}
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: "none", sm: "block" },
          width: drawerWidth,
          // marginTop: "25%",
          flexShrink: 0,
          [`& .MuiDrawer-paper`]: {
            width: drawerWidth,
            boxSizing: "border-box",
            border: "none",
            backgroundColor: theme.palette.background.default,
            borderRight: `1px solid ${theme.palette.divider}`,
            marginTop: "6%",
          },
        }}
        open
      >
        {drawer}
      </Drawer>

      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{
          keepMounted: true,
        }}
        sx={{
          display: { xs: "block", sm: "none" },
          [`& .MuiDrawer-paper`]: {
            width: drawerWidth,
            boxSizing: "border-box",
          },
        }}
      >
        {drawer}
      </Drawer>

      {/* Main Content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          backgroundColor: theme.palette.background.default,
          minHeight: "100vh",
          mt: { xs: 7, sm: 0 }, // Account for mobile app bar
        }}
      >
        {/* Desktop Header */}
        <Paper
          elevation={0}
          sx={{
            display: { xs: "none", sm: "block" },
            p: 3,
            m: 3,
            mb: 2,
            borderRadius: 2,
            border: `1px solid ${theme.palette.divider}`,
            backgroundColor: theme.palette.background.paper,
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center" }}>
              {currentPage && (
                <>
                  <Box
                    sx={{
                      p: 1.5,
                      borderRadius: 2,
                      backgroundColor: alpha(currentPage.color, 0.1),
                      mr: 2,
                    }}
                  >
                    <currentPage.icon sx={{ color: currentPage.color }} />
                  </Box>
                  <Box>
                    <Typography variant="h5" fontWeight={700} gutterBottom>
                      {currentPage.label}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      Manage and monitor your {currentPage.label.toLowerCase()}
                    </Typography>
                  </Box>
                </>
              )}
            </Box>
            {/* <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <IconButton>
                <Search />
              </IconButton>
              <IconButton>
                <Badge badgeContent={4} color="error">
                  <Notifications />
                </Badge>
              </IconButton>
            </Box> */}
          </Box>
        </Paper>

        {/* Page Content */}
        <Box sx={{ p: 3, pt: { xs: 2, sm: 1 } }}>{renderContent()}</Box>
      </Box>
    </Box>
  );
}

export default AdminDashboard;
