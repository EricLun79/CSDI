const  ORTHO_MAP_URL = 'https://mapapi.geodata.gov.hk/gs/api/v1.0.0/xyz/imagery/WGS84/{z}/{x}/{y}.png';

const  MESH_MAP_URL = 'https://data.map.gov.hk/api/3d-data/3dtiles/f2/tileset.json?key=3967f8f365694e0798af3e7678509421';


const LOC_SEARCH_URL='https://geodata.gov.hk/gs/api/v1.0.0/locationSearch?q=';


//https://www.geodetic.gov.hk/transform/tformAPI_manual.pdf

const CONVERTOR_WGS84_URL='https://www.geodetic.gov.hk/transform/v2/?inSys=hkgrid&e=[XE]&n=[YN]';

const CONVERTOR_HK1980_URL="https://www.geodetic.gov.hk/transform/v2/?inSys=wgsgeog&lat=[LA]&long=[LO]"


const  FLIGHT_HT = 400;

//22.426244636567144, 114.24301498252196
const  LOOKDOWN_DEG = 60;   //-0.785

const  FLY_DURATION = 1;



//22., 114.

 let locations  = [
            { name:"Peni Hotel" , lat:22.295383805414495, lng:114.17176980658407 , select1:true, zoom:zoomHi, ht:300 } ,
            { name:"IFC2", lat:22.285294230017083, lng:114.15931116502095 ,select1:false, zoom:zoomHi , ht:1000},
            { name:"Wheel", lat:22.28524548245024, lng:114.1617341626299 , zoom:zoomHi },
            { name:"MOS MV", lat:22.427499676247287, lng:114.24382689125557 , select1:false,zoom:zoomHi},
            { name:"Oi Lok / TPYC", lat:22.38749556376338,lng:113.97323498779892 , select1:true, zoom:zoomHi , ht: 200},
             { name:"Tin Shing", lat:22.44783220195561,lng:114.00214149224317 , select1:true, zoom:zoomHi},
        ];



async function AdjustLL(LA, LO, HT1)
{

    let yd;
    //22.28524548245024 AdjustLL , 114.1617341626299
    
    let fh;

    
    fh = HT1 ? HT1 : FLIGHT_HT;

    console.log ('flying height :' + fh);
    yd = fh  / Math.tan(LOOKDOWN_DEG * Math.PI / 180);

    //alert (LA + ' AdjustLL , ' + LO);

    //22.28056 AdjustLL , 114.16031


    //alert ('yd' + yd);

    //alert(locResult[0].nameEN + ' ' +locResult[0].nameZH + ' : ' + locResult[0].x + ',' + locResult[0].y);
    let url1 = CONVERTOR_HK1980_URL.replace('[LA]' ,  LA).replace('[LO]' ,  LO);
    //ok = convertAPI_WGS84(url1);
    console.log ('AdjustLL:' + url1);


    try {
      let response1 = await fetch(url1);

      let data1 = await response1.json();



    //  debugger;

      //adjust the height 
      console.log (data1.hkE + ', ' + data1.hkN);


      let url2 = CONVERTOR_WGS84_URL.replace('[XE]' ,  data1.hkE).replace('[YN]' ,  data1.hkN-yd );

      console.log (data1.hkE + ', ' + data1.hkN-yd);
       console.log ('AdjustLL2 :' + url2);
      //return ("22.3,112.2")
      debugger;

      //console.log (data2.hkLat  +  ', ' + data2.hkLong);
      let response2 = await fetch(url2);

      let data2 = await response2.json();

      console.log (data2.wgsLat + ', ' + data2.wgsLong);

      viewer.camera.flyTo(
        {


          destination: Cesium.Cartesian3.fromDegrees(
            data2.wgsLong ,
            data2.wgsLat ,
            fh
          ),
          orientation: {
            heading: 0,
            pitch: (-1 * LOOKDOWN_DEG* Math.PI) /180 , //-0.785,
            roll: 0.0,
          },
          duration: FLY_DURATION
          }
      );

      // Request was successful
   


      //console.log(data1);
    } catch (error) {
      // If an error occurs, see the error in the console
      console.error(error);
    }




}


async function zoomHi()
{
    
  
    let wl = AdjustLL(this.lat,this.lng ,this.ht);

    //alert (wl);

    //debugger;



   // console.log('zoom & Highlite - zoom and hilight to [' + this.name + '] @ ' + wl[0]+ ' look down ' + LOOKDOWN_DEG + ' at height ' + FLIGHT_HT);





  //look down, about 80deg
   // return (1);
}
