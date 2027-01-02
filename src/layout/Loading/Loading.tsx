import { Outlet } from "react-router-dom";
import { loadingIcon } from "./Loading.data";
import { useLoadingDialog } from "./LoadingDialog.logic";
import { useLoadingProgress } from "./Loading.logic";
import { useLoadingTransition } from "./LoadingTransition.logic";
import style from "./Loading.module.scss";

const Loading = () => {
  const percent = useLoadingProgress();
  const dialog = useLoadingDialog();
  const { isLeaving, isFinished, finishTransition, transitionStyle } = useLoadingTransition(percent);

  if (isFinished) return <Outlet />;

  return (
    <section className={style.loading} data-leaving={isLeaving} style={transitionStyle} onAnimationEnd={finishTransition}>
      <div className={`container ${style.container}`}>
        <div className={style.dialog}>
          <p>{dialog?.npc}</p>
          <p>{dialog?.text}</p>
        </div>
        <div className={style.progress}>
          <img src={loadingIcon} />
          <p>{percent}%</p>
        </div>
      </div>
    </section>
  );
};

export default Loading;
