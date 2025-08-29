import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Menu from '@mui/material/Menu';
import MenuIcon from '@mui/icons-material/Menu';
import Container from '@mui/material/Container';
import Avatar from '@mui/material/Avatar';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Tooltip from '@mui/material/Tooltip';
import MenuItem from '@mui/material/MenuItem';
import AdbIcon from '@mui/icons-material/Adb';
import { useContext, useState, useEffect } from 'react';
import Alert from '@mui/material/Alert';
import Snackbar from '@mui/material/Snackbar';
// import Link from '@mui/material/Link';
import { useNavigate } from 'react-router-dom';


import Badge, { badgeClasses } from '@mui/material/Badge';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCartOutlined';
import { styled } from '@mui/material/styles';

import Drawer from '@mui/material/Drawer';

import RemoveCircleOutlinedIcon from '@mui/icons-material/RemoveCircleOutlined';
import AddCircleOutlinedIcon from '@mui/icons-material/AddCircleOutlined';

import { NumberOrder } from '../contexts/NumberOrder';
import { CartContexte } from '../contexts/CardContext';
import { SnackBarContext } from '../contexts/SnackBarContext';
import { DisableBtn } from '../contexts/DisableBtnContext';

import ConfirmOrder from './ConfirmOrder';
import { OpenConfirmContext } from '../contexts/OpenConfirmContext';

import '../Css/navbar.css'

/* Links and Profile */
const pages = ['Home', 'Tables', 'Menu', 'Contact'];
const settings = ['Profile', 'Account', 'Dashboard', 'Logout'];


const CartBadge = styled(Badge)`
  & .${badgeClasses.badge} {
    top: -12px;
    right: -6px;
  }
`;
/* End Links and Profile */

function NavBar() {

/* Links and Profile */
const navigate = useNavigate();

  function handleChangePage(page) {
    if (page === 'Home') {
      navigate("/");
    } else if (page === 'Tables') {
      navigate("/tables");
    } else if (page === 'Menu') {
      navigate("/Menu");
    } else if (page === 'Contact') {
      navigate("/contact");
    }
  }
  const [anchorElNav, setAnchorElNav] = useState(null);
  const [anchorElUser, setAnchorElUser] = useState(null);

  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
  };
  
  
  const handleOpenUserMenu = async (event) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };


/* End Links and Profile */

/* Right Pick (Drawer) */

  const [open, setOpen] = useState(false);
  const toggleDrawer = (newOpen) => () => {
    setOpen(newOpen);
  };

  useEffect(() => { 
        const storedCart = JSON.parse(localStorage.getItem('cart')) || [];
        setCart(storedCart);

        const storedNumberOrder = Number(localStorage.getItem('numberOrder')) || 0;
        setNumber(storedNumberOrder);

        const storedDisabledButtons = JSON.parse(localStorage.getItem('disabledButtons')) || [];
        setDisabledButtons(storedDisabledButtons);
    }, [])


  const { cart } = useContext(CartContexte);

const total = cart.reduce((acc, c) => {
  const prixNumber = parseInt(c.prix.replace(/\D/g, ""), 10);
  return acc + (c.quantity * prixNumber);
}, 0);

const [openA, setOpenA] = useState(false);
const { setOpenC } = useContext(OpenConfirmContext);
function handleOrder() { 
    setOpenA(true);
    console.log('Order placed');
    setOpen(false);
    setOpenC(true);
}

//   onClick={toggleDrawer(false)}
    const DrawerList = (
    <Box sx={{ width: 450 }} role="presentation" >
        <div className='right-pick-header'>
            <p>Your Orders</p>
        </div>
        {
            cart.map((m) => {
                return (
                    <div className='rigth-pick' key={m.id}>
                            <div className='right-pick-title'>
                                <p><span>{m.quantity}x</span> {m.name}</p>
                            </div>
                            <div className='right-pick-prix'>
                                <p>{m.prix} x 1</p>
                            </div>
                            <div className='right-pick-actions'>
                                <div>
                                    <RemoveCircleOutlinedIcon style={{cursor : 'pointer'}} onClick={() => decreaseQuantity(m.id)}/>
                                </div>
                                <div>
                                    <p style={{marginTop : '-6px'}}>{m.quantity}</p>
                                </div>
                                <div>
                                    <AddCircleOutlinedIcon style={{cursor : 'pointer'}}  onClick={() => increaseQuantity(m.id)}/>
                                </div>
                            </div>
                    </div> 
                )
            })
        }
        <div className='right-pick-total'>
            <p>{total} MAD</p>
        </div>
        <div className='right-pick-btn'>
            <button onClick={handleOrder}>Order Now</button>
        </div>
    </Box>
  );
/* End Right Pick (Drawer) */

/* Quantite Actions */
    const { setCart } = useContext(CartContexte);
    const { disabledButtons, setDisabledButtons } = useContext(DisableBtn);

function increaseQuantity(id) {
        setCart(prev =>
            prev.map(item =>
            item.id === id ? { ...item, quantity: item.quantity + 1 } : item
            )
        );
    }

