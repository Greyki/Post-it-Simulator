function agregarTarea(){
    var title = document.getElementById('tx-titulo').value;
    var desc = document.getElementById('tx-descripcion').value;
    if(title == "" && desc == ""){
        window.alert('Debe agregar título y descripción del Post')
    }
    else{
        var importante = document.getElementById("ch-importante").checked;
        var pos = [];
        pos = JSON.parse(localStorage.getItem("posts"));

        if(!pos){
            pos = [];
            pos.push({title, desc, importante});
        }
        else{
            var i = pos.findIndex(r => r.title == title);
            if(i == -1){
                pos.push({title, desc, importante});
            }
            else{
                pos[i] = {title, desc, importante};
            }           
        }
        localStorage.setItem("posts",JSON.stringify(pos));
        cleanForm();
    }
}

function cleanForm(){
    verPosts();
    document.getElementById("tx-titulo").value = "";
    document.getElementById("tx-descripcion").value = "";
    document.getElementById("ch-importante").checked = false;
}

function verPosts(){
    var pos = []
    pos = JSON.parse(localStorage.getItem("posts"));
    var contenedor = document.getElementById("contenedor");
    var postHtml = ""
    var panelCSS = ""

    pos.forEach(e => {
        if(e.importante){
            panelCSS = "panel2";
        }
        else{
            panelCSS = "panel1";
        }
        postHtml += `<div class="col-xs-12 col-md-3 panel ${panelCSS}" id="tarjetas">
                        <button onclick="eliminarPost('${e.title}')">X</button>
                        <h4>${e.title}</h4>
                        <p>${e.desc}</p>
                    </div>`;
    });
    contenedor.innerHTML = postHtml;
}

function eliminarPost(title){
    var pos = []
    pos = JSON.parse(localStorage.getItem("posts"));
    var i = pos.findIndex(r => r.title == title);
    pos.splice(i, 1);
    localStorage.setItem("posts",JSON.stringify(pos));
    verPosts();
}

window.onload = function(){verPosts();}