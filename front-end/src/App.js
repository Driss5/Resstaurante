import { useState } from 'react';
import './App.css';
import Home from './Pages/Home';
import { NumberOrder } from './contexts/NumberOrder';
import { MenuCardContext } from './contexts/MenuCard';
import { CartContexte } from './contexts/CardContext';
import ConfirmOrder from './Component/ConfirmOrder';
import { OpenConfirmContext } from './contexts/OpenConfirmContext';
import { SnackBarContext } from './contexts/SnackBarContext';
import { DisableBtn } from './contexts/DisableBtnContext';
import Contact from './Pages/Contuct';
import Menu from './Pages/Menu';

import { Routes, Route } from 'react-router-dom';

function App() {

  const [number, setNumber] = useState(0)
  const [menuCard, setMenuCard] = useState([]);
  const [cart, setCart] = useState([]);
  const [openC, setOpenC] = useState(true);
  const [openS, setOpenS] = useState(false);
  const [message, setMessage] = useState('');
  const [severity, setSeverity] = useState('success');
  const [disabledButtons, setDisabledButtons] = useState([]);

  return (
    <NumberOrder.Provider value={{number, setNumber}}>
      <MenuCardContext.Provider value={{ menuCard, setMenuCard }}>
        <CartContexte.Provider value={{ cart, setCart }}>
          <OpenConfirmContext.Provider value={{ openC, setOpenC }}>
            <SnackBarContext.Provider value={{ openS, setOpenS, message, setMessage, severity, setSeverity }}>
              <DisableBtn.Provider value={{ disabledButtons, setDisabledButtons }}>
                <Routes>
                  <Route path='/' element={<Home />}/>
                  <Route path='/confirmO' element={<ConfirmOrder />}/>
                  <Route path='/Contact' element={<Contact />}/>
                  <Route path='/Menu' element={<Menu />}/>
                </Routes>
              </DisableBtn.Provider>
            </SnackBarContext.Provider>
          </OpenConfirmContext.Provider>
        </CartContexte.Provider>
      </MenuCardContext.Provider>
    </NumberOrder.Provider>
  );
}

export default App;
