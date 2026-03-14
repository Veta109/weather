import React from 'react';
import s from "./Week.module.scss";
import Day from "./Day.jsx";
import { useSelector } from 'react-redux';
import { weatherSelector } from '../../store/weather/weatherSlice.js';

const Week = () => {
  const { data } = useSelector(weatherSelector);
  return (
    <div className={s.week}>
      {data.daily.map((item, i) => (
        i < 7 && <Day key={i} day={item} i={i}/>
      ))}
    </div>
  );
};

export default Week;