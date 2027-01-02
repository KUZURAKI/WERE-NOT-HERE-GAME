import { imgBg, menuButtonsStartGame, menuTitile, videoBg } from "./Menu.data";
import { useMenuAmbient } from "./Menu.logic";
import style from "./Menu.module.scss";

const Menu = () => {
  const videoRef = useMenuAmbient();

  return (
    <section className={style.menu}>
      <div className={`container ${style.container}`}>
        <div className={style.itemsMenu}>
          <div>
            <h1 aria-label={menuTitile.replaceAll("\n", " ")}>
              {menuTitile.split("\n").map((line, index) => (
                <span key={line}>
                  {index === 0
                    ? line.split(" ").map((word, wordIndex, words) => (
                        <span key={wordIndex}>
                          {wordIndex === 0 ? (
                            <>
                              <span>{word.slice(0, 1)}</span>
                              {word.slice(1)}
                            </>
                          ) : wordIndex === words.length - 1 ? (
                            <>
                              {word.slice(0, -1)}
                              <span>{word.slice(-1)}</span>
                            </>
                          ) : (
                            word
                          )}
                          {wordIndex < words.length - 1 && " "}
                        </span>
                      ))
                    : line}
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
      <video
        ref={videoRef}
        src={videoBg}
        poster={imgBg}
        autoPlay
        muted
        loop
        playsInline
        aria-hidden="true"
      />
    </section>
  );
};

export default Menu;
