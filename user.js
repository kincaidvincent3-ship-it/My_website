function registerUser(){

    let username =
    document.getElementById("username").value.trim();

    let password =
    document.getElementById("password").value.trim();


    if(username === "" || password === ""){
        alert("Fill all fields");
        return;
    }


    let users =
    JSON.parse(localStorage.getItem("users") || "[]");


    let exists =
    users.some(
        user => user.username === username
    );


    if(exists){
        alert("Username already exists");
        return;
    }


    users.push({

        username: username,
        password: password

    });


    localStorage.setItem(
        "users",
        JSON.stringify(users)
    );


    alert("Account created ✅");

}




function loginUser(){

    let username =
    document.getElementById("loginUsername").value.trim();


    let password =
    document.getElementById("loginPassword").value.trim();



    let users =
    JSON.parse(
        localStorage.getItem("users") || "[]"
    );



    let user =
    users.find(
        u =>
        u.username === username &&
        u.password === password
    );



    if(!user){

        alert("Wrong username or password");

        return;

    }



    localStorage.setItem(
        "currentUser",
        username
    );


    showUser(user);

}




function showUser(user){

    document.getElementById("authBox")
    .style.display="none";


    document.getElementById("userPanel")
    .style.display="block";


    document.getElementById("welcome")
    .textContent =
    "Welcome " + user.username + " 👋";


    loadLeagues();

}





function logout(){

    localStorage.removeItem("currentUser");

    location.reload();

}





function loadLeagues(){

    let container =
    document.getElementById("leagueCards");


    container.innerHTML="";


    for(let i=0;i<localStorage.length;i++){


        let key =
        localStorage.key(i);



        if(
            key.endsWith("_history") ||
            key.endsWith("_status") ||
            key==="users" ||
            key==="currentUser"
        ){

            continue;

        }



        let data =
        JSON.parse(
            localStorage.getItem(key)
        );



        if(!Array.isArray(data)){
            continue;
        }



        let card =
        document.createElement("div");


        card.className="league-card";


        card.innerHTML=`

        <h3>🏆 ${key}</h3>

        <p>👥 Teams: ${data.length}</p>

        <button onclick="openUserLeague('${key}')">
        View League
        </button>

        `;


        container.appendChild(card);

    }

}





function openUserLeague(name){

    alert(
        "Opening "+name
    );

    // next step:
    // connect this to admin league data

}




window.onload=function(){

    let current =
    localStorage.getItem("currentUser");


    if(current){

        showUser({
            username: current
        });

    }

};