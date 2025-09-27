import React from 'react';

import styles from './index.module.scss';

const Component = () => {
  return (
    <div className={styles.grupBotoms}>
      <div className={styles.butomNavigationDrawe}>
        <img src="../image/mg1mbwwv-tfgrdl4.svg" className={styles.icon} />
        <p className={styles.text}>Dashboard</p>
      </div>
      <div className={styles.butomNavigationDrawe2}>
        <img src="../image/mg1mbwwv-eyvtmjq.svg" className={styles.icon} />
        <p className={styles.text2}>Personas</p>
      </div>
      <div className={styles.butomNavigationDrawe2}>
        <img src="../image/mg1mbwwv-3k3zhp7.svg" className={styles.icon} />
        <p className={styles.text2}>Turnos</p>
      </div>
      <div className={styles.butomNavigationDrawe2}>
        <img src="../image/mg1mbwwv-njwseab.svg" className={styles.icon} />
        <p className={styles.text2}>Reportes</p>
      </div>
    </div>
  );
}

export default Component;
