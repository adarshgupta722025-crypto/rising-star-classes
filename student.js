
function showPosts() {
    const posts = JSON.parse(
        localStorage.getItem("risingStarPosts") || "[]"
    );

    const selectedClass =
        document.getElementById("classSelect").value;

    const sections = {
        Notice: document.getElementById("notices"),
        Notes: document.getElementById("notes"),
        Homework: document.getElementById("homework")
    };

    Object.values(sections).forEach(section => {
        section.innerHTML = "";
    });

    posts
        .filter(post =>
            post.className === "All Classes" ||
            post.className === selectedClass
        )
        .forEach(post => {
            const section = sections[post.type];

            if (!section) return;

            const card = document.createElement("article");
            const heading = document.createElement("h3");
            const details = document.createElement("p");

            heading.textContent = post.title;
            details.textContent = post.details;

            card.append(heading, details);
            section.appendChild(card);
        });

    Object.values(sections).forEach(section => {
        if (!section.hasChildNodes()) {
            section.textContent = "No posts available.";
        }
    });
}

document.addEventListener("DOMContentLoaded", () => {
    document
        .getElementById("classSelect")
        .addEventListener("change", showPosts);

    showPosts();
});
