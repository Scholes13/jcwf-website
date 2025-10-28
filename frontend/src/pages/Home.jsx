import React, { useState, useEffect } from 'react';
import { SITE_INFO, CONTACT_INFO } from '../constants/siteData';
import { useCarousel } from '../contexts/CarouselContext';
import './Home.css';

const Home = () => {
  const { currentSlide, setCurrentSlide } = useCarousel();
  const [currentProgram, setCurrentProgram] = useState(0);

  // Carousel slides
  const slides = [
    {
      id: 1,
      image: '/bg.jpg',
      title: 'JOGJA CULTURAL WELLNESS FESTIVAL 2025',
      subtitle: 'Salarasing Urip, Wiraga, Wirasa, Wirama',
    },
    {
      id: 2,
      image: '/hd2.webp',
      title: 'JOGJA CULTURAL WELLNESS FESTIVAL 2025',
      subtitle: 'Salarasing Urip, Wiraga, Wirasa, Wirama',
    },
    {
      id: 3,
      image: '/bg3.webp',
      title: '',
      subtitle: '',
    },
  ];

  // Weekly Programs data
  const weeklyPrograms = [
    {
      id: 1,
      number: '#1',
      title: 'Healthy Food & Herbals',
      date: 'Saturday, 1 November 2025',
      time: '08:00 - 16:00',
      location: 'Mustika Yogyakarta | Resort & Spa',
      themeTitle: 'Theme Background',
      themeParagraph1: "November 1st is observed as World Vegan Day, a global moment celebrating a plant-based lifestyle that is healthy, ethical, and environmentally friendly. At the same time, Yogyakarta holds a strong culinary and herbal heritage, from jamu to the concept of healing through food—making it highly relevant to this theme.",
      themeParagraph2: "This weekend is designed as a space for exploration and public education on the power of natural nutrition and herbs as essential elements of holistic healing. The fusion of local wisdom and contemporary approaches will create a meaningful and impactful experience.",
      objectives: [
        "Celebrate World Vegan Day through a locally rooted cultural approach.",
        "Revitalize the role of natural food and jamu in the healing process.",
        "Promote a healthy lifestyle grounded in tradition and local wisdom.",
        "Connect practitioners, communities, and the public through shared experiences."
      ],
      highlights: [
        "Opening Ceremony & Press Conference",
        "Workshop Jamu & Herbal",
        "Workshop Conscious Cooking",
        "Talkshow & Demo",
        "Healing Booth",
        "Curated Lunch Experience",
        "Marketplace & Community Fair"
      ],
      imageTop: '/hf1.webp',
      imageBottom: '/hf2.webp'
    },
    {
      id: 2,
      number: '#2',
      title: 'Eco-Friendly Living',
      date: 'Saturday, 8 November 2025',
      time: '08:00 - 16:00',
      location: 'Mustika Yogyakarta | Resort & Spa',
      themeTitle: 'Theme Background',
      themeParagraph1: "In the face of the climate crisis and increasing domestic waste, eco-friendly living has become an urgent necessity rather than just a trend. Yogyakarta holds traditions and practices aligned with sustainability principles, from natural-material architecture and recycled crafts to communities promoting a zero-waste lifestyle.",
      themeParagraph2: "This weekend is designed as a space for inspiration and practical action, where the public can learn, create, and connect with sustainable living through approaches that are creative, applicable, and enjoyable.",
      objectives: [
        "Promote practical eco-friendly habits for daily life.",
        "Showcase local values and sustainable products.",
        "Provide a platform for communities and innovators.",
        "Foster collaboration to build a sustainable ecosystem."
      ],
      highlights: [
        "Workshop Eco-Print",
        "Talkshow Green Living",
        "DIY Session & Upcycle Corner",
        "Healing Booth & Healthy Life Consultation",
        "Nature Art Installation",
        "Marketplace & Community Fair"
      ],
      imageTop: '/ef1.webp',
      imageBottom: '/ef2.webp'
    },
    {
      id: 3,
      number: '#3',
      title: 'Spiritual Wellness & Energy Healing',
      date: 'Saturday, 15 November 2025',
      time: '08:00 - 16:00',
      location: 'Mustika Yogyakarta | Resort & Spa',
      themeTitle: 'Theme Background',
      themeParagraph1: "In today's fast-paced and high-pressure world, the need for inner balance and energy wellness has become increasingly vital. Indonesia holds a rich heritage of spirituality and energy traditions passed down through generations. From tirakat and Javanese meditation to nature-based energy alignment practices, these traditions reflect how the Nusantara community maintains life balance.",
      themeParagraph2: "This weekend explores how energy, spirituality, and the philosophies of Java and the Nusantara can serve as pathways to balance, tranquility, and self-restoration.",
      objectives: [
        "Introduce spiritual and energy healing practices rooted in local traditions.",
        "Provide safe, relevant approaches to spiritual wellness.",
        "Connect participants with curated local healers and facilitators.",
        "Revitalize traditional healing values while fostering mind-body-soul balance in modern life."
      ],
      highlights: [
        "Sound Healing & Javanese Meditation",
        "Workshop Spiritual Tools",
        "Silent Walk & Nature Contemplation",
        "Healing Booth",
        "Talk & Satsang on Energy Philosophy",
        "Marketplace & Community Fair"
      ],
      imageTop: '/sw1.webp',
      imageBottom: '/sw2.webp'
    },
    {
      id: 4,
      number: '#4',
      title: 'Natural Beauty, Family & Inner Child',
      date: 'Saturday, 22 November 2025',
      time: '08:00 - 16:00',
      location: 'Mustika Yogyakarta | Resort & Spa',
      themeTitle: 'Theme Background',
      themeParagraph1: "In the midst of modern life's dynamics, many individuals lose connection with their bodies, families, and the deepest part of themselves—the inner child. Natural self-care offers a way to restore these bonds, bringing back confidence and inner balance.",
      themeParagraph2: "Through natural approaches and shared family experiences, healing can begin with simple acts: loving touch, playtime, and mindful body rituals. This weekend is designed as a gentle space for healing through art, natural self-care, and the exploration of inner joy. It is open to anyone seeking to return home to themselves, nurture the body naturally, and strengthen intergenerational bonds.",
      objectives: [
        "Introduce natural beauty as part of healing, self-love, and traditional care.",
        "Provide space for family and inner child healing through art, play, and mindful activities.",
        "Strengthen family bonds through creative and reflective experiences.",
        "Create a safe space to explore one's authentic self."
      ],
      highlights: [
        "Workshop Natural Skincare & Body Ritual",
        "Art Therapy & Inner Child Exploration",
        "Family Healing Circle",
        "Healing Booth",
        "Marketplace & Community Fair"
      ],
      imageTop: '/nf1.webp',
      imageBottom: '/nf2.webp'
    },
    {
      id: 5,
      number: '#5',
      title: 'Harmony in Wellness',
      date: 'Saturday - Sunday, 29 - 30 November 2025',
      time: '08:00 - 15:00 | 08:00 - 20:00',
      location: 'Asram Edupark Yogyakarta',
      themeTitle: 'Theme Background',
      themeParagraph1: "For five weeks, JCWF 2025 has woven stories of healthy cuisine, eco-friendly living, spiritual healing, and the warmth of natural care and family bonds. Each theme brought unique energy, yet all shared one purpose, creating a more balanced, conscious, and sustainable life.",
      themeParagraph2: "The fifth weekend, Harmony in Wellness, is the culmination of this journey. More than a closing, it is a collective celebration where culture, sustainability, and wellness unite in beautiful harmony, an invitation to feel, reflect, and rejoice in the transformation we've shared.",
      objectives: [
        "Celebrate the journey of JCWF 2025 through collective reflection.",
        "Unite all themes in a harmonious cultural and wellness celebration.",
        "Create a transformative experience that honors balance and sustainability.",
        "Invite the community to feel, reflect, and rejoice together."
      ],
      highlights: [
        "Marketplace & Community Fair \"Harmony Edition\"",
        "Special Spiritual Cultural Journey",
        "Open Healing Sessions",
        "Community Dialogues & Sharing",
        "Art & Cultural Performances",
        "Closing Ceremony",
        "Healing Music Concert"
      ],
      highlightsDay2: [
        "MURI Record-Breaking \"Daundala Awicarita\"",
        "Marketplace & Community Fair \"Harmony Edition\"",
        "Inspirational Talkshow",
        "Open Healing Sessions",
        "Community Dialogues & Sharing",
        "Art & Cultural Performances",
        "Open Art Installations",
        "Collaborative Classes",
        "Community Showcases",
        "Wall of Stories",
        "Closing Ceremony with Digital Jemparingan Moment",
        "Press Conference",
        "Healing Music Concert – Kunto Aji"
      ],
      imageTop: '/program-5-top.jpg',
      imageBottom: '/program-5-bottom.jpg'
    }
  ];

  // Auto-carousel for hero slides (5 seconds)
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [slides.length, currentSlide]); // Reset timer when slide changes

  // Auto-carousel for weekly programs (8 seconds)
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentProgram((prev) => (prev + 1) % weeklyPrograms.length);
    }, 8000);
    return () => clearInterval(interval);
  }, [weeklyPrograms.length, currentProgram]); // Reset timer when program changes

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <div className="home-page">
      {/* Preload LCP image */}
      <link rel="preload" as="image" href={slides[0].image} />
      
      {/* Hero Carousel Section */}
      <section className="hero-carousel">
        <div className="carousel-container">
          <div className="carousel-slides">
            {slides.map((slide, index) => (
              <div
                key={slide.id}
                className={`carousel-slide ${index === currentSlide ? 'active' : ''}`}
              >
                <img 
                  src={slide.image} 
                  alt={slide.title}
                  className="carousel-image"
                  loading={index === 0 ? "eager" : "lazy"}
                  fetchpriority={index === 0 ? "high" : "low"}
                />
                <div className="carousel-overlay"></div>
                <div className="carousel-content">
                  <h1 className="carousel-title">{slide.title}</h1>
                  <p className="carousel-subtitle">{slide.subtitle}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Arrows - REMOVED */}
          
          {/* Dots Indicator - Bottom Right Corner */}
          <div className="carousel-dots">
            {slides.map((_, index) => (
              <button
                key={index}
                className={`carousel-dot ${index === currentSlide ? 'active' : ''}`}
                onClick={() => goToSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* About JCWF Section - Container 2 */}
      <section className="home-about">
        <div className="home-about-container">
          <h2>About JCWF</h2>
          <p>
            The Jogja Cultural Wellness Festival (JCWF) is a month-long celebration where culture, wellness, 
            and community meet in the heart of Yogyakarta. Rooted in Javanese wisdom, JCWF offers healing 
            experiences that balance the body, mind, and spirit. Unlike any other festival, JCWF brings you 
            closer to local communities, traditions, and nature, creating an immersive experience you can't 
            find elsewhere.
          </p>
        </div>
      </section>

      {/* Container 3 - Weekly Programs */}
      <section className="home-container-3">
        <div className="container-3-wrapper">
          {/* Program Content */}
          <div className="program-slide">
            <div className="program-content">
              {/* Header Section - Title + Info + Theme (with image for Program #5) */}
              <div className={`program-header ${weeklyPrograms[currentProgram].highlightsDay2 ? 'with-image' : ''}`}>
                <div className="program-header-content">
                  <h2 className="program-title">{weeklyPrograms[currentProgram].number} - {weeklyPrograms[currentProgram].title}</h2>
                  
                  <div className="program-info-bar">
                    <div className="info-item">
                      <i className="fa-regular fa-calendar"></i>
                      <span>{weeklyPrograms[currentProgram].date}</span>
                    </div>
                    <div className="info-item">
                      <i className="fa-regular fa-clock"></i>
                      <span>{weeklyPrograms[currentProgram].time}</span>
                    </div>
                    <div className="info-item">
                      <i className="fa-solid fa-location-dot"></i>
                      <span>{weeklyPrograms[currentProgram].location}</span>
                    </div>
                  </div>

                  <div className="program-theme">
                    <h3>{weeklyPrograms[currentProgram].themeTitle}</h3>
                    <p>{weeklyPrograms[currentProgram].themeParagraph1}</p>
                    <p>{weeklyPrograms[currentProgram].themeParagraph2}</p>
                  </div>
                </div>

                {/* Image for Program #5 only - beside title to theme */}
                {weeklyPrograms[currentProgram].highlightsDay2 && (
                  <div className="program-header-image">
                    <img 
                      src={weeklyPrograms[currentProgram].imageTop} 
                      alt={`${weeklyPrograms[currentProgram].title}`}
                      width="600"
                      height="400"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                )}
              </div>

              <div className="program-details">
                <div className="objectives">
                  <h4>Objectives Of Weekend {weeklyPrograms[currentProgram].number}</h4>
                  <ul>
                    {weeklyPrograms[currentProgram].objectives.map((obj, index) => (
                      <li key={index}>{obj}</li>
                    ))}
                  </ul>
                </div>
                <div className="highlights">
                  <h4>Event Highlight{weeklyPrograms[currentProgram].highlightsDay2 ? ' (Day 1)' : ''}</h4>
                  <ul>
                    {weeklyPrograms[currentProgram].highlights.map((highlight, index) => (
                      <li key={index}>{highlight}</li>
                    ))}
                  </ul>
                </div>
                
                {/* Day 2 Highlights - Only for Program #5 - in the same grid */}
                {weeklyPrograms[currentProgram].highlightsDay2 && (
                  <div className="highlights highlights-day2">
                    <h4>Event Highlight (Day 2)</h4>
                    <ul>
                      {weeklyPrograms[currentProgram].highlightsDay2.map((highlight, index) => (
                        <li key={index}>{highlight}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            {/* Right side images - hide completely for Program #5 */}
            {!weeklyPrograms[currentProgram].highlightsDay2 && (
              <div className="program-images">
                <div className="image-top">
                  <img 
                    src={weeklyPrograms[currentProgram].imageTop} 
                    alt={`${weeklyPrograms[currentProgram].title} Top`}
                    width="600"
                    height="400"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <div className="image-bottom">
                  <img 
                    src={weeklyPrograms[currentProgram].imageBottom} 
                    alt={`${weeklyPrograms[currentProgram].title} Bottom`}
                    width="600"
                    height="400"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Carousel Dots Controller */}
          <div className="program-dots">
            {weeklyPrograms.map((_, index) => (
              <button
                key={index}
                className={`program-dot ${index === currentProgram ? 'active' : ''}`}
                onClick={() => setCurrentProgram(index)}
                aria-label={`Go to program ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Container 4: Our Sponsors */}
      <section className="home-container-4">
        <div className="container-4-wrapper">
          <h2 className="sponsors-title">Our Sponsors</h2>
          
          {/* Row 1 - Scrolling Right (Logo 1-6) */}
          <div className="sponsors-carousel sponsors-row-1">
            <div className="sponsors-track">
              {/* 6x duplication for ultra-smooth infinite loop */}
              {[...Array(6)].map((_, setIndex) => (
                <React.Fragment key={setIndex}>
                  <div className="sponsor-logo">
                    <img src="/pengilon.svg" alt="Pengilon" width="150" height="80" loading="lazy" decoding="async" />
                  </div>
                  <div className="sponsor-logo">
                    <img src="/bumibuana.svg" alt="Bumi Buana" width="150" height="80" loading="lazy" decoding="async" />
                  </div>
                  <div className="sponsor-logo">
                    <img src="/sidorejo.svg" alt="Sidorejo" width="150" height="80" loading="lazy" decoding="async" />
                  </div>
                  <div className="sponsor-logo">
                    <img src="/dinpardiy.svg" alt="Dinpar DIY" width="150" height="80" loading="lazy" decoding="async" />
                  </div>
                  <div className="sponsor-logo">
                    <img src="/fairykale.webp" alt="Fairy Kale" width="150" height="80" loading="lazy" decoding="async" />
                  </div>
                  <div className="sponsor-logo">
                    <img src="/moleklek.webp" alt="Moleklek" width="150" height="80" loading="lazy" decoding="async" />
                  </div>
                </React.Fragment>
              ))}
            </div>
          </div>
          
          {/* Row 2 - Scrolling Left (Logo 7-11) */}
          <div className="sponsors-carousel sponsors-row-2">
            <div className="sponsors-track sponsors-track-reverse">
              {/* 6x duplication for ultra-smooth infinite loop */}
              {[...Array(6)].map((_, setIndex) => (
                <React.Fragment key={setIndex}>
                  <div className="sponsor-logo">
                    <img src="/naturindo.svg" alt="Naturindo" width="150" height="80" loading="lazy" decoding="async" />
                  </div>
                  <div className="sponsor-logo">
                    <img src="/mustikaratu.svg" alt="Mustika Ratu" width="150" height="80" loading="lazy" decoding="async" />
                  </div>
                  <div className="sponsor-logo">
                    <img src="/sekarjawi.webp" alt="Sekar Jawi" width="150" height="80" loading="lazy" decoding="async" />
                  </div>
                  <div className="sponsor-logo">
                    <img src="/pasarlawas.svg" alt="Pasar Lawas" width="150" height="80" loading="lazy" decoding="async" />
                  </div>
                  <div className="sponsor-logo">
                    <img src="/prada.svg" alt="Prada" width="150" height="80" loading="lazy" decoding="async" />
                  </div>
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
