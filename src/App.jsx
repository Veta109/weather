import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar/Navbar';
import Current from './components/Current/Current';
import Week from './components/Week/Week';
import { useDispatch, useSelector } from 'react-redux';
import { getLatLon, weatherSelector } from './store/weather/weatherSlice';

const App = () => {
  const dispatch = useDispatch();
  const {data} = useSelector(weatherSelector);
  useEffect(() => {
   dispatch(getLatLon("Ташкент"));
  }, [])

  const [dark, setDark] = useState(false);
  
  return (
    <>
    {data? ( 
      <div className={`wrapper ${dark ? "dark" : ""}`}>
        <div className="container">
          <Navbar toggleTheme={() => setDark(prev => !prev)} />
          <main className='main'>
            <Current />
            <Week />
          </main>
        </div>
      </div>
      ) : (
        <h1>Загрузка</h1>
      )}
     
    </>
  );
};

export default App;
