import '../Css/footer.css'
import Button from '@mui/material/Button';

function Footer() {
  return (
    <div>
        <div className="book-table">
            <p>Hmida Resstaurante</p>
            <p>Don't Wait - Book Now!</p>
            <p>Unicuisine is more than just a meal it's an experience. We bring the treasures of South Asian spices and the comforts of home-style cooked.</p>
            <Button variant="contained" color='error'>View Full Menu</Button>
        </div>
            <div className="footer">
      <div className="footer-content">
        <div className="footer-links">
          <a href="#">Home</a>
          <a href="#">Menu</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
        </div>
        <div className="footer-copy">
          <p>© {new Date().getFullYear()} Hmida Resstaurante. All rights reserved.</p>
        </div>
      </div>
    </div>
    </div>
  );
}
export default Footer;