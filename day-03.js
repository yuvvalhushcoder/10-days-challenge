//Task1
{
    let n=10;
for(let i=0;i<=n;i++){
    console.log(`${i}`);
}
let i=n;

while(i>0){
    console.log(`${i}`);
    i--;
}
}
//Task2
{
    for(let i=2;i<=20;i+=2){
        console.log(i)
    }
    for(let i=2;i<=20;i++){
        if(i%2==0){
            console.log(i);
        }
    }
}
//Task3
{
    let sum=0;
    for(let i=1;i<=100;i++){
        sum+=i;

    }
    console.log(sum);
}
//Task4
{
    for(let i=1;i<=10;i++){
        console.log(7*i);
    }
}
//Task5
{
    let fact=1;
    for(let i=1;i<=5;i++){
        fact=fact*i;
    }
    console.log(fact);
}
//Task6
{
    let n=4567;
    let sum=0;
    for(let i=n;i>0;i=Math.floor(i/10)){
        sum=sum+i%10;

    }
    console.log(sum);
}
//Task7
{
    for(let i=1;i<=15;i++){
        if(i%3==0&&i%5==0){
            console.log("FizzBuzz");
        }
        else if(i%3==0){
            console.log("Fizz");
        }
        else if(i%5==0){
            console.log("Buzz");
        }
        else{
            console.log(i);
        }
    }
}
//Task8

for(let i=1;i<=5;i++){
    let pattern=""
    for(let j=1;j<=i;j++){
        pattern+="*"
    }
    console.log(pattern);
}
