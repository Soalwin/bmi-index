function bmicalculate(){
    let heightInMeteres = height.value/100
    let result = weight.value/(heightInMeteres * heightInMeteres)
    let name = document.getElementById("name").value
    
     

    if (result > 18 && result < 40){
        output.innerHTML =`<p>${name}'s BMI index is normal of value ${result}</p>`
    } else if(!result){
        output.innerHTML=`<p>No value has been entered</p>`       
    }else{
          output.innerHTML=`<p>${name}'s BMI index is not normal of value ${result}</p>`
    }
}