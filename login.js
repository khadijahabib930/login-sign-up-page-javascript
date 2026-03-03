
   function add() {
            if (document.getElementById("email").value === "" && document.getElementById("password").value === "") {
                alert("user name is required")
            } else {
                var email = document.getElementById("email").value
                var password = document.getElementById("email").value
                console.log("email" + email + "password " + password)
                document.getElementById("email").innerHTML = email
                document.getElementById("password").innerHTML = password
            }
        }

        







