let tooltip;

document.addEventListener("mouseup",(e)=>{
    const selectedText=window.getSelection().toString().trim();
    //const position=e.target.getBoundingClientRect();
    //console.log(selectedText);
    console.log(selectedText,selectedText.length);
    if(selectedText.length>50){
        
        createToolTip(selectedText);
    }
  
})

function createToolTip(selectedText){
    if(tooltip){
        tooltip.remove();
    }
     tooltip=document.createElement("div");
     tooltip.innerText = "Check Score"
    tooltip.style.height = '30px'
    tooltip.style.width = "90px"

    tooltip.style.borderRadius = "15px"

    tooltip.style.cursor = "pointer"

    tooltip.style.background = "black"
    tooltip.style.color = "white"

    tooltip.style.position = "absolute"
    tooltip.style.zIndex = "999"

    const selection = window.getSelection()
    const range = selection.getRangeAt(0)
    const rect = range.getBoundingClientRect()

    tooltip.style.top = `${rect.bottom + window.scrollY}px`
    tooltip.style.left = `${rect.left + window.scrollX}px`
    
    tooltip.onclick=(e)=>{
        tooltip.innerText="Loading..."
      //console.log("Tool tip clicked");
      chrome.runtime.sendMessage({
        type:"Check Score",
        jobDescription:selectedText
      },
    (response)=>{
      console.log(response);
      tooltip.innerText=response;
      setTimeout(()=>{
      tooltip.remove();
      },3000)
    }
    )
    }
    document.body.appendChild(tooltip);
}
