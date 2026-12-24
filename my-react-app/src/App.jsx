import {useState , useEffect} from 'react';
import Card from './component/Card';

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
            {
                data && (
                    <div>
                        <Card data={data.ipAddress}/>
                        <Card data={data.asnOrganization}/>
                        <Card data={data.countryName}/>
                        <Card data={data.asn}/>
                    </div>
                )
            }
        </div>
    )
}