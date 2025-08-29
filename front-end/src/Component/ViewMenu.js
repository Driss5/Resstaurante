import '../Css/view-menu.css';
import Button from '@mui/material/Button';

function ViewMenu() {
  return (
    <div className="view-menu">
      <div className='left-view'>
        <div className='left-view-header'>
            <p>A healthier way now has a seat at the table.</p>
            <p>Take advantage of exclusive deals and packages designed to elevate your stay. Whether it's a romantic getaway a family vacation.</p>
        </div>
        <div className='left-view-content'>
            <div className='left-view-content-item'>
                <img src='/images/icones/health.png' alt='dddd' />
                <p>Whatever your taste, we have something for everyone.</p>
            </div>
            <div className='left-view-content-item'>
                <img src='/images/icones/health.png' alt='dddd' />
                <p>Ordering is a. Browse, select, and pay securely - all from the comfort</p>
            </div>
            <div className='left-view-content-item'>
                <img src='/images/icones/health.png' alt='dddd' />
                <p>Save more with special promotions and discounts.</p>
            </div>
            <div className='left-view-btn'>
                <Button variant="contained" color='error'>View Full Menu</Button>
            </div>
        </div>
      </div>
      <div className='right-view'>
        <div className='right-view-cadre-1'></div>
        <div className='right-view-centre-cadre'>
            <div className='right-view-cadre-2'>
                {/* <img src='/images/view-menu.png' alt='dddd' /> */}
            </div>
            <div className='right-view-cadre-3'>
                {/* <img src='/images/view-menu.png' alt='dddd' /> */}
            </div>
        </div>
      </div>
    </div>
  );
}
export default ViewMenu;