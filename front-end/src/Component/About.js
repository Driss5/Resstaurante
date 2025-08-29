import '../Css/about.css'

function About() {
  return (
    <div className='about'>
        <div className='about-header'>
          <p>How dose it <span>Works</span></p>
        </div>
        <div className='about-cards'>
          <div className='about-card'>
            <div className='about-card-circle'>
                <div className='about-card-circle-img'>
                  <img src='/images/icones/food.png' alt='about1' />
                </div>
            </div>
            <div className='about-card-text'>
              <p>Choose Your Meals</p>
              <p>We will deliver your food within 30 minutes in your town, If we would.</p>
            </div>
            <div className='about-card-footer'>
              <button>Read More</button>
            </div>
          </div>

          <div className='about-card'>
            <div className='about-card-circle'>
                <div className='about-card-circle-img'>
                  <img src='/images/icones/tracking.png' alt='about1' />
                </div>
            </div>
            <div className='about-card-text'>
              <p>Choose Your Meals</p>
              <p>We will deliver your food within 30 minutes in your town, If we would.</p>
            </div>
            <div className='about-card-footer'>
              <button>Read More</button>
            </div>
          </div>

          <div className='about-card'>
            <div className='about-card-circle'>
                <div className='about-card-circle-img'>
                  <img src='/images/icones/collect.png' alt='about1' />
                </div>
            </div>
            <div className='about-card-text'>
              <p>Choose Your Meals</p>
              <p>We will deliver your food within 30 minutes in your town, If we would.</p>
            </div>
            <div className='about-card-footer'>
              <button>Read More</button>
            </div>
          </div>

        </div>
    </div>
  );
}
export default About;