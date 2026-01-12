// Nav Function
const nav_a = document.querySelectorAll("#navMenu a");
function navToggle(){

    nav_a.forEach(element => {
        element.addEventListener("click", ()=>{
            nav_a.forEach(elements => {
                elements.classList.remove("active");
            });
            element.classList.add("active");
        })
    });

}
navToggle();
// Projects Function
const project_content = [
    {
        "projectImg":"assets/images/project_1_a.png",
        "projectImgAlt":"Project",
        "projectTitle":"Ed",
        "projectDate": "2026",
        "projectLink": "rn1",
        "dataFilter": "Ecommerce"
    },
    {
        "projectImg":"assets/images/project_2_a.png",
        "projectImgAlt":"Project",
        "projectTitle":"Ed",
        "projectDate": "2026",
        "projectLink": "rn2",
        "dataFilter": "Portfolio"
    },
    
    
    
]
const project_container = document.querySelector(".bottom-project-container");
function projectsCreate(){
    projectArticle = "";
    project_content.forEach((project, index)=>{
        projectArticle += `
                    <a href="${project.projectLink}" class="project" data-filter="${project.dataFilter}">
                        <figure class="project-img" >
                            <img src="${project.projectImg}" alt="project ${index + 1}" loading="lazy">
                        </figure>
                        <div class="project-details">
                            <h4 class="project-title">${project.projectTitle}</h4>
                            <span class="project-date">${project.projectDate}</span>
                        </div>
                        <button class="project-btn">
                            <svg width="34" height="34" viewBox="0 0 34 34" fill="none"
                                xmlns="http://www.w3.org/2000/svg">
                                <g clip-path="url(#clip0_1421_634)">
                                    <path
                                        d="M15.9728 8.06823V23.0448L11.313 18.3849L9.89874 19.7991L16.9698 26.8702L24.0409 19.7991L22.6267 18.3849L17.9668 23.0448V8.06823H15.9728Z"
                                        fill="#FEEC42" />
                                </g>
                                <defs>
                                    <clipPath id="clip0_1421_634">
                                        <rect width="24" height="24" fill="white"
                                            transform="matrix(0.707107 0.707107 0.707107 -0.707107 0 16.9707)" />
                                    </clipPath>
                                </defs>
                            </svg>
                        </button>
                    </ش>`;
    })
    project_container.innerHTML = projectArticle;

}

function ProjectsFun(){
    const projects = document.querySelectorAll('.bottom-project-container .project');
    if (projects.length > 0){
        projects.forEach((element) => {
            
            const projectBtn = element.querySelector('.project-btn');
            const projectImg = element.querySelector('.project-img img');
            const tabBtn = document.querySelectorAll(".type-text");
            // filter projects function
            function filterProject(projFilter){
                projects.forEach((element)=>{
                    element.classList.remove('active');
                    if(element.dataset.filter == projFilter){
                        element.classList.add('active');
                    }
                })
            }
            // load portfolio projects.
            filterProject("Portfolio");

            // mouse hover project.
            projectImg.addEventListener("mousemove", (e)=>{
                projectImg.style.filter = "blur(5px)";
                projectBtn.style.opacity = 1;
                setTimeout(function () {
                    const rect = projectImg.getBoundingClientRect();
    
                    projectBtn.style.left = `${e.clientX - rect.left}px`;
                    projectBtn.style.top  = `${e.clientY - rect.top}px`;
                }, 100);
            })
            projectImg.addEventListener("mouseleave", () => {
                projectImg.style.filter = "blur(0px)";

                    projectBtn.style.opacity = 0;
            });
            // filter projects.
            tabBtn.forEach(btnElement => {
                btnElement.addEventListener('click', ()=>{
                    let filter = btnElement.dataset.filter;
                    tabBtn.forEach(element => {
                        element.classList.remove('active');
                    });
                    btnElement.classList.add('active');
                    filterProject(filter);
                })
            });
        });
    } 
    else{
        return 0;    
    }
}

// Nav Function

// Projects Function
projectsCreate();
ProjectsFun();
// Projects Function

