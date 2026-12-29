
function generateResume() {

    const fields = {
        name: document.getElementById("name").value,
        dob: document.getElementById("dob").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        address: document.getElementById("address").value,
        education: document.getElementById("education").value,
        skills: document.getElementById("skills").value,
        projects: document.getElementById("projects").value,
        achievements: document.getElementById("achievements").value,
        languages: document.getElementById("languages").value,
        hobbies: document.getElementById("hobbies").value,
        objective: document.getElementById("objective").value
    };

    const form = document.getElementById("resumeForm");

    if (!form.reportValidity()) {
        return;
    }

    const content = document.getElementById("resumeContent");

    function createSection(title, value) {

        const section = document.createElement("div");
        section.className = "resume-section";

        const heading = document.createElement("h3");
        heading.textContent = title;

        const paragraph = document.createElement("p");
        paragraph.textContent = value || "Not provided";

        section.appendChild(heading);
        section.appendChild(paragraph);

        return section;
    }

    content.innerHTML = "";

    const name = document.createElement("h1");
    name.textContent = fields.name;
    name.style.textAlign = "center";
    name.style.color = "#563d91";

    content.appendChild(name);

    content.appendChild(
        createSection(
            "PERSONAL DETAILS",
            "Date of Birth: " + fields.dob +
            "\nEmail: " + fields.email +
            "\nPhone: " + fields.phone +
            "\nAddress: " + fields.address
        )
    );

    content.appendChild(
        createSection("EDUCATIONAL QUALIFICATION", fields.education)
    );

    content.appendChild(
        createSection("TECHNICAL SKILLS", fields.skills)
    );

    content.appendChild(
        createSection("PROJECTS", fields.projects)
    );

    content.appendChild(
        createSection("ACHIEVEMENTS", fields.achievements)
    );

    content.appendChild(
        createSection(
            "PERSONAL INFORMATION",
            "Languages: " + fields.languages +
            "\nHobbies: " + fields.hobbies
        )
    );

    content.appendChild(
        createSection("CAREER OBJECTIVE", fields.objective)
    );

    document.getElementById("resumePreview").style.display = "block";

    document.getElementById("resumePreview").scrollIntoView({
        behavior: "smooth"
    });
}
