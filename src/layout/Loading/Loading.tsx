import { loadingIcon } from "./Loading.data";
import { useLoadingProgress } from "./Loading.logic";
import style from "./Loading.module.scss";

const Loading = () => {
  const percent = useLoadingProgress();

  return (
    <section className={style.loading}>
      <div className={`container ${style.container}`}>
        <div>
          <img src={loadingIcon} alt="" />
          <p>{percent}%</p>
        </div>
      </div>
    </section>
  );
};

export default Loading;
