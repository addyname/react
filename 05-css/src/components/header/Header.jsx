import style from '../header/Header.module.css'

const Header = () => {
  return (
    <>
      <div className={style.header}>
        <h1>Header</h1>
        <button className={style.btn}>Header</button>
      </div>
    </>
  );
};

export default Header 