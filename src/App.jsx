import './App.css'
import Dog from './components/dog.jsx'
import { Canvas } from '@react-three/fiber'



function App() {

  return ( 
    <main>
      <Canvas style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        zIndex: -1,
        backgroundImage: "url('/background-m.png')",
        backgroundSize: "cover",
      }}>
        <Dog />
      </Canvas> 
      <section id = "section-1">
        <nav>
          <div>logo</div>
          <div>show reel</div>
          <div>contact</div>
        </nav>
        <div id = 'middle'>
          <div id = 'left'>
            we<br />make<br />good<br />shit
          </div>
          <div id = 'right'></div>
        </div>
        <div id = 'bottom'>
          <div id = 'left'>
          </div>
          <div id = 'right'>
            <div id= 'maintext'>Dogstudio is a multidisciplinary
creative studio at the intersection
of art, design and technology.</div>
            <div id = 'subtext'>Our goal is to deliver amazing experiences that make
people talk, and build strategic value for brands, tech,
entertainment, arts & culture.</div>
          </div>
        </div>
      </section>
      <section id = "section-2">
        <div class = 'head'>
          <div class = 'subtext'>
            2024
          </div>
          <div class = 'maintext'>
            NAKSHATRA STUDIO
          </div>
        </div>
        <div class = 'head'>
          <div class = 'subtext'>
            2024
          </div>
          <div class = 'maintext'>
            TDR STUDIO
          </div>
        </div>
        <div class = 'head'>
          <div class = 'subtext'>
            2025
          </div>
          <div class = 'maintext'>
            NAK STUDIO
          </div>
        </div>
        <div class = 'head'>
          <div class = 'subtext'>
            2024
          </div>
          <div class = 'maintext'>
            NAKSHATRA STUDIO
          </div>
        </div>
        <div class = 'head'>
          <div class = 'subtext'>
            2024
          </div>
          <div class = 'maintext'>
            TDR STUDIO
          </div>
        </div>
        <div class = 'head'>
          <div class = 'subtext'>
            2025
          </div>
          <div class = 'maintext'>
            NAK STUDIO
          </div>
        </div>
        <div class = 'head'>
          <div class = 'subtext'>
            2024
          </div>
          <div class = 'maintext'>
            NAKSHATRA STUDIO
          </div>
        </div>
        <div class = 'head'>
          <div class = 'subtext'>
            2024
          </div>
          <div class = 'maintext'>
            TDR STUDIO
          </div>
        </div>
        <div class = 'head'>
          <div class = 'subtext'>
            2025
          </div>
          <div class = 'maintext'>
            NAK STUDIO
          </div>
        </div>
      </section>
      <section id = "section-3">
        <div id = 'top3'>
          <div id = 'left'>
            
          </div>
          <div id = 'right'>
            we are crafting <br /> emotional experiences that <br /> connect brands with people.
          </div>
        </div>
        <div id = 'bottom3'>
          <div id = 'left'>
            Dogstudio is a design & <br />technology firm working globally <br />from our offices based in <br />Belgium and Chicago.<br />
Our strong focus on producing <br />high quality & emotional <br />brandings, digital products and <br />experiences became a signature.
          </div>
          <div id = 'right'>
            
          </div>
        </div>
      </section>
    </main>
  )
}

export default App
