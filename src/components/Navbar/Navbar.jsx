import React, { useRef, useState } from 'react';
import nav from "./Navbar.module.scss";
import { drop, logo } from '../../utils/reExport';
import { useDispatch } from 'react-redux';
import { getLatLon } from '../../store/weather/weatherSlice';

const Navbar = ({ toggleTheme }) => {
  const inputRef = useRef(null);
  const [city, setCity] = useState("");
  const dispatch = useDispatch();

  const inputHandler = () => {
    setCity(inputRef.current.value);
  };

  const submit = (e) => {
    e.preventDefault();
    dispatch(getLatLon(city));
    setCity((inputRef.current.value = ""));
  };

  return (
    <>
      <nav className={nav.nav}>
        <a href="#" className={nav.nav__logo}>
          <img src={logo} alt="" />
          <span className={nav.nav__logo_span}>React Weather</span>
        </a>
        <div className={nav.nav__search}>
          <img src={drop} alt=""  onClick={toggleTheme}/>
          <form className={nav.nav__search_form} onSubmit={(e) => submit(e)}>
            <input type="text"
              placeholder="Выбрать город"
              ref={inputRef}
              onChange={() => inputHandler()}
              className={nav.nav__search_form_input} />
          </form>
        </div>
      </nav>
    </>
  )
}

export default Navbar;