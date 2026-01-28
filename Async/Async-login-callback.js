const token = ~~[Math.random() * 12345678]
const pictures = ["1.jpg", "2.jpg", "3.jpg"];

function login(username, callback){
    console.log("Processing token user now ...");
    setTimeout(() => {
        callback({token,  username})
    }, 200)
    

}

function getUser(token, callback){
    console.log("Processing apikey Now ...");
    if (token) 
        setTimeout(() => {
            callback({apiKey : "eKey1225"})
    }, 500)
        
}

function getPictures (apiKey, callback) {
    console.log("Processing pictures Now ...");
    setTimeout(() => {
        if(apiKey) callback(pictures)
    }, 1500)
    
}


login("Faisal", function(response) {
    const {token} = response
    getUser(token, function(response){
        const {apiKey} = response
        console.log({apiKey})
        
        getPictures(apiKey, function(response){
            console.log(response)
        })
        
    })
    
})



/*
const user = login('Faisal');
console.log(user);

const {apiKey} = getUser(user.token)
console.log(apiKey);

const getUserPicture = getPictures(apiKey);

console.log(getUserPicture);
*/