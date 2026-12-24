export default function Map({lat = 24.78 , lon = 24.78}){
    return(
        <iframe
        title="Location Map"
        width="100%"
        height="350"
        style={{border :0 , borderRadius : '12px'}}
        loading="lazy"
        src={`https://google.com/maps?q=${lat},${lon}&z=13&output=embed`}
        />
    )
}