
// import SearchBox from "./SearchBox";
//  import  InfoBox from "./InfoBox";
import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

import ThunderstormSharpIcon from '@mui/icons-material/ThunderstormSharp';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import WbSunnyIcon from '@mui/icons-material/WbSunny';

import "./InfoBox.css"



export default function InfoBox({info}){

    const INIT_URL=
   " https://images.unsplash.com/photo-1714892208466-4d696c0ba2cb?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8ZHVzdHklMjBpbWFnZSUyMGRlbGhpfGVufDB8fDB8fHww";

    // let  info ={
    //   city: "delhi",

    //     feelsLike:24.85,
    //     temp: 25.05,
    //     tempMin:25.05,
    //     tempMax:25.05,
    //     humidity: 47,
    //     weather:"haze",
    // };

    let HOT_URL = "https://images.unsplash.com/uploads/14121010130570e22bcdf/e1730efe?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8aG90JTIwd2VhdGhlcnxlbnwwfHwwfHx8MA%3D%3D ";
    let COLD_URL="https://images.unsplash.com/photo-1612208695882-02f2322b7fee?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y29sZCUyMHdlYXRoZXJ8ZW58MHx8MHx8fDA%3D ";
    let RAIN_URL="https://images.unsplash.com/photo-1534088568595-a066f410bcda?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8UmFpbiUyMHdlYXRoZXJ8ZW58MHx8MHx8fDA%3D";

    return (
    <div className="InfoBox">
        

        <div className="cardContainer">

        <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}

        image={
          info.humidity>80
           ?RAIN_URL 
           : info.temp>15 
           ? HOT_URL
           :COLD_URL
          
          }    // media frog cod
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div"> 

        {info.city}{
          info.humidity >80 
          ? <ThunderstormSharpIcon/>
          :info.temp>15
          ? <WbSunnyIcon/>
          :<AcUnitIcon/>

        }     
         
  


        </Typography>
        { info.city}
        <Typography variant="body2"  color= 'text.secondary' component={"span"} >

     
         {/* <div >Humidity={info.humidity}</div> */}

         {/* <div >Temperature:{info.temp}&deg;</div> */}
         <p>Humidity:{info.humidity}</p>
         <p>Min Temp:{info.tempMin}°C</p>
         <p>FeelsLike:{info.feelsLike}°C</p>   

           <p>Weather:{info.weather}</p>
         
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="small">Share</Button>
        <Button size="small">Learn More</Button>
      </CardActions>
    </Card>
</div>
    </div>

    );
   
}