import React from "react";
import Welcome from "./welcome";
import Loginnnn from "./Loginnnn";

function MainPage() {
  const isLoggedIn = true;   

  return (
    <div>
      {isLoggedIn ? <Welcome /> : <Loginnnn />}
    </div>
  );
}

export default MainPage;