import { useState } from 'react';
import axios from '../axios';
import '../Css/register.css'
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import FacebookRoundedIcon from '@mui/icons-material/FacebookRounded';
import { Link } from 'react-router-dom';
import { useNavigate } from "react-router-dom";

const Contuct = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');

  const navigate = useNavigate();


  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
        await axios.get('/sanctum/csrf-cookie'); // CSRF token
        const res = await axios.post('/api/contact', { name, email, phone, message});
        navigate("/");
        alert(res.data.message);
    } catch (err) {
        console.log(err.response.data);
        alert(err.response.data.message || 'Error');
    }
  };

  return (
    <div className='register'>
      <div className='register-container'>
        <div className='register-left'>
          <div className='register-header'>
            <p>Welcomme To Hmida Food</p>
            <p>Return To <span><Link to='/' style={{textDecoration : 'none', color : '#1976d2'}}>Home</Link></span></p>
          </div>
          <div className='register-inputs'>
            <form onSubmit={handleSubmit}>
                <Box
                    // component="form"
                    sx={{ '& > :not(style)': { m: 1, width: '60ch' } }}
                    noValidate
                    autoComplete="off"
                  >
                    <TextField id="outlined-basic1" label="Name" variant="outlined" value={name} onChange={e => setName(e.target.value)}/>
                    <TextField id="outlined-basic2" label="Email" variant="outlined" value={email} onChange={e => setEmail(e.target.value)}/>
                    <TextField id="outlined-basic3" label="Phone" variant="outlined" value={phone} onChange={e => setPhone(e.target.value)}/>
                    <TextField sx={{ '& > :not(style)': { height : '15ch' } }} id="outlined-basic2" label="Message" variant="outlined" value={message} onChange={e => setMessage(e.target.value)}/>
                </Box>
                <button type="submit">Send Message</button>
            </form>
          </div>
          <div>
            <p style={{margin : '10px 0'}}>Follow Us On Social Media</p>
            <div style={{display : 'flex', marginBottom : '8px'}}>
              <FacebookRoundedIcon />
              <p style={{ marginLeft : '10px'}}>Facebook</p>
            </div>
              <div style={{display : 'flex', marginBottom : '8px'}}>
                <FacebookRoundedIcon />
                <p style={{ marginLeft : '10px'}}>Instagram</p>
            </div>
              <div style={{display : 'flex', marginBottom : '8px'}}>
                <FacebookRoundedIcon />
                <p style={{ marginLeft : '10px'}}>Twitter</p>
            </div>
          </div>
        </div>

        <div className='register-right'>

        </div>
      </div>
    </div>
  );
};

export default Contuct;
