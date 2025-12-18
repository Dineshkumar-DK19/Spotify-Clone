import React from 'react'
import Navbar from './Navbar'
import {Route,Routes} from 'react-router-dom'
import DisplayHome from './Displayhome'
import DisplayAlbum from './DisplayAlbum'


const Display = () => {
  return (
    <div>
        <Routes>
            <Route path='/' element={<DisplayHome/>}></Route>
            <Route path='/album/:id' element={<DisplayAlbum/>}></Route>
        </Routes>
    </div>
  )
}

export default Display