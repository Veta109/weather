import React from 'react';
import s from "./Week.module.scss";
import { sun } from '../../utils/reExport';
import { getDate } from '../../utils/getDate';

const Day = ({ day, i }) => {
  console.log(day);
  const { description, icon } = day.weather[0];
  const tempMax = Math.round(day.temp.max);
  const tempMin = Math.round(day.temp.min);
  const weekDay = i ==0 ? "Сегодня" : i == 1 ? "Завтра" : getDate(day.dt, "week");
  const monthDay = getDate(day.dt, "day");
  const month = getDate(day.dt, "month");

  return (
    <div className={s.week__item}>
      <p className={s.week__item_day}>{weekDay}</p>
      <p className={s.week__item_date}>{monthDay} {month}</p>
      <img src={`https://openweathermap.org/payload/api/media/file/${icon}.png`} alt="" className={s.week__item_img} />
      <p className={s.week__item_tempMax}>{tempMax}°</p>
      <p className={s.week__item_tempMin}>{tempMin}°</p>
      <p className={s.week__item_desc}>{description}</p>
    </div>
  )
}

export default Day;