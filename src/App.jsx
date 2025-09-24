import React, { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Form_validation from './pages/Form_validation'
import Quiz from './pages/Quiz'
import Todo from './pages/Todo'

const App = () => {

   const current_theme = localStorage.getItem('current_theme');
  const [theme, setTheme] = useState(current_theme ? current_theme : 'light')

    useEffect(()=>{
    localStorage.setItem('current_theme', theme)
  },[theme]);

  return (
    <div className={`App-data ${theme}`}>
       <div className={`charts ${theme}`}>
      <Navbar theme={theme} setTheme={setTheme} />
      </div>
    <div className={`container ${theme}`}>
      <div className={`left-panel ${theme}`}>
            
      <Routes>
         <Route path='/' element={<Home/>} />
          <Route path='/form_validation' element={<Form_validation/>} />
          <Route path='/quiz' element={<Quiz/>} />
          <Route path='/todo' element={<Todo/>} />
        </Routes>
    </div>
    
    </div>
    </div>
  )
}

export default App

