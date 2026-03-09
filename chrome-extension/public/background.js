chrome.runtime.onMessage.addListener((message,sender,sendResponse)=>{
    console.log(message,sender,sendResponse,"Checking ...");
    
    // if(message.type=="Check Score"){     
        callApi(message,sendResponse);
        return true;
    //}
})
 let res;
 let data;
async function callApi(message,sendResponse){
    console.log("Hello");
    //const resumeFileLink=chrome.runtime.getURL("MERN Resume.pdf");
    //Step:1 => fetch(resumeFileLink)
    //fetch returns the data in chunks
    //const response=await fetch(resumeFileLink)

    //Step:2 => Convert resumeFileLink into blob
    //Read chunk binary data from fetch and store it in memory  in single blob object
    //const blob=await response.blob();
    //Step:3 => Convert blob to base64
    // const base64=await base64Conversion(blob);
     //console.log(base64);
   
    //Step:4 => Send both jobDescription and base64 url to AI API
    
     if(message.type=="Check Score"){  

         res=await fetch('http://localhost:4000/calculateScore',{
                method:"POST",
                body:JSON.stringify({jd:message.jobDescription}),
                headers:{"Content-Type":"application/json"}
            });

             data=await res.json();
        console.log(data,"response data from backend");
        }

      
        
       // score:`${resJson.ats_score}%`
        if(message.type=="Check Score"){

            sendResponse(`${data.data.score}%`)
        }
        if(message.type=="Resume-Details"){
            sendResponse(data.data);
        }
}

// function base64Conversion(blob){
//     return new Promise((res,rej)=>{
//         const reader=new FileReader();
//         reader.onloadend=()=>res(reader.result);
//         reader.onerror=rej;
//         reader.readAsDataURL(blob);
//     })
// }

