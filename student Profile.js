
const toggleBtn=document.getElementById('info-btn');
const departmentValue=document.getElementById('dept-value');
let isAbbreviated=true; 

toggleBtn.addEventListener('click', function(){
    if (isAbbreviated){
        departmentValue.textContent = 'Computer Science and Engineering';
        toggleBtn.textContent = 'Show Abbreviation';
        isAbbreviated = false;
    }
    else{
        departmentValue.textContent = 'CCE';
        toggleBtn.textContent = 'Show Full Department Name';
        isAbbreviated = true;
    }

});
const std=document.getElementById('studentname-value');
document.getElementById('studentname-value').textContent = std.textContent + "'s Student Profile";