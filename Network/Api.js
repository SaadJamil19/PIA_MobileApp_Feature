import { MD5 } from "react-native-crypto-js";


export const ApiCalling= async(url)=>{
const response = await fetch(url)
const result = await response.json()
return result;
}





export const ApiTokenGenerate= ()=>{
const input = "pia123@";
  const md5Hash = MD5(input).toString().toUpperCase(); // Convert to MD5 and uppercase
 return md5Hash;
}




//import { ApiCalling ,ApiTokenGenerate} from './Network/Api';


//useEffect(() => {
  // CallApi()
  //},[]);

  // const CallApi= async()=>{
  //  const res=  await ApiCalling(`https://piacconnect.piac.com.pk/SystemSupportMobileApi/WebService1.asmx/CreateSupportTicket?Subject=${1}&Body=&Pno=&token=${ApiTokenGenerate()}`)
  // console.location(res)
  // }
