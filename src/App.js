import React from 'react'
import{BrowserRouter,Routes,Route}from 'react-router-dom'
import ZegoClod from './ZegoClod'
import VideoRoom from './VideoRoom'

const App = () => {
  return (
   <BrowserRouter>
   <Routes>
<Route path="/"element={<ZegoClod/>}/>
<Route path="/room/:id" element={<VideoRoom/>}/>

   </Routes>
   
   </BrowserRouter>
  )
}

export default App