import { Outlet } from "react-router-dom";
import { loadingIcon } from "./Loading.data";
import { useLoadingProgress } from "./Loading.logic";
import style from "./Loading.module.scss";

const Loading = () => {
  const percent = useLoadingProgress();

  if (percent === 100) return <Outlet />;

  return (
    <section className={style.loading}>
      <div className={`container ${style.container}`}>
        <div>
          <img src={loadingIcon} />
          <p>{percent}%</p>
        </div>
      </div>
    </section>
  );
};

export default Loading;
