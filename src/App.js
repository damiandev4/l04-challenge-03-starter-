import "./styles.css";
import { useState, useEffect } from "react";
import { Loader } from "react-feather";
import UserDetails from "./UserDetails";

const App = () => {
  const [data, setData] = useState({});
  const [status, setStatus] = useState ("loading"); //loading, success, error
  
  const fetchData = async() => {
    try {
      setStatus("loading")
      const request = await fetch("https://randomuser.me/api/")
      const {results} = await request.json();
      if (request.status === 200) {
        setData(results[0])
        setStatus("success")
      }

    }catch(e) {
      console.log(e)
      setSataus("error")
    }
  }
  
  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="App">
      {status === "success" && <UserDetails data={data} fetchData={fetchData}/>} 
      {status === "loading" && <Loader />}
      {status === "error" && <p>Something went wrong.</p>}
    </div>
  );
};

export default App;
