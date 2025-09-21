//import logo from './logo.svg';
import './App.css';

import React from 'react'
import Navbar from './components/Navbar';
import News from './components/News';
import{
  BrowserRouter as Router,
  Route,
  Routes
} from 'react-router-dom';
// import LoadingBar from 'react-top-loading-bar'


 const App = (props) => {
   const pageSize = 5;

  //  state = {
  //   progress:0,
  //  }

  // setProgress = (progress)=>{
  //   this.setState({progress:progress})
  // }
 
  

    return (
      <div>
        <Router>
          <Navbar />
          {/* <LoadingBar
            color="#f11946"
            progress={this.state.progress}
          /> */}
          <Routes>
            <Route exact path="/" element={<News key="sports" pageSize={pageSize} country="us" category="sports" />} />
            <Route exact path="/business" element={<News  key="business" pageSize={pageSize} country="us" category="business" />}/>
            <Route exact path="/entertainment" element={<News key="entertainment" pageSize={pageSize} country="us" category="entertainment" />}/>  
            <Route exact path="/general" element={<News key="general" pageSize={pageSize} country="us" category="general" />}/>
            <Route exact path="/health" element={<News key="health" pageSize={pageSize} country="us" category="health" />}/>
            <Route exact path="/science" element={<News key="science" pageSize={pageSize} country="us" category="science" />}/>
            <Route exact path="/sports" element={<News key="sports" pageSize={pageSize} country="us" category="sports" />}/>
            <Route exact path="/technology" element={<News key="technology" pageSize={pageSize} country="us" category="technology" />}/>
          </Routes>
        </Router>
      </div>
    )
}

export default App

