import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [file,setFile]=useState(localStorage.getItem("resume")||"");
  const [resumeDetails,setResumeDetails]=useState("");
  console.log(resumeDetails,"Resume Details from App.jsx");

  async function uploadResume(){
    try{
      const formData=new FormData();
      formData.append("resume",file);

      const response=await fetch("http://localhost:4000/uploadResume",{
        method:"POST",
        body:formData,
      })

      const jsonData=await response.json();
      console.log(jsonData);

    }catch(err){
      console.log(err,"Error while calling API")
    }
  }

  useEffect(()=>{
    if(file){
      uploadResume();
    }
  },[file]);

  const getResumeDetails=()=>{
    chrome.runtime.sendMessage({
      type:"Resume-Details"
    },(response)=>{
      setResumeDetails(response);
    })
  }

  return (
    <div className="w-[380px] h-[520px] overflow-y-auto bg-gradient-to-br from-slate-900 via-slate-800 to-slate-700 p-4 text-white rounded-lg">

      
      <div className="text-center mb-5">
        <h2 className="text-xl font-bold tracking-wide">
          Resume ATS Analyzer
        </h2>
        <p className="text-xs opacity-80">
          Check how well your resume matches ATS systems
        </p>
      </div>

      {!file ? (

        /* Upload Card */
        <div className="bg-white/20 backdrop-blur-lg rounded-xl p-5 shadow-lg border border-white/20">

          <h3 className="font-semibold text-white mb-3">
            Upload Your Resume
          </h3>

          <input
            type="file"
            accept=".pdf"
            className="w-full text-sm text-white
  file:mr-4 file:py-2 file:px-4
  file:rounded-lg file:border-0
  file:text-sm file:font-semibold
  file:bg-white file:text-purple-600
  hover:file:bg-purple-100
  file:cursor-pointer
  cursor-pointer
  bg-white/10 backdrop-blur-md
  border border-white/30
  rounded-lg
  p-2
  transition"
            onChange={(e)=>{
              console.log(e.target.files[0]);
              localStorage.setItem("resume",JSON.stringify(e.target.files[0]));
              setFile(e.target.files[0]);
            }}
          />

        </div>

      ) : (

        <div className="bg-white/20 backdrop-blur-lg rounded-xl p-5 shadow-lg border border-white/20">

          {!resumeDetails ? (

            <button
              onClick={getResumeDetails}
              className="w-full bg-white text-purple-600 font-semibold py-2 rounded-lg hover:scale-105 transition"
            >
              Analyze Resume
            </button>

          ) : (

            <div className="space-y-4">

              {/* ATS Score */}
              <div className="text-center">

                <h4 className="text-sm opacity-80">
                  ATS SCORE
                </h4>

                <div className="text-4xl font-bold bg-white text-purple-600 inline-block px-4 py-1 rounded-lg mt-1">
                  {resumeDetails.score}
                </div>

                <p className="text-xs mt-2 opacity-80">
                  {resumeDetails.reason}
                </p>

              </div>

              {/* Matching Skills */}
              <div>
                <h3 className="font-semibold mb-2 text-green-200">
                  Matching Skills
                </h3>

                <div className="flex flex-wrap gap-2">
                  {
                    resumeDetails.matched_keywords.map((skill)=>
                      <span
                        key={skill}
                        className="bg-green-400 text-black text-xs px-2 py-1 rounded-full"
                      >
                        {skill}
                      </span>
                    )
                  }
                </div>
              </div>

              {/* Missing Skills */}
              <div>
                <h3 className="font-semibold mb-2 text-red-200">
                  Missing Keywords
                </h3>

                <div className="flex flex-wrap gap-2">
                  {
                    resumeDetails.missing_keywords.map((keyword)=>
                      <span
                        key={keyword}
                        className="bg-red-400 text-black text-xs px-2 py-1 rounded-full"
                      >
                        {keyword}
                      </span>
                    )
                  }
                </div>
              </div>

              {/* Reset Button */}
              <button
                onClick={()=>{
                  localStorage.clear();
                  setFile("");
                }}
                className="w-full bg-black/40 hover:bg-black/60 text-white py-2 rounded-lg transition"
              >
                Reset
              </button>

            </div>

          )}

        </div>

      )}

    </div>
  )
}

