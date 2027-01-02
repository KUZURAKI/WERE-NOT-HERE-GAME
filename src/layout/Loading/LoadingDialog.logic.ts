import { useState } from "react";
import { loadingDialog } from "./Loading.data";

export const useLoadingDialog = () => {
  const [dialog] = useState(() => loadingDialog[Math.floor(Math.random() * loadingDialog.length)]);

  return dialog;
};
