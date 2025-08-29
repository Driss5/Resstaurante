import '../Css/hero-section.css';

/* Ui Material*/
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import { Link } from 'react-router-dom';

function HeroSection() {
    return (
        <div className='hero-section'>
            <div className='left-section'>
                <div className='left-section-title'>
                    <p>it's Not just Food, It's an Experience.</p>
                </div>
                <div className='left-section-btns'>
                    <Stack direction="row" spacing={2}>
                        <Link to='/Menu'>
                            <Button variant="contained" >View Menu</Button>
                        </Link>
                        <Button variant="contained" color="error">Book A Table</Button>
                    </Stack>
                </div>
                <div className='left-section-reviews'>
                    <p>Reviews</p>
                    <div className='reviews-icones'>
                        <img src='/images/boy-1.jfif' alt='icones'/>
                        <img src='/images/boy-3.jfif' alt='icones'/>
                        <img src='/images/boy-2.jfif' alt='icones'/>
                        <img src='/images/boy-4.png' alt='icones'/>
                    </div>
                    <div className='reviews-stars'>
                        <img src='/images/stars.png' alt='stars'/>
                    </div>
                </div>
            </div>
            <div className='right-section'>
                <img src='/images/1.png' alt='qsdqsd'/>
            </div>
        </div>
    )
}
export default HeroSection;