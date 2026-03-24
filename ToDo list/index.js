btn.addEventListener('click', () => {
    if (input.value.trim() === "") return; // Khali task add na ho

    const li = document.createElement('li');
    li.innerText = input.value; // Pehle text dalo

    const Dlt = document.createElement('button');
    Dlt.innerText = "Delete";
    
    // Delete button ki alag styling (optional)
    Dlt.style.marginLeft = "10px"; 
    Dlt.style.backgroundColor = "red";
    Dlt.style.color = "white";

    li.appendChild(Dlt);
    list.appendChild(li);

    updateCounter();
    input.value = ""; // Type karne ke baad box saaf kar do

    Dlt.addEventListener('click', () => {
        li.remove();
        updateCounter();
    });
});