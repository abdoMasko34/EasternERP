import { useEffect, useState } from "react";
import { CancelIcon } from "../../../assests/imgs";

const Notification = ({ message }) => {
  const [visible, setVisible] = useState(false);
  const [showing, setShowing] = useState(false); 
  useEffect(() => {
    if (message) {
      setVisible(true);
      setShowing(true); 

      const timer = setTimeout(() => {
        setShowing(false); 
        setTimeout(() => {
          setVisible(false); // Remove from DOM after fade-out
        }, 1000); // Match this duration to the transition effect
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [message]);

  return (
    <div
      className={`px-5 fixed
      bottom-10 left-10 h-20 w-1/4 
    bg-green-600 rounded
    text-white
    flex items-center
    justify-between
   transition-all ease-in-out
   ${visible ? "translate-y-0 opacity-100" : "translate-y-20 opacity-0"}
   `}
      style={{ pointerEvents: visible ? "auto" : "none" }}
    >
      <p>{message}</p>
      <button
        className="rounded-full w-8 h-8
             flex justify-center items-center
             transition-all ease-in-out duration-150
            shadow-inner 
            hover:drop-shadow-xl"
      >
        <CancelIcon
          className="transition ease-out duration-150  
                w-100 h-100 fill-white hover:fill-gray-200"
          onClick={() => setVisible(false)}
        />
      </button>
    </div>
  );
};

export default Notification;
