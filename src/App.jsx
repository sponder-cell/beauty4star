import './App.css'
import { RiMenu3Line } from "react-icons/ri";
import { useRef, useEffect } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

import AOS from "aos";
import "aos/dist/aos.css";

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

import { PiBatteryVerticalMediumBold } from "react-icons/pi";
import { FaUserClock } from "react-icons/fa6";
import { MdOutlineProductionQuantityLimits } from "react-icons/md";
import { FaPersonBurst } from "react-icons/fa6";
import { FaQuoteRight } from "react-icons/fa6";




function App() {

    useEffect(() => {

    AOS.init({
      duration:1500,
      once:false
    });
  }, []);
  


  const showRef = useRef(null)

  const showNav = () => {
    showRef.current.classList.toggle('responsive')
  }

  const closeNav = () => {
        showRef.current.classList.remove('responsive')

  }
  return (
    <>

    <section id="home">
      <nav>
        <label data-aos ="fade-right" className="logo">Beauty4star</label>
        <ul ref={showRef}>
          <li><a onClick={closeNav} href="#home">Home</a></li>
          <li><a onClick={closeNav} href="#about">About</a></li>
          <li><a onClick={closeNav} href="#services">Services</a></li>
          <li><a onClick={closeNav} href="#gallery">Gallery</a></li>
          <li><a onClick={closeNav} href="#testimonial">Testimonial</a></li>
          <li><a onClick={closeNav} href="contact">Contact</a></li>
                            <button>Book Now</button>

        </ul>

        <RiMenu3Line onClick={showNav} className='menu' />
      </nav>



      <div className="home">
        <div data-aos ="fade-right" className='home-intro'>
        <h1>Glow From Within — Experience the Art of <span>Beauty and Relaxation</span></h1>
        </div>

        <div data-aos ="fade-left" className="home-button">
                  <p>Indulge in premium treatments and soothing rituals designed to refresh your body, mind, and spirit.</p>

          <button>View Our Services</button>

        </div>
      </div>
    </section>

    <section id='about'>
      <div data-aos ="fade-up" className="about-intro">
        <h3><span>About</span> Us</h3>
        <p>Treat Yourself To The Gift Of Wellness With Soothing Treatments That Quiet Your Mind And Nurture Your Body</p>
      </div>
      <div data-aos ="fade-up" className='about-text'>
        <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ipsum dolores autem veritatis quos, provident, libero accusantium obcaecati quisquam porro saepe eum nemo odit blanditiis, quo illum temporibus aperiam harum consectetur. Lorem ipsum, dolor sit amet consectetur adipisicing elit. Suscipit, porro non velit natus possimus corrupti debitis blanditiis unde obcaecati molestiae quibusdam adipisci aliquid sed asperiores ab laudantium qui error labore?</p>

      </div>

    </section>

    <section id="services">
      <div className="services-intro">
        <div data-aos ="fade-up" className='services-hd'>
      <h3>Our <span>Top Services</span></h3>
        </div>

        <div data-aos ="fade-up" className='services-text'>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Assumenda, facilis id? Facere numquam perspiciatis temporibus veniam dolorum dolor? Ab, earum labore magnam voluptatum excepturi eligendi omnis. Eius aperiam nam id?</p>
        </div>
      </div>

      <div className = "services-carousel">
              <Swiper
        slidesPerView={4}
        spaceBetween={30}
        centeredSlides={true}
        pagination={{
          clickable: true,
        }}
        
        className="mySwiper"
      >
        <SwiperSlide>
          <div className='carousel-content'>
            <img src="lash.jpg" alt="" />
            <p>Lash Extension</p>

          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className='carousel-content'>
            <img src="blading.jpg" alt="" />
            <p>Micro Blading</p>

          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className='carousel-content'>
            <img src="frontal.jpg" alt="" />
            <p>Frontal Installation</p>

          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className='carousel-content'>
            <img src="piercing.jpg" alt="" />
            <p>Professional Piercing</p>

          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className='carousel-content'>
            <img src="nails.jpg" alt="" />
            <p>Nails</p>

          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className='carousel-content'>
            <img src="makeup.jpg" alt="" />
            <p>Make-up</p>

          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className='carousel-content'>
            <img src="pedicure.jpg" alt="" />
            <p>Pedicure and Manicure</p>

          </div>
        </SwiperSlide>
      </Swiper>


      </div>
    </section>

    <section id="trust">
      <div data-aos ="fade-right" className='trust-img'>
        <img src="expertise-img.jpg" alt="" />
      </div>

      <div data-aos ="fade-left" className='trust-text'>
        <h3>The Essence of <span>Our Craft</span></h3>
        <p>We don’t just perform treatments — we create experiences.
From the scent of our oils to the touch of our hands, every detail is chosen to help you reconnect with your natural beauty.</p>
         <div className='trust-grid'>
          <div className='trust-card'>
            <div className='icon-div'>
              <PiBatteryVerticalMediumBold className='trust-icon' />

            </div>
            <h4>Calm Ambiance</h4>
            <p>Our space is designed to quiet your mind and refresh your spirit.</p>

          </div>
          <div className='trust-card'>
            <div className='icon-div'>
              <FaUserClock className='trust-icon' />

            </div>
            <h4>Experienced Therapists</h4>
            <p>Skilled hands, gentle hearts, and years of expertise.</p>

          </div>
          <div className='trust-card'>
            <div className='icon-div'>
              <MdOutlineProductionQuantityLimits className='trust-icon' />

            </div>
            <h4>Natural Products</h4>
            <p>Every treatment uses skin-safe, cruelty-free, natural blends.</p>

          </div>
          <div className='trust-card'>
            <div className='icon-div'>
              <FaPersonBurst className='trust-icon' />

            </div>
            <h4>Personalized Care</h4>
            <p>We listen to your skin, your mood, your energy.</p>

          </div>

         </div>
      </div>
    </section>

    <section id="gallery">
      <div data-aos ="fade-up" className='gallery-intro'>
        <h3>A Glimpse <span>Into Calm</span></h3>
        <p>Step inside our space — where beauty meets serenity.</p>
      </div>

      <div className='gallery-grid'>
        <div className='gallery-img'><img src="gallery1.jpg" alt="" /></div>
        <div className='gallery-img'><img src="gallery2.jpg" alt="" /></div>
        <div className='gallery-img'><img src="gallery3.jpg" alt="" /></div>
        <div className='gallery-img'><img src="gallery4.jpg" alt="" /></div>
        <div className='gallery-img'><img src="gallery5.jpg" alt="" /></div>
        <div className='gallery-img'><img src="gallery6.jpg" alt="" /></div>


      </div>

      <div className='gallery-button'>
        <button>See More</button>

      </div>
    </section>
<hr />

    <section id="testimonial">
      <div data-aos ="fade-up" className='testimonial-intro'>
        <h3>What <span>Our Clients</span> Say</h3>
        <p>Real experiences from guests who found their glow</p>
      </div>

      <div className="testimonial-grid">
        <div data-aos ="fade-up" className='testimonial-card'>
          <FaQuoteRight className='quote' />
          <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Consequuntur magni fugit iusto explicabo perspiciatis praesentium, et iure maxime dolore commodi veniam voluptate! Nihil similique dolorem eveniet! Beatae eum culpa laboriosam.</p>

          <div className='info'>
            <div className='testimonial-img-div'>
              <img src="woman.jpg" alt="" />
            </div>

            <div className='testimonial-info'>
              <h4 className='name'>Mr. Adenuga</h4>
              <p>Medical Assistant</p>

            </div>

          </div>

        </div>


        <div data-aos ="fade-up" className='testimonial-card'>
          <FaQuoteRight className='quote' />
          <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Consequuntur magni fugit iusto explicabo perspiciatis praesentium, et iure maxime dolore commodi veniam voluptate! Nihil similique dolorem eveniet! Beatae eum culpa laboriosam.</p>

          <div className='info'>
            <div className='testimonial-img-div'>
              <img src="woman.jpg" alt="" />
            </div>

            <div className='testimonial-info'>
              <h4 className='name'>Mr. Adenuga</h4>
              <p>Medical Assistant</p>

            </div>

          </div>

        </div>


        <div data-aos ="fade-up" className='testimonial-card'>
          <FaQuoteRight className='quote' />
          <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Consequuntur magni fugit iusto explicabo perspiciatis praesentium, et iure maxime dolore commodi veniam voluptate! Nihil similique dolorem eveniet! Beatae eum culpa laboriosam.</p>

          <div className='info'>
            <div className='testimonial-img-div'>
              <img src="woman.jpg" alt="" />
            </div>

            <div className='testimonial-info'>
              <h4 className='name'>Mr. Adenuga</h4>
              <p>Medical Assistant</p>

            </div>

          </div>

        </div>

      </div>
    </section>

    <section id='cta'>
      <h3>Ready to <span>Feel Radiant?</span></h3>
      <p>Step into luxury that’s made for you.
Book your personalized beauty or spa session today and let your glow begin.</p>
      <div className="cta-buttons">
        <button className="appointment">Book An Appointment</button>
        <button className='call-us'>Call Us</button>
      </div>



    </section>

    <footer className='footer'>
  <div className='footer-container'>

    <div className='footer-brand'>
      <h3>Glow Haven</h3>
      <p>Your sanctuary for beauty, calm, and confidence.</p>
    </div>

    <div className='footer-links'>
      <h4>Quick Links</h4>
      <ul>
        <li><a href='#services'>Services</a></li>
        <li><a href='#about'>About</a></li>
        <li><a href='#gallery'>Gallery</a></li>
        <li><a href='#contact'>Contact</a></li>
      </ul>
    </div>

    <div className='footer-contact'>
      <h4>Contact</h4>
      <p>📍 45 Beauty Lane, Enugu, Nigeria</p>
      <p>📞 <a href='tel:+2349113097228'>+234 911 309 7228</a></p>
      <p>✉️ <a href='mailto:glowhaven@gmail.com'>glowhaven@gmail.com</a></p>
      <div className='footer-socials'>
        <a href='#'><i className='ri-instagram-line'></i></a>
        <a href='#'><i className='ri-facebook-circle-line'></i></a>
        <a href='#'><i className='ri-whatsapp-line'></i></a>
      </div>
    </div>

  </div>

  <div className='footer-bottom'>
    <p>© {new Date().getFullYear()} Glow Haven. All Rights Reserved.</p>
  </div>
</footer>

    </>
  )
}

export default App
