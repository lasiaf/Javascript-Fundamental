function satu(){
    console.log("satu");
}
function dua(){
    console.log('function 2 is processing ...');
    setTimeout(() => {
        console.log("dua");
    }, 0)
}
function tiga(){
    console.log("tiga");
}

satu();
dua();
tiga();