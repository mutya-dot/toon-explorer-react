import { useEffect } from "react";
import { toTitleCase } from "../Utils/FormatText";

const Greetings = ({ pageTitle = "Home" }) => {
  useEffect(() => {
    document.title = `${toTitleCase(pageTitle)} | Cartoon Characters`;
  }, [pageTitle]);

  return null;
};

export default Greetings;