const fs=require('fs').promises
const auth=require('basic-auth')
const express=require('express')
const app=express()
const PORT=3000
app.use(express.json());
const authenticate = (req, res, next) => {
  const user = auth(req);
  if (user && user.name === 'integration_user' && user.pass === 'secure123') {
    next(); 
  } else {
    res.set('WWW-Authenticate', 'Basic realm="Restricted"');
    res.status(401).json({ error: 'Unauthorized' });
  }
};

const validateAssessmentData = (req, res, next) => {
  const { candidateName, assessmentId, email } = req.body;

  if (!candidateName || !assessmentId || !email) {
    console.error('Missing required fields:', req.body);
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const isValidEmail = /\S+@\S+\.\S+/.test(email);
  if (!isValidEmail) {
    console.error('Invalid email format:', email);
    return res.status(400).json({ error: 'Invalid email format' });
  }

  const isValidId = /^[a-zA-Z0-9]+$/.test(assessmentId);
  if (!isValidId) {
    console.error('Invalid assessmentId format:', assessmentId);
    return res.status(400).json({ error: 'Invalid assessmentId format. Only alphanumeric characters allowed.' });
  }

  next(); 
};

app.post('/api/assessments/schedule',authenticate,validateAssessmentData,async(req,res)=>{
    const{candidateName, assessmentId, email}=req.body
   
  const newAssessment = req.body;
  let existingData = [];
try{
    const fileContent= await fs.readFile('schedule.json',{ encoding: 'utf-8' });
    existingData=JSON.parse(fileContent);

}catch(err){
    console.error('Read file error', err);
    if (err.code !== 'ENOENT') {
      console.error('Error reading schedule.json:', err);
      return res.status(500).json({ error: 'Failed to read data' });
    }
}
const isDuplicate = existingData.some(item => item.assessmentId === newAssessment.assessmentId);

if (isDuplicate) {
  return res.status(409).json({ error: 'Assessment ID must be unique' });
}

existingData.push(newAssessment);

try{
    await fs.writeFile('schedule.json', JSON.stringify(existingData, null, 2));
    console.log('Assessment saved to schedule.json');
    res.json({ message: 'Assessment scheduled successfully' });
}catch{
    console.error('Error writing to schedule.json:', err);
    res.status(500).json({ error: 'Failed to save data' });
}


})
app.listen(PORT,()=>{
console.log("server getting startedd")
})