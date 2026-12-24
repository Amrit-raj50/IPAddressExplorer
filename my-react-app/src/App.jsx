import {useState , useEffect} from 'react';
import Card from './component/Card';
import Map from './component/Map';

export default function App(){
    const [data , setData] = useState();
    const [inp , setInp] = useState("");

    const fetchData = async() => {
        try{
            const info = await fetch(`https://free.freeipapi.com/api/v1/json/${inp}`)
            const response = await info.json();
            console.log(response);
            setData(response);
        }catch(error){
            console.log(error);
        }
    }

    const myIp = async() => {
        try{
            const res = await fetch('https://api.ipify.org?format=json');
            const ipRes = await res.json();
            console.log("IP :" ,ipRes);
            const strIp = ipRes.ip;
            console.log("strIP :" ,strIp);
            setInp(strIp)
        }catch(error){
            console.log(error);
        }
    }

    useEffect(() => {
        console.log(data);
    },[data]);


    return(
        <div>
            <p>IPDetail</p>
            <input
            value={inp}
            onChange={(e) => setInp(e.target.value)}/>
            <button onClick={() => fetchData()}>search</button>
            <button onClick={() => myIp()}>MY IP</button>
            {
                data && (
                    <div>
                        <Card data={data.ipAddress}/>
                        <Card data={data.asnOrganization}/>
                        <Card data={data.countryName}/>
                        <Card data={data.asn}/>
                        <Map lat={data.latitude} lon={data.longitude}/>
                    </div>
                )
            }
        </div>
    )
}