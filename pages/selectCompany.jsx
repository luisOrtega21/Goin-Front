import React from "react";
import { useQuery } from "react-query";
import { BASE_URL_EMPLOYEES, companyName } from "../config/variables";
import { useCookie, useCookieStorage } from "../hooks/useStorage";
import loginImg from "../public/images//Layer2.png";
import Image from "next/image";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { CircularProgress } from "@material-ui/core";
import { useRouter } from "next/router";
import Head from 'next/head'

const SelectCompany = () => {
  const [token] = useCookie({ key: "goin-token" });
  const [userEmail] = useCookie({ key: "goin-email" });
  const { setCookie } = useCookieStorage();
  const { push } = useRouter();
  const {
    data: company,
    isLoading: loadingCompany,
    error: errorCompany,
    refetch: getcompany,
  } = useQuery("getCompany", async () => {
    const res = await fetch(`${BASE_URL_EMPLOYEES}/api/Company`, {
      headers: { Authorization: token },
    });
    return await res.json();
  });

  const {
    data: getCompanyByEmail,
    isLoading: loadingCompanyByEmail,
    error: errorCompanyByEmail,
    refetch: refetchCompanyByEmail,
  } = useQuery("getCompanyByEmail", async () => {
    const res = await fetch(`${BASE_URL_EMPLOYEES}/api/Identity/GetCompanyByEmail?email=${userEmail}`, {
      headers: { Authorization: token },
    });
    return await res.json();
  });




  const LogoGenerator = ({ companyName }) => {
    const firstLetter = companyName.charAt(0);
    const randomColor = Math.floor(Math.random() * 16777215).toString(16);

    return (
      <div
        className="rounded-full  w-10 h-10 object-cover  flex items-center justify-center"
        style={{ background: `#` + randomColor }}
      >
        <p className="text-white">{firstLetter}</p>
      </div>
    );
  };
  const handleSelected = (companyId) => {
    setCookie("companyId", companyId);
    push("/home");
  };
  const ShowCompany = ({ company,getCompanyByEmail }) => {
  
if(company.length>0 && getCompanyByEmail ){



  const cleanNameCompaniesByEmail= getCompanyByEmail?.companyName?.map((comp)=>{
    const compToArray=comp.split('')
    const CompWithoutGoin=compToArray.slice(5).join('')
    return CompWithoutGoin
  })
  

//const sameCompany =cleanNameCompaniesByEmail?.map((companyByEmail)=>{
  //console.log(companyByEmail)
  //const isTheSameCompany=companiesTest.filter((company)=>company.name===companyByEmail)
 //if(isTheSameCompany.length>0){
  //return isTheSameCompany[0]
 //}else{
  //console.log('aca')
  //return
 //}
  
//})


const sameCompany =company?.filter((comp)=>{
  const isTheSameCompany=cleanNameCompaniesByEmail.find((companyByEmail)=>companyByEmail===comp.name)
  if(isTheSameCompany!==undefined){
    return comp
  }
} 
)

if(sameCompany.length>0){
  return sameCompany?.map((comp) => {
    
      return (
        <div
          key={comp.id}
          onClick={() => handleSelected(comp.id)}
          className=" cursor-pointer w-full px-8  hover:bg-loginBtnHover hover:text-white"
        >
          <div className="flex flex-row items-center justify-between border-b border-gray-300  py-4">
            <div className="flex items-center">
              {comp.logo ? (
                <img
                  className="rounded-full  w-10 h-10 object-cover"
                  src={comp.logo}
                ></img>
              ) : (
                <LogoGenerator companyName={comp.name}></LogoGenerator>
              )}
              <p className="text-sm mx-4">{comp.name}</p>
            </div>

            <ArrowForwardIcon
              style={{ color: "rgb(156 163 175)" }}
            ></ArrowForwardIcon>
          </div>
        </div>
      );
    });
}else{
  return <div className="flex items-center justify-center text-center"> <p>No cuentas con alguna empresa disponible.</p></div>
}
   
}else{
    return <div className="flex items-center justify-center"> <CircularProgress></CircularProgress></div>
}
   
  };
  if (company) {
    
    return (
      <>
         <Head>
        <title>{companyName}-Seleccionar empresa</title>
      </Head>
      <div className=" w-full h-screen flex items-center justify-center">
        <div className="w-full md:border md:border-gray-300 md:rounded-md md:w-2/5 	 xl:w-1/5 	 flex flex-col  justify-center		">
          <div className=" flex flex-col items-center justify-between h-4/5 ">
            <div className="w-full flex flex-col items-center justify-center ">
              <div className="w-12 h-12 mb-4 mt-12">
                <Image className="   object-cover" src={loginImg}></Image>
              </div>
              <p className="text-xl">Selecciona una empresa</p>
            </div>
            <div className="w-full pb-12 mt-12 mb-12">
              <ShowCompany company={company} getCompanyByEmail={getCompanyByEmail}></ShowCompany>
            </div>
          </div>
        </div>
      </div>
      </>
    );
    
  }
  if (loadingCompany) {
    return (
      <>
      <Head>
      <title>{companyName}-Seleccionar empresa</title>
    </Head>
      <div className=" w-full h-screen flex items-center justify-center">
        <CircularProgress></CircularProgress>
      </div>
      </>
    );
  }
};
export default SelectCompany;
