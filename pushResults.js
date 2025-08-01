const axios = require('axios');
const pushAssessmentResult =async(resultData)=>{
     const url = 'http://localhost:3000/api/assessments/schedule';
     const username = 'integration_user';
     const password = 'secure123';
     try{
    const response = await axios.post(url, resultData, {
      auth: {
        username,
        password,
      },
      headers: {
        'Content-Type': 'application/json',
      },
    });
    console.log("Result Pushed Successfully",response.data)
     }catch(err){
        console.error("Failed to Push Result",err.message)
     }

}
const testResult = {
  candidateName: 'Kavya',
  assessmentId: 'A110',
  email: 'Kavya@gmail.com',
  score: 92,
  reportUrl: 'http://localhost:3000/api/assessments/schedule/A101',
  status: 'completed',
};

pushAssessmentResult(testResult)
module.exports = pushAssessmentResult;