import {Outlet} from "react-router";
import {LeftSide} from "./components/LeftSide.jsx";
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
function App() {

  return (
      <>
          <div className='container'>
              <div className='row'>
                  <div className='col col-sm-12 col-lg-4'>
                      <LeftSide/>
                  </div>
                  <div className='col col-sm-12 col-lg-8' style={{minWidth: '420px'}}> {/*bg-body-secondary*/}
                      <Outlet/>
                  </div>
              </div>
          </div>
      </>
  )
}

export default App
