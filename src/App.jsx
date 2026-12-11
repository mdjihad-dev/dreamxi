import { Suspense, useState } from "react";
import Banner from "./component/banner/Banner"
import Nabvar from "./component/navbar/Nabvar"
import AvaliablePlayer from "./component/avaliablePlayers/AvaliablePlayer";
import { ToastContainer } from "react-toastify";

  const avaliableData = async() => {
    const responseData = await fetch('/data.json')
    return responseData.json();
  }

  
  function App() {
    
    const playerData = avaliableData();

    const [coin, setCoin] = useState(100000);

  return (
    <>
    <div className="w-11/12 mx-auto">
    
        <Nabvar coin={coin}></Nabvar>

        <Banner></Banner>

        <Suspense fallback={<p>Lodding...</p>}>
          <AvaliablePlayer coin={coin} setCoin={setCoin} playerData={playerData}></AvaliablePlayer>
        </Suspense>
        
        <ToastContainer />
    </div>
    </>
  )
}

export default App
