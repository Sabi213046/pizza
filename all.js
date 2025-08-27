
//fuction which adds the plus icon to the items
function addPlussIcon() {
    var a = document.getElementsByClassName("item");
    var l = a.length;
    for (let index = 0; index < l; index++) {

        var item = document.getElementsByClassName("item")[index];

        if (item) {
            //creating the img element
            var img = document.createElement("img");
            img.src = "photos/plus1.png";
            img.height = 100;
            img.width = 100;

            item.appendChild(img);


        }
        //if the item is not present, we will add the plus icon after 1 second
        else {
            setTimeout(() => {
                var img = document.createElement("img");
                img.src = "photos/plus1.png";
            }, 1000);



            item.appendChild(img);

        }
        //give css properties 
        img.className = "add"
        img.style.height = "70px";
        img.style.width = "100px";
        img.style.boxShadow = "none";
    }

}

addPlussIcon()





var openMenuBtn = document.getElementsByClassName("openMenuBtn ")[0]
openMenuBtn.addEventListener("click", () => {
    var mobileNav = document.getElementsByClassName("mobile-nav")[0];
    
    mobileNav.style.transform = "translateX(0%)";
})

var closeMenuBtn = document.getElementsByClassName("closeMenuBtn ")[0]
closeMenuBtn.addEventListener("click", () => {
    var mobileNav = document.getElementsByClassName("mobile-nav")[0];
    
    mobileNav.style.transform = "translateX(100%)";
})



