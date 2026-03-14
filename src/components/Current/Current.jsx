import React from "react";
import s from "./Current.module.scss";
import { cloud, precipitation, pressure, sun, temp, wind } from '../../utils/reExport';
import { useSelector } from "react-redux";
import { weatherSelector } from "../../store/weather/weatherSlice";
import { getTime } from "../../utils/getTime";
import { getDirection } from "../../utils/getDirection";

const Current = () => {
  const {data} = useSelector(weatherSelector);

  const degree = Math.round(data?.current?.temp);
  const degree2 = data?.current?.temp.toFixed(1);

  const city = data.city;
  const time = getTime(data?.timezone);

  const direction = getDirection(data?.current?.wind_deg);
  const {icon} = data.current.weather[0];

  const items = [
    {
      img: temp,
      title: "Температура",
      desc: `${degree}° - ощущается как ${Math.round(data?.current?.feels_like)}°`,
    },
    {
      img: pressure,
      title: "Давление",
      desc: `${data?.current?.pressure} мм ртутного столба`,
    },
    {
      img: precipitation,
      title: "Осадки",
      desc: `${data?.current?.clouds}%`,
    },
    {
      img: wind,
      title: "Ветер",
      desc: `${data?.current?.wind_speed} м/с ${data?.current?.wind_deg}`,
    },
  ];

  return (
    <>
      <section className={s.current}>
        <div className={s.current__left}>
          <p className={s.current__left_temp}>{degree}°</p>
          <p className={s.current__left_today}>Сегодня</p>
          <p className={s.current__left_time}>Время: {time}</p>
          <p className={s.current__left_city}>Город: {city}</p>
          <img src={`https://openweathermap.org/payload/api/media/file/${icon}.png`} alt="" className={s.current__left_img}/>
        </div>

        <div className={s.current__right}>
          <img src={cloud} alt="" className={s.current__right_img}/>
          {items.map((item) => (
            <div className={s.current__right_item} key={item.title}>
              <div className={s.current__right_item_img}>
                <img src={item.img} alt="" />
              </div>
              <p className={s.current__right_item_title}>{item.title}</p>
              <p className={s.current__right_item_desc}>{item.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
};

export default Current;