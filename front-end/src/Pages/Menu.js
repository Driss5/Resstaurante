import '../Css/menu.css';
import NavBar from '../Component/NavBar';
import axiosInstance from '../axios';
import { useEffect, useState, useContext } from 'react';
import { NumberOrder } from '../contexts/NumberOrder';
import { CartContexte } from '../contexts/CardContext';
import { DisableBtn } from '../contexts/DisableBtnContext';

function Menu() {
  const [menuItems, setMnuItems] = useState([]);
  const [links, setLinks] = useState([]);
  const [page, setPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState('All'); // NEW

  // contexts
  const { disabledButtons, setDisabledButtons } = useContext(DisableBtn);
  const numberOrderInCard = useContext(NumberOrder);
  const { cart, setCart } = useContext(CartContexte);

  useEffect(() => {
    fetchMenus(page, selectedCategory);
  }, [page, selectedCategory]);

  const fetchMenus = async (pageNum, category) => {
    try {
      let url = `/api/menu?page=${pageNum}`;
      if (category && category !== 'All') {
        url += `&category=${category}`;
      }
      const res = await axiosInstance.get(url);
      setMnuItems(res.data.data);
      setLinks(res.data.links);
    } catch (err) {
      console.error(err);
    }
  };

  // restore cart and disabled buttons from localStorage
  useEffect(() => {
    const storedDisabledButtons = JSON.parse(localStorage.getItem('disabledButtons')) || [];
    setDisabledButtons(storedDisabledButtons);

    const storedNumberOrder = JSON.parse(localStorage.getItem('numberOrder')) || 0;
    numberOrderInCard.setNumber(storedNumberOrder);

    const storedCart = JSON.parse(localStorage.getItem('cart')) || [];
    setCart(storedCart);
  }, []);

  // handle Order button
  function handleBtnOrder(item) {
    numberOrderInCard.setNumber(prev => prev + 1);
    localStorage.setItem('numberOrder', JSON.stringify(numberOrderInCard.number + 1));

    if (!disabledButtons.includes(item.id)) {
      const updatedDisabled = [...disabledButtons, item.id];
      setDisabledButtons(updatedDisabled);
      localStorage.setItem('disabledButtons', JSON.stringify(updatedDisabled));
    }

    const updatedCart = [...cart, { ...item, quantity: 1 }];
    setCart(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
  }

  return (
    <div className="menu-page">
      <NavBar />
      <div className="space-Menu-1"></div>

      <div className="menu-header">
        <h1>Our Delicious Menu</h1>
        <p>Discover our tasty dishes made with love and fresh ingredients</p>
      </div>

      <div className="menu-filter">
        <button
          className={selectedCategory === 'All' ? 'active' : ''}
          onClick={() => {
            setSelectedCategory('All');
            setPage(1);
          }}
        >
          All
        </button>
        <button
          className={selectedCategory === 'mainDishes' ? 'active' : ''}
          onClick={() => {
            setSelectedCategory('mainDishes');
            setPage(1);
          }}
        >
          Main Dishes
        </button>
        <button
          className={selectedCategory === 'salade' ? 'active' : ''}
          onClick={() => {
            setSelectedCategory('salade');
            setPage(1);
          }}
        >
          Salads
        </button>
        <button
          className={selectedCategory === 'drinks' ? 'active' : ''}
          onClick={() => {
            setSelectedCategory('drinks');
            setPage(1);
          }}
        >
          Drinks
        </button>
      </div>

      <div className="menu-items">
        {menuItems.map((item) => (
          <div className="menu-card" key={item.id}>
            <div className="menu-card-image">
              <img src={`/images/slider/${item.image}`} alt={item.name} />
            </div>
            <div className="menu-card-content">
              <h2>{item.name}</h2>
              <p className="price">{item.prix} DH</p>
              <div className="details">
                <p>{item.calories} Cal</p>
                <p>{item.temp}</p>
              </div>
              <button
                className="order-btn"
                disabled={disabledButtons.includes(item.id)}
                onClick={() => handleBtnOrder(item)}
              >
                {disabledButtons.includes(item.id) ? 'Ordered' : 'Order Now'}
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="pagination">
        {links.map((link, i) => {
          const label = link.label.replace("&laquo;", "«").replace("&raquo;", "»");
          return (
            <button
              key={i}
              disabled={!link.url}
              className={link.active ? "active" : ""}
              onClick={() => {
                if (link.url) {
                  const url = new URL(link.url);
                  const pageNum = url.searchParams.get("page");
                  setPage(parseInt(pageNum));
                }
              }}
            >
              {label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default Menu;
