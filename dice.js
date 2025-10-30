const b1=document.getElementById("b1");
const numofdice=document.getElementById("numofdice");
const diceResult=document.getElementById("diceResult");
const diceImages=document.getElementById("diceImages");


b1.onclick=function(){
    const values=[];
    const images=[];

    const count=parseInt(numofdice.value);
    if(isNaN(count) || count<1 || count >6)
    {
        diceResult.textContent="Please enter the valid number between 1 to 6";
        diceImages.innerHTML="";
        return;
    }

    for(let i=0;i<parseInt(numofdice.value);i++)
    {
        const value=Math.floor(Math.random()*6)+1;
        values.push(value);
        images.push(`<img src="dicerollers/${value}.png" alt="Dice ${value}">`);
    }
    diceResult.textContent=`Dice: ${values.join(',')}`;
    diceImages.innerHTML=images.join('');
}