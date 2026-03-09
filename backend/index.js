require('dotenv').config();
const express=require('express');
const cors=require('cors');
const {PDFParse} = require('pdf-parse');
const multer=require('multer');
const fs=require('fs');
const Groq = require("groq-sdk");
const app=express();

app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ limit: "10mb", extended: true }));
 let fname;
const storage=multer.diskStorage({
  destination:"files/",
  filename:(req,file,cb)=>{
     fname=Date.now().toString()+"-"+file.originalname;
    cb(null,fname);
  }
})
const uploadResume=multer({storage});

const groq = new Groq({
    apiKey:process.env.API_KEY
});

app.post('/uploadResume',uploadResume.single("resume"),(req,res)=>{
  //console.log(req.file);
  return res.status(200).json({message:"OK"});
})

app.post("/calculateScore",async (req,res)=>{
  console.log("Our API called");
    // let {jd,base64}=req.body;
    let {jd}=req.body;
    // console.log(typeof base64,base64);
     
   // base64=base64.split(",")[1];

    //Convert base64 into text (pdf all text content) using pdf parse library.
    //pdf-parse takes buffer as a input and has one method called getText() to get text content
    
    // const buffer=Buffer.from(base64,"base64");
    // const parser=new PDFParse({data:buffer});
    // const pdfObject=await parser.getText();
    // const resumeText=pdfObject.text;
    //console.log(pdfText);
    // parser.destroy();

    const resumeTextBuffer=fs.readFileSync('./files/'+fname);
    const parser=new PDFParse({data:resumeTextBuffer});
    const resumeTextObj=await parser.getText();
    const resumeText=resumeTextObj.text;
    console.log(resumeText);
    //Now we have access to both job description and resume text content now call any AI Api
    // send both job description and resume text prompt it send the ats score.

//     const response=await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" + "AIzaSyC-Spfe3L6rcPI9QwqTfm1_2lHDOtjv5MM",{
//     method: "POST",
//     headers: { "Content-Type": "application/json" },
//     body: JSON.stringify({
//       contents: [
//         {
//           parts: [
//             {
//               text: `
// Compare the resume and job description below.

// Return response strictly in JSON format:
// {
//   "ats_score": number,
//   "matching_skills": [],
//   "missing_keywords": [],
//   "suggestions": []
// }

// Resume:
// ${resumeText}

// Job Description:
// ${jd}
// `,
//             },
//           ],
//         },
//       ],
//     }),
//   })

  
    const response = await groq.chat.completions.create({
        model: "llama-3.3-70b-versatile",
        messages: [
            {
                role: "system",
                content: "You are an ATS (Applicant Tracking System) resume analyzer."
            },
            {
                role: "user",
                content: `Compare the following Resume and Job Description carefully.
                Resume: ${resumeText}
                Job Description: ${jd}
                
                Act as a strict ATS resume scoring system.
                Instructions:
                - Analyze skill match, experience relevance, and keyword alignment.
                - Be realistic and slightly strict while scoring.
                - The score must be between 0 and 100.
                - The reason must clearly explain why that score was given in 3-5 sentences.- Extract important keywords only.
                
                Return ONLY valid JSON.
                Do NOT include markdown.
                Do NOT include backticks.
                Do NOT include extra explanation.
                
                JSON format:
                {
                "score": number,
                "reason": "Explanation here",
                "missing_keywords": [],
                "matched_keywords": []
                }`
            }
        ],
        temperature: 0.2
    });

    const aiResponse = response.choices[0].message.content;

   const cleaned = aiResponse
  .replace(/```json/g, "")
  .replace(/```/g, "")
  .trim();

    const parsed = JSON.parse(cleaned);
    console.log(parsed);
   //console.log(jsonData);

// let generatedText =jsonData.candidates?.[0]?.content?.parts?.[0]?.text;
// generatedText = generatedText.replace(/```json/g, "").replace(/```/g, "").trim();
  //const resJson=JSON.parse(generatedText);
    return res.status(200).json({message:"Working Good",data:parsed});
});



app.listen(4000,()=>console.log("Server is running on PORT ",4000));