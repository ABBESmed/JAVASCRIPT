for(let i = 0 ; i < 10 ; i++){
    console.log(i);
}

for(let j = 1 ; j <= 30 ; j++){
    if(j == 15){
        continue;
    }else{
        console.log(j);
    }
}

for(let n = 1 ; n <= 30 ; n++){
    if(n == 15){
        break;
    }else{
        console.log(n);
    }
}