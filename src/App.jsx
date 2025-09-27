import React, { useState } from "react"
import Search from "./components/Search";
const App=()=>{
  const [searchTerm,setSearchTerm]=useState('');
  return (
    <main>
    <div className="pattern">
      <div className="wrapper">
        <header>
          <img src="../public/hero-img.png" alt=" Hero Banner"/>
          <h1> Find <span className="text-gradient">Movie</span>You'll Enjoy without the Hassle</h1>
        </header>
        <Search searchTerm={searchTerm} serSearchTerm={setSearchTerm}/>

      </div>
    </div>
    </main>
  )
}
export default App;