import {
  imgBg,
  startedMenuButtonsStartGame,
  startedMenuTitle,
  videoBg,
} from "./StartedMenu.data";
import { useStartedMenu } from "./StartedMenu.logic";
import style from "./StartedMenu.module.scss";

const StartedMenu = () => {
  const {
    videoRef,
    sectionRef,
    sceneRef,
    isStarting,
    startTransition,
    finishTransition,
  } = useStartedMenu();

  return (
    <section
      ref={sectionRef}
      className={style.startedMenu}
      data-starting={isStarting}
    >
      <div className={`container ${style.container}`}>
        <div className={style.itemsStartedMenu}>
          <div>
            <h1 aria-label={startedMenuTitle.replaceAll("\n", " ")}>
              {startedMenuTitle.split("\n").map((line, index) => (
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
            {startedMenuButtonsStartGame(false).map(({ value, title }) => (
              <button
                key={value}
                type="button"
                value={value}
                disabled={isStarting}
                onClick={() => startTransition(value)}
              >
                {title}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div ref={sceneRef} className={style.scene}>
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
      </div>
      <div
        className={style.blackout}
        onTransitionEnd={finishTransition}
        aria-hidden="true"
      />
    </section>
  );
};

export default StartedMenu;
