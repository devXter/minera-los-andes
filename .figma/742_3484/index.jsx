import React from 'react';

import styles from './index.module.scss';

const Component = () => {
  return (
    <div className={styles.navigationDrawer}>
      <div className={styles.grupBotoms}>
        <div className={styles.butomNavigationDrawe}>
          <img src="../image/mg1meiji-yjvf0m7.svg" className={styles.icon} />
          <p className={styles.text}>Dashboard</p>
        </div>
        <div className={styles.butomNavigationDrawe2}>
          <img src="../image/mg1meiji-ovvxvpe.svg" className={styles.icon} />
          <p className={styles.text2}>Personas</p>
        </div>
        <div className={styles.butomNavigationDrawe2}>
          <img src="../image/mg1meiji-0jfz944.svg" className={styles.icon} />
          <p className={styles.text2}>Turnos</p>
        </div>
        <div className={styles.butomNavigationDrawe2}>
          <img src="../image/mg1meiji-aknzw92.svg" className={styles.icon} />
          <p className={styles.text2}>Reportes</p>
        </div>
      </div>
      <div className={styles.grupBotoms2}>
        <div className={styles.butomNavigationDrawe3}>
          <img src="../image/mg1meiji-1wbgi02.svg" className={styles.icon2} />
          <p className={styles.text3}>Dashboard</p>
        </div>
        <div className={styles.butomNavigationDrawe4}>
          <img src="../image/mg1meiji-zl98de3.svg" className={styles.icon2} />
          <p className={styles.text4}>Personas</p>
        </div>
        <div className={styles.butomNavigationDrawe4}>
          <img src="../image/mg1meiji-lt5r0g7.svg" className={styles.icon2} />
          <p className={styles.text4}>Turnos</p>
        </div>
        <div className={styles.butomNavigationDrawe4}>
          <img src="../image/mg1meiji-s5l6gvt.svg" className={styles.icon2} />
          <p className={styles.text4}>Reportes</p>
        </div>
      </div>
      <div className={styles.grupBotoms3}>
        <div className={styles.butomNavigationDrawe5}>
          <img src="../image/mg1meiji-30u8sih.svg" className={styles.icon3} />
          <p className={styles.text5}>Dashboard</p>
        </div>
        <div className={styles.butomNavigationDrawe6}>
          <img src="../image/mg1meiji-3fs3rws.svg" className={styles.icon3} />
          <p className={styles.text6}>Personas</p>
        </div>
        <div className={styles.butomNavigationDrawe6}>
          <img src="../image/mg1meiji-ppwf2k4.svg" className={styles.icon3} />
          <p className={styles.text6}>Turnos</p>
        </div>
        <div className={styles.butomNavigationDrawe6}>
          <img src="../image/mg1meiji-ui9xj31.svg" className={styles.icon3} />
          <p className={styles.text6}>Reportes</p>
        </div>
      </div>
    </div>
  );
}

export default Component;
