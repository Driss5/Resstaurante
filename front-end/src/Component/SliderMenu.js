import '../Css/slide-menue.css';
import { useContext, useEffect } from 'react';
import axios from 'axios';
import Button from '@mui/material/Button';

import { NumberOrder } from '../contexts/NumberOrder';
import { MenuCardContext } from '../contexts/MenuCard';
import { CartContexte } from '../contexts/CardContext';
import { DisableBtn } from '../contexts/DisableBtnContext';


function SliderMenu() {

    const { menuCard, setMenuCard } = useContext(MenuCardContext);
    useEffect (()=> {
        axios.get('http://127.0.0.1:8000/api/populaireAffich')
        .then((res)=> {setMenuCard(res.data)})
    }, []);

    // const [disabledButtons, setDisabledButtons] = useState([]);
    const { disabledButtons, setDisabledButtons } = useContext(DisableBtn);
    const numberOrderInCard = useContext(NumberOrder);

    const { cart, setCart } = useContext(CartContexte);

    useEffect(() => { 
        const storedDisabledButtons = JSON.parse(localStorage.getItem('disabledButtons')) || [];
        setDisabledButtons(storedDisabledButtons);
    }, [])

    useEffect(() => { 
        const storednumberOrderInCard = JSON.parse(localStorage.getItem('numberOrder')) || 0;
        numberOrderInCard.setNumber(storednumberOrderInCard);
    }, [])
    
    

function handleBtnOrder(item) {
        numberOrderInCard.setNumber(prev => prev + 1);
        localStorage.setItem('numberOrder', JSON.stringify(numberOrderInCard.number + 1));
        
        if (!disabledButtons.includes(item.id)) {
            setDisabledButtons([...disabledButtons, item.id]);
        }
        localStorage.setItem('disabledButtons', JSON.stringify([...disabledButtons, item.id]));

        setCart([...cart, { ...item, quantity: 1 }]);

        localStorage.setItem('cart', JSON.stringify([...cart, { ...item, quantity: 1 }]));
}

    return (
        <div className='containerr'>
            <div className='slider-header'>
                <p>Our Pupulaire Plas</p>
            </div>
            <div className='cards'>
            {
                menuCard.map((menu) => {
                    return (
                    <div className='card' key={menu.id}>
                        <div className='card-image'>
                            <img src={`/images/slider/${menu.image}`} alt={menu.name} />
                        </div>
                        <div className='space-1'></div>
                        <div className='card-title'>
                            <p>{menu.name}</p>
                        </div>
                        <div className='card-detail'>
                            <p>{menu.calories} Cal</p>
                            <p>{menu.temp}</p>
                        </div>
                        <div className='card-prix'>
                            <p>{menu.prix} DH</p>
                        </div>
                        <div className='card-btn'>
                            <Button variant="contained" color="error" disabled={disabledButtons.includes(menu.id)} onClick={() => handleBtnOrder(menu)}>
                                {disabledButtons.includes(menu.id) ? 'Ordered' : 'Order Now'}
                            </Button>
                        </div>
                    </div>
                    )
                })
            }
            </div>
        </div>
    )
}
export default SliderMenu;