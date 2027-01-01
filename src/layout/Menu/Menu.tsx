import { imgBg, menuButtonsStartGame, menuTitile } from "./Menu.data";
import style from "./Menu.module.scss";

const Menu = () => {
  return (
    <section className={style.menu}>
      <div className={`container ${style.container}`}>
        <div className={style.itemsMenu}>
          <div>
            <h1 aria-label={menuTitile.replaceAll("\n", " ")}>
              {menuTitile.split("\n").map((line, index) => (
                <span key={line}>
                  {index === 0 && line.length > 1 ? (
                    <>
                      <span>{line.slice(0, 1)}</span>
                      {line.slice(1, -1)}
                      <span>{line.slice(-1)}</span>
                    </>
                  ) : (
                    line
                  )}
                </span>
              ))}
            </h1>
          </div>
          <div>
            {menuButtonsStartGame(false).map(({ value, title }) => (
              <button key={value} type="button" value={value}>
                {title}
              </button>
            ))}
          </div>
        </div>
      </div>
      <img src={imgBg} />
    </section>
  );
};

export default Menu;