export default App


// import { useEffect, useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [file, setFile] = useState(localStorage.getItem("resume") || "");
//   const [resumeDetails, setResumeDetails] = useState("");
//   console.log(resumeDetails, "Resume Details from App.jsx");
//   async function uploadResume() {

//     try {
//       const formData = new FormData();
//       formData.append("resume", file);
//       const response = await fetch("http://localhost:4000/uploadResume", {
//         method: "POST",
//         body: formData,
//       })
//       const jsonData = await response.json();
//       console.log(jsonData);
//     } catch (err) {
//       console.log(err, "Error while calling API")
//     }

//   }
//   useEffect(() => {
//     if (file) {
//       uploadResume();
//     }
//   }, [file]);

//   // useEffect(()=>{
//   //   chrome.runtime.sendMessage({
//   //     type:"Resume-Details"
//   //   },(response)=>{
//   //     console.log(response);
//   //     setResumeDetails(response);
//   //   })
//   // })

//   const getResumeDetails = () => {
//     chrome.runtime.sendMessage({
//       type: "Resume-Details"
//     }, (response) => {
//       setResumeDetails(response);
//     })
//   }
//   return (
//     <div className="w-[380px] h-[520px] bg-gray-50 text-gray-800 p-4 overflow-y-auto">
//       <h2 className="text-xl font-bold text-center text-blue-600 mb-4">
//         Resume ATS Analyzer
//       </h2>

//       <p className="text-sm text-center text-gray-500 mb-4">
//         Upload your resume to check ATS compatibility
//       </p>
//       {!file ? <div className="bg-white p-4 rounded-lg shadow-sm border">
//         <h3 className="text-md font-semibold mb-3">Upload Your Resume</h3>
//         <input type="file" accept='.pdf'
//           className="w-full text-sm border rounded p-2 cursor-pointer file:bg-blue-500 file:text-white file:px-3 file:py-1 file:border-0 file:rounded"
//           onChange={(e) => {
//             console.log(e.target.files[0]);
//             localStorage.setItem("resume", JSON.stringify(e.target.files[0]));
//             setFile(e.target.files[0]);
//           }} />
//       </div> :
//         <div >
//           {
//             !resumeDetails ? <button
//               className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded transition"
//               onClick={getResumeDetails}>Get Resume Analysis</button> :

//               <div className="space-y-4">

//                 <div className="text-center">
//                   <h4 className="text-lg font-semibold">
//                     ATS Score
//                   </h4>

//                   <p className="text-3xl font-bold text-green-600">
//                     {resumeDetails.score}
//                   </p>

//                   <p className="text-sm text-gray-500 mt-2">
//                     {resumeDetails.reason}
//                   </p>
//                 </div>

//                 <div>
//                   <h3 className="font-semibold text-green-600 mb-2">Matching Skills</h3>
//                   <ol className="list-decimal list-inside space-y-1 text-sm">

//                     {
//                       resumeDetails.matched_keywords.map((skill) => <li key={skill}>{skill}</li>)
//                     }
//                   </ol>
//                 </div>

//                 <div>
//                   <h3 className="font-semibold text-red-500 mb-2">Missing Keywords</h3>
//                   <ul className="list-disc list-inside space-y-1 text-sm">
//                     {
//                       resumeDetails.missing_keywords.map((keyword) => <li key={keyword}>{keyword}</li>)
//                     }
//                   </ul>
//                 </div>
//                 <button
//                   className="w-full bg-red-500 hover:bg-red-600 text-white py-2 rounded mt-3"
//                   onClick={() => {
//                     localStorage.clear();
//                     setFile("");
//                   }}>Reset</button>
//               </div>
//           }
//         </div>
//       }
//     </div>
//   )
// }

// export default App
