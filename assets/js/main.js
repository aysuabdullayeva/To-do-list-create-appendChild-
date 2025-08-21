// formu ekrana cixarmaq:
let form = document.getElementsByTagName("form")[0]
// input icine yazilan melumatlari logda gostermek(inputun clas name-ini dirnaq icerisinde yazirsan):
let inp = document.getElementsByClassName("text")[0]

// forma event elave etmek:
form.addEventListener("submit", (e) => {
    e.preventDefault();
    // bosh elave et klik etdikde alert versin:
    if (!inp.value.trim()) return alert("todo daxil et")
    // input icine yazilan melumatlari logda gostermek:
    console.log(inp.value);
    // input icinde yazilan melumatlari to do siyahisinda gostermek ucun:
    getAddToDo()
    // elave etdikden sonra input setrini temizlemek:
    inp.value = ""
})

// to do listleri yaratmaq ucun function:
function getAddToDo() {
    let ul = document.getElementsByTagName("ul")[0];
    // js kodundan istifade ederek html kodu yaratmaq:
    let li = document.createElement("li");
    li.innerHTML = `${inp.value} <div class="content">
     <i onclick="getRemove(this)" class="fa-solid fa-trash"></i>
      <i onclick="getSucces(this)" class="fa-solid success fa-check"></i></div>`
    // push metodu kimi ul-in icine li elave edir:
    ul.appendChild(li)
}

function getRemove(element) {
    var div = element.parentElement;
    var li = div.parentElement;
    var ul = li.parentElement;
    ul.removeChild(li);
}

function getSucces(element) {
    var div = element.parentElement;
    var li = div.parentElement;
    li.classList.add("active")

    

//       let nevdiv = document.createElement("div")
//     div.innerHTML = `
// <input type="text">
//     `
//     li.appendChild(nevdiv)
}

// refresh etdikde yaddashda qalmasi ucun local storage gonder, update(), elave et sil(idye gore localdan tap sliceden kesib tekrar locala gonder) maple(innethtml) ekranda goster