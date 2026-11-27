import React from "react";
import styles from "./styles.module.scss";
import CurrentDateTime from "../CurrentDateTime";
import { NavLink } from "react-router-dom";

export const Header = () => {
  return (
    <header id={styles.navbar}>
      <nav className={`${styles.navbar_container} ${styles.container}`}>
        <NavLink to="/">
          <div className={styles.navbar_logo}>
            <img src="/images/logo_full.png" alt="Pulsar"></img>
          </div>
          {/* Pulsar */}
        </NavLink>

        <div id={styles.navbar_menu}>
          <ul className={styles.navbar_links}>
            <li className={styles.navbar_item}>
              <CurrentDateTime />
            </li>
            
          </ul>
        </div>
      </nav>
    </header>
  );
};

export default Header;
