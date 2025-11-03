import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import "./InfoBox.css";
import AcUnitIcon from '@mui/icons-material/AcUnit';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import WbSunnyIcon from '@mui/icons-material/WbSunny';

export default function InfoBox({info}){
    const initialImg = "https://images.unsplash.com/photo-1613082872842-646dce654eb6?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=870";

    const HotImg = "https://images.unsplash.com/photo-1504370805625-d32c54b16100?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1032";
    const coldImg = "https://images.unsplash.com/photo-1612208695882-02f2322b7fee?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1074";
    const rainImg = "https://media.istockphoto.com/id/498063751/photo/rainy-landscape.jpg?s=612x612&w=0&k=20&c=GHGBJVTGJrAXVcsBnRSPAGFe-42-8fJyH5UsnLrtzVU=";
    return(
        <div className="Info-Box">
            <div className="cardContainer">
                <Card sx={{ maxWidth: 350 }}>
                    <CardMedia
                        component="img"
                        alt="green iguana"
                        height="180"
                        image={
                            info.humidity > 80 ? rainImg : info.temp > 15 ? HotImg : coldImg
                        }
                    />
                    <CardContent>
                        <Typography gutterBottom variant="h5" component="div">
                        {info.city}&nbsp;
                        {
                            info.humidity > 80 ? <ThunderstormIcon/> : info.temp > 15 ? <WbSunnyIcon/> : <AcUnitIcon/>
                        }
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>

                        <p>Temparature = {info.temp}&deg;C</p>
                        <p>Humidity = {info.humidity}</p>
                        <p>Min Temp = {info.minTemp}&deg;C</p>
                        <p>Max Temp = {info.maxTemp}&deg;C</p>
                        <p>The Weather can be described as <i>{info.weather}</i> and feels like = {info.feelsLike}&deg;C</p>

                        </Typography>
                    </CardContent>

                </Card>
            </div>
        </div>
    );
}