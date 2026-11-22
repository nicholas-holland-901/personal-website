import '../styling/App.css';
import '../styling/BackgroundParticles.scss';
import Navbar from '../components/Navbar';
import React from 'react';
import { CgBorderStyleSolid } from "react-icons/cg";
import { CgMinimize } from "react-icons/cg";
import { CgClose } from "react-icons/cg";
import WoodtrailThumbnail from "../styling/woodtrail_thumbnail.png"
import PollyKittenThumbnail from "../styling/pollykitten_thumbnail.png"
import CellEstThumbnail from "../styling/pygame_platformer_image.png"
import LEDMatrixFront from "../styling/led_matrix_front.png";
import LEDMatrixBack from "../styling/led_matrix_back.png";
import BloomPulloverImage from "../styling/bloom_pullover.jpeg"
import ArmWarmersImage from "../styling/arm_warmers.png"
import CrochetCardiganImage from "../styling/crochet_cardigan_green.jpeg"
import CrochetGlovesImage from "../styling/crochet_gloves.jpg"
import KnitFishImage from "../styling/knit_fish.png"
import StickerStar from '../styling/stars.png';
import StickerOlives from '../styling/olives.png';
import StickerClover from '../styling/clover.png';
import StickerFish from '../styling/fish_sticker.png';


function App() {
  const [activeModal, setActiveModal] = React.useState(null);

  React.useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActiveModal(null);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  const openModal = (projectId) => setActiveModal(projectId);
  const closeModal = () => setActiveModal(null);
  // const activeProject = projects.find((project) => project.id === activeModal) || null;

  return (
    <div className="App">
      <Navbar />

      <main>
        <section id="knitting" className="section" data-banner="Knitting">
          <div className="section-banner top">
            <div className="banner-track">
              <div className="banner-list">
                <span className="banner-item">Textile Arts</span>
                <span className="banner-item">Textile Arts</span>
                <span className="banner-item">Textile Arts</span>
                <span className="banner-item">Textile Arts</span>
                <span className="banner-item">Textile Arts</span>
              </div>
              <div className="banner-list">
                <span className="banner-item">Textile Arts</span>
                <span className="banner-item">Textile Arts</span>
                <span className="banner-item">Textile Arts</span>
                <span className="banner-item">Textile Arts</span>
                <span className="banner-item">Textile Arts</span>
              </div>
            </div>
          </div>
          <div className="home-bg-squares" aria-hidden="true">
            {Array.from({ length: 14 }, (_, index) => {
              const duration = 11 + ((index % 4) + 1) * 1.4;
              const delay = index * 1.6;
              const offset = (index % 6) * 1.1;
              const cycle = duration + offset + 2.8;

              return (
                <span
                  key={`knitting-bg-${index + 1}`}
                  className={`home-bg-square square${index + 1}`}
                  style={{
                    '--duration': `${duration}s`,
                    '--delay': `${delay}s`,
                    '--offset': `${offset}s`,
                    '--cycle': `${cycle}s`,
                  }}
                />
              );
            })}
          </div>
          <div className="section-inner">
            <div className="decorative-layer knitting-decorations" aria-hidden="true">
              <img className="sticker sticker-left" src={StickerOlives} alt="" />
              <img className="sticker sticker-right" src={StickerClover} alt="" />
            </div>
            <div id="image" className="cards">
              <article id="knitting" className="card">
                <img src={ CrochetCardiganImage } alt="woodtrail_game_thumbnail" />
                <h3>Maeve Cardigan</h3>
                <p>Pattern by Rachel Misner</p>
                <div className="tag-holder">
                  <label className="tag">Crochet</label>
                </div>
                <a className="btn" href="https://www.eandpcrochet.com/the-maeve-cardigan-crochet-pattern/" target="_blank" rel="noopener noreferrer">View Pattern Source</a>
              </article>
              <article id="knitting" className="card">
                <img src={ CrochetGlovesImage } alt="woodtrail_game_thumbnail" />
                <h3>Fingerless Gloves</h3>
                <p>No pattern used</p>
                <div className="tag-holder">
                  <label className="tag">Crochet</label>
                  <label className="tag">Freehand</label>
                </div>
             </article>
              <article id="knitting" className="card">
                <img src={ BloomPulloverImage } alt="woodtrail_game_thumbnail" />
                <h3>Bloom Pullover</h3>
                <p>Pattern by woolbirdx</p>
                <div className="tag-holder">
                  <label className="tag">Knit</label>
                  <label className="tag">Colorwork</label>
                  <label className="tag">In the Round</label>
                </div>
                <a className="btn" href="https://www.etsy.com/listing/1868399215/english-knitting-pattern-bloom-pullover?ref=shop_home_feat_2&sr_prefetch=1&pf_from=shop_home&bes=1&sts=1&dd=1&logging_key=925dbeb0e9ac01fa866d1c4f7e51c24407de1c52%3A1868399215" target="_blank" rel="noopener noreferrer">View Pattern on Etsy</a>
              </article>
            </div>
            <div id="centered" className="cards">
              <article id="knitting" className="card">
                <img src={ ArmWarmersImage } alt="pollykitten_game_thumbnail" />
                <h3>Arm Warmers</h3>
                <p>Pattern by Louise Bollanos</p>
                <div className="tag-holder">
                  <label className="tag">Knit</label>
                  <label className="tag">Flat</label>
                </div>
                <a className="btn" href="https://www.handylittleme.com/fingerless-mittens-pattern/" target="_blank" rel="noopener noreferrer">View Pattern Source</a>
              </article>
              <article id="knitting" className="card">
                <img src={ KnitFishImage } alt="python_platformer_game_screenshot"/>
                <h3>Fish</h3>
                <p>Pattern by Tatyana Grigoryan</p>
                <div className="tag-holder">
                  <label className="tag">Knit</label>
                  <label className="tag">Flat</label>
                </div>
                <a className="btn" href="https://www.ravelry.com/patterns/library/anchovy-addict" target="_blank" rel="noopener noreferrer">View Pattern on Ravelry</a>
              </article>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}


export default App;
