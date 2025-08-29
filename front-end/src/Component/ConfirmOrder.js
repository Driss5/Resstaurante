import * as React from 'react';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Alert from '@mui/material/Alert';
import CheckIcon from '@mui/icons-material/Check';

import { OpenConfirmContext } from '../contexts/OpenConfirmContext';
import { useContext, useState } from 'react';
import { SnackBarContext } from '../contexts/SnackBarContext';
import { CartContexte } from '../contexts/CardContext';
import { NumberOrder } from '../contexts/NumberOrder';
import { DisableBtn } from '../contexts/DisableBtnContext';
import '../Css/confirm-order.css';

import axiosInstance from '../axios';

// const styles = {
//   headerP: { 
//    textAlign: 'center',
//     fontWeight: 'bold',
//     fontSize:' x-large',
//     textShadow: '0px 2px black', 
//     textDecoration: 'underline',
//     color: '#b71c1c',
//   },
  
// }
export default function ConfirmOrder() {

  const { openC, setOpenC } = useContext(OpenConfirmContext);

  const handleClose = () => {
    setOpenC(false);
  };

  console.log(openC);

  const { setOpenS, setMessage, setSeverity } = useContext(SnackBarContext);

  const [myForm, setMyForm] = useState({ 
    name: '',
    prenom: '',
    number: '',
    location: ''
  });

  const { cart, setCart } = useContext(CartContexte);
  const { setNumber } = useContext(NumberOrder);
  const { setDisabledButtons } = useContext(DisableBtn);


const handleConfirm = async (e) => {
      e.preventDefault();

    try {
      await axiosInstance.get('/sanctum/csrf-cookie'); // باش ناخدو CSRF token

      // جمع form + foods (cart)
      const payload = {
        ...myForm,
        foods: cart.map(item => ({
          nameFood: item.name,
          prix: parseInt(item.prix.replace(/\D/g, ""), 10),
          total: parseInt(item.prix.replace(/\D/g, ""), 10) * item.quantity,
          quantity: item.quantity,
        })),
        status: false, // default value
      };

      if (payload.name === '' || payload.prenom === '' || payload.number === '' || payload.location === '') {
        setSeverity('error');
        setMessage('All fields are required');
      } else if (cart.length === 0) {
        setSeverity('error');
        setMessage('Please add items to your cart');
      } else {
        await axiosInstance.post('/api/commande-info', payload);
        setMessage('Your order has been confirmed successfully!');
        setSeverity('success');
        
        localStorage.removeItem("cart");
        localStorage.removeItem("disabledButtons");
        localStorage.removeItem("numberOrder");
        setOpenC(false);
        setNumber(0);
        setCart([]);
        setDisabledButtons([]);
      }

      setOpenS(true);
      } catch (err) {
        console.log(err.response?.data || err.message);
      }
  };

  return (
     <React.Fragment>
      <Dialog
        open={openC}
        onClose={handleClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <div style={{ width: '500px', padding: '20px', height: '500px' }}>
          <div>
            <p className='headerP'>Hmida Resstaurante</p>
          </div>
          <div className='confirm-header'>
            <h2>Confirm Your Order</h2>
          </div>
          <div>
            <Box
              component="form"
              method="POST"
              sx={{ '& > :not(style)': { m: 1, width: '50ch' } }}
              noValidate
              autoComplete="off"
            >
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <TextField id="standard-basic" label="Name" name='name' value={myForm.name} onChange={(e) => {setMyForm({...myForm, name : e.target.value})}} variant="standard" />
                <TextField id="standard-basic" label="Prenom" name='prenom' value={myForm.prenom} onChange={(e) => {setMyForm({...myForm, prenom : e.target.value})}} variant="standard" />
              </div>
              <TextField id="standard-basic" label="Number" name='number' value={myForm.number} onChange={(e) => {setMyForm({...myForm, number : e.target.value})}} variant="standard" />
              <TextField id="standard-basic" label="Your Location" name='location' value={myForm.location} onChange={(e) => {setMyForm({...myForm, location : e.target.value})}} variant="standard" />
            </Box>
          </div>
          <div style={{width: '80%', marginTop : '15px'}}>
            <Alert icon={<CheckIcon fontSize="inherit" />} severity="success">
              Payment A Livraison
            </Alert>
          </div>
          <div style={{ display: 'flex', marginTop: '40px', marginRight : '46px', justifyContent: 'end' }}>
            <DialogActions>
              <Button onClick={handleClose} variant="contained" color='error'>Cancel Order</Button>
              <Button onClick={handleConfirm} variant="contained" type='submit'>Confirm Order</Button>
            </DialogActions>
          </div>
        </div>
      </Dialog>
    </React.Fragment>
  );
}
