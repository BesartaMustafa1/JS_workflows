//callback
function fetchData(email,password,callback){
    setTimeout(()=>{
        const success=true;
        if(success){
            callback(null,{userId:101, email});
        } else{
            callback("Failed to fetch student", null);
        }
    },1000);
}

function fetchProfile(userId,callback){
    setTimeout(()=>{
        callback(null,{userId, name:"Student 1", role:"Student"});
    },1500);
}

function fetchExam(userId,callback){
    setTimeout(()=>{
        callback(null,["New exam","Update"]);
    },1300);
}

function loadStudentCallback(){
    fetchData("student1@uni.edu","Password",(err,user)=>{
        if(err){
            console.log("Error: ", err);
            return;
        }
        console.log("Welcome: ", user);
        fetchProfile(user.userId,(err,profile)=>{
            if(err){
                console.log("Error: ",err);
                return;
            }
            console.log("Profile: ",profile);
            fetchExam(user.userId,(err, exam)=>{
                if(err){
                    console.log("Error: ",err);
                    return;
                }
                console.log("Exam: ", exam);
            });
        });
    });
}
//loadStudentCallback();


//Promise
function userPromise(email,password){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            const success=true;
            if(success){
                resolve({userId:101,email});
            }
            else{
                reject("Invalid credentials");
            }
        },1000);
    });
}

function fetchProfilePromise(userId){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            resolve({userId, name:"Student 1", role:"Student"});
        },1500);
    });
}

function fetchExaPromise(userId){
    return new Promise((resolve)=>{
        setTimeout(()=>{
            resolve(["New Exam","Update"]);
        },1300);
    });
}

function loadStudentPromises(){
    userPromise("student1@uni.edu","Password")
        .then(user=>{
            console.log("Logged in:", user);
            return fetchProfilePromise(user.userId);
        })
        .then(profile=>{
            console.log("Profile: ", profile);
            return fetchExaPromise(profile.userId);
        })
        .then(exam=>{
            console.log("Exam: ",exam);
        })
        .catch(error=>{
            console.log("Error: ", error);
        });
}
//loadStudentPromises();


//async await
async function loadStudent() {
    try{
        const user = await userPromise("student1@uni.edu","Password");
        console.log("Logged in:",user);

        const profile = await fetchProfile(user.userId);
        console.log("Profile: ", profile);

        const exam = await fetchExam(user.userId);
        console.log("Exam: ", exam);
    } catch(error){
        console.log("Error: ", error);
    }
}
//loadStudent();
/*
        Callbacks - function passed in another function 
        Promises - object representing future value
        Async/Await : async makes function return a promise, await waits for promise resolution
        .then/.catch : then () handles resolved value, catch() handles rejected value
*/
