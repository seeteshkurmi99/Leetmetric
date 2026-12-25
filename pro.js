

document.addEventListener("DOMContentLoaded" , function(){


const searchbutton = document.getElementById("search-button") ;
const userNameInput =  document.getElementById("user-input") ;
const statsContainer =  document.querySelector(".stats-container") ;
const easyProgressCircle = document.querySelector(".easy-progress") ;
const mediumProgressCircle = document.querySelector(".Medium-progress") ;
const hardProgressCircle = document.querySelector(".hard-progress") ;
const easyLevel = document.getElementById("easy-level")
const  mediumLevel = document.getElementById("Medium-level");
const hardLevel   = document.getElementById("hard-level") ;

const cardStatsContainer = document.querySelector(".stats-card") ;


 function validateUserName(username){
   if(username.trim()==""){
     alert("username shoud not be empty ") ;
     return  false ;
   }
   const regex = /^[a-zA-Z0-9_-]{1,15}$/ ;
   const isMatching = regex.test(username) ;
    
   if(!isMatching){
    alert("Invalid Username") ;
   }

   return isMatching ;
 }


  async function fetchUserDetails(username){


    try{

        searchbutton.textContent = " Searching.... " ;
        searchbutton.disabled = true ;

 // const proxyUrl = 'https://cors-anywhere.herokuapp.com/'   ;
  //const targetUrl = 'https://leetcode.com/graphql';


  const myHeaders = new Headers();
  myHeaders.append("content-type", "application/json");

  //--->





///___>


const graphql = JSON.stringify({
    query: `
        query userSessionProgress($username: String!) {
            allQuestionsCount {
                difficulty
                count
            }

            matchedUser(username: $username) {
                submitStats {
                    acSubmissionNum {
                        difficulty
                        count
                        submissions
                    }

                    totalSubmissionNum {
                        difficulty
                        count
                        submissions
                    }
                }
            }
        }
    `,
    variables: {
        username: username
    }
});


const requestOptions = {
method: "POST",
headers: myHeaders,
body: graphql,
redirect: "follow"
};


 console.log("Sending request to backend...");
   
const response = await fetch(
    "http://localhost:3000/api/leetcode",
    requestOptions
);

console.log("Response received:", response.status);





//const response = await fetch(proxyUrl + targetUrl, requestOptions);


        if(!response.ok){
            throw new Error("Unabel to fetch the user details" ) ;
        }

          
        const data = await response.json();
        console.log("Logging data :" , data) ;

        displayUserData(data) ;
    }

   catch(error) {

    console.error("Fetch Error:", error);

    statsContainer.innerHTML = "<p>No data found</p>";
}

    finally{
        searchbutton.textContent = "Search";;
        searchbutton.disabled = false;
    }

  }


 
function displayUserData(data) {

    const totalQues = data.data.allQuestionsCount;
    const totalSub = data.data.matchedUser.submitStats.acSubmissionNum;

    const easyTotal = totalQues.find(
        item => item.difficulty === "Easy"
    ).count;

    const mediumTotal = totalQues.find(
        item => item.difficulty === "Medium"
    ).count;

    const hardTotal = totalQues.find(
        item => item.difficulty === "Hard"
    ).count;


    const easySolved = totalSub.find(
        item => item.difficulty === "Easy"
    ).count;

    const mediumSolved = totalSub.find(
        item => item.difficulty === "Medium"
    ).count;

    const hardSolved = totalSub.find(
        item => item.difficulty === "Hard"
    ).count;


    easyLevel.textContent = `${easySolved}/${easyTotal}`;

    mediumLevel.textContent = `${mediumSolved}/${mediumTotal}`;

    hardLevel.textContent = `${hardSolved}/${hardTotal}`;


    const easyPer = (easySolved / easyTotal) * 100;
    const mediumPer = (mediumSolved / mediumTotal) * 100;
    const hardPer = (hardSolved / hardTotal) * 100;


    easyProgressCircle.style.setProperty(
        "--progress-degree", `${easyPer}%`
    );

    mediumProgressCircle.style.setProperty(
        "--progress-degree", `${mediumPer}%`
    );

    hardProgressCircle.style.setProperty(
        "--progress-degree", `${hardPer}%`
    );

   
    document.querySelector(".progress").classList.add("searched");


}



searchbutton.addEventListener('click' , function(){
    const username = userNameInput.value ;
    console.log("login username :" , username) ;

    if(validateUserName(username)){
       
        fetchUserDetails(username) ;
    }

})

})