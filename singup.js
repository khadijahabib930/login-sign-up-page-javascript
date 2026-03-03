
   function add() {
            if (document.getElementById("text").value === "" && document.getElementById("email").value === "" && document.getElementById("password".value=="") ) {
                alert("user name is required")
            } else {
                var text = document.getElementById("text").value
                var email = document.getElementById("email").value
                  var password = document.getElementById("password").value
                console.log("datatext" + text + "dataemail " + email+ "password" + password)
                document.getElementById("text").innerHTML = text
                document.getElementById("email").innerHTML = email
                document.getElementById("password").innerHTML = password

            }
        }

