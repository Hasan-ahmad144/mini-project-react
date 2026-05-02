// nothing

// import TextField from "@mui/material/TextField";
// import Button from "@mui/material/Button";
// import { useState } from "react";

// export default function SearchBox({updateInfo}) {

//     let [city,setCity]=useState("");
    
//    let [error,setError]=useState( false);

//    const URL ='http://api.openweathermap.org/geo/1.0/direct?q={city name},{state code},{country code}&limit={limit}&appid={API key}';  // API geocoding open Weather
//    const API_Key="7ed891999099a94bcf59fcb729e6b012";  // API call

// let getWeatherInfo=async () => {

//     try {
//          let response=await fetch (
//          `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_Key}&units=metric`
//     );


    
    

    
//      let jsonResponse = await response.json(); 
//     //  console.log(jsonResponse);


//      let result=  {

//         city : city ,

//         temp :jsonResponse.main.Temp,
//         tempMin:jsonResponse.main_min,
//         tempMax:jsonResponse.main.temp_max,
//         humidity:jsonResponse.main.humidity,
//         feelsLike:jsonResponse.main.feelsLike,
//         weather :jsonResponse.main.weather[0].description,
//      };

//      console.log(result);
//      return  result;
//     } catch (error)  {
//         setError("No such place in our API");
//     }
    
    


// };

    
    // let handleChange =(evt) =>{
    //     setCity(evt.target.value);
    // };

    // let handleSubmit = async(evt)=> {

    //     try {
    //     evt.preventDefault();
      

      

    //     console.log(city);
    //     setCity(" ");
      
    //   let info= await getWeatherInfo();
    //    updateInfo(newInfo);
    //     } catch (err){
    //         setError("No such place in our API");
            
    //     }
    

    // };



    // return (
    //      <div className="SearchBox">
           

    //         <form onSubmit={handleSubmit}>
    //         <TextField id="outlined-basic" label="City Name" variant="outlined"
    //           required
    //           value ={city}
    //            onChange={handleChange}
               
               
    //            />

    //         <br></br>
    //         <Button variant="contained" type="Submit">Search

    //         </Button>
    //         {error&&<P style={{color:"red"}}>NO such place </P>}
    //         </form>
    //         </div>
    //    );

        
    
// }




































import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import { useState } from "react";

export default function SearchBox({ updateInfo }) {

  let [city, setCity] = useState("");
  let [error, setError] = useState(false);

  const API_Key = "7ed891999099a94bcf59fcb729e6b012";

  let getWeatherInfo = async () => {
    try {
      let response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_Key}&units=metric`
      );

      let jsonResponse = await response.json();

      let result = {
        city: city,
        temp: jsonResponse.main.temp,
        tempMin: jsonResponse.main.temp_min,
        tempMax: jsonResponse.main.temp_max,
        humidity: jsonResponse.main.humidity,
        feelsLike: jsonResponse.main.feels_like,
        weather: jsonResponse.weather[0].description,
      };

      return result;

    } catch (error) {
      setError(true);
    }
  };

  let handleChange = (evt) => {
    setCity(evt.target.value);
  };

  let handleSubmit = async (evt) => {
    try {
      evt.preventDefault();

      let info = await getWeatherInfo();
      updateInfo(info);

      setCity("");
      setError(false);

    } catch (err) {
      setError(true);
    }
  };

  return (
    <div className="SearchBox">

      <form onSubmit={handleSubmit}>
        <TextField
          id="outlined-basic"
          label="City Name"
          variant="outlined"
          required
          value={city}
          onChange={handleChange}
        />

        <br /><br />

        <Button variant="contained" type="submit">
          Search
        </Button>

        {error && <p style={{ color: "red" }}>No such place found</p>}
      </form>

    </div>
  );
}