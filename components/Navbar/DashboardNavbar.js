import { useState } from 'react';
import PropTypes from 'prop-types';
import { AppBar, Badge, Box, Hidden, IconButton, Toolbar } from '@material-ui/core';
import MenuIcon from '@material-ui/icons/Menu';
import NotificationsIcon from '@material-ui/icons/NotificationsOutlined';
import InputIcon from '@material-ui/icons/Input';
import ActiveLink from '../ActiveLink/ActiveLink'
import PolymerIcon from '@material-ui/icons/Polymer';
import useAuth from '../../repositories/useAuth';

const DashboardNavbar = ({ onMobileNavOpen, ...rest }) => {
  const { logOut } = useAuth()
  const [notifications] = useState([]);
  return (
    <AppBar
      elevation={0}
      {...rest}
    >
      <Toolbar className='bg-gray-800 flex-1 items-start text-2x1 font-bold'>
        <li>
          <ActiveLink activeClassName="active" href='/'>
            <a>
              <PolymerIcon />
              <span>Home</span>
            </a>
          </ActiveLink>
        </li>
        <Box sx={{ flexGrow: 1 }} />
        <Hidden >
          <IconButton color="inherit" size="large">
            <Badge
              badgeContent={notifications.length}
              color="primary"
              variant="dot"
            >
              <NotificationsIcon />
            </Badge>
          </IconButton>
          <IconButton color="inherit" size="large" onClick={() => logOut()}>
            <InputIcon />
          </IconButton>
        </Hidden>
        <Hidden lgUp>
          <IconButton color="inherit" onClick={onMobileNavOpen} size="large">
            <MenuIcon />
          </IconButton>
        </Hidden>
      </Toolbar>
    </AppBar>
  );
};

DashboardNavbar.propTypes = {
  onMobileNavOpen: PropTypes.func
};

export default DashboardNavbar;