function decreaseQuantity(id) {
    const item = cart.find(item => item.id === id);
    if (!item) return;

    if (item.quantity === 1) {
        // Remove item from cart
        const updatedCart = cart.filter(item => item.id !== id);
        setCart(updatedCart);
        localStorage.setItem('cart', JSON.stringify(updatedCart));

        // Remove disabled button for this item
        const updatedDisabled = disabledButtons.filter(buttonId => buttonId !== id);
        setDisabledButtons(updatedDisabled);
        localStorage.setItem('disabledButtons', JSON.stringify(updatedDisabled));

        // Decrease number and update localStorage
        let currentNumber = Number(localStorage.getItem('numberOrder')) || 0;
        if (currentNumber > 0) {
            currentNumber -= 1;
            localStorage.setItem('numberOrder', JSON.stringify(currentNumber));
            setNumber(currentNumber);
        }
    } else if (item.quantity > 1) {
        // Decrease quantity
        const updatedCart = cart.map(item =>
            item.id === id
                ? { ...item, quantity: item.quantity - 1 }
                : item
        );
        setCart(updatedCart);
        localStorage.setItem('cart', JSON.stringify(updatedCart));
    }
}

const {number, setNumber} = useContext(NumberOrder);
/* End Quantite Actions */

      // Snackbar state
    //   const [openS, setOpenS] = useState(false);
    const { openS, setOpenS, message, severity } = useContext(SnackBarContext);
    
      const handleCloses = (event, reason) => {
        if (reason === 'clickaway') {
          return;
        }
        setOpenS(false);
      };
      
    return (
        <div style={{position : 'fixed', width : '100%', zIndex : '10'}}>
            <AppBar position="static">
                <Container maxWidth="xl">
                    <Toolbar disableGutters>
                    <AdbIcon sx={{ display: { xs: 'none', md: 'flex' }, mr: 1 }} />
                    <Typography
                        variant="h6"
                        noWrap
                        component="a"
                        href="#app-bar-with-responsive-menu"
                        sx={{
                        mr: 2,
                        display: { xs: 'none', md: 'flex' },
                        fontFamily: 'monospace',
                        fontWeight: 700,
                        letterSpacing: '.3rem',
                        color: 'inherit',
                        textDecoration: 'none',
                        }}
                    >
                        LOGO
                    </Typography>

                    <Box sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none' } }}>
                        <IconButton
                        size="large"
                        aria-label="account of current user"
                        aria-controls="menu-appbar"
                        aria-haspopup="true"
                        onClick={handleOpenNavMenu}
                        color="inherit"
                        >
                            <MenuIcon />
                        </IconButton>
                        <Menu
                        id="menu-appbar"
                        anchorEl={anchorElNav}
                        anchorOrigin={{
                            vertical: 'bottom',
                            horizontal: 'left',
                        }}
                        keepMounted
                        transformOrigin={{
                            vertical: 'top',
                            horizontal: 'left',
                        }}
                        open={Boolean(anchorElNav)}
                        onClose={handleCloseNavMenu}
                        sx={{ display: { xs: 'block', md: 'none' } }}
                        >
                        {pages.map((page) => (
                            <MenuItem key={page} onClick={() => {handleCloseNavMenu(); handleChangePage(page);}}>
                                <Typography sx={{ textAlign: 'center' }}>{page}</Typography>
                            </MenuItem>
                        ))}
                        </Menu>
                    </Box>
                    <AdbIcon sx={{ display: { xs: 'flex', md: 'none' }, mr: 1 }} />
                    <Typography
                        variant="h5"
                        noWrap
                        component="a"
                        href="#app-bar-with-responsive-menu"
                        sx={{
                        mr: 2,
                        display: { xs: 'flex', md: 'none' },
                        flexGrow: 1,
                        fontFamily: 'monospace',
                        fontWeight: 700,
                        letterSpacing: '.3rem',
                        color: 'inherit',
                        textDecoration: 'none',
                        }}
                    >
                        LOGO
                    </Typography>
                    <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' } }}>
                        {pages.map((page) => (
                        <Button
                            key={page}
                            onClick={() => { handleCloseNavMenu(); handleChangePage(page); }}
                            sx={{ my: 2, color: 'white', display: 'block' }}
                        >
                            {page}
                        </Button>
                    ))}
                    </Box>
                    {/* Login User */}

                        <Box sx={{ flexGrow: 0 }}>
                            <Tooltip title="Open settings">
                                <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
                                    <Stack>
                                        <Avatar src="/broken-image.jpg" />
                                    </Stack>
                                </IconButton>
                            </Tooltip>
                            <Menu
                                sx={{ mt: '45px' }}
                                id="menu-appbar"
                                anchorEl={anchorElUser}
                                anchorOrigin={{
                                    vertical: 'top',
                                    horizontal: 'right',
                                }}
                                keepMounted
                                transformOrigin={{
                                    vertical: 'top',
                                    horizontal: 'right',
                                }}
                                open={Boolean(anchorElUser)}
                                onClose={handleCloseUserMenu}
                                >
                                {settings.map((setting) => (
                                    <MenuItem key={setting} onClick={handleCloseUserMenu}>
                                        <Typography sx={{ textAlign: 'center' }}>{setting}</Typography>
                                    </MenuItem>
                                ))}
                            </Menu>
                                <IconButton>
                                    <ShoppingCartIcon fontSize="small" onClick={toggleDrawer(true)} />
                                    <CartBadge badgeContent={number} color="error" overlap="circular" />
                                          <Drawer anchor="right" open={open} onClose={toggleDrawer(false)}>
                                            {DrawerList}
                                        </Drawer>
                                </IconButton>
                        </Box>
                    </Toolbar>
                </Container>
            </AppBar>
            {openA && <ConfirmOrder />}
            <Snackbar open={openS} autoHideDuration={6000} onClose={handleCloses}>
                <Alert
                onClose={handleCloses}
                severity={severity}
                variant="filled"
                sx={{ width: '100%' }}
                >
                {message}
                </Alert>
            </Snackbar>
        </div>
    )
}
export default NavBar;