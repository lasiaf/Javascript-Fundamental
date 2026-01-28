const token = ~~[Math.random() * 12345678]
const pictures = ["1.jpg", "2.jpg", "3.jpg"];

function login(username){
    console.log("Processing token user now ...");
    return new Promise((success, failed) => {
        setTimeout(() => {
            if(username != "Faisal") failed("Sorry wrong data")
            success({token,  username})
        }, 200)
    })

    
    

}

function getUser(token){
    console.log("Processing apikey Now ...");

    return new Promise((success, failed) => {
        if(!token) failed("Sorry, no token. Cannot access")
        else if (token) 
            setTimeout(() => {
                success({apiKey : "eKey1225"})
        }, 500)
    })
    
        
}

function getPictures (apiKey) {
    console.log("Processing pictures Now ...");
    setTimeout(() => {
        if(apiKey) return(pictures)
    }, 1500)
    
}

const user = login("Fais")
user.then(function(response) {
    console.log('lalalalala ', response)
    const {token} = response;
    console.log(token);
    getUser(token).then(function(response){
        const {apiKey} = response
        console.log(apiKey)
    }).catch(err => console.log(err))
}).catch(err => console.log(err))

