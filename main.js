////////////////////////////////////////////////////////////////////
/* ========================== Loader ========================== */

window.addEventListener("load", function () {
    let loader = document.getElementById("loader");

    setTimeout(() => {
        loader.classList.add("hidden");
    }, 1000);
});

////////////////////////////////////////////////////////////////////
/* ========================== Navbar ========================== */

window.addEventListener("scroll", function () {
    let navbar = document.querySelector(".navbar");
    if (window.scrollY > 300) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
});

let links = document.querySelectorAll(".nav-link");
links.forEach(link => {
    link.addEventListener("click", function () {
        links.forEach(l => l.classList.remove("active"));
        this.classList.add("active");
    });
});

////////////////////////////////////////////////////////////////////
/* ========================== Fade Sections ========================== */

let sections = document.querySelectorAll("section");

function checkSections() {
    let triggerBottom = window.innerHeight * 0.8;
    sections.forEach(section => {
        let boxTop = section.getBoundingClientRect().top;

        if (boxTop < triggerBottom) {
            section.classList.add("show");
        } else {
            section.classList.remove("show");
        }
    });
}

checkSections();

window.addEventListener("scroll", checkSections);

////////////////////////////////////////////////////////////////////
/* ========================== Features ========================== */

function changeContent(icon) {
    document.querySelectorAll('.feature-box').forEach(box => box.classList.remove('active'));
    event.currentTarget.classList.add('active');

    if (icon === 'icon1') {
        document.getElementById('content').innerHTML = `
            <div class="col-md-6">
                <h3 id="content-title">
                    Voluptatem dignissimos provident quasi corporis voluptates sit assumenda.
                </h3>
                <p id="content-sub" class="fst-italic lorem text-muted">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                    eiusmod tempor incididunt ut labore et dolore magna aliqua.
                </p>
                <ul id="content-list" class="list-unstyled">
                    <li>
                        <i class="bi bi-check2-all"></i> 
                        Ullamco laboris nisi ut aliquip ex ea commodo consequat.
                    </li>
                    <li>
                        <i class="bi bi-check2-all"></i> 
                        Duis aute irure dolor in reprehenderit in voluptate velit.
                    </li>
                    <li>
                        <i class="bi bi-check2-all"></i> 
                        Ullamco laboris nisi ut aliquip ex ea commodo consequat.                 
                    </li>
                    <li>
                        <i class="bi bi-check2-all"></i> 
                        Ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate trideta storacalaperda mastiro dolore eu fugiat nulla pariatur.                    
                    </li>
                </ul>
                <p id="content-desc">
                    Ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum
                </p>
            </div>
            <div class="col-md-6">
                <img
                    id="content-img"
                    src="images/working-1.jpg"
                    alt="Feature"
                    class="img-fluid rounded"
                />
            </div>
        `;
    }
    if (icon === 'icon2') {
        document.getElementById('content').innerHTML = `
            <div class="col-md-6">
                <h3 id="content-title">
                    Neque exercitationem debitis soluta quos debitis quo mollitia officia est.
                </h3>
                <p id="content-desc">
                    Ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute
                    irure dolor in reprehenderit in voluptate velit esse cillum dolore
                    eu fugiat nulla pariatur.
                </p>
                <p id="content-sub" class="fst-italic lorem text-muted">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                    eiusmod tempor incididunt ut labore et dolore magna aliqua.
                </p>
                <ul id="content-list" class="list-unstyled">
                    <li>
                        <i class="bi bi-check2-all"></i> 
                        Ullamco laboris nisi ut aliquip ex ea commodo consequat.
                    </li>
                    <li>
                        <i class="bi bi-check2-all"></i> 
                        Duis aute irure dolor in reprehenderit in voluptate velit.
                    </li>
                    <li>
                        <i class="bi bi-check2-all"></i> 
                        Provident mollitia neque rerum asperiores dolores quos qui a. Ipsum neque dolor voluptate nisi sed.                    
                    </li>
                    <li>
                        <i class="bi bi-check2-all"></i> 
                        Ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate trideta storacalaperda mastiro dolore eu fugiat nulla pariatur.                    
                    </li>
                </ul>
            </div>
            <div class="col-md-6">
                <img
                    id="content-img"
                    src="images/working-2.jpg"
                    alt="Feature"
                    class="img-fluid rounded"
                />
            </div>
        `;
    }
    if (icon === 'icon3') {
        document.getElementById('content').innerHTML = `
            <div class="col-md-6">
                <h3 id="content-title">
                    Voluptatibus commodi ut accusamus ea repudiandae ut autem dolor ut assumenda.
                </h3>
                <p id="content-desc">
                    Ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute
                    irure dolor in reprehenderit in voluptate velit esse cillum dolore
                    eu fugiat nulla pariatur.
                </p>
                <ul id="content-list" class="list-unstyled">
                    <li>
                        <i class="bi bi-check2-all"></i> 
                        Ullamco laboris nisi ut aliquip ex ea commodo consequat.
                    </li>
                    <li>
                        <i class="bi bi-check2-all"></i> 
                        Duis aute irure dolor in reprehenderit in voluptate velit.
                    </li>
                    <li>
                        <i class="bi bi-check2-all"></i> 
                        Provident mollitia neque rerum asperiores dolores quos qui a. Ipsum neque dolor voluptate nisi sed.                    
                    </li>
                </ul>
                <p id="content-sub" class="fst-italic lorem text-muted">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                    eiusmod tempor incididunt ut labore et dolore magna aliqua.
                </p>
            </div>
            <div class="col-md-6">
                <img
                    id="content-img"
                    src="images/working-3.jpg"
                    alt="Feature"
                    class="img-fluid rounded"
                />
            </div>
        `;
    }
    if (icon === 'icon4') {
        document.getElementById('content').innerHTML = `
            <div class="col-md-6">
                <h3 id="content-title">
                    Omnis fugiat ea explicabo sunt dolorum asperiores sequi inventore rerum.
                </h3>
                <p id="content-desc">
                    Ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute
                    irure dolor in reprehenderit in voluptate velit esse cillum dolore
                    eu fugiat nulla pariatur.
                </p>
                <p id="content-sub" class="fst-italic lorem text-muted">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                    eiusmod tempor incididunt ut labore et dolore magna aliqua.
                </p>
                <ul id="content-list" class="list-unstyled">
                    <li>
                        <i class="bi bi-check2-all"></i> 
                        Ullamco laboris nisi ut aliquip ex ea commodo consequat.
                    </li>
                    <li>
                        <i class="bi bi-check2-all"></i> 
                        Duis aute irure dolor in reprehenderit in voluptate velit.
                    </li>
                    <li>
                        <i class="bi bi-check2-all"></i> 
                        Ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate trideta storacalaperda mastiro dolore eu fugiat nulla pariatur.
                    </li>
                </ul>
            </div>
            <div class="col-md-6">
                <img
                    id="content-img"
                    src="images/working-4.jpg"
                    alt="Feature"
                    class="img-fluid rounded"
                />
            </div>
        `;
    }
}

////////////////////////////////////////////////////////////////////
/* ========================== Scroll Top ========================== */

let scrollBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {
    if (window.scrollY > 200) {
        scrollBtn.style.display = "flex";
        scrollBtn.style.opacity = "1";
    } else {
        scrollBtn.style.opacity = "0";
        setTimeout(() => {
            if (window.scrollY <= 200) {
                scrollBtn.style.display = "none";
            }
        }, 300);
    }
});

scrollBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});