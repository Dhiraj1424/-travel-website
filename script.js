// ==========================================
//    Dhiraj Travel Website 
//    Dhiraj Subedi- 1848569
// ========================================== 
/// This file controls all interactive features.


// This function opens and closes the mobile navigation menu.
// It is used when the user clicks the ☰ button on smaller screens.
function toggleMenu() {

    // Finds the navigation links using the ID navLinks.
    let navLinks = document.getElementById("navLinks");

    // Adds the active class if it is missing, or removes it if it already exists.
    // This works with CSS to show or hide the mobile menu.
    navLinks.classList.toggle("active");
}



// This function opens Gmail with the user's message.
function sendEmail(event) {

    // Stops the page from refreshing after clicking submit.
    event.preventDefault();


    // Gets the value entered in the name input field.
    let name = document.getElementById("name").value;

    // Gets the value entered in the email input field.
    let email = document.getElementById("email").value;

    // Gets the value entered in the message textarea.
    let message = document.getElementById("message").value;

    // Finds the paragraph used to display messages.
    let result = document.getElementById("result");


    // Checks if the name field is empty.
    if (name === "") {

        // Shows error message.
        result.innerHTML = "Enter your name";

        // Makes text red.
        result.style.color = "red";

        // Stops function.
        return;
    }


    // Checks if the email field is empty.
    if (email === "") {

        // Shows error message.
        result.innerHTML = "Enter your email";

        // Makes text red.
        result.style.color = "red";

        // Stops function.
        return;
    }


    // Checks if the email contains @ symbol.
    if (!email.includes("@")) {

        // Shows email error message.
        result.innerHTML = "Email must contain @";

        // Makes text red.
        result.style.color = "red";

        // Stops function.
        return;
    }


    // Checks if the email contains . symbol.
    if (!email.includes(".")) {

        // Shows email error message.
        result.innerHTML = "Email must contain .";

        // Makes text red.
        result.style.color = "red";

        // Stops function.
        return;
    }


    // Checks if message field is empty.
    if (message === "") {

        // Shows error message.
        result.innerHTML = "Enter your message";

        // Makes text red.
        result.style.color = "red";

        // Stops function.
        return;
    }


    // Creates Gmail link with message details.
    let link =
        "https://mail.google.com/mail/?view=cm&fs=1&to=abc@gmail.com"
        + "&su=Travel Website Message"
        + "&body=Name: " + name
        + "%0AEmail: " + email
        + "%0AMessage: " + message;


    // Opens Gmail in a new browser tab.
    window.open(link, "_blank");


    // Shows success message.
    result.innerHTML = "Opening Gmail...";

    // Makes success text green.
    result.style.color = "green";
}


// This function opens a clicked gallery image in a larger popup.
// The src parameter receives the image address from the clicked image.
function openImage(src) {

    // Makes the modal visible.
    document.getElementById("imageModal").style.display = "block";

    // Sets the large modal image to match the clicked image.
    document.getElementById("modalImage").src = src;
}



// This function closes the image popup modal.
function closeImage() {

    // Hides the modal again.
    document.getElementById("imageModal").style.display = "none";
}



// This function expands and collapses long blog content.
// postId tells JavaScript which blog paragraph to open.
// button allows the button text to change between Read More and Read Less.
function toggleBlog(postId, button) {

    // Finds the selected hidden blog content by ID.
    let post = document.getElementById(postId);


    // If the blog content is already open, close it.
    if (post.style.display === "block") {

        // Hides the full blog text.
        post.style.display = "none";

        // Changes button text back to Read More.
        button.innerHTML = "Read More";

    } else {

        // Shows the full blog text.
        post.style.display = "block";

        // Changes button text so the user knows they can close it.
        button.innerHTML = "Read Less";
    }
}



// Stores the current blog page number.
// It starts from page 1 because that is natural for users.
let currentBlogPage = 1;


// Controls how many blog posts display on one page.
let blogsPerPage = 3;



// This function displays blog posts page by page.
// It hides all posts first and then shows only posts for the selected page.
function showBlogPage(page) {

    // Selects every blog post card.
    let posts = document.querySelectorAll(".blog-post");

    // If there are no blog posts, stop the function.
    // This prevents errors on pages that are not the blog page.
    if (posts.length === 0) {
        return;
    }

    // Calculates total pages. Example: 6 posts / 3 per page = 2 pages.
    let totalPages = Math.ceil(posts.length / blogsPerPage);


    // Prevents going before page 1.
    if (page < 1) {
        currentBlogPage = 1;
    }

    // Prevents going after the last page.
    else if (page > totalPages) {
        currentBlogPage = totalPages;
    }

    // If page number is valid, update current page.
    else {
        currentBlogPage = page;
    }


    // Finds the first blog index to show.
    let start = (currentBlogPage - 1) * blogsPerPage;

    // Finds the last blog index to show.
    let end = start + blogsPerPage;


    // Loops through every blog post.
    posts.forEach(function(post, index) {

        // Shows blog posts that belong to the current page.
        if (index >= start && index < end) {
            post.style.display = "block";
        }

        // Hides blog posts from other pages.
        else {
            post.style.display = "none";
        }
    });


    // Finds the page number text.
    let pageNumber = document.getElementById("pageNumber");

    // Updates the page number if the element exists.
    if (pageNumber) {
        pageNumber.innerHTML = "Page " + currentBlogPage + " of " + totalPages;
    }


    // Stores Previous and Next buttons inside variables.
    let prevButton = document.getElementById("prevBtn");
    let nextButton = document.getElementById("nextBtn");


    // Hides Previous button on the first page.
    if (currentBlogPage === 1) {
        prevButton.style.display = "none";
    } else {
        prevButton.style.display = "inline-block";
    }


    // Hides Next button on the last page.
    if (currentBlogPage === totalPages) {
        nextButton.style.display = "none";
    } else {
        nextButton.style.display = "inline-block";
    }
}



// This function changes the blog page.
// direction is -1 for Previous and 1 for Next.
function changeBlogPage(direction) {

    // Moves to the new blog page.
    showBlogPage(currentBlogPage + direction);
}



// This event runs when the page finishes loading.
// It automatically starts blog pagination on the blog page.
document.addEventListener("DOMContentLoaded", function() {

    // Shows the first blog page after the blog page loads.
    showBlogPage(currentBlogPage);
});
